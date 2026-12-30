// CafeYab: cafe-mehraban-tehran (gallery: -1 interior corner, base entrance,
// -3 game wall, -4 woven-brick table, -5 blue mosaic drink). Verified against
// the Enghelab/Namejoo address, coordinates and Emam Reza cultural complex.
export const venue = {
  name: 'Mehraban Cafe', fa: 'کافه مهربان',
  photos: ['https://www.cafeyab.com/guide/cafe-mehraban-tehran'],
  observed: 'Mehraban Cafe, Enghelab St before Pol-e Choobi at Namejoo (Gorgan) St, Emam Reza cultural complex, Tehran; CafeYab pin 35.7020646,51.4409555 is ~15 m from the roster point. Photos show a taupe corner room with five staggered wood-framed lit niches holding blue glass lamps, a lidded urn, a dark teal compote and a blue rooster; a round walnut table with a woven rope apron and two woven barrel chairs with plum leather bases; a glass entrance door with horizontal blinds in a turquoise frame beside glazed relief brick and potted plants; a dark stacked-wood relief wall with turquoise glass inserts, wall TV and low square game table; and a blue Persian floral tile panel with a peach drink and white birdcage.',
  estimated: 'Photo set is from the CafeYab listing. The relation between the photographed entrance, niche corner, game wall and tile table is inferred as one compact room; unseen facade to the right, the opened glass door leaf, exact dimensions, ceiling and all rear/side extents are estimated. Colors and counts follow the five low-resolution gallery photos.',
  width: 7.2, depth: 8, entry: -1.61, eye: [.35, -2.35, -.075], aim: [-2.15, -6.5],
  solids: [
    [-3.53, -4, .08, 4.05], [3.53, -4, .08, 4.05], [0, -7.86, 3.6, .15],
    [-2.96, -.08, .65, .08], [1.32, -.08, 2.30, .08],
    [-2.22, -.64, .07, .64],
    [-2.25, -6.45, .56, .56], [-2.93, -5.58, .34, .34], [-1.48, -5.72, .34, .34],
    [2.55, -2.15, .36, .33], [2.38, -5.65, .55, .55],
    [-.20, .55, .45, .38],
  ],
};

const { sin, cos, PI, abs } = Math;
const leafCols = ['#3e5c29', '#5c7d33', '#78943f', '#2f4c22', '#8aa34c'];

