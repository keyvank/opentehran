// Eastgah Food Hall (رستوران ایستگاه), 855 Enghelab St, Tehran.
// Researched from the Google Maps listing 0x3f8e01f1abd20977:0x843f12da0502fb37
// and 19 of its user/owner photos (exterior g01/g04, hall g03/g11/g18, coffee bar g13,
// kitchen stalls g12/g14, garden g07/g08/g10, food g00/g02/g05/g06/g09/g15/g16/g17).
// 15.8 x 16.6 m footprint measured from the OSM food-court building polygon on Enghelab.

const HALL = 10.2, W = 15.8, HW = 7.9, MZ = 3.55;

// x, z, width, depth, finish, chair/bistro finish
const TABLES = [
  [-2.75, -2.65, 1.45, .82, 'teal', 'dark'],
  [-2.75, -4.85, 1.45, .82, 'teal', 'dark'],
  [-2.75, -7.05, 1.45, .82, 'teal', 'dark'],
  [-4.30, -2.65, 1.20, .80, 'pale', 'dark'],
  [-4.30, -7.05, 1.20, .80, 'wood', 'rust'],
  [ 1.05, -4.25, 1.45, .82, 'pale', 'dark'],
  [ 1.05, -6.35, 1.45, .82, 'teal', 'dark'],
  [ 1.05, -8.35, 1.45, .82, 'pale', 'dark'],
  [ 4.55, -2.10, 1.35, .78, 'wood', 'rust'],
  [ 4.55, -4.05, 1.35, .78, 'wood', 'rust'],
  [ 4.55, -6.00, 1.35, .78, 'grey', 'dark'],
  [ 4.55, -7.90, 1.35, .78, 'wood', 'rust'],
];
const RED_TABLES = [
  [3.65, -12.05, 1.15, .78, 'red'],
  [4.55, -14.35, 1.15, .78, 'red'],
];
const TABLE_TOP = { teal: 'wood:#3ea9a1', pale: 'wood:#b9cfa9', wood: 'wood:#b27a4a', grey: 'wood:#a8aaa8', red: 'wood:#b84335' };

export const venue = {
  name: 'Eastgah Food Hall',
  fa: 'رستوران ایستگاه',
  photos: [
    'https://www.google.com/maps/place/Eastgah+Food+Hall/@35.7014734,51.4066509,19z/data=!4m2!3m1!1s0x3f8e01f1abd20977:0x843f12da0502fb37', // place page; 19 photos inspected via the place preview (g00-g18)
    'https://www.google.com/maps/place/Eastgah+Food+Hall/data=!4m2!3m1!1s0x3f8e01f1abd20977:0x843f12da0502fb37', // same listing, Persian secondary name رستوران ایستگاه, plate no.855 Enghelab St
  ],
  observed: 'Exact branch: Google Maps POI Eastgah Food Hall / رستوران ایستگاه, plate no.855, Enghelab St (35.7014734, 51.4066509), matching the roster pin and the OSM food_court footprint. Exterior: two-storey warm tan brick frontage, three tall dark-green steel-framed glazed bays with the central gable glazing behind huge red 3D Persian letters ایستگاه on a green steel truss and gooseneck lamp; grey stone plinth, green cornice bands, black planters with clipped shrubs flank a tall double glass door. Interior: double-height hall under a pitched corrugated steel roof with exposed dark green beams, purlins and long black spiral ducts with ring vents; brick and grey-painted brick walls, large triangular glowing gable and clerestory windows; left wall of sage corrugated-metal kitchen stalls with open hatches, white tiled kitchens, black counter, utensil crocks and red آشپزخانه / KITCHEN sign; rear-left black coffee bar against grey painted brick with huge red ایستگاه wall letters, espresso machine, pastry display, white backsplash and warm backlit stair wall; right-front green steel mezzanine with glass rail and open stair; orange vertical-slat banquette, turquoise dimpled and pale-green/wood tables, dark shells and rust chairs, concrete tile floor, dark green tile apron, big potted ficus; garden courtyard behind glass with brick planters and perforated brick screen, terracotta potted bamboo, long pale terracotta communal table, red tables, red door, stair rail, string bulbs and warm uplights.',
  estimated: 'The OSM plot is 15.8 x 16.6 m; the front hall footprint and exact bay widths are scaled from the angled frontage photo and the verified 8.55 m street frontage context, and the rear garden is compressed into the remaining depth. Hidden back-of-house, exact mezzanine extent, stall count and furniture arrangement behind the camera are inferred from the overlapping views. Some menu boards, small signage, plant species, ceiling skylight geometry and kitchen equipment are simplified in original geometry; people and food are omitted.',
  width: W, depth: 16.6, entry: 0,
  eye: [-3.15, 7.25, 0.23],
  aim: [0.35, -1.0],
  solids: [
    [-7.86, -8.3, .10, 8.3], [7.86, -8.3, .10, 8.3], [0, -16.42, 7.9, .18],
    [-4.675, -.17, 3.225, .19], [4.675, -.17, 3.225, .19],
    [-2.15, .28, .27, .27], [2.15, .28, .27, .27],
    [-3.20, -10.05, 2.35, .15], [2.90, -10.05, 3.65, .10], [7.15, -10.05, .72, .15],
    [-6.50, -5.05, 1.42, 3.92], [-3.18, -9.45, 2.22, .54],
    [3.32, -3.12, .34, 1.45], [7.30, -2.70, .56, 1.90],
    [2.32, -1.10, .10, .10], [2.32, -2.60, .10, .10], [2.32, -4.40, .10, .10],
    [1.65, -2.55, .28, .28], [3.00, -9.20, .32, .32],
    ...TABLES.map(([x, z, w, d]) => [x, z, w / 2 + .20, d / 2 + .62]),
    ...RED_TABLES.map(([x, z, w, d]) => [x, z, w / 2 + .25, d / 2 + .60]),
    [-1.60, -13.30, 1.20, 2.15],
    [-7.18, -13.45, .48, 2.35], [7.18, -13.45, .48, 2.35],
  ],
};

