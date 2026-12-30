import { beam } from '../architecture.js';
import { tau } from '../plaza.js';

const ink = 0x141619, black = 0x252629, silver = 0xbdc1bc;
const brass = 0xc98d36, wood = 0x8b4425, mahogany = 0x502118, pair = [-1, 1];

function wheel(b, k, x, y, z, radius, depth) {
  const p = i => [x + radius * Math.cos(i * tau / 18), y + radius * Math.sin(i * tau / 18), z + depth];
  b.rod(k, [x, y, z], [x, y, z + depth], radius, radius, 18);
  for (let i = 0; i < 9; i++) b.quad(k, p(2 * i), p(2 * i + 1), p(2 * i + 2), [x, y, z + depth]);
}

function lens(b, x, y, z, r, metal) {
  for (const [k, d, size] of [
    [metal, 0.13, 1.14], [ink, 0.74, 0.9], [metal, 0.16, 1], [black, 0.13, 0.85],
    [0x345368, 0.04, 0.71], [0x0b2433, 0.04, 0.54], [0x0e1219, 0.03, 0.32],
  ]) {
    wheel(b, k, x, y, z, r * size, r * d);
    z += r * d;
  }
  b.ball('light', x - r * 0.24, y + r * 0.35, z, r * 0.1, r * 0.064, 0.003, 5);
}

// Two brass-bound wooden standards joined by a tapered folding bellows.
// The larger working end faces the visitor at the outdoor photo stop.
function plate(b, y, s, dir) {
  const plank = (k, u, v, w, a, h, d) =>
    b.box(k, s * u, y + s * v, dir * s * w, s * a, s * h, s * d);
  for (const side of pair) {
    plank(wood, side * 0.195, 0, 0, 0.062, 0.056, 0.64);
    plank(brass, side * 0.195, 0.056, 0, 0.034, 0.009, 0.64);
    plank(brass, side * 0.253, 0.07, -0.22, 0.019, 0.41, 0.064);
    plank(brass, side * 0.183, 0.061, 0.211, 0.014, 0.31, 0.056);
    plank(wood, side * 0.17, 0.061, 0.21, 0.045, 0.38, 0.043);
    b.rod(brass, [s * side * 0.21, y + 0.05 * s, s * dir * 0.25],
      [s * side * 0.31, y + 0.05 * s, s * dir * 0.25], 0.035 * s);
    b.ball(brass, s * side * 0.26, y + 0.278 * s, -s * dir * 0.22, 0.041 * s, 0.025 * s, 0.026 * s, 6);
  }
  plank(wood, 0, 0.063, -0.23, 0.5, 0.46, 0.088);
  plank(mahogany, 0, 0.088, -0.28, 0.45, 0.41, 0.016);
  plank(wood, 0, 0.129, 0.22, 0.337, 0.31, 0.069);
  plank(black, 0, 0.155, 0.261, 0.276, 0.26, 0.018);
  for (let i = 0; i < 20; i++) {
    const p = (t, u, v) => {
      const r = 0.204 - 0.0035 * t - (t % 2) * 0.015;
      return [u * s * r, y + s * (0.287 + v * r), dir * s * (t * 0.019 - 0.19)];
    };
    for (const side of pair) {
      const k = i % 2 ? 0x74312d : 0x451b21;
      b.quad(k, p(i, side, -1), p(i, side, 1), p(i + 1, side, 1), p(i + 1, side, -1));
      b.quad(k, p(i, -1, side), p(i, 1, side), p(i + 1, 1, side), p(i + 1, -1, side));
    }
  }
  if (dir > 0) lens(b, 0, y + s * 0.287, s * 0.27, 0.092 * s, brass);
  else {
    b.card('finder', 0, y + s * 0.104, s * 0.293, 0.419 * s, 0.376 * s);
    b.rod(brass, [0, y + s * 0.287, -s * 0.27], [0, y + s * 0.287, -s * 0.39], s * 0.091);
    b.ball(0x102e39, 0, y + s * 0.287, -s * 0.39, s * 0.09, s * 0.09, 0.01);
    plank(mahogany, 0, 0.502, -0.36, 0.49, 0.021, 0.18);
  }
}

function twin(b, x, y) {
  b.box(black, x, y, 0, 0.31, 0.46, 0.28);
  b.box(silver, x, y + 0.015, 0.145, 0.281, 0.429, 0.025);
  b.box(ink, x, y + 0.029, 0.166, 0.249, 0.406, 0.018);
  b.box(silver, x, y + 0.46, 0, 0.305, 0.025, 0.276);
  b.box(black, x, y + 0.485, -0.09, 0.235, 0.081, 0.043);
  for (const h of [0.133, 0.332]) lens(b, x, y + h, 0.175, 0.081, silver);
  for (const s of pair) {
    b.rod(silver, [x + 0.15 * s, y + 0.23, 0], [x + 0.22 * s, y + 0.23, 0], 0.054);
    b.ball(ink, x + 0.22 * s, y + 0.23, 0, 0.019, 0.06, 0.06);
    wheel(b, brass, x + s * 0.098, y + 0.227, 0.172, 0.015, 0.012);
  }
}

