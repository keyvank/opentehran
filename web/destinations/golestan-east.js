import { height } from '../terrain.js';
import { sun } from './golestan-plan.js';
import { sides, turn } from './golestan-craft.js';

// North of Shams the blind garden wall is an outdoor tile gallery. Recess
// the pictures behind both the projecting brick piers and the arch soffits.
function gallery(b, count, step, z, sign = false) {
  const width = count * step, r = step * 0.39;
  for (let i = 0; i < count; i++) {
    const x = step * (i + 0.5 - count / 2);
    b.arch(x, 0.58, z + 0.24, 2 * r, 4.93, ['birds', 'bridge', 'roses'][i % 3], 2.03, 'sand', 0.2);
    b.arch(x, 6.32, z + 0.23, 2 * r, 3.64, ['roses', 'knot', 'birds'][i % 3], 1.85);
    const u = x - step / 2;
    b.box('ochre', u, 0.41, z + 0.14, 0.8, 10.02, 0.31);
    for (let j = 0; j < 5; j++) b.face(j % 2 ? 'roses' : 'knot', u, 0.57 + j * 1.91, z + 0.31, 0.67, 1.84);
    if (sign && i === 4) b.sign(2, u, 1.57, z + 0.38, 2.66);
  }
  b.box('stone', 0, -0.5, z, width, 1.03, 0.64);
  b.box('shadowStone', 0, 5.94, z + 0.1, width, 0.18, 0.5);
  b.box('sand', 0, 10.4, z, width, 0.23, 0.91);
  b.box('roof', 0, 10.63, z - 0.3, width + 0.22, 0.14, 1.7);
}

function balustrade(b, x, y, z, w) {
  for (const h of [0.11, 0.95]) b.box('iron', x, y + h, z, w, 0.083, 0.1);
  const n = Math.round(w / 0.33);
  for (let i = 0; i <= n; i++) {
    const u = x + w * (i / n - 0.5);
    b.face('iron', u, y + 0.16, z, 0.056, 0.8);
    if (i % 2) b.quad('gold', [u, y + 0.3, z + 0.012], [u + 0.13, y + 0.56, z + 0.012],
      [u, y + 0.82, z + 0.012], [u - 0.13, y + 0.56, z + 0.012]);
  }
}

function hipped(b, y, z, r, h) {
  b.slab('roof', 0, y, z, r * 2, 0.18, r * 2);
  for (let i = 0; i < 4; i++) b.at(0, z, turn * i, () => {
    b.quad(i % 2 ? 'iron' : 'roof', [-r, y + 0.18, r], [r, y + 0.18, r],
      [0.24, y + h, 0.24], [-0.24, y + h, 0.24]);
    b.rod('shadowStone', [r, y + 0.16, r], [0.22, y + h, 0.22], 0.056, 0.043, 4);
  });
  b.lathe('gold', 0, z, y + h, [[0.35, 0], [0.1, 0.12], [0.16, 0.26], [0.04, 0.44], [0, 1.03]], 8);
}

