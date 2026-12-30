// 9.5–10 km: data/scene.pack walls and data/search.gz names via target/valiasr/20.txt.
// The kiosk, reliefs, window dressing and cart are interpretations, not surveyed fixtures.
export default [
  {
    // West of the line, just uphill from the Khabarnegaran stop (9545 m).
    frame: '20B',
    solids: [[0.56, 1.05, 4, 1.98], [-2.46, 1.07, 1.54, 1.48]],
    draw(b) {
      const ink = '#142d3a', blue = '#14677d', paper = '#f9e9c6', brass = '#daae65';
      b.box(ink, 0.56, -0.06, 0.45, 3.94, 2.71, 0.74);
      b.box(blue, 0.56, -0.05, 1.22, 3.93, 1.01, 0.95);
      for (const x of [-1.33, 2.45]) {
        b.box(blue, x, 0, 0.88, 0.19, 2.67, 1.55);
        b.box(brass, x, 0.14, 1.66, 0.065, 2.47, 0.04);
        b.rod(ink, [x, 1.95, 1.55], [x, 2.62, 2.12], 0.044, 0.036, 5);
      }
      // Overlapping folded metal roof, with a luminous strip under the return.
      for (const s of [-1, 1]) {
        const x = 0.56 + s * 2.23;
        b.quad(blue, [0.56, 3.08, 0.04], [x, 2.71, 0.04], [x, 2.71, 2.21], [0.56, 3.08, 2.21]);
        b.quad(ink, [0.56, 2.58, 2.21], [x, 2.58, 2.21], [x, 2.71, 2.21], [0.56, 3.08, 2.21]);
        b.rod(brass, [x, 2.71, 2.23], [0.56, 3.08, 2.23], 0.043, 0.043, 5);
        for (let i = 1; i < 6; i++) {
          const u = 0.56 + s * 0.37 * i, y = 3.08 - i * 0.061;
          b.box('#45848a', u, y, 1.12, 0.032, 0.028, 2.17);
        }
      }
      b.box(ink, 0.56, 2.52, 1.15, 4.31, 0.09, 2.13);
      b.box('fluorescent', 0.56, 2.48, 1.99, 3.45, 0.055, 0.07);
      b.box(blue, 0.56, 2.23, 1.56, 3.66, 0.43, 0.13);
      b.sign(0.56, 2.445, 1.64, 2.97, 0.42, 'روزنامه و مجله', 'NEWSPAPERS & MAGAZINES', blue, paper);

      // Face-out journals and folded broadsheets under a pair of wire retainers.
      const covers = ['#d15343', '#dc9932', '#629ea1', '#893e59', '#2c718c', '#d2c279'];
      for (let j = 0; j < 2; j++) {
        const y = 1.24 + 0.47 * j;
        b.box('steel', 0.56, y - 0.04, 0.95, 3.55, 0.042, 0.3);
        for (let i = 0; i < 9; i++) {
          const x = 0.56 + (i - 4) * 0.385;
          b.box(covers[(i + 2 * j) % 6], x, y, 0.94, 0.34, 0.415, 0.075);
          b.box(paper, x, y + 0.31, 0.984, 0.28, 0.062, 0.013);
          b.quad(i % 2 ? ink : paper, [x - 0.14, y + 0.05, 0.99], [x + 0.14, y + 0.05, 0.99],
            [x + 0.07, y + 0.26, 0.99], [x - 0.02, y + 0.16, 0.99]);
        }
      }
      b.box(ink, 0.56, 0.94, 1.46, 4, 0.095, 0.86);
      for (let i = 0; i < 6; i++) {
        const x = 0.56 + (i - 2.5) * 0.57;
        b.box(paper, x, 1.035, 1.5, 0.48, 0.12 + i % 3 * 0.045, 0.49);
        b.box('#9b775e', x, 1.035, 1.5, 0.024, 0.13 + i % 3 * 0.045, 0.51);
        b.quad(paper, [x - 0.26, 0.25, 1.97], [x + 0.26, 0.25, 1.97],
          [x + 0.26, 0.93, 1.72], [x - 0.26, 0.93, 1.72]);
        for (let j = 0; j < 7; j++) {
          const y = 0.35 + j * 0.08, v = 1.95 - (y - 0.25) * 0.368;
          b.box(j === 6 ? covers[i] : ink, x + (j % 3) * 0.033, y, v, 0.42 - (j % 3) * 0.066,
            j === 6 ? 0.069 : 0.018, 0.017);
        }
      }
      for (const [y, v] of [[0.24, 1.99], [0.64, 1.85]]) b.box(brass, 0.56, y, v, 3.64, 0.043, 0.06);

      // A press camera on splayed legs, with bellows, a stepped lens and flash reflector.
      const x = -2.46;
      b.box(ink, x, -0.04, 1.07, 1.54, 0.39, 1.48);
      b.sign(x, 0.205, 1.826, 0.96, 0.236, 'عکس خبری', 'PRESS PHOTO', ink, paper);
      for (const [u, v] of [[-0.6, 1.51], [0.6, 1.51], [0, 0.5]]) {
        b.rod('earth', [x + u, 0.35, v], [x, 1.48, 1], 0.056, 0.079, 5);
      }
      b.box(brass, x, 1.4, 1.04, 1.06, 0.09, 0.87);
      b.box(ink, x, 1.49, 0.8, 1.02, 0.71, 0.32);
      for (let i = 0; i < 5; i++) b.box(i % 2 ? 'metal' : 'slate', x, 1.51, 0.99 + i * 0.088, 0.92 - i * 0.057, 0.65, 0.085);
      b.rod(brass, [x, 1.84, 1.36], [x, 1.84, 1.6], 0.28, 0.25, 12);
      b.rod(ink, [x, 1.84, 1.6], [x, 1.84, 1.72], 0.25, 0.19, 12);
      b.rod('#4d899c', [x, 1.84, 1.72], [x, 1.84, 1.74], 0.19, 0, 12);
      b.box('steel', x - 0.4, 2.11, 0.86, 0.062, 0.44, 0.07);
      b.rod('steel', [x - 0.4, 2.43, 0.83], [x - 0.4, 2.43, 1.1], 0.07, 0.28, 12);
      b.ball('light', x - 0.4, 2.43, 1.035, 0.09, 0.1, 0.1, 6);
    },
  },
  {
    // East wall near the mapped tile trade (9682 m). Line 7 at 9515 and 9825 m.
    // Bus photo context: https://commons.wikimedia.org/wiki/File:BRT_in_Tehran,_Vali_Asr.jpg
    frame: '20E',
    pin: ['Valiasr · Line 7 Tile Mural', 'ولیعصر · دیوارنگارهٔ خط ۷', 'landmark',
      'A red articulated bus crosses a glazed skyline beneath the Alborz peaks',
      'Amaniyeh Khabarnegaran BRT mosaic Alborz امانیه خبرنگاران کاشی اتوبوس تندرو البرز'],
    eye: [1.8, 11], aim: [0, 0.8], pitch: 0.17,
    solids: [[0, 0.52, 14.56, 1.02], [-5.91, 1.43, 2.52, 1.36], [5.91, 1.43, 2.52, 1.36]],
    draw(b) {
      const night = '#123246', lapis = '#105386', gold = '#edb450', frost = '#d7f0e5';
      b.box('stoneRose', 0, -0.08, 0.21, 14.54, 5.86, 0.4);
      b.box(night, 0, 0.09, 0.43, 14.5, 0.54, 0.53);
      for (const s of [-1, 1]) {
        const x = s * 5.91;
        b.box(night, x, 0.43, 0.49, 2.35, 4.95, 0.18);
        for (let i = 0; i < 3; i++) b.box('porcelain', x, -0.05, 1.29 - 0.2 * i, 2.5, 0.23 + i * 0.16, 1.64 - i * 0.4);
        for (const j of [-1, 1]) {
          b.box('bond', x + j * 1.16, 0, 0.51, 0.39, 5.64, 1);
          b.box('#295562', x + j * 0.48, 0.53, 0.59, 0.91, 3.03, 0.075);
          b.box('bronze', x + j * 0.12, 1.38, 0.705, 0.052, 0.75, 0.15);
          b.rod('bronze', [x + j * 1.16, 4.86, 0.85], [x + j * 1.16, 5.62, 1.86], 0.08, 0.045, 5);
        }
        b.box('faience', x, 3.61, 0.63, 1.92, 0.34, 0.16);
        for (let j = -4; j <= 4; j++) b.box(gold, x + j * 0.21, 3.95, 0.64, 0.047, 1.36, 0.09);
      }
      // A tiled sky, a gilt sun and two layers of hand-cut snowy ridgeline.
      b.box(lapis, 0, 0.55, 0.5, 9.31, 5.04, 0.33);
      const sky = ['#379aa7', '#48a4ad', '#4296a5', '#3794a4'];
      for (let i = 0; i < 23; i++) for (let j = 0; j < 8; j++) {
        const x = (i - 11) * 0.39, y = 2.25 + 0.39 * j;
        b.quad(sky[(i * 3 + j * j) % 4], [x - 0.188, y, 0.68], [x + 0.188, y, 0.68],
          [x + 0.188, y + 0.375, 0.68], [x - 0.188, y + 0.375, 0.68]);
      }
      b.rod(gold, [2.67, 4.52, 0.69], [2.67, 4.52, 0.73], 0.57, 0, 20);
      const heights = [3.71, 4.11, 3.81, 4.55, 4.25, 5.09, 4.41, 4.67, 4.09, 3.68, 3.94, 3.6, 4.21];
      for (let i = 0; i < heights.length - 1; i++) {
        const x = i * 0.74 - 4.44, a = heights[i], c = heights[i + 1];
        b.quad(c > a ? '#476b92' : '#2c5374', [x, 2.35, 0.74], [x + 0.74, 2.35, 0.74],
          [x + 0.74, c, 0.74], [x, a, 0.74]);
        b.quad(c > a ? frost : '#9AC9CC', [x, a - (a - 3.4) * 0.35, 0.75],
          [x + 0.74, c - (c - 3.4) * 0.35, 0.75], [x + 0.74, c, 0.75], [x, a, 0.75]);
      }
      for (let i = 0; i < 28; i++) {
        const x = (i - 13.5) * 0.32, h = 0.5 + (i * 7 % 11) * 0.087;
        b.box(i % 2 ? night : '#12606a', x, 2.21, 0.775, 0.317, h, 0.044);
        for (let j = 0; j < 3; j++) b.box(j === i % 3 ? gold : '#79afa2', x + 0.04, 2.08 + h - j * 0.14, 0.805, 0.12, 0.06, 0.01);
      }
      for (let i = -11; i <= 11; i++) {
        b.box(i % 2 ? 'ivory' : 'jade', i * 0.39, 1.07, 0.74, 0.386, 0.15, 0.23);
      }
      // The cab points uphill (local −u). Pleated bellows join the two bodies.
      for (const [x, w, n] of [[-1.6, 4.16, 5], [2.33, 2.7, 3]]) {
        b.box('#c1392a', x, 1.43, 0.83, w, 1.23, 0.15);
        b.box('ivory', x, 1.75, 0.92, w, 0.09, 0.05);
        b.box(night, x, 2.65, 0.85, w - 0.34, 0.095, 0.12);
        for (let j = 0; j < n; j++) {
          const u = x + w * ((j + 0.5) / n - 0.5);
          b.box(night, u, 1.86, 0.917, w / n - 0.075, 0.64, 0.05);
          b.quad('#6994a1', [u - 0.29, 1.99, 0.952], [u - 0.14, 1.99, 0.952],
            [u + 0.16, 2.42, 0.952], [u - 0.09, 2.42, 0.952]);
        }
      }
      for (let i = 0; i < 5; i++) b.box('steel', 0.54 + i * 0.092, 1.54, 0.824, 0.061, 1.05, 0.15);
      for (const x of [-2.82, -0.33, 2.9]) {
        b.rod(night, [x, 1.51, 0.88], [x, 1.51, 0.974], 0.284, 0.276, 12);
        b.rod('steel', [x, 1.51, 0.974], [x, 1.51, 0.984], 0.276, 0.14, 12);
        b.rod(night, [x, 1.51, 0.984], [x, 1.51, 1], 0.14, 0, 10);
      }
      b.sign(-2.39, 2.19, 0.969, 1.42, 0.44, 'تجریش', 'TAJRISH', night, '#ffe6ad');
      b.box('goldLight', -3.58, 1.59, 0.932, 0.16, 0.135, 0.04);
      b.box(night, 0, 0.51, 0.75, 9.34, 0.49, 0.28);
      b.sign(0, 0.76, 0.902, 2.94, 0.45, 'خط ۷ تندرو', 'BRT · LINE 7', night, frost);
      b.box(night, 0, 5.56, 1, 14.83, 0.23, 1.98);
      b.floor('#a56a45', 0, 1, 14.73, 1.88, 5.554);
      for (let i = -3; i <= 3; i++) {
        const x = i * 2.05;
        b.box('light', x, 5.508, 1.7, 1.31, 0.055, 0.08);
        b.box('#284657', x, 5.79, 0.2, 1.98, 2.27, 0.34);
        for (let j = -2; j <= 2; j++) {
          const u = x + j * 0.39;
          b.box(j % 2 ? 'brick' : 'stoneRose', u, 5.82, 0.53, 0.107, 2.36, 0.45 + 0.25 * Math.cos(u * 1.5));
        }
      }
      b.box('stoneRose', 0, 8.13, 0.53, 14.62, 0.18, 1);
    },
  },
  {
    // Western broadcasting frontage near Belal-e Habashi, Amaniyeh and the 9756 m IRIB POI.
    // Location context: https://commons.wikimedia.org/wiki/File:IRIB_east_gate_2.JPG
    frame: '20J',
    pin: ['Valiasr · Radio Waves', 'ولیعصر · امواج رادیو', 'landmark',
      'Find the brass tuning needle and ribbon microphone on the Amaniyeh walk',
      'Amaniyeh radio microphone broadcasting امانیه رادیو میکروفون صدا و سیما'],
    eye: [-1.25, 6.7], aim: [0, 1.25], pitch: 0.035,
    solids: [[0, 1.08, 6.56, 1.92]],
    draw(b) {
      const wood = '#783923', black = '#201d23', brass = '#daac63', nickel = '#d5d9cd';
      b.box('#1c4c51', 0, -0.08, 1.08, 6.56, 0.51, 1.92);
      b.box(brass, 0, 0.43, 1.08, 6.6, 0.06, 1.97);
      b.sign(0, 0.256, 2.055, 2.11, 0.32, 'امواج رادیو', 'RADIO WAVES', '#1c4c51');
      for (const x of [-2.45, 0.54]) b.box(black, x, 0.49, 1.1, 0.25, 0.21, 0.81);
      b.box(wood, -0.96, 0.7, 1, 3.84, 2.03, 1.14);
      b.box(wood, -0.96, 2.73, 1, 3.48, 0.16, 1.14);
      for (const s of [-1, 1]) {
        const x = -0.96 + s * 1.74;
        b.quad(wood, [x, 2.89, 0.43], [x, 2.89, 1.57], [x + s * 0.18, 2.73, 1.57], [x + s * 0.18, 2.73, 0.43]);
        b.quad(wood, [x, 2.73, 1.57], [x + s * 0.18, 2.73, 1.57], [x, 2.89, 1.57], [x, 2.83, 1.57]);
      }
      b.box(brass, -0.96, 0.85, 1.59, 3.62, 1.86, 0.07);
      b.box(black, -0.96, 0.91, 1.64, 3.5, 1.74, 0.05);
      // Braided speaker cloth behind a fan of walnut ribs.
      b.rod('#845d40', [-1.84, 1.78, 1.67], [-1.84, 1.78, 1.7], 0.77, 0, 20);
      for (let j = -8; j <= 8; j++) {
        const u = j * 0.087, h = Math.sqrt(0.77 ** 2 - u ** 2);
        b.box('#d0a578', -1.84, 1.78 + u, 1.71, 2 * h, 0.022, 0.024);
        b.rod(j % 2 ? brass : wood, [-1.84 + u * 0.84, 1.04, 1.746], [-1.84 + u, 2.53, 1.746], 0.024, 0.03, 5);
      }
      b.box('#235151', -0.08, 1.78, 1.68, 1.53, 0.75, 0.08);
      for (let i = 0; i <= 32; i++) {
        b.box(i % 4 ? nickel : 'goldLight', -0.76 + 0.043 * i, 2.12, 1.74, 0.013, i % 4 ? 0.12 : 0.26, 0.02);
      }
      b.box(brass, 0.19, 2, 1.78, 0.044, 0.46, 0.055);
      b.sign(-0.08, 1.94, 1.746, 1.32, 0.26, 'صدای تهران', 'VOICE OF TEHRAN', '#235151', '#fce4b5');
      for (const x of [-0.62, 0.48]) {
        b.rod(brass, [x, 1.36, 1.66], [x, 1.36, 1.9], 0.245, 0.197, 12);
        b.rod(black, [x, 1.36, 1.9], [x, 1.36, 1.93], 0.197, 0, 12);
        b.rod(nickel, [x, 1.36, 1.938], [x + 0.073, 1.51, 1.938], 0.019, 0.019, 4);
      }
      for (let j = -2; j <= 2; j++) b.box(j === 1 ? 'red' : 'ivory', -0.07 + 0.119 * j, 1.15, 1.775, 0.103, 0.22, 0.20);
      b.rod(nickel, [-2.45, 2.88, 0.87], [-1.17, 3.83, 0.87], 0.034, 0.018, 6);

      // Suspended ribbon mic: fork, pivot bosses, capsule and grille rings.
      const u = 2.13, v = 1.13;
      b.lathe(black, u, v, 0.49, [[0.68, 0], [0.68, 0.09], [0.3, 0.21], [0.095, 0.27], [0.095, 1.42]], 12);
      b.disc(brass, u, v, 0.58, 0.65, 0.65, 0.037, 12);
      for (const s of [-1, 1]) {
        const x = u + 0.6 * s;
        b.rod(nickel, [u, 1.85, v], [x, 2.04, v], 0.073, 0.061, 6);
        b.rod(nickel, [x, 2.04, v], [x, 2.77, v], 0.061, 0.068, 6);
        b.rod(brass, [x, 2.72, v], [u, 2.72, v], 0.128, 0.084, 8);
      }
      b.lathe(black, u, v, 2.03, [[0, 0], [0.33, 0.04], [0.445, 0.23], [0.445, 1.17], [0.33, 1.32], [0, 1.38]], 12, 0.75);
      for (let j = -6; j <= 6; j++) {
        const r = 0.478 - Math.max(0, Math.abs(j) - 4) ** 2 * 0.019;
        b.disc(j % 3 ? nickel : brass, u, v, 2.694 + 0.095 * j, r, r * 0.75, 0.055, 12);
      }
      b.box(nickel, u, 2.12, 1.465, 0.105, 1.2, 0.095);
      b.box('goldLight', u, 2.6, 1.52, 0.147, 0.22, 0.04);
    },
  },
  {
    // Pharmacy use from the 9875 m pin. Approximate, unnamed cladding on the 14 m east wall.
    frame: '20M',
    solids: [[0, 0.78, 13.6, 1.54], [0, 1.76, 3.74, 0.55]],
    draw(b) {
      const pine = '#12524a', mint = '#84d1ab', glass = '#245056', brass = '#c28e43';
      b.box('porcelain', 0, -0.08, 0.22, 13.48, 4.82, 0.41);
      b.box(pine, 0, 0.11, 0.89, 13.52, 0.31, 1.28);
      b.box('porcelain', 0, 0, 1.72, 3.74, 0.22, 0.62);
      b.box(glass, 0, 0.41, 1, 3.22, 3.12, 0.26);
      for (const s of [-1, 1]) {
        const x = s * 4.12;
        b.box('#386668', s * 0.78, 0.5, 1.16, 1.49, 2.91, 0.08);
        b.box(mint, s * 0.78, 1.29, 1.21, 1.49, 0.14, 0.035);
        b.box('steel', s * 0.12, 1.18, 1.3, 0.052, 0.68, 0.19);
        b.box(glass, x, 0.42, 0.52, 4.74, 3.06, 0.14);
        for (const u of [s * 1.66, s * 6.52]) {
          b.box(pine, u, 0, 0.94, 0.32, 3.82, 1.13);
          for (let i = -1; i <= 1; i++) b.box(mint, u + i * 0.093, 0.13, 1.51, 0.036, 3.42, 0.051);
        }
        b.box('ivory', x, 0.48, 1.09, 4.62, 0.38, 0.86);
        b.box('fluorescent', x, 3.29, 1.23, 4.4, 0.06, 0.12);
        // Graduated flasks, white shoulder labels and the shallow enamel shelf.
        b.box('steel', x, 2.31, 0.92, 4.61, 0.055, 0.68);
        for (let i = -5; i <= 5; i++) {
          const a = x + 0.406 * i, h = 0.31 + ((i + 5) % 3) * 0.08;
          b.lathe(i % 2 ? '#a65722' : '#23715b', a, 0.96, 2.36,
            [[0.135, 0], [0.135, h], [0.076, h + 0.069], [0.076, h + 0.14]], 8);
          b.disc('ivory', a, 0.96, 2.36 + h + 0.124, 0.08, 0.08, 0.067, 8);
          b.box('#f7deb0', a, 2.45, 1.091, 0.177, 0.145, 0.019);
        }
        for (const j of [-1, 1]) for (let k = 0; k < 4; k++) {
          const u = x + j * 1.73, y = 0.86 + k * 0.235;
          b.box('ivory', u, y, 0.96, 0.6, 0.216, 0.48);
          b.box(k % 2 ? 'teal' : 'orange', u, y + 0.019, 1.209, 0.59, 0.052, 0.018);
        }
      }
      // Suspended balance in one display; a turned porcelain mortar in the other.
      b.disc(brass, -4.12, 1, 0.86, 0.44, 0.31, 0.09, 10);
      b.rod(brass, [-4.12, 0.93, 1], [-4.12, 2.15, 1], 0.076, 0.022, 7);
      b.rod(brass, [-5.05, 2, 1], [-3.19, 2, 1], 0.038, 0.038, 6);
      for (const x of [-4.99, -3.25]) {
        b.lathe(brass, x, 1, 1.24, [[0, 0], [0.24, 0.04], [0.33, 0.15], [0.29, 0.17]], 10);
        for (const d of [-0.305, 0.305]) b.rod('steel', [x + d, 1.39, 1], [x, 2, 1], 0.014, 0.014, 4);
      }
      b.lathe('ivory', 4.12, 1, 0.86, [[0.5, 0], [0.5, 0.07], [0.34, 0.13], [0.59, 0.32],
        [0.71, 0.71], [0.76, 0.8], [0.64, 0.83], [0.4, 0.38]], 14, 0.66);
      b.lathe(pine, 4.12, 1, 1.48, [[0.69, 0], [0.72, 0.077]], 14, 0.66);
      b.rod(brass, [4.1, 1.28, 1], [4.83, 2.14, 1], 0.18, 0.091, 8);
      b.ball('ivory', 4.83, 2.14, 1, 0.133, 0.13, 0.133, 6);
      b.box(pine, 0, 3.43, 1.06, 13.6, 1.29, 1.96);
      b.floor('#c9dfd0', 0, 1.06, 13.58, 1.95, 3.425);
      b.sign(0, 4.06, 2.06, 4.51, 1.04, 'داروخانه', 'PHARMACY', pine);
      for (const s of [-1, 1]) {
        const x = 4.68 * s;
        b.box(mint, x, 3.54, 2.08, 0.375, 1.06, 0.13);
        b.box(mint, x, 3.88, 2.09, 1.06, 0.38, 0.13);
        b.box('fluorescent', x, 3.62, 2.16, 0.206, 0.9, 0.035);
        b.box('fluorescent', x, 3.967, 2.16, 0.9, 0.206, 0.042);
      }
      b.box(mint, 0, 4.72, 1.16, 13.81, 0.14, 2.26);
      // Projecting fins stagger between the two storeys.
      for (let j = 0; j < 2; j++) {
        const y = 4.86 + 3.13 * j;
        for (let i = -3; i <= 3; i++) {
          const x = i * 1.9;
          b.box((i + j) % 3 ? glass : '#52716d', x, y, 0.21, 1.87, 2.82, 0.36);
          b.box('steel', x, y + 1.98, 0.42, 1.87, 0.081, 0.09);
          for (const s of [-1, 1]) {
            b.box(j === 0 ? '#efe8d6' : '#ced7cb', x + s * 0.49, y, 0.65, 0.146, 2.91, 0.63 + 0.23 * s * (1 - 2 * j));
          }
        }
        b.box('ivory', 0, y + 2.82, 0.72, 13.67, 0.31, 1.38);
      }
    },
  },
  {
    // Street-food context only, cart position approximate. Kamyar Adl, 2011:
    // https://commons.wikimedia.org/wiki/File:2011_Baghghali_in_Valiasr_street_Tehran_5894291396_by_Kamyar_Adl.jpg
    frame: '20O',
    solids: [[-0.35, 1.11, 3.46, 1.5], [1.86, 1.11, 1.16, 1.23]],
    draw(b) {
      const wine = '#8d2041', cloth = '#f2cc97', tin = '#9bafa9', dark = '#36212b';
      b.box(wine, -0.35, 0.35, 1.1, 3.26, 0.74, 1.15);
      b.box(dark, -0.35, 0.32, 1.1, 3.31, 0.09, 1.19);
      b.box('steel', -0.35, 1.09, 1.1, 3.46, 0.083, 1.32);
      b.sign(-0.35, 0.788, 1.69, 1.54, 0.454, 'لبو و باقلا', 'BEETS & FAVA BEANS', wine, '#fff0d5');
      for (const s of [-1, 1]) {
        const x = -0.35 + 1.23 * s;
        for (const v of [0.47, 1.75]) {
          b.rod(dark, [x, 0.446, v - 0.05], [x, 0.446, v + 0.05], 0.436, 0.436, 16);
          b.rod(tin, [x, 0.446, v + 0.05], [x, 0.446, v + 0.061], 0.436, 0.365, 16);
          for (let i = 0; i < 10; i++) {
            const a = i * Math.PI / 5;
            b.rod(tin, [x, 0.446, v], [x + 0.4 * Math.cos(a), 0.446 + 0.4 * Math.sin(a), v], 0.026, 0.016, 4);
          }
          b.rod('bronze', [x, 0.446, v - 0.065], [x, 0.446, v + 0.077], 0.11, 0.067, 8);
        }
      }
      for (const v of [0.69, 1.51]) b.rod(tin, [1.24, 0.87, v], [2.35, 1.05, v], 0.044, 0.043, 6);
      b.rod('earth', [2.35, 1.05, 0.69], [2.35, 1.05, 1.51], 0.057, 0.057, 6);
      // Twin cauldrons with mounds of beet slices and beans, a ladle and spice jars.
      for (const s of [-1, 1]) {
        const x = -0.35 + s * 0.562;
        b.lathe('bronze', x, 1.21, 1.17, [[0.34, 0], [0.43, 0.12], [0.48, 0.37], [0.51, 0.4], [0.45, 0.44]], 14);
        b.disc(s < 0 ? '#5d1130' : '#748138', x, 1.21, 1.55, 0.456, 0.456, 0.045, 14);
        for (let i = 0; i < 23; i++) {
          const r = 0.072 * Math.sqrt(i), a = i * 2.4;
          b.disc(s < 0 ? (i % 3 ? '#c13959' : wine) : (i % 2 ? '#c2b54d' : '#97ab54'),
            x + r * Math.cos(a), 1.21 + r * Math.sin(a), 1.592 - r * 0.004,
            s < 0 ? 0.111 : 0.071, s < 0 ? 0.106 : 0.049, 0.155 - r * 0.31, 6);
        }
        b.rod(tin, [x, 1.56, 0.92], [x + 0.31 * s, 2, 0.75], 0.018, 0.025, 5);
        b.lathe(s < 0 ? 'ivory' : '#873a2b', -0.35 + s * 1.31, 1.28, 1.17,
          [[0.09, 0], [0.09, 0.26], [0.041, 0.34], [0.041, 0.42], [0, 0.43]], 8);
      }
      // Striped, scalloped elliptical parasol with exposed stretchers.
      b.rod('earth', [-0.35, 1.12, 0.64], [-0.35, 3, 1.1], 0.072, 0.047, 7);
      for (let i = 0; i < 14; i++) {
        const a = i * Math.PI / 7, c = a + Math.PI / 7, colour = i % 2 ? cloth : wine;
        const x = -0.35 + 2.38 * Math.cos(a), v = 1.1 + 1.03 * Math.sin(a);
        const u = -0.35 + 2.38 * Math.cos(c), z = 1.1 + 1.03 * Math.sin(c);
        b.quad(colour, [x, 2.39, v], [u, 2.39, z], [-0.35 + 0.12 * Math.cos(c), 2.98, 1.1 + 0.05 * Math.sin(c)],
          [-0.35 + 0.12 * Math.cos(a), 2.98, 1.1 + 0.05 * Math.sin(a)]);
        b.quad(colour, [x, 2.39, v], [u, 2.39, z], [0.8 * u + 0.2 * x, 2.22, 0.8 * z + 0.2 * v],
          [0.8 * x + 0.2 * u, 2.22, 0.8 * v + 0.2 * z]);
        b.rod('bronze', [-0.35, 2.89, 1.09], [x, 2.39, v], 0.021, 0.015, 4);
      }
      b.disc('bronze', -0.35, 1.1, 2.95, 0.17, 0.117, 0.104, 8);
      b.rod('metal', [-1.89, 2.53, 1.13], [-1.89, 2.13, 1.13], 0.014, 0.014, 4);
      b.ball('goldLight', -1.89, 2.05, 1.13, 0.107, 0.164, 0.107, 6);
    },
  },
];
