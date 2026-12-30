// Kourosh Cineplex upper ticket gallery, seen across the atrium.
export const section = {
  title: 'Cinema ticket hall with orange backlit panel wall',
  fa: 'سالن بلیط‌فروشی پردیس سینمایی کوروش',
  photos: [
    'https://commons.wikimedia.org/wiki/File:Kouroshcineplex_4.jpg',
    'https://commons.wikimedia.org/wiki/File:Kouroshcineplex_5.jpg',
    'https://www.mehrnews.com/photo/4059512/%D8%A7%DA%A9%D8%B1%D8%A7%D9%86-%D8%B9%D9%85%D9%88%D9%85%DB%8C-%D9%81%DB%8C%D9%84%D9%85-%DB%B2%DB%B1-%D8%B1%D9%88%D8%B2-%D8%A8%D8%B9%D8%AF'
  ],
  observed: 'Upper-floor cinema foyer in Kourosh Mall: a wall of deep orange square panels in dark reveals with a top band of yellow backlit panels, black track spotlights above, red-headed Persian film posters and LED promo screens hung at eye level, a dark ticket counter behind a frameless glass balustrade with slim steel rail, tall brushed stainless steel cylindrical columns, white fascias with a black horizontal stripe, and the white faceted atrium soffit opposite.',
  estimated: 'Camera stands on the opposite upper gallery across the multi-storey atrium. The ticket counter screens, queue belts, lower concourse shopfronts, exact panel counts and poster artwork are compressed or reconstructed from the two 2010s Commons views; the temporary blue shampoo wrap on the left balustrade is represented only by its curved band and lettering.',
  camera: [-2.4, 1.65, 4.05],
  target: [0.4, 1.72, -3.3]
};

