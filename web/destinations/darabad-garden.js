import * as T from '../vendor/three.module.min.js';
import { mats, mesh } from '../scenery.js';
import { height } from '../terrain.js';
import { tau } from '../plaza.js';
import { board, both, path, pavilion, stone, turn, umbrella } from './darabad-kit.js';
import { ibex } from './darabad-fauna.js';

const { cos, sin } = Math;

function pavilionFront(b, w, d, h, key) {
  b.box(key, 0, -2.7, 0, w, h + 2.7, d);
  b.box('slate', 0, h, 0, w + 0.62, 0.27, d + 0.64);
  b.box('ivory', 0, h - 0.14, 0, w + 0.43, 0.14, d + 0.38);
  b.box('#254255', 0, -1.35, d / 2 + 0.04, w - 0.84, h * 0.7 + 1.35, 0.11);
  for (let i = -3; i <= 3; i++)
    b.box('steel', (w - 1) * i / 6, -1, d / 2 + 0.16, 0.12, h * 0.69 + 1, 0.13);
  b.box('bronze', 0, h * 0.56, d / 2 + 0.5, w - 0.21, 0.21, 1.34);
  b.box('light', 0, h * 0.56 - 0.06, d / 2 + 1.11, w - 0.37, 0.08, 0.1);
}

function anatomy(b) {
  pavilionFront(b, 23, 17, 7.5, '#176369');
  // Twin helical uprights flanking the main doors.
  for (const k of both) {
    const p = (t, j) => [k * 7.97 + j * 0.91 * cos(1.63 * t), t - 0.46, 9.91 + j * 0.74 * sin(1.63 * t)];
    for (let i = 0; i < 32; ++i) {
      for (const s of both) b.rod(s < 0 ? 'jade' : 'rose', p(i / 4, s), p((i + 1) / 4, s), 0.13, 0.13, 6);
      if (!(i % 2)) b.rod('ivory', p(i / 4, 1), p(i / 4, -1), 0.07, 0.07, 5);
    }
    b.ball('rose', k * 0.82, 8.44, 9, 1.19, 1.1, 0.86);
    b.rod('rose', [k * 0.87, 8.47, 9], [0, 6.4, 9], 1.08, 0.12, 12);
  }
  const pulse = [[-4.1, 8.2], [-1.4, 8.2], [-0.87, 8.74], [-0.44, 7.6],
    [0.19, 9.27], [0.76, 8.2], [4.1, 8.2]];
  for (let i = 1; i < pulse.length; ++i)
    b.rod('fluorescent', [...pulse[i - 1], 10.1], [...pulse[i], 10.1], 0.061, 0.061, 5);
  b.sign(0, 5.57, 8.62, 8.4, 'هیومن پارک', 'HUMAN PARK', '#156368');
}

function sky(b) {
  b.disc('#172c52', 0, 0, -2, 6.5, 6.5, 6.3);
  b.disc('steel', 0, 0, 4.3, 6.86, 6.86, 0.28);
  b.disc('goldLight', 0, 0, 4.59, 6.59, 6.59, 0.09);
  for (let i = 0; i < 28; i++) {
    const a = i * tau / 28;
    b.rod('steel', [6.51 * cos(a), -1.66, 6.51 * sin(a)], [6.51 * cos(a), 4.3, 6.51 * sin(a)],
      0.074, 0.074, 5);
  }
  b.sign(0, 3.21, 6.57, 6.36, 'رصدخانه دارآباد', 'DARABAD OBSERVATORY', '#112944');
  b.box('#293441', 0, -1, 6.51, 2.4, 3.42, 0.33);
  for (const k of both) b.box('bronze', k * 0.2, 1, 6.71, 0.054, 0.85, 0.07);
  // A true slot through the shell, with a pair of rolling shutter tracks.
  const p = (i, a, r = 6.29) => [r * sin(i), 4.68 + r * cos(i) * sin(a), r * cos(i) * cos(a)];
  for (const s of both) for (let i = 0; i < 10; i++) {
    const u = s * (0.214 + i * (turn - 0.214) / 10), v = u + s * (turn - 0.214) / 10;
    for (let j = 0; j < 20; j++) {
      const a = j * Math.PI / 20, t = a + Math.PI / 20;
      b.quad(i % 2 ? 'white' : '#d8dfe3', p(u, a), p(u, t), p(v, t), p(v, a));
      if (!i) {
        b.rod('bronze', p(u, a), p(u, t), 0.11, 0.11, 6);
        b.quad(j < 9 ? 'slate' : 'steel', p(u, a, 5.91), p(-u, a, 5.91),
          p(-u, t, 5.91), p(u, t, 5.91));
      }
    }
  }
  const axis = t => [0, 5.88 + 0.53 * t, 0.85 * t];
  b.rod('white', axis(0), axis(8), 0.65, 0.67, 16);
  for (const i of [6, 7.63]) b.rod('bronze', axis(i), axis(i + 0.41), 0.74, 0.77, 16);
  b.rod('slate', axis(8.06), axis(8.07), 0.72, 0, 16);
  b.rod('azure', axis(8.08), axis(8.09), 0.48, 0, 16);
}

