import { beam } from '../architecture.js';
import { tau } from '../plaza.js';
import { asp, offset } from './yousef-plan.js';
import { beds, chess, directories, fountain, gardenBays, lamps, posts, seats } from './asp-plan.js';
import { mix, sides } from './asp-kit.js';

const pi = Math.PI;

function bed(b, [x, z, w, d]) {
  const across = w > d, l = Math.max(w, d), depth = Math.min(w, d);
  b.use(offset(asp, x, z, across ? 0 : pi / 2));
  // The long beds have separate sections stepping down the grade.
  const n = Math.ceil(l / 4);
  for (let j = 0; j < n; j++) {
    const u = l * ((j + 0.5) / n - 0.5), y = b.grade(u, 0);
    b.box('sand', u, y - 0.37, 0, l / n - 0.025, 0.92, depth - 0.12);
    b.box('stone', u, y + 0.55, 0, l / n - 0.016, 0.108, depth);
    b.floor('pine', u, 0, l / n - 0.16, depth - 0.27, y + 0.66);
    for (const s of sides) {
      b.lathe(j % 2 ? 'leaf' : 'pine', u, s * depth * 0.2, y + 0.65,
        [[l / n * 0.48, 0], [l / n * 0.42, 0.28], [0, 0.57]], 7, 0.34);
      for (let i = 0; i < (b.compact ? 4 : 9); i++) {
        const k = i * 0.42 + j * 7 + x;
        const a = u + (mix(k) - 0.5) * (l / n - 0.43), v = s * (depth / 2 - 0.39);
        const h = y + 0.97 + mix(k * 23) * 0.17;
        for (const t of sides) b.quad(i % 3 ? (j % 2 ? 'gold' : 'rose') : 'ivory',
          [a - 0.15, h, v + t * 0.14], [a - 0.04, h - 0.22, v + t * 0.04],
          [a + 0.04, h - 0.22, v - t * 0.04], [a + 0.15, h, v - t * 0.14]);
      }
    }
  }
  if (l > 10) for (const s of sides) b.tree(s * l * 0.3, 0, 7.8 + mix(x + s) * 2.45);
  else {
    b.tree(0, 0, 7.9 + mix(z) * 2.4);
    for (const s of sides) b.tree(s * l * 0.35, 0, 4.1 + mix(z + s), 'cypress');
  }
}

function bench(b, [x, z, angle]) {
  b.use(offset(asp, x, z, angle));
  for (const s of sides) {
    b.box('stone', s * 0.84, -0.21, 0, 0.25, 0.78, 0.71);
    b.box('iron', s * 0.84, 0.57, -0.31, 0.06, 0.59, 0.063);
    b.box('cedar', 0, 0.9 + s * 0.1, -0.29, 2.32, 0.15, 0.084);
  }
  for (let k = -1; k <= 1; k++) b.box('cedar', 0, 0.57, 0.03 + k * 0.21, 2.38, 0.071, 0.183);
  b.floor('shadow', 0, 0, 3.8, 2.5, 0.192);
}

function gardenLights(b, [x, z]) {
  b.use(offset(asp, x, z));
  b.lathe('iron', 0, 0, 0, [[0.19, 0], [0.19, 0.54], [0.09, 0.66], [0.062, 3.52]], 7);
  b.cyl('brass', 0, 3.5, 0, 0.34, 0.067);
  b.lathe('light', 0, 0, 3.56, [[0.24, 0], [0.33, 0.46]], 8);
  b.lathe('iron', 0, 0, 4.02, [[0.4, 0], [0.39, 0.078], [0, 0.21]], 8);
  b.spot(0, 0, 10.1);
}

function mapPanel(b, [x, z, angle]) {
  b.use(offset(asp, x, z, angle));
  for (const s of sides) b.box('bronze', 0.81 * s, -0.1, 0, 0.14, 0.94, 0.16);
  b.box('iron', 0, 0.66, 0, 2.15, 2.12, 0.29);
  b.box('brass', 0, 2.78, 0, 2.22, 0.08, 0.39);
  b.sign('map', 0, 1.72, 0.16, 1.98, 1.98);
  b.use(offset(asp, x, z, angle + pi));
  b.sign('map', 0, 1.72, 0.16, 1.98, 1.98);
  b.spot(0, 0, 5);
}

// Terracotta strings rise with the slope. The bulbs and their wires share
// the two static batches used by all the other lanterns and structures.
function festoon(b, x, z, end) {
  b.use(asp);
  const left = b.grade(x, z), right = b.grade(end, z), n = Math.ceil((end - x) / 1.5);
  const pt = t => [x + t * (end - x), 3.64 + left + t * (right - left) - 2.74 * t * (1 - t), z];
  for (let j = 0; j < n; j++) {
    const p = pt(j / n);
    beam(b, 'iron', p, pt((j + 1) / n), 0.026, 0.026);
    if (j) {
      b.box('bronze', p[0], p[1] - 0.115, z, 0.061, 0.124, 0.061);
      b.cyl('light', p[0], p[1] - 0.24, z, 0.082, 0.13, 5);
    }
  }
}

