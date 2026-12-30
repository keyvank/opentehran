// https://www.ogallery.net/gallery/ — 18 Khedri, three-storey 1960s house.
// https://www.ogallery.net/window/damavands-shoulders/ — vitrine and triptych format.
// https://www.ogallery.net/window/from-khosrow-to-khedri-2/ — adjoining glazed hall.
// OSM O Art Gallery pin (1730,-2269), centred on its south-side scene.pack parcel.
// Upper facade and room arrangement inferred; all the exhibited pieces are original.
export const site = {
  name: 'O Gallery', fa: 'گالری اُ', kind: 'museum',
  x: 1732, z: -2249, angle: Math.PI - 0.034,
  arrival: [1.25, 20.3, 0.17], aim: [-0.12, 10.6],
  caption: 'Khedri Street · A mountain triptych in the Window Project and two galleries inside',
  aliases: 'O Art Gallery OGallery Shahin Sanaee گالری او پروژه ویترین خدری سنایی',
  lots: [[0, 0, 6.5, 15]],
  solids: [
    [0, -11, 5.96, 3.4], [-5.8, 1.5, 0.16, 9.1], [5.8, 1.5, 0.16, 9.1],
    [-5.45, 13, 0.51, 2.4], [5.45, 13, 0.51, 2.4],
    [-3.44, 10.55, 2.2, 0.1], [-1.24, 11.1, 0.06, 0.56], [1, 11.1, 0.06, 0.56],
    [1.15, 10.1, 0.15, 0.53], [3.47, 10.1, 2.17, 0.53],
    [-2.8, 1, 2.84, 0.12], [4.02, 1, 1.62, 0.12],
    [0, 6, 0.91, 0.55], [3.85, 7.8, 1.2, 0.41], [0, -3.4, 1.75, 0.88],
  ],
};

// Print on a shallow shadow box. Coordinates on paper run from -0.5 to 0.5.
function print(b, x, z, side, w, h, edition) {
  const p = (u, v, d) => [x + (side ? side * d : u * w), 1.56 + v * h, z + (side ? -side * u * w : d)];
  const panel = (key, a, l, c, r, base, d) =>
    b.quad(key, p(a, base, d), p(c, base, d), p(c, r, d), p(a, l, d));
  const rect = (key, a, l, c, r, d) => panel(key, a, r, c, r, l, d);
  b.box(edition ? 'iron' : 'steel', x + side * 0.04, 1.48 - h / 2, z + (side ? 0 : 0.04),
    side ? 0.08 : w + 0.16, h + 0.16, side ? w + 0.16 : 0.08);
  rect('white', -0.5 - 0.055 / w, -0.5 - 0.055 / h, 0.5 + 0.055 / w, 0.5 + 0.055 / h, 0.085);
  rect('ivory', -0.5, -0.5, 0.5, 0.5, 0.09);
  if (!edition) {
    // One continuous skyline across the three sheets; broken ink flecks on the snow.
    const ridge = (u, j) => {
      const t = x - 3.47 + u * w;
      return j ? -0.12 * j + 0.1 * Math.sin(4 * t + j) + 0.05 * Math.sin(8 * t - j)
        : 0.38 - 0.29 * Math.abs(t * 1.18) + 0.024 * Math.sin(31 * t);
    };
    for (let i = 0; i < 36; i++) {
      const a = i / 36 - 0.5, c = a + 1 / 36;
      for (let j = 0; j < 3; j++)
        panel(['enamelBlue', 'plum', 'cobalt'][j], a, ridge(a, j), c, ridge(c, j), -0.5, 0.1 + j * 0.004);
      for (let n = 1; n <= 5; n++) {
        const v = ridge(a, 0) - 0.012 - n * (0.02 + 0.018 * Math.sin(i * 42 + n));
        if (v > ridge(a, 1)) rect('white', a, v, a + 0.023, v + 0.015, 0.103);
      }
    }
    return;
  }
  if (z < 0) {
    // Studies for the brass mobile, each following a different section of the wave.
    rect('cobalt', -0.5, -0.5, 0.5, 0.5, 0.1);
    for (let j = 0; j < 3; j++) {
      const arc = (i, r) => p(0.44 * Math.cos(i * Math.PI / 14),
        0.26 * Math.sin(i * Math.PI / 14 + edition) + r - 0.12 * j, 0.11 + 0.01 * j);
      for (let i = 0; i < 14; i++)
        b.quad(['honey', 'stoneRose', 'jade'][j], arc(i, 0.11), arc(i + 1, 0.11), arc(i + 1, 0.16), arc(i, 0.16));
    }
    return;
  }
  // Rooftops: offset blocks of colour and fine aerials in the front room.
  const inks = edition % 2 ? ['honey', 'brick', 'red', 'umber'] : ['jade', 'teal', 'enamelBlue', 'slate'];
  for (let i = 0; i < 15; i++) {
    const u = i / 15 - 0.5, v = 0.05 + 0.24 * Math.sin(i * 2.2 + edition);
    rect(inks[(i + edition) % 4], u, -0.5, u + 1 / 15, v, 0.1);
    rect('slate', u + 0.02, v, u + 0.024, v + 0.14, 0.104);
    rect(i % 3 ? 'ivory' : 'lemon', u + 0.008, v - 0.1, u + 0.041, v - 0.06, 0.104);
    rect(inks[3 - i % 3], u, -0.5, u + 1 / 15, -0.31 + 0.09 * Math.cos(i + edition), 0.11);
  }
}

