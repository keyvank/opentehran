import { both } from './darabad-kit.js';
import { tau } from '../plaza.js';
const { cos, sin } = Math;

// Elliptical sections through a back and tail. The lower flanks are lighter
// than the dorsal ridge; changes in section keep the silhouette continuous.
function body(b, p, colors, n = 12) {
  const at = ([x, y, z, h, w], i) => [x, y + h * cos(tau * i / n), z + w * sin(tau * i / n)];
  for (let i = 0; i < n; ++i) {
    const key = colors[Math.min(2, Math.floor(6 * Math.min(i + 0.5, n - i - 0.5) / n))];
    for (let j = 1; j < p.length; ++j) {
      const a = p[j - 1], q = p[j];
      b.quad(key, at(a, i), at(q, i), at(q, i + 1), at(a, i + 1));
    }
  }
}

export function dinosaur(b) {
  b.disc('curb', 0, 0, -0.5, 3.32, 3.32, 0.79);
  b.disc('grass', 0, 0, 0.28, 3.08, 3.08, 0.09);
  b.lathe('stoneRose', 0, 0, 0, [[2.48, 0.35], [2.28, 0.49], [2.15, 1.24]], 24);
  b.disc('patina', 0, 0, 1.23, 2.27, 2.27, 0.19, 24);
  b.sign(0, 0.86, 2.32, 2.6, 'کامپتوزوروس', 'CAMPTOSAURUS', '#443329');
  const dark = '#344a35', hide = '#6f7a43', cream = '#bcaf69';
  body(b, [
    [-3.34, 3.88, 0, 0, 0], [-3.27, 3.93, 0, 0.135, 0.18], [-3.02, 3.95, 0, 0.16, 0.195],
    [-2.77, 4.07, 0, 0.264, 0.25], [-2.59, 4.1, 0, 0.22, 0.23],
    [-2.38, 4.11, 0, 0.16, 0.16], [-2.13, 3.98, 0, 0.26, 0.26],
    [-1.72, 3.65, 0, 0.43, 0.33], [-1.31, 3.43, 0, 0.59, 0.45],
    [-0.82, 3.24, 0, 0.77, 0.61], [-0.1, 3.19, 0, 0.83, 0.73],
    [0.52, 3.18, 0, 0.7, 0.58], [1.01, 3.12, -0.08, 0.45, 0.43],
    [1.81, 2.91, -0.18, 0.31, 0.29], [2.98, 2.5, -0.15, 0.18, 0.16],
    [3.83, 2.34, 0.21, 0.087, 0.084], [4.57, 2.39, 0.64, 0, 0],
  ], [dark, hide, cream], 16);
  for (const k of both) {
    b.ball('honey', -2.86, 4.17, 0.225 * k, 0.077, 0.068, 0.05, 8);
    b.ball('slate', -2.88, 4.17, 0.263 * k, 0.029, 0.045, 0.021, 6);
    b.rod('umber', [-3.31, 3.89, 0.12 * k], [-2.84, 3.95, 0.22 * k], 0.016, 0.011, 4);
    b.ball(hide, 0.12, 3, 0.5 * k, 0.55, 0.77, 0.43);
    const knee = [-0.26 + k * 0.22, 2.58, 0.59 * k], heel = [0.32 + k * 0.36, 1.93, 0.62 * k];
    b.rod(hide, [0.23, 3.23, k * 0.5], knee, 0.43, 0.3);
    b.rod(hide, knee, heel, 0.3, 0.16);
    const foot = [k * 0.36, 1.51, 0.64 * k];
    b.rod(hide, heel, foot, 0.17, 0.135);
    for (let j = -1; j <= 1; j++)
      b.rod(dark, foot, [foot[0] - 0.53, 1.43, foot[2] + 0.22 * j], 0.098, 0.015, 6);
    const wrist = [-1.41, 2.51 + k * 0.09, k * 0.48];
    b.rod(hide, [-1.15, 3.55, 0.37 * k], [-0.91, 2.88, 0.5 * k], 0.21, 0.13);
    b.rod(hide, [-0.91, 2.88, 0.5 * k], wrist, 0.13, 0.089);
    for (let j = -1; j <= 1; j++)
      b.rod(dark, wrist, [-1.55, 2.32 + k * 0.09, k * 0.48 + j * 0.07], 0.045, 0.009, 5);
  }
}

