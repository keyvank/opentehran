import { beam } from '../architecture.js';
import { tau } from '../plaza.js';
import { lit } from './darband-craft.js';
import { houses, seats } from './darband-plan.js';

const { cos, sin, ceil, max, min } = Math;
const wood = 0x5d3221, walnut = 0x381f19, ivory = 0xffe6bb, brass = 0xd49343, iron = 0x243636;
const saffron = 0xec8b1d, mint = 0x138479, amber = lit(0xffcb71);
const dyes = [0x9d1c37, mint, 0x186594, 0xc85923, 0x5e8030];

// Small crossed geranium clusters and trailing foliage, also used in the
// hanging garden. Three flat leaves catch the light even from underneath.
export function geranium(b, x, y, z, i, r = 0.32) {
  const bloom = [0xfb3556, 0xffedc4, 0xde317d, 0xff8029][i % 4];
  for (let j = 0; j < 5; j++) {
    const a = i + j * 2.4, u = cos(a) * r, v = sin(a) * r;
    const h = y + r * (0.32 + 0.6 * cos(j));
    b.quad(j % 2 ? 0x497628 : 0x86a829, [x, y, z], [x + u * 0.6 - v * 0.4, h, z + v * 0.6 + u * 0.4],
      [x + u, h - 0.11, z + v], [x + u * 0.6 + v * 0.4, h, z + v * 0.6 - u * 0.4]);
    if (j % 2) continue;
    const p = x + u * 0.55, q = z + v * 0.55, l = h + r * 0.4;
    b.quad(bloom, [p - 0.09, l, q], [p, l - 0.11, q - 0.04], [p + 0.09, l, q], [p, l + 0.1, q + 0.08]);
  }
}

function windowBox(b, x, y, z, w, seed) {
  b.box(seed % 2 ? 0x884331 : 0x167976, x, y, z, w, 0.25, 0.31);
  b.box(0xd29964, x, y + 0.22, z, w + 0.06, 0.07, 0.35);
  const n = ceil(w / 0.45);
  for (let i = 0; i < n; i++) geranium(b, x + w * ((i + 0.5) / n - 0.5), y + 0.3, z, seed + i);
}

function chenarWindow(b, x, y, z, w, h, n, trim = wood) {
  b.wall(n % 3 ? 0x233d44 : 0x56362a, [x - w / 2, z], [x + w / 2, z], y, h);
  for (const i of [-1, 0, 1]) b.box(trim, x + w / 2 * i, y, z + 0.05, 0.087, h, 0.11);
  for (const i of [0, h - 0.43, h]) b.box(trim, x, y + i, z + 0.05, w + 0.11, 0.08, 0.13);
  for (const i of [-1, 1]) {
    const a = x + i * w * 0.25;
    b.wall(lit(n % 3 ? 0xec9e3b : 0xffdc98), [a - w * 0.204, z + 0.02],
      [a + w * 0.204, z + 0.02], y + h - 0.34, 0.29);
    b.quad(n % 3 ? 0x70aeb0 : 0xffce81, [a - w * 0.21, y + h - 0.45, z + 0.03],
      [a + w * 0.18, y + h - 0.45, z + 0.03], [a - w * 0.17, y + 0.13, z + 0.03],
      [a - w * 0.21, y + 0.13, z + 0.03]);
  }
}

function roof(b, w, d, y, color, rise = 1.53) {
  const p = (s, t) => [s * (w / 2 + 0.55), y + (t ? 0 : rise), -d / 2 + t * (d / 2 + 0.75)];
  for (const s of [-1, 1]) {
    b.quad(color, p(-1, 0), p(1, 0), p(1, s), p(-1, s), w / 2, d / 3);
    b.quad(wood, p(s, 1), p(s, -1), p(s, 0), p(s, 0));
    beam(b, ivory, p(-1, s), p(1, s), 0.14);
    for (let j = 0; j <= w; j++)
      beam(b, color, [j - w / 2, y + rise, -d / 2], [j - w / 2, y, p(1, s)[2]], 0.063);
  }
}

function shell(b, w, d, y, key = 'stone') {
  const a = w / 2;
  const p = [[-a, 0], [a, 0], [a, -d], [-a, -d]];
  const low = min(...p.map(v => b.base(...v)), 0) - 2;
  for (let i = 0; i < 4; i++) b.wall(key, p[i], p[(i + 1) % 4], low, y - low, (i % 2 ? d : w) / 4, (y - low) / 3.2);
  b.floor(wood, 0, -d / 2, w, d, y);
}

