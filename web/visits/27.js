// OSM node 4420694289 (OpenTehran café pin); scene.pack joins the whole Jomhouri frontage in one outline.
// https://commons.wikimedia.org/wiki/File:Naderi_Cafe3.jpg — reconstructing the old frontage in the framed photo.
// https://commons.wikimedia.org/wiki/Category:Cafe_Naderi — Cafe Naderi.JPG and Naderi1–3: chairs, drapes, pool, portraits.
// Bay dimensions, adjoining street wall and the compact walk-through arrangement of the rooms are approximate.
const tables = [[4, 0.65], [5.4, -2.85], [2.28, -4.1], [5.1, -7.65]];
const sides = [-1, 1];
export const site = {
  name: 'Cafe Naderi', fa: 'کافه نادری', kind: 'food',
  x: 1522, z: 586, angle: -Math.PI + 0.065,
  arrival: [0, 10.76, 0.275], aim: [0, 2.35],
  caption: 'Café glacé at Sadegh Hedayat’s literary haunt on Jomhouri Street, founded in 1927.',
  aliases: 'Naderi Cafe Café Naderi Naderi Hotel Jomhuri کافه رستوران نادری هتل نادری',
  lots: [[-20, -12, 28.5, 15]],
  solids: [[-28, -5.8, 20, 7.2], [0, -10.05, 8, 0.16], [0, -8.48, 2.32, 0.55],
    [0, -21, 1.55, 6.5], ...sides.flatMap(s => [
      [s * 7.85, -4, 0.15, 6.2], [s * 4.6, 2.2, 3.4, 0.22], [s * 1.56, 0.76, 0.36, 1.71],
      [s * 3.64, -5.9, 0.22, 0.22], ...tables.map(([x, z]) => [s * x, z, 1.12, 0.5]),
    ])],
};

// A round-headed fanlight and its concentric stone and timber mouldings.
function arch(b, x, y, z, r, pane) {
  const p = (i, a) => [x + a * Math.cos(i * Math.PI / 16), y + a * Math.sin(i * Math.PI / 16), z];
  for (let i = 0; i < 16; i++) {
    if (!(i % 2)) b.quad(pane, p(0, 0), p(i, r), p(i + 1, r), p(i + 2, r));
    for (const [k, a, d] of [['umber', r, r + 0.06], ['ivory', r + 0.06, r + 0.2]])
      b.quad(k, p(i, a), p(i, d), p(i + 1, d), p(i + 1, a));
    if (pane === 'glass' && i % 2 === 0)
      b.rod('bronze', p(0, 0), p(i, r), 0.024, 0.02, 4);
  }
  b.box('carved', x, y + r - 0.05, z, 0.22, 0.33, 0.14);
}

function glazing(b, x, z, w, n) {
  b.box('earth', x, -0.45, z, w, 1, 0.21);
  b.wall('clear', [x - w / 2, z], [x + w / 2, z], 0.55, 3.35);
  b.box('carved', x, 3.9, z, w, 0.23, 0.32);
  for (const y of [0.55, 3.03, 3.82]) b.box('umber', x, y, z, w, 0.1, 0.16);
  for (let i = 0; i <= n; i++) b.box('earth', x + w * (i / n - 0.5), 0.52, z, 0.078, 3.38, 0.13);
  // Pleated burgundy curtains drawn back on gold ties.
  const v = z > 0 ? z - 0.19 : z + 0.19;
  b.box('cherry', x, 3.49, v, w, 0.4, 0.11);
  for (const s of sides) {
    const edge = x + s * (w / 2 - 0.025);
    const p = (i, h, width) => [edge - s * i * width / 6, h, v + (i % 2) * 0.09];
    for (let i = 0; i < 6; i++) for (const [y, a, h, d] of [[0.52, 0.54, 1.44, 0.23], [1.44, 0.23, 3.6, 0.98]])
      b.quad(i % 2 ? 'cherry' : 'red', p(i, y, a), p(i + 1, y, a), p(i + 1, h, d), p(i, h, d));
    b.box('bronze', edge - s * 0.12, 1.4, v + 0.04, 0.28, 0.085, 0.16);
  }
}

