import { beam } from '../architecture.js';
import { bleachers, kiosks, stalls } from './laleh-plan.js';

const { cos, sin, PI } = Math;
const glazes = ['pond', 'blue', 'ivory', 'jade', 'saffron'];

function stock(b, kind, i) {
  if (!kind) {
    for (let j = -1; j <= 1; j++) b.wall('rug', [j * 1.4 - 0.63, -1.42],
      [j * 1.4 + 0.63, -1.42], 0.45, 2.15);
    for (let j = 0; j < 5; j++) {
      for (let k = 0; k < 3; k++) b.box(glazes[(j + k) % 5], (j - 2) * 0.75, 1 + k * 0.066,
        1.33, 0.62, 0.061, 0.59);
      if (j % 2) b.wall('rug', [j * 0.75 - 1.85, 1.846], [j * 0.75 - 1.15, 1.846], 0.15, 1.07);
    }
    return;
  }
  for (const y of [0.85, 1.44, 2.06]) {
    b.box('cedar', 0, y, -1.29, 4.14, 0.069, 0.42);
    for (let j = 0; j < 10; j++) {
      const x = (j - 4.5) * 0.402;
      b.lathe(glazes[(i + j) % 5], x, -1.22, y + 0.067,
        [[0.109, 0], [0.154, 0.19], [0.099, 0.29 + j % 3 * 0.044], [0, 0.34 + j % 3 * 0.044]], 6);
      b.lathe('gilded', x, -1.22, y + 0.211, [[0.15, 0], [0.16, 0.055]], 6);
    }
  }
  for (let j = 0; j < 7; j++) {
    const x = (j - 3) * 0.514;
    if (kind === 1) {
      const h = 0.42 + (j % 3) * 0.12;
      b.lathe(glazes[(j + i) % 5], x, 1.45, 1, [[0.14, 0], [0.22, 0.26],
        [0.08, h], [0.108, h + 0.075], [0.068, h + 0.075], [0.061, h - 0.037]], 10);
      b.lathe('ivory', x, 1.45, 1.17, [[0.201, 0], [0.216, 0.045]], 10);
    } else if (kind === 2) {
      b.box('navy', x, 1, 1.41, 0.465, 0.096, 0.68);
      for (let n = 0; n < 6; n++) {
        const u = x + (n % 2 - 0.5) * 0.196, v = 1.21 + Math.floor(n / 2) * 0.2;
        b.lathe('gilded', u, v, 1.096, [[0.082, 0], [0.082, 0.049]], 7);
        b.lathe(['jade', 'raspberry', 'lilac', 'pond'][(n + j) % 4], u, v, 1.14,
          [[0.07, 0], [0.045, 0.043], [0, 0.049]], 6);
      }
    } else if (kind === 3) {
      b.box('ivory', x, 1, 1.41, 0.49, 0.035, 0.73);
      for (let k = 0; k < 3; k++) for (let t = 0; t <= (j + k) % 3; t++) {
        const v = 1.2 + k * 0.23;
        b.lathe(k % 2 ? 'latte' : 'cedar', x, v, 1.035 + t * 0.078,
          [[0.19, 0], [0.196, 0.062], [0.15, 0.084], [0, 0.084]], 8, 0.61, 0.14);
      }
    } else {
      const samovar = j % 3 === 0;
      b.lathe(samovar ? 'bronze' : 'ivory', x, 1.4, 1, samovar ?
        [[0.2, 0], [0.107, 0.12], [0.216, 0.24], [0.221, 0.54], [0.157, 0.64], [0, 0.67]] :
        [[0.102, 0], [0.148, 0.242], [0, 0.242]], 10);
      if (samovar) b.rod('gilded', [x, 1.27, 1.53], [x, 1.28, 1.81], 0.029);
    }
  }
}

function festoon(b, x, z, width) {
  const p = i => [x + width * (i / 12 - 0.5), 4.76 - 0.83 * sin(i * PI / 12), z];
  for (let i = 0; i < 12; i++) {
    const a = p(i), c = p(i + 1);
    b.rod('iron', a, c, 0.017, 0.017, 4);
    const [u, y] = p(i + 0.5);
    b.lathe('glow', u, z, y, [[0.038, 0], [0.093, -0.119], [0, -0.222]], 6);
    b.quad(['coral', 'jade', 'saffron', 'blue'][i % 4], a, c,
      [u + 0.052, y - 0.49, z - 0.14], [u, y - 0.49, z - 0.14]);
  }
}

