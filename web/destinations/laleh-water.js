import { tau } from '../plaza.js';
import { height } from '../terrain.js';
import { cascades } from './laleh-plan.js';

const { cos, sin, PI } = Math;

// Keep the water flat above the uphill edge. At the circular fountain the
// south rim needs over a metre of exposed stone, the north rim just 25 cm.
function basin(b, x, z, r, y, n) {
  b.at(x, z, 0, true);
  b.waterline = height(x, z) + y;
  b.lathe('stone', 0, 0, 0, [[r, -1], [r, y - 0.13]], n);
  b.lathe('faience', 0, 0, 0, [[r + 0.01, y - 0.31], [r + 0.01, y - 0.09]], n);
  b.lathe('ivory', 0, 0, y, [[r, -0.1], [r, 0.09], [r - 0.42, 0.09], [r - 0.42, -0.1]], n);
  b.ring('water', 0, 0, y, r - 0.39, r - 0.39, r - 0.39, n);
  const { pos, uv } = b.parts.water;
  for (let i = 0; i < pos.length; i += 3) {
    uv[2 * i / 3] = pos[i] / 5;
    uv[2 * i / 3 + 1] = pos[i + 2] / 5;
  }
  for (let i = 0; i < n; i += 2) {
    const t = i * tau / n;
    b.disc(i % 4 ? 'cool' : 'glow', (r - 0.2) * cos(t), (r - 0.2) * sin(t),
      y + 0.09, 0.098, 0.098, 0.026, 6);
  }
}

// Each pressure circuit is one mesh. Its local zero is the waterline, so
// modulating the arc height doesn't move the nozzles or their impact rings.
function jets(b, count, source, target, rise, width, phase = 0, key = 'jet') {
  for (let i = 0; i < count; i++) {
    const t = phase + i * tau / count, c = cos(t), s = sin(t);
    const point = f => {
      const r = source + f * (target - source);
      return [r * c, 4 * rise * (1 + sin(i * 3.1) * 0.08) * f * (1 - f), r * s];
    };
    for (let j = 0; j < 10; j++)
      b.rod(key, point(j / 10), point((j + 1) / 10), width, width * 1.06, 4);
    b.ring(key, c * target, s * target, 0.025, width * 8, width * 8, width, 9);
    b.disc('cool', c * source, s * source, b.waterline - b.base + 0.012, width * 2, width * 2, 0.036, 6);
    for (let j = 0; j < 9; j++) {
      const [x, h, z] = point(0.38 + j * 0.074);
      const a = i * 6.93 + j * 2.71, d = width * (2 + 0.39 * j);
      const u = x + d * cos(a), v = z + d * sin(a);
      b.quad(key, [u - width, h, v], [u, h + width * 2, v + width],
        [u + width, h, v], [u, h - width, v - width]);
    }
  }
}

export function central(b) {
  basin(b, -686, -1144, 30.6, 0.86, 100);
  jets(b, 28, 23.8, 17.5, 2.65, 0.06);
  jets(b, 18, 12, 4.5, 4.5, 0.089, 0.19, 'jet2');
  jets(b, 11, 1.1, 3.3, 8.5, 0.14);
  b.at(-686, -1144);
  b.ring('pavers', 0, 0, 0.073, 43, 43, 13, 112);
  for (const r of [32, 35, 40, 42.8]) b.ring('porcelain', 0, 0, 0.093, r, r, 0.27, 112);
  for (let i = 0; i < 32; i++) {
    const a = tau * i / 32, c = cos(a), s = sin(a);
    b.lamp(41.8 * c, 41.8 * s, 4.25);
    if (i % 4 !== 0) {
      const t = a - 0.083;
      b.seat(41.2 * cos(t), 41.2 * sin(t), t + PI / 2);
      b.tree(46.4 * cos(t), 46.4 * sin(t), 8.8 + 1.9 * s, i % 2 ? 'cedar' : 'cypress');
    }
    if (i % 4 === 1 || i % 4 === 2) {
      const j = a + 0.055;
      b.flowers(33.3 * cos(j), 33.3 * sin(j), 4.2, 1.57, i % 3, j + PI / 2);
    }
  }
  b.sign('park', 12.6, -34.3, 4.4, PI + 0.18);
  b.sign('hub', -31, 20, 3.2, 0.7);
  b.sign('east', 39.5, 20, 3.6, 1.8);
  b.sign('north', -8, -45.4, 3.6);
}

