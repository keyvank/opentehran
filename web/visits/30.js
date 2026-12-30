// OSM Gol-e Rezaieh (search.gz); the long shared shell starts at 1275,649 in scene.pack.
// https://commons.wikimedia.org/wiki/File:Golerezaeie.jpg — joinery, crown, coloured lights.
// https://commons.wikimedia.org/wiki/File:Wikis.jpg — photo wall, globes and table linen.
// The neighbouring bays, room depth, pictures and place settings are interpretations.
const wings = [[-5.2, 5.6], [14.2, 23.6]];
const tables = [[-1.28, 1.57], [-1.4, -0.75], [1.4, -0.75], [-1.4, -3.1], [1.4, -3.1]];
const sides = [-1, 1];

export const site = {
  name: 'Gol Rezaieh Café', fa: 'کافه رستوران گل رضائیه', kind: 'cafe',
  x: 1282, z: 677, angle: -Math.PI / 2, level: true,
  arrival: [-0.82, 7.25, 0.06], aim: [0.08, 2.9],
  caption: 'Si Tir · Kotlet and coffee under the portraits, a table reserved by the window',
  aliases: 'Gol-e Rezaieh Cafe Gole Rezaieh Gol Rezaei Restaurant 30 Tir کافه گل رضاییه سی تیر کتلت',
  // Only the shared shell's centroid, not the L-shaped building behind it.
  lots: [[9.75, -2, 15, 2.9]],
  solids: [
    ...wings.map(([x, w]) => [x, -2.2, w / 2, 5.3]),
    [0, -6.03, 2.4, 1.47], [-0.79, 2.94, 1.63, 0.16], [2.21, 2.32, 0.22, 0.79],
    ...tables.map(([x, z]) => [x, z, 0.56, 1]),
  ],
};

function block(b) {
  // East elevation: keep even the outermost nosing west of the Si Tir joob.
  for (const [x, w] of wings) b.box('stoneRose', x, -2, -2.25, w, 5.7, 10.5);
  b.box('stoneRose', 9, 3.7, -2.25, 34, 12, 10.5);
  for (const y of [3.7, 15.7]) {
    b.box('earth', 9, y, -2.25, 34.06, 0.14, 10.68);
    b.box('carved', 9, y + 0.14, -2.25, 34.15, 0.19, 10.95);
  }
  for (let i = 0; i < 13; i++) for (const y of [4.97, 8.66, 12.35]) {
    const x = 9 + (i - 6) * 2.6;
    b.box('umber', x, y, 3, 1.74, 2.17, 0.12);
    for (const s of sides) b.wall('glass', [x + 0.06 * s, 3.07], [x + 0.8 * s, 3.07], y + 0.08, 2);
    b.box('earth', x, y + 1.55, 3.08, 1.7, 0.07, 0.06);
    b.box('carved', x, y - 0.1, 3.06, 1.98, 0.12, 0.36);
  }
  for (const x of [-5.2, 5.2, 11.1, 17, 22.9]) {
    b.box('patina', x, -1, 3, 4.89, 4.52, 0.11);
    b.box('steel', x, -0.32, 3.06, 4.6, 3.57, 0.04);
    for (let j = 0; j < 23; j++) b.wall('metal', [x - 2.3, 3.09], [x + 2.3, 3.09], j * 0.14, 0.017);
    b.box('ivory', x, 3.24, 3.09, 4.72, 0.17, 0.22);
  }
}

