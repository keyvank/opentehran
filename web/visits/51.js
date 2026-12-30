// OpenTehran scene.pack: east towpath (-11989,-5247) to (-11992,-5186), below footbridge 543936550.
// https://commons.wikimedia.org/wiki/Category:Javanmardan_Park — photos 10–12: tracks, shelters, stone figure and tiled drum.
// https://fa.wikipedia.org/wiki/بوستان_جوانمردان_ایران — cycle route and solar lighting.
// A compressed sculpture walk; the figures, poses, plinth patterns and spacing are interpretations.
const figures = [
  [-3.9, 1, 'archer', 'cast'], [3.9, -0.6, 'falcon', 'carved'],
  [-3.9, -14, 'poet', 'carved'], [3.9, -13, 'pahlavan', 'bronze'],
];
const shelters = [[-8.8, -8], [19.5, 4]];
const banks = [-26.6, -14.4];
const sides = [-1, 1];
const { sin, cos, PI } = Math;

export const site = {
  name: 'Javanmardan-e Iran Park', fa: 'بوستان جوانمردان ایران', kind: 'park',
  x: -11990, z: -5226, angle: 0.05, arrival: [0, 11.8, 0.068],
  caption: 'Walk past tiled sculpture plinths between the Kan River and the blue cycle track.',
  aliases: 'Javanmardane Iran Park Javanmardan Park Javan Mardan Sculpture Walk پارک جوانمردان رود کن',
  lots: [[-3, 5, 27, 30]],
  solids: [
    ...figures.map(([x, z]) => [x, z, 1.52, 1.52]),
    ...banks.map(x => [x, 5, 0.17, 30]),
    ...shelters.map(([x, z]) => [x, z - 1.18, 1.02, 0.32]),
    [7.05, 1.1, 1.98, 0.15], [7.84, -9, 1.35, 0.13],
  ],
};

function drum(b, x, z) {
  b.disc('pavers', x, z, 0.09, 2.25, 2.25, 0.09, 24);
  b.ring('ivory', x, z, 0.19, 2.17, 2.17, 0.08, 24);
  b.disc('carved', x, z, 0.18, 1.68, 1.68, 0.18, 24);
  b.lathe('teal', x, z, 0.36, [[1.61, 0], [1.38, 0.69]], 24);
  const tile = (i, h, lift = 0) => {
    const a = i * PI / 12, r = 1.623 - h / 3 + lift;
    return [x + r * cos(a), 0.36 + h, z + r * sin(a)];
  };
  for (let i = 0; i < 24; i++) {
    const l = i + 0.05, r = i + 0.95;
    b.quad(i % 2 ? 'plum' : 'enamelBlue', tile(l, 0.06), tile(r, 0.06), tile(r, 0.63), tile(l, 0.63));
    b.quad(i % 2 ? 'stoneRose' : 'jade', tile(i + 0.5, 0.09, 0.01), tile(r, 0.34, 0.01),
      tile(i + 0.5, 0.6, 0.01), tile(l, 0.34, 0.01));
  }
  b.disc('slate', x, z, 1.04, 1.49, 1.49, 0.08, 24);
  b.disc('carved', x, z, 1.12, 1.43, 1.43, 0.11, 24);
  for (const s of sides) b.disc('goldLight', x + s * 1.1, z + 0.53, 1.23, 0.1, 0.1, 0.04, 8);
}

