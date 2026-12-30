// Cafe Nafas (کافه نفس), Enghelab / Vesal St No.7, Tehran.
// Verified interior reference images from CafeYab guide (nafas-cafe):
// 5-58 (window-side iced coffee & pink smoothie, brown plaster wall, white window frame,
//       dark wood board, apples, plant), 6-39 (glass-topped dark wood bar, three stemmed
//       latte glasses on white saucers, warm plaster/wood back wall), 8-20 (light oak
//       slat-back armchairs, dark walnut table, white wide-rim bowl, flatbread, two yellow
//       ribbed succulent pots, leafy plants), -1250/-1251 (dark live-edge tray, white
//       octagonal plate, cake, white tea cup & saucer, dried orange, cinnamon, book, succulent).
// Food/table context also viewed: 1-134, 2-119, 3-116, 4-90, 7-28.
export const venue = {
  name: 'Cafe Nafas (Enghelab · Vesal)',
  fa: 'کافه نفس',
  photos: [
    'https://www.cafeyab.com/guide/nafas-cafe',
    'https://www.cafeyab.com/upload/media/original/5/./j/5-58.jpg',
    'https://www.cafeyab.com/upload/media/original/6/./j/6-39.jpg',
    'https://www.cafeyab.com/upload/media/original/8/./j/8-20.jpg',
    'https://www.cafeyab.com/upload/media/original/./j/p/-1251.jpg',
  ],
  observed: 'Exact roster entry e32 = Nafas Cafe / کافه نفس at Enghelab (35.70155,51.400442); CafeYab guide kافه نفس places the same branch at Enghelab, Vesal St, No.7 beside the petrol station (35.7014012,51.4003982, tel 02166978044), matching the name, street, and pin to within ~17 m. Verified interior photos show: textured dark chocolate-brown plaster walls; a bright street window with white/cream frame and deep sill, casting leaf shadows; light oak wooden armchairs with three vertical back slats, gently arched top rail and flat arms; dark walnut live-edge wooden tables and serving boards; a dark wood bar counter with thick glass top, dark wood panelled front, three stemmed glass latte mugs with white foam on white saucers, and a metal milk pitcher; yellow ribbed pots with grey-green succulents; a wide-rim white ceramic bowl with shakshuka/egg and flatbread; white square and octagonal plates; a white tea cup and saucer with amber tea; small dark tray with cake, cinnamon sticks and dried orange slices; a book with a warm yellow/Persian miniature cover; tall faceted glasses of layered iced coffee (green apple fan, purple straw) and pink smoothie (green straw) beside red-green apples; trailing pothos/fern foliage by the window.',
  estimated: 'No Balad token for this exact branch was present in the local roster/candidate index or cached city pages; the interior was verified instead through the matching CafeYab listing and its 10 gallery images. Only interior/table photos exist, so the exterior is understated to plain brown plaster, a white-framed window and glazed doorway opening; no Balad or exterior sign was invented. Room plan (7.2 x 8.6 m, 3.15 m high), dark wood plank floor, dark beamed ceiling, pendant lamps, right-wall counter/backbar arrangement, shelves, menu board, door leaf and exact table/chair count are inferred and compressed. People, barista, and food preparation are omitted; small table props are simplified original geometry.',
  width: 7.2, depth: 8.6, entry: -1.85,
  eye: [-1.55, -7.35, 0.015], aim: [0.85, -1.1],
  solids: [
    [-3.51, -4.3, 0.09, 4.3], [3.51, -4.3, 0.09, 4.3], [0, -8.51, 3.6, 0.09],
    [-2.975, -0.09, 0.625, 0.09], [0.5, -0.09, 1.75, 0.09], [3.225, -0.09, 0.375, 0.09],
    [-1.85, -0.09, 0.58, 0.09], [0.9, -1.35, 0.56, 0.76],
    [0.95, -3.9, 0.56, 0.76], [-0.5, -3.0, 0.56, 0.76],
    [-0.2, -5.75, 0.56, 0.76], [2.78, -4.35, 0.42, 1.72],
  ],
};

