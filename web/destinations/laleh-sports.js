import { beam } from '../architecture.js';
import { tau } from '../plaza.js';
import { pitch, rink, tables } from './laleh-plan.js';

const { cos, sin, PI } = Math;
const sides = [-1, 1];

function chess(b) {
  b.lathe('stone', 0, 0, -0.07, [[0.38, 0], [0.23, 0.27], [0.19, 0.86]], 8);
  b.box('slate', 0, 0.79, 0, 0.89, 0.096, 0.89);
  for (const s of sides) {
    b.box('stone', s * 0.96, 0, 0, 0.36, 0.47, 0.68);
    b.box('slate', s * 0.96, 0.47, 0, 0.43, 0.087, 0.89);
  }
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++)
    b.floor((i + j) % 2 ? 'ivory' : 'ink', (i - 3.5) * 0.097, (j - 3.5) * 0.097, 0.097, 0.097, 0.89);
  for (const s of sides) {
    const k = s > 0 ? 'ivory' : 'wood';
    for (let j = 0; j < 8; j++) {
      if (j === 2 || j === 5) continue;
      const z = (j - 3.5) * 0.097, x = s * (j === 3 ? 0.048 : 0.243);
      b.lathe(k, x, z, 0.891, [[0.034, 0], [0.013, 0.041], [0.026, 0.068], [0, 0.094]], 5);
      const h = Math.abs(z) < 0.1 ? 0.15 : 0.11;
      b.lathe(k, s * 0.3395, z, 0.891, [[0.04, 0], [0.014, 0.063],
        [0.036, h * 0.81], [0.03, h], [0, h]], 6);
    }
  }
}

function ping(b) {
  for (const s of sides) {
    b.box('iron', 0.87 * s, -0.08, 0, 0.23, 0.89, 1.08);
    b.floor('white', 1.34 * s, 0, 0.028, 1.51, 0.894);
    b.floor('white', 0, s * 0.74, 2.71, 0.029, 0.894);
    b.box('slate', 0, 0.89, s * 0.81, 0.035, 0.187, 0.035);
    b.disc(s > 0 ? 'coral' : 'ink', s * 0.95, 0.43 * s, 0.891, 0.138, 0.112, 0.019, 10);
    b.box('cedar', s * 1.129, 0.891, s * 0.43, 0.13, 0.02, 0.041);
  }
  b.box('blue', 0, 0.81, 0, 2.75, 0.08, 1.53);
  b.floor('white', 0, 0, 2.75, 0.016, 0.894);
  b.box('navy', 0, 0.89, 0, 0.012, 0.155, 1.59);
  b.box('white', 0, 1.045, 0, 0.019, 0.017, 1.64);
  b.ball('sun', 1.18, 0.919, 0.29, 0.022);
}

export function games(b) {
  b.floor('pavers', -730, -1490, 29, 19, 0.09, 3.4);
  b.sign('chess', -728.3, -1480, 3.64);
  for (const x of [-743, -735, -726, -717]) {
    for (const s of sides) {
      b.tree(x, -1490 + 13 * s, 10.1);
      b.lamp(x, -1490 + 9 * s);
    }
  }
  for (const [x, z, isPing] of tables) {
    b.at(x, z, 0, true);
    b.floor('shadow', 0, 0, 4.7, 3.28, 0.14);
    if (isPing) ping(b);
    else chess(b);
  }
}

function outline(b, w, d, y = 0.154) {
  for (const s of sides) {
    b.floor('white', w * s / 2, 0, 0.096, d, y);
    b.floor('white', 0, d * s / 2, w, 0.096, y);
  }
}

function hoop(b, s) {
  const z = s * 15.1;
  b.box('teal', 0, 0.07, z, 0.246, 3.2, 0.246);
  beam(b, 'steel', [0, 3.28, z], [0, 3.55, s * 12.85], 0.154);
  b.box('white', 0, 3.02, 12.85 * s, 1.83, 1.12, 0.072);
  for (const y of [3.26, 3.79]) b.box('coral', 0, y, 12.8*s, 0.82, 0.048, 0.028);
  for (const t of sides) b.box('coral', t * 0.39, 3.26, 12.8*s, 0.046, 0.54, 0.028);
  b.lathe('coral', 0, s * 12.54, 3.16, [[0.268, 0], [0.268, 0.051], [0.23, 0.051]], 16);
  const net = (a, r, h) => [r * cos(a), h, s * 12.54 + r * sin(a)];
  for (let i = 0; i < 10; i++) for (const t of sides)
    b.rod('ivory', net(i * tau / 10, 0.24, 3.16), net((i + t) * tau / 10, 0.17, 2.73), 0.008, 0.008, 3);
}

