// Valiasr 10.50–11.00 km. Frames, wall dimensions and POIs from
// target/valiasr/22.txt, target/valiasr/frames.json and data/search.gz.
// These are original street-front vignettes keyed to mapped names and trades;
// they are not surveyed elevations of the businesses.
export default [
  {
    // 10569 m, frame 22C, 14 m E. Nearby mapped jewellers: پزشکی (10564 m,
    // 17 m E) and فلاویا (10602 m, 23 m E). Interpretive goldsmiths' row.
    frame: '22C',
    pin: ['Valiasr · Goldsmiths’ windows', 'ولیعصر · ویترین طلافروشی‌ها', 'shop',
      'Look for the giant turquoise pendant above two rows of necklace stands.',
      'Fereshteh jewellery turquoise gold jewelry فرشته جواهر طلا فیروزه'],
    eye: [-3.3, 5.55], aim: [-0.2, 1], pitch: 0.23,
    solids: [[0, 0.48, 12.8, 0.96], [-3.7, 1.2, 4.65, 0.56], [3.7, 1.2, 4.65, 0.56]],
    draw(b) {
      const ink = '#15242c', gilt = '#d2a463', edge = '#f6d69a', sea = '#086c77';
      b.box('#c6b8a0', 0, -0.07, 0.19, 12.8, 7.83, 0.36);
      b.box(ink, 0, -0.04, 0.49, 12.28, 4.08, 0.32);
      b.box('#363d40', 0, 4.08, 0.43, 12.28, 3.34, 0.16);
      // Smoked clerestory glass; the deep, folded fins change colour in profile.
      for (const s of [-1, 1]) {
        for (let j = 0; j < 5; j++) {
          const x = s * (1.84 + 0.92 * j);
          b.box(j % 3 ? '#53676c' : '#69797a', x, 4.42, 0.55, 0.88, 2.69, 0.06);
          b.box(ink, x, 6.42, 0.62, 0.91, 0.075, 0.09);
          for (const k of [-1, 1]) {
            const u = x + s * 0.4, r = u + k * 0.115;
            b.quad(k === s ? gilt : '#7b583d', [r, 4.24, 0.59], [u, 4.24, 1.04],
              [u, 7.38, 1.04], [r, 7.38, 0.59]);
          }
        }
        b.box(gilt, s * 6.13, -0.04, 0.59, 0.24, 7.46, 0.67);
        b.box('#86704f', s * 1.36, -0.05, 0.68, 0.18, 7.47, 0.51);
        b.box('#36505b', s * 0.63, 0.13, 0.68, 1.18, 2.79, 0.08);
        b.box(gilt, s * 0.03, 0.06, 0.76, 0.05, 2.89, 0.08);
        b.box(ink, s * 0.64, 2.41, 0.75, 1.22, 0.065, 0.07);
        b.rod(edge, [s * 0.18, 0.91, 0.86], [s * 0.18, 1.61, 0.86], 0.035);
        for (const y of [0.95, 1.56]) {
          b.rod(gilt, [s * 0.18, y, 0.7], [s * 0.18, y, 0.86], 0.03);
        }
        // Two velvet-lined cases, with individual plinths, busts and settings.
        const x = s * 3.7;
        b.box('#302c2e', x, -0.08, 0.93, 4.62, 0.71, 0.93);
        b.box(gilt, x, 0.61, 1.04, 4.62, 0.065, 0.87);
        b.box('#0c171c', x, 0.68, 0.74, 4.45, 2.27, 0.11);
        b.box(ink, x, 2.84, 1, 4.58, 0.19, 0.91);
        b.box('light', x, 2.79, 1.36, 4.38, 0.047, 0.06);
        for (const end of [-1, 1]) {
          b.box(gilt, x + end * 2.24, 0.65, 1.02, 0.1, 2.36, 0.83);
        }
        for (let j = -2; j <= 2; j++) {
          const u = x + 0.8 * j, h = 0.79 + (2 - Math.abs(j)) * 0.19;
          const velvet = j % 2 ? '#f5e5c7' : s < 0 ? '#244b50' : '#6a3142';
          b.box('#54423b', u, 0.67, 1.1, 0.71, h - 0.67, 0.54);
          b.box(gilt, u, h - 0.04, 1.11, 0.73, 0.047, 0.57);
          b.lathe(velvet, u, 1.09, h, [[0.21, 0], [0.32, 0.42], [0.16, 0.54],
            [0.13, 0.68], [0, 0.69]], 8, 0.57);
          for (const k of [-1, 1]) {
            b.rod(edge, [u + k * 0.17, h + 0.54, 1.15], [u + k * 0.11, h + 0.34, 1.27], 0.016, 0.019, 5);
            b.rod(gilt, [u + k * 0.11, h + 0.34, 1.27], [u, h + 0.25, 1.28], 0.019, 0.014, 5);
          }
          b.lathe(s < 0 ? 'jade' : 'ivory', u, 1.29, h + 0.135,
            [[0, 0], [0.069, 0.054], [0, 0.14]], 6, 0.62);
          b.box(edge, u, 0.71, 1.405, 0.19, 0.067, 0.02);
          b.disc('goldLight', u, 1.19, 2.745, 0.055, 0.055, 0.1, 6);
        }
        b.sign(x, 2.3, 0.813, 1.68, 0.42, s < 0 ? 'فیروزه' : 'مروارید',
          s < 0 ? 'TURQUOISE' : 'PEARLS', ink, edge);
      }
      b.box(ink, 0, 3, 0.95, 12.4, 1.09, 1.13);
      for (const y of [3.04, 3.97, 7.4]) b.box(gilt, 0, y, 0.98, 12.62, 0.085, 1.24);
      b.box('goldLight', 0, 3.94, 1.59, 12.36, 0.034, 0.05);
      b.sign(0, 3.53, 1.535, 3.38, 0.78, 'طلا و جواهر', 'GOLD & JEWELLERY', ink, edge);
      // Recessed pendant: a brass bezel around a faceted, convex stone.
      b.box(ink, 0, 4.08, 0.65, 2.65, 3.3, 0.42);
      for (const s of [-1, 1]) {
        b.rod(gilt, [s * 1.19, 7.3, 1.04], [0, 6.55, 1.12], 0.052, 0.052, 6);
        b.rod(edge, [s * 1.19, 7.08, 1.04], [0, 6.48, 1.11], 0.023, 0.023, 5);
      }
      for (let j = 0; j < 12; j++) {
        const a = j * Math.PI / 6, c = a + Math.PI / 6;
        const p = [0.9 * Math.sin(a), 5.52 + Math.cos(a), 1.09];
        const q = [0.9 * Math.sin(c), 5.52 + Math.cos(c), 1.09];
        const r = [0.54 * Math.sin(a), 5.52 + 0.62 * Math.cos(a), 1.44];
        const t = [0.54 * Math.sin(c), 5.52 + 0.62 * Math.cos(c), 1.44];
        b.rod(gilt, p, q, 0.081, 0.081, 6);
        b.quad([sea, 'teal', '#24a4ae', 'jade'][j % 4], p, q, t, r);
        b.quad(j % 2 ? '#139394' : '#28afa5', r, t, [0, 5.52, 1.6], r);
      }
    },
  },
  {
    // 10653 m, frame 22H, 13 m E (w=5, depth=5, h=12). Nearby mapped POIs:
    // Sam Fit sports complex (10649 m, 7 m E) and UGYM Fereshteh (10597 m).
    // Interpretive neighbourhood gym frontage, not a surveyed façade.
    frame: '22H',
    pin: ['Valiasr · Sam Fit climbing wall', 'ولیعصر · دیوار سنگنوردی سام فیت', 'place',
      'Spot the orange kettlebell on the upper brickwork and the bright climbing wall beside the door.',
      'Sam Fit gym fitness bouldering climbing wall Fereshteh سام فیت باشگاه بدنسازی سنگنوردی فرشته'],
    eye: [0.9, 4.0], aim: [0, 2.7], pitch: 0.13,
    solids: [[0, 0.24, 4.78, 0.48], [-1.78, 1.1, 0.8, 0.56]],
    draw(b) {
      const ink = '#16262a', slate = '#26383c', bronze = '#b58a52',
        amber = '#e29a24', wood = '#b6814f', glass = '#14363d';
      // Brick wall with stone base, kept within the 5 m mapped frontage.
      b.box('bond', 0, -0.07, 0.22, 4.78, 8.82, 0.4);
      b.box('stoneRose', 0, -0.07, 0.25, 4.82, 0.5, 0.46);
      b.box(slate, 0, 0.4, 0.44, 4.62, 2.96, 0.16);

      // Left display window: two dumbbell shelves and stacked plates.
      b.box(bronze, -1.36, 0.56, 0.55, 1.84, 2.46, 0.14);
      b.box(glass, -1.36, 0.68, 0.63, 1.56, 2.22, 0.05);
      b.box('goldLight', -1.36, 2.84, 0.67, 1.32, 0.035, 0.04);
      b.box('umber', -1.36, 0.56, 0.82, 1.58, 0.12, 0.38);
      b.quad('#8fb5b3', [-2.04, 0.73, 0.662], [-1.88, 0.73, 0.662],
        [-1.5, 2.8, 0.662], [-1.66, 2.8, 0.662]);
      b.quad('#8fb5b3', [-1.74, 0.73, 0.663], [-1.66, 0.73, 0.663],
        [-1.28, 2.8, 0.663], [-1.36, 2.8, 0.663]);
      for (const u of [-1.86, -0.86]) {
        b.rod('steel', [u, 0.68, 0.82], [u, 1.26, 0.82], 0.032, 0.026, 5);
      }
      b.box('steel', -1.36, 1.2, 0.82, 1.14, 0.07, 0.16);
      b.box('steel', -1.36, 0.86, 0.82, 1.14, 0.055, 0.14);
      for (const [u] of [[-1.75], [-1.36], [-0.97]]) {
        b.rod('steel', [u - 0.13, 1.39, 0.84], [u + 0.13, 1.39, 0.84], 0.032, 0.032, 6);
        for (const s of [-1, 1]) {
          b.rod('iron', [u + s * 0.17, 1.39, 0.84], [u + s * 0.23, 1.39, 0.84],
            0.105, 0.105, 8);
          b.rod(amber, [u + s * 0.225, 1.39, 0.84], [u + s * 0.245, 1.39, 0.84],
            0.068, 0.068, 8);
        }
      }
      for (const [u, key] of [[-1.76, 'jade'], [-1.36, 'red'], [-0.96, 'jade']]) {
        b.disc(key, u, 0.86, 0.915, 0.17, 0.17, 0.09, 10);
        b.disc('umber', u, 0.86, 1.003, 0.045, 0.045, 0.012, 8);
      }
      b.sign(-1.36, 2.56, 0.71, 1.36, 0.34, 'بدنسازی', 'GYM & FITNESS', '#10353b', '#f7e7bd');

      // Double entrance doors with warm transom strip and steel pulls.
      b.box(slate, 0.36, 0.40, 0.57, 1.44, 2.34, 0.14);
      b.box(glass, 0.36, 0.47, 0.65, 1.28, 2.16, 0.05);
      for (const s of [-1, 1]) {
        const u = 0.36 + s * 0.32;
        b.box('#1f4a50', u, 0.53, 0.69, 0.55, 2.02, 0.035);
        b.box(bronze, u, 0.47, 0.7, 0.55, 0.2, 0.055);
        b.box('goldLight', u, 2.49, 0.69, 0.5, 0.028, 0.03);
        b.rod('steel', [0.36 + s * 0.1, 1.12, 0.76], [0.36 + s * 0.1, 1.65, 0.76],
          0.026, 0.026, 6);
      }
      b.box(slate, 0.36, 0.47, 0.7, 0.06, 2.16, 0.08);
      b.box(slate, -0.31, 0.47, 0.7, 0.06, 2.16, 0.08);
      b.box(slate, 1.03, 0.47, 0.7, 0.06, 2.16, 0.08);
      b.box(slate, 0.36, 2.63, 0.7, 1.28, 0.06, 0.08);
      b.quad('#8fb5b3', [0.08, 0.56, 0.712], [0.18, 0.56, 0.712],
        [0.34, 2.4, 0.712], [0.24, 2.4, 0.712]);
      b.quad('#8fb5b3', [0.46, 0.56, 0.713], [0.52, 0.56, 0.713],
        [0.68, 2.4, 0.713], [0.62, 2.4, 0.713]);

      // Plywood climbing wall with routed volumes and bright bolt-on holds.
      b.box(wood, 1.74, 0.44, 0.55, 1.12, 2.53, 0.12);
      for (const y of [1.05, 1.66, 2.27]) b.box('umber', 1.74, y, 0.62, 1.12, 0.022, 0.035);
      for (const u of [1.22, 2.26]) b.box('umber', u, 0.44, 0.62, 0.03, 2.53, 0.035);
      b.quad('#d4aa72', [1.3, 0.56, 0.635], [1.94, 0.56, 0.635],
        [1.94, 1.12, 0.635], [1.3, 1.04, 0.635]);
      b.quad('#c6975e', [1.62, 1.32, 0.635], [2.24, 1.24, 0.635],
        [2.24, 1.94, 0.635], [1.62, 2.02, 0.635]);
      const holds = [
        [1.42, 0.78, 'cherry', 0.085], [1.9, 0.72, 'jade', 0.08],
        [1.64, 1.03, 'lemon', 0.072], [1.28, 1.32, 'azure', 0.068],
        [1.96, 1.24, 'orange', 0.082], [1.58, 1.46, 'plum', 0.07],
        [2.16, 1.55, 'jade', 0.062], [1.38, 1.76, 'cherry', 0.072],
        [1.79, 1.82, 'lemon', 0.075], [2.13, 2.08, 'azure', 0.064],
        [1.48, 2.13, 'orange', 0.063], [1.93, 2.36, 'plum', 0.062],
        [1.4, 2.48, 'jade', 0.055], [2.18, 2.53, 'cherry', 0.055],
      ];
      for (const [u, y, key, r] of holds) b.rod(key, [u, y, 0.635], [u, y, 0.76], r, r * 0.58, 6);
      b.sign(1.74, 3.13, 0.56, 1.06, 0.28, 'سنگ‌نوردی', 'CLIMBING', '#15353a', '#ffd78a');

      // Threshold, door mat and small projecting canopy.
      b.box('stoneRose', 0.36, 0.02, 0.76, 1.5, 0.13, 0.44);
      b.box('#7c2f30', 0.36, 0.03, 1.14, 1.12, 0.025, 0.52);
      b.box(slate, 0, 3.38, 0.78, 4.82, 0.14, 1.2);
      b.box(amber, 0, 3.31, 0.54, 4.66, 0.075, 0.16);
      b.box('goldLight', 0, 3.365, 1.18, 4.2, 0.03, 0.07);
      for (const u of [-2.05, 0, 2.05]) {
        b.rod('iron', [u, 3.03, 0.54], [u, 3.36, 1.3], 0.035, 0.03, 6);
      }

      // Main fascia board, entrance plate and A-frame signboard.
      b.box('bronze', 0.36, 2.77, 0.55, 1.08, 0.36, 0.08);
      b.sign(0.36, 2.95, 0.598, 0.98, 0.29, 'ورود', 'ENTRANCE', '#15353a', '#f5e4b9');
      b.box(slate, 0, 3.58, 0.47, 4.3, 0.98, 0.15);
      b.box(amber, 0, 4.52, 0.48, 4.36, 0.055, 0.17);
      b.box(amber, 0, 3.61, 0.48, 4.36, 0.055, 0.17);
      b.sign(0, 4.06, 0.56, 4.0, 0.8, 'سام فیت', 'SAM FIT', '#14353a', '#f8e9c2');
      b.box(slate, -1.78, 0.06, 1.1, 0.76, 0.09, 0.48);
      b.box('umber', -1.78, 0.16, 1.1, 0.68, 0.96, 0.12);
      b.box(amber, -1.78, 1.08, 1.1, 0.7, 0.06, 0.14);
      b.sign(-1.78, 0.67, 1.165, 0.58, 0.42, 'ثبت‌نام', 'JOIN TODAY', '#e29924', '#183036');

      // Upper brickwork: framed orange kettlebell emblem between tall windows.
      b.box(slate, 0, 4.93, 0.47, 1.92, 2.55, 0.1);
      b.box(amber, 0, 4.89, 0.49, 2.04, 0.065, 0.14);
      b.box(amber, 0, 7.44, 0.49, 2.04, 0.065, 0.14);
      b.box(amber, -0.99, 4.95, 0.49, 0.065, 2.48, 0.14);
      b.box(amber, 0.99, 4.95, 0.49, 0.065, 2.48, 0.14);
      b.ball(amber, 0, 5.88, 0.59, 0.5, 0.45, 0.22, 12);
      const handle = [];
      for (let i = 0; i <= 10; i++) {
        const a = Math.PI * i / 10;
        handle.push([-0.3 * Math.cos(a), 6.18 + 0.7 * Math.sin(a), 0.59]);
      }
      for (let i = 0; i < handle.length - 1; i++) {
        b.rod(slate, handle[i], handle[i + 1], 0.085, 0.085, 8);
      }
      for (const u of [-1.55, 1.55]) {
        b.box('stoneRose', u, 4.96, 0.47, 0.8, 2.72, 0.12);
        b.box('#1c3d44', u, 5.08, 0.54, 0.64, 2.48, 0.06);
        b.box('ivory', u, 4.9, 0.56, 0.9, 0.1, 0.26);
        for (const y of [6.28, 6.93]) b.box('bronze', u, y, 0.58, 0.64, 0.055, 0.045);
        b.box('bronze', u, 5.08, 0.58, 0.055, 2.48, 0.045);
        for (const [a, c] of [[-0.2, 0], [0.13, 0.33]]) {
          b.quad('#7fa7a8', [u + a, 5.13, 0.578], [u + a + 0.1, 5.13, 0.578],
            [u + c + 0.1, 7.48, 0.578], [u + c, 7.48, 0.578]);
        }
      }
      for (const s of [-1, 1]) {
        for (const y of [4.72, 5.46, 6.2, 6.94, 7.68]) {
          b.box('brick', s * 2.26, y, 0.42, 0.26, 0.34, 0.1);
          b.box('stoneRose', s * 2.26, y + 0.34, 0.42, 0.26, 0.06, 0.12);
        }
      }
      b.box('ivory', 0, 8.54, 0.34, 4.82, 0.16, 0.66);
      b.box('stoneRose', 0, 8.7, 0.3, 4.86, 0.1, 0.56);
    },
  },
  {
    // 10925 m, frame 22X, 11 m E (w=12, depth=4.5, h=7). Nearby mapped POIs:
    // گالری ورسای (10926 m, 18 m E), ساختمان ترمه (10918 m, 20 m E) and
    // کمجام چوب (10909 m, 7 m E). Interpretive gallery frontage, not a survey.
    frame: '22X',
    pin: ['Valiasr · Versai Gallery frontage', 'ولیعصر · نمای گالری ورسای', 'landmark',
      'Find the huge gilded frame above the sign and the twisting bronze loop sculpture on the pavement.',
      'Versai Versailles gallery art frames painting sculpture Termeh building گالری ورسای هنر نقاشی مجسمه ساختمان ترمه'],
    eye: [0.7, 3.3], aim: [0, 3.0], pitch: 0.12,
    solids: [[0, 0.24, 11.72, 0.48], [-4.42, 1.22, 0.88, 0.58], [4.55, 1.15, 1.2, 1.1]],
    draw(b) {
      const ink = '#163a40', teal = '#14565b', gilt = '#d9b168',
        deep = '#163238';
      // Warm stone wall with plinth, string course and layered cornice.
      b.box('#d8c5a4', 0, -0.07, 0.22, 11.72, 6.47, 0.4);
      b.box('stoneRose', 0, -0.07, 0.25, 11.76, 0.62, 0.46);
      b.box('stoneRose', 0, 3.34, 0.38, 11.8, 0.14, 0.56);
      b.box(teal, 0, 6.22, 0.36, 11.8, 0.1, 0.58);
      b.box('ivory', 0, 6.32, 0.34, 11.84, 0.16, 0.64);
      b.box('stoneRose', 0, 6.48, 0.3, 11.82, 0.12, 0.56);
      for (const s of [-1, 1]) {
        b.box('#cbb38b', s * 1.68, 0.55, 0.43, 0.34, 5.62, 0.16);
        b.box('stoneRose', s * 1.68, 0.43, 0.5, 0.46, 0.32, 0.28);
        b.box('stoneRose', s * 1.68, 6.0, 0.47, 0.46, 0.18, 0.24);
      }

      // Two large vitrines with dark teal interiors.
      for (const s of [-1, 1]) {
        const x = s * 3.85;
        b.box('slate', x, 0.60, 0.49, 3.46, 2.72, 0.16);
        b.box(deep, x, 0.72, 0.58, 3.16, 2.48, 0.05);
        b.box('stoneRose', x, 0.52, 0.63, 3.66, 0.11, 0.36);
        b.box('goldLight', x, 3.13, 0.63, 2.86, 0.03, 0.05);
        b.box('umber', x, 0.60, 0.72, 3.12, 0.12, 0.34);
        b.quad('#8db6b3', [s * 5.28, 0.78, 0.614], [s * 5.14, 0.78, 0.614],
          [s * 4.72, 3.1, 0.614], [s * 4.86, 3.1, 0.614]);
        b.quad('#8db6b3', [s * 5.02, 0.78, 0.615], [s * 4.96, 0.78, 0.615],
          [s * 4.54, 3.1, 0.615], [s * 4.6, 3.1, 0.615]);
      }

      // Left vitrine: original framed sunset, small abstract and jade vase.
      b.box('bronze', -4.38, 0.98, 0.665, 1.28, 1.52, 0.09);
      b.box('#f1dfb9', -4.38, 1.06, 0.715, 1.12, 1.36, 0.04);
      b.quad('#2d7072', [-4.94, 1.09, 0.742], [-3.82, 1.09, 0.742],
        [-3.82, 1.62, 0.742], [-4.94, 1.62, 0.742]);
      b.quad('#183f45', [-4.94, 1.09, 0.744], [-4.4, 1.09, 0.744],
        [-4.15, 1.42, 0.744], [-4.94, 1.32, 0.744]);
      b.quad('#d99b4e', [-4.55, 1.62, 0.746], [-4.3, 1.62, 0.746],
        [-4.3, 1.94, 0.746], [-4.55, 1.94, 0.746]);
      b.rod('#e7b45d', [-4.42, 2.05, 0.746], [-4.42, 2.05, 0.752], 0.32, 0.32, 14);
      b.rod('#f1dfb9', [-4.42, 2.05, 0.753], [-4.42, 2.05, 0.756], 0.12, 0.12, 10);
      b.quad('#163a3e', [-4.52, 1.09, 0.747], [-4.36, 1.09, 0.747],
        [-4.43, 1.52, 0.747], [-4.45, 1.52, 0.747]);
      b.box(gilt, -3.02, 1.55, 0.665, 0.86, 0.86, 0.08);
      b.box('#f1dfb9', -3.02, 1.62, 0.708, 0.72, 0.72, 0.03);
      b.box('#5c2f46', -3.02, 1.67, 0.727, 0.62, 0.62, 0.025);
      b.rod('#4fb3ad', [-3.12, 2.03, 0.744], [-3.12, 2.03, 0.752], 0.17, 0.17, 10);
      b.quad('#e6b25f', [-2.95, 1.72, 0.752], [-2.68, 1.72, 0.752],
        [-2.68, 1.86, 0.752], [-2.95, 1.86, 0.752]);
      b.lathe('jade', -2.78, 0.68, 0.72, [[0.17, 0], [0.25, 0.12], [0.22, 0.3],
        [0.12, 0.44], [0.09, 0.52], [0.14, 0.58]], 8, 0.8);

      // Right vitrine: salon hang of small paintings and a bronze bust.
      b.box('bronze', 3.85, 1.02, 0.665, 1.48, 0.96, 0.09);
      b.box('#f1dfb9', 3.85, 1.1, 0.712, 1.28, 0.8, 0.035);
      b.box('#285f63', 3.85, 1.16, 0.735, 1.12, 0.68, 0.025);
      b.quad('#d89a4d', [3.72, 1.18, 0.752], [4.28, 1.18, 0.752],
        [4.28, 1.48, 0.752], [3.72, 1.48, 0.752]);
      b.quad('#163c42', [3.31, 1.18, 0.754], [3.95, 1.18, 0.754],
        [3.82, 1.4, 0.754], [3.31, 1.4, 0.754]);
      b.rod('#f1dfb9', [4.1, 1.65, 0.752], [4.1, 1.65, 0.756], 0.12, 0.12, 10);
      b.box(gilt, 5.07, 1.36, 0.665, 0.68, 1.0, 0.085);
      b.box('#f1dfb9', 5.07, 1.43, 0.71, 0.54, 0.86, 0.03);
      b.box('#6d3148', 5.07, 1.49, 0.73, 0.44, 0.74, 0.022);
      b.quad('#4fb3ad', [4.87, 1.51, 0.745], [5.27, 1.51, 0.745],
        [5.19, 2.18, 0.745], [4.89, 2.18, 0.745]);
      b.rod('#e7b45d', [5.07, 1.93, 0.746], [5.07, 1.93, 0.752], 0.14, 0.14, 10);
      b.box('slate', 5.07, 0.82, 0.665, 0.68, 0.48, 0.085);
      b.box('#f1dfb9', 5.07, 0.88, 0.71, 0.54, 0.36, 0.03);
      b.box('#d39a4c', 5.07, 0.93, 0.73, 0.44, 0.26, 0.022);
      b.quad('#5c2f46', [4.89, 0.95, 0.745], [5.25, 0.95, 0.745],
        [5.25, 1.17, 0.745], [4.89, 1.17, 0.745]);
      b.box('bronze', 5.07, 2.48, 0.665, 0.68, 0.64, 0.085);
      b.box('#f1dfb9', 5.07, 2.54, 0.71, 0.54, 0.52, 0.03);
      b.box('#1f4d55', 5.07, 2.59, 0.73, 0.44, 0.42, 0.022);
      b.rod('#e8bb6a', [5.07, 2.8, 0.744], [5.07, 2.8, 0.752], 0.14, 0.14, 10);
      b.box('umber', 2.72, 0.72, 0.78, 0.42, 0.24, 0.32);
      b.lathe('bronze', 2.72, 0.78, 0.96, [[0.18, 0], [0.15, 0.1], [0.12, 0.28],
        [0.18, 0.38], [0.11, 0.42]], 8, 0.82);
      b.ball('bronze', 2.72, 1.5, 0.78, 0.135, 0.18, 0.13, 8);
      b.box('slate', -3.85, 2.62, 0.63, 1.36, 0.34, 0.07);
      b.sign(-3.85, 2.78, 0.67, 1.26, 0.28, 'نقاشی و مجسمه', 'PAINTING & SCULPTURE',
        ink, '#f3e2b8');

      // Central glazed double door, low threshold and mat.
      b.box('slate', 0, 0.38, 0.49, 2.28, 2.84, 0.18);
      b.box(deep, 0, 0.48, 0.6, 2.02, 2.58, 0.05);
      b.box('goldLight', 0, 2.98, 0.66, 1.78, 0.035, 0.04);
      for (const s of [-1, 1]) {
        const x = s * 0.51;
        b.box('#214b50', x, 0.54, 0.64, 0.88, 2.38, 0.04);
        b.box('bronze', x, 0.48, 0.66, 0.89, 0.24, 0.055);
        b.rod('bronze', [s * 0.1, 1.12, 0.72], [s * 0.1, 1.72, 0.72], 0.028, 0.028, 6);
        b.quad('#8db6b3', [s * 0.9, 0.55, 0.667], [s * 0.8, 0.55, 0.667],
          [s * 0.3, 2.9, 0.667], [s * 0.4, 2.9, 0.667]);
      }
      b.box('slate', 0, 0.48, 0.66, 0.07, 2.58, 0.09);
      b.box('slate', 0, 0.48, 0.66, 2.02, 0.06, 0.09);
      b.box('stoneRose', 0, 0.04, 0.86, 2.48, 0.1, 0.62);
      b.box('#7c2f30', 0, 0.02, 1.42, 1.74, 0.025, 0.42);

      // Main fascia sign and small brass building plaque.
      b.box(teal, 0, 3.59, 0.54, 6.14, 1.02, 0.15);
      b.box(gilt, 0, 4.58, 0.55, 6.2, 0.055, 0.18);
      b.box(gilt, 0, 3.59, 0.55, 6.2, 0.055, 0.18);
      b.sign(0, 4.1, 0.63, 5.45, 0.82, 'گالری ورسای', 'VERSAI GALLERY', ink, '#f7e8c2');
      b.box('bronze', 1.63, 1.34, 0.535, 0.88, 0.42, 0.05);
      b.sign(1.63, 1.55, 0.565, 0.78, 0.32, 'ساختمان ترمه', 'TERMEH BUILDING',
        '#173b40', '#f1dfb9');

      // Upper wall: oversized gilded frame around an original sunset canvas.
      b.box('bronze', 0, 4.79, 0.5, 3.2, 1.28, 0.16);
      b.box(gilt, 0, 4.87, 0.565, 2.98, 1.12, 0.05);
      b.box('#f2e1bc', 0, 4.95, 0.592, 2.8, 0.96, 0.03);
      b.box('#ead8b3', 0, 4.99, 0.61, 2.68, 0.88, 0.025);
      b.quad('#2d6d70', [-1.34, 4.99, 0.628], [1.34, 4.99, 0.628],
        [1.34, 5.32, 0.628], [-1.34, 5.32, 0.628]);
      b.quad('#1a4449', [-1.34, 4.99, 0.63], [0.2, 4.99, 0.63],
        [-0.35, 5.48, 0.63], [-1.34, 5.24, 0.63]);
      b.quad('#215a60', [-0.2, 4.99, 0.632], [1.34, 4.99, 0.632],
        [1.34, 5.34, 0.632], [0.55, 5.58, 0.632]);
      b.quad('#c97b52', [0.48, 4.99, 0.634], [1.34, 4.99, 0.634],
        [1.34, 5.18, 0.634], [0.48, 5.18, 0.634]);
      b.rod('#e2a34d', [-0.38, 5.52, 0.638], [-0.38, 5.52, 0.65], 0.31, 0.31, 16);
      b.rod('#f3e3bd', [-0.38, 5.52, 0.652], [-0.38, 5.52, 0.662], 0.18, 0.18, 12);
      b.quad('#173b3f', [0.2, 4.99, 0.635], [0.36, 4.99, 0.635],
        [0.29, 5.78, 0.635], [0.27, 5.78, 0.635]);
      b.quad('#173b3f', [0.72, 4.99, 0.635], [0.9, 4.99, 0.635],
        [0.82, 5.72, 0.635], [0.8, 5.72, 0.635]);
      for (const [u, y] of [[-1.44, 4.94], [1.44, 4.94], [-1.44, 5.93], [1.44, 5.93]]) {
        b.box('bronze', u, y - 0.13, 0.525, 0.32, 0.26, 0.22);
        b.rod('#edc679', [u, y, 0.635], [u, y, 0.655], 0.11, 0.11, 8);
      }
      b.box('bronze', 0, 6.04, 0.5, 0.78, 0.13, 0.2);
      b.rod('#edc679', [0, 6.14, 0.56], [0, 6.14, 0.62], 0.09, 0.09, 8);
      for (const s of [-1, 1]) {
        b.rod(gilt, [s * 0.35, 6.12, 0.56], [s * 0.62, 6.17, 0.56], 0.04, 0.032, 6);
      }
      // Flanking upper windows and shallow plaster panels.
      for (const s of [-1, 1]) {
        const x = s * 4.4;
        b.box('slate', x, 4.72, 0.47, 0.96, 1.38, 0.14);
        b.box('#24515a', x, 4.82, 0.55, 0.76, 1.18, 0.05);
        b.box('stoneRose', x, 4.66, 0.56, 1.06, 0.09, 0.28);
        b.box('bronze', x, 4.82, 0.585, 0.055, 1.18, 0.04);
        b.box('bronze', x, 5.38, 0.585, 0.76, 0.05, 0.04);
        b.quad('#8db6b3', [x - s * 0.32, 4.87, 0.582], [x - s * 0.22, 4.87, 0.582],
          [x - s * 0.02, 5.95, 0.582], [x - s * 0.12, 5.95, 0.582]);
        b.box('#ccb58e', s * 2.8, 4.75, 0.44, 0.75, 1.34, 0.05);
        b.box('#bda27a', s * 2.8, 4.87, 0.47, 0.55, 1.1, 0.035);
        b.box('stoneRose', s * 2.8, 4.7, 0.48, 0.88, 0.08, 0.12);
        b.box('stoneRose', s * 2.8, 6.02, 0.48, 0.88, 0.08, 0.12);
        b.rod('bronze', [s * 2.8, 5.42, 0.495], [s * 2.8, 5.42, 0.52], 0.12, 0.12, 8);
      }

      // Pavement display: A-frame poster and twisting bronze sculpture.
      b.box('slate', -4.42, 0.06, 1.22, 0.78, 0.09, 0.5);
      b.box(teal, -4.42, 0.15, 1.22, 0.7, 1.02, 0.12);
      b.box(gilt, -4.42, 1.13, 1.22, 0.72, 0.06, 0.14);
      b.sign(-4.42, 0.68, 1.285, 0.6, 0.46, 'نمایشگاه گروهی', 'GROUP EXHIBITION',
        '#efe0bc', ink);

      b.box('stoneRose', 4.55, 0.04, 1.15, 0.84, 0.15, 0.84);
      b.box('ivory', 4.55, 0.19, 1.15, 0.7, 0.82, 0.7);
      b.box('stoneRose', 4.55, 1.01, 1.15, 0.8, 0.1, 0.8);
      b.box('bronze', 4.55, 0.46, 1.51, 0.44, 0.15, 0.025);
      let prev = null;
      for (let i = 0; i <= 32; i++) {
        const t = i * Math.PI * 2 / 32;
        const p = [4.55 + 0.46 * Math.sin(t), 1.69 + 0.55 * Math.cos(t),
          1.15 + 0.2 * Math.sin(2 * t)];
        if (prev) b.rod('bronze', prev, p, 0.058, 0.058, 6);
        prev = p;
      }
      let prevB = null;
      for (let i = 0; i <= 24; i++) {
        const t = i * Math.PI * 2 / 24;
        const p = [4.55 + 0.29 * Math.cos(t), 1.69 + 0.42 * Math.sin(t),
          1.15 + 0.33 * Math.sin(t) + 0.08 * Math.cos(2 * t)];
        if (prevB) b.rod('#d8b065', prevB, p, 0.04, 0.04, 6);
        prevB = p;
      }
      b.ball('jade', 4.55, 1.69, 1.15, 0.17, 0.17, 0.17, 8);
    },
  },
];
