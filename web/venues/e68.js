// Cafe Agor (کافه آگر), Enghelab / Ferdowsi, Tehran — reconstructed from Balad gallery 5h9R03geVqj9sL.
const bays = [
  { a: -4.58, b: -1.40, pt: .86 },
  { a: -.82, b: 1.10, pt: .86 },
  { a: 1.68, b: 4.60, pt: .96, right: true },
];
const tones = ['wood:#b97a52', 'wood:#c4875e', 'wood:#aa6c47', 'wood:#bf8158', 'wood:#b1754e'];
const greens = ['#3f6c36', '#4d7d3d', '#5d8f48', '#6d9d53', '#48753a', '#7ca65d'];
const tableZ = [-3.1, -4.4, -5.7, -7.0];

export const venue = {
  name: 'Cafe Agor', fa: 'کافه آگر',
  photos: [
    'https://balad.ir/p/کافه-آگر-tehran-nei-ferdowsi_restaurant-5h9R03geVqj9sL',
    // viewed: poi_photo-361906 (interior), poi_photo-1070809..06 (menus),
    // 5h9R03geVqj9sL-0 (interior wide), -5 (tower/frontage), -7 (door+window), -8 (wall logo), partial-2 (façade oblique)
  ],
  observed: 'Ground-floor cafe in a beige-stone slab tower with red granite bands, three black-framed bays under vertical cedar-slat fascias: large left service window with white vertical food/drink icons, narrow middle window with white lettering, and right bay with glass door (round steel pull plate, ribbed steel threshold) beside a window carrying the teal-ring CAFE آگر AGOR decal and BREAKFAST TIME / صبحانه از ساعت ۸ / 8 TO 12 with four icons. Timber-slat window planters hold clipped green shrubs; the right planter has pink/red/white geraniums. Raised grey کافه آگر letters span the stone band and a smaller projecting grey کافه plaque sits right. Inside: charcoal matte ceiling with round black vents and a branching black pipe chandelier with exposed warm bulbs; white left wall with split AC above a long wood-slat banquette, taupe cushions, oak tables, grey fabric chairs; grey porcelain floor tiles; rear wall of reddish stacked stone pierced by a grid of green glass bottles, oak cube shelf, snake plants and white pots; right wall with a wall-mounted white vintage bicycle, wire basket and warm halo lighting above a timber booth with taupe cushions and a castered plank coffee table; grey lounge armchair, natural-wood stump table.',
  estimated: 'Branch matched by Persian/English name, 15 m roster pin, Enghelab/Ferdowsi address, Balad gallery and matching menus/signage. Exact room depth, wall side of entry, furniture counts and unseen front-right service area inferred; interior photo is wide-angle and late-evening, so planter species and rear bottle count are compressed. Menu photos are graphics, not architecture. Exterior furniture and upper tower simplified to the ground-floor frontage and granite base band.',
  width: 9.8, depth: 8.6, entry: 2.34,
  eye: [0.15, -0.55, 0.045], aim: [0.45, -5.6],
  solids: [
    [-4.825, -4.3, .075, 4.3], [4.825, -4.3, .075, 4.3], [0, -8.525, 4.9, .075],
    [-1.58, -.16, 3.32, .16], [3.92, -.16, .98, .16],
    [-4.4, -5.15, .35, 2.75],
    ...tableZ.flatMap(z => [[-3.36, z, .60, .42], [-2.55, z, .27, .27]]),
    [-3.4, -1.05, .55, .55], [-2.5, -.8, .28, .28],
    [.72, -4.55, .42, .42], [2.78, -5.65, .43, .60],
    [4.38, -5.6, .35, 1.6], [3.45, -7.55, .42, .42],
    [1.275, -7.98, 1.48, .22], [-1.1, -8.25, .50, .25],
    [3.82, -3.5, .30, .30],
  ],
};

