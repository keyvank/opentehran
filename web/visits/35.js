// OpenTehran search: بستنی اکبر مشتی (3388,3037); centre and bearing from the
// 14.56 m shopfront in scene.pack, west side of Rey Street.
// https://fa.wikipedia.org/wiki/بستنی_اکبر_مشتی — Rey shop and cardamom faloodeh.
// https://www.mehrnews.com/news/3914673 — wafer stacks and press clippings at
// the family's later Tajrish shop. Rey elevation, colours and queue are interpretive.
const queue = [
  // x, z, facing, scale, coat, hair or scarf, cone
  [-2.78, 2.08, 3.27, 1.02, 'enamelBlue', 'umber'],
  [-3.27, 2.74, 2.54, 0.96, 'teal', 'honey'],
  [-4.02, 3.09, 2.08, 1.05, 'earth', 'iron'],
  [-4.83, 3.37, 1.96, 0.94, 'slate', 'plum'],
  [2.85, 2.09, 3.1, 0.97, 'plum', 'rose'],
  [3.36, 2.77, 3.84, 0.9, 'jade', 'umber'],
  [4.1, 3.17, 4.27, 1.04, 'slate', 'iron'],
  [2.02, 3.49, 0.8, 0.81, 'red', 'umber', 'lemon'],
];

export const site = {
  name: 'Akbar Mashti Ice Cream · Rey Street', fa: 'بستنی اکبر مشتی خیابان ری', kind: 'food',
  x: 3387, z: 3038, angle: -1.292497, arrival: [-1.25, 13.45, 0.125], aim: [0, 2],
  caption: 'Rey Street · Saffron ice cream with pistachios and frozen cream between round wafers.',
  aliases: 'Akbar Mashdi Bastani Sonnati Ray St faloodeh اکبر مشدی بستنی سنتی زعفرانی فالوده',
  lots: [[0, 0, 7.4, 3.2]],
  solids: [[0, -0.75, 7.15, 2.4], [-6.15, 2.29, 1, 0.65], [6.15, 2.29, 1, 0.65],
    ...queue.map(([x, z]) => [x, z, 0.2, 0.17])],
};

const sides = [-1, 1];

function customer(b, x, z, angle, scale, coat, hair, cone) {
  const c = Math.cos(angle), s = Math.sin(angle), staff = hair === 'white';
  const scarf = !staff && hair !== 'iron' && hair !== 'umber';
  const p = (u, h, v) => [x + scale * (c * u + s * v), 0.11 + scale * h, z + scale * (c * v - s * u)];
  const limb = (key, a, end, r, t) => b.rod(key, a, end, r * scale, t * scale, 6);
  const head = (key, a, r, h) => b.ball(key, ...a, scale * r, scale * h, scale * r, 7);
  const turn = (key, v, profile) => {
    const [u, y, w] = p(0, 0, v);
    b.lathe(key, u, w, y, profile.map(([r, h]) => [r * scale, h * scale]), 8);
  };
  turn(coat, 0, [[0.21, scarf ? 0.58 : 0.83], [0.157, 1.06], [0.2, 1.35], [0.08, 1.44]]);
  limb('stoneRose', p(0, 1.41, 0), p(0, 1.56, 0), 0.072, 0.078);
  head('stoneRose', p(0, 1.585, 0.025), 0.119, 0.156);
  turn(hair, -0.025, [[0.135, scarf ? 1.41 : 1.6], [0.143, 1.69], [0.095, 1.75], [0, 1.77]]);
  if (!scarf) limb('umber', p(0, 1.51, -0.069), p(0, 1.63, -0.06), 0.082, 0.107);
  limb('stoneRose', p(0, 1.577, 0.132), p(0, 1.558, 0.172), 0.021, 0.004);
  if (scarf) {
    turn(hair, 0, [[0.18, 1.36], [0.205, 1.405], [0.13, 1.49]]);
    limb(hair, p(0.135, 1.41, -0.11), p(0.087, 1.05, -0.158), 0.082, 0.046);
  }
  if (staff) turn('red', -0.025, [[0.144, 1.63], [0.146, 1.66]]);
  for (const k of sides) {
    if (!staff) {
      const heel = p(0.106 * k, 0.073, 0.063 * k);
      limb('iron', heel, p(0.097 * k, 0.91, 0), 0.071, 0.105);
      const toe = p(0.106 * k, 0.062, 0.063 * k + 0.151);
      limb('umber', heel, toe, 0.075, 0.059);
      limb('umber', toe, p(0.106 * k, 0.049, 0.063 * k + 0.21), 0.059, 0);
    }
    const elbow = p(0.252 * k, 1.055, 0.07), raised = k < 0 && cone;
    const hand = raised ? p(-0.2, 1.25, staff ? 0.43 : 0.29) : p(k * 0.24, 0.84, 0.155);
    limb(coat, p(0.155 * k, 1.345, 0), elbow, 0.091, 0.072);
    limb(coat, elbow, hand, 0.072, 0.047);
    limb('stoneRose', hand, [hand[0], hand[1] + (raised ? 0.09 : -0.096), hand[2]], 0.059, 0.035);
    if (raised) {
      const [a, h, d] = hand;
      b.lathe('honey', a, d, h, [[0, -0.065], [0.078, 0.127], [0.083, 0.147]], 8);
      head(cone, [a, h + 0.181, d], 0.105, 0.096);
    } else if (k < 0 && scarf && hair !== 'rose') {
      const [a, h, d] = p(-0.3, 0.607, 0.17);
      for (const side of sides)
        limb('earth', p(-0.24, 0.77, 0.155), [a + side * 0.089, h, d], 0.012, 0.012);
      b.box('ivory', a, h - 0.31, d, 0.3, 0.31, 0.123);
      b.box('cherry', a, h - 0.264, d, 0.304, 0.063, 0.129);
    }
    const [a, h, d] = p(0.047 * k, 1.603, 0.135);
    b.box('umber', a, h, d, 0.019, 0.014, 0.019);
  }
}

