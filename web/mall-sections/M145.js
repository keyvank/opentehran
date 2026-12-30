// Tandis Center, Tajrish, Tehran. Verified in Karnaval photos:
// https://www.karnaval.ir/things-to-do/tandis-shopping-center-tehran
// Images: QOIZ0LdvkzI2PDIM-1551870467940 (gallery concourse, LC Waikiki),
// LNbzYlc8tt1DIXwE-1551870474800 (shop corridor), aq8AnvGS8WSkXHog (balloons),
// atNTBqUQzgYLLaYn (Tajrish frontage), cw6xWrepArKHA1rY (Malakooti shop).
// No gallery balustrade/railing is visible in any of the five photos, so the
// study records that limit and models the verified gallery concourse instead.
export const section = {
  title: 'Tandis Center · gallery concourse and LC Waikiki frontage',
  fa: 'مرکز خرید تندیس · راهرو گالری و ورودی ال‌سی وایکیکی',
  photos: [
    'https://media.karnaval.ir/uploads/2019/03/QOIZ0LdvkzI2PDIM-1551870467940.jpg',
    'https://media.karnaval.ir/uploads/2019/03/LNbzYlc8tt1DIXwE-1551870474800.jpg',
    'https://www.karnaval.ir/things-to-do/tandis-shopping-center-tehran'
  ],
  observed: 'The gallery concourse at Tandis has a polished cream-grey tile floor with dark joints and borders, a white plaster ceiling full of round recessed downlights, and a dark slatted soffit over the left-hand walkway with a long linear light. LC Waikiki fills the right side behind a white fascia with raised blue lettering; the open shop has cream walls, white ceiling lights, grey security-gate pedestals at the threshold, hanging dark/cream/yellow clothing and central tables of folded knitwear. A white rectangular column, dark round planter bench and green plant sit in the left foreground. No balcony, mezzanine or gallery railing appears in the verified photos.',
  estimated: 'Gallery railings could not be verified: the five available Karnaval photos show shopping corridors and the street frontage, not an atrium edge. The concourse is therefore modelled as the closest verified gallery subject, distinct from lobby flooring, escalators, display cases and the frontage. Shop depth, rack counts, ceiling bay rhythm and the camera-side continuation are compressed; small labels and garment patterns are simplified.',
  camera: [-0.8, 1.65, 5.35],
  target: [0.35, 1.78, -1.0]
};

