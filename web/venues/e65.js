// femmmechic patisserie, Enqelab St No. 856 (south side, Abivard corner):
// viewed Balad 50T6zyzy9Qa0nM gallery photos 12/poi_photo-3815270 & 13/3815245
// (street frontage), 14/3815279 (white window lettering) and 16/3815254
// (pastry case/shelves), plus CafeYab guide/femmechic-patisserie images
// femmechic-7/-12 (interior tables/arches and table/neon window). Other Balad
// uploads (courtyard and Persian dishes) do not match this branch and are unused.
export const venue = {
  name: 'Femme Chic Cafe', fa: 'کافه فم شیک',
  photos: [
    'https://balad.ir/p/50T6zyzy9Qa0nM/gallery',
    'https://www.cafeyab.com/guide/femmechic-patisserie',
  ],
  observed: 'Femme Chic / فم شیک patisserie-cafe, Enqelab St south side No. 856, between College crossing and Ferdowsi Sq at Abivard alley (Balad pin 35.70122,51.415034, phone 02166707811, instagram femmechic.patisserie; CafeYab gives same address, phone, instagram and hours 7:30-22, outdoor seating, VIP room). Photographed frontage: matte charcoal-slate painted timber/metal shopfront, two large shallow-arched plate-glass windows with white arched vinyl logos and Persian/Latin script, raised dark script lettering Femme Chic and فم شیک on the fascia, narrow arched glass entry door right with terracotta plaque, white hours/name decal and vertical pull; long dark metal canopy with slatted soffit, six recessed warm downlights and two hanging spotlights; dense green shrub planter above canopy on buff-brick upper storey; grey stone sidewalk with two small square white tables dressed in white/pale-blue woven cloths and four mint-green velvet barrel chairs on thin black sled frames. Interior photo: charcoal curved-glass pastry vitrine on a dark panel base with white top, rows of tarts, eclairs, choux, glazed cakes, black chalkboard price cards and glass cloche, brass open shelving with grey-green shelves, linear LED strips and white ceramics, dark metal arched stand with round terracotta-pink plaque artwork, cream walls, warm drum pendants.',
  estimated: 'Exact dimensions are scaled from door, table and chair sizes; full interior depth/layout, tiled floor, ceiling, rear/left wall decor, unseen dining seats and kitchen/service corner are inferred from the two interior views. The facade lettering typeface, complete door decal lines and exact menu text are stylised; only the photographed portion of the upper brick storey is modelled; outdoor tables/chairs stand on a shallow sidewalk apron in front of the facade.',
  width: 7.5, depth: 8.5, entry: 2.87,
  eye: [0.15, 8.0, 0.11], aim: [0.15, -0.5],
  solids: [
    [-3.69,-4.25,.06,4.25],[3.69,-4.25,.06,4.25],[0,-8.44,3.75,.06],
    [-2.065,-.08,1.685,.08],[.945,-.08,1.325,.08],[3.61,-.08,.14,.08],
    [.85,-2.45,1.33,.50],
    [-2.05,.58,.36,.30],[.78,.58,.36,.30],
    [-2.71,.58,.29,.31],[-1.39,.58,.29,.31],[.12,.58,.29,.31],[1.44,.58,.29,.31],
    [-2.15,-2.55,.37,.37],[-2.77,-2.55,.25,.25],[-1.53,-2.55,.25,.25],
    [-2.2,-4.85,.37,.37],[-2.82,-4.85,.25,.25],[-1.58,-4.85,.25,.25],
    [-.25,-6.15,.37,.37],[-.87,-6.15,.25,.25],[.37,-6.15,.25,.25],
    [-2.05,-1.12,.34,.34],
  ],
};

