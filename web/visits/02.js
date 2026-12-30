// The Ferdowsi head office is already the Bank Melli Museum in cultural-plan.js.
// Foroughi's 1941 Bazaar branch, photographs and plan (heights and ornament estimated):
// https://www.caoi.ir/en/projects/item/375-melli-bank-tehran-bazzar-branch.html
// OSM via data/search.gz (1828,2427) and scene.pack (4,6): T plan on 15 Khordad.
const sides = [-1, 1];
const piers = [-5.04, -1.68, 1.68, 5.04];
const planters = [[17, -.33, .15], [34, -.49, .47], [48, -.57, .81]]; // x, west/east grades
export const site = {
  name: 'Bank Melli Bazaar Branch', fa: 'بانک ملی ایران، شعبه بازار', kind: 'landmark',
  x: 1830, z: 2427, angle: .233, level: true, arrival: [0, 59, .235],
  caption: 'Walk between the tiled piers into Mohsen Foroughi’s curved banking hall of 1941.',
  aliases: 'Bank Melli Iran Tehran Grand Bazaar Sabzeh Meydan Panzdah Khordad بانک ملی بازار سبزه میدان',
  lots: [[0, 0, 20, 38], [0, 20, 65, 12]],
  solids: [
    [0, -38, 8.65, 1.1], [0, -36, 12, 1.1], [0, -34, 14.2, 1.1],
    [0, -31.5, 16.5, 1.6], [0, -28, 18.5, 2.1],
    ...piers.map(x => [x, 31.3, .46, .52]),
    ...sides.flatMap(s => [
      [s * 11.2, -25.3, 7.7, .96], [s * 12.15, -23.4, 7.05, 1.06],
      [s * 13, -4.25, 6.5, 18.45],
      [s * 35.75, 21, 29.25, 7], [s * 52, 11, 13, 3],
      [s * 10.5, 32.9, 2.1, 4.9], [s * 4.9, 28.3, 3.5, .21],
      [s * 29.4, 42, 23.3, .35], [s * 6.3, 42, .6, .6],
      ...planters.map(([x]) => [s * x, 38, 1.35, .85]),
    ]),
  ],
};

function bankingHall(b) {
  // The straight walk ends at a half-round clerestory. Low counters run
  // beneath the cream upper storey; the dark piers mark each teller bay.
  b.box('ivory', 0, 12.8, -2.75, 39, .9, 33.5);
  b.disc('ivory', 0, -19.5, 12.8, 19.5, 19.5, .86, 40);
  b.box('ivory', 0, 12.8, 21.2, 16.8, 2.5, 14.4);
  b.floor('ivory', 0, .6, 16.8, 55.8, 12.79);
  b.box('carved', 0, -3, 3.65, 16.8, 3.43, 62.3);
  b.floor('porcelain', 0, 3.65, 16.76, 62.25, .439, 4);
  const end = (i, r) => [r * Math.cos(i * Math.PI / 20), -19.5 - r * Math.sin(i * Math.PI / 20)];
  for (let i = 0; i < 20; i++) {
    const a = end(i, 7.6), c = end(i + 1, 7.6), p = end(i, 19.5), q = end(i + 1, 19.5);
    b.wall('ivory', p, q, -3, 15.8);
    b.wall('carved', a, c, .4, 10.7);
    b.wall('light', a, c, 11.1, 1.7);
    b.box('bronze', a[0], 11, a[1], .13, 1.8, .13);
    b.wall('glass', end(i + .16, 19.53), end(i + .84, 19.53), 2, 8.6);
  }
  for (const s of sides) {
    b.box('ivory', s * 13.95, -3, -2.75, 11.1, 15.8, 33.5);
    b.box('carved', s * 8, 4.8, 4.35, .8, 6.3, 47.7);
    b.box('light', s * 8, 11.1, 4.35, .76, 1.7, 47.7);
    b.box('bronze', s * 7.58, 4.75, 4.35, .18, .19, 47.7);
    b.box('glass', s * 8, .41, 4.35, .79, 4.34, 47.7);
    b.box('stoneRose', s * 7.4, .4, 2.5, 1.5, .82, 45);
    b.box('patina', s * 7.4, 1.22, 2.5, 1.72, .12, 45.2);
    b.floor('bronze', s * 5.65, 2, .08, 49, .448);
    for (let i = 0; i < 10; i++) {
      const z = i * 4.9 - 19.5;
      b.box('iron', s * 7.4, .42, z, .99, 4.38, .86);
      b.box('bronze', s * 7.69, 11.06, z, .24, 1.74, .19);
      b.box('goldLight', s * 7.56, 4.54, z + 2.45, .2, .13, 3.74);
      b.box('patina', s * 7.6, 6, z + 2.45, .09, .27, .85);
      b.box('bronze', s * 7.2, 1.32, z, 1.16, .1, .95);
      for (const dz of [1.32, 3.58]) b.box('bronze', s * 7.56, 1.3, z + dz, .17, 3.3, .06);
      b.floor('patina', s * 4.35, z, .7, .7, .45);
      if (i < 7) b.wall('glass', [s * 19.52, z + .7], [s * 19.52, z + 3.9], 2, 8.6);
    }
  }
  // Tiered square pendants and the hour marks on the apse.
  for (let z = -17; z < 28; z += 10) {
    b.box('carved', 0, 12.25, z, 5.6, .55, 6.5);
    b.floor('stoneRose', 0, z, 5.6, 6.5, 12.25);
    b.box('bronze', 0, 9.4, z, .09, 3, .09);
    for (let i = 0; i < 3; i++) {
      const w = 1.35 + i * .58;
      b.box('goldLight', 0, 8.55 + i * .4, z, w, .4, w);
      b.box('bronze', 0, 8.48 + i * .4, z, w + .1, .09, w + .1);
      b.floor('light', 0, z, w, w, 8.49 + i * .4);
    }
    b.floor('lampPool', 0, z, 12, 12, .46);
  }
  for (let i = 0; i < 12; i++) {
    const t = i * Math.PI / 6;
    b.box('bronze', 1.6 * Math.sin(t), 6.3 + 1.6 * Math.cos(t), -26.75, .19, .23, .42);
  }
  for (const s of sides) b.rod('umber', [0, 6.4, -26.6], [1.1 * s, 7 + .28 * s, -26.6], .09, .04);
}

