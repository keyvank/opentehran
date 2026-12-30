// Ava Platt, Movahed Danesh at Firouz Bakhsh. OSM/scene.pack: rounded 40 m wedge.
// https://avaplatt.com/information-fa/map-fa/ — two atria, corner entrance and shops.
// https://avaplatt.com/wp-content/uploads/2024/09/Social-Share-image-min.jpg — exposed lattice.
// Storey heights, barrel profiles, shop displays and landscaping are approximations.
const planters = [-32, -17, 1, 18];
// Thin horizontal slices keep the long diagonal back wall clear of its neighbours.
const wedge = Array.from({ length: 17 }, (_, i) => {
  const z = 4.5 - i * 2.15;
  const left = -39 + (2.65 - z) * 46 / 31.2;
  const right = Math.min(34, 33.65 + 0.114 * z, 34.45 + 0.26 * z, 40.1 + 0.48 * z);
  return [(left + right) / 2, z, (right - left) / 2, 1.1];
});

export const site = {
  name: 'Ava Platt', fa: 'آواپلت', kind: 'shop',
  x: 6941, z: -11650, angle: 0.65, level: true,
  arrival: [60, 40.5, 0.412], aim: [12, 6],
  caption: 'Aghdasiyeh · Diamond braces wrap two open parking drums above the jewellery shops.',
  aliases: 'Ava Center Ava Centre Avaplatt Ava Platt Mall Aghdasieh Aqdasiyeh آوا سنتر آواسنتر آوا پلت',
  lots: [[-3, -4, 41, 26]],
  solids: [
    ...wedge, [18.5, -31.5, 5.5, 0.8], [-40.5, 11.7, 3.5, 6.3],
    [-8.8, 12, 31.5, 7], [28, 7, 6, 2], [27, 10.1, 5, 1.1],
    [26, 12.2, 4, 1.1], [25, 14.3, 3, 1.1], [24, 16.4, 2, 1.1],
    [25.9, 18.6, 0.45, 0.45], [33.6, 10.9, 0.45, 0.45],
    ...planters.map(x => [x, 23, 1.5, 0.78]),
  ],
};

const { sin, cos, PI, SQRT1_2 } = Math;
const arc = (i, n, r) => [22 + r * sin(i * PI / (2 * n)), 7 + r * cos(i * PI / (2 * n))];
const plan = [
  [-39, 19], [22, 19], ...Array.from({ length: 6 }, (_, i) => arc(i + 1, 6, 12)),
  [32.4, -7], [28, -24], [25.4, -29.4], [22, -32], [18, -32.4],
  [13, -31.4], [7, -28], [-39, 3.2], [-42, 6], [-44, 10], [-43, 15], [-41.5, 18],
];

// Each pair of storeys closes a row of diamonds. The dark core is recessed
// behind the slab edges so the daylight gaps have depth from the pavement.
function garage(b, x, z, rx, rz, angle, n) {
  const p = (i, y, d = 0) => {
    const t = i * 2 * PI / n;
    const u = (rx + d) * cos(t), v = (rz + d) * sin(t);
    return [x + u * cos(angle) - v * sin(angle), y, z + u * sin(angle) + v * cos(angle)];
  };
  for (let i = 0; i < n; i++) {
    const strip = (key, a, h, d, e = d) =>
      b.quad(key, p(i, a, d), p(i + 1, a, d), p(i + 1, h, e), p(i, h, e));
    strip('iron', 10.5, 29.1, -3.6);
    for (let j = 0; j < 6; j++) {
      const y = 10.5 + j * 3.1, odd = (i + j) % 2;
      b.rod('carved', p(i + odd, y), p(i + 1 - odd, y + 3.1), 0.41, 0.41, 4);
      if (j) {
        strip('metal', y - 0.12, y - 0.12, -3.6, 0.25);
        strip('steel', y - 0.12, y + 0.25, 0.25);
        strip('steel', y + 1, y + 1.07, 0.12);
        b.quad('ivory', p(i + 0.39, y + 0.25), p(i + 0.61, y + 0.25),
          p(i + 0.56, y + 1.01, 0.12), p(i + 0.44, y + 1.01, 0.12));
      }
      if ((i + j * 3) % 5 === 0) strip('light', y + 2.48, y + 2.56, -3.54);
    }
  }
}

