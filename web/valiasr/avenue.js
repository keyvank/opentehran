import { trees } from './route.js';

// Plane-tree wells, flush with the walking surface. Alternate a radial
// cast-iron grille with square brick surrounds and bulbs in the paving.
function chenar(b, x, z, m, side) {
  const i = Math.floor(m / 11);
  const size = 14.8 + 1.7 * Math.sin(x) + 1.4 * Math.cos(z) + (m > 6400 ? 1.4 : 0);
  b.tree(x, z, size, 'plane', 0.035);
  const bark = '#654a33';
  if (i % 3) {
    b.ring('iron', x, z, 0.054, 0.59, 0.59, 0.28, 12);
    b.ring('#9d7e5a', x, z, 0.062, 0.58, 0.58, 0.035, 12);
    for (let j = 0; j < 8; j++) {
      const t = Math.PI * j / 4;
      const p = (a, r) => [x + r * Math.cos(a), 0.068, z + r * Math.sin(a)];
      b.quad(bark, p(t, 0.37), p(t + 0.114, 0.37), p(t + 0.114, 0.53), p(t, 0.53));
    }
  } else {
    b.floor('#a67552', x, z, 1.2, 1.16, 0.054);
    b.floor(bark, x, z, 1.07, 1.02, 0.061);
    for (const sign of [-1, 1]) {
      b.floor('#dab994', x + sign * 0.5, z, 0.082, 0.94, 0.068);
      b.floor('light', x + sign * 0.45, z - side * 0.46, 0.092, 0.061, 0.076);
    }
  }
}

// Widths and bridge rhythm match the two lips in cells/verges.js. Keep
// the same 6.7 m junction setback. Intervals also omit alleys and doors
// crossing the long blocks partway along a packet edge.
export function avenue(patch, curb) {
  const [m, x, z, a, d, side, , ...intervals] = curb;
  const angle = Math.atan2(d - z, a - x), l = Math.hypot(a - x, d - z);
  const c = Math.cos(angle), s = Math.sin(angle), r = side * 6.86;
  patch.draw([x, z, angle], b => {
    trees(curb, (u, v) => {
      const t = (u - x) * c + (v - z) * s;
      chenar(b, t, 7.59 * side, m + t - l / 2, side);
    });
    const strip = (key, p, q, v, w, y) => b.quad(key,
      [p, y, v + w / 2], [q, y, v + w / 2], [q, y, v - w / 2], [p, y, v - w / 2],
      (q - p) / 2, 1);
    for (let j = 0; j < intervals.length; j += 2) {
      const start = 6.7 + 2 * intervals[j], end = Math.min(l - 6.7, 6.7 + 2 * intervals[j + 1]);
      strip('water', start, end, r, 0.37, 0.069);
      // Short lengths keep the white/green stones seated over changes in slope.
      for (let t = start; t < end; t += 1.3) {
        const q = Math.min(t + 1.29, end);
        const key = Math.round((t - start) / 1.3) % 2 ? '#f5eedb' : '#216454';
        for (const lip of [-0.26, 0.26]) {
          strip(key, t, q, r + lip, 0.15, 0.149);
          b.wall(key, [t, r + lip * 1.28], [q, r + lip * 1.28], 0, 0.147);
          b.wall('#867868', [t, r + lip * 0.72], [q, r + lip * 0.72], 0.044, 0.105);
        }
      }
      for (let t = 10.7; t < end - 1; t += 13) {
        if (t < start + 0.9) continue;
        // The narrow grooved slabs are flush across the channel, so each
        // one can be walked across at the corresponding existing driveway.
        strip('#c4b8a5', t - 0.9, t + 0.9, r, 0.79, 0.161);
        for (const u of [-0.85, 0, 0.85]) strip('iron', t + u, t + u + 0.017, r, 0.78, 0.167);
      }
    }
  }, true);
}
