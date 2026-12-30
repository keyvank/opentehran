// Short stretches of courtyard wall in gaps along residential lanes.
import { graphic, lambert, mats } from '../scenery.js';
import { height } from '../terrain.js';
import { nearTajrish } from '../tajrish-plan.js';
import { detailQuad, tiles } from './detail-atlas.js';

const widths = [0, 2, 5, 7, 9, 11, 13, 15, 16, 23, 4, 6];
const kashi = 'alley-walls-kashi';

// Two alternating eight-point stars, separated by a little clay joint.
function glaze(c) {
  c.fillStyle = '#937456';
  c.fillRect(0, 0, 128, 64);
  for (const x of [32, 96]) {
    c.save();
    c.translate(x, 32);
    c.fillStyle = '#193659';
    c.fillRect(-31, -30, 62, 60);
    c.fillStyle = '#d6b46d';
    for (const y of [-28, 26]) c.fillRect(-31, y, 62, 2);
    for (const [r, ink] of [[18, '#ede1bf'], [15, x === 32 ? '#198d90' : '#316395'],
      [9, '#163b57'], [5, '#d7b26b']]) {
      c.fillStyle = ink;
      c.fillRect(-r, -r, 2*r, 2*r);
      c.rotate(Math.PI / 4);
      c.fillRect(-r, -r, 2*r, 2*r);
    }
    c.restore();
  }
}

// Project whole footprints, not just point samples, into the wall frame.
// Leave space to walk around BOTH ends. Require a neighbour beside the wall
// or a house well back across a yard; never seed isolated walls in open land.
function gap(bins, x, z, c, s, left, right) {
  let neighbour = false;
  for (let i = Math.floor((x - 20) / 32); i * 32 <= x + 20; i++) {
    for (let j = Math.floor((z - 20) / 32); j * 32 <= z + 20; j++) {
      const lots = bins.get(i * 2048 + j);
      if (!lots) continue;
      for (const lot of lots) {
        let l = Infinity, r = -Infinity, front = -Infinity, rear = Infinity;
        for (const [a, b] of lot) {
          const t = (a - x) * c + (b - z) * s, d = (b - z) * c - (a - x) * s;
          l = Math.min(l, t); r = Math.max(r, t);
          front = Math.max(front, d); rear = Math.min(rear, d);
        }
        if (rear > 3 || front < -18 || r < -left - 4 || l > right + 4) continue;
        // A kiosk or a factory shed is an obstacle but not evidence of a
        // residential street. Bins provide footprints rather than heights.
        const house = r - l < 35 && front - rear < 35 && (r - l) * (front - rear) >= 48;
        if (front < -7) {
          if (house && l <= 0 && r >= 0) neighbour = true;
          continue;
        }
        if (house) neighbour = true;
        if (r < 0) left = Math.min(left, -r - 1.8);
        else right = Math.min(right, l - 1.8);
        if (Math.min(left, right) < 2 || left + right < 6.8) return;
      }
    }
  }
  if (neighbour) return [left, right];
}

// Reserve a disc around the entire run against other roads, including
// footpaths, blind bends, dead ends and ways which don't share a node.
function junction(roads, a, b, x, z, radius) {
  for (const [u, v, k] of roads) {
    if (u === a && v === b) continue;
    const pad = radius + widths[k] / 2 + (k >= 4 ? 4.2 : 2.9);
    if (x < Math.min(u[0], v[0]) - pad || x > Math.max(u[0], v[0]) + pad ||
        z < Math.min(u[1], v[1]) - pad || z > Math.max(u[1], v[1]) + pad) continue;
    const dx = v[0] - u[0], dz = v[1] - u[1];
    const f = Math.max(0, Math.min(1, ((x-u[0])*dx + (z-u[1])*dz) / (dx*dx + dz*dz || 1)));
    if ((x-u[0]-dx*f)**2 + (z-u[1]-dz*f)**2 < pad*pad) return true;
  }
  return false;
}

