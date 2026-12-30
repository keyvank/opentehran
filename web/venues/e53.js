// Nok Medadi Books, Enghelab St., Tehran. Reconstructed from verified branch photographs:
// exterior (Neshan/IBNA, photo by Reza Dashti) and the May 2020 Mehr gallery inside the shop.
export const venue = {
  name: 'Nok Medadi Books',
  fa: 'کتاب نوک مدادی',
  photos: [
    'https://neshan.org/maps/places/8dc6c29ad8ab4e25ffec812410774090', // listing photo 1952630_8328817--کتاب-نوک-مدادی.jpeg (storefront)
    'https://www.ibna.ir/news/309645/%D9%81%D8%B1%D9%88%D8%B4-%D8%A2%D9%86%D9%84%D8%A7%DB%8C%D9%86-%D8%A8%D9%87-%DA%A9%D9%85%DA%A9-%DA%A9%D8%AA%D8%A7%D8%A8%D9%81%D8%B1%D9%88%D8%B4%DB%8C-%D9%87%D8%A7-%D8%A2%D9%85%D8%AF-%D8%AA%D8%A7-%D9%85%D9%82%D8%A7%D9%88%D9%85%D8%AA-%D8%B4%D8%A7%D9%86-%D8%B4%DA%A9%D8%B3%D8%AA%D9%87-%D9%86%D8%B4%D9%88%D8%AF', // same storefront, Photo Reza Dashti
    'https://www.mashreghnews.ir/news/1078424/%D8%AA%D9%82%D8%AF%DB%8C%D9%85-%D8%B4%DA%A9%D8%A7%D8%B1-%D9%87%DB%8C%D9%88%D9%84%D8%A7-%D8%A8%D9%87-%D8%B4%D9%87%DB%8C%D8%AF%DB%8C-%DA%A9%D9%87-%D8%A2%D8%B3%D9%85%D8%A7%D9%86-%D9%81%D9%84%D8%B3%D8%B7%DB%8C%D9%86-%D8%B1%D8%A7-%D8%A8%D8%A7%D8%B2-%DA%A9%D8%B1%D8%AF', // Mehr gallery 2811359-1365, viewed 2811360/2811363 and contact sheet
  ],
  observed: 'Identified as the single Enghelab bookstore kitab nok medadi / کتاب نوک مدادی: Balad listing 530gDzesvqzSQi sits on the roster pin at No. 789, Enghelab after Kolej bridge, phone 02166345241; OSM node 9107873323 matches the same pin/website nok-medadi.ir. Neshan place 8dc6c29 has the same name, phone/Instagram nokmedadibook and storefront photo; its map pin is displaced ~180 m east (between Kharak and Hafez) but IBNA 304433 places the shop "در همسایگی کالج" with a large eye-catching frontage, matching the roster near the College bridge. Storefront: glossy black/navy panelled fascia with raised white Persian script نوک مدادی, topped by two pale stone/beige cornice bands and a cream upper storey with teal windows and dark iron balcony. Below the script a huge three-dimensional yellow pencil forms the fascia: three small black pictogram tiles at left, black serif lettering NOK MEDADI BOOK, a faceted cream sharpened-wood cone and black graphite tip projecting right. Dark soffit with five round recessed downlights sits over cream limestone piers with horizontal joints, a stone lintel, gold/brass framed fixed windows, and a double glass entrance door with ornate gold borders, decorative brass filigree, white paper notices and vertical pulls. Interior (Mehr 2020): polished cream stone floor, white ceiling with large nested oval/rounded-rect cove lights edged warm gold, recessed spots and warm perimeter channels; exposed brick bands above white shelving on both side walls; tall white bookcases full of face-out/spine books along one side, white gift/stationery shelving with colourful boxed goods and mugs along the other; low white stepped display islands with stacked books and white pedestal risers; a freestanding white gondola with wooden book-shaped bookends; a rustic timber A-frame/branch display near the front window; yellow hanging category cards, plants, grey upholstered chairs and small white round tables.',
  estimated: 'The 2020-2021 photos are the only verified views; shopfront and interior may have changed since. Overall width 8.4 m and depth 13 m, interior height 3.55 m, the rear wall, upper storeys and exact canopy projection are estimated. The Neshan pin conflicts with the Balad/OSM/roster pin, so the model follows the roster location near College bridge while using the verified same-name branch photos. Undisplayed rear storeroom/office and part of the left/right front bays are understated; some book titles, gift packaging, category-card text and the exact filigree/scroll pattern are simplified or left as colour/shape approximations.',
  width: 8.4, depth: 13.0, entry: -0.35,
  eye: [-1.0, 7.1, 0.13], aim: [0.25, -0.5],
  solids: [
    [0, -12.9, 4.2, 0.1], [-4.1, -6.5, 0.1, 6.5], [4.1, -6.5, 0.1, 6.5],
    [-3.78, -6.8, 0.25, 5.8], [3.78, -6.8, 0.25, 5.8],
    [-2.68, -0.2, 1.42, 0.16], [2.34, -0.2, 1.82, 0.16],
    [1.85, -3.3, 1.18, 0.86], [-1.6, -6.6, 0.98, 0.62],
    [-2.65, -8.7, 0.58, 0.96], [3.08, -1.35, 0.46, 0.58],
    [1.78, -11.25, 0.32, 0.34], [2.58, -11.25, 0.32, 0.34],
    [2.18, -10.65, 0.3, 0.3], [0.4, -12.55, 1.28, 0.16],
  ],
};

