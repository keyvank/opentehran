// Vorta Café / کافه قنادی ورتا (Cake Studio Vorta), Enghelab St, Tehran.
// Viewed 11 CafeYab branch photos of کیک استودیو ورتا (انقلاب), same address/coords:
// https://www.cafeyab.com/guide/cake-studio-vorta — cafe-studio-vorta-enghelab-cafeyab-1.jpg
// (long interior aisle), -7/-8 (glass pastry case, counter), -9 (front window lettering),
// -10 (white-brick shopfront with neon cupcake doors), -3/-5/-6/-12/-13 (cakes/cups),
// -4 (courtyard table). Branch address: Enghelab, between Vesal and Esko, No. 979.
export const venue = {
  name: 'Vorta Café', fa: 'کافه قنادی ورتا',
  photos: [
    'https://www.cafeyab.com/guide/cake-studio-vorta',
    'https://www.cafeyab.com/upload/media/original/c/a/f/cafe-studio-vorta-enghelab-cafeyab-1.jpg',
    'https://www.cafeyab.com/upload/media/original/c/a/f/cafe-studio-vorta-enghelab-cafeyab-7.jpg',
    'https://www.cafeyab.com/upload/media/original/c/a/f/cafe-studio-vorta-enghelab-cafeyab-8.jpg',
    'https://www.cafeyab.com/upload/media/original/c/a/f/cafe-studio-vorta-enghelab-cafeyab-9.jpg',
    'https://www.cafeyab.com/upload/media/original/c/a/f/cafe-studio-vorta-enghelab-cafeyab-10.jpg',
  ],
  observed: 'Exact branch verified by matching name (کیک استودیو ورتا / کافه قنادی ورتا), address (Enghelab St between Vesal crossroad and Esko, No. 979) and coordinates 35.701295, 51.399759. Narrow single-room café-confectionery: white-painted brick walls, mint/turquoise-and-cream checker tile floor with scattered red polka-dot and logo tiles, long wooden high bar tables along the left wall with round white wooden stools (one black), tall brown louvered shutter panel and art posters on the left brick wall, blackboard menu near the rear-left, rear white double door with lower raised panels and tall glass panes carrying glowing red-orange neon swirl-cupcake signs (left leaf ajar into dark back room), red hearts/balloons. Right side: taupe wood-grain checkout counter with light stone/glass top, hammered metal cups of stirrers, black POS, teal bowl, clear glass candy jar of lollipops, and a long white glass pastry display case with cyan-white interior lighting, three shelves of croissants/cupcakes/cakes; pink-and-white striped end panel; white subway-tile wall with shelves of pink/white boxes, jars, blackboard "Harvest Time / DONUT ME", and a white arched-bay display cabinet at rear right. Front window: white-painted brick facade, central white double glazed doors with neon cupcake signs, two large white-framed display windows over painted-brick sills with white pots of succulents, Persian window decal کافه قنادی ورتا, red hearts, beige weathered stone/stucco fascia band with vertical stains, white transom band with two round metal vents over the left window. Two large dome pendant lamps and track spotlights.',
  estimated: 'Room depth, ceiling height, exact facade width, rear back-room behind the white double door, and shelf/box counts are inferred from perspective and compressed to fit the footprint; the front double doors are shown swung open inward to keep the 1.3 m entry clear while retaining their neon panes. Exterior upper storeys are omitted; unobserved back-right cabinet contents and small counter clutter are simplified from the photos. Tiles are laid on a regular grid approximating the photographed scattered red accents. Lettering is rebuilt in original Persian; no invented slogans.',
  width: 4.8, depth: 9.2, entry: 0, eye: [0.12, -0.42, -0.02], aim: [-0.12, -8.4],
  solids: [
    [-2.34, -4.6, .06, 4.6], [2.34, -4.6, .06, 4.6], [0, -9.14, 2.4, .06],
    [-1.525, -.06, .875, .08], [1.525, -.06, .875, .08],
    [-.635, -.39, .035, .34], [.635, -.39, .035, .34],
    [-1.87, -3.42, .28, 2.35], [-1.30, -3.40, .17, 2.25],
    [-1.66, -.48, .31, .31], [-1.02, -.50, .15, .15],
    [1.62, -1.42, .61, .71], [1.785, -4.0, .435, 1.75], [2.03, -8.0, .23, 1.0],
    [-.58, -8.92, .25, .12],
  ],
};

