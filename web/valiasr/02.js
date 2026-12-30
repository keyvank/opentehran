// Valiasr segment 02, 0.50–1.00 km uphill (Taleghani to Damascus/Justice).
// Frames, widths and depths: target/valiasr/02.txt & frames.json.
// Places: data/search.gz POIs (Line 7 BRT at 513/600 m, Tehran Theater at
// 636 m E, Hodhod Hotel at 712 m E, Bank Maskan at 796 m W, Ministry of
// Justice at 966 m W). These are original symbolic streetscape interpretations
// fitted to the mapped wall frames, not surveyed reconstructions of facades.
export default [
  {
    // BRT Line 7 stop wall on the east frontage approaching Taleghani.
    // The articulated bus, tile field and route diagram are interpretive.
    frame: '02B',
    pin: ['Valiasr · Line 7 BRT Stop', 'ولیعصر · ایستگاه خط ۷ تندرو', 'street',
      'A tiled stop wall and bus relief on the east side just before Taleghani.',
      'Line 7 BRT bus Taleghani خط ۷ اتوبوس تندرو طالقانی بی آر تی'],
    pitch: 0.22,
    solids: [[0, 0.30, 12.5, 0.56], [-5.15, 1.30, 0.24, 0.24], [5.15, 1.30, 0.24, 0.24],
      [-4.55, 0.92, 2.9, 0.58], [4.0, 0.94, 1.24, 0.82]],
    draw(b) {
      const navy = '#0d3346', teal = '#156a76', aqua = '#2e98a0';
      const gold = '#f0bc3a', cream = '#fff0d2', dark = '#132a34', glass = '#18333d';
      b.box(navy, 0, -0.06, 0.30, 12.5, 7.78, 0.44);
      b.box(cream, 0, 7.56, 0.38, 12.68, 0.17, 0.66);
      b.box(gold, 0, 7.44, 0.535, 12.56, 0.08, 0.05);

      // Roundel 7, main title and station plate on the navy frieze.
      for (let i = 0; i < 22; i++) {
        const a = i * Math.PI / 11, t = a + Math.PI / 11;
        b.quad(gold, [-4.55, 6.22, 0.545], [-4.55 + 1.20 * Math.cos(a), 6.22 + 1.20 * Math.sin(a), 0.545],
          [-4.55 + 1.20 * Math.cos(t), 6.22 + 1.20 * Math.sin(t), 0.545], [-4.55, 6.22, 0.545]);
        b.quad(navy, [-4.55, 6.22, 0.565], [-4.55 + 0.98 * Math.cos(a), 6.22 + 0.98 * Math.sin(a), 0.565],
          [-4.55 + 0.98 * Math.cos(t), 6.22 + 0.98 * Math.sin(t), 0.565], [-4.55, 6.22, 0.565]);
      }
      b.sign(-4.55, 6.22, 0.585, 1.34, 0.72, '۷', 'LINE 7', navy, gold);
      b.sign(1.7, 6.88, 0.56, 7.6, 0.94, 'خط ۷ اتوبوس تندرو', 'BRT LINE 7', navy, cream);
      b.sign(1.7, 5.86, 0.56, 6.2, 0.68, 'ایستگاه طالقانی', 'TALEGHANI STATION', teal, cream);

      // Articulated bus relief in profile, between canopy and sign band.
      const busX = [-3.135, 1.925];
      for (const [x, w] of [[-3.135, 3.43], [1.925, 5.65]]) {
        b.box('#f3e7cd', x, 4.02, 0.56, w, 1.08, 0.30);
        b.box(teal, x, 4.02, 0.625, w, 0.42, 0.30);
        b.box(gold, x, 4.42, 0.632, w, 0.075, 0.30);
        b.box(cream, x, 5.06, 0.56, w, 0.11, 0.34);
      }
      b.box(dark, -1.16, 4.08, 0.56, 0.54, 0.94, 0.26);
      for (let i = 0; i < 4; i++) b.box('steel', -1.36 + i * 0.135, 4.10, 0.70, 0.055, 0.90, 0.04);
      // Windows, doors, destination and wheels.
      for (const [x, w] of [[-4.20, 1.06], [-3.06, 1.06], [-1.98, 0.68],
        [0.08, 0.74], [0.98, 0.74], [1.88, 0.74], [3.42, 0.78], [4.30, 0.52]]) {
        b.box(glass, x, 4.58, 0.72, w, 0.42, 0.035);
      }
      b.box(dark, 2.72, 4.14, 0.725, 0.62, 0.86, 0.035);
      b.box(aqua, 2.72, 4.15, 0.745, 0.48, 0.80, 0.02);
      b.box(gold, 2.72, 4.55, 0.76, 0.05, 0.06, 0.02);
      for (const x of [-4.12, -0.14, 3.86]) {
        b.rod('#101c22', [x, 4.02, 0.70], [x, 4.02, 0.84], 0.34, 0.34, 10);
        b.rod('steel', [x, 4.02, 0.84], [x, 4.02, 0.885], 0.15, 0.15, 8);
      }
      b.box('steel', 1.6, 5.17, 0.56, 1.6, 0.14, 0.30);
      b.box(gold, -3.1, 5.17, 0.56, 1.0, 0.12, 0.26);

      // Shelter canopy, edge band, lamps and posts.
      b.box(teal, 0, 3.18, 0.95, 11.5, 0.17, 0.96);
      b.box(cream, 0, 3.30, 0.90, 11.54, 0.05, 1.02);
      b.box(gold, 0, 3.07, 1.405, 11.42, 0.11, 0.07);
      for (let i = 0; i < 7; i++) b.box('goldLight', -4.2 + i * 1.4, 3.145, 0.95, 0.46, 0.035, 0.12);
      for (const s of [-1, 1]) {
        b.disc('iron', s * 5.15, 1.30, 0, 0.17, 0.17, 0.14, 10);
        b.rod('steel', [s * 5.15, 0.14, 1.30], [s * 5.15, 3.10, 1.30], 0.075, 0.075, 8);
        b.rod(gold, [s * 5.15, 1.05, 1.30], [s * 5.15, 1.16, 1.30], 0.10, 0.10, 8);
      }

      // Tiled lower wall, pilasters, diamond border and route diagram.
      b.box(dark, 0, -0.06, 0.535, 12.3, 0.46, 0.10);
      b.box('faience', 0, 0.40, 0.525, 12.2, 2.06, 0.06);
      for (let i = -6; i <= 6; i++) {
        b.box(teal, i * 1.02, 0.38, 0.55, 0.14, 2.12, 0.075);
      }
      b.box(cream, 0, 2.45, 0.535, 12.2, 0.46, 0.075);
      for (let i = 0; i < 13; i++) {
        const u = -5.4 + i * 0.9, v = 0.58;
        b.quad(i % 2 ? gold : teal, [u - 0.23, 2.68, v], [u, 2.43, v],
          [u + 0.23, 2.68, v], [u, 2.93, v]);
      }
      b.box(teal, 0, 2.91, 0.54, 12.25, 0.25, 0.08);

      // Route board: Line 7 strip with terminal rings and stop pips.
      b.box(cream, -0.70, 0.66, 0.595, 4.15, 1.62, 0.10);
      b.box(gold, -0.70, 0.64, 0.61, 4.24, 0.08, 0.09);
      b.box(gold, -0.70, 2.24, 0.61, 4.24, 0.08, 0.09);
      b.sign(-0.70, 1.98, 0.66, 2.5, 0.42, 'مسیر خط ۷', 'LINE 7 ROUTE', teal, cream);
      b.box(navy, -0.70, 1.28, 0.655, 3.20, 0.055, 0.03);
      for (let i = 0; i < 8; i++) {
        const u = -2.10 + i * 0.40, r = i === 0 || i === 7 ? 0.105 : 0.07;
        b.rod(i === 0 || i === 7 ? gold : teal, [u, 1.307, 0.655], [u, 1.307, 0.69], r, r, 8);
      }
      b.box(gold, -2.52, 0.78, 0.655, 0.26, 0.16, 0.03);

      // Slatted bench under the left canopy bay.
      b.box('#5a412c', -4.55, 0.38, 0.93, 2.7, 0.085, 0.46);
      b.box('#6d5036', -4.55, 0.45, 0.72, 2.7, 0.42, 0.08);
      for (const s of [-1, 1]) {
        b.box('iron', -4.55 + s * 1.05, 0.02, 0.93, 0.10, 0.38, 0.44);
      }
      b.box('iron', -4.55, 0.46, 0.93, 2.78, 0.045, 0.06);

      // E-ticket machine with screen, slot and card reader.
      b.box('iron', 4.0, -0.05, 0.94, 1.08, 0.22, 0.78);
      b.box(dark, 4.0, 0.14, 0.94, 1.02, 2.10, 0.72);
      b.box(teal, 4.0, 2.18, 0.94, 1.08, 0.10, 0.78);
      b.box(gold, 4.0, 2.28, 1.31, 1.06, 0.06, 0.04);
      b.box(glass, 4.0, 1.36, 1.305, 0.72, 0.50, 0.035);
      b.box(aqua, 3.98, 1.42, 1.325, 0.58, 0.36, 0.015);
      b.box('goldLight', 4.0, 1.23, 1.31, 0.52, 0.035, 0.025);
      b.box('steel', 4.0, 0.96, 1.31, 0.58, 0.055, 0.03);
      b.rod('steel', [4.36, 1.66, 1.29], [4.36, 1.66, 1.35], 0.075, 0.075, 8);
      b.box('iron', 4.0, 0.58, 1.31, 0.46, 0.11, 0.03);
      b.sign(4.0, 2.68, 0.59, 2.5, 0.40, 'بلیت الکترونیک', 'E-TICKET', navy, cream);
    },
  },
  {
    // Tehran Theater (POI 636 m E): an invented playhouse frontage with
    // marquee, twin poster cases, masks and booth. Not a measured elevation.
    frame: '02H',
    pin: ['Valiasr · Tehran Theater', 'ولیعصر · تماشاخانه تهران', 'theater',
      'A marquee, drama masks and twin playbills on the east frontage near 640 m.',
      'Tehran Theater Tamashakhaneh Tamasakhane تئاتر تماشاخانه تهران نمایش'],
    pitch: 0.16,
    solids: [[0, 0.31, 19.4, 0.62], [0, 1.30, 6.5, 1.32],
      [-5.35, 2.34, 0.24, 0.24], [5.35, 2.34, 0.24, 0.24],
      [4.45, 0.83, 2.35, 0.78]],
    draw(b) {
      const stone = '#b99c7d', light = '#ddc8a9', wine = '#5b2430', deep = '#281720';
      const gold = '#d1a04b', glass = '#14252b', cream = '#f5e8cc', teal = '#174b55';
      b.box(stone, 0, -0.05, 0.30, 19.4, 6.55, 0.46);
      for (let i = 0; i < 3; i++) {
        b.box('#a98a6e', 0, 1.02 + i * 1.03, 0.535, 19.34, 0.035, 0.025);
      }
      b.box(light, 0, 6.42, 0.42, 19.62, 0.30, 0.76);
      b.box(gold, 0, 6.72, 0.42, 19.62, 0.075, 0.78);
      b.box(wine, 0, 6.30, 0.55, 19.3, 0.10, 0.12);

      // Fluted corner pilasters with bases and capitals.
      for (const u of [-9.38, -6.02, 6.02, 9.38]) {
        b.box(light, u, 0.30, 0.54, 0.54, 5.95, 0.34);
        b.box(cream, u, 5.98, 0.55, 0.70, 0.22, 0.50);
        b.box(cream, u, 0.12, 0.55, 0.72, 0.34, 0.52);
        for (let i = -1; i <= 1; i++) b.box('#ad9276', u + i * 0.14, 0.52, 0.72, 0.045, 5.34, 0.03);
      }

      // Central doorway, landing and broad steps.
      b.box(deep, 0, 0.30, 0.555, 5.7, 3.82, 0.06);
      b.box('#8b5d42', 0, 3.52, 0.58, 4.70, 0.42, 0.07);
      b.box('#b6a086', 0, -0.05, 1.45, 6.5, 0.19, 0.98);
      b.box(gold, 0, 0.115, 1.938, 6.46, 0.027, 0.035);
      b.box('#c7b095', 0, -0.05, 1.22, 6.5, 0.33, 0.52);
      b.box(gold, 0, 0.255, 1.478, 6.46, 0.027, 0.035);
      b.box(light, 0, -0.05, 0.84, 6.5, 0.48, 0.44);
      b.box(gold, 0, 0.405, 1.058, 6.46, 0.027, 0.035);
      for (const u of [-1.6, -0.53, 0.53, 1.6]) {
        b.box(glass, u, 0.43, 0.61, 1.02, 3.02, 0.07);
        b.box(gold, u - 0.53, 0.43, 0.66, 0.075, 3.05, 0.06);
        b.box(gold, u + 0.53, 0.43, 0.66, 0.075, 3.05, 0.06);
      }
      b.box(gold, 0, 3.42, 0.66, 4.4, 0.09, 0.07);
      b.box(gold, 0, 0.52, 0.67, 4.4, 0.09, 0.07);
      for (const s of [-1, 1]) {
        b.rod(gold, [s * 0.18, 1.24, 0.70], [s * 0.18, 2.18, 0.70], 0.038, 0.038, 6);
      }
      // Transom sunburst in the doorway head.
      b.box(cream, 0, 3.61, 0.575, 4.5, 0.30, 0.045);
      for (let i = 0; i < 9; i++) {
        const u = -1.96 + i * 0.49;
        b.quad(gold, [u, 3.64, 0.605], [u + 0.12, 3.64, 0.605], [u + 0.06, 3.88, 0.605], [u - 0.06, 3.88, 0.605]);
      }

      // Projecting marquee, front plate, sign, bulb rows and posts.
      b.box(wine, 0, 4.00, 1.50, 11.6, 0.44, 2.32);
      b.floor(deep, 0, 1.50, 11.3, 2.0, 4.00);
      b.box(cream, 0, 4.44, 1.66, 11.2, 0.16, 1.86);
      b.box(wine, 0, 4.56, 1.92, 10.7, 0.12, 1.28);
      b.box(deep, 0, 4.02, 2.72, 10.9, 1.12, 0.15);
      b.box(gold, 0, 3.99, 2.75, 10.98, 0.08, 0.12);
      b.box(gold, 0, 5.10, 2.75, 10.98, 0.075, 0.12);
      b.sign(0, 4.55, 2.80, 8.4, 0.96, 'تماشاخانه تهران', 'TEHRAN THEATER', '#241a28', '#ffd98a');
      // Under-canopy lamps.
      for (let i = 0; i < 11; i++) {
        b.box('goldLight', -4.9 + i * 0.98, 3.965, 2.34, 0.17, 0.045, 0.14);
        b.rod(gold, [-4.9 + i * 0.98, 3.96, 2.42], [-4.9 + i * 0.98, 3.91, 2.42], 0.045, 0.03, 5);
      }
      for (let i = 0; i < 6; i++) {
        b.box('goldLight', -5.52, 3.965, 0.55 + i * 0.36, 0.14, 0.045, 0.17);
        b.box('goldLight', 5.52, 3.965, 0.55 + i * 0.36, 0.14, 0.045, 0.17);
      }
      for (const s of [-1, 1]) {
        b.disc('iron', s * 5.35, 2.34, 0, 0.18, 0.18, 0.11, 10);
        b.rod('bronze', [s * 5.35, 0.11, 2.34], [s * 5.35, 4.00, 2.34], 0.075, 0.075, 8);
        for (const y of [1.05, 2.25, 3.75]) {
          b.rod(gold, [s * 5.35, y, 2.34], [s * 5.35, y + 0.11, 2.34], 0.105, 0.105, 8);
        }
      }

      // Ticket booth to the right of the steps.
      b.box('#7a3d2f', 4.45, 0.02, 0.78, 2.15, 2.60, 0.52);
      b.box('#5b2a24', 4.45, 1.08, 1.05, 2.26, 0.10, 0.21);
      b.box(glass, 4.45, 1.28, 1.045, 1.52, 0.76, 0.04);
      for (let i = 0; i < 5; i++) b.box(gold, 3.78 + i * 0.335, 1.28, 1.072, 0.045, 0.78, 0.03);
      b.box(wine, 4.45, 2.62, 0.80, 2.34, 0.12, 0.62);
      b.box(gold, 4.45, 2.74, 0.82, 2.20, 0.065, 0.56);
      b.box(deep, 4.45, 2.10, 1.07, 1.74, 0.48, 0.05);
      b.sign(4.45, 2.34, 1.11, 1.62, 0.40, 'بلیت', 'TICKETS', '#241a28', '#ffd98a');
      b.box(gold, 4.52, 1.12, 1.13, 0.24, 0.10, 0.05);
      b.box(gold, 4.36, 0.86, 1.06, 0.52, 0.13, 0.04);

      // Small playbill board under the left marquee bay.
      b.box(wine, -4.45, 0.88, 0.65, 1.72, 2.62, 0.20);
      b.box(cream, -4.45, 0.98, 0.76, 1.44, 2.42, 0.04);
      b.box(teal, -4.45, 1.08, 0.785, 1.28, 1.55, 0.03);
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4, t = a + Math.PI / 4;
        b.quad(i % 2 ? gold : cream, [-4.45, 3.08, 0.80],
          [-4.45 + 0.50 * Math.cos(a), 3.08 + 0.50 * Math.sin(a), 0.80],
          [-4.45 + 0.50 * Math.cos(t), 3.08 + 0.50 * Math.sin(t), 0.80], [-4.45, 3.08, 0.80]);
        b.quad(i % 2 ? teal : wine, [-4.45, 3.08, 0.805],
          [-4.45 + 0.27 * Math.cos(a), 3.08 + 0.27 * Math.sin(a), 0.805],
          [-4.45 + 0.27 * Math.cos(t), 3.08 + 0.27 * Math.sin(t), 0.805], [-4.45, 3.08, 0.805]);
      }
      for (let i = 0; i < 3; i++) {
        b.box(i % 2 ? cream : gold, -4.45, 1.22 + i * 0.17, 0.80, 0.46 + (i % 2) * 0.26, 0.055, 0.025);
      }

      // Side poster cases with original abstract playbill art.
      for (const s of [-1, 1]) {
        const x = s * 7.66, sign = s < 0 ? 'تراژدی' : 'کمدی';
        const en = s < 0 ? 'TRAGEDY' : 'COMEDY';
        b.box('#3a2328', x, 1.06, 0.65, 3.46, 3.28, 0.24);
        b.box(gold, x, 1.02, 0.72, 3.56, 0.10, 0.34);
        b.box(gold, x, 4.30, 0.72, 3.56, 0.10, 0.34);
        b.box(gold, x - 1.76, 1.06, 0.72, 0.10, 3.28, 0.34);
        b.box(gold, x + 1.76, 1.06, 0.72, 0.10, 3.28, 0.34);
        b.box(s < 0 ? '#123d4a' : '#7a2d32', x, 1.14, 0.79, 3.08, 3.06, 0.06);
        // Diagonal spotlight and stage floor.
        const art = 0.83;
        b.quad(s < 0 ? '#1c5664' : '#9c4037', [x - 1.48, 1.16, art], [x + 1.48, 1.16, art],
          [x + 0.70, 4.18, art], [x + 1.48, 4.18, art]);
        b.box(s < 0 ? '#0e2d36' : '#5a1e29', x, 1.14, 0.815, 3.08, 0.52, 0.025);
        // Abstract mask face, eyes and expressive mouth.
        for (let i = 0; i < 16; i++) {
          const a = i * Math.PI / 8, t = a + Math.PI / 8;
          b.quad(cream, [x, 2.86, 0.85], [x + 0.68 * Math.cos(a), 2.86 + 0.92 * Math.sin(a), 0.85],
            [x + 0.68 * Math.cos(t), 2.86 + 0.92 * Math.sin(t), 0.85], [x, 2.86, 0.85]);
        }
        for (const e of [-1, 1]) {
          b.box('#2b2228', x + e * 0.28, 2.96, 0.86, 0.30, s < 0 ? 0.09 : 0.12, 0.03);
          if (s < 0) b.box('#2b2228', x + e * 0.30, 3.28, 0.86, 0.22, 0.055, 0.03);
          else b.box('#2b2228', x + e * 0.29, 3.25, 0.86, 0.20, 0.055, 0.03);
        }
        if (s < 0) {
          b.quad('#2b2228', [x - 0.34, 2.33, 0.86], [x - 0.02, 2.45, 0.86],
            [x - 0.02, 2.55, 0.86], [x - 0.34, 2.43, 0.86]);
          b.quad('#2b2228', [x + 0.02, 2.45, 0.86], [x + 0.34, 2.33, 0.86],
            [x + 0.34, 2.43, 0.86], [x + 0.02, 2.55, 0.86]);
          b.quad('#8ed3dc', [x - 0.25, 2.84, 0.865], [x - 0.20, 2.94, 0.865],
            [x - 0.25, 3.06, 0.865], [x - 0.30, 2.95, 0.865]);
        } else {
          for (let i = 0; i < 2; i++) {
            const y0 = 2.40 - i * 0.02;
            b.quad('#2b2228', [x - 0.34, y0 + 0.00, 0.86], [x + 0.02, y0 - 0.16, 0.86],
              [x - 0.02, y0 - 0.06, 0.86], [x - 0.34, y0 + 0.10, 0.86]);
            b.quad('#2b2228', [x + 0.02, y0 - 0.16, 0.86], [x + 0.34, y0 + 0.00, 0.86],
              [x + 0.34, y0 + 0.10, 0.86], [x - 0.02, y0 - 0.06, 0.86]);
          }
        }
        // Ribbon title plate beneath each poster.
        b.box('#3a2328', x, 0.60, 0.58, 2.74, 0.46, 0.10);
        b.sign(x, 0.83, 0.635, 2.36, 0.34, sign, en, '#3a2328', '#ffd98a');
        // Gold stars and a sun/tear accent around the face.
        for (const [u, y, r] of [[-1.17, 3.94, 0.15], [1.18, 3.72, 0.12], [-1.22, 1.82, 0.12]]) {
          if (s > 0 || (u > 0 && y > 3)) {
            b.quad(gold, [x + u - r, y, 0.85], [x + u, y - r, 0.85], [x + u + r, y, 0.85], [x + u, y + r, 0.85]);
          }
        }
        // Big drama mask above the poster case, with radiating rays.
        const my = 5.42;
        for (let i = 0; i < 14; i++) {
          const a = i * Math.PI / 7, t = a + Math.PI / 14;
          b.quad(i % 2 ? gold : '#8a6a45', [x + 0.56 * Math.cos(a), my + 0.56 * Math.sin(a), 0.58],
            [x + 0.94 * Math.cos(t), my + 0.94 * Math.sin(t), 0.58],
            [x + 0.56 * Math.cos(t), my + 0.56 * Math.sin(t), 0.58],
            [x + 0.94 * Math.cos(a), my + 0.94 * Math.sin(a), 0.58]);
        }
        for (let i = 0; i < 14; i++) {
          const a = i * Math.PI / 7, t = a + Math.PI / 7;
          b.quad(cream, [x, my, 0.57], [x + 0.52 * Math.cos(a), my + 0.66 * Math.sin(a), 0.57],
            [x + 0.52 * Math.cos(t), my + 0.66 * Math.sin(t), 0.57], [x, my, 0.57]);
        }
        for (const e of [-1, 1]) {
          const c = x + e * 0.30;
          if (s < 0) {
            b.quad('#3a2328', [c - 0.08, my + 0.07, 0.60], [c + 0.08, my + 0.07, 0.60],
              [c + 0.12, my + 0.20, 0.60], [c - 0.12, my + 0.20, 0.60]);
          } else {
            b.quad('#3a2328', [c - 0.08, my + 0.13, 0.60], [c + 0.08, my + 0.13, 0.60],
              [c + 0.12, my + 0.23, 0.60], [c - 0.12, my + 0.23, 0.60]);
          }
        }
        if (s < 0) {
          b.quad('#3a2328', [x - 0.22, my - 0.18, 0.60], [x - 0.02, my - 0.06, 0.60],
            [x - 0.02, my + 0.04, 0.60], [x - 0.22, my - 0.08, 0.60]);
          b.quad('#3a2328', [x + 0.02, my - 0.06, 0.60], [x + 0.22, my - 0.18, 0.60],
            [x + 0.22, my - 0.08, 0.60], [x + 0.02, my + 0.04, 0.60]);
        } else {
          b.quad('#3a2328', [x - 0.22, my - 0.07, 0.60], [x - 0.02, my - 0.19, 0.60],
            [x - 0.02, my - 0.09, 0.60], [x - 0.22, my + 0.03, 0.60]);
          b.quad('#3a2328', [x + 0.02, my - 0.19, 0.60], [x + 0.22, my - 0.07, 0.60],
            [x + 0.22, my + 0.03, 0.60], [x + 0.02, my - 0.09, 0.60]);
        }
      }

      // Gilded sunburst crest above the marquee.
      for (let i = 0; i < 18; i++) {
        const a = i * Math.PI / 9, t = a + Math.PI / 18;
        b.quad(i % 2 ? gold : wine, [0, 5.68, 0.55],
          [0.86 * Math.cos(a), 5.68 + 0.72 * Math.sin(a), 0.55],
          [0.86 * Math.cos(t), 5.68 + 0.72 * Math.sin(t), 0.55],
          [0, 5.68, 0.55]);
        b.quad(i % 2 ? cream : gold, [0, 5.68, 0.56],
          [0.44 * Math.cos(a), 5.68 + 0.37 * Math.sin(a), 0.56],
          [0.44 * Math.cos(t), 5.68 + 0.37 * Math.sin(t), 0.56],
          [0, 5.68, 0.56]);
      }
      b.quad(cream, [-0.20, 5.68, 0.57], [0, 5.52, 0.57], [0.20, 5.68, 0.57], [0, 5.84, 0.57]);
    },
  },
  {
    // Hodhod Hotel (POI 712 m E): a tiled hoopoe panel over a pointed
    // entrance portal and louvred room windows. Symbolic frontage, not measured.
    frame: '02J',
    pin: ['Valiasr · Hodhod Hotel', 'ولیعصر · هتل هدهد', 'hotel',
      'A hoopoe crest in blue tile above the pointed portal on the east side.',
      'Hodhod Hotel هدهد هتل پرنده شانه‌به‌سر ولیعصر'],
    pitch: 0.26,
    solids: [[0, 0.31, 16.6, 0.62], [0, 1.0, 4.9, 0.84],
      [-2.92, 0.90, 0.68, 0.80], [2.92, 0.90, 0.68, 0.80]],
    draw(b) {
      const sand = '#d9bc98', terra = '#a65d42', cream = '#f4e6cb', teal = '#195c68';
      const deep = '#123f4b', gold = '#d6a34c', wood = '#6f3f2a', dark = '#1b2a2e';
      const glass = '#19323a', line = '#8f6c50';
      b.box(sand, 0, -0.06, 0.30, 16.6, 17.22, 0.46);
      b.box(line, 0, -0.05, 0.34, 16.7, 0.62, 0.55);
      b.box(cream, 0, 15.20, 0.42, 16.8, 0.34, 0.66);
      b.box(gold, 0, 16.44, 0.42, 16.8, 0.18, 0.64);
      b.box(cream, 0, 16.72, 0.40, 16.74, 0.08, 0.58);
      // Low parapet merlons.
      for (let i = -4; i <= 4; i++) {
        b.box(i % 2 ? cream : sand, i * 1.75, 16.80, 0.36, 0.62, 0.44, 0.44);
        b.box(gold, i * 1.75, 17.22, 0.36, 0.66, 0.055, 0.48);
      }

      // Three shallow entrance steps between the two portal piers.
      b.box('#b39474', 0, -0.02, 1.00, 4.9, 0.15, 0.84);
      b.box('#c5a685', 0, -0.02, 0.87, 4.9, 0.27, 0.58);
      b.box('#d6b996', 0, -0.02, 0.75, 4.9, 0.39, 0.35);
      // Piers and lintel beam framing the portal.
      for (const s of [-1, 1]) {
        b.box(cream, s * 2.92, -0.02, 0.90, 0.68, 5.34, 0.80);
        b.box(gold, s * 2.92, 0.30, 0.90, 0.72, 0.10, 0.83);
        b.box(terra, s * 2.92, 3.92, 0.905, 0.50, 0.38, 0.82);
        b.box('faience', s * 2.92, 1.42, 0.905, 0.50, 2.30, 0.815);
        b.box(gold, s * 2.92, 1.34, 0.905, 0.56, 0.09, 0.84);
        b.box(gold, s * 2.92, 3.80, 0.905, 0.56, 0.09, 0.84);
        // Pier lanterns.
        b.rod('bronze', [s * 2.92, 3.98, 1.30], [s * 2.92, 3.98, 1.43], 0.045, 0.045, 6);
        b.box('goldLight', s * 2.92, 3.62, 1.42, 0.24, 0.36, 0.12);
        b.box('bronze', s * 2.92, 3.98, 1.42, 0.30, 0.06, 0.16);
        b.box('bronze', s * 2.92, 3.56, 1.42, 0.28, 0.06, 0.16);
      }
      b.box(cream, 0, 5.32, 0.90, 6.9, 0.72, 0.80);
      b.box(gold, 0, 5.24, 0.90, 6.96, 0.10, 0.84);
      b.box(gold, 0, 6.02, 0.90, 6.96, 0.10, 0.84);
      b.box('faience', 0, 5.42, 0.905, 3.30, 0.52, 0.815);
      b.box(deep, 0, 5.42, 1.28, 4.10, 0.70, 0.08);
      b.sign(0, 5.77, 1.335, 3.55, 0.52, 'هتل هدهد', 'HODHOD HOTEL', deep, cream);

      // Pointed portal opening: teal field, spandrels, arch mouldings.
      b.box(deep, 0, 0.34, 0.59, 5.12, 4.98, 0.08);
      b.box('faience', 0, 0.34, 0.60, 2.0, 0.08, 0.08);
      for (const s of [-1, 1]) {
        const A = [s * 2.56, 5.32, 0.635], B = [s * 2.56, 3.60, 0.635], C = [0, 5.32, 0.635];
        if (s < 0) {
          b.quad(sand, [0, 5.32, 0.635], [s * 2.56, 5.32, 0.635], [s * 2.56, 3.60, 0.635], [s * 2.56, 5.32, 0.635]);
        } else {
          b.quad(sand, [s * 2.56, 5.32, 0.635], [0, 5.32, 0.635], [0, 5.32, 0.635], [s * 2.56, 3.60, 0.635]);
        }
        b.rod(gold, [s * 2.56, 3.60, 0.665], [0, 5.32, 0.665], 0.065, 0.065, 6);
        b.rod(cream, [s * 2.30, 3.60, 0.67], [0, 5.03, 0.67], 0.032, 0.032, 5);
      }
      // Tile field geometric diamonds and the inner arch over the doors.
      for (const [u, y, r] of [[0, 4.88, 0.22], [-0.62, 4.60, 0.14], [0.62, 4.60, 0.14],
        [-2.08, 4.90, 0.13], [2.08, 4.90, 0.13]]) {
        b.quad(gold, [u - r, y, 0.645], [u, y - r, 0.645], [u + r, y, 0.645], [u, y + r, 0.645]);
        b.quad(teal, [u - r * 0.52, y, 0.65], [u, y - r * 0.52, 0.65],
          [u + r * 0.52, y, 0.65], [u, y + r * 0.52, 0.65]);
      }
      // Wooden double doors and brass fittings.
      b.box(gold, 0, 0.36, 0.675, 3.22, 2.46, 0.09);
      for (const s of [-1, 1]) {
        b.box(wood, s * 0.79, 0.37, 0.69, 1.46, 2.38, 0.10);
        for (let i = 0; i < 4; i++) {
          b.box(i % 2 ? '#8a5637' : '#59301f', s * 0.79 - 0.48 + i * 0.32, 0.57, 0.75, 0.16, 1.98, 0.035);
        }
        b.box(gold, s * 0.79, 1.40, 0.76, 1.36, 0.10, 0.035);
        b.box(gold, s * 0.14, 1.22, 0.775, 0.055, 0.42, 0.05);
      }
      for (const [u, y] of [[0, 2.80], [-1.15, 2.72], [1.15, 2.72]]) {
        b.quad(gold, [u - 0.18, y, 0.70], [u, y - 0.18, 0.70], [u + 0.18, y, 0.70], [u, y + 0.18, 0.70]);
        b.box('#8a5637', u, y - 0.05, 0.72, 0.07, 0.10, 0.04);
      }
      b.box(gold, 0, 0.30, 0.76, 3.28, 0.12, 0.22);
      // Inner pointed arch trim rising to the medallion.
      for (const s of [-1, 1]) {
        b.rod(gold, [s * 1.62, 2.80, 0.69], [0, 4.16, 0.69], 0.045, 0.045, 5);
        b.rod(terra, [s * 1.86, 2.82, 0.64], [0, 4.44, 0.64], 0.035, 0.035, 5);
      }

      // Main tiled hoopoe panel above the portal.
      b.box(deep, 0, 6.54, 0.585, 9.40, 4.64, 0.11);
      b.box(gold, 0, 6.48, 0.60, 9.82, 0.17, 0.22);
      b.box(gold, 0, 11.34, 0.60, 9.82, 0.17, 0.22);
      for (const s of [-1, 1]) {
        b.box(gold, s * 4.72, 6.44, 0.60, 0.17, 4.82, 0.22);
        b.box(cream, s * 4.47, 6.60, 0.655, 0.08, 4.44, 0.08);
        b.box(cream, 0, 6.66, 0.655, 8.84, 0.08, 0.08);
        b.box(cream, 0, 11.16, 0.655, 8.84, 0.08, 0.08);
      }
      // Corner 8-point stars on the tiled panel.
      for (const su of [-1, 1]) for (const sy of [-1, 1]) {
        const u = su * 3.94, y = 8.92 + sy * 1.86, v = 0.655;
        b.quad(gold, [u, y - 0.28, v], [u + 0.28, y, v], [u, y + 0.28, v], [u - 0.28, y, v]);
        b.box(gold, u, y - 0.145, v - 0.012, 0.29, 0.29, 0.02);
        b.quad(deep, [u, y - 0.12, v + 0.012], [u + 0.12, y, v + 0.012],
          [u, y + 0.12, v + 0.012], [u - 0.12, y, v + 0.012]);
      }
      // Branch beneath the bird.
      b.rod('#6b4a32', [-3.95, 7.40, 0.66], [3.85, 7.56, 0.66], 0.095, 0.065, 6);
      b.rod('#6b4a32', [-2.95, 7.44, 0.66], [-3.65, 7.86, 0.66], 0.055, 0.028, 5);
      b.rod('#6b4a32', [2.62, 7.51, 0.66], [3.22, 7.98, 0.66], 0.05, 0.025, 5);
      // Bird body: tilted ellipse, head, throat, eye, beak, crest, wing, tail.
      const cx = 0.32, cy = 8.34, ca = Math.cos(-0.48), sa = Math.sin(-0.48);
      for (let i = 0; i < 18; i++) {
        const a = i * Math.PI / 9, t = a + Math.PI / 9;
        const P = ang => [cx + 2.24 * Math.cos(ang) * ca - 1.04 * Math.sin(ang) * sa,
          cy + 2.24 * Math.cos(ang) * sa + 1.04 * Math.sin(ang) * ca, 0.675];
        b.quad(cream, [cx, cy, 0.675], P(a), P(t), [cx, cy, 0.675]);
      }
      for (let i = 0; i < 14; i++) {
        const a = i * Math.PI / 7, t = a + Math.PI / 7;
        b.quad('#c98545', [-1.48, 9.14, 0.69], [-1.48 + 0.74 * Math.cos(a), 9.14 + 0.74 * Math.sin(a), 0.69],
          [-1.48 + 0.74 * Math.cos(t), 9.14 + 0.74 * Math.sin(t), 0.69], [-1.48, 9.14, 0.69]);
        b.quad(cream, [-1.67, 8.92, 0.70], [-1.67 + 0.42 * Math.cos(a), 8.92 + 0.42 * Math.sin(a), 0.70],
          [-1.67 + 0.42 * Math.cos(t), 8.92 + 0.42 * Math.sin(t), 0.70], [-1.67, 8.92, 0.70]);
      }
      // Long tapered beak in two gentle curves.
      b.rod('#2f2424', [-2.12, 9.08, 0.705], [-2.95, 8.92, 0.705], 0.125, 0.075, 6);
      b.rod('#2f2424', [-2.95, 8.92, 0.705], [-3.62, 8.50, 0.705], 0.075, 0.018, 6);
      // Eye and highlight.
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4, t = a + Math.PI / 4;
        b.quad(dark, [-1.72, 9.34, 0.725], [-1.72 + 0.135 * Math.cos(a), 9.34 + 0.135 * Math.sin(a), 0.725],
          [-1.72 + 0.135 * Math.cos(t), 9.34 + 0.135 * Math.sin(t), 0.725], [-1.72, 9.34, 0.725]);
        b.quad(cream, [-1.75, 9.38, 0.73], [-1.75 + 0.05 * Math.cos(a), 9.38 + 0.05 * Math.sin(a), 0.73],
          [-1.75 + 0.05 * Math.cos(t), 9.38 + 0.05 * Math.sin(t), 0.73], [-1.75, 9.38, 0.73]);
      }
      // Crest: seven fan feathers with golden diamonds at the tips.
      for (let i = 0; i < 7; i++) {
        const a = 0.22 + i * 0.205, len = 1.28 + (i % 3) * 0.09;
        const bu = -1.28, by = 9.58, tu = bu + len * Math.cos(a), ty = by + len * Math.sin(a);
        b.rod(i % 2 ? '#3b2d2b' : '#5a3d32', [bu, by, 0.72], [tu, ty, 0.72], 0.082, 0.028, 5);
        b.quad(gold, [tu - 0.125, ty, 0.735], [tu, ty - 0.17, 0.735], [tu + 0.125, ty, 0.735], [tu, ty + 0.17, 0.735]);
        b.quad('#e2872e', [tu - 0.065, ty, 0.742], [tu, ty - 0.09, 0.742], [tu + 0.065, ty, 0.742], [tu, ty + 0.09, 0.742]);
      }
      // Folded wing with alternating dark and ivory bars.
      const we = [ca, sa], wn = [-sa, ca], wcx = 0.62, wcy = 8.18;
      for (let i = 0; i < 9; i++) {
        const s0 = -1.38 + i * 0.31, s1 = s0 + 0.31;
        const t0 = 0.64 * Math.sqrt(Math.max(0.08, 1 - (s0 / 1.55) * (s0 / 1.55)));
        const t1 = 0.64 * Math.sqrt(Math.max(0.08, 1 - (s1 / 1.55) * (s1 / 1.55)));
        const P = (s, t) => [wcx + we[0] * s + wn[0] * t, wcy + we[1] * s + wn[1] * t, 0.72];
        b.quad(i % 2 ? '#2e2928' : cream, P(s0, -t0), P(s1, -t1), P(s1, t1), P(s0, t0));
      }
      // Tail feathers extending to the right, dark with cream edges.
      for (let i = 0; i < 4; i++) {
        const y = 7.76 + i * 0.15, u0 = 2.05, u1 = 3.78 - i * 0.24;
        b.quad(i % 2 ? '#2e2928' : '#4a3931', [u0, y, 0.70], [u1, y - 0.12 + i * 0.05, 0.70],
          [u1 - 0.05, y + 0.08 + i * 0.05, 0.70], [u0, y + 0.16, 0.70]);
        b.quad(cream, [u1 - 0.38, y - 0.085 + i * 0.05, 0.705], [u1, y - 0.12 + i * 0.05, 0.705],
          [u1 - 0.05, y + 0.08 + i * 0.05, 0.705], [u1 - 0.40, y + 0.063 + i * 0.05, 0.705]);
      }
      // Legs gripping the branch.
      for (const u of [0.42, 0.94]) {
        b.rod('#4a3930', [u, 7.72, 0.695], [u + 0.02, 7.48, 0.695], 0.045, 0.035, 5);
        b.rod('#4a3930', [u + 0.02, 7.48, 0.695], [u - 0.12, 7.42, 0.695], 0.03, 0.022, 4);
        b.rod('#4a3930', [u + 0.02, 7.48, 0.695], [u + 0.15, 7.43, 0.695], 0.03, 0.022, 4);
      }

      // Ground-floor wings: restaurant left, reception right.
      for (const s of [-1, 1]) {
        const x = s * 5.78;
        b.box(cream, x, 0.56, 0.58, 3.95, 2.10, 0.20);
        b.box(glass, x, 0.72, 0.695, 3.45, 1.70, 0.06);
        b.box(wood, x, 2.46, 0.71, 3.62, 0.16, 0.22);
        for (let i = 0; i < 4; i++) {
          b.box(wood, x - 1.70 + i * 1.13, 0.70, 0.745, 0.11, 1.80, 0.05);
        }
        b.box(gold, x, 0.68, 0.75, 3.62, 0.07, 0.14);
        b.box(cream, x, 2.72, 0.58, 4.15, 0.68, 0.26);
        b.sign(x, 3.04, 0.725, 2.85, 0.50, s < 0 ? 'رستوران' : 'پذیرش',
          s < 0 ? 'RESTAURANT' : 'RECEPTION', teal, cream);
      }
      b.box(cream, 0, 3.43, 0.42, 16.7, 0.22, 0.72);
      b.box(gold, 0, 3.64, 0.44, 16.7, 0.07, 0.76);

      // Upper room windows: two columns on each wing, four floors.
      for (const s of [-1, 1]) {
        for (const u of [s * 5.64, s * 7.35]) {
          for (let r = 0; r < 4; r++) {
            const y = 4.12 + r * 2.84;
            b.box(cream, u, y - 0.10, 0.55, 1.40, 2.22, 0.16);
            b.box(glass, u, y + 0.04, 0.65, 1.12, 1.94, 0.05);
            b.box(wood, u, y + 0.02, 0.69, 1.25, 0.07, 0.10);
            b.box(wood, u - 0.34, y + 0.06, 0.70, 0.08, 1.88, 0.08);
            b.box(wood, u + 0.34, y + 0.06, 0.70, 0.08, 1.88, 0.08);
            for (let k = 0; k < 5; k++) {
              b.box(wood, u - 0.44 + k * 0.22, y + 0.10, 0.72, 0.035, 1.80, 0.035);
            }
            b.box(terra, u, y - 0.18, 0.72, 1.58, 0.12, 0.34);
            b.box(gold, u, y + 2.16, 0.64, 1.46, 0.08, 0.20);
            b.quad(gold, [u - 0.17, y + 2.20, 0.68], [u, y + 1.98, 0.68],
              [u + 0.17, y + 2.20, 0.68], [u, y + 2.42, 0.68]);
          }
        }
      }
      // Tile band under the upper cornice with repeating diamonds.
      b.box(terra, 0, 14.78, 0.535, 16.55, 0.34, 0.09);
      for (let i = 0; i < 15; i++) {
        const u = -7.14 + i * 1.02;
        b.quad(i % 2 ? gold : cream, [u - 0.22, 14.95, 0.59], [u, 14.76, 0.59],
          [u + 0.22, 14.95, 0.59], [u, 15.14, 0.59]);
      }
    },
  },
  {
    // Bank Maskan (POI 796 m W): a civic bank frontage with bronze canopy,
    // steps, a housing/savings coin medallion and an ATM recess. Interpretive.
    frame: '02O',
    pin: ['Valiasr · Bank Maskan', 'ولیعصر · بانک مسکن', 'place',
      'A bronze-canopied bank frontage with a large coin medallion above the steps.',
      'Bank Maskan Bank-e Maskan بانک مسکن وام مسکن عابربانک'],
    pitch: 0.24,
    solids: [[0, 0.31, 14.6, 0.62], [0, 1.5, 9.5, 2.05], [6.02, 0.86, 1.3, 0.68]],
    draw(b) {
      const lime = '#d3c7b4', pale = '#e6dcc9', granite = '#3d484d', bronze = '#8c6a44';
      const gold = '#d4a653', deep = '#123b48', teal = '#1b6370', glass = '#152d36';
      const cream = '#f6ecd6', dark = '#21343b';
      b.box(lime, 0, -0.06, 0.30, 14.6, 14.32, 0.46);
      b.box(granite, 0, -0.05, 0.36, 14.72, 0.58, 0.64);
      b.box(pale, 0, 13.62, 0.42, 14.76, 0.24, 0.72);
      b.box(gold, 0, 13.86, 0.42, 14.76, 0.07, 0.74);

      // Entrance steps and landing under the porch.
      b.box(granite, 0, -0.04, 1.98, 9.4, 0.18, 1.02);
      b.box('#b7ab97', 0, -0.04, 1.47, 9.4, 0.32, 0.58);
      b.box(pale, 0, -0.04, 0.84, 9.4, 0.46, 0.68);
      b.box(gold, 0, 0.127, 2.49, 9.42, 0.035, 0.045);
      b.box(gold, 0, 0.267, 1.76, 9.42, 0.035, 0.045);
      b.box(gold, 0, 0.407, 1.18, 9.42, 0.035, 0.045);
      // Two stone piers carrying the canopy.
      for (const s of [-1, 1]) {
        b.box(pale, s * 4.15, 0.42, 0.90, 0.94, 5.04, 0.80);
        b.box(bronze, s * 4.15, 0.42, 0.90, 1.02, 0.34, 0.86);
        b.box(bronze, s * 4.15, 4.88, 0.90, 1.02, 0.20, 0.86);
        b.box(deep, s * 4.15, 1.62, 1.31, 0.34, 2.62, 0.05);
        b.box('goldLight', s * 4.15, 1.72, 1.34, 0.07, 2.42, 0.025);
        b.box(teal, s * 4.15, 0.82, 1.315, 0.50, 0.10, 0.04);
      }
      // Bronze canopy with fascia, sign and soffit lights.
      b.box(bronze, 0, 5.46, 1.75, 9.72, 0.60, 2.50);
      b.floor('#6e5537', 0, 1.75, 9.5, 2.3, 5.46);
      b.box(gold, 0, 5.40, 1.75, 9.78, 0.09, 2.56);
      b.box(dark, 0, 5.43, 3.02, 5.30, 0.90, 0.08);
      b.sign(0, 5.74, 3.075, 4.82, 0.80, 'بانک مسکن', 'BANK MASKAN', '#1a3641', cream);
      for (let i = 0; i < 6; i++) b.box('goldLight', -3.2 + i * 1.28, 5.405, 2.55, 0.52, 0.035, 0.16);

      // Recessed glazed entrance, bronze mullions and door pulls.
      b.box(deep, 0, 0.42, 0.57, 7.36, 4.44, 0.10);
      b.box(glass, 0, 0.54, 0.635, 3.62, 2.76, 0.06);
      for (const u of [-1.92, 0, 1.92]) b.box(bronze, u, 0.42, 0.66, 0.11, 4.20, 0.10);
      b.box(bronze, 0, 3.28, 0.66, 3.90, 0.10, 0.10);
      b.box(bronze, 0, 3.38, 0.64, 7.46, 0.10, 0.12);
      for (const u of [-3.72, 3.72]) b.box(bronze, u, 0.42, 0.65, 0.18, 4.42, 0.12);
      for (const s of [-1, 1]) {
        b.box(glass, s * 2.82, 0.54, 0.635, 1.55, 2.68, 0.06);
        b.box(bronze, s * 0.28, 1.10, 0.70, 0.055, 0.72, 0.07);
        b.rod(bronze, [s * 0.28, 1.12, 0.70], [s * 0.28, 1.12, 0.78], 0.035, 0.035, 4);
        b.rod(bronze, [s * 0.28, 1.80, 0.70], [s * 0.28, 1.80, 0.78], 0.035, 0.035, 4);
      }
      // Transom tile frieze with gold diamonds and a sun disc.
      b.box('faience', 0, 3.82, 0.64, 3.66, 0.78, 0.07);
      b.box(cream, 0, 3.42, 0.64, 3.82, 0.09, 0.12);
      b.box(cream, 0, 4.60, 0.64, 3.82, 0.09, 0.12);
      for (let i = 0; i < 5; i++) {
        const u = -1.42 + i * 0.71;
        b.quad(gold, [u, 3.93, 0.685], [u + 0.21, 4.21, 0.685], [u, 4.49, 0.685], [u - 0.21, 4.21, 0.685]);
        b.quad(teal, [u, 4.03, 0.69], [u + 0.11, 4.21, 0.69], [u, 4.39, 0.69], [u - 0.11, 4.21, 0.69]);
      }

      // Central upper panel: deep tile field and giant savings/house coin.
      b.box(deep, 0, 6.56, 0.57, 7.36, 6.20, 0.10);
      for (const s of [-1, 1]) {
        b.box(bronze, s * 3.80, 6.46, 0.62, 0.22, 6.44, 0.26);
        b.box(gold, s * 3.58, 6.58, 0.625, 0.07, 6.16, 0.08);
      }
      b.box(bronze, 0, 6.44, 0.62, 7.82, 0.20, 0.26);
      b.box(bronze, 0, 12.90, 0.62, 7.82, 0.20, 0.26);
      b.box(gold, 0, 6.58, 0.61, 7.40, 0.07, 0.14);
      b.box(gold, 0, 12.74, 0.61, 7.40, 0.07, 0.14);
      // Coin medallion: concentric rings with reeded edge marks.
      const cx = 0, cy = 9.68;
      for (let i = 0; i < 26; i++) {
        const a = i * Math.PI / 13, t = a + Math.PI / 13;
        b.quad(gold, [cx, cy, 0.635], [cx + 2.38 * Math.cos(a), cy + 2.38 * Math.sin(a), 0.635],
          [cx + 2.38 * Math.cos(t), cy + 2.38 * Math.sin(t), 0.635], [cx, cy, 0.635]);
        b.quad('#0f303c', [cx, cy, 0.655], [cx + 2.08 * Math.cos(a), cy + 2.08 * Math.sin(a), 0.655],
          [cx + 2.08 * Math.cos(t), cy + 2.08 * Math.sin(t), 0.655], [cx, cy, 0.655]);
        b.quad(gold, [cx, cy, 0.675], [cx + 1.62 * Math.cos(a), cy + 1.62 * Math.sin(a), 0.675],
          [cx + 1.62 * Math.cos(t), cy + 1.62 * Math.sin(t), 0.675], [cx, cy, 0.675]);
        b.quad('#15505c', [cx, cy, 0.695], [cx + 1.46 * Math.cos(a), cy + 1.46 * Math.sin(a), 0.695],
          [cx + 1.46 * Math.cos(t), cy + 1.46 * Math.sin(t), 0.695], [cx, cy, 0.695]);
      }
      for (let i = 0; i < 24; i++) {
        const a = i * Math.PI / 12;
        const u0 = cx + 2.34 * Math.cos(a), y0 = cy + 2.34 * Math.sin(a);
        b.rod(gold, [u0, y0, 0.675], [cx + 2.13 * Math.cos(a), cy + 2.13 * Math.sin(a), 0.675], 0.035, 0.035, 4);
      }
      // Stylised roof-and-house emblem inside the coin.
      b.quad(cream, [-1.12, 9.66, 0.715], [0, 10.48, 0.715], [0, 10.74, 0.715], [-1.12, 9.82, 0.715]);
      b.quad(cream, [0, 10.74, 0.715], [0, 10.48, 0.715], [1.12, 9.66, 0.715], [1.12, 9.82, 0.715]);
      b.box(cream, 0, 8.82, 0.715, 1.72, 0.95, 0.045);
      b.box(deep, 0, 8.82, 0.745, 0.62, 0.70, 0.04);
      b.box(gold, 0, 9.70, 0.75, 1.94, 0.08, 0.045);
      for (const s of [-1, 1]) {
        for (let i = 0; i < 3; i++) {
          b.box(gold, s * (1.78 + i * 0.0), 7.82 + i * 0.24, 0.66, 2.52 - i * 0.78, 0.16, 0.06);
        }
        const u = s * 2.74;
        for (let i = 0; i < 4; i++) {
          b.quad(i % 2 ? gold : teal, [u, 7.62 + i * 0.42, 0.635],
            [u + 0.19, 7.83 + i * 0.42, 0.635], [u, 8.04 + i * 0.42, 0.635], [u - 0.19, 7.83 + i * 0.42, 0.635]);
        }
      }
      // Four upright decorative coins flanking the medallion.
      for (const [u, y, r] of [[-3.02, 11.24, 0.42], [3.02, 11.24, 0.42], [-3.02, 8.12, 0.42], [3.02, 8.12, 0.42]]) {
        for (let i = 0; i < 12; i++) {
          const a = i * Math.PI / 6, t = a + Math.PI / 6;
          b.quad(gold, [u, y, 0.635], [u + r * Math.cos(a), y + r * Math.sin(a), 0.635],
            [u + r * Math.cos(t), y + r * Math.sin(t), 0.635], [u, y, 0.635]);
          b.quad(teal, [u, y, 0.655], [u + r * 0.7 * Math.cos(a), y + r * 0.7 * Math.sin(a), 0.655],
            [u + r * 0.7 * Math.cos(t), y + r * 0.7 * Math.sin(t), 0.655], [u, y, 0.655]);
        }
        b.quad(cream, [u, y - 0.13, 0.67], [u + 0.13, y, 0.67], [u, y + 0.13, 0.67], [u - 0.13, y, 0.67]);
      }

      // Side wings: tall glazed slots, stone piers and bronze frames.
      for (const s of [-1, 1]) {
        const x = s * 6.02;
        b.box(pale, s * 4.84, 0.55, 0.48, 0.44, 12.95, 0.20);
        b.box(pale, s * 7.12, 0.55, 0.48, 0.56, 12.95, 0.24);
        for (const y of [4.0, 6.0, 9.2, 12.4]) {
          b.box('#b4a792', s * 4.84, y, 0.55, 0.58, 0.16, 0.32);
          b.box('#b4a792', s * 7.12, y, 0.55, 0.66, 0.16, 0.34);
        }
        // Upper window slot.
        b.box(bronze, x, 6.62, 0.54, 1.66, 5.94, 0.16);
        b.box(glass, x, 6.78, 0.635, 1.34, 5.60, 0.05);
        for (const u of [x - 0.45, x, x + 0.45]) b.box(bronze, u, 6.78, 0.665, 0.06, 5.58, 0.05);
        for (const y of [8.54, 10.38, 11.94]) b.box(bronze, x, y, 0.665, 1.45, 0.07, 0.05);
        b.box(pale, x, 6.52, 0.62, 1.90, 0.15, 0.34);
        b.box(gold, x, 12.56, 0.62, 1.86, 0.08, 0.30);
        b.quad(gold, [x - 0.24, 12.56, 0.67], [x, 12.24, 0.67], [x + 0.24, 12.56, 0.67], [x, 12.88, 0.67]);
        // Ground-floor bay.
        if (s < 0) {
          b.box(bronze, x, 0.58, 0.54, 1.74, 2.72, 0.16);
          b.box(glass, x, 1.02, 0.63, 1.46, 2.02, 0.05);
          b.box(bronze, x, 1.92, 0.665, 1.50, 0.075, 0.05);
          b.box(pale, x, 1.18, 0.74, 1.90, 0.12, 0.38);
          b.box(gold, x, 1.29, 0.89, 1.92, 0.045, 0.10);
          b.box(dark, x, 3.42, 0.57, 2.18, 0.54, 0.10);
          b.sign(x, 3.69, 0.635, 1.92, 0.44, 'خدمات بانکی', 'BANKING SERVICES', deep, cream);
        } else {
          b.box(bronze, x, 0.58, 0.54, 1.74, 2.72, 0.16);
          b.box(deep, x, 0.70, 0.635, 1.42, 2.34, 0.06);
          b.box(dark, x, 0.76, 0.86, 1.12, 1.54, 0.52);
          b.box(granite, x, 0.76, 0.86, 1.20, 0.20, 0.58);
          b.box(glass, x, 1.56, 1.135, 0.68, 0.48, 0.035);
          b.box('#7fd7d9', x, 1.62, 1.155, 0.56, 0.34, 0.015);
          b.box('steel', x, 1.20, 1.14, 0.50, 0.20, 0.035);
          for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++)
            b.box(gold, x - 0.14 + i * 0.14, 1.25 + j * 0.085, 1.155, 0.075, 0.05, 0.02);
          b.box('goldLight', x, 1.48, 1.15, 0.34, 0.04, 0.02);
          b.box('iron', x, 0.86, 1.145, 0.46, 0.12, 0.03);
          b.box(dark, x, 3.42, 0.57, 2.18, 0.54, 0.10);
          b.sign(x, 3.69, 0.635, 1.90, 0.44, 'عابربانک', 'ATM', deep, cream);
        }
      }
    },
  },
  {
    // Ministry of Justice (POI 966 m W): a low stone portico with steps,
    // four fluted columns, a gabled pediment carrying a scales relief, and
    // wing windows. Interpretive civic frontage, not a survey of the ministry.
    frame: '02S',
    pin: ['Valiasr · Ministry of Justice', 'ولیعصر · وزارت دادگستری', 'landmark',
      'A columned justice portico and gilded scales in the pediment near Damascus Street.',
      'Ministry of Justice Vezarat Dadgostari وزارت دادگستری دادگستری ترازوی عدالت'],
    pitch: 0.16,
    solids: [[0, 0.31, 13.6, 0.62], [0, 2.70, 10.6, 4.76],
      [-3.3, 2.95, 0.84, 0.84], [-1.1, 2.95, 0.84, 0.84],
      [1.1, 2.95, 0.84, 0.84], [3.3, 2.95, 0.84, 0.84]],
    draw(b) {
      const stone = '#d8cab2', pale = '#e9dfcc', shade = '#b7a68e', bronze = '#7d603e';
      const granite = '#3d484d';
      const gold = '#cb9d4c', teal = '#214a53', dark = '#1c3038', glass = '#19303a';
      const cream = '#f6edda';
      b.box(stone, 0, -0.05, 0.30, 13.6, 6.46, 0.46);
      // Eastern and western wings: bands, corner pilasters and windows.
      for (const s of [-1, 1]) {
        const x = s * 5.56;
        b.box(pale, s * 6.48, 0.30, 0.53, 0.52, 5.66, 0.32);
        b.box(cream, s * 6.48, 5.78, 0.54, 0.68, 0.22, 0.48);
        b.box(cream, s * 6.48, 0.12, 0.54, 0.70, 0.34, 0.48);
        for (const y of [1.05, 2.28, 3.51, 4.74]) {
          b.box(shade, s * 5.45, y, 0.535, 2.26, 0.035, 0.025);
        }
        b.box(shade, x, 1.54, 0.56, 2.06, 0.18, 0.20);
        b.box(shade, x, 4.30, 0.56, 2.10, 0.22, 0.26);
        b.box(glass, x, 1.72, 0.59, 1.44, 2.52, 0.07);
        b.box(bronze, x, 1.72, 0.64, 0.07, 2.52, 0.07);
        b.box(bronze, x, 2.95, 0.64, 1.44, 0.065, 0.07);
        b.box(bronze, x, 3.78, 0.64, 1.44, 0.065, 0.07);
        b.box(bronze, x - 0.72, 1.66, 0.64, 0.08, 2.64, 0.08);
        b.box(bronze, x + 0.72, 1.66, 0.64, 0.08, 2.64, 0.08);
        b.quad(gold, [x - 0.22, 4.68, 0.70], [x, 4.38, 0.70], [x + 0.22, 4.68, 0.70], [x, 4.98, 0.70]);
        // Wing plaque below the window.
        if (s < 0) {
          b.box(dark, x, 0.82, 0.56, 1.92, 0.46, 0.10);
          b.sign(x, 1.05, 0.625, 1.68, 0.37, 'اطلاعات', 'INFORMATION', dark, cream);
        } else {
          b.box(bronze, x, 0.70, 0.56, 1.92, 0.08, 0.16);
          for (let i = 0; i < 5; i++) {
            const u = x - 0.72 + i * 0.36;
            b.quad(i % 2 ? gold : teal, [u, 0.71, 0.65], [u + 0.17, 0.91, 0.65],
              [u, 1.11, 0.65], [u - 0.17, 0.91, 0.65]);
          }
        }
      }
      b.box(cream, 0, 5.96, 0.42, 13.78, 0.19, 0.84);
      b.box(gold, 0, 6.14, 0.42, 13.78, 0.055, 0.86);

      // Stylobate, three steps and the four-column porch.
      b.box(shade, 0, -0.05, 1.94, 9.62, 0.53, 3.26);
      b.box(pale, 0, 0.47, 1.94, 9.64, 0.055, 3.28);
      b.box('#b8a991', 0, -0.04, 3.80, 9.86, 0.40, 0.50);
      b.box('#c8b9a2', 0, -0.04, 4.05, 10.22, 0.28, 1.00);
      b.box('#d4c6af', 0, -0.04, 4.30, 10.56, 0.16, 1.50);
      b.box(gold, 0, 0.345, 4.055, 9.88, 0.032, 0.06);
      b.box(gold, 0, 0.225, 4.305, 10.24, 0.032, 0.06);
      b.box(gold, 0, 0.105, 4.555, 10.58, 0.032, 0.06);
      for (const u of [-3.3, -1.1, 1.1, 3.3]) {
        b.box(shade, u, 0.48, 2.95, 0.84, 0.13, 0.84);
        b.box(pale, u, 0.61, 2.95, 0.74, 0.09, 0.74);
        b.lathe(pale, u, 2.95, 0.66, [[0.34, 0], [0.37, 0.11], [0.30, 0.32],
          [0.26, 2.98], [0.27, 3.26], [0.38, 3.54], [0.43, 3.94]], 10, 1, 0.075);
        b.box(cream, u, 4.60, 2.95, 0.86, 0.12, 0.86);
        b.box(pale, u, 4.72, 2.95, 0.98, 0.18, 0.98);
      }
      // Porch floor paving medallion.
      for (let i = 0; i < 12; i++) {
        const a = i * Math.PI / 6, t = a + Math.PI / 6;
        b.quad(i % 2 ? gold : teal, [0, 0.53, 2.15], [0.72 * Math.cos(a), 0.53, 2.15 + 0.72 * Math.sin(a)],
          [0.72 * Math.cos(t), 0.53, 2.15 + 0.72 * Math.sin(t)], [0, 0.53, 2.15]);
      }

      // Entablature, frieze plaque and cornice.
      b.box('#dfd3be', 0, 4.90, 2.05, 10.10, 0.26, 3.52);
      b.box('#cbbda5', 0, 5.16, 2.00, 9.96, 0.80, 3.36);
      b.box('#e1d5c0', 0, 5.96, 2.05, 10.34, 0.18, 3.74);
      for (let i = -5; i <= 5; i++) {
        if (i === 0) continue;
        b.box(stone, i * 0.86, 5.30, 3.69, 0.16, 0.50, 0.08);
      }
      b.box('#243d47', 0, 5.20, 3.69, 4.78, 0.68, 0.10);
      b.box(gold, 0, 5.50, 3.715, 4.86, 0.055, 0.035);
      b.box(gold, 0, 5.24, 3.715, 4.86, 0.055, 0.035);
      b.sign(0, 5.56, 3.76, 4.42, 0.55, 'وزارت دادگستری', 'MINISTRY OF JUSTICE', '#243d47', cream);
      for (const s of [-1, 1]) {
        b.quad(gold, [s * 2.55 - 0.16, 5.62, 3.70], [s * 2.55, 5.40, 3.70],
          [s * 2.55 + 0.16, 5.62, 3.70], [s * 2.55, 5.84, 3.70]);
      }

      // Pediment: dark tympanum, stone gable mouldings, roof slopes, scales.
      b.quad(teal, [-3.75, 6.30, 3.58], [3.75, 6.30, 3.58], [0, 6.68, 3.58], [0, 6.68, 3.58]);
      b.quad('#19404a', [-3.30, 6.34, 3.59], [3.30, 6.34, 3.59], [0, 6.64, 3.59], [0, 6.64, 3.59]);
      // Raking cornice strips and small concentric inner moulding.
      b.quad(cream, [-4.76, 6.18, 3.66], [-4.14, 6.24, 3.66], [0, 6.70, 3.66], [0, 6.86, 3.66]);
      b.quad(cream, [4.14, 6.24, 3.66], [4.76, 6.18, 3.66], [0, 6.86, 3.66], [0, 6.70, 3.66]);
      b.box(gold, 0, 6.28, 3.625, 8.26, 0.055, 0.045);
      // Roof slopes from the front gable back to the wall.
      b.quad('#b5a288', [-4.76, 6.18, 3.66], [0, 6.86, 3.66], [0, 6.86, 0.52], [-4.76, 6.18, 0.52]);
      b.quad('#b5a288', [4.76, 6.18, 0.52], [4.76, 6.18, 3.66], [0, 6.86, 3.66], [0, 6.86, 0.52]);
      b.box('#a39078', 0, 6.86, 2.09, 0.20, 0.08, 3.14);
      b.box(gold, 0, 6.84, 3.68, 0.26, 0.12, 0.12);
      b.ball(gold, 0, 6.90, 3.68, 0.09, 0.08, 0.06, 6);
      // Scales of justice in gilded rods.
      b.rod(gold, [0, 6.33, 3.62], [0, 6.61, 3.62], 0.04, 0.03, 6);
      b.rod(gold, [-0.95, 6.50, 3.62], [0.95, 6.50, 3.62], 0.04, 0.04, 6);
      b.rod(gold, [-0.20, 6.31, 3.62], [0.20, 6.31, 3.62], 0.045, 0.045, 6);
      for (const s of [-1, 1]) {
        b.rod(gold, [s * 0.95, 6.50, 3.62], [s * 0.80, 6.39, 3.622], 0.022, 0.022, 5);
        b.rod(gold, [s * 0.95, 6.50, 3.62], [s * 1.10, 6.39, 3.622], 0.022, 0.022, 5);
        b.rod(gold, [s * 1.10, 6.39, 3.624], [s * 0.95, 6.32, 3.624], 0.03, 0.03, 5);
        b.rod(gold, [s * 0.95, 6.32, 3.624], [s * 0.80, 6.39, 3.624], 0.03, 0.03, 5);
        b.quad(gold, [s * 2.55 - 0.07, 6.36, 3.60], [s * 2.55, 6.29, 3.60],
          [s * 2.55 + 0.07, 6.36, 3.60], [s * 2.55, 6.43, 3.60]);
      }

      // Recessed central doorway, fanlight and side wall pilasters behind columns.
      b.box(shade, 0, 0.48, 0.56, 3.30, 4.24, 0.14);
      b.box(bronze, 0, 0.50, 0.62, 2.98, 3.52, 0.12);
      b.box(dark, 0, 0.56, 0.68, 2.70, 3.38, 0.06);
      for (const s of [-1, 1]) {
        b.box(glass, s * 0.68, 0.64, 0.72, 1.22, 2.66, 0.04);
        b.box(gold, s * 0.68, 3.24, 0.735, 1.28, 0.09, 0.045);
        b.box(gold, s * 0.10, 0.66, 0.74, 0.055, 1.26, 0.05);
        b.box(gold, s * 0.68, 1.54, 0.74, 1.22, 0.065, 0.05);
      }
      b.box(bronze, 0, 3.34, 0.67, 2.96, 0.10, 0.10);
      // Fanlight in bronze and glass.
      b.box(glass, 0, 3.44, 0.69, 2.52, 0.46, 0.04);
      for (let i = -3; i <= 3; i++) {
        b.rod(bronze, [0, 3.46, 0.72], [i * 0.38, 3.88, 0.72], 0.022, 0.022, 4);
      }
      b.box(dark, 0, 4.02, 0.56, 2.72, 0.42, 0.10);
      b.sign(0, 4.22, 0.625, 2.34, 0.35, 'ورودی اصلی', 'MAIN ENTRANCE', '#243d47', cream);
      // Two narrow wall niches between columns on the back wall.
      for (const s of [-1, 1]) {
        b.box(shade, s * 2.2, 1.15, 0.55, 0.70, 2.56, 0.10);
        b.box(dark, s * 2.2, 1.28, 0.60, 0.50, 2.26, 0.05);
        b.box(gold, s * 2.2, 3.53, 0.63, 0.62, 0.08, 0.04);
      }
      // A pair of low stone plinth blocks at the wing ends.
      for (const s of [-1, 1]) {
        b.box(granite, s * 6.48, -0.05, 0.34, 0.78, 0.62, 0.64);
        b.box(cream, s * 6.48, 0.55, 0.34, 0.86, 0.10, 0.72);
      }
    },
  },
];