function planetarium(yard) {
  yard.at(7895, -12829, sky, 0.28);
  yard.at(7899, -12818, b => {
    b.box('slate', 0, -0.5, 0, 3.9, 1.45, 1.59);
    b.box('steel', 0, 0.95, 0, 3.94, 0.12, 1.66);
    b.sign(0, 0.58, 0.804, 2.91, 'موزه شهاب‌سنگ', 'METEORITE MUSEUM', '#152846');
    for (let i = -1; i <= 1; i++) {
      b.disc('goldLight', 1.24 * i, 0, 1.08, 0.38, 0.38, 0.05, 12);
      stone(b, 1.24 * i, 1.26, 0, 0.41, i ? 0.6 : 1.17, 0.51, i ? '#744a34' : '#313239');
    }
    b.box('clear', 0, 1.13, 0, 3.8, 1.36, 1.43);
  }, -0.31);
  yard.at(7890, -12817, b => {
    b.lathe('bronze', 0, 0, 0, [[1.14, -0.41], [1.01, 0.32], [0.36, 0.46], [0.36, 1.08], [1.45, 1.14]]);
    b.disc('slate', 0, 0, 1.14, 1.47, 1.47, 0.19, 28);
    for (let i = 1; i <= 4; i++) b.ring('bronze', 0, 0, 1.337, 0.34 * i, 0.34 * i, 0.024, 24);
    b.ball('goldLight', 0, 1.54, 0, 0.22);
  });
  const y = height(7890, -12817) + 1.48;
  const orbits = ['steel', 'honey', 'azure', 'brick'].map((key, i) =>
    mesh(yard.root, new T.SphereGeometry(i === 2 ? 0.108 : 0.079, 8, 6), mats[key],
      7890 + 0.34 * (i + 1), y, -12817));
  return (x, z, t) => {
    if (Math.hypot(x - 7890, z + 12817) > 23) return false;
    orbits.forEach((m, i) => {
      const a = t * 0.0016 / (i + 1) + i * 1.7, r = (i + 1) * 0.34;
      m.position.set(7890 + r * sin(a), y, -12817 + r * cos(a));
    });
    return true;
  };
}

function insects(b) {
  b.disc('pavers', 0, 0, -0.56, 6.31, 6.31, 0.68, 32);
  const p = (t, i) => [5.74 * cos(i) * sin(t), 0.4 + 5.5 * sin(i), 5.74 * cos(i) * cos(t)];
  for (let j = 0; j < 32; ++j) {
    const u = j * tau / 32, v = u + tau / 32;
    for (let i = 0; i < 8; ++i) {
      const a = turn * i / 8, d = a + turn / 8;
      if (i < 3 && (j < 2 || j >= 30)) continue;
      b.quad('clear', p(u, a), p(v, a), p(v, d), p(u, d));
      b.rod('orange', p(u, a), p(u, d), 0.047, 0.047, 4);
      if (!(i % 3)) b.rod('iron', p(u, a), p(v, a), 0.057, 0.057, 4);
    }
  }
  b.sign(0, 3.74, 5.26, 4.12, 'گنبد حشرات', 'INSECT DOME', '#9d4d1f');
  b.disc('honey', 0, 0, 5.82, 0.76, 0.76, 0.14, 16);
  for (const s of both) {
    const x = s * 1.65;
    b.disc('leaf', x, 0, 0.06, 0.56, 0.56, 0.65, 12);
    b.ball('iron', x, 1.9, 0, 0.067, 0.65, 0.079);
    for (const k of both) {
      b.rod('iron', [x, 2.29, 0], [x + 0.29 * k, 2.97, 0], 0.023, 0.01, 4);
      for (const j of both) {
        const key = s > 0 ? 'azure' : 'honey';
        const p = (i, r, d) => [x + k * (0.54 + 0.54 * cos(i) * r), 1.87 + j * (0.45 + 0.53 * r * sin(i)),
          d - 0.34 * r * cos(i)];
        for (let i = 0; i < 12; ++i) {
          const a = i * tau / 12, v = a + tau / 12;
          b.quad('slate', p(a, 1, 0), p(v, 1, 0), p(v, 0.8, 0), p(a, 0.8, 0));
          b.quad(i % 4 ? key : 'white', p(a, 0.8, 0), p(v, 0.8, 0), p(v, 0, 0), p(a, 0, 0));
        }
      }
    }
  }
}

