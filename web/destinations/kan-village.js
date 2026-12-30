import { arch, beam } from '../architecture.js';
import { tau } from '../plaza.js';
import { Paint, festoon, hip, lantern, planter, pool, sides } from './kan-workshop.js';

const { cos, sin } = Math;
const wood = 0x623720, dark = 0x39271f, cream = 0xf3dcaa, tile = 0x13857f;

// Keep coursing at a consistent scale around the corners, including the
// narrow end walls. The foundation extends into the sloping lane.
function shell(b, w, d, h, finish = 'kanPlaster') {
  const a = w / 2, t = d / 2;
  for (const s of sides) {
    b.wall(finish, [-a, t * s], [a, t * s], -2.5, h + 2.5, w / 2, (h + 2.5) / 2);
    b.wall(finish, [a * s, -t], [a * s, t], -2.5, h + 2.5, d / 2, (h + 2.5) / 2);
  }
  b.box(0x876751, 0, -2.6, 0, w + 0.1, 3.08, d + 0.1);
  b.box(wood, 0, h - 0.2, 0, w + 0.2, 0.21, d + 0.2);
  b.ground.floor('shadow', 0, 0, w * 1.65, d * 1.76, 0.136);
}

// The recessed fan, coloured lights and wooden lattice are individual
// panes. Their proportions repeat across both the houses and garden cafés.
function sash(b, x, y, z, w, h, colored) {
  b.box(dark, x, y - 0.08, z, w + 0.16, h + 0.16, 0.13);
  const colors = [0x209d97, 0xc65342, 0xecad49, 0x4c79a5, 0xa65583];
  for (let i = 0; i < 4; i++) {
    const u = x + w * (i - 1.5) / 4;
    for (let j = 0; j < 3; j++) {
      const shade = colored && j !== 1 ? colors[(2 * i + j) % 5] : j === 1 ? 0x30515a : 0x182f3a;
      b.wall(shade, [u - w / 8 + 0.029, z + 0.07], [u + w / 8 - 0.029, z + 0.07],
        y + j * h / 3, h / 3 - 0.052);
    }
    if (colored) {
      const v = y + h / 2, a = w * 0.105, c = z + 0.083;
      b.quad(cream, [u - a, v, c], [u, v + 0.28, c], [u + a, v, c], [u, v - 0.28, c]);
    }
  }
  b.box(wood, x, y - 0.21, z + 0.09, w + 0.35, 0.15, 0.34);
}

export function door(b, x, z, w = 2.3, color = tile) {
  b.box(dark, x, -0.5, z, w + 0.21, 3.12, 0.26);
  for (const s of sides) {
    for (let j = 0; j < 6; j++)
      b.box(j % 3 ? color : 0x276862, x + s * (j + 0.5) * w / 12, -0.38, z + 0.14,
        w / 12 - 0.014, 2.88, 0.08);
    for (const y of [0.35, 1.94, 2.26]) {
      b.box(dark, x + s * w / 4, y, z + 0.185, w / 2 - 0.07, 0.09, 0.046);
      for (let j = 0; j < 4; j++)
        b.bead(0xd8a656, x + s * (j + 0.5) * w / 8, y + 0.04, z + 0.218, 0.029);
    }
    const u = x + s * 0.22;
    b.bead(0xbf8737, u, 1.45, z + 0.2, 0.115, 0.13, 0.04);
    const ring = i => [u + 0.084 * cos(tau * i / 9), 1.34 + 0.11 * sin(tau * i / 9), z + 0.26];
    for (let i = 0; i < 9; i++) beam(b, 0xd8ad5b, ring(i), ring(i + 1), 0.026);
  }
  b.box(wood, x, 2.5, z + 0.1, w + 0.6, 0.15, 0.51);
}