// The basin is level, the surrounding rosette and paths are terrain-draped.
// Only the jet mesh changes scale, about the waterline, during a close visit.
export function plaza(b) {
  b.use(asp);
  b.floor('pavers', -13, -16, 60, 65, 0.14, 2.9);
  b.floor('pavers', -51.7, -58.7, 23.6, 4.1, 0.15, 2.8);
  b.floor('porcelain', -26, -12.7, 36, 5.46, 0.147, 2);
  b.floor('porcelain', -21.5, -31, 7, 34, 0.146, 2.2);
  b.floor('porcelain', -37, -45.4, 15, 4, 0.151, 2.2);
  b.use(fountain);
  b.floor('porcelain', 0, 0, 18, 18, 0.16, 2.2);
  b.ring('pavers', 0, 0, 0.171, 8.44, 8.44, 0.54, 16);
  b.ring('pavers', 0, 0, 0.171, 7.64, 7.64, 0.13, 16);
  b.lathe('sand', 0, 0, -0.3, [[3.91, 0], [3.91, 0.91], [4, 1.06], [3.61, 1.06],
    [3.61, 0.98]], 32);
  b.ring('ivory', 0, 0, 0.772, 4.02, 4.02, 0.4, 32);
  b.ring('light', 0, 0, 0.784, 3.7, 3.7, 0.042, 32);
  b.cyl('water', 0, 0.66, 0, 3.64, 0.044, 32);
  b.lathe('turquoise', 0, 0, 0.7, [[0.91, 0], [0.76, 0.16], [0.36, 0.18],
    [0.19, 0.56], [0.61, 0.78], [0, 0.81]], 16, 1, 0.13);
  b.ring('brass', 0, 0, 1.51, 0.56, 0.56, 0.081, 16);
  for (let j = 0; j < 16; j++) {
    const a = j * tau / 16;
    const pt = (r, h, da = 0) => [r * Math.cos(a + da), h, r * Math.sin(a + da)];
    b.quad('pavers', pt(4.44, 0.174), pt(5.43, 0.174, 0.092), pt(7.17, 0.174), pt(5.43, 0.174, -0.092));
    b.quad('blue', pt(3.932, 0.38, -0.143), pt(3.932, 0.38, 0.143),
      pt(3.932, 0.58, 0.143), pt(3.932, 0.58, -0.143));
    const jet = t => pt(3.13 - t * (j % 2 ? 1.5 : 2.46), 0.703 + t * (1 - t) * (j % 2 ? 3.39 : 6.73));
    const [x, , z] = jet(0);
    b.cyl('light', x, 0.7, z, 0.11, 0.035);
    const n = b.compact ? 5 : 8;
    for (let k = 0; k < n; k++) b.rod('spray', jet(k / n), jet((k + 1) / n), 0.031, 0.043, 4);
  }
  for (const s of sides) b.spot(3.9 * s, 0, 8);
  for (const [items, draw] of [[beds, bed], [seats, bench], [lamps, gardenLights], [directories, mapPanel]])
    for (const item of items) if (item[0] < 17) draw(b, item);
  for (const z of [-4, 4]) festoon(b, -33.4, z, -14.6);
}

function chessTable(b, [x, z], i) {
  b.use(offset(asp, x, z));
  b.cyl('sand', 0, 0, 0, 0.22, 0.79);
  b.box('bronze', 0, 0.79, 0, 1.02, 0.112, 1.02);
  for (let j = 0; j < 8; j++) for (let k = 0; k < 8; k++)
    b.floor((k + j) % 2 ? 'ivory' : 'iron', (k - 3.5) * 0.11, (j - 3.5) * 0.11, 0.11, 0.11, 0.909);
  for (const s of sides) {
    b.cyl('stone', s * 1.01, 0, 0, 0.186, 0.53);
    b.cyl('cedar', s * 1.01, 0.53, 0, 0.27, 0.12);
    for (const [j, k, h] of [[0, 2, 0.17], [1, 6, 0.091], [2, i, 0.13], [3, 3, 0.11], [i, 5, 0.091]]) {
      b.lathe(s < 0 ? 'stone' : 'walnut', s * (3.5 - j) * 0.11, s * (3.5 - k) * 0.11, 0.909,
        [[0.042, 0], [0.016, h * 0.6], [0.031, h * 0.83], [0, h]], 5);
    }
  }
  b.floor('shadow', 0, 0, 3.3, 2.1, 0.19);
}

