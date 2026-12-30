import { beam } from '../architecture.js';
import { arts, behzad, mir } from './saadabad-plan.js';
import { both, brass, ink, pearl, roof, wood } from './saadabad-kit.js';

const { PI, sin, cos } = Math;
const lime = 0xfff9eb, rust = 0x9a4933, iron = 0x493e38;

function sash(b, x, z, y, w, h, grille, frame = pearl) {
  b.box(iron, x, y - 0.06, z + 0.018, w + 0.129, h + 0.12, 0.052);
  b.wall(grille ? 'pane' : 'glass', [x - w / 2,z + 0.048], [x + w / 2,z + 0.048], y, h);
  for (const i of [-1,0,1]) b.box(frame, x + i * w / 2, y, z + 0.07, 0.069, h, 0.091);
  for (const i of [0,0.68,1]) b.box(frame, x, y + h * i, z + 0.073,
    w + 0.14, 0.083, i ? 0.108 : 0.24);
}
function rail(b, x, z, w, y, col) {
  b.box(col, x, y + 0.96, z, w, 0.062, 0.071);
  const n = Math.round(w / 0.26);
  for (let i = 0; i <= n; i++) b.box(col, x + w * (i / n - 0.5), y, z, 0.033, 0.97, 0.038);
}
function flag(b, x, z) {
  const y = b.level(x, z) - b.datum;
  b.disc(iron, x, z, y - 0.18, 0.23, 0.23, 0.46, 8);
  b.rod(0xbfc4c1, [x,y,z], [x,y + 6.1,z], 0.063, 0.039);
  b.ball(brass, x, y + 6.11, z, 0.092);
  for (let j = 0; j < 3; j++) for (let i = 0; i < 9; i++) {
    const p = (t, h) => [x + 0.2 * t, y + 6 - h * 0.38 - 0.004 * t * t, z + 0.173 * sin(0.9 * t)];
    b.quad([0x108450,lime,0xc5272b][j], p(i,j), p(i+1,j), p(i+1,j+1), p(i,j+1));
  }
}

function gallery(b) {
  // Return the curtain wall around an actual opening in the marble storey.
  b.floor('porcelain', 0, 0.69, 13.42, 14.56, 0.137, 2.4);
  for (const s of both) {
    b.box(0x302724, s * 2.25, -0.62, 7.61, 0.19, 4.12, 0.87);
    b.box('glass', s * 3.46, -0.52, 8.04, 2.28, 3.94, 0.093);
    b.box(brass, s * 3.46, 2.53, 8.1, 2.24, 0.048, 0.053);
    b.box(brass, s * 2.06, -0.09, 7.74, 0.05, 3.43, 0.35);
    b.turn(6.6 * s, 0, s * PI / 2, () => {
      b.box(0x3e5953, 0, -1.6, 0, 13.63, 5.32, 0.17);
      for (let i = 0; i < 3; i++) {
        const x = (i - 1) * 4.1;
        b.painting(i + (s > 0 ? 3 : 0), x, b.level(x, 0) - b.datum + 0.98, 0.144, 1.22, 1.46);
      }
    });
  }
  b.box(0x394659, 0, -1.57, -6.48, 13.19, 5.55, 0.16);
  for (const i of [-1,0,1]) b.painting(7 + i, 3.74 * i,
    b.level(3.74 * i, -6.5) - b.datum + 0.91, -6.31, 1.33, 1.64);
  b.floor(0xeee1c6, 0, 0.37, 13.58, 14.3, 3.92);
  for (let i = -2; i <= 2; i++) {
    b.box(wood, i * 2.85, 3.73, 0.38, 0.14, 0.19, 14.26);
    for (const s of both) b.floor('light', i * 2.85, 3.46 * s, 0.23, 1.75, 3.71);
  }
  b.turn(0, 0, 0, () => {
    b.datum = null;
    for (const s of both) b.box(wood, 1.19 * s, -0.02, 0, 0.23, 0.61, 0.64);
    b.box(0x773739, 0, 0.57, 0, 3.2, 0.14, 0.93);
  });
}

