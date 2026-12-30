// https://www.google.com/maps?cid=11683135842011986691 — 33 Fallahpour, 35.703529, 51.4160242.
// https://www.cafeyab.com/guide/cafe-diamond — photos 4–6 (street), 1/20 (arches),
// 3/17 (court), 7/16 (coffee). Dimensions, garden layout and signs are interpretations.
// scene.pack (3,-2): replace the roof centred at 1449,-395; face Fallahpour to the south.
const sides = [-1, 1];
const tables = [[-5, 6.35], [1, 6.35], [8.14, 5], [8.14, 1.25], [8.14, -2.5], [5, -6.2]];

export const site = {
  name: 'Cafe Diamond', fa: 'کافه دیاموند', kind: 'cafe',
  x: 1450.19, z: -391.54, angle: -0.07776, arrival: [0.4, 20.25, 0.21], aim: [-2, 8.15],
  caption: 'Look for the pointed brick arch above the balcony of this former photo studio, then step into the courtyard.',
  aliases: 'Diamond Cafe Diamond Café Villa Nejatollahi Fallahpour کافه دایموند کافه دایمند فلاح‌پور ویلا نجات‌اللهی',
  lots: [[-0.8, -3.5, 10.6, 5.8]],
  solids: [
    [-2, -4.25, 5.2, 4.45], [-7.03, 4, 0.17, 3.8], [3.03, 1.8, 0.17, 1.6], [3.03, 6.6, 0.17, 1.2],
    [-5, 8.05, 2.2, 0.25], [1, 8.05, 2.2, 0.25], [-2, 1.75, 2.75, 0.38],
    [3.93, 8.05, 0.73, 0.25], [8.25, 8.05, 1.45, 0.25], [9.56, -0.2, 0.14, 8.5],
    [6.4, -8.56, 3.2, 0.14], [5, -1.35, 0.78, 1.6],
    ...tables.map(([x, z]) => [x, z, 0.48, 0.99]),
  ],
};

function coffee(b, x, z, y) {
  b.disc('porcelain', x, z, y, 0.114, 0.114, 0.014, 8);
  b.lathe('white', x, z, y, [[0.037, 0.014], [0.061, 0.056], [0.065, 0.102], [0.056, 0.102]], 7);
  b.disc('earth', x, z, y + 0.09, 0.058, 0.058, 0.006, 7);
  b.floor('ivory', x, z, 0.049, 0.023, y + 0.097);
  b.rod('white', [x + 0.046, y + 0.046, z], [x + 0.098, y + 0.068, z], 0.011, 0.01, 4);
  b.rod('white', [x + 0.098, y + 0.068, z], [x + 0.06, y + 0.09, z], 0.01, 0.011, 4);
}

function table(b, x, z) {
  const wood = x > 3 ? 'iron' : 'umber';
  b.lathe('iron', x, z, 0.15, [[0.28, 0], [0.24, 0.05], [0.045, 0.11], [0.045, 0.73]], 8);
  b.disc('earth', x, z, 0.865, 0.47, 0.47, 0.06, 16);
  for (const s of sides) {
    coffee(b, x + s * 0.085, z + s * 0.235, 0.925);
    const chair = z + s * 0.73;
    b.disc(wood, x, chair, 0.57, 0.223, 0.21, 0.053, 9);
    for (const a of sides) for (const d of sides)
      b.rod(wood, [x + a * 0.18, 0.15, chair + d * 0.17], [x + a * 0.14, 0.6, chair + d * 0.13], 0.019, 0.023, 4);
    const bent = (t, y) => [x + 0.217 * Math.cos(t), y, chair + s * 0.227 * Math.sin(t)];
    for (let i = 0; i < 6; i++) {
      const t = i * Math.PI / 6, u = t + Math.PI / 6;
      b.quad(wood, bent(t, 0.78), bent(u, 0.78), bent(u, 1.008), bent(t, 1.008));
      b.rod(wood, bent(t, 1.01), bent(u, 1.01), 0.022, 0.022, 4);
      if (i % 2) b.rod(wood, bent(t, 0.59), bent(t, 0.8), 0.018, 0.018, 4);
    }
  }
}

