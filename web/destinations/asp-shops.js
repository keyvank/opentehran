import { beam } from '../architecture.js';
import { height } from '../terrain.js';
import { asp, offset } from './yousef-plan.js';
import { bread, burger, phone, tables } from './asp-plan.js';
import { mix, sides } from './asp-kit.js';

function glazing(b, w, door, top, color) {
  for (const s of sides) {
    const x = s * (w + door) / 4, a = (w - door) / 2;
    b.box(color, x, -1.65, 0, a, 2.45, 0.24);
    b.face('clear', x, 0.8, 0, a, top - 0.8);
    const n = Math.round(a / 1.4);
    for (let j = 0; j <= n; j++)
      b.box('iron', s * (door / 2 + j * a / n), -1.4, 0, 0.08, top + 1.4, 0.2);
    b.face('brass', x, 0.8, 0.128, a, 0.035);
  }
  b.spot(0, 1, 8);
}

function device(b, x, y, z, k) {
  // Angled backstand, metal surround and a lit screen.
  const w = k % 2 ? 0.13 : 0.22, h = k % 2 ? 0.24 : 0.31;
  b.box('silver', x, y, z, w + 0.025, h + 0.03, 0.024);
  b.face(k % 2 ? 'blue' : 'green', x, y + 0.015, z + 0.014, w, h);
  for (let j = 0; j < 3; j++) b.face(['jade', 'light', 'coral'][j], x + (j - 1) * w * 0.3,
    y + 0.053, z + 0.017, w * 0.18, w * 0.18);
  b.rod('iron', [x, y + h / 2, z - 0.01], [x, y, z - 0.1], 0.019, 0.019, 4);
}

export function mobileShop(b) {
  const base = offset(asp, -62.5, -34.5);
  b.use(phone);
  const top = height(base.x, base.z) + 4.9 - b.y;
  b.floor('porcelain', 0, -8.75, 7, 17.5, 0.175, 2);
  b.box('panel', -3.4, -2, -8.75, 0.2, top + 2, 17.5);
  b.box('iron', 0, -2, -17.4, 7, top + 2, 0.2);
  // A second entrance off the gallery, between two glazed sections.
  for (const [v, d] of [[-2.5, 5], [-13.5, 8]]) {
    b.box('panel', 3.4, -2, v, 0.2, 2.44, d);
    b.wall('clear', [3.4, v - d / 2], [3.4, v + d / 2], 0.44, top - 0.44);
    for (let j = -2; j <= 2; j++) b.box('silver', 3.4, 0.44, v + j * d / 4, 0.12, top - 0.44, 0.07);
  }
  glazing(b, 7, 2.8, top - 0.98, 'iron');
  b.box('iron', 0, top - 0.98, 0, 7, 0.98, 0.34);
  b.sign('phone', 0, top - 0.5, 0.18, 4, 0.92);
  b.sign('phone', 0, 1.66, -17.29, 4.35);
  for (const s of sides) {
    b.floor('light', s * 1.56, -8.4, 0.08, 16, top - 0.038);
    b.spot(0, -8.4 + s * 4, 7);
  }
  for (const v of [-4.5, -9.6, -13.6]) {
    const rear = v === -13.6, w = rear ? 4.9 : 1.66, y = b.grade(0, v);
    b.box('iron', 0, y - 0.23, v, w - 0.2, 1.29, rear ? 1 : 1.31);
    b.box('ivory', 0, y + 1.06, v, w, 0.095, rear ? 1.1 : 1.5);
    b.floor('light', 0, v + (rear ? 0.51 : 0.68), w, 0.071, y + 1.164);
    for (const s of sides) for (let j = -1; j <= 1; j++) {
      if (rear && s < 0) continue;
      device(b, j * w * 0.31, y + 1.155, v + s * 0.34, j + s);
    }
  }
  for (let k = 0; k < 3; k++) {
    b.use(offset(phone, -3.28, -3.4 - k * 4.95, -Math.PI / 2));
    b.sign(['slabs', 'sky', 'bloom'][k], 0, 1.99, 0, 2.47, 2.47);
    for (const s of sides) b.face('light', s * 1.53, 0.44, 0.016, 0.05, 2.97);
  }
}

