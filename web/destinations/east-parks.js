import { wood, oak, bark, rust, iron, brass, cream, slate, blue, teal, turquoise,
  stone, sides, flowers } from './east-kit.js';

const { cos, sin, PI } = Math, tau = PI * 2;
const red = 0xc84434, yellow = 0xf6b534, leaf = 0x41733a, paper = 0xfff6df;

function poster(b, x, y, z, w, side, n) {
  // Original geometric prints on the gallery's east and west walls.
  const p = (u, v, d = 0.06) => [x - d * side, y + v * w, z + u * w];
  const colors = [teal, rust, blue, yellow, iron, turquoise, cream];
  b.box(bark, x, y - 0.73 * w, z, 0.09, 1.46 * w, w);
  b.quad(paper, p(-0.47, -0.69), p(0.47, -0.69), p(0.47, 0.69), p(-0.47, 0.69));
  for (let i = 0; i < 10; i++) {
    const r = 0.41 - i * 0.032, a = n * 0.7 + 0.11 * i;
    const q = t => p(r * cos(t + a), r * sin(t + a) + 0.12, 0.066 + 0.002 * i);
    b.quad(colors[(i + n) % colors.length], q(0), q(PI / 2), q(PI), q(1.5 * PI));
  }
  for (let j = 0; j < 5; j++) {
    const v = -0.37 - 0.048 * j, u = 0.28 + 0.09 * cos(j + n);
    b.quad(iron, p(-u, v, 0.08), p(0.37, v, 0.08), p(0.37, v - 0.021, 0.08), p(-u, v - 0.021, 0.08));
  }
}

function mansion(b) {
  b.floor('_porcelain', 0, 0, 36.3, 17.2, 0.12, 2.45);
  b.floor('_shadow', 0, 0, 47, 26, 0.13);
  b.box('bond', 0, 4.65, 0, 14.2, 4.09, 10.77);
  b.box(oak, 0, 4.42, 0, 14.2, 0.23, 16.23);
  b.floor(cream, 0, 0, 14.2, 16.23, 4.421);
  for (const i of sides) {
    const x = i * 12.5;
    b.box('bond', x, -1.3, 0, 11, 10.28, 16);
    for (const h of [0.75, 4.24, 4.53, 8.53, 8.9]) b.box(stone, x, h, 0, 11.24, 0.16, 16.23);
    for (const j of sides) {
      const z = j * 8.06;
      b.box('bond', i * 4.3, -0.84, j * 5.4, 5.4, 5.37, 0.38);
      b.box(cream, i * 1.59, -0.45, j * 5.4, 0.17, 4.19, 0.5);
      for (let k = -1; k <= 1; k++) for (const h of [1.01, 5.29]) {
        const u = x + k * 3.14;
        b.box(cream, u, h - 0.15, z, 2.15, 2.89, 0.18);
        b.box(bark, u, h, z + 0.09 * j, 1.87, 2.57, 0.16);
        for (let a = -1; a <= 1; a++) for (let d = 0; d < 3; d++) {
          const color = d === 2 ? [teal, brass, rust][a + 1] : 0x294351;
          b.box(color, u + a * 0.58, h + 0.07 + d * 1.01, z + 0.17 * j, 0.52, d === 2 ? 0.4 : 0.94, 0.035);
        }
        b.box(stone, u, h - 0.19, z + j * 0.09, 2.33, 0.13, 0.48);
        b.box(oak, u, h + 2.78, z + j * 0.1, 2.49, 0.14, 0.36);
      }
      for (const u of [3.2, 6.4]) {
        b.post(cream, u * i, j * 7.4, 8.76, 0.193, 0.58);
        for (const h of [3.88, 8.12])
          b.lathe(stone, u * i, j * 7.4, h, [[0.21, 0], [0.29, 0.09], [0.24, 0.17], [0.4, 0.49]], 12);
      }
      for (let k = 0; k < 18; k++) b.box(wood, (k + 0.5) * 0.38 * i, 4.65, j * 7.95, 0.067, 0.79, 0.074);
      b.box(bark, 3.5 * i, 5.41, j * 7.95, 7, 0.09, 0.14);
      b.box(cream, i * 4.5, 1.07, j * 5.64, 2.68, 2.27, 0.18);
      b.box(teal, i * 4.5, 1.18, j * 5.75, 2.48, 2.06, 0.12);
      for (const k of sides) b.box(brass, i * 4.5 + k * 0.4, 1.2, j * 5.83, 0.052, 2.03, 0.07);
      for (let k = 0; k < 4; k++)
        b.box(0x364b48, i * (1.1 + k * 1.63), 5.61, j * 5.42, 1.46, 2.49, 0.13);
    }
    for (let j = 0; j < 4; j++) {
      poster(b, i * 6.94, 2.05, j * 2.51 - 3.77, 1.58, i, j + (i + 1) * 2);
      b.box('light', i * 5.6, 4.3, j * 2.5 - 3.75, 0.21, 0.14, 0.6);
      b.floor('_lampPool', i * 5.6, j * 2.5 - 3.75, 5, 5, 0.16);
    }
    for (const h of [4.23, 8.54]) b.box(wood, 0, h, i * 8.01, 14.25, 0.22, 0.32);
    b.box(stone, 0, 3.55, i * 5.39, 3.28, 0.89, 0.51);
    b.box('faience', 0, 3.77, i * 5.66, 3.13, 0.38, 0.09);
    b.box('light', 0, 3.43, i * 5.42, 2.91, 0.082, 0.19);
    b.box(cream, 0, 8.85, i * 8.18, 36.81, 0.36, 0.32);
    b.quad(rust, [0, 10.93, 8.34], [i * 18.7, 9.18, 8.34],
      [i * 18.7, 9.18, -8.34], [0, 10.93, -8.34]);
    b.quad(cream, [-18, 9.15, i * 8.26], [18, 9.15, i * 8.26], [0, 10.87, i * 8.26], [0, 10.87, i * 8.26]);
  }
  b.box('roof', 0, 8.94, 0, 37, 0.25, 16.69);
  b.box(brass, 0, 10.86, 0, 0.24, 0.14, 17.07);
  b.panel(0, 3.59, 8.22, 4.65);
  b.disc('faience', 0, 0, -0.11, 1.53, 1.53, 0.63, 8);
  b.disc('lagoon', 0, 0, 0.531, 1.35, 1.35, 0.02, 8);
  b.rod('foam', [0, 0.55, 0], [0, 1.19, 0], 0.039);
  for (let i = 0; i < 8; i++) {
    const t = i * PI / 4;
    b.rod(brass, [0, 4.46, 0], [0.84 * cos(t), 3.26, 0.84 * sin(t)], 0.023);
    b.pod('light', 0.84 * cos(t), 3.22, 0.84 * sin(t), 0.089, 0.23);
  }
}

