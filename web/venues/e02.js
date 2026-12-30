export const venue = {
  name: 'Shila (Enghelab Branch)', fa: 'شیلا انقلاب',
  photos: ['https://balad.ir/p/5FW8EWY9R3kOhK/gallery'], // viewed poi photos 0,1,2,3,7,8 (plus menus 4,5 and pizza 6); 0-crop is detail of 0
  observed: 'Verified Shila Enghelab fast-food branch on Enghelab St (Balad listing 19 m from roster, 35.7005323 51.3918146; modern fascia matches older street photos at the same building with white shutters). White aluminium-composite grid fascia with orange disc logo at left, white raised Persian شیلا channel letters, small orange ENGHELAB BRANCH disc at right. Recessed dark glass frontage with orange/white logo and شیلا decal, black-framed glass double door at left. Long grey metal planter with timber feet and dense bamboo hedge in front of the right glazing. Interior: large beige porcelain floor tiles, dark charcoal walls and ceiling, warm linear ceiling LED bars and vertical wall sconces, square reddish-wood tables, black Tolix-style metal chairs, condiment bottles/tissue box, blue 20 L water bottle on a table, indoor plants near the glass. beige apartment balconies and weathered concrete overhang above; electrical box and adjacent maroon sign on right.',
  estimated: 'Interior depth, rear wall and service counter are not visible in the source photos and are inferred as a plain fast-food dining room; table arrangement and planted rear corner are based on the two interior views and extended plausibly. The bamboo planter is sunk inside the facade line to respect the footprint rule. Older sign and white roller shutters replaced by the current fascia. Lettering and logo are rebuilt in original geometry; people, food and street traffic omitted.',
  width: 8.4, depth: 10.5, entry: -2.78, eye: [0.1, 5.6, 0.14], aim: [0.0, -0.2],
  solids: [
    [-4.05, -5.25, .15, 5.25], [4.05, -5.25, .15, 5.25], [0, -10.42, 4.2, .08],
    [1.45, -.17, 1.45, .16], [3.78, -1.8, .3, .8],
    [0.22, -1.4, 1.16, .95], [-.35, -4.1, 1.1, .95], [2.05, -4.4, 1.1, .95],
    [-2.75, -5.6, 1.05, .95], [2.0, -7.0, 1.1, .95], [-.55, -7.6, 1.1, .95],
    [0, -9.75, 3.35, .6],
  ],
};