export function draw(b, sign) {
  const box = b.box.bind(b), q = b.quad.bind(b), floor = b.floor.bind(b);
  const rod = b.rod.bind(b), PI = Math.PI, cos = Math.cos, sin = Math.sin, sqrt = Math.sqrt;
  const DARK = 'wood:#2b3338', TRIM = 'wood:#3a4449', EDGE = 'metal:#465156';
  const CANOPY = 'metal:#292f32', GLASS = 'glass:#9dbdc2', CREAM = 'plaster:#e9e0d1';
  const CEIL = 'plaster:#f4efe4', BRICK = 'brick:#b49b78', STONE = 'stone:#878984';
  const MINT = 'fabric:#7ca798', MINT2 = 'fabric:#91bbac', IRON = 'metal:#1e2325';
  const BRASS = 'metal:#b38b54', SHELF = 'wood:#7d9086', WHITE = 'fabric:#f4f3ee';
  const GING = 'fabric:#b8c9ce', SILVER = 'metal:#c8c8be', LIGHT = 'glow:#ffe2a5';
  const both = [-1, 1];

  // Shell, slab, interior tiled floor and shallow street apron.
  box('concrete:#4e4a45', 0, -.12, -4.25, 7.5, .12, 8.5);
  floor('stone:#7e7b75', 0, .64, 7.5, 1.28, .001);
  const apron = ['stone:#8b8d88', 'stone:#82847f', 'stone:#949690', 'stone:#797b76'];
  for (let r = 0; r < 2; r++) for (let c = 0; c < 12; c++) {
    const x = -3.44 + c * .625, z = .30 + r * .625;
    q(apron[(r * 5 + c * 3) % 4], [x - .305, .004, z - .30], [x + .305, .004, z - .30],
      [x + .305, .004, z + .30], [x - .305, .004, z + .30]);
  }
  for (const s of both) box(CREAM, s * 3.69, 0, -4.25, .12, 3.42, 8.5);
  box(CREAM, 0, 0, -8.44, 7.5, 3.42, .12);
  box(CEIL, 0, 3.06, -4.25, 7.38, .12, 8.4);
  floor('stone:#8e8578', 0, -4.25, 7.26, 8.3, .002);
  const tiles = ['stone:#b9aea0', 'stone:#c4baac', 'stone:#afa598', 'stone:#bdb2a4'];
  for (let r = 0; r < 13; r++) for (let c = 0; c < 12; c++) {
    const x = -3.3275 + c * .605, z = -.15 - r * .625, k = tiles[(r * 7 + c * 3 + r * c) % 4];
    q(k, [x - .298, .006, z + .305], [x + .298, .006, z + .305],
      [x + .298, .006, z - .305], [x - .298, .006, z - .305]);
  }
  box('stone:#262421', 2.87, 0, -.02, 1.24, .025, .34);
  box('stone:#6a6963', 0, 0, -.02, 7.5, .028, .16);

  // Charcoal shopfront: plinth, posts and fascia with moulded lips.
  box(DARK, -.74, 0, -.08, 6.02, .46, .16);
  box(DARK, 3.61, 0, -.08, .28, .46, .16);
  box(EDGE, -.74, .085, .006, 6.02, .032, .028);
  box(EDGE, -.74, .405, .008, 6.02, .05, .035);
  box(EDGE, 3.61, .405, .008, .28, .05, .035);
  box('metal:#202629', -.74, 0, .006, 6.02, .07, .03);
  for (const [x, w] of [[-3.64, .22], [-.48, .20], [2.17, .20], [3.61, .28]]) {
    box(DARK, x, 0, -.08, w, 3.44, .16);
    box(EDGE, x, .46, .008, .035, 2.34, .028);
    box(EDGE, x - w / 2 + .025, .46, .012, .018, 2.32, .018);
    box(EDGE, x + w / 2 - .025, .46, .012, .018, 2.32, .018);
  }
  box(DARK, 0, 2.82, -.08, 7.5, .60, .16);
  box(EDGE, 0, 2.80, .012, 7.5, .032, .04);
  box(EDGE, 0, 3.37, .014, 7.5, .055, .05);
  box(EDGE, 0, 3.30, .010, 7.5, .012, .025);
  for (const x of [-.48, -.58, 2.07, 2.27]) box(EDGE, x, 2.82, .012, .025, .58, .025);

  // Two shallow-arched plate-glass windows and matching arched glass door.
  function archWin(x0, x1, yb, sp, rise, key, N, topY) {
    const c = (x0 + x1) / 2, hw = (x1 - x0) / 2;
    const ys = x => sp + rise * sqrt(Math.max(0, 1 - ((x - c) / hw) ** 2));
    for (let i = 0; i < N; i++) {
      const a = x0 + (x1 - x0) * i / N, d = x0 + (x1 - x0) * (i + 1) / N;
      q(key, [a, yb, -.045], [d, yb, -.045], [d, ys(d), -.045], [a, ys(a), -.045]);
      q(DARK, [a, ys(a), .001], [d, ys(d), .001], [d, topY, .001], [a, topY, .001]);
      rod(TRIM, [a, ys(a), .018], [d, ys(d), .018], .031, .031, 5);
    }
    for (const x of [x0, x1]) rod(TRIM, [x, yb, .018], [x, sp, .018], .037, .037, 5);
    box(TRIM, c, yb - .045, .025, x1 - x0 + .08, .045, .11);
    box(EDGE, c, yb, .055, x1 - x0 + .10, .018, .15);
  }
  archWin(-3.53, -.58, .46, 2.36, .44, GLASS, 16, 2.82);
  archWin(-.38, 2.07, .46, 2.36, .43, GLASS, 14, 2.82);
  // Door leaf, arch, kick panel, pull and terracotta plaque.
  box(DARK, 2.32, .04, -.08, .09, 2.78, .12);
  box(DARK, 3.42, .04, -.08, .09, 2.78, .12);
  box(DARK, 2.87, .05, -.07, 1.02, .37, .08);
  box(TRIM, 2.87, .40, -.035, 1.04, .035, .09);
  archWin(2.37, 3.37, .42, 2.34, .34, GLASS, 10, 2.82);
  box('metal:#8c754f', 2.785, 1.20, .002, .74, .18, .022);
  box('metal:#b2865c', 2.785, 1.215, .016, .66, .15, .012);
  rod('metal:#b9a37e', [2.38, .82, -.015], [2.38, 1.42, -.015], .014, .014, 6);
  rod('metal:#b9a37e', [2.38, .82, -.015], [2.43, .82, -.035], .011, .011, 5);
  rod('metal:#b9a37e', [2.38, 1.42, -.015], [2.43, 1.42, -.035], .011, .011, 5);
  // White vinyl frames and decorative arcs on both windows.
  const line = (a, d, r = .008) => rod('glow:#f8f2e4', a, d, r, r, 4);
  function vinylArch(x0, x1, y0, sp, rise, z) {
    line([x0, y0, z], [x1, y0, z], .010);
    line([x0, y0, z], [x0, sp, z], .010);
    line([x1, y0, z], [x1, sp, z], .010);
    const c = (x0 + x1) / 2, hw = (x1 - x0) / 2;
    for (let i = 0; i < 12; i++) {
      const a = PI * i / 12, e = PI * (i + 1) / 12;
      const p = t => [c + hw * cos(t), sp + rise * sin(t), z];
      line(p(a), p(e), .009);
    }
  }
  vinylArch(-2.86, -1.10, .95, 1.72, .31, -.018);
  vinylArch(-.10, 1.62, 1.00, 1.78, .30, -.018);
  // Four-point sparkles beside the right-window script.
  function sparkle(x, y, s, z) {
    line([x - s, y, z], [x + s, y, z], .007);
    line([x, y - s, z], [x, y + s, z], .007);
    for (const a of [.7, -.7]) {
      line([x - s * .55 * cos(a), y - s * .55 * sin(a), z], [x + s * .55 * cos(a), y + s * .55 * sin(a), z], .005);
      line([x - s * .55 * cos(a), y + s * .55 * sin(a), z], [x + s * .55 * cos(a), y - s * .55 * sin(a), z], .005);
    }
  }
  sparkle(-1.13, 2.05, .075, -.018); sparkle(1.53, 2.14, .07, -.018); sparkle(-.02, 1.28, .055, -.018);
  for (let i = 0; i < 3; i++) {
    const y = 1.05 + i * .05;
    line([.15 + i * .09, y, -.018], [.30 + i * .09, y, -.018], .006);
  }

  // Main lettering and window/door decals.
  sign(-2.02, 3.115, .018, 2.15, .36, '', 'Femme Chic', 'transparent', '#566267', 0);
  sign(.88, 3.115, .018, 1.90, .39, 'فم شیک', '', 'transparent', '#566267', 0);
  sign(-1.98, 1.73, -.016, 1.34, .68, 'فم شیک', 'PATISSERIE', 'transparent', '#f8f2e4', 0);
  sign(.76, 1.48, -.016, 1.38, .80, 'فم شیک', 'Patisserie', 'transparent', '#f8f2e4', 0);
  sign(2.87, 1.86, -.020, .66, .56, 'فم شیک', '7:30 - 22:00', 'transparent', '#f4efe2', 0);
  box('metal:#f0ebdf', 2.87, 1.54, -.021, .72, .012, .008);
  box('metal:#f0ebdf', 2.87, 2.23, -.021, .72, .012, .008);
  for (const s of both) box('metal:#f0ebdf', 2.87 + s * .36, 1.60, -.021, .012, .64, .008);
  for (const y of [2.04, 2.12]) box('metal:#f0ebdf', 2.87, y, -.021, .52, .007, .007);

  // Slatted metal canopy, recessed warm downlights, hanging spots and planter.
  box(CANOPY, 0, 3.405, .47, 7.45, .075, 1.06);
  box(EDGE, 0, 3.36, .99, 7.47, .145, .13);
  box('metal:#363e42', 0, 3.48, .60, 7.30, .055, .66);
  for (let i = 0; i < 4; i++) box('metal:#414b50', 0, 3.535, .36 + i * .14, 7.1, .025, .032);
  for (let i = 0; i < 6; i++) box('metal:#4b5458', 0, 3.398, -.02 + i * .16, 7.30, .016, .022);
  for (const x of [-3.15, -1.95, -.68, .58, 1.72, 2.78]) {
    b.disc('metal:#1d2224', x, .37, 3.355, .094, .094, .028, 14);
    b.disc('glow:#ffdf9d', x, .37, 3.350, .068, .068, .012, 14);
  }
  for (const [x, y] of [[-1.55, 2.91], [.95, 2.88]]) {
    rod(IRON, [x, 3.40, .20], [x, y + .10, .20], .008);
    b.lathe('metal:#252b2e', x, .20, y, [[.045, 0], [.062, .02], [.060, .075], [.035, .11], [0, .115]], 12);
    b.disc('glow:#ffe4aa', x, .20, y + .004, .036, .036, .01, 10);
  }
  box('metal:#282f32', 0, 3.49, .51, 6.82, .19, .52);
  box(EDGE, 0, 3.49, .775, 6.86, .04, .05);
  const greens = ['#405a28', '#5f7d35', '#779442', '#90a650', '#324c24', '#6a8739'];
  for (let i = 0; i < 48; i++) {
    const x = -3.30 + i * .14, z = .36 + (i * 37 % 5) * .085;
    const h = .13 + (i * 29 % 7) * .022;
    b.ball(greens[i % 6], x, 3.69 + ((i * 13) % 5) * .035, z, .21, h, .20, 5);
    if (i % 3 === 0) {
      const y = 3.85 + (i % 4) * .03, c = greens[(i + 2) % 6];
      q(c, [x - .05, y, z + .10], [x + .02, y + .15, z + .13], [x + .06, y + .09, z + .05], [x - .01, y - .02, z + .04]);
      q(greens[(i + 4) % 6], [x + .02, y, z + .08], [x + .11, y + .14, z + .10], [x + .12, y + .05, z - .02], [x + .03, y - .03, z - .02]);
    }
  }

  // Buff-brick upper storey with the lower edge of the dark-framed window.
  box(BRICK, 0, 3.42, -.10, 7.5, 1.30, .20);
  box('stone:#c9b89f', 0, 3.42, -.005, 7.5, .055, .035);
  box('metal:#2c3031', 1.25, 4.06, -.005, 1.78, .60, .05);
  box('glass:#60777d', 1.25, 4.10, .022, 1.66, .52, .018);
  box('metal:#2c3031', 1.25, 4.10, .030, .045, .52, .022);
  box('metal:#2c3031', 1.25, 4.35, .030, 1.66, .035, .022);
  box('stone:#c9b89f', 1.25, 4.00, .025, 1.92, .045, .10);
  box('metal:#2c3031', -2.45, 4.06, -.005, 1.25, .60, .05);
  box('glass:#60777d', -2.45, 4.10, .022, 1.14, .52, .018);
  box('stone:#c9b89f', -2.45, 4.00, .025, 1.38, .045, .09);

  // Interior ceiling lights, shelves, ceramics and rear arched artwork cart.
  for (const [x, z] of [[-2.2, -1.5], [.1, -1.5], [2.1, -1.5], [-2.2, -3.7], [.1, -3.7],
    [2.1, -3.7], [-2.2, -5.9], [.1, -5.9], [-1.4, -7.4]]) {
    b.disc('metal:#c9c3b5', x, z, 3.052, .09, .09, .006, 12);
    b.disc('glow:#ffe8b8', x, z, 3.044, .066, .066, .006, 12);
  }
  const SX0 = -3.20, SX1 = .35, SZ = -8.34, shelfY = [.62, 1.12, 1.62, 2.12, 2.52];
  for (const x of [-3.20, -2.31, -1.42, -.535, .35]) {
    rod(BRASS, [x, .32, -8.08], [x, 2.64, -8.08], .017, .017, 6);
    rod(BRASS, [x, .32, -8.32], [x, 2.64, -8.32], .012, .012, 5);
  }
  for (const y of shelfY) {
    box(SHELF, (SX0 + SX1) / 2, y, -8.21, SX1 - SX0, .035, .30);
    box(BRASS, (SX0 + SX1) / 2, y - .008, -8.055, SX1 - SX0, .022, .022);
    if (y < 2.50) box('glow:#ffe4ac', (SX0 + SX1) / 2, y - .034, -8.10, SX1 - SX0 - .12, .017, .022);
  }
  const ceramic = 'plaster:#f5f0e4';
  const cup = (x, z, y, s = 1, k = ceramic) => b.lathe(k, x, z, y,
    [[0, .005], [.034 * s, .005], [.036 * s, .074 * s], [.049 * s, .086 * s]], 6);
  const pot = (x, z, y, k = ceramic) => {
    b.ball(k, x, y + .065, z, .075, .064, .07, 7);
    b.disc(k, x, z, y + .122, .032, .032, .018, 8);
    rod(k, [x + .060, y + .07, z], [x + .12, y + .13, z], .013, .009, 5);
    rod(k, [x - .065, y + .075, z], [x - .105, y + .10, z], .011, .011, 5);
  };
  const jars = ['#b9443f', '#d9a24b', '#5f7f9c', '#7d8f67', '#d7b9ad'];
  for (let i = 0; i < 4; i++) {
    const x = -3.05 + i * .84;
    cup(x - .18, -8.15, .656, 1.0);
    cup(x + .12, -8.17, .656, .85, i % 2 ? '#e7d7c5' : ceramic);
    if (i < 2) pot(x - .02, -8.18, 1.156);
    box(jars[i % 5], x - .16, .656, -8.15, .12, .17, .11);
    box(jars[(i + 2) % 5], x + .18, 1.156, -8.14, .15, .20, .12);
    box(jars[(i + 1) % 5], x - .19, 1.656, -8.16, .13, .10, .10);
    cup(x + .14, -8.15, 1.656, .9, i % 2 ? '#e8d9ca' : ceramic);
    if (i % 2 === 0) pot(x - .02, -8.17, 2.156, ceramic);
    else box(jars[(i + 3) % 5], x - .02, 2.156, -8.17, .19, .13, .11);
    box('#3a3d40', x + .15, 2.556, -8.15, .16, .21, .12);
  }
  // Round pink/terracotta artwork on dark arched metal cart.
  for (const s of both) {
    rod(IRON, [1.14 + s * .47, .22, -8.10], [1.14 + s * .47, 2.35, -8.10], .020, .020, 6);
    rod(IRON, [1.14 + s * .47, .22, -8.32], [1.14 + s * .47, 2.35, -8.32], .016, .016, 5);
  }
  for (let i = 0; i < 8; i++) {
    const a = PI * i / 8, e = PI * (i + 1) / 8;
    for (const z of [-8.10, -8.32]) rod(IRON,
      [1.14 - .47 * cos(a), 2.35 + .47 * sin(a), z],
      [1.14 - .47 * cos(e), 2.35 + .47 * sin(e), z], .018, .018, 5);
  }
  for (const y of [.40, 1.34, 1.78]) box('wood:#2e3437', 1.14, y, -8.21, .92, .035, .25);
  b.ball('plaster:#d7a08b', 1.14, 2.18, -8.16, .34, .34, .028, 12);
  for (let i = 0; i < 12; i++) {
    const a = 2 * PI * i / 12, e = 2 * PI * (i + 1) / 12;
    rod('metal:#9a6658', [1.14 + .345 * cos(a), 2.18 + .345 * sin(a), -8.125],
      [1.14 + .345 * cos(e), 2.18 + .345 * sin(e), -8.125], .009, .007, 5);
  }
  rod('metal:#8e5d51', [.98, 1.99, -8.12], [1.14, 2.13, -8.12], .010, .008, 5);
  rod('metal:#8e5d51', [1.14, 2.13, -8.12], [1.31, 1.99, -8.12], .010, .008, 5);
  rod('metal:#8e5d51', [.98, 1.99, -8.12], [1.31, 1.99, -8.12], .010, .008, 5);
  rod('metal:#8e5d51', [1.09, 1.99, -8.12], [1.09, 2.32, -8.12], .008, .006, 5);
  box('wood:#2e3437', 1.14, .44, -8.20, .80, .38, .20);
  box('metal:#1f2426', 1.82, .14, -8.28, .48, .65, .24);
  box('metal:#b95778', 1.75, .56, -8.15, .09, .08, .012);
  box('metal:#caa8a0', 1.97, .60, -8.15, .12, .05, .012);
  // Left wall framed prints with warm abstract centres.
  for (const [z, c, r] of [[-4.45, '#c58855', .15], [-5.35, '#b86f58', .12]]) {
    box('wood:#564234', -3.615, 1.38, z, .026, .68, .52);
    box('plaster:#f2eadc', -3.598, 1.43, z, .012, .58, .43);
    b.ball(c, -3.588, 1.72, z, .008, r, r, 8);
    b.ball('#6f7a57', -3.586, 1.58, z + .08, .006, .09, .06, 6);
  }

  // Charcoal pastry counter with curved glass vitrine, cakes and pastries.
  const cx = .85, cz = -2.45, topY = .875;
  box('wood:#242d31', cx, 0, cz, 2.65, .82, .96);
  box('metal:#1c2225', cx, 0, cz + .485, 2.65, .075, .012);
  for (let i = 0; i < 6; i++) {
    box('wood:#303b3f', cx - 1.08 + i * .432, .10, cz + .485, .30, .66, .016);
    box('metal:#1f2629', cx - 1.08 + i * .432, .08, cz + .495, .24, .026, .018);
  }
  box('stone:#f1eee6', cx, .82, cz, 2.72, .055, 1.01);
  box('stone:#f8f6f0', cx, .872, cz - .02, 2.45, .028, .78);
  // Slanted glass front, top and ends.
  q('glass:#b5d2d6', [cx - 1.27, .88, -1.945], [cx + 1.27, .88, -1.945],
    [cx + 1.27, 1.50, -1.80], [cx - 1.27, 1.50, -1.80]);
  q('glass:#b5d2d6', [cx - 1.27, 1.50, -1.80], [cx + 1.27, 1.50, -1.80],
    [cx + 1.27, 1.50, -2.86], [cx - 1.27, 1.50, -2.86]);
  for (const s of both) q('glass:#b5d2d6', [cx + s * 1.27, .88, -1.945], [cx + s * 1.27, .88, -2.86],
    [cx + s * 1.27, 1.50, -2.86], [cx + s * 1.27, 1.50, -1.80]);
  rod(BRASS, [cx - 1.29, 1.50, -1.80], [cx + 1.29, 1.50, -1.80], .016, .016, 6);
  rod(BRASS, [cx - 1.29, 1.50, -2.86], [cx + 1.29, 1.50, -2.86], .014, .014, 6);
  rod(BRASS, [cx - 1.29, .88, -1.945], [cx + 1.29, .88, -1.945], .014, .014, 6);
  for (const s of both) rod(BRASS, [cx + s * 1.29, .88, -1.945], [cx + s * 1.29, 1.50, -1.80], .014, .014, 6);
  const tray2 = 1.17;
  box('stone:#f8f6f0', cx, tray2, -2.66, 2.16, .028, .30);
  for (const s of both) rod(BRASS, [cx + s * 1.05, .88, -2.62], [cx + s * 1.05, tray2, -2.62], .010, .010, 5);
  const jam = ['fabric:#c88b3f', 'fabric:#e9c65c', 'fabric:#8c3430', 'fabric:#563628', 'fabric:#a9b374', 'fabric:#f0dcb8'];
  const tart = (x, z, y, k, r = .062, crust = 'wood:#c78d50') => {
    b.lathe(crust, x, z, y, [[0, 0], [r, 0], [r * 1.04, .03], [r * .95, .052], [r * .68, .058], [0, .058]], 8);
    b.lathe(k, x, z, y + .055, [[0, 0], [r * .80, 0], [r * .78, .018], [r * .55, .03], [0, .034]], 8);
  };
  // Left-front mini tarts and choux.
  for (let i = 0; i < 3; i++) {
    tart(-.30 + i * .155, -2.14, .90, jam[i], .056);
    b.ball(jam[(i + 3) % 6], -.30 + i * .155, 1.02, -2.14, .018, .016, .016, 5);
  }
  // Back row: eclairs, choux and lemon tarts on the raised tray.
  for (let i = 0; i < 7; i++) {
    const x = -.22 + i * .285;
    if (i % 3 === 0) {
      box('wood:#cb9052', x, tray2 + .03, -2.66, .17, .045, .055);
      box('wood:#5e3b29', x, tray2 + .073, -2.66, .16, .011, .047);
    } else if (i % 3 === 1) {
      b.ball('wood:#d6a15d', x, tray2 + .07, -2.66, .055, .048, .052, 6);
      b.ball('#f0e2c6', x, tray2 + .109, -2.665, .034, .018, .030, 5);
    } else {
      tart(x, -2.66, tray2 + .03, 'fabric:#e7c154', .058, 'stone:#d4ad72');
      b.ball('#f4e7b2', x, tray2 + .105, -2.66, .023, .014, .023, 5);
    }
  }
  // Front right row of small pastries.
  for (let i = 0; i < 5; i++) {
    const x = 1.24 + i * .135;
    if (i % 2 === 0) {
      b.ball('wood:#c58b42', x, .955, -2.13, .052, .042, .048, 6);
    } else {
      tart(x, -2.13, .90, jam[(i + 1) % 6], .050);
    }
  }
  // Three full-size signature cakes on a white riser.
  box('stone:#f7f4ed', .68, .90, -2.26, 1.02, .022, .22);
  // Tiramisu with cocoa top and cream border.
  b.lathe('fabric:#ead8b5', .34, -2.26, .925, [[0, 0], [.100, 0], [.102, .082], [.094, .095], [0, .095]], 10);
  b.disc('fabric:#6d4a37', .34, -2.26, 1.018, .088, .088, .008, 14);
  for (let i = 0; i < 9; i++) {
    const a = 2 * PI * i / 9;
    b.ball('fabric:#f3e6cc', .34 + .082 * cos(a), 1.026, -2.26 + .082 * sin(a), .021, .020, .021, 5);
    b.ball('fabric:#7b5541', .34 + .060 * cos(a * 1.3), 1.033, -2.26 + .060 * sin(a * 1.3), .012, .007, .012, 4);
  }
  // Blueberry cream tart in a fluted golden shell.
  b.lathe('wood:#c98d4d', .68, -2.26, .925, [[0, 0], [.106, 0], [.112, .030], [.102, .075], [.088, .080], [0, .080]], 12, 1, .06);
  b.lathe('fabric:#f5ecdc', .68, -2.26, .998, [[0, 0], [.082, 0], [.072, .030], [.045, .050], [0, .056]], 10);
  for (let i = 0; i < 8; i++) {
    const a = 2 * PI * i / 8;
    b.ball('#2f334e', .68 + .049 * cos(a), 1.063, -2.26 + .049 * sin(a), .020, .018, .020, 5);
  }
  b.ball('#4f7c3c', .68, 1.075, -2.255, .022, .012, .020, 4);
  // Chocolate tart with piped swirl.
  b.lathe('wood:#6f472c', 1.02, -2.26, .925, [[0, 0], [.100, 0], [.106, .038], [.095, .068], [.080, .072], [0, .072]], 10);
  b.lathe('fabric:#513122', 1.02, -2.26, .990, [[.082, 0], [.078, .036], [.056, .050], [.026, .058], [0, .060]], 10);
  for (let i = 0; i < 6; i++) {
    const a = 2 * PI * i / 6;
    b.ball('fabric:#3e261b', 1.02 + .043 * cos(a), 1.049, -2.26 + .043 * sin(a), .025, .015, .016, 4);
  }
  // Black chalk price cards along the front tray and glass cloche with cookies.
  for (let i = 0; i < 8; i++) {
    const x = -.35 + i * .32;
    box('metal:#1c2124', x, .90, -2.04, .20, .075, .014);
    for (const y of [.932, .958]) box('stone:#f0ebdb', x - .012, y, -2.049, .11 - (y > .94 ? .03 : 0), .007, .004);
  }
  b.disc('glow:#f1ede3', 1.70, -2.40, .905, .215, .215, .018, 18);
  for (let i = 0; i < 7; i++) {
    const a = 1.7 * i, r = i === 0 ? 0 : .09 + (i % 3) * .025;
    b.ball('wood:#8b5d39', 1.70 + r * cos(a), .965 + (i % 2) * .02, -2.40 + r * sin(a), .047, .032, .043, 6);
  }
  b.lathe('glass:#cfe3e5', 1.70, -2.40, .922, [[.21, 0], [.21, .025], [.20, .12], [.155, .21], [.075, .275], [.022, .295], [.018, .32], [0, .335]], 12);
  b.ball('glass:#cfe3e5', 1.70, 1.267, -2.40, .028, .030, .028, 6);

  // Two-tier cake stand on a tall marble table just inside the left window.
  rod(IRON, [-2.05, .02, -1.12], [-2.05, .92, -1.12], .028, .022, 7);
  b.disc(IRON, -2.05, -1.12, .003, .21, .21, .028, 16);
  b.disc('stone:#f0ede5', -2.05, -1.12, .91, .33, .33, .04, 20);
  rod(BRASS, [-2.05, .95, -1.12], [-2.05, 1.25, -1.12], .015, .015, 6);
  b.disc('glass:#dce9ea', -2.05, -1.12, 1.05, .19, .19, .018, 16);
  b.disc('glass:#dce9ea', -2.05, -1.12, 1.25, .135, .135, .016, 14);
  for (let i = 0; i < 5; i++) {
    const a = 2 * PI * i / 5;
    tart(-2.05 + .12 * cos(a), -1.12 + .12 * sin(a), 1.068, jam[i], .036);
  }
  for (let i = 0; i < 3; i++) {
    const a = 2 * PI * i / 3;
    tart(-2.05 + .075 * cos(a), -1.12 + .075 * sin(a), 1.266, jam[i + 2], .028);
  }

  // White-clothed small dining tables and chairs inside.
  function clothTable(x, z, w = .72, d = .72, tint = '#f2f0e9') {
    box('fabric:' + tint, x, .735, z, w, .028, d);
    box('fabric:#e9e6de', x, .60, z + d / 2 + .003, w, .145, .014);
    box('fabric:#e9e6de', x, .60, z - d / 2 - .003, w, .145, .014);
    for (const s of both) box('fabric:#e9e6de', x + s * (w / 2 + .003), .60, z, .014, .145, d);
    const trimL = 'fabric:#c7d2d5';
    for (let i = 0; i < 5; i++) box(trimL, x, .592, z - d / 2 + .07 + i * d * .21, w + .012, .014, .018);
    rod(IRON, [x, .015, z], [x, .735, z], .026, .020, 6);
    b.disc(IRON, x, z, .004, .21, .21, .024, 12);
    for (const a of [PI / 4, 3 * PI / 4]) {
      const dx = cos(a) * .27, dz = sin(a) * .27;
      rod(IRON, [x, .035, z], [x + dx, .014, z + dz], .012, .012, 5);
      rod(IRON, [x, .035, z], [x - dx, .014, z - dz], .012, .012, 5);
    }
  }
  function diningChair(x, z, tx, tz, wood = 'wood:#e4dac5') {
    const a = Math.atan2(tx - x, tz - z), c = cos(a), s = sin(a);
    const p = (lx, ly, lz) => [x + lx * c + lz * s, ly, z - lx * s + lz * c];
    const bx = (key, lx, y, lz, w, h, d) => {
      const qq = [[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2]]
        .map(([u, v]) => p(lx + u, y, lz + v));
      b.quad(key, qq[0], qq[1], qq[2], qq[3]);
      b.quad(key, p(lx - w / 2, y + h, lz - d / 2), p(lx + w / 2, y + h, lz - d / 2),
        p(lx + w / 2, y + h, lz + d / 2), p(lx - w / 2, y + h, lz + d / 2));
    };
    bx(wood, 0, .42, 0, .40, .045, .40);
    bx('fabric:#e8e1d2', 0, .465, 0, .36, .035, .36);
    for (const i of [-1, 1]) for (const j of [-1, 1])
      rod(wood, p(i * .175, 0, j * .175), p(i * .16, .42, j * .16), .018, .016, 5);
    for (const i of [-1, 1]) rod(wood, p(i * .175, .42, -.175), p(i * .175, .89, -.195), .018, .016, 5);
    for (const lx of [-.12, -.04, .04, .12]) rod(wood, p(lx, .48, -.19), p(lx, .82, -.20), .011, .011, 4);
    bx(wood, 0, .85, -.19, .42, .05, .035);
  }
  const tables = [[-2.15, -2.55, 'wood:#3b3028'], [-2.20, -4.85, 'wood:#e4dac5'], [-.25, -6.15, 'wood:#e4dac5']];
  for (const [x, z, wd] of tables) {
    clothTable(x, z);
    diningChair(x - .62, z, x, z, wd);
    diningChair(x + .62, z, x, z, wd);
    cup(x + .12, z - .10, .765, .75);
    b.disc(ceramic, x - .12, z + .10, .765, .075, .075, .012, 12);
  }
  // Photo 7's tables are dressed with blue-grey cloth; add that on the front interior table.
  clothTable(-2.15, -2.55, .67, .67, '#eef0ed');
  // Hanging warm drum pendants.
  for (let i = 0; i < 5; i++) {
    const x = [-2.55, -1.10, .95, -1.95, 2.55][i], z = [-2.25, -4.05, -4.75, -6.25, -1.30][i];
    const y = [1.86, 2.02, 1.91, 2.08, 2.00][i];
    rod(IRON, [x, 3.05, z], [x, y + .19, z], .008, .008, 4);
    b.lathe(LIGHT, x, z, y, [[0, 0], [.13, 0], [.155, .015], [.16, .17], [.145, .19], [0, .19]], 12);
    b.disc('metal:#2a3032', x, z, y + .188, .085, .085, .022, 10);
  }

  // Sidewalk furniture: two cloth-draped tables and four mint velvet tub chairs.
  function sidewalkTable(x, z) {
    box(SILVER, x, .725, z, .61, .022, .45);
    box(WHITE, x, .747, z, .72, .022, .55);
    // Pale blue gingham weave on the cloth top.
    for (let i = 0; i < 5; i++) {
      const xx = x - .28 + i * .14;
      box(GING, xx, .769, z, .018, .0015, .53);
    }
    for (let i = 0; i < 4; i++) {
      const zz = z - .19 + i * .125;
      box(GING, x, .770, zz, .70, .0015, .016);
    }
    for (const s of both) {
      box(WHITE, x, .585, z + s * .284, .72, .162, .014);
      box(WHITE, x + s * .367, .585, z, .014, .162, .55);
      for (let i = 0; i < 6; i++) {
        const u = x - .30 + i * .12;
        b.ball('#f2f2ed', u, .578, z + s * .286, .056, .028, .012, 4);
      }
    }
    for (const s of both) for (let i = 0; i < 4; i++) {
      const zz = z - .20 + i * .135;
      b.ball('#f2f2ed', x + s * .370, .578, zz, .012, .028, .056, 4);
    }
    rod(SILVER, [x, .012, z], [x, .725, z], .024, .020, 6);
    for (const s of both) {
      rod(SILVER, [x, .022, z], [x + s * .25, .012, z], .012, .010, 4);
      rod(SILVER, [x, .022, z], [x, .012, z + s * .21], .012, .010, 4);
    }
  }
  function tubChair(x, z, a) {
    const c = cos(a), s = sin(a);
    const p = (lx, ly, lz) => [x + lx * c + lz * s, ly, z - lx * s + lz * c];
    const qq = (k, pts) => q(k, p(...pts[0]), p(...pts[1]), p(...pts[2]), p(...pts[3]));
    // Seat cushion with rounded corners in local plan.
    const seatPts = [[-.21, .15], [.21, .15], [.255, .06], [.255, -.08], [.19, -.19], [-.19, -.19], [-.255, -.08], [-.255, .06]];
    for (let i = 0; i < seatPts.length; i++) {
      const [u0, v0] = seatPts[i], [u1, v1] = seatPts[(i + 1) % seatPts.length];
      qq(MINT2, [[u0, .465, v0], [u1, .465, v1], [u1, .445, v1], [u0, .445, v0]]);
    }
    const cap = [p(0, .466, .02), p(-.255, .466, .06), p(-.21, .466, .15), p(0, .466, .17),
      p(.21, .466, .15), p(.255, .466, .06), p(.19, .466, -.19), p(0, .466, -.24),
      p(-.19, .466, -.19)];
    for (let i = 1; i < cap.length - 1; i++) q(MINT2, cap[0], cap[i], cap[i + 1], cap[i + 1]);
    // Barrel back wrapping the rear and sides; outer, inner and rolled top rim.
    const N = 9, a0 = -1.95, a1 = 1.95;
    for (let i = 0; i < N; i++) {
      const t0 = a0 + (a1 - a0) * i / N, t1 = a0 + (a1 - a0) * (i + 1) / N;
      const outer = (t, y) => [.305 * sin(t), y, -.255 * cos(t) + .01];
      const inner = (t, y) => [.265 * sin(t), y, -.215 * cos(t) + .01];
      const o0b = outer(t0, .38), o1b = outer(t1, .38), o0t = outer(t0, .79), o1t = outer(t1, .79);
      const i0b = inner(t0, .40), i1b = inner(t1, .40), i0t = inner(t0, .775), i1t = inner(t1, .775);
      qq(MINT, [o0b, o1b, o1t, o0t]);
      qq(MINT2, [i0b, i0t, i1t, i1b]);
      qq(MINT2, [o0t, o1t, i1t, i0t]);
      qq(MINT, [o0b, i0b, i1b, o1b]);
    }
    // Rolled/piped rim and thin black sled frame.
    for (let i = 0; i < N; i++) {
      const t0 = a0 + (a1 - a0) * i / N, t1 = a0 + (a1 - a0) * (i + 1) / N;
      rod('fabric:#a7c9ba', p(.287 * sin(t0), .795, -.236 * cos(t0) + .01),
        p(.287 * sin(t1), .795, -.236 * cos(t1) + .01), .015, .015, 4);
    }
    for (const i of [-1, 1]) for (const j of [-1, 1]) {
      rod(IRON, p(i * .20, .41, j * .15), p(i * .23, .06, j * .18), .014, .012, 5);
      rod(IRON, p(i * .23, .06, j * .18), p(i * .23, .02, j * .18), .014, .012, 5);
    }
    for (const i of [-1, 1]) {
      rod(IRON, p(i * .23, .025, -.22), p(i * .23, .025, .167), .015, .015, 5);
      for (const j of [-1, .3]) rod(IRON, p(i * .23, .025, j * .22), p(i * .23, .14, j * .20), .012, .012, 4);
    }
    for (const j of [-1, 1]) rod(IRON, p(-.23, .025, j * .22), p(.23, .025, j * .22), .015, .015, 5);
  }
  sidewalkTable(-2.05, .58);
  sidewalkTable(.78, .58);
  // Left table is turned so its cloth corner hangs toward the viewer.
  box(WHITE, -2.05, .585, .868, .51, .162, .012);
  tubChair(-2.71, .58, PI / 2);
  tubChair(-1.39, .58, -PI / 2);
  tubChair(.12, .58, PI / 2);
  tubChair(1.44, .58, -PI / 2);
  // Tiny white cup on the left sidewalk table as in the wide frontage view.
  cup(-2.04, .52, .770, .8);
  b.disc(ceramic, -2.04, .52, .770, .085, .085, .012, 12);
}