function face(b, y, k, shade, tilt = 0) {
  // Marble planes, arched brows, beard curls and a wrapped cap.
  b.ball(k, 0, y, 0.08, 0.343, 0.445, 0.34, 12);
  b.ball(k, 0, y - 0.025, 0.407, 0.067, 0.132, 0.098, 7);
  for (const s of [-1, 1]) {
    b.rod(shade, [s * 0.055, y + 0.078, 0.395], [s * 0.234, y + 0.05, 0.32], 0.045, 0.018);
    b.ball(shade, s * 0.126, y + 0.013, 0.388, 0.05, 0.018, 0.017, 6);
    b.ball(k, s * 0.318, y, 0.066, 0.066, 0.133, 0.093, 6);
  }
  for (let j = -4; j <= 4; j++) {
    const x = j * 0.066, z = 0.357 - 2.3 * x * x;
    b.rod(k, [x, y - 0.17, z], [x * 0.84 + tilt, y - 0.77 + 3 * x * x, z + 0.16], 0.093, 0.02);
  }
  b.lathe(k, 0, 0.015, y, [[0.35, 0.16], [0.39, 0.23], [0.32, 0.398], [0.15, 0.46], [0, 0.47]], 16);
  b.lathe(shade, 0, 0.015, y, [[0.36, 0.15], [0.393, 0.23]], 16);
}

function astronomer(b) {
  b.disc('stone', 0, 0, 0.58, 1.93, 1.93, 0.44, 32);
  b.disc('cast', 0, 0, 1.02, 2, 2, 0.075, 32);
  b.lathe('cast', 0, 0, 1.09,
    [[0.98, 0], [1.01, 0.36], [0.72, 1.37], [0.48, 2.32],
      [0.73, 2.95], [0.81, 3.33], [0.29, 3.55], [0.24, 3.84]], 26, 0.76, 0.17);
  for (let i = 0; i < 13; i++) {
    const a = i * tau / 13;
    b.rod('patina', [cos(a), 1.16, 0.77 * sin(a)],
      [0.51 * cos(a + 0.37), 3.43, 0.39 * sin(a + 0.37)], 0.085, 0.016, 4);
  }
  face(b, 4.99, 'cast', 'patina', -0.1);
  for (const s of [-1, 1]) {
    b.ball('cast', s * 0.58, 4.27, 0, 0.34, 0.34, 0.351, 8);
    const elbow = [s * 1.34, 4.42 - s * 0.26, 0.28];
    const hand = [s * 1.83, 5.26 - s * 0.26, 0.21];
    b.rod('cast', [s * 0.6, 4.27, 0], elbow, 0.33, 0.28);
    b.rod('cast', elbow, hand, 0.29, 0.115);
    b.ball('cast', ...hand, 0.182, 0.195, 0.169, 7);
    for (let j = 0; j < 4; j++)
      b.rod('cast', [hand[0], hand[1], j * 0.057 + 0.1],
        [hand[0] + s * (0.17 - j * 0.022), hand[1] + 0.253, j * 0.057 + 0.12], 0.052, 0.033, 5);
  }
  const orbit = t => [1.86 * cos(t), 5.37 - 0.26 * cos(t) + 0.86 * sin(t), 0.2 + sin(t)];
  for (let j = 0; j < 44; j++)
    b.rod('bronze', orbit(j * tau / 44), orbit((j + 1) * tau / 44), 0.035, 0.035, 5);
  for (const a of [0, 1.78, 3.14]) b.ball('cast', ...orbit(a), 0.26, 0.26, 0.26, 12);
}

export function biruni(b) {
  basin(b, -803, -972, 9.3, 0.61, 56);
  jets(b, 22, 3.48, 7.83, 1.75, 0.037);
  b.at(-803, -972, 0.32, true);
  astronomer(b);
  b.at(-803, -972);
  b.ring('pavers', 0, 0, 0.079, 14.7, 14.7, 5.7, 72);
  b.ring('porcelain', 0, 0, 0.099, 10.4, 10.4, 0.32, 72);
  for (let i = 0; i < 12; i++) {
    const a = i * tau / 12;
    if (i % 3) {
      b.tree(18 * cos(a), 18 * sin(a), 8.2, 'cypress');
      b.lamp(14.1 * cos(a), 14.1 * sin(a));
      b.flowers(15.8 * cos(a), 15.8 * sin(a), 4.8, 1.7, i % 3, a + PI / 2);
    }
  }
  b.sign('biruni', -0.8, 11.6, 3.8, 0.29, 1.33);
  b.sign('park', 13.3, 10.7, 3.6, -0.61);
}

