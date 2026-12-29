// Only the arms in this streamed batch can establish a junction. At a tile
// boundary prefer a missing crossing to painting one on a bend or a ramp.
const junctions = new WeakMap();
const sides = [-1, 1];
const dot = (a, b) => a.dx * b.dx + a.dz * b.dz;

function junction(batch, [x, z], arm) {
  let nodes = junctions.get(batch);
  if (!nodes) junctions.set(batch, (nodes = new Map()));
  const key = x * 65536 + z;
  let arms = nodes.get(key);
  if (!arms) nodes.set(key, (arms = []));
  if (arms.push(arm) !== 3) return;

  // One crossing per T or X. Find the through pair, then project the side
  // street's *edge* onto the approach, including skew across the crosswalk.
  for (let i = 0; i < 3; i++) {
    const side = arms[i],
      a = arms[(i + 1) % 3],
      b = arms[(i + 2) % 3];
    if (dot(a, b) > -0.9) continue;
    const road = a.l >= b.l ? a : b;
    if (road.k < 4 || side.l < 4 || Math.abs(dot(side, a)) > 0.45 || Math.abs(dot(side, b)) > 0.45)
      return;
    const skew = Math.abs(dot(road, side));
    const edge = (side.w / 2 + (road.w / 2 + 1.5) * skew) / Math.sqrt(1 - skew * skew);
    // Reserve the middle of the block for service covers and drain grilles.
    if (edge + 5.6 < road.l * 0.42) crossing(road, edge + 0.8);
    return;
  }
}

function crossing({ strip, w, l, dir }, start) {
  // Measure from the junction outwards, even when it is the segment's tail.
  const mark = (key, a, b, r, width, y) =>
    strip(key, dir > 0 ? a : l - b, dir > 0 ? b : l - a, dir * r, width, y);
  const end = start + 3.15,
    half = w / 2,
    count = Math.round((w - 1.1) / 1.04),
    pitch = (w - 1.1) / count;
  // Match Batch.road's asphalt UVs exactly to interrupt existing lane dashes.
  const lo = dir > 0 ? start - 0.3 : l - end - 1.65;
  strip('street', lo, lo + 5.1, 0, w, 0.053, 5, (lo + 0.8) / 5);
  for (let i = 0; i < count; i++)
    mark('lines', start, end, (i + 0.5 - count / 2) * pitch, 0.51 * pitch, 0.06);
  // Right-hand traffic: only the half approaching the junction stops.
  mark('lines', end + 1, end + 1.34, -half / 2 + 0.2, half - 0.7, 0.06);
  for (const sign of sides) {
    // Slabs bridge the open joob; transverse warning ribs meet the guide path.
    mark('walk', start, end, sign * (half + 0.46), 0.92, 0.023);
    for (let j = -1; j <= 1; j++) {
      const d = (start + end) / 2 + j * 0.17;
      mark('yellow', d - 0.055, d + 0.055, sign * (half + 1), 1.06, 0.025);
    }
    // Tehran's green and white kerbstones flank the landing.
    for (let i = 0; i < 4; i++) {
      const d = end + i * 1.35;
      if (d + 1.35 > l / 2) break;
      mark(i % 2 ? 'lines' : 'green', d, d + 1.35, sign * (half + 0.11), 0.21, 0.024);
    }
  }
}

function cover(batch, point, strip, d, r) {
  // Shade the joint and face separately, leaving the octagonal lip and
  // cast ribs bright. Reserve 'street' for real kerb edges (frontages.js).
  strip('shadow', d - 0.55, d + 0.55, r, 1.1, 0.041, 1.1);
  const p = (a, b) => point(d + a, r + b, 0.045);
  strip('walk', d - 0.34, d + 0.34, r, 0.28, 0.045);
  for (const s of sides)
    batch.quad(
      'walk',
      p(-0.14 * s, 0.34 * s),
      p(0.14 * s, 0.34 * s),
      p(0.34 * s, 0.14 * s),
      p(-0.34 * s, 0.14 * s),
      0.2,
      0.08,
    );
  strip('shadow', d - 0.45, d + 0.45, r, 0.9, 0.049, 0.9);
  for (let i = -1; i <= 1; i++)
    strip('walk', d - 0.2, d + 0.2, r + i * 0.125, 0.038, 0.053);
}

export function roadside(batch, a, b, k, w, seed) {
  const dx = b[0] - a[0],
    dz = b[1] - a[1],
    l = Math.hypot(dx, dz);
  if (l < 0.01 || k < 2 || k > 6) return;
  const c = dx / l,
    s = dz / l,
    half = w / 2;
  const point = (d, t, y) => [a[0] + c * d - s * t, y, a[1] + s * d + c * t];
  const strip = (key, from, to, r, width, y, repeat = 2.4, offset = 0) => {
    const t = width / 2;
    batch.quad(
      key,
      point(from, r + t, y),
      point(to, r + t, y),
      point(to, r - t, y),
      point(from, r - t, y),
      repeat ? (to - from) / repeat : 0,
      repeat ? width / repeat : 1,
      offset,
    );
  };

  // One paving ribbon under both edges. Keep all verge details below even
  // footways (0.026), so intersecting roads naturally cut their own openings.
  const link = k >= 4 && w < 2 * k;
  const width = link ? 0.65 : k === 2 ? 0.9 : 1.8 + (k - 3) * 0.48;
  const pad = 0.8 + width / 2;
  const phase = ((a[0] * c + a[1] * s - pad) / 2.4) % 1;
  strip('lanePaving', -pad, l + pad, 0, w + 2 * width, 0.017 + c * c * 0.0015, 2.4, phase);
  if (link || k === 2) return;

  junction(batch, a, { dx: c, dz: s, dir: 1, k, w, l, strip });
  junction(batch, b, { dx: -c, dz: -s, dir: -1, k, w, l, strip });
  if (l < 11) return;
  for (const sign of sides) {
    if (k === 4) strip('yellow', 4, l - 4, sign * (half + 1.53), 0.225, 0.023);
    if (k >= 5)
      for (const rib of sides)
        strip('yellow', 4, l - 4, sign * (half + 1.53) + rib * 0.076, 0.105, 0.023);
  }
  if (l > 34 && seed % 119 < l) {
    const lanes = k === 3 ? 2 : Math.round(w / 3.6);
    const r = (seed % 2 ? 1 : -1) * (half - half / lanes);
    cover(batch, point, strip, l * (0.45 + (seed % 11) / 100), r);
  }
}
