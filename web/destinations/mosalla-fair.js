import { sides, wings, sections, stands, columns, canopies } from './mosalla-plan.js';

const { PI, cos, sin } = Math;
const jackets = ['indigo', 'berry', 'jade', 'mango', 'plum', 'mint', 'walnut'];

// Each ravaq has an open lower colonnade, tall paired lights set back in
// the upper storey and a row of exposed half-barrels at the roofline.
function gallery(b, x, depth) {
  const y = 8.6;
  b.box('sand', x, 0, -(depth + 11) / 2, 112, 27, depth - 11);
  b.box('alabaster', x, 13.45, -5, 112, 1, 13);
  b.floor('buff', x, -5, 112, 13, 13.45);
  b.wall('tile', [x - 56, 1.53], [x + 56, 1.53], 13.55, 0.83, 27, 0.31);
  b.box('brass', x, 14.37, 1.52, 112, 0.22, 0.27);
  b.box('amber', x, 13.42, 0.82, 112, 0.14, 0.52);
  for (let i = 0; i <= 8; i++) {
    const u = x - 56 + i * 14;
    b.box('alabaster', u, 0, -1, 2.2, 25.7, 2.2);
    b.box('sand', u, y - 0.5, -1, 2.51, 0.54, 2.5);
    b.box('buff', u, 24.48, -1, 2.44, 0.43, 2.45);
    if (i === 8) break;
    const m = u + 7;
    b.arch(m, 0.06, y, 5.9, 3.75, 0.72, 2.14, 'chalk', 13.48);
    b.arch(m, 0.15, 25, 6.46, 6.46, 0.54, 14, 'alabaster', 0, false);
    // Close the outward surface of each barrel, leaving its mouth open.
    const p = (i, z) => [m + 7 * cos(i * PI / 10), 25 + 7 * sin(i * PI / 10), z];
    for (let j = 0; j < 10; j++)
      b.quad('chalk', p(j, 0.15), p(j, -14), p(j + 1, -14), p(j + 1, 0.15));
    for (const dir of sides) {
      const a = m + dir * 3.13;
      b.wall('glass', [a - 2.56, -10.87], [a + 2.56, -10.87], 16.25, 7.72);
      b.arch(a, -10.39, 20.48, 2.59, 3.39, 0.48, 0.47, 'tile', 24.5, true, 6);
      b.box('bronze', a, 16.2, -10.79, 0.17, 7.52, 0.11);
      b.box('alabaster', a, 19.89, -10.73, 5.2, 0.16, 0.1);
    }
    b.wall('shadowed', [m - 4.65, -10.9], [m + 4.65, -10.9], 0, 9.87);
    b.box('bronze', m, 0, -10.81, 0.19, 9.8, 0.1);
    b.box('amber', m, 9.9, -10.59, 9.5, 0.23, 0.33);
    b.wall('glass', [m - 4.7, -depth - 0.06], [m + 4.7, -depth - 0.06], 10.1, 9);
    b.box('alabaster', m, 19.1, -depth, 10.3, 0.56, 0.6);
  }
}

function ravaq(b, dir, x, depth) {
  b.datum(x, -130);
  b.at(x, -130, dir * PI / 2, () => {
    for (const start of sections) gallery(b, start + 186, depth);
    // Cross-axis entrance, open to the street side at ground level.
    for (const f of sides) {
      b.box('sand', f * 16, 0, -2, 4, 25, 10);
      b.box('tile', f * 16, 0, 3.04, 1.4, 25, 0.14);
      b.box('chalk', f * 13.99, 0, -2, 0.22, 25, 10.12);
    }
    b.arch(0, 3.1, 25, 14, 14, 3.86, 11, 'chalk', 0, false, 24);
    b.arch(0, 3.24, 25, 14.5, 14.5, 0.92, 0.16, 'tile', 0, false, 24);
    b.box('alabaster', 0, 12.52, -(depth - 2) / 2, 32, 1.1, depth + 2);
    b.floor('sand', 0, -(depth - 2) / 2, 32, depth + 2, 12.52);
    b.wall('glass', [-14, -3.2], [14, -3.2], 13.6, 11.4);
    for (let i = -7; i <= 7; i++) {
      const dx = i * 1.85, h = Math.sqrt(196 - dx * dx);
      b.box('bronze', dx, 13.6, -2.96, 0.24, h + 11.4, 0.25);
    }
    const p = i => [14 * cos(PI * i / 16), 25 + 14 * sin(PI * i / 16), -3.2];
    for (let i = 0; i < 16; i++)
      b.quad('glass', p(i), p(i + 1), [p(i + 1)[0], 25, -3.2], [p(i)[0], 25, -3.2]);
    for (const y of [16, 20, 24]) b.box('tin', 0, y, -2.88, 28, 0.19, 0.28);
    b.box('indigo', 0, 10.12, 1.8, 28, 3.9, 0.5);
    b.sign(dir > 0 ? 3 : 5, 0, 12, 2.09, 15, 3.57);
    b.box('amber', 0, 10, 1.9, 28, 0.21, 0.32);
    for (const z of [-8, -20, -32, -44]) {
      b.box('brass', 0, 12.1, z, 32, 0.42, 0.64);
      b.floor('pearl', 0, z, 23, 0.44, 12.08);
    }
  });
}