function entrance(b, sign) {
  b.box('pavers', 0, -0.4, 3.16, 4.75, 0.55, 0.66);
  b.box('umber', 0, 2.62, 2.96, 4.8, 1.08, 0.31);
  for (const x of [-2.27, -0.72, 0.78, 2.27])
    b.box('earth', x, 0.14, 2.94, Math.abs(x) > 2 ? 0.24 : 0.13, 2.55, 0.2);
  for (const y of [1.12, 1.96, 2.59]) b.box('earth', -0.72, y, 2.94, 2.96, 0.1, 0.18);
  b.box('umber', -0.72, 0.15, 2.93, 2.96, 0.98, 0.13);
  for (let i = 0; i < 8; i++) {
    const x = -1.98 + i * 0.36;
    b.box('bronze', x, 0.2, 3, 0.32, 0.88, 0.03);
    b.box('earth', x, 0.23, 3.02, 0.28, 0.82, 0.04);
    b.rod('iron', [x, 0.64, 3.04], [x, 0.64, 3.1], 0.038, 0.016, 8);
  }
  b.wall('clear', [-2.16, 2.93], [0.78, 2.93], 1.2, 1.4);
  for (const s of sides) {
    const a = 0.67 * s, r = 0.54 * s;
    b.quad('ivory', [a, 1.2, 2.8], [0.4 * s, 1.2, 2.8], [r, 1.51, 2.74], [a, 1.51, 2.77]);
    b.quad('ivory', [a, 1.51, 2.77], [r, 1.51, 2.74], [0.32 * s, 2, 2.8], [a, 2, 2.8]);
    b.box('honey', 0.61 * s, 1.47, 2.77, 0.17, 0.047, 0.084);
  }
  const hues = ['teal', 'cobalt', 'jade', 'cherry', 'goldLight', 'enamelBlue'];
  for (let i = 0; i < 10; i++) {
    const x = -2.16 + i * 0.288;
    b.box('bronze', x, 2.05, 2.98, 0.024, 0.54, 0.052);
    for (let j = 0; j < 2; j++)
      b.wall(hues[(i + 3 * j) % 6], [x, 2.96], [x + 0.288, 2.96], 2.05 + j * 0.27, 0.27);
  }
  b.box('bronze', -0.72, 2.305, 2.98, 2.94, 0.025, 0.06);
  b.box('umber', -1.45, 1.28, 2.98, 1.13, 0.59, 0.09);
  sign(-1.45, 1.575, 3.035, 1.04, 0.51, 'کتلت مخصوص', 'House kotlet', '#f7e8ba', '#672218');

  // The right-hand leaf is folded inward, leaving the full doorway usable.
  b.box('umber', 2.11, 0.16, 2.28, 0.09, 0.93, 1.3);
  for (let i = 0; i < 3; i++) for (const y of [0.2, 0.65]) {
    const z = 1.86 + i * 0.42;
    b.box('earth', 2.06, y, z, 0.05, 0.39, 0.36);
    b.rod('iron', [2.04, y + 0.2, z], [1.98, y + 0.2, z], 0.035, 0.015);
  }
  b.wall('clear', [2.1, 1.65], [2.1, 2.93], 1.08, 1.52);
  for (let i = 0; i <= 4; i++) {
    b.box('earth', 2.09, 1.07, 1.65 + i * 0.32, 0.08, 1.55, 0.047);
    b.box('earth', 2.09, 1.06 + i * 0.38, 2.29, 0.09, 0.047, 1.32);
  }
  b.box('bronze', 2.01, 1.04, 1.79, 0.13, 0.048, 0.24);
  for (const y of [2.66, 3.54]) b.box('bronze', 0, y, 3.13, 4.7, 0.06, 0.1);
  sign(0, 3.06, 3.134, 4.44, 0.65, site.fa, 'Le Café de Gole Rezaieh · 1931', '#46251d', '#fff1c1');
  for (let i = -2; i <= 2; i++)
    b.rod('goldLight', [0.052 * i, 3.53, 3.2], [0.08 * i, i ? 3.64 : 3.69, 3.2], 0.016, 0.027, 5);
  for (const s of sides) {
    const x = s * 2.52;
    b.box('iron', x, 2.66, 3.23, 0.08, 0.07, 0.5);
    b.lathe('iron', x, 3.45, 2.56, [[0.185, 0], [0.04, 0.12]], 8);
    b.ball('light', x, 2.46, 3.45, 0.12, 0.16, 0.12, 7);
    b.floor('lampPool', x, 3.99, 2.8, 2.9, 0.13);
  }
}

