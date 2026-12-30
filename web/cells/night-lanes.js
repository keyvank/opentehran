// Called after verges: both kinds of supports are already in the street batch.
import * as T from '../vendor/three.module.min.js';
import { inside, mats } from '../scenery.js';

const glow = 'night-lanes-glow';
const widths = [0, 2, 5, 7, 9, 11, 13, 15, 16, 23, 4, 6];
const bin = (x, z) => Math.floor(x / 32) * 2048 + Math.floor(z / 32);
let mode = 'day';

export function lighting(sky) {
  mode = sky;
  const m = mats[glow];
  if (!m) return;
  m.opacity = sky === 'night' ? 1 : sky === 'sunset' ? 0.34 : 0;
  m.visible = m.opacity > 0;
}

// One strip of alpha masks. The avenue light already has a broad amber base
// on the asphalt; put the mottled light through plane leaves on the walk.
// The narrower alleys get a brighter, fluted reflector pattern instead.
function material() {
  const n = 128, pixels = new Uint8Array(4 * n * n * 4).fill(255);
  const clamp = x => Math.max(0, Math.min(1, x));
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = (2 * i + 1) / n - 1, y = (2 * j + 1) / n - 1;
    const r = x * x + y * y, edge = clamp(1 - r);
    const leaf = Math.sin(19*x + 7*y) + Math.sin(31*y - 17*x) +
      Math.cos(42*x + 13*y) + Math.sin(66*x - 39*y) * 0.54;
    const dapple = 1 - 0.48 * clamp(leaf + Math.sin(8*x - 4*y) - 0.6);
    const ribs = 0.92 + 0.08 * Math.cos(52*x / (1.55 + y * 0.46));
    const k = 4 * (j * n * 4 + i) + 3;
    pixels[k] = 62 * edge * edge * dapple;
    pixels[k + 4*n] = 116 * edge * edge * ribs * (1 - 0.35 * y);
    // Soft air glow and an opal diffuser with a recessed rim.
    pixels[k + 8*n] = 116 * edge * edge / (1 + 19*r);
    pixels[k + 12*n] = 255 * clamp(8 * (1 - x**4 - y**4)) * (1 - 0.22 * r);
  }
  const map = new T.DataTexture(pixels, 4 * n, n);
  map.magFilter = T.LinearFilter;
  map.minFilter = T.LinearMipmapLinearFilter;
  map.generateMipmaps = true;
  map.anisotropy = 4;
  map.needsUpdate = true;
  mats[glow] = new T.MeshBasicMaterial({
    map, vertexColors: true, transparent: true, blending: T.AdditiveBlending,
    depthWrite: false, side: T.DoubleSide, forceSinglePass: true,
  });
  lighting(mode);
}

// Only consult segments in reach of the light, including non-eligible
// crossing ways. As in verges, eligible and roads share their endpoint objects.
function indexWays(roads, eligible) {
  const ordinary = new Map(eligible.map(([a, , , w]) => [a, w]));
  const ways = new Map();
  for (const [a, b, k] of roads) {
    const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz);
    if (!l) continue;
    const w = ordinary.get(a), half = (w || widths[k]) / 2, pad = half + 7;
    const way = { a, k, w, half, l, c: dx / l, s: dz / l };
    const left = Math.floor((Math.min(a[0], b[0]) - pad) / 32);
    const top = Math.floor((Math.min(a[1], b[1]) - pad) / 32);
    for (let u = left; u <= (Math.max(a[0], b[0]) + pad) / 32; u++)
      for (let v = top; v <= (Math.max(a[1], b[1]) + pad) / 32; v++) {
        const key = u * 2048 + v;
        if (!ways.has(key)) ways.set(key, []);
        ways.get(key).push(way);
      }
  }
  return ways;
}

// At junctions shorten the wash to fit between the other road ribbons.
// Project its half-depth onto each of the crossing segment's two axes.
function spanAt(x, z, road, ways, depth, span) {
  for (const other of ways) {
    if (other === road) continue;
    const { a, c, s, half, l } = other, dx = x - a[0], dz = z - a[1];
    const along = c * dx + s * dz, across = Math.abs(c * dz - s * dx);
    const cos = Math.abs(c * road.c + s * road.s), sin = Math.abs(s * road.c - c * road.s);
    const end = (Math.max(-along, along - l) - 0.8 - depth * sin) / Math.max(cos, 0.001);
    const side = (across - half - depth * cos) / Math.max(sin, 0.001);
    span = Math.min(span, Math.max(end, side));
  }
  return span;
}

// On the concrete telecom columns only: a swept steel bracket and hood,
// below both sagging wire runs, with the nose still behind the kerb.
function bracket(batch, p) {
  for (const side of [-1, 1]) {
    const u = side * 0.032;
    batch.quad('metal', p(u,0,5.63), p(u,-0.61,5.94), p(u,-0.61,6.01), p(u,0,5.73));
    batch.quad('metal', p(side*0.23,-0.42,5.87), p(side*0.23,-0.78,5.87),
      p(side*0.16,-0.72,6.02), p(side*0.16,-0.48,6.02));
  }
  batch.quad('metal', p(-0.23,-0.78,5.87), p(0.23,-0.78,5.87),
    p(0.16,-0.72,6.02), p(-0.16,-0.72,6.02));
  batch.quad('metal', p(-0.23,-0.42,5.87), p(0.23,-0.42,5.87),
    p(0.16,-0.48,6.02), p(-0.16,-0.48,6.02));
  batch.quad('metal', p(-0.16,-0.48,6.02), p(0.16,-0.48,6.02),
    p(0.16,-0.72,6.02), p(-0.16,-0.72,6.02));
  batch.quad('laneCoping', p(-0.23,-0.42,5.87), p(0.23,-0.42,5.87),
    p(0.23,-0.78,5.87), p(-0.23,-0.78,5.87));
}

