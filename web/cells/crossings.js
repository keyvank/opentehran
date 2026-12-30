// Additional marked approaches on the ordinary street network. Stations are
// measured OUT from the node, so approaching traffic is on the negative side.
import * as T from '../vendor/three.module.min.js';
import { inside, lambert, mats } from '../scenery.js';
import { drape } from '../terrain.js';
import { nearTajrish } from '../tajrish-plan.js';

const widths = [0, 2, 5, 7, 9, 11, 13, 15, 16, 23, 4, 6];
const id = ([x, z]) => x * 65536 + z;
const bin = (x, z) => Math.floor(x / 32) * 2048 + Math.floor(z / 32);
const dot = (a, b) => a.c * b.c + a.s * b.s;

// One mipmapped strip for both the bars and the stop line. Small bare spots
// show the actual pavement; longer scrapes follow the direction of traffic.
function paint() {
  const data = new Uint8Array(512 * 64 * 4);
  let seed = 1349;
  const rand = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
  for (let v = 0, i = 0; v < 64; v++) {
    const edge = Math.min(v, 63 - v);
    let scrape = 0;
    for (let u = 0; u < 512; u++, i += 4) {
      scrape = rand() < 0.018 ? rand() : Math.max(0, scrape - 0.035);
      data[i] = data[i + 1] = data[i + 2] = 234 - 35 * rand() - 69 * scrape;
      data[i + 3] = rand() < 0.014 + 0.12 * scrape + 0.46 / (1 + edge * edge) ? 0 : 255;
    }
  }
  const map = new T.DataTexture(data, 512, 64);
  map.colorSpace = T.SRGBColorSpace;
  map.wrapS = T.RepeatWrapping;
  map.generateMipmaps = true;
  map.minFilter = T.LinearMipmapLinearFilter;
  map.magFilter = T.LinearFilter;
  map.anisotropy = 4;
  map.needsUpdate = true;
  return lambert(0xfffbed, map, { alphaTest: 0.45, polygonOffset: true, polygonOffsetUnits: -1 });
}

// groundGroup raises custom materials vertex by vertex. Cut the whole paint
// batch at the same grid edges and diagonals as the asphalt, still at local Y.
function cut(part) {
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(part.pos, 3));
  g.setAttribute('uv', new T.Float32BufferAttribute(part.uv, 2));
  g.setIndex(part.idx);
  drape(g, 0, 0, () => 0);
  part.pos = g.attributes.position.array;
  part.uv = g.attributes.uv.array;
  part.idx = Array.from(g.index.array);
}

// Query only nearby corridors. Shared arms are handled by the skew setback;
// reject unrelated roads, ramps, and the raised asphalt pads that roadside.js
// already lays under its crossings.
function corridors(nodes, roads, street) {
  const grid = new Map();
  function add(x, z, u, v, r) {
    const dx = u - x, dz = v - z, pad = r + 8;
    const e = { x, z, u, v, dx, dz, r, length2: dx * dx + dz * dz || 1 };
    for (let i = Math.floor((Math.min(x, u) - pad) / 32); i <= (Math.max(x, u) + pad) / 32; i++) {
      for (let j = Math.floor((Math.min(z, v) - pad) / 32); j <= (Math.max(z, v) + pad) / 32; j++) {
        const key = i * 2048 + j;
        if (!grid.has(key)) grid.set(key, []);
        grid.get(key).push(e);
      }
    }
  }
  for (const [a, b, k] of roads) {
    if (k < 2) continue;
    const p = nodes.get(id(a)), q = nodes.get(id(b));
    if (p) p.degree++;
    if (q) q.degree++;
    add(...a, ...b, widths[k] / 2);
  }
  for (let i = 0; i < street.length; i += 12) {
    if (street[i + 1] < 0.05) continue;
    const x = (street[i] + street[i + 6]) / 2, z = (street[i + 2] + street[i + 8]) / 2;
    add(x, z, x, z, Math.hypot(street[i] - x, street[i + 2] - z));
  }
  return ([x, z], u, v, radius) => {
    for (const e of grid.get(bin(u, v)) || []) {
      if ((e.x === x && e.z === z) || (e.u === x && e.v === z)) continue;
      const dx = u - e.x, dz = v - e.z;
      const t = Math.max(0, Math.min(1, (dx * e.dx + dz * e.dz) / e.length2));
      if ((dx - t * e.dx) ** 2 + (dz - t * e.dz) ** 2 < (radius + e.r) ** 2) return false;
    }
    return true;
  };
}

// Mirror the first/last possible parking bay and railing limits in verges.js.
function occupied({ seed, k, length, reverse }, end, stop) {
  if (k >= 5 && seed % 3 !== 2 && end > 6.7) return true;
  if (k > 5 || length < 27) return false;
  const inset = k === 3 ? 4.7 : 6.7, period = 12 + seed % 7;
  for (const sign of [-1, 1]) {
    if ((seed + sign) % 4 === 0) continue;
    const first = inset + 4 + ((seed + sign * 2) & 7);
    const count = Math.ceil((length - inset - 4 - first) / period);
    if (count < 1) continue;
    const d = reverse ? length - first - (count - 1) * period : first;
    if (d - 2.35 < ((reverse ? -sign : sign) < 0 ? stop : end)) return true;
  }
  return false;
}

