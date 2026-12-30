import { tau } from '../plaza.js';
import { sides, turn } from './heritage-craft.js';

const { cos, sin, PI } = Math;

function finial(b, x, z, y, h = 2) {
  b.lathe('gold', x, z, y, [[0.27, -0.1], [0.27, 0.1], [0.08, 0.3],
    [0.16, h * 0.34], [0.055, h * 0.42], [0.03, h]], 8);
  b.ball('goldLight', x, y + h * 0.62, z, 0.117, 0.15, 0.117, 6);
}

// Keep the mosaic continuous at the joint of every gore and every course.
function cupola(b, x, z, y, r, h, key, ribs) {
  const profile = [[0.93, 0], [1, 0.21], [0.99, 0.34], [0.94, 0.5], [0.84, 0.64],
    [0.68, 0.76], [0.44, 0.87], [0.19, 0.95], [0, 1]];
  const p = (i, j, rr = 0) => {
    const [a, u] = profile[j], t = i * tau / 36;
    return [x + cos(t) * (r * a + rr), y + h * u, z + sin(t) * (r * a + rr)];
  };
  for (let j = 0; j < profile.length - 1; j++) for (let i = 0; i < 36; i++) {
    b.quad(key, p(i, j), p(i + 1, j), p(i + 1, j + 1), p(i, j + 1), 0.5, 0.5, i / 2);
    if (ribs && i % 3 === 0)
      b.quad('gold', p(i, j, 0.07), p(i + 0.08, j, 0.07),
        p(i + 0.08, j + 1, 0.07), p(i, j + 1, 0.07));
  }
  b.lathe('heritageTile', x, z, y, [[0.94 * r, -1.26], [0.94 * r, 0.23]], 36);
  b.lathe('gold', x, z, y, [[0.97 * r, -0.2], [0.97 * r, 0.05]], 36);
  finial(b, x, z, y + h);
}

function minaret(b, x, z, base, top, radius, tile) {
  const r = radius, lip = top - r * 3.6;
  b.lathe(tile, x, z, base, [[r, 0], [r * 0.75, lip - base]], 16);
  for (const [t, key] of [[0.08, 'blue'], [0.37, 'heritageTile'], [0.93, 'blue']]) {
    const a = r * (1.035 - 0.25 * t);
    b.lathe(key, x, z, base + (lip - base) * t, [[a, 0], [a, 0.44]], 16);
  }
  b.lathe('cream', x, z, lip, [[r * 0.74, -0.4], [r * 1.03, 0], [r, r * 0.21],
    [r * 1.21, r * 0.42], [r * 1.21, r * 0.64], [0, r * 0.64]], 12);
  b.lathe('heritageTile', x, z, lip, [[1.23 * r, 0.45 * r], [1.23 * r, 0.71 * r]], 12);
  for (let i = 0; i < 8; i++) {
    const t = i * PI / 4;
    b.box('bronze', x + r * cos(t), lip + r * 0.6, z + r * sin(t), r * 0.14, r * 1.38, r * 0.14);
  }
  b.box('goldLight', x, lip + r * 0.87, z, r * 0.35, r * 0.81, r * 0.35);
  b.lathe('sea', x, z, lip, [[1.34 * r, r * 1.9], [1.34 * r, r * 2.08],
    [r * 0.7, r * 2.24], [0.54 * r, r * 2.62], [0, r * 3.1]], 12);
  finial(b, x, z, lip + r * 3.1, 1.05);
}

