import { timber, cedar, brass, ink, jade, ivory, cream } from './lavasan-craft.js';

const { sin, cos, PI } = Math, sides = [-1, 1];
const plaster = 0xffe6ce, rose = 0xb88272, brick = 0xad503d;

// The lane falls just over four metres across this one frontage. Step each
// segment of the garden wall separately; the gate and the villa stay plumb.
function gate(b) {
  for (const s of sides) {
    for (let i = 0; i < 6; i++) {
      const x = s * (3.4 + i * 1.57), y = b.h(x, 5.9);
      b.box(plaster, x, y - 0.39, 5.9, 1.57, 2.31, 0.42);
      b.box(rose, x, y + 1.92, 5.9, 1.61, 0.095, 0.55);
      // Irregular courses climb and fall in front of the cream render.
      for (let k = 0; k < 4; k++) {
        const u = x - 0.775 + k * 0.39, h = y + 1.1 + 0.48 * cos((i * 4 + k) * 0.49);
        const p = (dx, v) => [u + dx, v, 6.123];
        b.quad(k % 2 ? rose : 0x9a6558, p(0, y - 0.31), p(0.38, y - 0.31),
          p(0.38, y + 0.35), p(0.033, y + 0.5));
        b.quad(k % 3 ? 0xb3735f : 0xd6957d, p(0.036, y + 0.52), p(0.38, y + 0.37),
          p(0.38, h + 0.09 * s), p(0, h));
        b.box(ink, u + 0.19, y + 1.98, 5.92, 0.035, 0.61, 0.035);
      }
      b.box(ink, x, y + 2.38, 5.92, 1.58, 0.05, 0.05);
    }
    b.box(rose, s * 2.24, -0.75, 5.9, 0.77, 3.65, 1.1);
    b.box(plaster, s * 2.24, 2.76, 5.9, 0.89, 0.18, 1.26);
    b.box(brass, s * 2.24, 2.04, 6.48, 0.21, 0.46, 0.12);
    b.box('light', s * 2.24, 2.08, 6.55, 0.19, 0.36, 0.058);
    b.floor('_lampPool', s * 2.24, 6.48, 5, 5, 0.14);
  }
  const arch = (i, r, z) => [r * cos(PI * i / 24), 2.9 + r * sin(PI * i / 24), z];
  for (let i = 0; i < 24; i++) {
    for (const z of [5.26, 6.54]) b.quad(plaster,
      arch(i, 1.85, z), arch(i + 1, 1.85, z), arch(i + 1, 2.62, z), arch(i, 2.62, z));
    for (const r of [1.85, 2.62]) b.quad(rose,
      arch(i, r, 5.26), arch(i + 1, r, 5.26), arch(i + 1, r, 6.54), arch(i, r, 6.54));
    b.span(cream, arch(i, 2.48, 6.56), arch(i + 1, 2.48, 6.56), 0.081);
  }
  b.label(6, 4.12, b.h(4.12, 5.9) + 1.62, 6.26, 2.34);
}

