// https://commons.wikimedia.org/wiki/File:Cinema_Boulevard.jpg — folded cream panels, ribbon windows, twin hoardings.
// https://commons.wikimedia.org/wiki/Category:Boulevard_Cinema_(Tehran) — 35.707194, 51.392028; adjusted to the two OSM lots west of Hedayati.
// https://fa.wikipedia.org/wiki/سینما_بولوار — former Madaen, Friday screenings, now a conference centre.
// Cinema-era reconstruction; depth, ticket recess, lighting and poster designs are interpretive.
export const site = {
  name: 'Cinema Bolvar', fa: 'سینما بولوار', kind: 'cinema', tour: 'Arts',
  x: -714.8, z: -794.8, angle: Math.PI - 0.08, level: true,
  arrival: [-6.65, 35.6, 0.185], aim: [0, 15.2],
  caption: 'Keshavarz Boulevard · Friday matinees at the former 630-seat cinema',
  aliases: 'Bolvar Cinema Cinema Boulevard Boulevard Cinema Madaen Madayen Keshavarz سینما بلوار سینما مدائن بلوار کشاورز',
  lots: [[4, -1, 7.6, 16.4]],
  solids: [
    [4.75, -3.15, 6.85, 14.25], [0, 11.74, 11.6, 0.64],
    [-8.7, 13.8, 2.9, 1.9], [8.7, 13.8, 2.9, 1.9],
    [-4.56, 13.99, 1.07, 1.68], [-8.7, 16.35, 1.31, 0.46], [5.08, 15.71, 0.4, 0.4],
  ],
};

// Slices of a painted circle, parallel to the street.
function circle(b, key, x, y, z, r) {
  const p = i => [x + r * Math.cos(i * Math.PI / 10), y + r * Math.sin(i * Math.PI / 10), z];
  for (let i = 0; i < 20; i += 2) b.quad(key, [x, y, z], p(i), p(i + 1), p(i + 2));
}

function programme(b, sign) {
  const paint = (key, x, y, w, h, z) => b.wall(key, [x - w / 2, z], [x + w / 2, z], y, h);
  const reel = (x, y, z, r) => {
    circle(b, 'ivory', x, y, z, r);
    for (let i = 0; i < 5; i++) {
      const a = i * Math.PI * 0.4;
      circle(b, 'slate', x + 0.61 * r * Math.cos(a), y + 0.61 * r * Math.sin(a), z + 0.012, 0.23 * r);
    }
    circle(b, 'bronze', x, y, z + 0.014, r * 0.17);
  };
  for (const x of [-4.7, 4.7]) {
    b.box('iron', x, 4.19, 15.92, 6.86, 1.93, 1.08);
    b.box('steel', x, 4.23, 16.46, 6.77, 1.85, 0.06);
    paint(x < 0 ? 'red' : 'teal', x, 4.28, 6.66, 1.75, 16.5);
    b.box('light', x, 6.06, 16.56, 6.66, 0.04, 0.12);
  }
  // The Friday programme: a projector throws the title onto a cone of light.
  b.quad('honey', [-5.62, 4.73, 16.51], [-1.4, 4.29, 16.51], [-1.4, 6.02, 16.51], [-5.62, 5.11, 16.51]);
  paint('slate', -6.73, 4.55, 1.76, 0.81, 16.52);
  paint('umber', -5.75, 4.74, 0.36, 0.38, 16.53);
  for (const x of [-7.15, -6.31]) reel(x, 5.56, 16.54, 0.395);
  sign(-3.36, 5.08, 16.56, 3.35, 0.84, 'صبح‌های جمعه', 'FRIDAY MATINÉES', '#ffbc3b', '#482329', 0);

  // Companion panorama: sunset behind the snowy Alborz and Milad's observation deck.
  circle(b, 'goldLight', 6.96, 5.46, 16.52, 0.43);
  for (const [x, y, w] of [[2.66, 5.45, 1.28], [4.8, 5.93, 1.94], [6.82, 5.25, 1.2]]) {
    b.quad('azure', [x - w, 4.36, 16.54], [x + w, 4.36, 16.54], [x + 0.12, y - 0.08, 16.54], [x, y, 16.54]);
    b.quad('ivory', [x - 0.39, y - 0.34, 16.56], [x, y - 0.2, 16.56], [x + 0.3, y - 0.28, 16.56], [x, y, 16.56]);
  }
  for (let i = 0; i < 22; i++) {
    const x = 1.55 + i * 0.3, h = 0.34 + 0.15 * Math.sin(2.4 * i);
    paint('cobalt', x, 4.28, 0.3, h, 16.58);
    paint(i % 3 ? 'light' : 'jade', x, 4.18 + h, 0.13, 0.042, 16.59);
  }
  paint('slate', 3.12, 4.4, 0.09, 1.02, 16.6);
  paint('slate', 3.12, 5.36, 0.055, 0.55, 16.6);
  b.quad('slate', [3.04, 5.18, 16.61], [3.2, 5.18, 16.61], [3.38, 5.45, 16.61], [2.86, 5.45, 16.61]);
  paint('light', 3.12, 5.4, 0.45, 0.04, 16.62);
  // The small red and orange reel placard on the Hedayati end.
  b.box('cherry', -9.87, 4.17, 16.39, 1.69, 2.02, 0.32);
  b.quad('orange', [-10.7, 4.18, 16.57], [-9.04, 4.18, 16.57], [-9.04, 5.92, 16.57], [-10.7, 4.54, 16.57]);
  reel(-10.06, 5.32, 16.59, 0.51);
  for (let i = 0; i < 6; i++) paint('slate', -10.52 + i * 0.25, 4.29, 0.14, 0.12, 16.61);
}

