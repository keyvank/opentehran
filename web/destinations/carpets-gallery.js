import { beam } from '../architecture.js';
import { banners, screens } from './carpets-plan.js';

const { sin, cos, PI } = Math;
const yarns = ['wine', 'madder', 'rose', 'ochre', 'gold', 'cream', 'olive', 'jade', 'turquoise', 'blue', 'ink'];

// A slightly uneven bottom hem and alternating pile sheen pick up the wash
// from the track spots. Keep even the curved cloth in one textured draw.
function hanging(b, id, width, base, z) {
  const h = width * 1.5, n = 16;
  const point = (i, t) => [
    width * (i / n - 0.5), base + h * t + (1 - t) * 0.012 * cos(i * 1.48),
    z + (1 - t) * 0.014 * sin(i * 1.85) + 0.017 * sin(t * PI),
  ];
  const value = (i, t) => (0.95 - 0.2 * (1 - t) ** 3 + 0.08 * cos(i * 1.85)) *
    (0.84 + 0.16 * sin(i / n * PI));
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < 3; j++) {
      const t = j / 3, u = (j + 1) / 3;
      b.atlas('textile', id, point(i, t), point(i + 1, t), point(i + 1, u), point(i, u),
        i / n, t, 1 / n, 1 / 3, [value(i, t), value(i + 1, t), value(i + 1, u), value(i, u)]);
    }
    for (let j = 0; j < 5; j++) {
      const a = i + (j + 0.5) / 5, [x, y, d] = point(a, 0), f = width / (n * 15);
      const u = x + 0.013 * sin(i * j), v = y - 0.081 + 0.023 * sin(j * i + a);
      b.quad(j % 3 ? 'cream' : 'pale', [x - f, y, d], [x + f, y, d],
        [u + f * 0.67, v, d + 0.01], [u - f * 0.67, v, d + 0.01]);
    }
  }
  b.rod('brass', [-width / 2 - 0.09, base + h + 0.016, z], [width / 2 + 0.09, base + h + 0.016, z], 0.031);
}

function spots(b, width, y) {
  b.box('coal', 0, y + 0.05, 0.92, width, 0.079, 0.09);
  for (const x of [-width * 0.29, width * 0.29]) {
    b.rod('coal', [x, y + 0.11, 0.98], [x, y - 0.16, 0.83], 0.125);
    b.rod('metalLight', [x, y - 0.16, 0.83], [x, y - 0.19, 0.81], 0.101, 0.02);
  }
}

function display(b, x, z, a, w, id, wall = false) {
  const hero = id === 0;
  const h = hero ? 6.17 : wall ? 5.31 : 5.06;
  const rw = hero ? 3.47 : id === 2 ? 2.71 : id % 2 ? 2.5 : 2.32;
  b.at(x, z, a, true);
  b.box('coal', 0, 0.17, 0, w, h - 0.17, 0.23);
  b.wall('pool', [-w / 2 + 0.061, 0.126], [w / 2 - 0.061, 0.126], 0.37, h - 0.49);
  b.box('stone', 0, 0, 0, w, 0.37, wall ? 0.56 : 1);
  b.box('brass', 0, 0.37, 0, w, 0.044, wall ? 0.57 : 1.01);
  b.box('metalLight', 0, 0.174, wall ? 0.289 : 0.51, w - 0.2, 0.028, 0.015);
  b.floor('shadow', 0, 0.13, w * 1.44, 2.75, 0.132);
  for (const s of [-1, 1]) {
    b.box('pale', s * (w / 2 - 0.042), 0.4, 0.02, 0.079, h - 0.37, 0.27);
    b.box('brass', s * (w / 2 - 0.117), 0.4, 0.131, 0.019, h - 0.49, 0.016);
  }
  const base = (h + 0.46 - rw * 1.5) * 0.5;
  b.box('dark', 0.023, base - 0.041, 0.143, rw + 0.048, rw * 1.5, 0.022);
  hanging(b, id, rw, base, 0.204);
  b.label(id, rw * 0.5 + (w - rw) / 4, 1.43, 0.163, (w - rw) / 2 - 0.18);
  spots(b, w * 0.85, h + 0.15);
  if (!wall) {
    // The backs of the islands double as low, timber-lined rest benches.
    b.box('shade', 0, 0.41, -0.121, w - 0.14, h - 0.51, 0.032);
    for (let j = -5; j <= 5; j++) b.box('walnut', j * w / 12, 0.41, -0.15, 0.044, h - 0.51, 0.05);
    b.box('cedar', 0, 0.42, -0.31, w - 0.17, 0.17, 0.39);
  }
}