// Projecting confectioner's emblems: crossed strips follow the taper of the wafer.
function emblem(b, x, flavour) {
  const z = 3.36;
  b.lathe('honey', x, z, 3.21, [[0, 0], [0.297, 0.77], [0.325, 0.8]], 16);
  const point = (t, h) => [x + (0.008 + 0.3 * h) * Math.sin(t), 3.21 + 0.77 * h,
    z + (0.008 + 0.3 * h) * Math.cos(t)];
  for (const k of sides) for (let i = -4; i <= 4; i++) for (let j = 1; j < 5; j++) {
    const h = j / 5, a = i * 0.48 + k * (h - 0.5) * 1.36, t = a + k * 0.272;
    b.quad('bronze', point(a, h), point(a + 0.076, h), point(t + 0.076, h + 0.2), point(t, h + 0.2));
  }
  b.ball(flavour, x, 4.09, z, 0.397, 0.315, 0.37, 14);
  b.ball('ivory', x - 0.05, 4.37, z, 0.254, 0.216, 0.24, 12);
  b.ball('red', x, 4.59, z, 0.083, 0.084, 0.081, 7);
  for (let i = -2; i <= 2; i++) {
    const u = x + 0.134 * i, d = z + 0.36 - i * i * 0.024;
    b.rod('leaf', [u, 4.1, d], [u + 0.047, 4.16, d], 0.021, 0.013, 5);
  }
}