function shabestan(b) {
  b.datum(0, -270);
  for (const dir of sides) {
    b.box('sand', dir * 70, 0, -270, 68, 16.4, 64);
    b.box('chalk', dir * 70, 16.4, -266, 69, 0.81, 73);
    b.floor('alabaster', dir * 70, -234, 68, 9.1, 16.4);
    for (let i = 0; i <= 5; i++) {
      const x = dir * (24 + i * 16);
      b.box('alabaster', x, 0, -231, 2, 16.48, 2);
      if (i === 5) continue;
      const u = x + dir * 8;
      b.arch(u, -230, 7.8, 7, 5.56, 0.9, 2, 'tile', 16.4);
      b.wall('glass', [u - 5.24, -237.92], [u + 5.24, -237.92], 0, 11.4);
      b.box('amber', u, 11.37, -237.84, 10.5, 0.28, 0.3);
      b.wall('tile', [u - 8, -229.94], [u + 8, -229.94], 14.38, 1.3, 4, 0.41);
      b.wall('glass', [u - 5.7, -302.12], [u + 5.7, -302.12], 7.2, 6.7);
    }
    b.box('sand', dir * 21, 0, -301, 30, 18, 2);
    b.box('alabaster', dir * 26, 0, -239, 20, 18, 2);
    b.box('chalk', dir * 19, 0, -224, 6, 18, 28);
    b.wall('tile', [dir * 17, -209.97], [dir * 21, -209.97], 0, 17.73, 1, 5.5);
    for (const f of sides) {
      const x = dir * (19 + f * 2.56);
      b.box('sand', x, 0, -209.72, 0.71, 18.18, 0.93);
    }
  }
  b.arch(0, -210, 7, 16, 13.5, 1.4, 28, 'tile', 0, true, 20);
  b.arch(0, -210.12, 7, 17.47, 14.97, 1.09, 0, 'alabaster', 0, true, 20);
  b.box('indigo', 0, 7.9, -210.8, 30.5, 5.2, 0.48);
  b.sign(1, 0, 10.5, -210.51, 28, 5.07);
  b.box('amber', 0, 7.73, -210.61, 30, 0.18, 0.29);
  b.box('alabaster', 0, 17.75, -270, 72.5, 1.5, 64.5);
  b.floor('chalk', 0, -270, 72, 64, 17.75);
  b.box('alabaster', 0, 8.5, -301, 12, 9.5, 2);
  b.sign(12, 0, 10.7, -299.95, 11, 2.6);
}

export function halls(b) {
  for (const wing of wings) ravaq(b, ...wing);
  shabestan(b);
}

// Face-out books and page blocks give the displays depth at walking height.
// The many smaller spines on the shelving behind them share a painted tile.
function counter(b, width, n) {
  b.box('walnut', 0, 0, 0, width, 1.01, 0.89);
  b.box('sand', 0, 1, 0, width + 0.08, 0.09, 0.98);
  b.wall('shelves', [-width / 2 + 0.1, 0.456], [width / 2 - 0.1, 0.456], 0.32, 0.61, 1.5, 0.45);
  for (let i = 0; i < 10; i++) {
    const x = (i / 10 - 0.45) * width, key = jackets[(i + n) % jackets.length];
    const h = 0.08 + ((i + n) % 4) * 0.046;
    b.box('pages', x, 1.09, 0.17, 0.31, h, 0.38);
    b.box(key, x, 1.09 + h, 0.17, 0.33, 0.018, 0.4);
    if (i % 2) {
      b.box(jackets[(n + i + 2) % jackets.length], x, 1.09, -0.25, 0.34, 0.45, 0.066);
      b.wall('tile', [x - 0.12, -0.209], [x + 0.12, -0.209], 1.14, 0.24, 0.5, 0.5);
      b.box('pages', x, 1.43, -0.206, 0.23, 0.029, 0.015);
    }
  }
}

