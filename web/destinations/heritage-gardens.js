import { beam } from '../architecture.js';
import { sides, turn } from './heritage-craft.js';

// Small winged roundel in relief, repeated on the stone portico and the
// public brick gate. Keep the individual feather courses visible edge-on.
function roundel(b, y, z, s) {
  for (const k of sides) for (let j = 0; j < 3; j++) {
    const x = (1.84 - 0.21 * j) * k;
    const p = (a, h) => [a * s, y + h * s, z + j * 0.016];
    beam(b, j === 1 ? 'gold' : 'bronze', p(0.25 * k, 0.1 - j * 0.12), p(x, 0.35 - j * 0.15), 0.11, 0.12 * s);
    for (let i = 0; i < 6; i++) {
      const u = x * (1 - 0.119 * i);
      beam(b, 'gold', p(u, 0.32 - j * 0.15 - i * 0.03), p(u - k * 0.079, 0.2 - j * 0.15 - i * 0.03), 0.13, 0.045);
    }
  }
  b.ball('gold', 0, y, z + 0.08, 0.41 * s, 0.41 * s, 0.08);
  b.ball('bronze', 0, y, z + 0.12, 0.29 * s, 0.29 * s, 0.07);
}

function bullCapital(b, x, z) {
  b.lathe('granite', x, z, 0.21, [[0.56, 0], [0.56, 0.65], [0.42, 0.85],
    [0.35, 0.94], [0.29, 4.65], [0.54, 4.77], [0.55, 4.94]], 20, 1, 0.087);
  b.box('marble', x, 5.09, z, 0.88, 0.72, 0.9);
  for (let i = 0; i < 4; i++) b.at(x, z, i * turn, () => {
    b.box('granite', 0, 5.23, 0.51, 0.42, 0.41, 0.41);
    b.box('sand', 0, 5.12, 0.69, 0.29, 0.29, 0.29);
    for (const k of sides) b.rod('cream', [0.18 * k, 5.59, 0.63], [0.29 * k, 5.88, 0.69], 0.084, 0.014, 5);
  });
  b.box('granite', x, 5.84, z, 1.24, 0.36, 1.16);
}

export function adorian(b) {
  b.solidBlock(0, 'marble', 7.7);
  b.solidBlock(1, 'laneBrick', 4.49);
  for (const [x, z] of b.q.posts) bullCapital(b, x, z);
  b.box('granite', 0, 6.03, 7.08, 15.92, 0.32, 3.2);
  b.box('marble', 0, 6.33, 7.03, 15.7, 1.17, 3.09);
  b.box('granite', 0, 7.49, 7, 16.25, 0.36, 3.52);
  b.box('chalk', 0, 7.85, 7, 16.58, 0.14, 3.68);
  roundel(b, 6.88, 8.67, 1.14);
  for (let i = -16; i <= 16; i++) {
    const x = i * 0.48;
    b.lathe('marble', x, 8.41, 7.97, [[0.14, 0], [0.087, 0.22], [0.16, 0.37], [0.08, 0.72]], 6);
    if (i % 5 === 0) {
      b.box('granite', x, 7.98, 8.37, 0.37, 0.96, 0.45);
      b.ball('marble', x, 9.05, 8.37, 0.19, 0.23);
    }
    if (Math.abs(i) > 5)
      b.box('sand', x, 6.51, 8.6, 0.27, 0.78, 0.09);
  }
  b.box('granite', 0, 8.67, 8.41, 15.8, 0.19, 0.38);
  b.door(0, 5.6, 2.19, 3.93, 'granite');
  for (const k of sides) {
    for (const x of [3.05, 5.46]) {
      b.box('granite', k * x, 1.12, 5.57, 1.39, 3.75, 0.17);
      b.wall('heritageGlass', [k * x - 0.51, 5.71], [k * x + 0.51, 5.71], 1.27, 3.46);
      for (let i = 0; i <= 4; i++) b.box('chalk', k * x, 1.26 + 0.85 * i, 5.78, 1.07, 0.066, 0.05);
      b.box('chalk', k * x, 1.27, 5.77, 0.078, 3.46, 0.07);
    }
    b.at(8 * k, 0, -turn * k, () => {
      for (const x of [-4, -1.5, 1, 3.5]) b.window(x, 1.35, 0, 1.16, 3.24, 'granite');
    });
  }
  b.sign(0, 5.05, 5.76, 3.7, '#5c311e');
  b.at(-11, 13, -turn, () => {
    for (let j = -2; j <= 2; j++) b.window(j * 3, 0.9, 0, 1.47, 2.67, 'buff');
  });
  // The garden and street are connected through the open gate. The
  // panelled timber leaves fold back against the brick wings.
  b.solidBlock(2, 'laneBrick', 4.7);
  b.solidBlock(3, 'laneBrick', 4.7);
  b.at(19.9, 16, -turn, () => {
    b.arch(0, 0, 0.61, 2, 4.91, 1.2, 0.22, 'buff', null, false, 1.14, 5.04);
    b.block('laneBrick', 0, 5.03, 0, 6.65, 1.77, 1.31);
    b.box('sand', 0, 6.75, 0, 7.09, 0.26, 1.68);
    roundel(b, 6.28, 0.68, 0.82);
    b.sign(0, 5.36, 0.78, 3.73, '#452420');
    for (const k of sides) {
      b.box('buff', k * 2.73, 0, 0, 0.84, 6.17, 1.43);
      b.box('oak', k * 3.35, 0.32, 0.84, 1.92, 3.36, 0.18);
      for (const h of [0.64, 2.06]) b.box('bronze', k * 3.35, h, 0.96, 1.5, 1.25, 0.11);
    }
  });
}

