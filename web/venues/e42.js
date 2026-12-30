export const venue = {
  name: 'Haj Mohsen Restaurant', fa: 'رستوران حاج محسن',
  photos: ['https://balad.ir/p/1GOXW496yN4tdG/gallery'], // viewed Balad 1GOXW496yN4tdG photos 0–4: 2 interior (2), 3 exterior frontage, 0/1/4 menus
  observed: 'Branch match: Balad "رستوران ایرانی حاج محسن", خ ولیعصر نبش خ انقلاب پ ۱۴۸۰, token 1GOXW496yN4tdG, 35.7016564 51.404899, ~6 m from roster e42 (same Valiasr/Enghelab corner, 5 photos). Exterior: maroon polished-stone ground-floor piers and spandrel, dusty pink-grey marble fascia band, projecting orange illuminated channel-letter sign حاج محسن over the central bay, recessed pale pink/grey aluminium-framed glazing with triangular-pattern transom over the central entrance bay, deep pink-stone plinth/steps carrying white rectangular planters with green shrubs, blue address plaque, grimy stainless adjacent pier edge, and upper storey in matching maroon stone with tall dark windows in pale stone surrounds. Interior: large old-school dining hall with polished cream/grey checkerboard floor tiles, dusty-rose marble-clad square columns with tiered dark-maroon capitals, stepped pale ceiling with recessed linear fluorescent fittings and a brass/crystal chandelier, rear dark-tread staircase with burgundy metal railing, lit glass display fridge, white pedestal fan, red Coca-Cola cooler, back wall of beveled diamond mirrors with fan crests and warm spotlights, dusty-pink plaster walls, framed blue picture and red no-smoking/warning signs on the left column. Square tables wear white scalloped lace cloths with pink triangular inserts over clear plastic covers, on curved burgundy cast-iron pedestals; ivory oval-back chairs have burgundy tubular frames. Tables carry pastel/rainbow tissue boxes, dark menu folders, acrylic stands, bowls and red Coke cans.',
  estimated: 'Exact dimensions, bay widths, rear service depth and ceiling height are scaled from tiles, doors and tables and are approximate. The right-hand portion beyond the central columns and the rear stair/kitchen access are partly hidden in the single interior photo and are plausibly completed. The official mohsen-ir.com website currently serves a different newer branch and its photos were deliberately not used. People, food, table clutter and street traffic are omitted; Persian lettering and signage reconstructed from the photos.',
  width: 10, depth: 13, entry: -2.15, eye: [2.15, 6.1, 0.085], aim: [-0.8, -1.25],
  solids: [
    [-4.88, -6.5, .14, 6.5], [4.88, -6.5, .14, 6.5], [0, -12.86, 5, .15],
    [-4.0, -.22, 1.0, .25], [1.8, -.22, 3.2, .25],
    [-3.85, -2.1, .35, .35], [1.15, -7.6, .35, .35], [-3.7, -9.0, .35, .35],
    [-.4, -2.9, .72, .72], [-3.2, -3.8, .72, .72], [1.9, -3.0, .72, .72],
    [-.9, -5.6, .72, .72], [-3.25, -6.5, .72, .72], [2.3, -5.6, .72, .72],
    [-.5, -8.7, .72, .72], [3.1, -8.6, .72, .72], [2.8, -10.9, .72, .72],
    [-1.95, -12.15, 1.45, .62], [-2.35, -10.95, .93, .33], [.35, -12.32, .50, .32],
  ],
};