function spray(b, x, z, y, r, h, n) {
  for (let j = 0; j < n; j++) {
    const a = tau * j / n;
    const p = t => [x + cos(a) * r * (0.92 - t * 0.75),
      y + 4 * t * (1 - t) * (j % 2 ? h : 0.72 * h), z + sin(a) * r * (0.92 - t * 0.75)];
    for (let k = 0; k < 8; k++) b.rod('foam', p(k / 8), p((k + 1) / 8), 0.045, 0.058, 4);
    b.pod('light', ...p(0), 0.136, 0.075);
  }
}

// For the big mapped basins, repeat the terrain cut on the shallow water
// skin. Confine the level fountain bowls to the central few metres.
function jets(b, x, z, r) {
  b.disc('_porcelain', x, z, 0.075, r + 0.71, r + 0.71, 0.049, 8);
  b.disc('_lagoon', x, z, 0.13, r, r, 0.009, 8);
  b.ring('_faience', x, z, 0.143, r + 0.33, r + 0.33, 0.29, 8);
  b.disc('faience', x, z, -0.5, 4.52, 4.52, 1.24, 16);
  b.disc('lagoon', x, z, 0.75, 4.27, 4.27, 0.02, 16);
  b.lathe(stone, x, z, 0.76, [[1.31, 0], [0.63, 0.54], [0.37, 1.21], [1.8, 1.65], [1.8, 1.79], [0, 1.9]], 16);
  spray(b, 0, 0, 0.78, 4.35, 2.89, 16);
  spray(b, 0, 0, 2.66, 1.77, 2.65, 8);
  for (let i = 0; i < 8; i++) {
    const a = tau * i / 8, u = cos(a) * 9.51, v = sin(a) * 9.51, y = b.h(u, v) + 0.16;
    b.ring('_porcelain', u, v, 0.166, 0.84, 0.84, 0.16, 10);
    b.pod('light', u, y + 0.07, v, 0.34, 0.12);
    b.rod('foam', [u, y, v], [u, y + 1.55, v], 0.097, 0.066, 6);
  }
}

