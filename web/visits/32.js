// OSM via data/search.gz: گل فروشی گل آذین (6946,4202), on the north edge
// of Mahallati, distinct from the western hall in destinations/khavaran.js.
// data/scene.pack: parallel to (6888,4179)–(7004,4195), facing into the bazaar.
// Shop dimensions, lantern roof, lettering and flower arrangements are interpretations.
const sides = [-1, 1];
export const site = {
  name: 'Gol Azin Florist · Mahallati Flower Market', fa: 'گل‌فروشی گل‌آذین · بازار گل محلاتی',
  kind: 'shop', x: 6946, z: 4202, angle: 0.137,
  arrival: [0, 12.5, 0.075],
  caption: 'Walk between the flower buckets to the wrapping bench and ribboned wreath.',
  aliases: 'Golazin Gol Azin Mahalati Bazar Gol گل فروشی گل آذین بازار گل شهید محلاتی',
  lots: [[0, 0, 5.8, 6.7]],
  solids: [[0, -6.24, 1.25, 0.1], [0, -5.57, 0.89, 0.59],
    ...sides.flatMap(s => [
      [s * 5.5, 0, 0.1, 6.35], [s * 4.55, -6.24, 1, 0.1],
      [s * 3.22, 5.25, 2.18, 1.1], [s * 3.1, -1, 0.76, 2.2],
    ])],
};

const { cos, sin, PI } = Math;
const colours = ['rose', 'red', 'ivory', 'honey', 'orange', 'plum', 'white', 'lemon'];

// Petals fold out from a shared centre. Tilt each head away from the stem
// bundle, with deeper cups on the reds and a broad dark eye on the yellows.
function bloom(b, x, y, z, t, tilt, r, key) {
  const c = cos(t), s = sin(t), up = Math.sqrt(1 - tilt * tilt);
  const point = (a, w, h) => {
    const u = w * cos(a), v = w * sin(a), d = up * u + tilt * h;
    return [x + c * d - s * v, y + up * h - tilt * u, z + s * d + c * v];
  };
  const gold = key === 'lemon' || key === 'honey';
  const rose = key === 'red' || key === 'rose';
  const cup = r * (rose ? 0.86 : 0.28);
  for (let j = 0; j < 5; j++) {
    const a = t + j * 2 * PI / 5;
    b.quad(key, [x, y, z], point(a - 0.63, r * 0.76, cup * 0.53),
      point(a, r, cup), point(a + 0.63, r * 0.76, cup * 0.53));
  }
  if (rose) for (let j = 0; j < 3; j++) {
    const a = t + j * 2 * PI / 3;
    b.quad(key === 'rose' ? 'red' : 'cherry', [x, y, z], point(a - 1.05, r * 0.35, cup * 0.55),
      point(a, r * 0.49, cup * 0.91), point(a + 1.05, r * 0.35, cup * 0.55));
  }
  const eye = i => point(t + i * PI / 2, r * (gold ? 0.47 : 0.31), cup * (rose ? 0.63 : 0.42));
  b.quad(gold ? 'umber' : 'honey', eye(0), eye(1), eye(2), eye(3));
}

function bunch(b, x, y, z, j, wrapped = false) {
  const key = colours[j % colours.length];
  b.lathe(wrapped ? 'stoneRose' : j % 3 ? 'slate' : 'steel', x, z, y,
    [[wrapped ? 0.08 : 0.16, 0], [0.22, 0.33]], 7);
  b.lathe(wrapped ? 'rose' : 'teal', x, z, y + 0.29, [[0.223, 0], [0.23, 0.055]], 7);
  for (let i = 0; i < 9; i++) {
    const t = i * 2.4 + j + x, c = cos(t), s = sin(t), r = 0.107 * Math.sqrt(i);
    const u = x + r * c, v = z + r * s, h = y + 0.78 - i * 0.018 + 0.055 * sin(t + i * 2);
    b.quad('leaf', [x - s * 0.03, y + 0.22, z + c * 0.03], [x + s * 0.03, y + 0.22, z - c * 0.03],
      [u + s * 0.014, h, v - c * 0.014], [u - s * 0.014, h, v + c * 0.014]);
    b.quad(i % 4 ? 'leaf' : 'teal', [x, y + 0.28, z],
      [u + 0.11 * s, h - 0.13, v - 0.11 * c], [u + c * 0.15, h + 0.04, v + s * 0.15],
      [u - 0.11 * s, h - 0.16, v + 0.11 * c]);
    b.quad('leaf', [x, y + 0.27, z], [x + c * 0.19 + s * 0.1, y + 0.46, z + s * 0.19 - c * 0.1],
      [x + c * 0.36, y + 0.43 + 0.12 * sin(3 * t), z + s * 0.36],
      [x + c * 0.19 - s * 0.1, y + 0.41, z + s * 0.19 + c * 0.1]);
    bloom(b, u, h, v, t, 0.27 + i * 0.077, 0.132, wrapped && i % 3 === 0 ? 'ivory' : key);
  }
}

