// Bahar Hotel (هتل بهار), Enghelab St at Bahar Jonubi, Tehran — roster e74.
// Verified on eghamat24 TehranHotels/BaharHotel.html (coordinates 35.702109, 51.428431 match
// the roster pin within 6 m; address Enghelab, corner of Bahar Jonubi, No. 5). Photos inspected:
// Tehran-Bahar-02 exterior corner frontage; -03 hotel parking gate; -01 hotel dining hall;
// -15 reception; -17 lobby lounge; -16 breakfast room; -04..-14, -18, -19 guest rooms/bath.
export const venue = {
  name: 'Bahar Hotel · Enghelab', fa: 'هتل بهار',
  photos: ['https://www.eghamat24.com/TehranHotels/BaharHotel.html'],
  observed: 'Exact 3-star Bahar Hotel at the Enghelab / Bahar Jonubi corner: three storeys (ground-floor shops plus two hotel floors) in pale beige stone cladding, with a broad rounded corner bay, projecting curved ground canopy, tall curved neon fascia carrying glowing orange "Bahar Hotel", a pink stepped spire logo and "هتل بهار", white-framed corner windows with brown/gold curtains, wraparound curved roof cornice, and a white rooftop billboard with red trim reading "هتل بهار / Bahar Hotel" on a steel frame with a rooftop antenna. The ground floor is a row of bright retail bays beside a recessed warm-lit entrance on the right; the corner shop has curved glass, bright white interior, colourful clothing displays, orange "بهار / BAHAR" lettering and "77684005" phone numbers, with a spiky potted plant at the corner and a dark streetlamp in front. Balconies/recesses and sash windows repeat along both wings. Interiors also inspected: reception (striped slat wall, CCTV TVs in wood frame, white disc pendant cloud, purple cove, trellis mirror/key wall, marble L-counter), dining hall (turquoise/cream geometric ceiling, blue diamond tile dado, Persian miniature murals, mirror mosaic column, chandeliers, bentwood chairs), lobby lounge, breakfast room and guest rooms.',
  estimated: 'Wing width, depth and bay counts are compressed from the wide-angle dusk photo to fit the venue lot; the actual building extends farther along both streets. The hotel reception door is not legible in the exterior photo, so the entry is placed at the warm recessed ground-floor doorway right of the corner shop (matching the lit recess visible there); the glazed reception door itself is documented in photo 15. Upper-floor interiors, rear/side elevations, exact shop merchandise, and neon logo detail are simplified original geometry; no photo textures or copied graphics.',
  width: 11.8, depth: 9.0, entry: 3.35,
  eye: [-0.2, 8.6, 0.215], aim: [-0.2, -0.6],
  solids: [
    [0,-8.94,5.9,.08], [-5.86,-4.9,.08,4.05], [5.86,-4.9,.08,4.05],
    [-0.9,-5.0,5.0,3.95], [5.05,-5.0,.8,3.95],
    [-4.12,-.5,1.78,.3], [0.5,-.45,1.55,.35], [1.86,-.5,.58,.32],
    [-0.55,-.45,1.75,.35], [5.0,-.5,.92,.32],
    [2.48,-.55,.09,.36], [4.22,-.55,.09,.36],
    [-1.75,2.15,.12,.12], [1.48,.42,.26,.22],
  ],
};

