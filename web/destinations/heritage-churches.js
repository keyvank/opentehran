import { tau } from '../plaza.js';
import { beam } from '../architecture.js';
import { sides, turn } from './heritage-craft.js';

const { cos, sin, PI } = Math;

function lantern(b, x, z, y, r, h, stone) {
  b.lathe(stone, x, z, y, [[r, 0], [r, h * 0.34], [0.83 * r, h * 0.42], [0, h * 0.42]], 8);
  b.lathe('bronze', x, z, y, [[0.38 * r, h * 0.47], [0.24 * r, h * 0.52],
    [0.18 * r, h * 0.59], [0, h * 0.64]], 10);
  for (let i = 0; i < 8; i++) {
    const t = i * PI / 4, u = x + r * cos(t) * 0.73, v = z + r * sin(t) * 0.73;
    b.rod(stone, [u, y + h * 0.4, v], [u, y + h * 0.68, v], 0.1 * r, 0.075 * r, 5);
    b.rod(stone, [u, y + h * 0.66, v], [x, y + h, z], 0.099 * r, 0.033 * r, 5);
  }
  b.lathe('slate', x, z, y, [[r * 0.72, h * 0.67], [0.08, h]], 8);
  b.cross(x, y + h * 0.98, z, h * 0.18, 'chalk');
}

function drum(b, x, z, y, r, h, key) {
  b.disc(key, x, z, y, r, r, h, 12);
  b.lathe('granite', x, z, y + h, [[r * 1.06, -0.39], [r * 1.06, 0], [0, 0.14]], 12);
  for (let j = 0; j < 12; j++) {
    const t = (j + 0.5) * PI / 6;
    b.at(x - sin(t) * r * 0.967, z + cos(t) * r * 0.967, t, () => {
      b.window(0, y + h * 0.18, 0, r * 0.24, h * 0.68, key);
    });
  }
}

function roundDome(b, x, z, y, r, h, key) {
  const profile = [];
  for (let i = 0; i <= 8; i++) profile.push([r * cos(PI * i / 16), h * sin(PI * i / 16)]);
  b.lathe(key, x, z, y, profile, 24);
  b.cross(x, y + h - 0.08, z, 1.72, 'gold');
}

export function sarkis(b) {
  b.solidBlock(0, 'marble', 12.35);
  b.solidBlock(1, 'chalk', 14.19);
  b.disc('marble', 0, -16.35, 0, 4.4, 4.64, 11.6, 12);
  b.gable(0, 12.41, 14.04, 17.9, 3.64, 32, 'marble');
  b.gable(0, 14.23, 17, 10.77, 1.78, 4.55, 'chalk');
  b.box('marble', 0, 0.16, 17.14, 6.62, 12.69, 0.36);
  b.gable(0, 12.8, 17.33, 6.76, 1.08, 0.6, 'marble', 'granite');
  b.door(0, 17.37, 3.51, 5.19, 'chalk');
  b.sign(0, 6.03, 17.54, 3.44, '#4d3230');
  for (let i = -1; i <= 1; i++) {
    const u = i * 1.76;
    b.window(u, 7.25, 17.37, 0.38, i ? 3.19 : 3.7, 'granite');
    b.cross(u, 8.19, 17.57, 1.39, 'chalk');
  }
  b.cross(0, 15.91, 13.79, 1.55, 'marble');
  for (const k of sides) {
    const x = k * 7.04;
    b.block('chalk', x, 0.1, 12.18, 3.42, 15.03, 4.3);
    b.window(x, 4.7, 14.34, 0.99, 8.4, 'marble');
    b.door(x, 14.34, 1.45, 3.4, 'marble');
    lantern(b, x, 12.23, 14.82, 1.81, 6.96, 'chalk');
    b.at(k * 8.9, 0, -k * turn, () => {
      for (let i = 0; i < 6; i++) {
        const u = (i - 2.5) * 4.72;
        b.window(u, 2.88, 0.03, 1.23, 6.55, 'granite');
        b.box('chalk', u + 2.29, 0.16, 0.09, 0.54, 12.28, 0.5);
      }
    });
  }
  b.lathe('marble', 0, -2, 12.32, [[7.31, 0], [5.24, 4.25], [5.24, 4.92]], 12);
  drum(b, 0, -2, 16.2, 5.39, 3.95, 'chalk');
  b.lathe('slate', 0, -2, 20.25, [[5.47, 0], [0.2, 8.94]], 12);
  for (let i = 0; i < 12; i++) {
    const t = tau * i / 12;
    b.rod('marble', [5.54 * cos(t), 20.21, 5.54 * sin(t) - 2], [0, 29.57, -2], 0.18, 0.068, 5);
  }
  b.cross(0, 29.3, -2, 2.23, 'chalk');
  // White memorial and radiating pavement in the south garden.
  b.solidBlock(4, 'marble', 2.19);
  b.at(10.5, 25, turn, () => {
    b.box('granite', 0, 0.13, 0, 2, 0.32, 1.4);
    b.box('marble', 0, 0.44, 0, 1.76, 0.75, 0.9);
    for (const k of [-1, 0, 1]) b.box('chalk', 0.56 * k, 1.18, 0, 0.53, k ? 1.74 : 2.4, 0.42);
    b.cross(0, 1.51, 0.25, 1.86, 'granite');
    for (let i = -3; i <= 3; i++) {
      const t = i * 0.44;
      b.quad('marble', [0, 0.203, 0], [3 * sin(t), 0.203, 3 * cos(t)],
        [3 * sin(t + 0.36), 0.203, 3 * cos(t + 0.36)], [0, 0.203, 0]);
    }
  });
}

