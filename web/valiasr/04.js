// Valiasr 1500–2000 m (segment 04). Wall frames, widths, depths and heights:
// target/valiasr/04.txt and target/valiasr/frames.json (data/scene.pack).
// Trades, house names and street numbers: data/search.gz via 04.txt. All
// elevations, displays and graphics below are original interpretations fitted
// to the mapped frontages, not surveyed shopfront reconstructions.
export default [
  {
    // Aramis Hotel POI (652,-1613), 28 m west of the centreline at 1,537 m,
    // fitted to the 20 m mapped wall at 1,540 m. Brass portico, luggage trolley
    // and travertine upper bays are an interpretive hotel frontage.
    frame: '04C',
    pin: ['Valiasr · Aramis Hotel', 'ولیعصر · هتل آرامیس', 'shop',
      'A brass-canopied hotel entrance with a loaded luggage trolley on the west pavement.',
      'Aramis Hotel هتل آرامیس ولیعصر ۱۵۴۰ خیابان ولیعصر'],
    eye: [-0.8, 9.0], aim: [0, 2.0], pitch: 0.15,
    solids: [
      [0, 0.45, 19.7, 0.92],
      [-2.95, 2.75, 0.48, 0.48], [2.95, 2.75, 0.48, 0.48],
      [0, 1.45, 4.9, 1.55],
      [4.2, 1.7, 1.55, 0.95],
      [-4.4, 1.55, 0.9, 0.75],
    ],
    draw(b) {
      const stone = '#d8c7a9', stoneDark = '#bfa98a', base = '#3d4343';
      const green = '#123c40', glass = '#1b333a', brass = '#c7a15a';
      b.box(base, 0, -0.05, 0.42, 19.6, 3.82, 0.54);
      b.box(stoneDark, 0, 3.70, 0.46, 19.9, 0.26, 0.84);
      b.box(stone, 0, 3.98, 0.34, 19.5, 14.77, 0.38);

      // Seven stone pilasters frame six bays of paired windows on four floors.
      for (const u of [-9.4, -6.25, -3.13, 0, 3.13, 6.25, 9.4])
        b.box('#c8b697', u, 4.02, 0.55, 0.44, 13.9, 0.16);
      const bays = [-7.82, -4.69, -1.56, 1.56, 4.69, 7.82];
      for (const y of [5.42, 8.82, 12.22, 15.62]) {
        for (const u of bays) {
          b.box(glass, u, y, 0.56, 1.36, 1.48, 0.06);
          b.box('#274b53', u - 0.28, y + 0.12, 0.60, 0.38, 1.22, 0.03);
          b.box(stoneDark, u, y - 0.10, 0.61, 1.58, 0.11, 0.18);
          b.box(stoneDark, u, y + 1.48, 0.61, 1.60, 0.10, 0.20);
          b.box('#6a5a43', u, y, 0.60, 0.06, 1.48, 0.06);
        }
      }
      // Shallow French balconies on the second floor.
      for (const u of bays) {
        b.box(stoneDark, u, 8.72, 0.70, 1.72, 0.07, 0.34);
        b.rod('#2b2e2d', [u - 0.78, 9.42, 0.87], [u + 0.78, 9.42, 0.87], 0.03, 0.03, 5);
        for (const s of [-0.72, 0, 0.72])
          b.rod('#2b2e2d', [u + s, 8.78, 0.87], [u + s, 9.42, 0.87], 0.022, 0.022, 4);
      }

      // Main hotel sign on a deep green backing with bronze cheeks.
      b.box('#0f2d30', 0, 4.02, 0.62, 8.0, 1.38, 0.18);
      b.box(brass, -4.06, 4.04, 0.65, 0.10, 1.34, 0.22);
      b.box(brass, 4.06, 4.04, 0.65, 0.10, 1.34, 0.22);
      b.sign(0, 4.64, 0.73, 7.55, 1.18, 'هتل آرامیس', 'ARAMIS HOTEL', green, '#f7e5ba');

      // Ground-floor stone surrounds, show windows and bilingual use signs.
      b.box('#514f4a', -8.75, -0.05, 0.72, 0.38, 3.8, 0.28);
      b.box('#514f4a', 8.75, -0.05, 0.72, 0.38, 3.8, 0.28);
      for (const s of [-1, 1]) {
        const u = s * 5.9;
        b.box('#1d2b2c', u, 0.90, 0.72, 4.72, 2.36, 0.12);
        b.box('#21424b', u, 1.06, 0.79, 4.36, 2.02, 0.04);
        b.box('goldLight', u, 2.86, 0.815, 3.9, 0.06, 0.03);
        b.box('#1d2b2c', u, 1.04, 0.82, 0.10, 2.04, 0.06);
        b.box('#1d2b2c', u, 2.36, 0.82, 4.4, 0.08, 0.06);
        b.box(stoneDark, u, 0.80, 0.82, 4.98, 0.11, 0.18);
        b.sign(u, 3.43, 0.81, 3.7, 0.42, s < 0 ? 'کافه و رستوران' : 'سالن اجتماعات',
          s < 0 ? 'CAFE & RESTAURANT' : 'MEETING ROOM', green, '#f7e5ba');
        b.box('#7d6239', s * 8.85, 2.28, 0.70, 0.24, 0.5, 0.14);
        b.box('goldLight', s * 8.85, 2.34, 0.78, 0.12, 0.34, 0.05);
      }

      // Double glass entry doors with brass kick plates and handles.
      b.box('#142528', 0, 0.12, 0.72, 3.7, 2.95, 0.10);
      for (const s of [-1, 1]) {
        b.box('#23424b', s * 0.84, 0.14, 0.79, 1.52, 2.66, 0.05);
        b.box(brass, s * 0.14, 1.0, 0.83, 0.05, 0.78, 0.10);
        b.box(brass, s * 0.62, 0.16, 0.83, 1.44, 0.22, 0.06);
      }
      b.box('goldLight', 0, 2.80, 0.82, 3.2, 0.05, 0.05);
      b.box(brass, 0, 0.12, 0.84, 0.09, 2.72, 0.08);
      b.box(brass, -1.68, 0.12, 0.82, 0.09, 2.86, 0.12);
      b.box(brass, 1.68, 0.12, 0.82, 0.09, 2.86, 0.12);
      b.box(brass, 0, 2.96, 0.82, 3.7, 0.14, 0.14);

      // Cantilevered entrance canopy on two square brass-banded columns.
      b.box('#1e383b', 0, 3.24, 1.85, 6.6, 0.24, 2.52);
      b.box(brass, 0, 3.20, 3.06, 6.78, 0.34, 0.14);
      b.box('goldLight', -1.6, 3.215, 1.8, 1.2, 0.03, 0.08);
      b.box('goldLight', 1.6, 3.215, 1.8, 1.2, 0.03, 0.08);
      b.sign(0, 3.37, 3.14, 2.7, 0.32, 'ورودی هتل', 'HOTEL ENTRANCE', green, '#f7e5ba');
      for (const s of [-1, 1]) {
        const u = s * 2.95;
        b.box('#3f4544', u, 0, 2.75, 0.34, 3.24, 0.34);
        b.box(brass, u, 0.02, 2.75, 0.44, 0.16, 0.44);
        b.box(brass, u, 2.95, 2.75, 0.42, 0.12, 0.42);
      }
      b.box('pavers', 0, -0.04, 1.1, 4.8, 0.14, 1.0);
      b.box('#978c7e', 0, -0.04, 1.72, 5.2, 0.08, 0.5);

      // Brass birdcage luggage trolley with two stacked cases.
      const uk = 4.2, vk = 1.7;
      b.box('#2d3335', uk, 0.24, vk, 1.42, 0.07, 0.82);
      for (const uo of [-0.54, 0.54]) for (const vo of [-0.27, 0.27])
        b.rod('#1c2021', [uk + uo - 0.06, 0.15, vk + vo], [uk + uo + 0.06, 0.15, vk + vo], 0.14, 0.14, 8);
      for (const uo of [-0.62, 0.62]) for (const vo of [-0.32, 0.32])
        b.rod(brass, [uk + uo, 0.28, vk + vo], [uk + uo, 1.62, vk + vo], 0.03, 0.03, 5);
      for (const vo of [-0.32, 0.32])
        b.rod(brass, [uk - 0.62, 1.62, vk + vo], [uk + 0.62, 1.62, vk + vo], 0.028, 0.028, 5);
      for (const uo of [-0.62, 0.62])
        b.rod(brass, [uk + uo, 1.62, vk - 0.32], [uk + uo, 1.62, vk + 0.32], 0.028, 0.028, 5);
      b.rod(brass, [uk - 0.62, 1.62, vk + 0.32], [uk - 0.62, 1.84, vk + 0.32], 0.026, 0.026, 5);
      b.rod(brass, [uk + 0.62, 1.62, vk + 0.32], [uk + 0.62, 1.84, vk + 0.32], 0.026, 0.026, 5);
      b.rod(brass, [uk - 0.62, 1.84, vk + 0.32], [uk + 0.62, 1.84, vk + 0.32], 0.03, 0.03, 5);
      b.box('#8a3a32', uk - 0.18, 0.31, vk, 0.86, 0.44, 0.48);
      b.box('#2a2825', uk - 0.18, 0.31, vk + 0.247, 0.10, 0.44, 0.02);
      b.box('#1d5a5c', uk + 0.05, 0.75, vk - 0.02, 0.68, 0.36, 0.40);
      b.box(brass, uk + 0.05, 0.93, vk + 0.187, 0.66, 0.045, 0.02);
      b.box('#2a2825', uk + 0.05, 1.11, vk - 0.02, 0.26, 0.05, 0.06);

      // Concierge lectern with brass bell and a small services plaque.
      const uc = -4.4, vc = 1.55;
      b.box('#2b3031', uc, -0.04, vc, 0.62, 0.08, 0.5);
      b.rod(brass, [uc, 0.04, vc], [uc, 1.08, vc], 0.05, 0.04, 6);
      b.box(green, uc, 1.06, vc, 0.76, 0.54, 0.34);
      b.box(brass, uc, 1.58, vc, 0.82, 0.07, 0.4);
      b.sign(uc, 1.34, vc + 0.175, 0.68, 0.42, 'خدمات هتل', 'CONCIERGE', '#143c40', '#f7e5ba');
      b.lathe(brass, uc, vc, 1.65, [[0.08, 0], [0.10, 0.06], [0.04, 0.14]], 6);

      // Deep cornice and parapet with a raised central attic panel.
      b.box(stoneDark, 0, 17.88, 0.46, 19.95, 0.22, 0.9);
      b.box(brass, 0, 18.10, 0.46, 19.96, 0.06, 0.94);
      b.box(stone, 0, 18.16, 0.38, 19.6, 0.56, 0.48);
      b.box(stoneDark, 0, 18.72, 0.36, 5.4, 0.14, 0.52);
      b.box(stone, 0, 18.86, 0.36, 4.8, 0.08, 0.44);
    },
  },
  {
    // Pezhvak billiards club POI (702,-1680 / 724,-1803); this elevation is
    // fitted to the 11 m east wall at 1,628 m. Projecting showcase, racked
    // balls, cue sticks and 8-ball medallion are an original club display.
    frame: '04H',
    pin: ['Valiasr · Pezhvak Billiards', 'ولیعصر · باشگاه بیلیارد پژواک', 'shop',
      'Look for the black 8-ball over the green shopfront and the lit billiard table in the bay window.',
      'Pezhvak Billiard Club Snooker Pool باشگاه بیلیارد پژواک اسنوکر پاکت'],
    eye: [-0.4, 7.2], aim: [0, 1.1], pitch: 0.16,
    solids: [
      [0, 0.41, 10.6, 0.82],
      [1.65, 0.95, 6.0, 0.84],
      [-3.35, 0.95, 2.75, 0.85],
      [4.2, 1.82, 0.9, 0.55],
    ],
    draw(b) {
      const brick = '#a85f46', green = '#164c43', deep = '#102f2b';
      const cream = '#ecd9b5', wood = '#6b4227', brass = '#c7a15a';
      b.box(brick, 0, -0.05, 0.36, 10.6, 9.86, 0.42);
      b.box('#232d2c', 0, -0.05, 0.47, 10.62, 0.78, 0.48);
      for (let y = 0.90; y < 8.60; y += 0.62)
        b.box('#96543d', 0, y, 0.575, 10.56, 0.035, 0.02);

      // Sign band and stone ledge.
      b.box(deep, 0, 3.82, 0.61, 10.2, 1.18, 0.2);
      b.sign(0, 4.42, 0.725, 9.1, 0.92, 'باشگاه بیلیارد پژواک', 'PEZHVAK BILLIARDS CLUB', green, '#f6e4bf');
      b.box(cream, 0, 5.0, 0.50, 10.7, 0.14, 0.72);

      // Left entrance: recessed glazed doors, stone step, small canopy.
      const ud = -3.35;
      b.box('#101c1a', ud, 0.12, 0.59, 2.05, 2.68, 0.12);
      for (const s of [-1, 1]) {
        b.box('#264743', ud + s * 0.45, 0.16, 0.67, 0.82, 2.55, 0.05);
        b.box(brass, ud + s * 0.10, 1.05, 0.71, 0.05, 0.72, 0.08);
      }
      b.box(green, ud, 0.12, 0.67, 0.12, 2.66, 0.08);
      b.box(green, ud, 2.74, 0.67, 2.05, 0.14, 0.16);
      b.box('goldLight', ud, 2.56, 0.665, 1.7, 0.05, 0.05);
      b.box('#b8b0a2', ud, -0.04, 0.93, 2.7, 0.16, 0.72);
      b.box(green, ud, 3.14, 0.84, 2.95, 0.16, 0.62);
      b.box('goldLight', ud, 3.11, 0.85, 2.4, 0.03, 0.08);
      b.sign(ud, 3.50, 0.725, 1.75, 0.32, 'ورودی', 'ENTRANCE', green, '#f6e4bf');

      // Projecting showcase bay with a dark recess behind the table.
      b.box('#232d2c', 1.65, -0.04, 0.95, 6.0, 0.78, 0.8);
      b.box('#0d2220', 1.65, 0.76, 0.58, 5.7, 2.78, 0.1);
      b.box(green, 1.65, 3.47, 1.36, 6.02, 0.24, 0.22);
      b.box(green, 1.65, 0.69, 1.36, 6.02, 0.16, 0.22);
      b.box(green, -1.22, 0.72, 1.36, 0.18, 2.8, 0.22);
      b.box(green, 4.52, 0.72, 1.36, 0.18, 2.8, 0.22);
      b.box('#4a7d74', -0.86, 0.95, 1.40, 0.08, 2.05, 0.03);
      b.box('#4a7d74', 4.16, 1.15, 1.40, 0.07, 1.7, 0.03);

      // Billiard table inside the bay, complete with rails, pockets and lamp.
      const ut = 1.6, vt = 0.95;
      b.box(wood, ut, 0.78, vt, 3.4, 0.34, 0.68);
      b.box('#1d6a4f', ut, 1.10, vt, 3.05, 0.05, 0.5);
      b.box(wood, ut, 1.10, vt - 0.28, 3.4, 0.12, 0.11);
      b.box(wood, ut, 1.10, vt + 0.28, 3.4, 0.12, 0.11);
      b.box(wood, ut - 1.64, 1.10, vt, 0.12, 0.12, 0.56);
      b.box(wood, ut + 1.64, 1.10, vt, 0.12, 0.12, 0.56);
      for (const su of [-1, 0, 1]) for (const sv of [-1, 1])
        b.box('#121a19', ut + su * 1.64, 1.13, vt + sv * 0.28, su ? 0.16 : 0.20, 0.11, 0.16);
      const ballCols = ['#e9c22c', '#c53a2f', '#2b6db0', '#e07a2f', '#7c3f8a', '#2c8a5a', '#f1e5c8', '#1d2423'];
      for (let k = 0; k < 5; k++) for (let j = 0; j <= k; j++)
        b.disc(ballCols[(k * 3 + j) % 8], ut + 0.72 + k * 0.16, vt + (j - k / 2) * 0.145,
          1.155, 0.058, 0.058, 0.062, 6);
      b.disc('#f4efe2', ut - 0.82, vt + 0.10, 1.155, 0.058, 0.058, 0.062, 6);
      b.rod('#d9b77f', [ut - 1.48, 1.25, vt + 0.02], [ut + 0.42, 1.29, vt - 0.06], 0.026, 0.016, 5);
      b.rod(brass, [ut, 3.47, vt], [ut, 3.10, vt], 0.025, 0.025, 5);
      b.lathe(brass, ut, vt, 2.83, [[0.30, 0], [0.13, 0.25], [0.03, 0.30]], 8);
      b.box('goldLight', ut, 2.78, vt, 0.12, 0.06, 0.12);
      b.sign(1.65, 0.42, 1.356, 3.9, 0.34, 'اسنوکر و پاکت', 'SNOOKER & POOL', green, '#f6e4bf');

      // Upper storey: two tall windows, crossed cues and 8-ball medallion.
      for (const s of [-1, 1]) {
        const u = s * 3.35;
        b.box(cream, u, 5.30, 0.54, 2.15, 2.94, 0.18);
        b.box('#1b3940', u, 5.47, 0.66, 1.68, 2.52, 0.06);
        b.box('#2c5560', u - 0.28, 5.58, 0.70, 0.42, 2.28, 0.03);
        b.box('#6b6e66', u, 5.47, 0.71, 0.07, 2.52, 0.07);
        b.box('#6b6e66', u, 6.62, 0.71, 1.68, 0.07, 0.07);
        b.box('#bfa982', u, 5.22, 0.68, 2.3, 0.13, 0.24);
      }
      b.rod('#d8b57f', [-2.25, 5.02, 0.64], [2.25, 8.08, 0.64], 0.045, 0.045, 6);
      b.rod('#b98e59', [2.25, 5.02, 0.64], [-2.25, 8.08, 0.64], 0.045, 0.045, 6);
      b.ball('#1d2322', 0, 6.55, 0.55, 0.64, 0.64, 0.20, 14);
      b.ball('ivory', 0, 6.55, 0.73, 0.28, 0.28, 0.07, 10);
      b.sign(0, 6.55, 0.805, 0.24, 0.24, '۸', '', '#f4ecd9', '#1b2221');

      // Projecting sign stand on the kerb side of the bay.
      const ub = 4.2, vb = 1.82;
      for (const s of [-1, 1]) {
        b.box(wood, ub + s * 0.30, -0.02, vb, 0.07, 1.28, 0.07);
        b.box(wood, ub + s * 0.30, -0.02, vb, 0.10, 0.06, 0.46);
      }
      b.box(green, ub, 0.25, vb, 0.84, 0.92, 0.10);
      b.sign(ub, 0.72, vb + 0.056, 0.76, 0.78, 'باز است', 'OPEN', green, '#f6e4bf');

      // Brick cornice and parapet.
      b.box(cream, 0, 8.78, 0.50, 10.8, 0.22, 0.74);
      b.box(green, 0, 9.00, 0.38, 10.6, 0.66, 0.46);
      b.box(cream, 0, 9.66, 0.42, 10.75, 0.12, 0.72);
    },
  },
  {
    // Akbar Joojeh, Kalbadi Brothers POI (679,-1791), 28 m west of the
    // centreline at 1,717 m, fitted to the 20 m mapped wall at 1,727 m.
    // Pointed brick portal, tile border and charcoal grill are original.
    frame: '04M',
    pin: ['Valiasr · Akbar Joojeh', 'ولیعصر · اکبرجوجه برادران کلبادی', 'food',
      'A tiled pointed portal and open charcoal grill with skewers of joojeh on the west frontage.',
      'Akbar Joojeh Kalbadi Brothers اکبرجوجه برادران کلبادی کباب جوجه زغالی'],
    eye: [0.8, 9.4], aim: [0, 1.4], pitch: 0.16,
    solids: [
      [0, 0.44, 19.7, 0.92],
      [0, 1.25, 5.4, 1.55],
      [-8.55, 1.55, 0.95, 0.72],
    ],
    draw(b) {
      const brick = '#b56c4e', brickD = '#9b573e', cream = '#ead6ae';
      const green = '#143a33', wood = '#5f3b26', bronze = '#b98a4e', dark = '#201917';
      b.box('#463c35', 0, -0.05, 0.42, 19.7, 0.80, 0.58);
      b.box(brick, 0, 0.70, 0.36, 19.6, 8.10, 0.42);
      for (let y = 1.0; y < 8.6; y += 0.54)
        b.box(brickD, 0, y, 0.575, 19.5, 0.032, 0.02);

      // Central pointed portal: brick piers, tile strips, arch and double doors.
      for (const s of [-1, 1]) {
        b.box('bond', s * 2.32, 0, 0.55, 0.62, 6.35, 0.5);
        b.box('#4b413a', s * 2.32, -0.04, 0.58, 0.76, 0.58, 0.62);
        b.box(cream, s * 2.32, 6.28, 0.58, 0.78, 0.34, 0.68);
        b.box('faience', s * 1.86, 0.72, 0.66, 0.32, 4.30, 0.10);
      }
      b.box(dark, 0, 0.72, 0.60, 3.4, 4.30, 0.08);
      for (let i = 0; i < 8; i++) {
        const t0 = i / 8, t1 = (i + 1) / 8;
        const y0 = 5.02 + 1.26 * t0, y1 = 5.02 + 1.26 * t1;
        const h0 = Math.max(0.02, 1.7 * Math.pow(1 - t0, 0.55));
        const h1 = Math.max(0.02, 1.7 * Math.pow(1 - t1, 0.55));
        const o0 = Math.max(0.07, 2.02 * Math.pow(1 - t0, 0.58));
        const o1 = Math.max(0.07, 2.02 * Math.pow(1 - t1, 0.58));
        b.quad(dark, [-h0, y0, 0.64], [h0, y0, 0.64], [h1, y1, 0.64], [-h1, y1, 0.64]);
        b.quad('faience', [-o0, y0, 0.68], [-h0, y0, 0.68], [-h1, y1, 0.68], [-o1, y1, 0.68]);
        b.quad('faience', [h0, y0, 0.68], [o0, y0, 0.68], [o1, y1, 0.68], [h1, y1, 0.68]);
      }
      b.quad(bronze, [0, 6.54, 0.70], [0.20, 6.32, 0.70], [0, 6.10, 0.70], [-0.20, 6.32, 0.70]);
      for (const s of [-1, 1]) {
        b.box(wood, s * 0.79, 0.72, 0.69, 1.42, 3.62, 0.09);
        b.box('#4a2d1c', s * 0.79, 0.86, 0.742, 1.14, 1.22, 0.03);
        b.box('#4a2d1c', s * 0.79, 2.28, 0.742, 1.14, 1.86, 0.03);
        b.box(bronze, s * 0.16, 1.35, 0.755, 0.06, 0.95, 0.10);
        for (let j = 0; j < 6; j++)
          b.box(bronze, s * 1.36, 1.0 + j * 0.5, 0.744, 0.07, 0.07, 0.02);
      }
      b.box('goldLight', 0, 4.36, 0.645, 3.25, 0.52, 0.03);
      for (const u of [-0.8, 0, 0.8])
        b.box(wood, u, 4.36, 0.67, 0.08, 0.52, 0.05);
      b.box(wood, 0, 4.58, 0.67, 3.25, 0.06, 0.05);
      b.quad('goldLight', [0, 5.92, 0.65], [0.22, 5.58, 0.65], [0, 5.24, 0.65], [-0.22, 5.58, 0.65]);
      b.box('pavers', 0, -0.04, 1.05, 5.2, 0.20, 0.95);
      b.box('#8f8578', 0, -0.04, 1.72, 4.5, 0.10, 0.62);

      // Left wing: diamond-lattice wooden window over a tiled dado.
      const uw = -6.15;
      b.box('#1e302f', uw, 1.10, 0.60, 5.0, 2.50, 0.06);
      b.box('#c28e55', uw - 1.95, 1.20, 0.612, 0.24, 2.30, 0.02);
      b.box('#c28e55', uw + 1.95, 1.20, 0.612, 0.24, 2.30, 0.02);
      b.box(wood, uw, 3.58, 0.66, 5.36, 0.22, 0.20);
      b.box(wood, uw, 1.02, 0.66, 5.36, 0.18, 0.22);
      b.box(wood, uw - 2.58, 1.02, 0.66, 0.20, 2.78, 0.20);
      b.box(wood, uw + 2.58, 1.02, 0.66, 0.20, 2.78, 0.20);
      for (const u of [-7.40, -6.15, -4.90])
        b.box(wood, u, 1.15, 0.67, 0.11, 2.42, 0.10);
      b.box(wood, uw, 2.32, 0.69, 4.9, 0.08, 0.07);
      for (let i = 0; i < 4; i++) {
        const ua = uw + (i - 2) * 1.22 + 0.08, ub = ua + 1.06;
        b.rod('#6a432b', [ua, 1.20, 0.70], [ub, 3.52, 0.70], 0.035, 0.035, 4);
        b.rod('#6a432b', [ua, 3.52, 0.70], [ub, 1.20, 0.70], 0.035, 0.035, 4);
      }
      b.box(cream, uw, 0.90, 0.70, 5.55, 0.14, 0.28);
      b.box('faience', uw, 0.70, 0.63, 5.35, 0.20, 0.10);
      b.box('faience', uw, 3.78, 0.63, 5.5, 0.26, 0.12);
      b.box(green, uw, 4.10, 0.60, 5.3, 0.78, 0.20);
      b.sign(uw, 4.49, 0.715, 4.7, 0.60, 'چلوکباب و جوجه', 'CHELO KABAB & JOOJEH', green, '#f8e6bd');

      // Right wing: open charcoal grill with copper hood, embers and skewers.
      const ur = 6.15;
      b.box('#1c1714', ur, 1.0, 0.60, 4.9, 2.34, 0.06);
      b.box('bond', ur, 3.32, 0.68, 5.4, 0.40, 0.26);
      b.box('bond', ur - 2.52, 1.0, 0.68, 0.36, 2.34, 0.26);
      b.box('bond', ur + 2.52, 1.0, 0.68, 0.36, 2.34, 0.26);
      b.box(cream, ur, 0.82, 0.72, 5.3, 0.18, 0.30);
      b.box('faience', ur, 3.78, 0.63, 5.5, 0.26, 0.12);
      b.box(green, ur, 4.10, 0.60, 5.3, 0.78, 0.20);
      b.sign(ur, 4.49, 0.715, 4.7, 0.60, 'جوجهٔ زغالی', 'CHARCOAL JOOJEH', green, '#f8e6bd');
      b.box('#3a3d3d', ur, 1.02, 0.86, 3.6, 0.24, 0.6);
      for (let i = 0; i < 8; i++) {
        const u = ur - 1.505 + i * 0.43;
        b.box(i % 3 === 0 ? 'goldLight' : i % 3 === 1 ? 'orange' : 'red',
          u, 1.26, 0.86, 0.34, 0.07, 0.42);
      }
      b.box(bronze, ur, 2.68, 0.72, 4.4, 0.46, 0.5);
      b.box('goldLight', ur, 2.62, 0.72, 4.0, 0.05, 0.18);
      const skewY = [1.62, 1.70, 1.58], skewV = [0.68, 0.84, 1.0];
      for (let s = 0; s < 3; s++) {
        const y = skewY[s], v = skewV[s];
        b.rod('steel', [ur - 1.65, y, v], [ur + 1.65, y, v], 0.025, 0.025, 5);
        for (let k = 0; k < 4; k++) {
          const u = ur - 1.2 + k * 0.8;
          b.box(['honey', 'orange', 'lemon', '#c9893f'][(k + s) % 4],
            u, y - 0.09, v, 0.58, 0.20, 0.16);
        }
      }
      b.rod('steel', [ur - 1.72, 1.30, 0.84], [ur - 1.72, 1.84, 0.84], 0.03, 0.03, 5);
      b.rod('steel', [ur + 1.72, 1.30, 0.84], [ur + 1.72, 1.84, 0.84], 0.03, 0.03, 5);

      // Pier lanterns flanking the portal.
      for (const s of [-1, 1]) {
        const u = s * 3.12;
        b.rod(bronze, [u, 2.98, 0.60], [u, 2.98, 0.80], 0.03, 0.03, 5);
        b.box(bronze, u, 2.50, 0.80, 0.32, 0.48, 0.22);
        b.box('goldLight', u, 2.58, 0.92, 0.17, 0.30, 0.04);
        b.box(bronze, u, 2.98, 0.80, 0.38, 0.08, 0.26);
      }

      // Main restaurant sign between tile bands.
      b.box('faience', 0, 6.62, 0.60, 10.3, 0.18, 0.16);
      b.box(green, 0, 6.82, 0.58, 10.2, 1.28, 0.24);
      b.sign(0, 7.46, 0.715, 9.3, 1.08, 'اکبرجوجه برادران کلبادی',
        'AKBAR JOOJEH · KALBADI BROTHERS', green, '#f8e6bd');

      // Freestanding menu lectern on the left pavement.
      const um = -8.55, vm = 1.55;
      b.box('#3b2a20', um, -0.04, vm, 0.66, 0.09, 0.5);
      b.box(wood, um, 0.05, vm, 0.11, 1.15, 0.11);
      b.box(green, um, 1.02, vm, 0.82, 0.68, 0.10);
      b.sign(um, 1.36, vm + 0.056, 0.74, 0.56, 'منوی روز', 'TODAY’S MENU', green, '#f8e6bd');

      // Cornice, brick parapet and eight capped merlons.
      b.box(cream, 0, 8.50, 0.46, 19.85, 0.24, 0.76);
      b.box(brick, 0, 8.74, 0.38, 19.7, 0.72, 0.46);
      b.box(cream, 0, 9.46, 0.42, 19.85, 0.12, 0.66);
      for (let i = 0; i < 8; i++) {
        const u = -8.75 + i * 2.5;
        b.box(brickD, u, 9.58, 0.42, 0.78, 0.32, 0.42);
        b.box(cream, u, 9.90, 0.42, 0.84, 0.05, 0.48);
      }
    },
  },
  {
    // Bank Melli Iran POI (691,-1854), 25 m west of the centreline at 1,781 m,
    // fitted to the 20 m mapped wall at 1,783 m. Limestone portico, clock,
    // safe-deposit display and ATM alcove are an original branch design.
    frame: '04Q',
    pin: ['Valiasr · Bank Melli · Valiasr Branch', 'ولیعصر · بانک ملی ایران، شعبهٔ ولیعصر', 'landmark',
      'Limestone finned facade with a bronze-framed clock, ATM alcove and brass safe-deposit window.',
      'Bank Melli Iran Valiasr branch ATM safe deposit بانک ملی ایران شعبه ولیعصر خودپرداز صندوق امانات'],
    eye: [1.0, 9.4], aim: [0, 1.4], pitch: 0.18,
    solids: [
      [0, 0.44, 19.7, 0.92],
      [0, 1.45, 5.3, 1.9],
      [-3.05, 1.55, 0.55, 0.55], [3.05, 1.55, 0.55, 0.55],
    ],
    draw(b) {
      const stone = '#d4ccb9', stoneD = '#b3a892', stoneL = '#c9bea8';
      const blue = '#123b66', bronze = '#9c764c', glass = '#1b3841', dark = '#6c655a';
      b.box(stone, 0, -0.05, 0.34, 19.5, 12.85, 0.38);
      b.box(dark, 0, -0.05, 0.44, 19.7, 0.85, 0.62);

      // Central entrance: bronze portal, glazed doors, transom clock and steps.
      b.box('#152e36', 0, 0.14, 0.58, 4.9, 3.95, 0.10);
      b.box('#8d6e47', 0, 3.92, 0.66, 4.96, 0.22, 0.22);
      b.box('#8d6e47', -2.42, 0.14, 0.66, 0.22, 3.78, 0.24);
      b.box('#8d6e47', 2.42, 0.14, 0.66, 0.22, 3.78, 0.24);
      b.box('#8d6e47', 0, 3.04, 0.66, 4.7, 0.12, 0.18);
      b.box('#8d6e47', 0, 0.14, 0.67, 0.10, 2.9, 0.16);
      for (const s of [-1, 1]) {
        b.box('#24424c', s * 0.68, 0.16, 0.65, 1.16, 2.82, 0.05);
        b.box('#24424c', s * 1.80, 0.16, 0.65, 0.82, 2.82, 0.05);
        b.box('#8d6e47', s * 1.3, 0.14, 0.68, 0.10, 2.9, 0.10);
        b.box(bronze, s * 0.19, 1.10, 0.70, 0.05, 0.8, 0.10);
        b.box(bronze, s * 0.68, 0.16, 0.705, 0.95, 0.22, 0.04);
      }
      b.box('#1d3840', 0, 3.16, 0.64, 4.5, 0.68, 0.05);
      b.ball(bronze, 0, 3.55, 0.68, 0.52, 0.52, 0.10, 14);
      b.ball('ivory', 0, 3.55, 0.76, 0.44, 0.44, 0.07, 12);
      b.box('#25302f', 0, 3.55, 0.80, 0.035, 0.24, 0.02);
      b.box('#25302f', 0.11, 3.55, 0.80, 0.22, 0.035, 0.02);
      b.box(bronze, 0, 3.52, 0.81, 0.07, 0.07, 0.02);
      b.sign(0, 4.38, 0.785, 2.4, 0.34, 'ورودی اصلی', 'MAIN ENTRANCE', blue, '#f7ebcf');
      b.box('#b7ac97', 0, -0.04, 1.00, 4.9, 0.20, 0.90);
      b.box('#c2b7a2', 0, -0.04, 1.62, 5.1, 0.13, 0.55);
      b.box('#cdc2ad', 0, -0.04, 2.02, 5.3, 0.07, 0.45);

      // Left bay: ATM alcove with two machines.
      const ua = -4.6;
      b.box('#102530', ua, 0.14, 0.58, 2.65, 3.6, 0.10);
      b.box('#8d6e47', ua, 3.62, 0.64, 2.75, 0.12, 0.16);
      b.box('#8d6e47', -5.86, 0.14, 0.66, 0.10, 3.5, 0.14);
      b.box('#8d6e47', -3.34, 0.14, 0.66, 0.10, 3.5, 0.14);
      for (const u of [-5.25, -3.95]) {
        b.box('#394b55', u, 0.50, 0.74, 0.92, 1.92, 0.36);
        b.box(bronze, u, 0.46, 0.80, 0.98, 0.08, 0.44);
        b.box('#11242d', u, 1.00, 0.935, 0.76, 1.00, 0.04);
        b.box('azure', u, 1.46, 0.96, 0.52, 0.34, 0.03);
        b.box('#d7e6e3', u, 1.52, 0.978, 0.40, 0.05, 0.01);
        b.box('steel', u, 1.16, 0.96, 0.42, 0.22, 0.04);
        b.box('#26343c', u, 1.23, 0.985, 0.30, 0.03, 0.015);
        b.box('#26343c', u, 1.31, 0.985, 0.30, 0.03, 0.015);
        b.box('#0f1a20', u, 2.06, 0.958, 0.42, 0.05, 0.03);
        b.box('fluorescent', u, 2.50, 0.78, 0.56, 0.07, 0.10);
      }
      b.box(blue, ua, 3.02, 0.60, 2.4, 0.66, 0.16);
      b.sign(ua, 3.35, 0.695, 2.25, 0.42, 'خودپرداز', 'ATM · 24 HOURS', blue, '#f7ebcf');

      // Safe-deposit window: brass door grid inside a bronze frame.
      const us = -7.775;
      b.box('#6f5738', us, 0.98, 0.65, 2.62, 2.42, 0.16);
      b.box('#2f2a24', us, 1.06, 0.73, 2.40, 2.26, 0.04);
      b.box('#4b3a26', us, 1.14, 0.76, 2.28, 2.10, 0.04);
      const cols = [-8.63, -8.06, -7.49, -6.92];
      const rows = [1.22, 1.92, 2.62];
      for (let r = 0; r < rows.length; r++) for (let c = 0; c < cols.length; c++) {
        const u = cols[c], y = rows[r];
        b.box((r + c) % 2 ? '#b58a55' : '#a67a47', u, y, 0.80, 0.50, 0.62, 0.08);
        b.box('#2b2218', u, y + 0.32, 0.845, 0.08, 0.08, 0.02);
        b.box('steel', u, y + 0.15, 0.845, 0.20, 0.04, 0.03);
      }
      b.box(stoneL, us, 0.86, 0.72, 2.86, 0.14, 0.28);
      b.box(blue, us, 3.48, 0.61, 2.62, 0.56, 0.14);
      b.sign(us, 3.76, 0.70, 2.48, 0.38, 'صندوق امانات', 'SAFE DEPOSIT', blue, '#f7ebcf');

      // Foreign exchange window.
      const uf = 4.31;
      b.box('#6f5738', uf, 0.98, 0.65, 3.08, 2.42, 0.16);
      b.box(glass, uf, 1.08, 0.74, 2.82, 2.18, 0.05);
      for (const u of [3.45, 4.31, 5.17])
        b.box('#8d6e47', u, 1.08, 0.775, 0.07, 2.18, 0.06);
      b.box('#8d6e47', uf, 2.15, 0.775, 2.82, 0.07, 0.06);
      b.box('#32616a', 3.80, 1.25, 0.77, 0.35, 1.8, 0.02);
      b.box('goldLight', uf, 3.02, 0.78, 2.5, 0.05, 0.04);
      b.box(stoneL, uf, 0.86, 0.72, 3.3, 0.14, 0.28);
      b.box(blue, uf, 3.48, 0.61, 2.9, 0.56, 0.14);
      b.sign(uf, 3.76, 0.70, 2.75, 0.38, 'خدمات ارزی', 'FOREIGN EXCHANGE', blue, '#f7ebcf');

      // Far-right window with bronze security grille.
      const ug = 7.775;
      b.box('#6f5738', ug, 0.98, 0.65, 2.52, 2.42, 0.16);
      b.box('#1f3b42', ug, 1.08, 0.74, 2.26, 2.18, 0.05);
      b.box('goldLight', ug, 1.20, 0.775, 1.8, 0.08, 0.03);
      for (const u of [6.85, 7.45, 8.05, 8.65])
        b.box('#8d6e47', u, 1.08, 0.78, 0.075, 2.18, 0.06);
      for (const y of [1.55, 2.75])
        b.box('#8d6e47', ug, y, 0.78, 2.26, 0.06, 0.06);
      b.box(stoneL, ug, 0.86, 0.72, 2.74, 0.14, 0.28);

      // Ground-floor stone pilasters with dark bases and carved caps.
      for (const u of [-9.32, -6.26, -2.9, 2.9, 6.26, 9.32]) {
        b.box(stoneL, u, -0.02, 0.70, 0.52, 4.75, 0.42);
        b.box(stoneD, u, 4.48, 0.72, 0.62, 0.20, 0.48);
        b.box(dark, u, -0.02, 0.73, 0.62, 0.36, 0.50);
      }
      b.box(bronze, 0, 0.76, 0.755, 19.5, 0.05, 0.04);

      // Cornice over the ground floor and blue name board.
      b.box(stoneD, 0, 4.68, 0.56, 19.85, 0.26, 0.98);
      b.box('goldLight', 0, 4.66, 1.0, 18.8, 0.04, 0.06);
      b.box(bronze, 0, 4.94, 0.56, 19.87, 0.06, 1.00);
      b.box(blue, 0, 4.98, 0.62, 11.5, 1.26, 0.24);
      b.box(bronze, 0, 4.96, 0.63, 11.62, 0.06, 0.26);
      b.box(bronze, 0, 6.20, 0.63, 11.62, 0.06, 0.26);
      b.sign(0, 5.61, 0.755, 10.9, 1.14, 'بانک ملی ایران', 'BANK MELLI IRAN', blue, '#f7ebcf');

      // Upper storey stone fins, paired rows of bronze-mullioned windows.
      for (const u of [-9.32, -6.26, -3.1, 3.1, 6.26, 9.32])
        b.box(stoneL, u, 6.28, 0.65, 0.44, 5.95, 0.26);
      for (const y of [6.78, 9.48]) for (const u of [-7.775, -4.655, 4.655, 7.775]) {
        b.box(stoneD, u, y - 0.13, 0.60, 1.78, 2.06, 0.16);
        b.box(glass, u, y, 0.69, 1.44, 1.80, 0.05);
        b.box('#2f5d68', u - 0.30, y + 0.10, 0.72, 0.36, 1.55, 0.02);
        b.box('#7a5c39', u, y, 0.72, 0.065, 1.80, 0.06);
        b.box('#7a5c39', u, y + 0.86, 0.72, 1.44, 0.06, 0.06);
        b.box(stoneL, u, y - 0.22, 0.70, 1.92, 0.12, 0.24);
      }
      b.box(stoneD, 0, 8.80, 0.60, 1.55, 2.58, 0.16);
      b.box(glass, 0, 8.95, 0.69, 1.22, 2.30, 0.05);
      b.box('#2f5d68', -0.24, 9.05, 0.72, 0.30, 2.05, 0.02);
      for (const y of [9.55, 10.05, 10.55])
        b.box('#7a5c39', 0, y, 0.72, 1.22, 0.06, 0.06);
      b.box(stoneL, 0, 8.73, 0.70, 1.70, 0.12, 0.24);

      // Sunburst emblem on a blue and bronze plaque above the name board.
      b.box(stoneL, 0, 6.52, 0.58, 2.52, 2.22, 0.12);
      b.box(bronze, 0, 6.60, 0.65, 2.26, 2.06, 0.12);
      b.box(blue, 0, 6.68, 0.72, 2.06, 1.88, 0.10);
      b.ball(bronze, 0, 7.62, 0.78, 0.68, 0.68, 0.08, 14);
      b.ball('ivory', 0, 7.62, 0.82, 0.54, 0.54, 0.07, 12);
      for (let i = 0; i < 16; i++) {
        const a = i * Math.PI / 8, t = a + Math.PI / 8;
        b.quad(i % 2 ? bronze : '#d6b16a', [0, 7.62, 0.90],
          [0.42 * Math.cos(a), 7.62 + 0.42 * Math.sin(a), 0.90],
          [0.42 * Math.cos(t), 7.62 + 0.42 * Math.sin(t), 0.90], [0, 7.62, 0.90]);
      }

      // Entrance lamp piers flanking the steps.
      for (const s of [-1, 1]) {
        const u = s * 3.05, v = 1.55;
        b.box(stoneD, u, -0.04, v, 0.44, 0.88, 0.44);
        b.box(stoneL, u, 0.84, v, 0.52, 0.10, 0.52);
        b.lathe('#8d6e47', u, v, 0.94, [[0.14, 0], [0.19, 0.07]], 8);
        b.lathe('goldLight', u, v, 1.00, [[0.12, 0], [0.17, 0.16], [0.14, 0.34], [0.08, 0.42]], 8);
        b.box('#8d6e47', u, 1.42, v, 0.34, 0.08, 0.34);
      }

      // Heavy top cornice and attic.
      b.box(stoneD, 0, 12.18, 0.56, 19.86, 0.26, 0.98);
      b.box(bronze, 0, 12.44, 0.60, 19.88, 0.06, 0.92);
      b.box(stoneL, 0, 12.50, 0.42, 19.6, 0.34, 0.60);
      b.box(stoneD, 0, 12.84, 0.40, 6.0, 0.14, 0.52);
    },
  },
  {
    // Beirut Falafel, Jazireh Asl POI (758,-2058), 15 m east of the centreline
    // at 1,993 m, fitted to the 15 m mapped wall at 1,986 m. The counter,
    // fryer and striped awning are an original interpretation of the shop.
    frame: '04Z',
    pin: ['Valiasr · Beirut Falafel', 'ولیعصر · فلافلی بیروتی جزیره اصل', 'food',
      'A green tiled storefront with a striped awning, falafel fryer, pickle jars and upper brick windows.',
      'Beirut Falafel Jazireh Asl فلافلی بیروتی جزیره اصل ساندویچ فلافل ولیعصر'],
    eye: [0.4, 8.3], aim: [0, 1.2], pitch: 0.17,
    solids: [
      [0, 0.44, 14.7, 0.92],
      [2.97, 1.15, 7.05, 1.05],
      [-5.55, 0.95, 2.4, 0.78],
      [-1.05, 1.65, 0.95, 0.52],
    ],
    draw(b) {
      const wall = '#cfb08a', stone = '#c8b392', green = '#135149', greenD = '#0e3c35';
      const cream = '#f1e0bd', glass = '#1d3a40', steel = '#b9c0c5', wood = '#5a3a23';
      b.box(wall, 0, -0.05, 0.34, 14.6, 17.85, 0.38);
      b.box('#3f4543', 0, -0.05, 0.45, 14.65, 0.56, 0.62);

      // Green storefront frame, posts and pilasters.
      for (const u of [-6.85, -4.38, -1.63, -0.55, 6.45])
        b.box(green, u, -0.02, 0.62, u === -4.38 || u === -1.63 || u === -0.55 ? 0.17 : 0.20, 3.44, 0.24);
      b.box(green, -0.97, 0.50, 0.63, 1.0, 2.86, 0.16);

      // Left door, transom glow and stone threshold.
      const ud = -5.55;
      b.box('#142c2b', ud, 0.12, 0.60, 2.15, 2.80, 0.12);
      for (const s of [-1, 1]) {
        b.box('#24464b', ud + s * 0.50, 0.16, 0.68, 0.86, 2.42, 0.05);
        b.box(steel, ud + s * 0.10, 1.02, 0.72, 0.05, 0.78, 0.08);
      }
      b.box(green, ud, 0.12, 0.67, 0.11, 2.56, 0.10);
      b.box(green, ud, 2.58, 0.68, 2.15, 0.10, 0.14);
      b.box('goldLight', ud, 2.70, 0.66, 1.8, 0.04, 0.05);
      b.box('pavers', ud, -0.04, 0.95, 2.35, 0.12, 0.65);
      b.box(greenD, ud, 2.98, 0.62, 2.0, 0.42, 0.14);
      b.sign(ud, 3.18, 0.70, 1.85, 0.34, 'بیرون‌بر', 'TAKEAWAY', greenD, '#fbedd0');

      // Drinks window with three shelves of bottles and cans.
      const uw = -3.0;
      b.box('#465356', uw, 0.90, 0.65, 2.66, 2.08, 0.16);
      b.box(glass, uw, 1.04, 0.75, 2.34, 1.78, 0.05);
      b.box(green, uw, 0.51, 0.64, 2.55, 0.39, 0.14);
      const canCols = ['#c53a2f', '#dd7a31', '#2f8a7a', '#e9ca27', '#2b6db0', '#8a5a3a'];
      for (let r = 0; r < 3; r++) {
        const y = 1.34 + r * 0.46;
        b.box(steel, uw, y, 0.82, 2.18, 0.05, 0.16);
        for (let i = 0; i < 6; i++) {
          const u = -3.86 + i * 0.345;
          const h = 0.24 + ((i * 3 + r) % 3) * 0.03;
          b.box(canCols[(i + r) % 6], u, y + 0.05, 0.82, 0.15, h, 0.14);
          b.box(cream, u, y + 0.05 + h, 0.82, 0.11, 0.03, 0.11);
        }
      }
      b.box('fluorescent', uw, 2.84, 0.79, 2.05, 0.045, 0.06);
      b.box(greenD, uw, 2.98, 0.62, 2.4, 0.42, 0.14);
      b.sign(uw, 3.18, 0.70, 2.25, 0.34, 'نوشیدنی‌ها', 'COLD DRINKS', greenD, '#fbedd0');

      // Service bay: recessed backdrop, tiled counter front and steel top.
      b.box('#14312f', 2.97, 0.82, 0.56, 6.95, 2.56, 0.10);
      b.box(greenD, 2.97, -0.04, 1.06, 6.9, 0.97, 0.82);
      b.box(steel, 2.97, 0.93, 1.15, 7.0, 0.11, 1.0);
      b.box('#0c342e', 2.97, 0.10, 1.475, 6.85, 0.06, 0.03);
      for (let i = 0; i < 6; i++)
        b.box('#0d3a33', 0.30 + i * 1.08, 0.16, 1.48, 0.04, 0.70, 0.02);
      for (let i = 0; i < 8; i++) {
        if (i === 2 || i === 3) continue;
        b.box(i % 2 ? '#1d6a5b' : '#e6d3ad', 0.35 + i * 0.73, 0.57, 1.49, 0.58, 0.20, 0.025);
      }
      b.sign(2.97, 0.82, 1.503, 1.55, 0.24, 'سفارش', 'ORDER HERE', greenD, '#fbedd0');

      // Falafel fryer with oil, wire basket and handles.
      const uf = 4.85, vf = 1.12;
      b.box('#596468', uf, 1.04, vf, 1.32, 0.34, 0.62);
      b.box('#e6b53c', uf, 1.35, vf, 1.16, 0.04, 0.46);
      b.box('#c7ced1', uf, 1.39, vf, 0.86, 0.06, 0.34);
      b.rod(steel, [4.35, 1.44, 1.05], [3.85, 1.76, 0.95], 0.025, 0.025, 5);
      b.rod(steel, [5.35, 1.44, 1.05], [5.85, 1.76, 0.95], 0.025, 0.025, 5);
      for (const uo of [-0.22, 0.22]) for (const vo of [-0.08, 0.12])
        b.disc('#7a6134', uf + uo, vf + vo, 1.45, 0.07, 0.07, 0.05, 6);

      // Tray of falafel patties on paper, stacked pita, pickle jars and sauces.
      const ut = 3.35, vt = 1.18;
      b.box(steel, ut, 1.04, vt, 1.2, 0.06, 0.56);
      b.box('ivory', ut, 1.10, vt, 1.08, 0.015, 0.46);
      for (let r = 0; r < 2; r++) for (let i = 0; i < 5; i++) {
        const u = 2.85 + i * 0.24, v = r ? 1.31 : 1.05;
        b.disc(['#6f5a30', '#7f6535', '#8a6b38'][(i + r) % 3], u, v, 1.115, 0.072, 0.072, 0.055, 6);
      }
      for (let i = 0; i < 4; i++)
        b.disc(i % 2 ? '#d8b375' : '#e7c88b', 2.05, 1.02, 1.04 + i * 0.065, 0.265, 0.265, 0.07, 9);
      b.lathe('#b9c58f', 0.45, 1.10, 1.04, [[0.13, 0], [0.15, 0.06], [0.15, 0.32], [0.11, 0.38], [0.11, 0.43]], 7);
      b.disc('#8f2f2a', 0.45, 1.10, 1.47, 0.12, 0.12, 0.05, 8);
      b.lathe('#d9b96e', 0.90, 1.18, 1.04, [[0.13, 0], [0.15, 0.06], [0.15, 0.32], [0.11, 0.38], [0.11, 0.43]], 7);
      b.disc('#8f2f2a', 0.90, 1.18, 1.47, 0.12, 0.12, 0.05, 8);
      for (const [u, v, key, cap] of [[1.38, 1.0, '#f1e0bd', '#c53a2f'], [1.56, 1.24, '#e1b95d', '#2f6b3d']]) {
        b.lathe(key, u, v, 1.04, [[0.055, 0], [0.07, 0.18], [0.045, 0.26], [0.03, 0.33]], 6);
        b.disc(cap, u, v, 1.37, 0.035, 0.035, 0.04, 6);
      }
      b.lathe('#b98a4e', 2.72, 1.50, 1.04, [[0.15, 0], [0.11, 0.05], [0.04, 0.10], [0.04, 0.19]], 6);
      b.box('ivory', 6.03, 1.04, 1.05, 0.52, 0.26, 0.42);
      b.box('#1d6a5b', 6.03, 1.16, 1.05, 0.53, 0.07, 0.43);
      b.box('#d9c39d', 5.86, 1.04, 1.38, 0.36, 0.34, 0.12);

      // Striped green and cream canvas awning with valance and tie rods.
      for (let i = 0; i < 8; i++) {
        const u0 = -0.65 + i * 0.9125, u1 = u0 + 0.9125;
        const key = i % 2 ? green : '#f1dfba';
        b.quad(key, [u0, 3.12, 0.78], [u1, 3.12, 0.78], [u1, 2.62, 2.05], [u0, 2.62, 2.05]);
        b.quad(key, [u0, 2.62, 2.05], [u1, 2.62, 2.05], [u1, 2.40, 2.05], [u0, 2.40, 2.05]);
      }
      b.rod(steel, [-0.5, 3.05, 0.80], [-0.5, 2.66, 2.03], 0.035, 0.035, 5);
      b.rod(steel, [6.5, 3.05, 0.80], [6.5, 2.66, 2.03], 0.035, 0.035, 5);

      // Main fascia sign, tile trim and transition cornice.
      b.box(greenD, 0, 3.42, 0.62, 13.9, 0.96, 0.28);
      b.box('goldLight', 0, 3.40, 0.78, 13.2, 0.035, 0.04);
      b.sign(0, 3.88, 0.775, 10.7, 0.82, 'فلافلی بیروتی جزیره اصل',
        'BEIRUT FALAFEL · JAZIREH ASL', greenD, '#fbedd0');
      b.box('faience', 0, 4.38, 0.60, 14.5, 0.16, 0.16);
      b.box(stone, 0, 4.54, 0.46, 14.72, 0.20, 0.80);

      // Freestanding A-board beside the counter.
      const ub = -1.05, vb = 1.65;
      for (const s of [-1, 1]) {
        b.box(wood, ub + s * 0.33, -0.02, vb, 0.07, 1.28, 0.07);
        b.box(wood, ub + s * 0.33, -0.02, vb, 0.10, 0.06, 0.46);
      }
      b.box(green, ub, 0.25, vb, 0.84, 0.92, 0.10);
      b.sign(ub, 0.72, vb + 0.056, 0.76, 0.78, 'فلافل تازه', 'FRESH FALAFEL', green, '#fbedd0');

      // Four storeys of windows with stone surrounds, sills and AC units.
      for (const u of [-4.9, 0, 4.9]) for (const y of [5.35, 8.45, 11.55, 14.65]) {
        b.box('#c1aa84', u, y - 0.15, 0.57, 1.84, 2.10, 0.12);
        b.box(glass, u, y, 0.65, 1.48, 1.85, 0.05);
        b.box('#2f5c60', u - 0.32, y + 0.10, 0.68, 0.38, 1.58, 0.02);
        b.box('#5d5347', u, y, 0.70, 0.065, 1.85, 0.05);
        b.box('#5d5347', u, y + 0.88, 0.70, 1.48, 0.055, 0.05);
        b.box('#b59f7b', u, y - 0.28, 0.69, 2.0, 0.12, 0.24);
      }
      for (const y of [7.72, 10.82, 13.92])
        b.box('#c3ad88', 0, y, 0.54, 14.7, 0.16, 0.14);
      for (const [u, y] of [[2.85, 8.45], [-2.95, 11.55], [2.95, 14.65]]) {
        b.box('#b5bcc0', u, y + 0.05, 0.74, 0.78, 0.46, 0.32);
        for (let j = 0; j < 3; j++)
          b.box('#6f7578', u, y + 0.12 + j * 0.11, 0.91, 0.62, 0.04, 0.02);
        b.box('#59554f', u, y - 0.02, 0.74, 0.84, 0.05, 0.36);
      }
      for (const s of [-1, 1])
        b.rod('#6c6255', [s * 7.14, 0.60, 0.60], [s * 7.14, 17.64, 0.60], 0.05, 0.05, 5);

      // Cornice, parapet and three tile panels.
      b.box(stone, 0, 16.68, 0.48, 14.74, 0.24, 0.82);
      b.box('#c5ad87', 0, 16.92, 0.38, 14.6, 0.76, 0.48);
      for (const u of [-4.9, 0, 4.9])
        b.box('faience', u, 17.10, 0.625, 1.3, 0.30, 0.05);
      b.box(stone, 0, 17.68, 0.42, 14.75, 0.18, 0.66);
    },
  },
];
