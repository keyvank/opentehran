// Valiasr 11,500–12,000 m (target/valiasr/24.txt; data/search.gz; frames 24A–24W).
// Four original street exhibits anchored to this stretch's OSM places:
// 24B University of Tehran archaeology institute, 24I Dehkhoda Lexicon,
// 24N Zafaraniyeh clinic row, and 24U Tork Ali Bey baklava / Seyyed ash &
// haleem near Tajrish. The displays are interpretations, not surveyed fronts.
export default [
  {
    // 11,589 m, 16E open bay: University of Tehran Institute of Archaeology pin
    // (data/search.gz 11,594 m). A low open-air trench exhibit fits the 7×2.3 m bay.
    frame: '24B',
    pin: ['Valiasr · Archaeology Institute Trench', 'ولیعصر · محوطهٔ باستان‌شناسی دانشگاه تهران', 'landmark',
      'Read the five soil layers and painted bowl rim beside the stone bull capital',
      'University of Tehran Institute of Archaeology stratigraphy pottery trench مؤسسه باستان‌شناسی دانشگاه تهران سفال لایه‌نگاری سرستون'],
    eye: [0.45, 4.7], aim: [-0.2, 1.05], pitch: 0.14,
    solids: [[0, 0.93, 6.56, 1.56]],
    draw(b) {
      const ink = '#172f37', gilt = '#f0d29a', clay = '#b96943', cream = '#efe0bf';
      // Low foundation plinth for the whole open-bay display (kept below 3 m).
      b.box('#5e554b', 0, -0.05, 0.93, 6.56, 0.15, 1.56);
      b.box('stoneRose', 0, 0.10, 0.93, 6.44, 0.025, 1.48);

      // Left: glass-fronted finds cabinet with nine complete vessels.
      const cx = -2.55, cv = 0.84;
      b.box(ink, cx, 0.10, 0.46, 1.24, 2.14, 0.56);
      b.box('#1f4046', cx, 0.30, 0.755, 1.08, 1.78, 0.025);
      for (const y of [0.30, 0.82, 1.34, 1.92]) b.box('umber', cx, y, 0.80, 1.08, 0.055, 0.14);
      for (const s of [-1, 1]) b.box('bronze', cx + s * 0.565, 0.14, 0.82, 0.07, 2.05, 0.10);
      b.box('goldLight', cx, 2.05, 0.80, 0.94, 0.032, 0.045);
      const pots = [
        [-0.35, 0.355, 0.30, 'porcelain', [[0.09, 0], [0.15, 0.10], [0.13, 0.20], [0.08, 0.27]]],
        [0.00, 0.355, 0.36, clay, [[0.08, 0], [0.16, 0.12], [0.14, 0.25], [0.09, 0.34]]],
        [0.36, 0.355, 0.24, 'teal', [[0.08, 0], [0.14, 0.08], [0.11, 0.18], [0.10, 0.22]]],
        [-0.34, 0.875, 0.32, 'azure', [[0.07, 0], [0.13, 0.09], [0.17, 0.20], [0.09, 0.29]]],
        [-0.01, 0.875, 0.27, 'honey', [[0.09, 0], [0.15, 0.07], [0.14, 0.18], [0.08, 0.25]]],
        [0.34, 0.875, 0.30, clay, [[0.10, 0], [0.17, 0.11], [0.13, 0.22], [0.08, 0.27]]],
        [-0.36, 1.395, 0.25, 'porcelain', [[0.08, 0], [0.14, 0.09], [0.10, 0.18], [0.07, 0.22]]],
        [0.00, 1.395, 0.33, 'teal', [[0.07, 0], [0.14, 0.10], [0.16, 0.21], [0.08, 0.30]]],
        [0.36, 1.395, 0.22, clay, [[0.08, 0], [0.13, 0.08], [0.10, 0.17], [0.07, 0.20]]],
      ];
      for (const [du, y, h, key, profile] of pots)
        b.lathe(key, cx + du, cv, y, profile, 8, 1);
      // Two loop handles on the tall middle-row jars.
      for (const [hu, hy] of [[cx - 0.46, 1.07], [cx + 0.46, 1.07]]) {
        b.rod('bronze', [hu, hy, cv], [hu + Math.sign(hu - cx) * 0.08, hy + 0.05, cv], 0.024, 0.02, 5);
        b.rod('bronze', [hu + Math.sign(hu - cx) * 0.08, hy + 0.05, cv], [hu, hy + 0.10, cv], 0.02, 0.022, 5);
      }
      b.box(ink, cx, 1.93, 0.80, 1.18, 0.32, 0.14);
      b.sign(cx, 2.085, 0.88, 1.02, 0.265, 'سفال‌های کهن', 'ANCIENT POTTERY', ink, gilt);

      // Centre: five-layer stratigraphy section with finds left in place.
      const px = -0.45, pv = 0.46;
      const layers = [
        [0.10, 0.42, 'slate'], [0.52, 0.40, 'earth'], [0.92, 0.40, '#c58c62'],
        [1.32, 0.44, 'honey'], [1.76, 0.44, 'umber'],
      ];
      for (const [y, h, key] of layers) b.box(key, px, y, pv, 2.8, h, 0.40);
      b.box('bronze', px, 2.20, pv, 2.92, 0.06, 0.50);
      const bounds = [[0.52, 'earth', 'slate'], [0.92, '#c58c62', 'earth'],
        [1.32, 'honey', '#c58c62'], [1.76, 'umber', 'honey']];
      for (let j = 0; j < bounds.length; j++) {
        const [by, ka, kb] = bounds[j];
        for (let k = 0; k < 5; k++) {
          const u = px - 1.14 + k * 0.57 + (j % 2) * 0.12;
          b.box(k % 2 ? ka : kb, u, by - 0.045, 0.665, 0.28 - (k % 3) * 0.05, 0.10, 0.018);
        }
      }
      // Excavation string grid on the cut face.
      for (const y of [0.68, 1.16, 1.66]) {
        b.rod(cream, [px - 1.36, y, 0.69], [px + 1.36, y, 0.69], 0.011, 0.011, 4);
      }
      for (const u of [px - 0.9, px, px + 0.9]) {
        b.rod(cream, [u, 0.18, 0.69], [u, 2.14, 0.69], 0.011, 0.011, 4);
      }
      // Painted bowl rim exposed in the silt layer.
      const bu = -0.85, by = 0.74, br = 0.23;
      for (let j = 0; j < 8; j++) {
        const a = Math.PI * j / 8, c = Math.PI * (j + 1) / 8;
        const p0 = [bu + br * Math.cos(a), by + br * Math.sin(a), 0.70];
        const p1 = [bu + br * Math.cos(c), by + br * Math.sin(c), 0.70];
        const q0 = [bu + (br - 0.065) * Math.cos(a), by + (br - 0.065) * Math.sin(a), 0.70];
        const q1 = [bu + (br - 0.065) * Math.cos(c), by + (br - 0.065) * Math.sin(c), 0.70];
        b.quad(j % 2 ? clay : '#d18c5f', p0, p1, q1, q0);
        b.rod(cream, [bu + (br - 0.03) * Math.cos(a), by + (br - 0.03) * Math.sin(a), 0.706],
          [bu + (br - 0.03) * Math.cos(c), by + (br - 0.03) * Math.sin(c), 0.706], 0.012, 0.012, 4);
      }
      b.rod(clay, [bu - br, by, 0.70], [bu + br, by, 0.70], 0.022, 0.022, 4);
      // Scattered diagnostic sherds, bone and a glazed turquoise fragment.
      const shards = [
        [-0.08, 0.59, 0.17, 0.11, clay, '#8c4e33'],
        [0.42, 1.07, 0.20, 0.13, '#d7a06e', clay],
        [-1.22, 1.20, 0.14, 0.16, 'ivory', '#c9bca4'],
        [-0.28, 1.51, 0.16, 0.10, 'teal', '#0e5c64'],
        [0.55, 1.86, 0.19, 0.12, 'ivory', clay],
        [-0.72, 1.96, 0.13, 0.10, 'umber', '#5a3d2d'],
        [0.15, 1.44, 0.22, 0.05, cream, '#cfbfa2'],
      ];
      for (const [du, y, w, h, ka, kb] of shards) {
        const u = px + du;
        b.quad(ka, [u - w / 2, y, 0.70], [u + w * 0.1, y + h, 0.70],
          [u + w / 2, y + h * 0.15, 0.70], [u - w * 0.2, y - h * 0.35, 0.70]);
        b.quad(kb, [u - w / 2, y, 0.702], [u - w * 0.2, y + h * 0.3, 0.702],
          [u + w * 0.1, y + h * 0.5, 0.702], [u - w * 0.1, y - h * 0.1, 0.702]);
      }
      // Header over the cabinet and section.
      b.box(ink, -1.125, 2.26, 0.40, 4.15, 0.62, 0.34);
      b.box('bronze', -1.125, 2.24, 0.555, 4.15, 0.05, 0.05);
      b.box('goldLight', -1.125, 2.32, 0.575, 3.7, 0.025, 0.02);
      b.sign(-1.125, 2.57, 0.585, 3.35, 0.52, 'باستان‌شناسی دانشگاه تهران',
        'UNIVERSITY OF TEHRAN · ARCHAEOLOGY', ink, gilt);

      // Right: Persepolitan-style double-bull stone capital on a labelled plinth.
      const ku = 2.35, kv = 0.85;
      b.box('stoneRose', ku, 0.10, kv, 1.42, 0.38, 1.02);
      b.box('porcelain', ku, 0.48, kv, 1.34, 0.07, 0.96);
      b.sign(ku, 0.30, kv + 0.515, 1.12, 0.26, 'سرستون سنگی', 'STONE CAPITAL', ink, gilt);
      b.lathe('porcelain', ku, kv, 0.55, [[0.34, 0], [0.38, 0.07], [0.27, 0.13]], 12);
      b.lathe('ivory', ku, kv, 0.68, [[0.29, 0], [0.265, 0.55], [0.29, 0.61]], 16, 1, 0.15);
      b.lathe('bronze', ku, kv, 1.29, [[0.30, 0], [0.33, 0.045], [0.33, 0.08]], 12);
      b.box('ivory', ku, 1.37, kv, 0.86, 0.15, 0.54);
      b.box('porcelain', ku, 1.52, kv, 0.48, 0.32, 0.44);
      // Rosette on the saddle front.
      for (let j = 0; j < 8; j++) {
        const a = j * Math.PI / 4, da = Math.PI / 8;
        const p = (r, t) => [ku + r * Math.cos(t), 1.68 + r * Math.sin(t), kv + 0.233];
        b.quad(j % 2 ? 'bronze' : 'stoneRose', p(0.04, a), p(0.17, a - da),
          p(0.15, a), p(0.17, a + da));
      }
      for (const s of [-1, 1]) {
        const hu = ku + s * 0.50;
        b.box('ivory', hu, 1.54, kv, 0.34, 0.35, 0.40);
        b.box('stoneRose', ku + s * 0.73, 1.57, kv, 0.18, 0.22, 0.27);
        b.box('bronze', ku + s * 0.44, 1.47, kv, 0.09, 0.43, 0.48);
        b.box('#2b201c', hu + s * 0.07, 1.73, kv + 0.203, 0.075, 0.055, 0.025);
        b.box('#2b201c', ku + s * 0.75, 1.65, kv + 0.138, 0.045, 0.045, 0.02);
        for (const side of [-1, 1]) {
          const vv = kv + side * 0.10;
          b.rod('ivory', [hu, 1.89, vv], [hu + s * 0.06, 2.03, vv + side * 0.05], 0.05, 0.036, 5);
          b.rod('bronze', [hu + s * 0.06, 2.03, vv + side * 0.05],
            [hu + s * 0.11, 2.14, vv + side * 0.07], 0.032, 0.014, 5);
        }
      }

      // Surveyor's dumpy level on a tripod in the gap.
      const lu = 1.28, lv = 1.22, hub = 1.14;
      for (let j = 0; j < 3; j++) {
        const a = 0.4 + j * Math.PI * 2 / 3;
        b.rod('bronze', [lu, hub, lv], [lu + Math.cos(a) * 0.24, 0.13, lv + Math.sin(a) * 0.22], 0.025, 0.022, 5);
      }
      b.rod('steel', [lu, hub, lv], [lu, 1.16, lv], 0.035, 0.035, 5);
      b.box('#d7a43e', lu, 1.16, lv, 0.16, 0.17, 0.20);
      b.rod('steel', [lu - 0.38, 1.31, lv], [lu + 0.20, 1.31, lv], 0.068, 0.064, 8);
      b.rod('bronze', [lu + 0.20, 1.31, lv], [lu + 0.30, 1.31, lv], 0.04, 0.032, 6);
      b.rod('#23343a', [lu - 0.38, 1.31, lv], [lu - 0.40, 1.31, lv], 0.075, 0.072, 8);

      // Finds tray, brush, trowel and bucket along the front of the plinth.
      b.box('umber', -0.35, 0.125, 1.38, 1.8, 0.12, 0.46);
      b.box('bronze', -0.35, 0.245, 1.38, 1.84, 0.022, 0.50);
      b.rod('umber', [-0.95, 0.285, 1.34], [-0.58, 0.285, 1.48], 0.022, 0.026, 5);
      b.box('ivory', -0.52, 0.272, 1.50, 0.18, 0.04, 0.09);
      b.quad('steel', [-0.22, 0.272, 1.30], [-0.02, 0.272, 1.44],
        [0.06, 0.272, 1.28], [-0.14, 0.272, 1.22]);
      b.rod('umber', [0.02, 0.28, 1.30], [0.26, 0.30, 1.38], 0.02, 0.024, 5);
      for (let j = 0; j < 4; j++) {
        b.quad([clay, 'ivory', 'teal', 'honey'][j],
          [-0.92 + j * 0.22, 0.272, 1.28 + (j % 2) * 0.12],
          [-0.80 + j * 0.22, 0.272, 1.39 + (j % 2) * 0.10],
          [-0.72 + j * 0.22, 0.272, 1.30 + (j % 2) * 0.12],
          [-0.85 + j * 0.22, 0.272, 1.23 + (j % 2) * 0.10]);
      }
      b.lathe('steel', -1.62, 1.38, 0.125, [[0.14, 0], [0.17, 0.035], [0.185, 0.27], [0.165, 0.30]], 8);
      b.box('slate', -1.62, 0.40, 1.38, 0.28, 0.02, 0.26);
    },
  },
  {
    // 11,715 m, 20W mapped wall: near the Dehkhoda Lexicon Institute and
    // International Center for Persian Studies pin at 11,718 m, 16E.
    // Giant dictionary, tile bays and book stacks are an interpretive facade.
    frame: '24I',
    pin: ['Valiasr · Dehkhoda Lexicon Pages', 'ولیعصر · صفحه‌های لغت‌نامهٔ دهخدا', 'landmark',
      'Find the carved alphabet-tile bays and the giant open dictionary above the tiled portal',
      'Dehkhoda dictionary Loghatnameh lexicon Persian language institute لغت‌نامه دهخدا مؤسسه زبان فارسی'],
    eye: [-0.9, 9.2], aim: [0, 5.0], pitch: 0.23,
    solids: [[0, 0.55, 19.56, 1.10], [0, 0.86, 4.5, 1.16]],
    draw(b) {
      const ink = '#123238', teal = '#1d5c63', gilt = '#e8c987',
        cream = '#f5e7c8', stone = '#c9b79f', tile = '#147a83';

      // Main limestone block and dark stone plinth.
      b.box(stone, 0, -0.06, 0.42, 19.56, 9.56, 0.56);
      b.box('#3f5050', 0, -0.04, 0.62, 19.72, 0.32, 0.76);
      b.box('stoneRose', 0, 0.24, 0.88, 19.78, 0.10, 0.26);

      // Wide entrance stoop.
      b.box('porcelain', 0, -0.05, 0.86, 4.5, 0.35, 1.15);
      b.box('#b8a992', 0, 0.04, 1.38, 4.5, 0.06, 0.08);

      // Central faience portal with stepped pointed arch.
      b.box('faience', 0, 0.30, 0.76, 5.3, 3.82, 0.26);
      for (const s of [-1, 1]) {
        b.box('azure', s * 2.42, 0.44, 0.90, 0.14, 3.52, 0.03);
        b.box('goldLight', s * 2.33, 0.44, 0.903, 0.035, 3.52, 0.022);
        for (const y of [0.98, 1.62, 2.26, 2.96, 3.52]) {
          const u = s * 1.95;
          b.quad((Math.round(y * 10) + (s + 1) * 3) % 2 ? 'cobalt' : 'ivory',
            [u, y + 0.18, 0.906], [u + 0.18, y, 0.906],
            [u, y - 0.18, 0.906], [u - 0.18, y, 0.906]);
          b.quad('goldLight', [u, y + 0.08, 0.912], [u + 0.08, y, 0.912],
            [u, y - 0.08, 0.912], [u - 0.08, y, 0.912]);
        }
      }
      b.box('azure', 0, 4.02, 0.90, 4.68, 0.09, 0.03);
      // Dark pointed-arch opening.
      b.box('#102c31', 0, 0.30, 0.925, 2.62, 2.50, 0.04);
      for (let j = 0; j < 8; j++) {
        const w = Math.max(0.18, 2.62 * Math.pow(1 - j / 8, 0.62));
        b.box('#102c31', 0, 2.80 + j * 0.148, 0.925, w, 0.155, 0.04);
      }
      // Bronze door jambs and leaves.
      for (const s of [-1, 1]) {
        b.box('bronze', s * 1.36, 0.30, 0.955, 0.12, 2.54, 0.12);
        b.box('#1d4c50', s * 0.64, 0.31, 0.985, 1.18, 2.43, 0.055);
        b.box('#2d6464', s * 0.64, 0.94, 1.015, 0.92, 0.055, 0.02);
        b.box('#2d6464', s * 0.64, 2.18, 1.015, 0.92, 0.055, 0.02);
        b.box('bronze', s * 0.64, 0.31, 1.015, 1.18, 0.11, 0.025);
        b.rod('goldLight', [s * 0.15, 1.22, 1.04], [s * 0.15, 1.72, 1.04], 0.032, 0.032, 6);
        b.box('bronze', s * 0.15, 1.44, 1.055, 0.13, 0.055, 0.035);
      }
      // Warm fanlight bars in the arch.
      for (let j = 0; j < 3; j++) {
        const w = 1.55 - j * 0.37;
        b.box('goldLight', 0, 2.86 + j * 0.145, 0.955, w, 0.105, 0.02);
        b.box('bronze', 0, 2.96 + j * 0.145, 0.962, w + 0.04, 0.035, 0.035);
      }

      // Stone-framed main sign above the portal.
      b.box('porcelain', 0, 4.14, 0.86, 5.92, 1.58, 0.56);
      for (const y of [4.16, 5.60]) {
        b.box('bronze', 0, y, 0.90, 6.06, 0.085, 0.62);
      }
      b.box('goldLight', 0, 4.10, 1.02, 5.56, 0.032, 0.10);
      b.box(ink, 0, 4.28, 1.10, 5.2, 1.26, 0.10);
      b.sign(0, 4.92, 1.16, 4.75, 1.05, 'لغت‌نامهٔ دهخدا', 'DEHKHODA LEXICON', ink, cream);

      // Vertical stone piers with bronze inlays and tile lozenges.
      const piers = [-9.55, -6.525, -3.175, 3.175, 6.525, 9.55];
      for (const p of piers) {
        b.box('#d3c3ab', p, 0.30, 0.77, 0.46, 9.02, 0.36);
        b.box('bronze', p, 0.30, 0.78, 0.50, 0.28, 0.42);
        b.box('bronze', p, 9.02, 0.78, 0.50, 0.20, 0.42);
        b.box('bronze', p, 4.84, 0.96, 0.055, 3.9, 0.035);
        for (const y of [5.55, 6.55, 7.55]) {
          b.quad(y === 6.55 ? 'goldLight' : 'azure',
            [p, y + 0.18, 0.982], [p + 0.105, y, 0.982],
            [p, y - 0.18, 0.982], [p - 0.105, y, 0.982]);
        }
      }

      // Four ground-floor book display windows and four upper shamse tile bays.
      const bays = [-8.2, -4.85, 4.85, 8.2];
      const bookKeys = ['earth', 'brick', 'teal', 'azure', 'ivory', 'umber', 'red', 'plum', 'honey'];
      for (let idx = 0; idx < bays.length; idx++) {
        const uc = bays[idx];
        // Ground bay: framed shelves of books.
        b.box('#705a44', uc, 0.86, 0.76, 2.5, 2.95, 0.30);
        b.box('#0e2b31', uc, 0.98, 0.91, 2.16, 2.66, 0.06);
        for (const y of [0.98, 1.72, 2.42, 3.12]) {
          b.box('umber', uc, y, 0.98, 2.12, 0.055, 0.16);
        }
        b.box('bronze', uc, 0.80, 0.86, 2.62, 0.06, 0.46);
        b.box('goldLight', uc, 3.55, 0.945, 1.95, 0.035, 0.04);
        for (const s of [-1, 1]) {
          b.box('bronze', uc + s * 1.08, 0.98, 0.935, 0.055, 2.66, 0.055);
        }
        for (let row = 0; row < 3; row++) {
          const baseY = [1.075, 1.795, 2.50][row];
          for (let k = 0; k < 6; k++) {
            if ((row * 7 + k * 3 + idx * 2) % 5 === 0) continue;
            const bw = 0.12 + ((k + row + idx) % 3) * 0.045;
            const bh = 0.36 + ((k * 2 + row + idx) % 4) * 0.055;
            const u = uc - 0.80 + k * 0.305 + bw / 2;
            const key = bookKeys[(k + row * 2 + idx * 3) % bookKeys.length];
            b.box(key, u, baseY, 0.99, bw, bh, 0.14);
            b.box('bronze', u, baseY + bh - 0.075, 1.064, bw * 0.72, 0.022, 0.012);
          }
        }
        // Soft diagonal reflection on the glazing edge.
        b.quad('#4f858a', [uc - 1.04, 1.02, 0.975], [uc - 0.82, 1.02, 0.975],
          [uc - 0.55, 2.35, 0.975], [uc - 0.77, 2.35, 0.975]);
        b.quad('#3b6c72', [uc - 0.94, 1.02, 0.977], [uc - 0.88, 1.02, 0.977],
          [uc - 0.61, 2.35, 0.977], [uc - 0.67, 2.35, 0.977]);

        // Upper bay: bronze frame, faience field, 16-ray shamse and corner tiles.
        b.box('bronze', uc, 4.36, 0.78, 2.46, 4.72, 0.28);
        b.box('faience', uc, 4.50, 0.93, 2.12, 4.44, 0.05);
        for (const s of [-1, 1]) {
          b.box('azure', uc + s * 1.0, 4.50, 0.962, 0.07, 4.44, 0.02);
          b.box('goldLight', uc + s * 0.92, 4.50, 0.964, 0.025, 4.44, 0.02);
        }
        b.box('azure', uc, 4.50, 0.962, 2.12, 0.07, 0.02);
        b.box('azure', uc, 8.87, 0.962, 2.12, 0.07, 0.02);
        const my = 6.86;
        for (let j = 0; j < 16; j++) {
          const a = j * Math.PI / 8, r1 = j % 2 ? 0.86 : 0.66;
          const ca = Math.cos(a), sa = Math.sin(a), ta = 0.085, tb = 0.045;
          const p = (r, t) => [uc + r * ca - t * sa, my + r * sa + t * ca, 0.968];
          b.quad(['azure', 'ivory', 'goldLight', 'teal'][j % 4],
            p(0.20, ta), p(r1, tb), p(r1, -tb), p(0.20, -ta));
        }
        for (let j = 0; j < 8; j++) {
          const a = (j + 0.5) * Math.PI / 4, cx = uc + 1.12 * Math.cos(a), cy = my + 1.12 * Math.sin(a);
          b.quad(j % 2 ? 'cobalt' : 'goldLight',
            [cx, cy + 0.17, 0.972], [cx + 0.13, cy, 0.972],
            [cx, cy - 0.17, 0.972], [cx - 0.13, cy, 0.972]);
        }
        for (const s of [-1, 1]) for (const y of [5.32, 8.40]) {
          b.quad(s * (uc < 0 ? 1 : 1) > 0 && y > 7 ? 'cobalt' : 'ivory',
            [uc + s * 0.74, y + 0.22, 0.972], [uc + s * 0.96, y, 0.972],
            [uc + s * 0.74, y - 0.22, 0.972], [uc + s * 0.52, y, 0.972]);
        }
        b.box('bronze', uc, my - 0.13, 0.965, 0.26, 0.26, 0.07);
        b.box('goldLight', uc, my - 0.07, 0.995, 0.14, 0.14, 0.035);

        // Small bilingual plaque on the two inner tile bays.
        if (Math.abs(uc) < 5) {
          b.box('bronze', uc, 4.54, 0.985, 2.32, 0.56, 0.09);
          b.box(ink, uc, 4.58, 1.025, 2.16, 0.46, 0.035);
          b.sign(uc, 4.80, 1.045, 2.08, 0.42,
            uc < 0 ? 'زبان و ادب فارسی' : 'مؤسسهٔ لغت‌نامهٔ دهخدا',
            uc < 0 ? 'PERSIAN LANGUAGE STUDIES' : 'LEXICON INSTITUTE', ink, cream);
        }
      }

      // Two brass lanterns flanking the main sign.
      for (const s of [-1, 1]) {
        const u = s * 3.175;
        b.rod('bronze', [u, 6.44, 0.94], [u, 6.44, 1.34], 0.035, 0.028, 5);
        b.rod('bronze', [u, 5.95, 0.94], [u, 6.39, 1.28], 0.028, 0.024, 5);
        b.rod('bronze', [u, 6.18, 1.34], [u, 6.44, 1.34], 0.016, 0.016, 4);
        b.lathe('goldLight', u, 1.34, 5.78, [[0.05, 0], [0.15, 0.10], [0.16, 0.30], [0.06, 0.40]], 6);
        b.lathe('iron', u, 1.34, 6.16, [[0.20, 0], [0.09, 0.10], [0, 0.18]], 6);
        b.lathe('iron', u, 1.34, 5.68, [[0, 0], [0.16, 0.05], [0.07, 0.10]], 6);
      }

      // Cornice, bronze gutter line and stepped parapet merlons.
      b.box('bronze', 0, 9.16, 0.94, 19.86, 0.07, 0.22);
      b.box('#c9b79f', 0, 9.20, 0.56, 19.8, 0.22, 0.94);
      for (let i = 0; i < 13; i++) {
        const u = -9.0 + i * 1.5;
        b.box('#cbb9a0', u, 9.42, 0.55, i === 6 ? 1.05 : 0.78, i === 6 ? 0.30 : 0.24, 0.50);
      }
    },
  },
  {
    // 11,838 m, 11E mapped wall near the Zafaraniyeh cluster in data/search.gz:
    // Saba and Farsi Nejad pharmacies, pathobiology lab, doctors' building and
    // Dr Jolaei dental clinic (11,858–11,874 m). Original clinic-row facade.
    frame: '24N',
    pin: ['Valiasr · Zafaraniyeh Medical Row', 'ولیعصر · ساختمان پزشکان زعفرانیه', 'street',
      'Count the green pharmacy cross, tooth relief and lab flasks across the travertine clinic block',
      'Zafaraniyeh doctors building Saba pharmacy Farsi Nejad pathobiology lab Dr Jolaei dental clinic ساختمان پزشکان داروخانه سبا آزمایشگاه دندانپزشکی'],
    eye: [1.2, 9.6], aim: [0, 2.3], pitch: 0.24,
    solids: [[0, 0.47, 19.56, 0.94], [0, 0.98, 3.9, 1.04]],
    draw(b) {
      const ink = '#123c46', green = '#0f7a4f', cream = '#f4ecd8',
        stone = '#d7cdbc', frameKey = '#243e46';

      // Main stone block, plinth and parapet.
      b.box(stone, 0, -0.06, 0.40, 19.5, 7.52, 0.52);
      b.box('#445153', 0, -0.04, 0.48, 19.62, 0.48, 0.68);
      b.box('#cfc4b1', 0, 7.40, 0.46, 19.64, 0.22, 0.72);

      // Ground-floor travertine piers.
      const piers = [-9.55, -5.35, -2.3, 2.3, 5.35, 9.55];
      for (const p of piers) {
        b.box('#cfc3ae', p, 0.44, 0.68, 0.48, 3.42, 0.36);
        b.box('bronze', p, 0.44, 0.75, 0.56, 0.14, 0.30);
        b.box('bronze', p, 3.72, 0.74, 0.50, 0.12, 0.28);
      }
      // Horizontal string course above the ground floor.
      b.box('#b8aa94', 0, 3.82, 0.70, 19.62, 0.16, 0.44);
      b.box('bronze', 0, 3.80, 0.86, 19.66, 0.05, 0.14);
      // Upper vertical fins.
      for (const p of piers) {
        b.box('#d8cdbb', p, 3.94, 0.72, 0.36, 3.42, 0.24);
        b.box('bronze', p, 3.94, 0.80, 0.40, 0.10, 0.16);
      }

      // ---- Left bay: Saba Pharmacy ----
      const px = -7.45;
      b.box(frameKey, px, 0.46, 0.72, 3.78, 2.64, 0.14);
      b.box('#14414a', px, 0.52, 0.80, 3.56, 2.48, 0.05);
      b.box('#124a38', px, 3.04, 0.80, 3.78, 0.76, 0.20);
      b.box('bronze', px, 3.07, 0.905, 3.78, 0.045, 0.04);
      b.box('bronze', px, 3.76, 0.905, 3.78, 0.045, 0.04);
      b.sign(px, 3.43, 0.915, 2.58, 0.54, 'داروخانه سبا', 'SABA PHARMACY', '#0f4b37', cream);
      // Pharmacy display window with shelves, bottles and mortar.
      const wx = -8.20;
      b.box('bronze', wx, 0.68, 0.835, 1.84, 0.045, 0.05);
      b.box('bronze', wx, 2.88, 0.835, 1.84, 0.045, 0.05);
      for (const s of [-1, 1]) b.box('bronze', wx + s * 0.90, 0.68, 0.835, 0.045, 2.24, 0.05);
      for (const y of [0.76, 1.46, 2.16]) b.box('bronze', wx, y, 0.86, 1.72, 0.045, 0.10);
      for (let row = 0; row < 3; row++) {
        const by = [0.815, 1.515, 2.215][row];
        for (let k = 0; k < 4; k++) {
          const u = wx - 0.63 + k * 0.42;
          if ((row + k) % 3 === 0) {
            // Small medicine bottle.
            b.lathe(['ivory', 'honey', 'azure', 'red'][(row + k) % 4],
              u, 0.88, by, [[0.055, 0], [0.062, 0.10], [0.032, 0.16], [0.034, 0.23]], 6);
          } else {
            const key = ['ivory', '#e6b45e', '#4b8e95', '#c25c4e'][(row * 2 + k) % 4];
            b.box(key, u, by, 0.88, 0.22, 0.19 + (k % 2) * 0.05, 0.07);
            b.box('ivory', u, by + 0.06, 0.918, 0.15, 0.055, 0.012);
          }
        }
      }
      // Ivory mortar and bronze pestle on the middle shelf.
      b.lathe('ivory', wx - 0.28, 0.89, 1.515, [[0.09, 0], [0.14, 0.09], [0.17, 0.21], [0.15, 0.22]], 8);
      b.rod('bronze', [wx - 0.33, 1.58, 0.90], [wx - 0.16, 1.75, 0.93], 0.028, 0.02, 5);
      // Glass door and handle.
      b.box('#245d68', px + 1.28, 0.54, 0.84, 0.86, 2.28, 0.03);
      for (const s of [-1, 1]) b.box('bronze', px + 1.28 + s * 0.45, 0.54, 0.85, 0.05, 2.28, 0.05);
      b.box('bronze', px + 1.28, 2.79, 0.85, 0.95, 0.05, 0.05);
      b.rod('goldLight', [px + 1.42, 1.25, 0.88], [px + 1.42, 1.73, 0.88], 0.032, 0.032, 6);
      b.box('bronze', px + 1.28, 0.55, 0.86, 0.86, 0.14, 0.025);
      // Projecting double-sided green pharmacy cross.
      const cu = -5.82, cv = 1.10, cy = 2.72;
      b.rod('steel', [cu, cy, 0.80], [cu, cy, cv], 0.035, 0.035, 5);
      b.box(green, cu, cy - 0.62, cv, 0.12, 1.24, 0.38);
      b.box(green, cu, cy - 0.18, cv, 0.12, 0.36, 1.18);
      b.box('jade', cu, cy - 0.52, cv, 0.17, 1.04, 0.23);
      b.box('jade', cu, cy - 0.115, cv, 0.17, 0.23, 0.98);
      b.box('fluorescent', cu, cy - 0.16, cv, 0.185, 0.32, 0.16);
      b.box('fluorescent', cu, cy - 0.16, cv, 0.185, 0.16, 0.54);

      // ---- Inner-left bay: Dr Jolaei Dental Clinic ----
      const dx = -3.83;
      b.box(frameKey, dx, 0.46, 0.72, 2.66, 2.64, 0.14);
      b.box('#1a4b54', dx, 0.52, 0.80, 2.44, 2.48, 0.05);
      b.box('#144563', dx, 3.04, 0.80, 2.66, 0.76, 0.20);
      b.box('bronze', dx, 3.07, 0.905, 2.66, 0.045, 0.04);
      b.box('bronze', dx, 3.76, 0.905, 2.66, 0.045, 0.04);
      b.sign(dx, 3.43, 0.915, 2.26, 0.49, 'دندانپزشکی دکتر جولایی',
        'DR JOLAEI DENTAL CLINIC', '#144563', cream);
      // Frosted glass panel and tooth emblem.
      const twx = dx - 0.42, twy = 1.72;
      b.box('#5d8b90', twx, 0.86, 0.835, 1.36, 1.88, 0.03);
      b.box('#84aeb0', twx, 0.94, 0.855, 1.24, 0.72, 0.02);
      b.box('#84aeb0', twx, 2.28, 0.855, 1.24, 0.36, 0.02);
      // White molar: crown plus two tapering roots.
      b.box('white', twx, twy - 0.06, 0.872, 0.50, 0.36, 0.06);
      b.box('ivory', twx, twy + 0.12, 0.878, 0.46, 0.18, 0.055);
      b.quad('white', [twx - 0.22, twy - 0.04, 0.876], [twx - 0.04, twy - 0.04, 0.876],
        [twx - 0.06, twy - 0.40, 0.876], [twx - 0.17, twy - 0.34, 0.876]);
      b.quad('white', [twx + 0.04, twy - 0.04, 0.876], [twx + 0.22, twy - 0.04, 0.876],
        [twx + 0.17, twy - 0.34, 0.876], [twx + 0.06, twy - 0.40, 0.876]);
      b.box('#b9cfcc', twx, twy + 0.08, 0.884, 0.34, 0.03, 0.03);
      // Glass door on the right of the bay.
      b.box('#245d68', dx + 0.72, 0.54, 0.84, 0.82, 2.28, 0.03);
      for (const s of [-1, 1]) b.box('bronze', dx + 0.72 + s * 0.43, 0.54, 0.85, 0.05, 2.28, 0.05);
      b.rod('goldLight', [dx + 0.46, 1.25, 0.88], [dx + 0.46, 1.72, 0.88], 0.03, 0.03, 6);

      // ---- Centre bay: shared lobby and teal canopy ----
      b.box(frameKey, 0, 0.10, 0.72, 4.12, 3.51, 0.14);
      b.box('#102e35', 0, 0.16, 0.80, 3.90, 3.31, 0.05);
      // Double glass doors, steel frames and brass pulls.
      for (const s of [-1, 1]) {
        b.box('#2a606b', s * 0.57, 0.18, 0.84, 1.03, 2.44, 0.05);
        b.box('steel', s * 0.57, 0.18, 0.87, 1.09, 0.08, 0.045);
        b.box('steel', s * 0.57, 2.56, 0.87, 1.09, 0.07, 0.045);
        b.box('steel', s * 0.04, 0.18, 0.88, 0.07, 2.44, 0.05);
        b.box('steel', s * 1.06, 0.18, 0.88, 0.07, 2.44, 0.05);
        b.rod('goldLight', [s * 0.12, 1.16, 0.90], [s * 0.12, 1.72, 0.90], 0.034, 0.034, 6);
        b.box('bronze', s * 0.57, 0.20, 0.885, 1.0, 0.16, 0.025);
      }
      // Warm transom grid above the doors.
      b.box('goldLight', 0, 2.82, 0.835, 3.56, 0.44, 0.03);
      for (const u of [-1.2, -0.6, 0, 0.6, 1.2]) {
        b.box('steel', u, 2.66, 0.855, 0.055, 0.78, 0.055);
      }
      for (const y of [2.64, 3.04, 3.36]) b.box('steel', 0, y, 0.855, 3.62, 0.055, 0.055);
      // Canopy with steel tie rods and recessed downlights.
      b.box('teal', 0, 3.46, 1.22, 4.6, 0.14, 1.24);
      b.box('bronze', 0, 3.48, 1.83, 4.62, 0.12, 0.06);
      for (const s of [-1, 1]) {
        b.rod('steel', [s * 1.95, 3.98, 0.67], [s * 2.02, 3.58, 1.76], 0.036, 0.028, 5);
        b.box('steel', s * 2.02, 3.58, 1.76, 0.14, 0.10, 0.14);
      }
      for (const u of [-1.2, 0, 1.2]) b.box('fluorescent', u, 3.44, 1.48, 0.55, 0.025, 0.10);
      // Building directory plaques and lobby stoop.
      for (const s of [-1, 1]) {
        b.box('bronze', s * 1.68, 1.22, 0.875, 0.34, 0.56, 0.045);
        for (let j = 0; j < 4; j++) b.box('ivory', s * 1.68, 1.32 + j * 0.095, 0.902, 0.24, 0.035, 0.012);
      }
      b.box('porcelain', 0, -0.05, 0.98, 3.9, 0.15, 1.04);
      b.box('slate', 0, 0.101, 1.02, 2.9, 0.018, 0.86);

      // ---- Inner-right bay: Zafaraniyeh Pathobiology Lab ----
      const lx = 3.83;
      b.box(frameKey, lx, 0.46, 0.72, 2.66, 2.64, 0.14);
      b.box('#1a4b54', lx, 0.52, 0.80, 2.44, 2.48, 0.05);
      b.box('#16455e', lx, 3.04, 0.80, 2.66, 0.76, 0.20);
      b.box('bronze', lx, 3.07, 0.905, 2.66, 0.045, 0.04);
      b.box('bronze', lx, 3.76, 0.905, 2.66, 0.045, 0.04);
      b.sign(lx, 3.43, 0.915, 2.28, 0.50, 'آزمایشگاه پاتوبیولوژی زعفرانیه',
        'ZAFARANIYEH PATHOBIOLOGY', '#16455e', cream);
      // Door on left, lab window and glassware on right.
      b.box('#245d68', lx - 0.72, 0.54, 0.84, 0.82, 2.28, 0.03);
      for (const s of [-1, 1]) b.box('bronze', lx - 0.72 + s * 0.43, 0.54, 0.85, 0.05, 2.28, 0.05);
      b.rod('goldLight', [lx - 0.46, 1.25, 0.88], [lx - 0.46, 1.72, 0.88], 0.03, 0.03, 6);
      const lwx = lx + 0.42;
      b.box('#5d8b90', lwx, 0.86, 0.835, 1.36, 1.88, 0.03);
      b.box('bronze', lwx, 1.24, 0.86, 1.30, 0.05, 0.12);
      // Test-tube rack and four colored tubes.
      b.box('umber', lwx - 0.28, 1.29, 0.90, 0.44, 0.12, 0.14);
      for (let j = 0; j < 4; j++) {
        const tu = lwx - 0.42 + j * 0.095;
        b.lathe(['cherry', 'teal', 'azure', 'lemon'][j], tu, 0.90, 1.27,
          [[0.022, 0], [0.022, 0.23], [0.026, 0.25]], 5);
      }
      // Conical flasks and beaker.
      b.lathe('azure', lwx + 0.18, 0.90, 1.29, [[0.13, 0], [0.075, 0.18], [0.032, 0.27], [0.034, 0.36]], 8);
      b.lathe('teal', lwx + 0.22, 0.91, 1.33, [[0.09, 0], [0.04, 0.14], [0.02, 0.2]], 7);
      b.lathe('ivory', lwx + 0.42, 0.89, 1.29, [[0.09, 0], [0.10, 0.26]], 8);
      b.lathe('red', lwx + 0.42, 0.89, 1.30, [[0.085, 0], [0.092, 0.12]], 8);
      // Microscope silhouette in the upper window corner.
      b.box('slate', lwx - 0.38, 1.68, 0.88, 0.16, 0.16, 0.08);
      b.rod('slate', [lwx - 0.32, 1.72, 0.89], [lwx - 0.08, 1.98, 0.89], 0.045, 0.035, 6);
      b.rod('slate', [lwx - 0.34, 1.84, 0.89], [lwx - 0.12, 2.18, 0.89], 0.03, 0.04, 6);
      b.box('slate', lwx - 0.34, 2.12, 0.89, 0.18, 0.08, 0.08);
      b.box('#4f7d85', lwx - 0.1, 1.75, 0.835, 1.1, 0.06, 0.02);

      // ---- Rightmost bay: frosted glass-block clinic stair bay ----
      const rx = 7.45;
      b.box(frameKey, rx, 0.46, 0.72, 3.78, 2.64, 0.14);
      b.box('#1b4a53', rx, 0.52, 0.80, 3.56, 2.48, 0.05);
      for (let col = 0; col < 2; col++) for (let row = 0; row < 4; row++) {
        const u = rx - 0.82 + col * 1.64, y = 0.64 + row * 0.60;
        b.box((row + col) % 2 ? '#7da6a8' : '#9fc0bd', u, y, 0.83, 1.48, 0.50, 0.03);
        b.quad('#c0d8d3', [u - 0.56, y + 0.10, 0.862], [u - 0.36, y + 0.10, 0.862],
          [u - 0.18, y + 0.40, 0.862], [u - 0.38, y + 0.40, 0.862]);
      }
      b.box('steel', rx, 0.52, 0.845, 3.56, 0.06, 0.05);
      b.box('steel', rx, 2.94, 0.845, 3.56, 0.06, 0.05);
      for (const s of [-1, 1]) b.box('steel', rx + s * 1.72, 0.52, 0.845, 0.06, 2.48, 0.05);
      for (let row = 1; row < 4; row++) b.box('steel', rx, 0.61 + row * 0.60, 0.845, 3.56, 0.06, 0.045);
      b.box('steel', rx, 0.52, 0.845, 0.07, 2.48, 0.05);
      b.box('bronze', rx, 1.34, 0.863, 0.30, 0.38, 0.035);
      b.box('steel', rx, 1.42, 0.883, 0.16, 0.06, 0.02);
      b.box('#cfc3ae', rx, 3.04, 0.80, 3.78, 0.76, 0.20);
      b.box('bronze', rx, 3.07, 0.905, 3.78, 0.045, 0.04);
      b.box('bronze', rx, 3.76, 0.905, 3.78, 0.045, 0.04);

      // ---- Upper facade: ribbon windows, central sign, balconies ----
      b.box('bronze', 0, 4.78, 0.70, 4.06, 1.16, 0.16);
      b.box(ink, 0, 4.78, 0.80, 3.86, 0.98, 0.08);
      b.sign(0, 4.86, 0.85, 3.62, 0.76, 'ساختمان پزشکان زعفرانیه',
        'ZAFARANIYEH MEDICAL BUILDING', ink, cream);

      for (const [uc, wid, idx] of [[-7.45, 2.6, 0], [-3.83, 1.8, 1], [3.83, 1.8, 2], [7.45, 2.6, 3]]) {
        for (const y0 of [4.14, 5.78]) {
          b.box('bronze', uc, y0, 0.69, wid + 0.18, 1.36, 0.14);
          b.box('#315e68', uc, y0 + 0.07, 0.77, wid, 1.22, 0.04);
          b.box('steel', uc, y0 + 0.07, 0.795, 0.06, 1.22, 0.03);
          b.quad('#6f9aa0', [uc - wid / 2 + 0.12, y0 + 0.12, 0.805],
            [uc - wid / 2 + 0.42, y0 + 0.12, 0.805],
            [uc - wid / 2 + 0.86, y0 + 1.24, 0.805], [uc - wid / 2 + 0.56, y0 + 1.24, 0.805]);
          b.quad('#4a7b84', [uc + wid / 2 - 0.20, y0 + 0.12, 0.806],
            [uc + wid / 2 - 0.38, y0 + 0.12, 0.806],
            [uc + wid / 2 - 0.70, y0 + 1.24, 0.806], [uc + wid / 2 - 0.52, y0 + 1.24, 0.806]);
          b.box('#cfc3ae', uc, y0 - 0.08, 0.76, wid + 0.26, 0.08, 0.26);
        }
      }
      // Central stair window above the sign.
      b.box('bronze', 0, 5.78, 0.69, 2.2, 1.36, 0.14);
      b.box('#356570', 0, 5.85, 0.77, 2.02, 1.22, 0.04);
      for (const u of [-0.62, 0, 0.62]) b.box('steel', u, 5.85, 0.795, 0.055, 1.22, 0.03);
      for (const u of [-0.32, 0.32]) b.box('fluorescent', u, 6.02, 0.80, 0.12, 0.78, 0.025);
      b.box('#cfc3ae', 0, 5.70, 0.76, 2.48, 0.08, 0.26);

      // Balconies on the two outer bays.
      for (const uc of [-7.45, 7.45]) {
        b.box('#cfc3ae', uc, 5.70, 1.06, 2.95, 0.14, 1.0);
        b.box('bronze', uc, 5.68, 1.55, 2.95, 0.05, 0.05);
        b.rod('iron', [uc - 1.38, 6.46, 1.50], [uc + 1.38, 6.46, 1.50], 0.035, 0.035, 5);
        b.rod('iron', [uc - 1.38, 6.14, 1.50], [uc + 1.38, 6.14, 1.50], 0.024, 0.024, 5);
        for (let j = 0; j < 7; j++) {
          const u = uc - 1.38 + j * 0.46;
          b.rod('iron', [u, 5.84, 1.50], [u, 6.46, 1.50], 0.018, 0.018, 4);
        }
        for (const s of [-1, 1]) {
          b.rod('iron', [uc + s * 1.08, 5.28, 0.80], [uc + s * 1.08, 5.70, 1.34], 0.042, 0.03, 5);
          b.rod('iron', [uc + s * 1.38, 6.46, 0.72], [uc + s * 1.38, 6.46, 1.50], 0.03, 0.03, 5);
        }
      }
      // Outdoor condenser on the left balcony.
      b.box('#d9d1c3', -8.42, 5.85, 1.06, 0.64, 0.42, 0.34);
      for (let j = 0; j < 4; j++) b.box('slate', -8.42, 5.91 + j * 0.075, 1.24, 0.50, 0.03, 0.02);
      b.box('steel', -6.95, 5.92, 1.02, 0.34, 0.34, 0.28);

      // Rooftop plant and downpipes.
      for (const [u, w, h] of [[-5.4, 1.5, 0.32], [-2.1, 0.9, 0.26], [4.5, 1.4, 0.34]]) {
        b.box('steel', u, 7.62, 0.55, w, h, 0.62);
        for (let j = 0; j < 5; j++) b.box('slate', u - w / 2 + 0.14 + j * (w - 0.28) / 4, 7.66, 0.87, 0.05, h - 0.08, 0.02);
      }
      b.rod('steel', [2.2, 7.62, 0.55], [2.2, 7.92, 0.55], 0.12, 0.12, 7);
      for (const s of [-1, 1]) b.rod('steel', [s * 9.72, 0.12, 0.88], [s * 9.72, 7.38, 0.84], 0.05, 0.05, 6);
    },
  },
  {
    // 11,973 m, 16E mapped wall near the 11,983–11,988 m OSM food pins
    // باقلوای ترک علی بی and آش و حلیم سیّد. Traditional brick-and-tile twin
    // takeaway counters with brass trays and a copper cauldron; original design.
    frame: '24U',
    pin: ['Valiasr · Tork Ali Bey Baklava', 'ولیعصر · باقلوای ترک علی بی', 'food',
      'Near 11,980 m: brass scales, trays of pistachio baklava and a steaming copper cauldron of ash and haleem',
      'Tork Ali Bey baklava Seyyed ash haleem ash reshteh pastry sweets Tajrish باقلوای ترک علی بی آش و حلیم سید شیرینی'],
    eye: [0.8, 5.5], aim: [0, 1.45], pitch: 0.07,
    solids: [[0, 0.72, 9.5, 1.44]],
    draw(b) {
      const brick = '#a45f4a', brickDark = '#834c3c', ink = '#2a1c18',
        brass = '#c98b45', copper = '#b8673c', gilt = '#f1d28f', cream = '#f7e9c8';

      // Brick body, stone base and parapet.
      b.box('bond', 0, -0.06, 0.40, 9.7, 7.50, 0.56);
      b.box('#6f5b4b', 0, -0.04, 0.58, 9.78, 0.34, 0.74);

      // Ground-floor brick piers with faience tile inlays.
      for (const [p, w] of [[-4.6, 0.52], [0, 0.56], [4.6, 0.52]]) {
        b.box(brick, p, 0.08, 0.78, w, 3.80, 0.44);
        b.box('slate', p, 0.08, 0.88, w + 0.10, 0.42, 0.26);
        b.box('faience', p, 0.56, 1.005, 0.22, 2.78, 0.035);
        for (let j = 0; j < 5; j++) {
          b.quad(j % 2 ? 'cobalt' : 'goldLight',
            [p, 0.86 + j * 0.52 + 0.16, 1.03], [p + 0.085, 0.86 + j * 0.52, 1.03],
            [p, 0.86 + j * 0.52 - 0.16, 1.03], [p - 0.085, 0.86 + j * 0.52, 1.03]);
        }
      }

      // ---- Left shop: Tork Ali Bey baklava ----
      b.box('#33221c', -2.31, 0.08, 0.70, 4.06, 3.02, 0.16);
      b.box('#5e1b25', -2.31, 3.10, 0.80, 4.06, 0.76, 0.20);
      b.box('bronze', -2.31, 3.12, 0.905, 4.06, 0.05, 0.04);
      b.box('bronze', -2.31, 3.79, 0.905, 4.06, 0.05, 0.04);
      b.sign(-2.31, 3.48, 0.915, 3.38, 0.68, 'باقلوای ترک علی بی',
        'TORK ALI BEY BAKLAVA', '#5e1b25', '#ffe9b8');
      // Interior back shelves and frieze.
      b.box('faience', -2.31, 2.80, 0.825, 3.72, 0.26, 0.045);
      for (let j = 0; j < 5; j++) {
        const u = -3.72 + j * 0.71;
        b.quad(j % 2 ? 'azure' : 'ivory',
          [u, 3.02, 0.853], [u + 0.11, 2.93, 0.853],
          [u, 2.84, 0.853], [u - 0.11, 2.93, 0.853]);
      }
      for (const y of [1.92, 2.42]) b.box('umber', -2.31, y, 0.84, 3.54, 0.055, 0.24);
      for (let j = 0; j < 6; j++) {
        const u = -3.66 + j * 0.54;
        const key = ['honey', '#d9a357', 'brick', '#7c4b3a', 'teal', 'plum'][j];
        b.box(key, u, 1.975, 0.86, 0.42, 0.30 + (j % 2) * 0.05, 0.20);
        b.box('bronze', u, 2.24 + (j % 2) * 0.05, 0.862, 0.44, 0.035, 0.22);
        b.box(['honey', 'brick', 'teal', '#6b3a42', 'goldLight', 'umber'][j],
          u, 2.475, 0.86, 0.36, 0.24 + (j % 3) * 0.04, 0.18);
        b.box('bronze', u, 2.68 + (j % 3) * 0.04, 0.862, 0.38, 0.03, 0.20);
      }
      // Counter base, tile front and brass top.
      b.box('umber', -2.31, 0.08, 0.94, 3.86, 1.00, 0.64);
      b.box('slate', -2.31, 0.04, 0.94, 3.92, 0.10, 0.70);
      b.box('faience', -2.31, 0.14, 1.255, 3.62, 0.86, 0.035);
      for (let j = 0; j < 5; j++) {
        const u = -3.62 + j * 0.65;
        b.quad(j % 2 ? 'azure' : 'ivory',
          [u, 0.86, 1.283], [u + 0.14, 0.71, 1.283],
          [u, 0.56, 1.283], [u - 0.14, 0.71, 1.283]);
      }
      b.box('bronze', -2.31, 1.08, 0.94, 4.00, 0.075, 0.76);
      b.box('goldLight', -2.31, 1.135, 1.33, 3.96, 0.02, 0.025);

      // Standing menu board on the left of the counter.
      b.box('umber', -3.72, 1.155, 0.98, 0.88, 0.72, 0.06);
      b.box('bronze', -3.72, 1.84, 0.98, 0.94, 0.04, 0.08);
      b.sign(-3.72, 1.66, 1.02, 0.82, 0.21, 'باقلوای پسته‌ای', 'PISTACHIO BAKLAVA',
        '#1c2c2a', '#f4e4ad');

      // Back riser and three brass trays of baklava.
      b.box('umber', -2.32, 1.155, 0.84, 3.10, 0.28, 0.26);
      b.box('bronze', -2.32, 1.43, 0.84, 3.14, 0.045, 0.28);
      const trays = [
        [-2.72, 1.15, 1.195, 0.43, 0.20, 7],
        [-1.55, 1.15, 1.195, 0.43, 0.20, 7],
        [-2.30, 0.84, 1.475, 0.84, 0.17, 11],
      ];
      for (let ti = 0; ti < trays.length; ti++) {
        const [tu, tv, ty, rx, rz, count] = trays[ti];
        b.disc('bronze', tu, tv, ty - 0.035, rx, rz, 0.035, 14);
        b.disc('#8b5c2f', tu, tv, ty, rx - 0.05, rz - 0.035, 0.012, 12);
        for (let j = 0; j < count; j++) {
          const du = (j - (count - 1) / 2) * (rx * 1.65 / count);
          const rowOff = (j % 2) * 0.045;
          const bu = tu + du, bv = tv + rowOff - 0.03;
          const key = ['honey', '#d99b45', '#b97439', '#e6bc68'][(j + ti) % 4];
          b.box(key, bu, ty + 0.012, bv, 0.15, 0.068, 0.10);
          b.quad((j + ti) % 3 ? 'leaf' : '#6e8b3d',
            [bu, ty + 0.083, bv + 0.048], [bu + 0.048, ty + 0.083, bv],
            [bu, ty + 0.083, bv - 0.048], [bu - 0.048, ty + 0.083, bv]);
        }
      }
      // Brass balance scale with two hanging pans.
      const su = -0.82, sv = 1.06, sy = 1.155;
      b.disc('bronze', su, sv, sy, 0.13, 0.13, 0.055, 10);
      b.rod('bronze', [su, sy + 0.05, sv], [su, sy + 0.80, sv], 0.026, 0.026, 6);
      b.rod('bronze', [su - 0.38, sy + 0.74, sv], [su + 0.38, sy + 0.74, sv], 0.024, 0.024, 5);
      b.ball('bronze', su, sy + 0.86, sv, 0.055, 0.06, 0.055, 7);
      for (const s of [-1, 1]) {
        const pu = su + s * 0.36;
        b.rod('bronze', [su + s * 0.38, sy + 0.74, sv], [pu - 0.10, sy + 0.43, sv], 0.012, 0.012, 4);
        b.rod('bronze', [su + s * 0.38, sy + 0.74, sv], [pu + 0.10, sy + 0.43, sv], 0.012, 0.012, 4);
        b.disc('bronze', pu, sv, sy + 0.40, 0.15, 0.13, 0.03, 10);
        b.disc('goldLight', pu, sv, sy + 0.43, 0.12, 0.10, 0.012, 8);
      }
      for (let j = 0; j < 5; j++) {
        b.box('honey', su - 0.42 + (j % 2) * 0.05, sy + 0.445 + Math.floor(j / 2) * 0.045,
          sv - 0.03, 0.14, 0.045, 0.11);
      }
      // Two hanging brass lanterns over the baklava counter.
      for (const u of [-3.18, -1.42]) {
        b.rod('bronze', [u, 3.06, 1.02], [u, 2.70, 1.02], 0.016, 0.016, 4);
        b.lathe('goldLight', u, 1.02, 2.30, [[0.05, 0], [0.14, 0.08], [0.16, 0.26], [0.06, 0.36]], 6);
        b.lathe('bronze', u, 1.02, 2.68, [[0.19, 0], [0.10, 0.08], [0, 0.15]], 6);
        b.lathe('bronze', u, 1.02, 2.22, [[0, 0], [0.16, 0.05], [0.05, 0.08]], 6);
      }

      // ---- Right shop: Seyyed ash & haleem ----
      b.box('#26352f', 2.31, 0.08, 0.70, 4.06, 3.02, 0.16);
      b.box('#174534', 2.31, 3.10, 0.80, 4.06, 0.76, 0.20);
      b.box('bronze', 2.31, 3.12, 0.905, 4.06, 0.05, 0.04);
      b.box('bronze', 2.31, 3.79, 0.905, 4.06, 0.05, 0.04);
      b.sign(2.31, 3.48, 0.915, 3.38, 0.68, 'آش و حلیم سیّد',
        'SEYYED ASH & HALEEM', '#174534', '#fff0c8');
      // Interior shelves, frieze and copper pots.
      b.box('faience', 2.31, 2.80, 0.825, 3.72, 0.26, 0.045);
      for (let j = 0; j < 5; j++) {
        const u = 0.90 + j * 0.71;
        b.quad(j % 2 ? 'ivory' : 'azure',
          [u, 3.02, 0.853], [u + 0.11, 2.93, 0.853],
          [u, 2.84, 0.853], [u - 0.11, 2.93, 0.853]);
      }
      for (const y of [1.86, 2.36]) b.box('umber', 2.31, y, 0.84, 3.54, 0.055, 0.24);
      // Copper pots and stacked plates on the two shelves.
      b.lathe(copper, 1.10, 0.84, 1.915, [[0.16, 0], [0.21, 0.10], [0.19, 0.24], [0.14, 0.26]], 8);
      b.lathe('bronze', 1.10, 0.84, 2.17, [[0.17, 0], [0.12, 0.04], [0.05, 0.06]], 8);
      b.lathe(copper, 1.72, 0.84, 1.915, [[0.13, 0], [0.18, 0.09], [0.16, 0.20], [0.12, 0.22]], 8);
      b.lathe('umber', 1.72, 0.84, 2.13, [[0.03, 0], [0.03, 0.07]], 6);
      for (let j = 0; j < 4; j++) b.disc('ivory', 2.45, 0.84, 1.915 + j * 0.038, 0.18, 0.16, 0.028, 10);
      for (let j = 0; j < 3; j++) {
        b.lathe(['bronze', copper, '#8d6a4c'][j], 3.15 + j * 0.42, 0.84, 1.915,
          [[0.10, 0], [0.16, 0.08], [0.14, 0.20], [0.10, 0.22]], 7);
      }
      b.lathe(copper, 1.25, 0.84, 2.415, [[0.14, 0], [0.19, 0.08], [0.17, 0.22], [0.12, 0.24]], 8);
      b.lathe('bronze', 2.15, 0.84, 2.415, [[0.12, 0], [0.16, 0.06], [0.13, 0.17]], 8);
      for (let j = 0; j < 3; j++) b.disc('porcelain', 3.05, 0.84, 2.415 + j * 0.036, 0.16, 0.14, 0.028, 9);
      // Counter base, tiled front and steel top.
      b.box('umber', 2.31, 0.08, 0.94, 3.86, 1.00, 0.64);
      b.box('slate', 2.31, 0.04, 0.94, 3.92, 0.10, 0.70);
      b.box('faience', 2.31, 0.14, 1.255, 3.62, 0.86, 0.035);
      for (let j = 0; j < 5; j++) {
        const u = 1.00 + j * 0.65;
        b.quad(j % 2 ? 'ivory' : 'azure',
          [u, 0.86, 1.283], [u + 0.14, 0.71, 1.283],
          [u, 0.56, 1.283], [u - 0.14, 0.71, 1.283]);
      }
      b.box('steel', 2.31, 1.06, 0.94, 4.00, 0.075, 0.76);
      b.box('#a9653d', 2.31, 1.055, 1.33, 3.96, 0.025, 0.025);

      // Big copper cauldron (dig) on the counter, with soup, cinnamon and ladle.
      const du = 1.55, dv = 0.93, dy = 1.135;
      b.lathe('#9d5b36', du, dv, dy, [[0.25, 0], [0.36, 0.10], [0.43, 0.34], [0.46, 0.58], [0.44, 0.69]], 16);
      b.lathe(copper, du, dv, dy + 0.04, [[0.34, 0], [0.41, 0.28], [0.45, 0.56], [0.46, 0.62]], 16);
      b.disc('bronze', du, dv, dy + 0.68, 0.47, 0.47, 0.055, 16);
      b.disc('#d9ae68', du, dv, dy + 0.70, 0.40, 0.40, 0.012, 16);
      for (let j = 0; j < 4; j++) {
        const v0 = dv - 0.28 + j * 0.17;
        b.rod('#5a3520', [du - 0.28 + (j % 2) * 0.08, dy + 0.717, v0],
          [du + 0.02, dy + 0.719, v0 + 0.045 * (j % 2 ? 1 : -1)], 0.014, 0.012, 4);
        b.rod('#5a3520', [du + 0.02, dy + 0.719, v0 + 0.045 * (j % 2 ? 1 : -1)],
          [du + 0.30 - (j % 2) * 0.06, dy + 0.717, v0], 0.012, 0.012, 4);
      }
      b.rod('steel', [du + 0.16, dy + 0.74, dv - 0.05], [du + 0.36, dy + 0.95, dv + 0.04], 0.034, 0.028, 6);
      b.rod('umber', [du + 0.36, dy + 0.95, dv + 0.04], [du + 0.78, dy + 1.35, dv + 0.20], 0.04, 0.03, 6);
      b.rod('bronze', [du + 0.78, dy + 1.35, dv + 0.20], [du + 0.86, dy + 1.32, dv + 0.22], 0.03, 0.018, 5);
      // Stack of serving bowls.
      for (let j = 0; j < 5; j++) {
        b.lathe('ivory', 3.30, 1.02, 1.135 + j * 0.045,
          [[0.10, 0], [0.16, 0.05], [0.20, 0.12]], 8);
      }
      // Bread basket with flat rounds.
      b.lathe('#b8874c', 2.72, 1.05, 1.135, [[0.20, 0], [0.27, 0.07], [0.25, 0.15]], 10);
      for (let j = 0; j < 3; j++) {
        b.disc(j % 2 ? '#d8a55e' : '#e3b874', 2.72 + j * 0.035, 1.05 - j * 0.02,
          1.26 + j * 0.035, 0.24, 0.22, 0.032, 10);
      }
      // Menu board hanging over the ash counter.
      b.box('umber', 3.55, 2.14, 1.00, 1.14, 0.46, 0.06);
      b.box('bronze', 3.55, 2.58, 1.00, 1.20, 0.04, 0.08);
      for (const u of [3.20, 3.90]) b.rod('bronze', [u, 2.60, 1.00], [u, 3.06, 1.00], 0.016, 0.016, 4);
      b.sign(3.55, 2.37, 1.04, 1.04, 0.26, 'آش رشته و حلیم', 'ASH RESHTEH & HALEEM',
        '#183d30', '#f4e7be');
      // One lantern over the cauldron.
      b.rod('bronze', [1.55, 3.06, 1.02], [1.55, 2.70, 1.02], 0.016, 0.016, 4);
      b.lathe('goldLight', 1.55, 1.02, 2.30, [[0.05, 0], [0.14, 0.08], [0.16, 0.26], [0.06, 0.36]], 6);
      b.lathe('bronze', 1.55, 1.02, 2.68, [[0.19, 0], [0.10, 0.08], [0, 0.15]], 6);
      b.lathe('bronze', 1.55, 1.02, 2.22, [[0, 0], [0.16, 0.05], [0.05, 0.08]], 6);

      // ---- Ground-floor cornice, tile band and dentils ----
      b.box('faience', 0, 3.84, 0.77, 9.78, 0.16, 0.62);
      for (let j = 0; j < 11; j++) {
        const u = -4.5 + j * 0.9;
        b.quad(j % 2 ? 'azure' : 'goldLight',
          [u, 4.00, 1.085], [u + 0.13, 3.92, 1.085],
          [u, 3.84, 1.085], [u - 0.13, 3.92, 1.085]);
      }
      b.box(brickDark, 0, 4.00, 0.80, 9.86, 0.18, 0.72);
      for (let j = 0; j < 13; j++) {
        const u = -4.56 + j * 0.76;
        b.box('#874f3e', u, 3.98, 1.00, 0.30, 0.16, 0.34);
      }

      // ---- Upper brick floor: two orosi stained-glass windows ----
      for (const uc of [-2.45, 2.45]) {
        b.box('umber', uc, 4.55, 0.70, 2.82, 2.44, 0.26);
        b.box('#23474b', uc, 4.68, 0.84, 2.48, 2.16, 0.05);
        const glass = ['azure', '#2f6a71', '#d69a54', '#b85e48', 'teal', '#e0b06a'];
        for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
          const col = Math.min(c, 3 - c), row = Math.min(r, 3 - r);
          const key = glass[(col * 2 + row) % glass.length];
          b.box(key, uc - 0.96 + c * 0.64, 4.92 + r * 0.56, 0.87, 0.54, 0.46, 0.02);
          if ((r + c) % 3 === 0) {
            b.quad('goldLight', [uc - 0.96 + c * 0.64, 4.98 + r * 0.56, 0.885],
              [uc - 0.86 + c * 0.64, 4.98 + r * 0.56, 0.885],
              [uc - 0.96 + c * 0.64, 5.08 + r * 0.56, 0.885],
              [uc - 1.06 + c * 0.64, 4.98 + r * 0.56, 0.885]);
          }
        }
        for (const du of [-0.64, 0, 0.64]) b.box('umber', uc + du, 4.66, 0.89, 0.10, 2.20, 0.06);
        for (const y of [5.15, 5.71, 6.27]) b.box('umber', uc, y, 0.89, 2.56, 0.10, 0.06);
        b.box('porcelain', uc, 4.44, 0.84, 2.96, 0.12, 0.44);
        b.box('umber', uc, 6.88, 0.82, 2.96, 0.14, 0.34);
        b.box('bronze', uc, 6.90, 1.00, 2.70, 0.05, 0.05);
      }
      // Central faience tile panel between the windows.
      b.box('bronze', 0, 4.66, 0.70, 1.78, 2.34, 0.12);
      b.box('faience', 0, 4.74, 0.76, 1.58, 2.16, 0.06);
      for (let j = 0; j < 16; j++) {
        const a = j * Math.PI / 8, r1 = j % 2 ? 0.60 : 0.43;
        const ca = Math.cos(a), sa = Math.sin(a), ta = 0.065, tb = 0.032;
        const p = (r, t) => [r * ca - t * sa, 5.80 + r * sa + t * ca, 0.797];
        b.quad(['azure', 'ivory', 'goldLight', 'teal'][j % 4],
          p(0.15, ta), p(r1, tb), p(r1, -tb), p(0.15, -ta));
      }
      for (const s of [-1, 1]) b.box('azure', s * 0.72, 4.84, 0.798, 0.07, 1.96, 0.025);
      for (const y of [5.08, 6.56]) {
        b.quad('cobalt', [0, y + 0.18, 0.80], [0.16, y, 0.80],
          [0, y - 0.18, 0.80], [-0.16, y, 0.80]);
        b.quad('ivory', [0, y + 0.09, 0.805], [0.08, y, 0.805],
          [0, y - 0.09, 0.805], [-0.08, y, 0.805]);
      }

      // Edge tile strips, brick top cornice and roof crest.
      for (const s of [-1, 1]) {
        b.box(brickDark, s * 4.72, 4.12, 0.74, 0.30, 3.20, 0.32);
        b.box('faience', s * 4.72, 4.58, 0.90, 0.16, 2.50, 0.035);
        for (let j = 0; j < 4; j++) {
          b.quad(j % 2 ? 'azure' : 'goldLight',
            [s * 4.72, 4.86 + j * 0.56 + 0.13, 0.922], [s * 4.72 + 0.075, 4.86 + j * 0.56, 0.922],
            [s * 4.72, 4.86 + j * 0.56 - 0.13, 0.922], [s * 4.72 - 0.075, 4.86 + j * 0.56, 0.922]);
        }
      }
      b.box('faience', 0, 7.16, 0.78, 9.68, 0.16, 0.62);
      b.box('#9b5f49', 0, 7.32, 0.82, 9.86, 0.24, 0.78);
      b.box('bronze', 0, 7.32, 1.20, 9.88, 0.06, 0.06);
      for (let j = 0; j < 15; j++) {
        const u = -4.62 + j * 0.66;
        b.box('#874f3e', u, 7.22, 1.06, 0.28, 0.16, 0.34);
      }
      b.box('#9b5f49', 0, 7.56, 0.78, 3.2, 0.18, 0.52);
      b.quad('azure', [0, 7.92, 0.79], [0.34, 7.68, 0.79],
        [0, 7.44, 0.79], [-0.34, 7.68, 0.79]);
      b.quad('goldLight', [0, 7.84, 0.80], [0.17, 7.68, 0.80],
        [0, 7.52, 0.80], [-0.17, 7.68, 0.80]);
      // Copper downspouts at the edges.
      for (const s of [-1, 1]) {
        b.rod('bronze', [s * 4.82, 0.45, 0.94], [s * 4.82, 7.28, 0.94], 0.055, 0.055, 6);
        for (const y of [1.4, 3.7, 6.1]) b.box('bronze', s * 4.82, y, 0.94, 0.16, 0.06, 0.10);
      }
    },
  },
];