export function draw(b, sign) {
  const { sin, cos, PI, abs } = Math, tau = 2 * PI;
  const box = b.box.bind(b), q = b.quad.bind(b), floor = b.floor.bind(b);
  const rod = b.rod.bind(b), disc = b.disc.bind(b), lathe = b.lathe.bind(b), ball = b.ball.bind(b);

  const brick = 'brick:#ad7658', brickIn = 'brick:#a97457', brickWarm = 'brick:#b37d5f';
  const green = 'metal:#28463c', darkGreen = 'metal:#1d332c', black = 'metal:#1b1d1c';
  const steel = 'metal:#343836', duct = 'metal:#3a3e3c', red = 'metal:#c9433a';
  const glass = 'glass:#9db8b3', glassDark = 'glass:#8fa9a5';
  const sage = ['metal:#8e9383', 'metal:#858b7b', 'metal:#999e8e', 'metal:#7e8475'];
  const floorTones = ['stone:#565751', 'stone:#4c4e49', 'stone:#52544e', 'stone:#484a45'];

  // Floors, apron tiles, garden pavers.
  box('stone:#3a3935', 0, -.18, -8.3, W, .18, 16.6);
  for (let i = 0; i < 12; i++) for (let j = 0; j < 8; j++) {
    const x = -7.15 + i * 1.3, z = -.95 - j * 1.22;
    floor(floorTones[(i + j * 3) % 4], x, z, 1.265, 1.185, .004);
  }
  floor('tile:#293f35', -4.72, -5.05, 1.55, 7.75, .006);
  floor('tile:#253a31', -3.18, -9.28, 4.25, 1.35, .006);
  floor('stone:#6b6c67', 0, -.12, 2.7, .34, .008);
  floor('stone:#43443f', 0, -13.4, 15.7, 6.25, .004);
  for (let z = -11.1; z > -16.1; z -= 1.15) floor('stone:#333530', 0, z, 15.7, .025, .007);
  for (let x = -6.3; x < 7; x += 1.35) floor('stone:#333530', x, -13.4, .025, 6.25, .007);

  // ---------------- Front facade ----------------
  // Stone plinth under the two large window bays.
  for (const s of [-1, 1]) {
    box('stone:#5c605d', s * 4.675, 0, -.175, 6.45, .48, .36);
    box(brick, s * 7.375, .48, -.175, 1.05, 6.87, .36);
    box(brick, s * 1.85, .48, -.175, .80, 6.87, .36);
    box(brick, s * 4.55, 6.22, -.175, 4.60, 1.13, .36);
    // tall steel-framed window bays
    const x0 = s * 4.55 - 2.30, x1 = s * 4.55 + 2.30;
    q(glass, [x0, .55, -.16], [x1, .55, -.16], [x1, 6.22, -.16], [x0, 6.22, -.16]);
    box(green, s * 4.55, .48, -.09, 4.72, .11, .17);
    box(green, s * 4.55, 6.14, -.09, 4.72, .11, .17);
    for (let k = 0; k <= 5; k++) box(green, x0 + k * .92, .55, -.09, .075, 5.62, .17);
    for (const y of [2.55, 4.55]) box(green, s * 4.55, y, -.09, 4.60, .065, .16);
    box('stone:#6c706c', s * 4.55, .41, -.04, 4.84, .10, .38);
    // projecting dark green canopy / gutter band
    box(darkGreen, s * 4.55, 4.10, .115, 4.72, .15, .50);
    rod(black, [s * 4.55 - 2.34, 4.07, .365], [s * 4.55 + 2.34, 4.07, .365], .042, .042, 6);
    // little white security camera on each pier
    box('#d8d6cc', s * 1.85, 2.34, .025, .09, .07, .12);
  }
  // central bay brick backing and recessed gable glazing
  box(brick, 0, 4.05, -.29, 2.90, 3.30, .18);
  const gableKey = '#acc7ca';
  q(gableKey, [-1.35, 4.38, -.17], [1.35, 4.38, -.17], [1.35, 5.62, -.17], [-1.35, 5.62, -.17]);
  q(gableKey, [-1.35, 5.62, -.17], [0, 5.62, -.17], [0, 7.20, -.17], [0, 7.20, -.17]);
  q(gableKey, [0, 5.62, -.17], [1.35, 5.62, -.17], [0, 7.20, -.17], [0, 7.20, -.17]);
  for (const s of [-1, 1]) {
    box(green, s * 1.35, 4.32, -.11, .07, 1.34, .13);
    box(green, s * .675, 4.38, -.11, .055, 1.25, .12);
    rod(green, [s * 1.35, 5.62, -.11], [0, 7.20, -.11], .045, .045, 6);
    box(green, s * .675, 5.62, -.11, .05, .78, .10);
  }
  box(green, 0, 5.60, -.11, 2.76, .075, .13);
  box(green, 0, 4.34, -.11, 2.76, .07, .13);
  box(green, 0, 5.90, -.11, .05, 1.15, .12);
  // luminous interior side of the gable (seen blue in night photos)
  const blue = 'glow:#8bbdc9';
  q(blue, [-1.35, 4.38, -.395], [1.35, 4.38, -.395], [1.35, 5.62, -.395], [-1.35, 5.62, -.395]);
  q(blue, [-1.35, 5.62, -.395], [0, 5.62, -.395], [0, 7.20, -.395], [0, 7.20, -.395]);
  q(blue, [0, 5.62, -.395], [1.35, 5.62, -.395], [0, 7.20, -.395], [0, 7.20, -.395]);
  for (const s of [-1, 1]) {
    box(green, s * 1.35, 4.32, -.405, .07, 1.34, .06);
    box(green, s * .675, 4.38, -.405, .055, 1.25, .06);
    box(green, s * .675, 5.62, -.405, .05, .74, .05);
    rod(green, [s * 1.35, 5.62, -.405], [0, 7.20, -.405], .04, .04, 5);
  }
  box(green, 0, 5.60, -.405, 2.76, .06, .06);
  box(green, 0, 5.88, -.405, .05, 1.14, .05);

  // tall double glass entrydoor with transom and sidelights
  q(glassDark, [-1.34, .10, -.16], [1.34, .10, -.16], [1.34, 3.98, -.16], [-1.34, 3.98, -.16]);
  box(darkGreen, 0, .04, -.10, 2.78, .14, .17);
  box(darkGreen, 0, 3.96, -.10, 2.78, .10, .17);
  for (const x of [-1.35, -0.68, 0, 0.68, 1.35]) box(darkGreen, x, .08, -.10, x === 0 ? .025 : .07, x === 0 ? 2.70 : 3.92, .17);
  box(darkGreen, 0, 2.77, -.10, 2.72, .065, .17);
  for (const x of [-.92, -.45, .45, .92]) box(darkGreen, x, 2.84, -.10, .05, 1.12, .14);
  for (const s of [-1, 1]) {
    rod(black, [s * .085, .86, -.015], [s * .085, 1.58, -.015], .022, .022, 6);
    for (const y of [.98, 1.46]) rod(black, [s * .085, y, -.015], [s * .085, y, -.14], .014, .014, 5);
  }
  box(darkGreen, 0, 4.10, .12, 3.02, .15, .5);
  rod(black, [-1.53, 4.07, .365], [1.53, 4.07, .365], .042, .042, 6);
  // top coping
  box('metal:#282b2a', 0, 7.35, -.17, W, .09, .43);

  // red Persian facade letters on a green triangulated truss
  const sz = .33;
  rod(green, [-2.78, 6.02, sz], [2.78, 6.02, sz], .042, .042, 6);
  rod(green, [-2.78, 4.62, sz], [2.78, 4.62, sz], .042, .042, 6);
  for (const x of [-2.78, -1.85, -.92, 0, .92, 1.85, 2.78]) rod(green, [x, 4.62, sz], [x, 6.02, sz], .038, .038, 5);
  for (let k = 0; k < 6; k++) {
    const a = -2.78 + k * .927, c = a + .927;
    rod(green, [a, k % 2 ? 6.02 : 4.62, sz], [c, k % 2 ? 4.62 : 6.02, sz], .03, .03, 5);
  }
  for (const x of [-2.1, 2.1]) for (const y of [4.78, 5.86]) rod(green, [x, y, 0], [x, y, sz], .035, .035, 5);
  sign(0, 5.28, .47, 4.85, 1.08, 'ایستگاه', '', 'transparent', '#ca423b', 0);
  // gooseneck lamp above the sign
  rod(black, [-1.62, 7.24, .02], [-1.22, 7.63, .30], .035, .035, 6);
  rod(black, [-1.22, 7.63, .30], [-.72, 7.63, .60], .035, .035, 6);
  box('metal:#212524', -.64, 7.53, .60, .38, .09, .24);

  // blue address plaque and flanking topiary planters
  box('#1c5ea7', -1.85, 1.86, .015, .17, .22, .025);
  for (let k = 0; k < 3; k++) box('#e8edf3', -1.85, 1.91 + k * .045, .032, .10 - k * .015, .018, .01);
  for (const s of [-1, 1]) {
    box('metal:#242624', s * 2.15, 0, .28, .50, .54, .50);
    box('metal:#2f302e', s * 2.15, .50, .28, .44, .05, .44);
    rod('wood:#5b4430', [s * 2.15, .52, .28], [s * 2.15, 1.42, .28], .035, .025, 5);
    ball('fabric:#3d6a32', s * 2.15, 1.37, .28, .32, .42, .32, 6);
    for (let k = 0; k < 7; k++) {
      const a = k * 2.3, y = 1.17 + (k % 4) * .13, r = .30;
      leafQ('#4b7a38', [s * 2.15 + cos(a) * r, y, .28 + sin(a) * r], .18, .06, a, .25 + (k % 3) * .1);
    }
  }

  // ---------------- Hall envelope, roof, clerestory ----------------
  const yFront = z => 6.90 + 1.38 * (z + .35) / 4.65;
  const yRear = z => 6.00 + 2.28 * (-10.2 - z) / 5.2;
  const yRoof = z => z > -5 ? 6.90 + 1.38 * (z + .35) / 4.65 : 6.00 + 2.28 * (-10.2 - z) / 5.2;
  for (const s of [-1, 1]) {
    const xw = s * 7.82;
    box(brickIn, xw, 0, -5.275, .16, 5.90, 9.85);
    const xq = s * 7.74;
    q(brickIn, [xq, 5.90, -.35], [xq, 6.90, -.35], [xq, 8.28, -5.0], [xq, 5.90, -5.0]);
    q(brickIn, [xq, 5.90, -5.0], [xq, 8.28, -5.0], [xq, 6.00, -10.2], [xq, 5.90, -10.2]);
    // tall side clerestory ribbons
    const wx = s * 7.725;
    q('glow:#c8dcd7', [wx, 4.42, -1.15], [wx, 4.42, -8.85], [wx, 5.66, -8.85], [wx, 5.66, -1.15]);
    for (let z = -1.15; z >= -8.85; z -= 1.1) box(green, s * 7.70, 4.40, z, .06, 1.28, .065);
    box(green, s * 7.70, 4.96, -5.0, .06, .055, 7.8);
  }
  // pitched corrugated roof (ridge at z=-5)
  q('metal:#727872', [-7.9, 6.90, -.35], [7.9, 6.90, -.35], [7.9, 8.28, -5.0], [-7.9, 8.28, -5.0]);
  q('metal:#6c716c', [-7.9, 8.28, -5.0], [7.9, 8.28, -5.0], [7.9, 6.00, -10.2], [-7.9, 6.00, -10.2]);
  for (let k = 0; k < 12; k++) {
    const x = -7.2 + k * 1.31;
    rod('metal:#5d625d', [x, 6.95, -.4], [x, 8.31, -5.0], .022, .022, 3);
    rod('metal:#5d625d', [x, 8.31, -5.0], [x, 6.05, -10.15], .022, .022, 3);
  }
  for (const z of [-.95, -2.25, -3.6, -5.0, -6.15, -7.45, -8.85]) {
    const y = yRoof(z) - .15;
    box(green, 0, y, z, 15.25, .16, .17);
  }
  for (const x of [-7.15, -4.75, -2.35, 0, 2.35, 4.75, 7.15]) {
    rod(green, [x, 6.86, -.35], [x, 8.24, -5.0], .05, .05, 4);
    rod(green, [x, 8.24, -5.0], [x, 5.98, -10.2], .05, .05, 4);
  }
  // exposed green tie beams and hangers
  for (const z of [-2.4, -7.5]) {
    box(green, 0, 5.80, z, 15.3, .14, .14);
    for (const x of [-5.8, -2.9, 2.9, 5.8]) rod(green, [x, 5.87, z], [x, yRoof(z) - .1, z], .04, .04, 4);
  }
  // warm skylight strips
  q('glow:#d9e8df', [2.2, 7.76, -2.7], [5.2, 7.76, -2.7], [5.2, 8.20, -4.15], [2.2, 8.20, -4.15]);
  q('glow:#d9e8df', [-2.6, 8.10, -6.05], [1.8, 8.10, -6.05], [1.8, 6.95, -8.7], [-2.6, 6.95, -8.7]);
  for (const s of [-1, 1]) for (let k = 0; k < 4; k++) {
    const x = s * (2.9 + k * .65), z = -1.35 - k * .55;
    box('metal:#252826', x, 5.85, z, .32, .09, .28);
    box('glow:#ffe2a6', x, 5.81, z + .05, .20, .04, .16);
  }

  // Interior rear wall, coffee-bar wall, garden glazing.
  box(brickIn, -6.62, 0, -10.075, 2.24, 5.90, .25);
  box(brickIn, 7.145, 0, -10.075, 1.19, 5.90, .25);
  box(brickIn, -3.20, 0, -10.075, 4.60, 5.90, .25);
  box('plaster:#e6e1d3', -3.20, 0, -9.925, 4.42, 1.92, .05);
  box('brick:#5d6360', -3.20, 1.90, -9.925, 4.55, 4.00, .05);
  box(green, -3.20, 1.86, -9.90, 4.55, .09, .10);
  // big red Persian wall letters behind the coffee bar
  sign(-3.20, 4.08, -9.885, 3.55, 1.02, 'ایستگاه', '', 'transparent', '#d43b32', 0);
  for (const x of [-4.45, -1.95]) {
    box('metal:#232625', x, 4.95, -9.80, .16, .07, .16);
    box('glow:#ffdf9f', x, 4.90, -9.72, .11, .035, .09);
  }
  // glazed garden wall with black-green steel frames
  const gx0 = -.75, gx1 = 6.55;
  q(glass, [gx0, .08, -10.08], [gx1, .08, -10.08], [gx1, 4.86, -10.08], [gx0, 4.86, -10.08]);
  box(brickIn, 2.90, 4.86, -10.075, 7.30, 1.04, .25);
  box(darkGreen, 2.90, 4.82, -10.01, 7.36, .10, .15);
  for (const x of [gx0, .65, 2.0, 2.9, 3.8, 5.2, gx1]) box(darkGreen, x, .06, -10.02, .085, 4.80, .15);
  box(darkGreen, 2.90, 2.84, -10.02, 7.3, .075, .15);
  box(darkGreen, 2.90, .06, -10.02, 7.3, .08, .15);
  for (const s of [-1, 1]) rod(black, [2.9 + s * .12, .85, -9.94], [2.9 + s * .12, 1.55, -9.94], .022, .022, 5);

  // ---------------- Left wall kitchen stalls ----------------
  box('brick:#222322', -6.50, 0, -5.05, 2.40, 1.0, 7.70);
  box('metal:#1b1c1b', -6.37, 1.0, -5.05, 2.74, .09, 7.82);
  box('tile:#e8e4d8', -7.60, 1.06, -5.05, .06, 1.36, 7.70);
  box('metal:#2e3230', -6.55, 2.36, -5.05, 2.1, .06, 7.7);
  box('metal:#a6a9a4', -7.38, 1.76, -5.05, .42, .04, 7.35);
  box('metal:#9b9f9a', -7.40, 2.06, -5.05, .36, .04, 7.35);
  box('glow:#fff0ce', -5.46, 2.28, -5.05, .07, .035, 7.0);
  for (const z of [-1.20, -3.10, -5.00, -6.90, -8.80]) box(green, -5.23, 1.02, z, .12, 1.34, .11);
  box(green, -5.23, 2.34, -5.05, .12, .10, 7.78);
  box('metal:#8d9282', -5.265, 2.40, -5.05, .055, 1.35, 7.78);
  for (let k = 0; k < 33; k++) {
    const z = -1.36 - k * .235;
    box(sage[k % 4], -5.225, 2.43, z, .05, 1.29, .17);
  }
  box(green, -5.23, 2.39, -5.05, .10, .075, 7.84);
  box(green, -5.23, 3.72, -5.05, .10, .08, 7.84);
  // kitchen interior equipment, pots and pans
  for (const z of [-2.1, -4.2, -6.2, -7.7]) {
    box('metal:#6f7572', -6.50, 1.08, z, .92, .55, .52);
    box('metal:#303331', -6.50, 1.63, z, .88, .07, .48);
    lathe('metal:#8c918d', -6.05, z, 1.79, [[.16, 0], [.18, .04], [.17, .19], [.15, .19]], 8);
  }
  for (let k = 0; k < 5; k++) {
    const z = -2.7 - k * .9;
    disc('metal:#555a57', -7.28, z, 1.80, .15, .15, .025, 10);
    box('metal:#3f4341', -7.48, 1.97, z, .04, .13, .04);
  }
  // utensil crocks and serving counter clutter
  for (let k = 0; k < 12; k++) {
    const z = -1.66 - k * .57, x = -5.42;
    lathe('#e8dfc8', x, z, 1.09, [[.065, 0], [.09, .025], [.08, .07], [.092, .18]], 8);
    for (let u = 0; u < 2; u++) {
      const a = u * 3.14 + k * .7;
      rod('metal:#303230', [x + cos(a) * .035, 1.24, z + sin(a) * .035],
        [x + cos(a) * .07, 1.46 + (u % 2) * .05, z + sin(a) * .07], .008, .01, 4);
    }
  }
  for (const z of [-1.9, -3.4, -6.6]) {
    box('metal:#2c2e2c', -5.55, 1.09, z, .35, .045, .55);
    lathe('#ddd5bd', -5.55, z, 1.13, [[.12, 0], [.16, .03], [.15, .12]], 8);
  }
  // stacked bowls in the hatches
  for (const z of [-2.8, -5.6, -7.9]) {
    for (let k = 0; k < 3; k++) lathe('#e2dcc9', -5.72, z, 1.09 + k * .05, [[.08, 0], [.14, .04], [.10, .055]], 8);
  }

  // kitchen sign and orange directional arrows on the cladding
  sign(-5.195, 3.03, -4.55, 1.22, .60, 'آشپزخانه', 'KITCHEN', '#ef4a2e', '#1c1815', PI / 2);
  for (const [zc, dir] of [[-5.38, 1], [-3.72, -1]]) {
    q('#ea4a2e', [-5.195, 2.91, zc], [-5.195, 2.91, zc + dir * .30], [-5.195, 3.00, zc + dir * .30], [-5.195, 3.00, zc]);
    q('#ea4a2e', [-5.195, 3.00, zc + dir * .30], [-5.195, 3.00, zc + dir * .42], [-5.195, 3.14, zc + dir * .30], [-5.195, 3.00, zc + dir * .30]);
    q('#ea4a2e', [-5.195, 3.14, zc + dir * .30], [-5.195, 3.14, zc + dir * .42], [-5.195, 3.27, zc + dir * .30], [-5.195, 3.14, zc + dir * .30]);
  }
  // light green serving cart
  for (const s of [-1, 1]) {
    box('metal:#b8c79d', -4.22 + s * .27, .45, -7.85, .035, .50, .035);
    box('metal:#b8c79d', -4.22 + s * .27, .88, -7.85, .035, .48, .035);
  }
  box('metal:#aebf96', -4.22, .42, -7.85, .68, .045, .48);
  box('metal:#aebf96', -4.22, .86, -7.85, .68, .045, .48);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    disc('metal:#232524', -4.22 + sx * .28, -7.85 + sz * .19, .0, .055, .055, .05, 8);
    box('metal:#aebf96', -4.22 + sx * .28, .10, -7.85 + sz * .19, .035, .36, .035);
  }
  for (let k = 0; k < 3; k++) lathe('#e9dfc2', -4.42 + k * .2, -7.78, .905, [[.07, 0], [.09, .03], [.08, .16]], 8);
  box('metal:#c95536', -4.08, .905, -7.94, .30, .035, .22);

  // ---------------- Coffee bar (rear-left) ----------------
  box('metal:#181a19', -3.18, 0, -9.45, 4.20, 1.04, .88);
  box('metal:#242625', -3.18, 1.04, -9.45, 4.34, .07, 1.04);
  for (let k = 0; k < 9; k++) box('metal:#202221', -5.0 + k * .46, .05, -9.005, .022, .96, .025);
  // back shelves and glassware
  for (const y of [1.98, 2.32]) {
    box('metal:#aeb1ac', -3.18, y, -9.86, 3.55, .035, .18);
    for (let k = 0; k < 4; k++) lathe(k % 2 ? '#d9d7ce' : '#b9c8c3', -4.25 + k * .72, -9.84, y + .035, [[.045, 0], [.055, .025], [.04, .10]], 6);
  }
  // espresso machine
  box('metal:#c6c9c4', -4.35, 1.11, -9.42, .84, .47, .55);
  box('metal:#d9dad6', -4.35, 1.58, -9.42, .78, .06, .50);
  box('metal:#2b2e2c', -4.35, 1.64, -9.42, .70, .035, .42);
  for (const dx of [-.22, .12]) {
    box('metal:#3a3e3c', -4.35 + dx, 1.28, -9.145, .13, .10, .10);
    rod('metal:#a3a6a2', [-4.35 + dx, 1.26, -9.10], [-4.35 + dx, 1.14, -9.08], .025, .02, 5);
    box('glow:#f2e7cb', -4.35 + dx, 1.52, -9.138, .24, .035, .02);
  }
  rod('metal:#c9cbc7', [-3.87, 1.46, -9.35], [-3.76, 1.22, -9.15], .018, .015, 4);
  // grinder
  box('metal:#2d302e', -4.93, 1.11, -9.42, .24, .45, .28);
  lathe('glass:#8c938e', -4.93, -9.42, 1.56, [[.07, 0], [.115, .06], [.10, .19]], 8);
  // glass pastry case
  box('metal:#282b2a', -2.45, 1.11, -9.45, 1.15, .10, .64);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(black, -2.45 + sx * .55, 1.21, -9.45 + sz * .30, .035, .55, .035);
  q(glass, [-3.0, 1.21, -9.14], [-1.9, 1.21, -9.14], [-1.9, 1.74, -9.14], [-3.0, 1.74, -9.14]);
  q(glass, [-3.0, 1.21, -9.76], [-1.9, 1.21, -9.76], [-1.9, 1.74, -9.76], [-3.0, 1.74, -9.76]);
  for (const sx of [-1, 1]) q(glass, [-2.45 + sx * .55, 1.21, -9.75], [-2.45 + sx * .55, 1.21, -9.15], [-2.45 + sx * .55, 1.74, -9.15], [-2.45 + sx * .55, 1.74, -9.75]);
  box('glass:#a9bdb9', -2.45, 1.48, -9.45, 1.06, .025, .55);
  for (let k = 0; k < 5; k++) ball(k % 2 ? '#d7a35f' : '#e7c98c', -2.86 + k * .22, 1.55, -9.45 + (k % 2) * .08, .075, .045, .06, 5);
  // register, cups, bottles
  box('metal:#222423', -1.32, 1.11, -9.42, .34, .22, .32);
  box('metal:#161817', -1.32, 1.33, -9.50, .30, .26, .035);
  q('glow:#9ac4b7', [-1.45, 1.37, -9.478], [-1.19, 1.37, -9.478], [-1.19, 1.54, -9.478], [-1.45, 1.54, -9.478]);
  for (let k = 0; k < 5; k++) lathe('#ddd7c5', -3.72 + (k % 2) * .11, -9.72 + (k % 3) * .06, 1.11, [[.05, 0], [.06, .025], [.055, .09]], 6);
  for (let k = 0; k < 4; k++) lathe('#5a3d31', -5.02 + k * .11, -9.15 + (k % 2) * .08, 1.11, [[.032, 0], [.036, .08], [.02, .19], [.014, .28]], 6);

  // ---------------- Mezzanine & stair (right-front) ----------------
  box('metal:#4e544f', 5.05, 3.42, -2.45, 5.55, .16, 4.20);
  floor('wood:#7a5636', 5.05, -2.45, 5.5, 4.12, 3.585);
  for (let k = 0; k < 11; k++) rod('metal:#3e433e', [2.42 + k * .52, 3.40 - .02, -.45], [2.42 + k * .52, 3.40 - .02, -4.45], .025, .025, 4);
  box(green, 2.30, 3.30, -2.45, .17, .22, 4.25);
  for (const z of [-1.1, -2.55, -4.42]) box(green, 5.05, 3.30, z, 5.55, .13, .16);
  for (const z of [-1.10, -2.60, -4.40]) box(green, 2.32, 0, z, .16, 3.42, .16);
  // glass balustrade along mezzanine edge
  for (const z of [-.55, -1.55, -2.55, -3.55, -4.45]) box(green, 2.32, 3.56, z, .065, 1.12, .065);
  rod(green, [2.32, 4.67, -.55], [2.32, 4.67, -4.45], .045, .045, 5);
  for (let k = 0; k < 4; k++) {
    const z = -1.05 - k * 1.0;
    q(glass, [2.32, 3.66, z - .45], [2.32, 3.66, z + .45], [2.32, 4.58, z + .45], [2.32, 4.58, z - .45]);
  }
  // white stair wall + warm backlit panel
  box('plaster:#d8d4c5', 7.71, 0, -2.85, .06, 3.55, 4.65);
  box('glow:#e7be58', 7.665, 1.08, -2.85, .045, 2.16, 3.35);
  box(green, 7.65, .98, -2.85, .07, .10, 3.45);
  box(green, 7.65, 3.24, -2.85, .07, .10, 3.45);
  // open stair rising to mezzanine
  for (let k = 0; k < 13; k++) {
    const z = -.94 - k * .282, yT = (k + 1) * .272;
    box('metal:#282b29', 7.30, yT - .045, z, 1.0, .045, .29);
  }
  for (const x of [6.78, 7.82]) {
    rod(green, [x, .06, -.82], [x, 3.55, -4.48], .06, .06, 5);
    rod(black, [x, 1.0, -.82], [x, 4.45, -4.48], .038, .038, 5);
    for (let k = 0; k < 7; k++) {
      const t = k / 6, z = -.84 - t * 3.62, y = .1 + t * 3.42;
      rod(black, [x, y, z], [x, y + .9, z], .022, .022, 4);
    }
  }

  // orange slatted banquette under the mezzanine
  box('wood:#5d4530', 3.52, 0, -3.12, .50, .43, 2.85);
  box('fabric:#c77945', 3.50, .43, -3.12, .52, .12, 2.86);
  for (let k = 0; k < 11; k++) {
    box(k % 2 ? 'fabric:#c87845' : 'fabric:#b96b3d', 3.19, .43, -4.45 + k * .267, .09, 1.08, .23);
  }
  box('wood:#4e3a29', 3.19, 1.51, -3.12, .11, .06, 2.86);

  // ---------------- Tables, chairs, lamps ----------------
  const chair = (x, z, sx, sz, finish) => {
    const dark = finish !== 'rust';
    const seat = dark ? 'fabric:#3f4142' : 'wood:#b26d45';
    const frame = dark ? 'metal:#2b2d2d' : 'wood:#8e5235';
    if (sx) for (const s of [-1, 1]) box('metal:#292b2b', x, 0, z + s * .185, .41, .43, .03);
    else for (const s of [-1, 1]) box('metal:#292b2b', x + s * .185, 0, z, .03, .43, .41);
    box(seat, x, .42, z, .43, .055, .43);
    box(seat, x + sx * .195, .47, z + sz * .195, sx ? .045 : .43, .44, sz ? .045 : .43);
    if (!dark) for (const s of [-1, 1]) {
      box(frame, x - sz * s * .21, .64, z + sx * s * .21, sx ? .34 : .045, .035, sz ? .34 : .045);
      box(frame, x - sz * s * .21 + sx * .14 - sz * .14, .46, z + sx * s * .21 + sz * .14, sx ? .045 : .03, .19, sz ? .045 : .03);
    }
  };
  const table = (x, z, w, d, style, chairFinish) => {
    const top = TABLE_TOP[style];
    box(top, x, .72, z, w, .06, d);
    box('metal:#242625', x, .02, z, .10, .64, .10);
    disc('metal:#232524', x, z, .0, .24, .24, .05, 6);
    if (style === 'teal') for (let a = 0; a < 3; a++) for (let c = 0; c < 2; c++)
      disc('wood:#2f8d85', x + (a - 1) * .38, z + (c ? .17 : -.17), .779, .042, .042, .004, 5);
    if (chairFinish) {
      const zc = z + d / 2 + .37, zb = z - d / 2 - .37;
      for (const dx of [-.35, .35]) {
        chair(x + dx, zc, 0, 1, chairFinish);
        chair(x + dx, zb, 0, -1, chairFinish);
      }
    }
  };
  for (const [x, z, w, d, style, cf] of TABLES) table(x, z, w, d, style, cf);
  // little amber table lamps
  for (const [x, z] of [[-2.75, -4.85], [1.05, -6.35], [4.55, -4.05], [-4.3, -2.65]]) {
    lathe('fabric:#d8c8a4', x, z, .78, [[.085, 0], [.11, .04], [.10, .17], [.065, .21]], 8);
    ball('glow:#ffcf83', x, .985, z, .045, .045, .045, 3);
  }

  // hanging warm bulbs over the dining hall
  for (const [x, y, z] of [[-2.7, 3.55, -2.6], [-2.6, 3.4, -4.9], [1.0, 3.65, -4.2], [1.0, 3.45, -6.4], [4.8, 3.15, -2.1], [4.8, 3.2, -4.1], [-4.2, 3.6, -2.6], [-4.2, 3.3, -7.0]]) {
    rod(black, [x, y + .55, z], [x, y + .12, z], .012, .012, 4);
    lathe(black, x, z, y + .06, [[.05, 0], [.04, .07]], 6);
    ball('glow:#ffd48c', x, y, z, .085, .10, .085, 4);
  }

  // ---------------- Hall plants, neon coffee cup ----------------
  function leafQ(key, c, len, wid, ang, tilt) {
    const ct = cos(tilt), st = sin(tilt), ca = cos(ang), sa = sin(ang);
    const dx = ca * ct * len / 2, dy = st * len / 2, dz = sa * ct * len / 2;
    const px = -sa * wid / 2, pz = ca * wid / 2;
    q(key, [c[0] - dx - px, c[1] - dy, c[2] - dz - pz], [c[0] - dx + px, c[1] - dy, c[2] - dz + pz],
      [c[0] + dx + px, c[1] + dy, c[2] + dz + pz], [c[0] + dx - px, c[1] + dy, c[2] + dz - pz]);
  }
  function plant(x, z, potR, potH, trunkH, leaves, seed) {
    lathe('stone:#4b4a45', x, z, 0, [[potR * .74, 0], [potR, potH * .12], [potR * .94, potH * .88], [potR * 1.06, potH]], 9);
    disc('#2e2923', x, z, potH - .03, potR * .84, potR * .84, .035, 9);
    const top = potH + trunkH;
    rod('wood:#614a34', [x, potH - .02, z], [x + .10, top - .25, z - .05], .055, .026, 6);
    for (const s of [-1, 1]) {
      const bx = x + s * .22, bz = z - s * .12;
      rod('wood:#5a4430', [x + .03 * s, potH + trunkH * .52, z], [bx, top - .42, bz], .03, .015, 5);
      for (let k = 0; k < Math.ceil(leaves / 3); k++) {
        const a = k * 2.4 + seed + s * .8, rr = .18 + ((k * 7 + seed) % 5) * .09;
        const y = potH + trunkH * .62 + k * .075 + (k % 3) * .09;
        const cols = ['#4f7d3e', '#5f8b47', '#3d6531', '#6d954e'];
        leafQ(cols[(k + seed) % 4], [bx + cos(a) * rr, y, bz + sin(a) * rr], .24 + (k % 3) * .04, .085, a, .25 + (k % 4) * .12);
      }
    }
    for (let k = 0; k < Math.ceil(leaves / 3); k++) {
      const a = -k * 2.1 + seed, rr = .16 + ((k * 5) % 4) * .10, y = potH + trunkH * .72 + k * .085;
      leafQ(['#5a8844', '#6f9a55', '#456f37'][k % 3], [x + .06 + cos(a) * rr, y, z - .02 + sin(a) * rr], .25 + (k % 2) * .05, .09, a, .18 + (k % 3) * .15);
    }
  }
  plant(1.65, -2.55, .27, .62, 3.15, 54, 1);
  plant(3.00, -9.20, .32, .56, 2.55, 42, 4);
  plant(-.45, -9.42, .21, .42, 1.55, 24, 7);

  // pink neon coffee cup on a dark panel inside the right front window
  box('metal:#1c1f1e', 4.55, 1.55, -.43, .95, 1.25, .035);
  const neon = 'glow:#ff6f9e';
  rod(neon, [4.28, 2.28, -.40], [4.28, 1.98, -.40], .022, .022, 4);
  rod(neon, [4.28, 1.98, -.40], [4.72, 1.98, -.40], .022, .022, 4);
  rod(neon, [4.72, 1.98, -.40], [4.80, 2.25, -.40], .022, .022, 4);
  rod(neon, [4.80, 2.25, -.40], [4.28, 2.25, -.40], .022, .022, 4);
  rod(neon, [4.80, 2.15, -.40], [4.98, 2.12, -.40], .022, .022, 4);
  rod(neon, [4.98, 2.12, -.40], [4.95, 1.92, -.40], .022, .022, 4);
  rod(neon, [4.95, 1.92, -.40], [4.76, 1.95, -.40], .022, .022, 4);
  rod(neon, [4.18, 1.84, -.40], [5.02, 1.84, -.40], .022, .022, 4);
  for (const dx of [-.20, 0, .20]) {
    rod(neon, [4.50 + dx, 2.33, -.40], [4.50 + dx + .04, 2.42, -.40], .016, .016, 4);
    rod(neon, [4.50 + dx + .04, 2.42, -.40], [4.50 + dx - .02, 2.51, -.40], .016, .016, 4);
  }

  // ---------------- Exposed black spiral ductwork ----------------
  const pipe = (pts, r, n = 8) => {
    for (let k = 1; k < pts.length; k++) rod(duct, pts[k - 1], pts[k], r, r, n);
    for (let k = 1; k < pts.length - 1; k++) ball(duct, pts[k][0], pts[k][1], pts[k][2], r * 1.02, r * 1.02, r * 1.02, 6);
  };
  pipe([[-7.24, 5.02, -4.15], [7.24, 5.02, -4.15]], .27, 9);
  pipe([[-7.24, 5.62, -6.48], [7.24, 5.62, -6.48]], .24, 9);
  for (let k = 0; k < 11; k++) {
    const x = -6.4 + k * 1.28;
    rod('metal:#242726', [x, 5.02, -4.15], [x, 5.02, -4.15 + .035], .292, .292, 7);
    rod('metal:#242726', [x, 5.62, -6.48], [x, 5.62, -6.48 + .035], .262, .262, 7);
  }
  for (const [x, y, z, rr] of [[-4.6, 5.0, -4.15, .17], [-1.2, 5.0, -4.15, .17], [2.2, 5.02, -4.15, .17], [5.2, 5.0, -4.15, .17], [-2.6, 5.6, -6.48, .15], [1.0, 5.6, -6.48, .15], [4.4, 5.6, -6.48, .15]]) {
    rod(duct, [x, y, z], [x, 4.55, z], rr, rr, 7);
    disc('metal:#242625', x, z, 4.50, rr + .08, rr + .08, .055, 9);
  }
  pipe([[-6.6, 5.35, -1.3], [-6.6, 5.35, -8.7], [-5.3, 5.35, -8.7], [-5.3, 4.55, -8.7]], .29, 9);
  pipe([[-5.0, 4.72, -8.72], [-1.15, 4.72, -8.72], [-1.15, 4.0, -8.95]], .155, 8);
  for (const z of [-2.4, -4.0, -5.6, -7.2]) rod('metal:#242726', [-6.6, 5.35, z], [-6.6, 5.35, z + .04], .315, .315, 7);
  disc('metal:#242625', -1.15, -8.95, 3.92, .19, .19, .06, 10);

  // ---------------- Rear garden courtyard ----------------
  // rear and side brick garden walls
  box(brickWarm, 0, 0, -16.42, W, 4.55, .32);
  for (const s of [-1, 1]) box(brickWarm, s * 7.84, 0, -13.3, .14, 4.35, 6.1);
  box('stone:#8d8c84', 0, 4.55, -16.42, 15.8, .09, .40);
  // perforated brick screen near the top of rear wall
  for (let r = 0; r < 4; r++) for (let k = 0; k < 24; k++) {
    const x = -4.35 + k * .36 + (r % 2) * .18, y = 3.28 + r * .26;
    if (abs(x) < 3.6) q(r % 2 ? '#3a2c25' : '#2f2621', [x - .08, y, -16.255], [x + .08, y, -16.255], [x + .08, y + .14, -16.255], [x - .08, y + .14, -16.255]);
  }
  // red metal garden door and wall letters
  box('metal:#2a2b29', 5.22, 0, -16.245, 1.15, 2.25, .06);
  box('metal:#c74833', 5.22, 0, -16.22, .97, 2.08, .06);
  disc('metal:#b9bbb5', 4.87, -16.17, 1.02, .045, .045, .04, 7);
  sign(.25, 2.48, -16.25, 2.65, .68, 'ایستگاه', '', 'transparent', '#cf3c35', 0);
  // black stair rail descending into the garden
  const rail = (x, z0, z1) => {
    rod(black, [x, 1.0, z0], [x, 1.0, z1], .035, .035, 5);
    for (const z of [z0, (z0 + z1) / 2, z1]) rod(black, [x, 0, z], [x, 1.0, z], .028, .028, 5);
  };
  rail(2.75, -15.15, -16.2); rail(4.15, -15.15, -16.2);
  for (let k = 0; k < 8; k++) rod(black, [2.75 + k * .2, .92, -15.2], [2.75 + k * .2, .92, -16.18], .022, .022, 4);
  floor('stone:#191a18', 3.45, -15.65, 1.36, 1.0, .012);
  for (let k = 0; k < 4; k++) box('metal:#303330', 3.45, .013, -15.28 - k * .24, 1.25, .02 + k * .015, .22);

  // low brick planters with concrete caps
  const planter = (x, z, w, d, h = .72) => {
    box(brickWarm, x, 0, z, w, h, d);
    box('stone:#8e8d85', x, h, z, w + .12, .09, d + .12);
    box('#302b25', x, h + .085, z, w - .16, .025, d - .16);
  };
  planter(-7.10, -13.45, .88, 4.55);
  planter(7.10, -13.45, .88, 4.55);
  planter(-2.0, -15.55, 2.7, .78);
  // warm uplights at brick planters
  for (const [x, z] of [[-6.4, -11.2], [-6.4, -13.1], [-6.4, -15.0], [6.4, -11.2], [6.4, -13.1], [6.4, -15.0], [4.4, -16.05], [-5.2, -16.05]]) {
    box('glow:#ffe1a2', x, .04, z, .08, .035, .08);
  }

  // tall terracotta bamboo pots (row by the glass and along planters)
  const bamboo = (x, z, r, h, seed) => {
    lathe('fabric:#9f5f49', x, z, 0, [[r * .78, 0], [r, .06], [r * .96, h * .72], [r * 1.03, h], [r * .86, h + .01]], 7);
    disc('#2e2922', x, z, h - .02, r * .88, r * .88, .025, 7);
    for (let k = 0; k < 2; k++) {
      const a = seed + k * 2.1, lean = .22 + k * .09, hh = 2.75 + ((seed * 3 + k) % 3) * .35;
      const bx = x + cos(a) * lean, bz = z + sin(a) * lean;
      rod('wood:#6a7d45', [x + (k - 1) * .05, h - .03, z + (k % 2) * .04], [bx, hh, bz], .026, .014, 5);
      for (let j = 0; j < 4; j++) {
        const t = .38 + j * .155, yy = h + (hh - h) * t;
        const aa = a + j * 2.2;
        for (const s of [-1, 1]) {
          leafQ(j % 3 ? '#6f9142' : '#8a9d4f', [bx * t + x * (1 - t) + cos(aa) * s * .13, yy, bz * t + z * (1 - t) + sin(aa) * s * .13],
            .46 + (j % 2) * .10, .06, aa + s * 1.1, .35 + (j % 3) * .22);
        }
      }
    }
  };
  for (let k = 0; k < 5; k++) bamboo(-4.05 + k * .78, -10.64, .17, .62, k + 1);
  for (const s of [-1, 1]) for (let k = 0; k < 4; k++) bamboo(s * 6.55, -11.55 - k * 1.15, .17, .62, k + 4 + s);

  // green-wall foliage at the rear planter
  for (let k = 0; k < 5; k++) {
    const x = -2.95 + k * .52;
    ball(k % 2 ? 'fabric:#355c2f' : 'fabric:#406b37', x, 1.06 + (k % 3) * .18, -15.85, .34, .40, .28, 5);
  }
  for (let k = 0; k < 26; k++) {
    const x = -3.2 + (k * .37) % 3.5, y = 1.0 + (k % 7) * .22, a = k * 2.3;
    leafQ(['#4f7a3b', '#5d8a44', '#3e6532'][k % 3], [x, y, -15.65 + (k % 3) * .06], .22, .085, a, .3 + (k % 4) * .18);
  }

  // long terracotta communal table in the garden
  box('wood:#c9927f', -1.60, .72, -13.30, 1.05, .06, 3.80);
  box('wood:#a87362', -1.60, .66, -13.30, .93, .06, 3.62);
  for (const z of [-11.65, -13.3, -14.95]) {
    box('metal:#292b2a', -1.60, 0, z, .12, .66, .12);
    box('metal:#292b2a', -1.60, .0, z, .66, .045, .08);
  }
  for (let k = 0; k < 4; k++) {
    const z = -11.78 - k * .98;
    chair(-2.53, z, -1, 0, 'dark');
    chair(-.67, z, 1, 0, 'dark');
  }
  // red cafe tables in the garden
  for (const [x, z, w, d, style] of RED_TABLES) table(x, z, w, d, style, 'dark');

  // string-light posts and catenary strands over the garden
  const postZ = [-10.8, -13.45, -16.0];
  for (const s of [-1, 1]) for (const z of postZ) {
    box(green, s * 6.35, 0, z, .10, 4.15, .10);
    box(black, s * 6.35, 4.10, z, .20, .06, .20);
  }
  for (const z of [-11.5, -13.4, -15.25]) {
    const n = 8, y0 = 4.02, sag = .38;
    let prev = [-6.3, y0, z];
    for (let k = 1; k <= n; k++) {
      const t = k / n, x = -6.3 + t * 12.6, y = y0 - sag * sin(PI * t);
      rod(black, prev, [x, y, z], .012, .012, 3);
      prev = [x, y, z];
      if (k < n) {
        rod(black, [x, y, z], [x, y - .11, z], .01, .01, 3);
        ball('glow:#ffd68d', x, y - .18, z, .065, .075, .065, 3);
      }
    }
  }
  // small lanterns on the red garden tables
  for (const [x, z] of RED_TABLES) {
    lathe('metal:#2a2c2b', x, z, .78, [[.072, 0], [.085, .16], [.05, .22]], 8);
    ball('glow:#ffc977', x, .955, z, .05, .055, .05, 4);
  }
}
