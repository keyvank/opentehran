// 6000–6500 m. POI order from data/search.gz (target/valiasr/13.txt).
// The east walls at 13A and 13K are behind other buildings. Use the actual
// street edges of those nearer scene.pack lots for the post and bread bays.
// Original street displays; the fittings and trade signs are interpretive.
export default [
  {
    // Saei post pin (1017,-5805); edge (1016,-5819) to (1018,-5784).
    // Letter box reference: https://commons.wikimedia.org/wiki/File:Post-Box_Iran.jpg
    frame: [1016.8, -5805, 1.513716],
    solids: [[0, 0.19, 9.2, 0.38], [2.98, 0.45, 2.98, 0.9], [0.87, 0.78, 0.86, 0.86]],
    draw(b) {
      const ink = '#163958', paper = '#ffefc7';
      b.box(ink, 0, -0.07, 0.18, 9.2, 3.56, 0.36);
      b.box('steel', 0, 0.04, 0.34, 9.2, 0.23, 0.08);
      // Raised airmail envelope: diagonal border, side seams and folded flap.
      b.box(paper, -1.96, 0.48, 0.39, 4.78, 2.22, 0.1);
      for (const y of [0.5, 2.55]) for (let i = 0; i < 16; i++) {
        const x = -4.31 + i * 0.29;
        b.quad(i % 2 ? 'trainBlue' : 'red', [x, y, 0.45], [x + 0.16, y, 0.45],
          [x + 0.24, y + 0.13, 0.45], [x + 0.08, y + 0.13, 0.45]);
      }
      for (const s of [-1, 1]) {
        const x = -1.96 + s * 2.32;
        b.rod('bronze', [x, 0.65, 0.46], [-1.96, 1.88, 0.46], 0.016, 0.016, 5);
        b.quad('#eac997', [x, 2.53, 0.46], [-1.96, 2.53, 0.46],
          [-1.96, 1.25, 0.59], [-1.96 + s * 0.13, 1.27, 0.59]);
        b.rod('bronze', [x, 2.53, 0.47], [-1.96, 1.22, 0.59], 0.024, 0.018, 5);
      }
      // A tiny snowy Alborz print, perforations and a wavy cancellation.
      b.box('white', -0.36, 1.73, 0.56, 1.08, 0.76, 0.09);
      b.box('teal', -0.36, 1.8, 0.61, 0.94, 0.62, 0.024);
      for (let i = 0; i < 11; i++) for (const y of [1.73, 2.48])
        b.box('white', -0.86 + i * 0.1, y - 0.025, 0.59, 0.052, 0.054, 0.032);
      for (const x of [-0.62, -0.33, -0.1]) {
        const h = x === -0.33 ? 2.34 : 2.19, v = x === -0.33 ? 0.65 : 0.64;
        b.quad('cobalt', [x - 0.22, 1.81, v], [x + 0.22, 1.81, v],
          [x + 0.015, h, v], [x - 0.025, h, v]);
        b.quad('ivory', [x - 0.1, h - 0.15, v + 0.006], [x + 0.085, h - 0.12, v + 0.006],
          [x + 0.015, h, v + 0.006], [x - 0.025, h, v + 0.006]);
      }
      for (let i = 0; i < 20; i++) {
        const a = i * Math.PI / 10, c = a + Math.PI / 10;
        b.rod(ink, [-1.15 + 0.39 * Math.cos(a), 1.93 + 0.39 * Math.sin(a), 0.68],
          [-1.15 + 0.39 * Math.cos(c), 1.93 + 0.39 * Math.sin(c), 0.68], 0.019, 0.019, 4);
        for (const y of [1.82, 1.93, 2.04])
          b.rod(ink, [-1.53 - i * 0.074, y + 0.041 * Math.sin(i), 0.65],
            [-1.604 - i * 0.074, y + 0.041 * Math.sin(i + 1), 0.65], 0.014, 0.014, 4);
      }
      b.sign(-1.15, 1.93, 0.689, 0.64, 0.25, 'تهران', 'TEHRAN', paper, ink);

      // The collection box stands proud of a bank of brass-lock mail doors.
      b.box('slate', 2.98, 0.05, 0.54, 2.98, 2.54, 0.44);
      for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) {
        const x = 1.78 + i * 0.48, y = 0.38 + j * 0.43;
        b.box((i + j) % 4 ? '#497187' : '#658c98', x, y, 0.78, 0.455, 0.405, 0.1);
        b.box(ink, x, y + 0.26, 0.84, 0.35, 0.042, 0.032);
        b.box('ivory', x - 0.06, y + 0.088, 0.84, 0.18, 0.07, 0.032);
        b.box('honey', x + 0.14, y + 0.082, 0.86, 0.051, 0.064, 0.06);
      }
      b.box('slate', 0.87, -0.05, 0.78, 0.8, 0.26, 0.79);
      b.box('trainBlue', 0.87, 0.19, 0.78, 0.28, 0.57, 0.28);
      b.box('yellow', 0.87, 0.67, 0.78, 0.77, 0.96, 0.61);
      b.box('honey', 0.87, 1.59, 0.8, 0.85, 0.088, 0.76);
      b.box(ink, 0.87, 1.35, 1.095, 0.62, 0.11, 0.04);
      b.box('orange', 0.87, 1.47, 1.14, 0.66, 0.045, 0.14);
      b.sign(0.87, 1.02, 1.1, 0.66, 0.25, 'نامه', 'LETTERS', '#ffc444', ink);
      b.box('honey', 0, 2.8, 0.68, 9.28, 0.09, 1.26);
      b.floor('light', 0, 1.18, 8.86, 0.044, 2.79);
      b.sign(0, 3.2, 0.39, 3.66, 0.59, 'پست ساعی', 'SAEI POST', ink, '#ffd250');
      for (const s of [-1, 1]) for (let i = 0; i < 7; i++)
        b.box('honey', s * (2.07 + 0.36 * i), 3.11, 0.44, 0.24, 0.16, 0.17);
    },
  },
  {
    // Adjacent cafe and book pins at 6151/6160 m. The existing cafe name
    // on the mapped shell shows through between the pelmet and book canopy.
    // Vessel reference: https://commons.wikimedia.org/wiki/File:Copper_Samovar.jpg
    frame: '13G',
    pin: ['Valiasr · Poetry & Tea', 'ولیعصر · شعر و چای', 'cafe',
      'Find the copper samovar and the poetry shelves under an open book.',
      'Kaf Ketab Kaf Cafe books coffee کاف کتاب کاف کافه سماور قهوه'],
    eye: [1.4, 9], aim: [-0.25, 0.8], pitch: 0.094,
    solids: [[0, 0.25, 13.6, 0.5], [-3.9, 0.85, 5.55, 1.4], [3.9, 0.58, 5.55, 1.16]],
    draw(b) {
      const walnut = '#482921', brass = '#dbad61', blue = '#194353', red = '#942c39';
      b.box(walnut, 0, -0.05, 0.19, 13.6, 2.46, 0.36);
      b.box(blue, 0, 0.12, 0.4, 2.13, 2.27, 0.08);
      for (const s of [-1, 1]) {
        b.box('bronze', s * 1.09, 0, 0.4, 0.13, 2.48, 0.2);
        b.box(brass, s * 0.038, 0.12, 0.46, 0.041, 2.26, 0.06);
        b.box('earth', s * 0.55, 0.13, 0.46, 1.04, 0.37, 0.06);
        b.rod(brass, [s * 0.18, 0.9, 0.49], [s * 0.18, 1.41, 0.49], 0.029);
        b.box(walnut, s * 5.56, 2.66, 0.35, 2.44, 0.96, 0.49);
        b.box('goldLight', s * 5.56, 3.63, 0.51, 2.25, 0.032, 0.1);
      }
      b.sign(-5.56, 3.13, 0.61, 2.32, 0.76, 'چای و قهوه', 'TEA & COFFEE', blue);
      b.sign(5.56, 3.13, 0.61, 2.32, 0.76, 'شعر فارسی', 'PERSIAN POETRY', blue);
      b.box(walnut, 0, 2.32, 0.53, 13.66, 0.41, 0.88);
      b.box(brass, 0, 2.34, 0.99, 13.67, 0.058, 0.06);
      b.floor('goldLight', 0, 0.86, 13.18, 0.053, 2.31);

      // Two curved page blocks spring from a common spine. Keep the rear
      // edges in front of the projecting balcony on the southern half.
      b.box(walnut, 0, 3.54, 0.48, 8.76, 0.14, 0.9);
      for (const s of [-1, 1]) {
        for (let i = 0; i < 9; i++) {
          const a = i / 9, c = (i + 1) / 9;
          const x = s * a * 4.28, u = s * c * 4.28;
          const y = 3.55 + 1.53 * a - 1.31 * a * a, h = 3.55 + 1.53 * c - 1.31 * c * c;
          b.quad(walnut, [x, y, 0.81], [u, h, 0.81], [u, h, 1.9], [x, y, 1.9]);
          b.quad('ivory', [x, y + 0.29, 0.81], [u, h + 0.29, 0.81],
            [u, h + 0.29, 1.9], [x, y + 0.29, 1.9]);
          b.quad('#f4d795', [x, y, 1.9], [u, h, 1.9], [u, h + 0.29, 1.9], [x, y + 0.29, 1.9]);
          for (const rise of [0, 0.1, 0.19, 0.29])
            b.rod(rise ? 'bronze' : red, [x, y + rise, 1.91], [u, h + rise, 1.91],
              rise ? 0.012 : 0.046, rise ? 0.012 : 0.046, 4);
        }
        b.box(brass, s * 4.29, 3.77, 1.36, 0.052, 0.3, 1.12);
        b.rod('bronze', [s * 3.95, 4.94, 0.13], [s * 3.95, 3.82, 1.85], 0.036);
      }
      b.quad(red, [1.81, 4.24, 1.95], [2.1, 4.24, 1.95], [2.1, 3.48, 1.97], [1.81, 3.33, 1.97]);

      // Fluted service counter and a footed tea urn, tap and pot on top.
      b.box(blue, -3.9, -0.04, 0.88, 5.44, 1.02, 1.04);
      for (let i = 0; i < 26; i++)
        b.box('#316270', -6.47 + i * 0.205, 0.18, 1.42, 0.087, 0.74, 0.085);
      b.box('earth', -3.9, 0.95, 0.91, 5.54, 0.1, 1.26);
      b.box(brass, -3.9, 0.97, 1.54, 5.5, 0.018, 0.02);
      b.lathe('#b46532', -2.45, 0.94, 1.05, [[0.27, 0], [0.28, 0.06], [0.14, 0.13],
        [0.13, 0.24], [0.3, 0.36], [0.29, 0.59], [0.2, 0.68], [0.28, 0.72], [0.17, 0.78]], 12);
      for (const y of [1.1, 1.32, 1.65, 1.77]) b.disc(brass, -2.45, 0.94, y, 0.285, 0.285, 0.022, 12);
      for (const s of [-1, 1]) {
        for (const y of [1.45, 1.61])
          b.rod(brass, [-2.45 + s * 0.26, y, 0.94], [-2.45 + s * 0.41, y, 0.94], 0.029);
        b.rod('umber', [-2.45 + s * 0.41, 1.45, 0.94], [-2.45 + s * 0.41, 1.61, 0.94], 0.047);
      }
      b.rod(brass, [-2.45, 1.43, 1.17], [-2.45, 1.43, 1.4], 0.036);
      b.rod(brass, [-2.45, 1.37, 1.4], [-2.45, 1.51, 1.4], 0.026);
      b.box('umber', -2.45, 1.49, 1.4, 0.13, 0.034, 0.04);
      b.lathe('ivory', -2.45, 0.94, 1.83, [[0.1, 0], [0.16, 0.09], [0.12, 0.18], [0.02, 0.23]], 10);
      b.disc('cobalt', -2.45, 0.94, 2, 0.134, 0.134, 0.026, 10);
      b.rod('ivory', [-2.32, 1.91, 0.94], [-2.18, 2.05, 0.94], 0.055, 0.026);
      for (const x of [-5.91, -5.22, -4.53, -3.84]) {
        b.disc('ivory', x, 1.26, 1.05, 0.131, 0.131, 0.02, 10);
        b.lathe('ivory', x, 1.26, 1.07, [[0.052, 0], [0.087, 0.12], [0.071, 0.12]], 8);
        b.disc('umber', x, 1.26, 1.15, 0.071, 0.071, 0.025, 8);
        b.rod('bronze', [x, 2.28, 0.74], [x, 1.99, 0.74], 0.012);
        b.lathe('bronze', x, 0.74, 1.84, [[0.16, 0], [0.04, 0.14], [0.022, 0.16]], 8);
        b.disc('goldLight', x, 0.74, 1.81, 0.14, 0.14, 0.035, 8);
      }

      // Gilt spine bands and two face-out editions on the lower display.
      b.box('#291a19', 3.9, -0.03, 0.49, 5.45, 2.35, 0.31);
      const covers = ['teal', red, '#ba8635', '#637860', 'stoneRose', blue, '#b95b35', 'plum'];
      for (const x of [1.23, 3, 4.8, 6.56]) b.box('earth', x, 0.1, 0.69, 0.083, 2.23, 0.51);
      for (let j = 0; j < 4; j++) {
        const y = 0.77 + j * 0.39;
        b.box('bronze', 3.9, y - 0.052, 0.72, 5.44, 0.052, 0.49);
        for (let i = 0; i < 27; i++) {
          const x = 1.39 + 0.18 * i + 0.17 * Math.floor(i / 9);
          const h = 0.235 + ((i * 3 + j * 5) % 7) * 0.015;
          b.box(covers[(i * 3 + j) % 8], x, y, 0.77, 0.166, h, 0.24);
          b.box(brass, x, y + h - 0.072, 0.895, 0.144, 0.015, 0.016);
        }
      }
      b.box('earth', 3.9, 0.3, 0.85, 5.46, 0.091, 0.62);
      for (const x of [2.06, 3.9, 5.74]) {
        b.box(x === 3.9 ? red : blue, x, 0.39, 1, 0.57, 0.73, 0.1);
        b.box('faience', x, 0.48, 1.056, 0.43, 0.34, 0.022);
      }
      b.sign(2.06, 0.966, 1.066, 0.49, 0.17, 'دیوان حافظ', 'HAFEZ', blue);
      b.sign(3.9, 0.966, 1.066, 0.49, 0.17, 'گلستان سعدی', 'SAADI', red);
      b.sign(5.74, 0.966, 1.066, 0.49, 0.17, 'شاهنامه', 'SHAHNAMEH', blue);
    },
  },
  {
    // Sangak/barbari pin (979,-6004), edge (982,-6006) to (983,-5980).
    // https://commons.wikimedia.org/wiki/File:Sangak_bakery_in_tehran.jpg
    // https://commons.wikimedia.org/wiki/File:Sangak_12.jpg and File:Barbari_bread.jpg
    frame: [982.19231, -6001, 1.532354],
    pin: ['Valiasr · Sangak & Barbari', 'ولیعصر · سنگک و بربری', 'food',
      'Look for the pebble hearth, hanging sangak and ridged barbari on the cooling rack.',
      'Gandhi 14 bakery bread oven tanoor نانوایی سنگک و بربری گاندی چهاردهم تنور'],
    eye: [-4.65, 3.52], aim: [-1.24, 0.69], pitch: 0.06,
    solids: [[0, 0.19, 9.2, 0.38], [-2.46, 0.59, 4.12, 1.18], [2.17, 0.84, 4.48, 1.1]],
    draw(b) {
      const crust = '#d58939', flour = '#f7cb7f', soot = '#281d19';
      b.box('porcelain', 0, -0.04, 0.18, 9.2, 3.26, 0.36);
      b.box('bond', -2.46, -0.03, 0.5, 4.08, 2.82, 0.64);
      b.box(soot, -2.46, 0.94, 0.83, 3.42, 0.61, 0.04);
      // A shallow brick vault with individually tapered voussoirs over the hearth.
      for (let i = 0; i < 17; i++) {
        const a = i * Math.PI / 17, c = (i + 1) * Math.PI / 17;
        const x = -2.46 + 1.71 * Math.cos(a), u = -2.46 + 1.71 * Math.cos(c);
        const y = 1.55 + 0.68 * Math.sin(a), h = 1.55 + 0.68 * Math.sin(c);
        b.quad(soot, [x, 1.53, 0.85], [u, 1.53, 0.85], [u, h, 0.85], [x, y, 0.85]);
        b.quad(i % 3 ? 'brick' : '#a3593e', [x, y, 0.99], [u, h, 0.99],
          [-2.46 + 1.98 * Math.cos(c), 1.55 + 1.04 * Math.sin(c), 0.99],
          [-2.46 + 1.98 * Math.cos(a), 1.55 + 1.04 * Math.sin(a), 0.99]);
        b.quad('#703927', [x, y, 0.85], [u, h, 0.85], [u, h, 0.99], [x, y, 0.99]);
        b.rod('stoneRose', [x, y, 0.992],
          [-2.46 + 1.98 * Math.cos(a), 1.55 + 1.04 * Math.sin(a), 0.992], 0.011, 0.011, 4);
      }
      for (const x of [-4.3, -0.62]) b.box('brick', x, 0.77, 0.9, 0.26, 0.79, 0.19);
      b.box('iron', -2.46, 0.85, 0.89, 4.11, 0.11, 0.58);
      b.box('cherry', -2.46, 0.96, 0.87, 3.35, 0.27, 0.03);
      for (let i = 0; i < 22; i++) {
        const x = -4.02 + i * 0.148;
        b.box(i % 3 ? 'orange' : 'goldLight', x, 0.98, 0.9, 0.1, 0.16 + 0.053 * (i % 4), 0.041);
        for (const v of [0.98, 1.1])
          b.disc(['#655149', 'metal', '#a0917e'][i % 3], x, v, 0.96, 0.071, 0.057, 0.047 + 0.011 * (i % 3), 6);
      }
      b.box('steel', -1.88, 1.045, 1.04, 0.81, 0.036, 0.26);
      b.rod('earth', [-1.51, 1.07, 1.06], [1.23, 0.92, 1.21], 0.033, 0.045);
      b.quad('#986346', [-4.54, 2.61, 1.23], [-0.38, 2.61, 1.23],
        [-1.82, 3.68, 0.57], [-3.1, 3.68, 0.57]);
      for (const s of [-1, 1]) {
        const x = -2.46 + s * 2.08, u = -2.46 + s * 0.64;
        b.quad('bronze', [x, 2.61, 0.29], [x, 2.61, 1.23], [u, 3.68, 0.57], [u, 3.68, 0.29]);
        b.rod('stoneRose', [x, 2.61, 1.23], [u, 3.68, 0.57], 0.035);
      }
      b.box('bronze', -2.46, 2.54, 0.87, 4.2, 0.094, 0.81);
      b.box('metal', -2.46, 3.67, 0.32, 1.28, 0.78, 0.49);
      for (let i = 0; i < 6; i++) b.box('steel', -2.46, 3.75 + i * 0.11, 0.59, 1.29, 0.047, 0.11);

      // Long triangular loaves hang by their narrow end from the drying bar.
      b.box('#2b5252', 2.12, 0.35, 0.4, 4.74, 2.33, 0.068);
      b.rod('steel', [-0.21, 2.48, 0.57], [4.41, 2.48, 0.57], 0.034);
      for (let i = 0; i < 7; i++) {
        const x = 0.11 + 0.67 * i, low = 1.18 + (i % 3) * 0.078;
        b.rod('bronze', [x, 2.5, 0.56], [x, 2.29, 0.67], 0.018);
        for (let j = 0; j < 6; j++) {
          const a = j / 6, c = (j + 1) / 6;
          const y = low + a * (2.36 - low), h = low + c * (2.36 - low);
          const r = 0.276 - 0.21 * a + 0.023 * Math.sin(j * 3 + i);
          const q = 0.276 - 0.21 * c + 0.023 * Math.sin((j + 1) * 3 + i);
          const v = 0.66 + 0.035 * Math.sin(i + j), z = 0.66 + 0.035 * Math.sin(i + j + 1);
          b.quad(i % 3 ? flour : '#edaf5d', [x - r, y, v], [x + r, y, v], [x + q, h, z], [x - q, h, z]);
          b.rod(crust, [x - r, y, v], [x - q, h, z], 0.014, 0.014, 4);
          for (const s of [-1, 1]) {
            const u = x + s * r * (0.44 + 0.21 * Math.sin(i + j * s)), d = (v + z) / 2 + 0.01;
            b.quad(j % 3 ? '#965123' : crust, [u - 0.023, y + 0.08, d], [u, y + 0.06, d],
              [u + 0.024, y + 0.09, d], [u + 0.01, y + 0.122, d]);
          }
        }
      }
      // Open wire cooling table and glazed, scored barbari.
      for (const x of [0.04, 2.17, 4.3]) for (const v of [0.53, 1.31])
        b.box('metal', x, -0.04, v, 0.073, 0.96, 0.073);
      for (let i = 0; i < 7; i++) b.box('steel', 2.17, 0.87, 0.52 + i * 0.134, 4.41, 0.045, 0.034);
      for (let i = 0; i < 33; i++) b.box('metal', 0.01 + i * 0.135, 0.915, 0.92, 0.018, 0.018, 0.84);
      for (const x of [0.58, 1.6, 2.57, 3.68]) for (const v of [0.73, 1.12]) {
        if (v > 1 && x < 1.5) continue;
        b.disc(crust, x, v, 0.93, 0.425, 0.157, 0.052, 12);
        for (let j = -2; j <= 2; j++) {
          const r = 0.374 - j * j * 0.026;
          b.rod(flour, [x - r, 0.98, v + j * 0.052], [x + r, 0.98, v + j * 0.052], 0.018, 0.018, 5);
        }
      }
      b.box('teal', 2.14, 2.64, 0.48, 4.85, 0.97, 0.44);
      b.sign(2.14, 3.12, 0.716, 4.41, 0.83, 'نان سنگک و بربری', 'SANGAK & BARBARI', '#204a49');
      for (let i = 0; i < 10; i++) b.box('faience', -0.012 + i * 0.48, 3.62, 0.32, 0.47, 0.47, 0.39);
    },
  },
  {
    // The west-side pharmacy pin at 6415 m falls at the uphill end of 13R.
    // Display ceramics: https://commons.wikimedia.org/wiki/File:Ceramic_pharmacy_jars_Wellcome_L0027431.jpg
    frame: '13R',
    pin: ['Valiasr · Apothecary Scales', 'ولیعصر · ترازوی داروسازی', 'shop',
      'Compare the two brass pans, then follow the blue jars to the green cross.',
      'South Vanak pharmacy balance داروخانه ونک جنوبی ترازو'],
    eye: [-2.2, 10.1], aim: [1.26, 1.3], pitch: 0.12,
    solids: [[1.53, 0.26, 15.58, 0.52], [-4.34, 0.62, 3.7, 1.24],
      [0, 1.12, 4.72, 2.24], [3.65, 0.62, 2.42, 1.24]],
    draw(b) {
      const dark = '#0c4444', mint = '#a4d8c6', gold = '#c89747';
      b.box(dark, 1.53, -0.06, 0.2, 15.56, 4.17, 0.39);
      b.box('ivory', 1.53, 3.88, 0.91, 15.65, 0.32, 1.76);
      b.floor('fluorescent', 1.53, 1.65, 15.19, 0.061, 3.87);
      // Stepped glass fins run up from the display to the first storey.
      for (let i = -10; i <= 10; i++) {
        const x = 0.279 * i, h = 2.74 - Math.floor(Math.abs(i) / 3) * 0.46;
        b.box(i % 2 ? '#327a75' : mint, x, 4.19, 0.39, 0.242, h, 0.66);
        b.box(gold, x, 4.19, 0.74, 0.034, h, 0.085);
        b.box('ivory', x, 4.19 + h, 0.47, 0.275, 0.082, 0.82);
      }
      // Brass balance with a dial, knife edge, three-chain pans and weights.
      b.box('porcelain', 0, -0.05, 1.25, 4.62, 0.63, 1.9);
      b.box(dark, 0, 0.56, 1.25, 4.72, 0.12, 1.98);
      b.sign(0, 0.34, 2.215, 1.94, 0.36, 'ترازوی داروسازی', 'APOTHECARY SCALES', dark);
      b.lathe('bronze', 0, 1.51, 0.68, [[0.45, 0], [0.45, 0.08], [0.24, 0.16],
        [0.17, 0.38], [0.104, 0.44], [0.072, 2.04], [0.16, 2.12], [0.04, 2.26]], 12);
      for (let i = -12; i <= 12; i++) {
        const a = i * 0.087, r = i % 4 ? 0.71 : 0.6;
        b.rod(i === 0 ? 'goldLight' : 'ivory', [r * Math.sin(a), 2.74 + r * Math.cos(a), 0.47],
          [0.82 * Math.sin(a), 2.74 + 0.82 * Math.cos(a), 0.47], 0.014, 0.022, 5);
      }
      b.rod('honey', [0, 2.74, 1.53], [0, 3.49, 1.53], 0.06, 0.008);
      b.ball(gold, 0, 2.74, 1.54, 0.13, 0.13, 0.15, 8);
      for (const s of [-1, 1]) {
        const x = 1.54 * s;
        b.rod(gold, [0, 2.74, 1.51], [x, 2.65, 1.51], 0.089, 0.034);
        b.rod('bronze', [0, 2.53, 1.51], [x, 2.65, 1.51], 0.038, 0.022);
        b.lathe(gold, x, 1.51, 1.23, [[0, 0], [0.27, 0.028], [0.46, 0.14],
          [0.51, 0.23], [0.48, 0.23], [0.39, 0.15], [0, 0.07]], 14);
        for (let i = 0; i < 3; i++) {
          const a = i * Math.PI * 2 / 3 - Math.PI / 2;
          b.rod('honey', [x, 2.65, 1.51], [x + 0.49 * Math.cos(a), 1.46, 1.51 + 0.49 * Math.sin(a)], 0.014, 0.014, 5);
        }
        for (let i = 0; i < 3; i++) {
          const r = 0.145 - i * 0.026;
          b.lathe('bronze', s * (1.9 - i * 0.32), 1.85, 0.68,
            [[r, 0], [r, r * 1.3], [r * 0.42, r * 1.5], [r * 0.6, r * 2], [0, r * 2]], 8);
        }
      }
      // Apothecary cabinets with blue-banded jars and labelled drawers.
      for (const [x, w, n] of [[-4.34, 3.62, 6], [3.65, 2.36, 4]]) {
        b.box('#583e35', x, 0, 0.7, w, 3.57, 0.76);
        for (const s of [-1, 1]) b.box('bronze', x + s * (w / 2 - 0.05), 0, 0.91, 0.1, 3.58, 0.6);
        for (const y of [0.92, 1.65, 2.38, 3.11]) b.box('earth', x, y, 0.94, w, 0.08, 0.58);
        for (let i = 0; i < n; i++) {
          const u = x + (i - (n - 1) / 2) * (w - 0.18) / n;
          for (const y of [0.14, 0.53]) {
            b.box('earth', u, y, 1.08, 0.51, 0.348, 0.14);
            b.box(gold, u, y + 0.1, 1.17, 0.19, 0.093, 0.062);
          }
          for (const y of [1, 1.73, 2.46]) {
            const v = 0.96, h = i % 2 ? 0.39 : 0.46;
            b.lathe('ivory', u, v, y, [[0.139, 0], [0.168, 0.06], [0.166, h - 0.064],
              [0.116, h], [0.143, h + 0.041], [0.03, h + 0.09]], 8);
            b.disc('enamelBlue', u, v, y + h, 0.148, 0.148, 0.046, 8);
            b.box('cobalt', u, y + 0.125, 1.12, 0.169, 0.095, 0.025);
          }
        }
      }
      // Recessed pair of doors and a two-sided projecting pharmacy cross.
      for (const x of [5.1, 6.43, 7.77, 9.1]) b.box('ivory', x, 0, 0.43, 0.1, 3.78, 0.18);
      for (const x of [5.76, 7.1, 8.44]) {
        b.box('#47787b', x, 0.23, 0.41, 1.2, 2.47, 0.052);
        b.box(mint, x, 1.2, 0.45, 1.2, 0.16, 0.042);
        b.box('white', x, 2.63, 0.46, 1.21, 0.052, 0.064);
      }
      b.sign(7.1, 3.24, 0.54, 3.79, 0.91, 'داروخانه', 'PHARMACY', '#006049');
      for (const y of [2.68, 3.57]) b.box('steel', 8.9, y, 1.43, 0.13, 0.12, 2.16);
      for (const [w, h] of [[0.52, 1.69], [1.69, 0.52]]) {
        b.box('green', 8.9, 3.13 - h / 2, 2.82, 0.26, h, w);
        for (const s of [-1, 1]) b.box('fluorescent', 8.9 + s * 0.14, 3.2 - h / 2, 2.82, 0.025, h - 0.14, w - 0.14);
      }
    },
  },
];
