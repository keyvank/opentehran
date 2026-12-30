// Tandis Center lobby corridor (Karnaval, 2019): LNbzYlc8tt1DIXwE, QOIZ0LdvkzI2PDIM,
// cw6xWrepArKHA1rY, aq8AnvGS8WSkXHog, atNTBqUQzgYLLaYn.
export const section = {
  title: 'Tandis Center · polished granite lobby floor and FAVIANA gallery',
  fa: 'مرکز خرید تندیس · کف گرانیتی لابی و گالری فاویانا',
  photos: [
    'https://media.karnaval.ir/uploads/2019/03/LNbzYlc8tt1DIXwE-1551870474800.jpg',
    'https://media.karnaval.ir/uploads/2019/03/QOIZ0LdvkzI2PDIM-1551870467940.jpg',
    'https://media.karnaval.ir/uploads/2019/03/cw6xWrepArKHA1rY-1551870471810.jpg',
    'https://media.karnaval.ir/uploads/2019/03/aq8AnvGS8WSkXHog-1551870470701.jpg',
    'https://media.karnaval.ir/uploads/2019/03/atNTBqUQzgYLLaYn-1551870473396.jpg'
  ],
  observed: 'Tandis Center gallery corridor: 60 cm polished brown-grey speckled granite/terrazzo tiles with fine dark joints and long reflections, cream-white ceiling with rows of round recessed downlights and a central linear diffuser. Left, a glossy white shoe/bag boutique has brass-legged white display shelves, raised gold Persian calligraphy (partly cropped/illegible), then a travertine niche with dried branches. Right, the white FAVIANA panel carries gold serif lettering, "EVENING DRESS", a round cross crest and scrollwork; its window has black marble with gold veins, a blue-lit curved arch and evening gowns in black, blush, cream and red. Karnaval page: karnaval.ir/things-to-do/tandis-shopping-center-tehran.',
  estimated: 'Scaled from 60 cm tiles and standard 1.65 m eye height. Shop depths, shelf products, far bays and ceiling services are simplified; the cropped left calligraphy is rendered as raised gold relief rather than guessed text. The LC Waikiki photo supplies only the adjacent black polished lobby threshold and mirror-like floor character.',
  camera: [0.22, 1.66, 6.5],
  target: [0, 1.12, -4.4]
};

