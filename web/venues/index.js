import { models } from './index-data.js';

// Keep the mapped POI separate from the fitted threshold. Two restaurants
// in the same building can have different entries and facing directions.
const neighborhoods = {
  i: ['iranshahr', 'Iranshahr', 'ایرانشهر'],
  s: ['sanaei', 'Sanaei', 'سنایی'],
  n: ['nofelvenues', 'Nofel · Dining & theater', 'کافه و تئاتر نوفل لوشاتو'],
  e: ['enghelabvenues', 'Enghelab · Venues', 'مکان‌های انقلاب'],
};
const arrivals = new Map();
const coordinates = new Set();
const cells = new Map();
const cell = (x, z) => Math.floor(x / 32) * 2048 + Math.floor(z / 32);
export const branchPlace = id => arrivals.get(id);
export const branchAt = (x, z) => coordinates.has(`${x},${z}`);

function boundsOf(points) {
  const xs = points.map(p => p[0]), zs = points.map(p => p[1]);
  return [Math.min(...xs), Math.min(...zs), Math.max(...xs), Math.max(...zs)];
}

// Inclusive segment vs axis-aligned rectangle in the local facade frame.
function intersects([x, z], [u, v], left, top, right, bottom) {
  let t0 = 0, t1 = 1;
  for (const [a, d, min, max] of [[x, u - x, left, right], [z, v - z, top, bottom]]) {
    if (!d) {
      if (a < min || a > max) return false;
    } else {
      const lo = (min - a) / d, hi = (max - a) / d;
      t0 = Math.max(t0, Math.min(lo, hi));
      t1 = Math.min(t1, Math.max(lo, hi));
      if (t0 > t1) return false;
    }
  }
  return true;
}

export function branch(q) {
  const { x, z, width, depth, angle, entry, eye, aim, solids, place } = q;
  const c = Math.cos(angle), s = Math.sin(angle), half = width / 2;
  const world = ([u,v]) => [x + c*u - s*v, z + s*u + c*v];
  const local = (a,b) => [c*(a-x) + s*(b-z), c*(b-z) - s*(a-x)];
  const corners = [[-half,0], [half,0], [half,-depth], [-half,-depth]].map(world);
  const p = world(eye), [tx,tz] = world(aim);
  const bounds = boundsOf([...corners, p, place.slice(2,4), world([entry,1.8])]);
  const camera = { p, heading: Math.atan2(tx - p[0], p[1] - tz), pitch: eye[2] };
  return {
    q, corners, local, world, bounds, places: [place],
    view([a,b]) {
      if (a === place[2] && b === place[3]) return camera;
    },
    lot(a,b,points) {
      // Check edges as well as containment: a long wall crossing a shop
      // might not have a single vertex in the cut-out.
      if (!points) {
        const [u,v] = local(a,b);
        return Math.abs(u) < half && v > -depth && v < .3;
      }
      const [left,top,right,bottom] = bounds;
      if (points.every(([u]) => u < left-.4) || points.every(([u]) => u > right+.4) ||
          points.every(([,v]) => v < top-.4) || points.every(([,v]) => v > bottom+.4)) return false;
      let prev = local(...points.at(-1)), inside = false;
      for (const point of points) {
        const next = local(...point);
        if (intersects(prev, next, -half-.06, -depth-.06, half+.06, .35) ||
            intersects(prev, next, entry-.72, 0, entry+.72, 1.65)) return true;
        if ((prev[1] > 0) !== (next[1] > 0) &&
            prev[0] + (next[0]-prev[0])*prev[1]/(prev[1]-next[1]) > 0) inside = !inside;
        prev = next;
      }
      return inside;
    },
    blocked(a,b,drive) {
      const [u,v] = local(a,b);
      if (drive) return Math.abs(u) < half+.45 && v > -depth-.45 && v < .5;
      return solids.some(([cx,cz,w,d]) => Math.abs(u-cx) < w+.09 && Math.abs(v-cz) < d+.09);
    },
  };
}

// The terrain is continuous under each venue. Use the same level datum
// for furniture, the floor and the walking camera, blending at the entry.
export function datum(part, height) {
  return Math.max(...part.corners.map(([x,z]) => height(x,z))) + .19;
}
export function venueRise(x, z, height) {
  for (const part of cells.get(cell(x,z)) ?? []) {
    const [u,v] = part.local(x,z);
    if (Math.abs(u) > part.q.width/2 || v < -part.q.depth || v > 1.2) continue;
    if (v > 0 && Math.abs(u-part.q.entry) > .84) continue;
    return (datum(part,height) - height(x,z)) * (1 - Math.max(0,v)/1.2);
  }
  return 0;
}
export function venueApproach(x,z) {
  return cells.get(cell(x,z))?.some(part => {
    const [u,v] = part.local(x,z);
    return Math.abs(u) <= part.q.width/2+.5 && v >= -part.q.depth-.5 && v <= 2.6;
  }) ?? false;
}

export const dining = [];
for (const [letter,[id,name,fa]] of Object.entries(neighborhoods)) {
  const parts = models.filter(q => q.id[0] === letter).map(branch);
  if (!parts.length) continue;
  for (const part of parts) {
    const {id,place} = part.q;
    coordinates.add(`${place[2]},${place[3]}`);
    arrivals.set(id, place);
    const [a,b,c,d] = part.bounds;
    for (let x = a-3; x <= c+35; x += 32) for (let z = b-3; z <= d+35; z += 32) {
      const key = cell(x,z);
      if (!cells.has(key)) cells.set(key,[]);
      cells.get(key).push(part);
    }
  }
  const plan = {
    parts,
    bounds: boundsOf(parts.flatMap(({bounds:b}) => [b.slice(0,2),b.slice(2)])),
    places: parts.map(p => p.q.place),
    view: p => parts.find(b => b.view(p))?.view(p),
    lot: (x,z,points) => parts.some(b => b.lot(x,z,points)),
    blocked: (x,z,drive) => parts.some(b => b.blocked(x,z,drive)),
  };
  dining.push({
    id, name, fa, plan, venue: true,
    load: async () => {
      const { stream } = await import('./stream.js');
      return { build: game => stream(game,parts) };
    },
  });
}
