// OpenTehran search.gz: Moslem Restaurant (35.67754, 51.41955); scene.pack:
// narrow block between Haj Rahim Khan passage and the west edge of Sabzeh Meydan.
// https://www.kojaro.com/food/196012-moslem-restaurant/ — curved façade, windows and lettering.
// https://www.moslemrestaurant.ir/ — address and menu. Heights, arcade and street-level servery interpreted.
export const site = {
  name: 'Moslem Restaurant', fa: 'رستوران مسلم', kind: 'food',
  x: 1769, z: 2492, angle: -2.906, level: true,
  arrival: [-13.9, 13.3, 0.27], aim: [-2.4, 1.8],
  caption: 'Sabzeh Meydan · Saffron chicken tahchin at the curved corner of the Grand Bazaar',
  aliases: 'Moslem Chelo Kabab Muslim Sabze Meydan 15 Khordad چلوکباب مسلم بازار ته چین سبزه میدان',
  lots: [[-0.15, -14, 4.8, 18.7]],
  solids: [
    [-0.15, -18.5, 4.35, 14], [1.35, -1.25, 2.85, 3.25], [4.08, 3.25, 0.12, 1.25],
    [-4.38, -4, 0.2, 0.2], [-4.38, 0, 0.2, 0.2], [0, 4.38, 0.2, 0.2],
    [-3, -3.2, 1.05, 0.48], [-7.8, -5.2, 0.73, 0.73],
  ],
};

const { cos, sin, PI, SQRT1_2 } = Math;

// Six continuous panes turn the corner; the straight returns have separate punched windows.
function upperFloors(b, sign) {
  const arc = Array.from({ length: 7 }, (_, i) => [-4.5 * cos(i * PI / 12), 4.5 * sin(i * PI / 12)]);
  const plan = [[-4.5, -8], [-4.5, -6.4], [-4.5, -4.8], [-4.5, -3.2], [-4.5, -1.6],
    ...arc, [1.4, 4.5], [2.8, 4.5], [4.2, 4.5], [4.2, 2], [4.2, -0.5], [4.2, -3],
    [4.2, -5.5], [4.2, -8], [1.3, -8], [-1.6, -8], [-4.5, -8]];
  for (let i = 0; i < plan.length - 1; i++) {
    const [x, z] = plan[i], [u, v] = plan[i + 1];
    const p = (t, y, d = 0) => [(x + (u - x) * t) * (1 + d / 4.5), y, (z + (v - z) * t) * (1 + d / 4.5)];
    const strip = (key, y, h, d = 0, cut = 0, top = d) =>
      b.quad(key, p(cut, y, d), p(1 - cut, y, d), p(1 - cut, y + h, top), p(cut, y + h, top));
    strip('umber', 2.98, 0, 0, 0, -4.35);
    strip('stoneRose', 2.98, 1.2);
    strip('cobalt', 3.18, 0.76, 0.024, 0.015);
    for (const y of [3.13, 3.96]) strip('bronze', y, 0.048, 0.038);
    if (i > 4 && i < 11) {
      for (const s of [0.24, 0.76])
        b.quad('jade', p(s - 0.21, 3.56, 0.04), p(s, 3.3, 0.04), p(s + 0.21, 3.56, 0.04), p(s, 3.82, 0.04));
      strip('honey', 3.52, 0.08, 0.05, 0.19);
    }
    strip('ivory', 4.18, 7.07);
    strip('carved', 4.12, 0.12, 0.08, 0, 0);
    for (const y of [5.16, 7.91]) {
      const gap = i >= 5 && i < 11 ? 0 : i < 14 ? 0.1 : 0.21;
      strip('umber', y, 1.46, 0.025, gap);
      strip('glass', y + 0.075, 1.31, 0.049, gap + 0.056);
      strip('steel', y + 0.075, 0.025, 0.055, gap + 0.056);
      if (i % 3 !== 2) strip('light', y + 1.18, 0.034, 0.058, 0.466);
      b.rod('carved', p(0, y, 0.075), p(1, y, 0.075), 0.054, 0.054, 4);
    }
    strip('carved', 11.25, 0.17, 0, 0, 0.21);
    strip('ivory', 11.42, 0.09, 0.21);
    strip('stoneRose', 11.51, 0.96, 0.21, 0, 0.12);
    for (const y of [11.64, 11.79, 11.94]) strip('bronze', y, 0.052, 0.215, 0.09);
    if (i % 3 === 1) {
      strip('patina', 11.6, 0.66, 0.23, 0.28);
      strip('stoneRose', 11.67, 0.52, 0.24, 0.33);
      strip('bronze', 11.79, 0.28, 0.25, 0.41);
    }
    strip('slate', 12.47, 0.08, 0.12);
    strip('enamelBlue', 12.55, 2.35, 0.12, 0, -4.36);
    b.rod('slate', p(0, 12.55, 0.12), p(0, 14.9, -4.36), 0.032, 0.032, 4);
  }
  b.box('slate', 0, 14.86, -0.045, 0.34, 0.09, 0.45);
  b.floor('umber', 0, -0.05, 0.4, 0.55, 2.98);

  // Tangent brass-edged nameboard with short cheeks returning into the curved wall.
  const q = (t, h, r) => [(t - r) * SQRT1_2, h, (t + r) * SQRT1_2];
  b.quad('bronze', q(-2.51, 9.5, 4.58), q(2.51, 9.5, 4.58), q(2.51, 11, 4.58), q(-2.51, 11, 4.58));
  for (const s of [-2.51, 2.51])
    b.quad('bronze', q(s, 9.5, 3.6), q(s, 9.5, 4.58), q(s, 11, 4.58), q(s, 11, 3.6));
  for (const h of [9.5, 11])
    b.quad('stoneRose', q(-2.51, h, 3.6), q(2.51, h, 3.6), q(2.51, h, 4.58), q(-2.51, h, 4.58));
  sign(...q(0, 10.25, 4.61), 4.86, 1.36, 'چلوکباب مسلم', 'MOSLEM RESTAURANT', '#fff1d2', '#834810', -PI / 4);
}