// Low plywood chair backs on bent tubular frames, coffee service and a book left open.
function table(b, x, z, i) {
  b.disc('iron', x, z, 0.18, 0.29, 0.29, 0.04, 8);
  b.rod('iron', [x, 0.2, z], [x, 0.91, z], 0.085, 0.054, 6);
  b.box('umber', x, 0.86, z, 1.14, 0.065, 0.87);
  b.box(i % 2 ? 'bronze' : 'ivory', x, 0.925, z, 1.16, 0.03, 0.89);
  for (const s of sides) {
    const u = x + s * (0.8 + 0.04 * Math.sin(x + s));
    b.box('earth', u, 0.59, z, 0.43, 0.06, 0.45);
    for (const t of sides) {
      const v = z + 0.16 * t;
      b.rod('iron', [u - s * 0.21, 0.17, v], [u - s * 0.14, 0.6, v], 0.022, 0.022, 4);
      b.rod('iron', [u + s * 0.23, 0.17, v], [u + s * 0.15, 0.62, v], 0.022, 0.022, 4);
      b.rod('iron', [u + s * 0.15, 0.62, v], [u + s * 0.25, 1.03, v], 0.022, 0.022, 4);
    }
    b.box('bronze', u + s * 0.245, 0.94, z, 0.055, 0.18, 0.48);
    if (s < 0 && i % 2 === 0) {
      b.box('cherry', x - 0.24, 0.955, z, 0.39, 0.025, 0.27);
      for (const a of sides) b.box('ivory', x - 0.24 + a * 0.09, 0.98, z, 0.168, 0.02, 0.24);
    } else {
      const c = x + s * 0.32;
      b.disc('white', c, z, 0.956, 0.129, 0.129, 0.017, 8);
      b.disc('ivory', c, z, 0.973, 0.072, 0.072, 0.1, 9);
      b.disc('umber', c, z, 1.073, 0.061, 0.061, 0.003, 9);
      b.box('ivory', c, 1, z + 0.081, 0.026, 0.051, 0.058);
    }
  }
  b.rod('bronze', [x, 4.14, z], [x, 3.03, z], 0.018, 0.018, 4);
  b.lathe('bronze', x, z, 2.88, [[0.24, 0], [0.07, 0.16], [0.025, 0.22]], 10);
  b.ball('light', x, 2.86, z, 0.164, 0.135, 0.164, 7);
  b.floor('lampPool', x, z, 4.4, 4.4, 0.196);
}

// Small sepia silhouettes, on the entrance returns and on the green writers' wall.
function portrait(b, x, y, z, turn, i) {
  const p = (u, h, d) => turn ? [x + turn * d, y + h, z - turn * u] : [x + u, y + h, z + d];
  const panel = (k, h, a, t, w, d) =>
    b.quad(k, p(-a, h, d), p(a, h, d), p(w, t, d), p(-w, t, d));
  panel('umber', -0.33, 0.25, 0.33, 0.25, 0);
  panel(i % 3 ? 'ivory' : 'steel', -0.29, 0.21, 0.29, 0.21, 0.008);
  panel(i % 2 ? 'iron' : 'patina', -0.25, 0.19, -0.06, 0.079, 0.015);
  panel('white', -0.19, 0.005, -0.056, 0.055, 0.022);
  panel('cast', -0.07, 0.062, 0.14, 0.108, 0.024);
  panel('stoneRose', -0.049, 0.047, 0.127, 0.093, 0.03);
  panel(i % 2 ? 'iron' : 'metal', 0.07 + (i % 3) * 0.026, 0.108, 0.194, 0.072, 0.036);
  for (const t of sides) {
    const u = 0.041 * t, a = i % 2 ? 0.037 : 0.018;
    b.quad('iron', p(u - a, 0.045, 0.04), p(u + a, 0.045, 0.04),
      p(u + a, 0.06, 0.04), p(u - a, 0.06, 0.04));
  }
}

