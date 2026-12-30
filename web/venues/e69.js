// Ayaran traditional restaurant, Enghelab St. Balad photos 3rqrhnWSBxNzVX,
// images 2,3,6 (dining hall / pool), 0,1 (menus), 4,5 (Enghelab frontage),
// 7 (dizi), 8 (Qajar tile mural).
export const venue = {
  name: 'Ayaran Restaurant',
  fa: 'رستوران عیاران',
  photos: ['https://balad.ir/p/3rqrhnWSBxNzVX/gallery'],
  // Viewed poi_photo-1060293, 1060292, 957046 (interior); 1060296, 1060294 (menus);
  // 1060291, 1060290 (Enghelab street); 957045 (dizi); 957044 (Qajar mural).
  observed: 'Exact branch: Balad listing سفره خانه سنتی عیاران on Enghelab at Damaavand, 47 m east of the roster grid pin, phone 021-66760376 matching the facade board سفره خانه سنتی عیاران / Ayaran restaurant / 66760376 / 66426374. Beige stone multi-storey building beside Refah Bank (blue fascia www.refah.bank, blue logo), black projecting sign box above red neon حاذق and two black eye placards, yellow-brick arched doorway with dark folding lattice gate on the right, tall yellow/purple vertical sign, white pipe, upper white-framed windows. Interior: white plaster vaulted hall with three buff-brick transverse arches and green trim, striped buff-brick walls over white marble wainscot, diagonal cream/red-brown marble checker floor, central octagonal turquoise-tiled pool with blue tiled column, dish and blue globe, wall benches with rose/cream striped cushions, dark wood chairs, lace-covered rectangular and round pedestal tables, turquoise-tile service counter with blue-white patterned tile backsplash, large cream urn, silver samovar, plate stacks, framed landscape paintings, arched stained-glass window, arched wood window, crystal chandeliers, brass wall sconces, and a large Qajar court painted-tile mural on the right wall.',
  estimated: 'Balad pin lies 47 m east of the roster grid point; same restaurant per sign lettering, phone and street. Scale from doorway, benches and tables. Stair descent at the door is leveled; exact room depth, back-of-house, upper building, neighbor bank bay and left passage are compressed or inferred. Chandelier count, furniture spacing, hidden corners, tile/mural figures, lace patterns and some small serving items are simplified original geometry. Lettering on the vertical facade sign and menus is omitted where illegible; photos 9-11 failed to download.',
  width: 8.2, depth: 11.0, entry: -0.27,
  eye: [-0.10, -1.25, 0.03], aim: [0.0, -5.35],
  solids: [
    [-4.025, -5.5, 0.075, 5.5], [4.025, -5.5, 0.075, 5.5], [0, -10.92, 4.1, 0.08],
    [-2.525, -0.1, 1.575, 0.1], [2.525, -0.1, 1.575, 0.1], [0.63, 0.0, 0.22, 0.08],
    [0, -5.35, 1.07, 1.07],
    [-3.58, -4.35, 0.32, 1.0], [-3.58, -7.75, 0.32, 1.0],
    [3.58, -4.35, 0.32, 1.0], [3.58, -7.75, 0.32, 1.0], [2.65, -10.52, 0.9, 0.29],
    [-2.98, -4.35, 0.35, 0.9], [-2.98, -7.75, 0.35, 0.9],
    [2.98, -4.35, 0.35, 0.9], [2.98, -7.75, 0.35, 0.9],
    [-2.36, -4.35, 0.22, 0.22], [-2.36, -7.75, 0.22, 0.22],
    [2.36, -4.35, 0.22, 0.22], [2.36, -7.75, 0.22, 0.22],
    [2.05, -2.45, 0.55, 0.55], [-2.15, -2.45, 0.51, 0.51],
    [1.42, -2.45, 0.22, 0.22], [2.05, -1.78, 0.22, 0.22], [-1.53, -2.45, 0.22, 0.22],
    [2.65, -8.98, 0.22, 0.22], [2.65, -9.62, 0.6, 0.34],
    [-2.42, -10.42, 1.43, 0.4], [0.15, -10.56, 0.8, 0.24],
  ],
};

