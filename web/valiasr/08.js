// Valiasr 3500–4000 m. Walls: data/scene.pack; trades and stair locations:
// data/search.gz via target/valiasr/08.txt. Original street displays fitted to
// those walls, not surveyed business elevations. Street and stair photo context:
// https://commons.wikimedia.org/wiki/File:Valiasr_Avenue,_near_Saei_Park,_north_central_Tehran.jpg
// https://commons.wikimedia.org/wiki/File:1396110117360046413099994_پله_های_خیابان_ولیعصر.jpg
export default [
  {
    // Perfume gallery record (1056,-3392), just below the first steps.
    frame: '08C',
    solids: [[0, 0.55, 7.72, 1.1], [0, 1.22, 2.7, 0.52]],
    draw(b) {
      const aubergine = '#45263c', brass = '#daae65';
      b.box(aubergine, 0, -0.07, 0.18, 7.7, 5.1, 0.32);
      b.box('umber', 0, -0.05, 0.62, 7.7, 0.64, 0.91);
      b.box(brass, 0, 0.54, 0.68, 7.7, 0.07, 0.84);
      for (const s of [-1, 1]) {
        const x = 2.56 * s;
        // Reeded brass jambs and lit perfume flights.
        b.box('#231c2b', x, 0.62, 0.38, 2.08, 2.7, 0.07);
        for (const j of [-1, 1]) {
          for (let k = -1; k <= 1; k++) {
            b.disc(k ? 'bronze' : brass, x + 1.13 * j + k * 0.071, 0.9, 0.58, 0.042, 0.065, 2.85, 6);
          }
        }
        for (let i = 0; i < 4; i++) {
          const y = 0.78 + i * 0.63;
          b.box('bronze', x, y - 0.1, 0.68, 2.08, 0.1, 0.54);
          b.box('goldLight', x, y - 0.075, 0.96, 2.02, 0.024, 0.03);
          for (let k = -2; k <= 2; k++) {
            const u = x + k * 0.39, h = 0.22 + 0.055 * ((k + i + 2) % 3);
            const tint = ['#d97059', '#f7af47', '#55a59b', '#a97dbe'][(i + s * k + 4) % 4];
            if (i % 2) {
              b.lathe(tint, u, 0.71, y, [[0.08, 0], [0.147, h * 0.6], [0.051, h]], 6, 0.77);
            } else {
              b.box(tint, u, y, 0.71, 0.23, h, 0.18);
              b.box('ivory', u, y + 0.06, 0.809, 0.14, 0.094, 0.01);
            }
            b.box(brass, u, y + h, 0.71, 0.106, 0.108, 0.102);
          }
        }
        b.box(brass, x, 3.28, 0.39, 2.12, 0.56, 0.13);
        b.sign(x, 3.56, 0.47, 2.05, 0.51, s < 0 ? 'گل محمدی' : 'بهارنارنج',
          s < 0 ? 'DAMASK ROSE' : 'ORANGE BLOSSOM', '#673249', '#ffedca');
        b.box('#dab494', x, 5.01, 0.17, 2.42, 3.09, 0.28);
        b.box('#394551', x, 5.29, 0.36, 2.12, 2.48, 0.14);
        for (const j of [-1, 0, 1]) {
          b.box('bronze', x + j * 0.53, 5.24, 0.47, 0.053, 2.6, 0.12);
        }
        b.box('ivory', x, 5.14, 0.53, 2.56, 0.14, 0.84);
        b.box(brass, x, 7.78, 0.46, 2.5, 0.13, 0.69);
      }

      // The centrepiece is a cut-glass atomiser with a hanging squeeze bulb.
      b.box('#713a4d', 0, 0.59, 0.86, 2.7, 0.32, 1.22);
      b.disc(brass, 0, 0.96, 0.91, 1.14, 0.51, 0.09, 12);
      b.lathe('#cb583f', 0, 0.96, 1, [[0.51, 0], [0.91, 0.27], [0.91, 0.94],
        [0.68, 1.14], [0.23, 1.27], [0.23, 1.43]], 10, 0.52);
      b.lathe(brass, 0, 0.96, 2.33, [[0.23, 0], [0.32, 0.08], [0.28, 0.23], [0, 0.27]], 10);
      b.box(brass, -0.2, 2.57, 0.96, 0.91, 0.1, 0.15);
      b.sign(0, 1.59, 1.425, 0.84, 0.37, 'عطر', 'PERFUME', '#ffebc4', '#69253a');
      const tube = [[0.2, 2.49], [0.62, 2.85], [1.01, 2.82], [1.19, 2.57], [1.17, 2.27]];
      for (let i = 1; i < tube.length; i++) {
        b.rod('umber', [...tube[i - 1], 0.97], [...tube[i], 0.97], 0.038, 0.038, 6);
      }
      b.ball('#b43361', 1.17, 2.08, 0.97, 0.17, 0.3, 0.17, 7);
      for (let i = -4; i <= 4; i++) {
        const a = i * 0.31;
        b.rod(i % 2 ? brass : 'goldLight', [-0.72, 2.63, 0.93],
          [-1.22 + 0.25 * Math.sin(a), 2.97 + 0.4 * Math.sin(a), 0.93], 0.008, 0.019, 4);
      }
      b.box(brass, 0, 3.95, 0.56, 7.74, 0.12, 1.02);
      b.box(aubergine, 0, 4.07, 0.59, 7.71, 0.88, 0.87);
      b.sign(0, 4.5, 1.04, 4.55, 0.85, 'ویترین عطر', 'PERFUME WINDOW', aubergine, '#ffe4ae');
      b.box(brass, 0, 4.95, 0.54, 7.77, 0.12, 1.04);
      b.box('ivory', 0, 5.18, 0.17, 2.35, 0.8, 0.29);
      b.sign(0, 5.58, 0.33, 2.26, 0.72, 'پله اول', 'FIRST STEPS', '#1d5089');
    },
  },
  {
    // East side, by the Yazd carpet POI (1077,-3458). Loom proportions:
    // https://commons.wikimedia.org/wiki/File:Iranian_carpet_structure_(8).JPG
    // https://en.wikipedia.org/wiki/Persian_carpet#Vertical_looms
    frame: '08F',
    pin: ['Valiasr · Yazd Carpet Window', 'ولیعصر · ویترین فرش یزد', 'shop',
      'Follow the warp from the beam to the half-woven rug between two medallion carpets',
      'Pele Avval loom weaving farsh Yazd دار قالی فرش یزد پله اول'],
    eye: [1.75, 4.13], aim: [-3, 0.9], pitch: 0.14,
    solids: [[-2.8, 0.51, 10.96, 1.02], [-2.8, 1.31, 2.98, 0.68], [1.36, 1.33, 2.18, 0.8]],
    draw(b) {
      const red = '#a12d39', blue = '#162f50', wool = '#f6deae', gold = '#db9a4f';
      b.box(blue, -2.8, -0.04, 0.19, 10.94, 4.44, 0.34);
      b.box('earth', -2.8, -0.06, 0.57, 10.91, 0.44, 0.89);
      b.box('stoneRose', -2.8, 0.36, 0.56, 10.95, 0.09, 0.91);
      b.box('bronze', -2.8, 3.72, 0.8, 11.01, 0.16, 1.55);
      b.box('goldLight', -2.8, 3.65, 1.48, 10.83, 0.07, 0.07);
      for (const s of [-1, 1]) {
        const x = -2.8 + s * 3.58, ground = s < 0 ? red : '#187977', ink = s < 0 ? blue : '#8c2533';
        for (const t of [-1, 1]) {
          b.box('bond', x + 1.67 * t, 0, 0.56, 0.37, 4.52, 0.84);
          b.box(gold, x + 1.67 * t, 0.48, 0.995, 0.08, 3.12, 0.041);
        }
        b.rod('bronze', [x - 1.48, 3.49, 0.69], [x + 1.48, 3.49, 0.69], 0.068);
        b.box(ink, x, 0.76, 0.68, 2.28, 2.76, 0.09);
        b.box(wool, x, 0.8, 0.735, 2.2, 2.68, 0.022);
        b.box(ground, x, 0.86, 0.754, 2.07, 2.56, 0.022);
        b.box(ink, x, 1, 0.778, 1.78, 2.28, 0.027);
        b.box(ground, x, 1.05, 0.797, 1.67, 2.18, 0.024);
        // Contrast guards, eight radiating petals, pendants and knotted fringe.
        for (let i = -7; i <= 7; i++) {
          const y = 2.14 + i * 0.17;
          for (const t of [-1, 1]) {
            const u = x + t * 0.961;
            b.quad(i % 2 ? wool : gold, [u - 0.061, y, 0.78], [u, y - 0.077, 0.78],
              [u + 0.061, y, 0.78], [u, y + 0.077, 0.78]);
          }
          b.rod(wool, [x + i * 0.15, 0.78, 0.7], [x + i * 0.153, 0.58, 0.72], 0.013, 0.04, 4);
        }
        for (let j = 0; j < 8; j++) {
          const a = j * Math.PI / 4, u = Math.cos(a), v = Math.sin(a);
          for (const scale of [1, 0.79]) {
            const z = scale === 1 ? 0.824 : 0.837;
            b.quad(scale === 1 ? wool : ink, [x, 2.14, z],
              [x + (u * 0.42 - v * 0.16) * scale, 2.14 + (v * 0.42 + u * 0.16) * scale, z],
              [x + u * 0.78 * scale, 2.14 + v * 0.78 * scale, z],
              [x + (u * 0.42 + v * 0.16) * scale, 2.14 + (v * 0.42 - u * 0.16) * scale, z]);
          }
        }
        for (const y of [1.25, 2.14, 3.03]) {
          b.quad(gold, [x - 0.13, y, 0.853], [x, y - 0.18, 0.853], [x + 0.13, y, 0.853], [x, y + 0.18, 0.853]);
        }
        // Uprights, tension wedges and projecting feet of the display loom.
        const u = -2.8 + 1.29 * s;
        b.box('earth', u, 0.38, 1.07, 0.17, 3.14, 0.17);
        b.box('umber', u, 0.03, 1.28, 0.28, 0.42, 0.7);
        b.rod('bronze', [u, 1.24, 1.07], [u, 0.4, 1.58], 0.044, 0.059, 5);
        b.rod(gold, [u, 3.14, 1.14], [u + s * 0.12, 3.57, 1.14], 0.015, 0.075, 4);
      }
      for (const y of [0.61, 2.12, 3.27]) {
        b.rod('earth', [-4.27, y, 1.1], [-1.33, y, 1.1], y === 2.12 ? 0.054 : 0.101);
      }
      for (let i = -20; i <= 20; i++) {
        const x = -2.8 + i * 0.054;
        b.rod(wool, [x, 1.43, 1.17], [x, 3.28, 1.17], 0.009, 0.009, 4);
      }
      b.box(red, -2.8, 0.56, 1.2, 2.21, 0.95, 0.056);
      for (const y of [0.65, 0.78, 1.31, 1.43]) b.box(gold, -2.8, y, 1.24, 2.21, 0.032, 0.015);
      for (let i = -3; i <= 3; i++) {
        const x = -2.8 + i * 0.31;
        b.quad(i % 2 ? wool : blue, [x - 0.15, 1.08, 1.24], [x, 0.86, 1.24],
          [x + 0.15, 1.08, 1.24], [x, 1.3, 1.24]);
      }
      // Conical skeins on the work beam, rolled rugs standing in a brass cradle.
      for (const [i, colour] of [blue, wool, gold, red, '#33978f'].entries()) {
        const u = 0.59 + i * 0.38, h = 0.98 + (i % 3) * 0.17;
        b.lathe(colour, -3.51 + i * 0.35, 1.31, 2.07, [[0.124, 0], [0.066, 0.29], [0.02, 0.29]], 7);
        b.disc(colour, u, 1.33, 0.2, 0.17, 0.17, h, 9);
        b.disc('umber', u, 1.33, h + 0.2, 0.073, 0.073, 0.016, 8);
        b.disc(wool, u, 1.33, h + 0.1, 0.18, 0.18, 0.038, 9);
      }
      b.box('earth', -2.8, 2.025, 1.26, 1.95, 0.058, 0.38);
      b.box('bronze', 1.36, 0, 1.31, 2.12, 0.24, 0.74);
      b.box('bronze', -2.8, 0.61, 1.256, 1.09, 0.3, 0.082);
      b.sign(-2.8, 0.76, 1.31, 1.01, 0.25, 'دار قالی', 'LOOM', blue);
      b.box(red, -2.8, 3.88, 0.65, 11, 0.98, 1.21);
      b.sign(-2.8, 4.36, 1.27, 4.46, 0.93, 'فرش یزد', 'YAZD CARPETS', red, '#fff0cb');
      // A woven sun screen across the upper ribbon of glazing.
      b.box('#42606b', -2.8, 4.86, 0.18, 10.92, 3.54, 0.31);
      for (let i = -9; i <= 9; i++) {
        const u = -2.8 + 0.56 * i;
        b.box('bronze', u, 4.9, 0.54, 0.076, 3.38, 0.38);
        for (let j = 0; j < 5; j++) {
          const y = 5.12 + j * 0.64, v = (i + j) % 2 ? 0.81 : 0.41;
          b.quad(j % 2 ? '#c78e5b' : '#f1c892', [u - 0.28, y, 1.22 - v], [u + 0.28, y, v],
            [u + 0.28, y + 0.22, v], [u - 0.28, y + 0.22, 1.22 - v]);
        }
      }
      b.box('ivory', -2.8, 8.29, 0.52, 11.06, 0.2, 0.99);
    },
  },
  {
    // The mapped footpath (988,-3518)–(1026,-3532) runs beside this wall.
    // Compress the stair motif into a terraced ceramic relief clear of the lane.
    frame: '08J',
    pin: ['Valiasr · Second Steps Relief', 'ولیعصر · نقش‌برجستهٔ پله دوم', 'street',
      'A miniature tiled stairway beside the lane up from Valiasr',
      'Pele Dovom Pelleh Dovvom stairs tilework پله دوم کاشی'],
    eye: [-2.3, 7.28], aim: [0.24, 1.1], pitch: 0.13,
    solids: [[0, 0.32, 7.74, 0.64], [0, 1.49, 4.52, 1.74], [-2.97, 0.94, 1.28, 0.68],
      [2.97, 0.94, 1.28, 0.68]],
    draw(b) {
      const sand = '#dbbc94', stone = '#a6998c', blue = '#155884';
      b.box('bond', 0, -0.05, 0.2, 7.72, 5.76, 0.36);
      b.box(sand, 0, 0.36, 0.42, 4.63, 4.61, 0.24);
      b.box('#9bd8e2', 0, 0.52, 0.56, 4.34, 4.21, 0.12);
      // Snow ridges behind the foreshortened steps.
      for (const [x, y, w] of [[-1.42, 3.78, 0.67], [1.33, 3.95, 0.77], [0.03, 4.34, 1.63]]) {
        const z = w > 1 ? 0.65 : 0.635;
        b.quad(w > 1 ? '#56809b' : '#6e9fad', [x - w, 2.64, z], [x + w, 2.64, z],
          [x + 0.12, y - 0.11, z], [x, y, z]);
        b.quad('white', [x - 0.23 * w, y - 0.38, 0.66], [x, y - 0.23, 0.66],
          [x + 0.3 * w, y - 0.36, 0.66], [x, y, 0.66]);
      }
      b.box('slate', 0, -0.04, 1.48, 4.46, 0.79, 1.7);
      b.box('ivory', 0, 0.73, 1.49, 4.51, 0.1, 1.73);
      for (let i = 0; i < 13; i++) {
        const y = 0.83 + i * 0.15, v = 2.18 - i * 0.113, width = 3.85 - i * 0.185;
        b.box(stone, 0, y, (v + 0.6) / 2, width, 0.15, v - 0.6);
        b.box(i % 3 ? 'faience' : blue, 0, y, v + 0.012, width - 0.21, 0.11, 0.032);
        b.box('ivory', 0, y + 0.11, v - 0.04, width, 0.04, 0.16);
        for (const s of [-1, 1]) {
          const x = s * (width / 2 - 0.094);
          b.box('brick', x, y, v - 0.051, 0.21, 0.26, 0.16);
          b.box(sand, x, y + 0.26, v - 0.051, 0.23, 0.045, 0.18);
          if (i % 3 === 0) b.rod('iron', [x, y + 0.28, v], [x, y + 0.64, v], 0.024, 0.024, 5);
        }
      }
      for (const s of [-1, 1]) {
        b.rod('iron', [1.83 * s, 1.47, 2.18], [0.72 * s, 3.27, 0.824], 0.043, 0.033, 6);
        b.box('porcelain', 2.97 * s, -0.02, 0.81, 1.26, 0.73, 0.92);
        b.box('umber', 2.97 * s, 0.71, 0.88, 1.08, 0.03, 0.64);
        // Abstract cypresses cast from folded brass and blue enamel.
        for (let i = 0; i < 3; i++) {
          const x = (2.59 + 0.38 * i) * s, h = i === 1 ? 3.28 : 2.36;
          b.rod('bronze', [x, 0.69, 0.9], [x, h + 0.47, 0.9], 0.037, 0.017, 5);
          for (const j of [-1, 1]) {
            b.quad(j === s ? 'teal' : 'jade', [x, 1, 1.06], [x + 0.17 * j, 1.23, 0.82],
              [x + 0.12 * j, h, 0.84], [x, h + 0.57, 1.03]);
          }
        }
        b.box(sand, 3.71 * s, 0, 0.38, 0.27, 5.77, 0.5);
        b.box('bronze', 3.71 * s, 3.48, 0.87, 0.22, 0.12, 0.65);
        b.disc('light', 3.71 * s, 1.05, 3.6, 0.125, 0.125, 0.47, 6);
        b.lathe('bronze', 3.71 * s, 1.05, 4.07, [[0.18, 0], [0.04, 0.14], [0, 0.22]], 6);
      }
      b.box(sand, 0, 5.68, 0.54, 7.92, 0.21, 1.02);
      b.sign(0, 5.29, 0.42, 3.51, 0.72, 'پله دوم', 'SECOND STEPS', blue);
      b.sign(0, 0.47, 2.35, 1.72, 0.34, 'پلکان ولیعصر', 'VALIASR STAIRS', '#234544');
    },
  },
  {
    // Fuel POI (995,-3570). Keep the mapped service loop open on both sides.
    frame: '08O',
    solids: [[0, 0.42, 6.78, 0.84], [0, 3.23, 5.86, 1.24]],
    draw(b) {
      const green = '#106651', scarlet = '#c8372b', grey = '#d5d9d3', black = '#202931';
      b.box('porcelain', 0, -0.04, 0.21, 6.76, 4.05, 0.36);
      b.box(green, 0, 0.11, 0.45, 6.76, 0.81, 0.38);
      b.box(black, 0, 0.92, 0.44, 4.15, 1.85, 0.19);
      for (let i = -2; i <= 2; i++) {
        b.box(i % 2 ? '#557281' : '#365764', i * 0.81, 1.01, 0.55, 0.75, 1.61, 0.06);
        b.box(grey, i * 0.81, 2.34, 0.6, 0.81, 0.036, 0.07);
      }
      b.box('steel', 0, 0.9, 0.58, 4.35, 0.09, 0.51);
      b.sign(0, 2.99, 0.451, 2.26, 0.52, 'صندوق', 'CASHIER', green);
      // Thin striped cantilever canopy with a visible soffit and Y-braces.
      b.box(green, 0, 3.94, 2.86, 6.93, 0.51, 5.64);
      b.floor(grey, 0, 2.86, 6.88, 5.61, 3.935);
      b.box('ivory', 0, 4.28, 2.86, 6.96, 0.1, 5.67);
      b.box(scarlet, 0, 4.38, 2.86, 6.98, 0.12, 5.69);
      b.box(green, 0, 3.71, 5.57, 2.94, 0.85, 0.32);
      b.sign(0, 4.12, 5.75, 2.85, 0.73, 'بنزین', 'PETROL', green);
      for (const s of [-1, 1]) {
        const x = 2.63 * s;
        b.box('steel', x, 0.12, 3.24, 0.23, 3.36, 0.3);
        b.box(green, x, 0.15, 3.24, 0.32, 1.1, 0.39);
        for (const k of [-1, 1]) {
          b.rod(grey, [x, 2.87, 3.24], [x, 3.95, 3.24 + 1.51 * k], 0.104, 0.083, 6);
          b.box('fluorescent', 1.48 * s, 3.87, 3.24 + k * 1.45, 1.74, 0.065, 0.17);
        }
        b.box('steel', x, 3.82, 2.86, 0.22, 0.11, 5.59);
        b.box(green, x, 1.43, 0.52, 0.82, 0.88, 0.24);
        b.quad('yellow', [x - 0.36, 1.56, 0.66], [x + 0.36, 1.56, 0.66],
          [x + 0.02, 2.19, 0.66], [x - 0.02, 2.19, 0.66]);
        b.box(black, x, 1.76, 0.68, 0.063, 0.23, 0.032);
        b.box(black, x, 1.64, 0.68, 0.063, 0.063, 0.032);
      }
      b.box('slate', 0, -0.05, 3.23, 5.84, 0.27, 1.22);
      b.box('yellow', 0, 0.17, 3.23, 5.85, 0.08, 1.23);
      for (let i = -6; i <= 6; i++) b.box('yellow', i * 0.45, 0.04, 3.84, 0.21, 0.13, 0.02);
      for (const s of [-1, 1]) {
        const u = 1.41 * s, colour = s < 0 ? green : scarlet;
        b.box('metal', u, 0.25, 3.19, 1.07, 0.12, 0.74);
        b.box(colour, u, 0.37, 3.19, 0.98, 0.87, 0.66);
        b.box(grey, u, 1.24, 3.19, 1.1, 0.87, 0.74);
        b.box(colour, u, 2.11, 3.19, 1.14, 0.16, 0.8);
        b.box(black, u, 1.49, 3.57, 0.84, 0.47, 0.044);
        for (const y of [1.57, 1.78]) {
          for (let i = 0; i < 5; i++) {
            const x = u - 0.26 + 0.13 * i;
            b.box('jade', x, y, 3.596, 0.081, 0.119, 0.013);
            b.box(black, x, y + 0.023, 3.61, 0.043, 0.068, 0.016);
          }
        }
        for (let j = 0; j < 5; j++) b.box(black, u, 0.53 + 0.069 * j, 3.53, 0.66, 0.026, 0.026);
        b.sign(u, 1.063, 3.553, 0.88, 0.27, s < 0 ? 'نازل ۱' : 'نازل ۲',
          s < 0 ? 'PUMP 1' : 'PUMP 2', colour);
        // Black hose loops down to the island and back up to its holster.
        const hose = [[0.46, 2.16], [0.77, 1.94], [0.94, 0.72], [0.88, 0.42],
          [0.67, 0.36], [0.52, 0.52], [0.61, 1.28]];
        for (let i = 1; i < hose.length; i++) {
          const [a, y] = hose[i - 1], [d, h] = hose[i];
          b.rod(black, [u + a * s, y, 3.48], [u + d * s, h, 3.48], 0.035, 0.035, 6);
        }
        b.rod(colour, [u + 0.61 * s, 1.23, 3.48], [u + 0.67 * s, 1.56, 3.48], 0.067, 0.093, 6);
        b.rod('steel', [u + 0.67 * s, 1.56, 3.48], [u + 0.45 * s, 1.72, 3.46], 0.034);
      }
      b.lathe(scarlet, 0, 3.42, 0.24, [[0.13, 0], [0.13, 0.51], [0.05, 0.58], [0.05, 0.66]], 8);
      b.box('iron', 0, 0.89, 3.42, 0.27, 0.04, 0.06);
      b.box('ivory', 0, 0.51, 3.551, 0.16, 0.18, 0.016);
    },
  },
  {
    // Photography school POI (935,-3730). Film-strip studies and studio props
    // are invented; the existing courtyard and bookshop are on other lots.
    frame: '08W',
    pin: ['Valiasr · Third Steps Photo Wall', 'ولیعصر · دیوار عکس پله سوم', 'landmark',
      'Look for the bellows camera and the Alborz turning from dawn to dusk on the film strip',
      'Pele Sevom photography darkroom Alborz عکاسی تاریکخانه البرز پله سوم'],
    eye: [1.5, 8.6], aim: [-0.5, 1.05], pitch: 0.17,
    solids: [[0, 0.43, 16.3, 0.86], [-2.15, 1.86, 1.84, 1.86], [-4.12, 1.56, 1.32, 1.37],
      [4.78, 1.22, 4.72, 0.74]],
    draw(b) {
      const black = '#242531', copper = '#ce8851', cyan = '#5bbece';
      b.box(black, 0, -0.04, 0.23, 16.26, 6.76, 0.42);
      // Five exposures of one ridge. A perforated film edge runs past each frame.
      const skies = ['#bb7986', '#eda376', '#6bb5c3', '#bf7777', '#3e517c'];
      for (let i = 0; i < skies.length; i++) {
        const x = (i - 2) * 3.11;
        b.box(skies[i], x, 4.51, 0.47, 2.94, 1.78, 0.06);
        const sun = [x - 0.98 + i * 0.48, 5.55 + 0.52 * Math.sin(i * 0.81)];
        b.rod(i === 4 ? 'ivory' : 'goldLight', [...sun, 0.52], [...sun, 0.53], 0.153, 0, 12);
        const ridge = [5.06, 5.24, 5.1, 5.42, 5.86, 5.51, 5.39, 5.01, 5.12];
        for (let j = 0; j < 8; j++) {
          const a = x - 1.47 + j * 0.3675, d = a + 0.3675;
          b.quad(i > 2 ? '#4d4260' : '#536885', [a, 4.52, 0.57], [d, 4.52, 0.57],
            [d, ridge[j + 1], 0.57], [a, ridge[j], 0.57]);
          const h = 0.1 + ((j * 7) % 5) * 0.063;
          b.box(black, a + 0.184, 4.51, 0.59, 0.367, h, 0.052);
          if (i > 2) b.box('light', a + 0.11, 4.51 + h * 0.38, 0.63, 0.088, 0.053, 0.018);
        }
        b.quad(i === 4 ? '#bcb1c7' : 'ivory', [x - 0.3, 5.5, 0.602], [x - 0.05, 5.59, 0.602],
          [x + 0.23, 5.64, 0.602], [x, 5.86, 0.602]);
        for (let j = -5; j <= 5; j++) {
          for (const y of [4.22, 6.43]) b.box('#e2d4b8', x + j * 0.28, y, 0.47, 0.14, 0.14, 0.04);
        }
      }
      b.box(copper, 0, 6.7, 0.43, 16.43, 0.12, 0.82);
      b.box('steel', 0, 4, 0.77, 16.42, 0.13, 1.48);
      b.box('fluorescent', 0, 3.94, 1.47, 16.26, 0.06, 0.082);
      b.sign(-2.6, 3.44, 0.48, 4.58, 0.86, 'آموزش عکاسی', 'PHOTOGRAPHY', black, '#f2d3ac');
      b.sign(4.78, 3.44, 0.48, 3.76, 0.81, 'چاپ عکس', 'PHOTO PRINTS', '#1c6e7c');
      for (const x of [-7.87, -5.38, -1.08, 1.28, 7.87]) {
        b.box(copper, x, 0, 0.58, 0.14, 3.98, 0.5);
      }
      b.box('#772c37', -6.62, 0, 0.49, 1.67, 2.85, 0.088);
      for (let i = 0; i < 9; i++) b.box(black, -6.62, 0.33 + i * 0.073, 0.57, 1.31, 0.042, 0.06);
      b.box('steel', -6.02, 0.95, 0.61, 0.058, 0.52, 0.19);
      b.box('red', -6.62, 2.94, 0.61, 0.66, 0.19, 0.23);
      b.box('goldLight', -6.62, 3.01, 0.735, 0.49, 0.043, 0.032);
      b.sign(-6.62, 2.14, 0.55, 1.38, 0.4, 'تاریکخانه', 'DARKROOM', '#47242a');
      b.box('#4e737e', 0.09, 0, 0.51, 2.16, 2.81, 0.12);
      b.box('steel', 0.09, 0, 0.6, 0.057, 2.84, 0.06);
      for (const x of [-0.09, 0.26]) b.box(copper, x, 0.82, 0.7, 0.035, 0.77, 0.23);
      b.sign(0.09, 2.22, 0.587, 1.49, 0.44, 'پله سوم', 'THIRD STEPS', '#174b68');

      // Wooden plate camera on a tripod: alternating bellows, focusing rail,
      // a stepped barrel and diaphragm, with a second tripod for the reflector.
      for (const [x, z, y, r] of [[-2.15, 1.83, 1.36, 0.88], [-4.12, 1.54, 1.84, 0.61]]) {
        for (let i = 0; i < 3; i++) {
          const t = i * Math.PI * 2 / 3;
          b.rod(i === 0 ? 'earth' : copper, [x, y, z], [x + r * Math.sin(t), 0.03, z + r * Math.cos(t)],
            0.068, 0.036, 5);
        }
        b.disc('metal', x, z, y - 0.03, 0.146, 0.146, 0.14, 8);
      }
      b.box('bronze', -2.15, 1.44, 1.67, 0.89, 0.1, 1.3);
      for (let i = 0; i < 12; i++) {
        const w = 1.08 - i * 0.031 + (i % 2 ? 0.08 : 0);
        b.box(i % 2 ? '#625051' : '#312931', -2.15, 2 - w * 0.4, 1.16 + i * 0.08, w, w * 0.8, 0.087);
      }
      for (const v of [1.06, 2.13]) b.box('earth', -2.15, 1.51, v, 1.12, 0.97, 0.12);
      const barrel = [[2.19, 0.34], [2.28, 0.34], [2.3, 0.29], [2.46, 0.29],
        [2.48, 0.32], [2.56, 0.32], [2.58, 0.27], [2.72, 0.27]];
      for (let i = 1; i < barrel.length; i++) {
        const [v, r] = barrel[i - 1], [end, radius] = barrel[i];
        b.rod(i === 3 || i === 7 ? black : copper, [-2.15, 2, v], [-2.15, 2, end], r, radius, 12);
      }
      b.rod('#1b3945', [-2.15, 2, 2.72], [-2.15, 2, 2.735], 0.27, 0, 12);
      b.ball(cyan, -2.23, 2.09, 2.74, 0.057, 0.038, 0.013, 6);
      b.rod('iron', [-4.12, 1.79, 1.54], [-4.12, 2.27, 1.54], 0.044);
      b.rod('steel', [-4.12, 2.27, 1.4], [-4.12, 2.27, 1.96], 0.14, 0.48, 12);
      b.rod('ivory', [-4.12, 2.27, 1.96], [-4.12, 2.27, 1.59], 0.47, 0, 12);
      b.ball('light', -4.12, 2.27, 1.8, 0.13, 0.13, 0.18, 8);
      // Hanging contact prints dry above slotted print drawers.
      b.box('#5a4140', 4.78, -0.04, 1.1, 4.68, 0.98, 0.81);
      b.box('steel', 4.78, 0.94, 1.12, 4.7, 0.068, 0.79);
      for (let i = -2; i <= 2; i++) {
        const u = 4.78 + i * 0.91;
        for (let j = 0; j < 3; j++) {
          b.box('earth', u, 0.18 + j * 0.25, 1.51, 0.87, 0.224, 0.024);
          b.box('steel', u, 0.24 + j * 0.25, 1.55, 0.22, 0.048, 0.064);
        }
        for (const y of [1.29, 2.06]) {
          b.box('ivory', u, y, 0.67, 0.7, 0.6, 0.033);
          b.box('#304555', u, y + 0.1, 0.7, 0.62, 0.46, 0.02);
          for (let j = 0; j < 4; j++) {
            b.box(j % 2 ? cyan : '#d8a87a', u - 0.21 + j * 0.14, y + 0.11, 0.723, 0.12,
              0.24 + 0.14 * Math.sin(i * 2 + j * 3 + y * 4), 0.013);
          }
          b.box(copper, u, y + 0.53, 0.69, 0.055, 0.14, 0.09);
        }
      }
      for (const y of [1.92, 2.69]) b.rod('steel', [1.34, y, 0.69], [7.85, y, 0.69], 0.016, 0.016, 5);
    },
  },
];