export function ibex(b, x, y, z, scale, facing = 1) {
  const p = (a, h, d = 0) => [x + a * scale * facing, y + h * scale, z + d * scale];
  const rod = (key, a, end, r, r1 = r) => b.rod(key, a, end, r * scale, r1 * scale, 6);
  const fur = '#aa7852', cape = '#543e32', horns = '#362e27';
  b.ball(fur, ...p(0, 0.94), 0.69 * scale, 0.36 * scale, 0.278 * scale);
  rod(cape, p(0.35, 0.95), p(0.63, 1.41), 0.27, 0.14);
  rod(fur, p(0.63, 1.45), p(0.9, 1.29), 0.16, 0.095);
  rod(cape, p(0.68, 1.29), p(0.64, 1.03), 0.077, 0.007);
  rod(cape, p(-0.54, 1.06), p(-0.8, 1.25), 0.074, 0.019);
  for (const s of both) {
    b.ball(horns, ...p(0.74, 1.46, 0.118 * s), 0.024 * scale, 0.027 * scale, 0.029 * scale, 5);
    rod(fur, p(0.59, 1.48, s * 0.1), p(0.45, 1.56, s * 0.26), 0.053, 0.016);
    const arc = t => p(0.166 + 0.52 * cos(t), 1.49 + 0.78 * sin(t), s * (0.062 + 0.084 * t));
    for (let i = 0; i < 13; ++i)
      rod(i % 2 ? horns : cape, arc(i * 0.193), arc((i + 1) * 0.193),
        0.091 - i * 0.0058, 0.088 - (i + 1) * 0.0058);
    for (const j of both) {
      const joint = p(j * 0.53 + 0.04 * s, 0.45, s * 0.17);
      const foot = p(j * 0.46 + 0.12 * s, 0.07, s * 0.17);
      rod(fur, p(j * 0.43, 0.94, s * 0.12), joint, 0.15, 0.064);
      rod(cape, joint, foot, 0.066, 0.04);
      rod(horns, foot, p(j * 0.46 + 0.12 * s + 0.066, -0.03, s * 0.17), 0.042, 0.072);
    }
  }
}

export function eagle(b, y, scale = 1) {
  const p = (x, h, z) => [x * scale, y + h * scale, z * scale];
  b.ball('umber', 0, y, 0, 0.29 * scale, 0.29 * scale, 0.76 * scale);
  b.ball('cast', ...p(0, 0.16, 0.65), 0.21 * scale, 0.22 * scale, 0.26 * scale);
  b.rod('honey', p(0, 0.14, 0.82), p(0, 0.09, 1.1), 0.107 * scale, 0.011 * scale);
  b.quad('earth', p(-0.21, 0, -0.44), p(0.21, 0, -0.44), p(0.48, 0.16, -1.32), p(-0.48, 0.16, -1.32));
  for (const k of both) {
    const wing = (i, d) => p(k * (0.1 + 2.3 * i), 0.11 + 0.78 * sin(i * 2.15),
      0.31 + 0.24 * sin(i * tau * 0.75) - d);
    for (let i = 0; i < 14; i++) {
      const t = i / 14, u = t + 1 / 14;
      b.quad('earth', wing(t, 0), wing(u, 0), wing(u, 0.57), wing(t, 0.57));
      const reach = 0.89 + 0.24 * sin(t * 3);
      b.quad(i % 3 ? 'umber' : 'cast', wing(t, 0.54), wing(u, 0.54),
        wing(u + t * 0.24, reach), wing(t + t * 0.27, reach));
    }
  }
}
