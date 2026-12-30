export const section = {
  title: 'Tandis Center · Tajrish frontage',
  fa: 'نمای خیابانی مرکز خرید تندیس تجریش',
  photos: [
    // Karnaval gallery, photo by Amin Alaee — full street frontage
    'https://media.karnaval.ir/uploads/2019/03/atNTBqUQzgYLLaYn-1551870473396.jpg',
    // Same gallery, storefront/interior context used to check materials and lettering
    'https://media.karnaval.ir/uploads/2019/03/cw6xWrepArKHA1rY-1551870471810.jpg',
    'https://www.karnaval.ir/things-to-do/tandis-shopping-center-tehran'
  ],
  observed: 'A two-level white-panelled podium on the Tajrish street: dark TARK ED2 shop, a blue-and-white slatted auto-parts sign over a glass double door with violet Caprice poster, a full-height glazed carpet showroom with a hanging red Persian rug and red "فرش کرمات / www.karamat.com" transom lettering, then purple mural bays with a pale-blue ribbon motif. White fascia carries the red curl logo between "Tandis" and "Center" and "مرکز خرید تندیس" to the right. Above is a continuous glazed restaurant floor with seated diners. Foreground: raised stone plinth with steps, white tube handrails, stainless U bollards, white globe lamp posts, three yellow/blue flagpoles, planters with flowers, terracotta pots, orange traffic cones at the kerb and a tree at left.',
  estimated: 'Frontage scaled to about 26 m from door and storey heights; unseen right return, shop interiors and deep upper tower (from a distant view) are compressed or generalized. Caprice poster artwork and unreadable small lettering are suggested with geometry rather than invented words; paving joints, crowd and background street are simplified.',
  camera: [2.2, 1.65, 13.2],
  target: [0.1, 4.4, 0]
};

