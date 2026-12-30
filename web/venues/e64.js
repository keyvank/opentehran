// Verified on Balad listing 4NVuHJ6AE3s0UN (photos 1003049 interior stair/gold screen,
// 1003048 piano/pizza; page also shows @romancecafe address No. 854) and CafeYab
// guide/cafe-romance (same Enqelab/Abivard No. 854 address): official green-wall
// veranda photo 2--515, old curtained room 7--215, teal wall poster photo 11--87.
export const venue = {
  name: 'Cafe Romance', fa: 'کافه رومنس',
  photos: ['https://balad.ir/p/4NVuHJ6AE3s0UN/gallery', 'https://www.cafeyab.com/guide/cafe-romance'],
  observed: 'Cafe Romance / خانه فرهنگ رومنس, Enqelab St at Abivard corner, No. 854 (Balad pin Nofel Loshato/Khark service road, 20 m from roster; phone 021-66762352 and instagram romancecafe). Photographed architecture: dark emerald-green plaster walls, pale exposed-brick pilasters, ornate laser-cut ochre-gold metal screen right of a black steel doorway, four worn red-brown stone steps with pale stone treads rising to dark herringbone parquet, upright dark mahogany piano, bentwood chairs, round dark-wood pedestal tables, white-framed pictures with red/ochre art, white ceiling with small pendant lamps and a dark chandelier; veranda/green wall with ochre geometric tile dado, grey brick paving, pots of purple-green succulents, framed prints, brass wall sconce.',
  estimated: 'Only interior and veranda views exist, so the street facade is understated (dark steel portal plus sign) and the veranda is folded into the lower entry bay; full plan depth, ceiling height, stair rise (four 14 cm steps), exact furniture layout, unseen rear corners, wall art lettering and exterior glazing are inferred from the photos. Dimensions from table, piano and chair sizes.',
  width: 7.4, depth: 9.8, entry: -0.73,
  eye: [-0.73, -0.85, 0.03], aim: [-0.55, -5.35],
  solids: [
    [-3.64,-4.9,.06,4.9],[3.64,-4.9,.06,4.9],[0,-9.74,3.7,.06],
    [-2.85,-.06,.85,.06],[-2.03,-.08,.09,.1],[.62,-.08,.09,.1],
    [2.15,-.55,1.43,.05],[2.15,-9.38,.75,.27],[2.15,-8.25,.45,.19],
    [-2.55,-5.1,.43,.43],[2.42,-4.95,.43,.43],[-2.3,-7.65,.43,.43],[.95,-6.35,.43,.43],
    [3.05,-1.95,.25,.25],[2.72,-1.65,.17,.17],
  ],
};

const S = Math.sin, C = Math.cos, PI = Math.PI, both = [-1, 1];
const green = 'plaster:#144639', greenDark = 'plaster:#0d3228', white = 'plaster:#eee8dc';
const gold = 'metal:#c48a2d', gold2 = 'metal:#b07723', gold3 = 'metal:#d49a36';
const darkMetal = 'metal:#1c211f', mahog = 'wood:#421a14', mahog2 = 'wood:#2c0f0c';
const oak = 'wood:#6a3d1f', oakDark = 'wood:#4b2914', chairWood = 'wood:#8a5a2f';
const stoneRed = 'stone:#7d5442', stonePale = 'stone:#d3cabd', stoneGrey = 'stone:#75787a';
const brick = 'brick:#c8b08c', tile = 'tile:#d8c39a', glow = 'glow:#ffe2a2';