function clock(b) {
  b.block('heritageTile', 0, 15, -32, 5.3, 5.6, 3.6);
  b.box('gold', 0, 20.48, -32, 5.68, 0.27, 4);
  const p = (i, r, z) => [r * sin(tau * i / 12), 17.96 + r * cos(tau * i / 12), z];
  for (let i = 0; i < 36; i++) {
    const a = i / 3, d = (i + 1) / 3;
    b.quad('gold', p(a, 2.26, -30.15), p(d, 2.26, -30.15), p(d, 2, -30.15), p(a, 2, -30.15));
    b.quad('chalk', p(a, 2, -30.15), p(d, 2, -30.15), p(d, 0, -30.15), p(a, 0, -30.15));
    if (i % 3 === 0) b.rod('ink', p(a, 1.65, -30.09), p(a, 1.91, -30.09), 0.071, 0.071, 4);
  }
  for (const k of [10, 2]) b.rod('ink', p(0, 0, -30.03), p(k, k === 10 ? 1.2 : 1.65, -30.03), 0.1, 0.065);
  for (let i = -1; i <= 1; i++)
    b.lathe('bronze', i * 1.3, -32, 20.8, [[0.47, 0], [0.3, 0.3], [0.24, 0.7], [0, 0.8]], 8);
  for (const s of sides) b.box('oak', s * 2.2, 20.58, -32, 0.18, 1.62, 0.18);
  b.gable(0, 22.15, -29.8, 6, 1.6, 4.4, 'sea');
}

function iwan(b, open, high, radius) {
  const r = radius, band = 0.68, depth = open ? 4.36 : 1.94;
  const h = high - 2.12;
  // The iwans on the two cross-axes are walk-through vaults.
  b.arch(0, 0, 1.96, r, h, r * 1.27, band, 'heritageTile', open ? null : 'navy', true, depth, high);
  b.arch(0, 0.12, 2.06, r - 0.1, h - 0.15, r * 1.27, 0.13, 'gold', null, true, 0.11);
  for (const s of sides) {
    const x = s * (r + 1.9);
    b.block('laneBrick', x, 0, 0, 2.5, high, 3.85);
    b.block('heritageTile', x, 0.42, 2, 1.84, high - 0.5, 0.19);
    b.box('sky', x + s * 1.1, 0.22, 2, 0.19, high, 0.37);
    b.box('marble', x, 0, 2, 2.5, 1.27, 0.52);
    b.wall('lampPool', [x - 1.4, 2.2], [x + 1.4, 2.2], 0, high * 0.7);
    for (let j = 0; j < 5; j++) {
      const u = x + s * 0.38, y = 2.53 + j * 2.65;
      b.quad('cream', [u, y + 0.66, 2.13], [u + 0.4, y, 2.13], [u, y - 0.66, 2.13], [u - 0.4, y, 2.13]);
    }
  }
  b.box('blue', 0, high - 0.8, 2.08, 2 * r + 6.2, 0.66, 0.18);
  b.box('gold', 0, high - 0.1, 0, r * 2 + 6.52, 0.2, 4.55);
  b.box('sky', 0, high + 0.1, 0, r * 2 + 7, 0.33, 4.74);
  if (!open) {
    // Glazed door screen set back behind the tile surround.
    b.door(0, 0.02, 3.72, 6.6, 'heritageDome', true);
    for (const k of sides) b.window(k * 3.63, 1.5, 0.12, 1.55, 4.5, 'cream', true);
    for (let i = -2; i <= 2; i++) {
      const x = i * 1.36;
      b.window(x, 7.69, 0.08, 0.83, 2.6 - Math.abs(i) * 0.52, 'gold', true);
    }
    // Pendant half-vault facets descend in three chevron courses.
    for (let j = 0; j < 3; j++) for (let i = j - 4; i <= 4 - j; i++) {
      const x = i * 0.94, y = h - Math.abs(x) * 0.94 - 0.69 - j * 0.72;
      const z = 1.6 - j * 0.52;
      b.quad(i % 2 ? 'heritageDome' : 'heritageTile', [x - 0.5, y, z], [x, y + 0.68, z + 0.1],
        [x + 0.5, y, z], [x, y - 0.62, z - 0.44]);
    }
  }
}

