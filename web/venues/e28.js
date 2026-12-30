// Balad POI 245eV5BCYYqqzE, images poi_photo-3930799, 3930791, 3930781, 3930780,
// 3930778, 3930776, 3930772, 3868371, 3868370, 3868369, 3868368, 3868377, 3868376, 3868375.
export const venue = {
  name: 'Yadegari Traditional Restaurant', fa: 'رستوران سنتی یادگاری',
  photos: [
    'https://balad.ir/p/245eV5BCYYqqzE/gallery',
    'https://balad.ir/p/کافه-رستوران-یادگاری_restaurant-cafe-245eV5BCYYqqzE',
  ],
  observed: 'Yadegari (کافه رستوران یادگاری) at Enghelab / Vesal Shirazi by University of Tehran, rostered as رستوران سنتی یادگاری; listing phone 02166478494, site yadegari1344.ir. Photos show the long traditional dining hall: cream terrazzo floor with dark diamond inserts; two long glass-topped walnut tables flanking a clear centre aisle; carved wooden chairs with red-striped woven seats; rows of mirrored spiral columns with turquoise capitals; transverse scalloped golden-wood vault ribs; crystal-and-brass chandeliers; brick lower walls with blind arches, framed pictures and yellow cove lights; a raised rear stage with brick pointed-arch backdrop, wooden double door, round clock, two flanking niches with medallions, green sawtooth cornice, Persian rug, flags, music stand, speakers and kilim pile; blue-tiled octagonal fountain with blue ceramic finial and plants; left qahvekhane counter with brick-and-turquoise tile back wall, framed photos, coloured mural, brass samovar, hanging plaque and timber X-lattice mezzanine; right stained-glass door/window, mannequin and thatched parasol lamp; vintage TV/radio cabinet and posters.',
  estimated: 'Exterior facade at Z=0 is understated and inferred (no verified exterior photo was viewed); entry portal, dimensions, exact bay count, full table count, rear unseen corners, ceiling zone above chandeliers, stage wing limits, and precise placement/orientation of fountain, mezzanine and right stained-glass corner were composed from photo perspectives. Balad pin is about 31 m from the roster point; branch identity relies on the matching Yadegari name, Enghelab/University address and website. Menu photographs and the logo card were not modelled.',
  width: 10.4, depth: 16.6, entry: 3.1,
  eye: [2.72, -1.25, 0.055], aim: [-0.35, -10.8],
  solids: [
    [-5.28,-8.3,.1,8.3],[5.28,-8.3,.1,8.3],[0,-16.52,5.2,.09],
    [-1.5,-.09,3.7,.09],[4.6,-.09,.6,.09],
    [-.35,-3.1,1.18,1.18],[0,-15.05,4.3,1.58],
    [-1.35,-8.55,.66,4.2],[1.35,-8.55,.66,4.2],
    [-4.72,-2.7,.38,1.56],[4.48,-3.35,.35,.35],
    [-3.95,-4.8,.52,.52],[3.95,-4.8,.52,.52],[-3.95,-7.4,.52,.52],[3.95,-7.4,.52,.52],
    [-3.95,-10.1,.52,.52],[3.95,-10.1,.52,.52],
    [-2.45,-4.3,.22,.22],[2.45,-4.3,.22,.22],[-2.45,-6.3,.22,.22],[2.45,-6.3,.22,.22],
    [-2.45,-8.3,.22,.22],[2.45,-8.3,.22,.22],[-2.45,-10.3,.22,.22],[2.45,-10.3,.22,.22],
    [-2.45,-12.3,.22,.22],[2.45,-12.3,.22,.22],
  ],
};

const { sin, cos, PI } = Math, both = [-1, 1];
const brick = 'brick:#986244', brickD = 'brick:#7d4e35', brickPale = 'brick:#b27d58';
const plaster = 'plaster:#d5bd8c', sand = 'plaster:#b99266', cream = 'plaster:#e2cfa7';
const floorK = '#c9b78f', tile = 'tile:#218b91', tileD = 'tile:#166d74';
const woodD = 'wood:#58331c', wood = 'wood:#7b4a25', woodL = 'wood:#b88245', woodG = 'wood:#d1a45c';
const gold = 'metal:#c39a51', brass = 'metal:#a98145', silver = 'metal:#b5a893', iron = 'metal:#292723';
const wipe = '#f3ead8', redCloth = 'fabric:#8d332b', kilim = 'fabric:#9b8764', blue = 'tile:#1c8fb4';
const glowWarm = 'glow:#ffd896', glassK = 'glass:#d7ebe3';

