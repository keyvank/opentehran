// OpenTehran search: قنادی هانس (1193,-1203) at the west display; scene.pack
// tile 3,-4: north side of Aghili, running from (1158,-1195) to (1263,-1205).
// https://www.hamshahrionline.ir/news/938597 — history and interior photograph:
// https://media.hamshahrionline.ir/d/2025/04/18/4/5168115.jpg
// The street elevation, awning, bakehouse and dimensions are reconstructions.
export const site = {
  name: 'Hans Confectionery', fa: 'قنادی هانس', kind: 'food',
  x: 1196, z: -1205, angle: -0.094952, level: true,
  arrival: [1.25, 10.74, 0.115], aim: [0, 0.85],
  caption: 'Aghili Street · Come early for the cream cakes at this family-run pastry shop.',
  aliases: 'Hans Pastry Shop Shirini Hans Armenian bakery Aghili Aban شیرینی هانس عقیلی آبان',
  lots: [[0, -0.9, 4.45, 2.1], [2.1, -7.5, 2.24, 4.65]],
  solids: [
    [0, -1.95, 4.4, 0.97], [2.1, -7.5, 2.2, 4.6],
    [-4.26, 0, 0.14, 1.04], [4.26, 0, 0.14, 1.04],
    [-2.7, 0.75, 1.7, 0.31], [2.7, 0.75, 1.7, 0.31],
    [-1, 0.26, 0.06, 0.18], [1, 0.26, 0.06, 0.18],
  ],
};