function stand(b, section, seed) {
  const colour = jackets[section];
  b.box('walnut', 0, 0, -1.5, 7.18, 2.84, 0.39);
  b.wall('shelves', [-3.45, -1.28], [3.45, -1.28], 0.36, 2.41, 1.64);
  b.wall('shelves', [3.45, -1.713], [-3.45, -1.713], 0.36, 2.41, 1.64);
  for (const f of sides) {
    b.box('chalk', f * 3.5, 0, -0.15, 0.17, 3.27, 3.08);
    b.box(colour, f * 3.49, 0, 1.44, 0.2, 3, 0.14);
    b.at(f * 3.6, 0, -f * PI / 2, () => {
      b.wall('shelves', [-1.34, 0], [1.34, 0], 0.36, 1.48);
      b.sign(6 + section, 0, 2.42, 0, 2.86);
    });
  }
  b.box(colour, 0, 2.65, 1.41, 7.17, 1.12, 0.19);
  b.sign(6 + section, 0, 3.21, 1.521, 5.83, 1.1);
  b.box('pearl', 0, 2.58, 1.26, 6.86, 0.09, 0.22);
  b.at(0, 1.16, 0, () => counter(b, 6.74, seed));
}

function ceiling(b) {
  b.datum(0, -270);
  for (const [x, z] of columns) {
    b.lathe('alabaster', x, z, 0, [[1.3, 0], [0.97, 4], [0.92, 14.4], [1.56, 16],
      [2.28, 16.77], [2.28, 17.65]], 12);
    b.lathe('brass', x, z, 13.6, [[1, 0], [1.09, 0.28], [1.07, 0.51]], 12);
    b.lathe('tile', x, z, 14.7, [[1.17, 0], [1.63, 1.25]], 12);
  }
  for (const f of sides) {
    const x = f * 35.89;
    b.wall('tile', [x, -300], [x, -240], 14.33, 1.8, 15, 0.5);
    for (let i = 0; i < 6; i++) {
      const z = -295 + 10 * i;
      b.wall('glass', [x, z - 3.6], [x, z + 3.6], 7.3, 6.1);
      b.wall('pearl', [x - f * 0.04, z - 2.6], [x - f * 0.04, z + 2.6], 7.6, 5.5);
    }
  }
  for (let i = -3; i <= 3; i++) for (let j = 0; j < 6; j++) {
    const x = i * 10, z = -295 + j * 10;
    b.floor('sand', x, z, 9.21, 9.21, 17.55);
    b.floor('pearl', x, z, 8.52, 8.52, 17.52);
    b.lathe('alabaster', x, z, 17.51, [[4.13, 0], [3.2, -0.48], [0, -0.99]], 16, 1, 0.18);
    b.floor('tile', x, z, 2.9, 2.9, 16.53);
    b.floor('amber', x, z, 1.14, 1.14, 16.49);
  }
  for (const z of [-257.5, -280]) {
    for (const f of sides) b.box('bronze', f * 3.05, 5.99, z, 0.045, 11.6, 0.045);
    b.box('berry', 0, 4.45, z, 6.37, 1.58, 0.05);
    b.sign(z < -270 ? 13 : 1, 0, 5.24, z + 0.04, 6.36, 1.57);
    b.at(0, z, PI, () => b.sign(15, 0, 5.24, 0.04, 6.36, 1.57));
  }
}

export function bookFair(b) {
  ceiling(b);
  b.level = null;
  b.floor('inlay', 0, -270, 5.4, 60, 0.19, 3);
  for (const dir of sides) b.floor('faience', dir * 2.54, -270, 0.32, 60, 0.204, 0.68);
  stands.forEach(([dir, x, z], i) => {
    const n = (i + Math.floor(i / 12) * 3) % 6;
    b.at(x, z, dir * PI / 2, () => stand(b, n, i));
  });
}

export function marquees(b) {
  b.level = null;
  canopies.forEach(([dir, x, z], i) => {
    b.at(x, z, dir * PI / 2, () => {
      b.box('sand', 0, 0, -2.5, 12, 3.25, 0.6);
      b.wall('shelves', [-5.98, -2.17], [5.98, -2.17], 0.44, 2.34, 3);
      for (const k of sides) {
        b.box('alabaster', k * 5.9, 0, 0, 0.17, 3.29, 5.46);
        b.quad('chalk', [-6, 3.3, k * 3.15], [6, 3.3, k * 3.15], [6, 4.86, 0], [-6, 4.86, 0]);
        b.at(k * 2.9, 2.24, 0, () => counter(b, 5.64, i + k + 1));
      }
      b.box(jackets[i], 0, 2.64, 2.87, 12, 0.7, 0.26);
      b.sign(6 + i, 0, 3.15, 3.07, 5.78, 1.24);
    });
  });
}
