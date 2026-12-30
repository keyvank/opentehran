// Malekan Books / نشر ملکان — Enghelab, 12 Farvardin, Tehran.
// Reconstructed from the two Balad gallery photos of token 7jNn5M44TDteBD.
export const venue = {
  name: 'Malekan Books',
  fa: 'کتاب فروشی ملکان',
  photos: [
    'https://balad.ir/p/7jNn5M44TDteBD/gallery', // poi_photo-1623400 (interior sign/shelves), poi_photo-99212 (blue frontage, marble stair entrance, gridded book window)
  ],
  observed: 'Balad listing نشر ملکان (category کتاب فروشی; pin 35.700497, 51.394171 matching the roster 35.700532, 51.39421) contains two photos of this branch. Photo poi_photo-1623400 looks up at the white interior fascia reading «کتاب فروشی ملکان» in navy, with purple/cyan/red/blue/yellow publisher discs (نشر نی, مهروماه, a red diamond book emblem, گاج), «www.ketab3.ir», a warm LED strip, looped orange wire ties, a white ribbed metal ceiling, and white metal shelving packed with colourful books. Photo poi_photo-99212 shows the street frontage: a blue fascia with cream square leaf/book logo «نشر ملکان», cream phone band read as ۶۶۹۶۱۱۴۱, a large pale circular emblem, a gridded security grille over a window covered in book covers with a leafy plant, beige tile piers, and to the left a dark brown marble ground floor with black doorway, tall gold ornamental panel, stairs rising in the dark, notices, intercom and blue address plaques beneath a white/grey panel facade with a thick red-framed dark window.',
  estimated: 'Only two Balad photos exist and both were inspected; Balad search returns no other branch images, and Google Maps has no matching listing. The right edge of the bookshop frontage and the entry door leaf are cropped out, so the 1.44 m doorway right of the window, interior depth, floor, rear/side shelf extents and upper roof/parapet are inferred. Phone digits are partly soft but read as ۶۶۹۶۱۱۴۱. Publisher emblems are simplified in original geometry, the pole/flyers and facade panel joints are approximate, and arrangements of individual books are deterministic placeholders matching the photographed density and palette.',
  width: 6.6,
  depth: 6.2,
  entry: 2.36,
  eye: [0.35, 5.8, 0.085],
  aim: [0.35, -1.5],
  solids: [
    [-1.75, -3.1, 1.55, 3.1], // left stair-bay volume
    [-0.05, -3.1, 0.09, 3.1], // partition between stair and bookshop
    [3.2, -3.1, 0.1, 3.1], // right outer wall
    [1.575, -6.12, 1.65, 0.08], // rear wall
    [0.82, -0.08, 0.82, 0.08], // front wall below display window
    [0.82, -0.36, 0.7, 0.3], // display bay
    [1.62, -0.12, 0.04, 0.12], // left door jamb
    [3.1, -0.12, 0.04, 0.12], // right door jamb
    [1.575, -5.87, 1.53, 0.16], // back bookcase
    [0.16, -3.3, 0.15, 2.42], // left wall bookcase
    [3.0, -3.72, 0.14, 2.0], // right wall bookcase
  ],
};