export function draw(b, sign) {
  const wallB = 'plaster:#573a29', wallD = 'plaster:#402c21', wallL = 'plaster:#705d39';
  const ceil = 'plaster:#2c241f', floorK = 'wood:#493022', seam = '#332116';
  const oak = 'wood:#b8834e', oakHi = 'wood:#c99760', oakD = 'wood:#876038';
  const walnut = 'wood:#4a2a1b', walnutD = 'wood:#2e1a11', walnutHi = 'wood:#66422b';
  const white = '#f0ece2', porcelain = '#ebe7dc', cream = 'fabric:#eee3cf';
  const glassK = 'glass:#bfd4d4', frameW = 'wood:#d9d0bf', metal = 'metal:#9c968b';
  const black = 'metal:#1b1a19', brass = 'metal:#b28b4d', glowK = 'glow:#ffe0a0';
  const leafA = '#588647', leafB = '#759f59', leafC = '#3e6938';
  const yellowPot = '#d89a2e', terra = '#b2633b', soil = '#2a1c13';

  // Rotated box: local u across width, v across depth, r around Y.
  const ob = (k, x, y, z, w, h, d, r = 0) => {
    const c = Math.cos(r), s = Math.sin(r), hw = w / 2, hd = d / 2, y2 = y + h;
    const P = (u, v) => [x + u * c - v * s, z + u * s + v * c];
    const [x1, z1] = P(-hw, -hd), [x2, z2] = P(hw, -hd), [x3, z3] = P(hw, hd), [x4, z4] = P(-hw, hd);
    b.quad(k, [x1, y, z1], [x2, y, z2], [x3, y, z3], [x4, y, z4]);
    b.quad(k, [x1, y2, z1], [x2, y2, z2], [x3, y2, z3], [x4, y2, z4]);
    b.quad(k, [x1, y, z1], [x2, y, z2], [x2, y2, z2], [x1, y2, z1]);
    b.quad(k, [x2, y, z2], [x3, y, z3], [x3, y2, z3], [x2, y2, z2]);
    b.quad(k, [x3, y, z3], [x4, y, z4], [x4, y2, z4], [x3, y2, z3]);
    b.quad(k, [x4, y, z4], [x1, y, z1], [x1, y2, z1], [x4, y2, z4]);
  };

  // ---- shell: raised dark timber floor, chocolate plaster, beamed ceiling ----
  b.box('stone:#33261d', 0, -0.16, -4.3, 7.2, 0.16, 8.6);
  b.floor(floorK, 0, -4.3, 7.02, 8.42, 0.004);
  for (let i = -5; i <= 5; i++) b.box(seam, i * 0.64, 0.006, -4.3, 0.012, 0.003, 8.4);
  for (let j = 1; j <= 8; j++) b.box(seam, 0, 0.006, -j * 1.04, 7.0, 0.003, 0.012);
  b.box(wallB, -3.6, 0, -4.3, 0.18, 3.15, 8.6);
  b.box(wallB, 3.6, 0, -4.3, 0.18, 3.15, 8.6);
  b.box(wallD, 0, 0, -8.6, 7.2, 3.15, 0.18);
  b.box(wallL, -3.49, 0, -4.4, 0.05, 3.12, 4.6);
  // low wall band / skirting
  b.box(walnutD, 3.48, 0, -4.3, 0.06, 0.12, 8.35);
  b.box(walnutD, -3.48, 0, -4.3, 0.06, 0.12, 8.35);
  b.box(walnutD, 0, 0, -8.48, 7.0, 0.12, 0.05);
  // ceiling and dark timber beams
  b.box(ceil, 0, 3.1, -4.3, 7.2, 0.12, 8.6);
  for (let j = 0; j < 5; j++) b.box('wood:#241711', 0, 3.02, -0.95 - j * 1.65, 7.0, 0.11, 0.13);
  // front wall around door (-1.85) and window (centre 1.35, 0.1..2.6)
  b.box(wallB, -2.975, 0, -0.09, 1.25, 3.15, 0.18);
  b.box(wallB, -1.85, 2.16, -0.09, 1.18, 0.99, 0.18);
  b.box(wallB, -0.575, 0, -0.09, 1.35, 3.15, 0.18);
  b.box(wallB, 1.35, 0, -0.09, 2.5, 0.82, 0.18);
  b.box(wallB, 1.35, 2.37, -0.09, 2.5, 0.78, 0.18);
  b.box(wallB, 3.225, 0, -0.09, 0.75, 3.15, 0.18);
  // exterior pavement threshold strip (understated)
  b.box('stone:#8f877b', -1.85, -0.09, 0.2, 1.3, 0.09, 0.4);
  // doorway frame, open doorway (leaf not observed/invented), glazed transom
  b.box(walnutD, -2.44, 0, -0.14, 0.09, 2.25, 0.24);
  b.box(walnutD, -1.26, 0, -0.14, 0.09, 2.25, 0.24);
  b.box(walnutD, -1.85, 2.17, -0.14, 1.28, 0.09, 0.24);
  b.box(walnutD, -1.85, 0, -0.14, 1.18, 0.025, 0.24);
  b.box('wood:#5b3b25', -1.85, 2.26, -0.15, 1.08, 0.45, 0.04);
  b.box(glassK, -1.85, 2.31, -0.14, 0.96, 0.35, 0.015);
  b.box('wood:#5b3b25', -1.85, 2.48, -0.155, 0.05, 0.38, 0.035);
  // ---- big white/cream framed street window with deep sill and sheer blind ----
  b.box(frameW, 1.35, 0.78, -0.19, 2.62, 0.075, 0.32); // sill shelf
  b.box(frameW, 1.35, 0.84, -0.1, 2.58, 0.07, 0.14);
  b.box(frameW, 1.35, 2.29, -0.1, 2.58, 0.075, 0.14);
  for (const x of [0.1, 2.6]) b.box(frameW, x, 0.86, -0.1, 0.075, 1.48, 0.14);
  b.box(frameW, 1.35, 0.86, -0.1, 0.055, 1.48, 0.12); // vertical mullion
  b.box(frameW, 1.35, 1.82, -0.1, 2.46, 0.05, 0.11); // transom
  b.box(glassK, 1.35, 0.9, -0.1, 2.44, 1.37, 0.012);
  b.box('fabric:#e8dfce', 1.35, 2.06, -0.155, 2.44, 0.25, 0.025); // rolled linen blind
  b.box('wood:#b8ad99', 1.35, 2.05, -0.165, 2.48, 0.04, 0.035);

  // ---- glass-topped walnut bar counter along right wall ----
  const cx = 2.78, cz = -4.35, cl = 3.3;
  b.box(walnutD, cx, 0, cz, 0.74, 0.12, cl); // plinth
  b.box(walnut, cx, 0.12, cz, 0.72, 0.86, cl - 0.06); // cabinet body
  for (let i = 0; i < 11; i++) b.box(walnutHi, cx - 0.372, 0.14, cz - cl / 2 + 0.16 + i * 0.3, 0.025, 0.8, 0.045);
  b.box(walnutHi, cx, 0.97, cz, 0.84, 0.055, cl + 0.08); // timber top rim
  b.box('glass:#c8dcdb', cx - 0.01, 1.025, cz, 0.74, 0.025, cl - 0.04); // glass top
  b.box('wood:#3a2116', cx - 0.405, 0.95, cz, 0.025, 0.08, cl + 0.04);
  // espresso machine and grinder at rear end of bar
  b.box('metal:#8d8b86', 2.9, 1.05, -5.45, 0.48, 0.36, 0.56);
  b.box('metal:#272625', 2.9, 1.41, -5.45, 0.44, 0.07, 0.5);
  b.box('metal:#c4c0b6', 2.64, 1.13, -5.45, 0.04, 0.18, 0.4);
  for (const z of [-5.56, -5.34]) {
    b.rod(black, [2.77, 1.27, z], [2.64, 1.24, z], 0.028, 0.022, 7);
    b.rod(metal, [2.65, 1.13, z], [2.65, 1.4, z], 0.011, 0.008, 6);
  }
  b.box(black, 2.92, 1.05, -6.08, 0.3, 0.44, 0.28);
  b.lathe(glassK, 2.92, -6.08, 1.49, [[0.05, 0], [0.1, 0.06], [0.08, 0.17], [0.03, 0.2]], 12);
  // three stemmed latte glasses on white saucers + doilies (photo 6-39)
  const latte = (x, z) => {
    const y = 1.05;
    b.disc(porcelain, x, z, y, 0.088, 0.088, 0.009, 14);
    b.disc('#f7f1e5', x, z, y + 0.009, 0.102, 0.102, 0.002, 14);
    b.disc(glassK, x, z, y + 0.015, 0.036, 0.036, 0.006, 10);
    b.rod(glassK, [x, y + 0.02, z], [x, y + 0.095, z], 0.009, 0.011, 6);
    b.lathe(glassK, x, z, y + 0.085, [[0.02, 0], [0.046, 0.02], [0.057, 0.06], [0.061, 0.105]], 14);
    b.lathe('#61391f', x, z, y + 0.1, [[0.025, 0], [0.04, 0.035], [0.043, 0.06]], 10);
    b.lathe('#c9a37a', x, z, y + 0.135, [[0.043, 0], [0.048, 0.03], [0.05, 0.05]], 10);
    b.lathe('#f3ead8', x, z, y + 0.18, [[0.05, 0], [0.053, 0.03], [0.05, 0.05]], 10);
    b.rod(glassK, [x + 0.045, y + 0.12, z], [x + 0.088, y + 0.125, z], 0.009, 0.009, 5);
    b.rod(glassK, [x + 0.088, y + 0.125, z], [x + 0.088, y + 0.19, z], 0.009, 0.009, 5);
    b.rod(glassK, [x + 0.088, y + 0.19, z], [x + 0.048, y + 0.193, z], 0.009, 0.009, 5);
  };
  latte(2.5, -3.7); latte(2.5, -4.15); latte(2.5, -4.6);
  // milk pitcher, small stack of white cups & saucers on counter
  b.lathe('metal:#6a6862', 2.62, -5.08, 1.05, [[0.045, 0], [0.062, 0.06], [0.055, 0.12], [0.06, 0.135]], 12);
  b.rod('metal:#4e4c48', [2.67, 1.09, -5.08], [2.73, 1.15, -5.08], 0.009, 0.009, 6);
  b.rod('metal:#6a6862', [2.73, 1.15, -5.08], [2.67, 1.22, -5.08], 0.009, 0.009, 6);
  for (let i = 0; i < 4; i++) b.lathe(porcelain, 2.62, -3.25, 1.05 + i * 0.025, [[0.045, 0], [0.055, 0.02], [0.052, 0.05]], 12);
  for (let i = 0; i < 3; i++) b.disc(porcelain, 2.83, -3.35, 1.05 + i * 0.012, 0.1, 0.1, 0.01, 14);
  // backbar shelves with warm LED strips, cups, jars, bottles and plates on right wall
  for (const y of [1.42, 1.78, 2.14, 2.5]) {
    b.box(walnut, 3.36, y, -4.35, 0.24, 0.045, 2.9);
    b.box(glowK, 3.3, y - 0.018, -4.35, 0.02, 0.014, 2.78);
    for (const z of [-2.98, -5.72]) b.box(walnutD, 3.42, y - 0.17, z, 0.035, 0.18, 0.035);
  }
  const shelfCup = (x, z, y0 = 1.465) => {
    b.lathe(porcelain, x, z, y0, [[0.03, 0], [0.05, 0.02], [0.052, 0.07], [0.048, 0.07]], 10);
    b.disc('#5c3a21', x, z, y0 + 0.064, 0.043, 0.043, 0.004, 10);
  };
  for (let i = 0; i < 7; i++) shelfCup(3.35, -5.55 + i * 0.12);
  for (let i = 0; i < 5; i++) b.disc(porcelain, 3.35, -3.45 + i * 0.015, 1.465, 0.085, 0.085, 0.012, 12);
  for (let i = 0; i < 5; i++) b.lathe(i % 2 ? '#5c4327' : '#3f5c3b', 3.36, -3.1 + i * 0.2, 1.825,
    [[0.035, 0], [0.05, 0.05], [0.048, 0.14], [0.025, 0.18], [0.028, 0.22]], 10);
  for (let i = 0; i < 4; i++) b.lathe(i % 2 ? '#8a5d2e' : '#7b3b2a', 3.36, -5.45 + i * 0.24, 2.185,
    [[0.04, 0], [0.055, 0.04], [0.05, 0.15], [0.024, 0.2], [0.028, 0.25]], 10);
  b.lathe('#d4b77c', 3.35, -4.9, 2.185, [[0.065, 0], [0.08, 0.03], [0.06, 0.09], [0.07, 0.12]], 10);
  b.lathe(porcelain, 3.35, -3.8, 2.545, [[0.07, 0], [0.085, 0.02], [0.075, 0.1], [0.055, 0.14]], 12);
  for (let i = 0; i < 3; i++) b.lathe(porcelain, 3.35, -3.45 + i * 0.17, 2.545,
    [[0.035, 0], [0.05, 0.02], [0.045, 0.06]], 10);

  // ---- furniture helpers ----
  const chair = (xc, zc, r = 0) => {
    const c = Math.cos(r), s = Math.sin(r);
    const P = (k, u, y, v, w, h, d) => ob(k, xc + u * c - v * s, y, zc + u * s + v * c, w, h, d, r);
    for (const u of [-0.205, 0.205]) {
      P(oak, u, 0, -0.18, 0.048, 0.67, 0.048); // front leg / arm post
      P(oak, u, 0, 0.205, 0.052, 0.92, 0.048); // back stile
      P(oakHi, u, 0.655, 0.01, 0.052, 0.045, 0.43); // flat arm
      P(oakD, u, 0.17, 0.01, 0.032, 0.032, 0.39); // side stretcher
    }
    P(oakHi, 0, 0.44, 0, 0.46, 0.052, 0.44); // seat
    P(oakD, 0, 0.395, 0, 0.4, 0.045, 0.39); // seat frame shadow
    P(oak, 0, 0.465, 0.205, 0.4, 0.045, 0.035); // lower back rail
    for (const u of [-0.115, 0, 0.115]) P(oakHi, u, 0.5, 0.2, 0.066, 0.36, 0.026); // 3 slats
    P(oakHi, 0, 0.885, 0.205, 0.27, 0.058, 0.052); // arched top rail centre
    P(oak, -0.16, 0.865, 0.205, 0.125, 0.052, 0.052);
    P(oak, 0.16, 0.865, 0.205, 0.125, 0.052, 0.052);
  };
  const table = (xc, zc, r = 0) => {
    ob(walnut, xc, 0.71, zc, 0.98, 0.06, 0.80, r);
    ob(walnutD, xc, 0.675, zc, 0.88, 0.04, 0.7, r);
    // subtle lighter edge strip along front/back
    ob(walnutHi, xc, 0.765, zc, 0.92, 0.008, 0.05, r);
    const c = Math.cos(r), s = Math.sin(r);
    for (const u of [-0.38, 0.38]) for (const v of [-0.28, 0.28])
      ob(walnutD, xc + u * c - v * s, 0, zc + u * s + v * c, 0.055, 0.675, 0.055, r);
    for (const v of [-0.28, 0.28]) ob(walnutD, xc, 0.14, zc + v * Math.cos(r), 0.72, 0.04, 0.035, r);
  };
  const board = (x, y, z, w, d, r = 0, k = walnut) => {
    ob(k, x, y, z, w - 0.16, 0.032, d, r);
    b.disc(k, x, z, y, d / 2, d / 2, 0.032, 16);
    b.disc(k, x + (w - d) * 0.5 * Math.cos(r), z + (w - d) * 0.5 * Math.sin(r), y, d / 2, d / 2, 0.032, 16);
    b.disc(k, x - (w - d) * 0.5 * Math.cos(r), z - (w - d) * 0.5 * Math.sin(r), y, d / 2, d / 2, 0.032, 16);
  };
  const leaf = (x, y, z, rx, ry, rz, k = leafA) => b.ball(k, x, y, z, rx, ry, rz, 5);
  const plant = (x, z, baseY, kind = 'pothos', sc = 1) => {
    if (kind === 'pothos') {
      b.lathe('stone:#d7d0c2', x, z, baseY, [[0.11 * sc, 0], [0.15 * sc, 0.03], [0.16 * sc, 0.24], [0.17 * sc, 0.26]], 12);
      b.disc(soil, x, z, baseY + 0.24 * sc, 0.145 * sc, 0.145 * sc, 0.02, 12);
      const dirs = [[-0.35, 0.45, 0.16], [0.28, 0.5, -0.18], [0.02, 0.68, 0.2], [-0.22, 0.38, -0.3], [0.34, 0.33, 0.15], [0.08, 0.82, -0.05]];
      for (let i = 0; i < dirs.length; i++) {
        const [dx, dy, dz] = dirs[i];
        const tip = [x + dx * sc, baseY + 0.24 * sc + dy * sc, z + dz * sc];
        b.rod('#4c6b3c', [x, baseY + 0.24 * sc, z], tip, 0.008 * sc, 0.004 * sc, 5);
        for (let j = 0; j < 4; j++) {
          const t = 0.38 + j * 0.17;
          leaf(x + dx * t * sc + (j % 2 ? 0.06 : -0.06) * sc, baseY + 0.24 * sc + dy * t * sc - j * 0.045 * sc, z + dz * t * sc + (j % 2 ? -0.05 : 0.05) * sc,
            0.085 * sc, 0.014 * sc, 0.05 * sc, j % 2 ? leafB : leafA);
        }
      }
    } else {
      b.lathe(terra, x, z, baseY, [[0.1 * sc, 0], [0.15 * sc, 0.06 * sc], [0.17 * sc, 0.28 * sc], [0.175 * sc, 0.3 * sc]], 12);
      b.disc(soil, x, z, baseY + 0.28 * sc, 0.15 * sc, 0.15 * sc, 0.02, 12);
      for (let i = 0; i < 12; i++) {
        const a = i * 1.7, len = (0.28 + (i % 4) * 0.08) * sc;
        const ex = x + Math.cos(a) * len * 0.75, ez = z + Math.sin(a) * len * 0.7;
        const ey = baseY + 0.3 * sc + (0.22 + (i % 3) * 0.09) * sc;
        b.rod('#4d6a38', [x, baseY + 0.3 * sc, z], [ex, ey, ez], 0.006 * sc, 0.003 * sc, 4);
        leaf(ex + Math.cos(a) * 0.08 * sc, ey, ez + Math.sin(a) * 0.08 * sc, 0.11 * sc, 0.016 * sc, 0.045 * sc,
          i % 3 ? leafA : leafC);
      }
    }
  };
  const succPot = (x, z, y, sc = 1) => {
    b.lathe(yellowPot, x, z, y, [[0.072 * sc, 0], [0.09 * sc, 0.018 * sc], [0.083 * sc, 0.045 * sc],
      [0.094 * sc, 0.07 * sc], [0.086 * sc, 0.095 * sc], [0.093 * sc, 0.115 * sc]], 12);
    b.disc('#c98620', x, z, y + 0.105 * sc, 0.09 * sc, 0.09 * sc, 0.012 * sc, 12);
    b.disc(soil, x, z, y + 0.114 * sc, 0.072 * sc, 0.072 * sc, 0.006 * sc, 12);
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4, r = 0.038 * sc;
      leaf(x + Math.cos(a) * r, y + (0.155 + (i % 2) * 0.01) * sc, z + Math.sin(a) * r,
        0.036 * sc, 0.018 * sc, 0.032 * sc, i % 2 ? '#91ad92' : '#aac1a8');
    }
    leaf(x, y + 0.185 * sc, z, 0.03 * sc, 0.02 * sc, 0.03 * sc, '#b5c9b1');
  };
  const saucerTea = (x, y, z, tea = true) => {
    b.disc(porcelain, x, z, y, 0.075, 0.075, 0.008, 14);
    b.lathe(porcelain, x, z, y + 0.008, [[0.032, 0], [0.045, 0.018], [0.055, 0.062], [0.052, 0.07]], 12);
    b.lathe(porcelain, x, z, y + 0.03, [[0.022, 0], [0.035, 0.015], [0.048, 0.05], [0.045, 0.052]], 12);
    if (tea) b.disc('#8f3c15', x, z, y + 0.068, 0.043, 0.043, 0.003, 12);
    // small ear handle
    b.rod(porcelain, [x + 0.05, y + 0.055, z], [x + 0.073, y + 0.06, z], 0.008, 0.008, 5);
    b.rod(porcelain, [x + 0.073, y + 0.06, z], [x + 0.052, y + 0.092, z], 0.008, 0.008, 5);
  };
  const cakePlate = (x, y, z, square = true) => {
    ob(porcelain, x, y, z, 0.245, 0.016, 0.235, 0.12);
    ob('#c99550', x + 0.01, y + 0.016, z, 0.115, 0.07, 0.1, -0.18);
    ob('#e2b66d', x + 0.01, y + 0.086, z, 0.11, 0.012, 0.095, -0.18);
    ob('#7b4b2c', x - 0.045, y + 0.02, z + 0.035, 0.022, 0.045, 0.095, -0.18);
    for (let i = 0; i < 5; i++) b.ball('#b98a46', x + (i % 3) * 0.03 - 0.02, y + 0.105, z + (i % 2) * 0.03 - 0.01, 0.012, 0.009, 0.012, 5);
  };

  // ---- four seating groups ----
  // T1 by the window: dark board, iced coffee + pink smoothie, apples, succulent (photo 5-58)
  table(0.9, -1.35, 0.03);
  chair(0.9, -0.83, 0.08); chair(0.9, -1.88, Math.PI - 0.07);
  board(0.9, 0.772, -1.33, 0.72, 0.38, 0.03, walnutD);
  b.lathe(glassK, 0.69, -1.42, 0.805, [[0.036, 0], [0.048, 0.03], [0.05, 0.16], [0.044, 0.185]], 14);
  b.lathe('#4b2a15', 0.69, -1.42, 0.812, [[0.033, 0], [0.043, 0.04], [0.045, 0.095]], 10);
  b.lathe('#c9a074', 0.69, -1.42, 0.907, [[0.044, 0], [0.047, 0.025], [0.046, 0.05]], 10);
  b.lathe('#eadbc0', 0.69, -1.42, 0.957, [[0.046, 0], [0.048, 0.025], [0.044, 0.04]], 10);
  for (let i = 0; i < 3; i++) b.ball('#a9bd63', 0.69 + 0.016 * (i - 1), 0.995, -1.42 + 0.01 * i, 0.045, 0.008, 0.04, 8);
  b.rod('#7b4a9a', [0.73, 0.99, -1.42], [0.79, 1.17, -1.35], 0.007, 0.006, 5);
  b.rod('#7b4a9a', [0.79, 1.17, -1.35], [0.86, 1.17, -1.39], 0.006, 0.006, 5);
  b.lathe(glassK, 1.03, -1.28, 0.805, [[0.034, 0], [0.047, 0.03], [0.049, 0.17], [0.043, 0.19]], 14);
  b.lathe('#c4808e', 1.03, -1.28, 0.812, [[0.032, 0], [0.044, 0.03], [0.045, 0.162]], 10);
  b.lathe('#e8b3bb', 1.03, -1.28, 0.974, [[0.044, 0], [0.047, 0.018], [0.042, 0.025]], 10);
  b.rod('#2d9d67', [1.05, 0.99, -1.28], [1.1, 1.19, -1.23], 0.007, 0.006, 5);
  b.rod('#2d9d67', [1.1, 1.19, -1.23], [1.17, 1.19, -1.28], 0.006, 0.006, 5);
  for (const [ax, az, ak] of [[1.22, -1.42, '#9a4033'], [1.29, -1.35, '#a54a35'], [1.17, -1.33, '#8ea44e']])
    b.ball(ak, ax, 0.855, az, 0.054, 0.05, 0.054, 8);
  succPot(1.17, -1.1, 0.77, 0.9);
  // T2 centre-right: wide white bowl with shakshuka + flatbread + two yellow succulents (photo 8-20)
  table(0.95, -3.9, -0.02);
  chair(0.95, -3.36, 0.1); chair(0.95, -4.44, Math.PI - 0.06);
  succPot(0.67, -3.72, 0.77, 1.0); succPot(0.82, -3.66, 0.77, 0.92);
  b.lathe(porcelain, 0.98, -3.9, 0.772, [[0.1, 0], [0.15, 0.025], [0.2, 0.07], [0.205, 0.08],
    [0.185, 0.068], [0.14, 0.038], [0.1, 0.016]], 18);
  b.disc('#b93823', 0.98, -3.9, 0.828, 0.115, 0.115, 0.012, 16);
  b.ball('#f4efe1', 1.0, 0.85, -3.9, 0.075, 0.018, 0.065, 9);
  b.ball('#e8a41f', 1.01, 0.865, -3.9, 0.031, 0.02, 0.031, 9);
  for (const [ox, oz] of [[0.89, -3.84], [0.91, -3.98], [1.06, -3.97], [0.95, -3.8]])
    b.ball('#7e8d3f', ox, 0.846, oz, 0.015, 0.014, 0.015, 6);
  board(1.17, 0.772, -4.07, 0.42, 0.28, 0.4, walnutD);
  for (let i = 0; i < 3; i++) b.disc('#d1ad78', 1.16 + (i - 1) * 0.03, -4.07 + (i - 1) * 0.03, 0.805 + i * 0.008, 0.085, 0.065, 0.008, 12);
  // T3: cheesecake square plate, pothos sprig, tea cup (photo 7-28 / -1251)
  table(-0.5, -3.0, 0.04);
  chair(-0.5, -2.46, -0.06); chair(-0.5, -3.54, Math.PI + 0.08);
  cakePlate(-0.45, 0.772, -3.08, true);
  saucerTea(-0.67, 0.772, -2.97, false);
  b.rod('#4d763f', [-0.86, 0.78, -3.1], [-0.77, 0.95, -3.24], 0.006, 0.004, 4);
  for (let i = 0; i < 4; i++) leaf(-0.86 + i * 0.035, 0.83 + i * 0.035, -3.14 - i * 0.035, 0.065, 0.012, 0.038, i % 2 ? leafB : leafA);
  // T4: live-edge tea tray, cake, white tea cup & saucer, dried orange, cinnamon, book, succulent (photo -1251)
  table(-0.2, -5.75, -0.03);
  chair(-0.2, -5.21, 0.12); chair(-0.2, -6.29, Math.PI - 0.09);
  b.disc(walnutD, -0.2, -5.72, 0.772, 0.33, 0.26, 0.028, 18);
  b.disc(walnut, -0.3, -5.81, 0.8, 0.26, 0.2, 0.014, 16);
  ob(porcelain, 0.01, 0.814, -5.66, 0.22, 0.015, 0.18, 0.35);
  b.lathe('#b87832', 0.01, -5.66, 0.83, [[0.065, 0], [0.07, 0.02], [0.062, 0.035]], 12);
  b.ball('#f5efe0', 0.01, 0.875, -5.66, 0.032, 0.02, 0.032, 8);
  b.ball('#9b7a4d', 0.01, 0.89, -5.66, 0.016, 0.01, 0.016, 6);
  saucerTea(-0.17, 0.80, -5.58, true);
  succPot(-0.42, -5.78, 0.802, 0.72);
  for (const [dx, dz] of [[-0.02, -5.93], [0.02, -5.94], [0.05, -5.9]]) {
    const o = Math.cos(dx * 8), s = Math.sin(dx * 8);
    b.rod('#9c6e3e', [-0.12 + dx, 0.815, -5.92 + dz * 0.2], [0.02 + dx * 2, 0.815, -5.92 + dz * 0.2], 0.008, 0.007, 6);
  }
  for (const [dx, dz] of [[-0.04, 0.08], [-0.01, 0.105], [0.02, 0.095]]) {
    b.disc('#b4672d', 0.01 + dx, -5.66 + 0.19 + dz, 0.805, 0.042, 0.042, 0.004, 12);
    b.disc('#d9a25e', 0.01 + dx, -5.66 + 0.19 + dz, 0.809, 0.032, 0.032, 0.002, 10);
  }
  ob('#d5c39e', -0.42, 0.802, -5.38, 0.19, 0.025, 0.25, -0.22); // book cover
  ob('#ecdfc2', -0.42, 0.827, -5.38, 0.17, 0.008, 0.23, -0.22); // pages
  ob('#d89a2f', -0.435, 0.835, -5.39, 0.12, 0.004, 0.13, -0.22);
  b.box('#446e83', -0.42, 0.839, -5.4, 0.09, 0.003, 0.045);

  // ---- bar-side pendant lamps with warm bulbs ----
  for (const [lx, lz] of [[0.9, -1.35], [0.95, -3.9], [-0.5, -3.0], [-0.2, -5.75], [2.55, -4.3]]) {
    b.rod(black, [lx, 3.03, lz], [lx, 2.45, lz], 0.006, 0.006, 5);
    b.lathe(black, lx, lz, 2.24, [[0.024, 0.2], [0.05, 0.18], [0.115, 0.055], [0.125, 0.02], [0.105, 0.02], [0.032, 0.18]], 10);
    b.ball(glowK, lx, 2.275, lz, 0.038, 0.045, 0.038, 7);
  }
  // dark track/spot fixtures on ceiling
  for (const z of [-1.8, -3.8, -5.8]) {
    b.box(black, 0, 2.96, z, 4.4, 0.035, 0.045);
    for (const x of [-1.5, 0.0, 1.5]) {
      b.rod(black, [x, 2.94, z], [x + 0.12, 2.75, z], 0.02, 0.026, 6);
      b.lathe(glowK, x + 0.13, z, 2.72, [[0.035, 0.035], [0.045, 0.0]], 8);
    }
  }
  // ---- plants: large pothos by the window, sill pothos, corner fern ----
  plant(2.74, -0.72, 0, 'pothos', 1.25);
  plant(2.92, -0.62, 0.02, 'fern', 1.05);
  plant(0.18, -0.42, 0.86, 'pothos', 0.55); // on window sill / low stand
  // small trailing leaves on sill and around window edge
  for (let i = 0; i < 5; i++) leaf(0.18 + i * 0.08, 1.48 - (i % 2) * 0.07, -0.3 - i * 0.06, 0.075, 0.013, 0.045, i % 2 ? leafB : leafA);
  plant(-3.05, -6.9, 0, 'fern', 1.15);
  plant(-3.1, -0.65, 0, 'pothos', 0.9);
  // low dark console / shelf on left wall with jars (brown wall fill)
  b.box(walnutD, -3.28, 0, -4.5, 0.34, 0.78, 1.8);
  b.box(walnut, -3.28, 0.78, -4.5, 0.4, 0.05, 1.88);
  b.lathe(porcelain, -3.25, -4.1, 0.83, [[0.06, 0], [0.075, 0.025], [0.07, 0.16], [0.05, 0.19]], 10);
  b.lathe('#567a58', -3.25, -4.72, 0.83, [[0.045, 0], [0.06, 0.04], [0.055, 0.15], [0.02, 0.2]], 10);
  // framed botanical prints on left wall (understated warm decor)
  for (const z of [-1.95, -2.75]) {
    b.box('wood:#2e1e15', -3.47, 1.52, z, 0.03, 0.62, 0.46);
    b.box('#e5dcc5', -3.45, 1.57, z, 0.012, 0.52, 0.36);
    b.box('#6f8c54', -3.44, 1.69, z, 0.006, 0.24, 0.12);
    b.rod('#536c40', [-3.435, 1.69, z], [-3.435, 1.91, z], 0.006, 0.003, 4);
  }
  // interior name plaque between door and window (verified Persian name, no invented slogan)
  sign(-0.575, 1.62, -0.192, 1.15, 0.34, 'کافه نفس', '', 'transparent', '#efe3cc', Math.PI);
}
