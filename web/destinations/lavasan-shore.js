import * as T from '../vendor/three.module.min.js';
import { tau } from '../plaza.js';
import { Valley, ink, timber, cedar, brass, teal, jade, ivory, cream, berry } from './lavasan-craft.js';

const { sin, cos, PI } = Math, sides = [-1, 1];

function bench(b, x, z) {
  const y = b.h(x, z);
  b.floor('_shadow', x, z, 3.8, 1.65, 0.125);
  for (const i of sides) {
    b.box(ink, x + i, y - 0.09, z, 0.11, 0.61, 0.48);
    b.box(ink, x + i, y + 0.47, z - 0.23, 0.1, 0.56, 0.1);
  }
  for (let j = 0; j < 4; j++) b.box(cedar, x, y + 0.52, z - 0.23 + j * 0.15, 2.64, 0.074, 0.135);
  for (let j = 0; j < 2; j++) b.box(timber, x, y + 0.71 + j * 0.17, z - 0.22, 2.64, 0.14, 0.071);
}

function pavilion(b) {
  const p = (i, r, h) => [r * cos((i + 0.5) * PI / 4), h, r * sin((i + 0.5) * PI / 4)];
  b.floor('_shadow', 0, 0, 14, 14, 0.14);
  b.ring('_pavers', 0, 0, 0.076, 5.95, 5.95, 5.95, 32);
  b.ring('_porcelain', 0, 0, 0.086, 5.6, 5.6, 5.6, 32);
  b.ring('_faience', 0, 0, 0.098, 4.9, 4.9, 0.36, 32);
  b.ring('_faience', 0, 0, 0.099, 1.55, 1.55, 1.55, 8);
  for (let i = 0; i < 8; i++) {
    const [x, , z] = p(i, 4.4, 0);
    b.post(timber, x, z, 3.56, 0.157, 0.56);
    b.lathe(brass, x, z, 2.56, [[0.161, 0], [0.2, 0.18], [0.17, 0.42], [0.43, 0.85]], 8);
    for (const s of sides) b.rod(cedar, [x, 2.48, z], p(i + s * 0.31, 4.14, 3.36), 0.088);
    b.span(timber, p(i, 4.4, 3.4), p(i + 1, 4.4, 3.4), 0.24, 0.32);
    b.span(brass, p(i, 5.8, 3.61), p(i + 1, 5.8, 3.61), 0.13, 0.17);
    b.quad(teal, p(i, 5.8, 3.69), p(i + 1, 5.8, 3.69), p(i + 1, 0.67, 5.58), p(i, 0.67, 5.58));
    b.quad(timber, p(i, 5.77, 3.6), p(i + 1, 5.77, 3.6), p(i + 1, 0.67, 5.49), p(i, 0.67, 5.49));
    b.rod(jade, p(i, 5.97, 3.65), p(i, 0.43, 5.7), 0.093, 0.057);
    for (let k = 1; k < 5; k++) {
      const a = k / 5;
      const q = (r, y) => p(i, r, y).map((v, j) => v * (1 - a) + p(i + 1, r, y)[j] * a);
      b.span(0x075861, q(5.77, 3.69), q(0.71, 5.57), 0.041, 0.052);
      b.rod(cedar, q(4.4, 3.3), q(4.4, 2.97), 0.022, 0.022, 4);
      const [u, , v] = q(4.4, 3.06);
      b.pod('light', u, 3.01 - 0.12 * sin(k * PI / 5), v, 0.062);
    }
  }
  b.lathe(brass, 0, 0, 5.48, [[0.74, 0], [0.52, 0.35], [0.16, 0.53], [0.11, 0.82], [0, 1.23]], 8);
  b.rod(brass, [0, 5.53, 0], [0, 3.39, 0], 0.043);
  b.lathe('light', 0, 0, 2.58, [[0, 0], [0.43, 0.28], [0.32, 0.66], [0, 0.86]], 8);
  b.floor('_lampPool', 0, 0, 9.2, 9.2, 0.155);
  b.label(3, -3.1, 3.57, -3.1, 3.46, 3 * PI / 4);
  b.label(10, 0, 3.53, 4.41, 3.15);
  for (const s of sides) {
    const x = 3.34 * s, y = b.h(x, 0);
    b.box(timber, x, y, 0, 0.96, 0.53, 2.61);
    b.floor('faience', x, 0, 0.92, 2.57, y + 0.544, 1.1);
    for (const j of sides) b.box(berry, x, y + 0.54, j * 0.96, 0.86, 0.19, 0.52);
    b.disc(brass, x, 0, y + 0.55, 0.28, 0.28, 0.044, 12);
    for (const j of sides) b.tea(x, y + 0.594, j * 0.13);
  }
  bench(b, 0, -3.4);
}

