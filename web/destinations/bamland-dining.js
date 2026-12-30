import { beam } from '../architecture.js';
import { tau } from '../plaza.js';
import { frame, kubaba, tables, sides } from './bamland-plan.js';
import { black, teak, gold, cream, pine, oak, walnut, wine } from './bamland-kit.js';

const { cos, sin } = Math;

// Bamland's badgir-like crowns: slender white cheeks, recessed illuminated
// slots, projecting dark pegs and a flat over-sailing cap.
function tower(b, x, z, y) {
  b.box(cream, x, y, z, 3.02, 4.12, 3.02);
  b.box(cream, x, y + 4.11, z, 3.67, 0.39, 3.67);
  b.box(black, x, y + 4.49, z, 3.72, 0.078, 3.72);
  for (const s of sides) {
    for (let j = -1; j <= 1; j++) {
      const t = j * 0.79;
      b.box(teak, x + t, y + 0.34, z + s * 1.52, 0.62, 3.78, 0.05);
      b.box(teak, x + s * 1.52, y + 0.34, z + t, 0.05, 3.78, 0.62);
      b.box('light', x + t, y + 0.51, z + s * 1.56, 0.29, 2.86, 0.025);
      b.box('light', x + s * 1.56, y + 0.51, z + t, 0.025, 2.86, 0.29);
      for (let k = 1; k < 5; k++) {
        b.box(walnut, x + t, y + k * 0.81, z + s * 1.67, 0.22, 0.12, 0.42);
        b.box(walnut, x + s * 1.67, y + k * 0.81, z + t, 0.42, 0.12, 0.22);
      }
    }
    for (let j = -1.5; j < 2; j++) {
      b.box(cream, x + 0.79 * j, y, z + s * 1.63, 0.21, 4.12, 0.33);
      b.box(cream, x + s * 1.63, y, z + 0.79 * j, 0.33, 4.12, 0.21);
    }
  }
}

function upstairs(b) {
  b.box(cream, 0, 4.43, -0.31, 11.07, 0.5, 9.84);
  b.box(cream, 0, 4.9, -1.89, 10.36, 3.69, 6.34);
  b.box(black, 0, 8.53, -1.28, 10.8, 0.185, 7.89);
  b.box(cream, 0, 8.7, -1.28, 11.07, 0.36, 7.89);
  b.box(walnut, 0, 4.89, 1.32, 9.43, 3.41, 0.21);
  b.box('light', 0, 8.17, 1.6, 9.39, 0.08, 0.068);
  for (let j = -2; j <= 2; j++) {
    const x = j * 1.82;
    b.box(black, x, 7.13, 1.84, 0.035, 1.41, 0.035);
    b.lathe('light', x, 1.84, 6.79, [[0, 0], [0.29, 0.11], [0.29, 0.47], [0, 0.51]], 7);
    b.box(teak, x, 5.52, 2.32, 1.37, 0.14, 0.67);
    b.box(black, x, 4.88, 2.32, 0.17, 0.65, 0.25);
    b.box(black, x + 0.91, 4.91, 2.63, 0.079, 3.62, 0.085);
  }
  b.wall('clear', [-4.6, 2.64], [4.6, 2.64], 4.91, 3.62);
  b.box(black, 0, 6.03, 4.32, 10.34, 0.09, 0.098);
  b.wall('clear', [-5.14, 4.32], [5.14, 4.32], 4.94, 1.09);
  for (let i = -3; i <= 3; i++) b.box(black, 1.71 * i, 4.9, 4.32, 0.071, 1.17, 0.07);
  for (const s of sides) b.box(cream, 5.05 * s, 4.89, 2.6, 0.74, 3.77, 2.87);
  tower(b, 3.06, -2.98, 9.06);
}