export function villa(b) {
  b.floor('_pavers', 0, 9.08, 31.7, 4.8, 0.077, 3.1);
  b.floor('_grass', 0, 3.3, 24.5, 6.7, 0.045, 4);
  b.floor('_porcelain', 0, 3.6, 3.68, 7.24, 0.085, 2.6);
  gate(b);
  b.box(plaster, 0, -2.51, -8.48, 19.8, 10.02, 16.96);
  b.box(rose, 0, -2.51, 0, 19.79, 2.69, 0.08);
  b.box(timber, 0, -0.46, 0.08, 2.32, 3.62, 0.15);
  for (let j = -5; j <= 5; j++) b.box(cedar, j * 0.195, -0.39, 0.16, 0.173, 3.44, 0.021);
  for (const s of sides) b.box(brass, 0.18 * s, 0.95, 0.18, 0.05, 0.77, 0.075);
  for (const [x, y, w] of [[-5.62, 2.24, 5.84], [-5.62, 4.7, 5.84], [0, 4.7, 3.14]]) {
    b.box(ink, x, y, 0.036, w, 1.98, 0.18);
    for (let k = 0; k < 4; k++)
      b.box('pane', x + (k - 1.5) * w / 4, y + 0.09, 0.14, w / 4 - 0.085, 1.79, 0.046);
    b.box(rose, x, y - 0.12, 0.12, w + 0.46, 0.16, 0.39);
  }
  // Rounded glass stair bay like the white Galandovak villas.
  for (let j = 0; j < 12; j++) {
    const bay = (i, y) => [6 + 2.34 * cos(i * PI / 12), y, -0.2 + 2.34 * sin(i * PI / 12)];
    for (const [h, d, m] of [[-2.51, 1.41, rose], [-1.1, 2.13, 'pane'], [1.03, 1.01, plaster],
      [2.04, 1.86, 'pane'], [3.9, 0.98, plaster], [4.88, 2.11, 'pane'], [6.99, 0.53, plaster]])
      b.quad(m, bay(j, h), bay(j + 1, h), bay(j + 1, h + d), bay(j, h + d));
    for (const h of [-1.1, 2.04, 4.88]) {
      b.rod(ink, bay(j, h), bay(j, h + 2.11), 0.042, 0.042, 4);
      b.span(ink, bay(j, h), bay(j + 1, h), 0.084);
    }
  }
  b.disc(cream, 6, -0.2, 7.51, 2.62, 2.62, 0.19);
  b.lathe(brick, 6, -0.2, 7.7, [[2.66, 0], [0, 1.15]], 16);
  // Terracotta hip roof, ribs and a timber balcony overlooking the arch.
  for (const s of sides) {
    const z = -8.48 + 8.98 * s;
    b.quad(brick, [-10.39, 7.52, z], [10.39, 7.52, z], [4, 9.82, -8.48], [-4, 9.82, -8.48]);
    b.quad(0x913e35, [s * 10.39, 7.52, 0.5], [s * 10.39, 7.52, -17.46],
      [s * 4, 9.82, -8.48], [s * 4, 9.82, -8.48]);
    for (let j = -20; j <= 20; j++) b.span(0xbe6242, [j * 0.51, 7.53, z], [j * 0.2, 9.83, -8.48], 0.052);
    for (const z of [-3.6, -8.4, -13.2]) for (const h of [2.1, 4.9]) {
      b.box(ink, 9.91 * s, h, z, 0.13, 1.86, 2.53);
      b.box('pane', 9.98 * s, h + 0.09, z, 0.031, 1.68, 2.32);
    }
  }
  b.floor(timber, 0, -8.48, 20.78, 17.96, 7.5);
  b.box(timber, -3.32, 4.16, 0.92, 11.46, 0.27, 1.84);
  b.floor(cedar, -3.32, 0.92, 11.46, 1.84, 4.15);
  b.box(ink, -3.32, 5.24, 1.77, 11.37, 0.083, 0.095);
  for (let j = 0; j <= 31; j++) b.box(ink, -8.93 + j * 0.36, 4.4, 1.77, 0.041, 0.92, 0.042);
  for (const x of [-7, -3.6, 1]) {
    b.box(rose, x, 4.42, 1.51, 1.72, 0.26, 0.42);
    for (const s of [-1, 0, 1]) b.bouquet(x + 0.47 * s, 4.68, 1.51, 0.82);
  }
}

