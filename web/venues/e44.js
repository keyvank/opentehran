// Kafe Ghandriz (کافه قندریز), Valiasr St, Balavar St No.4, Tehran.
// Reconstructed from 4 Balad photos of venue 6mlS0XS1ibuOZR (poi_photo-1056097..1056100):
// burgundy salon gallery wall, dark-framed street door + white sash window, black metal bookcase,
// dark wood / round black tables, bentwood chairs, crimson banquette, brass lantern.
export const venue = {
  name: 'Ghandriz Cafe',
  fa: 'کافه قندریز',
  photos: ['https://balad.ir/p/6mlS0XS1ibuOZR/gallery'],
  observed: 'Matched roster point 35.701767,51.406442 exactly to Balad listing کافه قندریز, Valiasr St, Balavar St No.4 (token 6mlS0XS1ibuOZR, same coordinates). Photo 1056097: deep wine-red gallery wall hung salon-style with ~20 black frames and white mats, dark wood-framed glass street door with hanging ochre tassel, white-framed low window with crimson seating, red ceiling spots, dark metal/brass hanging lantern. Photo 1056098: black steel open bookcase with pale wood shelves packed with books, white cups and small potted plant against grey wall; black round cafe table with black plastic pot holding flowering crown-of-thorns in foreground. Photos 1056099/1056100: dark matte blue-grey wall with white-matted framed prints, dark brown wood table with beveled edge and bentwood chair back, dark walls consistent throughout.',
  estimated: 'Room plan, exact dimensions (6.2 x 7.8 x 3.05 m), floor finish and facade exterior/signage are inferred: no exterior, floor or ceiling-wide photo exists. Bookcase moved onto left wall as plausible placement; exact frame/print contents and book titles abstracted; table/chair count and arrangement compressed. Street door assigned left side and window right from interior photo relationship.',
  width: 6.2, depth: 7.8, entry: -1.5,
  eye: [-1.55, -5.25, -0.02], aim: [0.65, -1.45],
  solids: [
    [-3.0, -3.9, 0.1, 3.9], [3.0, -3.9, 0.1, 3.9], [0, -7.7, 3.1, 0.1],
    [-2.625, -0.1, 0.475, 0.1], [2.725, -0.1, 0.375, 0.1],
    [0.85, -0.48, 1.5, 0.45], [-2.68, -3.3, 0.2, 1.95],
    [0.55, -3.2, 0.52, 0.52], [-1.45, -4.35, 0.4, 0.4],
    [1.45, -1.85, 0.5, 0.55], [2.05, -4.7, 0.42, 0.42], [-1.35, -2.1, 0.48, 0.48]
  ]
};

