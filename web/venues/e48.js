// Cafe Offset (کافه آفسِت / اُفست), Enghelab St before Khark, No. 974, Tehran.
// Reconstructed from 20 Balad photos of کافه اُفست token PUlbD9LSty33SJ
// (poi_photo-3831160, 3831152, 3831159, 3831141, 3831151, 3831163, 3831162,
// 3831149, 3831147, 3831137, 3831167, 3831156, 3831150, 3831145, 3831153)
// and CafeYab guide photo cafe-offset-1006.jpg (entrance sign).
export const venue = {
  name: 'Cafe Offset',
  fa: 'کافه آفسِت',
  photos: [
    'https://balad.ir/p/PUlbD9LSty33SJ/gallery',
    'https://www.cafeyab.com/guide/cafe-offset'
  ],
  observed: 'Matched roster e48 (Offset Pastry Cafe / کافه شیرینی افست, Enghelab) to Balad کافه اُفست PUlbD9LSty33SJ at 35.70122,51.409846, 12 m from roster point, address Enghelab before Khark; CafeYab lists Enghelab No.974 between Valiasr and College, and its photo shows the white hanging sign کافه آفسِت / CAFÉ OFFSET with black lantern on white brick. Balad 3831149/3831162/3831147: long blue-painted shallow basin/channel with terracotta pots of spider plants and schefflera along both blue rims, blue water surface, grey paving, black steel post-and-grid roof with central translucent skylight panels, beige canvas side canopies, hanging terracotta ferns and string bulbs. Balad 3831167/3831145: two-storey buff-brick courtyard facade with balcony of black iron balusters and wooden handrail, wooden soffit, warm bulbs, arched white/blue tile fanlight, framed windows/doors, wooden tables and dark chairs. Balad 3831156: tall Persian tile-framed mirror on pale washed brick wall with illuminated yellow calligraphy panels کافه / تهران / ۹۷۴ / استاد فریدون / انقلاب. Balad 3831153/3831150/3831160: thick live-edge wood slab tables, wicker and black slat chairs, brass tea trays with armoud glasses and sugar bowl, blue/orange plates.',
  estimated: 'Courtyard plan, exact 9.2 x 13.4 m dimensions, roof bay count, side-wall furniture layout, back-of-house spaces and part of the street facade are inferred from overlapping angles; only the hanging sign corner of the entrance was photographed. Plant species, exact table count, prop arrangement and the right-wall mashrabiya panels are compressed or generalized from visible exemplars. Balad listing has 20 photos, 15 examined as contact sheets/full frames plus the CafeYab sign photo.',
  width: 9.2, depth: 13.4, entry: -3.35,
  eye: [1.2, -0.7, 0.12], aim: [-0.55, -9.6],
  solids: [
    [-4.5, -6.7, 0.1, 6.7], [4.5, -6.7, 0.1, 6.7], [0, -13.3, 4.6, 0.1],
    [-4.35, -0.15, 0.25, 0.11], [1.0, -0.15, 3.6, 0.11],
    [-0.8, -6.05, 1.2, 4.45],
    [-3.45, -3.2, 0.58, 0.78], [-3.45, -6.0, 0.58, 0.78], [-3.45, -8.8, 0.58, 0.78],
    [3.2, -2.9, 0.6, 0.78], [3.2, -5.7, 0.6, 0.78], [3.2, -8.5, 0.6, 0.78],
    [-2.3, -1.05, 0.3, 0.3], [1.75, -1.15, 0.3, 0.3]
  ]
};
export function draw(b, sign) {
  const greens = ['plaster:#3f6b35', 'plaster:#568544', 'plaster:#6f9a4e', 'plaster:#7fa55b', 'plaster:#4a7640'];
  const ty = 0.812; // tabletop height

  // ---------- shell: grey courtyard paving, brick perimeter, rear building ----------
  b.floor('concrete:#8a8780', 0, -6.7, 9.2, 13.4, 0);
  b.box('brick:#a9825a', -4.5, 0, -6.7, 0.2, 4.4, 13.4);     // left wall
  b.box('brick:#a9825a', 4.5, 0, -6.7, 0.2, 4.4, 13.4);      // right wall
  b.box('brick:#a9825a', 0, 0, -13.3, 9.2, 5.3, 0.2);        // rear facade
  b.box('stone:#9f9a90', 0, 0, -13.16, 9.0, 0.16, 0.08);     // rear plinth
  b.box('brick:#c6c0b3', -4.385, 0, -4.6, 0.04, 3.6, 3.3);   // washed-brick panel behind mirror (photo 15)

  // front facade at z=0: wood-slat pier left, white brick + sign/lantern right, warm brick
  b.box('wood:#5b3c24', -4.35, 0, -0.14, 0.5, 4.4, 0.22);
  for (let i = 0; i < 8; i++) b.box('wood:#8a5d38', -4.35, 0.28 + i * 0.34, -0.025, 0.46, 0.12, 0.03);
  b.box('brick:#e7e2d6', -1.45, 0, -0.14, 2.3, 3.6, 0.22);   // white-painted brick sign wall (CafeYab photo)
  b.box('brick:#a9825a', 2.15, 0, -0.14, 4.9, 4.4, 0.22);
  b.box('wood:#5b3c24', -3.35, 2.52, -0.14, 1.5, 1.88, 0.22); // lintel over entrance
  b.box('wood:#3c2719', -4.10, 0, -0.14, 0.12, 2.54, 0.26);  // doorway frame
  b.box('wood:#3c2719', -2.60, 0, -0.14, 0.12, 2.54, 0.26);
  b.box('wood:#3c2719', -3.35, 2.42, -0.14, 1.62, 0.12, 0.26);
  b.box('wood:#7a5232', -3.35, 0, -0.22, 1.44, 0.035, 0.18);  // threshold
  b.box('wood:#6a452a', -4.02, 0.02, -0.62, 0.09, 2.38, 0.92); // open door leaf
  b.box('fabric:#6b553c', -3.35, 0.006, -0.55, 1.0, 0.014, 0.55); // door mat

  // hanging white sign and black lantern (CafeYab guide photo)
  b.box('plaster:#f4f1e8', -1.75, 2.04, -0.055, 1.48, 0.66, 0.035);
  sign(-1.75, 2.35, -0.02, 1.44, 0.60, 'کافه آفسِت', 'CAFÉ OFFSET', '#f2efe6', '#211f1c', 0);
  b.rod('metal:#2b2723', [-2.36, 2.70, -0.035], [-2.36, 3.05, -0.035], 0.012, 0.012, 5);
  b.rod('metal:#2b2723', [-1.14, 2.70, -0.035], [-1.14, 3.05, -0.035], 0.012, 0.012, 5);
  b.rod('metal:#2b2723', [-2.58, 3.08, -0.035], [-0.68, 3.08, -0.035], 0.016, 0.016, 5);
  b.rod('metal:#2b2723', [-0.82, 2.96, -0.035], [-0.82, 2.96, 0.24], 0.016, 0.016, 5);
  b.rod('metal:#2b2723', [-0.82, 2.96, 0.24], [-0.82, 2.74, 0.24], 0.009, 0.009, 4);
  b.box('metal:#1e1d1c', -0.82, 2.38, 0.24, 0.22, 0.035, 0.22);
  b.box('metal:#1e1d1c', -0.82, 2.66, 0.24, 0.24, 0.035, 0.24);
  [[-.095, -.095], [.095, -.095], [-.095, .095], [.095, .095]].forEach(([ox, oz]) => {
    b.box('metal:#1e1d1c', -0.82 + ox, 2.40, 0.24 + oz, 0.022, 0.26, 0.022);
  });
  b.box('glow:#ffc873', -0.82, 2.44, 0.24, 0.15, 0.20, 0.15);

  // ---------- overhead steel grid, central skylight, canvas side canopies ----------
  [-3.0, -5.4, -7.8, -10.2].forEach(z => {
    b.box('metal:#232528', -2.12, 0, z, 0.09, 4.18, 0.09); // black posts beside channel
    b.box('metal:#232528', 0.52, 0, z, 0.09, 4.18, 0.09);
  });
  [-4.42, -2.12, -0.8, 0.52, 4.42].forEach(x => b.box('metal:#232528', x, 4.10, -6.75, 0.11, 0.13, 12.9));
  for (let i = 0; i < 9; i++) b.box('metal:#232528', 0, 4.08, -0.7 - i * 1.55, 9.0, 0.11, 0.08);
  b.box('glass:#dbe8ec', -0.8, 4.25, -6.55, 2.5, 0.03, 12.3); // translucent central skylight
  for (let i = 0; i < 11; i++) b.box('metal:#2d3033', -0.8, 4.23, -0.9 - i * 1.13, 2.5, 0.045, 0.045);
  [-1.85, -1.15, -0.45, 0.25].forEach(x => b.box('metal:#2d3033', x, 3.95, -6.7, 0.022, 0.022, 12.4));
  for (let i = 0; i < 12; i++) b.box('metal:#2d3033', -0.8, 3.94, -0.9 - i * 1.08, 2.1, 0.022, 0.022);
  // sloped beige canvas canopies on both flanks
  for (let i = 0; i < 4; i++) {
    const z0 = -0.2 - i * 3.2, z1 = z0 - 3.05;
    b.quad('fabric:#c8b18b', [-2.12, 4.06, z0], [-4.42, 3.38, z0], [-4.42, 3.38, z1], [-2.12, 4.06, z1]);
    b.quad('fabric:#c3aa82', [0.52, 4.06, z0], [4.42, 3.42, z0], [4.42, 3.42, z1], [0.52, 4.06, z1]);
  }

  // ---------- rear facade: balcony, iron railing, wooden soffit, tile fanlight ----------
  const win = (x, y0, w, h, glassKey = 'glass:#4e6066', warm = false) => {
    const zc = -13.15, fr = 'wood:#38251a';
    b.box(fr, x - w / 2 + 0.04, y0, zc, 0.08, h, 0.10);
    b.box(fr, x + w / 2 - 0.04, y0, zc, 0.08, h, 0.10);
    b.box(fr, x, y0, zc, w, 0.08, 0.10);
    b.box(fr, x, y0 + h - 0.08, zc, w, 0.08, 0.10);
    b.box(glassKey, x, y0 + 0.08, zc, w - 0.16, h - 0.16, 0.03);
    b.box(fr, x, y0 + 0.08, zc, 0.05, h - 0.16, 0.08);
    b.box(fr, x, y0 + h * 0.54, zc, w - 0.16, 0.055, 0.08);
    if (warm) b.box('glow:#ffc774', x - w * 0.18, y0 + 0.14, zc - 0.005, w * 0.32, h * 0.30, 0.02);
  };
  win(-2.9, 0.15, 1.15, 2.15, 'glass:#46565b');
  win(-0.9, 0.15, 1.55, 2.05, 'glass:#5d6d6e', true);
  win(1.45, 0.10, 1.35, 2.25, 'glass:#3d4c50');
  win(3.45, 0.70, 1.05, 1.65, 'glass:#516066');
  b.box('wood:#43291a', 0.35, 0, -12.9, 1.9, 0.95, 0.48);      // dark wood console/bar
  b.box('wood:#63412a', 0.35, 0.95, -12.9, 2.0, 0.06, 0.54);
  b.lathe('glow:#ffc36d', -1.95, -13.12, 2.05, [[0.055, 0], [0.075, 0.10], [0.05, 0.19]], 8); // sconces
  b.lathe('glow:#ffc36d', 0.45, -13.12, 2.05, [[0.055, 0], [0.075, 0.10], [0.05, 0.19]], 8);
  b.lathe('glow:#ffc36d', 2.75, -13.12, 2.05, [[0.055, 0], [0.075, 0.10], [0.05, 0.19]], 8);
  // upper-storey openings behind balcony
  win(-2.5, 2.86, 1.05, 1.85, 'glass:#46585c', true);
  win(-0.55, 2.86, 1.55, 1.55, 'glass:#405156');
  win(1.65, 2.90, 1.2, 1.45, 'glass:#4a5b60', true);
  win(3.45, 2.90, 0.9, 1.40, 'glass:#4d5e63');
  // balcony slab with plank underside, iron balusters and wooden handrail
  b.box('wood:#6b4a2f', 0, 2.62, -12.5, 8.6, 0.16, 1.4);
  for (let i = 0; i < 7; i++) b.box('wood:#8a6240', -3.6 + i * 1.2, 2.60, -12.5, 0.10, 0.025, 1.34);
  b.box('wood:#8a6240', 0, 3.68, -11.84, 8.45, 0.065, 0.10);
  b.box('metal:#222325', 0, 2.82, -11.84, 8.45, 0.045, 0.045);
  for (let i = 0; i <= 42; i++) {
    const x = -4.2 + i * 0.2;
    b.rod('metal:#232426', [x, 2.80, -11.84], [x, 3.68, -11.84], 0.013, 0.013, 4);
  }
  for (let i = 0; i < 6; i++) {
    const z = -11.84 - i * 0.25;
    [[-4.22, z], [4.22, z]].forEach(([x, zz]) => b.rod('metal:#232426', [x, 2.80, zz], [x, 3.68, zz], 0.012, 0.012, 4));
  }
  b.box('wood:#8a6240', -4.22, 3.68, -12.6, 0.09, 0.06, 1.55);
  b.box('wood:#8a6240', 4.22, 3.68, -12.6, 0.09, 0.06, 1.55);
  // arched blue/white tile fanlight and round wall medallion (photos 13/6)
  b.box('tile:#3f7f9e', 0.6, 4.18, -13.12, 1.45, 0.95, 0.07);
  b.box('plaster:#e9e7df', 0.6, 4.13, -13.09, 1.58, 0.09, 0.06);
  b.box('plaster:#e9e7df', 0.6, 5.08, -13.09, 1.58, 0.09, 0.06);
  b.box('plaster:#e9e7df', -0.17, 4.18, -13.09, 0.09, 0.95, 0.06);
  b.box('plaster:#e9e7df', 1.37, 4.18, -13.09, 0.09, 0.95, 0.06);
  for (let i = -2; i <= 2; i++) {
    const a = i * 0.30;
    b.rod('plaster:#f1efe7', [0.6, 4.36, -13.07], [0.6 + Math.sin(a) * 0.62, 4.36 + Math.cos(a) * 0.62, -13.07], 0.022, 0.018, 4);
  }
  b.ball('tile:#caa45c', 3.25, 4.35, -13.12, 0.40, 0.40, 0.05, 10);
  b.ball('glass:#8ea3a5', 3.25, 4.35, -13.08, 0.31, 0.31, 0.04, 10);
  b.box('metal:#222325', 3.95, 0.2, -12.2, 0.42, 0.28, 0.34); // stage speaker seen on rear balcony (photo 6)
  b.box('metal:#222325', -3.9, 0.2, -12.1, 0.42, 0.28, 0.34);

  // ---------- long blue basin / reflecting channel with potted plants (photos 6/7) ----------
  const blue = 'concrete:#1b7eae';
  b.box(blue, -0.8, 0, -6.05, 2.4, 0.06, 8.8);
  b.box(blue, -1.83, 0, -6.05, 0.34, 0.34, 8.8);  // left rim
  b.box(blue, 0.23, 0, -6.05, 0.34, 0.34, 8.8);   // right rim
  b.box(blue, -0.8, 0, -1.83, 2.4, 0.34, 0.34);   // near end rim
  b.box(blue, -0.8, 0, -10.27, 2.4, 0.34, 0.34);  // far end rim
  b.box('glass:#2f98bd', -0.8, 0.08, -6.05, 1.72, 0.055, 8.12); // shallow blue water
  b.box('concrete:#15688f', -0.8, 0.06, -6.05, 1.72, 0.03, 8.12);
  [-3.0, -5.8, -8.6].forEach(z => {
    b.disc('metal:#262b2c', -0.8, z, 0.13, 0.035, 0.035, 0.09, 6); // small fountain heads in water
  });

  // plant helpers
  const pot = (x, z, y, r = 1) => {
    b.lathe('plaster:#a85f41', x, z, y, [[0, 0], [0.12 * r, 0], [0.165 * r, 0.25 * r], [0.19 * r, 0.30 * r], [0.16 * r, 0.30 * r]], 6);
    b.disc('plaster:#38281c', x, z, y + 0.26 * r, 0.15 * r, 0.15 * r, 0.02, 8);
  };
  const plant = (x, z, y, kind, s = 1) => {
    if (kind % 4 === 0) { // spider plant: arching variegated blades
      for (let i = 0; i < 9; i++) {
        const a = i * 2.4 + 0.3, r = (0.34 + 0.07 * ((i * 7) % 5) / 5) * s, dx = Math.cos(a), dz = Math.sin(a);
        const k = i % 3 === 0 ? 'plaster:#cfd49b' : (i % 2 ? 'plaster:#5d8943' : 'plaster:#7da452');
        b.rod(k, [x, y, z], [x + dx * r * 0.55, y + r * 0.62, z + dz * r * 0.55], 0.014 * s, 0.010 * s, 4);
        b.rod(k, [x + dx * r * 0.55, y + r * 0.62, z + dz * r * 0.55], [x + dx * r, y + r * 0.18, z + dz * r], 0.010 * s, 0.003 * s, 4);
      }
    } else if (kind % 4 === 1) { // schefflera: umbrella leaf clusters
      for (let i = 0; i < 4; i++) {
        const a = i * 1.57 + 0.5, dx = Math.cos(a), dz = Math.sin(a), l = (0.42 + 0.12 * ((i * 3) % 4) / 4) * s;
        b.rod('wood:#5a4630', [x + dx * 0.04 * s, y, z + dz * 0.04 * s], [x + dx * l * 0.5, y + l * 0.85, z + dz * l * 0.5], 0.014 * s, 0.009 * s, 4);
        b.ball(greens[i % 5], x + dx * l * 0.62, y + l * 0.93, z + dz * l * 0.62, 0.20 * s, 0.085 * s, 0.20 * s, 4);
      }
    } else if (kind % 4 === 2) { // bushy fern
      b.ball(greens[0], x, y + 0.28 * s, z, 0.24 * s, 0.20 * s, 0.24 * s, 5);
      b.ball(greens[1], x + 0.14 * s, y + 0.24 * s, z + 0.06 * s, 0.17 * s, 0.15 * s, 0.17 * s, 5);
      for (let i = 0; i < 5; i++) {
        const a = i * 1.3 + 0.2, dx = Math.cos(a), dz = Math.sin(a);
        b.rod('plaster:#6d9b4f', [x, y + 0.25 * s, z], [x + dx * 0.34 * s, y + 0.55 * s, z + dz * 0.34 * s], 0.014 * s, 0.006 * s, 4);
      }
    } else { // upright dracaena
      b.rod('wood:#6a4a2f', [x, y, z], [x + 0.03 * s, y + 0.62 * s, z - 0.02 * s], 0.025 * s, 0.02 * s, 5);
      for (let i = 0; i < 6; i++) {
        const a = i * 1.05, k = i % 2 ? 'plaster:#4f7c3d' : 'plaster:#7da253';
        b.rod(k, [x + 0.03 * s, y + 0.55 * s, z - 0.02 * s], [x + 0.03 * s + Math.cos(a) * 0.30 * s, y + 0.95 * s, z - 0.02 * s + Math.sin(a) * 0.30 * s], 0.014 * s, 0.004 * s, 4);
      }
    }
  };
  const potPlant = (x, z, y, kind, s = 1, r = 1) => { pot(x, z, y, r); plant(x, z, y + 0.26 * r, kind, s); };
  // rows of terracotta pots on both blue rims (photos 6, 7, 15)
  for (let i = 0; i < 8; i++) {
    const z = -2.25 - i * 1.05;
    const rL = 0.80 + 0.10 * ((i * 3) % 4) / 4, sL = 0.88 + 0.12 * ((i * 5) % 4) / 4;
    const rR = 0.80 + 0.10 * ((i * 5) % 4) / 4, sR = 0.84 + 0.14 * ((i * 3) % 4) / 4;
    potPlant(-1.83, z + (i % 2 ? 0.06 : -0.06), 0.34, i, sL, rL);
    potPlant(0.23, z + (i % 2 ? -0.06 : 0.06), 0.34, i + 1, sR, rR);
  }
  // bigger floor pots framing the courtyard and entrance
  potPlant(-2.30, -1.05, 0, 0, 1.35, 1.45);
  potPlant(1.75, -1.15, 0, 1, 1.25, 1.40);
  potPlant(-4.0, -4.3, 0, 2, 1.35, 1.50);
  potPlant(-4.0, -9.6, 0, 1, 1.30, 1.45);
  potPlant(4.0, -3.8, 0, 0, 1.30, 1.45);
  potPlant(4.0, -9.75, 0, 2, 1.35, 1.50);

  // ---------- Persian tile mirror with illuminated calligraphy (photo 15) ----------
  b.box('wood:#2a2119', -4.34, 0.45, -4.6, 0.05, 2.80, 1.88);
  b.box('glass:#aabdc2', -4.305, 0.95, -4.6, 0.03, 1.85, 0.98);
  b.box('wood:#c8a24a', -4.295, 0.93, -4.6, 0.02, 0.035, 1.04);
  b.box('wood:#c8a24a', -4.295, 2.76, -4.6, 0.02, 0.035, 1.04);
  b.box('wood:#c8a24a', -4.295, 0.93, -5.10, 0.02, 1.86, 0.035);
  b.box('wood:#c8a24a', -4.295, 0.93, -4.10, 0.02, 1.86, 0.035);
  const tileCols = ['tile:#2b7fa6', 'tile:#1e4d86', 'tile:#c9a13b', 'tile:#e7e3d5', 'tile:#4f9ab5'];
  // outer arc/top tiles
  [-5.42, -3.78].forEach((z, si) => {
    for (let i = 0; i < 7; i++) {
      b.box(tileCols[(i + si) % 5], -4.31, 0.58 + i * 0.38, z, 0.055, 0.36, 0.34);
      if (i % 2 === 0) b.box(tileCols[(i + si + 2) % 5], -4.282, 0.72 + i * 0.38, z + (si ? 0.06 : -0.06), 0.012, 0.14, 0.12);
    }
  });
  for (let i = 0; i < 4; i++) {
    b.box(tileCols[(i + 1) % 5], -4.31, 0.58, -5.27 + i * 0.43, 0.055, 0.34, 0.40);
    b.box(tileCols[(i + 3) % 5], -4.282, 0.66, -5.27 + i * 0.43, 0.012, 0.14, 0.14);
  }
  for (let i = 0; i < 4; i++) {
    b.box(tileCols[(i + 2) % 5], -4.31, 2.86, -5.25 + i * 0.43, 0.055, 0.36, 0.30);
  }
  // top arched spandrel tiles flanking the کافه light box
  [-5.05, -4.15].forEach((z, i) => {
    b.box(tileCols[i ? 0 : 2], -4.31, 3.20, z, 0.055, 0.30, 0.42);
    b.box(tileCols[i ? 3 : 4], -4.282, 3.30, z, 0.012, 0.12, 0.16);
  });
  // lit calligraphy panels (signs) with glow backing boxes
  const panel = (z, yc, w, h, text) => {
    b.box('glow:#ffbf4a', -4.29, yc - h / 2 - 0.025, z, 0.03, h + 0.05, w + 0.05);
    sign(-4.26, yc, z, w, h, text, '', '#ffd875', '#33240f', Math.PI / 2);
  };
  panel(-4.6, 3.04, 0.52, 0.40, 'کافه');
  panel(-3.82, 1.95, 0.44, 0.34, 'تهران');
  panel(-5.38, 1.58, 0.42, 0.36, '۹۷۴');
  panel(-3.82, 0.86, 0.44, 0.36, 'استاد فریدون');
  panel(-5.38, 0.78, 0.42, 0.30, 'انقلاب');

  // ---------- right wall wooden lattice screens (photo 7) ----------
  const lattice = (zc, w = 1.65, h = 1.55, y0 = 1.12) => {
    const x = 4.37;
    b.box('wood:#4a2f1d', x, y0, zc - w / 2, 0.06, h, 0.075);
    b.box('wood:#4a2f1d', x, y0, zc + w / 2, 0.06, h, 0.075);
    b.box('wood:#4a2f1d', x, y0, zc, 0.06, 0.075, w);
    b.box('wood:#4a2f1d', x, y0 + h - 0.075, zc, 0.06, 0.075, w);
    for (let i = 0; i < 4; i++) {
      const t = (i + 1) / 5;
      b.rod('wood:#6a4528', [x - 0.01, y0 + 0.06, zc - w / 2 + 0.04 + t * 0.45], [x - 0.01, y0 + h - 0.06, zc - w / 2 + 0.04 + t * 0.75], 0.019, 0.019, 4);
      b.rod('wood:#6a4528', [x - 0.01, y0 + h - 0.06, zc - w / 2 + 0.04 + t * 0.75], [x - 0.01, y0 + 0.06, zc + w / 2 - 0.04 - (1 - t) * 0.45], 0.019, 0.019, 4);
      b.rod('wood:#6a4528', [x - 0.01, y0 + 0.06, zc + w / 2 - 0.04 - t * 0.45], [x - 0.01, y0 + h - 0.06, zc + w / 2 - 0.04 - t * 0.75], 0.019, 0.019, 4);
      b.rod('wood:#6a4528', [x - 0.01, y0 + h - 0.06, zc + w / 2 - 0.04 - t * 0.75], [x - 0.01, y0 + 0.06, zc - w / 2 + 0.04 + (1 - t) * 0.45], 0.019, 0.019, 4);
    }
  };
  lattice(-4.9);
  lattice(-7.5);

  // ---------- left wall living green panel and planter trough (photo 6) ----------
  b.box('wood:#4a3323', -4.31, 1.80, -8.9, 0.12, 1.70, 2.9);
  b.box('wood:#7a5232', -4.22, 1.52, -8.9, 0.30, 0.16, 2.95);
  for (let i = 0; i < 12; i++) {
    const z = -7.55 - (i % 6) * 0.53, y = 1.96 + Math.floor(i / 6) * 0.78;
    b.ball(greens[i % 5], -4.22, y, z + Math.sin(i * 2.1) * 0.08, 0.16, 0.26, 0.30, 4);
    b.ball(greens[(i + 2) % 5], -4.16, y - 0.10, z + 0.18, 0.10, 0.18, 0.20, 4);
  }
  for (let i = 0; i < 6; i++) {
    const z = -7.6 - i * 0.52;
    b.rod('plaster:#6d9b4f', [-4.18, 1.60, z], [-4.05, 1.12, z + 0.05], 0.016, 0.008, 4);
  }

  // ---------- tables, wicker/slat chairs, tea trays and plates ----------
  const table = (tx, tz, w, d, kind = 0) => {
    b.box('metal:#222426', tx, 0.67, tz, w - 0.16, 0.045, d - 0.16);
    [tz - d / 2 + 0.24, tz + d / 2 - 0.24].forEach(lz => {
      b.box('metal:#222426', tx - w / 2 + 0.20, 0.02, lz, 0.06, 0.66, 0.06);
      b.box('metal:#222426', tx + w / 2 - 0.20, 0.02, lz, 0.06, 0.66, 0.06);
      b.box('metal:#222426', tx, 0.02, lz, w - 0.34, 0.055, 0.07);
    });
    b.box('wood:#8a5a34', tx, 0.72, tz, w, 0.075, d);
    b.box('wood:#9d6a3e', tx, 0.795, tz, w - 0.10, 0.016, d - 0.10);
    if (kind % 2 === 0) b.box('wood:#5a3720', tx - w * 0.18, 0.792, tz + d * 0.12, 0.22, 0.006, 0.09);
  };
  const chair = (cx, cz, side, wicker = true) => {
    const fr = wicker ? 'wood:#3b2b1f' : 'metal:#222426', se = wicker ? 'fabric:#5b4533' : 'wood:#6d4c33';
    b.box(se, cx, 0.44, cz, 0.45, 0.055, 0.45);
    [[-.18, -.18], [.18, -.18], [-.18, .18], [.18, .18]].forEach(([ox, oz]) => b.box(fr, cx + ox, 0, cz + oz, 0.045, 0.42, 0.045));
    const ns = side === 'N' || side === 'S';
    const sx = side === 'E' ? 1 : side === 'W' ? -1 : 0, sz = side === 'S' ? 1 : side === 'N' ? -1 : 0;
    const bx = cx + sx * 0.20, bz = cz + sz * 0.20;
    if (ns) {
      b.box(fr, cx - 0.19, 0.60, bz, 0.05, 0.56, 0.05); b.box(fr, cx + 0.19, 0.60, bz, 0.05, 0.56, 0.05);
      b.box(fr, cx, 0.86, bz, 0.43, 0.06, 0.07);
      if (wicker) b.box('fabric:#4f3b2c', cx, 0.64, bz, 0.36, 0.38, 0.035);
      else for (let i = 0; i < 4; i++) b.box(fr, cx - 0.15 + i * 0.10, 0.62, bz, 0.035, 0.40, 0.035);
    } else {
      b.box(fr, bx, 0.60, cz - 0.19, 0.05, 0.56, 0.05); b.box(fr, bx, 0.60, cz + 0.19, 0.05, 0.56, 0.05);
      b.box(fr, bx, 0.86, cz, 0.07, 0.06, 0.43);
      if (wicker) b.box('fabric:#4f3b2c', bx, 0.64, cz, 0.035, 0.38, 0.36);
      else for (let i = 0; i < 4; i++) b.box(fr, bx, 0.62, cz - 0.15 + i * 0.10, 0.035, 0.40, 0.035);
    }
  };
  const tables = [
    [-3.45, -3.2, 1.10, 1.45, 0], [-3.45, -6.0, 1.10, 1.50, 1], [-3.45, -8.8, 1.15, 1.50, 0],
    [3.2, -2.9, 1.15, 1.50, 1], [3.2, -5.7, 1.15, 1.50, 0], [3.2, -8.5, 1.15, 1.50, 1]
  ];
  tables.forEach(([x, z, w, d, k], i) => {
    table(x, z, w, d, k);
    if (x < 0) {
      chair(x + 0.86, z - 0.32, 'W', i % 2 === 0);
      chair(x + 0.86, z + 0.32, 'W', i % 2 === 1);
      chair(x + 0.12, z - 1.03, 'N', true);
      chair(x - 0.15, z + 1.03, 'S', false);
    } else {
      chair(x - 0.86, z - 0.32, 'E', i % 2 === 0);
      chair(x - 0.86, z + 0.32, 'E', true);
      chair(x - 0.10, z + 1.03, 'S', false);
      chair(x + 0.12, z - 1.03, 'N', i % 2 === 0);
    }
  });
  // tabletop props: brass tea trays, armoud glasses with amber tea, orange plates, bottles
  const teaSet = (x, z) => {
    b.disc('metal:#c8a348', x, z, ty, 0.20, 0.20, 0.018, 12);
    [[-0.07, -0.03], [0.07, 0.03]].forEach(([ox, oz]) => {
      b.lathe('glass:#c6d7da', x + ox, z + oz, ty + 0.01, [[0.04, 0], [0.032, 0.08], [0.04, 0.115]], 8);
      b.disc('#9a3d18', x + ox, z + oz, ty + 0.015, 0.034, 0.034, 0.075, 8);
    });
    b.disc('metal:#b69342', x, z + 0.13, ty + 0.01, 0.055, 0.055, 0.045, 8);
    b.ball('plaster:#f4efe4', x, ty + 0.065, z + 0.13, 0.045, 0.025, 0.045, 4);
  };
  const plateSet = (x, z, tint) => {
    b.disc(tint, x, z, ty, 0.15, 0.15, 0.014, 12);
    b.lathe('plaster:#6b3d22', x, z, ty + 0.014, [[0, 0], [0.06, 0.01], [0.065, 0.075], [0.03, 0.095]], 8);
    b.ball('wood:#4a2a18', x, ty + 0.105, z, 0.03, 0.012, 0.03, 4);
  };
  const bottle = (x, z) => {
    b.lathe('glass:#c9d8dc', x, z, ty, [[0.055, 0], [0.055, 0.16], [0.03, 0.22], [0.025, 0.30]], 8);
    b.box('plaster:#f0eadf', x - 0.02, ty + 0.05, z + 0.052, 0.09, 0.11, 0.012);
  };
  teaSet(-3.68, -3.42); plateSet(-3.22, -3.05, '#d2692a');
  bottle(-3.60, -6.18); plateSet(-3.25, -5.80, '#2c3558');
  teaSet(-3.68, -8.98);
  plateSet(3.44, -3.10, '#d2692a'); bottle(3.02, -2.72);
  teaSet(3.44, -5.92); plateSet(2.94, -5.55, '#d2692a');
  plateSet(3.42, -8.70, '#2c3558'); bottle(3.0, -8.3);
  // wooden condiment caddy at a table (photo 13)
  b.box('wood:#c8a97a', 3.42, ty, -5.40, 0.14, 0.16, 0.10);
  b.box('fabric:#a53a26', 3.42, ty + 0.16, -5.40, 0.045, 0.10, 0.045);

  // ---------- hanging terracotta ferns under roof (photos 6/7) ----------
  const hangFern = (x, z, yRim) => {
    b.rod('metal:#232528', [x, 4.06, z], [x, yRim + 0.36, z], 0.012, 0.012, 4);
    b.lathe('plaster:#a85f41', x, z, yRim, [[0, 0], [0.12, 0], [0.17, 0.24], [0.19, 0.30], [0.16, 0.32]], 8);
    b.ball('plaster:#4c7a3d', x, yRim + 0.34, z, 0.32, 0.22, 0.32, 4);
    b.ball('plaster:#6b964c', x + 0.14, yRim + 0.27, z + 0.07, 0.23, 0.17, 0.23, 4);
    for (let i = 0; i < 11; i++) {
      const a = i * 2.2 + 0.15, dx = Math.cos(a), dz = Math.sin(a), len = 0.72 + 0.4 * ((i * 5) % 7) / 7;
      const k = i % 3 === 0 ? 'plaster:#7da452' : (i % 2 ? 'plaster:#4d7c3d' : 'plaster:#5f8c47');
      b.rod(k, [x + dx * 0.14, yRim + 0.20, z + dz * 0.14], [x + dx * 0.30, yRim + 0.20 - len * 0.55, z + dz * 0.30], 0.022, 0.018, 4);
      b.rod(k, [x + dx * 0.30, yRim + 0.20 - len * 0.55, z + dz * 0.30], [x + dx * 0.24, yRim + 0.20 - len, z + dz * 0.24], 0.018, 0.008, 4);
    }
  };
  hangFern(-0.55, -2.75, 2.98);
  hangFern(-1.15, -4.35, 3.05);
  hangFern(0.05, -6.15, 2.95);
  hangFern(-0.75, -8.05, 3.02);
  hangFern(-1.25, -9.65, 2.98);

  // ---------- warm string bulbs: rear balcony fascia and cross-courtyard cables ----------
  const bulb = (x, y, z) => {
    b.rod('metal:#232222', [x, y + 0.15, z], [x, y, z], 0.007, 0.007, 4);
    b.ball('glow:#ffd38a', x, y - 0.065, z, 0.04, 0.055, 0.04, 4);
  };
  b.rod('metal:#232222', [-4.1, 2.64, -11.72], [4.1, 2.64, -11.72], 0.011, 0.011, 4);
  for (let i = 0; i < 15; i++) bulb(-3.8 + i * 0.54, 2.50, -11.72);
  b.rod('metal:#232222', [-4.20, 3.58, -5.2], [4.20, 3.58, -5.2], 0.011, 0.011, 4);
  for (let i = 0; i < 9; i++) bulb(-3.7 + i * 0.92, 3.43, -5.2);
  b.rod('metal:#232222', [-4.20, 3.62, -8.9], [4.20, 3.62, -8.9], 0.011, 0.011, 4);
  for (let i = 0; i < 9; i++) bulb(-3.7 + i * 0.92, 3.47, -8.9);
  // small wall lanterns on right brick wall (photo 7)
  [[-3.7, 2.55], [-6.2, 2.55]].forEach(([z, y]) => {
    b.box('metal:#1f1f20', 4.33, y, z, 0.025, 0.16, 0.10);
    b.ball('glow:#ffc777', 4.29, y + 0.05, z, 0.05, 0.07, 0.06, 5);
  });
}
