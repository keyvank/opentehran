import { beam } from '../architecture.js';
import { tau } from '../plaza.js';
import { layout } from './narmak-plan.js';

const sides = [-1, 1];
const { cos, sin } = Math;

function shell(b, q, key, h) {
  for (const [x, z, w, d] of layout(q).walls) {
    b.box(key, x, -0.07, z, 2 * w, h + 0.07, 2 * d);
    b.box('slate', x, 0.15, z, 2 * w + 0.05, 0.24, 2 * d + 0.05);
  }
}

function pane(b, x, y, z, w, h, key = 'slate') {
  b.box(key, x, y, z, w, h, 0.08);
  b.box('clear', x, y, z + 0.05, w, h, 0.03);
  b.box('steel', x, y + h * 0.76, z + 0.08, w, 0.057, 0.05);
  for (const s of sides) b.box('steel', x + w * 0.48 * s, y, z + 0.06, 0.068, h, 0.11);
}

function seven(b, q) {
  shell(b, q, 'slate', 23.8);
  b.floor('pavers', -2, 10.1, 46, 22.8, 0.115, 2.8);
  b.floor('porcelain', 0, 0, 10.4, 39.9, 0.135, 2.8);
  b.floor('porcelain', 13.3, 4.5, 16.8, 7.3, 0.142, 2.8);
  b.floor('walk', 0, 23.9, 44, 6.72, 0.119, 3.2);
  for (const s of sides) {
    b.floor('teal', s * 3.17, 0, 0.18, 38, 0.152);
    for (let j = 0; j < 5; j++) b.floor('lampPool', s * 3.25, j * 7 - 14, 6.5, 7.5, 0.18);
  }
  // Double-height glass canyon open to the two streets. Bridge its ends
  // above the shop level; keep the rest of the roof translucent.
  for (const z of [-14.45, 16.2]) {
    b.box('slate', 0, 8.6, z, 10.2, 15.18, 8.6);
    b.floor('ivory', 0, z, 10.2, 8.6, 8.59);
  }
  b.box('slate', 13, 6.2, 4.5, 16, 17.6, 7.1);
  b.floor('ivory', 13, 4.5, 16, 7.1, 6.19);
  for (let i = -4; i <= 4; i++) {
    const z = i * 2.74;
    for (const s of sides) {
      beam(b, 'steel', [s * 5, 10.2, z], [0, 12.26, z], 0.18);
      if (i < 4) b.quad('clear', [s * 5, 10.19, z], [0, 12.25, z], [0, 12.25, z + 2.74], [s * 5, 10.19, z + 2.74]);
    }
    b.box('goldLight', 0, 8.47, z, 9.91, 0.056, 0.069);
  }
  // Alternating aluminium eyebrows and dark blue glazing on Ayat Street.
  for (let floor = 0; floor < 5; floor++) {
    const y = 5.2 + floor * 3.68;
    for (let j = -6; j < 6; j++) {
      const x = -2 + (j + 0.5) * 3.78;
      if (Math.abs(x) < 5.1 && floor === 0) continue;
      pane(b, x, y, 20.61, 3.73, 3.44, (j + floor * 2) % 4 ? 'cobalt' : 'teal');
    }
    for (const s of sides) {
      const x = s < 0 ? -15.06 : 13.1;
      b.box('panel', x, y - 0.3, 20.7, s < 0 ? 20.2 : 16, 0.53, 1.16);
      b.box('light', x, y + 0.21, 21.29, s < 0 ? 20.2 : 16, 0.061, 0.06);
    }
  }
  for (let j = -5; j <= 5; j++) {
    const z = j * 3.61;
    if (z < 1 || z > 8) b.box('teal', 21.06, 0.42, z, 0.12, 4.26, 3.31);
    b.box('cobalt', 21.1, 6.72, z, 0.21, 16.53, 3.58);
    b.box('ivory', 21.3, 6.55, z - 1.74, 0.64, 17.15, 0.22);
  }
  for (const s of sides) {
    for (let j = 0; j < 4; j++) {
      const x = s * (7.2 + 3.83 * j);
      pane(b, x, 0.51, 20.56, 3.71, 3.86, j % 2 ? 'teal' : 'enamelBlue');
      b.box('goldLight', x, 4.42, 20.77, 3.68, 0.106, 0.16);
    }
    // Inside the arcade, recessed illuminated displays with hanging coats.
    for (const z of [-10.5, -1, 10.5]) {
      b.box('bronze', 4.48 * s, 0.12, z, 1, 0.45, 5.6);
      b.box('ivory', 4.48 * s, 3.13, z, 1, 0.33, 5.6);
      b.box('fluorescent', 4.38 * s, 3.05, z, 0.73, 0.09, 5.35);
      b.box('steel', 4.43 * s, 2.74, z, 0.07, 0.08, 5.36);
      for (let j = -2; j <= 2; j++) {
        const v = z + j * 1.04, x = 4.42 * s;
        const dye = ['plum', 'rose', 'teal', 'stoneRose', 'orange'][j + 2];
        b.rod('bronze', [x, 2.53, v], [x, 2.8, v], 0.02);
        b.box(dye, x, 1.33, v, 0.22, 1.23, 0.54);
        for (const k of sides) {
          b.rod(dye, [x, 2.41, v + k * 0.25], [x, 1.79, v + k * 0.44], 0.134, 0.084);
          b.rod('ivory', [x - s * 0.12, 2.55, v], [x - s * 0.12, 2.36, v + k * 0.18], 0.038);
        }
      }
      b.wall('clear', [3.96 * s, z - 2.8], [3.96 * s, z + 2.8], 0.54, 2.65);
      for (let i = -1; i <= 1; i++) b.box('steel', 3.94 * s, 0.52, z + 2.76 * i, 0.07, 2.7, 0.06);
    }
    // Deep entrance fins and paired V-shaped braces.
    b.box('panel', 5.33 * s, 0.1, 20.77, 0.84, 23.77, 1.14);
    beam(b, 'ivory', [0, 12.26, 21.32], [s * 4.92, 23.3, 21.32], 0.34, 1.05);
    b.box('goldLight', 4.85 * s, 0.25, 21.3, 0.11, 6.1, 0.13);
  }
  b.box('cobalt', 0, 5.54, 20.64, 10.18, 2.81, 1.19);
  b.box('steel', 0, 5.32, 21.32, 11.6, 0.23, 3.19);
  b.floor('goldLight', 0, 21.66, 10.97, 0.23, 5.31);
  b.sign(0, 6.94, 21.25, 9.38, 2.22, q.place[1], 'SEVEN CENTER', '#162643');
  b.sign(0, 3.63, 16.02, 6.86, 1.57, q.place[1], 'SEVEN CENTER', '#125455');
  b.box('steel', 0, 4.39, 15.96, 9.98, 0.1, 0.23);
  // A seven-sided mobile visible through the glazed entrance.
  b.rig(0, 6.32, 2, m => {
    m.rod('steel', [0, 0, 0], [0, 5.93, 0], 0.038);
    for (let i = 0; i < 7; i++) {
      const a = i * tau / 7, x = 1.53 * cos(a), z = 1.53 * sin(a);
      m.rod('bronze', [0, 0, 0], [x, -i * 0.44, z], 0.029);
      m.ball(i % 2 ? 'goldLight' : 'jade', x, -i * 0.44, z, 0.26, 0.49, 0.26, 8);
    }
  }, (o, t) => { o.rotation.y = 0.51 * t; });
}