export function fineArts(b) {
  b.at(arts);
  b.datum = b.level(-1.5, 8);
  // Three storeys. The upper pair step back around a central loggia.
  function volume(x, z, w, d) {
    b.block('marble', x, z, w, d, -3.48, 4.06, 3.2);
    b.box(0x4c4947, x, 4.04, z, w + 0.14, 0.13, d + 0.14);
    b.box(lime, x, 4.17, z, w, 10.77, d);
    b.box(0xc5bca9, x, 14.72, z, w + 0.39, 0.21, d + 0.39);
    b.box(0x85352c, x, 14.93, z, w + 0.74, 0.53, d + 0.74);
    b.box(0x645154, x, 15.46, z, w + 0.79, 0.12, d + 0.79);
  }
  volume(-19.1, 0, 21.8, 16);
  volume(17.6, 0, 24.8, 16);
  volume(0, -14.05, 40.2, 11.9);
  // Bridge the gallery roof above head height.
  b.box(lime, -1.5, 4, 0.7, 13.4, 10.9, 14.6);
  b.box(0x84392d, -1.5, 14.91, 0, 13.42, 0.62, 16.56);
  b.box('marble', -1.5, 4, -7.3, 13.42, 0.61, 1.4);
  for (const s of both) b.box('marble', -1.5 + s * 4.48, -1.23, 7.58, 4.45, 5.23, 0.84);
  const stack = (x, z, lower) => {
    if (lower) sash(b, x, z, 1.23, 1.41, 1.48, true);
    for (let i = 0; i < 2; i++) sash(b, x, z, 4.92 + i * 5.32, 1.42, 2.94, !i);
  };
  for (const s of both) {
    for (let i = 0; i < 6; i++) {
      const x = -1.5 + s * (8.39 + 3.76 * i);
      stack(x, 8, i > 1);
      if (i < 5) b.box(0xe4ddce, x + 1.9 * s, 4.23, 8.02, 0.11, 10.54, 0.21);
    }
    b.turn(30 * s, 0, -s * PI / 2, () => {
      for (let i = -1; i <= 1; i++) stack(i * 4.3, 0, true);
    });
    b.turn(20.1 * s, -14.04, -s * PI / 2, () => {
      for (const x of [-2, 2]) stack(x, 0, true);
    });
    b.turn(25.1 * s, -8, PI, () => {
      for (const x of [-2, 2]) stack(x, 0, true);
    });
  }
  b.turn(0, -20, PI, () => { for (let i = -4; i <= 4; i++) stack(i * 4.1, 0, true); });
  b.turn(-1.5, 0, 0, () => {
    gallery(b);
    b.box(0x604e4a, 0, 3.36, 12.77, 18.51, 0.85, 9.91);
    b.floor(0xd3cbbd, 0, 12.77, 18.51, 9.91, 3.356);
    for (const s of both) {
      b.box('marble', s * 7.5, -1.22, 17.02, 0.7, 4.69, 0.78);
      b.box(brass, s * 7.5, 3.11, 17.02, 0.81, 0.13, 0.83);
      b.box(lime, s * 5.08, 4.21, 12.49, 1.48, 10.48, 9);
      b.box(0xddd5c4, s * 4.34, 4.25, 16.95, 0.16, 10.36, 0.22);
      flag(b, s * 9.5, 19.8);
      for (let j = 0; j < 3; j++) b.floor('light', s * 4.55, 9.34 + 3.4 * j, 1.19, 0.22, 3.344);
    }
    b.box(lime, 0, 4.21, 11.3, 8.92, 10.49, 6.62);
    for (let i = -1; i <= 1; i++) {
      sash(b, i * 2.78, 14.61, 4.3, 1.64, 3.42, true);
      sash(b, i * 2.78, 14.61, 9.55, 1.64, 3.32, false);
    }
    b.box(pearl, 0, 9.14, 15.81, 8.8, 0.37, 2.42);
    rail(b, 0, 16.95, 8.59, 9.5, iron);
    b.box(0x7d352b, 0, 14.65, 12.66, 12.31, 0.94, 9.33);
    b.floor(pearl, 0, 12.66, 12.31, 9.33, 14.64);
    b.box(0xc8bca7, 0, 3.32, 17.61, 18.6, 0.94, 0.37);
    b.box(brass, 0, 3.29, 17.81, 18.62, 0.083, 0.13);
    // Fit the bilingual fascia beneath the loggia.
    b.card('label', 1, 0, 3.32, 17.81, 6.1, 1.04);
    for (const s of both) for (let j = 0; j < 3; j++)
      b.box(brass, 6.2 * s, 3.68 + j * 0.14, 17.81, 5.62, 0.049, 0.039);
  });
}

function verandah(b, small) {
  const z = small ? 7.24 : 9.7, h = small ? 4.09 : 5.53;
  const u = small ? 2.13 : 2.4, w = small ? 5.95 : 7.13;
  for (const x of [-w + 0.42, -u, u, w - 0.42]) {
    b.box(0xad9982, x, -1.45, z, 0.49, 2.05, 0.49);
    b.box(lime, x, 0.44, z, 0.285, h - 0.44, 0.285);
    for (const y of [0.59, h - 0.26]) b.box(pearl, x, y, z, 0.52, 0.18, 0.52);
    if (small) b.box(lime, x, h + 0.17, z, 0.255, 3.94, 0.255);
  }
  b.floor(0xffedce, 0, z - 1.84, w * 2, 4.56, h);
  b.floor('porcelain', 0, z - 1.63, w * 2, 5.2, 0.117, 2.23);
  for (const x of [-3.76, 0, 3.76]) {
    const k = x / 3.76 + 1, v = z - 3.86;
    b.painting((small ? 9 : 6) + k, x, b.level(x,v) - b.datum + 0.94, v, 1.29, 1.68);
    b.rod(ink, [x,h,z - 1.34], [x,h - 0.49,z - 1.34], 0.027);
    b.ball('light', x, h - 0.53, z - 1.34, 0.153, 0.21, 0.153, 8);
  }
}

