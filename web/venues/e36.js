// Exact venue: Trade Cafe / Cafe Trade, first floor above the old Felestin/Enghelab
// arcade (OSM cafe node 10147437641, 35.701505,51.402718; Google place ChIJB9XzieYBjj8RxSCXSK-jQpc).
// The 2024 facade photo shows its later/current sign as کافه کوو / Café CoVe.
export const venue = {
  name: 'Trade Cafe (Café CoVe)', fa: 'کافه ترید (کافه کوو)',
  photos: [
    'https://www.google.com/maps/place/?q=place_id:ChIJB9XzieYBjj8RxSCXSK-jQpc',
    // Viewed gallery photos 0-9 (9 stills + 1 video thumbnail): wide interior (0/4/9),
    // night facade with کافه کوو / Café CoVe neon (5), ceiling/room and people (6),
    // window bar counter with pothos (7), cake/French-press (1/2), coffee (3), fries (8), drink (2).
  ],
  observed: 'Exact roster pin at Felestin St nos. 312-316 (OSM cafe node 10147437641; reviews place it on the upper floor of the old arcade overlooking Felestin/Enghelab crossroads, 4.9 stars/29 reviews, phone +98 912 035 4246, site coffetrade.ir, now marked permanently closed). Listing title is کافه ترید / Cafe Trade, while the photographed night facade carries the café\'s later white-backlit کافه کوو fascia, a small طبقه اول arrow badge, an orange neon steaming cup with red Café CoVe lettering in the transom, and a white Coffee turns me ON decal on the left pane; beige concrete upper storey above. Interior seen in wide and vertical views: polished cream marble-tile floor; white ceiling with a connected cluster of four elongated hexagonal LED outlines and branching dark perimeter tracks; walnut soffit and multi-pane walnut window wall with transoms; long oak bar counter on vertical planks with six black-metal camel-fabric barrel stools; oak/cream diagonal central column; black wire-cage Edison pendants; white split AC and left roller-shutter housing; pothos in grey stone pot, red poinsettias, bouquet and small stone candle boxes; light-oak square tables on chrome pedestals with black metal/leatherette chairs; oak corner pier and warm plaster walls.',
  estimated: 'Nine verified stills and one video thumbnail were inspected from the exact Google Maps place gallery; further gallery items required sign-in. The real approach is from inside the old passage, so a 1.15 m open glass doorway at the right end of the window wall, the rear and right wall treatment, exact plan dimensions (about 9.6 x 7.2 m, 3.0 m ceiling) and some chair/table counts are inferred for the game threshold. The cafe has closed/rebranded since the photos; lettering and all furniture/plants are rebuilt as original geometry. Upper storeys and street beyond the windows are omitted.',
  width: 9.6, depth: 7.2, entry: 3.95,
  eye: [1.3, -5.85, 0.035], aim: [-0.45, -0.8],
  solids: [
    [-4.73, -3.6, .09, 3.6], [4.73, -3.6, .09, 3.6], [0, -7.13, 4.8, .09],
    [-0.8, -.07, 4.0, .07], [4.68, -.07, .12, .07], [-0.73, -.36, 3.78, .30],
    [-1.12, -1.35, .32, .22], [3.26, -0.66, .17, .28],
    [-3.85, -.98, .24, .24], [-2.75, -.98, .24, .24], [-.25, -.98, .24, .24],
    [.85, -.98, .24, .24], [1.85, -.98, .24, .24], [2.75, -.98, .24, .24],
    [.55, -2.72, .72, .68], [1.65, -2.55, .72, .68], [2.62, -2.95, .68, .68],
    [.55, -4.25, .72, .68], [1.75, -4.35, .72, .68],
  ],
};