function balcony(b, w, z) {
  b.box(wood, 0, 3.15, z + 0.56, w, 0.23, 1.26);
  for (let i = 0; i <= 4; i++) {
    const x = w * (i / 4 - 0.5);
    b.box(dark, x, 3.27, z + 1, 0.155, 3.2, 0.155);
    for (const s of sides)
      beam(b, wood, [x, 5.67, z + 1], [x + 0.57 * s, 6.32, z + 1], 0.12);
    beam(b, wood, [x, 2.48, z], [x, 3.23, z + 1.1], 0.17);
  }
  for (let u = -w / 2; u < w / 2; u += 0.23)
    b.lathe(wood, u, z + 1, 3.32, [[0.04, 0], [0.081, 0.29], [0.043, 0.48], [0.05, 0.92]], 5);
  b.box(dark, 0, 4.2, z + 1, w + 0.28, 0.1, 0.17);
  b.wall('kanRug', [-w * 0.4, z + 1.17], [-w * 0.14, z + 1.17], 2.67, 1.68);
  for (const u of [0.18, 0.35]) planter(b, w * u, z + 1.09, 4.32, 0.24);
}

function house(b, id) {
  const [, , w, d] = b.site.blocks[0], z = d / 2;
  const low = id === 'qazi';
  b.level(0, z);
  shell(b, w, d, low ? 3.85 : 6.55);
  hip(b, 0, low ? 0 : 0.6, w + 1.12, d + (low ? 1.1 : 2.35),
    low ? 3.85 : 6.55, low ? 0.82 : 1.47, id === 'mian' ? 0x587070 : 0x97483a);
  door(b, 0, z + 0.11, 2.45, id === 'mian' ? 0x7d4630 : tile);
  b.sign(0, low ? 3.03 : 2.92, z + (low ? 0.35 : 1.31), 2.58);
  for (const s of sides) {
    const x = s * w * 0.32;
    sash(b, x, 0.97, z + 0.06, 1.73, 1.57, false);
    lantern(b, s * 1.75, 3.1, z + 0.52, 0.21);
    for (const t of sides) {
      const u = x + t * 1.17;
      b.box(0x28695e, u, 0.92, z + 0.06, 0.46, 1.7, 0.14);
      for (const y of [1.1, 2.2]) b.box(0x3f4640, u, y, z + 0.14, 0.47, 0.08, 0.06);
    }
    if (!low) sash(b, x, 3.77, z + 0.06, 2.13, 2.08, true);
    for (let i = 0; i < 5; i++)
      b.wall(0x624737, [s * w / 2 + s * 0.02, -z + (i + 0.2) * d / 5],
        [s * w / 2 + s * 0.02, -z + (i + 0.82) * d / 5], 1.46, 1.04);
  }
  if (!low) {
    sash(b, 0, 3.73, z + 0.06, 2.86, 2.2, true);
    balcony(b, w - 0.86, z);
  }
  if (id === 'village') {
    b.ground.floor('pavers', 0, 5.1, 17.4, 4.4, 0.085, 2.2);
    pool(b, 5.9, 5.2, 2.7, 1.74);
    b.tree(-7, 5.5, 9.5);
    b.tree(7.7, 4, 6, 'cypress');
    for (const x of [-4, -3.1, 1.92]) {
      b.level(x, 4);
      planter(b, x, 4);
    }
  } else if (low) {
    for (let i = 0; i < 5; i++) {
      b.level(-3 - i * 0.55, z + 0.33);
      b.lathe(i % 2 ? 0xb85f33 : 0xa74d2b, -3 - i * 0.55, z + 0.33, 0,
        [[0.13, 0], [0.26, 0.31], [0.21, 0.54], [0.1, 0.58], [0.11, i % 2 ? 0.88 : 0.7]], 8);
    }
  }
}