function bank(b) {
  for (let j = -10; j <= 10; j++) {
    const x = 3 * j, z = 21.8, y = b.h(x, z);
    b.box(timber, x, y - 0.08, z, 0.24, 1.14, 0.24);
    b.box(brass, x, y + 1.06, z, 0.29, 0.083, 0.29);
    if (j % 2 === 0) {
      b.pod('light', x, y + 1.27, z, 0.115, 0.183, 0.115);
      b.floor('_lampPool', x, z, 4, 4, 0.151);
    }
    if (j === 10) continue;
    for (const h of [0.35, 0.61, 0.95])
      b.span(h > 0.7 ? cedar : ink, [x, y + h, z], [x + 3, b.h(x + 3, z) + h, z], h > 0.7 ? 0.115 : 0.045);
  }
  for (const u of [-31, -24, -18, -10, 8, 13, 22, 28]) {
    for (let i = 0; i < 27; i++) {
      const x = u - 2 + b.rand() * 4, z = 23.79 - 0.014 * x + b.rand() * 1.7;
      const y = b.h(x, z), h = y + 0.44 + b.rand() * 0.98;
      b.quad(i % 2 ? 0x7d8f39 : 0xa99949, [x - 0.06, y, z], [x + 0.03, y, z],
        [x + 0.32 * sin(i), h, z + 0.23], [x + 0.19 * sin(i), h - 0.37, z + 0.1]);
      if (i % 3) continue;
      b.rod(0x79854c, [x, y, z], [x, h, z], 0.022, 0.013, 3);
      b.rod(0x845326, [x, h - 0.24, z], [x, h, z], 0.042, 0.033, 5);
      b.pod(0x9b816c, x, y + 0.033, z, 0.32, 0.22, 0.26, 5);
    }
  }
  for (let j = 0; j < 125; j++) {
    const x = -44 + b.rand() * 88, z = 26 + b.rand() * 37;
    b.floor('_ripple', x, z, 0.42 + b.rand() * 1.6, 0.035 + b.rand() * 0.085, 0.057);
  }
}

// One moving batch. All four ducks follow the local sloping water mesh.
export function shore(b, group, mats) {
  pavilion(b);
  for (const x of [-14, 14]) bench(b, x, 10);
  bank(b);
  const flock = new T.Group(), ducks = new Valley(b.site);
  group.add(flock);
  for (const [x, z] of [[-3, 0], [-1.4, 1.2], [0.1, -0.5], [2, 0.4]]) {
    const y = b.h(x, 28 + z) + 0.092;
    ducks.pod(0xab8867, x, y, z, 0.37, 0.19, 0.19, 8);
    ducks.pod(ink, x - 0.09, y + 0.065, z, 0.27, 0.135, 0.206, 6);
    ducks.pod(teal, x + 0.22, y + 0.22, z, 0.131, 0.17, 0.131);
    ducks.pod(brass, x + 0.39, y + 0.184, z, 0.09, 0.033, 0.067);
    ducks.ring('ripple', x, z, y - 0.033, 0.76, 0.39, 0.04, 14);
  }
  ducks.emit(flock, mats);
  const level = b.h.bind({ site: b.site, base: b.base });
  const origin = level(0, 28);
  return time => {
    const u = 10 * sin(time / 15500), v = 28 + 0.54 * cos(time / 4600);
    flock.position.set(u, level(u, v) - origin + 0.011 * sin(time / 430), v);
  };
}

