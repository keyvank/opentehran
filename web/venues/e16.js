// Kharazmi Publishing Co. bookstore, Enghelab Street, Tehran.
// Facade study from the IBNA / Hamid Hafez photograph of this exact shop
// (scratch crops news.jpg, preview.jpg, crop_leftbay/rightbay/door/window).
export const venue = {
  name: 'Kharazmi Publishing Co. Bookstore', fa: 'کتابفروشی انتشارات خوارزمی',
  photos: [
    'https://www.ibna.ir/tag/%DA%A9%D8%AA%D8%A7%D8%A8%D9%81%D8%B1%D9%88%D8%B4%DB%8C+%D8%AE%D9%88%D8%A7%D8%B1%D8%B2%D9%85%DB%8C', // IBNA Hamid Hafez storefront image inspected as target/refs/e16/news.jpg & preview.jpg
  ],
  observed: 'Matched branch on Enghelab at the Kharazmi Publishing pin (35.70078,51.39587): royal-blue fascia with raised ivory Persian lettering "شرکت سهامی انتشارات خوارزمی", dark ribbed soffit with round downlights, white diamond-lattice transom screens, deep cobalt square column with scratched white graffiti, cream aluminium window frames and stall risers. Left bay: book-filled display window, yellow vertical red-lettered booklist strip, dark narrow glazed panel, white pier with potted plant, open doorway showing wood floor, shelves and ceiling lights. Right bay: wide book display window with hanging 2x3 white poster and yellow card, dark glazed right panel, row of small cacti/succulents in white and coloured pots along the base.',
  estimated: 'Only the street frontage and a glimpse through the doorway were photographed; interior depth, side/rear walls, shelving run, counter, upper building wall and exact sign dimensions are inferred. The open glass door leaf, individual book titles, poster text, smaller signage and upper storey are simplified or omitted.',
  width: 6.8, depth: 9.2, entry: -0.48,
  eye: [0.15, 6.3, 0.075], aim: [0.1, -0.6],
  solids: [
    [-3.33, -4.65, 0.09, 4.6], [3.33, -4.65, 0.09, 4.6], [0, -9.12, 3.35, 0.10],
    [0.35, -0.04, 0.19, 0.20],
    [-2.52, -0.20, 0.76, 0.26], [-1.48, -0.16, 0.32, 0.20],
    [1.95, -0.17, 1.35, 0.22],
    [2.55, -4.9, 0.66, 3.9], [-3.02, -5.0, 0.38, 3.75],
    [0.99, -2.72, 0.24, 1.25], [-1.95, -5.35, 0.58, 0.34],
  ],
};

