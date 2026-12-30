// North Sohrevardi at Nikouqadam: scene.pack's L-shaped lot around the Alborz pin.
// https://alborzrest.com/gallery/ — cream columns, teal drapes, crystal lights and napkins.
// https://alborzrest.com/menu/ — the 70 cm fillet for three. Frontage and hall layout inferred.
const sides = [-1, 1];
const tables = [[-8, 2.24], [-4, 2.24], [4, 2.24], [8, 2.24], [-6, -1.08], [6, -1.08]];

export const site = {
  name: 'Alborz Restaurant', fa: 'رستوران البرز', kind: 'food',
  x: 3615, z: -3723, angle: -Math.PI / 2 - 0.04,
  arrival: [-1.6, 15.1, 0.222], aim: [0, 4],
  caption: 'North Sohrevardi · A 70 cm lamb fillet kebab with three plates of rice',
  aliases: 'Chelo Kabab Alborz Chelokabab Elborz Sohravardi Nikouqadam چلوکباب البرز سهروردی شمالی نیکو قدم',
  lots: [[3.6, 3.55, 13.7, 8.9]],
  solids: [
    [13.6, 3.55, 3.6, 8.8], [0, -4, 10, 1.25], [-9.84, 0.8, 0.16, 3.55],
    [0, -2.31, 2.55, 0.47],
    ...sides.flatMap(s => [[5.6 * s, 4.23, 4.4, 0.2], [6 * s, 8.1, 1.28, 0.5]]),
    ...tables.map(([x, z]) => [x, z, 1.18, 0.89]),
  ],
};

function chandelier(b, x, z) {
  b.disc('bronze', x, z, 3.57, 0.52, 0.52, 0.2, 16);
  b.lathe('light', x, z, 3.12, [[0, 0], [0.28, 0.09], [0.44, 0.47]], 16);
  for (let i = 0; i < 16; i++) {
    const t = i * Math.PI / 8, u = x + 0.47 * Math.cos(t), v = z + 0.47 * Math.sin(t);
    b.rod(i % 2 ? 'fluorescent' : 'goldLight', [u, 3.58, v], [u, 3.22 + 0.09 * (i % 2), v], 0.041, 0.014, 4);
  }
}