export function draw(b, sign) {
  const box = b.box.bind(b), q = b.quad.bind(b), floor = b.floor.bind(b);
  const rod = b.rod.bind(b), ball = b.ball.bind(b), disc = b.disc.bind(b), lathe = b.lathe.bind(b);
  const { sin, cos, PI, abs, pow, sqrt } = Math, tau = 2 * PI, both = [-1, 1];
  const vq = (k, x, y0, z0, y1, z1) => q(k, [x, y0, z0], [x, y0, z1], [x, y1, z1], [x, y1, z0]);
  const zq = (k, z, y0, x0, y1, x1) => q(k, [x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]);
  const flatRing = (k, cx, cz, y, r0, r1, n = 20) => {
    for (let i = 0; i < n; i++) {
      const a = i * tau / n, c = (i + 1) * tau / n;
      q(k, [cx + r0 * cos(a), y, cz + r0 * sin(a)], [cx + r1 * cos(a), y, cz + r1 * sin(a)],
        [cx + r1 * cos(c), y, cz + r1 * sin(c)], [cx + r0 * cos(c), y, cz + r0 * sin(c)]);
    }
  };

  // --- Floor slab and diagonal cream / red-brown marble checker ---
  box('stone:#433a32', 0, -0.14, -5.5, 8.2, 0.14, 11.0);
  floor('stone:#3f3831', 0, -5.5, 8.2, 11.0, 0.002);
  const cream = ['stone:#ece5d5', 'stone:#e4dbc9', 'stone:#e9e0ce'];
  const brown = ['stone:#6d392d', 'stone:#7c4534', 'stone:#603027', 'stone:#824a36'];
  const sTile = 0.52, halfD = sTile / 2 - 0.006;
  for (let i = -9; i <= 9; i++) for (let j = -24; j <= 2; j++) {
    const x = i * sTile, z = j * sTile - 0.1;
    const diamond = (k, px, pz) => q(k, [px - halfD, 0.006, pz], [px, 0.006, pz - halfD],
      [px + halfD, 0.006, pz], [px, 0.006, pz + halfD]);
    if (x > -4.0 && x < 4.0 && z > -10.95 && z < -0.12)
      diamond(cream[((i + j) % 3 + 3) % 3], x, z);
    const x2 = x + sTile / 2, z2 = z + sTile / 2;
    if (x2 > -4.0 && x2 < 4.0 && z2 > -10.95 && z2 < -0.12)
      diamond(brown[((i * 3 + j) % 4 + 4) % 4], x2, z2);
  }

  // --- Interior shell: striped buff brick, white marble dado, pilasters ---
  box('plaster:#d8ceb8', 0, 0, -10.92, 8.2, 3.84, 0.16);
  for (const s of both) {
    box('plaster:#d8ceb8', s * 4.025, 0, -5.5, 0.15, 3.84, 11.0);
    box('stone:#e7dfd1', s * 3.92, 0, -5.5, 0.04, 1.08, 10.7);
    box('tile:#5f9a84', s * 3.895, 1.05, -5.5, 0.014, 0.055, 10.7);
    box('wood:#3f5548', s * 3.89, 0, -5.5, 0.03, 0.13, 10.7);
    for (let z = -0.65; z > -10.7; z -= 1.42)
      vq('tile:#7ba895', s * 3.895, 0.14, z, 1.02, z + 0.035);
    box('brick:#c9a45c', s * 3.93, 1.08, -5.5, 0.06, 2.76, 10.7);
    for (let y = 1.15; y < 3.82; y += 0.137)
      vq('stone:#6f5b47', s * 3.895, y, -10.85, y + 0.024, -0.15);
    for (let y = 1.21; y < 3.8; y += 0.274)
      vq('brick:#d2af66', s * 3.898, y, -10.85, y + 0.07, -0.15);
    for (const zc of [-1.85, -5.35, -8.85]) {
      box('brick:#c9a158', s * 3.83, 0.13, zc, 0.14, 2.2, 0.46);
      box('wood:#4a5c4f', s * 3.83, 0, zc, 0.16, 0.13, 0.5);
      box('tile:#72a98a', s * 3.82, 2.3, zc, 0.17, 0.11, 0.52);
      box('tile:#5f9a84', s * 3.81, 2.21, zc, 0.18, 0.04, 0.54);
    }
  }
  // Rear wall right/centre bays (counter backsplash occupies the left bay).
  for (const [xc, w] of [[0, 2.1], [2.475, 2.85]]) {
    box('stone:#e7dfd1', xc, 0, -10.81, w, 1.08, 0.05);
    box('tile:#5f9a84', xc, 1.05, -10.785, w, 0.055, 0.014);
    box('brick:#c9a45c', xc, 1.08, -10.81, w, 2.76, 0.05);
    for (let y = 1.15; y < 3.82; y += 0.137)
      zq('stone:#6f5b47', -10.782, y, xc - w / 2, y + 0.024, xc + w / 2);
    for (let z = -0.65; z > -10.7; z -= 1.42)
      zq('tile:#7ba895', -10.78, 0.14, z, 1.02, z + 0.035);
  }
  // Front interior return and ceiling.
  for (const s of both) {
    box('stone:#e7dfd1', s * 2.44, 0, -0.235, 2.9, 1.08, 0.07);
    box('tile:#5f9a84', s * 2.44, 1.05, -0.26, 2.9, 0.055, 0.014);
    box('brick:#c9a45c', s * 2.44, 1.08, -0.23, 2.9, 2.76, 0.06);
    for (let y = 1.15; y < 3.82; y += 0.137)
      zq('stone:#6f5b47', -0.264, y, s * 2.44 - 1.45, y + 0.024, s * 2.44 + 1.45);
  }
  box('brick:#c9a45c', 0, 2.55, -0.23, 1.9, 1.29, 0.06);
  box('plaster:#efeadc', 0, 3.84, -5.5, 8.2, 0.12, 11.0);

  // --- Three transverse brick arches with green edge trim ---
  const archZ = [-1.85, -5.35, -8.85], spring = 2.32, rise = 1.28, thick = 0.24, halfSpan = 3.9;
  const arcY = x => spring + rise * pow(Math.max(0, 1 - pow(abs(x) / halfSpan, 1.65)), 0.78);
  for (const zc of archZ) {
    const zf = zc + 0.15, zb = zc - 0.15, N = 16;
    for (let i = 0; i < N; i++) {
      const x0 = -halfSpan + 2 * halfSpan * i / N, x1 = -halfSpan + 2 * halfSpan * (i + 1) / N;
      const y0 = arcY(x0), y1 = arcY(x1);
      q('brick:#cda65e', [x0, y0, zf], [x0, y0, zb], [x1, y1, zb], [x1, y1, zf]);
      q('tile:#77aa8b', [x0, y0, zf], [x1, y1, zf], [x1, y1 + .06, zf], [x0, y0 + .06, zf]);
      q('plaster:#e9e0cb', [x0, y0 + .06, zf], [x1, y1 + .06, zf], [x1, y1 + thick, zf], [x0, y0 + thick, zf]);
      q('tile:#77aa8b', [x1, y1, zb], [x0, y0, zb], [x0, y0 + .06, zb], [x1, y1 + .06, zb]);
      q('plaster:#e9e0cb', [x1, y1 + .06, zb], [x0, y0 + .06, zb], [x0, y0 + thick, zb], [x1, y1 + thick, zb]);
    }
  }
  for (const zc of [-3.55, -7.1]) {
    flatRing('plaster:#d9cfbb', 0, zc, 3.832, 0.34, 0.52, 22);
    flatRing('tile:#c4d1c2', 0, zc, 3.831, 0.2, 0.34, 20);
    ball('plaster:#f4efe2', 0, 3.83, zc, 0.2, 0.014, 0.2, 10);
  }

  // --- Octagonal turquoise pool and blue tiled fountain column ---
  {
    const cx = 0, cz = -5.35, R = 1.15, rIn = 0.86, yRim = 0.46, waterY = 0.20, n = 8;
    for (let i = 0; i < n; i++) {
      const a0 = (i + .5) * tau / n, a1 = (i + 1.5) * tau / n, am = (i + 1) * tau / n;
      const o0 = [cx + R * cos(a0), cz + R * sin(a0)], o1 = [cx + R * cos(a1), cz + R * sin(a1)];
      const n0 = [cx + rIn * cos(a0), cz + rIn * sin(a0)], n1 = [cx + rIn * cos(a1), cz + rIn * sin(a1)];
      q('tile:#2f8f89', [o0[0], 0, o0[1]], [o1[0], 0, o1[1]], [o1[0], yRim, o1[1]], [o0[0], yRim, o0[1]]);
      q('tile:#245f60', [o0[0], yRim, o0[1]], [o1[0], yRim, o1[1]], [o1[0], yRim + .035, o1[1]], [o0[0], yRim + .035, o0[1]]);
      q('tile:#4fb2a7', [o0[0], yRim + .035, o0[1]], [o1[0], yRim + .035, o1[1]], [n1[0], yRim + .035, n1[1]], [n0[0], yRim + .035, n0[1]]);
      q('tile:#1d6b70', [n0[0], waterY, n0[1]], [n1[0], waterY, n1[1]], [n1[0], yRim + .035, n1[1]], [n0[0], yRim + .035, n0[1]]);
      // Outer tile diamond motif, mirrored on every face.
      const rF = R * cos(PI / n) + .012, tx = -sin(am), tz = cos(am);
      const mx = cx + rF * cos(am), mz = cz + rF * sin(am), my = 0.24;
      q('tile:#9bd8cc', [mx, my + .15, mz], [mx + tx * .12, my, mz + tz * .12],
        [mx, my - .15, mz], [mx - tx * .12, my, mz - tz * .12]);
      q('tile:#1e6a70', [mx, my + .07, mz], [mx + tx * .055, my, mz + tz * .055],
        [mx, my - .07, mz], [mx - tx * .055, my, mz - tz * .055]);
      // Dark green paving border around the basin.
      const ob0 = [cx + (R + .18) * cos(a0), cz + (R + .18) * sin(a0)], ob1 = [cx + (R + .18) * cos(a1), cz + (R + .18) * sin(a1)];
      const ib0 = [cx + (R + .05) * cos(a0), cz + (R + .05) * sin(a0)], ib1 = [cx + (R + .05) * cos(a1), cz + (R + .05) * sin(a1)];
      q('tile:#315b55', [ob0[0], .008, ob0[1]], [ob1[0], .008, ob1[1]], [ib1[0], .008, ib1[1]], [ib0[0], .008, ib0[1]]);
    }
    disc('#1a727b', cx, cz, waterY, 0.79, 0.79, 0.015, 16);
    for (let k = 0; k < 5; k++) {
      const rr = 0.18 + k * 0.13, aa = 0.7 + k * 0.9;
      const w = 0.12, c = Math.cos(aa), s = Math.sin(aa);
      q('#36949a', [cx + rr * c - w * s, waterY + .019, cz + rr * s + w * c],
        [cx + rr * c + w * s, waterY + .019, cz + rr * s - w * c],
        [cx + (rr + .05) * c + w * s, waterY + .019, cz + (rr + .05) * s - w * c],
        [cx + (rr + .05) * c - w * s, waterY + .019, cz + (rr + .05) * s + w * c]);
    }
    disc('tile:#2174a8', cx, cz, 0.21, 0.16, 0.16, 1.05, 12);
    for (const y of [0.42, 0.68, 0.94, 1.18]) disc('tile:#65b9cf', cx, cz, y, 0.172, 0.172, 0.035, 12);
    lathe('tile:#79c5d4', cx, cz, 1.24, [[.1, 0], [.34, .02], [.47, .09], [.47, .11], [.3, .11], [.12, .04]], 12);
    disc('tile:#2a7dac', cx, cz, 1.35, 0.065, 0.065, 0.12, 10);
    ball('tile:#3b91b8', cx, 1.58, cz, 0.17, 0.17, 0.17, 10);
    ball('tile:#7fc6dd', cx - .05, 1.64, cz + .075, 0.065, 0.05, 0.065, 6);
    rod('metal:#c79a52', [cx - .52, .49, cz + .69], [cx - .52, .72, cz + .69], .02);
    rod('metal:#c79a52', [cx - .52, .72, cz + .69], [cx - .52, .72, cz + .57], .018);
    ball('metal:#c79a52', cx - .52, .74, cz + .56, .035, .03, .035, 6);
    rod('metal:#c79a52', [cx + .52, .49, cz + .69], [cx + .52, .70, cz + .69], .018);
    rod('metal:#c79a52', [cx + .52, .70, cz + .69], [cx + .52, .70, cz + .59], .016);
  }

  // --- Service counter, patterned tile backsplash, urn and samovar ---
  {
    const cx = -2.42, cz = -10.42;
    box('tile:#1f8b93', cx, 0, cz, 2.75, 1.0, 0.72);
    box('stone:#e7dfcd', cx, 1.0, cz + 0.01, 2.85, 0.08, 0.82);
    box('tile:#d7c489', cx, 0.94, cz + 0.365, 2.6, 0.045, 0.015);
    for (const dx of [-1.28, 0, 1.28]) box('tile:#d7c489', cx + dx, 0.14, cz + 0.365, 0.04, 0.78, 0.015);
    for (let k = 0; k < 3; k++) {
      const px = cx - 0.85 + k * 0.85, pz = cz + 0.37;
      q('tile:#63b8b3', [px, 0.72, pz], [px + .16, .52, pz], [px, .32, pz], [px - .16, .52, pz]);
      q('tile:#185f68', [px, .62, pz + .006], [px + .075, .52, pz + .006], [px, .42, pz + .006], [px - .075, .52, pz + .006]);
    }
    // Blue-and-white floral tile backsplash.
    const bx0 = -3.78, bx1 = -1.08, by0 = 1.08, by1 = 2.82, cols = 9, rows = 6;
    const tw = (bx1 - bx0) / cols, th = (by1 - by0) / rows, bz = -10.77;
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
      const x0 = bx0 + i * tw, y0 = by0 + j * th;
      zq(((i + j) % 2) ? 'tile:#dce8e7' : 'tile:#efe9d9', bz, y0 + .005, x0 + .005, y0 + th - .005, x0 + tw - .005);
      if ((i * 3 + j) % 3 === 0) {
        const mx = x0 + tw / 2, my = y0 + th / 2, z2 = bz + .008, d = .075, z3 = bz + .012;
        q('tile:#2f6f9e', [mx, my - d, z2], [mx + d, my, z2], [mx, my + d, z2], [mx - d, my, z2]);
        q('tile:#58a4ad', [mx, my - d * .45, z2 + .002], [mx + d * .45, my, z2 + .002],
          [mx, my + d * .45, z2 + .002], [mx - d * .45, my, z2 + .002]);
        for (const dx of [-.105, .105])
          q('tile:#2f6f9e', [mx + dx, my - .03, z3], [mx + dx + .018, my, z3],
            [mx + dx, my + .03, z3], [mx + dx - .018, my, z3]);
      }
    }
    for (const [x, w] of [[bx0, .04], [bx1, .04]]) box('tile:#2a7380', x, 1.05, -10.76, w, 1.8, 0.03);
    box('tile:#2a7380', (bx0 + bx1) / 2, 2.8, -10.76, bx1 - bx0, 0.05, 0.03);
    // Large cream urn with teal bands.
    const ux = -3.03, uz = -10.42, uy = 1.08;
    lathe('stone:#d9c8a6', ux, uz, uy, [[.16, 0], [.2, .08], [.25, .28], [.26, .44], [.21, .56], [.12, .64], [.11, .74], [.15, .78]], 10);
    disc('tile:#3c8b8c', ux, uz, uy + .26, .258, .258, .045, 10);
    disc('tile:#3c8b8c', ux, uz, uy + .58, .155, .155, .035, 10);
    ball('stone:#d9c8a6', ux - .26, uy + .56, uz, .045, .11, .05, 6);
    ball('stone:#d9c8a6', ux + .26, uy + .56, uz, .045, .11, .05, 6);
    // Silver samovar, glass jug, plate stack and brass pots.
    lathe('metal:#bcc4c6', -1.95, -10.38, 1.08, [[.15, 0], [.19, .08], [.19, .34], [.12, .42], [.085, .48], [.085, .58], [.13, .65], [.05, .72]], 10);
    rod('metal:#bcc4c6', [-1.95, 1.28, -10.2], [-1.95, 1.28, -10.04], .022);
    ball('metal:#d8dedf', -1.95, 1.82, -10.38, .045, .055, .045, 6);
    lathe('glass:#bfe4e6', -1.4, -10.34, 1.08, [[.1, 0], [.14, .12], [.1, .28], [.06, .34], [.075, .4]], 8);
    for (let k = 0; k < 2; k++) disc('stone:#f4f0e5', -2.52, -10.32, 1.08 + k * .018, .16, .16, .016, 10);
    for (const dx of [-.16, .16]) lathe('metal:#b96b3a', -2.22 + dx, -10.36, 1.08, [[.08, 0], [.1, .1], [.075, .2], [.04, .24]], 6);
    lathe('metal:#c7a24f', -2.22, -10.36, 1.08, [[.17, 0], [.19, .12], [.15, .24], [.06, .3], [.04, .38]], 8);
  }
  // Rear console under the framed picture.
  box('wood:#563620', 0.15, 0, -10.56, 1.5, 0.88, 0.42);
  box('stone:#d8c8aa', 0.15, 0.88, -10.55, 1.58, 0.06, 0.48);
  for (const dx of [-.5, 0, .5]) box('wood:#3e2619', 0.15 + dx, 0.12, -10.34, 0.06, 0.72, 0.03);
  for (let k = 0; k < 2; k++) disc('stone:#f2eee2', 0.02, -10.53, 0.94 + k * .018, .13, .13, .016, 10);
  lathe('metal:#b96b3a', 0.55, -10.53, 0.94, [[.1, 0], [.13, .11], [.1, .23], [.05, .29], [.035, .38]], 8);
  lathe('glass:#bfe4e6', -0.22, -10.5, 0.94, [[.08, 0], [.11, .1], [.07, .22], [.05, .27]], 8);

  // --- Seating: striped rose benches, dark wood slat chairs ---
  function benchWall(s, zc, len) {
    box('wood:#4d2f1e', s * 3.6, 0.12, zc, 0.5, 0.3, len - 0.1);
    for (const dz of [-len / 2 + .14, len / 2 - .14]) box('wood:#3f2618', s * 3.82, 0, zc + dz, 0.07, 0.44, 0.07);
    const seat = ['fabric:#c27a86', 'fabric:#8e4c5b', 'fabric:#dca2a5', 'fabric:#a85c6b'];
    for (let i = 0; i < 4; i++) box(seat[i], s * (3.86 - (i + .5) * .13), 0.42, zc, 0.13, 0.095, len - 0.1);
    box('wood:#4a2c1c', s * 3.875, 0.46, zc, 0.07, 0.68, len - 0.04);
    const back = ['fabric:#c47d89', 'fabric:#e0a7a7', 'fabric:#8c4b59', 'fabric:#d39a9e', 'fabric:#a55a68', 'fabric:#e3b3ad'];
    const n = Math.max(4, Math.round(len / 0.3)), sw = (len - 0.16) / n;
    for (let i = 0; i < n; i++)
      vq(back[i % back.length], s * 3.836, 0.52, zc - (len - .16) / 2 + sw * (i + .5) - (sw - .015) / 2, 1.04, zc - (len - .16) / 2 + sw * (i + .5) + (sw - .015) / 2);
    box('wood:#4a2c1c', s * 3.835, 1.06, zc, 0.12, 0.09, len);
    for (const dz of [-len / 2 + .035, len / 2 - .035]) {
      box('wood:#4a2c1c', s * 3.6, 0.42, zc + dz, 0.52, 0.1, 0.09);
      box('wood:#4a2c1c', s * 3.6, 0.52, zc + dz, 0.07, 0.58, 0.08);
    }
    box('wood:#5a3620', s * 3.345, 0.34, zc, 0.04, 0.1, len - 0.1);
  }
  function benchRear(xc, zc, len) {
    box('wood:#4d2f1e', xc, 0.12, zc, len - 0.1, 0.3, 0.5);
    for (const dx of [-len / 2 + .14, len / 2 - .14]) box('wood:#3f2618', xc + dx, 0, zc - .22, 0.07, 0.44, 0.07);
    const seat = ['fabric:#c27a86', 'fabric:#8e4c5b', 'fabric:#dca2a5', 'fabric:#a85c6b'];
    for (let i = 0; i < 4; i++) box(seat[i], xc, 0.42, zc + .26 - (i + .5) * .13, len - 0.1, 0.095, 0.13);
    box('wood:#4a2c1c', xc, 0.46, zc - 0.275, len - 0.04, 0.68, 0.07);
    const back = ['fabric:#c47d89', 'fabric:#e0a7a7', 'fabric:#8c4b59', 'fabric:#d39a9e', 'fabric:#a55a68', 'fabric:#e3b3ad'];
    const n = Math.max(4, Math.round(len / 0.3)), sw = (len - 0.16) / n;
    for (let i = 0; i < n; i++)
      zq(back[i % back.length], zc - 0.232, 0.52, xc - (len - .16) / 2 + sw * (i + .5) - (sw - .015) / 2, 1.04, xc - (len - .16) / 2 + sw * (i + .5) + (sw - .015) / 2);
    box('wood:#4a2c1c', xc, 1.06, zc - 0.235, len, 0.09, 0.12);
    for (const dx of [-len / 2 + .035, len / 2 - .035]) {
      box('wood:#4a2c1c', xc + dx, 0.42, zc, 0.09, 0.1, 0.52);
      box('wood:#4a2c1c', xc + dx, 0.52, zc, 0.08, 0.58, 0.07);
    }
    box('wood:#5a3620', xc, 0.34, zc + .255, len - 0.1, 0.1, 0.04);
  }
  for (const s of both) { benchWall(s, -4.35, 2.0); benchWall(s, -7.75, 2.0); }
  benchRear(2.65, -10.52, 1.8);
  function chair(x, z, dx, dz, wood = 'wood:#4b2c1d') {
    box(wood, x, 0.44, z, 0.42, 0.05, 0.42);
    for (const i of both) for (const j of both) box(wood, x + i * .178, 0, z + j * .178, 0.045, 0.44, 0.045);
    const bx = x - dx * 0.2, bz = z - dz * 0.2;
    if (dx === 0) {
      for (const i of both) box(wood, x + i * .185, 0.44, bz, 0.045, 0.58, 0.045);
      for (const y of [0.64, 0.78, 0.92]) box(wood, x, y, bz, 0.39, 0.055, 0.028);
      box(wood, x, 1.0, bz, 0.44, 0.075, 0.045);
    } else {
      for (const j of both) box(wood, bx, 0.44, z + j * .185, 0.045, 0.58, 0.045);
      for (const y of [0.64, 0.78, 0.92]) box(wood, bx, y, z, 0.028, 0.055, 0.39);
      box(wood, bx, 1.0, z, 0.045, 0.075, 0.44);
    }
  }
  for (const s of both) {
    chair(s * 2.36, -4.35, s, 0);
    chair(s * 2.36, -7.75, s, 0);
  }
  chair(1.42, -2.45, 1, 0);
  chair(2.05, -1.78, 0, -1);
  chair(-1.53, -2.45, -1, 0);
  chair(2.65, -8.98, 0, -1);

  // --- Tables, lace cloths, glass tops and settings ---
  function copperSet(x, y, z) {
    lathe('metal:#b96b3a', x, z, y, [[.05, 0], [.06, .035], [.04, .08], [.025, .11]], 6);
    ball('metal:#c77a45', x, y + .12, z, .035, .025, .035, 4);
    for (const s of both) {
      lathe('metal:#b96b3a', x + s * .11, z - .01, y, [[.035, 0], [.04, .03], [.025, .065]], 5);
      ball('metal:#c77a45', x + s * .11, y + .075, z - .01, .026, .02, .026, 4);
    }
  }
  function tissue(x, y, z) {
    box('wood:#673a24', x, y, z, 0.24, 0.085, 0.12);
    box('#f7f2e8', x, y + 0.085, z, 0.1, 0.03, 0.065);
  }
  function flowers(x, y, z) {
    lathe('#ece2d0', x, z, y, [[.045, 0], [.06, .06], [.035, .12], [.045, .15]], 6);
    for (const [dx, dz, h] of [[-.05, 0, .12], [.04, .03, .15], [0, -.05, .14]]) {
      rod('solid:#4c6b36', [x, y + .14, z], [x + dx, y + .26 + h * .5, z + dz], .006, .004, 4);
      ball('#e7b1b6', x + dx, y + .27 + h * .5, z + dz, .04, .035, .04, 4);
    }
  }
  function glassTea(x, y, z) {
    lathe('glass:#7fc1c8', x, z, y, [[.032, 0], [.04, .012], [.036, .095], [.028, .11]], 6);
    disc('#9a5423', x, z, y + .02, .03, .03, .055, 6);
  }
  function rectTable(x, zc, lenZ, alongX = false) {
    const w = 0.66, y = 0.72;
    const bw = alongX ? lenZ : w, bd = alongX ? w : lenZ;
    const put = (k, px, yb, pz, ww, hh, dd) => box(k, px, yb, pz, ww, hh, dd);
    box('wood:#5a3924', x, y, zc, bw, 0.05, bd);
    for (const i of both) for (const j of both)
      put('wood:#3f2618', x + i * (bw / 2 - .07), 0, zc + j * (bd / 2 - .09), 0.06, y, 0.06);
    box('fabric:#e9e1d7', x, y + .05, zc, bw + .08, .018, bd + .08);
    // Lace drop around all four sides.
    for (const s of both) {
      put('fabric:#e5dbd0', x + s * (bw / 2 + .04), y - .11, zc, .016, .18, bd + .08);
      put('fabric:#e5dbd0', x, y - .11, zc + s * (bd / 2 + .04), bw + .08, .18, .016);
    }
    put('fabric:#c6aaa3', x, y + .07, zc, bw + .08, .006, .04);
    put('fabric:#c6aaa3', x, y + .07, zc, .04, .006, bd + .08);
    box('glass:#cfe4e2', x, y + .072, zc, bw + .03, .012, bd + .03);
    // Settings: copper condiments, tissue, flowers, plates and tea glasses.
    const [c1x, c1z] = alongX ? [x - lenZ * 0.16, zc] : [x, zc - lenZ * 0.16];
    copperSet(c1x, y + .082, c1z);
    const [t1x, t1z] = alongX ? [x + lenZ * 0.25, zc + 0.06] : [x + 0.06, zc + lenZ * 0.25];
    tissue(t1x, y + .082, t1z);
    const [f1x, f1z] = alongX ? [x + lenZ * 0.02, zc - 0.05] : [x - 0.05, zc + lenZ * 0.02];
    flowers(f1x, y + .082, f1z);
    for (const j of both) {
      const [px, pz] = alongX ? [x + j * lenZ * .31, zc] : [x, zc + j * lenZ * .31];
      disc('stone:#f3efe4', px, y + .082, pz, .12, .12, .012, 10);
      const [g1x, g1z] = alongX ? [x + j * lenZ * .17, zc + 0.12] : [x + 0.12, zc + j * lenZ * .17];
      glassTea(g1x, y + .083, g1z);
    }
    for (const [dx, dz] of [[-.16, -.3], [.15, .34], [0, 0]]) {
      const [mx, mz] = alongX ? [x + dz, zc + dx] : [x + dx, zc + dz];
      q('#b6847d', [mx - .07, y + .079, mz], [mx, y + .079, mz - .09],
        [mx + .07, y + .079, mz], [mx, y + .079, mz + .09]);
    }
  }
  function roundTable(x, zc, r) {
    const y = 0.74;
    box('wood:#4d2f1e', x, .66, zc, r * 1.7, .05, r * 0.16);
    box('wood:#4d2f1e', x, .66, zc, r * 0.16, .05, r * 1.7);
    for (const [dx, dz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      const px = x + dx * r * .55, pz = zc + dz * r * .55;
      rod('wood:#4d2f1e', [px, 0, pz], [x + dx * r * .18, y - .06, zc + dz * r * .18], .045, .06, 7);
      box('wood:#4d2f1e', x + dx * r * .55, 0, zc + dz * r * .55, .06, .07, .06);
    }
    disc('wood:#5a3924', x, zc, .68, r - .05, r - .05, .06, 14);
    disc('fabric:#eee6db', x, zc, .74, r, r, .012, 16);
    for (let i = 0; i < 22; i++) {
      const a = i * tau / 22, b = (i + 1) * tau / 22, yb = .742, yd = .57;
      const fl = 0.02 * (i % 2 ? 1 : -1);
      q(i % 2 ? 'fabric:#e7ded3' : 'fabric:#d8ccc2',
        [x + r * cos(a), yb, zc + r * sin(a)], [x + r * cos(b), yb, zc + r * sin(b)],
        [x + (r + fl) * cos(b), yd, zc + (r + fl) * sin(b)], [x + (r + fl) * cos(a), yd, zc + (r + fl) * sin(a)]);
    }
    flatRing('fabric:#c6aaa3', x, zc, .753, r * .45, r * .5, 18);
    disc('glass:#d2e6e3', x, zc, .755, r * .98, r * .98, .01, 16);
    for (const [dx, dz] of [[-.12, .1], [.13, -.08]]) {
      for (let k = 0; k < 2; k++) disc('stone:#f4f0e4', x + dx, zc + dz, .767 + k * .015, .12, .12, .013, 10);
    }
    glassTea(x + .2, .767, zc - .18);
    glassTea(x - .22, .767, zc - .1);
    tissue(x - .06, .767, zc + .06);
    flowers(x + .02, .767, zc - .02);
    copperSet(x + .18, .767, zc + .16);
  }
  for (const s of both) { rectTable(s * 2.98, -4.35, 1.75); rectTable(s * 2.98, -7.75, 1.75); }
  rectTable(2.65, -9.62, 1.15, true);
  roundTable(2.05, -2.45, 0.52);
  roundTable(-2.15, -2.45, 0.48);

  // --- Qajar painted-tile mural on the right wall (photo 8) ---
  {
    const x0 = 3.888, xf = 3.876, xg = 3.868, zc = -7.75, w = 1.45, yb = 1.16, h = 1.55;
    const z0 = zc - w / 2, z1 = zc + w / 2, top = yb + h;
    box('tile:#2b8d95', 3.895, 1.08, zc, 0.02, 0.09, w + 0.08);
    vq('tile:#e9e3d0', x0, yb, z0, top, z1);
    // Three pale arched niches and tiled ground line.
    for (const dz of [-.42, 0, .42]) {
      vq('tile:#b8d2c8', x0 - .004, yb + .66, zc + dz - .14, yb + 1.38, zc + dz + .14);
      q('tile:#dfe7da', [x0 - .005, yb + 1.38, zc + dz - .14], [x0 - .005, yb + 1.38, zc + dz + .14],
        [x0 - .005, yb + 1.50, zc + dz], [x0 - .005, yb + 1.38, zc + dz]);
    }
    vq('tile:#cbb88f', x0 - .004, yb + .02, z0 + .02, yb + .15, z1 - .02);
    vq('tile:#9b4d2e', x0 - .004, yb + .3, zc - .56, yb + 1.0, zc - .4);
    // Stylised Qajar court figures: robes, sashes, faces and hats.
    const robes = ['#b53b36', '#2e6f9e', '#3a8a6c', '#a34a2d', '#39456c', '#c49a3e', '#7c3d8f', '#c94a3e'];
    function fig(z, y0, robe, hh = .42) {
      vq(robe, xf, y0, z - .062, y0 + hh, z + .062);
      vq('#d8c9a2', xf - .002, y0, z - .068, y0 + .055, z + .068);
      vq('#e6dcc2', xf - .003, y0 + hh * .55, z - .066, y0 + hh * .6, z + .066);
      const xh = xf - .012, cy = y0 + hh + .025;
      q('#dcae87', [xh, cy + .045, z], [xh, cy, z + .032], [xh, cy - .045, z], [xh, cy, z - .032]);
      q('#2d2b2b', [xh - .002, cy + .105, z], [xh - .002, cy + .075, z + .036], [xh - .002, cy + .04, z], [xh - .002, cy + .075, z - .036]);
    }
    const zl = [-.56, -.38, -.20, -.02, .16], yr1 = yb + .52;
    for (let k = 0; k < zl.length; k++) fig(zc + zl[k], yr1, robes[k], .42 + (k % 2) * .05);
    for (let k = 0; k < 3; k++) fig(zc + .30 + k * .13, yr1 + .02, robes[(k + 3) % robes.length], .38 + k * .03);
    // Central blue fountain diamond and serving tray figure.
    const fz = zc, fy = yb + .24;
    q('tile:#2b6f9e', [xf - .01, fy + .16, fz], [xf - .01, fy, fz + .17], [xf - .01, fy - .16, fz], [xf - .01, fy, fz - .17]);
    q('tile:#9ed1d2', [xf - .012, fy + .06, fz], [xf - .012, fy, fz + .07], [xf - .012, fy - .06, fz], [xf - .012, fy, fz - .07]);
    for (const [dz, robe] of [[-.32, '#3a8a6c'], [0, '#e8e1d2'], [.32, '#b53b36']]) {
      vq(robe, xf - .002, yb + .10, zc + dz - .07, yb + .38, zc + dz + .07);
      const xh2 = xf - .014, cy2 = yb + .43;
      q('#dcae87', [xh2, cy2 + .045, zc + dz], [xh2, cy2, zc + dz + .032], [xh2, cy2 - .045, zc + dz], [xh2, cy2, zc + dz - .032]);
      q('#2d2b2b', [xh2 - .002, cy2 + .105, zc + dz], [xh2 - .002, cy2 + .075, zc + dz + .036], [xh2 - .002, cy2 + .04, zc + dz], [xh2 - .002, cy2 + .075, zc + dz - .036]);
    }
    vq('#b53b36', xf - .006, yb + .27, zc - .07, yb + .30, zc + .07);
    // Tile grout grid in front.
    for (let i = 1; i < 6; i++) vq('tile:#7e8c83', xg, yb, z0 + i * w / 6 - .006, top, z0 + i * w / 6 + .006);
    for (let j = 1; j < 5; j++) vq('tile:#7e8c83', xg, yb + j * h / 5 - .006, z0, yb + j * h / 5 + .006, z1);
    for (const [zz, yy, ww, hh] of [[z0, yb, w, .025], [z0, top - .025, w, .025]]) vq('tile:#2a6e76', x0 - .005, yy, zz, yy + hh, zz + ww);
    for (const zz of [z0, z1 - .025]) vq('tile:#2a6e76', x0 - .005, yb, zz, top, zz + .025);
  }

  // --- Arched stained-glass window (right) and wood window (left) ---
  function archedWindow(s, zc, yb, w, hr, arch, palette) {
    const x = s * 3.878, xb = s * 3.89, wood = 'wood:#4e2f1d', yt = yb + hr, N = 5;
    vq('#32312c', s * 3.895, yb - .02, zc - w / 2 - .02, yt + arch + .02, zc + w / 2 + .02);
    const cols = 3, rows = 4, pw = w / cols, ph = hr / rows;
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++)
      vq(palette[(i * 2 + j * 3) % palette.length], x, yb + j * ph + .012, zc - w / 2 + i * pw + .012,
        yb + (j + 1) * ph - .012, zc - w / 2 + (i + 1) * pw - .012);
    for (let i = 0; i < N; i++) {
      const za = zc - w / 2 + w * i / N, zb2 = zc - w / 2 + w * (i + 1) / N;
      const ha = arch * sqrt(Math.max(0, 1 - pow((za - zc) / (w / 2), 2)));
      const hb = arch * sqrt(Math.max(0, 1 - pow((zb2 - zc) / (w / 2), 2)));
      q(palette[(i * 2 + 1) % palette.length], [x, yt + .012, za + .012], [x, yt + .012, zb2 - .012],
        [x, yt + hb * .93, zb2 - .012], [x, yt + ha * .93, za + .012]);
    }
    for (const zz of [zc - w / 2 - .035, zc + w / 2 + .035])
      box(wood, xb, yb - .07, zz, .07, hr + arch + .16, .07);
    box(wood, xb, yb - .13, zc, .09, .09, w + .18);
    for (let i = 1; i < cols; i++)
      box(wood, xb, yb, zc - w / 2 + i * pw - .017, .045, hr + arch * .55, .034);
    for (let j = 1; j < rows; j++)
      box(wood, xb, yb + j * ph - .017, zc, .045, .034, w);
    let prev = [x, yt, zc - w / 2];
    for (let i = 1; i <= 8; i++) {
      const zz = zc - w / 2 + w * i / 8;
      const yy = yt + arch * sqrt(Math.max(0, 1 - pow((zz - zc) / (w / 2), 2)));
      rod(wood, prev, [x, yy, zz], .026, .026, 5);
      prev = [x, yy, zz];
    }
  }
  archedWindow(1, -4.35, 1.28, 0.98, 1.22, 0.4,
    ['#2d66c4', '#cf3f3d', '#2f9a58', '#e0b43a', '#7b4ab2', '#3aa6bc', '#d97a2e']);
  archedWindow(-1, -4.35, 1.28, 0.98, 1.22, 0.4,
    ['#8fa9aa', '#769192', '#a7bdbb', '#7f9a9c', '#96afae']);

  // --- Framed landscape paintings and rear pictures ---
  function sidePainting(s, zc, yc, w, h, style) {
    const px = d => s < 0 ? -3.90 + d : 3.90 - d, fr = 'wood:#b08a47';
    vq('#3a2c20', px(.005), yc - h / 2 - .06, zc - w / 2 - .06, yc + h / 2 + .06, zc + w / 2 + .06);
    vq(fr, px(.01), yc - h / 2, zc - w / 2, yc + h / 2, zc + w / 2);
    const z0 = zc - w / 2 + .07, z1 = zc + w / 2 - .07, y0 = yc - h / 2 + .07, y1 = yc + h / 2 - .07;
    vq('#b7c9c8', px(.016), y0 + (y1 - y0) * .55, z0, y1, z1);
    vq(style === 'portrait' ? '#284857' : '#bda363', px(.016), y0, z0, y0 + (y1 - y0) * .55, z1);
    if (style === 'landscape') {
      vq('#788b57', px(.020), y0 + .04, z0, y0 + (y1 - y0) * .46, z1);
      vq('#586b45', px(.024), y0 + .12, z0 + .08, y0 + .32, z0 + .34);
      ball('#4c603c', px(.026), y0 + .34, z0 + .45, .012, .14, .12, 5);
      ball('#4c603c', px(.026), y0 + .28, z1 - .25, .012, .12, .1, 5);
    } else {
      for (const [dz, robe] of [[-.18, '#b53b36'], [0, '#2e6f9e'], [.18, '#c49a3e']]) {
        vq(robe, px(.024), y0 + .06, zc + dz - .06, y0 + .42, zc + dz + .06);
        ball('#dcae87', px(.03), y0 + .46, zc + dz, .01, .035, .03, 5);
      }
    }
  }
  sidePainting(-1, -7.75, 2.0, 1.2, 0.78, 'landscape');
  function rearPainting(xc, yc, w, h, style) {
    const z = -10.78, fr = 'wood:#b08a47';
    zq('#3a2c20', z, yc - h / 2 - .06, xc - w / 2 - .06, yc + h / 2 + .06, xc + w / 2 + .06);
    zq(fr, z + .01, yc - h / 2, xc - w / 2, yc + h / 2, xc + w / 2);
    const x0 = xc - w / 2 + .07, x1 = xc + w / 2 - .07, y0 = yc - h / 2 + .07, y1 = yc + h / 2 - .07;
    zq('#b7c9c8', z + .02, y0 + (y1 - y0) * .55, x0, y1, x1);
    zq(style === 'portrait' ? '#284857' : '#bda363', z + .02, y0, x0, y0 + (y1 - y0) * .55, x1);
    if (style === 'landscape') {
      zq('#788b57', z + .025, y0 + .04, x0, y0 + (y1 - y0) * .46, x1);
      ball('#4c603c', xc - .25, y0 + .3, z + .035, .1, .12, .012, 5);
      ball('#4c603c', xc + .18, y0 + .25, z + .035, .13, .1, .012, 5);
    } else {
      for (const [dx, robe] of [[-.18, '#b53b36'], [0, '#2e8a7c'], [.18, '#c49a3e']]) {
        zq(robe, z + .03, y0 + .06, xc + dx - .06, y0 + .4, xc + dx + .06);
        ball('#dcae87', xc + dx, y0 + .44, z + .035, .03, .035, .012, 5);
      }
    }
  }
  rearPainting(0.15, 2.15, 0.95, 0.72, 'portrait');
  rearPainting(2.65, 2.05, 1.0, 0.72, 'landscape');

  // --- Chandeliers and brass wall sconces ---
  function chandelier(x, z) {
    const brass = 'metal:#b79b62', glass = 'glass:#dfeef0', light = 'glow:#ffe6ae';
    rod(brass, [x, 3.84, z], [x, 3.12, z], .016, .016, 6);
    lathe(glass, x, z, 2.78, [[.05, 0], [.12, .08], [.10, .2], [.05, .3], [.07, .38]], 8);
    disc(brass, x, z, 3.1, .075, .075, .035, 8);
    ball(glass, x, 2.72, z, .07, .09, .07, 6);
    for (let k = 0; k < 6; k++) {
      const a = k * tau / 6, c = cos(a), s = sin(a);
      rod(brass, [x + .08 * c, 2.95, z + .08 * s], [x + .29 * c, 2.88, z + .29 * s], .012, .01, 5);
      rod(brass, [x + .29 * c, 2.88, z + .29 * s], [x + .43 * c, 3.0, z + .43 * s], .012, .01, 5);
      disc(brass, x + .43 * c, z + .43 * s, 3.0, .036, .036, .035, 6);
      ball(light, x + .43 * c, 3.11, z + .43 * s, .038, .055, .038, 5);
      rod(glass, [x + .36 * c, 2.88, z + .36 * s], [x + .38 * c, 2.72, z + .38 * s], .007, .011, 4);
    }
  }
  chandelier(-1.45, -3.4);
  chandelier(1.4, -7.1);
  function sconce(s, z) {
    const xw = s * 3.89, brass = 'metal:#b79b62';
    ball(brass, xw, 2.36, z, .05, .09, .09, 5);
    for (const dz of [-.16, .16]) {
      rod(brass, [xw, 2.36, z], [s * 3.71, 2.42, z + dz * .55], .014, .012, 5);
      rod(brass, [s * 3.71, 2.42, z + dz * .55], [s * 3.62, 2.48, z + dz], .012, .01, 5);
      lathe('glass:#f2ead6', s * 3.62, z + dz, 2.44, [[.045, 0], [.085, .04], [.09, .12], [.05, .16]], 6);
      ball('glow:#ffe6ae', s * 3.62, 2.56, z + dz, .05, .07, .05, 5);
    }
  }
  for (const s of both) for (const z of [-2.95, -6.2]) sconce(s, z);

  // --- Entry threshold, folding gate, brick surround and exterior chair ---
  box('stone:#b7a88e', -0.05, 0.002, -0.05, 1.90, 0.023, 0.10);
  box('wood:#3e2a1c', 0, 2.08, -0.08, 1.9, 0.12, 0.14);
  for (const s of both) box('wood:#3e2a1c', s * 0.9, 0, -0.08, 0.1, 2.2, 0.14);
  // Arched fanlight and dark wood spokes over the door.
  box('glass:#5f7078', 0, 2.2, -0.03, 1.8, 0.34, 0.05);
  const doorArc = x => 2.18 + 0.32 * pow(Math.max(0, 1 - pow(abs(x) / 0.95, 1.7)), 0.75);
  for (let i = 0; i < 10; i++) {
    const xa = -0.95 + 1.9 * i / 10, xb2 = -0.95 + 1.9 * (i + 1) / 10;
    rod('wood:#3e2a1c', [0, 2.2, -0.01], [xa + (xb2 - xa) * .5, doorArc(xa + (xb2 - xa) * .5) - .02, -0.01], .014, .012, 4);
  }
  for (let i = 0; i < 12; i++) {
    const xa = -0.95 + 1.9 * i / 12, xb2 = -0.95 + 1.9 * (i + 1) / 12;
    const ya = doorArc(xa) - .02, yb2 = doorArc(xb2) - .02;
    rod('wood:#4b3222', [xa, ya, 0.012], [xb2, yb2, 0.012], .018, .018, 5);
  }
  // Brick arch ring in front of facade.
  for (let i = 0; i < 16; i++) {
    const xa = -1.15 + 2.3 * i / 16, xb2 = -1.15 + 2.3 * (i + 1) / 16;
    const ya = 2.18 + 0.30 * pow(Math.max(0, 1 - pow(abs(xa) / 1.15, 1.7)), 0.75);
    const yb2 = 2.18 + 0.30 * pow(Math.max(0, 1 - pow(abs(xb2) / 1.15, 1.7)), 0.75);
    q(i % 2 ? 'brick:#cfa65d' : 'brick:#bd9148',
      [xa, ya, 0.045], [xb2, yb2, 0.045], [xb2, yb2 + .2, 0.045], [xa, ya + .2, 0.045]);
  }
  for (const s of both) for (let k = 0; k < 8; k++)
    box(k % 2 ? 'brick:#cfa65d' : 'brick:#b98c42', s * 1.1, k * .28, 0.02, 0.24, 0.27, 0.04);
  // Closed folding wooden lattice gate on the right half.
  for (let i = 0; i < 8; i++)
    box('wood:#4b2e1c', 0.455 + i * 0.055, 0.02, -0.06, 0.034, 2.04, 0.04);
  for (const y of [0.32, 0.92, 1.55, 2.0]) box('wood:#3f2718', 0.64, y, -0.035, 0.43, 0.055, 0.045);
  for (let i = 0; i < 4; i++) {
    rod('wood:#5a3923', [0.44, 0.12 + i * .5, -0.03], [0.84, 0.42 + i * .5, -0.03], .012, .012, 4);
    rod('wood:#5a3923', [0.84, 0.12 + i * .5, -0.028], [0.44, 0.42 + i * .5, -0.028], .012, .012, 4);
  }
  // Wooden slatted chair outside left of the door.
  {
    const cx = -1.35, cz = 0.34, wood = 'wood:#4d2e1d';
    box(wood, cx, 0.42, cz, 0.42, 0.055, 0.42);
    for (const i of both) for (const j of both) box(wood, cx + i * .18, 0, cz + j * .18, 0.045, 0.42, 0.045);
    for (const i of both) box(wood, cx + i * .19, 0.44, cz + .19, 0.05, 0.66, 0.05);
    for (let k = 0; k < 5; k++) box(wood, cx, 0.52 + k * .12, cz + .19, 0.4, 0.055, 0.03);
  }

  // --- Exterior stone facade, signs, bank bay, windows and pipes ---
  box('stone:#c6bca6', 0, 3.96, -5.58, 8.2, 4.64, 10.85);
  for (const [xc, w] of [[-2.525, 3.15], [2.525, 3.15]])
    box('stone:#cbc1ac', xc, 0, -0.1, w, 8.6, 0.2);
  box('stone:#cbc1ac', 0, 2.55, -0.1, 1.9, 6.05, 0.2);
  box('stone:#b9ae98', 0, 0, 0.015, 8.2, 0.28, 0.04);
  for (const y of [3.92, 4.68, 5.42, 6.18, 6.92, 7.68, 8.38])
    box('stone:#b7ac96', 0, y, 0.008, 8.2, 0.018, 0.014);
  for (const [x, y0, hh] of [[-2.9, 3.96, .68], [1.1, 3.96, .68], [-1.4, 4.7, .68], [2.7, 4.7, .68],
    [0.2, 5.45, .68], [-2.8, 5.45, .68], [2.2, 6.2, .68], [-1.1, 6.2, .68], [1.4, 6.95, .68], [-2.6, 6.95, .68]])
    box('stone:#b9ae98', x, y0, 0.008, 0.018, hh, 0.012);
  function upperWindow(x, yb, w, h, cols) {
    box('glass:#71828d', x, yb, 0.005, w, h, 0.016);
    const frame = 'metal:#ebeae2', sill = 'stone:#5e7382';
    for (const s of both) box(frame, x + s * (w / 2 - .035), yb - .03, 0.03, 0.07, h + .06, 0.06);
    box(frame, x, yb + h - .035, 0.03, w, 0.07, 0.06);
    box(frame, x, yb - .03, 0.03, w, 0.07, 0.06);
    for (let i = 1; i < cols; i++)
      box(frame, x - w / 2 + i * w / cols, yb, 0.03, 0.05, h, 0.06);
    box(sill, x, yb - .12, 0.055, w + .16, 0.075, 0.11);
  }
  upperWindow(-0.55, 4.72, 0.86, 1.55, 2);
  upperWindow(2.25, 5.02, 2.35, 0.92, 4);
  upperWindow(1.95, 7.0, 2.7, 0.74, 5);
  upperWindow(-2.25, 7.05, 0.78, 0.72, 1);
  // AC unit and white pipe.
  box('metal:#c7c8c1', 3.15, 3.45, 0.16, 0.58, 0.4, 0.26);
  for (let k = 0; k < 5; k++) box('metal:#7b807e', 3.15, 3.5 + k * .06, 0.295, 0.47, 0.02, 0.012);
  for (const dx of [-.2, .2]) box('metal:#8d908d', 3.15 + dx, 3.33, 0.14, 0.035, 0.14, 0.04);
  rod('metal:#e4e1d8', [-2.28, 2.61, 0.10], [-1.16, 2.61, 0.10], .055, .055, 8);
  rod('metal:#e4e1d8', [-1.16, 2.61, 0.10], [-1.16, 2.12, 0.10], .055, .055, 8);
  ball('metal:#e4e1d8', -1.16, 2.61, 0.10, .058, .058, .058, 6);
  rod('metal:#e4e1d8', [-2.28, 2.61, 0.10], [-2.28, 2.15, 0.10], .055, .055, 8);
  // Tall yellow/purple vertical sign panel (lettering illegible in source).
  box('metal:#e2ce70', -2.2, 5.55, 0.06, 0.58, 0.95, 0.08);
  box('metal:#6d63ab', -2.2, 4.95, 0.06, 0.58, 0.6, 0.08);
  box('metal:#e2ce70', -2.2, 4.35, 0.06, 0.58, 0.6, 0.08);
  for (let k = 0; k < 3; k++) box('#3f4296', -2.2, 5.82 + k * .18, 0.105, 0.38, 0.055, 0.012);
  for (let k = 0; k < 2; k++) box('#f0eef6', -2.2, 5.08 + k * .18, 0.105, 0.34, 0.06, 0.012);
  for (let k = 0; k < 2; k++) box('#b94a45', -2.2, 4.52 + k * .18, 0.105, 0.4, 0.045, 0.012);
  // Left passage and yellow notice banner (as seen beside the entrance).
  box('#2b2521', -2.5, 0, 0.01, 1.7, 2.4, 0.02);
  box('stone:#746b5f', -2.5, 0.0, 0.065, 1.5, 0.05, 0.02);
  for (let k = 0; k < 4; k++) box('stone:#595148', -2.5, 0.08 + k * .18, 0.066, 1.45 - k * .05, 0.12, 0.02);
  box('metal:#e3d267', -2.45, 2.55, 0.035, 1.72, 0.82, 0.03);
  for (let k = 0; k < 3; k++) box('#3b3f9c', -2.45, 2.66 + k * .22, 0.053, 1.42 - k * .13, 0.06, 0.008);
  box('metal:#b6b7b0', -1.35, 0, 0.04, 0.18, 2.5, 0.08);
  // Projecting main sign box, red neon حاذق, spot bulbs and eye placards.
  for (const x of [-0.55, 0.65]) rod('metal:#34363a', [x, 3.5, 0.0], [x, 3.5, 0.3], .028);
  box('metal:#2b2c30', 0.02, 2.84, 0.36, 2.25, 1.08, 0.18);
  box('metal:#3b3d42', 0.02, 3.92, 0.41, 2.38, 0.075, 0.30);
  box('metal:#aeb3b5', 0.02, 3.975, 0.44, 2.0, 0.035, 0.16);
  sign(0.02, 3.34, 0.465, 2.02, 0.86, 'سفره خانه سنتی عیاران', 'Ayaran restaurant', '#efe6c9', '#2b2458', 0);
  const fr = 'wood:#8a5a33';
  box(fr, 0.02, 3.79, 0.462, 2.1, 0.045, 0.025);
  box(fr, 0.02, 2.885, 0.462, 2.1, 0.045, 0.025);
  for (const s of both) box(fr, 0.02 + s * 1.05, 2.93, 0.462, 0.045, 0.86, 0.025);
  box('metal:#241d1d', 0.02, 2.30, 0.32, 1.04, 0.52, 0.12);
  sign(0.02, 2.56, 0.385, 0.94, 0.44, 'حاذق', '', '#3a0f10', '#ff5a45', 0);
  for (const dx of [-.32, .34]) rod('metal:#2b2c30', [0.02 + dx, 2.80, 0.34], [0.02 + dx, 2.86, 0.36], .018, .018, 5);
  for (const s of both) ball('glow:#fff2c9', 0.02 + s * .34, 2.80, 0.42, .05, .035, .05, 5);
  // Two tilted black diamond placards with pale green eye lenses.
  for (const [cx, cy, sz] of [[-0.64, 4.36, .21], [0.2, 4.5, .23]]) {
    const z = 0.22;
    q('#1c2330', [cx, cy + sz, z], [cx + sz, cy, z], [cx, cy - sz, z], [cx - sz, cy, z]);
    q('#111722', [cx, cy + sz * .82, z + .006], [cx + sz * .82, cy, z + .006], [cx, cy - sz * .82, z + .006], [cx - sz * .82, cy, z + .006]);
    ball('glow:#d7e0aa', cx - .075, cy + .02, z + .018, .055, .06, .02, 6);
    ball('glow:#d7e0aa', cx + .075, cy + .02, z + .018, .055, .06, .02, 6);
    for (let k = 0; k < 3; k++) box('#c5c7bd', cx - .02 + k * .025, cy - .11, z + .012, 0.012, 0.035, 0.012);
    rod('metal:#2a2d33', [cx + .37, cy - .37, 0.03], [cx + .03, cy - .04, 0.2], .02, .02, 5);
    rod('metal:#2a2d33', [cx - .25, cy - .44, 0.03], [cx - .05, cy - .06, 0.2], .018, .018, 5);
  }
  // Refah Bank ground-floor bay on the right.
  box('metal:#d5d8da', 2.675, 0, 0.025, 2.85, 4.15, 0.055);
  box('metal:#2a6bb5', 2.675, 2.62, 0.055, 2.85, 0.5, 0.04);
  sign(2.675, 2.87, 0.078, 2.5, 0.34, '', 'www.refah.bank', '#2a6bb5', '#f4f7ff', 0);
  // Big blue curved Refah emblem above the fascia.
  const lx = 2.45, ly = 3.65, lz = 0.085;
  for (let i = 0; i < 12; i++) {
    const a = -0.7 + i * (5.0 / 12), b = -0.7 + (i + 1) * (5.0 / 12);
    rod('metal:#2b5fa8', [lx + .43 * cos(a), ly + .43 * sin(a)*0.78, lz],
      [lx + .43 * cos(b), ly + .43 * sin(b)*0.78, lz], .105, .105, 7);
  }
  rod('metal:#2b5fa8', [lx - .12, ly - .38, lz], [lx - .12, ly + .14, lz], .095, .095, 7);
  ball('metal:#2b5fa8', lx + .47, ly - .36, lz, .15, .14, .06, 8);
  // Bank window, frame and shutter strips below the fascia.
  box('glass:#3e4d58', 2.55, 0.82, 0.055, 2.0, 1.62, 0.03);
  box('metal:#8c9399', 2.55, 0.72, 0.06, 2.1, 0.1, 0.06);
  box('metal:#8c9399', 2.55, 2.44, 0.06, 2.1, 0.09, 0.06);
  for (const s of both) box('metal:#8c9399', 2.55 + s * 1.0, 0.76, 0.06, 0.09, 1.72, 0.06);
  box('metal:#aeb4b8', 1.53, 0.1, 0.065, 0.36, 2.32, 0.04);
  for (let k = 0; k < 9; k++) box('metal:#8c9399', 1.53, 0.16 + k * .25, 0.085, 0.34, 0.035, 0.02);
}
