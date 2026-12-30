// Gando Shoes (کفش گاندو), Enghelab St., Tehran. Viewed Balad 6QiwxfSdLuOQ3X:
// poi_photo-2294460 (street frontage + sign), 2294461 (left/right window displays),
// 2295506 (right display detail), 2304377 (shoe-care shelves). The other uploaded
// images on the listing (3994354-3994357, PAVO/Saucony) are a different shopfront.
export const venue = {
  name: 'Gando Shoes', fa: 'کفش گاندو',
  photos: ['https://balad.ir/p/6QiwxfSdLuOQ3X/gallery'],
  observed: 'Balad exact-name listing کفش گاندو | gando shoes (6QiwxfSdLuOQ3X, phone 02166712677, 35.70136/51.422569) matches the official contact page: Enghelab St. between Ferdowsi Sq. and Lalehzar, opposite Mellat Bank, No. 650; the roster pin is ~10 m away. Frontage: cream-painted metal frame and fascia with a glossy amber-orange acrylic sign carrying the green GANDO / Jai Kal mark, کفش گاندو, جکال (سابق) and فروشگاه مرکزی; weathered white transom strip with torn stickers; grey-beige overhanging soffit with four warm recessed downlights and a round blank cover; grey granite slab sidewalk and speckled pink terrazzo threshold. Two deep white-framed glass display bays flank a recessed 2 m entry corridor, each on a putty-grey base with white trim, white shelves, profiled leather shoes on shelves and white plinths, track spotlights and paper price tags. Corridor: cream tile floor with dark/terracotta border and three terracotta diamonds; white ceiling with recessed downlights; aluminium-framed glass partition/door with long vertical pull handle and floor sticker. Interior: glossy cream tile floor, white walls/ceiling, side wall shelving, and a rear honeycomb cubby wall stacked with dark shoe boxes with orange labels, artificial ivy, white warning sign and yellow smiley.',
  estimated: 'The shop is squeezed to a 4.2 x 7.2 m footprint; the exact rear depth, upper storeys, unseen side/rear areas and the two open door leaves are inferred. Box counts, shoe rows and shelf spacing are compressed from the narrow photographic view; the left/right display bays are treated symmetrically though the right bay is visibly a little wider. Sign logo lettering is re-created with original geometric strokes and the bundled Persian/Latin sign font; fine print on tags and warning notices is represented by short lines. Shoe profiles are simplified low-poly originals in the observed black, brown, tan and olive palette.',
  width: 4.2, depth: 7.2, entry: 0.0,
  eye: [0, 4.5, 0.12], aim: [0, -1.2],
  solids: [
    [-1.54, -0.95, 0.52, 0.95], [1.54, -0.95, 0.52, 0.95],
    [-2.04, -3.6, 0.06, 3.6], [2.04, -3.6, 0.06, 3.6],
    [0, -7.11, 2.1, 0.09],
    [-1.78, -4.30, 0.20, 2.30], [1.78, -4.30, 0.20, 2.30],
    [0, -6.82, 1.82, 0.32], [0.56, -2.17, 0.14, 0.32],
  ],
};

