// Bookstore 2000 (کتابفروشی ۲۰۰۰), Enghelab St, Tehran.
// Viewed Balad listing 4YiF84tryQmlO8: photos poi_photo-1595443 (counter, stair, shelves),
// poi_photo-1595442 (hanging signs, glass case), poi_photo-278747 (long aisle, breccia floor).
export const venue = {
  name: 'Bookstore 2000', fa: 'کتابفروشی ۲۰۰۰',
  photos: ['https://balad.ir/p/کتابفروشی-۲۰۰۰-tehran-nei-enqlab_cultural-goods-store-4YiF84tryQmlO8'],
  observed: 'Second-hand and new bookshop at 1320/1322 Enghelab St between Monirijavid and 12 Farvardin, ground floor of Qomi building. Long narrow room with cream plaster walls, white suspended ceiling, broken-marble cream and dark-brown floor, white metal wall shelving packed with books, tall floor stacks, ceiling-hung white steel panels with red Persian lettering "نو-دست دوم" and "کتابفروشی ۲۰۰۰", wood/gold glass display case with blue frame, and dark counter with fan, stamps, orange POS and calculator.',
  estimated: 'Shop is entered down a short flight of steps from the street in the exterior photo; datum flattened so threshold is at y=0 and the unobserved facade is kept as a simple aluminium-and-glass shopfront. Room dimensions, exact shelf bay counts, rear shelf detail and every book title/colour are approximated from perspective; floor breccia pattern is a hand-built impression of the photographed paving.',
  width: 5.4, depth: 9.2, entry: -0.15, eye: [-0.15, 1.62, 0.14], aim: [-0.1, -7.2],
  solids: [
    [0,-0.06,1.775,.06],[-1.775,-0.06,.925,.06],[1.625,-0.06,1.075,.06],
    [-2.64,-4.6,.06,4.66],[2.64,-4.6,.06,4.66],[0,-9.14,2.7,.06],
    [-1.65,-1.45,.70,.75],[1.35,-1.42,.60,.65],
    [1.55,-4.9,.42,2.3],[-1.45,-6.6,.38,1.9],[.72,-8.42,.28,.22],
    [-2.42,-5.6,.28,3.45],[2.42,-5.5,.28,3.5],
  ],
};

const { sin, cos, PI } = Math;
const PAL = ['#1f4d8a','#2a6fb3','#c23a32','#d9a323','#2f7d54','#e9e3d3','#d7d9d2','#7a3f8f',
  '#d96a2b','#2b8c9e','#7d1f2a','#f0ede2','#252c3b','#b79a5b','#e86a8a','#3c7a44','#3a63a8','#f2cf66'];
const h = i => ((i * 2654435761) >>> 0);
const tiers = [.12, .64, 1.16, 1.68, 2.20];