// Continue the rest of the replaced strip of bazaar shops down to the next footway.
function passage(b) {
  b.box('stoneRose', -0.15, -2.2, -20.25, 8.7, 9.26, 24.5);
  b.box('earth', -0.15, 7.06, -20.25, 8.95, 0.24, 24.72);
  b.box('brick', -0.15, 3.37, -20.25, 8.94, 0.28, 24.52);
  for (const side of [-1, 1]) for (let i = 0; i < 6; i++) {
    const x = -0.15 + side * 4.35, z = -10.05 - i * 4.08;
    b.box('umber', x, -0.4, z, 0.06, 3.73, 3.66);
    b.box(i % 3 ? 'glass' : 'cast', x, 0.31, z, 0.11, 2.22, 3.36);
    b.box('cobalt', x, 2.72, z, 0.14, 0.52, 3.44);
    b.box('goldLight', x, 2.58, z, 0.17, 0.047, 3.24);
    for (const s of [-1, 1]) b.box('bronze', x, 0.28, z + s * 0.66, 0.15, 2.31, 0.07);
    const arch = j => [x + 0.045 * side, 5 + 1.57 * sin(j * PI / 10), z + 1.45 * cos(j * PI / 10)];
    for (let j = 0; j < 10; j++) {
      const a = arch(j), c = arch(j + 1);
      b.quad('slate', a, c, [c[0], 3.76, c[2]], [a[0], 3.76, a[2]]);
      b.rod(j % 2 ? 'brick' : 'earth', a, c, 0.12, 0.12, 4);
    }
    b.box('earth', x, 3.76, z, 0.18, 2.8, 0.09);
  }
}

function tahchin(b, x, z, y) {
  b.disc('white', x, z, y, 0.31, 0.21, 0.028, 14);
  b.disc('ivory', x, z, y + 0.025, 0.25, 0.16, 0.05, 12);
  for (const [k, h, d] of [['honey', 0.07, 0.052], ['brick', 0.122, 0.035], ['lemon', 0.157, 0.046], ['orange', 0.203, 0.018]])
    b.box(k, x, y + h, z, 0.32, d, 0.2);
  for (let i = 0; i < 8; i++)
    b.box(i % 3 ? 'cherry' : 'leaf', x - 0.1 + i * 0.028, y + 0.221, z + 0.04 * sin(i * 5), 0.024, 0.012, 0.019);
}

