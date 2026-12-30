// Tirajeh 1, west of Ashrafi. Outline and Amir Chocolate: scene.pack / shop-signs.
// Entrance drum & atrium: https://www.iranhotelonline.com/blog/tirazhe-mall/
// Wonderland and bowling: https://utravs.com/umag/Shoping/Tirajeh-Shopping-Center
// The interior route, kiosk positions and arcade displays are approximations.
const rows = [-10, -1, 8];
export const site = {
  name: 'Tirajeh Shopping Center', fa: 'مرکز خرید تیراژه', kind: 'shop',
  x: -6235, z: -5360, angle: 0, level: true,
  arrival: [41, 54, 0.39], aim: [33, 28],
  caption: 'Ashrafi · Chocolate, palm-lined galleries and Wonderland on the third floor',
  aliases: 'Tirazheh Shopping Center Tiraje Mall Tirazhe Tirajeh 1 Wonderland تیراژه یک سرزمین عجایب',
  lots: [[0, 0, 44, 42]],
  solids: [
    [-13.5, -0.5, 29.5, 39.5], [28.5, -32, 12.5, 8], [39.5, -5, 1.5, 19],
    [19.75, 23, 3.75, 9], [39, 17, 3, 3], [28, -22.6, 10, 1.4],
    // Two arcs of glazing leave the sliding doors open towards the southeast.
    [23.9, 29.9, 0.6, 2.1], [25.8, 33.3, 1.6, 1.8], [29.9, 36.6, 3.1, 1.1],
    [40, 33.6, 1.7, 2.6], [42.1, 27, 0.65, 4.7], [40, 21.3, 1.7, 1.7],
    [27, 40, 0.8, 0.8], [42.3, 37, 0.8, 0.8],
    ...rows.flatMap(z => [[22.7, z, 2.8, 1.8], [33.3, z, 2.8, 1.8]]),
  ],
};

const { sin, cos, PI, max, min } = Math;
// Approximate the measured 6 m fall to the side street, keeping the roof,
// gallery rails and drum bands horizontal while the aisle follows the walker.
const grade = (x, z) => -0.075 * z - 0.024 * max(0, z - 16) + 0.037 * min(z + 16, 0)
  - 0.015 * x - 0.019 * max(x - 28, 0) + 0.0007 * max(x - 22, 0) * max(z - 36, 0);