function pavilion(b, west, w) {
  const trim = west ? pine : walnut, front = west ? 4 : 5, width = 2 * w;
  b.box(trim, 0, 4.16, 0, width + 0.46, 0.33, 11.02);
  b.floor(west ? cream : black, 0, 0, width + 0.46, 11.02, 4.155);
  b.box(cream, 0, 4.42, 0, width + 0.59, 0.29, 11.28);
  b.box(walnut, 0, 0, -4.95, width, 4.22, 0.29);
  b.wall('bond', [-w, -5.106], [w, -5.106], 0, 4.15, width / 2.9, 2.1);
  b.sign('dining', 0, 2.46, -5.129, 3.45, 0.8, -1);
  for (const s of sides) {
    const x = s * w;
    b.wall('clear', [x, -5], [x, front], 0, 4.16);
    for (let i = 0; i <= 4; i++) {
      const z = -5 + i * (front + 5) / 4;
      const thick = i === 0 || i === 4 ? 0.4 : 0.105;
      b.box(black, x, 0, z, thick, 4.23, thick);
    }
    b.box(black, x, 0, (front - 5) / 2, 0.22, 0.46, front + 5);
    b.box('light', x, 3.8, (front - 5) / 2, 0.13, 0.056, front + 5);
    if (!west) {
      b.wall('clear', [1.95 * s, front], [x, front], 0, 4.16);
      for (const a of [1.93, 4.73]) b.box(gold, s * a, 0, 5, 0.115, 3.97, 0.15);
      b.box(walnut, 4.74 * s, 0, 5, 5.52, 0.43, 0.23);
      b.box(walnut, 4.74 * s, 3.49, 5, 5.52, 0.16, 0.23);
    }
  }
  if (west) {
    upstairs(b);
    for (const s of sides) {
      for (const z of [4, 8, 12]) b.box(black, w * s, 0, z, 0.24, 3.84, 0.24);
      b.box(black, w * s, 3.81, 8, 0.32, 0.21, 8.33);
      b.box('light', w * s, 3.79, 8, 0.18, 0.03, 8.24);
    }
    for (const z of [8, 12]) b.box(black, 0, 3.81, z, width, 0.21, 0.22);
    for (let j = 0; j < 9; j++)
      b.box(teak, 0, 3.94, 5.6 + j * 0.25, width, 0.12, 0.12);
  } else {
    b.box(teak, 0, 4.69, -1.28, width - 0.32, 0.63, 8.62);
    tower(b, -4.95, -2.37, 5.32);
  }
  const z = west ? 12 : 5.4;
  b.box(trim, 0, 3.61, z, 4.29, 1.13, 0.32);
  b.sign(west ? 'kubaba' : 'cheraghan', 0, 4.18, z + 0.175, 4.2, 1.04);
  if (west) b.sign('kubaba', 0, 4.18, z - 0.175, 4.2, 1.04, -1);
}

function service(b, west) {
  const w = west ? 8.43 : 11.37;
  b.box(west ? 0xb47c4c : wine, 0, 0, -2.99, w, 1.05, 0.88);
  b.box(black, 0, 1.04, -2.99, w + 0.16, 0.095, 0.96);
  b.box('light', 0, 1, -2.534, w, 0.042, 0.036);
  b.sign(west ? 'grill' : 'rice', 0, 2.52, -4.77, 3.93, 0.94);
  for (const s of sides) {
    for (let i = 0; i < 13; i++) b.box(gold, s * (0.32 + i * (w - 1) / 26), 0.12,
      -2.541, 0.043, 0.8, 0.047);
    for (const y of [1.56, 2.49, 3.42]) {
      b.box(teak, s * 3.25, y, -4.44, 2.18, 0.086, 0.58);
      b.box('light', s * 3.25, y, -4.14, 2.1, 0.025, 0.038);
      if (y > 3) continue;
      for (let j = 0; j < 6; j++) b.lathe([pine, gold, cream][j % 3],
        s * (2.47 + j * 0.3), -4.38, y + 0.093,
        [[0.106, 0], [0.106, 0.24 + j % 3 * 0.07], [0.05, 0.46], [0.05, 0.56]], 6);
    }
    b.box(0x483232, s * 3.4, 1.15, -3, 0.41, 0.38, 0.24);
  }
}

function placeSetting(b, x, z, west) {
  b.lathe(cream, x, z, 0.84, [[0, 0.018], [0.14, 0.018], [0.19, 0.055]], 10, 0.84);
  b.bead(west ? 0x915132 : 0xffcc3e, x, 0.9, z, 0.127, 0.057, 0.076);
  b.bead(0xd73724, x + 0.075, 0.931, z + 0.058, 0.036, 0.033, 0.036, 4);
  b.box(gold, x - 0.231, 0.837, z, 0.026, 0.012, 0.26);
  b.box(west ? pine : wine, x + 0.31, 0.837, z, 0.129, 0.018, 0.25);
  b.lathe(0x60b2ab, x - 0.36, z, 0.837, [[0.04, 0], [0.054, 0.154]], 6);
}