export function draw(b, sign) {
  const { sin, cos, PI } = Math, W = 9.6, D = 7.2, H = 3.0;
  const box = (...a) => b.box(...a), rod = (k, A, C, r = .015, e = r, n = 6) => b.rod(k, A, C, r, e, n);
  const q = (k, A, B, C, E) => b.quad(k, A, B, C, E);
  const slab = (k, x, y, z, w, t, d) => box(k, x, y - t, z, w, t, d); // visible top at y
  const black = 'metal:#1c1d20', iron = 'metal:#2b2c2f', oak = 'wood:#b98b55', oakD = 'wood:#7b4f2f',
    walnut = 'wood:#57331f', cream = '#e8e1d1', stoneC = 'stone:#d8cdb9', glassK = 'glass:#9fb8bf';
  const glowW = 'glow:#fff1c7', glowA = 'glow:#ffb04a';

  function rbox(k, x, y, z, w, h, d, a = 0) {
    const c = cos(a), s = sin(a), hw = w / 2, hd = d / 2;
    const P = (dx, dy, dz) => [x + dx * c + dz * s, y + dy, z - dx * s + dz * c];
    q(k, P(-hw, h, -hd), P(hw, h, -hd), P(hw, h, hd), P(-hw, h, hd));
    q(k, P(-hw, 0, -hd), P(hw, 0, -hd), P(hw, h, -hd), P(-hw, h, -hd));
    q(k, P(hw, 0, -hd), P(hw, 0, hd), P(hw, h, hd), P(hw, h, -hd));
    q(k, P(hw, 0, hd), P(-hw, 0, hd), P(-hw, h, hd), P(hw, h, hd));
    q(k, P(-hw, 0, hd), P(-hw, 0, -hd), P(-hw, h, -hd), P(-hw, h, hd));
  }
  function leaf(k, x, y, z, len, ang, rise, wid) {
    const dx = cos(ang) * len, dz = sin(ang) * len, px = -sin(ang) * wid, pz = cos(ang) * wid;
    const mx = x + dx * .5, mz = z + dz * .5, my = y + rise * .55;
    q(k, [x, y, z], [mx + px, my, mz + pz], [x + dx, y + rise, z + dz], [mx - px, my, mz - pz]);
  }

  // Shell: polished cream stone tiles, plaster walls, walnut wainscot and ceiling.
  b.floor('stone:#b9ae9b', 0, -D / 2, W, D, 0.0);
  const tiles = ['stone:#d8ccb8', 'stone:#d3c6b1', 'stone:#ddd2bf', 'stone:#cfc2ab', 'stone:#d9cfbd'];
  for (let i = 0; i < 12; i++) for (let j = 0; j < 9; j++)
    b.floor(tiles[(i * 7 + j * 3 + i * j) % 5], -4.4 + i * .8, -0.4 - j * .8, .794, .794, .006);
  box('plaster:#e8e1d1', -4.73, 0, -D / 2, .14, H, D);
  box('plaster:#ebe4d5', 4.73, 0, -D / 2, .14, H, D);
  box('plaster:#e4ddcd', 0, 0, -7.13, W, H, .14);
  slab('plaster:#ebe5d6', 0, H, -D / 2, W, .10, D);
  for (const x of [-4.645, 4.645]) {
    box(oakD, x, .02, -3.6, .045, .98, D - .14);
    for (let j = 0; j < 9; j++) box(walnut, x, .02, -.55 - j * .78, .012, .98, .018);
  }
  box(oakD, 0, .02, -7.045, W - .28, .98, .045);
  for (let i = 0; i < 12; i++) box(walnut, -4.44 + i * .81, .02, -7.032, .018, .98, .012);
  // Walnut soffit along the window wall.
  slab('wood:#7a4f31', -0.02, H - .10, -.42, 9.3, .10, .66);
  for (let i = 0; i < 5; i++) box('wood:#5c3b23', -0.02, H - .104, -.70 + i * .13, 9.25, .01, .018);

  // Front glazing: seven bays of walnut-framed openings with transoms.
  const fx0 = -4.60, fx1 = 3.25, fw = fx1 - fx0, wxC = (fx0 + fx1) / 2;
  box('wood:#6b462b', wxC, 0, -.075, fw, 1.05, .13);
  box(walnut, wxC, 1.0, -.075, fw + .10, .075, .17);
  box(walnut, wxC, 2.64, -.08, fw + .10, .20, .15);
  box(walnut, wxC, 2.02, -.08, fw, .085, .13);
  for (let i = 0; i <= 7; i++) box(walnut, fx0 + i * fw / 7, 1.04, -.085, .075, 1.62, .14);
  for (let i = 0; i < 7; i++) {
    const x0 = fx0 + i * fw / 7 + .045, x1 = fx0 + (i + 1) * fw / 7 - .045;
    q(glassK, [x0, 1.08, -.10], [x1, 1.08, -.10], [x1, 2.01, -.10], [x0, 2.01, -.10]);
    q(glassK, [x0, 2.08, -.10], [x1, 2.08, -.10], [x1, 2.61, -.10], [x0, 2.61, -.10]);
    box(walnut, (x0 + x1) / 2, 1.540, -.085, x1 - x0, .028, .07);
  }
  // Roller-shutter housing over the left bay, white cable and AC unit high on the right.
  box('metal:#96958f', -4.08, 2.48, -.28, 1.05, .14, .13);
  for (let i = 0; i < 5; i++) box('metal:#b6b4ad', -4.08, 2.50 + i * .022, -.215, .98, .008, .012);
  box('plaster:#dfded9', .92, 2.36, -.39, 1.06, .27, .21);
  box('metal:#55585a', .92, 2.44, -.50, .86, .055, .016);
  for (let i = 0; i < 3; i++) box('metal:#c5c4be', .92, 2.385 - i * .022, -.50, .80, .012, .014);
  rod('plaster:#ebe8df', [-4.55, 2.76, -.27], [-1.65, 2.76, -.27], .032, .032, 6);
  rod('plaster:#ebe8df', [-4.55, 2.76, -.27], [-4.55, 2.00, -.27], .032, .032, 6);

  // Inferred right-hand glass doorway (open leaf) with clear 1.17 m threshold.
  box(walnut, 3.315, 0, -.075, .11, 2.86, .15);
  box(walnut, 4.62, 0, -.075, .12, 2.86, .15);
  box(walnut, 3.955, 2.62, -.08, 1.32, .24, .15);
  box(walnut, 3.955, 2.05, -.085, 1.17, .08, .13);
  q(glassK, [3.38, 2.10, -.10], [4.55, 2.10, -.10], [4.55, 2.61, -.10], [3.38, 2.61, -.10]);
  box(walnut, 3.41, .02, -.58, .06, 2.03, 1.06); box(walnut, 3.41, 2.02, -.58, .06, .05, 1.06);
  q(glassK, [3.412, .10, -1.05], [3.412, .10, -.11], [3.412, 1.99, -.11], [3.412, 1.99, -1.05]);
  rod('metal:#b9b6ac', [3.45, .86, -.98], [3.45, 1.36, -.98], .015, .015, 6);
  box('metal:#b9b6ac', 3.95, .003, -.06, 1.15, .014, .16);

  // Concrete/plaster band and the dark sign fascia with back-lit کافه کوو + طبقه اول.
  box('concrete:#cdc3ae', 0, 2.86, -.075, W, .72, .15);
  box('plaster:#d8d2c3', -.58, 0, -.075, 7.45, .57, .15);
  box('concrete:#b8ae99', 0, 3.48, -.075, W, .055, .17);
  box('metal:#2b2321', -.58, .56, -.025, 7.38, .75, .08);
  box('metal:#4a3c33', -.58, 1.29, -.015, 7.42, .025, .055);
  box('metal:#1d1918', -4.22, .70, -.00, .035, .56, .014); box('metal:#1d1918', 3.06, .70, -.00, .035, .56, .014);
  sign(-.56, 1.06, .022, 2.75, .48, 'کافه کوو', '', 'transparent', '#f4faff', 0);
  sign(-4.01, 1.18, .022, .38, .155, 'طبقه اول', '', '#f2f0e7', '#24221f', 0);
  q('#f2f0e7', [-3.80, 1.15, .022], [-3.70, 1.18, .022], [-3.80, 1.21, .022], [-3.80, 1.21, .022]);
  // Orange neon cup + Café CoVe lettering on the upper transom.
  const nx = 1.20, ny = 2.43, nz = -.085;
  rod(glowA, [nx - .19, ny - .01, nz], [nx + .15, ny - .01, nz], .013, .013, 5);
  rod(glowA, [nx - .16, ny, nz], [nx - .12, ny + .15, nz], .013, .013, 5);
  rod(glowA, [nx - .12, ny + .15, nz], [nx + .14, ny + .15, nz], .013, .013, 5);
  rod(glowA, [nx + .14, ny + .15, nz], [nx + .18, ny + .01, nz], .013, .013, 5);
  rod(glowA, [nx + .18, ny + .01, nz], [nx + .27, ny + .02, nz], .013, .013, 5);
  rod(glowA, [nx + .27, ny + .02, nz], [nx + .24, ny + .10, nz], .013, .013, 5);
  rod(glowA, [nx + .24, ny + .10, nz], [nx + .19, ny + .09, nz], .013, .013, 5);
  rod(glowA, [nx - .14, ny - .08, nz], [nx + .13, ny - .08, nz], .012, .012, 5);
  for (let i = 0; i < 3; i++) {
    const sx = nx - .09 + i * .075;
    rod(glowA, [sx, ny + .20, nz], [sx + .02, ny + .24, nz], .009, .009, 4);
    rod(glowA, [sx + .02, ny + .24, nz], [sx - .015, ny + .28, nz], .009, .009, 4);
    rod(glowA, [sx - .015, ny + .28, nz], [sx + .018, ny + .32, nz], .009, .009, 4);
  }
  sign(nx, 2.18, nz, 1.18, .17, '', 'Café CoVe', 'transparent', '#ff6438', 0);
  sign(-2.72, 2.34, -.085, 1.90, .175, '', 'Coffee turns me ON', 'transparent', '#f0eee7', 0);
  rod('#eeeae0', [-3.86, 2.34, -.086], [-3.86, 2.34, -.075], .115, .115, 16);

  // Long oak bar counter against the windows with plank grooves, outlets and objects.
  const cx = -.73, cw = 7.52;
  box('wood:#9a6b3e', cx, .08, -.34, cw, .93, .44);
  slab('wood:#c19159', cx, 1.03, -.33, cw + .10, .06, .54);
  box('wood:#6f4728', cx, .02, -.36, cw, .085, .36);
  for (let i = 0; i < 27; i++) box('wood:#6c4527', -4.42 + i * .28, .16, -.565, .012, .82, .012);
  for (let i = 0; i < 7; i++) box('wood:#704829', -4.48 + i * 1.22, .10, -.565, .016, .93, .012);
  for (const x of [-3.25, -.55, 1.95]) {
    box('#1a191a', x, .57, -.57, .15, .095, .022);
    b.disc('#2c2b2c', x - .035, -.582, .61, .015, .015, .01, 6);
    b.disc('#2c2b2c', x + .035, -.582, .61, .015, .015, .01, 6);
  }
  // Pothos in grey stone pot; red poinsettia; bouquet; white-potted tall plant.
  b.lathe('stone:#8e8b81', 1.05, -.40, 1.06, [[.15, 0], [.22, .15], [.20, .34], [.17, .39], [0, .40]], 10);
  b.disc('#3b2d22', 1.05, -.40, 1.45, .16, .16, .015, 10);
  for (let i = 0; i < 13; i++) {
    const a = i * 2.399, rr = .05 + .055 * (.5 + .5 * sin(i * 1.9));
    const tx = 1.05 + cos(a) * (.16 + rr), tz = -.40 + sin(a) * (.14 + rr * .7);
    const ty = 1.62 + .25 * sin(i * 2.3) + (i % 3) * .10;
    rod('#3f5c2b', [1.05 + cos(a) * .04, 1.46, -.40 + sin(a) * .04], [tx, ty, tz], .007, .004, 4);
    for (let j = 0; j < 4; j++) {
      const t = .35 + j * .17, lx = 1.05 + (tx - 1.05) * t, lz = -.40 + (tz + .40) * t;
      leaf(['#365323', '#557a35', '#6a8d3f', '#426328'][(i + j) % 4], lx, 1.47 + (ty - 1.47) * t, lz,
        .13 + .03 * sin(i * 3 + j), a + (j % 2 ? .7 : -.65), .045, .055);
    }
  }
  function poinsettia(x, z, potK, potH, scale) {
    b.lathe(potK, x, z, 1.06, [[.11 * scale, 0], [.15 * scale, potH * .45], [.14 * scale, potH], [0, potH + .015]], 9);
    for (let i = 0; i < 10; i++) {
      const a = i * 2.399, r = (.17 + .03 * (i % 3)) * scale;
      leaf(i % 3 ? '#2f4f26' : '#416330', x, 1.06 + potH, z, r, a, .10 + .05 * (i % 2), .075 * scale);
    }
    for (let i = 0; i < 5; i++) {
      const a = i * 1.257;
      leaf(i % 2 ? '#c52b33' : '#a81f29', x + cos(a) * .04, 1.08 + potH, z + sin(a) * .04,
        .17 * scale, a, .16 + .05 * (i % 2), .055 * scale);
      rod('#35512a', [x, 1.06 + potH, z], [x + cos(a) * .09, 1.28 + potH, z + sin(a) * .09], .008, .005, 4);
    }
  }
  poinsettia(-1.95, -.41, 'metal:#bd2b2c', .27, 1.0);
  poinsettia(2.72, -.43, 'plaster:#e7e2d6', .37, 1.25);
  b.lathe('plaster:#9d978b', -3.62, -.41, 1.06, [[.10, 0], [.14, .15], [.12, .27], [0, .28]], 8);
  for (let i = 0; i < 9; i++) {
    const a = i * 2.2, r = .10 + .045 * (i % 3);
    const tx = -3.62 + cos(a) * r, tz = -.41 + sin(a) * r * .7, ty = 1.46 + .07 * (i % 3);
    rod('#4c6a33', [-3.62, 1.33, -.41], [tx, ty, tz], .007, .004, 4);
    b.ball(['#cf88c5', '#f1e5c7', '#e4bc54', '#ca647a'][i % 4], tx, ty, tz, .036, .032, .036, 6);
  }
  for (const [x, z] of [[-2.55, -.37], [.20, -.38], [1.95, -.39]]) {
    box('stone:#57544f', x, 1.06, z, .10, .095, .09);
    rbox('#e5d6b5', x + .075, 1.06, z, .015, .12, .065, .14);
    q('#f3ead2', [x - .03, 1.165, z - .015], [x + .03, 1.165, z - .015], [x + .03, 1.165, z + .02], [x - .03, 1.165, z + .02]);
  }

  // Six black-metal camel-fabric bar stools in front of the counter.
  function stool(x, z, ang = 0) {
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const c = cos(ang), s = sin(ang), dx = sx * .17, dz = sz * .16;
      rod(black, [x + sx * .225, .006, z + sz * .21], [x + dx * c + dz * s, .73, z - dx * s + dz * c], .016, .013, 5);
      rod(black, [x + sx * .205, .27, z + sz * .19], [x + sx * .195, .27, z + sz * .18], .012, .012, 4);
    }
    rod(black, [x - .20, .27, z - .18], [x + .20, .27, z - .18], .012, .012, 4);
    rod(black, [x - .20, .27, z + .18], [x + .20, .27, z + .18], .012, .012, 4);
    rod(black, [x - .19, .27, z - .18], [x - .19, .27, z + .18], .012, .012, 4);
    rod(black, [x + .19, .27, z - .18], [x + .19, .27, z + .18], .012, .012, 4);
    b.disc(iron, x, z, .70, .205, .195, .035, 12);
    b.disc('fabric:#b59b7d', x, z, .735, .20, .19, .095, 12);
    const n = 12;
    for (let i = 0; i < n; i++) {
      const a0 = PI * 1.03 + i * PI * .94 / n, a1 = PI * 1.03 + (i + 1) * PI * .94 / n;
      const ro = .225, ri = .19, y0 = .84, y1 = 1.13, r1 = .205;
      const P = (a, r, y) => [x + cos(a) * r, y, z + sin(a) * r];
      q('fabric:#b59b7d', P(a0, ro, y0), P(a1, ro, y0), P(a1, r1, y1), P(a0, r1, y1));
      q('fabric:#9b8165', P(a1, ri, y0), P(a0, ri, y0), P(a0, r1 * .86, y1), P(a1, r1 * .86, y1));
      q(iron, P(a0, ro, y0), P(a0, ri, y0), P(a0, r1 * .86, y1), P(a0, r1, y1));
      rod(black, P(a0, r1 + .004, y1), P(a1, r1 + .004, y1), .016, .016, 4);
      rod(black, P(a0, ro + .004, y0), P(a1, ro + .004, y0), .013, .013, 4);
    }
  }
  for (const [x, a] of [[-3.85, .04], [-2.75, -.05], [-.25, .02], [.85, -.03], [1.85, .05], [2.75, -.02]]) stool(x, -.98, a);

  // Central oak/cream diagonal column with base, top cap and small sensor.
  box(oak, -1.12, 0, -1.35, .56, H, .36);
  for (let i = 0; i < 4; i++) box('wood:#a97a46', -1.34 + i * .035, .04, -1.535, .012, H - .08, .012);
  q('plaster:#ebe3d2', [-1.04, .02, -1.535], [-.84, .02, -1.535], [-.84, H, -1.535], [-1.19, H, -1.535]);
  q('plaster:#e0d7c4', [-.84, .02, -1.535], [-.84, .02, -1.17], [-.84, H, -1.17], [-.84, H, -1.535]);
  box('wood:#6e4728', -1.12, 0, -1.35, .61, .075, .41);
  box('wood:#6e4728', -1.12, H - .08, -1.35, .62, .08, .42);
  b.ball('metal:#dedbd0', -1.02, H - .17, -1.55, .055, .045, .055, 8);
  b.disc('#222326', -1.02, -1.59, H - .19, .028, .028, .018, 7);
  // Oak corner pier beside the inferred doorway.
  box('wood:#c4965c', 3.26, 0, -.66, .34, H, .56);
  q('plaster:#ebe4d4', [3.43, 0, -.94], [3.43, 0, -.38], [3.43, H, -.38], [3.43, H, -.94]);
  for (let i = 0; i < 3; i++) box('wood:#9e7241', 3.15, .05, -.82 + i * .15, .014, H - .10, .012);

  // Geometric ceiling light cluster: four elongated hexagon LED outlines + perimeter tracks.
  function hex(cx, cz, rx, rz, parts = 6) {
    const v = [[cx - rx * .58, cz - rz], [cx + rx * .58, cz - rz], [cx + rx, cz],
      [cx + rx * .58, cz + rz], [cx - rx * .58, cz + rz], [cx - rx, cz]];
    for (let i = 0; i < parts; i++) {
      const A = v[i], C = v[(i + 1) % 6];
      rod('metal:#252527', [A[0], 2.972, A[1]], [C[0], 2.972, C[1]], .024, .024, 4);
      rod(glowW, [A[0], 2.938, A[1]], [C[0], 2.938, C[1]], .018, .018, 5);
    }
  }
  hex(-1.52, -3.10, .57, .33); hex(-.72, -2.72, .72, .39);
  hex(-.34, -3.24, .72, .39); hex(.50, -2.94, .60, .34);
  function track(pts, lit = [0, 1, 2]) {
    for (let i = 0; i < pts.length - 1; i++) {
      const A = [pts[i][0], 2.955, pts[i][1]], C = [pts[i + 1][0], 2.955, pts[i + 1][1]];
      rod('metal:#29292b', A, C, .022, .022, 4);
      if (lit.includes(i % 3)) {
        const t0 = .18, t1 = .72;
        rod(glowW, [A[0] + (C[0] - A[0]) * t0, 2.925, A[2] + (C[2] - A[2]) * t0],
          [A[0] + (C[0] - A[0]) * t1, 2.925, A[2] + (C[2] - A[2]) * t1], .014, .014, 4);
      }
    }
  }
  track([[-4.4, -1.25], [-3.75, -1.55], [-3.25, -1.15], [-3.45, -.55], [-4.15, -.55]]);
  track([[-4.35, -4.3], [-3.7, -4.55], [-3.35, -5.15], [-3.85, -5.55]]);
  track([[3.35, -1.35], [4.05, -1.05], [4.35, -1.65], [3.85, -2.1], [3.25, -1.9]]);
  track([[3.3, -4.2], [4.05, -4.45], [4.35, -5.05], [3.7, -5.45], [3.25, -5.1]]);
  track([[-2.2, -5.15], [-1.5, -5.55], [-.8, -5.15], [-1.25, -4.55], [-1.95, -4.65]]);
  track([[.7, -5.1], [1.35, -5.6], [2.1, -5.3], [2.2, -4.65]]);
  track([[-3.85, -2.2], [-3.3, -2.55], [-2.9, -2.95]], [1]);
  track([[2.55, -2.0], [3.05, -2.35], [3.55, -2.85]], [0]);

  // Black wire-cage pendants with warm bulbs along the window bar.
  for (const [x, yc] of [[-4.05, 2.30], [-3.02, 2.10], [-2.05, 2.26], [-.35, 2.12], [.66, 2.33], [1.72, 2.16], [2.62, 2.27]]) {
    const z = -.31;
    rod(black, [x, H - .11, z], [x, yc + .20, z], .008, .008, 4);
    const ring = [];
    for (let i = 0; i < 6; i++) {
      const a = i * PI / 3;
      ring.push([x + cos(a) * .125, yc + .045, z + sin(a) * .125]);
      rod(black, [x, yc + .20, z], ring[i], .006, .006, 4);
      rod(black, ring[i], [x, yc - .17, z], .006, .006, 4);
    }
    for (let i = 0; i < 6; i++) rod(black, ring[i], ring[(i + 1) % 6], .006, .006, 4);
    b.ball('glow:#ffd28a', x, yc + .01, z, .046, .058, .046, 8);
  }

  // Five light-oak pedestal tables with black metal/leatherette chairs and small accents.
  function chair(x, z, a) {
    const c = cos(a), s = sin(a);
    const P = (dx, y, dz) => [x + dx * c + dz * s, y, z - dx * s + dz * c];
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      rod(black, P(sx * .205, .006, sz * .19), P(sx * .165, .45, sz * .16), .015, .013, 5);
      rod(black, P(sx * .175, .45, sz * .17), P(sx * .195, .80, sz * -.19), .014, .012, 5);
    }
    rbox('fabric:#222225', x, .45, z, .43, .055, .40, a);
    rbox('fabric:#1b1b1e', ...(() => { const bx = x + (-.19) * s, bz = z + (-.19) * c; return [bx, .64, bz, .40, .23, .045, a]; })());
    rod(black, P(-.21, .88, -.19), P(.21, .88, -.19), .017, .017, 5);
    rod(black, P(-.19, .56, -.19), P(.19, .56, -.19), .010, .010, 4);
  }
  function table(x, z, a, accent) {
    rbox(oak, x, .735, z, .86, .052, .74, a);
    rbox('wood:#7d4f2e', x, .70, z, .75, .035, .63, a);
    rod('metal:#c9ccd0', [x, .035, z], [x, .705, z], .052, .044, 8);
    b.disc('metal:#b7bbc0', x, z, .008, .29, .29, .022, 14);
    b.disc('metal:#d9dcdf', x, z, .708, .085, .085, .014, 12);
    if (accent % 2) {
      b.lathe('glass:#9b6b36', x, z, .787, [[.032, 0], [.045, .05], [.032, .12], [.020, .15]], 8);
      rod('#8b7044', [x, .93, z], [x + .08, 1.18, z + .03], .008, .004, 4);
      leaf('#8a7646', x + .04, 1.05, z + .015, .10, 1.1, .10, .025);
    } else {
      box('metal:#1c1c1e', x - .16, .787, z + .10, .12, .10, .10);
      box('#d9cfb9', x - .16, .88, z + .10, .09, .01, .075);
    }
  }
  const sets = [
    [.55, -2.72, .06, 1, [[-.52, 0, -PI / 2], [.52, 0, PI / 2], [0, .54, PI]]],
    [1.65, -2.55, -.04, 0, [[-.52, 0, -PI / 2], [0, .54, PI], [0, -.54, 0]]],
    [2.62, -2.95, .05, 1, [[-.52, 0, -PI / 2], [.52, 0, PI / 2], [0, .54, PI]]],
    [.55, -4.25, -.06, 0, [[-.52, 0, -PI / 2], [.52, 0, PI / 2], [0, .54, PI]]],
    [1.75, -4.35, .03, 1, [[-.52, 0, -PI / 2], [.52, 0, PI / 2], [0, -.54, 0]]],
  ];
  for (const [x, z, a, accent, seats] of sets) {
    table(x, z, a, accent);
    for (const [dx, dz, ca] of seats) chair(x + dx, z + dz, ca);
  }
  // A little extra depth at the otherwise unseen rear: plain plaster, wainscot and a dark serving hatch.
  box('wood:#5a3a24', .95, 1.05, -7.05, 1.1, 1.55, .05);
  box('#1d1917', .95, 1.10, -7.045, .90, 1.40, .03);
  box('metal:#c9c6bc', .95, 1.56, -7.02, .06, .05, .04);
  b.lathe('plaster:#8e8b82', -3.9, -6.45, 0, [[.20, 0], [.26, .08], [.24, .42], [.20, .45]], 10);
  for (let i = 0; i < 8; i++) {
    const a = i * 2.399;
    leaf(i % 2 ? '#3e5b2e' : '#54753a', -3.9, .42, -6.45, .32 + .06 * (i % 3), a, .46 + .12 * (i % 2), .09);
  }
}