export function draw(b, sign) {
  const { sin, cos, PI } = Math;
  const box = (...a) => b.box(...a);
  const rod = (k, a, c, r, n = 4) => b.rod(k, a, c, r, r, n);
  const panel = (k, x, y, z, w, h) => b.quad(k,
    [x - w / 2, y, z], [x + w / 2, y, z], [x + w / 2, y + h, z], [x - w / 2, y + h, z]);

  // Palette sampled from the photographed frontage.
  const blue = '#2a4495', blueD = '#182b63', cobalt = '#16327b',
    ivory = '#f0ebdc', soffit = '#151b29', lattice = 'metal:#e9e4d3',
    creamPanel = 'plaster:#d3cebd', frame = 'metal:#dcdad0',
    glass = 'glass:#a9c4cf', darkGlass = 'glass:#22343f',
    riser = 'plaster:#e3e0d5', inside = 'plaster:#d8ccb4',
    woodF = 'wood:#8c5c38', shelf = 'wood:#7a5335', darkWood = 'wood:#4c3020',
    yellow = '#f2de48', redInk = '#bd2a25', glow = 'glow:#fff1cc';

  // Floor slab, parquet floor, threshold.
  box('stone:#8b8881', 0, -0.12, -4.5, 6.8, 0.12, 9.0);
  b.floor(woodF, 0, -4.62, 6.52, 8.86, 0.004);
  for (let i = 0; i < 26; i++)
    b.floor(i % 3 ? 'wood:#94623c' : 'wood:#805230', -3.12 + i * 0.25, -4.62, 0.247, 8.86, 0.006);
  box('stone:#67645f', -0.5, 0, -0.02, 1.36, 0.028, 0.16);

  // Interior envelope, ceiling, beams and recessed lights.
  box(inside, -3.30, 0, -4.65, 0.16, 2.56, 9.0);
  box(inside, 3.30, 0, -4.65, 0.16, 2.56, 9.0);
  box('plaster:#c9bda6', 0, 0, -9.08, 6.6, 2.56, 0.16);
  box('plaster:#e5dcc8', 0, 2.56, -4.65, 6.8, 0.10, 9.1);
  for (const z of [-1.35, -3.15, -4.95, -6.75, -8.55]) {
    box(darkWood, 0, 2.45, z, 6.5, 0.10, 0.11);
    box('#a79a82', -0.5, 2.45, z, 0.08, 0.08, 0.13);
  }
  for (const [x, z] of [[-0.45, -1.0], [-0.45, -2.55], [-0.45, -4.1],
    [-0.45, -5.65], [-0.45, -7.2], [-0.45, -8.55], [1.75, -2.3], [1.75, -5.4], [1.75, -7.9]]) {
    box('metal:#6e6555', x, 2.535, z, 0.58, 0.02, 0.27);
    box(glow, x, 2.528, z, 0.51, 0.012, 0.20);
  }

  // Upper wall above the signboard (unobserved, kept plain).
  box('plaster:#b6a996', 0, 3.58, -0.10, 6.8, 1.62, 0.26);
  box('stone:#cbc6b9', 0, 3.515, 0.0, 6.84, 0.075, 0.34);

  // Blue signboard with stiles and raised ivory lettering.
  box(blue, 0, 2.72, 0.0, 6.8, 0.795, 0.17);
  for (const x of [-1.78, 1.72]) box(blueD, x, 2.72, 0.088, 0.022, 0.795, 0.012);
  box('#1e2c55', 0, 2.70, 0.01, 6.8, 0.03, 0.19);
  sign(0, 3.105, 0.092, 6.35, 0.61, 'شرکت سهامی انتشارات خوارزمی', '', 'transparent', ivory, 0);

  // Projecting ribbed soffit with five round downlights.
  box(soffit, 0, 2.56, -0.07, 6.8, 0.15, 0.58);
  for (let i = 0; i < 4; i++)
    box('#0d1320', 0, 2.555, -0.30 + i * 0.13, 6.7, 0.012, 0.022);
  for (const x of [-2.45, -1.18, -0.15, 1.05, 2.38]) {
    b.disc('metal:#d8d2c0', x, -0.05, 2.548, 0.072, 0.072, 0.014, 10);
    b.disc('glow:#fff4d4', x, -0.05, 2.535, 0.052, 0.052, 0.008, 10);
  }

  // Side piers at the street edge.
  box('plaster:#d5d1c7', -3.34, 0, -0.16, 0.13, 2.56, 0.30);
  box('plaster:#d5d1c7', 3.34, 0, -0.16, 0.13, 2.56, 0.30);

  // Left bay: book display window (shallow illuminated showcase).
  box(riser, -2.52, 0, -0.18, 1.44, 0.29, 0.28);
  box('#ebe7dc', -2.52, 0.29, -0.12, 1.48, 0.055, 0.36);
  box('plaster:#d2c3a4', -2.52, 0.33, -1.02, 1.42, 1.72, 0.08);
  for (const x of [-3.22, -1.82]) box(frame, x, 0.33, -0.24, 0.065, 1.74, 0.13);
  box(frame, -2.52, 2.00, -0.24, 1.47, 0.075, 0.14);
  box(frame, -2.52, 0.33, -0.24, 1.47, 0.05, 0.14);
  box(glass, -2.52, 0.38, -0.305, 1.34, 1.62, 0.018);
  box('wood:#c3b292', -2.52, 0.36, -0.82, 1.36, 0.035, 0.48);
  for (const y of [0.40, 0.80, 1.19, 1.57]) {
    if (y > 0.40) box(shelf, -2.52, y - 0.035, -0.84, 1.36, 0.035, 0.48);
    const cols = ['#efe7d2', '#245a86', '#e3c84d', '#b73a2c', '#e4dfd5', '#5c3a24', '#e88632', '#2e6f63'];
    for (let i = 0; i < 6; i++) {
      const w = 0.145 + 0.025 * sin(i * 2.1 + y * 3), h = 0.19 + 0.045 * cos(i * 1.7 + y),
        x = -3.12 + i * 0.215, k = i % 4 === 2 ? 'plaster:' + cols[(i + Math.round(y * 10)) % cols.length] : cols[(i + Math.round(y * 10)) % cols.length];
      box(k, x, y, -0.60, w, h, 0.035);
      box('#f5f1e4', x, y + h * 0.68, -0.578, w * 0.7, 0.022, 0.008);
    }
  }
  // Bright yellow folded poster/item in upper left of showcase.
  box('#eed43c', -2.93, 1.60, -0.66, 0.26, 0.24, 0.025);
  box('#d7a628', -2.93, 1.66, -0.646, 0.19, 0.10, 0.01);

  // Vertical yellow booklist strip with red rules and text bars.
  box(yellow, -1.71, 0.35, -0.055, 0.18, 1.67, 0.045);
  box(redInk, -1.792, 0.36, -0.03, 0.012, 1.65, 0.012);
  box(redInk, -1.628, 0.36, -0.03, 0.012, 1.65, 0.012);
  box(redInk, -1.71, 1.96, -0.03, 0.17, 0.045, 0.012);
  for (let i = 0; i < 14; i++) {
    const y = 0.47 + i * 0.105, w = 0.105 + 0.028 * sin(i * 2.7);
    box(redInk, -1.71, y, -0.029, w, 0.026, 0.01);
    box(redInk, -1.71 + 0.015, y + 0.035, -0.029, w * 0.62, 0.014, 0.01);
  }

  // White pier with narrow dark glazed panel beside the entrance.
  box('plaster:#dedad0', -1.49, 0, -0.20, 0.62, 2.08, 0.28);
  box(frame, -1.42, 0.62, -0.045, 0.34, 0.05, 0.05);
  box(frame, -1.42, 1.94, -0.045, 0.34, 0.05, 0.05);
  for (const x of [-1.585, -1.255]) box(frame, x, 0.64, -0.045, 0.045, 1.33, 0.05);
  box(darkGlass, -1.42, 0.67, -0.062, 0.245, 1.24, 0.022);
  b.quad('glass:#b9d2db', [-1.53, 1.78, -0.038], [-1.36, 1.78, -0.038],
    [-1.45, 1.18, -0.038], [-1.52, 1.18, -0.038]);

  // Open doorway with rounded-corner style aluminium frame and interior view.
  box(frame, -1.18, 0, -0.16, 0.065, 2.08, 0.20);
  box(frame, 0.18, 0, -0.16, 0.065, 2.08, 0.20);
  box(frame, -0.5, 1.985, -0.16, 1.425, 0.095, 0.20);
  box('metal:#b7b4aa', -0.5, 2.03, -0.05, 1.30, 0.035, 0.16);
  // Open glass leaf folded back against the inside left jamb.
  box(frame, -1.112, 0.06, -0.72, 0.035, 1.92, 0.92);
  box(glass, -1.092, 0.14, -0.72, 0.018, 1.76, 0.80);
  box('metal:#8f8c82', -1.13, 1.02, -0.30, 0.025, 0.16, 0.025);

  // Right bay: wide display window and stall riser.
  box(riser, 1.95, 0, -0.17, 2.70, 0.40, 0.25);
  for (const y of [0.13, 0.27]) box('#c4c1b5', 1.95, y, -0.041, 2.64, 0.010, 0.012);
  box('#ebe7dc', 1.95, 0.40, -0.10, 2.72, 0.045, 0.34);
  // Main window frame and glass.
  for (const x of [0.615, 2.555]) box(frame, x, 0.44, -0.24, 0.075, 1.62, 0.14);
  box(frame, 1.585, 2.00, -0.24, 2.015, 0.08, 0.15);
  box(frame, 1.585, 0.44, -0.24, 2.015, 0.05, 0.15);
  box(glass, 1.585, 0.47, -0.315, 1.86, 1.53, 0.018);
  // Slim corner fillets suggesting the rounded aluminium inner corners.
  for (const [x, s] of [[0.69, 1], [2.48, -1]])
    b.quad(frame, [x, 1.93, -0.30], [x + 0.055 * s, 1.93, -0.30],
      [x + 0.055 * s, 1.985, -0.30], [x, 1.985, -0.30]);
  // Far-right glazed panel.
  box(frame, 2.61, 0.44, -0.24, 0.085, 1.62, 0.14);
  box(frame, 3.31, 0.44, -0.24, 0.075, 1.62, 0.14);
  box('metal:#a8a59c', 2.96, 2.00, -0.24, 0.72, 0.08, 0.15);
  box(darkGlass, 2.96, 0.47, -0.315, 0.64, 1.53, 0.018);

  // Right display window contents: tiered face-out books, poster and card.
  box('wood:#c8b596', 1.585, 0.42, -1.18, 1.80, 0.04, 0.72);
  box('plaster:#c6b490', 1.585, 0.44, -1.56, 1.82, 1.56, 0.06);
  const covers = ['#e9e1cc', '#f4f0e3', '#2c5d88', '#d88a2f', '#1f3a67',
    '#b6362d', '#e3c64a', '#3b7a66', '#6f3d2b', '#c9d5d9', '#e3a05b', '#26303a'];
  for (let row = 0; row < 4; row++) {
    const y = 0.46 + row * 0.36;
    box(shelf, 1.585, y - 0.028, -1.12, 1.80, 0.028, 0.52);
    for (let i = 0; i < 10; i++) {
      const w = 0.135 + 0.028 * sin(i * 1.9 + row * 2.3),
        h = 0.22 + 0.055 * cos(i * 1.3 + row),
        x = 0.74 + i * 0.175;
      const k = 'plaster:' + covers[(i * 3 + row * 5) % covers.length];
      box(k, x, y, -0.90, w, h, 0.035);
      box('#f3eedf', x, y + h * 0.62, -0.879, w * 0.66, 0.025, 0.008);
      box('#3a342d', x - w * 0.15, y + h * 0.78, -0.879, w * 0.35, 0.016, 0.008);
    }
  }
  // Hanging white 2x3 book-cover poster behind the main glass.
  box('metal:#8b8780', 1.28, 2.19, -0.58, 0.012, 0.14, 0.012);
  box('#f6f3e8', 1.28, 1.52, -0.56, 0.58, 0.68, 0.028);
  const posterCols = ['#dce8ec', '#315283', '#e9e5d8', '#b46a36', '#d2b14a', '#6b8f7e'];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) {
    const i = r * 2 + c, x = 1.155 + c * 0.25, y = 1.99 - r * 0.195;
    box(posterCols[i], x, y, -0.541, 0.17, 0.14, 0.012);
    box('#f2eee0', x, y + 0.10, -0.533, 0.13, 0.018, 0.008);
    box('#3d3a32', x, y + 0.005, -0.531, 0.10, 0.028, 0.006);
  }
  // Yellow card and a small dark lantern frame in the window.
  box('#e2c33f', 2.16, 0.99, -0.86, 0.24, 0.25, 0.022);
  box('#3b3528', 2.16, 1.08, -0.847, 0.17, 0.025, 0.008);
  box('#3b3528', 2.16, 1.02, -0.847, 0.14, 0.020, 0.008);
  box('#24211e', 2.05, 1.35, -0.80, 0.035, 0.34, 0.035);
  box('#24211e', 2.05, 1.69, -0.80, 0.24, 0.04, 0.04);
  // Far-right panel interior: dark wood shelves and warm lamp glow.
  box('wood:#5f4128', 2.96, 0.44, -1.0, 0.60, 1.80, 0.06);
  for (const y of [0.82, 1.20, 1.58]) {
    box(shelf, 2.96, y, -0.72, 0.56, 0.035, 0.34);
    for (let i = 0; i < 4; i++)
      box('plaster:' + covers[(i * 2 + Math.round(y * 5)) % covers.length],
        2.74 + i * 0.145, y + 0.04, -0.62, 0.10, 0.19, 0.035);
  }
  box(glow, 2.96, 2.16, -0.50, 0.42, 0.035, 0.16);

  // Diamond lattice transom screens with light field and dark open top row.
  function latticeSpan(x0, x1) {
    const w = x1 - x0, cx = (x0 + x1) / 2, y0 = 2.075, y1 = 2.55;
    box('#2a2a2c', cx, 2.40, -0.20, w, y1 - 2.40, 0.05);
    box(creamPanel, cx, y0, -0.20, w, 2.40 - y0, 0.055);
    box('#d8d3c2', cx, y1 - 0.045, -0.07, w, 0.055, 0.07);
    box('#d8d3c2', cx, y0 - 0.015, -0.07, w, 0.055, 0.07);
    box('#c9c3b2', cx, 2.40, -0.07, w, 0.028, 0.045);
    for (const x of [x0 + 0.03, x1 - 0.03]) box(lattice, x, y0, -0.06, 0.055, y1 - y0, 0.055);
    const m = 0.86, dx = 0.166, z = -0.085;
    for (const dir of [1, -1]) {
      const startMin = dir === 1 ? x0 : x1;
      for (let k = -Math.ceil(13); k < 14; k++) {
        const xs = x0 - 1.2 + k * dx;
        const p = t => [xs + t * dir, y0 + m * t, z];
        const ta = Math.max(0, dir === 1 ? (x0 - xs) : (xs - x1));
        const tb = Math.min((y1 - y0) / m, dir === 1 ? (x1 - xs) : (xs - x0));
        if (tb - ta > 0.035) rod(lattice, p(ta), p(tb), 0.009, 4);
      }
    }
    // Small white junction box and an orange sticker on the lower lattice edge.
    box('#ebe7d8', x0 + 0.22, 2.30, -0.045, 0.11, 0.075, 0.06);
    box('#d88c35', cx + 0.55, 2.08, -0.035, 0.11, 0.035, 0.008);
  }
  latticeSpan(-3.24, 0.17);
  latticeSpan(0.53, 3.30);

  // Deep cobalt square column with scratched white graffiti and small plaque.
  box(cobalt, 0.35, 0, -0.04, 0.34, 2.56, 0.30);
  box('#10265c', 0.35, 0, 0.0, 0.35, 0.11, 0.31);
  const tag = [[0.24, 1.52], [0.32, 1.42], [0.26, 1.32], [0.41, 1.26],
    [0.33, 1.14], [0.44, 1.02], [0.30, 0.94], [0.38, 0.82], [0.25, 0.72], [0.34, 0.62]];
  for (let i = 1; i < tag.length; i++) rod('#dfe5f0', [tag[i - 1][0], tag[i - 1][1], 0.112],
    [tag[i][0], tag[i][1], 0.112], 0.006, 4);
  for (const [a, c] of [[[.28, 1.38], [.43, 1.46]], [[.31, 1.18], [.44, 1.24]],
    [[.29, 0.98], [.43, 1.08]], [[.27, 0.78], [.40, 0.78]]])
    rod('#cfd8e6', [a[0], a[1], 0.113], [c[0], c[1], 0.113], 0.005, 4);
  box('#d7d0bc', 0.27, 1.94, 0.113, 0.075, 0.045, 0.012);
  box('#e8e5dc', 0.37, 2.34, 0.112, 0.085, 0.032, 0.010);

  // Row of small potted cacti and succulents along the right window base.
  const potCols = ['#b63830', '#e5e1d6', '#e5e1d6', '#d8d5ca', '#3e7b5e',
    '#e8e4da', '#e0ddd2', '#dc5c63', '#b73531', '#3d3a35', '#d7a52f', '#dcd8ce'];
  for (let i = 0; i < 12; i++) {
    const x = 0.70 + i * 0.165, r = 0.043 + 0.012 * sin(i * 1.7),
      h = 0.095 + 0.025 * cos(i * 2.1), z = 0.005 + 0.01 * sin(i * 3);
    b.lathe('plaster:' + potCols[i], x, z, 0, [[r * 0.7, 0], [r, 0.018], [r * 0.92, h], [r * 0.82, h]], 9);
    b.disc('#3b2b20', x, z, h - 0.006, r * 0.78, r * 0.78, 0.006, 8);
    const kind = i % 5;
    if (kind === 0) b.rod('#3e6a42', [x, h, z], [x, h + 0.17, z], 0.022, 0.020, 7);
    else if (kind === 1) b.ball('#49774a', x, h + 0.05, z, 0.048, 0.060, 0.048, 8);
    else if (kind === 2) {
      b.rod('#39643d', [x, h, z], [x + 0.015, h + 0.11, z], 0.018, 0.016, 6);
      b.rod('#39643d', [x, h + 0.05, z], [x + 0.06, h + 0.09, z], 0.015, 0.014, 6);
    } else if (kind === 3) {
      for (let j = 0; j < 5; j++) {
        const a = j * 1.257;
        rod('#527c49', [x, h, z], [x + 0.05 * cos(a), h + 0.07 + 0.02 * (j % 2), z + 0.05 * sin(a)], 0.014, 0.010, 5);
      }
    } else b.lathe('#426b40', x, z, h, [[0, 0], [0.038, 0.02], [0.030, 0.085], [0, 0.10]], 7);
  }
  // Terracotta pot with small leafy plant left of the doorway.
  b.lathe('stone:#9c4d37', -1.31, 0.04, 0, [[0.055, 0], [0.078, 0.025], [0.082, 0.135], [0.068, 0.135]], 10);
  b.disc('#3a2b20', -1.31, 0.04, 0.129, 0.064, 0.064, 0.006, 8);
  rod('#533c2a', [-1.31, 0.13, 0.04], [-1.33, 0.72, 0.04], 0.012, 0.009, 5);
  rod('#533c2a', [-1.33, 0.55, 0.04], [-1.22, 0.78, 0.04], 0.008, 0.006, 5);
  for (let i = 0; i < 12; i++) {
    const t = i / 11, y = 0.66 + 0.34 * t,
      x = -1.33 + 0.14 * sin(i * 2.2) * (0.5 + t * 0.6),
      zz = 0.04 + 0.10 * cos(i * 1.7), sc = 0.05 + 0.02 * sin(i);
    b.ball(i % 3 ? '#2f5134' : '#3d6740', x, y, zz, sc * 1.25, sc * 0.42, sc, 7);
  }
  // White pot with taller plant at far right edge.
  b.lathe('plaster:#e2dfd4', 3.14, 0.01, 0, [[0.04, 0], [0.062, 0.02], [0.065, 0.15], [0.054, 0.15]], 9);
  rod('#406b42', [3.14, 0.15, 0.01], [3.16, 0.62, 0.01], 0.016, 0.012, 6);
  for (let i = 0; i < 7; i++)
    b.ball('#3f6c43', 3.16 + 0.07 * sin(i * 2), 0.42 + i * 0.035, 0.01 + 0.07 * cos(i * 1.6), 0.040, 0.018, 0.030, 6);

  // Interior bookshelves: right wall run, doorway-right island, left wall and rear.
  function bookRow(x, y, z, len, horizontal, seed) {
    const n = Math.floor(len / 0.092);
    for (let i = 0; i < n; i++) {
      const w = 0.062 + 0.018 * sin(i * 1.7 + seed), h = 0.20 + 0.085 * cos(i * 2.3 + seed),
        off = -len / 2 + (i + 0.5) * (len / n),
        k = 'plaster:' + covers[(i * 5 + seed * 7) % covers.length];
      if (horizontal) box(k, x + 0.13, y + 0.01, z + off, 0.045, h, w);
      else box(k, x + off, y + 0.01, z + 0.02, w, h, 0.045);
    }
  }
  // Right wall shelves (facing the aisle) x=2.55, z from -1.4 to -8.6.
  box(shelf, 3.12, 0, -4.85, 0.16, 2.35, 7.5);
  for (let j = 0; j < 5; j++) {
    const y = 0.32 + j * 0.42;
    box(darkWood, 2.80, y - 0.035, -4.9, 0.44, 0.035, 7.44);
    bookRow(2.78, y, -4.9, 7.30, true, 3 + j);
  }
  for (const z of [-1.30, -2.62, -3.94, -5.26, -6.58, -7.90, -8.60])
    box(darkWood, 2.80, 0, z, 0.44, 2.33, 0.055);
  // Island shelf immediately right of the doorway interior (seen through the door).
  box(darkWood, 1.01, 0, -2.72, 0.42, 2.22, 2.48);
  for (const y of [0.34, 0.76, 1.18, 1.60, 2.02]) {
    if (y > 0.34) box(shelf, 0.82, y - 0.03, -2.72, 0.38, 0.03, 2.40);
    for (let i = 0; i < 9; i++) {
      const z = -1.60 - i * 0.245, w = 0.048 + 0.016 * sin(i * 1.8 + y),
        h = 0.21 + 0.075 * cos(i * 2.2 + y * 3);
      box('plaster:' + covers[(i * 3 + Math.round(y * 9)) % covers.length],
        0.80, y + 0.005, z, 0.045, h, w);
    }
  }
  // Left wall shelves.
  box(shelf, -3.04, 0, -5.05, 0.22, 2.34, 7.4);
  for (let j = 0; j < 5; j++) {
    const y = 0.33 + j * 0.41;
    box(darkWood, -2.82, y - 0.03, -5.05, 0.36, 0.03, 7.34);
    for (let i = 0; i < 62; i++) {
      const z = -1.48 - i * 0.115, w = 0.072 + 0.018 * sin(i * 1.6 + j),
        h = 0.20 + 0.07 * cos(i * 2.4 + j * 2);
      box('plaster:' + covers[(i * 7 + j * 3) % covers.length],
        -2.76, y, z, 0.045, h, w);
    }
  }
  // Rear wall shelves facing the entrance.
  box(darkWood, 0, 0, -8.90, 5.6, 2.45, 0.20);
  for (let j = 0; j < 5; j++) {
    const y = 0.32 + j * 0.42;
    box(shelf, 0, y - 0.03, -8.74, 5.44, 0.03, 0.30);
    for (let i = 0; i < 57; i++) {
      const x = -2.68 + i * 0.095, w = 0.058 + 0.016 * sin(i * 1.5 + j),
        h = 0.20 + 0.08 * cos(i * 2.1 + j);
      box('plaster:' + covers[(i * 3 + j * 5) % covers.length],
        x, y, -8.65, w, h, 0.045);
    }
  }
  for (const x of [-2.72, -1.36, 0, 1.36, 2.72]) box(darkWood, x, 0, -8.65, 0.055, 2.45, 0.26);

  // Simple wooden counter with stacked books on the left side of the aisle.
  box('wood:#8b5e38', -1.95, 0.92, -5.35, 1.10, 0.055, 0.62);
  box('wood:#6f4a2d', -1.95, 0, -5.35, 1.02, 0.92, 0.54);
  box(darkWood, -1.95, 0.975, -5.52, 0.86, 0.16, 0.08);
  for (let i = 0; i < 4; i++)
    box('plaster:' + covers[(i * 2 + 1) % covers.length], -2.25 + i * 0.18, 0.98, -5.30, 0.16, 0.045, 0.22);
}