export function draw(b, sign) {
  const { sin, cos, PI } = Math;
  const box = (k, x, y, z, w, h, d) => b.box(k, x, y, z, w, h, d);
  const fl = (k, x, z, w, d, y = 0) => b.floor(k, x, z, w, d, y);
  const q = (k, A, B, C, D) => b.quad(k, A, B, C, D);
  const rod = (k, A, B, r, e = r, n = 7) => b.rod(k, A, B, r, e, n);
  const ball = (k, x, y, z, rx, ry = rx, rz = rx, n = 10) => b.ball(k, x, y, z, rx, ry, rz, n);
  const disc = (k, x, z, y, a, c, h, n = 16) => b.disc(k, x, z, y, a, c, h, n);

  const white = 'plaster:#f1eee5', cream = 'plaster:#e3ded3', putty = 'plaster:#c8bfb1';
  const frame = 'plaster:#dcd8cf', wood = 'wood:#87693f', woodD = 'wood:#6d5331';
  const glass = 'glass:#d3e8ea', metal = 'metal:#c9c5bc', brass = 'metal:#b99a5e';
  const paper = '#f4f0e2', orange = '#d28930', green = '#1f8a4d';

  // ---------- shell, sidewalk and floors ----------
  box('concrete:#6c675f', 0, -0.10, -3.6, 4.2, 0.10, 7.2);
  for (const side of [-1, 1]) box('plaster:#dad5ca', side * 2.04, 0, -3.6, 0.12, 3.30, 7.2);
  box('plaster:#d6d1c6', 0, 0, -7.12, 4.2, 3.30, 0.16);
  box('plaster:#e9e4d9', 0, 2.62, -3.6, 4.2, 0.14, 7.2);
  fl('tile:#dcd6c9', 0, -4.47, 4.02, 5.20, 0.002);
  // grey granite sidewalk with paving joints
  box('concrete:#66645e', 0, -0.10, 1.35, 5.8, 0.06, 2.7);
  fl('tile:#73726c', 0, 1.35, 5.8, 2.7, -0.038);
  for (const x of [-1.45, 0, 1.45]) box('#55544f', x, -0.039, 1.35, 0.014, 0.002, 2.68);
  for (const z of [0.55, 1.55]) box('#55544f', 0, -0.039, z, 5.78, 0.002, 0.014);
  // speckled terrazzo threshold
  box('concrete:#a98574', 0, -0.04, -0.14, 2.08, 0.044, 0.28);
  for (let i = 0; i < 22; i++) {
    const k = ['#d9c0aa', '#6e5144', '#c39b83', '#4c3b35'][i % 4];
    const x = -0.98 + ((i * 37 + 11) % 190) / 100;
    const z = -0.025 - ((i * 53 + 7) % 22) / 100;
    box(k, x, 0.004, z, 0.026, 0.001, 0.018);
  }

  // ---------- recessed entry floor: cream tile, dark + terracotta frames, diamonds ----------
  fl('tile:#e4dfd1', 0, -0.36, 2.06, 0.16, 0.004);
  fl('#ebe5d6', 0, -1.12, 2.06, 1.40, 0.004);
  const rectFrame = (k, cx, cz, hw, hd, th, y) => {
    fl(k, cx - hw + th / 2, cz, th, 2 * hd, y);
    fl(k, cx + hw - th / 2, cz, th, 2 * hd, y);
    fl(k, cx, cz - hd + th / 2, 2 * hw, th, y);
    fl(k, cx, cz + hd - th / 2, 2 * hw, th, y);
  };
  rectFrame('#3e2c24', 0, -1.11, 0.91, 0.65, 0.062, 0.006);
  rectFrame('#9e5e46', 0, -1.11, 0.79, 0.53, 0.086, 0.007);
  const diamond = (k, x, z, rx, rz, y) =>
    q(k, [x, y, z + rz], [x + rx, y, z], [x, y, z - rz], [x - rx, y, z]);
  for (const [z, r] of [[-0.83, 0.255], [-1.10, 0.195], [-1.37, 0.145]]) {
    diamond('#4a3127', 0, z, r * 1.12, r * 1.08, 0.008);
    diamond('#9d5c45', 0, z, r, r * 0.95, 0.009);
    diamond('#c48a6f', 0, z, r * 0.48, r * 0.44, 0.010);
  }

  // ---------- facade: piers, white fascia, weathered transom, orange sign ----------
  for (const side of [-1, 1]) box('plaster:#cfccc4', side * 2.035, 0, -0.09, 0.13, 3.44, 0.18);
  box('plaster:#dedbd2', 0, 2.58, -0.07, 4.2, 0.68, 0.14);
  box('plaster:#bdb9b0', 0, 3.26, -0.05, 4.14, 0.16, 0.10);
  // torn sticker remnants on the old transom strip
  for (let i = 0; i < 15; i++) {
    const k = ['#e2d8c4', '#42627b', '#d7d3c8', '#7e6a54', '#cfc25e', '#8d9291'][i % 6];
    const x = -1.86 + i * 0.255 + (i % 3) * 0.03;
    const w = 0.055 + (i * 7 % 5) * 0.024, h = 0.028 + (i % 4) * 0.011;
    box(k, x, 3.285 + (i % 3) * 0.026, 0.002, w, h, 0.004);
  }
  for (let i = 0; i < 5; i++)
    box(['#d8c7ae', '#8b6a56', '#e5dfd2', '#a34535', '#c9b18c'][i], -2.03, 0.72 + i * 0.31, 0.002, 0.07, 0.06, 0.004);
  // glossy orange acrylic sign panel and film creases
  box('#e1a22c', 0, 2.75, 0.012, 2.10, 0.44, 0.035);
  box('#c68c1f', 0, 2.735, 0.014, 2.10, 0.018, 0.039);
  for (const [x, w, tilt] of [[-0.82, 0.05, 0.25], [-0.34, 0.035, -0.2], [0.12, 0.045, 0.3], [0.66, 0.035, -0.25], [0.9, 0.025, 0.15]]) {
    const y0 = 2.77, y1 = 3.18, dx = (y1 - y0) * tilt * 0.22;
    q('#efba5a', [x, y0, 0.031], [x + w, y0, 0.031], [x + w + dx, y1, 0.031], [x + dx, y1, 0.031]);
  }
  sign(0.20, 2.99, 0.034, 1.12, 0.235, 'کفش گاندو', '', 'transparent', green);
  sign(0.18, 2.805, 0.034, 0.44, 0.075, 'جکال (سابق)', '', 'transparent', green);
  sign(0.58, 3.15, 0.034, 0.54, 0.072, 'فروشگاه مرکزی', '', 'transparent', green);
  sign(-0.68, 3.095, 0.034, 0.56, 0.11, 'گاندو', '', 'transparent', green);
  sign(-0.68, 2.965, 0.034, 0.62, 0.125, '', 'GANDO', 'transparent', green);
  sign(-0.68, 2.85, 0.034, 0.40, 0.07, '', 'Jai Kal', 'transparent', green);

  // overhanging soffit with four warm downlights and blank cover
  box('concrete:#787266', 0, 3.42, 0.54, 4.20, 0.12, 1.08);
  box('metal:#4b4944', 0, 3.39, 1.08, 4.20, 0.18, 0.05);
  box('plaster:#cbc9c4', 0, 3.54, -0.05, 4.20, 2.0, 0.14);
  for (const x of [-1.45, -0.50, 0.45, 1.40]) {
    disc('metal:#d6d0c3', x, 0.54, 3.408, 0.185, 0.185, 0.014, 20);
    disc('glow:#ffe3ac', x, 0.54, 3.405, 0.13, 0.13, 0.012, 18);
  }
  disc('metal:#8d877b', 1.94, 0.54, 3.412, 0.14, 0.14, 0.010, 18);

  // ---------- original low-poly profiled leather shoe ----------
  const shoe = (col, x, y, z, yaw, sc = 0.9, boot = false) => {
    const c = cos(yaw), sn = sin(yaw);
    const P = (a, v, h) => [x + (a * c + v * sn) * sc, y + h * sc, z + (-a * sn + v * c) * sc];
    const sole = '#1c1917', welt = '#3c3027';
    const fp = [[-.048, -.14], [.048, -.14], [.052, .035], [.036, .14], [-.036, .14], [-.052, .035]];
    for (let i = 0; i < fp.length; i++) {
      const a = fp[i], d = fp[(i + 1) % fp.length];
      q(sole, P(a[0], a[1], 0.004), P(d[0], d[1], 0.004), P(d[0], d[1], 0.026), P(a[0], a[1], 0.026));
      q(welt, P(a[0], a[1], 0.026), P(d[0], d[1], 0.026), P(d[0], d[1], 0.033), P(a[0], a[1], 0.033));
    }
    const sec = [[-.13, .040, .092], [-.045, .048, .095], [.025, .049, .073], [.085, .043, .054], [.132, .030, .037]];
    const f = sec[0];
    q(col, P(-f[1], f[0], 0.03), P(f[1], f[0], 0.03), P(f[1], f[0], f[2]), P(-f[1], f[0], f[2]));
    for (let j = 0; j < sec.length - 1; j++) {
      const a = sec[j], d = sec[j + 1];
      for (const sg of [-1, 1])
        q(col, P(sg * a[1], a[0], 0.03), P(sg * d[1], d[0], 0.03), P(sg * d[1], d[0], d[2]), P(sg * a[1], a[0], a[2]));
      q(col, P(-a[1] * 0.92, a[0], a[2]), P(a[1] * 0.92, a[0], a[2]), P(d[1] * 0.92, d[0], d[2]), P(-d[1] * 0.92, d[0], d[2]));
    }
    const l = sec[sec.length - 1];
    q(col, P(-l[1], l[0], 0.03), P(l[1], l[0], 0.03), P(l[1], l[0], l[2]), P(-l[1], l[0], l[2]));
    if (boot) {
      const b0 = -.125, b1 = -.045, w0 = .041, w1 = .044, top = .175;
      for (const sg of [-1, 1])
        q(col, P(sg * w0, b0, .07), P(sg * w1, b1, .07), P(sg * w1, b1, top), P(sg * w0, b0, top));
      q(col, P(-w0, b0, .07), P(w0, b0, .07), P(w0, b0, top), P(-w0, b0, top));
      q(col, P(-w1, b1, .07), P(w1, b1, .07), P(w1, b1, top), P(-w1, b1, top));
      q('#241a15', P(-w0, b0, top), P(w0, b0, top), P(w1, b1, top), P(-w1, b1, top));
    }
  };
  const tagAt = (x, y, z) => {
    box(paper, x, y, z, 0.052, 0.08, 0.008);
    box('#4b463e', x, y + 0.054, z + 0.005, 0.034, 0.008, 0.003);
    box('#8d887b', x, y + 0.034, z + 0.005, 0.036, 0.006, 0.003);
  };
  const palette = ['#1d1c1c', '#2c2520', '#3e2a1c', '#56331f', '#8a5b32', '#1f2938', '#4b211b', '#34332c'];

  // ---------- twin glass display bays flanking the entry ----------
  for (const side of [-1, 1]) {
    const s = side, xc = s * 1.525;
    box(putty, xc, 0, -0.925, 0.97, 0.53, 1.85);
    box(white, xc, 0.53, -0.925, 0.99, 0.045, 1.87);
    box(frame, s * 1.06, 0.57, -0.015, 0.06, 2.02, 0.07);
    box(frame, s * 1.99, 0.57, -0.015, 0.06, 2.02, 0.07);
    box(frame, xc, 2.535, -0.015, 0.98, 0.065, 0.07);
    box(frame, s * 1.055, 2.535, -0.925, 0.06, 0.065, 1.85);
    box(white, xc, 2.53, -0.94, 0.93, 0.035, 1.79);
    box(white, s * 1.995, 0.57, -0.95, 0.04, 1.98, 1.78);
    box(white, xc, 0.57, -1.83, 0.93, 1.98, 0.05);
    box(glass, xc, 0.59, -0.005, 0.93, 1.92, 0.012);
    box(glass, s * 1.065, 0.59, -0.93, 0.012, 1.92, 1.76);
    // white shelves cantilevered from the outer wall
    for (const y of [1.04, 1.54, 2.04]) box(white, s * 1.65, y - 0.045, -0.93, 0.64, 0.045, 1.64);
    // four rows of shoes facing the corridor, plus hero shoes front-on
    let idx = 0;
    for (const y of [0.578, 1.045, 1.545, 2.045]) {
      for (let j = 0; j < 6; j++) {
        const z = -0.24 - j * 0.255;
        const col = palette[(idx * 3 + (j % 3) * 2 + (s > 0 ? 5 : 0)) % palette.length];
        const yaw = (s > 0 ? -PI / 2 : PI / 2) + ((j % 3) - 1) * 0.10;
        shoe(col, s * 1.63, y, z, yaw, 0.9, (j === 1 && y < 1.2 && s < 0) || (j === 3 && y > 1.5 && s > 0));
        idx++;
      }
    }
    // white plinths and hero shoes facing the street
    box(white, s * 1.24, 0.575, -0.35, 0.18, 0.055, 0.31);
    shoe(palette[s < 0 ? 0 : 3], s * 1.24, 0.63, -0.35, s * 0.18, 0.98, s < 0);
    box(white, s * 1.26, 0.575, -1.45, 0.18, 0.07, 0.30);
    shoe(palette[s < 0 ? 2 : 5], s * 1.26, 0.645, -1.45, -s * 0.12, 0.94);
    // paper price tags along the shelf edges
    for (const [x, y, z] of [[1.38, 1.05, -0.16], [1.58, 1.55, -0.16], [1.36, 2.05, -0.16], [1.55, 0.58, -1.62]])
      tagAt(s * x, y + (y < 1 ? 0.02 : 0.02), z);
    // ceiling track and white cylindrical spotlights
    rod(metal, [s * 1.15, 2.45, -0.22], [s * 1.15, 2.45, -1.66], 0.018, 0.018, 6);
    for (let i = 0; i < 4; i++) {
      const z = -0.34 - i * 0.39;
      const A = [s * 1.14, 2.44, z], B = [s * 1.34, 2.33, z + 0.05];
      rod('metal:#e5e0d6', A, B, 0.031, 0.043, 10);
      ball('glow:#fff2d0', B[0], B[1] - 0.028, B[2], 0.028, 0.018, 0.028, 8);
    }
  }

  // ---------- corridor ceiling downlights ----------
  const downlight = (x, z, r = 0.062) => {
    disc('metal:#d8d3c7', x, z, 2.604, r + 0.022, r + 0.022, 0.008, 16);
    disc('glow:#fff0c9', x, z, 2.602, r, r, 0.006, 14);
  };
  for (const [x, z] of [[-0.48, -0.52], [0.48, -0.52], [0, -0.95], [-0.44, -1.32], [0.44, -1.32], [0, -1.65]])
    downlight(x, z);
  for (const z of [-2.45, -3.55, -4.70, -5.85]) {
    downlight(-1.05, z, 0.07); downlight(0, z, 0.07); downlight(1.05, z, 0.07);
  }

  // ---------- glass partition at the back of the entry, open glass door ----------
  const zD = -1.85;
  for (const x of [-1.05, -0.68, 0.68, 1.05]) box(metal, x, 0, zD, 0.055, 2.62, 0.075);
  box(metal, 0, 2.36, zD, 2.16, 0.07, 0.075);
  box('plaster:#e5e0d6', 0, 2.43, zD, 2.10, 0.19, 0.09);
  for (const x of [-0.865, 0.865]) box(glass, x, 0.02, zD, 0.31, 2.30, 0.015);
  box(metal, 0, 0.0, zD, 2.10, 0.035, 0.07);
  // open door leaf swung inward from the right-hand jamb
  const hx = 0.66, hz = -1.87, ang = 72 * PI / 180, wLeaf = 0.64;
  const fx = hx - wLeaf * cos(ang), fz = hz - wLeaf * sin(ang);
  q(glass, [hx, 0.03, hz], [fx, 0.03, fz], [fx, 2.33, fz], [hx, 2.33, hz]);
  rod(metal, [hx, 0.02, hz], [fx, 0.02, fz], 0.012, 0.012, 6);
  rod(metal, [hx, 2.34, hz], [fx, 2.34, fz], 0.012, 0.012, 6);
  rod(metal, [fx - 0.03, 0.98, fz + 0.02], [fx - 0.03, 1.78, fz + 0.02], 0.014, 0.014, 7);
  rod(metal, [fx - 0.03, 1.08, fz + 0.02], [fx, 1.08, fz], 0.007, 0.007, 5);
  rod(metal, [fx - 0.03, 1.68, fz + 0.02], [fx, 1.68, fz], 0.007, 0.007, 5);
  // small floor sticker beside the doorway
  box(paper, 0.36, 0.06, zD + 0.045, 0.075, 0.075, 0.008);
  box('#233c6b', 0.36, 0.075, zD + 0.051, 0.038, 0.045, 0.004);

  // ---------- rear shoe-box wall with honeycomb cubbies, ivy and notices ----------
  box('plaster:#d7cfbb', 0, 0.04, -7.01, 3.60, 2.56, 0.04);
  for (const x of [-1.80, -0.62, 0, 0.62, 1.80]) box(wood, x, 0.04, -6.84, 0.042, 2.56, 0.36);
  for (let r = 0; r < 9; r++) box(wood, 0, 0.22 + r * 0.267, -6.84, 3.58, 0.026, 0.36);
  // upper cubby lattice
  for (let k = 0; k < 5; k++) box(woodD, 0, 2.11 + k * 0.095, -6.645, 3.58, 0.020, 0.065);
  for (let i = 0; i < 32; i++) box(woodD, -1.78 + i * 0.115, 2.10, -6.66, 0.018, 0.48, 0.05);
  // rows of dark shoe boxes with orange labels and white price tags
  const bcols = [-1.47, -1.02, -0.57, 0.57, 1.02, 1.47];
  const bkeys = ['#26342c', '#272421', '#3a2d22', '#2b352c'];
  for (let r = 0; r < 8; r++) {
    const y = 0.242 + r * 0.267;
    for (let c = 0; c < 6; c++) {
      const x = bcols[c];
      box(bkeys[(r * 3 + c * 5) % bkeys.length], x, y, -6.78, 0.40, 0.17, 0.29);
      box((r + c) % 4 ? orange : '#d6c7a8', x - 0.04, y + 0.055, -6.627, 0.21, 0.055, 0.014);
      if ((r + c) % 2 === 0) box(paper, x + 0.115, y + 0.025, -6.625, 0.075, 0.05, 0.012);
    }
  }
  // trailing artificial ivy around the central divider
  for (let i = 0; i < 34; i++) {
    const x = -1.08 + ((i * 37 + 5) % 216) / 100;
    const y = 2.47 - ((i * 31 + 9) % 57) / 100;
    const z = -6.57 + ((i * 7) % 8) * 0.012;
    const k = ['#8ea36f', '#afc08b', '#d5dabf', '#718658'][i % 4];
    const w = 0.035 + (i % 3) * 0.012, h = 0.050 + ((i * 3) % 4) * 0.011;
    q(k, [x, y, z], [x + w, y + h * 0.45, z + 0.01], [x + w * 0.2, y + h, z], [x - w * 0.6, y + h * 0.4, z - 0.01]);
  }
  rod('wood:#7c8a5a', [-0.35, 2.55, -6.62], [-0.15, 1.98, -6.60], 0.007, 0.004, 5);
  rod('wood:#7c8a5a', [0.15, 2.55, -6.62], [0.30, 2.02, -6.60], 0.007, 0.004, 5);
  // white warning notice and yellow smiley on the shelf dividers
  box(paper, -0.18, 1.56, -6.60, 0.14, 0.18, 0.012);
  rod('#3a3832', [-0.22, 1.70, -6.592], [-0.18, 1.585, -6.592], 0.004, 0.004, 4);
  rod('#3a3832', [-0.18, 1.585, -6.592], [-0.14, 1.70, -6.592], 0.004, 0.004, 4);
  rod('#3a3832', [-0.14, 1.70, -6.592], [-0.22, 1.70, -6.592], 0.004, 0.004, 4);
  box('#3a3832', -0.18, 1.625, -6.59, 0.010, 0.045, 0.004);
  box('#e7c544', 0.24, 1.43, -6.60, 0.115, 0.125, 0.012);
  box('#3a3832', 0.205, 1.505, -6.592, 0.016, 0.018, 0.004);
  box('#3a3832', 0.275, 1.505, -6.592, 0.016, 0.018, 0.004);
  box('#3a3832', 0.215, 1.455, -6.592, 0.06, 0.008, 0.004);
  box('#3a3832', 0.20, 1.475, -6.592, 0.008, 0.020, 0.004);
  box('#3a3832', 0.28, 1.475, -6.592, 0.008, 0.020, 0.004);

  // ---------- side wall shelving with boxes and shoes ----------
  for (const side of [-1, 1]) {
    const s = side;
    box(wood, s * 1.945, 0.05, -4.30, 0.05, 2.56, 4.50);
    for (const y of [0.42, 0.87, 1.32, 1.77, 2.22]) box('wood:#9a7a4d', s * 1.77, y, -4.30, 0.34, 0.035, 4.48);
    for (const z of [-2.05, -3.55, -5.05, -6.55]) box(woodD, s * 1.72, 0, z, 0.05, 2.56, 0.05);
    for (const y of [1.355, 1.805, 2.255]) {
      for (let j = 0; j < 6; j++) {
        const z = -2.33 - j * 0.74;
        box(bkeys[(j + (s > 0 ? 1 : 0)) % 4], s * 1.77, y, z, 0.28, 0.17, 0.42);
        box(orange, s * 1.625, y + 0.06, z - 0.02, 0.014, 0.05, 0.20);
      }
    }
    for (const y of [0.455, 0.905]) {
      for (let j = 0; j < 6; j++) {
        const z = -2.34 - j * 0.74;
        shoe(palette[(j * 2 + (s > 0 ? 3 : 0)) % palette.length], s * 1.74, y, z,
          s > 0 ? -PI / 2 : PI / 2, 0.88, j === 2);
      }
    }
  }

  // a pair of white mains-powered spot heads on the shop ceiling near the door
  for (const s of [-1, 1]) {
    const A = [s * 0.88, 2.60, -2.30], B = [s * 0.70, 2.50, -2.18];
    rod(metal, A, B, 0.028, 0.042, 9);
    ball('glow:#fff0c8', B[0], B[1] - 0.025, B[2], 0.026, 0.016, 0.026, 8);
  }
}
