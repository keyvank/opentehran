import { tau } from '../plaza.js';
import { sides, screen } from './mosalla-plan.js';

const { cos, sin, PI } = Math;

function minaret(b, x) {
  b.datum(x, 0);
  b.lathe('sand', x, 0, 0, [[7.4, -0.5], [7.4, 2], [6.8, 2.6], [6.8, 11],
    [6, 12], [5.4, 22], [4.6, 68], [3.7, 111]], 24);
  for (const [y, r] of [[3, 6.85], [11, 6.7], [21, 5.65], [67, 5.15], [110, 4.2]]) {
    b.lathe('alabaster', x, 0, y, [[r, 0], [r + 0.35, 0.4], [r + 0.35, 1], [r - 0.45, 1.4]], 24);
  }
  for (let i = 0; i < 12; i++) {
    const t = i * tau / 12;
    const p = (r, h, a) => [x + r * cos(t + a), h, r * sin(t + a)];
    for (const [y, h, r, a] of [[12, 21, 6.03, 5.5], [22, 66, 5.44, 4.68], [73, 110, 4.56, 3.78]])
      b.quad(i % 2 ? 'buff' : 'shade', p(r, y, -0.068), p(r, y, 0.068),
        p(a, h, 0.068), p(a, h, -0.068));
  }
  // Two very different galleries: a shallow intermediate collar, then
  // the oversailing lantern with luminous green glass and vertical fins.
  for (const [y, r, h] of [[67, 5.85, 4], [110, 7.1, 7.8]]) {
    b.lathe('cement', x, 0, y, [[3.8, -1.5], [r + 0.36, 1], [r, 1.45],
      [r - 0.4, h], [r + 0.22, h + 0.3], [r, h + 0.96], [3, h + 1.1]], 24);
    b.lathe(y > 100 ? 'emerald' : 'glass', x, 0, y, [[r, 1.68], [r - 0.29, h]], 24);
    b.lathe('bronze', x, 0, y, [[r + 0.38, 0.8], [r + 0.38, 1.3]], 24);
    for (let i = 0; i < 24; i++) {
      const t = i * tau / 24;
      b.rod('alabaster', [x + r * cos(t), y + 0.3, r * sin(t)],
        [x + (r + 0.26) * cos(t), y + h + 0.55, (r + 0.26) * sin(t)], 0.3, 0.19, 4);
    }
  }
  b.lathe('basalt', x, 0, 118, [[3.9, 0], [3.1, 3], [3.1, 4.3], [2, 5]], 16);
  b.lathe('amber', x, 0, 123, [[2.24, 0], [1.73, 11], [0, 14]], 12);
  for (let i = 0; i < 6; i++) {
    const t = i * tau / 6;
    const p = (r, y) => [x + r * cos(t), y, r * sin(t)];
    b.rod('bronze', p(2.6, 122), p(2.15, 134), 0.32, 0.18, 5);
    b.rod('brass', p(2.15, 134), p(0, 137), 0.19, 0.08, 4);
  }
  b.rod('brass', [x, 135, 0], [x, 140, 0], 0.3, 0.07);
}

