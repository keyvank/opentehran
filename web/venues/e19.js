// Kootah Ghamatan Cafe / Cafe Nanism, branch 2, Enghelab/Fakhrabadi, Tehran.
// Reconstructed from Balad branch listing 2UJ3HEq9OtXSNt photos 0,1,5,14
// (architecture) and 9,10,12,13 (bar/food/drinks); see target/refs/e19.
export const venue = {
  name: 'Kootah Ghamatan Cafe (Cafe Nanism, Branch 2)',
  fa: 'کافه رستوران کوتاه قامتان شعبه دو',
  photos: [
    'https://balad.ir/p/2UJ3HEq9OtXSNt/gallery', // viewed 15 photos; architecture IDs 2250456 (0), 2250455 (1), 2250450 (5), 2250440 (14), bar 2250446 (9)
  ],
  observed: 'Exact branch 2 listing 2UJ3HEq9OtXSNt at 35.70076,51.396003, 8 m from roster pin, address تهران، انقلاب، خ. جمهوری اسلامی، خ. فخر رازی. Same listing carries Instagram Cafenanisma02 and photos of the current Cafe Nanism, while the entrance canopy still reads کافه رستوران کوتاه قامتان beside Cafe nanism lettering. Interior panorama/interior: large cream-marble tiled hall, square brick columns on pale stone bases with cream inset panels and white tiered capitals, white ceiling with repeated octagonal recessed coves, bronze/light medallions and many downlights. Raised side platforms under brick arcade arches, Persian red rugs with cream/navy medallions, patterned terracotta cushions and bolsters, diamond tile frieze, red pleated curtains in white-framed wall windows, AC units, low white stone planters with blue mosaic tops and small potted plants. Glossy black square tables with burgundy velvet high-back chairs, black tissue boxes. Frontage: artificial green plant wall with pink neon Coffee script and cup outline, vertical wood-slat strip, dark-framed glass door with black/gold Greek-key mat, deep purple canopy painted with yellow sun disc, purple dervish/hookah and fish plus Persian and Cafe nanism lettering.',
  estimated: 'Balad photos show the venue after its Cafe Nanism rebrand while the old Kootah Ghamatan canopy lettering remains; both belong to this exact listing/branch. Full plan depth, rear service bar, ceiling cove count, exact column grid and the direct door-to-hall connection are compressed/inferred from overlapping views. The photographed courtyard terrace (stone grid with moss joints, red basket chairs, umbrella, world map and graffiti) is omitted because the interior/frontage plan is prioritised; people, food and loose clutter are omitted.',
  width: 11.6, depth: 13.6, entry: 3.6,
  eye: [3.2, -1.0, -0.03], aim: [-0.65, -7.6],
  solids: [
    [-5.72, -6.8, .12, 6.8], [5.72, -6.8, .12, 6.8], [0, -13.52, 5.8, .12],
    [-1.475, -.08, 4.325, .12], [5.075, -.08, .725, .12],
    [-4.93, -6.5, .84, 5.7], [4.93, -6.5, .84, 5.7],
    [-2.8, -4.2, .32, .32], [2.8, -4.2, .32, .32],
    [-2.8, -7.6, .32, .32], [2.8, -7.6, .32, .32],
    [-2.8, -11, .32, .32], [2.8, -11, .32, .32],
    [1.3, -2.5, 1, 1], [-1.5, -2.55, 1, 1],
    [-.8, -5.95, 1, 1], [1.7, -5.95, 1, 1],
    [-1.4, -9.05, 1, 1], [1.25, -9.05, 1, 1], [0, -11.25, 1, 1],
    [.2, -4.05, .42, .42], [.05, -7.45, .38, .38],
    [-3.5, -.9, .25, .25], [3.65, -12.1, .25, .25],
    [0, -12.9, 2.45, .46],
  ],
};