export function draw(b, sign) {
  const box = b.box.bind(b), quad = b.quad.bind(b), rod = b.rod.bind(b);
  const base = 0.56, top = 3.36, zR = -3.35;

  // Slab, outer shell and ceiling (interior 7.16 x 9.56 m).
  box('concrete:#403d39', 0, -0.15, -4.9, 7.4, 0.15, 9.8);
  box(green, -3.64, 0, -4.9, 0.12, top, 9.8);
  box(green, 3.64, 0, -4.9, 0.12, top, 9.8);
  box(green, 0, 0, -9.74, 7.4, top, 0.12);
  box(darkMetal, -2.84, 0, -0.06, 1.48, 2.88, 0.12);
  box(darkMetal, 0, 2.86, -0.06, 7.4, 0.53, 0.12);
  box(darkMetal, -2.03, 0, -0.09, 0.16, 2.88, 0.16);
  box(darkMetal, 0.62, 0, -0.09, 0.16, 3.16, 0.16);
  box(white, 0, top, -4.9, 7.16, 0.1, 9.56);
  box('plaster:#dbd3c2', 0, top - 0.16, -9.63, 7.16, 0.16, 0.07);
  box('plaster:#dbd3c2', -3.54, top - 0.16, -4.9, 0.07, 0.16, 9.56);
  box('plaster:#dbd3c2', 3.54, top - 0.16, -4.9, 0.07, 0.16, 9.56);
  sign(-0.73, 3.13, 0.02, 2.45, 0.44, 'کافه رومنس', 'Café Romance', '#161e1b', '#e5b669', 0);

  // Lower veranda/entry floor: grey rectangular stone pavers with dark joints.
  box('stone:#4d4b49', 0, 0, -2.25, 7.16, 0.004, 4.5);
  const greys = ['stone:#7d8182', 'stone:#727678', 'stone:#898d8c', 'stone:#686b6d', 'stone:#80817c'];
  for (let r = 0; r < 9; r++) {
    const z = -0.15 - r * 0.235;
    for (let c = 0; c < 23; c++) {
      const x = -3.46 + c * 0.31 + (r % 2 ? 0.15 : 0);
      if (x > 3.46) continue;
      const key = greys[(r * 7 + c * 3 + r * c) % 5];
      quad(key, [x - 0.135, 0.008, z - 0.092], [x + 0.135, 0.008, z - 0.092],
        [x + 0.135, 0.008, z + 0.092], [x - 0.135, 0.008, z + 0.092]);
    }
  }

  // Veranda walls: tile dado with hand-painted zigzag/diamond motifs and brick piers.
  for (const s of both) {
    const xw = s * 3.555;
    box(tile, xw, 0.01, -1.02, 0.055, 0.5, 2.0);
    box('tile:#a98c60', xw, 0.51, -1.02, 0.07, 0.045, 2.02);
    box('wood:#5a3a24', xw, 0.555, -1.02, 0.08, 0.035, 2.04);
    for (let k = 0; k < 8; k++) {
      const z = -0.16 - k * 0.255, x = s * 3.52;
      const c1 = k % 2 ? 'tile:#265044' : 'tile:#63412b';
      quad(c1, [x, 0.42, z], [x, 0.29, z + 0.095], [x, 0.16, z], [x, 0.29, z - 0.095]);
      quad('tile:#8b6b43', [x, 0.49, z - 0.06], [x, 0.48, z + 0.06], [x, 0.43, z + 0.06], [x, 0.43, z - 0.06]);
      quad('tile:#c1a578', [x - s * 0.001, 0.12, z - 0.055], [x - s * 0.001, 0.12, z + 0.055],
        [x - s * 0.001, 0.055, z + 0.055], [x - s * 0.001, 0.055, z - 0.055]);
    }
    box(brick, s * 3.57, 0, -1.48, 0.17, top, 0.56);
    box(greenDark, s * 3.53, 0.0, -0.02, 0.1, 0.14, 0.25);
  }
  // Veranda framed prints.
  box('wood:#6b4528', -3.55, 1.55, -0.45, 0.06, 0.68, 0.52);
  box('wood:#6b4528', 3.55, 1.55, -0.48, 0.06, 0.68, 0.52);
  box('plaster:#d9d0bb', -3.515, 1.59, -0.45, 0.025, 0.60, 0.44);
  box('plaster:#d9d0bb', 3.515, 1.59, -0.48, 0.025, 0.60, 0.44);
  quad('metal:#b7add0', [-3.50, 1.67, -0.62], [-3.50, 1.67, -0.28], [-3.50, 2.11, -0.28], [-3.50, 2.11, -0.62]);
  quad('metal:#b7add0', [3.50, 1.67, -0.65], [3.50, 1.67, -0.31], [3.50, 2.11, -0.31], [3.50, 2.11, -0.65]);
  quad('metal:#6e5648', [-3.495, 1.75, -0.54], [-3.495, 1.75, -0.36], [-3.495, 2.03, -0.36], [-3.495, 2.03, -0.54]);
  quad('metal:#6e5648', [3.495, 1.75, -0.58], [3.495, 1.75, -0.38], [3.495, 2.03, -0.38], [3.495, 2.03, -0.58]);

  // Ornate laser-cut ochre-gold screen filling the right bay (x 0.75..3.54).
  const sx0 = 0.75, sx1 = 3.54, sz = -0.55;
  box(gold2, sx0, 0, sz, 0.08, 3.16, 0.055);
  box(gold2, sx1, 0, sz, 0.08, 3.16, 0.055);
  box(gold2, (sx0 + sx1) / 2, 0.0, sz, sx1 - sx0, 0.08, 0.055);
  box(gold2, (sx0 + sx1) / 2, 3.08, sz, sx1 - sx0, 0.08, 0.055);
  for (let row = 0; row < 5; row++) for (let col = 0; col < 3; col++) {
    const cx = 1.22 + col * 0.83, cy = 0.38 + row * 0.6;
    const dir = (row + col) % 2 ? 1 : -1;
    const stem = [];
    for (let k = 0; k < 5; k++) {
      const u = k / 4;
      stem.push([cx + (u - 0.5) * 0.68 + dir * 0.05 * S(u * 5 + row),
        cy + (u - 0.5) * 0.46 + 0.08 * S(u * PI * 2 + col), sz]);
    }
    for (let k = 0; k < 4; k++) rod(gold3, stem[k], stem[k + 1], 0.018, 0.015, 5);
    for (const q of [-1, 1]) {
      const lx = cx + q * 0.14 * dir, ly = cy + q * 0.10;
      const rot = q * dir * 0.62, rx = 0.095, ry = 0.215;
      const pts = [];
      for (let k = 0; k < 9; k++) {
        const a = k * PI / 4;
        const ex = rx * C(a), ey = ry * S(a) * (0.72 + 0.28 * C(a));
        pts.push([lx + ex * C(rot) - ey * S(rot), ly + ex * S(rot) + ey * C(rot), sz + 0.004]);
      }
      for (let k = 0; k < 8; k++) rod(k % 2 ? gold : gold2, pts[k], pts[k + 1], 0.015, 0.013, 5);
      b.ball(gold, lx + 0.03 * dir, ly - 0.12 * q, sz, 0.028, 0.075, 0.014, 6);
      b.ball(gold3, lx - 0.025 * dir, ly + 0.15 * q, sz, 0.022, 0.055, 0.012, 6);
    }
    b.ball(gold2, cx - dir * 0.27, cy - 0.18, sz, 0.035, 0.06, 0.014, 6);
    b.ball(gold3, cx + dir * 0.30, cy + 0.21, sz, 0.03, 0.08, 0.014, 6);
  }

  // Four worn red-brown stone steps with pale stone treads up to the parquet room.
  for (let k = 0; k < 4; k++) {
    const zf = -1.95 - k * 0.35, t = (k + 1) * 0.14, len = zf - zR, zc = (zf + zR) / 2;
    box(stoneRed, -0.75, 0, zc, 2.5, t - 0.028, len);
    box(stonePale, -0.75, t - 0.028, zc, 2.52, 0.028, len + 0.02);
    box('stone:#5e4438', -0.75, t - 0.05, zf - 0.01, 2.54, 0.035, 0.055);
  }
  // Dark steel handrail edge on the stair side, as in the entrance photo.
  rod(darkMetal, [0.52, 0.32, -1.9], [0.52, 0.92, -3.36], 0.016, 0.014, 6);
  rod(darkMetal, [0.52, 0.0, -1.95], [0.52, 0.32, -1.9], 0.014, 0.014, 5);
  rod(darkMetal, [0.52, 0.56, -3.3], [0.52, 0.92, -3.36], 0.014, 0.014, 5);

  // Upper floor platform and chevron/herringbone oak parquet.
  box('stone:#5b4637', 0, 0, (zR - 9.68) / 2, 7.16, base, 9.68 + zR);
  const parquet = ['#6b4324', '#5b361c', '#744a28', '#633c20', '#553219'];
  for (let r = 0; r < 36; r++) {
    const z0 = zR + 0.004 - r * 0.1758;
    const shift = (r % 2 ? 0.09 : -0.09);
    for (let c = 0; c < 40; c++) {
      const x0 = -3.58 + c * 0.179;
      const x1 = Math.min(x0 + 0.179, 3.58);
      if (x0 >= 3.58) continue;
      const y = base + 0.003;
      quad('wood:' + parquet[(r * 5 + c * 3 + r * c) % 5],
        [x0, y, z0], [x1, y, z0], [x1 + shift, y, z0 - 0.174], [x0 + shift, y, z0 - 0.174]);
    }
  }

  // Framed pictures: rear wall facing +Z and right wall facing -X.
  function frameZ(x, y, w, h, art, mat) {
    box('plaster:#e9e2d1', x, y - h / 2, -9.655, w, h, 0.045);
    box(mat, x, y - (h - 0.08) / 2, -9.64, w - 0.08, h - 0.08, 0.025);
    quad(art, [x - w * 0.27, y - h * 0.27, -9.626], [x + w * 0.27, y - h * 0.27, -9.626],
      [x + w * 0.27, y + h * 0.27, -9.626], [x - w * 0.27, y + h * 0.27, -9.626]);
    box('#2f2622', x - w * 0.16, y - h * 0.18, -9.622, w * 0.17, h * 0.36, 0.006);
    box('#b8a88c', x + w * 0.11, y - h * 0.23, -9.622, w * 0.16, h * 0.2, 0.006);
  }
  function frameX(x, z, y, h, w, art, mat) {
    box('plaster:#e9e2d1', 3.55, y - h / 2, z, 0.06, h, w);
    box(mat, 3.512, y - (h - 0.08) / 2, z, 0.028, h - 0.08, w - 0.08);
    quad(art, [3.496, y - h * 0.27, z - w * 0.27], [3.496, y - h * 0.27, z + w * 0.27],
      [3.496, y + h * 0.27, z + w * 0.27], [3.496, y + h * 0.27, z - w * 0.27]);
    box('#3e2d24', 3.494, y - h * 0.17, z - w * 0.08, 0.008, h * 0.34, w * 0.17);
    box('#c7b592', 3.494, y - h * 0.22, z + w * 0.12, 0.008, h * 0.18, w * 0.14);
  }
  // Upper room wainscot shadow line, brick pilasters and framed artwork.
  box('wood:#3a2316', 0, base, -9.67, 7.16, 0.085, 0.04);
  box('wood:#3a2316', -3.57, base, -6.51, 0.04, 0.085, 6.3);
  box('wood:#3a2316', 3.57, base, -6.51, 0.04, 0.085, 6.3);
  box(brick, -0.75, base, -9.61, 0.56, top - base - 0.02, 0.15);
  box(brick, -0.75, base, -9.6, 0.61, 0.16, 0.19);
  box(brick, -3.525, base, -7.05, 0.11, 2.72, 0.45);
  frameZ(-2.65, 2.28, 0.56, 0.72, '#8f2f26', '#efe7d5');
  frameZ(-1.72, 2.28, 0.56, 0.72, '#b8863f', '#efe7d5');
  frameZ(0.35, 2.25, 0.52, 0.66, '#493a31', '#efe7d5');
  frameX(3.53, -5.06, 2.2, 0.74, 0.62, '#4d2b20', '#d6c9ae');
  // Brass wall sconce with glowing shade near the framed poster.
  box('metal:#a67938', 3.55, 2.72, -4.56, 0.06, 0.16, 0.11);
  rod('metal:#a67938', [3.51, 2.74, -4.56], [3.39, 2.82, -4.56], 0.015, 0.015, 6);
  b.lathe('glow:#ffe4ac', 3.34, -4.56, 2.84, [[0.055, 0], [0.095, 0.14], [0.085, 0.19], [0, 0.21]], 12);

  // Ceiling pendants, cords and a compact dark chandelier.
  for (const [x, z] of [[-2.45, -4.35], [1.95, -4.35], [-2.2, -7.35], [1.35, -7.25], [-1.05, -2.75]]) {
    rod(darkMetal, [x, top, z], [x, 2.92, z], 0.009, 0.009, 5);
    b.lathe('metal:#2e4d3f', x, z, 2.74, [[0.028, 0.18], [0.12, 0.11], [0.15, 0.03], [0.13, 0]], 12);
    b.ball(glow, x, 2.71, z, 0.058, 0.075, 0.058, 8);
  }
  const chX = -0.15, chZ = -5.95, chY = 2.74;
  rod(darkMetal, [chX, top, chZ], [chX, chY + 0.2, chZ], 0.015, 0.012, 6);
  b.lathe('metal:#3d352a', chX, chZ, chY - 0.1, [[0.03, 0], [0.08, 0.12], [0.05, 0.24], [0.012, 0.32]], 10);
  for (let k = 0; k < 6; k++) {
    const a = k * PI / 3, cx = chX + C(a) * 0.38, cz = chZ + S(a) * 0.38;
    rod('metal:#3d352a', [chX, chY + 0.05, chZ], [cx, chY - 0.07, cz], 0.016, 0.011, 5);
    rod('metal:#3d352a', [cx, chY - 0.07, cz], [cx, chY + 0.10, cz], 0.019, 0.017, 6);
    b.lathe('plaster:#f0e2c2', cx, cz, chY + 0.12, [[0.027, 0], [0.03, 0.13]], 8);
    b.ball(glow, cx, chY + 0.305, cz, 0.035, 0.065, 0.035, 8);
  }

  // Upright dark mahogany piano against the rear wall, with keys, desk, pedals and bench.
  const px = 2.18, pz = -9.36, b0 = base;
  box(mahog, px, b0, pz, 1.46, 1.15, 0.46);
  box(mahog2, px, b0 + 1.13, pz - 0.02, 1.58, 0.09, 0.56);
  box('wood:#57241b', px, b0 + 0.46, pz + 0.245, 1.30, 0.48, 0.06);
  box(mahog, px, b0 + 0.66, pz + 0.41, 1.42, 0.09, 0.34);
  box('wood:#23100d', px, b0 + 0.75, pz + 0.31, 1.30, 0.025, 0.075);
  box('plaster:#f3ecd8', px, b0 + 0.752, pz + 0.405, 1.28, 0.028, 0.145);
  for (let k = 0; k < 21; k++) {
    const x = px - 0.60 + k * 0.06, black = [1, 2, 4, 5, 6].includes(k % 7);
    if (!black) {
      box('plaster:#fbf6e8', x, b0 + 0.782, pz + 0.49, 0.05, 0.006, 0.085);
      box('plaster:#fbf6e8', x, b0 + 0.782, pz + 0.37, 0.05, 0.006, 0.065);
    } else box('wood:#1c1210', x + 0.015, b0 + 0.788, pz + 0.405, 0.028, 0.024, 0.085);
  }
  box(mahog2, px, b0 + 0.90, pz + 0.25, 0.94, 0.32, 0.04);
  box('plaster:#e8dfc8', px, b0 + 0.94, pz + 0.275, 0.48, 0.22, 0.012);
  for (const s of both) {
    b.lathe(mahog, px + s * 0.61, pz + 0.47, b0, [[0.055, 0], [0.045, 0.18], [0.065, 0.32], [0.035, 0.46], [0.045, 0.64]], 9);
    b.lathe('metal:#8f692b', px + s * 0.13, pz + 0.57, b0 + 0.08, [[0.02, 0], [0.022, 0.02], [0.035, 0.12], [0.055, 0.16]], 7);
  }
  box('metal:#8f692b', px, b0 + 0.10, pz + 0.64, 0.26, 0.025, 0.15);
  // Bench.
  box('wood:#57241b', px, b0 + 0.39, -8.22, 0.92, 0.07, 0.36);
  box('fabric:#163c33', px, b0 + 0.46, -8.22, 0.84, 0.055, 0.31);
  for (const sx of [-1, 1]) for (const sz of [-1, 1])
    rod(mahog, [px + sx * 0.38, b0, -8.22 + sz * 0.14], [px + sx * 0.34, b0 + 0.39, -8.22 + sz * 0.12], 0.028, 0.022, 6);

  // Bentwood chairs and round turned-pedestal tables.
  function chair(x, z, rot, wood) {
    const c = C(rot), s = S(rot);
    const p = (u, h, v) => [x + u * c + v * s, base + h, z - u * s + v * c];
    for (const i of both) for (const j of both)
      rod(wood, p(0.165 * i, 0, 0.155 * j), p(0.135 * i, 0.42, 0.13 * j), 0.019, 0.024, 6);
    b.disc(wood, x, z, base + 0.415, 0.205, 0.205, 0.045, 14);
    const arc = [];
    for (let k = 0; k < 9; k++) {
      const a = -1.16 + 2.32 * k / 8;
      arc.push(p(0.225 * S(a), 0.5 + 0.42 * C(a * 0.92), -0.19 - 0.055 * C(a)));
    }
    for (let k = 0; k < 8; k++) rod(wood, arc[k], arc[k + 1], 0.021, 0.019, 6);
    rod(wood, p(-0.21, 0.44, -0.16), arc[0], 0.018, 0.02, 6);
    rod(wood, p(0.21, 0.44, -0.16), arc[8], 0.018, 0.02, 6);
    rod(wood, p(0, 0.45, -0.16), arc[4], 0.016, 0.015, 5);
    for (const q of [-1, 1]) rod(wood, p(q * 0.10, 0.45, -0.165), arc[4 + q * 2], 0.013, 0.012, 5);
  }
  function table(x, z, r, wood) {
    b.disc('wood:#3e2313', x, z, base, 0.27, 0.27, 0.055, 14);
    b.lathe(mahog, x, z, base + 0.03, [[0.105, 0], [0.072, 0.08], [0.098, 0.15], [0.052, 0.25], [0.062, 0.36], [0.046, 0.54], [0.082, 0.63], [0.06, 0.69]], 14);
    b.disc(wood, x, z, base + 0.70, r, r, 0.045, 24);
    b.disc('wood:#422413', x, z, base + 0.695, r * 0.93, r * 0.93, 0.018, 24);
  }
  const woodA = 'wood:#6d3e20', woodB = 'wood:#59311a';
  // Front-left table, two chairs, cups and small brass planter.
  table(-2.55, -5.1, 0.4, woodA);
  chair(-2.55, -4.45, PI, chairWood); chair(-2.55, -5.75, 0, 'wood:#7b4a28');
  const tt = base + 0.745;
  b.disc('plaster:#eee8dc', -2.38, -5.0, tt, 0.115, 0.115, 0.012, 16);
  b.lathe('plaster:#f5f1e8', -2.38, -5.0, tt + 0.01, [[0.045, 0], [0.05, 0.085], [0.046, 0.095], [0.04, 0.095]], 12);
  b.lathe('metal:#a5682c', -2.74, -5.22, tt, [[0.06, 0], [0.066, 0.13], [0.06, 0.14]], 10);
  for (let k = 0; k < 7; k++) {
    const a = k * 2.1;
    rod(k % 2 ? '#7d8a53' : '#5e7243', [-2.74, tt + 0.12, -5.22],
      [-2.74 + 0.09 * C(a), tt + 0.28 + 0.04 * (k % 3), -5.22 + 0.09 * S(a)], 0.013, 0.004, 4);
  }
  // Right-front table with pizza, plate, mug; chairs turned toward the room.
  table(2.42, -4.95, 0.42, woodA);
  chair(2.42, -4.27, PI, chairWood); chair(1.74, -5.28, -PI / 2, 'wood:#7b4a28');
  b.disc('plaster:#f1ede2', 2.42, -4.95, tt, 0.255, 0.255, 0.016, 24);
  b.disc('#d39b54', 2.42, -4.95, tt + 0.017, 0.215, 0.215, 0.025, 22);
  b.disc('#ecd79b', 2.42, -4.95, tt + 0.038, 0.185, 0.185, 0.012, 22);
  for (let k = 0; k < 14; k++) {
    const a = k * 2.31, r = 0.045 + 0.1 * ((k * 7) % 9) / 9;
    b.disc(k % 3 ? '#a83c2b' : '#b84a2c', 2.42 + C(a) * r, -4.95 + S(a) * r, tt + 0.048, 0.027, 0.025, 0.007, 6);
  }
  for (let k = 0; k < 10; k++) {
    const a = k * 1.7 + 0.5, r = 0.06 + 0.1 * ((k * 5) % 7) / 7;
    b.disc('#5c8a3d', 2.42 + C(a) * r, -4.95 + S(a) * r, tt + 0.05, 0.018, 0.014, 0.006, 5);
  }
  // Rear-left and center-right tables.
  table(-2.3, -7.65, 0.4, woodB);
  chair(-2.3, -7.0, PI, chairWood); chair(-2.3, -8.3, 0, 'wood:#7a4a27');
  b.lathe('plaster:#f2eee5', -2.12, -7.6, tt, [[0.043, 0], [0.047, 0.08], [0.042, 0.09]], 10);
  table(0.95, -6.35, 0.4, woodA);
  chair(0.95, -5.68, PI, 'wood:#7b4a28'); chair(1.56, -6.68, -PI / 2, chairWood);
  b.disc('wood:#6b3e21', 0.95, -6.35, tt, 0.13, 0.13, 0.02, 14);
  b.disc('plaster:#f3efe4', 0.95, -6.35, tt + 0.021, 0.105, 0.105, 0.01, 14);
  // Loose bentwood chair near the piano and one by the left wall.
  chair(1.25, -8.4, -0.5, chairWood);
  chair(-3.02, -3.95, PI / 2, 'wood:#70421f');

  // Succulent pots along the right veranda edge and one at the stair foot.
  function succulent(x, z, y0, sc, palette) {
    b.lathe('stone:#b88a62', x, z, 0, [[0.12 * sc, 0.01], [0.16 * sc, 0.16 * sc], [0.18 * sc, 0.27 * sc], [0.165 * sc, 0.28 * sc]], 12);
    b.disc('stone:#3d3026', x, z, 0.275 * sc, 0.15 * sc, 0.15 * sc, 0.015, 12);
    const cy = y0 + 0.29 * sc;
    for (let k = 0; k < 13; k++) {
      const a = k * 2.39996, tilt = 0.35 + (k % 4) * 0.22;
      const len = (0.25 + 0.12 * ((k * 5) % 4) / 3) * sc;
      const tip = [x + C(a) * S(tilt) * len, cy + C(tilt) * len * 0.9, z + S(a) * S(tilt) * len];
      rod(palette[k % palette.length], [x + C(a) * 0.025 * sc, cy, z + S(a) * 0.025 * sc], tip, 0.018 * sc, 0.004 * sc, 5);
      if (k % 3 === 0) {
        const mid = [(x + tip[0]) / 2, (cy + tip[1]) / 2, (z + tip[2]) / 2];
        b.ball(palette[(k + 1) % palette.length], mid[0] + C(a + 1) * 0.05 * sc, mid[1] + 0.02, mid[2] + S(a + 1) * 0.05 * sc, 0.04 * sc, 0.035 * sc, 0.03 * sc, 5);
      }
    }
  }
  succulent(3.05, -1.95, 0, 1.15, ['#6d5a80', '#7c8d57', '#526c42', '#8b9b68']);
  succulent(2.72, -1.63, 0, 0.72, ['#7b6188', '#8fa064', '#58774a']);
  succulent(3.3, -1.35, 0, 0.62, ['#5e6f49', '#8d9e6e', '#6c5a7d']);
  succulent(-2.55, -1.85, 0, 0.7, ['#708758', '#918e57', '#5b7047']);
}
