// Valiasr 11,000–11,500 m. OSM trades and BRT stops: data/search.gz;
// setbacks: data/scene.pack via target/valiasr/23.txt. The displays are
// original interpretations on nearby walls, not surveyed shop elevations.
export default [
  {
    // Watch trade at 11,076 m. Movement reference:
    // https://commons.wikimedia.org/wiki/File:Calibro_Cortebert_536_personalizzato_Perseo,_circa_1930.jpg
    frame: '23C',
    pin: ['Valiasr · Watchmaker’s Dial', 'ولیعصر · صفحهٔ ساعت', 'shop',
      'Look up from the wristwatches to the brass gear train and red seconds hand',
      'Mahmoudiyeh horology clock ساعت‌سازی محمودیه'],
    eye: [1.6, 6.45], aim: [0, 0.9], pitch: 0.24,
    solids: [[0, 0.32, 8.76, 0.64], [-2.7, 0.87, 3.36, 0.58], [2.7, 0.87, 3.36, 0.58]],
    draw(b) {
      const ink = '#102f37', brass = '#deb26a', gilt = '#fff0bc';
      b.box(ink, 0, -0.07, 0.24, 8.72, 3.56, 0.44);
      b.box('#17484b', 0, 3.36, 0.56, 8.72, 3.46, 1.06);
      b.box(brass, 0, 6.8, 0.66, 8.86, 0.09, 1.26);
      b.box(ink, 0, 6.89, 0.61, 8.8, 0.17, 1.17);
      b.box('bronze', 0, 2.67, 0.83, 8.8, 0.75, 1.58);
      b.box(ink, 0, 2.73, 1.61, 8.72, 0.63, 0.08);
      b.sign(0, 3.06, 1.68, 3.08, 0.68, 'ساعت‌سازی', 'WATCHMAKER', ink, gilt);
      b.box('goldLight', 0, 2.63, 1.39, 8.36, 0.045, 0.08);
      for (const s of [-1, 1]) {
        const x = 2.69 * s;
        b.box('#426169', 0.48 * s, 0.13, 0.51, 0.89, 2.48, 0.08);
        b.box(brass, 0.11 * s, 0.86, 0.59, 0.034, 0.74, 0.08);
        b.box('#09232d', x, 0.5, 0.54, 3.12, 2.12, 0.13);
        b.box('umber', x, -0.05, 0.7, 3.32, 0.67, 0.9);
        b.box(brass, x, 0.61, 0.76, 3.32, 0.055, 0.78);
        for (const u of [1.1, 4.26]) {
          b.box('bronze', u * s, 0.05, 0.76, 0.14, 2.62, 0.68);
          b.box(gilt, u * s, 0.13, 1.11, 0.03, 2.49, 0.025);
        }
        for (let i = 0; i < 7; i++) {
          b.box(brass, (1.86 + i * 0.36) * s, 2.95, 1.66, 0.14, 0.18, 0.05);
          b.box('#2c605e', (1.89 + i * 0.37) * s, 3.44, 1.12, 0.072, 3.3, 0.09);
        }
        // Three different links and faces in each illuminated recess.
        for (let j = -1; j <= 1; j++) {
          const u = x + j * 0.93, y = j ? 1.55 : 1.73;
          const rim = (j === s ? 'steel' : brass);
          b.box('#243e43', u, 0.69, 0.71, 0.75, 1.89, 0.12);
          b.box(j ? '#884935' : '#afbebe', u, y - 0.72, 0.85, 0.24, 1.44, 0.1);
          for (const k of [-1, 1]) for (let i = 0; i < 4; i++)
            b.box(rim, u, y + k * (0.32 + i * 0.1) - 0.033, 0.92, 0.25, 0.066, 0.04);
          b.rod(rim, [u, y, 0.91], [u, y, 1], 0.29, 0.28, 16);
          b.rod(j ? 'ivory' : 'slate', [u, y, 1.002], [u, y, 1.009], 0.25, 0, 16);
          b.box(rim, u + 0.29, y - 0.03, 0.96, 0.04, 0.06, 0.045);
          for (const a of [-1.17 + j * 0.6, 0.74 - s * 0.27])
            b.rod(j ? ink : gilt, [u, y, 1.02], [u + 0.18 * Math.sin(a), y + 0.18 * Math.cos(a), 1.02],
              0.017, 0.01, 4);
        }
      }

      // Pierced wheels on staggered axles flank a projecting enamel dial.
      for (const [x, y, r, teeth] of [[-2.37, 5.76, 0.84, 18], [-3.35, 4.46, 0.73, 16],
        [2.45, 4.63, 0.98, 21], [3.47, 5.91, 0.59, 13]]) {
        const p = (t, d, z) => [x + r * d * Math.cos(t), y + r * d * Math.sin(t), z];
        for (let j = 0; j < teeth; j++) {
          const a = j * Math.PI * 2 / teeth, t = Math.PI / teeth;
          b.quad(brass, p(a, 0.72, 1.32), p(a, 0.94, 1.32), p(a + 2*t, 0.94, 1.32), p(a + 2*t, 0.72, 1.32));
          b.quad(gilt, p(a, 0.9, 1.33), p(a + t * 0.2, 1.09, 1.33),
            p(a + t, 1.09, 1.33), p(a + t * 1.2, 0.9, 1.33));
        }
        b.rod('bronze', [x, y, 1.12], [x, y, 1.32], r * 0.94, r * 0.94, teeth);
        for (let j = 0; j < 6; j++)
          b.rod(brass, [x, y, 1.29], p(j * Math.PI / 3, 0.8, 1.29), 0.067, 0.04, 5);
        b.rod(gilt, [x, y, 1.11], [x, y, 1.37], 0.15, 0.15, 10);
        b.rod('cherry', [x, y, 1.37], [x, y, 1.43], 0.12, 0, 10);
      }
      const y = 5.08;
      b.rod('bronze', [0, y, 1.07], [0, y, 1.43], 1.61, 1.58, 48);
      b.rod(brass, [0, y, 1.43], [0, y, 1.52], 1.58, 1.43, 48);
      b.rod('ivory', [0, y, 1.52], [0, y, 1.53], 1.43, 0, 48);
      for (let i = 0; i < 60; i++) {
        const t = i * Math.PI / 30, small = i % 5, r = small ? 1.28 : 1.08;
        const dx = Math.sin(t), dy = Math.cos(t);
        b.rod(small ? 'bronze' : ink, [dx * r, y + dy * r, 1.55], [dx * 1.36, y + dy * 1.36, 1.55],
          small ? 0.014 : 0.048, small ? 0.014 : 0.048, 4);
      }
      b.rod(ink, [0.09, y - 0.06, 1.62], [-0.71, y + 0.46, 1.62], 0.093, 0.043, 6);
      b.rod(ink, [-0.1, y - 0.06, 1.68], [1.04, y + 0.6, 1.68], 0.066, 0.029, 6);
      b.rod('red', [-0.2, y + 0.31, 1.73], [0.7, y - 1.12, 1.73], 0.026, 0.017, 5);
      b.rod(brass, [0, y, 1.54], [0, y, 1.82], 0.14, 0.085, 12);
      b.rod('goldLight', [0, y, 1.82], [0, y, 1.85], 0.085, 0, 12);
    },
  },
  {
    // An itinerant cart near the 11,188 m food pin. Avenue subject:
    // https://commons.wikimedia.org/wiki/File:2011_Baghghali_in_Valiasr_street_Tehran_5894291396_by_Kamyar_Adl.jpg
    frame: '23I',
    pin: ['Valiasr · Winter Cart', 'ولیعصر · چرخ لبوفروشی', 'food',
      'Find the copper pans of hot fava beans and ruby beets under the scalloped canopy',
      'Homayuni baghali laboo labu street food همایونی باقالی لبو'],
    eye: [-1.95, 7.5], aim: [0, 2.55], pitch: 0.09,
    solids: [[0, 0.4, 9.84, 0.8], [0, 2.87, 3.18, 1.4], [1.92, 2.85, 0.68, 0.92]],
    draw(b) {
      const copper = '#d98047', burgundy = '#85233a', green = '#175749';
      // Recessed amber fanlights, arched brick ribs and shutters behind the cart.
      b.box('bond', 0, -0.05, 0.19, 9.8, 5.41, 0.34);
      b.box('umber', 0, 5.32, 0.54, 9.96, 0.17, 1.02);
      b.box(copper, 0, 5.48, 0.42, 9.88, 0.07, 0.8);
      for (const x of [-3.17, 0, 3.17]) {
        b.box(green, x, -0.04, 0.45, 2.72, 3.09, 0.16);
        for (let j = -5; j <= 5; j++)
          b.box(j % 2 ? '#286052' : '#226b5c', x + j * 0.237, 0.09, 0.56, 0.217, 2.82, 0.09);
        for (const y of [0.38, 2.55, 2.99]) b.box('umber', x, y, 0.62, 2.73, 0.11, 0.11);
        for (const s of [-1, 1]) {
          b.box('stoneRose', x + 1.4 * s, 0, 0.5, 0.2, 3.05, 0.53);
          b.box('bronze', x + 0.105 * s, 1.01, 0.68, 0.065, 0.4, 0.07);
        }
        for (let j = 0; j < 16; j++) {
          const a = j * Math.PI / 16, t = (j + 1) * Math.PI / 16;
          const p = (u, r, v) => [x + r * Math.cos(u), 3.05 + r * Math.sin(u), v];
          b.quad(j % 2 ? '#d07a35' : '#eca553', p(a, 0.03, 0.48), p(a, 1.34, 0.48),
            p(t, 1.34, 0.48), p(t, 0.03, 0.48));
          b.rod('umber', p(a, 0, 0.54), p(a, 1.33, 0.54), 0.025, 0.03, 4);
          b.quad(j % 2 ? 'stoneRose' : 'ivory', p(a, 1.29, 0.78), p(a, 1.51, 0.78),
            p(t, 1.51, 0.78), p(t, 1.29, 0.78));
          b.quad('earth', p(a, 1.29, 0.36), p(t, 1.29, 0.36), p(t, 1.29, 0.78), p(a, 1.29, 0.78));
        }
        b.box('faience', x, 4.69, 0.42, 3.13, 0.49, 0.13);
      }
      // Enamel pushcart, cast rims, pull bar and striped, peaked canvas.
      b.box('umber', 0, 0.44, 2.87, 3.04, 0.11, 1.1);
      b.box(burgundy, 0, 0.55, 2.87, 2.95, 0.52, 1.06);
      b.box('steel', 0, 1.06, 2.87, 3.16, 0.1, 1.27);
      for (const x of [-1.06, 1.06]) {
        b.rod('iron', [x, 0.43, 2.2], [x, 0.43, 3.54], 0.068, 0.068, 8);
        for (const v of [2.24, 3.48]) {
          b.rod('slate', [x, 0.43, v - 0.05], [x, 0.43, v + 0.05], 0.41, 0.41, 18);
          for (let j = 0; j < 12; j++) {
            const p = t => [x + 0.385 * Math.sin(t), 0.43 + 0.385 * Math.cos(t), v];
            b.rod('steel', [x, 0.43, v], p(j * Math.PI / 6), 0.014, 0.012, 4);
            b.rod('bronze', p(j * Math.PI / 6), p((j + 1) * Math.PI / 6), 0.024, 0.024, 5);
          }
        }
      }
      for (const v of [2.45, 3.25])
        b.rod('steel', [1.42, 0.7, v], [2.16, 1.04, v], 0.037, 0.037, 6);
      b.rod('umber', [2.16, 1.04, 2.4], [2.16, 1.04, 3.3], 0.055, 0.055, 7);
      for (const x of [-1.44, 1.44]) {
        b.rod('bronze', [x, 1.13, 2.72], [x, 2.95, 2.72], 0.049, 0.038, 6);
        b.rod('bronze', [x, 2.1, 2.72], [x, 2.53, 3.65], 0.021, 0.021, 5);
        b.rod('bronze', [x, 2.1, 2.72], [x, 2.53, 1.8], 0.021, 0.021, 5);
      }
      for (let i = 0; i < 13; i++) {
        const x = (i - 6) * 0.3, cloth = i % 2 ? '#f6c361' : burgundy;
        for (const v of [1.78, 3.73]) {
          b.quad(cloth, [x - 0.15, 2.53, v], [x + 0.15, 2.53, v],
            [x + 0.15, 2.98, 2.72], [x - 0.15, 2.98, 2.72]);
          b.quad(cloth, [x - 0.15, 2.53, v], [x + 0.15, 2.53, v],
            [x + 0.1, 2.37, v], [x - 0.1, 2.37, v]);
        }
      }
      b.box('goldLight', 0, 2.54, 3.41, 2.95, 0.046, 0.09);
      b.sign(0, 0.81, 3.42, 1.46, 0.42, 'باقالی داغ و لبو', 'HOT FAVA BEANS · BEETS', burgundy);
      for (const x of [-0.72, 0.72]) {
        b.lathe(copper, x, 2.88, 1.15, [[0.38, 0], [0.46, 0.07], [0.51, 0.2], [0.54, 0.22],
          [0.53, 0.27], [0.47, 0.27]], 16);
        b.disc(x < 0 ? '#826039' : '#581330', x, 2.88, 1.37, 0.49, 0.49, 0.05, 16);
        for (const d of [-1, 1])
          b.rod('bronze', [x + 0.45 * d, 1.34, 2.88], [x + 0.63 * d, 1.42, 2.88], 0.035);
        // A stepped beet pile and the much finer speckle of the bean pan.
        const count = x < 0 ? 53 : 16;
        for (let i = 0; i < count; i++) {
          const r = Math.sqrt(i / count), u = x + 0.41 * r * Math.cos(i * 2.4), v = 2.88 + 0.41 * r * Math.sin(i * 2.4);
          if (x < 0) b.disc(i % 3 ? '#c59151' : '#d6be79', u, v, 1.417, 0.062, 0.042, 0.027, 5);
          else b.lathe(i % 3 ? '#a31a46' : '#701337', u, v, 1.39,
            [[0.09, 0], [0.122, 0.09], [0.064, 0.43 - r * 0.27], [0, 0.47 - r * 0.27]], 7);
        }
      }
      b.rod('steel', [-0.74, 1.41, 2.76], [-1.16, 1.85, 2.64], 0.019, 0.024, 6);
      b.disc('steel', -0.72, 2.76, 1.43, 0.107, 0.092, 0.034, 8);
      for (let i = 0; i < 6; i++)
        b.lathe('ivory', 0, 2.66, 1.16 + 0.038 * i, [[0.065, 0], [0.118, 0.13], [0.1, 0.13]], 8);
    },
  },
  {
    // Nearby ajil pin (11,277 m). Bin and ingredient references:
    // https://commons.wikimedia.org/wiki/File:Bins_of_Nuts_(3919352668).jpg
    // https://commons.wikimedia.org/wiki/File:DriedFruit%26NutsMixed.JPG
    frame: '23N',
    solids: [[0, 0.52, 5.88, 1.04], [-1.19, 1.59, 3.47, 1.1], [1.85, 1.44, 2.03, 0.88]],
    draw(b) {
      const moss = '#345434', shell = '#efd1a1', wood = '#834326';
      b.box('#412c26', 0, -0.05, 0.27, 5.83, 4.1, 0.48);
      b.box(moss, 0, 3.09, 0.67, 5.89, 0.96, 1.27);
      b.box(shell, 0, 4.04, 0.74, 5.95, 0.12, 1.42);
      b.sign(0, 3.57, 1.33, 3.93, 0.86, 'آجیل و خشکبار', 'NUTS & DRIED FRUIT', moss);
      // The upper badge is a split shell with a projecting green kernel.
      b.box(moss, 0, 4.12, 0.46, 2.42, 2.21, 0.83);
      b.box('bronze', 0, 6.31, 0.55, 2.6, 0.09, 1.03);
      b.ball('#b0c342', 0, 5.21, 1.09, 0.47, 0.84, 0.35, 10);
      for (const s of [-1, 1]) {
        b.box(wood, s * 2.8, 0, 0.74, 0.23, 3.14, 0.57);
        b.box('goldLight', s * 2.8, 0.16, 1.026, 0.038, 2.83, 0.018);
        b.box('faience', s * 2.43, 3.22, 1.31, 0.65, 0.68, 0.03);
        const edge = [[0.04, 0.12, 4.34], [0.1, 0.55, 4.55], [0.23, 0.78, 4.94],
          [0.34, 0.72, 5.5], [0.37, 0.52, 5.88], [0.29, 0.32, 6.15]];
        for (let i = 1; i < edge.length; i++) {
          const [a, u, y] = edge[i - 1], [t, v, h] = edge[i];
          b.quad(shell, [s*a,y,1.43], [s*u,y,1.14], [s*v,h,1.14], [s*t,h,1.43]);
          b.quad('#d09e62', [s*u,y,1.14], [s*u,y,0.86], [s*v,h,0.86], [s*v,h,1.14]);
          b.rod('ivory', [s*a,y,1.43], [s*t,h,1.43], 0.028, 0.028, 5);
        }
      }
      // Ridged flip-top jars and downlights under two walnut shelves.
      const mix = ['#d6ab66', '#963e21', '#a8ad51', '#e59735', '#704142', '#cf956d'];
      for (let row = 0; row < 2; row++) {
        const y = 1.57 + row * 0.72;
        b.box(wood, 0, y, 0.77, 5.44, 0.094, 0.54);
        b.box('light', 0, y - 0.03, 0.97, 5.25, 0.036, 0.07);
        for (let j = -5; j <= 5; j++) {
          const x = j * 0.47;
          b.lathe(mix[(j + 5 + row * 2) % 6], x, 0.78, y + 0.09,
            [[0.145, 0], [0.172, 0.055], [0.172, 0.4], [0.117, 0.46]], 8);
          b.disc('bronze', x, 0.78, y + 0.54, 0.15, 0.15, 0.056, 8);
          b.box('ivory', x, y + 0.25, 0.951, 0.17, 0.089, 0.012);
        }
      }
      // Six sloped bins. The little lozenges lie on the ramp, rather than
      // hovering over a level counter as the street climbs.
      b.box(wood, -1.19, -0.05, 1.28, 3.44, 0.84, 1.63);
      b.box('bronze', -1.19, 0.79, 2.04, 3.46, 0.1, 0.15);
      for (let i = 0; i < 6; i++) {
        const x = -2.59 + i * 0.56;
        b.quad(mix[i], [x-0.28,0.87,2.04], [x+0.28,0.87,2.04], [x+0.28,1.39,1], [x-0.28,1.39,1]);
        for (let j = 0; j < 55; j++) {
          const u = x + (j % 5 - 2) * 0.096 + 0.021 * Math.sin(j * 3);
          const v = 1.07 + 0.088 * Math.floor(j / 5) + 0.02 * Math.sin(j);
          const y = 1.906 - 0.5 * v;
          b.quad(j % 3 ? mix[(i + 1) % 6] : shell, [u-0.035,y,v], [u,y-0.018,v+0.036],
            [u+0.03,y,v], [u+0.014,y+0.022,v-0.044]);
        }
      }
      for (let i = 0; i <= 6; i++) {
        const x = -2.87 + i * 0.56;
        b.quad(wood, [x,0.77,2.07], [x,0.92,2.07], [x,1.44,0.99], [x,0.77,0.99]);
        b.rod('bronze', [x,0.92,2.07], [x,1.44,0.99], 0.024, 0.024, 5);
      }
      b.sign(-1.19, 0.52, 2.116, 1.79, 0.43, 'پسته و بادام', 'PISTACHIOS · ALMONDS', wood);
      // A brass two-pan balance over the packing counter.
      b.box(moss, 1.85, -0.03, 1.13, 1.94, 1, 1.33);
      b.box(shell, 1.85, 0.96, 1.14, 2.02, 0.12, 1.45);
      b.lathe('bronze', 1.85, 1.49, 1.08, [[0.24,0],[0.2,0.07],[0.05,0.16],[0.04,1],[0.09,1.06],[0,1.15]], 10);
      b.rod('honey', [1.29,2.09,1.49], [2.41,2.09,1.49], 0.025, 0.025, 6);
      for (const x of [1.29, 2.41]) {
        b.lathe('bronze', x, 1.49, 1.31, [[0,0],[0.21,0.03],[0.29,0.11],[0.29,0.13]], 12);
        for (let i = 0; i < 3; i++)
          b.rod('honey', [x,2.09,1.49], [x + Math.sin(i * 2.094) * 0.28,1.43,1.49 + Math.cos(i * 2.094) * 0.28],
            0.009, 0.009, 4);
      }
    },
  },
  {
    // Carpet gallery pin (11,370 m). Guard bands, pendants and central
    // medallion: https://www.vam.ac.uk/articles/the-ardabil-carpet
    frame: '23R',
    pin: ['Valiasr · Hanging Carpet', 'ولیعصر · فرش آویخته', 'shop',
      'Follow the indigo border down the hanging rug to its fringe and the rolls of wool',
      'Pesyan rugs handwoven kilim قالی دستباف گلیم پسیان'],
    eye: [1.55, 6.52], aim: [0, 1.33], pitch: 0.21,
    solids: [[0, 0.46, 5.87, 0.92], [0, 1.54, 3.14, 1.26],
      [-2.22, 1.46, 1.3, 1.19], [2.22, 1.46, 1.3, 1.19]],
    draw(b) {
      const dye = '#983241', blue = '#122b47', cream = '#ffdfac', ochre = '#d69141';
      b.box('umber', 0, -0.05, 0.32, 5.85, 6.82, 0.61);
      b.box('#392622', 0, 0.18, 0.72, 5.62, 6.35, 0.28);
      b.box('bronze', 0, 6.68, 0.92, 5.96, 0.19, 1.8);
      b.box('goldLight', 0, 6.64, 1.64, 5.67, 0.045, 0.11);
      b.box('earth', 0, 5.79, 1.02, 4.21, 0.88, 1.14);
      b.sign(0, 6.23, 1.61, 4, 0.79, 'فرش دستباف', 'HANDWOVEN CARPETS', blue, cream);
      b.rod('bronze', [-1.97,5.51,1.17], [1.97,5.51,1.17], 0.079, 0.079, 8);
      for (const s of [-1, 1]) {
        b.box('earth', 1.73 * s, 0.21, 0.94, 0.16, 5.55, 0.34);
        b.box('bronze', 1.73 * s, 5.38, 1.08, 0.21, 0.27, 0.43);
        for (let j = 0; j < 6; j++)
          b.box(j % 2 ? 'bronze' : 'earth', (1.92 + 0.169 * j) * s, 0.3, 0.88, 0.064, 6.28, 0.074);
        b.box('umber', 2.23 * s, -0.04, 1.42, 1.27, 0.41, 1.19);
        b.box(ochre, 2.23 * s, 0.37, 1.42, 1.27, 0.06, 1.19);
        // Tied rolls, contrasting selvedges and concentric ends.
        for (const [u, v, h, key] of [[2.55,1.22,2.89,blue],[1.97,1.22,2.46,dye],[2.28,1.73,1.83,'teal']]) {
          const x = s * u, top = h + 0.43 + 0.24 * s;
          b.disc(key, x, v, 0.43, 0.267, 0.267, top - 0.43, 12);
          b.box(ochre, x + 0.08, 0.43, v + 0.255, 0.042, top - 0.43, 0.024);
          for (const y of [0.69, top - 0.47, top - 0.15])
            b.disc(cream, x, v, y, 0.276, 0.276, 0.055, 12);
          for (let j = 0; j < 5; j++)
            b.disc(j % 2 ? key : cream, x, v, top + j * 0.007, 0.24 - j * 0.049, 0.24 - j * 0.049, 0.007, 10);
        }
      }
      b.box('earth', 0, -0.03, 1.44, 3.13, 0.64, 1.44);
      b.box('bronze', 0, 0.59, 1.43, 3.13, 0.08, 1.44);
      // Each row follows the cloth as it curls over the bottom rail. The
      // stepped rosettes, hooked diamonds and border are individual knots.
      const point = (i, j) => {
        const x = (i - 15.5) * 0.096, fold = Math.max(0, (j - 39) / 10);
        return [x, 5.56 - 0.103 * j + 0.33 * fold * fold,
          1.28 + 0.048 * Math.cos(x * 6.3) + 0.68 * fold * fold];
      };
      for (let j = 0; j < 49; j++) for (let i = 0; i < 31; i++) {
        const x = Math.abs(i - 15), y = Math.abs(j - 24), rim = Math.min(15 - x, 24 - y);
        const d = x + y, corner = 29 - d;
        let key = dye;
        if (rim < 5) {
          key = [ochre, blue, [cream, 'jade', ochre, dye][d % 4], blue, cream][rim];
        } else if (corner <= 6) {
          key = [ochre, blue, cream, 'teal', blue, blue, ochre][corner];
        } else if (d <= 9 || (x <= 2 && y <= 11) || (x <= 7 && y <= 5 && d <= 11)) {
          key = d <= 2 ? ochre : d <= 4 ? dye : d <= 5 ? cream : d <= 7 ? 'teal' : blue;
          if (x === 0 || y === 0) key = d % 3 ? cream : ochre;
        } else if (x + Math.abs(y - 14) <= 3) {
          key = x + Math.abs(y - 14) === 3 ? cream : blue;
        } else if ((x + 2 * y) % 7 === 0) key = ochre;
        b.quad(key, point(i, j + 1), point(i + 1, j + 1), point(i + 1, j), point(i, j));
      }
      for (let i = 0; i < 31; i++) {
        const [x,y,v] = point(i + 0.5, 49);
        b.rod(cream, [x,y,v], [x + 0.019 * Math.sin(i),y - 0.166 - (i % 3) * 0.018,v + 0.063],
          0.024, 0.035, 4);
      }
    },
  },
  {
    // Open bay above the uphill Pesyan platform (11,457 m); a miniature
    // route exhibit, not another boarding point. Bus context:
    // https://commons.wikimedia.org/wiki/File:BRT_in_Tehran,_Vali_Asr.jpg
    frame: '23W',
    pin: ['Valiasr · Pesyan Bus Miniature', 'ولیعصر · ماکت اتوبوس پسیان', 'street',
      'Trace BRT 7 from Homayuni to Bagh-e Ferdows beneath the articulated model bus',
      'Pesyan Pessian Tajrish bus line seven تندرو پسیان خط هفت تجریش'],
    eye: [-1.55, 5.85], aim: [0, 1.1], pitch: 0.015,
    solids: [[0, 0.89, 6.66, 1.48]],
    draw(b) {
      const ink = '#1c363c', bus = '#ce332f', window = '#264752', rim = '#c9d4cd';
      // The plinth doubles as a route strip. Uphill is to the left on this bank.
      b.box(ink, 0, -0.04, 0.89, 6.6, 1.02, 1.42);
      b.box('bronze', 0, 0.97, 0.89, 6.66, 0.09, 1.48);
      b.box('slate', 0, 1.06, 0.88, 6.52, 0.045, 1.41);
      b.box('red', 0, 0.76, 1.62, 6.5, 0.072, 0.04);
      for (const [x, fa, en] of [[-2.2, 'باغ فردوس', 'BAGH-E FERDOWS'], [0, 'پسیان', 'PESYAN'],
        [2.2, 'همایونی', 'HOMAYUNI']]) {
        b.rod(x ? 'ivory' : 'goldLight', [x,0.8,1.65], [x,0.8,1.67], x ? 0.08 : 0.13, 0, 10);
        b.sign(x, 0.457, 1.618, 1.63, 0.4, fa, en, x ? ink : bus);
      }
      // Short and long saloons with ribbed bellows, raised roof plant and
      // left-facing windscreen. The double doors have individual rubber seals.
      for (const [x, width] of [[-1.42, 3.13], [1.8, 2.37]]) {
        b.box(bus, x, 1.28, 0.88, width, 0.88, 0.89);
        b.box('ivory', x, 1.61, 0.88, width + 0.012, 0.07, 0.92);
        b.box(window, x, 1.68, 0.88, width + 0.018, 0.41, 0.93);
        b.box(bus, x, 2.09, 0.88, width + 0.028, 0.08, 0.94);
        b.box(rim, x, 2.17, 0.88, width - 0.05, 0.06, 0.89);
        b.box('metal', x, 2.23, 0.88, 1.12, 0.15, 0.68);
        for (let j = -4; j <= 4; j++) b.box(rim, x + j * 0.117, 2.26, 0.88, 0.048, 0.13, 0.7);
        for (const s of [-1, 1]) {
          const v = 0.88 + 0.474 * s;
          for (let j = 0; j < 6; j++) {
            const u = x + (j / 6 - 0.5) * width;
            b.box(ink, u, 1.69, v, 0.032, 0.4, 0.02);
            b.quad('#749695', [u+0.05,1.74,v+0.017*s], [u+0.11,1.74,v+0.017*s],
              [u+0.28,2.04,v+0.017*s], [u+0.22,2.04,v+0.017*s]);
          }
          b.box('slate', x, 1.29, v, width, 0.042, 0.026);
        }
      }
      b.box('slate', 0.38, 1.31, 0.88, 0.48, 0.85, 0.74);
      for (let i = 0; i < 7; i++)
        b.box('metal', 0.18 + i * 0.067, 1.3, 0.88, 0.038, 0.89, 0.89);
      for (const x of [-2.62, -1.18, 1.13, 2.64]) for (const s of [-1, 1]) {
        b.box('slate', x + s * 0.114, 1.295, 1.378, 0.224, 0.801, 0.038);
        b.box('#578085', x + s * 0.114, 1.47, 1.401, 0.176, 0.56, 0.016);
        b.box('yellow', x + s * 0.114, 1.369, 1.401, 0.183, 0.029, 0.016);
      }
      for (const x of [-2.03, -0.36, 2]) for (const side of [-1, 1]) {
        const v = 0.88 + side * 0.51;
        b.rod('slate', [x,1.32,v - side * 0.19], [x,1.32,v], 0.216, 0.216, 16);
        b.rod('#1c2226', [x,1.32,v], [x,1.32,v + side * 0.01], 0.216, 0, 16);
        b.rod(rim, [x,1.32,v + side * 0.02], [x,1.32,v + side * 0.06], 0.132, 0, 12);
        for (let i = 0; i < 6; i++)
          b.box('metal', x + 0.075 * Math.sin(i * Math.PI / 3), 1.31 + 0.075 * Math.cos(i * Math.PI / 3),
            v + side * 0.041, 0.022, 0.022, 0.019);
      }
      b.sign(-2.999, 1.99, 0.88, 0.77, 0.19, 'تجریش', 'TAJRISH', '#11201e', '#ffbc4c', Math.PI / 2);
      b.sign(-1.85, 1.895, 1.385, 0.69, 0.22, 'خط ۷', 'BRT 7', '#11201e', '#ffbc4c');
      for (const side of [-1, 1]) {
        const v = 0.88 + side * 0.32;
        b.box('fluorescent', -2.995, 1.44, v, 0.024, 0.08, 0.14);
        b.box('orange', 2.99, 1.36, v, 0.021, 0.17, 0.08);
        b.rod('metal', [-2.95,2.09,v], [-3.07,2.06,0.88 + side * 0.62], 0.017, 0.019, 5);
        b.box(ink, -3.07, 1.92, 0.88 + side * 0.62, 0.066, 0.16, 0.116);
      }
    },
  },
];