export function grill(b) {
  b.use(burger);
  b.floor('porcelain', 0, -3.1, 11, 6.2, 0.173, 1.7);
  b.box('walnut', 0, -1.2, -6.08, 11, 5.42, 0.24);
  b.slab('stone', 0, 4.16, -3.1, 12.5, 0.41, 7.6);
  b.box('red', 0, 3.02, 0, 11, 1.14, 0.34);
  glazing(b, 11, 4, 3.02, 'red');
  for (const s of sides) {
    b.box('stone', s * 5.38, -1, -3.1, 0.24, 5.17, 6.2);
    b.box('silver', s * 3.88, 2.63, -5.23, 1.96, 0.51, 1.36);
    b.box('iron', s * 3.88, 3.14, -5.37, 1.66, 1.02, 0.72);
    b.floor('light', s * 3.88, -4.74, 1.67, 0.08, 2.616);
  }
  // Rolled scallops under a red-and-cream striped awning.
  for (let j = -9; j <= 9; j++) {
    const x = j * 0.58, col = j % 2 ? 'red' : 'ivory';
    b.quad(col, [x - 0.29, 3.26, 0.1], [x + 0.29, 3.26, 0.1],
      [x + 0.29, 2.98, 2], [x - 0.29, 2.98, 2]);
    b.face(col, x, 2.76, 2, 0.58, 0.22);
    b.rod(col, [x - 0.29, 2.78, 2], [x + 0.29, 2.78, 2], 0.074, 0.074, 6);
  }
  b.sign('grill', 0, 3.78, 0.18, 4.4, 0.97);
  b.sign('menu', 0, 2.76, -5.946, 4.67);
  b.box('iron', 0, -0.5, -4.91, 10.51, 1.44, 2.1);
  b.box('red', 0, -0.58, -3.91, 10.5, 1.71, 1);
  b.box('stone', 0, 1.13, -3.91, 10.66, 0.071, 1.13);
  b.face('light', 0, 1.03, -3.397, 10.42, 0.04);
  for (let j = -2; j <= 2; j++) {
    const x = j * 1.86;
    b.box('walnut', x, 1.2, -3.79, 1.04, 0.044, 0.66);
    for (const [k, color] of ['toast', 'walnut', 'gold', 'leaf', 'red'].entries())
      b.cyl(color, x - 0.18, 1.244 + k * 0.047, -3.8, 0.177 + k % 2 * 0.02, 0.047);
    b.lathe('toast', x - 0.18, -3.8, 1.479, [[0.185, 0], [0.156, 0.08], [0, 0.11]], 8);
    b.box('red', x + 0.24, 1.244, -3.8, 0.19, 0.22, 0.13);
    for (let k = -2; k <= 2; k++)
      b.box('gold', x + 0.24 + k * 0.034, 1.464, -3.8, 0.027, 0.04 + mix(k + j) * 0.11, 0.032);
    b.cyl('iron', x, 2.89, -3.53, 0.023, 1.3, 5);
    b.lathe('red', x, -3.53, 2.73, [[0.27, 0], [0.12, 0.28], [0, 0.31]], 8);
    b.cyl('light', x, 2.7, -3.53, 0.2, 0.044);
  }
  b.spot(0, -2.91, 8);
}

function breakfast(b, x, z) {
  b.use(offset(bread, x, z));
  b.cyl('iron', 0, 0.06, 0, 0.28, 0.17);
  b.cyl('iron', 0, 0.23, 0, 0.066, 0.6);
  b.cyl('cedar', 0, 0.83, 0, 0.61, 0.078, 12);
  for (const s of sides) {
    const u = s * 1.01, y = b.grade(u, 0);
    for (const v of sides) b.box('iron', u, y + 0.09, v * 0.2, 0.47, 0.47, 0.056);
    b.box('green', u, y + 0.56, 0, 0.61, 0.13, 0.61);
    b.box('green', s * 1.29, y + 0.69, 0, 0.083, 0.51, 0.61);
    b.cyl('ivory', s * 0.36, 0.91, 0, 0.13, 0.03);
    b.cyl('ivory', s * 0.36, 0.94, 0, 0.084, 0.11);
    b.cyl('walnut', s * 0.36, 1.05, 0, 0.076, 0.007);
  }
  b.floor('shadow', 0, 0, 4.5, 2.5, 0.197);
}

