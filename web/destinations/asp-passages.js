import { tau } from '../plaza.js';
import { height } from '../terrain.js';
import { asp, offset, slabs } from './yousef-plan.js';
import { gates, halls, stalls } from './asp-plan.js';
import { mix, sides } from './asp-kit.js';

const pi = Math.PI;
const accents = ['red', 'blue', 'green'];

// An inset dial with raised indices on the street end of A's canopy.
function clock(b) {
  const at = (i, r, d) => [2.91 + Math.sin(i * tau / 60) * r, 3.58 + Math.cos(i * tau / 60) * r, 4.2 + d];
  for (let j = 0; j < 30; j++) {
    const i = j * 2;
    b.quad('brass', at(i, 0.79, 0), at(i + 2, 0.79, 0), at(i + 2, 0.79, -0.17), at(i, 0.79, -0.17));
    b.quad('brass', at(i, 0.79, 0), at(i + 2, 0.79, 0), at(i + 2, 0.71, 0), at(i, 0.71, 0));
    b.quad('light', at(i, 0.71, 0), at(i + 2, 0.71, 0), at(i + 2, 0, 0), at(i, 0, 0));
  }
  for (let i = 0; i < 60; i += 5) b.rod('walnut', at(i, 0.55, 0.02), at(i, 0.67, 0.02), 0.027, 0.027, 4);
  b.rod('iron', at(51, 0, 0.05), at(51, 0.38, 0.05), 0.055, 0.03, 5);
  b.rod('red', at(9, 0, 0.07), at(9, 0.59, 0.07), 0.036, 0.02, 5);
}

function entrance(b, i) {
  const h = [3.52, 4.05, 3.71][i], accent = accents[i];
  b.use(gates[i]);
  b.floor('porcelain', 0, 2.9, 6.72, 6, 0.17, 1.8);
  b.floor('shadow', 0, 2.2, 9.5, 6.2, 0.194);
  for (const s of sides) {
    b.box(accent, s * 3.2, -0.8, 3.6, 0.54, h + 0.8, 0.65);
    for (let k = -1; k <= 1; k++)
      b.face(k ? 'brass' : 'light', s * 3.2 + k * 0.14, 0.53, 3.94, 0.055, h - 0.63);
    b.slab('walnut', s * 3.2, h - 0.13, 1.9, 0.55, 0.23, 4.3);
    b.floor('light', s * 3.2, 1.55, 0.074, 3.24, h - 0.15);
    b.spot(s * 2.6, 3, 7);
  }
  if (!i) {
    b.slab('stone', 0, h, 2, 7.7, 0.26, 4.18);
    b.box('ivory', 0, h + 0.26, 2, 8, 0.12, 4.26);
    for (let k = -7; k <= 7; k++) b.slab('cedar', 0, h - 0.08, 2 + 0.24 * k, 5.94, 0.08, 0.095);
    clock(b);
  } else if (i === 1) {
    // A pleated brass roof, with one lantern in each fold.
    for (let j = 0; j < 10; j++) {
      const p = (n, z, dy) => [-3.9 + n * 0.78, h + n % 2 * 0.56 + dy, z];
      b.quad(j % 2 ? 'brass' : 'bronze', p(j, -0.1, 0), p(j + 1, -0.1, 0), p(j + 1, 4.4, 0), p(j, 4.4, 0));
      b.quad('light', p(j, 4.4, 0), p(j + 1, 4.4, 0), p(j + 1, 4.4, 0.075), p(j, 4.4, 0.075));
      if (j % 2) {
        const x = p(j, 0, 0)[0];
        b.cyl('iron', x, h - 0.51, 2.1, 0.027, 1.1, 5);
        b.lathe('light', x, 2.1, h - 0.92, [[0.08, 0], [0.23, 0.22], [0.15, 0.61], [0, 0.65]], 8);
        b.cyl('bronze', x, h - 0.97, 2.1, 0.1, 0.075);
      }
    }
  } else {
    b.floor('clear', 0, 2.1, 7.7, 4.4, h + 0.24);
    for (let k = -8; k <= 8; k++)
      b.slab(k % 2 ? 'green' : 'cedar', k * 0.46, h + 0.015, 2, 0.16, 0.2, 4.65);
    b.box('stone', 0, h + 0.24, 3.65, 7.61, 0.34, 0.76);
    for (let j = -11; j <= 11; j++) {
      const x = j * 0.32;
      b.lathe(j % 3 ? 'leaf' : 'tip', x, 3.7, h + 0.54,
        [[0.3, 0], [0.36, 0.17], [0, 0.25 + 0.45 * mix(j)]], 5);
      b.rod('pine', [x, h + 0.66, 4.07], [x + 0.12, h + 0.2 - mix(j) * 0.39, 4.13], 0.095, 0.02, 4);
    }
  }
  const w = i ? 5.47 : 4.73, x = i ? 0 : -0.52;
  b.box(accent, x, h - 0.91, 4.03, w + 0.17, 1.13, 0.21);
  b.sign('gate' + i, x, h - 0.34, 4.148, w, 1.04);
  b.face('light', x, h - 0.88, 4.15, w, 0.036);
}

