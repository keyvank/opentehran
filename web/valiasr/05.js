// Segment 05: uphill chainage 2.00–2.50 km. Mapped wall frames come from
// target/valiasr/frames.json (data/scene.pack); trades, offices and street
// names come from target/valiasr/05.txt (local search.gz). Shop interiors,
// signs and displays are original interpretations, not surveyed facades.
export default [
  {
    // 05C · 2,037 m, east 15E. Dr Mohammad Javad Mohseni Pharmacy (2,048 m)
    // and Salmas Turkish Kebab, Zartosht (2,054 m) sit on this east frontage.
    frame: '05C',
    pin: ['Valiasr · Salmas Turkish Kebab', 'ولیعصر · کباب ترکی سلماس', 'food',
      'A layered spit-roast cone beside the green-cross pharmacy on the east pavement.',
      'Salmas Zartosht doner kebab pharmacy Mohseni کباب ترکی سلماس زرتشت داروخانه محسنی'],
    eye: [0.8, 6.4], aim: [0, 2.3], pitch: 0.11,
    solids: [[0, 0.8, 19.7, 1.4], [5.0, 1.55, 8.9, 1.95], [7.8, 2.74, 1.4, 0.58]],
    draw(b) {
      const trim = 'stoneRose';
      // Masonry backing, brick upper storeys and tiled ground-floor piers.
      b.box('#c9b79d', 0, -0.05, 0.30, 19.8, 4.12, 0.32);
      b.box('bond', 0, 4.02, 0.42, 19.8, 5.46, 0.64);
      for (const u of [-9.55, 0, 9.55]) {
        const w = u === 0 ? 0.78 : 0.56;
        b.box('porcelain', u, 0.0, 0.60, w, 4.0, 0.55);
        b.box('#8f7962', u, 0.0, 0.62, w + 0.08, 0.34, 0.62);
      }
      b.box('ivory', 0, 3.98, 0.60, 20.0, 0.20, 0.96);
      b.box('#dcc7a6', 0, 3.12, 0.61, 19.6, 0.86, 0.28);
      b.box('ivory', 0, 9.42, 0.62, 20.0, 0.22, 1.0);
      b.box(trim, 0, 9.64, 0.55, 19.8, 0.27, 0.74);
      b.box('faience', 0, 4.20, 0.77, 19.2, 0.42, 0.055);
      for (const u of [-5.32, -1.78, 1.78, 5.32])
        b.box('faience', u, 5.04, 0.77, 0.32, 4.24, 0.05);

      // Upper sash windows in two storeys, stone surrounds and tile panels.
      for (const row of [0, 1])
        for (const u of [-7.1, -3.55, 0, 3.55, 7.1]) {
          const y = 5.02 + row * 2.36;
          b.box(trim, u, y, 0.76, 2.3, 1.86, 0.10);
          b.box('#203f47', u, y + 0.12, 0.83, 2.02, 1.62, 0.045);
          b.box('ivory', u, y + 0.78, 0.86, 2.02, 0.07, 0.055);
          b.box('ivory', u, y + 0.12, 0.86, 0.07, 1.62, 0.055);
          b.box('#173137', u - 0.52, y + 1.04, 0.86, 0.7, 0.05, 0.06);
          b.box('#173137', u + 0.52, y + 1.04, 0.86, 0.7, 0.05, 0.06);
          b.box('ivory', u, y - 0.13, 0.86, 2.52, 0.13, 0.26);
          b.box(trim, u, y + 1.88, 0.80, 2.48, 0.16, 0.22);
          b.box('ivory', u, y + 1.8, 0.86, 0.26, 0.3, 0.1);
        }
      for (const [u, y] of [[-5.3, 4.66], [1.78, 4.66], [5.32, 7.02]]) {
        b.box('steel', u, y, 0.90, 0.92, 0.38, 0.42);
        for (let j = 0; j < 3; j++) b.box('#5f6d71', u, y + 0.08 + j * 0.09, 1.115, 0.74, 0.03, 0.03);
      }
      // Pharmacy light box: green cross with a white luminous core.
      b.box('green', -8.95, 5.86, 0.81, 0.28, 1.0, 0.13);
      b.box('green', -8.95, 6.22, 0.81, 1.0, 0.28, 0.13);
      b.box('fluorescent', -8.95, 5.99, 0.875, 0.14, 0.74, 0.035);
      b.box('fluorescent', -8.95, 6.29, 0.875, 0.74, 0.14, 0.035);

      // ---- Left unit: Dr Mohseni Pharmacy --------------------------------
      b.box('#173a3c', -5.0, 0.08, 0.47, 8.6, 2.92, 0.08);
      // Wide display window with three shelves of bottles and jars.
      b.box('teal', -6.55, 2.72, 0.66, 4.4, 0.17, 0.32);
      b.box('teal', -6.55, 0.47, 0.66, 4.46, 0.14, 0.34);
      for (const u of [-8.67, -4.43]) b.box('teal', u, 0.48, 0.66, 0.16, 2.3, 0.32);
      b.box('teal', -6.55, 0.5, 0.675, 0.065, 2.22, 0.2);
      for (let s = 0; s < 3; s++) {
        const y = 0.72 + s * 0.62;
        b.box('#83715c', -6.55, y, 0.62, 3.72, 0.055, 0.22);
        for (let i = 0; i < 8; i++) {
          const u = -8.27 + i * 0.49;
          const c = ['#b97b36', 'ivory', 'jade', '#d8c8a4', 'azure', 'plum'][(i + s * 2) % 6];
          const h = 0.2 + 0.09 * ((i * 3 + s) % 3);
          b.box(c, u, y + 0.055, 0.64, 0.15, h, 0.13);
          b.box('#3b3934', u, y + 0.055 + h, 0.64, 0.1, 0.04, 0.1);
        }
      }
      b.lathe('#b97b36', -8.02, 0.64, 1.42, [[0.13, 0], [0.16, 0.07], [0.16, 0.34], [0.07, 0.4]], 8);
      b.lathe('jade', -5.05, 0.64, 1.42, [[0.13, 0], [0.16, 0.07], [0.16, 0.34], [0.07, 0.4]], 8);
      // Entrance door with teal frame, glazing and brass pull.
      for (const u of [-4.2, -2.7]) b.box('teal', u, 0.04, 0.62, 0.16, 2.64, 0.3);
      b.box('teal', -3.45, 2.66, 0.62, 1.66, 0.16, 0.3);
      b.box('#1a5a48', -3.45, 0.06, 0.61, 1.2, 2.44, 0.09);
      b.box('#2d716b', -3.45, 1.02, 0.67, 0.82, 1.22, 0.045);
      b.box('bronze', -3.45, 0.09, 0.67, 1.14, 0.32, 0.035);
      b.rod('bronze', [-2.95, 1.05, 0.735], [-2.95, 1.56, 0.735], 0.034, 0.034, 6);
      // Narrow window: pedestal with mortar and pestle.
      b.box('teal', -1.45, 2.72, 0.66, 1.64, 0.17, 0.32);
      b.box('teal', -1.45, 0.47, 0.66, 1.68, 0.14, 0.34);
      for (const u of [-2.2, -0.7]) b.box('teal', u, 0.48, 0.66, 0.16, 2.3, 0.32);
      b.box('teal', -1.45, 0.52, 0.64, 1.12, 0.88, 0.26);
      b.lathe('ivory', -1.45, 0.65, 1.42, [[0.14, 0], [0.2, 0.05], [0.24, 0.27],
        [0.25, 0.36], [0.19, 0.36], [0.12, 0.12], [0, 0.1]], 10);
      b.rod('stoneRose', [-1.56, 1.73, 0.65], [-1.27, 2.14, 0.62], 0.034, 0.045, 6);
      b.box('#3f6d65', -1.45, 0.62, 0.74, 0.28, 0.09, 0.06);
      b.sign(-5.15, 3.55, 0.78, 7.75, 0.78, 'داروخانه دکتر محمدجواد محسنی',
        'DR. M. J. MOHSENI PHARMACY', '#0d553a', '#f7f1d4');

      // ---- Right unit: Salmas Turkish Kebab ------------------------------
      b.box('#2a201c', 5.0, 0.08, 0.47, 8.6, 2.92, 0.08);
      b.box('faience', 5.4, 1.0, 0.535, 2.9, 2.0, 0.05);
      // Wood-fronted counter with brass diamonds.
      b.box('#5b3525', 5.0, -0.02, 2.12, 8.45, 1.04, 0.6);
      b.box('bronze', 5.0, 1.02, 2.12, 8.58, 0.10, 0.7);
      for (let i = 0; i < 6; i++) {
        const u = 1.0 + i * 1.55;
        b.box('#7a4631', u, 0.26, 2.43, 1.28, 0.56, 0.04);
        b.quad('honey', [u, 0.39, 2.454], [u + 0.15, 0.54, 2.454],
          [u, 0.69, 2.454], [u - 0.15, 0.54, 2.454]);
      }
      // Vertical doner rotisserie: steel heater panel, three glowing elements,
      // skewer, stacked meat cone and drip tray.
      b.box('steel', 5.4, 1.05, 1.05, 1.55, 2.15, 0.14);
      for (const u of [4.82, 5.4, 5.98])
        b.rod('red', [u, 1.18, 1.14], [u, 3.1, 1.14], 0.05, 0.05, 6);
      b.box('steel', 5.4, 1.12, 1.50, 0.95, 0.085, 0.84);
      b.rod('steel', [5.4, 1.12, 1.50], [5.4, 3.16, 1.50], 0.04, 0.04, 7);
      b.lathe('#a05030', 5.4, 1.50, 1.22, [[0.05, 0], [0.22, 0.12], [0.35, 0.5],
        [0.34, 0.96], [0.25, 1.38], [0.11, 1.68], [0.03, 1.78]], 12);
      b.box('steel', 5.4, 3.04, 1.50, 0.14, 0.13, 0.14);
      b.rod('steel', [5.4, 3.16, 1.50], [5.62, 3.16, 1.50], 0.032, 0.032, 6);
      b.box('umber', 5.62, 3.08, 1.50, 0.09, 0.16, 0.09);
      // Flatbread stacks, chopping board, tomato-pepper tray and till.
      b.disc('honey', 1.45, 2.06, 1.12, 0.27, 0.21, 0.17, 10);
      b.disc('honey', 1.74, 2.2, 1.12, 0.24, 0.19, 0.13, 10);
      b.box('earth', 2.68, 1.12, 2.05, 1.26, 0.05, 0.55);
      for (let i = 0; i < 4; i++)
        b.box('red', 2.28 + i * 0.14, 1.17, 1.96 + (i % 2) * 0.12, 0.12, 0.08, 0.1);
      b.rod('steel', [2.3, 1.22, 2.1], [3.0, 1.25, 2.26], 0.024, 0.024, 5);
      b.rod('umber', [3.0, 1.25, 2.26], [3.26, 1.26, 2.3], 0.043, 0.04, 6);
      b.box('steel', 3.85, 1.12, 2.08, 0.96, 0.045, 0.56);
      for (let i = 0; i < 4; i++)
        b.ball('red', 3.55 + i * 0.19, 1.25, 2.02 + (i % 2) * 0.12, 0.08, 0.08, 0.08, 6);
      for (let i = 0; i < 3; i++)
        b.rod('green', [3.48 + i * 0.24, 1.21, 2.24], [3.74 + i * 0.24, 1.25, 2.32], 0.044, 0.028, 5);
      b.box('slate', 8.62, 1.12, 2.05, 0.56, 0.38, 0.45);
      b.box('jade', 8.62, 1.47, 1.99, 0.32, 0.2, 0.05);
      b.box('ivory', 8.42, 1.2, 2.19, 0.07, 0.05, 0.05);
      b.box('lemon', 8.55, 1.2, 2.19, 0.07, 0.05, 0.05);
      b.box('red', 8.68, 1.2, 2.19, 0.07, 0.05, 0.05);
      // Striped sloping awning, valance, braces and three pendant lamps.
      for (let i = 0; i < 8; i++) {
        const u0 = 0.55 + i * 1.1125, u1 = u0 + 1.1125, key = i % 2 ? '#aa3325' : 'ivory';
        const p1 = [u0, 3.04, 0.72], p2 = [u1, 3.04, 0.72];
        const p3 = [u1, 2.62, 2.78], p4 = [u0, 2.62, 2.78];
        b.quad(key, p1, p2, p3, p4);
        b.quad(key, p4, p3, p2, p1);
        b.box(key, (u0 + u1) / 2, 2.4, 2.815, 1.112, 0.25, 0.055);
      }
      for (const u of [1.0, 5.0, 9.0])
        b.rod('steel', [u, 3.07, 0.62], [u, 2.66, 2.68], 0.034, 0.03, 6);
      for (const u of [2.2, 5.0, 7.8]) {
        b.rod('iron', [u, 2.82, 1.9], [u, 2.5, 1.9], 0.026, 0.026, 5);
        b.lathe('bronze', u, 1.9, 2.42, [[0.19, 0], [0.09, 0.11], [0.04, 0.17]], 8);
        b.ball('goldLight', u, 2.42, 1.9, 0.085, 0.085, 0.085, 6);
      }
      b.sign(5.15, 3.55, 0.78, 7.75, 0.78, 'کباب ترکی سلماس (زرتشت)',
        'SALMAS TURKISH KEBAB', '#7c231c', '#fff0cf');

      // Pavement menu board.
      b.box('umber', 7.8, 0.44, 2.74, 1.18, 1.58, 0.07);
      b.sign(7.8, 1.2, 2.785, 1.06, 1.4, 'کباب ترکی', 'TURKISH KEBAB', '#5b1a16', '#ffe3a8');
      for (const u of [7.27, 8.33]) b.box('iron', u, 0.0, 2.74, 0.12, 0.47, 0.5);
    },
  },
  {
    // 05G · 2,099 m, east 16E. Notary Office 1472 and Aramesh Gostaran
    // Brokerage (2,099 m, 12–13E) share this narrow east-side office block.
    frame: '05G',
    pin: ['Valiasr · Notary Office 1472', 'ولیعصر · دفتر اسناد رسمی ۱۴۷۲', 'landmark',
      'Bronze embossing seals, an open deed and a red wax seal under the 1472 lintel plaque.',
      'Notary public 1472 Aramesh Gostaran brokerage اسناد رسمی کارگزاری آرامش گستران'],
    eye: [0.5, 7.35], aim: [0, 1.4], pitch: 0.3,
    solids: [[0, 0.96, 8.7, 1.92]],
    draw(b) {
      const stone = '#cdbfa8', deep = '#132f3a', brass = 'bronze';
      // Slender stone tower with a recessed notary frontage and a glazed
      // brokerage stack above.
      b.box(stone, 0, -0.05, 0.44, 8.7, 14.6, 0.76);
      for (const s of [-1, 1]) {
        b.box('stoneRose', s * 4.22, 0.0, 0.72, 0.42, 14.55, 0.72);
        b.box('#8b7862', s * 4.22, 0.0, 0.75, 0.48, 0.42, 0.8);
      }
      b.box('#8c7a64', 0, 0.0, 0.78, 8.86, 0.42, 0.94);
      // Ground-floor window bays and central double door.
      for (const [c, w] of [[-2.62, 2.4], [2.4, 2.84]]) {
        b.box(deep, c, 0.52, 0.875, w - 0.06, 2.46, 0.05);
        b.box('#173c44', c, 3.02, 1.02, w + 0.2, 0.16, 0.3);
        b.box('stoneRose', c, 0.42, 1.06, w + 0.32, 0.14, 0.36);
        for (const s of [-1, 1]) b.box('#173c44', c + s * (w / 2 + 0.05), 0.5, 1.02, 0.14, 2.54, 0.3);
      }
      for (const u of [-1.02, 0.62]) b.box(deep, u, 0.04, 1.02, 0.2, 2.98, 0.42);
      b.box(deep, -0.2, 2.62, 1.02, 1.84, 0.42, 0.42);
      // Door leaves, glass panels, brass pulls and the stone step.
      for (const u of [-0.53, 0.13]) {
        b.box('#5c3a29', u, 0.10, 1.06, 0.63, 2.52, 0.07);
        b.box('#1b4a52', u, 1.2, 1.10, 0.43, 1.18, 0.035);
        b.box('bronze', u, 0.22, 1.105, 0.43, 0.56, 0.03);
      }
      for (const u of [-0.31, -0.09])
        b.rod('bronze', [u, 0.96, 1.15], [u, 1.46, 1.15], 0.03, 0.03, 6);
      b.box('#b8a992', -0.2, 0.0, 1.38, 2.0, 0.17, 0.6);
      b.sign(-0.2, 2.83, 1.245, 1.1, 0.3, '۱۴۷۲', '1472', '#0f2c32', '#f0d493');

      // Left window: three embossed seals on a shelf above rolled deeds.
      b.box('umber', -2.62, 0.78, 0.99, 2.24, 0.06, 0.24);
      b.box('umber', -2.62, 1.65, 0.99, 2.24, 0.07, 0.24);
      for (const [u, len] of [[-3.15, 0.7], [-2.32, 0.66]])
        b.rod('ivory', [u - len / 2, 0.92, 1.0], [u + len / 2, 0.92, 1.0], 0.075, 0.075, 7);
      b.box('red', -3.15, 0.845, 1.0, 0.055, 0.16, 0.165);
      b.box('red', -2.42, 0.85, 1.0, 0.055, 0.155, 0.16);
      for (let j = 0; j < 3; j++) {
        const u = -3.17 + j * 0.6, y = 2.1, r = 0.275;
        b.box('umber', u, 1.72, 0.99, 0.34, 0.1, 0.22);
        for (const [ring, key] of [[r, j === 1 ? 'honey' : brass], [r * 0.7, j === 1 ? brass : 'honey'], [r * 0.38, deep]]) {
          for (let k = 0; k < 12; k++) {
            const a = k * Math.PI / 6, t = a + Math.PI / 6;
            b.quad(key, [u, y, 1.02], [u + ring * Math.cos(a), y + ring * Math.sin(a), 1.02],
              [u + ring * Math.cos(t), y + ring * Math.sin(t), 1.02], [u, y, 1.02]);
          }
        }
        b.box('honey', u, y - 0.055, 1.0, 0.11, 0.11, 0.08);
        for (let k = 0; k < 4; k++) {
          const a = k * Math.PI / 2, t = a + Math.PI / 4;
          b.quad('honey', [u, y, 1.03], [u + 0.09 * Math.cos(a), y + 0.09 * Math.sin(a), 1.03],
            [u + 0.09 * Math.cos(t), y + 0.09 * Math.sin(t), 1.03], [u, y, 1.03]);
        }
      }

      // Right window: open deed on an easel, inkwell and fountain pen.
      b.box('stoneRose', 2.4, 0.94, 0.99, 2.55, 0.1, 0.32);
      const p1 = [1.18, 1.14, 1.2], p2 = [2.38, 1.14, 1.2], p3 = [2.38, 2.6, 1.06], p4 = [1.18, 2.6, 1.06];
      const q1 = [2.46, 1.14, 1.2], q2 = [3.66, 1.14, 1.2], q3 = [3.66, 2.6, 1.06], q4 = [2.46, 2.6, 1.06];
      b.quad('#6c2a21', [1.11, 1.08, 1.205], [2.41, 1.08, 1.205], [2.41, 2.67, 1.05], [1.11, 2.67, 1.05]);
      b.quad('#6c2a21', [2.43, 1.08, 1.205], [3.73, 1.08, 1.205], [3.73, 2.67, 1.05], [2.43, 2.67, 1.05]);
      b.quad('ivory', p1, p2, p3, p4);
      b.quad('ivory', q1, q2, q3, q4);
      for (const [a, d] of [[-0.03, 0.0], [1.14, 2.54]]) {
        b.rod('iron', [2.2 + a, 1.02, 1.14], [2.2 + a, 2.3 + d * 0.1, 1.0], 0.028, 0.026, 5);
        b.rod('iron', [2.6 - a, 1.02, 1.14], [2.6 - a, 2.3 + d * 0.1, 1.0], 0.028, 0.026, 5);
      }
      for (const [fa, ay, lineW] of [[true, 2.32, 0.9], [true, 2.12, 1.04], [true, 1.92, 0.78],
        [false, 2.32, 0.96], [false, 2.12, 1.04], [false, 1.92, 0.66], [false, 1.72, 0.96]]) {
        const uL = fa ? 1.32 : 2.6, uR = fa ? 2.24 : 3.5, y = ay;
        const vv = 1.203 - 0.0959 * (y - 1.14);
        b.quad('#6d6050', [uL, y - 0.022, vv], [uR, y - 0.022, vv],
          [uR, y + 0.022, vv - 0.0042], [uL, y + 0.022, vv - 0.01]);
      }
      b.rod('#1e4360', [2.76, 1.43, 1.176], [2.94, 1.56, 1.166], 0.018, 0.018, 4);
      b.rod('#1e4360', [2.94, 1.56, 1.166], [3.12, 1.4, 1.171], 0.018, 0.018, 4);
      b.rod('#1e4360', [3.12, 1.4, 1.171], [3.42, 1.52, 1.166], 0.018, 0.015, 4);
      // Red wax seal and ribbon on the left page.
      const sy = 1.36, sv = 1.181;
      for (let k = 0; k < 10; k++) {
        const a = k * Math.PI / 5, t = a + Math.PI / 5;
        b.quad('red', [1.62, sy, sv], [1.62 + 0.16 * Math.cos(a), sy + 0.16 * Math.sin(a), sv],
          [1.62 + 0.16 * Math.cos(t), sy + 0.16 * Math.sin(t), sv], [1.62, sy, sv]);
        b.quad('honey', [1.62, sy, sv + 0.004], [1.62 + 0.07 * Math.cos(a), sy + 0.07 * Math.sin(a), sv + 0.004],
          [1.62 + 0.07 * Math.cos(t), sy + 0.07 * Math.sin(t), sv + 0.004], [1.62, sy, sv + 0.004]);
      }
      b.quad('red', [1.56, 1.23, 1.198], [1.66, 1.23, 1.198], [1.62, 1.02, 1.205], [1.54, 1.02, 1.205]);
      b.quad('red', [1.69, 1.25, 1.198], [1.77, 1.25, 1.198], [1.84, 1.03, 1.205], [1.76, 1.03, 1.205]);
      b.lathe('cobalt', 3.36, 1.05, 1.04, [[0.16, 0], [0.18, 0.06], [0.16, 0.19],
        [0.09, 0.25], [0.11, 0.31]], 8);
      b.box('bronze', 3.36, 1.35, 1.05, 0.13, 0.04, 0.13);
      b.rod('cobalt', [2.52, 1.09, 1.12], [3.02, 1.09, 1.12], 0.044, 0.044, 7);
      b.rod('honey', [3.02, 1.09, 1.12], [3.2, 1.09, 1.12], 0.043, 0.012, 7);
      // Wall sconces on the outer pilasters.
      for (const s of [-1, 1]) {
        b.lathe('bronze', s * 3.98, 1.12, 2.55, [[0.12, 0], [0.07, 0.08], [0.17, 0.28]], 7);
        b.ball('goldLight', s * 3.98, 2.94, 1.12, 0.11, 0.15, 0.11, 6);
      }

      // Notary and brokerage sign bands.
      b.box('stoneRose', 0, 3.02, 1.0, 8.86, 0.96, 0.56);
      b.sign(0, 3.5, 1.29, 8.4, 0.82, 'دفتر اسناد رسمی ۱۴۷۲',
        'NOTARY PUBLIC OFFICE 1472', '#15363b', '#f6e4b4');
      b.box('ivory', 0, 3.96, 0.95, 8.9, 0.24, 0.64);
      b.box('slate', 0, 4.26, 0.88, 8.36, 0.9, 0.28);
      b.sign(0, 4.71, 1.03, 8.04, 0.8, 'کارگزاری آرامش گستران',
        'ARAMESH GOSTARAN BROKERAGE', '#142b3c', '#ffe7a3');

      // Three storeys of square windows between dark vertical fins.
      for (const y of [5.88, 8.58, 11.28])
        for (const u of [-2.72, 0, 2.72]) {
          b.box('ivory', u, y, 0.84, 2.34, 1.94, 0.12);
          b.box('#16394a', u, y + 0.1, 0.9, 2.04, 1.74, 0.05);
          b.box('slate', u, y + 0.1, 0.935, 0.07, 1.74, 0.045);
          b.box('slate', u, y + 1.06, 0.935, 2.04, 0.06, 0.045);
          b.box('#234f63', u - 0.52, y + 1.27, 0.93, 0.72, 0.045, 0.03);
          b.box('stoneRose', u, y - 0.13, 0.94, 2.66, 0.13, 0.3);
        }
      for (const s of [-1, 1])
        b.box('slate', s * 1.36, 5.5, 1.0, 0.22, 8.6, 0.45);
      for (const y of [8.06, 10.76]) {
        b.box('ivory', 0, y, 0.9, 8.5, 0.22, 0.2);
        b.box('#ab9880', 0, y + 0.04, 1.0, 8.28, 0.08, 0.03);
      }
      // Brokerage ticker ribbon with a faceted rising index line.
      b.box('slate', 0, 13.38, 0.86, 8.3, 0.68, 0.2);
      const trend = [[-3.75, 13.56], [-3.1, 13.76], [-2.5, 13.66], [-1.9, 13.88],
        [-1.3, 13.78], [-0.7, 13.94], [0, 13.82], [0.6, 13.98], [1.2, 13.86],
        [1.8, 13.92], [2.4, 13.74], [3.0, 13.84], [3.75, 13.7]];
      for (let i = 1; i < trend.length; i++)
        b.rod('jade', [trend[i - 1][0], trend[i - 1][1], 1.0], [trend[i][0], trend[i][1], 1.0], 0.04, 0.04, 5);
      for (const u of [-3.25, -1.55, 0.2, 1.95, 3.45])
        b.box(u > 0.5 ? 'red' : 'goldLight', u, 13.46, 0.985, 0.18, 0.12, 0.055);
      // Crown cornice, parapet, roof bulkhead and slim aerial.
      b.box('ivory', 0, 14.14, 0.92, 8.92, 0.24, 0.72);
      b.box(stone, 0, 14.38, 0.75, 8.74, 0.56, 0.66);
      b.box('stoneRose', 0, 14.94, 0.78, 8.88, 0.12, 0.72);
      b.box('#9e8f7c', -2.6, 15.06, 0.76, 1.7, 0.42, 0.9);
      b.box('steel', 2.7, 15.06, 0.76, 0.32, 0.2, 0.32);
      b.rod('steel', [2.7, 15.2, 0.76], [2.7, 15.86, 0.76], 0.035, 0.024, 6);
      b.rod('steel', [2.18, 15.66, 0.76], [3.22, 15.66, 0.76], 0.025, 0.025, 5);
      b.rod('steel', [2.38, 15.8, 0.76], [3.02, 15.8, 0.76], 0.025, 0.025, 5);
      b.ball('red', 2.7, 15.87, 0.76, 0.055, 0.055, 0.055, 6);
    },
  },
  {
    // 05O · 2,238 m, east 11E. Kachi Dates & Dried Fruit (2,229 m, 12E) is
    // represented by a brick-fronted shop with crated produce and a deep
    // timber awning; the shallow frame is only 3.5 m deep.
    frame: '05O',
    pin: ['Valiasr · Kachi Dried Fruit', 'ولیعصر · خرما و خشکبار کاچی', 'shop',
      'Bins of Mudaffi dates, figs, apricots, pistachios and nuts under a striped awning.',
      'Kachi dates dried fruit nuts figs pistachios saffron خرما خشکبار کاچی انجیر پسته زعفران'],
    eye: [0, 3.0], aim: [0, 1.9], pitch: 0.42,
    solids: [[0, 1.03, 19.7, 1.9]],
    draw(b) {
      const wood = '#5a3524', green = '#27584a';
      // Ground-floor backing and brick upper mass.
      b.box('#5a3c2c', 0, -0.05, 0.34, 19.8, 4.10, 0.36);
      b.box('bond', 0, 4.0, 0.44, 19.8, 11.55, 0.74);
      b.box('#2b1c17', 0, 0.10, 0.55, 19.0, 2.95, 0.06);
      // Shop piers with tiled capitals.
      for (const u of [-9.55, -3.3, 3.3, 9.55]) {
        b.box('porcelain', u, 0.0, 0.66, 0.56, 3.1, 0.6);
        b.box('stoneRose', u, 0.0, 0.67, 0.66, 0.42, 0.68);
        b.box('faience', u, 2.72, 0.68, 0.66, 0.34, 0.63);
      }
      for (const u of [-9.82, 9.82]) b.box('ivory', u, 0.0, 0.64, 0.34, 15.55, 0.5);
      // Timber lintel and sign band.
      b.box(wood, 0, 2.94, 0.68, 19.2, 0.18, 0.42);
      b.box('stoneRose', 0, 3.10, 0.66, 19.8, 0.92, 0.36);
      b.box('ivory', 0, 3.98, 0.72, 20.0, 0.23, 0.96);
      b.box('faience', 0, 4.28, 0.83, 19.3, 0.46, 0.06);
      b.sign(0, 3.56, 0.86, 15.4, 0.78, 'فروشگاه خرما و خشکبار کاچی',
        'KACHI DATES & DRIED FRUITS', '#5b2a18', '#ffe9b5');

      // Three shop bays: continuous counter, four crates of produce per bay.
      const products = [
        ['#38201a', '#4b2c20'], ['#5b3447', '#74455a'], ['#d78b36', '#e7a04d'], ['#8e9d4f', '#a6b365'],
        ['#2f1b15', '#43281e'], ['#64405a', '#7d506d'], ['#d39a48', '#e3b35e'], ['#7f9448', '#96aa57'],
        ['#3a2219', '#4d2e22'], ['orange', 'honey'], ['#5c3550', '#74456a'], ['#c89b6b', '#dab58a'],
      ];
      let pi = 0;
      for (const c of [-6.2, 0, 6.2]) {
        b.box('#4c2e20', c, 0.0, 1.52, 5.35, 0.82, 0.86);
        b.box(wood, c, 0.82, 1.52, 5.48, 0.08, 0.9);
        for (const o of [-1.98, -0.66, 0.66, 1.98]) {
          const u = c + o;
          // Counter front panel and crate.
          b.box('#6f462d', u, 0.14, 1.955, 1.12, 0.54, 0.03);
          b.box('earth', u, 0.90, 1.52, 1.12, 0.28, 0.64);
          b.box('#3f2418', u, 1.13, 1.845, 1.15, 0.07, 0.08);
          const [key, fleck] = products[pi++];
          b.disc(key, u, 1.52, 1.14, 0.47, 0.255, 0.19, 10);
          for (let j = 0; j < 3; j++)
            b.box(fleck, u + (j - 1) * 0.24, 1.3 + (j % 2) * 0.035, 1.46 + (j % 2) * 0.12,
              0.13, 0.06, 0.1);
        }
        // Rear shelves with jars and boxes of dried goods.
        for (const y of [1.72, 2.32]) b.box(wood, c, y, 0.72, 4.9, 0.06, 0.26);
        for (let j = 0; j < 3; j++) {
          const u = c - 1.5 + j * 1.5;
          const col = ['honey', 'red', 'leaf', 'orange', 'plum', 'earth'][(pi + j) % 6];
          b.lathe(col, u, 0.72, 2.38, [[0.17, 0], [0.2, 0.07], [0.2, 0.42], [0.11, 0.48]], 8);
          b.box('ivory', u, 2.84, 0.72, 0.24, 0.08, 0.24);
          b.box(j % 2 ? '#b87947' : '#d2b487', c - 1.6 + j * 1.6, 1.78, 0.72, 1.05, 0.36, 0.2);
          b.box('umber', c - 1.6 + j * 1.6, 1.92, 0.83, 0.58, 0.06, 0.03);
        }
      }
      // Product cards along the counter front.
      b.sign(-6.86, 0.61, 1.975, 0.98, 0.29, 'انجیر خشک', 'DRIED FIGS', '#fff1d3', '#5a2b18');
      b.sign(-5.54, 0.61, 1.975, 0.98, 0.29, 'زردآلو', 'DRIED APRICOTS', '#fff1d3', '#5a2b18');
      b.sign(0.66, 0.61, 1.975, 0.95, 0.29, 'آجیل', 'MIXED NUTS', '#fff1d3', '#5a2b18');
      b.sign(5.54, 0.61, 1.975, 1.02, 0.29, 'خرمای مضافتی', 'MUDDAFI DATES', '#fff1d3', '#5a2b18');

      // Striped sloping awning, valance, braces and hanging date bunches.
      for (let i = 0; i < 12; i++) {
        const u0 = -9.4 + i * 1.5667, u1 = u0 + 1.5667, key = i % 2 ? green : 'ivory';
        const p1 = [u0, 3.06, 0.82], p2 = [u1, 3.06, 0.82];
        const p3 = [u1, 2.66, 2.88], p4 = [u0, 2.66, 2.88];
        b.quad(key, p1, p2, p3, p4);
        b.quad(key, p4, p3, p2, p1);
        b.box(key, (u0 + u1) / 2, 2.43, 2.915, 1.566, 0.25, 0.055);
      }
      for (const u of [-8.8, 0, 8.8])
        b.rod('steel', [u, 3.08, 0.7], [u, 2.7, 2.78], 0.036, 0.03, 6);
      for (const u of [-5.8, 0, 5.8]) {
        b.rod('iron', [u, 2.84, 1.75], [u, 2.52, 1.75], 0.026, 0.026, 5);
        b.lathe('bronze', u, 1.75, 2.44, [[0.22, 0], [0.1, 0.12], [0.04, 0.19]], 8);
        b.ball('goldLight', u, 2.44, 1.75, 0.09, 0.09, 0.09, 6);
      }
      for (const [u, v] of [[-7.6, 2.05], [7.6, 2.05]]) {
        b.rod('earth', [u, 2.9, v], [u, 2.46, v], 0.025, 0.02, 5);
        for (let j = 0; j < 5; j++) {
          const a = j * 1.26, du = 0.12 * Math.cos(a), dv = 0.1 * Math.sin(a);
          b.ball('#3d241a', u + du, 2.34 - (j % 3) * 0.09, v + dv, 0.095, 0.19, 0.08, 6);
          b.rod('umber', [u, 2.46, v], [u + du, 2.34 - (j % 3) * 0.09 + 0.12, v + dv], 0.012, 0.01, 4);
        }
      }

      // Upper facade: three bays of timber lattice windows and tiled arches.
      for (const c of [-6.4, 0, 6.4]) {
        for (const y of [5.45, 8.65]) {
          b.box('stoneRose', c, y, 0.85, 3.8, 2.48, 0.12);
          b.box('#281d18', c, y + 0.12, 0.92, 3.4, 2.2, 0.05);
          b.box('ivory', c, y - 0.14, 0.96, 3.92, 0.14, 0.3);
          for (let j = -2; j <= 2; j++)
            b.box('umber', c + j * 0.56, y + 0.12, 0.96, 0.065, 2.2, 0.055);
          for (let j = 1; j <= 3; j++)
            b.box('umber', c, y + j * 0.55, 0.96, 3.4, 0.065, 0.055);
          b.box('faience', c, y + 2.34, 0.9, 3.8, 0.16, 0.08);
        }
        // Tiled arch panel with stepped brick-stone crown.
        b.box('faience', c, 11.95, 0.86, 2.35, 2.2, 0.08);
        b.box('stoneRose', c - 1.48, 11.35, 0.87, 0.38, 3.12, 0.17);
        b.box('stoneRose', c + 1.48, 11.35, 0.87, 0.38, 3.12, 0.17);
        b.box('stoneRose', c, 11.3, 0.87, 3.34, 0.32, 0.17);
        for (const [y, w, h] of [[14.42, 3.34, 0.3], [14.72, 2.35, 0.28],
          [15.0, 1.42, 0.26], [15.26, 0.72, 0.2]])
          b.box('stoneRose', c, y, 0.87, w, h, 0.17);
        b.box('honey', c, 12.25, 0.92, 0.42, 0.22, 0.08);
      }
      for (const u of [-3.2, 3.2])
        b.box('faience', u, 5.0, 0.84, 0.52, 10.1, 0.06);
      // Roof cornice and parapet, kept below the 16 m frame height.
      b.box('ivory', 0, 15.5, 0.62, 20.0, 0.24, 0.96);
      b.box('stoneRose', 0, 15.74, 0.52, 19.8, 0.22, 0.74);
    },
  },
  {
    // 05T · 2,379 m, east 15E. IRNA (Islamic Republic News Agency, 2,382 m,
    // 33E) is shown as an interpretive press-centre frontage: printing press,
    // newsroom window, satellite dishes and masthead. Not a surveyed facade.
    frame: '05T',
    pin: ['Valiasr · IRNA News Agency', 'ولیعصر · خبرگزاری جمهوری اسلامی', 'landmark',
      'A paper web threads three press rollers beside the newsroom map and twin roof dishes.',
      'IRNA Islamic Republic News Agency press newspaper خبرگزاری جمهوری اسلامی ایرنا چاپخانه اتاق خبر'],
    eye: [0.6, 6.5], aim: [0, 2.4], pitch: 0.3,
    solids: [[0, 1.0, 19.8, 2.0], [0.6, 1.85, 7.7, 1.5]],
    draw(b) {
      const stone = '#cfc9bc', blue = '#153f5c', dark = '#17333f';
      // Lower backdrops and upper institutional slab.
      b.box('#143544', -6.4, 0.08, 0.52, 5.3, 2.97, 0.08);
      b.box('#111f28', 0.6, 0.08, 0.52, 7.75, 2.97, 0.08);
      b.box('#142f3c', 7.05, 0.08, 0.52, 4.4, 2.97, 0.08);
      b.box(stone, 0, 4.6, 0.44, 19.8, 7.0, 0.76);
      // Ground piers with dark plinths and bronze reveals.
      for (const [u, w] of [[-9.5, 0.72], [-3.5, 0.6], [4.65, 0.5], [9.5, 0.72]]) {
        b.box(stone, u, 0.0, 0.68, w, 3.42, 0.6);
        b.box('#666d72', u, 0.0, 0.70, w + 0.14, 0.42, 0.7);
        b.box('bronze', u, 0.5, 0.985, 0.08, 2.85, 0.03);
      }
      // Entry sign band, belt cornice and upper sign crown.
      b.box('#d9d4c8', 0, 3.4, 0.62, 19.9, 1.02, 0.36);
      b.sign(0, 3.91, 0.81, 15.8, 0.82, 'خبرگزاری جمهوری اسلامی',
        'IRNA · ISLAMIC REPUBLIC NEWS AGENCY', '#123c5c', '#fff4d2');
      b.box('ivory', 0, 4.38, 0.62, 20.0, 0.24, 0.94);

      // ---- Left bay: glazed entrance and globe transom -------------------
      for (const u of [-8.7, -4.1]) b.box('steel', u, 0.16, 0.72, 0.15, 2.64, 0.3);
      for (const u of [-7.5, -5.3]) b.box('steel', u, 0.16, 0.72, 0.12, 2.5, 0.26);
      b.box('steel', -6.4, 2.6, 0.72, 4.76, 0.16, 0.3);
      for (const [u, w] of [[-8.1, 1.08], [-4.7, 1.08]])
        b.box('#2d6b7c', u, 0.18, 0.69, w, 2.4, 0.05);
      for (const u of [-6.93, -5.87]) {
        b.box('#347c8c', u, 0.18, 0.68, 1.1, 2.4, 0.055);
        b.box('bronze', u, 0.19, 0.72, 1.1, 0.22, 0.04);
        b.rod('steel', [u - 0.36, 1.12, 0.755], [u + 0.36, 1.12, 0.755], 0.032, 0.032, 6);
      }
      b.box('#2a6274', -6.4, 2.76, 0.68, 4.5, 0.25, 0.05);
      b.box(dark, -6.4, 3.02, 0.62, 5.1, 0.38, 0.32);
      // Globe emblem cut into the entrance transom.
      for (const [r, key, vv] of [[0.165, 'ivory', 0.79], [0.135, 'azure', 0.795]]) {
        for (let k = 0; k < 12; k++) {
          const a = k * Math.PI / 6, t = a + Math.PI / 6;
          b.quad(key, [-6.4, 3.21, vv], [-6.4 + r * Math.cos(a), 3.21 + r * Math.sin(a), vv],
            [-6.4 + r * Math.cos(t), 3.21 + r * Math.sin(t), vv], [-6.4, 3.21, vv]);
        }
      }
      b.box('jade', -6.46, 3.16, 0.805, 0.09, 0.07, 0.012);
      b.box('jade', -6.34, 3.23, 0.805, 0.08, 0.08, 0.012);
      b.box('jade', -6.49, 3.27, 0.805, 0.06, 0.04, 0.012);
      // Two stone steps up from the pavement.
      b.box('#c6c0b3', -6.4, 0.0, 1.38, 4.5, 0.15, 0.82);
      b.box('#b4afa3', -6.4, 0.0, 1.72, 4.9, 0.085, 0.5);
      // Transom sign for the press bay.
      b.box(dark, 0.6, 3.02, 0.62, 7.5, 0.38, 0.32);
      b.sign(0.6, 3.21, 0.79, 2.75, 0.33, 'چاپ روزنامه', 'NEWSPAPER PRESS', '#123c5c', '#fff4d2');

      // ---- Centre bay: three-roller newspaper press ----------------------
      for (const u of [-1.95, 3.15]) b.box('slate', u, 0.26, 1.42, 0.34, 2.55, 0.72);
      b.box('slate', 0.6, 2.72, 1.42, 5.44, 0.22, 0.72);
      b.box('slate', 0.6, 0.05, 1.42, 5.2, 0.38, 1.15);
      b.box('bronze', 0.6, 0.40, 1.42, 5.18, 0.06, 1.17);
      for (const [y, v, r, key] of [[2.33, 1.22, 0.33, 'steel'], [1.86, 1.76, 0.28, '#273b45'],
        [1.34, 1.40, 0.27, 'steel']]) {
        b.rod(key, [-1.62, y, v], [2.82, y, v], r, r, 10);
        b.rod('bronze', [-1.95, y, v], [3.15, y, v], 0.065, 0.065, 6);
      }
      // Continuous paper web around the rollers.
      b.quad('ivory', [-1.6, 1.86, 2.06], [2.8, 1.86, 2.06], [2.8, 2.58, 1.53], [-1.6, 2.58, 1.53]);
      b.quad('ivory', [-1.55, 1.3, 2.16], [2.75, 1.3, 2.16], [2.75, 1.73, 1.95], [-1.55, 1.73, 1.95]);
      b.quad('#e8dec7', [-1.55, 1.56, 1.82], [2.75, 1.56, 1.82], [2.75, 1.77, 1.9], [-1.55, 1.77, 1.9]);
      // Side drive crank and guard rail.
      b.rod('bronze', [3.32, 1.88, 1.62], [3.32, 1.88, 2.14], 0.05, 0.05, 6);
      b.ball('umber', 3.32, 1.88, 2.14, 0.095, 0.095, 0.095, 6);
      b.rod('steel', [-1.72, 0.85, 2.0], [3.0, 0.85, 2.0], 0.032, 0.032, 5);
      // Output table and a readable IRNA front page at left of the press.
      b.box('slate', -2.45, 0.94, 2.3, 1.48, 0.08, 0.55);
      for (const [u, v] of [[-3.08, 2.1], [-1.82, 2.1], [-3.08, 2.5], [-1.82, 2.5]])
        b.box('steel', u, 0.05, v, 0.09, 0.9, 0.09);
      for (let j = 0; j < 4; j++)
        b.box('ivory', -2.45, 1.02 + j * 0.028, 2.3, 1.18 - j * 0.03, 0.028, 0.43);
      b.box('ivory', -2.45, 1.16, 2.52, 1.22, 1.4, 0.04);
      b.sign(-2.45, 2.28, 2.555, 1.08, 0.36, 'ایرنا', 'IRNA', '#f8efd9', '#153247');
      b.box('#416f88', -2.65, 1.54, 2.545, 0.62, 0.42, 0.014);
      for (let j = 0; j < 4; j++) {
        b.box('#5c5b55', -2.12, 1.55 + j * 0.095, 2.545, 0.42, 0.04, 0.012);
        b.box('#5c5b55', -2.58, 1.28 + j * 0.075, 2.545, 0.82, 0.035, 0.012);
      }

      // ---- Right bay: newsroom desk and world map ------------------------
      b.box('umber', 7.05, 0.78, 1.28, 3.85, 0.12, 0.8);
      for (const [u, v] of [[5.3, 1.0], [8.8, 1.0], [5.3, 1.55], [8.8, 1.55]])
        b.box('steel', u, 0.05, v, 0.09, 0.73, 0.09);
      for (const u of [6.15, 7.35]) {
        b.box('slate', u, 0.9, 1.02, 0.26, 0.1, 0.2);
        b.box('slate', u, 1.0, 1.0, 0.1, 0.12, 0.1);
        b.box('slate', u, 1.05, 0.96, 0.95, 0.58, 0.09);
        b.box('#3197b0', u, 1.1, 1.01, 0.8, 0.44, 0.02);
        for (let j = 0; j < 3; j++)
          b.box('#eaf5ef', u - 0.08, 1.17 + j * 0.105, 1.027, 0.52 - (j % 2) * 0.12, 0.035, 0.012);
      }
      b.box('ivory', 7.95, 0.9, 1.48, 0.66, 0.035, 0.44);
      b.box('#3c4145', 6.75, 0.9, 1.5, 0.42, 0.05, 0.28);
      b.disc('red', 6.85, 1.45, 0.9, 0.075, 0.075, 0.13, 8);
      b.lathe('bronze', 5.55, 1.18, 0.9, [[0.13, 0], [0.07, 0.06], [0.035, 0.26]], 7);
      b.rod('steel', [5.55, 1.16, 1.18], [5.55, 1.5, 1.18], 0.026, 0.026, 5);
      b.lathe('bronze', 5.55, 1.18, 1.46, [[0.17, 0], [0.09, 0.11], [0.04, 0.17]], 8);
      b.ball('goldLight', 5.55, 1.48, 1.18, 0.075, 0.075, 0.075, 6);
      // Standing microphone on the desk edge.
      b.rod('steel', [8.55, 0.9, 1.22], [8.55, 1.5, 1.22], 0.028, 0.028, 6);
      b.box('slate', 8.55, 1.48, 1.22, 0.13, 0.22, 0.11);
      for (let j = 0; j < 3; j++)
        b.box('steel', 8.55, 1.52 + j * 0.055, 1.28, 0.1, 0.022, 0.02);
      // World map panel with gold correspondent links.
      b.box('#1d4d68', 7.05, 1.78, 0.6, 3.7, 1.05, 0.05);
      for (const [pts, key] of [
        [[[5.45, 2.2], [6.05, 2.52], [6.0, 2.62], [5.65, 2.4]], '#7eaa91'],
        [[[5.85, 1.95], [6.18, 1.94], [6.05, 2.18], [5.88, 2.12]], '#7eaa91'],
        [[[6.78, 2.25], [7.18, 2.36], [7.14, 2.55], [6.84, 2.46]], '#7eaa91'],
        [[[6.82, 1.9], [7.08, 1.92], [7.15, 2.2], [6.92, 2.22]], '#7eaa91'],
        [[[7.28, 2.2], [8.2, 2.28], [8.12, 2.66], [7.48, 2.62]], '#7eaa91'],
        [[[8.02, 2.02], [8.35, 2.05], [8.24, 2.16], [7.96, 2.12]], '#7eaa91'],
      ]) {
        b.quad(key, [pts[0][0], pts[0][1], 0.64], [pts[1][0], pts[1][1], 0.64],
          [pts[2][0], pts[2][1], 0.64], [pts[3][0], pts[3][1], 0.64]);
      }
      for (const [u, y] of [[6.05, 2.23], [6.96, 2.36], [7.62, 2.36], [7.75, 2.05], [8.38, 2.1]]) {
        b.box('goldLight', u, y, 0.66, 0.07, 0.07, 0.022);
      }
      for (const [a, d] of [[[6.05, 2.23], [6.96, 2.36]], [[6.96, 2.36], [7.62, 2.36]],
        [[7.62, 2.36], [7.75, 2.05]], [[6.96, 2.36], [8.38, 2.1]]])
        b.rod('goldLight', [a[0], a[1], 0.668], [d[0], d[1], 0.668], 0.015, 0.015, 4);
      // Newsroom transom sign and frame.
      for (const u of [4.9, 9.2]) b.box('steel', u, 0.08, 0.72, 0.12, 2.92, 0.3);
      b.box(dark, 7.05, 3.02, 0.62, 4.3, 0.38, 0.32);
      b.sign(7.05, 3.21, 0.79, 2.5, 0.33, 'اتاق خبر', 'NEWSROOM', '#123c5c', '#fff4d2');

      // Piers get small bronze wall lights.
      for (const u of [-9.5, -3.5, 4.65, 9.5]) {
        b.lathe('bronze', u, 1.06, 2.35, [[0.1, 0], [0.06, 0.07], [0.15, 0.24]], 6);
        b.ball('goldLight', u, 2.66, 1.06, 0.085, 0.11, 0.085, 6);
      }

      // ---- Upper ribbon glazing, fins and top sign -----------------------
      for (const y of [5.02, 7.62]) {
        b.box('#1c455b', 0, y, 0.87, 19.2, 1.8, 0.06);
        b.box('slate', 0, y + 0.88, 0.92, 19.2, 0.055, 0.055);
        b.box('#3d6b80', -4.6, y + 0.35, 0.905, 2.2, 0.12, 0.02);
        b.box('#3d6b80', 3.1, y + 1.1, 0.905, 2.8, 0.12, 0.02);
        b.box('#3d6b80', 7.0, y + 0.42, 0.905, 1.8, 0.1, 0.02);
      }
      b.box('#ddd7ca', 0, 6.82, 0.89, 19.35, 0.8, 0.1);
      b.box('bronze', 0, 7.12, 0.945, 19.25, 0.06, 0.03);
      b.box('ivory', 0, 9.42, 0.89, 19.35, 0.56, 0.1);
      b.box('bronze', 0, 9.64, 0.945, 19.25, 0.06, 0.03);
      for (const u of [-9.3, -6.2, -3.1, 0, 3.1, 6.2, 9.3]) {
        b.box('ivory', u, 4.86, 1.0, 0.34, 6.5, 0.46);
        b.box('bronze', u, 4.9, 1.235, 0.05, 6.42, 0.025);
      }
      b.box(blue, 0, 10.05, 0.86, 9.3, 1.22, 0.28);
      for (const y of [10.05, 11.21]) b.box('bronze', 0, y, 0.88, 9.44, 0.06, 0.32);
      for (const u of [-4.65, 4.65]) b.box('bronze', u, 10.05, 0.88, 0.06, 1.22, 0.32);
      b.sign(0, 10.66, 1.02, 8.8, 1.04, 'ایرنا', 'IRNA', blue, '#fff2cc');
      b.box('ivory', 0, 11.34, 0.62, 20.0, 0.28, 1.0);
      b.box(stone, 0, 11.62, 0.52, 19.8, 0.56, 0.8);
      b.box('ivory', 0, 12.16, 0.54, 19.95, 0.14, 0.92);

      // Twin satellite dishes on the roof: faceted bowls with feed arms.
      for (const [u0, r] of [[-6.8, 0.42], [6.8, 0.38]]) {
        const y0 = 12.52, v0 = 1.08, vr = v0 - 0.12, n = 10;
        b.box('steel', u0, 12.28, 0.95, 0.22, 0.28, 0.22);
        b.rod('steel', [u0, 12.3, 0.95], [u0, y0 - 0.05, 0.98], 0.06, 0.05, 6);
        for (let k = 0; k < n; k++) {
          const a = k * Math.PI * 2 / n, t = (k + 1) * Math.PI * 2 / n;
          const A = [u0 + r * Math.cos(a), y0 + r * Math.sin(a), v0];
          const B = [u0 + r * Math.cos(t), y0 + r * Math.sin(t), v0];
          const C = [u0 + 0.52 * r * Math.cos(t), y0 + 0.52 * r * Math.sin(t), v0 - 0.075];
          const D = [u0 + 0.52 * r * Math.cos(a), y0 + 0.52 * r * Math.sin(a), v0 - 0.075];
          b.quad('ivory', A, B, C, D);
          b.quad('#c9c4b7', D, C, [u0, y0, vr], [u0, y0, vr]);
        }
        b.rod('steel', [u0, y0 + 0.06, v0 - 0.08], [u0, y0 + 0.07, v0 + 0.52], 0.028, 0.028, 5);
        b.box('slate', u0 - 0.07, y0 + 0.02, v0 + 0.48, 0.14, 0.14, 0.12);
      }
    },
  },
  {
    // 05X · 2,458 m, east 11E. Yana Travel Agency (2,485 m, 20E) and
    // Rahafarin Accounting School (2,489 m, 18E) are east-side neighbours;
    // this 17 m frontage sits slightly downhill of their mapped points.
    frame: '05X',
    pin: ['Valiasr · Yana Travel Agency', 'ولیعصر · آژانس هواپیمایی یانا', 'shop',
      'A model airliner hangs beside a globe and suitcases, next door to an abacus and giant calculator.',
      'Yana travel agency flights Rahafarin accounting school آژانس هواپیمایی یانا رهافرین حسابداری'],
    eye: [0, 3.3], aim: [0, 1.4], pitch: 0.4,
    solids: [[0, 1.06, 16.8, 2.12]],
    draw(b) {
      const stone = '#d7c9b2', sky = '#125d86', green = '#1d4f55', blueFrame = '#184d68';
      // Masonry shell, ground backdrops and sign band.
      b.box(stone, 0, -0.05, 0.30, 16.9, 4.32, 0.36);
      b.box(stone, 0, 4.2, 0.42, 16.9, 8.0, 0.72);
      b.box('#10374f', -4.27, 0.10, 0.52, 7.55, 2.86, 0.08);
      b.box('#1c3344', 4.27, 0.10, 0.52, 7.55, 2.86, 0.08);
      for (const [u, w] of [[-8.22, 0.52], [0, 0.6], [8.22, 0.52]]) {
        b.box('#d2c3ab', u, 0.0, 0.68, w, 4.16, 0.6);
        b.box('#7a6b58', u, 0.0, 0.70, w + 0.04, 0.38, 0.7);
        b.box('bronze', u, 0.44, 0.985, 0.07, 3.55, 0.03);
      }
      b.box('stoneRose', 0, 3.13, 0.62, 16.9, 1.02, 0.34);
      b.sign(-4.25, 3.64, 0.80, 7.8, 0.8, 'آژانس هواپیمایی یانا',
        'YANA TRAVEL AGENCY', sky, '#fff7dd');
      b.sign(4.25, 3.64, 0.80, 7.8, 0.8, 'آموزشگاه حسابداری رهافرین',
        'RAHAFARIN ACCOUNTING SCHOOL', '#1e354b', '#fff2cf');
      b.box('ivory', 0, 4.12, 0.62, 17.0, 0.24, 0.94);

      // ---- Left shop: Yana Travel Agency --------------------------------
      // Window frame, sill and door.
      b.box('stoneRose', -4.925, 0.45, 0.68, 6.32, 0.13, 0.34);
      b.box(blueFrame, -4.925, 2.92, 0.66, 6.32, 0.14, 0.3);
      for (const u of [-8.02, -1.83]) b.box(blueFrame, u, 0.5, 0.66, 0.15, 2.56, 0.3);
      b.box('stoneRose', -4.925, 0.52, 1.15, 6.0, 0.06, 1.25);
      for (const u of [-1.86, -0.42]) b.box(blueFrame, u, 0.04, 0.66, 0.16, 2.96, 0.3);
      b.box(blueFrame, -1.14, 2.86, 0.66, 1.6, 0.16, 0.3);
      b.box('#2b6b82', -1.14, 0.12, 0.66, 1.08, 2.68, 0.08);
      b.box('bronze', -1.14, 0.14, 0.71, 1.04, 0.24, 0.035);
      b.box('#3f879b', -1.14, 1.62, 0.71, 0.86, 0.9, 0.025);
      b.rod('steel', [-0.72, 0.95, 0.745], [-0.72, 1.45, 0.745], 0.032, 0.032, 6);
      b.box('stoneRose', -1.14, 0.0, 1.02, 1.5, 0.1, 0.55);
      // Sky bands on the backdrop and the departures board.
      b.box('#1c4c67', -4.925, 1.55, 0.565, 5.9, 0.2, 0.015);
      b.box('#1c4c67', -5.6, 2.55, 0.565, 2.4, 0.13, 0.015);
      b.box('#0b2a3d', -4.9, 2.41, 0.6, 1.96, 0.44, 0.07);
      b.sign(-4.9, 2.63, 0.645, 1.8, 0.36, 'پروازها', 'DEPARTURES', '#0b2a3d', '#ffd97a');
      // Globe on a turned pedestal.
      b.lathe('bronze', -7.3, 1.15, 0.55, [[0.19, 0], [0.14, 0.08], [0.05, 0.14], [0.05, 0.23]], 7);
      b.ball('azure', -7.3, 1.08, 1.15, 0.34, 0.34, 0.34, 10);
      b.rod('honey', [-7.3, 1.08, 1.15], [-7.3, 1.08, 1.15], 0.01, 0.01, 4);
      // Suspended twin-engine airliner with swept wings and tail fin.
      b.rod('ivory', [-6.75, 2.06, 1.08], [-2.85, 2.06, 1.08], 0.16, 0.16, 10);
      b.rod('ivory', [-2.85, 2.06, 1.08], [-2.42, 2.06, 1.08], 0.16, 0.025, 10);
      b.rod('ivory', [-6.75, 2.06, 1.08], [-7.28, 2.12, 1.08], 0.16, 0.04, 10);
      b.quad('#17618b', [-7.12, 2.14, 1.16], [-6.35, 2.14, 1.16],
        [-6.72, 2.74, 1.16], [-7.02, 2.74, 1.16]);
      b.quad('#124a6d', [-7.12, 2.14, 1.1], [-7.02, 2.74, 1.1],
        [-6.72, 2.74, 1.1], [-6.35, 2.14, 1.1]);
      b.box('#17618b', -6.87, 2.72, 1.38, 0.06, 0.06, 0.24);
      b.rod('bronze', [-6.34, 2.15, 1.17], [-6.71, 2.73, 1.17], 0.024, 0.024, 5);
      b.rod('honey', [-6.76, 2.42, 1.175], [-6.76, 2.55, 1.175], 0.05, 0.05, 5);
      // Main wings and one visible engine nacelle.
      b.quad('ivory', [-4.4, 2.06, 1.1], [-5.1, 2.26, 1.82], [-5.72, 2.24, 1.82], [-5.35, 2.02, 1.1]);
      b.quad('#d8d2c3', [-5.35, 2.02, 1.1], [-5.72, 2.24, 1.82], [-5.1, 2.26, 1.82], [-4.4, 2.06, 1.1]);
      b.quad('ivory', [-4.4, 2.06, 1.1], [-5.35, 2.02, 1.02], [-5.55, 2.24, 0.63], [-5.05, 2.26, 0.63]);
      b.quad('#d8d2c3', [-5.05, 2.26, 0.63], [-5.55, 2.24, 0.63], [-5.35, 2.02, 1.02], [-4.4, 2.06, 1.1]);
      b.rod('steel', [-4.78, 1.91, 1.44], [-4.08, 1.91, 1.44], 0.125, 0.105, 8);
      b.rod('slate', [-4.8, 1.91, 1.44], [-4.72, 1.91, 1.44], 0.14, 0.14, 8);
      // Fleet stripe and cabin windows, then thin suspension wires.
      b.box('#17618b', -4.8, 2.01, 1.235, 2.8, 0.055, 0.02);
      for (let j = 0; j < 8; j++)
        b.box('#17313c', -6.05 + j * 0.37, 2.11, 1.235, 0.1, 0.075, 0.018);
      b.rod('steel', [-6.2, 2.9, 1.08], [-6.2, 2.22, 1.08], 0.014, 0.014, 4);
      b.rod('steel', [-3.5, 2.9, 1.08], [-3.5, 2.22, 1.08], 0.014, 0.014, 4);
      // Suitcases stacked on the display deck.
      b.box('teal', -3.05, 0.58, 1.06, 0.78, 0.52, 0.34);
      b.box('red', -2.95, 1.1, 1.04, 0.66, 0.4, 0.3);
      for (const u of [-3.28, -2.82]) b.box('#efe3c9', u, 0.59, 1.24, 0.055, 0.5, 0.02);
      for (const u of [-3.16, -2.74]) b.box('#efe3c9', u, 1.1, 1.2, 0.05, 0.39, 0.02);
      for (const [u, y] of [[-3.05, 1.1], [-2.95, 1.5]]) {
        b.rod('steel', [u - 0.16, y, 1.06], [u - 0.16, y + 0.14, 1.06], 0.022, 0.022, 5);
        b.rod('steel', [u + 0.16, y, 1.06], [u + 0.16, y + 0.14, 1.06], 0.022, 0.022, 5);
        b.rod('steel', [u - 0.16, y + 0.14, 1.06], [u + 0.16, y + 0.14, 1.06], 0.022, 0.022, 5);
      }

      // ---- Right shop: Rahafarin Accounting School ----------------------
      b.box('stoneRose', 4.9, 0.45, 0.68, 6.32, 0.13, 0.34);
      b.box(green, 4.9, 2.92, 0.66, 6.32, 0.14, 0.3);
      for (const u of [1.86, 7.98]) b.box(green, u, 0.5, 0.66, 0.15, 2.56, 0.3);
      b.box('stoneRose', 4.9, 0.52, 1.15, 6.0, 0.06, 1.25);
      for (const u of [0.42, 1.86]) b.box(green, u, 0.04, 0.66, 0.16, 2.96, 0.3);
      b.box(green, 1.14, 2.86, 0.66, 1.6, 0.16, 0.3);
      b.box('#2f6568', 1.14, 0.12, 0.66, 1.08, 2.68, 0.08);
      b.box('bronze', 1.14, 0.14, 0.71, 1.04, 0.24, 0.035);
      b.box('#3f879b', 1.14, 1.62, 0.71, 0.86, 0.9, 0.025);
      b.rod('steel', [1.56, 0.95, 0.745], [1.56, 1.45, 0.745], 0.032, 0.032, 6);
      b.box('stoneRose', 1.14, 0.0, 1.02, 1.5, 0.1, 0.55);
      // Wooden abacus: five rods and thirty coloured beads.
      for (const u of [2.34, 5.56]) b.box('#6b3f26', u, 0.58, 0.98, 0.17, 2.3, 0.28);
      b.box('#6b3f26', 3.95, 0.58, 0.98, 3.4, 0.16, 0.28);
      b.box('#6b3f26', 3.95, 2.72, 0.98, 3.4, 0.16, 0.28);
      const rows = [[0.98, 'red'], [1.32, 'honey'], [1.66, 'azure'], [2.0, 'honey'], [2.34, 'jade']];
      for (let r = 0; r < rows.length; r++) {
        const [y, key] = rows[r];
        b.rod('bronze', [2.42, y, 1.0], [5.48, y, 1.0], 0.026, 0.026, 5);
        for (let j = 0; j < 6; j++) {
          const u = 2.64 + (r % 2) * 0.05 + j * 0.46 + (j > 2 ? 0.14 : 0);
          b.rod(key, [u - 0.075, y, 1.0], [u + 0.075, y, 1.0], 0.095, 0.095, 7);
        }
      }
      // Oversized teaching calculator.
      b.box('#2e4048', 6.78, 0.58, 1.0, 1.3, 2.22, 0.28);
      b.box('#cfe3b4', 6.78, 2.34, 1.15, 1.06, 0.3, 0.03);
      for (const [u, w] of [[6.54, 0.14], [6.76, 0.24], [6.95, 0.1], [7.08, 0.18]])
        b.box('slate', u, 2.43, 1.17, w, 0.11, 0.015);
      for (let r = 0; r < 4; r++)
        for (let j = 0; j < 4; j++) {
          const u = 6.375 + j * 0.27;
          const key = j === 3 ? 'orange' : (r + j) % 3 ? 'ivory' : 'honey';
          b.box(key, u, 0.82 + r * 0.34, 1.16, 0.22, 0.22, 0.045);
        }
      // Ledger stack and pen on the display deck.
      b.box('red', 4.0, 0.58, 1.62, 0.86, 0.15, 0.48);
      b.box('jade', 3.97, 0.73, 1.62, 0.82, 0.14, 0.46);
      b.box('plum', 4.03, 0.87, 1.62, 0.78, 0.14, 0.44);
      b.box('ivory', 4.03, 0.89, 1.85, 0.72, 0.075, 0.03);
      b.rod('cobalt', [3.62, 1.03, 1.72], [4.24, 1.03, 1.64], 0.035, 0.035, 6);

      // Two striped awnings, braces and warm pendant lights.
      for (const [u0, keyA] of [[-8.35, sky], [0.12, green]]) {
        for (let i = 0; i < 8; i++) {
          const a = u0 + i * 1.0288, d = a + 1.0288, key = i % 2 ? 'ivory' : keyA;
          const p1 = [a, 3.08, 0.82], p2 = [d, 3.08, 0.82];
          const p3 = [d, 2.8, 2.55], p4 = [a, 2.8, 2.55];
          b.quad(key, p1, p2, p3, p4);
          b.quad(key, p4, p3, p2, p1);
          b.box(key, (a + d) / 2, 2.58, 2.585, 1.0288, 0.22, 0.055);
        }
      }
      for (const u of [-7.9, -0.5, 0.5, 7.9])
        b.rod('steel', [u, 3.1, 0.72], [u, 2.84, 2.48], 0.032, 0.028, 6);
      for (const [u, key] of [[-5.1, sky], [-2.5, sky], [2.5, green], [5.1, green]]) {
        b.rod('iron', [u, 2.86, 1.7], [u, 2.62, 1.7], 0.024, 0.024, 5);
        b.lathe(key === sky ? 'bronze' : 'iron', u, 1.7, 2.56, [[0.16, 0], [0.08, 0.1], [0.035, 0.15]], 7);
        b.ball('goldLight', u, 2.56, 1.7, 0.075, 0.075, 0.075, 6);
      }

      // ---- Upper facade: three storeys of windows and stone fins ---------
      for (const y of [5.1, 7.45, 9.8])
        for (const u of [-6.15, -2.05, 2.05, 6.15]) {
          b.box('ivory', u, y, 0.84, 3.05, 2.05, 0.12);
          b.box('#1c3f4d', u, y + 0.15, 0.91, 2.75, 1.75, 0.05);
          b.box('slate', u, y + 0.15, 0.945, 0.06, 1.75, 0.045);
          b.box('slate', u, y + 1.0, 0.945, 2.75, 0.055, 0.045);
          b.box('#2e6478', u - 0.62, y + 1.24, 0.93, 0.95, 0.055, 0.028);
          b.box('stoneRose', u, y - 0.13, 0.94, 3.15, 0.13, 0.3);
          b.box('ivory', u, y + 1.93, 1.03, 3.15, 0.12, 0.42);
          b.box('bronze', u, y + 1.965, 1.245, 3.13, 0.045, 0.025);
        }
      for (const u of [-4.1, 0, 4.1])
        b.box('stoneRose', u, 4.48, 0.82, 0.5, 7.62, 0.2);
      for (const u of [-8.25, 8.25])
        b.box('stoneRose', u, 4.2, 0.6, 0.4, 8.05, 0.86);
      for (const y of [6.98, 9.33]) b.box('ivory', 0, y, 0.86, 16.8, 0.26, 0.13);
      for (const [u, y] of [[-6.15, 4.57], [6.15, 4.57]]) {
        b.box('steel', u, y, 0.93, 1.15, 0.38, 0.42);
        for (let j = 0; j < 3; j++) b.box('#5f6d71', u, y + 0.08 + j * 0.09, 1.145, 0.92, 0.03, 0.03);
      }
      // Tiled frieze, crown cornice and parapet (under 13 m).
      b.box('faience', 0, 11.72, 0.855, 16.5, 0.3, 0.06);
      b.box('ivory', 0, 12.02, 0.62, 17.0, 0.26, 1.0);
      b.box(stone, 0, 12.28, 0.52, 16.9, 0.48, 0.8);
      b.box('stoneRose', 0, 12.74, 0.55, 17.0, 0.14, 0.9);
    },
  },
];