function roof(b) {
  b.at();
  b.floor('parquet', 0, -11, 22, 18, 0.108);
  b.floor('coal', 0, -11, 21.76, 17.96, 6.66);
  // Dark square baffles either side of the luminous, gridded light well.
  for (let i = -5; i <= 5; i++) {
    const x = i * 1.95;
    for (let j = 0; j < 9; j++) {
      const z = -3 - j * 1.95;
      const well = Math.abs(i) < 3 && j < 5;
      b.floor(well ? (i + j) % 3 ? 'white' : 'cream' : 'dark', x, z, 1.91, 1.91, 6.635);
      if (!well) for (let k = -2; k <= 2; k++)
        b.floor('coal', x + k * 0.354, z, 0.175, 1.82, 6.626);
    }
    b.box('shade', x + 0.936, 6.47, -11, 0.069, 0.17, 17.8);
  }
  for (let i = 0; i < 10; i++) b.box('shade', 0, 6.47, -2.046 - i * 1.95, 21.65, 0.16, 0.063);
  for (const s of [-1, 1]) {
    b.box('stone', 10.688 * s, -0.13, -10.92, 0.02, 6.81, 17.62);
    b.box('walnut', 10.636 * s, 0.06, -10.92, 0.098, 0.29, 17.62);
    for (let j = 0; j < 11; j++) {
      const z = -18.52 + j * 1.49;
      b.box('shade', s * 10.659, 0.35, z, 0.029, 6.16, 0.024);
      if (s > 0) b.box('shade', j * 1.97 - 9.85, 0.35, -19.647, 0.023, 6.16, 0.026);
    }
    for (const y of [1.86, 3.48, 5.1]) {
      b.box('shade', s * 10.656, y, -10.95, 0.033, 0.018, 17.51);
      if (s > 0) b.box('shade', 0, y, -19.644, 21.27, 0.018, 0.031);
    }
    b.box('shade', 6.37 * s, -0.13, -2.207, 8.67, 6.81, 0.026);
    for (const x of [3.75, 7.79]) {
      b.box('coal', x * s, 6.3, -11, 0.12, 0.13, 17.56);
      for (const z of [-5, -9, -15.85]) b.floor('metalLight', x * s, z, 0.057, 2.7, 6.297);
    }
  }
  b.box('stone', 0, -0.1, -19.68, 21.44, 6.77, 0.034);
  b.box('walnut', 0, 0.06, -19.61, 21.44, 0.29, 0.13);
}

function gardenCase(b) {
  // Orient the long axis east-west with the lower hem towards the visitor.
  b.at(5.8, -16.3, PI / 2, true);
  b.floor('shadow', 0, 0, 6.4, 8.5, 0.136);
  b.box('ink', 0, 0.005, 0, 3.36, 0.32, 4.93);
  b.box('brass', 0, 0.325, 0, 3.32, 0.053, 4.9);
  b.box('coal', 0, 0.378, 0, 3.23, 0.12, 4.8);
  b.atlas('textile', 5, [-1.49, 0.513, 2.235], [1.49, 0.513, 2.235],
    [1.49, 0.513, -2.235], [-1.49, 0.513, -2.235]);
  for (const s of [-1, 1]) {
    for (let i = 0; i < 75; i++) b.floor('cream', -1.48 + i * 0.04, 2.29 * s, 0.021, 0.11, 0.514);
    b.box('metalLight', 1.576 * s, 0.479, 0, 0.026, 0.025, 4.63);
    b.rod('brass', [1.64 * s, 0.784, -2.42], [1.64 * s, 0.784, 2.42], 0.019);
    for (const t of [-1, 1]) b.rod('brass', [1.64 * s, 0.32, t * 2.42],
      [1.64 * s, 0.795, t * 2.42], 0.029);
    b.label(5, 0, 0.328, s * 2.472, 1.34, s < 0);
  }
}