function privateDoor(b, i) {
  const f = offset(slabs[i], 0, 12.12);
  b.use(f);
  for (const s of sides) {
    const x = s * 0.91;
    b.box('walnut', x, -0.36, 0, 1.81, 3.42, 0.22);
    b.face('panel', x, 0.52, 0.116, 1.46, 2.38);
    for (let j = 0; j < 6; j++) b.face('bronze', x - 0.63 + j * 0.25, 0.52, 0.13, 0.035, 2.38);
    b.box('brass', s * 0.15, 1, 0.16, 0.052, 0.74, 0.14);
  }
  b.box('stone', 0, 3.06, 0, 4.04, 0.18, 0.47);
  b.sign('private', 0, 2.39, 0.16, 2.18);
}

// Behind A's glazing: working-scale solids, rhythmic fins and floating
// crowns on a small stepped podium model, flanked by architectural prints.
function exhibit(b, id) {
  if (id === 'model') {
    b.box('sand', 0, 1.09, 0.63, 4.87, 0.12, 1);
    for (let k = -1; k <= 1; k++) {
      const x = k * 1.48, z = k ? 0.44 : 0.84;
      b.box('panel', x, 1.21, z, 0.89, 1.49, 0.46);
      for (let i = -4; i <= 4; i++) b.box('ivory', x + 0.106 * i, 1.21, z + 0.235, 0.044, 1.49, 0.052);
      b.box('stone', x, 2.7, z, 1, 0.052, 0.54);
      b.box('stone', x, 2.752, z, 0.64, 0.12, 0.25);
    }
  } else {
    const art = id === 'vanak' ? 'sky' : id === 'origin' ? 'slabs' : 'bloom';
    for (const s of sides) {
      b.box('brass', s * 1.23, 1.15, 0.16, 1.87, 1.87, 0.09);
      b.sign(s < 0 ? art : (id === 'print' ? 'sky' : 'map'), s * 1.23, 2.08, 0.22, 1.77, 1.77);
    }
  }
  b.face('clear', 0, 1.09, 1.24, 5.27, 2.03);
  for (const x of [-2.64, 0, 2.64]) b.box('brass', x, 1.09, 1.23, 0.044, 2.04, 0.062);
}

