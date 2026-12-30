// Plasco 1400: data/search.gz (1877,586); scene.pack tower (1862,595) to (1889,604).
// https://commons.wikimedia.org/wiki/File:Plasco_Building_in_March_2021_01.jpg — stepped glazing & concrete screen
// https://commons.wikimedia.org/wiki/Category:Plasco_Building — Arpourabedin's entrance and Parsa 2au's 2025 gallery photos.
// Height and screen module approximated; the long adjoining shopping gallery is condensed into the tower.
const sides = [-1, 1];
export const site = {
  name: 'New Plasco Building', fa: 'ساختمان پلاسکو ۱۴۰۰', kind: 'shop',
  x: 1880.5, z: 583.25, angle: 0.3, level: true,
  arrival: [-2.7, 62, 0.454], aim: [0, 16],
  caption: 'Jomhouri Street · Walk past the brass 1962 plaque to the menswear gallery and tiled pool.',
  aliases: 'Plasco 1400 Plasco Tower Plasko Passage Plasco Center پلاسکو جدید پلاسکو 1400 پاساژ پلاسکو چهارراه استانبول',
  lots: [[0, 0, 14.3, 17.3], [4, 22, 12, 4.4]],
  solids: [[0, -13.75, 14, 3.25], [0, -5, 2.45, 2.45],
    ...sides.flatMap(s => [[s * 9.75, 1.25, 4.25, 11.75], [s * 8.75, 15, 5.25, 2],
      [s * 2.85, 16.75, 0.65, 0.16]])],
};

// Two orthogonal sets of ribs leave rectangular lights; an inset diagonal web
// closes every other light. This gives thousands of staggered holes without
// tessellating each one. The panel edges fall on a half-metre grid.
function screen(b, p, left, right, low, high) {
  const strip = (l, r, a, t, d) =>
    b.quad('white', p(l, a, d), p(r, a, d), p(r, t, d), p(l, t, d));
  for (let x = left; x <= right; x += 0.5) {
    const r = Math.min(right, x + 0.13);
    strip(Math.max(left, x - 0.13), r, low, high, -0.012);
    if (high <= 23)
      b.quad('steel', p(r, low, -0.012), p(r, low, -0.12), p(r, high, -0.12), p(r, high, -0.012));
  }
  for (let y = low; y <= high; y += 0.5)
    strip(left, right, Math.max(low, y - 0.085), Math.min(high, y + 0.085), 0);
  const edge = (k, end) => {
    const x = end ? Math.min(right, k - low) : Math.max(left, k - high);
    return p(x, k - x, -0.025);
  };
  for (let k = left + low + 0.5; k < right + high; k++)
    b.quad('white', edge(k - 0.29, false), edge(k - 0.29, true), edge(k + 0.29, true), edge(k + 0.29, false));
}

function tower(b) {
  const front = (x, y, d) => [x, y, 17 + d];
  const west = (z, y, d) => [-14 - d, y, z];
  for (const [p, half] of [[front, 14], [west, 17],
    [(z, y, d) => [14 + d, y, z], 17], [(x, y, d) => [x, y, -17 - d], 14]]) {
    const face = (key, l, r, y, t, d) =>
      b.quad(key, p(l, y, d), p(r, y, d), p(r, t, d), p(l, t, d));
    face('iron', -half, half, 4, 56, -0.33);
    if (p !== front && p !== west) {
      screen(b, p, -half, half, 4, 56);
      continue;
    }
    screen(b, p, -half, half, 23, 56);
    // Five interlocking landings descend from the west return across Jomhouri.
    const cuts = [-14, -10, -4, 2, 8, 14];
    for (let i = 0; i < (p === front ? 5 : 1); i++) {
      const y = 19.5 - i * 3.5;
      const l = p === front ? Math.max(-14, cuts[i] - 0.5) : -17;
      const r = p === front ? Math.min(14, cuts[i + 1] + 0.5) : 17;
      if (l > -half) screen(b, p, -half, l, y, y + 3.5);
      if (r < half) screen(b, p, r, half, y, y + 3.5);
      face('glass', l, r, y, y + 3.5, -0.23);
      for (let x = l; x < r; x += 1.25) face('metal', x, x + 0.085, y, y + 3.5, -0.16);
      face('steel', l, r, y + 2.65, y + 2.72, -0.15);
      face('metal', l, r, y, y + 0.16, -0.14);
      face('goldLight', l, r, y + 3.35, y + 3.4, -0.15);
      b.quad('ivory', p(l, y + 3.5, -0.3), p(r, y + 3.5, -0.3), p(r, y + 3.5, 0.26), p(l, y + 3.5, 0.26));
    }
    screen(b, p, -half, half, 4, p === front ? 5.5 : 19.5);
  }
  for (const s of sides) for (const t of sides) b.box('ivory', 13.93 * s, 4, 16.93 * t, 0.25, 52, 0.25);
  b.box('white', 0, 56, 0, 28.1, 0.25, 34.1);
  b.box('metal', 0, 56.25, -2, 14, 1.6, 12);
  for (let i = -3; i <= 3; i++) b.box('steel', i * 2, 56.3, 4.1, 1.65, 1.62, 0.24);
  b.rod('steel', [5, 57.8, 1], [5, 60, 1], 0.065);
}

