// OpenStreetMap / data/search.gz: میدان میوه و تره‌بار مرکزی تهران; فاز ۱ سالن ۱۳.
// https://www.openstreetmap.org/#map=18/35.624516/51.385094 — south apron by Golha.
// Hall footprint from scene.pack; roof spans, loading bays and stall layout are illustrative.
const sides = [-1, 1];
export const site = {
  name: 'Tehran Central Fruit & Vegetable Market', fa: 'میدان مرکزی میوه و تره‌بار تهران', kind: 'shop',
  x: -1349, z: 8375, angle: 0, arrival: [0, 15.6, 0.105],
  caption: 'Hall 13 · Pomegranates, citrus and a watermelon cart on the Golha side',
  aliases: 'Meydan-e Markazi Miveh va Tarebar wholesale produce bazaar میدان میوه و تره بار مرکزی تهران گلها سالن ۱۳',
  lots: [[0, -29, 65, 50]],
  solids: [[0, -44.25, 12.3, 34.25], [0, -9.45, 10.1, 0.55],
    [-9.55, 4.5, 1.11, 2.67], [3.4, 10, 1.26, 0.67], [9.58, 4.2, 1.62, 0.41],
    ...sides.flatMap(s => [[s * 36.9, -39.25, 24.6, 39.25],
      [s * 4.75, 1.1, 2.88, 0.49], [s * 4.75, 6.55, 2.88, 0.91]])],
};

function hall(b) {
  // Four closed warehouse spans and a deep, open central loading bay.
  for (let i = -2; i <= 2; i++) {
    const x = i * 24.6, z = i ? 0 : -10;
    b.box('brick', x, -0.7, (z - 78.5) / 2, 24.6, 7.24, z + 78.5);
    for (const s of sides) {
      const e = x + s * 12.3;
      b.quad('steel', [e, 6.55, 1.6], [x, 9.3, 1.6], [x, 9.3, -79], [e, 6.55, -79]);
      for (const v of [z, -78.5])
        b.quad('ivory', [x, 6.42, v], [e, 6.42, v], [e, 6.55, v], [x, 9.3, v]);
      b.quad('teal', [e, 6.28, 1.61], [x, 9.03, 1.61], [x, 9.31, 1.61], [e, 6.56, 1.61]);
      const u = x + s * 5.95;
      b.box('slate', u, 0, z + 0.08, 9.2, 4.54, 0.22);
      b.box('steel', u, 0.19, z + 0.19, 8.73, 4.13, 0.11);
      for (let j = 1; j <= 12; j++)
        b.wall(j === 3 ? 'teal' : 'metal', [u - 4.36, z + 0.26], [u + 4.36, z + 0.26],
          0.15 + 0.33 * j, j === 3 ? 0.31 : 0.035);
      b.box('glass', u, 4.96, z + 0.03, 10.68, 1.03, 0.16);
      for (let j = -2; j <= 2; j++) b.box('ivory', u + 2.08 * j, 4.93, z + 0.14, 0.1, 1.08, 0.12);
      b.box('carved', e - 0.32 * s, -0.3, z + 0.1, 0.6, 6.88, 0.73);
    }
    b.box('teal', x, 6.19, 1.4, 24.6, 0.37, 0.45);
    b.box('metal', x, 9.25, -38.7, 0.51, 0.15, 80.6);
    b.wall('teal', [x - 12.3, -78.54], [x + 12.3, -78.54], 5.86, 0.49);
    for (let j = -1; j <= 1; j++)
      b.wall('glass', [x + j * 8 - 3.6, -78.53], [x + j * 8 + 3.6, -78.53], 4.54, 1.1);
  }
  for (const s of sides) for (let j = 0; j < 10; j++) {
    const z = -7.85 * j, x = s * 61.55;
    b.wall('glass', [x, z - 7.4], [x, z - 0.45], 4.54, 1.1);
    b.box('carved', x, -0.5, z - 0.24, 0.32, 7, 0.47);
  }
  for (let i = -8; i < 8; i++) {
    const point = j => [j * 1.53, j % 2 ? 8.99 - Math.abs(j) * 0.33 : 6.46, 1.4];
    b.rod('metal', point(i), point(i + 1), 0.073, 0.073, 5);
  }
  for (const z of [-6.6, -2, 1.25]) {
    b.box('metal', 0, 5.95, z, 24.6, 0.28, 0.22);
    for (const x of [-7, 0, 7]) {
      b.rod('iron', [x, 6, z], [x, 4.02, z], 0.034);
      b.rod('teal', [x, 4.1, z], [x, 3.82, z], 0.12, 0.46, 10);
      b.disc('goldLight', x, z, 3.76, 0.4, 0.4, 0.07, 10);
    }
  }
}

// Nestable produce bins with projecting lips, recessed grips and slatted fronts.
const bins = ['enamelBlue', 'earth', 'teal', 'cherry', 'bronze', 'cobalt'];
function crate(b, x, y, z, k) {
  b.box(k, x, y, z, 1, 0.29, 0.68);
  b.box(k, x, y + 0.29, z, 1.04, 0.055, 0.72);
  b.wall('iron', [x - 0.14, z + 0.345], [x + 0.14, z + 0.345], y + 0.2, 0.058);
  for (const h of [0.06, 0.13])
    b.wall('umber', [x - 0.43, z + 0.345], [x + 0.43, z + 0.345], y + h, 0.023);
}