function mark(batch, [x, z], arm, start, end, stop) {
  const { c, s, half, k, reverse, length, seed } = arm;
  const y = k === 3 ? 0.038 : 0.06;
  const p = (t, r, h = y) => [x + c * t - s * r, h, z + s * t + c * r];
  if (k >= 4) {
    // Interrupt lane dashes without changing Batch.road's asphalt UV phase.
    const lo = start - 0.25, hi = stop + 0.25;
    const a = reverse ? hi : lo, b = reverse ? lo : hi, r = reverse ? -half : half;
    batch.quad('street', p(a, r, 0.053), p(b, r, 0.053), p(b, -r, 0.053), p(a, -r, 0.053),
      (hi - lo) / 5, 2 * half / 5, ((reverse ? length - hi : lo) + 0.8) / 5);
  }
  const span = 2 * half - 1.1, n = Math.round(span / 1.02), pitch = span / n;
  const phase = (seed & 255) / 256;
  for (let i = 0; i < n; i++) {
    const r = (i + 0.5 - n / 2) * pitch, w = pitch * 0.255;
    batch.quad('crossingsPaint', p(start, r + w), p(end, r + w), p(end, r - w), p(start, r - w),
      (end - start) / 4.2, 1, phase + i * 0.38197);
  }
  const side = 0.6 - half, front = stop - (k === 3 ? 0.31 : 0.38);
  batch.quad('crossingsPaint', p(stop, -0.16), p(stop, side), p(front, side), p(front, -0.16),
    (half - 0.76) / 4.2, 1, phase);
}

export function street(batch, roads, eligible, clear, bins) {
  if (eligible.length < 3) return;
  const nodes = new Map();
  let candidates = 0;
  for (const [a, b, k, w] of eligible) {
    if (k < 3 || k > 6 || w < widths[k]) continue;
    const dx = b[0] - a[0], dz = b[1] - a[1], length = Math.hypot(dx, dz);
    if (length < 4) continue;
    const seed = Math.abs(Math.imul(a[0], 19349663) ^ Math.imul(a[1], 73856093));
    for (const reverse of [false, true]) {
      const point = reverse ? b : a, key = id(point), d = reverse ? -length : length;
      if (!nodes.has(key)) nodes.set(key, { point, arms: [], degree: 0 });
      const { arms } = nodes.get(key);
      arms.push({ c: dx / d, s: dz / d, k, half: w / 2, seed, length, reverse });
      if (arms.length === 3) candidates++;
    }
  }
  if (!candidates) return;
  const free = corridors(nodes, roads, batch.parts.street?.pos || []);
  const open = (x, z) => clear(x, z) && !bins.get(bin(x, z))?.some(lot => inside(x, z, lot));
  junction: for (const { point, arms, degree } of nodes.values()) {
    if (degree !== arms.length || degree < 3 || degree > 4 || nearTajrish(...point)) continue;
    // Require one through pair at a T, two at an X. No bends, forks or
    // grade crossings inferred merely from intersecting centre lines.
    let pairs = 0;
    for (let i = 0; i < degree; i++) for (let j = 0; j < i; j++) {
      const d = dot(arms[i], arms[j]);
      if (d < -0.91) {
        arms[i].through = arms[j].through = true;
        pairs++;
      } else if (Math.abs(d) > 0.51) continue junction;
    }
    if (pairs !== degree - 2 || !open(...point)) continue;
    const [x, z] = point;
    for (const arm of arms) {
      // At a T carry the sidewalk across the mouth, leaving the through
      // avenue to roadside.js. At an X fill the remaining safe approaches.
      if (degree === 3 && arm.through) continue;
      const { half, k, length, c, s } = arm;
      let edge = 0;
      for (const other of arms) {
        const skew = Math.abs(dot(arm, other));
        if (skew > 0.51) continue;
        edge = Math.max(edge, (other.half + half * skew) / Math.sqrt(1 - skew * skew));
      }
      const start = edge + 0.57, end = start + 2.55 + (k - 3) * 0.26;
      const stop = end + (k === 3 ? 1.21 : 1.43);
      if (stop + 0.3 > length * 0.42 || (bins.size && occupied(arm, end, stop))) continue;
      const mid = (start + stop) / 2, u = x + c * mid, v = z + s * mid;
      if (!free(point, u, v, Math.hypot(half, mid - start + 0.25)) || !open(u, v)) continue;
      const ok = (t, r) => open(x + c * t - s * r, z + s * t + c * r);
      if (!ok(start, half) || !ok(start, -half) || !ok(end, half) || !ok(stop, -half)) continue;
      mark(batch, point, arm, start, end, stop);
    }
    // Reserve room in the tile budget for terrain cuts and lane masks.
    if (batch.parts.crossingsPaint?.idx.length >= 560 * 3) break;
  }
  if (batch.parts.crossingsPaint) {
    mats.crossingsPaint ??= paint();
    cut(batch.parts.crossingsPaint);
  }
}