function courtyard(batch, x, z, c, s, left, right, seed, apron) {
  mats[kashi] ??= lambert(0xffffff, graphic(128, 64, glaze));
  const brick = 'laneBrick', stone = 'laneCoping';
  const body = seed % 10 < (z < -5000 ? 4 : 7) ? brick : stone;
  const frame = body === brick ? stone : brick;
  const garage = Math.min(left, right) > 3.1 && seed % 3 !== 0;
  const r = garage ? 1.53 + (seed % 5) * 0.06 : 0.62;
  const jamb = r + 0.16, pier = jamb + 0.48;
  const head = garage ? 2.36 : 2.09, lintel = garage ? 2.68 : 2.79;
  const grade = height(x, z);
  // d points towards the street. Cancel the per-vertex terrain lift so the
  // courses and gate stay level, burying the foot of the plinth instead.
  const p = (t, y, d) => {
    const u = x + t*c - d*s, v = z + t*s + d*c;
    return [u, y + grade - height(u, v), v];
  };
  const face = (key, a, b, lo, hi, d) => batch.quad(key,
    p(a,lo,d), p(b,lo,d), p(b,hi,d), p(a,hi,d), Math.abs(b-a)/2.21, (hi-lo)/2.21);
  const cheek = (key, a, b, lo, hi, d, e) => batch.quad(key,
    p(a,lo,d), p(b,lo,e), p(b,hi,e), p(a,hi,d), Math.hypot(a-b,d-e)/2.21, (hi-lo)/2.21);
  const slab = (key, a, b, y, d, e) => batch.quad(key,
    p(a,y,d), p(b,y,d), p(b,y,e), p(a,y,e), Math.abs(b-a)/2.21, Math.abs(d-e)/2.21);
  const art = (tile, a, b, lo, hi, d) =>
    detailQuad(batch, tile, p(a,lo,d), p(b,lo,d), p(b,hi,d), p(a,hi,d));

  for (const sign of [-1, 1]) {
    const end = sign < 0 ? -left : right, post = end - sign * 0.34;
    const a = pier * sign, b = jamb * sign;
    const h = 2.17 + ((seed >> 5) & 3) * 0.07;
    const sill = 0.39 + Math.max(0, height(x + c*end, z + s*end) - grade);
    // Recessed brick panels between solid end piers and the entry surround.
    face(body, a, end, -0.62, h, -0.15);
    cheek(body, end, end, -0.62, h, -0.15, 0.14);
    face(frame, post, end, -0.62, h, 0.14);
    cheek(frame, post, post, sill, h-0.14, 0.14, 0.055);
    face('roof', a, post, -0.62, sill, 0.14);
    slab(stone, a, post, sill, 0.14, 0.055);
    face(body, a, post, sill, h-0.14, 0.055);
    slab('roof', a, post, h-0.14, 0.055, 0.14);
    face(stone, a, post, h-0.14, h, 0.14);
    slab(stone, a, end, h, 0.14, -0.15);
    if (Math.abs(post-a) > 3 && (seed & 8)) {
      const mid = (post+a)/2, y = h-0.73;
      for (const i of [-1, 0, 1]) {
        const u = mid+i*0.43, q = i ? 0.115 : 0.22;
        batch.quad(kashi, p(u-q,y,0.077), p(u,y-q,0.077), p(u+q,y,0.077), p(u,y+q,0.077),
          0.5, 1, i ? 0.5 : 0);
      }
    }
    face(frame, a, sign*r, -0.62, lintel, -0.15);
    cheek(frame, a, a, -0.62, lintel, -0.15, 0.21);
    face(frame, a, b, -0.62, lintel, 0.21);
    cheek('roof', b, sign*r, -0.62, head, 0.21, -0.15);
  }

  // Splayed soffit: a straight lintel over paired steel leaves or a shallow
  // four-segment pointed arch with a dark iron fanlight above a garden door.
  const arch = garage ? [0, 0] : [0, 0.27, 0.41, 0.27, 0];
  const n = arch.length - 1;
  for (let i = 0; i < n; i++) {
    const u = 2*i/n-1, v = 2*(i+1)/n-1;
    const a = u*jamb, b = v*jamb, y = head + arch[i], h = head + arch[i+1];
    batch.quad('roof', p(u*r,y,-0.15), p(v*r,h,-0.15), p(b,h,0.21), p(a,y,0.21));
    batch.quad(kashi, p(a,y,0.21), p(b,h,0.21), p(b,h+0.16,0.21), p(a,y+0.16,0.21),
      Math.round((b-a)/0.16)/2);
    batch.quad(frame, p(a,y+0.16,0.21), p(b,h+0.16,0.21), p(b,lintel,0.21), p(a,lintel,0.21),
      (b-a)/2.21, (lintel-(h+y)/2-0.16)/2.21);
  }
  const cap = pier + 0.08;
  for (const d of [-0.23, 0.42]) face(stone, -cap, cap, lintel, lintel+0.11, d);
  for (const a of [-cap, cap]) cheek(stone, a, a, lintel, lintel+0.11, -0.23, 0.42);
  for (const y of [lintel, lintel+0.11]) slab(stone, -cap, cap, y, -0.23, 0.42);

  face('metal', -r, r, -0.62, lintel, -0.17);
  const base = Math.min(...[-r, 0, r].map(t => height(x + t*c, z + t*s))) - grade - 0.025;
  if (garage) batch.quad('laneGate', p(-r,base,-0.15), p(r,base,-0.15), p(r,head,-0.15),
    p(-r,head,-0.15), 0.248, 1, ((seed >> 8) & 3) * 0.25 + 0.001);
  else {
    art(tiles.door, -r, r, base, head, -0.15);
    art(tiles.rail[1], -r, r, head, head+0.42, -0.15);
  }
  const bell = (seed & 16 ? -1 : 1) * (jamb+0.24);
  art(tiles.bell, bell-0.09, bell+0.09, 1.12, 1.48, 0.235);
  art(tiles.plate[(seed >> 12) & 7], bell-0.19, bell+0.19, 1.71, 1.90, 0.235);
  // Only extend the existing paving to the threshold. This material is
  // draped, so its heights are relative to grade even between terrain cells.
  const foot = (t, d) => [x+t*c-d*s, 0.017 + c*c*0.0015, z+t*s+d*c];
  batch.quad('lanePaving', foot(-r,-0.15), foot(r,-0.15), foot(r+0.16,apron), foot(-r-0.16,apron),
    2*r/2.4, (apron+0.15)/2.4);
}