export function draw(b, sign) {
  const { sin, cos, PI } = Math;
  const white = '#e9e7e1', gloss = '#f1f0eb', brass = 'metal:#c9a45b', gold = 'metal:#e0b86e';
  const dark = 'metal:#252426', glass = 'glass:#9fb1b8', warm = 'glow:#fff1cf', blue = 'glow:#9ad9ff';
  const hash = (i, j) => { const t = sin(i * 127.1 + j * 311.7) * 43758.5453; return t - Math.floor(t); };
  const wallX = (key, x, z1, z2, y1, y2, u = 1, v = 1) =>
    b.quad(key, [x, y1, z1], [x, y1, z2], [x, y2, z2], [x, y2, z1], u, v);
  const wallZ = (key, z, x1, x2, y1, y2, u = 1, v = 1) =>
    b.quad(key, [x1, y1, z], [x2, y1, z], [x2, y2, z], [x1, y2, z], u, v);
  const tube = (a, c, r = .02, key = brass, n = 6) => b.rod(key, a, c, r, r, n);
  const yz = (x, z, y) => [x, y, z];

  // Glossy granite lobby floor: 10 x 50 tiles over a recessed dark grout bed.
  b.box('#38342f', 0, -.12, -6, 6.15, .116, 30.2);
  const stone = ['#827a6e', '#8c8376', '#777066', '#938a7b', '#7e766b', '#897f72'];
  const fleck = ['#5c554c', '#a79e8e', '#c0b5a2', '#665e54', '#9b9181'];
  for (let i = -5; i < 5; i++) for (let j = -35; j < 15; j++) {
    const x = i * .6 + .3, z = j * .6 + .3, n = hash(i, j);
    b.floor(stone[Math.floor(hash(i + 20, j - 9) * 6)], x, z, .594, .594, 0);
    for (let k = 0; k < 4; k++) {
      const u = hash(i * 5 + k, j * 7 - k), v = hash(i * 13 - k, j * 3 + k);
      const w = .018 + .055 * hash(i + k, j + k * 3), d = .012 + .032 * hash(j - k, i + k);
      b.quad(fleck[Math.floor(hash(i * 3 + j, k) * 5)],
        [x - .26 + u * .52, .0015, z - .26 + v * .52],
        [x - .26 + u * .52 + w, .0015, z - .26 + v * .52],
        [x - .26 + u * .52 + w, .0015, z - .26 + v * .52 + d],
        [x - .26 + u * .52, .0015, z - .26 + v * .52 + d]);
    }
    if (n > .68) b.quad('#c8c0b1', [x - .04, .002, z - .22], [x + .04, .002, z - .22],
      [x + .035, .002, z + .19], [x - .035, .002, z + .19]);
  }
  // Black marble threshold with fine gold veins along the right-hand display.
  b.box('#16171a', 2.66, 0, 3.5, .68, .012, 9.6);
  b.quad('metal:#b99755', [2.42, .007, 7.8], [2.95, .007, 7.8], [2.95, .007, 6.9], [2.42, .007, 6.9], 1, 1);
  for (let k = 0; k < 15; k++) {
    const z = 8.2 - k * .61, x = 2.34 + hash(k, 2) * .55, w = .018 + hash(k, 5) * .022;
    b.quad('metal:#b08c4b', [x, .008, z], [x + w, .008, z], [x + w + .19, .008, z - .28],
      [x + .19, .008, z - .28]);
  }
  for (let k = 0; k < 22; k++) b.quad('#4c4740', [2.44, .009, -5 - k * .62], [2.5, .009, -5 - k * .62],
    [2.55, .009, -5.4 - k * .62], [2.49, .009, -5.4 - k * .62]);

  // Ceiling slab, recessed downlight rows, linear diffuser and shop-side soffits.
  b.floor('#e5e3dd', 0, -6, 6.0, 30, 3.32);
  b.box('#d9d7d1', 0, 3.13, -6, .08, .19, 30);
  b.box('#2b2b2d', 0, 3.292, -.6, .115, .028, 17.4);
  for (let z = -9.4; z < 8; z += .46) b.box('metal:#8a8b89', 0, 3.286, z, .135, .012, .03);
  for (let r = 0; r < 14; r++) {
    const z = 8.2 - r * 2.16;
    for (const x of [-2.02, -1.18, 1.18, 2.02]) {
      b.disc('metal:#b8b7b3', x, z, 3.288, .105, .105, .018, 16);
      b.disc('#f5f1e7', x, z, 3.284, .078, .078, .012, 16);
      b.disc(warm, x, z, 3.281, .056, .056, .006, 14);
      if ((r + Math.round((x + 2) * 2)) % 2 === 0)
        b.quad('#c9c1b2', [x - .055, .003, z - .42], [x + .055, .003, z - .42],
          [x + .04, .003, z + .34], [x - .04, .003, z + .34]);
    }
  }
  for (const s of [-1, 1]) {
    b.box('#ecebe6', s * 2.83, 2.84, -6, .34, .48, 30);
    b.box('#b9b7b1', s * 2.64, 2.82, -6, .035, .035, 30);
  }

  // Left boutique: white gloss wall, recessed shelf bays, brass legs, stock and calligraphy.
  wallX(gloss, -2.86, .5, 8.9, .15, 2.84);
  for (let k = 0; k < 7; k++) b.box('#c7c5bf', -2.82, .15, 1.3 + k * 1.28, .016, 2.69, .025);
  b.box('#d8d6d0', -2.86, .02, 4.6, .12, .15, 8.9);
  wallX('#f0eee8', -3.34, .7, 6.3, .16, 1.48);
  b.box('#f6f3eb', -2.96, 1.47, 3.5, .78, .075, 5.6);
  b.box(warm, -2.57, 1.45, 3.5, .022, .022, 5.5);
  for (let bay = 0; bay < 4; bay++) {
    const zc = 1.4 + bay * 1.26;
    for (const x of [-3.02, -2.57]) tube([x, .16, zc - .56], [x, 1.37, zc - .56], .023, brass);
    for (const [y, key] of [[.25, '#ece9e2'], [.63, '#f1efe9'], [1.0, '#e8e5de']]) {
      b.box(key, -2.8, y, zc, .56, .028, 1.06);
      b.quad(warm, [-2.55, y - .006, zc - .48], [-2.55, y - .006, zc + .48],
        [-2.55, y - .022, zc + .48], [-2.55, y - .022, zc - .48]);
      for (let t = 0; t < 2; t++) {
        const z = zc - .26 + t * .48, b0 = bay * 3 + t + Math.round(y * 4), c = ['#2e2826', '#6d4b35', '#b48a56', '#25262a', '#94614d'][b0 % 5];
        if ((b0 + Math.round(y * 10)) % 3) {
          b.box(c, -2.79, y + .028, z, .23, .026, .082);
          b.box(c, -2.88, y + .03, z, .052, .082, .072);
          b.ball(c, -2.72, y + .063, z, .052, .045, .04, 8);
          b.rod(c, [-2.78, y + .05, z - .035], [-2.76, y + .085, z - .02], .011, .011, 5);
        } else {
          b.box(c, -2.78, y + .028, z, .14, .17, .075);
          const a = z - .05, e = z + .05;
          for (let q = 0; q < 5; q++) {
            const t0 = q / 5 * PI, t1 = (q + 1) / 5 * PI;
            tube([-2.78, y + .2 + sin(t0) * .075, z + cos(t0) * .055],
              [-2.78, y + .2 + sin(t1) * .075, z + cos(t1) * .055], .008, gold, 5);
          }
          b.box(dark, -2.7, y + .12, z, .025, .025, e - a - .06);
        }
      }
    }
  }
  // Raised gold Persian-script relief, deliberately non-textual where cropped.
  const script = [
    [[-2.835, 2.2, 5.5], [-2.835, 2.34, 5.37], [-2.835, 2.4, 5.15], [-2.835, 2.27, 5.02], [-2.835, 2.16, 5.13], [-2.835, 2.26, 5.3]],
    [[-2.835, 2.42, 5.72], [-2.835, 2.47, 5.58], [-2.835, 2.35, 5.46], [-2.835, 2.2, 5.5]],
    [[-2.835, 2.24, 4.86], [-2.835, 2.4, 4.8], [-2.835, 2.44, 4.62], [-2.835, 2.3, 4.55]],
    [[-2.835, 2.4, 4.4], [-2.835, 2.38, 4.1], [-2.835, 2.25, 3.95], [-2.835, 2.18, 3.75], [-2.835, 2.31, 3.62], [-2.835, 2.42, 3.74]],
    [[-2.835, 2.34, 3.42], [-2.835, 2.28, 3.2], [-2.835, 2.38, 3.04], [-2.835, 2.43, 3.26], [-2.835, 2.34, 3.42]]
  ];
  for (const pts of script) for (let i = 1; i < pts.length; i++) tube(pts[i - 1], pts[i], .026, gold, 7);
  for (let k = 0; k < 9; k++) b.ball(gold, -2.832, 2.26 + .02 * (k % 3), 5.48 - k * .24, .03, .03, .015, 7);

  // Left travertine niche, dark portal and further glazed bays.
  b.box('stone:#c9b18e', -2.85, .12, -.9, .13, 2.62, 2.7);
  for (let k = 0; k < 11; k++) {
    const z = -2.0 + k * .24, y = .3 + hash(k, 4) * 2.0, h = .5 + hash(k, 7) * 1.1;
    b.quad('#a68e6d', [-2.78, y, z], [-2.78, y + h, z], [-2.78, y + h - .15, z + .06],
      [-2.78, y - .12, z + .07]);
  }
  b.box(dark, -2.78, .12, -.9, .035, 2.62, .045);
  b.floor('glow:#f0ddb1', -2.78, -.9, .06, 2.6, 2.74);
  for (let k = 0; k < 7; k++) {
    const z = -.92 + (k - 3) * .08, h = 1.2 + hash(k, 9) * .85;
    tube([-2.64, .18, z], [-2.68 - .04 * sin(k), h, z + .09 * sin(k * 2)], .013, '#a98758', 5);
    tube([-2.67, h * .55, z + .03], [-2.55, h * .78, z + .18 * cos(k)], .009, '#bfa477', 5);
    tube([-2.67, h * .72, z + .02], [-2.72, h * .92, z - .16 * sin(k)], .009, '#bfa477', 5);
  }
  const bays = [[-6.7, '#292a2d'], [-10.4, '#f0ede4'], [-14.1, '#3a3530'], [-17.8, '#e9e4d8']];
  for (const [zc, c] of bays) {
    const w = 3.45;
    wallX(c, -3.36, zc - w / 2, zc + w / 2, .05, 2.82);
    b.box(dark, -2.82, .02, zc - w / 2, .09, 2.8, .11);
    b.box(dark, -2.82, .02, zc + w / 2, .09, 2.8, .11);
    b.box(dark, -2.82, 2.75, zc, .12, .11, w);
    b.box(gloss, -2.82, .02, zc, .07, .1, w);
    wallX(glass, -2.82, zc - w / 2 + .08, zc + w / 2 - .08, .11, 2.73);
    for (let k = 0; k < 3; k++) {
      const x = -3.14, z = zc - 1.05 + k * 1.02;
      b.box('#d8d3c8', x, .11, z, .34, .72 - (k % 2) * .26, .55);
      b.box(warm, -2.86, 2.66, z, .035, .025, .82);
      if (c !== '#f0ede4') {
        const dc = ['#262221', '#9d2d32', '#d9b48f', '#3b4652'][(k + Math.round(zc)) & 3];
        b.lathe(dc, x + .1, z, .16, [[.19, 0], [.15, .5], [.09, .9], [.06, 1.05]], 8);
        b.ball('#d4b093', x + .1, 1.28, z, .055, .07, .055, 8);
      }
    }
  }

  // Right FAVIANA: white panel, gold lettering, circular crest and scroll ornaments.
  b.box(gloss, 2.88, 0, 4.2, .3, 3.3, 9.8);
  for (let k = 0; k < 8; k++) b.box('#cdcbc5', 2.725, 0, .3 + k * 1.26, .012, 3.22, .022);
  sign(2.708, 2.03, 3.1, 2.55, .44, '', 'FAVIANA', 'transparent', '#a87c35', -PI / 2);
  sign(2.706, 1.72, 3.1, 1.98, .18, '', 'EVENING DRESS', 'transparent', '#a87c35', -PI / 2);
  const crest = (zc, yc, r, rad, key, n = 28) => {
    const pts = [], p = (i, rr) => [2.7, yc + sin(i / n * 2 * PI) * rr, zc + cos(i / n * 2 * PI) * rr];
    for (let i = 0; i <= n; i++) pts.push(p(i, r));
    for (let i = 0; i < n; i++) tube(pts[i], pts[i + 1], rad, key, 5);
  };
  crest(4.15, 2.68, .34, .026, gold);
  crest(4.15, 2.68, .29, .015, brass);
  for (let i = 0; i < 20; i++) {
    const a = i / 20 * 2 * PI;
    b.ball('#f3e4c2', 2.695, 2.68 + sin(a) * .315, 4.15 + cos(a) * .315, .016, .016, .01, 6);
  }
  for (const dz of [-.045, .045]) tube([2.695, 2.52, 4.15 + dz], [2.695, 2.84, 4.15 + dz], .021, gold, 6);
  for (const yy of [2.6, 2.69, 2.78]) tube([2.694, yy, 4.15 - .16], [2.694, yy, 4.15 + .16], .019, gold, 6);
  for (const s of [-1, 1]) for (let k = 0; k < 3; k++) {
    const z = 4.15 + s * (.47 + k * .24), y = 2.68 + (k - 1) * .09;
    for (let q = 0; q < 9; q++) {
      const t0 = q / 9 * PI * 1.6, t1 = (q + 1) / 9 * PI * 1.6;
      tube([2.694, y + sin(t0) * (.11 - k * .02), z + s * cos(t0) * (.11 - k * .02)],
        [2.694, y + sin(t1) * (.11 - k * .02), z + s * cos(t1) * (.11 - k * .02)], .016, k === 0 ? gold : brass, 5);
    }
  }
  // Track spotlights aimed at the sign.
  b.box(dark, 2.32, 3.23, 3.2, .06, .06, 8.6);
  for (const z of [.4, 2, 3.6, 5.2, 6.8]) {
    tube([2.32, 3.2, z], [2.26, 3.03, z + .04], .024, dark, 6);
    const p = [2.22, 2.96, z + .06];
    b.disc('glow:#fff7e7', p[0], p[2], p[1], .065, .065, .09, 12);
    b.disc(dark, p[0], p[2], p[1] + .09, .07, .07, .035, 12);
  }

  // FAVIANA showcase: blue-lit arch, white interior and evening gowns on plinths.
  b.box('#f0eee9', 3.52, .02, -3.2, 1.44, .08, 6.7);
  b.box('#242326', 3.03, .03, -3.2, .86, .02, 6.8);
  wallX(gloss, 4.22, -6.5, .15, .08, 3.12);
  b.floor('#ece9e3', 3.55, -3.2, 1.5, 6.7, 3.13);
  for (let i = 0; i <= 34; i++) {
    const a = i / 34 * PI, z = -3.35 - cos(a) * 2.55, y = 1.22 + sin(a) * 1.45;
    for (const [dx, r, key] of [[.0, .035, blue], [.05, .045, '#f2f0e9'], [.11, .026, '#d8d6d0']])
      tube([3.46 + dx, y, z], [3.46 + dx, 1.22 + sin((i + 1) / 34 * PI) * 1.45, -3.35 - cos((i + 1) / 34 * PI) * 2.55], r, key, 5);
  }
  for (let i = 0; i <= 12; i++) {
    const z = -5.9 + i * .44;
    b.box('#e7e4dd', 4.17, 1.55 + (i % 2) * .38, z, .055, .08, .32);
  }
  const gown = (x, z, h, key, trim, seed) => {
    b.disc('stone:#d4cfc5', x, z, .05, .34, .34, .07, 16);
    b.lathe(key, x, z, .12, [[.34 + .03 * sin(seed), 0], [.31, h * .12], [.25, h * .3],
      [.18, h * .56], [.145, h * .7], [.13, h * .79]], 12);
    b.lathe(key, x, z, .12 + h * .72, [[.13, 0], [.155, h * .08], [.135, h * .16], [.09, h * .22], [.055, h * .26]], 10);
    b.disc(trim, x, z, .12 + h * .72, .136, .136, .022, 12);
    b.ball('#b89478', x, .12 + h * 1.03, z, .055, .07, .055, 8);
    b.rod(trim, [x, .12 + h * 1.06, z], [x, .12 + h * 1.34, z], .06, .015, 8);
    for (let k = 0; k < 5; k++) {
      const a = k * 1.3 + seed;
      b.quad(trim, [x, .14 + h * .88, z], [x + cos(a) * .14, .14 + h * .88, z + sin(a) * .14],
        [x + cos(a) * .25, .14 + h * .24, z + sin(a) * .25], [x + cos(a) * .33, .14, z + sin(a) * .33]);
    }
    if (seed > 2) for (let k = 0; k < 7; k++) {
      const y = .4 + k * h * .09, a = k * 1.7;
      b.ball(trim, x + cos(a) * (.27 - k * .015), .12 + y, z + sin(a) * (.27 - k * .015), .026, .032, .022, 6);
    }
  };
  gown(3.25, -1.25, 1.42, '#1f2024', '#7c6c55', 1);
  gown(3.2, -2.45, 1.5, '#e5c0ad', '#f1ddc8', 2);
  gown(3.28, -3.75, 1.64, '#c22a32', '#e6b380', 3);
  gown(3.2, -5.05, 1.53, '#e8dfc9', '#b6c1b5', 4);
  wallX(glass, 2.76, -6.5, -.15, .07, 2.92);

  // Right-hand further fronts after the showcase.
  const rb = [[-8.3, '#26262a'], [-11.9, '#e8e5dc'], [-15.5, '#4b2a2b'], [-18.9, '#2e2d30']];
  for (const [zc, c] of rb) {
    const w = 3.35;
    wallX(c, 3.34, zc - w / 2, zc + w / 2, .04, 2.84);
    b.box(dark, 2.82, .02, zc - w / 2, .09, 2.84, .11);
    b.box(dark, 2.82, .02, zc + w / 2, .09, 2.84, .11);
    b.box(dark, 2.82, 2.77, zc, .13, .11, w);
    b.box('#2a292c', 2.79, .02, zc, .08, .15, w);
    wallX(glass, 2.79, zc - w / 2 + .08, zc + w / 2 - .08, .17, 2.73);
    if (c === '#e8e5dc') b.box('glow:#f1e6d0', 2.8, 2.61, zc, .035, .16, w - .3);
    for (let k = 0; k < 3; k++) {
      const x = 3.06, z = zc - 1.0 + k * .94;
      b.box('#d6d1c8', x, .17, z, .26, .28, .48);
      if (k !== 1) {
        const dc = ['#232629', '#a72c31', '#cab297'][Math.abs(k + Math.round(zc * 2)) % 3];
        b.lathe(dc, x + .06, z, .47, [[.19, 0], [.14, .5], [.075, .95], [.05, 1.16]], 8);
        b.ball('#c9a68e', x + .06, 1.7, z, .055, .07, .055, 8);
      }
    }
  }

  // Far end wall with a lit display bay; corridor framing and subtle floor sheen.
  wallZ('#2d2c2e', -20.9, -3.1, 3.1, 0, 3.32);
  b.box('#f1eee6', 0, .35, -20.78, 3.0, 2.35, .12);
  b.box(warm, 0, 2.74, -20.68, 2.8, .04, .05);
  b.box('#c8c3b8', -1.1, .35, -20.6, .7, .45, .26);
  b.box('#c8c3b8', 1.1, .35, -20.6, .7, .45, .26);
  for (let i = 0; i < 5; i++) {
    const x = -1.2 + i * .6;
    b.lathe(['#373638', '#b79d7a', '#7c2e31', '#ddd5c6', '#343338'][i], x, -20.5, .35,
      [[.22, 0], [.16, .6], [.075, 1.3], [.045, 1.58]], 8);
  }
  for (let i = 0; i < 10; i++) {
    const z = -18 + i * 2.5;
    b.quad('#b5ae9f', [-2.45, .004, z], [-2.08, .004, z], [-1.85, .004, z - .18], [-2.22, .004, z - .18]);
    b.quad('#aeb9bd', [2.1, .004, z - .3], [2.45, .004, z - .3], [2.62, .004, z - .5], [2.27, .004, z - .5]);
  }
}