function sadaf(b, q) {
  shell(b, q, 'umber', 18.9);
  b.floor('porcelain', 0, 0, 10.7, 24.2, 0.125, 1.9);
  b.floor('bronze', 0, 0, 2.4, 23.71, 0.14);
  b.floor('ivory', 0, 0, 2.16, 23.58, 0.15);
  b.box('carved', 0, 5.14, -0.92, 10.69, 13.86, 22);
  b.floor('teal', 0, -0.92, 10.66, 22, 5.12);
  for (let i = 0; i < 4; i++) {
    const y = 5.48 + 3.32 * i;
    for (let j = -2; j <= 2; j++) pane(b, j * 1.93, y, 10.14, 1.89, 2.46, 'teal');
    b.box('bronze', 0, y - 0.24, 10.21, 10.74, 0.35, 0.81);
  }
  for (const s of sides) {
    b.box('faience', s * 4.92, 0.09, 8.13, 0.72, 5.11, 3.28);
    b.box('teal', s * 3.51, 0.12, 6.64, 2.01, 4.87, 0.24);
    b.box('goldLight', s * 2.52, 0.15, 6.81, 0.12, 4.86, 0.11);
    for (const z of [-8, -3, 2]) {
      const x = 2.15 * s;
      b.box('bronze', x, 0.1, z, 0.69, 0.81, 3.5);
      b.box('plum', x, 0.9, z, 0.71, 0.13, 3.54);
      b.box('clear', x, 1.02, z, 0.727, 1.17, 3.54);
      b.box('fluorescent', x, 2.18, z, 0.68, 0.05, 3.52);
      b.box('earth', x, 2.23, z, 0.76, 0.18, 3.62);
      for (const k of [-1, 0, 1]) {
        const p = i => [x - 0.18 * s, 1.83 - 0.45 * sin(tau * i / 24), z + 1.08 * k + 0.24 * cos(tau * i / 24)];
        b.lathe('slate', x, z + 1.08 * k, 1.02, [[0.26, 0], [0.19, 0.31], [0.33, 0.63], [0.16, 0.75], [0.12, 0.98]], 8);
        for (let i = 0; i < 12; i++) b.rod('goldLight', p(i), p(i + 1), 0.014, 0.014, 4);
        b.ball(k % 2 ? 'jade' : 'rose', x - s * 0.19, 1.34, z + 1.08 * k, 0.056, 0.081, 0.056, 6);
      }
    }
  }
  b.box('teal', 0, 3.62, 6.5, 8.68, 1.53, 0.52);
  b.sign(0, 4.29, 6.8, 4.66, 1.18, q.place[1], 'SADAF', '#184e53');
  b.sign(0, 2.59, -10.52, 4.72, 1.22, q.place[1], q.place[0], '#75412b');
  for (let i = -2; i <= 1; i++) {
    const z = i * 4.1 + 1;
    b.floor('lampPool', 0, z, 6.04, 7.2, 0.184);
    b.rod('bronze', [0, 5.13, z], [0, 3.9, z], 0.034);
  }
  b.rig(0, 3.91, 1, m => {
    for (let i = -2; i <= 1; i++) {
      const z = i * 4.1;
      for (let j = 0; j <= 12; j++) {
        const a = tau * j / 24;
        m.ball('goldLight', 0.97 * cos(a), -0.71 * sin(a), z, 0.093, 0.1, 0.093, 6);
      }
      m.ball('fluorescent', 0, -0.19, z, 0.26);
    }
  }, (o, t) => { o.rotation.z = 0.13 * sin(t * 1.43); });
}