export function draw(b, sign) {
  const box = b.box.bind(b), q = b.quad.bind(b), floor = b.floor.bind(b);
  const rod = (k, a, c, r, e = r, n = 6) => b.rod(k, a, c, r, e, n);
  const lathe = (k, x, z, y, p, n = 16) => b.lathe(k, x, z, y, p, n);
  const disc = (k, x, z, y, a, c, h, n = 16) => b.disc(k, x, z, y, a, c, h, n);
  const ball = (k, x, y, z, a, c = a, d = a, n = 8) => b.ball(k, x, y, z, a, c, d, n);
  const taupe = 'plaster:#a59e8d', wall2 = 'plaster:#aaa493', cream = 'plaster:#e9dfc8', frame = 'wood:#74513a';
  const turq = 'metal:#238f92', floorK = 'tile:#d4ccbb', ceiling = 'plaster:#8a8275', wood = 'wood:#835733';
  const H = 3.12, zBack = -7.72;

  // Floor slab, glossy tiled floor, plaster shell.
  box('concrete:#564f45', 0, -.16, -4, 7.2, .14, 8);
  floor(floorK, 0, -3.96, 7, 7.72, 0);
  for (const [x, z, w, d] of [[-.1, -2.9, 1.5, .16], [-1.3, -5.9, .72, 1.15], [.5, -4.8, .45, .65]])
    floor('tile:#e9e2d3', x, z, w, d, .002);
  box(ceiling, 0, H, -4, 7.2, .1, 8);
  box(taupe, -3.53, 0, -4, .14, H, 8);
  box(taupe, 3.53, 0, -4, .14, H, 8);
  // Recessed warm downlights.
  for (const [x, z] of [[-1.9, -5.6], [.4, -4.1], [1.9, -6.1], [-.3, -1.2]]) {
    lathe('metal:#b6b0a3', x, z, H - .014, [[.07, 0], [.085, .014], [0, .014]], 12);
    disc('glow:#ffe8b8', x, z, H - .025, .058, .058, .012, 12);
  }
  // Small wall switch on the plain left wall.
  box('metal:#c2bdb1', -3.445, .56, -5.5, .022, .105, .105);
  q('metal:#77746c', [-3.432, .585, -5.52], [-3.432, .585, -5.48], [-3.432, .635, -5.48], [-3.432, .635, -5.52]);

  // Back wall with five real recessed niches.
  const holes = [
    { x0: -3.00, x1: -2.25, y0: 2.12, y1: 2.78 },
    { x0: -2.98, x1: -2.23, y0: 1.25, y1: 1.86 },
    { x0: -1.96, x1: -1.26, y0: 1.02, y1: 2.82 },
    { x0: -.42, x1: .88, y0: 2.00, y1: 2.64 },
    { x0: -.45, x1: .90, y0: 1.13, y1: 1.86 },
  ];
  const xs = [-3.46, 3.46, ...holes.flatMap(h => [h.x0, h.x1])].sort((a, c) => a - c)
    .filter((v, i, a) => i === 0 || abs(v - a[i - 1]) > 1e-5);
  for (let i = 1; i < xs.length; i++) {
    const a = xs[i - 1], c = xs[i], mid = (a + c) / 2;
    const active = holes.filter(h => mid > h.x0 && mid < h.x1).sort((p, r) => p.y0 - r.y0);
    let y = 0;
    for (const h of active) {
      if (h.y0 > y + 1e-4) box(wall2, mid, y, -7.86, c - a, h.y0 - y, .28);
      y = h.y1;
    }
    if (y < H) box(wall2, mid, y, -7.86, c - a, H - y, .28);
  }
  for (const h of holes) {
    const cx = (h.x0 + h.x1) / 2, w = h.x1 - h.x0, dh = h.y1 - h.y0, zf = zBack, zb = -7.996;
    q(cream, [h.x0, h.y0, zb], [h.x1, h.y0, zb], [h.x1, h.y1, zb], [h.x0, h.y1, zb]);
    q('plaster:#dfd4bb', [h.x0 + .004, h.y0, zf], [h.x0 + .004, h.y0, zb], [h.x0 + .004, h.y1, zb], [h.x0 + .004, h.y1, zf]);
    q('plaster:#dfd4bb', [h.x1 - .004, h.y0, zf], [h.x1 - .004, h.y0, zb], [h.x1 - .004, h.y1, zb], [h.x1 - .004, h.y1, zf]);
    q('plaster:#e6dcc5', [h.x0, h.y0 + .004, zf], [h.x1, h.y0 + .004, zf], [h.x1, h.y0 + .004, zb], [h.x0, h.y0 + .004, zb]);
    q('plaster:#d8cdb5', [h.x0, h.y1 - .004, zf], [h.x1, h.y1 - .004, zf], [h.x1, h.y1 - .004, zb], [h.x0, h.y1 - .004, zb]);
    box('glow:#ffe3ab', cx, h.y1 - .045, -7.82, w - .05, .018, .07);
    box(frame, cx, h.y1, -7.705, w + .11, .055, .07);
    box('wood:#6a4933', cx, h.y0 - .055, -7.705, w + .11, .055, .07);
    box(frame, h.x0 - .0275, h.y0, -7.705, .055, dh, .07);
    box('wood:#7c5840', h.x1 + .0275, h.y0, -7.705, .055, dh, .07);
    for (let i = 0; i < 5; i++) {
      const px = h.x0 + .06 + ((i * 37 + h.y0 * 19) % 10) / 10 * (w - .12);
      ball('#e7e0d1', px, h.y0 + .012, -7.78 - (i % 3) * .03, .018, .009, .015, 5);
    }
  }
  // Niche 1: blue patterned lidded urn on foot.
  const urnX = -2.625, urnZ = -7.87, urnY = 2.12;
  lathe('tile:#2c6c99', urnX, urnZ, urnY, [[0, 0], [.075, 0], [.085, .018], [.06, .045], [.04, .07], [.045, .105], [.095, .145], [.135, .225], [.14, .285], [.115, .31], [.06, .325], [0, .33]], 16);
  lathe('tile:#e8dfd0', urnX, urnZ, urnY + .135, [[.13, 0], [.147, .035], [.14, .065], [.09, .085]], 14);
  lathe('tile:#d9b45e', urnX, urnZ, urnY + .215, [[.146, 0], [.151, .02], [.146, .04]], 14);
  lathe('tile:#8d2f3f', urnX, urnZ, urnY + .23, [[.14, 0], [.142, .015], [.137, .03]], 14);
  lathe('#e9e2d6', urnX, urnZ, urnY + .325, [[.067, 0], [.095, .03], [.075, .065], [.032, .085], [.018, .11], [0, .125]], 12);
  ball('tile:#d6b05b', urnX, urnY + .455, urnZ, .018, .02, .018, 6);
  for (let i = 0; i < 8; i++) {
    const a = i * PI / 4, u = cos(a) * .137, v = sin(a) * .137;
    ball('#ecdfc3', urnX + u, urnY + .205, urnZ + v, .016, .023, .014, 5);
  }
  // Niche 2: blue kerosene lamp with glass chimney.
  function oilLamp(x, z, y, s) {
    lathe('tile:#2a6d9b', x, z, y, [[0, 0], [.072 * s, 0], [.082 * s, .019], [.05 * s, .04], [.036 * s, .065], [.055 * s, .092], [.088 * s, .14], [.08 * s, .175], [.05 * s, .185], [.032 * s, .2], [.03 * s, .225 * s + .02], [0, .225 * s + .02]], 14);
    lathe('metal:#b8b2a5', x, z, y + .235 * s, [[.032 * s, 0], [.043 * s, .025], [.035 * s, .05]], 10);
    lathe('glass:#deebec', x, z, y + .26 * s, [[.036 * s, 0], [.054 * s, .035], [.05 * s, .11], [.033 * s, .18], [.03 * s, .205], [0, .205]], 12);
    ball('glow:#ffe9b5', x, y + .34 * s, z, .015 * s, .028 * s, .015 * s, 6);
  }
  oilLamp(-2.605, -7.87, 1.25, 1);
  // Niche 3: tall niche with dark teal footed compote.
  const tx = -1.61, tz = -7.88, ty = 1.04;
  lathe('tile:#1a5a56', tx, tz, ty, [[0, 0], [.1, 0], [.108, .025], [.065, .05], [.034, .075], [.031, .17], [.05, .19], [.032, .215], [.031, .29], [.058, .315], [.072, .345], [.118, .375], [.158, .43], [.182, .50], [.19, .55], [.172, .552], [.152, .52], [.112, .43], [.06, .35], [0, .33]], 16);
  rod('tile:#1a5a56', [tx - .105, ty + .245, tz], [tx + .105, ty + .245, tz], .018, .022, 7);
  ball('tile:#1a5a56', tx - .11, ty + .245, tz, .027, .027, .027, 6);
  ball('tile:#1a5a56', tx + .11, ty + .245, tz, .027, .027, .027, 6);
  // Niche 4: blue ceramic rooster.
  const bx = .46, bz = -7.88, by = 2.01;
  ball('tile:#1e5d93', bx, by + .165, bz, .13, .09, .07, 12);
  ball('tile:#2c76ae', bx + .105, by + .245, bz, .058, .06, .048, 9);
  ball('#b5303a', bx + .12, by + .30, bz, .024, .03, .032, 6);
  rod('metal:#d9a441', [bx + .155, by + .245, bz], [bx + .205, by + .235, bz], .013, .003, 6);
  ball('#efe7d6', bx + .145, by + .255, bz + .025, .012, .012, .012, 5);
  ball('tile:#3c86bf', bx + .015, by + .17, bz - .045, .085, .055, .03, 8);
  for (let i = 0; i < 5; i++) {
    const a = -.72 + i * .32, r = .19;
    q(['#1f5d92', '#9b2f3e', '#e0a63f', '#2b7ca8'][i % 4], [bx - .07, by + .21, bz], [bx - .07 - cos(a) * r, by + .21 - sin(a) * r + .08, bz + .006], [bx - .09 - cos(a) * r, by + .21 - sin(a) * r + .17, bz + .006], [bx - .1, by + .26, bz]);
  }
  rod('#3a2a22', [bx + .01, by + .085, bz - .02], [bx + .01, by, bz - .02], .011, .014, 5);
  rod('#3a2a22', [bx - .03, by + .085, bz + .02], [bx - .03, by, bz + .02], .011, .014, 5);
  // Niche 5: taller blue lamp.
  oilLamp(.36, -7.87, 1.13, 1.14);

  // Round walnut table with woven rope apron, rope-wrapped rim and mixed supports.
  const T = { x: -2.25, z: -6.45 };
  lathe('wood:#8a5a34', T.x, T.z, .714, [[0, 0], [.54, 0], [.585, .012], [.59, .026], [.582, .043], [.55, .05], [.3, .05], [0, .05]], 32);
  lathe('fabric:#c4a66c', T.x, T.z, .62, [[.58, 0], [.596, .01], [.6, .095], [.588, .095]], 32);
  for (const [y, r, k] of [[.632, .603, 'fabric:#d0b47e'], [.665, .605, 'fabric:#b3945d'], [.698, .603, 'fabric:#cdb17c']])
    lathe(k, T.x, T.z, y, [[r, 0], [r + .006, .008], [r, .016]], 28);
  for (let i = 0; i < 40; i++) {
    const a = i * PI / 20, a2 = a + .035;
    q(i % 2 ? 'fabric:#d3b883' : 'fabric:#ad8f59', [T.x + cos(a) * .601, .628, T.z + sin(a) * .601], [T.x + cos(a2) * .601, .628, T.z + sin(a2) * .601], [T.x + cos(a2) * .601, .712, T.z + sin(a2) * .601], [T.x + cos(a) * .601, .712, T.z + sin(a) * .601]);
  }
  for (const a of [PI / 4, 3 * PI / 4, 5 * PI / 4, 7 * PI / 4]) {
    const lx = T.x + cos(a) * .4, lz = T.z + sin(a) * .4;
    rod('wood:#583725', [lx, 0, lz], [T.x + cos(a) * .44, .62, T.z + sin(a) * .44], .025, .032, 7);
  }
  rod('metal:#b9b5a8', [T.x, 0, T.z], [T.x, .63, T.z], .028, .024, 8);
  disc('metal:#b9b5a8', T.x, T.z, 0, .07, .07, .012, 10);
  // Tray and cup on the tabletop.
  box('wood:#4b3025', T.x - .09, .764, T.z + .12, .19, .032, .105);
  q('#c33f53', [T.x - .15, .798, T.z + .08], [T.x - .03, .798, T.z + .08], [T.x - .03, .798, T.z + .16], [T.x - .15, .798, T.z + .16]);
  box('#efe5d2', T.x - .14, .796, T.z + .12, .03, .006, .065);
  lathe('wood:#5c3324', T.x + .08, T.z + .10, .764, [[.04, 0], [.041, .068], [.036, .072], [0, .072]], 12);
  disc('#2c1b16', T.x + .08, T.z + .10, .831, .032, .032, .005, 10);

  // Woven barrel chairs with plum leather bases and splayed wood legs.
  function chair(cx, cz, facingX, facingZ) {
    const dx = facingX - cx, dz = facingZ - cz, L = Math.hypot(dx, dz);
    const fx = dx / L, fz = dz / L, rx = fz, rz = -fx;
    const p = (u, v, y) => [cx + u * rx + v * fx, y, cz + u * rz + v * fz];
    const R = .34, Ri = .30, A = 2.02, N = 12, Y0 = .405;
    lathe('fabric:#3c2934', cx, cz, .31, [[.295, 0], [.34, .025], [.348, .115], [.335, .145], [0, .145]], 20);
    disc('fabric:#bfa16a', cx, cz, .44, .298, .298, .025, 20);
    // Woven seat concentric rings read as braided fibres.
    for (const r of [.10, .18, .25]) lathe('fabric:#c8ab73', cx, cz, .462, [[r, 0], [r + .008, .005], [r, .009]], 18);
    const yTop = a => .835 - .175 * Math.pow(abs(a) / A, 2.1);
    for (let i = 0; i < N; i++) {
      const a0 = -A + 2 * A * i / N, a1 = -A + 2 * A * (i + 1) / N;
      const yt0 = yTop(a0), yt1 = yTop(a1);
      for (let j = 0; j < 5; j++) {
        const f0 = j / 5, f1 = (j + 1) / 5;
        const o0 = Y0 + (yt0 - Y0) * f0, o1 = Y0 + (yt0 - Y0) * f1;
        const i0 = Y0 + (yt0 - Y0) * f0, i1 = Y0 + (yt0 - Y0) * f1;
        const oc = ['fabric:#c9ac74', 'fabric:#b99b64', 'fabric:#d0b57f', 'fabric:#b0915a'][(i + j) % 4];
        const ic = ['fabric:#cdb17b', 'fabric:#bfa26b', 'fabric:#d4b985', 'fabric:#b59760'][(i + j) % 4];
        q(oc, p(R * sin(a0), -R * cos(a0), o0), p(R * sin(a1), -R * cos(a1), o0), p(R * sin(a1), -R * cos(a1), o1), p(R * sin(a0), -R * cos(a0), o1));
        q(ic, p(Ri * sin(a0), -Ri * cos(a0), i0), p(Ri * sin(a1), -Ri * cos(a1), i0), p(Ri * sin(a1), -Ri * cos(a1), i1), p(Ri * sin(a0), -Ri * cos(a0), i1));
      }
      rod('fabric:#cdb27b', p(0.32 * sin(a0), -0.32 * cos(a0), yt0), p(0.32 * sin(a1), -0.32 * cos(a1), yt1), .024, .024, 6);
      for (let j = 1; j < 5; j++) {
        const f = j / 5, yy = Y0 + (yt0 - Y0) * f, yy1 = Y0 + (yt1 - Y0) * f;
        rod(j % 2 ? 'fabric:#d4ba85' : 'fabric:#ad8f59', p(.342 * sin(a0), -.342 * cos(a0), yy), p(.342 * sin(a1), -.342 * cos(a1), yy1), .008, .008, 4);
      }
    }
    for (const s of [-1, 1]) for (const f of [-1, 1]) {
      const u = s * .215, v = f * .175;
      const top = p(u, v, .34), bot = p(u + s * .045, v + f * .04, 0);
      rod('wood:#7e5536', bot, top, .02, .028, 6);
    }
  }
  chair(-2.93, -5.58, T.x, T.z);
  chair(-1.48, -5.72, T.x, T.z);

  // ----- Photographed threshold: turquoise glazed door, brick relief and plants -----
  const brick = 'brick:#644331';
  box('concrete:#c4bdae', -1.61, -.115, .46, 2.35, .10, .98);
  box('stone:#d6d0c2', -1.61, -.015, .96, 2.35, .035, .08);
  // Relief clay-brick wall left of the door.
  box(brick, -3.02, 0, -.08, 1.16, 3.0, .16);
  for (let r = 0; r < 22; r++) for (let c = 0; c < 6; c++) {
    const bw = .17, bh = .12, x = -3.56 + c * .185 + (r % 2) * .06, y = .06 + r * .132;
    if (x + bw > -2.42) continue;
    box(['brick:#6d4936', 'brick:#593b2b', 'tile:#72503c', 'brick:#7a553f'][(r * 3 + c * 5) % 4], x + bw / 2, y, .025 + ((r + c) % 3) * .012, bw, bh, .075 + ((r * 2 + c) % 3) * .018);
  }
  // Rough travertine-like door jamb strip.
  box('tile:#c5a17e', -2.40, 0, -.09, .08, 2.62, .17);
  for (let i = 0; i < 15; i++) box(i % 2 ? 'tile:#b58e6b' : 'tile:#d0ad88', -2.40, .02 + i * .17, -.012, .078, .155, .018);
  // Turquoise painted steel frame and wooden eave.
  box(turq, -2.325, 0, -.08, .07, 2.46, .16);
  box(turq, -.895, 0, -.08, .07, 2.46, .16);
  box(turq, -1.61, 2.42, -.06, 1.57, .13, .19);
  box('wood:#7a4b31', -1.61, 2.55, .06, 1.72, .10, .42);
  box('metal:#1c8b8c', -1.61, 2.53, .05, 1.66, .025, .38);
  box('metal:#c7c9c3', -1.61, 0, -.09, 1.36, .026, .17);
  for (let i = 0; i < 6; i++) box('metal:#aeb2ad', -2.22 + i * .22, .024, -.015, .18, .012, .04);
  // Door leaf swung inward (near-perpendicular so the 1.2 m opening stays clear).
  const ang = -1.50, dx = cos(ang), dz = sin(ang), nx = -sin(ang), nz = cos(ang), hx = -2.285, hz = -.10;
  const P = (u, v, off = 0) => [hx + u * dx + off * nx, .035 + v, hz + u * dz + off * nz];
  const dq = (k, u0, v0, u1, v1, off = .012) => q(k, P(u0, v0, off), P(u1, v0, off), P(u1, v1, off), P(u0, v1, off));
  dq('glass:#86a5b0', .035, .04, 1.225, 2.30, .004);
  dq('metal:#cdd5d2', 0, 0, .04, 2.32); dq('metal:#cdd5d2', 1.22, 0, 1.26, 2.32);
  dq('metal:#cdd5d2', 0, 2.28, 1.26, 2.32); dq('metal:#cdd5d2', 0, 0, 1.26, .055);
  dq('metal:#bcc5c2', 0, 1.02, 1.26, 1.06);
  for (let i = 0; i < 30; i++) {
    const v = .16 + i * .071;
    const c = v > 1.3 ? (i % 3 ? 'metal:#e6e3d9' : 'metal:#b9c6cb') : (i % 2 ? 'metal:#a8b7c4' : 'metal:#d9e0dd');
    dq(c, .045, v, 1.215, v + .043, .016);
    if (i % 5 === 1 && v > 1.3) dq('metal:#6f858e', .04, v + .018, 1.22, v + .026, .018);
  }
  dq('metal:#9aa6a5', .04, .06, 1.21, .15, .017);
  rod('metal:#c4c9c6', P(1.10, 1.06, .02), P(1.10, 1.06, .08), .014, .018, 7);
  ball('metal:#b8bfbc', ...P(1.08, 1.06, .095), .027, .027, .027, 7);
  for (const v of [.28, 1.2, 2.12]) rod('metal:#8d9794', P(0, v, -.015), P(0, v, .02), .012, .012, 6);
  // Doormat with fringe.
  box('fabric:#66635d', -1.61, -.002, .48, 1.05, .018, .64);
  box('fabric:#76736b', -1.61, .014, .48, .99, .006, .58);
  for (const s of [-1, 1]) for (let i = 0; i < 14; i++)
    box('fabric:#7a7770', -2.11 + i * .077, .002, .48 + s * .345, .02, .007, .055);

  // Leaf helper used by all plants.
  function leaf(k, x, y, z, a, len, rise, droop, w) {
    const ux = cos(a), uz = sin(a), sx = -uz * w, sz = ux * w;
    const mx = x + ux * len * .55, mz = z + uz * len * .55, my = y + rise * .72 + droop;
    const tx = x + ux * len, tz = z + uz * len, ty = y + rise * .25 + droop * 1.5;
    q(k, [x - sx * .25, y, z - sz * .25], [x + sx * .25, y, z + sz * .25], [mx + sx, my, mz + sz], [mx - sx, my, mz - sz]);
    q(k, [mx - sx, my, mz - sz], [mx + sx, my, mz + sz], [tx + sx * .1, ty, tz + sz * .1], [tx - sx * .1, ty, tz - sz * .1]);
  }
  // Tall dracaena left of the entrance.
  lathe('metal:#3f4843', -2.98, .20, -.015, [[.10, 0], [.135, .2], [.12, .24], [.09, .23]], 12);
  disc('#3b2c20', -2.98, .20, .205, .095, .095, .015, 10);
  for (const [ex, ez, ey] of [[-2.92, .12, 1.72], [-3.12, .16, 1.28], [-2.82, .25, 1.42]]) {
    rod('wood:#6d4c34', [-2.98, .22, .20], [ex, ey, ez], .022, .013, 6);
    const n = ey > 1.5 ? 17 : 9;
    for (let i = 0; i < n; i++) {
      const a = -0.5 + i * 2.399, l = .42 + ((i * 7) % 5) * .055;
      leaf(leafCols[i % 5], ex, ey - (i % 4) * .055, ez, a, l, .18 - (i % 3) * .07, -.14 - (i % 2) * .08, .05 + (i % 3) * .008);
    }
  }
  // Two small pots at the jamb: mustard ribbed pot and white pot with jade plant.
  lathe('metal:#c28d2e', -2.61, .15, -.015, [[.075, 0], [.102, .09], [.108, .135], [.09, .13]], 12);
  disc('#3b2c20', -2.61, .15, .105, .085, .085, .012, 10);
  for (let i = 0; i < 13; i++) {
    const a = i * 2.399, r = .03 + (i % 3) * .035;
    leaf(leafCols[i % 5], -2.61 + cos(a) * r, .115 + (i % 2) * .025, .15 + sin(a) * r, a, .14 + (i % 3) * .04, .05 + (i % 2) * .06, -.035, .033);
  }
  disc('tile:#2b999b', -2.36, .13, -.015, .115, .115, .018, 14);
  lathe('metal:#e7e4da', -2.36, .13, -.002, [[.08, 0], [.102, .155], [.095, .18], [.084, .17]], 12);
  disc('#3c2c21', -2.36, .13, .165, .08, .08, .012, 10);
  for (let i = 0; i < 16; i++) {
    const a = i * 2.399, r = .025 + (i % 4) * .026, yy = .20 + (i % 3) * .055;
    leaf(leafCols[(i + 1) % 5], -2.36 + cos(a) * r, yy, .13 + sin(a) * r, a, .09 + (i % 3) * .025, .035, -.02, .041);
  }
  // Blue wheelbarrow planter right of the door.
  const wx = -.22, wz = .54;
  const top = [[-.54, .62, .28], [.10, .62, .28], [.10, .62, .80], [-.54, .62, .80]];
  const bot = [[-.47, .34, .40], [.03, .34, .40], [.03, .34, .68], [-.47, .34, .68]];
  for (let i = 0; i < 4; i++) q('metal:#205d7a', bot[i], bot[(i + 1) % 4], top[(i + 1) % 4], top[i]);
  q('metal:#1d536d', top[0], top[1], top[2], top[3]);
  floor('#3a2a1f', wx, wz, .45, .32, .605);
  rod('metal:#272b2b', [wx - .04, .17, .89], [wx + .04, .17, .89], .15, .15, 16);
  rod('metal:#8a8c87', [wx - .06, .17, .89], [wx + .06, .17, .89], .052, .052, 10);
  rod('metal:#7d6a55', [wx + .24, .51, .33], [wx + .34, .62, -.02], .02, .024, 6);
  rod('metal:#7d6a55', [wx + .02, .51, .33], [wx + .12, .62, -.02], .02, .024, 6);
  for (let i = 0; i < 19; i++) {
    const a = -1.3 + i * 2.4, rr0 = .04 + (i % 4) * .055;
    leaf(leafCols[i % 5], wx + cos(a) * rr0, .615 + (i % 3) * .045, wz + sin(a) * rr0 * .8, a, .18 + (i % 3) * .05, .10 - (i % 2) * .07, -.06, .04);
  }
  for (const [z0, drop, sx0] of [[.77, .44, -.46], [.78, .34, -.18], [.76, .48, .08]]) {
    for (let j = 0; j < 6; j++) {
      const yy = .62 - drop * j / 5, zz = z0 + .04 * j, xx = sx0 + .02 * sin(j * 2);
      leaf(leafCols[(j + 2) % 5], xx, yy, zz, j % 2 ? .3 : 2.8, .12 + (j % 3) * .025, .015, -.02, .035);
    }
  }
  // Terracotta tree pot behind the wheelbarrow.
  lathe('tile:#ad633b', .38, .25, -.015, [[.085, 0], [.13, .19], [.155, .23], [.142, .23], [.12, .21]], 14);
  disc('#3b2b20', .38, .25, .19, .125, .125, .014, 12);
  rod('wood:#6b4a34', [.38, .2, .25], [.40, 1.35, .22], .028, .014, 6);
  for (const [dx1, dy1, dz1] of [[-.32, .33, .05], [.29, .24, -.04], [.05, .42, .08], [-.18, .1, -.1], [.2, .46, .03], [-.05, .55, -.02], [.34, .38, -.08]]) {
    const ex = .40 + dx1, ey = 1.15 + dy1, ez = .22 + dz1;
    rod('wood:#6b4a34', [.40, 1.12, .22], [ex, ey, ez], .016, .008, 5);
    for (let i = 0; i < 5; i++) {
      const a = i * 2.399 + dx1 * 3;
      leaf(leafCols[(i + 2) % 5], ex, ey, ez, a, .14 + (i % 2) * .035, .04, -.02, .032);
    }
  }
  // Undistinguished right-hand facade in beige stone with subtle joints.
  box('plaster:#c8ac87', 1.37, 0, -.08, 4.46, H, .16);
  for (let i = 1; i < 11; i++) q('plaster:#b89d79', [-.86, i * .28, .001], [3.6, i * .28, .001], [3.6, i * .28 + .012, .001], [-.86, i * .28 + .012, .001]);
  for (const x of [.55, 2.35]) box('stone:#b89d79', x, 0, .005, .28, 2.65, .06);

  // ----- Secondary photographed game corner on the right -----
  const gx = 3.40;
  box('wood:#2b1f19', gx, 0, -5.78, .12, H, 3.22);
  for (let r = 0; r < 24; r++) {
    const bh = .075 + (r % 3) * .018, y = .12 + r * .121;
    let z = -7.28 + (r % 2) * .06;
    let col = 0;
    while (z < -4.22) {
      const len = .26 + ((r * 11 + col * 7) % 5) * .06;
      const isGlass = (r * 5 + col * 3) % 11 === 0;
      const k = isGlass ? 'glass:#2a8c8f' : ['wood:#7e5538', 'wood:#946640', 'wood:#694631', 'wood:#a2744b'][(r * 3 + col * 5) % 4];
      box(k, gx - .055 - ((r + col) % 3) * .012, y, Math.min(z + len / 2, -4.24), .055 + ((r + col) % 3) * .012, bh, Math.min(len, -4.22 - z));
      z += len + .016; col++;
    }
  }
  // Wall-mounted TV with a bright football-game screen.
  box('metal:#0c0f12', 3.31, 1.28, -5.55, .065, .98, 1.66);
  q('glow:#2e86ca', [3.272, 1.34, -6.33], [3.272, 1.34, -4.77], [3.272, 2.20, -4.77], [3.272, 2.20, -6.33]);
  q('glow:#27a966', [3.268, 1.50, -6.23], [3.268, 1.50, -5.59], [3.268, 1.86, -5.59], [3.268, 1.86, -6.23]);
  q('glow:#2ab271', [3.268, 1.50, -5.51], [3.268, 1.50, -4.87], [3.268, 1.86, -4.87], [3.268, 1.86, -5.51]);
  q('glow:#d9e4e9', [3.266, 1.90, -6.24], [3.266, 1.90, -4.86], [3.266, 2.17, -4.86], [3.266, 2.17, -6.24]);
  q('glow:#b9d9e8', [3.264, 1.39, -6.25], [3.264, 1.39, -4.85], [3.264, 1.47, -4.85], [3.264, 1.47, -6.25]);
  for (let i = 0; i < 11; i++) for (const zc of [-6.03, -5.17]) {
    const zz = zc + ((i % 4) * .075 - .11) + (i > 5 ? .05 : 0), yy = 1.56 + (i % 5) * .055;
    q('glow:#24424e', [3.262, yy, zz], [3.262, yy, zz + .026], [3.262, yy + .045, zz + .026], [3.262, yy + .045, zz]);
    q('glow:#f5f2dc', [3.260, yy + .018, zz + .004], [3.260, yy + .018, zz + .02], [3.260, yy + .045, zz + .02], [3.260, yy + .045, zz + .004]);
  }
  // Low square wooden table with black mesh base.
  const lx = 2.38, lz = -5.65, lh = .44;
  box('wood:#7b5839', lx, lh - .062, lz, .96, .062, .96);
  for (let i = 1; i < 5; i++) box('wood:#65462c', lx, lh - .006, lz - .48 + i * .192, .95, .007, .014);
  box('metal:#342c26', lx, 0, lz, .78, lh - .062, .78);
  for (let i = 0; i < 9; i++) for (let s of [-1, 1]) {
    box('metal:#594a3e', lx - .39 + i * .0975, .03, lz + s * .393, .012, lh - .1, .012);
    box('metal:#594a3e', lx + s * .393, .03, lz - .39 + i * .0975, .012, lh - .1, .012);
  }
  // Controllers, headphones, phone and red-note tray on the game table.
  for (const [cx, cz, a] of [[2.12, -5.46, .28], [2.57, -5.56, -.35]]) {
    box('metal:#181b1d', cx, lh + .01, cz, .22, .038, .11);
    ball('metal:#181b1d', cx - .13, lh + .03, cz - .01, .055, .04, .045, 8);
    ball('metal:#181b1d', cx + .13, lh + .03, cz + .01, .055, .04, .045, 8);
    for (let i = 0; i < 4; i++) ball(i % 2 ? '#b9d64a' : '#e7e4c5', cx + .04 + (i % 2) * .03, lh + .055, cz - .02 + (i > 1 ? .025 : 0), .012, .008, .012, 5);
  }
  for (const s of [-1, 1]) {
    disc('metal:#1c1f21', lx - .26 + s * .055, lz - .12, lh + .02, .07, .07, .04, 12);
    disc('metal:#34383b', lx - .26 + s * .055, lz - .12, lh + .06, .048, .048, .012, 10);
  }
  for (let i = 0; i < 7; i++) {
    const a = PI * i / 6;
    rod('metal:#1a1d1f', [lx - .315 + cos(a) * .065, lh + .06, lz - .12], [lx - .205 - cos(a) * .065, lh + .06, lz - .12], .018, .018, 5);
  }
  box('metal:#e9e6dc', lx + .29, lh, lz - .14, .075, .018, .15);
  box('metal:#d4d0c5', lx - .04, lh, lz - .23, .045, .022, .045);
  rod('metal:#d9d6cb', [lx - .04, lh + .025, lz - .22], [lx + .12, lh + .012, lz - .2], .007, .007, 4);
  box('wood:#593c29', lx + .08, lh, lz - .3, .2, .045, .13);
  q('#c94655', [lx - .01, lh + .047, lz - .36], [lx + .17, lh + .047, lz - .36], [lx + .17, lh + .047, lz - .24], [lx - .01, lh + .047, lz - .24]);

  // ----- Secondary photographed blue mosaic tile table -----
  const mx = 2.55, mz = -2.15;
  box('wood:#8a6038', mx, .745, mz, .64, .045, .54);
  for (const s of [-1, 1]) for (const f of [-1, 1])
    rod('wood:#5b3b27', [mx + s * .25, 0, mz + f * .2], [mx + s * .22, .745, mz + f * .18], .022, .028, 6);
  // Mosaic panel on the right wall (blue ground, yellow medallion and flowers).
  const px = 3.456, tq = (k, z0, z1, y0, y1, o = 0) => q(k, [px - o, y0, z0], [px - o, y0, z1], [px - o, y1, z1], [px - o, y1, z0]);
  box('wood:#6e4c34', 3.43, 2.50, -2.15, .06, .065, 1.96);
  box('wood:#6e4c34', 3.43, .93, -2.15, .06, .065, 1.96);
  box('wood:#6e4c34', 3.43, .97, -3.11, .06, 1.55, .065);
  box('wood:#6e4c34', 3.43, .97, -1.19, .06, 1.55, .065);
  tq('tile:#17327e', -3.07, -1.23, 1.0, 2.49, .004);
  tq('tile:#d4a43a', -3.04, -1.26, 2.37, 2.46, .009);
  tq('tile:#d4a43a', -3.04, -1.26, 1.04, 1.13, .009);
  tq('tile:#3b9a94', -3.02, -1.28, 2.30, 2.34, .012);
  tq('tile:#3b9a94', -3.02, -1.28, 1.16, 1.20, .012);
  const med = (z0, z1, y0, y1, k, o) => tq(k, z0, z1, y0, y1, o);
  med(-2.62, -1.68, 2.10, 2.20, '#ddb246', .009); med(-2.52, -1.78, 2.20, 2.28, '#e3b94b', .01);
  med(-2.72, -1.58, 1.86, 2.10, '#e1b446', .011); med(-2.56, -1.74, 1.18, 1.86, '#204688', .01);
  med(-2.62, -1.68, 1.30, 1.82, '#e0b246', .015); med(-2.70, -1.60, 1.62, 1.78, '#e7be52', .02);
  med(-2.56, -1.74, 1.46, 1.68, '#8f2d3e', .026); med(-2.48, -1.82, 1.55, 1.62, '#e4b744', .03);
  med(-2.68, -2.52, 2.04, 2.20, '#2b817f', .02); med(-1.78, -1.62, 2.04, 2.20, '#2b817f', .02);
  med(-1.40, -1.32, 1.68, 2.16, '#2d7c79', .014); med(-1.52, -1.44, 1.56, 1.88, '#d0525a', .018);
  const rose = (z, y, r, o, c1, c2) => {
    med(z - r * .85, z + r * .85, y - r * .35, y + r * .35, c1, o);
    med(z - r * .35, z + r * .35, y - r * .85, y + r * .85, c1, o);
    med(z - r * .34, z + r * .34, y - r * .34, y + r * .34, c2, o + .004);
  };
  for (const [z, y, r] of [[-2.86, 2.05, .12], [-2.84, 1.3, .1], [-2.12, 2.40, .09], [-1.42, 2.34, .11], [-1.48, 1.35, .11], [-2.86, 1.78, .075], [-1.4, 1.82, .08]])
    rose(z, y, r, .028, '#cf4a56', '#f0c55a');
  for (let i = 0; i < 8; i++) {
    const z = -2.95 + i * .22, y = 1.25 + (i % 3) * .32;
    med(z, z + .1, y, y + .05, '#3a8d61', .034);
  }
  // Peach drink, wooden board, spoon and white wire birdcage on the table.
  box('wood:#9c6d3f', mx - .09, .79, mz + .02, .19, .018, .28);
  lathe('glass:#c5e2e7', mx - .09, mz + .02, .815, [[.04, 0], [.052, .03], [.058, .22], [.055, .22]], 14);
  lathe('#a92b3e', mx - .09, mz + .02, .818, [[.035, 0], [.045, .025], [.047, .12], [.04, .135], [0, .135]], 12);
  for (let i = 0; i < 5; i++) {
    const a = i * 1.9;
    ball('#371b32', mx - .09 + cos(a) * .025, .85 + (i % 3) * .018, mz + .02 + sin(a) * .025, .016, .016, .014, 5);
    q(i % 2 ? '#f4b36d' : '#e59755', [mx - .13, .97 + i * .015, mz + .03], [mx - .07, .985 + i * .014, mz + .055], [mx - .07, 1.01 + i * .015, mz + .045], [mx - .13, .995 + i * .015, mz + .02]);
  }
  rod('metal:#c8cac4', [mx - .02, .795, mz - .16], [mx + .16, .795, mz - .06], .008, .012, 5);
  ball('metal:#d5d7d0', mx + .16, .798, mz - .06, .025, .008, .016, 6);
  const cgx = mx + .18, cgz = mz - .13;
  disc('#f1eee4', cgx, cgz, .79, .076, .076, .018, 12);
  for (let i = 0; i < 10; i++) {
    const a = i * PI / 5;
    rod('metal:#f0ede3', [cgx + cos(a) * .07, .78, cgz + sin(a) * .07], [cgx + cos(a) * .068, .93, cgz + sin(a) * .068], .004, .004, 4);
    rod('metal:#f0ede3', [cgx + cos(a) * .068, .93, cgz + sin(a) * .068], [cgx + cos(a) * .018, 1.01, cgz + sin(a) * .018], .004, .004, 4);
  }
  for (const [y, r] of [[.845, .07], [.905, .058], [.96, .04]]) {
    for (let i = 0; i < 10; i++) {
      const a0 = i * PI / 5, a1 = (i + 1) * PI / 5;
      rod('metal:#f0ede3', [cgx + cos(a0) * r, y, cgz + sin(a0) * r], [cgx + cos(a1) * r, y, cgz + sin(a1) * r], .004, .004, 4);
    }
  }
  rod('metal:#f0ede3', [cgx, 1.01, cgz], [cgx, 1.04, cgz], .005, .005, 4);
  for (let i = 0; i < 5; i++) ball(i % 2 ? '#d46b8e' : '#e6a5bc', cgx + (i - 2) * .018, .835, cgz + (i % 2 ? .018 : -.015), .024, .02, .024, 6);
}
