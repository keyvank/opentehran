// Valiasr 12,000–12,500 m. OSM POIs from data/search.gz / target/valiasr/25.txt;
// frames from target/valiasr/frames.json. Signage and shop displays are
// original interpretations on the mapped walls, not surveyed elevations.
export default [
  {
    frame: '25A',
    pin: [
      'Valiasr · Saman Bank stone portal', 'ولیعصر · سردر سنگی بانک سامان', 'place',
      'Spot the bronze ATM alcove, hanging lanterns and the carved medallion on the parapet',
      'Saman Bank بانک سامان ATM خودپرداز Valiasr stone facade',
    ],
    eye: [0.7, 5.9], aim: [0, 1.1], pitch: 0.19,
    solids: [[0, 0.62, 6, 1.24], [0, 1.56, 3.9, 1.62], [-2.48, 1.28, 1.0, 2.14]],
    draw(b) {
      const stone = '#d8ccb6', sand = '#bca98c', deep = '#0e3d67';
      const ink = '#f9edcf', brass = '#d6af63';
      // Limestone front, rusticated base and deep bronze-blue portal.
      b.box(stone, 0, -0.06, 0.4, 5.96, 11.3, 0.72);
      b.box(sand, 0, 0, 0.78, 6.0, 1.02, 0.82);
      for (let i = 0; i < 4; i++) b.box('#a8957a', 0, 0.2 + i * 0.21, 1.2, 5.96, 0.035, 0.02);
      // Right-hand grilled window.
      b.box(sand, 2.36, 1.05, 0.85, 1.24, 0.18, 0.22);
      for (const s of [-1, 1]) b.box(sand, 2.36 + s * 0.52, 1.18, 0.84, 0.16, 3.02, 0.2);
      b.box(sand, 2.36, 4.05, 0.85, 1.22, 0.18, 0.24);
      b.box('#173842', 2.36, 4.23, 0.85, 1.0, 0.3, 0.16);
      b.box('#2d5d6b', 2.36, 1.28, 0.88, 0.78, 2.65, 0.05);
      for (let i = 0; i < 5; i++) b.box(brass, 2.06 + i * 0.15, 1.32, 0.92, 0.028, 2.58, 0.035);
      for (const y of [1.82, 2.42, 3.02]) b.box(brass, 2.36, y, 0.92, 0.82, 0.03, 0.04);
      // Upper storeys: three bays of shuttered windows with iron balconies.
      for (const sy of [5.85, 8.2]) {
        const wh = sy < 7 ? 1.65 : 1.45;
        for (const u of [-2.05, 0, 2.05]) {
          b.box(sand, u, sy - 0.1, 0.82, 1.08, wh + 0.2, 0.12);
          b.box('#244956', u, sy, 0.88, 0.82, wh, 0.06);
          b.box(brass, u, sy, 0.9, 0.045, wh, 0.04);
          b.box(brass, u, sy + wh * 0.5, 0.9, 0.78, 0.035, 0.045);
          b.box(brass, u, sy + wh - 0.03, 0.9, 0.84, 0.05, 0.045);
          b.box(sand, u, sy - 0.17, 0.86, 1.26, 0.12, 0.24);
          for (const s of [-1, 1]) b.box('#7b5b3e', u + s * 0.56, sy, 0.88, 0.16, wh, 0.07);
          if (sy < 7) {
            b.box(sand, u, 5.65, 1.12, 1.32, 0.12, 0.56);
            for (let i = -2; i <= 2; i++)
              b.rod('iron', [u + i * 0.26, 5.78, 1.38], [u + i * 0.26, 6.64, 1.38], 0.022, 0.022, 5);
            b.rod('iron', [u - 0.56, 6.65, 1.38], [u + 0.56, 6.65, 1.38], 0.03, 0.03, 5);
          }
        }
      }
      // Stone quoins, string course and dentil cornice.
      for (let i = 0; i < 10; i++) {
        const y = 5.45 + i * 0.47;
        for (const s of [-1, 1])
          b.box(i % 2 ? '#c9bba2' : sand, s * 2.83, y, 0.82, i % 2 ? 0.22 : 0.32, 0.3, 0.16);
      }
      b.box(sand, 0, 5.64, 0.52, 5.98, 0.12, 1.0);
      for (let i = 0; i < 17; i++)
        b.box(sand, -2.72 + i * 0.34, 9.88, 0.9, 0.18, 0.2, 0.16);
      b.box(stone, 0, 10.08, 0.55, 6.0, 0.2, 1.02);
      b.box(sand, 0, 10.28, 0.62, 6.0, 0.14, 1.12);
      b.box(stone, 0, 11.24, 0.5, 5.96, 0.62, 0.92);
      b.box(sand, 0, 11.86, 0.58, 5.96, 0.14, 1.06);
      b.box(stone, 0, 12.0, 0.5, 4.2, 0.45, 0.86);
      b.box(sand, 0, 12.45, 0.48, 3.0, 0.38, 0.78);
      b.box(stone, 0, 12.83, 0.46, 1.8, 0.34, 0.7);
      b.box(sand, 0, 13.17, 0.44, 1.0, 0.22, 0.62);
      // Entry recess, bronze doors and glazed transom.
      b.box('#123845', 0, 0.16, 0.82, 2.62, 4.04, 0.12);
      for (const s of [-1, 1]) {
        b.box(brass, s * 0.55, 0.16, 0.92, 0.98, 3.05, 0.08);
        b.box(deep, s * 0.55, 0.4, 0.965, 0.78, 1.72, 0.035);
        b.box('#2b5a66', s * 0.55, 0.52, 0.985, 0.62, 1.48, 0.02);
        b.box(deep, s * 0.55, 2.22, 0.965, 0.78, 0.8, 0.035);
        b.box(brass, s * 0.55, 2.44, 0.99, 0.66, 0.08, 0.025);
        b.rod(brass, [s * 0.16, 1.35, 1.03], [s * 0.16, 2.1, 1.03], 0.035, 0.035, 7);
      }
      b.box('#2a5a67', 0, 3.32, 0.92, 1.9, 0.66, 0.06);
      for (let i = -1; i <= 1; i++) b.box(brass, i * 0.62, 3.32, 0.96, 0.06, 0.66, 0.04);
      b.box(brass, 0, 3.62, 0.96, 1.9, 0.05, 0.04);
      // Portico piers, entablature and sign.
      for (const s of [-1, 1]) {
        const u = s * 1.68;
        b.box(sand, u, 0.16, 1.32, 0.78, 0.5, 1.12);
        b.box('#cfc2aa', u, 0.66, 1.3, 0.62, 3.12, 0.94);
        for (let i = -1; i <= 1; i++)
          b.box('#b3a48a', u + i * 0.17, 0.75, 1.78, 0.035, 2.9, 0.02);
        b.box(sand, u, 3.78, 1.32, 0.78, 0.26, 1.12);
        b.box(sand, u, 4.04, 1.34, 0.9, 0.14, 1.24);
      }
      b.box(sand, 0, 4.18, 1.24, 4.5, 0.22, 1.5);
      b.box(deep, 0, 4.4, 1.22, 4.32, 0.96, 1.4);
      b.box(brass, 0, 4.42, 1.94, 4.32, 0.045, 0.06);
      b.box(brass, 0, 5.29, 1.94, 4.32, 0.045, 0.06);
      b.box(sand, 0, 5.36, 1.28, 4.72, 0.14, 1.68);
      b.box(sand, 0, 5.5, 1.3, 4.88, 0.12, 1.8);
      b.sign(0, 4.87, 1.945, 4.1, 0.72, 'بانک سامان', 'SAMAN BANK', deep, ink);
      // Hanging pendants under the canopy and wall lanterns on the piers.
      for (const u of [-0.75, 0.75]) {
        b.rod(brass, [u, 4.18, 1.55], [u, 3.88, 1.55], 0.022, 0.022, 6);
        b.lathe(brass, u, 1.55, 3.62, [[0.12, 0], [0.17, 0.05], [0.15, 0.16], [0.05, 0.24], [0.025, 0.26]], 8);
        b.disc('goldLight', u, 1.55, 3.605, 0.08, 0.08, 0.02, 8);
      }
      for (const s of [-1, 1]) {
        const u = s * 1.68;
        b.rod(brass, [u, 3.45, 1.78], [u, 3.45, 2.04], 0.03, 0.03, 6);
        b.rod(brass, [u, 3.45, 2.04], [u, 3.34, 2.04], 0.018, 0.018, 5);
        b.lathe('bronze', u, 2.04, 3.0, [[0.07, 0], [0.15, 0.06], [0.16, 0.2], [0.11, 0.3], [0.04, 0.34]], 8);
        b.ball('goldLight', u, 3.15, 2.04, 0.07, 0.085, 0.07, 6);
      }
      // Folding steps up to the portico.
      b.box('#b9ad98', 0, 0, 1.55, 3.3, 0.16, 0.84);
      b.box('#a99c88', 0, 0, 2.13, 3.6, 0.08, 0.34);
      // Self-service ATM vestibule tucked into the left bay.
      b.box('#122f3a', -2.48, 0.35, 0.82, 0.94, 2.42, 0.12);
      b.box('#27545d', -2.48, 0.44, 0.89, 0.9, 2.2, 0.06);
      b.box('#8f8577', -2.48, 0, 1.35, 1.0, 0.14, 1.92);
      for (const u of [-2.94, -2.02]) b.box(brass, u, 0.14, 1.36, 0.07, 2.42, 1.98);
      b.box(deep, -2.48, 2.62, 1.34, 1.0, 0.18, 1.98);
      b.box(deep, -2.48, 2.48, 2.25, 1.0, 0.52, 0.12);
      b.box(brass, -2.48, 2.98, 2.24, 1.04, 0.07, 0.16);
      b.box('#7f8d8f', -2.48, 0.5, 1.12, 0.55, 1.2, 0.44);
      b.box('#1c2d33', -2.48, 1.32, 1.36, 0.48, 0.44, 0.08);
      b.box('#63d4c6', -2.48, 1.38, 1.41, 0.37, 0.24, 0.025);
      b.box('#304248', -2.48, 1.15, 1.36, 0.38, 0.14, 0.08);
      for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++)
        b.box(c === 1 ? 'goldLight' : 'ivory', -2.48 - 0.11 + c * 0.11, 1.18 + r * 0.035, 1.405, 0.04, 0.022, 0.02);
      b.box('#3f7a59', -2.48, 1.02, 1.35, 0.3, 0.045, 0.05);
      b.box(deep, -2.48, 1.72, 1.1, 0.62, 0.22, 0.5);
      b.box('fluorescent', -2.48, 1.68, 1.37, 0.5, 0.035, 0.04);
      b.sign(-2.48, 2.74, 2.315, 0.92, 0.34, 'خودپرداز', 'ATM', deep, ink);
      // Carved parapet medallion, eight rays and corner finials.
      b.rod(brass, [0, 12.55, 0.94], [0, 12.55, 1.04], 0.5, 0.5, 18);
      b.rod(deep, [0, 12.55, 1.04], [0, 12.55, 1.07], 0.41, 0.41, 18);
      b.rod(sand, [0, 12.55, 1.07], [0, 12.55, 1.1], 0.33, 0.33, 18);
      b.rod(brass, [0, 12.55, 1.1], [0, 12.55, 1.14], 0.16, 0.16, 12);
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4;
        b.rod(brass, [Math.cos(a) * 0.22, 12.55 + Math.sin(a) * 0.22, 1.11],
          [Math.cos(a) * 0.36, 12.55 + Math.sin(a) * 0.36, 1.11], 0.025, 0.025, 5);
      }
      for (const s of [-1, 1]) {
        b.box(sand, s * 2.78, 11.86, 0.5, 0.42, 0.55, 0.7);
        b.lathe(brass, s * 2.78, 0.5, 12.41, [[0.16, 0], [0.19, 0.1], [0.07, 0.32], [0, 0.46]], 8);
      }
    },
  },
  {
    frame: '25B',
    pin: [
      'Valiasr · Bidel coffee kiosk', 'ولیعصر · کیوسک قهوه بیدل', 'food',
      'Look for the striped awning, brass pastry case and three deep-green pendant lamps',
      'Cafe Bidel کافه بیدل espresso coffee قهوه باغ فردوس',
    ],
    eye: [0.4, 4.35], aim: [0, 1.05], pitch: 0.12,
    solids: [[0, 0.76, 5.92, 1.52]],
    draw(b) {
      const wood = '#6d452b', teal = '#194c47', cream = '#f2dfb2';
      const deep = '#143c39', brass = '#c9a05c', ink = '#f8e8bf';
      // Open-bay kiosk: teal back wall, tiled splashback and timber roof.
      b.box(teal, 0, 0, 0.32, 5.8, 2.6, 0.36);
      b.box('faience', 0, 1.12, 0.51, 5.5, 0.42, 0.05);
      b.box(wood, 0, 2.55, 0.78, 5.95, 0.5, 1.28);
      b.box('#2d211b', 0, 3.05, 0.78, 6.0, 0.08, 1.36);
      b.sign(0, 2.8, 1.44, 3.5, 0.42, 'کافه بیدل', 'CAFE BIDEL', deep, ink);
      for (const s of [-1, 1]) {
        b.box(wood, s * 2.84, 0, 1.18, 0.16, 2.58, 0.44);
        b.box(brass, s * 2.84, 0.08, 1.18, 0.18, 0.08, 0.46);
      }
      // Back-wall menu boards and narrow bottle shelf.
      b.sign(-1.2, 2.2, 0.537, 2.4, 0.46, 'منوی امروز', "TODAY'S MENU", '#38241d', ink);
      b.sign(1.45, 2.2, 0.537, 2.0, 0.42, 'قهوهٔ تازه', 'FRESH COFFEE', deep, ink);
      b.box(wood, -2.2, 1.56, 0.58, 1.05, 0.06, 0.28);
      for (const [u, c] of [[-2.55, '#a56a2e'], [-2.2, '#3f6b3f'], [-1.85, '#b34a58']]) {
        b.lathe(c, u, 0.6, 1.62, [[0.05, 0], [0.055, 0.16], [0.024, 0.22], [0.024, 0.27]], 6);
        b.disc('goldLight', u, 0.6, 1.89, 0.026, 0.026, 0.03, 6);
      }
      // Timber-fronted counter, stone top and brass foot rail.
      b.box('#38241d', 0, 0, 0.95, 5.5, 0.9, 0.78);
      b.box('#d7bc8f', 0, 0.9, 0.95, 5.66, 0.09, 0.88);
      for (let i = 0; i < 21; i++)
        b.box(i % 2 ? '#7c4f31' : '#6b4329', -2.5 + i * 0.25, 0.08, 1.35, 0.11, 0.78, 0.05);
      b.rod(brass, [-2.7, 0.16, 1.43], [2.7, 0.16, 1.43], 0.025, 0.025, 7);
      for (const u of [-2.3, 0, 2.3]) b.rod(brass, [u, 0.16, 1.34], [u, 0.16, 1.43], 0.02, 0.02, 5);
      // Two-group espresso machine with portafilters, gauges and cups.
      b.box('steel', -0.95, 0.99, 0.86, 1.12, 0.36, 0.48);
      b.box('#25383d', -0.95, 1.35, 0.72, 1.1, 0.3, 0.28);
      b.box('steel', -0.95, 1.65, 0.72, 1.12, 0.04, 0.3);
      b.box('#b8c5c5', -0.95, 1.39, 0.87, 0.92, 0.22, 0.035);
      for (const u of [-1.2, -0.72]) {
        b.rod('bronze', [u, 1.5, 0.89], [u, 1.5, 0.93], 0.065, 0.065, 10);
        b.rod('ivory', [u, 1.5, 0.93], [u, 1.5, 0.945], 0.05, 0.05, 10);
        b.rod('iron', [u, 1.5, 0.945], [u, 1.55, 0.955], 0.009, 0.006, 4);
      }
      for (const u of [-1.27, -0.63]) {
        b.rod('bronze', [u, 1.26, 1.09], [u, 1.26, 1.17], 0.095, 0.095, 10);
        b.rod('steel', [u, 1.26, 1.17], [u, 1.26, 1.2], 0.07, 0.06, 10);
        b.rod('umber', [u, 1.24, 1.18], [u, 1.13, 1.34], 0.024, 0.02, 6);
        b.rod('steel', [u, 1.19, 1.17], [u, 1.12, 1.2], 0.015, 0.012, 5);
      }
      b.rod('steel', [-0.38, 1.38, 1.02], [-0.32, 1.12, 1.22], 0.018, 0.014, 6);
      b.rod('steel', [-0.32, 1.12, 1.22], [-0.32, 1.02, 1.25], 0.014, 0.012, 5);
      b.box('metal', -0.95, 0.99, 1.16, 1.05, 0.06, 0.2);
      for (let i = 0; i < 6; i++) b.box('#4e5d5c', -1.38 + i * 0.17, 1.05, 1.16, 0.07, 0.012, 0.16);
      for (const u of [-1.28, -0.98, -0.68])
        b.lathe('ivory', u, 0.75, 1.69, [[0.045, 0], [0.06, 0.02], [0.07, 0.12], [0.055, 0.13]], 7);
      // Burr grinder with a dark bean hopper.
      b.box('#2b3436', 0.35, 0.99, 0.86, 0.3, 0.44, 0.34);
      b.box('steel', 0.35, 1.43, 0.86, 0.34, 0.06, 0.38);
      b.lathe('#583721', 0.35, 0.86, 1.47, [[0.11, 0], [0.16, 0.2], [0.12, 0.34], [0, 0.37]], 8);
      b.box('steel', 0.35, 1.15, 1.04, 0.16, 0.08, 0.1);
      b.box(brass, 0.35, 1.03, 1.035, 0.07, 0.05, 0.045);
      // Stacked takeaway cups.
      for (let i = 0; i < 3; i++) b.disc('ivory', 0.88, 0.72, 0.99 + i * 0.09, 0.07, 0.07, 0.085, 10);
      // Brass-framed pastry case with croissants, cakes and macarons.
      b.box(wood, 1.9, 0.99, 1.02, 1.3, 0.07, 0.62);
      for (const u of [1.28, 2.52]) for (const v of [0.74, 1.3])
        b.rod(brass, [u, 1.06, v], [u, 1.9, v], 0.018, 0.018, 6);
      b.box(brass, 1.9, 1.88, 1.02, 1.32, 0.05, 0.62);
      b.box('#a9d0cc', 1.9, 1.43, 1.02, 1.2, 0.025, 0.52);
      b.box('#93c4c0', 1.29, 1.06, 1.02, 0.015, 0.82, 0.56);
      b.box('#93c4c0', 2.51, 1.06, 1.02, 0.015, 0.82, 0.56);
      b.rod('#d69a50', [1.44, 1.13, 1.0], [1.68, 1.13, 1.0], 0.058, 0.048, 6);
      b.rod('#d69a50', [1.78, 1.13, 1.05], [2.0, 1.13, 1.05], 0.058, 0.048, 6);
      b.disc('#f3d7b0', 1.58, 1.0, 1.07, 0.12, 0.12, 0.11, 10);
      b.disc('rose', 1.58, 1.0, 1.18, 0.12, 0.12, 0.025, 10);
      b.disc('#c88b55', 2.18, 1.02, 1.06, 0.13, 0.13, 0.09, 10);
      b.disc('ivory', 2.18, 1.02, 1.15, 0.09, 0.09, 0.02, 10);
      for (const [u, c] of [[1.6, 'rose'], [1.9, 'leaf'], [2.2, 'lemon']]) {
        b.disc(c, u, 1.02, 1.46, 0.055, 0.055, 0.04, 8);
        b.disc('ivory', u, 1.02, 1.5, 0.055, 0.055, 0.035, 8);
        b.disc(c, u, 1.02, 1.535, 0.055, 0.055, 0.035, 8);
      }
      // Three deep-green pendant lamps.
      for (const u of [-1.7, 0, 1.7]) {
        b.rod('iron', [u, 2.55, 1.02], [u, 2.24, 1.02], 0.02, 0.02, 6);
        b.lathe('#1b4b45', u, 1.02, 2.02, [[0.21, 0], [0.225, 0.04], [0.09, 0.18], [0.03, 0.22]], 10);
        b.disc('goldLight', u, 1.02, 1.99, 0.17, 0.17, 0.025, 10);
      }
      // Striped awning, scalloped valance and a row of tiny bulbs.
      for (let i = 0; i < 10; i++) {
        const u0 = -2.95 + i * 0.59, u1 = u0 + 0.59;
        const c = i % 2 ? '#f1ddb0' : '#1c5650';
        b.quad(c, [u0, 2.55, 1.42], [u1, 2.55, 1.42], [u1, 2.26, 2.16], [u0, 2.26, 2.16]);
        b.quad(c, [u0, 2.26, 2.16], [u1, 2.26, 2.16], [u1, 2.09, 2.16], [u0, 2.09, 2.16]);
        b.lathe('goldLight', -2.4 + i * 0.53, 2.18, 2.0, [[0.035, 0], [0.045, 0.04], [0, 0.08]], 6);
      }
      b.rod('iron', [-2.9, 2.04, 2.14], [2.9, 2.04, 2.14], 0.012, 0.012, 5);
      b.rod(brass, [-2.84, 2.26, 2.16], [-2.84, 2.56, 1.44], 0.022, 0.022, 6);
      b.rod(brass, [2.84, 2.26, 2.16], [2.84, 2.56, 1.44], 0.022, 0.022, 6);
    },
  },
  {
    frame: '25F',
    pin: [
      'Valiasr · Mehr Iran brick iwan', 'ولیعصر · ایوان آجری مهر ایران', 'place',
      'Find the pointed brick arches, turquoise tile band and tiled ATM bay',
      'Mehr Iran Bank قرض الحسنه بانک مهر ایران Bagh-e Ferdows ATM',
    ],
    eye: [1.4, 7.2], aim: [0, 2.4], pitch: 0.2,
    solids: [[0, 0.62, 14.9, 1.24], [0, 1.55, 6.4, 2.25]],
    draw(b) {
      const stone = '#c9bda7', tile = '#1e8a86', blue = '#255f86';
      const gold = '#d8b25f', ink = '#f7e8bf', deep = '#0f3f56';
      const archPts = (w, y, rise, n = 8) => {
        const c = (rise * rise - w * w) / (2 * w), R = c + w;
        const end = Math.atan2(rise, -c), pts = [];
        for (let i = 0; i <= n; i++) {
          const t = Math.PI + (end - Math.PI) * i / n;
          pts.push([c + R * Math.cos(t), y + R * Math.sin(t)]);
        }
        return pts;
      };
      const archRing = (u, y, v, w, rise, r, key, n = 8) => {
        const pts = archPts(w, y, rise, n);
        for (let i = 0; i < n; i++) {
          const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
          b.rod(key, [u + x0, y0, v], [u + x1, y1, v], r, r, 6);
          b.rod(key, [u - x0, y0, v], [u - x1, y1, v], r, r, 6);
        }
      };
      const spandrel = (u, y, v, w, rise, key, n = 8) => {
        const pts = archPts(w, y, rise, n), A = [u - w, y + rise, v];
        for (let j = 0; j < n; j += 2) {
          const p0 = pts[j], p1 = pts[j + 1], p2 = pts[Math.min(j + 2, n)];
          b.quad(key, A, [u + p0[0], p0[1], v], [u + p1[0], p1[1], v], [u + p2[0], p2[1], v]);
          b.quad(key, A, [u - p2[0], p2[1], v], [u - p1[0], p1[1], v], [u - p0[0], p0[1], v]);
        }
      };
      // Brick mass, stone plinth and turquoise tile band across the wings.
      b.box('brick', 0, -0.08, 0.45, 14.8, 8.5, 0.9);
      b.box(stone, 0, 0, 0.62, 14.9, 0.82, 1.04);
      for (const s of [-1, 1]) {
        for (let i = 0; i < 8; i++) {
          const u = s * (3.42 + i * 0.5);
          b.box(i % 3 === 0 ? blue : i % 3 === 1 ? tile : '#e8d8b5', u, 4.08, 0.95, 0.42, 0.36, 0.06);
          b.box(gold, u, 3.99, 0.97, 0.12, 0.07, 0.05);
        }
        for (let i = 0; i < 8; i++) {
          const u = s * (3.5 + i * 0.53);
          b.box('brick', u, 8.54, 0.5, 0.34, 0.34, 0.7);
          b.box(stone, u, 8.88, 0.5, 0.4, 0.08, 0.76);
        }
      }
      // Pointed side windows with geometric muntins and tiled arches.
      const sideWindow = u => {
        const w = 0.86, ys = 2.32, rise = 1.39;
        b.box(stone, u, 0.68, 0.92, 2.04, 0.15, 0.34);
        for (const s of [-1, 1]) b.box(stone, u + s * (w + 0.13), 0.78, 0.94, 0.16, 2.96, 0.2);
        b.box('#214a52', u, 0.84, 0.82, 2 * w, 2.86, 0.08);
        spandrel(u, ys, 0.89, w, rise, '#9b573a');
        archRing(u, ys, 1.02, w, rise, 0.085, tile);
        b.box(stone, u, ys - 0.08, 0.98, 0.22, 0.16, 0.24);
        b.box(stone, u, 3.58, 0.99, 0.2, 0.22, 0.24);
        b.box('bronze', u, 0.88, 0.92, 0.055, 1.44, 0.04);
        for (const y of [1.3, 1.75]) b.box('bronze', u, y, 0.92, 1.66, 0.05, 0.04);
        const pts = archPts(w, ys, rise, 8);
        for (const i of [2, 4, 6]) {
          const [x, y] = pts[i];
          b.rod('bronze', [u, ys, 0.92], [u + x, y, 0.92], 0.02, 0.02, 5);
          b.rod('bronze', [u, ys, 0.92], [u - x, y, 0.92], 0.02, 0.02, 5);
        }
      };
      for (const u of [-6.42, -3.92, 3.92]) sideWindow(u);
      // ATM bay in the right-hand arch.
      {
        const u = 6.42, w = 0.86, ys = 2.32, rise = 1.39;
        b.box(stone, u, 0.68, 0.92, 2.04, 0.15, 0.34);
        for (const s of [-1, 1]) b.box(stone, u + s * (w + 0.13), 0.78, 0.94, 0.16, 2.96, 0.2);
        b.box('#214a52', u, 0.84, 0.82, 2 * w, 2.86, 0.08);
        spandrel(u, ys, 0.89, w, rise, '#9b573a');
        archRing(u, ys, 1.02, w, rise, 0.085, tile);
        b.box(stone, u, ys - 0.08, 0.98, 0.22, 0.16, 0.24);
        b.box(stone, u, 3.58, 0.99, 0.2, 0.22, 0.24);
        b.box('#2a5e64', u, 0.98, 0.84, 1.5, 2.48, 0.06);
        b.box('fluorescent', u, 3.36, 0.9, 1.0, 0.055, 0.05);
        b.box('#7e8e90', u, 0.86, 1.02, 0.62, 1.35, 0.4);
        b.box('#1a2c32', u, 1.6, 1.23, 0.5, 0.4, 0.08);
        b.box('#61d4c8', u, 1.66, 1.275, 0.38, 0.24, 0.025);
        b.box('#27383d', u, 1.33, 1.23, 0.42, 0.16, 0.08);
        for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++)
          b.box(c === 1 ? 'goldLight' : 'ivory', u - 0.12 + c * 0.12, 1.36 + r * 0.04, 1.275, 0.045, 0.025, 0.02);
        b.box('#3f7a59', u, 1.22, 1.24, 0.3, 0.045, 0.04);
        b.sign(u, 3.07, 1.0, 1.24, 0.29, 'خودپرداز', 'ATM', deep, ink);
      }
      // Upper-storey grille windows.
      for (const u of [-6.42, -3.92, 3.92, 6.42]) {
        b.box(stone, u, 4.84, 0.9, 1.88, 1.86, 0.16);
        b.box('#1d414b', u, 4.96, 0.93, 1.55, 1.62, 0.08);
        for (let i = -1; i <= 1; i++) b.box('bronze', u + i * 0.48, 4.98, 0.97, 0.045, 1.58, 0.04);
        for (let i = 0; i < 3; i++) b.box('bronze', u, 5.28 + i * 0.44, 0.97, 1.52, 0.045, 0.04);
        b.box(stone, u, 6.66, 0.94, 2.05, 0.13, 0.28);
        b.box(stone, u, 4.7, 0.94, 2.05, 0.12, 0.28);
      }
      // Cornice and merlons on the flanking wings.
      b.box(stone, 0, 8.16, 0.6, 14.88, 0.24, 1.12);
      b.box(stone, 0, 8.4, 0.54, 14.8, 0.14, 1.04);
      // Central brick iwan: tiled towers, pointed arch and bronze doors.
      for (const s of [-1, 1]) {
        const u = s * 2.45;
        b.box(stone, u, 0, 1.35, 1.08, 1.05, 1.82);
        b.box('brick', u, 1.05, 1.35, 0.98, 7.65, 1.7);
        b.box('faience', u, 1.18, 2.21, 0.42, 5.45, 0.04);
        for (const d of [-1, 1]) b.box('bronze', u + d * 0.24, 1.18, 2.22, 0.05, 5.45, 0.05);
        b.box('faience', u, 7.78, 2.21, 0.42, 0.8, 0.04);
        b.box(stone, u, 8.7, 1.35, 1.16, 0.2, 1.86);
        b.box(stone, u, 8.9, 1.35, 0.88, 0.24, 1.55);
        b.box(stone, u, 9.14, 1.35, 0.6, 0.22, 1.24);
        b.lathe(tile, u, 1.35, 9.36, [[0.26, 0], [0.28, 0.08], [0.12, 0.34], [0, 0.48]], 8);
        b.rod(gold, [u, 9.84, 1.35], [u, 10.25, 1.35], 0.035, 0.015, 6);
      }
      b.box('brick', 0, 5.95, 2.05, 3.95, 2.75, 0.22);
      b.box('#14343b', 0, 0.16, 0.82, 3.9, 5.8, 0.12);
      spandrel(0, 2.9, 2.04, 1.86, 3.05, 'brick');
      archRing(0, 2.9, 2.15, 1.86, 3.05, 0.12, 'bronze');
      for (const s of [-1, 1]) b.box(stone, s * 1.86, 2.76, 2.14, 0.3, 0.24, 0.3);
      b.box(stone, 0, 5.8, 2.16, 0.28, 0.34, 0.22);
      // Portal floor, step and doors.
      b.box(stone, 0, 0, 1.52, 3.88, 0.15, 1.36);
      b.box('#ab9f8c', 0, 0, 2.42, 4.4, 0.08, 0.48);
      b.box(deep, 0, 0.16, 0.95, 3.1, 3.55, 0.1);
      for (const s of [-1, 1]) {
        b.box('#164249', s * 0.72, 0.22, 1.02, 1.36, 2.58, 0.07);
        b.box('#34727b', s * 0.72, 0.58, 1.06, 0.98, 1.55, 0.025);
        b.box('bronze', s * 1.39, 0.22, 1.05, 0.06, 2.62, 0.05);
        b.box('bronze', s * 0.06, 0.22, 1.06, 0.06, 2.62, 0.05);
        b.rod(gold, [s * 0.17, 1.28, 1.1], [s * 0.17, 2.05, 1.1], 0.03, 0.03, 7);
      }
      b.box('bronze', 0, 2.42, 1.06, 2.78, 0.07, 0.05);
      b.box('#2c646c', 0, 2.86, 0.99, 2.7, 0.62, 0.05);
      for (let i = -1; i <= 1; i++) b.box('bronze', i * 0.66, 2.86, 1.02, 0.05, 0.62, 0.04);
      b.box(deep, 0, 3.62, 1.0, 2.4, 0.42, 0.1);
      b.sign(0, 3.83, 1.06, 2.1, 0.33, 'خدمات بانکی', 'BANKING SERVICES', deep, ink);
      // Tile medallion in the arch head and one hanging brass lantern.
      b.rod('bronze', [0, 4.65, 0.9], [0, 4.65, 0.98], 0.42, 0.42, 16);
      b.rod('ivory', [0, 4.65, 0.98], [0, 4.65, 1.02], 0.32, 0.32, 16);
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4;
        const c = [tile, gold, blue, '#e8d8b5'][i % 4];
        b.rod(c, [Math.cos(a) * 0.22, 4.65 + Math.sin(a) * 0.22, 1.02],
          [Math.cos(a) * 0.22, 4.65 + Math.sin(a) * 0.22, 1.055], 0.062, 0.062, 6);
      }
      b.rod('goldLight', [0, 4.65, 1.02], [0, 4.65, 1.065], 0.1, 0.1, 8);
      b.rod('bronze', [0, 5.92, 1.55], [0, 4.95, 1.55], 0.025, 0.025, 6);
      b.lathe(gold, 0, 1.55, 4.35, [[0.06, 0], [0.2, 0.1], [0.24, 0.32], [0.12, 0.5], [0.05, 0.6]], 8);
      b.ball('goldLight', 0, 4.6, 1.55, 0.09, 0.11, 0.09, 6);
      // Main fascia sign spanning the two towers.
      b.box(deep, 0, 6.72, 2.23, 6.2, 0.96, 0.18);
      b.box(gold, 0, 6.75, 2.31, 6.22, 0.045, 0.06);
      b.box(gold, 0, 7.61, 2.31, 6.22, 0.045, 0.06);
      b.sign(0, 7.2, 2.325, 5.9, 0.78, 'بانک قرض‌الحسنه مهر ایران', 'MEHR IRAN QARZ AL-HASANEH BANK', deep, ink);
    },
  },
  {
    frame: '25Q',
    pin: [
      'Valiasr · Kamal-ol-Molk art school', 'ولیعصر · هنرستان کمال‌الملک', 'place',
      'Study the painter’s palette in the pediment and two student easels outside',
      'Kamal-ol-Molk هنرستان هنرهای تجسمی نقاشی palette easel',
    ],
    eye: [0.4, 4.0], aim: [0, 2.0], pitch: 0.24,
    solids: [
      [0, 0.65, 19.5, 1.3], [0, 0.86, 6.6, 1.72], [0, 2.08, 5.5, 1.3],
      [-7.62, 2.12, 1.0, 1.0], [7.62, 2.12, 1.0, 1.0],
    ],
    draw(b) {
      const cream = '#eadcbd', stone = '#c8b99e', teal = '#175e5c';
      const blue = '#255e86', wood = '#5a3323', ink = '#fbf0d5', brass = '#d6b069';
      const archPts = (w, y, rise, n = 8) => {
        const c = (rise * rise - w * w) / (2 * w), R = c + w;
        const end = Math.atan2(rise, -c), pts = [];
        for (let i = 0; i <= n; i++) {
          const t = Math.PI + (end - Math.PI) * i / n;
          pts.push([c + R * Math.cos(t), y + R * Math.sin(t)]);
        }
        return pts;
      };
      const archRing = (u, y, v, w, rise, r, key, n = 8) => {
        const pts = archPts(w, y, rise, n);
        for (let i = 0; i < n; i++) {
          const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
          b.rod(key, [u + x0, y0, v], [u + x1, y1, v], r, r, 6);
          b.rod(key, [u - x0, y0, v], [u - x1, y1, v], r, r, 6);
        }
      };
      const spandrel = (u, y, v, w, rise, key, n = 8) => {
        const pts = archPts(w, y, rise, n), A = [u - w, y + rise, v];
        for (let j = 0; j < n; j += 2) {
          const p0 = pts[j], p1 = pts[j + 1], p2 = pts[Math.min(j + 2, n)];
          b.quad(key, A, [u + p0[0], p0[1], v], [u + p1[0], p1[1], v], [u + p2[0], p2[1], v]);
          b.quad(key, A, [u - p2[0], p2[1], v], [u - p1[0], p1[1], v], [u - p0[0], p0[1], v]);
        }
      };
      // Long brick school range on a stone plinth.
      b.box('brick', 0, -0.08, 0.56, 19.4, 7.02, 1.0);
      b.box(stone, 0, 0, 0.68, 19.5, 0.95, 1.24);
      // Tile frieze across both wings.
      for (const s of [-1, 1]) {
        for (let i = 0; i < 8; i++) {
          const u = s * (3.55 + i * 0.78);
          const c = [blue, teal, '#e7d7b2', brass][i % 4];
          b.box(c, u, 4.46, 1.1, 0.58, 0.36, 0.06);
        }
      }
      // Six tall arched studio windows with fan muntins.
      for (const u of [-8.8, -6.45, -4.1, 4.1, 6.45, 8.8]) {
        const w = 0.6, ys = 3.1, rise = 0.95;
        b.box(stone, u, 0.98, 1.1, 1.6, 0.18, 0.28);
        for (const s of [-1, 1]) b.box(stone, u + s * 0.69, 1.08, 1.0, 0.16, 2.12, 0.2);
        b.box('#234651', u, 1.15, 0.88, 1.2, 2.9, 0.08);
        spandrel(u, ys, 0.94, w, rise, 'brick');
        archRing(u, ys, 1.04, w, rise, 0.095, cream);
        b.box(stone, u, ys - 0.08, 1.05, 0.22, 0.16, 0.22);
        b.box(stone, u, 3.92, 1.05, 0.18, 0.22, 0.2);
        b.box(wood, u, 1.16, 0.94, 0.055, 1.94, 0.04);
        for (const y of [1.7, 2.4]) b.box(wood, u, y, 0.94, 1.16, 0.05, 0.04);
        const pts = archPts(w, ys, rise, 8);
        for (const i of [3, 5, 7]) {
          const [x, y] = pts[i];
          b.rod('bronze', [u, ys, 0.94], [u + x, y, 0.94], 0.02, 0.02, 5);
          b.rod('bronze', [u, ys, 0.94], [u - x, y, 0.94], 0.02, 0.02, 5);
        }
      }
      // Upper rectangular studio windows.
      for (const u of [-8.8, -6.45, -4.1, 4.1, 6.45, 8.8]) {
        b.box(stone, u, 5.05, 1.0, 1.46, 1.38, 0.16);
        b.box('#244652', u, 5.16, 1.04, 1.16, 1.2, 0.07);
        b.box(wood, u, 5.16, 1.08, 0.05, 1.2, 0.04);
        b.box('bronze', u, 5.73, 1.08, 1.16, 0.04, 0.04);
        b.box(stone, u, 4.97, 1.02, 1.6, 0.12, 0.24);
        b.box(stone, u, 6.42, 1.02, 1.62, 0.12, 0.24);
      }
      // Cornice, brick parapet and merlons.
      b.box(stone, 0, 6.94, 0.66, 19.5, 0.24, 1.2);
      b.box('brick', 0, 7.18, 0.55, 19.4, 0.62, 1.06);
      b.box(stone, 0, 7.8, 0.66, 19.56, 0.14, 1.16);
      for (const s of [-1, 1]) for (let i = 0; i < 8; i++) {
        const u = s * (3.55 + i * 0.82);
        b.box('brick', u, 7.94, 0.5, 0.34, 0.36, 0.88);
        b.box(stone, u, 8.3, 0.5, 0.42, 0.09, 0.96);
      }
      // Central pavilion, stone base and pilasters.
      b.box('brick', 0, -0.08, 1.05, 6.4, 6.43, 0.95);
      b.box(stone, 0, 0, 1.12, 6.62, 0.98, 1.2);
      for (const s of [-1, 1]) {
        const u = s * 2.82;
        b.box(stone, u, 0.98, 1.56, 0.42, 4.4, 0.22);
        b.box(stone, u, 0.98, 1.58, 0.58, 0.32, 0.3);
        b.box(stone, u, 5.1, 1.58, 0.56, 0.24, 0.3);
        b.box(teal, u, 1.5, 1.68, 0.16, 3.3, 0.035);
      }
      // Dark portal recess with pointed arch, wooden doors and fanlight.
      b.box('#173b42', 0, 0.16, 1.55, 2.64, 4.39, 0.12);
      spandrel(0, 3.0, 1.62, 1.32, 1.55, 'brick');
      archRing(0, 3.0, 1.72, 1.32, 1.55, 0.11, cream);
      b.box(stone, 0, 2.92, 1.71, 0.24, 0.18, 0.24);
      b.box(stone, 0, 4.36, 1.7, 0.2, 0.24, 0.2);
      for (const s of [-1, 1]) {
        b.box(wood, s * 0.55, 0.22, 1.64, 1.04, 2.76, 0.07);
        b.box('#27565e', s * 0.55, 1.32, 1.68, 0.74, 1.22, 0.03);
        b.box('#75482f', s * 0.55, 0.38, 1.68, 0.78, 0.76, 0.03);
        b.box('bronze', s * 0.1, 1.36, 1.7, 0.045, 1.15, 0.035);
        b.box('bronze', s * 1.04, 1.32, 1.7, 0.05, 1.24, 0.035);
        b.box('bronze', s * 0.55, 2.5, 1.7, 0.8, 0.05, 0.035);
        b.rod(brass, [s * 0.15, 1.35, 1.74], [s * 0.15, 2.05, 1.74], 0.03, 0.03, 7);
      }
      b.box('#1f4a52', 0, 3.05, 1.62, 2.25, 1.32, 0.05);
      const fan = archPts(1.05, 3.05, 1.42, 8);
      for (const i of [2, 4, 6]) {
        const [x, y] = fan[i];
        b.rod('bronze', [0, 3.05, 1.68], [x, y, 1.68], 0.03, 0.03, 5);
        b.rod('bronze', [0, 3.05, 1.68], [-x, y, 1.68], 0.03, 0.03, 5);
      }
      // Paired entrance columns.
      for (const s of [-1, 1]) {
        const u = s * 1.72;
        b.box(stone, u, 0.16, 2.0, 0.44, 0.34, 0.44);
        b.rod(cream, [u, 0.5, 2.0], [u, 4.88, 2.0], 0.17, 0.145, 10);
        b.box(stone, u, 4.88, 2.0, 0.48, 0.24, 0.48);
        b.box(stone, u, 5.12, 2.0, 0.58, 0.22, 0.58);
        // Wall sconces on the brick returns.
        b.rod(brass, [s * 2.34, 3.45, 1.56], [s * 2.34, 3.45, 1.86], 0.028, 0.028, 6);
        b.rod(brass, [s * 2.34, 3.45, 1.86], [s * 2.34, 3.34, 1.86], 0.018, 0.018, 5);
        b.lathe('bronze', s * 2.34, 1.86, 3.0, [[0.07, 0], [0.15, 0.06], [0.16, 0.2], [0.11, 0.3], [0.04, 0.34]], 8);
        b.ball('goldLight', s * 2.34, 3.15, 1.86, 0.07, 0.085, 0.07, 6);
      }
      // Entablature and bilingual school sign.
      b.box(stone, 0, 5.34, 1.58, 6.2, 0.2, 1.1);
      b.box('#134b4a', 0, 5.54, 1.58, 6.0, 0.66, 1.16);
      b.box(stone, 0, 6.2, 1.58, 6.5, 0.15, 1.4);
      b.sign(0, 5.87, 2.18, 5.6, 0.54, 'هنرستان کمال‌الملک', 'KAMAL-OL-MOLK ART SCHOOL', '#134b4a', ink);
      // Stepped brick pediment with cream raking cornices.
      for (let i = 0; i < 6; i++)
        b.box('brick', 0, 6.35 + i * 0.27, 1.72, 5.7 - i * 0.86, 0.27, 0.72);
      b.rod(cream, [-2.93, 6.37, 2.12], [0, 8.04, 2.12], 0.12, 0.12, 8);
      b.rod(cream, [2.93, 6.37, 2.12], [0, 8.04, 2.12], 0.12, 0.12, 8);
      // Painter's palette and crossed brushes relief.
      b.rod(cream, [0, 7.08, 2.08], [0, 7.08, 2.15], 0.42, 0.42, 14);
      b.rod('#173b42', [0.17, 6.96, 2.15], [0.17, 6.96, 2.17], 0.095, 0.095, 8);
      const dabs = [
        [-0.22, 7.22, '#bf453b'], [0.18, 7.28, '#d98443'], [-0.28, 6.9, '#e7c64f'],
        [0.05, 6.78, '#4d8a52'], [0.3, 7.0, '#3f7fa2'], [-0.02, 7.36, '#7a4c86'],
      ];
      for (const [du, dy, c] of dabs)
        b.rod(c, [du, dy, 2.15], [du, dy, 2.18], 0.065, 0.06, 6);
      b.rod(wood, [-0.52, 6.62, 2.16], [0.36, 7.42, 2.16], 0.025, 0.02, 6);
      b.rod(wood, [0.52, 6.62, 2.16], [-0.36, 7.42, 2.16], 0.025, 0.02, 6);
      b.rod('#3f615f', [0.36, 7.42, 2.16], [0.46, 7.5, 2.16], 0.04, 0.015, 6);
      b.rod('#8c3f3f', [-0.36, 7.42, 2.16], [-0.46, 7.5, 2.16], 0.04, 0.015, 6);
      // Folding steps to the doorway.
      b.box(stone, 0, 0, 1.85, 5.0, 0.16, 0.8);
      b.box('#b3a58f', 0, 0, 2.42, 5.4, 0.08, 0.56);
      // Two student easels with landscape and still-life canvases.
      for (const s of [-1, 1]) {
        const u = s * 7.62, ev = 2.12;
        b.rod(wood, [u, 2.42, ev], [u - 0.36, 0.05, ev + 0.12], 0.032, 0.025, 6);
        b.rod(wood, [u, 2.42, ev], [u + 0.36, 0.05, ev + 0.12], 0.032, 0.025, 6);
        b.rod(wood, [u, 2.42, ev], [u, 0.05, ev - 0.3], 0.032, 0.025, 6);
        b.box(wood, u, 1.04, ev + 0.06, 0.95, 0.05, 0.16);
        b.box('#f4ecd8', u, 1.12, ev + 0.02, 0.82, 1.02, 0.055);
        b.box(wood, u - 0.42, 1.1, ev + 0.055, 0.055, 1.06, 0.065);
        b.box(wood, u + 0.42, 1.1, ev + 0.055, 0.055, 1.06, 0.065);
        b.box(wood, u, 2.13, ev + 0.055, 0.9, 0.055, 0.065);
        b.box(wood, u, 1.1, ev + 0.055, 0.9, 0.055, 0.065);
        const vp = ev + 0.07;
        if (s < 0) {
          b.box('#a9c8d2', u, 1.66, vp, 0.72, 0.42, 0.012);
          b.box('#5d7484', u - 0.1, 1.5, vp, 0.5, 0.24, 0.012);
          b.box('#748991', u + 0.06, 1.64, vp, 0.42, 0.16, 0.012);
          b.box('#f2eee0', u - 0.12, 1.72, vp + 0.008, 0.2, 0.07, 0.012);
          b.box('#8f9155', u, 1.4, vp, 0.72, 0.28, 0.012);
          b.box('#6f7e4a', u, 1.16, vp, 0.72, 0.26, 0.012);
          b.box('leaf', u - 0.2, 1.48, vp + 0.008, 0.09, 0.48, 0.012);
          b.box('#3f6b4a', u + 0.18, 1.52, vp + 0.008, 0.075, 0.36, 0.012);
          b.box('goldLight', u + 0.22, 1.92, vp + 0.008, 0.12, 0.12, 0.012);
        } else {
          b.box('#d8ba8b', u, 1.56, vp, 0.72, 0.56, 0.012);
          b.box('#7a4d2d', u, 1.16, vp, 0.72, 0.4, 0.012);
          b.box('#2e6870', u, 1.4, vp + 0.008, 0.26, 0.2, 0.012);
          b.box('#3a7f88', u, 1.56, vp + 0.008, 0.32, 0.18, 0.012);
          b.box('#2e6870', u, 1.72, vp + 0.008, 0.18, 0.12, 0.012);
          for (const [du, dy, c] of [[-0.18, 1.94, 'rose'], [0, 2.02, 'lemon'], [0.17, 1.9, 'white'], [-0.06, 2.1, 'orange'], [0.08, 1.84, 'rose']]) {
            b.box('leaf', u + du * 0.7, 1.74, vp + 0.01, 0.025, 0.22, 0.012);
            b.box(c, u + du, dy, vp + 0.015, 0.14, 0.13, 0.014);
          }
          b.box('goldLight', u - 0.26, 1.84, vp + 0.01, 0.1, 0.12, 0.012);
        }
      }
    },
  },
  {
    frame: '25S',
    pin: [
      'Valiasr · Parse Mall arcade', 'ولیعصر · پاساژ پارسه', 'shop',
      'Peek into fashion, perfume, book and handicraft windows beside the glass escalator',
      'Parse Mall مرکز خرید پارسه shopping mall handicrafts کتاب‌فروشی',
    ],
    eye: [0.5, 3.5], aim: [0, 1.6], pitch: 0.27,
    solids: [[0, 0.72, 19.0, 1.44]],
    draw(b) {
      const stone = '#d8d0c0', deep = '#153f47', ink = '#f4e3b8';
      const brass = '#d2ad66', steel = '#8fa0a3', wood = '#6a432b';
      // Dark interior backing and warm ivory facade frame.
      b.box('#142a33', 0, -0.08, 0.36, 18.7, 9.9, 0.5);
      for (const s of [-1, 1]) {
        b.box(stone, s * 9.1, 0, 0.95, 0.8, 4.58, 0.7);
        b.box('#2c3a3f', s * 7.365, 0, 0.95, 2.67, 0.46, 0.7);
        b.box('#2c3a3f', s * 4.335, 0, 0.95, 2.67, 0.46, 0.7);
      }
      for (const u of [-5.85, 5.85]) b.box(stone, u, 0, 0.95, 0.36, 4.58, 0.7);
      for (const u of [-2.6, 2.6]) b.box(stone, u, 0, 0.95, 0.8, 4.58, 0.7);
      b.box(stone, 0, 4.58, 0.95, 19.0, 0.54, 0.72);
      b.box(stone, 0, 5.12, 0.9, 18.9, 4.6, 0.85);
      b.box('#c3baaa', 0, 5.12, 0.9, 18.96, 0.12, 0.9);
      // Upper ribbon glazing with alternating lit and dark bays.
      const litSet = [0, 3, 4, 7, 9, 11];
      for (let i = 0; i < 12; i++) {
        const u = -7.7 + i * 1.4, lit = litSet.includes(i);
        b.box(lit ? '#d7b269' : '#2a4e5a', u, 6.02, 1.36, 1.24, 1.24, 0.06);
        for (let j = 0; j < 3; j++)
          b.box(lit ? '#b58e4e' : '#1d3b45', u, 6.22 + j * 0.32, 1.4, 1.2, 0.04, 0.04);
      }
      for (let i = 0; i <= 12; i++) {
        const u = -8.4 + i * 1.4;
        b.box('#2b3a3d', u, 5.9, 1.44, 0.12, 1.55, 0.16);
      }
      b.box('#2b3a3d', 0, 7.33, 1.42, 16.95, 0.1, 0.14);
      b.box('#2b3a3d', 0, 5.92, 1.42, 16.95, 0.1, 0.14);
      // Main illuminated mall sign framed in brass.
      b.box(deep, 0, 7.65, 1.38, 8.6, 1.5, 0.16);
      b.box(brass, 0, 7.69, 1.47, 8.64, 0.045, 0.06);
      b.box(brass, 0, 9.06, 1.47, 8.64, 0.045, 0.06);
      b.box('goldLight', 0, 7.75, 1.49, 8.35, 0.03, 0.04);
      b.box('goldLight', 0, 8.97, 1.49, 8.35, 0.03, 0.04);
      b.sign(0, 8.4, 1.5, 8.1, 1.2, 'مرکز خرید پارسه', 'PARSE MALL', deep, ink);
      for (const s of [-1, 1]) for (let i = 0; i < 5; i++) {
        const u = s * (5.2 + i * 0.82);
        b.box(i % 2 ? brass : '#b99559', u, 7.72, 1.38, 0.14, 1.18, 0.12);
      }
      // Cornice, parapet and bronze rooftop crown fins.
      b.box(stone, 0, 9.72, 0.9, 19.0, 0.16, 1.0);
      b.box('#bfb6a5', 0, 9.88, 0.9, 18.94, 0.42, 0.9);
      b.box(stone, 0, 10.3, 0.9, 19.0, 0.12, 1.0);
      for (let i = -4; i <= 4; i++) {
        const h = [0.8, 1.05, 1.25, 1.45, 1.6, 1.45, 1.25, 1.05, 0.8][i + 4];
        b.box(i % 2 ? brass : '#c9a35c', i * 0.62, 10.42, 0.9, 0.14, h, 0.5);
      }
      // Deep canopy over the pavement with timber soffit and recessed lights.
      b.box('#33464a', 0, 4.66, 2.25, 17.8, 0.14, 2.1);
      b.box(stone, 0, 4.8, 2.25, 17.86, 0.08, 2.16);
      b.box(stone, 0, 4.58, 3.3, 17.86, 0.24, 0.12);
      for (let i = 0; i < 14; i++)
        b.box(i % 2 ? '#6b4a31' : '#775437', -8.3 + i * 1.28, 4.58, 2.24, 0.14, 0.08, 1.98);
      for (let i = 0; i < 11; i++)
        b.box('goldLight', -7.5 + i * 1.5, 4.56, 2.72, 0.22, 0.02, 0.12);
      for (const u of [-7.5, -5, -2.5, 0, 2.5, 5, 7.5])
        b.rod('steel', [u, 5.55, 1.36], [u, 4.82, 3.12], 0.03, 0.03, 6);
      // Central atrium: doors on the left, glazed escalator bay on the right.
      b.box('#132c35', 0, 0.06, 0.58, 4.38, 4.52, 0.08);
      b.box('#c9c2b4', 0, 0.06, 0.95, 4.36, 0.08, 0.66);
      b.box('#123a44', 0, 4.44, 1.24, 4.4, 0.12, 0.16);
      for (const u of [-2.13, 2.13]) b.box('#2c3c3f', u, 0.14, 1.24, 0.12, 4.3, 0.14);
      b.box('#2c3c3f', 0.42, 0.14, 0.72, 0.1, 4.32, 0.12);
      // Entrance door pair.
      for (const s of [-1, 1]) {
        const u = -0.78 + s * 0.54;
        b.box('#25515d', u, 0.14, 0.68, 1.04, 2.75, 0.06);
        b.box('steel', u - 0.47, 0.14, 0.72, 0.07, 2.75, 0.06);
        b.box('steel', u + 0.47, 0.14, 0.72, 0.07, 2.75, 0.06);
        b.box('steel', u, 0.14, 0.72, 1.0, 0.18, 0.06);
        b.box('steel', u, 2.79, 0.72, 1.0, 0.1, 0.06);
        b.box('#356a75', u, 0.72, 0.715, 0.68, 1.75, 0.02);
        b.rod(ink, [u - 0.47, 1.9, 0.73], [u + 0.47, 1.9, 0.73], 0.018, 0.018, 5);
        b.rod(brass, [-0.78 + s * 0.12, 1.25, 0.75], [-0.78 + s * 0.12, 2.0, 0.75], 0.03, 0.03, 7);
      }
      b.box('#2a5762', -0.78, 2.95, 0.68, 2.2, 0.55, 0.05);
      for (let i = -1; i <= 1; i++) b.box('steel', -0.78 + i * 0.55, 2.95, 0.72, 0.055, 0.55, 0.04);
      b.box('#2a5762', -0.78, 3.55, 0.68, 2.2, 0.88, 0.05);
      for (const u of [-1.45, -0.95, -0.45, -0.05]) {
        b.rod('iron', [u, 4.5, 0.95], [u, 4.28 + (Math.abs(u + 0.8) * 0.25), 0.95], 0.015, 0.015, 5);
        b.lathe('goldLight', u, 0.95, 4.14 + (Math.abs(u + 0.8) * 0.25),
          [[0.05, 0], [0.085, 0.07], [0, 0.17]], 6);
      }
      // Diagonal escalator behind the right-hand atrium glass.
      const esX = t => 0.74 + 1.2 * t, esY = t => 0.2 + 3.7 * t;
      for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        b.box(i % 2 ? 'steel' : 'metal', esX(t), esY(t), 0.88, 0.24, 0.08, 0.32);
      }
      b.rod('#26383d', [0.6, 0.16, 0.7], [2.08, 4.06, 0.7], 0.06, 0.06, 6);
      b.rod('#26383d', [0.6, 0.16, 1.06], [2.08, 4.06, 1.06], 0.06, 0.06, 6);
      b.rod(steel, [0.6, 0.02, 0.86], [2.08, 3.88, 0.86], 0.045, 0.045, 6);
      b.box('steel', 2.02, 3.92, 0.88, 0.3, 0.08, 0.62);
      // Generic shop-window signs and frames.
      const bays = [
        [-7.365, 'پوشاک', 'FASHION'],
        [-4.335, 'عطر و آرایشی', 'PERFUME & COSMETICS'],
        [4.335, 'کتاب‌فروشی', 'BOOKSHOP'],
        [7.365, 'صنایع دستی', 'HANDICRAFTS'],
      ];
      for (const [u, fa, en] of bays) {
        for (const s of [-1, 1]) b.box(brass, u + s * 1.3, 0.46, 1.25, 0.09, 4.12, 0.14);
        b.box(brass, u, 4.44, 1.25, 2.68, 0.12, 0.16);
        b.box(brass, u, 0.44, 1.25, 2.68, 0.08, 0.16);
        b.box(deep, u, 3.84, 0.69, 2.1, 0.5, 0.06);
        b.sign(u, 4.09, 0.73, 1.96, 0.37, fa, en, deep, ink);
        for (const du of [-0.65, 0.65]) b.box('goldLight', u + du, 3.72, 0.94, 0.16, 0.03, 0.1);
      }
      // 1 · Fashion window: two mannequins, shelves and handbags.
      {
        const u = -7.365;
        b.box('#4a383b', u, 0.46, 0.5, 2.64, 3.3, 0.08);
        for (const du of [-0.6, 0.6]) b.box(brass, u + du, 0.5, 0.56, 0.06, 2.7, 0.05);
        const mannequin = (x, dress, flip) => {
          b.disc('#b9a37a', x, 0.92, 0.46, 0.18, 0.18, 0.04, 10);
          for (const s of [-1, 1])
            b.rod('#d8cdb8', [x + s * 0.07, 0.5, 0.92], [x + s * 0.06, 1.12, 0.92], 0.035, 0.045, 6);
          b.lathe(dress, x, 0.92, 1.02, [[0.27, 0], [0.23, 0.28], [0.15, 0.52], [0.19, 0.7], [0.12, 0.82], [0.045, 0.9]], 8);
          b.rod('#d8cdb8', [x, 1.86, 0.92], [x, 1.98, 0.92], 0.045, 0.045, 6);
          b.ball('#d8cdb8', x, 2.08, 0.92, 0.105, 0.125, 0.105, 6);
          b.rod('#d8cdb8', [x - 0.16 * flip, 1.75, 0.92], [x - 0.22 * flip, 1.38, 0.98], 0.04, 0.035, 6);
          b.rod('#d8cdb8', [x - 0.22 * flip, 1.38, 0.98], [x - 0.18 * flip, 1.15, 0.94], 0.035, 0.03, 6);
          b.rod('#d8cdb8', [x + 0.16 * flip, 1.75, 0.92], [x + 0.2 * flip, 1.42, 0.98], 0.04, 0.035, 6);
          b.rod('#d8cdb8', [x + 0.2 * flip, 1.42, 0.98], [x + 0.35 * flip, 1.28, 0.94], 0.035, 0.03, 6);
        };
        mannequin(-7.95, 'rose', 1);
        mannequin(-6.82, 'teal', -1);
        b.box(wood, -8.35, 2.15, 0.6, 0.36, 0.05, 0.26);
        b.box('honey', -8.35, 2.26, 0.62, 0.3, 0.26, 0.12);
        b.rod(brass, [-8.45, 2.52, 0.68], [-8.35, 2.62, 0.68], 0.018, 0.018, 5);
        b.rod(brass, [-8.35, 2.62, 0.68], [-8.25, 2.52, 0.68], 0.018, 0.018, 5);
        b.box(wood, -6.33, 1.78, 0.6, 0.36, 0.05, 0.26);
        b.box('plum', -6.33, 1.88, 0.62, 0.3, 0.22, 0.12);
        b.rod(brass, [-6.43, 2.1, 0.68], [-6.33, 2.2, 0.68], 0.017, 0.017, 5);
        b.rod(brass, [-6.33, 2.2, 0.68], [-6.23, 2.1, 0.68], 0.017, 0.017, 5);
      }
      // 2 · Perfume window: tiered bottles on brass shelves and a giant flacon.
      {
        const u = -4.335;
        b.box('#513844', u, 0.46, 0.5, 2.64, 3.3, 0.08);
        b.box('#d8c2a0', u, 1.0, 0.55, 1.5, 2.35, 0.05);
        for (const y of [1.25, 1.85, 2.45]) b.box(brass, u, y, 0.76, 2.3, 0.045, 0.38);
        const bottles = [
          [-5.22, 1.3, '#c65a78'], [-4.88, 1.3, '#e7c65c'], [-4.5, 1.3, '#60a4a0'], [-4.12, 1.3, '#d78b55'],
          [-5.08, 1.9, '#8e5a9e'], [-4.7, 1.9, '#e2b35d'], [-4.32, 1.9, '#4f9a8d'], [-3.94, 1.9, '#c2526d'],
          [-5.2, 2.5, '#d789a0'], [-4.82, 2.5, '#74a58a'], [-4.42, 2.5, '#e5c873'], [-4.02, 2.5, '#a06ca8'],
        ];
        for (const [x, y, c] of bottles) {
          b.lathe(c, x, 0.78, y, [[0.055, 0], [0.075, 0.12], [0.06, 0.22], [0.028, 0.27], [0.028, 0.33]], 6);
          b.disc(brass, x, 0.78, y + 0.33, 0.03, 0.03, 0.04, 6);
        }
        b.box(brass, u, 0.46, 0.95, 0.5, 0.08, 0.4);
        b.lathe('#d98ea8', u, 0.95, 0.54, [[0.11, 0], [0.18, 0.12], [0.16, 0.34], [0.08, 0.44], [0.05, 0.54]], 8);
        b.box(brass, u, 1.08, 0.95, 0.13, 0.1, 0.13);
        b.box('rose', u, 0.72, 1.02, 0.16, 0.04, 0.02);
      }
      // 3 · Bookshop window: four book-packed shelves, reading table and ladder.
      {
        const u = 4.335;
        b.box('#264640', u, 0.46, 0.5, 2.64, 3.3, 0.08);
        for (const du of [-1.2, 1.2]) b.box(wood, u + du, 0.5, 0.68, 0.08, 3.05, 0.34);
        const bookCols = ['#b8544a', '#d7a34a', '#3f7f8a', '#7b5a94', '#5c8a57', '#c77a4d', '#e0d2b0', '#3f5b78'];
        for (let r = 0; r < 4; r++) {
          const sy = 0.9 + r * 0.62;
          b.box(wood, u, sy, 0.68, 2.3, 0.05, 0.32);
          for (let j = 0; j < 11; j++) {
            const x = u - 0.95 + j * 0.19;
            const h = 0.27 + ((j * 7 + r * 3) % 4) * 0.045;
            const c = bookCols[(j + r * 3) % bookCols.length];
            b.box(c, x, sy + 0.05, 0.72, 0.14, h, 0.16);
          }
        }
        b.box(wood, u, 1.02, 1.0, 0.95, 0.06, 0.45);
        for (const sx of [-0.4, 0.4]) for (const sv of [0.84, 1.16])
          b.rod(wood, [u + sx, 0.46, sv], [u + sx, 1.02, sv], 0.03, 0.03, 5);
        b.box('ivory', u - 0.11, 1.09, 1.0, 0.2, 0.025, 0.28);
        b.box('ivory', u + 0.11, 1.09, 1.0, 0.2, 0.025, 0.28);
        b.rod(brass, [4.6, 1.08, 1.0], [4.6, 1.17, 1.0], 0.015, 0.015, 5);
        b.ball('azure', 4.6, 1.28, 1.0, 0.11, 0.11, 0.11, 8);
        b.rod(wood, [5.32, 0.48, 0.96], [5.48, 2.55, 0.64], 0.03, 0.025, 5);
        b.rod(wood, [5.54, 0.48, 0.96], [5.62, 2.55, 0.64], 0.03, 0.025, 5);
        for (let j = 0; j < 4; j++) {
          const t = (j + 1) / 5;
          b.rod(wood, [5.32 + 0.16 * t, 0.48 + 2.07 * t, 0.96 - 0.32 * t],
            [5.54 + 0.08 * t, 0.48 + 2.07 * t, 0.96 - 0.32 * t], 0.02, 0.02, 5);
        }
      }
      // 4 · Handicrafts window: woven rug, copper trays, ceramics and ewer.
      {
        const u = 7.365;
        b.box('#1f4a4e', u, 0.46, 0.5, 2.64, 3.3, 0.08);
        b.box('#7c2f35', u, 1.82, 0.56, 1.25, 1.35, 0.04);
        b.box('#e8d6ac', u, 1.82, 0.59, 1.13, 0.08, 0.025);
        b.box('#e8d6ac', u, 3.09, 0.59, 1.13, 0.08, 0.025);
        for (const du of [-0.56, 0.56]) b.box('#e8d6ac', u + du, 1.82, 0.59, 0.07, 1.35, 0.025);
        b.quad('#2f5f86', [u, 2.78, 0.61], [u + 0.34, 2.49, 0.61], [u, 2.2, 0.61], [u - 0.34, 2.49, 0.61]);
        b.quad('goldLight', [u, 2.63, 0.615], [u + 0.17, 2.49, 0.615], [u, 2.35, 0.615], [u - 0.17, 2.49, 0.615]);
        for (let i = 0; i < 9; i++) b.rod('#e8d6ac', [u - 0.58 + i * 0.145, 1.82, 0.58], [u - 0.58 + i * 0.145, 1.68, 0.58], 0.012, 0.012, 4);
        for (const [tx, ty, r] of [[6.38, 2.56, 0.2], [8.36, 2.56, 0.18]]) {
          b.rod('#b87345', [tx, ty, 0.56], [tx, ty, 0.6], r, r, 14);
          b.rod('goldLight', [tx, ty, 0.6], [tx, ty, 0.62], r * 0.62, r * 0.62, 10);
          b.rod('#b87345', [tx, ty, 0.62], [tx, ty, 0.64], r * 0.3, r * 0.3, 8);
        }
        b.box(wood, 7.4, 0.46, 1.0, 1.5, 0.58, 0.62);
        b.box(brass, 7.4, 1.04, 1.0, 1.56, 0.045, 0.68);
        b.lathe('#2e8e8b', 7.02, 1.0, 1.045, [[0.1, 0], [0.16, 0.12], [0.14, 0.3], [0.06, 0.42], [0.05, 0.52]], 8);
        b.disc('goldLight', 7.02, 1.0, 1.49, 0.065, 0.065, 0.025, 8);
        b.rod('#e9d9b7', [7.38, 1.33, 0.98], [7.38, 1.33, 1.02], 0.2, 0.2, 14);
        b.rod('#2f5f86', [7.38, 1.33, 1.02], [7.38, 1.33, 1.04], 0.13, 0.13, 12);
        b.rod('#e9d9b7', [7.38, 1.33, 1.04], [7.38, 1.33, 1.055], 0.055, 0.055, 8);
        b.rod(brass, [7.68, 0.98, 1.0], [7.68, 1.09, 1.0], 0.11, 0.11, 8);
        b.lathe(brass, 7.68, 1.0, 1.06, [[0.12, 0], [0.18, 0.12], [0.14, 0.28], [0.05, 0.36], [0.04, 0.46], [0.08, 0.5]], 8);
        b.rod(brass, [7.84, 1.14, 1.0], [8.0, 1.3, 1.0], 0.025, 0.015, 5);
        b.rod(brass, [7.62, 1.34, 1.0], [7.48, 1.26, 1.0], 0.02, 0.02, 5);
        b.rod(brass, [7.48, 1.26, 1.0], [7.62, 1.05, 1.0], 0.02, 0.02, 5);
        for (let i = 0; i < 3; i++) b.disc('#d9c7a3', 8.02, 1.0, 1.045 + i * 0.045, 0.1, 0.1, 0.04, 10);
      }
    },
  },
];
