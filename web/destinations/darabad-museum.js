import { beam } from '../architecture.js';
import { both, turn, path, stone, board } from './darabad-kit.js';
import { dinosaur, eagle, ibex } from './darabad-fauna.js';

const { cos, sin } = Math;

function exhibits(b) {
  // The cases follow the slope of the two ends of the hall. Light strips
  // are set into the shelves; only the outer glazing is transparent.
  for (const k of both) {
    const x = 18 * k, y = k === 1 ? -1.32 : -0.5;
    b.box('umber', x, -2, 1, 4.1, y + 2.7, 15);
    b.box('bronze', x, y + 0.7, 1, 4.25, 0.12, 15.1);
    b.box('earth', x, y + 3.6, 1, 4.3, 0.51, 15.2);
    b.box('light', 16.25 * k, y + 3.53, 1, 0.13, 0.09, 14.8);
    b.box(k < 0 ? 'cast' : '#135575', 19.9 * k, y + 0.75, 1, 0.24, 2.85, 15);
    for (let i = 0; i <= 3; i++)
      b.box('umber', x, y + 0.73, -6.5 + 5 * i, 4.21, 2.91, 0.16);
    b.wall('clear', [15.92 * k, -6.44], [15.92 * k, 8.44], y + 0.78, 2.81);
    if (k < 0) b.sign(-15.73, y + 4.21, 1, 5.3, 'زمین‌شناسی', 'GEOLOGY  ·  ۷', '#6c4534', -turn);
    else b.sign(15.73, y + 4.21, 1, 5.3, 'آبزیان', 'AQUARIUM  ·  ۵', '#103d52', turn);
    for (let j = 0; j < 3; j++) {
      const z = -4 + 5 * j;
      if (k < 0) {
        stone(b, -18, y + 0.8, z, 1.24, 0.53, 1.68);
        for (let i = 0; i < 9; i++) {
          const a = i * 2.399, r = Math.sqrt(i) * 0.39;
          const u = -18 + r * cos(a), v = z + r * sin(a);
          const h = 2.88 - r + 0.28 * cos(4 * a);
          b.lathe(['#b890dc', '#58c2bb', '#f3a544'][j], u, v, y,
            [[0.26, 0.98], [0.26, h], [0, h + 0.33]], 6);
        }
      } else {
        for (let i = 0; i < 8; i++) {
          const v = z + 1.95 * sin(i * 5), u = 17 + 1.7 * (i % 3) / 3;
          const h = y + 2.23 + 0.78 * cos(i * 2.2 + j);
          const key = ['orange', 'honey', 'jade', 'ivory'][(i + 2 * j) % 4], s = i % 2 ? 1 : -1;
          b.ball(key, u, h, v, 0.082, 0.144, 0.31, 6);
          b.quad(key, [u, h, v + s * 0.19], [u, h + 0.19, v + s * 0.46],
            [u, h - 0.18, v + s * 0.46], [u, h, v + s * 0.19]);
          b.box('slate', u - 0.075, h + 0.034, v - 0.16 * s, 0.035, 0.044, 0.044);
          b.rod('leaf', [19, y + 0.77, v], [18.7, y + 1.4 + sin(i) * 0.47, v - 0.22],
            0.072, 0.003, 4);
        }
      }
    }
  }
  // Layered Alborz ridges behind the Iranian mammals.
  b.box('#6e98aa', 0, -0.45, -11.42, 16, 5.3, 0.17);
  for (let i = -7; i <= 7; i++) {
    const h = 3.1 + sin(i * 1.33), z = -11.12 + 0.012 * i;
    b.quad(i % 2 ? '#476374' : '#475867', [i - 1.9, 0, z], [i + 2.1, 0, z],
      [i, h, z], [i, h, z]);
    b.quad('ivory', [i - 0.58, h * 0.7, z + 0.07], [i + 0.63, h * 0.7, z + 0.07],
      [i, h, z + 0.07], [i, h, z + 0.07]);
  }
  b.disc('umber', 0, -8, -0.6, 5.25, 2.54, 1.04, 24);
  b.disc('grass', 0, -8, 0.43, 5.19, 2.49, 0.16, 24);
  stone(b, -1.3, 0.55, -8.6, 2, 0.94, 1.4);
  stone(b, 1.65, 0.52, -7.5, 1.45, 0.43, 1.23, '#b39b74');
  ibex(b, -1.17, 1.39, -8.54, 1.26);
  ibex(b, 1.66, 0.88, -7.47, 0.82, -1);
  b.sign(0, 4.55, -10.97, 5.9, 'حیات وحش ایران', 'WILDLIFE OF IRAN');
  eagle(b, 4.2, 1.38);
  for (const x of [-7, 7]) b.box('light', x, 5.39, 0, 0.28, 0.12, 21);
  for (const z of [-8, -3, 3, 8]) {
    b.box('bronze', 0, 5.57, z, 41, 0.19, 0.12);
    for (let j = -4; j <= 4; j++) b.disc('light', j * 4.6, z, 5.39, 0.17, 0.17, 0.18, 8);
  }
}