function refreshments(b, q, juice) {
  const end = juice ? 2 : 3.2, w = juice ? 5.95 : 8.9, top = juice ? 12 : 9.6;
  const dye = juice ? 'teal' : 'cherry';
  const z = juice ? -2.1 : -4.4, counter = juice ? 7.8 : 11.2;
  shell(b, q, 'bond', 4.57);
  b.floor('porcelain', 0, 0, w * 2, q.b * 2, 0.121, 2);
  b.floor('walk', 0, q.b + 0.98, w * 2, 2.1, 0.13, 2);
  b.box('carved', 0, 4.53, (end - q.b) / 2, w * 2, top - 4.53, q.b + end);
  b.floor('ivory', 0, (end - q.b) / 2, w * 2, q.b + end, 4.52);
  for (let i = 0; i < (juice ? 2 : 1); i++) {
    const n = juice ? 4 : 6;
    for (let j = 0; j < n; j++) {
      const x = w * ((j + 0.5) * 2 / n - 1);
      pane(b, x, 6.05 + i * 2.73, end + 0.07, 2.43, 2.05);
    }
    b.box('brick', 0, 5.71 + i * 2.73, end + 0.12, w * 2 + 0.12, 0.28, 0.56);
  }
  for (const s of sides) {
    pane(b, s * (w - 1.84), 0.48, end + 0.04, 2.24, 2.41, dye);
    b.box('goldLight', (w - 3.02) * s, 0.24, end + 0.07, 0.11, 3.48, 0.12);
    b.box('teal', s * (w - 0.59), 0.21, (end - q.b) / 2, 0.08, 1.04, end + q.b - 0.15);
    b.box('goldLight', s * 2.54, 4.42, -1.03, 0.19, 0.09, 5.82);
    b.floor('lampPool', s * 2.54, -0.9, 7, 9, 0.185);
    const x = (w - 1.65) * s;
    b.lathe('earth', x, end + 2.1, 0.121, [[0.48, 0], [0.65, 0.77], [0.68, 0.81]], 10);
    b.ball('leaf', x, 0.93, end + 2.1, 0.69, 0.32, 0.69, 9);
    for (let i = 0; i < 13; i++) {
      const r = Math.sqrt(i / 13);
      b.ball(juice ? 'honey' : 'rose', x + 0.57 * r * sin(i * 2.4), 1.28 - 0.16 * r * r,
        end + 2.1 + 0.57 * r * cos(i * 2.4), 0.09, 0.11, 0.09, 5);
    }
  }
  // Scalloped projecting sunblind with an illuminated lower return.
  for (let i = 0; i < 24; i++) {
    const x = w * (i / 12 - 1), u = x + w / 12, key = i % 2 ? 'ivory' : dye;
    b.quad(key, [x, 5.13, end], [u, 5.13, end], [u, 4.16, end + 2.1], [x, 4.16, end + 2.1]);
    b.wall(key, [x, end + 2.1], [u, end + 2.1], 3.86 + (i % 2) * 0.09, 0.3);
  }
  b.box('goldLight', 0, 3.77, end + 2.05, 2 * w, 0.09, 0.074);
  b.box(dye, 0, 2.88, end + 0.17, 7.8, 1.67, 0.26);
  b.sign(0, 3.68, end + 0.32, 7.32, 1.53, q.place[1], q.place[0], juice ? '#126360' : '#821f24');
  b.box('faience', 0, 0.12, z, counter, 0.97, 1.41);
  b.box('carved', 0, 1.09, z, counter + 0.1, 0.12, 1.58);
  b.box('goldLight', 0, 1.01, z + 0.73, counter + 0.04, 0.068, 0.068);
  b.sign(0, 2.84, z, 4.46, 1.02, juice ? 'فالوده و بستنی' : 'کوبیده و جوجه',
    juice ? 'Faludeh  •  Bastani' : 'Koobideh  •  Joojeh', '#433434');
  for (const s of sides) b.rod('iron', [s * 1.83, 3.33, z], [s * 1.83, 4.52, z], 0.021);
}