function sculpture(b, x, z, pose, stone) {
  drum(b, x, z);
  const archer = pose === 'archer', poet = pose === 'poet', athlete = pose === 'pahlavan';
  const trim = stone === 'carved' ? 'ivory' : 'patina';
  const p = ([u, y, v]) => [x + u, y, z + v];
  const rod = (a, c, r, t = r, k = stone) => b.rod(k, p(a), p(c), r, t, 7);
  const oval = (a, w, h, d, k = stone) => b.ball(k, ...p(a), w, h, d, 7);
  // Fluted coat, sash, collar, carved face and headgear.
  b.lathe(stone, x, z, 0, [[0.56, poet ? 1.48 : athlete ? 2.73 : 2.42], [0.41, 3.01],
    [0.54, 3.53], [0.57, 3.7], [0.23, 3.92], [0.17, 4.1]], 14, 0.68, 0.09);
  b.lathe(trim, x, z, 0, [[0.46, 2.93], [0.45, 3.1]], 12, 0.7);
  b.box('bronze', x, 2.94, z + 0.31, 0.2, 0.14, 0.07);
  oval([0, 4.2, 0.04], 0.27, 0.36, 0.27);
  rod([0, 4.32, 0.27], [0, 4.15, 0.36], 0.033, 0.061);
  if (!athlete) b.lathe(trim, x, z + 0.17, 3.76, [[0, 0], [0.16, 0.14], [0.22, 0.35]], 10, 0.67, 0.16);
  const crown = poet ? 0.39 : 0.29;
  b.lathe(trim, x, z, 4.33, [[0.25, 0], [crown, 0.09], [crown * 0.86, 0.2],
    [0, archer ? 0.51 : 0.32]], 12, 1.06);
  if (poet) oval([0, 4.48, 0], 0.41, 0.09, 0.415);
  for (const s of sides) {
    rod([0.03 * s, 4.28, 0.288], [0.19 * s, 4.29, 0.22], 0.035, 0.012, trim);
    rod([0.25 * s, 3.86, 0.14], [0, 3.49, 0.365], 0.06, 0.039, trim);
    const foot = 0.37 * s, knee = [0.31 * s, 2.12, 0.1 - s * 0.18];
    oval([foot, 1.34, 0.12 - s * 0.2], 0.18, 0.14, 0.32, trim);
    rod([foot, 1.32, -s * 0.2], knee, 0.13, 0.19, trim);
    rod(knee, [s * 0.21, 2.87, 0], 0.2, 0.27);
    const elbow = archer ? [0.96 * s, 3.74, 0.27] : [s * 0.67, 3.15, 0.11];
    const hand = archer ? [s > 0 ? 1.47 : -0.25, 3.99, 0.42] : poet ? [s * 0.45, 3.19, 0.56]
      : athlete ? [s * 0.91, 3.42, 0.54] : s > 0 ? [0.42, 3.06, 0.38] : [-0.59, 2.61, 0.21];
    rod([0.41 * s, 3.67, 0], elbow, 0.215, 0.145);
    rod(elbow, hand, 0.15, 0.094);
    oval(hand, 0.122, 0.15, 0.125);
    if (athlete) { // Paired mil clubs of the zurkhaneh.
      b.lathe('patina', x + s * 0.91, z + 0.54, 3.19, [[0.09, 0], [0.06, 0.4],
        [0.17, 0.59], [0.23, 1.46], [0.18, 1.57], [0, 1.57]], 9);
      b.disc('bronze', x + s * 0.91, z + 0.54, 4.49, 0.235, 0.235, 0.06, 9);
    }
    if (poet) {
      const page = (u, h) => [x + s * u, 3.1 + h + u * 0.25, z + 0.69 - h * 0.38];
      b.quad('cast', page(0, 0), page(0.52, 0), page(0.52, 0.5), page(0, 0.5));
      rod([0, 3.6, 0.5], [0.52 * s, 3.73, 0.5], 0.04);
    }
  }
  if (archer) {
    const bow = t => [1.48 - 0.74 * t * t + 0.12 * t ** 8, 4 + 1.43 * t, 0.42];
    for (let i = -7; i < 7; i++) rod(bow(i / 7), bow((i + 1) / 7), 0.047, 0.047, 'bronze');
    for (const s of sides) rod(bow(s), [-0.25, 4, 0.42], 0.012);
    rod([-0.37, 4, 0.42], [1.85, 4, 0.42], 0.022);
    rod([1.84, 4, 0.42], [2.05, 4, 0.42], 0.078, 0, 'bronze');
  } else if (pose === 'falcon') {
    b.lathe(stone, x + 0.79, z, 1.23, [[0.57, 0], [0.34, 0.52], [0.14, 0.72]], 8, 1, 0.24);
    oval([0.84, 2.13, 0.04], 0.25, 0.46, 0.24);
    oval([0.94, 2.52, 0.12], 0.16, 0.18, 0.17);
    rod([1.02, 2.54, 0.18], [1.22, 2.46, 0.24], 0.09, 0);
    for (const s of sides) rod([0.84 + 0.16 * s, 2.29, 0], [0.62, 1.67, -0.32], 0.15, 0.03, trim);
  }
}