function anbar(b) {
  b.level(0, 4.5);
  shell(b, 13, 9, 4.75, 'bond');
  b.lathe(0xc1895c, -1.7, 0, 4.7, [[4.13, 0], [3.9, 0.68], [3.4, 1.34], [2.4, 1.94], [0, 2.55]], 20);
  b.lathe(wood, -1.7, 0, 7.23, [[0.6, 0], [0.6, 0.44], [0.76, 0.54], [0, 0.79]], 8);
  b.box('kanPlaster', 4.44, 4.65, -1.7, 2.79, 5.3, 2.74);
  for (const h of [6.8, 9.73, 10.1]) b.box(wood, 4.44, h, -1.7, 3.15, 0.22, 3.12);
  for (const s of sides) for (let i = -1; i <= 1; i++) {
    b.box(dark, 4.44 + i * 0.79, 7.1, -1.7 + s * 1.38, 0.57, 2.43, 0.08);
    b.box(dark, 4.44 + s * 1.41, 7.1, -1.7 + i * 0.79, 0.09, 2.43, 0.57);
  }
  door(b, -1, 4.56, 2.8);
  arch(b, cream, -1, 2.55, 4.68, 1.59, 1.52, 0.28, 1.48);
  b.sign(-1, 3.21, 4.8, 2.57);
  for (const x of [3.57, -5]) {
    b.wall('faience', [x - 0.75, 4.56], [x + 0.75, 4.56], 0.93, 2.91, 1, 2);
    lantern(b, x, 4, 4.99);
  }
}

function sanctuary(b, id) {
  const shrine = id === 'shrine', sar = id === 'sar';
  const [, , w, d] = b.site.blocks[0], z = d / 2;
  const high = shrine ? 7.3 : sar ? 6.8 : 5.8;
  b.level(0, z);
  shell(b, w, d, high, 'bond');
  b.wall('faience', [-w / 2, z + 0.04], [w / 2, z + 0.04], high - 1.04, 0.78, w / 1.5, 0.5);
  b.box(cream, 0, high, 0, w + 0.52, 0.27, d + 0.5);
  const face = shrine ? z + 2 : z + 0.19;
  const band = shrine ? 'faience' : sar ? 0x216c5d : 0x1d5575;
  b.box(band, 0, -0.86, (z + face) / 2, 5.95, high + 2.24, face - z + 0.11);
  b.box(cream, 0, high + 1.38, (z + face) / 2, 6.31, 0.25, face - z + 0.48);
  b.box(0x1d3033, 0, -0.32, face + 0.04, 4.14, 4.24, 0.09);
  arch(b, cream, 0, 3.93, face + 0.21, 2.12, 1.81, 0.25, 1.52);
  door(b, 0, face + 0.17, 3.31, sar ? wood : tile);
  b.sign(0, high + 0.26, face + (sar ? 0.56 : 0.25), 4.55, sar ? '#154332' : '#173467');
  for (const s of sides) {
    const count = w > 16 ? 2 : 1;
    for (let i = 0; i < count; i++) {
      const x = s * (3 + (w / 2 - 3) * (i + 0.5) / count);
      arch(b, band, x, 3.14, z + 0.2, 1.29, 1.45, 0.23, 1.66);
      sash(b, x, 0.75, z + 0.1, 2.21, 2.43, !sar);
      lantern(b, x, 4.64, z + 0.54);
    }
    for (let i = 0; i < 4; i++) {
      const v = (i - 1.5) * d / 4;
      b.box(tile, s * (w / 2 + 0.035), 1.47, v, 0.11, 2.66, d / 6);
      b.box(dark, s * (w / 2 + 0.12), 1.64, v, 0.07, 2.21, d / 7);
    }
    b.rod(0x97683c, [2.6 * s, high, face], [2.6 * s, high + 2.5, face], 0.062);
    b.bead(0xe5b354, 2.6 * s, high + 2.55, face, 0.13, 0.29);
  }
  if (shrine) {
    const top = high + 0.23;
    b.lathe('faience', 0, 0, top, [[4.55, 0], [4.55, 1.75]], 24);
    b.lathe(0xdab463, 0, 0, top, [[4.73, 1.72], [4.73, 1.96], [4.33, 2.06]], 24);
    const profile = [[4.3, 1.98], [4.87, 3.21], [4.96, 4.04], [4.53, 5.47],
      [3.6, 6.77], [2.32, 7.81], [0.73, 8.67], [0.13, 9.19]];
    b.lathe(0x1199a1, 0, 0, top, profile, 40, 1, 0.023);
    for (let i = 0; i < 20; i++) {
      const t = i * tau / 20;
      const p = ([r, h], a) => [(r + 0.035) * cos(t + a), top + h, (r + 0.035) * sin(t + a)];
      for (let j = 1; j < profile.length; j++)
        b.quad(i % 2 ? 0x226592 : cream, p(profile[j - 1], -0.014), p(profile[j - 1], 0.014),
          p(profile[j], 0.014), p(profile[j], -0.014));
    }
    b.lathe(0xe6b546, 0, 0, top + 9, [[0.27, 0], [0.31, 0.47], [0.11, 0.74], [0.14, 1.2], [0, 2.56]], 10);
    b.ground.floor('porcelain', 0, 15, 27, 20, 0.09, 2.87);
    pool(b, 4.6, 16, 4.8, 3);
    for (const s of sides) {
      for (let i = 0; i < 4; i++) b.tree(s * 11.6, 4 + 5.5 * i, 9 + i, i % 2 ? 'plane' : 'cypress');
      for (const x of [3.84, 5.1]) {
        b.level(s * x, 10.3);
        planter(b, s * x, 10.3, 0.12, 0.49);
      }
    }
  } else if (sar) {
    hip(b, 0, 0, w + 1, d + 0.85, high + 0.21, 1.68, 0x386155);
    festoon(b, 0, z + 0.65, w, 5.41, true);
  } else {
    b.lathe(0x376f65, 0, -1, high + 0.21, [[2.3, 0], [2.3, 2.18], [2.74, 2.25], [0, 3.88]], 8);
    for (let i = 0; i < 8; i++) {
      const p = t => [2.34 * cos(t), -1 + 2.34 * sin(t)];
      b.wall('goldLight', p((i + 0.17) * tau / 8), p((i + 0.83) * tau / 8), high + 0.49, 1.45);
    }
  }
}

