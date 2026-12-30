// Rosha Department Store / Rosha Center, Niavaran (Ammar & Farmanieh), Tehran.
// Balad listing 479wHAiiQxMWNl: poi_photo-730696 (street entrance/GO SPORT front) and
// poi_photo-390668 (broad daylight elevation); Kojaro Rosha article (entrance photo).
const B0 = 'https://cdn.balad.ir/crowd-images/all/original/';
export const section = {
  title: 'Rosha Center · street elevation with the timber sign box',
  fa: 'روشا سنتر · نمای خیابانی با جعبهٔ چوبی نشان و ویترین شیشه‌ای',
  photos: [
    B0 + 'ei_1628869734584.jpg', // Balad poi_photo-390668, broad daylight elevation
    B0 + '7melOyucSixvU3-b73f67953f64493e8e45d678dbaedf9d.jpg', // Balad poi_photo-730696, street front
    'https://api2.kojaro.com/media/2021-5-7405cc05-d31f-40e4-ab13-65a5c1933b3c-67c4610ac1067c5ba7675e63' // Kojaro/Google Maps, entrance
  ],
  observed: 'A tall glazed bay of white mullions stands beside a cream travertine pier. Above the two-storey glass sits a projecting oak/orange timber box: a deep left loggia with ceiling downlights, a planter and small tree, and a slatted right panel carrying four white LED bands and the روشا / ROSHACENTER emblem. White ROSHA letters stand on the glass over the point-fixed glass entry canopy, with a slatted ceramic screen above the doors and a red روشا / GO SPORT panel on the cream wall. The street has a green-and-white curb, grey paving, orange flexible delineators, black bollards, a young staked tree and a conifer.',
  estimated: 'Dimensions are scaled from the door and two-storey glazing (roughly 16 m wide). The broad elevation is a promotional daylight view; street furniture and the red sport panel come from the separate real street photographs. The tall glazed tower above the timber box is compressed to a single attic band, and the parking bay on the left, interior mannequin/garment displays, wall-joint spacing, sign logo detail and plant shapes are simplified. Sign text is limited to lettering visible in the references.',
  camera: [-9.0, 1.65, 15.8],
  target: [0.3, 8.0, 0]
};

