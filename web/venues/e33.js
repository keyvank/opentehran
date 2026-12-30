// Amir Cafe (امیر کافه), Enghelab St, Tehran — roster e33.
// Verified Google Maps place ChIJbWtKq2MBjj8RkjkKH-nLu-o (35.7009543,51.4011971);
// listed as CLOSED. 4 public gallery media inspected:
//   exterior night frontage, 900x1600 (photo id sTIN04Jod-4)
//   dark ceiling / 4 linear LED strips / hoop chandelier, 900x1600 (ynP7zTJrfVk frame)
//   interior wide: oak grid bookwall, mezzanine, tables/chairs, 900x1600 (4bmRHdl0-Ns)
//   bookwall close-up: 14-ish columns, 12 rows, books/sculptures, 900x1600 (D5G-DaWMPEA)
// Balad has no listing for this branch (nearest is Cafe Postery 9 m away, a different cafe).
export const venue = {
  name: 'Amir Cafe (Enghelab)',
  fa: 'امیر کافه',
  photos: [
    'https://www.google.com/maps/place/?q=place_id:ChIJbWtKq2MBjj8RkjkKH-nLu-o',
    'https://lh3.googleusercontent.com/grass-cs/AL4_8WjojRp4HIj_7SEOOFrzG7L8jgGwbG9cqID7wZz789_jBCl8gU7cwr8-9r14gIuq4tCu7LoEmDhNtmnyQRK2COV3x78eQABuB7U_g3XNfXgbGyLIotKT5KCSUm7EFBk7BCBXYo0=w1200-h1600',
    'https://lh3.googleusercontent.com/grass-cs/AL4_8WjGuycDr63eB4dcRTwwoQQXKX_XS2uboT_ADWzqP26p5QVFURCUkR-4bKD79HQ4vCgHlSV9OprEDN5kTh-SS66R4qHbjbKeBIg9_KW2OGB7TLYtTBbnk_QCEgB0Y90r_JrSe2vJCw=w1200-h1600',
    'https://lh3.googleusercontent.com/grass-cs/AL4_8Wjez_9Ct70aHdWCTZz8Ym987B-FM8IsoP-4F1UM2MyT7P6T71TvET1PWWC9Xiih1ahmg3ssaMnaE17qTadBPzBgILMXWIH4u8NiC8q7AkWi4NFtJAwczmN9NE6lfWXh68LVRtfZ_A=w1200-h1600',
    'https://lh3.googleusercontent.com/grass-cs/AL4_8WhudpoFN_3QnUUr_3yzORh6x7mSbLPVmQaX2KccARVY21cc6B0keTzddhdfGVJYpZOHXfKEBLzekTdk91aBzuI9QaJqwRxsmvVzAmvhLt4XSBLqWURpI0-1PDjbspeTyYfR3AYWSw=w1200-h1600',
  ],
  observed: 'Exact branch matched by name امیر کافه / Amir Cafe and pin 35.700954,51.401197 within 4 m of roster coordinate. Night exterior: matte-black full-height shopfront under an older brick building; white neon cup-and-steam emblem over AMIR CAFE lettering, oval calligraphic seal, Persian neon امیر کافه, round illuminated white disc sign at the right pier; black ribbed roller shutter above the glazed multi-pane double entrance door and right window; wide left display window; dark timber lower panels. Interior: double-height rear wall with a floor-to-ceiling light oak 12-row pigeonhole bookcase (14 columns) over a ribbed oak base cabinet, filled sparsely with books, stacks and decorative objects (bears, busts, globes, vases, telephone); charcoal/navy ceiling with four long parallel LED strip lights and recessed downlights; white hoop-ring chandelier; left mezzanine with clear glass balustrade, black handrail and vertical oak slat fascia; grey concrete walls and polished grey concrete floor; square oak tables with black channel-tufted barrel armchairs and grey cushions; light stone-topped side counter on the right with vertical oak slat wall band.',
  estimated: 'No Balad place page or photos exist for Amir Cafe; the verified gallery is Google Maps place ChIJbWtKq2MBjj8RkjkKH-nLu-o (currently marked closed), 4 public still/video-frame images. Room envelope (5.8 x 10 m, 4.25 m ceiling), exact shelf cell counts, mezzanine extent, camera position, table/chair count and right-rear counter dimensions are reconstructed/compressed; shelf contents are simplified originals following the photographed mix. Exterior daylight/side elevation, kitchen/stair, restrooms and people are not observed; no generic neighbour geometry was invented.',
  width: 5.8, depth: 10, entry: -0.2,
  eye: [1.05, -0.9, 0.10], aim: [0.2, -9.8],
  solids: [
    [-2.81, -5, 0.09, 5], [2.81, -5, 0.09, 5], [0, -9.91, 2.9, 0.09],
    [-1.86, -0.09, 1.04, 0.09], [1.66, -0.09, 1.24, 0.09],
    [0.2, -9.6, 1.78, 0.28], [2.44, -6.7, 0.31, 1.95],
    [-1.75, -6.55, 0.95, 0.95], [1.35, -6.55, 0.95, 0.95],
    [-1.75, -3.45, 0.95, 0.95], [1.35, -3.25, 0.95, 0.95],
    [-2.55, -8.55, 0.18, 0.18],
  ],
};