// The iwan is a pair of shells, *not* an arch painted on a flat facade.
// The tips project beyond both ends of the spring line, like visors. Leave
// a growing wedge of sky between the trusses, as in the 1404 court view.
function vault(b) {
  b.datum(0, 32);
  const n = 20;
  for (const dir of sides) {
    b.box('cement', dir * 51.5, 0, 38, 7, 14, 48);
    for (let j = 0; j < 5; j++) {
      const z = 18 + j * 10;
      b.box('alabaster', dir * 51.5, 0, z, 7.08, 14.1, 3.3);
      b.box('tile', dir * 51.5, 3, z, 7.13, 9.5, 1.9);
    }
    // d interpolates from the leading to the trailing edge. The offset
    // moves along an approximate normal, giving the rims visible thickness.
    const p = (i, d, outer, offset = 0) => {
      const t = i * PI / (2 * n), u = cos(t), v = sin(t);
      const h = v / (1 + u) ** 0.46;
      const z = 14 + 48 * d + (63 * d - 17) * v * v;
      return [dir * (48 + 4.1 * outer + offset) * u,
        14 + h * (45 + 13 * outer + offset), z];
    };
    for (let i = 0; i < n; i++) {
      for (const k of [0, 1]) {
        const w = k ? 3 : 2;
        b.quad(k ? 'basalt' : 'shade', p(i, 0, k), p(i, 1, k), p(i + 1, 1, k), p(i + 1, 0, k));
        b.quad(k ? 'alabaster' : 'tin', p(i, 0, k, w), p(i + 1, 0, k, w),
          p(i + 1, 1, k, w), p(i, 1, k, w));
        for (const d of [0, 1]) {
          b.quad(k ? 'alabaster' : 'cement', p(i, d, k), p(i + 1, d, k),
            p(i + 1, d, k, w), p(i, d, k, w));
          b.quad(k ? 'amber' : 'brass', p(i, d, k, -0.1), p(i + 1, d, k, -0.1),
            p(i + 1, d + (d ? 0.006 : -0.006), k, 0.27),
            p(i, d + (d ? 0.006 : -0.006), k, 0.27));
        }
      }
      for (let j = 0; j <= 8; j++) {
        const d = j / 8;
        b.quad('basalt', p(i, d, 0), p(i, d, 0, -0.95),
          p(i + 1, d, 0, -0.95), p(i + 1, d, 0));
        b.quad(j % 4 ? 'cement' : 'amber', p(i, d - 0.004, 0, -0.95),
          p(i, d + 0.004, 0, -0.95), p(i + 1, d + 0.004, 0, -0.95), p(i + 1, d - 0.004, 0, -0.95));
      }
      if (i % 3 === 1) {
        for (const d of [0.026, 0.974])
          b.rod('shade', p(i, d, 0, 1.7), p(i, d, 1, 0.3), 0.86, 0.72, 6);
        b.quad('sand', p(i, 0, 0, -0.05), p(i, 1, 0, -0.05),
          p(i + 0.14, 1, 0, -0.05), p(i + 0.14, 0, 0, -0.05));
      }
    }
  }
}

function portico(b) {
  b.datum(-30, -14);
  b.at(0, -14, PI, () => {
    for (const x of screen) {
      const main = Math.abs(x) === 11, w = main ? 4 : 2, h = main ? 20 : 15;
      b.box('alabaster', x, 0, 0, w, h, w + 2);
      b.box('tile', x, h - 5.4, 0, w + 0.1, 4.6, w + 2.1);
      b.box('brass', x, h - 0.88, 0, w + 0.32, 0.22, w + 2.32);
      if (!main) {
        const u = x - Math.sign(x) * 6;
        b.arch(u, 2, 10.1, 5, 3.2, 0.65, 4, 'sand', 15, true, 8);
        b.wall('tile', [u - 6, 2.08], [u + 6, 2.08], 13.97, 0.85, 6, 0.45);
      }
    }
    b.arch(0, 3.05, 9.3, 9, 7.3, 1.22, 6.1, 'tile', 20, true, 20);
    b.box('sand', 0, 19.8, 0, 27, 0.88, 7.4);
    b.box('amber', 0, 19.74, 3.34, 26.9, 0.13, 0.28);
    b.sign(0, 0, 18.42, 3.17, 15, 2.35);
    b.at(0, 0, PI, () => b.sign(14, 0, 18.42, 3.16, 13, 2.26));
    for (const k of sides) {
      b.box('alabaster', k * 60, 14.9, 0, 96, 0.62, 4.75);
      b.box('amber', k * 60, 14.85, 2.12, 96, 0.14, 0.28);
    }
  });
}