export function draw(b, sign) {
  // The mapped shopping block wraps around the open four-storey court.
  for (const [x, z, w, d] of [[-13.5, -0.5, 59, 79], [28.5, -32, 25, 16],
    [39.5, -5, 3, 38], [19.75, 22, 7.5, 16]]) {
    b.box('slate', x, -6, z, w, 21.8, d);
    b.box('porcelain', x, 15.8, z, w + 0.1, 0.6, d + 0.1);
  }
  for (const x of [-32, -17, -2]) {
    b.box('steel', x, 16.4, -26, 10, 1.7, 8);
    b.box('metal', x, 17, -26, 10.1, 0.63, 8.1);
  }
  // Matching dark spandrels, brass stripes and projecting mullions on the
  // shopping street and BRT elevations. The eastern footway stays outside.
  function frontage(x, z, length, east) {
    const panel = (key, u, y, w, h, d) => east
      ? b.box(key, x, y, z + u, d, h, w) : b.box(key, x + u, y, z, w, h, d);
    panel('glass', 0, -5, length, 20, 0.16);
    for (const y of [2.4, 9.3]) {
      panel('enamelBlue', 0, y, length, 2.7, 0.24);
      for (let i = 0; i <= 3; i++) panel('bronze', 0, y + i * 0.88, length, 0.09, 0.38);
    }
    panel('steel', 0, 14.8, length, 0.38, 0.58);
    for (let i = 0; i < 9; i++) {
      const u = length * ((i + 0.5) / 9 - 0.5);
      panel('slate', u - length / 18, -5, 0.58, 20, 0.81);
      panel('steel', u - length / 18, 2, 0.13, 13, 0.9);
      panel(i % 3 ? 'goldLight' : 'fluorescent', u, 1.88, length / 9 - 0.8, 0.16, 0.53);
      panel('metal', u, -4.8, 0.09, 6.7, 0.28);
    }
  }
  frontage(-13.5, 39, 59, false);
  frontage(41, -13, 54, true);
  b.box('teal', 39, -4, 17, 6, 20, 6);
  for (let y = -2; y <= 16; y += 2) b.box('steel', 39, y, 17, 6.14, 0.09, 6.14);
  b.box('clear', 39, 16, 17, 5.8, 2.6, 5.8);
  for (const x of [36.1, 41.9]) b.box('steel', x, -3, 20, 0.16, 21.6, 0.16);

  // Blue-glass rotunda with the gold-on-charcoal nameboard facing the corner.
  const point = (i, r, y) => [33 + r * sin(i * PI / 16), y, 28 + r * cos(i * PI / 16)];
  const band = (key, i, r, y, h) => b.quad(key, point(i, r, y), point(i + 1, r, y),
    point(i + 1, r, y + h), point(i, r, y + h));
  for (let i = -8; i < 14; i++) {
    const door = i >= 0 && i < 3;
    band('clear', i, 9.6, door ? -0.45 : -5, door ? 2.55 : 7.1);
    band('steel', i, 9.64, -0.53, 0.14);
    if (!door || !i) b.rod('steel', point(i, 9.6, -5), point(i, 9.6, 2.2), 0.064);
    band('glass', i, 9.65, 2.6, 10.6);
    for (const y of [3.8, 9.7]) {
      band('enamelBlue', i, 9.68, y, 2.82);
      for (let j = 0; j < 4; j++) band('honey', i, 9.72, y + j * 0.93, 0.067);
    }
    b.rod('iron', point(i, 9.69, 2.6), point(i, 9.69, 13.2), 0.032, 0.032, 4);
    if (i % 2) {
      b.rod('metal', point(i, 8, 17), point(i, 9.55, 17.68), 0.047);
      const [x, , z] = point(i, 9.55, 17.68);
      b.box('light', x, 17.6, z, 0.34, 0.14, 0.31);
    }
  }
  b.disc('ivory', 33, 28, 1.98, 9.85, 9.85, 0.64, 32);
  b.disc('slate', 33, 28, 13.1, 9.93, 9.93, 1.55, 32);
  b.disc('steel', 33, 28, 14.65, 8.1, 8.1, 2.5, 32);
  b.ring('bronze', 33, 28, 17.18, 8.14, 8.14, 0.22, 32);
  for (const i of [-6, -1, 4, 9, 13]) {
    const [x, , z] = point(i, 9.62, 0);
    b.box('slate', x, -5, z, 0.66, 7.8, 0.66);
    for (const d of [-0.06, 0.06]) b.rod('steel', point(i + d, 9.82, 2.6), point(i + d, 9.82, 13.3), 0.077);
  }
  for (let i = -7; i <= 11; i += 2) {
    const [x, , z] = point(i, 8.3, 0);
    b.disc('light', x, z, 1.92, 0.18, 0.18, 0.05, 8);
  }
  for (const i of [0, 3]) b.rod('bronze', point(i, 9.64, -4.1), point(i, 9.64, -0.5), 0.12);
  for (let i = -1; i < 4; i++) for (let j = 0; j < 15; j++)
    band('iron', i, 9.8, 6.1 + j * 0.29, 0.19);
  const [sx, sy, sz] = point(1.5, 9.94, 8.2);
  sign(sx, sy, sz, 8.2, 3.4, site.fa, site.name, '#19222e', '#ffc24a', 1.5 * PI / 16);

  // Paved approach, contrasting porcelain inlays and paired entrance planters.
  const tile = (x, z, y) => [x, grade(x, z) + y, z];
  for (let z = -24; z < 52; z += 4) for (let x = 16; x < (z < 16 ? 40 : 44); x += 4) {
    const h = 0.17;
    b.quad(z < 36 ? 'porcelain' : 'pavers', tile(x, z, h), tile(x + 4, z, h),
      tile(x + 4, z + 4, h), tile(x, z + 4, h), 1.5, 1.5);
    if (z < 32 && (x === 24 || x === 28))
      b.floor('stoneRose', x + 2, z + 2, 0.38, 0.38, grade(x + 2, z + 2) + 0.21);
  }
  const tread = (i, r) => {
    const [x, , z] = point(i, r, 0);
    return tile(x, z, 0.21 + (12 - r) * 0.05);
  };
  for (let i = -3; i < 6; i++) for (let j = 0; j < 5; j++) {
    const r = 9.5 + j * 0.5;
    b.quad('carved', tread(i, r), tread(i + 1, r), tread(i + 1, r + 0.45), tread(i, r + 0.45));
  }
  for (const [x, z] of [[27, 40], [42.3, 37]]) {
    b.lathe('brick', x, z, grade(x, z), [[0.43, 0], [0.72, 0.89], [0.76, 1], [0, 1]], 10);
    b.ball('leaf', x, grade(x, z) + 1.62, z, 0.85, 0.86);
  }
  const cafe = grade(19.75, 31);
  b.box('umber', 19.75, cafe, 31, 6.3, 1.12, 1.65);
  b.box('clear', 19.75, cafe + 1.12, 31, 6.2, 0.62, 1.55);
  for (let i = 0; i < 9; i++) b.box(i % 2 ? 'brick' : 'stoneRose', 17.2 + i * 0.64, cafe + 1.12, 31.4, 0.5, 0.22, 0.52);
  b.box('cherry', 19.75, 0.37, 31, 7.3, 0.4, 2.3);
  b.floor('goldLight', 19.75, 31, 6.5, 0.18, 0.36);
  sign(19.75, 0.61, 32.2, 6.35, 1.07, 'امیر شکلات', 'Amir Chocolate', '#552423', '#ffe8c9');

  // Gallery bridges, railing glass, ochre columns and coffered skylight.
  b.box('ivory', 27.5, 3.2, 21, 20, 12.8, 14);
  b.floor('ivory', 27.5, 21, 20, 14, 3.2);
  b.floor('clear', 27, -5, 22, 38, 15.85);
  for (const x of [19, 23, 27, 31, 35]) b.box('white', x, 15.54, -5, 0.26, 0.46, 38);
  for (let z = -24; z <= 14; z += 4.75) {
    b.box('white', 27, 15.51, z, 22, 0.51, 0.41);
    b.floor('fluorescent', 27, z, 17, 0.12, 15.5);
    for (const x of [16.4, 37.6]) {
      b.box('stoneRose', x, -2, z, 0.65, 17.9, 0.62);
      if (z >= 14) continue;
      const wall = x < 27 ? 16.09 : 37.91;
      for (const [i, y] of [2.4, 6.5, 10.6, 14.7].entries()) {
        const base = i ? y - 2.7 : -1.9;
        const color = ['cherry', 'teal', 'bronze', 'plum'][(i + (z + 24) / 4.75) % 4];
        b.box('glass', wall, base, z + 2.37, 0.19, y - base, 4.3);
        b.box('steel', wall, base, z + 2.37, 0.25, y - base, 0.07);
        b.box(color, wall, y, z + 2.37, 0.44, 0.64, 4.25);
        b.box('goldLight', wall, y + 0.17, z + 2.37, 0.46, 0.18, 2.35);
      }
    }
  }
  for (const y of [3.8, 7.9, 12]) {
    b.box('ivory', 27, y - 0.65, -21, 22, 0.65, 6);
    b.floor('ivory', 27, -21, 22, 6, y - 0.65);
    b.box('clear', 27, y, -18, 22, 1, 0.08);
    b.box('steel', 27, y + 1, -18, 22, 0.08, 0.1);
    for (const side of [-1, 1]) {
      const x = 27 + side * 9.5, edge = 27 + side * 8;
      b.box('ivory', x, y - 0.65, -2, 3, 0.65, 32);
      b.floor('ivory', x, -2, 3, 32, y - 0.65);
      b.box('clear', edge, y, -2, 0.08, 1, 32);
      b.box('steel', edge, y + 1, -2, 0.1, 0.08, 32);
      b.box('goldLight', edge, y - 0.59, -2, 0.1, 0.075, 32);
    }
  }
  // Palms flank the illuminated islands of merchandise.
  for (const [j, z] of rows.entries()) for (const side of [-1, 1]) {
    const x = 28 + side * 4, palm = x + side * 3, y = grade(x, z);
    b.disc('bronze', palm, z, y - 0.1, 0.9, 0.9, 0.74, 10);
    b.rod('earth', [palm, y, z], [palm, 9.4, z], 0.3, 0.22);
    for (let i = 0; i < 14; i++) {
      const a = i * 2.4, lift = i % 3;
      const leaf = (r, h, s) => [palm + r * cos(a) - s * sin(a), h, z + r * sin(a) + s * cos(a)];
      const l = leaf(1, 9.7 + lift * 0.36, -0.32), r = leaf(1, 9.7 + lift * 0.36, 0.32);
      b.quad('leaf', leaf(0, 9.3, -0.08), l, r, leaf(0, 9.3, 0.08));
      b.quad('leaf', l, leaf(2.4, 8 + lift, -0.03), leaf(2.4, 8 + lift, 0.03), r);
    }
    b.box('umber', x, y - 0.12, z, 2.8, 1.15, 3.1);
    b.box('clear', x, y + 1.03, z, 2.8, 0.53, 3.1);
    for (let i = 0; i < 5; i++) b.box(['honey', 'red', 'jade'][i % 3], x + (i - 2) * 0.5, y + 1.03, z + 1.2, 0.36, 0.3, 0.43);
    for (const dx of [-1.34, 1.34]) for (const dz of [-1.48, 1.48])
      b.box('steel', x + dx, y + 1, z + dz, 0.08, 1.8, 0.08);
    b.box('fluorescent', x, y + 2.65, z, 3, 0.16, 3.3);
    b.box(['plum', 'azure', 'cherry'][j], x, y + 2.81, z, 3.1, 0.22, 3.4);
  }

  // Wonderland's hanging marquee and bowling pins over a row of arcade cabinets.
  for (let i = 0; i < 9; i++) {
    const x = 19 + i * 2, y = grade(x, -22.5);
    b.box(i % 2 ? 'cobalt' : 'plum', x, y, -22.5, 1.48, 2.02, 1.6);
    b.box(i % 3 ? 'azure' : 'goldLight', x, y + 1.12, -21.68, 1.09, 0.67, 0.08);
    b.box('iron', x, y + 0.92, -21.59, 1.46, 0.16, 0.61);
    b.box('red', x + 0.29, y + 1.08, -21.44, 0.14, 0.17, 0.14);
  }
  for (const side of [-1, 1]) for (let j = 0; j < 3; j++) {
    const x = 27 + side * (6 + j * 1.38);
    b.lathe('white', x, -18.8, 12, [[0.36, 0], [0.59, 0.78], [0.22, 1.86],
      [0.3, 2.37], [0.19, 2.62], [0, 2.69]], 9);
    b.disc('red', x, -18.8, 13.72, 0.28, 0.28, 0.2, 9);
  }
  b.box('honey', 27, 11.92, -17.6, 10.7, 3.55, 0.36);
  for (const y of [12, 15.38]) for (let j = -8; j <= 8; j++)
    b.box('light', 27 + j * 0.63, y, -17.4, 0.12, 0.12, 0.12);
  sign(27, 13.7, -17.35, 10.3, 3.2, 'سرزمین عجایب', 'Wonderland', '#132961', '#ffe169');
}
