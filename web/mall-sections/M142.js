// Source: Karnaval, Tandis Shopping Center, Tehran
// https://www.karnaval.ir/things-to-do/tandis-shopping-center-tehran
// Viewed image: https://media.karnaval.ir/uploads/2019/03/atNTBqUQzgYLLaYn-1551870473396.jpg
export const section = {
  title: 'Tandis Center · raised facade sign and glazed upper floor',
  fa: 'مرکز خرید تندیس · تابلوی نمای اصلی و طبقهٔ شیشه‌ای',
  photos: ['https://media.karnaval.ir/uploads/2019/03/atNTBqUQzgYLLaYn-1551870473396.jpg'],
  observed: 'Across the street the long white composite-panel fascia carries large raised white sans-serif letters Tandis on the left, a red sculptural ribbon emblem, and enter on the right, reading Tandis Center. A second line of raised white Persian lettering sits on the same fascia to the right, partly behind yellow and blue flags. Above it, a recessed glazed floor shows round pendant globes, tables and seated patrons. Below are grey stone piers, dark shop glazing, a blue-and-white striped shop fascia, a pale purple poster, a framed glass entrance, red script on the main window, purple poster panels, white globe lamp posts, thin steel flagpoles, planter shrubs, orange traffic cones and a faded zebra crossing.',
  estimated: 'The red emblem occupies the place where the C of Center falls and overlaps the end of Tandis; its profile is traced from the photograph and extruded as a relief. The white dimensional letters are rebuilt as lettering layers with offset drop shadows rather than individual deep returns. The blurred Persian right-hand text is read as تندیس سنتر. Ground-floor shop copy, window displays, interior patrons, flag folds, planting, and road wear are compressed or approximate; the facade is straightened and extended at both ends.',
  camera: [1.55, 1.85, 11.9],
  target: [0.15, 4.55, 0.15]
};

