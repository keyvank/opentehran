import { tau } from '../plaza.js';
import { brass, timber, cedar, ivory, ink, teal, jade, berry } from './lavasan-craft.js';

const silver = 0xb5c6ce, steel = 0x7d8b98, side = [-1, 1];

// The mapped restaurant building is a 21-vertex aircraft silhouette. Loft the
// body along u, with its back low enough to see the high tail from the shore.
function fuselage(b) {
  const sections = [
    [-22.3, 5.85, 0.18], [-20.9, 5.78, 0.69], [-18.4, 5.57, 1.22],
    [-15, 5.17, 1.89], [-12.6, 4.98, 2.17], [-10.8, 4.94, 2.27],
    [13.7, 4.94, 2.27], [15.9, 4.89, 2.21], [17.5, 4.74, 1.95],
    [18.78, 4.4, 1.56], [20.1, 4.27, 1.09], [20.8, 4.17, 0.64], [21.17, 4.14, 0],
  ];
  const p = ([x, y, r], i) => [x, y + r * Math.cos(i * tau / 32), -0.55 + r * Math.sin(i * tau / 32)];
  for (let j = 1; j < sections.length; j++) for (let i = 0; i < 32; i++) {
    const k = Math.min(i, 31 - i), a = sections[j - 1], d = sections[j];
    const key = j === 9 && k >= 2 && k <= 6 ? ink :
      k === 9 ? teal : k === 10 ? jade : k > 10 ? silver : ivory;
    b.quad(key, p(a, i), p(a, i + 1), p(d, i + 1), p(d, i));
  }
  for (const s of side) {
    const z = r => -0.55 + s * r;
    for (let j = 0; j < 31; j++) {
      const x = -10.2 + j * 0.74;
      b.box(ink, x, 5.03, z(2.237), 0.41, 0.59, 0.08);
      b.box(j % 4 === 1 ? ink : 'pane', x, 5.08, z(2.286), 0.336, 0.49, 0.024);
      b.box(silver, x, 5.53, z(2.286), 0.36, 0.045, 0.04);
    }
    b.box(silver, 13.6, 4.14, z(2.19), 1.25, 2.17, 0.22);
    b.box(ink, 13.6, 4.23, z(2.315), 1.08, 1.98, 0.09);
    b.box('pane', 13.6, 4.26, z(2.37), 0.96, 1.9, 0.04);
    b.label(1, -3, 6.24, z(2.01), 4.23, s > 0 ? 0 : Math.PI);
    // Raked fin with a painted double chevron and a high tailplane.
    b.quad(teal, [-12, 6.53, z(0.39)], [-19.2, 6.25, z(0.39)],
      [-21.9, 13.17, z(0.13)], [-19.04, 13.17, z(0.13)]);
    for (let k = 0; k < 2; k++) {
      const a = k * 0.94;
      b.quad(k ? ivory : brass, [-16 - a, 9.02 + a, z(0.32)], [-19.98 - 0.36 * a, 9.77 + a, z(0.32)],
        [-20.25 - 0.36 * a, 10.37 + a, z(0.32)], [-16.59 - a, 9.63 + a, z(0.32)]);
    }
    b.quad(silver, [-18.4, 12.98, z(0)], [-22.5, 12.98, z(0)],
      [-23.8, 13.1, z(5.52)], [-22.37, 13.1, z(5.52)]);
    const root = [4.5, 3.91, z(1.23)], tip = [-5.68, 5.29, z(16.32)];
    const aft = [-4.3, 3.91, z(1.23)], end = [-8.23, 5.29, z(16.32)];
    b.quad(silver, root, tip, end, aft);
    const lower = (a, q) => [a[0], a[1] - q, a[2]];
    b.quad(steel, lower(root, 0.55), lower(tip, 0.16), end, aft);
    b.quad(ivory, root, tip, lower(tip, 0.16), lower(root, 0.55));
    b.quad(teal, end, tip, [-6.62, 6.64, z(16.82)], [-7.48, 6.64, z(16.82)]);
    b.pod(s > 0 ? berry : jade, tip[0], tip[1], tip[2], 0.21, 0.16, 0.15);
    for (const r of [6, 9, 12, 15]) {
      const x = -4.3 - (r - 1.23) * 0.258, y = 3.79 + (r - 1.23) * 0.09;
      b.rod(steel, [x + 1.5, y, z(r)], [x - 0.73, y, z(r)], 0.2, 0.064, 6);
      b.box('light', x + 0.36, y - 0.16, z(r), 0.34, 0.07, 0.16);
    }
    // Rear nacelles, inlet lips and blades seen from the dining terrace.
    const tube = (m, x, r, u, d) => b.rod(m, [x, 5.65, z(2.76)], [u, 5.65, z(2.76)], r, d, 14);
    b.box(silver, -14.86, 5.33, z(1.97), 2.1, 0.44, 1.4);
    tube(teal, -17.27, 0.81, -12.56, 1.05);
    tube(silver, -12.56, 1.05, -12.21, 0.95);
    tube(ink, -12.21, 0.95, -12.43, 0.01);
    tube(silver, -12.38, 0.25, -12.07, 0.03);
    tube(steel, -17.27, 0.81, -18.03, 0.59);
    tube(ink, -18.03, 0.59, -17.88, 0);
    for (let i = 0; i < 9; i++) {
      const a = i * tau / 9;
      b.rod(steel, [-12.19, 5.65, z(2.76)],
        [-12.2, 5.65 + 0.82 * Math.sin(a), z(2.76 + 0.82 * Math.cos(a))], 0.045, 0.025, 4);
    }
  }
  for (const [ax, ay, bx, by] of [[-12, 6.53, -19.04, 13.17], [-19.2, 6.25, -21.9, 13.17]])
    b.quad(teal, [ax, ay, -0.94], [ax, ay, -0.16], [bx, by, -0.42], [bx, by, -0.68]);
}