// A rideable-size rack and one enlarged, ground-mounted cycle sculpture.
function bicycle(b, x, z, size, color) {
  const base = b.h(x, z) + (size > 1 ? 0.52 : 0.12);
  const p = (u, h, v = 0) => [x + size * u, base + size * h, z + size * v];
  const n = size > 1 ? 28 : 14;
  for (const s of sides) {
    const pt = i => p(s * 0.56 + 0.34 * cos(i * tau / n), 0.34 + 0.34 * sin(i * tau / n));
    for (let i = 0; i < n; i++) {
      const a = pt(i), d = pt(i + 1);
      b.rod(ink, a, d, 0.026 * size, 0.026 * size, 5);
      if (i % 2 === 0) b.rod(brass, p(s * 0.56, 0.34), a, 0.006 * size, 0.004 * size, 3);
    }
    b.pod(brass, ...p(0.56 * s, 0.34), 0.047 * size);
  }
  for (const [a, h, u, v] of [[-0.56, 0.34, -0.08, 0.29], [-0.08, 0.29, -0.23, 0.94],
    [-0.56, 0.34, -0.21, 0.78], [-0.21, 0.78, 0.36, 0.77], [0.36, 0.77, -0.08, 0.29],
    [0.56, 0.34, 0.31, 0.91], [0.31, 0.91, 0.46, 0.99]])
    b.rod(color, p(a, h), p(u, v), 0.031 * size, 0.026 * size, 6);
  b.rod(ink, p(0.46, 0.99, -0.24), p(0.46, 0.99, 0.24), 0.022 * size, 0.022 * size, 6);
  b.pod(timber, ...p(-0.25, 0.94), 0.136 * size, 0.043 * size, 0.089 * size);
  b.rod(brass, p(-0.08, 0.29), p(-0.08, 0.29, 0.06), 0.089 * size, 0, 10);
}

export function cycle(b) {
  for (const x of [-13.9, 13.9]) bench(b, x, 5);
  b.disc(0x748836, 0, 0, -0.19, 4.46, 1.7, 0.63);
  b.ring(ivory, 0, 0, 0.457, 4.48, 1.72, 0.25, 36);
  bicycle(b, 0, 0, 4.3, 0xe56b27);
  b.label(4, 0, 0.72, 1.59, 3.56);
  for (let j = 0; j < 20; j++) {
    const a = tau * j / 20;
    b.bouquet(3.79 * cos(a), 0.42, 1.04 * sin(a), 0.72);
  }
  b.floor('_walk', 0, -15.1, 15, 7.7, 0.082, 3);
  b.floor('_shadow', 0, -15.1, 19, 10, 0.148);
  b.box(timber, 0, 0, -17.9, 14.14, 3.63, 0.5);
  for (let i = -16; i <= 16; i++) b.box(cedar, i * 0.41, 0.3, -17.63, 0.18, 3.31, 0.061);
  for (const s of sides) b.post(ink, 6.9 * s, -12.1, 3.68, 0.14, 0.41);
  for (let i = -7; i <= 7; i++) {
    const x = i * 1.02;
    b.quad(i % 2 ? teal : jade, [x - 0.51, 3.63, -18.4], [x + 0.51, 3.63, -18.4],
      [x + 0.51, 3.85, -11.2], [x - 0.51, 3.85, -11.2]);
    b.box(ink, x, 3.55, -14.8, 0.066, 0.14, 7.23);
  }
  b.box(ink, 0, 3.49, -11.26, 15.43, 0.42, 0.15);
  b.label(5, 0, 3.48, -11.15, 4.37);
  for (const s of sides) {
    b.floor('_lampPool', 3.6 * s, -15.5, 7, 7, 0.159);
    b.box('light', 3.6 * s, 3.43, -15.2, 5.42, 0.09, 0.16);
    for (let j = 0; j < 2; j++) for (let k = 0; k < 2; k++) {
      const x = s * (2.36 + j * 2.47), z = -16.3 + k * 0.88;
      bicycle(b, x, z, 1, [jade, ivory, berry, brass][j * 2 + k]);
      b.post(ink, x - 0.56, z - 0.13, b.h(x, z) + 0.58, 0.032);
    }
  }
}
