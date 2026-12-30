// 7.50–8.00 km. Walls and bay: data/scene.pack, frames in target/valiasr/16.txt.
// data/search.gz: tennis centre, Razi, Sattari, Zafar BRT 7, خشکبار and داروخانه.
// Street displays and finishes are interpretations; no shop identities inferred.
export default [
  {
    // The tennis POI is behind and south of this wall. A street-side relief,
    // not the entrance to the complex. Court inset in the doubles proportions.
    frame: '16A',
    solids: [[-1.2, 0.29, 12, 0.58], [-5.21, 1.44, 1.4, 1.04], [2.81, 1.44, 1.4, 1.04]],
    draw(b) {
      const green = '#134943', clay = '#c26139', line = '#fff4d8';
      b.box('#c5a889', -1.2, -0.07, 0.16, 11.9, 5.61, 0.32);
      b.box(green, -1.2, 0.36, 0.35, 11.48, 5.03, 0.14);
      b.box('slate', -1.2, -0.06, 0.29, 12, 0.47, 0.58);
      b.box('#e9d8b9', -1.2, 5.48, 0.4, 12.12, 0.18, 0.8);
      b.floor(green, -1.2, 0.4, 12.12, 0.8, 5.48);
      b.box('light', -1.2, 5.42, 0.69, 5.1, 0.06, 0.065);
      b.sign(-1.2, 4.91, 0.446, 3.46, 0.85, 'تنیس ایران', 'IRANIAN TENNIS', green);

      b.box(clay, -1.2, 0.63, 0.45, 8.25, 3.8, 0.09);
      for (const side of [-1, 1]) {
        b.box(line, -1.2 + side * 4.02, 0.68, 0.51, 0.047, 3.7, 0.03);
        b.box(line, -1.2 + side * 2.16, 1.14, 0.51, 0.043, 2.78, 0.03);
        for (const a of [1.39, 1.85])
          b.box(line, -1.2, 2.51 + side * a, 0.514, 8.04, 0.042, 0.03);
        for (let i = 0; i < 6; i++)
          b.box('#578e79', -1.2 + side * (4.39 + i * 0.22), 0.55, 0.47, 0.077, 4.66, 0.14);
      }
      b.box(line, -1.2, 2.51, 0.51, 4.32, 0.045, 0.03);
      b.box('slate', -1.2, 0.58, 0.57, 0.115, 3.9, 0.16);
      b.box('ivory', -1.2, 0.58, 0.66, 0.045, 3.9, 0.03);

      // Two strung rackets rise out of stone blocks, each leaning outwards.
      for (const side of [-1, 1]) {
        const x = -1.2 + side * 4.01, colour = side < 0 ? '#e5a84f' : '#50cbb4';
        b.box('slate', x, -0.04, 1.44, 1.4, 0.37, 1.04);
        b.box('ivory', x, 0.33, 1.44, 1.32, 0.18, 0.96);
        b.disc('bronze', x, 1.44, 0.51, 0.3, 0.26, 0.13, 10);
        const tilt = side * 0.27, c = Math.cos(tilt), s = Math.sin(tilt);
        const cx = x + s * 2.55, cy = 0.57 + c * 2.55;
        b.rod('umber', [x, 0.57, 1.44], [x + s, 0.57 + c, 1.44], 0.15, 0.116, 8);
        for (let i = 1; i < 8; i++) {
          const a = i * 0.12;
          b.rod(colour, [x + s * a, 0.57 + c * a, 1.44],
            [x + s * (a + 0.034), 0.57 + c * (a + 0.034), 1.44], 0.154 - 0.03 * a, 0.153 - 0.03 * a, 8);
        }
        for (const k of [-1, 1])
          b.rod(colour, [x + s, 0.57 + c, 1.44],
            [cx + k * 0.56 * c - 0.87 * s, cy - k * 0.56 * s - 0.87 * c, 1.44], 0.1, 0.073, 6);
        const rim = [];
        for (let i = 0; i <= 24; i++) {
          const a = i * Math.PI / 12, u = 0.91 * Math.cos(a), y = 1.13 * Math.sin(a);
          rim.push([cx + u * c + y * s, cy - u * s + y * c, 1.44]);
          if (i) b.rod(i % 6 === 0 ? 'ivory' : colour, rim[i - 1], rim[i], 0.086, 0.086, 6);
        }
        for (let i = -5; i <= 5; i++) {
          const a = i / 6, q = Math.sqrt(1 - a * a);
          for (const [u, y, du, dy] of [[a, 0, 0, q], [0, a, q, 0]]) {
            const ends = [];
            for (const k of [-1, 1]) {
              const p = (u + du * k) * 0.91, r = (y + dy * k) * 1.13;
              ends.push([cx + p * c + r * s, cy - p * s + r * c, 1.44]);
            }
            b.rod(line, ends[0], ends[1], 0.014, 0.014, 4);
          }
        }
      }
      // The lob lifts off the face of the court and ends at a seamed ball.
      for (let i = 0; i < 13; i++) {
        const t = i / 13;
        b.rod('ivory', [-4.6 + 5.1 * t, 1.5 + 6.4 * t - 4.7 * t * t, 0.54],
          [-4.48 + 5.1 * t, 1.59 + 6.2 * t - 4.7 * t * t, 0.65], 0.04, 0.048, 5);
      }
      b.rod('bronze', [0.5, 3.2, 0.49], [0.5, 3.2, 1.12], 0.075);
      b.ball('#dcf15b', 0.5, 3.2, 1.13, 0.58, 0.58, 0.58, 12);
      for (const k of [-1, 1]) {
        let last;
        for (let i = -6; i <= 6; i++) {
          const t = i * 0.21, a = k * (0.32 + t * t * 0.24);
          const p = [0.5 + 0.58 * Math.cos(a) * Math.sin(t), 3.2 + 0.58 * Math.sin(a),
            1.13 + 0.58 * Math.cos(a) * Math.cos(t)];
          if (last) b.rod('white', last, p, 0.024, 0.024, 4);
          last = p;
        }
      }
      b.box('slate', 0.86, 1.4, 0.64, 2.43, 0.84, 0.24);
      b.sign(0.86, 1.82, 0.77, 2.3, 0.73, '۴۰  :  ۳۰', '40   /   30', '#172e33', '#fdf29b');
    },
  },
  {
    // Campus reference: https://commons.wikimedia.org/wiki/File:فضایی_اموزشی_دبیرستان_رازی_2014-08-16_16-59.jpg
    // Buff bands, shaded base and repeated piers adapted to the surveyed 9 m
    // wall. The book gate and outdoor geometry lesson are original additions.
    frame: '16F',
    pin: ['Valiasr · Razi High School', 'ولیعصر · دبیرستان رازی', 'landmark',
      'North of Mirdamad · Find the open book on the school gate',
      'Lycée Razi Lycee Franco Iranien Zakariya Vanak دبیرستان فرانسوی ایرانی رازی میرداماد ونک'],
    eye: [-1.5, 12.4], aim: [0.7, 0.5], pitch: 0.18,
    solids: [[0, 0.38, 19.46, 0.76], [3.15, 1.01, 4.98, 0.56],
      [-4.55, 2.15, 3.68, 0.97], [-7.65, 1.85, 1.57, 1.11]],
    draw(b) {
      const buff = '#c9a673', chalk = '#f6ecc9', green = '#164943';
      b.box(buff, 0, -0.06, 0.14, 19.34, 8.79, 0.28);
      b.box('#685949', 0, -0.05, 0.33, 19.46, 0.56, 0.66);
      b.box('#e4cb98', 0, 8.58, 0.48, 19.65, 0.28, 0.96);
      b.floor('#a58562', 0, 0.48, 19.65, 0.96, 8.58);
      for (const y of [0.87, 4.96]) {
        for (let i = -4; i <= 4; i++) {
          if (y < 1 && (i === 1 || i === 2)) continue;
          const u = i * 2.1;
          b.box('#50483d', u, y, 0.31, 1.95, 2.5, 0.09);
          b.box(y < 1 ? '#365057' : '#55737b', u, y + 0.15, 0.37, 1.73, 2.2, 0.063);
          b.quad('#84989a', [u - 0.86, y + 1.05, 0.41], [u + 0.3, y + 2.34, 0.41],
            [u + 0.86, y + 2.34, 0.41], [u - 0.86, y + 0.7, 0.41]);
          b.box('#e4ceaa', u, y, 0.44, 0.068, 2.43, 0.112);
          b.box('#e4ceaa', u, y + 1.71, 0.45, 1.88, 0.09, 0.11);
          b.box('#ecdaaf', u, y - 0.12, 0.51, 1.97, 0.14, 0.48);
          if ((i + (y < 1 ? 1 : 0)) % 3 === 0)
            b.quad('#9bb4b6', [u + 0.05, y + 1.8, 0.68], [u + 0.85, y + 1.8, 0.68],
              [u + 0.85, y + 2.35, 0.416], [u + 0.05, y + 2.35, 0.416]);
        }
        for (let j = -4.5; j < 5; j++) {
          if (j === 1.5 && y < 1) continue;
          b.box('#e1c699', j * 2.1, y - 0.4, 0.49, 0.26, 3.4, 0.54);
        }
      }
      for (const y of [3.72, 7.89]) {
        b.box('#b28e60', 0, y, 0.59, 19.6, 0.39, 1.18);
        b.floor('#725c49', 0, 0.59, 19.6, 1.18, y);
        b.box('#f5dfb8', 0, y + 0.19, 1.17, 19.6, 0.2, 0.15);
      }
      b.box('pavers', 3.15, 0, 0.86, 4.98, 0.24, 0.86);
      b.box('#132f32', 3.15, 0.23, 0.4, 4.16, 3.47, 0.21);
      for (const side of [-1, 1]) {
        const u = 3.15 + side * 1.02;
        b.box(green, u, 0.26, 0.54, 2, 2.01, 0.14);
        for (let i = -4; i <= 4; i++)
          b.box('#3e7367', u + i * 0.21, 2.22, 0.58, 0.056, 1.33, 0.067);
        for (const y of [0.39, 2.2, 3.42])
          b.box('#53877b', u, y, 0.62, 1.98, 0.087, 0.08);
        b.box('bronze', 3.15 + side * 0.13, 0.85, 0.679, 0.056, 0.33, 0.072);
        // The folded pages come forward at the spine.
        for (const edge of [0, 0.06]) {
          const x = 3.15 + side * 0.035, v = 0.84 + edge;
          b.quad(edge ? chalk : 'bronze', [x, 1.24 + edge, v], [x + side * (1.13 - edge), 1.49 + edge, v - 0.19],
            [x + side * (1.13 - edge), 2.21 - edge, v - 0.19], [x, 1.94 - edge, v]);
        }
        for (let i = 0; i < 3; i++)
          b.rod('#a67a4c', [3.15 + side * 0.22, 1.49 + 0.12 * i, 0.88],
            [3.15 + side * 0.89, 1.65 + 0.12 * i, 0.765], 0.016, 0.016, 4);
        b.box('bond', 3.15 + side * 2.17, 0.23, 0.68, 0.48, 3.45, 0.78);
      }
      b.box('#685449', 3.15, 3.52, 1.23, 5.37, 0.22, 2.44);
      b.floor('#d2b88a', 3.15, 1.23, 5.37, 2.44, 3.52);
      b.box('fluorescent', 3.15, 3.46, 1.88, 3.23, 0.07, 0.12);
      b.box('cobalt', 3.15, 3.62, 2.4, 5.2, 1.15, 0.2);
      b.sign(3.15, 4.2, 2.513, 5.02, 1.07, 'دبیرستان رازی', 'RAZI HIGH SCHOOL', '#133974', chalk);

      // A geometry board on trestles. A 3-4-5 triangle and its right angle.
      for (const side of [-1, 1]) {
        const x = -4.55 + side * 1.39;
        for (const k of [-1, 1])
          b.rod('earth', [x, -0.03, 2.15 + k * 0.4], [x, 2.26, 2.15], 0.085, 0.068, 5);
      }
      b.box('earth', -4.55, 0.78, 2.22, 3.62, 1.93, 0.17);
      b.box('#204744', -4.55, 0.88, 2.31, 3.43, 1.73, 0.06);
      b.box('bronze', -4.55, 0.82, 2.4, 3.68, 0.088, 0.27);
      b.box(chalk, -4.82, 0.916, 2.47, 0.17, 0.036, 0.04);
      b.sign(-3.75, 1.81, 2.36, 1.51, 0.53, 'هندسه', 'GEOMETRY', '#204744', chalk);
      const points = [[-6, 2.36], [-6, 1.16], [-4.4, 1.16], [-6, 2.36]];
      for (let i = 1; i <= 3; i++)
        b.rod(i === 3 ? 'honey' : chalk, [...points[i - 1], 2.36], [...points[i], 2.36], 0.021, 0.021, 4);
      b.box(chalk, -5.92, 1.31, 2.365, 0.17, 0.022, 0.023);
      b.box(chalk, -5.84, 1.16, 2.365, 0.023, 0.17, 0.023);

      b.box('#63584d', -7.65, -0.03, 1.85, 1.57, 0.46, 1.11);
      for (const [u, h, key] of [[-8.1, 2, 'red'], [-7.65, 2.48, 'honey'], [-7.2, 1.72, 'teal']]) {
        b.disc(key, u, 1.85, 0.43, 0.205, 0.205, h, 6);
        b.lathe('#efd0a0', u, 1.85, 0.43 + h, [[0.205, 0], [0.059, 0.35]], 6);
        b.lathe('slate', u, 1.85, 0.78 + h, [[0.059, 0], [0, 0.14]], 6);
      }
    },
  },
  {
    // Sattari side of the block. Clock and relief inspired by the Zafar
    // service, not a second bus stop. Fleet colour: web/traffic.js.
    frame: '16J',
    solids: [[0, 0.37, 4.86, 0.74]],
    draw(b) {
      const sky = '#306580', red = '#bc302b', indigo = '#142f44';
      b.box('#c2b9a2', 0, -0.04, 0.18, 4.8, 8.52, 0.36);
      b.box(indigo, 0, -0.03, 0.37, 4.86, 0.58, 0.74);
      b.box(sky, 0, 0.56, 0.37, 4.54, 7.76, 0.09);
      for (const s of [-1, 1]) {
        b.box(indigo, 2.31 * s, 0.54, 0.5, 0.15, 7.82, 0.35);
        b.box('bronze', 2.31 * s, 0.55, 0.68, 0.052, 7.76, 0.044);
      }
      b.box(indigo, 0, 8.33, 0.51, 4.94, 0.19, 1.01);
      b.floor('bronze', 0, 0.51, 4.94, 1.01, 8.33);
      b.box('light', 0, 8.26, 0.88, 3.7, 0.068, 0.067);
      // Alborz silhouettes in layers of enamel.
      for (const [x, y, w, v, colour] of [[0.64, 4.62, 1.5, 0.43, '#a4b9b8'],
        [-0.85, 4.16, 1.36, 0.45, '#679194'], [1.44, 3.26, 0.76, 0.47, '#51767a']]) {
        b.quad(colour, [x - w, 1.69, v], [x + w, 1.69, v], [x + 0.08, y - 0.09, v], [x, y, v]);
        b.quad('ivory', [x - 0.23 * w, y * 0.77 + 0.389, v + 0.01], [x, y - 0.35, v + 0.01],
          [x + 0.23 * w, y * 0.77 + 0.389, v + 0.01], [x, y, v + 0.01]);
      }
      for (let i = -7; i <= 7; i++) {
        const h = 0.61 + ((i + 8) * 5 % 7) * 0.116;
        b.box(i % 2 ? '#30515a' : indigo, i * 0.29, 1.41, 0.51, 0.294, h, 0.074);
        b.box('goldLight', i * 0.29, 1.16 + h, 0.56, 0.097, 0.108, 0.024);
      }
      // Side elevation of a red articulated bus with folding doors.
      b.box('ivory', 0, 1.09, 0.56, 4.4, 0.095, 0.33);
      for (const s of [-1, 1]) {
        b.box(red, s * 1.11, 1.29, 0.61, 1.87, 0.74, 0.25);
        b.box('#0f2730', s * 1.11, 1.55, 0.75, 1.87, 0.38, 0.058);
        b.box('ivory', s * 1.11, 1.48, 0.76, 1.87, 0.041, 0.06);
        for (let i = 0; i < 5; i++)
          b.box('#749eac', s * (0.36 + i * 0.369), 1.6, 0.785, 0.31, 0.28, 0.025);
        b.box(indigo, 1.13 * s, 1.31, 0.807, 0.37, 0.61, 0.035);
        for (const k of [-1, 1])
          b.box('#53859a', 1.13 * s + k * 0.084, 1.39, 0.83, 0.126, 0.48, 0.034);
        b.box(s < 0 ? 'light' : 'orange', 1.96 * s, 1.35, 0.75, 0.123, 0.08, 0.053);
      }
      for (let i = -3; i <= 3; i++)
        b.box(i % 2 ? 'steel' : 'metal', i * 0.051, 1.32, 0.65, 0.05, 0.67, 0.17);
      for (const x of [-1.61, -0.49, 1.61]) {
        b.rod('#141e26', [x, 1.33, 0.7], [x, 1.33, 0.85], 0.173, 0.173, 12);
        b.rod('#141e26', [x, 1.33, 0.85], [x, 1.33, 0.86], 0.173, 0.08, 12);
        b.rod('steel', [x, 1.33, 0.86], [x, 1.33, 0.89], 0.081, 0, 10);
      }
      b.sign(0, 0.8, 0.47, 3.91, 0.44, 'میدان راه‌آهن تا میدان تجریش', 'RAILWAY SQ  •  TAJRISH SQ', indigo);
      b.sign(0, 3.21, 0.59, 3.04, 0.75, 'خط ۷ تندرو', 'BRT   /   LINE 7', '#9d302b');
      // Raised clock face with stepped bezel and twelve applied hour indices.
      for (const [a, r, v, z, key] of [[1.82, 1.82, 0.41, 0.71, indigo], [1.82, 1.67, 0.71, 0.79, 'bronze'],
        [1.67, 0, 0.79, 0.8, '#ebdfbb']])
        b.rod(key, [0, 6.22, v], [0, 6.22, z], a, r, 32);
      for (let i = 0; i < 60; i++) {
        const a = i * Math.PI / 30, x = Math.sin(a), y = Math.cos(a);
        const r = i % 5 ? 1.46 : 1.23, w = i % 5 ? 0.014 : 0.06;
        b.rod(indigo, [x * r, 6.22 + y * r, 0.834], [x * 1.55, 6.22 + y * 1.55, 0.834], w, w, 4);
      }
      b.rod(indigo, [0, 6.22, 0.87], [-0.84, 6.8, 0.87], 0.097, 0.055, 5);
      b.rod(red, [0, 6.22, 0.91], [1.15, 6.89, 0.91], 0.066, 0.029, 5);
      b.ball('bronze', 0, 6.22, 0.92, 0.15, 0.15, 0.12, 6);
    },
  },
];