function rooms(b) {
  b.box('white', 0, -2, -11, 11.92, 5.4, 6.8);
  b.box('white', -2.8, -2, 1, 5.68, 5.4, 0.24);
  b.box('white', 4.02, -2, 1, 3.24, 5.4, 0.24);
  b.box('white', 1.22, 2.66, 1, 2.36, 0.74, 0.24);
  b.floor('porcelain', 0, 1.5, 11.6, 18.4, 0.12, 3.2);
  b.floor('white', 0, 1.5, 11.92, 18.3, 3.35);
  print(b, -2.54, 1.12, 0, 3.45, 1.66, 1);
  print(b, 4.04, 1.12, 0, 1.7, 1.25, 2);
  for (const s of [-1, 1]) {
    b.box('white', 5.8 * s, -2, 1.5, 0.32, 5.4, 18.2);
    b.box('steel', 5.63 * s, 0.12, 1.5, 0.03, 0.1, 18.2);
    for (const z of [-5.7, -3.4, -1.1, 3.2, 5.3, 7.4]) {
      print(b, 5.64 * s, z, -s, 1.22, z > 0 ? 1.02 : 1.5, Math.round(10 + z) + s);
      b.box('steel', 5.615 * s, 1.09, z + 0.86, 0.04, 0.1, 0.19);
    }
    for (const z of [-3.35, 5.8]) {
      b.box('iron', 4.56 * s, 3.24, z, 0.08, 0.12, 7.75);
      b.floor('fluorescent', 4.56 * s, z, 0.065, 7.72, 3.23);
      b.floor('fluorescent', 0, z + s * 3.84, 9.12, 0.065, 3.23);
      b.floor('lampPool', 3 * s, z, 6, 8, 0.13);
    }
  }
  // Catalogue counter just behind the display case.
  b.box('carved', 3.85, 0.09, 7.8, 2.3, 0.88, 0.76);
  b.box('earth', 3.85, 0.97, 7.8, 2.4, 0.06, 0.82);
  for (let i = 0; i < 12; i++)
    b.box(['white', 'red', 'cobalt'][i % 3], 3.1 + 0.44 * (i % 4), 1.03 + 0.036 * Math.floor(i / 4), 7.8, 0.34, 0.036, 0.42);

  // Three tilted lacquer loops seen from the pavement; in the back room a wave
  // of brass drops hung at individual lengths above a black mirror.
  b.box('white', 0, 0.1, 6, 1.82, 0.54, 1.1);
  b.box('glass', 0, 0.1, -3.4, 3.5, 0.19, 1.76);
  for (let j = -1; j <= 1; j++) {
    const loop = (t, r) => [0.31 * j + r * Math.cos(t), 1.49 + r * 1.74 * Math.sin(t), 6 + 0.29 * j * Math.cos(t) + 0.16 * j];
    for (let i = 0; i < 48; i++) {
      const t = i * Math.PI / 24, u = (i + 1) * Math.PI / 24;
      b.quad(j ? 'cherry' : 'red', loop(t, 0.5), loop(u, 0.5), loop(u, 0.39), loop(t, 0.39));
    }
  }
  for (let i = 0; i < 49; i++) {
    const x = (i % 7 - 3) * 0.47, z = -3.4 + (Math.floor(i / 7) - 3) * 0.23;
    const y = 1.62 + 0.82 * Math.sin(2.5 * x + 3 * z);
    b.box('metal', x, y, z, 0.009, 3.35 - y, 0.009);
    b.lathe(i % 5 ? 'bronze' : 'honey', x, z, y, [[0, -0.18], [0.09, -0.11], [0.09, -0.04], [0.01, 0.17]], 6);
  }
}