export function draw(b, sign) {
  const tileA = 'stone:#d8d4c8', tileB = 'stone:#cfcabd', grout = 'stone:#8c877d';
  const wall = 'plaster:#f1eee8', white = 'plaster:#faf9f6', soffit = 'metal:#3d3d3f';
  const blue = '#2f86d8', steel = 'metal:#a9abb0', dark = 'metal:#32343a';
  const glass = 'glass:#b9c7cf';

  // Polished tile floor with a darker border band around the concourse.
  b.box('stone:#8a857c', 0, -0.08, 0, 12.4, 0.08, 12.4);
  for (let i = 0; i < 15; i++) for (let j = 0; j < 15; j++) {
    const x = -5.25 + i * 0.75, z = -5.25 + j * 0.75;
    const edge = i < 2 || i > 12 || j < 1 || j > 13;
    b.floor(edge ? 'stone:#a9a397' : ((i + j) % 5 === 0 ? tileB : tileA),
      x, z, 0.738, 0.738, 0.001);
  }
  for (let k = -4; k <= 4; k++) {
    b.box(grout, k * 1.15, 0, 4.75, 0.022, 0.004, 1.05);
    b.floor(k % 2 ? 'stone:#e6e2d8' : 'stone:#e0dcd1', k * 1.15, 4.75, 1.05, 0.28, 0.004);
  }

  // Ceiling slabs: white mall ceiling and dark slatted gallery soffit at left.
  b.box(wall, 0, 4.05, 0, 12.4, 0.18, 12.4);
  b.box('plaster:#e3dfd6', 0, 3.83, 2.9, 4.6, 0.055, 4.7);
  for (let i = 0; i < 18; i++) {
    const z = -0.95 + i * 0.29;
    b.box(soffit, -3.6, 3.55, z, 3.25, 0.16, 0.115);
  }
  b.box('glow:#eef6ff', -2.62, 3.49, 1.75, 0.055, 0.035, 4.15);
  b.box(dark, -2.56, 3.47, 1.75, 0.075, 0.06, 4.25);
  b.box('metal:#55585e', -4.45, 3.3, -0.3, 0.06, 0.25, 4.9);

  // Recessed gallery downlights in rows.
  for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) {
    const x = -5.0 + c * 1.42 + (r % 2) * 0.35, z = -3.7 + r * 2.35;
    b.disc(steel, x, z, 3.99, 0.14, 0.14, 0.018, 14);
    b.disc('glow:#fff8e7', x, z, 3.972, 0.108, 0.108, 0.012, 14);
    b.disc('glow:#e6f1ff', x, z, 3.955, 0.07, 0.07, 0.006, 12);
  }

  // LC Waikiki shell: wide opening between white piers, deep bright interior.
  b.box(wall, 2.0, 3.2, -3.7, 5.9, 0.9, 2.9);
  b.box(wall, 4.95, 0, -3.7, 0.32, 3.25, 2.95);
  b.box(wall, -0.92, 0, -3.7, 0.34, 4.05, 2.95);
  b.box(wall, 2.0, 0, -5.18, 6.1, 3.25, 0.16);
  b.box('plaster:#e8e4dc', 2.0, 3.13, -4.05, 5.5, 0.12, 2.15);
  b.box(white, 2.05, 4.05, -2.33, 5.95, 0.08, 0.56);
  b.box(wall, 2.05, 3.28, -2.34, 5.95, 0.78, 0.26);
  b.box('metal:#c7c3b8', 2.05, 3.21, -2.2, 5.95, 0.075, 0.045);

  // Store interior floor is slightly creamier than the concourse.
  b.box('tile:#e9e4d7', 2.02, 0, -3.82, 5.36, 0.012, 2.5);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) {
    const x = -0.45 + c * 0.68, z = -4.75 + r * 0.61;
    b.disc(steel, x, z, 3.06, 0.105, 0.105, 0.014, 12);
    b.disc('glow:#fffdf4', x, z, 3.048, 0.075, 0.075, 0.006, 12);
  }

  // Raised blue LC Waikiki lettering on the white fascia.
  sign(2.12, 3.66, -2.19, 3.55, 0.56, '', 'LC Waikiki', 'transparent', blue, 0);
  b.box(white, 2.1, 3.31, -2.19, 3.75, 0.05, 0.035);
  for (const x of [0.08, 0.45, 0.82, 1.19]) b.box('glow:#f4f6ff', x, 3.27, -2.19, 0.26, 0.028, 0.028);

  // White structural pier and square column at the gallery edge.
  b.box(white, -1.28, 0, -2.48, 0.72, 4.05, 0.72);
  b.box(white, -5.0, 0, -1.95, 0.62, 4.05, 0.62);
  b.box('stone:#d3cfc6', -1.28, 0, -2.48, 0.79, 0.1, 0.79);
  b.box('stone:#d3cfc6', -5.0, 0, -1.95, 0.69, 0.1, 0.69);

  // Electronic article-surveillance pedestals at the shop threshold.
  for (let i = 0; i < 5; i++) {
    const x = 0.05 + i * 0.83, z = -2.16 - (i % 2) * 0.12;
    b.box('metal:#9d9fa4', x, 0, z, 0.34, 0.1, 0.14);
    b.box('metal:#b8b9bb', x, 0.1, z, 0.3, 1.32, 0.075);
    b.box('metal:#d5d4d0', x, 1.42, z, 0.31, 0.045, 0.085);
    b.box('#777a80', x - 0.08, 0.18, z + 0.042, 0.035, 1.05, 0.008);
    b.box('#777a80', x + 0.08, 0.18, z + 0.042, 0.035, 1.05, 0.008);
  }

  // Clothing racks along the left, rear and right sides of the shop.
  const fabric = ['#25272c', '#3b3f46', '#d7d0bd', '#b9a77f', '#e7d26e', '#6c5f4c', '#a6b2ba', '#8c2f35'];
  const rack = (x, z, w, d) => {
    b.box(steel, x, 1.68, z, w, 0.045, d);
    b.box(steel, x - w / 2 + 0.04, 0, z, 0.045, 1.72, d);
    b.box(steel, x + w / 2 - 0.04, 0, z, 0.045, 1.72, d);
    b.box(steel, x, 0.16, z, w - 0.08, 0.035, d * 0.8);
  };
  const garments = (x, z, w, n, alongX = true, seed = 0) => {
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n - 0.5;
      const gx = alongX ? x + t * w : x, gz = alongX ? z : z + t * w;
      const ww = alongX ? w / n * 0.8 : 0.09, dd = alongX ? 0.09 : w / n * 0.8;
      const col = fabric[(i * 3 + seed) % fabric.length];
      b.box(col, gx, 0.92 + (i % 3) * 0.035, gz, ww, 0.68, dd);
      b.box(col, gx - 0.015, 0.88, gz + 0.015, ww * 0.92, 0.56, dd * 1.08);
      b.rod(steel, [gx, 1.66, gz], [gx, 1.52, gz], 0.012, 0.012, 5);
    }
  };
  rack(0.55, -4.55, 2.6, 0.28); garments(0.55, -4.55, 2.55, 12, true, 1);
  rack(3.95, -4.45, 1.45, 0.28); garments(3.95, -4.45, 1.4, 7, true, 4);
  rack(-0.25, -3.55, 2.1, 0.26); garments(-0.25, -3.55, 1.9, 8, true, 6);
  rack(4.55, -3.45, 1.65, 0.25); garments(4.55, -3.45, 1.6, 7, false, 2);

  // Central display table piled with folded knitwear in cream, mustard and tan.
  b.box('wood:#c9a978', 2.25, 0, -3.45, 2.15, 0.62, 1.15);
  b.box('metal:#8f6e45', 2.25, 0.62, -3.45, 2.22, 0.055, 1.22);
  const folds = ['#e3c65b', '#eedfae', '#d9b56b', '#f4efe3', '#7c7b6d', '#c49a49', '#ebd98e', '#ffffff'];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) {
    const x = 1.36 + c * 0.44, z = -3.9 + r * 0.28;
    for (let k = 0; k < 3 + ((r + c) % 2); k++) {
      const col = folds[(r * 5 + c + k * 2) % folds.length];
      b.box(col, x, 0.675 + k * 0.078, z, 0.37, 0.072, 0.23);
      b.box((r + c + k) % 3 ? '#c5b486' : '#8e8267', x, 0.675 + k * 0.078 + 0.071, z, 0.075, 0.006, 0.185);
    }
  }
  b.box('metal:#d9d8d3', 1.05, 0, -3.45, 0.055, 0.72, 0.055);
  b.box('metal:#d9d8d3', 3.45, 0, -3.45, 0.055, 0.72, 0.055);

  // Two pale mannequin torsos on stands near the right front window.
  for (const [x, z, col] of [[3.55, -2.78, '#e7d45f'], [4.1, -2.72, '#d7d0c1']]) {
    b.disc(dark, x, z, 0, 0.21, 0.21, 0.035, 12);
    b.rod(steel, [x, 0.035, z], [x, 0.83, z], 0.028, 0.022, 8);
    b.lathe('#ece7da', x, z, 0.82, [[0.16, 0], [0.23, 0.16], [0.25, 0.42], [0.19, 0.6], [0.09, 0.69]], 12);
    b.lathe(col, x, z, 0.9, [[0.27, 0], [0.265, 0.25], [0.22, 0.48]], 12);
  }

  // Left-hand gallery shop windows, bright displays and a distant end wall.
  b.box(wall, -5.55, 0, 1.45, 0.22, 4.05, 7.4);
  b.box('glass:#c5d2d8', -5.42, 0.16, 1.45, 0.025, 2.95, 7.0);
  for (let s = 0; s < 4; s++) {
    const z = -1.5 + s * 1.75;
    b.box(white, -5.38, 0, z, 0.12, 3.15, 0.16);
    b.box('glow:#fff7e3', -5.35, 0.35 + (s % 2) * 0.15, z + 0.8, 0.025, 2.25, 1.3);
    for (let k = 0; k < 3; k++) {
      const y = 0.55 + k * 0.58;
      b.box('wood:#c8b18b', -5.28, y, z + 0.8, 0.34, 0.045, 0.96);
      const c = fabric[(s * 2 + k) % fabric.length];
      b.box(c, -5.25, y + 0.045, z + 0.62, 0.18, 0.34, 0.27);
      b.box(fabric[(s + k + 3) % fabric.length], -5.24, y + 0.045, z + 1.0, 0.16, 0.28, 0.28);
    }
  }
  b.box(wall, -3.2, 0, -5.25, 4.7, 4.05, 0.18);
  b.box(white, -3.2, 0.1, -5.14, 2.8, 2.7, 0.12);
  b.box('glass:#d9e5e8', -3.2, 0.6, -5.06, 2.5, 1.9, 0.02);
  b.box(wall, 4.2, 0, 5.15, 2.4, 4.05, 0.18);

  // Dark rounded planter bench in the left foreground with a slender plant.
  b.lathe('metal:#333439', -3.25, 2.45, 0, [[0.71, 0], [0.74, 0.05], [0.72, 0.36], [0.64, 0.43], [0, 0.43]], 22);
  b.disc('metal:#222327', -3.25, 2.45, 0, 0.5, 0.5, 0.44, 22);
  b.disc('stone:#544a3c', -3.25, 2.45, 0.431, 0.34, 0.34, 0.025, 18);
  b.rod('wood:#6d5c45', [-3.25, 0.45, 2.45], [-3.16, 1.58, 2.42], 0.032, 0.02, 8);
  b.rod('wood:#6d5c45', [-3.18, 0.86, 2.44], [-2.77, 1.32, 2.33], 0.02, 0.012, 7);
  b.rod('wood:#6d5c45', [-3.19, 1.02, 2.44], [-3.55, 1.42, 2.57], 0.018, 0.011, 7);
  const leaf = 'plaster:#5c8a4c';
  for (const [x, y, z, rx, ry, rz, c] of [
    [-2.9, 1.39, 2.31, 0.22, 0.045, 0.13, 'plaster:#639650'],
    [-2.72, 1.48, 2.29, 0.21, 0.04, 0.12, 'plaster:#77a85d'],
    [-2.94, 1.58, 2.38, 0.16, 0.045, 0.11, leaf],
    [-3.5, 1.46, 2.61, 0.2, 0.045, 0.12, 'plaster:#6da256'],
    [-3.68, 1.56, 2.55, 0.18, 0.04, 0.11, leaf],
    [-3.3, 1.7, 2.39, 0.17, 0.05, 0.13, 'plaster:#7eaf64'],
    [-3.12, 1.84, 2.43, 0.14, 0.045, 0.1, 'plaster:#568245']
  ]) b.ball(c, x, y, z, rx, ry, rz, 10);

  // A low dark leather seat edge on the right foreground reflects the shop.
  b.box('metal:#2d2e33', 4.15, 0, 2.55, 1.45, 0.42, 0.82);
  b.box('metal:#3a3b42', 4.15, 0.42, 2.55, 1.38, 0.07, 0.75);
  b.box('glow:#e8f3ff', 2.05, 3.1, -2.12, 4.1, 0.035, 0.025);
}