function table(b, x, z, west) {
  b.fixed(x, z, () => {
    b.box(walnut, x, 0, z, 0.18, 0.72, 0.18);
    b.box(black, x, 0, z, 0.71, 0.063, 0.58);
    b.box(west ? oak : teak, x, 0.735, z, 1.63, 0.1, 0.99);
    b.box(west ? pine : wine, x, 0.838, z, 0.32, 0.015, 0.965);
    for (const s of sides) {
      const u = z + s * 0.77;
      b.box(west ? teak : wine, x, 0.44, u, 0.52, 0.1, 0.47);
      for (const j of sides) {
        b.box(walnut, x + 0.213 * j, 0, u - 0.166 * s, 0.055, 0.46, 0.062);
        b.box(walnut, x + 0.213 * j, 0, u + 0.215 * s, 0.055, 0.98, 0.062);
      }
      b.box(west ? black : wine, x, 0.728, u + s * 0.212, 0.523, 0.27, 0.085);
      b.box(west ? teak : gold, x, 1, u + s * 0.212, 0.53, 0.056, 0.094);
      placeSetting(b, x, z + s * 0.285, west);
    }
    b.lathe(pine, x + 0.58, z, 0.84, [[0.081, 0], [0.089, 0.18], [0.04, 0.295]], 7);
    for (const s of [-1, 0, 1]) {
      const tip = [x + 0.58 + s * 0.079, 1.34 - s * s * 0.08, z - 0.057 * s];
      b.rod(0x50652e, [x + 0.58, 1.115, z], tip, 0.009, 0.009, 3);
      b.bead(west ? 0xf18a32 : 0xf34f5f, ...tip, 0.058, 0.056, 0.047, 4);
    }
    b.lathe(gold, x - 0.57, z, 0.84, [[0.069, 0], [0.078, 0.133]], 7);
    b.bead('light', x - 0.57, 0.997, z, 0.046, 0.092, 0.043, 4);
    b.halo(x - 0.57, 1.02, z, true);
  });
}

function lanterns(b) {
  // Wire ribs spring from the capitals on both sides of the central aisle.
  for (const z of [-1.34, 1.92, 5.93]) {
    const p = (t, v) => [5.31 * cos(t * tau / 32), 2.52 + 1.51 * sin(t * tau / 32), z + v];
    for (const s of sides) b.box(black, s * 5.31, 2.39, z, 0.18, 1.52, 0.62);
    for (let i = 0; i < 16; i++) {
      for (const s of sides) beam(b, black, p(i, s * 0.26), p(i + 1, s * 0.26), 0.068);
      beam(b, black, p(i, -0.26), p(i + 1, 0.26), 0.022);
    }
    for (const x of [-3.04, 0, 3.04]) {
      if (!x && z > 5) continue;
      const y = x ? 2.36 : 2.83;
      b.box(black, x, y + 0.48, z, 0.03, 0.64, 0.03);
      b.lathe('light', x, z, y, [[0, 0], [0.22, 0.036], [0.22, 0.58], [0, 0.62]], 9);
      for (const h of [0.04, 0.31, 0.568])
        b.lathe(teak, x, z, y + h, [[0.226, 0], [0.226, 0.02]], 9);
      b.halo(x, y + 0.3, z);
    }
  }
  for (const s of sides) {
    const x = s * 4.98;
    b.pot(s * 4.63, 6);
    b.fixed(x, 10, () => {
      b.box(walnut, x, 0, 10, 0.71, 0.51, 3.52);
      b.box(0x496535, x, 0.51, 10, 0.69, 0.33, 3.49);
      for (let k = 0; k < 12; k++) b.bead(k % 3 ? 0xe73b36 : cream, x + 0.13 * sin(k),
        0.93, 8.46 + k * 0.28, 0.122, 0.125, 0.129, 4);
    });
  }
  for (const z of [8, 10, 12]) {
    const p = i => [-5.36 + i * 0.536, 3.83 - 0.69 * sin(i * Math.PI / 20), z];
    for (let i = 0; i < 20; i++) {
      beam(b, black, p(i), p(i + 1), 0.018);
      if (i % 2) {
        const [x, y] = p(i);
        b.bead('light', x, y - 0.09, z, 0.066, 0.108, 0.066, 4);
        b.halo(x, y - 0.09, z);
      }
    }
  }
}