function bakery(b) {
  b.level(0, 9);
  shell(b, 19, 18, 5.31, 'bond');
  b.box(0x342220, 0, -0.15, 9.1, 10.22, 3.58, 0.2);
  b.box(cream, 0, -0.32, 9.48, 10.1, 1.1, 0.85);
  b.box(wood, 0, 0.78, 9.64, 10.17, 0.14, 1.06);
  b.sign(0, 4.41, 9.23, 5.9, '#7b3824');
  arch(b, 0xb15026, -1.6, 1.34, 9.28, 1.22, 1.14, 0.21);
  b.box('goldLight', -1.6, 1.16, 9.27, 2.39, 0.29, 0.1);
  for (let i = 0; i < 12; i++)
    b.bead(i % 2 ? 0xc65b27 : 0x5c402c, -2.67 + i * 0.19, 1.19, 9.4, 0.12, 0.074);
  for (let i = 0; i < 5; i++) {
    const x = 0.57 + i * 0.86;
    b.bead(i % 2 ? 0xf2bb6f : 0xe7a650, x, 2.26, 9.43, 0.35, 0.97, 0.051);
    for (let j = 0; j < 24; j++) {
      const u = b.rand() * 0.44 - 0.22, v = b.rand() * 1.1 - 0.55;
      b.bead(j % 2 ? cream : 0x975526, x + u, 2.26 + v, 9.49, 0.025, 0.034);
    }
    b.box(wood, x, 3, 9.47, 0.04, 0.34, 0.05);
  }
  b.box(wood, 2.3, 3.26, 9.42, 5.39, 0.09, 0.1);
  for (const s of sides) {
    sash(b, s * 7.2, 1, 9.1, 2.43, 2, false);
    beam(b, wood, [-4.3 + s * 0.27, 0.91, 9.42], [-3.61 + s * 0.26, 3, 9.37], 0.083);
    b.bead(0xb8753b, -3.68 + s * 0.26, 2.78, 9.4, 0.19, 0.41, 0.054);
    lantern(b, s * 4.3, 3.71, 9.95, 0.12);
  }
  b.box(wood, 0, 3.43, 9.69, 11.1, 0.16, 1.53);
  b.box(0x656764, -4.3, 5.31, 2, 0.94, 2.5, 0.94);
  b.box(0x424746, -4.3, 7.81, 2, 1.22, 0.19, 1.22);
}