function display(b, s) {
  const x = s * 3.22;
  for (let row = 0; row < 3; row++) {
    const y = 0.32 + row * 0.54, z = 5.97 - row * 0.72;
    b.box('umber', x, 0.1, z, 4.34, y - 0.155, 0.72);
    b.box('bronze', x, y - 0.055, z, 4.4, 0.055, 0.75);
    for (let i = 0; i < 6; i++)
      bunch(b, s * (1.42 + i * 0.72), y, z, 2 * row + Math.floor(i / 2) + (s > 0 ? 3 : 0));
  }
  // Two runs of striped canvas with scalloped hems and folding steel arms.
  for (let i = 0; i < 11; i++) {
    const a = s * (1 + i * 0.42), d = a + s * 0.42, k = i % 2 ? 'ivory' : 'teal';
    b.quad(k, [a, 3.34, 4.1], [d, 3.34, 4.1], [d, 2.94, 6.6], [a, 2.94, 6.6]);
    const hem = (j, top) => [a + s * j * 0.105, top ? 2.94 : 2.78 - 0.12 * sin(j * PI / 4), 6.6];
    for (let j = 0; j < 4; j++)
      b.quad(k, hem(j), hem(j + 1), hem(j + 1, true), hem(j, true));
  }
  b.box('iron', x, 3.27, 4.1, 4.68, 0.07, 0.07);
  b.box('iron', x, 2.88, 6.54, 4.68, 0.06, 0.06);
  b.box('goldLight', x, 2.81, 6.46, 4.28, 0.05, 0.07);
  b.floor('lampPool', x, 6.46, 5, 4, 0.19);
  b.rod('steel', [s * 5.5, 2.14, 4.1], [s * 5.5, 2.94, 6.53], 0.04);
  for (let j = 0; j < 20; j++) {
    const u = x + 2.06 * sin(5.7 * j + s), v = 6.55 + 0.56 * (1 + sin(3.9 * j));
    b.quad(colours[(j + 1 + s) % 8], [u, 0.145, v], [u + 0.07, 0.146, v - 0.02],
      [u + 0.04, 0.16, v + 0.055], [u - 0.02, 0.15, v + 0.06]);
  }
}

function roof(b) {
  const arc = (i, z) => [2.35 * cos(PI * i / 12), 3.56 + 1.36 * sin(PI * i / 12), z];
  for (let i = 0; i < 12; i++) {
    b.quad('clear', arc(i, -6.4), arc(i + 1, -6.4), arc(i + 1, 6.6), arc(i, 6.6));
    if (i % 3 === 0) b.rod('steel', arc(i, -6.4), arc(i, 6.6), 0.045, 0.045, 4);
    for (const z of [-6.3, -3.1, 0.1, 3.3, 6.6])
      b.rod(z === 6.6 ? 'teal' : 'steel', arc(i, z), arc(i + 1, z), 0.08, 0.08, 5);
    b.rod('bronze', [0, 3.55, 6.6], arc(i, 6.6), 0.022, 0.022, 4);
  }
  for (const z of [-6.26, -3.1, 0.1, 3.3]) {
    b.box('iron', 0, 3.4, z, 11.1, 0.15, 0.12);
    b.rod('iron', [0, 4.9, z], [0, 3.08, z], 0.026);
    b.lathe('teal', 0, z, 2.92, [[0.3, 0], [0.09, 0.2]], 9);
    b.disc('goldLight', 0, z, 2.86, 0.18, 0.18, 0.09, 9);
    b.floor('lampPool', 0, z, 6, 6, 0.21);
  }
  for (const s of sides) {
    const x = s * 5.5, u = s * 2.35;
    b.box('teal', u, 3.43, 0.1, 0.16, 0.19, 13.15);
    b.quad('ivory', [u, 3.56, -6.4], [x, 3.37, -6.4], [x, 3.37, 4.1], [u, 3.56, 4.1]);
    b.box('brick', x, -0.3, 0, 0.17, 1.3, 12.6);
    b.wall('clear', [x, -6.3], [x, 4.1], 1, 2.37);
    for (const y of [0.94, 2.55, 3.29]) b.box('teal', x, y, -1.1, 0.2, 0.11, 10.5);
    for (const z of [-6.26, -3.1, 0.1, 3.3, 4.1, 6.26])
      b.box('iron', x, -0.1, z, 0.14, z > 5 ? 3.1 : 3.58, 0.14);
    b.box('porcelain', s * 4.55, -0.3, -6.24, 2, 3.7, 0.18);
    b.box('teal', s * 2.4, 2.48, -6.24, 2.32, 0.92, 0.18);
    b.rod('steel', [u, 3.42, 3.3], [u, 3.14, 6.59], 0.06, 0.06, 5);
    // Floral sprays tied along the iron fanlight above the shop name.
    for (let j = 0; j < 8; j++) {
      const a = 0.32 + j * 0.14, p = s * 2.35 * cos(a), y = 3.56 + 1.36 * sin(a);
      b.quad('leaf', [p - 0.26, y, 6.69], [p, y + 0.18, 6.66],
        [p + 0.26, y, 6.69], [p + 0.22 * s, y - 0.21, 6.65]);
      bloom(b, p, y, 6.71, PI / 2, 1, 0.156, j % 3 ? 'ivory' : 'rose');
    }
  }
}

