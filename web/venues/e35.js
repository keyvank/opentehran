// Hamoun Theater (تئاتر هامون), Palestine St No. 292/1, Enghelab, Tehran.
// Sources viewed in scratch target/refs/e35:
// Balad PgYULYUCsMgs99 gallery: poi_photo-99751 (tiled street arch, older Baran
// café-gallery fanlight, plaque ۲۹۲/۱), poi_photo-1869575 and 1869576 (2023 lobby
// and black-box auditorium stage). Tiwall /hamoon: cover panorama, 40639_1,
// 58699_2, 60523_3, 26639_4 (lobby, logo wall, yellow benches, floating stair),
// and news/hamoun.teather.reopening (blue-floral / exposed-brick corridor).
// Additions viewed: 23436_photo_2026-09-21 (logo wall from stair side).
export const venue = {
  name: 'Hamoun Theater', fa: 'تئاتر هامون',
  photos: [
    'https://balad.ir/p/PgYULYUCsMgs99/gallery', // poi_photo-99751, 1869575, 1869576
    'https://www.tiwall.com/hamoon', // venue photos 40639_1, 58699_2, 60523_3, 26639_4 and cover
    'https://www.tiwall.com/news/hamoun.teather.reopening', // blue floral brick corridor
    'https://www.tiwall.com/news/hamoon.opening', // logo wall/stair angle
  ],
  observed: 'Matched branch: Balad تئاتر هامون PgYULYUCsMgs99 (35.700532,51.402547) and Tiwall /hamoon both give خیابان انقلاب، ابتدای فلسطین جنوبی، پلاک ۲۹۲/۱, phone 02166176825, matching the roster pin and the ۲۹۲/۱ tile plaque. Photographed interior: white lobby with matte large grey tile floor, white ceiling with linear LED slots, white walls; giant glossy black 3D Persian calligraphy هامون over HAMOON THEATRE on the long right wall; grey reception desk with dark stone top and yellow/grey triangular geometric base, POS monitor and flowers; yellow single door; white shallow box benches with vivid yellow tops, snake plants in ribbed white pots, two wooden easels with dark theatre posters; south wall with continuous-line cluster of profile faces above yellow benches; west side floating white cantilevered stair on vertical white slat wall with under-tread LED strips, vertical LED tube, yellow bench with bouquet, black door with yellow reveal and adjacent yellow door. Entrance corridor: low exposed-brick walls with white LED-washed top ledges, inset plant niches and occasional blue/yellow glazed bricks, cobalt-blue upper walls painted with large violet/blue petals outlined in pale blue, hanging translucent blue PVC strips, white logo wall with two snake plants and small glass door into lobby. Auditorium glimpsed: dark black-box room, dark navy raked-look seating in two blocks around a centre aisle, white lit stage with pale backdrop panels. Street portal: dark basalt wall, blue Persian tile arch surround with faded floral spandrel, timber-framed fanlight with five warm flame bulbs, older blue fanlight sign کافه گالری باران, brown projecting cloth banner with white band and lobed cartouche emblem, white AC unit above, black poster case and A-frame chalkboard.',
  estimated: 'The modern Hamoun lobby photos and older Balad street-arch photo were taken at different dates; the arch still bears the earlier Baran café-gallery sign and brown banner at the same address 292/1, so the street portal is modeled as a historic threshold while the arrival view is the photographed lobby. Exact plan dimensions, corridor placement west of the lobby, door positions, ceiling height (3.05 m) and auditorium behind the north wall are inferred from tile counts, door heights and seat rows; the two halls and staircase upper landing are compressed. Auditorium photo shows a temporary white stage set with red Monster posters (omitted); seating is simplified and flat-raked. Poster artwork, chalk drawing, tile medallions and the banner calligraphy are original deterministic approximations; upper storeys and right-hand facade beyond the photographed bay are left plain and understated.',
  width: 7.0, depth: 14.6, entry: -2.4,
  eye: [0.05, -1.35, 0.025], aim: [1.35, -6.25],
  solids: [
    [-3.24,-1.7,.07,1.7],[-1.56,-.99,.07,.99],[-1.56,-3.26,.07,.14],
    [-3.20,-.04,.10,.07],[-1.60,-.04,.10,.07],[-3.4,-.06,.10,.08],
    [-2.4,-3.48,.9,.08],[1.0,-.11,2.5,.13],[-1.56,-6.1,.07,2.7],
    [3.56,-4.4,.06,4.4],[-.55,-8.86,.95,.07],[2.45,-8.86,1.05,.07],
    [-1.56,-11.7,.06,2.9],[3.56,-11.7,.06,2.9],[1.0,-14.62,2.53,.08],
    [-1.22,-4.5,.32,1.2],[3.27,-4.7,.23,1.8],[1.0,-.45,.95,.24],
    [-1.29,-6.2,.22,.36],[-1.08,-7.7,.4,1.0],[2.78,-3.05,.22,.26],
    [2.65,-6.15,.22,.26],[3.12,-2.72,.19,.19],[2.95,-6.62,.19,.19],
    [-.55,-.55,.2,.2],[2.95,-.55,.2,.2],[-3.02,-3.22,.14,.14],
    [-1.78,-3.22,.14,.14],[-1.55,.56,.24,.26],[-.35,.3,.16,.16],
    [-3.4,.48,.08,.08],[-.4,-10.85,1.05,1.75],[2.25,-10.85,.95,1.75],
    [1.0,-13.88,2.4,.55],
  ],
};