function striped(b, x, y, z, w, color, depth = 1.85) {
  const n = ceil(w / 0.52);
  for (let i = 0; i < n; i++) {
    const key = i % 2 ? ivory : color;
    const a = x - w / 2 + i * w / n, d = a + w / n, v = z + depth;
    b.quad(key, [a, y + 0.54, z], [d, y + 0.54, z], [d, y, v], [a, y, v]);
    b.quad(key, [a, y, v], [d, y, v], [d, y - 0.19, v + 0.05], [a, y - 0.19, v + 0.05]);
    b.quad(key, [a, y - 0.19, v + 0.05], [d, y - 0.19, v + 0.05],
      [(a + d) / 2, y - 0.3, v + 0.06], [(a + d) / 2, y - 0.3, v + 0.06]);
  }
  b.box(amber, x, y - 0.08, z + depth - 0.2, w - 0.14, 0.065, 0.06);
}

function kitchen(b, x, y, w, sign) {
  const copper = 0xba6c38;
  b.box(iron, x, y, 0.61, w - 0.11, 0.09, 0.81);
  b.box(0xb88b63, x, y + 1.16, 0.21, w - 0.08, 0.09, 0.42);
  for (let k = -3; k <= 3; k++) {
    const u = x + w * k / 8;
    b.lathe(k % 2 ? ivory : 0x238484, u, 0.3, y + 1.25, [[0.08, 0], [0.14, 0.15], [0.11, 0.24], [0, 0.24]], 7);
  }
  if (sign === 'ash') {
    b.lathe(copper, x, 0.57, y, [[0.3, 0], [0.45, 0.24], [0.48, 0.59], [0, 0.6]], 14);
    b.lathe(0x779131, x, 0.57, y, [[0.41, 0.6], [0, 0.62]], 14);
    b.rod(0xddd4c6, [x, y + 0.62, 0.55], [x + 0.52, y + 0.89, 0.46], 0.024);
    for (let i = 0; i < 6; i++)
      b.lathe(ivory, x - 0.83, 0.64, y + 0.09 + i * 0.06, [[0.1, 0], [0.22, 0.1]], 8);
  } else {
    b.box(lit(0xdd4c16), x, y + 0.1, 0.58, w - 0.45, 0.037, 0.47);
    for (let j = -4; j <= 4; j++) {
      const u = x + (w - 0.57) * j / 9;
      b.box(0xe4c491, u, y + 0.16, 0.71, 0.026, 0.04, 0.83);
      for (let k = 0; k < 4; k++)
        b.box(k === 3 ? 0xdf3321 : j % 3 ? copper : 0xf3ab35, u, y + 0.136, 0.34 + 0.134 * k, 0.114, 0.107, 0.11);
    }
  }
}

