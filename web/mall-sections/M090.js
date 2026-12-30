// Sam Center, Fereshteh — night street elevation.
// Photo: seeiran.ir file 740.jpg (night view, verified byte-for-byte in target/mallwork/M090)
// and karnaval.ir entrance view (first image listed in target/mallwork/M090/karnaval.txt).
export const section = {
  title: 'Sam Center · Fereshteh night street view', fa: 'نمای شبانه سام سنتر در خیابان فرشته',
  photos: [
    'https://seeiran.ir/wp-content/uploads/2017/02/740.jpg',
    'https://media.karnaval.ir/uploads/2018/10/E2rsR2S7FxCuW8cQ-1540189946941.jpg',
  ],
  observed: 'Across Fereshteh at night: a long black panelled fascia with glowing white SAM CENTER letters over a tall recessed entrance. Inside the portal a white soffit carries a dense cluster of polished chrome pebble pendants, low lit stone steps, warm gold lobby opening, and two tall blue watch/pen poster lightboxes. Right of the portal, a dark glazed boutique with warm framed displays, pale curtain, and white MONTBLANC sign, then another shop with round white illuminated symbols. The first floor is a warm-lit showroom behind glass with beige stone piers, yellow-olive panels and diagonal light bars; its script sign is too blurred to transcribe. Plane trees line the pale-striped sidewalk; planters, clipped shrubs, rope posts, parked scooter and car, and white light trails fill the street.',
  estimated: 'Perspective is straightened into one elevation; the neighbouring right building, upper roof and interior depths are compressed. The blurred upper script sign is modelled only as abstract glowing strokes, and no other tenant names are added. Tree foliage, scooter, car and poster graphics are simplified; light trails are suggested as thin glow strips. Scale from the entrance and car.',
  camera: [-2.7, 1.85, 13.9], target: [0.35, 4.55, -2.0],
};