function table(b, x, z) {
  const served = Math.abs(x) === 4;
  b.box('umber', x, 0.14, z, 0.59, 0.71, 1.16);
  b.box('white', x, 0.52, z, 1.34, 0.41, 1.74);
  // Curved walnut backs, dark upholstered seats, coloured napkins standing in stemware.
  for (const s of sides) for (const t of sides) {
    const p = x + 0.88 * s, q = z + 0.43 * t, u = x + 0.43 * s;
    for (const j of sides) b.box('umber', p, 0.14, q + j * 0.18, 0.35, 0.42, 0.045);
    b.box('iron', p, 0.56, q, 0.45, 0.09, 0.48);
    for (const j of sides)
      b.wall('earth', [p + s * 0.24, q], [p + s * 0.15, q + j * 0.25], 0.61, 0.53);
    b.floor('patina', u, q, 0.415, 0.57, 0.939);
    b.disc('white', u, q, 0.943, 0.171, 0.171, 0.024, 12);
    b.floor('steel', u, q - 0.219, 0.23, 0.027, 0.948);
    if (served && (s < 0 || t < 0)) {
      b.disc('ivory', u, q, 0.967, 0.137, 0.137, 0.063, 10);
      b.disc('honey', u, q, 1.03, 0.077, 0.113, 0.018, 8);
      b.box('lemon', u, 1.048, q, 0.05, 0.023, 0.04);
    } else {
      b.lathe('clear', u, q, 0.965, [[0.052, 0], [0.012, 0.06], [0.063, 0.14]], 6);
      b.rod(s * t < 0 ? 'rose' : 'azure', [u, 1.035, q], [u + s * 0.052, 1.305, q], 0.025, 0.089, 4);
    }
  }
  if (served) {
    // Long oval steel salver: seared fillet, blistered tomatoes, lemon and green chilli.
    b.disc('steel', x, z, 0.934, 0.2, 0.515, 0.034, 16);
    for (let i = 0; i < 10; i++)
      b.box(i % 3 ? 'earth' : 'umber', x - 0.045, 0.968, z - 0.315 + i * 0.07, 0.16, 0.056, 0.068);
    for (let i = -2; i <= 2; i++) {
      b.disc('red', x + 0.103, z + i * 0.091, 0.969, 0.046, 0.046, 0.065, 8);
      b.disc('umber', x + 0.108, z + i * 0.091, 1.034, 0.024, 0.015, 0.003, 5);
    }
    b.rod('leaf', [x - 0.09, 0.99, z + 0.37], [x + 0.07, 0.99, z + 0.41], 0.028, 0.006);
    b.disc('lemon', x, z - 0.405, 0.968, 0.05, 0.05, 0.026, 8);
    // Sumac shaker and a small bottle of doogh.
    b.disc('cherry', x - 0.09, z + 0.66, 0.93, 0.042, 0.042, 0.122, 8);
    b.disc('steel', x - 0.09, z + 0.66, 1.052, 0.043, 0.043, 0.028, 8);
    b.lathe('white', x + 0.065, z - 0.66, 0.93, [[0.052, 0], [0.055, 0.16], [0.026, 0.216]], 8);
    b.disc('cobalt', x + 0.065, z - 0.66, 1.146, 0.027, 0.027, 0.024, 8);
  } else {
    b.disc('teal', x, z, 0.93, 0.058, 0.058, 0.15, 8);
    b.rod('leaf', [x, 1.08, z], [x + 0.094, 1.36, z], 0.014);
    b.disc('red', x + 0.094, z, 1.32, 0.087, 0.047, 0.085, 6);
  }
}

function diningRoom(b, sign) {
  b.box('stoneRose', 0, -2, -0.45, 20, 2.117, 9.6);
  b.floor('porcelain', 0, 0.8, 19.9, 7.1, 0.14, 2.2);
  b.floor('ivory', 0, 0.8, 20, 7.1, 3.74);
  b.box('umber', 0, 0.1, -4, 20, 3.65, 2.5);
  b.box('carved', -9.84, 0.1, 0.8, 0.32, 3.65, 7.1);
  for (let x = -9; x <= 9; x += 2) {
    b.box('earth', x, 0.18, -2.74, 1.955, 3.4, 0.07);
    b.box('bronze', x, 3.39, -2.62, 2, 0.16, 0.19);
    b.box('goldLight', x, 3.35, -2.6, 1.96, 0.04, 0.13);
  }
  // Alborz's cold buffet: steel bowls under a glass sneeze guard.
  b.box('patina', 0, 0.14, -2.31, 4.98, 0.9, 0.84);
  b.box('steel', 0, 1.04, -2.31, 5.1, 0.07, 0.94);
  b.box('clear', 0, 1.63, -2.29, 5.04, 0.04, 0.89);
  for (const s of sides) {
    b.box('bronze', s * 2.39, 1.11, -2.25, 0.045, 0.57, 0.045);
    for (const [i, key] of ['leaf', 'ivory', 'red', 'jade'].entries()) {
      const x = (0.3 + i * 0.6) * s;
      b.disc('steel', x, -2.24, 1.11, 0.274, 0.25, 0.105, 10);
      b.disc(key, x, -2.24, 1.215, 0.236, 0.219, 0.022, 10);
      b.rod('steel', [x, 1.24, -2.25], [x + 0.11, 1.34, -1.94], 0.016);
    }
  }
  sign(0, 2.58, -2.66, 3.8, 0.89, 'بوفه سالاد', 'Salad buffet', '#40241e', '#ffedca');
  for (const [x, z] of tables) table(b, x, z);
  for (const x of [-8, -4, 0, 4, 8]) chandelier(b, x, 1.48);
}