export function mary(b) {
  b.solidBlock(0, 'bond', 10.21);
  b.solidBlock(1, 'bond', 10.66);
  b.solidBlock(2, 'bond', 6.04);
  b.gable(-1.5, 10.32, 12, 15.45, 2.27, 30.42, 'bond');
  b.gable(-1.5, 6.14, 14, 8.32, 2.18, 2.1, 'bond');
  b.at(-1.5, 12.13, 0, () => {
    b.block('bond', 0, 6.46, 0, 6.2, 5.93, 1.06);
    b.gable(0, 12.39, 0.59, 6.41, 1.33, 3.39, 'bond');
    b.door(0, 1.88, 3.27, 4.89, 'buff');
    b.sign(0, 5.99, 2.13, 3.68, '#5e3024');
    for (const k of sides) {
      b.window(k * 0.46, 8.62, 0.55, 0.33, 1.87, 'buff');
      b.lathe('granite', k * 2.86, 2, 0.32,
        [[0.34, 0], [0.32, 0.43], [0.18, 0.53], [0.18, 3.29], [0.33, 3.45]], 10);
    }
    b.cross(0, 10.55, 0.74, 1.55, 'cream');
  });
  lantern(b, -1.5, 10.67, 12.88, 1.21, 4.53, 'sand');
  drum(b, -1.5, -4.5, 11.34, 5.26, 3.7, 'clay');
  roundDome(b, -1.5, -4.5, 15.1, 5.49, 4.66, 'copper');
  for (const k of sides) {
    b.at(-1.5 + 7.51 * k, 0, -k * turn, () => {
      for (const i of [-16, -12, 2, 5.7, 9.4]) b.window(k * i, 2.45, 0, 1.25, 5.82, 'buff');
      for (let i = -1; i <= 1; i++) b.window(k * -4.5 + i * 1.9, 2.2, 2.11, 1.11, 6.34, 'buff');
      b.gable(-4.5 * k, 10.73, 2.12, 9.1, 1.77, 4.9, 'bond');
    });
  }
  // Small garden portrait plinth.
  b.box('granite', -8.6, 0.16, 22, 1.16, 0.26, 1.16);
  b.box('slate', -8.6, 0.42, 22, 0.69, 1.28, 0.69);
  b.ball('bronze', -8.6, 1.97, 22, 0.38, 0.3, 0.25);
  b.ball('bronze', -8.6, 2.47, 22, 0.23, 0.33, 0.24);
}