function wings(b, s) {
  // Deep, shaded loggias and narrow square windows above the colonnade.
  b.box('ivory', 38.8 * s, -3, 18.9, 52.4, 18.3, 9.8);
  b.box('carved', 52 * s, -3, 11, 26, 18.3, 6);
  b.box('stoneRose', 38.8 * s, -3, 25.9, 52.4, 4.8, 4.2);
  b.box('carved', 38.8 * s, 1.8, 25.9, 52.4, .38, 4.2);
  for (const y of [10.85, 13.52]) {
    b.box('ivory', 38.8 * s, y, 25.9, 52.4, y === 10.85 ? 1.48 : 1.78, 4.2);
    b.floor('carved', 38.8 * s, 25.9, 52.4, 4.2, y);
  }
  for (let i = 0; i < 13; i++) {
    const x = s * (14.2 + 3.2 * i);
    b.box('ivory', x - s * 1.6, 2.18, 27.45, .48, 8.67, .81);
    b.box('carved', x - s * 1.6, 12.33, 25.9, 1.16, 1.19, 4.2);
    for (const y of [2.67, 7.25, 12.33]) {
      b.wall('glass', [x - 1, 23.83], [x + 1, 23.83], y, y > 11 ? 1.19 : 3.04);
      b.box('bronze', x, y, 23.86, .073, y > 11 ? 1.19 : 3.04, .1);
    }
    b.box('glass', x, 2.37, 14, 1.63, 8.2, .08);
  }
  b.box('ivory', s * 55.8, 2.18, 25.9, 3.2, 11.34, 4.2);
  b.box('ivory', s * 63, 2.18, 25.9, 4, 11.34, 4.2);
  b.box('glass', s * 59.2, 2.18, 23.86, 3.6, 11.34, .1);
  b.box('bronze', s * 59.2, 2.18, 23.96, .18, 11.34, .15);
}

function forecourt(b, s) {
  // Stepped fence follows the fall of the street, leaving the gate open.
  for (let i = 0; i < 10; i++) {
    const x = s * (8.6 + 4.6 * i), h = .46 + (s > 0 ? .018 : .009) * x;
    b.box('stoneRose', x, -2, 42, 4.6, 2 + h, .41);
    for (const y of [h, h + .72, h + 1.56]) b.box('patina', x, y, 42, 4.6, .074, .1);
    for (let j = -5; j <= 5; j++) {
      const u = x + j * 4.6 / 11;
      b.wall('iron', [u - .034, 42], [u + .034, 42], h, 1.84);
      b.rod('bronze', [u, h + 1.78, 42], [u, h + 2, 42], .09, .006, 4);
    }
  }
  const x = s * 6.3;
  b.box('stoneRose', x, -2, 42, 1, 4.34, 1);
  b.box('carved', x, 2.34, 42, 1.17, .18, 1.17);
  b.lathe('goldLight', x, 42, 2.52, [[.29, 0], [.48, .79]], 8);
  b.lathe('iron', x, 42, 3.31, [[.58, 0], [.53, .1], [0, .32]], 8);
  for (let i = 0; i < 8; i++) {
    const c = Math.cos(i * Math.PI / 4), t = Math.sin(i * Math.PI / 4);
    b.rod('iron', [x + c * .29, 2.52, 42 + t * .29], [x + c * .49, 3.34, 42 + t * .49], .03, .03, 4);
  }
  for (const [u, west, east] of planters) {
    const h = (s < 0 ? west : east) + .37;
    b.box('carved', s * u, -2, 38, 2.7, 2 + h, 1.7);
    b.floor('leaf', s * u, 38, 2.44, 1.45, h + .01);
    b.tree(s * u, 38, u === 17 ? 10 : 13, 'plane', h + .02);
  }
}

