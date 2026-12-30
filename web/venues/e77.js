// Verified view: CCTV frame dated 2013-01-28 19:01 from Aparat video ID 445463
// "دزدی موبایل در کبابی گلپایگانی" (videohash yETDj), described as located at
// Tehran, Pol-e Choobi. The 2013 frame shows the dining room, cashier desk,
// floor medallion by the glass entrance, back service wall and furniture.
export const venue = {
  name: 'Golpayegani Restaurant', fa: 'رستوران گلپایگانی',
  photos: [
    'https://www.aparat.com/v/yETDj', // video 445463 / yETDj; poster and extracted frames f00001-f00691, exact Pol-e Choobi branch
    'https://asnafyab.ir/77506270', // Job2024731161054826.webp: food platter only, not used for architecture
  ],
  observed: 'Branch match: roster pin 35.70155,51.438066 on Ibn Sina/Enghelab at Pol-e Choobi (OSM way 480226035 restaurant گلپایگانی); asnafyab lists کبابی گلپایگانی, خ انقلاب - پل چوبی پلاک 24, manager غلام رضا گلپایگانی, and the Aparat video is explicitly at Tehran - پل چوبی. CCTV frame shows a small neighborhood kebab house: pale grey-beige tiled floor with a large round cream/gold/dark-green floor medallion just inside the right-hand glass entrance; beige plaster walls with a dark-green/cream decorative tile band; stainless steel rail with vertical balusters behind the cashier; dark glossy cashier counter with beige CRT monitor, keyboard, telephone, card reader and papers; dark wood and glass display counter at left; white upright fridge with top vent, dark wood glass-front cabinets and a warm yellow lamp at back-left; wood-framed curtained doorway at rear; square and long tables draped in orange cloth with chrome-framed orange chairs, a foreground pink plastic-covered table with burgundy chairs, and a dark maroon-clothed table; white napkin/condiment boxes on every table.',
  estimated: 'CCTV camera was mounted high, so this is recomposed at eye level inside the entrance; ceiling is unseen and inferred as plain plaster with two fluorescent panels. Dimensions are scaled from the chairs (0.45 m seats), tables (0.75 m tops) and 1.3 m door, arranged to preserve the photographed relative layout. The street facade, open inward-swinging glass door, window, threshold and sign lettering/placement are understated inferences from directory listings, not photographed. Video is from January 2013, so later paint, furniture and door glazing may differ. Checked Balad (no listing at this pin; 57 m عمو اقبال is a different business), CafeYab sitemap, Google/Bing/DuckDuckGo, Neshan, 2GIS, Snappfood (current کبابی گلپایگانی اصل at ایستگاه پل چوبی پلاک 214, no architecture photos), and Yandex/top-rated mirrors; images found for Golpayegani branches at Sattar Khan, District 14, and معیر 2 belong to other branches and were excluded.',
  width: 6.6, depth: 8.8, entry: 2.15,
  eye: [2.05, -0.48, -0.055], aim: [-0.35, -4.95],
  solids: [
    [-3.25, -4.4, 0.12, 4.4], [3.25, -4.4, 0.12, 4.4], [0, -8.7, 3.3, 0.12],
    [-0.9, -0.1, 2.4, 0.1], [3.07, -0.1, 0.23, 0.1], [1.53, -0.76, 0.03, 0.61],
    [0.74, -1.95, 0.65, 0.42], [-2.75, -1.5, 0.4, 0.95], [0.5, -2.72, 0.86, 0.07],
    [-1.62, -3.15, 0.95, 0.9], [-2.2, -4.85, 0.7, 0.8], [-2.2, -6.55, 0.7, 0.85],
    [-0.08, -4.35, 0.68, 0.84], [-0.62, -6.85, 0.82, 0.85], [0.65, -6.95, 0.68, 0.85],
    [-2.62, -8.22, 0.38, 0.34], [-1.55, -8.28, 0.61, 0.28], [-0.68, -8.31, 0.33, 0.24],
  ],
};

