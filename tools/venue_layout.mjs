// Offline fit of venue modules to the same rounded, metre-scale geometry as
// the street renderer. Import plans directly: the region index needs the
// catalogue this pass is helping to generate.
import { readdirSync, readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { sites } from '../web/sites.js';
import { squares } from '../web/square-plan.js';
import { frames, windows, furniture } from '../web/enghelabwalk/layout.js';
import { sections } from '../web/enghelabwalk/route.js';
import * as nofel from '../web/destinations/nofel-plan.js';
import * as cultural from '../web/destinations/cultural-plan.js';
import * as heritage from '../web/destinations/heritage-plan.js';
import * as saei from '../web/destinations/saei-plan.js';

const plans = [nofel, cultural, heritage, saei];
const visits = new URL('../web/visits/', import.meta.url);
const stops = await Promise.all(readdirSync(visits).filter(f => /^\d+\.js$/.test(f))
  .map(f => import(new URL(f, visits))));
const widths = [0, 2, 5, 7, 9, 11, 13, 15, 16, 23, 4, 6];
const pavement = [0, 1.25, 2.1, 2.65, 3.05, 3.4, 3.8];
const range = 50;
const reach = p => range + p.width + p.depth + Math.hypot(p.eye[0], p.eye[1]);

// All boxes have HALF extents. Local +X follows the facade, +Z faces out.
function box({ x, z, c, s }, u, v, w, d) {
  return { x: x + c * u - s * v, z: z + s * u + c * v, c, s, w, d };
}
function point(q, u, v) {
  return [q.x + q.c * u - q.s * v, q.z + q.s * u + q.c * v];
}
function segment([x, z], [a, b], d = 0) {
  const len = Math.hypot(a - x, b - z);
  if (!len) return;
  return { x: (x + a) / 2, z: (z + b) / 2, c: (a - x) / len, s: (b - z) / len, w: len / 2, d };
}
function overlaps(a, b, pad = 0) {
  const x = b.x - a.x, z = b.z - a.z;
  if (Math.max(Math.abs(x), Math.abs(z)) > a.w + a.d + b.w + b.d + pad) return false;
  const c = Math.abs(a.c * b.c + a.s * b.s), s = Math.abs(a.c * b.s - a.s * b.c);
  return Math.abs(x * a.c + z * a.s) < a.w + b.w * c + b.d * s + pad &&
    Math.abs(z * a.c - x * a.s) < a.d + b.d * c + b.w * s + pad &&
    Math.abs(x * b.c + z * b.s) < b.w + a.w * c + a.d * s + pad &&
    Math.abs(z * b.c - x * b.s) < b.d + a.d * c + a.w * s + pad;
}
function inside({ x, z }, p) {
  let hit = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const [a, b] = p[j], [u, v] = p[i];
    if ((b > z) !== (v > z) && x < a + (z - b) * (u - a) / (v - b)) hit = !hit;
  }
  return hit;
}
function intersects(rect, lot) {
  return overlaps(rect, lot) && (inside(rect, lot.points) || lot.edges.some(e => overlaps(rect, e)));
}

function reservations(shops) {
  const fixed = [];
  const reserve = (x, z, w, d = w) => fixed.push({ x, z, c: 1, s: 0, w, d });
  for (const { site } of stops) {
    const q = { x: site.x, z: site.z, c: Math.cos(site.angle), s: Math.sin(site.angle) };
    for (const r of [...site.lots, ...site.solids]) fixed.push(box(q, ...r));
    fixed.push(box(q, site.arrival[0], site.arrival[1], 1, 1));
  }
  for (const q of sites) fixed.push({ ...q, c: Math.cos(q.angle), s: -Math.sin(q.angle) });
  for (const q of squares) fixed.push({ ...q, w: q.a, d: q.b });
  const metro = JSON.parse(readFileSync(new URL('../web/assets/metro.json', import.meta.url)));
  for (const { door: [x, z] } of metro.stations) reserve(x, z + 2.5, 5.5, 8.5);
  for (const q of cultural.courts) for (const r of q.solids) fixed.push(box(q, ...r));
  for (const q of heritage.courts)
    for (const [u, v, w, d] of [...q.yards, ...q.walls]) fixed.push(box(q, u, v, w / 2, d / 2));
  for (const q of [...nofel.fixtures, ...furniture, ...shops, ...windows])
    fixed.push(box(q, 0, 0, q.w / 2, q.d ? q.d / 2 : 0.65));
  for (const q of [...sections,...shops]) reserve(...q.eye, 1);
  for (const plan of plans) for (const p of plan.places) {
    const view = plan.view(p.slice(2));
    if (view) reserve(...view.p, 1);
  }
  return fixed;
}

