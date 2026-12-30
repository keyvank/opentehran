export const venue = {
  name: 'Hafez Kebab',
  fa: 'کبابی حافظ',
  photos: [
    'https://balad.ir/p/6uV35xayjKK05r/gallery',
    // Viewed interior: poi_photo-1139725/-1139726/-1139722/-1139723 (dining hall, counter,
    // striped marble walls, brick corner, mirror nook); threshold/stair: poi_photo-1139727.
  ],
  observed: 'Balad listing کبابی حافظ at Enghelab, Hafez St, Helal Ahmar St (13 m from roster pin, same Persian/English name). Photos show the open-front kebab shop: dark canopy with recessed downlights and perforated black header, left stainless/glass rotisserie display on a plank-and-slat wood counter with tall wood divider, right brick stair wall with ornate black metal railing and cream scrollwork/red rosettes, terrazzo entry with burgundy/teal star mosaic insets and red threshold mat. Dining hall has cream ceiling with teal octagonal medallion and spotlights, scalloped white plaster valance, tiered rectangular crystal chandelier, brick fronted bar with dark wood top, dark wood back panelling and wall AC, white marble walls with horizontal burgundy stripes, thick wood-framed mirrors, wall clock, backlit city lightbox, brick alcove with black grille, slatted wood booth, bamboo plant, wall planters, walnut/light wood tables, black X-back chairs with brown curved wood seats/backs, table condiments, small potted plant, orange POS and Iranian flag.',
  estimated: 'Room dimensions, bay counts and unseen frontage edges are approximated from perspective in the Balad photos. The main dining hall floor is modelled as tan square tile and the entry/stair zone as grey terrazzo as seen; the left rear kitchen/service doorway glimpsed in one photo is omitted. Mirror surfaces are stylised non-reflective panels and the lightbox image is an abstract monochrome relief; exact sign lettering above the canopy is inferred from the registered business name.',
  width: 8.6, depth: 10.8, entry: 0.25,
  eye: [0.25, -2.9, 0.1], aim: [0.35, -9.4],
  solids: [
    [-4.21, -5.4, 0.09, 5.4], [4.21, -5.4, 0.09, 5.4], [0, -10.71, 4.3, 0.09],
    [-2.675, -1.05, 1.43, 1.02], [3.44, -2.35, 0.68, 1.85], [3.44, -4.2, 0.68, 0.45],
    [1.55, -3.1, 0.53, 0.63], [-3.1, -3.55, 0.53, 0.42], [-3.05, -5.15, 0.53, 0.42],
    [3.15, -6.0, 0.53, 0.42], [3.05, -8.15, 0.53, 0.42], [-2.95, -8.0, 0.53, 0.42],
    [-3.85, -7.7, 0.3, 1.0], [0.35, -9.55, 1.55, 0.35], [0.35, -10.35, 1.7, 0.25],
  ],
};