function counter(b) {
  b.box('teal', 0, -0.3, 1.16, 10.36, 1.17, 0.86);
  b.wall('poolTile', [-5.18, 1.6], [5.18, 1.6], 0.3, 0.55, 9.42, 0.5);
  b.box('steel', 0, 0.85, 1.17, 10.4, 0.09, 0.96);
  b.box('teal', 0, 0.19, 1.6, 10.36, 0.115, 0.042);
  for (const k of sides) {
    b.box('ivory', k * 3.57, 0.94, 1.15, 3.19, 0.128, 0.98);
    // Nested cones beside the lidded steel churn.
    const x = 4.56 * k;
    b.disc('steel', x, 1.13, 1.067, 0.298, 0.298, 0.26, 14);
    b.lathe('white', x, 1.13, 1.32, [[0.32, 0], [0.27, 0.062], [0, 0.085]], 14);
    b.disc('iron', x, 1.13, 1.4, 0.056, 0.056, 0.057, 8);
    for (let j = 0; j < 3; j++) {
      const u = k * (3.53 + 0.19 * j);
      for (let i = 0; i < 4 + j; i++)
        b.lathe('honey', u, 1.29, 1.07 + 0.042 * i, [[0.091, 0], [0.079, 0.042], [0, 0.22]], 7);
    }
  }
  // Lit, sloped glass case. The centre is left clear of both queues.
  b.quad('clear', [-2, 0.94, 1.63], [2, 0.94, 1.63], [2, 1.42, 1.45], [-2, 1.42, 1.45]);
  b.floor('clear', 0, 1.11, 4, 0.68, 1.42);
  for (const x of [-2, 2])
    b.quad('clear', [x, 0.94, 0.77], [x, 0.94, 1.63], [x, 1.42, 1.45], [x, 1.42, 0.77]);
  b.box('steel', 0, 1.4, 1.45, 4.08, 0.064, 0.075);
  b.box('fluorescent', 0, 1.365, 1.42, 3.98, 0.028, 0.04);
  for (const x of [-2, -0.79, 2])
    b.rod('steel', [x, 0.93, 1.63], [x, 1.44, 1.45], 0.027, 0.027, 6);
  for (const [i, colour] of ['ivory', 'rose', 'honey', 'lemon', 'earth', 'white'].entries()) {
    const x = -0.56 + i * 0.46;
    b.box('metal', x, 0.939, 1.19, 0.43, 0.084, 0.62);
    b.ball(colour, x, 1.029, 1.19, 0.204, 0.108, 0.284, 8);
    b.rod('steel', [x, 1.08, 1.05], [x + 0.1, 1.29, 0.89], 0.022, 0.015, 5);
  }
  for (const x of [-1.77, -1.4, -1.03]) for (let i = 0; i < 4; i++) {
    const h = 0.942 + 0.104 * i;
    b.disc('lemon', x, 1.28, h + 0.013, 0.129, 0.13, 0.078, 8);
    for (const dy of [0, 0.091]) b.disc('stoneRose', x, 1.28, h + dy, 0.164, 0.164, 0.013, 9);
    for (const k of sides) b.box(k < 0 ? 'ivory' : 'leaf', x + k * 0.056, h + 0.03, 1.39, 0.04, 0.039, 0.033);
  }
}