function pavilion(b, x, z) {
  b.disc('pavers', x, z, 0.02, 2.84, 2.84, 0.15, 8);
  b.lathe('red', x, z, 2.76, [[3.09, 0], [1.03, 0.62], [0.23, 1.03], [0, 1.31]], 8);
  b.lathe('cherry', x, z, 2.62, [[3.09, 0], [3.09, 0.15]], 8);
  for (let i = 0; i < 8; i++) {
    const at = (r, y) => [x + r * cos(i * PI / 4), y, z + r * sin(i * PI / 4)];
    b.rod('teal', at(2.23, 0.15), at(2.23, 3.04), 0.071);
    b.rod('iron', at(2.23, 2.13), at(1.09, 3.36), 0.04);
    b.rod('cherry', at(3.12, 2.76), at(1, 3.39), 0.035);
  }
  b.bench(x, z - 1.18, 0);
  b.rod('iron', [x, 3.14, z], [x, 3.82, z], 0.032);
  b.disc('light', x, z, 3.06, 0.21, 0.21, 0.13, 8);
}

function cycleMark(b, x, z, s) {
  for (const d of sides) b.ring('white', x, z + d * 0.55, 0.149, 0.29, 0.29, 0.065, 12);
  const stripe = (u, v, a, c) => {
    const k = 0.035 / Math.hypot(a - u, c - v);
    const p = (i, j, t) => [x + s * (i + t * (c - v) * k), 0.15, z + s * (j - t * (a - u) * k)];
    b.quad('white', p(u, v, -1), p(u, v, 1), p(a, c, 1), p(a, c, -1));
  };
  stripe(0, -0.55, 0.55, -0.32);
  stripe(0.55, -0.32, 0.55, -0.54);
  stripe(0.39, -0.39, 0.39, 0.21);
  stripe(0.39, 0.21, 0, 0.55);
  stripe(0, 0.55, 0, 0.08);
  stripe(0, 0.08, 0.39, -0.39);
  stripe(0, 0.08, 0.52, 0.26);
  stripe(0.52, 0.1, 0.52, 0.4);
}

