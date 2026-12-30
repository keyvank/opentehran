// 7.00–7.50 km. Local survey data: target/valiasr/15.txt, frames.json and
// data/search.gz (Hashemi Nejad hospital cluster, Golabchi traditional cafe,
// 24-hour pharmacy/EN Bank, Eskan centre, K.N. Toosi geomatics faculty).
// No verified shopfront photographs were available for this stretch, so the
// facades, displays and reliefs are original architectural interpretations,
// not surveyed reconstructions. Each scene starts on its mapped wall at v~0.

export default [
  {
    // 15C · 7054 m · 15E wall, 11 m wide, 6 m allowance, 16 m shell.
    // Hashemi Nejad hospital POIs sit east of this frontage; the emergency
    // canopy, pharmacy counter and crescent are interpretive street relief.
    frame: '15C',
    pin: ['Valiasr · Hashemi Nejad Hospital', 'ولیعصر · بیمارستان هاشمی نژاد', 'hospital',
      'Emergency entrance and pharmacy frontage near the hospital quarter',
      'Hashemi Nejad Hospital emergency pharmacy اورژانس داروخانه بیمارستان هاشمی‌نژاد'],
    solids: [[0, 0.44, 10.96, 0.88], [-0.3, 0.98, 3.9, 1.1],
      [-2.55, 2.3, 0.36, 0.36], [1.95, 2.3, 0.36, 0.36]],
    draw(b) {
      const stone = '#d8d3c1', deep = '#154f4d', plaster = '#b7b19e';
      // Limestone frontage with a dark plinth and roof cornice.
      b.box(stone, 0, -0.06, 0.16, 10.96, 9.78, 0.32);
      b.box('#526465', 0, -0.04, 0.37, 10.96, 0.5, 0.74);
      b.box('#7f918e', 0, 0.4, 0.72, 10.96, 0.09, 0.08);
      for (const s of [-1, 1])
        b.box('#c5bfae', s * 5.33, 0.46, 0.4, 0.2, 9.03, 0.62);
      b.box(plaster, 0, 3.52, 0.42, 10.9, 0.32, 0.84);
      b.box('ivory', 0, 3.8, 0.43, 10.9, 0.05, 0.86);
      b.box('ivory', 0, 9.36, 0.36, 10.96, 0.26, 0.72);
      b.box('#b9b3a0', 0, 9.62, 0.24, 10.9, 0.2, 0.48);

      // Main bilingual hospital board on a dark teal backing.
      b.box('#103e3c', 0, 3.6, 0.36, 8.86, 1.12, 0.14);
      b.sign(0, 4.16, 0.44, 8.6, 0.96, 'بیمارستان هاشمی نژاد',
        'HASHEMI NEJAD HOSPITAL', deep, '#fff6df');

      // Left pharmacy bay: counter, three shelves of stock, framed display.
      b.box('#214946', -3.85, 0.46, 0.44, 2.7, 2.62, 0.16);
      b.box('#b99262', -3.85, 0.44, 0.63, 2.72, 0.44, 0.38);
      b.box('#f0e4ca', -3.85, 0.88, 0.64, 2.78, 0.09, 0.44);
      b.box('#3b7578', -3.85, 1.04, 0.545, 2.28, 1.42, 0.05);
      for (const sy of [1.42, 1.8, 2.16])
        b.box('ivory', -3.85, sy, 0.62, 2.24, 0.035, 0.16);
      const stock = [
        [0, [-0.94, 0.17, 0.2, '#e9dfc6'], [-0.66, 0.14, 0.16, '#d38d44'],
          [-0.4, 0.2, 0.22, '#f6f1df'], [-0.08, 0.15, 0.17, '#c94e4c'],
          [0.21, 0.19, 0.2, '#e9dfc6'], [0.5, 0.14, 0.15, '#4f9bb5'],
          [0.78, 0.19, 0.2, '#e2b24b'], [0.99, 0.1, 0.15, '#f6f1df']],
        [1, [-0.96, 0.13, 0.17, '#4f9bb5'], [-0.7, 0.18, 0.19, '#f6f1df'],
          [-0.43, 0.15, 0.16, '#c94e4c'], [-0.14, 0.18, 0.21, '#e2b24b'],
          [0.14, 0.14, 0.15, '#e9dfc6'], [0.43, 0.2, 0.2, '#d38d44'],
          [0.73, 0.16, 0.18, '#f6f1df'], [0.96, 0.11, 0.15, '#4f9bb5']],
        [2, [-0.9, 0.17, 0.13, '#f6f1df'], [-0.57, 0.16, 0.12, '#c94e4c'],
          [-0.18, 0.2, 0.14, '#e9dfc6'], [0.25, 0.18, 0.13, '#4f9bb5'],
          [0.66, 0.2, 0.13, '#e2b24b'], [0.96, 0.1, 0.13, '#f6f1df']],
      ];
      for (const [row, ...items] of stock) {
        const base = 1.42 + row * 0.37 + 0.035;
        for (const [du, w, h, key] of items)
          b.box(key, -3.85 + du, base, 0.59, w, h, 0.08);
      }
      for (const s of [-1, 1])
        b.box('steel', -3.85 + s * 1.18, 1.0, 0.68, 0.09, 1.5, 0.1);
      for (const y of [1.0, 2.46])
        b.box('steel', -3.85, y, 0.68, 2.44, 0.09, 0.1);
      b.box('steel', -3.85, 1.03, 0.7, 0.06, 1.42, 0.08);
      b.sign(-3.85, 2.8, 0.58, 2.2, 0.44, 'داروخانه', 'PHARMACY',
        '#146b46', '#f7f9e8');

      // Projecting green pharmacy cross on a wrought bracket.
      b.rod('iron', [-4.9, 3.32, 0.42], [-4.9, 3.32, 1.05], 0.045, 0.045, 5);
      b.box('#1fbd6d', -4.9, 2.44, 1.05, 0.075, 1.02, 0.34);
      b.box('#1fbd6d', -4.9, 2.77, 1.05, 0.075, 0.36, 1.02);
      b.box('#effff4', -4.9, 2.84, 1.05, 0.085, 0.22, 0.2);

      // Right emergency portal.
      b.box('#6d2925', 3.55, 0.46, 0.44, 3.0, 2.82, 0.16);
      b.box('#355d66', 3.55, 0.48, 0.54, 2.5, 2.08, 0.08);
      for (const s of [-1, 1]) {
        b.box('#5e929a', 3.55 + s * 0.56, 0.5, 0.61, 1.04, 2.04, 0.06);
        b.box('steel', 3.55 + s * 0.1, 1.22, 0.67, 0.045, 0.62, 0.07);
      }
      for (const s of [-1, 1])
        b.box('steel', 3.55 + s * 1.25, 0.46, 0.63, 0.1, 2.35, 0.13);
      b.box('steel', 3.55, 2.68, 0.63, 2.6, 0.11, 0.13);
      b.box('steel', 3.55, 0.48, 0.63, 0.09, 2.2, 0.11);
      b.box('red', 3.55, 2.33, 0.655, 2.1, 0.12, 0.03);
      b.sign(3.55, 2.98, 0.62, 2.36, 0.46, 'اورژانس', 'EMERGENCY',
        '#a52a24', '#fff8ea');

      // Central sliding doors under the admissions sign.
      b.box('#22484b', -0.3, 0.46, 0.44, 2.9, 2.44, 0.16);
      for (const s of [-1, 1]) {
        b.box('#5b9298', -0.3 + s * 0.57, 0.48, 0.55, 1.06, 2.3, 0.07);
        b.box('steel', -0.3 + s * 0.11, 1.14, 0.62, 0.045, 0.64, 0.08);
      }
      for (const s of [-1, 1])
        b.box('steel', -0.3 + s * 1.4, 0.46, 0.57, 0.11, 2.38, 0.14);
      b.box('steel', -0.3, 2.8, 0.57, 2.9, 0.11, 0.14);
      b.box('steel', -0.3, 0.48, 0.57, 0.09, 2.32, 0.12);
      b.sign(-0.3, 3.04, 0.65, 1.85, 0.34, 'پذیرش', 'ADMISSIONS',
        '#1f4a48', '#fff6df');

      // Two shallow entrance steps.
      b.box('#c9c3b0', -0.3, -0.03, 1.08, 3.8, 0.18, 0.7);
      b.box('#ded7c2', -0.3, 0.12, 0.79, 3.5, 0.18, 0.54);

      // Street canopy on two steel posts, with a red crescent roundel.
      b.box('slate', -0.3, 3.3, 1.55, 5.0, 0.22, 2.0);
      b.box('ivory', -0.3, 3.26, 2.5, 5.06, 0.34, 0.14);
      b.box('fluorescent', -0.3, 3.23, 1.55, 4.2, 0.06, 0.14);
      for (const u of [-2.55, 1.95]) {
        b.box('steel', u, 0, 2.3, 0.16, 3.32, 0.16);
        b.box('#526465', u, -0.03, 2.3, 0.32, 0.18, 0.32);
      }
      b.rod('#f5efe0', [1.58, 3.43, 2.55], [1.58, 3.43, 2.6], 0.22, 0.22, 12);
      b.rod('red', [1.58, 3.43, 2.6], [1.58, 3.43, 2.63], 0.17, 0.17, 12);
      b.rod('ivory', [1.66, 3.46, 2.63], [1.66, 3.46, 2.65], 0.145, 0.145, 12);

      // Two upper storeys of patient-room windows and slim vertical ribs.
      for (let row = 0; row < 2; row++) {
        const y = row ? 7.5 : 5.08;
        for (let i = 0; i < 5; i++) {
          const u = -4.24 + i * 2.12;
          b.box('#5d6a68', u, y - 0.08, 0.35, 1.68, 1.74, 0.14);
          b.box(i % 2 ? '#6f9ca6' : '#7dabb0', u, y + 0.02, 0.43, 1.46, 1.48, 0.06);
          b.box('ivory', u, y, 0.47, 0.06, 1.52, 0.04);
          b.box('ivory', u, y + 0.7, 0.47, 1.5, 0.055, 0.04);
          b.box('#e7dfcc', u, y - 0.15, 0.43, 1.86, 0.11, 0.32);
          if ((i + row) % 3 === 0)
            b.box('#e4e7df', u, y + 0.94, 0.46, 1.42, 0.47, 0.03);
        }
      }
      for (const u of [-3.18, -1.06, 1.06, 3.18])
        b.box('#c4bfa9', u, 4.96, 0.34, 0.1, 4.32, 0.12);
    },
  },
  {
    // 15I · 7162 m · 12E wall, 10 m wide, 4 m allowance, 21 m shell.
    // Golabchi cafe/restaurant POI at 7150 m, 8E. Brick iwan, faience arch,
    // tea niche and takht are an original interpretation of a traditional cafe.
    frame: '15I',
    pin: ['Valiasr · Golabchi Traditional Cafe', 'ولیعصر · کافه رستوران سنتی گلابچی', 'cafe',
      'Faience iwan, copper samovar niche and cushioned takht',
      'Golabchi traditional restaurant cafe teahouse samovar گلابچی کافه رستوران سنتی چایخانه'],
    solids: [[0, 0.44, 9.94, 0.88], [-0.2, 0.88, 3.5, 1.15],
      [3.05, 1.15, 2.9, 1.45]],
    draw(b) {
      const brick = '#9d5b43', wood = '#5e3620', x0 = -0.2;
      // Brick facade, stone plinth, tiled band, cornice and parapet.
      b.box(brick, 0, -0.05, 0.16, 9.96, 8.55, 0.32);
      b.box('#6b5a49', 0, -0.04, 0.36, 9.94, 0.55, 0.68);
      b.box('faience', 0, 4.62, 0.32, 9.8, 0.16, 0.1);
      b.box('#d7be91', 0, 8.12, 0.33, 9.96, 0.25, 0.66);
      b.box('#844c36', 0, 8.37, 0.22, 9.96, 0.18, 0.44);
      for (let i = -4; i <= 4; i++)
        b.box('#b97858', i * 1.05, 8.02, 0.44, 0.3, 0.14, 0.2);

      // Central pointed iwan: dark interior arch, tile border and jambs.
      const W = 1.55, ys = 2.65, yt = 4.45;
      b.box('#2a1c17', x0, 0.5, 0.385, 3.1, ys - 0.5, 0.08);
      for (let i = 0; i < 10; i++) {
        const t0 = i / 10, t1 = (i + 1) / 10;
        const y0 = ys + t0 * (yt - ys), y1 = ys + t1 * (yt - ys);
        const w0 = W * Math.pow(1 - t0, 0.72), w1 = W * Math.pow(1 - t1, 0.72);
        b.quad('#2a1c17', [x0 - w0, y0, 0.4], [x0 + w0, y0, 0.4],
          [x0 + w1, y1, 0.4], [x0 - w1, y1, 0.4]);
        for (const s of [-1, 1])
          b.quad(i % 2 ? 'faience' : '#1b8b8c',
            [x0 + s * w0, y0, 0.455], [x0 + s * (w0 + 0.24), y0, 0.455],
            [x0 + s * (w1 + 0.24), y1, 0.455], [x0 + s * w1, y1, 0.455]);
      }
      for (const s of [-1, 1]) {
        b.box('faience', x0 + s * 1.67, 0.5, 0.42, 0.24, ys - 0.48, 0.2);
        b.box('#d6bd93', x0 + s * 1.67, 0.44, 0.46, 0.34, 0.12, 0.3);
      }
      // Wooden double doors with warm glazed panels and lattice.
      for (const s of [-1, 1]) {
        const u = x0 + s * 0.58;
        b.box('#6d4024', u, 0.53, 0.47, 1.08, 2.36, 0.1);
        b.box('goldLight', u, 1.18, 0.53, 0.72, 1.44, 0.035);
        for (const du of [-0.17, 0.17])
          b.box(wood, u + du, 1.16, 0.55, 0.055, 1.48, 0.04);
        for (const y of [1.52, 1.94, 2.36])
          b.box(wood, u, y, 0.55, 0.72, 0.055, 0.04);
        b.box(wood, u, 0.56, 0.54, 0.84, 0.46, 0.04);
        b.box('bronze', x0 + s * 0.08, 1.62, 0.57, 0.09, 0.12, 0.06);
      }
      b.box(wood, x0, 2.86, 0.5, 2.76, 0.14, 0.15);
      b.box(wood, x0 - 1.32, 0.52, 0.5, 0.15, 2.44, 0.15);
      b.box(wood, x0 + 1.32, 0.52, 0.5, 0.15, 2.44, 0.15);
      // Warm fanlight clipped to the pointed arch, with timber tracery.
      for (let i = 0; i < 8; i++) {
        const y0 = 2.96 + i * (4.2 - 2.96) / 8, y1 = 2.96 + (i + 1) * (4.2 - 2.96) / 8;
        const w0 = W * Math.pow(1 - (y0 - ys) / (yt - ys), 0.72) - 0.04;
        const w1 = W * Math.pow(1 - (y1 - ys) / (yt - ys), 0.72) - 0.04;
        b.quad('#e5ad57', [x0 - w0, y0, 0.44], [x0 + w0, y0, 0.44],
          [x0 + w1, y1, 0.44], [x0 - w1, y1, 0.44]);
      }
      for (const du of [-0.9, -0.45, 0, 0.45, 0.9]) {
        const top0 = ys + (yt - ys) * (1 - Math.pow(Math.min(1, (Math.abs(du) + 0.02) / W), 1 / 0.72));
        const top = Math.min(4.2, top0);
        b.box(wood, x0 + du, 2.96, 0.47, 0.055, top - 2.96, 0.05);
      }
      for (const y of [3.35, 3.74]) {
        const w = W * Math.pow(1 - (y - ys) / (yt - ys), 0.72) - 0.06;
        b.box(wood, x0, y, 0.47, w * 2, 0.055, 0.05);
      }

      // Two orosi windows with coloured panes, timber frames and tile lintels.
      const pane = ['#2c8084', '#d89b47', '#b34e4d', '#e7c36b',
        '#3b8f7a', '#c9793d', '#8e3e44', '#d6a84e'];
      for (const u of [-3.55, 3.35]) {
        b.box(wood, u, 1.3, 0.37, 2.0, 2.94, 0.14);
        b.box('#5b331c', u, 1.34, 0.43, 1.8, 2.82, 0.06);
        for (let c = 0; c < 2; c++) for (let r = 0; r < 4; r++) {
          const k = r * 2 + c;
          b.box(pane[k], u + (c ? 0.42 : -0.42), 1.4 + r * 0.68, 0.48, 0.76, 0.56, 0.04);
        }
        b.box(wood, u, 1.22, 0.45, 2.16, 0.13, 0.34);
        b.box('faience', u, 4.24, 0.38, 1.9, 0.18, 0.14);
      }

      // Left tea niche: ledge, copper samovar, spout, tray and two glasses.
      b.box('#56301a', -3.55, 0.54, 0.4, 1.88, 0.56, 0.12);
      b.box('#c7a16e', -3.55, 1.02, 0.64, 1.98, 0.1, 0.5);
      b.disc('bronze', -3.55, 0.66, 1.12, 0.24, 0.19, 0.045, 12);
      b.lathe('#bc733f', -3.55, 0.66, 1.165,
        [[0.14, 0], [0.19, 0.08], [0.21, 0.27], [0.17, 0.41], [0.1, 0.46],
          [0.09, 0.53], [0.045, 0.57]], 10);
      b.rod('bronze', [-3.39, 1.54, 0.66], [-3.24, 1.63, 0.66], 0.036, 0.025, 5);
      b.rod('bronze', [-3.55, 1.38, 0.85], [-3.55, 1.27, 0.97], 0.03, 0.024, 5);
      b.ball('bronze', -3.55, 1.78, 0.66, 0.05, 0.05, 0.05, 6);
      for (const u of [-2.92, -3.04]) {
        b.disc('ivory', u, 0.72, 1.12, 0.075, 0.06, 0.02, 8);
        b.lathe('#c98a45', u, 0.72, 1.14, [[0.052, 0], [0.044, 0.05], [0.058, 0.13]], 8);
      }

      // Right takht: wooden platform, cushions, tray, teapot and two glasses.
      b.box('#784729', 3.05, -0.02, 1.15, 2.72, 0.44, 1.25);
      b.box('#a3453e', 3.05, 0.42, 1.15, 2.58, 0.12, 1.08);
      for (const [u, key] of [[2.24, '#c24e46'], [3.05, '#2f7d7d'], [3.86, '#d3a34d']])
        b.box(key, u, 0.54, 0.65, 0.76, 0.46, 0.24);
      for (const s of [-1, 1])
        b.box('#c9954b', 3.05 + s * 1.02, 0.54, 1.05, 0.2, 0.3, 0.62);
      b.box('#c6985a', 3.05, 0.54, 1.34, 0.82, 0.05, 0.44);
      b.lathe('#b66f3c', 3.05, 1.34, 0.59,
        [[0.11, 0], [0.14, 0.1], [0.09, 0.18], [0.04, 0.22]], 8);
      b.rod('bronze', [3.13, 0.72, 1.34], [3.24, 0.75, 1.34], 0.025, 0.018, 5);
      for (const u of [2.79, 3.31]) {
        b.disc('ivory', u, 1.34, 0.59, 0.07, 0.06, 0.02, 8);
        b.lathe('#c98a45', u, 1.34, 0.61, [[0.05, 0], [0.043, 0.05], [0.055, 0.13]], 8);
      }

      // Main board, small tea/menu plaques and upper storey windows.
      b.box('#3a2416', 0, 5.05, 0.35, 7.76, 1.36, 0.14);
      b.sign(0, 5.72, 0.43, 7.48, 1.2, 'کافه رستوران سنتی گلابچی',
        'GOLABCHI TRADITIONAL RESTAURANT', '#133b3a', '#f8dfae');
      b.sign(-3.45, 4.72, 0.4, 2.5, 0.46, 'چای و دمنوش', 'TEA & HERBAL INFUSIONS',
        '#2b5a43', '#f8e9c5');
      b.sign(3.55, 4.72, 0.4, 1.45, 0.46, 'منو', 'MENU', '#2b5a43', '#f8e9c5');
      for (const u of [-3.35, 0, 3.35]) {
        b.box('#4f2f1a', u, 6.52, 0.37, 1.46, 1.5, 0.14);
        b.box('#3f8284', u, 6.67, 0.45, 1.15, 1.2, 0.05);
        b.box(wood, u, 6.63, 0.49, 0.055, 1.28, 0.04);
        b.box(wood, u, 7.24, 0.49, 1.2, 0.055, 0.04);
        b.box('#d6bd93', u, 6.44, 0.43, 1.62, 0.1, 0.28);
      }
    },
  },
  {
    // 15L · 7218 m · 21W wall, 20 m wide, 6 m allowance, 16 m shell.
    // 24-hour pharmacy POI at 7252/7219 m and EN Bank at 7190 m; modern glass
    // shopfront, ATM bay and round green-cross lightbox are original designs.
    frame: '15L',
    pin: ['Valiasr · 24-Hour Pharmacy', 'ولیعصر · داروخانه شبانه‌روزی', 'shop',
      'Green-cross lightbox, medicine shelves and EN Bank ATMs near Mirdamad',
      '24 hour pharmacy darookhane shabaneh roozi EN Bank ATM بانک اقتصاد نوین داروخانه شبانه روزی'],
    solids: [[0, 0.5, 19.94, 1.0]],
    draw(b) {
      const mint = '#d5d8ce', teal = '#144f45', green = '#1fbd6d';
      b.box(mint, 0, -0.05, 0.16, 19.94, 9.5, 0.32);
      b.box('#3f5a56', 0, -0.04, 0.38, 19.94, 0.52, 0.76);
      b.box('#8fa5a0', 0, 0.42, 0.74, 19.94, 0.08, 0.08);
      for (const s of [-1, 1])
        b.box('#1a6b63', s * 9.78, 0.48, 0.35, 0.24, 8.72, 0.62);
      b.box('ivory', 0, 9.15, 0.35, 19.96, 0.25, 0.7);
      b.box('#aeb8ae', 0, 9.38, 0.22, 19.9, 0.2, 0.44);
      b.box('#b6c0b6', 0, 6.95, 0.34, 19.9, 0.18, 0.68);

      // Bank bay on the left: blue frame, two ATMs, header signs.
      b.box('#173564', -6.35, 0.46, 0.44, 5.3, 2.92, 0.16);
      for (const au of [-7.45, -5.25]) {
        b.box('#1d4d99', au, 0.6, 0.68, 1.3, 2.02, 0.4);
        b.box('#e6ebe2', au, 0.68, 0.89, 1.04, 1.78, 0.06);
        b.box('#16394d', au, 1.7, 0.945, 0.82, 0.66, 0.05);
        b.box('#73d8d2', au, 1.77, 0.972, 0.68, 0.48, 0.02);
        b.box('steel', au, 1.28, 0.96, 0.56, 0.3, 0.07);
        b.box('#1d2429', au, 1.12, 0.945, 0.46, 0.07, 0.05);
        b.box('#283b47', au + 0.33, 1.48, 0.96, 0.12, 0.18, 0.06);
        b.box('fluorescent', au, 2.48, 0.9, 0.9, 0.06, 0.06);
      }
      b.box('#133571', -6.35, 3.3, 0.35, 3.8, 0.78, 0.12);
      b.sign(-6.35, 3.68, 0.42, 3.6, 0.7, 'بانک اقتصاد نوین', 'EN BANK',
        '#173f8a', '#f6f8ee');
      b.sign(-6.35, 3.02, 0.54, 1.85, 0.42, 'عابر بانک', 'ATM 24H',
        '#173f8a', '#f6f8ee');

      // Pharmacy fascia and long main sign.
      b.box('#12483f', 2.95, 3.98, 0.42, 12.8, 1.0, 0.26);
      b.sign(2.95, 4.47, 0.56, 8.2, 0.92, 'داروخانه شبانه‌روزی',
        '24-HOUR PHARMACY', teal, '#f7faef');

      // Two medicine display windows with shelves and small pack rows.
      const windows = [[-1.55, 3.3, 3.22], [5.0, 4.0, 3.9]];
      for (let wi = 0; wi < 2; wi++) {
        const [u, w, inner] = windows[wi];
        b.box('#7e938e', u, 0.48, 0.5, w + 0.06, 0.15, 0.4);
        b.box('#214d47', u, 0.63, 0.43, inner, 2.45, 0.1);
        const shelves = [1.08, 1.58, 2.08, 2.56];
        for (const sy of shelves)
          b.box('#e6efe7', u, sy, 0.52, inner - 0.14, 0.045, 0.16);
        const packs = [
          [-0.78, 0.18, 0.22, '#f3ead3'], [-0.46, 0.14, 0.18, '#d38d44'],
          [-0.18, 0.2, 0.24, '#d85b58'], [0.16, 0.16, 0.2, '#5ba4c9'],
          [0.46, 0.18, 0.19, '#79bc86'], [0.76, 0.16, 0.23, '#f3ead3'],
          [0.98, 0.12, 0.16, '#d85b58'],
        ];
        for (const [wait, items] of [
          [0, [[-0.86, 0.17, 0.2, '#f3ead3'], [-0.56, 0.14, 0.17, '#d38d44'],
            [-0.28, 0.2, 0.23, '#d85b58'], [0.05, 0.16, 0.19, '#5ba4c9'],
            [0.36, 0.19, 0.21, '#79bc86'], [0.7, 0.15, 0.18, '#f3ead3'],
            [0.98, 0.13, 0.16, '#d38d44']]],
          [1, [[-0.82, 0.15, 0.18, '#5ba4c9'], [-0.5, 0.19, 0.21, '#f3ead3'],
            [-0.19, 0.16, 0.19, '#79bc86'], [0.12, 0.18, 0.22, '#d85b58'],
            [0.45, 0.17, 0.18, '#d38d44'], [0.78, 0.19, 0.2, '#f3ead3']]],
          [2, [[-0.88, 0.18, 0.16, '#d85b58'], [-0.54, 0.16, 0.2, '#79bc86'],
            [-0.22, 0.2, 0.17, '#f3ead3'], [0.14, 0.2, 0.21, '#5ba4c9'],
            [0.5, 0.16, 0.18, '#d38d44'], [0.84, 0.18, 0.16, '#f3ead3']]],
          [3, [[-0.72, 0.16, 0.13, '#f3ead3'], [-0.38, 0.2, 0.14, '#5ba4c9'],
            [0.0, 0.17, 0.13, '#79bc86'], [0.4, 0.2, 0.14, '#d85b58'],
            [0.8, 0.16, 0.13, '#f3ead3']]],
        ]) {
          const base = shelves[wait] + 0.045;
          const factor = wi === 0 ? 0.86 : 1.06;
          for (const [du, pw, ph, key] of items)
            b.box(key, u + du * factor, base, 0.52, pw, ph, 0.08);
        }
        // One extra tall product cluster on the wider right display.
        if (wi === 1) {
          for (const du of [-1.2, 0.2, 1.35]) {
            b.disc('#f3ead3', u + du, 0.54, 1.08, 0.13, 0.11, 0.26, 8);
            b.disc('#5ba4c9', u + du, 0.54, 1.34, 0.11, 0.09, 0.16, 8);
          }
        }
        for (const s of [-1, 1])
          b.box('#2f6d63', u + s * (inner / 2 + 0.06), 0.62, 0.62, 0.12, 2.52, 0.12);
        for (const y of [0.6, 3.12])
          b.box('#2f6d63', u, y, 0.62, inner + 0.24, 0.12, 0.12);
        b.box('#2f6d63', u, 0.74, 0.63, 0.07, 2.3, 0.08);
        if (wi === 1)
          for (const du of [-0.66, 0.66])
            b.box('#2f6d63', u + du, 0.74, 0.63, 0.07, 2.3, 0.08);
      }

      // Sliding entrance doors, green hours stripe, step mat and canopy.
      b.box('#1d4c46', 1.55, 0.46, 0.42, 2.56, 2.76, 0.18);
      b.box('#204a45', 1.55, 0.5, 0.52, 2.3, 2.62, 0.12);
      for (const s of [-1, 1]) {
        b.box('#5e9b9b', 1.55 + s * 0.53, 0.5, 0.6, 1.02, 2.38, 0.07);
        b.box('steel', 1.55 + s * 0.12, 1.15, 0.66, 0.05, 0.68, 0.08);
      }
      for (const s of [-1, 1])
        b.box('#2f6d63', 1.55 + s * 1.18, 0.48, 0.62, 0.12, 2.62, 0.14);
      b.box('#2f6d63', 1.55, 3.0, 0.62, 2.48, 0.12, 0.14);
      b.box('#2f6d63', 1.55, 0.5, 0.64, 0.1, 2.58, 0.12);
      b.box('#1c9a63', 1.55, 1.9, 0.645, 2.04, 0.13, 0.03);
      b.box('#1c7b5f', 1.55, 0.0, 1.2, 2.2, 0.03, 0.95);
      b.box('slate', 1.55, 3.28, 1.35, 3.8, 0.18, 1.8);
      b.box('ivory', 1.55, 3.26, 2.19, 3.86, 0.24, 0.12);
      b.box('fluorescent', 1.55, 3.23, 1.3, 3.2, 0.05, 0.12);
      for (const s of [-1, 1])
        b.rod('steel', [1.55 + s * 1.6, 3.95, 0.36], [1.55 + s * 1.6, 3.46, 2.12],
          0.03, 0.03, 5);

      // Round green-cross lightbox and 24-hour plaque on the right pier.
      b.rod('#14935d', [8.55, 2.55, 0.34], [8.55, 2.55, 0.46], 0.95, 0.95, 16);
      b.rod('ivory', [8.55, 2.55, 0.46], [8.55, 2.55, 0.51], 0.8, 0.8, 16);
      b.box(green, 8.55, 1.98, 0.54, 0.34, 1.14, 0.08);
      b.box(green, 8.55, 2.37, 0.54, 1.14, 0.36, 0.08);
      b.sign(8.55, 1.25, 0.48, 1.85, 0.55, 'شبانه‌روزی', 'OPEN 24 HOURS',
        '#0f5145', '#f7faef');

      // Two upper window rows with pale sills and alternating blinds.
      for (let row = 0; row < 2; row++) {
        const y = row ? 7.48 : 5.25;
        for (let i = 0; i < 6; i++) {
          const u = -8.0 + i * 3.2;
          b.box('#4d5b59', u, y - 0.08, 0.35, 2.84, 1.66, 0.14);
          b.box('#5c949b', u, y + 0.02, 0.43, 2.6, 1.46, 0.06);
          b.box('steel', u, y, 0.47, 0.07, 1.5, 0.05);
          b.box('steel', u, y + 0.69, 0.47, 2.6, 0.06, 0.05);
          b.box('#eef0e6', u, y - 0.17, 0.42, 2.98, 0.11, 0.32);
          if ((i + row) % 3 === 1)
            b.box('#d6e0d6', u, y + 0.8, 0.465, 2.54, 0.62, 0.03);
        }
      }
    },
  },
  {
    // 15R · 7349 m · 13E wall, 20 m wide, 6 m allowance, 72 m shell.
    // Eskan / Almas Eskan shopping POIs at 7345–7367 m. The 72 m frame is
    // modelled as a travertine mall podium with an articulated tower and
    // glazed escalator bay; the massing and crown are an original design.
    frame: '15R',
    pin: ['Valiasr · Eskan Shopping Centre', 'ولیعصر · مرکز خرید اسکان', 'shop',
      'Escalator showcase, fashion windows and Eskan tower above Mirdamad',
      'Eskan shopping centre mall Almas Eskan tower میرداماد مرکز خرید اسکان'],
    solids: [[0, 0.5, 19.92, 1.0]],
    draw(b) {
      const trav = '#c6aa80', cream = '#d9c09a', dark = '#3a2d22';
      // Podium shell, plinth, cornice and parapet.
      b.box(trav, 0, -0.06, 0.3, 19.9, 11.3, 0.6);
      b.box('#5e5246', 0, -0.04, 0.36, 19.92, 0.51, 0.72);
      b.box('ivory', 0, 10.74, 0.36, 19.94, 0.28, 0.72);
      b.box('#b39973', 0, 10.98, 0.24, 19.9, 0.24, 0.48);
      b.box('#8b6847', 0, 4.12, 0.68, 19.6, 1.22, 0.24);
      b.sign(0, 4.73, 0.81, 8.6, 1.05, 'مرکز خرید اسکان',
        'ESKAN SHOPPING CENTRE', '#123f3c', '#f8e5b9');
      for (const u of [-5.3, -5.62, -5.94, 5.3, 5.62, 5.94])
        b.box('bronze', u, 4.25, 0.81, 0.1, 0.96, 0.06);

      // Left showcase: framed glass with stepped plinths and homeware.
      b.box('#665749', -6.5, 0.45, 0.72, 5.56, 0.23, 0.34);
      b.box(dark, -6.5, 3.91, 0.74, 5.56, 0.19, 0.28);
      for (const u of [-9.28, -3.72])
        b.box(dark, u, 0.65, 0.74, 0.18, 3.3, 0.28);
      b.box('#2b5b60', -6.5, 0.66, 0.66, 5.3, 3.24, 0.12);
      b.box('goldLight', -6.5, 3.71, 0.78, 4.9, 0.06, 0.08);
      // Stepped plinths with vases, lamp and gift boxes.
      b.box('#d6c3a5', -8.2, 0.66, 0.8, 1.0, 0.55, 0.3);
      b.lathe('#1d7a7b', -8.2, 0.8, 1.21,
        [[0.12, 0], [0.18, 0.15], [0.15, 0.35], [0.07, 0.45],
          [0.06, 0.55], [0.11, 0.62]], 10);
      b.box('#e6d7ba', -7.86, 1.21, 0.79, 0.28, 0.32, 0.24);
      b.box('#b44c45', -7.86, 1.53, 0.79, 0.22, 0.16, 0.2);
      b.box('#d6c3a5', -6.6, 0.66, 0.8, 1.2, 0.85, 0.3);
      b.lathe('bronze', -6.75, 0.8, 1.51,
        [[0.16, 0], [0.1, 0.08], [0.06, 0.25], [0.05, 0.42]], 8);
      b.lathe('goldLight', -6.75, 0.8, 1.93, [[0.26, 0], [0.17, 0.32]], 10);
      b.box('#dfb25c', -6.25, 1.51, 0.79, 0.44, 0.28, 0.26);
      b.box('#2d7775', -6.27, 1.79, 0.79, 0.38, 0.2, 0.24);
      b.box('#d6c3a5', -4.95, 0.66, 0.8, 1.1, 0.65, 0.3);
      b.lathe('ivory', -5.15, 0.8, 1.31,
        [[0.1, 0], [0.16, 0.13], [0.12, 0.3], [0.055, 0.4], [0.09, 0.48]], 10);
      b.box('#b44c45', -4.7, 1.31, 0.79, 0.4, 0.26, 0.26);
      b.box('#e7c36b', -4.7, 1.57, 0.79, 0.32, 0.19, 0.22);
      for (const y of [1.78, 2.5]) {
        b.box('#c8b18d', -6.5, y, 0.75, 4.9, 0.05, 0.16);
        for (let j = 0; j < 6; j++)
          b.box(['#e9dfc6', '#b44c45', '#2d7775', '#dfb25c'][(j + (y > 2 ? 1 : 0)) % 4],
            -8.0 + j * 0.6, y + 0.05, 0.77, 0.3, 0.2 + (j % 3) * 0.06, 0.16);
      }
      b.box('bronze', -6.5, 0.72, 0.93, 0.09, 3.12, 0.1);

      // Right showcase: escalator flight and two dress forms.
      b.box('#665749', 5.35, 0.45, 0.72, 7.78, 0.23, 0.34);
      b.box(dark, 5.35, 3.91, 0.74, 7.78, 0.19, 0.28);
      for (const u of [1.5, 9.2])
        b.box(dark, u, 0.65, 0.74, 0.18, 3.3, 0.28);
      b.box('#2a575e', 5.35, 0.66, 0.66, 7.46, 3.24, 0.12);
      b.box('goldLight', 5.35, 3.71, 0.78, 7.0, 0.06, 0.08);
      // Twelve rising steps with handrail and balusters.
      for (let i = 0; i < 12; i++) {
        const u = 2.08 + i * 0.27, top = 0.66 + (i + 1) * 0.19;
        b.box('#d4cfc0', u, 0.66, 0.8, 0.29, top - 0.66, 0.24);
        b.box('#b6ad99', u, top - 0.035, 0.925, 0.29, 0.035, 0.03);
      }
      b.rod('steel', [2.0, 1.58, 0.92], [5.12, 3.78, 0.92], 0.045, 0.045, 6);
      b.rod('steel', [2.0, 1.15, 0.92], [5.12, 3.35, 0.92], 0.028, 0.028, 5);
      for (const i of [2, 5, 8, 11]) {
        const u = 2.08 + i * 0.27, top = 0.66 + (i + 1) * 0.19;
        b.rod('steel', [u, top, 0.92], [u, 1.58 + (u - 2.0) * 0.7, 0.92],
          0.022, 0.022, 4);
      }
      // Fashion plinth, two mannequins and small stacked accessories.
      b.box('#d9c7a7', 7.3, 0.66, 0.8, 2.7, 0.32, 0.32);
      for (const [u, key, h] of [[6.6, '#3d7b7b', 1], [8.0, '#c58a4b', 0.9]]) {
        b.rod('steel', [u, 0.98, 0.8], [u, 1.48, 0.8], 0.035, 0.035, 5);
        b.lathe(key, u, 0.8, 1.46,
          [[0.09, 0], [0.22 * h, 0.2], [0.18 * h, 0.55], [0.26 * h, 0.85],
            [0.16 * h, 1.02], [0.05, 1.08]], 10);
        b.ball('#e6c9a8', u, 2.64, 0.8, 0.13, 0.16, 0.13, 8);
        for (const s of [-1, 1])
          b.rod(key, [u + s * 0.2, 2.36, 0.8], [u + s * 0.25, 1.9, 0.8], 0.035, 0.03, 5);
      }
      b.box('#b44c45', 8.55, 0.98, 0.79, 0.3, 0.2, 0.22);
      b.box('#e7c36b', 8.55, 1.18, 0.79, 0.24, 0.17, 0.2);
      for (const u of [5.45, 7.35])
        b.box('bronze', u, 0.72, 0.93, 0.09, 3.12, 0.1);
      b.box('bronze', 5.35, 0.72, 0.93, 0.09, 3.12, 0.1);

      // Main entrance: posts, transom, glass doors, red mat and canopy.
      b.box('#234d4f', -1.2, 0.47, 0.68, 2.92, 3.15, 0.12);
      for (const s of [-1, 1]) {
        b.box('#5c999c', -1.2 + s * 0.56, 0.5, 0.77, 1.06, 2.58, 0.06);
        b.box('steel', -1.2 + s * 0.13, 1.1, 0.84, 0.05, 0.7, 0.08);
        b.box('#3c757b', -1.2 + s * 1.31, 0.5, 0.76, 0.34, 2.58, 0.06);
        b.box(dark, -1.2 + s * 1.55, 0.44, 0.72, 0.18, 3.36, 0.32);
      }
      b.box(dark, -1.2, 3.62, 0.72, 3.3, 0.18, 0.32);
      b.box('#3c757b', -1.2, 3.12, 0.75, 2.86, 0.46, 0.08);
      b.box('steel', -1.2, 0.5, 0.82, 0.1, 2.58, 0.1);
      b.box('#8c3d35', -1.2, 0.0, 1.55, 2.4, 0.025, 1.6);
      b.box('slate', -1.2, 3.8, 1.35, 4.6, 0.22, 1.8);
      b.box('ivory', -1.2, 3.78, 2.19, 4.66, 0.34, 0.16);
      b.box('fluorescent', -1.2, 3.76, 1.35, 3.6, 0.05, 0.12);
      b.sign(-1.2, 3.95, 2.28, 2.8, 0.4, 'ورودی اصلی', 'MAIN ENTRANCE',
        '#123f3c', '#f8e5b9');

      // Upper podium windows and piers.
      for (let row = 0; row < 2; row++) {
        const y = row ? 8.0 : 5.55;
        for (let i = 0; i < 5; i++) {
          const u = -7.7 + i * 3.85;
          b.box('#514336', u, y - 0.08, 0.66, 3.04, 1.76, 0.16);
          b.box('#3f6d74', u, y + 0.02, 0.75, 2.8, 1.56, 0.06);
          b.box('bronze', u, y, 0.79, 0.08, 1.6, 0.05);
          b.box('bronze', u, y + 0.75, 0.79, 2.8, 0.06, 0.05);
          b.box('#dcc49d', u, y - 0.17, 0.74, 3.14, 0.11, 0.32);
          if ((i + row) % 2 === 0)
            b.box('#c7d3c7', u, y + 0.88, 0.785, 2.74, 0.62, 0.03);
        }
      }
      for (const u of [-9.65, -5.78, -1.92, 1.92, 5.78, 9.65])
        b.box('#b69367', u, 5.36, 0.68, 0.16, 5.36, 0.22);

      // Tower shaft: sixteen floors of glazing, slip bands and balconies.
      b.box(trav, 0, 11.1, 0.48, 13.6, 50.7, 0.88);
      b.box('#b69166', -6.52, 11.18, 0.96, 0.52, 50.7, 0.32);
      b.box('#b69166', 6.52, 11.18, 0.96, 0.52, 50.7, 0.32);
      for (let i = 0; i < 16; i++) {
        const yb = 11.18 + i * 3.16;
        b.box('#2f5661', 0, yb + 0.28, 0.91, 11.7, 1.95, 0.1);
        b.box(cream, 0, yb, 0.94, 14.0, 0.28, 0.36);
        b.box('#b9966b', 0, yb + 2.23, 0.92, 12.7, 0.93, 0.24);
        for (const u of [-4.6, -1.55, 1.55, 4.6])
          b.box('bronze', u, yb + 0.26, 0.99, 0.09, 1.99, 0.08);
        b.box('bronze', 0, yb + 1.25, 0.99, 11.7, 0.055, 0.06);
        if (i % 2 === 0) {
          b.box(cream, 0, yb + 0.28, 1.22, 4.4, 0.14, 0.44);
          b.box('#5d98a0', 0, yb + 0.42, 1.42, 4.2, 0.68, 0.06);
          b.box('bronze', 0, yb + 1.08, 1.42, 4.3, 0.07, 0.1);
        }
      }

      // Stepped crown pavilion, open fins, sign and mast.
      const top = 11.18 + 16 * 3.16;
      b.box(cream, 0, top, 0.58, 14.3, 0.42, 1.1);
      b.box('#b9966a', 0, top + 0.42, 0.52, 10.2, 0.95, 0.96);
      b.box(trav, 0, top + 1.37, 0.52, 8.0, 3.6, 0.8);
      b.box('#2f5661', 0, top + 1.76, 0.94, 5.6, 1.4, 0.08);
      for (const u of [-1.8, 0, 1.8])
        b.box('bronze', u, top + 1.74, 0.99, 0.1, 1.44, 0.06);
      b.box('#123f3c', 0, top + 3.4, 0.95, 4.9, 1.3, 0.12);
      b.sign(0, top + 4.02, 1.02, 4.6, 1.15, 'اسکان', 'ESKAN',
        '#123f3c', '#f8e5b9');
      for (const u of [-4.85, -2.95, 2.95, 4.85])
        b.box('#b9966a', u, top + 1.37, 0.6, 0.5, 5.95, 0.48);
      b.box('#a5855d', 0, top + 5.49, 0.55, 4.0, 1.88, 0.7);
      b.box(cream, 0, top + 7.32, 0.55, 10.6, 0.45, 0.65);
      b.box('#b9966a', 0, top + 7.77, 0.55, 1.5, 0.55, 0.8);
      b.rod('steel', [0, top + 8.32, 0.55], [0, top + 9.78, 0.55], 0.13, 0.035, 6);
      b.ball('red', 0, top + 9.62, 0.55, 0.18, 0.18, 0.18, 6);
    },
  },
  {
    // 15W · 7475 m · 25W wall, 20 m wide, 6 m forecourt, 13 m shell.
    // K.N. Toosi geomatics faculty and mobile GIS lab POIs at 7472–7488 m.
    // Buff-brick studio frontage, glazed stair hall, geodetic relief panel,
    // campus stele and bronze theodolite are original additions.
    frame: '15W',
    pin: ['Valiasr · Geomatics Engineering Faculty', 'ولیعصر · دانشکده مهندسی نقشه‌برداری و ژئوماتیک', 'landmark',
      'Glazed stair hall, geodetic network relief and bronze theodolite',
      'KNTU K.N. Toosi geomatics surveying GIS faculty دانشگاه خواجه نصیرالدین طوسی نقشه برداری ژئوماتیک'],
    solids: [[0, 0.4, 19.9, 0.8], [0, 0.95, 3.9, 1.15],
      [-6.2, 2.2, 3.4, 0.82], [6.0, 3.0, 1.6, 1.6]],
    draw(b) {
      const buff = '#c7ac82', trim = '#decda9', dark = '#463f37';
      // Buff-brick frontage, plinth, frieze, cornice and edge pilasters.
      b.box(buff, 0, -0.05, 0.18, 19.9, 9.62, 0.36);
      b.box('#5f584e', 0, -0.04, 0.36, 19.9, 0.52, 0.72);
      b.box(trim, 0, 7.9, 0.35, 19.9, 1.65, 0.7);
      b.box('ivory', 0, 9.55, 0.34, 19.92, 0.22, 0.68);
      b.box('#b39b76', 0, 9.77, 0.22, 19.86, 0.18, 0.44);
      for (const s of [-1, 1])
        b.box('#b39468', s * 9.72, 0.48, 0.42, 0.42, 8.95, 0.56);
      b.sign(0, 8.72, 0.8, 9.3, 1.32, 'دانشکده مهندسی نقشه‌برداری و ژئوماتیک',
        'FACULTY OF GEOMATICS ENGINEERING', '#123c44', '#f9edcf');

      // Central glazed stair hall: brick piers, glass backing and frame.
      for (const s of [-1, 1])
        b.box('#a98258', s * 2.72, 0.48, 0.44, 0.74, 7.42, 0.62);
      b.box('#2c5a63', 0, 0.42, 0.47, 4.7, 7.3, 0.12);
      b.box('#7f6a53', 0, 3.06, 0.62, 4.72, 0.76, 0.24);
      b.sign(0, 3.44, 0.75, 2.75, 0.52, 'ورودی دانشکده', 'FACULTY ENTRANCE',
        '#123c44', '#f9edcf');
      // Ground floor doors, side lights and handles.
      b.box('#31474a', 0, 2.88, 0.6, 2.6, 0.14, 0.16);
      for (const s of [-1, 1]) {
        b.box('#5d979b', s * 0.58, 0.5, 0.6, 1.04, 2.36, 0.07);
        b.box('#3f757d', s * 1.78, 0.5, 0.58, 0.92, 2.36, 0.06);
        b.box('steel', s * 0.12, 1.18, 0.67, 0.045, 0.68, 0.07);
        b.box('#31474a', s * 1.22, 0.48, 0.61, 0.12, 2.45, 0.16);
        b.box('#31474a', s * 2.28, 0.48, 0.59, 0.1, 2.5, 0.14);
      }
      b.box('#31474a', 0, 0.5, 0.63, 0.09, 2.36, 0.14);
      // Upper glass zone transoms and vertical mullions.
      for (const u of [-1.55, 0, 1.55])
        b.box('#d4d2c5', u, 3.82, 0.6, 0.08, 3.82, 0.12);
      for (const y of [5.1, 6.36, 7.6])
        b.box('#cfcdc0', 0, y, 0.6, 4.7, 0.075, 0.11);
      // Zig-zag stair flights visible behind the glass.
      for (let i = 0; i < 8; i++) {
        const u = -1.4 + i * 0.385, y = 4.0 + i * 0.16;
        b.box('#ded7c5', u, y, 0.57, 0.38, 0.14, 0.11);
      }
      b.box('#d6cfbd', 1.7, 5.22, 0.57, 1.0, 0.14, 0.12);
      for (let i = 0; i < 8; i++) {
        const u = 1.4 - i * 0.385, y = 5.42 + i * 0.16;
        b.box('#ded7c5', u, y, 0.57, 0.38, 0.14, 0.11);
      }
      b.box('#d6cfbd', -1.7, 6.62, 0.57, 1.0, 0.14, 0.12);
      for (let i = 0; i < 5; i++) {
        const u = -1.4 + i * 0.42, y = 6.8 + i * 0.16;
        b.box('#ded7c5', u, y, 0.57, 0.38, 0.14, 0.11);
      }
      b.rod('steel', [-1.45, 4.82, 0.61], [1.42, 5.96, 0.61], 0.032, 0.032, 5);
      b.rod('steel', [1.45, 6.34, 0.61], [-1.42, 7.36, 0.61], 0.032, 0.032, 5);
      b.box('fluorescent', 0, 7.5, 0.56, 4.4, 0.04, 0.04);
      // Entrance steps.
      b.box('#cdc4ae', 0, -0.03, 0.96, 3.8, 0.18, 0.7);
      b.box('#dcd3bc', 0, 0.12, 0.74, 3.45, 0.23, 0.52);

      // Left wing: two rows of studio windows with brick infill fins.
      for (let r = 0; r < 2; r++) {
        const y = r ? 4.35 : 1.0, h = r ? 2.45 : 2.35;
        for (let c = 0; c < 2; c++) {
          const u = c ? -5.05 : -7.8;
          b.box(dark, u, y - 0.08, 0.39, 2.28, h + 0.16, 0.14);
          b.box('#3e737b', u, y + 0.02, 0.47, 2.06, h - 0.04, 0.06);
          b.box('#dedacb', u, y + 0.02, 0.52, 0.07, h - 0.06, 0.05);
          b.box('#dedacb', u, y + h / 2 - 0.03, 0.52, 2.06, 0.06, 0.05);
          b.box('#e3d4b1', u, y - 0.14, 0.48, 2.34, 0.12, 0.34);
          b.box('#b39367', u, y + h + 0.06, 0.44, 2.34, 0.12, 0.2);
          if ((c + r) % 2 === 0)
            b.box('#e4ddc9', u, y + h * 0.62, 0.505, 2.0, h * 0.33, 0.03);
        }
      }
      b.box('#ad855e', -6.42, 0.55, 0.43, 0.24, 7.25, 0.4);
      b.box('#d9c39d', -6.42, 3.72, 0.43, 6.35, 0.16, 0.42);

      // Right wing, upper geodetic network relief panel.
      b.box('#9f7f56', 6.35, 4.45, 0.45, 5.55, 2.55, 0.18);
      b.box('#123f48', 6.35, 4.56, 0.52, 5.22, 2.33, 0.08);
      const T1 = [4.35, 6.62], T2 = [6.05, 6.62], T3 = [7.95, 6.62];
      const M1 = [4.15, 5.68], M2 = [5.35, 5.68], M3 = [6.75, 5.68], M4 = [8.35, 5.68];
      const B1 = [4.75, 4.84], B2 = [6.25, 4.84], B3 = [7.75, 4.84];
      const nodes = [T1, T2, T3, M1, M2, M3, M4, B1, B2, B3];
      const edges = [[T1, T2], [T2, T3], [T1, M1], [T1, M2], [T2, M1],
        [T2, M2], [T2, M3], [T3, M2], [T3, M3], [T3, M4], [M1, M2],
        [M2, M3], [M3, M4], [M1, B1], [M2, B1], [M2, B2], [M3, B2],
        [M3, B3], [M4, B3], [B1, B2], [B2, B3]];
      for (const [a, c] of edges)
        b.rod('#d2af69', [a[0], a[1], 0.585], [c[0], c[1], 0.585], 0.022, 0.022, 4);
      for (const [u, y] of nodes)
        b.box('goldLight', u, y - 0.06, 0.585, 0.12, 0.12, 0.05);

      // Right wing ground floor GIS laboratory window with monitors.
      b.box(dark, 6.35, 0.9, 0.39, 5.43, 2.61, 0.14);
      b.box('#3d717a', 6.35, 1.0, 0.47, 5.05, 2.3, 0.06);
      for (const u of [4.65, 6.35, 8.05])
        b.box('#dedacb', u, 1.0, 0.52, 0.08, 2.3, 0.05);
      b.box('#dedacb', 6.35, 2.14, 0.52, 5.05, 0.06, 0.05);
      b.box('#e3d4b1', 6.35, 0.86, 0.48, 5.5, 0.12, 0.34);
      b.box('#cbb994', 6.35, 1.55, 0.525, 4.9, 0.1, 0.12);
      for (const u of [5.0, 6.35, 7.7]) {
        b.box('#3a4245', u, 1.65, 0.525, 0.12, 0.16, 0.08);
        b.box('#25373c', u, 1.8, 0.525, 0.82, 0.52, 0.07);
        b.box('#68c9d0', u, 1.86, 0.535, 0.66, 0.36, 0.04);
        b.box('#d9d6c9', u, 1.55, 0.54, 0.5, 0.04, 0.16);
      }
      b.sign(6.35, 3.84, 0.46, 3.0, 0.56, 'آزمایشگاه GIS', 'GIS LABORATORY',
        '#173f46', '#f9edcf');

      // Forecourt stele with the university plaque.
      b.box('#716a5e', -6.2, -0.02, 2.2, 3.3, 0.3, 0.72);
      b.box('#bba684', -6.2, 0.28, 2.2, 3.1, 1.28, 0.44);
      b.box('#8a7a63', -6.2, 1.56, 2.2, 3.24, 0.12, 0.56);
      b.sign(-6.2, 0.98, 2.43, 2.85, 0.82, 'دانشگاه خواجه نصیرالدین طوسی',
        'K.N. TOOSI UNIVERSITY OF TECHNOLOGY', '#3f2d20', '#f5deb0');
      b.disc('bronze', -6.2, 2.2, 1.68, 0.17, 0.17, 0.12, 10);

      // Forecourt bronze theodolite on a stepped stone pedestal.
      b.box('#887f70', 6.0, 0.0, 3.0, 1.5, 0.18, 1.5);
      b.box('#b3a58e', 6.0, 0.18, 3.0, 1.2, 0.68, 1.2);
      b.box('#d8cbb3', 6.0, 0.86, 3.0, 1.32, 0.1, 1.32);
      b.sign(6.0, 0.56, 3.61, 1.05, 0.32, 'ژئودزی', 'GEODESY',
        '#3f2d20', '#f5deb0');
      b.disc('slate', 6.0, 3.0, 0.96, 0.36, 0.36, 0.1, 12);
      b.disc('bronze', 6.0, 3.0, 1.06, 0.26, 0.26, 0.12, 12);
      for (const s of [-1, 1])
        b.box('bronze', 6.0 + s * 0.28, 1.18, 3.0, 0.14, 0.5, 0.28);
      b.rod('bronze', [5.35, 1.72, 3.0], [6.65, 1.72, 3.0], 0.155, 0.135, 10);
      b.rod('slate', [6.55, 1.72, 3.0], [6.78, 1.72, 3.0], 0.17, 0.17, 10);
      b.rod('slate', [5.22, 1.72, 3.0], [5.38, 1.72, 3.0], 0.085, 0.11, 8);
      b.rod('bronze', [6.28, 1.48, 3.12], [6.28, 1.48, 3.24], 0.25, 0.25, 14);
      b.rod('steel', [6.28, 1.48, 3.24], [6.28, 1.48, 3.28], 0.17, 0.17, 12);
      for (const [du, dy, w, h] of [[0, 0.1, 0.025, 0.2], [0, -0.1, 0.025, 0.2],
        [0.1, 0, 0.2, 0.025], [-0.1, 0, 0.2, 0.025]])
        b.box('#3d3a36', 6.28 + du, 1.48 + dy - h / 2, 3.3, w, h, 0.025);
      b.rod('bronze', [5.58, 1.48, 3.14], [5.58, 1.48, 3.25], 0.095, 0.075, 8);
      b.rod('bronze', [5.9, 1.87, 3.0], [6.1, 1.87, 3.0], 0.04, 0.04, 6);
    },
  },
];
