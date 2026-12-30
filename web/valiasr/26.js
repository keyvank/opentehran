// 12,500–12,758.8 m. OSM: data/scene.pack wall edges and data/search.gz
// (Saedi, the bakery, خونه باغ and Tajrish post; target/valiasr/26.txt).
// The displays and reliefs are interpretations, not surveyed business fronts.
export default [
  {
    frame: '26A',
    pin: [
      'Valiasr · Shemiran lamp windows', 'ولیعصر · ویترین چراغ‌های شمیران', 'shop',
      'Look for the two brass chandeliers and the clock hanging over the walk',
      'lamps light shades clock Saedi شمیران لوستر آباژور ساعت سعدی',
    ],
    eye: [4.2, 4], aim: [-0.4, 0.8], pitch: 0.16,
    solids: [[0, 0.31, 11.6, 0.62], [-3.45, 0.95, 4.7, 0.7], [3.45, 0.95, 4.7, 0.7]],
    draw(b) {
      // Crowded shades and pools of warm light: target/streetref/V46.jpg.
      // https://commons.wikimedia.org/wiki/File:A_Shop_,_Valyasr_Ave._,_Tehran_-_panoramio.jpg
      // Ribbed soffit and transverse clock, V36: Commons File:3725617_سکوت_خیابان_های_تهران_در_اولین_روز_بهار.jpg
      const brass = '#daaa57', patina = '#21474a', plum = '#492137';
      b.box('#281d29', 0, -0.05, 0.2, 11.6, 4.4, 0.32);
      b.box(patina, 0, 3.24, 0.84, 11.6, 1.09, 1.46);
      b.box(brass, 0, 3.22, 1.55, 11.6, 0.063, 0.15);
      b.box('#322933', 0, 4.33, 1.46, 11.8, 0.16, 2.86);
      b.floor('umber', 0, 1.46, 11.8, 2.86, 4.325);
      for (let i = 0; i < 9; i++) b.box('bronze', 0, 4.27, 1.63 + i * 0.145, 11.72, 0.06, 0.045);
      b.box(brass, 0, 4.35, 2.9, 11.83, 0.085, 0.07);
      b.sign(0, 3.8, 1.604, 4.16, 0.93, 'لوستر و آباژور', 'CHANDELIERS & LAMPS', plum, '#ffdfa0');
      for (const s of [-1, 1]) {
        const x = 3.45 * s;
        b.box('#59382e', x, -0.04, 0.74, 4.7, 0.49, 1.12);
        b.box('#8a4640', x, 0.44, 0.81, 4.69, 0.075, 0.96);
        b.box(brass, x, 0.23, 1.29, 4.7, 0.04, 0.04);
        b.box('goldLight', x, 3.16, 0.81, 4.25, 0.055, 0.12);
        for (const u of [1.2 * s, 5.68 * s]) {
          b.box(patina, u, 0.4, 0.78, 0.22, 2.92, 0.99);
          b.box(brass, u, 0.44, 1.29, 0.05, 2.81, 0.045);
        }
        b.box('#31535c', s * 0.52, 0.16, 0.387, 0.96, 2.83, 0.05);
        b.box('bronze', s * 0.52, 0.15, 0.444, 0.94, 0.38, 0.08);
        b.box(brass, s * 0.15, 0.88, 0.53, 0.044, 0.68, 0.12);
        b.box('bronze', s * 0.52, 2.44, 0.441, 1, 0.069, 0.07);
        for (let i = 0; i < 5; i++) {
          const u = x + (i - 2) * 0.83;
          const shade = ['goldLight', '#bd5d48', 'light', '#349388', 'goldLight'][i];
          const h = [0.64, 0.37, 0.46, 0.49, 0.72][i];
          b.lathe(i % 2 ? brass : 'bronze', u, 0.84, 0.51,
            [[0.21, 0], [0.18, 0.05], [0.065, 0.1], [0.128, 0.21], [0.04, 0.32], [0.035, h]], 8);
          b.lathe(shade, u, 0.84, 0.51 + h, [[0.34, 0], [0.19, 0.36], [0, 0.36]], 10);
          b.disc(brass, u, 0.84, 0.49 + h, 0.345, 0.345, 0.023, 10);
          b.disc('goldLight', u, 0.84, 0.87 + h, 0.048, 0.048, 0.066, 6);
          // Five little lozenges cut into each end of the frieze.
          const a = s * (2.65 + 0.65 * i);
          b.quad(i % 2 ? brass : 'goldLight', [a, 3.48, 1.59], [a + 0.18, 3.77, 1.59],
            [a, 4.06, 1.59], [a - 0.18, 3.77, 1.59]);
        }
        b.lathe(brass, x, 0.86, 1.61,
          [[0, 0], [0.12, 0.16], [0.064, 0.32], [0.25, 0.49], [0.08, 0.6], [0.02, 1.61]], 10);
        for (const j of [-2, -1, 1, 2]) {
          const u = x + j * 0.64, y = 2.05 + Math.abs(j) * 0.18;
          const v = 0.85 + (Math.abs(j) === 2 ? 0.14 : -0.14);
          b.rod(brass, [x, 2.1, 0.86], [u, 2, v], 0.03, 0.023, 5);
          b.rod(brass, [u, 2, v], [u, y, v], 0.026, 0.065, 6);
          b.lathe('light', u, v, y, [[0.06, 0], [0.17, 0.12], [0.18, 0.23], [0.13, 0.32]], 8);
          b.disc(brass, u, v, y + 0.31, 0.138, 0.138, 0.024, 8);
          b.rod(brass, [u, 2, v], [u, 1.74, v], 0.065, 0, 6);
        }
        // Shallow upper bays with bronze fins and a row of amber toplights.
        b.box(patina, s * 2.92, 4.47, 0.25, 5.73, 2.22, 0.34);
        for (let j = 0; j < 5; j++) {
          const u = s * (0.68 + j * 1.12);
          b.box(j % 3 ? '#466573' : '#688794', u, 4.59, 0.45, 1.02, 1.56, 0.06);
          b.box(j % 2 ? '#a9794a' : '#f5cb88', u, 6.23, 0.45, 1.02, 0.32, 0.06);
          b.box('bronze', u - s * 0.55, 4.5, 0.55, 0.08, 2.12, 0.33);
        }
      }
      b.box('stoneRose', 0, 6.66, 0.44, 11.8, 0.15, 0.82);

      // Double-faced bracket clock, readable along both walking directions.
      b.box('iron', -5.05, 3.92, 2.18, 0.09, 0.41, 0.12);
      b.rod(brass, [-5.19, 3.46, 2.18], [-4.91, 3.46, 2.18], 0.54, 0.54, 24);
      for (const s of [-1, 1]) {
        const u = -5.05 + 0.14 * s;
        for (let j = 0; j < 24; j++) {
          const t = j * Math.PI / 12, a = t + Math.PI / 12;
          const v = Math.sin(t), y = Math.cos(t);
          b.quad('ivory', [u, 3.46, 2.18], [u, 3.46 + 0.54 * y, 2.18 + 0.54 * v],
            [u, 3.46 + 0.54 * Math.cos(a), 2.18 + 0.54 * Math.sin(a)], [u, 3.46, 2.18]);
          if (j % 2 === 0) b.rod('umber', [u, 3.46 + y * 0.39, 2.18 + v * 0.39],
            [u, 3.46 + y * 0.49, 2.18 + v * 0.49], 0.021, 0.018, 4);
        }
        b.rod('slate', [u, 3.46, 2.18], [u, 3.6, 2.18 + s * 0.22], 0.039, 0.02, 6);
        b.rod('slate', [u, 3.46, 2.18], [u, 3.65, 2.18 - s * 0.32], 0.03, 0.014, 6);
      }
    },
  },
  {
    frame: '26C',
    eye: [1.25, 6.3], aim: [0, 0.9], pitch: 0.11,
    pin: [
      'Valiasr · Saedi bread racks', 'ولیعصر · قفسه‌های نان کنار سعدی', 'food',
      'At the Saedi turning, spot the sesame loaves cooling beside the brick oven',
      'barbari bakery bread Saadi Saedi سعدی بربری نانوایی نان کنجدی',
    ],
    solids: [[0, 0.47, 3.83, 0.94], [-0.46, 1.21, 2.55, 0.58], [1.38, 1.47, 0.82, 1.36]],
    draw(b) {
      // Blue street blade: Commons File:Shervin-Alley.JPG (target/streetref/A22.jpg).
      // Loaf profile: https://commons.wikimedia.org/wiki/File:Barbari_bread.jpg
      const flour = '#f6dfae', crust = '#cb7334', blue = '#18446a';
      b.box('bond', 0, -0.1, 0.24, 3.82, 5.4, 0.38);
      b.box('#dfc7a8', 0, 5.24, 0.46, 3.91, 0.19, 0.86);
      b.box('#2e3740', -0.42, 0.2, 0.53, 2.64, 2.52, 0.2);
      b.box('porcelain', -0.44, 0.01, 0.74, 2.61, 0.91, 0.38);
      b.box('steel', -0.46, 0.9, 1.02, 2.55, 0.1, 0.96);
      b.box('metal', -0.46, 0.69, 1.12, 2.52, 0.08, 0.73);
      b.box('#311c22', -0.43, 1.01, 0.655, 1.84, 0.48, 0.05);
      for (let i = 0; i < 16; i++) {
        const a = Math.PI * i / 16, d = a + 0.186;
        const x = Math.cos(a), y = Math.sin(a), u = Math.cos(d), h = Math.sin(d);
        b.quad(i % 3 ? '#c17449' : '#dda369', [-0.43 + 0.91 * x, 1.46 + 0.78 * y, 0.83],
          [-0.43 + 1.13 * x, 1.46 + 1.01 * y, 0.83], [-0.43 + 1.13 * u, 1.46 + 1.01 * h, 0.83],
          [-0.43 + 0.91 * u, 1.46 + 0.78 * h, 0.83]);
        b.quad('umber', [-0.43 + 0.91 * x, 1.46 + 0.78 * y, 0.83], [-0.43 + 0.91 * u, 1.46 + 0.78 * h, 0.83],
          [-0.43 + 0.91 * u, 1.46 + 0.78 * h, 0.64], [-0.43 + 0.91 * x, 1.46 + 0.78 * y, 0.64]);
        const p = i * 0.097 - 1.16;
        b.rod(i % 3 ? '#eb692b' : 'goldLight', [p, 1.02, 0.72], [p + 0.04, 1.18 + (i * 7 % 6) * 0.043, 0.72],
          0.089, 0.002, 5);
      }
      for (const x of [-1.46, 0.6]) b.box('brick', x, 1, 0.738, 0.23, 0.47, 0.185);
      // Flared extractor and a flue rising past the clerestory.
      b.quad('steel', [-1.79, 2.55, 1.01], [0.98, 2.55, 1.01], [0.18, 3.02, 0.46], [-1, 3.02, 0.46]);
      b.box('metal', -0.4, 2.5, 0.84, 2.81, 0.09, 0.42);
      b.box('light', -0.4, 2.47, 0.95, 2.55, 0.04, 0.08);
      b.box('#4c666f', -0.25, 4.41, 0.46, 2.52, 0.72, 0.08);
      for (let i = 0; i < 7; i++) b.box('ivory', -1.51 + 0.42 * i, 4.4, 0.51, 0.05, 0.75, 0.07);
      b.disc('steel', 1.54, 0.66, 2.3, 0.18, 0.18, 4.88, 10);
      for (const y of [2.7, 4.72, 5.56, 6.78]) b.disc('metal', 1.54, 0.66, y, 0.21, 0.21, 0.061, 10);
      b.lathe('metal', 1.54, 0.66, 7.1, [[0.29, 0], [0.29, 0.05], [0, 0.24]], 10);
      b.box('teal', 0, 3.22, 0.79, 3.88, 1.06, 0.42);
      b.sign(0, 3.75, 1.02, 3.73, 0.96, 'نان بربری', 'BARBARI BREAD', '#1d5957', '#fff1cb');
      for (let i = 0; i < 13; i++) {
        const x = (i - 6) * 0.3, color = i % 2 ? flour : '#c76137';
        b.quad(color, [x - 0.15, 3.19, 0.4], [x + 0.15, 3.19, 0.4],
          [x + 0.15, 2.74, 2.28], [x - 0.15, 2.74, 2.28]);
        b.box(color, x, 2.56 + i % 2 * 0.04, 2.28, 0.299, 0.18 - i % 2 * 0.04, 0.05);
      }
      for (const u of [-1.82, 1.82]) b.rod('iron', [u, 2.31, 0.48], [u, 2.73, 2.26], 0.029);
      b.box('steel', -1.69, 4.62, 1.36, 0.064, 0.07, 1.94);
      b.box(blue, -1.69, 4.03, 1.53, 0.074, 0.61, 1.56);
      for (const s of [-1, 1]) b.sign(-1.69 + s * 0.05, 4.34, 1.53, 1.54, 0.58,
        'سعدی', 'SAEDI', blue, '#f8faf2', -s * Math.PI / 2);

      // Long loaves lean towards the opening, held on three wire shelves.
      for (const u of [1.04, 1.72]) for (const v of [0.95, 2.09])
        b.box('metal', u, 0, v, 0.044, 2.27, 0.044);
      for (let j = 0; j < 3; j++) {
        const y = 0.82 + j * 0.56;
        for (let i = 0; i < 5; i++) b.box('steel', 1.05 + i * 0.166, y, 1.53, 0.022, 0.03, 1.19);
        for (const v of [0.95, 2.09]) b.box('steel', 1.38, y, v, 0.73, 0.06, 0.063);
        for (const u of [1.215, 1.55]) {
          b.disc(crust, u, 1.5, y + 0.031, 0.159, 0.528, 0.053, 12);
          for (let i = -2; i < 3; i++) {
            const d = 0.48 - 0.035 * i * i, x = u + i * 0.052;
            b.rod(j % 2 ? '#dfa660' : '#f2b25f', [x, y + 0.085, 1.5 - d], [x, y + 0.085, 1.5 + d],
              0.027, 0.026, 5);
          }
        }
      }
      // A loaded peel and two newly baked loaves on the fold-down counter.
      b.box('earth', -0.41, 1, 1.17, 1.02, 0.042, 0.49);
      b.rod('bronze', [-0.92, 1.02, 1.18], [-1.64, 1.06, 1.33], 0.047, 0.032, 6);
      for (const [u, v, y] of [[-0.42, 1.15, 1.042], [-0.21, 1.29, 1.125]]) {
        b.disc(crust, u, v, y, 0.5, 0.15, 0.047, 16);
        for (let i = -2; i <= 2; i++) {
          const d = 0.464 - i * i * 0.038;
          b.rod('#efa553', [u - d, y + 0.05, v + 0.05 * i], [u + d, y + 0.05, v + 0.05 * i],
            0.029, 0.028, 6);
        }
        for (let i = 0; i < 19; i++) b.disc(flour, u - 0.31 + i * 0.035, v + 0.048 * (i * 7 % 5 - 2),
          y + 0.076, 0.012, 0.006, 0.005, 4);
      }
    },
  },
];
