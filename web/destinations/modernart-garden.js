import { beam } from '../architecture.js';
import { height } from '../terrain.js';
import { hood, Studio } from './modernart-kit.js';
import { bollards, chevrons, gardenSeats, markers, pools, rills, sculpture } from './modernart-plan.js';

const { sin, cos, PI } = Math;

// Breath. Two expanding sections on a continuous, weaving bronze loop; one
// face is polished, the other is left to oxidise. The holes are open geometry.
function breath(b) {
  const point = (t, j) => {
    const r = 0.39 + 0.22 * cos(t * 3 - 0.25), a = (j + 0.5) * PI / 5 + t;
    const k = cos(a) * r;
    return [2.34 * sin(t) + k * sin(t) + 0.41 * cos(t * 2),
      3.28 - 2.33 * cos(t) - k * cos(t) + 0.46 * sin(t * 2),
      0.76 * sin(t * 2 - 0.44) + r * sin(a)];
  };
  for (let i = 0; i < 56; i++) for (let j = 0; j < 10; j++) {
    const t = i * PI / 28, a = t + PI / 28;
    b.quad(j === 1 || j === 5 ? 'brass' : j > 5 ? 'verdigris' : 'copper',
      point(t, j), point(a, j), point(a, j + 1), point(t, j + 1));
  }
  // A second, narrower bow crosses through the opening, anchoring the loop.
  const p = (t, w, d) => [0.12 + 1.23 * sin(2 * t) + w * (0.36 + 0.23 * sin(t)),
    0.42 + 1.9 * t + w * 0.19 * cos(t), 0.73 * cos(t) + 0.13 * d];
  for (let i = 0; i < 32; i++) {
    const t = i * 0.094, a = t + 0.094;
    for (const k of [-1, 1]) {
      b.quad(k > 0 ? 'brass' : 'copper', p(t, -1, k), p(t, 1, k), p(a, 1, k), p(a, -1, k));
      b.quad('oxide', p(t, k, -1), p(t, k, 1), p(a, k, 1), p(a, k, -1));
    }
  }
}

// Flight. Only the two balanced paper-like vanes turn; the bearings and
// tapered steel mast are fixed, including when the animation sleeps.
function mast(b) {
  b.lathe('castIron', 0, 0, 0.46, [[1.14, 0], [1.01, 0.21], [0.51, 0.31],
    [0.23, 1.82], [0.154, 3.5], [0.22, 3.65]], 12);
  for (const s of [-1, 1]) {
    b.rod('garnet', [s * 1.26, 0.45, 0], [0, 2.95, 0], 0.24, 0.1, 5);
    b.disc('brass', 0, 0, 3.44 + s * 0.13, 0.23, 0.23, 0.09, 12);
  }
}
export function vanes(parent, materials) {
  const b = new Studio();
  b.base = 0;
  for (const s of [-1, 1]) {
    const p = (x, y, z) => [s * x, y + 4.1 + (s > 0 ? 0.52 : 0), s * z];
    b.rod('castIron', p(0, 0, 0), p(2.4, 1.09, -0.22), 0.088, 0.044, 6);
    b.quad('garnet', p(0, 0, 0), p(1.7, -0.54, 0.15), p(3.47, 1.39, -0.38), p(1.7, 0.84, -0.19));
    b.quad('cinnabar', p(0, 0, 0), p(1.7, 0.84, -0.19), p(3.47, 1.39, -0.38), p(1.94, 2.48, 0.49));
    b.quad('garnet', p(0, 0, 0), p(1.94, 2.48, 0.49), p(1.7, 1.13, 1.22), p(0.35, 0.44, 0.66));
    b.quad('cinnabar', p(1.7, -0.54, 0.15), p(2.85, -1.61, 0.81),
      p(2.66, -0.36, 0.34), p(3.47, 1.39, -0.38));
  }
  b.rod('brass', [0, 4.07, 0], [0, 4.71, 0], 0.16, 0.11, 12);
  b.finish(parent, materials);
  const [x, z] = sculpture[1];
  parent.position.set(x, height(x, z), z);
}

