// 4.50–5.00 km. Walls and open bay: data/scene.pack, target/valiasr/10.txt.
// The search.gz records below locate trades, not doorways. Original street
// vignettes fitted to the nearest usable fronts; no named business replicas.
// Street context: https://commons.wikimedia.org/wiki/File:Valiasr_Avenue,_near_Saei_Park,_north_central_Tehran.jpg
export default [
  {
    // Auto repair, 4582 W. The pin sits back from the road on the actual wall.
    frame: '10C',
    pin: ['Valiasr · Scissor Lift', 'ولیعصر · جک قیچی خودرو', 'street',
      'Look under the raised bonnet of the orange saloon by the tool board',
      'garage car repair workshop تعمیرگاه خودرو مکانیکی'],
    eye: [-2.4, 8.6], aim: [-0.3, 1.1], pitch: 0.11,
    solids: [[0, 0.27, 13.3, 0.54], [0, 1.14, 4.74, 1.64],
      [-4.94, 0.94, 3.42, 1.2], [4.94, 0.94, 3.42, 1.2]],
    draw(b) {
      const ink = '#182834', blue = '#296583', paint = '#e36a27', tyre = '#191d24';
      b.box(ink, 0, -0.07, 0.23, 13.3, 4.1, 0.38);
      for (const x of [-6.48, -3.4, 3.4, 6.48]) {
        b.box('bond', x, -0.06, 0.78, 0.34, 3.78, 1.46);
        b.box('steel', x, 0, 1.51, 0.24, 3.67, 0.05);
        for (let j = 0; j < 5; j++) {
          const y = 0.28 + j * 0.23;
          b.quad('yellow', [x - 0.12, y, 1.54], [x + 0.12, y + 0.11, 1.54],
            [x + 0.12, y + 0.22, 1.54], [x - 0.12, y + 0.11, 1.54]);
        }
      }
      // Scissor pairs, cross pins and chocks on the two runways.
      for (const v of [0.67, 1.67]) {
        b.box(blue, 0, 0.04, v, 3.6, 0.14, 0.37);
        for (const s of [-1, 1]) {
          const z = v + 0.055 * s;
          b.rod('honey', [-1.22 * s, 0.16, z], [1.22 * s, 1.26, z], 0.085, 0.085, 6);
          b.box(blue, 2.03 * s, 1.39, v, 0.15, 0.15, 0.37);
        }
        b.rod('steel', [0, 0.71, v - 0.14], [0, 0.71, v + 0.14], 0.13, 0.13, 8);
        b.box(blue, 0, 1.23, v, 4.36, 0.17, 0.4);
        b.box('ivory', 0, 1.31, v + 0.2, 4.25, 0.03, 0.02);
      }
      // A boxy four-door in profile; the front is at the downhill end.
      b.box(tyre, 0, 1.61, 1.13, 4, 0.16, 1.15);
      b.box(paint, 0, 1.72, 1.13, 4.32, 0.59, 1.29);
      b.box('ivory', 0, 2.14, 1.78, 4.29, 0.046, 0.025);
      for (const x of [-1.34, 1.34]) {
        for (const v of [0.56, 1.8]) {
          b.rod(tyre, [x, 1.74, v - 0.1], [x, 1.74, v + 0.1], 0.34, 0.34, 14);
          b.rod(tyre, [x, 1.74, v + 0.1], [x, 1.74, v + 0.12], 0.34, 0.19, 14);
          b.rod('steel', [x, 1.74, v + 0.12], [x, 1.74, v + 0.15], 0.2, 0.001, 12);
        }
        b.rod('slate', [x, 1.74, 1.95], [x, 1.74, 1.96], 0.078, 0.001, 6);
        b.box('steel', Math.sign(x) * 2.16, 1.81, 1.13, 0.14, 0.12, 1.38);
      }
      b.box('red', 2.15, 2, 1.62, 0.06, 0.23, 0.33);
      b.box('slate', -2.16, 2, 1.12, 0.05, 0.24, 1.03);
      for (const z of [0.65, 1.58]) b.box('ivory', -2.18, 2, z, 0.05, 0.19, 0.21);
      for (const z of [0.51, 1.75]) {
        b.quad('#406072', [-1.12, 2.31, z], [1.53, 2.31, z], [1.05, 2.92, z], [-0.63, 2.92, z]);
        for (const [x, u] of [[-1.12, -0.63], [0.14, 0.17], [1.53, 1.05]])
          b.rod(paint, [x, 2.31, z], [u, 2.94, z], 0.05, 0.05, 5);
      }
      for (const [x, u] of [[-1.12, -0.63], [1.53, 1.05]])
        b.quad('#6693a2', [x, 2.31, 0.51], [x, 2.31, 1.75], [u, 2.92, 1.75], [u, 2.92, 0.51]);
      b.box('ivory', 0.21, 2.9, 1.13, 1.8, 0.087, 1.3);
      b.box('umber', 0.14, 1.75, 1.78, 0.016, 0.56, 0.016);
      for (const x of [-0.09, 0.99]) b.box('steel', x, 2.19, 1.8, 0.16, 0.04, 0.046);
      b.box('metal', -1.65, 2.31, 1.05, 0.67, 0.16, 0.68);
      for (const x of [-1.91, -1.75, -1.59, -1.43]) b.box('steel', x, 2.4, 1.26, 0.07, 0.11, 0.56);
      b.quad(paint, [-1.14, 2.31, 0.51], [-1.14, 2.31, 1.75], [-1.69, 3.15, 1.75], [-1.69, 3.15, 0.51]);
      b.rod('steel', [-2, 2.31, 1.64], [-1.64, 3.09, 1.64], 0.018);
      b.rod(paint, [-1.14, 2.31, 1.75], [-1.69, 3.15, 1.75], 0.032);

      b.box('cherry', -4.95, 0, 0.91, 2.26, 1.09, 1.02);
      b.box('steel', -4.95, 1.09, 0.92, 2.4, 0.08, 1.12);
      for (let i = 0; i < 4; i++) {
        b.box('red', -4.95, 0.2 + i * 0.22, 1.43, 2.16, 0.19, 0.03);
        b.box('steel', -4.95, 0.31 + i * 0.22, 1.48, 0.8, 0.04, 0.07);
      }
      b.box(blue, -4.95, 1.35, 0.49, 2.43, 1.56, 0.12);
      for (let j = 0; j < 6; j++) {
        const x = -5.91 + j * 0.38;
        b.rod('steel', [x, 1.52 + j * 0.09, 0.62], [x, 2.5, 0.62], 0.056, 0.036, 6);
        for (const s of [-1, 1]) b.rod('ivory', [x, 2.46, 0.62], [x + s * 0.11, 2.64, 0.62], 0.055, 0.03, 5);
      }
      for (const x of [4.31, 5.56]) {
        for (let j = 0; j < (x < 5 ? 4 : 6); j++) {
          b.disc(tyre, x, 1, 0.03 + j * 0.245, 0.48, 0.48, 0.227, 12);
          b.disc('#414755', x, 1, 0.13 + j * 0.245, 0.49, 0.49, 0.034, 12);
        }
      }
      b.box('steel', 4.94, 1.91, 0.82, 2.6, 0.08, 0.8);
      for (let j = 0; j < 6; j++) {
        const x = 3.95 + j * 0.4;
        b.box(j % 3 ? 'yellow' : 'red', x, 1.99, 0.97, 0.29, 0.48, 0.32);
        b.box(ink, x, 2.08, 1.14, 0.22, 0.18, 0.02);
        b.disc('metal', x - 0.06, 0.97, 2.47, 0.062, 0.062, 0.08, 6);
      }
      b.box(blue, 0, 3.56, 1, 13.3, 1.17, 1.86);
      b.floor(ink, 0, 1, 13.3, 1.86, 3.56);
      for (const x of [-4.94, 0, 4.94]) b.box('fluorescent', x, 3.49, 1.62, 2.3, 0.06, 0.09);
      b.sign(0, 4.15, 1.946, 4.6, 1, 'تعمیرگاه خودرو', 'AUTO REPAIR', '#153249');
      b.sign(-4.94, 4.15, 1.946, 2.64, 0.72, 'تنظیم موتور', 'TUNE-UP', '#153249');
      b.sign(4.94, 4.15, 1.946, 2.64, 0.72, 'لاستیک و روغن', 'TYRES & OIL', '#153249');
      for (let i = -3; i <= 3; i++) {
        const x = i * 1.87;
        b.box(ink, x, 4.73, 0.22, 1.86, 1.55, 0.4);
        b.box(i % 2 ? '#82989b' : '#668595', x, 4.82, 0.46, 1.72, 1.32, 0.1);
        for (let j = 0; j < 5; j++) b.box('steel', x, 4.96 + j * 0.24, 0.64, 1.76, 0.055, 0.39);
      }
      b.box('ivory', 0, 6.28, 0.52, 13.36, 0.16, 1);
    },
  },
  {
    // Cheese café (4675 E), Gol (4681 E); free bay north of the junction.
    // Food reference: https://en.wikipedia.org/wiki/Lighvan_cheese (photo and cloth-set wedges).
    frame: '10F',
    pin: ['Valiasr · Gol Street Breakfast Cart', 'ولیعصر · چرخ صبحانه کنار خیابان گل', 'food',
      'Lighvan cheese, ridged barbari loaves and a brass samovar under the striped canopy',
      'Gol nan panir chai tea kiosk پنیر لیقوان بربری سماور چای'],
    eye: [0.8, 6.4], aim: [0, 1.4], pitch: 0.015,
    solids: [[0, 1.15, 5.36, 2.04]],
    draw(b) {
      const pine = '#164948', cloth = '#b54439', brass = '#da9c48';
      b.box(pine, 0, 0.33, 1.08, 5.26, 0.68, 1.85);
      b.box('umber', 0, 0.94, 1.09, 5.35, 0.115, 1.92);
      for (const s of [-1, 1]) {
        const x = s * 1.93;
        b.rod('iron', [x, 0.415, 0.26], [x, 0.415, 2.085], 0.074);
        for (const z of [0.26, 2.08]) {
          b.rod('slate', [x, 0.415, z - 0.06], [x, 0.415, z + 0.06], 0.4, 0.4, 14);
          for (let i = 0; i < 12; i++) {
            const a = i * Math.PI / 6;
            b.rod('ivory', [x, 0.415, z], [x + 0.4 * Math.cos(a), 0.415 + 0.4 * Math.sin(a), z], 0.017, 0.017, 4);
          }
          b.rod(brass, [x, 0.415, z + 0.05], [x, 0.415, z + 0.083], 0.09, 0.002, 8);
        }
        for (const v of [0.25, 1.91]) {
          b.box('earth', s * 2.57, 1.05, v, 0.11, 1.64, 0.11);
          b.rod(brass, [s * 2.57, 2.16, v], [s * 2.06, 2.66, v], 0.032);
        }
        b.rod('umber', [s * 2.57, 2.65, 0.23], [s * 2.57, 3.16, 1.11], 0.055);
        b.rod('umber', [s * 2.57, 2.65, 1.95], [s * 2.57, 3.16, 1.11], 0.055);
        b.rod('metal', [s * 2, 2.89, 1.55], [s * 2, 2.41, 1.55], 0.017);
        b.lathe(brass, s * 2, 1.55, 2.34, [[0.17, 0], [0.068, 0.13], [0.03, 0.16]], 8);
        b.ball('goldLight', s * 2, 2.32, 1.55, 0.074, 0.093, 0.074, 6);
      }
      b.box('earth', 0, 2.62, 1.93, 5.58, 0.085, 0.1);
      b.box(pine, 0, 2.17, 1.95, 2.97, 0.54, 0.11);
      b.sign(0, 2.44, 2.025, 2.87, 0.46, 'نان و پنیر و سبزی', 'BREAD · CHEESE · HERBS', pine);
      b.sign(0, 0.672, 2.02, 2.26, 0.44, 'پنیر لیقوان', 'LIGHVAN CHEESE', '#fff0d6', pine);
      for (let i = 0; i < 15; i++) {
        const x = (i - 7) * 0.4, k = i % 2 ? 'ivory' : cloth;
        for (const v of [0.04, 2.22])
          b.quad(k, [x - 0.2, 2.63, v], [x + 0.2, 2.63, v], [x + 0.2, 3.2, 1.11], [x - 0.2, 3.2, 1.11]);
        for (let j = 0; j < 5; j++) {
          const a = Math.PI * j / 5, d = Math.PI * (j + 1) / 5;
          const l = x - 0.2 * Math.cos(a), r = x - 0.2 * Math.cos(d);
          b.quad(k, [l, 2.56 - 0.11 * Math.sin(a), 2.22], [r, 2.56 - 0.11 * Math.sin(d), 2.22],
            [r, 2.63, 2.22], [l, 2.63, 2.22]);
        }
      }
      // Urn, paired handles, tap, teapot and a tray of narrow tea glasses.
      b.lathe(brass, -1.9, 1.33, 1.05, [[0.26, 0], [0.23, 0.1], [0.1, 0.18], [0.18, 0.24],
        [0.31, 0.38], [0.32, 0.62], [0.22, 0.72], [0.31, 0.75], [0.16, 0.81]], 12);
      for (const s of [-1, 1]) {
        const x = -1.9 + s * 0.42;
        for (const y of [1.46, 1.66]) b.rod(brass, [x, y, 1.33], [-1.9, y, 1.33], 0.026);
        b.rod('umber', [x, 1.43, 1.33], [x, 1.69, 1.33], 0.046);
      }
      b.rod(brass, [-1.9, 1.4, 1.58], [-1.9, 1.4, 1.91], 0.04);
      b.rod('bronze', [-1.9, 1.32, 1.87], [-1.9, 1.49, 1.87], 0.035);
      b.box('umber', -1.9, 1.49, 1.87, 0.19, 0.04, 0.055);
      b.lathe('ivory', -1.9, 1.33, 1.86, [[0.1, 0], [0.155, 0.1], [0.11, 0.2], [0, 0.23]], 9);
      b.rod('ivory', [-1.8, 1.93, 1.33], [-1.6, 2.07, 1.33], 0.058, 0.027);
      b.disc('cobalt', -1.9, 1.33, 2.05, 0.114, 0.114, 0.031, 9);
      b.disc('steel', -1.06, 1.54, 1.055, 0.32, 0.26, 0.032, 12);
      for (const x of [-1.2, -1.02, -0.84]) {
        b.lathe('#953918', x, 1.56, 1.087, [[0.062, 0], [0.047, 0.06], [0.067, 0.14]], 7);
        b.disc('ivory', x, 1.56, 1.227, 0.069, 0.069, 0.01, 7);
        b.disc('cherry', x, 1.56, 1.237, 0.059, 0.059, 0.004, 7);
      }
      b.box('faience', 0.09, 1.06, 1.49, 1.39, 0.067, 0.85);
      for (const x of [-0.31, 0.12, 0.55]) {
        b.disc('white', x, 1.56, 1.13, 0.24, 0.29, 0.19, 3);
        for (let j = 0; j < 7; j++) {
          const u = x + j * 0.062 - 0.18;
          b.rod(j % 2 ? 'leaf' : 'green', [x, 1.12, 1.19], [u, 1.5 - j % 3 * 0.056, 1.1], 0.013, 0.046, 4);
        }
      }
      for (let j = 0; j < 4; j++) b.disc(j % 2 ? '#cc8848' : '#efbb71', 1.64, 1.48, 1.055 + j * 0.073,
        0.65 - j * 0.018, 0.25, 0.069, 10);
      for (let j = -2; j <= 2; j++) b.rod('#a2562a', [1.21, 1.344, 1.48 + j * 0.071],
        [2.07, 1.344, 1.48 + j * 0.071], 0.012, 0.012, 4);
      b.box('earth', 0, 1.47, 0.37, 5.19, 0.055, 0.46);
      for (let j = 0; j < 9; j++) {
        const x = -1.28 + j * 0.42;
        b.lathe(j % 2 ? 'teal' : 'ivory', x, 0.41, 1.525,
          [[0.11, 0], [0.136, 0.24], [0.071, 0.32], [0.071, 0.37]], 7);
        b.disc(cloth, x, 0.41, 1.89, 0.08, 0.08, 0.035, 7);
      }
    },
  },
  {
    // Dry cleaning, 4709 W: southern part of the long wall north of Namjou.
    frame: '10H',
    solids: [[-3.5, 0.38, 10.64, 0.76], [-6.99, 1.02, 3.14, 1.08],
      [-3.02, 0.93, 4.58, 0.96], [0.48, 0.7, 2.08, 0.45]],
    draw(b) {
      const lilac = '#9b94bc', navy = '#27243d', mint = '#85daca';
      b.box(navy, -3.5, -0.04, 0.32, 10.64, 4.31, 0.56);
      b.box('#527586', 0.45, 0.11, 0.66, 1.94, 2.89, 0.1);
      for (const x of [-8.67, -5.41, -0.61, 1.62]) b.box('ivory', x, 0, 0.52, 0.24, 4.23, 0.46);
      b.box('steel', 0.45, 0, 0.75, 0.065, 3, 0.075);
      for (const x of [0.32, 0.58]) b.box('bronze', x, 0.98, 0.82, 0.046, 0.62, 0.095);
      b.box(mint, 0.45, 2.31, 0.73, 1.94, 0.055, 0.075);
      // Twin stacks of stainless drums with raised bezels, doors and switches.
      for (const x of [-7.76, -6.32]) for (const y of [0.16, 1.53]) {
        b.box('steel', x, y, 0.99, 1.36, 1.31, 0.94);
        b.box(navy, x, y + 1.06, 1.47, 1.25, 0.2, 0.035);
        b.box('jade', x + 0.22, y + 1.1, 1.5, 0.41, 0.11, 0.02);
        for (const [r, q, z, key] of [[0.49, 0.46, 1.45, navy], [0.46, 0.36, 1.48, 'ivory'],
          [0.36, 0.01, 1.51, '#34506d']])
          b.rod(key, [x, y + 0.55, z], [x, y + 0.55, z + 0.03], r, q, 14);
        b.box('slate', x + 0.43, y + 0.45, 1.53, 0.075, 0.2, 0.052);
        b.rod('white', [x - 0.43, y + 1.16, 1.47], [x - 0.43, y + 1.16, 1.54], 0.083, 0.02, 8);
        b.quad('#75a9b5', [x - 0.18, y + 0.66, 1.55], [x, y + 0.83, 1.55],
          [x + 0.14, y + 0.83, 1.55], [x - 0.11, y + 0.56, 1.55]);
      }
      b.box('metal', -7.04, 0, 0.98, 2.88, 0.16, 0.95);
      b.box(lilac, -3.03, 0, 0.95, 4.45, 0.41, 0.89);
      b.box('light', -3.03, 0.41, 1.34, 4.32, 0.047, 0.05);
      b.rod('steel', [-5.24, 2.76, 1], [-0.81, 2.76, 1], 0.046);
      for (const x of [-5.2, -0.86]) b.rod('steel', [x, 2.76, 1], [x, 3.27, 1], 0.038);
      for (const [i, key] of ['plum', 'ivory', 'teal', lilac, 'cherry', 'white'].entries()) {
        const x = -4.84 + i * 0.724, hem = 0.76 + 0.15 * (i % 3), z = 1.1 + (i % 2) * 0.1;
        b.rod('bronze', [x, 2.78, 1], [x, 2.46, z], 0.023, 0.023, 4);
        b.box(key, x, hem, z, 0.47, 2.29 - hem, 0.14);
        for (const s of [-1, 1]) {
          b.rod('bronze', [x, 2.5, z], [x + 0.27 * s, 2.27, z], 0.022, 0.022, 4);
          b.rod(key, [x + 0.223 * s, 2.26, z], [x + 0.29 * s, 1.47, z], 0.09, 0.058, 6);
          b.quad(key, [x, 2.25, z + 0.07], [x + 0.23 * s, 2.25, z + 0.07],
            [x + 0.1 * s, 2.4, z], [x, 2.4, z]);
          b.quad('stoneRose', [x, 2.01, z + 0.095], [x + 0.146 * s, 2.27, z + 0.095],
            [x + 0.11 * s, 2.39, z + 0.05], [x, 2.31, z + 0.075]);
        }
        for (let j = 0; j < 4; j++) b.box('bronze', x, 1.24 + j * 0.21, z + 0.083, 0.034, 0.035, 0.025);
      }
      b.box(mint, -3.5, 3.22, 0.97, 10.6, 1.06, 1.74);
      b.floor('ivory', -3.5, 0.97, 10.6, 1.74, 3.22);
      b.sign(-3.04, 3.75, 1.86, 4.3, 0.92, 'خشکشویی و اتوشویی', 'DRY CLEANING · PRESSING', navy);
      b.sign(0.43, 2.7, 0.78, 1.66, 0.43, 'تحویل لباس', 'COLLECTION', navy);
      // Pleated metal sun screen above the hanging coats.
      for (let i = 0; i < 25; i++) {
        const x = -8.75 + i * 0.42;
        for (const s of [0, 1]) {
          const v = s ? 0.36 : 0.96;
          b.quad(s ? lilac : '#ded4df', [x + s * 0.42, 4.28, 0.33], [x + 0.21, 4.28, 1.02],
            [x + 0.21, 5.82, 1.02], [x + s * 0.42, 5.82, 0.33]);
          b.box(s ? navy : 'white', x + 0.21, 4.87, v, 0.045, 0.42, 0.1);
        }
      }
      b.box(navy, -3.5, 5.82, 0.61, 10.62, 0.15, 1.16);
    },
  },
  {
    // West-side offices, 4836 W, opposite 34th. Directory condenses the
    // neighbourhood's orthopaedic, optical and dental listings (4836–4892).
    frame: '10J',
    pin: ['Valiasr · Medical Row at 34th', 'ولیعصر · ساختمان پزشکان روبه‌روی خیابان سی‌وچهارم', 'street',
      'Find the blue mosaic eye above the folded canopy opposite 34th Street',
      '34th clinic eye dental سی و چهارم چشم پزشکی ارتوپدی دندانپزشکی'],
    eye: [1.1, 10.7], aim: [0, 1], pitch: 0.21,
    solids: [[0, 0.48, 13.32, 0.96], [-4.4, 1.32, 3.39, 0.97],
      [4.52, 1.14, 3.8, 0.51], [-1.75, 1.91, 0.16, 2.08], [1.75, 1.91, 0.16, 2.08]],
    draw(b) {
      const sky = '#96cec9', sea = '#15495c', china = '#ebe7db';
      b.box(china, 0, -0.09, 0.27, 13.3, 6.88, 0.48);
      b.box(sea, 0, 0.07, 0.61, 4.39, 3.28, 0.19);
      for (const s of [-1, 1]) {
        b.box('#618e9d', 1.07 * s, 0.15, 0.72, 2, 2.96, 0.07);
        b.box('steel', 0.061 * s, 0.13, 0.79, 0.079, 3.09, 0.09);
        b.box(sky, 1.06 * s, 1.48, 0.77, 2, 0.125, 0.04);
        b.box('steel', s * 0.23, 0.91, 0.86, 0.05, 0.63, 0.12);
        b.box('porcelain', s * 2.37, 0, 0.55, 0.47, 6.57, 0.74);
        b.box(sea, s * 4.48, 0.32, 0.62, 3.7, 2.94, 0.21);
        for (let j = 0; j < 10; j++) {
          const x = (2.76 + j * 0.38) * s;
          b.box(j % 2 ? sky : '#70a097', x, 0.38, 0.77, 0.31, 2.79, 0.14);
        }
        for (const v of [1.04, 1.92, 2.87]) b.disc('steel', s * 1.75, v, 0, 0.054, 0.054, 0.94, 6);
        for (const y of [0.53, 0.94]) b.rod(sea, [1.75 * s, y, 1], [1.75 * s, y, 2.94], 0.048);
        b.box('#678c95', s * 4.49, 4.08, 0.57, 3.73, 1.98, 0.1);
        for (let i = 0; i < 6; i++) b.box(china, s * 4.49, 4.35 + i * 0.31, 0.87, 3.76, 0.065, 0.54);
      }
      // A bank of moulded waiting chairs and a stacked enamel directory.
      b.box('steel', -4.4, 0.38, 1.36, 3.31, 0.09, 0.13);
      for (const x of [-5.53, -3.27]) b.box('metal', x, 0, 1.36, 0.11, 0.4, 0.4);
      for (let i = 0; i < 4; i++) {
        const x = -5.6 + i * 0.8, key = i === 1 ? 'honey' : 'teal';
        b.box(key, x, 0.46, 1.41, 0.72, 0.08, 0.63);
        b.quad(key, [x - 0.36, 0.5, 1.12], [x + 0.36, 0.5, 1.12], [x + 0.31, 1.07, 0.98], [x - 0.31, 1.07, 0.98]);
        b.rod(key, [x - 0.31, 1.07, 0.98], [x + 0.31, 1.07, 0.98], 0.034);
      }
      for (const x of [3.04, 6]) b.box(sea, x, 0, 1.13, 0.13, 2.69, 0.16);
      for (const [i, fa, en] of [[0, 'ارتوپدی', 'ORTHOPAEDICS'], [1, 'چشم‌پزشکی', 'EYE CARE'], [2, 'دندان‌پزشکی', 'DENTISTRY']]) {
        b.box('steel', 4.52, 0.69 + i * 0.71, 1.24, 3.37, 0.65, 0.13);
        b.sign(4.52, 1.015 + i * 0.71, 1.32, 3.26, 0.59, fa, en, i === 1 ? '#076a73' : sea);
      }
      for (let i = 0; i < 12; i++) {
        const x = -6.54 + i * 1.09, y = 3.27 + 0.22 * (i % 2), h = 6.76 - y;
        b.quad(i % 2 ? '#5cabb1' : sea, [x, y, 3.17], [x + 1.09, h, 3.17], [x + 1.09, 3.68, 0.5], [x, 3.68, 0.5]);
        b.rod('steel', [x, y, 3.17], [x, 3.68, 0.5], 0.045, 0.045, 5);
        b.rod('fluorescent', [x, y, 3.17], [x + 1.09, h, 3.17], 0.031, 0.031, 4);
      }
      b.box(sea, 0, 2.8, 2.96, 3.74, 0.78, 0.28);
      b.sign(0, 3.19, 3.12, 3.61, 0.72, 'ساختمان پزشکان', 'MEDICAL OFFICES', sea);
      // Faceted blue iris in a pair of white ceramic lids.
      b.box(sea, 0, 3.76, 0.69, 4.29, 2.82, 1.24);
      for (let i = 0; i < 20; i++) {
        const a = i * Math.PI / 20, d = (i + 1) * Math.PI / 20;
        const x = 2.03 * Math.cos(a), u = 2.03 * Math.cos(d);
        const y = 1.11 * Math.sin(a) ** 2, h = 1.11 * Math.sin(d) ** 2;
        b.quad('white', [x, 5.17 - y, 1.32], [x, 5.17 + y, 1.32], [u, 5.17 + h, 1.32], [u, 5.17 - h, 1.32]);
        for (const s of [-1, 1]) b.rod('jade', [x, 5.17 + s * y, 1.35], [u, 5.17 + s * h, 1.35], 0.055, 0.055, 5);
      }
      for (let j = 0; j < 24; j++) {
        const a = j * Math.PI / 12, d = (j + 1) * Math.PI / 12;
        b.quad(['cobalt', 'azure', 'enamelBlue', 'teal'][j % 4],
          [0.91 * Math.cos(a), 5.17 + 0.91 * Math.sin(a), 1.36], [0.91 * Math.cos(d), 5.17 + 0.91 * Math.sin(d), 1.36],
          [0.45 * Math.cos(d), 5.17 + 0.45 * Math.sin(d), 1.53], [0.45 * Math.cos(a), 5.17 + 0.45 * Math.sin(a), 1.53]);
      }
      b.rod('#0f253e', [0, 5.17, 1.53], [0, 5.17, 1.59], 0.46, 0.001, 18);
      b.ball('fluorescent', -0.22, 5.41, 1.59, 0.106, 0.106, 0.045, 7);
      b.box('ivory', 0, 6.61, 0.81, 13.32, 0.21, 1.48);
    },
  },
  {
    // 4973 W bank pin is on the uphill half of the 4965 wall.
    frame: '10Q',
    solids: [[2.77, 0.46, 13.55, 0.92], [-1.91, 1.18, 3.45, 1.1], [7.45, 1.18, 3.45, 1.1],
      [-0.06, 1.09, 0.54, 1.79], [5.6, 1.09, 0.54, 1.79]],
    draw(b) {
      const gold = '#c99a51', basalt = '#353a42', dusk = '#174862';
      b.box('#d9c6a9', 2.77, -0.07, 0.24, 13.54, 4.69, 0.4);
      b.box(basalt, 2.77, -0.08, 0.52, 13.42, 0.49, 0.33);
      // Bronze vestibule grille folded back on the two door leaves.
      b.box(dusk, 2.77, 0.06, 0.53, 5.51, 3.51, 0.17);
      for (const s of [-1, 1]) {
        const x = 2.77 + s * 4.68, post = 2.77 + s * 2.83;
        b.box('#60939b', 2.77 + s * 0.61, 0.15, 0.65, 1.11, 3.05, 0.07);
        b.box(gold, 2.77 + s * 0.11, 0.79, 0.77, 0.063, 0.94, 0.14);
        for (let j = 0; j < 6; j++) {
          const u = 2.77 + s * (1.24 + 0.23 * j);
          b.box(gold, u, 0.12, 0.78, 0.04, 3.14, 0.06);
          for (const y of [0.72, 1.65, 2.58]) for (const t of [-1, 1])
            b.rod(gold, [u, y + 0.34 * t, 0.79], [u + s * 0.23, y, 0.79], 0.018, 0.018, 4);
        }
        b.box('porcelain', post, -0.03, 1.06, 0.54, 3.53, 1.76);
        for (const u of [-0.16, 0, 0.16]) b.box(gold, post + u, 0.46, 1.94, 0.04, 2.9, 0.05);
        // Two cash machines with inset screens, keypad trays and card slots.
        b.box(basalt, x, 0, 0.84, 3.14, 3.21, 0.94);
        b.box('steel', x, 0.08, 1.33, 1.24, 1.93, 0.32);
        b.box(dusk, x - 0.1, 1.23, 1.51, 0.71, 0.59, 0.06);
        b.box('#84cfd1', x - 0.1, 1.29, 1.55, 0.58, 0.46, 0.04);
        for (let j = 0; j < 3; j++) b.box('white', x - 0.11, 1.4 + j * 0.09, 1.58, 0.35 - j * 0.06, 0.022, 0.017);
        b.box('green', x + 0.423, 1.47, 1.53, 0.22, 0.077, 0.08);
        b.box(basalt, x - 0.08, 0.78, 1.5, 0.58, 0.082, 0.08);
        b.box('metal', x - 0.08, 1.02, 1.56, 0.48, 0.09, 0.31);
        for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++)
          b.box(i === 3 ? ['red', 'honey', 'green'][j] : 'ivory', x - 0.23 + i * 0.098, 1.11, 1.5 + j * 0.073, 0.07, 0.02, 0.052);
        for (const side of [-1, 1]) for (let i = 0; i < 5; i++)
          b.box(gold, x + side * (0.77 + i * 0.174), 0.14, 1.41, 0.071, 2.12, 0.53 - i * 0.07);
        b.box('light', x, 2.24, 1.51, 1.48, 0.055, 0.34);
        b.sign(x, 2.76, 1.33, 2.34, 0.71, 'خودپرداز', 'ATM', dusk);
      }
      b.box(basalt, 2.77, 3.44, 1.37, 13.54, 0.38, 2.65);
      b.floor('#967654', 2.77, 1.37, 13.54, 2.65, 3.44);
      b.box(gold, 2.77, 3.59, 2.7, 13.52, 0.073, 0.04);
      b.box(dusk, 2.77, 3.81, 1.17, 5.43, 0.98, 2.16);
      b.sign(2.77, 4.3, 2.27, 5.25, 0.91, 'خدمات بانکی', 'BANKING SERVICES', dusk);
      // Sunburst over the vault: glazed voussoirs and an inset clock face.
      const center = 2.77;
      b.box(basalt, center, 4.61, 0.32, 5.38, 4.91, 0.56);
      for (let i = 0; i < 24; i++) {
        const a = Math.PI * i / 12, d = Math.PI * (i + 1) / 12;
        const x = Math.cos(a), y = Math.sin(a), u = Math.cos(d), v = Math.sin(d);
        b.quad(i % 2 ? 'teal' : 'cobalt', [center + 2.2 * x, 7.12 + 2.2 * y, 0.64],
          [center + 2.2 * u, 7.12 + 2.2 * v, 0.64], [center + 1.32 * u, 7.12 + 1.32 * v, 1.1],
          [center + 1.32 * x, 7.12 + 1.32 * y, 1.1]);
        b.rod(gold, [center + 2.2 * x, 7.12 + 2.2 * y, 0.67], [center + 1.32 * x, 7.12 + 1.32 * y, 1.13], 0.05, 0.019, 5);
        if (!(i % 2)) b.rod(basalt, [center + x, 7.12 + y, 1.23], [center + 1.16 * x, 7.12 + 1.16 * y, 1.23], 0.038, 0.059, 5);
      }
      b.rod(gold, [center, 7.12, 1.1], [center, 7.12, 1.19], 1.34, 1.24, 24);
      b.rod('ivory', [center, 7.12, 1.19], [center, 7.12, 1.2], 1.25, 0.001, 24);
      for (const [x, y] of [[-0.64, 0.38], [0.91, 0.49]]) b.rod(dusk, [center, 7.12, 1.27], [center + x, 7.12 + y, 1.27], 0.062, 0.029, 5);
      b.ball(gold, center, 7.12, 1.28, 0.13, 0.13, 0.08, 7);
      b.box('#d9c6a9', center, 9.52, 0.52, 5.58, 0.19, 1.01);
    },
  },
];
