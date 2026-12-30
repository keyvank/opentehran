// Milad Noor (Shahrak-e Gharb), first-floor escalator landing, viewed from the lower escalator entry:
// https://www.aparat.com/v/z4498a1 — user video "مرکز خرید میلاد نور", frames z4400337 / z4400385 (and portrait frame landing.jpg)
export const section = {
  title: 'Milad Noor · first-floor escalator landing and candy kiosk',
  fa: 'میلاد نور · فرود پله‌برقی طبقه اول و کیوسک آبنبات',
  photos: [
    'https://www.aparat.com/v/z4498a1'
  ],
  observed: 'Looking up a ribbed-metal escalator to the first-floor landing: black polished stone floor turns to large glossy white tiles; a tall black newel pylon carries a yellow square with a black "1" (tiny caption beneath is illegible). Left is a circular tiered white candy kiosk with lit bins, blue under-glow, colourful lollipops and a grey wedge panel with a pale-turquoise cartoon bear holding a pink flower. Right: clear glass balustrade and a sloping lime-yellow cartoon advert wrapped around the parallel escalator balustrade, plus a white counter edge with cable. Ahead: bright open clothing shop with cream marble column, multi-coloured garment racks, folded shelves and a wood-floored side bay; white downlit ceiling and a dark slate-blue dropped soffit over the landing.',
  estimated: 'Video frames are small, oblique and motion-blurred. Shop fascia lettering and the tiny sub-caption on the "1" marker cannot be read, so no shop names are invented. A one-storey rise of 3.10 m at 30 degrees fixes the escalator; landing depth, kiosk radius and tiers, exact garment counts, advert artwork, dropped-soffit depth, the unseen parallel down escalator and the counter on the right edge are scaled or simplified from visible cues. People, distant stock and the lower arrival floor are compressed or omitted.',
  camera: [0.12, 1.65, 8.75], target: [-0.05, 4.15, -0.55]
};