function wreath(b) {
  b.box('teal', 0, -0.2, -6.24, 2.5, 3.6, 0.18);
  for (const s of sides) {
    b.rod('earth', [s * 0.68, 0.13, -5.21], [0, 2.26, -5.57], 0.045);
    b.quad('rose', [0, 1.05, -5.33], [s * 0.19, 1.04, -5.33],
      [s * 0.51, 0.37, -5.16], [s * 0.26, 0.52, -5.16]);
    b.quad('red', [0, 1.02, -5.24], [s * 0.31, 1.15, -5.19],
      [s * 0.35, 0.88, -5.22], [s * 0.09, 0.94, -5.23]);
  }
  b.box('rose', 0, 0.92, -5.22, 0.17, 0.15, 0.11);
  b.rod('earth', [0, 0.13, -6.05], [0, 2.26, -5.57], 0.045);
  for (let i = 0; i < 24; i++) {
    const a = i * PI / 12, x = cos(a), y = sin(a);
    b.quad('leaf', [x * 0.4, 1.72 + y * 0.43, -5.55], [x * 0.62 - y * 0.22, 1.72 + y * 0.67 + x * 0.22, -5.6],
      [x * 0.9, 1.72 + y * 0.93, -5.5], [x * 0.62 + y * 0.22, 1.72 + y * 0.67 - x * 0.22, -5.6]);
    bloom(b, x * 0.63, 1.72 + y * 0.67, -5.42, PI / 2, 1, 0.17, i % 3 ? 'ivory' : 'rose');
  }
}

export function draw(b, sign) {
  b.floor('pavers', 0, 0.65, 11.8, 14.4, 0.13, 3);
  b.floor('porcelain', 0, 0.96, 2.1, 13.6, 0.158, 2.1);
  roof(b);
  wreath(b);
  for (const s of sides) {
    display(b, s);
    const x = s * 3.1, y = s < 0 ? 0.45 : 0.96;
    b.box('teal', x, 0.11, -1, 1.48, y - 0.11, 4.4);
    b.box('stoneRose', x, y, -1, 1.54, 0.08, 4.44);
    for (const d of sides) b.rod('iron', [x + d, 2.55, 1.25], [x + d, 3.45, 1.25], 0.017);
    b.box('umber', x, 2.24, 1.25, 2.75, 0.64, 0.09);
    sign(x, 2.56, 1.31, 2.68, 0.58, s < 0 ? 'گیاهان زینتی' : 'بسته‌بندی گل',
      s < 0 ? 'Houseplants' : 'Bouquet wrapping', '#154948', '#fff1cf');
  }
  // A nursery bench of broad lance leaves opposite ready-to-wrap bouquets,
  // stocks of kraft paper and a row of ribbon reels.
  for (let i = 0; i < 5; i++) {
    const z = 0.72 - 0.85 * i;
    b.lathe('brick', -3.1, z, 0.53, [[0.19, 0], [0.31, 0.4], [0.34, 0.46]], 8);
    for (let j = 0; j < 13; j++) {
      const a = j * 2.4 + i, r = 0.16 + 0.036 * j, h = 2.3 - 0.061 * j + 0.23 * cos(i * 4);
      const leaf = (d, w, y) => [-3.1 + d * cos(a) - w * sin(a), y, z + d * sin(a) + w * cos(a)];
      b.quad(j % 3 ? 'leaf' : 'teal', leaf(0, 0, 0.85), leaf(r * 0.64, 0.14, h - 0.18),
        leaf(r, 0, h), leaf(r * 0.59, -0.14, h - 0.25));
    }
    if (i < 3) bunch(b, 3.15, 1.04, z, i * 3, true);
    b.disc(colours[i], 2.54, z, 1.04, 0.13, 0.13, 0.12, 8);
    b.disc('ivory', 2.54, z, 1.16, 0.06, 0.06, 0.015, 6);
    b.disc(i % 2 ? 'ivory' : 'stoneRose', 2.91 + i * 0.19, -2.68, 1.04, 0.09, 0.09, 0.78 + i * 0.07, 7);
  }
  b.box('bronze', 0, 2.77, 6.62, 4.88, 1.1, 0.18);
  sign(0, 3.32, 6.73, 4.76, 1, 'گل‌آذین · بازار گل محلاتی', 'Gol Azin · Mahallati Flower Market', '#69223f', '#fff5db');
  bloom(b, 0, 4.19, 6.69, PI / 2, 1, 0.37, 'rose');
}