function bookstall(b, x, index) {
  b.use(offset(asp, x, -36.1));
  b.box('panel', 0, -0.55, -1.41, 10.4, 4.45, 0.38);
  const color = index % 2 ? 'red' : 'green';
  for (const s of sides) b.box('stone', s * 5.07, -0.53, 0, 0.26, 4.64, 3.2);
  b.box(color, 0, -0.5, 0, 9.94, 1.5, 3.1);
  b.box('stone', 0, 1, 0, 9.94, 0.084, 3.18);
  b.slab('cedar', 0, 3.69, 0, 10.35, 0.28, 3.2);
  b.box('iron', 0, 3.06, 1.58, 4.33, 0.95, 0.15);
  b.sign(index % 2 ? 'postcards' : 'books', 0, 3.53, 1.67, 4.2, 0.87);
  b.floor('light', 0, 1.02, 9.9, 0.09, 3.66);
  for (let j = -4; j <= 4; j++) {
    const u = j * 1.06;
    if (index % 2 || Math.abs(j) > 2) {
      for (let k = 0; k < 2; k++) {
        const y = 1.77 + k * 1.06;
        b.box('brass', u, y - 0.49, -1.16, 0.98, 0.98, 0.09);
        b.sign(['slabs', 'sky', 'bloom'][(j + k + index + 6) % 3], u, y, -1.105, 0.91, 0.91);
      }
    } else {
      for (let row = 0; row < 4; row++) {
        const y = 1.26 + row * 0.56;
        b.box('cedar', u, y, -0.96, 1.06, 0.05, 0.54);
        for (let k = -3; k <= 3; k++) {
          const ink = ['coral', 'stone', 'jade', 'brass', 'plum'][(j + row + k + 5) % 5];
          b.face(ink, u + k * 0.148, y + 0.05, -0.79, 0.132, 0.34 + 0.13 * mix(j * 4 + k));
          b.face('ivory', u + k * 0.148, y + 0.14, -0.78, 0.09, 0.025);
        }
      }
    }
    for (let k = 0; k < 1 + (j + 5) % 3; k++)
      b.box(k % 2 ? color : 'toast', u, 1.085 + k * 0.068, 1.03, 0.45, 0.068, 0.59);
  }
  b.spot(0, 2.8, 8);
}

export function garden(b) {
  b.use(asp);
  b.floor('pavers', 50.5, -6.5, 67, 89, 0.14, 2.9);
  b.floor('pavers', 111, -13.6, 54, 12, 0.14, 2.9);
  b.floor('pavers', 109, -50.5, 5, 12.3, 0.144, 2.5);
  b.floor('porcelain', 56, -13.3, 87, 5, 0.153, 2.2);
  b.floor('porcelain', 52, -5.7, 5, 19, 0.151, 2.2);
  b.floor('porcelain', 52.5, -33, 64.5, 11.6, 0.161, 2.5);
  b.floor('porcelain', 52, -45, 7.1, 13, 0.154, 2.5);
  for (const [items, draw] of [[beds, bed], [seats, bench], [lamps, gardenLights], [directories, mapPanel]])
    for (const item of items) if (item[0] >= 17) draw(b, item);
  chess.forEach((p, i) => chessTable(b, p, i));
  festoon(b, 35, -18, 56);
  festoon(b, 56, -18, 77);
  // Long horizontal fascias, shaded recesses and repeated precast supports
  // echo the low terraces in the contractor's photos. Leave a skylight slot.
  b.use(offset(asp, 52.5, -33));
  for (const s of sides) {
    b.slab('stone', 0, 4.38, s * 3.48, 63.1, 0.43, 4.77);
    b.box('ivory', 0, 4.81, s * 3.48, 63.68, 0.19, 4.99);
    b.floor('light', 0, s * 1.39, 61.2, 0.1, 4.36);
  }
  b.floor('clear', 0, 0, 62.98, 2.4, 4.78);
  for (let j = -15; j <= 15; j++) b.slab('bronze', j * 2, 4.39, 0, 0.12, 0.36, 2.21);
  for (const x of posts) for (const s of sides) {
    b.box('stone', x - 52.5, -1.04, s * 4.6, 0.5, 5.42, 0.5);
    b.face('light', x - 52.5, 0.79, s * 4.6 + 0.26, 0.071, 3.13);
    b.spot(x - 52.5, s * 4.6, 7.8);
  }
  for (const [x, id] of [[-15, 'arcade'], [15, 'chess']]) {
    b.box('green', x, 3.36, 6.04, 6.48, 1.53, 0.27);
    b.sign(id, x, 4.12, 6.19, 6.34, 1.4);
  }
  gardenBays.forEach((x, i) => bookstall(b, x, i));
}