export function science(yard) {
  const g = yard.ground;
  yard.at(7858, -12829, anatomy);
  yard.at(7873, -12829, b => {
    pavilionFront(b, 8.8, 17, 5.38, 'white');
    b.sign(0, 4.24, 8.64, 6.17, 'دکترلند', 'DOCTOR LAND', '#a3323b');
    b.box('white', 0, 5.46, 7.75, 2.52, 2.39, 0.32);
    b.box('red', 0, 5.72, 7.99, 0.68, 1.94, 0.15);
    b.box('red', 0, 6.36, 8, 1.98, 0.66, 0.17);
  });
  yard.at(7830, -12818, insects);
  yard.at(7818, -12796, b => {
    pavilionFront(b, 13, 8, 4.96, 'earth');
    b.sign(0, 3.9, 4.21, 6.6, 'مرکز تحقیقات زنبور عسل', 'HONEYBEE RESEARCH', '#51352b');
    for (const s of both) for (let j = 0; j < 3; j++) {
      const x = s * (4.38 + j * 0.68);
      for (let i = 0; i < 3; i++) {
        const y = 2.54 + i * 0.802 + (j % 2) * 0.401;
        const p = a => [x + 0.45 * cos(a), y + 0.45 * sin(a), 4.78];
        for (let k = 0; k < 6; k++) b.rod('honey', p(k * tau / 6), p((k + 1) * tau / 6), 0.052, 0.052, 4);
      }
      for (let i = 0; i < 4; ++i)
        b.box(i % 2 ? 'ivory' : 'honey', x, -0.56 + i * 0.39, 5.5, 0.64, 0.36, 0.7);
    }
  });
  g.floor('walk', 7863, -12814, 44, 13, 0.1, 4);
  path(g, [[7830, -12814], [7830, -12805], [7845, -12802], [7898, -12809], [7905, -12804]], 4.2);
  path(g, [[7894, -12825], [7894, -12809]], 4.6, 'walk');
  path(g, [[7818, -12793], [7823, -12785], [7830, -12805]], 2.8);
  for (let i = 0; i < 10; ++i) g.tree(7827 + 7.45 * i, -12846 + 2.24 * cos(i), 7.3 + i % 4, i % 3 ? 'plane' : 'cedar');
  for (const [x, z] of [[7821, -12812], [7839, -12814], [7808, -12800], [7850, -12803],
    [7879, -12809], [7907, -12816], [7885, -12828], [7831, -12794]]) {
    g.tree(x, z, 7.76, 'cypress');
    g.flowerBed(x, z, 1.63, 1.29, x % 2 ? 'rose' : 'honey');
    g.lamp(x + 1.5, z);
  }
  return planetarium(yard);
}

function illusions(b) {
  pavilionFront(b, 20, 12.5, 6.47, '#212045');
  b.sign(0, 5.13, 6.52, 7.21, 'رویا پارک', 'ROYA PARK', '#503072');
  // A fan of tilted picture frames around the doors.
  for (const k of both) {
    for (let i = 0; i < 6; i++) {
      const t = k * (i * 0.19 - 0.44), r = 3.02 - 0.41 * i;
      const p = a => [6.49 * k + r * cos(a + t), 3.46 + r * sin(a + t), 7.18 + i * 0.19];
      for (let j = 0; j < 4; j++)
        b.rod(['rose', 'orange', 'honey', 'jade', 'azure', 'ivory'][i],
          p(j * turn), p((j + 1) * turn), 0.17, 0.17, 4);
    }
  }
  const p = i => [4.6 * cos(i * tau / 3 + turn), 8.23 + 3.75 * sin(i * tau / 3 + turn), 5.8];
  for (let i = 0; i < 3; i++) b.rod(['jade', 'rose', 'honey'][i], p(i), p(i + 1), 0.59, 0.59, 4);
}