function villa(b) {
  b.box('carved', 0, -3, -11.8, 42, 9.2, 0.4);
  b.box('ivory', 0, 5.73, 0, 42.5, 0.4, 24.7);
  b.floor('ivory', 0, 0, 42, 24, 5.725);
  b.box('slate', 0, 6.1, 0, 42.9, 0.19, 24.9);
  exhibits(b);
  for (const k of both) {
    b.box('carved', 20.8 * k, -3, 0, 0.4, 9, 24);
    b.box('carved', 12 * k, -2.7, 11.8, 18, 8.45, 0.45);
    for (let i = 0; i < 5; i++) {
      const x = (7 + i * 3.05) * k;
      b.box('slate', x, 0.55, -12.06, 2.48, 3.85, 0.14);
      b.box('bronze', x, 0.55, -12.15, 0.1, 3.88, 0.07);
      b.box('#344d54', k * 21.05, 0.55, i * 4.6 - 9.2, 0.11, 3.85, 3.11);
      b.box('curb', k * 21.21, 0.39, i * 4.6 - 9.2, 0.45, 0.21, 3.25);
    }
    for (let y = 0; y < 5; ++y) {
      b.box('#b6a48b', k * 12, y * 0.98, 12.044, 17.86, 0.03, 0.032);
      for (let i = 0; i < 7; i++)
        b.box('#b6a48b', k * (3.4 + i * 2.4 + y % 2), y * 0.98, 12.044, 0.028, 0.98, 0.033);
    }
    // Two recessed upper wings with stone piers and planted balconies.
    const u = k * 9.4;
    b.box('#dcc8aa', u, 6.27, -0.4, 17.44, 1.89, 20.2);
    b.box('#35434b', u, 5.78, 10.77, 12.3, 3.57, 2.11);
    for (let i = -3; i <= 3; i++) {
      const x = u + i * 1.91;
      b.box('steel', x, 5.83, 11.9, 0.095, 3.67, 0.15);
      if (i % 2 === 0) {
        b.box('carved', x, 5.64, 13, 0.42, 4.06, 0.47);
        b.disc('brick', x + 0.58, 13.23, 5.73, 0.29, 0.29, 0.47, 8);
        b.ball('leaf', x + 0.58, 6.25, 13.23, 0.32, 0.34, 0.32, 7);
      }
    }
    b.box('carved', u, 5.33, 12.69, 13, 0.45, 3.61);
    b.box('steel', u, 6.83, 14.36, 12.74, 0.07, 0.07);
    for (let i = -15; i <= 15; i++) b.box('bronze', u + i * 0.42, 5.76, 14.36, 0.051, 1.08, 0.05);
    // Deep folded zinc fascias with dark soffits. The central crease is
    // higher than the eaves as in the old guest villa.
    for (const side of both) {
      const p = (t, y, z) => [u + 9.4 * side * t, 11.97 - 3.35 * t + y, z];
      for (const z of [-10.49, 11.63]) b.quad('carved', p(0, -0.36, z), p(1, -0.36, z),
        [u + side * 9.4, 8, z], [u, 8, z]);
      for (const d of [-11.93, 15.32])
        b.quad('steel', p(0, 0, d), p(1, 0, d), p(1, -0.53, d), p(0, -0.53, d));
      for (const [key, y] of [['slate', 0], ['#695d52', -0.53]])
        b.quad(key, p(0, y, -12), p(0, y, 15.3), p(1, y, 15.3), p(1, y, -12));
      beam(b, 'goldLight', p(0, -0.54, 14.6), p(1, -0.54, 14.6), 0.083);
    }
    b.box('carved', k * 3.8, -1.04, 15, 0.79, 5.12, 0.79);
    b.box('bronze', k * 3.8, 0.44, 15, 0.9, 0.15, 0.9);
    b.box('goldLight', k * 3.8, 2.58, 15.43, 0.15, 0.93, 0.064);
    b.box('bronze', k * 2.95, -0.55, 12.19, 0.19, 4.5, 0.36);
    b.box('slate', k * 12.25, 1.09, 12.16, 8.8, 2.42, 0.21);
  }
  b.box('carved', 0, 3.93, 12.52, 10.8, 0.43, 7.6);
  b.box('bronze', 0, 4.36, 12.55, 11, 0.18, 7.8);
  b.floor('slate', 0, 13.7, 10.79, 5.2, 3.922);
  b.box('carved', 0, 4.1, 11.8, 6.2, 1.69, 0.42);
  b.sign(12.25, 2.27, 12.3, 8.6, 'موزه حیات وحش دارآباد', 'DARABAD WILDLIFE MUSEUM');
  b.sign(-12.25, 2.27, 12.3, 8.6, 'موزه آثار طبیعی ایران', 'IRAN NATURAL HISTORY');
  // Ammonite medallion over the entrance.
  const spiral = t => [0.118 * t * cos(t), 5.82 + 0.118 * t * sin(t), 16.56];
  b.box('slate', 0, 4.43, 16.24, 3.28, 2.83, 0.49);
  for (let i = 0; i < 48; ++i) {
    const a = i * 0.217;
    b.rod('goldLight', spiral(a), spiral(a + 0.19), 0.045 + i * 0.0025, 0.045 + i * 0.0025, 4);
  }
}