function awning(b, x, y, z, w, d, color) {
  const n = Math.round(w / 0.5);
  for (let i = 0; i < n; i++) {
    const a = x + w * (i / n - 0.5), c = a + w / n, m = i % 2 ? color : cream;
    b.quad(m, [a, y, z], [c, y, z], [c, y - 0.43, z + d], [a, y - 0.43, z + d]);
    b.wall(m, [a, z + d], [c, z + d], y - 0.64, 0.21);
  }
}

export function harvest(b, x, z, y, color) {
  b.box(wood, x, y, z, 1.16, 0.34, 0.86);
  for (let j = 0; j < 3; j++) for (const s of sides)
    b.box(0xbe8654, x, y + j * 0.13, z + s * 0.44, 1.17, 0.085, 0.04);
  for (let i = 0; i < 20; i++) {
    const u = x + ((i % 5) - 2) * 0.21, v = z + (Math.floor(i / 5) - 1.5) * 0.2;
    const h = y + 0.39 + 0.058 * b.rand();
    b.bead(color, u, h, v, 0.108);
    if (i % 2) b.bead(0x4e7724, u + 0.03, h + 0.092, v, 0.047, 0.019);
  }
}

function market(b) {
  const fruit = [0xc53222, 0xf6a623, 0x7b9f30, 0xa52a38, 0x703558, 0xe3b041];
  b.ground.floor('pavers', 0, 0, 27, 13, 0.081, 2.1);
  for (const s of sides) for (let i = 0; i < 6; i++) {
    const x = i * 4 - 10, z = 4.5 * s;
    b.level(x, z);
    b.box(wood, x, -0.4, z, 3.87, 1.04, 2.94);
    b.box(s > 0 ? tile : 0x9b442d, x, 0.53, z, 3.97, 0.18, 3.1);
    b.box(0x504433, x, 0.68, z + s * 1.38, 3.9, 2.32, 0.14);
    for (const sign of sides) {
      b.box(dark, x + sign * 1.91, 0.51, z - s * 1.3, 0.11, 2.16, 0.11);
      b.box(0xb0814d, x + sign, 0.71, z + s * 0.65, 1.73, 0.86, 1.01);
    }
    for (let j = -1; j <= 1; j++) harvest(b, x + j * 1.24, z - s * 0.96, 0.72, fruit[(i + j + 2) % 6]);
    awning(b, x, 3.18, z + s * 1.58, 4, -s * 3.71, [tile, 0xb43729, 0xda922d][i % 3]);
    lantern(b, x, 2.86, z);
  }
  b.level(-11, 0);
  b.box(wood, -11.2, 2.94, 0, 0.22, 0.73, 10.14);
  b.sign(-11.46, 3.55, 0, 5.3, '#16614e', -Math.PI / 2);
  festoon(b, 0, 0, 22, 3.64);
}

// A brass urn with side handles, tap, and a little kettle on its chimney.
function samovar(b, x, y, z) {
  const brass = 0xd7973a;
  b.lathe(brass, x, z, y, [[0.26, 0], [0.23, 0.1], [0.13, 0.17], [0.26, 0.27],
    [0.33, 0.52], [0.24, 0.74], [0.35, 0.77], [0.29, 0.84], [0.13, 0.88], [0.12, 0.97]], 12);
  b.bead(cream, x, y + 1.08, z, 0.17, 0.14);
  b.rod(cream, [x + 0.11, y + 1.07, z], [x + 0.3, y + 1.21, z], 0.06, 0.03);
  b.bead(tile, x, y + 1.23, z, 0.12, 0.044);
  for (const s of sides) b.box(dark, x + s * 0.34, y + 0.56, z, 0.24, 0.076, 0.14);
  b.box(brass, x, y + 0.26, z + 0.36, 0.058, 0.072, 0.32);
  b.box(brass, x, y + 0.21, z + 0.5, 0.057, 0.22, 0.056);
}

