// Valiasr 2500–3000 m (segment 06, uphill from below Motahhari to past Shafa).
// Wall lots, widths and heights: target/valiasr/06.txt and frames.json.
// Trades/POIs: data/search.gz via 06.txt (Tandis 2524 m, Bank Melli 2581 m,
// auto showroom 2747 m, Taco Sun 2924 m). The elevations, displays, vault,
// cars, counter and lettering are original street-scale interpretations fitted
// to the mapped walls, not surveyed reconstructions or copied shop designs.
export default [
  {
    // Tandis Bookstore POI (2524 m, 2E; 888,-2564) is likely a street-address
    // node. East wall 06B (31E) carries this original book-arcade frontage.
    frame: '06B',
    pin: ['Valiasr · Tandis Book Arcade', 'ولیعصر · کتاب‌سرای تندیس', 'shop',
      'An open-book relief crowns the brick arcade on the east wall below Motahhari',
      'Tandis Ketabsara bookstore books stationery Valiasr east کتاب‌سرای تندیس کتاب‌فروشی ولیعصر'],
    eye: [1.6, 9.2], aim: [0, 2.8], pitch: 0.17,
    solids: [[0, 0.3, 18.8, 0.6], [-5.57, 0.66, 5.96, 0.82],
      [5.57, 0.66, 5.96, 0.82], [0, 0.98, 4.95, 0.98]],
    draw(b) {
      const brick = '#7a4537', brickDark = '#59312a', stone = '#d8c6a6';
      const stoneDark = '#b49b77', bronze = '#b08046', paper = '#f5ead2';
      const ink = '#24433f', deep = '#143438';
      const covers = ['#c2563d', '#e2ad4c', '#3a8a84', '#2f5b83', '#8d4b65',
        '#efe0ba', '#657440', '#b84a3d', '#d6c59d'];

      // Main brick mass, stone plinth and ground-floor stone piers.
      b.box(brick, 0, -0.04, 0.2, 18.8, 13.6, 0.4);
      b.box(stoneDark, 0, -0.05, 0.44, 18.92, 0.62, 0.68);
      b.box(stone, 0, 0.55, 0.48, 18.92, 0.1, 0.74);
      for (const x of [-8.98, -2.42, 2.42, 8.98]) {
        const w = Math.abs(x) > 8 ? 0.95 : 0.44;
        b.box(stone, x, 0.62, 0.55, w, 3.42, 0.56);
        b.box(stoneDark, x, 0.62, 0.84, w + 0.08, 0.22, 0.12);
        b.box(bronze, x, 3.9, 0.83, w + 0.06, 0.09, 0.13);
      }

      // Two glazed display bays with four shelves of spines and face-out books.
      for (const s of [-1, 1]) {
        const c = s * 5.57;
        b.box(deep, c, 0.72, 0.45, 5.7, 3.12, 0.1);
        b.box(bronze, c, 0.66, 0.58, 5.86, 0.14, 0.26);
        b.box(bronze, c, 3.8, 0.58, 5.86, 0.18, 0.26);
        for (const e of [-2.86, 2.86]) b.box(bronze, c + e, 0.79, 0.58, 0.14, 3.03, 0.26);
        for (const e of [-0.95, 0.95]) b.box(bronze, c + e, 0.79, 0.57, 0.06, 3.0, 0.18);
        b.box('goldLight', c, 3.68, 0.54, 5.1, 0.05, 0.05);
        b.box('#5a352c', c, 0.14, 0.56, 5.84, 0.48, 0.15);
        b.box(stoneDark, c, 0.58, 0.58, 5.86, 0.09, 0.2);

        const shelfY = [1.04, 1.72, 2.4, 3.08];
        for (const y of shelfY) b.box(bronze, c, y, 0.6, 5.56, 0.065, 0.32);
        for (let row = 0; row < 4; row++) {
          const baseY = shelfY[row] + 0.065;
          for (let i = 0; i < 15; i++) {
            const u = c + (i - 7) * 0.355 + (((i * 7 + row * 3) % 5) - 2) * 0.008;
            if ((i + row * 2) % 11 === 6) continue;
            const w = 0.17 + ((i * 5 + row * 7) % 4) * 0.026;
            const h = 0.38 + ((i * 3 + row * 5) % 5) * 0.038;
            b.box(covers[(i * 3 + row * 5) % covers.length], u, baseY,
              0.62 + (i % 2) * 0.015, w, h, 0.2);
            if ((i + row) % 3 === 0)
              b.box(paper, u, baseY + h * 0.62, 0.73, w * 0.82, 0.045, 0.012);
          }
        }
        for (const [fu, fy, fc] of [[-1.55, 2.46, s < 0 ? '#d9694c' : '#e6b64c'],
          [1.45, 2.44, s < 0 ? '#2f7f7d' : '#5d84a8']]) {
          b.box('#2a4a4d', c + fu, fy, 0.78, 0.72, 0.82, 0.05);
          b.box(fc, c + fu, fy + 0.05, 0.81, 0.62, 0.7, 0.035);
          b.box(paper, c + fu, fy + 0.56, 0.833, 0.5, 0.1, 0.012);
          b.box(paper, c + fu - 0.1, fy + 0.18, 0.833, 0.12, 0.32, 0.012);
        }
        b.box(bronze, c, 0.92, 0.9, 5.3, 0.055, 0.055);
        for (const e of [-2.5, 0, 2.5])
          b.rod(bronze, [c + e, 0.92, 0.9], [c + e, 0.7, 0.62], 0.028, 0.028, 5);
      }

      // Central pointed portal with stepped stone corbels around a teal recess.
      b.box(deep, 0, 0.56, 0.46, 4.38, 3.48, 0.1);
      const half = [2.1, 1.92, 1.66, 1.32, 0.92, 0.52, 0.14];
      for (let i = 0; i < half.length; i++) {
        const y = 4.04 + i * 0.28, hw = half[i], ow = hw + 0.62;
        b.box(deep, 0, y, 0.46, hw * 2 + 0.04, 0.28, 0.1);
        for (const s of [-1, 1]) {
          b.box(stone, s * (hw + ow) / 2, y, 0.66, ow - hw, 0.28, 0.6);
          b.box(bronze, s * (hw + 0.06), y + 0.02, 0.72, 0.05, 0.24, 0.14);
        }
      }
      b.box(stone, 0, 6.0, 0.68, 0.66, 0.28, 0.68);
      b.box(stoneDark, 0, 6.28, 0.7, 0.42, 0.12, 0.8);
      for (const x of [-2.42, 2.42]) b.box(stoneDark, x, 0.62, 0.82, 0.1, 3.42, 0.1);

      // Double glass doors, fanlight strip and small entrance sign.
      b.box('#1a4a4e', 0, 0.66, 0.54, 2.06, 2.38, 0.07);
      b.box('#11373c', 0, 0.7, 0.58, 1.96, 2.28, 0.04);
      b.box(bronze, 0, 0.66, 0.6, 0.07, 2.38, 0.07);
      for (const x of [-0.5, 0.5]) {
        b.box('#2a666a', x, 0.82, 0.605, 0.82, 0.86, 0.02);
        b.box('#2a666a', x, 1.78, 0.605, 0.82, 0.96, 0.02);
        b.rod('bronze', [x > 0 ? 0.09 : -0.09, 1.12, 0.64],
          [x > 0 ? 0.09 : -0.09, 1.94, 0.64], 0.032, 0.032, 5);
      }
      b.box(bronze, 0, 1.32, 0.635, 1.72, 0.075, 0.055);
      b.box('goldLight', 0, 3.08, 0.56, 1.8, 0.08, 0.06);
      b.sign(0, 3.42, 0.6, 1.55, 0.36, 'ورود', 'ENTRANCE', '#123c3b', '#f6e5c3');
      b.box('porcelain', 0, 0.02, 1.12, 4.9, 0.14, 0.62);
      b.box(stone, 0, 0.14, 0.86, 4.62, 0.14, 0.56);
      b.box(bronze, 0, 0.12, 1.435, 4.94, 0.035, 0.03);

      // Frieze signs over the shopfront.
      b.box(stone, 0, 4.02, 0.5, 18.9, 1.22, 0.42);
      b.box(stoneDark, 0, 5.24, 0.58, 19.0, 0.16, 0.68);
      b.box(bronze, 0, 4.04, 0.74, 18.86, 0.07, 0.08);
      b.sign(0, 4.62, 0.78, 7.45, 1.0, 'کتاب‌سرای تندیس', 'TANDIS BOOKSTORE', '#163f3d', '#f7e8c5');
      b.sign(-6.52, 4.62, 0.76, 4.1, 0.68, 'کتاب‌های عمومی', 'GENERAL BOOKS', '#31423c', '#f2dfb8');
      b.sign(6.52, 4.62, 0.76, 4.1, 0.68, 'کتاب کودک', 'CHILDREN’S BOOKS', '#31423c', '#f2dfb8');

      // Arched brick niche above the doorway and the sculptural open book.
      b.box(brickDark, 0, 5.4, 0.42, 7.35, 2.8, 0.12);
      for (let i = 0; i < 4; i++)
        b.box(brickDark, 0, 8.2 + i * 0.26, 0.42, 6.2 - i * 1.32, 0.26, 0.12);
      for (const s of [-1, 1]) {
        b.box(stone, s * 3.76, 5.4, 0.5, 0.22, 3.75, 0.42);
        b.box(stone, s * 3.1, 8.26, 0.5, 1.18, 0.22, 0.42);
        b.box(stone, s * 1.88, 8.54, 0.5, 1.28, 0.22, 0.42);
        b.box(stone, s * 0.7, 8.82, 0.5, 1.1, 0.22, 0.42);
        b.box(bronze, s * 2.92, 5.58, 0.52, 0.06, 5.52, 0.64);
      }
      // Covers sit a little behind the paper; pages face +v.
      b.quad('#1b5553', [-3.18, 6.42, 0.95], [0, 5.94, 1.16],
        [0, 8.42, 1.16], [-2.9, 8.9, 0.95]);
      b.quad('#1b5553', [0, 5.94, 1.16], [3.18, 6.42, 0.95],
        [2.9, 8.9, 0.95], [0, 8.42, 1.16]);
      b.quad(paper, [-3.05, 6.55, 0.975], [0, 6.08, 1.185],
        [0, 8.53, 1.185], [-2.78, 9.0, 0.975]);
      b.quad(paper, [0, 6.08, 1.185], [3.05, 6.55, 0.975],
        [2.78, 9.0, 0.975], [0, 8.53, 1.185]);
      for (let j = 0; j < 6; j++) {
        const t0 = 0.18 + j * 0.115, t1 = t0 + 0.042;
        const s0 = 0.18 + (j % 2) * 0.04, s1 = 0.78 - (j % 3) * 0.08;
        for (const q of [-1, 1]) {
          const sa = q > 0 ? s0 : s1, sb = q > 0 ? s1 : s0;
          const ua0 = q * sa * (3.05 - 0.27 * t0), ya0 = 6.08 + 0.47 * sa + 2.45 * t0;
          const ub0 = q * sb * (3.05 - 0.27 * t0), yb0 = 6.08 + 0.47 * sb + 2.45 * t0;
          const ua1 = q * sa * (3.05 - 0.27 * t1), ya1 = 6.08 + 0.47 * sa + 2.45 * t1;
          const ub1 = q * sb * (3.05 - 0.27 * t1), yb1 = 6.08 + 0.47 * sb + 2.45 * t1;
          const va = 1.18 - 0.21 * sa + 0.03, vb = 1.18 - 0.21 * sb + 0.03;
          b.quad(ink, [ua0, ya0, va], [ub0, yb0, vb], [ub1, yb1, vb], [ua1, ya1, va]);
        }
      }
      b.rod(bronze, [0, 5.95, 1.2], [0, 8.56, 1.2], 0.085, 0.085, 6);
      b.quad('#a8393d', [0.08, 6.05, 1.23], [0.32, 6.05, 1.21],
        [0.52, 5.34, 1.25], [0.28, 5.34, 1.27]);
      for (const s of [-1, 1]) {
        b.rod(bronze, [s * 2.9, 5.56, 0.52], [s * 2.9, 7.42, 0.99], 0.055, 0.055, 6);
        b.rod(bronze, [s * 1.35, 5.56, 0.52], [s * 1.35, 6.85, 0.98], 0.04, 0.04, 5);
      }

      // Brick wings with pilasters, sash windows, tile bands and sills.
      for (const s of [-1, 1]) {
        b.box(brickDark, s * 4.26, 5.42, 0.58, 0.46, 7.94, 0.4);
        b.box(brickDark, s * 5.86, 5.42, 0.58, 0.38, 7.94, 0.4);
        b.box(brickDark, s * 7.38, 5.42, 0.58, 0.38, 7.94, 0.4);
        b.box(brickDark, s * 8.86, 5.42, 0.58, 0.56, 7.94, 0.4);
        for (let i = 0; i < 3; i++) {
          const wx = s * (5.1 + i * 1.48);
          for (let r = 0; r < 2; r++) {
            const wy = 6.22 + r * 3.35;
            const lit = (i + r + (s > 0 ? 1 : 0)) % 3 === 0;
            b.box('#1d444b', wx, wy, 0.46, 1.06, 2.0, 0.1);
            b.box(lit ? '#e2b466' : '#2d5c63', wx, wy + 0.1, 0.52, 0.86, 1.78, 0.05);
            b.box(bronze, wx, wy - 0.04, 0.55, 1.14, 0.09, 0.16);
            b.box(bronze, wx, wy + 1.95, 0.55, 1.14, 0.09, 0.16);
            for (const e of [-0.5, 0.5]) b.box(bronze, wx + e, wy + 0.04, 0.55, 0.07, 1.88, 0.13);
            b.box(bronze, wx, wy + 0.96, 0.57, 1.0, 0.05, 0.08);
            b.box(bronze, wx, wy + 0.1, 0.57, 0.055, 1.78, 0.07);
            b.box(stoneDark, wx, wy - 0.14, 0.62, 1.26, 0.1, 0.28);
          }
        }
        for (let i = 0; i < 7; i++) {
          const tx = s * (4.65 + i * 0.62);
          b.box(i % 2 ? 'teal' : 'faience', tx, 8.86, 0.6, 0.55, 0.34, 0.15);
          b.box(i % 2 ? 'azure' : 'ivory', tx, 8.98, 0.68, 0.24, 0.11, 0.04);
          b.box(i % 2 ? 'faience' : 'teal', tx, 11.86, 0.6, 0.55, 0.3, 0.15);
        }
        // Wall lanterns on the inner brick piers.
        b.box(bronze, s * 4.26, 7.15, 0.86, 0.07, 0.07, 0.34);
        b.ball('goldLight', s * 4.26, 7.05, 1.02, 0.13, 0.19, 0.13, 7);
      }
      // String courses, cornice and stepped brick parapet.
      b.box(stoneDark, 0, 9.2, 0.6, 18.96, 0.16, 0.72);
      b.box(stone, 0, 12.22, 0.58, 18.96, 0.14, 0.68);
      b.box(stoneDark, 0, 13.24, 0.6, 19.0, 0.18, 0.74);
      b.box(bronze, 0, 13.42, 0.56, 19.0, 0.1, 0.62);
      b.box(brickDark, 0, 13.52, 0.28, 5.6, 0.86, 0.4);
      b.box(stone, 0, 14.38, 0.3, 5.9, 0.16, 0.5);
      for (let i = -7; i <= 7; i++) {
        if (Math.abs(i) < 3) continue;
        b.box(brickDark, i * 1.18, 13.52, 0.28, 0.62, 0.54, 0.38);
        b.box(stone, i * 1.18, 14.06, 0.29, 0.44, 0.24, 0.46);
      }
    },
  },
  {
    // Bank Melli Iran POI (2581 m, 22E; 940,-2612) sits uphill on the same
    // east-side block. Original travertine bank frontage on wall 06C: the
    // circular vault door, safe-deposit window and twin ATMs are interpretive.
    frame: '06C',
    pin: ['Valiasr · Bank Melli · Motahhari', 'ولیعصر · بانک ملی ایران', 'landmark',
      'A circular vault door and twin ATMs sit behind a travertine grid near Motahhari',
      'Bank Melli Iran banking ATM vault Motahhari Valiasr بانک ملی ایران خودپرداز خزانه مطهری'],
    eye: [1.1, 4.2], aim: [0, 2.4], pitch: 0.19,
    solids: [[0, 0.28, 10.82, 0.56], [0, 0.88, 3.15, 1.76],
      [-3.0, 0.48, 2.82, 0.8], [3.0, 0.52, 2.82, 0.92]],
    draw(b) {
      const trav = '#d3c3a3', travDark = '#b6a17d', dark = '#332d28';
      const bronze = '#947243', teal = '#1c5756';
      b.box(trav, 0, -0.05, 0.22, 10.8, 13.55, 0.44);
      b.box(dark, 0, -0.05, 0.46, 10.86, 0.55, 0.72);

      // Fluted end pylons and slim stone mullions between the three bays.
      for (const s of [-1, 1]) {
        b.box(travDark, s * 4.95, 0, 0.62, 1.02, 5.1, 0.68);
        for (let i = -2; i <= 2; i++)
          b.box('#8d7a5f', s * 4.95 + i * 0.17, 0.2, 0.97, 0.045, 4.72, 0.045);
        b.box(trav, s * 4.95, 5.04, 0.66, 1.04, 0.2, 0.86);
      }
      for (const x of [-1.52, 1.52]) b.box(travDark, x, 0.55, 0.6, 0.32, 3.9, 0.62);

      // Left bay: steel vault door with radial bolts, hinges, wheel and spokes.
      b.box('#143840', -3.0, 0.78, 0.48, 2.56, 3.6, 0.08);
      b.box(bronze, -3.0, 0.72, 0.57, 2.82, 0.14, 0.26);
      b.box(bronze, -3.0, 4.3, 0.57, 2.82, 0.14, 0.26);
      for (const e of [-1.38, 1.38]) b.box(bronze, -3.0 + e, 0.8, 0.57, 0.12, 3.56, 0.24);
      b.rod(bronze, [-3.0, 2.18, 0.6], [-3.0, 2.18, 0.96], 1.02, 1.02, 20);
      b.rod('steel', [-3.0, 2.18, 0.96], [-3.0, 2.18, 1.05], 0.9, 0.9, 20);
      b.rod('#2d5559', [-3.0, 2.18, 1.05], [-3.0, 2.18, 1.075], 0.68, 0.68, 18);
      b.rod('steel', [-3.0, 2.18, 1.075], [-3.0, 2.18, 1.2], 0.26, 0.22, 12);
      b.rod(bronze, [-3.0, 2.18, 1.2], [-3.0, 2.18, 1.3], 0.12, 0.1, 10);
      for (let i = 0; i < 12; i++) {
        const a = i * Math.PI / 6;
        const bu = -3.0 + 0.79 * Math.cos(a), by = 2.18 + 0.79 * Math.sin(a);
        b.rod('bronze', [bu, by, 1.04], [bu, by, 1.13], 0.065, 0.065, 6);
      }
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4, c = a + Math.PI / 8;
        b.rod('steel', [-3.0 + 0.4 * Math.cos(a), 2.18 + 0.4 * Math.sin(a), 1.32],
          [-3.0 + 0.4 * Math.cos(c), 2.18 + 0.4 * Math.sin(c), 1.32], 0.052, 0.052, 6);
      }
      for (let i = 0; i < 4; i++) {
        const a = i * Math.PI / 2 + Math.PI / 4;
        b.rod('steel', [-3.0, 2.18, 1.28],
          [-3.0 + 0.4 * Math.cos(a), 2.18 + 0.4 * Math.sin(a), 1.32], 0.05, 0.042, 6);
      }
      for (const y of [1.55, 2.82])
        b.box('steel', -4.04, y, 1.0, 0.18, 0.28, 0.22);
      b.sign(-3.0, 3.92, 0.64, 2.35, 0.46, 'خدمات بانکی', 'BANKING SERVICES', '#123f3d', '#f2dfb6');

      // Centre bay: bronze-framed doors, tiled fanlight and two stone steps.
      b.box('#143840', 0, 0.56, 0.48, 2.62, 3.7, 0.08);
      b.box(bronze, 0, 0.5, 0.57, 2.86, 0.16, 0.26);
      b.box(bronze, 0, 4.04, 0.57, 2.86, 0.18, 0.26);
      for (const e of [-1.4, 1.4]) b.box(bronze, e, 0.6, 0.57, 0.12, 3.48, 0.24);
      b.box('#e0b05c', 0, 3.26, 0.54, 2.5, 0.72, 0.05);
      b.box('goldLight', 0, 3.6, 0.574, 2.44, 0.05, 0.05);
      for (let i = 0; i < 5; i++) {
        b.box(i % 2 ? 'teal' : 'azure', -0.96 + i * 0.48, 3.38, 0.585, 0.4, 0.48, 0.035);
        b.box(i % 2 ? 'ivory' : 'goldLight', -0.96 + i * 0.48, 3.54, 0.61, 0.22, 0.16, 0.025);
      }
      b.box('#1b4a51', 0, 0.62, 0.54, 2.48, 2.56, 0.08);
      for (const s of [-1, 1]) {
        b.box('#2a646a', s * 0.6, 0.66, 0.59, 1.1, 1.2, 0.03);
        b.box('#2a646a', s * 0.6, 1.94, 0.59, 1.1, 1.16, 0.03);
        b.rod(bronze, [s * 0.1, 1.15, 0.64], [s * 0.1, 1.95, 0.64], 0.035, 0.035, 6);
        b.box(bronze, s * 0.03, 0.62, 0.6, 0.055, 2.56, 0.06);
      }
      b.box(bronze, 0, 1.78, 0.63, 2.34, 0.07, 0.05);
      b.box('#c3b08d', 0, 0, 1.33, 3.12, 0.12, 0.86);
      b.box(trav, 0, 0.12, 0.98, 2.94, 0.14, 0.72);
      b.box(bronze, 0, 0.1, 1.74, 3.16, 0.035, 0.035);

      // Right bay: twin ivory ATMs with lit screens, keypads and cash slots.
      b.box('#143840', 3.0, 0.74, 0.48, 2.56, 3.74, 0.08);
      b.box(bronze, 3.0, 0.66, 0.57, 2.82, 0.14, 0.26);
      b.box(bronze, 3.0, 4.32, 0.57, 2.82, 0.14, 0.26);
      for (const e of [-1.38, 1.38]) b.box(bronze, 3.0 + e, 0.74, 0.57, 0.12, 3.66, 0.24);
      for (const x of [2.42, 3.58]) {
        b.box('steel', x, 0.56, 0.68, 1.0, 0.38, 0.42);
        b.box('ivory', x, 0.94, 0.66, 0.94, 1.68, 0.42);
        b.box(dark, x, 0.94, 0.875, 0.86, 0.38, 0.035);
        b.box('#1c5d62', x, 1.42, 0.865, 0.76, 0.62, 0.035);
        b.box('goldLight', x, 1.85, 0.885, 0.66, 0.07, 0.02);
        b.box('slate', x + 0.22, 1.46, 0.885, 0.22, 0.3, 0.025);
        for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++)
          b.box('metal', x + 0.15 + i * 0.065, 1.5 + j * 0.075, 0.9, 0.045, 0.045, 0.02);
        b.box(dark, x - 0.22, 1.6, 0.9, 0.3, 0.055, 0.025);
        b.box(bronze, x, 1.09, 0.895, 0.62, 0.11, 0.03);
        b.box(bronze, x, 0.94, 0.86, 0.035, 1.68, 0.04);
      }
      b.sign(3.0, 3.98, 0.665, 2.28, 0.46, 'خودپرداز', 'ATM', '#123f3d', '#f2dfb6');

      // Travertine frieze, tiled side panels and the main bilingual nameplate.
      b.box(trav, 0, 4.48, 0.56, 10.86, 1.24, 0.56);
      b.box(bronze, 0, 4.5, 0.85, 10.86, 0.07, 0.08);
      b.box(travDark, 0, 5.7, 0.62, 10.9, 0.16, 0.78);
      b.sign(0, 5.11, 0.88, 7.7, 1.0, 'بانک ملی ایران', 'BANK MELLI IRAN', '#153f3c', '#f2e2bd');
      for (const s of [-1, 1]) {
        for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++)
          b.box((r + c) % 2 ? 'faience' : 'teal',
            s * (4.6 + c * 0.34), 4.72 + r * 0.31, 0.87, 0.3, 0.27, 0.06);
      }

      // Upper storey: tall travertine piers, bronze-tinted windows, tile spandrels.
      for (const u of [-4.85, -3.24, -1.62, 0, 1.62, 3.24, 4.85]) {
        b.box(travDark, u, 5.86, 0.58, 0.54, 8.16, 0.48);
        b.box(trav, u, 5.86, 0.82, 0.4, 8.1, 0.08);
      }
      for (let i = 0; i < 6; i++) {
        const wx = -4.05 + i * 1.62;
        for (let r = 0; r < 2; r++) {
          const wy = 6.48 + r * 3.62, wh = r ? 2.5 : 2.72;
          b.box('#1c4149', wx, wy, 0.47, 1.02, wh, 0.1);
          const lit = (i * 2 + r) % 5 === 0;
          b.box(lit ? '#d7aa62' : '#2c5960', wx, wy + 0.08, 0.53, 0.86, wh - 0.16, 0.04);
          b.box(bronze, wx, wy - 0.05, 0.56, 1.1, 0.1, 0.16);
          b.box(bronze, wx, wy + wh - 0.04, 0.56, 1.1, 0.1, 0.16);
          b.box(bronze, wx, wy + wh / 2, 0.57, 0.96, 0.055, 0.09);
          for (const e of [-0.52, 0.52]) b.box(bronze, wx + e, wy + 0.02, 0.56, 0.07, wh, 0.14);
        }
        b.box(i % 2 ? 'faience' : 'teal', wx, 9.36, 0.58, 1.0, 0.5, 0.2);
      }
      b.box(travDark, 0, 9.2, 0.56, 10.86, 0.16, 0.58);
      for (const s of [-1, 1]) {
        b.box(travDark, s * 4.85, 5.9, 0.95, 0.3, 8.05, 0.2);
        b.box(bronze, s * 4.85, 6.5, 1.06, 0.12, 6.8, 0.08);
        b.box(bronze, s * 4.85, 6.85, 0.96, 0.1, 0.1, 0.34);
        b.ball('goldLight', s * 4.85, 6.96, 1.15, 0.15, 0.2, 0.15, 7);
      }
      b.box(trav, 0, 12.8, 0.56, 10.86, 0.36, 0.58);
      b.box(travDark, 0, 13.16, 0.62, 10.92, 0.18, 0.78);
      b.box(bronze, 0, 13.34, 0.58, 10.92, 0.1, 0.62);
      b.box(trav, 0, 13.44, 0.34, 10.78, 0.5, 0.46);
      for (let i = -4; i <= 4; i++)
        b.box(i % 2 ? 'teal' : 'faience', i * 1.16, 13.58, 0.58, 0.88, 0.22, 0.06);
    },
  },
  {
    // Auto showroom POI (2747 m, 33W; 994,-2751) lies on this west-side block.
    // Wall 06H gets an original glass showroom and two unbranded display cars;
    // Motahhari BRT stop is nearby at 2756 m. Not a surveyed dealer elevation.
    frame: '06H',
    pin: ['Valiasr · Motahhari Auto Gallery', 'ولیعصر · نمایشگاه خودرو', 'shop',
      'Two display cars turn on steel turntables under the long showroom canopy',
      'auto showroom car dealership Motahhari Valiasr نمایشگاه خودرو مطهری ماشین ولیعصر'],
    eye: [0, 6.6], aim: [0, 2.6], pitch: 0.16,
    solids: [[0, 0.3, 19.8, 0.6], [-9.15, 0.62, 1.5, 0.86],
      [9.15, 0.62, 1.5, 0.86], [-4.65, 1.62, 7.1, 2.36],
      [4.65, 1.62, 7.1, 2.36], [0, 0.9, 2.3, 0.8]],
    draw(b) {
      const stone = '#c9bea9', stoneDark = '#a89981', charcoal = '#26363c';
      const dark = '#182c33', bronze = '#b0834c', steel = '#9aa4a5';
      const glass = '#1e434d', glow = '#e8bf70';

      // Masonry shell, dark plinth and glazed showroom backdrop.
      b.box(stoneDark, 0, -0.05, 0.22, 19.6, 10.1, 0.44);
      b.box(charcoal, 0, -0.05, 0.32, 19.8, 0.46, 0.62);
      b.box('#16353d', 0, 0.38, 0.46, 16.4, 4.6, 0.14);
      b.box('goldLight', 0, 4.44, 0.545, 15.8, 0.05, 0.03);
      for (const s of [-1, 1]) {
        b.box('#214953', s * 4.55, 2.2, 0.545, 2.4, 1.5, 0.025);
        b.box(bronze, s * 4.55, 2.14, 0.56, 2.2, 0.06, 0.025);
        b.box('#2f6970', s * 4.55, 2.9, 0.56, 1.9, 0.48, 0.025);
      }

      // Stone end pylons with grooves, red bands and wheel-rim bosses.
      for (const s of [-1, 1]) {
        b.box(stone, s * 9.15, 0.2, 0.62, 1.5, 5.0, 0.86);
        for (let i = 0; i < 3; i++)
          b.box(stoneDark, s * 9.15, 1.15 + i * 1.15, 1.06, 1.32, 0.08, 0.08);
        b.box(bronze, s * 8.83, 0.22, 0.92, 0.14, 4.95, 0.36);
        b.box('#a53c32', s * 9.15, 4.25, 1.08, 0.9, 0.42, 0.06);
        const rim = [[3.45, 1.05, 1.14, 0.34, 12, '#1b2326'],
          [3.45, 1.14, 1.17, 0.21, 10, 'steel'],
          [3.45, 1.17, 1.19, 0.08, 8, bronze]];
        for (const [ry, v0, v1, r, n, key] of rim)
          b.rod(key, [s * 9.15, ry, v0], [s * 9.15, ry, v1], r, r, n);
      }

      // Two plinths with steel turntables and original unbranded display cars.
      const cars = [[-4.55, '#efe2c2', '#b64a3b', '#d9c8a4', 0],
        [4.55, '#2e7f96', '#d7b068', '#1f5c70', 1]];
      for (const s of [-1, 1]) {
        const bx = s * 4.65;
        b.box(charcoal, bx, 0.36, 1.6, 7.1, 0.22, 2.3);
        b.box(stone, bx, 0.36, 2.76, 7.1, 0.12, 0.06);
        b.disc(bronze, bx, 1.58, 0.49, 2.64, 1.17, 0.11, 18);
        b.disc(steel, bx, 1.58, 0.6, 2.48, 1.06, 0.02, 18);
      }
      for (const [cx, tint, trim, roofTint, kind] of cars) {
        const vC = 1.55;
        b.box(tint, cx, 0.74, vC, 4.42, 0.6, 1.6);
        b.box(trim, cx, 1.34, vC, 4.48, 0.08, 1.64);
        b.box(tint, cx - 1.55, 1.34, vC, 1.3, 0.14, 1.48);
        b.box(tint, cx + 1.62, 1.34, vC, 1.16, 0.12, 1.46);
        const cabW = kind ? 2.12 : 1.82, cabU = kind ? cx + 0.12 : cx + 0.42;
        b.box(roofTint, cabU, 1.38, vC, cabW, 0.6, 1.34);
        b.box(tint, cabU, 1.98, vC, cabW - 0.18, 0.08, 1.22);
        b.box(trim, cabU, 1.34, vC, cabW + 0.06, 0.06, 1.38);
        const wv = vC + 0.7, winW = (cabW - 0.42) / 2 - 0.04;
        for (const e of [-1, 1]) {
          const wu = cabU + e * ((cabW - 0.42) / 4 + 0.05);
          b.box('#17343b', wu, 1.48, wv, winW, 0.4, 0.04);
          b.box('#3e7078', wu - winW * 0.18, 1.53, wv + 0.024, winW * 0.3, 0.3, 0.012);
        }
        b.box('#5b4a3a', cabU + 0.05, 0.78, vC + 0.806, 0.035, 0.56, 0.012);
        b.box(bronze, cabU + 0.62, 1.16, vC + 0.82, 0.28, 0.055, 0.035);
        for (const e of [-2.21, 2.21]) b.box(steel, cx + e, 0.78, vC, 0.14, 0.17, 1.68);
        for (const sv of [-1, 1]) {
          b.box('goldLight', cx - 2.22, 1.08, vC + sv * 0.42, 0.05, 0.16, 0.28);
          b.box('red', cx + 2.22, 1.08, vC + sv * 0.46, 0.05, 0.14, 0.26);
        }
        for (const e of [-1.42, 1.42]) for (const sv of [-1, 1]) {
          const vw0 = vC + sv * 0.8 - (sv > 0 ? 0 : 0.09);
          const vw1 = vw0 + 0.07;
          b.rod('#1b2326', [cx + e, 0.98, vw0], [cx + e, 0.98, vw1], 0.36, 0.36, 12);
          b.rod(steel, [cx + e, 0.98, vw1], [cx + e, 0.98, vw1 + sv * 0.02], 0.21, 0.21, 10);
          b.rod(trim, [cx + e, 0.98, vw1 + sv * 0.02],
            [cx + e, 0.98, vw1 + sv * 0.03], 0.08, 0.08, 8);
        }
      }

      // Central glazed entrance between stone jambs, lit transom and two steps.
      for (const s of [-1, 1]) {
        b.box(stone, s * 1.29, 0.35, 0.62, 0.38, 4.65, 0.86);
        b.box(bronze, s * 1.11, 0.4, 0.92, 0.08, 4.5, 0.18);
      }
      b.box(dark, 0, 0.55, 0.5, 2.1, 3.85, 0.1);
      b.box('#1b4149', 0, 0.6, 0.58, 2.02, 2.62, 0.08);
      for (const s of [-1, 1]) {
        b.box('#2e6770', s * 0.48, 0.66, 0.63, 0.84, 1.15, 0.03);
        b.box('#2e6770', s * 0.48, 1.9, 0.63, 0.84, 1.18, 0.03);
        b.rod(bronze, [s * 0.08, 1.15, 0.68], [s * 0.08, 1.98, 0.68], 0.032, 0.032, 6);
      }
      b.box(bronze, 0, 1.77, 0.66, 1.94, 0.06, 0.05);
      b.box('goldLight', 0, 3.3, 0.57, 1.86, 0.07, 0.05);
      b.box(stone, 0, 0, 1.02, 2.36, 0.13, 0.56);
      b.box(stoneDark, 0, 0.13, 0.9, 2.2, 0.13, 0.52);
      b.box(bronze, 0, 0.1, 1.3, 2.4, 0.035, 0.03);
      b.box('#17363d', 0, 4.05, 0.62, 5.8, 0.55, 0.36);
      b.sign(0, 4.32, 0.82, 5.5, 0.46, 'خودروهای صفر و کارکرده', 'NEW & USED CARS', '#17363d', '#f0d9a8');
      b.sign(0, 3.56, 0.65, 1.72, 0.34, 'بازدید روزانه', 'OPEN DAILY', '#2b5559', '#f2dfb6');

      // Long cantilevered canopy, fluorescent downlights and fascia sign.
      b.box(charcoal, 0, 4.86, 1.68, 16.9, 0.22, 2.55);
      b.box(stone, 0, 5.08, 1.68, 17.1, 0.22, 2.66);
      b.box(bronze, 0, 5.3, 2.96, 17.1, 0.12, 0.11);
      for (const u of [-6.4, -3.2, 0, 3.2, 6.4])
        b.box('fluorescent', u, 4.8, 1.72, 2.1, 0.055, 0.18);
      b.box('#1b363d', 0, 4.92, 2.98, 6.4, 0.5, 0.12);
      b.sign(0, 5.17, 3.05, 6.1, 0.43, 'فروش و معاوضه', 'SALES & TRADE-INS', '#1b363d', '#f4dfae');

      // Upper storey: stone bands, ribbon windows, fins and lit panes.
      b.box(stone, 0, 5.1, 0.34, 19.7, 0.62, 0.6);
      b.box(stoneDark, 0, 5.72, 0.32, 19.6, 0.12, 0.5);
      b.box('#bfb39f', 0, 5.84, 0.28, 19.4, 4.15, 0.46);
      for (let r = 0; r < 2; r++) {
        const wy = 6.4 + r * 1.98, wh = r ? 1.05 : 1.3;
        b.box('#1c4149', 0, wy, 0.52, 17.6, wh, 0.12);
        for (let i = 0; i < 9; i++) {
          const wx = -8.4 + i * 2.1;
          const lit = (i * 3 + r) % 5 === 1;
          b.box(lit ? glow : '#2c5a62', wx, wy + 0.07, 0.59, 1.86, wh - 0.14, 0.04);
          b.box(stoneDark, wx - 1.05, wy - 0.1, 0.64, 0.2, wh + 0.2, 0.34);
        }
        b.box(bronze, 0, wy - 0.08, 0.66, 17.7, 0.09, 0.34);
        b.box(bronze, 0, wy + wh - 0.03, 0.66, 17.7, 0.09, 0.34);
        b.box(bronze, 0, wy + wh * 0.52, 0.62, 17.6, 0.045, 0.12);
      }
      b.box(stone, 0, 9.93, 0.36, 19.76, 0.24, 0.68);
      b.box(stoneDark, 0, 10.17, 0.34, 19.8, 0.16, 0.6);
      b.box(stone, 0, 10.33, 0.3, 19.6, 0.55, 0.5);
      for (let i = 0; i < 9; i++)
        b.box(stoneDark, -8.8 + i * 2.2, 10.88, 0.32, 1.3, 0.22, 0.58);

      // Rooftop letter board on a steel trestle.
      for (const u of [-4.3, -1.45, 1.45, 4.3]) {
        b.rod(charcoal, [u, 10.85, 0.36], [u, 12.25, 0.38], 0.085, 0.085, 6);
        b.rod(charcoal, [u, 10.85, 0.5], [u, 12.1, 0.36], 0.06, 0.06, 5);
      }
      b.box('#1b343b', 0, 10.65, 0.82, 10.4, 1.55, 0.24);
      b.box(bronze, 0, 12.2, 0.84, 10.52, 0.14, 0.34);
      b.sign(0, 11.43, 0.96, 9.8, 1.25, 'نمایشگاه خودرو', 'AUTO GALLERY', '#18343b', '#ffe6aa');
    },
  },
  {
    // Taco Sun POI (2924 m, 19E; 1153,-2845) is about 12 m uphill on the same
    // east side; Moghaddam sandwiches sits opposite at 3E. This original
    // taqueria frontage at 06Q is fitted to the mapped wall, not a survey.
    frame: '06Q',
    pin: ['Valiasr · Taco Sun', 'ولیعصر · تاکو سان', 'food',
      'A giant sunburst hangs above the arched taco counter near Shojaei street',
      'Taco Sun Mexican food tacos burritos Valiasr Shojaei تاکو سان تاکو بوریتو ولیعصر شجاعی'],
    eye: [0.6, 5.2], aim: [-0.5, 2.4], pitch: 0.14,
    solids: [[0, 0.3, 8.8, 0.6], [-1.55, 1.14, 3.95, 1.08], [2.35, 0.8, 2.05, 0.5]],
    draw(b) {
      const cream = '#efd8ae', ochre = '#d9a55b', red = '#b8432f';
      const deepRed = '#7d2f26', teal = '#1d625b', dark = '#36251f';
      const sun = '#f2b63f', orange = '#e9842e', steel = 'steel', bronze = '#b08046';

      // Stucco shell on a low stone base.
      b.box(cream, 0, -0.05, 0.22, 8.8, 8.85, 0.44);
      b.box('#d0b284', 0, -0.05, 0.45, 8.84, 0.4, 0.56);

      // Deep recess behind the arched service hatch.
      b.box(dark, -1.55, 0.35, 0.45, 3.9, 3.73, 0.08);
      // Terracotta piers and door lintel.
      b.box(red, -3.98, 0, 0.62, 0.96, 4.16, 0.46);
      b.box(red, 0.935, 0, 0.62, 1.07, 4.16, 0.46);
      b.box(red, 3.81, 0, 0.62, 1.18, 4.16, 0.46);
      b.box(red, 2.345, 2.98, 0.62, 1.75, 1.18, 0.46);

      // Stepped spandrels follow the semicircular arch (spring 2.1 m, r 1.95 m).
      for (let row = 0; row < 6; row++) {
        const y0 = 2.1 + row * 0.33, ym = y0 + 0.165, dy = ym - 2.1;
        const inner = dy < 1.95 ? Math.sqrt(1.95 * 1.95 - dy * dy) : 0;
        const w = 1.95 - inner;
        if (w > 0.03) for (const s of [-1, 1])
          b.box(red, -1.55 + s * (inner + 1.95) / 2, y0, 0.62, w, 0.33, 0.46);
      }
      // Smooth tiled arch band in front of the stepped stucco.
      for (let i = 0; i < 10; i++) {
        const a = i * Math.PI / 10, c = a + Math.PI / 10;
        const ri = 1.95, ro = 2.05, v = 0.88;
        b.quad(ochre,
          [-1.55 + ri * Math.cos(a), 2.1 + ri * Math.sin(a), v],
          [-1.55 + ro * Math.cos(a), 2.1 + ro * Math.sin(a), v],
          [-1.55 + ro * Math.cos(c), 2.1 + ro * Math.sin(c), v],
          [-1.55 + ri * Math.cos(c), 2.1 + ri * Math.sin(c), v]);
      }
      // Tile squares climb the left pier; a downpipe hugs the right corner.
      for (let i = 0; i < 5; i++) {
        b.box(i % 2 ? 'faience' : 'teal', -3.98, 0.72 + i * 0.58, 0.87, 0.44, 0.44, 0.05);
        b.box(i % 2 ? sun : cream, -3.98, 0.86 + i * 0.58, 0.9, 0.2, 0.16, 0.03);
      }
      b.rod('iron', [4.28, 0.15, 0.72], [4.28, 8.5, 0.72], 0.055, 0.055, 6);
      b.box('iron', 4.28, 2.6, 0.78, 0.18, 0.1, 0.16);

      // Service counter with tiled face, sign, steel frame and toppings.
      b.box('#9c3d2d', -1.55, 0.15, 1.16, 3.72, 1.0, 0.9);
      b.box('#f0d9a8', -1.55, 1.15, 1.16, 3.9, 0.1, 0.96);
      const tiles = [teal, sun, cream, orange, '#4d8a3f', '#b8432f'];
      for (let r = 0; r < 2; r++) for (let i = 0; i < 12; i++)
        b.box(tiles[(i + r * 2) % tiles.length], -3.22 + i * 0.29,
          0.2 + r * 0.24, 1.625, 0.25, 0.2, 0.025);
      b.sign(-1.55, 0.88, 1.665, 2.85, 0.34, 'تاکو و بوریتو', 'TACOS & BURRITOS', '#1a5b55', '#ffe3a0');
      for (const u of [-3.35, 0.25])
        b.rod(steel, [u, 1.25, 1.5], [u, 1.8, 1.5], 0.025, 0.025, 6);
      b.box('steel', -1.55, 1.79, 1.5, 3.66, 0.055, 0.055);
      b.box('goldLight', -1.55, 1.74, 1.47, 3.3, 0.035, 0.04);
      const fills = ['#c34534', '#5a9a45', sun, '#7d4562'];
      for (let i = 0; i < 4; i++) {
        const u = -3.0 + i * 0.7;
        b.lathe('ivory', u, 1.2, 1.24, [[0.12, 0], [0.22, 0.1], [0.27, 0.18]], 8);
        b.disc(fills[i], u, 1.2, 1.38, 0.21, 0.21, 0.07, 8);
      }
      for (let i = 0; i < 5; i++)
        b.disc(i % 2 ? '#e6c588' : '#d9b67a', -0.28 + (i % 2) * 0.025,
          1.14, 1.24 + i * 0.035, 0.255, 0.255, 0.033, 12);
      // Stack of takeaway boxes at the right end of the counter.
      for (let i = 0; i < 3; i++)
        b.box(i % 2 ? cream : '#c74934', 0.16, 1.25 + i * 0.14, 0.92, 0.28, 0.13, 0.3);

      // Hot-sauce shelf and bottles at the back of the hatch.
      b.box(bronze, -1.6, 3.28, 0.59, 2.5, 0.07, 0.2);
      const sauce = ['#b5372c', '#e3812d', '#3f7a46', '#7a2e2f', '#d64e2f', '#4d8a3f'];
      for (let i = 0; i < 7; i++) {
        const u = -2.66 + i * 0.35;
        b.lathe(sauce[i % sauce.length], u, 0.62, 3.35,
          [[0.065, 0], [0.07, 0.18], [0.04, 0.23], [0.03, 0.3]], 7);
        b.disc('ivory', u, 0.62, 3.65, 0.04, 0.04, 0.045, 6);
      }
      b.sign(-1.55, 3.78, 0.61, 1.6, 0.3, 'سس تند', 'HOT SAUCE', '#7d2f26', '#ffe3a0');
      // Pendant lamps under the arch.
      for (const u of [-2.55, -0.55]) {
        b.rod('iron', [u, 4.02, 1.0], [u, 3.42, 1.0], 0.02, 0.02, 5);
        b.lathe(deepRed, u, 1.0, 3.18, [[0.34, 0], [0.24, 0.09], [0.06, 0.24]], 8);
        b.ball('goldLight', u, 3.14, 1.0, 0.1, 0.11, 0.1, 7);
      }

      // Fascia sign over the hatch.
      b.box(deepRed, 0, 4.15, 0.56, 8.86, 1.26, 0.56);
      b.box(sun, 0, 4.2, 0.86, 8.72, 0.06, 0.06);
      b.box(sun, 0, 4.65, 0.86, 8.72, 0.06, 0.06);
      b.sign(-0.25, 4.76, 0.86, 6.9, 0.96, 'تاکو سان', 'TACO SUN', '#1a5b55', '#ffe3a0');
      for (let i = 0; i < 3; i++)
        b.box(i % 2 ? 'faience' : 'teal', 3.82, 4.33 + i * 0.32, 0.86, 0.5, 0.26, 0.06);

      // Side door with fanlight, brass pull and striped canvas awning.
      b.box('#163f3f', 2.35, 0.16, 0.46, 1.75, 2.86, 0.1);
      b.box(teal, 2.35, 0.2, 0.56, 1.5, 2.66, 0.12);
      b.box('#1b4448', 2.35, 1.55, 0.63, 1.0, 0.95, 0.035);
      b.box('#2a6f6a', 2.35, 0.28, 0.635, 1.08, 0.9, 0.03);
      b.rod(bronze, [1.8, 1.05, 0.68], [1.8, 1.95, 0.68], 0.035, 0.035, 6);
      b.box(bronze, 2.35, 0.2, 0.63, 1.62, 0.07, 0.04);
      b.box('#e6d1a8', 2.35, 2.86, 0.55, 1.6, 0.1, 0.08);
      for (let i = 0; i < 8; i++) {
        const au = 1.47 + (i + 0.5) * 0.21875;
        b.quad(i % 2 ? cream : red, [au - 0.109, 3.02, 0.86], [au + 0.109, 3.02, 0.86],
          [au + 0.109, 2.72, 1.55], [au - 0.109, 2.72, 1.55]);
        b.box(i % 2 ? cream : red, au, 2.62, 1.55, 0.209, 0.12, 0.04);
      }
      b.sign(2.35, 3.62, 0.87, 1.55, 0.42, 'منو', 'MENU', '#1a5b55', '#ffe3a0');
      b.box('#c8a97c', 2.35, 0, 0.8, 2.0, 0.12, 0.46);
      b.box(bronze, 2.35, 0.08, 1.03, 2.06, 0.03, 0.03);

      // Cornice, upper windows and the big sunburst emblem.
      b.box(ochre, 0, 5.41, 0.56, 8.86, 0.16, 0.62);
      b.box(deepRed, 0, 8.58, 0.56, 8.9, 0.18, 0.68);
      b.box(ochre, 0, 8.76, 0.56, 9.0, 0.12, 0.76);
      b.box(cream, 0, 8.88, 0.36, 8.8, 0.3, 0.5);
      for (let i = -3; i <= 3; i++)
        b.box(i % 2 ? red : ochre, i * 1.24, 9.18, 0.36, 0.72, 0.22, 0.54);
      for (const s of [-1, 1]) {
        const wx = s * 3.25;
        b.box('#1e454a', wx, 6.05, 0.42, 1.18, 1.9, 0.1);
        b.box('#2f6068', wx, 6.15, 0.49, 0.98, 1.7, 0.04);
        b.box(bronze, wx, 6.0, 0.52, 1.3, 0.09, 0.16);
        b.box(bronze, wx, 7.96, 0.52, 1.3, 0.09, 0.16);
        for (const e of [-0.56, 0.56]) {
          b.box(ochre, wx + e, 6.02, 0.5, 0.11, 1.96, 0.14);
          b.box(teal, wx + e + s * 0.18, 6.06, 0.47, 0.26, 1.88, 0.12);
        }
        b.box(bronze, wx, 6.98, 0.53, 1.04, 0.055, 0.1);
        b.box(ochre, wx, 5.9, 0.56, 1.46, 0.1, 0.28);
      }
      const uc = -0.4, yc = 6.95;
      for (let i = 0; i < 12; i++) {
        const a = i * Math.PI / 6, aw = a - 0.13, ae = a + 0.13;
        const uaL = uc + 0.68 * Math.cos(aw), yaL = yc + 0.68 * Math.sin(aw);
        const uaE = uc + 0.68 * Math.cos(ae), yaE = yc + 0.68 * Math.sin(ae);
        const uAp = uc + 1.36 * Math.cos(a), yAp = yc + 1.36 * Math.sin(a);
        b.quad(i % 2 ? sun : orange, [uc + 0.72 * Math.cos(a - 0.11), yc + 0.72 * Math.sin(a - 0.11), 0.5],
          [uAp, yAp, 0.5], [uc + 0.72 * Math.cos(a + 0.11), yc + 0.72 * Math.sin(a + 0.11), 0.5],
          [uc + 0.72 * Math.cos(a + 0.11), yc + 0.72 * Math.sin(a + 0.11), 0.5]);
      }
      b.rod(sun, [uc, yc, 0.44], [uc, yc, 0.62], 0.74, 0.74, 16);
      b.rod(orange, [uc, yc, 0.62], [uc, yc, 0.66], 0.54, 0.54, 14);
      b.rod(deepRed, [uc, yc, 0.66], [uc, yc, 0.69], 0.32, 0.32, 12);
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4;
        b.rod(sun, [uc + 0.1 * Math.cos(a), yc + 0.1 * Math.sin(a), 0.69],
          [uc + 0.48 * Math.cos(a), yc + 0.48 * Math.sin(a), 0.69], 0.035, 0.025, 5);
      }
      b.ball(cream, uc, yc, 0.7, 0.12, 0.1, 0.12, 8);
    },
  },
];
