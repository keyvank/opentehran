// Segment 12, 5500–6000 m. POIs and street names come from data/search.gz via
// target/valiasr/12.txt; wall frames and limits come from data/scene.pack via
// target/valiasr/frames.json. These are original interpretive street scenes,
// not surveyed elevations of the named businesses.
export default [
  {
    // 12B, 5531 m, 19 W. Dey General Hospital POI at 5537 m, 51 W.
    frame: '12B',
    pin: ['Valiasr · Dey Hospital entrance', 'ولیعصر · ورودی بیمارستان دی', 'landmark',
      'Follow the teal emergency canopy and the glazed sliding doors.',
      'Dey General Hospital emergency بیمارستان دی اورژانس پذیرش درمانگاه'],
    solids: [[0, 0.24, 19.8, 0.48], [0, 0.52, 5.85, 0.56], [-8.55, 2.25, 0.28, 0.28],
      [-4.65, 2.25, 0.28, 0.28], [-3.05, 3.15, 0.34, 0.34], [3.05, 3.15, 0.34, 0.34]],
    draw(b) {
      const pale = '#e7e0cf', deep = '#123c4a', teal = '#1d6f73', glass = '#2f6075',
        red = '#b63a36', darkGlass = '#1a3544', silver = '#c9d0d3';
      b.box(pale, 0, -0.06, 0.24, 19.8, 6.96, 0.46);
      b.box('slate', 0, -0.08, 0.48, 19.84, 0.52, 0.16);
      b.box(teal, 0, 6.28, 0.51, 19.86, 0.42, 0.2);
      b.box(deep, 0, 6.56, 0.57, 19.9, 0.14, 0.32);
      for (const s of [-1, 1]) {
        b.box('stoneRose', s * 9.55, -0.04, 0.47, 0.5, 6.42, 0.2);
        b.box('stoneRose', s * 3.85, 0.52, 0.47, 0.5, 5.72, 0.22);
        // Upper ribbon windows on the two wings.
        b.box(deep, s * 6.68, 4.66, 0.48, 4.68, 1.28, 0.14);
        for (let j = 0; j < 4; j++) {
          const x = s < 0 ? -8.4 + j * 1.13 : 4.99 + j * 1.14;
          b.box(glass, x, 4.76, 0.56, 0.98, 1.08, 0.06);
          b.quad('#55879a', [x - 0.4, 4.84, 0.6], [x + 0.38, 5.42, 0.6],
            [x + 0.38, 5.64, 0.6], [x - 0.4, 5.06, 0.6]);
        }
      }

      // Left wing: emergency sliding doors under the red canopy.
      b.box(red, -6.6, 2.96, 0.49, 4.35, 0.16, 0.08);
      b.box(deep, -6.6, 0.1, 0.48, 3.45, 2.84, 0.16);
      for (const s of [-1, 1]) {
        const x = -6.6 + s * 0.8;
        b.box('#3b6b7d', x, 0.22, 0.56, 1.54, 2.45, 0.05);
        b.box(silver, x, 1.42, 0.6, 1.54, 0.06, 0.04);
        b.quad('#7da6b1', [x - 0.55, 0.34, 0.6], [x - 0.12, 0.34, 0.6],
          [x - 0.32, 2.56, 0.6], [x - 0.62, 2.56, 0.6]);
        b.rod('steel', [x - s * 0.58, 0.95, 0.64], [x - s * 0.58, 1.65, 0.64], 0.035, 0.035, 6);
      }
      b.box(red, -6.6, 3.18, 1.5, 5.25, 0.22, 2.4);
      b.box('ivory', -6.6, 3.39, 1.5, 5.29, 0.06, 2.44);
      b.box('fluorescent', -6.6, 3.15, 1.65, 4.3, 0.03, 0.12);
      for (const s of [-1, 1]) {
        const x = -6.6 + s * 1.95;
        b.box('slate', x, -0.05, 2.25, 0.36, 0.16, 0.36);
        b.box('steel', x, 0.08, 2.25, 0.24, 3.1, 0.24);
        b.box(red, x, 2.55, 2.25, 0.27, 0.16, 0.27);
      }
      b.box(red, -6.6, 3.12, 2.74, 4.72, 0.76, 0.14);
      b.sign(-6.6, 3.5, 2.82, 4.38, 0.58, 'اورژانس', 'EMERGENCY', red, '#fff7e8');

      // Right wing: admissions glazing and a small waiting-room sign.
      b.box(deep, 6.65, 0.78, 0.48, 4.46, 2.32, 0.1);
      for (let j = 0; j < 3; j++) {
        const x = 5.16 + j * 1.49;
        b.box(glass, x, 0.86, 0.56, 1.34, 2.14, 0.06);
        b.quad('#5a8a97', [x - 0.58, 1.0, 0.6], [x - 0.12, 1.0, 0.6],
          [x + 0.42, 2.88, 0.6], [x - 0.04, 2.88, 0.6]);
        b.box('ivory', x, 2.28, 0.63, 1.34, 0.07, 0.04);
        for (let i = 0; i < 4; i++) b.box('#c8d5d6', x, 2.52 + i * 0.1, 0.6, 1.24, 0.035, 0.03);
        b.box(silver, x, 0.86, 0.63, 0.05, 2.14, 0.04);
      }
      b.box('stoneRose', 6.65, 0.68, 0.6, 4.66, 0.12, 0.28);
      b.box(deep, 6.65, 3.24, 0.48, 3.86, 0.62, 0.14);
      b.sign(6.65, 3.55, 0.57, 3.6, 0.52, 'پذیرش', 'ADMISSIONS', deep, '#fff4dc');

      // Central entrance portal: sliding glass doors and tiled cross panel.
      b.box(deep, 0, 0.02, 0.48, 5.65, 3.22, 0.12);
      for (const s of [-1, 1]) {
        const x = s * 0.78;
        b.box(glass, x, 0.12, 0.57, 1.48, 2.98, 0.05);
        b.box('steel', x, 2.36, 0.62, 1.48, 0.055, 0.04);
        b.quad('#6c9ba8', [x - 0.6, 0.25, 0.607], [x - 0.16, 0.25, 0.607],
          [x + 0.34, 3.0, 0.607], [x - 0.1, 3.0, 0.607]);
        b.rod('bronze', [s * 0.2, 0.95, 0.67], [s * 0.2, 1.72, 0.67], 0.04, 0.04, 6);
        const sx = s * 2.2;
        b.box(glass, sx, 0.12, 0.56, 1.04, 2.98, 0.05);
        b.box(silver, sx, 2.36, 0.62, 1.04, 0.05, 0.04);
        b.box(silver, sx, 0.11, 0.61, 0.05, 3.0, 0.05);
        b.box(silver, s * 1.65, 0.1, 0.62, 0.14, 3.02, 0.07);
      }
      b.box('slate', 0, 3.03, 0.58, 5.55, 0.22, 0.12);
      b.box(deep, 0, 4.55, 0.5, 3.5, 1.55, 0.16);
      b.box('faience', 0, 4.67, 0.56, 3.14, 1.31, 0.1);
      b.box(deep, 0, 4.78, 0.62, 2.86, 1.09, 0.08);
      b.box(teal, 0, 4.84, 0.67, 2.62, 0.97, 0.06);
      b.box('ivory', 0, 4.92, 0.71, 0.36, 0.82, 0.06);
      b.box('ivory', 0, 5.14, 0.71, 1.05, 0.36, 0.06);

      // Main teal canopy carried on two steel columns.
      for (const s of [-1, 1]) {
        const x = s * 3.05;
        b.box('slate', x, -0.05, 3.15, 0.42, 0.14, 0.42);
        b.box('steel', x, 0.08, 3.15, 0.3, 3.96, 0.3);
        b.box(teal, x, 2.72, 3.15, 0.34, 0.16, 0.34);
        b.box('slate', s * 3.5, 2.2, 0.55, 0.18, 0.36, 0.12);
        b.box('light', s * 3.5, 2.26, 0.63, 0.11, 0.2, 0.08);
      }
      b.box(deep, 0, 4.02, 2.0, 7.0, 0.24, 3.2);
      b.box('slate', 0, 4.26, 2.0, 7.06, 0.06, 3.26);
      b.box('fluorescent', 0, 3.99, 2.0, 5.4, 0.03, 0.14);
      b.box('steel', 0, 4.02, 3.6, 7.02, 0.24, 0.08);
      b.box(teal, 0, 3.62, 3.64, 6.42, 1.02, 0.16);
      b.sign(0, 4.13, 3.72, 6.05, 0.84, 'بیمارستان دی', 'DEY HOSPITAL', teal, '#fff3d6');

      // Threshold, call box and glass door sill details.
      b.box('stoneRose', 0, -0.02, 0.78, 3.5, 0.12, 1.0);
      b.box('slate', 0, 0.1, 0.56, 3.5, 0.04, 0.36);
      b.box(red, 4.02, 1.4, 0.56, 0.22, 0.34, 0.08);
      b.box('white', 4.02, 1.5, 0.61, 0.12, 0.14, 0.03);
    },
  },
  {
    // 12D, 5581 m, 28 E. Bank Saderat Iran POIs at 5559 and 5577 m, 10–17 E.
    frame: '12D',
    pin: ['Valiasr · Bank Saderat Iran', 'ولیعصر · بانک صادرات ایران', 'place',
      'Find the gold coin monogram over the blue portal and the glass ATM alcove.',
      'Bank Saderat Iran ATM banking bank صادرات بانک عابربانک خودپرداز'],
    solids: [[0, 0.24, 19.8, 0.48], [0, 0.54, 5.75, 0.56], [-3.15, 2.35, 0.56, 0.56],
      [3.15, 2.35, 0.56, 0.56], [7.55, 0.72, 3.25, 1.06]],
    draw(b) {
      const blue = '#143d78', gold = '#c9a45a', stone = '#e4d9c3', slate = '#1d2733',
        glass = '#2b5367', azureGlass = '#3a6d80', bronze = '#a07449';
      b.box(stone, 0, -0.06, 0.24, 19.8, 6.96, 0.46);
      b.box('slate', 0, -0.08, 0.48, 19.86, 0.48, 0.16);
      for (const x of [-9.55, -3.7, 3.7, 9.55]) {
        b.box('faience', x, 0.42, 0.53, 0.34, 6.05, 0.17);
        b.box('bronze', x, 0.36, 0.56, 0.44, 0.1, 0.23);
        b.box('bronze', x, 6.42, 0.56, 0.44, 0.1, 0.23);
      }
      b.box('stoneRose', 0, 6.54, 0.52, 19.84, 0.18, 0.28);
      b.box('slate', 0, 6.7, 0.58, 19.9, 0.2, 0.36);
      b.box(blue, 0, 4.97, 0.52, 19.72, 0.16, 0.22);

      // Left banking hall windows and customer-service plaque.
      b.box(slate, -6.3, 0.5, 0.48, 4.9, 2.86, 0.12);
      for (const x of [-7.45, -4.95]) {
        b.box(bronze, x, 0.48, 0.56, 2.22, 2.96, 0.12);
        b.box(glass, x, 0.56, 0.63, 2.04, 2.8, 0.05);
        for (const dx of [-0.34, 0.34]) b.box(bronze, x + dx, 0.56, 0.69, 0.06, 2.8, 0.04);
        for (const y of [1.48, 2.36]) b.box(bronze, x, y, 0.69, 2.04, 0.06, 0.04);
        b.quad('#5c8899', [x - 0.86, 0.72, 0.665], [x - 0.3, 0.72, 0.665],
          [x + 0.62, 3.1, 0.665], [x + 0.06, 3.1, 0.665]);
        b.box('stoneRose', x, 0.4, 0.68, 2.34, 0.12, 0.36);
      }
      b.box(blue, -6.45, 3.5, 0.5, 4.42, 0.62, 0.14);
      b.sign(-6.45, 3.81, 0.58, 4.08, 0.5, 'خدمات مشتریان', 'CUSTOMER SERVICE', blue, '#fff3d4');

      // Central glazed portal with granite piers and bronze sconces.
      for (const s of [-1, 1]) {
        b.box('slate', s * 3.12, -0.02, 0.52, 0.5, 3.56, 0.42);
        b.box(bronze, s * 3.12, 0.92, 0.75, 0.1, 1.7, 0.08);
        b.box('slate', s * 2.86, 0.02, 0.48, 0.36, 3.35, 0.2);
        b.box(bronze, s * 4.25, 2.08, 0.56, 0.2, 0.42, 0.14);
        b.box('goldLight', s * 4.25, 2.16, 0.65, 0.12, 0.24, 0.08);
      }
      b.box(slate, 0, 0.08, 0.47, 5.65, 3.02, 0.12);
      for (const s of [-1, 1]) {
        const x = s * 0.795;
        b.box(glass, x, 0.16, 0.56, 1.48, 2.86, 0.05);
        b.box(bronze, x, 2.42, 0.61, 1.48, 0.06, 0.04);
        b.quad(azureGlass, [x - 0.62, 0.28, 0.595], [x - 0.22, 0.28, 0.595],
          [x + 0.38, 2.96, 0.595], [x - 0.02, 2.96, 0.595]);
        b.rod(gold, [s * 0.21, 0.94, 0.67], [s * 0.21, 1.72, 0.67], 0.045, 0.045, 6);
        const sx = s * 2.2;
        b.box(glass, sx, 0.16, 0.55, 1.04, 2.86, 0.05);
        b.box(bronze, sx, 2.42, 0.6, 1.04, 0.06, 0.04);
        b.box(bronze, s * 1.65, 0.12, 0.6, 0.14, 2.94, 0.08);
        b.box(bronze, sx, 0.13, 0.6, 0.05, 2.92, 0.05);
      }
      b.box('slate', 0, 3.08, 0.5, 6.06, 0.45, 0.28);
      b.box(blue, 0, 3.14, 0.54, 5.6, 0.34, 0.14);
      b.box(blue, 0, 3.16, 0.66, 1.86, 0.32, 0.1);
      b.sign(0, 3.32, 0.72, 1.62, 0.27, 'ورودی', 'ENTRANCE', blue, '#fff3d4');
      b.box('stoneRose', 0, -0.02, 0.8, 3.35, 0.12, 0.86);

      // Canopy, bronze columns and the projecting blue sign board.
      for (const s of [-1, 1]) {
        const x = s * 3.15;
        b.box('slate', x, -0.05, 2.35, 0.46, 0.16, 0.46);
        b.lathe('bronze', x, 2.35, 0.11, [[0.19, 0], [0.17, 0.22], [0.13, 0.28],
          [0.16, 3.12], [0.26, 3.2], [0.26, 3.32], [0.2, 3.38]], 10);
        b.box(gold, x, 3.44, 2.35, 0.52, 0.08, 0.52);
      }
      b.box(blue, 0, 3.6, 1.55, 8.6, 0.26, 2.3);
      b.box('slate', 0, 3.86, 1.55, 8.66, 0.06, 2.36);
      b.box('goldLight', 0, 3.585, 1.55, 6.9, 0.025, 0.14);
      b.box(blue, 0, 3.86, 2.68, 7.8, 1.05, 0.16);
      b.box(gold, 0, 3.9, 2.75, 7.9, 0.055, 0.05);
      b.box(gold, 0, 4.86, 2.75, 7.9, 0.055, 0.05);
      b.sign(0, 4.385, 2.77, 7.45, 0.9, 'بانک صادرات ایران', 'BANK SADERAT IRAN', blue, '#fff3d4');

      // Glass ATM vestibule on the right, with two screened machines.
      b.box('slate', 7.55, -0.04, 0.72, 3.3, 0.24, 1.1);
      b.box('#102844', 7.55, 0.2, 0.46, 3.15, 2.6, 0.12);
      for (const x of [5.98, 9.12]) {
        for (const v of [0.24, 1.18]) b.box(bronze, x, 0.2, v, 0.1, 2.76, 0.1);
        b.box(glass, x, 0.22, 0.72, 0.05, 2.52, 0.92);
      }
      b.box(blue, 7.55, 2.94, 0.72, 3.26, 0.46, 1.14);
      b.box(gold, 7.55, 3.36, 1.3, 3.22, 0.045, 0.045);
      b.sign(7.55, 3.17, 1.32, 2.94, 0.38, 'عابربانک', 'ATM', blue, '#fff3d4');
      for (const x of [6.85, 8.25]) {
        b.box('steel', x, 0.24, 0.72, 1.02, 1.98, 0.5);
        b.box('slate', x, 0.86, 0.99, 0.78, 0.74, 0.08);
        b.box('#7fc4cf', x, 1.28, 1.035, 0.62, 0.42, 0.03);
        b.box('white', x, 1.4, 1.055, 0.38, 0.05, 0.02);
        b.box('white', x, 1.32, 1.055, 0.26, 0.04, 0.02);
        b.box('steel', x, 1.05, 1.06, 0.52, 0.06, 0.1);
        for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++)
          b.box(i === 3 ? 'honey' : '#d7ddd9', x - 0.18 + i * 0.12, 1.14 + j * 0.065,
            1.07, 0.08, 0.035, 0.04);
        b.box('green', x, 1.9, 1.035, 0.24, 0.07, 0.04);
      }
      // Faience panel over the ATM bays.
      b.box('faience', 7.55, 3.62, 0.5, 2.92, 1.06, 0.14);
      for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) {
        const x = 7.0 + i * 0.55, y = 3.86 + j * 0.58;
        b.quad(i === 1 ? 'goldLight' : 'ivory', [x, y + 0.18, 0.585], [x + 0.18, y, 0.585],
          [x, y - 0.18, 0.585], [x - 0.18, y, 0.585]);
      }

      // Upper ribbon windows and central blue tile panel with gold monogram.
      for (const s of [-1, 1]) {
        b.box('slate', s * 5.45, 5.16, 0.48, 6.3, 1.35, 0.14);
        for (let j = 0; j < 4; j++) {
          const x = s * (2.95 + j * 1.58);
          b.box(glass, x, 5.24, 0.56, 1.44, 1.18, 0.06);
          b.box(bronze, x - 0.74, 5.22, 0.6, 0.06, 1.22, 0.05);
          b.quad('#5b899a', [x - 0.56, 5.32, 0.6], [x - 0.1, 5.32, 0.6],
            [x + 0.42, 6.28, 0.6], [x - 0.04, 6.28, 0.6]);
        }
        b.box('stoneRose', s * 5.45, 5.04, 0.56, 6.46, 0.12, 0.28);
        b.box('stoneRose', s * 5.45, 6.5, 0.56, 6.46, 0.11, 0.28);
      }
      b.box(blue, 0, 5.1, 0.5, 3.4, 1.32, 0.16);
      b.box('faience', 0, 5.17, 0.57, 3.12, 1.18, 0.1);
      b.box(blue, 0, 5.25, 0.63, 2.82, 1.02, 0.08);
      b.box(bronze, 0, 5.06, 0.6, 3.44, 0.075, 0.24);
      b.box(bronze, 0, 6.38, 0.6, 3.44, 0.075, 0.24);
      for (let i = 0; i < 18; i++) {
        const a = i * Math.PI / 9, c = (i + 1) * Math.PI / 9, cy = 5.76, r = 0.58;
        b.rod(gold, [r * Math.cos(a), cy + r * Math.sin(a), 0.72],
          [r * Math.cos(c), cy + r * Math.sin(c), 0.72], 0.045, 0.045, 5);
      }
      const sPts = [[0.34, 6.12], [0.10, 6.22], [-0.20, 6.20], [-0.35, 6.07],
        [-0.28, 5.93], [0.0, 5.83], [0.30, 5.73], [0.36, 5.58], [0.21, 5.45],
        [-0.12, 5.38], [-0.36, 5.45]];
      for (let i = 0; i < sPts.length - 1; i++)
        b.rod(gold, [sPts[i][0], sPts[i][1], 0.744], [sPts[i + 1][0], sPts[i + 1][1], 0.744],
          0.068, 0.068, 6);
    },
  },
  {
    // 12H, 5669 m, 37 E. Gandhi Cafés POI at 5634 m, 67 E (data/search.gz via
    // target/valiasr/12.txt). Striped awning, roaster and terrace are original.
    frame: '12H',
    pin: ['Valiasr · Gandhi Cafés', 'ولیعصر · کافه گاندی', 'cafe',
      'Peek at the brass coffee roaster and the striped awning on the café terrace.',
      'Gandhi Cafes cafe coffee espresso roaster کافه گاندی قهوه اسپرسو'],
    solids: [[0, 0.24, 19.6, 0.48], [0, 0.54, 2.2, 0.62], [-4.3, 0.83, 4.1, 0.8],
      [4.3, 0.83, 4.1, 0.8], [-4.5, 2.65, 2.6, 1.3], [4.5, 2.1, 1.0, 0.7]],
    draw(b) {
      const green = '#1f493f', dark = '#172d28', cream = '#f2e4c1', glass = '#284955',
        wood = '#70452e', brass = '#c39855', ink = '#163029';
      b.box('brick', 0, -0.06, 0.24, 19.6, 7.0, 0.46);
      b.box('stoneRose', 0, -0.08, 0.48, 19.66, 0.42, 0.18);
      b.box('stoneRose', 0, 4.84, 0.5, 19.64, 0.2, 0.22);
      b.box('stoneRose', 0, 6.62, 0.5, 19.64, 0.25, 0.22);
      b.box(dark, 0, 6.86, 0.56, 19.7, 0.08, 0.3);
      for (const s of [-1, 1]) {
        b.box('stoneRose', s * 9.55, 0.42, 0.5, 0.4, 6.2, 0.2);
        // Outer bay glazing, tile spandrel and iron lantern.
        const x = s * 8.05;
        b.box('stoneRose', x, 1.22, 0.45, 1.7, 1.76, 0.16);
        b.box(dark, x, 1.32, 0.52, 1.46, 1.5, 0.1);
        b.box(glass, x, 1.36, 0.58, 1.34, 1.42, 0.05);
        for (let i = -2; i <= 2; i++) b.box('iron', x + i * 0.28, 1.34, 0.63, 0.045, 1.48, 0.05);
        for (const y of [1.72, 2.1, 2.48]) b.box('iron', x, y, 0.64, 1.38, 0.045, 0.05);
        b.box('stoneRose', x, 1.08, 0.6, 1.86, 0.14, 0.28);
        b.box('stoneRose', x, 2.96, 0.56, 1.86, 0.14, 0.2);
        b.box('faience', x, 0.4, 0.49, 1.6, 0.64, 0.12);
        b.rod('iron', [x - s * 0.98, 2.5, 0.5], [x - s * 0.98, 2.5, 0.86], 0.028, 0.028, 5);
        b.rod('iron', [x - s * 0.98, 2.5, 0.86], [x - s * 0.98, 2.36, 0.86], 0.018, 0.018, 5);
        b.lathe('iron', x - s * 0.98, 0.86, 2.05, [[0.12, 0], [0.16, 0.06],
          [0.09, 0.24], [0.02, 0.31]], 8);
        b.ball('goldLight', x - s * 0.98, 2.14, 0.86, 0.062, 0.08, 0.062, 6);
      }

      // Green café shopfront with wide display windows and central doors.
      b.box(green, 0, 0.02, 0.5, 13.4, 3.4, 0.22);
      b.box(wood, 0, 3.34, 0.63, 13.46, 0.16, 0.28);
      for (const s of [-1, 1]) {
        const x = s * 4.3;
        b.box('#14231f', x, 0.83, 0.63, 3.86, 2.14, 0.08);
        b.box(brass, x, 2.93, 0.67, 3.9, 0.08, 0.1);
        b.box(wood, x, 0.76, 0.7, 4.0, 0.12, 0.24);
        b.box(wood, x - 1.92 * s, 0.85, 0.7, 0.14, 2.08, 0.18);
        b.box(wood, x + 1.92 * s, 0.85, 0.7, 0.14, 2.08, 0.18);
      }

      // Left window: drum roaster on a stand beside shelves of beans and jars.
      const rx = -5.15, rv = 0.82;
      for (const du of [-0.78, 0.78]) for (const dv of [-0.18, 0.18])
        b.box('iron', rx + du, 0.84, rv + dv, 0.06, 0.62, 0.06);
      b.box('bronze', rx, 1.42, rv, 1.76, 0.08, 0.42);
      b.rod('bronze', [rx - 0.78, 1.82, rv], [rx + 0.78, 1.82, rv], 0.34, 0.34, 14);
      b.rod(brass, [rx - 0.8, 1.82, rv], [rx - 0.75, 1.82, rv], 0.36, 0.36, 14);
      b.rod(brass, [rx + 0.75, 1.82, rv], [rx + 0.8, 1.82, rv], 0.36, 0.36, 14);
      b.lathe('bronze', rx, rv, 2.08, [[0.1, 0], [0.14, 0.08], [0.34, 0.44], [0.35, 0.5]], 10);
      b.rod('iron', [rx, 2.58, rv], [rx, 2.88, rv], 0.075, 0.075, 7);
      b.rod('steel', [rx, 2.86, rv], [rx + 0.24, 2.92, rv], 0.04, 0.04, 6);
      b.rod('iron', [rx - 0.86, 1.82, rv + 0.06], [rx - 0.86, 1.82, rv + 0.14],
        0.36, 0.36, 14);
      for (let i = 0; i < 6; i++) {
        const a = i * Math.PI / 3;
        b.rod(brass, [rx - 0.86, 1.82, rv + 0.15],
          [rx - 0.86 + 0.3 * Math.cos(a), 1.82 + 0.3 * Math.sin(a), rv + 0.15],
          0.022, 0.022, 5);
      }
      b.ball(brass, rx - 0.86, 1.82, rv + 0.16, 0.08, 0.08, 0.05, 7);
      b.box(wood, -4.25, 0.83, 0.68, 0.12, 2.12, 0.14);
      const shelfY = [1.16, 1.66, 2.16];
      for (let j = 0; j < 3; j++) {
        const y = shelfY[j];
        b.box('earth', -3.35, y, 0.74, 1.6, 0.055, 0.46);
        for (let i = 0; i < 3; i++) {
          const x = -3.9 + i * 0.54;
          if (j === 1) {
            b.lathe('#b37835', x, 0.78, y + 0.055, [[0.09, 0], [0.105, 0.06],
              [0.1, 0.21], [0.07, 0.25]], 8);
            b.disc(brass, x, 0.78, y + 0.305, 0.075, 0.075, 0.035, 8);
          } else {
            b.box(['jade', 'red', 'earth'][(i + j) % 3], x, y + 0.055, 0.78,
              0.36, 0.38, 0.24);
            b.box(cream, x, y + 0.16, 0.905, 0.26, 0.1, 0.02);
          }
        }
      }

      // Right window: espresso machine, stacked cups and a pastry case.
      b.box(wood, 4.3, 0.92, 0.8, 3.78, 0.14, 0.55);
      const mx = 5.2, mv = 0.8;
      b.box('steel', mx, 1.08, mv, 1.18, 0.84, 0.52);
      b.box(green, mx, 1.12, 1.07, 1.06, 0.76, 0.05);
      b.box(brass, mx, 1.12, 1.09, 1.12, 0.06, 0.04);
      b.box('steel', mx, 1.92, mv, 1.24, 0.08, 0.56);
      for (const su of [-0.58, 0.58]) for (const sv of [-0.24, 0.24])
        b.rod(brass, [mx + su, 2.0, mv + sv], [mx + su, 2.1, mv + sv], 0.022, 0.022, 5);
      for (const y of [2.1]) b.rod(brass, [mx - 0.58, y, mv - 0.24],
        [mx - 0.58, y, mv + 0.24], 0.022, 0.022, 5);
      b.rod(brass, [mx + 0.58, 2.1, mv - 0.24], [mx + 0.58, 2.1, mv + 0.24], 0.022, 0.022, 5);
      b.rod(brass, [mx - 0.58, 2.1, mv + 0.24], [mx + 0.58, 2.1, mv + 0.24], 0.022, 0.022, 5);
      for (const s of [-1, 1]) {
        const gx = mx + s * 0.27;
        b.rod(brass, [gx, 1.52, 1.08], [gx, 1.52, 1.22], 0.085, 0.1, 8);
        b.rod('iron', [gx, 1.46, 1.2], [gx + s * 0.04, 1.36, 1.38], 0.032, 0.032, 6);
        b.rod(brass, [gx, 1.78, 1.07], [gx, 1.78, 1.09], 0.09, 0.09, 10);
        b.rod('ivory', [gx, 1.78, 1.09], [gx, 1.78, 1.1], 0.064, 0.001, 10);
        b.rod('steel', [mx + s * 0.6, 1.66, 1.02], [mx + s * 0.68, 1.28, 1.18],
          0.025, 0.025, 6);
      }
      b.box('steel', mx, 1.06, 1.12, 1.2, 0.06, 0.28);
      for (let i = 0; i < 6; i++) b.box('#4c5b5f', mx - 0.45 + i * 0.18, 1.12, 1.12, 0.04, 0.012, 0.24);
      for (let i = 0; i < 4; i++)
        b.lathe('ivory', mx - 0.42 + i * 0.28, mv, 2.0, [[0.045, 0], [0.06, 0.1],
          [0.048, 0.12]], 6);
      b.box('goldLight', mx - 0.42, 1.78, 1.08, 0.05, 0.05, 0.03);
      b.box('goldLight', mx + 0.42, 1.78, 1.08, 0.05, 0.05, 0.03);
      // Pastry case.
      for (const su of [-0.9, 0.9]) for (const sv of [-0.2, 0.22])
        b.box(brass, 3.45 + su, 1.06, 0.8 + sv, 0.045, 0.78, 0.045);
      b.box(glass, 3.45, 1.45, 0.8, 1.78, 0.035, 0.44);
      b.box(brass, 3.45, 1.82, 0.8, 1.88, 0.055, 0.5);
      b.box('ivory', 3.02, 1.46, 0.8, 0.34, 0.06, 0.34);
      b.disc('cherry', 3.02, 0.8, 1.53, 0.15, 0.15, 0.075, 10);
      b.disc('ivory', 3.02, 0.8, 1.605, 0.12, 0.12, 0.05, 10);
      b.disc('honey', 3.02, 0.8, 1.655, 0.08, 0.08, 0.035, 8);
      for (let i = 0; i < 3; i++)
        b.lathe(['orange', 'honey', 'rose'][i], 3.55 + i * 0.2, 0.78, 1.48,
          [[0.07, 0], [0.095, 0.06], [0.06, 0.12]], 7);
      b.disc('orange', 3.75, 0.78, 1.09, 0.16, 0.16, 0.045, 10);
      b.disc('honey', 3.35, 0.82, 1.09, 0.13, 0.13, 0.055, 10);
      for (let i = 0; i < 4; i++) {
        b.disc(i % 2 ? 'rose' : 'ivory', 3.05 + i * 0.14, 0.82, 1.11,
          0.055, 0.055, 0.035, 8);
        b.disc(i % 2 ? 'jade' : 'lemon', 3.05 + i * 0.14, 0.82, 1.15,
          0.055, 0.055, 0.03, 8);
      }

      // Central double doors and transom.
      b.box('#14231f', 0, 0.06, 0.64, 2.1, 2.98, 0.1);
      for (const s of [-1, 1]) {
        const x = s * 0.475;
        b.box(green, x, 0.14, 0.7, 0.92, 2.36, 0.08);
        b.box(glass, x, 1.16, 0.75, 0.72, 1.22, 0.05);
        b.quad('#5b8897', [x - 0.26, 1.28, 0.78], [x - 0.06, 1.28, 0.78],
          [x + 0.2, 2.28, 0.78], [x, 2.28, 0.78]);
        b.box(wood, x, 0.2, 0.75, 0.82, 0.86, 0.06);
        b.box(brass, x, 0.3, 0.79, 0.2, 0.12, 0.04);
        b.rod(brass, [s * 0.13, 0.94, 0.8], [s * 0.13, 1.66, 0.8], 0.032, 0.032, 6);
      }
      b.box(glass, 0, 2.56, 0.72, 1.7, 0.42, 0.05);
      b.box(wood, 0, 2.5, 0.75, 1.86, 0.06, 0.08);
      b.box(green, 0, 3.0, 0.7, 2.0, 0.16, 0.14);

      // Main sign board above the awning.
      b.box(green, 0, 3.72, 0.5, 11.0, 1.08, 0.16);
      b.sign(0, 4.26, 0.59, 10.5, 0.94, 'کافه گاندی', 'GANDHI CAFÉS', green, cream);

      // Striped canvas awning with valance and iron brackets.
      const u0 = -6.7, aw = 13.4;
      for (let i = 0; i < 14; i++) {
        const a = u0 + aw * i / 14, c = u0 + aw * (i + 1) / 14;
        const col = i % 2 ? cream : green;
        b.quad(col, [a, 3.22, 0.5], [c, 3.22, 0.5], [c, 2.68, 2.55], [a, 2.68, 2.55]);
        b.quad(i % 2 ? green : cream, [a, 2.68, 2.55], [c, 2.68, 2.55],
          [c, 2.42, 2.55], [a, 2.42, 2.55]);
      }
      b.rod('iron', [-6.7, 2.7, 2.55], [6.7, 2.7, 2.55], 0.035, 0.035, 6);
      b.rod('iron', [-6.7, 2.56, 2.55], [6.7, 2.56, 2.55], 0.02, 0.02, 5);
      for (const s of [-1, 1]) {
        b.rod('iron', [s * 6.7, 3.56, 0.5], [s * 6.7, 2.7, 2.55], 0.035, 0.035, 6);
        b.rod('iron', [s * 6.7, 2.82, 0.5], [s * 6.7, 3.12, 1.3], 0.025, 0.025, 5);
      }
      // Hanging café lamps under the awning.
      for (const x of [-4.3, 4.3]) {
        b.rod('iron', [x, 2.98, 1.55], [x, 2.6, 1.55], 0.02, 0.02, 5);
        b.lathe('iron', x, 1.55, 2.45, [[0.19, 0], [0.16, 0.06], [0.05, 0.14],
          [0.03, 0.16]], 10);
        b.ball('goldLight', x, 2.48, 1.55, 0.065, 0.085, 0.065, 7);
      }
      b.sign(-4.3, 2.8, 1.07, 2.5, 0.32, 'قهوه تازه', 'FRESH COFFEE', '#173d34', cream);
      b.sign(4.3, 2.8, 1.07, 3.2, 0.32, 'قهوه و شیرینی', 'COFFEE & PASTRY', '#173d34', cream);

      // Upper-storey windows with green joinery and stone sills.
      for (const x of [-5.4, 0, 5.4]) {
        b.box('stoneRose', x, 5.08, 0.48, 2.56, 1.48, 0.18);
        b.box(dark, x, 5.2, 0.56, 2.3, 1.24, 0.1);
        b.box(glass, x, 5.24, 0.62, 2.16, 1.16, 0.05);
        b.box(green, x, 5.24, 0.66, 0.08, 1.16, 0.05);
        b.box(green, x, 5.78, 0.66, 2.16, 0.07, 0.05);
        b.quad('#5b8998', [x - 0.86, 5.32, 0.645], [x - 0.4, 5.32, 0.645],
          [x + 0.48, 6.28, 0.645], [x + 0.02, 6.28, 0.645]);
        b.box('stoneRose', x, 5.02, 0.56, 2.76, 0.12, 0.3);
      }
      for (const s of [-1, 1]) {
        b.box('bronze', s * 2.7, 5.95, 0.56, 0.16, 0.26, 0.14);
        b.box('goldLight', s * 2.7, 6.02, 0.65, 0.1, 0.14, 0.06);
      }

      // Café terrace: round marble table, two iron chairs, cup, A-frame menu.
      b.disc('iron', -4.5, 2.65, 0, 0.25, 0.25, 0.05, 10);
      b.lathe('iron', -4.5, 2.65, 0, [[0.06, 0], [0.055, 0.06], [0.04, 0.72],
        [0.28, 0.76], [0.28, 0.8]], 10);
      b.disc('ivory', -4.5, 2.65, 0.8, 0.48, 0.48, 0.055, 14);
      b.disc(brass, -4.5, 2.65, 0.8, 0.485, 0.485, 0.02, 14);
      b.disc('white', -4.32, 2.5, 0.86, 0.085, 0.085, 0.015, 10);
      b.lathe('white', -4.32, 2.5, 0.875, [[0.045, 0], [0.06, 0.09], [0.05, 0.1]], 8);
      b.rod('white', [-4.26, 0.92, 2.5], [-4.21, 0.93, 2.5], 0.018, 0.018, 5);
      b.disc('earth', -4.34, 2.5, 0.94, 0.045, 0.045, 0.006, 8);
      for (const s of [-1, 1]) {
        const cx = -4.5 + s * 1.0, z = 2.65;
        b.box(wood, cx, 0.45, z, 0.46, 0.06, 0.46);
        for (const du of [-0.19, 0.19]) for (const dv of [-0.19, 0.19])
          b.rod('iron', [cx + du, 0, z + dv], [cx + du, 0.48, z + dv], 0.025, 0.025, 5);
        for (const dv of [-0.19, 0.19])
          b.rod('iron', [cx + s * 0.21, 0.45, z + dv], [cx + s * 0.25, 0.92, z + dv],
            0.026, 0.026, 5);
        b.rod('iron', [cx + s * 0.25, 0.9, z - 0.22], [cx + s * 0.25, 0.9, z + 0.22],
          0.035, 0.035, 6);
        b.rod('iron', [cx + s * 0.24, 0.72, z - 0.21], [cx + s * 0.24, 0.72, z + 0.21],
          0.022, 0.022, 5);
        b.box(wood, cx + s * 0.225, 0.78, z, 0.045, 0.16, 0.36);
      }
      const mx2 = 4.5, mv2 = 2.25;
      b.box('iron', mx2 - 0.4, 0, mv2, 0.07, 1.32, 0.07);
      b.box('iron', mx2 + 0.4, 0, mv2, 0.07, 1.32, 0.07);
      b.box(wood, mx2, 0.18, mv2, 0.88, 1.12, 0.07);
      b.box(dark, mx2, 0.26, mv2 + 0.045, 0.72, 0.94, 0.035);
      b.sign(mx2, 0.98, mv2 + 0.07, 0.62, 0.3, 'منو', 'MENU', green, cream);
      for (let i = 0; i < 4; i++)
        b.box('ivory', mx2 - 0.09 + (i % 2) * 0.12, 0.42 + i * 0.11, mv2 + 0.068,
          0.42, 0.022, 0.018);
      b.rod('iron', [mx2, 1.15, mv2], [mx2, 0, mv2 - 0.3], 0.028, 0.028, 5);
    },
  },
  {
    // 12M, 5770 m, 35 E. Sain Furniture POI at 5794 m, 11 E (data/search.gz
    // via target/valiasr/12.txt). Showroom staging and signs are interpretive.
    frame: '12M',
    pin: ['Valiasr · Sain furniture gallery', 'ولیعصر · گالری مبلمان ساین', 'shop',
      'Window-shop the sculpted sofas and bentwood armchairs beneath the bronze marquee.',
      'Sain furniture sofa armchair showroom مبلمان ساین مبل نمایشگاه صندلی'],
    solids: [[0, 0.24, 17.8, 0.48], [0, 0.54, 1.86, 0.62], [-4.25, 0.79, 6.6, 0.72],
      [4.25, 0.79, 6.6, 0.72]],
    draw(b) {
      const stone = '#d7cbb7', dark = '#222b31', bronze = '#a6804d',
        brass = '#c8a45d', wood = '#6d452f', glass = '#294b5a', teal = '#2f6968',
        teal2 = '#3f807c', leather = '#8b5538', ink = '#f4e4bf';
      b.box(stone, 0, -0.06, 0.24, 17.8, 8.24, 0.46);
      b.box('slate', 0, -0.08, 0.48, 17.84, 0.48, 0.18);
      b.box('stoneRose', 0, 4.82, 0.52, 17.84, 0.16, 0.24);
      b.box('stoneRose', 0, 7.96, 0.52, 17.86, 0.22, 0.34);
      b.box('slate', 0, 8.16, 0.58, 17.9, 0.14, 0.4);
      for (const s of [-1, 1]) {
        b.box('stoneRose', s * 8.78, 4.92, 0.54, 0.24, 3.0, 0.3);
        b.box(bronze, s * 8.78, 4.92, 0.7, 0.08, 3.0, 0.06);
      }

      // Dark timber-and-stone shopfront base and lintel.
      b.box(dark, 0, 0.02, 0.5, 16.9, 3.46, 0.22);
      b.box(dark, 0, 3.48, 0.55, 17.0, 0.46, 0.34);
      b.box(bronze, 0, 3.9, 0.66, 16.96, 0.06, 0.12);
      for (const s of [-1, 1]) {
        b.box(dark, s * 8.05, 0.0, 0.52, 0.72, 3.52, 0.34);
        b.box(bronze, s * 8.05, 3.36, 0.7, 0.72, 0.08, 0.08);
      }

      // Left and right display bays: dark interiors, bronze frames, warm spots.
      for (const s of [-1, 1]) {
        const bx = s * 4.25;
        b.box('#131b1e', bx, 0.6, 0.66, 6.48, 2.9, 0.06);
        b.box('#343b3e', bx, 0.02, 0.79, 6.52, 0.13, 0.68);
        b.box(bronze, bx, 3.42, 0.72, 6.56, 0.1, 0.2);
        b.box(bronze, bx, 0.52, 0.72, 6.56, 0.09, 0.2);
        for (const e of [-1, 1]) b.box(bronze, bx + e * 3.22, 0.55, 0.72, 0.1, 2.94, 0.2);
        for (const dx of [-2.1, 0, 2.1])
          b.box('goldLight', bx + dx, 3.38, 0.82, 0.55, 0.035, 0.08);
      }

      // Left bay: teal three-seat sofa, pillows, rug, artwork, side table, lamp.
      b.floor('#5a4348', -4.45, 0.82, 5.4, 0.52, 0.155);
      for (const z of [0.57, 1.07])
        b.floor('bronze', -4.45, z, 5.1, 0.035, 0.158);
      for (const x of [-7.03, -1.87])
        b.floor('bronze', x, 0.82, 0.035, 0.52, 0.158);
      const sx = -4.7, sv = 0.78;
      for (const du of [-1.85, 1.85]) for (const dv of [-0.23, 0.23])
        b.box(brass, sx + du, 0.15, sv + dv, 0.07, 0.2, 0.07);
      b.box(teal, sx, 0.34, sv, 4.1, 0.26, 0.66);
      b.box(teal, sx, 0.34, 0.53, 4.1, 0.7, 0.16);
      b.box(teal2, sx, 0.6, 0.61, 4.04, 0.03, 0.04);
      for (const e of [-1, 1]) b.box(teal, sx + e * 1.92, 0.34, sv, 0.26, 0.48, 0.66);
      for (let i = 0; i < 3; i++) {
        const x = -5.92 + i * 1.21;
        b.box(teal2, x, 0.6, 0.83, 1.14, 0.16, 0.58);
        b.box('#4a8d87', x, 0.64, 0.62, 1.1, 0.38, 0.13);
      }
      b.box('honey', -6.0, 0.68, 0.76, 0.4, 0.38, 0.13);
      b.box('stoneRose', -3.4, 0.68, 0.76, 0.4, 0.38, 0.13);
      b.rod(brass, [-6.72, 0.35, 1.11], [-2.68, 0.35, 1.11], 0.025, 0.025, 5);
      // Side table at the right end of the sofa.
      b.lathe(brass, -2.08, 0.8, 0.15, [[0.2, 0], [0.05, 0.06], [0.04, 0.38],
        [0.22, 0.42]], 10);
      b.disc(wood, -2.08, 0.8, 0.57, 0.28, 0.28, 0.055, 12);
      b.box('ivory', -2.12, 0.625, 0.78, 0.3, 0.035, 0.2);
      b.box('plum', -2.12, 0.66, 0.78, 0.26, 0.03, 0.17);
      // Floor lamp.
      b.disc(brass, -1.38, 0.72, 0.15, 0.15, 0.15, 0.04, 10);
      b.rod(brass, [-1.38, 0.19, 0.72], [-1.38, 2.08, 0.72], 0.032, 0.032, 6);
      b.lathe('#d6b16a', -1.38, 0.72, 2.05, [[0.26, 0], [0.24, 0.05],
        [0.12, 0.34], [0.03, 0.38]], 10);
      b.ball('goldLight', -1.38, 2.15, 0.72, 0.085, 0.11, 0.085, 7);
      // Framed abstract triptych above the sofa.
      b.box(bronze, -4.7, 1.38, 0.72, 4.1, 1.28, 0.07);
      b.box('#e7dbc2', -4.7, 1.48, 0.76, 3.86, 1.08, 0.03);
      b.rod(teal, [-5.45, 2.0, 0.78], [-5.45, 2.0, 0.8], 0.33, 0.001, 14);
      b.box('plum', -4.42, 1.62, 0.79, 0.65, 0.68, 0.02);
      b.box('honey', -3.5, 1.86, 0.79, 0.82, 0.3, 0.02);
      b.rod('slate', [-5.9, 1.62, 0.79], [-3.6, 1.62, 0.79], 0.024, 0.024, 5);

      // Right bay: two bentwood armchairs, side table, mirror console, lamp.
      b.floor('#5b3b46', 4.3, 0.8, 5.9, 0.52, 0.155);
      for (const z of [0.56, 1.04])
        b.floor('bronze', 4.3, z, 5.6, 0.035, 0.158);
      for (const [cx, col, cv, pil] of [[2.7, teal, 0.79, 'honey'],
        [5.0, leather, 0.81, 'stoneRose']]) {
        for (const su of [-0.36, 0.36]) for (const sv of [-0.27, 0.27]) {
          b.rod(wood, [cx + su, 0.15, cv + sv], [cx + su * 0.84, 0.5, cv + sv * 0.86],
            0.03, 0.024, 6);
        }
        b.box(wood, cx, 0.47, cv, 0.78, 0.07, 0.56);
        b.box(col, cx, 0.54, cv, 0.7, 0.13, 0.5);
        b.box(col, cx, 0.54, cv - 0.27, 0.72, 0.66, 0.12);
        b.rod(wood, [cx - 0.37, 1.21, cv - 0.28], [cx + 0.37, 1.21, cv - 0.28],
          0.04, 0.04, 6);
        for (const s of [-1, 1]) {
          const ax = cx + s * 0.4;
          b.rod(wood, [ax, 0.5, cv - 0.24], [ax, 0.86, cv - 0.22], 0.028, 0.028, 6);
          b.rod(wood, [ax, 0.86, cv - 0.22], [ax, 0.86, cv + 0.05], 0.028, 0.028, 6);
          b.rod(wood, [ax, 0.86, cv + 0.05], [ax, 0.5, cv + 0.23], 0.028, 0.026, 6);
        }
        b.box(pil, cx + 0.12, 0.68, cv - 0.12, 0.28, 0.28, 0.11);
      }
      // Side table between the chairs.
      b.lathe(brass, 3.85, 0.88, 0.15, [[0.22, 0], [0.05, 0.06], [0.04, 0.38],
        [0.24, 0.42]], 10);
      b.disc(wood, 3.85, 0.88, 0.57, 0.29, 0.29, 0.055, 12);
      b.box('teal', 3.8, 0.625, 0.86, 0.26, 0.035, 0.18);
      b.box('honey', 3.8, 0.66, 0.86, 0.22, 0.03, 0.15);
      // Tall floor lamp in the left corner.
      b.disc(brass, 1.45, 0.72, 0.15, 0.15, 0.15, 0.04, 10);
      b.rod(brass, [1.45, 0.19, 0.72], [1.45, 2.04, 0.72], 0.032, 0.032, 6);
      b.lathe('#d6b16a', 1.45, 0.72, 2.0, [[0.25, 0], [0.23, 0.05],
        [0.12, 0.33], [0.03, 0.37]], 10);
      b.ball('goldLight', 1.45, 2.1, 0.72, 0.08, 0.105, 0.08, 7);
      // Round mirror on the rear wall and console below.
      b.rod(bronze, [6.75, 2.22, 0.6], [6.75, 2.22, 0.66], 0.68, 0.66, 18);
      b.rod('#a9c6cb', [6.75, 2.22, 0.665], [6.75, 2.22, 0.69], 0.57, 0.001, 18);
      b.box(wood, 6.75, 0.78, 0.72, 1.36, 0.075, 0.4);
      for (const du of [-0.58, 0.58]) for (const dv of [-0.13, 0.13])
        b.box(brass, 6.75 + du, 0.15, 0.72 + dv, 0.055, 0.64, 0.055);
      for (const y of [0.22, 0.7]) b.box(brass, 6.75, y, 0.72, 1.26, 0.035, 0.1);
      // Console lamp and ceramic bowl.
      b.disc(brass, 7.16, 0.7, 0.855, 0.11, 0.11, 0.03, 10);
      b.rod(brass, [7.16, 0.88, 0.7], [7.16, 1.26, 0.7], 0.026, 0.026, 6);
      b.lathe('honey', 7.16, 0.7, 1.22, [[0.19, 0], [0.17, 0.05], [0.09, 0.19],
        [0.025, 0.22]], 10);
      b.ball('goldLight', 7.16, 1.27, 0.7, 0.06, 0.08, 0.06, 7);
      b.lathe('jade', 6.34, 0.72, 0.855, [[0.1, 0], [0.2, 0.06], [0.23, 0.16],
        [0.19, 0.22], [0.15, 0.22]], 10);
      b.box('plum', 6.68, 0.855, 0.74, 0.34, 0.05, 0.22);

      // Central glazed double doors with bronze frames and tall brass pulls.
      b.box('#121a1e', 0, 0.06, 0.64, 1.8, 3.3, 0.1);
      for (const s of [-1, 1]) {
        const x = s * 0.38;
        b.box(glass, x, 0.16, 0.72, 0.66, 2.9, 0.05);
        b.box(bronze, x, 2.36, 0.77, 0.66, 0.055, 0.04);
        b.quad('#527f90', [x - 0.25, 0.3, 0.752], [x - 0.05, 0.3, 0.752],
          [x + 0.22, 3.0, 0.752], [x + 0.02, 3.0, 0.752]);
        b.rod(brass, [s * 0.08, 0.92, 0.8], [s * 0.08, 1.78, 0.8], 0.035, 0.035, 6);
        b.box(bronze, s * 0.82, 0.08, 0.7, 0.16, 3.26, 0.16);
      }
      b.box(bronze, 0, 3.34, 0.7, 1.84, 0.12, 0.16);
      b.box('stoneRose', 0, -0.02, 0.78, 1.9, 0.12, 0.72);

      // Bronze-edged marquee with lit soffit and tie rods.
      b.box(dark, 0, 3.94, 1.2, 17.2, 0.22, 1.55);
      b.box(bronze, 0, 4.16, 1.2, 17.28, 0.06, 1.61);
      b.box('goldLight', 0, 3.92, 1.35, 11.8, 0.025, 0.14);
      for (const s of [-1, 1]) {
        b.rod(bronze, [s * 8.0, 5.0, 0.5], [s * 8.0, 4.2, 1.95], 0.04, 0.04, 6);
        b.rod(bronze, [s * 5.4, 4.75, 0.5], [s * 5.4, 4.2, 1.95], 0.03, 0.03, 6);
      }
      b.box(dark, 0, 3.78, 2.04, 9.2, 0.96, 0.16);
      b.box(bronze, 0, 3.82, 2.12, 9.32, 0.055, 0.05);
      b.box(bronze, 0, 4.66, 2.12, 9.32, 0.055, 0.05);
      b.sign(0, 4.26, 2.14, 8.75, 0.86, 'مبلمان ساین', 'SAIN FURNITURE', dark, ink);

      // Upper gallery windows and two flanking showroom plaques.
      for (const x of [-5, 0, 5]) {
        b.box(bronze, x, 5.08, 0.48, 3.46, 2.58, 0.18);
        b.box(glass, x, 5.22, 0.57, 3.08, 2.3, 0.08);
        b.box(bronze, x, 5.18, 0.62, 3.2, 0.08, 0.05);
        b.box(bronze, x, 7.47, 0.62, 3.2, 0.08, 0.05);
        for (const dx of [-0.52, 0.52]) b.box(bronze, x + dx, 5.24, 0.63, 0.055, 2.24, 0.05);
        b.box(bronze, x, 6.38, 0.63, 3.08, 0.055, 0.05);
        b.quad('#5b8998', [x - 1.25, 5.36, 0.62], [x - 0.65, 5.36, 0.62],
          [x + 0.55, 7.32, 0.62], [x - 0.05, 7.32, 0.62]);
        b.box('stoneRose', x, 5.0, 0.56, 3.68, 0.12, 0.3);
      }
      for (const [x, fa, en] of [[-7.75, 'نمایشگاه مبل', 'SHOWROOM'],
        [7.75, 'طراحی داخلی', 'INTERIOR DESIGN']]) {
        b.box(dark, x, 6.05, 0.52, 1.94, 0.62, 0.14);
        b.sign(x, 6.36, 0.6, 1.72, 0.52, fa, en, dark, ink);
      }
    },
  },
  {
    // 12S, 5912 m, 21 E. Pol real estate POI at 5916 m, 13 E, Bank Sepah at
    // 5888 m, 15 E (data/search.gz via target/valiasr/12.txt). The narrow
    // brick-and-tile frontage, property cards and tower model are original.
    frame: '12S',
    pin: ['Valiasr · Pol real estate', 'ولیعصر · مشاورین املاک پل', 'shop',
      'Study the miniature brick tower and the wall of listing cards under the iron canopy.',
      'Pol real estate property house sale rent مشاورین املاک پل فروش اجاره'],
    solids: [[0, 0.24, 6.8, 0.48], [0, 0.54, 1.9, 0.6], [-2.035, 0.72, 1.95, 0.62],
      [2.035, 0.72, 1.95, 0.62]],
    draw(b) {
      const green = '#173d3a', dark = '#1a2928', paper = '#f2e6cd',
        brass = '#c89d56', glass = '#2b4d5b', frame = '#123633', bronze = '#a6804d';
      b.box('brick', 0, -0.06, 0.24, 6.8, 9.12, 0.46);
      b.box('slate', 0, -0.08, 0.48, 6.84, 0.46, 0.18);
      for (const s of [-1, 1]) {
        b.box('stoneRose', s * 3.22, 0.42, 0.5, 0.34, 8.62, 0.24);
        b.box('ivory', s * 3.22, 0.42, 0.56, 0.12, 8.62, 0.2);
      }
      b.box('stoneRose', 0, 4.16, 0.52, 6.8, 0.2, 0.26);
      b.box('stoneRose', 0, 5.84, 0.52, 6.8, 0.16, 0.24);
      b.box('stoneRose', 0, 8.62, 0.52, 6.84, 0.24, 0.3);
      b.box('slate', 0, 8.86, 0.56, 6.86, 0.18, 0.36);

      // Green timber shopfront, tiled stall risers, windows and double doors.
      b.box(green, 0, 0.02, 0.5, 6.42, 3.14, 0.2);
      b.box(green, 0, 2.9, 0.56, 6.46, 0.28, 0.34);
      for (const s of [-1, 1]) {
        const x = s * 2.035;
        b.box(dark, x, 0.72, 0.64, 1.84, 1.6, 0.06);
        b.box('#102b29', x, 0.12, 0.68, 1.84, 0.5, 0.08);
        for (let i = 0; i < 5; i++)
          b.box('faience', x - 0.72 + i * 0.36, 0.2, 0.735, 0.26, 0.3, 0.03);
        b.box('stoneRose', x, 0.62, 0.6, 2.02, 0.12, 0.34);
        for (const e of [-1, 1])
          b.box(brass, x + e * 0.93, 0.74, 0.69, 0.06, 1.58, 0.06);
        b.box(brass, x, 2.3, 0.69, 1.9, 0.06, 0.07);
        b.box(frame, x, 2.34, 0.66, 1.9, 0.56, 0.1);
      }
      b.box(dark, 0, 0.04, 0.61, 1.66, 2.86, 0.08);
      for (const s of [-1, 1]) {
        const x = s * 0.37;
        b.box('#16433f', x, 0.12, 0.68, 0.68, 2.28, 0.08);
        b.box(glass, x, 1.06, 0.73, 0.46, 1.16, 0.04);
        b.quad('#5c8898', [x - 0.17, 1.16, 0.755], [x - 0.02, 1.16, 0.755],
          [x + 0.16, 2.12, 0.755], [x + 0.01, 2.12, 0.755]);
        b.box(brass, x, 0.16, 0.73, 0.58, 0.12, 0.05);
        b.rod(brass, [s * 0.09, 0.92, 0.78], [s * 0.09, 1.62, 0.78], 0.032, 0.032, 6);
        b.box(brass, s * 0.86, 0.04, 0.69, 0.16, 2.86, 0.18);
      }
      b.box(glass, 0, 2.46, 0.7, 1.46, 0.34, 0.05);
      b.box(brass, 0, 2.4, 0.74, 1.56, 0.05, 0.06);
      b.box(green, 0, 2.86, 0.66, 2.06, 0.34, 0.16);
      b.box(brass, 1.02, 1.5, 0.64, 0.13, 0.3, 0.05);
      b.box('red', 1.02, 1.6, 0.68, 0.04, 0.04, 0.03);

      // Main sign board, valance signs and the iron-framed glass canopy.
      b.box(green, 0, 3.2, 0.52, 6.2, 0.96, 0.16);
      b.sign(0, 3.68, 0.61, 5.95, 0.84, 'مشاورین املاک پل', 'POL REAL ESTATE', green, '#f7e8c4');
      b.sign(-2.035, 2.62, 0.73, 1.68, 0.38, 'فروش و اجاره', 'SALE & RENT', frame, '#f5e6c6');
      b.sign(2.035, 2.62, 0.73, 1.68, 0.38, 'مشاوره املاک', 'PROPERTY ADVICE', frame, '#f5e6c6');
      const cv0 = 0.58, cv1 = 1.55, cy0 = 3.14, cy1 = 2.98;
      for (const u0 of [-3.15, -1.6, 0, 1.6, 3.15])
        b.rod('iron', [u0, cy0, cv0], [u0, cy1, cv1], 0.035, 0.035, 6);
      for (const t of [0.0, 0.34, 0.67, 1.0]) {
        const v = cv0 + (cv1 - cv0) * t, y = cy0 + (cy1 - cy0) * t;
        b.rod('iron', [-3.18, y, v], [3.18, y, v], 0.028, 0.028, 6);
      }
      for (let i = 0; i < 4; i++) {
        const a = -3.15 + i * 1.575, c = a + 1.575;
        b.quad('#6f9ca6', [a + 0.04, cy0 + 0.025, cv0 + 0.03], [c - 0.04, cy0 + 0.025, cv0 + 0.03],
          [c - 0.04, cy1 + 0.025, cv1 - 0.03], [a + 0.04, cy1 + 0.025, cv1 - 0.03]);
      }
      for (const s of [-1, 1]) {
        b.rod('iron', [s * 3.15, 3.62, 0.55], [s * 3.15, cy1, cv1], 0.032, 0.032, 6);
        b.rod('iron', [s * 1.6, 3.52, 0.55], [s * 1.6, cy1, cv1], 0.026, 0.026, 6);
      }

      // Faience diamond panel between the sign and upper windows.
      b.box('bronze', 0, 4.44, 0.53, 6.04, 1.32, 0.14);
      b.box('faience', 0, 4.5, 0.59, 5.84, 1.2, 0.1);
      b.box('bronze', 0, 4.46, 0.64, 5.94, 0.06, 0.12);
      b.box('bronze', 0, 5.7, 0.64, 5.94, 0.06, 0.12);
      for (let i = 0; i < 7; i++) for (let j = 0; j < 2; j++) {
        const x = -2.1 + i * 0.7, y = 4.95 + j * 0.42;
        b.quad(j === 0 ? (i % 2 ? 'ivory' : 'azure') : (i % 2 ? 'azure' : 'ivory'),
          [x, y + 0.19, 0.655], [x + 0.25, y, 0.655],
          [x, y - 0.19, 0.655], [x - 0.25, y, 0.655]);
      }

      // Left window: estate-agent card display with little house silhouettes.
      for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) {
        const x = -2.57 + i * 0.53, y = 1.62 - j * 0.74;
        b.box((i + j) % 2 ? paper : '#f5ecd8', x, y, 0.71, 0.46, 0.58, 0.04);
        b.box(i % 2 ? 'teal' : 'brick', x, y + 0.33, 0.735, 0.38, 0.16, 0.02);
        b.box('teal', x - 0.08, y + 0.38, 0.742, 0.1, 0.12, 0.02);
        b.box('brick', x + 0.06, y + 0.35, 0.742, 0.12, 0.08, 0.02);
        b.box(brass, x, y + 0.22, 0.737, 0.3, 0.025, 0.018);
        b.box('slate', x, y + 0.15, 0.737, 0.36, 0.03, 0.018);
        b.box('plum', x, y + 0.08, 0.737, 0.24, 0.03, 0.018);
        b.box('red', x + 0.17, y + 0.51, 0.742, 0.055, 0.055, 0.02);
      }

      // Right window: architectural scale model on a plinth, plus a desk lamp.
      b.box('#6d452f', 2.0, 0.74, 0.78, 1.35, 0.1, 0.48);
      // Main brick tower with setbacks and balconies.
      b.box('brick', 1.96, 0.84, 0.76, 0.46, 0.82, 0.32);
      b.box(bronze, 1.96, 0.86, 0.925, 0.5, 0.06, 0.03);
      b.box(bronze, 1.96, 1.18, 0.925, 0.5, 0.05, 0.03);
      b.box(bronze, 1.96, 1.48, 0.925, 0.5, 0.05, 0.03);
      for (let i = 0; i < 2; i++) for (let j = 0; j < 4; j++)
        b.box(j % 2 ? 'azure' : glass, 1.85 + i * 0.22, 0.98 + j * 0.19, 0.93,
          0.09, 0.1, 0.02);
      b.box('ivory', 1.96, 1.66, 0.76, 0.32, 0.3, 0.23);
      for (let i = 0; i < 2; i++)
        b.box(glass, 1.87 + i * 0.17, 1.76, 0.885, 0.08, 0.1, 0.02);
      b.box('teal', 1.96, 1.96, 0.76, 0.18, 0.1, 0.14);
      b.rod('iron', [1.96, 2.06, 0.76], [1.96, 2.2, 0.76], 0.012, 0.012, 4);
      // Two flanking low houses.
      b.box('stoneRose', 1.45, 0.84, 0.78, 0.26, 0.48, 0.23);
      b.box('brick', 1.45, 1.32, 0.78, 0.32, 0.08, 0.27);
      for (let j = 0; j < 2; j++)
        b.box(glass, 1.45, 0.94 + j * 0.19, 0.9, 0.1, 0.09, 0.02);
      b.box('earth', 2.42, 0.84, 0.78, 0.25, 0.64, 0.23);
      b.box(glass, 2.42, 0.96, 0.9, 0.1, 0.1, 0.02);
      b.box(glass, 2.42, 1.22, 0.9, 0.1, 0.1, 0.02);
      b.box('slate', 2.42, 1.48, 0.78, 0.3, 0.07, 0.27);
      b.box(brass, 2.42, 1.55, 0.78, 0.12, 0.05, 0.12);
      // Miniature street lamp.
      b.rod('iron', [1.68, 0.84, 0.94], [1.68, 1.38, 0.94], 0.014, 0.014, 4);
      b.ball('goldLight', 1.68, 1.4, 0.94, 0.035, 0.04, 0.035, 5);
      // Small green banker's lamp in the corner of the bay.
      b.disc(brass, 1.24, 0.72, 0.74, 0.08, 0.08, 0.025, 8);
      b.rod(brass, [1.24, 0.765, 0.72], [1.24, 1.26, 0.72], 0.02, 0.02, 5);
      b.lathe('#1d5a4c', 1.24, 0.72, 1.22, [[0.16, 0], [0.13, 0.07],
        [0.04, 0.13]], 8);
      b.ball('goldLight', 1.24, 1.21, 0.72, 0.045, 0.05, 0.045, 6);

      // Upper storey: paired gridded windows, balcony rails and tile strip.
      for (const s of [-1, 1]) {
        const x = s * 1.45;
        b.box('stoneRose', x, 5.94, 0.5, 2.0, 2.62, 0.2);
        b.box('slate', x, 6.08, 0.58, 1.64, 2.14, 0.1);
        b.box(glass, x, 6.14, 0.65, 1.5, 2.02, 0.05);
        b.box(brass, x, 6.14, 0.69, 0.055, 2.02, 0.05);
        b.box(brass, x, 7.12, 0.69, 1.5, 0.055, 0.05);
        b.quad('#5c8b99', [x - 0.56, 6.28, 0.675], [x - 0.18, 6.28, 0.675],
          [x + 0.38, 8.08, 0.675], [x + 0.02, 8.08, 0.675]);
        b.box('stoneRose', x, 5.84, 0.58, 2.18, 0.14, 0.32);
        b.box('stoneRose', x, 8.34, 0.58, 2.18, 0.14, 0.32);
        b.rod('iron', [x - 0.82, 6.34, 0.86], [x + 0.82, 6.34, 0.86], 0.03, 0.03, 6);
        for (let i = -3; i <= 3; i++)
          b.rod('iron', [x + i * 0.27, 5.98, 0.86], [x + i * 0.27, 6.34, 0.86],
            0.016, 0.016, 5);
        b.box('iron', x, 5.92, 0.78, 1.86, 0.06, 0.28);
      }
      for (let i = 0; i < 8; i++)
        b.box(i % 2 ? 'faience' : 'ivory', 0, 5.94 + i * 0.31, 0.54, 0.32, 0.28, 0.16);
    },
  },
];
