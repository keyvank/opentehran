// Enghelab, 0–500 m. Wall edges and open bay: data/scene.pack; trades and
// street names: data/search.gz (target/valiasr/01.txt). The exhibits and
// finishes are interpretations, not surveyed shopfronts or tenant signs.
// Crossing context: https://commons.wikimedia.org/wiki/File:Valiasr_Intersections_-_panoramio.jpg
export default [
  {
    // The recollection places the children's boat club just north of the
    // crossing on the east side; the relief is new, not an exact site marker.
    // https://fa.wikipedia.org/wiki/خیابان_ولی‌عصر_(تهران)#تاریخچه
    frame: '01C',
    pin: ['Valiasr · Boat Club Relief', 'ولیعصر · نقش‌برجستهٔ باشگاه قایقرانی', 'landmark',
      'A wooden skiff and crossed oars recall the children’s boat club north of Enghelab.',
      'Boat Club 1940s Enghelab بوت کلاب قایق پارویی انقلاب'],
    eye: [1.35, 7.8], aim: [0, 1.15], pitch: 0.16,
    solids: [[0, 0.43, 6.72, 0.86], [0, 1.79, 6.18, 1.86]],
    draw(b) {
      const blue = '#124d66', brass = '#daac5d', wood = '#87432f';
      b.box(blue, 0, -0.06, 0.16, 6.68, 6.15, 0.31);
      b.box('#8ad1ce', 0, 2.03, 0.33, 5.86, 2.6, 0.08);
      b.box('#286e89', 0, 0.43, 0.34, 5.86, 1.64, 0.09);
      // Sun and snow line cut out of successive layers of enamel.
      for (let i = 0; i < 16; i++) {
        const a = i * Math.PI / 8, t = a + Math.PI / 8;
        const x = Math.cos(a), y = Math.sin(a), u = Math.cos(t), v = Math.sin(t);
        b.quad('honey', [0, 3.74, 0.39], [x * 0.59, 3.74 + y * 0.59, 0.39],
          [u * 0.59, 3.74 + v * 0.59, 0.39], [0, 3.74, 0.39]);
        b.rod('ivory', [x * 0.66, 3.74 + y * 0.66, 0.41],
          [x * 0.79, 3.74 + y * 0.79, 0.41], 0.023, 0.013, 5);
      }
      for (const [x, h, w, z, key] of [[-1.42, 3.93, 1.48, 0.43, '#517da1'],
        [1.05, 3.64, 1.86, 0.45, '#407491'], [-0.3, 3.25, 2.14, 0.47, '#296076']]) {
        b.quad(key, [x - w, 2.06, z], [x + w, 2.06, z],
          [x + 0.07, h, z], [x - 0.07, h, z]);
        for (const s of [-1, 1]) {
          b.quad('ivory', [x, h - 0.25, z + 0.01], [x + s * (0.32 * w + 0.04), 2.06 * 0.32 + h * 0.68, z + 0.01],
            [x + s * 0.07, h, z + 0.01], [x, h, z + 0.01]);
        }
      }
      for (let j = 0; j < 5; j++) for (let i = 0; i < 9; i++) {
        const x = -2.75 + i * 0.62, y = 2.04 - 0.21 * j + 0.06 * (i % 2);
        b.quad(j % 2 ? 'jade' : 'ivory', [x, y, 0.49], [x + 0.25, y - 0.07, 0.49],
          [x + 0.54, y, 0.49], [x + 0.25, y - 0.015, 0.49]);
      }
      for (const s of [-1, 1]) {
        const z = 0.76 + 0.09 * s, x = 3.12 * s;
        b.box('faience', x, 0.03, 0.5, 0.42, 5.88, 0.53);
        for (const y of [0.12, 0.44, 4.52, 5.83]) b.box(brass, x, y, 0.5, 0.47, 0.1, 0.68);
        b.box('bronze', x, 2.4, 0.92, 0.23, 0.11, 0.42);
        b.disc('light', x, 1, 2.51, 0.13, 0.13, 0.46, 8);
        b.lathe('bronze', x, 1, 2.96, [[0.21, 0], [0.06, 0.14], [0, 0.22]], 8);
        b.rod(wood, [-1.5 * s, 1.75, z], [1.75 * s, 3.76, z], 0.075, 0.057);
        b.rod(brass, [1.43 * s, 3.56, z], [1.64 * s, 3.7, z], 0.078);
        b.quad(wood, [1.58 * s, 3.74, z], [1.81 * s, 3.55, z],
          [2.78 * s, 4.04, z], [2.52 * s, 4.47, z]);
        b.quad(brass, [2.25 * s, 4.25, z + 0.01], [2.47 * s, 3.9, z + 0.01],
          [2.56 * s, 3.94, z + 0.01], [2.34 * s, 4.32, z + 0.01]);
      }
      b.box('ivory', 0, 5.98, 0.5, 6.84, 0.16, 0.96);
      b.box(brass, 0, 4.69, 0.43, 5.75, 1.16, 0.2);
      b.sign(0, 5.27, 0.55, 5.59, 1.06, 'یاد باشگاه قایقرانی', 'THE OLD BOAT CLUB', blue);

      // Plank the skiff from the keel out to a pair of curving gunwales.
      b.box(blue, 0, -0.05, 1.64, 6.16, 0.66, 2.12);
      b.box('#4eacae', 0, 0.61, 1.64, 6.17, 0.06, 2.16);
      b.sign(0, 0.38, 2.72, 1.9, 0.41, 'تهران در دههٔ ۱۳۲۰', 'TEHRAN · 1940s', '#763829');
      for (const s of [-1, 1]) {
        b.box(wood, s * 1.16, 0.67, 1.68, 0.23, 0.37, 0.68);
        b.disc(wood, s * 2.83, 1.68, 0.65, 0.13, 0.13, 0.91, 8);
        for (const y of [1.28, 1.35, 1.42]) b.disc('stoneRose', s * 2.83, 1.68, y, 0.15, 0.15, 0.058, 8);
        b.rod('stoneRose', [s * 2.83, 1.43, 1.68], [s * 2.5, 1.8, 1.68], 0.033);
        let last;
        for (let j = -7; j <= 7; j++) {
          const t = j / 7, x = 2.56 * t, q = t * t, w = s * (0.68 - q * 0.65);
          const rib = [[x, 0.82 + q * 0.5, 1.68], [x, 1.09 + q * 0.46, 1.68 + w * 0.82],
            [x, 1.34 + q * 0.39, 1.68 + w], [x, 1.49 + q * 0.4, 1.68 + w]];
          if (last) {
            for (const [i, key] of ['#733327', '#bc593b', 'ivory'].entries())
              b.quad(key, last[i], rib[i], rib[i + 1], last[i + 1]);
            b.rod(wood, last[3], rib[3], 0.047, 0.047, 5);
          }
          last = rib;
        }
      }
      for (const x of [-1.25, 0, 1.25]) b.box('earth', x, 1.33, 1.68, 0.34, 0.074, x ? 1.02 : 1.33);
    },
  },
  {
    // An open pocket near Nekoui and the sound-equipment POI (136 m).
    frame: '01E',
    solids: [[0, 0.98, 5.42, 1.82]],
    draw(b) {
      const body = '#225152', trim = '#eda746', dark = '#1a2731';
      b.box(body, 0, -0.05, 0.96, 5.4, 1.03, 1.78);
      b.box(dark, 0, 0.96, 0.17, 5.36, 1.96, 0.2);
      b.box('#b97e50', 0, 0.92, 1.01, 5.44, 0.12, 1.76);
      b.box(body, 0, 1.06, 0.047, 5.1, 1.5, 0.06);
      for (let i = -10; i <= 10; i++) {
        const h = 0.11 + 0.57 * Math.abs(Math.sin(i * 1.12) * Math.cos(i * 0.41));
        b.box(trim, i * 0.22, 0.51 - h / 2, 1.865, 0.104, h, 0.028);
        b.box('bronze', i * 0.22, 1.8 - h / 2, 0.012, 0.093, h, 0.021);
      }
      for (const s of [-1, 1]) {
        const x = 2.33 * s;
        b.box(body, x, 1.03, 0.88, 0.73, 1.74, 1.54);
        b.sign(2.71 * s, 2.35, 0.94, 1.28, 0.43, 'صدا', 'AUDIO', dark, '#ffcb68', -s * Math.PI / 2);
        // Two recessed speaker cones with metal bezels.
        for (const [y, r] of [[1.52, 0.29], [2.24, 0.21]]) {
          for (let j = 0; j < 12; j++) {
            const a = j * Math.PI / 6, t = a + Math.PI / 6;
            const u = r * Math.cos(a), v = r * Math.sin(a), p = r * Math.cos(t), q = r * Math.sin(t);
            b.quad('bronze', [x + u, y + v, 1.72], [x + p, y + q, 1.72],
              [x + p * 0.88, y + q * 0.88, 1.74], [x + u * 0.88, y + v * 0.88, 1.74]);
            b.quad(dark, [x + u * 0.88, y + v * 0.88, 1.74], [x + p * 0.88, y + q * 0.88, 1.74],
              [x + p * 0.3, y + q * 0.3, 1.66], [x + u * 0.3, y + v * 0.3, 1.66]);
          }
          b.ball('metal', x, y, 1.69, r * 0.32, r * 0.32, 0.06, 6);
        }
        b.box(trim, 2.62 * s, 1.03, 1.68, 0.05, 1.7, 0.07);
      }
      // Open-reel recorder: tapes run down over the guides and head block.
      b.box('earth', -0.96, 1.04, 0.94, 1.67, 1.37, 0.47);
      b.box('#d7d1b9', -0.96, 1.1, 1.19, 1.58, 1.25, 0.055);
      b.box(dark, -0.96, 1.42, 1.25, 0.59, 0.2, 0.14);
      for (const s of [-1, 1]) {
        const x = -0.96 + s * 0.38;
        b.rod('umber', [x, 2, 1.21], [x, 2, 1.34], 0.31, 0.31, 14);
        b.rod('umber', [x + 0.27 * s, 1.87, 1.28], [x, 1.48, 1.28], 0.022);
        b.rod('umber', [x, 1.48, 1.28], [-0.96, 1.48, 1.28], 0.02);
        b.ball('bronze', x, 1.48, 1.31, 0.056, 0.056, 0.05, 6);
        for (let j = 0; j < 12; j++) {
          const a = j * Math.PI / 6, t = a + Math.PI / 6;
          const p = [x + 0.34 * Math.cos(a), 2 + 0.34 * Math.sin(a), 1.35];
          b.rod('steel', p, [x + 0.34 * Math.cos(t), 2 + 0.34 * Math.sin(t), 1.35], 0.024, 0.024, 5);
          if (j % 4 === 0) b.rod('steel', [x, 2, 1.35], p, 0.058, 0.036, 5);
        }
        b.ball(dark, x, 2, 1.37, 0.095, 0.095, 0.04, 6);
      }
      for (let i = 0; i < 7; i++) b.box(i ? dark : 'red', -1.53 + 0.19 * i, 1.19, 1.25, 0.14, 0.1, 0.11);
      // Mixer with individual faders, light meters and a stand microphone.
      b.box('slate', 0.73, 1.04, 1.31, 1.17, 0.22, 0.72);
      for (let i = 0; i < 7; i++) {
        const x = 0.27 + i * 0.15;
        b.floor('steel', x, 1.41, 0.027, 0.38, 1.264);
        b.box(i === 6 ? 'red' : 'ivory', x, 1.27, 1.46 - 0.07 * (i % 4), 0.095, 0.052, 0.09);
        b.disc('metal', x, 1.1, 1.26, 0.042, 0.042, 0.07, 7);
        b.box('jade', x, 1.54, 0.29, 0.086, 0.14 + 0.11 * ((i * 3) % 5), 0.09);
      }
      b.disc('metal', 1.57, 1.43, 1.04, 0.21, 0.21, 0.048, 10);
      b.rod('steel', [1.57, 1.08, 1.43], [1.57, 1.69, 1.43], 0.04);
      b.lathe('steel', 1.57, 1.43, 1.65, [[0.05, 0], [0.14, 0.09], [0.14, 0.36], [0, 0.45]], 9);
      for (let j = 0; j < 5; j++) b.box(dark, 1.57, 1.76 + 0.05 * j, 1.56, 0.17, 0.023, 0.025);
      b.box(body, 0, 2.64, 1.07, 5.78, 0.19, 2.09);
      b.floor('ivory', 0, 1.07, 5.78, 2.09, 2.64);
      b.box(trim, 0, 2.78, 1.11, 5.96, 0.1, 2.17);
      for (const x of [-1.1, 1.1]) b.box('fluorescent', x, 2.6, 1.46, 1.15, 0.04, 0.09);
      b.box(dark, 0, 2.45, 2.09, 3.13, 0.75, 0.14);
      b.sign(0, 2.82, 2.17, 3, 0.68, 'ضبط صدا', 'SOUND RECORDING', body, '#ffe5ac');
    },
  },
  {
    // 238–250 m: Golsaz, printing and bookbinding records on the west.
    // Tool reference: https://commons.wikimedia.org/wiki/File:Cast-iron_bookbinding_screw_press.jpg
    frame: '01K',
    pin: ['Valiasr · Golsaz Bindery Window', 'ولیعصر · ویترین صحافی گلساز', 'shop',
      'Follow the thread from the sewing frame to the iron screw press and gilt book spines.',
      'Golsaz bookbinding printing چاپ گلساز صحافی دوخت کتاب'],
    eye: [-1.25, 7.7], aim: [0, 0.7], pitch: 0.14,
    solids: [[0, 0.55, 11.6, 1.1], [0, 1.22, 3.66, 0.36]],
    draw(b) {
      const ink = '#253d40', brass = '#d2a460', walnut = '#62372e';
      b.box('umber', 0, -0.05, 0.16, 11.6, 4.16, 0.31);
      b.box(ink, 0, 0.61, 0.32, 11.28, 2.32, 0.08);
      b.box(walnut, 0, -0.05, 0.62, 11.56, 0.72, 0.9);
      b.box('stoneRose', 0, 0.66, 0.66, 11.58, 0.09, 0.88);
      for (const x of [-5.62, -1.89, 1.89, 5.62]) {
        b.box(walnut, x, 0.71, 0.69, 0.28, 2.41, 0.71);
        for (const y of [0.74, 0.93, 2.65, 2.81]) b.box(brass, x, y, 0.73, 0.33, 0.063, 0.72);
      }
      for (let j = -4; j <= 4; j++) {
        const x = j * 1.21;
        b.box('#925339', x, 0.21, 1.077, 1.14, 0.34, 0.033);
        b.box(brass, x, 0.36, 1.104, 0.27, 0.052, 0.044);
      }
      // Segmental fanlights with a brick voussoir and brass radial bars.
      b.box('stoneRose', 0, 4.11, 0.15, 11.6, 2.69, 0.29);
      for (const x of [-3.75, 0, 3.75]) {
        b.box(ink, x, 4.32, 0.33, 3.06, 1.22, 0.13);
        for (let j = 0; j < 12; j++) {
          const a = j * Math.PI / 12, t = a + Math.PI / 12;
          const p = [x + 1.53 * Math.cos(a), 5.54 + 0.9 * Math.sin(a), 0.39];
          const q = [x + 1.53 * Math.cos(t), 5.54 + 0.9 * Math.sin(t), 0.39];
          b.quad('#396068', [x, 5.54, 0.39], p, q, [x, 5.54, 0.39]);
          b.quad(j % 2 ? 'brick' : '#9d5139', p, q,
            [x + 1.72 * Math.cos(t), 5.54 + 1.1 * Math.sin(t), 0.51],
            [x + 1.72 * Math.cos(a), 5.54 + 1.1 * Math.sin(a), 0.51]);
          if (j % 2 === 0) b.rod(brass, [x, 5.54, 0.43], p, 0.031, 0.024, 5);
        }
        for (const dx of [-1.53, -0.52, 0.52, 1.53]) b.box('earth', x + dx, 4.25, 0.45, 0.09, 1.31, 0.13);
        b.box(brass, x, 5.49, 0.45, 3.22, 0.087, 0.13);
        b.box('ivory', x, 4.18, 0.44, 3.38, 0.15, 0.54);
        b.box('goldLight', x, 2.81, 0.84, 2.67, 0.05, 0.13);
      }
      b.box('brick', 0, 6.79, 0.36, 11.78, 0.17, 0.69);
      b.box(walnut, 0, 2.86, 0.64, 11.73, 0.21, 1.23);
      b.floor('earth', 0, 0.64, 11.73, 1.23, 2.86);
      b.box(brass, 0, 3.06, 0.45, 4.65, 1.03, 0.35);
      b.sign(0, 3.57, 0.64, 4.5, 0.93, 'چاپ و صحافی', 'PRINTING & BOOKBINDING', '#602d28', '#ffe4ae');
      b.sign(-3.78, 3.55, 0.34, 2.51, 0.72, 'دوخت کتاب', 'BOOK SEWING', ink);
      b.sign(3.78, 3.55, 0.34, 2.51, 0.72, 'طلاکوبی', 'GOLD TOOLING', ink);

      // Raised cast-iron platen, screw and horizontal turning bar.
      b.box(walnut, 0, -0.03, 1.19, 3.53, 0.78, 0.41);
      b.box('iron', 0, 0.75, 0.91, 2.55, 0.17, 0.97);
      for (const s of [-1, 1]) {
        b.lathe('iron', 1.09 * s, 0.93, 0.9, [[0.19, 0], [0.19, 0.11], [0.105, 0.19],
          [0.105, 1.07], [0.19, 1.14], [0.19, 1.21]], 8);
        b.rod('iron', [s * 1.1, 1.97, 0.93], [s * 0.19, 2.18, 0.93], 0.12, 0.15);
        b.rod(brass, [0, 2.54, 0.93], [s * 0.81, 2.54, 0.93], 0.036, 0.046);
        b.ball(walnut, s * 0.83, 2.54, 0.93, 0.1, 0.09, 0.09, 6);
      }
      for (let j = 0; j < 4; j++) {
        b.box('cherry', 0, 0.92 + 0.088 * j, 0.93, 1.19, 0.088, 0.68);
        b.box('ivory', 0, 0.932 + 0.088 * j, 1.24, 1.13, 0.06, 0.08);
      }
      b.box('bronze', 0, 1.27, 0.9, 1.71, 0.09, 0.83);
      b.box('iron', 0, 1.36, 0.9, 1.69, 0.14, 0.8);
      b.disc('metal', 0, 0.93, 1.5, 0.125, 0.125, 1.14, 10);
      b.disc('bronze', 0, 0.93, 2, 0.23, 0.23, 0.37, 10);
      for (let i = 0; i < 6; i++) b.disc('steel', 0, 0.93, 1.54 + i * 0.078, 0.15, 0.15, 0.041, 9);
      // Signatures sewn on cords, bobbins and three shelves of leather bindings.
      for (const x of [-4.62, -2.56]) b.box('earth', x, 0.75, 0.72, 0.12, 1.78, 0.14);
      b.box('stoneRose', -3.59, 2.25, 0.72, 2.43, 0.12, 0.16);
      for (let j = 0; j < 6; j++) {
        b.box(j % 2 ? 'ivory' : '#dbc393', -3.59, 0.75 + 0.056 * j, 0.7, 1.72, 0.054, 0.58);
        const x = -4.26 + j * 0.27;
        b.rod('ivory', [x, 1.07, 0.96], [x, 2.25, 0.73], 0.012, 0.012, 4);
      }
      for (const [i, key] of ['cherry', 'teal', 'honey'].entries()) {
        b.lathe(key, -5.05, 0.73, 0.75 + 0.35 * i, [[0.16, 0], [0.13, 0.05], [0.13, 0.28],
          [0.16, 0.31], [0.16, 0.35], [0, 0.35]], 9);
      }
      const covers = ['#90412c', '#214c62', '#a16b3a', '#366653', '#652937'];
      for (let row = 0; row < 3; row++) {
        const y = 0.75 + row * 0.66;
        b.box('earth', 3.75, y - 0.062, 0.72, 3.44, 0.062, 0.64);
        for (let j = 0; j < 19; j++) {
          const x = 2.2 + j * 0.17, h = 0.41 + 0.046 * ((row + (j >> 1)) % 4);
          b.box(covers[(j + 3 * row + (j >> 2)) % covers.length], x, y, 0.73, 0.16, h, 0.45);
          for (const dy of [0.06, h - 0.09]) b.box(brass, x, y + dy, 0.96, 0.132, 0.023, 0.017);
        }
      }
    },
  },
  {
    // Technical publishing POI at 324 m, behind this east frontage. The
    // model bridge and drafting display are an outdoor reading exhibit.
    frame: '01N',
    pin: ['Valiasr · Engineering Book Gallery', 'ولیعصر · ویترین کتاب‌های مهندسی', 'shop',
      'Walk around the cable-stayed bridge model and look up at the brass drafting compass.',
      'Engineering books drafting technical publishing کتاب فنی نقشه‌کشی نشر دانشگاهی پل کابلی'],
    eye: [-2.4, 9.2], aim: [0, 1.5], pitch: 0.135,
    solids: [[0, 0.26, 16.8, 0.52], [-5.45, 0.89, 5.65, 0.86],
      [5.45, 0.89, 5.65, 0.86], [0, 3.52, 5.92, 1.25]],
    draw(b) {
      const blueprint = '#174776', paper = '#fbf2cc', copper = '#ce843f';
      b.box(blueprint, 0, -0.03, 0.18, 16.8, 4.55, 0.35);
      // Folded ceramic fins alternate between the two pitches of the clerestory.
      b.box('#487d8b', 0, 4.5, 0.14, 16.8, 2.45, 0.26);
      for (let i = -8; i <= 8; i++) {
        const x = i * 0.97, z = i % 2 ? 0.82 : 1.05;
        b.quad('ivory', [x - 0.42, 4.52, 0.27], [x, 4.52, z],
          [x, 6.93, z], [x - 0.42, 6.93, 0.27]);
        b.quad('#7da4ac', [x, 4.52, z], [x + 0.12, 4.52, 0.27],
          [x + 0.12, 6.93, 0.27], [x, 6.93, z]);
        b.box('steel', x + 0.28, 4.52, 0.3, 0.053, 2.41, 0.084);
      }
      b.box('ivory', 0, 6.93, 0.57, 16.99, 0.16, 1.11);
      b.box('#b7c9c4', 0, 4.4, 0.72, 17.12, 0.16, 1.41);
      b.box('ivory', 0, 3.28, 1.02, 17.12, 0.17, 2.02);
      b.floor('#a5bbb6', 0, 1.02, 17.12, 2.02, 3.28);
      for (let i = -4; i <= 4; i++) {
        const x = i * 1.92;
        b.rod('steel', [x, 4.41, 0.46], [x, 3.45, 1.96], 0.044);
        b.box('fluorescent', x, 3.24, 1.53, 1.18, 0.044, 0.07);
      }
      b.box(blueprint, 0, 3.29, 2.01, 5.94, 1.2, 0.2);
      b.sign(0, 3.89, 2.13, 5.78, 1.09, 'کتاب‌های مهندسی', 'ENGINEERING BOOKS', blueprint, paper);

      for (let j = -5; j <= 5; j++) b.box('#39729a', j * 0.42, 0.46, 0.37, 0.014, 2.64, 0.021);
      for (let j = 0; j < 7; j++) b.box('#39729a', 0, 0.51 + 0.42 * j, 0.37, 4.68, 0.014, 0.019);
      // The compass is full-height; the reference arc is scribed behind it.
      for (let i = -8; i < 8; i++) {
        const a = 0.105 * i, t = a + 0.105;
        b.rod(paper, [2 * Math.sin(a), 2.82 - 2 * Math.cos(a), 0.4],
          [2 * Math.sin(t), 2.82 - 2 * Math.cos(t), 0.4], 0.02, 0.02, 5);
      }
      b.ball(copper, 0, 2.83, 0.49, 0.23, 0.23, 0.09, 10);
      b.ball('steel', 0, 2.83, 0.56, 0.095, 0.095, 0.05, 8);
      b.rod('steel', [-0.75, 1.8, 0.5], [0.75, 1.8, 0.5], 0.037);
      for (const s of [-1, 1]) {
        b.rod(copper, [0, 2.82, 0.47], [s * 1.12, 1.11, 0.47], 0.124, 0.075, 6);
        b.rod('steel', [s * 1.12, 1.11, 0.47], [s * 1.38, 0.72, 0.47], 0.074, 0.012, 6);
        const x = 5.45 * s;
        b.box('#0e324f', x, 0.48, 0.49, 5.54, 2.7, 0.24);
        b.box('porcelain', x, -0.04, 0.79, 5.62, 0.77, 1.03);
        for (const dx of [-2.75, 2.75]) b.box('ivory', x + dx, 0.71, 0.84, 0.12, 2.57, 0.93);
        b.sign(x, 2.8, 0.64, 2.86, 0.62, s < 0 ? 'مهندسی عمران' : 'نقشه‌کشی',
          s < 0 ? 'CIVIL ENGINEERING' : 'DRAFTING', '#e7dcbe', blueprint);
        // Face-out textbooks with alternating truss and elevation drawings.
        for (let row = 0; row < 2; row++) {
          const y = 0.79 + 0.78 * row;
          b.box('bronze', x, y - 0.067, 0.96, 5.39, 0.067, 0.66);
          for (let j = -3; j <= 3; j++) {
            const u = x + j * 0.69, even = (j + row) % 2 === 0;
            b.box(even ? '#307274' : '#ad4b37', u, y, 0.94, 0.44, 0.59, 0.27);
            b.box(paper, u, y + 0.48, 1.08, 0.34, 0.041, 0.019);
            for (let k = -1; k <= 1; k++) {
              const v = u + k * 0.12;
              if (even) b.box('#e3b257', v, y + 0.08, 1.08, 0.075, 0.24 - k * 0.09, 0.019);
              else b.rod(paper, [v - 0.06, y + 0.12, 1.09], [v + 0.06, y + 0.35, 1.09], 0.013, 0.013, 4);
            }
          }
        }
      }
      // Separate two-sided model table, with a walkable gap behind it.
      b.box(blueprint, 0, -0.05, 3.52, 5.89, 0.82, 1.22);
      b.box('ivory', 0, 0.77, 3.52, 5.92, 0.105, 1.25);
      b.floor('azure', 0, 3.52, 5.61, 1.02, 0.886);
      b.sign(0, 0.49, 4.15, 2.3, 0.46, 'مدل پل کابلی', 'CABLE-STAYED BRIDGE', blueprint, paper);
      b.box('slate', 0, 1.19, 3.52, 5.49, 0.062, 0.59);
      for (let j = -12; j <= 12; j++) b.floor('ivory', j * 0.21, 3.52, 0.116, 0.025, 1.259);
      for (const s of [-1, 1]) {
        b.box('steel', 2.65 * s, 0.88, 3.52, 0.2, 0.31, 0.71);
        b.box('steel', 1.32 * s, 0.88, 3.52, 0.29, 0.31, 0.77);
        for (const side of [-1, 1]) {
          const z = 3.52 + side * 0.32;
          b.box('steel', 0, 1.17, z, 5.5, 0.09, 0.068);
          b.rod('#b74128', [1.32 * s, 1.13, z], [1.32 * s, 2.23, 3.52], 0.054, 0.036);
          for (let j = 1; j <= 5; j++) for (const dir of [-1, 1]) {
            b.rod(paper, [1.32 * s, 1.79 + j * 0.077, 3.52 + side * (0.128 - 0.022 * j)],
              [1.32 * s + dir * 0.244 * j, 1.25, z], 0.013, 0.011, 4);
          }
        }
      }
    },
  },
  {
    // Computer dealers and the market west of the avenue, chainage 412–455.
    frame: '01S',
    pin: ['Valiasr · Computer Repair Row', 'ولیعصر · راستهٔ تعمیرات رایانه', 'shop',
      'Trace the copper circuit above the workbench to the open computer cases and cooling fans.',
      'PC parts computer market repair مرکز کامپیوتر قطعات رایانه تعمیرات'],
    eye: [1.8, 8.6], aim: [0, 0.65], pitch: 0.18,
    solids: [[0, 0.62, 14.8, 1.24]],
    draw(b) {
      const board = '#175450', copper = '#e2a35a', dark = '#172535', glow = '#96ecd8';
      b.box(dark, 0, -0.05, 0.15, 14.8, 3.91, 0.29);
      b.box(board, 0, 3.85, 0.14, 14.8, 3.19, 0.26);
      b.box('steel', 0, 7.03, 0.39, 14.96, 0.16, 0.75);
      // A processor in relief; separate stepped traces fan out to both
      // window banks, terminating in plated through-holes.
      b.box('#111d22', 0, 4.26, 0.43, 2.25, 2.29, 0.39);
      b.box('#afc0b7', 0, 4.6, 0.65, 1.56, 1.6, 0.12);
      b.box('#355167', 0, 4.78, 0.71, 1.18, 1.24, 0.088);
      for (let i = -3; i <= 3; i++) {
        b.box(i === 0 ? 'fluorescent' : 'jade', i * 0.14, 5.4 - 0.38 / (1 + Math.abs(i)), 0.77,
          0.078, 0.76 / (1 + Math.abs(i)), 0.042);
      }
      for (const s of [-1, 1]) {
        for (let i = -4; i <= 4; i++) {
          const y = 5.4 + i * 0.215, h = 5.4 + i * 0.327;
          const u = 1.83 + 0.18 * Math.abs(i), end = 3.6 - 0.13 * Math.abs(i);
          b.box('steel', s * 1.21, y - 0.055, 0.45, 0.24, 0.11, 0.16);
          b.box('steel', i * 0.215, 5.4 + s * 1.23 - 0.12, 0.45, 0.1, 0.24, 0.16);
          b.rod(copper, [s * 1.13, y, 0.36], [s * u, y, 0.36], 0.033, 0.033, 5);
          if (i) b.rod(copper, [s * u, y, 0.36], [s * (u + 0.36), h, 0.36], 0.033, 0.033, 5);
          b.rod(copper, [s * (i ? u + 0.36 : u), h, 0.36], [s * end, h, 0.36], 0.033, 0.033, 5);
          b.rod(copper, [s * end, h, 0.27], [s * end, h, 0.44], 0.092, 0.092, 8);
        }
        b.box('#487078', s * 5.59, 4.22, 0.31, 3.04, 2.39, 0.13);
        for (let j = -2; j <= 2; j++) {
          const x = s * 5.59 + j * 0.75;
          b.box('steel', x, 4.18, 0.43, 0.062, 2.46, 0.19);
        }
        for (const y of [4.17, 5.89, 6.58]) b.box('steel', s * 5.59, y, 0.46, 3.15, 0.085, 0.26);
        for (let j = 0; j < 4; j++) b.box('#90a798', 5.59 * s, 6.5 + j * 0.094, 0.69, 3.12, 0.053, 0.77);
      }
      b.box(board, 0, -0.03, 0.73, 14.79, 0.88, 0.93);
      b.box('steel', 0, 0.85, 0.75, 14.8, 0.08, 0.97);
      b.box(dark, 0, 2.8, 0.76, 14.86, 0.22, 1.37);
      b.floor('metal', 0, 0.76, 14.86, 1.37, 2.8);
      b.box('orange', 0, 3.02, 0.48, 14.86, 0.78, 0.4);
      b.sign(0, 3.42, 0.697, 4.6, 0.71, 'تعمیرات رایانه', 'COMPUTER REPAIRS', dark, glow);
      b.sign(-5.04, 3.42, 0.697, 3.08, 0.71, 'نمایشگر', 'DISPLAYS', dark);
      b.sign(5.04, 3.42, 0.697, 3.08, 0.71, 'قطعات', 'COMPONENTS', dark);
      for (const x of [-7.3, -2.6, 2.6, 7.3]) {
        b.box('metal', x, 0.91, 0.76, 0.15, 1.96, 0.9);
        b.box('fluorescent', x, 1.05, 1.22, 0.039, 1.61, 0.04);
      }
      for (const x of [-6.03, -3.91]) {
        b.box('metal', x, 0.93, 0.65, 0.79, 0.063, 0.45);
        b.box('steel', x, 0.99, 0.62, 0.14, 0.32, 0.13);
        b.box('iron', x, 1.25, 0.62, 1.81, 1.14, 0.17);
        b.box('#112340', x, 1.32, 0.713, 1.69, 1, 0.026);
        for (let j = -8; j <= 8; j++) {
          const h = 0.24 + 0.31 * Math.cos(x + j * 0.6) ** 2 + (j % 3 ? 0 : 0.22);
          b.box(j % 3 ? 'jade' : 'azure', x + j * 0.088, 1.42, 0.741, 0.061, h, 0.021);
        }
        b.box('metal', x, 0.93, 1.02, 1.16, 0.041, 0.37);
        for (let j = -6; j <= 6; j++) for (let r = -1; r <= 1; r++)
          b.box('steel', x + 0.083 * j, 0.97, 1.01 + 0.077 * r, 0.065, 0.018, 0.06);
      }
      for (const x of [3.51, 4.98, 6.45]) {
        b.box('metal', x, 0.93, 0.72, 1.08, 1.65, 0.64);
        b.box('#103a42', x, 1.01, 1.05, 0.96, 1.48, 0.048);
        for (let j = 0; j < 4; j++) {
          b.box(j % 2 ? 'green' : 'steel', x - 0.36 + j * 0.097, 1.13, 1.09, 0.062, 0.45, 0.07);
          b.box('slate', x + 0.2, 1.14 + j * 0.115, 1.11, 0.39, 0.08, 0.16);
        }
        for (let j = 0; j < 10; j++) {
          const a = j * Math.PI / 5, t = a + Math.PI / 5;
          const u = Math.cos(a), v = Math.sin(a), p = Math.cos(t), q = Math.sin(t);
          b.rod('steel', [x + 0.39 * u, 2.04 + 0.39 * v, 1.15],
            [x + 0.39 * p, 2.04 + 0.39 * q, 1.15], 0.031, 0.031, 5);
          b.quad('jade', [x + 0.11 * u, 2.04 + 0.11 * v, 1.16], [x + 0.3 * u, 2.04 + 0.3 * v, 1.12],
            [x + 0.35 * p, 2.04 + 0.35 * q, 1.15], [x + 0.19 * p, 2.04 + 0.19 * q, 1.18]);
        }
        b.ball('orange', x, 2.04, 1.16, 0.124, 0.124, 0.055, 7);
      }
      // Parts drawers, antistatic mat, adjustable task light and a soldering station.
      for (let i = -5; i <= 5; i++) for (const y of [1.84, 2.22]) {
        const x = i * 0.42;
        b.box(i % 2 ? 'teal' : '#386670', x, y, 0.54, 0.39, 0.34, 0.4);
        b.box('ivory', x, y + 0.18, 0.75, 0.22, 0.073, 0.025);
      }
      b.floor('teal', 0, 0.82, 2.37, 0.77, 0.94);
      b.box('green', 0, 0.94, 0.91, 0.74, 0.031, 0.47);
      b.box('slate', 0, 0.97, 0.91, 0.31, 0.068, 0.25);
      b.box('metal', 1.38, 0.93, 0.86, 0.67, 0.4, 0.55);
      b.box('goldLight', 1.38, 1.12, 1.15, 0.46, 0.103, 0.026);
      b.rod('orange', [1.07, 1.35, 0.93], [0.82, 1.17, 1.02], 0.053);
      b.rod('steel', [0.82, 1.17, 1.02], [0.62, 1, 1.1], 0.037, 0.009);
      b.rod('steel', [-1.29, 0.93, 0.91], [-1.52, 1.62, 0.91], 0.041);
      b.rod('steel', [-1.52, 1.62, 0.91], [-0.55, 1.78, 0.91], 0.041);
      b.lathe('orange', -0.55, 0.91, 1.54, [[0.21, 0], [0.09, 0.22], [0, 0.26]], 9);
      b.disc('light', -0.55, 0.91, 1.53, 0.18, 0.18, 0.033, 9);
    },
  },
];
