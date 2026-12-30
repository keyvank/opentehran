// Rosha, Dezashib · beauty department, Guerlain bay and fragrance island.
// Visual study: target/mallwork/M155/detail.png (warm oak floor, black tester wall,
// green Orchidée lightbox, blue serum screen, black slatted canopy) and
// Balad poi_photo-856510 (same white-tile aisle, black ceiling slot and oak transition).
export const section = {
  title: 'Rosha beauty · Guerlain counter and oak-floored tester aisle',
  fa: 'بخش آرایشی روشا؛ کانتر گرلن و راهروی کف‌چوبی',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/338c3c01eaac42139aebf330eaa54ec1-ei_1645813735877.jpg',
    'https://balad.ir/p/مرکز-خرید-روشا-tehran-nei-dezashib_shopping-mall-479wHAiiQxMWNl/gallery'
  ],
  observed: 'On pale oak plank flooring beside a polished cream-tile aisle, a black Guerlain wall bay carries a large pale-sage backlit orchid panel above four sloped make-up tester boards. In front stands a glossy dark serum bar with polished steel legs and a blue bottle display screen under a black GUERLAIN header. The bay has a suspended ceiling of parallel oak slats in a black frame, a white perimeter soffit with square downlights, and a black fascia sign. A black ribbed consultation island with an oak top, tester cards, bottles and black stools occupies the middle; a gold-lit black perfume tower stands near the tile border. The long rear wall is lined with black shelving, small lit brand cards, rows of boxed fragrances and red hanging sale discs. Right of the white ceiling slot and linear black track are more dark cosmetics counters.',
  estimated: 'Scaled from the counter, monitor and ceiling slats. The right-hand counters, far shop depth, individual product labels, orchid blooms and shelf stock are simplified; only GUERLAIN lettering is reproduced from the photo. The exact millimetre dimensions and some obscured back-wall bays are inferred.',
  camera: [1.85, 1.65, 5.15], target: [-0.45, 1.32, -1.55]
};