function envelope(b) {
  for (const [i, [x, z]] of plan.entries()) {
    const [u, v] = plan[(i + 1) % plan.length], dx = u - x, dz = v - z;
    const l = Math.hypot(dx, dz), n = Math.ceil(l / (i < 9 ? 2.8 : 4.2));
    const p = (t, y, d = 0) => [x + t * dx - d * dz / l, y, z + t * dz + d * dx / l];
    const wall = (key, y, h, d = 0, a = 0, c = 1) =>
      b.quad(key, p(a, y, d), p(c, y, d), p(c, h, d), p(a, h, d));
    if (!(i % 2)) {
      const [a, c] = plan[(i + 2) % plan.length];
      for (const [key, y] of [['slate', 3.8], ['steel', 10.5], ['iron', 29.1], ['white', 40]])
        b.quad(key, [0, y, 0], p(0, y), p(1, y), [a, y, c]);
    }
    if (i >= 7) wall('glass', -3, 3.8);
    wall('metal', 3.8, 4.1);
    wall('white', 9.1, 10.5);
    wall('ivory', 29.1, 29.65);
    wall('white', 39.05, 40);
    for (const y of [5.66, 7.35, 31.2, 32.77, 34.34, 35.91, 37.48])
      wall('steel', y, y + 0.057, 0.04);
    for (let j = 0; j < n; j++) {
      const a = j / n, c = (j + 1) / n, k = (j + 3 * i) % 7;
      wall(k === 3 ? 'teal' : 'glass', 4.1, 9.1, 0, a, c);
      wall(k === 1 ? 'slate' : 'glass', 29.65, 39.05, 0, a, c);
      wall('steel', i >= 7 ? -3 : 4.1, 9.1, 0.05, a, a + 0.067 / l);
      wall('steel', 29.65, 39.05, 0.05, a, a + 0.067 / l);
      if (i < 9) {
        const low = k % 2 ? 31.4 : 29.7;
        b.quad('clear', p(a, low, 0.023), p(c, low + 0.8, 0.023),
          p(c, 39, 0.023), p(a, 39, 0.023));
        if (k === 2 || k === 4) wall('goldLight', 34.05, 34.14, 0.02, a, c);
        if (i >= 7) wall(['teal', 'rose', 'slate', 'plum'][j % 4], -0.5, 3.5, 0.025, a, c);
      }
    }
    if (i >= 9 && i < 16) {
      wall('slate', 10.5, 29.1);
      for (let j = 1; j < 6; j++) wall('steel', 10.4 + j * 3.1, 10.8 + j * 3.1, 0.03);
    }
  }
}

function entrance(b, sign) {
  // Quarter-circle stair fans out from the chord of the glazed corner.
  for (let i = 0; i < 18; i++) {
    const p = (j, r, h) => {
      const [x, z] = arc(i + j, 18, r);
      return [x, h, z];
    };
    for (let k = 0; k < 6; k++) {
      const y = -0.79 - k * 0.155, r = 12.15 + k * 0.43, a = k ? r - 0.43 : 8;
      b.quad('porcelain', p(0, a, y), p(0, r, y), p(1, r, y), p(1, a, y));
      const bottom = k === 5 ? -2.5 : y - 0.155;
      b.quad('metal', p(0, r, y), p(1, r, y), p(1, r, bottom), p(0, r, bottom));
      if (i === 0 || i === 17) {
        const j = i ? 1 : 0;
        b.quad('steel', p(j, a, y), p(j, r, y), p(j, r, -2.5), p(j, a, -2.5));
      }
    }
  }
  const pt = (u, y, d) => [28 + SQRT1_2 * (u + d), y, 13 + SQRT1_2 * (d - u)];
  const face = (key, a, c, y, h, d) =>
    b.quad(key, pt(a, y, d), pt(c, y, d), pt(c, h, d), pt(a, h, d));
  face('glass', -8.5, 8.5, -3, 3.8, 0);
  face('clear', -4.6, 4.6, -0.79, 2.35, 0.05);
  for (let j = -5; j <= 5; j++) face('steel', 1.55 * j - 0.04, 1.55 * j + 0.04, -0.79, 2.36, 0.1);
  face('goldLight', -7.9, 7.9, 2.36, 2.46, 0.12);
  for (const s of [-1, 1]) {
    b.rod('carved', pt(s * 5.45, -1.05, 2.5), pt(s * 3.15, 3.8, 2.7), 0.53, 0.53, 4);
    b.rod('bronze', pt(s * 0.2, 0.15, 0.17), pt(s * 0.2, 1.16, 0.17), 0.044);
    face('light', 6.1 * s, 6.18 * s, -0.6, 2.3, 0.08);
  }
  sign(...pt(0, 3.08, 0.15), 5.6, 1.05, 'ورودی آواپلت', 'ENTRANCE', '#17232d', '#fff0cc', PI / 4);
  face('slate', -4.45, 4.45, 5.06, 7.95, 3.65);
  sign(...pt(0, 6.5, 3.7), 8.6, 2.6, site.fa, 'AVA PLATT', '#17232d', '#fffaf1', PI / 4);
}