function dome(b) {
  b.datum(0, 124);
  const step = PI / 8, r = 25.5, w = r * Math.tan(step / 2);
  for (let i = 0; i < 16; i++) {
    const t = i * step;
    b.at(-r * sin(t), 124 + r * cos(t), t, () => {
      b.box('alabaster', -w, 0, 0, 2, 21, 2.2);
      b.box('tile', -w, 4, 0, 2.07, 6.5, 2.25);
      b.box('brass', -w, 10.5, 0, 2.2, 0.24, 2.35);
      if (i % 4) {
        b.box('sand', 0, 0, 0, 2 * w - 1.85, 21, 0.4);
        for (const side of sides) {
          b.wall('glass', [-3.96, side * 0.26], [3.96, side * 0.26], 3.35, 13.4);
          for (let j = -2; j <= 2; j++)
            b.box('bronze', j * 1.31, 3.4, side * 0.34, 0.11, 13, 0.13);
          b.box('brass', 0, 3.22, side * 0.42, 8.3, 0.24, 0.16);
        }
      }
      for (const rot of [0, PI]) b.at(0, 0, rot, () => {
        b.arch(0, 1.09, 10.7, 4.09, 5.76, 0.84, rot ? 0 : 2.18, 'tile', 21);
        b.wall('tile', [-w, 1.16], [w, 1.16], 18.24, 2.25, 2.75, 0.65);
        b.box('amber', 0, 20.48, 1.21, 2 * w, 0.18, 0.33);
        if (i % 4 === 0 && !rot) b.sign(4, 0, 19.36, 1.2, 8.4, 1.96);
        if (i === 8 && rot) b.sign(15, 0, 19.36, 1.2, 8.4, 1.96);
      });
    });
  }
  // A scalloped drum between the stone arcade and the turquoise shell.
  b.lathe('sand', 0, 124, 0, [[24, 21], [28, 21], [28, 22.2], [25.9, 22.8], [25, 30]], 32);
  b.lathe('tile', 0, 124, 0, [[25.4, 28.9], [25.45, 31.7], [24.9, 32]], 32);
  for (let i = 0; i < 32; i++) {
    const t = tau * i / 32;
    b.at(-25.5 * sin(t), 124 + 25.5 * cos(t), t, () => {
      b.wall('glass', [-2.18, 0.65], [2.18, 0.65], 22.6, 5.36);
      b.arch(0, 1.52, 23.8, 2.19, 4.2, 0.54, 1.6, 'chalk', 29, true, 6);
      b.box('chalk', -2.52, 22, 0.9, 0.67, 2, 1.28);
    });
  }
  const profile = [[24.8, 31], [24.88, 35], [24.1, 40], [22.4, 45],
    [19.25, 50], [14.5, 54.5], [8, 58.55], [0.65, 62]];
  b.lathe('jade', 0, 124, 0, profile, 48);
  b.lathe('brass', 0, 124, 0, [[1.8, 61.5], [0.56, 63], [0, 65.2]], 16);
  for (let i = 0; i < 24; i++) {
    const t = tau * i / 24;
    const p = ([radius, y], delta) => [(radius + 0.17) * cos(t + delta), y,
      124 + (radius + 0.17) * sin(t + delta)];
    for (let j = 1; j < profile.length; j++) {
      const a = profile[j - 1], d = profile[j], band = i % 2 ? 0.018 : 0.052;
      b.quad(i % 2 ? 'mint' : 'tile', p(a, -band), p(a, band), p(d, band), p(d, -band), 0.44, 1);
    }
  }
}

export function sanctuary(b) {
  for (const dir of sides) minaret(b, dir * 68.5);
  vault(b);
  portico(b);
  dome(b);
}

// A sheltered, walkable interpretation, separate from the skyline mesh.
export function chamber(b) {
  b.datum(0, 124);
  b.lathe('tile', 0, 124, 0, [[24, 21], [22, 24], [21, 26]], 32);
  const p = (i, r, h) => [r * cos(i * PI / 16), h, 124 + r * sin(i * PI / 16)];
  for (let i = 0; i < 32; i++) {
    const a = p(i, 21, 26), d = p(i + 1, 21, 26);
    const k = p(i + 0.5, 13, i % 2 ? 34 : 37);
    const e = p(i, 6, 40), f = p(i + 1, 6, 40);
    b.quad(i % 2 ? 'alabaster' : 'sand', a, d, f, k);
    b.quad(i % 2 ? 'chalk' : 'alabaster', a, k, f, e);
    b.rod(i % 4 ? 'brass' : 'amber', a, e, 0.12, 0.08, 4);
  }
  b.lathe('tile', 0, 124, 0, [[6, 40], [4, 41], [0, 41.3]], 32);
  b.rod('bronze', [0, 41, 124], [0, 12.2, 124], 0.16);
  for (const [r, y, n] of [[6.5, 16, 32], [4, 13.5, 20], [1.75, 11.6, 12]]) {
    b.lathe('brass', 0, 124, y, [[r - 0.36, 0], [r, 0.15], [r, 0.65], [r - 0.3, 0.68]], n);
    b.lathe('amber', 0, 124, y, [[r + 0.04, 0.24], [r + 0.04, 0.44]], n);
    for (let i = 0; i < n; i++) {
      const a = p(i * 32 / n, r, y);
      if (!(i % 4)) b.rod('bronze', a, [0, 25, 124], 0.053, 0.045, 4);
      b.lathe(i % 2 ? 'pearl' : 'amber', a[0], a[2], y, [[0, -1], [0.22, -0.32], [0.12, 0]], 5);
    }
  }
  for (const [i, r] of [2.6, 6.3, 12, 18.5, 22].entries())
    b.ring(i % 2 ? 'inlay' : 'faience', 0, 124, 0.188, r, r, 0.53, 32);
  for (let i = 0; i < 16; i++) {
    b.quad('inlay', p(i * 2, 17.9, 0.182), p(i * 2 + 0.59, 9, 0.182),
      p(i * 2, 3.3, 0.182), p(i * 2 - 0.59, 9, 0.182));
  }
}