export function draw(b, sign) {
  const pane = (k, x0, x1, y0, y1, z) =>
    b.quad(k, [x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]);
  const hdr = (k, x0, x1, y, t, z) =>
    b.box(k, (x0 + x1) / 2, y, z, x1 - x0, t, .05);
  const white = 'metal:#efede6', seam = 'metal:#c5c3bc', steel = 'metal:#c9cccb',
    chrome = 'metal:#dde0df', alu = 'metal:#9fa3a2', stone = 'stone:#898b85',
    stoneL = 'stone:#b4b2aa', dark = '#171b1e', glassD = 'glass:#334d54';

  // ---- Ground, kerb, road and raised shop plinth ----------------
  b.box('stone:#a5a49e', 0, -.24, 2.25, 34, .24, 4.5);
  b.box('stone:#c7c5bc', 0, -.18, 4.48, 34, .19, .3);
  b.box('#4b4c4b', 0, -.19, 9.3, 34, .04, 9.5);
  for (let i = 0; i < 9; i++) pane('#93928d', -14 + i * 3.5, -13.96 + i * 3.5, -.001, .001, 4.35);
  for (let i = 0; i < 15; i++) b.quad('#83837f', [-14, .003, .25 + i * .3], [14, .003, .25 + i * .3],
    [14, .003, .232 + i * .3], [-14, .003, .232 + i * .3]);
  for (let i = 0; i < 12; i++) b.quad('#7b7b77', [-14 + i * 2.4, .003, .05], [-14 + i * 2.4 + .025, .003, .05],
    [-14 + i * 2.4 + .025, .003, 4.3], [-14 + i * 2.4, .003, 4.3]);
  // faded road paint and kerbside yellow line
  b.box('#d9d8d0', -6.5, -.152, 6.4, 3.6, .006, .13);
  b.box('#d9d8d0', 3.8, -.152, 7.8, 2.8, .006, .11);
  b.box('#c6b044', 0, -.152, 5.1, 26, .006, .085);
  for (let i = 0; i < 6; i++) b.box('#d7d6ce', -9.8 + i * .72, -.152, 7.1, .3, .006, 3.4);
  // plinth, steps and interior floors
  b.box(stoneL, -1.15, 0, .75, 16.3, .32, 1.5);
  b.box('stone:#9a9992', -1.15, 0, 1.68, 16.3, .16, .36);
  b.box('stone:#77766f', -1.15, .30, 1.48, 16.32, .035, .05);
  b.box(stone, 10.1, 0, .18, 6.35, .12, .36);
  b.box('#6f6a62', 0, .30, -2.0, 26.3, .03, 4.0);
  // building shell
  b.box('#4c4d49', 0, .32, -4.15, 26.6, 3.62, .22);
  b.box('#5d5c58', 0, 3.86, -2.0, 26.6, .24, 4.35);
  b.box(stone, -13.32, .12, -2.0, .55, 3.95, 4.2);
  b.box(stone, 13.32, .12, -2.0, .55, 3.95, 4.2);
  // stone piers with fine panel joints
  for (const [x, w] of [[-8.72, .64], [-2.2, .62], [6.66, .68], [-13.18, .35], [13.18, .35]]) {
    b.box(stone, x, .32, -.06, w, 3.74, .44);
    for (let j = 1; j < 4; j++) b.box('#74756f', x, .32 + j * .95, .165, w - .02, .022, .02);
    b.box('#70716c', x, .32, .17, .03, 3.7, .025);
  }

  // ---- Bay A: TARK ED2 dark shop --------------------------------
  b.box('#141a1d', -10.95, .32, -1.05, 4.05, 3.68, .12);
  b.box('#181a1d', -10.95, 3.08, .06, 3.95, .86, .16);
  b.box(alu, -10.95, 3.02, .12, 4.05, .07, .2);
  b.box(alu, -10.95, 3.94, .12, 4.05, .05, .2);
  for (let j = 0; j < 5; j++) {
    b.box('#c9c9c2', -11.4 + j * .06, 3.34, .15, .01, .02, .015);
    b.box('#c9c9c2', -11.15, 3.34, .15, 1.65 - j * .22, .018, .015);
  }
  pane(glassD, -12.92, -9.02, .38, 3.0, .05);
  pane('#516b71', -12.6, -12.1, .45, 2.9, .062);
  b.box(alu, -10.95, 3.0, .045, 3.95, .06, .08);
  b.box(alu, -10.95, .33, .045, 3.95, .07, .08);
  for (const x of [-12.95, -9.0, -11.9]) b.box(alu, x, .35, .045, .065, 2.68, .09);
  // window mannequin graphic in pale metal
  b.box('#bfc2bf', -11.45, 1.25, -.55, .62, .8, .32);
  b.box('#a8aba8', -11.45, 2.04, -.55, .18, .2, .18);
  b.ball('#a8aba8', -11.45, 2.38, -.55, .15, .18, .15, 8);
  for (const dx of [-.17, .17]) {
    b.rod('#bfc2bf', [-11.45 + dx, 1.25, -.55], [-11.45 + dx * .7, .42, -.55], .085, .065, 7);
    b.rod('#bfc2bf', [-11.45 + dx, 2.02, -.55], [-11.45 + dx * 1.7, 1.35, -.55], .075, .06, 7);
  }
  sign(-10.95, 2.62, .09, 2.45, .34, '', 'TARK ED2', 'transparent', '#dededb');

  // ---- Bay B: auto-parts slat sign, glass doors, Caprice poster --
  b.box('#d8d6cf', -5.35, 3.08, .08, 5.55, .84, .16);
  b.box('#8d959a', -8.07, 3.08, .165, .35, .84, .035);
  b.box('#8d959a', -2.63, 3.08, .165, .35, .84, .035);
  for (let j = 0; j < 7; j++) {
    b.box('#696f73', -5.35, 3.11 + j * .115, .17, 5.5, .012, .01);
  }
  for (let j = 0; j < 5; j++) {
    b.box('#2e5a9b', -8.07, 3.16 + j * .155, .185, .33, .065, .012);
    b.box('#2e5a9b', -2.63, 3.16 + j * .155, .185, .33, .065, .012);
  }
  b.box('metal:#b7b9b8', -5.35, 3.0, .06, 5.63, .08, .22);
  sign(-5.35, 3.51, .22, 4.65, .48, 'فروش لوازم یدکی', '', 'transparent', '#1f4796');
  // interior lobby
  b.box('#b8b1a1', -5.1, .32, -3.2, 6.1, 3.55, .15);
  b.box('#8e887c', -8.28, .32, -1.7, .1, 3.5, 3.0);
  b.box('#9d978b', -1.95, .32, -1.7, .1, 3.5, 3.0);
  b.box('#cfc9bb', -5.1, 2.95, -1.5, 5.9, .06, 2.9);
  for (const x of [-7.1, -5.9, -4.7, -3.5]) {
    b.disc('glow:#fff3d4', x, -1.7, 2.88, .11, .11, .025, 8);
    b.quad('glow:#fff6df', [x - .5, 2.9, -1.2], [x + .5, 2.9, -1.2], [x + .5, 2.9, -2.1], [x - .5, 2.9, -2.1]);
  }
  pane('#5a7074', -8.1, -6.55, .42, 3.0, .05);
  b.box(alu, -7.32, 3.0, .045, 1.62, .06, .08);
  b.box(alu, -7.32, .34, .045, 1.62, .07, .08);
  b.box(alu, -6.55, .36, .045, .07, 2.65, .09);
  // double glass entrance doors
  pane('glass:#48656b', -6.48, -5.5, .34, 2.98, .055);
  pane('glass:#4d6a70', -5.44, -4.55, .34, 2.98, .055);
  for (const x of [-6.5, -5.48, -4.55]) b.box(chrome, x, .32, .055, .085, 2.7, .1);
  b.box(chrome, -5.52, 3.0, .055, 2.05, .08, .1);
  b.box(chrome, -5.52, .33, .055, 2.05, .08, .1);
  for (const x of [-5.62, -5.34]) b.rod(chrome, [x, 1.05, .13], [x, 1.75, .13], .025, .025, 6);
  // violet Caprice poster and bottle artwork
  b.box('#9b87b9', -3.72, .42, .035, 1.05, 2.63, .05);
  b.box('#b3a3cc', -3.72, .42, .062, .88, 2.48, .015);
  for (let j = 0; j < 7; j++) b.box('#e4dced', -3.98 + (j % 2) * .52, 2.25 + (j % 3) * .11, .075, .34, .025, .01);
  b.lathe('glow:#e9e2f2', -3.55, .076, 1.02, [[.11, 0], [.14, .08], [.14, 1.28], [.10, 1.42], [.05, 1.48]], 10);
  b.box('#6b4e8e', -3.55, 2.48, .076, .12, .16, .07);
  b.box('#ffffff', -3.55, .72, .075, .42, .1, .02);
  // grey wall return and blue address plaque
  b.box(stone, -2.78, .32, .0, .78, 3.7, .3);
  b.box('#2c5b9d', -2.78, 3.25, .16, .26, .3, .025);

  // ---- Bay C: glazed carpet showroom -----------------------------
  b.box('#c8bca4', 2.2, .32, -3.0, 8.2, 3.55, .15);
  b.box('#b9ae97', -1.8, .32, -1.7, .12, 3.5, 2.6);
  b.box('#b9ae97', 6.3, .32, -1.7, .12, 3.5, 2.6);
  b.box('#d6ccb5', 2.2, 2.92, -1.5, 8.1, .07, 2.8);
  for (const x of [-.8, 1.1, 3.0, 4.9]) {
    b.disc('glow:#fff1cd', x, -1.25, 2.85, .12, .12, .03, 8);
    b.quad('glow:#fff7e2', [x - .62, 2.91, -1.0], [x + .62, 2.91, -1.0], [x + .62, 2.91, -2.0], [x - .62, 2.91, -2.0]);
  }
  // glass shopfront
  pane('glass:#607d82', -1.86, 6.36, .38, 3.0, .05);
  b.box(alu, 2.25, 2.98, .04, 8.3, .08, .1);
  b.box(alu, 2.25, .34, .04, 8.3, .08, .1);
  for (const x of [-1.86, .18, 2.2, 4.22, 6.36]) b.box(alu, x, .36, .045, .06, 2.62, .09);
  pane('glass:#9bb9bd', -1.2, -.65, .42, 2.95, .061);
  pane('glass:#9bb9bd', 4.6, 4.95, .42, 2.95, .061);
  // hanging Persian rug
  const rz = -.38, rx = -.72;
  b.box('#7d1d24', rx, .55, rz, 2.05, 2.22, .06);
  b.box('#d3bd8d', rx, .68, rz + .035, 1.82, .05, .02);
  b.box('#d3bd8d', rx, 2.57, rz + .035, 1.82, .05, .02);
  b.box('#d3bd8d', rx - .89, .68, rz + .035, .05, 1.94, .02);
  b.box('#d3bd8d', rx + .89, .68, rz + .035, .05, 1.94, .02);
  b.box('#1c2a43', rx, .80, rz + .04, 1.55, 1.68, .025);
  b.box('#8f2429', rx, .86, rz + .055, 1.35, .36, .02);
  b.box('#8f2429', rx, 2.08, rz + .055, 1.35, .3, .02);
  b.quad('#a63c33', [rx, 1.48, rz + .07], [rx + .42, 1.92, rz + .07], [rx, 2.02, rz + .07], [rx - .42, 1.92, rz + .07]);
  b.quad('#a63c33', [rx, 1.48, rz + .07], [rx + .42, 1.04, rz + .07], [rx, .94, rz + .07], [rx - .42, 1.04, rz + .07]);
  for (let j = 0; j < 7; j++) {
    const px = rx - .68 + (j % 4) * .44, py = .94 + Math.floor(j / 4) * 1.68;
    b.box(j % 2 ? '#c9b079' : '#425c76', px, py, rz + .075, .12, .12, .012);
  }
  for (let j = 0; j < 22; j++) b.box('#e3ddcf', rx - .95 + j * .09, .47, rz, .018, .07, .015);
  // second rug, rolled
  b.box('#6d5e56', 1.95, .52, -.75, 1.05, 1.55, .05);
  for (let j = 0; j < 5; j++) b.box(j % 2 ? '#b9a178' : '#344a5c', 1.95, .62 + j * .27, -.715, .88, .12, .02);
  b.box('#8c8068', 1.95, .45, -.9, 1.5, .12, .5);
  // red lettering transom
  b.box('#e4e2db', 2.25, 3.05, .08, 8.32, .9, .16);
  b.box(alu, 2.25, 3.02, .065, 8.4, .06, .22);
  b.box(alu, 2.25, 3.93, .065, 8.4, .06, .22);
  sign(2.25, 3.52, .205, 7.85, .8, 'فرش کرمات', 'www.karamat.com', 'transparent', '#c21d2a');

  // ---- Bay D: stone wall and purple mural panels ------------------
  b.box(stone, 10.08, .12, -.08, 6.18, 3.96, .42);
  for (const x of [7.4, 8.55, 9.5, 10.75, 12.0]) b.box('#72736d', x, .12, .135, .025, 3.9, .02);
  b.box('#583b5d', 8.62, .55, .145, 2.2, 3.02, .04);
  b.box('#583b5d', 11.55, .55, .145, 2.2, 3.02, .04);
  for (let j = 0; j < 5; j++) {
    b.box('#c8b9c8', 8.2, 1.2 + j * .33, .17, .15 + (j % 3) * .38, .035, .015);
    b.box('#d8cdd7', 9.15 + (j % 2) * .22, 2.95 - j * .29, .17, .34, .028, .015);
  }
  // pale-blue ribbon/profile motif on right mural
  const loopPts = [];
  for (let j = 0; j <= 18; j++) {
    const t = j / 18 * Math.PI * 2;
    loopPts.push([11.55 + .58 * Math.cos(t) + .12 * Math.cos(3 * t), 2.0 + .68 * Math.sin(t), .185]);
  }
  for (let j = 0; j < 18; j++) b.rod('#c4d0e4', loopPts[j], loopPts[j + 1], .095, .095, 6);
  for (let j = 0; j <= 8; j++) {
    const t = j / 8 * Math.PI * 1.55 + .5;
    const p = [11.55 + .27 * Math.cos(t), 2.0 + .32 * Math.sin(t), .225];
    if (j < 8) b.rod('#e4e8f1', p, [11.55 + .27 * Math.cos(t + .36), 2.0 + .32 * Math.sin(t + .36), .225], .06, .06, 5);
  }
  b.ball('#c4d0e4', 11.06, 2.55, .2, .16, .2, .12, 7);
  b.ball('#c4d0e4', 12.05, 1.42, .2, .17, .18, .12, 7);
  b.box('#d5d4cc', 12.45, .82, .17, .19, .19, .012);

  // ---- White fascia, seam joints, logo and main signs -------------
  b.box('#6d6f6c', 0, 4.04, .05, 26.9, .12, .28);
  b.box(white, 0, 4.14, .07, 27.0, 1.88, .2);
  for (let i = 0; i <= 22; i++) b.box(seam, -13.25 + i * 1.205, 4.16, .175, .022, 1.84, .012);
  b.box(seam, 0, 4.13, .17, 27.02, .06, .05);
  b.box(seam, 0, 5.95, .17, 27.02, .07, .05);
  for (const [x, w] of [[-12.1, 2.4], [-7.6, 3.1], [4.2, 2.9], [11.7, 3.2]])
    b.box('#e7e5df', x, 4.52, .176, w, 1.1, .012);
  // red curl logo between the two words
  let prev = null;
  for (let j = 0; j <= 20; j++) {
    const t = -.45 + j / 20 * 5.05, r = .07 + .25 * (.62 + .38 * Math.cos(t * .95 - 1.1));
    const p = [2.08 + r * Math.cos(t) * 1.12, 5.23 + r * Math.sin(t) * .9, .24];
    if (prev) b.rod('#d9213e', prev, p, .085, .075, 6);
    prev = p;
  }
  b.rod('#d9213e', [1.55, 5.03, .24], [1.96, 5.08, .24], .09, .08, 6);
  b.ball('#d9213e', 2.06, 5.24, .24, .12, .13, .07, 8);
  sign(-.82, 5.22, .27, 3.85, .62, '', 'Tandis', 'transparent', '#f7f6f1');
  sign(4.68, 5.22, .27, 3.75, .62, '', 'Center', 'transparent', '#f7f6f1');
  sign(10.0, 5.2, .27, 4.55, .62, 'مرکز خرید تندیس', '', 'transparent', '#f7f6f1');

  // ---- Upper glazed restaurant floor ------------------------------
  b.box('#b9ab93', 0, 6.02, -1.05, 26.8, 2.82, .14);
  b.box('wood:#8f7d66', 0, 5.98, -.55, 26.8, .12, 1.1);
  b.box('#d2c5ae', 0, 8.6, -.55, 26.8, .2, 1.15);
  b.box(stone, -13.36, 6.02, -.5, .3, 2.83, 1.25);
  b.box(stone, 13.36, 6.02, -.5, .3, 2.83, 1.25);
  pane('glass:#6f8a91', -13.1, 13.1, 6.14, 8.72, .065);
  for (let i = 0; i <= 10; i++) b.box(alu, -13.1 + i * 2.62, 6.06, .055, .075, 2.74, .1);
  b.box(alu, 0, 6.0, .05, 26.5, .1, .14);
  b.box(alu, 0, 8.72, .05, 26.5, .1, .14);
  pane('glass:#b9d1d4', -11.5, -9.2, 6.3, 8.6, .074);
  pane('glass:#a9c4c8', 1.8, 4.9, 6.3, 8.6, .074);
  pane('glass:#b9d1d4', 9.5, 12.2, 6.3, 8.6, .074);
  // diners, tables, pendants behind the glass
  const clothes = ['#3c5d77', '#7a4a44', '#566b59', '#6f6a7c', '#8c7355', '#405b63', '#8d5758', '#4b5e72'];
  for (let i = 0; i < 10; i++) {
    const x = -11.4 + i * 2.45, z = -.45 - (i % 2) * .12, y = 6.72;
    b.rod(steel, [x, 6.1, z], [x, 6.7, z], .045, .035, 6);
    b.disc('#d8ccba', x, z, 6.69, .46, .46, .055, 10);
    for (const side of [-1, 1]) {
      const fx = x + side * .63, fz = z + (side > 0 ? .06 : -.04);
      b.box('#473d36', fx, 6.1, fz, .32, .46, .34);
      b.box(clothes[(i * 2 + (side > 0 ? 1 : 0)) % clothes.length], fx, 6.55, fz, .35, .6 + (i % 3) * .03, .24);
      b.ball((i + (side > 0 ? 1 : 0)) % 4 === 0 ? '#3e4d58' : '#c9a68b', fx, 7.3 + (i % 3) * .03, fz, .14, .17, .14, 7);
      b.rod(clothes[(i * 2 + (side > 0 ? 1 : 0)) % clothes.length], [fx, 7.05, fz + .05],
        [fx - side * .26, 6.78, fz + .2], .07, .055, 5);
    }
    if (i % 2 === 0) {
      b.rod('#3b3a38', [x, 8.62, z - .1], [x, 7.95, z - .1], .018, .018, 5);
      b.ball('glow:#ffecc2', x, 7.82, z - .1, .13, .16, .13, 8);
    }
  }
  // roof slab and set-back tower
  b.box(white, 0, 9.02, .07, 27.2, .46, .3);
  b.box(seam, 0, 9.44, .17, 27.24, .06, .14);
  b.box('stone:#d8d5cb', 0, 9.4, -4.2, 27, 19, 6.0);
  for (let i = 0; i <= 8; i++) b.box('stone:#e2dfd5', -12 + i * 3, 9.8, -.96, .52, 18.3, .34);
  for (let f = 0; f < 6; f++) {
    const y = 10.1 + f * 2.95;
    pane('glass:#6d8794', -12.4, 12.4, y, y + 2.18, -.99);
    b.box('stone:#dedbd1', 0, y + 2.2, -.94, 26.8, .52, .36);
  }
  for (const x of [-6.2, .2, 6.6]) {
    b.lathe('metal:#b08a39', x, -3.8, 28.2, [[.16, 0], [.13, .35], [.02, 1.9]], 7);
  }

  // ---- Foreground: handrails, bollards, lamps, flags, planting ----
  // white tube handrails on plinth and steps
  for (const z of [1.12, 1.68]) {
    b.rod('#e4e4de', [-.3, 1.05, z], [4.35, 1.05, z], .038, .038, 6);
    b.rod('#e4e4de', [-.3, .62, z], [4.35, .62, z], .032, .032, 6);
    for (const x of [-.3, .95, 2.2, 3.45, 4.35]) {
      b.rod('#e4e4de', [x, .08, z], [x, 1.05, z], .044, .038, 6);
    }
  }
  // stainless U bollards
  for (const x of [-6.75, -4.95]) {
    b.rod(chrome, [x - .22, 0, 2.55], [x - .22, 1.0, 2.55], .045, .045, 7);
    b.rod(chrome, [x + .22, 0, 2.55], [x + .22, 1.0, 2.55], .045, .045, 7);
    b.rod(chrome, [x - .22, 1.0, 2.55], [x + .22, 1.0, 2.55], .045, .045, 7);
    b.disc(chrome, x, 2.55, 0, .11, .11, .035, 8);
  }
  // silver lamp posts with double white globes
  for (const x of [-10.6, -6.2, -1.6, 3.0, 7.4, 11.2]) {
    const z = 3.25 + (Math.abs(x) % 3) * .13;
    b.lathe('metal:#9da1a1', x, z, 0, [[.15, 0], [.12, .18], [.07, .4], [.055, 4.55], [.04, 4.75]], 8);
    b.rod(steel, [x, 3.82, z], [x + .62, 4.02, z], .04, .035, 6);
    b.rod(steel, [x, 3.58, z], [x - .58, 3.78, z], .038, .035, 6);
    for (const [gx, gy] of [[x + .62, 4.13], [x - .58, 3.89]]) {
      b.ball('glow:#f7f4e8', gx, gy, z, .24, .19, .24, 9);
      b.disc(steel, gx, z, gy + .15, .26, .26, .05, 9);
    }
  }
  // yellow/blue flags on three tall poles
  for (const [x, col] of [[-2.2, '#e8c23a'], [.65, '#223d86'], [3.45, '#e8c23a']]) {
    const z = 2.62;
    b.rod('metal:#babdbd', [x, .08, z], [x, 10.1, z], .06, .045, 8);
    b.ball(chrome, x, 10.16, z, .08, .1, .08, 6);
    for (let j = 0; j < 5; j++) {
      const y0 = 8.05 + j * .37, y1 = y0 + .37, f = j % 2 ? .09 : -.06;
      b.quad(col, [x + .06, y0, z], [x + 1.42, y0 + .02, z + f],
        [x + 1.42, y1, z + f * .7], [x + .06, y1, z]);
    }
  }
  // left stone planter with flowers and shrubs
  b.box(stoneL, -11.75, 0, 2.75, 2.75, .52, .9);
  b.box('#6e5b45', -11.75, .46, 2.75, 2.55, .09, .72);
  for (let i = 0; i < 32; i++) {
    const x = -12.85 + (i % 10) * .25, z = 2.48 + Math.floor(i / 10) * .19;
    b.ball(i % 3 === 0 ? '#c9a13a' : i % 3 === 1 ? '#3e6d35' : '#557f3d', x, .82 + (i % 4) * .08, z, .17, .16, .17, 6);
  }
  for (let i = 0; i < 28; i++) {
    const x = -12.9 + (i * .37) % 2.55, z = 2.42 + (i % 5) * .07, y = .62 + (i % 4) * .07, c = i % 3 ? '#d54a4d' : '#efe8de';
    b.quad(c, [x - .07, y, z], [x, y + .11, z + .06], [x + .07, y, z], [x, y - .07, z + .06]);
  }
  // terracotta pots and clipped shrubs on right
  for (const x of [2.25, 3.55, 4.9, 6.25, 7.55, 8.8]) {
    const z = 3.02 + ((x * 10) % 3) * .05;
    b.lathe('#a55f3d', x, z, 0, [[.22, 0], [.3, .38], [.32, .45]], 8);
    b.disc('#4d3f2f', x, z, .43, .27, .27, .03, 8);
    for (let j = 0; j < 4; j++) {
      const a = j * 1.57 + x, r = .17;
      b.ball('#3e6a36', x + r * Math.cos(a), .82 + (j % 2) * .12, z + r * Math.sin(a), .24, .25, .24, 7);
    }
    b.ball('#4b7a3d', x, 1.08, z, .26, .24, .26, 7);
  }
  // small street tree at far left
  b.rod('#5d4a3a', [-13.4, 0, 4.7], [-13.1, 3.6, 4.6], .12, .065, 7);
  for (let j = 0; j < 5; j++) {
    const a = -.6 + j * 1.05, p0 = [-13.1, 2.2 + j * .28, 4.6];
    b.rod('#5d4a3a', p0, [-13.1 + .85 * Math.cos(a), 3.2 + j * .18, 4.6 + .4 * Math.sin(a)], .04, .02, 5);
  }
  for (let j = 0; j < 34; j++) {
    const a = j * 2.4, r = .55 + (j % 5) * .17, y = 3.25 + (j % 6) * .27;
    const x = -13.1 + r * Math.cos(a), z = 4.6 + r * .5 * Math.sin(a);
    const c = j % 3 ? '#3f6f33' : '#5d8a42';
    b.quad(c, [x - .25, y, z], [x, y + .28, z + .1], [x + .27, y + .06, z], [x, y - .2, z - .08]);
  }
  // orange traffic cones along the kerb
  for (let i = 0; i < 7; i++) {
    const x = 1.1 + i * 1.18, z = 4.92 + (i % 2) * .08;
    b.box('#c84f1f', x, -.14, z, .38, .05, .38);
    b.lathe('glow:#e35d25', x, z, -.1, [[.17, 0], [.13, .42], [.055, .72]], 8);
    b.disc('#eeeae0', x, z, .12, .145, .145, .13, 8);
  }
}