export function draw(b, sign) {
  const box = (k, ...args) => b.box(k, ...args);
  const sides = [-1, 1];
  // The lot narrows to a long kitchen between two existing apartment blocks.
  box('brick', 2.1, -2, -7.5, 4.4, 7.7, 9.2);
  box('carved', 2.1, 5.7, -7.5, 4.5, 0.19, 9.34);
  box('patina', 2.1, 4.59, -2.87, 3.76, 0.8, 0.09);
  for (let i = 0; i < 6; i++)
    box('glass', 0.55 + i * 0.62, 4.65, -2.8, 0.55, 0.67, 0.08);
  b.disc('steel', 3.46, -5.7, 5.89, 0.18, 0.18, 1.12, 12);
  b.lathe('metal', 3.46, -5.7, 6.98, [[0.19, 0], [0.32, 0.14], [0, 0.32]], 12);
  box('stoneRose', 0, -2, -2.79, 8.8, 5.19, 0.26);
  box('patina', 0, -2, -0.94, 8.8, 2.19, 3.96);
  for (let i = 0; i < 14; i++) for (let j = 0; j < 6; j++)
    b.floor((i + j) % 4 ? 'slate' : 'iron', (i - 6.5) * 0.62, (j - 2.5) * 0.62 - 0.82,
      0.611, 0.611, 0.197);
  box('carved', 0, 3.12, -0.94, 8.8, 1.17, 3.96);
  b.floor('ivory', 0, -0.94, 8.8, 3.96, 3.115);
  for (const z of [-2.45, -1.32, -0.19, 0.94]) {
    box('umber', 0, 2.99, z, 8.46, 0.13, 0.13);
    for (const x of [-3.1, -1.3, 1.3, 3.1]) {
      box('bronze', x, 2.93, z, 0.15, 0.07, 0.15);
      b.floor('light', x, z, 0.12, 0.12, 2.925);
    }
  }

  // Cream, sponge and chocolate in section; the two window cakes have
  // piped rosettes and whole berries instead of the smaller counter garnish.
  function cake(x, y, z, r, chocolate, show) {
    const n = show ? 20 : 10, icing = chocolate ? 'umber' : 'white';
    const layer = (key, a, h, w) => b.disc(key, x, z, y + a * r, w * r, w * r, h * r, n);
    layer('ivory', 0, 0.075, 1.12);
    layer(icing, 0.075, 0.69, 1);
    layer(chocolate ? 'earth' : 'stoneRose', 0.29, 0.16, 1.015);
    layer(chocolate ? 'bronze' : 'rose', 0.49, 0.055, 1.012);
    layer(icing, 0.765, 0.09, 1.035);
    const count = show ? 10 : 4;
    for (let i = 0; i < count; i++) {
      const t = i * Math.PI * 2 / count;
      const u = x + 0.73 * r * Math.cos(t), v = z + 0.73 * r * Math.sin(t);
      if (show && i % 2) {
        b.lathe('white', u, v, y + 0.85 * r, [[0.064, 0], [0.05, 0.045], [0, 0.09]], 10, 1, 0.38);
      } else {
        b.rod('red', [u, y + 0.85 * r, v], [u, y + 1.12 * r, v], 0.18 * r, 0.09 * r, 6);
        b.disc('leaf', u, v, y + 1.11 * r, 0.12 * r, 0.09 * r, 0.012, 5);
      }
    }
  }

  // The chamfered stone openings, wood-fronted refrigerators, stainless
  // grilles and stacks of flat white cake boxes follow the interior photo.
  box('carved', 0, 0.19, -1.21, 0.5, 2.61, 0.54);
  box('carved', 0, 2.71, -1.21, 8.4, 0.41, 0.54);
  // Two little pink cupcake prints on the pier between the cases.
  for (const [y, w] of [[1.89, 0.24], [2.26, 0.44]]) {
    box('plum', 0, y - 0.12, -0.925, w, 0.24, 0.04);
    box('rose', 0, y - 0.104, -0.9, w - 0.03, 0.208, 0.018);
    for (const x of w < 0.3 ? [0] : [-0.094, 0.094]) {
      b.quad('honey', [x - 0.04, y - 0.078, -0.88], [x + 0.04, y - 0.078, -0.88],
        [x + 0.06, y, -0.88], [x - 0.06, y, -0.88]);
      b.ball('ivory', x, y + 0.02, -0.881, 0.066, 0.042, 0.012, 6);
      box('cherry', x, y + 0.054, -0.879, 0.025, 0.027, 0.017);
    }
  }
  for (const s of sides) {
    const x = 2.15 * s;
    box('carved', 4.26 * s, -2, -0.94, 0.28, 5.13, 3.96);
    box('carved', 4.08 * s, 0.19, -1.21, 0.14, 2.53, 0.54);
    for (const d of sides) {
      const a = x + d * 1.91, p = a - d * 0.36;
      b.quad('carved', [a, 2.35, -0.934], [p, 2.71, -0.934], [p, 2.78, -0.934], [a, 2.78, -0.934]);
      b.quad('carved', [a, 2.35, -0.934], [p, 2.71, -0.934], [p, 2.71, -1.48], [a, 2.35, -1.48]);
    }
    for (const y of [1.55, 2.08]) {
      box('steel', x, y, -2.4, 3.62, 0.048, 0.5);
      for (let j = 0; j < 5; j++) for (let k = 0; k < 2 + (j + s + 1) % 3; k++) {
        const u = x + (j - 2) * 0.66 + 0.035 * Math.sin(4 * k + j);
        box(k % 2 ? 'ivory' : 'white', u, y + 0.05 + k * 0.108, -2.37, 0.59, 0.1, 0.44);
      }
    }
    box('umber', x, 0.19, -1.4, 3.62, 0.51, 0.78);
    for (let j = -8; j <= 8; j++)
      box('earth', x + j * 0.21, 0.28, -1.005, 0.203, 0.37, 0.026);
    b.wall('clear', [x - 1.8, -0.994], [x + 1.8, -0.994], 0.68, 0.98);
    for (const d of sides) {
      box('steel', x + d * 1.79, 0.66, -1, 0.052, 1, 0.054);
      b.wall('clear', [x + d * 1.79, -1.78], [x + d * 1.79, -1], 0.68, 0.98);
    }
    for (const y of [0.66, 0.98, 1.3, 1.62]) {
      box('steel', x, y, -1, 3.66, 0.035, 0.05);
      b.floor('clear', x, -1.4, 3.58, 0.78, y + 0.028);
    }
    box('fluorescent', x, 1.585, -1.05, 3.53, 0.026, 0.04);
    box('iron', x, 0.68, -1.04, 0.23, 0.94, 0.09);
    for (let j = 1; j < 14; j++) box('steel', x, 0.68 + j * 0.066, -0.986, 0.23, 0.014, 0.02);
    for (let j = 0; j < 4; j++) for (let k = 0; k < 3; k++) {
      const u = x + (j - 1.5) * 0.85, y = 0.69 + k * 0.32;
      if ((j + k + s) % 2) {
        cake(u, y, -1.35, 0.204, j === 1 || j === 2, false);
      } else {
        box('ivory', u, y, -1.36, 0.69, 0.026, 0.52);
        for (let i = -1; i <= 1; i++) for (let m = 0; m < 2; m++) {
          const v = -1.24 - m * 0.23;
          box('stoneRose', u + i * 0.206, y + 0.026, v, 0.18, 0.106, 0.16);
          box('white', u + i * 0.206, y + 0.071, v, 0.184, 0.033, 0.164);
          box(k ? 'umber' : 'honey', u + i * 0.206, y + 0.132, v, 0.18, 0.023, 0.16);
        }
      }
    }
  }

  // Folded glass doors leave a two-metre passage to the counters.
  box('carved', 0, -2, 1.24, 2.32, 2.1, 0.43);
  box('bronze', 0, 0.19, 1, 2.22, 0.02, 0.09);
  for (const s of sides) {
    const x = s * 2.51;
    box('carved', 4.15 * s, -2, 0.91, 0.5, 5.18, 0.43);
    box('umber', x, 0.18, 0.75, 2.87, 0.54, 0.62);
    box('cherry', x, 0.29, 1.073, 2.62, 0.31, 0.04);
    box('bronze', x, 0.68, 0.753, 2.96, 0.065, 0.71);
    b.wall('clear', [x - 1.41, 1.028], [x + 1.41, 1.028], 0.74, 1.94);
    for (const u of [1.075, 3.92]) {
      box('umber', s * u, 0.19, 1, 0.14, 2.61, 0.19);
      box('bronze', s * u, 0.24, 1.106, 0.035, 2.43, 0.036);
    }
    b.wall('clear', [s, 0.12], [s, 1], 0.24, 2.4);
    for (const y of [0.21, 2.59]) box('bronze', s, y, 0.56, 0.07, 0.09, 0.9);
    box('umber', s, 0.22, 0.12, 0.08, 2.45, 0.075);
    box('bronze', 0.944 * s, 1.01, 0.16, 0.058, 0.45, 0.06);
    b.lathe('bronze', x, 0.7, 0.745, [[0.2, 0], [0.066, 0.06], [0.053, 0.15], [0.31, 0.21]], 16);
    cake(x, 0.955, 0.7, 0.279, s > 0, true);
    for (const d of sides) for (let j = 0; j < (d === s ? 3 : 1); j++) {
      const u = x + 0.91 * d, y = 0.745 + j * 0.177;
      box('ivory', u, y, 0.72, 0.49, 0.172, 0.44);
      box('cherry', u, y, 0.72, 0.04, 0.175, 0.448);
      box('red', u, y + 0.119, 0.72, 0.493, 0.032, 0.451);
    }
    box('bronze', s * 4.14, 1.91, 1.19, 0.16, 0.29, 0.23);
    b.ball('light', s * 4.14, 2.16, 1.33, 0.138, 0.18, 0.138, 8);
    b.rod('bronze', [s * 4.14, 2.35, 1.08], [s * 4.14, 2.79, 2.12], 0.026);
  }
  sign(-2.51, 0.455, 1.109, 1.44, 0.29, 'کیک توت فرنگی', 'Strawberry cake', '#90261c', '#fff1cb');
  sign(2.51, 0.455, 1.109, 1.44, 0.29, 'کیک شکلاتی', 'Chocolate cake', '#90261c', '#fff1cb');
  box('umber', 0, 2.64, 0.99, 8, 0.5, 0.2);
  box('goldLight', 0, 2.66, 1.11, 7.9, 0.036, 0.05);
  b.floor('lampPool', 0, -0.02, 7.4, 1.95, 0.206);

  // Ribbed canvas with a scalloped, piped leading edge.
  const edge = [[1.05, 3.18], [1.7, 3.13], [1.99, 3.01], [2.13, 2.79]];
  for (let i = 0; i < 21; i++) {
    const x = (i - 10) * 0.4, key = i % 2 ? 'ivory' : 'cherry';
    for (let j = 1; j < edge.length; j++) {
      const [z, y] = edge[j - 1], [v, h] = edge[j];
      b.quad(key, [x - 0.2, y, z], [x + 0.2, y, z], [x + 0.2, h, v], [x - 0.2, h, v]);
    }
    const p = t => [x - 0.2 * Math.cos(t * Math.PI / 6), 2.69 - 0.105 * Math.sin(t * Math.PI / 6), 2.13];
    for (let j = 0; j < 6; j++) {
      const a = p(j), c = p(j + 1);
      b.quad(key, a, c, [c[0], 2.79, 2.13], [a[0], 2.79, 2.13]);
      b.quad('bronze', a, [a[0], a[1] - 0.022, 2.13], [c[0], c[1] - 0.022, 2.13], c);
    }
  }
  box('bronze', 0, 3.19, 1.085, 8.72, 1.11, 0.2);
  box('ivory', 0, 3.25, 1.194, 8.57, 0.99, 0.046);
  sign(0, 3.745, 1.228, 5.05, 0.982, site.fa, 'HANS CONFECTIONERY', '#fff1d9', '#851f20');
  for (const s of sides) {
    const x = 3.34 * s;
    for (const y of [3.69, 3.78]) box('bronze', x, y, 1.235, 1.33, 0.023, 0.036);
    b.ball('cherry', x, 3.71, 1.285, 0.224, 0.23, 0.087, 10);
    for (const d of sides)
      b.rod('leaf', [x, 3.91, 1.31], [x + d * 0.18, 4.035, 1.33], 0.071, 0.012);
  }
  box('umber', 0, 4.29, -0.85, 8.88, 0.09, 4.2);
  box('carved', 0, 4.38, -0.8, 9, 0.12, 4.38);
}
