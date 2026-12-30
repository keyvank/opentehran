// 5.0–5.5 km. Wall limits: data/scene.pack via target/valiasr/11.txt.
// data/search.gz supplies the local names and trades. These are original
// street exhibits and approximate frontage details, not surveyed shop elevations.
export default [
  {
    // Shirvan, north of the alley. A play on the nearby name آوای کودک.
    frame: '11C',
    pin: ['Valiasr · Shirvan chimes', 'ولیعصر · زنگ‌های شروان', 'landmark',
      'Follow the birds on five wires above eight bronze chimes',
      'Shervan Shirvan birds music chimes شروان آوای پرندگان موسیقی'],
    eye: [-1.4, 9.6], pitch: 0.14,
    solids: [[0, 0.45, 14.8, 0.9], [0, 1.23, 8.52, 1.04]],
    draw(b) {
      const ink = '#16313f', brass = '#cca15c';
      b.box('bond', 0, -0.07, 0.22, 14.7, 5.93, 0.38);
      b.box(ink, 0, 0.19, 0.49, 8.44, 5.29, 0.28);
      b.box('#285569', 0, 2.87, 0.647, 8.12, 2.51, 0.043);
      b.box('stoneRose', 0, 5.69, 0.47, 14.8, 0.24, 0.9);
      b.box(ink, 0, 5.48, 0.81, 8.66, 0.18, 1.56);
      b.floor('earth', 0, 0.81, 8.66, 1.56, 5.478);
      b.box('light', 0, 5.436, 1.42, 8.17, 0.045, 0.074);

      // Fanlights and staggered brick grilles at the ends of the soundboard.
      for (const s of [-1, 1]) {
        const x = 5.8 * s;
        b.box('umber', x, -0.04, 0.45, 2.54, 4.93, 0.23);
        for (const j of [-1, 1]) {
          const u = x + j * 0.578;
          b.box('#1e7174', u, 0.12, 0.58, 1.106, 2.91, 0.085);
          b.box(ink, u, 0.46, 0.63, 0.87, 2.25, 0.033);
          for (let i = -2; i <= 2; i++) b.box('#427b7a', u + i * 0.168, 0.53, 0.652, 0.14, 2.09, 0.044);
          b.box(brass, x + j * 0.16, 1.06, 0.71, 0.05, 0.46, 0.102);
        }
        b.box('#4e8d9f', x, 3.22, 0.57, 2.35, 1.49, 0.09);
        for (let i = 0; i < 6; i++) {
          for (let j = 0; j < 5 - i % 2; j++) {
            const u = x + (j - 2 + 0.5 * (i % 2)) * 0.466;
            b.box(i % 2 ? 'brick' : '#bd7650', u, 3.2 + i * 0.257, 0.7, 0.31, 0.19, 0.258);
          }
        }
        b.box('bronze', x, 3.02, 0.61, 2.77, 0.144, 0.52);
        b.box('faience', x, 4.97, 0.44, 2.54, 0.42, 0.093);
      }
      b.sign(-5.8, 2.58, 0.702, 1.7, 0.49, 'کوچه شروان', 'SHIRVAN ALLEY', '#244876');

      // The birds perch at different pitches; two folded tail feathers, an
      // enamelled wing and a copper breast project from the stave.
      for (let i = 0; i < 5; i++) b.rod(brass, [-4.16, 3.24 + i * 0.33, 0.91],
        [4.16, 3.24 + i * 0.33, 0.91], 0.026, 0.026, 5);
      for (const [x, line, s, colour] of [
        [-3.23, 0, 1, 'jade'], [-1.66, 2, 1, 'honey'], [0.08, 4, -1, 'rose'],
        [1.46, 1, -1, 'azure'], [3.1, 3, 1, 'ivory'],
      ]) {
        const y = 3.24 + line * 0.33;
        for (const j of [-1, 1]) {
          b.rod('bronze', [x + 0.1 * j, y, 0.91], [x + 0.055 * j, y + 0.25, 0.94], 0.023, 0.02, 4);
          b.quad(colour, [x - s * 0.22, y + 0.27, 0.95], [x - s * 0.79, y + 0.23 + j * 0.13, 0.89],
            [x - s * 0.75, y + 0.34 + j * 0.13, 1.01], [x - s * 0.18, y + 0.4, 1.02]);
        }
        b.lathe('#d8854d', x, 0.94, y + 0.13, [[0, 0], [0.31, 0.09], [0.4, 0.22],
          [0.29, 0.4], [0, 0.46]], 8, 0.48);
        b.ball(colour, x + 0.24 * s, y + 0.543, 0.96, 0.209, 0.212, 0.183, 7);
        b.rod('honey', [x + s * 0.37, y + 0.53, 0.978], [x + s * 0.635, y + 0.486, 0.982], 0.09, 0, 5);
        b.box(ink, x + s * 0.312, y + 0.564, 1.128, 0.052, 0.051, 0.043);
        b.quad(colour, [x - s * 0.49, y + 0.39, 1.067], [x - s * 0.12, y + 0.236, 1.132],
          [x + 0.14 * s, y + 0.432, 1.141], [x - 0.08 * s, y + 0.528, 1.134]);
      }
      b.box('#774336', 0, -0.08, 1.05, 8.48, 0.67, 1.3);
      b.box(brass, 0, 0.55, 1.1, 8.5, 0.096, 1.28);
      b.sign(0, 0.36, 1.716, 2.13, 0.37, 'آوای پرندگان', 'BIRDSONG', ink);
      b.box('#8a5032', 0, 2.8, 1.09, 8.33, 0.16, 0.95);
      for (let i = 0; i < 8; i++) {
        const x = (i - 3.5) * 0.86, y = 0.78 + i * 0.116;
        b.rod('steel', [x, 2.56, 1.3], [x, 2.82, 1.3], 0.033, 0.033, 5);
        b.lathe(brass, x, 1.3, y, [[0.236, 0.026], [0.262, 0], [0.254, 0.065],
          [0.173, 0.21], [0.173, 2.51 - y], [0.111, 2.6 - y], [0, 2.6 - y]], 9);
        b.disc('umber', x, 1.3, y + 0.023, 0.233, 0.233, 0.009, 9);
        b.disc(['teal', 'cherry', 'cobalt', 'jade'][i % 4], x, 1.3, y + 0.23, 0.186, 0.186, 0.106, 9);
      }
      for (const s of [-1, 1]) {
        b.box(ink, s * 4.1, 0.61, 1.13, 0.21, 4.88, 0.85);
        b.rod(brass, [3.97 * s, 0.83, 1.62], [3.58 * s, 1.43, 1.62], 0.048, 0.031, 6);
        b.ball('cherry', 3.58 * s, 1.43, 1.62, 0.119, 0.119, 0.115, 6);
      }
    },
  },
  {
    // The banking frontage at 5153 m, just south of Ali Nemati. Unbranded.
    frame: '11E',
    solids: [[0, 0.36, 9.6, 0.72], [-2.84, 0.98, 2.45, 0.74]],
    draw(b) {
      const stone = '#e0cfb6', wine = '#a93135', glass = '#244550';
      b.box(stone, 0, -0.08, 0.19, 9.56, 10.1, 0.35);
      b.box(glass, 0, 3.56, 0.395, 9.03, 6.2, 0.123);
      // Folded sun breaks cast narrow shadows on the ribbon windows.
      for (const y of [3.66, 6.68]) {
        for (let j = 0; j < 6; j++) {
          const x = -3.75 + j * 1.5;
          b.box(j % 3 ? '#397080' : '#335663', x, y + 0.47, 0.47, 1.42, 2.29, 0.05);
          b.quad('#568590', [x - 0.66, y + 0.82, 0.508], [x + 0.68, y + 1.56, 0.508],
            [x + 0.68, y + 1.88, 0.508], [x - 0.66, y + 1.14, 0.508]);
          b.box('steel', x, y + 2.02, 0.52, 1.5, 0.049, 0.063);
        }
        for (let j = -3; j <= 3; j++) {
          const x = j * 1.5, u = x + (j < 0 ? 0.28 : -0.28);
          for (const s of [-1, 1]) b.quad(s < 0 ? '#ae9175' : stone, [x + s * 0.111, y, 0.446],
            [u, y, 1.068], [u, y + 3.02, 1.068], [x + s * 0.111, y + 3.02, 0.446]);
          b.box('bronze', u, y, 1.059, 0.042, 3.04, 0.046);
        }
        b.box(stone, 0, y, 0.68, 9.54, 0.41, 0.93);
        b.box('#907457', 0, y + 0.115, 1.15, 9.48, 0.043, 0.053);
      }
      b.box(stone, 0, 9.69, 0.62, 9.56, 0.35, 1.07);
      b.box(wine, 0, 2.79, 0.825, 9.56, 0.87, 1.56);
      b.floor('slate', 0, 0.825, 9.56, 1.56, 2.787);
      b.box('fluorescent', 0, 2.736, 1.422, 9.1, 0.054, 0.066);
      b.sign(1.37, 3.22, 1.618, 3.46, 0.74, 'خدمات بانکی', 'BANKING SERVICES', wine);
      b.sign(-2.84, 3.22, 1.618, 2.14, 0.67, 'خودپرداز', 'ATM', '#f4e3c9', '#70202a');
      for (let j = 0; j < 4; j++) {
        const x = -0.584 + j * 1.338;
        b.box(glass, x, 0, 0.424, 1.323, 2.78, 0.114);
        b.box('#507682', x, 0.29, 0.485, 1.223, 2.29, 0.036);
        b.box('steel', x - 0.648, -0.04, 0.537, 0.063, 2.84, 0.11);
        for (const y of [1.09, 1.22]) b.box('ivory', x, y, 0.523, 1.277, 0.041, 0.034);
        if (j === 1 || j === 2) b.box('steel', x + (j === 1 ? 0.52 : -0.52), 0.7, 0.575, 0.061, 1.14, 0.194);
      }
      b.box('#51474a', -2.84, -0.07, 0.7, 2.4, 2.86, 0.72);
      for (const s of [-1, 1]) {
        b.box(wine, -2.84 + s * 1.07, -0.05, 0.858, 0.23, 2.87, 0.92);
        b.box('light', -2.84 + s * 0.978, 0.21, 1.325, 0.033, 2.4, 0.029);
      }
      b.box('steel', -2.84, 0.54, 1.09, 1.45, 1.61, 0.179);
      b.box('slate', -3.044, 1.301, 1.194, 0.826, 0.66, 0.103);
      b.box('#60bdcf', -3.044, 1.38, 1.257, 0.593, 0.48, 0.036);
      b.box('fluorescent', -3.05, 1.695, 1.281, 0.314, 0.044, 0.018);
      b.box('slate', -2.38, 1.536, 1.199, 0.316, 0.175, 0.14);
      b.box('jade', -2.38, 1.6, 1.28, 0.223, 0.032, 0.042);
      b.box('slate', -2.84, 0.8, 1.185, 0.75, 0.086, 0.143);
      b.box('#485363', -3.04, 1.07, 1.22, 0.54, 0.101, 0.25);
      for (let i = 0; i < 12; i++) b.box(i === 11 ? 'green' : 'steel', -3.163 + i % 4 * 0.08, 1.17,
        1.219 + Math.floor(i / 4) * 0.049, 0.063, 0.019, 0.038);
      b.sign(-2.84, 2.427, 1.072, 1.43, 0.38, 'شبانه‌روزی', '24 HOURS', '#313843');
    },
  },
  {
    // data/graph.gz: the steps run west from [1004.3,-5063.7], uphill
    // (+u) of this wall. Keep the path free; the stepped seats frame a relief.
    // Street context: Mostafa Asgari, Tasnim, پله های خیابان ولیعصر
    // https://commons.wikimedia.org/wiki/File:1396110117360676113099994_پله_های_خیابان_ولیعصر.jpg
    frame: '11J',
    pin: ['Valiasr · Shabdiz relief', 'ولیعصر · نقش‌برجسته شبدیز', 'landmark',
      'The black horse from Nezami’s poem beside the Khosrow and Shirin steps',
      'Khosro Shirin Nezami Ganjavi Shabdiz steps پله خسرو و شیرین نظامی گنجوی شبدیز'],
    eye: [-1.2, 10.4], pitch: 0.195,
    solids: [[0, 0.73, 15.43, 1.46], [-6.13, 2.23, 2.96, 2.04], [6.13, 2.23, 2.96, 2.04]],
    draw(b) {
      const blue = '#143654', gold = '#edbe67', dark = '#151d29', coat = '#263140';
      b.box('bond', 0, -0.095, 0.25, 15.36, 7.59, 0.44);
      b.box('stoneRose', 0, 7.44, 0.48, 15.54, 0.195, 0.92);
      b.box(blue, 0, 0.08, 0.5, 9.17, 7.17, 0.216);
      b.box('#408c9e', 0, 1.02, 0.628, 8.04, 2.48, 0.059);

      // Paired courses of projecting glazed voussoirs, with a pointed crown.
      for (const s of [-1, 1]) {
        b.box('faience', s * 4.255, 0.86, 0.769, 0.46, 2.72, 0.551);
        b.box(gold, s * 4.032, 0.86, 1.043, 0.065, 2.68, 0.061);
        b.box('ivory', s * 4.284, 3.32, 0.849, 0.747, 0.217, 0.73);
        for (let i = 0; i < 16; i++) {
          const a = i * Math.PI / 32, c = (i + 1) * Math.PI / 32;
          const x = 4.02 * s * Math.cos(a), u = 4.02 * s * Math.cos(c);
          const y = 3.5 + 2.54 * Math.sin(a) + 0.68 * (1 - Math.cos(a)) ** 3;
          const h = 3.5 + 2.54 * Math.sin(c) + 0.68 * (1 - Math.cos(c)) ** 3;
          b.quad('#408c9e', [x, 3.495, 0.654], [u, 3.495, 0.654], [u, h, 0.654], [x, y, 0.654]);
          b.quad('#77523c', [x, y, 0.65], [u, h, 0.65], [u, h, 1.058], [x, y, 1.058]);
          for (const [r, q, key] of [[0, 0.02, gold], [0.02, 0.112, i % 2 ? 'azure' : 'faience'],
            [0.112, 0.131, 'ivory']]) {
            b.quad(key, [x * (1 + r), y + r * (y - 3.5), 1.058], [u * (1 + r), h + r * (h - 3.5), 1.058],
              [u * (1 + q), h + q * (h - 3.5), 1.058], [x * (1 + q), y + q * (y - 3.5), 1.058]);
          }
        }

        // The small flanking flights double as seats; each riser is tiled.
        const x = 6.13 * s;
        for (let i = 0; i < 5; i++) {
          const z = 2.98 - i * 0.46, y = 0.3 + i * 0.255;
          b.box(i % 2 ? 'teal' : 'faience', x, -0.065, z, 2.86, y, 0.46);
          b.box('#dbbea0', x, y - 0.065, z, 2.933, 0.1, 0.518);
        }
        b.box(blue, x, 1.28, 0.59, 2.65, 1.44, 0.225);
        b.box('ivory', x, 2.72, 0.668, 2.82, 0.135, 0.57);
        for (const j of [-1, 1]) {
          const u = x + j * 1.342;
          b.rod('bronze', [u, 0.27, 3], [u, 1.122, 3], 0.046, 0.046, 6);
          b.rod('bronze', [u, 1.11, 3], [u, 2.21, 1.01], 0.051, 0.051, 6);
          b.rod('bronze', [u, 1.25, 1.01], [u, 2.221, 1.01], 0.046, 0.046, 6);
        }
        b.box('umber', x, 3.39, 0.652, 1.28, 2.54, 0.383);
        b.box('faience', x, 3.51, 0.85, 1.08, 2.269, 0.051);
        b.box('bronze', x, 5.29, 1.058, 0.084, 0.1, 0.984);
        b.rod('bronze', [x, 5.78, 0.92], [x, 5.32, 1.48], 0.035);
        b.rod('bronze', [x, 5.3, 1.467], [x, 4.99, 1.467], 0.028);
        b.lathe('goldLight', x, 1.467, 4.085, [[0.15, 0], [0.297, 0.48], [0.241, 0.735]], 6);
        b.lathe('bronze', x, 1.467, 4.817, [[0.315, 0], [0.08, 0.205], [0, 0.247]], 6);
        b.disc('bronze', x, 1.467, 4.012, 0.181, 0.181, 0.095, 6);
        for (let i = 0; i < 6; i++) {
          const a = i * Math.PI / 3;
          b.rod('bronze', [x + 0.15 * Math.cos(a), 4.08, 1.467 + 0.15 * Math.sin(a)],
            [x + 0.304 * Math.cos(a), 4.635, 1.467 + 0.304 * Math.sin(a)], 0.014, 0.017, 4);
        }
      }
      b.sign(-6.13, 2.138, 0.725, 2.34, 0.72, 'نظامی گنجوی', 'NEZAMI GANJAVI', blue);
      b.sign(5.917, 2.138, 0.725, 2, 0.72, 'پله خسرو و شیرین', 'KHOSROW & SHIRIN STEPS', blue);
      for (const s of [-1, 1]) b.rod('ivory', [7.03, 2.138 + s * 0.19, 0.763], [7.258, 2.138, 0.763], 0.044, 0.044, 4);

      // Gold sun and two folded ridges in the miniature behind the horse.
      for (let i = 0; i < 32; i++) {
        const a = i * Math.PI / 16, c = a + Math.PI / 16, h = i % 2 ? 0.836 : 0.96;
        b.quad(gold, [-1.63, 4.535, 0.73], [-1.63 + 0.812 * Math.cos(a), 4.535 + 0.812 * Math.sin(a), 0.73],
          [-1.63 + h * Math.cos(a + 0.098), 4.535 + h * Math.sin(a + 0.098), 0.73],
          [-1.63 + 0.812 * Math.cos(c), 4.535 + 0.812 * Math.sin(c), 0.73]);
      }
      const peaks = [3.43, 2.79, 3.03, 2.03, 2.34, 1.74, 2.32, 2.09, 3.05, 2.81, 3.69, 3.11, 3.483];
      for (let i = 0; i < 12; i++) {
        const x = i * 0.67 - 4.02;
        b.quad(i % 2 ? '#28647e' : '#32758d', [x, 0.8, 0.81], [x + 0.67, 0.8, 0.81],
          [x + 0.67, peaks[i + 1], 0.766], [x, peaks[i], 0.766]);
        b.quad(i % 2 ? '#174960' : '#1f555f', [x, 0.8, 0.862], [x + 0.67, 0.8, 0.862],
          [x + 0.67, 1.24 + 0.34 * Math.cos(i + 1), 0.827], [x, 1.24 + 0.34 * Math.cos(i), 0.827]);
      }
      // Shabdiz: alternate the two pairs of legs in depth, one knee lifted.
      for (const [z, x, knee, hoof] of [
        [1.05, -1.05, [-1.59, 2.05], -1.87], [1.14, 0.81, [0.73, 2.06], 0.86],
        [1.45, -1.03, [-0.846, 2.10], -0.366], [1.46, 0.915, [1.66, 2.503], 1.468],
      ]) {
        const [u, y] = knee, foot = y > 2.3 ? 1.805 : 1.154, key = z < 1.3 ? dark : coat;
        b.rod(key, [x, 2.98, z], [u, y, z], 0.231, 0.101, 7);
        b.rod(key, [u, y + 0.055, z], [hoof, foot, z], 0.09, 0.078, 7);
        b.rod('umber', [hoof, foot + 0.075, z], [hoof + 0.029, foot - 0.112, z], 0.082, 0.141, 7);
        b.disc(gold, hoof, z, foot + 0.057, 0.092, 0.096, 0.052, 7);
      }
      for (let i = 0; i < 4; i++) {
        const y = 3.08 + i * 0.098, z = 1.251 + 0.033 * i;
        b.quad(i % 2 ? coat : dark, [-1.28, y, z], [-2.23, y - 0.176, z],
          [-2.262, y + 0.091, z], [-1.28, y + 0.231, z]);
        b.quad(i % 2 ? coat : dark, [-2.23, y - 0.176, z], [-3.175, y - 0.592 - 0.096 * i, z],
          [-2.72, y - 0.127, z], [-2.262, y + 0.091, z]);
      }
      b.ball(dark, -0.14, 3.04, 1.252, 1.465, 0.53, 0.348, 10);
      b.ball(coat, -1.05, 3.026, 1.275, 0.64, 0.605, 0.366, 9);
      b.ball(coat, 0.796, 3.026, 1.25, 0.565, 0.648, 0.366, 9);
      b.rod(coat, [0.793, 3.12, 1.256], [1.327, 4.24, 1.26], 0.522, 0.287, 9);
      for (let j = 0; j < 6; j++) {
        const x = 0.446 + 0.133 * j, y = 3.494 + j * 0.174;
        b.rod(dark, [x, y, 1.34], [x - 0.533, y - 0.321, 1.306], 0.184, 0.014, 5);
      }
      b.ball(coat, 1.438, 4.275, 1.25, 0.412, 0.384, 0.31, 9);
      for (const z of [1.164, 1.37]) b.rod(dark, [1.315, 4.53, z], [1.244, 4.946, z], 0.125, 0.013, 6);
      b.rod(coat, [1.527, 4.321, 1.26], [2.171, 3.945, 1.26], 0.28, 0.164, 8);
      b.ball(dark, 2.151, 3.95, 1.26, 0.164, 0.176, 0.178, 7);
      b.ball('ivory', 1.645, 4.33, 1.531, 0.068, 0.052, 0.047, 6);
      b.rod(gold, [1.93, 4.267, 1.489], [1.769, 3.901, 1.487], 0.046, 0.046, 6);
      b.rod(gold, [1.792, 3.937, 1.49], [1.082, 3.48, 1.633], 0.022);
      b.rod(gold, [1.082, 3.48, 1.633], [0.12, 3.647, 1.515], 0.022);
      b.quad('cherry', [-0.681, 3.6, 1.39], [-0.482, 2.737, 1.685], [0.393, 2.737, 1.685], [0.49, 3.6, 1.39]);
      b.rod('umber', [-0.727, 3.59, 1.37], [0.56, 3.59, 1.37], 0.12, 0.1);
      for (let i = -2; i <= 2; i++) b.rod(gold, [-0.04 + i * 0.175, 2.796, 1.699],
        [-0.04 + i * 0.175, 2.575, 1.707], 0.018, 0.046, 5);
      b.box(blue, 0, -0.06, 0.795, 9.32, 1.033, 1.306);
      b.box('stoneRose', 0, 0.933, 0.784, 9.438, 0.155, 1.348);
      b.sign(0, 0.567, 1.459, 2.95, 0.63, 'شبدیز', 'SHABDIZ', blue, '#fbe5ac');
    },
  },
  {
    // The three watch-repair entries at 5368–5372 m sit by this low
    // 3 m wall. A cutaway movement and bench, clear of the shared guide.
    frame: '11M',
    pin: ['Valiasr · Tavanir watch window', 'ولیعصر · ویترین ساعت توانیر', 'shop',
      'Look for the jewelled gear train and the green lamp on the repair bench',
      'watchmaker timepiece clock repair Tavanir ساعت‌سازی تعمیر ساعت توانیر'],
    eye: [-1.5, 7.6], pitch: 0.012,
    solids: [[0, 0.5, 11.9, 1], [-3.46, 1.275, 4.18, 0.68]],
    draw(b) {
      const ink = '#0f2931', brass = '#d6a25c', walnut = '#75422c';
      b.box(walnut, 0, -0.08, 0.201, 11.86, 2.99, 0.36);
      b.box(ink, 0, 0.168, 0.396, 11.52, 2.565, 0.124);
      b.box(ink, 0, 2.78, 0.931, 11.94, 0.186, 1.81);
      b.floor('#422f24', 0, 0.931, 11.94, 1.81, 2.776);
      b.box(brass, 0, 2.835, 1.845, 11.96, 0.064, 0.044);
      b.box('light', 0, 2.726, 1.609, 11.45, 0.06, 0.07);
      b.box('#3a2925', 0, -0.1, 0.628, 11.86, 0.38, 0.732);
      b.box(brass, 0, 0.258, 0.631, 11.87, 0.06, 0.731);
      for (const x of [-5.771, -1.34, 1.34, 5.771]) {
        b.box(walnut, x, 0.29, 0.583, 0.254, 2.476, 0.638);
        b.box(brass, x, 0.315, 0.926, 0.042, 2.461, 0.056);
      }

      // Pocket watch: deep bezel, enamel dial, sixty individual indices.
      b.rod('bronze', [0, 1.466, 0.436], [0, 1.466, 0.824], 1.1, 1.1, 40);
      b.disc('bronze', 0, 0.611, 2.535, 0.13, 0.12, 0.194, 10);
      for (let i = 0; i < 60; i++) {
        const a = i * Math.PI / 30, t = a + Math.PI / 30;
        const c = Math.cos(a), s = Math.sin(a), q = Math.cos(t), r = Math.sin(t);
        b.quad(brass, [1.1 * c, 1.466 + 1.1 * s, 0.825], [1.1 * q, 1.466 + 1.1 * r, 0.825],
          [q, 1.466 + r, 0.863], [c, 1.466 + s, 0.863]);
        b.quad('ivory', [0, 1.466, 0.862], [c, 1.466 + s, 0.862],
          [Math.cos(a + 0.052), 1.466 + Math.sin(a + 0.052), 0.862], [q, 1.466 + r, 0.862]);
        b.rod(ink, [c * 0.95, 1.466 + s * 0.95, 0.88], [c * (i % 5 ? 0.899 : 0.788),
          1.466 + s * (i % 5 ? 0.899 : 0.788), 0.88], i % 5 ? 0.009 : 0.028, i % 5 ? 0.009 : 0.028, 4);
      }
      b.rod(ink, [0.128, 1.38, 0.922], [-0.537, 1.831, 0.922], 0.064, 0.034, 6);
      b.rod(ink, [-0.162, 1.38, 0.928], [0.742, 1.896, 0.928], 0.045, 0.018, 6);
      b.rod('cherry', [0.083, 1.685, 0.96], [-0.284, 0.688, 0.96], 0.017, 0.01, 5);
      b.ball('bronze', 0, 1.466, 0.952, 0.087, 0.087, 0.047, 8);

      // The train is open between spokes, running out to a small pinion.
      for (const [x, y, z, r, count] of [
        [2.363, 1.642, 0.753, 0.813, 24], [3.451, 0.927, 0.798, 0.466, 14],
        [4.475, 1.64, 0.711, 0.733, 22], [5.232, 0.825, 0.821, 0.358, 11],
      ]) {
        b.rod('steel', [x, y, 0.458], [x, y, z], 0.142, 0.087, 8);
        b.ball('cherry', x, y, z + 0.036, 0.084, 0.084, 0.053, 6);
        for (let i = 0; i < 6; i++) {
          const a = i * Math.PI / 3;
          b.rod(brass, [x, y, z], [x + r * 0.895 * Math.cos(a), y + r * 0.895 * Math.sin(a), z],
            0.059, 0.036, 5);
        }
        for (let j = 0; j < count; j++) {
          const a = 2 * j * Math.PI / count, t = 2 * (j + 1) * Math.PI / count;
          const c = r * Math.cos(a), s = r * Math.sin(a), u = r * Math.cos(t), v = r * Math.sin(t);
          b.quad(brass, [x + c, y + s, z], [x + u, y + v, z],
            [x + 0.823 * u, y + 0.823 * v, z], [x + 0.823 * c, y + 0.823 * s, z]);
          b.quad('bronze', [x + c, y + s, z], [x + u, y + v, z],
            [x + u, y + v, z - 0.078], [x + c, y + s, z - 0.078]);
          b.rod(brass, [x + c * 0.965, y + s * 0.965, z], [x + c * (1 + 0.073 / r),
            y + s * (1 + 0.073 / r), z], 0.056, 0.045, 4);
        }
      }
      b.sign(-3.52, 2.371, 0.483, 3.49, 0.686, 'تعمیر ساعت', 'WATCH REPAIRS', ink, '#fbe3ab');
      b.box(walnut, -3.46, -0.08, 1.036, 4.019, 1.005, 1.076);
      b.box('#36241e', -3.46, 0.897, 1.042, 4.16, 0.114, 1.144);
      b.floor('#39766b', -3.328, 1.159, 1.8, 0.811, 1.02);
      for (let i = 0; i < 5; i++) {
        const x = -4.987 + 0.767 * i;
        for (const y of [0.259, 0.58]) {
          b.box('#945939', x, y, 1.56, 0.736, 0.285, 0.066);
          b.box(brass, x, y + 0.106, 1.601, 0.206, 0.036, 0.024);
        }
        const u = -5.06 + i * 0.503;
        b.box(i % 2 ? '#c17448' : '#88523c', u, 1.153, 0.556, 0.129, 0.771, 0.061);
        b.ball(i % 2 ? 'steel' : brass, u, 1.577, 0.609, 0.143, 0.143, 0.071, 8);
        b.ball('ivory', u, 1.577, 0.642, 0.119, 0.119, 0.053, 7);
        b.rod(ink, [u - 0.052, 1.607, 0.694], [u, 1.577, 0.694], 0.009, 0.009, 4);
        b.rod(ink, [u, 1.577, 0.694], [u + 0.048, 1.648, 0.694], 0.009, 0.009, 4);
      }
      b.disc('bronze', -1.918, 1.15, 1.014, 0.25, 0.22, 0.067, 10);
      b.rod(brass, [-1.918, 1.081, 1.15], [-1.733, 1.57, 1.15], 0.034);
      b.rod(brass, [-1.733, 1.57, 1.15], [-2.435, 1.94, 1.247], 0.035);
      b.lathe('#19664f', -2.435, 1.247, 1.623, [[0.297, 0], [0.294, 0.059],
        [0.104, 0.28], [0.08, 0.345], [0, 0.346]], 10);
      b.disc('light', -2.435, 1.247, 1.615, 0.273, 0.273, 0.018, 10);
      b.lathe('slate', -3.337, 1.292, 1.023, [[0.116, 0], [0.078, 0.21], [0.098, 0.236]], 8);
      b.disc('jade', -3.337, 1.292, 1.245, 0.093, 0.093, 0.012, 8);
    },
  },
  {
    // Tavanir (1043,-5260), BRT 7 termini from the 5036 m route entry.
    // Canopy context: Orijentolog, https://commons.wikimedia.org/wiki/File:BRT_in_Tehran,_Vali_Asr.jpg
    // Shortened waiting bay on the west side, not a lane or a bus platform.
    frame: '11S',
    pin: ['Valiasr · Tavanir BRT', 'ولیعصر · ایستگاه تندروی توانیر', 'street',
      'Line 7 · The curved shelter between the Railway Square and Tajrish signs',
      'Tavanir BRT bus stop line 7 توانیر اتوبوس تندرو خط ۷'],
    eye: [1.2, 6.1], pitch: 0.069,
    solids: [[0, 0.228, 6.4, 0.36], [-0.24, 0.79, 3.426, 0.837],
      [-3.06, 0.95, 0.176, 1.19], [3.05, 0.96, 0.176, 1.2], [2.66, 1.297, 0.54, 0.6]],
    draw(b) {
      const enamel = '#28685d', alloy = '#c9c4b8', iron = '#424b52';
      b.box(iron, 0, 0.298, 0.168, 6.262, 0.113, 0.115);
      b.box(iron, 0, 2.385, 0.168, 6.262, 0.105, 0.12);
      for (let j = -18; j <= 18; j++) b.box('#768384', j * 0.168, 0.401, 0.17, 0.041, 1.997, 0.052);
      for (const x of [-3.06, -1.124, 1.124, 3.06]) {
        b.box(iron, x, -0.064, 0.228, 0.156, 2.875, 0.187);
        b.box(alloy, x, 0.12, 0.232, 0.213, 0.288, 0.26);
        b.rod(iron, [x, 1.965, 0.239], [x, 2.922, 1.517], 0.055, 0.043, 6);
        b.rod(iron, [x, 2.682, 0.181], [x, 2.626, 2.176], 0.052, 0.047, 6);
      }
      // Rolled roof with standing seams, truss ends and a lit leading edge.
      for (let j = 0; j < 8; j++) {
        const v = 0.043 + j * 0.271, y = 2.698 + 0.316 * Math.sin(j * Math.PI / 8);
        const z = v + 0.271, h = 2.698 + 0.316 * Math.sin((j + 1) * Math.PI / 8);
        b.quad(j % 2 ? alloy : '#c1bba8', [-3.434, y, v], [3.434, y, v], [3.434, h, z], [-3.434, h, z]);
        for (let i = -4; i <= 4; i++) b.rod(iron, [i * 0.85, y, v], [i * 0.85, h, z], 0.034, 0.034, 4);
      }
      b.box(enamel, 0, 2.548, 2.16, 6.863, 0.331, 0.156);
      b.box('fluorescent', 0, 2.517, 2.088, 6.53, 0.045, 0.103);
      b.box(enamel, 0, 2.371, 2.158, 2.261, 0.64, 0.192);
      b.sign(0, 2.691, 2.267, 2.166, 0.562, 'توانیر', 'TAVANIR', enamel);
      b.sign(2.376, 2.715, 2.245, 1.163, 0.321, 'تندرو ۷', 'BRT 7', '#96372b');
      b.box(enamel, 0, 1.798, 0.171, 2.168, 0.591, 0.199);
      b.sign(0, 2.094, 0.06, 2.09, 0.551, 'توانیر', 'TAVANIR', enamel, '#fff4da', Math.PI);
      b.box('#f5e3c4', 0, 1.923, 0.318, 4.699, 0.48, 0.079);
      b.box(enamel, 0, 2.13, 0.368, 2.14, 0.055, 0.032);
      for (let i = -3; i <= 3; i++) b.box(i ? enamel : 'cherry', i * 0.289, 2.082, 0.4, 0.107, 0.145, 0.054);
      b.sign(-1.699, 2.166, 0.376, 1.26, 0.432, 'میدان راه‌آهن', 'RAILWAY SQUARE', enamel);
      b.sign(1.699, 2.166, 0.376, 1.26, 0.432, 'میدان تجریش', 'TAJRISH SQUARE', enamel);

      // A linked bank of folded seats and a separate ticket reader.
      b.box(iron, -0.24, 0.38, 0.819, 3.315, 0.11, 0.121);
      for (const x of [-1.508, 1.026]) b.box(iron, x, -0.075, 0.811, 0.126, 0.473, 0.465);
      for (let i = -2; i <= 2; i++) {
        const x = i * 0.676 - 0.24;
        b.box('#647886', x, 0.464, 0.876, 0.627, 0.096, 0.546);
        b.quad('#8397a0', [x - 0.313, 0.552, 0.625], [x + 0.313, 0.552, 0.625],
          [x + 0.289, 1.188, 0.448], [x - 0.289, 1.188, 0.448]);
        b.rod('steel', [x - 0.302, 1.184, 0.448], [x + 0.302, 1.184, 0.448], 0.029, 0.029, 6);
        for (let j = 0; j < 4; j++) {
          const y = 0.752 + j * 0.082, v = 0.643 - (y - 0.552) * 0.278;
          b.box(iron, x, y, v, 0.394, 0.025, 0.027);
        }
      }
      for (const x of [-3.06, 3.05]) {
        b.rod('steel', [x, 0, 1.464], [x, 1.167, 1.464], 0.052, 0.052, 6);
        for (const y of [0.621, 1.134]) b.rod('steel', [x, y, 0.225], [x, y, 1.489], 0.05, 0.05, 6);
      }
      b.disc(iron, 2.66, 1.297, -0.059, 0.226, 0.226, 0.196, 8);
      b.rod('steel', [2.66, 0.1, 1.297], [2.66, 1.06, 1.297], 0.092, 0.092, 8);
      b.box('yellow', 2.66, 0.964, 1.303, 0.467, 0.617, 0.353);
      b.box('slate', 2.66, 1.03, 1.48, 0.386, 0.496, 0.077);
      b.box('jade', 2.66, 1.332, 1.528, 0.268, 0.128, 0.026);
      b.box('ivory', 2.66, 1.117, 1.533, 0.194, 0.127, 0.028);
      b.box('azure', 2.66, 1.183, 1.553, 0.195, 0.029, 0.013);
    },
  },
];