export function draw(b, sign) {
  // Keep the long, separate building on Hedayati. The hall narrows behind the foyer.
  b.box('brick', 4.75, -2.4, -3.15, 13.7, 14.07, 28.5);
  b.box('cast', 4.75, 11.67, -3.15, 13.7, 0.19, 28.5);
  b.box('stoneRose', 0, -2.4, 11.5, 23.2, 14.38, 0.8);
  for (const z of [-14, -8, -2, 4, 10]) b.box('earth', 11.6, -2, z, 0.21, 13.67, 0.29);
  for (const x of [1, 8.5]) {
    b.box('steel', x, 11.86, 2, 2.6, 1.33, 2.6);
    for (let i = 0; i < 5; i++) b.box('metal', x, 12.02 + i * 0.22, 3.33, 2.25, 0.1, 0.09);
  }
  b.box('umber', 0, 3.98, 13.55, 23.2, 8, 3.5);
  b.floor('patina', 0, 13.55, 23.2, 3.5, 3.98, 2);

  // Each half of the elevation folds back toward the name board. Keep the
  // structural grid visible in the reveals behind the three courses of panels.
  const p = (x, y, d = 0) => [x, y, 15.34 + Math.abs(x) * 0.085 + d];
  const band = (key, l, r, y, h, d) =>
    b.quad(key, p(l, y, d), p(r, y, d), p(r, y + h, d), p(l, y + h, d));
  for (const s of [-1, 1]) {
    const x = s * 11.6;
    band('umber', Math.min(0, x), Math.max(0, x), 3.98, 8, 0);
    b.quad('umber', [x, 3.98, 15.3], p(x, 3.98), p(x, 11.98), [x, 11.98, 15.3]);
    for (const y of [3.98, 11.98]) b.quad('cast', [0, y, 15.3], [x, y, 15.3], p(x, y), p(0, y));
    for (let i = 0; i < 4; i++) {
      const u = s * (1.45 + i * 2.9);
      for (let j = 0; j < 3; j++) {
        const y = 7.69 + j * 1.43;
        band('ivory', u - 1.37, u + 1.37, y, 1.31, 0.085);
        for (const v of [y, y + 1.31])
          b.quad('carved', p(u - 1.37, v), p(u + 1.37, v), p(u + 1.37, v, 0.085), p(u - 1.37, v, 0.085));
        for (const v of [u - 1.37, u + 1.37])
          b.quad('stoneRose', p(v, y), p(v, y, 0.085), p(v, y + 1.31, 0.085), p(v, y + 1.31));
      }
    }
    for (let i = 0; i < 9; i++) {
      const u = s * (0.66 + i * 1.28);
      band('bronze', u - 0.592, u + 0.592, 6.31, 1.3, 0.028);
      band('glass', u - 0.54, u + 0.54, 6.36, 1.2, 0.046);
      band('steel', u - 0.51, u - 0.47, 6.41, 1.08, 0.055);
    }
  }
  b.box('iron', 0, 7.71, 15.76, 6.76, 1.85, 0.8);
  sign(0, 8.63, 16.19, 6.5, 1.53, site.fa, site.name, '#442528', '#ffe6ad', 0);
  for (const y of [7.78, 9.47]) b.box('goldLight', 0, y, 16.17, 6.6, 0.036, 0.06);
  programme(b, sign);

  // Walk under the poster cases to the recessed doors and ribbed ticket booth.
  b.box('carved', 0, -2.3, 14.55, 23.2, 3, 5.5);
  b.floor('cherry', 0, 14.18, 5.8, 3.88, 0.715);
  for (const s of [-1, 1]) {
    b.box('carved', 8.7 * s, -2.4, 13.69, 5.8, 6.38, 3.62);
    b.box('bronze', s * 5.74, 0.71, 14.95, 0.17, 3.27, 1.48);
    b.box('honey', s * 2.75, 0.72, 14.18, 0.045, 0.01, 3.86);
  }
  for (let i = -4; i < 5; i++) {
    const x = i * 1.25;
    b.box('umber', x, 0.7, 12.07, 1.25, 3.28, 0.34);
    b.box('glass', x, 0.87, 12.26, 1.16, 2.92, 0.06);
    b.box('bronze', x, 3.19, 12.32, 1.25, 0.073, 0.08);
    b.box('steel', x, 1.7, 12.35, 1.14, 0.051, 0.09);
    b.box('goldLight', x, 3.88, 14.77, 0.42, 0.1, 0.42);
  }
  b.box('cherry', -4.56, 0.7, 13.98, 2, 3.28, 3.42);
  for (let i = -7; i <= 7; i++) b.box('bronze', -4.56 + i * 0.13, 0.75, 15.71, 0.046, 0.88, 0.06);
  b.box('glass', -4.56, 1.7, 15.71, 1.8, 1.26, 0.06);
  b.box('cast', -4.56, 1.65, 15.81, 2.12, 0.1, 0.43);
  b.box('slate', -4.56, 1.77, 15.76, 0.52, 0.13, 0.06);
  circle(b, 'bronze', -4.56, 2.34, 15.76, 0.155);
  for (let i = -2; i <= 2; i++) b.box('iron', -4.56, 2.33 + i * 0.043, 15.78, 0.21, 0.019, 0.026);
  sign(-4.56, 3.43, 15.75, 1.86, 0.69, 'گیشه', 'TICKETS', '#762820', '#ffeab5', 0);

  // Diamond security grille over the shutter, opposite the little pavement café.
  b.box('steel', 8.7, 0.72, 15.54, 4.83, 3.1, 0.1);
  for (let i = 0; i < 16; i++) b.box('metal', 8.7, 0.8 + i * 0.19, 15.6, 4.8, 0.018, 0.03);
  for (let i = -7; i <= 7; i++) for (const s of [-1, 1]) {
    const a = Math.max(-2.39, 0.52 * i - 1.49), d = Math.min(2.39, 0.52 * i + 1.49);
    const pt = u => [8.7 + u, 2.27 + s * (u - 0.52 * i), 15.65];
    b.rod('iron', pt(a), pt(d), 0.022, 0.022, 5);
  }
  b.box('glass', -8.7, 0.92, 15.52, 4.87, 2.84, 0.08);
  b.box('earth', -8.7, 1.55, 15.67, 4.83, 0.09, 0.26);
  for (const x of [-10.3, -8.7, -7.1]) {
    b.box('metal', x, 3.01, 15.68, 0.025, 0.74, 0.025);
    b.lathe('cherry', x, 15.68, 2.89, [[0.15, 0], [0.049, 0.15]], 10);
    b.ball('goldLight', x, 2.89, 15.68, 0.092, 0.092, 0.092, 6);
    for (const u of [-0.12, 0.12]) b.disc('ivory', x + u, 15.69, 1.64, 0.065, 0.065, 0.12, 8);
  }
  b.wall('clear', [-11.1, 15.85], [-6.3, 15.85], 0.92, 2.84);
  for (const x of [-11.1, -9.5, -7.9, -6.3]) b.box('bronze', x, 0.83, 15.71, 0.08, 3, 0.34);
  b.box('light', -8.7, 3.5, 15.85, 4.69, 0.07, 0.09);
  b.disc('iron', -8.7, 16.35, 0.7, 0.06, 0.06, 0.72, 8);
  b.disc('red', -8.7, 16.35, 1.42, 0.43, 0.43, 0.065, 18);
  for (const s of [-1, 1]) {
    const x = -8.7 + s * 0.87;
    b.box('red', x, 1.13, 16.35, 0.44, 0.08, 0.45);
    b.box('red', x + s * 0.21, 1.21, 16.35, 0.055, 0.39, 0.45);
    for (const d of [-0.16, 0.16]) for (const u of [-0.16, 0.16])
      b.box('metal', x + u, 0.7, 16.35 + d, 0.038, 0.44, 0.038);
  }
  b.lathe('brick', 5.08, 15.71, 0.7, [[0.24, 0], [0.39, 0.52], [0.4, 0.61], [0, 0.61]], 12);
  b.rod('earth', [5.08, 1.28, 15.71], [5.08, 2.3, 15.71], 0.06, 0.035);
  for (const s of [-1, 0, 1]) b.ball('leaf', 5.08 + s * 0.32, s ? 2.13 : 2.52, 15.71, 0.42, 0.53, 0.49, 8);
}