export function draw(b, sign) {
  const U = 3.1;                       // first-floor landing datum; lower escalator floor is y=0
  const box = (...a) => b.box(...a);
  const floor = (...a) => b.floor(...a);
  const quad = (...a) => b.quad(...a);
  const rod = (k,A,B,r,n=7) => b.rod(k,A,B,r,r,n);
  const white = 'plaster:#f1efe9', stone = 'stone:#d8cbb5', chrome = 'metal:#b4b9bf';
  const shelf = 'plaster:#f4f5f6', cer = 'tile:#e8e6df';

  // ------------------------------------------------------------------ upper floor & lower approach
  box('concrete:#85837e', 0, -0.18, 5.4, 13, .18, 11.8);
  floor('tile:#b9b5ad', 0, 5.1, 12, 8.8, 0);
  box('concrete:#8d8b85', 0, U - .2, -3.65, 10.6, .2, 8.15);
  box('concrete:#8d8b85', -3.25, U - .2, 1.14, 4.1, .2, 1.44);
  box('concrete:#8d8b85', 3.55, U - .2, .91, 3.5, .2, .96);
  floor(cer, 0, -3.65, 10.6, 8.15, U);
  floor(cer, -3.25, 1.14, 4.1, 1.44, U);
  floor(cer, 3.55, .91, 3.5, .96, U);
  // black granite landing in front of the escalators and wrapping the kiosk
  floor('stone:#14161b', -1.475, -.44, 5.75, 1.72, U + .006);
  floor('stone:#14161b', -2.825, 1.085, 3.25, 1.33, U + .006);
  for (const [x,z,w,d] of [[-1.475,-1.305,5.75,.025],[1.39,-.44,.025,1.72],[2.03,.42,.05,1.9],[-1.23,.42,.05,1.9]]) {
    box('metal:#8f9296', x, U + .005, z, w, .012, d);
  }
  // exposed slab edge around the escalator opening
  box('metal:#6f7479', 0.3, U - .22, .43, 3.05, .22, .055);
  box('metal:#7d8287', -1.21, U - .22, 1.12, .055, .22, 1.4);
  box('metal:#7d8287', 1.81, U - .22, 1.02, .055, .22, 1.2);

  // ------------------------------------------------------------------ escalator pair (up at left, down at right)
  const zT = .50, zB = 5.58, slope = .57735;
  const yl = z => 3.02 + (zT - z) * slope;          // straight incline centre line
  const XU = -0.30, XD = 0.90, ADX = 1.442;
  box('metal:#94999e', XU, U - .02, .37, 1.0, .035, .29);
  box('metal:#94999e', XU, -.005, 5.78, 1.0, .035, .34);
  box('glow:#e6b524', XU, U - .006, .505, .96, .012, .055);
  box('glow:#e6b524', XU, .021, 5.62, .96, .012, .055);
  const shades = ['#555a60', '#4c5055', '#3b3e42'];
  for (let i = 0; i < 16; i++) {
    const y = .105 + (i + 1) * .185, z = 5.70 - .17 - i * .3225;
    box(shades[i % 3], XU, y - .20, z, 1.0, .20, .335);
    for (let j = 0; j < 3; j++) {
      box(i % 2 ? 'metal:#303337' : 'metal:#26292d', XU - .30 + j * .30, y + .001, z, .024, .005, .25);
    }
    box('glow:#e6b524', XU, y - .004, z + .151, .97, .007, .025);
    box('metal:#a9adb1', XU, y - .006, z + .17, .98, .014, .018);
  }
  // down escalator: dark return flight mostly hidden behind the advert-wrap balustrade
  quad('metal:#33363a', [.40, yl(.55) + .02, .55], [1.40, yl(.55) + .02, .55],
                         [1.40, yl(5.72) + .02, 5.72], [.40, yl(5.72) + .02, 5.72]);
  for (let i = 0; i < 10; i++) {
    const z = .72 + i * .50, y = yl(z) + .035;
    box('metal:#44484d', 0.90, y - .025, z, .98, .025, .34);
  }
  // balustrade glass: left, shared central divider, outer right
  for (const x of [-0.89, 0.29, ADX]) {
    quad('glass:#9bb5be', [x, yl(.33) + .12, .33], [x, yl(.33) + .84, .33],
                          [x, yl(5.80) + .84, 5.80], [x, yl(5.80) + .12, 5.80]);
    box('metal:#9ca1a6', x, U, .10, .17, 1.03, .46);
    box('metal:#989da2', x, 0, 5.64, .17, 1.0, .58);
    box('metal:#6b6f73', x, U + 1.01, .08, .19, .055, .5);
  }
  // black rubber handrails with horizontal newel entries at both ends
  for (const x of [-0.89, 0.29, ADX]) {
    const pts = [[x, U + .91, 1.03], [x, U + .92, .70], [x, yl(.42) + .95, .42],
                 [x, yl(1.8) + .95, 1.8], [x, yl(3.4) + .95, 3.4], [x, yl(5.0) + .95, 5.0],
                 [x, yl(5.58) + .95, 5.58], [x, .94, 6.10]];
    for (let i = 0; i < pts.length - 1; i++) rod('#17181b', pts[i], pts[i + 1], .045, 8);
  }
  // downhill return track under the handrails (dark recess in the up escalator)
  // outer metal skirt of up escalator and inner skirt of down flight
  quad('metal:#70757a', [-0.975, yl(.55) - .18, .55], [-0.975, yl(.55) + .07, .55],
                          [-0.975, yl(5.72) + .07, 5.72], [-0.975, yl(5.72) - .18, 5.72]);
  quad('metal:#42464b', [.365, yl(.55) - .12, .55], [.365, yl(.55) + .05, .55],
                          [.365, yl(5.72) + .05, 5.72], [.365, yl(5.72) - .12, 5.72]);

  // advert-wrapped outer balustrade of the down escalator, lime/yellow with cream medallions and red ribbon
  const yb = z => yl(z) + .10, ya = z => yl(z) + .76;
  quad('plaster:#cdd63a', [ADX - .006, yb(.33), .33], [ADX - .006, ya(.33), .33],
                          [ADX - .006, ya(5.82), 5.82], [ADX - .006, yb(5.82), 5.82]);
  quad('plaster:#eef0db', [ADX - .012, yb(1.25), 1.25], [ADX - .012, ya(.55), .55],
                           [ADX - .012, ya(2.55), 2.55], [ADX - .012, yl(3.3) + .20, 3.3]);
  quad('plaster:#eef0db', [ADX - .012, yb(4.1), 4.1], [ADX - .012, ya(3.8), 3.8],
                           [ADX - .012, ya(5.4), 5.4], [ADX - .012, yl(4.8) + .18, 4.8]);
  const adBalls = [[1.35,.46,.24,'#f8f8ef'],[2.35,.42,.27,'#f8f8ef'],[3.45,.50,.25,'#f8f8ef'],[4.65,.40,.24,'#f8f8ef']];
  for (const [z,o,r,c] of adBalls) {
    b.ball(c, ADX - .022, yl(z) + o, z, .012, r, r, 10);
    b.ball(z < 3 ? '#8cc7d4' : '#e7a0aa', ADX - .034, yl(z) + o + .02, z, .012, r * .55, r * .55, 8);
    b.ball('#f4d34b', ADX - .044, yl(z) + o - .04, z + .03, .012, r * .26, r * .26, 7);
  }
  const ribbon = [[.62,.40],[1.15,.55],[1.72,.28],[2.35,.58],[2.95,.32],[3.6,.55],[4.2,.38],[4.95,.48],[5.6,.30]];
  for (let i = 0; i < ribbon.length - 1; i++) {
    const a = ribbon[i], c = ribbon[i + 1];
    rod('#d93b3c', [ADX - .028, yl(a[0]) + a[1], a[0]], [ADX - .028, yl(c[0]) + c[1], c[0]], .042, 6);
  }
  for (const [z,o,r] of [[1.72,.28,.13],[3.0,.33,.10],[5.6,.30,.12]]) {
    b.ball('#d93b3c', ADX - .03, yl(z) + o, z, .014, r, r, 8);
  }
  for (let i = 0; i < 8; i++) {
    const z = .55 + i * .70, w = .055;
    box('metal:#d8d9d5', ADX, yl(z) + .005, z, .035, .06, w);
  }
  box('metal:#dedfdb', ADX, yl(.33) + .76, 3.07, .18, .055, 5.55);

  // black "1" pylon on the landing corner, yellow square sign facing the viewer
  box('#16191e', 0.45, U, .10, .42, 1.63, .34);
  box('metal:#272a2f', 0.45, U + 1.63, .10, .445, .035, .365);
  box('#101114', 0.45, U, .10, .445, .10, .365);
  sign(0.45, U + 1.355, .274, .245, .295, '', '1', '#f1d31c', '#111111', 0);
  for (let i = 0; i < 3; i++) box('#3d3718', 0.395 + i * .05, U + 1.215, .278, .026, .017, .006);

  // ------------------------------------------------------------------ candy kiosk on the left
  const kx = -2.88, kz = .58;
  b.lathe('#1b1e25', kx, kz, U, [[0, 0], [1.12, 0], [1.12, .035], [0, .035]], 16);
  b.lathe('glow:#4b7dff', kx, kz, U + .03, [[1.055, 0], [1.055, .085]], 16);
  b.lathe('plaster:#e6ebef', kx, kz, U + .10, [[0, 0], [1.12, 0], [1.12, .13], [1.10, .32], [0, .32]], 16);
  const radii = [1.14, .99, .84, .69, .55];
  const candies = ['#e6447a', '#f2c531', '#63c3ea', '#8bd05a', '#f08b33', '#b16be0', '#f5eef2', '#e84a3b', '#2f70c9', '#ff9fc4'];
  for (let t = 0; t < 4; t++) {
    const y = U + .42 + t * .235, r = radii[t], rn = radii[t + 1];
    b.disc(shelf, kx, kz, y, r, r, .055, 16);
    b.lathe('glow:#fff7e7', kx, kz, y + .012, [[r + .004, 0], [r + .004, .022]], 16);
    b.lathe('plaster:#e9edf0', kx, kz, y + .055, [[rn + .008, 0], [rn + .008, .18]], 14);
    b.lathe('glass:#cfe1ea', kx, kz, y + .055, [[r - .022, 0], [r - .022, .14]], 16);
    b.lathe('glass:#dcebf1', kx, kz, y + .055, [[(r + rn) / 2, 0], [(r + rn) / 2, .10]], 14);
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * Math.PI * 2 + t * .28;
      const rr = (r + rn) / 2 + (i % 2 ? .045 : -.045);
      const cx = kx + rr * Math.cos(a), cz = kz + rr * Math.sin(a);
      const c1 = candies[(i * 3 + t * 2) % candies.length], c2 = candies[(i * 5 + t + 3) % candies.length];
      box('fabric:' + c1, cx, y + .06, cz, .105, .055, .095);
      box('fabric:' + c2, cx + .025 * Math.cos(a), y + .105, cz + .025 * Math.sin(a), .085, .045, .075);
    }
  }
  b.disc(shelf, kx, kz, U + 1.36, .61, .61, .05, 22);
  b.lathe(shelf, kx, kz, U + 1.41, [[0, 0], [.50, 0], [.42, .10], [0, .13]], 20);
  // bright lollipops rising from the back of the kiosk
  const lolli = [[-3.62,.05,1.72,'#ff5fa2'],[-3.34,-.15,2.02,'#b66bff'],[-3.02,-.28,1.86,'#f6d43c'],
                 [-2.68,-.22,2.12,'#57c8e8'],[-2.34,-.05,1.72,'#7bd65a'],[-2.08,.15,1.96,'#ff8b4a']];
  for (const [x,z,h,c] of lolli) {
    rod('plaster:#f2f2ee', [x, U + 1.20, z], [x, U + h, z], .016, 6);
    b.ball(c, x, U + h, z, .155, .155, .032, 12);
    b.ball('#fff8f2', x, U + h + .01, z + .03, .052, .052, .016, 8);
  }
  // grey wedge panel with the turquoise cartoon bear and pink flower
  box('plaster:#70767e', -3.53, U + .24, 1.58, 1.16, 1.30, .085);
  box('metal:#9da3a9', -3.53, U + 1.54, 1.58, 1.19, .035, .12);
  for (const [x,y,rx,ry,c,z] of [
    [-3.54, U + 1.06, .29, .26, '#ddfff8', 1.632], [-3.54, U + 1.06, .25, .22, '#93efe0', 1.642],
    [-3.72, U + 1.26, .10, .10, '#ddfff8', 1.632], [-3.36, U + 1.26, .10, .10, '#ddfff8', 1.632],
    [-3.72, U + 1.26, .075, .075, '#93efe0', 1.643], [-3.36, U + 1.26, .075, .075, '#93efe0', 1.643],
    [-3.56, U + .70, .29, .37, '#ddfff8', 1.632], [-3.56, U + .70, .25, .33, '#93efe0', 1.643],
    [-3.38, U + .62, .13, .15, '#93efe0', 1.65], [-3.74, U + .62, .13, .15, '#93efe0', 1.65],
  ]) b.ball(c, x, y, z, .015, rx, ry, 8);
  for (const x of [-3.60, -3.49]) b.ball('#263c3e', x, U + 1.10, 1.656, .014, .028, .028, 7);
  b.ball('#263c3e', -3.55, U + 1.035, 1.656, .02, .03, .034, 7);
  b.ball('#f6fbfa', -3.55, U + .99, 1.656, .018, .085, .07, 7);
  // pink bouquet held at the bear's chest
  for (const [x,y,r] of [[-3.43,U + .84,.105],[-3.33,U + .78,.085],[-3.47,U + .76,.075],[-3.37,U + .90,.075]]) {
    b.ball('#ff83b7', x, y, 1.658, .02, r, r, 7);
  }
  for (const [x1,y1,x2,y2] of [[-3.43,.84,-3.24,.66],[-3.39,.80,-3.48,.61],[-3.52,.66,-3.40,.49]]) {
    rod('#5faa57', [x1, U + y1, 1.655], [x2, U + y2, 1.655], .015, 5);
  }
  // white planter and plant at the corridor edge behind the kiosk
  b.lathe(white, -4.05, -.52, U, [[.17, 0], [.23, .14], [.23, .62], [.18, .66], [0, .66]], 12);
  b.disc('#4a3f32', -4.05, -.52, U + .65, .18, .18, .025, 12);
  for (let i = 0; i < 7; i++) {
    const a = i * 2.1, x = -4.05 + .24 * Math.cos(a), z = -.52 + .24 * Math.sin(a);
    rod('#496b3e', [-4.05, U + .66, -.52], [x, U + 1.10 + (i % 3) * .12, z], .014, 5);
    b.ball(i % 2 ? '#557a46' : '#6d8f55', x, U + 1.10 + (i % 3) * .12, z, .18, .15, .13, 6);
  }

  // ------------------------------------------------------------------ concourse shell, ceiling and lights
  box('plaster:#e2ddd2', -4.55, U, -4.35, .16, 3.0, 7.8);
  box('plaster:#e4e0d7', 4.55, U, -4.05, .16, 3.0, 7.4);
  box('plaster:#3c4555', 0, 5.72, .02, 10.6, .26, 2.84);
  box('#252c38', 0, 5.68, -1.40, 10.6, .07, .08);
  box('plaster:#ece9e2', 0, 5.95, -4.48, 10.6, .24, 6.18);
  box('plaster:#d9d3c7', -3.15, U, -7.53, 2.75, 3.0, .18);
  box('plaster:#e6e2d9', 1.35, U, -5.48, .16, 3.0, 3.05);
  function downlight(x, z, y = 5.95) {
    b.disc('metal:#bab7b0', x, z, y - .023, .078, .078, .028, 7);
    b.disc('glow:#fff5df', x, z, y - .032, .056, .056, .012, 7);
  }
  for (const z of [-1.75, -3.15]) {
    for (const x of [-3.85, -2.55, -1.25, .05, 1.35, 2.65, 3.95]) downlight(x, z);
  }
  for (const z of [-1.85, -2.85, -3.85, -4.85, -5.85, -6.55]) downlight(-3.25, z);
  for (const x of [-3.9, 3.3]) box('metal:#8e8b85', x, 5.935, -2.65, .06, .018, 1.75);
  function spot(x, z, y = 5.95) {
    rod('metal:#2b2c2f', [x, y, z], [x, 5.73, z], .013, 5);
    b.disc('metal:#2b2c2f', x, z, 5.59, .056, .056, .14, 8);
    b.disc('glow:#fff0c9', x, z, 5.576, .039, .039, .018, 8);
  }
  for (const x of [-1.55, -.95, -.35, .25, .85]) spot(x, -4.35);
  for (const x of [2.0, 2.65, 3.3, 3.95]) spot(x, -4.35);
  for (const x of [-2.1, -2.75, -3.4, -4.0]) spot(x, -1.75);
  // floor-mounted grille seams along the white concourse
  for (let i = 0; i < 7; i++) box('metal:#8a7a62', -3.9, U + .007, -2.6 + i * .26, .42, .006, .028);
  for (let i = 0; i < 4; i++) box('metal:#a39b8e', 1.55 + i * .19, U + .007, -2.35, .026, .006, .70);

  // ------------------------------------------------------------------ central clothing shop (x -1.9 .. 1.04, z -4 .. -7)
  floor('tile:#ece7da', -0.425, -5.52, 2.95, 3.05, U + .008);
  box('plaster:#f3f1ec', -0.425, U, -7.04, 2.95, 3.0, .12);
  box('plaster:#e8e3da', -1.93, U, -5.5, .10, 3.0, 3.0);
  box('#25282c', -0.425, U, -3.98, 2.95, .07, .08);
  box('metal:#1f2327', -1.88, U, -3.96, .085, 3.0, .12);
  box('metal:#1f2327', 1.00, U, -3.96, .085, 3.0, .12);
  box('metal:#1f2327', -0.425, 5.64, -3.96, 2.95, .33, .12);
  box('glass:#adc5ce', -1.57, U + .08, -3.97, .54, 2.50, .018);
  box('metal:#2b3035', -1.30, U, -3.96, .055, 2.90, .10);
  box('glow:#e9f3f6', -0.425, 5.88, -5.45, 1.90, .025, .16);
  box('glow:#e9f3f6', -0.425, 5.88, -6.35, 1.70, .025, .16);
  // back wall shelves with folded garments
  const palette = ['#c73a49', '#2e4b91', '#e4c23b', '#d96b97', '#f2efe8', '#3a8b8b', '#6b4b8c', '#dd7a30', '#1f283a', '#8fb55f'];
  function foldedStack(x, y, z, w, d, k) {
    for (let j = 0; j < 3; j++) box('fabric:' + palette[(k + j * 3) % palette.length], x, y + j * .045, z, w, .042, d * (1 - j * .07));
  }
  for (const sy of [4.05, 4.62, 5.19]) {
    box(shelf, -.40, sy - .05, -6.82, 2.28, .05, .31);
    for (let i = 0; i < 8; i++) foldedStack(-1.42 + i * .285, sy, -6.82, .23, .27, i + (sy > 4.5 ? 2 : 0));
  }
  // garment racks
  function rack(x1, x2, z, topY, step, offset) {
    rod('metal:#b5bac0', [x1, topY, z], [x2, topY, z], .022, 7);
    for (const x of [x1, x2]) rod('metal:#b5bac0', [x, U, z], [x, topY, z], .020, 7);
    const n = Math.floor((x2 - x1 - .06) / step);
    for (let i = 0; i <= n; i++) {
      const x = x1 + .05 + i * step, c = palette[(i * 3 + offset) % palette.length];
      rod('metal:#d3d6d8', [x, topY - .01, z], [x, topY - .13, z], .007, 5);
      b.lathe('fabric:' + c, x, z, topY - 1.16,
        [[.185, 0], [.165, .35], [.132, .76], [.075, .97], [.035, 1.03]], 6, .27);
      box('fabric:' + c, x - .17, topY - .36, z, .07, .30, .09);
      box('fabric:' + c, x + .17, topY - .36, z, .07, .30, .09);
    }
  }
  rack(-1.55, .72, -6.28, U + 1.66, .205, 0);
  rack(-1.30, .58, -5.25, U + 1.63, .205, 4);
  rack(-.10, .85, -4.55, U + 1.58, .19, 7);
  // low white display table with folded bright stock near the entrance
  box('plaster:#f3f1ec', -.38, U, -4.80, 1.02, .48, .61);
  box('metal:#b8b4aa', -.38, U + .48, -4.80, 1.06, .035, .65);
  for (let i = 0; i < 5; i++) foldedStack(-.76 + i * .19, U + .515, -4.80, .17, .46, i + 1);
  for (let i = 0; i < 3; i++) foldedStack(-.60 + i * .22, U + .515, -4.97, .19, .24, i + 5);

  // ------------------------------------------------------------------ cream marble column and right-hand shop
  box('#d8cbb5', 1.35, U, -4.06, .62, 3.02, .62);
  box('#2b2a2b', 1.35, U, -4.06, .66, .13, .66);
  box('#b8a98f', 1.35, U + 1.30, -3.748, .42, .025, .006);
  box('#c5b69d', 1.35, U + 1.82, -3.748, .34, .022, .006);
  box('#c8b9a1', 1.35, U + 2.35, -3.748, .38, .018, .006);
  box('plaster:#e9e5dc', 3.03, U, -7.04, 2.78, 3.0, .12);
  box('plaster:#e7e3db', 4.47, U, -5.52, .14, 3.0, 3.08);
  floor('wood:#a47a53', 3.03, -5.52, 2.78, 3.05, U + .014);
  for (let i = 0; i < 8; i++) box('wood:#7d5c3f', 1.72 + i * .36, U + .015, -5.52, .015, .005, 3.0);
  box('metal:#1f2327', 3.03, U, -3.98, 2.78, .07, .08);
  box('metal:#1f2327', 1.68, U, -3.96, .09, 3.0, .12);
  box('metal:#1f2327', 4.38, U, -3.96, .09, 3.0, .12);
  box('metal:#1f2327', 3.03, 5.64, -3.96, 2.78, .33, .12);
  box('glow:#fff4df', 3.03, 5.88, -5.35, 1.72, .025, .16);
  box('glow:#fff4df', 3.03, 5.88, -6.30, 1.55, .025, .16);
  rack(1.98, 4.12, -6.28, U + 1.66, .205, 9);
  rack(2.38, 4.02, -5.18, U + 1.60, .205, 2);
  for (const sy of [4.18, 4.85, 5.40]) {
    box(shelf, 2.55, sy - .045, -6.82, 1.75, .045, .27);
    for (let i = 0; i < 6; i++) foldedStack(1.82 + i * .29, sy, -6.82, .23, .24, i + 6);
  }
  // right-hand landing wall with a tall pale lightbox and the white counter at the frame edge
  box('plaster:#dedad2', 4.47, U, -1.20, .16, 3.0, 4.7);
  box('metal:#9fa4a8', 4.37, U + .25, -.35, .09, 2.35, 1.60);
  box('glow:#e7f1f2', 4.32, U + .33, -.35, .03, 2.19, 1.44);
  box('glow:#bfe0e6', 4.30, U + 1.10, -.70, .02, .62, .58);
  box('plaster:#e6e5e0', 2.78, U, .60, 1.30, .94, 1.02);
  box('#232528', 2.78, U, .60, 1.34, .09, 1.06);
  box('stone:#f1f0ec', 2.70, U + .94, .56, 1.56, .075, 1.28);
  box('glow:#6b9eff', 2.70, U + .915, .56, 1.46, .022, 1.19);
  box('#202123', 2.39, U + 1.016, .78, .17, .045, .12);
  for (let i = 0; i < 5; i++) {
    const x1 = 2.34 + i * .085, z1 = .84 - i * .09;
    rod('#2b2d30', [x1, U + 1.04, z1], [x1 + .075, U + 1.035, z1 - .07], .009, 5);
  }
  // small stainless posts and glazing beside the landing edge
  for (const [x,z] of [[1.83,.48],[1.83,1.28],[2.62,.48]]) {
    box(chrome, x, U, z, .055, 1.02, .055);
  }
  quad('glass:#9bb6bf', [1.83, U + .04, .48], [1.83, U + 1.0, .48], [1.83, U + 1.0, 1.28], [1.83, U + .04, 1.28]);
  rod(chrome, [1.83, U + 1.015, .44], [1.83, U + 1.015, 1.32], .032, 8);

  // ------------------------------------------------------------------ left corridor shop row and distant lit frontage
  for (let i = 0; i < 4; i++) {
    const z = -2.05 - i * 1.42;
    box('glow:#ffe4b7', -4.51, U + .30, z, .035, 2.42, 1.18);
    box('glass:#aac4cf', -4.41, U + .22, z, .018, 2.58, 1.24);
    box('metal:#2d2f31', -4.40, U + .18, z, .055, .11, 1.34);
    box('metal:#2d2f31', -4.39, U + 2.84, z, .065, .22, 1.36);
    box('metal:#2d2f31', -4.40, U, z - .70, .07, 3.04, .075);
    box('metal:#2d2f31', -4.40, U, z + .70, .07, 3.04, .075);
    box('#4b4137', -4.34, U + .15, z, .16, .78, .68);
    box('glass:#b7ccd3', -4.25, U + .93, z, .035, .15, .68);
    for (let j = 0; j < 3; j++) b.disc('glow:#fff1cd', -4.33 + j * .005, z - .42 + j * .42, U + 2.72, .04, .04, .035, 7);
  }
  box('metal:#252729', -4.40, U, -7.38, .12, 3.02, .12);
  box('metal:#252729', -4.40, U, -1.36, .12, 3.02, .12);
  box('glow:#ffdca6', -4.50, U + .5, -6.85, .03, 1.9, .95);
  quad('glass:#aac4cf', [-4.41, U + .35, -7.30], [-4.41, U + 2.75, -7.30], [-4.41, U + 2.75, -6.34], [-4.41, U + .35, -6.34]);
  // dimmer shopfronts on the corridor's right side beyond the main clothing store
  for (let i = 0; i < 2; i++) {
    const z = -4.95 - i * 1.45;
    box('glow:#e9d6b5', -1.99, U + .35, z, .03, 2.15, 1.16);
    box('metal:#282a2d', -1.97, U, z, .07, 3.0, 1.32);
    box('metal:#282a2d', -1.975, U, z, .085, .10, 1.34);
    box('glass:#9fb9c3', -1.94, U + .15, z, .018, 2.6, 1.18);
  }
  // distant end lightbox
  box('glow:#e6e9ee', -3.15, U + .65, -7.42, 1.35, 1.45, .025);
  box('metal:#3b3c3d', -3.15, U, -7.40, 1.55, .70, .05);

  // a few ceiling sensors
  for (const [x,z] of [[-1.9,-1.7],[1.1,-1.7],[3.2,-2.6],[-3.5,-3.0]]) b.disc('#222427', x, z, 5.94, .045, .045, .035, 7);
}
