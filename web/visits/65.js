// OpenTehran OSM: انتشارات ثالث (1758, -1677); scene.pack 4,-5, south frontage of Karim Khan.
// https://salesspublication.com/ — Karim Khan shop, orange imprint and Persian poetry catalogue.
// https://salesspublication.com/index.php?route=information/contact — offices at No. 150.
// North-facing shop set back from the pin; massing, displays and browsing floor are approximations.
const sides = [-1, 1];
export const site = {
  name: 'Saless Bookstore', fa: 'کتاب‌فروشی نشر ثالث', kind: 'shop',
  x: 1759.5, z: -1666.5, angle: Math.PI - 0.033,
  arrival: [-0.75, 15.45, 0.135],
  caption: 'Karim Khan · Walk between the new releases and Persian poetry windows to browse the shelves.',
  aliases: 'Nashr-e Saless Sales Salis Saless Publications Karim Khan Zand انتشارات ثالث نشر ثالث کریم خان زند',
  lots: [[-5.75, -1.75, 10.9, 10.8]],
  solids: [
    [-10.85, -2.35, 5.75, 10.15], [0, -10.2, 5.1, 2.3], [0, -5.7, 1.75, 0.48],
    ...sides.flatMap(s => [
      [4.94 * s, 0.55, 0.16, 8.45], [3.05 * s, 8.47, 1.98, 0.57],
      [4.59 * s, 0.25, 0.19, 5.4], [2.05 * s, -0.6, 0.38, 2.4],
      [2.05 * s, 4.85, 0.92, 0.56],
    ]),
  ],
};

const jackets = ['cherry', 'teal', 'ivory', 'slate', 'orange', 'plum', 'jade',
  'enamelBlue', 'stoneRose', 'red', 'honey', 'cobalt', 'white', 'earth', 'leaf'];

// An open book and three dots (ث), picked out in the publisher's orange.
function device(b, x, y, z, r) {
  const p = (u, v) => [x + r * u, y + r * v, z];
  for (const s of sides) {
    b.quad('orange', p(0, -0.36), p(0.52 * s, -0.17), p(0.52 * s, 0.17), p(0, -0.05));
    b.quad('goldLight', p(0, -0.46), p(0.61 * s, -0.24), p(0.61 * s, -0.18), p(0, -0.4));
  }
  for (const [u, v] of [[0, 0.4], [-0.12, 0.2], [0.12, 0.2]])
    b.quad('orange', p(u - 0.092, v), p(u, v - 0.092), p(u + 0.092, v), p(u, v + 0.092));
}

// Hardwood cases. A shared dark page block gives each row depth behind the individual spines.
function stacks(b, x, z, bays, tiers, faces) {
  const length = bays * 1.2, start = z - length / 2, depth = faces.length === 2 ? 0.76 : 0.38;
  b.box('umber', x, 0.09, z, depth - 0.04, 0.15, length);
  for (let j = 0; j <= bays; j++)
    b.box('earth', x, 0.2, start + 1.2 * j, depth, tiers * 0.33, 0.042);
  for (let row = 0; row <= tiers; row++) {
    const y = 0.24 + row * 0.33;
    b.box('bronze', x, y - 0.04, z, depth + 0.015, 0.04, length + 0.05);
    if (row === tiers) break;
    b.box('umber', x, y, z, depth - 0.1, 0.204, length);
    for (const s of faces) for (let j = 0; j < bays; j++) {
      const seed = j * 31 + row * 23 + (s + 1) * 11 + tiers;
      const edge = x + s * (depth / 2 - 0.036);
      for (let i = 0; i < 13; i++) {
        const n = seed + i * 7, h = 0.212 + 0.009 * (n % 9);
        const a = start + j * 1.2 + 0.024 + i * 0.089;
        const c = a + 0.082 - (n % 3) * 0.005;
        b.wall(jackets[(n + i * i) % jackets.length], [edge, a], [edge, c], y, h);
        if (n % 5 === 0) {
          const u = edge + s * 0.003;
          b.wall(n % 2 ? 'ivory' : 'honey', [u, a], [u, c], y + h - 0.07, 0.022);
        }
      }
    }
  }
}

