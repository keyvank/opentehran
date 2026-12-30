// Bama Cafe Restaurant — Balad listing 28n6rwsySWXMKn, Enghelab St No. 737.
// Viewed all 5 gallery photos: review_photo-318683 (day courtyard),
// review_photo-318682 (blade sign and street), review_photo-318681 (interior
// teal shelves, terrazzo table), review_photo-318680 (street facade),
// poi_photo-3583198 (night courtyard canopy).
export const venue = {
  name: 'Bama Cafe Restaurant',
  fa: 'کافه رستوران باما',
  photos: ['https://balad.ir/p/28n6rwsySWXMKn/gallery'],
  observed: 'Balad listing کافه رستوران باما (id 28n6rwsySWXMKn) matches the roster entry by exact Persian name, category, Enghelab address (خیابان انقلاب بعد از چهارراه کالج پلاک ۷۳۷), phone 021-66480197 and pin 9 m away (35.701534, 51.411774). Street facade: rough dark navy-blue stucco fascia with a large raised copper geometric rosette at left, angular copper Persian باما lettering and COMMUNCAFE & RESTAURANT below it; weathered mint-green timber-framed glazing with high transom lights, a central double glass door with silver pull handle, chalk doodles on the glass, two dark-blue pilasters between three bays, low stone sill, pale concrete sidewalk. White projecting blade sign with black frame reading کافه رستوران باما / Café & Restaurant Bama on a black bracket beside a blue-grey louvered side wall. Interior: tall beige plaster ceiling and walls, built-in teal timber shelving along the left wall with lime-green backlit cubbies holding books, cameras, ceramics, figurines and plants; teal slatted blind header above the front window; cream electrical box and white CCTV camera; long charcoal speckled terrazzo communal table with black trestle legs, brass lamp under a glass cloche, white napkin caddies, patterned black-and-white geometric chairs, black rope armchair with beige lumbar cushion, large monstera by the window; geometric floor tiles in cream, teal, navy, mustard and pale blue. Courtyard: large grey stone pavers, fan palms in square white-pebble beds with low white curved path lights, white sail canopy on rust-orange poles with tied sheer white curtains, warm string lights, round pedestal tables with grey slatted chairs, left dark banquette with wooden rails, beige cushions and square dark tables, dense hedge against old brick walls, tall brick tower wall at right, red cabinet.',
  estimated: 'Interior rear wall, serving counter and the doorway/passage leading from the cafe to the courtyard are not visible in the photos and are inferred. Leftmost and rightmost facade bays are cropped by the facade photo, so their full width and outer edges are inferred from the repeated bay rhythm. Courtyard is compressed into the 8 m rear of the footprint; its full historical-brick surroundings, adjacent apartment blocks and exact canopy/cabana count are simplified. Day and night courtyard photos are combined into one state (white canopy and warm lights on). Dimensions are scaled from doors, tables and pavers. No people, vehicles, food or street traffic are modeled.',
  width: 8.4, depth: 14.4, entry: 0.3,
  eye: [0.45, 6.2, 0.1], aim: [0.3, -0.6],
  solids: [
    [-4.1, -7.2, .1, 7.2], [4.1, -7.2, .1, 7.2], [0, -14.26, 4.2, .14],
    [-3.125, -.08, .9, .1], [3.5, -.08, .6, .1],
    [-2.05, -.08, .2, .12], [2.65, -.08, .2, .12],
    [-1.14, -.08, .64, .1], [1.74, -.08, .64, .1],
    [-1.2, -6.35, 2.78, .1], [3.6, -6.35, .38, .1],
    [0, -2.15, 2.15, .6], [-3.75, -2.9, .28, 2.05], [-2.5, -5.86, 1.0, .4],
    [0.55, -8.5, .68, .68], [-0.8, -11.3, .68, .68], [-2.6, -10.45, .66, .66],
    [-3.62, -8.25, .36, 1.55], [-2.75, -7.5, .46, .46], [-2.75, -9.0, .46, .46],
    [3.15, -10.2, .48, .48], [0.4, -12.9, .48, .48], [-3.0, -12.7, .48, .48],
    [2.9, -12.6, .48, .48], [-3.35, -13.62, .36, .32],
    [-3.88, -10.35, .09, .09], [3.88, -10.35, .09, .09],
    [0.2, -10.35, .09, .09], [-3.88, -14.0, .09, .09],
    [3.88, -14.0, .09, .09], [0.2, -14.0, .09, .09],
  ],
};