function lunch(b, sign) {
  // Tiled kitchen and recessed pair of doors to the upstairs dining rooms.
  b.box('porcelain', 0.9, -2, -2.7, 3.04, 5, 3.6);
  b.box('earth', 3.3, -2, -1.32, 1.8, 5, 6.36);
  b.box('umber', 4.08, -2, 3.18, 0.24, 5, 2.64);
  for (const s of [-1, 1]) {
    b.box('glass', 3.3 + s * 0.4, 0.23, 1.88, 0.73, 2.28, 0.08);
    b.box('bronze', 3.3 + s * 0.106, 0.95, 1.96, 0.045, 0.58, 0.07);
  }
  b.box('slate', 0.9, 1.06, -0.88, 2.96, 1.34, 0.08);
  b.box('steel', 0.9, 2.28, -0.57, 3.02, 0.32, 0.79);
  b.box('fluorescent', 0.9, 2.23, -0.26, 2.84, 0.06, 0.07);
  for (let i = 0; i < 12; i++) {
    const x = -0.42 + i * 0.24;
    b.disc(i % 3 ? 'jade' : 'red', x, -0.68, 1.15, 0.075, 0.075, 0.23, 7);
    b.disc('steel', x, -0.68, 1.38, 0.08, 0.08, 0.034, 7);
  }
  b.box('steel', 0.9, 1.08, -0.64, 2.97, 0.07, 0.48);
  sign(0.9, 1.83, -0.81, 2.88, 0.65, 'ته‌چین مخصوص مرغ', 'CHICKEN TAHCHIN', '#6f221c', '#fff2ce');
  for (const [x, z, w, d] of [[0.45, 1.55, 3.9, 0.9], [-1.05, -1.7, 0.9, 5.6]]) {
    b.box('teal', x, -0.5, z, w, 1.57, d);
    b.box('bronze', x, 0.94, z, w + 0.03, 0.056, d + 0.03);
    b.box('ivory', x, 1.07, z, w + 0.07, 0.088, d + 0.07);
  }
  for (const x of [-1.08, -0.35, 0.38]) tahchin(b, x, 1.62, 1.158);
  // Koobideh ridges, tomatoes, coals and flat steel skewer handles.
  b.box('iron', 1.55, 1.158, 1.47, 1.25, 0.15, 0.66);
  b.box('cherry', 1.55, 1.308, 1.47, 1.16, 0.01, 0.56);
  for (let i = 0; i < 6; i++) {
    const x = 1.1 + i * 0.18;
    b.box('steel', x, 1.33, 1.57, 0.025, 0.018, 0.99);
    if (i < 5) for (let j = 0; j < 7; j++)
      b.box(j % 3 ? 'earth' : 'brick', x, 1.318, 1.21 + j * 0.09, 0.117, j % 2 ? 0.065 : 0.09, 0.086);
    else for (const z of [1.3, 1.47, 1.64]) b.ball('red', x, 1.36, z, 0.08, 0.072, 0.079, 7);
  }
  for (const z of [0.47, -0.58, -1.63]) {
    b.lathe('steel', -1.05, z, 1.158, [[0.29, 0], [0.34, 0.36], [0.36, 0.38], [0.34, 0.41], [0.05, 0.51]], 14);
    b.disc('iron', -1.05, z, 1.66, 0.066, 0.066, 0.058, 8);
  }
  // Brass samovar at the tea end of the counter, with a porcelain pot on the crown.
  b.lathe('bronze', -1.05, -2.92, 1.158, [[0.26, 0], [0.13, 0.12], [0.13, 0.23],
    [0.26, 0.32], [0.29, 0.51], [0.21, 0.66], [0.24, 0.7], [0.15, 0.74]], 14);
  b.rod('bronze', [-1.22, 1.48, -2.92], [-1.46, 1.48, -2.92], 0.03);
  b.rod('bronze', [-1.45, 1.43, -2.92], [-1.45, 1.56, -2.92], 0.03);
  b.box('iron', -1.45, 1.55, -2.92, 0.036, 0.036, 0.13);
  b.ball('ivory', -1.05, 1.98, -2.92, 0.155, 0.13, 0.155);
  b.rod('ivory', [-1.05, 1.95, -2.83], [-1.05, 2.065, -2.66], 0.052, 0.028);
  b.disc('teal', -1.05, -2.92, 2.073, 0.12, 0.12, 0.03, 10);
  b.disc('bronze', -1.05, -2.92, 2.103, 0.035, 0.035, 0.042, 8);
  for (const s of [-1, 1]) {
    b.rod('bronze', [-1.05, 1.66, -2.92 + s * 0.26], [-1.05, 1.66, -2.92 + s * 0.37], 0.041);
    b.box('umber', -1.05, 1.55, -2.92 + s * 0.37, 0.06, 0.15, 0.065);
  }
  b.box('umber', -3, 0.16, -3.2, 0.19, 0.7, 0.19);
  b.box('ivory', -3, 0.86, -3.2, 1.1, 0.08, 0.86);
  tahchin(b, -3, -3.2, 0.94);
  for (const s of [-1, 1]) {
    b.box('cherry', -3 + s * 0.8, 0.16, -3.2, 0.44, 0.48, 0.46);
    b.box('umber', -3 + s * 0.99, 0.64, -3.2, 0.07, 0.47, 0.46);
  }
}