function market(b, f, dye) {
  const n = Math.round(f.w / 3.3), w = (f.w - 0.6) / n;
  const fruit = [0x6a1426, 0xd63028, 0x914625, 0xf0af32, 0x839d3e, 0xc80c36];
  const hike = f.sign === 'gear';
  for (let j = 0; j < n; j++) {
    const x = w * (j + 0.5 - n / 2), y = b.base(x, 0.9) + 0.17;
    b.wall(0x331d1b, [x - w / 2, 0.038], [x + w / 2, 0.038], y, 3.2);
    b.box(j % 2 ? wood : 0xc25a30, x, y - 0.5, 0.61, w - 0.07, 1.25, 0.93);
    b.box(hike ? mint : 0xe7a828, x, y + 0.42, 0.61, w - 0.03, 0.4, 1.05);
    striped(b, x, y + 2.94, 0.05, w, dye);
    b.box(brass, x - w / 2, y, 0.34, 0.12, 3.67, 0.16);
    b.box(lit(0xffdc92), x - w / 2, y + 0.86, 0.44, 0.043, 1.96, 0.06);
    if (f.sign === 'roast' && (j === 1 || j === 2) || f.sign === 'ash') {
      kitchen(b, x, y + 0.82, w, f.sign);
      continue;
    }
    for (let k = 0; k < 5; k++) {
      const u = x + (k - 2) * w / 5, col = (k + j * 3) % 6;
      if (hike) {
        b.box(dyes[col % 5], u, y + 1.19, 0.41, 0.43, 0.8, 0.31);
        b.box(walnut, u, y + 1.27, 0.56, 0.33, 0.28, 0.17);
        for (const s of [-1, 1]) b.box(iron, u + s * 0.11, y + 1.17, 0.6, 0.044, 0.85, 0.06);
        continue;
      }
      // Stacked trays, cones of sour fruit and translucent-looking fruit leathers.
      b.lathe(0xced3c6, u, 0.8, y + 0.82, [[0.15, 0], [0.26, 0.12]], 7);
      b.lathe(fruit[col], u, 0.8, y + 0.94, [[0.252, 0], [0.17, 0.18], [0.011, 0.25]], 7);
      for (let i = 0; i < 4; i++) {
        const q = u + (i % 2 - 0.5) * 0.19, v = 0.89 + 0.07 * (i >> 1);
        b.lathe(fruit[(col + (i === 3 ? 1 : 0)) % 6], q, v, y + 1.09 - 0.05 * (i >> 1),
          [[0, -0.07], [0.078, 0], [0.039, 0.082], [0, 0.09]], 4);
      }
      b.box(wood, u, y + 1.54, 0.34, w / 5, 0.07, 0.59);
      b.lathe(fruit[(col + 2) % 6], u, 0.34, y + 1.61, [[0.16, 0], [0.185, 0.07],
        [0.185, 0.39], [0.155, 0.45], [0, 0.45]], 6);
      b.box(ivory, u, y + 1.75, 0.53, 0.21, 0.126, 0.028);
      const h = y + 2.25 + 0.23 * sin(k + j);
      b.quad(fruit[col], [u - 0.16, h, 0.99], [u + 0.16, h, 0.99],
        [u + 0.14, y + 3.08, 0.85], [u - 0.14, y + 3.08, 0.85]);
    }
  }
}

function rail(b, a, d, y, z, color = iron) {
  for (const h of [0.19, 0.91]) b.box(color, (a + d) / 2, y + h, z, d - a, 0.073, 0.088);
  const n = ceil((d - a) / 0.45);
  for (let j = 0; j <= n; j++)
    b.box(color, a + (d - a) * j / n, y, z, 0.052, 0.94, 0.052);
}

function roundedArch(b, x, y, z, r, h, pointed) {
  const p = (j, d) => {
    const f = j / 8;
    return [x + (r + d) * f, y + h + (1 - Math.abs(f) ** (pointed ? 1 : 2)) ** 0.5 * (r + d), z];
  };
  for (let j = -8; j < 8; j++) b.quad(ivory, p(j, 0), p(j + 1, 0), p(j + 1, 0.21), p(j, 0.21));
  for (const s of [-1, 1]) b.box(ivory, x + s * (r + 0.1), y, z, 0.21, h, 0.18);
}

function chalet(b, f, i) {
  const { w, d, n, sign, type } = f, shop = type === 'shop', arc = type === 'arcade';
  const dye = dyes[i % dyes.length], roofColor = sign === 'spilet' ? 0xb93e28 : (i % 2 ? 0x315a57 : 0x863c2d);
  const y = max(b.base(-w / 2, 0), b.base(w / 2, 0), 0) + 4.12;
  const top = y + (n - 1) * 3.38;
  shell(b, w, d, top);
  if (shop) market(b, f, dye);
  else {
    const bays = Math.floor(w / 3.4), bw = w / bays;
    for (let j = 0; j < bays; j++) {
      const x = (j + 0.5 - bays / 2) * bw, base = b.base(x, 0) + 0.17;
      chenarWindow(b, x, base, 0.12, bw - 0.94, 2.68, j + i);
      if (arc || sign === 'koohsar') roundedArch(b, x, base, 0.37, bw * 0.405, 1.89, sign === 'koohsar');
      else striped(b, x, base + 2.94, 0.26, bw - 0.11, dye, 1.29);
    }
  }
  for (let j = 1; j < n; j++) {
    const h = y + (j - 1) * 3.38;
    b.box(arc ? 0xffc089 : wood, 0, h, 0.89, w + 0.6, 0.47, 2.25);
    b.floor(walnut, 0, 0.89, w + 0.6, 2.25, h);
    b.box(ivory, 0, h + 0.38, 2.03, w + 0.64, 0.11, 0.14);
    const count = Math.floor(w / 3.1), bw = w / count;
    rail(b, -w / 2, w / 2, h + 0.45, 1.81);
    for (let k = 0; k < count; k++) {
      const x = (k + 0.5 - count / 2) * bw;
      chenarWindow(b, x, h + 0.69, 0.14, bw - 0.49, 2.21, i + k);
      b.box(arc ? ivory : wood, x - bw / 2, h + 0.4, 1.75, 0.16, 2.98, 0.16);
      if (arc) roundedArch(b, x, h + 0.4, 1.74, bw * 0.445, 1.51, false);
      if (k % 2) windowBox(b, x, h + 0.64, 2.07, 2.35, k + i);
      else b.bulb(x, h + 2.89, 1.32);
    }
  }
  b.box(wood, 0, top, 1.02, w + 0.51, 0.25, 2.54);
  b.floor(walnut, 0, 1.02, w + 0.51, 2.54, top);
  b.box(amber, 0, top - 0.05, 2.16, w, 0.074, 0.071);
  roof(b, w, d, top + 0.22, roofColor, shop ? 0.66 : 1.6);
  b.sign(sign, 0, y + 0.14, n > 1 ? 2.15 : 2.35, min(5.2, w - 1), 1.15);
}