function willowPond(b) {
  b.floor('_porcelain', 0, 0, 28.5, 46.9, 0.12, 2);
  b.floor('_lagoon', 0, 0, 26.98, 45.4, 0.14, 5);
  // Reed islands and white swans.
  for (let j = 0; j < 7; j++) {
    const x = 9 * sin(j * 2.6), z = j * 5 - 13, y = b.h(x, z) + 0.18;
    const i = j % 2 ? -1 : 1;
    b.pod(paper, x, y + 0.19, z, 0.58, 0.28, 0.31);
    const p = t => [x + i * (0.39 + 0.075 * sin(t * tau)), y + 0.21 + 0.67 * t, z];
    for (let k = 0; k < 7; k++) b.rod(paper, p(k / 7), p((k + 1) / 7), 0.074, 0.071, 5);
    b.pod(paper, ...p(1), 0.156, 0.112, 0.113);
    b.rod(rust, p(1), [x + i * 0.73, y + 0.84, z], 0.069, 0.027);
    b.ring('_lagoon', x, z, 0.15, 1.3, 0.51, 0.044, 15);
  }
  for (const i of sides) {
    for (let j = 0; j < 7; j++) {
      const x = 11 * i + sin(j), z = 18 * cos(j);
      b.pod(leaf, x, b.h(x, z) + 0.17, z, 1.62, 0.39, 1.51);
      for (let k = 0; k < 21; k++) {
        const u = x + 0.88 * cos(k * 2.39), v = z + 0.86 * sin(k * 2.39), y = b.h(u, v);
        b.rod(0x859e36, [u, y, v], [u + 0.28 * cos(k), y + 0.8 + b.rand(), v], 0.053, 0.011, 3);
      }
    }
  }
}

function wings(b) {
  b.disc('_porcelain', 0, 0, 0.071, 9.34, 12.5, 0.045, 32);
  b.disc('_lagoon', 0, 0, 0.13, 8.9, 12.15, 0.008, 32);
  b.disc(slate, 0, 0, -0.22, 1.35, 1.35, 1.13, 12);
  b.ring(brass, 0, 0, 0.92, 1.34, 1.34, 0.36, 12);
  for (const i of sides) for (let j = 0; j < 11; j++) {
    const z = (j - 5) * 0.25;
    const p = t => [i * (0.12 + t * (5.5 - 0.23 * j)), 0.84 + 1.4 * t + (4.28 - 0.21 * j) * t * t,
      z * (0.34 + 1.01 * t)];
    for (let k = 0; k < 8; k++)
      b.span(j % 3 ? 0xe7ebeb : 0x91bbc3, p(k / 8), p((k + 1) / 8), 0.22, 0.075 + (8 - k) * 0.04);
  }
  spray(b, 0, 0, 0.39, 6.48, 1.51, 16);
}

function traffic(b) {
  b.floor('_pavers', 0, 0, 30, 20, 0.067, 2);
  b.floor('_street', 0, 0, 26.3, 5.3, 0.081, 4);
  b.floor('_street', 0, 0, 5.3, 16, 0.086, 4);
  b.ring('_street', 0, 0, 0.095, 15.1, 8.6, 4.8, 36);
  b.ring('_lines', 0, 0, 0.108, 15, 8.52, 0.097, 36);
  b.disc('_porcelain', 0, 0, 0.113, 2.49, 2.49, 0.027, 18);
  b.disc('_grass', 0, 0, 0.15, 2.25, 2.25, 0.009, 18);
  b.post(iron, 0, 0, 2.77, 0.095, 0.28);
  b.panel(0, 2.12, 0.17, 3.09);
  flowers(b, 0, 0, 1.84);
  for (const i of sides) {
    for (let j = -4; j <= 4; j++)
      b.floor('_lines', i * 7.9, j * 0.54, 1.42, 0.27, 0.118);
    const x = i * 4.5, z = i * 4.5, y = b.h(x, z);
    b.post(iron, x, z, y + 2.59, 0.055);
    b.box(iron, x, y + 1.53, z, 0.41, 1.18, 0.35);
    for (let j = 0; j < 3; j++) {
      const h = y + 1.81 + 0.34 * j;
      b.pod([0x3ec57a, yellow, red][j], x, h, z + 0.17, 0.121);
      b.box(iron, x, h + 0.119, z + 0.17, 0.29, 0.039, 0.23);
    }
    for (let j = 0; j < 6; j++) {
      const u = i * (3.4 + j * 1.21), v = i * 2.81;
      b.box(j % 2 ? paper : red, u, b.h(u, v), v, 1.19, 0.23, 0.19);
    }
  }
}