function windowProject(b, sign) {
  b.box('white', 3.47, -2, 9.65, 4.34, 5.35, 0.14);
  b.box('white', 1.15, -2, 10.09, 0.3, 5.35, 1.02);
  b.box('white', 3.47, -2, 10.16, 4.34, 2.45, 0.88);
  b.box('ivory', 3.47, 2.57, 10.16, 4.34, 0.78, 0.88);
  for (const dx of [-1.52, 0, 1.52]) {
    const x = 3.47 + dx;
    print(b, x, 9.72, 0, dx ? 0.78 : 1.85, 1.02, 0);
    b.disc('fluorescent', x, 10.19, 2.535, 0.073, 0.073, 0.036, 12);
    b.wall('lampPool', [x - 0.93, 9.84], [x + 0.93, 9.84], 0.52, 2.04);
  }
  b.wall('clear', [1.3, 10.53], [5.64, 10.53], 0.45, 2.12);
  b.wall('clear', [-5.64, 10.53], [-1.24, 10.53], 0.4, 2.19);
  b.box('carved', -3.44, -2, 10.54, 4.4, 2.4, 0.12);
  b.wall('clear', [-5.64, 10.53], [1, 10.53], 2.59, 0.76);
  for (const x of [-5.62, -4.54, -3.44, -2.34, -1.24, 1, 1.3, 2.39, 4.55, 5.62])
    b.box('steel', x, 0.12, 10.57, 0.065, 3.23, 0.11);
  for (const y of [2.57, 3.29]) b.box('steel', 0, y, 10.57, 11.34, 0.063, 0.11);
  for (const x of [-1.24, 1]) {
    b.wall('clear', [x, 10.56], [x, 11.65], 0.25, 2.24);
    b.box('steel', x, 0.15, 11.65, 0.045, 2.41, 0.04);
    for (const y of [0.15, 2.49]) b.box('steel', x, y, 11.1, 0.06, 0.1, 1.1);
    b.box('bronze', x, 0.94, 11.5, 0.12, 0.54, 0.04);
  }
  b.box('iron', 2.35, 1.14, 10.67, 0.037, 0.28, 0.09);
  b.box('white', -2.82, 2.61, 10.65, 3.39, 0.68, 0.09);
  sign(-2.49, 2.95, 10.71, 2.61, 0.65, site.fa, site.name, '#f5f4f0', '#292829');
  sign(3.47, 2.95, 10.63, 2.03, 0.6, 'پروژهٔ ویترین', 'Window Project', '#eee7db', '#302a29');
  for (let i = 0; i < 32; i++) {
    const o = (n, r) => [-4.14 + r * Math.cos(n * Math.PI / 16), 2.95 + r * Math.sin(n * Math.PI / 16), 10.71];
    b.quad('lemon', o(i, 0.29), o(i + 1, 0.29), o(i + 1, 0.185), o(i, 0.185));
  }
}