function cine(b, x, y) {
  b.box(black, x, y, -0.04, 0.37, 0.3, 0.38);
  b.box(ink, x, y + 0.027, 0.151, 0.31, 0.24, 0.027);
  lens(b, x, y + 0.148, 0.167, 0.103, silver);
  for (const s of pair) {
    const u = x + s * 0.148, v = y + 0.385;
    wheel(b, ink, u, v, -0.15, 0.141, 0.191);
    wheel(b, silver, u, v, 0.041, 0.126, 0.016);
    wheel(b, black, u, v, 0.057, 0.04, 0.009);
    for (let i = 0; i < 5; i++)
      wheel(b, ink, u + 0.075 * Math.cos(i * tau / 5), v + 0.075 * Math.sin(i * tau / 5), 0.057, 0.031, 0.004);
  }
  b.box(0x535756, x - 0.227, y + 0.18, -0.055, 0.11, 0.085, 0.29);
}

export function exhibit(b) {
  // Turn the wooden standard so the visitor can see the pleats stretching
  // between the lens board and plate holder as well as the brass barrel.
  plate(b, 1.097, 1.07, 1);
  const c = Math.cos(0.79), s = Math.sin(0.79);
  for (const { pos } of Object.values(b.parts)) for (let i = 0; i < pos.length; i += 3) {
    const x = pos[i], z = pos[i + 2];
    pos[i] = c * x - s * z;
    pos[i + 2] = s * x + c * z;
  }
  // The small red-lined cases share a granite plinth. Leave the backs
  // glazed so the standards, focusing rails and film magazines can be seen.
  b.box('granite', 0, 0.066, 0, 4.64, 0.125, 1);
  b.floor('shadow', 0, 0, 6.4, 2.7, 0.083);
  b.floor('lampPool', 0, 0.57, 6.2, 3.2, 0.09);
  for (let i = -1; i <= 1; i++) {
    const x = i * 1.51;
    b.box(ink, x, 0.19, 0, 0.85, 0.072, 0.68);
    b.box(black, x, 0.261, 0, 0.48, 0.7, 0.37);
    b.box(0x303035, x, 0.94, 0, 1.43, 0.128, 0.971);
    b.box(0x9e1526, x, 1.068, 0, 1.359, 0.029, 0.922);
    b.box(0x6a1021, x, 1.096, -0.445, 1.36, 0.249, 0.023);
    b.box('clear', x, 1.085, 0, 1.38, 0.767, 0.95);
    b.box(ink, x, 1.852, 0, 1.44, 0.068, 0.983);
    b.box(brass, x, 1.858, 0.493, 1.421, 0.012, 0.012);
    for (const s of pair) {
      b.box(0x38575c, x + s * 0.687, 1.068, -0.46, 0.022, 0.8, 0.022);
      b.box(0x87a9a7, x + s * 0.687, 1.068, 0.47, 0.011, 0.798, 0.011);
      b.box('light', x, 1.825, 0.39 * s, 1.28, 0.028, 0.048);
    }
    b.card(['cine', 'plate', 'twin'][i + 1], x, 0.939, 0.493, 0.68, 0.143);
  }
  b.box(brass, 0, 0.39, 0.189, 1.29, 0.35, 0.04);
  b.card('museum', 0, 0.4, 0.218, 1.27, 0.33);
  cine(b, -1.51, 1.097);
  twin(b, 1.51, 1.097);
}

export function fieldCamera(b) {
  b.disc('limestone', 0, 0, 0.09, 0.79, 0.79, 0.11, 24);
  b.ring(brass, 0, 0, 0.206, 0.726, 0.726, 0.023, 32);
  b.floor('shadow', 0, 0, 2.75, 2.75, 0.128);
  b.floor('lampPool', 0, 0, 4, 4, 0.14);
  for (let i = 0; i < 3; i++) {
    const a = i * tau / 3;
    const p = (r, y, t = 0) => [r * Math.sin(a) + t * Math.cos(a), y, -r * Math.cos(a) + t * Math.sin(a)];
    b.rod(black, p(0.61, 0.21), p(0.568, 0.32), 0.027, 0.039);
    beam(b, wood, p(0.568, 0.32), p(0.279, 0.96), 0.072, 0.061);
    for (const side of pair) beam(b, 0xad6935, p(0.44, 0.59, 0.049 * side),
      p(0.09, 1.295, 0.049 * side), 0.052, 0.043);
    b.rod(brass, p(0.412, 0.657, -0.096), p(0.412, 0.657, 0.096), 0.032);
  }
  b.disc(black, 0, 0, 1.26, 0.17, 0.17, 0.055, 12);
  b.disc(brass, 0, 0, 1.315, 0.135, 0.135, 0.042, 12);
  b.box(0x2a2927, 0, 0.672, 0.269, 0.72, 0.18, 0.045);
  b.card('photo', 0, 0.679, 0.296, 0.699, 0.166);
  plate(b, 1.357, 1, -1);
}