const { sin, cos, PI } = Math, HT = PI / 2;
export function draw(b, sign) {
  const box = (...a) => b.box(...a);
  const fl = (...a) => b.floor(...a);
  const q = (...a) => b.quad(...a);
  const rod = (k, a, c, r = .02, e = r, n = 5) => b.rod(k, a, c, r, e, n);
  const ball = (...a) => b.ball(...a);
  const px = (k, x, zc, yb, wz, h) => q(k,
    [x, yb, zc - wz / 2], [x, yb, zc + wz / 2],
    [x, yb + h, zc + wz / 2], [x, yb + h, zc - wz / 2]);
  const pz = (k, z, xc, yb, wx, h) => q(k,
    [xc - wx / 2, yb, z], [xc + wx / 2, yb, z],
    [xc + wx / 2, yb + h, z], [xc - wx / 2, yb + h, z]);
  const triX = (k, x, a, c, d) => q(k, [x, a[1], a[0]], [x, c[1], c[0]], [x, d[1], d[0]], [x, d[1], d[0]]);
  const triZ = (k, z, a, c, d) => q(k, [a[0], a[1], z], [c[0], c[1], z], [d[0], d[1], z], [d[0], d[1], z]);

  const white = 'plaster:#f0eee8', white2 = 'plaster:#e6e4dd', ink = '#111216',
    yellow = 'plaster:#f1ce1c', glow = 'glow:#fff2d2', glowCool = 'glow:#e8f1ff',
    steel = 'metal:#4a4d50', black = 'plaster:#17181b', wood = 'wood:#c9a26b',
    potW = 'plaster:#f2f0e8', soil = '#4b4135';

  // ----- Lobby shell, ceiling, large grey tile floor -----
  box('concrete:#5b5d60', 1.0, -.14, -4.4, 5.0, .14, 8.8);
  box('concrete:#595a5c', -2.4, -.14, -1.7, 1.68, .14, 3.4);
  const tiles = ['stone:#8d8f8e', 'stone:#898b8a', 'stone:#919391', 'stone:#858786', 'stone:#8e908f'];
  for (let i = 0; i < 6; i++) for (let j = 0; j < 11; j++)
    fl(tiles[(i * 7 + j * 5 + i * j) % 5], -1.5 + (i + .5) * .8333, -(j + .5) * .8, .821, .788, .006);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 6; j++)
    fl(tiles[(i * 3 + j * 5 + 1) % 5], -3.14 + (i + .5) * .50, -(.22 + (j + .5) * .53), .488, .518, .006);
  // lobby structural walls (lobby x -1.5..3.5, z 0..-8.8)
  box(white, 3.56, 0, -4.4, .12, 3.05, 8.8);
  box(white, -1.56, 0, -6.1, .12, 3.05, 5.4);
  box(white, 1.0, 0, -.16, 5.0, 3.05, .12);
  box(white, -.55, 0, -8.86, 1.9, 3.05, .12);
  box(white, 2.45, 0, -8.86, 2.1, 3.05, .12);
  box(white, .9, 2.15, -8.86, 1.0, .90, .12);
  box(white, 1.0, 3.05, -4.5, 5.0, .12, 9.0);
  // corridor/partition segments with glass doorway at z -3.125..-1.975
  box(white, -1.56, 0, -.9875, .12, 3.05, 1.975);
  box(white, -1.56, 0, -3.2625, .12, 3.05, .275);
  box(white, -1.56, 2.15, -2.55, .12, .90, 1.15);
  box('plaster:#f4f2eb', -1.56, 0, -1.94, .17, 2.22, .07);
  box('plaster:#f4f2eb', -1.56, 0, -3.16, .17, 2.22, .07);
  box('plaster:#f4f2eb', -1.56, 2.15, -2.55, .17, .08, 1.29);
  box('stone:#777977', -1.56, 0, -2.55, .18, .018, 1.15);

  // ----- Exterior facade: dark basalt, tiled arch, banner, AC, poster board -----
  box('stone:#3e3d3a', -3.4, 0, -.07, .20, 4.35, .16);
  box('stone:#4a4844', 1.0, 0, -.05, 5.0, 3.45, .12);
  box('stone:#696761', 0, 3.45, -.07, 7.0, .90, .18);
  box('stone:#a29d90', 0, 4.35, -.06, 7.0, .12, .28);
  box('stone:#31302e', 1.0, 0, .015, 5.0, .28, .03);
  // tile jambs and tile spandrel filling behind the arch ring
  box('tile:#285683', -3.20, 0, -.03, .20, 1.80, .10);
  box('tile:#285683', -1.60, 0, -.03, .20, 1.80, .10);
  for (const s of [-1, 1]) {
    box('tile:#346797', -2.4 + s * .88, 0, .017, .025, 1.80, .012);
    box('tile:#346797', -2.4 + s * .715, 0, .017, .025, 1.80, .012);
  }
  const zf = .022;
  triZ('tile:#1f4a76', zf, [-3.30, 1.80], [-3.30, 2.70], [-2.40, 2.70]);
  triZ('tile:#1f4a76', zf, [-1.50, 1.80], [-2.40, 2.70], [-1.50, 2.70]);
  for (let i = 0; i < 12; i++) {
    const a = i * PI / 12, c = i * PI / 12 + PI / 12;
    const P = (r, t, z) => [-2.4 + cos(t) * r, 1.80 + sin(t) * r, z];
    q('tile:#2d5e8d', P(.70, a, .028), P(.70, c, .028), P(.90, c, .028), P(.90, a, .028));
    q('tile:#3b719f', P(.85, a, .032), P(.85, c, .032), P(.90, c, .032), P(.90, a, .032));
  }
  // mosaic diamonds on side jambs and arch ring
  const dia = (x, y, rx, ry, k, z = .034) => q(k, [x, y - ry, z], [x + rx, y, z], [x, y + ry, z], [x - rx, y, z]);
  for (let i = 0; i < 6; i++) {
    const col = ['#d9c9a3', '#b36143', '#3d8b8d'][i % 3];
    for (const x of [-3.20, -1.60]) dia(x, .20 + i * .28, .050, .085, col);
  }
  for (let i = 0; i < 7; i++) {
    const t = (25 + i * 22) * PI / 180;
    dia(-2.4 + cos(t) * .80, 1.80 + sin(t) * .80, .038, .058,
      ['#d9c9a3', '#b36143', '#3d8b8d'][i % 3], .037);
  }
  // spandrel tile panel with medallions
  box('tile:#1f4c79', -2.4, 2.70, -.03, 1.80, .75, .10);
  for (const x of [-3.275, -1.525]) box('tile:#3a6e9b', x, 2.70, .024, .055, .75, .02);
  box('tile:#3a6e9b', -2.4, 3.39, .024, 1.80, .055, .02);
  ball('#c9b78f', -2.4, 3.08, .034, .31, .24, .018, 12);
  ball('#173b63', -2.4, 3.08, .048, .25, .19, .014, 12);
  ball('#3e8b8d', -2.4, 3.08, .058, .11, .09, .012, 10);
  ball('#a9513a', -2.4, 3.08, .066, .052, .042, .010, 8);
  for (let i = 0; i < 6; i++) {
    const t = i * PI / 3;
    ball(['#cbb990', '#b46143', '#7ea8a0'][i % 3], -2.4 + cos(t) * .16, 3.08 + sin(t) * .12,
      .058, .050, .040, .010, 6);
  }
  for (const [x, y] of [[-3.02, 3.30], [-1.78, 3.30]]) {
    ball('#b8a880', x, y, .036, .12, .10, .012, 8);
    ball('#1c4a70', x, y, .044, .075, .060, .010, 8);
    ball('#b46143', x, y, .050, .030, .025, .008, 6);
  }
  // wood inner arch frame + transom/fanlight with five warm bulbs
  for (let i = 0; i < 12; i++) {
    const a = i * PI / 12, c = a + PI / 12;
    const P = (r, t, z) => [-2.4 + cos(t) * r, 1.80 + sin(t) * r, z];
    q('wood:#6d5038', P(.68, a, .04), P(.68, c, .04), P(.74, c, .04), P(.74, a, .04));
  }
  box('wood:#705338', -3.14, 0, .025, .055, 1.80, .09);
  box('wood:#705338', -1.66, 0, .025, .055, 1.80, .09);
  box('wood:#705338', -2.4, 1.925, -.055, 1.42, .085, .11);
  box('glass:#2b415d', -2.4, 1.985, -.082, .70, .38, .02);
  for (const a of [30, 60, 90, 120, 150]) {
    const t = a * PI / 180;
    rod('wood:#705338', [-2.4, 1.84, -.075], [-2.4 + cos(t) * .62, 1.80 + sin(t) * .62, -.075], .014, .014, 4);
  }
  for (let i = 0; i < 5; i++) {
    const x = -2.84 + i * .22, y = 2.24 - (i === 2 ? .02 : 0);
    rod('metal:#2a241d', [x, 2.40, -.055], [x, y + .10, -.055], .008, .008, 4);
    b.lathe('glow:#ffe9b1', x, -.05, y - .13, [[0, 0], [.028, .045], [.048, .10], [.030, .15], [0, .18]], 8);
    box('metal:#4b4031', x, y + .045, -.05, .045, .028, .045);
  }
  // blue fanlight café-gallery sign (older photo of same address)
  sign(-2.4, 2.085, -.062, .78, .185, 'کافه گالری باران', '', '#1e355f', '#efe4ca', 0);
  // plaques: ۲۹۲/۱ via sign, blue enamel ۲۹۲ in geometry
  sign(-1.60, 1.88, .045, .19, .12, '۲۹۲/۱', '', '#e8e4d6', '#1d1e20', 0);
  box('#d9d5c6', -3.40, 1.49, .018, .19, .14, .02);
  box('#24467e', -3.40, 1.505, .03, .17, .11, .014);
  for (const [x, w] of [[-3.455, .016], [-3.40, .026], [-3.345, .016]])
    box('#ecebe4', x, 1.53, .039, w, .06, .008);

  // brown projecting fabric banner with white band + lobed cartouche emblem
  box('fabric:#8b3922', -3.18, 2.62, .50, .59, 1.52, .035);
  box('fabric:#f1ebdc', -3.18, 3.27, .52, .595, .29, .020);
  ball('#f3ead7', -3.18, 3.72, .525, .185, .255, .020, 12);
  for (let i = 0; i < 8; i++) {
    const t = i * PI / 4;
    ball('#f3ead7', -3.18 + cos(t) * .17, 3.72 + sin(t) * .23, .52, .055, .055, .015, 6);
  }
  ball('#b65c34', -3.18, 3.72, .540, .150, .215, .016, 10);
  for (const [a, c, r] of [[[3.64, 3.86], [3.60, 3.78], .020], [[3.59, 3.78], [3.48, 3.64], .020],
    [[3.48, 3.64], [3.55, 3.55], .020], [[3.55, 3.55], [3.70, 3.54], .020],
    [[3.70, 3.54], [3.78, 3.62], .020], [[3.64, 3.86], [3.72, 3.78], .018]]) {
    rod('#191a1c', [-3.18 + a[0] - 3.66, a[1], .555], [-3.18 + c[0] - 3.66, c[1], .555], r, r, 4);
  }
  ball('#191a1c', -3.15, 3.83, .555, .028, .035, .012, 6);
  rod('metal:#4b4c4b', [-3.24, 4.12, .08], [-3.24, 4.12, .54], .026, .026, 6);
  rod('metal:#4b4c4b', [-3.12, 4.12, .08], [-3.12, 4.12, .54], .022, .022, 6);

  // AC outdoor unit above arch, brackets, grille and cable
  box('metal:#d4d3cd', -2.02, 3.46, .27, .78, .52, .29);
  box('metal:#b9b8b2', -2.02, 3.46, .115, .83, .07, .05);
  for (let i = 0; i < 9; i++) box('#7c7e7c', -2.02, 3.51 + i * .047, .42, .65, .017, .018);
  ball('metal:#a8a8a1', -2.22, 3.72, .415, .15, .15, .025, 12);
  ball('#666b6b', -2.22, 3.72, .438, .115, .115, .015, 10);
  for (const x of [-2.31, -1.73]) rod('metal:#8e8e88', [x, 3.46, .05], [x, 3.46, .41], .018, .018, 5);
  rod('#202020', [-2.42, 3.75, .10], [-2.48, 4.00, .07], .012, .012, 4);
  rod('#202020', [-2.42, 4.00, .07], [-2.70, 4.10, .04], .012, .012, 4);

  // black poster case right of arch: white face/clock poster + two dark photos
  box('metal:#1d1e20', -.98, 1.16, .055, .64, 1.62, .06);
  box('#e7e3d8', -.98, 2.05, .092, .54, .62, .015);
  ball('#c3b8a0', -.98, 2.36, .105, .15, .19, .012, 10);
  rod('#3d3b38', [-1.07, 2.36, .118], [-.92, 2.30, .118], .012, .012, 4);
  ball('#b4463c', -.98, 2.34, .122, .035, .035, .01, 6);
  ball('#4b85a8', -1.04, 2.44, .122, .045, .045, .01, 6);
  for (let i = 0; i < 4; i++) box('#676762', -.98, 2.07 + i * .032, .112, .24 - i * .03, .012, .008);
  for (const y of [1.22, 1.58]) {
    box('#2d3034', -.98, y, .092, .52, .32, .02);
    ball('#b9a58a', -.98 + (y < 1.4 ? .08 : -.06), y + .16, .105, .10, .09, .010, 8);
    box('#a65545', -.98 - (y < 1.4 ? .12 : .12), y + .06, .108, .14, .18, .008);
  }
  // A-frame chalkboard with original white chalk cup + steam drawing
  for (const z of [.56, .88]) {
    rod(wood, [-1.36, .02, z], [-1.36, .96, .72], .022, .02, 5);
    rod(wood, [-1.76, .02, z], [-1.76, .96, .72], .022, .02, 5);
  }
  q('plaster:#1c1f21', [-1.60, .16, .58], [-1.34, .16, .58], [-1.34, .94, .72], [-1.60, .94, .72]);
  q('plaster:#1c1f21', [-1.60, .16, .88], [-1.34, .16, .88], [-1.34, .94, .72], [-1.60, .94, .72]);
  // simple chalk cup, saucer, steam and arrow
  q('#f4f1e6', [-1.55, .37, .65], [-1.42, .37, .65], [-1.46, .55, .68], [-1.51, .55, .68]);
  q('#f4f1e6', [-1.56, .34, .64], [-1.40, .34, .64], [-1.42, .37, .65], [-1.55, .37, .65]);
  for (const x of [-1.50, -1.46]) {
    rod('#f4f1e6', [x, .57, .69], [x + .02, .66, .71], .007, .004, 4);
    rod('#f4f1e6', [x + .02, .66, .71], [x - .01, .75, .73], .006, .003, 4);
  }
  rod('#f4f1e6', [-1.56, .48, .665], [-1.40, .47, .665], .008, .004, 4);
  // spiky planter and slender street sapling
  box('#4b4b49', -.35, 0, .30, .26, .24, .26);
  ball(soil, -.35, .245, .30, .105, .012, .105, 8);
  for (let i = 0; i < 9; i++) {
    const t = i * 2.3, l = .45 + .18 * sin(i * 1.7);
    rod(['#486b35', '#5e8240', '#35552d'][i % 3], [-.35, .25, .30],
      [-.35 + cos(t) * .14, .25 + l, .30 + sin(t) * .14], .018, .003, 4);
  }
  rod('wood:#6e5b45', [-3.42, 0, .55], [-3.42, 1.45, .55], .022, .013, 5);
  for (let i = 0; i < 9; i++) {
    const a = i * 2.1, y = .65 + i * .09, len = .18 + .05 * sin(i * 2.7);
    q(['#5d8a4e', '#7b9e52', '#456d3f'][i % 3],
      [-3.42, y, .55], [-3.42 + cos(a) * len, y + .07, .55 + sin(a) * len],
      [-3.42 + cos(a) * len * 1.25, y + .12, .55 + sin(a) * len * 1.25],
      [-3.42, y + .07, .55]);
  }
  // downpipe, cable, low vent on otherwise plain right wall
  rod('metal:#77766f', [1.42, .0, .085], [1.42, 3.40, .085], .035, .035, 6);
  rod('metal:#77766f', [1.42, 3.40, .085], [1.42, 4.30, .12], .035, .035, 6);
  for (const y of [.55, 2.35]) box('metal:#6c6b65', 1.42, y, .085, .10, .045, .11);
  box('#303235', 2.45, .55, .035, .62, .26, .03);
  for (let i = 0; i < 5; i++) box('#57595a', 2.16, .59 + i * .042, .055, .56, .014, .012);

  // ----- Entrance corridor: brick, blue floral walls, hanging blue strips -----
  const corW = x => x;
  box(white2, -3.24, 0, -1.70, .12, 2.82, 3.40);
  box(white, -2.4, 0, -3.48, 1.92, 2.82, .16);
  box(white, -2.4, 2.82, -1.70, 1.92, .12, 3.40);
  box('plaster:#d9d6cc', -2.56, 0, -9.07, 1.88, 3.05, 11.06);
  // brick lower walls in segments around the glass doorway on east side
  const brick = 'brick:#a17355', brickD = 'brick:#8d6148';
  box(brick, -3.17, 0, -1.70, .06, .96, 3.38);
  box(brick, -1.63, 0, -.9875, .06, .96, 1.975);
  box(brick, -1.63, 0, -3.2625, .06, .96, .275);
  box('stone:#d4d1c7', -3.125, .96, -1.70, .07, .045, 3.40);
  box('stone:#d4d1c7', -1.675, .96, -.9875, .07, .045, 1.995);
  box('stone:#d4d1c7', -1.675, .96, -3.2625, .07, .045, .295);
  box(glow, -3.095, .985, -1.70, .025, .025, 3.24);
  box(glow, -1.705, .985, -.9875, .025, .025, 1.84);
  box(glow, -1.705, .985, -3.2625, .025, .025, .19);
  // blue upper walls with painted petals and pale outlines
  const blue = 'plaster:#27469a', blueD = 'plaster:#203a82';
  box(blue, -3.17, 1.0, -1.70, .06, 1.82, 3.38);
  box(blueD, -1.63, 1.0, -.9875, .06, 1.82, 1.975);
  box(blueD, -1.63, 1.0, -3.2625, .06, 1.82, .275);
  box(blueD, -1.63, 2.15, -2.55, .06, .67, 1.15);
  const petalX = (xf, dir, z, y, w, h, ang, col, outline = true) => {
    const c = cos(ang), s = sin(ang);
    const P = (u, v, d) => [xf + dir * d, y + u * s + v * c, z + u * c - v * s];
    if (outline) q('#d5ddf3', P(-w * .66, 0, .003), P(0, h * .66, .003), P(w * .66, 0, .003), P(0, -h * .66, .003));
    q(col, P(-w, 0, .008), P(0, h * .5, .008), P(w, 0, .008), P(0, -h * .5, .008));
    rod('#d5ddf3', P(0, -h * .34, .014), P(0, h * .34, .014), .006, .004, 4);
  };
  const flowers = [
    [-.55, 1.48, .26, .46, .4, '#52379b'], [-1.18, 1.68, .34, .58, 1.1, '#6c4ba8'],
    [-1.85, 1.38, .24, .42, 2.1, '#3f5fc0'], [-2.55, 1.74, .34, .56, .7, '#6f4cad'],
    [-3.02, 1.32, .22, .38, 1.8, '#4a3698'], [-.92, 2.42, .28, .46, .2, '#3a59b6'],
    [-2.10, 2.48, .30, .48, 1.4, '#593b9f'], [-2.90, 2.22, .22, .40, 2.7, '#425dbd'],
  ];
  for (const [z, y, w, h, a, col] of flowers) {
    petalX(-3.133, 1, z, y, w, h, a, col);
    if (z > -1.55) petalX(-1.667, -1, z, y, w * .9, h * .9, a + .4, col);
  }
  for (const [z, y, w, h, a, col] of [[-2.24, 2.48, .30, .26, .4, '#593b9f'],
    [-2.86, 2.47, .27, .24, 1.3, '#3f5fc0']]) {
    petalX(-1.667, -1, z, y, w, h, a, col);
  }
  for (const [z, y, w, h, a, col] of [[-1.55, 1.05, .22, .36, .5, '#593b9f'], [-2.62, 1.08, .20, .34, 1.8, '#3f5fc0']]) {
    for (let s = 0; s < 3; s++) {
      petalX(-3.133, 1, z + s * .10, y + (s % 2) * .19, w, h, a + s * .5, col);
      if (z > -1.8) petalX(-1.667, -1, z - .11 - s * .08, y + (s % 2) * .17, w * .9, h * .9, a - s * .6, col);
    }
  }
  for (let i = 0; i < 9; i++) {
    const z = -.35 - i * .33, y = 1.15 + .55 * sin(i * 1.4);
    rod('#cad5ee', [-3.124, y, z], [-3.124, y + .35 * cos(i * 1.9), z - .22], .010, .006, 4);
    if (z > -1.9) rod('#cad5ee', [-1.676, y + .12, z + .05], [-1.676, y + .40 * sin(i * 1.7), z - .16], .010, .006, 4);
  }
  // brick niches with pothos and glazed accent tiles
  for (const side of [-1, 1]) {
    const xw = side < 0 ? -3.133 : -1.667, dir = side < 0 ? 1 : -1;
    for (const zc of [-1.28, -2.62]) {
      if (side > 0 && zc < -2.0) continue; // doorway segment
      box('#2d4b50', xw + dir * .004, .44, zc, .018, .31, .40);
      box('stone:#c9c7ba', xw + dir * .022, .745, zc, .045, .035, .46);
      box('stone:#c9c7ba', xw + dir * .022, .405, zc, .045, .035, .46);
      box(potW, xw + dir * .04, .47, zc, .09, .13, .12);
      for (let k = 0; k < 6; k++) {
        const a = k * 1.9 + zc;
        ball(['#4f823d', '#6b9b48', '#3c6b34'][k % 3],
          xw + dir * (.09 + .05 * sin(k)), .52 + .07 * k, zc + cos(a) * .07,
          .065, .045, .025, 5);
      }
    }
  }
  for (let i = 0; i < 14; i++) {
    const s = i % 2 ? 1 : -1, x = s < 0 ? -3.136 : -1.664;
    const z = -1.45 - ((i * 37) % 190) / 100, y = .18 + ((i * 23) % 65) / 100;
    const col = ['#2c5a8c', '#c7ad58', '#39797d'][i % 3];
    box(col, x, y, z, .015, .055, .055);
  }
  // hanging translucent blue PVC strips
  const strips = ['glass:#5b82d6', 'glass:#789ce6', 'glass:#4168c4', 'glass:#8fb0ee'];
  for (let i = 0; i < 34; i++) {
    const x = -3.07 + ((i * 17) % 100) / 100 * 1.30;
    const z = -.52 - ((i * 29) % 100) / 100 * 1.85;
    const h = .38 + .48 * (.5 + .5 * sin(i * 2.17 + .6));
    box(strips[i % 4], x, 2.82 - h, z, .036, h, .014);
  }
  // corridor end logo and two snake plants
  sign(-2.4, 2.05, -3.390, 1.36, 1.10, 'هامون', 'HAMOON THEATRE', 'transparent', '#141519', 0);
  // corridor glass doorway threshold; open glass leaf omitted
  // pothos/plant helper, snake plant helper (defined before use via function declaration)
  function blade(k, x, y, z, lx, ly, lz, hw) {
    const len = Math.hypot(lx, lz) || .01;
    const wx = -lz / len * hw, wz = lx / len * hw;
    const mx = x + lx * .42, my = y + ly * .55, mz = z + lz * .42;
    q(k, [x - wx, y, z - wz], [x + wx, y, z + wz],
      [mx + wx * .78, my, mz + wz * .78], [mx - wx * .78, my, mz - wz * .78]);
    q(k, [mx - wx * .78, my, mz - wz * .78], [mx + wx * .78, my, mz + wz * .78],
      [x + lx, y + ly, z + lz], [x + lx, y + ly, z + lz]);
  }
  function snake(x, z, s = 1) {
    const r = .15 * s, ph = .34 * s, prof = [[.10 * s, 0], [r * .78, 0], [r * .86, .015 * s]];
    for (let i = 0; i < 9; i++) {
      const y = (.045 + i * .032) * s;
      prof.push([r * (i % 2 ? .93 : .82), y]);
    }
    prof.push([r * .90, ph], [r * .72, ph]);
    b.lathe(potW, x, z, 0, prof, 12);
    b.disc(soil, x, z, ph - .004, r * .70, r * .70, .008, 10);
    const greens = ['#34602e', '#4b7b35', '#294a28', '#668a3b', '#3f6e32'];
    for (let i = 0; i < 8; i++) {
      const a = i * 2.42 + .3, lean = (.09 + .07 * sin(i * 1.7)) * s;
      const len = (.46 + .24 * ((i * 3) % 5) / 4 + .12 * (i % 2)) * s;
      const lx = cos(a) * lean, lz = sin(a) * lean;
      blade(greens[i % 5], x + cos(a) * r * .22, ph, z + sin(a) * r * .22,
        lx, len, lz, .034 * s * (i % 2 ? 1 : .82));
    }
  }
  snake(-3.02, -3.20, .88);
  snake(-1.78, -3.20, .88);

  // ----- Lobby reception desk, POS, flowers, back wall -----
  box('plaster:#a9adae', -1.22, .06, -4.50, .56, .86, 2.30);
  box('plaster:#5d6264', -1.22, 0, -4.50, .52, .08, 2.24);
  box('stone:#4c5052', -1.20, .92, -4.50, .64, .06, 2.40);
  // geometric triangle front on x=-0.935 (lower panel)
  for (let r = 0; r < 3; r++) for (let c = 0; c < 16; c++) {
    const z0 = -5.50 + c * .135, z1 = z0 + .135, y0 = .11 + r * .22, y1 = y0 + .22;
    const k1 = (r + c) % 4 === 0 ? '#f0ce1e' : (r + c) % 4 === 1 ? '#a9aa9f' : (r + c) % 4 === 2 ? '#6c7072' : '#d9d7cd';
    const k2 = (r + c) % 4 === 1 ? '#f0ce1e' : (r + c) % 4 === 2 ? '#d9d7cd' : '#86898a';
    if ((r + c) % 2 === 0) {
      triX(k1, -.934, [z0, y0], [z1, y0], [z1, y1]);
      triX(k2, -.934, [z0, y0], [z1, y1], [z0, y1]);
    } else {
      triX(k1, -.934, [z0, y0], [z1, y0], [z0, y1]);
      triX(k2, -.934, [z1, y0], [z1, y1], [z0, y1]);
    }
  }
  box('plaster:#d9d8d1', -.935, .03, -4.50, .01, .075, 2.26);
  // POS monitor facing the lobby, keyboard, printer
  box('metal:#1c1d20', -1.10, .98, -4.18, .15, .025, .22);
  rod('metal:#1c1d20', [-1.10, 1.0, -4.18], [-1.09, 1.11, -4.18], .022, .018, 6);
  box('metal:#212328', -1.08, 1.05, -4.18, .035, .32, .43);
  box('#f4f4ee', -1.061, 1.075, -4.18, .008, .20, .34);
  box('#4f9a68', -1.057, 1.22, -4.18, .006, .035, .32);
  for (let i = 0; i < 4; i++) box('#858b88', -1.057, 1.16 - i * .032, -4.18, .006, .012, .22);
  box('metal:#1d1f22', -.98, .98, -4.18, .17, .018, .32);
  box('metal:#282a2d', -1.19, .98, -4.72, .15, .12, .18);
  box('#ecebe2', -1.19, 1.10, -4.72, .13, .018, .15);
  box('metal:#232529', -1.14, .98, -4.95, .12, .08, .16);
  // bouquet + vase on counter
  function bouquet(x, z, y0, s = 1) {
    b.lathe(potW, x, z, y0, [[.05 * s, 0], [.072 * s, .03 * s], [.08 * s, .16 * s], [.065 * s, .21 * s], [.045 * s, .19 * s]], 10);
    const cols = ['#d34d70', '#f0d9d0', '#e68b9a', '#f6f1e6', '#c43d5e'];
    for (let i = 0; i < 10; i++) {
      const a = i * 2.31, r = (.04 + .06 * sin(i * 1.9)) * s;
      const fx = x + cos(a) * r, fz = z + sin(a) * r, fy = y0 + (.24 + .13 * .5 + .08 * sin(i * 1.3)) * s;
      rod('#3e6b33', [x, y0 + .05 * s, z], [fx, fy, fz], .006, .004, 4);
      ball(cols[i % 5], fx, fy, fz, .036 * s, .031 * s, .036 * s, 6);
      ball('#f6e9c9', fx, fy + .005, fz, .014 * s, .012 * s, .014 * s, 5);
    }
    for (let i = 0; i < 5; i++) {
      const a = i * 1.6;
      blade('#4b7839', x, y0 + .16 * s, z, cos(a) * .15 * s, .18 * s, sin(a) * .15 * s, .025 * s);
    }
  }
  bouquet(-1.19, -5.27, .98, .92);
  // blue-grey feature wall, white angled bulkhead, wall lamp
  box('plaster:#7e8e96', -1.495, 0, -4.55, .03, 2.45, 2.45);
  box(white, -1.30, 2.44, -4.55, .38, .61, 2.55);
  q(white, [-1.50, 2.44, -3.27], [-1.50, 2.44, -5.83], [-1.11, 2.73, -5.83], [-1.11, 2.73, -3.27]);
  rod('metal:#4c4f52', [-1.49, 2.42, -4.05], [-1.31, 2.34, -4.05], .026, .020, 6);
  b.disc('metal:#3e4042', -1.31, -4.05, 2.32, .055, .055, .035, 10);
  b.disc(glow, -1.31, -4.05, 2.31, .042, .042, .012, 10);

  // ----- East logo wall, yellow door, benches, plants, easels -----
  box(yellow, 3.49, 0, -1.10, .045, 2.12, .86);
  for (const z of [-1.55, -.65]) box('plaster:#f3f1ea', 3.47, 0, z, .09, 2.20, .07);
  box('plaster:#f3f1ea', 3.47, 2.12, -1.10, .09, .07, .99);
  rod('metal:#2c2c2b', [3.44, 1.02, -.76], [3.44, 1.24, -.76], .015, .015, 5);
  sign(3.485, 2.30, -4.65, 2.28, 1.15, 'هامون', '', 'transparent', ink, -HT);
  sign(3.485, 1.53, -4.65, 1.48, .32, '', 'HAMOON', 'transparent', ink, -HT);
  sign(3.485, 1.19, -4.65, 1.08, .22, '', 'THEATRE', 'transparent', ink, -HT);
  for (const [x, y, z, w, h] of [[3.478, 2.53, -4.02, .012, .30, ], [3.478, 2.00, -5.18, .012, .19], [3.478, 1.60, -4.10, .012, .12]]) {
    box('#5c6066', x, y, z, .008, h, w);
  }
  // shallow white bench with yellow tops under the logo
  box(white, 3.27, 0, -4.70, .44, .38, 3.15);
  for (let i = 0; i < 4; i++) box(yellow, 3.27, .38, -3.47 - i * .78, .46, .055, .72);
  for (const z of [-3.13, -4.70, -6.27]) box('plaster:#e2e0d8', 3.27, .0, z, .45, .40, .025);
  // snake plants in ribbed pots
  snake(3.12, -2.72, 1.0);
  snake(2.95, -6.62, 1.05);
  snake(-.55, -.56, 1.02);
  snake(2.95, -.56, .96);
  // south (mural) bench
  box(white, 1.0, 0, -.46, 2.0, .38, .44);
  box(yellow, 1.0, .38, -.46, 2.02, .055, .46);
  for (const z of [-.45]) for (const x of [.08, 1.0, 1.92]) box(white2, x, 0, z, .025, .40, .45);
  // easels with dark theatre posters, facing west into lobby
  function easel(x, z, scheme) {
    rod(wood, [x + .10, 1.56, z - .17], [x - .20, 0, z - .22], .024, .022, 5);
    rod(wood, [x + .10, 1.56, z + .17], [x - .20, 0, z + .22], .024, .022, 5);
    rod(wood, [x + .14, 1.56, z], [x + .36, 0, z], .024, .022, 5);
    rod(wood, [x - .03, .75, z - .22], [x - .03, .75, z + .22], .022, .022, 5);
    rod(wood, [x + .10, 1.56, z - .17], [x + .10, 1.56, z + .17], .028, .028, 5);
    box('plaster:#181b29', x, .78, z, .025, .72, .48);
    box('wood:#b68f5a', x - .014, .77, z, .012, .035, .49);
    box('wood:#b68f5a', x - .014, 1.48, z, .012, .035, .49);
    for (const sz of [-.24, .24]) box('wood:#b68f5a', x - .014, .78, z + sz, .012, .72, .025);
    const colors = scheme === 0 ? ['#d74a65', '#f1c84a', '#dfe6ee', '#805ca8'] : ['#e5b94d', '#c94d54', '#d8d6df', '#4f8a8a'];
    ball(colors[3], x - .022, 1.22, z - .08, .010, .17, .13, 8);
    q(colors[0], [x - .024, .88, z - .18], [x - .024, .88, z + .04], [x - .024, 1.20, z + .02], [x - .024, 1.16, z - .16]);
    q(colors[1], [x - .026, 1.33, z + .02], [x - .026, 1.33, z + .19], [x - .026, 1.43, z + .17], [x - .026, 1.43, z]);
    for (let i = 0; i < 3; i++) box(colors[2], x - .028, .84 + i * .035, z, .008, .012, .27 - i * .045);
  }
  easel(2.78, -3.05, 0);
  easel(2.65, -6.15, 1);

  // ----- West side: floating stair, slatted wall, vertical LED, bench -----
  box('plaster:#dcdad2', -1.492, 0, -7.67, .03, 3.05, 2.25);
  for (let i = 0; i < 26; i++) {
    const z = -6.58 - i * .088;
    box(i % 2 ? 'plaster:#e9e7e0' : 'plaster:#f3f1eb', -1.468, 0, z, .035, 3.05, .047);
  }
  for (let i = 0; i < 11; i++) {
    const zc = -6.70 - i * .19, top = (i + 1) * .17, bot = top - .06;
    box('plaster:#f5f3ec', -1.04, bot, zc, .84, .06, .20);
    box(glow, -1.04, bot - .014, zc + .086, .77, .012, .02);
  }
  box(glow, -1.475, .42, -6.48, .022, 2.28, .035);
  // yellow bench with bouquet on west wall between desk and stair
  box(white, -1.29, 0, -6.20, .38, .38, .70);
  box(yellow, -1.29, .38, -6.20, .40, .055, .72);
  bouquet(-1.29, -6.48, .435, .82);
  // wall linear light further back on east wall near mural corner
  box(glow, 3.487, .45, -7.75, .022, 2.25, .035);

  // ----- South interior mural wall: cluster of line-art profile faces -----
  function lineZ(k, pts, z, r = .009) {
    for (let i = 1; i < pts.length; i++) rod(k, [pts[i - 1][0], pts[i - 1][1], z], [pts[i][0], pts[i][1], z], r, r, 4);
  }
  function profileFace(cx, cy, s, flip, z) {
    const pts = [[.30, .34], [.10, .40], [-.08, .32], [-.15, .20], [-.22, .08], [-.13, .02],
      [-.16, -.07], [-.11, -.11], [-.15, -.19], [-.06, -.29], [.08, -.34], [.23, -.31], [.28, -.05], [.30, .18], [.30, .34]];
    lineZ('#292a2c', pts.map(([u, v]) => [cx + flip * u * s, cy + v * s]), z, .010);
    ball('#292a2c', cx + flip * -.07 * s, cy + .16 * s, z + .002, .020 * s, .012 * s, .008, 5);
    lineZ('#292a2c', [[cx + flip * -.17 * s, cy + .23 * s], [cx + flip * -.05 * s, cy + .26 * s]], z, .008);
    lineZ('#292a2c', [[cx + flip * -.13 * s, cy - .03 * s], [cx + flip * -.07 * s, cy - .02 * s]], z, .007);
  }
  const mz = -.198;
  profileFace(1.02, 1.72, .82, 1, mz);
  for (let i = 0; i < 6; i++) {
    const a = i * PI / 3 + .25, r = .43;
    profileFace(1.02 + cos(a) * r, 1.72 + sin(a) * r * .9, .43, i % 2 ? -1 : 1, mz);
  }
  // muted green potted plant + AC high on south wall
  box('metal:#efeee8', 2.78, 2.48, -.32, .82, .27, .20);
  for (let i = 0; i < 6; i++) box('#a9aaa4', 2.78, 2.52 + i * .032, -.212, .68, .011, .012);
  box('#5e605e', 2.78, 2.50, -.215, .18, .07, .015);
  rod('metal:#d8d6ce', [2.40, 2.48, -.15], [2.40, 2.22, -.16], .018, .018, 5);

  // ----- Ceiling linear LEDs, soffit downlights, dome CCTV -----
  const led = (axis, x, z, len) => {
    if (axis === 'z') {
      box('metal:#bcbcb7', x, 3.025, z, .07, .018, len);
      box(glowCool, x, 3.005, z, .036, .012, len - .04);
    } else {
      box('metal:#bcbcb7', x, 3.025, z, len, .018, .07);
      box(glowCool, x, 3.005, z, len - .04, .012, .036);
    }
  };
  led('z', -.85, -1.95, 2.35); led('z', 1.55, -6.55, 3.25);
  led('x', .55, -4.15, 2.3); led('x', -.25, -7.9, 1.9);
  led('z', 2.45, -8.0, 1.3);
  for (const [x, z] of [[1.65, -6.15], [2.25, -2.05], [-.2, -3.5]]) {
    b.disc('plaster:#eeede7', x, z, 2.985, .078, .078, .05, 10);
    ball('metal:#1c1e21', x, 2.965, z, .045, .04, .045, 7);
    ball('#7e8790', x, 2.945, z, .018, .014, .018, 5);
  }
  box('metal:#dcdad2', 1.1, 3.04, -7.0, .05, .03, .16);

  // ----- North wall doors: yellow reveal + open black leaf + yellow door -----
  box(yellow, .36, 0, -8.75, .08, 2.18, .15);
  box(yellow, 1.44, 0, -8.75, .08, 2.18, .15);
  box(yellow, .90, 2.15, -8.75, 1.16, .08, .15);
  q('plaster:#151619', [.42, .015, -8.72], [1.01, .015, -8.04], [1.01, 2.12, -8.04], [.42, 2.12, -8.72]);
  q('plaster:#2a2c30', [.42, .015, -8.70], [1.00, .015, -8.02], [1.00, 2.12, -8.02], [.42, 2.12, -8.70]);
  rod(yellow, [1.01, .02, -8.04], [1.01, 2.12, -8.04], .022, .022, 5);
  rod('metal:#a4a39c', [.96, 1.02, -8.10], [.96, 1.26, -8.10], .014, .014, 5);
  // closed yellow door on north wall right of black door
  box('plaster:#f1cf1f', 2.32, 0, -8.79, .86, 2.12, .045);
  for (const x of [1.86, 2.78]) box('plaster:#f3f1ea', x, 0, -8.78, .07, 2.20, .10);
  box('plaster:#f3f1ea', 2.32, 2.12, -8.78, .99, .07, .10);
  rod('metal:#2c2d2d', [2.00, 1.02, -8.735], [2.00, 1.24, -8.735], .015, .015, 5);

  // ----- Auditorium behind north wall (black box, seats, white stage) -----
  box('concrete:#1a1b1f', 1.0, -.14, -11.7, 5.0, .14, 5.8);
  fl('concrete:#1d1e21', 1.0, -11.7, 4.86, 5.68, .004);
  box('plaster:#131419', -1.56, 0, -11.7, .12, 3.4, 5.8);
  box('plaster:#131419', 3.56, 0, -11.7, .12, 3.4, 5.8);
  box('plaster:#131419', 1.0, 0, -14.66, 5.12, 3.4, .12);
  box('plaster:#111216', 1.0, 3.4, -11.72, 5.0, .12, 5.8);
  // stage platform and white set / backdrop
  box('metal:#202227', 1.0, 0, -13.88, 4.82, .42, 1.34);
  box('plaster:#e9e8e2', 1.0, .42, -13.88, 4.70, .04, 1.28);
  box('glow:#fff5d8', 1.0, .405, -13.205, 3.60, .018, .025);
  box('plaster:#e5e4de', 1.0, .46, -14.43, 3.42, 2.44, .06);
  for (const x of [.34, 1.78]) {
    box('#7c8184', x, .46, -14.39, .50, 1.94, .025);
    box('#a7abad', x, 2.28, -14.38, .62, .06, .035);
  }
  box('plaster:#e9e8e2', .55, .46, -13.90, 1.12, .44, .26);
  box('plaster:#e9e8e2', 1.55, .46, -13.62, .48, .42, .38);
  box('plaster:#e9e8e2', 1.55, .46, -13.20, .62, .22, .62);
  for (const x of [-1.34, 3.34]) box('fabric:#111216', x, .0, -13.92, .10, 3.0, 1.35);
  // dark navy seats in two blocks with centre aisle aligned to door
  const seatCols = ['#232a3a', '#1c2230', '#273043'];
  for (let r = 0; r < 6; r++) {
    const z = -9.42 - r * .55;
    for (const x of [-1.05, -.62, -.19, .24, 1.55, 1.98, 2.41, 2.84]) {
      const k = seatCols[(r * 5 + Math.round((x + 2) * 7)) % 3];
      box('metal:#16171b', x, 0, z + .02, .10, .40, .14);
      box(k, x, .38, z - .05, .42, .11, .40);
      box(k, x, .49, z + .17, .45, .62, .09);
      box('metal:#3a3b3d', x, .50, z + .13, .47, .035, .04);
    }
  }
  // exposed black ceiling grid / pipes
  for (const z of [-9.7, -10.9, -12.1, -13.2]) rod('metal:#33363a', [-1.3, 3.18, z], [3.3, 3.18, z], .022, .022, 4);
  for (const x of [-.65, .95, 2.55]) rod('metal:#2c2f33', [x, 3.24, -9.0], [x, 3.24, -14.4], .024, .024, 4);
  for (const x of [-.35, 2.3]) {
    rod('metal:#3f4246', [x, 3.10, -9.0], [x, 3.10, -14.35], .035, .035, 5);
    rod('metal:#24262a', [x + .09, 3.02, -9.0], [x + .09, 3.02, -14.35], .022, .022, 4);
  }
}
