// Forough Cafe (کافه فروغ), Enghelab / Valiasr, Tehran.
// Branch verified through CafeYab guide/foroughcafe: titled کافه فروغ,
// address تهران، خیابان انقلاب، پل کالج، چهارراه ولیعصر به سمت پل کالج
// روبه‌روی خیابان خارک, tel 02166407186.  The similarly named
// guide/forough-cafe page is in Tabriz (بلوار شهید باکری) and was rejected.
// No matching Balad token was present in photos.py e50 (nearest candidates
// were other Enghelab businesses), so the Cairo/Tehran CafeYab gallery was
// used.  Architectural photos studied: 11--15.jpg and 2--125.jpg (long hall
// looking toward rear screen/garden), 1--128.jpg (log-slice wall + shelves),
// 14--11.jpg & 15--6.jpg (brick + tufted booth), 24--1.jpg (table/booth).
// Food/drink close-ups (2--124, 5--73, 13--9, 17--6, 20--1, 21--2, 22--2,
// 23--2) were studied only for counter/table context.
export const venue = {
  name: 'Forough Cafe',
  fa: 'کافه فروغ',
  photos: [
    'https://www.cafeyab.com/guide/foroughcafe',
    'https://www.cafeyab.com/upload/media/original/1/1/-/11--15.jpg',
    'https://www.cafeyab.com/upload/media/original/2/-/./2--125.jpg',
    'https://www.cafeyab.com/upload/media/original/1/-/./1--128.jpg',
    'https://www.cafeyab.com/upload/media/original/1/4/-/14--11.jpg',
    'https://www.cafeyab.com/upload/media/original/1/5/-/15--6.jpg'
  ],
  observed: 'Exact Tehran Enghelab branch: a long, narrow high-ceilinged cafe hall. Left wall exposed red-brown brick carrying staggered chunky pale-wood shelves on black (and one white) industrial pipes/flanges, with bottles, books, figurines and a framed portrait. Below is a long grey button-tufted banquette with light grey square pedestal tables and bentwood chairs (some with mustard cushions). Foreground left: dark speckled stone counter with oxblood panel front, red/cream decorative bands with black dots, and a white rounded vintage scale on top. Right wall front: white plaster densely hung with black-framed movie posters, including the large central THE PIANIST and a Theorem poster, above a thick pale live-edge timber bar with sculptural carved-log stools whose seats curl up into hollow ring backs. Right wall rear: round log-slice mosaic panel with three long wood shelves on black pipe brackets, books and a small toy motorcycle. High cream ceiling has two ornate recessed lattice light panels, a white projector, a cluster of basket pendants, a large matte-black cone pendant and a black pipe chandelier with warm bulbs at the rear transition. Beyond the transition is a lower black-slat ceiling zone, a tall wooden ladder at left, a grey concrete host block with white top and grey tufted settee with red flowers, a round wall clock, hanging dark ship silhouette, dark armchair, plants, and a black-framed glazed rear screen with white petal/floral cutouts and a bright planted garden doorway. Floor: honey wood planks, patterned dark tile and a muted runner in the rear zone.',
  estimated: 'Only interior photos were available, so the street facade and entrance are deliberately understated and inferred; the camera starts just inside the threshold. Overall footprint (5.0 x 13.0 m), ceiling heights (4.2 m front / 2.95 m rear), exact bay counts, stool and poster counts, and host/sofa arrangement are photo-based estimates compressed for geometry. Poster artwork is schematic colour blocking (only THE PIANIST and Theorem lettering are legible in the source); small shelf objects, plant leaves, clock hands and the toy motorcycle are simplified. The white counter object is interpreted as a vintage scale, and the concrete block as a host/cashier station. Furnishings may have changed since the photos were uploaded.',
  width: 5.0, depth: 13.0, entry: 0.0,
  eye: [0.1, -0.45, 0.03], aim: [-0.05, -7.6],
  solids: [
    [-2.42, -6.5, 0.09, 6.5], [2.42, -6.5, 0.09, 6.5], [0, -12.96, 2.5, 0.08],
    [-1.6, -0.08, 0.9, 0.1], [1.6, -0.08, 0.9, 0.1],
    [-1.88, -1.08, 0.48, 1.08],
    [1.56, -2.88, 0.78, 2.72],
    [-1.32, -5.78, 0.90, 3.50],
    [0.50, -8.55, 0.53, 0.58],
    [0.50, -9.85, 0.73, 0.30],
    [-1.65, -10.9, 0.40, 0.44],
    [-1.45, -8.95, 0.30, 0.12]
  ]
};