// Preserve the generic shells which actually support a hand-built facade.
function polygon(points, kind, pins, supports) {
  let x = 0, z = 0, area = 0, l = Infinity, t = Infinity, r = -Infinity, b = -Infinity;
  for (let i = 0; i < points.length; i++) {
    const [a, h] = points[i], [u, v] = points[(i + 1) % points.length];
    x += a; z += h; area += a * v - h * u;
    l = Math.min(l, a); r = Math.max(r, a); t = Math.min(t, h); b = Math.max(b, h);
  }
  if (!pins.some(p => p.x >= l - p.r && p.x <= r + p.r && p.z >= t - p.r && p.z <= b + p.r)) return;
  x /= points.length; z /= points.length;
  // The regional plans identify buildings by their original vertex order.
  // Reverse only the edge frames to make +Z point away from the building.
  const fixed = kind === 15 || kind === 17 || plans.some(plan => plan.lot(x, z, points));
  const edges = points.map((p, i) => {
    const q = points[(i + 1) % points.length];
    return area > 0 ? segment(q, p) : segment(p, q);
  }).filter(Boolean);
  const lot = { x: (l + r) / 2, z: (t + b) / 2, c: 1, s: 0, w: (r - l) / 2, d: (b - t) / 2,
    points, edges, fixed };
  if (supports.some(q => intersects(q, lot))) lot.fixed = true;
  return lot;
}

// Conservative candidates for the lamp/tree pairs in scenery.js and the
// trunks, poles and parked cars in cells/verges.js. Runtime clearance checks
// can omit one, but an arrival should be usable even if it is drawn.
function verge(r) {
  const { c, s, w, d, k } = r, items = [];
  const post = (t, v) => items.push(box(r, t - w, v, 0.22, 0.22));
  if (k >= 4 && w > 6) for (const side of [-1, 1]) post(0, side * (d + 1));
  const [x, z] = point(r, -w, 0).map(Math.round);
  if (k < 2 || w < 10 || d * 2 < widths[k] || (Math.abs(x) <= 1020 && Math.abs(z) <= 815)) return items;
  const seed = Math.abs(Math.imul(x, 19349663) ^ Math.imul(z, 73856093));
  const start = k >= 4 ? 6.7 : k === 2 ? 3.2 : 4.7, end = 2 * w - start;
  for (const side of [-1, 1]) {
    const v = side * (d + (k >= 4 ? 1.09 : 0.87));
    if (k >= 4 || (seed + side) % 3)
      for (let t = start + 3 + seed % 5; t < end - 1; t += k >= 4 ? 11 : 23) post(t, v);
    if (k < 4 && seed % 4 !== 1 && side === (Math.abs(c) > Math.abs(s) ? Math.sign(c) : -Math.sign(s))) {
      const spans = Math.ceil((end - start) / 33);
      for (let j = 0; j <= spans; j++) post(start + (end - start) * j / spans, v);
    }
    if (k < 3 || k > 5 || w < 13.5 || (seed + side) % 4 === 0) continue;
    for (let t = start + 4 + ((seed + side * 2) & 7); t < end - 4; t += 12 + seed % 7)
      items.push(box(r, t - w, side * (d - 1.13), 2.19, 0.91));
  }
  return items;
}