function juiceBar(b) {
  for (let i = 0; i < 6; i++) {
    const x = (i - 2.5) * 1.18;
    const fruit = ['orange', 'leaf', 'rose', 'ivory', 'honey', 'plum'][i];
    b.box('steel', x, 1.21, -1.88, 1.08, 0.19, 0.79);
    for (let j = -1; j <= 1; j++) for (const k of sides)
      b.ball(fruit, x + 0.304 * j, 1.39, -1.84 + 0.17 * k, 0.15, 0.18, 0.14, 7);
    b.box('clear', x, 1.36, -1.91, 1.11, 0.47, 0.96);
    b.disc('steel', x, -4.77, 1.14, 0.37, 0.37, 0.24, 12);
    b.disc(fruit, x, -4.77, 1.36, 0.33, 0.33, 0.74, 12);
    b.disc('steel', x, -4.77, 2.1, 0.35, 0.35, 0.12, 12);
    b.rod('slate', [x, 1.43, -4.47], [x, 1.38, -4.18], 0.042);
  }
  b.box('teal', 0, 0.13, -5.41, 8.04, 1.03, 2);
  b.rig(-3.88, 2.31, 2.73, m => {
    m.lathe('stoneRose', 0, 0, -0.99, [[0, 0], [0.39, 1.11]], 10);
    for (let i = 0; i < 3; i++)
      m.ball(['ivory', 'honey', 'rose'][i], 0.24 * sin(i * tau / 3), 0.23, 0.24 * cos(i * tau / 3), 0.28);
    m.ball('ivory', 0, 0.53, 0, 0.31);
    m.ball('cherry', 0, 0.84, 0, 0.11);
  }, (o, t) => { o.rotation.y = 0.96 * t; });
}

