import { books, cafe, cases, stools } from './modernart-plan.js';
import { print } from './modernart-prints.js';

const { cos, PI, sin } = Math;
const jackets = ['blue', 'ivory', 'teal', 'coral', 'jade', 'ink', 'saffron', 'plum'];

// Wrap a print around the catalogue edition; expose the cream page block
// on all but the spine. The same images are sold as small loose cards.
function stack(b, x, y, z, id, n, w) {
  const h = n * 0.036, l = x - w / 2, r = x + w / 2, f = z + 0.62 * w;
  b.box('ivory', x, y, z, w, h, 1.24 * w);
  b.box(jackets[id], l, y, z, 0.023, h + 0.004, 1.25 * w);
  for (let i = 0; i < n; i++)
    b.floor(jackets[id], x, z, w + 0.015, 1.27 * w, y + 0.036 * i + 0.005);
  y += h + 0.005;
  print(b, id, [l, y, f], [r, y, f], [r, y, z - w * 0.62], [l, y, z - w * 0.62]);
}

function shelves(b, length, seed) {
  const n = Math.floor(length / 1.46), span = length / n;
  b.box('umber', 0, -0.22, -0.21, length, 2.92, 0.12);
  for (let j = 0; j <= n; j++)
    b.box('earth', j * span - length / 2, -0.24, 0, 0.066, 2.95, 0.58);
  b.box('wood', 0, -0.23, 0, length, 0.89, 0.46);
  for (let k = 0; k < 4; k++)
    b.box('cedar', 0, 0.63 + 0.68 * k, 0, length + 0.08, 0.06, 0.63);
  b.box('glow', 0, 2.65, 0.24, length - 0.11, 0.029, 0.065);
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5) * span - length / 2;
    b.box('bronze', x, 0.42, 0.241, 0.29, 0.037, 0.05);
    for (let j = 0; j < 3; j++) {
      const y = 0.697 + j * 0.68, id = (seed + i * 5 + j) % 8;
      if ((i + j) % 2 === 0) {
        for (const s of [-1, 1]) {
          b.box('ink', x + s * 0.33, y, 0, 0.412, 0.532, 0.059);
          b.panel((id + s + 1) % 8, x + s * 0.33, y + 0.275, 0.038, 0.385, 0.473);
        }
      } else {
        // Runs of spines use a single front and top per book.
        for (let k = 0; k < 13; k++) {
          const a = x + (k - 6) * 0.099, h = 0.385 + 0.13 * sin(id * 19 + k);
          const m = jackets[(id + Math.floor(k / 3) + i) % 8];
          b.wall(m, [a - 0.047, 0.177], [a + 0.047, 0.177], y, h);
          b.floor('stone', a, 0.025, 0.088, 0.298, y + h);
          b.wall('ivory', [a - 0.023, 0.182], [a + 0.023, 0.182], y + h - 0.074, 0.032);
        }
      }
    }
  }
}

export function bookshop(b) {
  const [u, v] = books;
  for (let i = 0; i < 3; i++) {
    const [x, z, w, d] = cases[i];
    b.place(u - x, v - z, [PI / 2, PI, -PI / 2][i]);
    shelves(b, Math.max(w, d), i);
    b.label(['print', 'desk', 'show'][i], 0, 3.19, -0.19, 2.95);
  }
  for (let i = 3; i < cases.length; i++) {
    const [x, z, w, d] = cases[i];
    b.place(u - x, v - z, PI);
    b.box('umber', 0, -0.28, 0, w - 0.25, 0.53, d - 0.21);
    b.box('earth', 0, 0.25, 0, w - 0.09, 0.66, d - 0.09);
    b.box('ivory', 0, 0.91, 0, w, 0.078, d);
    b.floor('shadow', 0, 0, w + 2, d + 2, 0.129);
    if (i === 4) {
      b.box('iron', 0.33, 0.99, -0.01, 0.09, 0.27, 0.1);
      b.box('ink', 0.33, 1.18, 0, 0.67, 0.39, 0.062);
      b.box('teal', 0.33, 1.21, -0.032, 0.61, 0.32, 0.014);
      stack(b, -0.65, 0.99, 0, 3, 5, 0.32);
    } else {
      for (let j = -1; j <= 1; j++) {
        const x = w * 0.31 * j;
        for (const k of [0.33, 0.59]) {
          b.box('wood', x, k, d / 2 - 0.02, w * 0.303, 0.249, 0.076);
          b.box('bronze', x, k + 0.104, d / 2 + 0.037, 0.22, 0.043, 0.045);
        }
      }
      const n = i === 3 ? 8 : 4;
      for (let j = 0; j < n; j++) {
        const x = (j - n / 2 + 0.5) * 0.48;
        stack(b, x, 0.99, d / 2 - 0.32, j, 1 + j % 4, 0.38);
        if (i === 3) {
          stack(b, x, 0.99, -0.51, 7 - j, 2 + j % 3, 0.34);
          b.box('ink', x, 0.99, 0, 0.384, 0.496, 0.055);
          b.panel(j, x, 1.246, 0.033, 0.36, 0.46);
          b.panel(j, x, 1.246, -0.033, 0.36, 0.46, -1);
        }
      }
    }
  }
  // Pendant troughs align with the drawer islands.
  b.place(u, v, PI);
  for (const x of [-4.6, 0, 4.6]) {
    for (const z of [-1.25, 1.25]) b.box('iron', x, 3.19, z, 0.05, 0.95, 0.05);
    b.box('iron', x, 3.09, 0, 0.32, 0.16, 3.25);
    b.box('glow', x, 3.07, 0, 0.28, 0.048, 3.21);
  }
}