export function draw(b, sign) {
  const {sin, cos, PI} = Math;
  const box = (...a) => b.box(...a);
  const rod = (k, A, B, r = .012, r2 = r, n = 6) => b.rod(k, A, B, r, r2, n);
  const panel = (k, x, y, z, w, h) => b.quad(k, [x-w/2,y,z], [x+w/2,y,z], [x+w/2,y+h,z], [x-w/2,y+h,z]);
  const black = 'metal:#1c1e21', frame = 'metal:#26282b', alu = 'metal:#c9c9c2', grey = 'metal:#7d8482';
  const wood = 'wood:#99582f', woodDark = 'wood:#5b3320', chairK = 'metal:#17191c';
  const orange = 'metal:#e87832', white = 'metal:#f1f0e9', glass = 'glass:#7f99a2';
  const wallK = 'plaster:#343638', floorK = 'tile:#d9d0bc';

  // Slab, floor, perimeter walls and dark ceiling.
  box('stone:#bdb6a6', 0, -.16, -5.25, 8.4, .16, 10.5);
  b.floor(floorK, 0, -5.25, 8.0, 10.4, .005);
  for (let i = 0; i <= 13; i++) box('#b8ae9a', -4 + i * .6, .006, -5.25, .008, .004, 10.4);
  for (let j = 1; j <= 17; j++) box('#b8ae9a', 0, .006, -j * .6, 8.0, .004, .008);
  for (const s of [-1, 1]) box(wallK, s * 4.0, 0, -5.25, .2, 4.35, 10.5);
  box(wallK, 0, 0, -10.4, 8.0, 4.0, .16);
  box('plaster:#262524', 0, 3.32, -5.25, 8.0, .14, 10.4);
  box('plaster:#2d2c2a', 0, 0, -10.28, 8.0, 3.32, .06);
  // Warm linear ceiling bars, set at varied angles as in the fascia reflection.
  const bars = [
    [[-3.2,3.29,-1.2],[-1.6,3.29,-1.9]], [[-0.9,3.29,-.9],[1.3,3.29,-1.5]],
    [[1.8,3.29,-1.0],[3.4,3.29,-2.2]], [[-3.3,3.29,-3.2],[-1.1,3.29,-3.6]],
    [[-.5,3.29,-3.0],[1.6,3.29,-3.9]], [[2.0,3.29,-4.6],[3.5,3.29,-5.9]],
    [[-3.2,3.29,-5.8],[-1.2,3.29,-6.6]], [[-.2,3.29,-5.5],[1.4,3.29,-6.9]],
    [[1.5,3.29,-7.8],[3.3,3.29,-8.5]], [[-2.8,3.29,-8.7],[-.4,3.29,-9.4]],
  ];
  for (const [A, C] of bars) rod('glow:#ffe8b4', A, C, .018, .018, 5);
  // Vertical warm sconces by the entry and along the left wall.
  for (const [x, z, y0, y1] of [[-3.62,-.55,.55,2.05],[-3.82,-2.1,.7,1.9],[-3.82,-7.3,.7,1.9]]) {
    box('glow:#ffdf9d', x, y0, z, .045, y1 - y0, .055);
  }

  // Recessed black-framed storefront glazing and double door at left.
  const gz = -.22;
  box(glass, 0.65, .12, gz, 5.7, 2.36, .025);
  box(glass, -2.78, .12, gz - .03, 1.28, 2.36, .025);
  box(glass, -3.46, .12, gz, .72, 2.36, .025);
  for (const x of [-3.56, -3.1, -2.44, -2.12, -.95, .55, 2.05, 3.52]) {
    box(frame, x, .02, gz, .055, 2.50, .09);
  }
  box(frame, 0, 2.46, gz, 7.12, .08, .10);
  box(frame, 0, 0, gz, 7.12, .10, .11);
  box(frame, -2.78, 2.18, gz - .03, 1.3, .05, .08);
  // Door stiles, bottom rails and vertical pull handles.
  for (const s of [-1, 1]) {
    box(frame, -2.78 + s * .64, .10, gz - .03, .055, 2.32, .07);
    box(frame, -2.78 + s * .28, .10, gz - .045, .04, 2.08, .055);
    rod(black, [-2.78 + s * .115, .85, gz + .015], [-2.78 + s * .115, 1.42, gz + .015], .014, .014, 6);
  }
  box(frame, -2.78, .12, gz - .03, 1.28, .10, .08);
  box('#22201e', -2.78, .012, -.72, 1.18, .012, .62); // doormat inside

  // Upper aluminium-composite fascia, black trim and concrete balcony overhang.
  box(alu, 0, 2.62, .045, 7.12, 1.62, .09);
  for (let i = 1; i < 6; i++) box('#969792', -3.56 + i * 1.187, 2.62, .093, .014, 1.62, .012);
  box('#969792', 0, 3.43, .093, 7.12, .014, .012);
  box(frame, 0, 2.58, .09, 7.28, .09, .13);
  box(frame, 0, 4.24, .09, 7.28, .09, .13);
  for (const x of [-3.6, 3.6]) box(frame, x, 2.56, .09, .10, 1.76, .14);
  // Adjacent right shop frame, electrical cabinet and maroon board.
  box('plaster:#2d3b32', 3.85, 0, -.15, .5, 4.3, .25);
  box(alu, 4.0, 2.7, .03, .32, 1.5, .10);
  box('plaster:#7a2f45', 4.03, 2.74, .09, .26, 1.36, .04);
  box('#a09d8d', 3.84, 1.22, -.07, .34, .52, .12);
  box('#747364', 3.84, 1.22, -.018, .28, .45, .012);
  box('metal:#e2b436', 3.84, 1.34, -.008, .15, .11, .006);
  // Concrete overhang above (projects within allowed canopy depth).
  box('concrete:#a8a498', 0, 4.25, 0, 8.36, .32, 1.25);
  box('concrete:#8e8b80', 0, 4.18, .60, 8.36, .08, .06);
  for (let i = 0; i < 7; i++) box('concrete:#989488', -3.2 + i * 1.07, 4.27, .57, .55, .36, .03);
  // Paired CCTV barrels top right.
  for (const [x, y] of [[3.05,4.05],[3.26,4.18]]) {
    rod('#d8d6ca', [x, y, .32], [x + .1, y + .05, .52], .048, .055, 9);
  }

  // Orange disc logo on fascia: white stylised ش (three dots over U bowl).
  const logo = (cx, cy, z, r, sc = 1) => {
    rod(frame, [cx, cy, z - .03], [cx, cy, z + .015], r + .025, r + .025, 28);
    rod(orange, [cx, cy, z], [cx, cy, z + .04], r, r, 28);
    const dz = z + .046;
    for (const dx of [-.34, 0, .34]) rod(white, [cx + dx * r * sc, cy + .47 * r * sc, dz], [cx + dx * r * sc, cy + .47 * r * sc, dz + .012], .095 * r * sc, .095 * r * sc, 10);
    for (const dx of [-.36, 0, .36]) rod(white, [cx + dx * r * sc, cy - .13 * r * sc, dz], [cx + dx * r * sc, cy + .27 * r * sc, dz], .072 * r * sc, .072 * r * sc, 7);
    for (let i = 0; i < 7; i++) {
      const a0 = PI + i / 7 * PI, a1 = PI + (i + 1) / 7 * PI;
      const R = .36 * r * sc;
      rod(white, [cx + R * cos(a0), cy - .08 * r * sc + R * sin(a0), dz], [cx + R * cos(a1), cy - .08 * r * sc + R * sin(a1), dz], .072 * r * sc, .072 * r * sc, 7);
    }
  };
  logo(-2.94, 3.43, .10, .55);
  // Main raised Persian lettering with dark return/shadow.
  sign(-.35, 3.40, .125, 2.65, 1.12, 'شیلا', '', 'transparent', '#2a2c2e', 0);
  sign(-.33, 3.42, .140, 2.65, 1.12, 'شیلا', '', 'transparent', '#f4f3ee', 0);
  // Small orange branch badge and white oval dot under main lettering.
  rod(frame, [2.28,3.38,.10], [2.28,3.38,.15], .285, .285, 24);
  rod(orange, [2.28,3.38,.12], [2.28,3.38,.19], .265, .265, 24);
  sign(2.28, 3.38, .198, .42, .30, 'ENGHELAB', 'BRANCH', 'transparent', '#f7f5ee', 0);
  rod(white, [-.45,2.80,.16], [-.45,2.80,.23], .13, .13, 14);

  // Decal on recessed right glazing: orange disc logo + white شیلا.
  logo(-.62, 1.42, gz + .015, .40);
  sign(.95, 1.40, gz + .035, 2.15, .82, 'شیلا', '', 'transparent', '#f4f3ee', 0);

  // Long brushed-grey metal planter on timber feet with soil.
  box(grey, 1.42, .08, -.17, 2.92, .40, .30);
  box('metal:#8f9694', 1.42, .47, -.17, 3.0, .035, .30);
  box('wood:#5a4632', 1.42, .16, -.17, 2.98, .025, .30);
  for (const x of [.12, 2.72]) box(woodDark, x, 0, -.17, .14, .08, .30);
  box('#35271d', 1.42, .48, -.17, 2.86, .025, .26);
  // Dense bamboo / reed hedge filling the planter.
  let seed = 7;
  const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  const leafK = ['#587d35', '#749741', '#456a2c', '#8aa64f'];
  for (let i = 0; i < 26; i++) {
    const x = .02 + rnd() * 2.8, z = -.32 + rnd() * .14;
    const h = 1.18 + rnd() * .92, lx = (rnd() - .5) * .35, lz = (rnd() - .5) * .10;
    const top = [x + lx, .48 + h, z + lz];
    rod(i % 3 ? '#6f7b3c' : '#8a8449', [x, .47, z], top, .014, .008, 5);
    for (let j = 0; j < 6; j++) {
      const t = .28 + j / 6 * .72, p = [x + lx * t, .48 + h * t, z + lz * t];
      for (const s of [-1, 1]) {
        const a = rnd() * PI, len = .18 + rnd() * .16, w = .025;
        const dx = sin(a) * len * s, dy = .09 + rnd() * .16, dz = cos(a) * len * s;
        const px = cos(a) * w, pz = -sin(a) * w;
        const q = (u, v, w2) => [u, v, Math.min(-.01, w2)];
        b.quad(leafK[(i + j + (s > 0 ? 1 : 0)) % 4],
          q(p[0], p[1], p[2]), q(p[0] + dx * .5 + px, p[1] + dy * .5, p[2] + dz * .5 + pz),
          q(p[0] + dx, p[1] + dy, p[2] + dz), q(p[0] + dx * .5 - px, p[1] + dy * .5, p[2] + dz * .5 - pz));
      }
    }
  }
  // Indoor leafy planters just inside the glass on both sides.
  for (const [cx, cz] of [[-1.45, -.75], [3.05, -.95]]) {
    box(black, cx, 0, cz, .42, .48, .38);
    for (let i = 0; i < 7; i++) {
      const a = i / 7 * 2 * PI, len = .32 + (i % 3) * .09;
      const tip = [cx + cos(a) * len, .62 + (i % 2) * .22, cz + sin(a) * len * .6];
      const mid = [cx + cos(a) * .12, 1.05, cz + sin(a) * .07];
      rod('#4d7437', [cx, .48, cz], mid, .012, .008, 5);
      b.quad(i % 2 ? '#4e7d3b' : '#6b9249', mid, [tip[0]-.09, tip[1]+.12, tip[2]], tip, [tip[0]+.09, tip[1]+.08, tip[2]]);
    }
  }

  // Dining tables, Tolix-style chairs, condiments and the blue water bottle.
  const chair = (x, z, rot = 0) => {
    const c = cos(rot), s = sin(rot);
    const X = (u, w) => x + u * c - w * s, Z = (u, w) => z + u * s + w * c;
    for (const [u, w] of [[-.15,-.15],[.15,-.15],[-.15,.15],[.15,.15]]) {
      rod(chairK, [X(u, w), 0, Z(u, w)], [X(u * .86, w * .86), .45, Z(u * .86, w * .86)], .016, .014, 5);
    }
    rod(chairK, [x, .43, z], [x, .46, z], .19, .20, 12);
    for (const u of [-.16, .16]) rod(chairK, [X(u, -.14), .44, Z(u, -.14)], [X(u * .92, -.20), .87, Z(u * .92, -.20)], .014, .012, 5);
    rod(chairK, [X(-.17, -.20), .86, Z(-.17, -.20)], [X(.17, -.20), .86, Z(.17, -.20)], .016, .016, 5);
    box(chairK, X(0, -.19), .58, Z(0, -.19), .30, .22, .018);
  };
  const table = (x, z, w = .92, extra = 0) => {
    box(wood, x, .735, z, w, .045, w);
    box(woodDark, x, .70, z, w - .10, .035, w - .10);
    for (const [u, w2] of [[-.1,-.1],[.1,-.1],[-.1,.1],[.1,.1]]) {
      rod(chairK, [x + u * (w / .92), 0, z + w2 * (w / .92)], [x + u * (w / .92), .70, z + w2 * (w / .92)], .022, .022, 5);
    }
    if (extra === 1) {
      for (const [k, dx, dz, h] of [['#b52c2b', -.22, .05, .20], ['#d8ad32', -.08, .08, .19]]) {
        rod(k, [x + dx, .78, z + dz], [x + dx, .78 + h, z + dz], .032, .025, 8);
        rod('#f4f0e4', [x + dx, .95, z + dz], [x + dx, .97, z + dz], .018, .016, 7);
      }
      box('#2d2a28', x + .18, .78, z + .02, .24, .13, .15);
      box('#eeeae0', x + .18, .91, z + .02, .14, .07, .09);
    }
    if (extra === 2) {
      rod('#3b6fa8', [x + .16, .78, z - .06], [x + .16, 1.16, z - .06], .13, .13, 14);
      rod('#4f86bf', [x + .16, 1.16, z - .06], [x + .16, 1.21, z - .06], .055, .055, 10);
      rod('#d9d5c8', [x + .16, .88, z - .06], [x + .16, 1.0, z - .06], .134, .134, 14);
    }
  };
  const set = (x, z, rot, extra = 0) => {
    table(x, z, .92, extra);
    const off = .68;
    chair(x - off * cos(rot), z - off * sin(rot), rot);
    chair(x + off * cos(rot), z + off * sin(rot), rot + PI);
    chair(x + off * sin(rot), z - off * cos(rot), rot + PI / 2);
    chair(x - off * sin(rot), z + off * cos(rot), rot - PI / 2);
  };
  // Front two tables sit under the glass; rest recede down the room.
  set(.22, -1.35, 0, 1);
  set(2.05, -1.55, PI / 2, 2);
  set(-.35, -4.1, .15, 1);
  set(2.05, -4.4, -.2, 0);
  set(-2.75, -5.65, .1, 1);
  set(2.0, -7.0, 0, 0);
  set(-.55, -7.6, -.15, 1);
  // Rear service counter and understated menu wall (unobserved, inferred).
  box('stone:#2d2d2c', 0, 0, -9.65, 6.5, 1.02, .62);
  box('#1b1b1b', 0, 1.02, -9.62, 6.6, .06, .74);
  box('glow:#e7d6b0', .2, 1.085, -9.32, 4.8, .025, .03);
  box(frame, 0, 1.55, -10.24, 4.8, .95, .04);
  for (let i = 0; i < 6; i++) box(i % 2 ? '#272620' : '#33322b', -1.9 + i * .76, 1.61, -10.21, .68, .80, .02);
  logo(0, 2.62, -10.25, .34);
  sign(0.72, 2.60, -10.15, 1.5, .52, 'شیلا', '', 'transparent', '#ede9df', 0);
}
