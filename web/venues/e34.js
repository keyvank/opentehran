// Balad کافه A.M (token 401kdNgN5S4eVO), roster e34 A&M Arabic Cafe.
// Viewed photos: 7 (poi_photo-1894577, main room), 9 (cup logo), 10 (shelf/radiator),
// 11 (brick wall/pendants), 12 (balcony), 13 (white window), 14 (window wall/plants/stone pier),
// 15 (hookah lounge), 16 (blue-glowing bar/espresso/brick/foliage).
export const venue = {
  name: 'A&M Arabic Cafe', fa: 'کافه عربی A&M',
  photos: ['https://balad.ir/p/401kdNgN5S4eVO/gallery'],
  observed: 'Interior of A.M Coffee on the Valiasr/Enghelab corner (Balad کافه A.M, 9 m from the roster pin, address Valiasr, Bozorgmehr, Falastin; A.M Coffee logo on the cup in photo 9). Charcoal walls and dark ceiling, cream square tile floor, stepped cream vertical-slat feature wall, white ladder shelf, white column radiator, framed blue-car painting and bridge print, five-pane white-framed window wall with coffee-cup decals, tall white planters and a rough stacked-stone pier at the right rear, black wire-basket round tables and black diamond-lattice chairs on wooden legs, ring chandeliers and rope-hung Edison bulbs. Also seen: white brick patch on grey wall, glowing cyan rounded bar with espresso machine and artificial foliage (photo 16), side white uPVC window with trees (13), upper floor balcony (12) and hookah lounge (15).',
  estimated: 'No verified exterior/frontage photo was viewed, so the street wall and glass door are understated. Dimensions, masonry sizes, exact table count and placement, the single venue-name plaque over the bar, and the unseen front/left edges are inferred from tile modules, chairs and window proportions. The hookah lounge and upper balcony in photos 12 and 15 are omitted; the white-brick/bar corner is compressed into the front-right bay.',
  width: 8.8, depth: 10.9, entry: -0.05,
  eye: [-1.6, -1.0, -0.03], aim: [0.45, -8.6],
  solids: [
    [-4.28,-5.45,.12,5.45],[4.28,-5.45,.12,5.45],[0,-10.82,4.4,.12],
    [-2.575,-.1,1.83,.1],[2.525,-.1,1.88,.1],
    [-2.55,-2.55,.88,.88],[-2.72,-5.45,.9,.9],[-2.45,-8.25,.85,.85],
    [2.55,-3.65,.85,.85],[2.58,-6.35,.88,.88],[0,-9.4,.88,.88],
    [3.56,-1.45,.68,.68],[4.06,-2.55,.24,.55],
    [-2.95,-10.32,.26,.26],[2.42,-10.28,.26,.26],
  ],
};

const { sin, cos, PI, atan2, abs } = Math;
const fract = v => abs(v - Math.floor(v));
const hash = (i, j) => fract(sin(i * 12.9898 + j * 78.233) * 43758.5453);
const dark = 'plaster:#3b3739', ceil = 'plaster:#211c1d', slate = 'plaster:#2c2729';
const pvc = 'plaster:#e9e5da', metal = 'metal:#1a191d', woodLeg = 'wood:#a2734d';
const tiles = ['#d9d0bc', '#d2c9b4', '#e2dac7', '#cbc2ad'];
const leafKeys = ['fabric:#405a2c', 'fabric:#58743a', 'fabric:#2f4724', 'fabric:#748343'];

