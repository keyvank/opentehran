// Persian Gulf Teahouse, Enghelab/Ferdowsi. Viewed Balad poi photos:
// 1jBve4xrEhBRuF: poi_photo-2149665 (dining room), poi_photo-2149664 (tiled frontage & door 658).
// 25spgKZomzxSDk: poi_photo-3506291 (dining room), poi_photo-3506290 (takht lounge), same venue/landline.
export const venue = {
  name: 'Persian Gulf Teahouse', fa: 'سفره خانه سنتی خلیج فارس',
  photos: [
    'https://balad.ir/p/1jBve4xrEhBRuF/gallery', // poi_photo-2149665, 2149664
    'https://balad.ir/p/25spgKZomzxSDk/gallery', // poi_photo-3506291, 3506290
  ],
  observed: 'Balad exact-name listing سفره خانه سنتی خلیج فارس (1jBve4xrEhBRuF, 35.701304/51.42235) is 5 m from the roster pin; the second listing (25spgKZomzxSDk, 35.701512/51.422306) shares landline 02128426480, marble floor, red lanterns and Persepolis-style mural, and its gallery also shows the takht room. Frontage: cobalt tile sign board and splayed tiled wings with Persian menu, phone 09381931004, qalyan and dizi illustrations, red lantern sconces, dark fascia with amber neon سفره خانه سنتی / خلیج فارس, black canopy with downlights and globe, two stone steps with red patterned carpet, door no. 658 and cream-tiled stair visible inside. Interior: cream breccia-marble floor, grey textured plaster, white square columns with red caged lanterns and hanging red vases, dark-wood dining chairs with cream pads, rectangular and pedestal round tables, glass tops, red-rug wooden benches, starry ziggurat mural with gold plaque, black Nastaliq calligraphy relief with carved stone petals and dried reeds, dark wooden lattice takht platforms with red rugs/cushions, bell pendants, framed miniatures, speakers, AC and peace-lily pots.',
  estimated: 'Pin/address discrepancy: listing 1 gives Golparvar 21, listing 2 Enghelab between Azarnoush and Amir Soleimani; storefront photo shows no. 658. Interior plan is compressed from separate photos into one 6 x 9.4 m hall; the doorway stair is placed along the right front wall to keep the entry clear, and hidden roof, rear service rooms, kitchen and upper floor are inferred. Menu lines on tiles are partly legible; calligraphy words are not legible and are represented by abstract original strokes. Proportions/colors scaled from door, chairs and tiles.',
  width: 6.0, depth: 9.5, entry: 0.15,
  eye: [-1.05, 3.45, 0.095], aim: [0.32, 0.0],
  solids: [
    [-1.74, -0.06, 1.28, 0.16], [1.89, -0.06, 1.11, 0.16],
    [-3.0, -4.75, 0.09, 4.75], [3.0, -4.75, 0.09, 4.75], [0, -9.42, 3.05, 0.1],
    [1.68, -0.8, 0.85, 0.42], [1.05, -3.35, 0.19, 0.19], [1.05, -5.95, 0.19, 0.19],
    [-1.58, -1.85, 0.98, 0.8], [-1.55, -3.5, 1.05, 0.95], [-1.5, -5.0, 0.98, 0.8],
    [-2.66, -3.55, 0.33, 1.8], [1.85, -2.45, 0.98, 0.82], [1.85, -4.5, 0.9, 0.9],
    [-2.35, -6.35, 0.55, 0.6], [-1.62, -7.92, 0.8, 0.52], [0.72, -8.9, 1.2, 0.36],
    [2.15, -7.5, 0.78, 0.5], [-2.55, -8.6, 0.24, 0.24], [1.55, -3.65, 0.24, 0.24],
    [1.17, -5.3, 0.22, 0.22], [-2.55, -0.72, 0.26, 0.26],
  ],
};