function trails(b) {
  // Short strips follow the slope. Leave the existing Kan water and bridge deck exposed.
  for (let z = -22; z < 35; z += 6) {
    b.floor('pavers', 0, z, 9.6, 6, 0.12, 3);
    b.floor('pavers', -12, z, 4.8, 6, 0.11, 3);
    b.floor('enamelBlue', 11.5, z, 3.6, 6, 0.12);
    b.floor('leaf', 14.6, z, 2.6, 6, 0.12);
    for (const s of sides) {
      b.floor('ivory', s * 2.36, z, 0.15, 6, 0.14);
      b.floor('brick', s * 2.62, z, 0.33, 6, 0.14);
      b.floor('white', 11.5 + 1.72 * s, z, 0.1, 6, 0.14);
      b.floor('white', 11.5, z + 1.5 * s, 0.082, 1.52, 0.14);
    }
    for (const x of banks) {
      const edge = x < -20 ? -23.4 : -17.6;
      b.quad('pavers', [x, 0.38, z - 3], [edge, 0.04, z - 3], [edge, 0.04, z + 3], [x, 0.38, z + 3], 1, 2);
      b.box('carved', x, 0, z, 0.42, 0.4, 6);
      for (const h of [0.74, 1.16]) b.box('iron', x, h, z, 0.07, 0.07, 6);
      for (const d of [-3, 0]) b.box('teal', x, 0.36, z + d, 0.15, 0.91, 0.15);
    }
  }
  for (const x of banks) b.box('teal', x, 0.36, 35, 0.15, 0.91, 0.15);
  for (const z of [-17, 2, 21]) for (const s of sides) cycleMark(b, 11.5 + s * 0.87, z, s);
  // Eight-point inlays mark the pauses between the sculpture pairs.
  for (const z of [-19, -7, 5, 17]) {
    b.ring('teal', 0, z, 0.146, 1.32, 1.32, 0.1, 16);
    const p = (i, r) => [r * cos(i * PI / 8), 0.15, z + r * sin(i * PI / 8)];
    for (let i = 0; i < 16; i += 2)
      b.quad(i % 4 ? 'ivory' : 'stoneRose', p(i, 0), p(i - 1, 0.63), p(i, 1.16), p(i + 1, 0.63));
    b.disc('teal', 0, z, 0.15, 0.37, 0.37, 0.008, 8);
  }
}

export function draw(b, sign) {
  trails(b);
  for (const args of figures) sculpture(b, ...args);
  for (const args of shelters) pavilion(b, ...args);
  for (const s of sides) {
    for (const z of [-21, -6.4, 9, 25]) {
      const x = 4.45 * s;
      b.rod('iron', [x, 0.06, z], [x, 4.43, z], 0.09, 0.046);
      b.rod('steel', [x, 3.54, z], [x - s * 0.9, 3.89, z], 0.052);
      b.box('light', x - s * 0.92, 3.8, z, 0.6, 0.1, 0.29);
      b.quad('slate', [x - 0.6, 4.64, z - 0.4], [x + 0.6, 4.64, z - 0.4],
        [x + 0.6, 4.2, z + 0.4], [x - 0.6, 4.2, z + 0.4]);
      b.floor('lampPool', x - s, z, 8, 8, 0.201);
    }
    for (const z of [-18, -4, 5.6, 18]) {
      b.flowerBed(s * 4.04, z, 0.79, 1.24, z < 0 ? 'honey' : 'rose');
      b.tree(5.47 * s, z, 1.15, 'hedge');
    }
  }
  for (let i = 0; i < 10; i++) {
    const z = i * 6 - 22;
    b.tree(-29, z, 7 + 2 * cos(i), i % 3 ? 'plane' : 'cedar');
    b.tree(23 + sin(i), z, 9 + sin(i * 3), 'plane');
    if (z < -12 || z > -4) b.tree(-8 + 0.45 * sin(i), z, 7 + sin(i), i % 2 ? 'cypress' : 'plane');
    if (z < -12 || z > 4) b.tree(7, z, 6 + cos(i), i % 3 ? 'cypress' : 'cedar');
  }
  for (const [x, z, w] of [[7.05, 1.1, 3.96], [7.84, -9, 2.7]]) {
    for (const s of sides) b.box('iron', x + s * (w / 2 - 0.17), 0, z, 0.12, 2.44, 0.12);
    b.box('bronze', x, 0.84, z, w, 1.52, 0.19);
    b.box('goldLight', x, 2.36, z, w, 0.055, 0.25);
  }
  sign(7.05, 1.86, 1.23, 3.85, 0.89, site.fa, site.name, '#104445', '#fff0cd');
  sign(7.05, 1.15, 1.23, 3.85, 0.5, 'گذر تندیس‌ها • رود کن', 'Sculpture Walk · Kan River', '#164f53', '#fff0cd');
  sign(7.84, 1.6, -8.87, 2.59, 1.42, 'مسیر دوچرخه', 'Cycle Track', '#1b4e80', '#ffffff');
}
