// Verified from Balad POI 2YNu9qKIBKOI2J (URL slug cafe-kayot, roster pin 35.701343,51.435138).
// Viewed all 10 gallery images: poi_photo-1325824..1325819, poi_photo-878322..878320, review_photo-48944.
export const venue = {
  name: 'Coyote Cafe', fa: 'کافه کایوت',
  photos: ['https://balad.ir/p/2YNu9qKIBKOI2J', 'https://balad.ir/p/2YNu9qKIBKOI2J/gallery'],
  observed: 'Balad now labels this exact POI سفرخانه پوریای ولی, but its slug is cafe-kayot, the reviews mention cold/hot drinks and photo 9 shows the facade sign کافه کایوت / Cafe COYOTE, phone 77538496, cup icon, cream awning and white window silhouettes of two seated tea drinkers, hookah, ornate lamp and tree beside an ornate brown gate. Interior photos show the main hall: multicolour reclaimed-plank wall with mustard sofa, patchwork tub chairs and blue table; black/cream Alborz roller blind above a plant-lined window shelf; barnwood wall with floating shelves, TV and blue aquarium above a mustard sofa; black feature wall with a cubist multicolour face and three red lips; red Coke fridge; reclaimed-wood bar with bottle shelves and hanging glasses; reclaimed tables, bentwood chairs and bare bulbs in a black grid ceiling. The rear-right room has white marble tiles, black wall with stepped teal slats and yellow-white dandelion mural, red brick wall with shutter and bunting, and carved lattice benches with kilim cushions, orange bolsters and green pillows.',
  estimated: 'Plan, dimensions (10.3 x 11.8 m), ceiling heights and the exact relation of the two rooms are inferred from overlapping views; the cream stone upper storey is abbreviated; the doorway/right side of the shopfront and the service strip behind the foyer are not photographed and are simplified. Birthday bunting and small temporary decor compressed; true light levels and exact plank colours vary between photos.',
  width: 10.3, depth: 11.8, entry: 0.85,
  eye: [-1.4, -1.15, 0.035], aim: [-0.15, -10.8],
  solids: [
    [-5.07, -5.9, .08, 5.9], [0, -11.72, 5.15, .08], [-4.75, -.08, .4, .08], [3.31, -.08, 1.84, .08],
    [-2.5, -.08, 1.85, .08], [-.21, -.08, .44, .08], [.15, -2.45, .11, 1.65], [2.45, -2, .11, 2],
    [1.2, -6.2, .08, 2.2], [3.8, -4.05, 1.25, .08], [5.07, -6.2, .08, 2.2], [3.12, -8.4, 1.95, .08],
    [-4.5, -3.5, .48, 1.12], [-4.15, -11.02, .88, .48], [-.52, -2.2, .4, .6],
    [5.07, -10.12, .08, 1.72],
    [-1.45, -4.55, .62, .42], [-3.55, -5.55, .62, .42], [-1.1, -7.45, .62, .42], [-2.3, -9.55, .62, .42],
    [2.9, -9.18, .62, .38], [3.18, -10.1, 1.65, .38], [1.05, -11.24, .38, .36],
    [-3.1, -2.0, .5, .35], [-3.75, -1.25, .36, .36], [-2.15, -1.25, .36, .36],
    [1.7, -6.35, .48, 1.12], [4.0, -7.9, .95, .48], [4.7, -5.7, .45, 1.05], [3.05, -6.55, .62, .38],
  ],
};

const PI = Math.PI, pal = ['wood:#b8783e','wood:#8c532b','wood:#d19a56','#c44638','#dd7f33','#e2b345','#6f9a54','#5fa9bc','#d78c9d','#ede3ca','wood:#6a4327','#7c5aa0','#86a36a','#b45c45'];
const barn = ['wood:#b7834c','wood:#5b3a24','wood:#8f5b32','wood:#d2a060','wood:#704728','wood:#a06b3a','wood:#e0b170'];
const greens = ['#3c6a36','#57843b','#2f5730','#7a9d4a','#466f32'];