export function draw(b, sign) {
  const { sin, cos, PI, abs } = Math;
  const box = (k, x, y, z, w, h, d) => b.box(k, x, y, z, w, h, d);
  const fbox = (k, x, y0, y1, z, w, d) => b.box(k, x, y0, z, w, y1 - y0, d);
  const q = (k, a, c, d, e) => b.quad(k, a, c, d, e);
  const fl = (k, x, z, w, d, y) => b.floor(k, x, z, w, d, y);
  const rod = (k, a, c, r, r2 = r, n = 6) => b.rod(k, a, c, r, r2, n);
  const disc = (k, x, z, y, rx, rz, h, n = 16) => b.disc(k, x, z, y, rx, rz, h, n);
  const lathe = (k, x, z, y, prof, n = 12, ratio = 1) => b.lathe(k, x, z, y, prof, n, ratio);
  const ball = (k, x, y, z, rx, ry = rx, rz = rx, n = 8) => b.ball(k, x, y, z, rx, ry, rz, n);
  const front = (k, x, y, z, w, h) => q(k,
    [x - w / 2, y, z], [x + w / 2, y, z], [x + w / 2, y + h, z], [x - w / 2, y + h, z]);

  const navy = 'plaster:#1b2b40', navy2 = 'plaster:#142235';
  const mint = 'wood:#77b3a1', mint2 = 'wood:#5e9687';
  const glass = 'glass:#89aaa4';
  const cream = 'plaster:#d6c4a2', ceilK = 'plaster:#c5b08b';
  const brick = 'brick:#96573e', brick2 = 'brick:#a86c50';
  const copper = 'metal:#c9875d', copperS = '#6d4733';
  const tealBox = 'wood:#2d8b86', tealDeep = 'wood:#15494b';
  const iron = 'metal:#20262b', steel = 'metal:#b6b8b4';

  // ------------------------------------------------------------------ shell
  box('concrete:#77746c', 0, -.14, -7.2, 8.4, .14, 14.4);
  // Interior side walls, rear wall with courtyard doorway and roof slab.
  for (const s of [-1, 1]) box(cream, s * 4.09, 0, -3.2, .22, 3.65, 6.4);
  box(cream, -1.2, 0, -6.35, 5.56, 3.65, .16);
  box(cream, 3.6, 0, -6.35, .76, 3.65, .16);
  fbox(cream, 2.4, 2.34, 3.65, -6.35, 1.72, .16);
  box('concrete:#7b7b76', 0, 3.65, -3.25, 8.4, .25, 6.4);
  // Mint-framed doorway from cafe to courtyard, kept clear.
  for (const x of [1.62, 3.18]) box(mint2, x, 0, -6.35, .08, 2.38, .22);
  box(mint2, 2.4, 2.34, -6.35, 1.64, .08, .22);

  // ------------------------------------------------------- street facade
  // Deep navy stucco fascia and parapet; front face at z = -0.02.
  box(navy, 0, 2.62, -.18, 8.4, 1.53, .32);
  box('plaster:#737e80', 0, 2.55, -.06, 8.4, .085, .12);
  box('metal:#2b3236', 0, 4.15, -.19, 8.4, .1, .38);
  box('metal:#3c454a', 0, 4.03, -.02, 8.4, .05, .04);
  // Subtle raised stucco panels / weathered horizontal band on fascia.
  box('plaster:#24374e', 0, 2.76, -.025, 8.36, .045, .03);
  // Outer piers and the two wide navy pilasters separating three bays.
  for (const s of [-1, 1]) box(navy, s * 4.1, 0, -.14, .2, 2.62, .28);
  for (const x of [-2.05, 2.65]) {
    box(navy, x, 0, -.16, .4, 2.62, .28);
    for (const d of [-.09, .09]) {
      fbox('plaster:#2b4260', x + d, .2, 2.45, -.015, .018, .03);
    }
    fbox('metal:#70797c', x, 0, .19, -.018, .3, .035);
    fbox('metal:#596266', x, .02, .045, -.019, .34, .036);
  }
  // Low stone sill across the three glazed bays.
  for (const [x0, x1] of [[-4.0, -2.25], [-1.85, 2.45], [2.85, 4.0]]) {
    box('stone:#a6a49b', (x0 + x1) / 2, 0, -.07, x1 - x0, .08, .14);
  }

  // Glazing bay helper: mint frames, transom rail and glass.
  function glassPane(x0, x1, y0, y1, z) {
    q(glass, [x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]);
  }
  function frameBay(x0, x1, mullions) {
    const zc = -.11, d = .12, yb = .08, yt = 2.62, tr = 2.08, tb = 2.16;
    fbox(mint, x0 + .045, yb, yt, zc, .09, d);
    fbox(mint, x1 - .045, yb, yt, zc, .09, d);
    fbox(mint, (x0 + x1) / 2, yb, yb + .10, zc, x1 - x0, d);
    fbox(mint, (x0 + x1) / 2, yt - .07, yt, zc, x1 - x0, d);
    fbox(mint, (x0 + x1) / 2, tr, tb, zc, x1 - x0, d);
    for (const m of mullions) fbox(mint, m, yb + .02, yt - .07, zc, .075, d);
    glassPane(x0 + .07, x1 - .07, yb + .1, tr, -.135);
    glassPane(x0 + .07, x1 - .07, tb, yt - .07, -.135);
  }
  frameBay(-4.0, -2.25, [-3.125]);
  frameBay(2.85, 4.0, [3.42]);
  // Central bay: left/right fixed panes and double glass door.
  {
    const zc = -.11, d = .12, yb = .08, yt = 2.62, tr = 2.08, tb = 2.16;
    for (const x of [-1.805, 2.405]) fbox(mint, x, yb, yt, zc, .09, d);
    for (const x of [-.5, 1.1]) fbox(mint, x, yb, yt, zc, .08, d);
    fbox(mint, .3, yb, yb + .10, zc, 4.3, d);
    fbox(mint, .3, yt - .07, yt, zc, 4.3, d);
    fbox(mint, .3, tr, tb, zc, 4.3, d);
    fbox(mint, .3, tb, yt - .07, zc, .045, d);
    glassPane(-1.76, -.54, yb + .1, tr, -.135);
    glassPane(1.14, 2.36, yb + .1, tr, -.135);
    glassPane(-1.76, -.54, tb, yt - .07, -.135);
    glassPane(1.14, 2.36, tb, yt - .07, -.135);
    glassPane(-.455, .25, tb, yt - .07, -.135);
    glassPane(.35, 1.055, tb, yt - .07, -.135);
    // Door leaves: mint stiles and rails with glass panes.
    for (const [lx0, lx1, meet] of [[-.46, .285, .25], [.315, 1.06, .35]]) {
      fbox(mint, lx0 + .035, .08, 2.08, zc, .07, .1);
      fbox(mint, lx1 - .035, .08, 2.08, zc, .07, .1);
      fbox(mint, (lx0 + lx1) / 2, .08, .19, zc, lx1 - lx0 - .1, .1);
      fbox(mint, (lx0 + lx1) / 2, 1.98, 2.08, zc, lx1 - lx0 - .1, .1);
      glassPane(lx0 + .075, lx1 - .075, .19, 1.98, -.135);
    }
    // Brushed steel vertical door pull and lock plate on the meeting stile.
    rod('metal:#c9ccca', [.205, .92, -.025], [.205, 1.43, -.025], .016, .016, 6);
    for (const y of [.98, 1.37]) rod('metal:#b9bcba', [.205, y, -.025], [.235, y, -.06], .011, .011, 5);
    fbox('metal:#b7bab8', .285, .93, 1.03, -.055, .045, .012);
    // Transom door verticals continue thin and dark behind the rail.
    for (const x of [-.5, 1.1]) fbox(mint2, x, tr, yt, -.06, .07, .05);
  }
  // Chalk line drawings on the inside glass panes (white, simplified).
  const chalk = 'metal:#e9e7db';
  {
    const z = -.127, ck = (a, c, r = .007) => rod(chalk, a, c, r, r, 4);
    // Left fixed pane: speech bubble, toast character and tiny bubble.
    const pts = [[-1.5, 1.58], [-1.35, 1.66], [-1.16, 1.64], [-1.06, 1.54], [-1.08, 1.43], [-1.22, 1.38], [-1.12, 1.28], [-1.36, 1.36], [-1.51, 1.44]];
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i], n = pts[(i + 1) % pts.length];
      ck([p[0], p[1], z], [n[0], n[1], z]);
    }
    for (const [a, c] of [[[-1.24, 1.03], [-1.0, 1.03]], [[-1.0, 1.03], [-1.0, 1.24]],
      [[-1.0, 1.24], [-1.24, 1.24]], [[-1.24, 1.24], [-1.24, 1.03]]])
      ck([a[0], a[1], z], [c[0], c[1], z]);
    ck([-1.16, 1.15, z], [-1.16, 1.19, z]); ck([-1.08, 1.15, z], [-1.08, 1.19, z]);
    ck([-1.17, 1.09, z], [-1.12, 1.12, z]); ck([-1.12, 1.12, z], [-1.07, 1.09, z]);
    ck([-1.42, 1.2, z], [-1.63, 1.2, z]);
    const bub = [[-1.6, 1.12], [-1.48, 1.15], [-1.44, 1.07], [-1.55, 1.02]];
    for (let i = 0; i < 4; i++) ck([bub[i][0], bub[i][1], z], [bub[(i + 1) % 4][0], bub[(i + 1) % 4][1], z]);
    // Right fixed pane: sun / flower doodle with radiating petals.
    for (let i = 0; i < 10; i++) {
      const a = i * PI / 5, r1 = .16, r2 = i % 2 ? .36 : .28;
      ck([1.73 + cos(a) * r1, 1.46 + sin(a) * r1, z], [1.73 + cos(a) * r2, 1.46 + sin(a) * r2, z]);
    }
    for (let i = 0; i < 8; i++) {
      const a = i * PI / 4, c = (i + 1) * PI / 4;
      ck([1.73 + cos(a) * .11, 1.46 + sin(a) * .11, z], [1.73 + cos(c) * .11, 1.46 + sin(c) * .11, z]);
    }
    // Small doodle on left bay glass.
    for (const [a, c] of [[[-3.15, 1.28], [-2.95, 1.28]], [[-2.95, 1.28], [-2.95, 1.5]],
      [[-2.95, 1.5], [-3.15, 1.5]], [[-3.15, 1.5], [-3.15, 1.28]]])
      ck([a[0], a[1], z], [c[0], c[1], z]);
    ck([-3.05, 1.51, z], [-3.1, 1.66, z]); ck([-3.1, 1.66, z], [-2.92, 1.69, z]);
  }

  // Raised copper geometric rosette at the left of the fascia.
  {
    const cx = -.86, cy = 3.33, R = .62, zc = -.03;
    const tips = [], valleys = [], inner = [];
    for (let k = 0; k < 10; k++) {
      const a = -PI / 2 + k * 2 * PI / 10;
      tips.push([cx + R * cos(a), cy + R * sin(a)]);
      inner.push([cx + R * .36 * cos(a), cy + R * .36 * sin(a)]);
    }
    for (let k = 0; k < 10; k++) {
      const a = -PI / 2 + (k + .5) * 2 * PI / 10;
      valleys.push([cx + R * .69 * cos(a), cy + R * .69 * sin(a)]);
    }
    const link = (A, C, r, z, k) => rod(k, [A[0], A[1], z], [C[0], C[1], z], r, r, 5);
    // Dark return / shadow behind the copper bars.
    for (let k = 0; k < 10; k++) {
      link(tips[k], valleys[k], .027, -.044, navy2);
      link(valleys[k], tips[(k + 1) % 10], .027, -.044, navy2);
      link(inner[k], inner[(k + 1) % 10], .026, -.044, navy2);
    }
    // Copper outer star, inner decagon, spokes and web.
    for (let k = 0; k < 10; k++) {
      link(tips[k], valleys[k], .021, zc, copper);
      link(valleys[k], tips[(k + 1) % 10], .021, zc, copper);
      link(inner[k], inner[(k + 1) % 10], .020, zc, copper);
      link(tips[k], inner[k], .018, zc, copper);
      link(valleys[k], inner[k], .017, zc, copper);
      link(valleys[k], inner[(k + 1) % 10], .017, zc, copper);
    }
    rod(copper, [cx, cy, -.02], [cx, cy, -.005], .055, .04, 8);
  }
  // Copper Persian lettering (with a dark return) and English subtitle.
  sign(.95, 3.46, -.012, 2.3, .8, 'باما', '', 'transparent', copperS, 0);
  sign(.95, 3.46, -.003, 2.3, .8, 'باما', '', 'transparent', copper, 0);
  sign(.98, 2.99, -.003, 2.45, .21, '', 'COMMUNCAFE & RESTAURANT', 'transparent', copper, 0);
  // Tiny blue-and-white street number plaque on the left pilaster.
  sign(-2.05, 1.88, -.004, .17, .13, '۷۳۷', '', '#e6ecef', '#2e568f', 0);

  // Projecting white blade sign on a black bracket above the sidewalk.
  {
    const sx = 3.68, sy = 2.88, sz = .7, yArm = 3.3;
    box(iron, sx, yArm - .02, .54, .045, .045, 1.08);
    box(iron, sx, yArm - .04, .04, .13, .12, .08);
    for (const z of [.46, .94]) fbox(iron, sx, yArm - .09, yArm, z, .025, .025);
    box('metal:#22282b', sx, 2.51, sz, .12, .74, .72);
    box('metal:#efeee8', sx, 2.54, sz, .13, .68, .66);
    sign(sx + .071, 2.88, sz, .64, .64, 'کافه رستوران', 'Café & Restaurant Bama', '#efeee8', '#20272a', PI / 2);
    sign(sx - .071, 2.88, sz, .64, .64, 'کافه رستوران', 'Café & Restaurant Bama', '#efeee8', '#20272a', -PI / 2);
    // Small floodlight on the parapet above the logo.
    box(iron, -1.3, 4.2, -.18, .18, .08, .12);
    box('metal:#d9d7cc', -1.22, 4.16, -.11, .14, .06, .08);
  }

  // -------------------------------------------------------- interior floor
  // Large geometric tile patches in cream, teal, navy, mustard and pale blue.
  {
    const cols = 9, rows = 9, tw = .88, td = .675;
    const palette = ['tile:#e7dcc3', 'tile:#d9caa8'];
    const pick = (i, j) => {
      if (j === 2 && i >= 2 && i <= 5) return 'tile:#207772';
      if (j === 3 && i >= 3 && i <= 5) return 'tile:#1b6a68';
      if (j === 4 && i >= 2 && i <= 4) return 'tile:#d4ae58';
      if (j === 5 && i >= 4 && i <= 7) return 'tile:#17293a';
      if (j === 0 && i >= 7) return 'tile:#a7c5d0';
      if (j === 6 && i <= 2) return 'tile:#b8d0d2';
      if (j === 1 && i === 0) return 'tile:#d4ae58';
      if (j === 7 && i >= 5) return 'tile:#cbab64';
      return palette[(i * 3 + j * 5) % 2];
    };
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      fl(pick(i, j), -3.54 + i * .885, -.5 - j * .675, tw, td, .006);
    }
  }
  // Ceiling and recessed downlights; interior liner above the glazing.
  box(ceilK, 0, 3.62, -3.25, 8.18, .06, 6.36);
  for (const [x, z] of [[-2.2, -2.1], [.5, -2.7], [2.4, -1.8], [-1.2, -5.1], [1.8, -5.2]]) {
    q('glow:#ffe5b4', [x - .09, 3.61, z + .09], [x + .09, 3.61, z + .09],
      [x + .09, 3.61, z - .09], [x - .09, 3.61, z - .09]);
    box(iron, x, 3.6, z, .23, .012, .23);
  }
  fbox(cream, 0, 2.62, 3.65, -.37, 8.16, .06);
  // Teal slatted blind header along the inside of the front glazing.
  box('wood:#2c7f7b', .3, 2.64, -.43, 4.22, .42, .09);
  for (let i = 0; i < 5; i++) fbox('wood:#1e615f', .3, 2.68 + i * .075, 2.7 + i * .075, -.475, 4.22, .025);

  // ----------------------------------------- left-wall teal shelving unit
  {
    const xBack = -3.94, xFront = -3.55, xMid = -3.76;
    const zs = [-.85, -2.2, -3.58, -4.95];
    const shelfTops = [.17, .79, 1.41, 2.07];
    const shelfBottoms = [.74, 1.36, 2.02, 2.69];
    const shelfY = [.12, .74, 1.36, 2.02, 2.69];
    // Carcass boards.
    fbox(tealBox, xMid, 0, .12, -2.9, .44, 4.1);
    fbox(tealBox, xMid, 2.74, 2.86, -2.9, .46, 4.12);
    for (const y of shelfY) fbox(tealBox, xMid, y, y + .05, -2.9, .42, 4.1);
    for (const z of zs) fbox(tealBox, xMid, .12, 2.74, z, .44, .06);
    // Back panels: lime green for even columns, deep teal in the middle/top.
    for (let c = 0; c < 3; c++) for (let r = 0; r < 4; r++) {
      const z0 = zs[c], z1 = zs[c + 1], y0 = shelfTops[r], y1 = shelfBottoms[r] - .02;
      const green = (c !== 1 && r < 3);
      const key = green ? 'wood:#8ec44e' : tealDeep;
      fbox(key, xBack, y0, y1, (z0 + z1) / 2, .022, (z1 - z0) - .13);
      // dark shadow strip down one corner of green cells
      if (green) fbox('wood:#58923c', xBack + .018, y0, y1, z1 - .12, .012, .05);
      // Warm LED strip tucked under the shelf above.
      if (green) {
        const yLed = y1 - .03;
        fbox('glow:#fff0bd', xFront + .01, yLed, yLed + .022, (z0 + z1) / 2, .03, (z1 - z0) - .22);
      }
    }
    // Cubby contents: books, cameras, ceramics, figurines and small plants.
    const bookCols = ['#b8493b', '#d9c69b', '#3c5e57', '#94603b', '#ebe5d0', '#334761', '#8d9b6d'];
    const books = (zc, y, n, w = .034, h = .25, fix = 0) => {
      for (let i = 0; i < n; i++) {
        const bh = h * (.82 + .2 * ((i * 7 + fix) % 3) / 2);
        fbox(bookCols[(i + fix) % bookCols.length], xMid + .01, y, y + bh, zc + (i - (n - 1) / 2) * (w + .006), .15, w);
      }
    };
    const stack = (zc, y, n) => {
      for (let i = 0; i < n; i++)
        fbox(bookCols[(i * 2 + 1) % bookCols.length], xMid + .015, y + i * .035, y + i * .035 + .032, zc, .17, .25 - i * .02);
    };
    const jar = (zc, y, r, h, key) => {
      lathe(key, xMid - .015, zc, y, [[r * .72, 0], [r, .03], [r * .95, h * .7], [r * .55, h * .92], [r * .68, h]], 8);
    };
    // Row 0 (bottom)
    books(-1.7, .17, 4, .04, .29, 0);
    jar(-1.15, .17, .07, .2, '#d8cbb0');
    books(-2.72, .17, 4, .038, .22, 3);
    stack(-2.1, .17, 3);
    jar(-3.9, .17, .075, .24, 'glass:#b9c9ba');
    books(-4.35, .17, 3, .04, .25, 5);
    // Row 1
    stack(-1.75, .79, 4);
    books(-1.25, .79, 2, .035, .2, 1);
    // camera in middle cell
    fbox('metal:#2c2e2f', xMid + .01, .93, 1.04, -2.92, .13, .18);
    rod('metal:#111314', [xMid - .04, .97, -2.92], [xMid - .04, .97, -2.8], .048, .038, 8);
    books(-3.9, .79, 4, .035, .2, 2);
    jar(-3.35, .79, .06, .18, '#b98554');
    // Row 2
    // little wooden figure
    fbox('wood:#87562f', xMid + .01, 1.47, 1.72, -1.7, .09, .1);
    ball('wood:#c9a070', xMid - .01, 1.79, -1.7, .085, .08, .075, 6);
    books(-2.7, 1.41, 3, .035, .3, 4);
    jar(-2.05, 1.41, .07, .18, '#d8cbb0');
    // brass deer-like figurine: body, legs, neck/head
    fbox('metal:#b38b45', xMid + .005, 1.62, 1.71, -3.85, .08, .2);
    for (const dz of [-.07, .07]) rod('metal:#957235', [xMid, 1.41, -3.85 + dz], [xMid, 1.63, -3.85 + dz], .012, .012, 4);
    fbox('metal:#c19a51', xMid + .01, 1.7, 1.86, -3.95, .05, .06);
    books(-3.3, 1.41, 2, .04, .24, 6);
    // Row 3 (tall top cubbies: open storage, ceramics and books)
    fbox('wood:#6d4a33', xMid + .01, 2.1, 2.38, -1.28, .17, .4);
    jar(-1.95, 2.07, .08, .25, '#a8b9a4');
    books(-2.6, 2.07, 4, .032, .27, 0);
    fbox('metal:#2e3132', xMid + .01, 2.17, 2.34, -3.28, .12, .18);
    rod('metal:#151719', [xMid - .02, 2.22, -3.28], [xMid - .02, 2.22, -3.15], .042, .034, 7);
    jar(-3.78, 2.07, .075, .23, '#d0c1a4');
    books(-4.25, 2.07, 4, .038, .31, 1);
  }

  // ------------------------------------------------ communal table/seating
  {
    // Terrazzo table top on black trestle legs.
    box('stone:#39434a', 0, .7, -2.15, 4.3, .075, 1.14);
    box('metal:#23282c', 0, .655, -2.15, 4.22, .045, 1.05);
    for (const x of [-1.45, 1.45]) {
      for (const s of [-1, 1]) {
        rod(iron, [x, 0, -2.15 + s * .42], [x, .66, -2.15 + s * .28], .03, .026, 5);
        rod(iron, [x, 0, -2.15 + s * .42], [x, .06, -2.15 + s * .58], .025, .022, 5);
      }
      rod(iron, [x, .62, -2.15 + .3], [x, .62, -2.15 - .3], .026, .026, 5);
      rod(iron, [x, .02, -2.15 + .48], [x, .02, -2.15 - .48], .026, .026, 5);
    }
    // Light terrazzo chips scattered on top.
    const chipCols = ['#a9b7b8', '#d8dcda', '#7f969c', '#e6e1d2'];
    for (let i = 0; i < 44; i++) {
      const u = sin(i * 12.7) * .5 + .45, v = cos(i * 8.3) * .5;
      const cx = -2.0 + (sin(i * 3.3) + 1) / 2 * 4.0, cz = -2.15 + (cos(i * 5.7)) * .5;
      const w = .028 + abs(sin(i)) * .045, d = .014 + abs(cos(i * 2.1)) * .02;
      q(chipCols[i % 4], [cx - w, .7765, cz - d], [cx + w, .7765, cz - d],
        [cx + w * .9, .7765, cz + d], [cx - w * .9, .7765, cz + d]);
      void u; void v;
    }
    // Patterned black/white geometric dining chairs.
    const patChair = (x, z, rot = 0) => {
      const c = cos(rot), s = sin(rot);
      const P = (u, w, h) => [x + u * c - w * s, h, z + u * s + w * c];
      for (const [u, w] of [[-.19, -.18], [.19, -.18], [-.19, .18], [.19, .18]])
        rod(iron, P(u, w, 0), P(u * .9, w * .9, .44), .016, .014, 4);
      box(iron, x, .43, z, .44, .045, .44);
      // seat top checker pattern
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
        const u0 = -.19 + i * .095, w0 = -.19 + j * .095;
        const k = (i + j) % 2 ? '#252b2e' : '#ece6d5';
        q(k, P(u0, w0, .477), P(u0 + .092, w0, .477), P(u0 + .092, w0 + .092, .477), P(u0, w0 + .092, .477));
      }
      for (const u of [-.17, .17]) rod(iron, P(u, .19, .44), P(u * .98, .27, .88), .016, .014, 4);
      const bp = P(0, .27, .85);
      box(iron, bp[0], .64, bp[2], .39, .22, .028);
      q('#d7d2c3', P(-.16, .253, .7), P(.16, .253, .7), P(.16, .29, .82), P(-.16, .29, .82));
    };
    patChair(-1.45, -1.16, 0);
    patChair(1.62, -1.16, 0);
    patChair(-1.5, -3.08, PI);
    patChair(-.1, -3.08, PI);
    patChair(1.35, -3.08, PI);
    // Black rope armchair with beige lumbar cushion at the right end.
    {
      const x = 2.75, z = -1.5, rot = -PI / 2, c = cos(rot), s = sin(rot);
      const P = (u, w, h) => [x + u * c - w * s, h, z + u * s + w * c];
      for (const [u, w] of [[-.25, -.24], [.25, -.24], [-.25, .24], [.25, .24]])
        rod(iron, P(u, w, 0), P(u * .88, w * .88, .46), .022, .018, 5);
      q('fabric:#20262a', P(-.25, -.24, .44), P(.25, -.24, .44), P(.25, .24, .44), P(-.25, .24, .44));
      for (const s2 of [-1, 1]) {
        rod(iron, P(s2 * .27, -.2, .44), P(s2 * .27, .1, .62), .02, .018, 5);
        rod(iron, P(s2 * .27, .1, .62), P(s2 * .27, .24, .62), .02, .018, 5);
        rod(iron, P(s2 * .25, -.24, .44), P(s2 * .22, -.28, .9), .02, .018, 5);
      }
      for (let i = 0; i < 5; i++) rod(iron, P(-.24, .22 + i * .02, .56 + i * .063), P(.24, .22 + i * .02, .56 + i * .063), .014, .014, 4);
      // beige cushion
      q('fabric:#cfc0a3', P(-.24, -.22, .5), P(.24, -.22, .5), P(.24, .02, .58), P(-.24, .02, .58));
      q('fabric:#c2b294', P(-.24, .04, .58), P(.24, .04, .58), P(.24, .25, .62), P(-.24, .25, .62));
      q('fabric:#d8caae', P(-.23, .11, .64), P(.23, .11, .64), P(.23, .21, .9), P(-.23, .21, .9));
    }
    // Tabletop still life: brass lamp under glass cloche, caddies and flowers.
    const lx = .55, lz = -2.12;
    disc('metal:#b9934a', lx, lz, .777, .15, .15, .022, 12);
    rod('metal:#c9a257', [lx, .8, lz], [lx, 1.02, lz], .018, .015, 6);
    lathe('glow:#ffdc8d', lx, lz, 1.0, [[.055, 0], [.06, .085], [.045, .11]], 10);
    rod('metal:#b9934a', [lx, 1.1, lz], [lx, 1.15, lz], .012, .008, 5);
    lathe(glass, lx, lz, .79, [[.115, 0], [.115, .27], [.095, .34], [.045, .375], [.025, .385]], 12);
    ball('metal:#b9934a', lx, 1.18, lz, .035, .03, .035, 6);
    const caddy = (x, z, rot) => {
      box('metal:#e6dfcf', x, .777, z, .32, .018, .16);
      const dx = cos(rot) * .11, dz = sin(rot) * .11;
      box('metal:#d9d2c2', x - dx, .795, z - dz, .12, .1, .09);
      for (let i = 0; i < 3; i++) front('#f8f4e9', x - dx, .8 + i * .028, z - dz + .047, .09, .02);
      // tiny dark vase with white/yellow blossoms
      lathe('metal:#252a2d', x + dx, z + dz, .795, [[.04, 0], [.055, .05], [.035, .1], [.045, .12]], 8);
      for (let i = 0; i < 4; i++) {
        const a = i * 1.6;
        rod('#758148', [x + dx, .9, z + dz], [x + dx + cos(a) * .06, 1.02 + (i % 2) * .04, z + dz + sin(a) * .05], .006, .004, 4);
        ball(i % 2 ? '#f2e8c6' : '#d9b645', x + dx + cos(a) * .065, 1.04 + (i % 2) * .04, z + dz + sin(a) * .055, .02, .02, .02, 6);
      }
    };
    caddy(-.62, -2.04, .3);
    caddy(1.32, -2.25, 2.6);
    // mustard little jar near the lamp
    lathe('glow:#e8b94d', 1.05, -2.22, .79, [[.045, 0], [.055, .08], [.035, .12], [.04, .15]], 8);
    // large monstera in a dark pot beside the front window
    const px = 3.05, pz = -1.16;
    lathe('metal:#252a2d', px, pz, .01, [[.17, 0], [.2, .28], [.18, .34]], 10);
    const leafQt = (a, len, h, col) => {
      const c = cos(a), s = sin(a), bx = px, bz = pz;
      const mid = [bx + c * len * .45, h + .08, bz + s * len * .45];
      const tip = [bx + c * len * .9, h, bz + s * len * .9];
      const perp = [-s * .16, 0, c * .16];
      const zc = z => Math.min(-.04, z);
      q(col, [bx + c * .05, h - .08, zc(bz + s * .05)], [mid[0] + perp[0], mid[1], zc(mid[2] + perp[2])],
        [tip[0], tip[1], zc(tip[2])], [mid[0] - perp[0], mid[1], zc(mid[2] - perp[2])]);
      q(col, [mid[0], mid[1] + .015, zc(mid[2])], [mid[0] + c * len * .27 - s * .1, h + .16, zc(mid[2] + s * len * .27 + c * .1)],
        [tip[0] + c * .02, h + .12, zc(tip[2] + s * .02)], [mid[0] + c * len * .27 + s * .1, h + .13, zc(mid[2] + s * len * .27 - c * .1)]);
    };
    for (let i = 0; i < 8; i++) {
      const a = -2.4 + i * .64, h = .55 + (i % 3) * .22, len = .62 + (i % 2) * .2;
      rod('#4d6e42', [px, .32, pz], [px + cos(a) * .18, h, pz + sin(a) * .18], .012, .009, 4);
      leafQt(a, len, h + .1, i % 3 === 0 ? '#3c6b3e' : i % 3 === 1 ? '#56844a' : '#2f5e39');
    }
    // Cream electrical box and white CCTV camera on the left wall near front.
    box('metal:#ded8c7', -3.94, 2.02, -.42, .15, .4, .28);
    box('metal:#b9b3a3', -3.925, 2.09, -.36, .02, .2, .1);
    rod('metal:#dcd8cc', [-3.86, 2.59, -.42], [-3.78, 2.57, -.3], .045, .055, 8);
    ball('metal:#eeeeea', -3.79, 2.57, -.25, .055, .055, .055, 8);
    // Understated inferred rear-left service counter and machine.
    box('wood:#235e5d', -2.5, 0, -5.86, 1.9, .92, .7);
    box('stone:#414d50', -2.5, .92, -5.86, 2.0, .055, .78);
    box('metal:#262b2d', -2.12, .98, -5.9, .52, .34, .34);
    box('metal:#b4b6b2', -2.12, 1.32, -5.9, .46, .045, .3);
  }

  // ------------------------------------------------------ courtyard furniture
  // Courtyard grey stone pavers over the same floor datum.
  {
    const cols = 8, rows = 8, tw = 1.0, td = .975;
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const k = ['stone:#8d8b84', 'stone:#96938b', 'stone:#85827b', 'stone:#918e86'][(i * 5 + j * 3 + i * j) % 4];
      fl(k, -3.5 + i * 1.0, -6.88 - j * .975, tw - .015, td - .015, .012);
    }
  }
  // Brick boundary walls: tall old tower wall at right, rear, lower left.
  box(brick, 4.06, 0, -10.35, .28, 4.7, 7.9);
  box(brick2, 4.04, 0, -11.5, .32, 5.9, 3.0);
  fbox('brick:#7e4935', 3.86, 3.05, 3.22, -11.5, .08, 3.04);
  fbox('brick:#7e4935', 3.86, 4.55, 4.72, -11.5, .08, 3.04);
  // small blue illuminated wall fixture seen on the night brick tower
  fbox('metal:#23313a', 3.85, 2.81, 3.02, -11.9, .04, .4);
  fbox('glow:#83b8df', 3.81, 2.85, 2.98, -11.9, .04, .34);
  box(brick, 0, 0, -14.26, 8.4, 4.2, .28);
  // blind arched-looking recesses on the rear brick wall under the canopy
  for (const x of [-1.6, .9]) {
    fbox('stone:#5c4739', x, 0, 2.0, -14.10, .7, .08);
    fbox('stone:#5c4739', x, 2.0, 2.3, -14.10, .48, .08);
  }
  box('brick:#9b6a4f', -4.06, 0, -10.35, .26, 2.5, 7.9);
  // Dense hedge along the left wall behind the banquette.
  for (let i = 0; i < 13; i++) {
    const z = -6.6 - i * .32, x = -3.82 + (i % 3) * .05, y = 1.28 + (i % 3) * .19;
    ball(i % 3 ? '#3f5a32' : '#4e6d3b', x, y, z, .29, .5, .31, 6);
  }
  for (let i = 0; i < 28; i++) {
    const z = -6.55 - (i * .117) % 3.4, y = 1.15 + abs(sin(i * 3.1)) * 1.15, x = -3.86 + abs(cos(i * 1.9)) * .18;
    const w = .065 + (i % 3) * .022;
    q(i % 2 ? '#587a41' : '#3e5f33',
      [x, y - w, z], [x + .16, y, z + .07], [x, y + w, z + .14], [x - .02, y, z + .07]);
  }
  // Ivy on the tall right brick wall near the back.
  for (let i = 0; i < 26; i++) {
    const z = -11.0 - (i * .231) % 2.6, y = .4 + (i * .47) % 3.3, x = 3.91;
    const w = .07 + (i % 3) * .025;
    q(i % 3 ? '#4d6c3d' : '#66834a',
      [x, y - w, z], [x - .08, y, z + w], [x, y + w, z + .14], [x, y, z + w * .4]);
  }

  // Fan palms in square white-pebble beds.
  function fanPalm(x, z, h, sc) {
    const bed = .66;
    for (const s of [-1, 1]) {
      box('concrete:#77756e', x + s * bed, .012, z, .07, .055, bed * 2 + .07);
      box('concrete:#77756e', x, .012, z + s * bed, bed * 2, .055, .07);
    }
    fl('stone:#e8e6dd', x, z, bed * 2 - .07, bed * 2 - .07, .035);
    for (let i = 0; i < 9; i++) {
      const px = x + sin(i * 2.3) * .48, pz = z + cos(i * 1.7) * .48;
      q(i % 2 ? '#f3f1ea' : '#d8d6cc',
        [px - .05, .043, pz - .03], [px + .04, .043, pz - .04],
        [px + .055, .043, pz + .035], [px - .035, .043, pz + .04]);
    }
    lathe('wood:#6c4a32', x, z, .04, [[.17, 0], [.135, .24], [.155, .34], [.125, .62],
      [.145, .72], [.115, .96], [.135, 1.03], [.1, h]], 9);
    lathe('wood:#4a3223', x, z, h - .03, [[.13, 0], [.16, .08], [.08, .14]], 8);
    const elev = [.55, .12, -.22, .32, .02, .66, .18, -.08, .42];
    for (let k = 0; k < 9; k++) {
      const a = k * 2 * PI / 9 + .3, d = [cos(a), 0, sin(a)], s = [-sin(a), 0, cos(a)];
      const e = elev[k], L = .62 * sc;
      const fc = [x + d[0] * L * cos(e), h - .02 + L * sin(e), z + d[2] * L * cos(e)];
      rod('#6d7f3d', [x, h - .05, z], fc, .016 * sc, .01 * sc, 4);
      for (let j = -3; j <= 3; j++) {
        const ang = j / 3 * 1.05, len = .55 * sc * (1 - .16 * abs(j) / 3);
        const dir = [d[0] * cos(ang) + s[0] * sin(ang), 0.13, d[2] * cos(ang) + s[2] * sin(ang)];
        const L2 = Math.hypot(dir[0], dir[1], dir[2]);
        const ux = dir[0] / L2, uy = dir[1] / L2, uz = dir[2] / L2;
        const px = -s[0], pz = -s[2], w = .05 * sc;
        const A = [fc[0] + ux * .04 + px * w * .35, fc[1] + uy * .04, fc[2] + uz * .04 + pz * w * .35];
        const B = [fc[0] + ux * len * .42 + px * w, fc[1] + uy * len * .42, fc[2] + uz * len * .42 + pz * w];
        const C = [fc[0] + ux * len, fc[1] + uy * len, fc[2] + uz * len];
        const D = [fc[0] + ux * len * .42 - px * w, fc[1] + uy * len * .42, fc[2] + uz * len * .42 - pz * w];
        q((j + k) % 3 === 0 ? '#4d7d3c' : (j + k) % 3 === 1 ? '#6b994b' : '#3d6932', A, B, C, D);
      }
    }
  }
  fanPalm(.55, -8.5, 1.85, 1.05);
  fanPalm(-.8, -11.3, 1.55, .92);
  fanPalm(-2.6, -10.45, 1.25, .8);

  // Low curved white path lights between the beds.
  function pathLight(x, z, dir = 0) {
    const c = cos(dir), s = sin(dir);
    rod(steel, [x, .02, z], [x, .45, z], .022, .02, 5);
    rod(steel, [x, .45, z], [x + c * .09, .57, z + s * .09], .02, .018, 5);
    rod(steel, [x + c * .09, .57, z + s * .09], [x + c * .2, .54, z + s * .2], .018, .016, 5);
    ball('glow:#ffe4ad', x + c * .2, .54, z + s * .2, .035, .035, .035, 6);
  }
  pathLight(-.45, -7.5, .2);
  pathLight(1.55, -9.25, 2.7);
  pathLight(-1.65, -9.5, .6);
  pathLight(.2, -12.1, 3.3);
  pathLight(2.0, -13.4, .9);

  // Left banquette, cushions and square dark tables.
  box('wood:#26323b', -3.62, .0, -8.25, .68, .42, 3.0);
  box('fabric:#303b45', -3.59, .42, -8.25, .64, .1, 2.94);
  fbox('fabric:#24303a', -3.92, .52, 1.12, -8.25, .1, 3.0);
  fbox('wood:#a7855b', -3.28, .58, .65, -8.25, .07, 3.06);
  for (const z of [-6.78, -9.73]) fbox('wood:#a7855b', -3.6, .42, .72, z, .7, .07);
  for (const z of [-7.18, -8.25, -9.32]) {
    box('fabric:#cdbfa4', -3.6, .52, z, .32, .38, .4);
    box('fabric:#d8cbae', -3.82, .68, z, .2, .3, .36);
  }
  const squareTable = (x, z) => {
    box('metal:#252a2c', x, .72, z, .94, .05, .8);
    box('stone:#4e5a61', x, .77, z, .9, .03, .76);
    for (const s of [-1, 1]) rod(iron, [x + s * .33, 0, z], [x + s * .3, .72, z], .03, .026, 5);
    for (const s of [-1, 1]) rod(iron, [x, .06, z + s * .3], [x, .7, z + s * .27], .024, .02, 5);
    // white napkin caddy on top
    box('#e8e1d1', x - .12, .8, z, .2, .04, .15);
    box('#f2ecdd', x - .12, .84, z, .1, .09, .08);
    box('glow:#e1b64e', x + .16, .8, z + .1, .07, .1, .07);
  };
  squareTable(-2.75, -7.5);
  squareTable(-2.75, -9.0);

  // Slatted metal cafe chair (used in courtyard and for banquette tables).
  function slatChair(x, z, rot, cushion = 1, frameK = 'metal:#9da09c') {
    const c = cos(rot), s = sin(rot);
    const P = (u, w, h) => [x + u * c - w * s, h, z + u * s + w * c];
    for (const [u, w] of [[-.2, -.19], [.2, -.19], [-.2, .19], [.2, .19]])
      rod(frameK, P(u, w, .01), P(u * .9, w * .9, .44), .012, .011, 4);
    for (const s2 of [-1, 1]) {
      rod(frameK, P(s2 * .21, -.19, .43), P(s2 * .21, -.24, .88), .012, .011, 4);
      rod(frameK, P(s2 * .21, -.19, .43), P(s2 * .21, .19, .44), .012, .011, 4);
    }
    for (let i = 0; i < 4; i++) {
      const w0 = -.17 + i * .092;
      q(i % 2 ? 'metal:#899391' : 'metal:#a8aeaa',
        P(-.2, w0, .445), P(.2, w0, .445), P(.2, w0 + .075, .445), P(-.2, w0 + .075, .445));
    }
    for (let i = 0; i < 5; i++) {
      const y0 = .53 + i * .074, w = -.23 - i * .012;
      q(i % 2 ? 'metal:#7e8988' : 'metal:#a3a8a4',
        P(-.205, w, y0), P(.205, w, y0), P(.205, w, y0 + .038), P(-.205, w, y0 + .038));
    }
    if (cushion) {
      q('fabric:#d8d0ba', P(-.18, -.16, .46), P(.18, -.16, .46),
        P(.18, .15, .5), P(-.18, .15, .5));
      q('fabric:#cfc4a8', P(-.17, -.205, .58), P(.17, -.205, .58),
        P(.17, -.17, .83), P(-.17, -.17, .83));
    }
  }
  // chairs at the two square banquette tables
  slatChair(-1.95, -7.5, -PI / 2, 1, 'metal:#30373c');
  slatChair(-1.95, -9.0, -PI / 2, 1, 'metal:#30373c');

  // Round pedestal tables with slatted chairs under the canopy.
  function roundTable(x, z, chairs) {
    disc(iron, x, z, .015, .29, .29, .045, 12);
    rod(iron, [x, .06, z], [x, .72, z], .05, .04, 6);
    disc('metal:#4c5458', x, z, .72, .47, .47, .045, 14);
    disc('metal:#394145', x, z, .765, .43, .43, .012, 14);
    // small caddy / candle
    disc('metal:#d8d1bf', x + .12, z - .05, .777, .08, .08, .025, 8);
    box('metal:#f0e9d8', x + .12, .802, z - .05, .1, .035, .1);
    for (const a of chairs) slatChair(x + cos(a) * .74, z + sin(a) * .74, a + PI / 2, 1, 'metal:#a8aaa5');
  }
  roundTable(3.15, -10.2, [PI * .85, PI * 1.55, PI * 2.25]);
  roundTable(.4, -12.9, [PI * .1, PI * .85, PI * 1.55, PI * 2.3]);
  roundTable(-3.0, -12.7, [0, PI * .72, PI * 1.45]);
  roundTable(2.9, -12.6, [PI * .25, PI, PI * 1.55]);

  // Red cabinet against the rear wall.
  box('metal:#c32c28', -3.35, .04, -13.62, .64, 1.44, .58);
  fbox('metal:#e4e0d5', -3.35, 1.48, 1.53, -13.62, .66, .6);
  fbox('metal:#8e1f1d', -3.35, .38, .42, -13.31, .6, .02);
  rod('metal:#d5d4cd', [-3.12, .7, -13.31], [-3.12, 1.12, -13.31], .018, .018, 5);

  // White sail canopy on rust-orange posts, sheer curtains and string lights.
  {
    const zFront = -10.35, zBack = -14.15;
    // fabric roof, four slightly varied panels across the courtyard
    for (let i = 0; i < 4; i++) {
      const x0 = -3.9 + i * 1.95, x1 = x0 + 1.95;
      q(i % 2 ? 'fabric:#e8e4d9' : 'fabric:#dfdbcf',
        [x0, 2.78, zFront], [x1, 2.78, zFront], [x1, 2.78, zBack], [x0, 2.78, zBack]);
    }
    // dark perimeter beams
    box('metal:#31373a', 0, 2.74, zFront, 8.0, .07, .08);
    box('metal:#31373a', -3.92, 2.74, -12.25, .07, .07, 3.8);
    box('metal:#31373a', 3.92, 2.74, -12.25, .07, .07, 3.8);
    for (const x of [-2, 0, 2]) box('metal:#3d4244', x, 2.75, -12.25, .05, .05, 3.75);
    // rust-orange posts with base plates
    for (const [x, z] of [[-3.88, zFront], [3.88, zFront], [.2, zFront], [-3.88, zBack], [3.88, zBack], [.2, zBack]]) {
      disc('metal:#7c8080', x, z, .012, .11, .11, .025, 8);
      rod('metal:#b76d3e', [x, .03, z], [x, 2.76, z], .045, .04, 6);
    }
    // Tied-back sheer white curtains, drawn as faceted pleated cloth.
    const curtain = (x, z, yaw, w = .86) => {
      const c = cos(yaw), s = sin(yaw);
      const P = (u, v, h) => [x + u * c, h, z - u * s + v];
      for (const side of [-1, 1]) {
        const top = side * w / 2, mid = side * .065, bot = side * w * .38;
        const col = side < 0 ? 'fabric:#dcd9d1' : 'fabric:#efede6';
        q(col, P(top, 0, 2.76), P(0, 0, 2.76), P(0, .03, 1.45), P(mid, .02, 1.45));
        q(side < 0 ? 'fabric:#cbc8bf' : 'fabric:#e3e0d7',
          P(0, .03, 1.45), P(mid, .02, 1.45), P(bot, .06, .09), P(0, .04, .09));
      }
      q('fabric:#f2f0e9', P(-.1, .06, 1.4), P(.1, .06, 1.4), P(.1, .07, 1.52), P(-.1, .07, 1.52));
    };
    curtain(-3.25, -14.03, 0); curtain(-1.75, -14.03, 0);
    curtain(.05, -14.03, 0); curtain(1.55, -14.03, 0); curtain(3.05, -14.03, 0);
    curtain(-3.88, -11.25, PI / 2); curtain(-3.88, -12.75, PI / 2);
    curtain(3.86, -11.3, -PI / 2); curtain(3.86, -12.85, -PI / 2);
    // Warm string bulbs along the front beam and left edge.
    for (let i = 0; i < 17; i++) {
      const x = -3.75 + i * .468;
      ball('glow:#ffe1a3', x, 2.66 - .03 * abs(sin(i * 1.7)), zFront + .06, .032, .042, .032, 6);
    }
    for (let i = 0; i < 7; i++) {
      ball('glow:#ffe1a3', -3.88, 2.66, -10.6 - i * .5, .032, .042, .032, 6);
    }
    for (let i = 0; i < 8; i++) {
      ball('glow:#ffe1a3', -3.6 + i * .5, 2.67, -12.0, .03, .04, .03, 6);
    }
  }

  // A few pots and shrubs against the rear/right walls.
  const shrub = (x, z, r, h) => {
    lathe('metal:#6d7070', x, z, .02, [[r * .5, 0], [r * .62, h * .35], [r * .55, h * .38]], 8);
    for (let i = 0; i < 5; i++) {
      const a = i * 1.25;
      ball(i % 2 ? '#3f6138' : '#557a45', x + cos(a) * r * .25, h * .55 + (i % 2) * .2,
        z + sin(a) * r * .25, r * .65, h * .55, r * .65, 6);
    }
  };
  shrub(3.35, -13.2, .42, 1.0);
  shrub(1.05, -13.55, .34, .8);
  shrub(-2.15, -13.55, .32, .72);
  // small potted fan palm near the rear-right corner
  lathe('wood:#6d4a32', 3.45, -12.85, .04, [[.09, 0], [.07, .4], [.085, .52]], 7);
  for (let i = 0; i < 7; i++) {
    const a = i * 2 * PI / 7 + .2, len = .34 + (i % 2) * .12;
    rod('#6b8f3d', [3.45, .56, -12.85], [3.45 + cos(a) * .2, .82, -12.85 + sin(a) * .2], .01, .007, 4);
    q(i % 2 ? '#5d8c3f' : '#7ba84e',
      [3.45 + cos(a) * .2, .82, -12.85 + sin(a) * .2],
      [3.45 + cos(a - .35) * len, 1.04, -12.85 + sin(a - .35) * len],
      [3.45 + cos(a) * len * 1.15, 1.12, -12.85 + sin(a) * len * 1.15],
      [3.45 + cos(a + .35) * len, 1.04, -12.85 + sin(a + .35) * len]);
  }
}