export function draw(b, sign) {
  const box = (...args) => b.box(...args);
  const face = (k, x, y, z, w, h) => b.wall(k, [x - w / 2, z], [x + w / 2, z], y, h);
  // The deep upper reveals have a lighter running bond than the shopfront.
  function bond(x, y, w, h, deep = false) {
    box(deep ? 'stoneRose' : 'brick', x, y, deep ? 7.85 : 8.05, w, h, deep ? 0.9 : 0.5);
    const key = deep ? 'bronze' : 'stoneRose';
    for (let i = 1; i * 0.13 < h; i++) {
      const v = y + i * 0.13;
      if (v < 0.15) continue;
      face(key, x, v, 8.31, w, 0.016);
      for (let u = i % 2 ? 0.19 : 0.38; u < w - 0.01; u += 0.38)
        face(key, x - w / 2 + u, v - 0.114, 8.31, 0.015, 0.114);
    }
  }
  function flowers(x, y, z, w) {
    box('cherry', x, y, z, w, 0.14, 0.21);
    for (let i = 1; i < w * 12; i++) {
      const u = x - w / 2 + i / 12;
      face('brick', u, y + 0.01, z + 0.11, 0.052, 0.16);
      face('leaf', u, y + 0.135, z + 0.02 * Math.sin(i), 0.108, 0.102 + 0.062 * Math.sin(2 * i));
      if (i % 4 === 1) face('rose', u, y + 0.24, z + 0.032, 0.06, 0.055);
    }
  }
  function pendant(x, y, z, top) {
    box('iron', x, y, z, 0.02, top - y, 0.02);
    b.lathe('iron', x, z, y, [[0.215, 0], [0.155, 0.117], [0.01, 0.19]], 8);
    b.lathe('goldLight', x, z, y, [[0, -0.04], [0.214, 0]], 8);
  }

  box('cast', 1.25, -0.24, 0.9, 17.1, 0.38, 19.3);
  b.floor('pavers', 1.25, 0.9, 17.1, 19.3, 0.15, 3);
  b.tree(-7.12, 9.65, 4.7, 'plane', 0.15);
  b.floor('porcelain', -2, 4.12, 10.25, 8.25, 0.18, 2.3);
  box('brick', -2, -2, -4.25, 10.4, 6.16, 8.9);
  box('brick', -2, 4.16, -0.55, 10.4, 4.72, 15.9);
  b.floor('ivory', -2, 4.12, 10.4, 8.2, 4.15);
  for (const [x, z, d] of [[-7.03, 4, 7.6], [3.03, 1.8, 3.2], [3.03, 6.6, 2.4]]) {
    box('ivory', x, -2, z, 0.34, 6.16, d);
    box('patina', x, 0.15, z, 0.37, 1.03, d - 0.02);
  }
  box('stoneRose', 3.03, 2.92, 4.4, 0.34, 1.24, 2);
  // Two plate-glass rooms, rolled canvas blinds and the recessed upstairs sashes.
  for (const s of sides) {
    const x = -2 + 3 * s;
    for (const d of [1.2, 4.8]) bond(-2 + d * s, -0.08, 0.8, 3.18);
    bond(x, -0.08, 2.8, 0.74);
    box('carved', x, 0.13, 8.08, 4.4, 0.23, 0.51);
    face('clear', x, 0.65, 8.04, 2.8, 2.46);
    box('umber', x, 0.625, 8.14, 2.85, 0.065, 0.51);
    flowers(x, 0.69, 8.2, 2.62);
    b.rod('ivory', [x - 1.58, 3.1, 8.46], [x + 1.58, 3.1, 8.46], 0.068);
    for (const d of sides) box('umber', x + d * 1.37, 0.66, 8.05, 0.065, 2.45, 0.11);
    bond(-2 + s * 1.36, 4.16, 1.44, 3.36, true);
    bond(-2 + s * 4.56, 4.16, 1.28, 3.36, true);
    bond(x, 4.16, 1.84, 0.84, true);
    face('glass', x, 5, 7.42, 1.84, 2.52);
    for (const d of [-0.88, 0, 0.88]) box('umber', x + d, 5, 7.47, 0.08, 2.52, 0.11);
    for (const h of [5, 7.04, 7.47]) box('earth', x, h, 7.48, 1.86, 0.08, 0.1);
    b.floor('bronze', x, 7.85, 1.84, 0.9, 7.515);
    pendant(x, 6.88, 7.9, 7.52);
    flowers(x, 5, 8.11, 1.72);
    for (const d of [1.01, 4.68]) {
      const u = -2 + s * d;
      box('bronze', u, 4.16, 8.34, 0.18, 4.72, 0.1);
      box('stoneRose', u, 8.51, 8.38, 0.37, 0.4, 0.15);
      box('goldLight', u, 4.61, 8.4, 0.155, 0.074, 0.095);
      face('lampPool', u, 4.14, 8.455, 1, 2.45);
    }
    box('earth', -2 + 0.78 * s, 0.14, 8.19, 0.105, 2.86, 0.33);
    for (let i = 0; i < 6; i++)
      box('stoneRose', -2 + s * (0.587 - i * 0.107), 6.94 + i * 0.096, 7.85, 0.108, 0.58 - i * 0.096, 0.9);
  }
  bond(-2, 7.52, 10.4, 1.36, true);
  for (const h of [7.95, 8.07, 8.78]) box('bronze', -2, h, 8.36, 10.48, 0.067, 0.15);
  for (let i = 0; i < 16; i++) for (const s of sides) {
    const x = -6.875 + 0.65 * i;
    const u = x + s * 0.325;
    b.quad('brick', [x, 8.22, 8.35], [u, 8.62, 8.35], [u, 8.72, 8.35], [x, 8.32, 8.35]);
  }
  box('cast', -2, 8.88, -0.14, 10.65, 0.11, 17.35);
  face('glass', -2, 4.16, 7.42, 1.28, 3.36);
  for (const x of [-2.6, -2, -1.4]) box('umber', x, 4.16, 7.46, 0.08, 3.36, 0.1);
  box('earth', -2, 3.1, 8.05, 10.4, 1.06, 0.63);
  for (let i = 0; i < 10; i++) face('umber', -2, 3.12 + i * 0.11, 8.37, 10.4, 0.013);
  box('umber', -2, 2.79, 8.05, 1.6, 0.31, 0.5);
  sign(-2, 3.52, 8.39, 2.65, 0.68, site.fa, site.name, '#35201a', '#ffedca');
  box('brick', -2, 4.1, 8.47, 3.12, 0.32, 1.08);
  box('carved', -2, 4.42, 8.48, 3.26, 0.09, 1.18);
  box('umber', -2, 5.26, 8.95, 2.98, 0.075, 0.085);
  for (let i = -5; i <= 5; i++)
    b.lathe('umber', -2 + i * 0.29, 8.95, 4.5, [[0.052, 0], [0.026, 0.24], [0.057, 0.51], [0.035, 0.78]], 4);
  for (const x of [-3.45, -0.55]) box('umber', x, 5.26, 8.6, 0.085, 0.075, 0.71);

  // Marble dados, plaster arches and a pour-over bar visible through the front door.
  for (const x of [-5, -2, 1]) {
    for (let i = 0; i < 12; i++) {
      const p = t => [x + 1.32 * Math.cos(t), 2.23 + 1.16 * Math.sin(t), 0.28];
      const a = p(i * Math.PI / 12), c = p((i + 1) * Math.PI / 12);
      b.quad('ivory', a, c, [c[0], 4.16, 0.28], [a[0], 4.16, 0.28]);
    }
    for (const z of [2.4, 6.35]) pendant(x, 2.78, z, 4.16);
    b.floor('lampPool', x, 5.3, 4, 6, 0.193);
  }
  for (const x of [-6.5, -3.5, -0.5, 2.5]) box('carved', x, 0.16, 0.3, 0.36, 4, 0.34);
  box('earth', -2, 0.17, 1.75, 5.4, 0.96, 0.67);
  for (let i = 0; i < 36; i++) face('umber', -4.625 + 0.15 * i, 0.22, 2.09, 0.03, 0.91);
  box('patina', -2, 1.13, 1.75, 5.56, 0.092, 0.77);
  for (const x of [-5, 1]) for (const y of [1.59, 2.15]) {
    box('umber', x, y, 0.4, 2.26, 0.08, 0.38);
    face('goldLight', x, y - 0.023, 0.5, 2.14, 0.023);
    for (let i = -3; i <= 3; i++)
      b.lathe(i % 2 ? 'ivory' : 'teal', x + i * 0.26, 0.4, y + 0.08, [[0.069, 0], [0.085, 0.14]], 6);
  }
  sign(-2, 2.49, 0.31, 2.19, 0.69, 'قهوهٔ دمی', 'Pour-over coffee', '#293536', '#fce7bc');
  for (const x of [-3.94, -3.5, -1.53]) {
    coffee(b, x, 1.93, 1.222);
    b.lathe('clear', x, 1.6, 1.222, [[0.11, 0], [0.069, 0.18], [0.145, 0.32]], 9);
    b.disc('umber', x, 1.6, 1.225, 0.1, 0.1, 0.076, 9);
    b.disc('bronze', x, 1.6, 1.38, 0.085, 0.085, 0.048, 8);
  }
  box('steel', -0.45, 1.22, 1.55, 0.97, 0.41, 0.29);
  box('cherry', -0.45, 1.54, 1.7, 1, 0.21, 0.6);
  for (const x of [-0.68, -0.22]) b.disc('iron', x, 1.83, 1.44, 0.076, 0.076, 0.11, 8);
  for (const [x, z] of tables) table(b, x, z);

  // Garden gate, canvas bays and the lantern-edged central planter.
  bond(3.93, -0.2, 1.46, 3.3);
  bond(8.25, -0.2, 2.9, 3.3);
  box('brick', 5.73, 2.75, 8.05, 2.14, 0.35, 0.5);
  box('iron', 6.45, 3.1, 8.05, 6.56, 0.1, 0.56);
  sign(5.73, 2.95, 8.36, 2.16, 0.54, 'حیاط دیاموند', 'Diamond Courtyard', '#2d3333', '#fff1cc');
  for (let i = 0; i < 36; i++) box('iron', 3.28 + i * 0.18, 3.2, 8, 0.027, 0.9, 0.027);
  box('iron', 6.45, 4.05, 8, 6.52, 0.045, 0.06);
  box('ivory', 9.56, -2, -0.44, 0.28, 5.21, 16.48);
  box('ivory', 6.4, -2, -8.56, 6.4, 5.21, 0.28);
  for (const z of [-6.3, -2.35, 1.65, 6.5]) for (const y of [1.33, 5.03]) {
    box('glass', 3.21, y, z, 0.045, 2.06, 1.64);
    box('earth', 3.25, y, z, 0.08, 2.06, 0.069);
    box('cast', 3.29, y - 0.09, z, 0.21, 0.1, 1.85);
    box('umber', 3.25, y + 1.67, z, 0.08, 0.08, 1.72);
  }
  for (let i = 0; i < 5; i++) {
    const z = -8.4 + i * 3.24;
    box('brick', 9.4, 0.14, z, 0.24, 3.2, 0.27);
    b.quad('ivory', [9.4, 3.14, z], [7, 2.6, z], [7, 2.6, z + 3.18], [9.4, 3.14, z + 3.18]);
    b.rod('iron', [9.33, 2.06, z], [7, 2.6, z], 0.03);
    for (let j = 0; j < 20; j++) {
      const u = z + 0.159 * j;
      b.wall('ivory', [7, u], [7, u + 0.159], 2.43 + (j % 2) * 0.05, 0.2 - (j % 2) * 0.05);
    }
    const point = j => [3.16 + j * 0.78, 3.07 - 0.54 * Math.sin(j * Math.PI / 8), z];
    for (let j = 0; j < 8; j++) {
      b.rod('iron', point(j), point(j + 1), 0.012, 0.012, 4);
      const [x, h, v] = point(j);
      if (j % 2) b.lathe('goldLight', x, v, h, [[0, 0], [0.076, -0.1], [0, -0.18]], 4);
    }
  }
  box('cast', 5, 0.14, -1.35, 1.56, 0.39, 3.2);
  box('leaf', 5, 0.53, -1.35, 1.29, 0.17, 2.9);
  b.tree(5, -1.35, 3.8, 'cypress', 0.61);
  for (const x of [4.38, 5.62]) for (const z of [-2.8, 0.1]) {
    box('light', x, 0.53, z, 0.19, 0.34, 0.19);
    b.lathe('carved', x, z, 0.85, [[0.21, 0], [0.21, 0.047], [0.032, 0.19]], 4);
    b.floor('lampPool', x, z, 3.4, 3.4, 0.17);
  }
}