function rain(b) {
  for (let i = -7; i <= 7; i++) {
    const x = i * 0.23, z = 0.36 * sin(i * 0.72), h = 2.9 + 1.1 * cos(0.52 * i);
    b.rod('silver', [x, 0.45, z], [x, h, z], 0.093, 0.057, 6);
    b.rod('brass', [x, h, z], [x - 0.43, h + 0.64, z - 0.08], 0.081, 0.044, 6);
  }
}
function letters(b) {
  for (const [x, y, w, h] of [[-1.42, 0.45, 0.47, 2.35], [0, 2.58, 2.86, 0.42],
    [1.4, 0.45, 0.53, 2.55], [0.57, 0.95, 0.45, 1.88], [-0.28, 0.86, 2.02, 0.41],
    [-0.56, 1.12, 0.41, 0.85], [-0.41, 2.95, 0.41, 1], [0.2, 3.66, 1.41, 0.39]])
    b.box('brass', x, y, 0, w, h, 0.71);
  for (const s of [-1, 1]) b.box('garnet', s * 0.32 + 0.33, 3.13, 0, 0.31, 0.31, 0.54);
}
function swell(b) {
  const p = (i, t, z) => [i * 0.34 - sin(t) + t * 0.73,
    0.41 + t * (2.12 + 0.83 * sin(i * 0.51)), 0.62 * cos(i * 0.5) + z * sin(t * 2.3)];
  for (let i = -5; i <= 5; i++) for (let k = 0; k < 8; k++) {
    const a = k / 8, d = (k + 1) / 8;
    b.quad(i % 3 ? 'verdigris' : 'copper', p(i, a, -0.48), p(i, a, 0.48),
      p(i, d, 0.48), p(i, d, -0.48));
    b.rod('brass', p(i, a, 0.48), p(i, d, 0.48), 0.034, 0.034, 4);
  }
}

function plinth(b, w, d, caption) {
  b.floor('shadow', 0, 0, w + 3.9, d + 2.9, 0.12);
  b.box('cement', 0, -0.29, 0, w, 0.58, d);
  b.box('iron', 0, 0.29, 0, w - 0.15, 0.087, d - 0.15);
  b.box('stone', 0, 0.377, 0, w, 0.09, d);
  b.label(caption, 0, 0.24, d / 2 + 0.03, 1.1);
  for (const s of [-1, 1]) {
    b.box('iron', w * 0.411 * s, 0.46, d * 0.41, 0.24, 0.05, 0.17);
    b.floor('glow', w * 0.411 * s, d * 0.41, 0.21, 0.13, 0.516);
    b.floor('lampPool', s * w * 0.41, d * 0.44, 6, 6, 0.15);
  }
}

function channel(b, x, z, w) {
  // Water stays level within each check dam as the grade falls east.
  const n = Math.ceil(w / 5), span = w / n;
  for (let i = 0; i < n; i++) {
    b.at(x - w / 2 + span * (i + 0.5), z, 0, true);
    b.box('blue', 0, -0.24, 0, span, 0.42, 1.46);
    b.floor('pool', 0, 0, span, 1.34, 0.191);
    for (const s of [-1, 1])
      b.box('cement', 0, -0.13, 0.71 * s, span, 0.39, 0.17);
    b.box('teal', span / 2 - 0.05, -0.08, 0, 0.1, 0.34, 1.26);
    b.tree(0.42, 1.8, 1.55, 'hedge');
  }
}

export function marker(b, [x, z, a], id) {
  b.at(x, z, a, true);
  b.stone(0, 0, 2.58, 0.32, 0.89);
  for (const s of [-1, 1]) {
    b.box('ink', s * 1.13, 0.93, 0, 0.071, 0.86, 0.075);
    b.label(id, 0, 1.65, 0.048 * s, 2.48, s);
  }
  b.box('glow', 0, 2.01, 0, 2.4, 0.03, 0.19);
  b.floor('lampPool', 0, 0, 6, 6, 0.17);
}

