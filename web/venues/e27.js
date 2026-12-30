// Gram Cafe (کافه گرام), Enghelab St after Vesal Shirazi, Tehran.
// Verified Neshan listing poi_90978 / crowdId 59abf099684ff44546b019a352911c11,
// 35.7013176, 51.399969, phone 02166402749; OSM node 8998858557 at the roster pin.
// Seen in target/refs/e27/photos/full_0..4.jpeg (5 Neshan photos: 4 architectural + 1 hot chocolate).
const W = 4.6, D = 8.4, H = 3.05, ZF = -0.42;
const tableDefs = [
  // x, z, width, depth, chairs (E/W/N/S), green-white gingham?, seed
  [-1.58, -1.45, .80, .80, 'ES', 0, 1], [1.72, -1.45, .70, .80, 'WN', 0, 2],
  [-1.58, -3.15, .80, .80, 'ENS', 0, 3], [1.72, -3.15, .70, .82, 'WNS', 1, 4],
  [-1.58, -4.85, .80, .80, 'ENS', 0, 5], [1.72, -4.85, .70, .82, 'NS', 1, 6],
  [-1.58, -6.60, .80, .80, 'E', 0, 7], [1.72, -6.55, .70, .82, 'WN', 1, 8],
  [-.42, -2.30, .70, .76, 'NS', 0, 9], [-.42, -4.00, .70, .76, 'NS', 0, 10],
  [-.42, -5.70, .70, .76, 'NS', 0, 11], [.62, -7.55, .78, .68, 'WE', 0, 12],
];
const tableSolids = tableDefs.map(([x, z, w, d]) => [x, z, w / 2 + .10, d / 2 + .10]);
export const venue = {
  name: 'Gram Cafe', fa: 'کافه گرام',
  photos: [
    'https://static.neshanmap.ir/places/images/59a/769010_2660541.jpeg', // exterior night storefront, blue neon coffee cup
    'https://static.neshanmap.ir/places/images/59a/769010_2660543.jpeg', // interior wide toward white glazed door
    'https://static.neshanmap.ir/places/images/59a/769010_2660545.jpeg', // interior brick corner with B/W portrait collage
    'https://static.neshanmap.ir/places/images/59a/769010_2660547.jpeg', // right wall chalkboard & Monday menu books
    'https://static.neshanmap.ir/places/images/59a/1981279_8474583.jpeg', // hot chocolate close-up (food detail only)
  ],
  observed: 'Exact Enghelab branch matched by Persian name کافه گرام, address «انقلاب اسلامی، بعد از وصال شیرازی», Neshan coordinates 35.7013176, 51.399969 (within 3 m of OSM node 8998858557 and the roster pin), phone 02166402749, rating 4.4/21. Four architectural photos show: narrow raised stone step with pale terrazzo-look landing, off-white three-bay timber/PVC shopfront (large left display window, central glazed white panelled door, narrow right pane), two slatted wooden planters with dense green plants, left dark timber neighbour surround, right grey corrugated roller shutter, blue line-neon coffee cup with saucer and steam on the left glass. Interior: warm mixed tan/terracotta exposed brick walls above vertical honey-oak plank wainscot with chair rail; glossy pale grey-cream square tile floor; white ceiling with galvanised spiral HVAC duct; black cone pendant lamps with white interiors and warm bulbs; bentwood café chairs; square tables draped in black-and-white gingham cloths (some green-white), paper place cards, two pink drinks with yellow straws; left wall large black-framed black-and-white portrait-photo collage plus small framed sketches, exposed-bulb pipe sconces; right wall framed dark chalkboard with hand-chalked Persian verses and camera-icon @cafegeram, leaning column of spiral-bound «دوشنبه‌های کافه گرام» books for years 1397–1401, iron pipe clock and trailing ivy; white split AC over the door; white planter with greenery inside the window.',
  estimated: 'Photographed 2017–2022 era Neshan crowd photos; exact plan dimensions, ceiling height (3.05 m), rear wall arrangement, hidden corners and kitchen/service area are inferred from perspective and furniture sizes. Table/chair count (12 tables, 26 bentwood chairs) and pendant/planter positions are composed from the wide, corner and wall views without a measured floor plan; individual faces and sketch lines are deterministic geometric approximations; chalk verse layout, menu-book cover gold/white lettering and neon cup are re-drawn from the photos. Upper facade above the dark canopy is cropped/unobserved and kept understated. The earlier partial CafeYab gram-cafe page was a different Bandar Abbas business and was not used; Balad had no matching Enghelab listing.',
  width: W, depth: D, entry: .35,
  eye: [-1.15, -7.35, .035], aim: [.25, -1.15],
  solids: [
    [-2.24, -4.2, .06, 4.2], [2.24, -4.2, .06, 4.2], [0, -8.34, 2.3, .06],
    [-1.95, -.42, .36, .07], [1.95, -.42, .36, .07],
    [-.92, -.13, .44, .12], [1.25, -.13, .22, .12],
    [-1.66, -.72, .30, .16],
    ...tableSolids,
  ],
};