export function south(yard) {
  const g = yard.ground;
  yard.at(7893, -12741, illusions);
  yard.at(7869, -12740, b => {
    pavilionFront(b, 14.4, 10.3, 6.8, 'cherry');
    b.sign(0, 5.31, 5.22, 7.25, 'سینمای شش‌بعدی', '6D CINEMA', '#771e36');
    for (const s of both) {
      for (let i = -6; i <= 6; ++i) b.box('goldLight', i, 5.2 + s * 1.17, 5.29, 0.13, 0.13, 0.1);
      const x = s * 4.9;
      b.rod('steel', [x, 6.59, 5.23], [x, 6.59, 5.79], 1.26, 1.26, 16);
      b.rod('steel', [x, 6.59, 5.79], [x, 6.59, 5.8], 1.26, 0, 16);
      for (let i = 0; i < 6; ++i)
        b.ball('slate', x + cos(i * tau / 6) * 0.74, 6.59 + sin(i * tau / 6) * 0.74, 5.81, 0.28, 0.28, 0.04, 6);
    }
  });
  yard.at(7857, -12718, b => {
    pavilionFront(b, 13.4, 9.6, 5.71, 'bond');
    b.sign(0, 4.47, 4.97, 7, 'امیر شکلات', 'AMIR CHOCOLATE', '#542a1c');
    for (let i = -6; i <= 6; i++)
      b.quad(i % 2 ? 'ivory' : 'cherry', [i - 0.5, 3.39, 5], [i + 0.5, 3.39, 5],
        [i + 0.5, 2.78, 6.84], [i - 0.5, 2.78, 6.84]);
  });
  for (const x of [7853, 7862.8]) yard.at(x, -12709.5, b => umbrella(b, 0, 0, 'cherry'));
  g.floor('walk', 7879, -12727, 55, 14, 0.11, 3);
  g.floor('pavers', 7858.5, -12709, 15, 11, 0.117, 3.7);
  path(g, [[7883, -12751], [7879, -12732], [7879, -12721], [7864, -12710]], 4.5, 'pavers', 0.16);
  path(g, [[7879, -12723], [7897, -12719], [7902, -12699], [7910, -12694]], 4);
  for (let i = 0; i < 7; ++i) {
    g.tree(7909 + sin(i) * 0.9, -12751 + i * 5.5, 6 + i % 3, 'cypress');
    g.tree(7844 + i * 4.32, -12749 + i * 7.1, 6.72, 'plane');
  }
  for (const x of [7861, 7877, 7904]) {
    g.flowerBed(x, -12732, 1.93, 1.59, 'rose');
    g.lamp(x, -12732);
  }
  // South of the turning loop, the grounds narrow into a sloping garden.
  path(g, [[7910, -12681], [7917, -12674], [7934, -12669], [7944, -12655],
    [7934, -12642], [7929, -12631], [7944, -12608], [7949, -12580]], 4.3);
  path(g, [[7934, -12669], [7926, -12658], [7934, -12642]], 3.7, 'walk');
  yard.at(7934, -12642, b => pavilion(b, 4.25), 0, true);
  yard.at(7934, -12656, b => b.pool(0, 0, 3.8, 3.8, 6, 1.68), 0, true);
  yard.at(7920, -12663, b => {
    stone(b, 0, 0.23, 0, 3.2, 1.64, 2.2);
    ibex(b, 0.28, 1.71, 0, 1.45);
  });
  board(yard, 7939, -12637, 'پارک طبیعت دارآباد', 'DARABAD NATURE PARK', 0.34, 3.5);
  for (const k of both) {
    for (let i = 0; i < 12; i++) {
      const x = 7928 + k * 14 + i * 1.79, z = -12674 + i * 7.3;
      g.tree(x, z, 7.9 + cos(i) * 2.4, i % 3 ? 'cypress' : 'cedar');
      if (!(i % 3)) g.lamp(x - k * 2, z);
    }
    for (let i = 0; i < 5; i++)
      g.flowerBed(7933 + k * (7.5 + i * 0.93), -12639 + i * 3.52, 1.33, 1.62, i % 2 ? 'honey' : 'rose');
    g.bench(7934 + k * 7, -12646, k * turn);
  }
}