export function draw(b, sign) {
  envelope(b);
  garage(b, 13, -1, 19, 19, 0, 36);
  garage(b, -23.5, 6.8, 16, 10.1, -0.26, 26);
  // Raking supports in the deep notch between the two parking structures.
  b.box('slate', -5.2, 10.5, -1.5, 10.8, 18.6, 16);
  for (let j = 1; j < 6; j++) {
    const y = 10.5 + j * 3.1;
    b.box('steel', -5, y - 0.12, 5, 12, 0.37, 8.6);
    b.floor('metal', -5, 5, 12, 8.6, y - 0.12);
  }
  for (let i = -15; i < 4; i += 3) {
    b.rod('carved', [i, 10.5, 17.9], [i + 2, 13.6, 9], 0.38, 0.38, 4);
    b.rod('carved', [i, 29.1, 17.9], [i - 2, 26, 9], 0.38, 0.38, 4);
  }
  for (const [x, z, a, c] of [[13, -1, 8, 9], [-23, 7, 7, 3]]) {
    b.disc('steel', x, z, 40, a, c, 0.9, 22);
    b.disc('glass', x, z, 40.9, a - 0.45, c - 0.45, 0.04, 22);
  }
  b.box('steel', 14, 40, -21, 14, 2.5, 5);
  for (let x = 9; x <= 20; x += 3.5) b.disc('iron', x, -21, 42.5, 1.5, 1.5, 0.25, 10);
  entrance(b, sign);

  // Movahed Danesh falls towards the junction. Recessed, individually lit
  // display cases step down with the pavement behind a continuous glass line.
  b.box('glass', -8.5, -3, 17.65, 61, 6.8, 1.5);
  b.wall('clear', [-39, 19], [22, 19], -3, 3.8);
  for (let i = 0; i < 12; i++) {
    const x = -39 + (i + 0.5) * 61 / 12, y = -0.64 - 0.034 * x;
    b.box('iron', x - 2.5, -3, 18.72, 0.16, 6.8, 0.7);
    b.box('bronze', x, y + 0.43, 18.56, 4.55, 0.16, 0.65);
    b.box('goldLight', x, y + 2.43, 18.69, 4.4, 0.09, 0.4);
    for (const u of [-1.34, 0, 1.34]) {
      const p = (a, h, z = 18.8) => [x + u + a, y + h, z];
      b.quad(u ? 'ivory' : 'teal', p(-0.2, 0.59, 18.75), p(0.2, 0.59, 18.75),
        p(0.42, 1.55, 18.75), p(-0.42, 1.55, 18.75));
      for (const s of [-1, 1]) b.rod('honey', p(s * 0.27, 1.55), p(0, 1.06), 0.035, 0.035, 4);
      b.quad('goldLight', p(0, 1.1), p(0.08, 1), p(0, 0.87), p(-0.08, 1));
    }
  }
  sign(12, 2.41, 19.09, 8.4, 1.46, 'طلا و جواهر', 'GOLD & JEWELLERY', '#32262a', '#ffdfa2');
  for (const x of planters) {
    const y = -0.75 - x * 0.034;
    b.box('carved', x, -3, 23, 3, 3.55 + y, 1.55);
    b.box('leaf', x, y + 0.55, 23, 2.83, 0.28, 1.4);
    b.tree(x, 23, x === 18 ? 4.5 : 6.7, 'plane', y + 0.82);
  }
}