export function draw(b, sign) {
  const { sin, cos, atan2, hypot, PI } = Math;
  const box = b.box.bind(b), q = b.quad.bind(b), rod = b.rod.bind(b), floor = b.floor.bind(b);
  const lathe = b.lathe.bind(b), ball = b.ball.bind(b);
  const disc = (k, x, z, y, r, h = 0.02, n = 12) => b.disc(k, x, z, y, r, r, h, n);
  const tile = 'tile:#1b4fa8', tileL = 'tile:#3192d6', tileP = 'tile:#bfe6f0',
    dark = 'wood:#45291c', wood = 'wood:#5c3b25', cream = 'plaster:#ece7dd',
    grey = 'plaster:#8d8782', gold = 'metal:#b08b4c', black = 'metal:#222123',
    glow = 'glow:#ffe1a0', red = '#8e1f2a';

  // ---------- shell, marble floor, sidewalks and threshold ----------
  box('concrete:#68635c', 0, -0.12, -4.75, 6.0, 0.12, 9.5);
  floor('tile:#e6dcc7', 0, -4.75, 6.0, 9.5, 0.002);
  // cream breccia tiles: deterministic ochre veins and darker border insets
  for (let i = 0; i < 34; i++) {
    const x = -2.65 + (i * 1.73 % 5.2), z = -0.75 - (i * 2.39 % 8.1);
    const k = i % 3 ? '#cdb387' : '#b59565';
    q(k, [x - 0.16, 0.004, z], [x + 0.03, 0.004, z + 0.035],
      [x + 0.2, 0.004, z + 0.02], [x + 0.02, 0.004, z - 0.02]);
  }
  for (let i = 0; i < 9; i++) box('tile:#d8cdb7', -2.4 + i * 0.6, 0.003, -0.72, 0.025, 0.004, 0.7);
  box('plaster:#8c8783', -2.95, 0, -4.75, 0.1, 3.15, 9.5);
  box('plaster:#8c8783', 2.95, 0, -4.75, 0.1, 3.15, 9.5);
  box('plaster:#8f8985', 0, 0, -9.42, 6.0, 3.15, 0.16);
  box('plaster:#eeeae2', 0, 3.14, -4.75, 6.0, 0.16, 9.5);
  box('concrete:#4a4540', 0, 3.3, -4.75, 6.0, 0.14, 9.44);
  for (const z of [-1.9, -4.5, -7.0]) box('plaster:#e8e3da', 0, 3.0, z, 6.0, 0.15, 0.26);
  for (const s of [-1, 1]) {
    box('plaster:#e5e0d7', s * 2.86, 2.98, -4.75, 0.14, 0.17, 9.5);
    box('plaster:#7e7873', s * 2.89, 0, -4.75, 0.04, 0.12, 9.5);
  }
  // speckled grey plaster variation panels
  for (let i = 0; i < 6; i++) box(i % 2 ? '#948e89' : '#867f7a', -2.4 + i * 0.95, 0.3, -9.305,
    0.85, 2.55, 0.02);
  // sidewalk + two stone steps, red runners with pale geometric border
  box('concrete:#7c7973', 0, -0.08, 1.35, 6.0, 0.08, 2.7);
  for (let i = 0; i < 8; i++) box('concrete:#716e69', 0, 0.001, 0.35 + i * 0.3, 5.96, 0.006, 0.012);
  box('stone:#b6aa94', 0.15, 0, 0.6, 1.78, 0.08, 0.42);
  box('stone:#c3b7a1', 0.15, 0, 0.02, 1.62, 0.16, 0.9);
  box('#a3202c', 0.15, 0.162, -0.06, 0.92, 0.012, 0.82);
  box('#99202a', 0.15, 0.082, 0.61, 0.82, 0.012, 0.38);
  box('#8c1d27', 0.15, 0.006, 1.18, 1.15, 0.012, 0.95);
  for (const s of [-1, 1]) for (let i = 0; i < 5; i++) {
    box('#e2c9b5', 0.15 + s * 0.42, 0.176, -0.36 + i * 0.16, 0.035, 0.006, 0.09);
    box('#d7b8a4', 0.15 + s * 0.29, 0.176, -0.36 + i * 0.16, 0.06, 0.006, 0.035);
  }
  // door recess, frame, open wooden leaf marked by hinges and handle
  box('metal:#2c2622', -0.5, 0.16, -0.34, 0.08, 2.3, 0.1);
  box('metal:#2c2622', 0.8, 0.16, -0.34, 0.08, 2.3, 0.1);
  box('metal:#2c2622', 0.15, 2.4, -0.34, 1.38, 0.1, 0.1);
  box('wood:#75654b', 0.72, 0.16, -0.55, 0.05, 2.16, 1.02);
  for (const y of [0.55, 1.34, 2.02]) box('metal:#2a2724', 0.745, y, -0.42, 0.05, 0.09, 0.05);
  rod('metal:#b2a996', [0.69, 1.08, -0.72], [0.69, 1.08, -0.58], 0.015);

  // ---------- frontage: tiled board and splayed wings ----------
  box('plaster:#7e7973', -2.58, 0, -0.1, 0.86, 3.18, 0.22);
  box('plaster:#807b75', 2.58, 0, -0.1, 0.86, 3.18, 0.22);
  box('stone:#2b2524', 0, 3.16, -0.06, 6.0, 1.92, 0.24);
  box('stone:#3b322e', 0, 4.95, 0.02, 6.0, 0.2, 0.38);
  for (const x of [-1.5, 0, 1.5]) box('stone:#221d1c', x, 3.16, 0.06, 0.035, 1.79, 0.02);
  box('metal:#24211f', 0, 3.09, 0.16, 4.55, 0.1, 0.88);
  for (const x of [-1.7, -1.02, -0.34, 0.34, 1.02, 1.7])
    box('glow:#fff1c8', x, 3.085, 0.4, 0.11, 0.012, 0.11);
  // horizontal cobalt tile sign board with floral borders
  box(tile, 0, 2.42, 0.09, 3.96, 0.66, 0.12);
  for (const [x, y, w, h] of [[0, 2.44, 3.96, 0.05], [0, 3.03, 3.96, 0.05],
    [-1.955, 2.75, 0.05, 0.66], [1.955, 2.75, 0.05, 0.66],
    [0, 2.505, 3.7, 0.025], [0, 2.975, 3.7, 0.025]])
    box(tileL, x, y - h / 2, 0.155, w, h, 0.015);
  for (let i = 0; i < 18; i++) {
    const x = -1.8 + i * 0.212;
    box(i % 2 ? tileP : '#e8a15e', x, 2.69 - (i % 2 ? 0.0 : 0.0), 0.158, 0.04, 0.04, 0.012);
  }
  for (const y of [2.455, 3.045]) for (let i = 0; i < 19; i++)
    box(i % 2 ? tileP : '#f0b06b', -1.8 + i * 0.2, y - 0.018, 0.156, 0.035, 0.035, 0.012);
  // splayed tile wing helper
  const wing = (x1, z1, x2, z2, y0, y1) => {
    const dx = x2 - x1, dz = z2 - z1, L = hypot(dx, dz), nx = -dz / L, nz = dx / L;
    const o = 0.05, P = (u, y, w = o) => [x1 + dx * u + nx * w, y, z1 + dz * u + nz * w];
    const face = (k, u0, u1, v0, v1) => q(k, P(u0, v0), P(u1, v0), P(u1, v1), P(u0, v1));
    q(tile, P(0, y0), P(1, y0), P(1, y1), P(0, y1));
    q(tile, P(1, y0, -o), P(0, y0, -o), P(0, y1, -o), P(1, y1, -o));
    q(tile, P(0, y1), P(1, y1), P(1, y1, -o), P(0, y1, -o));
    q(tile, P(0, y0, -o), P(0, y0), P(0, y1), P(0, y1, -o));
    q(tile, P(1, y0), P(1, y0, -o), P(1, y1, -o), P(1, y1));
    face(tileL, 0, 1, y1 - 0.11, y1 - 0.035); face(tileL, 0, 1, y0 + 0.035, y0 + 0.09);
    face(tileL, 0.0, 0.075, y0, y1); face(tileL, 0.925, 1, y0, y1);
    face(tileP, 0.085, 0.095, y0 + 0.1, y1 - 0.12); face(tileP, 0.905, 0.915, y0 + 0.1, y1 - 0.12);
    // white/pale floral corner scrolls
    for (let i = 0; i < 7; i++) {
      const u = 0.06 + i * 0.035, y = y0 + 0.14 + i * 0.05;
      face(tileP, u, u + 0.022, y, y + 0.022);
      face(tileP, 1 - u - 0.022, 1 - u, y0 + y1 - y - 0.022, y0 + y1 - y);
    }
    return { P, nx, nz, yaw: atan2(nx, nz), cx: (x1 + x2) / 2, cz: (z1 + z2) / 2 };
  };
  const wl = wing(-1.92, 0.04, -0.5, -0.32, 0.16, 2.42);
  const wr = wing(0.82, -0.32, 1.94, 0.04, 0.16, 2.42);
  // qalyan illustrations on the wing faces (red bottle, brass stem/tray and hose)
  for (const [w, u, s] of [[wl, 0.23, 1], [wr, 0.79, 0.82]]) {
    const p = (u0, y, off = 0.09) => { const a = w.P(u0, y, 0.05 + off); return a; };
    const [qx, qy, qz] = p(u, 0.55);
    ball('#9e1d2b', qx, qy, qz, 0.12 * s, 0.14 * s, 0.035, 8);
    rod(gold, p(u, 0.67), p(u, 1.12), 0.024 * s, 0.014 * s, 6);
    disc(gold, qx, qz, 0.79, 0.11 * s, 0.012, 10);
    ball('#8c1a26', qx, 1.14, qz, 0.085 * s, 0.07 * s, 0.03, 8);
    rod('#8e1c29', p(u, 0.98), p(u + 0.17, 0.8), 0.018 * s, 0.014 * s, 5);
    rod('#8e1c29', p(u + 0.17, 0.8), p(u + 0.22, 0.57), 0.014 * s, 0.01 * s, 5);
  }
  // painted red dizi bowl on the left wing
  { const p = wl.P(0.68, 0.78, 0.075);
    ball('#87202a', p[0], p[1], p[2], 0.2, 0.13, 0.03, 10);
    ball('#d9c7a4', p[0], p[1] + 0.03, p[2] + 0.01, 0.16, 0.10, 0.025, 8); }
  // red lantern sconces on both wings
  for (const [w, u, y] of [[wl, 0.3, 2.16], [wr, 0.7, 2.12]]) {
    const p = w.P(u, y, 0.19);
    box('glow:#ff5f7d', p[0], y - 0.15, p[2], 0.18, 0.3, 0.14);
    lathe('metal:#3f2f22', p[0], p[2], y + 0.15, [[0.16, 0], [0.11, 0.06], [0.03, 0.13]], 8);
    box('metal:#3f2f22', p[0], y - 0.2, p[2], 0.13, 0.05, 0.11);
    rod(black, w.P(u, y + 0.1, 0.05), [p[0], y + 0.12, p[2]], 0.02);
  }
  // narrow flanking tile strips on piers
  for (const s of [-1, 1]) {
    box(tile, s * 2.19, 0.16, 0.03, 0.25, 2.26, 0.07);
    for (const [x, y, w, h] of [[s * 2.19, 0.21, 0.25, 0.05], [s * 2.19, 2.37, 0.25, 0.05],
      [s * 2.075, 1.29, 0.035, 2.26], [s * 2.305, 1.29, 0.035, 2.26]])
      box(tileL, x, y - h / 2, 0.07, w, h, 0.015);
    for (let i = 0; i < 10; i++)
      box(i % 2 ? tileP : '#e8a45e', s * 2.19, 0.33 + i * 0.2, 0.076, 0.08, 0.08, 0.012);
  }
  // left pier: utility box, warning plate, camera and cables; right pier: pipes/meter
  box('metal:#d5d1c2', -2.56, 2.05, 0.03, 0.32, 0.4, 0.1);
  box('#e8b83c', -2.56, 2.2, 0.085, 0.12, 0.12, 0.012);
  box('#332b20', -2.56, 2.245, 0.092, 0.03, 0.065, 0.01);
  box('metal:#dedbd0', -2.76, 2.52, 0.18, 0.15, 0.11, 0.22);
  disc(black, -2.76, 0.3, 2.56, 0.045, 0.03, 8);
  rod('metal:#77726b', [-2.5, 0.24, 0.05], [-2.5, 1.9, 0.05], 0.018);
  rod('metal:#7d7972', [2.34, 0.16, 0.06], [2.34, 4.7, 0.06], 0.035);
  rod('metal:#8a857e', [2.5, 0.16, 0.07], [2.5, 4.45, 0.07], 0.026);
  box('metal:#cbc7bb', 2.63, 3.36, 0.02, 0.22, 0.26, 0.11);
  box('metal:#5a5651', 2.34, 2.2, 0.08, 0.12, 0.05, 0.08);
  // neon and tile lettering (6 signs max)
  sign(0.55, 4.03, 0.09, 2.55, 1.18, 'سفره خانه سنتی', 'خلیج فارس', 'transparent', '#ffb13c');
  sign(-0.58, 2.75, 0.168, 2.28, 0.44, 'سبزی، بامیه، شام، دارای انواع خوراکی',
    'دیزی، قلیان، کوبیده، جوجه، پیک', 'transparent', '#f2fbff');
  sign(1.3, 2.75, 0.168, 1.05, 0.42, 'رستوران سنتی', 'خلیج فارس', 'transparent', '#f2fbff');
  sign(wl.cx + wl.nx * 0.06, 1.73, wl.cz + wl.nz * 0.06, 0.98, 0.5,
    'سفره خانه سنتی', 'خلیج فارس', 'transparent', '#f4fbff', wl.yaw);
  sign(wr.cx + wr.nx * 0.06, 1.73, wr.cz + wr.nz * 0.06, 0.82, 0.5,
    'سفره خانه سنتی', 'خلیج فارس', 'transparent', '#f4fbff', wr.yaw);
  sign(wl.cx + wl.nx * 0.06, 0.62, wl.cz + wl.nz * 0.06, 0.78, 0.17,
    '۰۹۳۸ ۱۹۳ ۱۰۰۴', '', 'transparent', '#eef8ff', wl.yaw);
  // hanging globe lamp in front of board
  rod(black, [1.12, 3.08, 0.44], [1.12, 2.68, 0.44], 0.01);
  ball(glow, 1.12, 2.62, 0.44, 0.1, 0.105, 0.1, 10);

  // ---------- entry staircase glimpsed right of doorway ----------
  for (let i = 0; i < 8; i++) {
    const x = 1.0 + i * 0.19;
    box('tile:#dbc9a5', x, 0, -0.8, 0.19, 0.32 + i * 0.155, 0.7);
  }
  q('tile:#d7c49f', [0.88, 0.16, -1.17], [2.46, 0.16, -1.17], [2.46, 2.42, -1.17], [0.88, 1.02, -1.17]);
  q('tile:#c9b691', [0.88, 1.02, -1.165], [2.46, 2.42, -1.165], [2.46, 2.46, -1.165], [0.88, 1.06, -1.165]);
  rod('metal:#6d5940', [0.88, 1.04, -1.15], [2.46, 2.44, -1.15], 0.028);
  box('glow:#ffdfa0', 1.95, 0.9, -1.14, 0.16, 0.26, 0.03);
  for (const x of [1.05, 1.55, 2.05, 2.45]) rod(wood, [x, 0.3, -0.42], [x, 1.45 + (x - 1) * 0.55, -0.42], 0.022);
  rod(wood, [1.0, 1.05, -0.42], [2.46, 1.95, -0.42], 0.03);

  // ---------- dining furniture ----------
  function chair(x, z, fx, fz) {
    box(cream, x, 0.43, z, 0.39, 0.07, 0.39);
    box(dark, x, 0.37, z, 0.44, 0.055, 0.44);
    for (const a of [-1, 1]) for (const c of [-1, 1])
      box(dark, x + a * 0.18, 0, z + c * 0.18, 0.05, 0.39, 0.05);
    const bx = x - fx * 0.19, bz = z - fz * 0.19;
    if (fx) {
      for (const c of [-1, 1]) box(dark, bx, 0.39, z + c * 0.18, 0.05, 0.6, 0.05);
      box(cream, bx, 0.57, z, 0.045, 0.34, 0.32);
      box(dark, bx, 0.9, z, 0.07, 0.085, 0.44);
    } else {
      for (const c of [-1, 1]) box(dark, x + c * 0.18, 0.39, bz, 0.05, 0.6, 0.05);
      box(cream, x, 0.57, bz, 0.32, 0.34, 0.045);
      box(dark, x, 0.9, bz, 0.44, 0.085, 0.07);
    }
  }
  function rectTable(x, z, w, d, glass) {
    box(dark, x, 0.7, z, w, 0.06, d);
    box(wood, x, 0.63, z, w - 0.1, 0.08, d - 0.1);
    box('#76502f', x, 0.655, z, w - 0.02, 0.022, d - 0.02);
    for (const a of [-1, 1]) for (const c of [-1, 1])
      box(dark, x + a * (w / 2 - 0.09), 0, z + c * (d / 2 - 0.09), 0.075, 0.63, 0.075);
    if (glass) box('glass:#b9d3d0', x, 0.765, z, w - 0.03, 0.012, d - 0.03);
    for (const a of [-1, 1]) for (const c of [-1, 1]) {
      const y = glass ? 0.784 : 0.764;
      box((a + c) % 2 ? '#d9c9ad' : '#b89a70', x + a * w * 0.23, y, z + c * d * 0.21, 0.29, 0.006, 0.21);
    }
  }
  function roundTable(x, z) {
    lathe(dark, x, z, 0, [[0.27, 0], [0.23, 0.05], [0.075, 0.13], [0.055, 0.52],
      [0.08, 0.66], [0.18, 0.72]], 12);
    disc(dark, x, z, 0.73, 0.46, 0.045, 20);
    disc(wood, x, z, 0.775, 0.455, 0.012, 20);
  }
  rectTable(-1.58, -1.85, 1.42, 0.82, false);
  chair(-1.93, -2.48, 0, 1); chair(-1.23, -2.48, 0, 1);
  chair(-1.93, -1.22, 0, -1); chair(-1.23, -1.22, 0, -1);
  roundTable(-1.55, -3.45);
  chair(-2.05, -3.4, 1, 0); chair(-1.55, -4.17, 0, 1); chair(-0.82, -3.65, -1, 0);
  rectTable(-1.5, -5.0, 1.42, 0.82, false);
  chair(-1.85, -5.63, 0, 1); chair(-1.15, -5.63, 0, 1);
  chair(-1.85, -4.37, 0, -1); chair(-1.15, -4.37, 0, -1);
  rectTable(1.85, -2.45, 1.35, 0.8, true);
  chair(1.5, -3.05, 0, 1); chair(2.18, -3.05, 0, 1);
  chair(1.5, -1.85, 0, -1); chair(2.18, -1.85, 0, -1);
  roundTable(1.85, -4.5);
  chair(2.55, -4.4, -1, 0); chair(1.72, -5.2, 0, 1); chair(1.15, -4.75, 1, 0);

  // red-rug low benches along left wall and under the mural
  function bench(x, z, len, dep, ax, back) {
    const w = ax ? len : dep, d = ax ? dep : len;
    box(dark, x, 0.24, z, w - 0.1, 0.16, d - 0.08);
    for (const a of [-1, 1]) for (const c of [-1, 1])
      box(wood, x + (ax ? a * (w / 2 - 0.1) : a * (w / 2 - 0.3)), 0, z + (ax ? c * (d / 2 - 0.3) : c * (d / 2 - 0.1)),
        0.1, 0.3, 0.1);
    box(wood, x, 0.36, z, w, 0.07, d);
    box(red, x, 0.42, z, w - 0.1, 0.12, d - 0.1);
    for (const s of [-1, 1]) {
      if (ax) { box('#b39254', x, 0.535, z + s * (d / 2 - 0.11), len - 0.14, 0.01, 0.035);
        box(cream, x + s * (len / 2 - 0.13), 0.5, z - (back ? d / 2 - 0.1 : 0), 0.2, 0.62, d - 0.16);
        for (let j = 0; j < 3; j++) box('#9c8560', x + s * (len / 2 - 0.13), 0.6 + j * 0.15, z + 0.02,
          0.21, 0.05, d - 0.14);
      } else { box('#b39254', x + s * (w / 2 - 0.11), 0.535, z, 0.035, 0.01, len - 0.14);
        box(red, x, 0.48, z, w - 0.14, 0.012, len - 0.14);
      }
    }
    for (let i = -1; i < 2; i++) box('#c6a05c', ax ? x + i * len * 0.25 : x, 0.537, ax ? z : z + i * len * 0.25,
      ax ? 0.12 : w - 0.2, 0.01, ax ? d - 0.2 : 0.12);
  }
  bench(-2.66, -3.55, 3.45, 0.58, false, false);
  bench(0.72, -8.94, 2.35, 0.62, true, true);
  // framed miniatures, speakers, AC and portrait
  for (const [z, y, s] of [[-1.7, 2.02, 1], [-2.25, 2.28, 0.75], [-4.1, 2.0, 1.15]]) {
    box('#33261d', -2.9, y, z, 0.07, 0.36 * s, 0.42 * s);
    box('#b8a27c', -2.855, y + 0.06 * s, z, 0.01, 0.24 * s, 0.3 * s);
    box('#6a4b31', -2.845, y + 0.12 * s, z, 0.01, 0.12 * s, 0.16 * s);
  }
  box('metal:#1e1e20', 0.5, 2.72, -5.55, 0.62, 0.3, 0.34);
  box('metal:#1e1e20', -1.0, 2.78, -2.15, 0.5, 0.26, 0.28);
  box('plaster:#e9e7df', 2.86, 2.46, -4.9, 0.16, 0.34, 0.86);
  box('#686868', 2.77, 2.58, -4.9, 0.02, 0.035, 0.62);
  box('#3979b0', 2.77, 2.49, -4.6, 0.012, 0.07, 0.07);
  box('wood:#7a4b2a', 2.89, 1.72, -1.15, 0.07, 0.54, 0.42);
  box('#b06038', 2.845, 1.81, -1.15, 0.015, 0.34, 0.26);
  box('#d8b58c', 2.83, 1.95, -1.15, 0.015, 0.13, 0.11);
  box('#2c3e57', 2.83, 1.82, -1.15, 0.015, 0.1, 0.19);

  // ---------- back wall: starry ziggurat mural, gold plaque, bench ----------
  box('#0a1228', 0.7, 1.5, -9.29, 2.5, 1.48, 0.05);
  box('#332c25', 0.7, 1.46, -9.25, 2.62, 0.08, 0.1);
  for (let i = 0; i < 24; i++) {
    const sx = -0.45 + (i * 0.617) % 2.3, sy = 1.62 + (i * 0.271) % 1.28;
    box(i % 4 ? '#dfe8ff' : '#8fb1ff', sx, sy, -9.235, 0.022, 0.022, 0.008);
  }
  const tiers = [[1.76, 1.53, 0.16, '#a97a4c'], [1.46, 1.69, 0.18, '#bb8a58'],
    [1.16, 1.87, 0.19, '#c49562'], [0.88, 2.06, 0.19, '#a97a4c'],
    [0.6, 2.25, 0.18, '#c09160'], [0.38, 2.43, 0.16, '#b98957']];
  for (const [w, y, h, k] of tiers) {
    box(k, 0.7, y, -9.225, w, h, 0.06);
    box('#8e6440', 0.7, y + h - 0.025, -9.19, w, 0.022, 0.012);
  }
  for (let i = 0; i < 4; i++) box('#b48455', 0.05 - i * 0.03, 1.53 + i * 0.12, -9.19, 0.32 - i * 0.055, 0.1, 0.05);
  box('#4a3220', 0.7, 1.75, -9.185, 0.17, 0.3, 0.02);
  box('#c9a052', 0.7, 1.39, -9.18, 0.52, 0.11, 0.035);
  box('#7a5c2a', 0.7, 1.42, -9.155, 0.4, 0.02, 0.01);

  // ---------- back-left calligraphy relief and dried reeds ----------
  box('#d8d1c3', -1.8, 1.02, -9.31, 2.05, 1.95, 0.04);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++)
    box('#bfb7a8', -2.62 + i * 0.55, 1.22 + j * 0.52, -9.285, 0.1, 0.16, 0.012);
  const petals = [[-2.72, 1.2, 0.2], [-2.62, 1.6, 0.24], [-2.73, 2.0, 0.19], [-2.6, 2.4, 0.23],
    [-2.44, 2.76, 0.2], [-1.02, 1.18, 0.2], [-0.9, 1.58, 0.24], [-1.04, 2.0, 0.2],
    [-0.9, 2.4, 0.22], [-1.06, 2.75, 0.18], [-2.36, 1.08, 0.17], [-1.34, 1.08, 0.17]];
  petals.forEach(([x, y, s], i) => ball(['#c7aa82', '#b99970', '#d4ba95'][i % 3], x, y, -9.25,
    s * 0.65, s, 0.045, 7));
  const ink = '#1d1a18';
  const strokes = [
    [[-1.98, 1.32], [-1.38, 1.55]], [[-1.9, 1.37], [-1.84, 2.55]],
    [[-2.08, 1.55], [-2.2, 1.92]], [[-2.2, 1.92], [-2.05, 2.28]],
    [[-1.6, 1.3], [-1.52, 2.72]], [[-1.88, 2.38], [-1.5, 2.58]],
    [[-1.42, 1.62], [-1.36, 2.45]], [[-1.7, 1.76], [-1.63, 1.42]],
    [[-2.32, 2.5], [-2.02, 2.38]], [[-2.16, 2.72], [-1.86, 2.64]],
  ];
  for (const [a, c] of strokes) rod(ink, [a[0], a[1], -9.21], [c[0], c[1], -9.21], 0.026, 0.016, 6);
  for (const [x, y, s] of [[-1.74, 2.42, 0.055], [-1.98, 2.72, 0.05], [-1.32, 2.5, 0.06],
    [-1.6, 1.98, 0.05], [-2.26, 2.1, 0.05], [-1.5, 2.25, 0.045]])
    ball(ink, x, y, -9.21, s, s, 0.025, 7);
  lathe(black, -2.57, -8.62, 0, [[0.12, 0], [0.17, 0.06], [0.19, 0.5], [0.14, 0.56]], 10);
  for (let i = 0; i < 9; i++) {
    const a = i * 0.71, r = 0.15 + (i % 3) * 0.1;
    rod('#b99a68', [-2.57, 0.52, -8.62],
      [-2.57 + cos(a) * r, 1.85 + (i % 4) * 0.2, -8.62 + sin(a) * r * 0.7], 0.014, 0.007, 5);
  }

  // ---------- carved takht platforms with red rugs and cushions ----------
  function takht(x, z, len, dep, backAxis) {
    box(wood, x, 0.3, z, len, 0.08, dep);
    for (const a of [-1, 1]) for (const c of [-1, 1])
      box(dark, x + a * (len / 2 - 0.07), 0, z + c * (dep / 2 - 0.07), 0.09, 0.3, 0.09);
    for (const y of [0.17, 0.3]) {
      box(dark, x, y, z + dep / 2 - 0.03, len, 0.045, 0.045);
      box(dark, x, y, z - dep / 2 + 0.03, len, 0.045, 0.045);
      box(dark, x - len / 2 + 0.03, y, z, 0.045, 0.045, dep);
      box(dark, x + len / 2 - 0.03, y, z, 0.045, 0.045, dep);
    }
    // diagonal lattice rods on all four faces
    for (const a of [-1, 1]) {
      rod(dark, [x - len / 2 + 0.06, 0.18, z + a * (dep / 2 - 0.04)],
        [x + len / 2 - 0.06, 0.28, z + a * (dep / 2 - 0.04)], 0.018, 0.018, 4);
      rod(dark, [x + len / 2 - 0.06, 0.18, z + a * (dep / 2 - 0.04)],
        [x - len / 2 + 0.06, 0.28, z + a * (dep / 2 - 0.04)], 0.018, 0.018, 4);
      rod(dark, [x + a * (len / 2 - 0.04), 0.18, z - dep / 2 + 0.06],
        [x + a * (len / 2 - 0.04), 0.28, z + dep / 2 - 0.06], 0.018, 0.018, 4);
      rod(dark, [x + a * (len / 2 - 0.04), 0.28, z - dep / 2 + 0.06],
        [x + a * (len / 2 - 0.04), 0.18, z + dep / 2 - 0.06], 0.018, 0.018, 4);
    }
    box(red, x, 0.39, z, len - 0.12, 0.12, dep - 0.12);
    for (const s of [-1, 1]) {
      box('#b39254', x, 0.512, z + s * (dep / 2 - 0.12), len - 0.18, 0.01, 0.035);
      box('#b39254', x + s * (len / 2 - 0.12), 0.512, z, 0.035, 0.01, dep - 0.18);
    }
    for (const dx of [-0.34, 0, 0.34]) box('#c7a35c', x + dx, 0.514, z, 0.1, 0.01, 0.1);
    const bz = z - (backAxis === 'x' ? dep / 2 - 0.12 : 0);
    box('#8c1b27', x, 0.51, bz, backAxis === 'x' ? 0.52 : 0.5, 0.36, 0.1);
    box('#5a1520', x, 0.59, bz + 0.052, 0.28, 0.15, 0.012);
    box('#c7a35c', x, 0.59, bz + 0.06, 0.1, 0.1, 0.012);
    box(wood, x + (backAxis === 'x' ? 0 : 0.25), 0.51, z, 0.28, 0.06, 0.28);
    disc('#9c7b46', x + (backAxis === 'x' ? 0 : 0.25), z, 0.575, 0.11, 0.018, 10);
  }
  takht(-2.42, -6.42, 0.95, 1.15, '');
  takht(-1.62, -7.92, 1.54, 0.96, 'x');
  takht(2.14, -7.45, 1.5, 1.02, 'x');

  // ---------- white columns, red caged lanterns and hanging ornaments ----------
  for (const z of [-3.35, -5.95]) {
    box(cream, 1.05, 0, z, 0.38, 3.14, 0.38);
    box('#f3efe6', 1.05, 3.0, z, 0.46, 0.1, 0.46);
    box('#ddd7cc', 1.05, 0, z, 0.43, 0.14, 0.43);
    const lz = z + 0.28, lx = 1.05, ly = 2.4;
    box('metal:#4a3927', lx, ly - 0.2, lz, 0.16, 0.4, 0.16);
    box('glow:#ff6b86', lx, ly - 0.17, lz + 0.081, 0.11, 0.3, 0.02);
    for (const [ax, az] of [[-1, -1], [-1, 1], [1, -1], [1, 1]])
      rod('metal:#5b432c', [lx + ax * 0.085, ly - 0.2, lz + az * 0.07],
        [lx + ax * 0.085, ly + 0.18, lz + az * 0.07], 0.014, 0.014, 5);
    lathe('metal:#4a3927', lx, lz, ly + 0.18, [[0.17, 0], [0.1, 0.09], [0.02, 0.17]], 8);
    ball('metal:#5b432c', lx, ly + 0.4, lz, 0.04, 0.06, 0.04, 7);
    rod('metal:#4a3927', [lx, ly - 0.22, lz], [lx, ly - 0.34, lz], 0.026);
    for (let i = 0; i < 3; i++) {
      const y = ly - 0.48 - i * 0.25;
      rod(black, [lx, y + 0.12, lz], [lx, y + 0.12, lz], 0.004);
      ball('glow:#dc2e28', lx, y, lz, 0.06, 0.075, 0.06, 8);
      rod('#b08b4c', [lx, y + 0.08, lz], [lx, y + 0.13, lz], 0.012);
    }
  }
  // ceiling bell pendants with warm inner glow
  for (const [x, z, y] of [[-1.2, -1.6, 2.35], [-0.2, -2.9, 2.55], [1.2, -3.6, 2.4],
    [-1.7, -4.3, 2.25], [0.4, -5.0, 2.5], [2.0, -5.5, 2.35], [-1.9, -6.45, 2.3],
    [0.25, -6.85, 2.45], [-0.7, -7.85, 2.35]]) {
    rod(black, [x, y + 0.2, z], [x, 3.14, z], 0.009);
    lathe('metal:#29282c', x, z, y, [[0.1, 0], [0.105, 0.025], [0.07, 0.12], [0.025, 0.19]], 10);
    disc(glow, x, z, y + 0.008, 0.075, 0.01, 10);
  }

  // ---------- plants: peace lilies, spiky dracaena, pots with pale pebbles ----------
  function leafy(x, z, h, n, s) {
    lathe(black, x, z, 0, [[0.15, 0], [0.2, 0.05], [0.22, 0.34], [0.18, 0.38]], 10);
    disc('#d6d2c6', x, z, 0.34, 0.17, 0.02, 10);
    for (let i = 0; i < n; i++) {
      const a = i * 2.399, r = 0.12 + (i % 3) * 0.07;
      const tx = x + cos(a) * r, tz = z + sin(a) * r, ty = h * (0.72 + (i % 4) * 0.08);
      rod('#47713f', [x, 0.36, z], [tx, ty - 0.1 * s, tz], 0.014, 0.01, 5);
      ball(i % 3 ? '#3f7c40' : '#4e8c47', tx, ty, tz, 0.075 * s, 0.16 * s, 0.13 * s, 8);
    }
  }
  leafy(1.55, -3.65, 1.45, 9, 1.15);
  leafy(1.17, -5.3, 1.05, 7, 0.85);
  // spiky dracaena near the right takht
  lathe('#4b4642', 2.52, -6.42, 0, [[0.13, 0], [0.17, 0.05], [0.18, 0.32], [0.14, 0.36]], 10);
  for (let i = 0; i < 8; i++) {
    const a = i * 0.8;
    rod('#5a7f42', [2.52, 0.32, -6.42],
      [2.52 + cos(a) * 0.16, 0.95 + (i % 3) * 0.18, -6.42 + sin(a) * 0.16], 0.022, 0.008, 5);
  }
  // small pot near calligraphy
  lathe('#544a3e', -1.05, -8.72, 0, [[0.09, 0], [0.12, 0.04], [0.11, 0.25], [0.08, 0.28]], 8);
  for (let i = 0; i < 5; i++) rod('#587c45', [-1.05, 0.26, -8.72],
    [-1.05 + cos(i * 1.3) * 0.13, 0.62 + i * 0.05, -8.72 + sin(i * 1.3) * 0.12], 0.018, 0.006, 5);
  // black cylindrical planter near left front, white pebbles and small palm
  lathe(black, -2.55, -0.72, 0, [[0.18, 0], [0.22, 0.04], [0.25, 0.62], [0.23, 0.66]], 12);
  disc('#d2cec2', -2.55, -0.72, 0.63, 0.21, 0.02, 12);
  for (let i = 0; i < 5; i++) rod('#4f7845', [-2.55, 0.62, -0.72],
    [-2.55 + cos(i * 1.25) * 0.16, 1.15 + i * 0.05, -0.72 + sin(i * 1.25) * 0.14], 0.016, 0.008, 5);
  // wall-hung blue ceramic discs beside the mural (as in dining room photo)
  for (let i = 0; i < 4; i++) ball('#2e7da8', -0.2 + sin(i) * 0.03, 1.86 + i * 0.13, -9.25, 0.055, 0.025, 0.055, 8);
}