export function draw(b, sign) {
  const { sin, cos, PI } = Math, tau = 2 * PI;
  const cream = 'plaster:#dedacb', ceil = 'plaster:#efebe1', slab = 'concrete:#8e8a80',
    floorKey = 'tile:#d5d3ca', greenTile = 'tile:#2f5448', paleTile = 'tile:#e7e1d2',
    sage = 'tile:#b8cabc', chrome = 'metal:#c8cbc8', darkWood = 'wood:#2b1b15',
    walnut = 'wood:#5c3924', orangeCloth = 'fabric:#e2602f', pinkCloth = 'fabric:#d85a93',
    maroonCloth = 'fabric:#7c2739', white = 'plaster:#e8e5db', glass = 'glass:#a9c2b7',
    glow = '#fff0cc';
  const box = b.box.bind(b), quad = b.quad.bind(b), rod = b.rod.bind(b);

  function prism(k, x, z, w, h, d, y, yaw = 0) {
    const c = cos(yaw), s = sin(yaw);
    const p = (lx, lz) => [x + lx * c + lz * s, z - lx * s + lz * c];
    const cs = [p(-w / 2, -d / 2), p(w / 2, -d / 2), p(w / 2, d / 2), p(-w / 2, d / 2)];
    quad(k, [cs[0][0], y + h, cs[0][1]], [cs[1][0], y + h, cs[1][1]],
      [cs[2][0], y + h, cs[2][1]], [cs[3][0], y + h, cs[3][1]]);
    for (let i = 0; i < 4; i++) {
      const a = cs[i], e = cs[(i + 1) % 4];
      quad(k, [a[0], y, a[1]], [e[0], y, e[1]], [e[0], y + h, e[1]], [a[0], y + h, a[1]]);
    }
  }

  // Shell: tiled floor, cream plaster walls, ceiling and simple street front.
  box(slab, 0, -0.18, -4.4, 6.6, 0.18, 8.8);
  b.floor(floorKey, 0, -4.4, 6.3, 8.4, 0.002);
  box(cream, -3.25, 0, -4.4, 0.2, 3.1, 8.8);
  box(cream, 3.25, 0, -4.4, 0.2, 3.1, 8.8);
  box(cream, 0, 0, -8.7, 6.6, 3.1, 0.2);
  box(ceil, 0, 2.98, -4.4, 6.6, 0.07, 8.8);
  const facade = 'stone:#c9c2b1';
  // Front wall with shop window and 1.3 m doorway (x 1.5..2.8).
  box(facade, -0.9, 0, -0.1, 4.8, 0.65, 0.2);
  box(facade, -0.9, 2.45, -0.1, 4.8, 0.65, 0.2);
  box(facade, -2.9, 0.65, -0.1, 0.8, 1.8, 0.2);
  box(facade, 1.125, 0.65, -0.1, 0.75, 1.8, 0.2);
  box(facade, 2.15, 2.35, -0.1, 1.3, 0.75, 0.2);
  box(facade, 3.05, 0, -0.1, 0.5, 3.1, 0.2);
  // Storefront glazing, frame and open inward glass door on the left jamb.
  box(glass, -0.875, 0.65, -0.13, 3.25, 1.8, 0.03);
  for (const x of [-2.5, -0.87, 0.75]) box('metal:#686e68', x, 0.63, -0.14, 0.055, 1.84, 0.07);
  box('metal:#686e68', -0.875, 0.63, -0.14, 3.3, 0.055, 0.07);
  box('metal:#686e68', -0.875, 2.43, -0.14, 3.3, 0.055, 0.07);
  for (const z of [-0.17, -1.36]) box('metal:#7a807a', 1.53, 0.03, z, 0.045, 2.27, 0.055);
  box('metal:#7a807a', 1.53, 0.03, -0.17, 0.045, 0.06, 1.25);
  box('metal:#7a807a', 1.53, 2.25, -0.76, 0.045, 0.055, 1.28);
  box(glass, 1.53, 0.06, -0.78, 0.03, 2.2, 1.18);
  box('metal:#b9ac8b', 2.15, 0.0, -0.16, 1.3, 0.018, 0.18);
  // Understated inferred sign over the doorway, using the listed business name.
  sign(0.35, 2.77, 0.055, 3.5, 0.43, 'کبابی گلپایگانی', 'Golpayegani Restaurant', '#254a3d', '#f3e7c2', 0);

  // Rear/side tile frieze: cream field between dark-green borders and small diamonds.
  const friezeZ = (z0, dy, x, w) => {
    box(paleTile, x, 1.02, z0 + 0.01 * dy, w, 0.34, 0.02);
    box(greenTile, x, 1.02, z0 + 0.025 * dy, w, 0.055, 0.02);
    box(greenTile, x, 1.305, z0 + 0.025 * dy, w, 0.055, 0.02);
    for (let u = x - w / 2 + 0.22; u < x + w / 2 - 0.1; u += 0.34) {
      const yy = 1.195, d = 0.075, zz = z0 + 0.023 * dy;
      quad('tile:#b28a4b', [u, yy + d, zz], [u + d, yy, zz], [u, yy - d, zz], [u - d, yy, zz]);
    }
  };
  const friezeX = (x0, dx, z, w) => {
    box(paleTile, x0 + 0.01 * dx, 1.02, z, 0.02, 0.34, w);
    box(greenTile, x0 + 0.025 * dx, 1.02, z, 0.02, 0.055, w);
    box(greenTile, x0 + 0.025 * dx, 1.305, z, 0.02, 0.055, w);
    for (let v = z - w / 2 + 0.22; v < z + w / 2 - 0.1; v += 0.34) {
      const yy = 1.195, d = 0.075, xx = x0 + 0.023 * dx;
      quad('tile:#b28a4b', [xx, yy + d, v], [xx, yy, v + d], [xx, yy - d, v], [xx, yy, v - d]);
    }
  };
  friezeZ(-8.6, 1, 0, 6.0);
  friezeX(-3.15, 1, -4.4, 8.0);
  friezeX(3.15, -1, -4.4, 8.0);
  // Pale green tiled pilaster at the entrance corner with dark border bands.
  box(sage, 3.04, 0, -0.38, 0.22, 3.0, 0.34);
  box(greenTile, 2.92, 1.02, -0.38, 0.02, 0.055, 0.34);
  box(greenTile, 2.92, 1.305, -0.38, 0.02, 0.055, 0.34);

  // Circular tile medallion just inside the door.
  const mx = 2.04, mz = -1.06;
  b.disc('tile:#314f45', mx, mz, 0.003, 0.6, 0.6, 0.004, 28);
  b.disc('tile:#e9dfc7', mx, mz, 0.007, 0.555, 0.555, 0.004, 28);
  b.disc('tile:#b28a4b', mx, mz, 0.011, 0.49, 0.49, 0.003, 24);
  b.disc('tile:#f1e7d2', mx, mz, 0.014, 0.42, 0.42, 0.003, 24);
  for (let i = 0; i < 12; i++) {
    const a = i * tau / 12, c = ['#2f5448', '#b08a4b', '#8c3b2e'][i % 3];
    const pt = (r, t) => [mx + r * cos(t), 0.018, mz + r * sin(t)];
    quad(c, pt(0.1, a), pt(0.24, a + 0.14), pt(0.4, a), pt(0.24, a - 0.14));
  }
  b.disc('tile:#4f3826', mx, mz, 0.019, 0.1, 0.1, 0.004, 16);
  b.disc('glow:#d8b36b', mx, mz, 0.024, 0.032, 0.032, 0.004, 10);

  // Ceiling light panels (ceiling itself was outside the CCTV frame).
  for (const [lx, lz] of [[0.1, -3.2], [0.1, -6.4]]) {
    quad(glow, [lx - 0.39, 3.025, lz - 0.39], [lx + 0.39, 3.025, lz - 0.39],
      [lx + 0.39, 3.025, lz + 0.39], [lx - 0.39, 3.025, lz + 0.39]);
    for (const [sx, sz, w, d] of [[0, -0.4, 0.86, 0.025], [0, 0.4, 0.86, 0.025],
      [-0.4, 0, 0.025, 0.86], [0.4, 0, 0.025, 0.86]])
      box('metal:#8b877d', lx + sx, 3.015, lz + sz, w, 0.02, d);
  }

  // Back service wall: vented white fridge, dark glass-front cabinets, warm lamp.
  box(white, -2.62, 0.06, -8.22, 0.72, 1.62, 0.64);
  box('metal:#3b3a36', -2.62, 0, -8.22, 0.66, 0.06, 0.58);
  box('metal:#d8d8d0', -2.62, 0.45, -7.895, 0.64, 1.1, 0.025);
  for (let i = 0; i < 4; i++) box('metal:#777972', -2.62, 1.34 + i * 0.065, -7.88, 0.52, 0.022, 0.025);
  box('metal:#b8bab4', -2.315, 0.86, -7.86, 0.035, 0.48, 0.035);
  const cabinet = (x, z, w, d, h, doors) => {
    box(walnut, x, 0, z, w, h, d);
    box('wood:#3a2319', x, 0.04, z + d / 2 + 0.006, w - 0.05, h - 0.25, 0.025);
    box('glass:#a9c1b9', x, 0.62, z + d / 2 + 0.025, w - 0.1, h - 0.74, 0.02);
    for (let i = 0; i <= doors; i++)
      box(walnut, x - (w - 0.1) / 2 + i * (w - 0.1) / doors, 0.58, z + d / 2 + 0.042, 0.045, h - 0.66, 0.045);
    box(walnut, x, 0.58, z + d / 2 + 0.042, w, 0.055, 0.05);
    box(walnut, x, h - 0.075, z + d / 2 + 0.042, w + 0.06, 0.07, 0.06);
    for (let j = 1; j <= 2; j++) box('metal:#b8b9ae', x, 0.7 + j * (h - 1.0) / 2.4, z + d / 2 + 0.035, w - 0.12, 0.018, 0.035);
    // A few pale dishes behind the glass.
    for (let j = 0; j < 3; j++) box('plaster:#d8d2c2', x - w / 4 + j * w / 4, 0.64, z + d / 2 + 0.04, 0.15, 0.05, 0.03);
  };
  cabinet(-1.52, -8.3, 1.15, 0.5, 1.94, 2);
  cabinet(-0.64, -8.32, 0.6, 0.43, 1.78, 1);
  rod('metal:#b08b45', [-1.55, 1.94, -8.3], [-1.55, 2.07, -8.3], 0.035);
  b.disc('glow:#ffd88a', -1.55, -8.3, 2.04, 0.16, 0.13, 0.26, 14);
  // Wood-framed curtained doorway on the rear wall.
  for (const x of [0.17, 1.13]) box(walnut, x, 0, -8.56, 0.07, 2.2, 0.09);
  box(walnut, 0.65, 2.14, -8.56, 1.03, 0.08, 0.09);
  box('fabric:#cbb48d', 0.65, 0.02, -8.53, 0.86, 2.08, 0.025);
  for (let i = 0; i < 5; i++) box('fabric:#a88f66', 0.3 + i * 0.175, 0.04, -8.512, 0.035, 2.02, 0.02);
  box('metal:#b09051', 0.65, 2.1, -8.49, 0.95, 0.025, 0.03);

  // Cashier desk with CRT, keyboard, phone and register bits.
  box(darkWood, 0.74, 0, -1.95, 1.22, 0.86, 0.66);
  box('wood:#1b110e', 0.74, 0.86, -1.95, 1.3, 0.045, 0.72);
  box('metal:#a8874f', 0.74, 0.78, -1.615, 1.1, 0.02, 0.02);
  box('wood:#3a2720', 0.24, 0.33, -1.615, 0.02, 0.42, 0.015);
  box('wood:#3a2720', 1.24, 0.33, -1.615, 0.02, 0.42, 0.015);
  box('plaster:#bdb7a6', 0.9, 0.905, -2.08, 0.25, 0.045, 0.2);
  box('plaster:#ddd7c6', 0.9, 0.94, -2.07, 0.47, 0.36, 0.38);
  box('metal:#383733', 0.9, 0.985, -1.875, 0.39, 0.29, 0.02);
  quad('glow:#e4f1e6', [0.73, 1.02, -1.862], [1.07, 1.02, -1.862],
    [1.07, 1.27, -1.862], [0.73, 1.27, -1.862]);
  box('metal:#706f69', 1.13, 0.98, -2.04, 0.015, 0.16, 0.2);
  box('plaster:#d8d2c0', 0.64, 0.905, -1.71, 0.44, 0.025, 0.14);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 8; c++)
    box('metal:#7c7b74', 0.48 + c * 0.048, 0.931, -1.74 + r * 0.038, 0.032, 0.007, 0.022);
  box('metal:#2e2d2b', 0.3, 0.905, -1.78, 0.17, 0.06, 0.21);
  rod('metal:#444440', [0.25, 0.99, -1.85], [0.25, 0.99, -1.68], 0.025, 0.025, 6);
  box('metal:#292927', 1.18, 0.905, -1.9, 0.24, 0.16, 0.28);
  box('plaster:#ded9c9', 1.18, 0.955, -1.755, 0.18, 0.08, 0.025);
  box('plaster:#f2eee0', 0.46, 0.905, -1.66, 0.15, 0.02, 0.1);
  box('plaster:#f2eee0', 0.58, 0.928, -1.67, 0.12, 0.008, 0.08);

  // Dark glass display counter along the left front wall.
  box(darkWood, -2.75, 0, -1.5, 0.58, 0.8, 1.72);
  box('wood:#1c120f', -2.75, 0.8, -1.5, 0.64, 0.05, 1.78);
  box('glass:#b9cdc4', -2.75, 0.9, -1.5, 0.54, 0.03, 1.58);
  box('glass:#b9cdc4', -2.48, 0.88, -1.5, 0.025, 0.48, 1.58);
  box('glass:#b9cdc4', -3.03, 0.88, -1.5, 0.025, 0.48, 1.58);
  box('glass:#b9cdc4', -2.75, 0.88, -0.72, 0.54, 0.48, 0.025);
  box('glass:#b9cdc4', -2.75, 0.88, -2.28, 0.54, 0.48, 0.025);
  for (const z of [-0.72, -2.28]) for (const x of [-2.48, -3.02])
    box('metal:#b6b9b2', x, 0.86, z, 0.03, 0.52, 0.03);
  box('metal:#b6b9b2', -2.75, 1.35, -1.5, 0.56, 0.03, 1.62);
  box('glow:#ffe2a6', -2.51, 1.28, -1.5, 0.025, 0.03, 1.36);
  for (const y of [1.08, 1.22]) box('glass:#c4d6ce', -2.75, y, -1.5, 0.5, 0.018, 1.5);
  for (const [iz, iy, c] of [[-1.05, 1.1, '#c49a4e'], [-1.65, 1.1, '#b7b2a2'],
    [-1.3, 1.24, '#d3b06a'], [-1.9, 1.24, '#c49a4e']])
    box(`metal:${c}`, -2.75, iy, iz, 0.16, 0.07, 0.18);
  box('wood:#2f1e18', -2.1, 0, -0.85, 0.8, 0.86, 0.42);
  box('wood:#1b110e', -2.1, 0.86, -0.85, 0.86, 0.04, 0.48);
  box('plaster:#f0ece0', -1.95, 0.9, -0.85, 0.17, 0.09, 0.11);

  // Stainless rail just behind the cashier, separating the dining bay.
  rod(chrome, [-0.36, 0.96, -2.72], [1.36, 0.96, -2.72], 0.028);
  rod(chrome, [-0.36, 0.1, -2.72], [1.36, 0.1, -2.72], 0.02);
  for (let x = -0.36; x <= 1.361; x += 0.172)
    rod(chrome, [x, 0.02, -2.72], [x, 0.95, -2.72], Math.abs(x + 0.36) < 0.01 || Math.abs(x - 1.36) < 0.02 ? 0.024 : 0.011, 0.011, 5);

  // Chairs: chrome tube frame, padded seat, rounded padded backrest.
  function chair(x, z, yaw, cloth) {
    const c = cos(yaw), s = sin(yaw);
    const P = (lx, ly, lz) => [x + lx * c + lz * s, ly, z - lx * s + lz * c];
    for (const i of [-1, 1]) {
      rod(chrome, P(i * 0.17, 0, 0.17), P(i * 0.15, 0.43, 0.15), 0.014, 0.014, 5);
      rod(chrome, P(i * 0.17, 0, -0.17), P(i * 0.15, 0.43, -0.13), 0.014, 0.014, 5);
      rod(chrome, P(i * 0.15, 0.42, -0.14), P(i * 0.13, 0.86, -0.21), 0.014, 0.012, 5);
    }
    rod(chrome, P(-0.15, 0.22, 0.15), P(0.15, 0.22, 0.15), 0.01, 0.01, 4);
    rod(chrome, P(-0.15, 0.22, -0.14), P(0.15, 0.22, -0.14), 0.01, 0.01, 4);
    prism(cloth, x, z, 0.4, 0.06, 0.4, 0.4, yaw);
    const bx = x - 0.19 * s, bz = z - 0.19 * c;
    b.ball(cloth, bx, 0.71, bz, 0.055 + 0.155 * Math.abs(c), 0.165, 0.055 + 0.155 * Math.abs(s), 9);
  }

  // Cloth-draped tables with napkin box, salt and pepper.
  function table(x, z, w, d, cloth, plastic = false) {
    prism(cloth, x, z, w, 0.045, d, 0.705);
    const top = (lx, lz) => [x + lx, 0.714, z + lz];
    const bot = (lx, lz) => [x + lx, 0.2, z + lz];
    const cs = [[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2]];
    const os = [[-(w / 2 + 0.04), -(d / 2 + 0.04)], [w / 2 + 0.04, -(d / 2 + 0.04)],
      [w / 2 + 0.04, d / 2 + 0.04], [-(w / 2 + 0.04), d / 2 + 0.04]];
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      quad(cloth, bot(...os[i]), bot(...os[j]), top(...cs[j]), top(...cs[i]));
    }
    if (plastic) prism('glass:#fff2f8', x, z, w + 0.012, 0.008, d + 0.012, 0.75);
    prism(white, x, z + 0.06, 0.15, 0.075, 0.1, 0.752);
    rod('#efece2', [x - 0.26, 0.752, z + 0.08], [x - 0.26, 0.84, z + 0.08], 0.016, 0.016, 6);
    rod('#c9b28d', [x - 0.19, 0.752, z + 0.08], [x - 0.19, 0.84, z + 0.08], 0.015, 0.015, 6);
  }

  // Pink plastic-covered table and burgundy chairs in the foreground bay.
  table(-1.62, -3.15, 1.45, 0.76, pinkCloth, true);
  for (const x of [-1.95, -1.27]) {
    chair(x, -2.5, PI, 'fabric:#8e2c4a');
    chair(x, -3.82, 0, 'fabric:#8e2c4a');
  }
  // Small orange table near the left wall.
  table(-2.28, -4.75, 0.8, 0.78, orangeCloth);
  chair(-1.77, -4.75, -PI / 2, 'fabric:#e15b2d');
  chair(-2.28, -5.3, 0, 'fabric:#e15b2d');
  // Maroon-clothed table at back-left.
  table(-2.25, -6.45, 0.78, 0.76, maroonCloth);
  chair(-1.73, -6.45, -PI / 2, 'fabric:#8e2c4a');
  chair(-2.25, -5.93, PI, 'fabric:#8e2c4a');
  chair(-2.25, -7.0, 0, 'fabric:#8e2c4a');
  // Square orange table at the centre back.
  table(-0.62, -6.85, 0.82, 0.78, orangeCloth);
  chair(-1.2, -6.85, PI / 2, 'fabric:#e15b2d');
  chair(-0.04, -6.85, -PI / 2, 'fabric:#e15b2d');
  chair(-0.62, -6.22, PI, 'fabric:#e15b2d');
  chair(-0.62, -7.48, 0, 'fabric:#e15b2d');
  // Long orange table at back-right with four chairs.
  table(0.65, -6.95, 1.3, 0.78, orangeCloth);
  for (const x of [0.29, 1.03]) {
    chair(x, -6.38, PI, 'fabric:#e15b2d');
    chair(x, -7.52, 0, 'fabric:#e15b2d');
  }
  // A second orange table beside the long one, as in the angled CCTV view.
  table(-0.08, -4.35, 0.86, 0.78, orangeCloth);
  chair(0.42, -4.35, -PI / 2, 'fabric:#e15b2d');
  chair(-0.58, -4.35, PI / 2, 'fabric:#e15b2d');
  chair(-0.08, -3.72, PI, 'fabric:#e15b2d');
  chair(-0.08, -4.98, 0, 'fabric:#e15b2d');

  // Small wall details attached to the right wall: switch and outlet plates.
  box('plaster:#f0ebde', 3.135, 1.28, -3.1, 0.025, 0.11, 0.08);
  box('metal:#8e8a7c', 3.135, 1.62, -5.4, 0.025, 0.06, 0.06);
}