export function peter(b) {
  b.solidBlock(0, 'bond', 10.23);
  b.gable(1, 10.31, 16.02, 12.45, 2.16, 26.14, 'bond', 'earth');
  for (const k of sides) {
    b.at(1 + k * 6, 3, -k * turn, () => {
      for (let i = -3; i <= 3; i++) {
        const x = i * 3.52;
        b.box('earth', x + 1.72, 0.74, 0.08, 0.29, 9.23, 0.32);
        for (const y of [1.32, 5.79]) {
          if (y < 3 && !i) continue;
          b.window(x, y, 0.05, 1.29, 2.97, 'earth');
        }
      }
      b.box('buff', 0, 4.98, 0, 26.25, 0.19, 0.33);
      b.box('cream', 0, 9.48, 0, 26.35, 0.23, 0.39);
      if (k === 1) return;
      b.door(0, 0, 2.44, 3.84, 'buff');
      b.box('bark', 0, 4.2, 1.66, 5.64, 0.32, 3.69);
      b.gable(0, 4.52, 3.46, 5.91, 0.96, 3.49, 'clay', 'earth');
      b.sign(0, 4.41, 3.64, 4.28, '#4d2420');
    });
    b.at(1, 3 + k * 13, k < 0 ? PI : 0, () => {
      for (const s of sides) for (const x of [1.45, 4])
        b.window(x * s, 2, 0, 1.14, 5.95, 'buff');
      b.cross(0, 8.59, 0.15, 2.46, 'marble');
    });
  }
  for (const [x, z] of b.q.posts)
    b.lathe('bark', x, z, 0.1, [[0.27, 0], [0.24, 0.7], [0.14, 0.77], [0.13, 3.73], [0.31, 4.2]], 8);
  b.floor('pavers', -42.1, 3, 27, 4.5, 0.203, 2.2);
}

function crenels(b, n, z, y, w) {
  for (let i = 0; i < n; i++) {
    const x = ((i + 0.5) / n - 0.5) * w;
    b.box('buff', x, y, z, 0.74, 0.3, 0.43);
    b.box('sand', x, y + 0.29, z, 0.52, 0.26, 0.38);
    b.box('cream', x, y + 0.55, z, 0.29, 0.25, 0.31);
  }
}

export function joseph(b) {
  b.solidBlock(0, 'laneBrick', 9.25);
  b.solidBlock(1, 'laneBrick', 14.28);
  b.solidBlock(2, 'laneBrick', 6.57);
  b.at(4, 8, 0, () => {
    b.block('heritageTile', 0, 0.74, 0.062, 4.08, 9.38, 0.11);
    b.box('cream', 0, 0.86, 0.16, 3.02, 8.78, 0.12);
    b.wall('heritageGlass', [-1.22, 0.25], [1.22, 0.25], 0.85, 8.4);
    b.cross(0, 4.95, 0.31, 3.26, 'gold');
    b.sign(0, 3.9, 0.44, 4.6);
    for (let i = -1; i <= 1; i++) b.box('ink', i * 1.44, 10.92, 0.09, 0.58, 2.42, 0.16);
    crenels(b, 6, 0, 14.38, 7);
    b.cross(0, 15.1, -1.74, 1.98, 'marble');
  });
  b.door(-3.2, 6.03, 3.05, 5.09, 'heritageTile', true);
  crenels(b, 6, 6, 9.37, 13.5);
  drum(b, 1, -10, 9.2, 5.99, 2.7, 'sand');
  roundDome(b, 1, -10, 12, 6.22, 4.41, 'marble');
  for (const k of sides) {
    b.at(1 + k * 8, -9, -k * turn, () => {
      crenels(b, 22, 0, 9.37, 30);
      for (let i = -3; i <= 3; i++) {
        b.window(i * 3.95, 1.49, 0, 1.35, 5.66, 'heritageTile', true);
        b.box('buff', i * 3.95 + 1.89, 0.58, 0.02, 0.39, 8.42, 0.54);
      }
    });
    b.at(4 + k * 3.6, 6, -k * turn, () => {
      crenels(b, 4, 0, 14.39, 4);
      for (const i of [-1, 0, 1]) b.box('ink', i * 0.96, 10.92, 0.09, 0.48, 2.42, 0.16);
    });
  }
}

