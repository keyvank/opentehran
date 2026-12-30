// Khaneh Kenari / Cafe Kenari, Valiasr–Enghelab (north-west corner of Valiasr crossroads).
// Verified listing: Balad token 5JmjepLz0Rd9dN (same point, phone 02166980656, instagram cafekenari,
// official site cafekenari.com). Official Menobaz venue banner and logo were viewed in target/refs/e41.
export const venue = {
  name: 'Cafe Kenari',
  fa: 'کافه کناری',
  photos: [
    'https://venue-banners.s3.ir-thr-at1.arvanstorage.ir/final-1690221999195.jpg', // official banner (5755x3597), full night frontage & interior through glass
    'https://venue-logos.s3.ir-thr-at1.arvanstorage.ir/344781607_2354083218086883_4417056543349125140_n-1686736361792.jpg', // official teal logo
    'https://balad.ir/p/5JmjepLz0Rd9dN' // matching listing: 0 gallery photos, but confirms address/phone/Instagram/website
  ],
  observed: 'Exact branch confirmed from official Menobaz venue record (cafekenari.com / @cafekenari) at 35.701373,51.404664, address Valiasr, Enghelab between Kianpour and Baradaran Mozaffar, phone 02166980656. Night frontage photo inspected: dark charcoal/black framed facade with a huge single-pane left display window (white dashed-row decals, spaced CAFE / KENARI lettering and white square logo decal), black stone pier with black-gold woven hanging and fringe, narrow dark glass entry door with white logo decal, projecting round illuminated blade sign with teal geometric logo and Persian کافه کناری, right display window with dashed decals and rubber plant, louvered transoms, grey granite step, dark pavement, wooden A-frame chalkboard, pine at left and tall potted shrub plus second gold-fringed hanging at right. Interior through glass: pale concrete floor, long light grey/cream window bar with four small potted succulents and five black metal high stools, warm amber circular ceiling discs, rounded white LED ceiling cove loop, cream central partition with framed sepia art and two glowing sconces, terracotta/rust rear wall with framed coffee print, white panel with red F and black round mark, clock, black dome pendant, black tables/chairs, dark sofa, snake plant and pendant ceiling lights.',
  estimated: 'Dimensions and unseen rear/left-right room extents are inferred from the single oblique wide-angle frontage photograph and standard furniture/door sizes (door ~1.2 m, bar ~1.05 m, ceiling ~3.1 m): full bay 7.8x8.6 m. Rear seating layout, exact service counter/menu details, concealed exterior side walls, upper storeys and furniture behind the central wall are compressed or inferred. No other verified interior angles were found (Balad 0 photos; CafeYab no listing; Instagram blocked; search engines no extra results). Logo mark is an original block-built approximation of the photographed teal/white mark.',
  width: 7.8,
  depth: 8.6,
  entry: 1.67,
  eye: [-1.55, 5.15, 0.05],
  aim: [0.28, -0.7],
  solids: [
    [-3.87, -4.27, 0.06, 4.3], [3.87, -4.27, 0.06, 4.3], [0, -8.57, 3.9, 0.06],
    [-1.60, 0.02, 2.30, 0.09], [0.87, 0.02, 0.20, 0.09], [3.02, 0.02, 0.56, 0.09],
    [3.80, 0.02, 0.10, 0.09], [-1.45, -0.58, 2.08, 0.28], [0.18, -0.82, 2.25, 0.20],
    [-2.70, -4.50, 0.42, 0.42], [-1.15, -6.00, 0.42, 0.42], [1.55, -3.50, 0.80, 0.38]
  ]
};

