// Penguin Restaurant (رستوران پنگوئن), Enghelab / Vesal St, Tehran.
// Verified via Balad listing 1MWTWqzesDEnnB (5 photos):
//   poi_photo-368523 (interior service counter, lattice screen, red pendants, Coke fridges)
//   poi_photo-368521 (dining hall, chandelier, oval-back cream chairs, gold-band wall panels)
//   poi_photo-368522 (street frontage: cream ribbed fascia, red lettering, gold framed windows)
//   poi_photo-368525 & poi_photo-368524 (food only, not modelled)
export const venue = {
  name: 'Penguin Restaurant',
  fa: 'رستوران پنگوئن',
  photos: ['https://balad.ir/p/1MWTWqzesDEnnB'],
  observed: 'Exact branch confirmed on Balad as رستوران پنگوئن, خ انقلاب، خ وصال، پس از پمپ بنزین، پ ۱۳ (35.701645, 51.400638, ~23 m from the roster pin, category رستوران; the separate 77 m فست فود پنگوئن at 5yeiTVUikahfDE is a different fast-food shop and was rejected). Street frontage: cream vertical-ribbed metal fascia with raised red Persian lettering رستوران پنگوئن, red-brown brick piers with black carriage lanterns, gold-brass framed shopfront glazing in three bays, low brick plinths with vertical soldier-course edging, green shrub planter under the middle-right window, blue/white neon رستوران پنگوئن sign inside that window, gold-framed double glass door at right with open leaves revealing a white slat-front host desk, curved brick balcony and brick second storey with dark windows above. Interior: cream walls with gold horizontal trim bands and dark chair rail, beige tile floor, white ceiling with warm perimeter cove strip, ornate dark wrought-iron crystal chandelier with candle bulbs, cream/gold carved oval-back chairs with burgundy seats, white-clothed tables, burgundy banquette, standing white AC tower, wall TV; service corner has white counter with gold geometric-pattern trim, white portal soffit with three red cylindrical pendants, red Coca-Cola glass-door merchandisers, and a two-panel golden wood fretwork screen beside a tall pale wood panel door.',
  estimated: 'Photo-based plan layout: roughly 8.4 m frontage by 11 m deep dining room; exact room depth, kitchen/back rooms, ceiling height (modelled 3.35 m), left-hand wall details beyond the framed wall art, exterior upper floors cropped/obscured by street trees, and exact counter/fridge configuration are inferred from the three architectural photos. The host desk and counter are combined as a plausible arrangement; street paving, trees and neighbouring red shopfront are left to the parent scene. Interior furniture counts and positions are compressed to keep geometry light.',
  width: 8.4, depth: 11.0, entry: 2.35,
  eye: [0.12, 5.5, 0.13], aim: [0.12, -0.6],
  solids: [
    [-4.1, -5.5, 0.1, 5.5], [4.1, -5.5, 0.1, 5.5], [0, -10.9, 4.2, 0.12],
    [-1.325, -0.12, 2.875, 0.15], [3.675, -0.12, 0.525, 0.15],
    [3.45, -4.35, 0.72, 1.85], [3.42, -1.72, 0.58, 0.42],
    [-3.78, -7.1, 0.3, 1.8],
    [-2.75, -1.7, 0.78, 0.78], [-0.95, -1.75, 0.82, 0.82],
    [-2.7, -4.15, 0.78, 0.78], [-0.9, -4.2, 0.82, 0.82],
    [-2.7, -6.4, 0.78, 0.62], [-2.65, -8.55, 0.78, 0.62],
    [0.85, -7.5, 0.82, 0.82],
    [-3.55, -1.1, 0.28, 0.28]
  ]
};