function supports(b) {
  for (const [x, z, r] of [[-2.2, -4.25, 0.58], [-2.2, 3.15, 0.58], [14.9, -0.55, 0.43]]) {
    const y = b.h(x, z) + 0.14;
    b.box(steel, x, y - 0.29, z, 2.9 * r, 0.38, 2.5 * r);
    b.rod(silver, [x, y + r, z], [x, 3.76, z], 0.15, 0.23);
    for (const s of side) {
      const q = z + s * 0.53;
      b.rod(ink, [x, y + r, z + s * 0.11], [x, y + r, q], r, r, 12);
      b.rod(ink, [x, y + r, q], [x, y + r, q + s * 0.026], r, r * 0.56, 12);
      b.rod(silver, [x, y + r, q + s * 0.026], [x, y + r, q + s * 0.076], r * 0.56, 0, 10);
    }
  }
  const bottom = b.h(13.6, 10.8) + 0.1;
  b.box(teal, 13.6, 3.97, 2.65, 2.17, 0.25, 2.62);
  b.floor(ink, 13.6, 2.65, 2.17, 2.62, 3.97);
  for (let j = 0; j < 21; j++) {
    const y = 4.22 + (bottom - 4.22) * (j / 21);
    b.box(cedar, 13.6, y - 0.245, 4.12 + j * 0.328, 2.06, 0.245, 0.337);
    b.box('light', 13.6, y - 0.062, 4.298 + j * 0.328, 1.93, 0.035, 0.025);
  }
  for (const s of side) {
    const u = 13.6 + s * 1.01;
    b.post(ink, u, 2.5, 6.33, 0.09);
    b.rod(ink, [u, 4.17, 3.94], [u, 6.31, 3.94], 0.054);
    for (const y of [-0.24, 0.44, 0.95]) {
      b.span(y < 0 ? teal : brass, [u, 4.22 + y, 3.94], [u, bottom + y, 10.88], 0.094, y < 0 ? 0.32 : 0.087);
      b.span(brass, [u, 4.22 + y, 1.74], [u, 4.22 + y, 3.94], 0.077);
    }
    for (let i = 0; i <= 8; i++) {
      const y = 4.22 + (bottom - 4.22) * i / 8;
      b.box(ink, u, y - 0.3, 3.94 + i * 0.867, 0.05, 1.27, 0.05);
    }
  }
  b.box(teal, 13.6, 6.3, 3, 4.95, 0.15, 2.38);
  b.floor(ink, 13.6, 3, 4.95, 2.38, 6.29);
  b.label(0, 13.6, 6.72, 4.31, 4.9);
}

export function jet(b) {
  b.floor('_pavers', -1, 0.5, 45, 28, 0.085, 3);
  b.floor('_walk', -1, 0.5, 43.8, 26.8, 0.105, 3);
  b.ribbon('_porcelain', 3.1, [[-19, 22.6], [-19, 14], [-15.5, 9], [-15.5, 0]], 0.112);
  b.ribbon('_porcelain', 3.4, [[13.6, 11], [13.6, 15], [20, 26], [18, 38], [15, 41]], 0.112);
  b.floor('_shadow', -1, -0.55, 52, 14, 0.135);
  b.floor('_shadow', -3, 0, 15, 39, 0.136);
  fuselage(b);
  supports(b);
  // Open counter below the nose. Keep both sides of the aircraft passable.
  b.box(timber, 6.6, -0.43, 0, 6.3, 1.35, 2.06);
  b.box(ivory, 6.6, 0.92, 0, 6.46, 0.095, 2.17);
  for (let j = 0; j < 19; j++) b.box(cedar, 3.65 + j * 0.33, -0.39, 1.05, 0.16, 1.23, 0.05);
  b.label(2, 7.08, 0.46, 1.16, 2.62);
  for (let j = 0; j < 6; j++) b.tea(4.41 + j * 0.39, 1.016, 0.54);
  for (const x of [7.6, 8.44]) {
    b.lathe(brass, x, 0.18, 1.016,
      [[0.21, 0], [0.14, 0.17], [0.29, 0.42], [0.28, 0.69], [0.16, 0.78], [0.06, 1.02]], 12);
    b.rod(ink, [x, 1.28, 0.33], [x, 1.23, 0.57], 0.051);
    for (const s of side) b.box(timber, x + s * 0.3, 1.57, 0.18, 0.14, 0.073, 0.09);
  }
  b.floor('_lampPool', 6.6, 0, 10, 9, 0.15);
}