function tower(b) {
  // Two superimposed loggias. The walls on the ends stop short of the
  // projecting cornice, leaving the tall red cast-iron shafts in silhouette.
  b.block(0, 14, -0.7, 10.8, 14.8, 11.6);
  b.block(0, 14, 6.3, 10.8, 4.7, 2.4);
  for (const s of sides) {
    b.block(s * 5.04, 18.7, 6.24, 0.72, 10.1, 2.28);
    b.face('roses', s * 3.62, 14.31, 7.57, 2.12, 3.92);
    b.at(s * 5.4, -0.5, -s * turn, () => {
      for (const k of sides) for (const y of [14.5, 19.25, 24.15])
        b.arch(k * 2.74, y, 0.19, 3.54, 3.83, 'glasswork', 1.34);
    });
  }
  b.arch(0, 14.34, 7.71, 4.13, 3.65, 'glasswork', 1.69, 'cream', 0.18, true);
  // The elevation over Naser Khosrow has flush green shutters.
  b.at(0, -6.5, turn * 2, () => {
    for (const y of [14.4, 19.1, 24.1]) for (const x of [-3.5, 0, 3.5])
      b.arch(x, y, 0.19, 2.22, 3.76, 'pine', 0.99);
  });
  for (const y of [18.7, 23.7]) {
    b.slab('stone', 0, y - 0.13, 6.5, 10.84, 0.24, 3);
    b.arch(0, y + 0.21, 5.32, 3.67, 3.99, 'glasswork', 1.38, 'walnut');
    for (const s of sides) {
      b.arch(3.35 * s, y + 0.22, 5.32, 1.51, 3.76, 'dark', 0.73);
      for (const u of [1.76, 3.82]) {
        const x = u * s;
        b.lathe(y < 20 ? 'ruby' : 'ochre', x, 7.39, y + 0.09, [
          [0.21, 0], [0.21, 0.38], [0.108, 0.54], [0.085, 4.23], [0.23, 4.49], [0.23, 4.84],
        ], 7);
        b.box('gold', x, y + 4.48, 7.39, 0.52, 0.18, 0.51);
      }
    }
    balustrade(b, 0, y + 0.09, 7.68, 9.82);
    for (let i = -4; i <= 4; i++) b.face('roses', i * 1.11, y + 4.55, 8.04, 1.1, 0.53);
  }
  b.slab('roof', 0, 28.8, 0.48, 12.24, 0.34, 15.18);
  b.slab('sand', 0, 29.14, 4.15, 6.37, 0.44, 6.37);
  // Open lookout with three arched lights on each side.
  for (let i = 0; i < 4; i++) b.at(0, 4.15, turn * i, () => {
    for (const x of [-2.7, -0.9, 0.9]) {
      b.box('walnut', x, 29.58, 2.7, 0.32, 3.12, 0.32);
      b.arch(x + 0.9, 29.59, 2.86, 1.33, 2.69, null, 0.49, 'walnut', 0.105);
    }
    b.box('walnut', 0, 32.55, 2.7, 5.8, 0.25, 0.4);
    balustrade(b, 0, 29.57, 2.79, 5.4);
  });
  hipped(b, 32.8, 4.15, 3.72, 1.17);
}

function clock(b) {
  b.block(0, 18.38, 0, 3.34, 4.13, 3.34);
  b.slab('ochre', 0, 21.67, 0, 4.62, 0.46, 4.62);
  b.slab('sand', 0, 22.13, 0, 4.93, 0.25, 4.93);
  b.box('walnut', 0, 22.38, 0, 3.65, 3.66, 3.65);
  for (let j = 0; j < 4; j++) b.at(0, 0, j * turn, () => {
    b.face('clock', 0, 22.59, 1.87, 3.24, 3.24);
    b.face('knot', 0, 19.43, 1.7, 2.6, 1.95);
  });
  hipped(b, 26.04, 0, 2.56, 1.02);
}

function doors(b, x, z, h) {
  for (const s of sides) {
    const u = x + s * 0.4;
    b.box('walnut', u, 0.13, z, 0.77, h, 0.06);
    for (const y of [0.42, 0.48 + 0.39 * h]) {
      b.face('cedar', u, y, z + 0.045, 0.58, h * 0.35);
      b.face('walnut', u, y + 0.053, z + 0.057, 0.48, h * 0.35 - 0.108);
    }
    b.ball('gold', x + s * 0.15, 1.37, z + 0.086, 0.062, 0.088, 0.057, 6);
  }
}