export function draw(b, sign) {
  // deterministic little generator for book spines / print tones
  let seed = 4407;
  const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
  const pick = a => a[Math.floor(rnd() * a.length)];

  // ---- shell ----
  b.floor('wood:#4a3323', 0, -3.9, 6.2, 7.8, 0.0);
  b.box('plaster:#2a211d', 0, 2.98, -3.9, 6.2, 0.14, 7.8);                 // ceiling
  b.box('plaster:#39434b', 0, 0, -7.72, 6.2, 3.12, 0.16);                   // rear blue-grey wall
  b.box('plaster:#5a2228', 3.01, 0, -3.9, 0.18, 3.12, 7.8);                // right burgundy gallery wall
  b.box('plaster:#39434b', -3.01, 0, -3.9, 0.18, 3.12, 7.8);               // left blue-grey wall
  // skirting
  b.box('wood:#2b1b13', 2.905, 0, -3.9, 0.035, 0.14, 7.8);
  b.box('wood:#2b1b13', -2.905, 0, -3.9, 0.035, 0.14, 7.8);
  b.box('wood:#2b1b13', 0, 0, -7.62, 6.2, 0.14, 0.035);

  // ---- front facade at z=0 (exterior dark charcoal, understated) ----
  const fac = 'plaster:#363a3e';
  b.box(fac, -2.63, 0, -0.1, 0.96, 3.12, 0.2);       // left pier
  b.box(fac, 2.73, 0, -0.1, 0.76, 3.12, 0.2);        // right pier
  b.box(fac, 0.25, 2.48, -0.1, 4.2, 0.64, 0.2);      // lintel over door+window
  b.box(fac, 1.0, 0, -0.1, 2.7, 0.52, 0.2);          // wall under window
  b.box('wood:#241912', 1.0, 0.52, 0.005, 2.76, 0.055, 0.06); // interior sill

  // street door (left): dark wood frame, glass, hardware, ochre tassel
  const dx = -1.5, dz = -0.1;
  b.box('wood:#241710', dx - 0.68, 0, dz, 0.1, 2.5, 0.22);
  b.box('wood:#241710', dx + 0.68, 0, dz, 0.1, 2.5, 0.22);
  b.box('wood:#241710', dx, 2.4, dz, 1.26, 0.1, 0.22);
  b.box('wood:#241710', dx, 0, dz, 1.26, 0.16, 0.22);
  b.box('wood:#241710', dx, 0.92, dz, 1.26, 0.06, 0.18);      // mid rail
  b.box('glass:#b8d3d6', dx, 0.16, dz, 1.24, 2.24, 0.025);     // door glass
  b.box('metal:#b79a5a', dx + 0.52, 0.95, 0.03, 0.03, 0.38, 0.05); // pull handle
  b.box('metal:#b79a5a', dx + 0.52, 0.95, -0.22, 0.03, 0.38, 0.05);
  // hanging tassel ornament inside the glass (photo 1056097)
  b.rod('fabric:#c49a55', [dx - 0.34, 2.3, -0.25], [dx - 0.34, 2.0, -0.25], 0.008);
  b.lathe('fabric:#c49a55', dx - 0.34, -0.25, 1.62, [[0.03, 0], [0.075, 0.16], [0.06, 0.32], [0.02, 0.44]], 8);
  b.box('fabric:#9d7438', dx - 0.34, 2.18, -0.25, 0.13, 0.02, 0.03);

  // white-painted sash window (right): 2 sashes, 3 x 2 panes feel
  const wx = 1.0, wy = 0.55, ww = 2.7, wh = 1.93;
  b.box('wood:#e8e2d4', wx, wy, dz, ww, 0.07, 0.2);
  b.box('wood:#e8e2d4', wx, wy + wh - 0.07, dz, ww, 0.07, 0.2);
  b.box('wood:#e8e2d4', wx - ww / 2 + 0.035, wy, dz, 0.07, wh, 0.2);
  b.box('wood:#e8e2d4', wx + ww / 2 - 0.035, wy, dz, 0.07, wh, 0.2);
  b.box('wood:#e8e2d4', wx, wy, dz, 0.06, wh, 0.16);          // centre mullion
  b.box('wood:#e8e2d4', wx, wy + wh * 0.55, dz, ww, 0.05, 0.16); // transom rail
  b.box('glass:#c2dbdd', wx - ww / 4, wy, dz, ww / 2 - 0.09, wh - 0.1, 0.02);
  b.box('glass:#c2dbdd', wx + ww / 4, wy, dz, ww / 2 - 0.09, wh - 0.1, 0.02);
  // small white-frame photo/object on sill
  b.box('wood:#d9d2c2', 2.2, 0.58, -0.28, 0.13, 0.18, 0.02);

  // crimson upholstered banquette under the window
  b.box('wood:#2c1a12', 0.86, 0, -0.58, 2.95, 0.38, 0.82);
  b.box('fabric:#7c1f27', 0.86, 0.38, -0.58, 2.93, 0.13, 0.80);
  for (let i = 0; i < 4; i++) {
    b.box('fabric:#8a242c', -0.18 + i * 0.69, 0.52, -0.84, 0.66, 0.34, 0.14); // back cushions
    b.box('fabric:#701a22', -0.16 + i * 0.69, 0.51, -0.42, 0.64, 0.09, 0.66); // seat pads
  }

  // ---- sign above facade ----
  sign(-0.45, 2.76, 0.06, 1.9, 0.46, 'کافه قندریز', 'CAFE GHANDRIZ', '#202329', '#e9d7b3', 0);

  // ---- burgundy gallery wall (right, x=2.9 interior face) ----
  const printTones = ['#6d5d4d', '#4b4d4a', '#7a6a54', '#3d3b39', '#8a7a62', '#5a4a3e'];
  const gallery = [
    // z, yCentre, width, height, tone
    [-6.9, 2.35, 0.46, 0.34, 0], [-6.25, 2.15, 0.38, 0.46, 1], [-5.65, 2.42, 0.44, 0.36, 2],
    [-5.15, 2.12, 0.34, 0.42, 3], [-4.55, 2.38, 0.50, 0.38, 4], [-3.95, 2.05, 0.36, 0.46, 5],
    [-6.75, 1.68, 0.40, 0.32, 2], [-6.05, 1.62, 0.52, 0.40, 0], [-5.30, 1.70, 0.42, 0.34, 1],
    [-4.70, 1.60, 0.38, 0.52, 4], [-4.12, 1.66, 0.46, 0.36, 3], [-3.45, 1.95, 0.42, 0.56, 0],
    [-3.05, 1.42, 0.34, 0.40, 5], [-2.55, 2.32, 0.40, 0.32, 1], [-2.38, 1.62, 0.44, 0.36, 2],
    [-1.80, 2.05, 0.36, 0.48, 3], [-1.42, 1.58, 0.50, 0.40, 4], [-0.88, 1.92, 0.34, 0.42, 0]
  ];
  gallery.forEach(([z, y, w, h, t]) => {
    b.box('wood:#141316', 2.885, y - h / 2, z, 0.035, h, w);
    b.box('plaster:#efe8d8', 2.862, y - h * 0.42, z, 0.016, h * 0.84, w * 0.84);
    b.box(printTones[t], 2.851, y - h * 0.32, z, 0.012, h * 0.64, w * 0.62);
  });
  // tiny brass picture lights / hooks
  [2.55, 1.9, 1.15].forEach(y => b.box('metal:#a8874e', 2.86, y, -4.2, 0.02, 0.03, 0.05));

  // ---- rear wall (blue-grey) white-matted prints from photo 1056100 ----
  const rearFrames = [[-1.55, 2.15, 0.5, 0.64], [-0.7, 2.2, 0.42, 0.55], [-0.75, 1.45, 0.36, 0.42], [1.35, 2.0, 0.44, 0.56]];
  rearFrames.forEach(([x, y, w, h], i) => {
    b.box('wood:#1b1918', x, y - h / 2, -7.615, w, h, 0.035);
    b.box('plaster:#f2ecdc', x, y - h * 0.42, -7.588, w * 0.86, h * 0.84, 0.014);
    b.box(i % 2 ? '#7d6f55' : '#55554f', x, y - h * 0.31, -7.576, w * 0.64, h * 0.62, 0.012);
  });

  // ---- black steel open bookcase on left wall, pale wood shelves ----
  const shelfZ0 = -5.25, bay = 0.95, bays = 4, sx = -2.68, shelfD = 0.36;
  const shelfTop = 2.34;
  for (let i = 0; i <= bays; i++) {
    const z = shelfZ0 + i * bay;
    b.box('metal:#1d1d1f', -2.70, 0, z, 0.04, shelfTop, 0.04);
    b.box('metal:#1d1d1f', -2.52, 0, z, 0.04, shelfTop, 0.04);
    b.box('metal:#1d1d1f', -2.61, 0, z, shelfD, 0.035, 0.04); // sole cross tie
  }
  const shelfYs = [0.08, 0.62, 1.16, 1.70, 2.24];
  shelfYs.forEach(y => {
    b.box('wood:#b89b72', -2.61, y, shelfZ0 + bays * bay / 2, shelfD, 0.045, bays * bay + 0.04);
    b.box('metal:#242426', -2.79, y - 0.025, shelfZ0 + bays * bay / 2, 0.02, 0.035, bays * bay);
  });
  // books, cups and small objects on the shelves
  const bookCols = ['#d8c9b0', '#b6452f', '#44657a', '#d9a441', '#6b7f57', '#e2d8cc', '#7c4b68', '#2f3a44', '#c98a5a', '#9bb0a2'];
  for (let r = 0; r < 4; r++) {
    const baseY = shelfYs[r] + 0.045;
    for (let i = 0; i < bays; i++) {
      const zStart = shelfZ0 + i * bay + 0.08;
      const zEnd = shelfZ0 + (i + 1) * bay - 0.08;
      let z = zStart + rnd() * 0.04;
      const stop = zEnd - (i === r % bays ? 0.34 : 0.02);
      while (z < stop) {
        const th = 0.028 + rnd() * 0.032;
        const bh = 0.21 + rnd() * 0.14;
        const col = pick(bookCols);
        const lean = rnd() < 0.12 ? 0.018 : 0;
        b.box('plaster:' + col, -2.61 + (rnd() - 0.5) * 0.05, baseY, z + th / 2, 0.17, bh, th);
        if (lean) b.box('plaster:#d8c9b0', -2.61, baseY, z + th + lean, 0.16, bh * 0.86, 0.022);
        z += th + 0.005 + (rnd() < 0.15 ? 0.025 : 0);
      }
      if ((i + r) % 3 === 0) { // white cup stack or small framed card
        const cz = zEnd - 0.13;
        b.disc('plaster:#f1ebe0', -2.60, cz, baseY, 0.05, 0.05, 0.065, 10);
        b.disc('plaster:#f1ebe0', -2.60, cz + 0.13, baseY, 0.045, 0.045, 0.055, 10);
      } else if ((i + r) % 3 === 1 && r < 3) { // small white picture frame
        b.box('wood:#e4ddcd', -2.57, baseY, zEnd - 0.12, 0.025, 0.17, 0.14);
        b.box('#6f6b60', -2.552, baseY + 0.03, zEnd - 0.12, 0.012, 0.11, 0.09);
      }
    }
  }
  // white potted plant on a shelf + row of cups on top
  b.lathe('plaster:#f0ece1', -2.61, -1.48, 1.245, [[0.06, 0], [0.075, 0.08], [0.065, 0.12]], 10);
  b.rod('plaster:#5b7d4b', [-2.61, 1.36, -1.48], [-2.59, 1.55, -1.46], 0.012);
  [[-2.63, 1.43, -1.52, 0.05], [-2.57, 1.48, -1.42, 0.045], [-2.63, 1.53, -1.46, 0.04]].forEach(([x, y, z, s]) => {
    b.ball('plaster:#6d9359', x, y, z, s * 0.55, s, s * 0.55, 7);
  });
  for (let i = 0; i < 5; i++) b.disc('plaster:#efe9dd', -2.58, -2.45 + i * 0.13, 2.285, 0.045, 0.045, 0.07, 10);

  // ---- hanging brass/dark metal lantern (photo 1056097) ----
  const lx = 2.28, lz = -2.45;
  b.rod('metal:#3d3428', [lx, 3.0, lz], [lx, 2.52, lz], 0.008);
  b.lathe('metal:#4a3b26', lx, lz, 2.14, [[0.02, 0], [0.115, 0.07], [0.13, 0.22], [0.11, 0.36], [0.04, 0.40]], 6);
  b.lathe('glow:#ffb96a', lx, lz, 2.19, [[0.075, 0], [0.09, 0.07], [0.085, 0.22], [0.06, 0.27]], 6);
  b.lathe('metal:#3a2e1e', lx, lz, 2.53, [[0.03, 0], [0.085, 0.05], [0.01, 0.12]], 6);

  // ---- red ceiling spotlights near front and over gallery ----
  b.box('metal:#1a1a1c', 0.3, 2.93, -1.15, 3.6, 0.035, 0.05);
  b.box('metal:#1a1a1c', 1.5, 2.93, -4.4, 0.05, 0.035, 2.2);
  [[-0.6, -1.15], [0.65, -1.15], [1.8, -1.15], [1.5, -4.9], [1.5, -3.7], [-2.1, -1.15]].forEach(([x, z]) => {
    b.lathe('metal:#222225', x, z, 2.79, [[0.04, 0], [0.055, 0.05], [0.045, 0.13]], 8);
    b.disc('glow:#ff3a2a', x, z, 2.80, 0.035, 0.035, 0.02, 8);
  });

  // ---- tables ----
  // black round cafe table with crown-of-thorns plant (photo 1056098)
  const plantTable = (tx, tz, topR, topY, h) => {
    b.disc('#19191b', tx, tz, topY - h, 0.035, 0.035, h - 0.04, 12);
    b.disc('#19191b', tx, tz, 0.01, 0.21, 0.21, 0.03, 16);
    b.disc('metal:#1c1c1e', tx, tz, topY - 0.035, topR, topR, 0.035, 24);
    b.disc('metal:#2b2b2e', tx, tz, topY, topR - 0.015, topR - 0.015, 0.006, 24);
  };
  plantTable(-1.45, -4.35, 0.40, 0.74, 0.70);
  // dark wood square table, beveled edge (photo 1056099)
  const woodTable = (tx, tz, w, d) => {
    b.box('wood:#3a2418', tx, 0.70, tz, w, 0.045, d);
    b.box('wood:#4a2f20', tx, 0.745, tz, w - 0.10, 0.018, d - 0.10);
    b.box('wood:#2a1810', tx, 0, tz, 0.07, 0.70, 0.07);
    b.box('wood:#2a1810', tx, 0, tz, w * 0.62, 0.06, 0.06);
    b.box('wood:#2a1810', tx, 0, tz, 0.06, 0.06, d * 0.62);
  };
  woodTable(0.55, -3.2, 0.92, 0.92);
  woodTable(1.55, -1.85, 0.82, 0.95);
  woodTable(-1.35, -2.1, 0.80, 0.80);
  woodTable(2.1, -4.7, 0.72, 0.72);

  // tiny tabletop items: glass mug drink with cream, white plate, folded napkin
  const mug = (mx, my, mz, cream = true) => {
    b.disc('glass:#c8d9dc', mx, mz, my, 0.043, 0.043, 0.14, 12);
    b.disc('#7a4a28', mx, mz, my + 0.01, 0.035, 0.035, 0.075, 12);
    if (cream) b.ball('plaster:#f3ead9', mx, my + 0.11, mz, 0.045, 0.035, 0.045, 8);
    b.box('glass:#c8d9dc', mx + 0.065, my + 0.06, mz, 0.035, 0.04, 0.012);
  };
  mug(0.42, 0.765, -3.32);
  mug(1.42, 0.765, -1.9, false);
  b.disc('plaster:#f2eee4', 0.74, -3.05, 0.765, 0.11, 0.11, 0.012, 16);
  b.box('plaster:#f4f0e7', 0.68, 0.765, -3.05, 0.10, 0.008, 0.14);
  // small menu/photo easel on the far table
  b.box('wood:#d9d0bd', 2.1, 0.77, -4.7, 0.16, 0.22, 0.015);

  // crown-of-thorns plant in black plastic pot on the round table
  const px = -1.45, pz = -4.35, py = 0.746;
  b.lathe('#161618', px, pz, py, [[0.105, 0], [0.125, 0.19], [0.118, 0.215], [0.095, 0.215]], 12);
  b.disc('#3a2c1e', px, pz, py + 0.185, 0.098, 0.098, 0.02, 12);
  const stemEnds = [];
  [[-0.05, 0.72, -0.02], [0.04, 0.62, 0.03], [-0.01, 0.52, 0.05], [0.07, 0.46, -0.04]].forEach(([ox, h, oz], i) => {
    const a = [px + ox * 0.35, py + 0.19, pz + oz * 0.35];
    const c = [px + ox, py + 0.19 + h, pz + oz];
    b.rod('#5a4a33', a, c, 0.009, 0.005, 6);
    stemEnds.push(c);
    for (let j = 1; j <= 5; j++) {
      const t = j / 5.5;
      const lx2 = px + ox * (0.35 + 0.65 * t) + (j % 2 ? 0.055 : -0.055);
      const ly = py + 0.19 + h * t;
      const lz2 = pz + oz * (0.35 + 0.65 * t) + (j % 2 ? -0.03 : 0.03);
      b.box('#4d7a45', lx2, ly, lz2, 0.075, 0.012, 0.028);
      if (j === 3 || j === 5) b.ball('fabric:#d66a78', lx2 - 0.02, ly + 0.035, lz2, 0.022, 0.018, 0.022, 6);
    }
  });
  // stray pink flowers at tips
  stemEnds.forEach((c, i) => {
    if (i % 2 === 0) b.ball('fabric:#e08a91', c[0], c[1] + 0.03, c[2], 0.024, 0.02, 0.024, 6);
  });

  // ---- bentwood chairs (warm wood, curved back) ----
  const chair = (cx, cz, back) => {
    // back = 'n' (back toward -z), 's' (+z), 'e' (+x), 'w' (-x)
    const wood = 'wood:#8b5a34';
    b.box(wood, cx, 0.43, cz, 0.42, 0.045, 0.42);            // seat
    b.box('wood:#6f4526', cx, 0.41, cz, 0.38, 0.025, 0.38);
    const legOff = 0.17;
    [[-legOff, -legOff], [legOff, -legOff], [-legOff, legOff], [legOff, legOff]].forEach(([ox, oz]) => {
      b.rod(wood, [cx + ox, 0, cz + oz], [cx + ox * 0.92, 0.43, cz + oz * 0.92], 0.02, 0.016, 6);
    });
    let bx = 0, bz = 0, ax = 1, az = 0;
    if (back === 'n') bz = -0.18; else if (back === 's') bz = 0.18;
    else if (back === 'e') { bx = 0.18; ax = 0; az = 1; } else { bx = -0.18; ax = 0; az = 1; }
    const p1 = [cx + bx - ax * 0.18, 0.43, cz + bz - az * 0.18];
    const p2 = [cx + bx + ax * 0.18, 0.43, cz + bz + az * 0.18];
    const t1 = [p1[0] + (back === 'n' ? 0.04 : back === 's' ? -0.04 : 0), 0.92, p1[2] + (back === 'e' ? -0.04 : back === 'w' ? 0.04 : 0)];
    const t2 = [p2[0] + (back === 'n' ? 0.04 : back === 's' ? -0.04 : 0), 0.92, p2[2] + (back === 'e' ? -0.04 : back === 'w' ? 0.04 : 0)];
    b.rod(wood, p1, t1, 0.018, 0.015, 6);
    b.rod(wood, p2, t2, 0.018, 0.015, 6);
    // curved top rail suggested by three short horizontal segments + inner hoop
    const tm = [(t1[0] + t2[0]) / 2, 0.96, (t1[2] + t2[2]) / 2];
    b.rod(wood, t1, tm, 0.018, 0.016, 6);
    b.rod(wood, tm, t2, 0.018, 0.016, 6);
    const m1 = [p1[0] * 0.35 + t1[0] * 0.65, 0.76, p1[2] * 0.35 + t1[2] * 0.65];
    const m2 = [p2[0] * 0.35 + t2[0] * 0.65, 0.76, p2[2] * 0.35 + t2[2] * 0.65];
    b.rod(wood, m1, m2, 0.012, 0.012, 6);
    const c1 = [m1[0], 0.66, m1[2]], c2 = [m2[0], 0.66, m2[2]];
    b.rod(wood, m1, c1, 0.012, 0.012, 6); b.rod(wood, c1, c2, 0.012, 0.012, 6); b.rod(wood, c2, m2, 0.012, 0.012, 6);
  };
  chair(0.12, -3.2, 'w');
  chair(0.98, -3.2, 'e');
  chair(0.55, -3.68, 'n');
  chair(1.42, -2.45, 'n');
  chair(2.08, -1.78, 'e');
  chair(1.62, -4.7, 'n');
  chair(-1.78, -2.1, 'w');
  chair(-0.92, -2.1, 'e');
  chair(-1.0, -4.55, 'e');

  // ---- small wall details: light switches, red wall text plate near door ----
  b.box('plaster:#d8d0be', -2.83, 1.25, -2.15, 0.03, 0.11, 0.07);
  b.box('plaster:#e7dfcd', 1.9, 2.55, -7.6, 0.42, 0.08, 0.02);
  // crimson glow footlight line under banquette edge
  b.box('glow:#d64a3e', 0.86, 0.02, -0.16, 2.7, 0.02, 0.02);
}