// A pair of tailored suits, with contrasting lapels, beside shelves of shirts.
// side == 0 faces the pavement; ±1 face inward along the gallery.
function windowBay(b, x, z, side, w, index) {
  const y = 0.51 - 0.049 * z;
  const p = (a, h, d) => side ? [x - side * d, y + h, z + a] : [x + a, y + h, z + d];
  const box = (k, a, h, d, width, tall, depth) =>
    b.box(k, ...p(a, h, d), side ? depth : width, tall, side ? width : depth);
  const cloth = ['slate', 'teal', 'stoneRose', 'plum', 'enamelBlue', 'iron', 'cherry', 'ivory'];
  box('porcelain', 0, -0.85, 0, w, 0.85, 1.18);
  box('umber', 0, 0, -0.52, w, 2.88, 0.11);
  box('iron', 0, 2.78, 0, w, 0.29, 1.2);
  box('fluorescent', 0, 2.71, 0.25, w - 0.4, 0.07, 0.13);
  const a = w / 2;
  b.quad('clear', p(-a, 0, 0.55), p(a, 0, 0.55), p(a, 2.78, 0.55), p(-a, 2.78, 0.55));
  for (const u of [-a + 0.06, 0, a - 0.06]) box('bronze', u, 0, 0.56, 0.08, 2.8, 0.09);
  for (const s of sides) {
    for (let i = 0; i < 5; i++) {
      const l = s * (a - 0.99), r = s * (a - 0.09), h = 0.27 + i * 0.45;
      b.quad('steel', p(l, h, -0.47), p(r, h, -0.47), p(r, h, 0.11), p(l, h, 0.11));
      b.quad('steel', p(l, h, 0.11), p(r, h, 0.11), p(r, h - 0.04, 0.11), p(l, h - 0.04, 0.11));
      box(cloth[(index + i + s + 1) % 8], s * (a - 0.54), h, -0.18, 0.67, 0.25, 0.5);
    }
    const u = s * 0.61, suit = cloth[(index + s + 1) % 8];
    b.rod(suit, p(u, 0.74, 0.1), p(u, 1.52, 0.1), 0.18, 0.234, 8);
    box('steel', u, 1.5, 0.1, 0.16, 0.14, 0.15);
    for (const t of sides) {
      b.rod(suit, p(u + t * 0.1, 0, 0.1), p(u + t * 0.1, 0.84, 0.1), 0.078, 0.1, 5);
      b.rod(suit, p(u + t * 0.28, 0.86, 0.1), p(u + t * 0.2, 1.47, 0.1), 0.07, 0.095, 5);
      b.quad('white', p(u, 1.14, 0.34), p(u + t * 0.14, 1.45, 0.32),
        p(u + t * 0.075, 1.55, 0.28), p(u, 1.49, 0.35));
    }
  }
}