function cups(b, x, y, z) {
  b.disc('white', x, z, y, 0.134, 0.134, 0.023, 10);
  b.lathe('ivory', x, z, y + 0.018, [[0.048, 0], [0.079, 0.06], [0.079, 0.108]], 10);
  b.disc('umber', x, z, y + 0.104, 0.071, 0.071, 0.01, 10);
  b.box('white', x + 0.095, y + 0.043, z, 0.068, 0.05, 0.031);
}

function table(b) {
  b.floor('shadow', 0, 0, 4.6, 3.2, 0.132);
  b.box('ivory', 0, 0.817, 0, 2.27, 0.079, 1.47);
  for (const t of [-1, 1]) {
    for (const v of [-1, 1]) {
      b.box('iron', t * 1.014, -0.063, v * 0.61, 0.062, 0.88, 0.062);
      const x = 1.43 * t, z = 0.392 * v;
      for (const j of [-1, 1]) {
        b.box('iron', x + 0.19 * t, -0.061, z + j * 0.185, 0.037, 1.055, 0.037);
        b.box('iron', x - 0.19 * t, -0.061, z + j * 0.185, 0.037, 0.59, 0.037);
      }
      b.box('ink', x, 0.499, z, 0.47, 0.078, 0.47);
      b.box('ink', x + t * 0.2, 0.63, z, 0.046, 0.397, 0.436);
    }
    cups(b, t * 0.82, 0.896, 0.32 * t);
  }
  // Small white vase with cut flowers as on the common table in Tem Café.
  b.lathe('white', 0, 0, 0.896, [[0.122, 0], [0.144, 0.19], [0.078, 0.25]], 10);
  for (let k = 0; k < 9; k++) {
    const p = [0.18 * cos(k * 2.4), 1.36 + 0.09 * sin(k), 0.18 * sin(k * 2.4)];
    b.rod('leaf', [0, 1.11, 0], p, 0.014, 0.011, 3);
    b.rod(['coral', 'saffron', 'ivory'][k % 3], p, [p[0], p[1] + 0.1, p[2]], 0.026, 0.077, 6);
  }
}

export function coffee(b) {
  const [u, v] = cafe;
  for (const [x, z] of stools) {
    b.place(x, z);
    table(b);
  }
  b.place(u, v);
  for (let i = -5; i <= 5; i++) for (let j = -3; j <= 3; j++) {
    b.box('iron', i * 1.31, 3.55, j * 1.36, 0.069, 0.21, 0.069);
    b.box('glow', i * 1.31, 3.48, j * 1.36, 0.114, 0.114, 0.114);
  }
  b.box('ink', 0, -0.21, -2.1, 9.41, 1.31, 0.9);
  for (let j = -22; j <= 22; j++)
    b.box('wood', j * 0.207, 0.14, -1.623, 0.155, 0.88, 0.074);
  b.box('ivory', 0, 1.08, -2.1, 9.5, 0.092, 1);
  b.box('glow', 0, 1.026, -1.61, 9.35, 0.042, 0.056);
  b.box('slate', 0, -0.3, -4.37, 12, 1.27, 0.73);
  b.label('cafe', 0, 2.48, -4.54, 3.65);
  b.label('tea', 0, 1.59, -4.54, 2.45);
  for (const s of [-1, 1]) {
    // Half-round black display shelf.
    const q = t => [s * 4.35 + 1.23 * cos(t), 1.98 + 1.23 * sin(t), -4.35];
    for (let i = 0; i < 14; i++)
      b.rod('ink', q(i * PI / 14), q((i + 1) * PI / 14), 0.065, 0.065, 6);
    for (const t of [-1, 1]) b.box('ink', 4.35 * s + t * 1.23, 0.9, -4.35, 0.073, 1.09, 0.6);
    for (let j = 0; j < 3; j++) {
      const y = 1.032 + j * 0.593;
      b.box('ink', 4.35 * s, y, -4.36, 2.48, 0.059, 0.59);
      for (let k = -2; k <= 2; k++) {
        const x = 4.35 * s + 0.39 * k;
        b.box(jackets[(k + j + 2) % 8], x, y + 0.059, -4.34, 0.245, 0.34, 0.211);
        b.box('ivory', x, y + 0.23, -4.227, 0.13, 0.11, 0.025);
      }
    }
  }
  b.box('silver', -2.38, 1.17, -2.17, 1.55, 0.57, 0.64);
  b.box('iron', -2.38, 1.36, -1.83, 1.33, 0.24, 0.059);
  for (const x of [-2.84, -2.48, -2.12]) cups(b, x, 1.74, -2.14);
  for (const x of [-0.86, 0.13, 0.67]) cups(b, x, 1.172, -1.86);
  b.box('clear', 2.94, 1.18, -2.09, 2.31, 0.69, 0.85);
  for (const y of [1.18, 1.53, 1.86]) {
    b.box('steel', 2.94, y, -2.09, 2.34, 0.035, 0.86);
    if (y < 1.86) for (let j = -2; j < 3; j++) {
      b.disc(j % 2 ? 'latte' : 'wood', 2.94 + j * 0.423, -1.97, y + 0.035, 0.185, 0.185, 0.152, 8);
      b.disc('ivory', 2.94 + j * 0.423, -1.97, y + 0.187, 0.19, 0.19, 0.047, 8);
    }
  }
}