export function draw(b, sign) {
  rooms(b);
  windowProject(b, sign);
  b.box('ivory', 0, 3.35, -2, 11.92, 6.7, 24.8);
  for (const y of [3.35, 6.53, 9.71]) {
    b.box('carved', 0, y, 11, 11.92, 0.24, 1.6);
    b.floor('white', 0, 11, 11.92, 1.6, y - 0.01);
    b.box('bronze', 0, y + 0.18, 11.82, 11.92, 0.05, 0.06);
    if (y > 9) break;
    for (const [x, n] of [[-2.38, 6], [3.6, 3]]) {
      b.box('iron', x, y + 0.44, 10.46, n + 0.12, 2.36, 0.15);
      for (let j = 0; j < n; j++)
        b.box(j === 1 && y > 6 ? 'light' : 'glass', x - (n - 1) / 2 + j, y + 0.49, 10.55, 0.94, 2.23, 0.05);
      b.box('steel', x, y + 2.25, 10.59, n, 0.046, 0.075);
      for (let i = 0; i <= n * 5; i++)
        b.box('iron', x - n / 2 + i * 0.2, y + 0.24, 11.57, 0.03, 0.97, 0.03);
      b.box('iron', x, y + 1.21, 11.57, n + 0.1, 0.06, 0.07);
    }
  }
  // Perforated brick stair screen and the garden vine climbing up the slab edge.
  for (let j = 0; j < 40; j++) for (let k = 0; k < 3; k++)
    b.box(j % 3 ? 'brick' : 'earth', 0.99 + k * 0.36 + j % 2 * 0.11, 3.59 + j * 0.15, 11.59, 0.28, 0.136, 0.24);
  b.floor('pavers', 0, 15.72, 11.92, 10.22, 0.125, 5.4);
  b.floor('lampPool', 0, 11.85, 10, 4.1, 0.138);
  for (const s of [-1, 1]) {
    b.box('ivory', s * 5.82, 3.59, 11, 0.28, 6.12, 1.44);
    b.box('ivory', s * 5.82, -2, 13, 0.28, 4.42, 4.8);
    b.box('carved', s * 5.39, 0.1, 13, 0.9, 0.45, 4.8);
    b.box('earth', s * 5.32, 0.55, 13, 0.58, 0.025, 4.59);
    b.box('ivory', s * 5.45, 0.55, 15.2, 1.02, 1.99, 0.4);
    b.box('goldLight', s * 5.45, 2.54, 15.2, 1, 0.055, 0.38);
    const stem = t => [s * (5.35 - (s < 0 ? 5 : 2) * t ** 3), 0.5 + 3.1 * Math.sin(t * 1.86), 13.42 - 1.4 * t];
    for (let i = 0; i < 25; i++) {
      b.rod('umber', stem(i / 25), stem((i + 1) / 25), 0.083 - i * 0.0026, 0.08 - i * 0.0026, 6);
      if (i < 9) continue;
      const [x, y, z] = stem(i / 25);
      for (let j = 0; j < 11; j++) {
        const a = i + j * 2.4, u = 0.24 * Math.cos(a), v = 0.25 * Math.sin(a), d = z + 0.12 * Math.cos(3 * a);
        b.quad('leaf', [x, y, z], [x + u - v / 2, y + v + u / 2, d],
          [x + 2 * u, y + 2 * v - 0.08, d + 0.07], [x + u + v / 2, y + v - u / 2, d]);
      }
    }
  }
  sign(-5.45, 1.72, 15.42, 0.78, 0.48, '۱۸', '18', '#1d4276', '#fffdf5');
}