function scene(entries) {
  const shops = frames.filter(q => !entries.some(p => p.x === q.place[2] && p.z === q.place[3]));
  const supports = [...nofel.fixtures.filter(q => q.type === 'front'), ...shops, ...windows]
    .map(q => box(q, 0, -0.5, q.w / 2, 0.5));
  const roads = [], lots = [], fixed = reservations(shops), needed = new Map();
  // Keep the full surveyed pavement at Nofel, including its wider landings.
  const walks = nofel.walks.map(q => {
    const x = (q.left + q.right) / 2, z = q.z + (x - q.x) * q.slope;
    const base = { x, z, c: 1 / q.length, s: q.slope / q.length };
    return box(base, 0, q.side * q.outer / 2, (q.right - q.left) * q.length / 2 +
      Math.abs(q.slope * q.outer), q.outer / 2);
  });
  for (const q of cultural.courts) for (const [type, u, v, w, d] of q.objects)
    if (type === 'path') walks.push(box(q, u, v, w / 2, d / 2));
  // Packets own the FIRST vertex, including road segments up to 121 m long.
  for (const p of entries) {
    const pin = { x: p.x, z: p.z, r: reach(p) };
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
      const key = `${Math.floor(p.x / 384) + i},${Math.floor(p.z / 384) + j}`;
      if (!needed.has(key)) needed.set(key, []);
      needed.get(key).push(pin);
    }
  }
  const pack = readFileSync(new URL('../data/scene.pack', import.meta.url));
  for (let offset = 0; offset < pack.length;) {
    const x = pack.readInt32LE(offset), z = pack.readInt32LE(offset + 4);
    const size = pack.readUInt32LE(offset + 8);
    offset += 12 + size;
    const pins = needed.get(`${x},${z}`);
    if (!pins) continue;
    const data = gunzipSync(pack.subarray(offset - size, offset));
    for (let i = 0; i < data.length;) {
      const k = data[i], h = data[i + 1], n = data.readUInt16LE(i + 2);
      i += 4;
      const points = Array.from({ length: n }, (_, j) =>
        [data.readInt16LE(i + j * 4), data.readInt16LE(i + j * 4 + 2)]);
      i += 4 * n;
      if (k <= 11) {
        const road = segment(points[0], points[1], widths[k] * (h && k < 9 ? 0.73 : 1) / 2);
        if (road) roads.push({ ...road, k });
      } else if (k >= 15) {
        const lot = polygon(points, k, pins, supports);
        if (lot) lots.push(lot);
      }
    }
  }
  return { roads, lots, fixed, walks };
}

const along = (p, r) => (p.x - r.x) * r.c + (p.z - r.z) * r.s;
const across = (p, r) => (p.z - r.z) * r.c - (p.x - r.x) * r.s;
const clamp = (x, half) => Math.min(half, Math.max(-half, x));

// Try a surveyed face first when it actually fronts a nearby street. Also
// offer both pavements, sliding along the block for shared lots and corners.
function candidates(pin, streets, lots) {
  const options = [];
  function offer(q, road, wall = 0) {
    const distance = Math.hypot(pin.x - q.x, pin.z - q.z);
    if (distance > range) return;
    // Intersect the actual outward ray with the finite street segment.
    const dot = q.c * road.c + q.s * road.s, skew = q.c * road.s - q.s * road.c;
    const offset = across(q, road), gap = -offset / dot;
    if (gap <= 0 || Math.abs(along(q, road) + gap * skew) > road.w + 0.01) return;
    const curb = Math.abs(offset) - road.d;
    if (curb < 1 || curb > 8.5) return;
    const crossed = across(pin, road) * offset < 0;
    const score = distance + (4 - wall) + Math.abs(curb - pavement[road.k]) * 0.5 +
      (1 - Math.abs(dot)) * 18 + (crossed ? 4 : 0) + (road.k === 1 ? 2 : 0);
    const approach = curb / Math.abs(dot) + pin.entry * skew / dot;
    if (approach > 0) options.push({ ...q, score, curb: approach });
  }
  for (const lot of lots) {
    if (lot.fixed) continue;
    const bonus = inside(pin, lot.points) ? 4 : 2;
    for (const e of lot.edges) {
      if (e.w < Math.max(1.5, pin.width / 4)) continue;
      const q = box(e, clamp(along(pin, e), Math.max(0, e.w - pin.width / 2)), 0, 0, 0);
      for (const r of streets) {
        if (Math.abs(q.c * r.c + q.s * r.s) < 0.95 || Math.abs(along(q, r)) > r.w + 0.5) continue;
        offer(q, r, bonus);
      }
    }
  }
  for (const r of streets) {
    const t = clamp(along(pin, r), r.w);
    const offsets = [pavement[r.k]];
    if (r.k === 4 && r.x >= nofel.bounds[0] && r.x <= nofel.bounds[2] &&
        r.z >= nofel.bounds[1] && r.z <= nofel.bounds[3]) offsets.push(4.95);
    for (const side of [-1, 1]) {
      const frame = { ...r, c: side * r.c, s: side * r.s };
      for (let i = -range; i <= range; i++) {
        if (Math.abs(t + i) > r.w) continue;
        for (const curb of offsets) offer(box(frame, side * (t + i), -r.d - curb, 0, 0), r);
      }
    }
  }
  return options.sort((a, b) => a.score - b.score);
}