function lounge(b) {
  // Dots, furniture and the fiddle-leaf fig follow the branch photographs.
  const shades = [0xe7b34d, 0x7eaa9b, 0xd47852, 0xd6ac91, 0xa595aa, 0x87a5ae];
  for (let j = 0; j < 3; j++) for (let k = 0; k < 7; k++) {
    if (k === 3 && j > 0) continue;
    const y = 0.09 + j * 1.28, z = 0.92 + 1.43 * k;
    b.rod(shades[(3 * k + j * 5 + (k % 3)) % shades.length], [10.87, y, z], [10.86, y, z], 0.47, 0, 20);
  }
  b.label(7, 10.78, 1.96, 5.24, 2.38, PI / 2);
  const sy = b.h(10.3, 5.8) + 0.12;
  b.box(0xdac6af, 10.33, sy - 0.19, 5.85, 1.04, 0.58, 3.04);
  for (const s of sides) {
    b.box(plaster, 10.64, sy + 0.38, 5.85 + s * 0.69, 0.31, 0.52, 1.34);
    b.box(cream, 10.23, sy + 0.39, 5.85 + s * 0.69, 0.82, 0.084, 1.34);
    b.box(plaster, 10.27, sy + 0.32, 5.85 + s * 1.51, 1.06, 0.37, 0.19);
    b.box(timber, 8.7, sy - 0.23, 5.85 + s * 0.77, 0.64, 0.72, 0.068);
  }
  b.box(0xe4c197, 8.7, sy + 0.49, 5.85, 0.95, 0.09, 1.89);
  b.bouquet(8.7, sy + 0.58, 5.85, 0.49);
  for (const [x, z] of [[9.56, 1.94], [9.56, 9.05], [0.85, 1.99]]) {
    const y = b.h(x, z) + 0.14;
    b.disc(brass, x, z, y - 0.09, 0.23, 0.23, 0.093, 8);
    b.rod(brass, [x, y, z], [x, y + 0.74, z], 0.046);
    b.disc(0xf3d9b6, x, z, y + 0.74, 0.42, 0.42, 0.06, 14);
    b.tea(x, y + 0.8, z);
    for (const s of sides) chair(b, x, z + s * 0.73, s);
  }
  const y = b.h(6, 3.17) + 0.12;
  b.disc(0xe1b793, 6, 3.17, y - 0.16, 1.46, 0.27, 0.83, 12);
  b.disc(ivory, 6, 3.17, y + 0.67, 1.92, 0.55, 0.077, 20);
  for (const s of sides) for (const x of [4.99, 6.13]) {
    chair(b, x, 3.17 + s * 0.76, s);
    b.tea(x, y + 0.75, 3.17 + s * 0.19);
  }
  b.rod(timber, [7, y + 0.72, 3.17], [7, y + 2.54, 3.17], 0.058, 0.033);
  for (let j = 0; j < 33; j++) {
    const a = j * 2.4, h = y + 0.96 + j * 0.05, r = 0.62 - 0.14 * cos(j);
    const p = (u, v, dh) => [7 + u * cos(a) - v * sin(a), h + dh, 3.17 + u * sin(a) + v * cos(a)];
    b.quad(j % 3 ? 0x328346 : 0x5d9c35, p(0, 0, 0), p(r * 0.58, 0.22, 0.32),
      p(r, 0, 0.28 + 0.23 * sin(j)), p(r * 0.58, -0.19, 0.29));
  }
}

function chair(b, x, z, s) {
  const y = b.h(x, z) + 0.13;
  const color = x > 8 ? 0xc07d58 : ivory;
  for (const i of sides) for (const k of sides) {
    b.rod(brass, [x + 0.19 * i, y - 0.08, z + k * 0.2], [x + 0.16 * i, y + 0.44, z + k * 0.15], 0.018, 0.018, 4);
  }
  b.disc(color, x, z, y + 0.406, 0.233, 0.235, 0.047, 10);
  b.box(brass, x, y + 0.43, z + s * 0.189, 0.091, 0.38, 0.032);
  b.pod(color, x, y + 0.786, z + s * 0.217, 0.217, 0.187, 0.042, 10);
}