export function draw(b, sign) {
  const cream = 'plaster:#efe9dc', cream2 = 'plaster:#f6f1e5', gold = 'metal:#b4934e';
  const brass = 'metal:#b08a32', woodLight = 'wood:#c59b58', woodDark = 'wood:#6b4527';
  const brick = 'brick:#9b6a46', brickDark = 'brick:#7c5032', burgundy = 'fabric:#4d1826';
  const chairWood = 'wood:#e7d8b7', iron = 'metal:#26211e';

  // ---------- shell ----------
  b.floor('tile:#d8ccb5', 0, -5.5, 8.4, 11.0, 0.0);
  b.box(cream, 0, 3.35, -5.5, 8.4, 0.15, 11.0);          // ceiling slab
  b.box(cream, -4.1, 0, -5.5, 0.2, 3.5, 11.0);            // left wall
  b.box(cream, 4.1, 0, -5.5, 0.2, 3.5, 11.0);             // right wall
  b.box(cream, 0, 0, -10.9, 8.4, 3.5, 0.2);               // rear wall
  b.box('brick:#8a7a68', -4.03, 0, -5.6, 0.06, 0.09, 10.4); // skirting left
  b.box('brick:#8a7a68', 4.03, 0, -6.0, 0.06, 0.09, 9.6);

  // ceiling perimeter cove glow + soffit bands
  b.box('glow:#fff0cc', 0, 3.06, -0.14, 7.9, 0.055, 0.035);
  b.box('glow:#fff0cc', 0, 3.06, -10.74, 7.9, 0.055, 0.035);
  b.box('glow:#fff0cc', -3.94, 3.06, -5.4, 0.035, 0.055, 10.4);
  b.box('glow:#fff0cc', 3.94, 3.06, -5.4, 0.035, 0.055, 10.4);
  b.box(cream2, 0, 3.02, -0.28, 7.7, 0.24, 0.26);
  b.box(cream2, 0, 3.02, -10.6, 7.7, 0.24, 0.26);
  b.box(cream2, -3.84, 3.02, -5.4, 0.26, 0.24, 10.1);
  b.box(cream2, 3.84, 3.02, -5.4, 0.26, 0.24, 10.1);

  // ---------- street frontage (Z=0) ----------
  // brick piers
  b.box(brick, -3.96, 0, -0.12, 0.48, 2.62, 0.30);
  b.box(brick, -1.15, 0, -0.12, 0.46, 2.62, 0.30);
  b.box(brick, 3.74, 0, -0.12, 0.92, 2.62, 0.30);
  // brick plinths and soldier-course edging
  b.box(brickDark, -2.55, 0, -0.08, 2.34, 0.44, 0.26);
  b.box(brickDark, 0.22, 0, -0.08, 2.28, 0.58, 0.26);
  for (let i = 0; i < 18; i++) {
    const x = -3.62 + i * 0.135;
    b.box('brick:#855233', x, 0.44, 0.06, 0.10, 0.13, 0.10);
  }
  for (let i = 0; i < 16; i++) {
    const x = -0.82 + i * 0.135;
    b.box('brick:#855233', x, 0.58, 0.06, 0.10, 0.13, 0.10);
  }
  // bay A: two gold-framed panes with partial timber blinds
  b.box('glass:#9fb6ae', -2.55, 0.56, -0.06, 2.22, 1.98, 0.025);
  [[-3.68, 0.56, 0.08, 2.0], [-1.42, 0.56, 0.08, 2.0], [-2.55, 0.56, 0.07, 2.0]].forEach(f =>
    b.box(brass, f[0], f[1], -0.02, f[2], f[3], 0.10));
  b.box(brass, -2.55, 0.52, -0.02, 2.32, 0.08, 0.10);
  b.box(brass, -2.55, 2.50, -0.02, 2.32, 0.09, 0.10);
  for (let i = 0; i < 8; i++)
    b.box('wood:#a47c48', -3.5 + i * 0.125, 0.62, -0.13, 0.045, 1.84, 0.02);
  // bay B: large gold-framed window, neon sign, planter
  b.box('glass:#9fb6ae', 0.22, 0.74, -0.06, 2.16, 1.8, 0.025);
  [[-0.88, 0.72, 0.08, 1.85], [1.32, 0.72, 0.08, 1.85], [0.22, 0.72, 0.08, 1.85]].forEach(f =>
    b.box(brass, f[0], f[1], -0.02, f[2], f[3], 0.10));
  b.box(brass, 0.22, 0.70, -0.02, 2.28, 0.08, 0.10);
  b.box(brass, 0.22, 2.50, -0.02, 2.28, 0.09, 0.10);
  b.box('brick:#86563a', 0.22, 0.58, 0.10, 2.14, 0.20, 0.24);
  for (let i = 0; i < 8; i++) {
    const x = -0.72 + i * 0.27, r = 0.16 + (i % 3) * 0.025;
    b.ball(i % 2 ? '#55743f' : '#456034', x, 0.91 + (i % 2) * 0.04, 0.12, r, r * 0.9, r * 0.75, 8);
    b.ball('#6d8a50', x + 0.05, 1.03, 0.15, 0.09, 0.08, 0.07, 6);
  }
  // neon sign inside bay B
  const nx = 0.22, ny = 1.92;
  b.box('glow:#79a9ff', nx, ny + 0.24, 0.01, 1.28, 0.025, 0.02);
  b.box('glow:#79a9ff', nx, ny - 0.24, 0.01, 1.28, 0.025, 0.02);
  b.box('glow:#79a9ff', nx - 0.64, ny - 0.24, 0.01, 0.025, 0.50, 0.02);
  b.box('glow:#79a9ff', nx + 0.64, ny - 0.24, 0.01, 0.025, 0.50, 0.02);
  sign(nx, ny, 0.03, 1.12, 0.30, 'رستوران پنگوئن', '', 'transparent', '#d6ecff', 0);
  // door bay: gold frame, two open glass leaves swung inward, white host desk beyond
  b.box(brass, 1.40, 0.0, -0.03, 0.09, 2.58, 0.12);
  b.box(brass, 3.30, 0.0, -0.03, 0.09, 2.58, 0.12);
  b.box(brass, 2.35, 2.50, -0.03, 1.94, 0.09, 0.12);
  b.box(brass, 2.35, 0.0, 0.02, 1.50, 0.03, 0.14); // threshold strip
  [[1.56, -0.39], [3.12, -0.39]].forEach(d => {
    b.box('glass:#a8c0b8', d[0], 0.10, d[1], 0.03, 2.26, 0.64);
    b.box(brass, d[0], 0.04, d[1], 0.06, 0.08, 0.70);
    b.box(brass, d[0], 2.34, d[1], 0.06, 0.08, 0.70);
    b.box(brass, d[0], 0.06, -0.03, 0.06, 2.34, 0.07);
    b.box(brass, d[0], 0.06, -0.71, 0.06, 2.34, 0.07);
    b.box(brass, d[0], 0.90, d[1], 0.045, 0.40, 0.035); // pull handle
  });
  // ribbed cream fascia with red Persian lettering
  b.box('metal:#f1ebd8', 0, 2.62, 0.09, 8.4, 0.92, 0.20);
  for (let i = 0; i < 52; i++)
    b.box('metal:#e3dcc7', -4.1 + i * 0.16, 2.66, 0.195, 0.022, 0.84, 0.018);
  b.box('metal:#c9c0a8', 0, 2.60, 0.16, 8.4, 0.045, 0.34); // soffit lip
  for (let i = -3; i <= 3; i++)
    b.disc('glow:#fff1d0', i * 0.9, 0.15, 2.585, 0.055, 0.055, 0.015, 8);
  sign(0, 3.08, 0.215, 6.2, 0.56, 'رستوران پنگوئن', '', 'transparent', '#ae1a22', 0);
  // carriage lanterns on brick piers
  const lantern = (lx, ly) => {
    b.rod(iron, [lx, ly + 0.20, 0.06], [lx, ly + 0.20, 0.30], 0.022, 0.018, 6);
    b.rod(iron, [lx, ly + 0.20, 0.29], [lx, ly + 0.02, 0.29], 0.014, 0.014, 5);
    b.box('glow:#ffdca4', lx, ly - 0.12, 0.29, 0.13, 0.20, 0.13);
    b.box(iron, lx, ly - 0.16, 0.29, 0.17, 0.045, 0.17);
    b.box(iron, lx, ly + 0.08, 0.29, 0.17, 0.035, 0.17);
    b.lathe(iron, lx, 0.29, ly + 0.11, [[0.115, 0], [0.03, 0.09], [0.015, 0.13]], 8);
    b.ball(iron, lx, ly + 0.255, 0.29, 0.025, 0.025, 0.025, 6);
  };
  lantern(-3.96, 2.02); lantern(-1.15, 2.02); lantern(3.72, 2.02);

  // ---------- upper storey and curved brick balcony ----------
  b.box(brick, 0, 3.50, -0.08, 8.4, 3.80, 0.16);
  b.box(brickDark, 0, 7.30, -0.08, 8.46, 0.12, 0.24);
  const upperWin = (wx, wy, ww, wh) => {
    b.box('#26343a', wx, wy, 0.025, ww, wh, 0.03);
    const f = 'wood:#38342f';
    b.box(f, wx - ww / 2, wy - 0.04, 0.04, 0.09, wh + 0.08, 0.07);
    b.box(f, wx + ww / 2, wy - 0.04, 0.04, 0.09, wh + 0.08, 0.07);
    b.box(f, wx, wy + wh - 0.03, 0.04, ww + 0.14, 0.08, 0.07);
    b.box(f, wx, wy - 0.04, 0.04, ww + 0.14, 0.08, 0.07);
    b.box(f, wx, wy, 0.04, 0.055, wh, 0.06);
    b.box(f, wx, wy + wh * 0.48, 0.04, ww, 0.05, 0.06);
    for (let i = 0; i < 7; i++)
      b.rod(iron, [wx - ww / 2 + 0.08 + i * (ww - 0.16) / 6, wy - 0.55, 0.19],
        [wx - ww / 2 + 0.08 + i * (ww - 0.16) / 6, wy + 0.18, 0.19], 0.014, 0.014, 5);
    b.rod(iron, [wx - ww / 2, wy + 0.18, 0.19], [wx + ww / 2, wy + 0.18, 0.19], 0.018, 0.018, 5);
  };
  upperWin(-2.4, 4.98, 1.58, 1.18);
  upperWin(1.05, 4.98, 1.62, 1.18);
  upperWin(3.45, 4.98, 0.82, 1.18);
  // external AC unit on brick
  b.box('metal:#d7dadd', -3.55, 4.28, 0.16, 0.55, 0.35, 0.22);
  b.box('metal:#585c5f', -3.55, 4.33, 0.275, 0.43, 0.22, 0.02);
  // balcony slab + parapet with rounded left end
  b.box('stone:#b9b1a0', -1.15, 3.56, 0.28, 5.10, 0.18, 0.56);
  b.disc('stone:#b9b1a0', -3.65, 0.22, 3.56, 0.62, 0.55, 0.18, 18);
  b.box(brick, -1.12, 3.74, 0.43, 5.05, 1.02, 0.24);
  b.disc(brick, -3.65, 0.22, 3.74, 0.55, 0.55, 1.02, 18);
  b.box('stone:#c9c1b0', -1.12, 4.76, 0.43, 5.12, 0.08, 0.30);
  b.disc('stone:#c9c1b0', -3.65, 0.22, 4.76, 0.60, 0.60, 0.08, 18);

  // ---------- interior: service counter corner (right side) ----------
  // pale wood plank panel + two-panel golden fretwork screen on right wall
  b.box(woodLight, 3.96, 0.0, -0.72, 0.07, 2.62, 1.06);
  for (let i = 0; i < 5; i++)
    b.box('wood:#a97f43', 3.92, 0.08, -1.14 + i * 0.21, 0.015, 2.48, 0.02);
  const screenPanel = (za, zb, ya, yb) => {
    const zm = (za + zb) / 2, ym = (ya + yb) / 2, zw = Math.abs(zb - za), yh = yb - ya;
    b.box(woodLight, 3.92, ya - 0.05, zm, 0.08, 0.05, zw + 0.08);
    b.box(woodLight, 3.92, yb, zm, 0.08, 0.05, zw + 0.08);
    b.box(woodLight, 3.92, ya, za, 0.08, yh, 0.05);
    b.box(woodLight, 3.92, ya, zb, 0.08, yh, 0.05);
    for (let k = 1; k <= 2; k++) {
      const z = za + (zb - za) * k / 3;
      b.rod(woodLight, [3.89, ya, z], [3.89, yb, z], 0.018, 0.018, 4);
    }
    for (let k = 0; k < 3; k++) {
      const z = za + (zb - za) * (k + 0.5) / 3;
      b.rod(woodLight, [3.89, ya + 0.04, z], [3.89, ym, z - 0.16], 0.015, 0.015, 4);
      b.rod(woodLight, [3.89, ym, z - 0.16], [3.89, yb - 0.04, z], 0.015, 0.015, 4);
      b.rod(woodLight, [3.89, ya + 0.04, z], [3.89, ym, z + 0.16], 0.015, 0.015, 4);
      b.rod(woodLight, [3.89, ym, z + 0.16], [3.89, yb - 0.04, z], 0.015, 0.015, 4);
      b.ball(woodLight, 3.87, ym, z, 0.035, 0.035, 0.035, 6);
    }
  };
  screenPanel(-2.62, -1.42, 0.10, 1.28);
  screenPanel(-2.62, -1.42, 1.40, 2.54);
  // white service counter with gold geometric trim facing room (-X)
  b.box(cream2, 3.46, 0.0, -4.35, 1.0, 1.04, 3.0);
  b.box('stone:#f3eee2', 3.46, 1.04, -4.35, 1.10, 0.06, 3.12);
  b.box('wood:#b69856', 2.955, 0.24, -4.35, 0.025, 0.04, 2.30);
  b.box('wood:#b69856', 2.955, 0.90, -4.35, 0.025, 0.04, 2.30);
  b.box('wood:#b69856', 2.955, 0.24, -5.50, 0.025, 0.70, 0.04);
  b.box('wood:#b69856', 2.955, 0.24, -3.20, 0.025, 0.70, 0.04);
  for (let k = -1; k <= 1; k++) {
    const mz = -4.35 + k * 0.78;
    b.box('wood:#c0a262', 2.95, 0.53, mz, 0.025, 0.04, 0.34);
    b.box('wood:#c0a262', 2.95, 0.61, mz, 0.025, 0.04, 0.34);
    b.box('wood:#c0a262', 2.95, 0.42, mz - 0.17, 0.025, 0.28, 0.04);
    b.box('wood:#c0a262', 2.95, 0.42, mz + 0.17, 0.025, 0.28, 0.04);
    b.ball('wood:#c0a262', 2.93, 0.57, mz, 0.04, 0.07, 0.07, 6);
  }
  b.box(iron, 3.15, 1.11, -4.2, 0.26, 0.04, 0.36); // menu tray
  b.box('wood:#3b2d24', 3.12, 1.15, -4.55, 0.24, 0.035, 0.32);
  // white portal soffit around pendants and fridges
  b.box(cream2, 3.20, 2.62, -4.35, 1.56, 0.34, 2.92);
  b.box(cream2, 2.52, 0.0, -3.00, 0.16, 2.62, 0.16);
  b.box(cream2, 2.52, 0.0, -5.62, 0.16, 2.62, 0.16);
  // three red cylindrical pendants
  [-3.35, -4.35, -5.20].forEach((pz, i) => {
    const yb = 2.08 + (i === 1 ? 0.12 : 0);
    b.rod('plaster:#f4f0e4', [2.66, yb + 0.22, pz], [2.66, 3.35, pz], 0.013, 0.013, 5);
    b.disc(cream2, 2.66, pz, 3.31, 0.06, 0.06, 0.04, 8);
    b.lathe('glow:#cc2c33', 2.66, pz, yb, [[0.105, 0], [0.12, 0.20], [0.105, 0.24]], 12);
    b.disc(cream2, 2.66, pz, yb - 0.015, 0.115, 0.115, 0.015, 12);
  });
  // four red Coca-Cola glass-door fridges against right wall
  for (let i = 0; i < 4; i++) {
    const zc = -5.55 + i * 0.61;
    b.box('metal:#ae2026', 3.94, 0.05, zc, 0.06, 1.98, 0.60);
    b.box('metal:#ae2026', 3.64, 0.02, zc, 0.62, 0.14, 0.60);
    b.box('metal:#ae2026', 3.64, 1.76, zc, 0.62, 0.30, 0.60);
    b.box('metal:#ae2026', 3.64, 0.16, zc - 0.275, 0.62, 1.60, 0.05);
    b.box('metal:#ae2026', 3.64, 0.16, zc + 0.275, 0.62, 1.60, 0.05);
    b.box('metal:#c0282c', 3.34, 1.84, zc, 0.045, 0.16, 0.54);
    b.box('glow:#c9e8f6', 3.90, 0.34, zc, 0.025, 1.40, 0.48);
    b.box('metal:#d9dde0', 3.33, 0.18, zc, 0.04, 0.05, 0.54);
    b.box('metal:#d9dde0', 3.33, 1.70, zc, 0.04, 0.05, 0.54);
    for (let s = 0; s < 3; s++) {
      const sy = 0.46 + s * 0.40;
      b.box('metal:#dfe3e6', 3.62, sy, zc, 0.50, 0.025, 0.48);
      for (let k = -1; k <= 1; k++) {
        const cols = ['metal:#c62828', 'metal:#3f7a45', 'metal:#2f5f9e', 'metal:#d9b341'];
        b.box(cols[(i + s + k + 8) % 4], 3.39, sy + 0.03, zc + k * 0.14, 0.10, 0.20, 0.09);
      }
    }
    b.box('glass:#bfe0ee', 3.32, 0.23, zc, 0.015, 1.52, 0.51);
    b.box('metal:#d9dde0', 3.31, 0.78, zc - 0.20, 0.03, 0.42, 0.025);
  }
  sign(3.31, 1.95, -4.64, 1.05, 0.17, '', 'Coca-Cola', '#ae2026', '#ffffff', -Math.PI / 2);
  // host desk near entry
  b.box(cream2, 3.42, 0.0, -1.72, 1.02, 1.02, 0.68);
  b.box('stone:#f3eee2', 3.42, 1.02, -1.72, 1.10, 0.05, 0.76);
  for (let i = 0; i < 5; i++)
    b.box('wood:#d5c9ad', 3.42, 0.18 + i * 0.16, -1.37, 0.94, 0.018, 0.02);

  // ---------- interior: wall panelling, TV, art, banquette ----------
  // horizontal gold trim bands and chair rail (left, right, rear)
  [1.42, 2.58].forEach(y => {
    b.box('wood:#b99a56', -3.985, y, -5.45, 0.025, 0.055, 10.5);
    b.box('wood:#b99a56', 3.985, y, -8.45, 0.025, 0.055, 4.4);
    b.box('wood:#b99a56', 0, y, -10.79, 7.8, 0.055, 0.025);
  });
  b.box(woodDark, -3.98, 0.84, -5.45, 0.035, 0.07, 10.5);
  b.box(woodDark, 3.98, 0.84, -8.45, 0.035, 0.07, 4.4);
  b.box(woodDark, 0, 0.84, -10.79, 7.8, 0.07, 0.035);
  for (let i = 0; i < 8; i++) {
    b.box('wood:#c7ae79', -3.985, 0.9, -0.8 - i * 1.32, 0.02, 2.3, 0.025);
    b.box('wood:#c7ae79', 0, 0.9, -10.79, 0.025, 2.3, 0.02);
  }
  for (let i = 0; i < 3; i++)
    b.box('wood:#c7ae79', 3.985, 0.9, -6.3 - i * 1.32, 0.02, 2.3, 0.025);
  // vertical gold pilaster strips framing window wall
  [-0.94, 1.38].forEach(x => {
    b.box(cream2, x, 0, -0.18, 0.16, 2.60, 0.16);
    b.box(gold, x, 0.56, -0.08, 0.18, 0.06, 0.19);
    b.box(gold, x, 1.42, -0.08, 0.18, 0.06, 0.19);
    b.box(gold, x, 2.28, -0.08, 0.18, 0.06, 0.19);
  });
  // wall TV on right rear wall
  b.box(iron, 3.95, 1.92, -8.15, 0.06, 0.82, 1.40);
  b.box('#172126', 3.92, 1.97, -8.15, 0.02, 0.72, 1.30);
  // framed rug/art on left wall and rear wall
  b.box('wood:#8a5a2f', -3.97, 1.72, -7.35, 0.05, 0.72, 0.58);
  b.box(burgundy, -3.94, 1.78, -7.35, 0.02, 0.60, 0.46);
  b.box('glow:#c98f4d', -3.93, 2.04, -7.35, 0.012, 0.08, 0.34);
  b.box('wood:#8a5a2f', -3.97, 1.72, -8.55, 0.05, 0.72, 0.58);
  b.box('fabric:#6b2b35', -3.94, 1.78, -8.55, 0.02, 0.60, 0.46);
  b.box('glow:#d2a35c', -3.93, 2.04, -8.55, 0.012, 0.08, 0.32);
  b.box('wood:#8a5a2f', -0.45, 1.70, -10.77, 0.70, 0.80, 0.05);
  b.box('fabric:#73303a', -0.45, 1.77, -10.74, 0.58, 0.66, 0.02);
  b.box('glow:#d2a35c', -0.45, 2.06, -10.725, 0.36, 0.07, 0.012);
  // wall sconce
  b.box(gold, -3.95, 2.10, -9.50, 0.06, 0.16, 0.12);
  b.ball('glow:#ffe4b0', -3.86, 2.22, -9.50, 0.10, 0.13, 0.10, 8);
  // burgundy banquette along left rear wall
  b.box(burgundy, -3.72, 0.0, -7.05, 0.56, 0.44, 3.45);
  b.box('fabric:#661f31', -3.72, 0.44, -7.05, 0.54, 0.10, 3.40);
  b.box(burgundy, -3.92, 0.48, -7.05, 0.15, 0.78, 3.45);
  for (let i = 0; i < 4; i++)
    b.box('wood:#36101b', -3.84, 0.90, -8.36 + i * 0.86, 0.02, 0.30, 0.03);
  // standing white AC tower by front-left window
  b.box('plaster:#ecebe6', -3.55, 0.0, -1.10, 0.38, 1.72, 0.36);
  b.box('metal:#5f6467', -3.55, 1.42, -1.10, 0.28, 0.16, 0.37);
  b.box('metal:#5f6467', -3.55, 0.18, -1.10, 0.28, 0.16, 0.37);
  b.box('glow:#8ec5e6', -3.55, 0.98, -1.10, 0.18, 0.06, 0.37);

  // ---------- furniture ----------
  const chair = (x, z, bx, bz) => {
    const px = -bz, pz = bx;
    b.box(burgundy, x, 0.42, z, 0.42, 0.085, 0.42);
    b.box(chairWood, x, 0.365, z, 0.47, 0.055, 0.47);
    [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(s => {
      const lx = x + px * 0.18 * s[0] + bx * 0.18 * s[1];
      const lz = z + pz * 0.18 * s[0] + bz * 0.18 * s[1];
      b.rod(chairWood, [lx, 0.015, lz], [lx, 0.37, lz], 0.022, 0.032, 6);
    });
    const cx = x + bx * 0.235, cz = z + bz * 0.235, cy = 0.88, rx = 0.20, ry = 0.25;
    let prev = [cx + px * rx, cy, cz + pz * rx];
    for (let i = 1; i <= 8; i++) {
      const a = i / 8 * Math.PI * 2;
      const pt = [cx + px * rx * Math.cos(a), cy + ry * Math.sin(a), cz + pz * rx * Math.cos(a)];
      b.rod(chairWood, prev, pt, 0.022, 0.022, 5);
      prev = pt;
    }
    b.rod(chairWood, [cx, 0.67, cz], [cx, 1.08, cz], 0.018, 0.018, 5);
    b.ball(chairWood, cx, 0.80, cz, 0.07, 0.09, 0.07, 6);
    b.ball(chairWood, cx, 0.98, cz, 0.055, 0.07, 0.055, 6);
    b.rod(chairWood, [cx - px * 0.09, 0.82, cz - pz * 0.09], [cx - px * 0.13, 1.02, cz - pz * 0.13], 0.013, 0.013, 4);
    b.rod(chairWood, [cx + px * 0.09, 0.82, cz + pz * 0.09], [cx + px * 0.13, 1.02, cz + pz * 0.13], 0.013, 0.013, 4);
  };
  const table = (x, z, w = 0.95, d = 0.95, tray = false) => {
    b.box('fabric:#f7f4e9', x, 0.69, z, w + 0.10, 0.05, d + 0.10);
    b.box('fabric:#ece8db', x, 0.54, z, w + 0.15, 0.16, d + 0.15);
    [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(s => {
      b.rod('metal:#b2914c', [x + s[0] * (w / 2 - 0.08), 0.0, z + s[1] * (d / 2 - 0.08)],
        [x + s[0] * (w / 2 - 0.08), 0.54, z + s[1] * (d / 2 - 0.08)], 0.028, 0.035, 6);
    });
    if (tray) {
      b.box('metal:#9da1a0', x - 0.10, 0.74, z + 0.04, 0.30, 0.035, 0.20);
      b.box('wood:#b78c3e', x - 0.17, 0.775, z + 0.04, 0.06, 0.09, 0.06);
      b.box('metal:#c33a32', x - 0.04, 0.775, z + 0.04, 0.04, 0.08, 0.04);
      b.box('metal:#d4d6d4', x + 0.09, 0.775, z + 0.04, 0.04, 0.09, 0.04);
    }
  };
  // window-side tables
  table(-2.75, -1.70, 0.95, 0.95, true);
  chair(-2.75, -0.94, 0, 1); chair(-2.75, -2.46, 0, -1);
  chair(-2.02, -1.70, 1, 0); chair(-3.48, -1.70, -1, 0);
  table(-0.95, -1.75, 0.95, 0.95);
  chair(-0.95, -0.99, 0, 1); chair(-0.95, -2.51, 0, -1);
  chair(-0.22, -1.75, 1, 0); chair(-1.68, -1.75, -1, 0);
  // middle hall tables
  table(-2.70, -4.15, 0.95, 0.95, true);
  chair(-2.70, -4.90, 0, -1); chair(-2.70, -3.40, 0, 1);
  chair(-1.96, -4.15, 1, 0);
  table(-0.90, -4.20, 1.0, 0.95);
  chair(-0.90, -3.44, 0, 1); chair(-0.90, -4.96, 0, -1);
  chair(-0.16, -4.20, 1, 0); chair(-1.64, -4.20, -1, 0);
  // banquette-side tables (chairs on room side only)
  table(-2.72, -6.40, 0.95, 0.80);
  chair(-2.05, -6.40, 1, 0);
  table(-2.68, -8.55, 0.95, 0.80, true);
  chair(-2.02, -8.55, 1, 0);
  // rear right table
  table(0.85, -7.55, 0.95, 0.95);
  chair(0.85, -6.79, 0, 1); chair(0.85, -8.31, 0, -1);
  chair(1.60, -7.55, 1, 0); chair(0.10, -7.55, -1, 0);

  // ---------- chandelier ----------
  const cz = -5.0;
  b.disc(iron, 0, cz, 3.31, 0.17, 0.17, 0.05, 12);
  b.rod(iron, [0, 3.31, cz], [0, 2.78, cz], 0.022, 0.022, 6);
  b.lathe(iron, 0, cz, 2.34, [[0.03, 0], [0.16, 0.12], [0.24, 0.28], [0.10, 0.46], [0.035, 0.62]], 12);
  b.ball(iron, 0, 2.27, cz, 0.06, 0.09, 0.06, 8);
  const arm = (ang, r, yCup, yElbow) => {
    const ax = Math.cos(ang) * r, az = cz + Math.sin(ang) * r;
    b.rod(iron, [Math.cos(ang) * 0.07, yCup + 0.13, cz + Math.sin(ang) * 0.07],
      [Math.cos(ang) * r * 0.6, yElbow, cz + Math.sin(ang) * r * 0.6], 0.022, 0.018, 5);
    b.rod(iron, [Math.cos(ang) * r * 0.6, yElbow, cz + Math.sin(ang) * r * 0.6],
      [ax, yCup, az], 0.018, 0.015, 5);
    b.disc(gold, ax, az, yCup - 0.04, 0.055, 0.055, 0.05, 8);
    b.rod('plaster:#f8f2df', [ax, yCup + 0.01, az], [ax, yCup + 0.15, az], 0.026, 0.022, 6);
    b.ball('glow:#ffe9b4', ax, yCup + 0.21, az, 0.042, 0.072, 0.042, 7);
    b.ball('glass:#d5e4e8', ax * 0.92, yCup - 0.16, cz + (az - cz) * 0.92, 0.035, 0.055, 0.035, 5);
  };
  for (let i = 0; i < 10; i++) arm(i / 10 * Math.PI * 2, 0.55, 2.46, 2.66);
  for (let i = 0; i < 6; i++) arm(i / 6 * Math.PI * 2 + 0.3, 0.32, 2.82, 2.95);
}