// Rounded orange galleries and scalloped cream marquise of Bagh-e Behesht.
function terraces(b, f) {
  shell(b, f.w, f.d, 12.22, 0xcc6515);
  for (let j = 0; j < 3; j++) {
    const y = 0.46 + 3.82 * j, r = 4.06 - 0.18 * j, z = 2.1 - j * 0.34;
    b.box(saffron, 0, y - 0.64, z / 2, 24.7, 0.9, z);
    b.floor(0xc96723, 0, z / 2, 24.7, z, y - 0.64);
    b.box(lit(0xffedc2), 0, y - 0.02, z, 24.7, 0.083, 0.058);
    b.box(0x9d4014, 0, y + 0.26, z, 24.7, 0.08, 0.16);
    rail(b, -12, 6.7 - r, y + 0.26, z);
    for (let k = 0; k < 6; k++) {
      const x = -10.1 + k * 3.96;
      chenarWindow(b, x, y + 0.41, 0.06, 3.31, 2.43, k, ivory);
      if (k > 2) continue;
      windowBox(b, x, y + 0.91, z + 0.18, 2.92, k + j);
      b.box(ivory, x - 1.7, y + 0.23, z - 0.15, 0.13, 3.34, 0.13);
      b.bulb(x, y + 2.76, z - 0.26, 0.17);
    }
    // The wraparound handrail follows the curved slab, not the wall.
    const p = (k, h, d = 0) => {
      const a = Math.PI * k / 18;
      return [6.7 - (r + d) * cos(a), y + h, z - 0.67 + (r + d) * 0.8 * sin(a)];
    };
    for (let k = 0; k < 18; k++) {
      b.quad(saffron, p(k, -0.67), p(k + 1, -0.67), p(k + 1, 0.39), p(k, 0.39));
      for (const h of [0.4, -0.67]) b.quad(h > 0 ? 0xffb13a : 0xda7518, p(k, h), p(k + 1, h),
        [6.7, y + h, 0], [6.7, y + h, 0]);
      beam(b, lit(0xffefd6), p(k, 0.02, 0.03), p(k + 1, 0.02, 0.03), 0.042, 0.088);
      beam(b, iron, p(k, 1.23), p(k + 1, 1.23), 0.064);
      const [u, , v] = p(k, 0);
      b.box(iron, u, y + 0.32, v, 0.057, 0.93, 0.057);
      if (k % 3 === 0) {
        b.lathe(0xb3471d, u, v, y + 0.39, [[0.19, 0], [0.31, 0.46], [0, 0.46]], 7);
        geranium(b, u, y + 0.94, v, k + j, 0.61);
      }
    }
  }
  b.sign('behesht', 6.7, 3.82, 4.82, 5.79, 1.25);
  b.sign('behesht', -4.7, 7.72, 2.23, 5.74);
  for (let j = 0; j < 12; j++) {
    const x = -12 + j * 2;
    const p = (x, v) => [x, 13.17 - 0.041 * (v + 1) ** 2 + 0.25 * sin(x * 0.5), v];
    for (let k = -10; k < 5; k += 1.5) {
      b.quad(ivory, p(x, k), p(x + 2, k), p(x + 2, k + 1.5), p(x, k + 1.5));
      beam(b, 0xb99375, p(x, k), p(x, k + 1.5), 0.071);
    }
    b.box(ivory, x, 8.31, 2.72, 0.082, 4.32, 0.082);
  }
}