export function draw(b, sign) {
  const box = b.box.bind(b), floor = b.floor.bind(b), rod = b.rod.bind(b), ball = b.ball.bind(b);
  const black = '#171415', coal = 'metal:#211c1b', charcoal = 'plaster:#34302d';
  const steel = 'metal:#c8c7c1', chrome = 'metal:#dadbd7', brass = 'metal:#c19a56', gold = 'metal:#d5b166';
  const oak = 'wood:#b88f5e', oakDark = 'wood:#8e6a43', oakPale = 'wood:#caa576', ink = '#1c1817';
  const warm = 'glow:#fff0d0', cool = 'glow:#f7f4e9', sage = 'glow:#dfe9dc', blue = 'glow:#3d7ed0';

  // Room shell: grey plaster back wall, dark flank, black ceiling void, floor slab.
  box('concrete:#5e584f', 0.3, -0.14, 0.5, 10.4, 0.13, 12);
  box('plaster:#8d8579', 0.3, 0, -5.28, 10.4, 3.5, 0.12);
  box('plaster:#6e665d', -4.82, 0, 0.5, 0.12, 3.5, 11.4);
  box('plaster:#5b534b', 5.38, 0, 0.5, 0.12, 3.5, 11.4);
  box(coal, 0.3, 3.35, 0.5, 10.4, 0.12, 11.8);

  // Oak strip planks run toward the rear wall with staggered end joints.
  floor('wood:#7b6041', 0, 0, 13, 12, 0.0005);
  for (let i = 0; i < 39; i++) {
    const x = -4.72 + i * 0.178;
    for (let j = 0; j < 8; j++) {
      const z = -5.6 + j * 1.55 + ((i * 7 + j * 3) % 5) * 0.05;
      const k = ['wood:#c09a68', 'wood:#b98f5d', 'wood:#c6a272', 'wood:#b88d5b'][(i * 3 + j * 5) % 4];
      floor(k, x, z, 0.173, 1.51, 0.002);
    }
  }
  // Cream polished-tile aisle, dark grout, and the slim timber border strip.
  floor('stone:#9e988b', 3.78, 0.4, 3.3, 12.4, 0.0008);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 15; j++) {
    const k = ['stone:#e2dccf', 'stone:#dcd5c7', 'stone:#e6e0d4'][(i * 3 + j) % 3];
    floor(k, 2.57 + i * 0.80, -5.9 + j * 0.80, 0.792, 0.792, 0.002);
  }
  box(oakPale, 2.16, -0.005, 0.4, 0.075, 0.011, 12.4);
  box(oakDark, 2.20, 0.006, 0.4, 0.012, 0.003, 12.4);

  // White aisle soffit with recessed black lighting slot, returns and HVAC grille.
  box('plaster:#e3dfd4', 3.78, 3.13, 0.4, 3.18, 0.24, 12.2);
  box(coal, 2.63, 3.12, 0.4, 0.46, 0.035, 12.2);
  box('plaster:#d9d4c8', 2.20, 3.18, 0.4, 0.16, 0.18, 12.2);
  for (const z of [-4.4, -2.4, -0.4, 1.6, 3.6, 5.1]) {
    for (const x of [2.76, 2.52]) b.disc(warm, x, z, 3.085, 0.046, 0.046, 0.018, 10);
  }
  for (const [x, z] of [[4.55, -1.45], [4.55, 1.55], [3.55, 2.7], [3.65, -3.65]]) {
    b.disc(warm, x, z, 3.095, 0.052, 0.052, 0.018, 10);
    b.disc('metal:#bcb7aa', x, z, 3.108, 0.067, 0.067, 0.014, 10);
  }
  for (const z of [-0.9, 2.6]) {
    box('metal:#bab5a8', 4.42, 3.102, z, 0.46, 0.022, 0.28);
    for (let i = 0; i < 4; i++) box(charcoal, 4.24 + i * 0.12, 3.094, z, 0.035, 0.012, 0.24);
  }

  // Suspended Guerlain canopy: black plenum, 24 oak fins, white downlight soffit.
  box(coal, -1.48, 3.08, -1.02, 3.84, 0.12, 3.25);
  for (let i = 0; i < 24; i++) {
    box(i % 3 ? 'wood:#a98053' : 'wood:#936b42', -3.14 + i * 0.143, 2.985, -1.04, 0.062, 0.092, 3.0);
  }
  box('plaster:#e4e0d5', -3.55, 3.06, -1.2, 0.44, 0.22, 3.7);
  box('plaster:#e4e0d5', -2.15, 3.05, 0.79, 3.18, 0.2, 0.31);
  for (const [x, z] of [[-3.55, -2.35], [-3.55, -1.15], [-3.55, 0.05], [-3.55, 1.05], [-3.25, 0.79], [-1.85, 0.79], [-0.45, 0.79]]) {
    b.disc('metal:#bdb8ab', x, z, 3.044, 0.062, 0.062, 0.016, 8);
    b.disc(warm, x, z, 3.040, 0.047, 0.047, 0.008, 10);
  }
  box(ink, -1.35, 2.73, 0.64, 3.42, 0.37, 0.14);
  box('#262120', -1.35, 3.09, 0.60, 3.42, 0.025, 0.18);
  sign(-0.53, 2.925, 0.724, 1.42, 0.205, '', 'GUERLAIN', 'transparent', '#fffdf5');
  // small track spot fixtures under the fins
  for (const [x, z] of [[-2.45, -0.55], [-1.55, -0.55], [-.65, -0.55]]) {
    rod('metal:#2f2b29', [x, 2.99, z], [x, 2.86, z], 0.012, 0.012, 6);
    b.disc(ink, x, z, 2.815, 0.05, 0.05, 0.06, 8);
    b.disc(warm, x, z, 2.808, 0.032, 0.032, 0.006, 8);
  }

  // Guerlain wall bay and large pale-green orchid lightbox.
  box(ink, -1.85, 0, -2.18, 2.82, 3.0, 0.13);
  box('wood:#2b2220', -3.20, 0, -2.10, 0.12, 2.96, 0.16);
  box('wood:#2b2220', -0.50, 0, -2.10, 0.12, 2.96, 0.16);
  box(coal, -1.86, 1.22, -2.09, 2.34, 1.50, 0.08);
  box('metal:#393330', -1.86, 1.28, -2.045, 2.22, 1.38, 0.02);
  box(sage, -1.86, 1.31, -2.027, 2.15, 1.32, 0.012);
  sign(-1.86, 2.52, -2.012, 0.52, 0.085, '', 'GUERLAIN', 'transparent', '#52604d');
  // Clustered green cymbidium blooms floating on the lightbox.
  const petal = ['#8fae73', '#a9c38c', '#c1d4a6', '#d8e3c2', '#9fbb81'];
  const blooms = [[-2.65, 1.70, .95], [-2.47, 1.78, 1], [-2.28, 1.83, .92], [-2.09, 1.84, 1.05], [-1.90, 1.80, .9], [-1.72, 1.74, .98], [-1.54, 1.68, .88], [-2.36, 1.65, .84], [-2.00, 1.64, .86], [-1.64, 1.60, .8]];
  blooms.forEach(([cx, cy, s], n) => {
    for (let p = 0; p < 5; p++) {
      const a = p * 1.256 + n * 0.31, r = 0.058 * s;
      ball(petal[(p + n) % 5], cx + Math.cos(a) * r, cy + Math.sin(a) * r, -2.008, 0.050 * s, 0.034 * s, 0.006, 6);
    }
    ball('#6f8e58', cx, cy, -2.004, 0.023 * s, 0.023 * s, 0.005, 6);
    ball('#d5dfaf', cx + 0.012, cy + 0.008, -1.999, 0.009 * s, 0.009 * s, 0.004, 5);
  });

  // Black tester cabinet with drawers, sloped tester boards and colour pans.
  const shadow = (x, z, w, d) => floor('wood:#755a3a', x, z, w + 0.13, d + 0.12, 0.0013);
  shadow(-1.86, -1.86, 2.50, 0.56);
  box('#1b1718', -1.86, 0.05, -1.87, 2.46, 0.78, 0.49);
  box('metal:#2e2927', -1.86, 0, -1.87, 2.40, 0.055, 0.44);
  for (let i = 0; i < 4; i++) {
    const x = -2.69 + i * 0.565;
    box('wood:#231d1c', x, 0.12, -1.618, 0.51, 0.28, 0.02);
    box('wood:#231d1c', x, 0.45, -1.618, 0.51, 0.31, 0.02);
    box('metal:#393230', x, 0.405, -1.611, 0.51, 0.009, 0.012);
    ball(steel, x + 0.16, 0.555, -1.603, 0.012, 0.012, 0.011, 6);
    ball(steel, x - 0.16, 0.555, -1.603, 0.012, 0.012, 0.011, 6);
    const bx = x;
    const p = (u, t, off = 0) => [bx + u, 1.27 - 0.35 * t + 0.55 * off, -1.84 + 0.235 * t + 0.83 * off];
    box(ink, bx, 0.83, -1.84, 0.53, 0.07, 0.24);
    b.quad(ink, p(-0.255, 0, .011), p(0.255, 0, .011), p(0.255, 1, .011), p(-0.255, 1, .011));
    b.quad('#2a2524', p(-0.245, 0.06, .017), p(0.245, 0.06, .017), p(0.245, .96, .017), p(-0.245, .96, .017));
    // four rows of make-up testers: compacts, foundation, lipsticks and blush pans.
    const pal = i === 0 ? ['#dcb892', '#c7986f', '#edd1af', '#b98664', '#e6c3a2']
      : i === 1 ? ['#e8c0b3', '#d49489', '#f0d2c4', '#bd6d64', '#e7b3a7']
      : i === 2 ? ['#d5a25c', '#c88944', '#e8c27d', '#8e4f3a', '#f0d8b2']
      : ['#d98e8c', '#b9646d', '#e9b9b0', '#8f5364', '#c8a3b1'];
    for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) {
      const u = -0.165 + c * 0.082, t = 0.24 + r * 0.156;
      const q = [p(u - .031, t - .048, .027), p(u + .031, t - .048, .027), p(u + .031, t + .034, .027), p(u - .031, t + .034, .027)];
      b.quad(r === 3 && c > 1 ? '#262120' : pal[(c + r + i) % 5], q[0], q[1], q[2], q[3]);
      if (r < 2) b.quad((c + r) % 2 ? '#f1e3cf' : '#d3b38d', p(u - .025, t - .035, .030), p(u + .025, t - .035, .030), p(u + .025, t - .02, .030), p(u - .025, t - .02, .030));
    }
    for (let c = 0; c < 3; c++) b.quad('#e9d9be', p(-.17 + c * .17, .10, .031), p(-.07 + c * .17, .10, .031), p(-.07 + c * .17, .135, .031), p(-.17 + c * .17, .135, .031));
  }
  sign(-1.86, 1.228, -1.85, 1.14, 0.062, '', 'GUERLAIN', 'transparent', '#f4efe4');

  // Glossy serum testing bar with polished steel frame and blue bottle screen.
  shadow(-1.55, -0.72, 1.44, 0.70);
  box('wood:#221b19', -1.55, 0.09, -0.72, 1.25, 0.74, 0.55);
  box(ink, -1.55, 0.05, -0.72, 1.20, 0.08, 0.50);
  box(chrome, -1.55, 0.845, -0.72, 1.43, 0.06, 0.68);
  box('metal:#e1e0da', -1.55, 0.900, -0.72, 1.36, 0.016, 0.62);
  for (const x of [-2.24, -0.86]) for (const z of [-1.04, -0.40]) {
    box(chrome, x, 0.015, z, 0.035, 0.89, 0.035);
  }
  box(chrome, -1.55, 0.78, -0.395, 1.31, 0.028, 0.025);
  box(chrome, -1.55, 0.03, -0.395, 1.31, 0.028, 0.025);
  box('metal:#777570', -1.55, 0.715, -0.438, 1.15, 0.018, 0.012);
  // monitor
  box(ink, -1.55, 0.985, -0.94, 0.85, 0.64, 0.06);
  box(blue, -1.55, 1.055, -0.906, 0.77, 0.43, 0.012);
  box(ink, -1.55, 1.485, -0.904, 0.85, 0.105, 0.028);
  sign(-1.55, 1.538, -0.884, 0.42, 0.068, '', 'GUERLAIN', 'transparent', '#ffffff');
  for (const [x, h, w] of [[-1.83, 0.27, 0.065], [-1.73, 0.31, 0.072], [-1.62, 0.22, 0.058], [-1.53, 0.17, 0.046], [-1.45, 0.12, 0.04]]) {
    box('glow:#2256a8', x, 1.07, -0.897, w, h, 0.004);
    box('glow:#e8c777', x, 1.07 + h, -0.897, w * 0.72, 0.032, 0.004);
    box('glow:#a8cbff', x - w * 0.2, 1.09, -0.894, 0.009, h * 0.8, 0.003);
  }
  for (let i = 0; i < 5; i++) box('glow:#c9dcf8', -1.34, 1.39 - i * 0.035, -0.897, 0.23 - (i % 2) * 0.07, 0.008, 0.004);
  // glass serum bottle resting on the pale counter top
  b.lathe('glass:#bcd4dd', -1.06, -0.61, 0.918, [[.045,0],[.045,.08],[.025,.11],[.022,.15],[.03,.165],[.03,.18]], 10);
  box(gold, -1.06, 1.10, -0.61, 0.058, 0.035, 0.058);

  // Central black ribbed consultation island with oak top, testers and two stools.
  shadow(0.67, -0.86, 1.72, 1.10);
  box(ink, 0.67, 0.06, -0.86, 1.64, 0.76, 1.0);
  box('metal:#2e2927', 0.67, 0, -0.86, 1.70, 0.07, 1.03);
  for (let i = 0; i < 6; i++) box('wood:#292220', 0.67, 0.11 + i * 0.115, -0.354, 1.56, 0.014, 0.018);
  box(oak, 0.67, 0.815, -0.86, 1.78, 0.072, 1.12);
  box('wood:#7c5b39', 0.67, 0.892, -0.86, 1.80, 0.018, 1.14);
  box(oakDark, 0.67, 0.80, -0.296, 1.78, 0.022, 0.022);
  // upright fragrance cards and tester display
  box('plaster:#f0ece0', 0.08, 0.91, -1.03, 0.36, 0.42, 0.035);
  box('metal:#d6d0c0', 0.08, 0.87, -0.995, 0.29, 0.06, 0.06);
  ball('glow:#d7b892', -0.01, 1.17, -1.008, 0.07, 0.085, 0.008, 8);
  ball('glow:#c58f76', 0.15, 1.17, -1.008, 0.065, 0.075, 0.008, 8);
  ball('glow:#d9c47d', 0.07, 1.07, -1.008, 0.08, 0.06, 0.008, 8);
  for (let i = 0; i < 3; i++) box('#b9a98c', -0.04 + i * 0.11, 0.915, -0.998, 0.055, 0.012, 0.008);
  box('wood:#211b19', 0.56, 0.91, -1.04, 0.38, 0.39, 0.035);
  box('glow:#d8c9b0', 0.56, 0.99, -1.018, 0.30, 0.22, 0.01);
  for (let i = 0; i < 3; i++) {
    b.lathe('glass:#d6d8cd', 0.47 + i * 0.09, -1.00 + (i % 2) * 0.02, 0.95, [[.023,0],[.03,.05],[.02,.085],[.012,.11]], 8);
    box(gold, 0.47 + i * 0.09, 1.055, -1.00 + (i % 2) * 0.02, 0.026, 0.02, 0.026);
  }
  // flat trays, blotter cards and loose bottles on oak top
  box('metal:#bcb8ae', 0.63, 0.91, -0.58, 0.72, 0.012, 0.36);
  for (let i = 0; i < 7; i++) box(i % 2 ? 'plaster:#f1e6cf' : 'plaster:#e8d9c0', 0.34 + i * 0.09, 0.923, -0.64 + (i % 3) * 0.06, 0.065, 0.009, 0.18);
  for (const [x, z, c] of [[1.03, -1.12, '#d9a15d'], [1.12, -0.94, '#bb7c64'], [1.19, -0.71, '#d5bf8e'], [.98, -0.54, '#a9b8a2']]) {
    b.lathe('glass:#cfd9d6', x, z, 0.915, [[.032,0],[.04,.085],[.025,.12],[.014,.15]], 8);
    box(gold, x, 1.065, z, 0.03, 0.022, 0.03);
    box(c, x, 0.94, z, 0.045, 0.075, 0.045);
  }
  function stool(x, z) {
    const m = 'metal:#242021';
    box(m, x, 0.59, z, 0.35, 0.055, 0.34);
    box('#2f2a29', x, 0.635, z, 0.32, 0.035, 0.31);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      rod(m, [x + sx * .13, 0.59, z + sz * .12], [x + sx * .17, 0.02, z + sz * .16], 0.012, 0.014, 6);
    }
    rod(m, [x - .16, 0.25, z - .15], [x - .16, 0.25, z + .15], 0.011, 0.011, 6);
    rod(m, [x + .16, 0.25, z - .15], [x + .16, 0.25, z + .15], 0.011, 0.011, 6);
    rod(m, [x + .12, 0.66, z - .10], [x + .14, 0.91, z - .09], 0.012, 0.012, 6);
    box('#2a2525', x + .14, 0.86, z - .04, 0.035, 0.26, 0.30);
  }
  stool(1.78, -0.52);
  stool(1.78, -1.15);

  // Gold-lit black fragrance tower near the tile edge.
  shadow(1.86, -2.14, 0.74, 0.58);
  box(ink, 1.86, 0, -2.14, 0.68, 1.44, 0.52);
  box(gold, 1.86, 1.34, -2.14, 0.72, 0.10, 0.56);
  box('glow:#efd79b', 1.86, 1.09, -1.868, 0.58, 0.24, 0.015);
  for (const x of [1.65, 2.05]) {
    box('metal:#5d4b2f', x, 1.16, -1.855, 0.055, 0.10, 0.01);
    ball('metal:#3c3122', x, 1.21, -1.849, 0.02, 0.03, 0.006, 6);
  }
  for (const y of [0.28, 0.58, 0.86]) {
    box(brass, 1.86, y, -1.875, 0.57, 0.018, 0.06);
    for (let c = 0; c < 4; c++) {
      box('#1f1a17', 1.66 + c * 0.133, y + 0.024, -1.865, 0.095, 0.22, 0.04);
      box(gold, 1.66 + c * 0.133, y + 0.085, -1.842, 0.060, 0.012, 0.008);
    }
  }
  box('glow:#f5d577', 2.205, 0.08, -1.875, 0.018, 0.92, 0.04);
  box('glow:#e9c56d', 1.53, 0.08, -1.875, 0.018, 0.92, 0.04);

  // Long black shelving wall to the rear: lit brand cards and rows of boxed stock.
  box(coal, 0.64, 0, -4.32, 3.72, 2.62, 0.24);
  box(ink, 0.64, 2.48, -4.17, 3.74, 0.28, 0.16);
  const cards = ['#f1e6d0', '#e5c1c5', '#bcd4df', '#f5efdf', '#ead39b', '#d7c3dc', '#d8e1cf', '#f0d0b6'];
  for (let i = 0; i < 8; i++) {
    const x = -0.98 + i * 0.455;
    box(coal, x, 0.04, -4.16, 0.025, 2.46, 0.13);
    box('glow:' + cards[i], x + 0.227, 2.02, -4.14, 0.39, 0.40, 0.018);
    box('metal:#4a4138', x + 0.17, 2.12, -4.125, 0.09, 0.16, 0.008);
    box('metal:#6c5e4d', x + 0.30, 2.17, -4.125, 0.06, 0.08, 0.008);
    for (const y of [0.24, 0.72, 1.20, 1.68]) {
      box('wood:#2e2723', x + 0.227, y - 0.028, -4.13, 0.42, 0.028, 0.21);
      box('glow:#ffe5ad', x + 0.227, y - 0.035, -4.005, 0.36, 0.008, 0.035);
      for (let c = 0; c < 3; c++) {
        const col = ['#d3a66e', '#bc7a6f', '#e6d4ae', '#8e9d88', '#c7b38f', '#a26d58'][(i + c + Math.round(y * 4)) % 6];
        box(col, x + 0.09 + c * 0.135, y + 0.005, -4.045, 0.085, 0.14 + ((i + c) % 3) * 0.02, 0.085);
        box('plaster:#e8dcc4', x + 0.09 + c * 0.135, y + 0.07, -3.996, 0.052, 0.032, 0.008);
      }
    }
  }
  // A lit end bay beyond the shelving and hanging red sale discs.
  box(coal, 2.88, 0, -5.10, 0.9, 2.5, 0.24);
  box('glow:#e9dfc5', 2.88, 0.25, -4.96, 0.72, 1.95, 0.018);
  box('metal:#b89b63', 2.88, 1.22, -4.94, 0.56, 0.72, 0.012);
  box('glow:#f4e7c4', 2.88, 1.36, -4.93, 0.47, 0.44, 0.01);
  for (const [x, z, y, r] of [[2.24, -3.62, 2.55, .145], [0.16, -3.25, 2.68, .125], [3.58, -3.40, 2.45, .15]]) {
    rod('metal:#777066', [x, 3.08, z], [x, y + r * .8, z], 0.008, 0.006, 5);
    ball('#b52c34', x, y, z, r, r, 0.018, 14);
    box('plaster:#f6e8db', x, y + 0.016, z + 0.022, r * 0.75, 0.022, 0.005);
    box('plaster:#f6e8db', x, y - 0.048, z + 0.022, r * 0.45, 0.02, 0.005);
    ball('plaster:#f6e8db', x, y - 0.012, z + 0.022, r * .22, r * .22, 0.006, 8);
  }

  // Dark cosmetics counters across the tile aisle, with gold-lit niches on the flank wall.
  for (const z of [-2.55, -0.15, 2.25]) {
    shadow(4.72, z, 1.08, 1.92);
    box(ink, 4.74, 0, z, 1.02, 1.02, 1.78);
    box(oakDark, 4.74, 1.02, z, 1.06, 0.05, 1.84);
    box('glass:#c9d8d3', 4.74, 1.07, z, 0.96, 0.42, 1.58);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      box('metal:#b2ad9f', 4.70 + sx * .44, 1.07, z + sz * .76, 0.028, 0.43, 0.028);
    }
    box('glass:#c9d8d3', 4.74, 1.48, z, 0.98, 0.035, 1.62);
    for (let i = 0; i < 4; i++) {
      const k = ['#e8dcc2', '#d9b6b0', '#f3eee2', '#caa563'][i % 4];
      b.lathe('glass:#e2e6df', 4.66, z - .55 + i * .36, 1.13, [[.03,0],[.045,.09],[.03,.15],[.02,.2]], 8);
      box(gold, 4.66, 1.33, z - .55 + i * .36, 0.035, 0.035, 0.035);
      box(k, 4.66, 1.12, z - .55 + i * .36, 0.05, 0.075, 0.05);
    }
    box('glow:#eed48c', 4.43, 0.16, z, 0.015, 0.032, 1.48);
  }
  box(ink, 5.22, 0, -0.2, 0.22, 3.05, 9.0);
  for (const [z, w, h, c] of [[-3.2, 1.45, 1.25, '#efe2bd'], [-0.9, 1.45, 1.25, '#e7d2b2'], [1.5, 1.45, 1.25, '#f0d9bd'], [3.4, 1.4, 1.2, '#d9d4c2']]) {
    box('metal:#5d4c32', 5.095, 1.32, z, 0.012, h + 0.12, w + 0.12);
    box('glow:' + c, 5.085, 1.38, z, 0.01, h, w);
    for (let i = 0; i < 3; i++) {
      box('metal:#6c5740', 5.075, 1.30, z - w * .27 + i * w * .27, 0.01, 0.26, w * .17);
      box('glow:#c99a5e', 5.068, 1.336, z - w * .27 + i * w * .27, 0.008, 0.18, w * .12);
    }
  }
}