export function draw(b, sign) {
  const plaster = 'plaster:#ece7dc', white = 'plaster:#f2efe8';
  const dark = 'metal:#262422', steel = 'metal:#b8bcc0', chrome = 'metal:#d7dcdf';
  const glass = 'glass:#a8cfd3', stoneFloor = 'stone:#d7cdb9';

  // ---- Ticket-gallery floor, fascia and tile joints ----
  b.box(stoneFloor, 0, -0.30, -1.55, 13.2, 0.30, 4.10);
  b.box('stone:#c3b7a2', 0, 0, 0.24, 13.2, 0.003, 0.34);
  for (let x = -6; x <= 6.01; x += 0.8)
    b.box('stone:#b8ad98', x, 0, -1.55, 0.014, 0.003, 3.95);
  for (let z = -3.15; z <= 0.3; z += 0.8)
    b.box('stone:#b8ad98', 0, 0, z, 13.1, 0.003, 0.014);
  // White front fascia with the signature black stripe, facing the void.
  b.box(white, 0, -0.36, 0.52, 13.3, 0.38, 0.10);
  b.box('metal:#33312f', 0, -0.13, 0.575, 13.3, 0.075, 0.02);

  // ---- Orange panel wall ----
  b.box(dark, 0, 0, -3.58, 13.1, 4.78, 0.22);
  const oranges = ['plaster:#e0561b', 'plaster:#e45d1e', 'plaster:#db5019'];
  for (let r = 0; r < 4; r++) {
    const yc = 0.45 + r * 0.94, yb = yc - 0.42;
    for (let i = 0; i < 12; i++) {
      const x = -5.72 + i * 1.04;
      const lit = r === 3 && i >= 1 && i <= 7;
      b.box(lit ? 'glow:#f2b61c' : oranges[(i + r) % 3], x, yb, -3.40, 0.89, 0.84, 0.15);
      if (lit) b.box('plaster:#e2581c', x, yb + 0.84, -3.37, 0.89, 0.05, 0.20);
    }
  }
  // Top bulkhead and track with eight warm spot cans.
  b.box(white, 0, 3.86, -3.42, 13.2, 0.80, 0.32);
  b.box('metal:#141312', 0, 3.73, -3.07, 12.2, 0.07, 0.07);
  for (let i = 0; i < 8; i++) {
    const x = -4.55 + i * 1.3;
    b.disc('metal:#1b1a19', x, -3.02, 3.70, 0.055, 0.055, 0.15, 10);
    b.disc('glow:#ffd88a', x, -3.02, 3.688, 0.036, 0.036, 0.02, 10);
  }
  // Main ceiling over the gallery and recessed downlights.
  b.box(white, 0, 4.65, -1.55, 13.2, 0.28, 4.20);
  for (let i = 0; i < 6; i++) {
    const x = -5 + i * 2, z = -1.55;
    b.disc('glow:#fff1cf', x, z, 4.635, 0.09, 0.09, 0.02, 12);
    b.disc('metal:#9a9892', x, z, 4.645, 0.12, 0.12, 0.02, 12);
  }

  // ---- Persian film poster boards (left of the screens) ----
  function poster(x, bg) {
    b.box('metal:#202020', x, 0.50, -3.28, 0.84, 1.92, 0.05);
    b.box(bg, x, 0.54, -3.25, 0.76, 1.84, 0.03);
  }
  // Poster 1: pale portrait poster with red calligraphic title.
  poster(-4.72, '#d8d5cc');
  b.box('#8f9ea0', -4.92, 0.62, -3.23, 0.28, 0.55, 0.015);
  b.box('#6e7d85', -4.55, 0.62, -3.23, 0.27, 0.55, 0.015);
  for (const dx of [-0.14, 0.0, 0.14]) {
    b.ball('#b8a895', -4.72 + dx, 1.28, -3.21, 0.085, 0.10, 0.02, 8);
    b.ball('#2d3137', -4.72 + dx, 1.34, -3.20, 0.09, 0.05, 0.015, 8);
  }
  sign(-4.72, 2.16, -3.225, 0.66, 0.28, 'لاتوری', '', 'transparent', '#5a1915', 0);

  // Poster 2: dark close-up eye poster with red header and yellow title.
  poster(-3.74, '#1c1719');
  b.box('#b33a32', -3.74, 2.00, -3.23, 0.76, 0.36, 0.012);
  b.box('#d3c8b6', -3.68, 0.66, -3.228, 0.50, 1.22, 0.014);
  b.ball('#d9d1c2', -3.62, 1.48, -3.205, 0.125, 0.062, 0.02, 10);
  b.ball('#2c8098', -3.60, 1.48, -3.195, 0.050, 0.050, 0.012, 10);
  b.ball('#13161b', -3.598, 1.48, -3.188, 0.020, 0.020, 0.008, 8);
  b.box('#5d2420', -3.87, 0.66, -3.222, 0.14, 0.72, 0.012);
  b.box('#efefec', -3.74, 1.94, -3.222, 0.22, 0.09, 0.012);
  sign(-3.62, 0.93, -3.195, 0.48, 0.21, 'گاوخونی', '', 'transparent', '#e8c53a', 0);

  // Poster 3: woven carpet pattern and veiled figure with red header.
  poster(-2.76, '#c7b6a1');
  b.box('#b23831', -2.76, 2.00, -3.23, 0.76, 0.36, 0.012);
  for (let r = 0; r < 6; r++) for (let c = 0; c < 3; c++)
    b.box((r + c) % 2 ? '#7e1f24' : '#e4d6be', -3.02 + c * 0.11, 0.66 + r * 0.20, -3.225, 0.08, 0.13, 0.01);
  b.box('#17171c', -2.66, 0.60, -3.225, 0.34, 1.12, 0.014);
  b.ball('#c6a58d', -2.66, 1.62, -3.205, 0.095, 0.12, 0.02, 9);
  b.box('#17171c', -2.72, 1.68, -3.205, 0.16, 0.22, 0.02);
  sign(-2.76, 2.18, -3.222, 0.56, 0.12, 'هنر و تجربه', '', 'transparent', '#fff4e8', 0);

  // Poster 4: profile portrait on cream with warm golden lower feature.
  poster(-1.78, '#ddd2bf');
  b.box('#b43731', -1.78, 2.00, -3.23, 0.76, 0.36, 0.012);
  b.box('#c9a13e', -1.68, 0.72, -3.224, 0.33, 0.50, 0.014);
  b.box('#222128', -1.90, 0.98, -3.222, 0.26, 0.78, 0.014);
  b.ball('#c9ab92', -1.79, 1.61, -3.204, 0.10, 0.135, 0.022, 9);
  b.ball('#222128', -1.85, 1.69, -3.202, 0.11, 0.15, 0.024, 9);

  // ---- LED promo screens over the ticket counter ----
  // Large central HAMILTON video wall.
  b.box('metal:#17181c', 0.72, 0.80, -3.29, 2.46, 1.78, 0.08);
  b.box('#131a28', 0.72, 0.88, -3.235, 2.30, 1.62, 0.03);
  b.box('#3a4c68', -0.10, 0.95, -3.21, 0.62, 1.48, 0.012);
  b.box('#b0443c', -0.12, 1.56, -3.20, 0.13, 0.34, 0.012);
  b.ball('#89857a', 0.30, 1.70, -3.205, 0.39, 0.39, 0.03, 18);
  b.ball('#242933', 0.30, 1.70, -3.19, 0.33, 0.33, 0.02, 18);
  b.box('#a8a294', 0.30, 1.70, -3.175, 0.025, 0.24, 0.012);
  b.box('#a8a294', 0.38, 1.66, -3.175, 0.18, 0.025, 0.012);
  b.box('#b2413a', 0.93, 1.62, -3.20, 0.10, 0.10, 0.012);
  sign(1.63, 1.72, -3.195, 1.12, 0.26, '', 'HAMILTON', 'transparent', '#f2efe6', 0);
  b.box('glow:#7d8aa0', 0.72, 0.88, -3.24, 2.30, 0.025, 0.02);

  // Smaller bright screen to the right.
  b.box('metal:#17181c', 2.78, 0.98, -3.29, 1.36, 1.30, 0.08);
  b.box('glow:#cfdce9', 2.78, 1.05, -3.235, 1.22, 1.16, 0.03);
  b.box('#2e5d86', 2.45, 1.10, -3.205, 0.34, 0.55, 0.012);
  b.box('#c94a38', 2.98, 1.10, -3.205, 0.30, 0.38, 0.012);
  b.ball('#f2f0e4', 2.92, 1.78, -3.21, 0.18, 0.18, 0.025, 14);
  b.ball('#20242c', 2.92, 1.78, -3.195, 0.12, 0.12, 0.015, 12);
  // Narrow vertical poster light box further right.
  b.box('metal:#1d1c1c', 3.92, 0.68, -3.28, 0.66, 1.72, 0.06);
  b.box('#e7dfcf', 3.92, 0.74, -3.24, 0.56, 1.60, 0.03);
  b.box('#3a6f88', 3.82, 0.85, -3.22, 0.26, 0.55, 0.012);
  b.box('#d5a531', 4.04, 1.25, -3.22, 0.22, 0.48, 0.012);

  // ---- Ticket counter, monitors, glass guards and queue belts ----
  b.box('metal:#101820', 1.80, 0.0, -2.55, 3.30, 1.04, 0.62);
  b.box('metal:#2b3848', 1.80, 0.12, -2.235, 3.32, 0.08, 0.04);
  for (let i = 0; i < 4; i++)
    b.box('#20334d', 0.42 + i * 0.84, 0.22, -2.228, 0.74, 0.72, 0.03);
  b.box('stone:#16181b', 1.80, 1.04, -2.55, 3.42, 0.055, 0.72);
  b.box('stone:#3a3c3e', 1.80, 1.00, -2.55, 3.36, 0.04, 0.66);
  for (let i = 0; i < 3; i++) {
    const x = 0.72 + i * 1.06;
    b.box('metal:#25272a', x, 1.10, -2.55, 0.42, 0.30, 0.04);
    b.box('glow:#9fc2d2', x, 1.14, -2.525, 0.34, 0.21, 0.015);
    b.box('metal:#34373b', x + 0.30, 1.10, -2.42, 0.14, 0.16, 0.08);
  }
  // Glass sneeze screens along the public edge.
  for (let i = 0; i < 3; i++) {
    const x = 0.68 + i * 1.12;
    b.box(glass, x, 1.095, -2.22, 0.96, 0.56, 0.018);
    b.box(chrome, x, 1.095, -2.22, 0.98, 0.025, 0.03);
    b.box(chrome, x - 0.48, 1.095, -2.22, 0.03, 0.56, 0.03);
  }
  // Retractable belt stanchions in the queue.
  const posts = [0.35, 1.25, 2.15, 3.05];
  for (const x of posts) {
    b.disc(steel, x, -1.55, 0.0, 0.16, 0.16, 0.035, 14);
    b.disc(chrome, x, -1.55, 0.035, 0.032, 0.032, 0.94, 8);
    b.ball(chrome, x, 0.99, -1.55, 0.045, 0.045, 0.045, 8);
  }
  for (let i = 0; i < posts.length - 1; i++)
    b.box('fabric:#1a2534', (posts[i] + posts[i + 1]) / 2, 0.90, -1.55, 0.88, 0.055, 0.018);
  // Small freestanding film programme stand near the left.
  b.box('metal:#202124', -5.35, 1.28, -2.30, 0.58, 0.80, 0.05);
  b.box('#e6dfd0', -5.35, 1.33, -2.27, 0.50, 0.70, 0.02);
  b.box('#b73c34', -5.35, 1.84, -2.255, 0.50, 0.14, 0.012);
  b.box('metal:#202124', -5.35, 0.0, -2.30, 0.06, 1.28, 0.06);

  // ---- Frameless glass balustrade of the cinema gallery ----
  b.box('metal:#34373c', 0, 0.0, 0.42, 13.2, 0.12, 0.12);
  for (let i = 0; i < 8; i++) {
    const x = -5.775 + i * 1.65;
    b.box(glass, x, 0.12, 0.42, 1.62, 1.00, 0.022);
    b.box(chrome, x, 1.105, 0.42, 0.09, 0.07, 0.05);
  }
  b.rod(steel, [-6.55, 1.145, 0.42], [6.55, 1.145, 0.42], 0.030, 0.030, 10);
  b.rod(chrome, [-6.55, 1.185, 0.42], [6.55, 1.185, 0.42], 0.010, 0.010, 6);

  // Curved blue shampoo wrap on the left section of the balustrade.
  const bx = [-4.85, -4.25, -3.65, -3.05], bz = [0.67, 0.60, 0.585, 0.60];
  const blues = ['#16518f', '#1d63a8', '#2a7bc2'];
  for (let i = 0; i < 3; i++) {
    const A = [bx[i], 0.16, bz[i]], B = [bx[i + 1], 0.16, bz[i + 1]];
    const C = [bx[i + 1], 0.99, bz[i + 1]], D = [bx[i], 0.99, bz[i]];
    b.quad(blues[i], A, B, C, D);
    b.quad('#e9f3fa', [bx[i], 0.16, bz[i] + 0.006], [bx[i + 1], 0.16, bz[i + 1] + 0.006],
      [bx[i + 1], 0.22, bz[i + 1] + 0.006], [bx[i], 0.22, bz[i] + 0.006]);
  }
  sign(-3.80, 0.68, 0.625, 1.15, 0.27, '', 'Active', 'transparent', '#f4f8fb', 0);

  // ---- Brushed stainless cylindrical columns at the atrium edge ----
  function column(x, z) {
    b.disc('metal:#b9bdc0', x, z, 0.0, 0.37, 0.37, 4.65, 22);
    b.disc('metal:#2b2d2f', x, z, 0.0, 0.395, 0.395, 0.07, 22);
    for (const y of [0.70, 1.75, 2.80, 3.85]) {
      b.disc('metal:#858b90', x, z, y, 0.374, 0.374, 0.018, 22);
      b.disc(chrome, x, z, y + 0.020, 0.373, 0.373, 0.012, 22);
    }
    b.disc('metal:#8d9398', x, z, 4.58, 0.40, 0.40, 0.07, 22);
    b.box('glow:#dfe4e6', x - 0.20, 0.10, z + 0.345, 0.045, 4.30, 0.02);
  }
  column(-5.30, 0.16);
  column(5.30, 0.16);

  // ---- Opposite gallery (viewer side) and its glass rail ----
  b.box(stoneFloor, 0, -0.30, 4.35, 13.4, 0.30, 2.60);
  b.box('stone:#c3b7a2', 0, 0, 3.12, 13.4, 0.003, 0.30);
  for (let x = -6; x <= 6.01; x += 0.8)
    b.box('stone:#b8ad98', x, 0, 4.35, 0.014, 0.003, 2.45);
  b.box(white, 0, -0.36, 3.05, 13.5, 0.38, 0.10);
  b.box('metal:#33312f', 0, -0.13, 2.99, 13.5, 0.075, 0.02);
  b.box('metal:#34373c', 0, 0.0, 3.05, 13.3, 0.12, 0.12);
  for (let i = 0; i < 6; i++) {
    const x = -5.5 + i * 2.2;
    b.box(glass, x, 0.12, 3.05, 2.16, 0.98, 0.022);
    b.box(chrome, x, 1.085, 3.05, 0.09, 0.07, 0.05);
  }
  b.rod(steel, [-6.6, 1.125, 3.05], [6.6, 1.125, 3.05], 0.030, 0.030, 10);
  b.rod(chrome, [-6.6, 1.165, 3.05], [6.6, 1.165, 3.05], 0.010, 0.010, 6);

  // ---- Atrium void, lower concourse and shopfronts ----
  b.box('stone:#c9bea9', 0, -4.66, 0.2, 14.2, 0.25, 10.4);
  for (let x = -5.6; x <= 5.61; x += 1.4)
    b.box('stone:#aa9f8b', x, -4.408, 0.2, 0.025, 0.004, 10.0);
  for (let z = -3.2; z <= 4.2; z += 1.4)
    b.box('stone:#aa9f8b', 0, -4.408, z, 13.6, 0.004, 0.025);
  // Ground-floor wall under the cinema gallery with warm shopfront windows.
  b.box('metal:#25262a', 0, -4.42, -3.55, 13.2, 4.12, 0.20);
  for (let i = 0; i < 6; i++) {
    const x = -5.3 + i * 2.1;
    b.box('metal:#17181b', x, -4.30, -3.40, 1.82, 2.85, 0.10);
    b.box(i % 2 ? 'glow:#f0cf92' : 'glow:#e9b06b', x, -4.02, -3.33, 1.54, 1.85, 0.03);
    b.box('#5c4632', x, -4.02, -3.30, 0.10, 1.85, 0.02);
    b.box('glow:#fff1d4', x, -1.98, -3.24, 1.10, 0.16, 0.03);
  }
  // Lower-level gallery edge and two kiosks seen through the void.
  b.box(white, 0, -0.42, -0.20, 13.2, 0.12, 1.9);
  b.box('glow:#ffdca0', -2.6, -4.40, -0.5, 1.5, 0.03, 0.7);
  b.box('glow:#bcd6e4', 2.7, -4.40, -0.4, 1.2, 0.03, 0.6);
  b.box('metal:#2e3135', 4.2, -4.40, 0.9, 1.1, 1.15, 0.7);
  b.box('glow:#e8f0ef', 4.2, -3.27, 0.9, 1.04, 0.10, 0.62);
  b.box('metal:#34373b', -4.0, -4.40, 1.1, 1.4, 1.05, 0.65);
  b.box('glow:#f6d38b', -4.0, -3.37, 1.1, 1.32, 0.08, 0.58);
  b.box('fabric:#7d2626', -4.0, -4.38, 1.1, 1.7, 0.05, 0.95);

  // ---- High white faceted atrium roof with dark glazed coffer ----
  b.box(white, 0, 7.45, 2.55, 13.4, 0.30, 4.9);
  const cl = [[-1.5, 0.8, 1.0], [1.2, 0.8, 1.0], [1.2, 0.8, 4.2], [-1.5, 0.8, 4.2]];
  const cr = [[1.2, 0.8, 1.0], [4.5, 0.8, 1.0], [4.5, 0.8, 4.2], [1.2, 0.8, 4.2]];
  for (const [x0, x1] of [[-1.8, -0.9], [-0.9, 0], [0, 0.9], [0.9, 1.8]])
    b.quad('metal:#3a3f45', [x0, 7.38, 1.1], [x1, 7.38, 1.1], [x1 + 0.5, 7.38, 4.2], [x0 + 0.5, 7.38, 4.2]);
  for (const [x0, x1] of [[1.8, 2.8], [2.8, 3.8], [3.8, 4.9]])
    b.quad('metal:#454b52', [x0, 7.38, 1.0], [x1, 7.38, 1.0], [x1 + 0.4, 7.38, 4.1], [x0 + 0.4, 7.38, 4.1]);
  // White sloping blades framing the dark roof slot.
  b.quad(white, [-1.8, 7.40, 1.1], [-1.8, 7.40, 2.4], [0.2, 7.40, 2.6], [0.2, 7.40, 1.1]);
  b.quad(white, [-1.8, 7.40, 2.4], [-1.8, 7.40, 4.2], [0.2, 7.40, 4.0], [0.2, 7.40, 2.6]);
  b.quad('metal:#5a6068', [0.5, 7.40, 1.6], [4.2, 7.40, 1.6], [4.2, 7.40, 1.78], [0.5, 7.40, 1.78]);
  b.quad('metal:#343a42', [0.5, 7.40, 3.2], [4.6, 7.40, 3.2], [4.6, 7.40, 3.75], [0.5, 7.40, 3.75]);
  // A slim diagonal white fin crossing the roof opening.
  b.quad(white, [1.2, 6.95, 1.4], [2.0, 6.95, 1.4], [4.8, 7.38, 4.4], [4.0, 7.38, 4.4]);
  b.quad('glow:#f5f1e7', [-4.8, 7.42, 1.8], [-4.0, 7.42, 1.8], [-4.0, 7.42, 3.6], [-4.8, 7.42, 3.6]);
  b.quad('glow:#f5f1e7', [4.9, 7.42, 2.0], [5.6, 7.42, 2.0], [5.6, 7.42, 3.4], [4.9, 7.42, 3.4]);
}
