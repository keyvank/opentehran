// 9.00–9.50 km. Frames: data/scene.pack via target/valiasr/19.txt. The furniture
// and Arabic dining pins, municipal boundary, industrial office and journalists'
// club in data/search.gz inform these street displays, not replicas of premises.
// Photo subjects: Kamyar Adl, baghali on this avenue (cart position illustrative)
// https://commons.wikimedia.org/wiki/File:2011_Baghghali_in_Valiasr_street_Tehran_5894291396_by_Kamyar_Adl.jpg
// and Behrooz Rezvani, Valiasr / broadcasting district / Tochal
// https://commons.wikimedia.org/wiki/File:Valyasre_Ave._Trhran_-_panoramio.jpg
const { sin, cos, PI } = Math;
const brass = '#daaa58', iron = '#23303a', walnut = '#653925';

export default [
  {
    frame: '19A',
    pin: ['Valiasr · Baghali Cart', 'ولیعصر · چرخ باقالی‌فروشی', 'food',
      'Hot broad beans and beetroot under a striped awning', 'baghali laboo labu باقالی لبو چرخ دستی'],
    eye: [1.8, 5.3], aim: [0, 1.15], pitch: -0.055,
    solids: [[0, 1.07, 3.64, 1.44], [-2.38, 1, 0.93, 1.12], [2.16, 1, 0.78, 1.08]],
    draw(b) {
      // Handcart on spoked iron wheels, two rear stays and a wooden push bar.
      b.box('cherry', 0, 0.5, 1, 3.35, 0.55, 1.12);
      b.box('red', 0, 0.61, 1.57, 3.28, 0.37, 0.05);
      b.box('steel', 0, 1.05, 1, 3.55, 0.08, 1.29);
      b.sign(0, 0.79, 1.61, 1.5, 0.41, 'باقالی داغ', 'HOT BAGHALI', '#ffe8b2', '#821f25');
      for (const s of [-1, 1]) {
        const x = s * 1.25;
        b.box(iron, x, -0.03, 0.52, 0.083, 0.55, 0.09);
        b.rod(iron, [x, 0.43, 0.72], [x, 0.43, 1.74], 0.066);
        b.ball(brass, x, 0.43, 1.735, 0.084, 0.084, 0.05, 6);
        for (let i = 0; i < 16; i++) {
          const a = i * PI / 8, t = a + PI / 8;
          const p = [x + 0.36 * cos(a), 0.43 + 0.36 * sin(a), 1.69];
          const q = [x + 0.36 * cos(t), 0.43 + 0.36 * sin(t), 1.69];
          b.rod(iron, p, q, 0.042, 0.042, 6);
          if (i % 2 === 0) b.rod('steel', [x, 0.43, 1.69], p, 0.015, 0.014, 4);
        }
        b.rod(walnut, [1.57, 0.71, 1 + s * 0.44], [2.49, 1, 1 + s * 0.44], 0.045);
        for (const v of [0.48, 1.53]) b.box(iron, s * 1.62, 1.13, v, 0.062, 1.58, 0.062);
        b.rod(iron, [s * 1.62, 2.42, 0.17], [s * 1.62, 2.9, 1.04], 0.04);
        b.rod(iron, [s * 1.62, 2.9, 1.04], [s * 1.62, 2.42, 1.95], 0.04);
      }
      b.rod(walnut, [2.49, 1, 0.52], [2.49, 1, 1.48], 0.052);
      b.box(iron, 0, 2.84, 1.04, 3.84, 0.075, 0.072);
      for (let i = -6; i <= 6; i++) {
        const l = i * 0.3 - 0.15, r = l + 0.3, cloth = i % 2 ? '#f6dfad' : '#b83232';
        for (const v of [0.12, 2]) {
          b.quad(cloth, [l, 2.91, 1.04], [r, 2.91, 1.04], [r, 2.42, v], [l, 2.42, v]);
          b.quad(cloth, [l, 2.42, v], [r, 2.42, v], [r - 0.028, 2.21, v], [l + 0.028, 2.21, v]);
        }
      }
      b.box('goldLight', 0, 2.59, 1.47, 2.82, 0.06, 0.08);
      b.sign(0, 2.46, 2.03, 2.18, 0.58, 'باقالی و لبو', 'BEANS & BEETS', '#891e2c', '#fff1c8');

      // Rolled rims, broad beans, small red beets and a serving ladle.
      for (const s of [-1, 1]) {
        const x = 0.56 * s, food = s < 0 ? '#a1a250' : '#931439';
        b.lathe('steel', x, 1, 1.13, [[0.32, 0], [0.42, 0.13], [0.47, 0.31],
          [0.51, 0.31], [0.49, 0.36], [0.45, 0.35]], 14);
        b.lathe(food, x, 1, 1.45, [[0.46, 0], [0.36, 0.1], [0, 0.17]], 12);
        for (let i = 0; i < 22; i++) {
          const r = 0.38 * Math.sqrt(i / 22), t = 2.4 * i;
          const color = i % 3 ? food : s < 0 ? '#c1bc69' : '#bc2850';
          b.lathe(color, x + r * cos(t), 1 + r * sin(t), 1.585 - r * 0.25,
            [[0.062, 0], [0.078, 0.05], [0, s < 0 ? 0.082 : 0.122]], 6, s < 0 ? 0.58 : 1);
        }
        b.rod('steel', [x + s * 0.22, 1.5, 1.12], [x + s * 0.58, 1.88, 0.83], 0.023);
      }
      for (let i = 0; i < 6; i++) b.disc('ivory', -1.32, 1.24, 1.13 + i * 0.051, 0.19, 0.19, 0.04, 10);
      for (const v of [0.78, 1.22]) {
        b.lathe(v < 1 ? 'earth' : 'white', 1.32, v, 1.13, [[0.1, 0], [0.1, 0.23], [0.046, 0.3], [0.046, 0.4]], 8);
        b.disc('red', 1.32, v, 1.51, 0.059, 0.059, 0.06, 8);
      }
      for (let i = 0; i < 2; i++) {
        const y = 0.04 + i * 0.38;
        b.box('earth', -2.38, y, 1, 0.9, 0.36, 1.1);
        for (let j = 0; j < 3; j++) b.box('brick', -2.38, y + j * 0.125, 1.55, 0.91, 0.088, 0.038);
      }
      for (let i = 0; i < 5; i++) b.disc('#741831', -2.68 + i * 0.15, 1.21 - 0.29 * (i % 2), 0.78, 0.119, 0.11, 0.14, 7);
    },
  },
  {
    frame: '19C',
    solids: [[0, 0.26, 6.28, 0.38], [0, 1.24, 1.92, 1.64],
      [-2.07, 1, 1.41, 1.35], [2.07, 1, 1.41, 1.35]],
    draw(b) {
      // A coffee service between two joinery samples. The slatted wings fold
      // around the seats; the open diamonds are visible from either side.
      for (const x of [-3.04, -1.1, 1.1, 3.04]) {
        b.box(walnut, x, -0.05, 0.27, 0.18, 2.96, 0.22);
        for (const y of [0.18, 1.36, 2.7]) b.box(brass, x, y, 0.27, 0.2, 0.07, 0.24);
      }
      b.box(walnut, 0, 2.87, 0.28, 6.4, 0.19, 0.34);
      b.box(brass, 0, 3.06, 0.28, 6.54, 0.054, 0.38);
      b.box('teal', 0, 2.23, 0.24, 2.2, 0.66, 0.19);
      b.sign(0, 2.55, 0.36, 2.16, 0.61, 'قهوهٔ عربی', 'ARABIC COFFEE', '#125358', '#ffedb9');
      for (const s of [-1, 1]) {
        const x = s * 2.07;
        b.box(walnut, x, 1.37, 0.27, 1.96, 0.12, 0.17);
        for (let i = -2; i <= 2; i++) for (let j = 0; j < 3; j++) {
          const u = x + i * 0.35, y = 1.49 + j * 0.46;
          for (const d of [-1, 1]) {
            b.rod('earth', [u, y, 0.27], [u + d * 0.175, y + 0.23, 0.27], 0.035, 0.035, 4);
            b.rod('earth', [u + d * 0.175, y + 0.23, 0.27], [u, y + 0.46, 0.27], 0.035, 0.035, 4);
          }
        }
        b.rod(walnut, [x, 2.98, 0.26], [x, 2.98, 1.41], 0.062);
        b.rod(brass, [x, 2.98, 1.36], [x, 2.6, 1.36], 0.018);
        b.lathe(brass, x, 1.36, 2, [[0, 0], [0.2, 0.12], [0.14, 0.46], [0.22, 0.47], [0, 0.63]], 8);
        b.lathe('goldLight', x, 1.36, 2.12, [[0.21, 0], [0.185, 0.33]], 8);
        for (const d of [-1, 1]) {
          const u = x + d * 0.57;
          for (const v of [0.59, 1.43]) {
            b.rod(walnut, [u + d * 0.09, 0.02, v], [u, 0.84, v], 0.051, 0.069, 6);
          }
          b.box('earth', u, 0.81, 1, 0.16, 0.073, 1.05);
          b.rod(brass, [u, 0.82, 1.43], [u, 1.04, 0.54], 0.027);
        }
        b.box(walnut, x, 0.39, 1, 1.17, 0.15, 1.02);
        b.box(s > 0 ? '#bf5f39' : 'teal', x, 0.54, 1, 1.11, 0.18, 0.97);
        b.box('faience', x, 0.72, 0.62, 1.1, 0.59, 0.22);
        for (const y of [0.55, 0.68]) b.box(brass, x, y, 1.49, 1.11, 0.019, 0.023);
      }
      // Sculpted dallah: a bulb, cinched waist, stepped lid and long hooked lip.
      b.lathe(walnut, 0, 1.23, 0, [[0.82, 0], [0.71, 0.21], [0.59, 0.57], [0.91, 0.72]], 10, 0.86);
      b.disc(brass, 0, 1.23, 0.72, 0.93, 0.81, 0.08, 14);
      b.disc('#7a4625', 0, 1.23, 0.8, 0.88, 0.76, 0.015, 14);
      b.lathe(brass, 0, 1.06, 0.815, [[0.27, 0], [0.34, 0.09], [0.36, 0.3], [0.28, 0.45],
        [0.18, 0.56], [0.22, 0.73], [0.29, 0.83], [0.24, 0.86], [0.22, 0.94],
        [0.06, 1.07], [0.08, 1.16], [0, 1.28]], 14);
      for (const [y, r] of [[0.95, 0.36], [1.37, 0.2], [1.63, 0.3]]) b.disc('bronze', 0, 1.06, y, r, r, 0.034, 12);
      b.rod(brass, [-0.19, 1.44, 1.06], [-0.54, 1.55, 1.06], 0.13, 0.088);
      b.rod(brass, [-0.54, 1.55, 1.06], [-0.87, 1.94, 1.06], 0.09, 0.018);
      for (let i = 0; i < 9; i++) {
        const a = i * PI / 9, t = a + PI / 9;
        b.rod('bronze', [0.25 + 0.36 * sin(a), 1.37 + 0.25 * cos(a), 1.06],
          [0.25 + 0.36 * sin(t), 1.37 + 0.25 * cos(t), 1.06], 0.042, 0.042, 6);
      }
      for (let i = -2; i <= 2; i++) {
        const v = 1.73 - i * i * 0.065;
        b.lathe('ivory', i * 0.27, v, 0.815, [[0.068, 0], [0.11, 0.15], [0.095, 0.15]], 8);
        b.disc(walnut, i * 0.27, v, 0.944, 0.097, 0.097, 0.01, 8);
      }
    },
  },
  {
    frame: '19E',
    solids: [[0, 0.46, 6.48, 0.78], [-2.44, 1.54, 1.25, 1.21]],
    draw(b) {
      // The boundary pin is in the carriageway. Set the survey instruments
      // back on its west side; uphill is to the right in this frame.
      b.box('slate', 0, -0.1, 0.46, 6.48, 0.68, 0.78);
      b.box('porcelain', 0, 0.58, 0.46, 6.48, 0.09, 0.78);
      b.box('#325677', 0, 0.67, 0.34, 6.32, 1.75, 0.23);
      b.box(brass, 0, 2.42, 0.34, 6.36, 0.065, 0.31);
      const ridge = [2.1, 2.48, 2.21, 2.84, 2.62, 3.11, 2.8, 3.34, 2.92, 2.42, 2.64, 2.18, 2.02];
      for (let i = 0; i < 12; i++) {
        const x = (i - 6) * 0.52, a = ridge[i], c = ridge[i + 1];
        b.quad(a > c ? '#547890' : '#92bccc', [x, 1, 0.51], [x + 0.52, 1, 0.51],
          [x + 0.52, c, 0.49], [x, a, 0.49]);
        b.quad('ivory', [x, a, 0.49], [x + 0.52, c, 0.49],
          [x + 0.52, c - (i % 2 ? 0.18 : 0.35), 0.53], [x, a - (i % 2 ? 0.35 : 0.18), 0.53]);
      }
      // City silhouette cut from stepped metal strips below the snow line.
      for (let i = 0; i < 32; i++) {
        const x = (i - 15.5) * 0.19, h = 0.39 + (i * 13 % 17) * 0.041;
        b.box(i % 3 ? '#28555d' : '#153c4c', x, 0.67, 0.58, 0.2, h, 0.106);
        if (i % 4) b.box('light', x, 0.48 + h, 0.639, 0.075, 0.056, 0.018);
      }
      b.box('teal', 0, 0.68, 0.68, 3.63, 0.85, 0.075);
      b.sign(0, 1.1, 0.733, 3.56, 0.8, 'مرز نواحی شهرداری تهران', 'TEHRAN · DISTRICT LINE', '#184342', '#fff2c3');
      // Enamel compass rose and the red, north-facing half of the needle.
      for (let i = 0; i < 16; i++) {
        const a = i * PI / 8, t = a + PI / 8, r = i % 2 ? 0.36 : 0.62;
        const tip = [2.38 + r * cos(a), 1.7 + r * sin(a), 0.8];
        b.rod(brass, [2.38 + 0.68 * cos(a), 1.7 + 0.68 * sin(a), 0.75],
          [2.38 + 0.68 * cos(t), 1.7 + 0.68 * sin(t), 0.75], 0.025, 0.025, 5);
        b.quad(i === 0 ? 'red' : i % 2 ? 'jade' : 'ivory', tip,
          [2.38 + 0.14 * cos(t), 1.7 + 0.14 * sin(t), 0.8], [2.38, 1.7, 0.86],
          [2.38 + 0.14 * cos(a - PI / 8), 1.7 + 0.14 * sin(a - PI / 8), 0.8]);
      }
      b.sign(2.38, 0.87, 0.81, 0.94, 0.29, 'شمال', 'NORTH', '#163349');
      for (let i = 0; i < 3; i++) {
        const a = i * PI * 2 / 3 + 0.38;
        const foot = [-2.44 + 0.6 * cos(a), 0.03, 1.54 + 0.6 * sin(a)];
        b.rod('orange', foot, [-2.44 + 0.11 * cos(a), 1.44, 1.54 + 0.11 * sin(a)], 0.034, 0.079, 5);
        b.disc(iron, foot[0], foot[2], 0, 0.062, 0.062, 0.11, 6);
      }
      b.disc(iron, -2.44, 1.54, 1.4, 0.23, 0.23, 0.09, 10);
      b.disc('honey', -2.44, 1.54, 1.49, 0.19, 0.19, 0.08, 10);
      b.box('orange', -2.44, 1.57, 1.54, 0.28, 0.32, 0.27);
      b.rod(brass, [-2.88, 1.84, 1.64], [-2.09, 1.94, 1.38], 0.108, 0.068, 10);
      b.rod(iron, [-2.91, 1.84, 1.65], [-2.84, 1.84, 1.63], 0.125, 0.125, 10);
      b.ball('teal', -2.91, 1.84, 1.65, 0.03, 0.1, 0.1, 8);
      b.rod(iron, [-2.44, 1.69, 1.62], [-2.44, 1.69, 1.77], 0.065);
    },
  },
  {
    frame: '19F',
    pin: ['Valiasr · Wheels of Industry', 'ولیعصر · چرخ‌های صنعت', 'landmark',
      'Meshing cast gears and a turbine rotor on the west forecourt', 'machinery gears turbine چرخ‌دنده توربین صنعت'],
    eye: [-4.6, 15], aim: [0, 2.4], pitch: 0.165,
    solids: [[0, 0.5, 19.6, 1], [-5.59, 3.7, 6.94, 1.96], [5.51, 3.7, 6.86, 1.96]],
    draw(b) {
      // A screen on the middle 20 m of the surveyed 35 m-high office wall.
      // Pairs of incised fins throw narrow shadows over the glazed bays.
      b.box('#d9cbb4', 0, -0.16, 0.23, 19.6, 32.6, 0.41);
      b.box(iron, 0, 0, 0.47, 18.51, 6.13, 0.17);
      for (let i = -3; i <= 3; i++) {
        const x = i * 2.6;
        b.box('#244657', x, 0.17, 0.58, 2.47, 5.78, 0.15);
        b.box('steel', x, 0.15, 0.69, 0.074, 5.87, 0.096);
        b.box('#333b42', x, 6.47, 0.46, 2.51, 24.7, 0.12);
        for (let j = 0; j < 7; j++) {
          const y = 6.76 + j * 3.48;
          b.box((j + i) % 3 ? '#56808a' : '#7b9da7', x, y, 0.55, 2.38, 2.71, 0.09);
          b.box('#345462', x, y, 0.63, 0.074, 2.71, 0.096);
          b.box('#e2d6c3', x, y + 2.71, 0.73, 2.46, 0.18, 0.62);
          if ((i + j) % 4 === 0) b.box('ivory', x, y + 2, 0.63, 2.38, 0.62, 0.058);
        }
      }
      for (let i = 0; i <= 7; i++) {
        const x = (i - 3.5) * 2.6;
        b.box('ivory', x, -0.12, 0.71, 0.21, 31.52, 0.57);
        b.box('bronze', x, 6.53, 1.03, 0.079, 24.82, 0.18);
      }
      for (const s of [-1, 1]) {
        b.box(brass, s * 0.25, 0.94, 0.78, 0.048, 0.92, 0.078);
        b.box('steel', s * 4.65, 2.96, 0.68, 9.18, 0.13, 0.096);
      }
      b.box(iron, 0, 5.29, 1.89, 19.6, 0.18, 3.26);
      b.floor('#a45634', 0, 1.89, 19.6, 3.26, 5.29);
      b.box('goldLight', 0, 5.22, 3.42, 19.56, 0.095, 0.11);
      for (let i = -8; i <= 8; i++) {
        const x = 1.1 * i;
        b.rod('#b8653d', [x, 5.46, 3.45], [x, 6.83, 0.77], 0.06, 0.08, 4);
      }
      b.box(iron, 0, 4.88, 3.51, 5.38, 1.43, 0.23);
      b.sign(0, 5.6, 3.645, 5.25, 1.32, 'چرخ‌های صنعت', 'WHEELS OF INDUSTRY', '#1d3841', '#fff0c4');

      for (const x of [-5.59, 5.51]) {
        b.box('#3e484f', x, -0.09, 3.7, 6.84, 0.56, 1.91);
        b.box('steel', x, 0.47, 3.7, 6.84, 0.12, 1.96);
        b.sign(x, 0.31, 4.673, 1.56, 0.33, x < 0 ? 'چرخ‌دنده' : 'محور توربین',
          x < 0 ? 'GEARS' : 'TURBINE SHAFT', '#0d3d4a');
      }
      // Common pitch, half-tooth offset. Build annular faces and return the
      // tooth profiles in depth so the view through the spokes stays open.
      for (const [x, n, face, shift] of [[-6.82, 20, '#d76c30', 0], [-3.86, 12, '#5cb2aa', 0.5]]) {
        const r = n * 0.0925, h = 2.72, inner = r - 0.43;
        b.box(iron, x, 0.59, 3.12, 0.41, h - 0.52, 0.41);
        b.rod('steel', [x, h, 3.06], [x, h, 4.23], 0.28, 0.28, 12);
        b.rod(iron, [x, h, 3.51], [x, h, 4.15], 0.4, 0.41, 12);
        b.ball(brass, x, h, 4.23, 0.29, 0.29, 0.065, 10);
        for (let j = 0; j < 6; j++) {
          const t = j * PI / 3 + shift;
          b.rod(face, [x, h, 3.84], [x + (inner + 0.1) * cos(t), h + (inner + 0.1) * sin(t), 3.84],
            0.157, 0.095, 6);
        }
        for (let i = 0; i < n; i++) {
          let prev;
          for (const [phase, rise] of [[-0.5, -0.13], [-0.29, -0.13], [-0.19, 0.11],
            [0.19, 0.11], [0.29, -0.13], [0.5, -0.13]]) {
            const a = (i + phase + shift) * PI * 2 / n;
            const p = [[inner, 3.65], [inner, 4.04], [r + rise, 4.04], [r + rise, 3.65]]
              .map(([d, v]) => [x + d * cos(a), h + d * sin(a), v]);
            if (prev) for (let k = 0; k < 4; k++) {
              const next = (k + 1) % 4;
              b.quad(k % 2 ? face : '#48535a', prev[k], p[k], p[next], prev[next]);
            }
            prev = p;
          }
        }
      }
      // Graduated bladed rotor, stepped shaft ends and bearing pedestals.
      for (const x of [3.03, 8]) {
        b.box(iron, x, 0.59, 3.7, 0.42, 1.28, 0.94);
        b.rod('#c8783d', [x - 0.28, 1.93, 3.7], [x + 0.28, 1.93, 3.7], 0.47, 0.47, 12);
      }
      b.rod('steel', [2.35, 1.93, 3.7], [8.68, 1.93, 3.7], 0.25, 0.25, 10);
      for (let i = 0; i < 7; i++) {
        const x = 3.82 + i * 0.56, r = 0.7 + i * 0.087;
        b.rod(i % 2 ? 'bronze' : '#65838b', [x - 0.24, 1.93, 3.7], [x + 0.24, 1.93, 3.7], 0.48, 0.48, 12);
        for (let j = 0; j < 14; j++) {
          const a = j * PI / 7, t = a + 0.27;
          b.quad(j % 2 ? 'steel' : '#809aa5',
            [x - 0.2, 1.93 + 0.46 * cos(a), 3.7 + 0.46 * sin(a)],
            [x + 0.2, 1.93 + 0.46 * cos(a), 3.7 + 0.46 * sin(a)],
            [x + 0.1, 1.93 + r * cos(t), 3.7 + r * sin(t)],
            [x - 0.17, 1.93 + r * cos(a), 3.7 + r * sin(a)]);
        }
      }
    },
  },
  {
    frame: '19L',
    pin: ['Valiasr · Field Broadcast', 'ولیعصر · گزارش زنده', 'view',
      'A tripod camera, colour bars and a folding dish across from the press district',
      'reporters camera television journalists خبرنگار دوربین تلویزیون گزارش'],
    eye: [2.1, 6.1], aim: [0, 1.1], pitch: 0.05,
    solids: [[-2.05, 1.07, 1.6, 1.61], [-0.07, 1.07, 1.77, 1.25], [2.04, 1, 1.82, 1.39]],
    draw(b) {
      // Outside broadcast kit in the open bay across from the journalists.
      for (const x of [-0.07, 2.04]) {
        const h = x > 0 ? 0.58 : 0.93;
        b.box('#283e52', x, 0.13, 1.01, 1.7, h, 1.18);
        for (const d of [-1, 1]) {
          for (const v of [0.52, 1.49]) b.disc(iron, x + d * 0.69, v, -0.02, 0.091, 0.091, 0.18, 6);
          b.box('steel', x + d * 0.76, 0.15, 1.01, 0.063, h, 1.22);
          b.box('steel', x + d * 0.52, h - 0.14, 1.63, 0.11, 0.18, 0.045);
        }
        b.box('steel', x, h + 0.12, 1.01, 1.72, 0.059, 1.2);
        b.box(iron, x, h - 0.08, 1.61, 1.72, 0.045, 0.04);
      }
      b.sign(-0.07, 0.54, 1.629, 1.31, 0.38, 'واحد سیار', 'MOBILE UNIT', '#21354a');
      b.box(iron, -0.07, 1.1, 1.07, 1.48, 1.07, 0.82);
      b.box('#10171e', -0.07, 1.16, 1.5, 1.39, 0.96, 0.09);
      const bars = ['white', 'lemon', 'jade', 'green', '#b356a5', 'red', 'trainBlue'];
      for (let i = 0; i < bars.length; i++) {
        b.box(bars[i], -0.626 + i * 0.156, 1.43, 1.55, 0.156, 0.62, 0.031);
        b.box(i % 2 ? iron : bars[6 - i], -0.626 + i * 0.156, 1.32, 1.55, 0.156, 0.11, 0.031);
      }
      for (let j = 0; j < 5; j++) b.box(j ? 'steel' : 'goldLight', 0.501, 1.29 + j * 0.107, 1.56, 0.09, 0.055, 0.06);
      b.box('cherry', -0.07, 2.17, 1.22, 1.14, 0.39, 0.32);
      b.sign(-0.07, 2.36, 1.4, 1.11, 0.36, 'پخش زنده', 'LIVE', '#c71f2f', '#ffffff');

      // Split tripod legs, a pan handle, lens hood and viewfinder.
      for (let i = 0; i < 3; i++) {
        const t = PI * 2 * i / 3 + 0.53;
        const foot = [-2.05 + 0.76 * cos(t), 0.02, 1.07 + 0.76 * sin(t)];
        for (const s of [-1, 1]) {
          b.rod('steel', foot, [-2.05 + s * 0.064, 1.45, 1.07], 0.022, 0.033, 6);
        }
        b.rod(iron, [-2.05, 0.28, 1.07], foot, 0.032);
        b.disc(iron, foot[0], foot[2], 0, 0.06, 0.06, 0.087, 6);
      }
      b.disc('red', -2.05, 1.07, 1.36, 0.17, 0.17, 0.095, 10);
      b.disc(iron, -2.05, 1.07, 1.45, 0.19, 0.19, 0.2, 10);
      b.rod(iron, [-2.22, 1.57, 1.11], [-2.66, 1.24, 0.54], 0.027, 0.05);
      b.box('#424e57', -2.05, 1.65, 0.92, 0.61, 0.56, 0.94);
      b.box(iron, -2.05, 1.74, 0.38, 0.5, 0.42, 0.18);
      b.box(iron, -2.05, 2.21, 0.79, 0.39, 0.24, 0.52);
      b.box('red', -2.05, 2.27, 1.06, 0.21, 0.12, 0.046);
      b.rod(iron, [-2.05, 1.94, 1.29], [-2.05, 1.94, 1.85], 0.22, 0.2, 12);
      b.rod('steel', [-2.05, 1.94, 1.5], [-2.05, 1.94, 1.56], 0.23, 0.23, 12);
      b.rod(iron, [-2.05, 1.94, 1.78], [-2.05, 1.94, 2.09], 0.22, 0.33, 12);
      b.ball('#32657f', -2.05, 1.94, 1.87, 0.22, 0.22, 0.069, 10);
      b.ball('fluorescent', -2.13, 2.02, 1.94, 0.037, 0.037, 0.014, 6);

      // A shallow reflector tilted up; the feed and ribs share its axis.
      b.rod(iron, [2.04, 0.74, 0.97], [2.04, 2.42, 0.97], 0.082);
      for (const s of [-1, 1]) b.rod('steel', [2.04 + s * 0.76, 0.74, 0.97], [2.04, 2.07, 0.97], 0.038);
      const feed = [2.04, 3.06, 1.89];
      for (let i = 0; i < 24; i++) {
        let last;
        for (const r of [0, 0.3, 0.6, 0.9, 1.22]) {
          const d = 0.224 * r * r;
          const pair = [i, i + 1].map(j => {
            const t = j * PI / 12, y = r * sin(t);
            return [2.04 + r * cos(t), 2.37 + 0.8 * y + 0.6 * d, 0.97 - 0.6 * y + 0.8 * d];
          });
          if (last) {
            b.quad(i % 3 ? 'white' : '#d4e0e5', ...last, pair[1], pair[0]);
            if (i % 3 === 0) b.rod('steel', last[0], pair[0], 0.019, 0.019, 4);
          }
          last = pair;
        }
        b.rod('steel', last[0], last[1], 0.03, 0.03, 5);
        if (i % 8 === 2) b.rod(iron, last[0], feed, 0.021, 0.021, 5);
      }
      b.rod('red', [2.04, 2.89, 1.66], feed, 0.13, 0.085, 8);
      b.ball(iron, ...feed, 0.094, 0.097, 0.096, 6);
    },
  },
];