function pantry(b, id) {
  if (id === 'tea') {
    // Fluted copper samovar with a tap, two handles and a teapot on top.
    b.lathe('brass', 0, 0.69, 1.09, [[0.32, 0], [0.19, 0.23], [0.41, 0.4],
      [0.39, 0.89], [0.24, 1.04], [0.33, 1.1], [0, 1.14]], 16, 1, 0.1);
    b.lathe('ivory', 0, 0.69, 2.21, [[0.15, 0], [0.25, 0.17], [0.2, 0.32], [0, 0.38]], 10);
    b.rod('ivory', [-0.16, 2.37, 0.69], [-0.41, 2.58, 0.69], 0.082, 0.046);
    b.rod('bronze', [0, 1.54, 1.02], [0, 1.54, 1.25], 0.045);
    for (const s of sides) {
      b.box('walnut', s * 0.46, 1.77, 0.69, 0.31, 0.092, 0.11);
      for (let j = 0; j < 4; j++) {
        const x = s * (0.9 + 0.44 * j);
        b.cyl('ivory', x, 1.09, 0.93, 0.18, 0.035);
        b.lathe('bronze', x, 0.93, 1.125, [[0.1, 0], [0.08, 0.09], [0.13, 0.24], [0, 0.24]], 7);
        b.cyl('brass', x, 1.33, 0.93, 0.126, 0.026);
      }
    }
  } else {
    const spice = id === 'spices';
    const pigments = spice ? ['red', 'gold', 'coral', 'leaf', 'toast', 'plum'] :
      id === 'nuts' ? ['toast', 'bronze', 'tip', 'walnut', 'brass', 'stone'] :
      ['gold', 'coral', 'red', 'rose', 'plum', 'toast'];
    for (let j = 0; j < 6; j++) {
      const x = j * 0.84 - 2.1;
      b.lathe('brass', x, 0.72, 1.09, [[0.23, 0], [0.39, 0.22], [0.38, 0.28]], 8);
      b.lathe(pigments[j], x, 0.72, 1.36, [[0.36, 0], [0, (spice ? 0.55 : 0.19) + mix(j) * 0.12]], 8);
      if (!b.compact && !spice) for (let k = 0; k < 8; k++)
        b.cyl(pigments[(j + k % 2) % 6], x + 0.21 * Math.sin(k * 2.4), 1.44,
          0.72 + 0.21 * Math.cos(k * 2.4), 0.054, 0.07, 4);
      b.face('ivory', x, 1.14, 1.125, 0.2, 0.12);
    }
  }
  for (const y of [1.71, 2.31]) {
    b.box('cedar', 0, y, 0.23, 5.3, 0.065, 0.31);
    for (let j = -6; j <= 6; j++) {
      const x = j * 0.38;
      b.box(['red', 'green', 'blue', 'toast'][(j + 6) % 4], x, y + 0.065, 0.24, 0.25, 0.38, 0.21);
      b.face('stone', x, y + 0.18, 0.351, 0.17, 0.125);
    }
  }
}

function pottery(b, id) {
  const flowers = id === 'flowers';
  for (let i = -3; i <= 3; i++) {
    const x = i * 0.73, ink = ['jade', 'blue', 'red', 'turquoise'][Math.abs(i)];
    if (id === 'bowls') {
      for (let j = 0; j <= (i + 3) % 3; j++) {
        const y = 1.09 + j * 0.116;
        b.lathe(j % 2 ? ink : 'ivory', x, 0.74, y, [[0.17, 0], [0.32, 0.205], [0.28, 0.2], [0.1, 0.076]], 10);
        b.ring('brass', x, 0.74, y + 0.21, 0.32, 0.32, 0.04, 10);
      }
    } else {
      const h = flowers ? 0.59 : 0.59 + mix(i) * 0.58;
      b.lathe(ink, x, 0.7, 1.09, [[0.18, 0], [0.28, h * 0.43], [0.12, h * 0.78],
        [0.14, h], [0.1, h], [0.09, h * 0.85]], 8);
      b.cyl('brass', x, 1.09 + h * 0.42, 0.7, 0.286, 0.038, 8);
      if (flowers) for (let j = 0; j < 5; j++) {
        const u = x + 0.21 * Math.cos(j * 2.4), v = 0.7 + 0.21 * Math.sin(j * 2.4);
        const y = 2.09 + 0.51 * mix(j + i);
        b.rod('leaf', [x, 1.6, 0.7], [u, y, v], 0.014, 0.012, 3);
        b.lathe(['red', 'rose', 'ivory', 'gold'][(i + 3) % 4], u, v, y,
          [[0.038, -0.08], [0.14, 0.12], [0, 0.09]], 5);
      }
    }
  }
  for (const x of [-1.6, 0, 1.6]) b.sign('bloom', x, 2.28, 0.142, 1.16, 1.16);
}