export function draw(b, sign) {
  const black = 'plaster:#0f1115', blackEdge = 'metal:#17191d', cladding = 'plaster:#15171b';
  const conc = 'concrete:#8e9190', concD = 'concrete:#6f7373', ceilK = 'plaster:#20242b';
  const oak = 'wood:#b88347', oakHi = 'wood:#c7965c', oakD = 'wood:#916238', oakDeep = 'wood:#6d4a2c';
  const darkWood = 'wood:#251914', glassK = 'glass:#a8bfc6', warm = 'glow:#ffe2ae', neon = 'glow:#fff3d8';
  const steel = 'metal:#24262a', chrome = 'metal:#9a9993', fabricK = 'fabric:#4f5557';

  // Rotated box helper (u width, v depth, y bottom -> top), local x/z rotation.
  const rbox = (k, x, z, y, w, h, d, r = 0) => {
    const c = Math.cos(r), s = Math.sin(r), hw = w / 2, hd = d / 2, y2 = y + h;
    const P = (u, v) => [x + u * c - v * s, z + u * s + v * c];
    const [x1, z1] = P(-hw, -hd), [x2, z2] = P(hw, -hd), [x3, z3] = P(hw, hd), [x4, z4] = P(-hw, hd);
    b.quad(k, [x1, y, z1], [x2, y, z2], [x3, y, z3], [x4, y, z4]);
    b.quad(k, [x1, y2, z1], [x2, y2, z2], [x3, y2, z3], [x4, y2, z4]);
    b.quad(k, [x1, y, z1], [x2, y, z2], [x2, y2, z2], [x1, y2, z1]);
    b.quad(k, [x2, y, z2], [x3, y, z3], [x3, y2, z3], [x2, y2, z2]);
    b.quad(k, [x3, y, z3], [x4, y, z4], [x4, y2, z4], [x3, y2, z3]);
    b.quad(k, [x4, y, z4], [x1, y, z1], [x1, y2, z1], [x4, y2, z4]);
  };
  const seg = (key, a, c, r = 0.02, n = 7) => b.rod(key, a, c, r, r, n);

  // ---------- exterior frontage at Z=0 (black shopfront in older brick building) ----------
  // ground floor black cladding piers, header and window aprons
  b.box(cladding, -2.675, 0, -0.10, 0.45, 4.25, 0.16);
  b.box(cladding, 2.525, 0, -0.10, 0.75, 4.25, 0.16);
  b.box(cladding, 0, 2.26, -0.09, 5.8, 1.99, 0.18);
  b.box(cladding, -0.935, 0, -0.10, 0.17, 2.26, 0.16);
  b.box(cladding, 0.535, 0, -0.10, 0.17, 2.26, 0.16);
  b.box(cladding, -1.735, 0, -0.10, 1.43, 0.92, 0.16);
  b.box(cladding, 1.385, 0, -0.10, 1.53, 0.92, 0.16);
  // dark timber lower panels under the two shop windows (flush inside facade plane)
  b.box(darkWood, -1.735, 0.10, -0.026, 1.27, 0.74, 0.03);
  b.box(darkWood, 1.385, 0.10, -0.026, 1.37, 0.74, 0.03);
  for (const x of [-2.31, -1.735, -1.16, 0.75, 1.385, 2.02])
    b.box(blackEdge, x, 0.10, -0.006, 0.035, 0.74, 0.012);
  b.box('#b08a5c', -1.735, 0.83, -0.006, 1.30, 0.025, 0.012);
  b.box('#b08a5c', 1.385, 0.83, -0.006, 1.40, 0.025, 0.012);
  // left picture window
  b.box(glassK, -1.735, 0.94, -0.10, 1.35, 1.29, 0.015);
  for (const x of [-2.43, -1.04]) b.box(blackEdge, x, 0.94, -0.10, 0.045, 1.30, 0.07);
  for (const y of [0.93, 2.22]) b.box(blackEdge, -1.735, y, -0.10, 1.44, 0.045, 0.07);
  // right window
  b.box(glassK, 1.385, 0.94, -0.10, 1.45, 1.29, 0.015);
  for (const x of [0.64, 2.13]) b.box(blackEdge, x, 0.94, -0.10, 0.045, 1.30, 0.07);
  for (const y of [0.93, 2.22]) b.box(blackEdge, 1.385, y, -0.10, 1.54, 0.045, 0.07);
  b.box(blackEdge, 1.385, 1.55, -0.10, 1.44, 0.025, 0.05);
  // black ribbed roller shutter above door + right window
  for (let i = 0; i < 12; i++)
    b.box(i % 2 ? 'metal:#1b2538' : 'metal:#26344b', 0.88, 2.30 + i * 0.046, 0.052, 2.52, 0.038, 0.07);
  b.box('metal:#0d1016', -0.39, 2.26, 0.045, 0.045, 0.64, 0.10);
  b.box('metal:#0d1016', 2.15, 2.26, 0.045, 0.045, 0.64, 0.10);
  b.box('metal:#111722', 0.88, 2.85, 0.055, 2.56, 0.075, 0.11);
  // double entrance door, dark timber frame, multi-pane glazing
  b.box('stone:#2b2d30', -0.2, 0, -0.09, 1.30, 0.03, 0.18);
  for (const leaf of [[-0.825, -0.225], [-0.175, 0.425]]) {
    const [x1, x2] = leaf, cx = (x1 + x2) / 2, w = x2 - x1;
    b.box(glassK, cx, 0.10, -0.075, w - 0.07, 2.08, 0.012);
    for (const x of [x1 + 0.025, x2 - 0.025]) b.box(darkWood, x, 0.04, -0.07, 0.05, 2.19, 0.075);
    for (const y of [0.05, 2.17]) b.box(darkWood, cx, y, -0.07, w, 0.065, 0.075);
    b.box(darkWood, cx, 0.05, -0.07, 0.035, 2.18, 0.065);
    for (let i = 1; i < 5; i++) b.box(darkWood, cx, 0.05 + i * 0.425, -0.07, w - 0.08, 0.03, 0.065);
    b.box(darkWood, cx, 0.05, -0.07, w, 0.20, 0.075);
    b.rod(chrome, [cx + (cx < -0.2 ? w / 2 - 0.07 : -w / 2 + 0.07), 1.05, -0.028],
      [cx + (cx < -0.2 ? w / 2 - 0.07 : -w / 2 + 0.07), 1.35, -0.028], 0.012, 0.012, 7);
  }
  // black fascia trim and narrow cornice
  b.box(blackEdge, 0, 4.19, -0.09, 5.84, 0.13, 0.22);
  b.box(blackEdge, -2.72, 0, -0.02, 0.12, 4.25, 0.06);
  // white neon cup + steam sign (drawn as original illuminated tube geometry)
  const zN = 0.045;
  const ellNeon = (cx, cy, rx, ry, r, n = 12) => {
    for (let i = 0; i < n; i++) {
      const a0 = (i / n) * Math.PI * 2, a1 = ((i + 1) / n) * Math.PI * 2;
      seg(neon, [cx + Math.cos(a0) * rx, cy + Math.sin(a0) * ry, zN], [cx + Math.cos(a1) * rx, cy + Math.sin(a1) * ry, zN], r, 6);
    }
  };
  ellNeon(-1.95, 3.18, 0.29, 0.052, 0.019, 12);
  seg(neon, [-2.19, 3.57, zN], [-1.71, 3.57, zN], 0.02);
  seg(neon, [-2.19, 3.57, zN], [-2.02, 3.27, zN], 0.02);
  seg(neon, [-1.71, 3.57, zN], [-1.88, 3.27, zN], 0.02);
  seg(neon, [-2.02, 3.27, zN], [-1.88, 3.27, zN], 0.02);
  for (const [a, c] of [[[-1.71, 3.54], [-1.56, 3.46]], [[-1.56, 3.46], [-1.57, 3.33]],
    [[-1.57, 3.33], [-1.70, 3.28]], [[-1.70, 3.28], [-1.86, 3.30]]]) seg(neon, [a[0], a[1], zN], [c[0], c[1], zN], 0.018, 6);
  for (let s = -1; s <= 1; s++) {
    const x0 = -1.95 + s * 0.11;
    for (let j = 0; j < 4; j++) {
      const y0 = 3.68 + j * 0.095, y1 = y0 + 0.095;
      seg(neon, [x0 + (j % 2 ? 0.035 : -0.035), y0, zN], [x0 + (j % 2 ? -0.035 : 0.035), y1, zN], 0.017, 6);
    }
  }
  sign(-1.95, 2.98, zN, 1.0, 0.27, '', 'AMIR CAFE', 'transparent', '#fff1c9', 0);
  // oval calligraphic seal emblem
  ellNeon(-0.55, 3.63, 0.30, 0.39, 0.022, 20);
  ellNeon(-0.55, 3.63, 0.245, 0.325, 0.014, 20);
  for (const [a, c] of [[[-0.63, 3.91], [-0.50, 3.86]], [[-0.50, 3.86], [-0.57, 3.72]],
    [[-0.57, 3.72], [-0.45, 3.60]], [[-0.45, 3.60], [-0.59, 3.48]], [[-0.59, 3.48], [-0.49, 3.36]],
    [[-0.49, 3.36], [-0.39, 3.47]], [[-0.63, 3.66], [-0.38, 3.70]], [[-0.43, 3.83], [-0.36, 3.76]]])
    seg(neon, [a[0], a[1], zN], [c[0], c[1], zN], 0.017, 6);
  for (const [x, y] of [[-0.64, 3.42], [-0.68, 3.82], [-0.44, 3.44], [-0.52, 3.63]])
    b.ball(neon, x, y, zN, 0.026, 0.026, 0.026, 5);
  // Persian neon script
  sign(1.24, 3.56, zN, 1.68, 0.88, 'امیر کافه', '', 'transparent', '#fff4de', 0);
  // round backlit disc sign at right pier
  b.ball(blackEdge, 2.52, 2.74, 0.055, 0.245, 0.245, 0.055, 10);
  b.ball('glow:#f8f4e2', 2.52, 2.74, 0.105, 0.198, 0.198, 0.03, 12);
  b.ball(blackEdge, 2.52, 2.74, 0.137, 0.018, 0.018, 0.008, 5);

  // ---------- shell / floor / walls / ceiling ----------
  b.box(concD, 0, -0.16, -5, 5.8, 0.16, 10);
  b.box('concrete:#878a89', 0, 0, -5, 5.58, 0.012, 9.78);
  for (const z of [-2.45, -4.9, -7.35]) b.box('concrete:#747777', 0, 0.004, z, 5.5, 0.002, 0.012);
  b.box(conc, -2.81, 0, -5, 0.18, 4.25, 10);
  b.box(conc, 2.81, 0, -5, 0.18, 4.25, 10);
  b.box(concD, 0, 0, -9.91, 5.8, 4.25, 0.18);
  b.box(ceilK, 0, 4.25, -5, 5.8, 0.18, 10);
  b.box(steel, -2.71, 0, -5, 0.02, 0.08, 9.75);
  b.box(steel, 2.71, 0, -5, 0.02, 0.08, 9.75);
  // interior side of front wall around door/windows (plaster reveals)
  b.box(cladding, -2.725, 0, -0.185, 0.35, 4.25, 0.01);
  b.box(cladding, 2.53, 0, -0.185, 0.74, 4.25, 0.01);
  b.box(cladding, 0, 2.27, -0.185, 5.44, 1.98, 0.01);

  // ---------- ceiling: four long parallel LED strips + recessed spots ----------
  for (const x of [-0.55, 0.05, 0.65, 1.25])
    b.box(neon, x, 4.242, -4.9, 0.075, 0.022, 7.25);
  const spot = (x, z, y = 4.242) => b.disc(warm, x, z, y, 0.052, 0.052, 0.018, 10);
  for (const z of [-1.3, -3.3, -5.3, -7.3]) { spot(-2.35, z); spot(2.35, z); }
  for (const x of [-1.15, -0.45, 0.25, 0.95, 1.65]) spot(x, -8.85);
  // white hoop-ring chandelier on fine wires (left/front of room)
  const chX = -1.0, chY = 3.35, chZ = -3.0;
  b.disc('glow:#f7f3e6', chX, chZ, 4.215, 0.095, 0.095, 0.04, 12);
  seg('metal:#c9c7bf', [chX, 4.22, chZ], [chX, chY + 0.34, chZ], 0.007, 6);
  seg('metal:#c9c7bf', [chX - 0.08, 4.22, chZ + 0.05], [chX - 0.10, chY + 0.27, chZ], 0.004, 5);
  seg('metal:#c9c7bf', [chX + 0.08, 4.22, chZ - 0.05], [chX + 0.10, chY + 0.27, chZ], 0.004, 5);
  for (let r = 0; r < 4; r++) {
    const a = r * 0.92 + 0.18, dx = Math.cos(a), dz = Math.sin(a);
    const ox = chX + (r - 1.5) * 0.022, oz = chZ + (r % 2 ? 0.025 : -0.025);
    const n = 20;
    for (let i = 0; i < n; i++) {
      const t0 = (i / n) * Math.PI * 2, t1 = ((i + 1) / n) * Math.PI * 2;
      const P = (t) => [ox + Math.cos(t) * 0.34 * dx, chY + Math.sin(t) * 0.34, oz + Math.cos(t) * 0.34 * dz];
      b.rod(neon, P(t0), P(t1), 0.027, 0.027, 6);
    }
  }

  // ---------- left mezzanine: slab, oak slat fascia, glass rail, spotlights ----------
  const mzX = -2.095, mzW = 1.25, mzZ = -4.675, mzD = 7.35;
  b.box(concD, mzX, 2.36, mzZ, mzW, 0.26, mzD);
  b.box(oakD, mzX - 0.05, 2.33, mzZ, mzW - 0.08, 0.03, mzD + 0.03);
  for (let i = 0; i < 82; i++) {
    const z = -8.32 + i * 0.09;
    b.box(i % 2 ? oak : oakD, -1.445, 2.36, z, 0.045, 0.27, 0.048);
  }
  b.box(blackEdge, -1.445, 2.60, mzZ, 0.055, 0.045, mzD - 0.05);
  b.box(glassK, -1.47, 2.64, mzZ, 0.018, 0.90, mzD - 0.12);
  b.box(blackEdge, -1.47, 3.54, mzZ, 0.055, 0.05, mzD - 0.04);
  for (let i = 0; i <= 6; i++) {
    const z = -8.25 + i * 1.19;
    b.box(blackEdge, -1.47, 2.62, z, 0.04, 0.93, 0.04);
  }
  for (const z of [-2.4, -4.4, -6.4]) spot(-2.05, z, 2.34);
  // oak-clad support pier at rear-left corner
  b.box(oakD, -2.55, 0, -8.55, 0.36, 2.36, 0.36);
  for (let i = 0; i < 4; i++)
    b.box(i % 2 ? oak : oakHi, -2.73 + i * 0.12, 0.02, -8.36, 0.045, 2.32, 0.03);

  // ---------- rear bookwall: 14 x 12 oak pigeonhole shelf over ribbed base ----------
  const sL = -1.55, sW = 3.5, sB = 0.64, cw = 0.25, ch = 0.25, cols = 14, rows = 12;
  const sC = sL + sW / 2, zF = -9.61;
  b.box(oakDeep, sC, 0, -9.60, sW - 0.05, 0.085, 0.36);
  b.box(oak, sC, 0.085, -9.58, sW, 0.525, 0.44);
  b.box(oakHi, sC, 0.605, -9.565, sW + 0.06, 0.038, 0.47);
  for (let i = 0; i < 28; i++)
    b.box(oakD, sL + 0.07 + i * 0.125, 0.10, -9.356, 0.015, 0.49, 0.012);
  for (let i = 0; i <= cols; i++)
    b.box(oak, sL + i * cw, sB, zF, 0.026, 3.04, 0.40);
  for (let j = 0; j <= rows; j++)
    b.box(oakHi, sC, sB + j * ch, zF, sW, 0.026, 0.405);
  b.box(oak, 2.455, sB, -9.57, 0.10, 3.04, 0.44);
  b.box(oakHi, 2.455, sB, -9.34, 0.10, 3.05, 0.025);
  b.box(warm, sC, 3.67, -9.42, 3.2, 0.025, 0.025);

  const palette = ['#ece4d2', '#243b53', '#2f6f6b', '#a63d2f', '#d39a34', '#222428',
    '#f4f1e8', '#c96f3b', '#8a4f7d', '#3d5c3b', '#d9c07a', '#b5473c', '#5b7a8c'];
  const zI = -9.58;
  const cellX = (c) => sL + (c + 0.5) * cw;
  const cellY = (r) => sB + r * ch + 0.028;
  const stack = (c, r) => {
    const n = 2 + ((c + 2 * r) % 3), y0 = cellY(r), x0 = cellX(c);
    let y = y0;
    for (let i = 0; i < n; i++) {
      const w = 0.13 + ((c + r + i) % 3) * 0.022, h = 0.017 + ((c + i) % 3) * 0.006;
      b.box(palette[(c * 3 + r * 2 + i) % palette.length], x0 + (i % 2 ? 0.015 : -0.01), y, zI, w, h, 0.115);
      y += h;
    }
  };
  const rowBooks = (c, r) => {
    const n = 2 + ((c + r * 2) % 3), x0 = cellX(c), y0 = cellY(r);
    let x = x0 - 0.075;
    for (let i = 0; i < n; i++) {
      const w = 0.022 + ((c + i) % 3) * 0.008, h = 0.125 + ((c * 3 + r + i) % 4) * 0.019;
      b.box(palette[(c * 5 + r + i * 3) % palette.length], x + w / 2, y0, zI, w, h, 0.12);
      x += w + 0.008;
    }
  };
  const bear = (c, r, col) => {
    const x = cellX(c), y = cellY(r), z = zI;
    b.ball(col, x, y + 0.052, z, 0.044, 0.055, 0.038, 6);
    b.ball(col, x, y + 0.122, z, 0.034, 0.034, 0.032, 6);
    b.ball(col, x - 0.026, y + 0.153, z, 0.014, 0.014, 0.014, 5);
    b.ball(col, x + 0.026, y + 0.153, z, 0.014, 0.014, 0.014, 5);
    b.ball('#241b17', x, y + 0.116, z + 0.03, 0.011, 0.009, 0.006, 5);
  };
  const vase = (c, r, col) => {
    const x = cellX(c), y = cellY(r), z = zI;
    b.lathe(col, x, z, y, [[0.036, 0], [0.052, 0.045], [0.045, 0.095], [0.024, 0.14], [0.03, 0.175]], 10);
  };
  const bust = (c, r, col) => {
    const x = cellX(c), y = cellY(r), z = zI;
    b.box(col, x, y, z, 0.075, 0.03, 0.06);
    b.lathe(col, x, z, y + 0.03, [[0.045, 0], [0.055, 0.04], [0.035, 0.07]], 9);
    b.ball(col, x, y + 0.125, z, 0.032, 0.042, 0.032, 6);
  };
  const globe = (c, r) => {
    const x = cellX(c), y = cellY(r), z = zI;
    b.lathe('#3c3f42', x, z, y, [[0.045, 0], [0.035, 0.03], [0.018, 0.045]], 7);
    b.ball('#b9a26f', x, y + 0.10, z, 0.055, 0.055, 0.045, 8);
    b.rod('#6b5a3d', [x - 0.06, y + 0.135, z], [x + 0.055, y + 0.155, z], 0.006, 0.006, 5);
  };
  const phone = (c, r) => {
    const x = cellX(c), y = cellY(r), z = zI;
    b.box('#d8cfae', x, y, z, 0.13, 0.04, 0.07);
    b.box('#d8cfae', x, y + 0.04, z, 0.09, 0.045, 0.06);
    b.rod('#4a402f', [x - 0.065, y + 0.10, z], [x + 0.065, y + 0.10, z], 0.018, 0.018, 6);
    b.rod('#4a402f', [x - 0.065, y + 0.10, z], [x - 0.05, y + 0.06, z], 0.009, 0.009, 5);
    b.rod('#4a402f', [x + 0.065, y + 0.10, z], [x + 0.05, y + 0.06, z], 0.009, 0.009, 5);
  };
  const panther = (c, r) => {
    const x = cellX(c), y = cellY(r), z = zI;
    b.ball('#1b1c1d', x, y + 0.07, z, 0.075, 0.042, 0.038, 6);
    b.ball('#1b1c1d', x + 0.07, y + 0.10, z, 0.03, 0.035, 0.03, 6);
    for (const lx of [-0.045, 0.04]) b.box('#1b1c1d', x + lx, y, z, 0.016, 0.045, 0.018);
  };
  const plate = (c, r) => {
    const x = cellX(c), y = cellY(r), z = zI;
    b.ball('#d6d0c2', x, y + 0.088, z - 0.005, 0.072, 0.072, 0.014, 7);
    b.ball('#6d7c88', x, y + 0.088, z + 0.009, 0.045, 0.045, 0.006, 6);
  };
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const key = r * cols + c, m = (c * 5 + r * 7) % 11;
      if (key === 5 * cols + 1) bear(c, r, '#c5231b');
      else if (key === 6 * cols + 11) bear(c, r, '#e6bd27');
      else if (key === 3 * cols + 4) bear(c, r, '#2557b1');
      else if (key === 4 * cols + 8) globe(c, r);
      else if (key === 2 * cols + 2) phone(c, r);
      else if (key === 5 * cols + 6) panther(c, r);
      else if (key === 8 * cols + 9) plate(c, r);
      else if (m === 0) { plate(c, r); }
      else if (m === 1 || m === 2) stack(c, r);
      else if (m === 3 || m === 4 || m === 5) rowBooks(c, r);
      else if (m === 6) vase(c, r, palette[(c + r) % 5 + 1]);
      else if (m === 7) bust(c, r, ['#c9c2b3', '#586b78', '#8c5c3c'][(c + r) % 3]);
      else if (m === 8) {
        b.box(palette[(c + r) % palette.length], cellX(c), cellY(r), zI, 0.105, 0.03, 0.10);
        b.ball(['#d7b24a', '#a63d2f', '#e6e2d6'][r % 3], cellX(c), cellY(r) + 0.07, zI, 0.038, 0.042, 0.034, 6);
      }
      else if (m === 9) {
        b.lathe(['#b58a3f', '#6d7e6c', '#b6b3aa'][c % 3], cellX(c), zI, cellY(r),
          [[0.045, 0], [0.052, 0.03], [0.025, 0.07], [0.036, 0.12]], 9);
      }
      else if (m === 10 && (c + r) % 3 !== 0) stack(c, r);
    }
  }
  // low objects on top of cabinet ledge? (none: kept clean as photographed)
  b.box(oakD, 0.2, 3.67, -9.40, 3.5, 0.04, 0.03);

  // ---------- right side counter and oak slat wall band ----------
  const cX = 2.43, cZ = -6.75, cL = 3.7;
  b.box(oakDeep, cX, 0, cZ, 0.52, 0.08, cL - 0.04);
  b.box(oakD, cX, 0.08, cZ, 0.54, 0.96, cL);
  for (let i = 0; i < 20; i++)
    b.box(oak, 2.155, 0.11, cZ - cL / 2 + 0.15 + i * 0.18, 0.03, 0.90, 0.05);
  b.box('stone:#d7d4cc', cX - 0.02, 1.04, cZ, 0.66, 0.055, cL + 0.08);
  b.box(conc, 2.61, 0.08, cZ, 0.14, 0.96, cL + 0.02);
  for (let i = 0; i < 22; i++)
    b.box(i % 2 ? oak : oakD, 2.70, 2.06, -8.45 + i * 0.165, 0.045, 0.42, 0.06);
  b.box(blackEdge, 2.70, 1.99, -6.75, 0.05, 0.07, 3.65);
  // coffee service objects on counter (neutral, observed counter is cropped at photo edge)
  b.box(steel, 2.44, 1.095, -7.85, 0.36, 0.31, 0.42);
  b.box(blackEdge, 2.44, 1.405, -7.85, 0.34, 0.05, 0.38);
  b.rod(chrome, [2.30, 1.20, -7.75], [2.24, 1.18, -7.75], 0.02, 0.016, 6);
  b.lathe('#e7e3d8', 2.42, -6.35, 1.095, [[0.038, 0], [0.05, 0.07], [0.043, 0.10]], 9);
  b.box(oakD, 2.43, 1.095, -5.55, 0.30, 0.02, 0.40);
  for (let i = 0; i < 3; i++)
    b.lathe('#e2ded3', 2.43 - i * 0.07, -5.55, 1.115, [[0.04, 0], [0.048, 0.055], [0.044, 0.075]], 9);

  // ---------- square oak tables and black channel-tufted barrel chairs ----------
  const makeTable = (tx, tz) => {
    b.box(oak, tx, 0.71, tz, 0.86, 0.045, 0.86);
    b.box(oakHi, tx, 0.735, tz, 0.82, 0.012, 0.82);
    b.box(oakD, tx, 0.64, tz, 0.76, 0.07, 0.76);
    for (const sx of [-1, 1]) for (const sz of [-1, 1])
      b.box(steel, tx + sx * 0.35, 0, tz + sz * 0.35, 0.04, 0.64, 0.04);
    // black-and-white cube menu holder
    rbox(blackEdge, tx, tz, 0.747, 0.085, 0.105, 0.07, 0.35);
    b.box('#e7e2d6', tx + 0.012, 0.757, tz + 0.037, 0.06, 0.082, 0.008);
  };
  const makeChair = (cx, cz, tx, tz) => {
    const dx = tx - cx, dz = tz - cz, len = Math.hypot(dx, dz) || 1;
    const fx = dx / len, fz = dz / len, rot = Math.atan2(-fx, fz);
    const cs = Math.cos(rot), sn = Math.sin(rot);
    const P = (u, v) => [cx + u * cs - v * sn, cz + u * sn + v * cs];
    const seat = P(0, 0);
    rbox('fabric:#555b5c', seat[0], seat[1], 0.41, 0.46, 0.105, 0.44, rot);
    const backC = P(0, -0.185);
    rbox('fabric:#6a7070', backC[0], backC[1], 0.55, 0.36, 0.26, 0.075, rot);
    for (let i = 0; i < 7; i++) {
      const phi = (-105 + i * 35) * Math.PI / 180;
      const pt = P(Math.sin(phi) * 0.245, -Math.cos(phi) * 0.245);
      rbox(i % 2 ? 'fabric:#242628' : 'fabric:#1e2022', pt[0], pt[1], 0.47, 0.125, 0.47, 0.06, rot + phi);
    }
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const a = P(sx * 0.17, sz * 0.16), e = P(sx * 0.22, sz * 0.195);
      b.rod(steel, [a[0], 0.42, a[1]], [e[0], 0.005, e[1]], 0.018, 0.014, 6);
    }
  };
  const tables = [[-1.75, -6.55], [1.35, -6.55], [-1.75, -3.45], [1.35, -3.25]];
  for (const [tx, tz] of tables) {
    makeTable(tx, tz);
    for (const [ox, oz] of [[-0.66, 0], [0.66, 0], [0, -0.66], [0, 0.66]])
      makeChair(tx + ox, tz + oz, tx, tz);
  }
  // one folded newspaper / book on front table as seen in seating photos
  b.box('#e8e3d6', 1.24, 0.756, -3.20, 0.22, 0.012, 0.16);
  b.box('#3f4a53', 1.48, 0.756, -3.20, 0.20, 0.01, 0.15);
}