function illuminate(batch, x, z, road, ways, sign, alley, seed) {
  const { c, s } = road;
  // u follows the kerb, d goes outwards from the pole, y is local grade.
  const p = (u, d, y) => [x + c*u - s*sign*d, y, z + s*u + c*sign*d];
  const inset = alley ? 0.74 : 0.87, depth = alley ? 1.32 : 1.84;
  const [cx, , cz] = p(0, depth - inset, 0);
  const span = spanAt(cx, cz, road, ways, depth, (alley ? 4.2 : 5.1) + (seed % 7) * 0.11);
  if (span < 1.6) return 0;
  if (!mats[glow]) material();
  const cool = ((seed >> 5) & 7) < (alley ? 3 : 2);
  const rgb = cool ? [0.39, 0.77, 1] : seed & 1 ? [1, 0.52, 0.19] : [1, 0.68, 0.34];
  const light = (tile, a, b, c, d, start = 0, width = 1) => {
    batch.quad(glow, a, b, c, d, width / 4, 1, (tile + start) / 4);
    const tint = (batch.parts[glow].tint ??= []);
    for (let i = 0; i < 4; i++) tint.push(...rgb);
  };
  // Short slices stay against the paving on slopes. Keep the raised joob
  // lips above this layer so that their silhouettes break the pool.
  const pieces = Math.ceil(span / 1.65), outer = 2 * depth - inset;
  for (let i = 0; i < pieces; i++) {
    const l = span * (2 * i / pieces - 1), r = l + 2 * span / pieces;
    light(alley ? 1 : 0, p(l,-inset,0.058), p(r,-inset,0.058),
      p(r,outer,0.058), p(l,outer,0.058), i / pieces, 1 / pieces);
  }
  if (alley) bracket(batch, p);
  const d = alley ? -0.6 : 0, y = alley ? 5.86 : 6.99;
  const w = alley ? 0.22 : 0.26, h = alley ? 0.17 : 0.26;
  light(3, p(-w,d+h,y), p(w,d+h,y), p(w,d-h,y), p(-w,d-h,y));
  const a = alley ? 0.87 : 1.2;
  light(2, p(-a,d,y-a), p(a,d,y-a), p(a,d,y+a), p(-a,d,y+a));
  light(2, p(0,d-a,y-a), p(0,d+a,y-a), p(0,d+a,y+a), p(0,d-a,y+a));
  return 2 * (pieces + 3 + (alley ? 8 : 0));
}

export function street(batch, roads, eligible, clear, bins) {
  if (!eligible.length || (!batch.parts.lampPool && !batch.parts.laneCoping)) return;
  const ways = indexWays(roads, eligible), used = new Set();
  let budget = 1000;
  // Use the actual floor quads from parse and the 22 cm pole caps from
  // verges. A skipped pole, including at a packet seam, gets no phantom light.
  for (const alley of [false, true]) {
    const pos = batch.parts[alley ? 'laneCoping' : 'lampPool']?.pos;
    if (!pos) continue;
    const end = pos.length;
    for (let i = 0; i < end; i += 12) {
      if (Math.abs(pos[i+1] - (alley ? 7.62 : 0.082)) > 0.001 ||
          Math.abs(pos[i+3] - pos[i] - (alley ? 0.22 : 15)) > 0.001) continue;
      const x = (pos[i] + pos[i+6]) / 2, z = (pos[i+2] + pos[i+8]) / 2;
      const seed = (Math.imul(Math.round(x*10), 73856093) ^ Math.imul(Math.round(z*10), 19349663)) >>> 0;
      const cell = Math.round(x / 6) * 16384 + Math.round(z / 6);
      if ((alley && (seed & 1024)) || used.has(cell)) continue;
      const key = bin(x, z), near = ways.get(key);
      if (!near || bins.get(key)?.some(lot => inside(x, z, lot)) || !clear(x, z)) continue;
      for (const road of near) {
        if (!road.w || (road.k < 4) !== alley) continue;
        const { a, c, s } = road, dx = x - a[0], dz = z - a[1];
        const t = c * dx + s * dz, r = c * dz - s * dx;
        if (alley ? t < 3 || t > road.l - 3 : Math.abs(t) > 0.01) continue;
        if (Math.abs(Math.abs(r) - road.half - (alley ? 0.87 : 1)) > 0.01) continue;
        if (budget < (alley ? 28 : 14)) return;
        const cost = illuminate(batch, x, z, road, near, Math.sign(r), alley, seed);
        if (cost) used.add(cell);
        budget -= cost;
        break;
      }
    }
  }
}