export function market(b) {
  b.floor('pavers', -874, -1428, 15, 45, 0.08, 3.66);
  b.floor('pavers', -858.5, -1425.5, 37, 14.5, 0.07, 3.66);
  b.road([-846, -1425.5], [-823, -1420], 4.2, 0.06, 'walk');
  for (const z of [-1410, -1420, -1431, -1441, -1446]) festoon(b, -874, z, 7.3);
  for (const [i, [x, z, a, type]] of stalls.entries()) {
    const shade = ['raspberry', 'pond', 'blue', 'saffron', 'teal'][type];
    b.at(x, z, a, true);
    b.box('wood', 0, -0.21, 0, 4.69, 0.45, 3.7);
    b.box('umber', 0, 0.21, -1.65, 4.68, 2.76, 0.18);
    b.box('wood', 0, 0.17, 1.34, 4.39, 0.773, 0.91);
    b.box('latte', 0, 0.94, 1.36, 4.48, 0.06, 0.96);
    b.wall('faience', [-2.16, 1.805], [2.16, 1.805], 0.32, 0.51, 6);
    for (const s of [-1, 1]) {
      b.box('earth', s * 2.26, 0.17, 0, 0.14, 2.75, 3.51);
      b.box('gilded', s * 2.26, 0.18, 1.77, 0.118, 2.77, 0.115);
    }
    b.box('iron', 0, 2.92, 0, 4.77, 0.18, 3.7);
    b.box('glow', 0, 2.83, 0.13, 3.8, 0.09, 0.26);
    if (i < 14) b.box('iron', 0, 3.05, 1.34, 0.079, 1.78, 0.079);
    for (let j = 0; j < 12; j++) {
      const l = j * 0.4 - 2.4, r = l + 0.4, key = j % 2 ? shade : 'ivory';
      b.quad(key, [l, 2.65, 2.68], [r, 2.65, 2.68], [r, 3.21, 0.97], [l, 3.21, 0.97]);
      b.wall(key, [l, 2.68], [r, 2.68], 2.51, 0.14);
      b.quad(key, [l, 2.51, 2.68], [r, 2.51, 2.68], [r - 0.13, 2.44, 2.68], [l + 0.13, 2.44, 2.68]);
    }
    b.sign(['rugs', 'pottery', 'gems', 'cookies', 'tea'][type], 0, 1.635, 2.42, 0, 2.475, false);
    b.floor('lampPool', 0, 2.11, 6.7, 6.7, 0.15);
    b.floor('shadow', 0, 0, 8, 7, 0.116);
  }
  b.at();
  for (const z of [-1407, -1449]) {
    for (const x of [-877.5, -870.5]) b.box('teal', x, 0, z, 0.16, 4.2, 0.16);
    b.sign('market', -874, z, 7.23, 0, 3.72, false);
  }
  b.sign('market', -844, -1422, 3.62, -PI / 2);
  for (const x of [-884, -877, -870, -860]) b.tree(x, -1451.8, 6.9, 'cypress');
}

export function merchandise(b) {
  for (const [i, [x, z, a, type]] of stalls.entries()) {
    b.at(x, z, a, true);
    stock(b, type, i);
  }
}

export function theatre(b) {
  b.at(-720, -1421);
  b.floor('pavers', 0, 4, 20, 38, 0.071, 3.2);
  b.floor('track', 0, 12, 2.52, 23, 0.084, 3.7);
  for (const [i, [r, start, span]] of bleachers.entries()) {
    const y = 0.52 + Math.floor(i / 2) * 0.08;
    const p = (t, d, h) => [(r + d) * sin(t), h, (r + d) * cos(t)];
    for (let j = 0; j < 10; j++) {
      const a = start + span * j / 10, c = a + span / 10;
      beam(b, 'stone', p(a, 0, y / 2), p(c, 0, y / 2), 0.55, y);
      beam(b, i % 4 < 2 ? 'earth' : 'wood', p(a, 0, y), p(c, 0, y), 0.72, 0.12);
      beam(b, 'wood', p(a, 0.3, y + 0.43), p(c, 0.3, y + 0.43), 0.07, 0.22);
      if (!(j % 3)) b.rod('iron', p(a, 0.31, y), p(a, 0.31, y + 0.48), 0.032, 0.032, 4);
    }
  }
  for (const s of [-1, 1]) {
    for (const z of [-8, 1, 12, 21]) {
      b.tree(12 * s, z, 9.5, 'cypress');
      b.lamp(9.78 * s, z);
    }
    b.flowers(s * 5, 21, 5.2, 1.72, 0);
  }
  b.at(-720, -1425.5, 0, true);
  b.box('brick', 0, -0.3, 0, 14, 1.06, 8);
  b.box('cedar', 0, 0.76, 0, 14.1, 0.127, 8.1);
  b.box('navy', 0, 0.88, -3.64, 13.95, 4.73, 0.23);
  b.wall('rug', [-1.57, -3.45], [1.57, -3.45], 1, 4.45);
  for (const s of [-1, 1]) {
    b.box('bond', s * 6.72, 0.877, 0, 0.42, 4.68, 8);
    for (let i = 0; i < 7; i++) {
      b.lathe(i % 2 ? 'raspberry' : 'plum', s * (4.11 + 0.35 * i), 2.07, 0.88,
        [[0.25, 0], [0.19, 2.6], [0.27, 4.93]], 7);
    }
    b.box('iron', s * 6.1, 0.91, 3.43, 0.91, 1.48, 0.67);
    for (const y of [1.31, 1.97]) b.rod('ink', [s * 6.1, y, 3.77], [s * 6.1, y, 3.81], 0.3, 0, 12);
    b.floor('lampPool', s * 4.6, 4.5, 13, 13, 0.16);
  }
  for (let j = -8; j < 8; j++) {
    const p = (n, z) => [n * 0.93, 5.53 + 1.87 * cos(n * PI / 16) + z * 0.06, z];
    b.quad(j % 2 ? 'teal' : 'pond', p(j, -4.5), p(j + 1, -4.5), p(j + 1, 4.5), p(j, 4.5));
    b.rod('ivory', p(j, -4.5), p(j, 4.5), 0.095);
    b.rod('gilded', p(j, 4.5), p(j + 1, 4.5), 0.125);
    b.ball('glow', ...p(j, 4.61), 0.096, 0.096, 0.096, 6);
  }
  b.sign('stage', 0, 3.59, 7.25, 0, 5.98, false);
}