export function draw(b, sign) {
  const box = (k, x, y, z, w, h, d) => b.box(k, x, y, z, w, h, d);
  const qz = (k, x, y, z, w, h) =>
    b.quad(k, [x - w / 2, y, z], [x + w / 2, y, z], [x + w / 2, y + h, z], [x - w / 2, y + h, z]);
  const qx = (k, x, y, z, w, h) =>
    b.quad(k, [x, y, z - w / 2], [x, y, z + w / 2], [x, y + h, z + w / 2], [x, y + h, z - w / 2]);
  const discZ = (k, x, y, z, r, th = 0.02, n = 18) =>
    b.rod(k, [x, y, z - th], [x, y, z], r, r, n);

  const marble = 'stone:#4c2b26',
    marbleDark = '#2f1c19',
    panel = 'plaster:#d8d7d1',
    seam = 'metal:#666763',
    redTrim = 'plaster:#8c2f28',
    blackMetal = 'metal:#1d1f20',
    shelfMetal = 'metal:#c9c7bd',
    shelfWhite = 'plaster:#e2e0d7',
    blueSign = 'plaster:#1d4a6d',
    cream = 'plaster:#d1bd9c',
    creamBand = 'plaster:#c9b795',
    inkBlue = '#22316d',
    green = 'plaster:#5c8a4a';

  // Ground slab, building upper volume, and roof cap.
  box('stone:#827a6d', 0, -0.18, -3.1, 6.6, 0.18, 6.2);
  box('metal:#585957', 0, 2.85, -3.1, 6.6, 3.61, 6.2);
  box('metal:#777672', 0, 6.46, -3.1, 6.6, 0.13, 6.2);
  // Light grey facade panels with dark open joints across the upper floor.
  for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) {
    box(j === 0 && i < 2 ? 'plaster:#dbdad4' : panel, -2.64 + i * 1.32, 2.88 + j * 1.18, 0.03, 1.28, 1.16, 0.06);
  }
  // Thick red-framed second-floor window on the stair bay.
  box('#1d2728', -1.75, 3.76, 0.075, 1.5, 1.28, 0.03);
  box('glass:#6f8789', -2.11, 3.76, 0.095, 0.7, 1.28, 0.015);
  box('glass:#6f8789', -1.39, 3.76, 0.095, 0.7, 1.28, 0.015);
  box('glow:#ffe7bd', -1.18, 3.96, 0.102, 0.08, 0.12, 0.01);
  box('metal:#222425', -1.75, 3.76, 0.107, 0.055, 1.28, 0.035);
  box('metal:#222425', -2.5, 4.37, 0.107, 1.5, 0.055, 0.035);
  box(redTrim, -1.75, 5.11, 0.1, 1.78, 0.14, 0.1);
  box(redTrim, -1.75, 3.69, 0.1, 1.78, 0.14, 0.1);
  box(redTrim, -2.57, 3.76, 0.1, 0.14, 1.28, 0.1);
  box(redTrim, -0.93, 3.76, 0.1, 0.14, 1.28, 0.1);

  // Left bay: dark marble ground floor, recessed doorway and stair hall.
  box(marble, -2.8125, 0, -0.14, 0.975, 2.2, 0.28);
  box(marble, -0.6875, 0, -0.14, 0.975, 2.2, 0.28);
  box(marble, -1.75, 2.2, -0.14, 1.15, 0.65, 0.28);
  box(marbleDark, -3.25, 0, -0.02, 0.08, 0.13, 0.04);
  box(marbleDark, -1.75, 0, -0.02, 1.15, 0.11, 0.04);
  // Door frame and decorative gold panel on the left leaf.
  box(blackMetal, -2.30, 0, -0.12, 0.06, 2.18, 0.12);
  box(blackMetal, -1.20, 0, -0.12, 0.06, 2.18, 0.12);
  box(blackMetal, -1.75, 2.13, -0.12, 1.15, 0.08, 0.12);
  box('#261e17', -2.04, 0.1, -0.24, 0.43, 2.0, 0.03);
  const gold = 'metal:#b68c3d';
  box(gold, -2.255, 0.1, -0.205, 0.035, 2.0, 0.025);
  box(gold, -1.825, 0.1, -0.205, 0.035, 2.0, 0.025);
  box(gold, -2.205, 0.1, -0.205, 0.035, 2.0, 0.025);
  box(gold, -1.875, 0.1, -0.205, 0.035, 2.0, 0.025);
  for (const x of [-2.165, -2.03, -1.915]) {
    box(gold, x, 0.12, -0.205, 0.022, 1.96, 0.02);
    for (let j = 0; j < 9; j++) box('#8a6a2d', x, 0.2 + j * 0.21, -0.19, 0.05, 0.035, 0.012);
  }
  // Dim stairwell behind the opening.
  box('#33231f', -1.53, 0, -1.7, 0.06, 2.35, 3.0);
  box('#33231f', -1.17, 0, -1.7, 0.08, 2.35, 3.0);
  box('#2a1d1a', -1.55, 0, -3.21, 0.8, 2.35, 0.06);
  box('#33231f', -1.53, 2.3, -1.7, 0.8, 0.08, 3.0);
  for (let i = 0; i < 10; i++) {
    const top = 0.165 * (i + 1), z = -0.5 - i * 0.27;
    box('concrete:#56524c', -1.53, 0, z, 0.6, top, 0.27);
    box('#6c665e', -1.53, top - 0.012, z + 0.13, 0.6, 0.012, 0.02);
  }
  box('#592a26', -1.53, 1.65, -3.16, 0.5, 0.85, 0.04);
  // Notices, intercom and address plaques on the marble.
  box('#d8d5ca', -2.78, 1.62, 0.01, 0.42, 0.3, 0.025);
  box('#a54343', -2.78, 1.835, 0.025, 0.32, 0.045, 0.008);
  box('#9aaba5', -2.86, 1.66, 0.025, 0.16, 0.12, 0.008);
  box('#54514d', -2.68, 1.78, 0.025, 0.16, 0.012, 0.006);
  box('#54514d', -2.68, 1.74, 0.025, 0.14, 0.01, 0.006);
  box('#c8c6bc', -2.78, 1.23, 0.01, 0.4, 0.24, 0.025);
  for (let i = 0; i < 4; i++) box('#66635e', -2.78, 1.28 + i * 0.04, 0.025, 0.3 - (i % 2) * 0.06, 0.01, 0.006);
  box('#4b8da1', -2.96, 1.18, 0.03, 0.025, 0.08, 0.01);
  box('#c2c0b4', -0.92, 1.32, 0.015, 0.15, 0.22, 0.035);
  box('#4c4c48', -0.92, 1.42, 0.05, 0.06, 0.045, 0.006);
  box('#263a68', -0.62, 2.32, 0.012, 0.18, 0.11, 0.025);
  box('#e4e1d6', -0.62, 2.34, 0.03, 0.09, 0.045, 0.006);
  box('#d7d3c5', -0.62, 2.18, 0.02, 0.13, 0.07, 0.01);

  // Bookshop shell: tiled piers, display window, door, floor and ceiling.
  b.floor('tile:#8d8372', 1.575, -3.1, 3.15, 6.2, 0.004);
  box('plaster:#b9b6ad', -3.24, 0, -3.13, 0.12, 2.85, 6.14);
  box('tile:#b3a288', 0.08, 0, -0.075, 0.16, 2.2, 0.15);
  box('tile:#b3a288', 1.59, 0, -0.075, 0.1, 2.2, 0.15);
  box('tile:#b3a288', 3.115, 0, -0.075, 0.07, 2.2, 0.15);
  box('tile:#b3a288', 0.82, 0, -0.075, 1.64, 0.52, 0.15);
  box('plaster:#d0ccbf', 1.575, 2.1, -0.08, 3.15, 0.58, 0.14);
  box('plaster:#cfc8b7', 3.225, 0, -3.1, 0.15, 2.85, 6.2);
  box('plaster:#d8d3c8', 1.575, 0, -6.125, 3.15, 2.85, 0.15);
  box('plaster:#332824', -1.75, 0, -6.125, 3.1, 2.85, 0.15);
  box('plaster:#b7b5ac', 1.575, 2.68, -3.1, 3.15, 0.08, 6.2);
  for (let i = 0; i < 13; i++) {
    box('plaster:#e6e4dc', 0.1 + i * 0.245, 2.645, -3.0, 0.045, 0.035, 5.9);
  }
  // Window frame, glazing, security grille, and lower-wall pasted covers.
  box(blackMetal, 0.85, 0.49, -0.09, 1.46, 0.05, 0.18);
  box(blackMetal, 0.85, 2.06, -0.09, 1.46, 0.05, 0.18);
  box(blackMetal, 0.145, 0.54, -0.09, 0.05, 1.52, 0.18);
  box(blackMetal, 1.555, 0.54, -0.09, 0.05, 1.52, 0.18);
  box('glass:#a7bfc2', 0.85, 0.54, -0.16, 1.36, 1.52, 0.012);
  for (let i = 0; i < 10; i++) box('metal:#777c7b', 0.22 + i * 0.14, 0.52, -0.035, 0.012, 1.55, 0.02);
  for (let j = 0; j < 5; j++) box('metal:#777c7b', 0.85, 0.69 + j * 0.31, -0.035, 1.38, 0.012, 0.02);
  box('metal:#3a3d3d', 0.85, 0.47, -0.02, 1.42, 0.025, 0.05);
  const pal = ['#e9e2d2', '#d1c09c', '#214f78', '#8e3030', '#2c6b61', '#dfa03a', '#b8c8d6',
    '#5b3b6d', '#d4693c', '#22262b', '#799f57', '#efe3c7', '#b53b48', '#2f8d9b',
    '#f1d387', '#8a6b51', '#c76a8a', '#dde4e6', '#f4f0e6', '#3d5e8d'];
  // Tile/posters under the window sill.
  for (let r = 0; r < 2; r++) for (let c = 0; c < 7; c++) {
    const s = c * 7 + r * 13 + 3;
    box('#f0ece0', 0.24 + c * 0.185, 0.08 + r * 0.205, 0.012, 0.162, 0.188, 0.02);
    box(pal[s % pal.length], 0.24 + c * 0.185, 0.092 + r * 0.205, 0.025, 0.136, 0.164, 0.014);
  }
  // Backing board and book-cover collage seen through the grille.
  box('#3b322a', 0.85, 0.52, -0.48, 1.38, 1.56, 0.04);
  for (let r = 0; r < 5; r++) for (let c = 0; c < 8; c++) {
    const s = r * 19 + c * 11 + 5;
    box('#efeade', 0.22 + c * 0.172, 0.58 + r * 0.18, -0.43, 0.16, 0.166, 0.026);
    box(pal[s % pal.length], 0.22 + c * 0.172, 0.59 + r * 0.18, -0.412, 0.14, 0.146, 0.014);
    box('#f8f5ea', 0.22 + c * 0.172, 0.69 + r * 0.18, -0.403, 0.09, 0.018, 0.006);
  }
  box('plaster:#dedbd1', 0.85, 1.50, -0.39, 1.34, 0.03, 0.22);
  for (let i = 0; i < 22; i++) {
    const s = i * 13 + 9, w = 0.025 + (s % 4) * 0.005, h = 0.2 + (s % 5) * 0.02;
    qz(pal[(s + 5) % pal.length], 0.22 + i * 0.059, 1.53, -0.365, w, h);
  }
  // Potted trailing plant inside the window, matching the broad green leaves.
  b.disc('#4f4034', 1.43, -0.34, 0.49, 0.085, 0.085, 0.11, 12);
  const stem = 'plaster:#4f6d3a';
  b.rod(stem, [1.43, 0.62, -0.34], [1.34, 1.25, -0.31], 0.012, 0.008, 5);
  b.rod(stem, [1.37, 1.0, -0.31], [1.53, 1.62, -0.29], 0.01, 0.006, 5);
  for (let i = 0; i < 13; i++) {
    const s = i * 23 + 17;
    const x = 1.24 + (s % 7) * 0.045, y = 1.02 + ((s * 3) % 11) * 0.072, z = -0.3 + (i % 3) * 0.025;
    b.ball(i % 3 ? green : 'plaster:#709a58', x, y, z, 0.07 + (i % 3) * 0.012,
      0.04 + (i % 2) * 0.01, 0.055, 6);
  }
  // Entry doorway frame (door leaf and right-hand reveal not photographed).
  box(blackMetal, 1.61, 0, -0.06, 0.06, 2.12, 0.12);
  box(blackMetal, 3.11, 0, -0.06, 0.06, 2.12, 0.12);
  box(blackMetal, 2.36, 2.09, -0.06, 1.44, 0.09, 0.12);

  // Blue exterior fascia «نشر ملکان» with cream tile logo, round emblem, phone band.
  box(blueSign, 1.55, 2.45, 0.08, 3.4, 0.79, 0.12);
  box(creamBand, 1.55, 2.22, 0.08, 3.4, 0.23, 0.125);
  box(cream, 0.42, 2.65, 0.155, 0.44, 0.44, 0.03);
  box('#263b39', 0.42, 2.76, 0.177, 0.36, 0.04, 0.008); // logo caption bar under emblem
  b.ball('#263b39', 0.42, 2.96, 0.178, 0.055, 0.05, 0.006, 8);
  b.ball('#263b39', 0.385, 2.9, 0.178, 0.04, 0.065, 0.006, 8);
  b.ball('#263b39', 0.455, 2.9, 0.178, 0.04, 0.065, 0.006, 8);
  sign(0.42, 2.74, 0.183, 0.35, 0.052, 'نشر ملکان', '', 'transparent', '#263426', 0);
  // Partial large pale round emblem on the right of the blue board.
  discZ(cream, 2.72, 2.88, 0.203, 0.285, 0.02, 22);
  discZ(blueSign, 2.79, 2.88, 0.214, 0.2, 0.012, 20);
  discZ(cream, 2.67, 2.87, 0.22, 0.075, 0.012, 14);
  sign(1.48, 2.335, 0.152, 1.5, 0.16, '۶۶۹۶۱۱۴۱', '', 'transparent', '#203548', 0);
  // Galvanised pole with taped notices hugging the left edge of the shop.
  b.rod('metal:#8f9392', [-0.28, 0, 0.01], [-0.28, 5.65, 0.01], 0.052, 0.045, 10);
  for (const y of [0.22, 1.18, 2.42, 4.2]) b.rod('#9a9d9b', [-0.28, y, 0.01], [-0.28, y + 0.1, 0.01], 0.057, 0.057, 10);
  box('#c9c7b8', -0.28, 0.82, 0.06, 0.11, 0.18, 0.012);
  box('#b3b7b1', -0.28, 1.3, 0.06, 0.1, 0.12, 0.012);

  // Interior white fascia above the back shelves: title, publisher discs, website, LED.
  box('plaster:#efede4', 1.575, 1.87, -6.02, 3.05, 0.6, 0.06);
  sign(1.575, 2.36, -5.973, 2.15, 0.17, 'کتاب فروشی ملکان', '', 'transparent', inkBlue, 0);
  const discCols = ['plaster:#8d3996', 'plaster:#2aa4d4', 'plaster:#c8434c', 'plaster:#2154a6', 'plaster:#e2ca31'];
  for (let i = 0; i < 5; i++) discZ(discCols[i], 0.46 + i * 0.54, 2.09, -5.955, 0.112, 0.03, 20);
  // Purple: white open-book / نشر نی mark.
  const white = '#f7f4ea';
  b.quad(white, [0.385, 2.075, -5.938], [0.458, 2.055, -5.938], [0.458, 2.125, -5.938], [0.395, 2.14, -5.938]);
  b.quad(white, [0.535, 2.075, -5.938], [0.462, 2.055, -5.938], [0.462, 2.125, -5.938], [0.525, 2.14, -5.938]);
  box(white, 0.46, 2.025, -5.94, 0.12, 0.022, 0.008);
  // Cyan: butterfly mark and مهروماه caption.
  for (const dx of [-0.035, 0.035]) for (const dy of [0.035, -0.02]) {
    b.ball(white, 1.0 + dx, 2.135 + dy, -5.94, 0.032, 0.027, 0.006, 7);
  }
  sign(1.0, 2.045, -5.932, 0.165, 0.045, 'مهروماه', '', 'transparent', white, 0);
  // Red: white diamond/book emblem.
  b.quad(white, [1.54, 2.185, -5.938], [1.63, 2.09, -5.938], [1.54, 1.995, -5.938], [1.45, 2.09, -5.938]);
  box('#c8434c', 1.54, 2.08, -5.934, 0.075, 0.02, 0.006);
  sign(2.08, 2.09, -5.932, 0.165, 0.075, 'گاج', '', 'transparent', white, 0);
  // Yellow disc: white inner mark and red exclamation detail at the cropped edge.
  discZ('#f1dc44', 2.62, 2.095, -5.935, 0.062, 0.012, 14);
  box('#c93b3b', 2.65, 2.075, -5.93, 0.02, 0.075, 0.006);
  box('#c93b3b', 2.65, 2.025, -5.93, 0.024, 0.024, 0.006);
  sign(2.43, 1.955, -5.973, 1.0, 0.058, '', 'www.ketab3.ir', 'transparent', inkBlue, 0);
  // Warm LED strip under fascia and looped orange wire ties.
  box('glow:#ffd48c', 1.575, 1.846, -5.985, 2.98, 0.027, 0.04);
  for (const x of [0.82, 2.18]) {
    b.rod('metal:#c46b3b', [x, 1.84, -5.94], [x, 1.77, -5.94], 0.006, 0.006, 5);
    b.rod('metal:#c46b3b', [x, 1.77, -5.94], [x + 0.045, 1.76, -5.94], 0.006, 0.006, 5);
    b.rod('metal:#c46b3b', [x + 0.045, 1.76, -5.94], [x + 0.055, 1.84, -5.94], 0.006, 0.006, 5);
  }
  // Roller housing / beam above the board with peeling sticker remnants.
  box('plaster:#d8d5cc', 1.575, 2.47, -5.99, 3.05, 0.12, 0.12);
  for (const [x, y, c] of [[0.72, 2.52, '#d8c67c'], [1.05, 2.5, '#c8c5b8'], [1.36, 2.54, '#e2ded0'], [2.3, 2.51, '#d7c7a2']]) {
    box(c, x, y, -5.925, 0.11, 0.055, 0.008);
  }

  // White metal bookcases along back and side walls, packed with books.
  const boardYs = [0.04, 0.38, 0.72, 1.06, 1.4, 1.74];
  // Back wall unit: 5 bays from x=0.09 to 3.06, z front at -5.73.
  for (let j = 0; j < boardYs.length; j++) box(shelfWhite, 1.575, boardYs[j], -5.875, 2.98, 0.028, 0.29);
  for (let i = 0; i < 6; i++) box(shelfMetal, 0.085 + i * 0.598, 0, -5.86, 0.028, 1.8, 0.31);
  for (let bay = 0; bay < 5; bay++) {
    const xl = 0.1 + bay * 0.598, xr = xl + 0.57;
    for (let lev = 0; lev < 5; lev++) {
      const yb = boardYs[lev] + 0.028, seedBase = bay * 131 + lev * 47;
      let x = xl, k = 0;
      while (x < xr - 0.025) {
        const s = seedBase + k * 29 + (k * k * 7) % 53;
        if (s % 47 === 3 && x + 0.165 < xr) {
          box('#f1ede2', x + 0.08, yb, -5.705, 0.162, 0.235, 0.028);
          box(pal[(s * 3 + 7) % pal.length], x + 0.08, yb + 0.015, -5.7, 0.138, 0.205, 0.032);
          box('#f7f3e6', x + 0.08, yb + 0.175, -5.681, 0.09, 0.02, 0.006);
          x += 0.17; k++; continue;
        }
        const th = 0.019 + (s % 6) * 0.0055, h = 0.16 + (s % 12) * 0.009;
        if (x + th > xr) break;
        qz(pal[(s * 7 + 3) % pal.length], x + th / 2, yb, -5.742, th, Math.min(h, 0.275));
        if (s % 19 === 5 && k % 4 === 0) {
          box(pal[(s + 3) % pal.length], x + th / 2, yb, -5.72, th + 0.012, h + 0.018, 0.036);
        }
        x += th + 0.0025; k++;
      }
    }
  }
  // Left wall unit: 8 bays facing +X, x front at 0.29, z -0.9..-5.70.
  for (let j = 0; j < boardYs.length; j++) box(shelfWhite, 0.15, boardYs[j], -3.3, 0.28, 0.028, 4.8);
  for (let i = 0; i < 9; i++) box(shelfMetal, 0.292, 0, -0.9 - i * 0.6, 0.03, 1.8, 0.028);
  for (let bay = 0; bay < 8; bay++) {
    const zl = -1.48 - bay * 0.6, zh = zl + 0.57;
    for (let lev = 0; lev < 5; lev++) {
      const yb = boardYs[lev] + 0.028, seedBase = 500 + bay * 113 + lev * 41;
      let z = zl, k = 0;
      while (z < zh - 0.025) {
        const s = seedBase + k * 31 + (k * k * 11) % 47;
        if (s % 43 === 6 && z + 0.165 < zh) {
          box('#f1ede2', 0.305, yb, z + 0.08, 0.032, 0.235, 0.162);
          box(pal[(s * 3 + 11) % pal.length], 0.31, yb + 0.015, z + 0.08, 0.036, 0.205, 0.138);
          z += 0.17; k++; continue;
        }
        const th = 0.019 + (s % 6) * 0.0055, h = 0.16 + (s % 12) * 0.009;
        if (z + th > zh) break;
        qx(pal[(s * 5 + 7) % pal.length], 0.293, yb, z + th / 2, th, Math.min(h, 0.275));
        z += th + 0.0025; k++;
      }
    }
  }
  // Right wall unit: 7 bays facing -X, front at x=2.86, z -1.75..-5.70.
  for (let j = 0; j < boardYs.length; j++) box(shelfWhite, 3.0, boardYs[j], -3.71, 0.28, 0.028, 3.92);
  for (let i = 0; i < 8; i++) box(shelfMetal, 2.858, 0, -1.75 - i * 0.56, 0.03, 1.8, 0.028);
  for (let bay = 0; bay < 7; bay++) {
    const zl = -2.31 - bay * 0.56, zh = zl + 0.53;
    for (let lev = 0; lev < 5; lev++) {
      const yb = boardYs[lev] + 0.028, seedBase = 900 + bay * 127 + lev * 37;
      let z = zl, k = 0;
      while (z < zh - 0.025) {
        const s = seedBase + k * 37 + (k * k * 13) % 41;
        if (s % 41 === 8 && z + 0.165 < zh) {
          box('#f1ede2', 2.842, yb, z + 0.08, 0.032, 0.235, 0.162);
          box(pal[(s * 3 + 17) % pal.length], 2.837, yb + 0.015, z + 0.08, 0.036, 0.205, 0.138);
          z += 0.17; k++; continue;
        }
        const th = 0.019 + (s % 6) * 0.0055, h = 0.16 + (s % 12) * 0.009;
        if (z + th > zh) break;
        qx(pal[(s * 5 + 13) % pal.length], 2.86, yb, z + th / 2, th, Math.min(h, 0.275));
        z += th + 0.0025; k++;
      }
    }
  }
  // Two warm ceiling fixtures inside the shop.
  b.disc('glow:#ffe2a8', 1.35, -1.45, 2.635, 0.11, 0.11, 0.018, 14);
  b.disc('glow:#ffe2a8', 1.15, -4.15, 2.635, 0.1, 0.1, 0.018, 14);
}