export function courts(b) {
  b.at(-657, -1411);
  b.floor('track', 0, 0, 19, 33, 0.073, 4);
  b.floor('pond', 0, 0, 15, 28, 0.106);
  outline(b, 15, 28);
  b.ring('white', 0, 0, 0.149, 1.82, 1.82, 0.11, 24);
  b.floor('white', 0, 0, 15, 0.088, 0.148);
  for (const s of sides) {
    b.floor('brick', 0, 11.1 * s, 4.9, 5.8, 0.121);
    b.ring('white', 0, 8.2 * s, 0.153, 1.8, 1.8, 0.099, 24);
    b.ring('white', 0, 12.4 * s, 0.154, 6.78, 6.78, 0.091, 28, 0, -s * PI);
    b.floor('white', 0, 8.2 * s, 4.9, 0.094, 0.149);
    for (const t of sides) {
      b.floor('white', t * 2.45, 11.1 * s, 0.092, 5.8, 0.151);
      b.floor('white', t * 6.74, 13.15 * s, 0.092, 1.6, 0.151);
      b.lamp(t * 9.16, s * 13.96, 6.54);
    }
    b.seat(s * 10.4, -3, s * PI / 2);
    b.seat(s * 10.4, 3, s * PI / 2);
    hoop(b, s);
  }
  b.sign('courts', 8, 16.8, 3.7);
  b.at(-630, -1411);
  b.floor('track', 0, 0, 23, 13, 0.07, 4);
  b.floor('blue', 0, 0, 18, 9, 0.098);
  outline(b, 18, 9);
  for (const s of sides) {
    b.floor('white', s * 3, 0, 0.091, 9, 0.154);
    b.box('navy', 0, 0.057, s * 5, 0.149, 2.71, 0.149);
    b.lamp(s * 10.69, s * 6.32, 5.53);
    b.seat(s * 5.3, 7.1, PI);
  }
  b.box('white', 0, 2.45, 0, 0.059, 0.08, 10);
  for (let i = 0; i <= 50; i++) b.box('iron', 0, 1.5, (i - 25) * 0.2, 0.014, 0.97, 0.015);
  for (let i = 0; i < 6; i++) b.box('iron', 0, 1.52 + i * 0.182, 0, 0.016, 0.014, 10);
}

export function skating(b) {
  b.at(...rink);
  b.floor('track', 0, 0, 15, 22.2, 0.083, 4.4);
  b.floor('pond', 0, 0, 10, 17.1, 0.133);
  outline(b, 11, 18, 0.149);
  for (const s of sides) {
    const x = 7.4 * s;
    for (let j = -5; j <= 5; j++) {
      b.box('ivory', x, 0.08, j * 2.2, 0.091, 1.13, 0.091);
      if (j % 2 === 0) {
        b.lathe('coral', s * 1.9, j * 1.65, 0.135, [[0.23, 0], [0.207, 0.04], [0.037, 0.37]], 7);
        b.lathe('ivory', s * 1.9, j * 1.65, 0.26, [[0.17, 0], [0.13, 0.079]], 7);
      }
    }
    b.box('blue', x, 0.073, 0, 0.126, 0.32, 22);
    b.box('steel', x, 1.16, 0, 0.116, 0.087, 22);
    for (const t of sides) {
      b.box('blue', s * 4.7, 0.08, t * 11, 5.4, 0.32, 0.13);
      b.box('ivory', s * 2, 0.09, t * 11, 0.12, 1.19, 0.12);
      b.box('steel', s * 4.7, 1.16, t * 11, 5.4, 0.087, 0.119);
      b.lamp(s * 7.56, t * 11.45, 5.63);
    }
    b.seat(s * 4.8, 12.34, PI);
  }
  b.sign('skate', -4.17, 11.11, 3.18);
}

export function football(b) {
  b.at(...pitch);
  b.floor('grass', 0, 0, 41, 28, 0.089, 4);
  b.floor('white', 0, 0, 0.12, 24, 0.13);
  b.ring('white', 0, 0, 0.137, 3.8, 3.8, 0.115, 32);
  outline(b, 36, 24, 0.125);
  for (const s of sides) {
    b.floor('white', s * 12, 0, 0.135, 11, 0.131);
    for (const t of sides) {
      b.floor('white', s * 15, t * 5.5, 6, 0.13, 0.125);
      b.box('ivory', s * 18, 0, t * 1.8, 0.086, 2.27, 0.092);
      b.rod('steel', [s * 18, 2.22, t * 1.8], [s * 19.1, 1.94, t * 1.8], 0.047);
      b.lamp(s * 20.5, t * 14, 6);
    }
    b.box('white', s * 18, 2.21, 0, 0.095, 0.092, 3.7);
    for (let i = -10; i <= 10; i++) b.box('ivory', s * 19.1, 0, i * 0.18, 0.014, 1.94, 0.012);
    for (let i = 0; i < 11; i++) b.box('white', s * 19.1, 0.12 + i * 0.18, 0, 0.016, 0.014, 3.6);
    b.seat(s * 3.5, 14.5, PI);
  }
  b.sign('pitch', 10.64, 13.44, 3.47);
}