function puppet(b, x, z, k) {
  b.lathe(k, x, z, 1.36, [[0.42, 0], [0.34, 0.48], [0.1, 0.64]], 10);
  b.ball('latte', x, 2.26, z, 0.39, 0.416);
  b.lathe(k, x, z, 2.52, [[0.52, 0], [0.38, 0.07], [0, 0.62]], 9);
  b.ball('sun', x, 3.14, z, 0.1);
  b.ball('coral', x, 2.19, z + 0.41, 0.085);
  for (const s of [-1, 1]) {
    b.ball('ink', x + s * 0.15, 2.31, z + 0.36, 0.042, 0.062, 0.047, 6);
    const p = [x + 0.59 * s, 2.02 - 0.11 * s, z + 0.16];
    b.rod(k, [x + 0.17 * s, 1.83, z], p, 0.133, 0.083);
    b.ball('latte', ...p, 0.1);
    b.rod('latte', p, [p[0], 4.2, z], 0.009, 0.009, 3);
  }
}

export function kanoon(b) {
  b.floor('pavers', -567, -1261, 39, 32, 0.07, 3.36);
  b.floor('porcelain', -566.75, -1264, 11.6, 17.6, 0.09, 2.6);
  for (const [i, [x, z, w, d]] of kiosks.entries()) {
    const h = [7.6, 5.65, 6.1, 1.24][i];
    b.box(i === 3 ? 'navy' : 'brick', x, 0, z, w, h, d);
    b.box('ivory', x, h, z, w + 0.46, 0.27, d + 0.48);
    if (i > 1) continue;
    b.wall('bond', [x - w / 2, z + d / 2 + 0.01], [x + w / 2, z + d / 2 + 0.01], 0, h, w / 2, h / 3);
    for (let j = -2; j <= 2; j++) {
      const u = x + j * 2.19, v = z + d / 2 + 0.04;
      b.box('navy', u, 1.38, v, 1.48, 2.59, 0.29);
      b.box('glow', u, 1.67, v + 0.15, 1.14, 1.9, 0.03);
      b.box(glazes[(j + 2 + i) % 5], u, 3.82, v, 1.73, 0.82, 0.65);
      for (const s of [-0.48, 0.48]) b.box('wood', u + s, 1.7, v + 0.2, 0.056, 1.93, 0.063);
    }
  }
  b.at(-566.75, -1261);
  b.box('blue', 0, 4.32, -4.11, 11.7, 0.57, 15.92);
  b.floor('navy', 0, -4.11, 11.7, 15.92, 4.305);
  b.sign('kanoon', 0, 3.99, 9.9, 0, 4.94, false);
  b.sign('ticket', 11.7, 3.48, 3, 0, 3.52, false);
  for (const s of [-1, 1]) {
    b.box('glow', s * 3.52, 4.13, -4, 0.13, 0.177, 14.36);
    b.box('plum', s * 3.8, 1.45, -9.93, 1.17, 2.88, 0.47);
    b.seat(s * 4.62, -4, s * PI / 2);
    b.floor('lampPool', s * 3, -4, 12, 13, 0.19);
    b.lamp(s * 7.51, 7.13);
    b.flowers(s * 9.78, 8.2, 6, 1.45, s > 0 ? 1 : 0);
    b.tree(16 * s, 12, 8.85);
  }
  b.wall('navy', [-4.7, -11.9], [4.7, -11.9], 1.4, 2.92);
  for (const [i, k] of ['pond', 'coral', 'saffron'].entries()) puppet(b, i * 1.93 - 1.93, -10.19, k);
  festoon(b, 0, 7, 15);
}