export function draw(b, sign) {
  const { sin, cos, PI, abs } = Math, D = PI / 180;
  const XC = -0.55, ZC = -2.2, AR = 2.2, WZ = -0.94, ZG = -0.22;
  const XL = -5.9, XR = 5.9;
  const stone = 'stone:#cec5b5', stoneD = 'stone:#c4bbab', stoneL = 'stone:#d6cdbd',
    trim = 'stone:#b8ae9e', seam = '#b4aa9a', white = 'plaster:#ebe6db',
    frame = 'metal:#6b5b46', gold = 'metal:#c9a25c', pvc = 'plaster:#e8e3d8',
    glass = 'glass:#c6d9d8', dark = '#372b21';

  // Oriented box (yaw about +Y, facing +Z when yaw = 0).
  const rbox = (key, x, y, z, w, h, d, a = 0) => {
    if (!a) { b.box(key, x, y, z, w, h, d); return; }
    const c = cos(a), s = sin(a);
    const P = (lx, ly, lz) => [x + lx * c + lz * s, y + ly, z - lx * s + lz * c];
    const A = P(-w/2,0,-d/2), B = P(w/2,0,-d/2), C = P(w/2,0,d/2), E = P(-w/2,0,d/2);
    const F = P(-w/2,h,-d/2), G = P(w/2,h,-d/2), H = P(w/2,h,d/2), I = P(-w/2,h,d/2);
    b.quad(key,A,B,C,E); b.quad(key,F,G,H,I); b.quad(key,A,B,G,F);
    b.quad(key,E,C,H,I); b.quad(key,A,E,I,F); b.quad(key,B,C,H,G);
  };
  const box = (...a) => b.box(...a);
  const AP = (r, a, y) => [XC + r * cos(a), y, ZC + r * sin(a)];
  const arcBand = (key, r, y0, y1, a0 = 35 * D, a1 = 145 * D, n = 18) => {
    for (let i = 0; i < n; i++) {
      const a = a0 + (a1 - a0) * i / n, c = a0 + (a1 - a0) * (i + 1) / n;
      b.quad(key, AP(r, a, y0), AP(r, c, y0), AP(r, c, y1), AP(r, a, y1));
    }
  };
  const arcSlab = (key, r0, r1, y0, y1, a0 = 35 * D, a1 = 145 * D, n = 18) => {
    for (let i = 0; i < n; i++) {
      const a = a0 + (a1 - a0) * i / n, c = a0 + (a1 - a0) * (i + 1) / n;
      b.quad(key, AP(r0, a, y1), AP(r0, c, y1), AP(r1, c, y1), AP(r1, a, y1));
      b.quad(key, AP(r0, a, y0), AP(r0, c, y0), AP(r1, c, y0), AP(r1, a, y0));
      b.quad(key, AP(r1, a, y0), AP(r1, c, y0), AP(r1, c, y1), AP(r1, a, y1));
    }
  };

  /* ---------------- building mass, roof and side returns ---------------- */
  box('concrete:#5e5a53', 0, -0.16, -4.5, 11.8, 0.16, 9.0);
  box(stoneD, 0, 0, -5.0, 11.72, 8.3, 8.0);
  box('concrete:#6d6860', 0, 8.3, -5.0, 11.8, 0.46, 8.0);
  box(stone, -4.125, 3.72, -1.0, 3.55, 4.6, 0.12);
  box(stone, 3.575, 3.72, -1.0, 4.65, 4.6, 0.12);
  // curved corner wall in subtly varied stone panels
  for (let i = 0; i < 18; i++) {
    const a = 35 * D + 110 * D * i / 18, c = 35 * D + 110 * D * (i + 1) / 18;
    const key = ['stone:#cdc4b4', 'stone:#d1c8b8', 'stone:#c9c0b0'][i % 3];
    b.quad(key, AP(AR, a, 3.72), AP(AR, c, 3.72), AP(AR, c, 8.30), AP(AR, a, 8.30));
  }
  // panel joints on wings and corner
  for (const x of [-5.15, -4.35, -3.55, -2.72])
    box(seam, x, 3.78, WZ + 0.006, 0.016, 4.44, 0.014);
  for (const x of [2.05, 2.9, 4.72, 5.52])
    box(seam, x, 3.78, WZ + 0.006, 0.016, 4.44, 0.014);
  for (const y of [4.08, 5.45, 6.53, 7.94]) {
    box(seam, -4.125, y, WZ + 0.008, 3.5, 0.016, 0.014);
    box(seam, 3.575, y, WZ + 0.008, 4.6, 0.016, 0.014);
  }
  // curved corner projecting bands: ground canopy, neon fascia and roof cornice
  arcSlab(stoneL, AR, AR + 0.70, 3.42, 3.74);
  arcSlab('stone:#d0c7b8', AR, AR + 0.76, 5.52, 6.42);
  arcSlab('concrete:#8e877c', AR + 0.762, AR + 0.782, 5.52, 6.42);
  arcSlab('stone:#d7cebf', AR, AR + 0.68, 8.30, 8.78);
  // wing canopies, balcony ledges and cornices
  for (const s of [-1, 1]) {
    const x = s < 0 ? -4.125 : 3.575, w = s < 0 ? 3.55 : 4.65;
    box(stoneL, x, 3.42, -0.54, w, 0.32, 0.80);
    box('stone:#cfc6b7', x, 5.52, -0.66, w, 0.34, 0.56);
    box(stoneL, x, 8.30, -0.66, w, 0.48, 0.56);
    box('stone:#bfb6a6', x, 8.22, -0.63, w, 0.08, 0.52);
  }
  // vertical junction piers between curved bay and wings
  for (const x of [-2.38, 1.28])
    box(stoneL, x, 3.74, WZ + 0.03, 0.26, 4.56, 0.26);
  // shallow curved underside lamps in ground canopy soffit
  for (const deg of [52, 72, 90, 108, 128]) {
    const p = AP(AR + 0.35, deg * D, 0);
    b.ball('glow:#ffe0a6', p[0], 3.41, p[2], 0.055, 0.025, 0.055, 8);
  }
  for (let x = -5.35; x <= 5.35; x += 1.35)
    if (abs(x) > 1.9 || x < -2.1)
      b.ball('glow:#ffe0a6', x, 3.41, -0.42, 0.055, 0.025, 0.055, 8);

  /* ---------------- upper windows ---------------- */
  const curt = ['#9b6938', '#c18c4c', '#754a27', '#b98344', '#8b5a2e'];
  function winFlat(x, y0, w, h) {
    const z0 = WZ;
    box(dark, x, y0, z0 + 0.015, w, h, 0.022);
    for (let k = 0; k < 5; k++) {
      const lx = (k - 2) * w / 5 * 0.9;
      box(curt[(k + (x > 0 ? 2 : 0)) % 5], x + lx, y0 + h * 0.06, z0 + 0.032,
        w / 5 * 0.78, h * 0.86, 0.014);
    }
    box('plaster:#d6c7ad', x, y0 + h * 0.42, z0 + 0.044, w * 0.3, h * 0.24, 0.012);
    box(glass, x, y0, z0 + 0.052, w, h, 0.016);
    const fz = z0 + 0.085;
    box(pvc, x, y0 + h - 0.062, fz, w + 0.10, 0.062, 0.075);
    box(pvc, x, y0, fz, w + 0.10, 0.062, 0.075);
    for (const s of [-1, 1]) box(pvc, x + s * (w/2 - 0.03), y0, fz, 0.062, h, 0.075);
    box(pvc, x, y0, fz + 0.006, 0.052, h, 0.08);
    box(pvc, x, y0 + h * 0.72, fz + 0.006, w, 0.045, 0.08);
    box('metal:#877f73', x - 0.02, y0 + h * 0.36, fz + 0.04, 0.028, 0.09, 0.03);
    box('stone:#d8cfbf', x, y0 - 0.075, z0 + 0.12, w + 0.24, 0.075, 0.22);
  }
  function winArc(deg, y0, w, h) {
    const a = deg * D, yw = PI / 2 - a;
    const put = (key, yc, lx, ww, hh, off, dep) => {
      const r = AR + off;
      rbox(key, XC + r * cos(a) + lx * cos(yw), yc, ZC + r * sin(a) - lx * sin(yw),
        ww, hh, dep, yw);
    };
    put(dark, y0, 0, w, h, 0.018, 0.024);
    for (let k = 0; k < 5; k++) {
      const lx = (k - 2) * w / 5 * 0.9;
      put(curt[(k + Math.round(deg)) % 5], y0 + h * 0.06, lx, w / 5 * 0.78, h * 0.86, 0.034, 0.014);
    }
    put('plaster:#d6c7ad', y0 + h * 0.42, 0, w * 0.3, h * 0.24, 0.046, 0.012);
    put(glass, y0, 0, w, h, 0.054, 0.016);
    for (const [yc, lx, ww, hh] of [
      [y0 + h - 0.062, 0, w + 0.10, 0.062], [y0, 0, w + 0.10, 0.062],
      [y0, -(w/2 - 0.03), 0.062, h], [y0, w/2 - 0.03, 0.062, h],
      [y0, 0, 0.052, h], [y0 + h * 0.72, 0, w, 0.045],
    ]) put(pvc, yc, lx, ww, hh, 0.088, 0.078);
    put('metal:#877f73', y0 + h * 0.36, -0.02, 0.028, 0.09, 0.13, 0.03);
    put('stone:#d8cfbf', y0 - 0.075, 0, w + 0.24, 0.075, 0.12, 0.22);
  }
  // curved corner: 3 lights on each hotel floor
  for (const y0 of [4.16, 6.63]) {
    winArc(90, y0, 1.08, 1.18);
    winArc(66, y0, 0.84, 1.18);
    winArc(114, y0, 0.84, 1.18);
  }
  // left wing: three bays per floor
  for (const y0 of [4.16, 6.63])
    for (const x of [-5.17, -4.14, -3.11]) winFlat(x, y0, 0.78, 1.18);
  // right wing: two windows per floor plus projecting glass-railed balconies
  for (const y0 of [4.16, 6.63]) {
    winFlat(2.05, y0, 0.78, 1.18);
    winFlat(5.28, y0, 0.78, 1.18);
    // dark recessed opening behind the balcony
    box(dark, 3.75, y0 - 0.02, WZ + 0.016, 1.66, 1.55, 0.024);
    for (let k = 0; k < 4; k++)
      box(curt[k % 3], 3.06 + k * 0.46, y0 + 0.08, WZ + 0.032, 0.3, 1.34, 0.014);
    box('stone:#cec5b5', 3.75, y0 - 0.12, WZ + 0.28, 1.98, 0.10, 0.56);
    box('stone:#a89f8f', 3.75, y0 - 0.21, WZ + 0.29, 1.86, 0.09, 0.46);
    const ry = y0 + 0.03;
    box('glass:#a7c7c1', 3.75, ry, WZ + 0.50, 1.86, 0.88, 0.022);
    box('metal:#9aa6a1', 3.75, ry + 0.87, WZ + 0.50, 1.92, 0.045, 0.06);
    for (const x of [2.84, 3.75, 4.66])
      box('metal:#88938f', x, ry, WZ + 0.505, 0.045, 0.9, 0.055);
    box('stone:#d8cfbf', 3.75, y0 - 0.075, WZ + 0.10, 1.86, 0.06, 0.18);
  }
  // two window AC units and a conduit on the left/right wings
  for (const x of [-4.14, 2.05]) {
    box('plaster:#dedbd2', x, 5.66, WZ + 0.18, 0.56, 0.34, 0.22);
    box('#b7b4ab', x - 0.08, 5.72, WZ + 0.295, 0.26, 0.22, 0.02);
    box('#8f8b82', x + 0.15, 5.74, WZ + 0.295, 0.12, 0.03, 0.02);
  }
  box('metal:#4a4740', -2.58, 0, WZ + 0.05, 0.07, 8.25, 0.07);
  box('metal:#4a4740', 5.72, 0, WZ + 0.05, 0.06, 8.25, 0.06);
  // warm sconces on right wing
  for (const x of [4.85, 4.45]) {
    b.rod('metal:#5f574c', [x, 5.7, WZ + 0.06], [x, 5.86, WZ + 0.28], 0.022, 0.022, 5);
    b.ball('glow:#ffd78a', x, 5.94, WZ + 0.28, 0.085, 0.11, 0.085, 8);
  }

  /* ---------------- rooftop billboard and antenna ---------------- */
  box('plaster:#f0ebdf', 0.95, 9.17, -2.22, 2.98, 1.36, 0.22);
  box('metal:#b33232', 0.95, 10.53, -2.22, 3.04, 0.10, 0.27);
  for (const x of [-0.35, 0.95, 2.25])
    box('metal:#2c2c2c', x, 8.78, -2.2, 0.07, 0.56, 0.07);
  b.rod('metal:#2c2c2c', [-0.35, 8.8, -2.2], [2.25, 9.55, -2.2], 0.028, 0.028, 5);
  b.rod('metal:#2c2c2c', [2.25, 8.8, -2.2], [-0.35, 9.55, -2.2], 0.028, 0.028, 5);
  sign(0.95, 9.85, -2.08, 2.72, 1.16, 'هتل بهار', 'Bahar Hotel', '#f4efe2', '#c83733', 0);
  // mast, cross arms and tiny dishes at the right roof edge
  b.rod('metal:#55524d', [4.7, 8.75, -2.4], [4.62, 10.5, -2.4], 0.045, 0.026, 6);
  for (const [y, len] of [[9.62, 0.85], [10.02, 0.7], [10.36, 0.55]]) {
    b.rod('metal:#6d6962', [4.67 - len/2, y, -2.4], [4.65 + len/2, y, -2.4], 0.022, 0.022, 5);
    for (const s of [-1, 1])
      b.rod('metal:#6d6962', [4.66 + s * len/2, y, -2.4], [4.66 + s * len/2, y + 0.26, -2.4], 0.016, 0.012, 4);
  }
  b.ball('plaster:#d9d5cb', 4.15, 9.9, -2.3, 0.28, 0.32, 0.16, 10);

  /* ---------------- neon band, sign lettering and logo ---------------- */
  // English on the left arc of the fascia, Persian on the right, logo between.
  sign(-1.30, 5.97, 0.692, 1.30, 0.31, '', 'Bahar Hotel', 'transparent', '#ffb23a', -0.245);
  sign(0.20, 5.97, 0.692, 1.24, 0.39, 'هتل بهار', '', 'transparent', '#ffb23a', 0.245);
  // pink stepped spire emblem at the centre of the neon band
  const lx = -0.55, ly = 5.70, lz = 0.80;
  for (const [dx, h, y0] of [[0, 0.50, 0.04], [-0.052, 0.40, 0.02], [0.052, 0.40, 0.02],
    [-0.104, 0.28, 0.0], [0.104, 0.28, 0.0], [0, 0.12, -0.02]]) {
    box('glow:#ff5f7f', lx + dx, ly + y0, lz, 0.036, h, 0.035);
  }
  box('glow:#ff9fb2', lx, ly - 0.01, lz - 0.002, 0.30, 0.032, 0.03);

  /* ---------------- ground floor: sidewalk, shops and entrance ---------------- */
  b.floor('stone:#908a80', 0, 1.18, 11.8, 2.86, 0.004);
  for (const x of [-4.9, -3.7, -2.5, -1.3, -0.1, 1.1, 2.3, 3.5, 4.7])
    b.floor('stone:#7d776e', x, 1.18, 0.018, 2.82, 0.006);
  for (const z of [0.55, 1.55, 2.3])
    b.floor('stone:#7d776e', 0, z, 11.78, 0.018, 0.006);
  box('stone:#a39d92', 0, -0.14, 2.64, 11.8, 0.18, 0.14);
  b.floor('concrete:#3d3d40', 0, 3.15, 11.8, 0.9, -0.16);
  // piers on both wings (beige stone, flush-ish with the pavement)
  for (const x of [-5.81, -4.65, -3.55, -2.42, 1.28, 2.48, 4.22, 5.82])
    box('stone:#c9c0b0', x, 0, -0.11, 0.19, 3.42, 0.25);
  // bridges between the curved shopfront and the flat wing shopfronts
  box('stone:#c6bdad', -1.93, 0, -0.36, 0.5, 3.42, 0.68);
  box('stone:#c6bdad', 0.87, 0, -0.36, 0.5, 3.42, 0.68);
  // generic wing shop bay with lit interior, glass, frame and fascia
  function shopBay(cx, w, signCol, glow, goods, doorDx = 0) {
    box('stone:#b7aea0', cx, 0, ZG - 0.02, w, 0.22, 0.16);
    box(glow, cx, 0.22, ZG - 0.30, w - 0.05, 2.68, 0.03);
    // hanging clothes / stock silhouettes behind the glass
    goods.forEach((g, i) => {
      const dx = (i / Math.max(1, goods.length - 1) - 0.5) * (w - 0.3);
      box(g, cx + dx, 0.46 + (i % 3) * 0.38, ZG - 0.12, 0.17 + (i % 2) * 0.07,
        0.34 + (i % 3) * 0.12, 0.055);
      box(g, cx + dx, 0.34 + (i % 3) * 0.38, ZG - 0.11, 0.03, 0.16, 0.03);
    });
    for (let i = 0; i < 3; i++)
      b.ball('glow:#fff3cf', cx - w/4 + i * w/4, 2.78, ZG - 0.16, 0.045, 0.035, 0.03, 7);
    box(glass, cx, 0.22, ZG + 0.02, w - 0.04, 2.66, 0.018);
    const fz = ZG + 0.055;
    box(frame, cx, 0.20, fz, w, 0.065, 0.075);
    box(frame, cx, 2.88, fz, w, 0.075, 0.075);
    for (const s of [-1, 1]) box(frame, cx + s * (w/2 - 0.032), 0.2, fz, 0.064, 2.72, 0.075);
    box(frame, cx, 0.2, fz, 0.055, 2.72, 0.08);
    if (doorDx) {
      for (const s of [-1, 1]) box(frame, cx + doorDx + s * 0.33, 0.22, fz + 0.006, 0.045, 2.2, 0.08);
      b.rod(gold, [cx + doorDx - 0.1, 0.86, fz + 0.07], [cx + doorDx - 0.1, 1.45, fz + 0.07], 0.017, 0.017, 6);
    }
    // fascia signboard with simple geometric emblem (no invented lettering)
    box(signCol, cx, 2.95, ZG - 0.04, w, 0.47, 0.16);
    box('#2a2622', cx, 2.93, ZG + 0.045, w, 0.03, 0.03);
    for (let i = 0; i < 3; i++)
      box(['#f1d48a', '#df5b38', '#d8d2c4'][i], cx - w*0.25 + i * w*0.2, 3.09, ZG + 0.05,
        w*0.12, 0.13, 0.022);
  }
  // left wing: bright fashion shop, yellow/cyan shop, dark shop with green neon
  shopBay(-5.23, 0.98, '#1a2a55', 'glow:#fff1c9', ['#e7ba53', '#8f4d9c', '#f1e9d5', '#2d6f9e', '#b9523a']);
  b.ball('glow:#f9f5e7', -5.48, 3.17, ZG + 0.055, 0.135, 0.135, 0.035, 12);
  box('#3f6d92', -4.85, 3.06, ZG + 0.055, 0.19, 0.17, 0.02);
  shopBay(-4.10, 0.92, '#b95621', 'glow:#ffe7a0', ['#e5b84b', '#48a9bd', '#d46a3c', '#f0d59a', '#7c5aa0'], 0.1);
  box('#2a9fc0', -4.28, 1.55, ZG - 0.015, 0.26, 0.62, 0.018);
  box('#f2e5c2', -4.28, 1.68, ZG + 0.002, 0.2, 0.1, 0.014);
  box('#76b04b', -4.28, 2.42, ZG + 0.002, 0.3, 0.2, 0.014);
  shopBay(-2.985, 0.95, '#141b2c', 'glow:#b9c57f', ['#c8422f', '#e18a39', '#384c86', '#c8422f', '#e6c25c'], -0.08);
  box('glow:#4dd16b', -3.18, 1.42, ZG + 0.005, 0.24, 0.55, 0.03);
  box('glow:#4dd16b', -2.86, 2.38, ZG + 0.005, 0.32, 0.16, 0.03);
  // right wing: red card/phone shop, warm recessed hotel entrance, colourful boutique
  shopBay(1.87, 1.04, '#c11f2a', 'glow:#ffebad', ['#f5cf58', '#d84a35', '#f1e6c7', '#3f79a4', '#e0a23e'], 0.08);
  box('#f2ce45', 1.62, 1.58, ZG + 0.003, 0.24, 0.42, 0.02);
  box('#e9e0c3', 2.10, 1.28, ZG + 0.003, 0.22, 0.36, 0.02);
  box('#e8592f', 1.6, 2.35, ZG + 0.003, 0.3, 0.16, 0.02);
  shopBay(5.02, 1.42, '#22261f', 'glow:#fff1d1', ['#d64c45', '#e7ba4c', '#3d97b8', '#7c4aa1', '#4fae6a', '#ef8e3c', '#d5cfbe'], 0.12);
  // colourful angled garment panels in R3 window
  for (let i = 0; i < 5; i++)
    box(['#e28a2e', '#44a2c4', '#e3c347', '#c24b68', '#6cae58'][i], 4.52 + i * 0.23, 1.35 + (i % 2) * 0.3,
      ZG - 0.065, 0.17, 0.6, 0.04);

  // curved corner clothing shop "بهار" (bright white interior)
  const A0 = 55 * D, A1 = 125 * D;
  arcBand('stone:#b8b0a2', 2.135, 0, 0.22, A0, A1, 14);
  arcBand('glow:#fff3dc', 1.97, 0.22, 2.92, A0 + 0.02, A1 - 0.02, 14);
  arcBand('#d7cdbb', 1.975, 1.08, 1.12, A0 + 0.03, A1 - 0.03, 14);
  arcBand('#d7cdbb', 1.975, 1.92, 1.96, A0 + 0.03, A1 - 0.03, 14);
  // merchandise on shelves and hanging around the bow window
  const merch = ['#26a8cb', '#e76095', '#f1c74a', '#3f70c9', '#ea7d3d', '#50b77d', '#a55cc0'];
  for (const [deg, y, w, h, c] of [
    [64, 0.52, 0.28, 0.5, 0], [69, 1.34, 0.26, 0.4, 1], [74, 2.16, 0.3, 0.42, 2],
    [79, 0.62, 0.3, 0.56, 3], [84, 1.40, 0.22, 0.34, 4], [96, 1.48, 0.24, 0.36, 5],
    [101, 0.7, 0.3, 0.5, 6], [107, 2.18, 0.26, 0.38, 0], [112, 1.3, 0.28, 0.44, 3],
    [117, 0.58, 0.26, 0.48, 1], [121, 1.9, 0.24, 0.36, 2],
  ]) {
    const a = deg * D, yw = PI / 2 - a, r = 2.015;
    rbox('fabric:' + merch[c], XC + r * cos(a), y, ZC + r * sin(a), w, h, 0.08, yw);
    rbox('#f4ead8', XC + r * cos(a), y + h, ZC + r * sin(a), w * 0.8, 0.035, 0.06, yw);
  }
  // two dress forms inside the corner glass
  function mannequin(deg, color, h = 1.62) {
    const a = deg * D, r = 1.995, x = XC + r * cos(a), z = ZC + r * sin(a);
    b.disc('metal:#5b5550', x, z, 0.22, 0.17, 0.17, 0.035, 10);
    b.rod('metal:#5b5550', [x, 0.25, z], [x, 0.62, z], 0.025, 0.02, 5);
    b.lathe('fabric:' + color, x, z, 0.36, [[0.10, 0], [0.29, 0.32], [0.24, 0.62], [0.13, 0.86], [0.07, 0.94]], 10);
    b.rod('fabric:' + color, [x, 1.26, z], [x, 1.43, z], 0.06, 0.055, 7);
    b.ball('#e9d6bf', x, 1.54, z, 0.075, 0.095, 0.075, 8);
    b.ball('#4b3529', x, 1.57, z, 0.078, 0.07, 0.07, 8);
  }
  mannequin(72, '#f1e7d5');
  mannequin(108, '#3f8fb8');
  // curved glazing, mullions and gold door pulls
  arcBand(glass, 2.12, 0.22, 2.92, A0, A1, 14);
  for (let i = 0; i <= 10; i++) {
    const a = A0 + (A1 - A0) * i / 10, yw = PI / 2 - a, r = 2.145;
    rbox('metal:#85755c', XC + r * cos(a), 0.22, ZC + r * sin(a), 0.055, 2.7, 0.06, yw);
  }
  for (const deg of [88, 92]) {
    const a = deg * D, r = 2.155;
    b.rod(gold, [XC + r * cos(a), 0.88, ZC + r * sin(a)],
      [XC + r * cos(a), 1.52, ZC + r * sin(a)], 0.018, 0.018, 6);
  }
  // small illuminated white header panel over the corner shop door
  rbox('glow:#fffaf0', XC + 2.155 * cos(90 * D), 2.38, ZC + 2.155 * sin(90 * D),
    0.72, 0.34, 0.035, 0);
  rbox('#c94a3b', -0.55, 2.43, 0.0, 0.3, 0.13, 0.02, 0);

  // corner shop fascia board and its orange lettering/phone numbers
  box('stone:#b5ada1', -0.55, 2.95, -0.10, 2.02, 0.47, 0.20);
  sign(-0.55, 3.185, 0.035, 1.26, 0.42, 'بهار', 'BAHAR', 'transparent', '#ff8a24', 0);
  sign(-1.63, 3.135, 0.035, 0.50, 0.115, '', '77684005', 'transparent', '#fff1da', 0);
  sign(0.53, 3.135, 0.035, 0.50, 0.115, '', '77684005', 'transparent', '#fff1da', 0);

  // recessed warm entrance on the right (roster entry at x = 3.35)
  box('stone:#b9b0a2', 2.62, 0, -0.58, 0.12, 2.92, 0.72);
  box('stone:#b9b0a2', 4.08, 0, -0.58, 0.12, 2.92, 0.72);
  box('stone:#b2a99b', 3.35, 2.62, -0.58, 1.56, 0.30, 0.72);
  box('stone:#a09789', 3.35, 0.008, -0.58, 1.44, 0.026, 0.70);
  box('#8d6d45', 3.35, 0, -0.92, 1.56, 2.8, 0.04);
  box('glow:#ffd489', 3.35, 0.10, -0.892, 1.22, 2.24, 0.022);
  // faint desk and picture silhouettes inside the shallow vestibule
  box('wood:#5b3d25', 3.35, 0.12, -0.875, 0.82, 0.58, 0.03);
  box('wood:#6b4a2d', 3.35, 0.70, -0.875, 0.97, 0.06, 0.035);
  box('glow:#ffe9b7', 3.35, 2.02, -0.875, 0.5, 0.28, 0.018);
  box(glass, 3.35, 0.10, -0.80, 1.42, 2.5, 0.018);
  const gz = -0.76;
  for (const x of [2.64, 3.35, 4.06]) box('metal:#6d542f', x, 0.10, gz, 0.07, 2.52, 0.08);
  for (const y of [0.1, 2.56, 1.85]) box('metal:#6d542f', 3.35, y, gz, 1.48, 0.065, 0.08);
  for (const s of [-1, 1])
    b.rod(gold, [3.35 + s * 0.105, 0.9, gz + 0.06], [3.35 + s * 0.105, 1.5, gz + 0.06], 0.018, 0.018, 6);
  b.floor('fabric:#3a3028', 3.35, -0.35, 1.02, 0.46, 0.020);
  // dark green entrance fascia, brass trim and two sconces
  box('#1f2d25', 3.35, 2.95, -0.13, 1.62, 0.47, 0.18);
  box('metal:#b99354', 3.35, 3.36, -0.035, 1.62, 0.025, 0.02);
  box('metal:#b99354', 3.35, 2.97, -0.035, 1.62, 0.025, 0.02);
  box('metal:#b99354', 3.35, 3.08, -0.032, 0.32, 0.22, 0.02);
  for (const x of [2.58, 4.12]) {
    b.ball('glow:#ffd58b', x, 2.72, -0.04, 0.07, 0.10, 0.07, 8);
    box('metal:#a17d45', x, 2.58, -0.06, 0.08, 0.08, 0.1);
  }

  // planters / plants at the corner and by the entrance
  function plant(x, z, h, scale) {
    box('stone:#b7aea0', x, 0, z, 0.42 * scale, 0.46 * scale, 0.34 * scale);
    box('#3c3328', x, 0.44 * scale, z, 0.36 * scale, 0.04, 0.28 * scale);
    for (let i = 0; i < 14; i++) {
      const a = i * 2.4, lean = 0.32 + (i % 4) * 0.05;
      const tip = [x + cos(a) * lean * scale, 0.5 * scale + h * (0.65 + (i % 3) * 0.16),
        z + sin(a) * lean * scale];
      b.rod(i % 3 ? '#36553d' : '#50714d', [x + cos(a) * 0.05, 0.5 * scale, z + sin(a) * 0.05],
        tip, 0.026 * scale, 0.006 * scale, 5);
      b.rod(i % 2 ? '#2f4b36' : '#446547', tip, [tip[0] + cos(a) * 0.16 * scale, tip[1] + 0.12 * scale,
        tip[2] + sin(a) * 0.16 * scale], 0.014 * scale, 0.004 * scale, 4);
    }
  }
  plant(1.52, 0.42, 1.55, 1.0);
  plant(4.35, 0.12, 0.95, 0.62);

  // dark streetlamp in the foreground with a warm bulb
  const px = -1.8, pz = 2.1;
  b.disc('metal:#222426', px, pz, 0, 0.18, 0.18, 0.45, 10);
  b.rod('metal:#222426', [px, 0.42, pz], [px, 6.1, pz], 0.077, 0.055, 8);
  b.rod('metal:#222426', [px, 6.08, pz], [px + 0.5, 6.55, pz], 0.055, 0.045, 7);
  b.rod('metal:#222426', [px + 0.5, 6.55, pz], [px + 1.05, 6.66, pz], 0.045, 0.04, 7);
  b.rod('metal:#222426', [px, 5.6, pz], [px - 0.35, 6.0, pz], 0.035, 0.03, 6);
  b.ball('metal:#3a3c3e', px + 1.12, 6.6, pz, 0.22, 0.11, 0.17, 10);
  b.ball('glow:#ffd27a', px + 1.12, 6.52, pz, 0.14, 0.09, 0.12, 10);
  b.ball('glow:#ffd27a', px - 0.38, 5.98, pz, 0.09, 0.07, 0.09, 8);
}