function loom(b) {
  b.at(-8.24, -16, -PI / 2, true);
  b.floor('shadow', 0, 0, 5.2, 3.5, 0.145);
  b.box('dark', 0, -0.04, 0, 3.74, 0.27, 1.2);
  b.box('brass', 0, 0.229, 0, 3.76, 0.043, 1.21);
  for (const s of [-1, 1]) {
    const x = s * 1.458;
    b.box('walnut', x, 0.26, 0, 0.182, 3.53, 0.23);
    b.box('cedar', x, 0.26, 0.118, 0.129, 3.53, 0.032);
    beam(b, 'walnut', [x, 0.29, -0.52], [x, 1.76, 0], 0.146, 0.19);
    for (let i = 0; i < 6; i++) b.box('dark', x, 2.73 + i * 0.098, 0.143, 0.063, 0.06, 0.01);
    b.box('brass', x, 3.59, 0, 0.221, 0.09, 0.244);
    for (const y of [0.49, 3.43]) {
      b.box('dark', s * 1.6, y, 0, 0.23, 0.13, 0.15);
      b.rod('brass', [s * 1.65, y - 0.19, -0.15], [s * 1.65, y + 0.19, 0.15], 0.031);
    }
    b.box('walnut', s * 0.889, 0.012, 1.19, 0.16, 0.49, 0.38);
  }
  b.box('cedar', 0, 0.477, 1.19, 2.58, 0.107, 0.49);
  for (const y of [0.49, 3.43]) b.rod('cedar', [-1.57, y, 0], [1.57, y, 0], 0.112, 0.112, 12);
  // A near and far sheet of warp, separated by the wooden shed rod.
  for (let i = 0; i < 140; i++) {
    const x = 2.52 * (i / 139 - 0.5), z = i % 2 ? 0.11 : -0.11;
    b.quad(i % 2 ? 'cream' : 'pale', [x - 0.004, 1.34, z], [x + 0.004, 1.34, z],
      [x + 0.004, 3.46, z], [x - 0.004, 3.46, z]);
  }
  b.rod('dark', [-1.48, 2.74, 0], [1.48, 2.74, 0], 0.067);
  b.rod('brass', [-1.36, 2.56, 0.152], [1.36, 2.56, 0.152], 0.027);
  b.atlas('textile', 11, [-1.26, 0.45, 0.133], [1.26, 0.45, 0.133],
    [1.26, 1.49, 0.133], [-1.26, 1.49, 0.133], 0, 0, 1, 0.275);
  for (let i = 0; i < 16; i++) {
    const x = (i - 7.5) * 0.159, h = 2.23 + 0.165 * sin(i * 3.6), key = yarns[i % yarns.length];
    b.rod('pale', [x, 2.56, 0.17], [x, h + 0.07, 0.21], 0.006, 0.006, 3);
    b.lathe(key, x, 0.21, h - 0.16, [[0.04, 0], [0.062, 0.16], [0.015, 0.25]], 6);
    b.rod(key, [x, h - 0.16, 0.209], [x + 0.119 * sin(i), 1.48, 0.15], 0.009, 0.006, 3);
  }
  b.box('brass', 0, 3.66, 0, 3.1, 0.086, 0.145);
  b.box('ink', 0, 3.71, 0, 2.61, 0.755, 0.12);
  b.label(16, 0, 4.088, 0.068, 2.56);
  b.label(19, 0, 0.254, 0.618, 0.98);
  // Loom comb and a small knotting knife left on the weaver's seat.
  b.box('dark', 0.64, 0.59, 1.2, 0.43, 0.053, 0.105);
  for (let j = 0; j < 13; j++) b.box('silver', 0.49 + j * 0.025, 0.594, 1.09, 0.013, 0.024, 0.19);
  b.box('dark', -0.55, 0.59, 1.2, 0.21, 0.053, 0.068);
  b.box('silver', -0.39, 0.59, 1.2, 0.13, 0.025, 0.072);
}