export function draw(b, sign) {
  const box = (...a) => b.box(...a), rod = (...a) => b.rod(...a), quad = (...a) => b.quad(...a);
  const {sin, cos, PI} = Math;
  const panel = 'plaster:#e9e8e2', seam = 'metal:#aaa8a1', steel = 'metal:#b9bcbd';
  const stone = 'stone:#8d8982', dark = 'concrete:#202528', glass = 'glass:#405b64';
  const red = 'plaster:#cf1f3b', redSide = 'plaster:#ae1830';
  const curve = (key, pts, r) => {
    for (let i = 0; i < pts.length - 1; i++)
      rod(key, [pts[i][0], pts[i][1], pts[i][2]], [pts[i + 1][0], pts[i + 1][1], pts[i + 1][2]], r, r, 6);
  };

  // Pavement, kerb, asphalt and worn crossing bars.
  box('stone:#8e897f', 0, -.12, 1.9, 26, .12, 4.4);
  for (let i = -12; i < 12; i++) for (let j = 0; j < 5; j++)
    b.floor((i + j) % 3 ? 'stone:#b7b0a5' : 'stone:#aaa398', i * .72 + .36, .34 + j * .72, .708, .708, .002);
  box('stone:#c2bcb1', 0, -.10, 4.15, 26, .15, .22);
  box('concrete:#53555a', 0, -.17, 9.4, 32, .07, 10.4);
  for (let k = 0; k < 5; k++)
    b.floor(k % 2 ? 'plaster:#ccc8be' : 'plaster:#d8d5cc', 0, 4.55 + k * .86, 9.2, .38, -.096);
  for (const x of [-7.5, -4.6, -1.7, 1.2, 4.1, 7.0])
    b.floor('plaster:#c9a541', x, 10.5, 1.5, .10, -.097);

  // Building shell and back walls.
  box(dark, 0, 0, -2.72, 20.4, 9.4, .35);
  box('plaster:#d6d4cd', -10.15, 0, -1.3, .30, 9.4, 2.85);
  box('plaster:#d6d4cd', 10.15, 0, -1.3, .30, 9.4, 2.85);
  box('plaster:#d8d6cf', 0, 9.27, -1.22, 20.6, .22, 3.08);

  // Ground-floor stone piers.
  for (const [x, w] of [[-9.85, .62], [-4.35, .50], [-1.75, .46], [4.85, .50], [9.85, .62]]) {
    box(stone, x, 0, -.02, w, 3.62, .38);
    for (let k = 1; k < 4; k++) box('stone:#77736d', x, k * .86, .172, w - .06, .015, .008);
    box('stone:#66625c', x, 0, .17, w + .02, .24, .045);
  }

  // Left shop: dark glazing, blue-white striped fascia and purple poster.
  box(dark, -7.0, 0, -.78, 4.95, 3.42, 1.4);
  quad(glass, [-9.55, .12, .055], [-4.62, .12, .055], [-4.62, 2.92, .055], [-9.55, 2.92, .055]);
  for (const x of [-9.55, -7.3, -6.65, -4.62]) box(steel, x, .10, .06, .045, 2.86, .09);
  box(steel, -7.0, 2.90, .06, 4.98, .055, .10);
  box('metal:#898c8c', -6.98, .95, .12, .035, .62, .035);
  box('metal:#898c8c', -5.38, 1.15, .12, .028, .48, .028);
  // Reddish clothing hints and shelf lights inside the left window.
  for (let i = 0; i < 8; i++) {
    const x = -9.15 + i * .52;
    box(['#5c3430', '#8d3b3d', '#3f4954', '#b1825e'][i % 4], x, 1.02 + (i % 3) * .08, -.58, .34, .66 + (i % 2) * .18, .10);
  }
  for (let i = 0; i < 3; i++) b.ball('glow:#f5dfbc', -8.7 + i * 1.55, 2.72, -.30, .055, .05, .055, 8);
  // White fascia with blue striped end blocks and blue wave calligraphy.
  box('plaster:#e9ebea', -7.08, 2.96, .04, 4.86, .56, .14);
  for (const [x0, x1] of [[-9.32, -9.0], [-5.16, -4.84]]) {
    box('#2e5b8d', (x0 + x1) / 2, 2.98, .145, x1 - x0, .52, .035);
    for (let k = 0; k < 4; k++)
      box('#dce4e9', (x0 + x1) / 2, 3.035 + k * .125, .166, x1 - x0, .018, .012);
  }
  for (let k = 0; k < 4; k++) box('#bdc8ce', -7.08, 3.03 + k * .125, .163, 3.45, .012, .008);
  curve('#244d78', [[-8.78, 3.29, .17], [-8.3, 3.17, .17], [-7.75, 3.25, .17], [-7.1, 3.35, .17], [-6.42, 3.2, .17], [-5.78, 3.31, .17], [-5.32, 3.24, .17]], .028);
  curve('#244d78', [[-8.45, 3.12, .17], [-7.9, 3.21, .17], [-7.3, 3.16, .17], [-6.76, 3.27, .17], [-6.05, 3.14, .17]], .022);
  // Purple Caprice poster on the glazing.
  box('plaster:#cbbfd9', -5.12, .58, .10, .78, 2.18, .04);
  b.lathe('plaster:#7e6d99', -5.12, .10, 1.1, [[.10, 0], [.075, .42], [.052, .78], [.03, .95]], 10, .25);
  for (let k = 0; k < 7; k++) box('#6f607f', -5.12, .78 + k * .18, .125, .44 - (k % 2) * .10, .032, .012);
  box('#8b6ea6', -5.12, 2.52, .125, .34, .09, .014);

  // Recessed glass entrance with pale silver frame, steps and rails.
  box(dark, -3.05, 0, -.95, 2.35, 3.42, 1.55);
  for (const x of [-4.02, -2.08]) box('metal:#d7d7d2', x, .05, -.02, .12, 3.03, .28);
  box('metal:#d7d7d2', -3.05, 2.95, -.02, 2.06, .13, .28);
  quad(glass, [-3.93, .16, .03], [-3.05, .16, .03], [-3.05, 2.86, .03], [-3.93, 2.86, .03]);
  quad(glass, [-3.05, .16, .03], [-2.17, .16, .03], [-2.17, 2.86, .03], [-3.05, 2.86, .03]);
  box(steel, -3.05, .12, .03, .055, 2.76, .08);
  box(steel, -3.05, 2.76, .03, 1.78, .055, .08);
  for (const x of [-3.17, -2.93]) box('metal:#a7aaab', x, .95, .10, .028, .62, .035);
  box('plaster:#c7b6d8', -2.55, .72, .08, .60, 1.88, .035);
  b.lathe('plaster:#6f86a5', -2.55, .11, 1.15, [[.075, 0], [.055, .42], [.032, .78]], 9, .32);
  for (let k = 0; k < 6; k++) box('#6b5a80', -2.55, .88 + k * .22, .10, .37 - (k % 2) * .09, .028, .01);
  // Raised entrance landing and shallow steps.
  for (let s = 0; s < 3; s++)
    box(s === 0 ? 'stone:#b9b2a7' : 'stone:#ada69b', -3.05, 0, .42 + s * .28, 2.72 + s * .22, .30 - s * .09, .98 - s * .22);
  for (const x of [-4.60, -1.50]) {
    for (const z of [.50, 1.48]) rod(steel, [x, 0, z], [x, z < 1 ? .98 : .64, z], .028, .028, 8);
    rod(steel, [x, .96, .50], [x, .62, 1.48], .032, .032, 8);
    rod(steel, [x, .52, .50], [x, .34, 1.48], .020, .020, 6);
  }

  // Main right display window with warm timber screen and red glass script.
  box(dark, 1.55, 0, -.88, 6.35, 3.42, 1.6);
  quad(glass, [-1.50, .12, .045], [4.60, .12, .045], [4.60, 2.92, .045], [-1.50, 2.92, .045]);
  for (const x of [-1.50, .18, 2.35, 4.60]) box(steel, x, .10, .05, .052, 2.86, .09);
  box(steel, 1.55, 2.90, .05, 6.12, .055, .09);
  // Timber lattice / etagere inside the window.
  for (const x of [-.55, .05, .65, 1.25]) box('wood:#684a34', x, .25, -.54, .045, 2.05, .055);
  for (let k = 0; k < 7; k++) box('wood:#77573e', .35, .40 + k * .30, -.54, 1.85, .035, .055);
  for (let k = 0; k < 6; k++) {
    box('plaster:#cbb89f', .10 + (k % 3) * .30, .47 + k * .30, -.43, .16, .18, .07);
    box(['#5d3f37', '#7d6c58', '#3d4a4e'][k % 3], .10 + (k % 3) * .30, .47 + k * .30, -.385, .12, .15, .02);
  }
  // Red calligraphic storefront lettering and small URL-like line.
  curve('#c31d2e', [[-.95, 2.74, .065], [-.35, 2.80, .065], [.30, 2.70, .065], [.92, 2.81, .065], [1.55, 2.68, .065], [2.20, 2.80, .065], [2.88, 2.73, .065], [3.55, 2.83, .065], [4.20, 2.72, .065]], .032);
  curve('#c31d2e', [[-1.20, 2.58, .065], [-.62, 2.46, .065], [-.05, 2.58, .065], [.55, 2.47, .065], [1.15, 2.59, .065], [1.72, 2.49, .065]], .026);
  curve('#c31d2e', [[2.05, 2.55, .065], [2.55, 2.64, .065], [3.05, 2.52, .065], [3.60, 2.63, .065], [4.15, 2.54, .065]], .026);
  curve('#c31d2e', [[1.0, 2.29, .065], [1.55, 2.35, .065], [2.05, 2.27, .065], [2.62, 2.36, .065], [3.12, 2.27, .065], [3.72, 2.35, .065]], .022);
  for (const [x, y] of [[1.3, 2.86], [2.15, 2.88], [3.05, 2.90], [3.86, 2.86]]) b.ball('#c31d2e', x, y, .065, .032, .032, .022, 8);
  for (let k = 0; k < 4; k++) b.ball('glow:#f4dfbc', -1.0 + k * 1.55, 2.66, -.28, .055, .05, .055, 8);

  // Right-hand purple poster bay and dark end glazing.
  box(dark, 7.32, 0, -.82, 4.55, 3.42, 1.5);
  box('plaster:#5d455f', 5.86, .35, .06, 1.64, 2.55, .12);
  box('plaster:#3d2d42', 5.86, .35, .13, 1.52, .08, .02);
  curve('plaster:#e6e1e7', [[6.40, 2.45, .145], [6.12, 2.30, .145], [6.18, 1.98, .145], [5.92, 1.84, .145], [5.72, 2.10, .145], [5.55, 1.70, .145], [5.78, 1.48, .145]], .026);
  curve('plaster:#d8d0dc', [[6.22, 1.38, .145], [5.86, 1.32, .145], [5.55, 1.38, .145]], .018);
  for (let k = 0; k < 5; k++) box('plaster:#b6a9b8', 5.86, .72 + k * .11, .145, .55 - (k % 2) * .14, .018, .012);
  quad(glass, [6.74, .12, .045], [9.55, .12, .045], [9.55, 2.92, .045], [6.74, 2.92, .045]);
  for (const x of [6.74, 8.10, 9.55]) box(steel, x, .10, .05, .05, 2.86, .09);
  for (let k = 0; k < 5; k++) box(['#4c3b34', '#6c5645', '#39464b'][k % 3], 8.15, .35 + k * .45, -.48, 1.0, .36, .10);

  // Main white composite fascia, panel variation and joints.
  box(panel, 0, 3.62, .11, 20.2, 1.90, .24);
  box(seam, 0, 3.55, .10, 20.3, .085, .31);
  box(seam, 0, 5.48, .10, 20.3, .090, .31);
  for (let i = 0; i < 14; i++) {
    const x = -10 + (i + .5) * 20 / 14, w = 20 / 14 - .018;
    quad(i % 2 ? 'plaster:#e6e4dd' : 'plaster:#edece6', [x - w / 2, 3.65, .232], [x + w / 2, 3.65, .232], [x + w / 2, 5.46, .232], [x - w / 2, 5.46, .232]);
  }
  for (let i = 1; i < 14; i++) box('#a9a7a0', -10 + i * 20 / 14, 3.66, .238, .014, 1.79, .008);

  // Main raised lettering: offset drop shadows behind white letters.
  sign(-1.48, 4.585, .246, 2.42, .55, '', 'Tandis', 'transparent', '#74716b');
  sign(-1.45, 4.620, .276, 2.42, .55, '', 'Tandis', 'transparent', '#fbfaf4');
  sign(1.76, 4.585, .246, 1.68, .49, '', 'enter', 'transparent', '#74716b');
  sign(1.79, 4.620, .276, 1.68, .49, '', 'enter', 'transparent', '#fbfaf4');
  sign(5.36, 4.575, .246, 2.75, .40, 'تندیس سنتر', '', 'transparent', '#74716b');
  sign(5.39, 4.610, .276, 2.75, .40, 'تندیس سنتر', '', 'transparent', '#fbfaf4');

  // Red sculptural ribbon emblem between Tandis and enter.
  const ex = .34, ey = 4.68, sc = .00327, zF = .365, zB = .232;
  const ctrl = [
    [115, 142, 20], [150, 136, 27], [205, 130, 32], [270, 124, 34], [335, 116, 36], [392, 114, 36],
    [432, 132, 38], [456, 162, 40], [460, 195, 42], [443, 226, 46], [408, 251, 50], [365, 266, 52],
    [322, 272, 52], [288, 264, 50], [268, 244, 46], [264, 218, 42], [279, 193, 40], [310, 180, 38],
    [345, 178, 36], [374, 191, 30], [390, 214, 24], [392, 232, 20]
  ];
  const pts = [];
  for (let i = 0; i < ctrl.length - 1; i++) {
    const p0 = ctrl[Math.max(0, i - 1)], p1 = ctrl[i], p2 = ctrl[i + 1], p3 = ctrl[Math.min(ctrl.length - 1, i + 2)];
    for (let k = 0; k < 3; k++) {
      const t = k / 3, t2 = t * t, t3 = t2 * t;
      const cr = (a, b, c, d) => .5 * ((2 * b) + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      pts.push([cr(p0[0], p1[0], p2[0], p3[0]), cr(p0[1], p1[1], p2[1], p3[1]), p1[2] + (p2[2] - p1[2]) * t]);
    }
  }
  pts.push(ctrl[ctrl.length - 1]);
  const toLocal = p => [ex + (p[0] - 291.5) * sc, ey + (196 - p[1]) * sc, p[2] * sc / 2];
  const edge = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[Math.max(0, i - 1)], c = pts[Math.min(pts.length - 1, i + 1)];
    const tx = c[0] - a[0], ty = -(c[1] - a[1]) * -1, len = Math.hypot(tx, ty) || 1;
    const nx = -ty / len, ny = tx / len, hw = pts[i][2] * sc / 2;
    const L = toLocal([pts[i][0] + nx * pts[i][2] * .5, pts[i][1] + ny * pts[i][2] * .5, 0]);
    const R = toLocal([pts[i][0] - nx * pts[i][2] * .5, pts[i][1] - ny * pts[i][2] * .5, 0]);
    L[2] = R[2] = hw;
    edge.push({L, R});
  }
  for (let i = 0; i < edge.length - 1; i++) {
    const a = edge[i], c = edge[i + 1];
    quad(red, [a.L[0], a.L[1], zF], [a.R[0], a.R[1], zF], [c.R[0], c.R[1], zF], [c.L[0], c.L[1], zF]);
    quad(redSide, [a.L[0], a.L[1], zB], [a.L[0], a.L[1], zF], [c.L[0], c.L[1], zF], [c.L[0], c.L[1], zB]);
    quad(redSide, [a.R[0], a.R[1], zF], [a.R[0], a.R[1], zB], [c.R[0], c.R[1], zB], [c.R[0], c.R[1], zF]);
    quad(redSide, [a.L[0], a.L[1], zB], [a.R[0], a.R[1], zB], [c.R[0], c.R[1], zB], [c.L[0], c.L[1], zB]);
  }
  const capEnd = (e, reverse) => quad(redSide,
    reverse ? [e.R[0], e.R[1], zB] : [e.L[0], e.L[1], zB],
    reverse ? [e.R[0], e.R[1], zF] : [e.L[0], e.L[1], zF],
    reverse ? [e.L[0], e.L[1], zF] : [e.R[0], e.R[1], zF],
    reverse ? [e.L[0], e.L[1], zB] : [e.R[0], e.R[1], zB]);
  capEnd(edge[0], false);
  capEnd(edge[edge.length - 1], true);

  // Upper glazed floor: room, tables, seated patrons and pendant globes.
  box('concrete:#6d655b', 0, 5.52, -1.35, 20.0, .10, 2.42);
  box('plaster:#4b565e', 0, 5.62, -2.48, 20.2, 2.48, .15);
  box('plaster:#5a5d5e', 0, 7.98, -1.35, 20.0, .12, 2.42);
  for (let i = 0; i < 3; i++) {
    const x = -6.0 + i * 4.2;
    b.disc('wood:#66503e', x, -1.20, 6.36, .42, .42, .045, 12);
    rod('metal:#6c6c69', [x, 5.62, -1.20], [x, 6.36, -1.20], .035, .028, 7);
    for (const s of [-1, 1]) {
      box('wood:#5a4637', x + s * .52, 6.00, -1.20, .38, .045, .38);
      box('metal:#575a5b', x + s * .52, 5.62, -1.20, .05, .38, .05);
    }
  }
  const person = (x, z, shirt, flip) => {
    b.lathe(shirt, x, z, 5.88, [[.19, 0], [.21, .16], [.175, .36], [.11, .46], [.055, .51]], 10, .75);
    b.ball('plaster:#c9a287', x, 6.53, z, .10, .115, .105, 10);
    b.ball('plaster:#2c2723', x, 6.61, z - .02, .108, .065, .105, 8);
    rod(shirt, [x + .16 * flip, 6.29, z], [x + .34 * flip, 6.20, z + .22], .055, .04, 7);
    rod('plaster:#c9a287', [x + .34 * flip, 6.20, z + .22], [x + .44 * flip, 6.18, z + .40], .036, .03, 6);
  };
  person(-6.55, -1.05, '#557792', 1);
  person(-5.45, -1.35, '#d8d2c3', -1);
  person(-1.85, -1.18, '#8b979a', 1);
  person(-.75, -1.42, '#3e4a52', -1);
  person(2.25, -1.08, '#b78f6c', 1);
  person(3.35, -1.35, '#c7c9c0', -1);
  person(6.35, -1.18, '#516f83', 1);
  person(7.45, -1.42, '#6c6573', -1);
  for (let i = 0; i < 9; i++) {
    const x = -8.4 + i * 2.1;
    rod('metal:#6b6c69', [x, 7.55, -.95], [x, 7.98, -.95], .012, .012, 5);
    b.disc('metal:#777875', x, -.95, 7.47, .08, .08, .07, 10);
    b.ball('glow:#f4efdf', x, 7.42, -.95, .15, .16, .15, 12);
  }
  // Tinted glazing panels, dark mullions and sill.
  for (let i = 0; i < 13; i++) {
    const x = -10 + (i + .5) * 20 / 13, w = 20 / 13 - .04;
    quad(i % 2 ? 'glass:#5c7e88' : 'glass:#4f717c', [x - w / 2, 5.64, -.07], [x + w / 2, 5.64, -.07], [x + w / 2, 7.96, -.07], [x - w / 2, 7.96, -.07]);
  }
  for (let i = 0; i <= 13; i++) box('metal:#3f484a', -10 + i * 20 / 13, 5.58, -.10, .065, 2.44, .16);
  box('metal:#3a4244', 0, 5.56, -.07, 20.1, .10, .24);
  box('metal:#3a4244', 0, 7.92, -.07, 20.1, .07, .20);
  // White curtain edge at the far left of the glazed floor.
  for (let j = 0; j < 5; j++)
    quad('fabric:#d8d7d2', [-9.55 + j * .12, 5.75, -.20], [-9.42 + j * .12, 5.75, -.20], [-9.42 + j * .12, 7.85, -.20], [-9.55 + j * .12, 7.85, -.20]);

  // Top white fascia and roof coping.
  box(panel, 0, 8.08, .11, 20.2, 1.20, .24);
  for (let i = 0; i < 13; i++) {
    const x = -10 + (i + .5) * 20 / 13, w = 20 / 13 - .018;
    quad(i % 2 ? 'plaster:#e6e4de' : 'plaster:#ecebe5', [x - w / 2, 8.16, .232], [x + w / 2, 8.16, .232], [x + w / 2, 9.20, .232], [x - w / 2, 9.20, .232]);
  }
  for (let i = 1; i < 13; i++) box('#a9a7a0', -10 + i * 20 / 13, 8.16, .238, .014, 1.04, .008);
  box(seam, 0, 9.19, .10, 20.3, .10, .32);

  // Globe lamp posts along the pavement.
  for (const x of [-7.55, -4.65, -2.30, 2.85, 6.65]) {
    b.disc('metal:#8f9292', x, 2.78, 0, .22, .22, .18, 14);
    b.lathe('metal:#b6bab9', x, 2.78, .17, [[.13, 0], [.11, .18], [.060, .30], [.052, 3.48], [.075, 3.56], [.075, 3.68]], 12);
    b.disc('metal:#959998', x, 2.78, 3.86, .17, .17, .08, 14);
    b.ball('glow:#f3eee2', x, 4.13, 2.78, .255, .225, .255, 16);
    b.disc('metal:#a3a6a5', x, 2.78, 4.31, .14, .14, .055, 14);
    rod('metal:#8b8e8d', [x, 4.36, 2.78], [x, 4.46, 2.78], .028, .010, 8);
  }

  // Flagpoles with limp yellow and blue flags.
  const drape = (cx, cz, top, bot, w, key, shade, ph) => {
    const rows = 7, cols = 4;
    const pt = (i, j) => {
      const v = j / rows, u = i / cols - .5, y = top + (bot - top) * v;
      const ww = w * (1 - .16 * v);
      return [cx + u * ww + .16, y, cz + .10 * sin(v * 6.5 + ph) + .035 * sin(u * 5 + v * 9 + ph)];
    };
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++)
      quad((i + j) % 3 === 0 ? shade : key, pt(i, j), pt(i + 1, j), pt(i + 1, j + 1), pt(i, j + 1));
  };
  const poles = [[1.92, 2.15, '#cbb551', '#b39d43', 'fabric'], [2.82, 2.15, '#2f438f', '#263677', 'fabric'], [3.72, 2.15, '#cbb551', '#b39d43', 'fabric']];
  for (const [x, z, col, shade, type] of poles) {
    b.disc('metal:#929594', x, z, 0, .19, .19, .14, 12);
    rod('metal:#b9bcbd', [x, .12, z], [x, 6.75, z], .048, .035, 10);
    b.ball('metal:#d0d1cc', x, 6.82, z, .075, .085, .075, 10);
    drape(x, z, 6.20, 4.48, .68, `${type}:${col}`, `${type}:${shade}`, x * 2.1);
  }

  // Planters, terracotta pots, shrubs and flowers.
  const shrub = (x, y, z, r, c) => b.ball(c, x, y, z, r, r * .82, r, 9);
  for (const [x, z] of [[-4.42, 1.78], [-1.68, 1.78]]) {
    box('stone:#b3ac9f', x, 0, z, .64, .52, .64);
    box('concrete:#423c32', x, .50, z, .54, .05, .54);
    shrub(x - .12, .68, z, .24, '#4d6b3c');
    shrub(x + .15, .72, z + .05, .22, '#5c7b44');
    for (let i = 0; i < 5; i++)
      b.ball(['#cf4a52', '#e7c9c2', '#d47982'][i % 3], x + sin(i * 2.4) * .22, .88 + (i % 2) * .04, z + cos(i * 2.4) * .20, .055, .05, .055, 7);
  }
  box('stone:#aaa396', -6.15, 0, 2.42, 1.15, .56, .62);
  box('concrete:#403a31', -6.15, .54, 2.42, 1.03, .05, .52);
  for (let i = 0; i < 8; i++) {
    shrub(-6.55 + (i % 4) * .27, .74 + (i % 2) * .06, 2.42 + (i > 3 ? .10 : -.06), .20 + (i % 3) * .02, i % 2 ? '#577443' : '#466238');
    b.ball(['#d45b61', '#ecd0ca', '#c64653'][i % 3], -6.45 + (i % 4) * .27, .95 + (i % 2) * .06, 2.54, .055, .05, .055, 7);
  }
  for (const [x, z] of [[0.92, 1.72], [1.78, 1.55], [3.92, 1.62], [4.55, 1.80]]) {
    b.lathe('stone:#b36c4b', x, z, 0, [[.19, 0], [.20, .05], [.25, .42], [.27, .46], [.24, .47]], 12);
    b.disc('concrete:#3e362b', x, z, .43, .23, .23, .04, 10);
    shrub(x, .68, z, .27, '#4f6d3e');
    shrub(x + .15, .78, z - .08, .18, '#5d7c46');
    shrub(x - .14, .76, z + .09, .17, '#456137');
  }

  // Orange traffic cones with pale reflective bands at the kerb.
  for (const x of [-4.2, -2.5, -.8, 1.0, 2.8, 4.6, 6.4]) {
    box('#d2571e', x, -.10, 4.62, .36, .045, .36);
    b.lathe('plaster:#e65f22', x, 4.62, -.06, [[.155, 0], [.135, .05], [.105, .18], [.062, .40], [.032, .60], [.028, .65]], 12);
    b.lathe('plaster:#f0ebe0', x, 4.62, .14, [[.115, 0], [.108, .035], [.092, .10], [.088, .105]], 12);
    b.lathe('plaster:#d9561f', x, 4.62, .63, [[.030, 0], [.022, .035]], 10);
  }
}
