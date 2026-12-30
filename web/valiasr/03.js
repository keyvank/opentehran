// 1.00–1.50 km. Wall edges: scene.pack via target/valiasr/03.txt; trades,
// cinemas and postal district: data/search.gz. The displays, film artwork
// and bilingual lettering are original; elevations fitted to the map lots.
export default [
  {
    // The computer and phone traders on the south approach (1,063–1,101 m).
    // An exploded circuit-board display, not a reconstruction of a tenant.
    frame: '03C',
    solids: [[0, 0.34, 11.84, 0.68], [-3.34, 0.94, 4.12, 0.8], [3.34, 0.94, 4.12, 0.8]],
    draw(b) {
      const pcb = '#104e53', trace = '#d7b574', edge = '#112631';
      b.box(edge, 0, -0.06, 0.21, 11.84, 3.48, 0.33);
      b.box(pcb, 0, 3.42, 0.24, 11.84, 4.24, 0.4);
      b.box('steel', 0, 7.66, 0.45, 12.02, 0.14, 0.88);
      b.floor(edge, 0, 0.45, 12.02, 0.88, 7.66);
      b.box(edge, 0, 2.43, 0.74, 11.9, 1.02, 1.38);
      b.floor('steel', 0, 0.74, 11.9, 1.38, 2.43);
      b.box('fluorescent', 0, 2.38, 1.29, 11.56, 0.055, 0.07);
      b.box('jade', 0, 3.43, 1.42, 11.86, 0.065, 0.075);
      b.sign(-3.34, 2.95, 1.446, 4.64, 0.84, 'رایانه و قطعات', 'COMPUTERS & PARTS', '#163448');
      b.sign(3.34, 2.95, 1.446, 4.64, 0.84, 'تعمیرات موبایل', 'PHONE REPAIRS', '#163448');

      // The tracks turn at 45 degrees and terminate in plated through-holes.
      for (const s of [-1, 1]) {
        for (let i = 0; i < 9; i++) {
          const y = 5.57 + (i - 4) * 0.22, dy = Math.sign(i - 4) * (0.33 + Math.abs(i - 4) * 0.095);
          const x = 1.6 + (4 - Math.abs(i - 4)) * 0.4, end = 5.44 - (i % 3) * 0.52;
          const path = [[s * 1.05, y, 0.49], [s * x, y, 0.49],
            [s * (x + Math.abs(dy)), y + dy, 0.49], [s * end, y + dy, 0.49]];
          for (let j = 0; j < 3; j++) {
            if (i !== 4 || j !== 1) b.rod(i % 3 ? trace : 'jade', path[j], path[j + 1], 0.036, 0.036, 4);
          }
          b.box(trace, s * end, y + dy - 0.096, 0.5, 0.19, 0.19, 0.08);
          b.box(i % 3 ? edge : 'light', s * end, y + dy - 0.042, 0.55, 0.084, 0.084, 0.045);
          b.box('steel', s * 1.14, y - 0.054, 0.58, 0.46, 0.108, 0.21);
          b.box('steel', (i - 4) * 0.22, 5.57 + s * 1.13 - 0.21, 0.58, 0.108, 0.42, 0.21);
        }
        b.box('steel', s * 5.69, -0.03, 0.48, 0.2, 2.46, 0.34);
        b.box('#425e66', s * 0.53, 0.09, 0.43, 0.98, 2.29, 0.1);
        b.box('steel', s * 0.14, 0.86, 0.56, 0.055, 0.59, 0.13);
        b.box('#285266', s * 3.34, 0.13, 0.45, 4.31, 2.22, 0.14);
        b.box('metal', s * 3.34, -0.03, 0.93, 4.1, 0.76, 0.78);
        b.box('steel', s * 3.34, 0.72, 0.93, 4.12, 0.09, 0.81);
        for (let i = 0; i < 4; i++) {
          const u = s * (1.84 + i);
          b.box('#192b34', u, 0.09, 1.33, 0.93, 0.57, 0.018);
          b.box('jade', u, 0.57, 1.35, 0.29, 0.026, 0.02);
        }
      }
      b.box('#172229', 0, 4.47, 0.72, 2.2, 2.2, 0.48);
      b.box('#35444a', 0, 4.7, 0.99, 1.74, 1.74, 0.11);
      b.box('bronze', 0, 4.88, 1.07, 1.38, 1.38, 0.08);
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++)
        b.box((i + j) % 3 ? 'cobalt' : 'azure', -0.48 + i * 0.32, 4.95 + j * 0.32, 1.12, 0.29, 0.29, 0.052);

      // Hinged laptop lids, key rows and a wall of colour samples on stands.
      for (let i = 0; i < 4; i++) {
        const x = -4.81 + i * 0.98;
        b.box('steel', x, 0.81, 1, 0.64, 0.044, 0.44);
        for (let j = 0; j < 4; j++) b.box('slate', x, 0.855, 0.86 + j * 0.054, 0.52, 0.009, 0.04);
        b.quad(edge, [x - 0.32, 0.84, 0.8], [x + 0.32, 0.84, 0.8],
          [x + 0.32, 1.27, 0.68], [x - 0.32, 1.27, 0.68]);
        b.quad(i % 2 ? 'azure' : 'jade', [x - 0.29, 0.88, 0.8], [x + 0.29, 0.88, 0.8],
          [x + 0.29, 1.24, 0.7], [x - 0.29, 1.24, 0.7]);
      }
      for (let row = 0; row < 3; row++) {
        const y = 0.84 + row * 0.46;
        b.box('steel', 3.34, y, 0.82, 3.76, 0.05, 0.68);
        for (let i = 0; i < 8; i++) {
          const x = 1.74 + i * 0.46;
          b.box(edge, x, y + 0.05, 0.95, 0.17, 0.31, 0.046);
          b.box(['jade', 'rose', 'orange', 'azure', 'plum'][(i + row) % 5], x, y + 0.09, 0.98, 0.145, 0.24, 0.014);
        }
      }
    },
  },
  {
    // Qods, SW of the island, on the mapped chamfer. Stone upper block,
    // dark horizontal cuts, split hoarding and shutter from the two views:
    // https://commons.wikimedia.org/wiki/File:Qods_Cinema_Tehran_1.jpg
    // https://commons.wikimedia.org/wiki/File:Qods_Cinema_Tehran_2.jpg
    frame: '03D',
    pin: ['Valiasr · Qods Cinema', 'ولیعصر · سینما قدس', 'cinema',
      'Look for the two wide film banners on the southwest corner.',
      'Ghods Quds Polidor Polydor Cinema سینما پولیدور میدان ولیعصر'],
    eye: [-1.4, 11.6], pitch: 0.295,
    solids: [[0, 0.35, 9.86, 0.7], [-3.52, 0.82, 1.98, 0.72], [1.01, 0.82, 6.52, 0.4]],
    draw(b) {
      const sand = '#c9b396', dark = '#453931', bronze = '#826549';
      b.box(dark, 0, -0.04, 0.21, 9.86, 17.68, 0.34);
      // Stepped parapet and deep brow lines over three recessed ribbons.
      for (const y of [8.14, 11.13, 14.12]) {
        b.box('#483f36', 0, y, 0.49, 9.7, 0.97, 0.28);
        for (let j = 0; j < 10; j++) {
          const x = -4.32 + j * 0.96;
          b.box(j % 4 ? '#474948' : '#65635a', x, y + 0.09, 0.65, 0.86, 0.74, 0.11);
          b.box(bronze, x - 0.45, y + 0.04, 0.73, 0.058, 0.89, 0.18);
        }
        b.box(sand, 0, y + 0.97, 0.55, 9.8, 2.02, 1.02);
        b.floor(bronze, 0, 0.55, 9.8, 1.02, y + 0.97);
        b.box('#ecd4b4', 0, y + 2.87, 0.59, 9.84, 0.12, 1.1);
        for (let i = -3; i <= 3; i++)
          b.box('#af987d', i * 1.27, y + 1, 1.065, 0.024, 1.86, 0.022);
      }
      b.box('#785442', -0.81, 17.11, 0.44, 6.96, 1.74, 0.69);
      b.box(bronze, -0.81, 18.85, 0.46, 7.1, 0.12, 0.82);
      b.box(sand, 0, 6.14, 0.54, 9.84, 2.06, 0.98);
      b.box('#e1c8a9', 0, 7.96, 0.69, 9.92, 0.19, 1.24);
      b.sign(0, 7.05, 1.05, 5.45, 1.32, 'سینما قدس', 'QODS CINEMA', '#ccb698', '#532e29');

      // A sunset over the city on one side and two paper kites on the other.
      b.box(dark, 0, 3.5, 0.6, 9.62, 2.67, 1.07);
      b.box('#983844', -2.02, 3.65, 1.14, 5.23, 2.36, 0.04);
      b.box('#44345c', 2.93, 3.65, 1.14, 3.38, 2.36, 0.04);
      b.box('ivory', 0.91, 3.66, 1.16, 0.46, 2.35, 0.07);
      for (let i = 0; i < 18; i++) {
        const a = i * Math.PI / 9, t = a + Math.PI / 9;
        b.quad('#ffd588', [-2.7, 4.88, 1.17], [-2.7 + 0.89 * Math.cos(a), 4.88 + 0.89 * Math.sin(a), 1.17],
          [-2.7 + 0.89 * Math.cos(t), 4.88 + 0.89 * Math.sin(t), 1.17], [-2.7, 4.88, 1.17]);
      }
      for (let i = 0; i < 19; i++) {
        const x = -4.47 + i * 0.27, h = 0.37 + ((i * 73) % 11) * 0.065;
        b.box(i % 3 ? '#3d2541' : '#653248', x, 3.66, 1.198, 0.275, h, 0.035);
        b.box('honey', x, 3.52 + h, 1.223, 0.075, 0.056, 0.012);
      }
      b.rod('#3d2541', [-1.44, 3.71, 1.23], [-1.44, 5.64, 1.23], 0.106, 0.022, 5);
      b.box('#3d2541', -1.44, 4.98, 1.24, 0.38, 0.21, 0.058);
      for (const [x, y, r] of [[2.24, 5.26, 0.62], [3.83, 4.87, 0.48]]) {
        for (const s of [-1, 1]) {
          b.quad(s > 0 ? 'ivory' : 'jade', [x, y - r, 1.21], [x + s * r * 0.7, y + 0.18, 1.2],
            [x, y + r, 1.21], [x, y, 1.23]);
        }
        b.rod('ivory', [x, y - r, 1.21], [x - 0.38, 4.09, 1.21], 0.013, 0.013, 4);
        b.rod('ivory', [x - 0.38, 4.09, 1.21], [x - 0.16, 3.7, 1.21], 0.013, 0.013, 4);
      }
      b.sign(-3.52, 5.65, 1.25, 1.84, 0.44, 'غروب شهر', 'CITY AT DUSK', '#802f44');
      b.sign(3.73, 5.65, 1.25, 1.55, 0.41, 'بادبادک‌ها', 'KITES', '#40345c');
      b.box(sand, 0, 3.08, 0.78, 9.89, 0.44, 1.36);
      b.floor('#6c5642', 0, 0.78, 9.89, 1.36, 3.08);
      b.box('goldLight', 0, 3.035, 1.35, 9.5, 0.05, 0.08);

      // Fluted roller, stone threshold, bronze box office and speaking grille.
      b.box('#898886', 1.01, 0.18, 0.55, 6.52, 2.9, 0.19);
      for (let i = 0; i < 23; i++)
        b.box(i % 2 ? '#bcb6a8' : '#aba699', 1.01, 0.23 + i * 0.122, 0.67, 6.43, 0.09, 0.056);
      b.box('pavers', 1.01, -0.05, 0.8, 6.52, 0.26, 0.44);
      b.box(bronze, -3.52, 0, 0.7, 1.88, 2.98, 0.65);
      b.box('#223038', -3.52, 1.01, 1.04, 1.56, 1.24, 0.12);
      b.box('steel', -3.52, 0.95, 0.96, 1.97, 0.09, 0.44);
      for (let i = -2; i <= 2; i++) b.box('bronze', -3.52, 1.57 + i * 0.051, 1.11, 0.33, 0.021, 0.03);
      b.sign(-3.52, 2.57, 1.05, 1.66, 0.48, 'گیشه', 'BOX OFFICE', '#47352c');
    },
  },
  {
    // Flower market pin (718,-1280) lies inside this lot. Two temporary
    // handcarts on its west apron; no attribution of a shopfront or stall.
    frame: '03F',
    pin: ['Valiasr · Flower Carts', 'ولیعصر · چرخ‌دستی‌های گل', 'shop',
      'Find the tulip carts under the folded canopies east of the square.',
      'Bazar Gol Tehran flowers tulips بازار گل تهران لاله'],
    eye: [-2.3, 10.1], aim: [0, 2.2], pitch: 0.095,
    solids: [[0, 0.31, 10.3, 0.62], [-2.16, 2.5, 3.12, 1.64], [2.16, 2.5, 3.12, 1.64]],
    draw(b) {
      const fir = '#21524b', rim = '#75492e';
      b.box(fir, 0, -0.03, 0.26, 10.3, 4.98, 0.43);
      for (let i = -5; i <= 5; i++) {
        const x = i * 0.91;
        b.box('#35695a', x, 0.15, 0.49, 0.84, 4.47, 0.045);
        for (const s of [-1, 1])
          b.rod('#b39362', [x + s * 0.4, 0.32, 0.54], [x - s * 0.4, 4.47, 0.54], 0.031, 0.031, 4);
      }
      b.box(rim, 0, 4.83, 0.49, 10.5, 0.2, 0.88);
      b.floor('earth', 0, 0.49, 10.5, 0.88, 4.83);
      b.box('ivory', 0, 3.79, 0.8, 4.48, 1, 0.74);
      b.sign(0, 4.29, 1.186, 4.36, 0.91, 'گل‌های فصلی', 'SEASONAL FLOWERS', '#265e50');

      for (const s of [-1, 1]) {
        const x = s * 2.16, tint = s < 0 ? '#b13849' : '#148582';
        b.box(fir, x, 0.61, 2.5, 2.8, 0.31, 1.23);
        b.box('#d09b64', x, 0.91, 2.5, 2.92, 0.095, 1.31);
        for (const side of [-1, 1]) {
          const u = x + side * 0.91;
          b.box('iron', u, 0.32, 2.5, 0.1, 0.41, 1.38);
          for (const z of [1.79, 3.21]) {
            for (let i = 0; i < 10; i++) {
              const a = i * Math.PI / 5, t = a + Math.PI / 5;
              const p = [u + 0.33 * Math.cos(a), 0.35 + 0.33 * Math.sin(a), z];
              b.rod(rim, p, [u + 0.33 * Math.cos(t), 0.35 + 0.33 * Math.sin(t), z], 0.041, 0.041, 4);
              b.rod('bronze', [u, 0.35, z], p, 0.016, 0.016, 4);
            }
            b.box('honey', u, 0.29, z, 0.12, 0.12, 0.115);
          }
        }
        // Alternating folds rise to a brass hub and dip at the points.
        b.rod('bronze', [x, 0.84, 2.4], [x, 3.91, 2.4], 0.049, 0.044, 6);
        for (let i = 0; i < 16; i++) {
          const a = Math.PI * i / 8, t = a + Math.PI / 8;
          const u = x + 1.95 * Math.cos(a), v = 2.4 + 1.58 * Math.sin(a);
          const y = i % 2 ? 3.08 : 2.78, next = i % 2 ? 2.78 : 3.08;
          const p = [u, y, v], q = [x + 1.95 * Math.cos(t), next, 2.4 + 1.58 * Math.sin(t)];
          b.quad(i % 4 < 2 ? tint : '#ffebc9', p, q,
            [x + 0.15 * Math.cos(t), 3.63, 2.4 + 0.15 * Math.sin(t)],
            [x + 0.15 * Math.cos(a), 3.63, 2.4 + 0.15 * Math.sin(a)]);
          b.rod('bronze', p, q, 0.018, 0.018, 4);
          if (!(i % 2)) b.rod('bronze', [x, 3.6, 2.4], p, 0.023, 0.018, 4);
        }
        b.lathe('honey', x, 2.4, 3.59, [[0.18, 0], [0.09, 0.19], [0.01, 0.37]], 8);
        b.box(tint, x, 0.59, 3.135, 1.41, 0.33, 0.055);
        b.sign(x, 0.76, 3.18, 1.36, 0.31, s < 0 ? 'لاله سرخ' : 'لاله زرد',
          s < 0 ? 'RED TULIPS' : 'YELLOW TULIPS', tint);
        for (let i = 0; i < 5; i++) {
          const u = x + (i - 2) * 0.53, v = i % 2 ? 2.18 : 2.75;
          const y = 1.36 + (i % 2) * 0.19;
          b.lathe(i % 2 ? 'bronze' : 'steel', u, v, 1, [[0.15, 0], [0.226, y - 1], [0.243, y - 0.96]], 7);
          b.disc(fir, u, v, y, 0.22, 0.22, 0.034, 7);
          for (let j = 0; j < 6; j++) {
            const a = j * 2.4 + i, h = y + 0.31 + (j % 3) * 0.105;
            const dx = 0.215 * Math.cos(a), dz = 0.215 * Math.sin(a);
            const X = u + dx, Z = v + dz;
            b.rod('leaf', [u + dx * 0.4, y, v + dz * 0.4], [X, h, Z], 0.013, 0.01, 4);
            b.quad('#659447', [u, y, v], [X - 0.04, h - 0.18, Z],
              [X + dx * 0.63, h - 0.047, Z + dz * 0.6], [X + 0.03, h - 0.19, Z]);
            b.lathe(j === 3 ? 'ivory' : s < 0 ? 'rose' : 'honey', X, Z, h - 0.04,
              [[0.02, 0], [0.091, 0.086], [0.072, 0.184]], 5);
          }
        }
      }
    },
  },
  {
    // Postal district 14 (616,-1405). A public stamp relief and letter
    // drops on the street edge, not the office building or a historic issue.
    frame: '03K',
    solids: [[0, 0.27, 10.92, 0.54], [-3.36, 0.86, 1.2, 0.8], [3.36, 0.86, 1.2, 0.8]],
    draw(b) {
      const navy = '#193651', yellow = '#f7be28', paper = '#fff2d6';
      b.box(navy, 0, -0.08, 0.31, 10.92, 5.82, 0.4);
      b.box('steel', 0, 5.71, 0.49, 11.15, 0.16, 0.92);
      b.floor(navy, 0, 0.49, 11.15, 0.92, 5.71);
      // Perforated sheet with three panels of one continuous Alborz view.
      for (let i = -1; i <= 1; i++) {
        const x = i * 3.37;
        b.box(paper, x, 2.15, 0.76, 3.08, 3.08, 0.84);
        for (let j = -6; j <= 6; j++) {
          for (const s of [-1, 1]) {
            b.box(paper, x + j * 0.232, 3.63 + 1.54 * s, 1.14, 0.153, 0.12, 0.08);
            b.box(paper, x + s * 1.54, 3.61 + 0.232 * j, 1.14, 0.12, 0.153, 0.08);
          }
        }
        b.box('#498dac', x, 2.31, 1.194, 2.76, 2.76, 0.032);
        for (let k = 0; k < 16; k++) {
          const a = k * Math.PI / 8, t = a + Math.PI / 8;
          b.quad('#ffc153', [x + 0.52, 4.33, 1.22], [x + 0.52 + 0.47 * Math.cos(a), 4.33 + 0.47 * Math.sin(a), 1.22],
            [x + 0.52 + 0.47 * Math.cos(t), 4.33 + 0.47 * Math.sin(t), 1.22], [x + 0.52, 4.33, 1.22]);
        }
        const peak = x - 0.31 + 0.31 * i, h = 4.79 - Math.abs(i) * 0.69;
        for (const s of [-1, 1]) {
          const e = x + s * 1.38;
          b.quad(s > 0 ? '#2b4763' : '#6ebbb4', [peak, 2.31, 1.24], [e, 2.31, 1.24],
            [e, 3.12, 1.24], [peak, h, 1.24]);
          b.quad(paper, [peak, h, 1.26], [peak + 0.39 * (e - peak), h - 0.39 * (h - 3.12), 1.26],
            [peak + 0.13 * s, h - 0.24, 1.26], [peak, h - 0.51, 1.26]);
        }
        b.quad('#165c58', [x - 1.38, 2.31, 1.28], [x + 1.38, 2.31, 1.28],
          [x + 1.38, 3 + i * 0.27, 1.28], [x - 1.38, 2.78 - i * 0.32, 1.28]);
        b.sign(x, 2.53, 1.305, 1.41, 0.36, ['البرز', 'دماوند', 'تهران'][i + 1],
          ['ALBORZ', 'DAMAVAND', 'TEHRAN'][i + 1], '#165c58');
      }
      b.sign(0, 1.48, 0.535, 3.9, 0.94, 'منطقه پستی ۱۴', 'POSTAL DISTRICT 14', navy, paper);
      b.box('ivory', 0, 0.39, 0.535, 10.54, 0.33, 0.04);
      for (let j = -10; j <= 10; j++) {
        const x = j * 0.49;
        b.quad(j % 2 ? 'red' : 'enamelBlue', [x - 0.2, 0.39, 0.57], [x, 0.39, 0.57],
          [x + 0.22, 0.72, 0.57], [x + 0.02, 0.72, 0.57]);
      }
      for (const s of [-1, 1]) {
        const x = 3.36 * s;
        b.box('iron', x, 0, 0.9, 0.47, 0.48, 0.48);
        b.box(yellow, x, 0.44, 0.86, 1.1, 1.34, 0.72);
        b.box('#d7991f', x, 1.78, 0.86, 1.2, 0.09, 0.8);
        b.box(navy, x, 1.42, 1.23, 0.85, 0.102, 0.045);
        b.box('steel', x, 1.53, 1.285, 0.93, 0.041, 0.19);
        b.box(paper, x, 0.92, 1.23, 0.64, 0.37, 0.043);
        for (const k of [-1, 1])
          b.rod(navy, [x, 1.045, 1.26], [x + 0.31 * k, 1.28, 1.26], 0.018, 0.018, 4);
      }
    },
  },
  {
    // Esteghlal (formerly Empire), 638,-1461 → 642,-1488. Long projecting
    // brow, green ribbon, pale left pier, dark recessed doors and broad steps:
    // https://commons.wikimedia.org/wiki/File:Esteghlal_Cinema_1.jpg
    // https://commons.wikimedia.org/wiki/File:Esteghlal_Cinema_2.jpg
    // https://commons.wikimedia.org/wiki/File:Esteghlal_Cinema_3.jpg
    frame: '03O',
    pin: ['Valiasr · Esteghlal Cinema', 'ولیعصر · سینما استقلال', 'cinema',
      'The old Empire cinema north of the square, with green glazing above the entrance steps.',
      'Esteqlal Esteglal Movie Theater Empire Cinema سینما امپایر استقلال'],
    eye: [1.4, 10.1], aim: [-0.5, 1.4], pitch: 0.274,
    solids: [[0, 0.49, 19.62, 0.98], [0.96, 1.91, 13.78, 2.16], [-7.55, 1.11, 3.18, 0.48]],
    draw(b) {
      const stone = '#d8c6ae', green = '#4f7368', trim = '#373e39', glass = '#162326';
      b.box(trim, 0, -0.04, 0.22, 19.62, 9.63, 0.39);
      b.box(stone, -7.34, -0.03, 0.65, 4.93, 8.87, 0.64);
      for (let i = 0; i < 6; i++)
        b.box('#b6a48a', -7.34, 0.45 + i * 1.42, 0.97, 4.93, 0.021, 0.024);
      // The steel window strips are set back between pale cantilevered bands.
      for (const [y, h] of [[3.83, 1.92], [6.65, 1.13]]) {
        for (let i = 0; i < 12; i++) {
          const x = -4.22 + 1.214 * i;
          b.box(i % 4 === 2 ? '#648277' : green, x, y, 0.78, 1.18, h, 0.37);
          b.quad('#789686', [x - 0.566, y + 0.09, 0.98], [x - 0.36, y + 0.09, 0.98],
            [x + 0.42, y + h - 0.08, 0.98], [x + 0.22, y + h - 0.08, 0.98]);
          b.box(trim, x - 0.6, y, 0.84, 0.065, h, 0.52);
        }
        b.box('#cab79b', 2.42, y + h, 0.98, 14.69, 0.89, 1.56);
        b.floor('#776957', 2.42, 0.98, 14.69, 1.56, y + h);
        b.box('ivory', 2.42, y + h + 0.76, 1.74, 14.72, 0.105, 0.12);
      }
      b.box('#476156', 0, 8.62, 1.19, 19.66, 0.73, 2.21);
      b.floor(trim, 0, 1.19, 19.66, 2.21, 8.62);
      b.box('#263f38', 0, 9.32, 1.29, 19.88, 0.35, 2.51);
      b.box('#afb799', 0, 9.67, 1.29, 19.88, 0.086, 2.51);
      b.box(stone, 0, 3.13, 1.49, 19.64, 0.71, 2.83);
      b.floor('#5e584d', 0, 1.49, 19.64, 2.83, 3.13);
      b.box(trim, 0, 3.18, 2.92, 19.68, 0.18, 0.12);
      for (let i = -7; i <= 7; i++) {
        b.box('light', i * 1.21, 3.07, 2.57, 0.58, 0.07, 0.11);
        b.box('steel', i * 1.21, 3.09, 1.31, 0.055, 0.055, 1.76);
      }
      b.sign(-7.34, 6.87, 1.005, 4.57, 1.37, 'سینما استقلال', 'ESTEGHLAL CINEMA', '#ddccb3', '#253f38');

      // Pale south pier: raised concert poster, strings passing through
      // a pair of sound holes. The reed shadows continue behind the title.
      b.box(trim, -7.42, 2.42, 1.08, 3.96, 3.39, 0.18);
      b.box('#714665', -7.42, 2.55, 1.19, 3.7, 3.12, 0.07);
      for (let i = 0; i < 16; i++) {
        const a = i * Math.PI / 8, t = a + Math.PI / 8;
        for (const [x, y, r, key] of [[-7.9, 4.63, 0.74, '#d8a369'], [-7.23, 4.99, 0.54, '#d8a369'],
          [-7.9, 4.63, 0.24, '#4b2639'], [-7.23, 4.99, 0.15, '#4b2639']]) {
          const v = 1.24 + (r < 0.3 ? 0.03 : 0);
          b.quad(key, [x, y, v], [x + r * Math.cos(a), y + r * Math.sin(a), v],
            [x + r * Math.cos(t), y + r * Math.sin(t), v], [x, y, v]);
        }
      }
      for (let i = -2; i <= 2; i++)
        b.rod('ivory', [-8.31, 4.42 + i * 0.059, 1.31], [-5.92, 5.58 + i * 0.059, 1.31], 0.013, 0.013, 4);
      b.sign(-7.49, 4.09, 1.328, 2.77, 0.56, 'ساز خاموش', 'THE SILENT TAR', '#492439');
      b.box('#8a3439', -7.55, 0.39, 1.085, 3.13, 1.84, 0.21);
      b.box(glass, -7.55, 0.98, 1.21, 2.37, 0.87, 0.07);
      b.box('steel', -7.55, 0.91, 1.2, 2.66, 0.07, 0.29);
      b.sign(-7.55, 2.06, 1.214, 1.58, 0.32, 'فروش بلیت', 'TICKETS', '#8a3439');

      // Three broad risers, inset foyer with a red return, two pairs of
      // push doors, brass handrails and individual film cases on the right.
      for (let i = 0; i < 3; i++) {
        const depth = 2.68 - i * 0.38;
        b.box(i % 2 ? '#c1afa0' : '#b2a399', 0.96, -0.04, 0.31 + depth / 2, 13.78, 0.22 + 0.15 * i, depth);
        b.box('ivory', 0.96, 0.14 + i * 0.15, 0.316 + depth, 13.75, 0.032, 0.03);
      }
      b.box('#8c3a3b', -4.75, 0.47, 0.63, 1.94, 2.66, 0.54);
      b.box('#b95e55', -4.75, 0.54, 0.91, 1.69, 2.45, 0.1);
      for (let i = 0; i < 6; i++) {
        const u = -2.85 + 1.38 * i;
        b.box(glass, u, 0.48, 0.61, 1.31, 2.57, 0.33);
        b.box('#314844', u, 2.55, 0.79, 1.24, 0.41, 0.067);
        b.box('steel', u - 0.67, 0.47, 0.82, 0.08, 2.66, 0.16);
        b.box('bronze', u, 1.39, 0.86, 1.19, 0.087, 0.14);
        b.box('bronze', u + (i % 2 ? -0.49 : 0.49), 1.16, 0.9, 0.056, 0.59, 0.11);
      }
      b.sign(0.6, 2.79, 0.95, 2.07, 0.43, 'ورودی', 'ENTRANCE', '#244138');
      for (const u of [-3.57, 4.81]) {
        for (const [z, y] of [[1.14, 0.46], [2.14, 0.46], [2.91, 0.15]])
          b.rod('bronze', [u, y, z], [u, y + 0.88, z], 0.035, 0.035, 6);
        b.rod('bronze', [u, 1.34, 1.14], [u, 1.34, 2.14], 0.044, 0.044, 6);
        b.rod('bronze', [u, 1.34, 2.14], [u, 1.03, 2.91], 0.044, 0.044, 6);
      }
      for (let i = 0; i < 3; i++) {
        const x = 5.65 + 1.54 * i;
        b.box('bronze', x, 0.63, 0.63, 1.43, 2.34, 0.47);
        b.box(['#8d3443', '#17546a', '#db9a51'][i], x, 0.74, 0.88, 1.27, 2.1, 0.057);
        for (let j = 0; j < 7; j++) {
          const y = 0.94 + j * 0.25, m = Math.sin(i + j * 0.77) * 0.4;
          b.quad(j % 2 ? 'ivory' : 'slate', [x - 0.57, y, 0.926], [x + m, y + 0.12, 0.926],
            [x + 0.57, y - 0.06, 0.926], [x + m, y + 0.023, 0.926]);
        }
        b.box('fluorescent', x, 2.85, 0.92, 1.24, 0.034, 0.062);
      }
    },
  },
];