function gym(b) {
  b.floor('_pavers', 0, -3.2, 13, 4.4, 0.1, 2);
  for (const i of sides) {
    const x = i * 4, z = -3.2, y = b.h(x, z);
    for (const j of [-1, 0, 1]) b.post(teal, x + j * 1.61, z, y + 2.54, 0.081, 0.37);
    if (i < 0) {
      for (let j = 1; j < 8; j++)
        b.rod(yellow, [x, y + 0.19 + j * 0.32, z], [x + 1.6, y + 0.19 + j * 0.32, z], 0.043);
      b.rod(yellow, [x - 1.6, y + 2.43, z], [x, y + 2.43, z], 0.046);
    } else for (const j of sides) {
      const p = t => [x + j * 0.82 + cos(t) * 0.52, y + 1.49 + sin(t) * 0.52, z + 0.17];
      b.rod(teal, [x, y + 1.49, z], [x + j * 1.6, y + 1.49, z], 0.051);
      for (let n = 0; n < 16; n++) {
        b.rod(yellow, p(n * PI / 8), p((n + 1) * PI / 8), 0.039, 0.039, 4);
        if (n % 4 === 0) b.rod(yellow, p(n * PI / 8), [x + j * 0.82, y + 1.49, z], 0.035);
      }
    }
  }
}

function arcade(b) {
  b.floor('_porcelain', 0, 0, 14, 14, 0.098, 2);
  for (const x of [-6, -2, 2, 6]) {
    b.box('bond', x, -0.6, -5, 0.66, 3.69, 0.99);
    b.box('faience', x, 0.48, -5, 0.75, 0.93, 1.08);
    b.box(stone, x, 2.83, -5, 0.93, 0.25, 1.25);
  }
  for (const x of [-4, 0, 4]) {
    const p = (a, r, z) => [x + r * cos(a), 3 + (r + 0.23) * sin(a), z];
    for (let j = 0; j < 16; j++) {
      const a = j * PI / 16, c = a + PI / 16;
      for (const z of [-5.47, -4.53])
        b.quad(j % 2 ? 'faience' : blue, p(a, 2.21, z), p(c, 2.21, z), p(c, 1.67, z), p(a, 1.67, z));
      for (const r of [2.21, 1.67])
        b.quad(cream, p(a, r, -5.47), p(c, r, -5.47), p(c, r, -4.53), p(a, r, -4.53));
    }
  }
  b.box('faience', 0, -0.2, 0, 2.59, 0.69, 6.4);
  b.floor('lagoon', 0, 0, 2.17, 5.99, 0.51, 3);
  spray(b, 0, 0, 0.53, 1, 1.74, 6);
}

function play(b) {
  b.disc('_pavers', -1, -0.5, 0.066, 4.6, 4.6, 0.052, 24);
  const p = (i, j) => {
    const a = tau * i / 10 + 0.31 * j, r = [3.05, 2.63, 1.46, 0][j];
    return [-1 + cos(a) * r, j ? 0.3 + j * 0.94 : -0.19, -0.5 + sin(a) * r];
  };
  for (let i = 0; i < 10; i++) for (let j = 0; j < 3; j++) {
    const key = [yellow, red, teal][j];
    if (j) b.rod(blue, p(i, j), p(i + 1, j), 0.043);
    b.rod(key, p(i, j), p(i, j + 1), 0.048);
    if (j < 2) b.rod(key, p(i, j), p(i - 1, j + 1), 0.048);
    b.pod(cream, ...p(i, j + 1), 0.091);
  }
  for (const i of sides) {
    const x = i * 9, y = b.h(x, 2);
    b.post(slate, x, 2, y + 0.77, 0.19);
    b.box(stone, x, y + 0.71, 2, 1.13, 0.11, 1.13);
    for (const k of sides) b.disc(slate, x, 2 + k, b.h(x, 2 + k) - 0.06, 0.27, 0.27, 0.58, 8);
    for (let j = 0; j < 64; j++) {
      const a = j % 8, d = Math.floor(j / 8);
      const u = x + (a - 3.5) * 0.109, v = 2 + (d - 3.5) * 0.109;
      b.floor((a + d) % 2 ? iron : paper, u, v, 0.109, 0.109, y + 0.826);
      if (j % 17 === 0 || j % 13 === 1) b.pod(j % 2 ? bark : cream, u, y + 0.89, v, 0.039, 0.075);
    }
  }
}