function stack(b, x, z, n, seed, y = 0.14) {
  for (let j = 0; j < n; j++) crate(b, x, y + j * 0.345, z, bins[(j + seed) % bins.length]);
}

function produce(b, x, z, y, k, seed) {
  crate(b, x, y, z, bins[seed]);
  // Two staggered layers; longer aubergines, fluted cabbage heads, ruby pomegranates.
  for (let j = 0; j < 8; j++) {
    const u = x + (j < 6 ? j % 3 - 1 : j - 6.5) * 0.32;
    const v = z + (j < 3 ? 0.16 : j < 6 ? -0.16 : 0);
    const r = 0.156 + 0.015 * Math.sin(j * 7 + x), h = k === 'plum' ? 0.24 : r;
    const t = y + (j < 6 ? 0.34 : 0.48);
    const color = j % 3 ? k : ({ orange: 'honey', red: 'cherry', cherry: 'red' }[k] || k);
    b.lathe(color, u, v, t, [[r, 0], [r * 0.82, h * 0.68], [0, h]], 5, 1, k === 'leaf' ? 0.36 : 0);
    if (k === 'cherry' || k === 'plum')
      b.rod(k === 'plum' ? 'leaf' : 'red', [u, t + h - 0.03, v], [u, t + h + 0.04, v], 0.03, 0.061, 5);
  }
}

// Circular faces in the wheel and scale planes.
function face(b, k, x, y, z, r, wheel = false) {
  const p = i => {
    const t = i * Math.PI / 6, d = r * Math.cos(t);
    return [wheel ? x : x + d, y + r * Math.sin(t), wheel ? z + d : z];
  };
  for (let i = 0; i < 12; i += 2) b.quad(k, [x, y, z], p(i), p(i + 1), p(i + 2));
}

function scale(b, x) {
  b.rod('iron', [x, 3.5, 6.93], [x, 2.23, 6.93], 0.026);
  face(b, 'red', x, 2.43, 6.96, 0.237);
  face(b, 'ivory', x, 2.43, 6.97, 0.203);
  b.rod('iron', [x, 2.43, 6.99], [x - 0.09, 2.57, 6.99], 0.021, 0.009);
  for (const s of sides)
    b.rod('metal', [x, 2.22, 6.93], [x + s * 0.31, 1.81, 6.93], 0.012);
  b.lathe('steel', x, 6.93, 1.67, [[0, 0], [0.21, 0.02], [0.32, 0.15]], 12);
}

function stall(b, sign, s) {
  const x = s * 4.75, fruit = s < 0, cloth = fruit ? 'red' : 'teal';
  const stock = fruit ? ['cherry', 'orange', 'lemon', 'red', 'honey'] : ['leaf', 'plum', 'red', 'leaf', 'lemon'];
  for (const a of sides) {
    const u = x + a * 2.78;
    b.box('teal', u, -0.1, 1.1, 0.19, 6.3, 0.19);
    b.box('steel', u, 0, 5.86, 0.11, 3.64, 0.11);
    b.rod('metal', [u, 4.29, 1.1], [u, 3.32, 7.45], 0.06);
  }
  // Striped drop valance with a curved hem on every panel.
  for (let j = 0; j < 14; j++) {
    const l = x - 3.01 + j * 0.43, r = l + 0.43, k = j % 2 ? cloth : 'ivory';
    b.quad(k, [l, 3.4, 7.5], [r, 3.4, 7.5], [r, 4.4, 1], [l, 4.4, 1]);
    b.quad(k, [l, 3.17, 7.5], [r, 3.17, 7.5], [r, 3.4, 7.5], [l, 3.4, 7.5]);
    b.quad(k, [l, 3.17, 7.5], [l + 0.1, 3.07, 7.5], [r - 0.1, 3.07, 7.5], [r, 3.17, 7.5]);
  }
  sign(x, 3.04, 7.54, 3.19, 0.8, fruit ? 'انار و مرکبات' : 'سبزی و صیفی',
    fruit ? 'Pomegranates & Citrus' : 'Greens & Vegetables', fruit ? '#86223a' : '#155436', '#fff4cd');
  b.box('fluorescent', x, 3.4, 6.19, 4.61, 0.085, 0.15);
  b.box('earth', x, 0.1, 6.62, 5.36, 0.55, 1.6);
  b.box('stoneRose', x, 0.65, 6.62, 5.45, 0.08, 1.64);
  b.box('bronze', x, 0.73, 6.2, 5.39, 0.29, 0.77);
  for (let i = 0; i < 5; i++) {
    const u = x + s * (i - 2) * 1.065;
    produce(b, u, 7, 0.73, stock[i], i);
    produce(b, u, 6.2, 1.02, stock[(i + 2) % 5], 5 - i);
    stack(b, u, 1.1, 4 + (i * 3 + s + 1) % 5, i);
  }
  if (fruit) scale(b, -2.68);
  b.floor('lampPool', x, 7.3, 7, 6, 0.167);
}