function windowBay(b, x, z, y, w) {
  b.box('bronze', x, y, z, w, 2.84, 0.21);
  b.box('glass', x, y + 0.09, z + 0.1, w - 0.18, 2.66, 0.08);
  for (const s of sides) {
    b.box('patina', x + s * w * 0.27, y + 0.08, z + 0.15, 0.068, 2.67, 0.1);
    b.box('goldLight', x + s * w * 0.371, y + 2.54, z + 0.16, w * 0.16, 0.05, 0.05);
  }
  b.box('bronze', x, y + 2.21, z + 0.14, w, 0.063, 0.12);
  b.box('carved', x, y - 0.11, z + 0.07, w + 0.22, 0.14, 0.47);
}

export function draw(b, sign) {
  diningRoom(b, sign);
  // Two-storey stone hall and the taller return towards Sohrevardi.
  b.box('ivory', 0, 3.74, -0.45, 20, 5.66, 9.6);
  b.box('carved', 13.6, -2, 3.55, 7.2, 12.6, 17.6);
  for (const [x, z, w, d, h] of [[0, -0.45, 20, 9.6, 9.4], [13.6, 3.55, 7.2, 17.6, 10.6]]) {
    b.box('bronze', x, h - 0.46, z, w + 0.27, 0.18, d + 0.34);
    b.box('ivory', x, h - 0.29, z, w + 0.54, 0.4, d + 0.68);
    b.box('patina', x, h + 0.11, z, w + 0.35, 0.09, d + 0.51);
    b.box('cast', x, 3.72, z, w + 0.31, 0.38, d + 0.42);
  }
  for (const x of [-8, -4, 0, 4, 8]) windowBay(b, x, 4.37, 5.62, 3.43);
  for (const x of [11.87, 15.33]) for (const y of [0.73, 6.43]) windowBay(b, x, 12.37, y, 3.04);
  for (const [x, z] of [[-10, -2.95], [-10, 1.8], [10, 6.35], [10, 10.32]])
    for (const y of [0.82, 5.65]) {
      b.box('bronze', x, y, z, 0.19, 2.71, 3.31);
      b.box('glass', x - 0.09, y + 0.11, z, 0.09, 2.49, 3.09);
      b.box('patina', x - 0.14, y, z, 0.06, 2.71, 0.08);
    }
  sign(13.6, 5.13, 12.43, 6.4, 1.44, site.fa, site.name, '#73201c', '#fff2ca');

  // Dining windows with pleated curtains drawn back from the tables.
  for (const x of [-8, -4, 4, 8]) {
    b.wall('clear', [x - 2, 4.23], [x + 2, 4.23], 0.42, 3.31);
    b.box('patina', x, 0.1, 4.24, 4, 0.34, 0.31);
    b.box('teal', x, 3.42, 4.02, 4, 0.19, 0.18);
    for (const s of sides) for (let i = 0; i < 5; i++) {
      const fold = (j, y, w) => [x + s * (1.84 - j * w), y, 4.03 - 0.079 * (j % 2)];
      const key = i === 4 ? 'bronze' : 'teal';
      b.quad(key, fold(i, 3.45, 0.165), fold(i + 1, 3.45, 0.165), fold(i + 1, 1.21, 0.05), fold(i, 1.21, 0.05));
      b.quad(key, fold(i, 1.21, 0.05), fold(i + 1, 1.21, 0.05), fold(i + 1, 0.41, 0.11), fold(i, 0.41, 0.11));
    }
  }
  for (const x of [-9.81, -6, -2, 2, 6, 9.81]) {
    b.box('carved', x, 0.1, 4.24, 0.37, 3.63, 0.43);
    b.disc('stoneRose', x, 4.24, 3.45, 0.34, 0.34, 0.27, 12);
    b.box('bronze', x, 0.1, 4.25, 0.46, 0.6, 0.52);
    b.box('patina', x, 1.89, 4.5, 0.19, 0.89, 0.14);
    b.box('light', x, 2.03, 4.57, 0.135, 0.61, 0.09);
  }
  // Open double doors below a projecting lacquered marquee.
  b.box('bronze', 0, 3.25, 4.24, 3.7, 0.49, 0.19);
  b.box('bronze', 0, 0.128, 4.23, 2.4, 0.048, 0.15);
  for (const s of sides) {
    b.wall('clear', [s * 1.2, 4.23], [s * 1.86, 4.23], 0.15, 3.35);
    b.box('bronze', s * 1.23, 0.14, 4.25, 0.07, 3.37, 0.12);
    for (const y of [1.05, 1.65]) b.box('bronze', s * 1.36, y, 4.28, 0.05, 0.04, 0.14);
    b.box('honey', s * 1.36, 1.02, 4.35, 0.039, 0.7, 0.045);
    b.rod('bronze', [s * 3.64, 5.92, 4.37], [s * 3.64, 5.05, 6.05], 0.045);
  }
  b.box('umber', 0, 3.33, 5.26, 8.46, 0.26, 2.04);
  b.floor('patina', 0, 5.26, 8.46, 2.04, 3.33);
  for (let x = -3; x <= 3; x++) b.disc('light', x, 5.78, 3.25, 0.092, 0.092, 0.081, 8);
  b.box('cherry', 0, 3.58, 6.12, 8.38, 1.62, 0.24);
  for (const y of [3.52, 5.18]) b.box('goldLight', 0, y, 6.15, 8.49, 0.054, 0.32);
  sign(-0.88, 4.38, 6.29, 6.11, 1.47, 'چلوکباب البرز', site.name, '#8a241c', '#fff4d6');
  // Three platter bearers on the restaurant's tricolour cartouche.
  for (const [i, key] of ['umber', 'cherry', 'bronze'].entries()) {
    const x = 2.61 + i * 0.53;
    b.box(key, x, 3.69, 6.26, 0.53, 1.38, 0.06);
    b.quad('ivory', [x - 0.2, 3.8, 6.31], [x + 0.1, 3.8, 6.31], [x - 0.03, 4.57, 6.31], [x - 0.17, 4.57, 6.31]);
    b.ball('ivory', x - 0.09, 4.73, 6.32, 0.107, 0.128, 0.04, 6);
    b.rod('ivory', [x - 0.09, 4.29, 6.33], [x + 0.16, 4.58, 6.33], 0.044, 0.027, 5);
    b.box('light', x + 0.15, 4.57, 6.33, 0.23, 0.037, 0.05);
  }
  b.box('cast', 0, -0.6, 7.25, 19.96, 0.7, 5.8);
  b.floor('pavers', 0, 7.25, 19.96, 5.8, 0.123, 3.25);
  b.floor('cherry', 0, 6.94, 2.28, 5.43, 0.158);
  for (let i = -2; i <= 2; i++) {
    const z = 6.94 + i * 1.02;
    for (const [key, r, h] of [['honey', 0.48, 0.165], ['cobalt', 0.38, 0.17], ['ivory', 0.14, 0.175]])
      b.quad(key, [-1.4 * r, h, z], [0, h, z + r], [1.4 * r, h, z], [0, h, z - r]);
  }
  b.floor('lampPool', 0, 5.46, 6, 5, 0.182);
  for (const s of sides) {
    for (const x of [0.92, 1.06]) b.floor('honey', x * s, 6.94, 0.042, 5.43, 0.168);
    b.box('patina', 6 * s, 0.12, 8.1, 2.56, 0.49, 1);
    b.box('ivory', 6 * s, 0.6, 8.1, 2.64, 0.08, 1.06);
    for (const i of [-1, 0, 1]) b.tree(6 * s + i * 0.78, 8.1, i ? 0.89 : 2.12, i ? 'hedge' : 'cypress', 0.68);
  }
}
