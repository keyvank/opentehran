import { height } from '../terrain.js';
import { wind, columns } from './golestan-plan.js';
import { sides, turn } from './golestan-craft.js';

const { cos, sin, PI } = Math;

function catcher(b, y) {
  // The head is open on four sides; each trio of slots looks into a
  // dark central flue. The tall shafts have their own tiny diamond bond.
  b.block(0, 10.83, 0, 3.28, y - 10.83, 3.28, 'shaft');
  b.box('dark', 0, y, 0, 2.48, 3.14, 2.48);
  for (const h of [y - 0.18, y + 3.05]) {
    b.slab('cream', 0, h, 0, 3.72, 0.43, 3.72);
    b.box('gold', 0, h + 0.41, 0, 3.82, 0.07, 3.82);
  }
  for (let i = 0; i < 4; i++) b.at(0, 0, i * turn, () => {
    for (const u of [-1.52, -0.5, 0.5]) {
      b.box('stone', u, y + 0.23, 1.52, 0.32, 2.84, 0.32);
      b.face('roses', u, y + 0.26, 1.69, 0.21, 2.76);
      b.box('dark', u + 0.51, y + 2.78, 1.49, 0.7, 0.27, 0.33);
    }
    for (const h of [y - 0.12, y + 3.12])
      b.face('knot', 0, h, 1.88, 3.72, 0.31);
    b.quad('pine', [-2.04, y + 3.64, 2.04], [2.04, y + 3.64, 2.04],
      [1.71, y + 4.12, 1.71], [-1.71, y + 4.12, 1.71]);
  });
  b.slab('roof', 0, y + 3.52, 0, 4.08, 0.12, 4.08);
  b.floor('sea', 0, 0, 3.43, 3.43, y + 4.12);
  b.lathe('sea', 0, 0, y + 4.12, [[0.56, 0], [0.46, 1.87], [0.57, 2.06],
    [0.46, 2.29], [0.14, 2.56]], 8);
  b.ball('gold', 0, y + 6.78, 0, 0.23, 0.28);
}

function spiral(b, x) {
  b.box('shadowStone', x, -0.19, 11, 0.94, 0.73, 0.94);
  b.lathe('stone', x, 11, 0.54, [[0.51, 0], [0.51, 0.19], [0.33, 0.36],
    [0.29, 8.67], [0.43, 8.87], [0.56, 9.17], [0.56, 9.44]], 12);
  // Six helical ribs cut opposite ways on the two halves of the portico.
  const point = (k, j, r) => {
    const t = PI * k / 3 + j * 0.46 * Math.sign(x);
    return [x + cos(t) * r, 0.91 + 8.31 * j / 24, 11 + sin(t) * r];
  };
  for (let k = 0; k < 6; k++) for (let j = 0; j < 24; j++) {
    const a = point(k, j, 0.396), c = point(k, j + 1, 0.396);
    for (const s of sides) b.quad(s > 0 ? 'cream' : 'shadowStone',
      a, point(k + s * 0.5, j, 0.32), point(k + s * 0.5, j + 1, 0.32), c);
  }
  b.box('cream', x, 9.9, 11, 1.15, 0.26, 1.16);
}

function chandelier(b, x) {
  b.rod('gold', [x, 6.06, 0], [x, 9.95, 0], 0.033);
  b.lathe('gold', x, 0, 5.79, [[0.04, 0], [0.36, 0.4], [0.19, 0.79],
    [0.3, 0.91], [0.04, 1.39]], 10);
  for (let i = 0; i < 8; i++) {
    const t = i * PI / 4, u = x + 1.09 * cos(t), v = 1.09 * sin(t);
    b.rod('gold', [x, 6.07, 0], [u, 6.42, v], 0.054, 0.04, 5);
    b.lathe(i % 2 ? 'goldLight' : 'light', u, v, 6.43, [[0.18, 0], [0.14, 0.28], [0, 0.38]], 6);
    b.rod('gold', [u, 6.41, v], [u, 5.99, v], 0.018, 0.012, 4);
    b.lathe('silver', u, v, 5.61, [[0, 0], [0.1, 0.23], [0, 0.41]], 5);
  }
}