function hayimBay(b, x) {
  b.box('buff', x, 0.74, 0.06, 0.23, 7.1, 0.31);
  for (let i = 0; i < 2; i++) {
    b.window(x + 1.57, 1.18 + i * 3.61, 0.07, 1.61, 2.59, 'marble');
    b.box('sea', x + 1.57, 1.12 + i * 3.61, 0.22, 1.92, 0.1, 0.15);
  }
}

export function hayim(b) {
  b.solidBlock(0, 'laneBrick', 8.15);
  b.solidBlock(2, 'laneBrick', 4.67);
  b.at(0, -2.2, 0, () => {
    for (const k of sides) {
      for (let i = 0; i < 3; i++) hayimBay(b, k * (4.72 + i * 3.1) - 1.57);
      b.box('clay', 7.95 * k, 4.04, 0.07, 9.22, 0.21, 0.48);
      b.block('heritageTile', 7.95 * k, 7.65, 0.1, 9.18, 0.29, 0.34);
    }
    // Chamfered bay with a large semicircular fanlight on each floor.
    b.block('laneBrick', 0, 0.11, 0.98, 5.3, 8.77, 2.01);
    b.door(0, 2.02, 2.32, 3.61, 'marble');
    b.window(0, 4.88, 2, 2.7, 3.05, 'cream');
    b.sign(0, 4.28, 2.37, 3.21, '#204260');
    b.box('granite', 0, 8.75, 1.05, 5.9, 0.28, 2.49);
    for (const k of sides) {
      b.at(2.65 * k, 1.98, -k * 1.04, () => {
        b.block('laneBrick', 1.12 * k, 0.1, -0.31, 2.35, 8.39, 0.62);
        for (const y of [1.01, 4.86]) b.window(1.13 * k, y, 0.01, 1.08, 2.89, 'cream');
      });
    }
    for (const k of sides) {
      const a = [-0.69, 8.5 - k * 0.38, 2.24], c = [0.69, a[1], 2.24];
      const d = [0, 8.5 + k * 0.78, 2.24];
      for (const [u, v] of [[a, c], [c, d], [d, a]]) b.rod('blue', u, v, 0.053, 0.053, 5);
    }
  });
  for (const k of sides) b.at(k * 12.5, -6.9, -k * turn, () => {
    for (let i = 0; i < 3; i++) hayimBay(b, -4.64 + i * 3.09);
  });
  b.at(12.8, 9.5, turn, () => {
    for (let i = -2; i <= 2; i++) b.window(i * 2.74, 1.31, 0, 1.42, 2.46, 'buff');
  });
}