function* frontages(pin, map) {
  const radius = reach(pin);
  const near = q => Math.max(Math.abs(q.x - pin.x), Math.abs(q.z - pin.z)) < radius + q.w + q.d;
  const roads = map.roads.filter(near), fixed = map.fixed.filter(near), lots = map.lots.filter(near);
  const streets = roads.filter(r => r.k >= 1 && r.k <= 6 && r.w >= 1);
  for (const road of streets) fixed.push(...(road.items ??= verge(road)));
  // Include end caps: a clear centre point need not mean a clear corner.
  const lanes = roads.map(r => ({ ...r, w: r.w + r.d + 0.6, d: r.d + (r.k === 1 ? 0.6 : 1.4) }));
  lanes.push(...map.walks.filter(near));
  let l = -pin.width / 2, r = pin.width / 2, back = -pin.depth, front = 0;
  for (const [u, v, w, d] of pin.solids) {
    l = Math.min(l, u - w); r = Math.max(r, u + w);
    back = Math.min(back, v - d); front = Math.max(front, v + d);
  }
  for (const q of candidates(pin, streets, lots)) {
    const body = box(q, (l + r) / 2, (back + front) / 2, (r - l) / 2, (front - back) / 2);
    if (lanes.some(a => overlaps(body, a)) || fixed.some(a => overlaps(body, a, 0.5)) ||
        lots.some(a => a.fixed && intersects(body, a))) continue;
    // Generic shells intersecting this building disappear in the catalogue.
    // A shell on the far side of the road, though, can still obstruct a view.
    const blocked = a => fixed.some(b => overlaps(a, b)) ||
      lots.some(b => intersects(a, b) && !intersects(body, b));
    const door = box(q, pin.entry, q.curb / 2, 0.7, q.curb / 2);
    if (blocked(door)) continue;
    const clear = [door];
    let eye = pin.eye;
    if (eye[1] > 0) {
      const [x, z, pitch] = eye, [u, v] = pin.aim;
      const target = v < 0 ? u + (x - u) * -v / (z - v) : u;
      for (let d = z; d >= z * 0.6; d -= 0.5) {
        const a = target + (x - target) * d / z;
        const sight = segment(point(q, target, 0), point(q, a, d), 0.42);
        sight.w += 0.42;
        if (blocked(sight)) continue;
        if (d !== z) eye = [a, d, pitch];
        clear.push(sight);
        break;
      }
      if (clear.length === 1) continue;
    }
    const cost = (q.score + (pin.eye[1] - eye[1]) * 1.5) ** 2;
    yield { body, clear, x: q.x, z: q.z, angle: Math.atan2(q.s, q.c), eye, cost, base: q.score ** 2 };
  }
}

function conflict(a, b) {
  return overlaps(a.body, b.body, 0.55) || a.clear.some(p => overlaps(p, b.body)) ||
    b.clear.some(p => overlaps(p, a.body));
}

// Cache alternatives on demand. Most pins have an uncontested best match;
// only a few shared shops need to explore more of the street.
function alternatives(pin, map, chosen) {
  const source = frontages(pin, map), cache = [];
  return function* (extra) {
    for (let i = 0; ; i++) {
      if (i === cache.length) {
        const next = source.next();
        if (next.done) return;
        cache.push(next.value);
      }
      const q = cache[i];
      if ((!extra || !conflict(q, extra)) && !chosen.some(r => conflict(q, r))) yield q;
    }
  };
}

export function layout(entries) {
  if (!entries.length) return entries;
  const map = scene(entries);
  // Fit wider rooms first, charging each candidate for any extra distance
  // imposed on a neighbour. This lets two shops split a shared street edge.
  const order = [...entries].sort((a, b) => b.width - a.width || a.id.localeCompare(b.id));
  const chosen = [];
  const pending = order.map(pin => alternatives(pin, map, chosen));
  for (const pin of order) {
    let best, score = Infinity;
    const current = pending.shift(), preferred = pending.map(list => list().next().value);
    for (const q of current()) {
      if (q.base >= score) break;
      let cost = q.cost;
      for (const [i, other] of preferred.entries()) {
        if (!other || !conflict(q, other)) continue;
        const next = pending[i](q).next().value;
        cost += next ? next.base - other.base : Infinity;
      }
      if (cost < score) { best = q; score = cost; }
    }
    if (!best) throw Error(`No clear street frontage within ${range} m for ${pin.id}`);
    chosen.push(best);
  }
  for (const [i, { x, z, angle, eye }] of chosen.entries()) Object.assign(order[i], { x, z, angle, eye });
  return entries;
}