const { sin: S, cos: C, PI } = Math;
const H = i => ((i * 2654435761) >>> 0);

export function draw(b, sign) {
  const box = (k, x, y, z, w, h, d) => b.box(k, x, y, z, w, h, d);
  const q = (k, A, B, Cc, D) => b.quad(k, A, B, Cc, D);
  const rod = (k, A, Cc, r = .014, e = r, n = 6) => b.rod(k, A, Cc, r, e, n);
  const disc = (k, x, z, y, rx, rz = rx, h = .02, n = 12) => b.disc(k, x, z, y, rx, rz, h, n);
  const ball = (k, x, y, z, r, h = r, d = r, n = 8) => b.ball(k, x, y, z, r, h, d, n);
  const brick = 'brick:#f0ece0', whiteWood = 'wood:#f4f0e7', cream = '#efe8da';
  const taupe = 'wood:#9b8677', wood = 'wood:#ab7c4e', woodD = 'wood:#7c5839';
  const mint = 'tile:#62c6bc', tileC = 'tile:#f2eee2', tileR = 'tile:#cf3a46';
  const glass = 'glass:#b6d6cf', dkGlass = 'glass:#46555c', dark = 'metal:#242629';
  const steel = 'metal:#b6b9b4', glowR = 'glow:#ff4a38', glowW = 'glow:#ffedc6';

  // Slab, white-painted brick shell, ceiling and floor tiles.
  box('concrete:#8e8a80', 0, -.16, -4.6, 4.8, .16, 9.2);
  box(brick, -2.34, 0, -4.6, .12, 4.0, 9.2);
  box(brick, 2.34, 0, -4.6, .12, 4.0, 9.2);
  box(brick, 0, 0, -9.14, 4.8, 4.0, .12);
  box('plaster:#f2efe8', 0, 3.08, -4.6, 4.56, .10, 9.0);
  box('plaster:#e4dfd3', -2.26, 0, -4.6, .03, .09, 9.0);
  box('plaster:#e4dfd3', 2.26, 0, -4.6, .03, .09, 9.0);
  const redTiles = new Set(['7,2','11,3','8,7','6,6','10,9','9,11','7,14','12,13','6,17','10,18','8,21','11,22','9,25','7,26','12,28']);
  for (let i = 0; i < 16; i++) for (let j = 0; j < 30; j++) {
    const x = -2.28 + .285 * (i + .5), z = -.12 - .30 * (j + .5);
    const red = redTiles.has(i + ',' + j);
    const k = red ? tileR : (i + j) % 2 ? mint : tileC;
    q(k, [x - .1425, .004, z - .15], [x + .1425, .004, z - .15], [x + .1425, .004, z + .15], [x - .1425, .004, z + .15]);
    if (red && (i + j) % 3 === 0) {
      for (const [ox, oz] of [[-.075,-.08],[.075,-.08],[-.075,.08],[.075,.08]])
        box('#f7eee2', x + ox, .005, z + oz, .045, .006, .045);
    }
    if (i === 8 && j === 7) {
      box('#f7eee2', x, .006, z - .03, .08, .006, .055);
      box('#f7eee2', x, .006, z + .04, .045, .006, .05);
      box('#f7eee2', x, .006, z + .01, .03, .006, .035);
    }
  }

  // Front facade at z=0: painted brick piers/bases, two display windows, transom, weathered fascia.
  box(brick, -2.25, 0, -.06, .30, 2.90, .12);
  box(brick, 2.25, 0, -.06, .30, 2.90, .12);
  box(brick, -1.445, 0, -.06, 1.31, .48, .12);
  box(brick, 1.445, 0, -.06, 1.31, .48, .12);
  for (const s of [-1, 1]) {
    const cx = s * 1.445;
    box(whiteWood, cx - .615, .44, -.02, .08, 1.90, .16);
    box(whiteWood, cx + .615, .44, -.02, .08, 1.90, .16);
    box(whiteWood, cx, .44, -.02, 1.31, .07, .16);
    box(whiteWood, cx, 2.25, -.02, 1.31, .07, .16);
    box('wood:#faf7f0', cx, .43, .06, 1.44, .05, .24);
    box(glass, cx, .50, -.035, 1.16, 1.76, .018);
    box('plaster:#e6dfd0', cx, .48, -.15, 1.13, .035, .14); // inner sill ledge
  }
  // Door frame, jambs and transom mullions.
  box(whiteWood, -.72, 0, -.01, .14, 2.36, .16);
  box(whiteWood, .72, 0, -.01, .14, 2.36, .16);
  box(whiteWood, 0, 2.28, -.01, 1.58, .10, .16);
  box(dkGlass, 0, 2.38, -.06, 4.14, .46, .025);
  for (const x of [-2.08, -1.445, -.72, .72, 1.445, 2.08]) box(whiteWood, x, 2.34, -.03, .075, .54, .12);
  box(whiteWood, 0, 2.83, -.02, 4.2, .08, .14);
  // Two round metal vents in left transom panes, address plaque above door.
  for (const x of [-1.79, -1.50]) {
    rod(steel, [x, 2.61, -.01], [x, 2.61, .035], .105, .105, 16);
    rod('metal:#6d6a62', [x, 2.61, .036], [x, 2.61, .045], .066, .066, 14);
    rod(steel, [x, 2.61, .046], [x, 2.61, .052], .018, .018, 8);
  }
  box('metal:#2f5c86', -.1, 2.54, .04, .24, .15, .025);
  // Beige weathered stone/stucco fascia band above the shopfront.
  box('concrete:#b3a17c', 0, 2.90, .08, 4.8, 1.02, .34);
  box('concrete:#8c7d60', 0, 3.92, .08, 4.82, .08, .38);
  box('concrete:#978767', 0, 2.86, .06, 4.82, .05, .30);
  for (const [x, y, w, h, k] of [[-2.05,3.1,.12,.72,'#938363'],[-1.6,3.05,.05,.85,'#8b7b5d'],[-.9,3.0,.09,.9,'#9c8a67'],[-.35,3.08,.04,.78,'#9f8e6c'],[.3,3.05,.07,.86,'#958463'],[.95,3.1,.11,.72,'#8e7e5f'],[1.65,3.02,.06,.88,'#9a8968'],[2.15,3.12,.1,.68,'#8a7a5c']])
    box('concrete:' + k, x, y, .252, w, h, .012);

  // Front window Persian decals, hearts and door neon signs.
  sign(-1.445, 1.62, .045, 1.10, .32, 'کافه قنادی ورتا', '', 'transparent', '#efe2c2', 0);
  sign(1.445, 1.62, .045, 1.10, .32, 'کافه قنادی ورتا', '', 'transparent', '#efe2c2', 0);
  const heart = (cx, cy, z, s, key) => {
    for (const side of [-1, 1]) rod(key, [cx + side * s * .34, cy + s * .24, z], [cx + side * s * .34, cy + s * .24, z + .014], s * .42, s * .42, 12);
    q(key, [cx - s * .80, cy + s * .18, z], [cx, cy - s * .90, z], [cx + s * .80, cy + s * .18, z], [cx, cy + s * .30, z]);
  };
  heart(-1.87, 1.39, .07, .105, '#d93a42');
  heart(1.88, 1.14, .07, .085, '#d93a42');

  // Glazed white double door leaf with raised lower panel; can be angled about its hinge.
  const leafFrame = (hx, hz, dir, rot) => {
    const c = C(rot), s = S(rot);
    return (u, y, off = 0) => [hx + dir * u * c - off * s, y, hz + dir * u * s + off * c];
  };
  const neonCupcake = (p, cu, cy, s) => {
    const R = .011 * s / .5;
    const seg = (u1, y1, u2, y2) => rod(glowR, p(cu + u1 * s, cy + y1 * s, .018), p(cu + u2 * s, cy + y2 * s, .018), R, R, 5);
    const cup = [[-.10,-.24],[.10,-.24],[.155,-.03],[-.155,-.03],[-.10,-.24]];
    for (let i = 1; i < cup.length; i++) seg(...cup[i - 1], ...cup[i]);
    for (const dx of [-.055, 0, .055]) seg(dx, -.23, dx * 1.35, -.04);
    let pu = -.15, py = -.02;
    for (let i = 1; i <= 30; i++) {
      const t = i / 30, a = t * 2.35 * 2 * PI + .4, r = .155 * (1 - .68 * t);
      const u = r * C(a), y = -.02 + .25 * t + .022 * S(a);
      seg(pu, py, u, y); pu = u; py = y;
    }
    seg(-.035, -.11, -.015, -.11); seg(.015, -.11, .035, -.11);
    seg(-.045, -.16, 0, -.195); seg(0, -.195, .045, -.16);
  };
  const drawLeaf = (p, w, h, gTop = 2.08, cy = 1.46) => {
    const rect = (k, u0, u1, y0, y1, off = 0) => q(k, p(u0, y0, off), p(u1, y0, off), p(u1, y1, off), p(u0, y1, off));
    rect(whiteWood, 0, .075, 0, h); rect(whiteWood, w - .075, w, 0, h);
    rect(whiteWood, 0, w, 0, .13); rect(whiteWood, 0, w, gTop, h);
    rect(whiteWood, 0, w, .66, .76); rect(whiteWood, 0, w, 2.06, 2.12);
    rect(glass, .08, w - .08, .78, gTop - .02);
    rect('wood:#ebe5d8', .085, w - .085, .16, .64);
    rect('wood:#dad3c5', .14, w - .14, .21, .59, .008);
    rect('wood:#f4f0e7', .15, w - .15, .225, .575, .012);
    rod(steel, p(w - .06, .95, .05), p(w - .06, 1.18, .05), .017, .017, 7);
    neonCupcake(p, w * .5, cy, .5);
  };
  // Front leaves swung fully inward, flush to the entry jambs.
  drawLeaf(leafFrame(-.65, -.035, 1, -1.518), .63, 2.28);
  drawLeaf(leafFrame(.65, -.035, -1, 1.518), .63, 2.28);
  box('stone:#aaa59a', 0, -.01, -.14, 1.30, .02, .26); // threshold

  // Rear white double door with neon signs, left leaf ajar into a dark back room.
  box('#131315', -.25, 0, -9.07, 1.10, 2.30, .03);
  box(whiteWood, -.86, 0, -9.02, .09, 2.38, .12);
  box(whiteWood, .36, 0, -9.02, .09, 2.38, .12);
  box(whiteWood, -.25, 2.30, -9.02, 1.30, .10, .14);
  box(whiteWood, -.25, 2.40, -9.02, 1.36, .06, .16);
  drawLeaf(leafFrame(.30, -9.01, -1, 0), .55, 2.30, 2.06, 1.44);
  drawLeaf(leafFrame(-.80, -9.01, 1, .55), .55, 2.30, 2.06, 1.44);
  // Hanging red hearts near the rear door/cabinet.
  for (const [hx, hy, hz, sz] of [[.48,2.28,-7.9,.115],[.82,2.44,-8.05,.10],[.28,2.04,-8.15,.09]]) {
    rod('metal:#4a4440', [hx, 3.08, hz], [hx, hy + sz, hz], .005, .005, 4);
    heart(hx, hy, hz + .02, sz, '#d6333d');
  }

  // Left wall: art posters, tall brown louvered panel, AC unit, blackboard menu.
  box('plaster:#f5f2ea', -2.26, 1.18, -1.48, .02, .78, .38);
  box('#c93a36', -2.245, 1.30, -1.56, .015, .48, .22);
  box('#222023', -2.24, 1.42, -1.36, .015, .34, .16);
  box('#f0e6d2', -2.235, 1.25, -1.28, .015, .22, .10);
  box('plaster:#f5f2ea', -2.26, 1.62, -2.02, .02, .66, .42);
  box('#2a2728', -2.245, 1.70, -2.10, .015, .40, .26);
  box('#e0a23a', -2.24, 1.92, -1.88, .015, .16, .14);
  box('#f2eee4', -2.24, 1.72, -1.92, .015, .22, .08);
  box('plaster:#f5f2ea', -2.26, 1.28, -2.46, .02, .70, .30);
  box('#c7323c', -2.245, 1.40, -2.46, .015, .30, .20);
  box('#1c1c1e', -2.24, 1.74, -2.46, .015, .22, .16);
  // Brown horizontal-slat louvered shutter panel.
  box(woodD, -2.255, .48, -3.82, .07, 2.02, 1.16);
  for (let i = 0; i < 13; i++) box('wood:#8c6844', -2.205, .58 + i * .14, -3.82, .035, .09, 1.04);
  for (const z of [-4.40, -3.24]) box(woodD, -2.20, .48, z, .055, 2.02, .07);
  // Wall-mounted air conditioner and conduit.
  box('metal:#e8e6de', -2.17, 2.47, -5.15, .18, .34, .76);
  for (let i = 0; i < 5; i++) box('metal:#b4b3ad', -2.075, 2.51, -5.38 + i * .12, .01, .025, .42);
  rod('metal:#d9d6cd', [-2.20, 2.82, -5.0], [-2.20, 3.06, -6.7], .02, .02, 5);
  rod('metal:#d9d6cd', [-2.19, 2.80, -5.0], [-2.19, 3.06, -5.0], .02, .02, 5);
  // Chalkboard menu with white cake/cupcake drawing.
  box(woodD, -2.255, 1.16, -7.52, .06, 1.12, 1.02);
  box('#1d1c1b', -2.215, 1.20, -7.52, .02, 1.04, .92);
  const chalk = (z1, y1, z2, y2) => rod('#eee7d4', [-2.198, y1, z1], [-2.198, y2, z2], .007, .007, 4);
  for (let i = 0; i < 7; i++) {
    const a = i / 6 * PI, zc = -7.55 + .22 * C(a), yc = 1.72 + .20 * S(a);
    chalk(zc, yc, zc - .02, yc + .025);
  }
  chalk(-7.75, 1.56, -7.35, 1.56); chalk(-7.75, 1.56, -7.68, 1.78); chalk(-7.35, 1.56, -7.42, 1.78); chalk(-7.68, 1.78, -7.42, 1.78);
  for (let i = 0; i < 4; i++) box('#e9e1cd', -2.20, 1.27 + i * .05, -7.85 + i * .05, .012, .014, .36 + i * .08);

  // Long wooden wall-bar tables and round stools along the left side.
  const stool = (x, z, h = .72, seat = 'wood:#f3eee2', leg = 'wood:#eee9de') => {
    disc(seat, x, z, h - .04, .17, .17, .045, 16);
    for (let k = 0; k < 4; k++) {
      const a = k * PI / 2 + .45;
      rod(leg, [x + .17 * C(a), 0, z + .17 * S(a)], [x + .10 * C(a), h - .04, z + .10 * S(a)], .019, .014, 5);
    }
    for (let k = 0; k < 8; k++) {
      const a0 = k * PI / 4, a1 = (k + 1) * PI / 4, r = .145;
      rod(leg, [x + r * C(a0), .25, z + r * S(a0)], [x + r * C(a1), .25, z + r * S(a1)], .011, .011, 4);
    }
  };
  const barTable = (zc, len) => {
    box(wood, -1.87, 1.00, zc, .56, .055, len);
    box('wood:#8e673f', -1.87, .965, zc, .50, .04, len - .06);
    for (const dz of [-len / 2 + .10, 0, len / 2 - .10]) {
      box('wood:#ece7dc', -2.05, 0, zc + dz, .055, .97, .055);
      box('wood:#ece7dc', -1.69, 0, zc + dz, .055, .97, .055);
      box('wood:#e1dbcf', -1.87, .24, zc + dz, .34, .04, .045);
      rod('wood:#ddd7ca', [-1.69, .28, zc + dz], [-1.87, .71, zc + dz], .012, .012, 4);
    }
    rod('wood:#e4ded2', [-1.87, .22, zc - len / 2 + .12], [-1.87, .22, zc + len / 2 - .12], .013, .013, 5);
  };
  barTable(-1.80, 1.45); barTable(-3.38, 1.45); barTable(-5.02, 1.45);
  for (const z of [-1.45, -2.22, -3.08, -3.88, -4.72, -5.46]) stool(-1.28, z, .72);
  stool(-1.43, -.58, .70, 'metal:#222426', 'metal:#2b2d2f');
  // Red-topped window table, white stool, sill plants and cups.
  const redTable = '#c93442';
  box(redTable, -1.66, .74, -.48, .62, .045, .62);
  box('wood:#e9e4d8', -1.66, .68, -.48, .52, .055, .52);
  for (const [dx, dz] of [[-.24,-.24],[.24,-.24],[-.24,.24],[.24,.24]])
    rod('wood:#ece7dc', [-1.66 + dx, 0, -.48 + dz], [-1.66 + dx, .70, -.48 + dz], .025, .022, 5);
  stool(-1.03, -.47, .71);
  box(woodD, -1.66, .785, -.50, .16, .012, .24);
  box('#f3efe5', -1.48, .785, -.60, .075, .09, .075);
  rod('#c93442', [-1.48, .86, -.60], [-1.48, .87, -.60], .04, .04, 8);
  // Three little white pots with succulents on the inner window sill.
  for (const x of [-1.87, -1.45, -1.05]) {
    disc('plaster:#f2eee6', x, -.24, .515, .065, .065, .10, 10);
    for (let k = 0; k < 5; k++) {
      const a = k * 1.25, len = .10 + (k % 2) * .04;
      rod('#4d7a43', [x, .62, -.24], [x + len * C(a), .78 + (k % 2) * .04, -.24 + len * S(a)], .014, .018, 5);
    }
  }
  // Items along bar tops: cups, napkin box, small potted plants.
  for (const [z, kind] of [[-1.42,'cup'],[-2.05,'plant'],[-3.02,'nap'],[-3.75,'cup'],[-4.45,'plant'],[-5.28,'cup']]) {
    if (kind === 'cup') {
      rod('#f4f0e6', [-1.76, 1.055, z], [-1.76, 1.16, z], .04, .045, 10);
      rod('#cf3a44', [-1.76, 1.06, z], [-1.76, 1.11, z], .041, .041, 10);
    } else if (kind === 'plant') {
      disc('plaster:#f2eee4', -1.79, z, 1.055, .06, .06, .085, 9);
      for (let k = 0; k < 5; k++) {
        const a = k * 1.3;
        rod('#537f47', [-1.79, 1.13, z], [-1.79 + .08 * C(a), 1.26 + (k % 2) * .04, z + .08 * S(a)], .013, .016, 4);
      }
    } else {
      box('#c93540', -1.79, 1.055, z, .14, .11, .20);
      box('#f2eee4', -1.79, 1.165, z, .08, .025, .12);
    }
  }

  // Right-side checkout counter: taupe wood-grain front, pale stone top, POS, bowl, cups of stirrers.
  box(taupe, 1.62, 0, -1.42, 1.22, .96, 1.42);
  for (const x of [1.16, 1.44, 1.72, 2.00]) box('wood:#8d786a', x, 0, -.708, .012, .95, .015);
  box('metal:#d9ded9', 1.62, .96, -1.42, 1.30, .045, 1.48);
  box('glass:#cfe2dc', 1.62, 1.005, -1.42, 1.24, .016, 1.42);
  box('metal:#15171a', 1.95, 1.21, -1.78, .28, .21, .045);
  box('metal:#2a2c2e', 1.95, 1.02, -1.78, .10, .19, .10);
  box('metal:#34363a', 1.62, 1.02, -1.24, .20, .03, .28);
  box('#906a43', 1.56, 1.02, -1.16, .17, .012, .24);
  // teal bowl with orange/red potpourri
  b.lathe('#2e7572', 1.48, -1.55, 1.02, [[.09,0],[.16,.10],[.155,.13]], 16);
  for (let i = 0; i < 7; i++) ball(i % 3 ? '#e07a2f' : '#b6383c', 1.48 + .07 * C(i * 1.9), 1.16 + (i % 2) * .025, -1.55 + .07 * S(i * 1.9), .036, .03, .036, 7);
  // black leaflet/menu sheets on the front counter
  box('#1f2022', 1.42, 1.022, -1.05, .30, .008, .22);
  box('#26282a', 1.62, 1.022, -1.08, .18, .008, .16);
  // Two hammered dark metal cups holding wooden stirrers at the counter front edge.
  for (const x of [1.22, 1.76]) {
    b.lathe('metal:#5b544a', x, -.66, .78, [[.07,0],[.078,.15],[.074,.17]], 12);
    for (let i = 0; i < 6; i++) {
      const a = i * 1.07, dx = .045 * C(a);
      rod('wood:#d4b98a', [x + dx, .82, -.66 + .045 * S(a)], [x + dx * 1.2, 1.07 + (i % 2) * .03, -.64 + .045 * S(a)], .006, .005, 4);
    }
  }
  // Clear plastic cup with green smoothie and straw on counter.
  b.lathe('glass:#c9e2cf', 1.30, -1.02, 1.02, [[.035,0],[.055,.17],[.06,.20]], 12);
  b.lathe('#6ea551', 1.30, -1.02, 1.035, [[.028,0],[.047,.15]], 10);
  rod('#b9db3e', [1.31, 1.20, -1.02], [1.36, 1.50, -1.03], .012, .012, 5);

  // Long illuminated glass pastry case along the right aisle.
  box('plaster:#f2eee5', 1.785, 0, -4.0, .87, .82, 3.50);
  for (let k = 0; k < 9; k++) box('metal:#c8c3b9', 1.348, .13 + k * .065, -4.0, .014, .02, 2.9);
  box('metal:#d5dad5', 1.785, .82, -4.0, .86, .045, 3.48);
  box(glass, 1.36, .86, -4.0, .02, .70, 3.42);
  box(glass, 2.20, .86, -4.0, .02, .70, 3.42);
  box(glass, 1.78, .86, -2.28, .82, .70, .02);
  box(glass, 1.78, .86, -5.72, .82, .70, .02);
  box('metal:#f3f0e8', 1.785, 1.56, -4.0, .94, .07, 3.58);
  box('glow:#d8f2ff', 1.42, 1.49, -4.0, .025, .035, 3.18);
  box('glow:#d8f2ff', 1.78, 1.53, -4.0, .70, .02, 3.2);
  // Pink-and-white striped near end panel of the case.
  for (let i = 0; i < 12; i++) box(i % 2 ? '#f4b9c3' : '#f5f1e8', 1.42 + i * .068, .88, -2.265, .068, .66, .02);
  // Three shelves of pastries.
  for (const y of [.87, 1.10, 1.33]) {
    box('metal:#f7f4ed', 1.78, y, -4.0, .76, .022, 3.30);
    let n = 0;
    for (let z = -2.55; z > -5.55; z -= .19) {
      n++;
      const x = 1.66 + ((n * 7) % 3) * .065;
      const ty = y + .022, typ = n % 5;
      const c = ['#e8973b','#b46a43','#f2b5c3','#f6efe3','#6b4428','#d7c07d'][n % 6];
      if (typ === 0) { // croissant
        ball('wood:#c98c45', x, ty + .035, z, .075, .032, .046, 8);
        ball('wood:#a96a32', x + .02, ty + .04, z + .025, .050, .026, .034, 7);
      } else if (typ === 1) { // cupcake
        box('wood:#b36c3f', x, ty, z, .065, .045, .065);
        ball(c, x, ty + .075, z, .055, .04, .055, 8);
      } else if (typ === 2) { // slice cake
        box(c, x, ty, z, .095, .055, .075);
        box('#f7f0e4', x, ty + .02, z, .10, .012, .08);
      } else if (typ === 3) { // cookies / macarons
        disc(c, x, z, ty, .045, .045, .028, 10);
        disc(c, x + .02, z + .08, ty, .040, .040, .026, 9);
      } else { // tart / roll
        disc('wood:#c78a45', x, z, ty, .055, .055, .03, 10);
        ball(c, x, ty + .042, z, .038, .024, .038, 7);
      }
    }
  }
  // Glass jar of colorful lollipops on top of the case, plus white/pink cake boxes.
  b.lathe('glass:#cfe4e5', 1.86, -2.62, 1.63, [[.11,0],[.135,.26],[.10,.36],[.085,.40]], 14);
  disc('metal:#d8d9d4', 1.86, -2.62, 2.03, .095, .095, .035, 12);
  ball('metal:#c9b98f', 1.86, 2.08, -2.62, .035, .03, .035, 8);
  for (let i = 0; i < 12; i++) {
    const a = i * 1.9, r = .045 + (i % 3) * .02;
    disc(['#d9433f','#e6b33b','#6aa85a','#e889a2','#5588bb'][i % 5],
      1.86 + r * C(a) * .6, -2.62 + r * S(a) * .6, 1.71 + (i % 4) * .07, .04, .04, .018, 8);
  }
  box('plaster:#f5f1e7', 1.80, 1.63, -3.35, .40, .16, .58);
  box('#f2afbd', 1.80, 1.79, -3.35, .42, .025, .20);
  box('plaster:#f5f1e7', 1.78, 1.63, -3.95, .34, .11, .42);
  box('#c93540', 1.78, 1.74, -3.95, .35, .018, .10);

  // Right back wall: subway-tile panel, shelves with boxes/jars, blackboard, arched cabinet.
  box('tile:#ede9df', 2.25, .9, -6.2, .04, 1.75, 3.0);
  for (const y of [1.88, 2.26, 2.64]) box('plaster:#f2eee5', 2.12, y, -5.75, .26, .035, 2.6);
  for (const z of [-4.45, -5.75, -7.05]) box('plaster:#f2eee5', 2.13, 1.84, z, .24, 1.06, .04);
  const boxKeys = ['#f1b2c0','#f5f0e6','#d8c7a3','#b44148','#f3c5cd','#e9e2d2'];
  for (let row = 0; row < 3; row++) for (let j = 0; j < 9; j++) {
    const z = -4.68 - j * .275, y = [1.915, 2.295, 2.675][row];
    const k = boxKeys[(row * 5 + j * 3) % boxKeys.length];
    if ((row + j) % 4 === 1) {
      b.lathe('glass:#d6d0b8', 2.12, z, y, [[.07,0],[.075,.17],[.06,.21]], 10);
      disc('wood:#9a6d45', 2.12, z, y + .21, .065, .065, .025, 10);
    } else if ((row + j) % 4 === 2) {
      box(k, 2.12, y, z, .18, .22, .20);
      box('#f7f2e8', 2.12, y + .08, z, .185, .035, .205);
    } else {
      box(k, 2.12, y, z, .18, .25, .22);
      box('plaster:#f5f1e8', 2.12, y + .10, z, .185, .04, .225);
    }
  }
  sign(2.185, 2.38, -4.93, .68, .42, 'Harvest Time', 'DONUT ME', '#1d1a18', '#f4e8ca', -PI / 2);
  // Arched-bay white display cabinet at rear right.
  box('plaster:#f3efe5', 2.04, 0, -8.02, .44, .88, 1.95);
  box('metal:#d8d5cc', 2.04, .87, -8.02, .48, .04, 2.0);
  for (const z of [-7.28, -7.80, -8.30, -8.80]) box('plaster:#f3efe5', 2.11, .90, z, .28, 1.76, .045);
  for (const y of [.93, 1.50, 2.07]) box('plaster:#f3efe5', 2.11, y, -8.04, .26, .035, 1.48);
  for (let bay = 0; bay < 3; bay++) {
    const zc = -7.54 - bay * .50;
    for (let k = 0; k < 5; k++) {
      const a0 = PI * k / 5, a1 = PI * (k + 1) / 5;
      rod('plaster:#f3efe5', [2.11, 2.64 + .20 * S(a0), zc + .22 * C(a0)], [2.11, 2.64 + .20 * S(a1), zc + .22 * C(a1)], .019, .019, 5);
    }
    for (let row = 0; row < 3; row++) {
      const k = boxKeys[(bay * 2 + row) % boxKeys.length];
      if ((bay + row) % 3 === 0) {
        box(k, 2.10, [.97,1.54,2.11][row], zc, .17, .25, .30);
        box('#f7f2e8', 2.10, [1.06,1.63,2.20][row], zc, .175, .035, .305);
      } else if ((bay + row) % 3 === 1) {
        box('#f3b3c0', 2.10, [.97,1.54,2.11][row], zc, .17, .27, .26);
        box('#f9eef0', 2.10, [1.05,1.62,2.19][row], zc, .175, .04, .265);
      } else {
        b.lathe('glass:#d7d1ba', 2.10, zc, [1.00,1.57,2.14][row], [[.07,0],[.07,.19],[.055,.23]], 10);
        disc('#8d5e3c', 2.10, zc, [1.23,1.80,2.37][row], .06, .06, .02, 10);
      }
    }
  }

  // Ceiling pendants, track lights, pipes; exposed fittings.
  for (const [px, pz, r, outer] of [[.1,-2.15,.36,'metal:#888c89'],[.0,-4.35,.34,'metal:#8a716d'],[.05,-6.45,.34,'metal:#858986']]) {
    rod('#4d4a47', [px, 3.08, pz], [px, 2.79, pz], .012, .012, 5);
    disc('metal:#64625d', px, pz, 3.055, .075, .075, .025, 10);
    b.lathe(outer, px, pz, 2.55, [[r,0],[r * .92,.065],[r * .58,.17],[r * .16,.225],[r * .06,.235]], 18);
    b.lathe('glow:#fff0cd', px, pz, 2.57, [[r * .86,0],[r * .50,.075],[r * .10,.13]], 14);
    ball('glow:#fff5dc', px, 2.64, pz, .08, .06, .08, 8);
  }
  box('metal:#3a3936', 1.72, 2.99, -3.6, .035, .06, 2.4);
  for (const z of [-3.0, -3.9, -4.8]) {
    rod('metal:#4a4946', [1.72, 2.99, z], [1.58, 2.82, z], .028, .035, 8);
    ball('glow:#ffefd0', 1.58, 2.80, z, .04, .035, .04, 7);
  }
  rod('metal:#d9d5cb', [-2.16, 3.0, -6.9], [-2.16, 3.0, -8.9], .018, .018, 5);
  box('metal:#cfccc2', -2.18, 2.95, -6.9, .10, .16, .16);
  b.disc('glow:#ffefd8', -2.1, -6.9, 2.85, .03, .03, .02, 8);
}