export function draw(b, sign) {
  const { sin, cos, PI } = Math;
  const TAU = PI * 2;
  const box = (k, x, y, z, w, h, d) => b.box(k, x, y, z, w, h, d);
  const rod = (k, A, B, r = .015, r2 = r, n = 5) => b.rod(k, A, B, r, r2, n);
  const quad = (k, A, B, C, D) => b.quad(k, A, B, C, D);
  const tri = (k, A, B, C) => b.quad(k, A, B, C, C);

  // Shared material keys sampled from the two architectural photos.
  const maroon = 'stone:#7b4a4a', maroonDark = 'stone:#5c3436';
  const pinkStone = 'stone:#b38d8b', pinkLight = 'stone:#c8aaa8';
  const frameK = 'metal:#caa9ad', glassK = 'glass:#8fa3a4';
  const dustyWall = 'plaster:#c19a96', ceilingK = 'plaster:#d8d1c4';
  const creamTile = 'tile:#d8d2c1', greyTile = 'tile:#989d9e';
  const chairMetal = 'metal:#5c2738', creamSeat = 'fabric:#e5dec7';
  const whitePlanter = '#ebe8df', soil = '#3b2d23';

  // ================= EXTERIOR FACADE =================
  // Stone slab, recessed storefront and interior floor slab (all within z <= 0).
  box('stone:#5c5354', 0, -.18, -6.5, 10, .18, 13);
  b.floor('#898680', 0, -6.5, 9.6, 12.96, .001);

  // Four recessed glazed bays framed by maroon stone piers; front face of piers at z=0.
  box('stone:#684142', -4.825, 0, -.23, .35, 2.72, .46);
  box('stone:#684142', -3.79, 0, -.23, .42, 2.72, .46);
  box(maroon, -.285, 0, -.23, 1.07, 2.72, .46);
  box('stone:#684142', 2.835, 0, -.23, .57, 2.72, .46);
  box('stone:#684142', 4.71, 0, -.23, .58, 2.72, .46);
  // Pink stone base blocks and small highlight bands on the piers.
  for (const [x, w] of [[-4.825,.35],[-3.79,.42],[-.285,1.07],[2.835,.57],[4.71,.58]]) {
    box('stone:#654043', x, 0, -.215, w + .03, .19, .50);
    box(pinkLight, x, 2.48, -.235, w + .02, .09, .48);
    box('stone:#9a6d6b', x, 3.30, -.235, w, .08, .48);
  }
  // Wide central pier has pale marble quoin strips as in the frontage photo.
  box(pinkStone, -.16, .19, -.228, .22, 2.30, .49);
  box('stone:#a37876', -.82, .19, -.226, .06, 2.30, .49);

  // Marble fascia band, dark cornice, upper maroon storey and pale stone trims.
  box(pinkStone, 0, 2.72, -.235, 10, .70, .50);
  for (let i = -4; i <= 4; i++) box('stone:#927b7b', i * 1.18, 2.73, .017, .014, .68, .012);
  box('stone:#8f6d6e', 0, 3.08, .018, 10, .016, .012);
  box('stone:#633b3d', 0, 3.42, -.18, 10.04, .18, .58);
  box(maroon, 0, 3.60, -.16, 10, 3.10, .32);
  box(pinkStone, 0, 3.58, -.17, 10.08, .22, .40);
  box(pinkLight, 0, 6.32, -.16, 10.08, .10, .40);
  box('stone:#b7a09f', 0, 6.42, -.13, 10.12, .22, .46);
  box('stone:#8d7070', 0, 6.64, -.10, 10.16, .16, .52);
  // Upper-storey tall dark windows in pale stone surrounds.
  for (const x of [-3.75, -1.25, 1.25, 3.75]) {
    box('stone:#b49d9c', x, 4.02, .025, 1.0, 2.02, .11);
    box('stone:#b7a09f', x, 4.02, .06, .96, .12, .18);
    box('metal:#526067', x, 4.18, .078, .68, 1.66, .025);
    box('metal:#8f9290', x, 4.18, .095, .05, 1.66, .025);
    box('metal:#8f9290', x, 5.03, .095, .68, .045, .025);
    box('metal:#9b9b94', x, 5.93, .098, .72, .04, .035);
    box('metal:#d0c8c4', x - .29, 4.18, .10, .045, 1.66, .035);
    box('metal:#d0c8c4', x + .29, 4.18, .10, .045, 1.66, .035);
  }
  for (let i = -4; i <= 4; i++) box('stone:#b7a09f', i * 1.08, 6.22, .06, .17, .14, .20);

  // Glazed storefront bays, set back behind the piers.
  const gz = -.34;
  const glassBay = (x0, x1, yb, yt, tr, splits, fk = frameK, bottomRail = true) => {
    const cx = (x0 + x1) / 2, w = x1 - x0;
    box(glassK, cx, yb, gz, w - .07, tr - yb - .045, .027);
    box('glass:#9bafb0', cx, tr + .055, gz, w - .07, yt - tr - .10, .027);
    box(fk, x0 + .035, yb, -.31, .07, yt - yb, .11);
    box(fk, x1 - .035, yb, -.31, .07, yt - yb, .11);
    if (bottomRail) box(fk, cx, yb - .025, -.31, w, .07, .12);
    box(fk, cx, tr, -.31, w, .065, .12);
    box(fk, cx, yt - .055, -.31, w, .065, .12);
    for (const sx of splits) box(fk, sx, yb, -.31, .065, yt - yb, .11);
    for (const sx of splits) box('metal:#d7d2cd', sx - .045, yb + .02, -.23, .025, yt - yb - .12, .035);
  };
  // Far-left service bay.
  glassBay(-4.65, -4.0, .30, 2.72, 2.24, [], 'metal:#a7a2a3');
  box('glass:#627478', -4.325, .33, gz - .02, .55, .75, .02);
  // Main central entrance bay with double glass doors, sidelights and chevron transom.
  glassBay(-3.58, -.82, .28, 2.72, 2.25, [-2.85, -1.45], frameK, false);
  box(frameK, -3.215, .255, -.31, .73, .07, .12);
  box(frameK, -1.135, .255, -.31, .63, .07, .12);
  box('metal:#caa9ad', -2.15, .11, -.32, .075, 2.12, .12);
  for (const dx of [-.14, .14]) {
    box(frameK, -2.15 + dx, .11, -.30, .045, 2.12, .085);
    rod('metal:#ddd7d4', [-2.15 + dx * .45, .82, -.245], [-2.15 + dx * .45, 1.45, -.245], .017, .017, 5);
  }
  box('metal:#b8a7a6', -2.15, .12, -.30, 1.3, .16, .06);
  // Chevron/zig-zag transom bars, a distinctive detail under the sign.
  for (const [xa, xb] of [[-3.48,-3.08],[-3.08,-2.68],[-2.68,-2.28],[-2.28,-1.88],[-1.88,-1.48],[-1.48,-1.08],[-1.08,-.90]]) {
    const high = (Math.round((xa + 3.48) * 100) / 50) % 2 === 1;
    rod('metal:#d5cfcc', [xa, high ? 2.68 : 2.31, -.275], [xb, high ? 2.31 : 2.68, -.275], .023, .023, 4);
  }
  // Broad right-hand display window (two tall lights).
  glassBay(.25, 2.55, .30, 2.72, 2.25, [1.40]);
  // Secondary tall glazed double door/window on the right.
  glassBay(3.12, 4.42, .30, 2.72, 2.25, [3.77]);
  for (const dx of [-.045, .045]) rod('metal:#ddd7d4', [3.77 + dx, .80, -.235], [3.77 + dx, 1.42, -.235], .016, .016, 5);

  // Pink stone plinths: long bench under the right windows and small ledges at sides.
  box(pinkStone, -3.215, 0, -.23, .73, .28, .44);
  box(pinkStone, -1.135, 0, -.23, .63, .28, .44);
  box(pinkStone, 1.40, 0, -.23, 2.30, .28, .44);
  box(pinkStone, 3.77, 0, -.23, 1.30, .30, .44);
  box(pinkStone, -4.325, 0, -.23, .65, .32, .44);
  box('stone:#98716f', 1.40, .275, -.03, 2.30, .025, .46);
  box('stone:#98716f', 3.77, .295, -.03, 1.30, .025, .46);
  // Low step/box at the far-left side door and threshold strip at the entry.
  box(pinkStone, -4.15, 0, -.08, .95, .15, .30);
  box('stone:#a77f7c', -2.15, 0, -.20, 1.50, .06, .34);

  // Orange illuminated channel-letter sign mounted on the fascia above the entry.
  sign(-2.15, 3.05, .045, 2.65, .98, 'حاج محسن', '', 'transparent', '#9a4d12', 0);
  sign(-2.15, 3.06, .070, 2.65, .98, 'حاج محسن', '', 'transparent', '#ffb01d', 0);
  // Small blue enamel street plaque on the left pier.
  box('metal:#2e63a1', -3.79, 2.02, .012, .26, .15, .025);
  box('#d8e1e8', -3.79, 2.075, .027, .17, .018, .01);
  box('#d8e1e8', -3.79, 2.115, .027, .13, .014, .01);

  // White rectangular planters with leafy shrubs on the plinths.
  const planter = (cx, cz, yb) => {
    const Wp = whitePlanter;
    for (const [dx, dz] of [[-.19,-.08],[.19,-.08],[-.19,.08],[.19,.08]]) box('#d3cec2', cx + dx, yb, cz + dz, .06, .035, .06);
    box(Wp, cx, yb + .035, cz, .47, .12, .23);
    box(Wp, cx, yb + .15, cz, .55, .10, .28);
    box('#dcd7cc', cx, yb + .22, cz, .58, .055, .31);
    box(Wp, cx, yb + .27, cz, .64, .055, .34);
    box('#c7c2b6', cx, yb + .305, cz, .55, .025, .27);
    box(soil, cx, yb + .33, cz, .50, .018, .23);
    for (let j = 0; j < 13; j++) {
      const a = j * 2.399 + cx * 5.1, rr = .07 + (j % 4) * .045;
      const sx = cx + cos(a) * rr * .95, sz = cz + sin(a) * rr * .34;
      const h = .18 + (j % 5) * .045;
      const tip = [cx + cos(a) * (rr + .12), yb + .33 + h, cz + sin(a) * (rr * .38)];
      rod(j % 3 ? '#4c6d38' : '#6c8a46', [sx, yb + .34, sz], tip, .012, .008, 4);
      for (let q = 0; q < 2; q++) {
        const t = .52 + q * .34;
        const px = sx + (tip[0] - sx) * t, py = yb + .34 + h * t, pz = sz + (tip[2] - sz) * t;
        const k = ['#3f6a33', '#5d883f', '#7a9f4b'][(j + q) % 3];
        quad(k, [px - .045, py, pz], [px + .06, py + .035, pz + .02], [px + .11, py + .11, pz], [px + .01, py + .06, pz - .02]);
        quad(k, [px, py + .02, pz - .04], [px + .02, py + .08, pz + .05], [px - .05, py + .12, pz + .07], [px - .04, py + .04, pz - .01]);
      }
    }
  };
  for (const [x, z, y] of [[-4.325,-.24,.32],[.55,-.24,.28],[1.18,-.24,.28],[1.81,-.24,.28],[3.77,-.24,.28]]) planter(x, z, y);

  // ================= INTERIOR SHELL =================
  // Checkerboard polished floor: 0.60 m tiles with fine dark grout gaps.
  for (let ix = 0; ix < 16; ix++) for (let iz = 0; iz < 22; iz++) {
    const x = -4.5 + ix * .6, z = -.30 - iz * .6;
    b.floor((ix + iz) % 2 ? greyTile : creamTile, x, z, .588, .588, .003);
  }
  // Interior perimeter walls and wainscoting.
  box(dustyWall, -4.88, 0, -6.5, .24, 3.66, 12.96);
  box(dustyWall, 4.88, 0, -6.5, .24, 3.66, 12.96);
  box('plaster:#b78a84', 0, 0, -12.86, 9.6, 3.66, .22);
  box('wood:#6f4141', 4.73, 0, -6.5, .06, .95, 12.8);
  box('wood:#744747', 0, 0, -12.72, 9.6, .95, .06);
  for (let z = -1.4; z > -12.4; z -= 1.3) box('#5d3537', 4.69, .1, z, .025, .80, .03);
  // Framed blue picture on the left wall.
  box('metal:#9c7b4c', -4.74, 1.32, -2.55, .04, .82, .62);
  box('#ddd7cb', -4.71, 1.37, -2.55, .025, .72, .52);
  box('#4f7d9c', -4.695, 1.43, -2.55, .015, .60, .40);
  box('#bcd5de', -4.685, 1.63, -2.62, .012, .18, .12);
  box('#d9e7eb', -4.682, 1.47, -2.42, .012, .10, .22);
  box('#2b516b', -4.68, 1.52, -2.72, .012, .28, .05);

  // Pale stepped ceiling with dark trim beams and recessed linear fluorescent bars.
  box(ceilingK, 0, 3.66, -6.5, 9.6, .18, 12.96);
  for (const x of [-2.1, .25, 2.35]) box('plaster:#bdb5a7', x, 3.58, -6.5, .16, .08, 12.3);
  for (const z of [-3.1, -6.2, -9.3]) box('plaster:#bdb5a7', 0, 3.59, z, 9.3, .07, .14);
  const lights = [
    [-2.9,-1.1,1.5,.12,0],[-.8,-1.7,1.3,.12,0],[1.8,-1.2,1.5,.12,0],[3.4,-2.5,.12,1.4,1],
    [-2.7,-3.9,1.7,.12,0],[-.4,-4.8,1.4,.12,0],[2.5,-4.2,1.5,.12,0],[3.7,-6.0,.12,1.4,1],
    [-3.0,-6.5,1.5,.12,0],[-.8,-6.9,1.6,.12,0],[2.2,-6.9,1.4,.12,0],
    [-2.5,-9.3,1.6,.12,0],[.8,-9.5,1.4,.12,0],[3.3,-9.1,1.5,.12,0],[3.6,-11.6,.12,1.5,1],
    [-1.0,-11.6,1.3,.12,0],[2.3,-11.7,1.3,.12,0],
  ];
  for (const [x, z, w, d] of lights) {
    box('metal:#bdb7ab', x, 3.60, z, w + .07, .06, d + .05);
    box('glow:#fff3cb', x, 3.575, z, w, .035, d);
  }

  // Dusty-rose marble square columns with dark stepped capitals.
  const column = (x, z) => {
    box(maroonDark, x, 0, z, .68, .20, .68);
    box(pinkStone, x, .20, z, .54, 2.98, .54);
    for (const y of [.78, 1.36, 1.94, 2.52]) box('#9d6f6b', x, y, z, .555, .014, .555);
    box(maroonDark, x, 3.18, z, .64, .12, .64);
    box('stone:#724545', x, 3.30, z, .74, .14, .74);
    box(maroonDark, x, 3.44, z, .62, .22, .62);
  };
  column(-3.85, -2.1); column(1.15, -7.6); column(-3.7, -9.0);
  // Red no-smoking and warning plaques on the left foreground column (+Z face).
  box('#f0ebe2', -3.85, 2.66, -1.825, .31, .29, .018);
  box('#b32b2e', -3.85, 2.925, -1.842, .31, .025, .012);
  box('#b32b2e', -3.85, 2.66, -1.842, .31, .025, .012);
  rod('#b32b2e', [-3.96, 2.86, -1.852], [-3.74, 2.71, -1.852], .016, .016, 4);
  rod('metal:#2a2726', [-3.92, 2.79, -1.855], [-3.78, 2.79, -1.855], .012, .012, 4);
  box('#b53743', -3.85, 2.22, -1.825, .31, .26, .018);
  rod('#f1ece2', [-3.96, 2.28, -1.842], [-3.74, 2.28, -1.842], .014, .014, 4);
  rod('#f1ece2', [-3.74, 2.28, -1.842], [-3.85, 2.42, -1.842], .014, .014, 4);
  rod('#f1ece2', [-3.85, 2.42, -1.842], [-3.96, 2.28, -1.842], .014, .014, 4);

  // Rear staircase rising right-to-left along the back wall, dark stone treads.
  for (let i = 0; i < 12; i++) {
    const x = -.58 - i * .235, h = (i + 1) * .22;
    box('stone:#4d3a3c', x, 0, -12.15, .235, h, 1.20);
    box('stone:#6a5352', x, h - .025, -11.63, .235, .035, .16);
  }
  const landingX = -4.02;
  box('stone:#4d3a3c', landingX, 0, -12.15, 1.46, 2.52, 1.20);
  box('stone:#4d3a3c', landingX, 2.52, -12.15, 1.48, .12, 1.24);
  box('wood:#6a4140', landingX, .98, -11.535, 1.46, .08, .05);
  const railK = 'metal:#5d3b3d';
  const railPts = [];
  for (let i = 0; i < 12; i += 2) {
    const x = -.58 - i * .235, top = (i + 1) * .22 + .88;
    railPts.push([x, top]);
    rod(railK, [x, (i + 1) * .22, -11.49], [x, top, -11.49], .022, .022, 4);
  }
  railPts.push([-3.30, 2.64 + .88]);
  for (let i = 1; i < railPts.length; i++) {
    const a = railPts[i - 1], c = railPts[i];
    rod(railK, [a[0], a[1], -11.49], [c[0], c[1], -11.49], .030, .030, 5);
    rod(railK, [a[0], a[1] - .36, -11.49], [c[0], c[1] - .36, -11.49], .015, .015, 4);
  }
  rod(railK, [-3.30, 3.52, -11.49], [-3.30, 3.52, -12.65], .030, .030, 5);
  for (let i = 0; i < 5; i++) rod(railK, [-3.30, 2.64 + i * .22, -11.5 - i * .24], [-3.30, 2.64 + .88, -11.5 - i * .24], .018, .018, 4);

  // Lit glass display refrigerator under/in front of the stairs.
  const fx = -2.35, fz = -10.95;
  box('metal:#b3b5b0', fx, 0, fz, 1.82, .12, .58);
  box('metal:#c1c3be', fx, 1.58, fz, 1.82, .10, .58);
  box('metal:#c6c8c2', fx - .87, .12, fz, .08, 1.46, .58);
  box('metal:#c6c8c2', fx + .87, .12, fz, .08, 1.46, .58);
  box('glow:#dcebe3', fx, .24, fz - .20, 1.58, 1.30, .035);
  for (const y of [.50, .88, 1.25]) box('glass:#d3e4df', fx, y, fz - .02, 1.58, .024, .40);
  for (const [dx, y, k] of [[-.56,.55,'#eeeeea'],[-.27,.56,'#c98c6a'],[-.05,.55,'#e9e7dd'],[.42,.55,'#d6c8b6'],
    [-.44,.93,'#e7e8de'],[-.12,.94,'#a96d47'],[.28,.93,'#f0efe6'],[.54,.93,'#d9b56e'],
    [-.54,1.30,'#e8e8e1'],[-.20,1.31,'#8f5f45'],[.15,1.30,'#ecebe3'],[.48,1.30,'#c9b07a']]) {
    b.disc(k, fx + dx, fz - .02, y, .12, .12, .045, 8);
  }
  box('glass:#b3ced1', fx, .17, fz + .268, 1.68, 1.36, .022);
  box('metal:#969894', fx, .15, fz + .282, .045, 1.38, .03);
  // White pedestal fan to the right of the display fridge.
  const fanX = -1.12, fanZ = -9.75;
  b.disc('metal:#d8d1c3', fanX, fanZ, .02, .26, .26, .065, 12);
  rod('metal:#e0d9ca', [fanX, .06, fanZ], [fanX, 1.40, fanZ], .036, .035, 6);
  rod('metal:#c8c2b4', [fanX, 1.35, fanZ], [fanX, 1.55, fanZ + .04], .045, .045, 5);
  b.ball('metal:#ece6da', fanX, 1.54, fanZ + .04, .255, .255, .055, 12);
  b.ball('metal:#c9c3b7', fanX, 1.54, fanZ + .095, .255, .255, .015, 12);
  b.ball('metal:#a9a59c', fanX, 1.54, fanZ + .115, .062, .062, .035, 8);
  for (let i = -2; i <= 2; i++) {
    rod('metal:#b9b5ac', [fanX - .23, 1.54 + i * .075, fanZ + .115], [fanX + .23, 1.54 + i * .075, fanZ + .115], .008, .008, 3);
    rod('metal:#b9b5ac', [fanX + i * .075, 1.31, fanZ + .115], [fanX + i * .075, 1.77, fanZ + .115], .008, .008, 3);
  }

  // Back wall mirror panels: diamond beveled glasses under fan crests, warm spots.
  const mirrorDiamond = (cx, cy, hw, hh, z, planeX = null) => {
    if (planeX === null) {
      quad('metal:#aeb9b8', [cx - hw, cy, z], [cx, cy + hh, z], [cx + hw, cy, z], [cx, cy - hh, z]);
      quad('metal:#c6d1cf', [cx - hw * .72, cy, z + .008], [cx, cy + hh * .74, z + .008], [cx + hw * .72, cy, z + .008], [cx, cy - hh * .74, z + .008]);
      rod('metal:#817b77', [cx - hw, cy, z + .02], [cx, cy + hh, z + .02], .022, .022, 4);
      rod('metal:#817b77', [cx, cy + hh, z + .02], [cx + hw, cy, z + .02], .022, .022, 4);
      rod('metal:#817b77', [cx + hw, cy, z + .02], [cx, cy - hh, z + .02], .022, .022, 4);
      rod('metal:#817b77', [cx, cy - hh, z + .02], [cx - hw, cy, z + .02], .022, .022, 4);
      rod('metal:#b9b7ae', [cx, cy - hh * .74, z + .02], [cx, cy + hh * .74, z + .02], .012, .012, 4);
      rod('metal:#b9b7ae', [cx - hw * .72, cy, z + .02], [cx + hw * .72, cy, z + .02], .012, .012, 4);
      // Fan crest above the diamond.
      const cyf = cy + hh * .68, rf = hw * .72, pts = [];
      for (let i = 0; i <= 6; i++) {
        const a = i / 6 * PI;
        pts.push([cx + cos(a) * rf, cyf + sin(a) * rf * .72]);
        rod('metal:#c1bfb5', [cx, cyf, z + .015], [cx + cos(a) * rf * .82, cyf + sin(a) * rf * .58, z + .015], .010, .010, 3);
      }
      for (let i = 1; i < pts.length; i++) rod('metal:#c9c5b9', [pts[i - 1][0], pts[i - 1][1], z + .02], [pts[i][0], pts[i][1], z + .02], .012, .012, 4);
      b.ball('glow:#ffdb9c', cx, cy + hh + .36, z + .11, .055, .055, .055, 6);
    } else {
      quad('metal:#aeb9b8', [planeX, cy, cx - hw], [planeX, cy + hh, cx], [planeX, cy, cx + hw], [planeX, cy - hh, cx]);
      quad('metal:#c6d1cf', [planeX - .008, cy, cx - hw * .72], [planeX - .008, cy + hh * .74, cx], [planeX - .008, cy, cx + hw * .72], [planeX - .008, cy - hh * .74, cx]);
      rod('metal:#817b77', [planeX - .01, cy, cx - hw], [planeX - .01, cy + hh, cx], .02, .02, 4);
      rod('metal:#817b77', [planeX - .01, cy + hh, cx], [planeX - .01, cy, cx + hw], .02, .02, 4);
      rod('metal:#817b77', [planeX - .01, cy, cx + hw], [planeX - .01, cy - hh, cx], .02, .02, 4);
      rod('metal:#817b77', [planeX - .01, cy - hh, cx], [planeX - .01, cy, cx - hw], .02, .02, 4);
    }
  };
  mirrorDiamond(1.95, 2.25, .78, .86, -12.735);
  mirrorDiamond(3.95, 2.25, .78, .86, -12.735);
  mirrorDiamond(-10.7, 2.25, .72, .80, 0, 4.735);
  for (const x of [1.0, 2.95, 4.55]) {
    box('metal:#8b7c72', x, 3.32, -12.68, .16, .07, .15);
    b.ball('glow:#ffd99a', x, 3.35, -12.55, .055, .055, .05, 6);
  }

  // Red Coca-Cola cooler at the back right with illuminated header.
  const cx0 = .35, cz0 = -12.32;
  box('#af2026', cx0, 0, cz0, .96, 1.90, .58);
  box('#78191e', cx0, .10, cz0 + .292, .80, 1.40, .02);
  box('glass:#90b7c0', cx0, .16, cz0 + .304, .70, 1.26, .016);
  for (const y of [.48, .82, 1.16]) box('metal:#dcd8ce', cx0, y, cz0 + .312, .72, .025, .018);
  for (const dx of [-.18, 0, .18]) for (const y of [.51, .85, 1.19]) box(['#b62a2c','#d6d2c6','#b62a2c'][(Math.abs(dx)*10 + y*10) % 3 | 0], cx0 + dx, y, cz0 + .316, .11, .18, .02);
  box('metal:#dedbd2', cx0, .11, cz0 + .302, .045, 1.38, .022);
  box('#c4262b', cx0, 1.61, cz0 + .285, .90, .22, .03);
  sign(cx0, 1.72, cz0 + .305, .84, .22, '', 'Coca-Cola', '#b32228', '#ffffff', 0);

  // Chandelier: brass body, eight curved arms with warm bulbs and crystal drops.
  const chX = .40, chZ = -4.55;
  rod('metal:#ac8b55', [chX, 3.66, chZ], [chX, 3.18, chZ], .035, .028, 6);
  b.lathe('metal:#b6955e', chX, chZ, 2.62, [[.025, 0], [.15, .09], [.29, .28], [.31, .46], [.19, .60], [.06, .72], [.025, .78]], 12);
  for (let k = 0; k < 8; k++) {
    const a = k * TAU / 8 + PI / 8, c = cos(a), s = sin(a);
    const p0 = [chX + .08 * c, 2.92, chZ + .08 * s];
    const p1 = [chX + .31 * c, 2.78, chZ + .31 * s];
    const p2 = [chX + .58 * c, 2.88, chZ + .58 * s];
    rod('metal:#b5945c', p0, p1, .022, .020, 4);
    rod('metal:#b5945c', p1, p2, .018, .016, 4);
    b.disc('metal:#c4a36b', p2[0], p2[2], 2.85, .047, .047, .055, 8);
    b.ball('glow:#ffe0a0', p2[0], 2.965, p2[2], .062, .075, .062, 6);
    b.ball('glass:#fff2cf', p2[0], 2.81, p2[2], .036, .055, .036, 5);
  }
  b.ball('glass:#fff1cd', chX, 2.68, chZ, .17, .22, .17, 8);
  for (let k = 0; k < 6; k++) {
    const a = k * TAU / 6;
    b.ball('glass:#fff0c7', chX + cos(a) * .24, 2.70, chZ + sin(a) * .24, .045, .065, .045, 5);
  }

  // ================= FURNITURE =================
  const chair = (x, z, rot) => {
    const c = cos(rot), s = sin(rot);
    const X = (u, w) => x + u * c - w * s, Z = (u, w) => z + u * s + w * c;
    const K = chairMetal;
    b.ball(creamSeat, x, .46, z, .22, .055, .22, 6);
    const corner = [[-.19,-.17],[.19,-.17],[.19,.17],[-.19,.17]];
    for (let i = 0; i < 4; i++) {
      const a = corner[i], d = corner[(i + 1) % 4];
      rod(K, [X(a[0],a[1]), .43, Z(a[0],a[1])], [X(d[0],d[1]), .43, Z(d[0],d[1])], .017, .017, 4);
    }
    for (const [u, w] of corner) rod(K, [X(u*.92,w*.92), .44, Z(u*.92,w*.92)], [X(u*1.05,w*1.06), .015, Z(u*1.05,w*1.06)], .017, .014, 4);
    for (const u of [-.19, .19]) {
      rod(K, [X(u,-.13), .45, Z(u,-.13)], [X(u*.95,-.21), .68, Z(u*.95,-.21)], .018, .016, 4);
      rod(K, [X(u*.95,-.21), .68, Z(u*.95,-.21)], [X(u*.72,-.23), .92, Z(u*.72,-.23)], .017, .015, 4);
    }
    rod(K, [X(-.14,-.23), .93, Z(-.14,-.23)], [X(.14,-.23), .93, Z(.14,-.23)], .018, .018, 4);
    rod(K, [X(-.19,-.23), .64, Z(-.19,-.23)], [X(.19,-.23), .64, Z(.19,-.23)], .014, .014, 4);
    const bx = X(0,-.22), bz = Z(0,-.22);
    if (Math.abs(c) > .55) b.ball(creamSeat, bx, .72, bz, .205, .285, .045, 6);
    else b.ball(creamSeat, bx, .72, bz, .045, .285, .205, 6);
  };

  const table = (x, z, variant) => {
    const K = chairMetal;
    rod(K, [x, .73, z], [x, .20, z], .045, .055, 6);
    for (let k = 0; k < 4; k++) {
      const a = PI / 4 + k * PI / 2, c = cos(a), s = sin(a);
      rod(K, [x + .08*c, .55, z + .08*s], [x + .30*c, .16, z + .30*s], .032, .030, 5);
      rod(K, [x + .30*c, .16, z + .30*s], [x + .52*c, .025, z + .52*s], .028, .023, 5);
      b.disc(K, x + .52*c, z + .52*s, 0, .04, .04, .025, 6);
    }
    box('wood:#765642', x, .715, z, .92, .035, .92);
    const P = 'fabric:#d8a6ab', Wt = 'fabric:#f0ece2', G = 'glass:#e8f0ec';
    box(P, x, .75, z, 1.06, .016, 1.06);
    box(Wt, x, .766, z, 1.06, .012, 1.06);
    const yT = .781;
    tri(P, [x - .27, yT, z + .50], [x + .27, yT, z + .50], [x, yT, z + .18]);
    tri(P, [x - .27, yT, z - .50], [x + .27, yT, z - .50], [x, yT, z - .18]);
    tri(P, [x - .50, yT, z - .27], [x - .50, yT, z + .27], [x - .18, yT, z]);
    tri(P, [x + .50, yT, z - .27], [x + .50, yT, z + .27], [x + .18, yT, z]);
    // Scalloped white cloth drops with pink triangular inserts.
    for (const s of [-1, 1]) {
      box(Wt, x, .49, z + s * .54, 1.06, .27, .022);
      box(Wt, x + s * .54, .49, z, .022, .27, 1.06);
      tri(P, [x - .17, .735, z + s * .552], [x + .17, .735, z + s * .552], [x, .535, z + s * .552]);
      tri(P, [x + s * .552, .735, z - .17], [x + s * .552, .735, z + .17], [x + s * .552, .535, z]);
    }
    // Clear plastic cover and hanging sides.
    box(G, x, .783, z, 1.13, .007, 1.13);
    for (const s of [-1, 1]) {
      box(G, x, .46, z + s * .548, 1.11, .30, .008);
      box(G, x + s * .548, .46, z, .008, .30, 1.11);
    }
    const y0 = .793;
    if (variant === 0) {
      box('#b7d7d9', x + .05, y0, z - .12, .24, .095, .12);
      b.ball('#f6f4ec', x + .05, y0 + .115, z - .12, .05, .035, .035, 5);
      box('wood:#6b3e2d', x - .15, y0, z + .12, .42, .016, .22);
      box('#252121', x + .22, y0, z + .17, .09, .12, .02);
      b.ball('#eeeae0', x + .22, y0 + .06, z + .184, .025, .03, .012, 5);
    } else if (variant === 1) {
      for (let k = 0; k < 7; k++) box(['#d94a4a','#e8893c','#e7c64b','#5aa05a','#4a8fc4','#6d65b0'][k % 6], x - .18 + k * .04, y0, z + .12, .04, .095, .12);
      b.ball('#f6f4ec', x - .06, y0 + .115, z + .12, .05, .035, .035, 5);
      b.lathe('#f1eee5', x + .12, z + .15, y0, [[.05, 0], [.10, .055], [.09, .065], [.05, .02]], 8);
      for (const dx of [.23, .34]) {
        b.disc('#b72326', x + dx, z - .05, y0, .034, .034, .115, 8);
        b.disc('#d9d6cc', x + dx, z - .05, y0 + .115, .035, .035, .015, 8);
      }
    } else if (variant === 2) {
      box('#b7d7d9', x + .18, y0, z - .10, .22, .09, .11);
      b.ball('#f6f4ec', x + .18, y0 + .11, z - .10, .05, .032, .032, 5);
      box('wood:#6b3e2d', x - .12, y0, z - .10, .36, .014, .20);
      b.disc('#c9302c', x - .22, z + .22, y0, .032, .032, .075, 8);
      b.disc('#e5ddc8', x - .22, z + .22, y0 + .075, .025, .025, .016, 8);
    } else {
      box('wood:#6b3e2d', x - .10, y0, z + .11, .40, .016, .22);
      box('#252121', x + .20, y0, z + .15, .10, .12, .02);
      b.ball('#eeeae0', x + .20, y0 + .06, z + .164, .028, .032, .01, 5);
      box('#d8a6ab', x - .05, y0, z - .18, .16, .09, .10);
      b.ball('#f6f3ea', x - .05, y0 + .10, z - .18, .05, .04, .035, 5);
    }
  };

  const tableSet = (x, z, rot, variant) => {
    table(x, z, variant);
    for (let k = 0; k < 4; k++) {
      const a = rot + k * PI / 2;
      chair(x + cos(a) * .76, z + sin(a) * .76, a + PI / 2);
    }
  };
  tableSet(-.4, -2.9, 0, 0);
  tableSet(-3.2, -3.8, PI / 5, 1);
  tableSet(1.9, -3.0, PI / 9, 2);
  tableSet(-.9, -5.6, PI / 12, 3);
  tableSet(-3.25, -6.5, PI / 7, 1);
  tableSet(2.3, -5.6, 0, 0);
  tableSet(-.5, -8.7, PI / 8, 2);
  tableSet(3.1, -8.6, PI / 6, 3);
  tableSet(2.8, -10.9, 0, 0);

  // Dark entrance mat inside the threshold.
  box('#3d3230', -2.15, .006, -.95, 1.25, .012, .58);
}
