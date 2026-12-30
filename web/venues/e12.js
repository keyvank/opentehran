// Chatr Book Store (انتشارات چتر), Enghelab St, Tehran.
// Facade study from the single verified Balad street photograph from
// target/refs/e12/chatr-preview.jpg (poi_photo-93963 / 100930.jpg), viewed
// with logged crops crop-logo/shop/fascia/plinth/neighbor-left.
export const venue = {
  name: 'Chatr Book Store',
  fa: 'انتشارات چتر',
  photos: [
    'https://balad.ir/p/2FDGpl8HTzlNsx/gallery', // poi_photo-93963 (100930.jpg), the one street view available on Balad
  ],
  observed: 'Balad listing کتاب‌فروشی چتر (2FDGpl8HTzlNsx, 51.395103, 35.700757, 27 m from the roster pin) describes the shop on Enghelab St opposite the university between Fakhr Razi and 12 Farvardin, no. 1286, matching roster e12 on the same Enghelab publishers row. The single street photograph shows the recognizable frontage: a tall, windowless upper wall of narrow horizontal brown lap siding carrying a large sculptural cream umbrella with dark ribs, blue falling rain dashes, a long pale straight handle, a bright blue veined leaf on the handle, a weathered gold Persian چتر script, raised sky-blue Chatr lettering and three small yellow pips; a projecting dark eave and mullioned green-tinted transom band over a dark fascias/header; below, a dark-framed bookshop with a left display window on a red-brown brick plinth with a green tile accent, warm wood shelving and face-out books, a recessed dark door opening, a right display window behind a dense potted broadleaf shrub, a red-brown brick pier, and a closed light-grey horizontal roller shutter at the right edge. At far left is the cream classical neighbour wall with horizontal rustication, a moulded cornice, a green downpipe and a blue window AC in a white cage; on the pavement sit stacked plastic-wrapped book bundles and a dark bin.',
  estimated: 'Only one exterior photo was available, dated about six years before retrieval; the current paint, shutter state and interior are unverified. The photo is taken from the street at an angle with a car, street tree and motorcycle in the foreground, so exact lot width, total height, facade depth, door leaf and interior depth/plan are inferred from the sign scale and adjacent Enghelab frontages. The centre/right entrance and its glazed leaf are hidden behind the shrub and reconstructed as a recessed open doorway into an inferred warm bookshop hall with shelves and tables; individual book titles, deeper rooms, rear shelves and ceiling are invented plausibly. The right shutter bay is cut off by the photo edge and shortened. Lettering is rendered with the available font rather than exact hand-painted glyphs; foreground car/tree/motorcycle and street paving are omitted.',
  width: 7.4, depth: 8.6, entry: 0.02,
  eye: [-0.15, 8.2, 0.14], aim: [-0.12, -0.2],
  solids: [
    [-3.44, -4.3, 0.26, 4.3], [-3.12, -4.3, 0.08, 4.3], [3.62, -4.3, 0.08, 4.3],
    [0.24, -8.42, 3.45, 0.09],
    [-3.05, -0.10, 0.13, 0.15],
    [-1.84, -0.16, 1.06, 0.17], [1.685, -0.16, 0.87, 0.17],
    [2.74, -0.10, 0.20, 0.16], [3.32, -0.10, 0.38, 0.16],
    [0.60, -0.88, 0.03, 0.55],
    [-2.25, 0.26, 0.56, 0.17], [1.55, 0.32, 0.26, 0.22], [3.22, 0.30, 0.17, 0.15],
    [2.45, 0.16, 0.18, 0.14],
    [-2.78, -4.15, 0.28, 2.85], [3.36, -4.05, 0.28, 2.75],
    [-1.65, -3.0, 0.55, 1.05], [1.35, -4.2, 0.48, 1.02],
    [-1.65, -5.95, 0.58, 0.95], [1.25, -6.75, 0.58, 0.78],
    [0.24, -8.12, 2.85, 0.24],
  ],
};