export function draw(b, sign) {
  b.box('pavers', 0, -0.36, 0.65, 14.5, 0.46, 7.54);
  b.floor('porcelain', 0, 1.21, 10.4, 4.64, 0.11, 2);
  b.floor('teal', 0, 3.47, 10.4, 0.09, 0.116);
  b.box('brick', 0, -0.45, -2.13, 14.3, 3.56, 2.04);
  b.wall('porcelain', [-5.24, -1.1], [5.24, -1.1], 0, 3.1, 6, 2);
  b.box('teal', 0, 1.97, -1.08, 10.41, 0.102, 0.06);
  b.box('stoneRose', 0, 3.1, -0.09, 14.3, 4.1, 6.12);
  b.floor('ivory', 0, 0.97, 10.5, 4.13, 3.1);
  b.box('brick', 0, 6.93, 0, 14.45, 0.29, 6.37);
  b.box('carved', 0, 7.22, 0, 14.66, 0.13, 6.52);
  for (let i = -2; i <= 2; i++) {
    const x = 2.77 * i;
    b.box('brick', x, 4.81, 3, 2.37, 2.02, 0.16);
    b.box('glass', x, 4.94, 3.09, 2.1, 1.76, 0.045);
    if (i === -1 || i === 2) {
      const drop = i === -1 ? 0.69 : 0.39;
      b.box('ivory', x, 6.25 - drop, 3.123, 2.02, drop, 0.014);
      b.box('bronze', x, 6.25 - drop, 3.129, 2.02, 0.042, 0.016);
    }
    b.box(i === 1 ? 'light' : 'teal', x, 6.29, 3.12, 2.05, 0.38, 0.025);
    b.box('carved', x, 4.84, 3.14, 2.43, 0.095, 0.27);
    b.box('ivory', x, 6.24, 3.15, 2.1, 0.055, 0.062);
    for (const u of [-1.04, -0.36, 0.36, 1.04]) b.box('ivory', x + u, 4.93, 3.15, 0.051, 1.79, 0.06);
    for (let j = -4; j <= 4; j++) b.box('iron', x + j * 0.25, 4.93, 3.29, 0.025, 0.53, 0.028);
    b.box('iron', x, 5.44, 3.29, 2.1, 0.045, 0.055);
  }
  for (const k of sides) {
    const x = k * 6.16;
    b.box('teal', x, -0.45, 0.89, 1.98, 3.55, 4.08);
    b.box('glass', x, 0.17, 2.95, 1.52, 2.62, 0.054);
    for (const u of [-0.76, 0, 0.76]) b.box('steel', x + u, 0.14, 3, 0.05, 2.65, 0.055);
    for (const u of [-0.09, 0.09]) b.box('bronze', x + u, 0.88, 3.06, 0.04, 0.53, 0.085);
    // Framed newspaper collages behind the sellers.
    for (let i = 0; i < 4; i++) {
      const u = k * (1.34 + i);
      b.box('umber', u, 1.01, -1.04, 0.87, 0.86, 0.06);
      b.box('ivory', u, 1.06, -1, 0.77, 0.76, 0.03);
      b.box('cast', u + 0.16, 1.35, -0.97, 0.31, 0.35, 0.024);
      for (let j = 0; j < 5; j++) b.box('metal', u - 0.18, 1.19 + j * 0.11, -0.97, 0.26, 0.026, 0.016);
    }
    b.box('bronze', 2.57 * k, 2.16, -1, 4.38, 0.78, 0.17);
    sign(2.57 * k, 2.55, -0.89, 4.27, 0.69, k < 0 ? 'بستنی سنتی زعفرانی' : 'فالوده هل و گلاب',
      k < 0 ? 'SAFFRON  &  PISTACHIO' : 'CARDAMOM  &  ROSEWATER', '#155458', '#fff1be');
    b.floor('fluorescent', k * 2.54, 1.6, 4.34, 0.117, 3.08);
    b.floor('lampPool', k * 2.6, 2.31, 6, 4, 0.13);
    b.rod('steel', [k * 5.13, 2.32, 2.89], [k * 5.13, 2.79, 4.08], 0.036, 0.026, 6);
  }
  b.box('teal', 0, 3.08, 3.08, 14.38, 1.66, 0.27);
  for (const y of [3.13, 4.62]) b.box('goldLight', 0, y, 3.23, 14.36, 0.054, 0.046);
  b.box('bronze', 0, 3.18, 3.26, 7.59, 1.44, 0.14);
  sign(0, 3.9, 3.35, 7.44, 1.33, 'بستنی اکبر مشتی', 'AKBAR  MASHTI  ICE  CREAM', '#fff1cf', '#971f21');
  for (const k of sides) {
    emblem(b, 4.47 * k, k < 0 ? 'lemon' : 'rose');
    for (let i = 0; i < 3; i++)
      b.box('ivory', (5.88 + 0.156 * i) * k, 3.67 + 0.21 * i, 3.23, 1.24 - 0.312 * i, 0.06, 0.047);
  }
  // Scalloped roll-out canvas over the pavement.
  b.rod('steel', [-5.2, 2.78, 4.06], [5.2, 2.78, 4.06], 0.047, 0.047, 7);
  for (let i = 0; i < 25; i++) {
    const x = (i - 12) * 0.416, key = i % 2 ? 'ivory' : 'cherry';
    b.quad(key, [x - 0.208, 2.81, 4.11], [x + 0.208, 2.81, 4.11],
      [x + 0.208, 3.11, 3.18], [x - 0.208, 3.11, 3.18]);
    const hem = j => [x + j * 0.104, 2.59 + j * j * 0.028, 4.11];
    for (let j = -2; j < 2; j++)
      b.quad(key, hem(j), hem(j + 1), [x + (j + 1) * 0.104, 2.81, 4.11], [x + j * 0.104, 2.81, 4.11]);
  }
  counter(b);
  customer(b, -2.57, 0.44, -0.12, 1.02, 'white', 'white', 'lemon');
  customer(b, 2.98, 0.44, -0.14, 1, 'white', 'white', 'ivory');
  for (const person of queue) customer(b, ...person);
}