// Cut-paper profiles in two uneven rows above the dado.
function gallery(b, s) {
  b.wall('ivory', [2.39 * s, -5.4], [2.39 * s, 2.85], 1.3, 2.4);
  b.box('earth', 2.37 * s, 0.14, -1.25, 0.09, 1.26, 8.2);
  b.box('umber', 2.34 * s, 1.37, -1.25, 0.14, 0.07, 8.2);
  for (let i = 0; i < 20; i++) {
    const z = -4.74 + (i % 10) * 0.76, y = (i < 10 ? 1.52 : 2.41) + 0.067 * Math.sin(i * 5);
    const w = 0.59 + 0.078 * Math.cos(i * 7), h = 0.74 + 0.06 * Math.sin(i * 2);
    b.box(i % 3 ? 'umber' : 'bronze', 2.35 * s, y, z, 0.08, h, w);
    let d = 2.31;
    const patch = (key, u, v, a, r, t, shift = 0) => {
      d -= 0.003;
      const p = (m, n) => [s * d, y + h * n, z + w * m];
      b.quad(key, p(u - a, v), p(u + a, v), p(u + shift + r, t), p(u + shift - r, t));
    };
    const ink = i % 2 ? 'slate' : 'umber', face = i % 3 ? 'ivory' : 'stoneRose';
    patch('ivory', 0, 0.05, 0.44, 0.44, 0.95);
    patch(i % 3 ? 'cast' : 'metal', 0, 0.1, 0.38, 0.38, 0.9);
    patch(ink, 0, 0.1, 0.38, 0.32, 0.3);
    patch(ink, 0, 0.3, 0.32, 0.1, 0.44);
    patch(face, 0, 0.27, 0.012, 0.1, 0.45);
    patch(ink, 0, i % 3 ? 0.52 : 0.37, 0.21, 0.18, 0.74);
    patch(ink, 0, 0.74, 0.18, 0.09, 0.82);
    patch(face, 0.025, 0.42, 0.075, 0.15, 0.62, 0.03);
    patch(face, 0.055, 0.62, 0.15, 0.1, 0.71, 0.02);
    if (i % 4 === 1) patch(ink, 0, 0.69, 0.28, 0.3, 0.73);
  }
}

function supper(b, sign, x, z, i) {
  b.disc('iron', x, z, 0.17, 0.07, 0.07, 0.7, 7);
  b.box('ivory', x, 0.8, z, 1.05, 0.13, 0.9);
  b.floor('cherry', x, z, 0.25, 0.9, 0.933);
  for (const s of sides) {
    const seat = z + s * 0.7;
    b.box('iron', x, 0.55, seat, 0.44, 0.08, 0.42);
    b.box('umber', x, 0.63, seat + 0.18 * s, 0.43, 0.45, 0.06);
    for (const a of sides) for (const c of sides)
      b.box('iron', x + 0.17 * a, 0.16, seat + 0.16 * c, 0.037, 0.4, 0.037);
    const u = x - 0.31, v = z + s * 0.26;
    b.disc('white', u, v, 0.931, 0.089, 0.089, 0.012, 10);
    b.lathe('ivory', u, v, 0.943, [[0.033, 0], [0.054, 0.076], [0.046, 0.076]], 10);
    b.disc('umber', u, v, 1.002, 0.048, 0.048, 0.011, 10);
    b.box('white', u + 0.056, 0.97, v, 0.042, 0.032, 0.014);
  }
  if (!i) {
    // Keep the window table set for two; a fountain pen marks the open page.
    b.box('earth', x + 0.08, 0.935, z, 0.33, 0.022, 0.23);
    for (const s of sides) {
      b.box('ivory', x + 0.08 + s * 0.08, 0.957, z, 0.153, 0.019, 0.22);
      for (let j = 0; j < 6; j++) b.floor('cast', x + 0.08 + s * 0.08, z - 0.075 + j * 0.024,
        j === 5 ? 0.065 : 0.112, 0.005, 0.977);
    }
    b.rod('slate', [x + 0.1, 0.981, z - 0.06], [x + 0.22, 0.981, z + 0.06], 0.009);
    b.lathe('teal', x - 0.34, z, 0.93, [[0.048, 0], [0.068, 0.09], [0.02, 0.17], [0.03, 0.2]], 9);
    for (const s of sides) {
      b.rod('leaf', [x - 0.34, 1.12, z], [x - 0.34, 1.36, z + s * 0.059], 0.006);
      b.ball(s > 0 ? 'rose' : 'red', x - 0.34, 1.37, z + s * 0.059, 0.056, 0.062, 0.05, 7);
    }
    b.box('bronze', x + 0.393, 0.93, z, 0.03, 0.17, 0.37);
    sign(x + 0.413, 1.018, z, 0.35, 0.15, 'رزرو', 'Reserved', '#701f1c', '#fff7dc', Math.PI / 2);
  } else {
    b.disc('white', x + 0.17, z, 0.936, 0.23, 0.168, 0.018, 16);
    for (const s of sides) {
      b.disc('bronze', x + 0.11, z + s * 0.061, 0.954, 0.112, 0.056, 0.026, 12);
      b.disc('red', x + 0.277, z + s * 0.046, 0.954, 0.043, 0.043, 0.022, 9);
      b.box('leaf', x + 0.345, 0.954, z + s * 0.024, 0.033, 0.026, 0.092);
    }
  }
  b.rod('iron', [x, 3.63, z], [x, 2.38, z], 0.016);
  b.lathe('cherry', x, z, 2.22, [[0.24, 0], [0.14, 0.17], [0.025, 0.21]], 14, 1, 0.1);
  b.ball('light', x, 2.2, z, 0.113, 0.13, 0.113, 8);
  b.floor('lampPool', x, z, 1.05, 0.9, 0.94);
}