function melonCart(b) {
  const x = 3.4;
  for (const a of sides) {
    const u = x + a * 1.11;
    b.rod('iron', [u - 0.09, 0.436, 10], [u + 0.09, 0.436, 10], 0.3, 0.3, 12);
    face(b, 'iron', u + a * 0.09, 0.436, 10, 0.3, true);
    face(b, 'steel', u + a * 0.1, 0.436, 10, 0.16, true);
    b.box('earth', x, 0.74, 10 + a * 0.58, 2.18, 0.15, 0.08);
    b.box('bronze', x + a * 1.055, 0.74, 10, 0.07, 0.15, 1.08);
  }
  b.box('teal', x, 0.57, 10, 2.19, 0.17, 1.18);
  for (let j = 0; j < 10; j++) {
    const u = x + (j < 8 ? j % 4 - 1.5 : j - 8) * 0.51;
    b.lathe('leaf', u, j < 4 ? 9.73 : j < 8 ? 10.27 : 10, j < 8 ? 0.98 : 1.31,
      [[0, -0.24], [0.21, -0.15], [0.255, 0], [0.21, 0.15], [0, 0.24]], 8, 1.09);
  }
  // Cut melon: concentric arcs of green rind, pith and flesh facing the visitor.
  for (const [k, r, z] of [['leaf', 0.34, 10.39], ['ivory', 0.31, 10.4], ['red', 0.27, 10.41]]) {
    const p = i => [x - 0.54 + r * Math.cos(i * Math.PI / 10), 1.52 - r * Math.sin(i * Math.PI / 10), z];
    for (let i = 0; i < 10; i += 2) b.quad(k, [x - 0.54, 1.52, z], p(i), p(i + 1), p(i + 2));
  }
}

// A blue Zamyad pickup at the end of the row.
function pickup(b) {
  const x = -9.55;
  b.box('enamelBlue', x, 0.54, 4.5, 1.93, 0.65, 5.06);
  b.box('glass', x, 1.19, 5.37, 1.84, 0.82, 1.58);
  b.box('enamelBlue', x, 2, 5.37, 1.96, 0.11, 1.67);
  b.box('iron', x, 0.7, 7.04, 1.13, 0.34, 0.06);
  for (let i = 0; i < 4; i++) b.box('steel', x, 0.74 + i * 0.08, 7.08, 1.08, 0.025, 0.03);
  b.box('steel', x, 0.51, 7.07, 2, 0.17, 0.15);
  b.box('white', x, 0.56, 7.16, 0.46, 0.14, 0.02);
  for (const s of sides) {
    b.box('light', x + s * 0.76, 0.81, 7.05, 0.32, 0.2, 0.055);
    b.box('orange', x + s * 0.76, 0.72, 7.05, 0.28, 0.073, 0.055);
    b.box('iron', x + s * 1.02, 1.47, 5.88, 0.22, 0.16, 0.09);
    b.box('trainBlue', x + s * 0.92, 1.18, 6.13, 0.09, 0.84, 0.12);
    b.box('trainBlue', x + s * 0.93, 1.19, 3.26, 0.09, 0.42, 2.57);
    for (const z of [2.91, 6.19]) {
      b.rod('iron', [x + s * 0.8, 0.51, z], [x + s * 1.06, 0.51, z], 0.39, 0.39, 10);
      face(b, 'iron', x + s * 1.06, 0.51, z, 0.39, true);
      face(b, 'steel', x + s * 1.07, 0.51, z, 0.21, true);
    }
  }
  for (let i = 0; i < 3; i++) stack(b, x, 2.5 + 0.78 * i, 3 + i, 2, 1.19);
}

export function draw(b, sign) {
  hall(b);
  for (const s of sides) {
    b.floor('pavers', s * 6.5, 1, 13, 22, 0.14, 3.6);
    stall(b, sign, s);
    for (let i = 0; i < 3; i++) stack(b, s * (2.9 + i * 1.07), -9.27, 5 - i, i);
  }
  b.box('teal', 0, 4.81, 1.65, 12.52, 2.14, 0.37);
  for (const s of sides) {
    b.box('honey', 0, 5.85 + s * 0.96, 1.86, 12.38, 0.06, 0.075);
    const x = s * 5.42;
    b.ball(s < 0 ? 'red' : 'orange', x, 5.74, 1.91, 0.47, 0.45, 0.15, 8);
    b.quad('leaf', [x, 6.11, 2], [x + 0.08, 6.4, 2], [x + 0.47, 6.55, 2], [x + 0.36, 6.21, 2]);
  }
  sign(0, 5.88, 1.89, 9.64, 1.77, site.fa + ' · سالن ۱۳', 'Central Fruit & Vegetable Market · Hall 13',
    '#125350', '#fff2c0');
  for (let i = 0; i < 3; i++) stack(b, 8.51 + i * 1.07, 4.2, 8 - i * 2, i);
  melonCart(b);
  pickup(b);
}