export function draw(b, sign) {
  bankingHall(b);
  const diamond = (k, x, y, z, r, h) => b.quad(k, [x, y - h, z], [x + r, y, z], [x, y + h, z], [x - r, y, z]);
  for (const s of sides) {
    wings(b, s);
    forecourt(b, s);
    b.box('ivory', s * 10.5, -3, 23.6, 4.2, 18.3, 19.2);
    b.box('stoneRose', s * 10.5, -2, 35.4, 4.2, 3.32, 4.8);
    b.box('carved', s * 10.5, 1.32, 35.4, 4.24, .24, 4.9);
    for (let i = 0; i < 10; i++) b.box('carved', s * 10.5, 1.6 + 1.24 * i, 33.21, 4.2, .048, .05);
    b.box('glass', s * 4.9, .43, 28.3, 7, 3.8, .24);
    for (const x of [1.4, 3.4, 5, 6.7]) b.box('bronze', x * s, .43, 28.45, .13, 3.8, .22);
    b.box('goldLight', 1.4 * s, 1.18, 28.58, .08, .93, .12);
    for (const y of [.53, 1.19, 3.58]) b.box('bronze', s * 4.9, y, 28.47, 7, .1, .13);
    for (const x of [2.4, 4.2, 5.85, 7.55]) {
      diamond('bronze', x * s, 2.44, 28.49, .68, 1.14);
      diamond('glass', x * s, 2.44, 28.51, .6, .97);
    }
    b.floor('lampPool', s * 4.8, 41.8, 3, 6, .06);
  }
  b.box('carved', 0, -2, 42, 12.7, 2.04, 9);
  b.floor('pavers', 0, 42, 12.7, 9, .049, 3);
  for (let i = 0; i < 3; i++) b.box('carved', 0, -2, 35.3 + .94 * i, 16.8, 2.32 - i * .12, .98);
  b.box('ivory', 0, 13.25, 30.8, 16.8, 2.05, 4.8);
  b.floor('carved', 0, 30.8, 16.8, 4.8, 13.25);
  b.box('glass', 0, 4.23, 28.3, 16.8, 9.02, .25);
  for (let i = -7; i <= 7; i++) b.box('bronze', i * 1.08, 4.2, 28.47, .07, 8.95, .09);
  for (const y of [4.1, 6.1, 8.3, 10.5, 12.7]) b.box('steel', 0, y, 28.51, 16.8, .09, .1);

  // Four mosaic-faced piers carry three patterned metal spandrels.
  for (const x of piers) {
    b.box('teal', x, .42, 31.3, .86, 12.83, .96);
    b.box('patina', x, .42, 31.3, .94, .64, 1.06);
    for (let i = 0; i < 22; i++) {
      const y = 1.33 + i * .553;
      diamond('ivory', x, y, 31.79, .41, .276);
      diamond(i % 2 ? 'jade' : 'enamelBlue', x, y, 31.803, .23, .164);
      for (const s of sides) diamond('jade', x + .24 * s, y + .27, 31.795, .154, .15);
    }
    for (const s of sides) b.box('bronze', x + .42 * s, 1, 31.78, .046, 12.25, .06);
  }
  for (const x of [-3.36, 0, 3.36]) {
    b.box('slate', x, 4.4, 31.25, 2.52, 1.38, .26);
    for (const y of [4.39, 5.76]) b.box('bronze', x, y, 31.31, 2.53, .1, .36);
    for (let i = -1; i <= 1; i++) {
      diamond('bronze', x + i * .8, 5.14, 31.4, .4, .59);
      diamond('teal', x + i * .8, 5.14, 31.413, .32, .48);
      diamond('goldLight', x + i * .8, 5.14, 31.426, .09, .14);
    }
    b.box('light', x, 12.92, 31.3, 1.7, .33, .54);
    b.floor('light', x, 31.3, 1.7, .54, 12.92);
  }
  b.box('bronze', 0, 15.26, 32.87, 13, 2.09, .3);
  sign(0, 16.32, 33.06, 12.8, 1.89, 'بانک ملی ایران', 'BANK MELLI IRAN', '#fff4d8', '#115759');
  sign(-8.66, 1.47, 42.24, 3.58, 1.16, 'شعبه بازار', 'BAZAAR BRANCH · 1941', '#12383b', '#ffe6ad');
  b.rod('steel', [0, 15.3, 32], [0, 21.6, 32], .085, .053);
  const flag = (i, j) => [i * .5, 21.5 - j * .65 - .04 * i, 32 + .26 * Math.sin(i * 1.36)];
  for (const [j, key] of ['leaf', 'white', 'red'].entries()) for (let i = 0; i < 7; i++)
    b.quad(key, flag(i, j), flag(i + 1, j), flag(i + 1, j + 1), flag(i, j + 1));
}