export function draw(b, sign) {
  block(b);
  b.box('porcelain', 0, -2, -1.25, 4.8, 2.17, 8.5);
  for (let i = -4; i <= 4; i++) for (let j = -9; j <= 5; j++) {
    const x = i * 0.51, z = j * 0.51;
    b.quad('slate', [x - 0.08, 0.175, z], [x, 0.175, z - 0.08], [x + 0.08, 0.175, z], [x, 0.175, z + 0.08]);
  }
  b.floor('earth', 0, -1.25, 4.8, 8.5, 3.62);
  for (let j = -5; j <= 2; j++) b.box('umber', 0, 3.49, j, 4.8, 0.14, 0.1);
  b.box('umber', 0, -2, -6.4, 4.8, 5.7, 2.2);
  b.box('cherry', 0, 0.17, -4.99, 4.74, 0.94, 0.72);
  b.box('bronze', 0, 1.11, -4.96, 4.77, 0.07, 0.8);
  for (const y of [1.63, 2.12]) {
    b.box('earth', 0, y, -5.14, 4.5, 0.06, 0.33);
    b.box('goldLight', 0, y - 0.02, -5.02, 4.4, 0.02, 0.035);
    for (let j = -7; j <= 7; j++) b.lathe(['jade', 'bronze', 'teal'][(j + 9) % 3], j * 0.27, -5.11,
      y + 0.06, [[0.062, 0], [0.062, 0.19], [0.022, 0.24], [0.022, 0.32]], 7);
  }
  // Brass urn and a little china pot warming on its chimney.
  b.lathe('bronze', 0.95, -4.78, 1.18, [[0.17, 0], [0.09, 0.11], [0.2, 0.27], [0.2, 0.45],
    [0.14, 0.54], [0.17, 0.56], [0.09, 0.59], [0.09, 0.67]], 16);
  for (const s of sides) b.box('umber', 0.95 + 0.235 * s, 1.52, -4.78, 0.13, 0.05, 0.1);
  b.rod('honey', [0.95, 1.44, -4.61], [0.95, 1.44, -4.46], 0.024);
  b.box('bronze', 0.95, 1.38, -4.46, 0.041, 0.14, 0.041);
  b.ball('ivory', 0.95, 1.95, -4.78, 0.138, 0.117, 0.125, 10);
  b.rod('ivory', [0.85, 1.93, -4.78], [0.72, 2.013, -4.78], 0.045, 0.014);
  b.disc('teal', 0.95, -4.78, 2.04, 0.091, 0.091, 0.031, 10);
  for (const s of sides) gallery(b, s);
  tables.forEach(([x, z], i) => supper(b, sign, x, z, i));
  entrance(b, sign);
}