function counter(b) {
  const y = b.h(4, 8.55) + 1.1;
  for (const [key, r, h, d] of [[0xd2a95b, 0.754, y - 1.24, 1.24], [ivory, 0.81, y, 0.104]]) {
    b.box(key, 3.47, h, 8.55, 6.52, d, 2 * r);
    for (let i = 0; i < 12; i++) {
      const p = (j, dy) => [6.73 + r * sin(PI * j / 12), h + dy, 8.55 - r * cos(PI * j / 12)];
      b.quad(key, p(i, 0), p(i + 1, 0), p(i + 1, d), p(i, d));
      b.quad(key, p(i, d), p(i + 1, d), [6.73, h + d, 8.55], [6.73, h + d, 8.55]);
    }
  }
  for (let i = 1; i < 7; i++) b.box(brass, i + 0.21, y - 0.93, 7.79, 0.018, 0.91, 0.018);
  b.wall('porcelain', [0, 10.38], [7.6, 10.38], y - 0.9, 4.41, 5, 2.95);
  b.label(9, 3.76, 2.54, 10.24, 3.6, PI);
  for (const h of [y + 1.03, y + 1.68]) {
    b.box(cedar, 3.75, h, 10.16, 5.76, 0.073, 0.42);
    for (let j = 0; j < 17; j++) {
      const x = 1.23 + j * 0.31;
      b.box([ink, cream, brick, 0x598079][j % 4], x, h + 0.073, 10.1, 0.211, 0.32, 0.18);
      b.box(brass, x, h + 0.17, 10, 0.12, 0.087, 0.026);
    }
  }
  const top = y + 0.104;
  b.box(ink, 3.37, top, 8.46, 1.64, 0.58, 0.75);
  b.box(ivory, 3.37, top + 0.075, 8.064, 1.49, 0.44, 0.065);
  b.box(brass, 3.37, top + 0.34, 8.025, 0.57, 0.098, 0.019);
  for (let j = 0; j < 6; j++) b.disc(ivory, 2.74 + j * 0.238, 8.44, top + 0.58, 0.076, 0.076, 0.121, 8);
  for (const x of [4.7, 5.31]) {
    b.box(0xbabcc2, x, top, 8.29, 0.34, 0.42, 0.33);
    b.lathe(0x5d3525, x, 8.31, top + 0.42, [[0.08, 0], [0.189, 0.1], [0.19, 0.37], [0, 0.37]], 10);
    b.disc(ink, x, 8.31, top + 0.792, 0.204, 0.204, 0.037, 10);
    b.box(ink, x, top + 0.23, 8.091, 0.11, 0.12, 0.08);
  }
  for (const x of [0.78, 6.74]) {
    b.disc(jade, x, 8.29, top, 0.15, 0.15, 0.28, 8);
    b.bouquet(x, top + 0.28, 8.29, 0.64);
  }
  for (let i = 0; i < 6; i++) {
    const z = 8.1 + (i % 2) * 0.39;
    b.disc(cream, 1.47 + 0.32 * (i >> 1), z, top, 0.142, 0.142, 0.034, 9);
    b.pod(0xb26832, 1.47 + 0.32 * (i >> 1), top + 0.083, z, 0.12, 0.081, 0.088);
  }
}