function portal(b) {
  for (const s of both) {
    const outline = [[3, -1.3], [3, 2.8], [0.48, 5.15], [0.48, 7.95], [5.26, 7.95], [5.26, -1.3]];
    const pt = (i, z) => [outline[i][0] * s, outline[i][1], z];
    for (let i = 0; i < 6; i++)
      b.quad('#273343', pt(i, -1), pt(i, 1), pt((i + 1) % 6, 1), pt((i + 1) % 6, -1));
    for (const d of both) {
      b.quad('slate', pt(0, d), pt(1, d), [s * 5.26, 2.8, d], pt(5, d));
      b.quad('#2c3948', pt(1, d), pt(2, d), [s * 5.26, 5.15, d], [s * 5.26, 2.8, d]);
      b.quad('slate', pt(2, d), pt(3, d), pt(4, d), [s * 5.26, 5.15, d]);
    }
    beam(b, 'goldLight', pt(1, 1.02), pt(2, 1.02), 0.06);
    b.box('carved', 5.51 * s, -0.9, -4.5, 0.51, 3.18, 10.8);
    b.box('patina', 5.51 * s, 2.27, -4.5, 0.68, 0.18, 10.9);
  }
  b.sign(2.87, 6.41, 1.02, 4.46, 'دارآباد', 'DARABAD WILDLIFE MUSEUM', '#243243', 0, 1.99);
  b.sign(-2.87, 6.41, 1.02, 4.46, 'هیومن پارک • رویا پارک', 'HUMAN PARK  /  ROYA PARK', '#243243');
}

export function museum(yard) {
  const g = yard.ground;
  yard.at(7875, -12785, villa);
  yard.at(7913, -12761, portal, -turn);
  yard.at(7885, -12763, dinosaur, -0.14);
  g.floor('porcelain', 7875, -12785, 42, 24.22, 0.176, 3.1);
  g.floor('walk', 7875, -12763, 53, 20, 0.133, 3.1);
  g.floor('shadow', 7875, -12772, 39, 12, 0.187);
  g.floor('shadow', 7885, -12763, 11, 10, 0.165);
  path(g, [[7875, -12781], [7875, -12759], [7883, -12751]], 5, 'pavers', 0.19);
  path(g, [[7920, -12761], [7899, -12761], [7897, -12756], [7875, -12756]], 5.7, 'pavers', 0.155);
  path(g, [[7901, -12754], [7905, -12784], [7906, -12805], [7896, -12812]], 3.75);
  path(g, [[7862, -12754], [7848, -12768], [7846, -12803], [7856, -12807]], 4);
  path(g, [[7823, -12786], [7846, -12784]], 3.3);
  for (const k of both) {
    for (let i = 0; i < 5; i++) g.tree(7875 + k * 24, -12778 - i * 4.71, 6.3 + i * 1.35, 'cypress');
    g.flowerBed(7875 + k * 9.7, -12770.5, 4.9, 0.92, k > 0 ? 'rose' : 'honey');
    g.lamp(7875 + k * 6.24, -12767);
    g.bench(7875 + k * 17.44, -12767, k * turn);
    g.tree(7875 + k * 20.06, -12768, 10.5, 'cedar', 0.14);
    g.flowerBed(7875 + k * 20.06, -12768, 1.48, 2.3, 'rose');
    g.tree(7909, -12761 + k * 8, 9.1, 'plane');
  }
  g.flagpole(7858, -12770, 9.8, 2.21);
  g.lamp(7900, -12757);
  g.flowerBed(7861, -12761, 2.43, 1.24, 'rose');
  board(yard, 7900, -12767, 'رصدخانه  •  هیومن پارک', 'OBSERVATORY  /  HUMAN PARK', -turn);
}