function hall(b) {
  // From the garden, +Z is out. Compress the historic level change to
  // one low threshold so the visitor can follow the carpet all the way in.
  b.box('stone', 0, -0.19, 1.9, 16.83, 0.48, 17.04);
  b.floor('ruby', 0, 2.09, 3.16, 16.3, 0.303);
  b.floor('ruby', 0, -0.15, 16.78, 2.81, 0.304);
  b.floor('carpet', 0, -0.15, 4.86, 2.69, 0.312);
  for (const s of sides) {
    b.floor('gold', 1.54 * s, 2.09, 0.036, 16.3, 0.313);
    b.at(s * 8.4, 0, s * turn, () => {
      b.face('facets', 0, 0.22, 0.025, 13.23, 9.77, 2.87);
      b.box('walnut', 0, 0.19, 0.08, 13.23, 0.95, 0.19);
      for (const u of [-4.26, 0, 4.26]) {
        b.arch(u, 1.33, 0.27, 3.2, 4.84, 'bridge', 1.59, 'gold');
        b.face('gold', u, 6.76, 0.17, 3.87, 2.22);
        b.face('roses', u, 6.85, 0.2, 3.68, 2.04);
      }
    });
    for (const y of [6.56, 9.32]) b.box('gold', s * 8.17, y, 0, 0.25, 0.12, 13.41);
    chandelier(b, s * 4.42);
  }
  b.block(0, -0.37, -6.9, 16.8, 10.4, 0.6);
  b.face('facets', 0, 0.22, -6.56, 16.8, 9.78, 2.33);
  for (let j = -4; j <= 4; j++) {
    const x = 1.62 * j;
    b.box('walnut', x, 0.31, -6.43, 1.6, 8.36, 0.18);
    b.face('glasswork', x, 0.59, -6.31, 1.29, 3.12, 1.48);
    b.face('glasswork', x, 4.04, -6.31, 1.52, 4.38, 1.53);
    b.box('gold', x, 3.84, -6.3, 1.62, 0.081, 0.09);
  }
  b.floor('facets', 0, 0, 16.8, 13.31, 9.97, 3.31);
  for (const s of sides) for (const r of [0, 0.49, 1.41]) {
    b.box('gold', (7.94 - r) * s, 9.78, 0, 0.13, 0.24, 12.62 - r * 2);
    b.box('gold', 0, 9.78, (6.24 - r) * s, 16.03 - r * 2, 0.24, 0.13);
  }
  b.floor('roses', 0, 0, 7.61, 7.61, 9.92);
  b.lathe('gold', 0, 0, 9.46, [[0.04, 0], [1.47, 0.31], [1.53, 0.46]], 16);
  // Velvet chairs flanking a small gilt table, off the carpet.
  b.at(-3.9, -3.6, 0, () => {
    b.lathe('gold', 0, 0, 0.21, [[0.38, 0], [0.08, 0.13], [0.09, 0.59], [0.52, 0.69], [0, 0.71]], 10);
    for (const s of sides) b.at(s * 1.06, 0, s * 0.54, () => {
      b.box('ruby', 0, 0.61, 0, 0.68, 0.13, 0.64);
      b.box('ruby', 0, 0.72, -0.28, 0.65, 0.72, 0.1);
      for (const u of sides) {
        b.box('gold', u * 0.32, 0.21, -0.28, 0.045, 1.31, 0.05);
        b.box('gold', u * 0.32, 0.21, 0.26, 0.045, 0.62, 0.05);
      }
    });
  });
}

export function badgir(b) {
  b.at(...wind, turn * 2, () => {
    b.block(6, -0.35, -10.3, 8, 7.6, 6.2);
    for (const s of sides) {
      b.block(s * 13.1, -0.44, 0, 9.4, 11.42, 14.4);
      b.box('stone', s * 13.1, -0.39, 7.24, 9.4, 1.25, 0.26);
      for (const x of [10.78, 15.26]) {
        b.arch(s * x, 1.05, 7.44, 3.31, 4.08, 'birds', 1.61, 'sand', 0.18, true);
        b.arch(s * x, 5.93, 7.44, 3.31, 4.03, 'glasswork', 1.47);
      }
      b.at(s * 15.31, 4.79, 0, () => catcher(b, 17.86));
      b.at(s * 9.28, -4.55, 0, () => catcher(b, 20.25));
      // The centre orsi spans the doorway, leaving 3.6 metres open below.
      b.block(s * 5.1, -0.43, 6.9, 6.6, 10.43, 0.6, 'walnut');
      for (const v of [6.56, 7.24]) {
        for (const x of [2.65, 4.26, 5.87, 7.48])
          b.face('glasswork', s * x, 0.56, v, 1.39, 3.05, 1.41);
        b.face('glasswork', s * 5.1, 4.23, v, 6.37, 5.25, 1.26);
      }
      b.box('gold', s * 1.87, 0.12, 6.9, 0.13, 9.82, 0.82);
    }
    b.slab('walnut', 0, 4, 6.9, 3.6, 6, 0.6);
    for (const v of [6.55, 7.24]) b.face('glasswork', 0, 4.23, v, 3.51, 5.25, 1.26);
    b.box('gold', 0, 3.94, 7.2, 16.8, 0.13, 0.22);
    b.slab('ochre', 0, 10, 0, 16.8, 0.98, 14.4);
    b.slab('roof', 0, 10.98, 0, 36.14, 0.26, 14.98);
    b.slab('stone', 0, 10.11, 9.71, 17.41, 1.33, 5.31);
    b.floor('facets', 0, 9.74, 17.29, 5.19, 10.08, 2.52);
    for (let i = -6; i <= 6; i++) b.face('roses', i * 1.32, 10.26, 12.4, 1.29, 1.01);
    b.slab('roof', 0, 11.44, 9.71, 18.18, 0.23, 6.32);
    for (const x of columns) spiral(b, x);
    b.sign(1, 0, 3.68, 7.39, 3.28);
    hall(b);
  }, height(...wind));
}