function platform(b, x, z, color, parasol) {
  b.level(x, z);
  for (const s of sides) for (const t of sides)
    b.box(dark, x + 1.37 * s, -0.76, z + t, 0.14, 1.28, 0.14);
  b.box(wood, x, 0.38, z, 3, 0.18, 2.4);
  b.floor('kanRug', x, z, 2.96, 2.35, 0.571);
  for (let i = -1; i <= 1; i++) {
    b.bead(color, x + i * 0.93, 0.83, z - 0.95, 0.49, 0.34, 0.18);
    b.bead(cream, x + i * 0.93, 0.83, z - 0.76, 0.073, 0.073, 0.018);
  }
  b.disc(0xc99343, x, z, 0.59, 0.36, 0.36, 0.055);
  for (const s of sides) {
    b.disc(cream, x + s * 0.14, z, 0.65, 0.112, 0.112, 0.028, 8);
    b.disc(0x9f4624, x + s * 0.14, z, 0.68, 0.064, 0.064, 0.137, 8);
  }
  if (parasol) {
    b.box(wood, x, 0.57, z - 0.59, 0.068, 2.74, 0.068);
    const p = (i, h) => [x + 1.84 * cos(i * tau / 12), h, z - 0.59 + 1.84 * sin(i * tau / 12)];
    for (let i = 0; i < 12; i++) {
      const tip = [x, 3.31, z - 0.59], m = i % 2 ? color : cream;
      b.quad(m, p(i, 2.54), p(i + 1, 2.54), tip, tip);
      b.quad(m, p(i, 2.54), p(i + 1, 2.54), p(i + 1, 2.34), p(i, 2.34));
    }
  }
}

