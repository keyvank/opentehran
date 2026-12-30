// Valiasr 3000–3500 m (target/valiasr/07.txt, frames.json; wall edges and
// dimensions from data/scene.pack). Trades and names come from data/search.gz:
// Khorasani bakery (3062 m), Zhivan Pet Stylist (3286 m), Café Mojgan (3372 m)
// and the Securities & Exchange Brokers Association (3498 m). The shopfronts,
// sculptures, interiors and fittings are original street exhibits fitted to
// nearby mapped walls, not surveyed business elevations.
// Bread context: https://en.wikipedia.org/wiki/Khurasan_bread
// Pet grooming / café / exchange motifs: https://en.wikipedia.org/wiki/Tehran_Stock_Exchange
export default [
  {
    // Khorasani bakery inspired by the 3062 m, 64 E bread POI, fitted to the
    // usable 07D east wall at 3045 m rather than the distant mapped pin.
    frame: '07D',
    pin: ['Valiasr · Khorasani Bakery', 'ولیعصر · نان سنتی خراسانی', 'food',
      'Thin crisp loaves around the clay tanoor, sesame bowl and brass bread scale',
      'نان سنتی خراسانی تنور clay oven tanoor nan khurasan khorasani bread bakery'],
    eye: [-1.1, 4.15], aim: [0.1, 0.9], pitch: 0.10,
    solids: [[0, 0.32, 10.9, 0.64], [-3.42, 1.08, 3.03, 2.16],
      [-0.78, 0.68, 1.62, 0.72], [2.51, 1.0, 5.02, 0.98]],
    draw(b) {
      const teal = '#1b5357', cream = '#f4e3c4', sand = '#d3b084', brick = '#a9583a',
        clay = '#c4744b', crust = '#cf8a44', crustLt = '#e7b267', crustDk = '#995425',
        wood = '#73432a', ink = '#261b16', brass = '#d9a555';

      // Baked plaster wall, brick plinth and the tiled tanoor recess.
      b.box(sand, 0, -0.06, 0.20, 10.86, 9.72, 0.36);
      b.box('brick', 0, -0.04, 0.40, 10.90, 0.48, 0.10);
      b.box('faience', -3.42, 0.44, 0.43, 3.44, 3.48, 0.12);
      for (const [u0, y0, w0, h0] of [[-3.42, 0.44, 3.44, 0.10], [-3.42, 3.82, 3.44, 0.10],
        [-5.09, 0.44, 0.10, 3.48], [-1.75, 0.44, 0.10, 3.48]]) {
        b.box(teal, u0, y0, 0.50, w0, h0, 0.05);
      }
      // Glazed tile rosette above the oven dome.
      for (let i = 0; i < 12; i++) {
        const a = i * Math.PI / 6, c = (i + 1) * Math.PI / 6;
        const key = i % 3 === 0 ? 'honey' : i % 3 === 1 ? 'ivory' : teal;
        b.quad(key, [-3.42, 2.88, 0.525],
          [-3.42 + 0.62 * Math.cos(a), 2.88 + 0.62 * Math.sin(a), 0.525],
          [-3.42 + 0.62 * Math.cos(c), 2.88 + 0.62 * Math.sin(c), 0.525],
          [-3.42, 2.88, 0.525]);
      }
      b.ball(brass, -3.42, 2.88, 0.55, 0.14, 0.14, 0.04, 8);

      // Brick platform carrying the domed clay tanoor.
      b.box('brick', -3.42, -0.04, 1.10, 2.95, 0.58, 2.02);
      b.box('slate', -3.42, 0.54, 1.10, 3.03, 0.08, 2.10);
      b.lathe(clay, -3.42, 1.08, 0.62,
        [[1.16, 0], [1.14, 0.42], [1.02, 0.78], [0.78, 1.04], [0.42, 1.20], [0.08, 1.27]], 12, 0.72);
      b.box(ink, -3.42, 0.84, 1.85, 0.86, 0.48, 0.04);
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 8, c = (i + 1) * Math.PI / 8;
        b.quad(ink, [-3.42, 1.32, 1.871],
          [-3.42 + 0.43 * Math.cos(a), 1.32 + 0.43 * Math.sin(a), 1.871],
          [-3.42 + 0.43 * Math.cos(c), 1.32 + 0.43 * Math.sin(c), 1.871],
          [-3.42, 1.32, 1.871]);
      }
      // Embers and two small loaves warming at the oven mouth.
      b.box('orange', -3.42, 0.86, 1.878, 0.62, 0.16, 0.014);
      b.box('goldLight', -3.42, 0.90, 1.886, 0.42, 0.045, 0.012);
      b.box('slate', -3.42, 0.68, 1.95, 1.15, 0.10, 0.30);
      for (const [u0, key] of [[-3.69, crust], [-3.16, crustLt]]) {
        b.disc(key, u0, 1.95, 0.78, 0.27, 0.11, 0.035, 9);
        b.rod(crustDk, [u0 - 0.14, 0.818, 1.95], [u0 - 0.02, 0.818, 1.95], 0.012, 0.012, 4);
      }
      // Brick arch ring and jamb blocks framing the oven mouth.
      for (let i = 0; i < 9; i++) {
        const a = i * Math.PI / 9, c = (i + 1) * Math.PI / 9;
        const r0 = 0.43, r1 = 0.58;
        b.quad(i % 2 ? '#c9774f' : '#9f5236',
          [-3.42 + r0 * Math.cos(a), 1.32 + r0 * Math.sin(a), 1.90],
          [-3.42 + r0 * Math.cos(c), 1.32 + r0 * Math.sin(c), 1.90],
          [-3.42 + r1 * Math.cos(c), 1.32 + r1 * Math.sin(c), 1.90],
          [-3.42 + r1 * Math.cos(a), 1.32 + r1 * Math.sin(a), 1.90]);
      }
      for (const s of [-1, 1]) {
        for (let j = 0; j < 4; j++) {
          b.box(j % 2 ? '#c9774f' : '#9f5236', -3.42 + s * 0.535, 0.86 + j * 0.115,
            1.89, 0.21, 0.105, 0.045);
        }
      }
      // Wooden peel leaning beside the dome.
      b.rod(wood, [-4.55, 0.10, 2.02], [-4.04, 1.94, 1.80], 0.045, 0.04, 6);
      b.ball(wood, -4.02, 1.98, 1.79, 0.24, 0.33, 0.06, 7);
      // Platform plaque.
      b.box(cream, -3.42, 0.06, 2.115, 2.10, 0.46, 0.03);
      b.sign(-3.42, 0.30, 2.135, 1.96, 0.40, 'تنور سنتی', 'CLAY OVEN', '#6a3a24', '#fff0d4');

      // Turquoise timber doorway.
      b.box(wood, -0.78, 0.36, 0.50, 1.50, 2.72, 0.22);
      b.box(cream, -0.78, 0.34, 0.52, 1.62, 0.14, 0.36);
      b.box('#1c5a60', -0.78, 0.42, 0.42, 1.16, 2.40, 0.12);
      b.box('#154a4f', -0.78, 0.42, 0.49, 0.025, 2.40, 0.02);
      for (const s of [-1, 1]) {
        const u0 = -0.78 + s * 0.29;
        b.box('#154a4f', u0, 0.58, 0.488, 0.36, 0.58, 0.022);
        b.box('#154a4f', u0, 1.72, 0.488, 0.36, 0.90, 0.022);
        b.box(brass, u0, 0.46, 0.492, 0.40, 0.12, 0.022);
        b.ball(brass, -0.78 + s * 0.10, 1.34, 0.52, 0.075, 0.075, 0.055, 6);
      }
      b.box('faience', -0.78, 3.12, 0.48, 1.25, 0.36, 0.10);
      b.ball(brass, -0.78, 3.30, 0.55, 0.11, 0.11, 0.035, 8);
      b.box('slate', -0.78, -0.04, 0.68, 1.62, 0.16, 0.72);

      // Service bay: dark tiled interior, tiled counter and bread shelves.
      b.box('#203234', 2.51, 0.40, 0.47, 4.95, 3.05, 0.10);
      for (const s of [-1, 1]) {
        b.box(teal, 2.51 + s * 2.53, 0.38, 0.54, 0.26, 3.12, 0.28);
      }
      b.box(teal, 2.51, 3.30, 0.54, 5.32, 0.26, 0.30);
      b.box(wood, 2.51, 0.34, 0.62, 5.15, 0.14, 0.44);
      // Teal-and-cream striped awning on iron stays over the service bay.
      for (let i = 0; i < 8; i++) {
        const x0 = -0.12 + i * 0.665, x1 = x0 + 0.665, key = i % 2 ? cream : teal;
        b.quad(key, [x0, 3.74, 0.42], [x1, 3.74, 0.42], [x1, 3.36, 1.72], [x0, 3.36, 1.72]);
        b.quad(key, [x0, 3.36, 1.72], [x1, 3.36, 1.72], [x1, 3.15, 1.72], [x0, 3.15, 1.72]);
        b.quad(key, [x0, 3.15, 1.72], [x1, 3.15, 1.72],
          [(x0 + x1) / 2, 3.06, 1.72], [x0 + 0.06, 3.15, 1.72]);
      }
      b.rod('iron', [-0.08, 2.86, 0.44], [-0.08, 3.36, 1.72], 0.026, 0.026, 5);
      b.rod('iron', [5.16, 2.86, 0.44], [5.16, 3.36, 1.72], 0.026, 0.026, 5);
      b.rod('iron', [-0.12, 3.36, 1.72], [5.20, 3.36, 1.72], 0.022, 0.022, 5);

      // Glassless display shelves with upright Khorasani flatbreads.
      for (const y0 of [1.62, 2.18, 2.74]) {
        b.box(wood, 2.51, y0 - 0.06, 0.76, 4.30, 0.06, 0.42);
      }
      b.box(wood, 0.31, 1.56, 0.75, 0.07, 1.38, 0.46);
      b.box(wood, 4.71, 1.56, 0.75, 0.07, 1.38, 0.46);
      for (let row = 0; row < 3; row++) {
        const top = 1.62 + row * 0.56;
        for (let j = 0; j < 4; j++) {
          const u0 = 0.88 + j * 1.08, yc = top + 0.22, v0 = 0.72;
          const key = (row + j) % 3 === 0 ? crustLt : crust;
          for (let i = 0; i < 8; i++) {
            const a = i * Math.PI / 4, c = (i + 1) * Math.PI / 4;
            b.quad(key, [u0, yc, v0],
              [u0 + 0.42 * Math.cos(a), yc + 0.20 * Math.sin(a), v0],
              [u0 + 0.42 * Math.cos(c), yc + 0.20 * Math.sin(c), v0],
              [u0, yc, v0]);
          }
          for (const dy of [-0.045, 0.015]) {
            b.quad(crustDk, [u0 - 0.24, yc + dy, v0 + 0.012],
              [u0 - 0.13, yc + dy + 0.035, v0 + 0.012],
              [u0 + 0.05, yc + dy + 0.01, v0 + 0.012],
              [u0 - 0.06, yc + dy - 0.025, v0 + 0.012]);
          }
        }
      }
      b.box('goldLight', 2.51, 3.24, 0.60, 4.2, 0.045, 0.05);

      // Counter base, glazed panels, timber slab and solid footprint.
      b.box('#603922', 2.51, 0.0, 0.96, 4.86, 1.02, 0.82);
      for (let j = 0; j < 5; j++) {
        const u0 = 2.51 + (j - 2) * 0.94;
        b.box('#1a5055', u0, 0.14, 1.375, 0.78, 0.72, 0.035);
        b.box(brass, u0, 0.30, 1.397, 0.055, 0.40, 0.02);
        b.quad(brass, [u0, 0.62, 1.41], [u0 + 0.12, 0.50, 1.41],
          [u0, 0.38, 1.41], [u0 - 0.12, 0.50, 1.41]);
      }
      b.box('umber', 2.51, 1.02, 1.00, 5.02, 0.12, 0.96);
      // Tray of three large crisp loaves.
      b.box(wood, 1.35, 1.14, 1.04, 1.70, 0.05, 0.58);
      for (const [u0, key] of [[0.80, crustLt], [1.36, crust], [1.92, crustLt]]) {
        b.disc(key, u0, 1.04, 1.19, 0.47, 0.16, 0.045, 10);
        for (const dv of [-0.06, 0.0, 0.06]) {
          b.rod(crustDk, [u0 - 0.27, 1.238, 1.04 + dv], [u0 + 0.27, 1.238, 1.04 + dv], 0.012, 0.012, 4);
        }
      }
      // Sesame bowl and brass two-pan balance.
      b.lathe('faience', 2.86, 1.05, 1.14, [[0.12, 0], [0.20, 0.10], [0.18, 0.15]], 8);
      b.ball('honey', 2.86, 1.27, 1.05, 0.14, 0.055, 0.14, 7);
      b.disc(brass, 3.88, 1.05, 1.14, 0.19, 0.19, 0.05, 10);
      b.rod(brass, [3.88, 1.19, 1.05], [3.88, 1.96, 1.05], 0.032, 0.032, 6);
      b.rod(brass, [3.43, 1.94, 1.05], [4.33, 1.94, 1.05], 0.028, 0.028, 6);
      b.ball(brass, 3.88, 1.98, 1.05, 0.07, 0.07, 0.07, 6);
      for (const s of [-1, 1]) {
        const u0 = 3.88 + s * 0.43;
        for (let k = 0; k < 3; k++) {
          const a = k * Math.PI * 2 / 3;
          b.rod(brass, [u0, 1.94, 1.05],
            [u0 + 0.22 * Math.cos(a), 1.58, 1.05 + 0.22 * Math.sin(a)], 0.012, 0.012, 4);
        }
        b.disc(brass, u0, 1.05, 1.56, 0.23, 0.23, 0.03, 10);
        if (s < 0) b.ball('honey', u0, 1.61, 1.05, 0.13, 0.055, 0.13, 7);
      }
      // Three brass pendant lamps over the shelves.
      for (const u0 of [0.95, 2.51, 4.07]) {
        b.rod('iron', [u0, 3.76, 0.96], [u0, 3.12, 0.96], 0.022, 0.022, 5);
        b.lathe(brass, u0, 0.96, 2.92, [[0.18, 0], [0.09, 0.10], [0.04, 0.20]], 7);
        b.ball('goldLight', u0, 2.93, 0.96, 0.075, 0.085, 0.075, 6);
      }

      // Carved timber signboard and fresh-bread blade sign.
      for (let i = 0; i < 12; i++) {
        b.box('faience', -4.95 + i * 0.90, 3.92, 0.46, 0.88, 0.20, 0.13);
      }
      b.box('#174348', 0.20, 4.16, 0.50, 8.46, 1.28, 0.32);
      b.box(brass, 0.20, 4.13, 0.56, 8.52, 0.045, 0.38);
      b.box(brass, 0.20, 5.42, 0.56, 8.52, 0.045, 0.38);
      b.sign(0.20, 4.80, 0.665, 7.90, 1.16, 'نان سنتی خراسانی',
        'TRADITIONAL KHORASANI BREAD', '#1d5553', '#fff4d8');
      b.rod('iron', [5.00, 3.98, 0.42], [5.00, 3.98, 1.86], 0.035, 0.035, 5);
      b.rod('iron', [5.00, 3.98, 0.52], [5.00, 3.92, 0.52], 0.018, 0.018, 4);
      b.rod('iron', [5.00, 3.98, 1.58], [5.00, 3.92, 1.58], 0.018, 0.018, 4);
      b.sign(5.00, 3.52, 1.05, 1.50, 0.80, 'نان تازه', 'FRESH BREAD', '#1d5553', '#fff4d8', Math.PI / 2);

      // Upper storey: cornice, three tiled-head windows and parapet.
      b.box(cream, 0, 5.44, 0.54, 10.90, 0.22, 0.78);
      b.box('umber', 0, 5.66, 0.45, 10.80, 0.10, 0.62);
      for (const u0 of [-3.15, 0, 3.15]) {
        b.box('#2e474b', u0, 6.60, 0.41, 1.72, 2.25, 0.05);
        b.box(brass, u0, 6.60, 0.445, 0.07, 2.25, 0.03);
        b.box(brass, u0, 7.80, 0.445, 1.72, 0.06, 0.03);
        for (const s of [-1, 1]) {
          b.box(wood, u0 + s * 0.92, 6.50, 0.44, 0.16, 2.45, 0.14);
        }
        b.box('brick', u0, 8.95, 0.44, 2.05, 0.18, 0.18);
        b.box(cream, u0, 6.36, 0.48, 2.12, 0.16, 0.30);
        b.box('faience', u0, 9.12, 0.42, 2.10, 0.30, 0.10);
        b.box(cream, u0, 9.42, 0.44, 2.02, 0.08, 0.14);
      }
      for (const u0 of [-4.65, -1.55, 1.55, 4.65]) {
        b.box('brick', u0, 5.74, 0.44, 0.32, 3.68, 0.20);
        b.box(cream, u0, 5.74, 0.50, 0.42, 0.16, 0.30);
        b.box(cream, u0, 9.28, 0.50, 0.42, 0.14, 0.30);
      }
      b.box(cream, 0, 9.32, 0.48, 10.90, 0.20, 0.66);
      b.box('brick', 0, 9.52, 0.34, 10.86, 0.14, 0.52);
      b.rod('iron', [-5.29, 0.38, 0.46], [-5.29, 9.30, 0.46], 0.042, 0.042, 5);
      for (const y0 of [1.4, 3.5, 5.6, 7.7]) b.box('iron', -5.29, y0, 0.48, 0.14, 0.05, 0.16);
    },
  },
  {
    // Pet Stylist (آرایشگاه حیوانات خانگی ژیوان), search.gz POI at 3286 m, 14 E;
    // this large 07N east wall at 3218 m carries the interpretive grooming salon.
    frame: '07N',
    pin: ['Valiasr · Pet Stylist Grooming', 'ولیعصر · آرایشگاه حیوانات خانگی ژیوان', 'shop',
      'Sculpted dog and cat sit above a grooming table, wash tub and striped awning',
      'آرایشگاه حیوانات خانگی ژیوان Pet Stylist Zhivan dog cat grooming salon wash trim'],
    eye: [2, 4.6], aim: [0, 1.2], pitch: 0.09,
    solids: [[0, 0.38, 14.7, 0.76], [-4.53, 0.68, 4.72, 1.36],
      [4.53, 0.68, 4.72, 1.36], [0, 0.72, 2.2, 0.95]],
    draw(b) {
      const teal = '#1d5b59', tealDk = '#143f3f', cream = '#f5e5c8', coral = '#e68f78',
        gold = '#e3b052', brass = '#d9a555', navy = '#22343d', sky = '#86b9c0', wood = '#8a5838',
        apricot = '#d9a66c', apricotDk = '#b27d4a', pink = '#f3b2a4', white = '#fff8ec';

      // Cream apartment block, tiled plinth and two projecting display bays.
      b.box(cream, 0, -0.06, 0.22, 14.86, 15.46, 0.40);
      b.box('porcelain', 0, -0.04, 0.42, 14.90, 0.40, 0.14);

      for (const s of [-1, 1]) {
        const u0 = s * 4.53;
        b.box('#21484a', u0, 0.38, 0.48, 4.35, 3.55, 0.10);
        b.box('ivory', u0, 0.28, 0.78, 4.65, 0.16, 0.68);
        b.box('porcelain', u0, 0.28, 1.13, 4.65, 0.16, 0.05);
        b.box(teal, u0 - 2.22, 0.36, 0.66, 0.28, 3.50, 0.60);
        b.box(teal, u0 + 2.22, 0.36, 0.66, 0.28, 3.50, 0.60);
        b.box(teal, u0, 3.54, 0.68, 4.60, 0.46, 0.62);
        b.box(brass, u0, 3.52, 0.985, 4.60, 0.035, 0.04);
      }
      b.sign(-4.53, 3.77, 1.0, 2.62, 0.38, 'شست‌وشو و خشک‌کن', 'WASH & DRY', tealDk, '#fff3d8');
      b.sign(4.53, 3.77, 1.0, 2.62, 0.38, 'پیرایش و اصلاح', 'GROOMING & TRIM', tealDk, '#fff3d8');

      // Left bay: grooming table and the seated dog sculpture.
      b.box(wood, -4.53, 1.06, 0.80, 2.98, 0.10, 0.60);
      b.box(coral, -4.53, 1.04, 1.105, 3.02, 0.08, 0.04);
      b.box('#6b9b93', -4.53, 1.16, 0.80, 2.42, 0.025, 0.46);
      for (const sx of [-1, 1]) for (const sv of [-1, 1]) {
        b.rod('steel', [-4.53 + sx * 1.24, 0.44, 0.80 + sv * 0.18],
          [-4.53 + sx * 1.24, 1.06, 0.80 + sv * 0.18], 0.045, 0.045, 5);
      }
      // Sitting dog: haunches, chest, head, muzzle, ears, paws and tail.
      b.ball(apricot, -4.53, 1.77, 0.78, 0.58, 0.58, 0.28, 8);
      b.ball(apricot, -4.53, 2.12, 0.82, 0.40, 0.52, 0.25, 8);
      b.ball(apricot, -4.53, 2.86, 0.90, 0.42, 0.38, 0.31, 9);
      b.ball(cream, -4.53, 2.74, 1.10, 0.24, 0.17, 0.17, 7);
      b.ball(navy, -4.53, 2.82, 1.255, 0.075, 0.06, 0.045, 6);
      for (const s of [-1, 1]) {
        b.rod(navy, [-4.53 + s * 0.085, 2.73, 1.225], [-4.53, 2.67, 1.265], 0.014, 0.014, 4);
        b.ball(apricotDk, -4.53 + s * 0.40, 2.98, 0.88, 0.14, 0.28, 0.10, 6);
        b.ball(pink, -4.53 + s * 0.40, 2.98, 0.955, 0.075, 0.16, 0.035, 5);
        b.ball(navy, -4.53 + s * 0.17, 2.96, 1.18, 0.05, 0.055, 0.03, 5);
        b.box(apricot, -4.53 + s * 0.23, 1.185, 0.96, 0.22, 0.62, 0.22);
        b.box(cream, -4.53 + s * 0.23, 1.185, 1.02, 0.27, 0.16, 0.30);
        b.ball(cream, -4.53 + s * 0.34, 1.31, 0.98, 0.19, 0.12, 0.16, 6);
      }
      b.disc(coral, -4.53, 0.84, 2.36, 0.37, 0.28, 0.10, 10);
      b.ball(gold, -4.53, 2.42, 1.095, 0.07, 0.07, 0.04, 6);
      b.rod(apricotDk, [-3.95, 1.42, 0.74], [-3.65, 1.50, 0.70], 0.085, 0.075, 5);
      b.rod(apricotDk, [-3.65, 1.50, 0.70], [-3.58, 1.88, 0.72], 0.075, 0.068, 5);
      b.rod(apricotDk, [-3.58, 1.88, 0.72], [-3.78, 1.98, 0.76], 0.068, 0.055, 5);
      // Bottle shelf above the dog.
      b.box(wood, -4.53, 3.28, 0.66, 3.50, 0.07, 0.24);
      for (const [i, key, h] of [[0, coral, 0.26], [1, '#8ecfc1', 0.22], [2, gold, 0.28], [3, white, 0.24]]) {
        const u0 = -5.82 + i * 0.86;
        b.lathe(key, u0, 0.66, 3.35, [[0.08, 0], [0.06, h * 0.62], [0.04, h]], 6);
        b.disc(tealDk, u0, 0.66, 3.35 + h, 0.05, 0.05, 0.04, 6);
      }

      // Right bay: wash tub, shower riser and the seated cat on a pedestal.
      b.box(tealDk, 3.72, 0.44, 0.82, 1.55, 0.55, 0.62);
      b.box('ivory', 3.72, 0.99, 0.82, 1.62, 0.08, 0.68);
      b.lathe('ivory', 3.68, 0.82, 1.05,
        [[0.42, 0], [0.58, 0.12], [0.62, 0.34], [0.58, 0.42], [0.52, 0.38], [0.48, 0.20], [0.28, 0.15], [0, 0.15]], 12, 0.58);
      b.disc('azure', 3.68, 0.82, 1.42, 0.48, 0.28, 0.025, 10);
      for (const [u0, v0, r0] of [[3.55, 0.78, 0.075], [3.86, 0.90, 0.055], [3.72, 0.68, 0.045]]) {
        b.ball('ivory', u0, 1.48, v0, r0, r0, r0, 5);
      }
      b.rod('steel', [4.40, 1.06, 0.58], [4.40, 2.88, 0.58], 0.045, 0.045, 5);
      b.rod('steel', [4.40, 2.88, 0.58], [3.82, 2.86, 0.80], 0.042, 0.042, 5);
      b.ball('metal', 3.78, 2.82, 0.82, 0.16, 0.075, 0.16, 7);
      b.rod('steel', [4.38, 1.28, 0.64], [4.15, 0.96, 0.86], 0.024, 0.024, 4);
      b.rod('steel', [4.15, 0.96, 0.86], [3.92, 1.26, 0.92], 0.024, 0.024, 4);
      // Cat pedestal.
      b.box(teal, 5.55, 0.44, 0.82, 1.35, 0.96, 0.62);
      b.box(coral, 5.55, 1.40, 0.82, 1.25, 0.10, 0.56);
      // Cat body, head, pointed ears, paws, tail, collar and whiskers.
      b.ball(white, 5.55, 2.02, 0.82, 0.35, 0.50, 0.25, 8);
      b.ball(white, 5.55, 2.62, 0.88, 0.31, 0.28, 0.24, 9);
      for (const s of [-1, 1]) {
        b.lathe(white, 5.55 + s * 0.19, 0.90, 2.84, [[0.13, 0], [0.07, 0.20], [0, 0.34]], 6, 0.55);
        b.ball(pink, 5.55 + s * 0.19, 3.01, 0.965, 0.05, 0.085, 0.03, 5);
        b.ball('jade', 5.55 + s * 0.11, 2.68, 1.10, 0.045, 0.055, 0.025, 5);
        b.ball(navy, 5.55 + s * 0.11, 2.68, 1.118, 0.018, 0.04, 0.014, 4);
        b.ball(white, 5.55 + s * 0.055, 2.55, 1.11, 0.055, 0.04, 0.045, 5);
        b.ball(white, 5.55 + s * 0.16, 1.61, 0.99, 0.10, 0.12, 0.14, 6);
        b.rod('ivory', [5.55 + s * 0.10, 2.58, 1.13],
          [5.55 + s * 0.42, 2.63, 1.10], 0.008, 0.008, 3);
        b.rod('ivory', [5.55 + s * 0.10, 2.55, 1.13],
          [5.55 + s * 0.42, 2.52, 1.10], 0.008, 0.008, 3);
      }
      b.ball(pink, 5.55, 2.59, 1.135, 0.04, 0.032, 0.025, 5);
      b.rod(white, [5.18, 1.58, 0.78], [4.88, 1.66, 0.80], 0.06, 0.055, 5);
      b.rod(white, [4.88, 1.66, 0.80], [4.82, 1.98, 0.82], 0.055, 0.05, 5);
      b.rod(white, [4.82, 1.98, 0.82], [5.02, 2.08, 0.84], 0.05, 0.045, 5);
      b.disc(coral, 5.55, 0.86, 2.34, 0.25, 0.20, 0.08, 9);
      b.ball(gold, 5.55, 2.36, 1.055, 0.055, 0.055, 0.03, 5);
      // Folded towels on a shelf over the tub and cat.
      b.box(wood, 4.53, 3.28, 0.66, 3.50, 0.07, 0.24);
      for (const [i, key] of [[0, coral], [1, 'ivory'], [2, '#8ecfc1'], [3, gold]]) {
        b.box(key, 3.55 + i * 0.66, 3.35, 0.66, 0.50, 0.17, 0.22);
        b.box('ivory', 3.55 + i * 0.66, 3.43, 0.78, 0.52, 0.025, 0.03);
      }

      // Central tiled doorway with brass pulls, paw-print side panels and step.
      b.box('porcelain', 0, -0.04, 0.68, 2.15, 0.20, 0.85);
      b.box(tealDk, 0, 0.16, 0.72, 1.70, 0.025, 0.58);
      b.box(teal, 0, 0.24, 0.56, 2.28, 3.38, 0.38);
      b.box('#2e5c5e', 0, 0.42, 0.42, 1.76, 2.50, 0.10);
      for (const s of [-1, 1]) {
        const cx = s * 0.45;
        b.box(teal, cx, 0.26, 0.47, 0.86, 1.05, 0.14);
        b.box(tealDk, cx, 0.66, 0.55, 0.58, 0.42, 0.02);
        b.box(brass, cx, 0.32, 0.545, 0.74, 0.18, 0.02);
        b.box(sky, cx, 1.31, 0.46, 0.78, 1.52, 0.08);
        b.quad('#b7dcde', [cx - 0.28, 1.38, 0.505], [cx - 0.08, 1.38, 0.505],
          [cx + 0.28, 2.55, 0.505], [cx + 0.08, 2.55, 0.505]);
        b.box(teal, cx, 2.83, 0.49, 0.86, 0.12, 0.14);
        for (const t of [-1, 1]) b.box(teal, cx + t * 0.40, 0.26, 0.49, 0.09, 2.69, 0.14);
        b.rod(brass, [s * 0.15, 1.05, 0.57], [s * 0.15, 1.80, 0.57], 0.03, 0.03, 6);
        b.rod(brass, [s * 0.15, 1.12, 0.51], [s * 0.15, 1.12, 0.58], 0.024, 0.024, 4);
        b.rod(brass, [s * 0.15, 1.72, 0.51], [s * 0.15, 1.72, 0.58], 0.024, 0.024, 4);
      }
      // Little coral paw print on the right-hand glass.
      b.ball(coral, 0.45, 2.16, 0.506, 0.12, 0.10, 0.02, 7);
      for (const [du, dy] of [[-0.13, 0.15], [-0.045, 0.22], [0.045, 0.22], [0.13, 0.15]]) {
        b.ball(coral, 0.45 + du, 2.16 + dy, 0.506, 0.04, 0.05, 0.02, 5);
      }
      b.box(sky, 0, 2.99, 0.46, 1.76, 0.36, 0.08);
      b.box(teal, 0, 2.94, 0.49, 1.90, 0.07, 0.14);
      b.box(teal, 0, 3.35, 0.49, 1.90, 0.07, 0.14);
      b.box(teal, 0, 2.99, 0.495, 0.06, 0.36, 0.05);
      b.quad('#b7dcde', [-0.75, 3.02, 0.505], [-0.35, 3.02, 0.505],
        [0.65, 3.32, 0.505], [0.25, 3.32, 0.505]);
      // Side panels with raised paw emblems.
      for (const s of [-1, 1]) {
        const u0 = s * 1.68;
        b.box(teal, u0, 0.25, 0.50, 1.08, 3.30, 0.20);
        b.box('porcelain', u0, 0.25, 0.60, 1.08, 0.18, 0.14);
        b.ball(coral, u0, 1.92, 0.615, 0.20, 0.18, 0.045, 8);
        for (const [du, dy, r0] of [[-0.21, 0.25, 0.085], [-0.075, 0.37, 0.09],
          [0.075, 0.37, 0.09], [0.21, 0.25, 0.085]]) {
          b.ball(coral, u0 + du, 1.92 + dy, 0.615, r0, r0 * 1.15, 0.04, 6);
        }
      }
      // End pilasters.
      for (const s of [-1, 1]) {
        b.box(teal, s * 7.10, 0.25, 0.56, 0.56, 3.75, 0.34);
        b.box('porcelain', s * 7.10, 0.25, 0.61, 0.64, 0.30, 0.42);
        b.box(cream, s * 7.10, 3.92, 0.60, 0.68, 0.14, 0.46);
      }

      // Main fascia sign and hanging pet-care blade sign.
      b.box(cream, 0, 4.00, 0.48, 14.86, 0.20, 0.64);
      b.box(teal, 0, 4.12, 0.55, 8.70, 1.66, 0.36);
      b.box(brass, 0, 4.12, 0.70, 8.76, 0.045, 0.12);
      b.box(brass, 0, 5.73, 0.70, 8.76, 0.045, 0.12);
      b.sign(0, 4.96, 0.735, 8.10, 1.50, 'آرایشگاه حیوانات خانگی ژیوان',
        'PET STYLIST', '#1d5b59', '#fff3d8');
      b.rod('iron', [-6.95, 6.48, 0.40], [-6.95, 6.48, 1.95], 0.04, 0.04, 5);
      b.rod('iron', [-6.95, 6.48, 0.52], [-6.95, 6.36, 0.52], 0.018, 0.018, 4);
      b.rod('iron', [-6.95, 6.48, 1.58], [-6.95, 6.36, 1.58], 0.018, 0.018, 4);
      b.sign(-6.95, 5.96, 1.05, 1.75, 0.85, 'حیوانات خانگی', 'PET CARE', coral, navy, Math.PI / 2);

      // Striped coral-and-cream canopy on iron stays.
      for (let i = 0; i < 18; i++) {
        const x0 = -6.78 + i * 0.7533, x1 = x0 + 0.7533;
        const key = i % 2 ? cream : coral;
        b.quad(key, [x0, 4.02, 0.96], [x1, 4.02, 0.96], [x1, 3.46, 2.28], [x0, 3.46, 2.28]);
        b.quad(key, [x0, 3.46, 2.28], [x1, 3.46, 2.28], [x1, 3.18, 2.28], [x0, 3.18, 2.28]);
      }
      b.rod('iron', [-6.5, 4.50, 0.42], [-6.5, 3.48, 2.26], 0.032, 0.032, 5);
      b.rod('iron', [6.5, 4.50, 0.42], [6.5, 3.48, 2.26], 0.032, 0.032, 5);
      b.rod('iron', [-6.78, 3.46, 2.28], [6.78, 3.46, 2.28], 0.028, 0.028, 5);

      // Upper storeys: string courses, three bays, tiled strips and balconies.
      b.box('ivory', 0, 5.78, 0.50, 14.90, 0.28, 0.72);
      b.box('ivory', 0, 6.06, 0.46, 14.70, 0.12, 0.62);
      for (const s of [-1, 1]) {
        b.box('faience', s * 2.42, 6.06, 0.43, 0.52, 8.90, 0.06);
        for (let k = 0; k < 10; k++) {
          b.box(teal, s * 2.42, 6.36 + k * 0.86, 0.465, 0.56, 0.06, 0.05);
        }
      }
      for (let f = 0; f < 3; f++) {
        const y0 = 6.35 + f * 3.10;
        for (const u0 of [-4.70, 0, 4.70]) {
          b.box('#31545d', u0, y0, 0.435, 1.72, 1.95, 0.035);
          b.quad('#6e9ba3', [u0 - 0.62, y0 + 0.25, 0.455], [u0 - 0.30, y0 + 0.25, 0.455],
            [u0 + 0.55, y0 + 1.62, 0.455], [u0 + 0.23, y0 + 1.62, 0.455]);
          b.quad('#4c7b86', [u0 - 0.15, y0 + 0.40, 0.456], [u0 + 0.04, y0 + 0.40, 0.456],
            [u0 + 0.66, y0 + 1.34, 0.456], [u0 + 0.47, y0 + 1.34, 0.456]);
          for (const s of [-1, 1]) b.box(teal, u0 + s * 0.93, y0 - 0.08, 0.48, 0.14, 2.11, 0.12);
          b.box(teal, u0, y0 + 1.92, 0.48, 2.02, 0.16, 0.14);
          b.box('ivory', u0, y0 - 0.18, 0.53, 2.15, 0.12, 0.26);
          b.box(teal, u0, y0, 0.47, 0.06, 1.95, 0.08);
          b.box(teal, u0, y0 + 0.95, 0.47, 1.72, 0.055, 0.08);
        }
        // Central balcony slab and wrought-iron guard.
        b.box('ivory', 0, y0 - 0.32, 0.62, 2.90, 0.12, 0.55);
        b.rod('iron', [-1.38, y0 + 0.44, 0.87], [1.38, y0 + 0.44, 0.87], 0.035, 0.035, 5);
        for (let k = -3; k <= 3; k++) {
          b.rod('iron', [k * 0.44, y0 - 0.20, 0.87], [k * 0.44, y0 + 0.44, 0.87], 0.024, 0.024, 4);
        }
        if (f < 2) {
          b.box('ivory', 0, y0 + 2.35, 0.48, 14.80, 0.20, 0.28);
        }
      }
      // A couple of discreet wall air-conditioning boxes.
      for (const [u0, y0] of [[-5.95, 8.92], [5.95, 12.02]]) {
        b.box('ivory', u0, y0, 0.52, 0.82, 0.44, 0.26);
        for (let k = 0; k < 4; k++) b.box('slate', u0, y0 + 0.06 + k * 0.09, 0.66, 0.68, 0.035, 0.03);
      }
      // Top cornice and parapet.
      b.box('ivory', 0, 14.82, 0.52, 14.90, 0.30, 0.82);
      b.box('ivory', 0, 15.12, 0.46, 14.70, 0.20, 0.58);
      for (const s of [-1, 1]) {
        b.rod('iron', [s * 7.15, 0.45, 0.48], [s * 7.15, 14.80, 0.48], 0.045, 0.045, 5);
        for (const y0 of [1.2, 4.3, 8.0, 11.4]) {
          b.box('iron', s * 7.15, y0, 0.50, 0.16, 0.06, 0.18);
        }
      }
    },
  },
  {
    // Café Mojgan (search.gz 3372 m, 2 W) on the 07T west wall at 3370 m.
    // Espresso bar, pastry window, bistro tables and striped awning.
    frame: '07T',
    pin: ['Valiasr · Café Mojgan', 'ولیعصر · کافه مژگان', 'cafe',
      'Espresso machine, tiered cakes and two bistro tables under the terracotta awning',
      'کافه مژگان Café Mojgan coffee espresso cake قهوه کیک کافه'],
    eye: [0, 5.6], aim: [0, 1.2], pitch: 0.06,
    solids: [[0, 0.37, 18.8, 0.74], [-5.75, 1.01, 5.22, 1.02],
      [0, 0.71, 2.42, 0.76], [5.75, 0.68, 5.54, 0.62],
      [2.55, 2.05, 2.30, 1.0], [6.15, 2.05, 2.30, 1.0]],
    draw(b) {
      const pine = '#17453f', pineDk = '#0f2d2b', brass = '#d5a153', walnut = '#5e3922',
        oak = '#a76e45', cream = '#f2dfba', terra = '#b9573e', coral = '#e68f78', olive = '#6f7c47',
        teal = '#27686a', ink = '#1b2423', marble = '#e9dcc2', glassDk = '#375b58';

      // Warm sand upper wall, tiled plinth and dark storefront fascia.
      b.box('#d6b68a', 0, -0.06, 0.22, 18.86, 9.84, 0.40);
      b.box('slate', 0, -0.04, 0.40, 18.90, 0.50, 0.12);
      b.box(pineDk, 0, 0.46, 0.43, 18.60, 3.52, 0.08);

      // Left bay: espresso counter and open coffee bar.
      b.box('#17302e', -5.75, 0.38, 0.46, 5.38, 3.46, 0.10);
      for (const u0 of [-8.50, -3.00]) b.box(pine, u0, 0.34, 0.58, 0.30, 3.64, 0.30);
      b.box(pine, -5.75, 3.68, 0.58, 5.80, 0.30, 0.30);
      b.box(brass, -5.75, 3.67, 0.725, 5.30, 0.04, 0.04);
      b.box(pine, -5.75, 3.00, 0.62, 5.26, 0.10, 0.14);
      for (const u0 of [-7.02, -5.75, -4.48]) b.box(brass, u0, 3.10, 0.63, 0.055, 0.58, 0.08);
      // Counter and sign plaque.
      b.box(walnut, -5.75, 0.0, 0.98, 5.10, 1.08, 0.88);
      for (let j = 0; j < 11; j++) {
        const u0 = -8.22 + j * 0.494;
        b.box(oak, u0, 0.08, 1.425, 0.045, 0.92, 0.02);
      }
      b.box(brass, -5.75, 1.02, 1.43, 5.12, 0.035, 0.025);
      b.box(marble, -5.75, 1.08, 1.00, 5.20, 0.13, 0.98);
      b.box(brass, -5.75, 1.085, 1.50, 5.22, 0.03, 0.025);
      b.box(cream, -5.75, 0.46, 1.445, 3.05, 0.56, 0.05);
      b.sign(-5.75, 0.74, 1.475, 2.85, 0.46, 'اسپرسو بار', 'ESPRESSO BAR', '#f2dfba', pine);
      // Espresso machine: drip tray, red body, brass trim, gauges, group heads.
      b.box('steel', -5.76, 1.21, 1.09, 2.28, 0.07, 0.70);
      for (let j = 0; j < 7; j++) {
        b.box('#3c3a36', -6.56 + j * 0.267, 1.28, 1.08, 0.05, 0.02, 0.48);
      }
      b.box('#b44334', -5.72, 1.28, 1.02, 2.18, 0.70, 0.58);
      b.box('steel', -5.72, 1.98, 1.04, 2.24, 0.08, 0.64);
      b.box(brass, -5.72, 1.34, 1.315, 2.04, 0.05, 0.025);
      b.box(brass, -5.72, 1.92, 1.315, 2.04, 0.04, 0.025);
      b.box('#7c2c25', -5.72, 1.48, 1.318, 2.02, 0.36, 0.025);
      for (const u0 of [-6.44, -6.12]) {
        for (let i = 0; i < 8; i++) {
          const a = i * Math.PI / 4, c = (i + 1) * Math.PI / 4;
          b.quad(brass, [u0 + 0.08 * Math.cos(a), 1.80 + 0.08 * Math.sin(a), 1.335],
            [u0 + 0.08 * Math.cos(c), 1.80 + 0.08 * Math.sin(c), 1.335],
            [u0 + 0.10 * Math.cos(c), 1.80 + 0.10 * Math.sin(c), 1.335],
            [u0 + 0.10 * Math.cos(a), 1.80 + 0.10 * Math.sin(a), 1.335]);
          b.quad('ivory', [u0, 1.80, 1.34],
            [u0 + 0.08 * Math.cos(a), 1.80 + 0.08 * Math.sin(a), 1.34],
            [u0 + 0.08 * Math.cos(c), 1.80 + 0.08 * Math.sin(c), 1.34],
            [u0, 1.80, 1.34]);
        }
        b.rod(ink, [u0, 1.80, 1.36], [u0 + 0.045, 1.84, 1.36], 0.011, 0.011, 4);
      }
      for (const u0 of [-6.10, -5.30]) {
        b.rod('steel', [u0, 1.46, 1.31], [u0, 1.46, 1.46], 0.105, 0.105, 8);
        b.rod(brass, [u0, 1.46, 1.46], [u0, 1.46, 1.50], 0.115, 0.115, 8);
        b.rod(walnut, [u0, 1.42, 1.44], [u0, 1.35, 1.72], 0.045, 0.035, 6);
      }
      b.rod('steel', [-4.70, 1.70, 1.30], [-4.58, 1.42, 1.48], 0.025, 0.025, 5);
      b.rod('steel', [-4.58, 1.42, 1.48], [-4.54, 1.34, 1.50], 0.022, 0.02, 5);
      // Cups on the warmer, milk pitcher and stacked saucers.
      for (const u0 of [-6.55, -6.02, -5.49, -4.96]) {
        b.lathe('ivory', u0, 1.06, 2.06, [[0.075, 0], [0.095, 0.12], [0.085, 0.16]], 7);
        b.disc('#4a2b1a', u0, 1.06, 2.215, 0.068, 0.068, 0.012, 6);
      }
      b.lathe('steel', -4.36, 1.15, 1.21, [[0.09, 0], [0.11, 0.14], [0.09, 0.20]], 7);
      b.rod('steel', [-4.27, 1.31, 1.15], [-4.13, 1.35, 1.15], 0.022, 0.02, 4);
      b.rod('steel', [-4.13, 1.35, 1.15], [-4.19, 1.23, 1.15], 0.02, 0.02, 4);
      b.box(marble, -3.82, 1.21, 1.15, 0.34, 0.02, 0.34);
      for (let j = 0; j < 3; j++) b.disc('ivory', -3.82, 1.15, 1.23 + j * 0.035, 0.16, 0.16, 0.025, 9);
      b.lathe('ivory', -3.82, 1.15, 1.34, [[0.07, 0], [0.09, 0.11], [0.08, 0.15]], 7);
      // Cake stand at the left end of the counter.
      b.lathe(brass, -7.55, 1.07, 1.21, [[0.20, 0], [0.06, 0.05], [0.045, 0.20], [0.26, 0.24]], 9);
      b.lathe('ivory', -7.55, 1.07, 1.41, [[0.24, 0], [0.25, 0.22], [0.22, 0.28], [0.10, 0.31], [0, 0.32]], 10);
      b.disc('cherry', -7.55, 1.07, 1.70, 0.175, 0.175, 0.04, 9);
      for (let j = 0; j < 4; j++) {
        const a = j * Math.PI / 2 + 0.4;
        b.ball(j % 2 ? 'honey' : coral, -7.55 + 0.12 * Math.cos(a), 1.78, 1.07 + 0.12 * Math.sin(a),
          0.042, 0.042, 0.042, 4);
      }
      // Back-bar shelf with syrup bottles, warm strip and pendant lamps.
      b.box(oak, -5.75, 2.52, 0.60, 4.60, 0.05, 0.20);
      for (const [i, key, h0] of [[0, '#a6652e', 0.25], [1, '#8bab6d', 0.21], [2, '#c98c42', 0.27],
        [3, '#e8d8ba', 0.20], [4, '#7b3f34', 0.24], [5, '#5f8b8f', 0.22]]) {
        const u0 = -7.90 + i * 0.86;
        b.lathe(key, u0, 0.61, 2.57, [[0.08, 0], [0.09, h0 * 0.7], [0.045, h0]], 6);
        b.disc(brass, u0, 0.61, 2.57 + h0, 0.05, 0.05, 0.035, 6);
      }
      b.box('goldLight', -5.75, 3.59, 0.58, 4.40, 0.05, 0.04);
      for (const u0 of [-7.25, -5.75, -4.25]) {
        b.rod(brass, [u0, 3.68, 0.95], [u0, 3.16, 0.95], 0.02, 0.02, 5);
        b.lathe(brass, u0, 0.95, 2.96, [[0.19, 0], [0.10, 0.10], [0.04, 0.20]], 7);
        b.disc('goldLight', u0, 0.95, 2.86, 0.07, 0.07, 0.10, 6);
      }

      // Right bay: pastry window with marble sill, cakes and tiered stand.
      b.box('#17302e', 5.75, 0.38, 0.46, 5.38, 3.46, 0.10);
      for (const u0 of [3.00, 8.50]) b.box(pine, u0, 0.34, 0.58, 0.30, 3.64, 0.30);
      b.box(pine, 5.75, 3.48, 0.58, 5.80, 0.50, 0.30);
      b.box(brass, 5.75, 3.47, 0.725, 5.30, 0.04, 0.04);
      b.box(marble, 5.75, 0.30, 0.68, 5.54, 0.14, 0.60);
      b.box('porcelain', 5.75, 0.30, 0.985, 5.54, 0.14, 0.05);
      b.box(marble, 5.75, 0.44, 0.66, 4.95, 0.12, 0.48);
      b.box('goldLight', 5.75, 3.31, 0.58, 4.60, 0.05, 0.04);
      b.sign(5.75, 3.72, 0.735, 2.95, 0.46, 'کیک و شیرینی', 'CAKES & PASTRIES', terra, '#fff3d8');
      // Layered cake on a brass pedestal.
      b.lathe(brass, 4.15, 0.68, 0.56, [[0.20, 0], [0.06, 0.05], [0.045, 0.20], [0.26, 0.24]], 9);
      b.lathe('ivory', 4.15, 0.68, 0.80, [[0.275, 0], [0.275, 0.24], [0.26, 0.28], [0.14, 0.31], [0, 0.32]], 11);
      b.disc(cream, 4.15, 0.68, 0.96, 0.279, 0.279, 0.045, 11);
      b.disc('cherry', 4.15, 0.68, 1.11, 0.215, 0.215, 0.04, 10);
      for (let j = 0; j < 5; j++) {
        const a = j * Math.PI * 2 / 5;
        b.ball(j % 2 ? 'honey' : coral, 4.15 + 0.15 * Math.cos(a), 1.18, 0.68 + 0.15 * Math.sin(a),
          0.045, 0.045, 0.045, 4);
      }
      b.disc('ivory', 3.36, 0.66, 0.56, 0.17, 0.17, 0.025, 9);
      b.disc(cream, 3.36, 0.66, 0.585, 0.14, 0.14, 0.02, 9);
      // Tiered pastry stand with macarons and small cakes.
      b.disc(brass, 5.95, 0.68, 0.56, 0.20, 0.20, 0.04, 9);
      b.rod(brass, [5.95, 0.60, 0.68], [5.95, 1.57, 0.68], 0.028, 0.025, 6);
      b.disc('ivory', 5.95, 0.68, 0.97, 0.32, 0.32, 0.035, 11);
      b.disc('ivory', 5.95, 0.68, 1.36, 0.24, 0.24, 0.035, 10);
      b.ball(brass, 5.95, 1.61, 0.68, 0.055, 0.055, 0.055, 6);
      for (const [i, key] of [[0, '#9bb56b'], [1, coral], [2, '#e8c15a'], [3, '#8b5d75'], [4, 'ivory']]) {
        const a = i * Math.PI * 2 / 5;
        const u0 = 5.95 + 0.21 * Math.cos(a), v0 = 0.68 + 0.21 * Math.sin(a);
        b.disc(key, u0, v0, 1.005, 0.07, 0.07, 0.045, 5);
        b.disc(key, u0, v0, 1.056, 0.07, 0.07, 0.045, 5);
      }
      for (const [i, key] of [[0, coral], [1, '#e8c15a'], [2, '#9bb56b'], [3, '#8b5d75']]) {
        const a = i * Math.PI / 2 + 0.5;
        const u0 = 5.95 + 0.145 * Math.cos(a), v0 = 0.68 + 0.145 * Math.sin(a);
        b.disc(key, u0, v0, 1.395, 0.06, 0.06, 0.04, 5);
        b.disc(key, u0, v0, 1.441, 0.06, 0.06, 0.04, 5);
      }
      // Canister jars and a shelf of cake boxes.
      for (const [u0, key, h0] of [[7.18, 'ivory', 0.38], [7.62, '#d2a35e', 0.32]]) {
        b.lathe(key, u0, 0.68, 0.56, [[0.14, 0], [0.17, 0.08], [0.16, h0 - 0.06], [0.12, h0], [0.15, h0 + 0.05]], 8);
        b.disc(brass, u0, 0.68, 0.56 + h0 + 0.05, 0.10, 0.10, 0.035, 7);
      }
      b.box(oak, 5.75, 2.22, 0.62, 4.70, 0.06, 0.22);
      for (const [i, key] of [[0, cream], [1, coral], [2, cream], [3, terra]]) {
        const u0 = 3.72 + i * 1.25;
        b.box(key, u0, 2.28, 0.62, 0.85, 0.30, 0.26);
        b.box(brass, u0, 2.30, 0.76, 0.08, 0.26, 0.02);
        b.box(key, u0 + 0.15, 2.58, 0.62, 0.55, 0.20, 0.22);
      }
      for (const u0 of [4.40, 7.05]) {
        b.rod(brass, [u0, 3.40, 0.80], [u0, 2.92, 0.80], 0.018, 0.018, 5);
        b.lathe(brass, u0, 0.80, 2.72, [[0.17, 0], [0.09, 0.10], [0.04, 0.18]], 7);
        b.disc('goldLight', u0, 0.80, 2.64, 0.065, 0.065, 0.10, 6);
      }

      // Central double doors, sunburst transom and side panels with lanterns.
      b.box(pineDk, 0, 0.02, 0.34, 3.50, 3.96, 0.10);
      for (const s of [-1, 1]) {
        const cx = s * 0.53;
        b.box(oak, cx, 0.14, 0.50, 1.04, 0.72, 0.13);
        b.box(oak, cx, 2.66, 0.50, 1.04, 0.24, 0.13);
        for (const t of [-1, 1]) b.box(oak, cx + t * 0.45, 0.14, 0.50, 0.14, 2.76, 0.13);
        b.box(glassDk, cx, 0.86, 0.44, 0.78, 1.80, 0.06);
        b.quad('#7fa9a1', [cx - 0.25, 0.98, 0.476], [cx - 0.02, 0.98, 0.476],
          [cx + 0.26, 2.46, 0.476], [cx + 0.03, 2.46, 0.476]);
        b.quad('#507d78', [cx + 0.05, 0.98, 0.477], [cx + 0.15, 0.98, 0.477],
          [cx + 0.37, 2.00, 0.477], [cx + 0.27, 2.00, 0.477]);
        b.box(brass, cx, 1.60, 0.48, 0.78, 0.035, 0.03);
        b.box(brass, cx, 0.20, 0.575, 0.92, 0.16, 0.02);
        b.rod(brass, [s * 0.15, 1.05, 0.62], [s * 0.15, 1.85, 0.62], 0.032, 0.032, 6);
        b.rod(brass, [s * 0.15, 1.15, 0.56], [s * 0.15, 1.15, 0.63], 0.025, 0.025, 4);
        b.rod(brass, [s * 0.15, 1.75, 0.56], [s * 0.15, 1.75, 0.63], 0.025, 0.025, 4);
        // Narrow sidelights.
        b.box(glassDk, s * 1.23, 0.60, 0.48, 0.30, 2.30, 0.06);
        b.quad('#7fa9a1', [s * 1.23 - 0.10, 0.72, 0.516], [s * 1.23 - 0.02, 0.72, 0.516],
          [s * 1.23 + 0.08, 2.30, 0.516], [s * 1.23, 2.30, 0.516]);
        b.box(oak, s * 1.23, 0.14, 0.50, 0.34, 0.46, 0.12);
      }
      // Door jambs, head and bronze step.
      for (const s of [-1, 1]) b.box(pine, s * 1.55, 0.02, 0.54, 0.28, 3.94, 0.32);
      b.box(pine, 0, 3.72, 0.54, 3.38, 0.26, 0.34);
      b.box(glassDk, 0, 2.96, 0.48, 2.86, 0.72, 0.07);
      b.quad('#7fa9a1', [-1.10, 3.06, 0.518], [-0.55, 3.06, 0.518],
        [0.35, 3.55, 0.518], [-0.20, 3.55, 0.518]);
      for (const tx of [-1.25, -0.65, 0, 0.65, 1.25]) {
        b.rod(brass, [0, 2.98, 0.53], [tx, 3.66, 0.53], 0.022, 0.022, 4);
      }
      b.box(brass, 0, 2.93, 0.53, 2.64, 0.10, 0.05);
      b.box(marble, 0, -0.04, 0.70, 2.40, 0.18, 0.72);
      b.box(brass, 0, -0.02, 1.065, 2.42, 0.05, 0.03);
      // Side panels with faience insets and brass lanterns.
      for (const s of [-1, 1]) {
        const u0 = s * 2.25;
        b.box(pine, u0, 0.02, 0.46, 1.10, 3.94, 0.18);
        b.box('faience', u0, 0.60, 0.56, 0.78, 2.55, 0.06);
        b.box(brass, u0, 0.54, 0.575, 0.86, 0.06, 0.07);
        b.box(brass, u0, 3.15, 0.575, 0.86, 0.06, 0.07);
        b.ball(brass, u0, 2.52, 0.60, 0.13, 0.13, 0.04, 7);
        b.rod(brass, [u0, 2.52, 0.61], [u0, 2.52, 0.82], 0.028, 0.028, 5);
        b.rod(brass, [u0, 2.52, 0.82], [u0, 2.40, 0.82], 0.022, 0.022, 4);
        b.lathe(brass, u0, 0.80, 2.24, [[0.19, 0], [0.10, 0.08], [0.05, 0.16]], 7);
        b.disc('goldLight', u0, 0.80, 2.12, 0.075, 0.075, 0.12, 6);
      }

      // Fascia sign band, main café sign and hanging coffee blade sign.
      b.box(pineDk, 0, 3.98, 0.50, 18.80, 1.40, 0.22);
      b.box(brass, 0, 4.02, 0.605, 18.80, 0.045, 0.03);
      b.box(brass, 0, 5.30, 0.605, 18.80, 0.045, 0.03);
      b.sign(0, 4.68, 0.615, 7.20, 1.12, 'کافه مژگان', 'CAFE MOJGAN', pine, '#fff3d8');
      b.rod('iron', [-9.08, 6.40, 0.40], [-9.08, 6.40, 2.05], 0.04, 0.04, 5);
      b.rod('iron', [-9.08, 6.40, 0.50], [-9.08, 6.28, 0.50], 0.018, 0.018, 4);
      b.rod('iron', [-9.08, 6.40, 1.70], [-9.08, 6.28, 1.70], 0.018, 0.018, 4);
      b.sign(-9.08, 5.85, 1.10, 1.85, 0.86, 'قهوه', 'COFFEE', terra, '#fff3d8', Math.PI / 2);

      // Terracotta and cream striped awning with scalloped valance and stays.
      for (let i = 0; i < 24; i++) {
        const x0 = -9.05 + i * 0.7542, x1 = x0 + 0.7542;
        const key = i % 2 ? cream : terra;
        b.quad(key, [x0, 4.04, 0.72], [x1, 4.04, 0.72], [x1, 3.50, 2.32], [x0, 3.50, 2.32]);
        b.quad(key, [x0, 3.50, 2.32], [x1, 3.50, 2.32], [x1, 3.22, 2.32], [x0, 3.22, 2.32]);
        b.quad(key, [x0, 3.22, 2.32], [x1, 3.22, 2.32],
          [(x0 + x1) / 2, 3.13, 2.32], [x0 + 0.05, 3.22, 2.32]);
      }
      b.rod('iron', [-9.0, 2.95, 0.46], [-9.0, 3.51, 2.31], 0.034, 0.034, 5);
      b.rod('iron', [9.0, 2.95, 0.46], [9.0, 3.51, 2.31], 0.034, 0.034, 5);

      // Bistro sets: two pedestal tables with bentwood chairs.
      for (const [u0, v0] of [[2.55, 2.05], [6.15, 2.05]]) {
        b.disc('iron', u0, v0, 0.0, 0.28, 0.28, 0.05, 10);
        b.rod('iron', [u0, 0.04, v0], [u0, 0.71, v0], 0.045, 0.045, 6);
        b.disc('bronze', u0, v0, 0.70, 0.46, 0.46, 0.03, 12);
        b.disc(marble, u0, v0, 0.73, 0.45, 0.45, 0.05, 12);
        b.disc('ivory', u0 - 0.14, v0 + 0.04, 0.78, 0.10, 0.10, 0.012, 9);
        b.lathe('ivory', u0 - 0.14, v0 + 0.04, 0.792, [[0.045, 0], [0.065, 0.09], [0.055, 0.10]], 7);
        b.disc('#4a2b1a', u0 - 0.14, v0 + 0.04, 0.888, 0.048, 0.048, 0.01, 6);
        b.disc('ivory', u0 + 0.15, v0 - 0.06, 0.78, 0.13, 0.13, 0.015, 9);
        b.disc(cream, u0 + 0.15, v0 - 0.06, 0.795, 0.085, 0.085, 0.05, 7);
        for (const s of [-1, 1]) {
          const cu = u0 + s * 0.86;
          b.disc(oak, cu, v0, 0.43, 0.23, 0.23, 0.045, 8);
          for (const du of [-1, 1]) for (const dv of [-1, 1]) {
            b.rod('iron', [cu + du * 0.15, 0.44, v0 + dv * 0.14],
              [cu + du * 0.17, 0.0, v0 + dv * 0.17], 0.025, 0.022, 4);
          }
          for (const dv of [-1, 1]) {
            b.rod(oak, [cu + s * 0.16, 0.43, v0 + dv * 0.14],
              [cu + s * 0.21, 0.96, v0 + dv * 0.14], 0.03, 0.026, 4);
          }
          b.rod(oak, [cu + s * 0.21, 0.96, v0 - 0.14], [cu + s * 0.21, 0.96, v0 + 0.14], 0.03, 0.03, 4);
          for (const dv of [-0.07, 0, 0.07]) {
            b.box(oak, cu + s * 0.205, 0.72, v0 + dv, 0.032, 0.24, 0.032);
          }
        }
      }

      // Upper storey: cornice, four louvred shutter windows and iron balcony.
      b.box(cream, 0, 5.38, 0.50, 18.90, 0.26, 0.86);
      b.box(cream, 0, 5.64, 0.46, 18.70, 0.14, 0.70);
      for (const u0 of [-6.30, -2.10, 2.10, 6.30]) {
        b.box('#2f4c4a', u0, 6.45, 0.435, 1.72, 2.45, 0.04);
        b.quad('#6d958f', [u0 - 0.62, 6.58, 0.46], [u0 - 0.28, 6.58, 0.46],
          [u0 + 0.55, 8.60, 0.46], [u0 + 0.21, 8.60, 0.46]);
        b.quad('#4d7772', [u0 - 0.10, 6.70, 0.461], [u0 + 0.08, 6.70, 0.461],
          [u0 + 0.68, 7.78, 0.461], [u0 + 0.50, 7.78, 0.461]);
        for (const s of [-1, 1]) {
          b.box(pine, u0 + s * 0.93, 6.37, 0.46, 0.14, 2.61, 0.10);
          b.box(olive, u0 + s * 1.18, 6.45, 0.435, 0.32, 2.45, 0.08);
          for (let k = 0; k < 3; k++) {
            b.box('#556238', u0 + s * 1.18, 6.68 + k * 0.78, 0.48, 0.25, 0.045, 0.03);
          }
        }
        b.box(pine, u0, 8.88, 0.46, 2.12, 0.16, 0.12);
        b.box('ivory', u0, 6.28, 0.54, 2.18, 0.13, 0.28);
        b.box(pine, u0, 6.45, 0.45, 0.055, 2.45, 0.08);
      }
      // Continuous balcony spanning the two middle windows.
      b.box('ivory', 0, 6.20, 0.60, 6.80, 0.12, 0.52);
      b.rod('iron', [-3.28, 6.78, 0.84], [3.28, 6.78, 0.84], 0.038, 0.038, 5);
      for (let k = -5; k <= 5; k++) {
        b.rod('iron', [k * 0.65, 6.32, 0.84], [k * 0.65, 6.78, 0.84], 0.024, 0.024, 4);
      }
      for (const s of [-1, 1]) {
        b.rod('iron', [s * 3.36, 6.32, 0.36], [s * 3.36, 6.78, 0.36], 0.028, 0.028, 4);
        b.rod('iron', [s * 3.36, 6.32, 0.36], [s * 3.36, 6.78, 0.84], 0.028, 0.028, 4);
      }
      // Top cornice, parapet and downpipes.
      b.box(cream, 0, 9.10, 0.52, 18.90, 0.24, 0.80);
      b.box(cream, 0, 9.34, 0.46, 18.70, 0.18, 0.62);
      b.box(cream, 0, 9.52, 0.28, 18.86, 0.22, 0.44);
      for (const s of [-1, 1]) {
        b.rod('iron', [s * 9.15, 0.42, 0.46], [s * 9.15, 9.15, 0.46], 0.042, 0.042, 5);
        for (const y0 of [1.3, 3.6, 6.3, 8.8]) b.box('iron', s * 9.15, y0, 0.48, 0.15, 0.055, 0.16);
      }
    },
  },
  {
    // Securities & Exchange Brokers Association (search.gz 3498 m, 38 E),
    // interpretive exchange hall on the 07X east wall at 3458 m.
    frame: '07X',
    pin: ['Valiasr · Exchange Brokers Hall', 'ولیعصر · کانون کارگزاران بورس و اوراق بهادار', 'landmark',
      'Bronze charging bull, candlestick ticker window and colonnaded exchange frieze',
      'بورس اوراق بهادار کارگزاران کانون کارگزاران stock exchange brokers bull ticker brokerage'],
    eye: [0, 5.0], aim: [0, 1.3], pitch: 0.07,
    solids: [[0, 0.32, 12.9, 0.64], [0, 0.90, 2.95, 1.06],
      [-5.55, 1.36, 0.90, 0.90], [-1.95, 1.36, 0.90, 0.90],
      [1.95, 1.36, 0.90, 0.90], [5.55, 1.36, 0.90, 0.90],
      [-3.75, 0.62, 2.50, 0.50], [3.75, 0.62, 2.50, 0.50]],
    draw(b) {
      const stone = '#d8ccb7', stoneDk = '#b9ab94', marble = '#ede4d2', granite = '#3a3f44',
        bronze = '#96693c', brass = '#d7a653', navy = '#17343c', glass = '#27454e',
        green = '#4aa37a', red = '#c85c4a', gold = '#e3af57';

      // Travertine block wall and granite plinth.
      b.box(stone, 0, -0.06, 0.20, 12.86, 11.82, 0.36);
      b.box(granite, 0, -0.04, 0.38, 12.90, 0.44, 0.14);

      // Four-column portico: plinths, moulded bases, shafts, capitals, abaci.
      for (const u0 of [-5.55, -1.95, 1.95, 5.55]) {
        b.box(stoneDk, u0, 0.0, 1.36, 0.86, 0.42, 0.86);
        b.box(marble, u0, 0.42, 1.36, 0.78, 0.10, 0.78);
        b.lathe(marble, u0, 1.36, 0.52, [[0.43, 0], [0.48, 0.07], [0.43, 0.15], [0.37, 0.20]], 10);
        b.lathe(stone, u0, 1.36, 0.70, [[0.36, 0], [0.35, 2.80], [0.32, 3.24]], 10);
        b.lathe(brass, u0, 1.36, 3.88, [[0.35, 0], [0.35, 0.06]], 10);
        b.lathe(marble, u0, 1.36, 3.94,
          [[0.32, 0], [0.40, 0.08], [0.47, 0.18], [0.50, 0.30], [0.57, 0.42], [0.62, 0.50]], 10);
        b.box(marble, u0, 4.44, 1.36, 1.28, 0.10, 1.28);
      }

      // Entablature, sign frieze, stepped cornice and dentils.
      b.box(stoneDk, 0, 4.54, 0.95, 12.90, 0.40, 1.86);
      b.box(bronze, 0, 4.88, 1.885, 12.70, 0.055, 0.05);
      b.box(stone, 0, 4.94, 0.95, 12.90, 1.56, 1.86);
      b.box(navy, 0, 5.03, 1.88, 10.40, 1.36, 0.10);
      b.box(brass, 0, 4.99, 1.90, 10.50, 0.045, 0.08);
      b.box(brass, 0, 6.37, 1.90, 10.50, 0.045, 0.08);
      b.sign(0, 5.71, 1.935, 9.20, 1.24, 'کانون کارگزاران بورس و اوراق بهادار',
        'SECURITIES & EXCHANGE BROKERS ASSOCIATION', navy, '#fff4d8');
      for (const s of [-1, 1]) {
        for (let k = 0; k < 2; k++) {
          b.box(stoneDk, s * (5.72 + k * 0.38), 5.04, 1.83, 0.20, 1.32, 0.16);
        }
      }
      b.box(marble, 0, 6.50, 1.00, 12.95, 0.22, 2.00);
      b.box(stoneDk, 0, 6.72, 1.08, 13.00, 0.16, 2.16);
      b.box(marble, 0, 6.88, 1.00, 12.90, 0.12, 2.00);

      // Central steps and tall bronze-and-glass doorway.
      b.box(stoneDk, 0, -0.05, 0.90, 2.95, 0.14, 1.05);
      b.box(stone, 0, 0.09, 0.76, 2.75, 0.13, 0.72);
      b.box(marble, 0, 0.22, 0.66, 2.55, 0.13, 0.44);
      b.box('#14262c', 0, 0.35, 0.40, 2.55, 3.50, 0.10);
      for (const s of [-1, 1]) {
        b.box(bronze, s * 1.16, 0.35, 0.48, 0.22, 3.92, 0.26);
        b.box(bronze, s * 1.16, 4.18, 0.48, 0.30, 0.12, 0.32);
      }
      b.box(bronze, 0, 4.18, 0.52, 2.62, 0.34, 0.36);
      for (const s of [-1, 1]) {
        const cx = s * 0.50;
        b.box(bronze, cx, 0.36, 0.50, 0.98, 0.72, 0.12);
        b.box(bronze, cx, 3.12, 0.50, 0.98, 0.23, 0.12);
        for (const t of [-1, 1]) b.box(bronze, cx + t * 0.42, 0.36, 0.50, 0.14, 2.99, 0.12);
        b.box(glass, cx, 1.08, 0.47, 0.70, 2.04, 0.05);
        b.quad('#6d97a1', [cx - 0.28, 1.20, 0.50], [cx - 0.06, 1.20, 0.50],
          [cx + 0.28, 2.86, 0.50], [cx + 0.06, 2.86, 0.50]);
        b.quad('#466f7a', [cx + 0.10, 1.20, 0.501], [cx + 0.22, 1.20, 0.501],
          [cx + 0.44, 2.20, 0.501], [cx + 0.32, 2.20, 0.501]);
        b.box(brass, cx, 2.08, 0.51, 0.70, 0.045, 0.03);
        b.box(brass, cx, 0.44, 0.568, 0.82, 0.22, 0.02);
        b.ball(brass, cx, 0.72, 0.575, 0.11, 0.11, 0.035, 7);
        b.rod(brass, [s * 0.12, 1.22, 0.63], [s * 0.12, 2.05, 0.63], 0.032, 0.032, 6);
        b.rod(brass, [s * 0.12, 1.32, 0.56], [s * 0.12, 1.32, 0.64], 0.025, 0.025, 4);
        b.rod(brass, [s * 0.12, 1.95, 0.56], [s * 0.12, 1.95, 0.64], 0.025, 0.025, 4);
      }
      // Transom glazing and bronze grille.
      b.box(glass, 0, 3.42, 0.47, 2.10, 0.64, 0.06);
      b.quad('#6d97a1', [-0.85, 3.48, 0.506], [0.05, 3.48, 0.506],
        [0.70, 4.00, 0.506], [-0.20, 4.00, 0.506]);
      b.box(bronze, 0, 3.38, 0.50, 2.22, 0.07, 0.14);
      b.box(bronze, 0, 4.10, 0.50, 2.22, 0.07, 0.14);
      for (const u0 of [-0.52, 0.52]) b.box(bronze, u0, 3.42, 0.51, 0.06, 0.64, 0.06);
      b.box('goldLight', 0, 3.97, 0.53, 1.70, 0.04, 0.03);

      // Left bay: bronze charging bull inside a marble-edged niche.
      b.box('#1d2c32', -3.75, 0.55, 0.42, 2.28, 3.30, 0.08);
      for (const u0 of [-4.95, -2.55]) b.box(bronze, u0, 0.48, 0.48, 0.16, 3.45, 0.20);
      b.box(bronze, -3.75, 3.85, 0.49, 2.60, 0.18, 0.24);
      b.box(marble, -3.75, 0.34, 0.62, 2.55, 0.20, 0.46);
      b.box(marble, -3.75, 0.54, 0.66, 1.92, 0.16, 0.42);
      // Stylised bronze bull facing uphill (+u).
      b.ball(bronze, -3.84, 1.36, 0.66, 0.56, 0.35, 0.26, 8);
      b.ball(bronze, -4.20, 1.29, 0.66, 0.33, 0.33, 0.25, 7);
      b.ball(bronze, -3.44, 1.38, 0.66, 0.35, 0.36, 0.26, 7);
      b.ball(bronze, -3.16, 1.48, 0.66, 0.22, 0.28, 0.21, 6);
      b.ball(bronze, -2.98, 1.42, 0.67, 0.20, 0.18, 0.17, 7);
      b.ball(bronze, -2.80, 1.32, 0.69, 0.115, 0.095, 0.105, 6);
      b.ball('#4a3525', -2.70, 1.32, 0.70, 0.045, 0.038, 0.04, 5);
      for (const s of [-1, 1]) {
        b.ball(bronze, -3.06, 1.52, 0.66 + s * 0.17, 0.07, 0.055, 0.04, 5);
        b.rod(bronze, [-3.02, 1.55, 0.66 + s * 0.11],
          [-2.90, 1.72, 0.66 + s * 0.17], 0.055, 0.04, 5);
        b.rod(brass, [-2.90, 1.72, 0.66 + s * 0.17],
          [-2.76, 1.76, 0.66 + s * 0.09], 0.04, 0.022, 5);
        b.rod(bronze, [-3.34, 1.10, 0.66 + s * 0.13],
          [-3.32, 0.70, 0.66 + s * 0.15], 0.09, 0.062, 6);
        b.rod(bronze, [-4.24, 1.06, 0.66 + s * 0.13],
          [-4.30, 0.70, 0.66 + s * 0.14], 0.095, 0.065, 6);
        b.box('#4a3525', -3.32, 0.70, 0.66 + s * 0.15, 0.16, 0.075, 0.15);
        b.box('#4a3525', -4.30, 0.70, 0.66 + s * 0.14, 0.16, 0.075, 0.15);
      }
      b.rod(bronze, [-4.48, 1.42, 0.66], [-4.60, 1.20, 0.68], 0.04, 0.035, 5);
      b.rod(bronze, [-4.60, 1.20, 0.68], [-4.55, 1.04, 0.72], 0.035, 0.024, 5);
      b.box('#5b3d25', -3.75, 4.08, 0.42, 2.40, 0.44, 0.10);
      b.sign(-3.75, 4.30, 0.475, 2.26, 0.38, 'مشاوره سرمایه‌گذاری',
        'INVESTMENT ADVISORY', '#5b3d25', '#fff1d6');

      // Right bay: electronic ticker board with candlesticks and trend line.
      b.box('#1d2c32', 3.75, 0.55, 0.42, 2.28, 3.30, 0.08);
      for (const u0 of [2.55, 4.95]) b.box(bronze, u0, 0.48, 0.48, 0.16, 3.45, 0.20);
      b.box(bronze, 3.75, 3.85, 0.49, 2.60, 0.18, 0.24);
      b.box(marble, 3.75, 0.34, 0.62, 2.55, 0.20, 0.46);
      b.box('#0f242a', 3.75, 0.84, 0.48, 2.02, 2.86, 0.08);
      for (const u0 of [2.70, 4.80]) b.box(bronze, u0, 0.78, 0.53, 0.09, 2.98, 0.10);
      b.box(bronze, 3.75, 3.68, 0.53, 2.20, 0.09, 0.10);
      b.box(bronze, 3.75, 0.76, 0.53, 2.20, 0.09, 0.10);
      for (let k = 0; k < 6; k++) {
        b.box('#36525a', 3.75, 1.26 + k * 0.40, 0.525, 1.72, 0.014, 0.012);
      }
      for (const u0 of [3.05, 3.40, 3.75, 4.10, 4.45]) {
        b.box('#36525a', u0, 1.18, 0.525, 0.014, 2.20, 0.012);
      }
      const lows = [1.36, 1.50, 1.42, 1.78, 1.70, 2.10, 2.28];
      const highs = [2.04, 1.98, 2.24, 2.38, 2.30, 2.78, 3.12];
      for (let i = 0; i < 7; i++) {
        const u0 = 3.08 + i * 0.223, key = i % 3 === 0 ? red : green;
        const lo = lows[i], hi = highs[i];
        b.rod(key, [u0, lo, 0.532], [u0, hi, 0.532], 0.014, 0.014, 4);
        b.box(key, u0, lo + 0.16, 0.542, 0.085, hi - lo - 0.32, 0.035);
      }
      const trend = [[3.08, 1.72], [3.303, 1.76], [3.526, 1.84], [3.749, 2.08],
        [3.972, 2.00], [4.195, 2.46], [4.418, 2.76]];
      for (let i = 1; i < trend.length; i++) {
        b.rod('goldLight', [trend[i - 1][0], trend[i - 1][1], 0.565],
          [trend[i][0], trend[i][1], 0.565], 0.018, 0.018, 4);
      }
      for (let i = 0; i < 5; i++) {
        b.box(i % 2 ? green : red, 2.96 + i * 0.38, 0.94, 0.54, 0.23, 0.10, 0.03);
      }
      b.ball('goldLight', 4.58, 3.56, 0.54, 0.055, 0.055, 0.025, 6);
      b.box('#5b3d25', 3.75, 4.08, 0.42, 2.40, 0.44, 0.10);
      b.sign(3.75, 4.30, 0.475, 2.26, 0.38, 'تالار معاملات',
        'TRADING FLOOR', '#5b3d25', '#fff1d6');

      // Upper storey: flanking pilasters, side windows and central market oculus.
      for (const s of [-1, 1]) {
        b.box(stoneDk, s * 2.30, 7.05, 0.50, 0.42, 4.20, 0.30);
        b.box(marble, s * 2.30, 7.05, 0.52, 0.58, 0.16, 0.42);
        b.box(marble, s * 2.30, 11.05, 0.52, 0.58, 0.20, 0.42);
      }
      // Central circular market medallion.
      for (let i = 0; i < 20; i++) {
        const a = i * Math.PI / 10, c = (i + 1) * Math.PI / 10;
        b.quad('#21464f', [0, 9.18, 0.445],
          [1.68 * Math.cos(a), 9.18 + 1.68 * Math.sin(a), 0.445],
          [1.68 * Math.cos(c), 9.18 + 1.68 * Math.sin(c), 0.445],
          [0, 9.18, 0.445]);
        b.quad(i % 2 ? bronze : '#c99a58',
          [1.68 * Math.cos(a), 9.18 + 1.68 * Math.sin(a), 0.46],
          [1.68 * Math.cos(c), 9.18 + 1.68 * Math.sin(c), 0.46],
          [1.94 * Math.cos(c), 9.18 + 1.94 * Math.sin(c), 0.46],
          [1.94 * Math.cos(a), 9.18 + 1.94 * Math.sin(a), 0.46]);
      }
      for (let i = 0; i < 16; i++) {
        const a = i * Math.PI / 8, c = (i + 1) * Math.PI / 8;
        b.quad(brass,
          [0.84 * Math.cos(a), 9.18 + 0.84 * Math.sin(a), 0.47],
          [0.84 * Math.cos(c), 9.18 + 0.84 * Math.sin(c), 0.47],
          [0.92 * Math.cos(c), 9.18 + 0.92 * Math.sin(c), 0.47],
          [0.92 * Math.cos(a), 9.18 + 0.92 * Math.sin(a), 0.47]);
      }
      // Candlestick columns and rising line inside the oculus.
      for (let i = 0; i < 5; i++) {
        const u0 = -1.0 + i * 0.5, key = i % 2 ? green : red;
        const lo = 8.25 + (i % 2) * 0.20 + i * 0.06, hi = 8.95 + i * 0.22;
        b.rod(key, [u0, lo, 0.478], [u0, hi, 0.478], 0.02, 0.02, 4);
        b.box(key, u0, lo + 0.14, 0.485, 0.13, hi - lo - 0.28, 0.04);
      }
      const line = [[-1.28, 8.62], [-0.62, 8.98], [-0.18, 8.84], [0.36, 9.50],
        [0.74, 9.36], [1.28, 10.08]];
      for (let i = 1; i < line.length; i++) {
        b.rod('goldLight', [line[i - 1][0], line[i - 1][1], 0.51],
          [line[i][0], line[i][1], 0.51], 0.045, 0.045, 5);
      }
      // Side windows with bronze mullions.
      for (const u0 of [-4.45, 4.45]) {
        b.box(glass, u0, 7.55, 0.435, 1.55, 3.00, 0.05);
        b.quad('#6d97a1', [u0 - 0.55, 7.70, 0.465], [u0 - 0.20, 7.70, 0.465],
          [u0 + 0.42, 10.36, 0.465], [u0 + 0.07, 10.36, 0.465]);
        b.quad('#466f7a', [u0 + 0.02, 7.82, 0.466], [u0 + 0.15, 7.82, 0.466],
          [u0 + 0.58, 9.35, 0.466], [u0 + 0.45, 9.35, 0.466]);
        for (const s of [-1, 1]) b.box(bronze, u0 + s * 0.84, 7.47, 0.49, 0.13, 3.16, 0.14);
        b.box(bronze, u0, 10.56, 0.49, 1.82, 0.14, 0.14);
        b.box(marble, u0, 7.33, 0.56, 1.92, 0.15, 0.30);
        b.box(bronze, u0, 7.55, 0.47, 0.055, 3.00, 0.08);
        b.box(bronze, u0, 9.00, 0.47, 1.55, 0.05, 0.08);
      }
      // Dentil course, crowning cornice and parapet.
      for (let i = 0; i < 21; i++) {
        b.box('ivory', -5.50 + i * 0.55, 10.91, 0.50, 0.22, 0.14, 0.24);
      }
      b.box(marble, 0, 11.05, 1.00, 12.92, 0.22, 2.00);
      b.box(stoneDk, 0, 11.27, 1.08, 13.00, 0.20, 2.16);
      b.box(marble, 0, 11.47, 1.00, 12.86, 0.29, 2.00);
    },
  },
];