export function draw(b, sign) {
  const {sin, cos, PI} = Math;
  const box = (...a) => b.box(...a);
  const rod = (k, A, B, r = 0.02, r2 = r, n = 7) => b.rod(k, A, B, r, r2, n);
  const glass = 'glass:#a9c2c6', brass = 'metal:#b28a42', brassD = 'metal:#5b4526';
  const black = 'metal:#12171f', stone = 'stone:#d7c9af', stoneD = 'stone:#b7a88e';
  const wall = 'plaster:#f1ede4', ceil = 'plaster:#f7f5ef', shelf = 'wood:#f1eee5';
  const tableW = 'solid:#f4f2ec', floorK = 'tile:#e6dac2', grout = '#c8b79e';
  const brick = 'brick:#9d593e', yellow = 'metal:#e6bd2c', yellowHi = 'metal:#f5d149';
  const yellowLo = 'metal:#c3971d', wood = 'wood:#966037', woodD = 'wood:#7a4c2a';
  const woodL = 'wood:#b6814c', chairF = 'fabric:#8d9092', darkM = 'metal:#26282a';
  const glowC = 'glow:#ffe6ad', glowP = 'glow:#fff9e8';
  const bookCols = ['#c94b3f','#e2b84b','#3c6e71','#d7d2c4','#8a3b4c','#2c4a70','#e2d3b8','#4b7a55','#d98a3f','#6a4a8a','#f0e7d5','#9d2f2f','#2e5c6a','#ba7a38'];
  const giftCols = ['#c8463c','#e4b93e','#3f7a70','#e6d6b8','#8b4d73','#41648c','#d47c3e','#f0e4cd','#6b8b4c','#b3423f','#d8a7a0','#4a4f70'];

  // Slab, polished cream tile floor with thin joints and sparse beige veining.
  box('stone:#8e887b', 0, -0.16, -6.5, 8.4, 0.16, 13.0);
  b.floor(floorK, 0, -6.4, 8.0, 12.8, 0.006);
  for (let i = 1; i <= 9; i++) box(grout, -4 + i * 0.8, 0.006, -6.4, 0.012, 0.003, 12.8);
  for (let j = 1; j <= 15; j++) box(grout, 0, 0.006, -j * 0.8, 8.0, 0.003, 0.012);
  for (let i = 0; i < 8; i++) {
    const x = -3.4 + (i * 1.63) % 6.8, z = -0.8 - i * 1.42;
    b.quad('#d2c2a7', [x, 0.007, z], [x + 0.09, 0.007, z - 0.95], [x + 0.03, 0.007, z - 0.95], [x - 0.06, 0.007, z]);
  }

  // Interior shell: white/cream walls and ceiling, exposed brick above the side shelves.
  box(wall, -4.1, 0, -6.5, 0.2, 3.55, 13.0);
  box(wall, 4.1, 0, -6.5, 0.2, 3.55, 13.0);
  box(wall, 0, 0, -12.9, 8.2, 3.55, 0.2);
  box(ceil, 0, 3.55, -6.4, 8.0, 0.16, 12.8);
  box(brick, -3.985, 2.86, -6.4, 0.05, 0.69, 12.4);
  box(brick, 3.985, 2.86, -6.4, 0.05, 0.69, 12.4);
  box(wall, 0, 2.50, -0.26, 8.0, 1.05, 0.06);

  // Ceiling: nested warm-gold / glowing oval coves, perimeter channels and downlights.
  const coves = [[-1.2,-2.5,1.35,0.72],[1.45,-3.0,1.30,0.68],[-1.25,-5.4,1.32,0.72],
    [1.35,-6.1,1.40,0.75],[-1.05,-8.5,1.38,0.76],[1.45,-9.3,1.30,0.70],[-0.15,-11.3,1.45,0.72]];
  for (const [x, z, a, d] of coves) {
    b.disc('plaster:#e3d2a5', x, z, 3.505, a, d, 0.04, 16);
    b.disc(glowC, x, z, 3.497, a * 0.88, d * 0.88, 0.012, 16);
    b.disc(glowP, x, z, 3.492, a * 0.66, d * 0.58, 0.010, 16);
  }
  for (const x of [-3.72, 3.72]) box('glow:#f4e1ad', x, 3.532, -6.4, 0.04, 0.018, 11.6);
  for (const [x, z] of [[0,-1.5],[-2.75,-3.9],[2.8,-4.6],[0,-7.3],[-2.8,-7.0],[2.8,-8.2],[0,-10.2],[-2.65,-10.6]])
    b.disc('glow:#fff6db', x, z, 3.525, 0.055, 0.055, 0.014, 10);

  // Hanging yellow category cards with abstract dark lettering and thin wire hangers.
  for (const z of [-1.8,-4.2,-6.6,-9.0,-11.2]) {
    for (const x of [-3.28, 3.28]) {
      box('metal:#f1c52c', x, 3.07, z, 0.34, 0.46, 0.025);
      for (const dx of [-0.11, 0.11]) box('metal:#8f8a7d', x + dx, 3.52, z, 0.012, 0.02, 0.012);
      for (let k = 0; k < 3; k++) box('#433314', x, 3.38 - k * 0.115, z + 0.014, 0.19 - k * 0.025, 0.024, 0.012);
    }
  }

  // Right wall: tall white bookcases with rows of spine-out books.
  const z0 = -1.25, bay = 1.12, levels = [0.12, 0.62, 1.12, 1.62, 2.12, 2.62];
  for (let j = 0; j <= 10; j++) box(shelf, 3.78, 0, z0 - j * bay, 0.46, 2.82, 0.045);
  box(shelf, 3.78, 2.80, -6.85, 0.48, 0.05, bay * 10 + 0.05);
  for (let j = 0; j < 10; j++) {
    const zc = z0 - (j + 0.5) * bay;
    for (const y of levels) box(shelf, 3.78, y, zc, 0.44, 0.045, bay - 0.045);
    for (let r = 0; r < levels.length; r++) {
      let zz = z0 - j * bay - 0.08, k = 0;
      while (zz > z0 - (j + 1) * bay + 0.11) {
        const w = 0.065 + ((j * 7 + r * 5 + k * 3) % 4) * 0.014;
        const h = 0.19 + ((j * 3 + r * 5 + k * 7) % 5) * 0.028;
        const c = bookCols[(j * 5 + r * 3 + k * 7) % bookCols.length];
        box(c, 3.75, levels[r] + 0.048, zz - w / 2, 0.24, h, w - 0.007);
        zz -= w + 0.005; k++;
      }
    }
  }

  // Left wall: white stationery/gift shelving stocked with colourful boxes, mugs and plush.
  for (let j = 0; j <= 9; j++) box(shelf, -3.78, 0, z0 - j * bay, 0.46, 2.56, 0.045);
  box(shelf, -3.78, 2.54, -6.85, 0.48, 0.05, bay * 9 + 0.05);
  const lvel = [0.12, 0.60, 1.08, 1.56, 2.04];
  for (let j = 0; j < 9; j++) {
    const zc = z0 - (j + 0.5) * bay;
    for (const y of lvel) box(shelf, -3.78, y, zc, 0.44, 0.045, bay - 0.045);
    for (let r = 0; r < lvel.length; r++) {
      for (let k = 0; k < 4; k++) {
        const zz = z0 - j * bay - 0.16 - k * 0.27 + (((j + r + k) % 3) - 1) * 0.025;
        const w = 0.12 + ((j * 3 + r * 2 + k * 5) % 4) * 0.03;
        const h = 0.12 + ((j + r * 3 + k * 7) % 4) * 0.045;
        const c = giftCols[(j * 4 + r * 3 + k * 5) % giftCols.length];
        box(c, -3.75, lvel[r] + 0.048, zz, 0.16 + ((k + r) % 2) * 0.05, h, w);
      }
    }
  }
  for (const [z, c] of [[-3.7,'#d9a36a'],[-7.9,'#5a88a8'],[-10.6,'#c98486']]) {
    b.disc('#d8c8ae', -3.75, z, 2.095, 0.075, 0.075, 0.11, 10);
    b.ball(c, -3.75, 2.27, z, 0.10, 0.12, 0.10, 8);
  }
  for (const z of [-5.1, -11.3]) { // small potted plants on the shelf top
    b.disc('wood:#b88c63', -3.75, z, 2.595, 0.085, 0.085, 0.14, 10);
    b.ball('#4b8a52', -3.75, 2.82, z, 0.16, 0.15, 0.14, 8);
    b.ball('#3d7446', -3.62, 2.72, z + 0.06, 0.10, 0.11, 0.10, 8);
  }

  // Book-stack helper for the low white display islands.
  const stack = (x, z, y, w, d, cols, n = 4) => {
    for (let i = 0; i < n; i++) {
      const h = 0.035 + ((i * 3) % 3) * 0.011;
      box(cols[(i * 2 + 1) % cols.length], x + (i % 2 ? 0.02 : -0.015), y, z, w - i * 0.018, h, d - i * 0.012);
      y += h + 0.004;
    }
  };

  // Front-right stepped white island with pedestal, red/navy/orange stacks and upright books.
  box(tableW, 1.85, 0, -3.3, 2.15, 0.86, 1.55);
  box(tableW, 1.85, 0.86, -3.3, 2.28, 0.06, 1.68);
  box(tableW, 2.18, 0.92, -3.55, 1.22, 0.44, 0.86);
  box(tableW, 2.18, 1.36, -3.55, 1.30, 0.06, 0.94);
  stack(1.95, -3.60, 1.42, 0.44, 0.31, ['#c56a32','#e8d9bd','#a7352f','#d6a23a'], 2);
  stack(2.50, -3.42, 1.42, 0.30, 0.36, ['#26466f','#d7cfc0','#23585a'], 2);
  stack(1.06, -2.88, 0.92, 0.36, 0.28, ['#b32f2f','#d94a45','#3e6b50','#ece6d6'], 5);
  stack(1.45, -2.70, 0.92, 0.32, 0.34, ['#3a7775','#e8dfc9','#d7a74a'], 4);
  stack(2.52, -2.76, 0.92, 0.30, 0.24, ['#223b66','#f0eadc','#2b5f63'], 4);
  for (let i = 0; i < 4; i++) box(['#1f3864','#f2efe7','#2f5d62','#9b2c2c'][i], 2.13 + i * 0.055, 0.92, -2.94, 0.05, 0.27, 0.20);

  // Center-left low white table with stacked books.
  box(tableW, -1.6, 0, -6.6, 1.8, 0.74, 1.05);
  box(tableW, -1.6, 0.74, -6.6, 1.92, 0.055, 1.17);
  stack(-2.05, -6.45, 0.795, 0.36, 0.28, ['#2f5c6a','#e6d8bc','#b64435'], 4);
  stack(-1.55, -6.75, 0.795, 0.32, 0.34, ['#d08a39','#f0e7d5','#3f6f72'], 3);
  stack(-1.05, -6.48, 0.795, 0.30, 0.26, ['#8e3b4c','#e4c65b','#2c4a70'], 4);

  // Freestanding white gondola with wooden book-shaped bookends and boxed goods.
  box(shelf, -2.97, 0, -8.7, 0.08, 1.55, 1.85);
  box(shelf, -2.33, 0, -8.7, 0.08, 1.55, 1.85);
  for (const y of [0.08, 0.50, 0.92, 1.34]) box(shelf, -2.65, y, -8.7, 0.62, 0.045, 1.85);
  for (let i = 0; i < 4; i++) {
    const z = -9.35 + i * 0.34;
    box(wood, -2.65, 1.385, z, 0.24, 0.27, 0.25);
    box('#3b2412', -2.524, 1.47, z, 0.012, 0.09, 0.11);
    box(woodD, -2.65, 1.34, z, 0.26, 0.045, 0.27);
  }
  for (let i = 0; i < 6; i++) box(giftCols[(i * 3 + 2) % giftCols.length], -2.65, [0.54,0.96][i % 2], -9.38 + i * 0.27, 0.20, 0.16 + (i % 3) * 0.04, 0.19);

  // Timber branch/A-frame display beside the right-hand window.
  const az = -1.35;
  rod(woodL, [2.72, 0, az - 0.35], [3.22, 2.45, az - 0.45], 0.045, 0.032, 6);
  rod(woodD, [3.45, 0, az + 0.35], [2.95, 2.45, az + 0.45], 0.045, 0.032, 6);
  for (const y of [0.55, 0.95, 1.35, 1.75, 2.15]) {
    const t = y / 2.45, xL = 2.72 + 0.5 * t, xR = 3.45 - 0.5 * t;
    rod(woodL, [xL, y, az - 0.35], [xR, y, az + 0.35], 0.028, 0.028, 6);
    box(bookCols[Math.floor(y * 10) % bookCols.length], (xL + xR) / 2, y + 0.025, az - 0.04, 0.16, 0.18, 0.12);
  }

  // Rear reading nook: two grey upholstered chairs and a small round white table.
  const chair = (x, z) => {
    box(chairF, x, 0.42, z, 0.48, 0.12, 0.46);
    box(chairF, x, 0.54, z - 0.20, 0.48, 0.50, 0.10);
    for (const dx of [-0.19, 0.19]) for (const dz of [-0.17, 0.17]) box(darkM, x + dx, 0, z + dz, 0.035, 0.42, 0.035);
  };
  chair(1.78, -11.25); chair(2.58, -11.25);
  b.rod(darkM, [2.18, 0.02, -10.65], [2.18, 0.50, -10.65], 0.035, 0.035, 6);
  b.disc(darkM, 2.18, -10.65, 0.01, 0.19, 0.19, 0.03, 12);
  b.disc(tableW, 2.18, -10.65, 0.50, 0.29, 0.29, 0.035, 16);
  stack(2.12, -10.65, 0.535, 0.24, 0.20, ['#e6d5b9','#bb3f35','#2d5960'], 2);

  // Low white console against the rear wall (unseen in photos; understated inferred stock).
  box(tableW, 0.4, 0, -12.55, 2.5, 0.78, 0.30);
  box(tableW, 0.4, 0.78, -12.55, 2.6, 0.05, 0.34);
  stack(-0.15, -12.52, 0.83, 0.34, 0.24, ['#c84a3c','#e7dcc5','#2a5b62'], 3);
  stack(0.55, -12.52, 0.83, 0.32, 0.24, ['#2d4f7c','#d8b34d','#efe8d6'], 3);
  stack(1.12, -12.52, 0.83, 0.28, 0.22, ['#6e487e','#d4893d','#e8dfca'], 3);

  // Front facade: stone piers and lintel, three glazed bays and the double gold door.
  const zG = -0.16;
  for (const [x, w] of [[-3.92, 0.28],[-1.4, 0.36],[0.69, 0.34],[3.96, 0.28]]) {
    box(stone, x, 0, -0.18, w, 2.52, 0.34);
    for (const y of [0.88, 1.44, 2.00]) box(stoneD, x, y, -0.012, w + 0.002, 0.014, 0.014);
    box(stoneD, x, 0, -0.02, w + 0.03, 0.16, 0.04);
  }
  box(stone, 0, 2.35, -0.17, 8.2, 0.20, 0.32);
  box(stoneD, 0, 2.335, -0.015, 8.18, 0.018, 0.02);
  const frameBay = (x0, x1, y0 = 0.14, y1 = 2.34) => {
    b.quad(glass, [x0, y0, zG], [x1, y0, zG], [x1, y1, zG], [x0, y1, zG]);
    const th = 0.06, z = -0.12, dep = 0.11;
    box(brass, x0 + th / 2, y0, z, th, y1 - y0, dep);
    box(brass, x1 - th / 2, y0, z, th, y1 - y0, dep);
    box(brass, (x0 + x1) / 2, y0, z, x1 - x0, th, dep);
    box(brass, (x0 + x1) / 2, y1 - th, z, x1 - x0, th, dep);
    box(brassD, (x0 + x1) / 2, y0 + th * 0.55, z + 0.045, x1 - x0 - th * 1.5, 0.012, 0.02);
    box(brassD, (x0 + x1) / 2, y1 - th * 1.55, z + 0.045, x1 - x0 - th * 1.5, 0.012, 0.02);
  };
  frameBay(-3.72, -1.64);
  frameBay(0.90, 2.30);
  frameBay(2.38, 3.78);
  box(brassD, 2.34, 0.2, -0.12, 0.05, 2.10, 0.09);
  const doorLeaf = (x0, x1) => {
    const cx = (x0 + x1) / 2, w = x1 - x0;
    b.quad(glass, [x0 + 0.08, 0.30, zG], [x1 - 0.08, 0.30, zG], [x1 - 0.08, 2.20, zG], [x0 + 0.08, 2.20, zG]);
    box(brass, x0 + 0.04, 0.06, -0.13, 0.08, 2.22, 0.11);
    box(brass, x1 - 0.04, 0.06, -0.13, 0.08, 2.22, 0.11);
    box(brass, cx, 2.20, -0.13, w, 0.08, 0.11);
    box(brassD, cx, 0.06, -0.13, w, 0.24, 0.11);
    for (const [px, w2] of [[x0 + 0.095, 0.022], [x1 - 0.095, 0.022]]) box(brassD, px, 1.30, -0.115, w2, 1.80, 0.08);
    for (const [py, h2] of [[0.31, 0.022], [2.19, 0.022]]) box(brassD, cx, py, -0.115, w - 0.19, h2, 0.08);
    for (let i = 0; i < 3; i++) {
      rod(brass, [cx - 0.16 + i * 0.14, 0.10, -0.07], [cx + 0.12 - i * 0.10, 0.29, -0.07], 0.014, 0.014, 4);
      rod(brassD, [cx + 0.16 - i * 0.14, 0.10, -0.068], [cx - 0.12 + i * 0.10, 0.29, -0.068], 0.012, 0.012, 4);
    }
    for (const dx of [-0.10, 0.10]) {
      box('#f7f5eb', cx + dx, 1.42, -0.145, 0.20, 0.30, 0.012);
      for (let k = 0; k < 4; k++) box('#4b4a45', cx + dx, 1.66 - k * 0.055, -0.138, 0.13 - (k % 2) * 0.04, 0.012, 0.006);
    }
    box(brassD, x1 - 0.10, 0.92, -0.06, 0.035, 0.50, 0.035);
  };
  doorLeaf(-1.20, -0.37);
  doorLeaf(-0.33, 0.50);
  box(brassD, -0.35, 0.06, -0.12, 0.045, 2.20, 0.11);
  box(stoneD, -0.35, 0.006, -0.06, 1.80, 0.022, 0.12);
  box('fabric:#594e42', -0.35, 0.012, -0.85, 1.15, 0.012, 0.62);

  // Black glossy tiled fascia with seams, stone cornice bands, upper cream storey.
  box(black, 0, 2.55, -0.10, 8.3, 2.37, 0.20);
  for (const x of [-2.75,-1.90,-1.05,-0.20,0.65,1.50,2.35,3.20])
    box('metal:#090d13', x, 2.58, 0.002, 0.018, 2.30, 0.008);
  for (const y of [3.72, 4.28]) box('metal:#090d13', 0, y, 0.002, 8.28, 0.016, 0.008);
  box('stone:#a39a89', 0, 4.92, 0.06, 8.4, 0.10, 0.42);
  box('stone:#8e8676', 0, 5.02, 0.04, 8.4, 0.10, 0.36);
  box('plaster:#ece7dc', 0, 5.12, -0.08, 8.4, 1.88, 0.14);
  for (const x of [-2.8, -0.25, 2.3]) {
    box('metal:#4a838b', x, 5.68, -0.005, 0.92, 0.96, 0.04);
    box('plaster:#d9d5c9', x, 5.68, 0.018, 0.06, 0.96, 0.025);
    box('plaster:#d9d5c9', x, 6.14, 0.018, 0.92, 0.05, 0.025);
  }
  for (const y of [6.58, 6.86]) box('metal:#30363a', 0, y, 0.14, 8.1, 0.035, 0.035);
  for (let i = 0; i < 16; i++) box('metal:#30363a', -4.0 + i * 0.535, 6.58, 0.14, 0.028, 0.30, 0.028);

  // Giant yellow pencil canopy: dark soffit and downlights, body, cap, icons, tip.
  box('metal:#111518', -0.69, 2.70, 0.36, 6.25, 0.12, 0.70);
  for (const x of [-3.10, -1.65, -0.35, 1.00, 2.35])
    b.disc('glow:#ffe8bf', x, 0.38, 2.693, 0.075, 0.075, 0.018, 12);
  box(yellowLo, -0.69, 2.80, 0.40, 6.28, 0.06, 0.77);
  box(yellow, -0.69, 2.86, 0.40, 6.28, 0.60, 0.76);
  box(yellowHi, -0.69, 3.46, 0.40, 6.28, 0.06, 0.77);
  box('metal:#f7d85c', -0.69, 3.52, 0.42, 6.24, 0.025, 0.72);
  box('metal:#2a2414', -3.85, 2.86, 0.40, 0.06, 0.60, 0.74);
  for (const x of [-3.42, -3.20, -2.98]) {
    box('#17150f', x, 3.10, 0.784, 0.15, 0.15, 0.016);
    box('#f6edd3', x - 0.028, 3.14, 0.794, 0.055, 0.018, 0.006);
    box('#f6edd3', x + 0.028, 3.14, 0.794, 0.055, 0.018, 0.006);
    box('#f6edd3', x, 3.19, 0.794, 0.045, 0.055, 0.006);
  }
  rod(yellowLo, [2.42, 3.17, 0.40], [2.48, 3.17, 0.40], 0.36, 0.36, 8);
  rod('wood:#e8dcc6', [2.45, 3.17, 0.40], [3.86, 3.17, 0.40], 0.35, 0.07, 8);
  rod('metal:#2b2b2b', [3.85, 3.17, 0.40], [4.16, 3.17, 0.40], 0.07, 0.012, 8);
  sign(-1.35, 3.17, 0.792, 2.75, 0.34, '', 'NOK MEDADI BOOK', 'transparent', '#1c180f', 0);
  sign(-1.25, 4.02, 0.022, 2.55, 0.62, 'نوک مدادی', '', 'transparent', '#fbf6e9', 0);
}