export function draw(b, sign) {
  const box = b.box.bind(b), floor = b.floor.bind(b), q = b.quad.bind(b);
  const rod = (k, A, C, r, e = r, n = 5) => b.rod(k, A, C, r, e, n);
  const col = i => PAL[(h(i) >>> 8) % PAL.length];
  const bookH = i => .225 + ((h(i) >>> 4) % 19) * .008;
  const aluminum = 'metal:#b9b8b2', whiteMetal = 'metal:#e8e6df', cream = 'plaster:#e9e2d2';

  // Floor slab and walls (inner faces x ±2.58, z 0 to -9.08, ceiling 2.9 m).
  floor('#d8c9ae', 0, -4.6, 5.4, 9.2, 0);
  box('#6b5848', 0, -.12, -4.6, 5.4, .12, 9.2);
  for (const [x1, z1, x2, z2, x3, z3, x4, z4, k] of [
    [-2.2,-1.0,-.9,-.6,-.5,-1.2,-1.5,-2.1,'#6f5846'],[-.9,-.6,.3,-.9,.8,-.4,.1,-.1,'#9b856b'],
    [.3,-.9,1.6,-1.4,1.2,-2.0,.4,-1.7,'#7d6652'],[1.6,-1.4,2.3,-2.4,1.8,-3.2,1.1,-2.4,'#b3a184'],
    [-2.3,-2.8,-1.0,-2.4,-.6,-3.4,-1.8,-3.9,'#5d4c3e'],[-1.0,-2.4,.4,-3.0,1.0,-2.5,.2,-2.0,'#c2b295'],
    [.4,-3.0,1.5,-3.4,1.9,-4.2,.8,-4.5,'#75604e'],[1.5,-3.4,2.3,-4.5,2.0,-5.2,1.2,-5.0,'#a38d75'],
    [-2.2,-4.4,-.8,-4.2,-.4,-5.1,-1.7,-5.5,'#604f40'],[-.8,-4.2,.6,-4.7,1.1,-4.1,.3,-3.8,'#8f7a64'],
    [.6,-4.7,1.8,-5.0,2.2,-5.9,.9,-5.8,'#b09c80'],[-2.1,-6.0,-.7,-5.8,-.3,-6.7,-1.6,-7.1,'#705b49'],
    [-.7,-5.8,.5,-6.2,1.0,-5.7,.2,-5.4,'#c7b79b'],[.5,-6.2,1.5,-6.6,2.1,-6.2,1.2,-5.9,'#6b5645'],
    [1.5,-6.6,2.3,-7.5,1.9,-8.2,1.0,-7.6,'#9a8469'],[-2.2,-7.5,-.9,-7.2,-.5,-8.1,-1.8,-8.5,'#5a4a3d'],
    [-.9,-7.2,.4,-7.8,.9,-7.2,.1,-6.9,'#ad997e'],[.4,-7.8,1.4,-8.3,1.8,-7.7,.8,-7.3,'#7b6552'],
    [-1.4,-8.9,.2,-9.0,.5,-8.6,-1.2,-8.5,'#87725d'],
  ]) q(k, [x1, .004, z1], [x2, .004, z2], [x3, .004, z3], [x4, .004, z4]);

  for (const s of [-1, 1]) box(cream, s * 2.64, 0, -4.6, .12, 2.9, 9.2);
  box(cream, 0, 0, -9.14, 5.4, 2.9, .12);
  box('#f2f0ea', 0, 2.9, -4.6, 5.4, .15, 9.2);
  box('plaster:#d6cdb9', 0, 0, -9.07, 5.16, .10, .02);

  // Front shopfront at z=0: plaster piers, aluminium frames, glass and open doorway.
  for (const s of [-1, 1]) box(cream, s * 1.73, 0, -.06, 1.74, 2.9, .12);
  box(cream, -.15, 2.38, -.06, 1.4, .52, .12);
  for (const x of [-.85, .55]) box(aluminum, x, 0, -.06, .055, 2.38, .07);
  box(aluminum, -.15, 2.35, -.06, 1.46, .05, .07);
  box('metal:#8f8f89', -.15, 0, -.06, 1.36, .012, .15);
  for (const s of [-1, 1]) {
    const x = s < 0 ? -1.72 : 1.58;
    box('glass:#bcd6d6', x, .38, -.06, 1.68, 2.0, .018);
    box('plaster:#6f675a', x, 0, -.06, 1.70, .38, .06);
    for (const t of [-1, -.34, .34, 1]) box(aluminum, x + t * .82, .38, -.06, .04, 1.98, .05);
    box(aluminum, x, .36, -.065, 1.70, .05, .07);
    box(aluminum, x, 2.34, -.065, 1.70, .05, .07);
  }
  sign(-.15, 2.68, .022, 2.25, .34, 'کتابفروشی ۲۰۰۰', '', '#f3efe4', '#c23a32', 0);

  // Wall shelving: white steel bays on left/right, timber bays at the rear.
  function shelfRow(axis, fixed, from, to, y, t, seed, metalKey) {
    let p = from, i = seed;
    while (p > to) {
      const w = .038 + ((h(i) >>> 9) % 8) * .009;
      const c = p - w / 2;
      if (c - w / 2 < to) break;
      if ((h(i) >>> 18) % 23 !== 0) {
        const bh = bookH(i);
        if ((h(i) >>> 12) % 15 === 0) {
          if (axis === 'x') box(col(i), c, y, fixed, w, bh * .38, .22);
          else box(col(i), fixed, y, c, .22, bh * .38, w);
        } else if (axis === 'x') box(col(i), c, y, fixed, w, bh, .21);
        else box(col(i), fixed, y, c, .21, bh, w);
      }
      p -= w + .005; i++;
    }
  }
  function wallShelf(side) {
    const x = side * 2.42, zA = side < 0 ? -2.25 : -2.10, len = side < 0 ? 6.65 : 6.80;
    const zc = zA - len / 2;
    for (const t of tiers) box(whiteMetal, side * 2.44, t - .03, zc, .30, .03, len);
    for (let z = zA; z >= zA - len - .01; z -= len / 5) box(whiteMetal, side * 2.45, 0, z, .045, 2.62, .045);
    for (let t = 0; t < tiers.length; t++) shelfRow('z', side * 2.43, zA - .04, zA - len + .04, tiers[t], t, side < 0 ? 31 + t * 131 : 907 + t * 137, whiteMetal);
    box(whiteMetal, side * 2.44, 2.60, zc, .30, .035, len);
    for (let i = 0; i < 6; i++) {
      const z = zA - .5 - i * 1.05;
      box(col(side < 0 ? 20 + i : 420 + i), side * 2.43, 2.64, z, .25, .12, .34);
    }
  }
  wallShelf(-1); wallShelf(1);
  // Rear timber shelving and small black wall monitor.
  for (const t of tiers) box('wood:#7a5230', 0, t - .03, -8.94, 4.5, .03, .30);
  for (let x = -2.25; x <= 2.26; x += 1.125) box('wood:#6b4427', x, 0, -8.95, .05, 2.62, .04);
  for (let t = 0; t < tiers.length; t++) shelfRow('x', -8.92, 2.18, -2.18, tiers[t], t, 1901 + t * 149, 'wood:#7a5230');
  box('metal:#1e1e20', -.85, 2.52, -8.90, .55, .34, .05);
  box('glow:#34506b', -.85, 2.56, -8.87, .47, .26, .015);
  sign(.55, 2.66, -8.955, 1.85, .26, 'خرید و فروش کتاب‌های دست دوم', '', '#27211d', '#f1e3c9', 0);

  // Hanging white steel signs with red lettering, suspended by chains.
  for (const [y, w, h, txt] of [[2.38, 1.95, .40, 'نو-دست دوم'], [1.90, 1.95, .34, 'کتابفروشی ۲۰۰۰']]) {
    box('metal:#b9b6ad', .15, y - h / 2 - .015, -2.805, w + .05, h + .05, .035);
    box('metal:#f7f4ec', .15, y - h / 2, -2.782, w, h, .012);
    sign(.15, y, -2.774, w, h, txt, '', '#f7f4ec', '#c33a33', 0);
  }
  for (const x of [-.74, 1.04]) {
    rod('metal:#8f8d86', [x, 2.9, -2.80], [x, 2.58, -2.80], .008);
    rod('metal:#8f8d86', [x, 2.56, -2.80], [x, 2.08, -2.80], .006);
  }
  sign(-1.18, 2.32, -2.72, .62, .48, 'کتاب‌های کاربردی', '', '#e3c63c', '#3a3528', 0);

  // Counter at front left with fan, stamps, POS, calculator, printer and monitor.
  box('wood:#d9d3c6', -1.65, 0, -1.45, 1.36, .86, 1.44);
  box('metal:#25272a', -1.65, .86, -1.45, 1.44, .07, 1.52);
  for (const z of [-1.05, -1.65]) box('wood:#b8b1a3', -1.0, .18, z, .015, .52, .44);
  box('metal:#1f1f22', -2.18, 1.0, -1.15, .06, .22, .06);
  box('metal:#232326', -2.16, 1.20, -1.12, .42, .30, .045);
  box('glow:#30465c', -2.16, 1.24, -1.09, .34, .22, .012);
  // White desk fan.
  b.disc('metal:#f3f1eb', -2.12, -1.82, .93, .12, .09, .045, 14);
  rod('metal:#d9d7cf', [-2.12, .97, -1.82], [-2.12, 1.14, -1.82], .018);
  b.ball('metal:#f5f3ec', -2.12, 1.24, -1.79, .17, .17, .065, 12);
  b.ball('metal:#7c7c78', -2.12, 1.24, -1.725, .045, .045, .018, 10);
  // Stamp rack with yellow-handled stamps.
  box('metal:#e6e2d8', -1.83, .93, -1.30, .34, .05, .24);
  for (let i = 0; i < 4; i++) {
    box('wood:#a97632', -1.95 + i * .077, .98, -1.30, .048, .035, .14);
    box('#e3b830', -1.95 + i * .077, 1.015, -1.30, .038, .075, .038);
  }
  // Orange mobile POS and grey calculator.
  box('#e26c20', -1.34, .93, -1.08, .105, .04, .20);
  box('metal:#2a2b2e', -1.34, .97, -1.14, .075, .008, .07);
  box('metal:#b7b6b0', -1.42, .93, -1.74, .19, .035, .27);
  box('metal:#9fe0a3', -1.43, .965, -1.81, .10, .008, .055);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) box('metal:#4e4e4c', -1.48 + c * .048, .965, -1.72 + r * .045, .032, .008, .03);
  // Receipt printer / register block on counter left front.
  box('metal:#e4e0d5', -2.06, .93, -1.45, .36, .21, .34);
  box('metal:#333438', -2.06, 1.14, -1.45, .28, .03, .20);
  box('#f2eee2', -2.06, 1.17, -1.54, .09, .05, .22);

  // Blue-framed glass display case with gold/walnut trim, stationery inside.
  const cx = 1.36, cz = -1.42, cw = 1.06, cd = 1.18;
  box('wood:#5d3a24', cx, 0, cz, cw - .06, .10, cd - .06);
  box('wood:#3b3f50', cx, .10, cz, cw - .10, .66, cd - .10);
  box('metal:#c79a42', cx, .74, cz, cw, .07, cd);
  box('wood:#6b4427', cx, .76, cz, cw - .07, .04, cd - .07);
  box('#ede8d8', cx, .80, cz, cw - .18, .025, cd - .18);
  for (let i = 0; i < 5; i++) box(col(700 + i), cx - .34 + i * .16, .825, cz - .22, .12, .035 + (i % 3) * .015, .32);
  for (let i = 0; i < 8; i++) rod(col(760 + i), [cx - .38 + i * .105, .83, cz + .34], [cx - .33 + i * .105, .83, cz + .44], .008);
  for (const sx of [-1, 1]) for (const sz of [-1, 1])
    box('metal:#1d4b9c', cx + sx * (cw / 2 - .02), .80, cz + sz * (cd / 2 - .02), .045, .34, .045);
  for (const sz of [-1, 1]) box('metal:#1d4b9c', cx, .80, cz + sz * (cd / 2 - .02), cw, .045, .045);
  for (const sx of [-1, 1]) box('metal:#1d4b9c', cx + sx * (cw / 2 - .02), .80, cz, .045, .045, cd);
  box('glass:#cfe4e6', cx, .85, cz, cw - .07, .015, cd - .07);
  box('glass:#cfe4e6', cx, .86, cz - cd / 2 + .03, cw - .07, .30, .012);
  box('glass:#cfe4e6', cx, .86, cz + cd / 2 - .03, cw - .07, .30, .012);
  for (const sx of [-1, 1]) box('glass:#cfe4e6', cx + sx * (cw / 2 - .03), .86, cz, .012, .30, cd - .07);
  for (const sx of [-1, 1]) rod('metal:#d5aa4c', [cx + sx * (cw / 2 - .015), 1.15, cz - cd / 2 + .015], [cx + sx * (cw / 2 - .015), 1.15, cz + cd / 2 - .015], .014);
  for (const sz of [-1, 1]) rod('metal:#d5aa4c', [cx - cw / 2 + .015, 1.15, cz + sz * (cd / 2 - .015)], [cx + cw / 2 - .015, 1.15, cz + sz * (cd / 2 - .015)], .014);
  box('metal:#d5aa4c', cx, 1.14, cz, cw - .06, .025, cd - .06);
  box('glass:#cfe4e6', cx, 1.165, cz, cw - .09, .015, cd - .09);

  // Tall floor stacks of books along the right side and near the rear.
  function stack(x, z, n, seed) {
    let y = 0;
    for (let j = 0; j < n; j++) {
      const i = seed + j * 13;
      const bw = .30 + ((h(i) >>> 6) % 9) * .012;
      const hh = .036 + ((h(i) >>> 11) % 5) * .005;
      const dx = (((h(i) >>> 3) % 5) - 2) * .012;
      const dz = (((h(i) >>> 13) % 5) - 2) * .010;
      const d = .22 + ((h(i) >>> 17) % 4) * .018;
      box(j % 4 === 1 ? '#eee8d8' : col(i), x + dx, y, z + dz, bw, hh, d);
      if (j % 3 === 0) box(col(i + 3), x + dx, y + hh - .008, z + dz, bw + .012, .010, d + .012);
      y += hh; if (j % 4 === 1) y += .003;
    }
  }
  stack(1.55, -2.85, 15, 2101); stack(1.72, -3.45, 18, 2203);
  stack(1.48, -4.10, 22, 2309); stack(1.68, -4.82, 19, 2417);
  stack(1.42, -5.55, 16, 2521); stack(1.62, -6.22, 21, 2633);
  stack(1.48, -6.95, 14, 2741); stack(-1.20, -6.85, 11, 2857);
  stack(-1.42, -7.65, 14, 2963); stack(.72, -8.42, 10, 3079);

  // Ceiling fittings: fluorescent tubes in grey battens plus a three-globe cluster.
  for (const [x, z] of [[-.95, -1.55], [.55, -4.35], [-.65, -6.85]]) {
    box('metal:#c9c8c2', x, 2.855, z, .16, .045, 1.45);
    box('glow:#fffbe8', x, 2.825, z, .075, .035, 1.30);
  }
  rod('metal:#9b9a94', [1.60, 2.9, -1.10], [1.60, 2.62, -1.10], .014);
  b.disc('metal:#8c8b85', 1.60, -1.10, 2.56, .19, .19, .035, 12);
  for (const [ox, oz] of [[-.10, 0], [.09, .06], [.02, -.10]]) {
    b.ball('glow:#fff4d4', 1.60 + ox, 2.48, -1.10 + oz, .085, .11, .085, 10);
    box('metal:#a8a7a1', 1.60 + ox, 2.55, -1.10 + oz, .04, .04, .04);
  }

  // Small counter-side clutter: cardboard boxes on upper shelves/floor edge.
  box('wood:#b79058', -2.18, 2.58, -8.55, .34, .24, .38);
  box('wood:#a37d4a', -1.72, 2.58, -8.55, .30, .19, .34);
}