export function garden(b) {
  for (const [i, [x, z, a, w, d]] of sculpture.entries()) {
    b.at(x, z, a, true);
    plinth(b, w, d, ['air', 'flock', 'rain', 'letters', 'wave'][i]);
    [breath, mast, rain, letters, swell][i](b);
  }
  for (const args of rills) channel(b, ...args);
  for (const [x, z, a] of chevrons) {
    b.at(x, z, a, true);
    b.stone(0, 0, 8.33, 2.54, 2.18);
    b.box('cement', 0, 2.29, 0, 8.35, 0.42, 2.55);
    b.box('iron', 0, 2.71, 0, 8.38, 0.055, 2.6);
    b.box('glow', 0, 2.29, 1.29, 7.6, 0.038, 0.07);
    hood(b, 2.81, 2.94);
  }
  for (const p of gardenSeats) {
    b.at(...p, true);
    b.lowSeat();
  }
  for (const p of markers.slice(0, 2)) marker(b, p, 'garden');
  b.at();
  // Entry through the break in the rill. Leave the long lawn uninterrupted.
  b.floor('pavers', -855, -1278.9, 3.16, 66, 0.069, 3.2);
  b.floor('porcelain', -855, -1308.5, 6, 3.42, 0.082, 3);
  for (let i = 0; i < 7; i++)
    b.floor('porcelain', -855 - 0.47 * i, -1313 - i * 1.4, 1.52, 1, 0.061, 3);
  for (const [x, z] of bollards) {
    b.box('iron', x, 0, z, 0.17, 0.82, 0.17);
    b.box('glow', x, 0.82, z, 0.16, 0.21, 0.16);
    b.box('iron', x, 1.03, z, 0.21, 0.055, 0.21);
    b.floor('lampPool', x, z, 8.3, 8.3, 0.15);
  }
  for (let i = 0; i < 8; i++) {
    b.tree(-904 + 7.3 * i, -1369.4 + sin(i) * 2, 10.1 + 1.8 * cos(i));
    b.tree(-904 + 0.61 * i, -1364 + 8.4 * i, 8.8 + sin(i * 5), i % 2 ? 'cedar' : 'plane');
    b.tree(-849 + 1.39 * i, -1369 + 8 * i, 9.5 + 2 * cos(i * 7), i % 3 ? 'plane' : 'cypress');
  }
  for (const [x, z] of [[-883,-1349], [-879,-1353], [-895,-1316], [-864,-1364],
    [-860,-1354], [-888,-1316], [-841,-1302], [-842,-1295]])
    b.tree(x, z, 8.9 + 1.42 * sin(x), 'cypress');
}

// Smaller castings on the four islands. Paired striding and upright forms
// face the café; the entrance pair catch the skyline between their fins.
export function courtWorks(b) {
  for (const [i, [u, v]] of pools.entries()) {
    b.place(u, v);
    b.stone(0, 0, 2.9, 10.8, 0.31);
    b.floor('pool', 0, 0, 2.58, 10.49, 0.453);
    for (const s of [-1, 1]) {
      const z = s * 3.36;
      b.box('ink', 0, 0.44, z, 1.21, 0.18, 1.21);
      b.box('stone', 0, 0.62, z, 1.31, 0.14, 1.31);
      b.floor('lampPool', 0, z, 5.2, 5.2, 0.127);
      for (const d of [-1, 1]) {
        b.box('glow', d * 1.27, 0.43, z, 0.052, 0.03, 2.35);
        if (s < 0) {
          const hip = [0, 1.97, z], shoulder = [i ? 0 : -0.18, 2.86, z];
          b.rod('castIron', [d * (i ? 0.14 : 0.48), 0.75, z + d * 0.24], hip, 0.052, 0.146);
          b.rod('brass', shoulder, [d * 0.32, 2.01, z - d * 0.26], 0.098, 0.045);
          if (d > 0) {
            b.rod('verdigris', hip, shoulder, 0.209, 0.31);
            b.ball('brass', shoulder[0], 3.09, z, 0.164, 0.27, 0.161, 8);
          }
        } else if (i) {
          for (let k = 0; k < 7; k++) {
            const x = d * (0.23 + k * 0.085);
            beam(b, k % 2 ? 'brass' : 'copper', [0, 0.76, z], [x, 2.86 - k * 0.19,
              z + 0.34 * cos(k * PI / 6)], 0.14, 0.19);
          }
        } else {
          const p = t => [d * (0.39 + 0.32 * sin(t)), 1.76 + 0.97 * cos(t),
            z + 0.33 * sin(t) + d * 0.11];
          for (let k = 0; k < 18; k++)
            b.rod('verdigris', p(k * PI / 9), p((k + 1) * PI / 9), 0.115, 0.115, 5);
        }
      }
    }
  }
}