function loaves(b) {
  // Racks facing the aisle, each with a light lip and scored loaves.
  for (let j = -1; j <= 1; j++) {
    b.use(offset(bread, -10.16, -8.4 + j * 3.4, -Math.PI / 2));
    b.box('walnut', 0, -0.17, -0.4, 3.34, 3.49, 0.18);
    for (const y of [0.79, 1.34, 1.89, 2.44]) {
      b.box('cedar', 0, y, 0, 3.33, 0.062, 0.86);
      b.face('light', 0, y + 0.036, 0.44, 3.28, 0.02);
      for (let i = -2; i <= 2; i++) {
        const x = i * 0.62, h = y + 0.062;
        b.lathe((i + j) % 2 ? 'toast' : 'cedar', x, 0.09, h,
          [[0.25, 0], [0.283, 0.1], [0.17, 0.21], [0, 0.237]], b.compact ? 5 : 8, 0.74);
        if (!b.compact) for (const s of sides)
          beam(b, 'stone', [x + s * 0.06, h + 0.223, 0.012], [x + s * 0.09, h + 0.223, 0.158], 0.022, 0.015);
      }
    }
    b.sign('bread', 0, 3.12, 0, 2.43);
  }
}

export function bakery(b) {
  const base = offset(asp, 35.5, 16);
  b.use(bread, height(base.x, base.z));
  b.floor('porcelain', 0, -7.5, 22, 15, 0.177, 2.1);
  b.floor('pavers', 0, 3.2, 22, 6.4, 0.166, 2.7);
  glazing(b, 22, 4.8, 3.21, 'walnut');
  b.box('walnut', 0, 3.21, 0, 22, 1.69, 0.56);
  b.slab('green', 0, 3.02, 1.65, 20.86, 0.095, 3.53);
  for (let i = -11; i <= 11; i++) b.slab('cedar', i * 0.89, 2.91, 1.71, 0.115, 0.12, 3.53);
  for (const s of sides) b.box('stone', 10.87 * s, -1.83, -7.5, 0.26, 6.73, 15);
  b.box('walnut', -6, -1.82, -14.87, 10, 6.72, 0.26);
  b.box('walnut', 7.4, -1.82, -14.87, 7.2, 6.72, 0.26);
  b.box('walnut', 1.4, 3.17, -14.87, 4.8, 1.73, 0.26);
  b.sign('gate2', 1.4, 3.81, -14.72, 4.24);
  b.sign('coffee', -6.2, 2.56, -14.72, 4.42);
  for (const x of [5, 7.4, 9.8]) b.sign('sky', x, 1.84, -14.72, 1.95, 1.95);
  for (const x of [-7, -2, 3, 8]) {
    b.floor('light', x, -7.5, 0.13, 13.5, 4.85);
    b.spot(x, -6, 8);
  }
  b.use(offset(bread, -6.55, -8.4, -Math.PI / 2));
  b.box('walnut', 0, -0.49, 0, 8.5, 1.49, 2.12);
  b.box('stone', 0, 1, 0, 8.5, 0.09, 2.2);
  b.face('clear', 0, 1.09, 1.08, 8.32, 0.76);
  b.floor('clear', 0, 0.57, 8.32, 1.02, 1.85);
  b.box('brass', 0, 1.83, 1.09, 8.45, 0.045, 0.064);
  for (let i = -2; i <= 2; i++) {
    const x = i * 1.6;
    b.box('brass', x, 1.09, 1.08, 0.044, 0.78, 0.04);
    b.cyl('iron', x, 2.81, 0.21, 0.021, 2.43, 4);
    b.lathe('green', x, 0.21, 2.76, [[0.39, 0], [0.14, 0.33], [0, 0.39]], 9);
    b.cyl('light', x, 2.72, 0.21, 0.29, 0.055);
  }
  for (let i = -3; i <= 3; i++) for (const s of sides) {
    const x = i * 1.13 + s * 0.22;
    b.cyl('ivory', x, 1.09, 0.61, 0.21, 0.031);
    b.cyl(i % 2 ? 'toast' : 'walnut', x, 1.12, 0.61, 0.15, 0.117);
    b.lathe(i % 2 ? 'rose' : 'ivory', x, 0.61, 1.237, [[0.14, 0], [0.084, 0.09], [0, 0.14]], 7);
  }
  loaves(b);
  for (const [x, z] of tables) breakfast(b, x, z);
}