export function draw(b, sign) {
  const box = b.box.bind(b), floor = b.floor.bind(b), q = b.quad.bind(b);
  const rod = (k, A, B, r, e = r, n = 5) => b.rod(k, A, B, r, e, Math.min(n, r < .016 ? 3 : 5));
  const ball = (k, x, y, z, rx, ry = rx, rz = rx, n = 10) => b.ball(k, x, y, z, rx, ry, rz, Math.max(rx, ry, rz) <= .082 ? 3 : Math.max(rx, ry, rz) <= .14 ? 4 : 5);
  const disc = (k, x, z, y, a, d, h, n = 16) => b.disc(k, x, z, y, a, d, h, Math.min(n, 7));
  const lathe = (k, x, z, y, prof, n = 16) => b.lathe(k, x, z, y, prof, Math.min(n, 6));
  const black = 'plaster:#17191b', dark = 'wood:#3b2718', stone = 'plaster:#cdbfa6';
  function fr(x, z, t) {
    const c = Math.cos(t), s = Math.sin(t), sw = Math.abs(c) > .5;
    const p = (a, y, d) => [x + a * c + d * s, y, z - a * s + d * c];
    return {
      p,
      box: (k, a, y, d, w, h, dep) => box(k, x + a * c + d * s, y, z - a * s + d * c, sw ? w : dep, h, sw ? dep : w),
      rod: (k, a1, y1, d1, a2, y2, d2, r, e = r, n = 6) => rod(k, p(a1, y1, d1), p(a2, y2, d2), r, e, n),
      top: (k, a0, d0, a1, d1, y) => q(k, p(a0, y, d0), p(a1, y, d0), p(a1, y, d1), p(a0, y, d1)),
      diamond: (k, a, d, r, y) => q(k, p(a, y, d - r), p(a + r, y, d), p(a, y, d + r), p(a - r, y, d)),
    };
  }
  function bulb(x, z, yb) {
    rod('metal:#111315', [x, 3.1, z], [x, yb + .10, z], .011, .011, 5);
    disc('metal:#2a2520', x, z, yb + .035, .035, .035, .065, 8);
    ball('glow:#ffe0a0', x, yb, z, .058, .08, .058, 10);
  }
  function pot(x, y, z, k, r, h) {
    lathe(k, x, z, y, [[r * .72, 0], [r, h * .78], [r * 1.06, h]], 9);
    for (let i = 0; i < 2; i++) {
      const a = i * 2.85, rr = r * .5;
      ball(greens[((i + Math.round(x * 10)) % 5 + 5) % 5], x + Math.cos(a) * rr, y + h + .10 + (i % 2) * .07,
        z + Math.sin(a) * rr * .55, .12, .16, .11, 7);
    }
  }
  function pendantPlant(x, y, z, k) {
    pot(x, y, z, k, .10, .16);
    for (let i = 0; i < 2; i++) {
      const dx = (i - .5) * .17;
      rod(greens[(i + 2) % 5], [x + dx, y + .14, z], [x + dx * 1.9, y - .38 - i * .08, z + .10], .012, .012, 5);
      ball(greens[(i + 1) % 5], x + dx * 1.7, y - .30 - i * .07, z + .11, .065, .075, .04, 6);
    }
  }
  // ---------- floors & shell ----------
  box('wood:#3a2314', 0, -.08, -5.9, 10.3, .08, 11.8);
  for (let i = 0; i < 32; i++)
    floor(pal[(i * 3 + 1) % 4] === pal[0] ? 'wood:#8f5b31' : i % 2 ? 'wood:#7a4c2b' : 'wood:#93613a',
      -4.86 + i * .312, -5.9, .30, 11.6, .002 + (i % 3) * .0004);
  floor('tile:#9e362e', 1.3, -2.0, 2.3, 4.0, .02);
  floor('tile:#e8e2d6', 3.12, -6.2, 3.74, 4.3, .022);
  box(black, -5.07, 0, -5.9, .16, 3.12, 11.64);
  box(black, 5.07, 0, -5.9, .16, 3.12, 11.64);
  box(black, 0, 0, -11.72, 10.3, 3.12, .16);
  box(black, 0, 3.10, -5.9, 10.3, .12, 11.8);
  for (let i = 0; i < 10; i++) {
    const x = -4.6 + i * 1.02;
    box('metal:#222629', x, 3.07, -5.9, .035, .035, 11.5);
  }
  for (let j = 0; j < 11; j++) {
    const z = -.7 - j * 1.05;
    box('metal:#222629', 0, 3.07, z, 10.0, .035, .035);
  }
  for (const [x, z] of [[-1.7, -1.1], [-.6, -2.2], [1.1, -9.0], [2.3, -9.8], [3.5, -8.9]])
    box('glow:#e8eee5', x, 3.06, z, .82, .025, .48);
  // ---------- street facade ----------
  box('plaster:#d0c2aa', -4.75, 0, -.08, .8, 2.5, .16);
  box('plaster:#d0c2aa', -.21, 0, -.08, .875, 2.5, .16);
  box('plaster:#d0c2aa', 3.31, 0, -.08, 3.675, 2.5, .16);
  box('stone:#9c8f7b', -2.5, 0, -.04, 3.7, .32, .25);
  box('stone:#c7b79d', -2.5, .32, -.04, 3.7, .32, .24);
  box('wood:#4a3323', -2.5, .60, .03, 3.78, .075, .18);
  box('plaster:#d0c2aa', 0, 2.46, -.08, 10.3, .10, .16);
  box('plaster:#cfc0a6', 0, 2.56, -.11, 10.3, 3.42, .24);
  box('stone:#aaa08e', 0, 3.78, .02, 10.3, .16, .08);
  box('stone:#746b5e', 0, 5.56, .02, 10.3, .15, .08);
  for (const x of [-4.72, -1.34, 1.78, 4.82]) box('stone:#746b5e', x, 2.56, .03, .22, 3.0, .09);
  for (const x of [-3.4, -.1, 3.0]) {
    box('wood:#8f8372', x, 3.94, .05, 1.02, 1.0, .06);
    box('glass:#b7ccd0', x, 4.0, .09, .84, .86, .025);
    box('wood:#d8ccb6', x, 4.92, .12, 1.12, .08, .16);
    box('metal:#5e574d', x, 4.42, .105, .035, .86, .03);
    box('wood:#85796a', x, 3.90, .13, 1.14, .07, .18);
  }
  box('metal:#3b2c23', -4.35, .64, -.04, .09, 1.84, .16);
  box('metal:#3b2c23', -.65, .64, -.04, .09, 1.84, .16);
  box('metal:#3b2c23', -2.5, 2.39, -.04, 3.7, .09, .16);
  box('metal:#3b2c23', -2.5, .65, -.04, 3.7, .07, .16);
  box('glass:#bfd8d8', -2.52, .72, -.05, 3.58, 1.67, .025);
  box('fabric:#e6dfce', -2.52, 1.80, -.07, 3.56, .58, .025);
  for (let i = 0; i < 4; i++) box('metal:#aab5b4', -2.52, 1.88 + i * .13, -.085, 3.54, .018, .012);
  // Awning
  q('fabric:#c8b36a', [-4.5, 2.67, .02], [-.5, 2.67, .02], [-.5, 2.50, .62], [-4.5, 2.50, .62]);
  box('fabric:#b9a258', -2.5, 2.37, .62, 4.02, .13, .035);
  for (const x of [-4.42, -.58]) {
    rod('metal:#89867b', [x, 2.37, .03], [x, 2.49, .59], .014, .014, 5);
    rod('metal:#89867b', [x, 2.37, .03], [x, 2.37, .61], .012, .012, 5);
  }
  // Main sign board
  box('wood:#3a2d25', -2.45, 3.02, .11, 2.78, .64, .12);
  box('wood:#5d4938', -2.45, 3.01, .175, 2.84, .035, .03);
  box('wood:#5d4938', -2.45, 3.645, .175, 2.84, .035, .03);
  sign(-2.32, 3.39, .18, 1.95, .48, 'کافه کایوت', 'Cafe COYOTE', 'transparent', '#f3ecde', 0);
  sign(-3.49, 3.09, .18, .70, .085, '77538496', '', 'transparent', '#e7dfcf', 0);
  box('metal:#f1eadc', -3.66, 3.25, .175, .27, .025, .02);
  box('metal:#f1eadc', -3.66, 3.28, .175, .17, .10, .02);
  box('metal:#f1eadc', -3.56, 3.30, .175, .06, .055, .02);
  rod('metal:#f1eadc', [-3.70, 3.39, .18], [-3.68, 3.46, .18], .012, .012, 5);
  rod('metal:#f1eadc', [-3.63, 3.40, .18], [-3.62, 3.47, .18], .012, .012, 5);
  // White window decals: two seated figures at a table
  const mk = (x, y, rx, ry, rz = .014) => ball('metal:#f3f0e6', x, y, .055, rx, ry, rz, 9);
  const ln = (x1, y1, x2, y2, r = .022) => rod('metal:#f3f0e6', [x1, y1, .055], [x2, y2, .055], r, r, 5);
  ln(-3.12, 1.12, -2.03, 1.12, .028);
  ln(-2.58, 1.12, -2.58, .66, .024);
  ln(-2.76, .67, -2.40, .67, .024);
  mk(-2.92, 1.57, .105, .12);
  ln(-2.99, .91, -2.90, 1.39, .055); ln(-2.90, 1.28, -2.57, 1.10, .035);
  ln(-2.95, .86, -2.57, .82, .045); ln(-2.57, .82, -2.57, .59, .038);
  ln(-2.57, .59, -2.70, .57, .03);
  ln(-3.30, .71, -3.30, 1.36, .025); ln(-3.30, .76, -2.91, .76, .025);
  ln(-3.25, .73, -3.31, .57, .022); ln(-2.97, .73, -2.91, .57, .022);
  mk(-2.35, 1.57, .105, .12);
  ln(-2.54, .92, -2.42, 1.39, .055); ln(-2.45, 1.28, -2.19, 1.10, .035);
  ln(-2.48, .86, -2.84, .82, .045); ln(-2.84, .82, -2.84, .59, .038);
  ln(-2.84, .59, -2.70, .57, .03);
  ln(-2.08, .71, -2.08, 1.36, .025); ln(-2.08, .76, -2.47, .76, .025);
  ln(-2.12, .73, -2.06, .57, .022); ln(-2.40, .73, -2.46, .57, .022);
  ln(-2.68, 1.12, -2.68, 1.20, .035); ln(-2.47, 1.12, -2.47, 1.19, .032);
  // Ornate lamp post, menu board, hookah and tree silhouette
  ln(-1.14, .66, -1.14, 2.34, .024);
  ln(-1.32, .68, -.96, .68, .035);
  ln(-1.14, 1.66, -1.14, 2.08, .018);
  for (const x of [-1.25, -1.03]) ln(x, 1.68, x, 2.02, .014);
  ln(-1.25, 2.06, -1.03, 2.06, .018); ln(-1.27, 1.68, -1.01, 1.68, .018);
  ln(-1.25, 2.06, -1.14, 2.23, .017); ln(-1.03, 2.06, -1.14, 2.23, .017);
  ln(-1.14, 2.30, -1.30, 2.38, .016); ln(-1.14, 2.30, -.98, 2.38, .016);
  ln(-1.02, 2.14, -.84, 2.14, .016); ln(-.84, 2.14, -.84, 1.94, .016);
  ln(-1.14, 1.64, -1.45, 1.64, .016); ln(-1.45, 1.64, -1.45, 1.51, .014);
  for (const [x, y, w, h] of [[-1.53, 1.19, .33, .32]]) {
    ln(x - w / 2, y, x + w / 2, y, .018); ln(x - w / 2, y + h, x + w / 2, y + h, .018);
    ln(x - w / 2, y, x - w / 2, y + h, .018); ln(x + w / 2, y, x + w / 2, y + h, .018);
    ln(x - .10, y + .21, x + .10, y + .21, .014); ln(x - .10, y + .13, x + .06, y + .13, .014);
  }
  ln(-4.22, 2.38, -3.73, 2.14, .018); ln(-3.73, 2.14, -3.38, 1.79, .016);
  ln(-3.73, 2.14, -3.28, 2.19, .014); ln(-3.38, 1.79, -3.12, 1.92, .013);
  for (const [x, y, rx, ry] of [[-4.16, 2.25, .07, .045], [-3.92, 2.35, .08, .04], [-3.62, 2.07, .075, .042], [-3.48, 2.27, .065, .04], [-3.38, 1.92, .065, .038], [-3.25, 1.78, .06, .035]]) mk(x, y, rx, ry);
  mk(-2.5, 2.12, .208, .208);
  sign(-2.5, 2.12, .075, .40, .18, 'کافه کایوت', 'cafe coyote', 'transparent', '#2c2723', 0);
  // Hookah and tea set in left window corner
  mk(-3.95, .80, .10, .15); ln(-3.95, .95, -3.95, 1.27, .016); mk(-3.95, 1.30, .045, .04);
  ln(-3.95, 1.08, -3.83, 1.14, .012); ln(-3.83, 1.14, -3.79, .98, .012);
  ln(-3.65, .78, -3.40, .78, .035); ln(-3.60, .81, -3.60, .90, .022); ln(-3.45, .81, -3.45, .88, .020);
  mk(-4.14, .88, .07, .05);
  // Right resident gate, meters and small street details
  box('metal:#443024', 3.25, 0, .015, 1.42, 2.34, .05);
  box('metal:#583b28', 2.57, .05, .045, .62, 2.2, .04);
  box('metal:#583b28', 3.24, .05, .045, .68, 2.2, .04);
  for (const x of [2.68, 3.08, 3.38, 3.78]) rod('metal:#7b573a', [x, .25, .08], [x, 2.1, .08], .02, .02, 5);
  for (let i = 0; i < 4; i++) {
    const y = .45 + i * .44;
    rod('metal:#7b573a', [2.6, y, .08], [3.1, y + .10, .08], .015, .015, 5);
    rod('metal:#7b573a', [2.65, y + .16, .08], [3.02, y, .08], .012, .012, 5);
    rod('metal:#7b573a', [3.3, y, .08], [3.85, y + .12, .08], .015, .015, 5);
    rod('metal:#7b573a', [3.4, y + .18, .08], [3.75, y, .08], .012, .012, 5);
  }
  box('#2c5e87', 4.14, 1.63, .01, .30, .21, .025);
  box('metal:#e6e0d2', 4.14, 1.69, .03, .20, .09, .012);
  for (let i = 0; i < 3; i++) box('metal:#d2cdc0', 4.72, .82 + i * .28, .015, .30, .14, .05);
  // ---------- foyer & partition with lips mural ----------
  box(black, 2.52, 0, -2.0, .14, 3.12, 4.0);
  box(black, .15, 0, -2.45, .18, 3.12, 3.3);
  box(black, 0, 0, -.08, 1.3, 2.48, .16);
  // glass entrance door
  box('metal:#262321', .225, 0, -.05, .09, 2.46, .15);
  box('metal:#262321', 1.475, 0, -.05, .09, 2.46, .15);
  box('metal:#262321', .85, 2.40, -.05, 1.34, .10, .15);
  box('metal:#262321', .85, 2.15, -.06, 1.18, .07, .14);
  box('glass:#b8d7d8', .85, .05, -.07, 1.12, 2.06, .025);
  box('glass:#b8d7d8', .85, 2.24, -.07, 1.12, .14, .025);
  rod('metal:#b7a26d', [1.28, .92, .045], [1.28, 1.30, .045], .025, .025, 7);
  rod('metal:#b7a26d', [1.28, .92, .045], [1.18, .92, .03], .022, .022, 6);
  box('stone:#b9ae99', .85, -.01, .04, 1.35, .035, .22);
  box('wood:#5b4132', .85, 0, -.16, 1.2, .05, .06);
  // chalkboard wall in foyer
  sign(2.425, 1.78, -1.55, 1.06, .34, '', 'Cafe Coyote', 'transparent', '#f1eadc', -PI / 2);
  for (const [z, y, rx, ry, c] of [[-1.0, 1.2, .05, .05, '#d8c15a'], [-.86, 1.34, .025, .06, '#e8e2d2'], [-1.92, 1.22, .06, .045, '#71a9a5'], [-.98, 2.2, .04, .07, '#d8c15a']])
    ball(c, 2.44, y, z, .012, ry, rx, 7);
  // partition mural facing main hall x=.06
  const mw = (c, y, z, ry, rz) => ball(c, .052, y, z, .014, ry, rz, 10);
  box('wood:#ded7c8', .048, .05, -3.54, .035, 2.05, .84);
  box('wood:#8a7660', .032, .08, -3.54, .025, 1.99, .06);
  box('wood:#8a7660', .032, .08, -3.54, .025, 1.99, .06);
  for (const zz of [-3.96, -3.12]) box('wood:#8a7660', .032, .05, zz, .025, 2.04, .055);
  for (const zz of [-3.87, -3.21]) box('wood:#9c8d77', .026, .25, zz, .02, 1.56, .55);
  ball('metal:#b29a63', .01, 1.05, -3.08, .03, .08, .025, 7);
  // three red lips and colourful upper face mosaic
  for (const [zc, sc] of [[-1.32, 1], [-1.94, 1.05], [-2.54, .96]]) {
    mw('#b5212b', 1.57, zc, .075 * sc, .235 * sc);
    mw('#b5212b', 1.48, zc, .095 * sc, .225 * sc);
    mw('#de5b62', 1.535, zc, .025 * sc, .15 * sc);
    mw('#141517', 1.525, zc, .008, .18 * sc);
  }
  const cols = ['#3f739c','#d8b238','#75a13f','#c7587a','#eadcc0','#2d8b85','#8f5aa0'];
  for (let i = 0; i < 9; i++) {
    const zc = -2.76 + i * .205;
    box(cols[(i * 3) % cols.length], .046, 2.02 + (i % 2) * .03, zc, .024, .34, .195);
    box(cols[(i + 2) % cols.length], .046, 2.39 - (i % 3) * .02, zc, .024, .29, .195);
  }
  for (const [zc, y, ic] of [[-2.55, 2.38, '#315e34'], [-2.05, 2.55, '#b38225'], [-1.48, 2.30, '#2c5c74']]) {
    mw('#f1eadb', y, zc, .085, .17); mw(ic, y, zc, .05, .075); mw('#151515', y, zc, .025, .032);
  }
  mw('#c34842', 2.02, -2.25, .05, .08);
  // ---------- main hall left wall: colourful planks / bird panel / barnwood ----------
  for (let r = 0; r < 15; r++) {
    const y = .09 + r * .195, lens = [1.5 + ((r * 5) % 4) * .24, 1.7 + ((r * 3) % 3) * .22];
    lens.push(6.05 - lens[0] - lens[1]);
    let z = -.22;
    for (let s = 0; s < 3; s++) {
      const len = lens[s];
      box(pal[(r * 3 + s * 5 + r * s) % pal.length], -4.94, y, z - len / 2, .052, .186, len - .012);
      z -= len;
    }
  }
  box(black, -4.96, .05, -7.2, .075, 2.98, 1.58);
  const bw = (c, y, zc, ry, rz) => ball(c, -4.915, y, zc, .014, ry, rz, 10);
  bw('#79a744', 1.97, -7.25, .31, .21); bw('#5a8d3e', 1.86, -7.12, .18, .17);
  bw('#d6b13a', 1.82, -7.02, .13, .14); bw('#c85e7f', 2.13, -7.34, .15, .14);
  bw('#3b76a1', 1.86, -7.47, .18, .15); bw('#e9dfc8', 2.10, -7.12, .07, .09);
  bw('#b78b2d', 2.10, -7.12, .03, .04); bw('#141414', 2.10, -7.12, .015, .02);
  bw('#a9323a', 1.58, -7.25, .08, .10);
  for (const [y, zc] of [[2.45, -6.72], [2.3, -6.9], [2.55, -7.48], [2.18, -7.7]]) {
    rod('metal:#f0ede2', [-4.9, y, zc], [-4.9, y + .06, zc + .09], .01, .01, 5);
  }
  // leaning mirror
  box('wood:#7a4b2b', -4.84, .27, -7.32, .09, 1.78, .76);
  box('glass:#b9c9c8', -4.785, .37, -7.32, .025, 1.57, .58);
  box('wood:#5f3a21', -4.78, 1.95, -7.32, .04, .07, .72);
  box('wood:#5f3a21', -4.78, .29, -7.32, .04, .07, .72);
  box('wood:#5f3a21', -4.78, 1.30, -6.94, .04, 1.66, .06);
  box('wood:#5f3a21', -4.78, 1.30, -7.70, .04, 1.66, .06);
  // left wall rear barnwood
  for (let r = 0; r < 15; r++) {
    const y = .09 + r * .195;
    const zs = [-8.0, -8.0 - (1.75 + (r % 3) * .18), -11.64];
    for (let s = 0; s < 2; s++) {
      const zc = (zs[s] + zs[s + 1]) / 2, len = zs[s] - zs[s + 1];
      box(barn[(r * 2 + s * 3) % barn.length], -4.94, y, zc, .052, .186, len - .012);
    }
  }
  // rear barnwood wall x -4.99..-0.85
  for (let r = 0; r < 15; r++) {
    const y = .09 + r * .195, split = -2.82 + ((r * 2) % 3 - 1) * .20;
    for (const [x0, x1] of [[-4.97, split], [split, -.88]]) {
      const xc = (x0 + x1) / 2, len = x1 - x0;
      box(barn[(r * 3 + (x0 < -3 ? 0 : 2)) % barn.length], xc, y, -11.60, len - .012, .186, .055);
    }
  }
  box('wood:#4a3020', -2.91, 2.98, -11.58, 4.12, .12, .08);
  box('wood:#4a3020', -2.91, .02, -11.58, 4.12, .10, .08);
  // black TV & aquarium panel
  box(black, -2.55, .74, -11.57, 1.0, 2.33, .06);
  box('metal:#080a0b', -2.55, 2.07, -11.50, .80, .47, .045);
  box('metal:#2d3134', -2.55, 2.53, -11.50, .84, .035, .05);
  box('#2e9bd3', -2.20, 2.10, -11.465, .035, .035, .02);
  box('metal:#202528', -2.55, .84, -11.49, .96, .78, .12);
  box('glow:#2e94a7', -2.55, .92, -11.42, .85, .60, .035);
  box('glow:#bfe8e8', -2.55, 1.54, -11.48, .76, .035, .035);
  box('wood:#5a3a24', -2.55, .89, -11.41, .86, .05, .04);
  for (let i = 0; i < 4; i++) {
    const x = -2.8 + i * .17;
    rod(greens[i % 4], [x, .94, -11.39], [x + .04, 1.28 - (i % 2) * .10, -11.39], .012, .012, 5);
    ball(greens[(i + 1) % 4], x + .04, 1.16 - (i % 2) * .06, -11.385, .045, .07, .015, 6);
  }
  ball('#e88b32', -2.68, 1.23, -11.38, .055, .028, .018, 7);
  ball('#f2c94b', -2.35, 1.38, -11.38, .05, .026, .018, 7);
  ball('#df5a3a', -2.16, 1.13, -11.38, .04, .024, .018, 7);
  // floating shelves and tiny pots, books
  for (const [x, y, w] of [[-4.35, 1.93, 1.12], [-1.42, 2.02, 1.05]]) {
    box('wood:#593a25', x, y, -11.44, w, .045, .25);
    for (let i = 0; i < 4; i++) {
      const xx = x - w * .36 + i * w * .24;
      if (i % 2) box(['#b94b3a','#3d7a9e','#d8ad3e','#7a9a54'][(i + Math.round(x)) & 3], xx, y + .045, -11.43, .11, .15, .13);
      else { lathe('fabric:#d9d2c2', xx, -11.42, y + .045, [[.045, 0], [.055, .12], [.05, .14]], 7); ball(greens[(i + 3) % 5], xx, y + .22, -11.42, .065, .08, .06, 6); }
    }
  }
  // hanging blue jacket by the TV
  box('fabric:#345881', -3.35, 1.45, -11.49, .22, .72, .07);
  box('fabric:#2d4c72', -3.35, 2.12, -11.49, .12, .12, .08);
  rod('metal:#9c9484', [-3.35, 2.22, -11.50], [-3.35, 2.28, -11.44], .018, .018, 5);
  // radiator on left wall
  box('metal:#c9cdca', -4.90, .18, -5.85, .10, .64, .72);
  for (let i = 0; i < 8; i++) box('metal:#e1e4df', -4.82, .21, -6.16 + i * .085, .07, .58, .055);
  // ---------- rear black mural & face ----------
  box(black, .35, .72, -11.57, 2.4, 2.38, .075);
  const fz = -11.525, fc = -.22;
  const fb = (c, x, y, rx, ry) => ball(c, x, y, fz, rx, ry, .014, 10);
  fb('#e7dbc0', fc, 1.78, .50, .86);
  fb('#3e6f9d', fc - .25, 2.08, .19, .48);
  fb('#c9587b', fc + .29, 2.00, .15, .37);
  fb('#75a13f', fc + .02, 2.30, .17, .25);
  fb('#d6b039', fc - .09, 1.84, .13, .29);
  fb('#2e8c88', fc + .18, 2.27, .13, .16);
  fb('#72508c', fc - .05, 2.01, .10, .18);
  for (const [ex, ey, er, ic] of [[fc - .27, 2.13, 1, '#4b7a39'], [fc + .24, 2.08, .86, '#b1852b'], [fc - .01, 1.98, .68, '#2f7f84']]) {
    fb('#f2ead8', ex, ey, .125 * er, .075 * er);
    fb(ic, ex, ey, .06 * er, .06 * er);
    fb('#131313', ex, ey, .027 * er, .032 * er);
  }
  fb('#d6a78a', fc + .01, 1.73, .06, .19);
  for (const [lx, ly, ls] of [[fc - .25, 1.34, 1], [fc + .01, 1.38, 1.05], [fc + .27, 1.34, .95]]) {
    fb('#b3212a', lx, ly + .045, .115 * ls, .045 * ls);
    fb('#b3212a', lx, ly - .035, .12 * ls, .055 * ls);
    fb('#dc5a64', lx, ly + .035, .07 * ls, .015 * ls);
    fb('#141414', lx, ly + .005, .105 * ls, .0075 * ls);
  }
  for (const [dx, dy, c] of [[fc - .35, 1.95, '#f0e8d8'], [fc - .27, 1.82, '#f0e8d8'], [fc + .35, 2.17, '#f0e8d8'], [fc + .40, 1.88, '#f3c1c8']])
    fb(c, dx, dy, .025, .028);
  // red drinks fridge beside mural
  box('metal:#b11f25', 1.05, .03, -11.24, .72, 1.83, .60);
  box('metal:#8e161b', 1.05, .03, -11.24, .74, .10, .63);
  box('glow:#e9f4e8', 1.05, .43, -10.932, .52, 1.26, .035);
  box('metal:#c5d8c9', 1.05, .43, -10.91, .035, 1.26, .02);
  for (let s = 0; s < 4; s++) {
    box('metal:#b7c9bb', 1.05, .48 + s * .29, -10.905, .50, .022, .025);
    for (let i = 0; i < 4; i++)
      box(['#3e9c55','#e3a735','#e8ede4','#b63d35','#4a83a8'][(s + i) & 3], .85 + i * .125, .52 + s * .29, -10.89, .075, .22, .03);
  }
  box('metal:#e9e4d8', 1.05, 1.74, -10.93, .48, .06, .025);
  for (let i = 0; i < 3; i++) ball('metal:#f1ede2', .93 + i * .12, 1.63, -10.915, .055, .04, .012, 7);
  rod('metal:#b99b5e', [1.36, .95, -10.92], [1.36, 1.34, -10.92], .018, .018, 6);
  // ---------- reclaimed bar in rear-right zone ----------
  for (let r = 0; r < 15; r++) {
    const y = .09 + r * .195, xm = 3.22 + ((r * 3) % 4 - 1.5) * .17;
    for (const [x0, x1] of [[1.55, xm], [xm, 4.97]]) {
      const xc = (x0 + x1) / 2, len = x1 - x0;
      box(pal[(r * 5 + (x0 < 3 ? 0 : 7)) % pal.length], xc, y, -11.60, len - .012, .186, .055);
    }
  }
  box('wood:#3e2a1c', 3.18, .04, -10.1, 3.06, .96, .55);
  for (let i = 0; i < 16; i++)
    box((i * 4 + 2) % 7 === 0 ? 'wood:#a16d3d' : (i % 5 === 0 ? 'wood:#c18a4c' : i % 3 ? 'wood:#8a5a33' : 'wood:#5d3c23'),
      1.70 + i * .19, .05, -9.80, .175, .94, .045);
  box('wood:#6a4327', 3.185, 1.02, -10.1, 3.24, .075, .72);
  rod('metal:#b08c48', [1.66, .20, -9.74], [4.68, .20, -9.74], .022, .022, 7);
  for (const x of [1.72, 2.7, 3.68, 4.62]) rod('metal:#7d663b', [x, .20, -9.76], [x, .96, -9.76], .016, .016, 5);
  // shelves + bottles + glasses
  for (const y of [1.44, 1.82, 2.20]) {
    box('wood:#4a3121', 3.2, y, -11.43, 3.12, .045, .25);
    for (let i = 0; i < 8; i++) {
      const x = 1.85 + i * .38 + (i % 3) * .03;
      if (i % 4 === 3) {
        lathe('glass:#c9dedd', x, -11.41, y + .045, [[.042, 0], [.046, .09], [.04, .10]], 7);
      } else {
        const bk = ['#3f6d4d','#8a5a2b','#b9d6d1','#6a3f2e','#476f8a'][(i + Math.round(y * 10)) % 5];
        lathe(bk, x, -11.42, y + .045, [[.032, 0], [.034, .18], [.019, .23], [.013, .31]], 8);
      }
    }
  }
  // espresso machine, cups, grinder and plant on bar
  box('metal:#25272a', 2.48, 1.095, -10.32, .48, .34, .32);
  box('metal:#b7b9b5', 2.48, 1.43, -10.32, .49, .035, .33);
  box('metal:#6f7477', 2.42, 1.12, -10.14, .22, .10, .05);
  rod('metal:#1b1b1b', [2.56, 1.21, -10.11], [2.74, 1.19, -10.11], .022, .018, 6);
  for (const x of [2.36, 2.58]) lathe('metal:#eae5d8', x, -10.33, 1.455, [[.045, 0], [.052, .055], [.045, .06]], 8);
  box('metal:#2c2d2e', 3.22, 1.095, -10.34, .23, .34, .24);
  ball('glass:#c7dedb', 3.22, 1.51, -10.34, .095, .13, .095, 9);
  box('metal:#26282a', 3.85, 1.095, -10.27, .26, .18, .20);
  box('glow:#cfe0dd', 3.85, 1.28, -10.27, .22, .015, .15);
  pendantPlant(4.36, 1.095, -10.16, 'fabric:#b65a38');
  // hanging rack with inverted glasses over the counter
  box('wood:#4d3322', 3.15, 2.46, -9.98, 2.66, .055, .11);
  for (const x of [1.92, 4.38]) rod('metal:#2a2b2c', [x, 2.48, -9.98], [x, 3.08, -9.98], .012, .012, 5);
  for (let i = 0; i < 6; i++) {
    const x = 2.0 + i * .42;
    rod('metal:#a8adad', [x, 2.46, -9.98], [x, 2.36, -9.98], .008, .008, 5);
    lathe('glass:#d1e3e2', x, -9.98, 2.08, [[.056, 0], [.052, .10], [.02, .16], [.013, .27], [.05, .29], [.05, .32]], 9);
  }
  // ---------- main hall furniture ----------
  function sofa(x, z, len, t, pat) {
    const f = fr(x, z, t);
    f.box('wood:#4f3320', 0, .06, 0, len - .10, .13, .68);
    for (const a of [-len / 2 + .16, len / 2 - .16]) for (const d of [-.27, .27])
      f.box('wood:#4c311f', a, 0, d, .10, .12, .10);
    f.box('fabric:#b98d2b', 0, .19, 0, len, .30, .84);
    f.box('fabric:#d3aa3d', 0, .47, .09, len - .23, .14, .56);
    f.box('fabric:#c99b30', 0, .52, -.33, len - .10, .54, .22);
    for (const a of [-len / 2 + .09, len / 2 - .09]) f.box('fabric:#b68a29', a, .20, 0, .18, .48, .86);
    for (const [a, c, tilt] of [[-len * .27, pat || '#d9b344', 0], [len * .26, '#b56b2e', 1]])
      f.box(c, a, .60, -.16 + tilt * .03, .38, .34, .12);
  }
  function table(x, z, t = 0, w = 1.05, dep = .68) {
    const f = fr(x, z, t);
    f.box('wood:#9a5f34', 0, .74, 0, w, .065, dep);
    f.box('wood:#7d4b28', 0, .66, 0, w - .18, .08, dep - .16);
    for (const a of [-w / 2 + .09, w / 2 - .09]) for (const d of [-dep / 2 + .08, dep / 2 - .08])
      f.box('wood:#85502b', a, 0, d, .085, .68, .085);
    const vp = f.p(.18, 0, 0);
    lathe('glass:#c5d8d7', vp[0], vp[2], .805, [[.045, 0], [.062, .07], [.035, .11], [.022, .14]], 8, 1);
    rod(greens[1], f.p(.18, .94, 0), f.p(.24, 1.07, .02), .008, .008, 5);
    ball(greens[2], f.p(.25, 1.09, .02), .052, .06, .04, 6);
  }
  function chair(x, z, t, k = 'fabric:#c3b49b') {
    const f = fr(x, z, t), w = 'wood:#8d562f';
    for (const a of [-.17, .17]) {
      f.rod(w, a, 0, .17, a * .9, .44, .13, .024, .022, 6);
      f.rod(w, a * .95, 0, -.19, a * 1.04, .86, -.25, .026, .022, 6);
    }
    f.rod(w, -.18, .43, .14, .18, .43, .14, .020, .020, 5);
    f.rod(w, -.17, .44, -.14, .17, .44, -.14, .020, .020, 5);
    f.box(k, 0, .43, 0, .40, .075, .38);
    f.rod(w, -.20, .86, -.25, .20, .86, -.25, .028, .026, 7);
    f.rod(w, -.18, .75, -.235, .18, .75, -.235, .020, .020, 6);
    f.box(k, 0, .67, -.255, .34, .17, .055);
    for (const a of [-.15, .15]) f.box(w, a, .09, -.02, .035, .10, .32);
  }
  function tub(x, z, t, c1 = '#b9703d') {
    const f = fr(x, z, t), cs = [c1, '#d19b4b', '#4f8e9d', '#c85d59', '#e0c58d'];
    for (const a of [-.24, .24]) for (const d of [-.22, .22])
      f.box('wood:#6b4326', a, 0, d, .07, .30, .07);
    f.box(c1, 0, .28, 0, .68, .20, .62);
    f.box(cs[1], 0, .48, .04, .50, .12, .46);
    for (const a of [-.34, .34]) f.box(cs[2], a, .36, 0, .13, .34, .56);
    f.box(cs[3], 0, .44, -.28, .64, .38, .13);
    f.box(cs[4], 0, .50, -.34, .28, .26, .06);
    f.box(cs[2], 0, .72, -.24, .22, .14, .09);
  }
  sofa(-4.50, -3.5, 2.2, PI / 2);
  sofa(-4.15, -11.02, 1.68, 0, '#d6af42');
  tub(-3.72, -1.25, PI, '#b57a44');
  tub(-2.12, -1.25, PI, '#b36c4c');
  box('wood:#56351f', -2.95, 0, -1.98, .74, .36, .50);
  box('fabric:#3f83a1', -2.95, .36, -1.98, .72, .055, .48);
  lathe('metal:#ece6da', -2.84, -1.98, .415, [[.05, 0], [.085, .075], [.065, .10], [.03, .12]], 9);
  // window shelf and plants
  box('wood:#5a3a24', -2.58, .91, -.33, 3.62, .055, .30);
  for (const x of [-4.25, -2.58, -.92]) {
    box('metal:#242527', x, 0, -.33, .045, .91, .045);
    rod('metal:#242527', [x, .72, -.33], [x, .92, -.18], .018, .018, 5);
  }
  const pk = ['fabric:#b65a38','metal:#d9d6cb','metal:#3c7f87','metal:#c9c2b0','fabric:#8e4e35'];
  for (let i = 0; i < 10; i++) {
    const x = -4.12 + i * .35;
    if (i % 3 === 1) pendantPlant(x, .965, -.34, pk[i % 5]);
    else pot(x, .965, -.34, pk[i % 5], .095 + (i % 3) * .015, .17 + (i % 2) * .05);
  }
  for (let i = 0; i < 7; i++) {
    const x = -4.0 + i * .48;
    rod(greens[i % 5], [x, .96, -.24], [x + .05, .56 - (i % 3) * .05, -.12], .012, .012, 5);
    ball(greens[(i + 2) % 5], x + .06, .60 - (i % 3) * .05, -.105, .07, .075, .035, 6);
  }
  // tables and bentwood chairs
  const ts = [[-1.45, -4.55, 0], [-3.55, -5.55, 0], [-1.10, -7.45, 0], [-2.30, -9.55, 0], [-.52, -2.2, PI / 2]];
  for (const [x, z, t] of ts) {
    table(x, z, t);
    const f = fr(x, z, t);
    for (const [a, d, ct] of [[0, .62, t + PI], [0, -.62, t], [.77, 0, t - PI / 2], [-.77, 0, t + PI / 2]]) {
      const cp = f.p(a, 0, d);
      chair(cp[0], cp[2], ct, ['fabric:#c3b49b','fabric:#b8a98e','fabric:#cfc1a4'][Math.round(Math.abs(a * 7 + d * 3)) % 3]);
    }
  }
  // two-chair table beside the bar
  table(2.9, -9.18, 0, .95, .62);
  chair(2.15, -9.18, PI / 2); chair(3.65, -9.18, -PI / 2);
  // ---------- traditional room ----------
  // front wall, doorway and side walls
  box(black, 1.21, 0, -6.2, .12, 3.12, 4.4);
  box(black, 3.80, 0, -4.05, 2.70, 3.12, .14);
  box(black, 4.99, 0, -6.2, .14, 3.12, 4.4);
  box(black, 1.98, 2.30, -4.05, 1.26, .82, .14);
  box('wood:#5b3e28', 1.98, 2.32, -4.00, 1.30, .10, .18);
  box('wood:#5b3e28', 1.35, 0, -4.07, .10, 2.42, .18);
  // teal slat wall + dandelion on left wall inner face x=1.26
  for (let i = 0; i < 33; i++) {
    const z = -4.22 - i * .125;
    const start = .55 + .48 * Math.abs(Math.sin(i * .72)) + (i % 5 === 0 ? .30 : 0);
    box(['#1d766f','#21867d','#17645e','#27968b'][i % 4], 1.285, start, z, .055, 3.08 - start, .112);
  }
  const dx = 1.335, dz = -5.88;
  rod('metal:#f1eee2', [dx, 1.42, dz], [dx, 1.95, dz], .022, .018, 6);
  for (let i = 0; i < 9; i++) {
    const a = -1.25 + i * .31;
    ball('metal:#f1eee2', dx, 2.05 + .10 * Math.cos(a), dz + .34 * Math.sin(a), .012, .02, .09, 6);
    rod('metal:#e8dfb6', [dx, 1.58, dz], [dx, 2.08 + .12 * Math.cos(a), dz + .55 * Math.sin(a)], .008, .008, 5);
    ball(i % 2 ? '#e3c044' : 'metal:#e9e4c9', dx + .005, 2.18 + .12 * Math.cos(a), dz + .58 * Math.sin(a), .012, .095, .035, 7);
  }
  rod('metal:#f1eee2', [dx, 1.42, dz], [dx, 1.72, dz - .22], .010, .010, 5);
  // traditional back wall: red brick left, shuttered blind right
  box('brick:#8f3f2e', 1.95, 0, -8.40, 1.42, 3.12, .14);
  box('wood:#46372e', 2.73, 0, -8.39, .18, 3.12, .14);
  box('wood:#46372e', 3.95, 0, -8.39, 2.30, 3.12, .10);
  box('fabric:#dde2e0', 3.95, .88, -8.325, 2.06, 2.02, .035);
  for (let i = 0; i < 17; i++) box('metal:#b6c1c1', 3.95, .94 + i * .115, -8.305, 2.03, .028, .02);
  for (const x of [2.86, 5.04]) box('wood:#46372e', x, .88, -8.30, .08, 2.05, .06);
  // pale blue silhouettes and bunting on the blind
  for (const [x, y, rx, ry, c] of [[3.18, 2.30, .14, .24, '#a9c5d4'], [3.55, 2.42, .08, .12, '#b5cedb'], [4.60, 2.28, .13, .22, '#a9c5d4'], [4.35, 2.42, .08, .12, '#b5cedb']])
    ball(c, x, y, -8.27, rx, ry, .012, 8);
  for (let i = 0; i < 11; i++) {
    const x = 3.0 + i * .19, y = 2.72 - .13 * Math.sin((i / 10) * PI);
    q(i % 3 ? 'fabric:#d9d5c4' : 'fabric:#c97850', [x - .055, y, -8.26], [x + .055, y, -8.26], [x + .045, y - .13, -8.26], [x - .045, y - .13, -8.26]);
    ball('#d1843c', x, 2.74 - .12 * Math.sin((i / 10) * PI), -8.25, .025, .03, .01, 6);
  }
  for (const z of [-4.7, -5.7]) {
    pot(1.66, 2.38, z, 'fabric:#b54a34', .095, .14);
    for (let i = 0; i < 3; i++) {
      ball('#b92f3a', 1.60, 2.58 + i * .04, z - .06 + i * .06, .065, .075, .05, 7);
      ball(greens[i], 1.66, 2.48, z + .05 - i * .03, .09, .06, .07, 6);
    }
  }
  // carved lattice bench helper
  function bench(x, z, len, t) {
    const f = fr(x, z, t), w = 'wood:#4a2e1d', depth = .86, hy = .57;
    for (const a of [-len / 2 + .05, len / 2 - .05]) for (const d of [-depth / 2 + .05, depth / 2 - .05]) {
      f.box(w, a, 0, d, .12, .48, .12);
      f.rod(w, a, .48, d, a, .83, d + (d < 0 ? 0 : 0), .055, .045, 7);
      ball(w, x + a * Math.cos(t) + d * Math.sin(t), .88, z - a * Math.sin(t) + d * Math.cos(t), .075, .075, .075, 8);
    }
    f.box(w, 0, .36, 0, len, .16, depth);
    f.box('fabric:#c7b08a', 0, .50, .03, len - .07, .07, depth - .12);
    // kilim diamonds on seat
    for (let i = 0; i < 5; i++) {
      const a = -len / 2 + .25 + i * (len - .5) / 4;
      f.diamond(['#8d322c','#d19a3c','#315c6a','#6f3b2a','#e4d6b7'][i % 5], a, .03, .09, hy);
      f.diamond('#e4d6b7', a, .03, .035, hy + .002);
    }
    // back frame along d=-depth/2
    const bk = -depth / 2 + .07;
    f.box(w, 0, 1.0, bk, len, .09, .10);
    f.box(w, 0, .57, bk, len, .07, .10);
    for (const a of [-len / 2 + .07, len / 2 - .07]) f.box(w, a, .56, bk, .09, .52, .10);
    for (let i = 0; i < 4; i++) {
      const a0 = -len / 2 + .12 + i * (len - .24) / 4, a1 = a0 + (len - .24) / 4;
      f.rod(w, a0, .60, bk, a1, .99, bk, .022, .022, 5);
      f.rod(w, a1, .60, bk, a0, .99, bk, .022, .022, 5);
      f.rod(w, a0, .78, bk, a1, .78, bk, .018, .018, 5);
    }
    // side armrests and lattice
    for (const a of [-len / 2 + .06, len / 2 - .06]) {
      f.box(w, a, .78, .02, .11, .085, depth - .18);
      f.box(w, a, .38, .02, .11, .08, depth - .18);
      for (const d0 of [-.28, .29]) f.box(w, a, .42, d0, .10, .42, .10);
      f.rod(w, a, .42, -.26, a, .78, .28, .022, .022, 5);
      f.rod(w, a, .78, -.26, a, .42, .28, .022, .022, 5);
    }
    // kilim throw, orange bolster, green cushions
    f.box('fabric:#a84c3c', 0, .57, .06, len * .38, .035, depth * .55);
    f.diamond('#e2c56f', 0, .06, .09, .607);
    f.rod('fabric:#c75a2c', -len * .28, .70, -.23, len * .28, .70, -.23, .125, .125, 12);
    for (const a of [-len / 2 + .27, len / 2 - .27]) {
      f.box('fabric:#4d6d48', a, .63, -.22, .34, .33, .15);
      f.box('fabric:#42613e', a, .68, -.23, .24, .24, .13);
    }
  }
  bench(1.74, -6.35, 2.25, PI / 2);
  bench(3.95, -7.84, 1.72, 0);
  bench(4.62, -5.65, 1.95, -PI / 2);
  // rustic low table, carved pedestal table and stools
  box('wood:#7e5b3c', 3.05, .38, -6.55, 1.05, .075, .58);
  for (const a of [-.42, .42]) for (const d of [-.21, .21]) box('wood:#68482f', 3.05 + a, 0, -6.55 + d, .075, .38, .075);
  lathe('wood:#7a4d2c', 3.62, -7.15, 0, [[.18, 0], [.14, .12], [.10, .55], [.28, .68], [.32, .75]], 12);
  for (let i = 0; i < 3; i++) {
    const a = i * 2.1;
    lathe('wood:#8a623e', 3.75 + Math.cos(a) * .42, -6.3 + Math.sin(a) * .34, 0, [[.11, 0], [.13, .15], [.10, .42], [.16, .46]], 9);
    ball('fabric:#c9782e', 3.75 + Math.cos(a) * .42, .49, -6.3 + Math.sin(a) * .34, .17, .07, .17, 9);
  }
  // traditional ceiling bulbs
  bulb(2.6, -6.3, 2.55); bulb(4.0, -6.9, 2.45);
  // ---------- hanging bulbs & warm accents ----------
  for (const [x, z, y] of [[-3.9, -1.8, 2.62], [-2.6, -2.5, 2.48], [-1.2, -1.6, 2.55], [.2, -2.9, 2.72], [-3.3, -4.3, 2.45],
    [-2.1, -5.4, 2.40], [-.7, -6.2, 2.62], [-3.5, -7.3, 2.50], [-1.8, -9.1, 2.56], [.1, -9.8, 2.68], [2.2, -8.8, 2.50], [3.4, -9.1, 2.60], [.9, -1.3, 2.58], [4.0, -8.8, 2.42]])
    bulb(x, z, y);
}