export function draw(b, sign) {
  const M = 'metal:#111419', G = 'glass:#9fb9be', TEAL = '#0b8f9c';

  // sidewalk, grey stone entry step, dark slabs
  b.floor('brick:#3e3c38', 0, 0.92, 11.5, 1.95, -0.02);
  b.box('brick:#5b4538', 2.75, -0.02, 1.34, 3.9, 0.026, 0.95);
  for (let i = 0; i < 5; i++)
    b.box('stone:#85847e', -3.08 + i * 1.55, -0.02, 0.31, 1.51, 0.15, 0.62);
  // building slab, interior floor and ceiling
  b.box('concrete:#57534e', 0, -0.20, -4.3, 7.8, 0.18, 8.6);
  b.floor('concrete:#928c81', 0, -4.27, 7.68, 8.54, 0.0);
  b.box('plaster:#111214', 0, 3.12, -4.27, 7.8, 0.12, 8.54);
  b.box('concrete:#211f1d', 0, 3.24, -4.3, 7.8, 0.24, 8.6);
  // interior shell: warm side walls, terracotta rear wall, dark skirting
  b.box('plaster:#867363', -3.86, 0, -4.27, 0.08, 3.12, 8.54);
  b.box('plaster:#867363', 3.86, 0, -4.27, 0.08, 3.12, 8.54);
  b.box('plaster:#8c3a24', 0, 0, -8.57, 7.8, 3.12, 0.06);
  b.box('#241d1a', -3.86, 0, -4.27, 0.04, 0.14, 8.5);
  b.box('#241d1a', 3.86, 0, -4.27, 0.04, 0.14, 8.5);
  b.box('#241d1a', 0, 0, -8.53, 7.7, 0.14, 0.04);

  // --- front facade: black metal frames and three glazed bays ---
  b.box(M, -3.84, 0, -0.02, 0.12, 3.10, 0.30);
  b.box(M, 0.64, 0, -0.02, 0.12, 3.10, 0.30);
  b.box(M, -1.60, 0.27, -0.01, 4.54, 0.08, 0.28);
  b.box(M, -1.60, 3.00, -0.01, 4.54, 0.12, 0.28);
  b.box(G, -1.60, 0.35, 0.03, 4.36, 2.65, 0.02);
  b.box('brick:#17191d', 0.87, 0, -0.02, 0.34, 3.08, 0.30);
  b.box('stone:#101215', 0.87, 0, 0.11, 0.42, 0.32, 0.12);
  // entry door bay
  b.box(M, 1.05, 0, -0.02, 0.10, 2.60, 0.27);
  b.box(M, 2.32, 0, -0.02, 0.20, 3.08, 0.27);
  b.box(M, 1.67, 2.55, -0.01, 1.36, 0.08, 0.25);
  b.box(M, 1.67, 0.13, 0.00, 1.34, 0.09, 0.27);
  b.box(G, 1.67, 0.16, 0.03, 1.22, 2.40, 0.02);
  b.rod('metal:#b5b9b9', [2.14, 1.12, 0.10], [2.14, 1.60, 0.10], 0.016, 0.016, 8);
  // right display window
  b.box(M, 3.64, 0, -0.02, 0.12, 3.08, 0.28);
  b.box('brick:#17191d', 3.80, 0, -0.02, 0.20, 3.08, 0.30);
  b.box(M, 3.02, 0.34, -0.01, 1.34, 0.09, 0.27);
  b.box(M, 3.02, 2.48, -0.01, 1.34, 0.08, 0.25);
  b.box(G, 3.02, 0.42, 0.03, 1.12, 2.06, 0.02);
  // louvred vent transoms above door and right window
  for (const [xc, w, yb] of [[1.67, 1.26, 2.63], [3.02, 1.12, 2.56]]) {
    b.box('#171a1e', xc, yb, -0.01, w, 3.03 - yb, 0.12);
    for (let k = 0; k < 5; k++)
      b.box('metal:#30353c', xc, yb + 0.055 + k * 0.075, 0.055, w - 0.10, 0.020, 0.04);
  }
  // dark principal beam, canopy and white under-awning lamp
  b.box('metal:#0c0e11', 0, 3.05, -0.02, 7.8, 0.45, 0.30);
  b.box('metal:#0b0d10', 0, 3.10, 0.20, 7.8, 0.11, 0.54);
  b.box('#6a2819', 3.72, 2.54, 0.24, 0.30, 0.56, 0.14);
  b.box('glow:#f7fcff', 2.92, 2.80, 0.47, 0.46, 0.035, 0.17);
  b.box('metal:#0c0e11', 2.92, 2.835, 0.47, 0.50, 0.045, 0.20);
  b.box(M, 2.92, 2.88, 0.20, 0.04, 0.16, 0.45);

  // white dashed-row window decals on all three glazed bays
  for (const [x0, x1, ya, yb] of [[-3.72, 0.52, 0.48, 2.92], [1.10, 2.26, 0.48, 2.44], [2.50, 3.54, 0.52, 2.38]]) {
    let row = 0;
    for (let y = ya; y <= yb; y += 0.29, row++) {
      for (let x = x0 + (row % 2 ? 0.10 : 0.0); x < x1 - 0.10; x += 0.28) {
        if (Math.abs(y - 1.55) < 0.12 && x > 1.3 && x < 2.1) continue;
        b.box('#d7dfdd', x, y, 0.052, 0.145, 0.024, 0.006);
      }
    }
  }
  // window lettering: spaced CAFE / KENARI rows
  sign(-2.35, 2.36, 0.056, 2.55, 0.32, '', 'C  A  F  E', 'transparent', '#dce3e1', 0);
  sign(-2.35, 2.02, 0.056, 2.80, 0.32, '', 'K  E  N  A  R  I', 'transparent', '#dce3e1', 0);

  // helper: block-built version of the photographed interlocking-square logo mark
  function markWhite(cx, cy, z, s) {
    const t = s * 0.16;
    b.box('#e6ebe7', cx - s * 0.36, cy - s * 0.40, z, t, s * 0.80, 0.012);
    b.box('#e6ebe7', cx - s * 0.14, cy - s * 0.40, z, s * 0.46, t, 0.012);
    b.box('#e6ebe7', cx - s * 0.14, cy + s * 0.24, z, s * 0.46, t, 0.012);
    b.box('#e6ebe7', cx + s * 0.30, cy - s * 0.30, z, t, s * 0.60, 0.012);
    b.box('#e6ebe7', cx + s * 0.13, cy + s * 0.18, z, s * 0.20, t, 0.012);
    b.box('#e6ebe7', cx + s * 0.04, cy - s * 0.10, z, s * 0.18, t * 0.85, 0.012);
  }
  // large left-window white square logo decal
  const dlx = -1.35, dly = 1.55, dlz = 0.058;
  b.box('#e4eae6', dlx, dly + 0.405, dlz, 0.86, 0.035, 0.012);
  b.box('#e4eae6', dlx, dly - 0.440, dlz, 0.86, 0.035, 0.012);
  b.box('#e4eae6', dlx - 0.413, dly - 0.405, dlz, 0.035, 0.84, 0.012);
  b.box('#e4eae6', dlx + 0.413, dly - 0.405, dlz, 0.035, 0.84, 0.012);
  markWhite(dlx, dly + 0.17, dlz + 0.004, 0.34);
  sign(dlx, dly - 0.25, dlz + 0.006, 0.76, 0.30, 'کافه کناری', 'CAFE KENARI', 'transparent', '#e4eae6', 0);
  // white square logo decal on entry door
  const ddx = 1.67, ddy = 1.56, ddz = 0.058;
  b.box('#e6ebe7', ddx, ddy + 0.335, ddz, 0.70, 0.032, 0.012);
  b.box('#e6ebe7', ddx, ddy - 0.365, ddz, 0.70, 0.032, 0.012);
  b.box('#e6ebe7', ddx - 0.335, ddy - 0.335, ddz, 0.032, 0.70, 0.012);
  b.box('#e6ebe7', ddx + 0.335, ddy - 0.335, ddz, 0.032, 0.70, 0.012);
  markWhite(ddx, ddy + 0.15, ddz + 0.004, 0.29);
  sign(ddx, ddy - 0.23, ddz + 0.006, 0.62, 0.24, 'کافه کناری', 'CAFE KENARI', 'transparent', '#e6ebe7', 0);

  // projecting round illuminated blade sign with teal logo and Persian lettering
  b.rod(M, [0.87, 2.78, 0.08], [0.87, 2.78, 0.32], 0.025, 0.025, 8);
  b.rod('metal:#0d0f12', [0.825, 2.78, 0.58], [0.925, 2.78, 0.58], 0.342, 0.342, 24);
  b.rod('glow:#fff8e6', [0.803, 2.78, 0.58], [0.828, 2.78, 0.58], 0.323, 0.323, 24);
  sign(0.797, 2.70, 0.58, 0.55, 0.26, 'کافه کناری', '', 'transparent', '#141414', -Math.PI / 2);
  b.box(TEAL, 0.796, 2.82, 0.46, 0.012, 0.15, 0.036);
  b.box(TEAL, 0.796, 2.82, 0.56, 0.012, 0.036, 0.20);
  b.box(TEAL, 0.796, 2.935, 0.52, 0.012, 0.034, 0.12);
  b.box(TEAL, 0.796, 2.84, 0.63, 0.012, 0.13, 0.036);
  b.box(TEAL, 0.796, 2.94, 0.71, 0.012, 0.05, 0.03);
  b.box(TEAL, 0.796, 2.87, 0.66, 0.012, 0.032, 0.09);

  // black-gold woven hanging and gold fringe on the central pier
  b.box('#111214', 0.87, 0.86, 0.17, 0.30, 0.94, 0.035);
  b.rod('metal:#8f6e3a', [0.87, 1.55, 0.145], [0.87, 1.55, 0.205], 0.155, 0.155, 20);
  b.rod('#0e1012', [0.87, 1.55, 0.205], [0.87, 1.55, 0.222], 0.125, 0.125, 20);
  b.rod('#a9864c', [0.87, 1.55, 0.222], [0.87, 1.55, 0.236], 0.050, 0.050, 14);
  for (let i = 0; i < 7; i++) {
    const a = i * 0.897;
    b.ball('#a9864c', 0.87 + Math.cos(a) * 0.093, 1.55 + Math.sin(a) * 0.093, 0.222, 0.018, 0.018, 0.016, 6);
  }
  for (let i = 0; i < 7; i++)
    b.box('#b28b4b', 0.87 - 0.12 + i * 0.04, 0.74, 0.188, 0.018, 0.14, 0.02);

  // right pier hanging tapestry with fringed emblem and tall planter
  b.box('#0e1414', 3.78, 0.86, 0.16, 0.20, 0.92, 0.035);
  b.rod('#b38a45', [3.76, 1.38, 0.14], [3.76, 1.38, 0.20], 0.12, 0.12, 18);
  b.rod('#243f30', [3.76, 1.38, 0.20], [3.76, 1.38, 0.214], 0.094, 0.094, 18);
  b.rod('#8d2e24', [3.76, 1.38, 0.214], [3.76, 1.38, 0.226], 0.033, 0.033, 12);
  for (let i = 0; i < 6; i++)
    b.box('#b38a45', 3.70 + i * 0.031, 0.72, 0.18, 0.020, 0.15, 0.02);

  // exterior pine (left) and tall evergreen in square planter (right)
  b.box('concrete:#242a2d', -3.55, -0.02, 0.56, 0.44, 0.48, 0.44);
  b.rod('wood:#4d3a29', [-3.55, 0.38, 0.56], [-3.55, 2.36, 0.56], 0.055, 0.03, 7);
  const pineTiers = [[0.72, 0.44, 0.32], [1.02, 0.40, 0.29], [1.34, 0.34, 0.25], [1.66, 0.29, 0.22], [1.97, 0.23, 0.19], [2.27, 0.16, 0.15]];
  for (let i = 0; i < pineTiers.length; i++) {
    const [y, rx, h] = pineTiers[i];
    for (let j = 0; j < 4; j++) {
      const a = j * 1.57 + i * 0.8;
      b.ball(j % 2 ? '#1d3b2a' : '#254b34', -3.55 + Math.cos(a) * rx * 0.5, y, 0.52 + Math.sin(a) * rx * 0.38, rx * 0.78, h, rx * 0.66, 7);
    }
  }
  b.box('#1d2b33', 3.58, -0.02, 0.60, 0.35, 0.38, 0.35);
  b.rod('wood:#3d3126', [3.58, 0.32, 0.60], [3.58, 1.62, 0.60], 0.035, 0.02, 6);
  for (let i = 0; i < 12; i++) {
    const y = 0.52 + i * 0.13, a = i * 2.1, r = 0.10 + (i % 3) * 0.045;
    b.ball(i % 2 ? '#2a5330' : '#35623a', 3.58 + Math.cos(a) * r, y, 0.60 + Math.sin(a) * r * 0.7, 0.165, 0.135, 0.145, 7);
  }

  // sidewalk wooden A-frame chalkboard
  const ax = 2.16;
  b.quad('#1b2224', [ax - 0.25, 1.00, 0.73], [ax + 0.25, 1.00, 0.73], [ax + 0.25, 0.20, 0.86], [ax - 0.25, 0.20, 0.86]);
  b.rod('wood:#9a6d43', [ax - 0.27, 1.015, 0.73], [ax + 0.27, 1.015, 0.73], 0.028, 0.028, 6);
  b.rod('wood:#9a6d43', [ax - 0.27, 0.19, 0.86], [ax + 0.27, 0.19, 0.86], 0.028, 0.028, 6);
  b.rod('wood:#9a6d43', [ax - 0.27, 0.19, 0.86], [ax - 0.27, 1.015, 0.73], 0.028, 0.028, 6);
  b.rod('wood:#9a6d43', [ax + 0.27, 0.19, 0.86], [ax + 0.27, 1.015, 0.73], 0.028, 0.028, 6);
  b.rod('wood:#8b603a', [ax - 0.27, 1.015, 0.73], [ax - 0.27, 0.02, 1.02], 0.027, 0.027, 6);
  b.rod('wood:#8b603a', [ax + 0.27, 1.015, 0.73], [ax + 0.27, 0.02, 1.02], 0.027, 0.027, 6);
  b.rod('wood:#8b603a', [ax - 0.25, 0.42, 0.90], [ax + 0.25, 0.42, 0.90], 0.022, 0.022, 6);
  b.rod('#eef0e6', [ax - 0.10, 0.46, 0.82], [ax, 0.68, 0.80], 0.009, 0.009, 5);
  b.rod('#eef0e6', [ax, 0.68, 0.80], [ax + 0.10, 0.46, 0.82], 0.009, 0.009, 5);
  b.rod('#eef0e6', [ax - 0.10, 0.46, 0.82], [ax + 0.10, 0.46, 0.82], 0.009, 0.009, 5);
  sign(ax, 0.67, 0.795, 0.42, 0.48, '', 'Coffee Kenari · 8-24', 'transparent', '#f0eee2', 0);

  // --- interior: cove loop and glowing amber ceiling disc pendants ---
  const cove = [[-2.38, -0.90], [0.05, -0.90], [0.62, -1.45], [0.62, -3.88], [0.05, -4.42], [-2.38, -4.42], [-2.92, -3.88], [-2.92, -1.45]];
  for (let i = 0; i < cove.length; i++) {
    const A = cove[i], B = cove[(i + 1) % cove.length];
    b.rod('glow:#fff0d8', [A[0], 3.00, A[1]], [B[0], 3.00, B[1]], 0.026, 0.026, 6);
  }
  for (const [x, z, r] of [[-3.05, -0.72, 0.36], [-2.22, -1.78, 0.46], [-1.05, -1.05, 0.37], [-0.12, -2.26, 0.40], [1.05, -0.95, 0.36], [2.52, -2.05, 0.30], [-1.72, -4.72, 0.31], [0.72, -4.85, 0.32]]) {
    b.rod('metal:#161514', [x, 2.80, z], [x, 3.12, z], 0.026, 0.026, 6);
    b.disc('metal:#1b1815', x, z, 2.785, r + 0.035, r + 0.035, 0.055, 22);
    b.disc('glow:#ffb84d', x, z, 2.762, r, r, 0.028, 22);
  }

  // long window bar counter, supports, stools and four small succulent pots
  b.box('concrete:#d5d0c5', -1.45, 0.985, -0.37, 4.20, 0.075, 0.40);
  b.box('wood:#b99e7d', -1.45, 0.90, -0.37, 4.16, 0.085, 0.36);
  for (const x of [-3.40, -2.10, -0.75, 0.52])
    b.box('metal:#1e1d1b', x, 0.0, -0.42, 0.055, 0.90, 0.28);
  function succulent(x, z) {
    b.disc('stone:#b8b7ad', x, z, 1.06, 0.085, 0.085, 0.09, 12);
    b.disc('concrete:#8d8b82', x, z, 1.15, 0.075, 0.075, 0.012, 12);
    for (let i = 0; i < 6; i++) {
      const a = i * 1.047;
      b.ball(i % 2 ? '#789b7d' : '#5f8567', x + Math.cos(a) * 0.035, 1.185, z + Math.sin(a) * 0.035, 0.048, 0.032, 0.048, 7);
    }
  }
  for (const x of [-2.95, -1.62, -0.05, 0.38]) succulent(x, -0.37);
  function stool(x, z) {
    b.box('wood:#201c19', x, 0.665, z, 0.33, 0.045, 0.33);
    for (const [dx, dz] of [[-0.13, -0.13], [0.13, -0.13], [-0.13, 0.13], [0.13, 0.13]])
      b.rod('metal:#15171a', [x + dx, 0, z + dz], [x + dx * 0.76, 0.665, z + dz * 0.76], 0.016, 0.016, 5);
    b.rod('metal:#15171a', [x - 0.115, 0.24, z - 0.115], [x + 0.115, 0.24, z - 0.115], 0.012, 0.012, 5);
    b.rod('metal:#15171a', [x - 0.115, 0.24, z + 0.115], [x + 0.115, 0.24, z + 0.115], 0.012, 0.012, 5);
    b.rod('metal:#15171a', [x - 0.115, 0.24, z - 0.115], [x - 0.115, 0.24, z + 0.115], 0.012, 0.012, 5);
    b.rod('metal:#15171a', [x + 0.115, 0.24, z - 0.115], [x + 0.115, 0.24, z + 0.115], 0.012, 0.012, 5);
  }
  for (const x of [-2.98, -2.08, -1.18, -0.28, 0.46]) stool(x, -0.84);

  // snake plant inside left window and rubber plant inside right window
  b.disc('#3b3734', -3.18, -1.32, 0, 0.22, 0.22, 0.36, 14);
  b.disc('#2a2119', -3.18, -1.32, 0.36, 0.19, 0.19, 0.015, 14);
  for (let i = 0; i < 11; i++) {
    const a = i * 2.4, r = 0.04 + (i % 4) * 0.035;
    const bx = -3.18 + Math.cos(a) * r, bz = -1.32 + Math.sin(a) * r;
    b.rod(i % 2 ? '#2f5b33' : '#3d6f40', [bx, 0.36, bz], [bx + Math.cos(a) * 0.12, 1.18 + (i % 5) * 0.14, bz + Math.sin(a) * 0.10], 0.042, 0.014, 6);
  }
  b.disc('concrete:#a7a49c', 3.02, -0.86, 0, 0.23, 0.23, 0.36, 16);
  b.disc('#292018', 3.02, -0.86, 0.36, 0.20, 0.20, 0.015, 16);
  b.rod('wood:#3a3126', [3.02, 0.36, -0.86], [3.02, 1.85, -0.86], 0.035, 0.02, 7);
  for (let i = 0; i < 11; i++) {
    const y = 0.88 + i * 0.10, a = i * 1.75, r = 0.12 + (i % 3) * 0.07;
    b.ball(i % 2 ? '#24552f' : '#2f6538', 3.02 + Math.cos(a) * r, y, -0.86 + Math.sin(a) * r * 0.75, 0.16, 0.10, 0.075, 8);
  }

  // central cream partition with framed sepia art, sconces and ceramic glow
  b.box('plaster:#c9c1af', 0.0, 0, -5.55, 1.28, 3.12, 0.28);
  b.box('#28211d', 0.0, 0, -5.39, 1.18, 0.12, 0.04);
  b.box('wood:#3c2a1f', 0.02, 1.66, -5.397, 0.52, 0.68, 0.035);
  b.box('plaster:#b6a387', 0.02, 1.72, -5.372, 0.40, 0.55, 0.02);
  b.box('#47362b', 0.02, 1.92, -5.356, 0.30, 0.22, 0.015);
  for (const x of [-0.47, 0.49]) {
    b.box('metal:#2b2825', x, 1.72, -5.385, 0.10, 0.24, 0.05);
    b.rod('glow:#ffe5bb', [x, 1.68, -5.34], [x, 1.88, -5.34], 0.052, 0.052, 10);
  }
  b.box('wood:#33241c', 0.33, 1.42, -8.505, 0.30, 0.62, 0.04);
  b.box('#6b4529', 0.33, 1.48, -8.478, 0.22, 0.49, 0.02);
  for (let i = 0; i < 5; i++)
    b.ball('#c29a55', 0.33 + ((i % 2) ? 0.045 : -0.045), 1.68 + i * 0.05, -8.462, 0.022, 0.022, 0.012, 5);

  // rear terracotta wall decor: coffee print, clock, white panel with red F
  b.box('wood:#2f2119', -1.95, 1.65, -8.505, 0.72, 0.72, 0.04);
  b.box('plaster:#e0ddd2', -1.95, 1.70, -8.478, 0.60, 0.60, 0.02);
  b.rod('#3d2a1d', [-1.95, 1.98, -8.455], [-1.95, 1.98, -8.47], 0.13, 0.13, 18);
  b.box('#e0ddd2', -1.95, 1.93, -8.445, 0.23, 0.09, 0.012);
  b.box('wood:#33241c', -1.95, 1.79, -8.445, 0.30, 0.035, 0.012);
  b.box('metal:#2c2925', 0.95, 2.36, -8.525, 0.27, 0.27, 0.03);
  b.rod('metal:#3b3833', [0.95, 2.495, -8.50], [0.95, 2.495, -8.47], 0.125, 0.125, 20);
  b.rod('plaster:#e9e5d7', [0.95, 2.495, -8.48], [0.95, 2.495, -8.455], 0.105, 0.105, 20);
  b.box('#24211e', 0.95, 2.50, -8.445, 0.018, 0.085, 0.012);
  b.box('#24211e', 0.95, 2.49, -8.445, 0.065, 0.016, 0.012);
  b.box('metal:#33231c', 1.85, 0.80, -8.525, 1.25, 1.74, 0.035);
  b.box('plaster:#e2e4de', 1.85, 0.86, -8.50, 1.13, 1.62, 0.03);
  b.box('#c92f1f', 1.66, 1.64, -8.478, 0.10, 0.50, 0.02);
  b.box('#c92f1f', 1.78, 2.05, -8.478, 0.34, 0.09, 0.02);
  b.box('#c92f1f', 1.73, 1.84, -8.478, 0.24, 0.085, 0.02);
  b.rod('#191817', [1.44, 1.92, -8.50], [1.44, 1.92, -8.47], 0.085, 0.085, 16);
  b.rod('#d5d4cb', [1.44, 1.92, -8.47], [1.44, 1.92, -8.458], 0.035, 0.035, 10);

  // rear-left bench, tables and black chairs
  b.box('wood:#644732', -2.55, 0.0, -7.95, 2.20, 0.43, 0.62);
  b.box('fabric:#3e2a23', -2.55, 0.43, -7.95, 2.12, 0.13, 0.60);
  b.box('fabric:#3e2a23', -2.55, 0.55, -8.20, 2.12, 0.68, 0.15);
  function table(x, z) {
    b.box('wood:#3b2a20', x, 0.72, z, 0.78, 0.06, 0.78);
    b.rod('metal:#161717', [x, 0.04, z], [x, 0.72, z], 0.045, 0.035, 8);
    b.disc('metal:#161717', x, z, 0.0, 0.28, 0.28, 0.04, 14);
  }
  function chair(x, z, back) {
    b.box('fabric:#262322', x, 0.47, z, 0.38, 0.045, 0.38);
    for (const [dx, dz] of [[-0.16, -0.16], [0.16, -0.16], [-0.16, 0.16], [0.16, 0.16]])
      b.rod('metal:#15171a', [x + dx, 0, z + dz], [x + dx * 0.85, 0.47, z + dz * 0.85], 0.015, 0.015, 5);
    if (back === 'n') b.box('fabric:#262322', x, 0.47, z - 0.19, 0.38, 0.42, 0.045);
    if (back === 's') b.box('fabric:#262322', x, 0.47, z + 0.19, 0.38, 0.42, 0.045);
    if (back === 'w') b.box('fabric:#262322', x - 0.19, 0.47, z, 0.045, 0.42, 0.38);
    if (back === 'e') b.box('fabric:#262322', x + 0.19, 0.47, z, 0.045, 0.42, 0.38);
  }
  table(-2.70, -4.50);
  chair(-2.70, -3.86, 's'); chair(-2.70, -5.14, 'n');
  table(-1.15, -6.00);
  chair(-1.15, -5.34, 's'); chair(-1.15, -6.66, 'n'); chair(-0.50, -6.00, 'e');
  // dark leather sofa and low table on the right
  b.box('fabric:#35231d', 1.55, 0.10, -3.50, 1.60, 0.34, 0.66);
  b.box('fabric:#453027', 1.55, 0.44, -3.55, 1.44, 0.14, 0.54);
  b.box('fabric:#35231d', 1.55, 0.44, -3.80, 1.60, 0.52, 0.16);
  b.box('fabric:#35231d', 0.78, 0.44, -3.50, 0.14, 0.34, 0.66);
  b.box('fabric:#35231d', 2.32, 0.44, -3.50, 0.14, 0.34, 0.66);
  b.box('wood:#3b2a20', 1.50, 0.68, -2.45, 0.78, 0.055, 0.52);
  b.rod('metal:#161717', [1.50, 0.03, -2.45], [1.50, 0.68, -2.45], 0.035, 0.03, 7);
  // black dome pendant over right seating
  b.rod('metal:#181717', [1.22, 2.34, -3.18], [1.22, 3.12, -3.18], 0.022, 0.022, 6);
  b.ball('metal:#171616', 1.22, 2.29, -3.18, 0.25, 0.13, 0.25, 14);
  b.disc('glow:#ffc766', 1.22, -3.18, 2.20, 0.17, 0.17, 0.03, 14);
}