export function draw(b, sign) {
  const box = (k, x, y, z, w, h, d) => b.box(k, x, y, z, w, h, d);
  const q = b.quad.bind(b), rod = b.rod.bind(b), {sin, cos, PI} = Math;
  const ink = '#f4f0e4', tan = '#d8c8ae';

  // ---- Façade: stone tower base, three timber-headed bays, planters, decals ----
  box('stone:#cdc0aa', -4.74, 0, -.16, .32, 3.2, .32);
  box('stone:#cdc0aa', -1.11, 0, -.16, .58, 3.2, .32);
  box('stone:#cdc0aa', 1.39, 0, -.16, .58, 3.2, .32);
  box('stone:#cdc0aa', 4.75, 0, -.16, .30, 3.2, .32);
  box('stone:#cdc0aa', 0, 3.2, -.16, 9.8, 1.2, .32);
  box('metal:#2f3438', 0, 4.4, -.16, 9.8, .14, .32);
  box('stone:#6e4a43', 0, 4.54, -.16, 9.8, .92, .32);
  for (const x of [-3.55, -1.2, 1.18, 3.55])
    box('stone:#c9bca6', x, 4.54, -.135, .32, .92, .05);
  box('stone:#c9bca6', 0, 4.54, -.135, 9.8, .07, .05);

  // Raised grey lettering and the small projecting sign plaque.
  sign(-.55, 3.84, .03, 3.7, .66, 'کافه آگر', '', 'transparent', '#6b7985', 0);
  box('metal:#4f585e', 3.62, 3.24, -.06, 1.18, .50, .12);
  box('metal:#8d979e', 3.62, 3.29, -.045, 1.10, .42, .10);
  sign(3.62, 3.50, .03, 1.0, .34, 'کافه', 'CAFE', 'transparent', '#3d464c', 0);

  for (const [bi, bay] of bays.entries()) {
    const {a, b: e, pt} = bay, bw = e - a, xm = (a + e) / 2;
    box('metal:#1c2024', a + .045, 0, -.10, .09, 3.27, .20);
    box('metal:#1c2024', e - .045, 0, -.10, .09, 3.27, .20);
    box('metal:#1c2024', xm, 3.19, -.10, bw, .08, .20);
    box('metal:#272b2e', xm, 2.68, -.13, bw - .16, .51, .16);
    const ns = Math.floor((bw - .22) / .062);
    for (let i = 0; i < ns; i++) {
      const x = a + .11 + (bw - .22) * (i + .5) / ns;
      box(tones[(i * 7 + bi) % 5], x, 2.70, -.025, (bw - .22) / ns * .84, .47, .05);
    }
    if (!bay.right) {
      q('glass:#2c373d', [a + .09, pt, -.11], [e - .09, pt, -.11], [e - .09, 2.68, -.11], [a + .09, 2.68, -.11]);
      // Timber-slat planter box.
      box('metal:#1b1f22', xm, 0, -.16, bw - .16, .09, .30);
      const np = Math.floor((bw - .26) / .056);
      for (let i = 0; i < np; i++) {
        const x = a + .13 + (bw - .26) * (i + .5) / np;
        box(tones[(i * 3 + bi + 1) % 5], x, .09, -.025, (bw - .26) / np * .83, pt - .13, .05);
      }
      box('metal:#1b1f22', xm, pt - .04, -.16, bw - .16, .04, .32);
      box('#3a2b20', xm, pt - .05, -.17, bw - .26, .03, .20);
    }
  }
  // Right bay: door + breakfast window.
  box('metal:#1c2024', 2.99, 0, -.10, .10, 2.68, .20);
  box('metal:#1c2024', 1.775, 0, -.10, .07, 2.68, .18);
  box('metal:#1c2024', 2.905, 0, -.10, .07, 2.68, .18);
  box('metal:#1c2024', 2.34, 2.60, -.10, 1.06, .08, .18);
  box('metal:#1c2024', 2.34, 0, -.10, 1.06, .10, .18);
  q('glass:#2e393e', [1.81, .10, -.10], [2.87, .10, -.10], [2.87, 2.60, -.10], [1.81, 2.60, -.10]);
  box('metal:#a2a6a4', 2.34, 0, -.15, 1.20, .045, .30);
  for (const z of [-.05, -.10, -.15, -.20, -.25])
    box('#6f7474', 2.34, .045, z, 1.13, .006, .010);
  b.ball('metal:#9ba09e', 2.77, 1.10, .012, .135, .135, .025, 16);
  b.ball('#3a4043', 2.77, 1.10, .036, .022, .022, .012, 8);
  rod('metal:#a9aeac', [2.77, 1.10, .03], [2.77, 1.10, .05], .016, .016, 6);
  // Right window + geranium planter.
  q('glass:#2c373d', [3.04, .96, -.11], [4.54, .96, -.11], [4.54, 2.68, -.11], [3.04, 2.68, -.11]);
  box('metal:#1b1f22', 3.79, 0, -.16, 1.50, .09, .14);
  const nr = 24;
  for (let i = 0; i < nr; i++) {
    const x = 3.10 + 1.38 * (i + .5) / nr;
    box(tones[(i * 5 + 2) % 5], x, .09, -.025, 1.38 / nr * .83, .83, .05);
  }
  box('metal:#1b1f22', 3.79, .92, -.16, 1.50, .04, .32);
  box('#3a2b20', 3.79, .91, -.17, 1.40, .03, .20);
  // Left service window line icons.
  const ring = (cx, cy, r, n, z, k, rad) => {
    for (let i = 0; i < n; i++) {
      const a0 = i * 2 * PI / n, a1 = (i + 1) * 2 * PI / n;
      rod(k, [cx + r * cos(a0), cy + r * sin(a0), z], [cx + r * cos(a1), cy + r * sin(a1), z], rad, rad, 4);
    }
  };
  const line = (x1, y1, x2, y2, z) => rod(ink, [x1, y1, z], [x2, y2, z], .011, .011, 4);
  const ixs = [-4.32, -3.94, -3.56, -3.18, -2.80, -2.42, -2.04, -1.66], iz = -.075, iy = 1.42;
  for (const [n, cx] of ixs.entries()) {
    if (n === 0) { line(cx - .07, iy - .10, cx - .04, iy + .10, iz); line(cx + .04, iy - .10, cx + .07, iy + .10, iz);
      line(cx - .04, iy + .10, cx + .04, iy + .10, iz); line(cx - .07, iy + .14, cx + .07, iy + .14, iz);
      line(cx + .05, iy + .14, cx + .10, iy + .28, iz); }
    else if (n === 1) { ring(cx, iy - .02, .10, 8, iz, ink, .011); line(cx - .08, iy - .11, cx + .08, iy - .11, iz); }
    else if (n === 2) { for (let k = 0; k < 7; k++) { const a0 = PI + k * PI / 7, a1 = PI + (k + 1) * PI / 7;
        rod(ink, [cx + .11 * cos(a0), iy + .11 * sin(a0), iz], [cx + .11 * cos(a1), iy + .11 * sin(a1), iz], .011, .011, 4); }
      for (const ox of [-.045, 0, .045]) line(cx + ox, iy + .08, cx + ox + .015, iy + .22, iz); }
    else if (n === 3) { line(cx - .09, iy + .12, cx + .09, iy + .12, iz); line(cx - .09, iy + .12, cx, iy - .04, iz);
      line(cx + .09, iy + .12, cx, iy - .04, iz); line(cx, iy - .04, cx, iy - .16, iz); line(cx - .10, iy - .16, cx + .10, iy - .16, iz); }
    else if (n === 4) { for (let k = 0; k < 7; k++) { const a0 = PI + k * PI / 7, a1 = PI + (k + 1) * PI / 7;
        rod(ink, [cx + .11 * cos(a0), iy + .11 * sin(a0) - .03, iz], [cx + .11 * cos(a1), iy + .11 * sin(a1) - .03, iz], .011, .011, 4); }
      line(cx - .04, iy + .05, cx + .02, iy + .18, iz); line(cx + .04, iy + .05, cx - .02, iy + .18, iz); }
    else if (n === 5) { line(cx - .07, iy - .10, cx - .05, iy + .12, iz); line(cx + .07, iy - .10, cx + .05, iy + .12, iz);
      line(cx - .05, iy + .12, cx + .05, iy + .12, iz); line(cx - .07, iy - .10, cx + .07, iy - .10, iz); line(cx - .13, iy - .02, cx - .07, iy - .02, iz); }
    else if (n === 6) { line(cx - .10, iy + .08, cx + .07, iy + .08, iz); line(cx - .09, iy + .08, cx - .07, iy - .10, iz);
      line(cx + .06, iy + .08, cx + .04, iy - .10, iz); line(cx - .07, iy - .10, cx + .04, iy - .10, iz); ring(cx + .09, iy - .01, .045, 6, iz, ink, .010); }
    else { ring(cx, iy + .02, .085, 8, iz, ink, .011); for (const [ox, oy] of [[0, 0], [-.12, .06], [.12, .06], [0, -.12]])
        rod(ink, [cx + ox, iy + .02 + oy, iz - .002], [cx + ox, iy + .02 + oy, iz + .004], .012, .012, 4); }
  }
  // Middle window lettering and right breakfast decals.
  sign(.14, 2.16, -.045, 1.35, .15, '', 'COFFEE & HERBAL BLENDS', 'transparent', ink, 0);
  ring(3.78, 2.02, .245, 20, -.055, '#14b4c2', .021);
  sign(3.78, 2.02, -.03, .30, .21, 'آگر', 'AGOR', 'transparent', '#f7f3e8', 0);
  sign(3.78, 2.175, -.03, .20, .048, '', 'CAFE', 'transparent', '#f7f3e8', 0);
  for (const [ix, iw] of [[3.52, 0], [3.69, 1], [3.86, 2], [4.03, 3]]) {
    const y = 1.64;
    if (iw === 0) { line(ix - .05, y - .04, ix - .04, y + .04, -.06); line(ix + .05, y - .04, ix + .04, y + .04, -.06);
      line(ix - .04, y + .04, ix + .04, y + .04, -.06); line(ix - .06, y + .07, ix + .06, y + .07, -.06); }
    else if (iw === 1) { for (let k = 0; k < 5; k++) { const a0 = PI + k * PI / 5, a1 = PI + (k + 1) * PI / 5;
        rod(ink, [ix + .07 * cos(a0), y + .07 * sin(a0) - .03, -.06], [ix + .07 * cos(a1), y + .07 * sin(a1) - .03, -.06], .009, .009, 4); }
      for (const ox of [-.03, 0, .03]) line(ix + ox, y + .02, ix + ox, y + .10, -.06); }
    else if (iw === 2) { line(ix - .06, y - .04, ix + .06, y - .04, -.06); line(ix - .06, y - .04, ix, y + .07, -.06);
      line(ix + .06, y - .04, ix, y + .07, -.06); line(ix - .02, y - .01, ix + .01, y - .01, -.06); }
    else { line(ix - .05, y - .06, ix + .05, y + .06, -.06); line(ix + .05, y - .06, ix - .05, y + .06, -.06);
      line(ix - .06, y + .07, ix + .06, y + .07, -.06); }
  }
  sign(3.78, 1.40, -.03, 1.22, .20, 'صبحانه از ساعت ۸', 'BREAKFAST TIME · 8 TO 12', 'transparent', '#f7f3e8', 0);

  // Window planting: clipped shrubs left/middle, geraniums right.
  const leaf = (x, y, z, s, col, a) => {
    const ux = cos(a) * s, uz = sin(a) * s;
    q(col, [x - ux, y, z - uz], [x + ux, y, z + uz], [x + ux * .55, y + s * 1.55, z + uz * .55], [x - ux * .55, y + s * 1.55, z - uz * .55]);
  };
  for (const [bi, bay] of bays.entries()) {
    if (bay.right) {
      for (let i = 0; i < 30; i++) {
        const x = 3.10 + 1.36 * ((i * .618) % 1), z = -.13 + .07 * sin(i * 2.1), y = .95 + .035 * ((i * .37) % 1);
        leaf(x, y, z, .115, i % 3 ? greens[i % 5] : '#86b062', i * 1.9);
        leaf(x, y, z, .10, greens[(i + 2) % 5], i * 1.9 + 1.57);
      }
      const blooms = ['#d92f68', '#e24b8a', '#cf2437', '#f2eadf', '#b91d47', '#e66a9e'];
      for (let i = 0; i < 22; i++) {
        const x = 3.15 + 1.28 * ((i * .618 + .17) % 1), z = -.09 + .08 * sin(i * 3.3);
        const y = 1.08 + .19 * ((i * .43) % 1);
        rod('#4a7a3f', [x, .94, z], [x, y, z], .009, .008, 4);
        b.ball(blooms[i % 6], x, y, z, .045, .036, .045, 5);
      }
    } else {
      const {a, b: e, pt} = bay;
      for (let i = 0; i < 28; i++) {
        const x = a + .16 + (e - a - .32) * ((i * .618) % 1), z = -.13 + .075 * sin(i * 2.6);
        const y = pt - .01 + .15 * ((i * .49) % 1);
        leaf(x, y, z, .130, greens[(i + bi) % 6], i * 1.7);
        leaf(x, y, z, .115, greens[(i + 3) % 6], i * 1.7 + 1.57);
        if (i % 3 === 0) leaf(x, y + .04, z, .095, '#79a65a', i * 1.7 + 2.6);
      }
    }
  }

  // ---- Room shell ----
  box('#6a6e6c', 0, -.16, -4.3, 9.5, .145, 8.6);
  for (let i = 0; i < 12; i++) for (let j = 0; j < 11; j++)
    b.floor(['tile:#8a8e8c', 'tile:#858987', 'tile:#909492'][(i + j * 2) % 3],
      -4.75 + (i + .5) * 9.5 / 12, -(j + .5) * 8.6 / 11, 9.5 / 12 - .008, 8.6 / 11 - .008, 0);
  box('plaster:#ebe5d9', -4.825, 0, -4.3, .15, 3.05, 8.6);
  box('plaster:#c7c2b6', 4.825, 0, -4.3, .15, 3.05, 8.6);
  box('plaster:#e3ddd1', 0, 0, -8.525, 9.8, 3.05, .15);
  box('plaster:#252a2e', 0, 3.05, -4.3, 9.5, .15, 8.6);

  // Round black ceiling vents.
  for (const [cx, cz] of [[-2.5, -2.0], [1.4, -3.4]]) {
    for (const [r, n] of [[.34, 12], [.23, 12], [.10, 8]])
      for (let i = 0; i < n; i++) {
        const a0 = i * 2 * PI / n, a1 = (i + 1) * 2 * PI / n;
        rod('#14181b', [cx + r * cos(a0), 3.032, cz + r * sin(a0)], [cx + r * cos(a1), 3.032, cz + r * sin(a1)], .013, .013, 4);
      }
    rod('#14181b', [cx - .10, 3.032, cz], [cx + .10, 3.032, cz], .009, .009, 4);
  }

  // Branching black pendant with exposed warm bulbs.
  rod('metal:#191d20', [-1.9, 2.92, -1.2], [-.35, 2.80, -6.4], .02, .018, 6);
  rod('#24282b', [-1.55, 2.90, -1.9], [-1.55, 3.05, -1.9], .012, .012, 5);
  rod('#24282b', [-.85, 2.85, -4.6], [-.85, 3.05, -4.6], .012, .012, 5);
  for (let i = 0; i < 15; i++) {
    const t = i / 14, px = -1.9 + 1.55 * t, py = 2.92 - .12 * t, pz = -1.2 - 5.2 * t;
    const side = i % 2 ? 1 : -1, bx = px + side * (.16 + .07 * ((i * 5) % 3));
    const by = py - .09 - .035 * ((i * 7) % 3), bz = pz + .10 * (i % 3 - 1);
    rod('metal:#1b1f22', [px, py, pz], [bx, by, bz], .013, .013, 5);
    rod('metal:#24292c', [bx, by, bz], [bx, by - .04, bz], .024, .022, 5);
    b.ball('glow:#ffd28a', bx, by - .085, bz, .035, .055, .035, 6);
  }

  // Left banquette, oak tables, grey chairs, wall AC and vases.
  box('wood:#5f4732', -4.42, 0, -5.15, .62, .44, 5.5);
  for (let i = 0; i < 40; i++)
    box(tones[(i * 3) % 5], -4.095, .01, -2.47 - i * .135, .03, .42, .115);
  box('fabric:#7c7265', -4.39, .44, -5.15, .66, .14, 5.46);
  box('fabric:#6e6458', -4.67, .58, -5.15, .14, .48, 5.46);
  for (let i = 0; i < 12; i++) box('#544a40', -4.595, .60, -2.75 - i * .45, .012, .44, .018);
  box('wood:#7a5a3b', -4.69, 1.06, -5.15, .10, .04, 5.5);
  box('plaster:#eae8e1', -4.66, 2.18, -4.5, .18, .30, .95);
  box('#35393c', -4.565, 2.21, -4.5, .012, .05, .75);
  rod('#d5d2c9', [-4.68, 2.48, -4.12], [-4.68, 2.75, -4.05], .015, .012, 5);
  const chairAt = (x, z) => {
    box('fabric:#777a7d', x, .40, z, .44, .10, .48);
    box('fabric:#6d7074', x - .015, .45, z, .10, .50, .48);
    for (const dz of [-.26, .26]) box('wood:#5f4935', x, .58, z + dz, .42, .055, .06);
    for (const dx of [-.17, .17]) for (const dz of [-.19, .19])
      rod('wood:#4d3b2c', [x + dx, 0, z + dz], [x + dx, .40, z + dz], .020, .024, 5);
  };
  for (const z of tableZ) {
    box('wood:#c49a6c', -3.36, .70, z, 1.18, .045, .82);
    for (const dx of [-.50, .50]) for (const dz of [-.31, .31])
      rod('metal:#26292b', [-3.36 + dx, 0, z + dz], [-3.36 + dx, .70, z + dz], .020, .020, 5);
    b.lathe('glass:#42604d', -3.30, z + .12, .745, [[.022, 0], [.032, .11]], 8);
    rod('#4e7d3c', [-3.30, .85, z + .12], [-3.30, .96, z + .12], .007, .007, 4);
    b.ball('#e58b3f', -3.30, .975, z + .12, .034, .030, .034, 5);
    chairAt(-2.55, z);
  }
  // Front-left grey round table with chairs.
  b.disc('metal:#262829', -3.4, -1.05, .70, .56, .56, .045, 20);
  b.disc('stone:#8d9292', -3.4, -1.05, .745, .51, .51, .015, 20);
  for (const dx of [-.30, .30]) for (const dz of [-.30, .30])
    rod('metal:#25292b', [-3.4 + dx, 0, -1.05 + dz], [-3.4 + dx * .55, .70, -1.05 + dz * .55], .022, .022, 5);
  chairAt(-2.5, -.8);

  // Rear bottle wall: reddish stacked stone with green glass bottles.
  box('brick:#8f452c', 2.13, .15, -8.41, 5.17, 2.60, .08);
  const bricks = ['#9c573b', '#b46c4b', '#874932', '#c17b56', '#a85f42', '#d0916a'];
  for (let j = 0; j < 9; j++) {
    const y = .30 + j * .278, off = j % 2 ? .17 : 0;
    for (let i = 0; i < 15; i++) {
      const x = -.32 + i * .34 + off;
      if (x + .15 > 4.72) continue;
      q(bricks[(i * 3 + j * 5) % 6], [x - .155, y, -8.368], [x + .155, y, -8.368],
        [x + .155, y + .235, -8.368], [x - .155, y + .235, -8.368]);
    }
  }
  const bottleCols = ['glass:#3e5c40', 'glass:#557a50', 'glass:#6d8a5a', 'glass:#4e6f49', 'glass:#8a6a3a'];
  for (let j = 0; j < 8; j++) {
    const y = .35 + j * .29, off = j % 2 ? .085 : 0;
    for (let i = 0; i < 15; i++) {
      const x = -.32 + i * .34 + off;
      if (x > 4.66) continue;
      rod(bottleCols[(i * 5 + j * 3) % 5], [x, y, -8.36], [x, y, -8.25], .039, .046, 6);
    }
  }
  for (const [x, y] of [[1.1, 1.35], [2.4, 2.05], [3.6, 1.15]])
    b.ball('glow:#ffbe72', x, y, -8.30, .045, .045, .045, 5);
  // Oak cube shelf at rear left.
  for (const x of [-1.58, -.62]) box('wood:#b78a58', x, 0, -8.26, .05, 2.30, .36);
  for (const y of [.02, .58, 1.14, 1.70, 2.26])
    box('wood:#b78a58', -1.10, y, -8.26, .96, .045, .36);
  box('wood:#b78a58', -1.10, .02, -8.26, .04, 2.28, .36);
  for (const [x, y, col] of [[-1.34, .64, '#6d4b36'], [-.86, 1.20, '#8b6a4a'], [-1.34, 1.76, '#51606a'], [-.86, .64, '#a37b52']])
    box(col, x, y, -8.28, .22, .28, .18);
  // Rear timber trough with snake plants + white pot.
  box('wood:#7a5a3a', 1.275, 0, -7.98, 2.95, .62, .40);
  box('#3a2b20', 1.275, .60, -7.98, 2.85, .025, .30);
  const blade = (bx, bz, ang, len, lean, w, col) => {
    const dx = sin(ang), dz = cos(ang), px = cos(ang) * w, pz = -sin(ang) * w;
    const tx = bx + dx * lean, tz = bz + dz * lean, ty = .62 + len;
    q(col, [bx - px, .62, bz - pz], [bx + px, .62, bz + pz], [tx + px * .2, ty, tz + pz * .2], [tx - px * .2, ty, tz - pz * .2]);
  };
  for (const [pi, px] of [[0, .12], [1, .92], [2, 1.72], [3, 2.46]]) {
    for (let i = 0; i < 8; i++) {
      const a = i * 2 * PI / 8 + pi * .5;
      const len = .72 + .40 * ((i * .43 + pi * .27) % 1), lean = .12 + .22 * ((i * .61) % 1);
      blade(px, -7.98, a, len, lean, .045 + .02 * ((i + pi) % 2), greens[(i + pi) % 5]);
    }
  }
  b.lathe('#e9e4d7', -.35, -7.63, 0, [[.14, 0], [.16, .32], [.13, .33]], 12);
  for (let i = 0; i < 9; i++) {
    const a = i * 2 * PI / 9;
    const bx = -.35, bz = -7.63, tx = bx + sin(a) * .35, tz = bz + cos(a) * .28;
    q(greens[(i + 1) % 5], [bx - .025, .32, bz], [bx + .025, .32, bz], [tx + .06, .95, tz], [tx - .06, .95, tz]);
  }

  // Right wall: single white vintage bicycle with wire basket and warm halo.
  const bikeX = 4.61, by = 1.65, wr = .335, zF = -4.85, zR = -6.15;
  const yring = (x, cy, cz, r, n, k, rad) => {
    for (let i = 0; i < n; i++) {
      const a0 = i * 2 * PI / n, a1 = (i + 1) * 2 * PI / n;
      rod(k, [x, cy + r * cos(a0), cz + r * sin(a0)], [x, cy + r * cos(a1), cz + r * sin(a1)], rad, rad, 4);
    }
  };
  for (const zc of [zF, zR]) {
    yring(bikeX, by, zc, wr, 18, '#e9e4d8', .018);
    yring(4.72, by, zc, wr + .035, 18, 'glow:#ffdc9e', .013);
    b.ball('metal:#b9b7ae', bikeX, by, zc, .035, .035, .040, 8);
  }
  // Spokes are in the wall plane (Y-Z); rebuild them lying in Y/Z.
  for (const zc of [zF, zR]) for (let i = 0; i < 10; i++) {
    const a = i * 2 * PI / 10 + .15;
    rod('metal:#d8d5cc', [bikeX, by, zc], [bikeX, by + wr * sin(a), zc + wr * cos(a)], .005, .005, 4);
  }
  const bb = [bikeX, 1.53, -5.57], seatTop = [bikeX, 2.03, -5.72], headBot = [bikeX, 1.72, -5.02], headTop = [bikeX, 2.00, -4.94];
  for (const [p0, p1, rad] of [
    [[bikeX, by, zR], bb, .021], [[bikeX, by, zR], seatTop, .018], [[bikeX, by, zF], headBot, .020],
    [headBot, bb, .024], [bb, seatTop, .024], [seatTop, headTop, .022], [[bikeX, by, zF], headTop, .020],
  ]) rod('metal:#e9e5da', p0, p1, rad, rad, 5);
  rod('metal:#c9c7bf', seatTop, [bikeX, 2.12, -5.73], .016, .016, 5);
  b.ball('#6d5140', bikeX, 2.14, -5.74, .07, .025, .13, 8);
  rod('metal:#e2ded2', headTop, [bikeX, 2.14, -4.91], .016, .016, 5);
  rod('metal:#e2ded2', [bikeX - .05, 2.15, -4.90], [bikeX - .28, 2.17, -4.86], .014, .014, 5);
  rod('metal:#e2ded2', [bikeX - .28, 2.17, -4.86], [bikeX - .31, 2.16, -4.72], .013, .013, 5);
  ring(bikeX, 1.53, .095, 10, -5.57, '#d9d6cc', .011);
  // Wire basket above the front wheel / bars.
  for (let i = 0; i < 5; i++) {
    const z = -5.08 + i * .075;
    rod('metal:#e6e2d7', [bikeX - .10, 2.26, z], [bikeX - .30, 2.24, z], .010, .010, 4);
  }
  for (const z of [-5.08, -4.78]) rod('metal:#e6e2d7', [bikeX - .10, 2.28, z], [bikeX - .30, 2.26, z], .011, .011, 4);
  for (const x of [bikeX - .11, bikeX - .29]) for (let i = 0; i < 5; i++) {
    const z = -5.08 + i * .075;
    rod('metal:#e6e2d7', [x, 2.26, z], [x, 2.43, z], .009, .012, 4);
  }
  for (const x of [bikeX - .11, bikeX - .29]) rod('metal:#e6e2d7', [x, 2.43, -5.08], [x, 2.43, -4.78], .010, .010, 4);
  rod('metal:#e6e2d7', [bikeX - .11, 2.43, -4.78], [bikeX - .29, 2.43, -4.78], .010, .010, 4);

  // Right timber booth, castered plank table, chair, stump, armchairs.
  box('wood:#7a5232', 4.40, 0, -5.6, .66, .42, 3.15);
  for (let i = 0; i < 22; i++)
    box(tones[(i * 4 + 1) % 5], 4.065, .02, -4.08 - i * .144, .035, .38, .128);
  box('fabric:#6d5d4d', 4.38, .42, -5.6, .66, .14, 3.15);
  box('fabric:#665648', 4.64, .56, -5.6, .14, .50, 3.15);
  for (const z of [-4.04, -7.16]) {
    box('wood:#8a5c32', 4.38, 0, z, .68, .70, .08);
    box('wood:#a06f40', 4.38, .68, z, .72, .04, .10);
  }
  const tx = 2.78, tz = -5.65;
  for (let i = 0; i < 5; i++)
    box(tones[i % 5], tx - .32 + i * .16, .38, tz, .152, .06, 1.15);
  for (const dx of [-.34, .34]) for (const dz of [-.47, .47]) {
    rod('metal:#222527', [tx + dx, .08, tz + dz], [tx + dx, .38, tz + dz], .022, .022, 5);
    b.ball('#17191a', tx + dx, .065, tz + dz, .065, .065, .045, 8);
  }
  b.lathe('glass:#42604d', tx - .12, tz + .22, .44, [[.025, 0], [.038, .12]], 8);
  rod('#4e7d3c', [tx - .12, .56, tz + .22], [tx - .10, .78, tz + .20], .007, .007, 4);
  b.ball('#e36a9c', tx - .10, .80, tz + .20, .038, .032, .038, 5);
  b.ball('#d94a88', tx - .04, .73, tz + .23, .030, .027, .030, 5);
  // Grey centre armchair facing the low table.
  box('fabric:#5c6064', .60, .45, -4.55, .16, .68, .78);
  box('fabric:#62666a', 1.04, .38, -4.55, .70, .16, .72);
  for (const dz of [-.41, .41]) box('fabric:#55595d', 1.02, .48, -4.55 + dz, .68, .30, .10);
  for (const dx of [.78, 1.30]) for (const dz of [-.28, .28])
    rod('wood:#3d2d22', [dx, 0, -4.55 + dz], [dx, .38, -4.55 + dz], .020, .023, 5);
  // Dark armchair near rear corner.
  box('fabric:#2f3236', 3.45, .45, -7.88, .78, .65, .15);
  box('fabric:#34373b', 3.45, .37, -7.53, .70, .16, .62);
  for (const dx of [-.40, .40]) box('fabric:#2b2e31', 3.45 + dx, .47, -7.53, .09, .28, .60);
  for (const dx of [-.28, .28]) for (const dz of [-7.78, -7.28])
    rod('metal:#1d2022', [3.45 + dx, 0, dz], [3.45 + dx, .37, dz], .018, .018, 5);
  // Natural-wood stump table by the booth front.
  b.disc('wood:#977046', 3.82, -3.5, .02, .31, .30, .43, 16);
  b.disc('wood:#b38a5c', 3.82, -3.5, .45, .30, .29, .025, 16);
  b.lathe('#d9d4c7', 3.82, -3.5, .475, [[.07, 0], [.09, .11]], 10);
  for (let i = 0; i < 4; i++) leaf(3.82, .58, -3.5, .07, greens[i + 1], i * 1.5);
}