function grill(b) {
  for (const s of sides) {
    const x = 5.5 * s;
    b.disc('bronze', x, -0.6, 0.11, 0.17, 0.17, 0.83, 10);
    b.disc('earth', x, -0.6, 0.91, 0.74, 0.74, 0.09, 12);
    for (const k of sides) {
      b.disc('ivory', x, -0.6 + k * 0.33, 1, 0.23, 0.23, 0.041, 10);
      b.disc('earth', x + 0.89 * k, -0.6, 0.13, 0.21, 0.21, 0.43, 8);
    }
  }
  b.box('iron', 0, 0.18, -7.5, 7.5, 1.11, 1.39);
  b.box('goldLight', 0, 1.29, -7.5, 7.39, 0.06, 1.24);
  b.box('steel', 0, 3.09, -7.5, 7.71, 0.45, 1.6);
  b.box('iron', 0, 3.54, -7.5, 5.92, 0.99, 1.21);
  for (let i = -10; i <= 10; i++) {
    const x = i * 0.339;
    b.rod('steel', [x, 1.49, -8.13], [x, 1.49, -6.31], 0.024);
    for (let j = 0; j < 5; j++)
      b.ball(i % 3 ? 'brick' : 'orange', x, 1.49, -7.92 + j * 0.21, 0.096, 0.093, 0.133, 6);
  }
  for (let i = -3; i <= 3; i++) {
    const x = i * 1.38;
    b.disc('ivory', x, -4.33, 1.21, 0.49, 0.39, 0.053, 12);
    b.ball('ivory', x, 1.29, -4.46, 0.34, 0.1, 0.21);
    b.ball('honey', x, 1.36, -4.46, 0.17, 0.06, 0.081);
    b.ball('red', x - 0.31, 1.35, -4.2, 0.1);
    b.rod('earth', [x - 0.2, 1.33, -4.14], [x + 0.32, 1.33, -4.14], 0.065);
  }
  b.rig(0, 1.36, -7.5, m => {
    for (let i = 0; i < 26; i++)
      m.rod(i % 2 ? 'orange' : 'goldLight', [0.27 * i - 3.45, 0, sin(i) * 0.46],
        [0.27 * i - 3.38, 0.14 + 0.28 * cos(i) ** 2, sin(i) * 0.43], 0.1, 0.01, 5);
  }, (o, t) => { o.scale.y = 0.9 + 0.32 * sin(t * 12) + 0.18 * sin(t * 17); });
}

export function shops(b, q) {
  if (q.id === 'seven') return seven(b, q);
  if (q.id === 'sadaf') return sadaf(b, q);
  const juice = q.id === 'kian';
  refreshments(b, q, juice);
  if (juice) juiceBar(b);
  else grill(b);
}