function gallery(b, x, z, angle) {
  b.at(x, z, angle, () => {
    for (const s of sides) {
      for (let i = 0; i < 4; i++) {
        const u = s * (11.8 + i * 5.1);
        for (const y of [0.37, 5.58]) {
          b.arch(u, y, 0.42, 2.04, 4.65, 2.02, 0.28, 'heritageTile', 'recess', true, 0.38);
          b.wall('heritageGlass', [u - 0.9, 0.085], [u + 0.9, 0.085], y + 0.13, 2.54);
          b.box('oak', u, y + 0.08, 0.14, 0.12, 2.64, 0.13);
          b.box('goldLight', u, y + 2.95, 0.17, 0.25, 0.21, 0.24);
        }
        b.box('sand', u + 2.55, 0.12, 0.18, 0.44, 10.77, 0.66);
        for (const y of [5.89, 6.35]) b.box('bronze', u, y, 0.58, 5.08, 0.07, 0.09);
        for (let j = -4; j <= 4; j++)
          b.box('iron', u + j * 0.48, 5.62, 0.58, 0.054, 0.75, 0.066);
      }
      for (const y of [5.15, 10.54]) {
        b.block('heritageDome', s * 19.55, y, 0.27, 20.6, 0.4, 0.44);
        b.box('cream', s * 19.55, y + 0.4, 0.22, 20.7, 0.135, 0.91);
      }
    }
  });
}

export function sepah(b) {
  for (let i = 0; i < b.q.walls.length; i++) b.solidBlock(i, 'laneBrick', i === 2 ? 15.6 : 10.85);
  for (const s of sides) {
    gallery(b, 0, s * 29.4, s === 1 ? PI : 0);
    gallery(b, s * 29.6, 0, s * turn);
    b.at(s * 29.6, 0, s * turn, () => iwan(b, true, 14.5, 5));
    b.at(s * 34.4, 0, -s * turn, () => iwan(b, true, 14.5, 5));
    minaret(b, s * 8.6, -31.4, 10, 31.7, 1.31, 'heritageDome');
    for (const z of [30.5, 50.5]) minaret(b, s * 12.35, z, 10, 36.6, 1.56, 'heritageTile');
    for (const z of [36, 46]) cupola(b, s * 12, z, 16, 5.33, 4.73, 'sand', false);
  }
  b.at(0, -29.4, 0, () => iwan(b, false, 15.3, 5.6));
  clock(b);
  b.at(0, 29.4, PI, () => {
    iwan(b, false, 18.4, 6.5);
    b.sign(0, 17.28, 2.29, 6);
  });
  b.disc('buff', 0, 42, 15, 11.6, 11.6, 5.8, 24);
  for (let i = 0; i < 24; i++) {
    const t = i * tau / 24;
    b.at(-11.56 * sin(t), 42 + 11.56 * cos(t), t, () =>
      b.window(0, 16.56, 0.1, 1.1, 2.6, 'cream', true));
  }
  cupola(b, 0, 42, 20.6, 12.5, 14.3, 'heritageDome', true);
  // Reconcile Mostafa Khomeini Street and the rotated sahn with a
  // separate public gate and a walkable connecting apron.
  const { c, s, angle } = b.q;
  b.at(-57 * c, 57 * s, 96 * PI / 180 - angle, () => {
    b.floor('pavers', 0, -4.4, 48, 22, 0.18, 3);
    for (const k of sides) {
      b.block('laneBrick', k * 14, 0, 0, 20, 10.2, 6);
      for (let i = 0; i < 3; i++)
        for (const y of [0.51, 5.36])
          b.arch(k * (10.4 + i * 5.25), y, 3.44, 2.07, 4.28, 2.07, 0.3,
            'cream', 'heritageGlass', true, 0.38);
      b.block('heritageTile', 14 * k, 9.91, 0, 20.25, 0.68, 6.64);
      minaret(b, 6.58 * k, 1.96, 7, 28.1, 1.95, 'heritageDome');
    }
    b.at(0, 1.4, 0, () => iwan(b, true, 16.25, 4));
    b.sign(0, 15.22, 3.68, 5.2);
  });
}