const { sin, cos, PI, floor, round, abs } = Math;
const hash = n => { const v = sin(n * 12.9898 + 3.17) * 43758.5453; return v - floor(v); };
const gray = v => { const q = Math.max(0, Math.min(255, Math.round(v * 255))); const h = q.toString(16).padStart(2, '0'); return `#${h}${h}${h}`; };

export function draw(b, sign) {
  const box = (...a) => b.box(...a);
  const rod = (k, A, B, r, e = r, n = 5) => b.rod(k, A, B, r, e, n);
  const quad = (...a) => b.quad(...a);
  const disc = (k, x, z, y, a, c, h, n = 12) => b.disc(k, x, z, y, a, c, h, n);
  const lathe = (k, x, z, y, p, n = 12) => b.lathe(k, x, z, y, p, n);
  const ball = (k, x, y, z, rx, ry = rx, rz = rx, n = 6) => b.ball(k, x, y, z, rx, ry, rz, n);

  const brick = 'brick:#b47558', woodW = 'wood:#aa7040', woodTop = 'wood:#c08a55',
    woodD = 'wood:#7e4e2d', woodGap = 'wood:#8a5935', oak = 'wood:#9a6640',
    chairW = 'wood:#9b6740', chairD = 'wood:#5e3b23', black = 'metal:#1f2022',
    iron = 'metal:#292522', steel = 'metal:#a5aca9', white = 'plaster:#e6e0d2',
    whiteD = 'plaster:#cdc5b5', cream = 'plaster:#f0eadc', floorK = 'tile:#d4cdbf',
    glass = 'glass:#85a2ac', glassD = 'glass:#6f8c98', leafA = 'plaster:#3e6b36',
    leafB = 'plaster:#507c43', leafC = 'plaster:#2f542d', planter = 'wood:#b07b49',
    glowW = 'glow:#ffe3a6', glowB = 'glow:#3bc8ff', chalk = '#242a2d';

  // ---------------- shell, floor, ceiling ----------------
  box('stone:#8a8173', 0, -.16, -4.2, W, .16, D);
  b.floor(floorK, 0, -4.35, W - .24, 7.86, .003);
  box('stone:#888173', 0, -.19, -.20, 3.32, .30, .40);
  box('stone:#bcb6a8', 0, -.05, -.21, 3.36, .05, .42);
  // side and rear walls: brick upper, wood wainscot lower
  for (const s of [-1, 1]) {
    box(brick, s * 2.24, 0, -4.2, .12, H, D);
    box(woodW, s * 2.162, 0, -4.2, .035, 1.08, 8.28);
    box(woodTop, s * 2.145, 1.08, -4.2, .075, .065, 8.36);
    box(woodD, s * 2.155, 0, -4.2, .055, .085, 8.36);
    for (let z = -8.08; z <= -.48; z += .22) box(woodGap, s * 2.14, .09, z, .012, .96, .009);
  }
  box(brick, 0, 0, -8.34, W, H, .12);
  box(woodW, 0, 0, -8.28, 4.44, 1.08, .035);
  box(woodTop, 0, 1.08, -8.265, 4.52, .065, .075);
  box(woodD, 0, 0, -8.27, 4.52, .085, .055);
  for (let x = -2.08; x <= 2.08; x += .22) box(woodGap, x, .09, -8.25, .009, .96, .012);
  box('plaster:#e7e2d5', 0, H, -4.2, W, .12, D);
  box('plaster:#ddd6c8', 0, 2.42, -.49, W, H - 2.42 + .08, .10);
  // dark understated upper exterior fascia / canopy
  box('metal:#2a3038', 0, 2.42, -.435, W, 1.05, .05);
  box('metal:#252b33', 0, 2.42, -.27, 3.52, .16, .56);
  box('metal:#3c434d', 0, 3.43, -.47, W, .07, .14);

  // ---------------- facade: wings, planters, white shopfront ----------------
  // left dark timber neighbour surround
  for (let i = 0; i < 4; i++) box(i % 2 ? 'wood:#533621' : 'wood:#5f3d25', -2.225 + i * .175, 0, -.47, .165, 2.48, .09);
  box('wood:#3d2819', -1.66, 0, -.505, .09, 2.50, .07);
  // right grey corrugated roller shutter
  box('metal:#8c8f8b', 2.0, 0, -.45, .60, 2.48, .08);
  for (let y = .06; y < 2.44; y += .085) {
    box('metal:#b9bbb5', 2.0, y, -.405, .58, .022, .022);
    box('metal:#666a68', 2.0, y + .032, -.405, .58, .016, .018);
  }
  box('metal:#5e615e', 2.0, 0, -.405, .60, .06, .04);
  box('wood:#573923', 1.68, 0, -.475, .11, 2.50, .09);
  // raised landing planters
  const planterBox = (cx, w, h, seed) => {
    box('stone:#3f3b34', cx, .0, -.13, w - .04, .035, .16);
    box(planter, cx, .025, -.13, w, h, .22);
    for (let i = 0; i < 4; i++) box('wood:#815630', cx, .04 + i * (h / 4), -.018, w - .02, .009, .012);
    box('fabric:#3a2b20', cx, h, -.13, w - .07, .014, .16);
    const n = Math.round(w * 16);
    for (let i = 0; i < n; i++) {
      const px = cx + (hash(seed + i * 3.1) - .5) * (w - .14);
      const pz = -.13 + (hash(seed + i * 7.7) - .5) * .14;
      const r = .045 + hash(seed + i * 11.3) * .035;
      ball(i % 3 ? leafA : leafB, px, h + .04 + r * .65 + hash(seed + i) * .04, pz, r * 1.25, r, r, 4);
      if (i % 2 === 0) quad(i % 4 ? leafB : leafC,
        [px - .04, h + .08, pz + .02], [px, h + .16, pz + .04], [px + .045, h + .105, pz], [px, h + .06, pz - .02]);
    }
  };
  planterBox(-.92, .86, .22, 4);
  planterBox(1.25, .42, .22, 19);
  // facade white frame planes (z=-.42)
  const fz = -.42;
  for (const x of [-1.55, 1.55]) box(white, x, 0, fz, .10, 2.40, .12);
  for (const x of [-.32, 1.02]) box(white, x, 0, fz, .12, 2.38, .12);
  box(white, 0, 2.29, fz, 3.20, .10, .13);
  box(whiteD, 0, 2.38, fz, 3.24, .05, .15);
  // left display window & lower cream panel
  box(whiteD, -.94, 0, fz, 1.16, .86, .07);
  box(cream, -.94, .82, fz - .01, 1.18, .07, .12);
  box(cream, -.94, 2.25, fz, 1.16, .06, .11);
  box('plaster:#bdb5a4', -.94, .22, -.382, .92, .015, .016);
  box('plaster:#bdb5a4', -.94, .60, -.382, .92, .015, .016);
  box(glass, -.94, .88, fz, 1.10, 1.38, .022);
  // right narrow window & lower panel
  box(whiteD, 1.29, 0, fz, .42, .86, .07);
  box(cream, 1.29, .82, fz - .01, .44, .07, .12);
  box(cream, 1.29, 2.25, fz, .42, .06, .11);
  box(glass, 1.29, .88, fz, .38, 1.38, .022);
  // central white panelled door with glazed upper half
  box(white, .35, 0, -.405, 1.22, 2.26, .055);
  box(white, -.19, 0, -.41, .09, 2.26, .055);
  box(white, .89, 0, -.41, .09, 2.26, .055);
  box(white, .35, 2.16, -.41, 1.20, .10, .055);
  box(white, .35, 0, -.41, 1.20, .17, .055);
  box(white, .35, 1.02, -.41, 1.18, .08, .055);
  box(white, .35, .17, -.41, .065, .85, .055);
  box(whiteD, .07, .24, -.382, .43, .74, .022);
  box(whiteD, .63, .24, -.382, .43, .74, .022);
  box(glassD, .35, 1.10, -.405, 1.02, 1.04, .028);
  box('metal:#85745b', -.13, 1.01, -.36, .055, .14, .03);
  rod('metal:#a18e6d', [-.13, 1.08, -.34], [.06, 1.08, -.34], .018, .018, 6);
  // blue neon coffee-cup outline on left glass (inside plane)
  const nz0 = -.50;
  const neon = (k, pts, r = .012) => { for (let i = 1; i < pts.length; i++) rod(k, [pts[i - 1][0], pts[i - 1][1], nz0], [pts[i][0], pts[i][1], nz0], r, r, 5); };
  neon(glowB, [[-1.07, 1.70], [-.81, 1.70], [-.86, 1.49], [-.94, 1.455], [-1.02, 1.49], [-1.07, 1.70]]);
  neon(glowB, [[-.81, 1.67], [-.735, 1.65], [-.725, 1.57], [-.79, 1.52], [-.86, 1.525]]);
  neon(glowB, [[-1.15, 1.41], [-.94, 1.385], [-.73, 1.41]], .014);
  for (const [sx, h] of [[-1.02, .18], [-.94, .22], [-.86, .17]]) {
    const pts = []; for (let i = 0; i <= 4; i++) pts.push([sx + .012 * sin(i * 1.7 + sx * 8), 1.76 + h * i / 4]);
    neon(glowB, pts, .010);
  }
  // rolled blind above left window inside
  rod('plaster:#e6e0d2', [-1.45, 2.18, -.56], [-.42, 2.18, -.56], .045, .045, 8);

  // ---------------- left wall: portrait collage, frames, sconces ----------------
  const wallL = -2.14;
  const framePortrait = () => {
    const zc = -5.15, y0 = 1.18, y1 = 2.90, wz = 2.06;
    box('wood:#2a2119', wallL, y0, zc, .065, .075, wz);
    box('wood:#2a2119', wallL, y1 - .075, zc, .065, .075, wz);
    box('wood:#2a2119', wallL, y0, zc - wz / 2 + .037, .065, y1 - y0, .075);
    box('wood:#2a2119', wallL, y0, zc + wz / 2 - .037, .065, y1 - y0, .075);
    box('wood:#1d1915', -2.155, y0 + .04, zc, .025, y1 - y0 - .08, wz - .08);
    const cols = 7, rows = 8, iw = (wz - .12) / cols, ih = (y1 - y0 - .14) / rows;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const i = r * cols + c, t = hash(i * 5.3 + 2), u = hash(i * 9.7 + 1);
      const zb = zc + wz / 2 - .06 - c * iw, za = zb - iw + .014;
      const yb = y0 + .07 + r * ih, yt = yb + ih - .014;
      if (u < .07) continue;
      const bgv = t < .42 ? .28 + t * .5 : .62 + t * .32;
      const fgv = bgv > .55 ? .18 + u * .16 : .72 + u * .2;
      const k1 = gray(bgv), k2 = gray(fgv);
      const qx = -2.136;
      quad(k1, [qx, yb, za], [qx, yb, zb], [qx, yt, zb], [qx, yt, za]);
      const mz = (za + zb) / 2, my = (yb + yt) / 2, hw = (zb - za) * .18, hh = (yt - yb) * .16;
      const hy = my + hh * .85;
      quad(k2, [qx + .003, hy - hh, mz - hw], [qx + .003, hy - hh, mz + hw], [qx + .003, hy + hh, mz + hw], [qx + .003, hy + hh, mz - hw]);
      quad(k2, [qx + .003, yb + .012, mz - hw * 1.8], [qx + .003, yb + .012, mz + hw * 1.8], [qx + .003, yb + (yt - yb) * .34, mz + hw * 1.45], [qx + .003, yb + (yt - yb) * .34, mz - hw * 1.45]);
    }
  };
  framePortrait();
  const smallFrame = (zc, yc, wz, hy, seed) => {
    box('wood:#1c1815', wallL, yc - hy / 2, zc, .055, .05, wz);
    box('wood:#1c1815', wallL, yc + hy / 2 - .05, zc, .055, .05, wz);
    box('wood:#1c1815', wallL, yc - hy / 2, zc - wz / 2 + .025, .055, hy, .05);
    box('wood:#1c1815', wallL, yc - hy / 2, zc + wz / 2 - .025, .055, hy, .05);
    box('plaster:#d7d0bf', -2.145, yc - hy / 2 + .05, zc, .02, hy - .10, wz - .10);
    for (let i = 0; i < 5; i++) {
      const z = zc - wz / 2 + .10 + hash(seed + i * 4.1) * (wz - .20);
      const y = yc - hy / 2 + .10 + hash(seed + i * 7.3) * (hy - .24);
      box(i % 2 ? 'plaster:#8a8e7e' : 'plaster:#b3aa91', -2.128, y, z, .01, .03 + hash(seed + i) * .09, .03 + hash(seed + i * 2) * .07);
    }
  };
  smallFrame(-1.48, 1.93, .64, .52, 3); smallFrame(-3.47, 1.94, .64, .54, 8); smallFrame(-6.82, 1.92, .58, .50, 14);
  const sconce = (z, yc, seed) => {
    box('metal:#24211e', -2.13, yc - .16, z, .045, .32, .09);
    rod(iron, [-2.16, yc, z], [-1.88, yc, z], .021, .021, 5);
    rod(iron, [-1.88, yc, z], [-1.88, yc + .17, z], .018, .018, 5);
    rod(iron, [-1.88, yc + .17, z], [-1.82, yc + .17, z], .015, .015, 4);
    ball(glowW, -1.82, yc + .17, z, .055, .07, .055, 7);
    for (let i = 0; i < 4; i++) {
      const a = i * PI / 2;
      rod(iron, [-1.82 + .065 * cos(a), yc + .11, z + .065 * sin(a)], [-1.82 + .04 * cos(a), yc + .25, z + .04 * sin(a)], .006, .006, 4);
    }
  };
  sconce(-2.35, 2.12, 1); sconce(-4.01, 2.46, 2); sconce(-6.34, 2.46, 3); sconce(-7.55, 2.08, 4);

  // ---------------- right wall: chalkboard, menu books, rack, clock, ivy ----------------
  const zc = -5.0, by0 = 1.57, bh = .93, boardW = 1.78;
  box('wood:#94704b', 2.145, by0, zc, .07, .075, boardW);
  box('wood:#94704b', 2.145, by0 + bh - .075, zc, .07, .075, boardW);
  box('wood:#94704b', 2.145, by0, zc - boardW / 2 + .037, .07, bh, .075);
  box('wood:#94704b', 2.145, by0, zc + boardW / 2 - .037, .07, bh, .075);
  box(chalk, 2.15, by0 + .05, zc, .055, bh - .10, boardW - .10);
  sign(2.114, 2.27, zc, 1.44, .18, 'مرنج از ریش و کسم؛', '', 'transparent', '#eee9da', -PI / 2);
  sign(2.114, 2.04, zc, 1.44, .17, 'چشم از آسمان و کسم بردار؛', '', 'transparent', '#eee9da', -PI / 2);
  sign(2.114, 1.82, zc, 1.50, .14, 'که این ساقی به قدر تشنگی پیاله می‌سازد ...', '', 'transparent', '#eee9da', -PI / 2);
  sign(2.112, 1.67, zc + .38, .62, .12, '', '@cafegeram', 'transparent', '#eee9da', -PI / 2);
  // menu book stack on narrow black wire rack (left of board = toward rear)
  const bzc = -6.40;
  for (const z of [bzc - .23, bzc + .23]) rod(iron, [2.14, 1.12, z], [2.14, 2.34, z], .012, .012, 4);
  for (const y of [1.13, 1.58, 2.04, 2.33]) rod(iron, [2.14, y, bzc - .24], [2.14, y, bzc + .24], .011, .011, 4);
  for (let k = 0; k < 5; k++) {
    const y = 1.235 + k * .242, h = .215;
    box(k === 4 ? '#29292c' : '#232326', 2.095 - k * .008, y - h / 2, bzc, .065, h, .43);
    // pale border, title lines and spiral binding
    box('#d8d3c8', 2.059 - k * .008, y - h / 2 + .012, bzc, .012, .012, .39);
    box('#d8d3c8', 2.059 - k * .008, y + h / 2 - .024, bzc, .012, .012, .39);
    for (let j = 0; j < 3; j++) box('#dedad0', 2.057 - k * .008, y + .018 + j * .028, bzc - .025 + (j % 2) * .025, .012, .011, .25 - j * .035);
    box('#e6e1d6', 2.085 - k * .008, y - h / 2, bzc + .218, .07, h, .018);
    for (let j = 0; j < 6; j++) box('#8e8a82', 2.047 - k * .008, y - h / 2 + .02 + j * .032, bzc + .215, .012, .009, .026);
  }
  sign(2.036, 2.203, bzc, .37, .085, 'دوشنبه‌های کافه گرام', 'سال ۱۴۰۱', 'transparent', '#dedad0', -PI / 2);
  sign(2.044, 1.961, bzc, .37, .085, 'دوشنبه‌های کافه گرام', 'سال ۱۴۰۰', 'transparent', '#dedad0', -PI / 2);
  // black iron pipe and wall clock
  const cz = -7.34, cy = 1.84;
  rod(iron, [2.145, 2.94, cz - .18], [2.145, 2.24, cz - .18], .026, .026, 6);
  rod(iron, [2.145, 2.24, cz - .18], [2.145, 2.24, cz - .04], .026, .026, 6);
  rod(iron, [2.145, 2.24, cz - .04], [2.145, 2.06, cz - .04], .026, .026, 6);
  rod(iron, [2.14, cy, cz], [2.035, cy, cz], .175, .155, 12);
  rod('plaster:#aab7a1', [2.045, cy, cz], [2.022, cy, cz], .132, .132, 12);
  rod('metal:#3a3a2f', [2.02, cy, cz], [2.012, cy, cz], .008, .008, 4);
  box(iron, 2.005, cy, cz, .018, .105, .012);
  box(iron, 2.005, cy - .008, cz + .035, .018, .012, .095);
  ball('metal:#b89a5c', 2.0, cy, cz, .023, .023, .02, 6);
  const ivy = (zc, yTop, len, seed) => {
    const x = 2.115;
    rod(leafC, [x, yTop, zc], [x, yTop - len, zc + .04 * sin(seed)], .014, .009, 4);
    for (let i = 0; i < 15; i++) {
      const t = i / 14, yy = yTop - .05 - len * t, zz = zc + .07 * sin(seed + i * 1.7);
      const w = .045 + .02 * hash(seed + i * 3), h = .055 + .025 * hash(seed + i * 5);
      quad(i % 3 ? leafA : i % 3 === 1 ? leafB : leafC,
        [x - .02, yy - h, zz], [x - .065, yy, zz + w], [x - .02, yy + h, zz + w * .35], [x + .01, yy, zz - w * .25]);
    }
  };
  ivy(-6.52, 2.94, .68, 2); ivy(-7.52, 2.90, .72, 9); ivy(-3.92, 2.95, .52, 5);

  // ---------------- ceiling duct, AC, pendants ----------------
  const ductK = 'metal:#a7aeaa', ductD = 'metal:#747b78';
  rod(ductK, [1.16, 2.80, -7.1], [1.16, 2.80, -1.55], .145, .145, 10);
  ball(ductK, 1.16, 2.90, -1.55, .155, .155, .155, 8);
  rod(ductK, [1.16, 2.90, -1.55], [1.16, 3.04, -1.55], .135, .135, 10);
  for (let z = -6.8; z < -1.7; z += .44) rod(ductD, [1.16, 2.80, z], [1.16, 2.80, z + .025], .151, .151, 10);
  for (const z of [-2.0, -3.1, -4.2, -5.3, -6.4]) {
    disc(ductD, 1.16, z, 2.635, .105, .105, .022, 12);
    disc(iron, 1.16, z, 2.625, .062, .062, .01, 10);
  }
  box(cream, .35, 2.53, -.59, .76, .25, .19);
  box(whiteD, .35, 2.52, -.585, .68, .025, .016);
  box(steel, .65, 2.55, -.49, .04, .04, .02);
  const pendant = (x, z, yb, seed) => {
    disc('metal:#2a2825', x, z, H - .02, .036, .036, .02, 8);
    rod(black, [x, H - .01, z], [x, yb + .21, z], .006, .006, 4);
    lathe(black, x, z, yb, [[.168, 0], [.17, .014], [.155, .028], [.060, .14], [.034, .185], [.018, .212]], 10);
    lathe('plaster:#f0e8d4', x, z, yb + .018, [[.145, 0], [.050, .118], [.032, .155]], 8);
    ball(glowW, x, yb + .092, z, .038, .05, .038, 5);
    rod(iron, [x, yb + .085, z], [x, yb + .155, z], .018, .022, 5);
  };
  pendant(-1.45, -1.55, 2.20, 1); pendant(1.62, -1.55, 2.27, 2);
  pendant(-1.45, -3.12, 2.03, 3); pendant(-.36, -2.34, 2.13, 4);
  pendant(1.62, -3.15, 2.25, 5); pendant(-1.45, -4.82, 2.05, 6);
  pendant(1.62, -4.84, 2.09, 7); pendant(-.36, -4.0, 2.20, 8);
  pendant(-.36, -5.7, 2.22, 9); pendant(.62, -7.54, 2.13, 10);

  // ---------------- tables, gingham cloths, place cards, drinks ----------------
  const bw = ['fabric:#202225', 'fabric:#ece8dc', 'fabric:#7e8185'];
  const gw = ['fabric:#24574b', 'fabric:#e6e6d8', 'fabric:#6f9486'];
  for (const [x, z, w, d, dirs, green, seed] of tableDefs) {
    const c = green ? gw : bw;
    for (const sx of [-1, 1]) for (const sz of [-1, 1])
      box('metal:#211f1d', x + sx * (w / 2 - .085), 0, z + sz * (d / 2 - .085), .034, .705, .034);
    box('metal:#2a2622', x, .68, z, w - .10, .035, d - .10);
    box('fabric:#27282a', x, .72, z, w - .015, .038, d - .015);
    const nx = Math.max(6, round(w / .102)), nz = Math.max(6, round(d / .102));
    const cw = w / nx, cd = d / nz, yt = .761;
    for (let ix = 0; ix < nx; ix++) for (let iz = 0; iz < nz; iz++) {
      const k = (ix % 2 && iz % 2) ? c[0] : ((ix % 2 || iz % 2) ? c[2] : c[1]);
      const x0 = x - w / 2 + ix * cw, x1 = x0 + cw, z0 = z - d / 2 + iz * cd, z1 = z0 + cd;
      quad(k, [x0, yt, z1], [x1, yt, z1], [x1, yt, z0], [x0, yt, z0]);
    }
    const rows = 2, dh = .075;
    for (const s of [-1, 1]) {
      for (let iz = 0; iz < nz; iz++) for (let r = 0; r < rows; r++) {
        const k = (iz % 2 && r % 2) ? c[0] : ((iz % 2 || r % 2) ? c[2] : c[1]);
        const xp = x + s * (w / 2 + .008), z0 = z - d / 2 + iz * cd, z1 = z0 + cd, y1 = yt - r * dh, y0 = y1 - dh;
        quad(k, [xp, y0, z1], [xp, y0, z0], [xp, y1, z0], [xp, y1, z1]);
      }
      for (let ix = 0; ix < nx; ix++) for (let r = 0; r < rows; r++) {
        const k = (ix % 2 && r % 2) ? c[0] : ((ix % 2 || r % 2) ? c[2] : c[1]);
        const zp = z + s * (d / 2 + .008), x0 = x - w / 2 + ix * cw, x1 = x0 + cw, y1 = yt - r * dh, y0 = y1 - dh;
        quad(k, [x0, y0, zp], [x1, y0, zp], [x1, y1, zp], [x0, y1, zp]);
      }
    }
    // folded white paper place cards on the cloth
    for (let j = 0; j < 2; j++) {
      const px = x + (hash(seed * 5 + j * 3.7) - .5) * (w - .25);
      const pz = z + (hash(seed * 7 + j * 4.9) - .5) * (d - .25);
      box('#eeeade', px, yt + .002, pz, .16, .008, .10);
      rod('#d7d1c3', [px, yt + .012, pz - .04], [px, yt + .062, pz - .04], .005, .005, 4);
      box('#f3f0e6', px, yt + .015, pz - .04, .15, .052, .006);
    }
  }
  // two pink drinks with straws on the foreground center table
  const tx = -.42, tz = -5.70;
  box('#f4f1e8', tx + .11, .762, tz - .03, .26, .012, .18);
  for (const [dx, dz, sc] of [[.04, -.01, 1], [.18, -.05, .92]]) {
    lathe(glass, tx + dx, tz + dz, .772, [[0, 0], [.044 * sc, 0], [.05 * sc, .02], [.047 * sc, .115], [.052 * sc, .12], [.046 * sc, .128]], 10);
    lathe('fabric:#ec8da4', tx + dx, tz + dz, .782, [[0, 0], [.039 * sc, 0], [.041 * sc, .082], [0, .082]], 10);
    rod('wood:#e8c45a', [tx + dx + .01, .80, tz + dz], [tx + dx + .035, 1.03, tz + dz - .03], .007, .007, 4);
  }
  box('#f4f1e8', tx + .12, .775, tz - .04, .07, .01, .05);

  // ---------------- bentwood chairs ----------------
  const chair = (cx, cz, fx, fz) => {
    const rx = -fz, rz = fx;
    const pt = (r, f, y) => [cx + rx * r + fx * f, y, cz + rz * r + fz * f];
    disc(chairW, cx, cz, .425, .185, .185, .055, 10);
    disc(chairD, cx, cz, .41, .192, .192, .02, 10);
    const legBot = [[-.17, .16], [.17, .16], [.17, -.16], [-.17, -.16]];
    const legTop = [[-.14, .13], [.14, .13], [.14, -.13], [-.14, -.13]];
    for (let i = 0; i < 4; i++) {
      rod(chairD, pt(legTop[i][0], legTop[i][1], .43), pt(legBot[i][0], legBot[i][1], .018), .019, .015, 4);
    }
    for (let i = 0; i < 4; i++) {
      const a = legBot[i], b = legBot[(i + 1) % 4];
      rod(chairD, pt(a[0] * .93, a[1] * .93, .19), pt(b[0] * .93, b[1] * .93, .19), .012, .012, 3);
    }
    rod(chairW, pt(-.14, -.145, .44), pt(-.185, -.225, .87), .022, .018, 4);
    rod(chairW, pt(.14, -.145, .44), pt(.185, -.225, .87), .022, .018, 4);
    const top = [[-.185, -.225, .86], [-.10, -.255, .925], [0, -.268, .945], [.10, -.255, .925], [.185, -.225, .86]];
    for (let i = 1; i < top.length; i++) rod(chairW, pt(...top[i - 1]), pt(...top[i]), .023, .022, 4);
    const low = [[-.145, -.185, .655], [-.07, -.218, .695], [0, -.228, .71], [.07, -.218, .695], [.145, -.185, .655]];
    for (let i = 1; i < low.length; i++) rod(chairW, pt(...low[i - 1]), pt(...low[i]), .016, .016, 3);
  };
  const chairDirs = { E: [-1, 0], W: [1, 0], N: [0, -1], S: [0, 1] };
  for (const [x, z, w, d, dirs] of tableDefs) {
    for (const ch of dirs) {
      const [fx, fz] = chairDirs[ch];
      let cx = x, cz = z;
      if (ch === 'E') cx = x + w / 2 + .20;
      if (ch === 'W') cx = x - w / 2 - .20;
      if (ch === 'N') cz = z + d / 2 + .20;
      if (ch === 'S') cz = z - d / 2 - .20;
      chair(cx, cz, fx, fz);
    }
  }

  // ---------------- window-side interior planter & remaining details ----------------
  box(white, -1.66, 0, -.72, .56, .28, .30);
  box(whiteD, -1.66, .28, -.72, .50, .08, .24);
  box('fabric:#3b2c21', -1.66, .35, -.72, .42, .015, .17);
  for (let i = 0; i < 9; i++) {
    const px = -1.66 + (hash(i * 4.3 + 2) - .5) * .34, pz = -.72 + (hash(i * 8.9) - .5) * .12;
    const yy = .46 + hash(i * 2.7) * .33;
    quad(i % 2 ? leafA : leafB, [px - .045, yy - .11, pz], [px, yy + .08, pz + .02], [px + .05, yy + .04, pz], [px, yy - .11, pz - .02]);
    if (i % 3 === 0) ball(leafC, px, .45 + hash(i) * .12, pz, .05, .045, .05, 5);
  }
  // threshold strip at the doorway
  box('metal:#8a7d66', .35, 0, -.455, 1.20, .012, .055);
}