function boulevard(b) {
  // Rebuild just the west wing, spanning the same two short arms as the
  // packet outline. Plinths at the back carry the downhill grade.
  b.box(plaster, 18.7, 3.97, 3, 37, 11.05, 6.17);
  b.box(plaster, 8.45, 3.97, 9.42, 16.76, 11.05, 6.75);
  b.box(plaster, 4.6, -2.61, 14.56, 9.24, 17.63, 7.96);
  b.box(cream, 14, -1.79, 9.36, 5.97, 5.81, 6.79);
  b.box(0xe7d5b9, 24.09, -0.91, 3.04, 26.11, 4.9, 6.02);
  b.box(ink, 18.58, 4.06, -0.38, 37.27, 0.245, 0.87);
  for (let k = 0; k < 11; k++) {
    const x = k * 3.32 + 2.05;
    b.box(0xcab5a3, x - 1.64, 4.27, -0.174, 0.21, 10.33, 0.27);
    for (let i = 0; i < 3; i++) {
      const h = 4.88 + i * 3.24;
      b.box(ink, x, h, -0.165, 2.68, 2.55, 0.172);
      b.box((i + k) % 4 ? 0x426373 : 'pane', x, h + 0.07, -0.27, 2.51, 2.41, 0.045);
      b.box(brass, x, h + 0.07, -0.31, 0.066, 2.41, 0.045);
      b.box(cream, x, h - 0.097, -0.317, 2.98, 0.116, 0.51);
    }
  }
  for (const z of [2, 6, 10, 14]) for (const h of [4.99, 8.28, 11.56]) {
    b.box(ink, 0, h, z, 0.58, 2.41, 2.87);
    b.box('pane', -0.31, h + 0.06, z, 0.046, 2.29, 2.72);
    b.box(cream, -0.39, h - 0.06, z, 0.31, 0.15, 3.1);
  }
  for (let j = 0; j < 11; j++) {
    const x = 12.35 + j * 2.31;
    b.box(ink, x, 0.04, -0.047, 2.11, 3.52, 0.21);
    b.box(0x365364, x, 0.19, -0.16, 1.92, 3.21, 0.048);
    b.box('light', x, 3.36, -0.204, 1.9, 0.061, 0.041);
    b.box(brass, x, 0.47, -0.211, 0.067, 2.86, 0.045);
  }
  b.label(8, 18.65, 4.36, -0.85, 6.07, PI);
  b.label(11, 28.6, 3.88, -0.89, 3.8, PI);
  b.label(7, 5.39, 3.51, -0.88, 4.5, PI);
  b.label(7, -0.27, 3.08, 5.22, 3.61, PI / 2);
}

export function cafe(b) {
  boulevard(b);
  b.floor('_porcelain', 5.38, 4.54, 11.62, 12.21, 0.117, 3.4);
  b.floor('_pavers', -3.42, 5.5, 5.94, 13.95, 0.098, 3.2);
  b.floor(ivory, 5.53, 5.27, 11.03, 10.68, 3.96);
  b.box(ivory, 10.99, -1.36, 5.29, 0.2, 5.37, 10.58);
  b.box(plaster, 5.46, -1.36, 10.55, 11.1, 5.37, 0.22);
  for (const [a, d] of [[[0, 0], [1.3, 0]], [[4.05, 0], [11, 0]],
    [[0, 0], [0, 3.82]], [[0, 6.3], [0, 10.55]]]) {
    b.wall('clear', a, d, -1.4, 5.38);
    b.span(ink, [a[0], 2.66, a[1]], [d[0], 2.66, d[1]], 0.064);
    for (const [x, z] of [a, d]) b.box(ink, x, -1.41, z, 0.13, 5.41, 0.13);
  }
  for (const [x, z] of [[6.4, 0], [8.71, 0], [0, 1.91], [0, 8.51]]) b.box(ink, x, -1.4, z, 0.062, 5.41, 0.062);
  for (const [x, z, a] of [[3, 2, -0.21], [7.95, 2.03, 0.4], [4, 5.22, 0.5], [8, 6.4, -0.34], [4.7, 8.5, 0]]) {
    const p = (u, y) => [x + u * cos(a), y, z + u * sin(a)];
    for (const s of sides) b.rod(ink, p(s, 3.93), p(s, 3.09), 0.012, 0.012, 4);
    b.span(ivory, p(-1.72, 3.09), p(1.72, 3.09), 0.152, 0.117);
    b.span('goldLight', p(-1.7, 3.007), p(1.7, 3.007), 0.146, 0.052);
    b.floor('_lampPool', x, z, 4.8, 4.8, 0.143);
  }
  lounge(b);
  counter(b);
}