export function khayyam(b) {
  b.at(-510, -1295);
  b.ring('pavers', 0, 0, 0.077, 7.3, 7.3, 6);
  for (const s of [-1, 1]) {
    b.seat(s * 5.8, 0, s * PI / 2);
    b.lamp(s * 5.5, -2.6);
    b.flowers(s * 3.5, 0, 1.5, 4.1, s > 0 ? 2 : 0);
    b.tree(4.5 * s, -6.9, 9.1, 'cypress');
    b.tree(2.4 * s, -8.7, 10.6);
  }
  b.at(-510, -1295, 0.42, true);
  b.disc('stone', 0, 0, -0.16, 1.9, 1.9, 0.5, 32);
  b.box('slate', 0, 0.34, 0, 2.24, 1.14, 2.11);
  b.box('ivory', 0, 1.48, 0, 2.4, 0.12, 2.22);
  b.sign('poet', 0, 1.09, 1.97, 0, 0.96, false);
  b.box('stone', 0, 1.6, -0.28, 1.48, 0.93, 1.06);
  b.lathe('marble', 0, -0.15, 1.6,
    [[0.99, 0], [0.84, 0.32], [0.75, 1.05], [0.5, 1.5], [0.665, 2.07],
      [0.62, 2.25], [0.24, 2.44], [0.24, 2.7]], 24, 0.84, 0.126);
  for (const s of [-1, 1]) {
    const knee = [s * 0.43, 2.79 + s * 0.17, 0.59];
    b.ball('marble', ...knee, 0.405, 0.35, 0.4);
    b.rod('marble', [s * 0.36, 2.68, 0], knee, 0.42, 0.36);
    b.rod('marble', knee, [s * 0.52, 1.73, 0.71], 0.36, 0.45);
    b.ball('marble', s * 0.52, 1.75, 0.92, 0.28, 0.148, 0.401);
    for (let i = -2; i <= 2; i++)
      b.rod('ivory', [s * 0.44 + i * 0.128, knee[1], 0.92 - 0.03 * i * i],
        [s * 0.55 + i * 0.15, 1.64, 1.16 - 0.035 * i * i], 0.047, 0.113, 5);
    b.rod('marble', [s * 0.522, 3.74, 0.02], [s * 0.56, 3.49, 0.6], 0.28, 0.225);
    b.rod('marble', [s * 0.56, 3.49, 0.6], [0.07 + s * 0.1, 3.59 + s * 0.1, 0.84], 0.215, 0.147);
    for (let i = 0; i < 4; i++) {
      const x = 0.08 + s * 0.13 + i * 0.052;
      b.rod('marble', [x, 3.63 + 0.11 * s, 0.86], [x - 0.04, 3.45 + 0.06 * s, 0.965], 0.053, 0.036, 5);
    }
  }
  b.box('stone', 0.19, 3.01, 0.778, 0.85, 0.54, 0.16);
  b.box('ivory', 0.19, 3, 0.86, 0.88, 0.55, 0.046);
  face(b, 4.41, 'marble', 'stone');
}

export function stepped(b) {
  for (const [x, z, length, a] of cascades) {
    b.at(x, z, a);
    for (const s of [-1, 1]) {
      b.floor('pavers', s * 6, 0, 3.86, length + 8, 0.077, 3.6);
      b.floor('porcelain', s * 4.24, 0, 0.22, length + 8, 0.095, 0.89);
      for (let i = -2; i <= 2; i++) {
        b.lamp(s * 7.77, i * 8.7);
        b.seat(s * 7.65, i * 8.7 + 3.5, s * PI / 2);
        b.tree(s * 9.85, i * 8.7, 7.36 + 0.5 * i, 'cypress');
        b.flowers(s * 3.12, i * length / 5, 1.41, length / 5 - 1, (i + 2) % 4);
      }
    }
    const n = 8, len = length / n;
    b.at(x, z, a, true);
    const level = i => {
      const v = -length / 2 + i * len;
      return height(x - sin(a) * v, z + cos(a) * v) - b.base + 0.253;
    };
    for (let i = 0; i < n; i++) {
      const v = -length / 2 + (i + 0.5) * len, h = level(i);
      b.box('teal', 0, h - 0.57, v, 4.12, 0.54, len);
      b.floor('water', 0, v, 3.68, len, h, 3.7);
      const down = v + len / 2;
      b.wall('cool', [-1.8, down], [1.8, down], level(i + 1), h - level(i + 1));
      for (const s of [-1, 1]) {
        b.box('ivory', s * 1.956, h - 0.56, v, 0.27, 0.657, len);
        b.disc('glow', s * 1.96, v, h + 0.098, 0.077, 0.077, 0.022, 6);
      }
    }
  }
  b.at();
  b.sign('steps', -748, -1058, 3.54, 0.59);
  b.lamp(-753, -1048);
  b.seat(-750, -1049, -0.96);
}