export function draw(b, sign) {
  const box = b.box.bind(b), q = b.quad.bind(b), floor = b.floor.bind(b);
  const rod = (k, a, c, r, e = r, n = 4) => b.rod(k, a, c, r, e, n);
  const disc = (k, x, z, y, a, c, h, n = 10) => b.disc(k, x, z, y, a, c, h, n);
  const diamond = (k, x, z, s, y) => q(k, [x, y, z + s], [x + s, y, z], [x, y, z - s], [x - s, y, z]);
  const discZ = (k, x, y, z, r, n = 14) => {
    for (let i = 0; i < n; i++) {
      const a = i * 2 * PI / n, c = (i + 1) * 2 * PI / n;
      q(k, [x, y, z], [x + r * cos(a), y + r * sin(a), z], [x + r * cos(c), y + r * sin(c), z], [x, y, z]);
    }
  };

  // Floor, slab and terrazzo diamond insets.
  box('concrete:#6f5c45', 0, -.25, -8.3, 10.4, .25, 16.6);
  floor(floorK, 0, -8.3, 10.04, 16.44, .003);
  floor('#d2c199', 0, -8.8, 1.42, 9.6, .006);
  for (const x of [-.62, .62]) for (let z = -1.5; z > -13.2; z -= 1.55) diamond('#36423b', x, z, .17, .011);
  for (const x of [-4.15, 4.15]) for (let z = -1.1; z > -13.5; z -= 1.8) diamond('#36423b', x, z, .16, .011);
  for (const [x, z] of [[.1,-2.2],[-1.9,-.9],[1.9,-.8],[2.9,-4.8],[-2.9,-5.9]]) diamond('#3b463e', x, z, .15, .012);

  // Shell walls.
  for (const s of both) {
    box(plaster, s * 5.28, 0, -8.3, .16, 4.65, 16.6);
    box(brick, s * 5.16, 0, -8.3, .08, 2.38, 16.44);
    box(woodD, s * 5.11, 2.38, -8.3, .06, .09, 16.4);
    box(gold, s * 5.1, 2.46, -8.3, .035, .035, 16.1);
  }
  box(brick, 0, 0, -16.52, 10.4, 4.65, .16);
  box(plaster, 0, 4.56, -8.3, 10.4, .14, 16.6);
  // Front wall with 1.8 m entry opening at x=3.1.
  box(brick, -1.5, 0, -.09, 7.4, 4.65, .18);
  box(brick, 4.6, 0, -.09, 1.2, 4.65, .18);
  box(brick, 3.1, 3.0, -.09, 1.8, 1.65, .18);
  for (const x of [2.18, 4.02]) box(wood, x, 0, -.12, .13, 3.02, .24);
  box(wood, 3.1, 2.93, -.13, 1.98, .14, .28);
  // Entry fanlight transom and two open stained-glass leaves.
  box(glassK, 3.1, 2.55, -.24, 1.68, .34, .03);
  const paneCols = ['#c9332e', '#2e8ac4', '#e5c53b', '#2d9b58'];
  for (let i = 0; i < 8; i++) box(paneCols[i % 4], 2.34 + i * .22, 2.56, -.22, .19, .32, .035);
  for (let i = 0; i < 6; i++) box(paneCols[(i + 1) % 4], 2.29 + (i % 3) * .56, 2.62 + (i < 3 ? 0 : .16), -.205, .52, .14, .03);
  for (const s of both) {
    box(wood, 3.1 + s * .9, 0, -.24, .06, 2.98, .05);
    box(wood, 3.1 + s * .74, 0, -.72, .06, .95, .9);
    box(wood, 3.1 + s * .74, .95, -.72, .06, .05, .9);
    for (let j = 0; j < 3; j++) box(paneCols[(j + (s > 0 ? 1 : 0)) % 4], 3.1 + s * .74, 1.03 + j * .38, -.88, .04, .34, .4);
    box(wood, 3.1 + s * .74, 2.15, -.72, .06, .08, .9);
  }
  // Interior facade sign (original name only).
  sign(3.1, 3.86, .025, 3.35, .5, 'رستوران سنتی یادگاری', '', 'wood:#4a2b16', '#eac473', 0);

  // Rear stage wall: green sawtooth frieze and dark cornice.
  box(cream, 0, 4.09, -16.425, 10.1, .27, .04);
  for (let i = 0; i < 31; i++) {
    const x = -4.95 + i * .33;
    q(tile, [x - .15, 4.1, -16.4], [x, 4.34, -16.4], [x + .15, 4.1, -16.4], [x, 4.1, -16.4]);
  }
  box(tileD, 0, 3.98, -16.415, 10.12, .07, .035);
  box(woodD, 0, 4.36, -16.41, 10.15, .07, .045);
  // Central plaster arch panel, brick voussoir ring and wooden double door.
  box(sand, 0, .33, -16.425, 2.9, 1.85, .025);
  for (let i = 0; i < 8; i++) {
    const t0 = i / 8, t1 = (i + 1) / 8, t = (t0 + t1) / 2, w = 1.45 * Math.pow(1 - t, .7);
    q(sand, [-w, 2.16 + t0 * 1.12, -16.42], [w, 2.16 + t0 * 1.12, -16.42],
      [w, 2.16 + t1 * 1.12, -16.42], [-w, 2.16 + t1 * 1.12, -16.42]);
  }
  const archPts = [];
  for (let i = 0; i <= 9; i++) {
    const a = i / 9 * PI / 2;
    archPts.push([-1.55 * Math.pow(cos(a), .8), 2.12 + 1.2 * Math.pow(sin(a), .9)]);
  }
  for (let i = 0; i < 9; i++) {
    const p = archPts[i], n = archPts[i + 1];
    rod(brickPale, [p[0], p[1], -16.3], [n[0], n[1], -16.3], .105, .105, 4);
    rod(brickPale, [-p[0], p[1], -16.3], [-n[0], n[1], -16.3], .105, .105, 4);
  }
  box(woodD, 0, .33, -16.39, 1.68, 1.94, .10);
  for (const s of both) {
    box(wood, s * .36, .36, -16.32, .68, 1.79, .07);
    for (let j = 0; j < 3; j++) box(j === 1 ? wood : woodD, s * .36, .44 + j * .54, -16.282, .5, .42, .025);
    box(woodD, s * .36, .44 + 1.62, -16.275, .58, .05, .03);
    for (const y of [1.12, 1.93]) for (const dx of [-.22, 0, .22]) {
      box(iron, s * (.36 + dx), y, -16.25, .045, .045, .03);
    }
    rod(iron, [s * .15, 1.3, -16.25], [s * .15, 1.3, -16.22], .055, .055, 8);
  }
  box(iron, 0, .36, -16.285, .035, 1.78, .03);
  // Wall clock above the door.
  discZ(woodD, 0, 2.76, -16.24, .39, 18);
  discZ(gold, 0, 2.76, -16.228, .335, 18);
  discZ('#efe3c6', 0, 2.76, -16.214, .285, 18);
  for (let i = 0; i < 12; i++) {
    const a = i * PI / 6, r0 = i % 3 === 0 ? .19 : .215, r1 = .255;
    rod(iron, [sin(a) * r0, 2.76 + cos(a) * r0, -16.2], [sin(a) * r1, 2.76 + cos(a) * r1, -16.2], .011, .011, 3);
  }
  rod(iron, [0, 2.76, -16.19], [-.12, 2.84, -16.19], .018, .012, 3);
  rod(iron, [0, 2.76, -16.19], [.15, 2.66, -16.19], .016, .010, 3);
  discZ(gold, 0, 2.76, -16.175, .035, 8);
  // Flanking plaster niches, brick arches and circular wall medallions.
  for (const s of both) {
    const cx = s * 3.28;
    box(sand, cx, .45, -16.42, 1.38, 1.68, .025);
    for (let i = 0; i < 5; i++) {
      const t0 = i / 5, t1 = (i + 1) / 5, t = (t0 + t1) / 2, w = .69 * Math.pow(1 - t, .7);
      q(sand, [cx - w, 2.13 + t0 * .76, -16.415], [cx + w, 2.13 + t0 * .76, -16.415],
        [cx + w, 2.13 + t1 * .76, -16.415], [cx - w, 2.13 + t1 * .76, -16.415]);
    }
    for (let i = 0; i < 7; i++) {
      const a0 = i / 7 * PI / 2, a1 = (i + 1) / 7 * PI / 2, f = a => [cx + s * .76 * Math.pow(cos(a), .8), 2.1 + .86 * Math.pow(sin(a), .9), -16.3];
      rod(brickPale, f(a0), f(a1), .09, .09, 4);
    }
    box(woodD, cx - s * .76, .45, -16.36, .12, 2.3, .08);
    discZ(woodD, cx, 3.48, -16.35, .36, 16);
    discZ('#a67a42', cx, 3.48, -16.336, .30, 16);
    discZ(wood, cx, 3.48, -16.324, .2, 12);
    discZ(gold, cx + .04, 3.52, -16.31, .09, 10);
    box(wood, cx + s * .84, .45, -16.36, .12, 2.34, .08);
    discZ(gold, s * 2.18, 2.48, -16.39, .13, 10);
    q(glowWarm, [s * 2.18 - .11, 2.38, -16.37], [s * 2.18 + .11, 2.38, -16.37],
      [s * 2.18 + .14, 2.57, -16.37], [s * 2.18 - .14, 2.57, -16.37]);
    // sconce arm + bulb
    rod(iron, [s * 2.18, 2.25, -16.37], [s * 2.18, 2.12, -16.12], .022, .022, 4);
    b.ball(glowWarm, s * 2.18, 2.08, -16.08, .075, .11, .075, 7);
  }

  // Raised stage with tile-diamond riser, steps, carpet and Persian rug.
  box(brick, 0, 0, -15.1, 8.62, .30, 2.92);
  box('#bda57c', 0, .30, -15.1, 8.62, .03, 2.92);
  box(tile, 0, .075, -13.63, 8.56, .17, .025);
  for (let i = 0; i < 24; i++) {
    const x = -4.12 + i * .36;
    q(cream, [x - .1, .16, -13.61], [x, .245, -13.61], [x + .1, .16, -13.61], [x, .075, -13.61]);
    q(cream, [x - .1, .16, -13.61], [x, .075, -13.61], [x + .1, .16, -13.61], [x, .245, -13.61]);
  }
  box(brickD, 0, .27, -13.61, 8.64, .055, .06);
  box('#bda57c', 0, 0, -13.16, 3.05, .105, .34);
  box('#bda57c', 0, 0, -13.485, 3.05, .215, .33);
  box(brick, 0, 0, -13.16, 3.05, .07, .36);
  box('#bda57c', 0, .39, -14.82, 2.75, .025, 1.68);
  box('#76212a', 0, .415, -14.82, 2.62, .018, 1.56);
  box('#c09752', 0, .432, -14.82, 2.42, .012, 1.36);
  box('#852530', 0, .447, -14.82, 2.24, .014, 1.18);
  diamond('#b68b47', 0, -14.82, .46, .467);
  diamond('#6e1d27', 0, -14.82, .25, .473);
  diamond('#c79d55', 0, -14.82, .1, .479);
  for (const sx of both) for (const sz of both) diamond('#b68b47', sx * .95, -14.82 + sz * .49, .15, .469);
  // Stage props: speaker cabinets, music stand, wooden stools, piled kilim.
  for (const [x, z] of [[-2.1, -14.05], [2.25, -14.08]]) {
    box(iron, x, .33, z, .56, .56, .42);
    box('#171614', x, .82, z - .02, .5, .12, .38);
    discZ('#3a3935', x, 1.1, z + .215, .13, 10);
    discZ('#46453f', x, 1.1, z + .22, .08, 10);
  }
  rod(iron, [-.95, .33, -14.55], [-.95, 1.36, -14.55], .022, .02, 5);
  box(iron, -.95, 1.33, -14.57, .48, .36, .045);
  box(wipe, -.95, 1.38, -14.54, .38, .24, .022);
  for (const a of [0, 2.1, 4.2]) rod(iron, [-.95, .34, -14.55], [-.95 + cos(a) * .28, .34, -14.55 + sin(a) * .28], .018, .018, 4);
  for (const [x, z] of [[-.44, -15.95], [.06, -15.95]]) {
    box(wood, x, .33, z, .34, .42, .34);
    box(woodD, x, .75, z, .38, .04, .38);
  }
  for (let i = 0; i < 4; i++) box(i % 2 ? kilim : '#817057', -3.05, .33 + i * .12, -15.25, .78, .11, .62);
  box('#a44a39', 2.9, .33, -15.35, .65, .28, .48);
  box(cream, 2.9, .61, -15.35, .59, .06, .42);
  // White logo flag and small Iranian table flags.
  rod(gold, [1.62, .33, -15.35], [1.62, 2.55, -15.35], .025, .02, 5);
  box('#f1e7d2', 1.82, 1.32, -15.35, .62, 1.22, .025);
  discZ('#dea22f', 1.82, 1.83, -15.32, .17, 14);
  discZ('#2c2416', 1.82, 1.83, -15.305, .115, 12);
  sign(1.82, 1.84, -15.28, .46, .22, 'یادگاری', '', 'transparent', '#f0d17c', 0);
  for (const [x, z, y] of [[-2.78, -15.85, 1.18], [-2.35, -15.85, 1.32]]) {
    rod(gold, [x, .33, z], [x, y + .28, z], .014, .012, 4);
    box('#1f8a58', x + .12, y + .14, z, .24, .09, .02);
    box('#f1ece0', x + .12, y + .05, z, .24, .09, .02);
    box('#d43a38', x + .12, y - .04, z, .24, .09, .02);
  }

  // Side walls: blind brick arches, frames, pictures and bench cove lights.
  for (const s of both) {
    const x = s * 5.08;
    for (let k = 0; k < 4; k++) {
      const z = -4.6 - k * 2.2;
      box(brickPale, x, 0, z, .05, 2.3, .24);
      box(cream, x - s * .009, .55, z + 1.1, .035, 1.18, 1.28);
      for (let i = 0; i < 3; i++) {
        const t = (i + .5) / 3, w = .64 * Math.pow(1 - Math.abs(t - .5) * 1.25, .65);
        box(cream, x - s * .012, 1.73 + i * .16, z + 1.1, .03, .16, Math.max(.15, w * 1.35));
      }
      box(woodD, x - s * .025, 1.86, z + 1.1, .05, .05, 1.45);
      // framed picture inside arch
      box(woodD, x - s * .03, 1.12, z + 1.1, .06, .62, .48);
      box(s === -1 ? '#8f805f' : '#79745f', x - s * .062, 1.16, z + 1.1, .025, .54, .4);
      // wall sconce between arches
      discZ(gold, s * 5.04, 2.42, z + 1.1, .075, 8);
      rod(iron, [x, 2.26, z + 1.1], [x - s * .26, 2.12, z + 1.1], .022, .022, 4);
      b.ball(glowWarm, x - s * .33, 2.08, z + 1.1, .07, .105, .07, 6);
    }
    // continuous banquette cushions and yellow illuminated cove
    box(woodD, s * 4.86, 0, -8.2, .64, .4, 10.2);
    box(redCloth, s * 4.82, .4, -8.2, .68, .11, 10.16);
    box('#5f2a23', s * 5.06, .52, -8.2, .12, .62, 10.1);
    box(woodG, s * 4.92, 1.14, -8.2, .08, .05, 10.14);
    box(glowWarm, s * 5.0, 1.22, -8.2, .04, .045, 9.9);
  }

  // Scalloped wooden vault ribs across the hall.
  const archXZ = (z, yOff = 0) => {
    for (let i = 0; i < 12; i++) {
      const x0 = -5.08 + i * .8467, x1 = x0 + .8467;
      const y0 = 2.9 + 1.62 * (1 - Math.pow(Math.abs(x0 / 5.08), .72)) + yOff;
      const y1 = 2.9 + 1.62 * (1 - Math.pow(Math.abs(x1 / 5.08), .72)) + yOff;
      rod(woodG, [x0, y0, z], [x1, y1, z], .115, .115, 4);
      rod(woodD, [x0, y0 - .12, z + .05], [x1, y1 - .12, z + .05], .055, .055, 3);
    }
  };
  for (const z of [-.95, -3.1, -5.2, -7.3, -9.4, -11.5, -13.55]) archXZ(z);
  for (const s of both) for (const z of [-.95, -3.1, -5.2, -7.3, -9.4, -11.5, -13.55]) {
    box(tile, s * 4.92, 2.52, z, .42, .32, .46);
    box(gold, s * 4.92, 2.76, z, .5, .09, .54);
    box(woodD, s * 4.92, 2.84, z, .58, .1, .62);
  }
  box(woodD, 0, 4.5, -8.3, .18, .12, 15.8);
  // Painted cream spandrels with portrait-like medallions and vine scrolls.
  for (const s of both) for (const z of [-4.1, -7.3, -10.5]) {
    q(cream, [s * 5.06, 2.55, z + 1.05], [s * 5.06, 2.55, z - 1.05],
      [s * 5.06, 3.95, z - .35], [s * 5.06, 3.95, z + .35]);
    discZ('#b88d57', s * 5.025, 3.28, z, .22, 12);
    discZ('#8f5c32', s * 5.02, 3.28, z, .13, 10);
    box('#3b3828', s * 5.015, 3.15, z, .02, .24, .28);
  }

  // Mirrored spiral columns with turquoise capitals.
  function column(x, z) {
    disc(gold, x, z, 0, .28, .28, .1, 10);
    disc(woodD, x, z, .1, .24, .24, .1, 10);
    rod(silver, [x, .2, z], [x, 2.48, z], .15, .14, 10);
    for (let i = 0; i < 18; i++) {
      const a = i / 18 * 2 * PI * 4.5, c = (i + 1) / 18 * 2 * PI * 4.5;
      rod(gold, [x + .16 * cos(a), .26 + i * 2.22 / 18, z + .16 * sin(a)],
        [x + .16 * cos(c), .26 + (i + 1) * 2.22 / 18, z + .16 * sin(c)], .034, .034, 3);
    }
    disc(gold, x, z, 2.38, .2, .2, .08, 10);
    disc(tile, x, z, 2.46, .25, .25, .17, 10);
    box(wood, x, 2.62, z, .4, .1, .4);
    box(tileD, x, 2.72, z, .52, .13, .52);
    box(gold, x, 2.85, z, .59, .06, .59);
    box(woodD, x, 2.91, z, .48, .16, .48);
  }
  const colZ = [-4.3, -6.3, -8.3, -10.3, -12.3];
  for (const s of both) for (const z of colZ) column(s * 2.45, z);

  // Chandeliers along the central aisle.
  function chandelier(x, z) {
    rod(gold, [x, 4.52, z], [x, 3.76, z], .028, .02, 5);
    b.lathe(brass, x, z, 3.05, [[.03, 0], [.13, .12], [.06, .22], [.12, .36], [.04, .5], [.11, .62], [.025, .76]], 10);
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * 2 * PI, ux = cos(a), uz = sin(a);
      rod(brass, [x + ux * .1, 3.47, z + uz * .1], [x + ux * .62, 3.37, z + uz * .62], .022, .018, 3);
      rod(brass, [x + ux * .62, 3.37, z + uz * .62], [x + ux * .62, 3.62, z + uz * .62], .018, .014, 3);
      disc(glowWarm, x + ux * .62, z + uz * .62, 3.58, .055, .055, .06, 6);
      b.lathe('glass:#fff1c9', x + ux * .62, z + uz * .62, 3.63, [[.03, 0], [.085, .09], [.035, .22]], 4);
      b.lathe(glassK, x + ux * .36, 3.16, z + uz * .36, [[.015, 0], [.05, .08], [.015, .14]], 3);
    }
    for (let i = 0; i < 3; i++) {
      const a = i / 3 * 2 * PI;
      b.lathe('glass:#f5fff7', x + cos(a) * .25, z + sin(a) * .25, 3.2, [[.02, 0], [.075, .08], [.025, .16]], 4);
    }
  }
  for (const z of [-3.9, -6.7, -9.5, -12.3]) chandelier(0, z);

  // Long glass-topped tables with geometric inlay and tea services.
  function longTable(s) {
    const x = s * 1.37, zc = -8.55, len = 8.3;
    box(woodD, x, 0, zc, 1.08, .72, len);
    box(wood, x, .72, zc, 1.16, .07, len + .06);
    floor(wood, x, zc, 1.06, len - .04, .755);
    for (let z = -4.62; z > -12.55; z -= .72) for (const dx of [-.26, .26]) {
      diamond(gold, x + dx, z, .15, .761);
      diamond(woodD, x + dx, z, .075, .763);
    }
    floor(glassK, x, zc, 1.04, len - .08, .812);
    box(woodD, x, .71, zc - len / 2 + .03, 1.2, .12, .08);
    // cups, pots, plates, napkin caddy along the glass top
    for (let i = 0; i < 6; i++) {
      const z = -4.85 - i * 1.38;
      const px = x + (i % 2 ? .22 : -.2);
      b.lathe(wipe, px, z, .82, [[.055, 0], [.085, .03], [.088, .1], [.058, .145], [.026, .16]], 8);
      b.lathe(wipe, px, z, .98, [[.018, 0], [.035, .025], [.012, .055]], 5);
      for (const dz of [.24, .35]) b.lathe(glassK, px - .08, z + dz, .82, [[.026, 0], [.03, .02], [.032, .09]], 6);
      disc(wipe, x - .21, z + .52, .82, .105, .105, .012, 10);
      disc(wipe, x - .21, z + .52, .834, .085, .085, .01, 10);
      if (i % 2 === 0) {
        const tx = x + .15;
        box(wood, tx, .82, z - .55, .28, .1, .17);
        for (const d of [-.07, 0, .07]) box(wipe, tx + d, .92, z - .55, .05, .11, .11);
      }
    }
  }
  longTable(-1); longTable(1);

  // Carved wooden chairs along the aisle sides of the long tables.
  function chair(x, z, dir) {
    const bx = x - dir * .2;
    for (const sx of [-.18, .18]) for (const sz of [-.19, .19]) {
      rod(wood, [x + sx, 0, z + sz], [x + sx * .9, .43, z + sz], .028, .024, 3);
    }
    box(redCloth, x, .42, z, .46, .075, .45);
    for (let i = 0; i < 2; i++) box(woodD, x, .496, z - .1 + i * .2, .42, .012, .04);
    for (const sz of [-.2, .2]) {
      rod(wood, [bx, .42, z + sz], [bx, .96, z + sz], .032, .028, 4);
      rod(wood, [bx, .96, z + sz], [bx - dir * .015, 1.18, z + sz], .045, .018, 4);
    }
    box(wood, bx, .88, z, .065, .1, .5);
    box(woodD, bx, .62, z, .055, .06, .46);
    for (const dz of [-.14, 0, .14]) box(wood, bx, .66, z + dz, .04, .22, .04);
    for (const sz of [-.18, .18]) rod(wood, [x + dir * .23, .55, z + sz], [bx, .88, z + sz], .026, .02, 3);
  }
  for (let i = 0; i < 8; i++) {
    const z = -5.0 - i * .96;
    chair(-.66, z, -1);
    chair(.66, z, 1);
  }

  // Side tables with glass tops and inner chairs by the banquettes.
  for (const s of both) for (const z of [-4.8, -7.4, -10.1]) {
    const x = s * 3.95;
    box(woodD, x, 0, z, .86, .72, .86);
    box(wood, x, .72, z, .95, .065, .95);
    floor(wood, x, z, .86, .86, .755);
    diamond(gold, x, z, .35, .761);
    diamond(woodD, x, z, .18, .763);
    floor(glassK, x, z, .84, .84, .81);
    chair(s * 3.12, z, s > 0 ? 1 : -1);
    disc(wipe, x + s * .08, z - .16, .81, .1, .1, .012, 10);
    b.lathe(wipe, x - s * .12, z + .15, .81, [[.05, 0], [.075, .11], [.04, .16]], 8);
    box(wood, x, .81, z - .26, .26, .1, .15);
    box(wipe, x, .91, z - .26, .17, .1, .09);
    // warm wall pin light over each table
    b.ball(glowWarm, s * 4.98, 1.9, z, .055, .08, .055, 6);
  }

  // Left-front qahvekhane counter, tiled back wall, photos, mural and mezzanine.
  box(woodD, -4.76, 0, -2.7, .56, .98, 3.0);
  box(wood, -4.76, .98, -2.7, .66, .05, 3.08);
  box(glassK, -4.76, 1.03, -2.7, .61, .015, 3.02);
  for (let i = 0; i < 12; i++) box('#3f2413', -4.46, .08, -4.12 + i * .26, .035, .86, .14);
  // turquoise and cream tile rectangles on brick panel
  for (let r = 0; r < 6; r++) for (let c = 0; c < 8; c++) {
    if ((r + c * 2) % 4 === 0) box(tile, -5.075, 1.02 + r * .14, -1.62 - c * .32, .025, .11, .24);
    if ((r * 3 + c) % 7 === 0) box(cream, -5.075, 1.02 + r * .14, -1.62 - c * .32, .025, .105, .2);
  }
  // framed black-and-white photographs on the brick wall
  for (const [z, y, zs, ys] of [[-1.45, 1.95, .34, .42], [-2.28, 2.08, .48, .32], [-2.92, 1.72, .46, .34], [-3.72, 2.02, .3, .38]]) {
    box(woodD, -5.05, y, z, .05, ys, zs);
    box('#b9b3a3', -5.015, y + .02, z, .02, ys - .09, zs - .09);
    box('#6a665d', -5.0, y + .02, z, .015, ys - .18, zs - .17);
  }
  // mural above the tiles
  box(cream, -5.055, 2.68, -2.72, .04, 1.12, 2.9);
  box('#e2a63b', -5.03, 2.75, -2.75, .035, .22, 2.5);
  box('#b54a35', -5.025, 2.58, -2.45, .03, .18, 1.35);
  box('#3e7b9d', -5.025, 2.3, -3.05, .03, .18, .9);
  box('#e8d59e', -5.02, 2.24, -2.35, .03, .11, 1.3);
  for (let i = 0; i < 6; i++) {
    box(i % 2 ? '#b54a35' : '#315a45', -5.01, 2.45 + (i % 2) * .1, -1.75 - i * .36, .03, .19, .15);
    box('#e0b083', -5.005, 2.65 + (i % 3) * .07, -1.72 - i * .36, .025, .1, .08);
  }
  // hanging brass plaque, samovar, old radio/TV and bell on the counter
  sign(-4.93, 1.88, -3.55, .55, .32, 'یادگاری', '', 'metal:#b58a45', '#251709', PI / 2);
  b.lathe(brass, -4.76, -1.78, 1.05, [[.18, 0], [.2, .08], [.15, .2], [.17, .32], [.12, .42], [.05, .52], [.03, .62]], 12);
  rod(gold, [-4.76, 1.06, -1.78], [-4.76, 1.65, -1.78], .025, .025, 5);
  rod(gold, [-4.76, 1.58, -1.78], [-4.94, 1.66, -1.78], .022, .022, 4);
  b.lathe(brass, -4.76, -1.78, 1.66, [[.045, 0], [.085, .05], [.09, .11], [.03, .16]], 8);
  box('#191715', -4.76, 1.05, -2.48, .38, .28, .42);
  box('#a8b0a8', -4.76, 1.1, -2.255, .29, .19, .025);
  box(iron, -4.76, 1.35, -2.48, .42, .06, .44);
  box('#161514', -4.74, 1.05, -3.05, .32, .15, .52);
  discZ('#55524a', -4.565, 1.16, -3.05, .075, 8);
  for (const z of [-2.2, -3.2]) {
    rod(gold, [-4.47, 2.65, z], [-4.47, 1.9, z], .02, .018, 4);
    b.lathe(brass, -4.47, z, 1.76, [[.045, 0], [.16, .04], [.18, .16], [.05, .24]], 10);
  }
  // Mezzanine platform with timber X-lattice railing.
  box(woodD, -4.5, 2.54, -3.0, 1.34, .14, 3.6);
  box(woodL, -4.5, 2.68, -3.0, 1.4, .05, 3.66);
  for (const z of [-1.24, -4.76]) box(wood, -3.84, 0, z, .14, 2.55, .14);
  for (const z of [-1.22, -4.78]) box(woodL, -3.84, 2.68, z, .14, .66, .12);
  for (const y of [2.84, 3.26]) box(woodG, -3.86, y, -3.0, .09, .08, 3.65);
  for (let i = 0; i < 5; i++) {
    const z0 = -4.75 + i * .69, z1 = z0 + .69, y0 = 2.88, y1 = 3.24;
    rod(woodL, [-3.86, y0, z0], [-3.86, y1, z1], .026, .026, 4);
    rod(woodL, [-3.86, y1, z0], [-3.86, y0, z1], .026, .026, 4);
    if (i) rod(woodG, [-3.86, y0, z0], [-3.86, y1, z0], .03, .03, 4);
  }
  for (let i = 0; i < 5; i++) box(woodD, -4.1 + i * .18, 2.68, -1.5, .12, .2, .12);

  // Blue-tiled octagonal fountain with blue ceramic finial and plants.
  const fx = -.35, fz = -3.1;
  b.disc('tile:#176f8e', fx, fz, 0, 1.2, 1.2, .25, 8);
  b.disc(tile, fx, fz, .25, 1.12, 1.12, .04, 8);
  b.disc('glow:#4ac9ed', fx, fz, .286, .95, .95, .018, 8);
  b.disc('#1d6f86', fx, fz, .292, .7, .7, .018, 8);
  b.lathe(tileD, fx, fz, .3, [[.36, 0], [.32, .1], [.18, .24], [.14, .42], [.23, .52], [.38, .58]], 14);
  b.lathe('tile:#278fbd', fx, fz, .82, [[.15, 0], [.34, .07], [.64, .22], [.68, .31], [.58, .29], [.36, .13], [.12, .05]], 16);
  b.lathe(gold, fx, fz, 1.11, [[.15, 0], [.2, .05], [.16, .1]], 12);
  b.lathe('#1b8eb9', fx, fz, 1.18, [[.16, 0], [.26, .15], [.22, .34], [.1, .5], [.16, .62], [.19, .72], [.1, .8], [.035, .85]], 12);
  b.ball(gold, fx, 2.07, fz, .07, .09, .07, 7);
  for (const s of both) b.ball(gold, fx + s * .2, 1.52, fz + .08, .055, .09, .055, 6);
  for (let i = 0; i < 4; i++) {
    const a = i * PI / 2 + PI / 4;
    rod('glass:#bdefff', [fx + cos(a) * .64, 1.06, fz + sin(a) * .64],
      [fx + cos(a) * 1.02, .3, fz + sin(a) * 1.02], .018, .012, 4);
  }
  const leafCols = ['#2f5a2d', '#497436', '#65873a', '#3b6934'];
  for (let i = 0; i < 10; i++) {
    const a = i * 2 * PI / 10 + .3, r = .92 + (i % 3) * .12;
    const px = fx + cos(a) * r, pz = fz + sin(a) * r, h = .28 + (i % 4) * .1;
    rod('#365b2d', [px, .25, pz], [px + cos(a) * .1, .3 + h, pz + sin(a) * .1], .022, .018, 3);
    for (let j = 0; j < 3; j++) {
      const aa = a + j * 2.2;
      box(leafCols[(i + j) % 4], px + cos(aa) * .17, .36 + h + (j % 2) * .06, pz + sin(aa) * .17, .28, .07, .15);
    }
  }

  // Right stained-glass wall window, mannequin and thatched parasol lamp.
  const wx = 5.065;
  box(woodD, wx, .62, -2.65, .08, 2.1, 1.72);
  for (let r = 0; r < 6; r++) for (let c = 0; c < 3; c++) {
    const col = paneCols[(r * 2 + c + (r > 2 ? 1 : 0)) % 4];
    box(col, 5.02, .74 + r * .32, -3.16 + c * .5, .035, .26, .43);
    box(wood, 5.0, .71 + r * .32, -3.16 + c * .5, .04, .045, .5);
  }
  for (let c = 0; c < 4; c++) box(wood, 5.0, .72 + c * .64, -2.65, .04, 2.34, .055);
  // pointed glass fan above the rectangular grid
  for (let i = 0; i < 4; i++) {
    const z0 = -3.42 + i * .42, z1 = z0 + .42, zc = (z0 + z1) / 2;
    q(paneCols[i % 4], [5.0, 2.66, z0], [5.0, 2.66, z1], [5.0, 3.0 + (i === 1 || i === 2 ? .14 : 0), zc], [5.0, 2.66, zc]);
  }
  rod(wood, [5.0, 2.66, -3.45], [5.0, 3.08, -2.99], .035, .035, 4);
  rod(wood, [5.0, 2.66, -1.85], [5.0, 3.08, -2.31], .035, .035, 4);
  // thatched parasol floor lamp
  rod(wood, [4.5, 0, -3.35], [4.5, 1.5, -3.35], .035, .03, 5);
  b.disc(wood, 4.5, -3.35, 0, .28, .28, .06, 10);
  b.lathe(woodL, 4.5, -3.35, 1.05, [[.68, 0], [.62, .06], [.32, .38], [.05, .62]], 16);
  b.disc('#d6b66f', 4.5, -3.35, 1.04, .69, .69, .045, 16);
  b.ball('#a82d37', 4.5, 1.55, -3.35, .075, .075, .075, 7);
  // mannequin / wax figure on pedestal by the stained glass
  box(woodD, 4.76, 0, -2.05, .42, .92, .42);
  box(wood, 4.76, .92, -2.05, .46, .06, .46);
  box(iron, 4.76, .98, -2.05, .3, .58, .22);
  box('#d8d0bd', 4.76, 1.38, -1.94, .16, .28, .03);
  box('#a64545', 4.71, 1.38, -1.93, .035, .28, .035);
  b.ball('#c99268', 4.76, 1.7, -2.05, .13, .15, .13, 8);
  b.disc(iron, 4.76, -2.05, 1.81, .22, .22, .03, 12);
  b.disc(iron, 4.76, -2.05, 1.84, .13, .13, .08, 10);

  // Vintage TV/radio cabinet and framed poster near the left front.
  box(wood, -3.75, 0, -1.05, 1.55, .92, .52);
  for (let i = 0; i < 8; i++) box(woodD, -4.45 + i * .05, .08, -.77, .025, .78, .025);
  for (let i = 0; i < 8; i++) box(woodD, -3.05 + i * .05, .08, -.77, .025, .78, .025);
  box('#171716', -3.95, .3, -1.0, .72, .5, .3);
  box('#858c82', -3.95, .38, -.84, .55, .34, .03);
  box(wood, -3.75, .9, -1.05, 1.6, .08, .56);
  box(iron, -3.38, .98, -1.05, .52, .3, .36);
  box('#77766f', -3.38, 1.04, -.86, .34, .17, .03);
  box('#9c9a91', -3.95, .98, -1.02, .5, .18, .28);
  for (const dx of [-.16, .16]) discZ(iron, -3.95 + dx, 1.07, -.875, .085, 8);
  box('#171716', -4.45, .98, -1.05, .4, .35, .35);
  box('#8f8c82', -4.45, 1.04, -.87, .18, .14, .03);
  // small posters and framed black-and-white courtyard photo near entry
  box(woodD, -1.75, 1.35, -.185, .72, .96, .05);
  box('#c5c1b4', -1.75, 1.39, -.155, .64, .88, .03);
  box('#6e6b63', -1.75, 1.43, -.135, .52, .8, .02);
  for (const x of [-3.0, -1.9, -.8]) {
    box(woodD, x, 1.55, -.185, .72, .86, .045);
    box(['#b9a372', '#8e9a91', '#b08c6d'][Math.round(x + 3) % 3], x, 1.58, -.16, .62, .76, .03);
    box('#e8d8ad', x, 1.86, -.14, .4, .24, .02);
  }
}