function windowDisplay(b, sign, s) {
  const x = 2.98 * s;
  b.box('umber', x, -0.4, 8.54, 3.64, 0.88, 0.92);
  b.wall('clear', [x - 1.8, 8.96], [x + 1.8, 8.96], 0.48, 2.55);
  for (const dx of [-1.68, 1.68]) b.box('bronze', x + dx, 0.48, 8.43, 0.035, 2.54, 0.035);
  for (let row = 0; row < 3; row++) {
    const y = 0.55 + row * 0.55;
    b.box('earth', x, y - 0.055, 8.5, 3.51, 0.055, 0.5);
    b.wall('goldLight', [x - 1.74, 8.755], [x + 1.74, 8.755], y - 0.04, 0.015);
    for (let j = -5; j <= 5; j++) {
      const u = x + j * 0.297, n = 11 * row + j + 6 + 4 * (s + 1);
      const w = 0.19 + (n % 4) * 0.014, h = w * 1.49;
      const ink = n % 3 ? 'ivory' : 'slate';
      b.box(jackets[(n * 7 + row) % jackets.length], u, y, 8.56, w, h, 0.075);
      b.wall(ink, [u - w * 0.37, 8.601], [u + w * 0.37, 8.601], y + h * 0.76, 0.021);
      b.wall(ink, [u - w * 0.18, 8.601], [u + w * 0.18, 8.601], y + 0.025, 0.012);
      const v = y + h * 0.42, a = w * 0.29;
      b.quad(jackets[(n * 7 + row + 5) % jackets.length], [u - a, v, 8.601],
        [u, v - a, 8.601], [u + a, v, 8.601], [u, v + a, 8.601]);
    }
  }
  b.box('slate', x, 2.28, 8.45, 3.44, 0.48, 0.09);
  sign(x, 2.52, 8.51, 2.28, 0.46, s < 0 ? 'تازه‌های ثالث' : 'شعر ایران',
    s < 0 ? 'NEW FROM SALESS' : 'PERSIAN POETRY', '#23303b', '#ffedca');
  // Open glass leaves folded back against the showcases, with brass pull handles.
  for (const u of [1.15, 4.77]) b.box('iron', s * u, 0, 8.96, 0.105, 3.05, 0.14);
  b.wall('clear', [s * 1.15, 7.94], [s * 1.15, 8.94], 0.15, 2.5);
  b.box('iron', s * 1.15, 0.12, 7.94, 0.06, 2.53, 0.06);
  b.box('bronze', s * 1.09, 0.9, 8.08, 0.045, 0.62, 0.045);
}

