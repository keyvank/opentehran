// Valiasr 8500–9000 m. Frames from target/valiasr/frames.json (scene.pack),
// POIs from data/search.gz via target/valiasr/18.txt: حافظ شیراز (8521 m),
// بانک پاسارگاد (8594 m), برج سایه (8765 m) and کافه طهران (8784 m).
// The tiled terrace, Achaemenid-inspired bank relief, tower crown and kiosk
// are original street interpretations, not surveyed business elevations.
const { sin, cos, PI } = Math;

export default [
  {
    // East open bay across from the Hafez Shiraz restaurant pin (8521 m, 19E).
    frame: '18B',
    pin: ['Valiasr · Hafez Shiraz Table', 'ولیعصر · سفرهٔ حافظ شیراز', 'food',
      'A tiled Shiraz terrace with kalam polo, faloodeh and a copper pomegranate',
      'Hafez Shiraz restaurant kalam polo faloodeh pomegranate حافظ شیراز کلم پلو فالوده انار'],
    eye: [1.5, 5.3], aim: [0, 1.15], pitch: 0.045,
    solids: [[0, 0.5, 5.6, 0.92], [0, 1.38, 3.26, 0.78],
      [-2.48, 1.28, 0.92, 0.86], [2.48, 1.28, 0.98, 0.86]],
    draw(b) {
      const tile = '#1b8b91', deep = '#154b5a', gold = '#e0b15a';
      const ivory = '#f2e4c6', brickRed = '#9b2f35';

      // Low stepped base under the open pavilion.
      b.box('slate', 0, -0.08, 0.55, 6.3, 0.26, 0.98);
      b.box('porcelain', 0, 0.18, 0.65, 5.94, 0.09, 0.8);
      b.box('bronze', 0, 0.255, 1.04, 5.9, 0.035, 0.035);

      // Two tiled wings carry a true pointed arch, its intrados left open.
      const a = 1.45, y0 = 1.15, h = 1.95;
      const c = (h * h - a * a) / (2 * a), R = c + a;
      const th = Math.acos(c / R), N = 14, band = 0.17;
      for (const s of [-1, 1]) {
        const x = s * 2.32;
        b.box('#16474d', x, 0.25, 0.45, 1.48, 0.55, 0.46);
        b.box('#e7d5b3', x, 0.8, 0.45, 1.48, 2.38, 0.42);
        b.box(deep, x, 0.98, 0.665, 1.14, 2.0, 0.032);
        for (let i = 0; i < 3; i++) for (let j = 0; j < 5; j++) {
          const u = x + (i - 1) * 0.32, y = 1.25 + j * 0.37;
          const col = (i + j) % 3 === 0 ? gold : (i + j) % 2 ? tile : '#f0dfbd';
          b.quad(col, [u, y + 0.15, 0.688], [u + 0.13, y, 0.688],
            [u, y - 0.15, 0.688], [u - 0.13, y, 0.688]);
          if ((i + j) % 3 === 0)
            b.quad(brickRed, [u, y + 0.06, 0.691], [u + 0.052, y, 0.691],
              [u, y - 0.06, 0.691], [u - 0.052, y, 0.691]);
        }
        // Brass frame around the tile panel and a tiled skirt on the base.
        for (const y of [0.96, 3.0])
          b.box('bronze', x, y, 0.69, 1.18, 0.035, 0.04);
        for (const d of [-1, 1])
          b.box('bronze', x + d * 0.59, 0.98, 0.69, 0.035, 2.04, 0.04);
        for (let i = 0; i < 4; i++)
          b.quad(i % 2 ? tile : ivory, [x - 0.56 + i * 0.28, 0.72, 0.685],
            [x - 0.28 + i * 0.28, 0.72, 0.685], [x - 0.28 + i * 0.28, 0.42, 0.685],
            [x - 0.56 + i * 0.28, 0.42, 0.685]);
        b.box('#d6c3a1', x, 3.16, 0.46, 1.58, 0.12, 0.56);
        // Stone corbel receiving each springing point.
        b.box('#d6c3a1', s * 1.5, 1.04, 0.56, 0.36, 0.15, 0.52);
        b.box('bronze', s * 1.5, 1.19, 0.6, 0.3, 0.035, 0.42);
      }

      // Pointed arch: inner and outer circle arcs swept as a tiled ribbon.
      for (const s of [-1, 1]) {
        for (let i = 0; i < N; i++) {
          const t0 = i * th / N, t1 = (i + 1) * th / N;
          const x00 = s * (c - R * cos(t0)), y00 = y0 + R * sin(t0);
          const x01 = s * (c - R * cos(t1)), y01 = y0 + R * sin(t1);
          const Ro = R + band;
          const xo0 = s * (c - Ro * cos(t0)), yo0 = y0 + Ro * sin(t0);
          const xo1 = s * (c - Ro * cos(t1)), yo1 = y0 + Ro * sin(t1);
          b.quad(i % 2 ? 'faience' : deep, [x00, y00, 0.665], [x01, y01, 0.665],
            [xo1, yo1, 0.665], [xo0, yo0, 0.665]);
          b.quad(i % 3 ? tile : gold, [x00, y00, 0.672], [x01, y01, 0.672],
            [x00 + 0.045 * s, y00 + 0.06, 0.672], [x00 + 0.045 * s, y00 + 0.01, 0.672]);
          // Outer bronze edge closes the ribbon.
          b.quad('bronze', [xo0, yo0, 0.665], [xo1, yo1, 0.665],
            [xo1, yo1, 0.6], [xo0, yo0, 0.6]);
        }
        // Gilded inner bead along the arch opening.
        for (let i = 0; i < N; i++) {
          const t0 = i * th / N, t1 = (i + 1) * th / N;
          const x00 = s * (c - (R + 0.012) * cos(t0)), y00 = y0 + (R + 0.012) * sin(t0);
          const x01 = s * (c - (R + 0.012) * cos(t1)), y01 = y0 + (R + 0.012) * sin(t1);
          b.rod('goldLight', [x00, y00, 0.675], [x01, y01, 0.675], 0.024, 0.024, 4);
        }
      }

      // Top beam, gold line and small central finial.
      b.box('#d6c3a1', 0, 3.18, 0.46, 6.24, 0.18, 0.6);
      b.box('bronze', 0, 3.16, 0.77, 6.1, 0.04, 0.04);
      b.box('goldLight', 0, 3.14, 0.74, 5.86, 0.025, 0.025);
      b.box('bronze', 0, 3.36, 0.46, 0.32, 0.13, 0.32);
      b.rod('#e0b15a', [0, 3.49, 0.46], [0, 3.62, 0.46], 0.085, 0.02, 8);

      // Hanging bilingual board inside the arch.
      b.box('#103a40', 0, 1.75, 0.70, 2.2, 0.62, 0.07);
      b.sign(0, 2.06, 0.74, 2.14, 0.56, 'حافظ شیراز', 'HAFEZ SHIRAZ', '#13474d', '#f7dfa4');
      for (const s of [-1, 1]) {
        b.rod('bronze', [s * 0.86, 2.36, 0.70], [s * 0.86, 3.18, 0.70], 0.024, 0.024, 5);
        b.rod('bronze', [s * 1.08, 3.18, 0.68], [s * 1.08, 3.44, 0.68], 0.022, 0.022, 5);
      }

      // Central serving counter with a glazed tile front and brass lip.
      b.box('#113f45', 0, 0.1, 1.38, 3.12, 0.64, 0.66);
      for (let i = 0; i < 10; i++) for (let j = 0; j < 2; j++) {
        const u = -1.35 + i * 0.3, y = 0.22 + j * 0.25;
        const col = (i + j * 2) % 4;
        const face = [tile, '#1c6f83', '#ead7b1', deep][col];
        b.quad(face, [u - 0.15, y + 0.24, 1.712], [u + 0.15, y + 0.24, 1.712],
          [u + 0.15, y, 1.712], [u - 0.15, y, 1.712]);
        b.quad(col % 2 ? gold : ivory, [u, y + 0.12, 1.716], [u + 0.085, y + 0.12, 1.716],
          [u + 0.085, y + 0.04, 1.716], [u - 0.085, y + 0.04, 1.716]);
      }
      b.box('porcelain', 0, 0.74, 1.38, 3.24, 0.08, 0.76);
      b.box('bronze', 0, 0.72, 1.765, 3.26, 0.035, 0.04);
      b.sign(0, 0.47, 1.735, 1.78, 0.44, 'کلم پلو شیرازی', 'SHIRAZI KALAM POLO', '#f2e4c4', '#173f44');

      // Copper platter of kalam polo: rice mound, saffron top, meatballs, greens.
      b.disc('bronze', -0.48, 1.38, 0.82, 0.42, 0.42, 0.045, 14);
      b.disc('#8d5b37', -0.48, 1.38, 0.865, 0.34, 0.34, 0.015, 12);
      b.lathe('#f0dcb0', -0.48, 1.38, 0.88,
        [[0.33, 0], [0.3, 0.06], [0.2, 0.15], [0.09, 0.22], [0, 0.25]], 12);
      b.lathe('honey', -0.48, 1.38, 1.08, [[0.13, 0], [0.1, 0.045], [0, 0.075]], 9);
      for (const [u, v, y] of [[-0.66, 1.29, 0.97], [-0.36, 1.3, 0.98], [-0.54, 1.5, 1.0]])
        b.ball('#875a39', u, y, v, 0.072, 0.062, 0.072, 6);
      for (let i = 0; i < 5; i++) {
        const u = -0.74 + i * 0.12, v = 1.45 + (i % 2) * 0.08;
        b.quad(i % 2 ? '#4d8b56' : '#6fa35d', [u, 0.93, v], [u + 0.12, 0.98, v + 0.04],
          [u + 0.25, 0.95, v - 0.04], [u + 0.12, 0.9, v]);
      }
      // Two glasses of pomegranate juice with straws.
      for (const [u, v] of [[0.08, 1.3], [0.29, 1.44]]) {
        b.lathe('#cbdad4', u, v, 0.82, [[0.05, 0], [0.07, 0.04], [0.085, 0.24]], 8);
        b.lathe('#8f1f2b', u, v, 0.83, [[0.046, 0], [0.062, 0.04], [0.074, 0.17]], 8);
        b.rod('goldLight', [u + 0.015, 0.95, v], [u + 0.075, 1.18, v + 0.02], 0.011, 0.011, 4);
      }
      b.lathe('#b32833', 0.7, 1.33, 0.82, [[0.075, 0], [0.1, 0.055], [0.07, 0.12], [0.025, 0.15]], 7);
      b.rod('bronze', [0.7, 0.97, 1.33], [0.7, 1.01, 1.33], 0.045, 0.015, 5);

      // Left: tiled pedestal carrying a sliced copper-red pomegranate.
      b.box('slate', -2.48, -0.06, 1.28, 0.88, 0.22, 0.86);
      b.box('faience', -2.48, 0.16, 1.28, 0.74, 0.56, 0.72);
      b.box('porcelain', -2.48, 0.72, 1.28, 0.9, 0.1, 0.86);
      b.sign(-2.48, 0.47, 1.65, 0.76, 0.22, 'آب انار تازه', 'FRESH POMEGRANATE', '#f1dfb8', '#7e1d29');
      for (const y of [0.18, 0.7])
        b.box('bronze', -2.48, y, 1.65, 0.76, 0.03, 0.04);
      b.ball('#b32833', -2.48, 1.3, 1.26, 0.42, 0.46, 0.42, 10);
      b.rod('ivory', [-2.48, 1.3, 1.66], [-2.48, 1.3, 1.72], 0.3, 0.3, 12);
      b.rod('#7e1d29', [-2.48, 1.3, 1.72], [-2.48, 1.3, 1.745], 0.252, 0.252, 12);
      const seeds = [[0, 0], [0.125, 0], [-0.125, 0], [0, 0.125], [0, -0.125],
        [0.09, 0.09], [0.09, -0.09], [-0.09, 0.09], [-0.09, -0.09],
        [0.165, 0.04], [-0.165, 0.04], [0.04, 0.165], [-0.04, -0.165]];
      for (let i = 0; i < seeds.length; i++) {
        const [du, dy] = seeds[i];
        b.rod(i % 3 ? '#de4652' : '#f17c82', [-2.48 + du, 1.3 + dy, 1.738],
          [-2.48 + du, 1.3 + dy, 1.765], 0.031, 0.026, 5);
      }
      // Bronze calyx and five splayed sepals at the crown.
      b.lathe('bronze', -2.48, 1.26, 1.68, [[0.17, 0], [0.14, 0.07], [0.06, 0.11]], 8);
      for (let i = 0; i < 5; i++) {
        const t = i * PI * 2 / 5 + 0.3;
        b.rod('bronze', [-2.48, 1.79, 1.26],
          [-2.48 + 0.2 * cos(t), 1.94, 1.26 + 0.2 * sin(t)], 0.032, 0.012, 5);
      }
      // Fresh pomegranates resting on the counter corner.
      b.lathe('#b32833', -1.22, 1.36, 0.82, [[0.075, 0], [0.1, 0.055], [0.07, 0.12], [0.025, 0.15]], 7);
      b.rod('bronze', [-1.22, 0.97, 1.36], [-1.22, 1.01, 1.36], 0.045, 0.015, 5);
      b.lathe('#9d2530', -1.31, 1.52, 0.82, [[0.065, 0], [0.09, 0.05], [0.06, 0.11], [0.02, 0.14]], 7);

      // Right: tiled stand with a brass-rimmed bowl of Shirazi faloodeh.
      b.box('slate', 2.48, -0.06, 1.28, 0.96, 0.22, 0.86);
      b.box('faience', 2.48, 0.16, 1.28, 0.9, 0.56, 0.74);
      b.box('porcelain', 2.48, 0.72, 1.28, 0.98, 0.08, 0.84);
      b.sign(2.48, 0.46, 1.655, 0.8, 0.23, 'فالوده شیرازی', 'SHIRAZI FALOODEH', '#f1dfb8', '#154d52');
      for (let i = 0; i < 5; i++) {
        const u = 2.16 + i * 0.16;
        b.quad(i % 2 ? tile : deep, [u, 0.7, 1.655], [u + 0.15, 0.7, 1.655],
          [u + 0.15, 0.22, 1.655], [u, 0.22, 1.655]);
      }
      for (const y of [0.18, 0.7])
        b.box('bronze', 2.48, y, 1.66, 0.94, 0.03, 0.035);
      b.lathe('porcelain', 2.48, 1.28, 0.8, [[0.2, 0], [0.29, 0.06], [0.36, 0.18], [0.39, 0.32]], 12);
      b.lathe(tile, 2.48, 1.28, 0.95, [[0.382, 0], [0.397, 0.055], [0.397, 0.11]], 12);
      b.lathe('#f3e8d2', 2.48, 1.28, 0.93, [[0.33, 0], [0.3, 0.1], [0.18, 0.2], [0, 0.25]], 10);
      for (let i = 0; i < 4; i++) {
        const t = i * 1.57 + 0.4;
        b.rod('#c52d4a', [2.48 + 0.02 * cos(t), 1.17, 1.28 + 0.02 * sin(t)],
          [2.48 + 0.2 * cos(t + 0.6), 1.11, 1.28 + 0.2 * sin(t + 0.6)], 0.022, 0.009, 4);
      }
      b.disc('#f1c94d', 2.37, 1.39, 1.12, 0.085, 0.085, 0.02, 8);
      b.rod('bronze', [2.62, 1.14, 1.07], [2.82, 1.42, 0.99], 0.016, 0.014, 5);
      b.rod('bronze', [2.49, 1.26, 1.5], [2.7, 1.55, 1.58], 0.016, 0.014, 5);
      b.lathe('#c6d8d3', 2.79, 1.52, 0.78, [[0.055, 0], [0.07, 0.04], [0.04, 0.08], [0.035, 0.22],
        [0.02, 0.29], [0.02, 0.34]], 7);
      b.disc('bronze', 2.79, 1.52, 1.12, 0.035, 0.035, 0.055, 6);
    },
  },
  {
    // East wall (6 m, 20 m high) near Bank Pasargad (8594 m, 17E).
    frame: '18E',
    pin: ['Valiasr · Pasargad Winged Bull', 'ولیعصر · گاو بالدار پاسارگاد', 'landmark',
      'Achaemenid-inspired lamassu and a winged sun carved into the bank façade',
      'Bank Pasargad lamassu winged bull Achaemenid winged sun بانک پاسارگاد گاو بالدار هخامنشی'],
    eye: [-9.5, 23], aim: [0, 4.5], pitch: 0.19,
    solids: [[0, 0.55, 5.96, 1.08]],
    draw(b) {
      const stone = '#d8c4a0', shade = '#ad9470', light = '#ead8b4';
      const teal = '#10505c', lapis = '#144d67', gold = '#e3b45d', bronze = '#9a6d38';

      // Main limestone slab, dark plinth and upper entablature.
      b.box(stone, 0, -0.1, 0.25, 5.72, 19.0, 0.44);
      b.box('#263a40', 0, -0.1, 0.55, 5.96, 0.68, 1.06);
      b.box(light, 0, 0.58, 0.52, 5.92, 0.14, 0.98);
      b.box('#263a40', 0, 18.28, 0.62, 5.94, 0.64, 1.22);
      b.box(light, 0, 18.9, 0.66, 5.96, 0.16, 1.3);
      // Stepped Achaemenid merlons along the parapet, kept under 20 m.
      for (let i = -2; i <= 2; i++) {
        const x = i * 1.12;
        b.box(stone, x, 19.06, 0.62, 0.72, 0.14, 0.54);
        b.box(light, x, 19.2, 0.62, 0.44, 0.28, 0.54);
        b.box(bronze, x, 19.48, 0.64, 0.5, 0.04, 0.6);
      }

      // Side pilasters with flutes and stepped capitals.
      for (const s of [-1, 1]) {
        const x = s * 2.67;
        b.box(stone, x, 0.72, 0.44, 0.48, 18.18, 0.78);
        b.box(light, x, 0.72, 0.5, 0.58, 0.54, 0.9);
        b.box(light, x, 17.82, 0.5, 0.64, 0.48, 0.94);
        b.box(bronze, x, 18.3, 0.52, 0.66, 0.08, 0.98);
        for (const d of [-0.14, 0, 0.14])
          b.box(shade, x + d, 1.3, 0.84, 0.036, 16.46, 0.035);
        b.box('goldLight', x, 1.3, 0.82, 0.025, 16.46, 0.025);
      }

      // Deep glazed tile field with a mosaic grid.
      b.box(teal, 0, 0.72, 0.57, 4.92, 17.56, 0.2);
      const tiles = ['#0f4f5d', '#145d69', '#0e4757', '#18656d'];
      for (let i = 0; i < 10; i++) for (let j = 0; j < 20; j++) {
        const u = -2.235 + i * 0.497, y = 0.82 + j * 0.858;
        b.quad(tiles[(i * 3 + j * 5) % 4], [u, y, 0.673], [u + 0.475, y, 0.673],
          [u + 0.475, y + 0.835, 0.673], [u, y + 0.835, 0.673]);
        if ((i + j * 2) % 9 === 0)
          b.quad(gold, [u + 0.19, y + 0.32, 0.677], [u + 0.285, y + 0.42, 0.677],
            [u + 0.19, y + 0.52, 0.677], [u + 0.095, y + 0.42, 0.677]);
      }

      // Street-level bronze double door, stone portal and small canopy cornice.
      b.box('#193038', 0, 0.74, 0.78, 1.98, 2.5, 0.16);
      for (const s of [-1, 1]) {
        const x = s * 1.13;
        b.box(light, x, 0.72, 0.84, 0.3, 2.6, 0.44);
        b.box(stone, x, 0.74, 0.95, 0.2, 1.66, 0.24);
        for (let j = 0; j < 3; j++) for (let k = 0; k < 2; k++) {
          const u = s * (0.25 + k * 0.46), y = 0.96 + j * 0.63;
          b.box((j + k) % 2 ? '#7f6038' : '#5d4629', u, y, 0.875, 0.36, 0.46, 0.07);
          b.box(bronze, u, y + 0.07, 0.915, 0.24, 0.32, 0.03);
          b.box('#3f301d', u, y + 0.18, 0.94, 0.12, 0.1, 0.02);
        }
        // Brass pull handles and back plates.
        b.box(bronze, s * 0.16, 1.33, 0.91, 0.19, 0.54, 0.035);
        b.rod('#e0b15a', [s * 0.2, 1.38, 0.97], [s * 0.2, 1.82, 0.97], 0.032, 0.032, 6);
        b.rod('#e0b15a', [s * 0.2, 1.38, 0.94], [s * 0.2, 1.38, 0.99], 0.025, 0.025, 5);
        b.rod('#e0b15a', [s * 0.2, 1.82, 0.94], [s * 0.2, 1.82, 0.99], 0.025, 0.025, 5);
      }
      b.box(light, 0, 3.22, 0.9, 2.9, 0.16, 0.72);
      b.box(stone, 0, 3.38, 0.88, 2.76, 0.12, 0.58);
      for (let i = 0; i < 4; i++)
        b.box(i % 2 ? 'goldLight' : '#7fb1ae', -0.72 + i * 0.48, 2.96, 0.885, 0.4, 0.28, 0.06);
      b.rod('#e0b15a', [0, 3.1, 0.9], [0, 3.1, 0.96], 0.13, 0.11, 8);
      b.rod(bronze, [0, 3.1, 0.96], [0, 3.1, 0.99], 0.065, 0.045, 8);

      // Small projecting branch plaque over the portal and main sign above.
      b.box('#163f45', 0, 3.6, 0.98, 1.84, 0.48, 0.6);
      b.box(bronze, 0, 3.6, 1.27, 1.9, 0.05, 0.04);
      b.sign(0, 3.84, 1.29, 1.72, 0.44, 'شعبهٔ ولیعصر', 'VALIASR BRANCH', '#2c4140', '#f3dca8');
      b.box('#164b54', 0, 4.14, 0.84, 4.64, 1.04, 0.26);
      b.sign(0, 4.66, 0.985, 4.2, 0.98, 'بانک پاسارگاد', 'BANK PASARGAD', '#0e4650', '#f6d694');
      b.box('goldLight', 0, 5.19, 0.9, 4.4, 0.035, 0.035);

      // Two small brass-framed lanterns flank the portal.
      for (const s of [-1, 1]) {
        const x = s * 1.62;
        b.box(bronze, x, 2.34, 0.72, 0.22, 0.54, 0.14);
        b.box('goldLight', x, 2.41, 0.8, 0.13, 0.4, 0.035);
        b.box(bronze, x, 2.84, 0.76, 0.28, 0.05, 0.2);
      }

      // Lotus rosette frieze below the reliefs.
      for (let i = -2; i <= 2; i++) {
        const x = i * 1.02;
        b.rod(i % 2 ? gold : light, [x, 5.46, 0.67], [x, 5.46, 0.81], 0.175, 0.16, 8);
        b.rod(teal, [x, 5.46, 0.81], [x, 5.46, 0.85], 0.075, 0.055, 8);
        for (let k = 0; k < 8; k++) {
          const t = k * PI / 4;
          b.rod(bronze, [x + 0.11 * cos(t), 5.46 + 0.11 * sin(t), 0.82],
            [x + 0.165 * cos(t), 5.46 + 0.165 * sin(t), 0.82], 0.022, 0.014, 4);
        }
      }

      // Pair of lamassu panels facing inward toward the entrance axis.
      for (const s of [-1, 1]) {
        const x0 = s * 1.55;
        b.box('#0b3947', x0, 6.05, 0.75, 1.86, 6.0, 0.16);
        for (const y of [6.05, 11.95])
          b.box(gold, x0, y, 0.84, 1.94, 0.085, 0.1);
        for (const d of [-1, 1])
          b.box(gold, x0 + d * 0.9, 6.05, 0.84, 0.085, 5.99, 0.1);
        // Halo behind the human head.
        b.rod(gold, [x0 + s * -0.68, 10.04, 0.83], [x0 + s * -0.68, 10.04, 0.96], 0.38, 0.38, 12);
        // Four legs, two pairs, with bronze hooves.
        for (const a0 of [0.54, 0.27, -0.38, -0.11]) {
          b.box(light, x0 + s * a0, 6.25, 1.02, 0.22, 1.5, 0.34);
          b.box(bronze, x0 + s * a0, 6.25, 1.04, 0.27, 0.17, 0.39);
          b.box(shade, x0 + s * a0, 6.9, 1.2, 0.14, 0.68, 0.035);
        }
        // Torso, shoulder and rump blocks.
        b.box(stone, x0, 7.65, 1.04, 1.34, 1.5, 0.48);
        b.box(light, x0 + s * -0.41, 7.85, 1.08, 0.58, 1.52, 0.5);
        b.box(stone, x0 + s * 0.5, 7.8, 1.0, 0.5, 1.2, 0.44);
        b.box('#b79c74', x0, 7.75, 1.29, 1.2, 0.18, 0.035);
        // Tail and tuft.
        b.rod(stone, [x0 + s * 0.68, 9.05, 1.0], [x0 + s * 0.78, 8.15, 1.04], 0.075, 0.06, 6);
        b.rod(stone, [x0 + s * 0.78, 8.15, 1.04], [x0 + s * 0.73, 7.42, 1.08], 0.06, 0.045, 6);
        b.rod(bronze, [x0 + s * 0.73, 7.42, 1.08], [x0 + s * 0.68, 7.16, 1.09], 0.085, 0.025, 6);
        // Three tiers of feathers fan out behind the shoulder, inside the panel.
        for (let k = 0; k < 4; k++) {
          const col = k % 2 ? light : '#d9c49b';
          b.rod(col, [x0 + s * -0.32, 9.08, 0.9],
            [x0 + s * (0.28 + k * 0.18), 11.55 + k * 0.14, 0.88], 0.09, 0.024, 5);
          b.rod(k % 2 ? '#c7a878' : col, [x0 + s * -0.34, 9.18, 0.94],
            [x0 + s * (0.14 + k * 0.19), 11.1 + k * 0.16, 0.92], 0.085, 0.028, 5);
          b.rod('#b89a6f', [x0 + s * -0.36, 9.28, 0.97],
            [x0 + s * (0.02 + k * 0.2), 10.5 + k * 0.14, 0.95], 0.07, 0.03, 5);
        }
        b.rod(bronze, [x0 + s * 0.44, 9.28, 1.2],
          [x0 + s * 0.82, 10.3, 1.12], 0.075, 0.025, 6);
        // Neck, head, nose, beard, eye and horned crown.
        b.box(stone, x0 + s * -0.55, 9.12, 1.02, 0.44, 0.74, 0.46);
        b.box(light, x0 + s * -0.64, 9.62, 1.06, 0.48, 0.62, 0.5);
        b.box(shade, x0 + s * -0.9, 9.83, 1.18, 0.11, 0.2, 0.2);
        b.box(bronze, x0 + s * -0.78, 9.38, 1.19, 0.3, 0.32, 0.26);
        b.box('#a97b3c', x0 + s * -0.78, 9.5, 1.23, 0.24, 0.25, 0.18);
        for (let k = 0; k < 3; k++)
          b.rod(gold, [x0 + s * (-0.8 + k * 0.06), 9.42 + k * 0.08, 1.33],
            [x0 + s * (-0.8 + k * 0.06), 9.72 + k * 0.08, 1.33], 0.038, 0.028, 5);
        b.box('#263238', x0 + s * -0.64, 10.02, 1.29, 0.11, 0.055, 0.04);
        b.box(bronze, x0 + s * -0.64, 10.24, 1.06, 0.56, 0.11, 0.56);
        b.lathe(gold, x0 + s * -0.64, 1.06, 10.35,
          [[0.17, 0], [0.19, 0.1], [0.12, 0.21], [0, 0.29]], 9);
        for (const k of [-1, 1]) {
          b.rod('#e0b15a', [x0 + s * (-0.64 + k * 0.26), 10.35, 1.08],
            [x0 + s * (-0.64 + k * 0.42), 10.56, 1.12], 0.075, 0.035, 6);
          b.rod('#e0b15a', [x0 + s * (-0.64 + k * 0.42), 10.56, 1.12],
            [x0 + s * (-0.64 + k * 0.48), 10.8, 1.08], 0.035, 0.015, 5);
        }
      }
      // Central gold reveal between the lamassu.
      b.box(bronze, 0, 5.7, 0.76, 0.11, 6.2, 0.16);
      b.box('goldLight', 0, 5.85, 0.85, 0.035, 5.9, 0.035);
      // Horizontal divider under the winged sun.
      b.box(gold, 0, 11.82, 0.8, 4.6, 0.12, 0.16);
      for (let i = -5; i <= 5; i++)
        b.quad(i % 2 ? teal : '#0b3947', [i * 0.4, 12.0, 0.88], [i * 0.4 + 0.16, 11.88, 0.88],
          [i * 0.4, 11.76, 0.88], [i * 0.4 - 0.16, 11.88, 0.88]);

      // Winged sun disc with three tiers of feathers, rays and three streamers.
      b.rod(gold, [0, 14.28, 0.67], [0, 14.28, 1.06], 0.68, 0.68, 16);
      b.rod('#f3d492', [0, 14.28, 1.06], [0, 14.28, 1.1], 0.46, 0.46, 14);
      b.rod(bronze, [0, 14.28, 1.1], [0, 14.28, 1.2], 0.2, 0.12, 10);
      for (let i = 0; i < 13; i++) {
        const t = i * PI / 12;
        b.rod(bronze, [0.69 * cos(t), 14.28 + 0.69 * sin(t), 0.78],
          [0.96 * cos(t), 14.28 + 0.96 * sin(t), 0.73], 0.046, 0.018, 4);
      }
      for (const s of [-1, 1]) {
        for (let k = 0; k < 4; k++) {
          b.rod(k % 2 ? light : '#d9c49b', [s * 0.56, 14.5, 0.92],
            [s * (1.0 + k * 0.33), 15.5 + k * 0.07, 0.77], 0.09, 0.024, 5);
          b.rod(k % 2 ? gold : '#c8a068', [s * 0.56, 14.28, 0.94],
            [s * (1.05 + k * 0.34), 14.68 + k * 0.07, 0.78], 0.085, 0.026, 5);
          b.rod(k % 2 ? '#cfb082' : light, [s * 0.55, 14.04, 0.93],
            [s * (0.98 + k * 0.33), 13.93 - k * 0.13, 0.78], 0.085, 0.026, 5);
          b.rod(gold, [s * 0.5, 14.42, 0.98],
            [s * (0.84 + k * 0.2), 14.68 + k * 0.04, 0.93], 0.065, 0.02, 5);
        }
        // Wing shoulder bosses.
        b.rod(gold, [s * 0.56, 14.5, 0.9], [s * 0.56, 14.5, 1.0], 0.19, 0.15, 9);
        b.rod(bronze, [s * 0.56, 14.5, 1.0], [s * 0.56, 14.5, 1.06], 0.085, 0.055, 8);
      }
      for (const [x, len] of [[-0.25, 1.35], [0, 1.62], [0.25, 1.35]]) {
        b.rod(gold, [x, 13.62, 0.87], [x * 1.35, 13.62 - len, 0.78], 0.09, 0.025, 5);
        b.rod(bronze, [x * 1.35, 13.62 - len, 0.78], [x * 1.42, 13.5 - len, 0.78], 0.09, 0.022, 6);
      }

      // Upper tile frieze and lotus row under the cornice.
      for (let i = 0; i < 16; i++) {
        const u = -2.32 + i * 0.31;
        b.quad(i % 3 === 0 ? gold : i % 2 ? lapis : '#1d6a70', [u, 16.4, 0.675],
          [u + 0.28, 16.4, 0.675], [u + 0.28, 16.86, 0.675], [u, 16.86, 0.675]);
        b.quad(i % 2 ? '#e8d3a6' : bronze, [u + 0.14, 16.8, 0.68], [u + 0.24, 16.63, 0.68],
          [u + 0.14, 16.46, 0.68], [u + 0.04, 16.63, 0.68]);
      }
      for (let i = -2; i <= 2; i++) {
        const x = i * 1.0;
        b.rod(gold, [x, 17.5, 0.67], [x, 17.5, 0.8], 0.2, 0.18, 9);
        b.rod(teal, [x, 17.5, 0.8], [x, 17.5, 0.84], 0.09, 0.065, 8);
        b.rod(light, [x, 17.5, 0.84], [x, 17.5, 0.865], 0.035, 0.025, 6);
      }
    },
  },
  {
    // East tower wall at Borj-e Sayeh (8765 m, 37E).
    frame: '18I',
    pin: ['Valiasr · Sayeh Tower', 'ولیعصر · برج سایه', 'landmark',
      'Bronze fins trace a diagonal shadow beneath a sun-and-eclipse crown',
      'Sayeh Tower Borj Sayer shadow high-rise برج سایه ساختمان ولیعصر'],
    eye: [0.5, 30], aim: [0, 5], pitch: 0.47,
    solids: [[0, 0.65, 9.86, 1.3], [-2.58, 4.2, 0.36, 0.36], [2.58, 4.2, 0.36, 0.36]],
    draw(b) {
      const stone = '#d7cdbc', joint = '#b9ab96', dark = '#273238';
      const bronze = '#b48c55', lightBronze = '#c39b60', glass = '#173b49';

      // Tower backing slab; the crown ends at 58 m, under the 60 m wall limit.
      b.box(stone, 0, -0.1, 0.28, 9.7, 55.6, 0.5);
      // Podium plinth.
      b.box('slate', 0, -0.1, 0.65, 9.86, 0.45, 1.3);
      // Podium side piers with recessed joints and vertical sconces.
      for (const s of [-1, 1]) {
        const x = s * 3.72;
        b.box('#c7b9a3', x, 0.35, 0.56, 1.72, 6.45, 0.96);
        for (const d of [-0.48, 0, 0.48])
          b.box('#9b8a73', x + d, 0.72, 1.01, 0.07, 5.75, 0.035);
        b.box('#2c3437', x, 2.1, 1.0, 0.16, 1.05, 0.08);
        b.box('goldLight', x, 2.2, 1.055, 0.055, 0.85, 0.035);
        b.box('bronze', x, 6.48, 0.58, 1.8, 0.32, 1.08);
      }
      // Entrance glass, warm lobby panels, bronze frames and double doors.
      b.box(glass, 0, 0.35, 0.58, 4.35, 2.5, 0.16);
      for (const s of [-1, 1]) {
        b.box('#d1a45a', s * 1.63, 0.52, 0.73, 0.96, 3.05, 0.06);
        b.box('#8a6636', s * 1.63, 1.88, 0.78, 0.99, 0.08, 0.06);
        b.box('#8a6636', s * 1.63, 0.52, 0.78, 0.07, 3.05, 0.07);
        b.box('#173b49', s * 1.63, 1.98, 0.77, 0.82, 1.46, 0.035);
      }
      // Door leaves and transom, bronze surround behind the glazed panels.
      for (const s of [-1, 1]) {
        b.box('#244956', s * 0.49, 0.35, 0.77, 0.9, 2.49, 0.14);
        b.box('#a27a45', s * 0.49, 0.35, 0.8, 0.96, 2.55, 0.05);
        b.box('#244956', s * 0.49, 0.39, 0.86, 0.8, 2.45, 0.08);
        b.rod('bronze', [s * 0.23, 1.28, 0.94], [s * 0.23, 1.86, 0.94], 0.035, 0.035, 6);
        b.rod('bronze', [s * 0.23, 1.28, 0.88], [s * 0.23, 1.28, 0.95], 0.025, 0.025, 5);
        b.rod('bronze', [s * 0.23, 1.86, 0.88], [s * 0.23, 1.86, 0.95], 0.025, 0.025, 5);
      }
      for (const u of [-2.16, -1.34, -0.69, 0, 0.69, 1.34, 2.16])
        b.box('bronze', u, 0.35, 0.83, 0.075, 3.47, 0.13);
      for (const y of [0.35, 2.84, 3.35])
        b.box('bronze', 0, y, 0.83, 4.38, 0.08, 0.13);
      // Shallow stone sign frieze above the doors.
      b.box('#b7a68f', 0, 3.85, 0.66, 4.9, 2.4, 0.26);

      // Projecting entrance canopy with warm soffit and two slender columns.
      b.box('#333b3e', 0, 3.82, 2.55, 5.8, 0.22, 4.2);
      b.box('bronze', 0, 3.82, 4.68, 5.86, 0.3, 0.1);
      b.box('goldLight', 0, 3.79, 2.2, 4.78, 0.045, 0.12);
      for (let i = -2; i <= 2; i++)
        b.box('#5d503d', i * 1.1, 3.78, 2.55, 0.075, 0.07, 4.05);
      for (const s of [-1, 1]) {
        const x = s * 2.58;
        b.box('steel', x, 0.12, 4.2, 0.18, 3.7, 0.18);
        b.box('slate', x, 0, 4.2, 0.34, 0.12, 0.34);
        b.box('bronze', x, 3.66, 4.2, 0.3, 0.14, 0.3);
        b.rod('steel', [x, 3.3, 4.2], [x + s * -0.9, 3.78, 2.3], 0.055, 0.055, 5);
      }
      // Main tower name board and entrance plaque on the canopy edge.
      b.box('#1b2a31', 0, 5.2, 0.96, 4.55, 1.0, 0.24);
      b.sign(0, 5.7, 1.09, 4.05, 0.94, 'برج سایه', 'SAYEH TOWER', '#182930', '#f2d9a0');
      b.box('goldLight', 0, 5.17, 1.02, 4.42, 0.035, 0.035);
      b.sign(0, 3.97, 4.74, 1.2, 0.28, 'ورودی اصلی', 'MAIN ENTRANCE', '#8d6d3f', '#fff4dc');
      b.rod('bronze', [0, 6.45, 0.56], [0, 6.45, 1.02], 0.2, 0.18, 12);
      b.rod('#e0b15a', [0, 6.45, 1.02], [0, 6.45, 1.07], 0.1, 0.07, 10);

      // Central glazed strip with bronze mullion and floor bars.
      b.box('#1d4554', 0, 7.9, 0.64, 1.12, 38.85, 0.12);
      b.box('bronze', 0, 7.9, 0.72, 0.07, 38.85, 0.07);
      for (let j = 0; j < 10; j++) {
        const y = 7.9 + j * 4.3;
        b.box('bronze', 0, y, 0.72, 1.12, 0.11, 0.085);
        if (j % 3 === 1) {
          b.box('#cfa75f', -0.27, y + 1.1, 0.715, 0.42, 1.65, 0.035);
          b.box('#cfa75f', 0.27, y + 1.1, 0.715, 0.42, 1.65, 0.035);
        }
      }
      // Horizontal banding behind the fins.
      for (let j = 0; j < 7; j++)
        b.box('#bfb19d', 0, 12.55 + j * 5.55, 0.58, 9.05, 0.16, 0.2);

      // Rhythmic bronze fins split into bands: a diagonal shadow runs across.
      for (const s of [-1, 1]) for (let i = 0; i < 6; i++) {
        const u = s * (0.95 + i * 0.62);
        for (let j = 0; j < 7; j++) {
          const d = 0.72 + 0.32 * ((i * 2 + j) % 3);
          const diag = (i + 0.9 * j + (s < 0 ? 3 : 0)) % 7;
          const key = diag < 2.1 ? dark : (i + j) % 2 ? bronze : lightBronze;
          b.box(key, u, 7.9 + j * 5.55, 0.54 + d / 2, 0.19, 5.55, d);
        }
        // Bronze shoe and top cap for each fin column.
        b.box('bronze', u, 7.68, 0.98, 0.27, 0.22, 1.05);
        b.box('bronze', u, 46.75, 0.98, 0.27, 0.22, 1.05);
      }

      // Corner piers and their bronze bands.
      for (const s of [-1, 1]) {
        const x = s * 4.58;
        b.box(stone, x, 0, 0.54, 0.5, 55.45, 0.92);
        b.box(joint, x, 1.2, 1.01, 0.055, 53.4, 0.035);
        for (let j = 0; j < 6; j++)
          b.box('bronze', x, 7.6 + j * 8.0, 0.58, 0.57, 0.16, 1.0);
      }

      // Eclipse crown: dark disc, offset gold ring and pale inner disc.
      b.rod(dark, [0, 51.7, 0.54], [0, 51.7, 1.22], 2.35, 2.35, 28);
      b.rod('#e2b45f', [0.55, 51.95, 1.2], [0.55, 51.95, 1.5], 1.9, 1.9, 26);
      b.rod(stone, [0.78, 52.03, 1.5], [0.78, 52.03, 1.62], 1.55, 1.55, 24);
      b.rod('bronze', [0.78, 52.03, 1.62], [0.78, 52.03, 1.72], 0.28, 0.2, 12);
      for (let i = 0; i < 12; i++) {
        const t = i * PI / 6;
        b.box('bronze', 0.78 + 1.36 * cos(t), 52.03 + 1.36 * sin(t) - 0.035,
          1.64, 0.12, 0.07, 0.035);
      }
      // Flat cornice, stepped parapet and five slim crown finials.
      b.box(stone, 0, 55.3, 0.58, 9.78, 0.34, 1.14);
      b.box('bronze', 0, 55.64, 0.62, 9.72, 0.12, 1.1);
      b.box('#cfc3b0', 0, 55.76, 0.56, 5.2, 0.72, 0.82);
      for (const s of [-1, 1]) {
        b.box('#cfc3b0', s * 3.65, 55.76, 0.56, 1.95, 0.4, 0.82);
        b.box('bronze', s * 3.65, 56.16, 0.58, 2.0, 0.055, 0.86);
      }
      for (let i = 0; i < 5; i++) {
        const x = (i - 2) * 2.05;
        const h = i === 2 ? 2.5 : 2.0;
        b.box(i % 2 ? stone : '#c4b6a2', x, 55.76, 0.62, 0.18, h, 0.56);
        b.box('goldLight', x, 55.76 + h, 0.65, 0.23, 0.16, 0.6);
        b.box('bronze', x, 56.5, 0.62, 0.21, 0.07, 0.6);
      }
    },
  },
  {
    // East open bay below Tehran Cafe (8784 m, 23E) and Cafe Plus (8861 m, 31E).
    frame: '18J',
    pin: ['Valiasr · Tehran Cafe', 'ولیعصر · کافه طهران', 'cafe',
      'Espresso, Persian tea and sweets in a tiled pocket kiosk',
      'Tehran Cafe coffee Persian tea کافه طهران قهوه چای شیرینی'],
    eye: [1.4, 5.4], aim: [0, 1.3], pitch: 0.04,
    solids: [[0, 0.98, 6.5, 1.76]],
    draw(b) {
      const teal = '#143c42', deep = '#10353b', cream = '#efe1c6';
      const gold = '#d9aa57', wood = '#6b452f', terra = '#a64a35', bronze = '#9a6d38';

      // Base slab and rear pavilion wall.
      b.box('slate', 0, -0.08, 0.98, 6.5, 0.25, 1.72);
      b.box(teal, 0, 0.14, 0.36, 5.9, 2.42, 0.28);
      b.box('bronze', 0, 2.52, 0.37, 5.94, 0.045, 0.31);

      // Central tiled back-bar niche with three timber shelves.
      b.box(cream, 0, 0.82, 0.505, 2.88, 1.68, 0.025);
      for (const s of [-1, 1]) {
        b.box('faience', s * 1.46, 0.86, 0.52, 0.12, 1.6, 0.06);
        b.box('bronze', s * 1.53, 0.84, 0.53, 0.03, 1.64, 0.075);
      }
      for (let i = 0; i < 9; i++)
        b.quad(i % 2 ? 'faience' : '#1c7d82', [-1.38 + i * 0.307, 2.51, 0.526],
          [-1.38 + (i + 1) * 0.307, 2.51, 0.526], [-1.38 + (i + 1) * 0.307, 2.38, 0.526],
          [-1.38 + i * 0.307, 2.38, 0.526]);
      for (let j = 0; j < 3; j++) {
        const y = 1.2 + j * 0.42;
        b.box(wood, 0, y, 0.63, 2.76, 0.065, 0.25);
        b.box('bronze', 0, y + 0.012, 0.762, 2.78, 0.035, 0.03);
        // Small tile diamonds behind the shelves.
        for (let i = 0; i < 5; i++)
          b.quad((i + j) % 2 ? '#1d7b80' : '#8a3a33', [-1.0 + i * 0.5, y + 0.32, 0.522],
            [-1.0 + i * 0.5 + 0.1, y + 0.22, 0.522], [-1.0 + i * 0.5, y + 0.12, 0.522],
            [-1.0 + i * 0.5 - 0.1, y + 0.22, 0.522]);
      }
      b.sign(0, 2.42, 0.526, 1.02, 0.24, 'قهوهٔ تازه', 'FRESH COFFEE', '#f2dfbb', '#57301f');

      // Items on the three shelves.
      for (let i = 0; i < 5; i++) {
        const u = -1.05 + i * 0.36, y = 1.265;
        b.disc('porcelain', u, 0.63, y, 0.105, 0.085, 0.018, 8);
        b.lathe('porcelain', u, 0.63, y + 0.018, [[0.036, 0], [0.055, 0.025], [0.062, 0.14]], 7);
        b.lathe('honey', u, 0.63, y + 0.04, [[0.03, 0], [0.048, 0.03], [0.05, 0.095]], 7);
      }
      // Brass teapot on the first shelf.
      b.disc(gold, 1.04, 0.63, 1.265, 0.17, 0.15, 0.025, 10);
      b.lathe(gold, 1.04, 0.63, 1.29, [[0.11, 0], [0.17, 0.08], [0.16, 0.2],
        [0.09, 0.27], [0.05, 0.31], [0.07, 0.36], [0.02, 0.42]], 9);
      b.rod(gold, [1.18, 1.42, 0.63], [1.33, 1.63, 0.63], 0.032, 0.02, 6);
      b.rod(gold, [0.87, 1.38, 0.63], [0.82, 1.58, 0.63], 0.04, 0.04, 6);
      b.rod(gold, [0.82, 1.58, 0.63], [0.91, 1.68, 0.63], 0.035, 0.035, 6);
      // Second shelf: jars of beans, cardamom, sugar and rose petals.
      const jars = [[-1.0, '#4e2a1a'], [-0.55, '#3c2116'], [-0.1, '#6f9b69'], [0.35, '#c07a83']];
      for (let i = 0; i < jars.length; i++) {
        const [u, col] = jars[i], y = 1.685;
        b.lathe('#c4d6d0', u, 0.63, y, [[0.12, 0], [0.14, 0.04], [0.14, 0.2], [0.1, 0.25]], 8);
        b.lathe(col, u, 0.63, y + 0.015, [[0.11, 0], [0.128, 0.04], [0.128, 0.16], [0.09, 0.21]], 8);
        b.disc('bronze', u, 0.63, y + 0.25, 0.105, 0.105, 0.045, 8);
        b.disc('#e0b15a', u, 0.63, y + 0.295, 0.045, 0.045, 0.03, 6);
      }
      b.lathe('porcelain', 0.97, 0.63, 1.75, [[0.11, 0], [0.075, 0.04], [0.08, 0.12],
        [0.11, 0.17], [0.09, 0.22]], 8);
      b.disc('porcelain', 0.97, 0.63, 1.97, 0.1, 0.1, 0.018, 8);
      // Top shelf: copper pots and stacked cups, clear of the small plaque.
      for (const [u, r, h] of [[-1.05, 0.14, 0.24], [-0.73, 0.12, 0.2], [0.88, 0.16, 0.26]]) {
        b.lathe(u < 0 ? 'bronze' : gold, u, 0.64, 2.105, [[r * 0.72, 0], [r, 0.05],
          [r, h], [r * 0.82, h + 0.035], [r * 0.18, h + 0.055], [0, h + 0.12]], 8);
        b.rod('bronze', [u - r - 0.08, 2.18, 0.64], [u - r, 2.18, 0.64], 0.032, 0.032, 5);
      }
      for (let i = 0; i < 3; i++)
        b.disc('porcelain', 0.22, 0.64, 2.105 + i * 0.035, 0.085, 0.085, 0.032, 8);

      // Flanking open display wings, left for tea and right for coffee.
      for (const s of [-1, 1]) {
        const x = s * 2.25;
        b.box(deep, x, 0.17, 0.68, 1.34, 0.82, 0.4);
        b.box('#1d4a50', x, 1.06, 0.545, 1.18, 1.32, 0.03);
        for (const d of [-1, 1])
          b.box('#153c42', x + d * 0.64, 0.99, 0.69, 0.08, 1.48, 0.4);
        b.box('#153c42', x, 2.4, 0.69, 1.38, 0.17, 0.4);
        for (let j = 0; j < 3; j++) {
          const y = 1.34 + j * 0.37;
          b.box(wood, x, y, 0.7, 1.22, 0.055, 0.36);
          b.box('bronze', x, y + 0.005, 0.885, 1.22, 0.03, 0.025);
        }
        // Tiled skirt on the lower wing body.
        for (let i = 0; i < 4; i++) {
          const u = x - 0.48 + i * 0.24;
          b.quad(i % 2 ? 'faience' : '#8a3a33', [u, 0.82, 0.885], [u + 0.23, 0.82, 0.885],
            [u + 0.23, 0.28, 0.885], [u, 0.28, 0.885]);
        }
        b.box('bronze', x, 0.84, 0.89, 1.36, 0.035, 0.03);
        b.box('bronze', x, 0.26, 0.89, 1.36, 0.035, 0.03);
      }
      // Left wing: glasses, brass tray and teapot.
      for (const [u, y] of [[-2.7, 1.4], [-2.43, 1.4], [-2.16, 1.4], [-1.89, 1.4],
        [-2.38, 1.77], [-2.11, 1.77], [-1.84, 1.77], [-2.7, 2.15], [-2.4, 2.15], [-2.1, 2.15], [-1.85, 2.15]]) {
        b.disc('#e0b15a', u, 0.68, y - 0.015, 0.085, 0.075, 0.014, 7);
        b.lathe('porcelain', u, 0.68, y, [[0.035, 0], [0.05, 0.02], [0.058, 0.12]], 6);
        b.lathe('honey', u, 0.68, y + 0.018, [[0.03, 0], [0.044, 0.025], [0.046, 0.08]], 6);
      }
      b.lathe('bronze', -2.78, 0.69, 1.76, [[0.09, 0], [0.15, 0.07], [0.13, 0.18],
        [0.06, 0.25], [0.085, 0.31], [0.025, 0.36]], 8);
      b.rod('bronze', [-2.93, 1.88, 0.69], [-3.03, 2.06, 0.69], 0.028, 0.016, 5);
      b.sign(-2.25, 2.445, 0.895, 1.0, 0.23, 'چای ایرانی', 'PERSIAN TEA', '#f1dfb6', '#57301f');
      // Right wing: coffee jars, hand grinder, folded bags.
      const beans = [[2.68, '#4e2a1a'], [2.38, '#6b3f24'], [3.08, '#382015']];
      for (const [u, col] of beans) {
        b.lathe('#c4d6d0', u, 0.69, 1.4, [[0.11, 0], [0.13, 0.04], [0.13, 0.22], [0.09, 0.27]], 8);
        b.lathe(col, u, 0.69, 1.415, [[0.1, 0], [0.118, 0.04], [0.118, 0.17], [0.08, 0.22]], 8);
        b.disc('bronze', u, 0.69, 1.67, 0.095, 0.095, 0.04, 8);
      }
      // Hand grinder on the middle shelf, kept under the wing header.
      b.box(wood, 2.3, 1.765, 0.69, 0.28, 0.08, 0.24);
      b.box('bronze', 2.3, 1.845, 0.69, 0.22, 0.16, 0.2);
      b.lathe('bronze', 2.3, 0.69, 2.005, [[0.11, 0], [0.145, 0.05], [0.125, 0.11], [0.05, 0.15]], 8);
      b.rod('steel', [2.3, 2.15, 0.69], [2.3, 2.29, 0.69], 0.016, 0.016, 5);
      b.rod('steel', [2.3, 2.27, 0.69], [2.5, 2.29, 0.69], 0.018, 0.026, 5);
      b.rod(wood, [2.5, 2.29, 0.69], [2.5, 2.38, 0.69], 0.038, 0.042, 6);
      for (let i = 0; i < 3; i++) {
        const u = 2.05 + i * 0.3, y = 2.125;
        b.box(i % 2 ? '#8a5a36' : '#6f472a', u, y, 0.69, 0.28, 0.26, 0.24);
        b.box('bronze', u, y + 0.2, 0.815, 0.16, 0.055, 0.02);
        b.quad('#f1dfb6', [u - 0.1, y + 0.17, 0.825], [u + 0.1, y + 0.17, 0.825],
          [u + 0.1, y + 0.04, 0.825], [u - 0.1, y + 0.04, 0.825]);
      }

      // Serving counter: tiled front, porcelain top and brass foot rail.
      b.box('#113f45', 0, 0.17, 1.38, 3.24, 0.79, 0.64);
      for (let i = 0; i < 10; i++) for (let j = 0; j < 2; j++) {
        const u = -1.5 + i * 0.3, y = 0.25 + j * 0.32;
        const col = (i + j * 3) % 4;
        const face = ['faience', '#1c7d82', '#ead7b1', '#8a3a33'][col];
        b.quad(face, [u, y + 0.3, 1.706], [u + 0.3, y + 0.3, 1.706],
          [u + 0.3, y + 0.02, 1.706], [u, y + 0.02, 1.706]);
        b.quad(col % 2 ? gold : cream, [u + 0.15, y + 0.24, 1.71], [u + 0.225, y + 0.16, 1.71],
          [u + 0.15, y + 0.08, 1.71], [u + 0.075, y + 0.16, 1.71]);
      }
      b.box('porcelain', 0, 0.96, 1.38, 3.38, 0.09, 0.74);
      b.box('bronze', 0, 0.955, 1.755, 3.4, 0.045, 0.045);
      b.box('bronze', 0, 0.33, 1.785, 2.95, 0.04, 0.04);
      for (const u of [-1.35, 0, 1.35])
        b.box('bronze', u, 0.33, 1.75, 0.045, 0.045, 0.12);

      // Espresso machine: chrome body, dark fascia, group heads, gauges, cups.
      b.box('steel', -0.55, 1.05, 1.25, 0.82, 0.07, 0.52);
      b.box('#cfd4d0', -0.55, 1.12, 1.25, 0.74, 0.42, 0.44);
      b.box('#1c2a2f', -0.55, 1.15, 1.485, 0.66, 0.36, 0.035);
      b.box('bronze', -0.55, 1.54, 1.25, 0.78, 0.045, 0.48);
      for (const s of [-1, 1]) {
        b.rod(bronze, [-0.55 + s * 0.31, 1.56, 1.25], [-0.55 + s * 0.31, 1.86, 1.25], 0.022, 0.022, 5);
        b.rod('steel', [-0.55 + s * 0.37, 1.5, 1.38], [-0.55 + s * 0.41, 1.25, 1.46], 0.025, 0.018, 5);
        b.rod('#302b28', [-0.55 + s * 0.41, 1.25, 1.46], [-0.55 + s * 0.42, 1.18, 1.48], 0.033, 0.033, 5);
      }
      for (const [u] of [[-0.73], [-0.37]]) {
        b.rod(bronze, [u, 1.33, 1.49], [u, 1.33, 1.61], 0.072, 0.062, 8);
        b.rod('bronze', [u, 1.28, 1.6], [u, 1.2, 1.74], 0.034, 0.028, 6);
        b.rod('#2a2522', [u, 1.2, 1.74], [u, 1.17, 1.8], 0.042, 0.044, 6);
      }
      for (const u of [-0.66, -0.48])
        b.rod('porcelain', [u, 1.46, 1.5], [u, 1.46, 1.53], 0.048, 0.048, 8);
      b.rod(bronze, [-0.55, 1.46, 1.53], [-0.55, 1.46, 1.55], 0.015, 0.015, 5);
      b.rod(bronze, [-0.55, 1.46, 1.53], [-0.54, 1.5, 1.55], 0.011, 0.011, 4);
      for (let i = 0; i < 3; i++) {
        const u = -0.82 + i * 0.27;
        b.lathe('porcelain', u, 1.25, 1.585, [[0.055, 0], [0.075, 0.03], [0.082, 0.09]], 7);
        b.rod('#4d2d1b', [u, 1.67, 1.25], [u, 1.675, 1.25], 0.07, 0.07, 8);
      }
      b.box(bronze, -0.55, 1.56, 1.02, 0.78, 0.025, 0.035);
      b.rod(bronze, [-0.94, 1.86, 1.25], [-0.16, 1.86, 1.25], 0.018, 0.018, 5);

      // Grinder: red motor body, glass hopper with beans and a brass crank.
      b.box('#1e2a2d', 0.22, 1.05, 1.24, 0.34, 0.12, 0.34);
      b.box('#a34b36', 0.22, 1.17, 1.24, 0.27, 0.35, 0.27);
      b.box(bronze, 0.22, 1.5, 1.24, 0.3, 0.05, 0.3);
      b.lathe('#c6d6d0', 0.22, 1.24, 1.55, [[0.1, 0], [0.16, 0.06], [0.23, 0.31]], 10);
      b.lathe('#3b2117', 0.22, 1.24, 1.63, [[0.15, 0], [0.18, 0.05], [0.13, 0.14], [0, 0.17]], 9);
      b.rod(bronze, [0.22, 1.86, 1.24], [0.22, 2.0, 1.24], 0.018, 0.018, 5);
      b.rod(bronze, [0.22, 1.98, 1.24], [0.4, 1.94, 1.24], 0.018, 0.025, 5);
      b.box(bronze, 0.22, 1.15, 1.39, 0.12, 0.08, 0.1);

      // Pastry stand with baklava, cookies and a rose sweet.
      b.disc('porcelain', 0.98, 1.23, 1.05, 0.17, 0.16, 0.035, 10);
      b.rod('porcelain', [0.98, 1.085, 1.23], [0.98, 1.21, 1.23], 0.042, 0.042, 7);
      b.disc('porcelain', 0.98, 1.23, 1.21, 0.26, 0.24, 0.035, 12);
      for (let i = 0; i < 4; i++) {
        const u = 0.83 + (i % 2) * 0.16, v = 1.14 + Math.floor(i / 2) * 0.17;
        b.box('honey', u, 1.245, v, 0.14, 0.045, 0.14);
        b.quad('#9a6a32', [u - 0.07, 1.295, v], [u, 1.295, v + 0.07],
          [u + 0.07, 1.295, v], [u, 1.295, v - 0.07]);
        b.rod('#5c8a48', [u - 0.03, 1.298, v], [u + 0.03, 1.298, v], 0.012, 0.012, 4);
      }
      b.disc('honey', 1.16, 1.34, 1.245, 0.075, 0.075, 0.05, 8);
      b.lathe('#d77a83', 1.08, 1.36, 1.245, [[0.06, 0], [0.085, 0.04], [0.06, 0.085], [0, 0.1]], 7);
      b.rod(bronze, [1.24, 1.3, 1.16], [1.15, 1.32, 1.38], 0.013, 0.013, 5);

      // Two tea glasses on a brass tray at the counter's left end.
      b.disc(bronze, -1.33, 1.3, 1.05, 0.21, 0.17, 0.025, 10);
      for (const [u, v] of [[-1.4, 1.27], [-1.25, 1.35]]) {
        b.disc('#e0b15a', u, v, 1.075, 0.075, 0.07, 0.013, 7);
        b.lathe('porcelain', u, v, 1.09, [[0.032, 0], [0.05, 0.025], [0.058, 0.13]], 7);
        b.lathe('honey', u, v, 1.11, [[0.028, 0], [0.043, 0.028], [0.045, 0.085]], 7);
      }

      // Canopy, tiled fascia board, main sign and brass posts.
      b.box(teal, 0, 2.57, 0.98, 6.36, 0.16, 1.52);
      b.box('bronze', 0, 2.73, 0.98, 6.4, 0.045, 1.56);
      b.box('goldLight', 0, 2.535, 1.08, 4.6, 0.035, 0.09);
      b.box('#f0e0bd', 0, 2.56, 1.7, 4.6, 0.76, 0.14);
      b.box('bronze', 0, 3.32, 1.7, 4.64, 0.045, 0.17);
      b.sign(0, 2.93, 1.775, 2.94, 0.68, 'کافه طهران', 'TEHRAN CAFE', '#8b2c30', '#fff0cf');
      for (const s of [-1, 1]) {
        for (let j = 0; j < 2; j++) {
          const u = s * (1.72 + j * 0.34);
          b.box(j ? '#8b2c30' : 'faience', u, 2.68, 1.776, 0.24, 0.5, 0.012);
          b.quad(gold, [u, 3.1, 1.79], [u + 0.085, 2.93, 1.79],
            [u, 2.76, 1.79], [u - 0.085, 2.93, 1.79]);
        }
        b.rod('bronze', [s * 2.26, 3.34, 1.72], [s * 2.26, 3.54, 1.72], 0.03, 0.03, 5);
        b.rod('#e0b15a', [s * 2.26, 3.54, 1.72], [s * 2.26, 3.54, 1.79], 0.09, 0.08, 8);
        b.box('bronze', s * 3.02, 0.17, 1.62, 0.11, 2.4, 0.11);
        b.box('slate', s * 3.02, 0.13, 1.62, 0.22, 0.08, 0.22);
        b.rod('bronze', [s * 3.02, 2.46, 1.62], [s * 2.55, 2.58, 1.62], 0.04, 0.035, 5);
        b.rod('bronze', [s * 3.02, 1.98, 1.62], [s * 3.02, 2.46, 1.02], 0.03, 0.03, 5);
      }
      // Three pendant lamps under the canopy.
      for (const u of [-1.05, 0, 1.05]) {
        b.rod('bronze', [u, 2.57, 1.2], [u, 2.4, 1.2], 0.018, 0.018, 5);
        b.lathe(terra, u, 1.2, 2.22, [[0.19, 0], [0.165, 0.1], [0.05, 0.18]], 9);
        b.lathe('goldLight', u, 1.2, 2.2, [[0.055, 0], [0.04, 0.03], [0, 0.04]], 7);
        b.lathe('bronze', u, 1.2, 2.39, [[0.055, 0], [0.07, 0.03], [0.02, 0.06]], 7);
      }
      // Two slim wall sconces beside the back-bar niche.
      for (const s of [-1, 1]) {
        b.box('bronze', s * 1.34, 1.86, 0.53, 0.08, 0.46, 0.08);
        b.box('goldLight', s * 1.34, 1.92, 0.58, 0.035, 0.34, 0.025);
      }
    },
  },
];