function iwan(b) {
  b.block(0, -0.6, 0, 17.6, 4.08, 15.6);
  b.block(0, 3.48, -3, 17.6, 8.52, 9.6);
  b.face('facets', 0, 3.48, 1.82, 17.6, 8.52, 3.2);
  for (const s of sides) {
    b.at(s * 8.76, 4.8, turn * s, () => b.face('facets', 0, 3.48, 0, 6, 8.52, 2.93));
    b.arch(s * 6.4, 3.56, 2.04, 2.56, 4.99, 'glasswork', 1.19, 'walnut');
    const x = s * 3.07;
    b.lathe('stone', x, 7.21, 3.48, [[0.62, 0], [0.61, 0.64], [0.44, 0.88], [0.35, 7.62],
      [0.67, 8.04], [0.67, 8.52]], 12);
    b.box('cream', x, 11.59, 7.21, 1.42, 0.41, 1.34);
    b.disc('gold', x, 7.21, 4.18, 0.58, 0.58, 0.13);
    b.arch(s * 6.54, 0.23, 8.01, 1.74, 2.55, 'glasswork', 0.65);
    doors(b, s * 6.54, 7.91, 2.02);
    b.face('band', s * 3.93, 1.29, 7.86, 2.86, 1.76);
  }
  b.arch(0, 3.56, 2.04, 4.55, 6.29, 'glasswork', 2, 'walnut', 0.21);
  for (let i = -3; i <= 3; i++) b.box('gold', 2.4 * i, 10.03, 1.92, 0.09, 1.97, 0.14);
  b.floor('stone', 0, 4.8, 17.6, 6, 3.5);
  b.floor('facets', 0, 4.85, 17.6, 6.15, 11.96, 3.03);
  for (let i = -5; i <= 5; i++) b.box('walnut', 1.6 * i, 11.82, 4.85, 0.097, 0.15, 6.14);
  for (let j = 0; j < 4; j++) b.box('gold', 0, 11.8, 2 + j * 1.7, 17.6, 0.1, 0.07);
  b.box('sand', 0, 3.19, 7.87, 17.6, 0.29, 0.41);
  b.face('band', 0, 1.29, 7.86, 4.57, 1.76);
  b.sign(0, 0, 0.35, 7.91, 3.23);
}

export function east(b) {
  b.at(1985.25, 2216, turn, () => {
    b.block(0, -0.59, 0, 52, 11.14, 1.1);
    gallery(b, 9, 52 / 9, 0.55, true);
  }, height(1985.25, 2216));

  b.at(...sun, turn, () => {
    b.block(-27.3, -0.6, 0, 17.4, 11.15, 15.6);
    b.at(-27.3, 0, 0, () => gallery(b, 3, 5.8, 7.8));
    b.block(25, -0.6, -0.8, 12.8, 11.1, 13, 'stone');
    for (let i = 0; i < 4; i++) {
      const x = 20.25 + 3.12 * i;
      b.arch(x, 1.01, 5.91, 2.03, 3.33, 'dark', 0.78, 'cream');
      b.arch(x, 5.26, 5.91, 2.03, 4.38, 'glasswork', 1.04, 'cream');
    }
    b.slab('cream', 25, 10.5, -0.8, 13.08, 0.44, 13.43);
    iwan(b);
    for (const s of sides) {
      const x = 13.7 * s;
      b.block(x, -0.6, 0, 9.8, 12.6, 15.6);
      b.face('stone', x, -0.43, 7.82, 9.8, 1.83);
      b.arch(x, 3.68, 8.04, 4.81, 5.02, 'glasswork', 2.27, 'walnut', 0.25);
      for (let j = -2; j <= 2; j++) b.box('walnut', x + j * 0.83, 3.68, 7.95, 0.085, 3.93, 0.09);
      b.face('sunburst', x, 9.27, 7.89, 5.35, 2.64);
      b.arch(x, 0.22, 8.04, 1.85, 2.91, 'glasswork', 0.91, 'sand');
      doors(b, x, 7.94, 2.12);
      for (const k of sides) {
        b.face('bridge', x + k * 1.93, 1.49, 7.87, 1.39, 1.9);
        for (let j = 0; j < 3; j++) b.face(j === 1 ? 'birds' : 'roses',
          x + k * 3.74, 1.51 + j * 3.49, 7.89, 1.77, 3.42);
      }
    }
    b.block(0, 12, 0, 37.2, 2, 15.6);
    b.slab('sand', 0, 13.74, 0, 37.67, 0.32, 16.23);
    for (let i = -10; i <= 10; i++) b.face('knot', i * 1.73, 12.29, 7.85, 1.7, 1.22);
    b.block(0, 14.06, 0, 13, 4.48, 12.8);
    for (const s of sides) {
      b.arch(s * 2.74, 14.42, 6.64, 3.8, 3.36, 'knot', 1.46, 'cream');
      b.face('roses', s * 5.69, 14.51, 6.47, 1.16, 3.62);
      b.at(s * 11.9, 0, 0, () => tower(b));
    }
    b.face('sunburst', 0, 15.24, 6.47, 1.29, 1.81);
    b.box('stone', 0, 18.3, 0, 13.15, 0.34, 13.28);
    balustrade(b, 0, 18.64, 6.41, 13);
    clock(b);
  }, height(...sun));
}