export function draw(b, sign) {
  const box = (...a) => b.box(...a), quad = (...a) => b.quad(...a), rod = (...a) => b.rod(...a);
  const fl = (...a) => b.floor(...a), disc = (...a) => b.disc(...a), ball = (...a) => b.ball(...a);
  const metal = 'metal:#c9c9c3', bright = 'metal:#ece9e0', steel = 'metal:#7d8484', aluminum = 'metal:#aeb4b4';
  const cream = 'stone:#e3dac8', joint = 'stone:#b6ab97', kerbW = 'stone:#e4e0d5', kerbG = 'tile:#3f6d50';
  const oak = 'wood:#a96a31', oakL = 'wood:#bd7c40', oakD = 'wood:#825026', oakDeep = 'wood:#55351f';
  const glassA = 'glass:#557581', glassB = 'glass:#648691', glassC = 'glass:#7699a2', glassL = 'glass:#b7c9cb';
  const glowW = 'glow:#fff3d8', glowC = 'glow:#ffe9bd', dark = 'metal:#202124';
  const pave = ['stone:#8f8b84', 'stone:#96928b', 'stone:#89857f', 'stone:#9b9790'];
  const {sin, cos, PI} = Math;
  const wave = i => (sin(i * 37.31 + 4.7) + 1) / 2;
  const pick = (a, i) => a[Math.floor(wave(i) * a.length) % a.length];
  const face = (k, x, y, z, w, h) => quad(k, [x, y, z], [x + w, y, z], [x + w, y + h, z], [x, y + h, z]);

  // Street, kerb and paving. Sidewalk datum is y=0; asphalt is 12 cm lower.
  box('concrete:#3c3d40', 0, -0.22, 12.8, 34, 0.10, 14.2);
  box('concrete:#85817a', 0, -0.18, 2.85, 34, 0.18, 5.7);
  for (let i = 0; i < 28; i++) for (let j = 0; j < 7; j++) {
    const x = -13.2 + i * 0.95, z = 0.36 + j * 0.77;
    fl(pave[(i * 5 + j * 3 + (i % 3)) % 4], x, z, 0.934, 0.754, 0.004 + (i + j) * 0.0003);
  }
  for (let i = -10; i <= 10; i++) {
    const k = Math.floor((i + 10) / 2) % 3 === 1 ? kerbW : kerbG;
    box(k, i * 1.62, -0.15, 5.78, 1.60, 0.21, 0.30);
  }
  for (let i = 0; i < 26; i++) {
    const x = -8 + i * 0.83 + wave(i) * 0.45, z = 6.2 + wave(i + 9) * 2.8;
    fl(i % 3 ? 'wood:#a58a43' : 'stone:#6f684c', x, z, 0.10 + 0.05 * wave(i), 0.035, -0.117);
  }
  // Orange-and-white flexible delineators on the carriageway.
  for (const [x, z] of [[-2.4, 10.7], [3.9, 10.1]]) {
    disc('metal:#a7482d', x, z, -0.12, 0.19, 0.19, 0.045, 14);
    rod('#c25b3c', [x, -0.075, z], [x, 0.84, z], 0.068, 0.054, 12);
    disc(bright, x, z, 0.24, 0.067, 0.067, 0.095, 12);
    disc(bright, x, z, 0.52, 0.062, 0.062, 0.095, 12);
    disc('#a7482d', x, z, 0.78, 0.057, 0.057, 0.065, 12);
  }
  // Black steel bollards along the sidewalk (right-hand frontage).
  for (const [x, z] of [[2.9, 4.95], [4.6, 4.95], [6.25, 4.95], [7.7, 4.95], [-6.9, 4.95], [-8.4, 4.95]]) {
    disc(dark, x, z, 0, 0.125, 0.125, 0.035, 12);
    rod(dark, [x, 0.03, z], [x, 0.83, z], 0.058, 0.05, 10);
    ball(dark, x, 0.855, z, 0.061, 0.05, 0.061, 10);
  }

  // Building mass: left flank, rear wall and right travertine volume.
  box('stone:#cfc6b5', -8.12, 0, -1.95, 0.25, 9.8, 3.9);
  box('stone:#cfc6b5', -8.12, 15.0, -1.95, 0.25, 1.75, 3.9);
  box('plaster:#b9ac97', -3, 0, -3.94, 10, 16.75, 0.14);
  box(cream, 5.925, 0, -1.89, 4.15, 16.75, 4.03);       // right cream slab
  box(cream, 2.225, 0, -1.89, 0.45, 16.75, 4.03);       // narrow left return
  box(cream, 3.15, 0, -1.89, 1.40, 5.50, 4.03);         // below stair slot
  box(cream, 3.15, 15.35, -1.89, 1.40, 1.40, 4.03);     // above stair slot
  // Recessed glazed stair slot with mullions and a warm stair wall behind.
  box('stone:#c2b6a2', 3.15, 5.50, -0.42, 1.34, 9.85, 0.10);
  box('plaster:#bca986', 3.15, 5.50, -0.72, 1.34, 9.85, 0.10);
  face(glassB, 2.49, 5.54, -0.20, 1.30, 9.77);
  for (let y = 5.52; y < 15.34; y += 1.41) box(metal, 3.15, y, -0.17, 1.38, 0.055, 0.12);
  box(metal, 3.15, 5.52, -0.17, 0.055, 9.80, 0.12);
  for (const x of [2.48, 3.82]) box(metal, x, 5.52, -0.16, 0.06, 9.83, 0.16);
  for (let k = 0; k < 4; k++) box(glowC, 3.15, 6.45 + k * 2.38, -0.60, 0.78, 0.035, 0.05);
  // Cream panel joints (staggered courses, omitted behind the stair slot).
  for (let y = 0.62; y < 16.7; y += 0.61) {
    for (const [a, c] of [[2.02, 2.46], [2.46, 3.84], [3.84, 8.0]]) {
      if (a === 2.46 && y > 5.48 && y < 15.38) continue;
      face(joint, a, y, 0.129, c - a - 0.012, 0.016);
    }
    for (let x = 2.56 + ((Math.round(y / 0.61) % 2) ? 0.95 : 0); x < 7.95; x += 1.28) {
      if (x > 2.45 && x < 3.85 && y > 5.48 && y < 15.38) continue;
      face(joint, x, y, 0.13, 0.014, 0.585);
    }
  }
  for (const y of [10.85, 12.05, 13.3, 14.55]) box('wood:#c48749', 7.28, y - 0.055, 0.14, 1.42, 0.11, 0.03);

  // Parking bay at the left with barrier, signs and ceiling strips.
  box('stone:#c9bfae', -6.4, 3.15, -0.02, 2.6, 1.20, 0.36);
  box('concrete:#595956', -6.4, 0, -2.1, 2.52, 0.05, 3.2);
  box('concrete:#66655f', -7.70, 0, -1.9, 0.12, 3.15, 3.6);
  box('concrete:#66655f', -5.10, 0, -1.9, 0.12, 3.15, 3.6);
  box('plaster:#817d74', -6.4, 3.07, -1.9, 2.6, 0.10, 3.6);
  box('concrete:#4f4e4b', -6.4, 0, -3.64, 2.8, 3.15, 0.12);
  for (const z of [-0.8, -1.9, -3.0]) box(glowW, -6.4, 3.045, z, 1.9, 0.025, 0.10);
  box('stone:#d7d0c3', -5.04, 0, 0.72, 0.22, 1.02, 0.24);
  rod('metal:#d7d3c8', [-5.0, 1.04, 0.68], [-7.15, 1.04, 0.68], 0.035, 0.035, 8);
  for (const x of [-5.45, -6.15, -6.85]) box('#b6382d', x, 1.005, 0.68, 0.24, 0.07, 0.075);
  for (const x of [-6.95, -5.95]) {
    box('metal:#f1ede4', x, 3.42, 0.185, 0.56, 0.18, 0.025);
    for (const dx of [-0.16, 0.16]) ball('#b7362b', x + dx, 3.51, 0.203, 0.048, 0.048, 0.012, 8);
  }
  sign(-4.75, 1.48, 0.205, 0.36, 0.46, '', 'P', '#2864a1', '#f8f6ef', 0);

  // Ground-floor storefront, door frames, glazing and warm interior.
  box('stone:#b9ae9b', -4.72, 0, 0.02, 0.64, 4.35, 0.32);
  box('stone:#b9ae9b', -7.85, 0, 0.02, 0.30, 4.35, 0.32);
  box('stone:#d2c9ba', -2.0, 0.16, -1.8, 6.6, 0.04, 3.5);
  box('plaster:#c3b39c', -1.7, 0.20, -3.48, 6.9, 3.65, 0.10);
  box('plaster:#d6cebf', -1.7, 3.80, -1.8, 6.9, 0.12, 3.5);
  for (const z of [-0.9, -2.2]) box(glowW, -1.7, 3.76, z, 5.4, 0.035, 0.09);
  for (const x of [-2.8, -1.5, -0.2, 0.85]) for (let k = 0; k < 8; k++)
    ball(glowC, x, 1.15 + k * 0.31, -0.62, 0.024, 0.024, 0.024, 6);
  box('wood:#9d704b', -3.75, 0.20, -2.55, 1.15, 1.05, 0.45);
  box('wood:#b7895f', -0.55, 0.20, -2.35, 0.85, 1.65, 0.35);
  // Twin glass door leaves with transom, frames and pull handles.
  for (let k = 0; k < 4; k++) face(glassA, -3.29 + k * 1.115, 0.235, -0.095, 1.03, 2.245);
  face(glassB, -3.32, 2.56, -0.095, 4.43, 0.37);
  for (const x of [-3.36, -2.24, -1.13, -0.01, 1.11]) box(aluminum, x, 0.16, -0.05, 0.065, 2.39, 0.13);
  box(aluminum, -1.125, 0.16, -0.05, 4.56, 0.075, 0.14);
  box(aluminum, -1.125, 2.48, -0.05, 4.56, 0.08, 0.14);
  for (const x of [-1.18, -0.07]) rod(metal, [x, 0.92, 0.02], [x, 1.58, 0.02], 0.025, 0.025, 8);
  for (const x of [-4.35, 1.55]) {
    face(glassB, x - 0.39, 0.16, -0.05, 0.78, 2.74);
    box(aluminum, x - 0.44, 0.16, -0.03, 0.055, 2.80, 0.13);
    box(aluminum, x + 0.44, 0.16, -0.03, 0.055, 2.80, 0.13);
  }
  // Louvered ceramic screen above the doors.
  box('metal:#3a3632', -1.25, 2.95, 0.055, 6.32, 0.90, 0.10);
  const tileCols = ['stone:#cec0a6', 'stone:#c4b69b', 'stone:#d5c8ae', 'stone:#bbae96'];
  for (let r = 0; r < 7; r++) for (let c = 0; c < 39; c++) {
    const x = -4.34 + c * 0.161 + (r % 2) * 0.08;
    if (x > 1.86) continue;
    box(tileCols[(c * 3 + r * 5) % 4], x, 2.985 + r * 0.121, 0.162, 0.105, 0.105, 0.10);
  }
  // Two shallow stone entrance steps.
  box('stone:#a29b90', -1.2, 0, 0.74, 6.34, 0.16, 1.46);
  box('stone:#b4ada1', -1.2, 0, 1.70, 6.34, 0.08, 0.55);
  face('stone:#d2cabe', -4.34, 0.145, 1.48, 6.30, 0.02);
  face('stone:#cdc5b8', -4.34, 0.075, 1.985, 6.30, 0.018);

  // Curtain wall grid over the two display storeys.
  face(glassB, -8, 3.85, -0.045, 10, 0.50);
  box('stone:#b6ad9e', -3, 4.35, 0.0, 10.05, 0.10, 0.22);
  box('stone:#b6ad9e', -3, 9.68, 0.0, 10.05, 0.12, 0.24);
  const bayX = [-8, -6.75, -5.5, -4.25, -3.0, -1.75, -0.5, 0.75, 2.0];
  for (let i = 0; i < bayX.length - 1; i++) {
    for (const [y0, y1, lev] of [[4.35, 7.05, 0], [7.05, 9.68, 1]]) {
      const key = [glassA, glassB, glassC, glassA, glassB][(i + lev * 2) % 5];
      face(key, bayX[i] + 0.008, y0, -0.045, bayX[i + 1] - bayX[i] - 0.015, y1 - y0 - 0.01);
    }
  }
  for (const x of bayX) {
    box(aluminum, x, 4.35, 0.01, 0.065, 5.45, 0.14);
    box(aluminum, x, 3.85, 0.01, 0.065, 0.50, 0.14);
  }
  for (const y of [4.35, 7.05, 9.62]) box(aluminum, -3, y, 0.0, 10.02, 0.075, 0.15);
  // Pale angular reflections seen across the upper glazing.
  const refl = (x, y, w, h, k, d) => quad(k, [x, y, 0.025], [x + w, y + h, 0.025], [x + w + d, y + h + 0.28, 0.025], [x + d, y + 0.28, 0.025]);
  refl(-7.7, 7.7, 2.6, 0.85, glassL, 0.55); refl(-5.3, 8.45, 1.95, 0.55, 'glass:#9fb5b9', 0.35);
  refl(-4.4, 7.35, 2.25, 0.50, glassL, 0.30); refl(-1.9, 7.85, 1.75, 0.62, 'glass:#a9bdc0', 0.45);
  refl(0.25, 7.35, 1.05, 0.42, glassL, 0.2); refl(-7.25, 4.95, 1.25, 0.48, 'glass:#9bb2b7', 0.3);
  refl(-2.95, 4.62, 1.28, 0.35, glassL, 0.2);

  // Display floors behind the glass: slabs, lighting, rails and simplified garments.
  box('stone:#d4cabc', -3, 4.35, -1.95, 10, 0.12, 3.8);
  box('stone:#d4cabc', -3, 7.05, -1.95, 10, 0.12, 3.8);
  box('plaster:#d6cebf', -3, 9.42, -1.95, 10, 0.20, 3.8);
  for (const [y, lev] of [[7.04, 0], [9.42, 1]]) {
    for (const z of [-0.65, -1.75, -2.85]) box(glowW, -3, y - 0.025, z, 8.6, 0.025, 0.07);
    for (let i = 0; i < 14; i++) disc(glowW, -7.4 + i * 0.68, (i % 3 === 0 ? -1.15 : -2.2), y - 0.04, 0.05, 0.05, 0.02, 8);
    const floorY = lev ? 7.17 : 4.47;
    rod(steel, [-7.2, floorY + 1.82, -2.0], [1.4, floorY + 1.82, -2.0], 0.025, 0.025, 8);
    const cols = ['fabric:#b53a34', 'fabric:#345d86', 'fabric:#d7a33f', 'fabric:#e6ded0', 'fabric:#2c303b', 'fabric:#4d7a67'];
    for (let i = 0; i < 8; i++) {
      const x = -6.75 + i * 0.95, k = cols[(i + lev * 3) % cols.length];
      box(k, x, floorY + 1.05, -2.0, 0.36, 0.66, 0.13);
      box(k, x, floorY + 0.19, -2.0, 0.30, 0.86, 0.12);
      rod(steel, [x, floorY + 1.72, -2.0], [x, floorY + 1.82, -2.0], 0.018, 0.018, 6);
    }
    for (let i = 0; i < 4; i++) {
      const x = -6.3 + i * 1.72, k = cols[(i + 2 + lev) % cols.length];
      rod(metal, [x, floorY, -2.75], [x, floorY + 1.82, -2.75], 0.035, 0.035, 8);
      disc(aluminum, x, -2.75, floorY, 0.22, 0.22, 0.025, 12);
      ball('plaster:#e7dfd2', x, floorY + 1.71, -2.75, 0.115, 0.14, 0.115, 8);
      box(k, x, floorY + 0.92, -2.75, 0.40, 0.66, 0.20);
      box(k, x, floorY + 0.06, -2.77, 0.34, 0.88, 0.18);
    }
  }
  // Small display shelf and warm ceiling on the ground floor.
  box('wood:#b49169', -4.25, 0.55, -1.55, 0.35, 1.4, 2.0);
  box('metal:#34383a', -4.25, 1.05, -0.52, 0.10, 0.05, 1.95);
  box('metal:#34383a', -4.25, 1.68, -0.52, 0.10, 0.05, 1.95);

  // Point-fixed glass canopy with five tapered white beams.
  const cA = [-4.85, 4.11, 0.04], cB = [-4.85, 3.92, 2.66], cC = [2.02, 3.92, 2.66], cD = [2.02, 4.11, 0.04];
  quad('glass:#a9c5cc', cA, cB, cC, cD, 3.2, 1.4);
  quad('glass:#9dbbc2', [cA[0], cA[1] - 0.035, cA[2]], [cB[0], cB[1] - 0.035, cB[2]],
    [cC[0], cC[1] - 0.035, cC[2]], [cD[0], cD[1] - 0.035, cD[2]], 3.2, 1.4);
  rod(metal, cB, cC, 0.035, 0.035, 8);
  rod(metal, cA, cB, 0.035, 0.035, 8);
  rod(metal, cD, cC, 0.035, 0.035, 8);
  function wedge(x) {
    const r = {y0: 4.18, y1: 4.78, z: 0.03, hw: 0.068}, t = {y0: 3.88, y1: 4.03, z: 2.76, hw: 0.052};
    const p = (q, sx, sy) => [x + sx * q.hw, sy ? q.y1 : q.y0, q.z];
    const r0 = p(r, -1, 0), r1 = p(r, 1, 0), r2 = p(r, 1, 1), r3 = p(r, -1, 1);
    const t0 = p(t, -1, 0), t1 = p(t, 1, 0), t2 = p(t, 1, 1), t3 = p(t, -1, 1);
    const m = 'metal:#ddd9cf';
    quad(m, r0, r1, t1, t0); quad(m, r3, r2, t2, t3);
    quad(m, r0, t0, t3, r3); quad(m, r1, r2, t2, t1);
    quad(m, t0, t1, t2, t3); quad(m, r0, r3, r2, r1);
    disc(steel, x, 2.72, 3.87, 0.045, 0.045, 0.055, 10);
    disc(glowC, x, 1.55, 3.79, 0.055, 0.055, 0.018, 8);
  }
  for (const x of [-4.25, -2.8, -1.35, 0.1, 1.55]) wedge(x);
  for (const x of [-3.25, -0.65, 0.95]) rod(steel, [x, 3.82, 0.08], [x, 4.70, 2.32], 0.018, 0.018, 6);

  // ROSHA letters on the glass with small stand-offs.
  for (let i = 0; i < 7; i++) for (const y of [5.48, 6.46])
    rod(steel, [-3.75 + i * 0.72, y, -0.03], [-3.75 + i * 0.72, y, 0.105], 0.022, 0.022, 6);
  sign(-1.38, 5.97, 0.115, 4.95, 1.13, '', 'ROSHA', 'transparent', '#f2efe7', 0);

  // Timber sign box above the glazing: shell, loggia, planter and slatted panel.
  box(oakD, -8.05, 9.8, 0.16, 0.10, 5.2, 1.43);          // visible left side
  box(oakD, -3.0, 9.8, -0.52, 10.05, 5.2, 0.12);          // back of box
  box(oak, -0.975, 9.8, 0.44, 6.05, 5.2, 0.88);           // solid sign panel
  box(oak, -3.0, 14.55, 0.44, 10.08, 0.45, 0.88);         // header
  box(oak, -7.76, 9.8, 0.44, 0.44, 5.2, 0.88);            // loggia left cheek
  box(oak, -5.78, 9.8, 0.44, 3.56, 0.25, 0.88);           // loggia bottom sill
  box(oakDeep, -5.75, 10.05, -0.40, 3.58, 4.50, 0.08);    // loggia back
  box(oakD, -7.48, 10.05, 0.16, 0.08, 4.50, 1.34);
  box(oakD, -3.96, 10.05, 0.16, 0.08, 4.50, 1.34);
  box(oakD, -5.66, 14.50, 0.16, 3.46, 0.08, 1.34);
  box(oakD, -5.66, 10.05, 0.54, 3.46, 0.05, 0.68);
  for (let i = 0; i < 18; i++) {
    const x = -7.42 + i * 0.19;
    box(i % 3 ? oakD : oak, x, 10.10, -0.35, 0.105, 4.38, 0.05);
  }
  for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++)
    disc(glowW, -6.75 + c * 0.99, -0.10 + r * 0.55, 14.47, 0.052, 0.052, 0.025, 8);
  // Slatted front of the sign panel.
  for (let i = 0; i < 58; i++) {
    const x = -3.94 + i * 0.103;
    box([oak, oakL, oak, 'wood:#b27339', oakD][i % 5], x, 9.82, 0.915, 0.088, 5.16, 0.06);
  }
  for (let i = 0; i < 11; i++) {
    const z = -0.46 + i * 0.125;
    box(i % 3 ? oak : oakL, -8.115, 9.82, z, 0.045, 5.16, 0.095);
  }
  for (const y of [10.85, 12.05, 13.3, 14.55]) {
    box(glowW, -0.975, y - 0.055, 0.955, 5.86, 0.11, 0.05);
    box(glowW, -8.16, y - 0.055, 0.16, 0.05, 0.11, 1.30);
  }
  // Planter trough, low shrubs and small tree inside the loggia.
  box('stone:#63777b', -5.82, 10.05, 0.08, 2.06, 0.38, 0.68);
  box('#3f352a', -5.82, 10.42, 0.08, 1.90, 0.035, 0.54);
  for (let i = 0; i < 13; i++) {
    const x = -6.72 + i * 0.14 + 0.05 * wave(i), y = 10.60 + 0.20 * wave(i + 3), z = 0.04 + 0.19 * wave(i + 8);
    ball(['#3f6834', '#4f7d3e', '#335a2c'][i % 3], x, y, z, 0.17 + 0.09 * wave(i + 2), 0.15 + 0.08 * wave(i), 0.16, 7);
  }
  rod('wood:#70533b', [-4.72, 10.42, 0.14], [-4.66, 12.05, 0.05], 0.045, 0.025, 8);
  rod('wood:#70533b', [-4.68, 11.15, 0.10], [-4.34, 11.52, -0.04], 0.025, 0.012, 6);
  rod('wood:#70533b', [-4.68, 11.45, 0.08], [-5.02, 11.92, 0.15], 0.025, 0.012, 6);
  for (const [x, y, z, r] of [[-4.58, 12.12, 0.02, 0.34], [-4.25, 11.68, -0.04, 0.26],
    [-4.92, 11.92, 0.12, 0.27], [-4.72, 11.36, 0.08, 0.22], [-4.42, 12.35, 0.04, 0.20]]) {
    ball('#3c6c36', x, y, z, r, r * 0.86, r, 7);
    ball('#4d7e3d', x + r * 0.26, y + r * 0.22, z + r * 0.22, r * 0.56, r * 0.50, r * 0.56, 6);
  }
  // Emblem on the timber panel.
  sign(-0.92, 12.56, 0.985, 2.55, 1.55, 'روشا', 'ROSHACENTER', 'transparent', '#362518', 0);

  // Compressed attic glazing, white diagonal screen rods and roof rail.
  box('concrete:#555b60', -3.0, 15.0, -1.95, 10.0, 1.6, 3.1);
  const topX = [-7.85, -6.35, -4.85, -3.35, -1.85, -0.35, 1.15, 2.0];
  for (let i = 0; i < topX.length - 1; i++)
    face([glassB, glassA, glassC][i % 3], topX[i] + 0.006, 15.02, -0.36, topX[i + 1] - topX[i] - 0.012, 1.56);
  for (const x of topX) box(bright, x, 15.0, -0.34, 0.055, 1.58, 0.13);
  for (const y of [15.02, 15.80, 16.56]) box(bright, -2.92, y, -0.35, 10.02, 0.06, 0.14);
  for (const [a, c] of [[[-7.2, 15.1], [-5.35, 16.45]], [[-5.1, 15.12], [-2.8, 16.45]],
    [[-2.6, 15.1], [-0.35, 16.45]], [[-0.1, 15.12], [1.7, 16.4]], [[-6.1, 16.42], [-4.9, 15.12]], [[0.2, 16.42], [1.2, 15.2]]]) {
    rod(bright, [a[0], a[1], -0.28], [c[0], c[1], -0.28], 0.035, 0.035, 7);
  }
  box('metal:#d6d3ca', -3.0, 16.56, -1.95, 10.2, 0.24, 3.2);
  rod(metal, [-7.8, 17.06, -0.18], [1.9, 17.06, -0.18], 0.028, 0.028, 7);
  for (let i = 0; i < 7; i++) rod(metal, [-7.8 + i * 1.615, 16.80, -0.18], [-7.8 + i * 1.615, 17.06, -0.18], 0.022, 0.022, 6);
  box('metal:#cbc6ba', 5.0, 16.72, -1.89, 6.08, 0.18, 4.06);

  // Red GO SPORT board on the cream wall, lettering as photographed.
  box('#7b1d20', 4.82, 2.06, 0.175, 4.20, 1.84, 0.07);
  box('#ae2428', 4.82, 2.10, 0.18, 4.12, 1.76, 0.07);
  sign(4.62, 3.05, 0.225, 2.20, 1.08, 'روشا', '', 'transparent', '#f7eee8', 0);
  sign(3.16, 2.44, 0.226, 0.52, 0.36, '', 'GO SPORT', '#1e2224', '#f5efea', 0);
  // A small wall light and base planter by the right edge.
  box(steel, 7.55, 2.55, 0.16, 0.10, 1.15, 0.10);
  box(glowW, 7.55, 2.68, 0.215, 0.045, 0.72, 0.025);

  // Young staked street tree in front of the cream pier.
  fl('stone:#4a453c', 2.72, 1.62, 0.78, 0.78, 0.008);
  rod('wood:#5e5143', [2.72, 0, 1.62], [2.64, 2.66, 1.58], 0.045, 0.018, 8);
  for (const dx of [-0.11, 0.11]) rod('wood:#b8a27c', [2.72 + dx, 0, 1.58], [2.72 + dx, 1.62, 1.58], 0.025, 0.022, 6);
  rod('wood:#b8a27c', [2.63, 1.45, 1.58], [2.81, 1.45, 1.58], 0.025, 0.025, 6);
  for (let i = 0; i < 8; i++) {
    const a = i * 2.3, y = 1.85 + i * 0.11, r = 0.26 + 0.12 * wave(i);
    const tx = 2.67 + cos(a) * r, tz = 1.6 + sin(a) * r * 0.7;
    rod('wood:#665240', [2.67, y - 0.14, 1.6], [tx, y + 0.12, tz], 0.014, 0.007, 5);
    for (let j = 0; j < 3; j++) ball(i % 4 ? '#7d9b52' : '#a8b96b', tx + (wave(i * 3 + j) - 0.5) * 0.13,
      y + 0.11 + (j % 2) * 0.07, tz + (wave(i * 5 + j) - 0.5) * 0.13, 0.055, 0.035, 0.055, 5);
  }
  box('stone:#c9c4b8', 7.55, 0, 1.75, 1.35, 0.44, 1.15);
  box('#40382c', 7.55, 0.44, 1.75, 1.18, 0.035, 0.98);
  rod('wood:#5d4b37', [7.55, 0.44, 1.75], [7.52, 4.35, 1.72], 0.085, 0.035, 9);
  for (let t = 0; t < 9; t++) {
    const y = 1.12 + t * 0.39, rad = 1.18 * (1 - t / 10) + 0.08;
    for (let k = 0; k < 11; k++) {
      const a = k * 2.48 + t * 0.7, u = 7.52 + cos(a) * rad, v = 1.72 + sin(a) * rad * 0.85;
      const drop = 0.16 + 0.12 * wave(t * 9 + k);
      quad(k % 3 ? 'wood:#46543c' : 'wood:#566649', [7.52, y + 0.18, 1.72], [u, y - drop, v],
        [u + cos(a + 1.57) * 0.10, y - drop - 0.05, v + sin(a + 1.57) * 0.10], [7.52, y + 0.02, 1.72]);
      quad(k % 2 ? '#3e4c37' : '#526247', [7.52, y + 0.10, 1.72], [u, y - drop + 0.02, v],
        [u - cos(a + 1.57) * 0.09, y - drop - 0.04, v - sin(a + 1.57) * 0.09], [7.52, y - 0.03, 1.72]);
    }
  }
  // Two sagging overhead service cables crossing in front of the façade.
  for (const [y0, z0, sag] of [[8.9, 2.2, 0.55], [7.7, 1.5, 0.32]]) {
    const pts = [];
    for (let i = 0; i <= 10; i++) {
      const t = i / 10;
      pts.push([-12 + t * 24, y0 - Math.abs(t - 0.52) * 1.1 - sag * sin(t * PI), z0 + 0.25 * sin(t * PI)]);
    }
    for (let i = 1; i < pts.length; i++) rod('metal:#232426', pts[i - 1], pts[i], 0.014, 0.014, 5);
  }
}