export function draw(b, sign) {
  b.box('pavers', -2, -2, 0, 13.5, 2.15, 19);
  b.floor('porcelain', -2, 0, 12.9, 18.4, 0.16, 2.8);
  b.box('brick', -0.15, -2, -6.25, 8.7, 5, 3.5);
  passage(b);
  upperFloors(b, sign);
  sign(2.1, 3.56, 4.56, 3.83, 0.72, 'رستوران مسلم', 'MOSLEM  •  SABZEH MEYDAN', '#142864', '#fff2d6');
  for (const [x, z] of [[-4.38, -4], [-4.38, 0], [0, 4.38], [4.05, 4.38]]) {
    b.box('stoneRose', x, -2, z, 0.35, 5, 0.35);
    for (const y of [0.18, 0.45, 2.64, 2.88]) b.box('brick', x, y, z, 0.43, 0.11, 0.43);
  }
  // Shallow brick arch over the open side bay facing Sabzeh Meydan.
  const arch = (i, r, x) => [x, 2.22 + (0.53 + r) * sin(PI * i / 16), -2 + (1.83 + r) * cos(PI * i / 16)];
  for (let i = 0; i < 16; i++) {
    const a = arch(i, 0, -4.55), c = arch(i + 1, 0, -4.55);
    b.quad('brick', a, c, arch(i + 1, 0, -4.23), arch(i, 0, -4.23));
    for (const x of [-4.55, -4.23]) {
      const u = arch(i, 0.15, x), v = arch(i + 1, 0.15, x);
      b.quad(i % 2 ? 'brick' : 'bronze', arch(i, 0, x), arch(i + 1, 0, x), v, u);
      b.quad('stoneRose', u, v, [x, 3, v[2]], [x, 3, u[2]]);
    }
  }
  lunch(b, sign);
  for (const [x, z] of [[-3, -3.2], [-2.55, 1.85], [-1, 3.4], [1.75, 3.4]]) {
    b.rod('iron', [x, 2.57, z], [x, 3, z], 0.018);
    b.lathe('bronze', x, z, 2.46, [[0.24, 0], [0.21, 0.07], [0.046, 0.17]], 10);
    b.ball('goldLight', x, 2.45, z, 0.135, 0.11);
    b.floor('lampPool', x, z, 4.5, 4.5, 0.17);
  }
  b.disc('cast', -7.8, -5.2, 0.16, 0.74, 0.74, 0.13, 14);
  b.disc('earth', -7.8, -5.2, 0.29, 0.64, 0.64, 0.02, 14);
  b.tree(-7.8, -5.2, 7.4, 'plane', 0.31);
}