function building(b) {
  // Recessed office entrance, pale stone bands and four floors of ribbon windows.
  b.box('stoneRose', -10.85, -2, -2.35, 11.5, 19.1, 20.3);
  b.box('carved', 0, 3.84, -1.75, 10.2, 13.26, 21.5);
  b.box('umber', 0, -2, -10.2, 10.2, 5.84, 4.6);
  b.box('glass', -10.85, 0, 7.83, 10.3, 3.6, 0.08);
  for (let i = -3; i <= 3; i++) b.box('carved', -10.85 + i * 1.64, -0.1, 7.97, 0.22, 4.2, 0.4);
  for (const [x, z, w] of [[-10.85, 7.8, 11.5], [0, 9, 10.2]]) {
    b.box('carved', x, 17.1, z - 0.1, w, 0.44, 0.45);
    for (let j = 0; j < 4; j++) {
      const y = 4.94 + 3.1 * j;
      b.box('glass', x, y, z + 0.03, w - 1, 1.97, 0.09);
      b.box('steel', x, y + 1.48, z + 0.09, w - 1, 0.05, 0.05);
      for (let i = -2; i <= 2; i++)
        b.box(i % 2 ? 'carved' : 'steel', x + i * (w - 1) / 6, y, z + 0.14,
          i % 2 ? 0.33 : 0.065, 1.97, i % 2 ? 0.38 : 0.14);
      b.box('carved', x, y - 0.15, z + 0.18, w - 0.45, 0.15, 0.48);
    }
  }
  b.floor('ivory', 0, 0.55, 10.2, 16.9, 3.84);
  b.floor('porcelain', 0, 0.55, 10.2, 16.9, 0.11, 2.4);
  b.floor('pavers', 0, 11.5, 10.2, 5, 0.095, 3);
  b.floor('slate', 0, 8.6, 2.2, 1.38, 0.123);
  b.box('umber', 0, 3.03, 9.07, 10.2, 1.2, 0.76);
  b.floor('earth', 0, 9.07, 10.2, 0.76, 3.03);
  b.box('orange', 0, 3, 9.44, 10.2, 0.085, 0.09);
  b.box('bronze', 0, 4.23, 9.13, 10.28, 0.11, 1.13);
  b.floor('goldLight', 0, 9.31, 9.75, 0.07, 3.015);
  b.wall('clear', [-1.13, 8.96], [1.13, 8.96], 2.65, 0.38);
  b.box('iron', 0, 2.62, 8.96, 2.26, 0.07, 0.12);
  device(b, 2.54, 3.63, 9.47, 0.88);
}

export function draw(b, sign) {
  building(b);
  sign(-0.25, 3.63, 9.47, 4.34, 1.07, 'نشر ثالث', 'SALESS BOOKSTORE', '#36251f', '#ffdfac');
  for (const s of sides) {
    b.box('carved', 4.94 * s, -2, 0.55, 0.32, 5.84, 16.9);
    windowDisplay(b, sign, s);
    stacks(b, s * 4.59, 0.25, 9, 6, [-s]);
    stacks(b, s * 2.05, -0.6, 4, 4, sides);
    // Low tables of paperbacks with exposed cream page edges.
    const x = s * 2.05;
    b.box('umber', x, 0.09, 4.85, 1.56, 0.69, 0.86);
    b.box('bronze', x, 0.78, 4.85, 1.84, 0.085, 1.12);
    for (let j = -2; j <= 2; j++) for (const side of sides) {
      const u = x + j * 0.33, z = 4.85 + side * 0.235;
      const n = 4 + j + 2 * s + 3 * (side + 1), h = 0.08 + 0.055 * (n % 4);
      b.box(jackets[n], u, 0.865, z, 0.24, h, 0.34);
      b.box('ivory', u, 0.872, z + 0.008, 0.225, h - 0.019, 0.34);
      b.floor('ivory', u, z - 0.07, 0.15, 0.024, 0.869 + h);
    }
    b.floor('fluorescent', 3.53 * s, 0.2, 0.12, 12, 3.82);
  }
  b.box('teal', 0, 0.1, -7.85, 5.8, 3.74, 0.12);
  device(b, 0, 2.35, -7.77, 1.68);
  b.box('earth', 0, 0.1, -5.7, 3.36, 0.91, 0.86);
  b.box('ivory', 0, 1.01, -5.7, 3.5, 0.08, 0.96);
  b.box('iron', -0.9, 1.09, -5.7, 0.065, 0.21, 0.09);
  b.box('slate', -0.9, 1.24, -5.7, 0.49, 0.3, 0.06);
  for (const [x, z] of [[-2.05, 4.85], [2.05, 4.85], [0, 2], [0, -2.1], [0, -5.65]]) {
    b.rod('iron', [x, 2.93, z], [x, 3.84, z], 0.014, 0.014, 5);
    b.lathe('bronze', x, z, 2.71, [[0.32, 0], [0.32, 0.05], [0.07, 0.23], [0, 0.23]], 12);
    b.disc('goldLight', x, z, 2.68, 0.29, 0.29, 0.03, 12);
    b.floor('lampPool', x, z, 5.2, 5.2, 0.132);
  }
}