function gallery(b) {
  // Follow the measured entrance grade under a level shell. Diamond inlays
  // lead past the shop cases, leaving a clear aisle on either side of the pool.
  const tile = (x, z, dy = 0) => [x, 0.16 - 0.049 * z + 0.009 * x + dy, z];
  b.quad('porcelain', tile(-14, 23), tile(14, 23), tile(14, -11), tile(-14, -11), 9, 11);
  b.quad('metal', tile(-14, 23), tile(14, 23), [14, -2, 23], [-14, -2, 23]);
  for (let x = -4; x <= 4; x++) for (let z = -9; z <= 15; z += 2) {
    const pt = (u, v) => tile(x + u, z + v + (x & 1), 0.012);
    b.quad('stoneRose', pt(-0.49, 0), pt(0, 0.49), pt(0.49, 0), pt(0, -0.49));
  }
  b.box('glass', 0, -2.6, -13.55, 27.2, 15.6, 6.1);
  for (const y of [3.52, 7.12, 10.72]) {
    b.box('white', 0, y, -10.38, 11, 0.48, 0.3);
    b.box('goldLight', 0, y - 0.1, -10.36, 10.8, 0.1, 0.12);
    for (let x = -5; x <= 5; x++)
      b.box('bronze', x, y - 3.12, -10.44, 0.075, 3.12, 0.09);
  }
  for (const s of sides) {
    b.quad('metal', tile(s * 14, 23), tile(s * 14, -11), [s * 14, -2, -11], [s * 14, -2, 23]);
    b.box('glass', s * 10.2, -2.6, 1.25, 6.8, 15.6, 23.5);
    b.box('iron', s * 8.55, -2.6, 14.4, 10.1, 15.6, 2.8);
    b.box('metal', s * 4.5, -2.6, 16.4, 2, 6.6, 1.2);
    b.box('iron', s * 9.75, 2.78, 16.39, 8.5, 1.22, 1.21);
    b.box('goldLight', s * 9.75, 3.2, 17.01, 8.4, 0.06, 0.03);
    for (let j = 0; j < 2; j++) windowBay(b, s * (7.625 + 4.25 * j), 16.38, 0, 4.25, 2 + s + 3 * j);
    for (let j = 0; j < 4; j++) windowBay(b, s * 6.05, -7.5625 + 5.875 * j, s, 5.875, 3 + s + 2 * j);
    for (const h of [4, 7.6, 11.2]) {
      b.box('white', 5.15 * s, h - 0.48, 1.25, 3.3, 0.48, 23.5);
      b.floor('white', 5.15 * s, 1.25, 3.3, 23.5, h - 0.48);
      b.floor('fluorescent', 4.05 * s, 1.25, 0.13, 23.3, h - 0.49);
      if (h > 10) continue;
      b.wall('clear', [3.55 * s, -10.5], [3.55 * s, 13], h, 1.02);
      b.box('steel', 3.55 * s, h + 1, 1.25, 0.07, 0.07, 23.5);
      for (let z = -10; z < 13; z += 2) {
        b.box('steel', 3.55 * s, h, z, 0.05, 1, 0.05);
        b.wall('bronze', [6.74 * s, z], [6.74 * s, z + 0.1], h, 3.12);
      }
    }
  }
  for (const h of [4, 7.6]) {
    b.box('white', 0, h - 0.48, 1.25, 7, 0.48, 2.5);
    b.floor('white', 0, 1.25, 7, 2.5, h - 0.48);
    for (const z of [0, 2.5]) {
      b.wall('clear', [-3.5, z], [3.5, z], h, 1);
      b.box('steel', 0, h + 1, z, 7, 0.06, 0.06);
    }
  }
  const arch = (i, z) => [3.5 * Math.cos(i * Math.PI / 6), 11.2 + 1.48 * Math.sin(i * Math.PI / 6), z];
  for (let i = 0; i < 6; i++) {
    b.quad('fluorescent', arch(i, -10.5), arch(i + 1, -10.5), arch(i + 1, 13), arch(i, 13));
    for (let z = -10; z < 13; z += 3) {
      b.rod('brick', arch(i, z), arch(i + 1, z), 0.089, 0.089, 4);
      if (z < 11) b.rod('earth', arch(i, z), arch(i + 1, z + 3), 0.046, 0.046, 4);
    }
  }
  b.box('stoneRose', 0, 0.15, -5, 4.9, 0.56, 4.9);
  b.floor('slate', 0, -5, 4.67, 4.67, 0.72);
  b.floor('poolTile', 0, -5, 4.5, 4.5, 0.73);
  b.ring('bronze', 0, -5, 0.75, 1.25, 1.25, 0.07, 30);
  for (let i = 0; i < 12; i++) {
    const t = i * Math.PI / 6, x = 1.2 * Math.cos(t), z = 1.2 * Math.sin(t);
    b.disc('light', x, z - 5, 0.75, 0.07, 0.07, 0.04, 6);
    b.rod('spray', [x, 0.77, z - 5], [x * 0.68, 1.1, z * 0.68 - 5], 0.022, 0.034, 4);
  }
}

export function draw(b, sign) {
  tower(b);
  gallery(b);
  b.floor('iron', 0, 15, 7, 4, 3.75);
  b.box('iron', 0, 3.75, 14.8, 7, 9.25, 3.6);
  b.box('metal', 0, 3.75, 16.8, 7, 0.25, 0.4);
  for (const s of sides) {
    b.wall('clear', [s * 2.2, 16.75], [s * 3.5, 16.75], -0.7, 3);
    for (const x of [2.2, 3.45]) b.box('iron', s * x, -0.8, 16.75, 0.09, 3.1, 0.12);
    b.floor('fluorescent', s * 2.3, 15, 0.13, 3.9, 3.74);
  }
  b.box('metal', 0, 2.28, 16.75, 7, 0.19, 0.19);
  b.wall('clear', [-3.5, 16.75], [3.5, 16.75], 2.47, 1.28);
  sign(0, 4.83, 17.12, 6.8, 1.46, 'پلاسکو ۱۴۰۰', 'PLASCO 1400', '#f4eee1', '#312d2c', 0);
  sign(-4.5, 1.27, 17.03, 1.52, 1.4, 'ساختمان پلاسکو', 'PLASCO · 1962', '#d2a44e', '#301e16', 0);
  sign(0, 4.53, 2.57, 2.65, 0.88, 'پوشاک مردانه', 'MENSWEAR', '#cca157', '#241e19', 0);
}