export function draw(b, sign) {
  const { sin, cos, PI, abs } = Math;
  const box = (k, x, y, z, w, h, d) => b.box(k, x, y, z, w, h, d);
  const q = (k, A, B, C, D) => b.quad(k, A, B, C, D);
  const rod = (k, A, B, r, r2 = r, n = 5) => b.rod(k, A, B, r, r2, n);
  const panel = (k, x, y, z, w, h) => q(k, [x - w / 2, y, z], [x + w / 2, y, z], [x + w / 2, y + h, z], [x - w / 2, y + h, z]);
  const local = (x, z, rot) => {
    const c = cos(rot), s = sin(rot);
    return (u, v, h) => [x + u * c - v * s, h, z + u * s + v * c];
  };
  function obox(k, p, u0, u1, v0, v1, y0, y1) {
    const a = p(u0, v0, y0), bb = p(u1, v0, y0), c = p(u1, v1, y0), d = p(u0, v1, y0);
    const A = p(u0, v0, y1), B = p(u1, v0, y1), C = p(u1, v1, y1), D = p(u0, v1, y1);
    q(k, a, bb, c, d); q(k, A, B, C, D); q(k, a, bb, B, A);
    q(k, d, c, C, D); q(k, a, d, D, A); q(k, bb, c, C, B);
  }
  const brick = 'brick:#8c3a2e', stone = 'stone:#d9cbaa', stoneL = 'stone:#eee3cc';
  const plaster = 'plaster:#f1ebdd', white = 'plaster:#faf7ef', cream = 'plaster:#e4d6bd';
  const tileT = 'tile:#2e7f8e', tileN = 'tile:#1d4962', tileR = 'tile:#9c4c36';
  const velvet = 'fabric:#6b1f37', velvetL = 'fabric:#8b304e', velvetD = 'fabric:#4c1428';
  const curtain = 'fabric:#7a1730', curtainL = 'fabric:#a12644', curtainD = 'fabric:#551023';
  const cush = ['fabric:#8b3a31', 'fabric:#7a2c2c', 'fabric:#9b4939'];
  const rugBase = 'fabric:#7a252d', rugNavy = 'fabric:#232e47', rugCream = 'fabric:#d9c49e';
  const darkWood = 'wood:#251716', black = 'metal:#151317', bronze = 'metal:#5b4f42', gold = 'metal:#c8a25c';
  const glow = 'glow:#fff1c9';

  // Slab, marble tile grid and threshold mat.
  box('stone:#b5aa94', 0, -.16, -6.8, 11.6, .16, 13.6);
  b.floor('stone:#c9b998', 0, -6.8, 11.2, 13.2, .008);
  const cols = 12, rows = 15, tw = 11.1 / cols, td = 13.1 / rows;
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const key = ['stone:#e8dcc4', 'stone:#e1d3b6', 'stone:#dccdaf', 'stone:#e5d7bd'][(i * 7 + j * 3) % 4];
    b.floor(key, -5.55 + (i + .5) * tw, -.25 - (j + .5) * td, tw - .024, td - .024, .011);
  }
  box('#141317', 3.6, .014, -.78, .88, .022, .64);
  for (const [x, z, w, d] of [[3.6, -.49, .84, .025], [3.6, -1.07, .84, .025], [3.19, -.78, .025, .58], [4.01, -.78, .025, .58]])
    box(gold, x, .036, z, w, .004, d);

  // Envelope cavity walls: brick dado, plaster above; front/rear walls.
  for (const s of [-1, 1]) {
    box(brick, s * 5.72, 0, -6.8, .16, 2.15, 13.6);
    box(plaster, s * 5.72, 2.15, -6.8, .16, 1.30, 13.6);
  }
  box(plaster, 0, 0, -13.52, 11.6, 3.45, .16);
  box(plaster, -1.475, 0, -.08, 8.65, 3.45, .16);
  box(plaster, 5.075, 0, -.08, 1.45, 3.45, .16);
  box(plaster, 3.6, 2.52, -.08, 1.5, .93, .16);

  // Door frame, glass leaves and hardware at the threshold.
  box('metal:#29282b', 2.89, 0, -.02, .09, 2.52, .15);
  box('metal:#29282b', 4.31, 0, -.02, .09, 2.52, .15);
  box('metal:#29282b', 3.6, 2.43, -.02, 1.5, .09, .15);
  box('metal:#29282b', 3.6, 0, -.02, .055, 2.43, .10);
  for (const x of [3.245, 3.955]) box('glass:#9cb9c1', x, .04, -.02, .66, 2.35, .025);
  for (const x of [3.48, 3.72]) rod('metal:#b9aca0', [x, .92, .06], [x, 1.34, .06], .018, .018, 5);

  // Front interior/exterior: green plant wall + wood-slat strip, canopy mural, neon.
  box('#234222', -1.625, 0, .04, 8.15, 2.62, .10);
  for (let i = 0; i < 70; i++) {
    const x = -5.62 + ((i * 37) % 100) / 100 * 7.95;
    const y = .10 + ((i * 53) % 100) / 100 * 2.38;
    box(['#2f5d2d', '#3d7338', '#234623', '#4d8544', '#5b8f48'][i % 5], x, y, .102 + .008 * (i % 3), .19, .12, .055);
  }
  box('wood:#6e4b31', 2.65, 0, .07, .40, 2.62, .08);
  for (let i = 0; i < 7; i++) box('wood:#4b3020', 2.47 + i * .06, 0, .115, .014, 2.62, .025);
  box('wood:#5a3926', 2.65, 2.58, .09, .46, .08, .13);
  // Purple entrance canopy with painted yellow sun, dervish, fish and lettering.
  box('#3a235c', -.6, 2.62, .19, 10.2, .84, .38);
  box('#2a1844', -.6, 2.61, .39, 10.2, .035, .04);
  b.ball('#e6a91e', -1.7, 3.05, .405, .275, .275, .022, 14);
  box('#4a2b7a', -1.7, 2.90, .43, .12, .19, .03);
  b.ball('#4a2b7a', -1.7, 3.14, .43, .078, .064, .024, 10);
  b.ball('#e3c9aa', -1.7, 3.075, .442, .042, .050, .016, 8);
  box('#e9dfd3', -1.7, 2.995, .448, .075, .075, .018);
  rod('#c8a25c', [-1.61, 3.0, .452], [-1.48, 3.08, .452], .010, .008, 4);
  rod('#9a4d32', [-1.48, 3.08, .452], [-1.42, 2.94, .452], .014, .020, 5);
  b.ball('#3d7fa6', -1.50, 3.19, .44, .050, .022, .012, 8);
  b.ball('#3d7fa6', -1.43, 3.05, .44, .055, .022, .012, 8);
  sign(-1.7, 3.365, .425, 2.1, .16, '', 'cafe nanism', 'transparent', '#f1a6cb', 0);
  sign(1.78, 2.94, .425, 4.5, .42, 'کافه رستوران کوتاه قامتان', '', 'transparent', '#f5efe2', 0);
  sign(-3.35, 1.77, .148, 1.5, .46, '', 'Coffee', 'transparent', '#ff4ac8', 0);
  // Neon cup outline and steam on the green wall.
  const neonY = 'glow:#ffcf5a', neonP = 'glow:#ff4ac8';
  box(neonY, -3.35, 2.235, .15, .96, .035, .035);
  box(neonY, -3.35, 2.275, .15, .56, .03, .03);
  rod(neonY, [-3.63, 2.28, .15], [-3.71, 2.57, .15], .022, .022, 5);
  rod(neonY, [-3.07, 2.28, .15], [-3.00, 2.57, .15], .022, .022, 5);
  rod(neonY, [-3.63, 2.57, .15], [-3.00, 2.57, .15], .022, .022, 5);
  rod(neonY, [-2.99, 2.43, .15], [-2.86, 2.48, .15], .018, .018, 4);
  rod(neonY, [-2.86, 2.48, .15], [-2.91, 2.36, .15], .018, .018, 4);
  rod(neonY, [-2.91, 2.36, .15], [-3.03, 2.34, .15], .018, .018, 4);
  for (const x of [-3.58, -3.35, -3.12]) {
    rod(neonP, [x, 2.64, .15], [x + .04, 2.74, .15], .018, .018, 4);
    rod(neonP, [x + .04, 2.74, .15], [x - .02, 2.85, .15], .018, .018, 4);
  }

  // Ceiling slab, beams, octagonal coves and downlights.
  box(white, 0, 3.40, -6.8, 11.2, .12, 13.2);
  for (const x of [-2.8, 2.8]) box(white, x, 3.12, -6.8, .34, .22, 13.2);
  for (const z of [-4.2, -7.6, -11.0]) box(white, 0, 3.112, z, 11.2, .21, .34);
  const covX = [-4.25, -1.42, 1.42, 4.25], covZ = [-2.15, -5.9, -9.3, -12.25];
  function cove(cx, cz) {
    const R1 = 1.12, R2 = 1.00, R3 = .84;
    const pt = (r, t, y) => [cx + r * cos(t), y, cz + r * sin(t)];
    for (let i = 0; i < 8; i++) {
      const t0 = i * PI / 4 + PI / 8, t1 = (i + 1) * PI / 4 + PI / 8;
      q('plaster:#e7dfd0', pt(R1, t0, 3.38), pt(R1, t1, 3.38), pt(R2, t1, 3.28), pt(R2, t0, 3.28));
      q('plaster:#f3efe5', pt(R2, t0, 3.28), pt(R2, t1, 3.28), pt(R3, t1, 3.28), pt(R3, t0, 3.28));
      q('plaster:#eae2d4', pt(R3, t0, 3.28), pt(R3, t1, 3.28), pt(R3, t1, 3.40), pt(R3, t0, 3.40));
    }
    b.disc(bronze, cx, cz, 3.375, .27, .27, .016, 12);
    b.disc(gold, cx, cz, 3.369, .18, .18, .008, 12);
    b.disc(glow, cx, cz, 3.365, .105, .105, .007, 10);
  }
  for (const cx of covX) for (const cz of covZ) cove(cx, cz);
  for (const x of [-5.2, -3.2, 0, 3.2, 5.2]) for (const z of [-1, -2.6, -4.2, -5.9, -7.6, -9.3, -11, -12.6]) {
    let near = false;
    for (const cx of covX) for (const cz of covZ) if (Math.hypot(x - cx, z - cz) < 1.27) near = true;
    if (near) continue;
    b.disc('plaster:#ddd4c3', x, z, 3.393, .072, .072, .006, 7);
    b.disc(glow, x, z, 3.387, .045, .045, .006, 7);
  }

  // Brick columns with stone bases, cream inset panels and tiered white capitals.
  function column(x, z) {
    box(stone, x, 0, z, .64, .62, .64);
    box(stoneL, x, .62, z, .58, .10, .58);
    box(brick, x, .72, z, .52, 1.98, .52);
    for (const [dx, dz, ww, dd] of [[0, .265, .28, .022], [0, -.265, .28, .022], [.265, 0, .022, .28], [-.265, 0, .022, .28]])
      box(stoneL, x + dx, 1.32, z + dz, ww, 1.02, dd);
    box(white, x, 2.70, z, .62, .12, .62);
    box(white, x, 2.82, z, .70, .16, .70);
    for (let i = -2; i <= 2; i++) for (const s of [-1, 1]) {
      box(white, x + i * .14, 2.94, z + s * .35, .08, .10, .06);
      box(white, x + s * .35, 2.94, z + i * .14, .06, .10, .08);
    }
    box(white, x, 3.04, z, .78, .08, .78);
  }
  for (const x of [-2.8, 2.8]) for (const z of [-4.2, -7.6, -11]) column(x, z);

  // Raised side platforms, brick arcades, rugs, cushions, curtains and tile frieze.
  const bays = [-2.8, -6.5, -10.2];
  const diamondX = (k, x, y, z, w, h) => q(k, [x, y - h, z], [x, y, z + w], [x, y + h, z], [x, y, z - w]);
  const diamondY = (k, x, y, z, w) => q(k, [x - w, y, z], [x, y, z - w], [x + w, y, z], [x, y, z + w]);
  function pier(s, z, wd) {
    box(stone, s * 4.25, 0, z, .36, .55, wd);
    box(brick, s * 4.25, .55, z, .32, 1.35, wd);
    box(white, s * 4.25, 1.90, z, .42, .12, wd + .06);
    box(stoneL, s * 4.25, 2.02, z, .36, .05, wd + .02);
  }
  function arch(s, zc) {
    const spring = 2.06, aI = 1.55, aO = 1.68, bI = .42, bO = .58, N = 8;
    const xF = s * 4.09, xB = s * 4.41;
    const pt = (t, a, bb) => [zc - a * cos(t), spring + bb * sin(t)];
    for (let i = 0; i < N; i++) {
      const t0 = PI * i / N, t1 = PI * (i + 1) / N;
      const i0 = pt(t0, aI, bI), i1 = pt(t1, aI, bI), o0 = pt(t0, aO, bO), o1 = pt(t1, aO, bO);
      q(brick, [xF, i0[1], i0[0]], [xF, i1[1], i1[0]], [xF, o1[1], o1[0]], [xF, o0[1], o0[0]]);
      q(brick, [xB, i0[1], i0[0]], [xB, i1[1], i1[0]], [xB, o1[1], o1[0]], [xB, o0[1], o0[0]]);
      q(brick, [xF, i0[1], i0[0]], [xF, i1[1], i1[0]], [xB, i1[1], i1[0]], [xB, i0[1], i0[0]]);
    }
    box(white, s * 4.075, 2.41, zc, .04, .22, .19);
  }
  for (const s of [-1, 1]) {
    for (const [z, wd] of [[-1.0, .4], [-4.65, .5], [-8.35, .5], [-12.0, .4]]) pier(s, z, wd);
    for (const zc of bays) {
      box(stone, s * 4.925, 0, zc, 1.35, .36, 3.2);
      box(stoneL, s * 4.235, .02, zc, .04, .32, 3.16);
      arch(s, zc);
      box(plaster, s * 4.25, 2.62, zc, .15, .78, 3.2);
      // Rug, navy border, cream inner border and medallions.
      box(rugBase, s * 4.93, .36, zc, 1.10, .014, 3.0);
      for (const tx of [-1, 1]) {
        box(rugNavy, s * 4.93 + tx * .49, .374, zc, .095, .006, 2.92);
        box(rugCream, s * 4.93 + tx * .415, .380, zc, .022, .005, 2.80);
      }
      for (const tz of [-1, 1]) {
        box(rugNavy, s * 4.93, .374, zc + tz * 1.44, 1.00, .006, .095);
        box(rugCream, s * 4.93, .380, zc + tz * 1.365, .88, .005, .022);
      }
      for (let m = -2; m <= 2; m++) {
        const mz = zc + m * .55;
        diamondY(rugCream, s * 4.93, .382, mz, .20);
        diamondY(rugNavy, s * 4.93, .383, mz, .105);
        diamondY(gold, s * 4.93, .384, mz, .042);
      }
      // Cushions and bolsters on each platform.
      for (let i = -1; i <= 1; i++) {
        const cz = zc + i * .98, ci = (i + 2 + (zc < -5 ? 1 : 0)) % 3;
        box(cush[ci], s * 5.43, .39, cz, .28, .54, .84);
        diamondX(rugCream, s * 5.286, .66, cz, .125, .155);
        diamondX(rugNavy, s * 5.284, .66, cz, .060, .078);
      }
      for (const tz of [-1, 1]) rod('fabric:#6e2627', [s * 5.15, .47, zc + tz * 1.25 - .23], [s * 5.15, .47, zc + tz * 1.25 + .23], .105, .105, 8);
      // Diamond tile frieze band on the brick wall above the cushions.
      box(tileR, s * 5.615, 1.30, zc, .05, .36, 3.18);
      for (const yy of [1.29, 1.64]) box(stoneL, s * 5.61, yy, zc, .06, .025, 3.18);
      for (let i = 0; i < 8; i++) {
        const dz = zc - 1.26 + i * .36;
        diamondX(i % 2 ? tileT : tileN, s * 5.585, 1.48, dz, .155, .158);
        diamondX(rugCream, s * 5.583, 1.48, dz, .082, .086);
      }
      // White-framed window with pleated red curtain.
      box('#2b2228', s * 5.625, 1.72, zc, .03, 1.05, 1.55);
      for (let i = 0; i < 9; i++) {
        const cz = zc - .62 + i * .155;
        box([curtainD, curtain, curtainL, curtain][i % 4], s * (5.58 - .008 * (i % 2)), 1.77, cz, .035, .96, .155);
      }
      box(plaster, s * 5.51, 2.70, zc, .05, .09, 1.74);
      box(plaster, s * 5.51, 1.685, zc, .05, .09, 1.74);
      for (const tz of [-1, 1]) box(plaster, s * 5.51, 1.70, zc + tz * .79, .05, 1.05, .08);
    }
    // Split AC units high on selected bays.
    const acZ = s < 0 ? [-2.8] : [-6.5];
    for (const az of acZ) {
      box('#e6e3da', s * 5.46, 2.88, az, .33, .32, .94);
      box('#8b8982', s * 5.285, 2.92, az, .025, .045, .68);
    }
  }

  // Furniture: velvet high-back chairs with dark frames around black tables.
  function chair(x, z, rot) {
    const p = local(x, z, rot), fr = 'wood:#241614';
    for (const [u, v] of [[-.19, .17], [.19, .17], [-.19, -.17], [.19, -.17]])
      rod(fr, p(u * 1.13, v * 1.05, 0), p(u, v, .43), .026, .018, 4);
    obox(fr, p, -.22, .22, -.21, .21, .33, .41);
    obox(velvet, p, -.24, .24, -.23, .23, .41, .51);
    obox(velvet, p, -.21, .21, -.31, -.24, .49, 1.03);
    q(velvet, p(.15, -.27, .52), p(.24, -.09, .57), p(.23, -.09, 1.01), p(.15, -.27, 1.03));
    q(velvet, p(-.15, -.27, .52), p(-.24, -.09, .57), p(-.23, -.09, 1.01), p(-.15, -.27, 1.03));
    rod(velvetL, p(-.19, -.29, 1.03), p(.19, -.29, 1.03), .026, .026, 5);
    for (const su of [-1, 1]) rod(fr, p(su * .245, -.27, .48), p(su * .245, -.27, 1.04), .018, .018, 4);
  }
  function table(x, z, rot = 0) {
    const p = local(x, z, rot);
    obox(black, p, -.46, .46, -.46, .46, .73, .79);
    obox('metal:#392f34', p, -.44, .44, -.44, .44, .705, .732);
    obox(darkWood, p, -.37, .37, -.37, .37, .68, .72);
    for (const [u, v] of [[-.29, -.29], [.29, -.29], [-.29, .29], [.29, .29]])
      rod(darkWood, p(u * 1.25, v * 1.25, 0), p(u, v, .70), .035, .026, 4);
    obox('metal:#1b1a1f', p, -.08, .08, -.07, .07, .79, .92);
    obox('#e7e1d8', p, -.05, .05, -.04, .04, .92, .94);
  }
  const tables = [[1.3, -2.5, .0], [-1.5, -2.55, .1], [-.8, -5.95, 0], [1.7, -5.95, -.1], [-1.4, -9.05, 0], [1.25, -9.05, .08], [0, -11.25, 0]];
  for (const [tx, tz, tr] of tables) {
    table(tx, tz, tr);
    chair(tx, tz - .85, 0); chair(tx, tz + .85, PI);
    chair(tx + .85, tz, PI / 2); chair(tx - .85, tz, -PI / 2);
  }

  // Low white planters with blue mosaic tops, plus tall white snake-plant pots.
  function lowPlanter(x, z) {
    box(stone, x, 0, z, .78, .32, .78);
    box(stoneL, x, .30, z, .70, .035, .70);
    box('tile:#2d8fa5', x, .325, z, .56, .022, .56);
    for (let i = 0; i < 3; i++) {
      const dx = (i - 1) * .19, dz = i % 2 ? .14 : -.12;
      b.lathe(plaster, x + dx, z + dz, .34, [[.075, 0], [.095, .12], [.065, .17]], 8);
      for (let k = 0; k < 4; k++) {
        const a = k * 1.6 + i;
        rod(k % 2 ? '#4f7c3a' : '#6a9549', [x + dx, .46, z + dz], [x + dx + cos(a) * .10, .60 + .05 * (k % 2), z + dz + sin(a) * .10], .015, .022, 4);
      }
    }
  }
  lowPlanter(.2, -4.05); lowPlanter(.05, -7.45);
  function tallPot(x, z) {
    b.lathe(plaster, x, z, 0, [[.17, 0], [.21, .34], [.15, .43]], 10);
    for (let i = 0; i < 7; i++) {
      const a = i * 2.3, r0 = .06 + .04 * (i % 2), r1 = .22 + .06 * (i % 3);
      rod(i % 2 ? '#3f6a33' : '#527f3e', [x + cos(a) * r0, .40, z + sin(a) * r0], [x + cos(a) * r1, .95 + .08 * (i % 3), z + sin(a) * r1], .025, .018, 4);
    }
  }
  tallPot(-3.5, -.9); tallPot(3.65, -12.1);

  // Rear service bar: dark marble counter, shelves, bottles and espresso machine.
  box('#1b191d', 0, 0, -12.9, 4.6, 1.05, .65);
  box('stone:#201d21', 0, 1.05, -12.9, 4.78, .06, .78);
  for (let i = 0; i < 4; i++) box(gold, -1.5 + i, .16 + i * .22, -12.565, 1.6, .014, .014);
  box('#18171b', 0, 0, -13.42, 4.6, 2.45, .07);
  for (const y of [1.02, 1.42, 1.82]) {
    box(darkWood, 0, y, -13.25, 4.2, .055, .24);
    for (let i = 0; i < 6; i++) {
      const bx = -1.72 + i * .69, col = ['glow:#c9873e', 'glass:#2c6d47', 'glow:#e2c06a', 'glass:#6b3a24', 'glow:#9cc4b2'][(i + (y * 10 | 0)) % 5];
      box(col, bx, y + .055, -13.24, .085, .25 + .03 * (i % 2), .085);
      box(col, bx, y + .305 + .03 * (i % 2), -13.24, .035, .07, .035);
    }
  }
  box('glass:#23333f', 0, 2.02, -13.37, 1.7, .32, .025);
  box('metal:#b7b3aa', 1.25, 1.11, -12.9, .56, .40, .36);
  box('metal:#2b292c', 1.25, 1.20, -12.71, .40, .18, .02);
  for (let i = 0; i < 5; i++) box('#c0b7a8', .5 + i * .09, 1.11, -12.78, .055, .16, .055);
  box('metal:#3a3638', -1.35, 1.11, -12.9, .28, .34, .28);
  box('metal:#1f1d20', -1.35, 1.45, -12.9, .22, .05, .22);
}
