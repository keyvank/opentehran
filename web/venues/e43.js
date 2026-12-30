// Balad gallery P1ZmgGb4AK2qYK, viewed images 2-8: poi_photo-987869 (sign wall),
// 987868 & 987867 (alley gate), 834646 (glass cafe), review_photo-11130 (garden),
// 327640 (this brick veranda), 327639 (mansion facade). Photo 327640 is the model.
export const venue = {
  name: 'Rooberoo Mansion', fa: 'کافه عمارت روبه‌رو',
  photos: ['https://balad.ir/p/P1ZmgGb4AK2qYK/gallery'],
  observed: 'Rooberoo Mansion (عمارت روبرو), Enghelab/Valiasr, Tehran. The tiled brick veranda in photo 327640 is identified by the same white doors with teal poster, distressed wooden sash window, carved cream chest with red geraniums, black chair, brick ledge with white/grey pots, herringbone brick ceiling, and right-hand opening to the ivy garden also seen on the mansion facade (327639).',
  estimated: 'Veranda bay scaled from the ~0.95 m doors and six floor tiles across: 2.4 m clear width, 4.65 m long, 2.8 m ceiling. Exact poster text, door notices, outside garden depth, foliage, and unseen front/left wall beyond the frame are compressed or inferred from the glimpses in photos 11130/327639.',
  width: 4.4, depth: 5.0, entry: -0.25, eye: [-0.28, -0.18, 0.035], aim: [-0.22, -4.25],
  solids: [
    [-1.6,-2.325,.2,2.325],[-.4,-4.8,1.4,.15],[1.225,-.315,.225,.315],
    [1.225,-4.535,.225,.415],[.84,-2.375,.16,1.745],[2.15,-2.65,.05,2.25],
    [-.38,-4.32,.56,.23],[.38,-4.28,.23,.22],[1.85,-4.94,.35,.06],
  ],
};
const { sin, cos, PI } = Math;
export function draw(b) {
  const box = b.box.bind(b), q = b.quad.bind(b), fl = b.floor.bind(b), rod = b.rod.bind(b);
  const brick = 'brick:#a8492c', redBrick = 'brick:#9e3f25', oldBrick = 'brick:#b05a40';
  const cream = 'wood:#e7dfc9', trim = 'wood:#d8cfb7', grey = 'plaster:#b8b0a0';
  const darkWood = 'wood:#6d4b34', paleWood = 'wood:#d9cdb2', iron = 'metal:#3a3b39';
  const leaf = (k, x, y, z, l, a, t) => {
    const c = cos(a), s = sin(a), px = -s * l * .2, pz = c * l * .2, dx = c * l / 2, dz = s * l / 2, dy = t * l / 2;
    q(k, [x - dx, y - dy, z - dz], [x + px, y + dy * .18, z + pz],
      [x + dx, y + dy, z + dz], [x - px, y - dy * .18, z - pz]);
  };
  const pot = (k, x, z, y, prof, soil = true) => {
    b.lathe(k, x, z, y, prof, 14);
    const top = Math.max(...prof.map(p => p[1])), r = Math.max(...prof.map(p => p[0]));
    if (soil) b.disc('concrete:#463a2f', x, z, y + top + .001, r * .82, r * .82, .006, 12);
  };
  // Base slab, grey stone tile grid (six across, twelve deep), threshold.
  box('concrete:#4d453d', -0.2, -0.15, -2.325, 2.4, 0.14, 4.65);
  const tiles = ['stone:#b9ae97', 'stone:#afa48e', 'stone:#c1b7a0', 'stone:#a79d89', 'stone:#b4aa94'];
  for (let i = 0; i < 6; i++) for (let j = 0; j < 12; j++)
    fl(tiles[(i * 3 + j * 5 + i * j) % tiles.length], -1.4 + (i + .5) * .4, -(j + .5) * .3875, .385, .374, 0);
  // Brick shell: thick left house wall, end wall, right piers and lintel.
  box(brick, -1.6, 0, -2.325, .4, 2.95, 4.65);
  box(brick, -0.4, 0, -4.8, 2.8, 2.95, .3);
  box(brick, 1.225, 0, -0.315, .45, 2.95, .63);
  box(brick, 1.225, 0, -4.535, .45, 2.95, .83);
  box(brick, 1.225, 2.44, -2.375, .45, .51, 3.49);
  box('concrete:#83796b', -0.175, 2.95, -2.325, 3.25, .1, 4.65);
  // Herringbone/basketweave ceiling: alternating pairs of real small bricks over a dark bed.
  box('concrete:#35261f', -0.2, 2.83, -2.325, 2.4, .12, 4.65);
  const tones = ['#9f3f25', '#b34c2d', '#8e3822', '#c05a36', '#7d3424', '#a9472a', '#963d27'];
  const cw = 2.4 / 7, cd = 4.65 / 14;
  for (let i = 0; i < 7; i++) for (let j = 0; j < 14; j++) {
    const cx = -1.4 + (i + .5) * cw, cz = -(j + .5) * cd, p = (i + j) % 2;
    for (const s of [-1, 1]) {
      const k = tones[(i * 5 + j * 3 + p * 2 + (s > 0 ? 1 : 0)) % tones.length];
      if (!p) box(k, cx, 2.80, cz + s * cd / 4, cw - .016, .032, cd / 2 - .014);
      else box(k, cx + s * cw / 4, 2.80, cz, cw / 2 - .014, .032, cd - .016);
    }
  }
  // LEFT WALL: white double door (near), grey plaster band, single notice door.
  const lw = -1.34;
  box(trim, lw, 2.22, -0.96, .14, .16, 1.36);
  for (const z of [-0.36, -1.56]) box(trim, lw, 0, z, .14, 2.24, .10);
  for (const lc of [-0.685, -1.235]) {
    for (const s of [-1, 1]) box(cream, lw - .01, .03, lc + s * .24, .06, 2.17, .06);
    box(cream, lw - .01, .03, lc, .05, .42, .44);
    box(cream, lw - .01, 2.10, lc, .06, .10, .44);
    box('glass:#a9c7c5', lw - .02, .45, lc, .02, 1.65, .43);
    for (const s of [-1, 1]) box(cream, lw + .005, .45, lc + s * .225, .04, .035, .04);
  }
  // Teal poster with white emblem, rows of icons and unreadable text bars (door 327640).
  box('#1b96a7', -1.325, .62, -1.235, .01, 1.44, .27);
  box('#f2f5ef', -1.318, 1.83, -1.235, .006, .13, .10);
  for (let i = 0; i < 11; i++) {
    const y = .76 + i * .094;
    box('#eef5f1', -1.318, y, -1.335, .006, .030, .030);
    box('#d9eeee', -1.318, y + .006, -1.235, .006, .012, .116);
    box('#d9eeee', -1.318, y + .019, -1.275, .006, .006, .03);
  }
  box('#c7e4e4', -1.318, 1.43, -1.235, .006, .006, .25);
  // dark pull handle between the two glazed leaves.
  rod(iron, [-1.325, 1.05, -.955], [-1.27, 1.05, -.955], .011, .011, 6);
  rod(iron, [-1.325, 1.26, -.955], [-1.27, 1.26, -.955], .011, .011, 6);
  rod(iron, [-1.272, 1.02, -.955], [-1.272, 1.30, -.955], .015, .015, 7);
  // single door: grey plaster surround, cream frame, paper notice with QR, louvre lines.
  box(grey, -1.37, 0, -2.22, .05, 2.34, .90);
  box(trim, lw, 2.10, -2.22, .11, .15, .84);
  for (const z of [-1.86, -2.58]) box(trim, lw, 0, z, .11, 2.24, .10);
  box(cream, -1.345, .03, -2.22, .04, 2.05, .58);
  for (const [y, h] of [[.12, .007], [.76, .007], [.86, .007], [1.98, .007]])
    box('#c9bea5', -1.322, y, -2.22, .008, h, .50);
  for (const z of [-2.485, -1.955]) box('#c9bea5', -1.322, .12, z, .008, 1.86, .007);
  box('#f0ede2', -1.320, 1.22, -2.21, .007, .56, .19);
  for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) {
    const bit = ((i * 3 + j * 5 + i * j) % 3) !== 0;
    if (bit) box('#3e3d38', -1.315, 1.68 + i * .020, -2.275 + j * .020, .004, .018, .018);
  }
  for (let i = 0; i < 4; i++) box('#7d786c', -1.315, 1.32 + i * .030, -2.16, .004, .012, .10 - i * .012);
  for (let i = 0; i < 5; i++) box('#9a917d', -1.318, .30 + i * .075, -2.23, .006, .022, .24);
  rod(iron, [-1.33, 1.00, -1.98], [-1.27, 1.00, -1.98], .012, .012, 6);
  rod(iron, [-1.27, 1.00, -1.98], [-1.27, 1.26, -1.98], .015, .015, 7);
  // conduit and cream cylinder wall lights on the left brickwork.
  rod('metal:#3b3530', [-1.385, 2.68, -.50], [-1.385, 2.68, -4.48], .012, .012, 5);
  rod('metal:#3b3530', [-1.385, 2.68, -2.22], [-1.385, 2.24, -2.22], .010, .010, 5);
  for (const z of [-0.56, -1.98]) {
    rod('plaster:#e9e2cf', [-1.40, 2.57, z], [-1.255, 2.57, z], .062, .054, 12);
    rod('glow:#ffeecc', [-1.258, 2.57, z], [-1.238, 2.57, z], .047, .047, 12);
  }
  // END WALL: faded sash window, peeling cream panels, dirty transom, dark latch.
  const wx = -0.38, wz = -4.615;
  box(darkWood, -0.90, .65, wz, .09, 1.68, .07);
  box(darkWood, 0.14, .65, wz, .09, 1.68, .07);
  box(darkWood, wx, 2.24, wz, 1.13, .09, .07);
  box(darkWood, wx, .65, -4.56, 1.19, .09, .20);
  for (const [x, y, w, h] of [[-0.84, .74, .06, 1.46], [0.08, .74, .06, 1.46]])
    box(paleWood, x, y, -4.60, w, h, .05);
  box(paleWood, wx, 2.17, -4.60, .98, .07, .05);
  box(paleWood, wx, .71, -4.60, .98, .07, .05);
  box('wood:#866648', wx, .74, -4.638, .86, 1.42, .024);
  box('concrete:#666b5d', wx, 1.82, -4.617, .82, .31, .018);
  for (const [y, h] of [[1.56, .35], [1.19, .34], [.875, .17]]) {
    box(paleWood, wx, y, -4.615, .82, h, .022);
    box('#e3d8bd', wx, y + .04, -4.602, .70, h - .08, .008);
    for (const [px, py, sw, sh, k] of [[-.31, .30, .06, .012, '#87684b'], [.30, -.31, .05, .010, '#986f4e'], [.03, .18, .035, .045, '#7f6045'], [-.24, -.25, .05, .018, '#9b7651']])
      box(k, wx + px, y + h * py, -4.597, sw, sh, .006);
  }
  for (const [y, h] of [[1.355, .05], [.935, .05]]) box('wood:#9b7a55', wx, y, -4.605, .82, h, .035);
  for (const s of [-1, 1]) box('wood:#9b7a55', wx + s * .40, .79, -4.605, .025, 1.35, .04);
  rod('metal:#3e3a33', [-.01, 1.35, -4.585], [-.01, 1.59, -4.585], .012, .012, 6);
  rod('metal:#3e3a33', [-.01, 1.47, -4.585], [.07, 1.47, -4.585], .010, .010, 5);
  // carved cream chest with three circular medallions, iron latch and chipped legs.
  box('wood:#b7a173', wx, .15, -4.32, 1.0, .43, .38);
  box('wood:#cbb88d', wx, .58, -4.32, 1.10, .055, .44);
  for (const x of [-.86, .10]) for (const z of [-4.48, -4.16]) box('wood:#6f5238', x, 0, z, .08, .16, .08);
  for (const x of [-.71, -.38, -.05]) {
    box('#c4b184', x, .19, -4.126, .29, .34, .008);
    const cy = .36, cz = -4.120, r = .072;
    for (let i = 0; i < 8; i++) {
      const a = i * PI / 4, c = i * PI / 4 + PI / 4;
      rod('wood:#6e563b', [x + r * cos(a), cy + r * sin(a), cz], [x + r * cos(c), cy + r * sin(c), cz], .007, .007, 4);
    }
    box('wood:#6e563b', x, cy - .012, cz, .022, .024, .008);
  }
  box('#3e3a32', wx, .28, -4.118, .035, .22, .016);
  box('#3e3a32', wx - .04, .38, -4.112, .10, .03, .02);
  // blue cup beside the flower pot.
  b.lathe('stone:#2e5561', -.02, -4.30, .637, [[0, 0], [.032, 0], [.048, .02], [.052, .09], [.045, .096], [0, .096]], 10);
  rod('stone:#2e5561', [.018, .67, -4.30], [.065, .67, -4.30], .010, .010, 5);
  // white fluted geranium planter on the chest with red blooms and green leaves.
  pot('plaster:#eceae0', -.52, -4.31, .637, [[0, 0], [.10, 0], [.13, .04], [.16, .19], [.178, .225], [.17, .25], [0, .25]]);
  for (let i = 0; i < 12; i++) {
    const a = i * PI / 6, x = -.52 + .143 * cos(a), z = -4.31 + .143 * sin(a);
    rod('#d5d2c5', [x, .68, z], [x + .007 * cos(a), .84, z + .007 * sin(a)], .006, .006, 5);
  }
  for (let i = 0; i < 20; i++) {
    const a = i * 2.399, r = .04 + .07 * ((i * 7) % 6) / 6, y = .89 + .035 * ((i * 5) % 4);
    leaf(['#426b2f', '#5c8139', '#355725', '#789346'][i % 4], -.52 + r * cos(a), y, -4.31 + r * sin(a), .105 + .03 * (i % 3), a + .6, -.1 + .35 * (i % 3));
  }
  for (let i = 0; i < 15; i++) {
    const a = i * 2.13, r = .03 + .075 * ((i * 3) % 5) / 5, y = .965 + .04 * ((i * 4) % 5);
    b.ball(['#cf2f33', '#e1544d', '#bd242c'][i % 3], -.52 + r * cos(a), y, -4.31 + r * sin(a) * .8, .030, .023, .030, 6);
  }
  // black chair with grey tubular legs and pale motif on the rounded back.
  const cx = .38;
  for (const s of [-1, 1]) {
    rod('metal:#5c5f60', [cx + s * .19, 0, -4.10], [cx + s * .17, .46, -4.13], .014, .014, 6);
    rod('metal:#5c5f60', [cx + s * .19, 0, -4.46], [cx + s * .17, .86, -4.50], .014, .014, 6);
    rod('metal:#5c5f60', [cx + s * .19, .445, -4.11], [cx + s * .18, .45, -4.47], .013, .013, 6);
  }
  rod('metal:#5c5f60', [cx - .19, .14, -4.29], [cx + .19, .14, -4.29], .011, .011, 6);
  box('#25252a', cx, .447, -4.285, .43, .048, .39);
  rod('metal:#5c5f60', [cx - .20, .83, -4.495], [cx + .20, .83, -4.495], .012, .012, 6);
  box('#27272b', cx, .58, -4.492, .37, .255, .035);
  box('#27272b', cx, .62, -4.485, .40, .16, .030);
  box('#979893', cx - .055, .66, -4.468, .055, .075, .006);
  box('#979893', cx + .070, .68, -4.468, .032, .095, .006);
  box('#979893', cx + .070, .65, -4.468, .070, .026, .006);
  // RIGHT low brick parapet with chipped stone cap and potted plants.
  box(brick, .84, 0, -2.375, .32, .60, 3.49);
  box('stone:#b9ae9a', .84, .60, -2.375, .38, .075, 3.49);
  box('plaster:#c9bfab', .66, .63, -2.75, .012, .045, .32);
  pot('metal:#767c7b', .85, -3.98, .675, [[0, 0], [.105, 0], [.118, .03], [.13, .26], [.148, .29], [.14, .31], [0, .31]]);
  for (let i = 0; i < 12; i++) {
    const a = i * 2.399, y = .99 + .04 * (i % 3);
    leaf(['#527238', '#3e5c29', '#78964a'][i % 3], .85 + .055 * cos(a), y, -3.98 + .055 * sin(a), .105, a, .2 + .2 * (i % 2));
  }
  pot('plaster:#deddd3', .86, -3.53, .675, [[0, 0], [.085, 0], [.10, .025], [.12, .15], [.148, .185], [.14, .205], [0, .205]]);
  for (let i = 0; i < 7; i++) {
    const a = i * 2.1, y = .89 + .025 * (i % 3);
    leaf(['#777b4b', '#9a8d5c', '#5f6f3c'][i % 3], .86 + .04 * cos(a), y, -3.53 + .04 * sin(a), .085, a, .3);
  }
  pot('plaster:#dcdbd0', .85, -2.42, .675, [[0, 0], [.075, 0], [.09, .025], [.108, .12], [.13, .145], [.122, .16], [0, .16]]);
  for (let i = 0; i < 9; i++) {
    const a = i * 2.3, y = .85 + .03 * (i % 3);
    leaf(['#486933', '#678840', '#385427'][i % 3], .85 + .045 * cos(a), y, -2.42 + .045 * sin(a), .095, a, .25);
  }
  // Garden glimpse beyond the right opening: gravel, bright wall, ivy, iron railing.
  fl('stone:#b3ab97', 1.825, -2.68, .75, 4.35, -.02);
  box('plaster:#d8cfb9', 2.15, 0, -2.65, .10, 2.50, 4.50);
  box(oldBrick, 2.13, 0, -2.65, .14, .72, 4.50);
  box(oldBrick, 1.85, 0, -4.94, .70, 2.20, .12);
  rod('wood:#594b35', [1.95, .2, -4.1], [2.06, 1.7, -3.6], .022, .016, 5);
  rod('wood:#594b35', [2.03, .4, -3.4], [2.08, 2.25, -3.0], .018, .012, 5);
  for (let i = 0; i < 64; i++) {
    const z = -4.42 + (i % 16) * .095, band = Math.floor(i / 16);
    const x = 1.62 + .44 * ((i * 7) % 11) / 11, y = .82 + band * .34 + .16 * ((i * 5) % 7) / 7;
    leaf(['#43652c', '#66833c', '#315022', '#819747', '#547633'][(i * 3) % 5], x, y, z, .13 + .04 * (i % 3), i * 1.7, -.7 + .35 * (i % 4));
  }
  for (const z of [-1.45, -2.25, -3.05, -3.85]) {
    rod(iron, [1.98, .0, z], [1.98, 1.38, z], .015, .015, 6);
  }
  rod(iron, [1.98, 1.36, -1.45], [1.98, 1.36, -3.85], .018, .018, 6);
  rod(iron, [1.98, .72, -1.45], [1.98, .72, -3.85], .012, .012, 6);
  // small sunlit ground shrub behind the railing.
  for (let i = 0; i < 12; i++) {
    const a = i * 2.4, r = .06 + .08 * (i % 3);
    leaf(['#5c7b39', '#7c9546', '#43612c'][i % 3], 1.76 + r * cos(a), .30 + .06 * (i % 3), -2.65 + r * sin(a), .16, a, .65);
  }
}