export function draw(b, sign) {
  const quad = b.quad.bind(b), floor = b.floor.bind(b), box = b.box.bind(b);
  const rod = (k, a, c, r = .02, e = r, n = 4) => b.rod(k, a, c, r, e, n);
  const ball = b.ball.bind(b), lathe = b.lathe.bind(b), disc = b.disc.bind(b);
  const rectZ = (k, x1, x2, y1, y2, z) => quad(k, [x1, y1, z], [x2, y1, z], [x2, y2, z], [x1, y2, z]);
  const rectX = (k, x, y1, y2, z1, z2) => quad(k, [x, y1, z1], [x, y1, z2], [x, y2, z2], [x, y2, z1]);

  // Floor slab and glossy cream square tiles over dark grout.
  box('concrete:#443f39', 0, -.21, -5.45, 8.8, .2, 10.9);
  for (let i = 0; i < 16; i++) for (let j = 0; j < 20; j++)
    floor(tiles[(i * 7 + j * 13 + i * j) % 4], -4.125 + i * .55, -.2725 - j * .545, .535, .53, 0);

  // Shell: side walls, split right wall around the rear side window, ceiling and cornice.
  box(dark, -4.32, 0, -5.45, .16, 3.35, 10.9);
  box(dark, 4.32, 0, -3.95, .16, 3.35, 7.9);
  box(dark, 4.32, 0, -10.37, .16, 3.35, .74);
  box(dark, 4.32, 0, -8.95, .16, .95, 2.1);
  box(dark, 4.32, 2.45, -8.95, .16, .9, 2.1);
  box(ceil, 0, 3.35, -5.45, 8.8, .14, 10.9);
  box(slate, -4.19, 3.23, -5.45, .08, .12, 10.74);
  box(slate, 4.19, 3.23, -5.45, .08, .12, 10.74);
  box(slate, 0, 3.23, -10.70, 8.46, .12, .08);
  box(slate, 0, 3.23, -.02, 8.46, .12, .08);

  // Understated street wall and glass entry door (1.5 m clear opening).
  box(dark, -2.575, 0, -.08, 3.65, 3.35, .16);
  box(dark, 2.525, 0, -.08, 3.75, 3.35, .16);
  box(dark, -.05, 2.4, -.08, 1.4, .95, .16);
  box(metal, -.79, 0, -.08, .08, 2.44, .2);
  box(metal, .69, 0, -.08, .08, 2.44, .2);
  box(metal, -.05, 2.38, -.08, 1.56, .08, .2);
  quad('glass:#9db9bd', [-.75, .03, -.06], [.65, .03, -.06], [.65, 2.36, -.06], [-.75, 2.36, -.06]);
  rod('metal:#9a9c9f', [.45, 1.0, -.02], [.45, 1.35, -.02], .016);
  box(metal, -.05, 0, -.04, 1.4, .012, .12);

  // Rear wall opening for the five-pane window wall.
  box(dark, -3.775, 0, -10.82, 1.25, 3.35, .16);
  box(dark, 3.575, 0, -10.82, 1.65, 3.35, .16);
  box(dark, -.2, 0, -10.82, 5.9, .92, .16);
  box(dark, -.2, 2.48, -10.82, 5.9, .87, .16);
  quad('glass:#c2dde0', [-3.15, .92, -10.765], [2.75, .92, -10.765], [2.75, 2.48, -10.765], [-3.15, 2.48, -10.765]);
  box(pvc, -.2, .88, -10.72, 6.1, .06, .14);
  box(pvc, -.2, 2.44, -10.72, 6.0, .07, .09);
  for (const x of [-3.17, 2.77]) box(pvc, x, .92, -10.73, .08, 1.56, .08);
  for (let k = 1; k < 5; k++) {
    const x = -3.15 + k * 1.18;
    box(pvc, x, .92, -10.73, .065, 1.56, .075);
    rod('metal:#8e8f8c', [x + .055, 1.38, -10.69], [x + .055, 1.52, -10.69], .012);
  }

  // Warm evening street/trees seen through the rear window (painted in shallow relief).
  rectZ('#d4d3c9', -3.2, 2.8, 2.05, 2.48, -10.881);
  rectZ('#e7d2aa', -3.2, 2.8, 1.55, 2.05, -10.881);
  rectZ('#b79d73', -3.2, 2.8, .9, 1.55, -10.881);
  rectZ('#c89758', -3.1, -1.45, .92, 2.12, -10.874);
  rectZ('#d6c097', .35, 2.62, .92, 1.78, -10.874);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) {
    rectZ('#6d593c', -2.85 + i * .52, -2.67 + i * .52, 1.28 + j * .34, 1.52 + j * .34, -10.871);
    rectZ('#8e7a59', .72 + i * .58, .92 + i * .58, 1.22 + j * .28, 1.43 + j * .28, -10.871);
  }
  const canopies = [[-2.0, 1.55, .46], [-1.15, 1.92, .42], [-.25, 1.48, .44], [.65, 1.82, .40], [1.5, 1.5, .36], [2.35, 1.98, .34]];
  canopies.forEach(([x, y, r], i) => {
    ball(leafKeys[i % 4], x, y, -10.853, r, r * .82, .045, 5);
    box('wood:#5c4731', x, .92, -10.866, .045, 1.05, .03);
  });
  for (const s of [-2.55, 2.15]) {
    const cx = s, cy = 1.74, z = -10.731, sc = .82, k = 'metal:#141216';
    const glow = s < 0 ? 'glow:#ff5a47' : 'glow:#4ea9ff';
    ball(glow, cx, cy - .16 * sc, z - .004, .32 * sc, .055 * sc, .004, 8);
    ball(k, cx, cy - .16 * sc, z + .004, .27 * sc, .03 * sc, .008, 8);
    quad(k, [cx - .2 * sc, cy + .16 * sc, z + .008], [cx + .2 * sc, cy + .16 * sc, z + .008],
      [cx + .13 * sc, cy - .12 * sc, z + .008], [cx - .13 * sc, cy - .12 * sc, z + .008]);
    for (let i = 0; i < 4; i++) {
      const a = -1.1 + i * .55, c = a + .55, r = .085 * sc;
      const p = t => [cx + .21 * sc + cos(t) * r, cy + .02 * sc + sin(t) * r, z + .01];
      rod(k, p(a), p(c), .016 * sc, .016 * sc, 3);
    }
    for (const dx of [-.06, .06]) {
      const pts = [0, 1, 2, 3].map(i => [cx + (dx + .035 * sin(i * 1.9 + (dx < 0 ? 0 : 1.2))) * sc,
        cy + (.2 + i * .11) * sc, z + .006]);
      for (let i = 0; i < 3; i++) {
        rod(glow, pts[i].map((v, j) => j === 2 ? v - .005 : v), pts[i + 1].map((v, j) => j === 2 ? v - .005 : v), .028 * sc, .028 * sc, 4);
        rod(k, pts[i], pts[i + 1], .016 * sc, .016 * sc, 4);
      }
    }
  }

  // Left rear vertical wood-slat screen and right rear rough stacked-stone pier.
  for (let i = 0; i < 15; i++) {
    const x = -4.17 + i * .066, c = i % 3 ? 'wood:#b98d61' : 'wood:#a87b51';
    box(c, x, 0, -10.715, .054, 2.96, .05);
  }
  const stones = ['stone:#777168', 'stone:#8b8478', 'stone:#5f5a53', 'stone:#9a9184', 'stone:#6e675e'];
  for (let r = 0; r < 16; r++) for (let c = 0; c < 5; c++) {
    const x = 2.93 + c * .285, y = r * .202, p = .05 + hash(r, c) * .055;
    box(stones[Math.floor(hash(r + 3, c + 7) * 5) % 5], x, y, -10.74 + p / 2, .267, .188, p);
  }

  // Left wall: stepped cream vertical-slat feature over charcoal wall.
  const slatBase = z => z > -2.1 ? 2.45 : z > -3.1 ? 2.0 : z > -4.1 ? 1.55 :
    z > -5.1 ? 1.12 : z > -6.2 ? 1.75 : z > -7.0 ? 2.25 : 2.75;
  for (let k = 0; k < 104; k++) {
    const z = -1.1 - k * .066, yb = slatBase(z);
    const c = ['wood:#e8dfcb', 'wood:#e1d6bf', 'wood:#ede5d3'][k % 3];
    box(c, -4.195, yb, z, .05, 3.3 - yb, .056);
  }
  // Framed blue-car painting under the slats.
  box('wood:#3a2b21', -4.21, .84, -3.55, .05, .68, .62);
  rectX('#b45322', -4.177, .88, 1.48, -3.82, -3.28);
  rectX('#763f24', -4.176, 1.22, 1.48, -3.82, -3.55);
  rectX('#4a4038', -4.175, .88, 1.08, -3.82, -3.28);
  rectX('#2e7fb7', -4.172, 1.08, 1.24, -3.79, -3.40);
  quad('#2e7fb7', [-4.17, 1.24, -3.69], [-4.17, 1.24, -3.47], [-4.17, 1.35, -3.51], [-4.17, 1.35, -3.65]);
  quad('#b9dce4', [-4.168, 1.25, -3.67], [-4.168, 1.25, -3.50], [-4.168, 1.33, -3.53], [-4.168, 1.33, -3.63]);
  for (const z of [-3.71, -3.46]) ball('metal:#151417', -4.166, 1.08, z, .006, .085, .085, 6);

  // Right wall: ochre bar bay, white ladder shelf/radiator, stepped white painted brick.
  box('plaster:#b26f3a', 4.215, 0, -1.1, .05, 3.25, 2.2);
  const brickKeys = ['plaster:#e6e1d6', 'plaster:#dbd5c8', 'plaster:#d2cbbc', 'plaster:#ece8df'];
  for (let r = 0; r < 30; r++) for (let c = 0; c < 16; c++) {
    if (c + .75 * (29 - r) <= 7) continue;
    const z0 = -3.06 - c * .30 - (r % 2 ? .15 : 0), y0 = r * .106;
    if (z0 - .28 < -7.86 || z0 > -3.05) continue;
    if (hash(r + 11, c + 5) < .06) continue;
    rectX(brickKeys[Math.floor(hash(r, c + 20) * 4) % 4], 4.22, y0, y0 + .096, z0, z0 - .28);
  }
  // White ladder shelf with books, radiator below, and framed bridge print above.
  box(pvc, 4.08, .28, -2.11, .30, 2.12, .045);
  box(pvc, 4.08, .28, -3.01, .30, 2.12, .045);
  for (const y of [.55, .95, 1.35, 1.75, 2.15]) box(pvc, 4.06, y, -2.56, .32, .04, .86);
  const books = [['#2f4d3c', -.42, .24, .035], ['#263436', -.375, .22, .03], ['#5d3d34', -.335, .25, .04], ['#3c4d3a', -.29, .21, .035]];
  for (const [k, z, h, d] of books) box(k, 4.02, 1.79, -2.56 + z, .15, h, d);
  for (let i = 0; i < 9; i++) box(pvc, 4.14, .13, -2.96 + i * .10, .07, .56, .035);
  box(pvc, 4.14, .70, -2.56, .05, .035, .88);
  box(metal, 4.205, 2.46, -2.55, .03, .46, .66);
  rectX('#e8e3d5', 4.185, 2.50, 2.88, -2.82, -2.28);
  rectX('#aab2b3', 4.183, 2.53, 2.85, -2.79, -2.31);
  rectX('#738284', 4.18, 2.53, 2.65, -2.79, -2.31);
  rectX('#33383a', 4.179, 2.65, 2.76, -2.79, -2.31);
  for (const z of [-2.72, -2.38]) box('#33383a', 4.177, 2.65, z, .006, .16, .035);
  rod('#33383a', [4.176, 2.76, -2.72], [4.176, 2.55, -2.55], .008, .008, 3);
  rod('#33383a', [4.176, 2.76, -2.38], [4.176, 2.55, -2.55], .008, .008, 3);
  // Dark framed city/moon painting on the exposed grey wall beside the brick.
  box(metal, 4.205, 2.34, -3.68, .03, .46, .64);
  rectX('#17222f', 4.185, 2.39, 2.75, -3.95, -3.41);
  ball('glow:#d9893f', 4.178, 2.64, -3.62, .005, .085, .085, 8);
  rectX('#0c1219', 4.176, 2.39, 2.56, -3.95, -3.41);
  for (let i = 0; i < 5; i++) rectX('#d2b073', 4.172, 2.43 + (i % 2) * .04, 2.46 + (i % 2) * .04,
    -3.9 + i * .095, -3.87 + i * .095);

  // Right rear side window with white uPVC frame and autumn trees outside.
  rectX('#d3dad7', 4.385, 2.45, 1.85, -10.0, -7.9);
  rectX('#e9d8b6', 4.385, 1.85, 1.38, -10.0, -7.9);
  rectX('#c8a46a', 4.385, 1.38, .95, -10.0, -7.9);
  for (const [z, y, ry, rz] of [[-8.45, 1.78, .56, .46], [-9.15, 1.58, .5, .42], [-9.65, 1.88, .52, .4]]) {
    ball('fabric:#5f7438', 4.36, y, z, .018, ry, rz, 5);
    box('wood:#5f4a33', 4.35, .95, z, .015, 1.05, .08);
  }
  rectX('glass:#c2dce0', 4.225, .95, 2.45, -8.95, -7.9);
  rectX('glass:#c2dce0', 4.225, .95, 2.45, -10.0, -8.95);
  box(pvc, 4.20, .92, -8.95, .14, .07, 2.2);
  box(pvc, 4.20, 2.41, -8.95, .10, .07, 2.16);
  box(pvc, 4.20, .95, -7.94, .10, 1.5, .08);
  box(pvc, 4.20, .95, -9.96, .10, 1.5, .08);
  box(pvc, 4.20, .99, -8.95, .10, 1.42, .07);
  rod('metal:#9a9c9f', [4.13, 1.38, -8.9], [4.13, 1.55, -8.9], .014);

  // Blue-glowing rounded bar counter, espresso machine and foliage garland.
  const bx = 3.56, bz = -1.45;
  lathe('plaster:#eef1f0', bx, bz, 0, [[.55, 0], [.58, .06], [.58, .26]], 14);
  lathe('glow:#7cdcff', bx, bz, .26, [[.585, 0], [.585, .30]], 14);
  lathe('plaster:#eef1f0', bx, bz, .56, [[.585, 0], [.585, .04]], 14);
  disc('metal:#1a1a1e', bx, bz, .60, .64, .64, .04, 16);
  box('metal:#b9bfc3', bx - .05, .64, bz + .02, .48, .34, .42);
  box('metal:#2a2c2f', bx - .05, .98, bz + .02, .48, .035, .42);
  rectX('#26282b', bx - .292, .68, .94, bz - .15, bz + .19);
  for (const z of [bz - .10, bz + .12]) {
    rod('metal:#c6c9c8', [bx - .29, .80, z], [bx - .35, .80, z], .052, .045, 6);
    rod('wood:#3a2a20', [bx - .35, .78, z], [bx - .45, .75, z], .017, .014, 4);
  }
  rod('metal:#d0d2d1', [bx - .28, .87, bz + .16], [bx - .40, .70, bz + .22], .012, .01, 4);
  box('metal:#7c8082', bx - .34, .64, bz, .08, .03, .38);
  for (const z of [bz - .12, bz, bz + .12])
    lathe('glow:#f0ede1', bx - .12, z, .99, [[.036, 0], [.042, .06], [0, .065]], 8);
  // Hanging foliage clusters over the bar bay and ceiling edge.
  const sprig = (x, y, z, r, s) => {
    for (let i = 0; i < 6; i++) {
      const a = s * 1.7 + i * 2.4, e = [x + cos(a) * r * 1.5, y + r * .35 * sin(i * 1.9 + s), z + sin(a) * r * 1.5];
      const sp = [-sin(a) * r * .45, cos(a) * r * .45];
      quad(leafKeys[(i + Math.floor(s)) % 4], [x, y, z], [e[0] + sp[0], e[1] + .06, e[2] + sp[1]],
        [e[0] - sp[0], e[1] - .02, e[2] - sp[1]], [x + cos(a) * r * .7, y - .04, z + sin(a) * r * .7]);
    }
  };
  for (let k = 0; k < 8; k++) sprig(4.02 - .05 * (k % 2), 2.94 + .06 * sin(k * 1.3), -.4 - k * .28, .21, k);
  for (const x of [2.85, 3.2, 3.55]) sprig(x, 3.04, -.52, .20, x * 10);
  sign(4.18, 2.45, -1.35, 1.35, .42, 'کافه A.M', 'A.M COFFEE', '#201b1b', '#f0d59b', -Math.PI / 2);

  // Potted plants flanking the rear window and two white curtain/radiator extras omitted.
  const frond = (x, y, z, a, len, w, k) => quad(k,
    [x, y, z], [x + cos(a) * len * .45 - sin(a) * w, y + len * .55, z + sin(a) * len * .45 + cos(a) * w],
    [x + cos(a) * len, y + len * .85, z + sin(a) * len],
    [x + cos(a) * len * .45 + sin(a) * w, y + len * .58, z + sin(a) * len * .45 - cos(a) * w]);
  const planter = (x, z) => {
    lathe('plaster:#e6e1d5', x, z, 0, [[.12, 0], [.15, .42], [.18, .52], [.17, .64]], 10);
    disc('plaster:#3a2e24', x, z, .62, .145, .145, .02, 10);
    for (let i = 0; i < 9; i++) {
      const a = i * 2.4;
      rod('wood:#4f5a32', [x, .63, z], [x + cos(a) * .10, .85, z + sin(a) * .10], .012, .008, 4);
      frond(x + cos(a) * .08, .72, z + sin(a) * .08, a, .42 + .06 * (i % 3), .065, leafKeys[i % 4]);
    }
  };
  planter(-2.95, -10.3);
  planter(2.42, -10.26);

  // Ceiling medallions, two ring chandeliers and rope-hung Edison pendants.
  const chandelier = (x, z) => {
    disc('plaster:#2c2625', x, z, 3.334, .40, .40, .012, 14);
    rod('metal:#2a2521', [x, 3.34, z], [x, 2.96, z], .02, .016, 5);
    b.lathe('metal:#2a2521', x, z, 2.90, [[.05, 0], [.12, .10], [.04, .17]], 8);
    for (let i = 0; i < 16; i++) {
      const a = i * PI / 8, c = a + PI / 8;
      rod('metal:#2a2521', [x + .40 * cos(a), 2.78, z + .40 * sin(a)],
        [x + .40 * cos(c), 2.78, z + .40 * sin(c)], .017, .017, 4);
    }
    for (let i = 0; i < 6; i++) {
      const a = i * PI / 3, bx2 = x + .36 * cos(a), bz2 = z + .36 * sin(a);
      rod('metal:#2a2521', [x, 2.99, z], [bx2, 2.80, bz2], .011, .009, 4);
      rod('glow:#efe0bd', [bx2, 2.80, bz2], [bx2, 2.92, bz2], .019, .017, 4);
      ball('glow:#ffe3a2', bx2, 2.975, bz2, .045, .075, .045, 5);
    }
  };
  chandelier(-.55, -4.35);
  chandelier(.55, -7.55);
  const pendant = (x, z, y) => {
    rod('wood:#7a583b', [x, 3.34, z], [x + .05, y + .12, z], .011, .011, 4);
    rod('metal:#2a2521', [x + .05, y + .12, z], [x + .05, y + .03, z], .028, .024, 6);
    ball('glow:#ffdf9c', x + .05, y, z, .055, .075, .055, 5);
  };
  for (const [x, z, y] of [[-3.35, -1.35, 2.55], [-2.15, -3.9, 2.35], [-3.4, -6.3, 2.5],
    [-1.25, -6.9, 2.35], [1.35, -2.75, 2.45], [2.95, -4.9, 2.5], [3.35, -7.4, 2.35],
    [1.15, -8.8, 2.55], [-.45, -8.35, 2.65], [-1.2, -1.9, 2.6]]) pendant(x, z, y);

  // Round black wire-basket tables and black diamond-lattice chairs on wooden legs.
  const table = (x, z, r, h = .74) => {
    disc(metal, x, z, h - .035, r, r * .98, .035, 14);
    for (let i = 0; i < 8; i++) {
      const a = i * PI / 4, b = a + PI / 4;
      rod(metal, [x + .24 * cos(a), .03, z + .24 * sin(a)], [x + .11 * cos(b), h - .04, z + .11 * sin(b)], .012, .01, 4);
    }
    for (let i = 0; i < 10; i++) {
      const a = i * PI / 5, c = a + PI / 5;
      rod(metal, [x + .24 * cos(a), .025, z + .24 * sin(a)],
        [x + .24 * cos(c), .025, z + .24 * sin(c)], .013, .013, 3);
    }
    for (let i = 0; i < 8; i++) {
      const a = i * PI / 4, c = a + PI / 4;
      rod(metal, [x + .11 * cos(a), .69, z + .11 * sin(a)],
        [x + .11 * cos(c), .69, z + .11 * sin(c)], .011, .011, 3);
    }
  };
  const chair = (x, z, a) => {
    const ca = cos(a), sa = sin(a);
    const p = (u, v, y) => [x + u * sa + v * ca, y, z - u * ca + v * sa];
    disc('fabric:#242328', x, z, .425, .205, .195, .04, 10);
    for (const u of [-.15, .15]) for (const v of [-.14, .14])
      rod(woodLeg, p(u * 1.35, v * 1.35, 0), p(u, v, .43), .015, .017, 4);
    const vb = u => -.24 + .08 * (u / .22) ** 2;
    const us = [-.21, -.07, .07, .21];
    for (const u of us) {
      rod(metal, p(u, vb(u), .47), p(u * 1.03, vb(u) - .015, .65), .013, .013, 3);
      rod(metal, p(u * 1.03, vb(u) - .015, .65), p(u * 1.06, vb(u), .83), .013, .013, 3);
    }
    for (let i = 0; i < 3; i++) {
      const u1 = us[i], u2 = us[i + 1];
      rod(metal, p(u1, vb(u1), .83), p(u2, vb(u2), .83), .014, .014, 4);
      rod(metal, p(u1, vb(u1), .47), p(u2, vb(u2), .47), .013, .013, 4);
    }
    for (let i = 0; i < 4; i++) {
      const u1 = -.21 + i * .12, u2 = u1 + .12;
      rod(metal, p(u1, vb(u1), .49), p(u2, vb(u2), .81), .011, .011, 3);
      if (i % 2) rod(metal, p(u2, vb(u2), .49), p(u1, vb(u1), .81), .011, .011, 3);
    }
  };
  const sets = [
    [-2.55, -2.55, .40, [[-.58, -.38], [.52, -.35], [.05, .68]]],
    [-2.72, -5.45, .42, [[-.62, .22], [.12, -.66], [.58, .44]]],
    [-2.45, -8.25, .40, [[.02, -.66], [.62, -.2], [-.62, -.15]]],
    [2.55, -3.65, .39, [[-.64, .1], [.28, -.62], [.25, .62]]],
    [2.58, -6.35, .42, [[-.5, -.5], [.2, .68], [.64, -.12]]],
    [0, -9.4, .42, [[-.68, .12], [.68, .12], [0, .7]]],
  ];
  for (const [x, z, r, chairs] of sets) {
    table(x, z, r);
    for (const [dx, dz] of chairs) {
      const a = atan2(-dz, -dx);
      chair(x + dx, z + dz, a);
    }
  }
}
