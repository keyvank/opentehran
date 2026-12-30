// 8.00–8.50 km. Mapped walls/bays and landmarks from data/scene.pack via
// target/valiasr/17.txt; business names from data/search.gz near each frame.
// The street displays below are original interpretations, not measured replicas.
const { sin, cos, PI } = Math;

export default [
  {
    // West-side wall at 8012 m; the mapped coal-tar works and boys' vocational
    // school POIs sit just uphill. A science relief, not a factory entrance.
    frame: '17A',
    pin: ['Valiasr · Coal Tar Science Wall', 'ولیعصر · دیوار علمی قطران زغال‌سنگ', 'landmark',
      'Brick, copper and fused hexagons explain the old tar works', 'coal tar qatran zoghalsang naphthalene benzene refinery قطران زغال سنگ پالایش نفتالین بنزن هنرستان آزادی'],
    eye: [1.6, 15.6], aim: [0, 1.5], pitch: 0.19,
    solids: [[0, 0.44, 10.98, 0.88], [-4.1, 0.88, 1.56, 1.34], [4, 0.72, 2.04, 1.14], [0, 0.52, 5.2, 0.36]],
    draw(b) {
      const teal = '#173c40', brass = '#c99852', gold = '#e8b968';
      const trim = '#d6c29b', pale = '#f3e7c7', glass = '#214754';
      // Full 16 m brick elevation: plinth, pierced brick piers and cornices.
      b.box('brick', 0, -0.05, 0.16, 10.9, 15.65, 0.32);
      b.box('umber', 0, -0.04, 0.44, 10.98, 0.76, 0.88);
      b.box('bronze', 0, 0.68, 0.43, 10.98, 0.12, 0.84);
      for (const s of [-1, 1]) {
        const x = s * 5.24;
        b.box('bond', x, 0.76, 0.46, 0.5, 13.75, 0.42);
        b.box(trim, s * 5.22, 5.62, 0.48, 0.54, 0.32, 0.52);
        b.box(trim, s * 5.22, 13.55, 0.48, 0.54, 0.3, 0.54);
      }
      // Lower cornice with brick corbels.
      b.box(trim, 0, 6.18, 0.36, 10.98, 0.36, 0.72);
      for (let i = 0; i < 11; i++)
        b.box('umber', -4.5 + i * 0.9, 5.94, 0.49, 0.28, 0.24, 0.42);
      // Name frieze and main sign.
      b.box(trim, 0, 6.92, 0.34, 9.3, 1.46, 0.64);
      b.box('umber', 0, 8.55, 0.4, 10.98, 0.32, 0.76);
      b.sign(0, 7.65, 0.7, 8.2, 1.05, 'پالایش قطران زغال‌سنگ', 'COAL TAR REFINING', '#123c3f', '#ffe3a0');

      // Three tall steel-framed windows above the frieze.
      for (const u of [-3.35, 0, 3.35]) {
        b.box(glass, u, 9.55, 0.36, 1.85, 3.2, 0.09);
        b.box('#3a6778', u - 0.4, 10.15, 0.42, 0.58, 2.05, 0.04);
        for (const k of [-1, 0, 1]) b.box('bronze', u + k * 0.61, 9.55, 0.43, 0.07, 3.2, 0.08);
        b.box('bronze', u, 11.02, 0.43, 1.85, 0.065, 0.08);
        b.box(trim, u, 9.32, 0.42, 2.5, 0.23, 0.55);
        b.box(trim, u, 12.75, 0.42, 2.5, 0.3, 0.55);
        for (const s of [-1, 1]) b.box(trim, u + s * 1.12, 9.55, 0.4, 0.26, 3.62, 0.47);
        b.box('slate', u, 12.98, 0.48, 0.42, 0.42, 0.42);
      }
      // Upper cornice and stepped parapet.
      b.box('umber', 0, 13.86, 0.4, 10.98, 0.34, 0.76);
      b.box(trim, 0, 14.2, 0.43, 10.98, 0.3, 0.84);
      b.box('brick', 0, 14.5, 0.3, 10.94, 0.94, 0.56);
      b.box('umber', 0, 15.44, 0.4, 10.98, 0.22, 0.74);
      for (const u of [-4.4, -2.2, 0, 2.2, 4.4])
        b.box('umber', u, 15.66, 0.3, 0.55, 0.2, 0.46);

      // Left: fractionating column on its stone pedestal, with ladder and pipe.
      b.box('slate', -4.1, 0, 0.88, 1.56, 0.78, 1.3);
      b.box('bronze', -4.1, 0.7, 0.88, 1.38, 0.14, 1.12);
      b.box('steel', -4.1, 0.46, 1.54, 1.3, 0.06, 0.04);
      b.lathe('bronze', -4.1, 0.88, 0.8, [[0.52, 0], [0.56, 0.2], [0.46, 0.35],
        [0.46, 1.15], [0.57, 1.33], [0.57, 1.58], [0.43, 1.72], [0.43, 3.55],
        [0.54, 3.72], [0.54, 3.96], [0.34, 4.08], [0.34, 5.15], [0.46, 5.3],
        [0.46, 5.48], [0.24, 5.58], [0.24, 5.86], [0, 5.94]], 12);
      b.box('azure', -4.1, 2.08, 1.37, 0.18, 1.05, 0.09);
      for (const y of [2.02, 2.75, 3.36]) b.box('steel', -4.1, y, 1.39, 0.25, 0.055, 0.1);
      b.sign(-4.1, 0.36, 1.55, 1.34, 0.38, 'قطران', 'COAL TAR', '#172e33', '#ffe3a0');
      for (const u of [-3.38, -3.07])
        b.rod('steel', [u, 0.82, 1.18], [u, 5.22, 1.18], 0.03, 0.03, 5);
      for (let i = 0; i < 8; i++) {
        const y = 1.08 + i * 0.54;
        b.rod('steel', [-3.38, y, 1.18], [-3.07, y, 1.18], 0.024, 0.024, 5);
      }
      // Horizontal service pipe and a hand-wheel valve between column and panel.
      b.rod('bronze', [-3.34, 0.52, 0.86], [2.94, 0.52, 0.86], 0.1, 0.1, 8);
      for (const u of [-1.65, 0, 1.65]) b.box('steel', u, 0.4, 0.86, 0.12, 0.24, 0.25);
      b.rod('bronze', [-2.58, 0.52, 0.86], [-2.58, 1.18, 0.86], 0.06, 0.06, 7);
      for (let i = 0; i < 8; i++) {
        const a = i * PI / 4, c = (i + 1) * PI / 4, y = 1.24;
        b.rod('red', [-2.58 + 0.21 * cos(a), y + 0.21 * sin(a), 0.9],
          [-2.58 + 0.21 * cos(c), y + 0.21 * sin(c), 0.9], 0.035, 0.035, 5);
      }
      for (const a of [0, PI / 4, PI / 2, 3 * PI / 4]) {
        b.rod('red', [-2.58, 1.24, 0.9],
          [-2.58 + 0.2 * cos(a), 1.24 + 0.2 * sin(a), 0.9], 0.022, 0.022, 5);
        b.rod('red', [-2.58, 1.24, 0.9],
          [-2.58 - 0.2 * cos(a), 1.24 - 0.2 * sin(a), 0.9], 0.022, 0.022, 5);
      }
      b.box('bronze', -2.58, 1.16, 0.9, 0.12, 0.16, 0.18);

      // Centre: naphthalene relief on a framed enamel panel.
      b.box(teal, 0, 1.02, 0.38, 4.56, 4.96, 0.16);
      for (const s of [-1, 1]) {
        b.box('bronze', s * 2.3, 1.02, 0.42, 0.15, 4.96, 0.22);
        b.box('bronze', s * 2.3, 1.02, 0.42, 0.05, 4.96, 0.24);
      }
      b.box('bronze', 0, 0.97, 0.42, 4.75, 0.14, 0.22);
      b.box('bronze', 0, 5.88, 0.42, 4.75, 0.14, 0.22);
      const R = 1.08, cx = 0.935, cy = 4.12, mz = 0.58;
      for (let ring = 0; ring < 2; ring++) {
        const ox = ring ? cx : -cx;
        for (let i = 0; i < 6; i++) {
          if (ring && i === 2) continue;
          const a = (30 + 60 * i) * PI / 180, c = (30 + 60 * (i + 1)) * PI / 180;
          const p = [ox + R * cos(a), cy + R * sin(a), mz];
          const q = [ox + R * cos(c), cy + R * sin(c), mz];
          b.rod(gold, p, q, 0.072, 0.072, 6);
          if (i % 2 === 0 && !(ring && i === 2)) {
            const s = 0.7;
            b.rod(pale, [ox + R * s * cos(a), cy + R * s * sin(a), mz + 0.01],
              [ox + R * s * cos(c), cy + R * s * sin(c), mz + 0.01], 0.038, 0.038, 5);
          }
          if (!ring || (i !== 2 && i !== 3)) {
            b.ball(gold, ox + R * cos(a), cy + R * sin(a), mz + 0.012, 0.155, 0.155, 0.11, 6);
          }
        }
      }
      b.sign(0, 2.03, mz + 0.04, 2.72, 0.64, 'نفتالین', 'NAPHTHALENE', '#0d2a2e', '#ffe6a6');

      // Right: bronze-and-glass specimen cabinet with tar drop and benzene label.
      b.box('slate', 4, 0, 0.72, 2.02, 0.86, 1.1);
      b.box('bronze', 4, 0.7, 0.72, 1.88, 0.16, 1.02);
      b.box('umber', 4, 0.86, 0.6, 1.9, 4.55, 0.86);
      b.box('#14363a', 4, 1.2, 1.045, 1.5, 3.88, 0.03);
      for (const s of [-1, 1]) b.box('bronze', 4 + s * 0.83, 1.16, 1.07, 0.14, 4.06, 0.09);
      b.box('bronze', 4, 1.13, 1.07, 1.8, 0.13, 0.09);
      b.box('bronze', 4, 5.13, 1.07, 1.8, 0.13, 0.09);
      const liquids = ['honey', 'azure', 'jade', 'lemon'];
      for (let j = 0; j < 4; j++) {
        const sy = 1.29 + j * 0.82;
        b.box('bronze', 4, sy - 0.07, 1.09, 1.54, 0.07, 0.27);
        for (let k = -1; k <= 1; k++) {
          if (j === 3 && k === 0) continue;
          const u = 4 + k * 0.46, h = 0.35 + ((j * 3 + k + 5) % 3) * 0.07;
          b.lathe(liquids[(j + k + 6) % 4], u, 1.12, sy,
            [[0.1, 0], [0.12, 0.1], [0.09, h * 0.65], [0.042, h * 0.8],
              [0.042, h], [0, h + 0.02]], 6);
          b.box('ivory', u, sy + h * 0.42, 1.245, 0.18, 0.11, 0.02);
        }
      }
      b.ball('#17181e', 4, 4.46, 1.12, 0.24, 0.33, 0.17, 8);
      b.ball(gold, 4, 2.98, 1.12, 0.12, 0.13, 0.08, 6);
      b.sign(4, 5.68, 1.14, 1.72, 0.46, 'بنزن', 'BENZENE', '#102f33', '#ffe3a0');
    },
  },
  {
    // East-side tower bay at 8057 m; Saman Travel (سامان پرواز) is mapped at
    // 8070 m / 15E. The agency interior, flight board and tower skin are original.
    frame: '17B',
    pin: ['Valiasr · Saman Travel Window', 'ولیعصر · ویترین سامان پرواز', 'shop',
      'A model airliner and three departure rows in a stone tower bay', 'Saman Travel Saman Parvaz پرواز سامان خدمات مسافرت هوایی آژانس هواپیمایی دبی استانبول مشهد'],
    eye: [1.5, 11.8], aim: [0, 2.5], pitch: 0.16,
    solids: [[0, 0.46, 11.96, 0.92], [-1.32, 0.8, 0.52, 0.92], [1.32, 0.8, 0.52, 0.92], [0, 0.88, 2.7, 1.15]],
    draw(b) {
      const tan = '#d8c7a5', darkTan = '#bca680', deep = '#112d35', glass = '#28505e';
      const gold = '#d2a45a', cream = '#fff0cc';
      // 50 m tower slice with shallow, layered stone skin.
      b.box(tan, 0, -0.04, 0.16, 11.9, 49.5, 0.32);
      for (const s of [-1, 1]) {
        const u = s * 5.66;
        b.box(darkTan, u, -0.04, 0.43, 0.64, 49.55, 0.86);
        b.box(gold, u, 0.6, 0.885, 0.09, 48.8, 0.05);
        b.box(darkTan, u, 48.85, 0.48, 0.64, 0.58, 0.92);
      }
      b.box('slate', 0, -0.04, 0.42, 11.95, 0.62, 0.84);
      b.box('bronze', 0, 0.54, 0.44, 11.96, 0.08, 0.88);

      // Ground-floor storefront: deep glass recess behind a stone portal.
      b.box(deep, 0, 0.58, 0.36, 10.7, 3.55, 0.16);
      b.box(darkTan, 0, 4.05, 0.56, 11.15, 0.86, 0.78);
      b.box(gold, 0, 4.05, 0.955, 11.16, 0.06, 0.04);
      b.box(gold, 0, 4.86, 0.955, 11.16, 0.05, 0.04);
      b.box('bronze', 0, 4.91, 0.48, 10.85, 0.15, 0.72);
      b.sign(0, 4.48, 0.975, 7.3, 0.68, 'سامان پرواز', 'SAMAN TRAVEL', '#114a55', cream);

      for (const s of [-1, 1]) {
        const u = s * 3.45;
        // Outer frames and sills.
        b.box('slate', u - 1.78, 0.8, 0.56, 0.14, 3.06, 0.5);
        b.box('slate', u + 1.78, 0.8, 0.56, 0.14, 3.06, 0.5);
        b.box('slate', u, 3.8, 0.56, 3.7, 0.15, 0.5);
        b.box('bronze', u, 0.62, 0.6, 3.86, 0.22, 0.66);
        b.box('steel', u, 0.82, 0.56, 0.055, 3.0, 0.08);
        b.box('steel', u, 2.32, 0.56, 3.46, 0.045, 0.08);
        b.box(gold, u, 0.84, 0.6, 3.42, 0.04, 0.05);
      }

      // Left vitrine: suspended airliner, clouds and window reflections.
      for (const [u, y, r, h] of [[-4.25, 2.05, 0.48, 0.18], [-3.7, 2.18, 0.35, 0.16], [-2.7, 1.72, 0.32, 0.12]])
        b.ball('#cfe7e8', u, y, 0.5, r, h, 0.07, 8);
      b.rod('ivory', [-4.85, 2.92, 0.8], [-2.05, 2.92, 0.8], 0.11, 0.075, 8);
      b.rod('red', [-2.16, 2.92, 0.8], [-1.96, 2.92, 0.8], 0.088, 0.03, 8);
      b.box('slate', -2.48, 2.98, 0.8, 0.34, 0.075, 0.17);
      b.box('white', -3.5, 2.86, 0.98, 0.64, 0.065, 0.56);
      b.box('white', -3.68, 2.855, 1.2, 0.32, 0.06, 0.24);
      b.box('white', -4.55, 2.86, 1.0, 0.34, 0.055, 0.32);
      b.box('red', -4.55, 2.92, 0.8, 0.62, 0.5, 0.075);
      b.box(gold, -4.55, 3.24, 0.8, 0.42, 0.09, 0.085);
      b.rod('steel', [-3.8, 2.77, 1.0], [-3.12, 2.77, 1.0], 0.09, 0.075, 6);
      for (const u of [-4.25, -2.75])
        b.rod('steel', [u, 3.79, 0.8], [u, 2.99, 0.8], 0.012, 0.012, 4);
      b.rod('steel', [-3.48, 3.79, 1.0], [-3.48, 2.94, 1.0], 0.012, 0.012, 4);
      b.sign(-3.45, 3.72, 0.63, 2.35, 0.34, 'خدمات مسافرت هوایی', 'AIR TRAVEL SERVICES', '#143b43', '#ffe6aa');

      // Right vitrine: departures board over a brass-ringed globe.
      b.box('slate', 3.45, 2.3, 0.5, 3.25, 1.55, 0.12);
      b.box('bronze', 3.45, 3.78, 0.56, 3.28, 0.08, 0.05);
      b.box(gold, 3.45, 2.24, 0.57, 3.28, 0.06, 0.05);
      b.sign(3.45, 3.4, 0.58, 2.95, 0.31, 'تهران — دبی', 'TEHRAN — DUBAI', '#0d242b', '#ffe7a6');
      b.sign(3.45, 3.0, 0.58, 2.95, 0.31, 'تهران — استانبول', 'TEHRAN — ISTANBUL', '#0d242b', '#ffe7a6');
      b.sign(3.45, 2.6, 0.58, 2.95, 0.31, 'تهران — مشهد', 'TEHRAN — MASHAD', '#0d242b', '#ffe7a6');
      b.box('umber', 3.45, 0.78, 0.74, 2.95, 0.25, 0.55);
      b.rod('bronze', [3.45, 1.03, 0.78], [3.45, 1.22, 0.78], 0.055, 0.045, 7);
      b.ball('azure', 3.45, 1.58, 0.78, 0.42, 0.42, 0.42, 10);
      for (let i = 0; i < 10; i++) {
        const a = i * PI / 5, c = (i + 1) * PI / 5;
        b.rod(gold, [3.45 + 0.47 * cos(a), 1.58 + 0.47 * sin(a), 0.78],
          [3.45 + 0.47 * cos(c), 1.58 + 0.47 * sin(c), 0.78], 0.022, 0.022, 4);
      }
      b.rod(gold, [3.45, 1.12, 0.78], [3.45, 1.22, 0.78], 0.035, 0.035, 5);
      b.box('honey', 2.25, 1.04, 0.72, 0.42, 0.11, 0.28);
      b.box('plum', 2.25, 1.15, 0.72, 0.42, 0.1, 0.28);
      b.box('orange', 4.66, 1.04, 0.72, 0.38, 0.14, 0.26);

      // Portal: jambs, keystone caps and shallow step.
      for (const s of [-1, 1]) {
        b.box(darkTan, s * 1.32, 0, 0.8, 0.5, 4.05, 0.9);
        b.box('bronze', s * 1.32, 3.78, 0.82, 0.58, 0.2, 0.98);
        b.box(gold, s * 1.32, 0.58, 1.27, 0.54, 0.08, 0.04);
      }
      b.box('bronze', 0, 3.98, 0.96, 3.25, 0.18, 0.42);
      // Double glass doors and transom.
      for (const s of [-1, 1]) {
        b.box('#2e6370', s * 0.52, 0.18, 0.58, 0.98, 3.25, 0.08);
        b.box('bronze', s * 0.52, 0.18, 0.64, 0.9, 0.3, 0.06);
        b.box('steel', s * 0.15, 0.6, 0.69, 0.16, 2.18, 0.04);
        b.rod('steel', [s * 0.2, 1.12, 0.71], [s * 0.2, 2.15, 0.71], 0.035, 0.035, 6);
      }
      b.box('#3b7480', 0, 3.5, 0.58, 2.15, 0.44, 0.08);
      b.box('slate', 0, 0.14, 0.6, 0.12, 3.34, 0.14);
      for (const s of [-1, 1]) b.box('slate', s * 1.04, 0.14, 0.6, 0.12, 3.38, 0.14);
      b.box('slate', 0, 3.42, 0.6, 2.3, 0.12, 0.14);
      b.box(gold, 0, 3.62, 0.665, 2.0, 0.07, 0.03);
      b.box('porcelain', 0, -0.04, 0.88, 2.7, 0.2, 1.15);
      b.box(gold, 0, 0.13, 1.45, 2.75, 0.045, 0.05);

      // Upper 16 storeys: repeated glazing and stone spandrels between fins.
      for (let i = 0; i < 16; i++) {
        const y = 5.4 + i * 2.75;
        b.box(glass, 0, y, 0.3, 10.55, 1.55, 0.22);
        b.box('#3a6578', -3.8 + (i % 3) * 1.4, y + 0.28, 0.42, 0.85, 0.96, 0.03);
        b.box(darkTan, 0, y + 1.5, 0.38, 10.65, 0.48, 0.58);
        b.box('bronze', 0, y - 0.1, 0.38, 10.62, 0.1, 0.52);
      }
      for (const u of [-5.1, -2.55, 0, 2.55, 5.1])
        b.box('#c2ad87', u, 5.3, 0.43, 0.16, 43.5, 0.52);
      b.box(darkTan, 0, 48.85, 0.42, 11.95, 0.58, 0.84);
      b.box(gold, 0, 49.36, 0.44, 11.96, 0.08, 0.86);
    },
  },
  {
    // East-side wall at 8175 m, nearest the mapped eye hospital and Noor pharmacy
    // around 8216–8220 m. The eye relief and clinic front are an original design.
    frame: '17F',
    pin: ['Valiasr · Noor Eye Hospital', 'ولیعصر · بیمارستان چشم‌پزشکی نور', 'landmark',
      'A giant stone-and-glass eye watches over the Niayesh clinic entrance', 'Noor Eye Hospital Niayesh ophthalmology optometry بیمارستان چشم پزشکی نور نیایش بینایی سنجی چشم پزشکی داروخانه نور'],
    eye: [1.8, 17.5], aim: [0, 3], pitch: 0.17,
    solids: [[0, 0.44, 19.8, 0.88], [-3.55, 3.7, 0.56, 0.56], [3.55, 3.7, 0.56, 0.56], [0, 0.8, 4.6, 1.3]],
    draw(b) {
      const shell = '#d9cdb6', trim = '#f0e7d2', cool = '#c7b89f', teal = '#1a7b80';
      const glass = '#2b5868', dark = '#243744', glow = '#ffe6ae', gold = '#d2aa5e';
      // 22 m facade with side piers and layered cornice.
      b.box(shell, 0, -0.05, 0.2, 19.8, 21.65, 0.4);
      b.box('slate', 0, -0.04, 0.42, 19.9, 0.72, 0.84);
      b.box(trim, 0, 0.62, 0.48, 19.9, 0.16, 0.92);
      for (const s of [-1, 1]) {
        const u = s * 9.25;
        b.box(trim, u, 0.68, 0.62, 1.2, 20.4, 1.24);
        b.box(teal, u, 2.0, 1.26, 0.52, 18.5, 0.1);
        b.box('goldLight', u, 1.0, 1.32, 0.06, 19.5, 0.04);
        b.box('slate', u, 0, 0.85, 1.42, 0.7, 1.3);
      }

      // Central lobby, double doors and transom.
      b.box(glass, 0, 0.18, 0.44, 6.6, 3.95, 0.16);
      b.box(dark, 0, 3.92, 0.56, 6.84, 0.18, 0.34);
      for (const s of [-1, 1]) b.box(dark, s * 3.36, 0.15, 0.56, 0.16, 3.85, 0.34);
      for (const s of [-1, 1]) {
        b.box('#3b7285', s * 0.52, 0.16, 0.58, 0.96, 3.18, 0.08);
        b.box('bronze', s * 0.52, 0.16, 0.64, 0.84, 0.32, 0.05);
        b.rod('steel', [s * 0.17, 1.12, 0.66], [s * 0.17, 2.18, 0.66], 0.035, 0.035, 6);
      }
      b.box(dark, 0, 0.15, 0.6, 0.11, 3.24, 0.14);
      for (const s of [-1, 1]) b.box(dark, s * 1.03, 0.15, 0.6, 0.12, 3.3, 0.14);
      b.box('#3b7285', 0, 3.44, 0.58, 2.0, 0.42, 0.08);
      b.box(dark, 0, 3.36, 0.6, 2.16, 0.1, 0.14);
      for (const u of [-2.15, 2.15]) b.box(dark, u, 0.16, 0.6, 0.08, 3.55, 0.12);
      b.box('slate', 0, 2.55, 0.59, 6.48, 0.075, 0.13);
      // Shallow entrance landing.
      b.box('porcelain', 0, -0.04, 0.8, 4.6, 0.2, 1.3);
      b.box(teal, 0, 0.13, 1.43, 4.6, 0.05, 0.05);

      // Projecting canopy on two stone columns with a continuous light line.
      b.box(trim, 0, 4.14, 2.4, 7.92, 0.26, 4.2);
      b.box(teal, 0, 4.12, 4.43, 7.96, 0.3, 0.16);
      b.box('fluorescent', 0, 4.08, 2.4, 4.8, 0.035, 0.2);
      b.box('goldLight', 0, 4.12, 4.505, 6.9, 0.065, 0.045);
      for (const s of [-1, 1]) {
        const u = s * 3.55;
        b.box(trim, u, 0, 3.7, 0.46, 4.14, 0.46);
        b.box('slate', u, 0, 3.7, 0.6, 0.46, 0.6);
        b.box('slate', u, 3.98, 3.7, 0.62, 0.16, 0.62);
        b.box('goldLight', u, 1.2, 3.95, 0.08, 1.25, 0.04);
      }
      // Main sign frieze.
      b.box(teal, 0, 4.48, 0.44, 8.8, 1.35, 0.34);
      b.box(trim, 0, 4.48, 0.46, 8.94, 0.1, 0.4);
      b.box(trim, 0, 5.73, 0.46, 8.94, 0.1, 0.4);
      b.sign(0, 5.12, 0.64, 8.3, 1.1, 'بیمارستان چشم‌پزشکی نور', 'NOOR EYE HOSPITAL', '#134c55', '#fff2cf');

      // Side clinic windows: optometry chart left, reception counter right.
      for (const s of [-1, 1]) {
        const u = s * 6.55;
        b.box('#285363', u, 1.42, 0.58, 3.42, 2.2, 0.16);
        b.box(dark, u, 3.65, 0.66, 3.85, 0.22, 0.44);
        b.box(dark, u, 1.22, 0.66, 3.92, 0.16, 0.52);
        for (const k of [-1, 1]) b.box(dark, u + k * 1.82, 1.3, 0.66, 0.2, 2.42, 0.44);
        b.box('bronze', u, 1.42, 0.68, 0.06, 2.2, 0.05);
        b.box('bronze', u, 2.75, 0.68, 3.42, 0.05, 0.05);
        // Raised sign panel above each window.
        b.box(dark, u, 3.92, 0.55, 3.35, 0.68, 0.3);
        b.box(trim, u, 4.58, 0.55, 3.42, 0.08, 0.36);
      }
      // Left window: illuminated eye chart and a lens rack.
      b.box('ivory', -6.55, 2.25, 0.7, 1.15, 1.25, 0.06);
      const rows = [[-0.38, 0.22], [-0.38, 0.17], [-0.38, 0.13], [-0.38, 0.1]];
      for (let r = 0; r < 4; r++) {
        const [off, w] = rows[r], y = 3.25 - r * 0.25;
        b.box('slate', -6.55 + off, y - w * 0.5, 0.74, w, w * 0.45, 0.02);
        b.box('slate', -6.55 + off - w * 0.35, y - w * 0.5, 0.74, w * 0.35, w, 0.02);
        b.box('slate', -6.55 + off, y + w * 0.35, 0.74, w, w * 0.32, 0.02);
        b.box('slate', -6.55 + off, y - w * 0.15, 0.74, w, w * 0.32, 0.02);
        for (let k = 1; k <= 2; k++) {
          b.box('slate', -6.55 + off - k * w * 0.8, y - w * 0.3, 0.74, w * 0.5, w * 0.5, 0.02);
        }
      }
      b.box('bronze', -5.25, 1.8, 0.7, 0.62, 0.1, 0.22);
      for (let i = 0; i < 4; i++) {
        b.rod(gold, [-5.48 + i * 0.15, 1.95, 0.72], [-5.48 + i * 0.15, 2.25, 0.72], 0.095, 0.095, 8);
        b.rod('azure', [-5.48 + i * 0.15, 2.1, 0.725], [-5.48 + i * 0.15, 2.1, 0.735], 0.068, 0.068, 8);
      }
      // Right window: reception counter, monitor, queue strip and pendant light.
      b.box('earth', 6.55, 1.45, 0.7, 2.65, 0.76, 0.22);
      b.box(trim, 6.55, 2.21, 0.72, 2.78, 0.07, 0.28);
      b.box('slate', 6.0, 2.42, 0.7, 0.62, 0.4, 0.08);
      b.box('#bfe3df', 6.0, 2.48, 0.75, 0.5, 0.28, 0.025);
      b.box('slate', 7.18, 2.78, 0.69, 0.86, 0.34, 0.06);
      b.box('goldLight', 7.02, 2.91, 0.72, 0.38, 0.08, 0.02);
      b.box('goldLight', 7.34, 2.91, 0.72, 0.09, 0.08, 0.02);
      b.box('goldLight', 6.55, 3.4, 0.7, 2.85, 0.06, 0.09);
      b.sign(-6.55, 4.26, 0.72, 2.95, 0.52, 'بینایی‌سنجی', 'OPTOMETRY', '#143d46', glow);
      b.sign(6.55, 4.26, 0.72, 2.95, 0.52, 'پذیرش', 'RECEPTION', '#143d46', glow);
      b.sign(0, 3.72, 0.67, 1.72, 0.31, 'ورود', 'ENTRANCE', '#143d46', glow);

      // The giant eye: ivory lids, flattened teal iris, dark pupil and glint.
      const ix = 0, iy = 9.2, iz = 0.62;
      for (let i = 0; i < 12; i++) {
        const x1 = -3.6 + i * 0.6, x2 = x1 + 0.6;
        const c1 = cos((x1 / 3.6) * PI / 2), c2 = cos((x2 / 3.6) * PI / 2);
        const yu1 = iy + 1.55 * Math.pow(Math.max(0, c1), 1.4);
        const yu2 = iy + 1.55 * Math.pow(Math.max(0, c2), 1.4);
        const yl1 = iy - 1.05 * Math.pow(Math.max(0, c1), 1.4);
        const yl2 = iy - 1.05 * Math.pow(Math.max(0, c2), 1.4);
        b.rod('ivory', [x1, yu1, 0.78], [x2, yu2, 0.78], 0.125, 0.125, 6);
        b.rod('ivory', [x1, yl1, 0.78], [x2, yl2, 0.78], 0.125, 0.125, 6);
        b.rod(gold, [x1 * 0.94, yu1 + 0.13, 0.72], [x2 * 0.94, yu2 + 0.13, 0.72], 0.045, 0.045, 5);
      }
      b.ball(teal, ix, iy, iz, 0.92, 0.92, 0.28, 14);
      for (let i = 0; i < 18; i++) {
        const a = i * PI / 9, c = (i + 1) * PI / 9;
        b.rod(gold, [ix + 0.96 * cos(a), iy + 0.96 * sin(a), 0.91],
          [ix + 0.96 * cos(c), iy + 0.96 * sin(c), 0.91], 0.055, 0.055, 5);
      }
      for (let i = 0; i < 12; i++) {
        const a = i * PI / 6, c = (i + 1) * PI / 6;
        b.rod('#17424d', [ix + 0.63 * cos(a), iy + 0.63 * sin(a), 0.93],
          [ix + 0.63 * cos(c), iy + 0.63 * sin(c), 0.93], 0.038, 0.038, 5);
      }
      b.ball('#0e1b24', ix, iy, 0.93, 0.36, 0.36, 0.11, 12);
      b.ball('white', ix - 0.11, iy + 0.2, 1.02, 0.1, 0.1, 0.055, 6);
      b.sign(0, 6.56, 0.62, 4.25, 0.68, 'چشم‌پزشکی', 'OPHTHALMOLOGY', '#1b5964', '#f7e7ba');

      // String courses and three rows of framed upper windows.
      for (const y of [11.7, 14.05, 17.05, 20.05])
        b.box(trim, 0, y, 0.44, 19.86, 0.2, 0.72);
      for (let r = 0; r < 3; r++) {
        const y = 12.25 + r * 3.0;
        for (const u of [-7.1, -3.55, 0, 3.55, 7.1]) {
          b.box(glass, u, y, 0.46, 2.45, 1.65, 0.12);
          b.box('#3d7385', u - 0.55, y + 0.25, 0.53, 0.82, 0.95, 0.025);
          b.box(trim, u, y + 1.65, 0.5, 2.72, 0.16, 0.48);
          for (const s of [-1, 1]) b.box(trim, u + s * 1.29, y, 0.5, 0.14, 1.65, 0.46);
          b.box('bronze', u, y, 0.55, 0.055, 1.65, 0.06);
          b.box('bronze', u, y + 0.78, 0.55, 2.45, 0.05, 0.06);
          b.box(cool, u, y - 0.14, 0.54, 2.68, 0.14, 0.58);
        }
      }
      // Roof cornice and teal cap.
      b.box(cool, 0, 20.54, 0.44, 20.0, 0.42, 0.88);
      b.box(trim, 0, 20.96, 0.46, 19.94, 0.22, 0.92);
      b.box('slate', 0, 21.18, 0.44, 19.88, 0.34, 0.86);
      b.box(teal, 0, 21.5, 0.44, 19.88, 0.08, 0.88);
    },
  },
  {
    // East-side wall at 8407 m by the mapped Bank Melli Iran POI (8405 m / 26E).
    // A limestone banking portal with faience frieze and bronze grille; original design.
    frame: '17N',
    pin: ['Valiasr · Bank Melli Portal', 'ولیعصر · سردر بانک ملی', 'landmark',
      'A tall faience frieze and bronze rosette frame the banking-hall entrance', 'Bank Melli Iran Niayesh banking hall bank بانک ملی ایران نیایش خدمات بانکی تأسیس ۱۳۰۷'],
    eye: [1.8, 17.5], aim: [0, 3.2], pitch: 0.16,
    solids: [[0, 0.46, 19.8, 0.92], [-3.4, 0.85, 1.34, 1.0], [3.4, 0.85, 1.34, 1.0]],
    draw(b) {
      const shell = '#cfc2a8', trim = '#e9dfc8', old = '#b7a481', bronze = '#6f552f';
      const gold = '#cf9d45', deep = '#12353b', glass = '#1a3d45';
      // 19 m stone block.
      b.box(shell, 0, -0.05, 0.2, 19.8, 18.6, 0.4);
      b.box('slate', 0, -0.04, 0.44, 19.84, 0.72, 0.88);
      b.box(trim, 0, 0.62, 0.48, 19.9, 0.16, 0.92);

      // Edge pilasters.
      for (const s of [-1, 1]) {
        b.box(old, s * 9.55, 0.68, 0.55, 0.64, 17.1, 0.74);
        b.box(trim, s * 9.55, 0.68, 0.58, 0.72, 0.18, 0.84);
        b.box(trim, s * 9.55, 17.62, 0.58, 0.72, 0.16, 0.84);
      }

      // Recessed portal with bronze doors and gridded transom.
      b.box(deep, 0, 0.68, 0.42, 5.5, 8.7, 0.12);
      for (const s of [-1, 1]) {
        const u = s * 3.4;
        b.box(old, u, 0.64, 0.85, 1.3, 8.06, 0.95);
        b.box('#a99574', u, 1.2, 1.33, 0.74, 7.4, 0.03);
        for (const k of [-0.24, 0, 0.24])
          b.box(trim, u + k, 1.4, 1.35, 0.1, 7.0, 0.04);
        b.box(trim, u, 8.68, 0.86, 1.5, 0.32, 1.1);
        b.box(trim, u, 9.0, 0.88, 1.68, 0.45, 1.16);
      }
      // Lintel and name frieze.
      b.box(old, 0, 9.42, 0.84, 8.2, 0.98, 1.02);
      b.box(trim, 0, 10.4, 0.88, 8.52, 0.22, 1.16);
      b.box(old, 0, 10.62, 0.82, 7.9, 0.32, 1.04);
      b.sign(0, 9.91, 1.38, 7.2, 0.78, 'بانک ملی ایران', 'BANK MELLI IRAN', '#123c3a', '#ffe4a4');

      // Double bronze doors with raised panels and long pulls.
      for (const s of [-1, 1]) {
        const u = s * 0.74;
        b.box('bronze', u, 0.82, 0.52, 1.42, 4.5, 0.14);
        for (let j = 0; j < 3; j++) {
          b.box('#b1834d', u, 1.05 + j * 1.35, 0.6, 0.92, 1.02, 0.05);
          b.box('bronze', u, 1.16 + j * 1.35, 0.625, 0.72, 0.8, 0.03);
          b.box(gold, u, 1.5 + j * 1.35, 0.645, 0.34, 0.1, 0.025);
        }
        b.rod(gold, [s * 0.2, 2.2, 0.67], [s * 0.2, 3.35, 0.67], 0.045, 0.045, 6);
        b.rod(gold, [s * 0.2, 2.2, 0.67], [s * 0.2, 2.28, 0.67], 0.07, 0.07, 6);
      }
      b.box('bronze', 0, 0.82, 0.6, 0.14, 4.5, 0.14);
      b.box('bronze', 0, 5.35, 0.58, 3.15, 0.22, 0.28);
      for (const s of [-1, 1]) b.box('bronze', s * 1.56, 0.8, 0.58, 0.22, 4.8, 0.28);

      // Transom grille: verticals, transoms and a gilt rosette.
      b.box('#173c43', 0, 5.57, 0.45, 5.25, 3.55, 0.12);
      for (const u of [-2.1, -1.05, 0, 1.05, 2.1])
        b.rod('bronze', [u, 5.6, 0.58], [u, 9.08, 0.58], 0.04, 0.04, 5);
      for (const y of [6.7, 7.35, 8.0])
        b.rod('bronze', [-2.15, y, 0.58], [2.15, y, 0.58], 0.035, 0.035, 5);
      for (let i = 0; i < 12; i++) {
        const a = i * PI / 6, c = (i + 1) * PI / 6;
        b.rod(gold, [0.62 * cos(a), 7.35 + 0.62 * sin(a), 0.62],
          [0.62 * cos(c), 7.35 + 0.62 * sin(c), 0.62], 0.045, 0.045, 5);
      }
      for (let i = 0; i < 8; i++) {
        const a = i * PI / 4, c = (i + 1) * PI / 4;
        b.rod(gold, [0.3 * cos(a), 7.35 + 0.3 * sin(a), 0.62],
          [0.3 * cos(c), 7.35 + 0.3 * sin(c), 0.62], 0.035, 0.035, 5);
      }
      b.ball(gold, 0, 7.35, 0.66, 0.12, 0.12, 0.08, 6);

      // Wing windows with bronze grilles and warm interior strips.
      for (const s of [-1, 1]) {
        const u = s * 6.7;
        b.box(glass, u, 1.32, 0.5, 3.35, 3.0, 0.18);
        b.box('goldLight', u, 3.95, 0.62, 2.9, 0.07, 0.06);
        b.box('#b98e54', u, 2.28, 0.64, 2.8, 0.12, 0.08);
        b.box('#b98e54', u - 0.9, 2.42, 0.64, 0.55, 0.34, 0.07);
        b.box('slate', u, 4.3, 0.58, 3.75, 0.24, 0.54);
        b.box('slate', u, 1.08, 0.62, 3.86, 0.24, 0.64);
        b.box('slate', u - 1.8, 1.32, 0.58, 0.22, 3.0, 0.54);
        b.box('slate', u + 1.8, 1.32, 0.58, 0.22, 3.0, 0.54);
        for (const k of [-1.2, -0.6, 0, 0.6, 1.2])
          b.rod('bronze', [u + k, 1.45, 0.68], [u + k, 4.18, 0.68], 0.038, 0.038, 5);
        for (const y of [2.35, 3.35])
          b.rod('bronze', [u - 1.62, y, 0.68], [u + 1.62, y, 0.68], 0.04, 0.04, 5);
        b.box('slate', u, 4.74, 0.56, 3.5, 0.76, 0.42);
        b.box(trim, u, 5.5, 0.56, 3.58, 0.08, 0.48);
      }
      b.sign(-6.7, 5.12, 0.79, 3.1, 0.56, 'خدمات بانکی', 'BANKING SERVICES', '#123c3a', '#ffe4a4');
      b.sign(6.7, 5.12, 0.79, 3.1, 0.56, 'تأسیس ۱۳۰۷', 'FOUNDED 1928', '#123c3a', '#ffe4a4');

      // Glazed faience frieze across both wings with gold rosettes.
      for (const s of [-1, 1]) {
        const c = s * 6.9;
        b.box('faience', c, 6.15, 0.42, 5.7, 0.62, 0.46);
        b.box(trim, c, 6.05, 0.42, 5.76, 0.1, 0.52);
        b.box(trim, c, 6.77, 0.42, 5.76, 0.1, 0.52);
        for (const k of [5.25, 6.25, 7.25, 8.25, 9.1])
          b.box(gold, s * k, 6.37, 0.66, 0.18, 0.18, 0.035);
      }

      // Upper wing windows, two rows of two bays each.
      for (const s of [-1, 1]) for (const uu of [5.55, 7.95]) for (let r = 0; r < 2; r++) {
        const u = s * uu, y = r ? 12.3 : 7.45, w = 1.72, h = 2.65;
        b.box('#23444d', u, y, 0.48, w, h, 0.14);
        b.box('#3f6d78', u - 0.3, y + 0.4, 0.56, 0.38, h - 0.9, 0.025);
        b.box(trim, u, y + h, 0.52, w + 0.28, 0.18, 0.46);
        b.box(trim, u, y - 0.16, 0.56, w + 0.34, 0.18, 0.6);
        b.box(trim, u - w / 2 - 0.07, y, 0.52, 0.15, h, 0.46);
        b.box(trim, u + w / 2 + 0.07, y, 0.52, 0.15, h, 0.46);
        b.box('bronze', u, y, 0.57, 0.055, h, 0.06);
        b.box('bronze', u, y + h * 0.62, 0.57, w, 0.05, 0.06);
        b.box('bronze', u, y + h + 0.18, 0.6, 0.3, 0.13, 0.12);
      }

      // Faience panel and bronze rosette over the portal.
      b.box('faience', 0, 11.22, 0.44, 5.4, 3.92, 0.3);
      b.box(trim, 0, 11.14, 0.46, 5.56, 0.14, 0.4);
      b.box(trim, 0, 15.14, 0.46, 5.56, 0.14, 0.4);
      for (const s of [-1, 1]) b.box(trim, s * 2.66, 11.22, 0.46, 0.14, 3.92, 0.4);
      for (let i = 0; i < 16; i++) {
        const a = i * PI / 8, c = (i + 1) * PI / 8;
        b.rod(gold, [1.25 * cos(a), 13.18 + 1.25 * sin(a), 0.8],
          [1.25 * cos(c), 13.18 + 1.25 * sin(c), 0.8], 0.055, 0.055, 5);
      }
      for (let i = 0; i < 12; i++) {
        const a = i * PI / 6, c = (i + 1) * PI / 6;
        b.rod('goldLight', [0.56 * cos(a), 13.18 + 0.56 * sin(a), 0.82],
          [0.56 * cos(c), 13.18 + 0.56 * sin(c), 0.82], 0.05, 0.05, 5);
      }
      for (let i = 0; i < 8; i++) {
        const a = i * PI / 4;
        b.rod(gold, [0.6 * cos(a), 13.18 + 0.6 * sin(a), 0.8],
          [1.2 * cos(a), 13.18 + 1.2 * sin(a), 0.8], 0.035, 0.035, 5);
      }
      b.ball('goldLight', 0, 13.18, 0.84, 0.22, 0.22, 0.1, 8);

      // Hanging wall lanterns beside the portal.
      for (const s of [-1, 1]) {
        const u = s * 4.45;
        b.rod('bronze', [u, 5.78, 0.45], [u, 5.78, 1.1], 0.045, 0.045, 5);
        b.rod('bronze', [u, 5.78, 1.1], [u, 5.58, 1.1], 0.026, 0.026, 5);
        b.box('goldLight', u, 5.08, 1.1, 0.18, 0.42, 0.18);
        b.box('bronze', u, 5.0, 1.1, 0.3, 0.08, 0.3);
        b.box('bronze', u, 5.5, 1.1, 0.3, 0.08, 0.3);
        for (const k of [-1, 1]) b.box('bronze', u + k * 0.13, 5.08, 1.1, 0.035, 0.42, 0.035);
      }

      // Main cornice, attic faience panels and crenellated parapet.
      b.box(trim, 0, 15.28, 0.52, 19.9, 0.38, 0.98);
      b.box(old, 0, 15.66, 0.6, 19.96, 0.24, 1.15);
      for (let i = 0; i < 13; i++)
        b.box('bronze', -9 + i * 1.5, 15.32, 0.96, 0.28, 0.16, 0.26);
      for (const u of [-7.2, -3.6, 0, 3.6, 7.2]) {
        b.box('faience', u, 16.08, 0.43, 2.55, 1.32, 0.16);
        for (const s of [-1, 1]) {
          b.box(trim, u + s * 1.34, 16.02, 0.43, 0.14, 1.44, 0.22);
          b.box(gold, u + s * 0.78, 16.68, 0.53, 0.14, 0.14, 0.03);
        }
        b.box(trim, u, 16.02, 0.43, 2.82, 0.12, 0.22);
        b.box(trim, u, 17.4, 0.43, 2.82, 0.12, 0.22);
      }
      b.box(trim, 0, 17.55, 0.53, 19.92, 0.34, 1.0);
      b.box(old, 0, 17.89, 0.6, 19.96, 0.5, 1.15);
      b.box(trim, 0, 18.39, 0.57, 19.94, 0.22, 1.1);
      for (const u of [-8, -4, 0, 4, 8]) {
        b.box(old, u, 18.61, 0.42, 1.35, 0.3, 0.72);
        b.box(trim, u, 18.89, 0.42, 1.45, 0.07, 0.8);
      }
    },
  },
];