function dyes(b) {
  b.at(-6.3, -19.19, 0, true);
  b.box('dark', 0, -0.045, 0, 5.44, 1.05, 0.92);
  b.box('cedar', 0, 1, 0, 5.45, 0.092, 0.94);
  b.box('ink', 0, 1.09, -0.346, 5.42, 3.24, 0.165);
  b.label(18, 1.08, 3.85, -0.243, 2.79);
  b.label(17, 1.08, 0.648, 0.465, 2.01);
  b.label(11, -1.548, 1.423, -0.241, 1.46);
  b.box('pale', -1.55, 1.708, -0.242, 1.57, 2.271, 0.079);
  b.atlas('textile', 11, [-2.26, 1.78, -0.19], [-0.84, 1.78, -0.19],
    [-0.84, 3.91, -0.19], [-2.26, 3.91, -0.19]);
  for (let i = 0; i <= 36; i++) {
    const y = 1.78 + i * 0.059;
    b.wall('pale', [-2.26, -0.18], [-0.84, -0.18], y, 0.004);
    if (i <= 24) b.box('pale', -2.26 + 0.059 * i, 1.78, -0.18, 0.004, 2.13, 0.004);
  }
  b.rod('brass', [-0.49, 3.19, 0.09], [2.59, 3.19, 0.09], 0.047);
  for (const [j, key] of yarns.entries()) {
    const x = -0.332 + j * 0.274, h = 0.98 + 0.13 * sin(j * 5);
    for (const s of [-1, 1]) {
      const point = t => [x + s * 0.085 * sin(t), 3.269 - h * (1 - cos(t)) / 2, 0.13 + 0.036 * sin(t * 3)];
      for (let i = 0; i < 6; i++) b.rod(key, point(i * PI / 6), point((i + 1) * PI / 6), 0.043, 0.051, 5);
    }
    b.box('pale', x, 2.84, 0.17, 0.22, 0.074, 0.16);
    b.lathe('brass', x, 0.25, 1.093, [[0.076, 0], [0.127, 0.136]], 8);
    b.lathe(key, x, 0.25, 1.226, [[0.12, 0], [0.058, 0.046]], 8);
    b.floor(key, x, 0.25, 0.084, 0.084, 1.273);
  }
}

function reception(b) {
  b.at();
  b.label(20, 0, 3.958, -2.23, 3.28, true);
  for (const s of [-1, 1]) {
    b.at(s * 4.47, -3.4, PI, true);
    b.box('dark', 0, 0, 0, 2.88, 1.023, 0.828);
    b.box('stone', 0, 1.023, 0, 2.921, 0.099, 0.88);
    b.label(s < 0 ? 15 : 23, 0, 0.63, 0.424, 2.02);
    for (let i = 0; i < 5; i++) {
      const x = 0.16 + 0.263 * i;
      b.box('pale', x, 1.126, 0.188, 0.231, 0.04 + 0.016 * i, 0.32);
      b.floor(yarns[i * 2], x, 0.19, 0.206, 0.31, 1.17 + 0.016 * i);
    }
    b.box('brass', -0.744, 1.116, 0.08, 0.426, 0.11, 0.275);
    b.box('ink', -0.744, 1.194, 0.08, 0.718, 0.511, 0.086);
    b.label(12, -0.744, 1.443, 0.132, 0.637);
  }
}

export function gallery(b) {
  roof(b);
  for (const screen of screens) display(b, ...screen);
  for (const [x, z, a, id] of [[10.41, -15.68, PI / 2, 6], [5.77, -19.41, 0, 7],
    [10.41, -7, PI / 2, 8], [-10.41, -7, -PI / 2, 9], [0, -19.41, 0, 10]])
    display(b, x, z, a, 4.35, id, true);
  b.at();
  for (const s of [-1, 1]) {
    b.box('ink', 4.15 * s, 5.13, -10.19, 2.55, 0.714, 0.071);
    for (const x of [-0.91, 0.91]) b.box('coal', 4.15 * s + x, 5.84, -10.19, 0.023, 0.845, 0.022);
    b.label(s < 0 ? 21 : 22, s * 4.15, 5.49, -10.146, 2.515);
  }
  gardenCase(b);
  loom(b);
  dyes(b);
  reception(b);

  // Outdoor exhibition posters are details of the same drawings as inside.
  for (const [i, [x, z]] of banners.entries()) {
    b.at(x, z, 0, true);
    b.atlas('textile', [3, 0, 2][i], [-0.75, 1.59, 0.111], [0.75, 1.59, 0.111],
      [0.75, 4.78, 0.111], [-0.75, 4.78, 0.111], 0.15, 0, 0.7);
  }
}