export function draw(b, sign) {
  const box = b.box.bind(b), q = b.quad.bind(b), rod = b.rod.bind(b);
  const ball = b.ball.bind(b), lathe = b.lathe.bind(b);
  const F = -2;                                  // facade plane, Z toward viewer
  const black = 'metal:#15161a', bronze = 'metal:#2a241f', steel = 'metal:#b9bbc0';
  const chrome = 'metal:#cdd1d4', stone = 'stone:#b9a98c', pale = 'concrete:#c5c1b4';
  const warm = 'glow:#ffdf9f', cream = 'glow:#f4e3bd', blue = 'glow:#a8cde2';
  const dark = 'metal:#23262b', glass = 'glass:#7f929c';

  // --- pavement, curb, grooved sidewalk, asphalt with painted crossing ---
  box('concrete:#62666a', 0, -0.16, 0.15, 28, 0.16, 4.7);
  for (let i = 0; i < 13; i++) {
    const x = -8.4 + i * 1.4;
    box('concrete:#d3d0c2', x, 0.001, 0.05, 0.085, 0.006, 3.2 + (i % 3) * 0.35);
    box('concrete:#41454a', x + 0.7, 0.001, -0.1, 0.025, 0.004, 4.1);
  }
  for (let j = 0; j < 7; j++) box('concrete:#474b50', 0, 0.001, -1.55 + j * 0.55, 22, 0.004, 0.022);
  box('concrete:#85857d', 0, -0.09, 2.48, 28, 0.19, 0.24);
  box('concrete:#25282c', 0, -0.15, 9.4, 30, 0.06, 14.2);
  for (let i = 0; i < 6; i++) box('concrete:#c9cdc9', 5.2 + i * 0.62, -0.086, 8.7, 0.42, 0.012, 3.6);
  box('concrete:#b8bbba', 2.2, -0.087, 6.6, 3.2, 0.008, 0.12);

  // --- main building mass, dark left return and neighbouring right block ---
  box('concrete:#1b1d20', 0, 0, F - 2.75, 16.5, 12.0, 5.0);
  box('stone:#3c3b3b', -7.0, 0, F - 0.1, 2.4, 4.15, 0.35);
  box('metal:#17181b', -7.4, 0.35, F + 0.09, 1.0, 3.5, 0.08);
  box('metal:#2a2c30', -6.35, 0.3, F + 0.09, 0.55, 3.6, 0.08);
  box('concrete:#3a3936', 10.85, 0, F - 2.2, 5.3, 8.8, 4.2);
  box('glow:#c69a5e', 10.1, 2.0, F - 0.07, 0.55, 2.2, 0.04);
  box('glow:#5f7c94', 11.4, 2.4, F - 0.07, 0.8, 1.6, 0.04);

  // --- portal recess: polished jambs, lit steps, white soffit ---
  for (const x of [-5.42, -0.88]) box('metal:#111317', x, 0, F - 0.18, 0.30, 4.15, 1.38);
  box('stone:#15161a', -3.15, 3.97, F - 0.2, 4.35, 0.18, 1.4);
  box('#eee6d5', -3.15, 3.96, F - 0.22, 4.24, 0.07, 1.32);
  for (let i = 0; i < 4; i++) {
    const z = F + 0.46 - i * 0.34, h = 0.07 * (i + 1);
    box('stone:#b9b4a7', -3.15, 0, z, 4.2, h, 0.34);
    box(warm, -3.15, h - 0.012, z + 0.17, 4.05, 0.018, 0.028);
  }
  box('stone:#a6a194', -3.15, 0, F - 0.76, 4.2, 0.28, 0.36);
  box(warm, -3.15, 3.925, F - 0.80, 4.12, 0.028, 0.05);
  for (const x of [-5.16, -1.14]) box(warm, x, 3.925, F - 0.28, 0.04, 0.026, 1.15);
  for (let i = 0; i < 7; i++) ball(warm, -5.0 + i * 0.62, 3.925, F + 0.22, 0.032, 0.018, 0.032, 6);

  // --- chrome pebble chandelier clustered under the entrance soffit ---
  for (let i = 0; i < 36; i++) {
    const a = i * 2.39996, r = Math.sqrt((i + 0.5) / 36);
    const x = -3.25 + Math.cos(a) * r * 1.72, z = F - 0.24 + Math.sin(a) * r * 0.66;
    const s = 0.13 + 0.08 * ((i * 5) % 7) / 6, ry = 0.042 + 0.018 * ((i * 3) % 5) / 4;
    const y = 3.80 + 0.05 * Math.sin(i * 1.7) - r * 0.03;
    rod('metal:#6b6c6c', [x, 3.94, z], [x, y + ry, z], 0.007, 0.007, 5);
    ball(i % 4 === 0 ? 'metal:#8e9295' : chrome, x, y, z, s, ry, s * 0.62, 8);
  }
  for (let i = 0; i < 14; i++) {
    const a = i * 2.1 + 0.4, r = 0.35 + 0.33 * ((i * 3) % 7) / 6;
    ball('glow:#fff1c7', -3.25 + Math.cos(a) * r * 1.55, 3.79 + 0.03 * Math.sin(i), F - 0.25 + Math.sin(a) * r * 0.62, 0.035, 0.035, 0.035, 6);
  }

  // --- portal back wall: warm lobby opening, glass doors, two blue lightboxes ---
  box('metal:#12151a', -3.1, 0, F - 1.42, 4.4, 4.0, 0.12);
  box(glass, -3.1, 0.28, F - 0.92, 4.3, 3.72, 0.03);
  box(bronze, -4.22, 0.28, F - 0.86, 1.05, 3.55, 0.12);          // gold lobby opening
  box('glow:#f3c06e', -4.22, 0.34, F - 0.80, 0.87, 3.42, 0.04);
  box('glow:#fff0c7', -4.22, 2.9, F - 0.76, 0.75, 0.07, 0.03);
  box('wood:#6d4728', -4.22, 0.9, F - 0.74, 0.85, 0.12, 0.18);
  box('metal:#2a221b', -4.22, 1.02, F - 0.74, 0.08, 0.38, 0.08);
  for (const x of [-4.68, -4.22, -3.76]) box(bronze, x, 0.28, F - 0.82, 0.045, 3.55, 0.08);
  box(bronze, -3.12, 0.28, F - 0.82, 0.07, 3.55, 0.08);
  box(bronze, -3.12, 2.06, F - 0.82, 0.08, 3.5, 0.08);
  for (const x of [-3.28, -2.96]) rod(chrome, [x, 1.45, F - 0.74], [x, 2.1, F - 0.74], 0.018, 0.018, 6);
  for (const x of [-2.05, -1.40]) {                                // poster lightboxes
    box('metal:#101318', x, 0.48, F - 0.83, 0.60, 3.06, 0.08);
    box(x < -1.7 ? 'glow:#b7d6e7' : 'glow:#dce8ef', x, 0.54, F - 0.77, 0.52, 2.92, 0.03);
    box('glow:#7fa9c4', x, 2.65, F - 0.75, 0.50, 0.72, 0.015);
    box('glow:#c7dce6', x, 1.18, F - 0.75, 0.45, 0.80, 0.015);
  }
  box('metal:#1a232c', -2.05, 0.86, F - 0.735, 0.11, 2.25, 0.02);   // watch strap
  ball('metal:#1d2832', -2.05, 2.28, F - 0.725, 0.17, 0.17, 0.025, 10);
  ball('glow:#e5edf1', -2.05, 2.28, F - 0.705, 0.105, 0.105, 0.015, 8);
  box('metal:#1c252d', -2.05, 2.30, F - 0.70, 0.016, 0.14, 0.012);
  box('glow:#f6f8f8', -2.05, 0.68, F - 0.73, 0.34, 0.045, 0.012);
  rod('metal:#1c2731', [-1.57, 1.28, F - 0.72], [-1.23, 2.62, F - 0.72], 0.038, 0.028, 7);
  rod(steel, [-1.62, 1.3, F - 0.72], [-1.30, 2.5, F - 0.72], 0.009, 0.009, 5);
  box('glow:#f6f8f8', -1.40, 0.70, F - 0.73, 0.32, 0.05, 0.012);

  // --- right-hand shopfront bays: Montblanc and neighbouring boutiques ---
  box(black, 3.65, 3.88, F + 0.05, 8.8, 0.28, 0.42);
  box(black, 3.65, 0, F - 0.05, 8.8, 0.26, 0.25);
  for (const x of [-0.72, 2.38, 5.0, 7.86]) box('stone:#afa083', x, 0, F + 0.06, 0.30, 4.15, 0.46);

  // Montblanc bay
  box('glow:#d9b679', 0.83, 0.3, F - 2.2, 2.95, 3.55, 0.08);
  box(bronze, 0.83, 0.28, F - 1.55, 2.85, 0.62, 0.42);
  for (let i = 0; i < 5; i++) box('wood:#3c2b1c', -0.35 + i * 0.55, 1.62, F - 1.6, 0.09, 1.0, 0.18);
  box(glass, 0.83, 0.3, F - 0.04, 3.0, 3.52, 0.025);
  for (let i = 0; i < 3; i++) {
    const x = -0.45 + i * 0.41;
    box('metal:#1b1917', x, 1.16, F - 0.12, 0.35, 1.30, 0.05);
    box('glow:#f5dba3', x, 1.20, F - 0.085, 0.28, 1.22, 0.022);
    box('metal:#443428', x, 1.62, F - 0.07, 0.17, 0.54, 0.016);
    ball('stone:#d9c4a0', x, 2.10, F - 0.06, 0.075, 0.09, 0.02, 7);
  }
  for (let i = 0; i < 7; i++) box(i % 2 ? 'glow:#ffd18e' : 'glow:#ffe1ad', 0.96 + (i - 3) * 0.048, 0.34, F - 0.10, 0.036, 3.12, 0.04);
  box('metal:#1b1b1c', 1.63, 0.3, F - 0.18, 0.86, 3.45, 0.09);
  box('glass:#5e737d', 1.63, 0.36, F - 0.11, 0.72, 3.28, 0.02);
  rod(chrome, [1.42, 1.2, F - 0.06], [1.42, 2.0, F - 0.06], 0.018, 0.018, 6);
  sign(0.70, 3.27, F + 0.16, 1.55, 0.23, '', 'MONTBLANC', 'transparent', '#fbf7e9', 0);
  box('metal:#1b1b1c', 0.83, 3.74, F + 0.16, 3.0, 0.14, 0.34);
  box(warm, 0.83, 3.70, F + 0.27, 2.7, 0.03, 0.10);

  // second boutique bay, warm drapery and twin round light signs
  box('glow:#cf984e', 3.68, 0.3, F - 2.0, 2.35, 3.55, 0.08);
  box('wood:#5b3a1e', 3.2, 0.3, F - 1.35, 1.75, 1.05, 0.4);
  for (let i = 0; i < 6; i++) box('glow:#ffe0a6', 2.65 + i * 0.16, 1.7, F - 1.55, 0.07, 1.25, 0.05);
  box(glass, 3.68, 0.3, F - 0.08, 2.34, 3.5, 0.025);
  box('metal:#1d1b19', 4.35, 0.3, F - 0.16, 0.85, 3.45, 0.09);
  box('glass:#556a74', 4.35, 0.36, F - 0.09, 0.70, 3.28, 0.02);
  box('metal:#161616', 3.30, 2.72, F + 0.07, 1.18, 0.62, 0.10);
  ball('glow:#f7fcff', 3.30, 3.03, F + 0.14, 0.145, 0.145, 0.035, 10);
  ball('glow:#f7fcff', 3.78, 3.03, F + 0.14, 0.145, 0.145, 0.035, 10);

  // cool-lit right bay with ring logos
  box('glow:#8faabb', 6.45, 0.3, F - 1.9, 2.3, 3.55, 0.08);
  box('metal:#25282d', 6.45, 0.3, F - 1.1, 1.9, 0.75, 0.35);
  for (let i = 0; i < 4; i++) box('glow:#e4f1f9', 5.75 + i * 0.5, 1.7, F - 1.35, 0.08, 1.2, 0.04);
  box(glass, 6.45, 0.3, F - 0.05, 2.55, 3.5, 0.025);
  for (const x of [6.3, 6.83]) {
    ball('glow:#f4fbff', x, 3.02, F + 0.08, 0.17, 0.17, 0.03, 10);
    ball('metal:#1a222b', x, 3.02, F + 0.10, 0.108, 0.108, 0.018, 8);
  }
  box('metal:#1e2227', 7.35, 0.3, F - 0.15, 0.75, 3.4, 0.08);
  box('glass:#5c707a', 7.35, 0.36, F - 0.08, 0.62, 3.25, 0.02);

  // --- black fascia with seams and the illuminated SAM CENTER lettering ---
  box('metal:#0f1115', 0.1, 4.12, F + 0.24, 16.55, 2.20, 0.70);
  const panels = ['metal:#191b20', 'metal:#14161a', 'metal:#1d1f23', 'metal:#121418', 'metal:#181a1e'];
  for (let i = 0; i < 10; i++) {
    const x = -7.5 + i * 1.68;
    box(panels[(i * 3 + 1) % 5], x, 4.16, F + 0.52, 1.64, 2.12, 0.07);
  }
  box('metal:#2b2c30', 0.1, 4.12, F + 0.58, 16.5, 0.055, 0.09);
  box('metal:#2b2c30', 0.1, 6.26, F + 0.58, 16.5, 0.055, 0.09);
  box(warm, -3.15, 4.13, F + 0.38, 4.35, 0.035, 0.46);
  sign(-2.62, 5.16, F + 0.605, 6.5, 1.28, '', 'SAM CENTER', 'transparent', '#fff8e7', 0);

  // --- first floor: left open showroom, beige piers, right warm vitrines ---
  box(black, 0.1, 6.30, F + 0.02, 16.5, 0.30, 0.48);
  // left showroom interior
  box('glow:#f0ddb8', -3.7, 10.48, F - 1.05, 8.35, 0.07, 3.15);
  box('glow:#dfc8a0', -3.7, 6.58, F - 2.72, 8.35, 3.86, 0.08);
  for (const [x, w, c] of [[-6.4, 1.05, '#89884a'], [-5.1, 0.85, '#b8a154'], [-3.9, 0.70, '#77763f']]) {
    box('fabric:' + c, x, 7.35, F - 2.6, w, 2.1, 0.12);
  }
  for (let i = 0; i < 5; i++) {
    box('metal:#cfc3a7', -6.8 + i * 1.35, 7.25 + (i % 3) * 0.55, F - 2.38, 0.9, 0.10, 0.34);
    for (let j = 0; j < 3; j++) box(i % 2 ? 'glow:#f5d796' : 'wood:#5a4631', -6.95 + i * 1.35 + j * 0.26, 7.38 + (i % 3) * 0.55, F - 2.34, 0.13, 0.34, 0.10);
  }
  box('plaster:#d7c8a8', -1.4, 6.58, F - 1.7, 0.45, 3.86, 0.45);
  for (const x of [-7.85, -6.1, -4.25, -2.4, -0.4, 0.55]) box('metal:#3a3024', x, 6.58, F + 0.03, 0.075, 3.88, 0.14);
  box('metal:#3a3024', -3.65, 8.95, F + 0.03, 8.4, 0.075, 0.14);
  box(glass, -3.65, 6.6, F - 0.03, 8.25, 3.86, 0.02);
  for (let i = 0; i < 6; i++) {
    const x = -7.3 + i * 1.28, y = 10.18 - (i % 2) * 0.16;
    rod('glow:#fff0cf', [x, y, F - 1.15], [x + 0.95, y - 0.26, F - 0.5], 0.035, 0.025, 5);
  }
  for (let i = 0; i < 9; i++) ball('glow:#fff0cf', -7.4 + i * 0.9, 9.8 - (i % 2) * 0.2, F - 0.15, 0.05, 0.035, 0.05, 6);

  // central beige pier with blurred upper script sign rendered as abstract strokes
  box(stone, 0.72, 6.55, F - 0.12, 0.62, 4.18, 0.48);
  box('metal:#1b1c1e', -0.18, 7.95, F + 0.20, 2.5, 1.08, 0.12);
  for (let i = 0; i < 12; i++) {
    const x = -1.2 + i * 0.18, y = 8.45 + 0.22 * Math.sin(i * 1.9);
    ball('glow:#f8fbff', x, y, F + 0.28, 0.075, 0.12, 0.028, 7);
    if (i % 2) rod('glow:#f8fbff', [x, 8.2, F + 0.28], [x + 0.12, 8.70, F + 0.28], 0.026, 0.02, 5);
  }

  // right upper vitrines: beige travertine frame, amber interior, diagonal rods
  box(stone, 4.35, 6.30, F + 0.04, 7.15, 0.56, 0.42);
  box(stone, 4.35, 10.36, F + 0.04, 7.15, 0.68, 0.42);
  for (const x of [1.03, 4.28, 7.82]) box(stone, x, 6.8, F + 0.02, 0.48, 3.75, 0.42);
  box('glow:#d6a96a', 4.35, 6.86, F - 2.2, 6.8, 3.5, 0.08);
  box('glow:#efd095', 4.35, 10.30, F - 1.0, 6.7, 0.07, 2.9);
  box('wood:#6f4c2a', 2.4, 6.86, F - 1.50, 0.75, 1.3, 0.35);
  box('wood:#5b3d22', 5.7, 6.86, F - 1.55, 0.85, 1.15, 0.35);
  for (let i = 0; i < 7; i++) box(i % 2 ? 'glow:#ffe1a8' : 'metal:#3c2b1b', 2.95 + i * 0.5, 7.9 + (i % 3) * 0.55, F - 1.45, 0.30, 0.42, 0.14);
  box(glass, 4.35, 6.86, F - 0.04, 6.8, 3.44, 0.025);
  for (const [x0, x1] of [[1.3, 4.05], [4.52, 7.55]]) {
    rod('metal:#8a7655', [x0, 10.28, F - 0.06], [x1, 6.95, F - 0.06], 0.025, 0.025, 5);
    rod('metal:#b49a6e', [x0 + 0.3, 6.95, F - 0.08], [x1 - 0.2, 10.1, F - 0.08], 0.02, 0.02, 5);
  }
  for (let i = 0; i < 8; i++) ball('glow:#ffe7b4', 1.5 + i * 0.83, 10.2, F + 0.02, 0.055, 0.03, 0.04, 6);
  box('glow:#ffd48c', 5.8, 7.0, F - 0.12, 0.42, 3.1, 0.04);

  // cornice and parapet above the showrooms
  box(stone, 0.1, 11.04, F + 0.08, 16.55, 0.63, 0.66);
  box('metal:#2b2a27', 0.1, 11.67, F - 0.05, 16.5, 0.42, 0.52);
  box('concrete:#666055', 0.1, 12.09, F - 1.2, 16.4, 1.55, 3.7);

  // --- street furniture: planters, clipped shrubs, rope stanchions, scooter ---
  box(pale, -5.72, 0, -0.62, 0.86, 0.72, 0.84);
  box('concrete:#2c2b26', -5.72, 0.72, -0.62, 0.72, 0.05, 0.70);
  ball('fabric:#43522d', -5.72, 1.08, -0.62, 0.43, 0.38, 0.39, 8);
  for (const x of [-1.82, -1.16]) {
    lathe('stone:#8b8983', x, -0.78, 0, [[0.22, 0], [0.29, 0.48], [0.32, 0.55], [0.30, 0.58]], 14);
    box('concrete:#2b2822', x, 0.56, -0.78, 0.48, 0.03, 0.48);
    ball('fabric:#4e5c32', x, 0.99, -0.78, 0.36, 0.33, 0.34, 8);
  }
  box('stone:#aaa69b', -4.55, 0, -0.42, 0.52, 0.86, 0.17);
  box('metal:#2a2a28', -4.55, 0.24, -0.33, 0.20, 0.24, 0.025);
  for (const x of [-2.75, -1.70, -0.65]) {
    rod(chrome, [x, 0, -1.0], [x, 0.9, -1.0], 0.035, 0.035, 7);
    ball(chrome, x, 0.94, -1.0, 0.055, 0.055, 0.055, 8);
    box('metal:#26282b', x, 0, -1.0, 0.22, 0.05, 0.22);
  }
  for (const [xa, xb] of [[-2.75, -1.70], [-1.70, -0.65]]) {
    rod('metal:#171717', [xa, 0.88, -1.0], [(xa + xb) / 2, 0.74, -1.0], 0.022, 0.022, 5);
    rod('metal:#171717', [(xa + xb) / 2, 0.74, -1.0], [xb, 0.88, -1.0], 0.022, 0.022, 5);
  }
  for (const [x, z] of [[2.15, 0.82], [3.45, 0.95]]) {
    ball('metal:#17191c', x - 0.43, 0.30, z, 0.29, 0.29, 0.09, 8);
    ball('metal:#17191c', x + 0.45, 0.30, z, 0.29, 0.29, 0.09, 8);
    box('metal:#20252a', x, 0.34, z, 0.95, 0.20, 0.24);
    box('metal:#2f353b', x - 0.1, 0.54, z, 0.56, 0.13, 0.26);
    rod('metal:#3a4046', [x + 0.35, 0.35, z], [x + 0.52, 0.98, z], 0.028, 0.025, 6);
    rod('metal:#23272b', [x + 0.42, 0.98, z - 0.26], [x + 0.42, 0.98, z + 0.26], 0.025, 0.025, 6);
    box('glass:#94a9b6', x + 0.46, 0.82, z, 0.035, 0.42, 0.34);
  }

  // --- parked graphite saloon along the kerb, wheels dark, lamps warm ---
  const C = 5.75, RZ = 3.48, GY = -0.10;
  box('metal:#30343a', C, GY + 0.23, RZ, 3.85, 0.58, 1.62);
  box('metal:#3b4047', C - 0.05, GY + 0.76, RZ, 2.05, 0.50, 1.44);
  box('glass:#1a232b', C - 0.05, GY + 0.84, RZ, 1.74, 0.36, 1.46);
  for (const wx of [C - 1.25, C + 1.22]) for (const wz of [RZ - 0.78, RZ + 0.78]) {
    ball('metal:#131417', wx, GY + 0.33, wz, 0.32, 0.32, 0.12, 9);
    ball(steel, wx, GY + 0.33, wz + (wz > RZ ? 0.09 : -0.09), 0.16, 0.16, 0.035, 8);
  }
  for (const dz of [-0.52, 0.52]) {
    ball('glow:#fff0c2', C + 1.92, GY + 0.52, RZ + dz, 0.13, 0.09, 0.03, 7);
    ball('glow:#b8211d', C - 1.93, GY + 0.52, RZ + dz, 0.12, 0.08, 0.03, 7);
  }
  box('metal:#23272b', C + 1.93, GY + 0.22, RZ, 0.10, 0.20, 1.55);

  // --- plane trees along the pavement, canopies over the lit facade ---
  const tree = (x, z, s, seed) => {
    rod('wood:#746f58', [x, 0, z], [x + 0.16 * s, 4.3 * s, z - 0.1 * s], 0.17 * s, 0.105 * s, 7);
    box('concrete:#a7a390', x, 0, z, 0.86, 0.05, 0.86);
    for (let i = 0; i < 4; i++) {
      const a = i * 1.65 + seed, ex = x + Math.cos(a) * 1.55 * s, ey = (5.7 + (i % 2) * 1.1) * s;
      const ez = z + Math.sin(a) * 0.75 * s;
      rod('wood:#7b765f', [x + 0.13 * s, 3.7 * s, z - 0.07], [ex, ey, ez], 0.075 * s, 0.03 * s, 6);
      rod('wood:#868168', [x, 0.05, z], [x + 0.1 * s, 3.8 * s, z - 0.05], 0.155 * s, 0.10 * s, 6);
    }
    const greens = ['fabric:#3a4829', 'fabric:#46562f', 'fabric:#2f3b23', 'fabric:#566338', 'fabric:#4c5b31'];
    for (let i = 0; i < 14; i++) {
      const a = i * 2.35 + seed, rr = 0.75 + 0.55 * ((i * 5) % 7) / 6;
      const cx = x + Math.cos(a) * rr * 1.65 * s, cy = (6.35 + (i % 5) * 0.72 + 0.25 * Math.sin(i + seed)) * s;
      const cz = z + Math.sin(a) * rr * 0.95 * s + 0.15;
      const r = (0.72 + 0.30 * ((i * 3) % 5) / 4) * s;
      ball(greens[(i + seed) % 5 | 0], cx, cy, cz, r, r * 0.66, r * 0.82, 6);
    }
  };
  tree(-7.35, 1.15, 1.04, 0.3);
  tree(-0.78, 0.86, 0.96, 1.4);
  tree(2.65, 1.35, 0.92, 2.2);
  tree(5.95, 0.78, 1.02, 3.1);
  tree(8.85, 1.25, 1.08, 4.0);

  // --- road light trails and far-right lamp ---
  const trails = [
    [-1.0, 4.65, 11.0, 0.055, 'glow:#e9f2ff'], [1.8, 5.05, 8.5, 0.045, 'glow:#cfe0f6'],
    [-2.6, 5.55, 12.5, 0.085, 'glow:#f3f7ff'], [0.9, 6.0, 9.0, 0.035, 'glow:#bfd4ee'],
    [-1.3, 6.55, 13.5, 0.070, 'glow:#eaf3ff'], [2.4, 7.1, 7.0, 0.040, 'glow:#d7e5f8'],
    [-2.8, 7.75, 10.0, 0.060, 'glow:#f5f8ff'], [0.5, 6.35, 9.0, 0.050, 'glow:#d94a3f'],
    [1.6, 8.5, 8.0, 0.040, 'glow:#fff3e0'], [-0.5, 4.35, 7.0, 0.035, 'glow:#ffb26e'],
    [2.4, 9.1, 9.5, 0.045, 'glow:#f0f5ff'],
  ];
  for (const [x, z, w, h, k] of trails) box(k, x, -0.092, z, w, h, 0.09);
  rod('metal:#2e3033', [9.85, 0, 1.45], [9.85, 5.55, 1.45], 0.075, 0.055, 7);
  rod('metal:#2e3033', [9.85, 5.55, 1.45], [10.5, 5.8, 1.65], 0.05, 0.035, 6);
  ball('glow:#fff0c3', 10.55, 5.78, 1.68, 0.16, 0.10, 0.13, 8);
  for (const [dx, dy] of [[0.30, 0], [-0.3, 0], [0, 0.3], [0, -0.24]]) box('glow:#fff5da', 10.55 + dx, 5.78 + dy, 1.68, 0.14, 0.014, 0.014);
  ball('glow:#ffd48f', 11.45, 2.8, 0.45, 0.09, 0.07, 0.09, 7);
}