export function nicholas(b) {
  b.solidBlock(0, 'cream', 7.46);
  b.gable(0, 7.58, 0.16, 10.39, 3.51, 18.4, 'cream', 'copper');
  b.solidBlock(1, 'marble', 4.66);
  b.gable(0, 4.78, 1.56, 6.99, 2.86, 3.94, 'marble', 'copper');
  b.solidBlock(2, 'cream', 5.53);
  b.door(0, 1.54, 2.49, 3.27, 'chalk');
  b.cross(0, 5.32, 1.74, 1.26, 'bronze');
  for (const k of sides) {
    b.at(k * 5, -9, -k * turn, () => {
      for (let j = -2; j <= 2; j++) b.window(j * 3.32, 1.4, 0, 1.31, 3.96, 'marble');
      if (k === 1) b.sign(0, 6.21, 0.26, 4.28, '#244c43');
    });
  }
  b.at(4.65, -4.82, -turn, () => {
    b.block('sand', 0, 0, -0.5, 7.25, 8.68, 1.62);
    for (let i = 0; i < 4; i++) b.box('cream', -3.32 + i * 2.21, 8.65, -0.5, 0.58, 3.3, 1.57);
    for (let i = -1; i <= 1; i++) {
      b.arch(i * 2.21, 8.68, 0.32, 0.82, 2.75, 0.95, 0.29, 'cream', null, false, 1.63, 12.12);
      b.lathe('bronze', i * 2.21, -0.5, 9.18, [[0.56, 0], [0.28, 0.3], [0.21, 0.84], [0, 1.02]], 10);
      b.rod('iron', [i * 2.21, 10.14, -0.5], [i * 2.21, 11.75, -0.5], 0.09);
    }
    b.box('copper', 0, 11.99, -0.5, 7.89, 0.27, 2.2);
    for (const k of sides) b.cross(3 * k, 12.17, -0.46, 1.13, 'marble');
  });
  for (const [x, z, y, r] of [[4.29, -4.82, 12.12, 0.96], [0, -12, 10.44, 1.67]]) {
    b.disc('cream', x, z, y, r * 0.72, r * 0.72, 1.45, 12);
    b.lathe('copper', x, z, y + 1.23,
      [[r * 0.68, 0], [r, r * 0.5], [r * 0.89, r * 0.96], [r * 0.45, r * 1.26], [0.02, r * 1.93]], 16);
    b.cross(x, y + 1.15 + r * 1.92, z, 1.41, 'gold');
  }
}

export function greek(b) {
  b.solidBlock(0, 'marble', 7.41);
  b.at(-1, 8.9, 0, () => {
    b.door(0, 0, 2.28, 3.9, 'granite');
    for (const k of sides) b.window(4.34 * k, 1.67, 0, 1.37, 3.33, 'chalk');
    b.box('cream', 0, 6.3, 1.24, 14.24, 1.18, 3.18);
    b.box('granite', 0, 7.45, 1.24, 14.61, 0.18, 3.45);
    b.gable(0, 7.6, 2.99, 14.67, 3.37, 19.2, 'chalk', 'granite');
    for (const k of sides)
      beam(b, 'cream', [6 * k, 7.93, 3.12], [0, 10.68, 3.12], 0.25, 0.17);
    for (let j = -22; j <= 22; j++) b.box('chalk', 0.315 * j, 7.28, 2.9, 0.19, 0.18, 0.22);
    b.sign(0, 6.83, 3.01, 4.36, '#483c36');
    b.cross(0, 10.75, 2.83, 1.87, 'chalk');
    for (let j = 0; j < 3; j++) b.box('marble', 0, 0.13, 1.76, 14.24 + 0.3 * j, 0.42 - 0.1 * j, 3.48 + j * 0.57);
  });
  for (const [x, z] of b.q.posts) {
    b.disc('granite', x, z, 0.52, 0.62, 0.62, 0.43, 12);
    b.lathe('chalk', x, z, 0.93, [[0.49, 0], [0.45, 0.21], [0.39, 4.67], [0.63, 4.98]], 24, 1, 0.085);
    b.box('marble', x, 5.86, z, 1.23, 0.59, 1.05);
    for (const k of sides) {
      b.ball('cream', x + k * 0.49, 5.96, z + 0.51, 0.23, 0.21, 0.13, 8);
      b.ball('granite', x + k * 0.49, 5.96, z + 0.63, 0.09, 0.09, 0.05, 6);
    }
  }
  for (const k of sides) b.at(-1 + k * 6.8, 0, -k * turn, () => {
    for (let i = -1; i <= 2; i++) b.window(i * 3.71 * k, 1.96, 0, 1.38, 3.69, 'cream');
  });
}