export function street(batch, roads, eligible, clear, bins, solids = null) {
  if (!bins.size) return;
  const placed = [];
  for (const [a, b, k, w] of eligible) {
    if ((k !== 2 && k !== 3) || w < widths[k] || nearTajrish(...a)) continue;
    const dx = b[0]-a[0], dz = b[1]-a[1], length = Math.hypot(dx, dz);
    if (length < 20) continue;
    const cx = Math.floor(a[0]/384)*384 + 192, cz = Math.floor(a[1]/384)*384 + 192;
    const tx = dx/length, tz = dz/length, setback = k === 2 ? 2.25 : 2.8;
    const drain = Math.abs(tx) > Math.abs(tz) ? Math.sign(tx) : -Math.sign(tz);
    const inset = k === 2 ? 3.2 : 4.7, run = length - 2*inset;
    const wireSpan = run / Math.ceil(run / 33);
    for (const side of [-1, 1]) {
      // On the joob side use verges.js's driveway bridges, avoiding poles.
      const start = side === drain ? inset + 4 + 13 : 10 + ((length-20) % 13)/2;
      const c = -side*tx, s = -side*tz;
      for (let t = start; t <= length-10; t += 13) {
        if (side === drain && Math.abs(t-inset-Math.round((t-inset)/wireSpan)*wireSpan) < 2.05) continue;
        const x = a[0]+tx*t+s*(w/2+setback), z = a[1]+tz*t-c*(w/2+setback);
        // Packets own the FIRST endpoint. A neighbour can send a 121 m
        // segment into this one; leave that much plus its full verge clear.
        const limit = 54 - Math.max(Math.abs(x-cx), Math.abs(z-cz));
        if (limit < 3.4 || nearTajrish(x, z)) continue;
        const seed = (Math.imul(Math.round(x*10), 73856093) ^ Math.imul(Math.round(z*10), 19349663)) >>> 0;
        const left = Math.min(limit, (side > 0 ? length-t : t)-6, 5.2 + ((seed >> 3) & 7)*0.5);
        const right = Math.min(limit, (side > 0 ? t : length-t)-6, 4.5 + ((seed >> 7) & 7)*0.6);
        const span = gap(bins, x, z, c, s, left, right);
        if (!span) continue;
        const [l, r] = span, mid = (r-l)/2, radius = (l+r)/2;
        const u = x+c*mid, v = z+s*mid;
        if (placed.some(([a,b,d]) => Math.hypot(a-u,b-v) < d + radius + 2) ||
            junction(roads, a, b, u, v, radius)) continue;
        if (batch.trees?.some(([a,b]) => {
          const along = (a-x)*c+(b-z)*s, out = (b-z)*c-(a-x)*s;
          return along > -l-0.5 && along < r+0.5 && out > -0.7 &&
            (out < 0.7 || (out < setback+0.4 && Math.abs(along) < 2.05));
        })) continue;
        const grade = height(x, z), steps = Math.ceil(l+r);
        let free = clear(x, z) && clear(x-s*setback, z+c*setback);
        for (let i = 0; free && i <= steps; i++) {
          const d = (l+r)*i/steps-l, px = x+c*d, pz = z+s*d;
          free = Math.abs(height(px,pz)-grade) < 0.42 && clear(px,pz);
        }
        if (!free) continue;
        courtyard(batch, x, z, c, s, l, r, seed, setback - (k === 2 ? 0.9 : 1.8));
        solids?.push([x-c*l, z-s*l, x+c*r, z+s*r]);
        if (placed.push([u,v,radius]) >= 7) return;
        break;
      }
    }
  }
}