export function fakhr(b) {
  b.solidBlock(0, 'laneBrick', 10.86);
  b.solidBlock(1, 'laneBrick', 11.68);
  cupola(b, 0, -11.8, 11.61, 8.05, 8.04, 'heritageDome', false);
  b.at(0, -2.9, 0, () => {
    b.door(0, 0, 2.43, 4.26, 'heritageTile', true);
    b.sign(0, 8.2, 0.16, 4.1);
    b.block('heritageDome', 0, 10.4, 0.05, 6.52, 0.83, 0.35);
    for (let i = 0; i < 12; i++) {
      const p = (j, r) => [r * cos(j * PI / 6), 6.19 + r * sin(j * PI / 6), 0.105];
      b.quad('gold', p(i, 0.83), p(i + 1, 0.83), p(i + 1, 0.63), p(i, 0.63));
      b.quad('heritageGlass', p(i, 0.63), p(i + 1, 0.63), p(i, 0), p(i, 0));
    }
  });
  for (const k of sides) {
    for (const z of [-19, -4.44]) minaret(b, k * 10, z, 0.1, 15.36, 0.96, 'laneBrick');
    const x = k * 3.08;
    b.lathe('buff', x, -2.8, 0.14, [[0.52, 0], [0.52, 0.75], [0.38, 0.9],
      [0.38, 10.94], [0.58, 11.1], [0.58, 11.57]], 12);
    b.block('heritageDome', k * 6.9, 7.66, -3.84, 5.73, 0.7, 0.28);
    b.arch(k * 6.8, 0.75, -3.61, 2.24, 4.6, 1.8, 0.21, 'cream', 'heritageTile', true, 0.26);
    b.window(k * 6.8, 1.41, -3.59, 2.07, 3.38, 'marble', true);
    b.at(k * 10.5, -11.8, -k * turn, () => {
      for (let i = -1; i <= 1; i++) b.window(i * 3.72, 2.23, 0, 1.83, 5.66, 'heritageTile', true);
      b.block('heritageDome', 0, 8.82, 0.12, 14.1, 0.77, 0.15);
    });
  }
}

export function yahya(b) {
  b.at(-1, 0, PI / 8, () => b.disc('chalk', 0, 0, 0, 6.35, 6.35, 7.1, 8));
  b.lathe('heritageTile', -1, 0, 6.72, [[6.4, 0], [6.4, 1.01], [5.36, 1.39]], 12);
  b.lathe('heritageDome', -1, 0, 8.05, [[5.47, 0], [0.2, 8.9]], 12);
  for (let i = 0; i < 12; i++) {
    const t = i * PI / 6;
    b.rod(i % 2 ? 'sky' : 'blue', [5.48 * cos(t) - 1, 8.06, 5.48 * sin(t)], [-1, 17.2, 0], 0.095, 0.047, 4);
  }
  finial(b, -1, 0, 16.85);
  for (let i = 1; i < 3; i++) b.solidBlock(i, 'chalk', 6.2);
  for (const k of sides) {
    b.at(-1 + k * 5.86, 0, -k * turn, () => {
      b.door(0, 0, 2.86, 4.7, 'heritageTile', true);
      b.sign(0, 6.03, 0.19, 3.85, '#0f565b');
    });
    for (const s of sides) {
      b.at(s > 0 ? 4.5 : (k > 0 ? -6.5 : -5.5), 9 * k, -s * turn, () => {
        for (const x of [-1.57, 1.57]) b.window(x, 1.24, 0, 1.11, 3.11, 'heritageDome', true);
        b.block('heritageTile', 0, 5.29, 0.04, 7.16, 0.63, 0.18);
      });
    }
  }
  // The old hollow plane trunk, low iron guard and an off-centre new leader.
  b.lathe('bark', 12.8, -9.1, 0.16, [[1.13, 0], [0.92, 0.84], [0.78, 3.5], [0.46, 3.37]], 16, 0.88, 0.16);
  for (let i = 0; i < 22; i++) {
    const t = tau * i / 22;
    b.box('iron', 13 + 1.36 * cos(t), 0.21, -9.1 + 1.36 * sin(t), 0.05, 1.08, 0.05);
  }
  b.lathe('iron', 13, -9.1, 1.16, [[1.36, 0], [1.36, 0.11]], 22);
}