function chandelier(b, x, z, y) {
  b.rod(gold, [x, y, z], [x, 4.16, z], 0.049);
  b.lathe('light', x, z, y, [[0, -0.36], [0.21, 0], [0.09, 0.49], [0, 0.58]], 8);
  for (let i = 0; i < 8; i++) {
    const t = i * tau / 8;
    const p = (r, h) => [x + r * cos(t), y + h, z + r * sin(t)];
    for (const [a, h, u, v] of [[0, 0.1, 0.43, -0.12], [0.43, -0.12, 0.67, 0.19]]) {
      beam(b, gold, p(a, h), p(u, v), 0.044);
    }
    b.bead('light', ...p(0.67, 0.28), 0.059, 0.169, 0.059, 4);
    b.bead(cream, ...p(0.44, -0.227), 0.052, 0.134, 0.052, 4);
    if (i % 2) b.halo(...p(0.67, 0.28));
  }
}

function runner(b) {
  // The axis between the two leaves of the door stays completely open.
  // Split the central lozenges at short intervals to follow the paving.
  for (let i = 0; i < 7; i++) {
    const z = i * 1.04 - 1.76;
    b.floor(wine, 0, z, 2.19, 1.04, 0.016);
    for (const x of [-0.9, 0, 0.9]) {
      const diamond = (r, h, key) =>
        b.quad(key, [x - r, h, z], [x, h, z + r], [x + r, h, z], [x, h, z - r]);
      diamond(x ? 0.125 : 0.44, 0.026, oak);
      if (!x) {
        diamond(0.35, 0.033, pine);
        b.floor(gold, x, z, 0.319, 0.319, 0.039);
      }
    }
    for (const s of sides) b.floor(oak, s * 0.691, z, 0.053, 1.04, 0.025);
  }
}

// A colourful suspended-umbrella installation over the cross-passage.
function parasols(b) {
  b.at(frame(-16152, -4836, 0.506), true);
  const fabric = [0xeb5331, 0xfeb94f, pine, 0x4583a7, wine, 0xffdba8];
  for (let i = 0; i < 3; i++) {
    const z = -1.96 + 2.29 * i;
    beam(b, black, [0, 3.72, z], [5.64, 3.72, z], 0.03);
    for (const x of [1.5, 4.07]) {
      const h = 3.57 + 0.12 * sin(x + i);
      b.rod(black, [x, 2.59, z], [x, 3.75, z], 0.019, 0.019, 5);
      for (let j = 0; j < 12; j++) {
        const p = k => [x + cos(k * tau / 12), h - 0.41, z + sin(k * tau / 12)];
        b.quad(fabric[(i + j) % 6], [x, h, z], p(j), p(j + 1), [x, h, z]);
      }
    }
  }
}

export function restaurants(b, d) {
  for (const [room, rows, offset] of tables) {
    const west = room === kubaba, w = west ? 5.4 : 7.5;
    b.at(room);
    b.paving(0, west ? 3.37 : 0.9, 2 * w + 3.3, west ? 20.5 : 14.6);
    b.at(room, true);
    pavilion(b, west, w);
    d.at(room, true);
    service(d, west);
    if (west) lanterns(d);
    else {
      chandelier(d, 0, 0.5, 3.01);
      for (const s of sides) {
        d.pot(s * 5.97, 5.92);
        for (const z of rows) chandelier(d, s * offset, z, 2.77);
        for (let j = -4; j <= 4; j++) d.box(teak, 7.27 * s, 0, j, 0.096, 4.14, 0.11);
      }
    }
    d.at(room);
    if (!west) runner(d);
    for (const z of rows) for (const s of sides) {
      table(d, s * offset, z, west);
      d.floor('shadow', s * offset, z, 3.22, 3.54, 0.029);
      d.floor('lampPool', s * offset, z, 5.8, 5.1, 0.039);
    }
    d.floor('lampPool', 0, -2.4, 7.9, 5.2, 0.042);
  }
  parasols(d);
}