export function draw(b, sign) {
  b.box('carved', 0, -2.5, -4, 16, 2.66, 12.4);
  b.floor('porcelain', 0, -4, 16, 12.4, 0.17, 2.4);
  b.floor('pavers', 0, 6.46, 16.4, 8.52, 0.115, 3);
  b.box('carved', 0, -0.6, 2.45, 3.5, 0.77, 0.58);
  for (let i = -3; i <= 3; i++) {
    b.floor('earth', i * 2.4, -4, 0.07, 12.4, 0.181);
    if (Math.abs(i) < 3) b.floor('earth', 0, -4 + i * 2.4, 16, 0.07, 0.183);
  }
  b.floor('ivory', 0, -4, 16, 12.4, 4.1);
  b.box('stoneRose', 0, 4.1, -4, 16, 4.32, 12.4);
  for (const y of [4.1, 8.27]) b.box('carved', 0, y, -3.92, 16.23, 0.22, 12.67);
  b.box('brick', 0, 2.48, 2.19, 3.96, 6.69, 0.62);
  b.floor('umber', 0, 2.19, 2.42, 0.62, 2.48);
  b.box('stoneRose', 0, 8.98, 2.15, 2.5, 0.46, 0.57);
  b.box('ivory', 0, 9.39, 2.18, 1.8, 0.19, 0.69);
  arch(b, 0, 2.49, 2.54, 1.31, 'ivory');
  sign(0, 2.83, 2.58, 2.19, 0.76, site.fa, 'CAFE NADERI · 1927', '#fff3d4', '#45231b');
  sign(0, 8.66, 2.56, 3.07, 0.76, 'هتل نادری', 'HOTEL NADERI', '#843527', '#fff1c8');

  // French windows over the door and at the two gabled ends, each opening onto ironwork.
  for (const x of [-6.91, 0, 6.91]) {
    const r = x ? 0.65 : 1.03, z = x ? 2.24 : 2.54, w = 2 * r + 0.58;
    b.box('glass', x, 4.45, z, 2 * r, 2.49, 0.045);
    arch(b, x, 6.94, z + 0.035, r, 'glass');
    for (const t of [-1, 0, 1]) b.box('ivory', x + t * r, 4.4, z + 0.05, t ? 0.14 : 0.06, 2.54, 0.13);
    b.box('ivory', x, 6.87, z + 0.08, 2 * r, 0.085, 0.12);
    b.box('carved', x, 4.15, z + 0.39, w + 0.18, 0.32, 1.16);
    b.floor('cast', x, z + 0.39, w + 0.18, 1.16, 4.147);
    for (const s of sides) {
      const u = x + s * (w / 2 - 0.11);
      b.rod('carved', [u, 3.73, z - 0.05], [u, 4.17, z + 0.68], 0.12, 0.085, 6);
      b.box('bronze', x + s * r * 0.78, 4.5, z + 0.036, r * 0.2, 2.41, 0.018);
    }
    for (let j = -6; j <= 6; j++) b.box('iron', x + j * w / 12, 4.46, z + 0.89, 0.035, 0.8, 0.038);
    for (const y of [4.56, 5.2]) {
      b.box('bronze', x, y, z + 0.89, w, 0.062, 0.072);
      for (const s of sides) b.box('iron', x + s * w / 2, y, z + 0.43, 0.048, 0.06, 0.92);
    }
    if (x) {
      b.quad('brick', [x - 1, 8.4, 2.18], [x + 1, 8.4, 2.18], [x + 0.03, 9.14, 2.18], [x - 0.03, 9.14, 2.18]);
      for (const s of sides) b.rod('ivory', [x, 9.14, 2.29], [x + s, 8.43, 2.29], 0.14, 0.14, 5);
    }
  }
  b.box('teal', 0, -2, -10.04, 5, 6.11, 0.32);
  sign(0, 2.35, -9.83, 1.66, 0.68, 'پاتوق مشاهیر', 'Writers’ Corner', '#f8ead2', '#402d20');
  for (const s of sides) {
    b.box('ivory', 7.85 * s, -2, -4, 0.3, 6.1, 12.4);
    b.box('earth', 7.68 * s, 0.15, -4, 0.07, 0.93, 12.4);
    b.box('bronze', 7.65 * s, 1.08, -4, 0.12, 0.08, 12.4);
    b.box('carved', 3.64 * s, 3.86, -4, 0.47, 0.26, 12.34);
    b.lathe('ivory', 3.64 * s, -5.9, 0.16, [[0.22, 0], [0.22, 0.24], [0.15, 0.31],
      [0.15, 3.46], [0.28, 3.62], [0.28, 3.75]], 10);
    for (let j = 0; j < 5; j++) portrait(b, 7.67 * s, 1.95, -7.8 + 1.86 * j, -s, j);
    glazing(b, 5.1 * s, -10.06, 5.2, 5);
    glazing(b, 4.94 * s, 2.16, 5.52, 6);
    b.box('stoneRose', 1.56 * s, -2, 0.76, 0.72, 6.1, 3.42);
    b.box('ivory', 1.44 * s, 0.14, 2.48, 0.25, 2.37, 0.23);
    b.box('umber', 1.25 * s, 0.15, 2.47, 0.09, 2.37, 0.15);
    for (let i = 0; i < 4; i++) portrait(b, 1.18 * s, 1.77 + 0.14 * (i % 2), 1.83 - i * 0.73, -s, i);
    for (let i = 0; i < 6; i++) portrait(b, s * (1.27 + 0.68 * (i % 2)), 1.56 + 0.78 * (i >> 1), -9.86, 0, i);
    for (const x of [1.99 * s, 5.84 * s]) {
      b.box('stoneRose', x, -2, 2.31, 0.43, 10.71, 0.5);
      for (const y of [0.18, 3.84, 8.22, 8.93]) b.box('carved', x, y, 2.35, 0.57, 0.2, 0.61);
      b.box('ivory', x, 8.53, 2.29, 0.42, 0.48, 0.45);
      b.ball('bronze', x, 9.23, 2.32, 0.16, 0.18, 0.16, 6);
    }
    for (const x of [3.28 * s, 4.57 * s]) {
      b.box('umber', x, 5.01, 2.23, 0.99, 2.15, 0.08);
      b.box('glass', x, 5.09, 2.29, 0.82, 2.01, 0.05);
      b.quad('glass', [x - 0.48, 7.15, 2.3], [x + 0.48, 7.15, 2.3], [x + 0.02, 7.78, 2.3], [x - 0.02, 7.78, 2.3]);
      for (const t of sides) b.rod('ivory', [x + 0.5 * t, 7.14, 2.32], [x, 7.8, 2.32], 0.075, 0.075, 4);
      b.box('ivory', x, 7.09, 2.32, 1, 0.08, 0.09);
      b.box('ivory', x, 5.04, 2.32, 0.055, 2.12, 0.05);
    }
    for (const y of [4.86, 8.57, 9.04]) b.box('ivory', s * 3.92, y, 2.24, 3.52, 0.14, 0.39);
    for (let j = 0; j < 13; j++) b.box('carved', s * (2.38 + j * 0.255), 8.44, 2.25, 0.099, 0.64, 0.13);
    for (const [x, y, z] of [[1.97, 2.11, 2.79], [0.86, 2.16, -9.64]]) {
      b.box('bronze', s * x, y - 0.26, z - 0.11, 0.12, 0.21, 0.3);
      b.ball('light', s * x, y, z, 0.15, 0.18, 0.15, 8);
    }
    tables.forEach(([x, z], i) => table(b, s * x, z, i));
  }

  // Glass pastry case with alternating layers of sponge and cream.
  b.box('umber', 0, 0.16, -8.48, 4.64, 0.92, 1.1);
  b.box('bronze', 0, 1.08, -8.48, 4.75, 0.08, 1.17);
  b.box('clear', 0, 1.16, -8.48, 4.5, 0.61, 0.85);
  for (const y of [1.43, 1.76]) b.box('goldLight', 0, y, -8.48, 4.53, 0.025, 0.88);
  for (let i = -4; i <= 4; i++) for (const y of [1.16, 1.46]) {
    b.disc(i % 2 ? 'earth' : 'honey', i * 0.47, -8.45, y, 0.18, 0.18, 0.125, 8);
    b.disc('ivory', i * 0.47, -8.45, y + 0.125, 0.18, 0.18, 0.035, 8);
  }
  b.box('poolTile', 0, -0.55, -21, 3.1, 0.96, 13);
  b.floor('azure', 0, -21, 2.79, 12.69, 0.424);
  for (const s of sides) for (const z of [-14, -19, -26]) b.tree(5.5 * s, z, 10, 'plane', 0);
  for (let x = -6; x <= 6; x += 3) {
    b.box('glass', x, 5.27, -10.21, 1.53, 1.88, 0.12);
    b.box('ivory', x, 5.17, -10.24, 1.79, 0.11, 0.28);
    b.box('ivory', x, 5.26, -10.27, 0.08, 1.91, 0.07);
  }
  // Keep the rest of the mapped street wall behind the historic corner.
  b.box('carved', -28, -2, -5.8, 40, 8.75, 14.4);
  for (let x = -10; x > -48; x -= 4) {
    b.box('glass', x, 0.17, 1.42, 3.51, 2.68, 0.16);
    b.box('metal', x, 0.17, 1.53, 0.15, 2.68, 0.1);
    b.box(x % 12 === -6 ? 'teal' : 'earth', x, 2.85, 1.55, 3.87, 0.51, 0.57);
    b.box('glass', x, 4.08, 1.42, 2.22, 1.72, 0.12);
    b.box('stoneRose', x, 4.01, 1.52, 0.1, 1.84, 0.13);
  }
}