export function draw(b, sign) {
  const { sin, cos, PI } = Math;
  const box = (...a) => b.box(...a);
  const floor = (...a) => b.floor(...a);
  const quad = (...a) => b.quad(...a);
  const rod = (k, a, c, r, r2 = r, n = 6) => b.rod(k, a, c, r, r2, n);
  const panel = (k, x, y, z, w, h) => quad(k,
    [x - w / 2, y, z], [x + w / 2, y, z],
    [x + w / 2, y + h, z], [x - w / 2, y + h, z]);

  const H = 3.12, ROOM = 2.92;
  const frame = 'metal:#262321', dark = 'wood:#2c2623';
  const siding = ['wood:#6f574e', 'wood:#6b534b', 'wood:#745b51', 'wood:#69514a', 'wood:#715850'];
  const covers = ['#efe7d2', '#f3efe4', '#b3382e', '#2d5f89', '#dfb93f',
    '#3c7a67', '#26313a', '#d98531', '#8e3b5a', '#c9dbe0', '#e8ddc4', '#5a4630'];

  // Slab, interior wood floor, threshold and narrow pavement apron.
  box('stone:#77746c', 0, -0.14, -4.3, 7.4, 0.14, 8.6);
  for (let i = 0; i < 17; i++)
    floor(['wood:#7b5233', 'wood:#855a38', 'wood:#724a2d', 'wood:#8a5f3c'][i % 4],
      -3.17 + i * 0.405, -4.23, 0.402, 8.35, 0.005);
  floor('stone:#929088', 0, 0.32, 7.4, 0.64, 0.001);
  for (let x = -3.4; x < 3.7; x += 0.72)
    floor('stone:#7b7972', x, 0.32, 0.012, 0.64, 0.002);
  box('stone:#8d8a81', 0.02, 0.001, 0.01, 1.32, 0.022, 0.14);
  box('fabric:#332d28', 0.02, 0.006, -0.62, 1.12, 0.008, 0.62);

  // Shell: interior walls, ceiling slab/beams, upper backing wall and parapet.
  box('plaster:#bfb094', -3.12, 0, -4.3, 0.16, ROOM, 8.4);
  box('plaster:#bfb094', 3.62, 0, -4.3, 0.16, ROOM, 8.4);
  box('plaster:#b7a889', 0.25, 0, -8.42, 6.9, ROOM, 0.16);
  box('plaster:#d8cdb8', 0, ROOM, -4.3, 7.4, 0.20, 8.6);
  for (const z of [-1.35, -3.15, -4.95, -6.75]) {
    box('wood:#5a3c26', 0.25, 2.82, z, 6.65, 0.09, 0.12);
    for (const x of [-2.5, -0.8, 1.0, 2.7]) box('metal:#6e6555', x, 2.855, z, 0.09, 0.05, 0.16);
  }
  box('wood:#3d302b', 0, H, -0.10, 7.4, 4.36, 0.20);
  for (let i = 0; i < 40; i++)
    box(siding[(i * 7 + i * i) % siding.length], 0, H + i * 0.109, -0.002, 7.4, 0.094, 0.036);
  box('stone:#cfc8bb', 0, 7.48, -0.04, 7.46, 0.12, 0.30);
  box('metal:#77756f', 0, 7.60, -0.04, 7.50, 0.035, 0.34);
  // Roof antennae glimpsed above the parapet in the source.
  rod('metal:#5c5c58', [0.5, 7.62, -0.55], [0.5, 8.25, -0.55], 0.014, 0.009, 5);
  rod('metal:#5c5c58', [0.1, 8.12, -0.55], [0.9, 8.12, -0.55], 0.010, 0.007, 4);
  rod('metal:#5c5c58', [0.2, 8.00, -0.55], [0.8, 8.00, -0.55], 0.010, 0.007, 4);
  box('metal:#4c4b48', -1.3, 7.62, -0.65, 0.55, 0.34, 0.45);

  // Left cream classical neighbour edge, cornice, downpipe and caged AC unit.
  box('plaster:#ddd5c5', -3.44, 0, -0.08, 0.52, 7.6, 0.22);
  for (let y = 0.34; y < 4.1; y += 0.34)
    box('plaster:#b7afa0', -3.44, y, 0.032, 0.51, 0.022, 0.012);
  box('stone:#cfc7b6', -3.43, 4.28, 0.03, 0.62, 0.16, 0.28);
  box('stone:#ddd6c4', -3.43, 4.44, 0.03, 0.66, 0.10, 0.34);
  box('stone:#c5bdab', -3.43, 4.54, 0.03, 0.58, 0.12, 0.26);
  box('stone:#d8d1c0', -3.43, 6.10, 0.03, 0.62, 0.12, 0.30);
  rod('metal:#2c6a4d', [-3.22, 0.03, 0.17], [-3.22, 3.95, 0.17], 0.038, 0.038, 7);
  // Blue window AC, dark grille, white protective cage and shelf bracket.
  box('metal:#4d9aa3', -3.43, 2.36, 0.24, 0.42, 0.50, 0.25);
  box('metal:#d9dedb', -3.43, 2.54, 0.372, 0.27, 0.22, 0.012);
  for (let i = 0; i < 5; i++)
    box('metal:#27464d', -3.43, 2.57 + i * 0.036, 0.381, 0.23, 0.014, 0.008);
  for (const x of [-3.67, -3.19]) {
    box('metal:#e2e1d8', x, 2.32, 0.37, 0.025, 0.61, 0.025);
    box('metal:#e2e1d8', x, 2.32, 0.16, 0.025, 0.025, 0.42);
  }
  for (const y of [2.32, 2.61, 2.92])
    box('metal:#e2e1d8', -3.43, y, 0.37, 0.51, 0.022, 0.022);
  for (const z of [0.22, 0.34]) box('metal:#e2e1d8', -3.43, 2.31, z, 0.50, 0.022, 0.022);
  box('metal:#c8c8be', -3.43, 2.26, 0.20, 0.54, 0.05, 0.36);

  // Left cream rusticated jamb of the bookshop.
  box('plaster:#ddd7c9', -3.05, 0, 0.02, 0.26, H, 0.20);
  for (let y = 0.30; y < H; y += 0.31)
    box('plaster:#b8b2a4', -3.05, y, 0.125, 0.25, 0.022, 0.012);
  box('stone:#9c978b', -3.05, 0, 0.08, 0.27, 0.15, 0.10);

  // Storefront header, projecting dark eave, green transom strip and trim.
  box('metal:#242220', 0.26, 2.96, 0.02, 6.88, 0.18, 0.42);
  box('metal:#3c3833', 0.26, 2.93, 0.02, 6.90, 0.035, 0.45);
  box(dark, 0.26, 2.34, -0.01, 6.88, 0.34, 0.28);
  box('metal:#6e5b3a', 0.26, 2.645, 0.132, 6.84, 0.018, 0.02);
  box('metal:#1d1b1a', 0.26, 2.34, 0.132, 6.88, 0.035, 0.025);
  box('glass:#3f5049', -0.17, 2.68, -0.06, 5.50, 0.26, 0.025);
  for (const x of [-2.95, -2.15, -1.35, -0.80, -0.62, 0.02, 0.66, 0.82, 1.69, 2.55])
    box(frame, x, 2.67, -0.02, 0.055, 0.30, 0.12);
  box(frame, -0.18, 2.94, -0.02, 5.58, 0.045, 0.12);
  box(frame, -0.18, 2.665, -0.02, 5.58, 0.035, 0.12);
  box('metal:#34312e', 3.32, 2.68, -0.04, 0.74, 0.28, 0.12);

  // Display cabinets behind the two windows (warm wood shelves, face-out books).
  function windowBay(x0, x1, sill, top, shelfYs, variant) {
    const w = x1 - x0, cx = (x0 + x1) / 2;
    box('brick:#824735', cx, 0, -0.04, w, sill, 0.22);
    box('brick:#6d3a2c', cx, 0, 0.055, w, 0.14, 0.035);
    box('stone:#a8a294', cx, sill, 0.03, w + 0.08, 0.06, 0.32);
    if (variant === 0) box('tile:#4b8b6d', x0 + 0.58, sill - 0.14, 0.081, 0.34, 0.075, 0.02);
    box(frame, x0 + 0.035, sill + 0.04, 0.0, 0.075, top - sill - 0.04, 0.20);
    box(frame, x1 - 0.035, sill + 0.04, 0.0, 0.075, top - sill - 0.04, 0.20);
    box(frame, cx, sill + 0.04, 0.0, w, 0.055, 0.18);
    box(frame, cx, top, 0.0, w, 0.075, 0.20);
    if (variant === 0) box(frame, cx, sill + 0.09, 0.0, 0.045, top - sill - 0.14, 0.16);
    panel('glass:#a7c0ba', cx, sill + 0.09, -0.055, w - 0.12, top - sill - 0.12);
    // Cabinet box visible through the glazing.
    box('wood:#7d4f2f', cx, sill + 0.05, -1.02, w - 0.10, top - sill - 0.05, 0.05);
    for (const x of [x0 + 0.15, x1 - 0.15])
      box('wood:#6f462b', x, sill + 0.05, -0.74, 0.065, top - sill - 0.02, 0.34);
    for (const y of shelfYs) {
      box('wood:#8a5b36', cx, y, -0.76, w - 0.18, 0.038, 0.34);
      box('glow:#ffe0a4', cx, y + 0.30, -0.60, w - 0.30, 0.014, 0.025);
    }
    // Face-out covers and spine blocks on each shelf.
    for (let r = 0; r < shelfYs.length; r++) {
      const y = shelfYs[r] + 0.04;
      const cols = Math.max(5, Math.floor((w - 0.3) / 0.195));
      for (let i = 0; i < cols; i++) {
        const bw = 0.145 + 0.032 * sin(i * 2.1 + r * 1.7 + variant);
        const bh = 0.17 + 0.055 * cos(i * 1.5 + r * 2.2 + variant);
        const bx = x0 + 0.22 + i * ((w - 0.44) / Math.max(1, cols - 1));
        const k = covers[(i * 3 + r * 5 + variant * 4) % covers.length];
        box(k, bx, y, -0.63, bw, bh, 0.036);
        box('#f5f1e4', bx, y + bh * 0.66, -0.608, bw * 0.72, 0.022, 0.008);
        box('#3c372f', bx - bw * 0.12, y + bh * 0.79, -0.608, bw * 0.38, 0.016, 0.008);
      }
    }
    // Ledge stacks at the foot of the window.
    for (let i = 0; i < 4; i++) {
      const bx = x0 + 0.30 + i * ((w - 0.60) / 3);
      box(covers[(i * 2 + variant + 2) % covers.length], bx, sill + 0.06, -0.48, 0.30, 0.055 + (i % 2) * 0.02, 0.20);
      box('#e7e2d0', bx + 0.02, sill + 0.115 + (i % 2) * 0.02, -0.47, 0.24, 0.025, 0.17);
    }
  }
  windowBay(-2.88, -0.80, 0.62, 2.28, [0.70, 1.06, 1.42, 1.78, 2.08], 0);
  windowBay(0.82, 2.55, 0.58, 2.28, [0.66, 1.00, 1.34, 1.68, 1.98], 1);

  // Door posts, threshold, open glazed leaf folded inward to the right.
  box(frame, -0.72, 0, 0.0, 0.16, 2.34, 0.24);
  box(frame, 0.74, 0, 0.0, 0.14, 2.34, 0.24);
  box(frame, 0.02, 2.28, 0.0, 1.34, 0.10, 0.24);
  box(frame, 0.60, 0.03, -0.84, 0.045, 2.20, 1.18);
  box(frame, 0.60, 0.03, -0.28, 0.055, 2.20, 0.055);
  box(frame, 0.60, 0.03, -1.40, 0.055, 2.20, 0.055);
  box(frame, 0.60, 2.15, -0.84, 0.055, 0.08, 1.18);
  box(frame, 0.60, 0.85, -0.84, 0.040, 0.055, 1.10);
  box('glass:#9fb9b6', 0.60, 0.10, -0.84, 0.018, 2.02, 1.06);
  rod('metal:#b9b6aa', [0.565, 0.96, -1.27], [0.565, 1.55, -1.27], 0.016, 0.016, 6);

  // Red-brown brick pier and light-grey horizontal roller shutter on the right.
  box('brick:#844937', 2.74, 0, -0.03, 0.38, 2.36, 0.24);
  box('metal:#3a3632', 2.94, 0, 0.0, 0.055, 2.36, 0.26);
  box('metal:#3b3b3a', 3.32, 0, -0.05, 0.76, 2.36, 0.16);
  for (let i = 0; i < 22; i++)
    box(i % 4 === 0 ? 'metal:#d2d4d1' : 'metal:#c6c9c6', 3.32, 0.02 + i * 0.106, -0.005, 0.70, 0.088, 0.045);
  for (const x of [2.98, 3.66]) box('metal:#999d9b', x, 0, 0.02, 0.05, 2.36, 0.10);
  box('metal:#8c908e', 3.32, 0, 0.045, 0.70, 0.075, 0.032);
  box('metal:#c9b34a', 2.60, 1.28, 0.096, 0.12, 0.08, 0.012);

  // Sculptural umbrella logo, rain dashes, leaf, gold script and Chatr lettering.
  const lx = -0.08, zL = 0.046, halfW = 0.87;
  const yTop = u => 5.73 - 0.69 * u * u;
  const yBot = u => 5.04 + 0.10 * Math.sin(PI * ((((u + 1) * 2) % 1 + 1) % 1));
  for (let p = 0; p < 4; p++) {
    const u0 = -1 + p * 0.5, u1 = u0 + 0.5, k = p % 2 ? '#e0cda5' : '#ead9b2';
    for (let j = 0; j < 4; j++) {
      const a = u0 + (u1 - u0) * j / 4, c = u0 + (u1 - u0) * (j + 1) / 4;
      const za = zL + (p % 2) * 0.006;
      quad(k, [lx + a * halfW, yBot(a), za], [lx + c * halfW, yBot(c), za],
        [lx + c * halfW, yTop(c), za], [lx + a * halfW, yTop(a), za]);
    }
  }
  for (let k = 0; k < 5; k++) {
    const u = -1 + k * 0.5;
    rod('metal:#8a705a', [lx, yTop(0) - 0.01, zL + 0.014],
      [lx + u * halfW, yBot(u) + 0.015, zL + 0.014], 0.010, 0.007, 5);
  }
  rod('wood:#e7d3aa', [lx, 5.08, zL + 0.012], [lx, 3.985, zL + 0.012], 0.024, 0.018, 8);
  rod('metal:#c2aa6b', [lx, 5.05, zL + 0.012], [lx, 4.98, zL + 0.012], 0.028, 0.028, 7);
  // Blue raindrops, eleven dashes each side, falling below the scallops.
  for (const side of [-1, 1]) for (let i = 0; i < 11; i++) {
    const u = side * (0.16 + (i % 4) * 0.18);
    const y = 4.93 - Math.floor(i / 4) * 0.11 - (i % 2) * 0.025;
    const x = lx + u * halfW;
    rod('metal:#4b9cc2', [x - 0.025, y + 0.035, zL + 0.004], [x + 0.025, y - 0.035, zL + 0.004], 0.015, 0.011, 5);
  }
  // Bright blue veined leaf attached to the handle.
  const lb = [lx + 0.02, 4.60, zL + 0.014], lt = [lx + 0.42, 4.96, zL + 0.014];
  const ldx = lt[0] - lb[0], ldy = lt[1] - lb[1], llen = Math.hypot(ldx, ldy);
  const nrm = [-ldy / llen, ldx / llen];
  const leafP = (t, w) => [lb[0] + ldx * t + nrm[0] * w, lb[1] + ldy * t + nrm[1] * w, zL + 0.016];
  const lw = t => 0.115 * Math.pow(Math.sin(PI * Math.max(0.001, Math.min(0.999, t))), 0.72);
  for (let i = 0; i < 9; i++) {
    const a = i / 9, c = (i + 1) / 9;
    quad('#4ba7d0', leafP(a, lw(a)), leafP(a, -lw(a)), leafP(c, -lw(c)), leafP(c, lw(c)));
  }
  rod('metal:#1d4d66', leafP(0, 0), leafP(1, 0), 0.007, 0.004, 5);
  for (let i = 1; i <= 5; i++) {
    const t = i / 6.5;
    for (const s of [-1, 1])
      rod('metal:#1d4d66', leafP(t, 0), leafP(t + 0.10, s * lw(t + 0.04) * 0.82), 0.0045, 0.003, 4);
  }
  // Weathered gold Persian lettering, small patina blobs, English name and yellow pips.
  sign(lx - 0.02, 3.82, 0.078, 1.27, 0.36, 'چتر', '', 'transparent', '#b4974b', 0);
  for (const [dx, y, r] of [[-0.56, 3.83, 0.042], [-0.42, 3.97, 0.030], [0.44, 3.86, 0.036], [0.10, 3.99, 0.034]])
    b.ball('metal:#a88f4a', lx + dx, y, zL + 0.02, r, r * 0.65, 0.022, 8);
  sign(lx, 3.47, 0.078, 1.02, 0.28, '', 'Chatr', 'transparent', '#4b93b6', 0);
  for (const [dx, y, r, k] of [[0.53, 3.54, 0.046, '#d9c56d'], [0.52, 3.43, 0.040, '#e5d796'], [0.61, 3.45, 0.044, '#cfbd66']])
    b.ball(k, lx + dx, y, zL + 0.018, r, r, 0.022, 8);

  // Interior bookshop hall: wall bookcases, tables, pendant lamps.
  const shefL = [0.38, 0.76, 1.14, 1.52, 1.90, 2.26];
  box('wood:#5c3e28', -2.99, 0, -4.15, 0.055, 2.45, 5.65);
  for (const y of shefL) {
    box('wood:#845934', -2.84, y, -4.15, 0.34, 0.04, 5.62);
    if (y > 2.0) continue;
    let z = -1.42, n = 0;
    while (z > -6.84 && n < 58) {
      const bw = 0.038 + 0.024 * Math.abs(sin(n * 1.7 + y * 2.3));
      const bh = 0.16 + 0.075 * Math.abs(cos(n * 0.93 + y));
      if ((n + Math.round(y * 10)) % 15 === 0) { z -= 0.11; n++; continue; }
      box(covers[(n * 3 + Math.round(y * 11)) % covers.length], -2.82, y + 0.045, z, 0.17, bh, bw);
      z -= bw + 0.008; n++;
    }
  }
  const shefR = [0.36, 0.74, 1.12, 1.50, 1.88, 2.24];
  box('wood:#5c3e28', 3.48, 0, -4.12, 0.055, 2.42, 5.55);
  for (const y of shefR) {
    box('wood:#845934', 3.34, y, -4.12, 0.34, 0.04, 5.52);
    if (y > 1.95) continue;
    let z = -1.50, n = 0;
    while (z > -6.75 && n < 52) {
      const bw = 0.038 + 0.024 * Math.abs(cos(n * 1.4 + y * 1.7));
      const bh = 0.155 + 0.075 * Math.abs(sin(n * 0.87 + y * 2.1));
      if ((n * 2 + Math.round(y * 10)) % 17 === 0) { z -= 0.10; n++; continue; }
      box(covers[(n * 5 + Math.round(y * 9) + 3) % covers.length], 3.32, y + 0.045, z, 0.17, bh, bw);
      z -= bw + 0.008; n++;
    }
  }
  // Rear wall shelving and book spines.
  const rearYs = [0.34, 0.72, 1.10, 1.48, 1.86, 2.22];
  box('wood:#5c3e28', 0.24, 0, -8.30, 6.55, 2.45, 0.06);
  for (const y of rearYs) {
    box('wood:#845934', 0.24, y, -8.15, 6.45, 0.04, 0.32);
    if (y > 1.9) continue;
    let x = -2.75, n = 0;
    while (x < 3.15 && n < 78) {
      const bw = 0.035 + 0.025 * Math.abs(sin(n * 1.6 + y));
      const bh = 0.157 + 0.08 * Math.abs(cos(n * 0.9 + y * 1.9));
      if ((n + Math.round(y * 13)) % 19 === 0) { x += 0.10; n++; continue; }
      box(covers[(n * 4 + Math.round(y * 12) + 5) % covers.length], x, y + 0.045, -8.18, bw, bh, 0.16);
      x += bw + 0.008; n++;
    }
  }
  // Low display tables set off the clear central aisle.
  function table(cx, cz, w, d, seed) {
    box('wood:#6a452b', cx, 0.77, cz, w, 0.06, d);
    box('wood:#583622', cx, 0.70, cz, w - 0.12, 0.07, d - 0.12);
    for (const sx of [-1, 1]) for (const sz of [-1, 1])
      box('wood:#4e2f1d', cx + sx * (w / 2 - 0.07), 0, cz + sz * (d / 2 - 0.07), 0.07, 0.77, 0.07);
    for (let i = 0; i < 9; i++) {
      const bx = cx - w / 2 + 0.18 + (i % 3) * ((w - 0.36) / 2);
      const bz = cz - d / 2 + 0.28 + Math.floor(i / 3) * ((d - 0.50) / 3);
      const h = 0.04 + (i % 3) * 0.014;
      box(covers[(i * 3 + seed * 5) % covers.length], bx, 0.83, bz, 0.25, h, 0.19);
      box('#f1ecdd', bx + 0.01, 0.83 + h, bz, 0.21, 0.018, 0.15);
    }
  }
  table(-1.65, -3.0, 1.00, 1.90, 1);
  table(1.35, -4.2, 0.86, 1.84, 2);
  table(-1.65, -5.95, 1.04, 1.70, 3);
  table(1.25, -6.75, 1.04, 1.40, 4);
  for (const [x, z] of [[-2.1, -1.5], [-0.55, -2.5], [1.05, -1.55], [2.0, -3.2],
    [-1.25, -4.7], [0.35, -6.0], [-1.4, -7.2]]) {
    rod('metal:#262421', [x, ROOM - 0.04, z], [x, 2.30, z], 0.008, 0.008, 4);
    b.ball('glow:#ffe1a3', x, 2.23, z, 0.068, 0.085, 0.068, 8);
    b.disc('metal:#8b744a', x, z, 2.29, 0.06, 0.06, 0.05, 8);
  }
  // Warm window-cabinet glow accents.
  for (const y of [1.90, 1.54, 1.18]) box('glow:#ffe2ad', -1.84, y, -0.50, 0.05, 0.05, 0.05);

  // Pavement props: plastic-wrapped book bundles, potted shrubs and bin.
  const wrap = ['plaster:#e6edef', 'plaster:#cfdfe6', 'plaster:#eef0eb', 'plaster:#bfd2db'];
  for (let s = 0; s < 5; s++) {
    const bx = -2.66 + s * 0.18, bz = 0.24 + (s % 2) * 0.04;
    for (let i = 0; i < 5 + (s % 3); i++)
      box(wrap[(s + i) % wrap.length], bx + 0.015 * sin(i * 1.7 + s), i * 0.048, bz, 0.30 - (i % 2) * 0.03, 0.044, 0.22);
  }
  // Large potted broadleaf shrub hiding the right window.
  b.disc('metal:#393d3e', 1.55, 0.32, 0, 0.21, 0.19, 0.35, 12);
  b.disc('metal:#4a4f50', 1.55, 0.32, 0.35, 0.22, 0.20, 0.045, 12);
  rod('wood:#5c4632', [1.55, 0.38, 0.32], [1.52, 1.62, 0.28], 0.055, 0.032, 7);
  for (const [tx, ty, tz] of [[0.92, 1.55, 0.34], [2.16, 1.62, 0.32], [1.54, 2.48, 0.26], [1.20, 2.10, 0.48], [1.90, 2.02, 0.42]])
    rod('wood:#5c4632', [1.53, 1.15, 0.30], [tx, ty, tz], 0.024, 0.012, 5);
  const leafCols = ['#3f5d37', '#557347', '#2f4b2c', '#68825a', '#47653f'];
  for (let i = 0; i < 130; i++) {
    const a = i * 2.399, rr = Math.sqrt((i + 0.5) / 130);
    const cx = 1.55 + cos(a) * rr * 0.76;
    const cy = 1.50 + sin(a) * rr * 0.98 + 0.22 * sin(i * 1.7);
    const cz = 0.32 + sin(a * 1.3) * rr * 0.32 + 0.12;
    const s = 0.095 + 0.04 * Math.abs(sin(i * 2.1));
    const ang = a + 0.7 + 0.5 * sin(i * 1.3);
    const ux = cos(ang), uy = sin(ang), vx = -uy, vy = ux;
    quad(leafCols[i % leafCols.length],
      [cx - ux * s, cy - uy * s, cz], [cx + vx * s * 0.62, cy + vy * s * 0.62, cz],
      [cx + ux * s, cy + uy * s, cz], [cx - vx * s * 0.62, cy - vy * s * 0.62, cz]);
  }
  // Small second shrub right of the shutter and dark cylindrical bin.
  b.disc('metal:#3b413f', 3.22, 0.30, 0, 0.14, 0.14, 0.22, 10);
  for (let i = 0; i < 34; i++) {
    const a = i * 2.399, rr = Math.sqrt((i + 0.5) / 34), s = 0.075 + 0.02 * Math.abs(sin(i));
    const cx = 3.22 + cos(a) * rr * 0.28, cy = 0.52 + rr * 0.46, cz = 0.30 + sin(a * 1.3) * rr * 0.12;
    quad(leafCols[(i + 2) % leafCols.length],
      [cx - s, cy - s * 0.5, cz], [cx + s * 0.5, cy - s, cz],
      [cx + s, cy + s * 0.5, cz], [cx - s * 0.5, cy + s, cz]);
  }
  b.disc('metal:#222b33', 2.45, 0.16, 0, 0.17, 0.17, 0.58, 12);
  b.disc('metal:#2f3b45', 2.45, 0.16, 0.58, 0.185, 0.185, 0.055, 12);
  rod('metal:#2f3b45', [2.45, 0.62, 0.16], [2.45, 0.76, 0.16], 0.028, 0.022, 6);
}