function stall(b, i, f, [side, z, id]) {
  b.use(offset(f, side * 3.35, z, side * pi / 2));
  b.box('walnut', 0, -0.58, 0, 5.6, 3.88, 0.24);
  for (const s of sides) b.box('brass', s * 2.68, -0.32, 0.25, 0.12, 3.55, 0.5);
  b.box(accents[i], 0, -0.46, 0.72, 5.5, 1.47, 1.12);
  for (let k = -10; k <= 10; k++) b.face('bronze', k * 0.26, 0.04, 1.29, 0.045, 0.95);
  b.box('ivory', 0, 1.01, 0.71, 5.6, 0.08, 1.25);
  b.slab('bronze', 0, 3.1, 0.68, 5.6, 0.13, 1.38);
  b.floor('light', 0, 1.13, 5.3, 0.09, 3.091);
  b.box('iron', 0, 2.74, 1.28, 3.29, 0.79, 0.19);
  b.sign(id, 0, 3.135, 1.39, 3.2, 0.74);
  if (!i) exhibit(b, id);
  else if (i === 1) pantry(b, id);
  else pottery(b, id);
  b.spot(0, 1.7, 4.9);
}

export function passage(b, i) {
  const f = halls[i], y = height(slabs[i].x, slabs[i].z);
  entrance(b, i);
  privateDoor(b, i);
  b.use(f, y);
  const center = i ? 0 : 1.45, length = i ? 29.8 : 26.9;
  b.floor('porcelain', 0, center, 6.76, length, 0.173, 1.8);
  for (const s of sides) {
    b.floor('pavers', s * 1.72, center, 0.18, length, 0.18, 1.4);
    b.floor('light', s * 1.7, 0, 0.13, 23.8, 5.32);
    for (const z of [-11.4, -3.48, 3.48, 11.4])
      b.box('stone', s * 3.3, -2.35, z, 0.18, 7.73, 0.41);
  }
  for (let j = -8; j <= 8; j++) b.slab(j % 4 ? 'bronze' : 'stone', 0, 5.21, j * 1.4, 6.7, 0.19, 0.138);
  if (i !== 1) {
    const side = i ? -1 : 1;
    b.floor('porcelain', side * 6.2, 0, 5.6, 6, 0.173, 1.8);
    b.slab('walnut', side * 5.9, 4.91, 0, 5, 0.49, 5.83);
    for (const s of sides) b.floor('light', side * 5.9, s * 2, 4.53, 0.1, 4.895);
    b.use(offset(f, side * 3.23, 0, side * pi / 2), y);
    b.box(accents[i], 0, 3.31, 0, 5.97, 2.08, 0.24);
    b.sign(i ? 'in' : 'court', 0, 3.93, 0.132, 4.3);
  }
  if (!i) {
    // Continue the passage right through A's deeper street podium. The
    // western edge is glazed; the other side opens into the phone shop.
    const podium = offset(asp, -62.5, -34.5);
    b.use(f, height(podium.x, podium.z));
    b.floor('porcelain', 0, -21, 6.76, 18, 0.173, 1.8);
    for (const s of sides) {
      b.floor('pavers', s * 1.72, -21, 0.18, 18, 0.18, 1.4);
      b.floor('light', s * 1.7, -21, 0.1, 16, 4.83);
    }
    for (const z of [-26, -21, -16]) {
      b.use(offset(f, -3.29, z, -pi / 2));
      b.box('brass', 0, 0.74, 0, 2.54, 2.54, 0.15);
      b.sign(z === -26 ? 'map' : z === -21 ? 'slabs' : 'sky', 0, 2.01, 0.086, 2.42, 2.42);
      b.spot(0, 2.2);
    }
  }
  b.use(offset(f, 0, i === 1 ? -11 : 11, i === 1 ? 0 : pi), y);
  b.box('iron', 0, 4.02, 0, 3.1, 1.36, 0.15);
  b.sign(i === 1 ? 'grand' : 'exit', 0, 4.45, 0.09, 3);
  for (const stand of stalls[i]) stall(b, i, f, stand);
}