function refuge(b, f) {
  const { w, d, n } = f;
  shell(b, w, d, 4.4 * n + 1.8);
  for (let i = 0; i < n; i++) {
    const y = 2.33 + 4.4 * i;
    b.box(0xad654a, 0, y - 0.56, 0.15, w, 0.58, 0.37);
    for (let j = 0; j < w / 5; j++) {
      const x = j * 5 + 2.5 - w / 2;
      b.box(0xb69877, x - 2.19, y, 0.08, 0.54, 4, 0.38);
      chenarWindow(b, x, y + 0.34, 0.18, 3.51, 2.4, i + j, 0x945136);
    }
  }
  b.box(0xceb492, 0, 4.4 * n + 1.8, -d / 2, w + 0.8, 0.44, d + 1.2);
  if (f.type !== 'refuge') return;
  b.box(iron, 0, 0, 0.37, 4.52, 4.8, 0.78);
  b.sign('shelter', 0, 5.5, 0.91, 8);
  b.box(iron, 8, 15, -3, 0.12, 6, 0.12);
  for (let i = 0; i < 3; i++)
    b.wall([0xbf332c, ivory, mint][i], [8, -3], [11, -2.57], 19.1 + i * 0.6, 0.61);
}

function takht(b, i) {
  const h = max(...[-1, 1].flatMap(a => [-1, 1].map(c => b.base(a * 1.5, c * 1.2)))) + 0.53;
  const color = dyes[i % 5];
  for (const s of [-1, 1]) {
    for (const v of [-1.12, 1.12]) {
      const y = b.base(s * 1.41, v) - 0.14;
      b.box(wood, s * 1.41, y, v, 0.16, h + 0.57 - y, 0.16);
    }
    b.box(walnut, 1.44 * s, h + 0.45, 0, 0.11, 0.09, 2.37);
    b.box(color, s * 0.63, h + 0.11, -0.86, 1.18, 0.5, 0.38);
    for (const j of [-1, 1]) b.box(brass, s * 0.63 + j * 0.49, h + 0.09, -0.65, 0.07, 0.53, 0.079);
  }
  b.box(wood, 0, h - 0.28, 0, 3, 0.28, 2.45);
  b.floor('rug', 0, 0, 2.89, 2.39, h + 0.012);
  b.box(wood, 0, h + 0.03, 0.19, 0.89, 0.28, 0.59);
  b.box(brass, 0, h + 0.31, 0.19, 0.95, 0.03, 0.65);
  for (const s of [-1, 1]) {
    b.lathe(ivory, s * 0.29, 0.3, h + 0.34, [[0.12, 0], [0, 0.02]], 7);
    b.lathe(0x97341c, s * 0.29, 0.3, h + 0.36, [[0.056, 0], [0.042, 0.08], [0.057, 0.13], [0, 0.13]], 7);
  }
  b.lathe(0xc96b37, 0, 0.1, h + 0.34, [[0.12, 0], [0.16, 0.1], [0.1, 0.2], [0.025, 0.24], [0, 0.27]], 8);
  b.rod(0xe4aa67, [0.11, h + 0.43, 0.12], [0.25, h + 0.54, 0.14], 0.055, 0.022, 5);
  if (i % 4 === 1) return;
  b.box(wood, 0, h + 0.12, -1.12, 0.106, 3.16, 0.106);
  for (let j = 0; j < 12; j++) {
    const p = k => [1.95 * cos(k * tau / 12), h + 2.43, -0.12 + 1.81 * sin(k * tau / 12)];
    const apex = [0, h + 3.27, -0.11];
    b.quad(j % 2 ? color : ivory, p(j), p(j + 1), apex, apex);
    beam(b, color, p(j), p(j + 1), 0.043, 0.14);
  }
  b.bulb(0, h + 2.69, -0.12, 0.134);
}

export function cafes(b, section) {
  houses.forEach((f, i) => {
    if (section !== f.section) return;
    const local = b.local(f);
    if (f.type === 'terraces') terraces(local, f);
    else if (section === 4) refuge(local, f);
    else chalet(local, f, i);
    for (const u of [-0.28, 0.28]) {
      const [x, z] = f.at(u * f.w, 1.92);
      b.floor('lampPool', x, z, 8, 8, 0.218);
    }
  });
  seats.forEach((f, i) => {
    if (section !== f.section) return;
    takht(b.local(f), i);
    b.floor('shadow', f.x, f.z, 4.6, 4.6, 0.178);
    b.floor('lampPool', f.x, f.z, 5.2, 5.2, 0.225);
  });
}