export function miniatures(b) {
  b.at(behzad);
  b.datum = b.level(0, 9);
  const ochre = 0xcda666;
  b.box(ochre, 0, -1.73, -2.13, 22, 7.35, 15.74);
  b.box(0xb59f85, 0, -1.8, -2.12, 22.14, 2.23, 15.84);
  for (const s of both) {
    b.box(ochre, s * 9, -1.51, 7.86, 4, 7.18, 4.28);
    b.box(0x99897a, s * 9, -1.51, 7.86, 4.12, 2.04, 4.39);
    sash(b, s * 9, 10, 1.09, 2.03, 3.04, true, lime);
    b.turn(s * 11, 0, -s * PI / 2, () => {
      for (const x of [-6.6, -2.2, 2.2, 6.6]) sash(b, x, 0, 1.36, 1.9, 2.81, true);
    });
    b.box(lime, 10.83 * s, 0.29, 10.03, 0.32, 5.28, 0.27);
  }
  b.turn(0, -10, PI, () => { for (let i = -2; i <= 2; i++) sash(b, i * 4.1, 0, 1.44, 1.82, 2.85, true); });
  verandah(b, false);
  // Arched fanlight above the central miniature.
  for (let j = 0; j < 14; j++) {
    const p = k => [1.32 * cos(k * PI / 14), 3.81 + 1.18 * sin(k * PI / 14), 5.84];
    b.quad('glass', [0,3.8,5.84], p(j), p(j+1), [0,3.8,5.84]);
    b.rod(pearl, p(j), p(j+1), 0.064, 0.064, 5);
    if (j % 2 === 0) b.rod(pearl, [0,3.8,5.89], p(j), 0.026, 0.026, 4);
  }
  b.box(lime, 0, 3.72, 5.83, 2.76, 0.12, 0.21);
  b.box(rust, 0, 5.54, 0, 23.33, 0.34, 21.33);
  b.floor(rust, 0, 0, 23.33, 21.33, 5.54);
  roof(b, 0, 0, 23.64, 21.64, 6.02, 2.67, 0x396958, 0x285846);
  b.floor('walk', 0, 16.7, 5.02, 21.9, 0.085, 3.1);
  b.floor('walk', 0, 11.84, 23.8, 3.71, 0.099, 3.1);
}

function lozenge(b, x, y, z, r) {
  for (const [k,d,v] of [[iron,r,z],[0x2a6673,r * 0.87,z + 0.02],[brass,r * 0.42,z + 0.034]])
    b.quad(k, [x - d,y,v], [x,y - d,v], [x + d,y,v], [x,y + d,v]);
}
export function manuscripts(b) {
  b.at(mir);
  b.datum = b.level(0, 7.4);
  const sand = 0xe7bd87;
  b.box(sand, 0, -1.54, -2.15, 17, 9.97, 10.7);
  b.box(sand, 0, 4.13, 4.35, 12, 4.24, 2.3);
  for (const s of both) {
    b.box(sand, 7.2 * s, -1.21, 5.35, 2.6, 9.59, 4.3);
    for (let i = 0; i < 2; i++) {
      b.box(0x304462, 7.2 * s, 1 + 4.11 * i, 7.54, 0.42, 2.33, 0.069);
      lozenge(b, 7.2 * s, 2.18 + i * 4.11, 7.59, 0.78);
    }
    for (let i = 0; i < 25; i++) b.wall(0xd5a36d,
      [s * 5.9,7.515],[s * 8.5,7.515], 0.39 + 0.31 * i, 0.018);
    b.turn(8.5 * s, 0, -s * PI / 2, () => {
      for (let j = -1; j <= 1; j++) for (let i = 0; i < 2; i++)
        sash(b, 4.3 * j, 0, 1.29 + i * 4, 1.75, 2.25, false);
    });
  }
  b.turn(0, -7.5, PI, () => {
    for (let j = -2; j <= 2; j++) for (let i = 0; i < 2; i++)
      sash(b, 3.15 * j, 0, 1.44 + i * 4, 1.59, 2.15, false);
  });
  verandah(b, true);
  b.box(pearl, 0, 4.1, 0, 17.46, 0.26, 15.65);
  rail(b, 0, 7.39, 11.45, 4.36, iron);
  for (let i = -1; i <= 1; i++) sash(b, i * 3.73, 5.5, 4.47, 1.86, 2.79, true);
  b.box(iron, 0, 4.49, 7.52, 4.24, 1.08, 0.18);
  b.card('label', 3, 0, 4.52, 7.62, 4.16, 1.01);
  b.box(pearl, 0, 8.02, 0, 18.22, 0.42, 16.24);
  b.floor(pearl, 0, 0, 18.22, 16.24, 8.02);
  for (let i = -5; i <= 5; i++) beam(b, 0xcfc1a6,
    [1.56 * i,8.05,7.3], [1.56 * i,8.05,8.61], 0.14, 0.22);
  roof(b, 0, 0, 18.96, 17.28, 8.51, 1.85, 0x8c9391, 0x5e676a);
  b.floor('walk', 0, 14.7, 4.6, 17.03, 0.083, 3.1);
  b.floor('walk', 0, 9, 19.5, 3.5, 0.094, 3.1);
}