function terrace(b, id) {
  const [[, , w, d], , ...seats] = b.site.blocks;
  const z = d / 2;
  const simple = ['gol', 'lamia', 'milan'].includes(id);
  const [ink, accent] = {
    qajari: ['#6b2334', 0xab2735], aghajoon: ['#592a21', 0x992d21], milan: ['#2b3632', 0x34716a],
    mahestan: ['#125662', 0x267274], asal: ['#633717', 0xeb9828], ferdows: ['#164439', 0x9a253a],
    gol: ['#963c36', 0xc44036], lamia: ['#463226', 0x606e31],
  }[id];
  const h = simple ? 4.4 : 5.9;
  b.level(0, z);
  shell(b, w, d, h, id === 'lamia' || id === 'qajari' ? 'bond' : 'kanPlaster');
  if (id === 'lamia' || id === 'ferdows' || id === 'gol')
    hip(b, 0, 0, w + 1.5, d + 1.6, h, id === 'lamia' ? 2.81 : 1.65, id === 'gol' ? 0x944031 : 0x466459);
  else b.box(accent, 0, h, 0, w + 0.38, 0.26, d + 0.4);
  b.sign(0, h - 0.72, z + 0.36, Math.min(4.5, w * 0.34), ink);
  b.box(0x293d3c, 0, -0.58, z + 0.05, 3.3, 3.42, 0.19);
  b.box(wood, 0, -0.48, z + 0.31, 3.38, 1.38, 0.51);
  b.box(cream, 0, 0.9, z + 0.29, 3.42, 0.11, 0.69);
  samovar(b, 0.81, 1.02, z + 0.41);
  if (id === 'qajari') for (let j = 0; j < 6; j++) {
    const x = j * 0.18 - 1.31;
    b.box(0xc4b698, x, 1.06, z + 0.58, 0.035, 0.048, 0.93);
    for (let i = 0; i < 4; i++) b.bead(i ? 0xb76a34 : 0xe64c28, x, 1.13, z + i * 0.15 + 0.1, 0.09);
  }
  for (const s of sides) {
    const x = s * (w / 4 + 0.81), r = w / 4 - 1.4;
    sash(b, x, 0.79, z + 0.11, r * 1.81, 2.17, !simple);
    if (id === 'aghajoon' || id === 'mahestan' || id === 'qajari') {
      arch(b, id === 'aghajoon' ? wood : 'faience', x, 3, z + 0.25, r, 1.63, 0.28, 1.56);
      for (let i = -2; i <= 2; i++) {
        const u = x + i * r / 3.3, y = 3.42 + 0.23 * (2 - Math.abs(i)), v = z + 0.19;
        b.quad(i % 2 ? tile : 0xe6b152, [u, y + 0.26, v], [u + 0.18, y, v],
          [u, y - 0.26, v], [u - 0.18, y, v]);
      }
    } else awning(b, x, 3.35, z + 0.12, 2 * r + 0.47, 1.44, accent);
    lantern(b, s * 1.41, 2.81, z + 0.71, 0.16);
    for (let i = 0; i < 3; i++)
      b.box(dark, s * (w / 2 + 0.08), 1, (i - 1) * d / 3, 0.16, 2.05, d / 4);
  }
  b.ground.floor('pavers', 0, z + 2, w, 4, 0.082, 2.8);
  const length = b.site.blocks[1][3];
  b.ground.floor('grass', 0, z + length / 2, w + 0.5, length, 0.064, 5);
  b.ground.floor('walk', 0, z + length / 2, 3, length + 0.5, 0.096, 2.9);
  if (id === 'mahestan') pool(b, 0, 11, 1.5, 9);
  for (const [x, v] of seats) {
    if (x === 0) continue;
    platform(b, x, v, accent, simple || id === 'asal');
    const u = x - Math.sign(x) * 1.87;
    b.level(u, v);
    planter(b, u, v, 0.11);
    if (length > 5) b.tree(x + Math.sign(x) * 2.46, v, 8 + b.rand() * 2, id === 'mahestan' ? 'cypress' : 'plane');
  }
  if (!simple && id !== 'asal') {
    const v = z + length - 0.18;
    b.level(0, v);
    for (const s of sides) {
      b.box(wood, s * (w / 2 - 0.54), -1.63, v, 0.16, 5.42, 0.16);
      lantern(b, s * (w / 2 - 0.7), 3.65, v, 0.2);
    }
    festoon(b, 0, v, w - 1.08, 3.75);
  }
  // The mapped country plots have few park polygons. Keep these orchard
  // rows on the garden side of the road, clear of the backs of the shops.
  if (['milan', 'aghajoon', 'lamia', 'mahestan', 'asal'].includes(id)) {
    const hillside = id === 'lamia' || id === 'asal';
    const wide = id === 'mahestan' || id === 'asal';
    const a = wide ? 23 : 12;
    b.ground.floor('grass', 0, 0, 2 * a, 17.8, 0.051, 5);
    for (const s of sides) {
      const start = wide ? -6 : -8;
      const end = wide ? 30 : 4;
      for (let v = start; v < end; v += 5.3) {
        const x = s * (w / 2 + 3.6 + b.rand() * 1.9);
        b.tree(x, v, 7.3 + b.rand() * 4.1, hillside ? 'cedar' : 'oak');
        if (wide) b.tree(s * 21, v + 3, 10 + b.rand() * 4, 'cypress');
      }
    }
    if (!hillside) for (let x = -a; x <= a; x += 6)
      b.tree(x, -8.67, 8.6 + b.rand() * 3);
    if (wide) b.ground.floor('grass', 0, 20, 2 * a, 22, 0.053, 5.7);
  }
  if (id === 'ferdows') {
    b.ground.road([0, 13], [0, 23], 2.4, 0.087, 'walk');
    b.ground.road([0, 23], [-5, 33], 2.4, 0.085, 'walk');
  }
}

export function village(b) {
  const { id } = b.site;
  if (['mian', 'qazi', 'village'].includes(id)) house(b, id);
  else if (['sar', 'shrine', 'seyyed'].includes(id)) sanctuary(b, id);
  else if (id === 'anbar') anbar(b);
  else if (id === 'sangak') bakery(b);
  else if (id === 'market') market(b);
  else terrace(b, id);
  // Swifts circling over the eaves; no per-frame mesh rebuilding.
  if (id === 'village' || id === 'shrine') {
    b.level();
    const birds = new Paint();
    for (let i = 0; i < 3; i++) for (const s of sides) {
      const x = i * 2.7 + 4, y = i * 0.63, z = i * i * 1.4;
      birds.quad(0x322d29, [x, y, z - 0.21], [x + s * 0.63, y + 0.17, z + 0.02],
        [x + s * 0.18, y + 0.08, z], [x, y, z + 0.26]);
    }
    b.moving(birds, 0, id === 'shrine' ? 12 : 8.9, 0, (m, t) => {
      m.rotation.y = t * 0.5;
      m.rotation.x = 0.08 * sin(t * 0.7);
    }, true);
  }
}