function splash(b) {
  b.floor('_porcelain', 0, 0, 7.2, 17.3, 0.115, 2);
  for (let j = 0; j < 4; j++) {
    const z = j * 4 - 6, color = [blue, turquoise, teal, yellow][j];
    const p = t => [2.1 * cos(t), 1.52 + 2.13 * sin(t), z];
    for (let k = 0; k < 16; k++) {
      b.rod(color, p(k * PI / 16), p((k + 1) * PI / 16), 0.123);
      if (k >= 4 && k <= 12) {
        const [u, y, v] = p(k * PI / 16);
        b.rod('foam', [u, y, v], [u * 1.08, b.h(u, v) + 0.15, v], 0.018, 0.01, 3);
      }
    }
    for (const i of sides) {
      b.post(color, 2.1 * i, z, 1.54, 0.122, 0.42);
      b.pod('light', 2.1 * i, 1.52, z, 0.15);
      b.floor('_lagoon', i * 1.55, z, 0.42, 3.95, 0.149, 2);
    }
  }
}

function stage(b) {
  b.floor('_pavers', 0, -2.7, 14, 7.2, 0.11, 2.3);
  b.box('bond', 0, -0.65, -5.8, 13.42, 5.93, 0.35);
  b.box('faience', 0, 4.56, -5.8, 13.46, 0.68, 0.52);
  for (const i of sides) {
    b.box('bond', 6.4 * i, -0.66, -2.7, 0.63, 6.06, 6.2);
    b.box('faience', 6.4 * i, 0.52, 0.41, 0.71, 3.53, 0.09);
    for (let j = 0; j < 4; j++) {
      const x = i * 4.5, z = 6 + j * 2.4, y = b.h(x, z);
      b.box(wood, x, y + 0.41, z, 5.91, 0.13, 0.51);
      for (const k of [-1, 0, 1]) b.post(slate, x + 2.35 * k, z, y + 0.45, 0.165);
    }
  }
  for (let j = -12; j <= 12; j++) {
    b.box(oak, j * 0.55, 5.26, -2.62, 0.29, 0.25, 7.8);
    b.box('light', j * 0.55, 4.88, 0.71, 0.072, 0.36, 0.07);
  }
  for (let j = -2; j <= 2; j++) b.box(cream, 0, 2.24 + j * 0.34, -5.55, 11, 0.054, 0.052);
  for (let j = -3; j <= 3; j++) {
    const x = j * 1.49, y = 2.13 + sin(j) * 0.76;
    b.pod(brass, x, y, -5.35, 0.42, 0.28, 0.15);
    b.box(brass, x + 0.36, y, -5.36, 0.091, 1.33, 0.12);
  }
  b.panel(0, 4.81, 1.39, 5.11);
}

function book(b) {
  b.disc(slate, 0, 0, -0.18, 2.1, 2.1, 0.94, 12);
  b.disc('faience', 0, 0, 0.76, 2.18, 2.18, 0.29, 12);
  for (const i of sides) {
    const p = (u, v, h) => [i * u, 2 + h + 0.23 * u - 0.56 * v, v];
    for (let j = 0; j <= 5; j++)
      b.quad(j === 0 ? teal : j % 2 ? cream : paper, p(0, 1.1, 0), p(1.72, 1.1, j * 0.07),
        p(1.72, -1.1, j * 0.07), p(0, -1.1, 0));
    for (let j = -6; j <= 6; j++) {
      const a = j * 0.14, u = 1.21 + 0.2 * sin(j);
      b.quad(blue, p(0.26, a, 0.068), p(u, a, u * 0.21), p(u, a + 0.035, u * 0.21), p(0.26, a + 0.035, 0.068));
    }
    b.post(brass, 0.37 * i, 0, 2.13, 0.106);
  }
  b.panel(0, 0.71, 1.93, 2.85);
}

function bloom(b) {
  b.disc(stone, 0, 0, -0.26, 1.88, 1.88, 0.74, 10);
  b.post(teal, 0, 0, 2.72, 0.105);
  for (let j = 0; j < 8; j++) {
    const t = j * PI / 4;
    const p = (r, a, d) => [r * cos(a), 2.83 + r * sin(a), d];
    for (const i of sides) b.quad(j % 2 ? paper : cream, p(0, t, 0), p(1, t + i * 0.43, 0.21),
      p(1.63, t, 0.34), p(1.12, t, 0.54));
  }
  b.pod(yellow, 0, 2.83, 0.37, 0.57, 0.57, 0.41, 12);
}

export const city = { mansion, jets, willowPond, wings, traffic, gym, arcade, play, splash, stage, book, bloom };