export function draw(b, sign) {
  const WH = 3.45, HX = 4.12, ZB = -10.62;
  const MAR = '#e7e1d7', BUR = '#6e1b22', BRICK = 'brick:#8d3d2a', WOOD = 'wood:#5a321d';
  const BLACK = 'metal:#1b1b1c', GOLD = 'metal:#b98a45', GLASS = 'glass:#c9dedf';
  const flat = (key, cx, cz, s, rot, y) => {
    const c = Math.cos(rot), n = Math.sin(rot), h = s / 2;
    const p = [[-h, -h], [h, -h], [h, h], [-h, h]].map(([x, z]) =>
      [cx + x * c - z * n, y, cz + x * n + z * c]);
    b.quad(key, p[0], p[1], p[2], p[3]);
  };
  const mosaic = (cx, cz, s) => {
    flat('stone:#7b1e24', cx, cz, s, 0, 0.006);
    flat('stone:#d9cdb4', cx, cz, s * 0.86, 0, 0.010);
    flat('stone:#8e2b30', cx, cz, s * 0.58, Math.PI / 4, 0.013);
    flat('stone:#3b6b68', cx, cz, s * 0.42, 0, 0.016);
    flat('stone:#23201e', cx, cz, s * 0.3, Math.PI / 4, 0.019);
    b.disc('stone:#c9a58d', cx, cz, 0.020, s * 0.07, s * 0.07, 0.006, 8);
  };

  // Floor slab, entrance terrazzo, tan dining-room tile, pavement and star insets.
  b.box('concrete:#6d6a62', 0, -0.1, -5.4, 8.6, 0.1, 10.8);
  b.floor('stone:#8e8c84', 0, -1.55, 8.6, 3.1, 0.001);
  b.floor('tile:#c7a36d', 0, -6.86, 8.6, 7.52, 0.001);
  b.floor('stone:#55524e', 0, 0.45, 8.6, 0.9, 0.001);
  b.box('metal:#9d9a90', 0.1, 0, -0.03, 3.3, 0.025, 0.16);
  b.floor('fabric:#7c1f24', 0.15, -0.55, 2.5, 0.85, 0.006);
  [[1.35, -1.2], [0.05, -2.0], [-1.35, -1.1], [2.15, -2.3], [-2.1, -4.45], [1.85, -4.65]]
    .forEach(([x, z]) => mosaic(x, z, z < -4 ? 0.9 : 0.98));

  // Shell: side walls, rear wall, front header, ceiling slab and cornice.
  b.box('plaster:#8b857c', -4.21, 0, -5.4, 0.18, WH, 10.8);
  b.box('plaster:#8b857c', 4.21, 0, -5.4, 0.18, WH, 10.8);
  b.box('plaster:#d4cbbd', 0, 0, -10.71, 8.6, WH, 0.18);
  b.box('plaster:#ebe7dd', 0, 3.45, -5.4, 8.6, 0.12, 10.8);
  b.box('metal:#222426', 0, 2.68, -0.07, 8.6, 0.77, 0.18);
  b.box('plaster:#e4dfd3', 0, 3.12, -5.4, 0.14, 0.33, 10.5);
  b.box('plaster:#e4dfd3', 4.02, 3.12, -5.4, 0.14, 0.33, 10.5);
  b.box('plaster:#e4dfd3', 0, 3.12, -10.45, 8.2, 0.33, 0.14);
  b.box('plaster:#e4dfd3', 0, 3.12, -0.35, 8.2, 0.33, 0.14);

  // White marble wall panelling with horizontal burgundy bands.
  for (let y = 0.3; y < 3.1; y += 0.38) {
    b.box(BUR, -4.11, y, -5.4, 0.03, 0.05, 10.5);
    b.box(BUR, 4.11, y, -8.15, 0.03, 0.05, 4.85);
    b.box(BUR, 0.0, y, ZB + 0.02, 8.1, 0.05, 0.03);
  }
  for (let z = -0.6; z > -10.4; z -= 1.05) {
    b.box('plaster:#d8d0c4', -4.105, 0.06, z, 0.02, 3.02, 0.018);
  }
  // Brick cladding: right stair wall, left booth alcove and rear bar back.
  b.box(BRICK, 4.095, 0, -2.65, 0.05, WH, 4.9);
  b.box(BRICK, -4.095, 0, -7.9, 0.05, WH, 2.65);
  b.box(BRICK, 0.25, 0, ZB + 0.025, 3.7, WH, 0.04);
  b.box('wood:#4d2a18', 0.25, 1.0, ZB + 0.06, 3.45, 1.55, 0.05);
  b.box(GOLD, 0.25, 1.0, ZB + 0.085, 3.5, 0.04, 0.02);
  b.box(GOLD, 0.25, 2.54, ZB + 0.085, 3.5, 0.04, 0.02);

  // Front canopy, downlights, perforated black header and signs.
  b.box('metal:#242629', 0.1, 2.76, 0.4, 4.6, 0.12, 0.9);
  [-1.55, -0.35, 0.85].forEach(x => {
    b.disc('glow:#fff2d2', x, 0.42, 2.745, 0.11, 0.11, 0.02, 12);
    b.disc('metal:#8f8d84', x, 0.42, 2.73, 0.135, 0.135, 0.018, 12);
    b.rod('metal:#1a1b1d', [x, 2.83, 0.42], [x, 2.9, 0.42], 0.008, 0.008, 5);
  });
  b.box('metal:#202225', -0.45, 2.24, -0.18, 2.5, 0.44, 0.08);
  for (let i = 0; i < 4; i++) b.box('metal:#34373b', -0.45, 2.30 + i * 0.09, -0.135, 2.34, 0.018, 0.015);
  b.box(BLACK, 2.62, 0, -0.05, 0.1, 2.68, 0.12);
  b.box(BLACK, -4.14, 0, -0.05, 0.12, 2.68, 0.12);
  sign(-1.95, 3.04, 0.09, 1.9, 0.36, 'کبابی', '', 'transparent', '#2f6cff', 0);
  sign(0.25, 3.04, 0.09, 1.5, 0.36, 'حافظ', '', 'transparent', '#f6a11c', 0);

  // Kebab rotisserie display counter (left front) with tall wood divider.
  b.box('wood:#804c2c', -2.675, 0, -1.05, 2.85, 0.84, 2.0);
  b.box('metal:#2a201a', -2.675, 0, 0.0, 2.85, 0.13, 0.06);
  b.box('wood:#94603a', -2.675, 0.13, -0.02, 2.7, 0.42, 0.05);
  b.box('wood:#5b331d', -2.675, 0.55, -0.02, 2.7, 0.29, 0.05);
  for (let x = -4.0; x < -1.35; x += 0.16) b.box('metal:#3a2836', x, 0.56, 0.012, 0.025, 0.26, 0.015);
  [-4.06, -1.29].forEach(x => b.box('wood:#3b2418', x, 0, 0.0, 0.1, 0.85, 0.1));
  b.box('metal:#b7b6ad', -2.675, 0.84, -1.03, 2.95, 0.055, 2.12);
  b.box('wood:#59321c', -1.24, 0.05, -1.08, 0.08, 1.95, 1.95);
  b.rod('glow:#ffe6e6', [-1.19, 0.16, -0.12], [-1.19, 2.0, -0.12], 0.018, 0.018, 6);
  b.rod('metal:#b04a5a', [-1.17, 0.16, -0.09], [-1.17, 2.0, -0.09], 0.007, 0.007, 5);
  // Glass display case and frame.
  const gx0 = -3.98, gx1 = -1.58, gz0 = -0.22, gz1 = -1.02, gy0 = 0.9, gy1 = 1.64;
  b.box(GLASS, (gx0 + gx1) / 2, gy0, gz0, gx1 - gx0, gy1 - gy0, 0.025);
  b.box(GLASS, gx0, gy0, (gz0 + gz1) / 2, 0.025, gy1 - gy0, Math.abs(gz1 - gz0));
  b.box(GLASS, gx1, gy0, (gz0 + gz1) / 2, 0.025, gy1 - gy0, Math.abs(gz1 - gz0));
  b.box(GLASS, (gx0 + gx1) / 2, gy1, (gz0 + gz1) / 2, gx1 - gx0, 0.025, Math.abs(gz1 - gz0));
  [[gx0, gz0], [gx1, gz0], [gx0, gz1], [gx1, gz1]].forEach(([x, z]) =>
    b.rod('metal:#c2beb0', [x, gy0, z], [x, gy1, z], 0.018, 0.018, 5));
  b.box('glow:#ffb27a', -2.78, 1.56, -0.62, 2.1, 0.025, 0.06);
  // Two lit steel trays of kebab, peppers, tomatoes, cans.
  [[1.02, 'glow:#ff5c37'], [1.29, 'glow:#ff7d3e']].forEach(([y, k], row) => {
    b.box('metal:#a8a69c', -2.85, y, -0.6, 2.0, 0.05, 0.55);
    b.box(k, -2.85, y + 0.045, -0.59, 1.86, 0.025, 0.45);
    for (let i = 0; i < 7; i++) {
      const x = -3.65 + i * 0.26;
      b.ball('wood:#7d3b20', x, y + 0.085, -0.68 + (i % 3) * 0.07, 0.085, 0.045, 0.05, 6);
      b.ball('wood:#9a4b25', x + 0.1, y + 0.082, -0.48, 0.07, 0.04, 0.045, 6);
    }
    if (row === 0) for (let i = 0; i < 7; i++)
      b.ball('plaster:#2e6b2c', -3.86 + i * 0.07, y + 0.11, -0.3 + (i % 2) * 0.04, 0.035, 0.07, 0.03, 6);
    else for (let i = 0; i < 5; i++)
      b.ball('plaster:#c83322', -3.75 + i * 0.16, y + 0.095, -0.42 + (i % 2) * 0.08, 0.055, 0.05, 0.055, 6);
  });
  // Drink cans stacked at the left of the case.
  [[-3.72, 1.67, 'metal:#1c4ea8'], [-3.55, 1.67, 'metal:#2d8b3c'], [-3.72, 1.52, 'metal:#c9c9c2'], [-3.38, 1.52, 'metal:#e2691c']]
    .forEach(([x, y, k]) => {
      b.rod(k, [x, y, -0.35], [x, y + 0.13, -0.35], 0.042, 0.042, 10);
      b.rod('metal:#d8d8d0', [x, y + 0.13, -0.35], [x, y + 0.14, -0.35], 0.043, 0.043, 10);
    });

  // Right staircase with brick wall, gold picture and ornate black/cream railing.
  for (let i = 0; i < 11; i++) {
    const top = (i + 1) * 0.17, zf = -0.7 - i * 0.28;
    b.box('wood:#6b3c22', 3.44, 0, zf - 0.14, 1.35, top, 0.28);
    b.box('wood:#8a512c', 3.44, top - 0.025, zf - 0.13, 1.35, 0.035, 0.05);
  }
  b.box('wood:#6b3c22', 3.44, 0, -4.19, 1.35, 1.87, 0.82);
  b.box('wood:#8a512c', 3.44, 1.845, -4.19, 1.35, 0.04, 0.82);
  b.box('metal:#2a2522', 3.44, 1.87, -4.6, 1.35, 1.5, 0.08);
  b.rod(BLACK, [2.75, 0.96, -0.72], [2.75, 2.83, -3.78], 0.028, 0.028, 7);
  b.rod(BLACK, [2.75, 2.83, -3.78], [2.75, 2.83, -4.62], 0.028, 0.028, 7);
  for (let i = 0; i < 11; i++) {
    const z = -0.72 - i * 0.28, sy = (i + 1) * 0.17, t = (z + 0.72) / -3.06;
    const hy = 0.96 + 1.87 * t;
    b.rod(BLACK, [2.75, sy, z], [2.75, hy, z], 0.014, 0.014, 5);
    if (i % 2 === 0) {
      const zm = z - 0.14, ym = (sy + hy) / 2 + 0.05;
      b.rod('plaster:#efe6d0', [2.75, ym - 0.24, zm + 0.1], [2.75, ym + 0.24, zm - 0.1], 0.012, 0.012, 5);
      b.rod('plaster:#efe6d0', [2.75, ym - 0.24, zm - 0.1], [2.75, ym + 0.24, zm + 0.1], 0.012, 0.012, 5);
      b.rod('plaster:#efe6d0', [2.75, ym + 0.24, zm - 0.06], [2.75, ym + 0.36, zm + 0.06], 0.01, 0.01, 5);
      b.ball('plaster:#b3262b', 2.75, ym, zm, 0.04, 0.04, 0.02, 6);
      b.ball('plaster:#efe6d0', 2.75, ym + 0.36, zm + 0.06, 0.025, 0.025, 0.015, 6);
    }
  }
  for (let i = 1; i < 4; i++) {
    const z = -3.78 - i * 0.21;
    b.rod(BLACK, [2.75, 1.87, z], [2.75, 2.83, z], 0.014, 0.014, 5);
    b.rod('plaster:#efe6d0', [2.75, 2.1, z - 0.08], [2.75, 2.55, z + 0.08], 0.012, 0.012, 5);
    b.rod('plaster:#efe6d0', [2.75, 2.1, z + 0.08], [2.75, 2.55, z - 0.08], 0.012, 0.012, 5);
    b.ball('plaster:#b3262b', 2.75, 2.32, z, 0.04, 0.04, 0.02, 6);
  }
  b.box('wood:#5a311c', 3.45, 1.95, -4.75, 0.72, 0.88, 0.05);
  b.box(GOLD, 3.45, 1.99, -4.72, 0.6, 0.8, 0.025);
  b.box('plaster:#4f3d25', 3.45, 2.06, -4.7, 0.44, 0.66, 0.02);
  b.box('plaster:#b49a5b', 3.45, 2.2, -4.685, 0.24, 0.3, 0.015);

  // Left wall: backlit city lightbox, round wood clock, small frames, brick alcove and booth.
  b.box('wood:#6a3b20', -4.075, 1.12, -3.65, 0.09, 1.16, 1.06);
  b.box('glow:#e8e2d0', -4.01, 1.18, -3.65, 0.025, 1.04, 0.93);
  [[-3.95, 1.3, 0.16, 0.24], [-3.78, 1.34, 0.12, 0.33], [-3.62, 1.25, 0.18, 0.3],
   [-3.44, 1.38, 0.14, 0.26], [-3.34, 1.22, 0.18, 0.18]].forEach(([z, y, w, h]) =>
    b.box('plaster:#5e625e', -3.99, y, z, 0.015, h, w));
  b.box('plaster:#8a8b81', -3.985, 1.2, -3.65, 0.012, 0.11, 0.86);
  for (let i = 0; i < 4; i++)
    b.ball('plaster:#3f3b36', -3.975, 1.25 + (i % 2) * 0.05, -3.85 + i * 0.12, 0.022, 0.045, 0.022, 5);
  // Round wall clock (axis along X).
  b.rod('wood:#6a3a1f', [-4.1, 1.98, -4.95], [-4.04, 1.98, -4.95], 0.35, 0.35, 18);
  b.rod('metal:#b58a4d', [-4.045, 1.98, -4.95], [-4.025, 1.98, -4.95], 0.32, 0.32, 18);
  b.rod('plaster:#e8e3cf', [-4.03, 1.98, -4.95], [-4.01, 1.98, -4.95], 0.28, 0.28, 18);
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    b.box('metal:#2c2824', -4.0, 1.98 + Math.cos(a) * 0.225 - 0.014, -4.95 + Math.sin(a) * 0.225,
      0.012, 0.028, 0.022);
  }
  b.rod('metal:#221f1c', [-3.99, 1.98, -4.95], [-3.99, 2.16, -4.88], 0.012, 0.006, 5);
  b.rod('metal:#221f1c', [-3.99, 1.98, -4.95], [-3.99, 1.98, -4.77], 0.012, 0.006, 5);
  b.ball('metal:#b88b40', -3.985, 1.98, -4.95, 0.015, 0.015, 0.015, 6);
  // Small framed pictures.
  [[-2.85, 2.2, 0.5, 0.64, '#8f6c45'], [-5.85, 2.35, 0.38, 0.5, '#6b7c6b']].forEach(([z, y, w, h, k]) => {
    b.box('wood:#4f2c18', -4.075, y, z, 0.06, h + 0.09, w + 0.09);
    b.box(k, -4.04, y + 0.045, z, 0.02, h, w);
  });
  // Black fluted pilaster and brick alcove with grille and slatted wood booth.
  b.box(BLACK, -4.03, 0, -6.55, 0.2, WH, 0.2);
  for (let i = 0; i < 3; i++) b.box('metal:#343434', -4.03, 0.1, -6.6 + i * 0.05, 0.205, 3.2, 0.02);
  b.box('metal:#1d1d1e', -4.055, 1.98, -7.35, 0.05, 0.75, 0.7);
  b.rod('metal:#151516', [-4.035, 1.98, -7.35], [-3.99, 1.98, -7.35], 0.19, 0.19, 14);
  b.rod('wood:#5a3620', [-4.0, 1.98, -7.35], [-3.98, 1.98, -7.35], 0.035, 0.035, 8);
  for (let i = 0; i < 5; i++) b.box('wood:#3e281b', -4.02, 1.65, -7.63 + i * 0.14, 0.025, 0.66, 0.025);
  b.box('wood:#5a311c', -3.86, 0, -7.7, 0.52, 0.44, 1.9);
  b.box('wood:#3d2417', -3.84, 0.44, -7.7, 0.56, 0.07, 1.94);
  b.box('fabric:#3b2419', -3.82, 0.51, -7.7, 0.5, 0.08, 1.86);
  b.box('wood:#5f3620', -4.0, 0.59, -7.7, 0.12, 0.55, 1.9);
  for (let i = 0; i < 4; i++) b.box('wood:#2d1d14', -3.935, 0.66 + i * 0.11, -7.7, 0.02, 0.025, 1.82);
  for (let i = 0; i < 5; i++) b.box('wood:#3a2214', -3.6, 0.09 + i * 0.07, -7.7, 0.02, 0.028, 1.78);

  // Back bar: brick front, dark wood top, stainless back counter, AC unit.
  b.box(BRICK, 0.35, 0, -9.55, 3.1, 0.88, 0.55);
  b.box('wood:#4a2a18', 0.35, 0.88, -9.56, 3.24, 0.075, 0.7);
  b.box('metal:#9c9b92', 0.35, 0.955, -9.56, 3.14, 0.03, 0.62);
  b.box('wood:#5a331d', 0.25, 0, -10.25, 3.5, 0.88, 0.62);
  b.box('metal:#aeada3', 0.25, 0.88, -10.25, 3.56, 0.05, 0.68);
  b.box('wood:#3e2416', -0.55, 1.06, -9.5, 0.28, 0.36, 0.05);
  b.box('plaster:#4f8a56', -0.55, 1.09, -9.47, 0.2, 0.3, 0.02);
  b.box('plaster:#d9d0b8', 1.42, 2.25, ZB + 0.16, 0.9, 0.44, 0.28);
  for (let i = 0; i < 4; i++) b.box('metal:#4b4539', 1.42, 2.31 + i * 0.07, ZB + 0.305, 0.72, 0.025, 0.025);
  b.box('plaster:#3d3a34', 0.25, 2.05, ZB + 0.1, 0.68, 0.5, 0.08);

  // Ceiling medallion, downlights and scalloped white valance.
  b.disc('wood:#8c5f37', 0.35, -6.6, 3.405, 1.04, 1.04, 0.045, 8);
  b.disc('plaster:#78a6a4', 0.35, -6.6, 3.365, 0.95, 0.95, 0.07, 8);
  b.disc('wood:#5e3a22', 0.35, -6.6, 3.30, 0.4, 0.4, 0.14, 16);
  b.disc('metal:#b58a50', 0.35, -6.6, 3.27, 0.44, 0.44, 0.035, 16);
  b.disc('wood:#4b2d1a', 0.35, -6.6, 3.25, 0.33, 0.33, 0.03, 16);
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4 + Math.PI / 8, x = 0.35 + Math.cos(a) * 0.67, z = -6.6 + Math.sin(a) * 0.67;
    b.disc('glow:#fff0c4', x, z, 3.355, 0.075, 0.075, 0.018, 10);
    b.disc('metal:#b9b7ac', x, z, 3.35, 0.095, 0.095, 0.012, 10);
  }
  [-2.4, -4.5, -6.6, -8.7, -10.1].forEach(z => {
    [-3.55, 3.7].forEach(x => b.disc('glow:#fff0cc', x, z, 3.43, 0.065, 0.065, 0.018, 10));
  });
  b.box('plaster:#ebe6d8', 0.35, 2.97, -8.95, 2.75, 0.2, 0.09);
  b.box('wood:#b28b5d', 0.35, 3.14, -8.95, 2.82, 0.05, 0.11);
  for (let i = 0; i < 5; i++) {
    const xc = -0.62 + i * 0.485;
    b.quad('plaster:#ece7d9', [xc - 0.235, 2.97, -8.95], [xc + 0.235, 2.97, -8.95],
      [xc, 2.55, -8.95], [xc, 2.55, -8.95]);
  }

  // Tiered crystal chandelier.
  const cx = 0.35, cz = -8.3;
  b.rod(GOLD, [cx, 3.45, cz], [cx, 3.12, cz], 0.025, 0.025, 6);
  b.disc(GOLD, cx, cz, 3.09, 0.2, 0.2, 0.06, 12);
  b.box('glow:#ffe2a0', cx, 2.12, cz, 0.22, 0.72, 0.16);
  const tiers = [[0.5, 0.42, 2.96, 3.1], [0.42, 0.36, 2.5, 2.96], [0.32, 0.28, 2.02, 2.5]];
  tiers.forEach(([wx, dz, y0, y1]) => {
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([sx, sz]) => {
      const x = cx + sx * wx / 2, z = cz + sz * dz / 2;
      b.rod(GOLD, [x, y0, z], [x, y1, z], 0.02, 0.02, 6);
      b.ball(GOLD, x, y1, z, 0.045, 0.035, 0.045, 7);
    });
    for (let i = 0; i < 4; i++) {
      const t = (i + 0.5) / 4 * 2 - 1;
      [[cx + wx / 2 * t, cz + dz / 2], [cx + wx / 2 * t, cz - dz / 2]].forEach(([x, z]) => {
        b.rod('glass:#fff2cf', [x, y0 - 0.05, z], [x, y0 - 0.34, z], 0.013, 0.013, 4);
        b.ball('glass:#fff4d6', x, y0 - 0.37, z, 0.035, 0.045, 0.035, 4);
        b.ball('glow:#ffe9b4', x, y0 - 0.2, z, 0.02, 0.025, 0.02, 4);
      });
    }
  });
  for (let i = 0; i < 5; i++) {
    const a = i * Math.PI * 2 / 5;
    b.rod('glass:#fff0c8', [cx + Math.cos(a) * 0.25, 2.86, cz + Math.sin(a) * 0.2],
      [cx + Math.cos(a) * 0.25, 2.35, cz + Math.sin(a) * 0.2], 0.012, 0.012, 4);
    b.ball('glass:#fff4d8', cx + Math.cos(a) * 0.25, 2.32, cz + Math.sin(a) * 0.2, 0.03, 0.04, 0.03, 4);
  }

  // Right-wall mirrors with chunky wood frames and hanging planters.
  [[-6.55, 1.85], [-8.75, 1.6]].forEach(([z, len]) => {
    b.box(GLASS, 4.065, 1.12, z, 0.05, 1.32, len);
    b.box('wood:#7c4c28', 4.04, 2.43, z, 0.11, 0.11, len + 0.18);
    b.box('wood:#7c4c28', 4.04, 1.02, z, 0.11, 0.11, len + 0.18);
    b.box('wood:#7c4c28', 4.04, 1.12, z - len / 2 - 0.045, 0.11, 1.42, 0.11);
    b.box('wood:#7c4c28', 4.04, 1.12, z + len / 2 + 0.045, 0.11, 1.42, 0.11);
  });
  b.box('wood:#8a5a30', 4.03, 2.72, -6.55, 0.09, 0.24, 1.42);
  [-6.9, -8.4].forEach((z, idx) => {
    const x = 3.72;
    b.rod(BLACK, [x, 2.68, z], [x, 2.28, z], 0.008, 0.008, 4);
    b.rod(BLACK, [x - 0.1, 2.68, z], [x, 2.3, z - 0.04], 0.008, 0.008, 4);
    b.lathe(BLACK, x, z, 2.06, [[0, 0], [0.1, 0.02], [0.17, 0.2], [0.15, 0.22], [0.09, 0.06], [0, 0.05]], 10);
    for (let i = 0; i < 5; i++) {
      const a = i * 1.25 + idx;
      b.ball('plaster:#3f7b3b', x + Math.cos(a) * 0.13, 2.08 + (i % 3) * 0.09, z + Math.sin(a) * 0.1,
        0.09, 0.035, 0.06, 5);
      b.rod('plaster:#3f7b3b', [x + Math.cos(a) * 0.1, 2.26, z + Math.sin(a) * 0.08],
        [x + Math.cos(a) * 0.15, 2.08, z + Math.sin(a) * 0.11], 0.008, 0.008, 4);
    }
  });

  // Helper furniture: black metal X-back chairs with curved brown wood seats/backs.
  const chair = (x, z, ang) => {
    const fx = Math.sin(ang), fz = Math.cos(ang), sX = Math.abs(fx) > 0.5;
    const bx = x - fx * 0.19, bz = z - fz * 0.19;
    b.box('wood:#6f4024', x, 0.43, z, 0.45, 0.055, 0.45);
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([sx, sz]) => {
      b.rod(BLACK, [x + sx * 0.185, 0.02, z + sz * 0.185], [x + sx * 0.19, 0.43, z + sz * 0.19], 0.022, 0.019, 5);
    });
    if (sX) {
      b.box(BLACK, bx, 0.45, z, 0.055, 0.5, 0.45);
      b.box('wood:#714125', bx, 0.86, z, 0.075, 0.14, 0.48);
      b.rod(BLACK, [bx, 0.48, z - 0.18], [bx, 0.88, z + 0.18], 0.018, 0.018, 4);
      b.rod(BLACK, [bx, 0.48, z + 0.18], [bx, 0.88, z - 0.18], 0.018, 0.018, 4);
    } else {
      b.box(BLACK, x, 0.45, bz, 0.45, 0.5, 0.055);
      b.box('wood:#714125', x, 0.86, bz, 0.48, 0.14, 0.075);
      b.rod(BLACK, [x - 0.18, 0.48, bz], [x + 0.18, 0.88, bz], 0.018, 0.018, 4);
      b.rod(BLACK, [x + 0.18, 0.48, bz], [x - 0.18, 0.88, bz], 0.018, 0.018, 4);
    }
  };
  const tableSet = (x, z, w, d, top, seeds) => {
    b.box(top, x, 0.74, z, w, 0.055, d);
    b.box(BLACK, x, 0.67, z, w - 0.08, 0.07, d - 0.08);
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([sx, sz]) =>
      b.box(BLACK, x + sx * (w / 2 - 0.07), 0, z + sz * (d / 2 - 0.07), 0.05, 0.67, 0.05));
    // napkin/tissue cylinder, condiment bottles and saucer.
    b.rod('metal:#c8c5bb', [x - 0.25, 0.795, z + 0.1], [x - 0.25, 0.94, z + 0.1], 0.042, 0.042, 8);
    b.rod('fabric:#f4efe4', [x - 0.25, 0.94, z + 0.1], [x - 0.25, 1.0, z + 0.1], 0.018, 0.01, 6);
    [[0.06, '#b52e24'], [0.12, '#d39c29'], [0.18, '#3f2a1d']].forEach(([dx, k], i) =>
      b.rod(k, [x + 0.05 + dx, 0.795, z - 0.12 + i * 0.03], [x + 0.05 + dx, 0.89, z - 0.12 + i * 0.03], 0.02, 0.016, 6));
    b.rod('metal:#c9c7be', [x + 0.26, 0.795, z - 0.14], [x + 0.26, 0.81, z - 0.14], 0.085, 0.085, 8);
  };
  // Dark walnut entrance-side table with plant, orange POS and small Iranian flag.
  tableSet(1.55, -3.1, 1.05, 1.15, 'wood:#6e3f23', 0);
  chair(1.55, -2.32, 0); chair(2.3, -3.1, Math.PI / 2);
  b.lathe('wood:#8a5029', 1.86, -2.78, 0.795, [[0, 0], [0.06, 0], [0.075, 0.09], [0.06, 0.1], [0, 0.1]], 9);
  b.rod('wood:#5a3a20', [1.86, 0.89, -2.78], [1.86, 1.04, -2.78], 0.018, 0.012, 5);
  for (let i = 0; i < 5; i++) {
    const a = i * 1.3;
    b.ball('plaster:#3d7a3c', 1.86 + Math.cos(a) * 0.07, 1.0 + (i % 2) * 0.06, -2.78 + Math.sin(a) * 0.06,
      0.065, 0.03, 0.05, 6);
  }
  b.ball('plaster:#e2b329', 1.88, 1.08, -2.76, 0.035, 0.03, 0.035, 6);
  b.box('plaster:#e27124', 1.13, 0.795, -2.93, 0.16, 0.07, 0.24);
  b.box('metal:#262321', 1.13, 0.80, -2.8, 0.12, 0.05, 0.06);
  b.rod('metal:#8d7a55', [1.15, 0.9, -2.72], [1.22, 1.19, -2.75], 0.009, 0.009, 5);
  b.box('plaster:#2c8a48', 1.19, 1.08, -2.735, 0.11, 0.03, 0.014);
  b.box('plaster:#eee9dd', 1.18, 1.11, -2.73, 0.11, 0.03, 0.014);
  b.box('plaster:#c9272c', 1.17, 1.14, -2.725, 0.11, 0.03, 0.014);
  // Main-hall light wood tables with chairs.
  tableSet(-3.05, -3.55, 1.0, 0.78, 'wood:#c39a68', 1);
  chair(-3.05, -2.82, 0); chair(-3.6, -3.55, -Math.PI / 2); chair(-2.5, -3.55, Math.PI / 2);
  tableSet(-3.0, -5.15, 1.0, 0.78, 'wood:#bfa074', 2);
  chair(-3.0, -4.42, 0); chair(-3.0, -5.88, Math.PI); chair(-2.45, -5.15, Math.PI / 2);
  tableSet(3.1, -6.0, 1.0, 0.78, 'wood:#c49b68', 3);
  chair(3.1, -5.27, 0); chair(3.1, -6.73, Math.PI); chair(2.55, -6.0, -Math.PI / 2);
  tableSet(3.0, -8.15, 1.0, 0.78, 'wood:#c39a68', 4);
  chair(3.0, -7.42, 0); chair(2.45, -8.15, -Math.PI / 2);
  tableSet(-2.95, -8.0, 1.0, 0.78, 'wood:#c29a6b', 5);
  chair(-2.95, -7.28, 0); chair(-2.95, -8.72, Math.PI);

  // Tall potted bamboo palms: brick alcove corner and beside the staircase.
  const bamboo = (x, z, h) => {
    b.lathe(BLACK, x, z, 0, [[0, 0], [0.17, 0], [0.23, 0.34], [0.21, 0.36], [0.16, 0.34], [0, 0.3]], 12);
    b.rod('plaster:#2f3b22', [x, 0.3, z], [x, 0.32, z], 0.16, 0.16, 10);
    for (let i = 0; i < 6; i++) {
      const a = i * 1.07, r = 0.05 + (i % 3) * 0.05, hh = h * (0.72 + (i % 3) * 0.13);
      const tx = x + Math.cos(a) * r, tz = z + Math.sin(a) * r;
      b.rod('plaster:#3f6d33', [x + Math.cos(a) * 0.04, 0.3, z + Math.sin(a) * 0.04], [tx, hh, tz], 0.018, 0.012, 5);
      for (let j = 0; j < 3; j++) {
        const yy = h * (0.48 + j * 0.18), aa = a + j * 1.2;
        b.ball('plaster:#4e8a3f', tx + Math.cos(aa) * 0.16, yy, tz + Math.sin(aa) * 0.16, 0.19, 0.045, 0.075, 5);
        if (j === 0) b.ball('plaster:#3f7a36', tx - Math.cos(aa) * 0.12, yy + 0.06, tz - Math.sin(aa) * 0.12, 0.14, 0.04, 0.09, 5);
      }
    }
  };
  bamboo(-3.68, -8.95, 1.75);
  bamboo(2.42, -4.75, 1.45);

  // Entry-side fittings from the stair photo: fan, wooden cabinet, bin, silver can.
  b.box('wood:#6b3f22', 2.72, 0, -4.5, 0.78, 0.82, 0.62);
  b.box('metal:#262628', 2.72, 0.82, -4.5, 0.86, 0.06, 0.7);
  b.box('metal:#7b7d7c', 2.55, 0.88, -4.5, 0.34, 0.3, 0.36);
  b.rod(BLACK, [3.05, 0, -4.2], [3.05, 0.78, -4.2], 0.035, 0.035, 6);
  b.box('metal:#2a2a2b', 3.05, 0.78, -4.2, 0.08, 0.34, 0.44);
  for (let i = 0; i < 4; i++) b.box('metal:#55585a', 3.01, 0.82 + i * 0.07, -4.2, 0.03, 0.025, 0.36);
  b.box('plaster:#27427e', 3.62, 0, -4.42, 0.46, 0.76, 0.46);
  b.box('plaster:#1d3164', 3.62, 0.76, -4.42, 0.5, 0.08, 0.5);
  b.box('plaster:#3f8a4f', 3.62, 0.32, -4.185, 0.16, 0.22, 0.02);
  b.box('plaster:#e9e4d2', 3.62, 0.38, -4.175, 0.09, 0.09, 0.02);
  b.lathe('metal:#a7a8a3', -3.4, -5.85, 0, [[0, 0], [0.15, 0], [0.17, 0.42], [0.16, 0.44], [0, 0.42]], 12);
  b.disc('metal:#4e4c48', 3.0, -4.55, 0.83, 0.16, 0.16, 0.025, 12);
  // Warm bare bulbs under the mezzanine edge near the entrance.
  [[1.95, -2.55], [-0.95, -2.45]].forEach(([x, z]) => {
    b.rod(BLACK, [x, 3.45, z], [x, 2.86, z], 0.012, 0.012, 4);
    b.lathe('metal:#2a2a2b', x, z, 2.78, [[0, 0], [0.085, 0], [0.06, 0.09], [0, 0.1]], 9);
    b.ball('glow:#fff1cf', x, 2.75, z, 0.065, 0.08, 0.065, 8);
  });
}