export function draw(b, sign) {
  const W = 5.0, H = 4.2, D = 13.0, XI = 2.34;
  const cream = 'plaster:#e6decd', white = 'plaster:#f0ebe1';
  const brick = 'brick:#8c4d37', brickD = 'brick:#75412e';
  const iron = 'metal:#181716', cable = 'metal:#262422';
  const woodL = 'wood:#c9a064', woodD = 'wood:#62412a', oak = 'wood:#c6965f';
  const tuft = 'fabric:#8d9294', tuftD = 'fabric:#6c7174';
  const gold = 'metal:#a57a3d', glass = 'glass:#b6cdbd';
  const frame = 'wood:#1d1a18';

  // fan-circle in a plane x = const, used for log slices, buttons and dots
  const circleX = (x, y, z, r, key, n = 8) => {
    for (let i = 0; i < n; i++) {
      const a = i * 6.283185 / n, c = (i + 1) * 6.283185 / n;
      b.quad(key, [x, y, z], [x, y + r * Math.sin(a), z + r * Math.cos(a)],
        [x, y + r * Math.sin(c), z + r * Math.cos(c)], [x, y, z]);
    }
  };
  const circleZ = (x, y, z, r, key, n = 10) => {
    for (let i = 0; i < n; i++) {
      const a = i * 6.283185 / n, c = (i + 1) * 6.283185 / n;
      b.quad(key, [x, y, z], [x + r * Math.cos(a), y + r * Math.sin(a), z],
        [x + r * Math.cos(c), y + r * Math.sin(c), z], [x, y, z]);
    }
  };

  // ---------- shell and floor ----------
  b.floor(oak, 0, -4.7, W, 9.4, 0);
  b.floor('tile:#4b4439', 0, -11.2, W, 3.6, 0);
  for (let i = 0; i < 19; i++)
    b.box('wood:#aa7b49', -2.25 + i * 0.25, 0.0005, -4.7, 0.007, 0.001, 9.4);
  b.box(brick, -2.42, 0, -6.5, 0.16, H, D);
  b.box(white, 2.42, 0, -2.95, 0.16, H, 5.9);
  b.box(brickD, 2.42, 0, -9.45, 0.16, H, 7.1);
  b.box(cable, 0, 0, -12.96, W, H, 0.08);
  b.box(cream, 0, H, -4.7, W, 0.15, 9.4);
  b.box('metal:#131212', 0, 2.95, -11.2, W, 0.12, 3.6);
  b.box(cream, 0, 2.95, -9.4, W, 1.25, 0.18);
  b.box(iron, 0, 2.80, -9.4, W, 0.16, 0.26);

  // understated street threshold (unobserved exterior; entry gap 1.4 m)
  b.box(cream, -1.6, 0, -0.08, 1.8, H, 0.16);
  b.box(cream, 1.6, 0, -0.08, 1.8, H, 0.16);
  b.box(cream, 0, 2.5, -0.08, 1.4, H - 2.5, 0.16);
  b.box(woodD, -0.70, 0, -0.17, 0.08, 2.52, 0.07);
  b.box(woodD, 0.70, 0, -0.17, 0.08, 2.52, 0.07);
  b.box(woodD, 0, 2.50, -0.17, 1.48, 0.09, 0.07);
  b.box('stone:#3b3835', 0, 0.0, -0.04, 1.36, 0.02, 0.26);
  b.box('glass:#c8d4c2', 0, 2.02, -0.19, 1.3, 0.42, 0.015);
  b.box(woodD, 0, 2.00, -0.17, 1.32, 0.04, 0.06);
  b.box(woodD, 0, 2.46, -0.17, 1.32, 0.04, 0.06);

  // ---------- ceiling panels, projector and lights ----------
  const ceilPanel = (cx, cz, pw, pd) => {
    b.box('glow:#f7eedb', cx, H - 0.085, cz, pw, 0.012, pd);
    b.box(woodD, cx, H - 0.11, cz + pd / 2, pw + 0.12, 0.06, 0.07);
    b.box(woodD, cx, H - 0.11, cz - pd / 2, pw + 0.12, 0.06, 0.07);
    b.box(woodD, cx + pw / 2, H - 0.11, cz, 0.07, 0.06, pd);
    b.box(woodD, cx - pw / 2, H - 0.11, cz, 0.07, 0.06, pd);
    const hatch = 'plaster:#b7a78a';
    for (let i = 1; i < Math.round(pw / 0.22); i++)
      b.box(hatch, cx - pw / 2 + i * pw / Math.round(pw / 0.22), H - 0.094, cz, 0.012, 0.004, pd - 0.1);
    for (let j = 1; j < Math.round(pd / 0.22); j++)
      b.box(hatch, cx, H - 0.094, cz - pd / 2 + j * pd / Math.round(pd / 0.22), pw - 0.1, 0.004, 0.012);
  };
  ceilPanel(-0.35, -2.9, 1.85, 2.2);
  ceilPanel(0.0, -8.55, 1.8, 0.9);
  // white ceiling projector
  b.rod(cable, [0.15, 3.72, -7.95], [0.15, H, -7.95], 0.025, 0.025, 5);
  b.box('metal:#d9d9d4', 0.15, 3.57, -7.95, 0.38, 0.15, 0.28);
  circleZ(0.15, 3.65, -7.805, 0.055, '#2c2d30', 8);
  b.box('stone:#514f4c', 0.15, 3.70, -7.95, 0.42, 0.025, 0.14);

  // skylight-edge basket pendants near front-left
  [[-1.42, 3.06, -1.15], [-1.06, 3.18, -1.42], [-0.74, 2.98, -1.02]].forEach(p => {
    b.rod(cable, [p[0], p[1] + 0.26, p[2]], [p[0], H, p[2]], 0.012, 0.012, 4);
    b.lathe(woodD, p[0], p[2], p[1], [[0.17, 0], [0.195, 0.035], [0.12, 0.22], [0.05, 0.27]], 9);
    b.ball('glow:#ffd18a', p[0], p[1] + 0.015, p[2], 0.055, 0.07, 0.055, 7);
  });
  // large matte-black cone pendant over the bar
  b.rod(cable, [0.72, 3.48, -5.35], [0.72, H, -5.35], 0.014, 0.014, 4);
  b.lathe('metal:#b9b9b4', 0.72, -5.35, 3.34, [[0.035, 0], [0.045, 0.14]], 8);
  b.lathe('metal:#1c1c1c', 0.72, -5.35, 2.82, [[0.44, 0], [0.42, 0.035], [0.075, 0.52]], 14);
  b.ball('glow:#ffcf86', 0.72, 2.88, -5.35, 0.07, 0.09, 0.07, 7);

  // black pipe chandelier at rear transition
  b.rod(cable, [-0.15, 3.60, -8.95], [-0.15, H, -8.95], 0.022, 0.022, 5);
  b.rod(cable, [-0.15, 3.56, -8.95], [-0.78, 3.42, -8.95], 0.018, 0.018, 4);
  b.rod(cable, [-0.15, 3.56, -8.95], [0.48, 3.42, -8.95], 0.018, 0.018, 4);
  b.rod(iron, [-0.78, 3.42, -8.95], [0.48, 3.42, -8.95], 0.022, 0.022, 5);
  [-0.72, -0.32, 0.08, 0.42].forEach((x, i) => {
    const y = 3.06 + (i % 2) * 0.10;
    b.rod(iron, [x, 3.42, -8.95], [x, y + 0.10, -8.95], 0.014, 0.014, 4);
    b.lathe('metal:#6f5d45', x, -8.95, y + 0.03, [[0.045, 0], [0.035, 0.12]], 7);
    b.ball('glow:#ffd38c', x, y, -8.95, 0.055, 0.075, 0.055, 7);
  });
  // small recessed spot dots
  for (let i = 0; i < 6; i++) {
    b.disc('glow:#ffe8bd', -1.8 + i * 0.72, -5.9 - (i % 2) * 1.4, H - 0.015, 0.045, 0.045, 0.01, 6);
  }

  // ---------- right wall poster gallery ----------
  const poster = (z, y, wz, hy, c1, c2 = '#d8cfb8', ac = '#5a2a22') => {
    b.box(frame, 2.302, y - hy / 2, z, 0.075, hy, wz);
    b.box(c1, 2.251, y - hy / 2 + 0.055, z, 0.026, hy - 0.11, wz - 0.10);
    if (hy > 0.48) {
      b.box(c2, 2.236, y + hy * 0.04, z, 0.008, hy * 0.24, wz * 0.52);
      b.box(ac, 2.232, y - hy * 0.26, z, 0.008, hy * 0.17, wz * 0.62);
    } else b.box(c2, 2.236, y - 0.015, z, 0.008, hy * 0.34, wz * 0.6);
  };
  // large central THE PIANIST poster
  b.box(frame, 2.302, 2.38 - 0.99, -2.80, 0.075, 1.98, 1.14);
  b.box('#7f929c', 2.251, 2.38 - 0.93, -2.80, 0.026, 1.86, 1.04);
  b.box('#46596a', 2.236, 1.55, -2.78, 0.008, 0.44, 0.82);
  b.box('#d9d2c5', 2.232, 2.14, -2.60, 0.008, 1.22, 0.24);
  b.box('#aaa394', 2.232, 1.72, -3.14, 0.008, 0.42, 0.26);
  sign(2.226, 2.56, -2.88, 0.86, 0.13, '', 'THE PIANIST', 'transparent', '#f4efe4', -Math.PI / 2);
  // Theorem poster
  poster(-1.72, 2.95, 0.5, 0.72, '#21384a', '#c9d0cb', '#11161a');
  sign(2.226, 2.82, -1.72, 0.39, 0.09, '', 'Theorem', 'transparent', '#f1eee4', -Math.PI / 2);
  const pal = [
    ['#a5302a', '#ded2b8', '#1f1c1a'], ['#d2b96e', '#782c20', '#23201c'],
    ['#345b4d', '#d7c9a7', '#1d1a18'], ['#2d4969', '#d8c58c', '#131619'],
    ['#8f2e2a', '#e0d4b5', '#2a1715'], ['#c9a25c', '#4b2c1c', '#1a1916'],
    ['#5b3f72', '#dbcda9', '#231a26'], ['#3c6e76', '#e5dac1', '#183034']
  ];
  const many = [
    [-0.40, 1.55, 0.34, 0.48], [-0.40, 2.15, 0.34, 0.52], [-0.38, 2.75, 0.36, 0.50],
    [-0.40, 3.34, 0.34, 0.46], [-0.82, 1.50, 0.36, 0.42], [-0.82, 2.05, 0.36, 0.50],
    [-0.82, 2.62, 0.36, 0.50], [-0.82, 3.20, 0.34, 0.44], [-1.26, 1.40, 0.38, 0.45],
    [-1.26, 1.98, 0.38, 0.50], [-1.26, 2.54, 0.36, 0.46], [-1.26, 3.12, 0.36, 0.46],
    [-1.26, 3.62, 0.36, 0.30], [-1.72, 1.50, 0.40, 0.50], [-1.72, 2.10, 0.40, 0.48],
    [-1.72, 3.56, 0.40, 0.34], [-2.10, 3.58, 0.38, 0.32], [-2.80, 3.64, 0.48, 0.34],
    [-3.18, 3.58, 0.34, 0.30], [-3.58, 1.55, 0.34, 0.46], [-3.58, 2.12, 0.34, 0.50],
    [-3.58, 2.70, 0.34, 0.48], [-3.56, 3.28, 0.34, 0.42], [-4.02, 1.50, 0.38, 0.50],
    [-4.04, 2.10, 0.38, 0.56], [-4.03, 2.74, 0.38, 0.50], [-4.05, 3.32, 0.36, 0.42],
    [-4.50, 1.60, 0.38, 0.55], [-4.50, 2.24, 0.38, 0.56], [-4.50, 2.88, 0.38, 0.52],
    [-4.48, 3.42, 0.34, 0.36], [-4.98, 1.50, 0.36, 0.50], [-4.96, 2.10, 0.36, 0.56],
    [-4.98, 2.74, 0.36, 0.50], [-4.96, 3.34, 0.35, 0.46], [-5.42, 1.62, 0.34, 0.50],
    [-5.42, 2.24, 0.34, 0.54], [-5.42, 2.86, 0.34, 0.46], [-2.80, 1.18, 0.48, 0.24]
  ];
  many.forEach((p, i) => {
    const c = pal[i % pal.length];
    poster(p[0], p[1], p[2], p[3], c[0], c[1], c[2]);
  });

  // ---------- live-edge bar, carved stools and plants ----------
  const zs = [-0.20, -0.62, -1.05, -1.50, -1.95, -2.40, -2.86, -3.32, -3.78, -4.24, -4.70, -5.15, -5.55];
  const edge = i => 1.44 + 0.10 * Math.sin(i * 1.7) + 0.04 * Math.cos(i * 3.1);
  for (let i = 0; i < zs.length - 1; i++) {
    const za = zs[i], zb = zs[i + 1], xa = edge(i), xb = edge(i + 1);
    b.quad(oak, [xa, 1.07, za], [XI, 1.07, za], [XI, 1.07, zb], [xb, 1.07, zb]);
    b.quad('wood:#8b5f38', [xa, 0.98, za], [xb, 0.98, zb], [XI, 0.98, zb], [XI, 0.98, za]);
    b.quad('wood:#8e5c35', [xa, 0.98, za], [xb, 0.98, zb], [xb, 1.07, zb], [xa, 1.07, za]);
  }
  b.quad('wood:#8e5c35', [edge(0), 0.98, zs[0]], [edge(0), 1.07, zs[0]], [XI, 1.07, zs[0]], [XI, 0.98, zs[0]]);
  b.quad('wood:#8e5c35', [edge(zs.length - 1), 0.98, zs[zs.length - 1]], [XI, 0.98, zs[zs.length - 1]],
    [XI, 1.07, zs[zs.length - 1]], [edge(zs.length - 1), 1.07, zs[zs.length - 1]]);
  [-0.9, -2.4, -3.9, -5.2].forEach(z => {
    b.box(cable, 1.46, 0, z, 0.055, 0.98, 0.055);
    b.box(cable, 1.46, 0.0, z, 0.22, 0.025, 0.22);
  });
  const ringStool = (cx, cz) => {
    b.lathe(woodD, cx, cz, 0, [[0.145, 0], [0.13, 0.22], [0.165, 0.52], [0.13, 0.73]], 8, 1);
    b.disc('wood:#8a3d23', cx, cz, 0.73, 0.215, 0.215, 0.055, 11);
    const a0 = 0.85, a1 = 6.283185 - 0.85, n = 8, rIn = 0.215, rOut = 0.28;
    for (let i = 0; i < n; i++) {
      const a = a0 + (a1 - a0) * i / n, c = a0 + (a1 - a0) * (i + 1) / n;
      const p = (r, ang, y) => [cx + r * Math.cos(ang), y, cz + r * Math.sin(ang)];
      b.quad('wood:#6b4328', p(rOut, a, 0.77), p(rOut, c, 0.77), p(rOut, c, 1.02), p(rOut, a, 1.02));
      b.quad('wood:#8b4c30', p(rIn, a, 0.77), p(rIn, a, 1.02), p(rIn, c, 1.02), p(rIn, c, 0.77));
      b.quad('wood:#a46940', p(rIn, a, 1.02), p(rOut, a, 1.02), p(rOut, c, 1.02), p(rIn, c, 1.02));
    }
  };
  [-0.62, -1.24, -1.86, -2.48, -3.10, -3.72, -4.34, -4.96].forEach(z => ringStool(1.14, z));

  // potted plants sitting on the bar
  const leaf = (x, y, z, ang, len, w, key) => {
    const dx = Math.cos(ang), dz = Math.sin(ang), px = -dz, pz = dx;
    b.quad(key, [x, y, z], [x + dx * len * 0.5 + px * w, y + len * 0.18, z + dz * len * 0.5 + pz * w],
      [x + dx * len, y + len * 0.05, z + dz * len], [x + dx * len * 0.5 - px * w, y + len * 0.18, z + dz * len * 0.5 - pz * w]);
  };
  const plant = (cx, cz, potKey, ph, leafLen, leafKey, leafKey2, seed) => {
    b.lathe(potKey, cx, cz, 1.07, [[0.12, 0], [0.15, ph * 0.5], [0.125, ph]], 9);
    for (let i = 0; i < 9; i++) {
      const a = i * 2.399 + seed, r = 0.10 + 0.06 * Math.sin(i + seed);
      const bx = cx + Math.cos(a) * r, bz = cz + Math.sin(a) * r;
      b.rod('wood:#5a7d3d', [cx, 1.07 + ph * 0.85, cz], [bx, 1.07 + ph + leafLen * 0.50, bz], 0.012, 0.009, 4);
      leaf(bx, 1.07 + ph + leafLen * 0.36, bz, a + 0.4, leafLen, 0.11, i % 3 ? leafKey : leafKey2);
    }
  };
  plant(1.86, -0.74, 'plaster:#efede4', 0.30, 0.62, '#7e9f58', '#c2c46e', 0.5);
  plant(1.80, -1.42, 'plaster:#af2d25', 0.25, 0.46, '#55874a', '#8cb05c', 2.1);

  // ---------- right rear log-slice wall, shelves, books and toy bike ----------
  const woodTones = ['wood:#c98f54', 'wood:#b97944', 'wood:#d5a468', 'wood:#9a6238', 'wood:#bd8149'];
  for (let r = 0; r < 8; r++) {
    const y = 1.28 + r * 0.30;
    for (let c = 0; c < 9; c++) {
      const z = -6.30 - c * 0.30 - (r % 2) * 0.13 - 0.05 * Math.sin(r * 2.1 + c);
      const rad = 0.105 + 0.038 * Math.sin(r * 1.7 + c * 2.3);
      const key = woodTones[(r * 3 + c * 2) % woodTones.length];
      circleX(2.318, y + 0.05 * Math.cos(r + c), z, rad, key, 8);
      circleX(2.306, y + 0.05 * Math.cos(r + c), z, rad * 0.55, woodTones[(r + c) % 5], 6);
    }
  }
  const bookCols = ['#b93b2f', '#d4bd76', '#2e6c89', '#e6dfcf', '#222a37', '#b05a29', '#527a51', '#7b3a63', '#c9c0a2'];
  const logShelf = (y, len, zc) => {
    b.box(woodL, 2.16, y, zc, 0.36, 0.055, len);
    [-len * 0.3, len * 0.3].forEach(o => {
      const z = zc + o;
      b.disc(iron, 2.08, z, y - 0.028, 0.045, 0.045, 0.028, 7);
      b.rod(iron, [2.33, y - 0.03, z], [2.08, y - 0.03, z], 0.018, 0.018, 5);
      b.rod(iron, [2.33, y - 0.17, z], [2.33, y - 0.03, z], 0.018, 0.018, 5);
    });
    for (let i = 0, z = zc - len / 2 + 0.07; z < zc + len / 2 - 0.05; i++) {
      const th = 0.026 + 0.014 * Math.abs(Math.sin(i * 2.7 + y));
      const bh = 0.17 + 0.055 * Math.abs(Math.cos(i * 1.9 + y * 2));
      b.box(bookCols[i % bookCols.length], 2.20, y + 0.055, z + th / 2, 0.15, bh, th);
      z += th + 0.006;
      if (i === 4) z += 0.10;
    }
  };
  logShelf(1.86, 0.98, -7.48);
  logShelf(2.44, 0.98, -7.48);
  logShelf(3.02, 0.98, -7.48);
  b.box(woodL, 2.16, 1.32, -7.48, 0.36, 0.052, 0.46);
  b.disc(iron, 2.08, -7.48, 1.295, 0.045, 0.045, 0.028, 7);
  b.rod(iron, [2.33, 1.29, -7.48], [2.08, 1.29, -7.48], 0.018, 0.018, 5);
  // toy motorcycle on short shelf (wheels in y-z plane facing the room)
  const bikeY = 1.372 + 0.066;
  [[-7.62, 0.066], [-7.35, 0.066]].forEach(w => {
    circleX(2.13, bikeY, w[0], w[1], 'metal:#8a5a30', 9);
    circleX(2.122, bikeY, w[0], w[1] * 0.55, '#2a2118', 7);
  });
  b.rod('metal:#9b6b3a', [2.12, bikeY, -7.62], [2.12, bikeY + 0.04, -7.48], 0.018, 0.018, 5);
  b.rod('metal:#9b6b3a', [2.12, bikeY + 0.04, -7.48], [2.12, bikeY + 0.13, -7.42], 0.018, 0.018, 5);
  b.rod('metal:#9b6b3a', [2.12, bikeY + 0.04, -7.48], [2.12, bikeY, -7.35], 0.018, 0.018, 5);
  b.rod('metal:#9b6b3a', [2.12, bikeY + 0.03, -7.52], [2.12, bikeY + 0.03, -7.38], 0.015, 0.015, 5);
  b.box('wood:#5b3c20', 2.11, bikeY + 0.10, -7.52, 0.11, 0.045, 0.15);
  b.rod('metal:#9b6b3a', [2.12, bikeY + 0.13, -7.42], [2.12, bikeY + 0.18, -7.43], 0.013, 0.013, 4);
  b.rod('metal:#9b6b3a', [2.12, bikeY + 0.18, -7.43], [2.12, bikeY + 0.18, -7.36], 0.013, 0.013, 4);

  // transition pipe shelves with coloured tins between posters and log wall
  [1.92, 2.38, 2.84].forEach((y, i) => {
    b.box(woodL, 2.14, y, -5.88, 0.34, 0.05, 0.42);
    b.rod(iron, [2.33, y - 0.02, -5.78], [2.33, y - 0.02, -5.98], 0.016, 0.016, 4);
    b.disc(iron, 2.12, -5.88, y - 0.025, 0.035, 0.035, 0.025, 6);
    b.lathe(['metal:#a93228', 'metal:#c79c3a', 'metal:#2f6975'][i], 2.08, -5.93 + i * 0.04, y + 0.05,
      [[0.055, 0], [0.06, 0.13], [0.05, 0.16]], 8);
  });

  // ---------- left brick wall pipe shelves and objects ----------
  const pipeZ = [-0.95, -1.75, -2.55, -3.35, -4.15, -4.95, -5.75, -6.55, -7.35, -8.05];
  pipeZ.forEach((z, i) => {
    const key = i === 6 ? 'plaster:#d8d4cb' : i === 3 ? 'metal:#514d48' : iron;
    b.rod(key, [-2.27, 1.28, z], [-2.27, 3.72, z], 0.024, 0.024, 5);
    [1.65, 2.22, 2.88, 3.42].forEach(y => b.box('metal:#77736d', -2.27, y, z, 0.075, 0.075, 0.075));
  });
  b.rod(iron, [-2.27, 2.90, -0.9], [-2.27, 2.90, -8.3], 0.022, 0.022, 5);
  b.rod('plaster:#d8d4cb', [-2.27, 2.18, -1.5], [-2.27, 2.18, -6.7], 0.020, 0.020, 5);
  const leftShelves = [
    [-1.30, 2.60, 0.55], [-2.15, 3.02, 0.60], [-3.00, 2.68, 0.50], [-3.78, 2.27, 0.55],
    [-4.50, 3.00, 0.65], [-5.20, 2.54, 0.50], [-6.00, 3.15, 0.60], [-6.72, 2.70, 0.55],
    [-7.42, 2.34, 0.50]
  ];
  leftShelves.forEach((s, i) => {
    const z = s[0], y = s[1], len = s[2];
    b.box(woodL, -2.16, y, z, 0.36, 0.055, len);
    b.disc(iron, -2.06, z - len * 0.22, y - 0.025, 0.035, 0.035, 0.025, 6);
    b.disc(iron, -2.06, z + len * 0.22, y - 0.025, 0.035, 0.035, 0.025, 6);
    b.box(iron, -2.30, y - 0.04, z, 0.08, 0.035, len * 0.75);
    if (i % 3 === 0) {
      for (let k = 0; k < 3; k++)
        b.box(['metal:#315d7e', 'plaster:#e7e2d2', 'metal:#a6342b'][k], -2.11, y + 0.055, z - 0.13 + k * 0.09,
          0.10, 0.16 + 0.03 * k, 0.045);
    } else if (i % 3 === 1) {
      b.lathe(['metal:#3e6f9d', 'plaster:#dcd7cb', 'metal:#3c7a57'][i % 3], -2.08, z - 0.07, y + 0.055,
        [[0.05, 0], [0.06, 0.14], [0.03, 0.19], [0.035, 0.24]], 8);
      b.ball('plaster:#c9a66a', -2.07, y + 0.12, z + 0.12, 0.055, 0.07, 0.05, 7);
    } else {
      b.ball(['metal:#a67c3d', 'wood:#7a5234', 'metal:#4c4a45'][i % 3], -2.07, y + 0.12, z, 0.055, 0.09, 0.05, 7);
      b.box('metal:#a67c3d', -2.08, y + 0.17, z, 0.09, 0.035, 0.09);
    }
  });
  // portrait frame on the brick between shelves
  b.box(frame, -2.275, 1.98, -3.58, 0.08, 0.62, 0.46);
  b.box('#8a948a', -2.23, 2.04, -3.58, 0.02, 0.50, 0.34);
  b.box('#3f352d', -2.215, 2.18, -3.58, 0.012, 0.28, 0.16);
  b.box('#a67c5b', -2.212, 2.04, -3.58, 0.012, 0.20, 0.22);

  // ---------- left foreground oxblood counter and white scale ----------
  b.box('wood:#5c2223', -1.88, 0, -1.08, 0.86, 0.98, 2.12);
  b.box('wood:#4a1a1c', -1.885, 0.06, -1.08, 0.02, 0.92, 0.018);
  for (let i = 0; i < 9; i++)
    b.box('wood:#441719', -1.445, 0.08, -2.03 + i * 0.235, 0.02, 0.74, 0.022);
  b.box('metal:#a93226', -1.44, 0.84, -1.08, 0.025, 0.09, 2.12);
  b.box('wood:#c9a166', -1.44, 0.22, -1.08, 0.025, 0.07, 2.12);
  for (let i = 0; i < 14; i++) {
    const z = -2.02 + i * 0.145;
    circleX(-1.424, 0.885, z, 0.023, iron, 6);
    if (i % 2 === 0) circleX(-1.424, 0.255, z, 0.018, iron, 6);
  }
  b.box('stone:#252424', -1.86, 0.98, -1.08, 0.96, 0.065, 2.20);
  b.box('wood:#5c2223', -1.88, 0.0, -1.08, 0.9, 0.05, 2.16);
  // white rounded counter scale
  b.box('metal:#e9e9e4', -1.88, 1.045, -1.12, 0.36, 0.055, 0.30);
  b.lathe('metal:#f1f0eb', -1.88, -1.12, 1.10, [[0.25, 0], [0.28, 0.15], [0.23, 0.31], [0.12, 0.40], [0.03, 0.43]], 11, 0.60);
  b.ball(iron, -1.59, 1.27, -1.07, 0.018, 0.018, 0.018, 5);
  b.ball(iron, -1.59, 1.22, -1.19, 0.018, 0.018, 0.018, 5);
  b.box('metal:#bdbdb7', -1.76, 1.045, -0.78, 0.28, 0.03, 0.22);

  // ---------- left banquette, tables and bentwood chairs ----------
  b.box(tuft, -1.98, 0, -5.78, 0.56, 0.42, 6.85);
  b.box('fabric:#9da1a2', -1.98, 0.42, -5.78, 0.56, 0.09, 6.85);
  b.box(tuft, -2.23, 0.42, -5.78, 0.18, 0.85, 6.85);
  for (let r = 0; r < 3; r++) {
    for (let z = -2.62; z > -9.02; z -= 0.29) {
      circleX(-2.133, 0.68 + r * 0.21, z - (r % 2) * 0.13, 0.022, tuftD, 6);
    }
  }
  for (let z = -2.9; z > -9.1; z -= 0.78)
    b.box(tuftD, -1.98, 0.511, z, 0.54, 0.004, 0.012);

  const chair = (cx, cz, mustard) => {
    b.disc('wood:#6f452a', cx, cz, 0.44, 0.205, 0.205, 0.045, 10);
    b.disc(mustard ? 'fabric:#b3933d' : 'wood:#573722', cx, cz, 0.485, 0.165, 0.165, 0.018, 9);
    [[-0.13, -0.13], [-0.13, 0.13], [0.13, -0.13], [0.13, 0.13]].forEach(o =>
      b.box('wood:#5d3b24', cx + o[0], 0, cz + o[1], 0.04, 0.44, 0.04));
    b.box('wood:#684128', cx + 0.15, 0.42, cz - 0.14, 0.045, 0.55, 0.045);
    b.box('wood:#684128', cx + 0.15, 0.42, cz + 0.14, 0.045, 0.55, 0.045);
    b.rod('wood:#684128', [cx + 0.155, 0.93, cz - 0.17], [cx + 0.17, 0.98, cz], 0.026, 0.024, 5);
    b.rod('wood:#684128', [cx + 0.17, 0.98, cz], [cx + 0.155, 0.93, cz + 0.17], 0.024, 0.026, 5);
    b.rod('wood:#573722', [cx + 0.15, 0.66, cz - 0.14], [cx + 0.15, 0.66, cz + 0.14], 0.018, 0.018, 4);
  };
  [-3.0, -4.45, -5.9, -7.35].forEach((zc, ti) => {
    const tx = -1.30;
    b.box('metal:#2d2c2b', tx, 0.70, zc, 0.72, 0.025, 0.76);
    b.box('stone:#d8d7d1', tx, 0.725, zc, 0.74, 0.05, 0.78);
    b.rod('metal:#1e1d1c', [tx, 0.02, zc], [tx, 0.70, zc], 0.045, 0.045, 6);
    b.disc('metal:#1e1d1c', tx, zc, 0, 0.23, 0.23, 0.025, 10);
    if (ti === 1) {
      b.box('plaster:#e8e5dd', tx + 0.16, 0.775, zc + 0.12, 0.09, 0.09, 0.09);
      b.box('wood:#4a3525', tx - 0.14, 0.775, zc - 0.10, 0.16, 0.05, 0.11);
    }
    chair(-0.78, zc - 0.23, ti % 2 === 0);
    chair(-0.78, zc + 0.23, ti % 2 === 1);
    // a second pair along the rear tables for the densely seated photo look
    if (ti >= 2) chair(-0.78, zc + 0.42, ti % 2 === 0);
  });

  // ---------- host block, grey settee, rear zone furnishings ----------
  b.box('concrete:#a4a5a2', 0.50, 0, -8.55, 1.05, 1.04, 1.10);
  b.box('stone:#e5e2db', 0.50, 1.04, -8.55, 1.12, 0.055, 1.18);
  b.box('concrete:#8f908d', 0.50, 0.0, -8.55, 1.09, 0.10, 1.14);
  // grey button-tufted settee behind host block
  b.box(tuft, 0.50, 0, -9.86, 1.48, 0.43, 0.58);
  [[-0.24, 0.44], [0.24, 0.44]].forEach(o => {
    b.box('fabric:#9da1a2', 0.50 + o[0], 0.43, -9.82, 0.43, 0.10, 0.50);
  });
  b.box(tuft, 0.50, 0.43, -10.12, 1.48, 0.80, 0.18);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 5; i++)
    circleZ(0.06 + i * 0.22 + (r % 2) * 0.10, 0.73 + r * 0.19, -10.025, 0.022, tuftD, 6);
  b.box('fabric:#a9a9a3', 1.23, 0.43, -9.93, 0.16, 0.55, 0.55);
  b.box('fabric:#a9a9a3', -0.23, 0.43, -9.93, 0.16, 0.55, 0.55);
  b.box('fabric:#7f9b57', 0.88, 0.53, -9.80, 0.34, 0.12, 0.34);
  // white pot of red flowers on host block
  b.lathe('plaster:#e9e5dc', 0.70, -8.30, 1.095, [[0.10, 0], [0.13, 0.12], [0.12, 0.20]], 8);
  [0, 1, 2, 3, 4].forEach(i => {
    const x = 0.70 + 0.11 * Math.cos(i * 1.9), z = -8.30 + 0.10 * Math.sin(i * 2.3);
    b.rod('wood:#4f6f3d', [0.70, 1.30, -8.30], [x, 1.56 + 0.04 * i, z], 0.012, 0.009, 4);
    b.ball(i % 2 ? '#b62b2c' : '#932023', x, 1.58 + 0.04 * i, z, 0.09, 0.055, 0.09, 6);
  });

  // ladder leaning at left transition
  const lad = (x0, x1) => {
    b.rod(woodL, [x0, 0, -8.78], [x1, 3.95, -9.08], 0.032, 0.032, 6);
  };
  lad(-1.76, -1.90);
  lad(-1.22, -1.36);
  const lx = (y, side) => (side === 0 ? -1.76 : -1.22) + (y / 3.95) * (-0.14);
  const lz = y => -8.78 + (y / 3.95) * (-0.30);
  for (let i = 0; i < 11; i++) {
    const y = 0.35 + i * 0.32;
    b.rod(woodL, [lx(y, 0), y, lz(y)], [lx(y, 1), y, lz(y)], 0.026, 0.026, 5);
  }

  // rear patterned tile, runner and slatted black ceiling
  b.box('fabric:#697a7d', -0.20, 0.004, -10.42, 1.55, 0.008, 1.35);
  b.box('fabric:#8b9592', -0.20, 0.012, -10.42, 1.25, 0.004, 1.05);
  for (let i = 0; i < 12; i++)
    b.box(iron, 0, 2.84, -9.58 - i * 0.29, W - 0.12, 0.06, 0.075);
  b.box(iron, 0, 2.83, -12.84, W, 0.08, 0.14);

  // rear glazing, bright planted garden beyond, dark frame and white petal screen
  b.box('glow:#deedd2', 0, 0.05, -12.90, 4.40, 2.74, 0.015);
  // garden greenery silhouette behind the glass
  const greenery = [[-1.75, 2.15, 0.34], [-1.25, 1.85, 0.30], [-0.65, 2.20, 0.38], [-0.15, 1.75, 0.26],
    [-1.50, 1.25, 0.28], [-0.75, 1.30, 0.24], [0.60, 2.25, 0.32], [1.55, 2.05, 0.36]];
  greenery.forEach((g, i) => {
    b.ball(i % 3 === 0 ? '#4d7d4e' : i % 3 === 1 ? '#638e55' : '#3d6d47',
      g[0], g[1], -12.885, g[2], g[2] * 0.72, 0.06, 7);
  });
  [[-1.55, 1.55], [-0.85, 1.55], [0.25, 1.70], [1.35, 1.60]].forEach((p, i) => {
    b.box(['#9e3c2f', '#b35c2f', '#d0b071', '#8d3c37'][i], p[0], 0.10, -12.885, 0.20, 0.24, 0.06);
    b.rod('wood:#5b4027', [p[0], 0.32, -12.885], [p[0], 0.86, -12.885], 0.022, 0.022, 4);
    b.ball('#4f7f4d', p[0], 0.98 + (i % 2) * 0.15, -12.885, 0.24, 0.28, 0.07, 6);
  });
  // glazing grid
  b.box(glass, 0, 0.06, -12.865, 4.1, 2.66, 0.012);
  [-2.05, -1.02, 0.02, 1.05, 2.05].forEach(x =>
    b.box(iron, x, 0.06, -12.85, 0.075, 2.68, 0.08));
  [0.10, 1.36, 2.72].forEach(y =>
    b.box(iron, 0, y, -12.85, 4.1, 0.07, 0.08));
  b.box(iron, -0.50, 1.05, -12.83, 0.035, 0.32, 0.05);
  // dark screen panel on right half with glowing white petals
  b.box('metal:#1c1b19', 1.05, 0.15, -12.848, 1.94, 2.58, 0.035);
  for (let i = 0; i < 34; i++) {
    const px = 0.16 + (i % 8) * 0.23 + 0.07 * Math.sin(i * 2.3);
    const py = 0.44 + Math.floor(i / 8) * 0.48 + 0.10 * Math.cos(i * 1.7);
    const w = 0.15 + 0.07 * Math.sin(i * 1.3), h = 0.22 + 0.08 * Math.cos(i * 2.1);
    const a = i * 0.85, ca = Math.cos(a), sa = Math.sin(a), z = -12.826;
    const pt = (u, v) => [px + u * ca - v * sa, py + u * sa + v * ca, z];
    b.quad(i % 5 === 0 ? 'glow:#f6efd9' : 'glow:#f3ecdc',
      pt(-w, 0), pt(0, h), pt(w, 0), pt(0, -h * 0.72));
  }

  // round wall clock, ship silhouette and armchair in rear zone
  circleZ(1.30, 2.34, -10.50, 0.27, 'metal:#2c241d', 12);
  circleZ(1.30, 2.34, -10.49, 0.225, 'plaster:#e8e1cc', 12);
  b.rod(iron, [1.30, 2.34, -10.48], [1.30, 2.47, -10.48], 0.016, 0.012, 4);
  b.rod(iron, [1.30, 2.34, -10.48], [1.43, 2.30, -10.48], 0.013, 0.010, 4);
  b.rod(cable, [1.30, 2.61, -10.50], [1.30, 2.84, -10.50], 0.012, 0.012, 4);
  // black hanging ship silhouette
  b.rod(cable, [-0.30, 2.62, -10.42], [-0.30, 2.84, -10.42], 0.012, 0.012, 4);
  b.box(iron, -0.30, 2.16, -10.42, 0.82, 0.09, 0.10);
  b.box(iron, -0.42, 2.25, -10.42, 0.05, 0.36, 0.05);
  b.quad(iron, [-0.40, 2.28, -10.41], [-0.02, 2.28, -10.41], [-0.18, 2.58, -10.41], [-0.40, 2.58, -10.41]);
  b.quad(iron, [-0.76, 2.28, -10.41], [-0.44, 2.30, -10.41], [-0.55, 2.58, -10.41], [-0.76, 2.50, -10.41]);
  // dark armchair near the rear-left window
  const ac = '#3d2a22';
  b.box(ac, -1.65, 0, -10.92, 0.72, 0.40, 0.66);
  b.box('fabric:#4b3329', -1.65, 0.40, -10.88, 0.52, 0.11, 0.48);
  b.box(ac, -1.65, 0.40, -11.26, 0.72, 0.64, 0.16);
  b.box(ac, -2.02, 0.40, -10.92, 0.12, 0.36, 0.68);
  b.box(ac, -1.28, 0.40, -10.92, 0.12, 0.36, 0.68);
  b.box('wood:#5b3e26', -1.65, 0.0, -10.92, 0.70, 0.04, 0.64);
  // tall plant with faint purple grow-light near ladder/left rear
  b.lathe('metal:#2d2b28', -2.05, -9.72, 0, [[0.14, 0], [0.18, 0.28], [0.16, 0.38]], 8);
  b.rod('wood:#5b6238', [-2.05, 0.38, -9.72], [-2.03, 1.45, -9.75], 0.028, 0.020, 5);
  [0.85, 1.12, 1.36].forEach((y, i) => {
    for (let k = 0; k < 4; k++) {
      const a = k * 1.57 + i * 0.7;
      leaf(-2.05, y, -9.73, a, 0.34, 0.10, k % 2 ? '#577c49' : '#6e934f');
    }
  });
  b.ball('glow:#a75be0', -2.03, 1.48, -9.75, 0.055, 0.07, 0.055, 7);
  b.rod(cable, [-2.03, 1.53, -9.75], [-2.03, H, -9.75], 0.010, 0.010, 4);

  // rear floor light spill near the garden glazing
  b.box('glow:#e9f0d7', -1.05, 0.002, -12.55, 1.55, 0.008, 0.42);
}
