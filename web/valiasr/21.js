// Valiasr 10.00–10.50 km (Parkway / Amaniyeh edge). Frames, wall setbacks and
// POI names from target/valiasr/21.txt and data/search.gz. These are original
// street vignettes using mapped names; no surveyed shop elevation is claimed.
export default [
  {
    // 10059 m, west open bay near Shaqayeq Cultural Center (10052 m, 37 m E).
    // Calligraphy niche and programme board are interpretive, not surveyed.
    frame: '21B',
    pin: ['Valiasr · Shaqayeq Cultural Window', 'ولیعصر · پنجرهٔ فرهنگسرای شقایق', 'landmark',
      'Find the giant reed pen rising from a brass inkwell beneath the tiled arch.',
      'Shaqayeq Farhangsara calligraphy pen inkwell poetry noticeboard شقایق فرهنگسرا قلم دوات خط شعر'],
    eye: [0.65, 7.4], aim: [-0.15, 1.55], pitch: 0.07,
    solids: [[0, 0.3, 6.9, 0.6], [-1.25, 0.84, 2.1, 0.78], [1.95, 0.74, 2.62, 0.64],
      [-2.93, 0.66, 0.72, 0.58]],
    draw(b) {
      const teal = '#125158', tile = '#1a7b78', paper = '#f3e2ba', wood = '#573a26',
        ink = '#141b1d', brass = '#c89343', plaster = '#e7cf9f';
      // Low brick kiosk wall with stone plinth and timber cornice.
      b.box('bond', 0, -0.07, 0.22, 6.8, 2.7, 0.32);
      b.box('stoneRose', 0, -0.07, 0.32, 6.86, 0.5, 0.46);
      b.box('ivory', 0, 2.57, 0.34, 6.9, 0.15, 0.56);
      b.box('umber', 0, 2.72, 0.35, 6.92, 0.12, 0.58);
      b.box('teal', 0, 2.42, 0.4, 6.8, 0.16, 0.1);
      for (let i = -4; i <= 4; i++) {
        const u = i * 0.78;
        b.quad(i % 2 ? 'faience' : 'goldLight', [u, 2.61, 0.455], [u + 0.19, 2.5, 0.455],
          [u, 2.39, 0.455], [u - 0.19, 2.5, 0.455]);
      }
      // Corner merlons and the main hanging sign.
      for (const u of [-2.9, 2.9]) {
        b.box('brick', u, 2.82, 0.36, 0.52, 0.24, 0.46);
        b.box('ivory', u, 3.06, 0.36, 0.62, 0.09, 0.54);
      }
      b.box('umber', 0, 2.56, 0.42, 3.62, 0.78, 0.28);
      b.box('bronze', 0, 3.29, 0.49, 3.36, 0.055, 0.18);
      b.sign(0, 2.95, 0.567, 3.2, 0.64, 'مرکز فرهنگی شقایق',
        'SHAQAYEQ CULTURAL CENTER', teal, '#ffedc4');

      // Pointed arch opening built from narrow vertical strips.
      const cx = -1.25, half = 1.08;
      for (let i = 0; i < 16; i++) {
        const u0 = -half + i * 2 * half / 16, u1 = u0 + 2 * half / 16;
        const y0 = 1.5 + 1.04 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(u0 / half), 2)), 0.62);
        const y1 = 1.5 + 1.04 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(u1 / half), 2)), 0.62);
        b.quad('#0c2b33', [cx + u0, 0.5, 0.44], [cx + u1, 0.5, 0.44],
          [cx + u1, y1, 0.44], [cx + u0, y0, 0.44]);
      }
      // Glazed tile jamb and arch edging with warm stone outer band.
      for (const s of [-1, 1]) {
        b.box('faience', cx + s * 1.14, 0.5, 0.52, 0.17, 1.02, 0.12);
        b.box('stoneRose', cx + s * 1.31, 0.5, 0.46, 0.14, 1.06, 0.13);
        let prev;
        for (let i = 0; i <= 8; i++) {
          const x = s * half * (1 - i / 8);
          const y = 1.5 + 1.04 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(x / half), 2)), 0.62);
          const p = [cx + x, y, 0.53];
          if (prev) {
            b.rod('faience', prev, p, 0.07, 0.07, 5);
            b.rod('stoneRose', [prev[0], prev[1] + 0.15, 0.49], [p[0], p[1] + 0.15, 0.49],
              0.095, 0.095, 6);
          }
          prev = p;
        }
      }
      // Small mosaic star inside the apex and a gold scroll motif.
      b.quad('goldLight', [cx, 2.27, 0.46], [cx + 0.18, 2.03, 0.46],
        [cx, 1.79, 0.46], [cx - 0.18, 2.03, 0.46]);
      b.quad('teal', [cx, 2.14, 0.465], [cx + 0.09, 2.03, 0.465],
        [cx, 1.92, 0.465], [cx - 0.09, 2.03, 0.465]);
      // Shelf, brass inkwell and the oversized reed pen.
      b.box('ivory', cx, 0.44, 0.74, 1.76, 0.15, 0.6);
      b.box('stoneRose', cx, 0.44, 0.92, 1.9, 0.07, 0.32);
      b.lathe('bronze', cx, 0.82, 0.59, [[0.27, 0], [0.31, 0.07], [0.23, 0.16],
        [0.19, 0.24], [0.23, 0.36], [0.31, 0.46], [0.34, 0.52], [0.29, 0.57],
        [0.25, 0.6]], 12, 0.9);
      b.disc('#0d171a', cx, 0.82, 1.185, 0.24, 0.215, 0.025, 12);
      b.rod('goldLight', [cx - 0.28, 1.06, 0.82], [cx + 0.28, 1.06, 0.82], 0.026, 0.026, 5);
      b.lathe('earth', cx + 0.03, 0.82, 1.18, [[0.06, 0], [0.058, 0.25], [0.05, 0.62],
        [0.042, 1.0], [0.03, 1.18]], 7, 0.9);
      b.rod(ink, [cx + 0.035, 2.36, 0.83], [cx + 0.14, 2.49, 0.84], 0.032, 0.005, 6);
      b.box('bronze', cx + 0.035, 1.29, 0.825, 0.13, 0.045, 0.13);
      for (const y of [1.62, 1.76]) {
        b.box('bronze', cx + 0.035, y, 0.835, 0.115, 0.032, 0.115);
      }
      // A small rolled scroll on the shelf beside the inkwell.
      b.rod('ivory', [cx - 0.76, 0.62, 0.78], [cx - 0.42, 0.62, 0.98], 0.075, 0.075, 8);
      b.rod('teal', [cx - 0.67, 0.62, 0.84], [cx - 0.6, 0.62, 0.88], 0.08, 0.08, 8);
      b.box('ivory', cx + 0.58, 0.6, 0.93, 0.34, 0.05, 0.28);

      // Right-hand programme board on timber posts.
      for (const u of [0.85, 3.05]) {
        b.box('umber', u, 0, 0.94, 0.15, 2.48, 0.16);
        b.box('umber', u, 2.42, 0.94, 0.22, 0.12, 0.24);
      }
      b.box('umber', 1.95, 0.92, 0.94, 2.5, 1.42, 0.14);
      b.box('#d3ae7c', 1.95, 0.99, 1.015, 2.24, 1.28, 0.03);
      b.box('umber', 1.95, 2.4, 0.94, 2.72, 0.11, 0.24);
      b.box('umber', 1.95, 2.42, 0.94, 2.16, 0.46, 0.16);
      b.sign(1.95, 2.65, 1.025, 2.02, 0.42, 'برنامهٔ هفته', 'WEEKLY PROGRAMME', teal, paper);
      // Three original event posters: theatre, music and calligraphy.
      const posters = [[1.24, '#a8394b'], [1.95, '#d99b2f'], [2.66, '#1d6a73']];
      for (let i = 0; i < 3; i++) {
        const [u, bg] = posters[i];
        b.box(bg, u, 1.1, 1.04, 0.58, 1.04, 0.025);
        b.box('ivory', u, 1.99, 1.058, 0.44, 0.07, 0.015);
        b.box('ivory', u, 1.14, 1.058, 0.42, 0.06, 0.015);
        if (i === 0) {
          b.rod('ivory', [u - 0.12, 1.69, 1.055], [u - 0.12, 1.69, 1.08],
            0.125, 0.125, 10);
          b.rod('ivory', [u + 0.13, 1.69, 1.055], [u + 0.13, 1.69, 1.08],
            0.125, 0.125, 10);
          b.box(ink, u - 0.15, 1.66, 1.088, 0.055, 0.06, 0.015);
          b.box(ink, u + 0.1, 1.66, 1.088, 0.055, 0.06, 0.015);
        } else if (i === 1) {
          b.rod(ink, [u - 0.1, 1.56, 1.055], [u - 0.1, 1.56, 1.08],
            0.095, 0.095, 10);
          b.box(ink, u - 0.015, 1.6, 1.068, 0.04, 0.32, 0.022);
          b.box(ink, u - 0.13, 1.87, 1.068, 0.26, 0.045, 0.022);
          b.box(ink, u + 0.16, 1.76, 1.068, 0.035, 0.25, 0.022);
          b.rod(ink, [u + 0.2, 1.54, 1.055], [u + 0.2, 1.54, 1.08],
            0.07, 0.07, 8);
        } else {
          b.quad('ivory', [u, 1.96, 1.06], [u + 0.16, 1.7, 1.06],
            [u, 1.44, 1.06], [u - 0.16, 1.7, 1.06]);
          b.box('goldLight', u, 1.63, 1.066, 0.05, 0.28, 0.014);
        }
      }
      // Leaflet shelf under the board with a row of book spines.
      b.box('umber', 1.95, 0.43, 0.8, 2.4, 0.5, 0.56);
      b.box('umber', 1.95, 0.43, 1.06, 2.36, 0.08, 0.16);
      for (let i = 0; i < 10; i++) {
        const u = 0.89 + i * 0.235, h = 0.24 + ((i * 7) % 3) * 0.055;
        b.box(['#9a3a42', '#1f656c', '#d29a39', '#e5d2a8', '#41302a'][i % 5],
          u, 0.5, 0.995, 0.13 + (i % 2) * 0.04, h, 0.14);
        b.box('ivory', u, 0.5 + h * 0.68, 1.072, 0.08, 0.025, 0.015);
      }

      // Left plinth, celadon vase and blossom branches over a tiled panel.
      b.box('faience', -2.93, 1.05, 0.4, 0.56, 1.24, 0.06);
      b.quad('goldLight', [-2.93, 2.11, 0.438], [-2.71, 1.67, 0.438],
        [-2.93, 1.23, 0.438], [-3.15, 1.67, 0.438]);
      b.quad('teal', [-2.93, 1.96, 0.444], [-2.82, 1.67, 0.444],
        [-2.93, 1.38, 0.444], [-3.04, 1.67, 0.444]);
      b.box('stoneRose', -2.93, 0.43, 0.65, 0.62, 0.26, 0.52);
      b.lathe('jade', -2.93, 0.65, 0.69, [[0.15, 0], [0.22, 0.18], [0.25, 0.42],
        [0.18, 0.64], [0.1, 0.76], [0.13, 0.86], [0.16, 0.9], [0.13, 0.94],
        [0, 0.95]], 10, 0.85);
      b.disc('goldLight', -2.93, 0.65, 1.6, 0.125, 0.105, 0.035, 10);
      const branches = [[-2.93, 1.62, 0.65, -3.18, 2.52, 0.58],
        [-2.93, 1.62, 0.65, -2.64, 2.32, 0.72],
        [-2.93, 1.62, 0.65, -3.0, 2.18, 0.68]];
      for (const [a, y0, v0, u1, y1, v1] of branches) {
        b.rod('umber', [a, y0, v0], [u1, y1, v1], 0.022, 0.012, 5);
      }
      for (const [u, y, v] of [[-3.18, 2.52, 0.58], [-2.95, 2.36, 0.63],
        [-2.64, 2.32, 0.72], [-3.0, 2.18, 0.68], [-3.12, 2.3, 0.6]]) {
        b.box('rose', u, y, v, 0.12, 0.09, 0.1);
        b.box('cherry', u, y + 0.07, v, 0.06, 0.045, 0.06);
        b.box('leaf', u + 0.09, y - 0.03, v, 0.09, 0.025, 0.06);
      }
      // Small wall sconce beside the arch.
      b.box('bronze', -2.93, 0.16, 0.4, 0.16, 0.64, 0.1);
      b.box('light', -2.93, 0.7, 0.45, 0.2, 0.12, 0.16);
    },
  },
  {
    // 10242 m, east wall near the Shahid Beheshti training-centre pin (10192 m,
    // 47 m E). Original brick-and-tile facade; the mosaic star and signs are
    // interpretive additions, not a measured elevation.
    frame: '21H',
    pin: ['Valiasr · Beheshti Training Centre', 'ولیعصر · مرکز آموزش شهید بهشتی', 'landmark',
      'Look for the eight-pointed tile star framed by the pointed brick arch.',
      'Shahid Beheshti University continuing education training centre tile star دانشگاه شهید بهشتی مرکز آموزش'],
    eye: [0.8, 9.0], aim: [0, 4.6], pitch: 0.21,
    solids: [[0, 0.5, 19.95, 1.0], [-3.55, 0.93, 1.15, 0.74],
      [3.55, 0.93, 1.15, 0.74], [0, 1.18, 5.5, 1.1]],
    draw(b) {
      const brick = '#a96245', darkBrick = '#7d4434', stone = '#e6cba7',
        glass = '#21444d', teal = '#0f5159', brass = '#e5b45c',
        refl = '#4a7478', warm = '#e2b169';
      // Main bonded-brick volume and stone plinth.
      b.box('bond', 0, -0.08, 0.34, 19.8, 15.1, 0.56);
      b.box('stoneRose', 0, -0.07, 0.44, 19.9, 0.64, 0.84);
      b.box('stoneRose', 0, 3.78, 0.68, 19.6, 0.62, 0.36);
      // Wing windows, brick fins and floor bands.
      for (const s of [-1, 1]) {
        for (let i = 0; i < 4; i++) {
          const u = s * (4.15 + i * 1.65);
          b.box(darkBrick, u, 0.56, 0.84, 0.26, 3.2, 0.5);
          b.box(darkBrick, u, 4.5, 0.84, 0.26, 9.7, 0.5);
          b.box(stone, u, 14.2, 0.86, 0.34, 0.22, 0.56);
        }
        b.box(brick, s * 9.55, 0.56, 0.8, 0.62, 13.9, 0.48);
        b.box('faience', s * 9.55, 2.2, 1.05, 0.22, 9.1, 0.05);
        for (let k = 0; k < 3; k++) {
          const u = s * (4.975 + k * 1.65);
          b.box(glass, u, 1.02, 0.65, 1.08, 2.7, 0.08);
          b.box(refl, u - 0.17, 1.14, 0.7, 0.28, 1.08, 0.025);
          b.box('ivory', u, 1.02, 0.69, 0.07, 2.7, 0.05);
          b.box('bronze', u, 2.06, 0.72, 1.04, 0.075, 0.05);
          b.box(stone, u, 0.86, 0.74, 1.26, 0.13, 0.3);
          b.box(stone, u, 3.72, 0.72, 1.26, 0.14, 0.24);
          for (let j = 0; j < 4; j++) {
            const yb = 4.8 + j * 2.5;
            b.box(glass, u, yb, 0.65, 1.05, 1.55, 0.08);
            b.box(refl, u - 0.16, yb + 0.1, 0.7, 0.26, 1.34, 0.025);
            b.box('ivory', u, yb, 0.71, 0.055, 1.55, 0.04);
            b.box(stone, u, yb - 0.13, 0.75, 1.25, 0.13, 0.28);
            b.box(stone, u, yb + 1.55, 0.72, 1.22, 0.11, 0.22);
          }
        }
        for (let j = 0; j < 4; j++) {
          const yb = 4.8 + j * 2.5;
          b.box(stone, s * 6.8, yb + 1.72, 0.62, 5.9, 0.16, 0.32);
        }
        // Wing sign panels in the band above the ground-floor windows.
        b.box(teal, s * 6.8, 3.86, 0.78, 3.2, 0.58, 0.22);
        b.sign(s * 6.8, 4.15, 0.895, 2.86, 0.5,
          s < 0 ? 'آموزش‌های تخصصی' : 'پژوهش و مشاوره',
          s < 0 ? 'PROFESSIONAL EDUCATION' : 'RESEARCH & CONSULTANCY',
          teal, '#fff0cf');
      }
      // Two monumental brick portal piers with tile inlays and diamonds.
      for (const s of [-1, 1]) {
        const u = s * 3.55;
        b.box(darkBrick, u, 0.28, 0.88, 0.95, 9.25, 0.68);
        b.box(stone, u, 0.28, 0.93, 1.11, 0.5, 0.84);
        b.box(stone, u, 9.28, 0.9, 1.12, 0.25, 0.78);
        b.box(teal, u, 1.05, 1.23, 0.32, 7.9, 0.03);
        for (let k = 0; k < 8; k++) {
          const y = 1.55 + k * 0.95;
          b.quad(k % 2 ? 'faience' : 'azure', [u, y + 0.32, 1.255],
            [u + 0.15, y, 1.255], [u, y - 0.32, 1.255], [u - 0.15, y, 1.255]);
        }
        // Wall lantern on each pier.
        b.box('bronze', u, 2.05, 1.26, 0.2, 0.16, 0.14);
        b.box('light', u, 2.21, 1.27, 0.24, 0.34, 0.18);
        b.box('bronze', u, 2.55, 1.27, 0.28, 0.1, 0.22);
      }
      b.box(stone, 0, 9.42, 0.82, 8.1, 0.38, 0.84);
      b.box('faience', 0, 9.8, 0.7, 7.5, 0.16, 0.48);
      // Pointed arch geometry: two circular arcs meeting at the apex.
      const a = 2.95, h = 3.25, c = (a * a - h * h) / (2 * a), R = a - c;
      // Tiled arch interior filled strip by strip to its curved top.
      for (let i = 0; i < 20; i++) {
        const u0 = -2.86 + i * 5.72 / 20, u1 = u0 + 5.72 / 20;
        const y0 = 5.5 + R * Math.sin(Math.acos(Math.max(-1, Math.min(1, (Math.abs(u0) - c) / R))));
        const y1 = 5.5 + R * Math.sin(Math.acos(Math.max(-1, Math.min(1, (Math.abs(u1) - c) / R))));
        b.quad(teal, [u0, 5.08, 0.7], [u1, 5.08, 0.7], [u1, y1, 0.7], [u0, y0, 0.7]);
      }
      // Eight-pointed star and nested tiles.
      const sy = 6.55, sv = 0.73;
      b.quad('faience', [0, sy + 1.35, sv], [1.35, sy, sv], [0, sy - 1.35, sv],
        [-1.35, sy, sv]);
      b.quad('azure', [-0.95, sy + 0.95, sv + 0.01], [0.95, sy + 0.95, sv + 0.01],
        [0.95, sy - 0.95, sv + 0.01], [-0.95, sy - 0.95, sv + 0.01]);
      b.quad('goldLight', [0, sy + 0.78, sv + 0.02], [0.78, sy, sv + 0.02],
        [0, sy - 0.78, sv + 0.02], [-0.78, sy, sv + 0.02]);
      b.quad('teal', [-0.52, sy + 0.52, sv + 0.03], [0.52, sy + 0.52, sv + 0.03],
        [0.52, sy - 0.52, sv + 0.03], [-0.52, sy - 0.52, sv + 0.03]);
      b.quad('ivory', [0, sy + 0.35, sv + 0.04], [0.35, sy, sv + 0.04],
        [0, sy - 0.35, sv + 0.04], [-0.35, sy, sv + 0.04]);
      for (const [u, y, col] of [[-2.05, 6.15, 'faience'], [2.05, 6.15, 'faience'],
        [-1.7, 7.3, 'goldLight'], [1.7, 7.3, 'goldLight']]) {
        b.quad(col, [u, y + 0.24, sv + 0.01], [u + 0.24, y, sv + 0.01],
          [u, y - 0.24, sv + 0.01], [u - 0.24, y, sv + 0.01]);
      }
      // Arch rim rods: stone outer band and glazed inner band.
      for (const s of [-1, 1]) {
        let prev;
        for (let i = 0; i <= 10; i++) {
          const phi = (i / 10) * Math.acos(-c / R);
          const p = [s * (c + R * Math.cos(phi)), 5.5 + R * Math.sin(phi), 0.79];
          if (prev) {
            b.rod('stoneRose', prev, p, 0.16, 0.16, 6);
            b.rod('faience', [prev[0], prev[1] - 0.12, 0.83],
              [p[0], p[1] - 0.12, 0.83], 0.075, 0.075, 5);
          }
          prev = p;
        }
      }
      // Ground-floor glazed foyer in bronze mullions.
      b.box('#17343d', 0, 0.56, 0.65, 5.7, 3.62, 0.1);
      for (let i = 0; i <= 6; i++) {
        b.box('bronze', -2.75 + i * 5.5 / 6, 0.56, 0.72, 0.075, 3.62, 0.06);
      }
      for (const y of [1.55, 2.85, 3.95]) {
        b.box('bronze', 0, y, 0.725, 5.55, 0.075, 0.055);
      }
      // Warm double doors and brass pulls under a transom.
      for (const s of [-1, 1]) {
        b.box('bronze', s * 0.5, 0.56, 0.75, 0.88, 2.62, 0.08);
        b.box(warm, s * 0.5, 0.68, 0.79, 0.72, 2.34, 0.04);
        b.box('#6e4b32', s * 0.5, 1.52, 0.815, 0.72, 0.11, 0.03);
        b.rod('bronze', [s * 0.16, 1.25, 0.86], [s * 0.16, 1.95, 0.86], 0.035, 0.035, 6);
      }
      b.box('#3a646a', 0, 3.2, 0.75, 1.76, 0.93, 0.06);
      // Main illuminated sign panel over the portal.
      b.box(teal, 0, 4.26, 0.75, 6.9, 0.88, 0.26);
      b.box('bronze', 0, 4.22, 0.79, 6.96, 0.08, 0.32);
      b.box('bronze', 0, 5.1, 0.79, 6.96, 0.08, 0.32);
      b.sign(0, 4.7, 0.89, 5.5, 0.8, 'مرکز آموزش دانشگاه شهید بهشتی',
        'SHAHID BEHESHTI UNIVERSITY · TRAINING CENTER', teal, '#fbe9bd');
      // Small admissions plaque by the left door.
      b.box('bronze', -2.55, 2.22, 0.775, 1.42, 0.44, 0.12);
      b.sign(-2.55, 2.44, 0.84, 1.25, 0.35, 'پذیرش و مشاوره', 'ADMISSIONS',
        '#0f3b43', '#fff0cf');
      // Entrance steps.
      b.box('stoneRose', 0, 0, 1.18, 5.5, 0.18, 1.06);
      b.box('stoneRose', 0, 0.18, 1.02, 4.9, 0.17, 0.74);
      b.box('stoneRose', 0, 0.35, 0.9, 4.3, 0.21, 0.5);
      // Roof cornice, faience band and bronze edge trim.
      b.box('faience', 0, 14.55, 0.46, 19.86, 0.2, 0.72);
      b.box('stoneRose', 0, 14.85, 0.48, 19.95, 0.28, 0.86);
      b.box('bronze', 0, 15.04, 0.5, 19.9, 0.08, 0.94);
    },
  },
  {
    // 10248 m, west open bay near the Shirin Asal pin (10249 m, 7 m E).
    // Honey stall and honeycomb display are original, not a surveyed shopfront.
    frame: '21I',
    pin: ['Valiasr · Shirin Asal Honeycomb', 'ولیعصر · کندوی شیرین عسل', 'shop',
      'Find the giant honey dipper above the jar and the golden comb cells beside it.',
      'Shirin Asal honey comb jar dipper bees شیرین عسل کندوی عسل طبیعی موم'],
    eye: [-0.15, 7.35], aim: [-0.1, 1.55], pitch: 0.08,
    solids: [[0, 0.3, 6.9, 0.6], [-1.85, 0.99, 2.05, 1.06],
      [1.75, 1.02, 2.85, 0.9], [-2.95, 0.82, 1.06, 0.82]],
    draw(b) {
      const honey = '#d9961f', amber = '#efb53a', dark = '#5b351d',
        paper = '#f8e7c0', wood = '#7b4b2b', deep = '#5f3a22';
      // Cream plaster bay wall with stone plinth and timber cornice.
      b.box('#f1dbb0', 0, -0.07, 0.21, 6.8, 2.64, 0.32);
      b.box('stoneRose', 0, -0.07, 0.36, 6.86, 0.53, 0.5);
      b.box('umber', 0, 2.48, 0.4, 6.84, 0.16, 0.4);
      b.box('umber', -3.25, 0.46, 0.42, 0.18, 2.02, 0.3);
      b.box('umber', 3.25, 0.46, 0.42, 0.18, 2.02, 0.3);
      // Honeycomb tile border under the cornice.
      for (let i = -5; i <= 5; i++) {
        const u = i * 0.6;
        b.box(i % 2 ? '#f3d488' : '#e8b84f', u, 2.26, 0.4, 0.32, 0.16, 0.09);
      }
      // Main shop sign.
      b.box('umber', 0, 2.58, 0.44, 3.85, 0.66, 0.28);
      b.box(deep, 0, 2.64, 0.45, 3.5, 0.54, 0.28);
      b.sign(0, 2.91, 0.595, 3.45, 0.62, 'شیرین عسل', 'SHIRIN ASAL · HONEY',
        '#6d3718', '#ffe9b5');

      // Left crate pedestal and giant honey jar.
      b.box('earth', -1.85, 0.46, 0.96, 1.36, 0.34, 0.9);
      b.box('umber', -1.85, 0.8, 0.99, 1.42, 0.08, 0.96);
      b.box(wood, -1.85, 0.56, 1.415, 1.2, 0.22, 0.05);
      b.lathe('#d99a25', -1.85, 1.02, 0.88, [[0.4, 0], [0.46, 0.07], [0.48, 0.42],
        [0.42, 0.64], [0.31, 0.8], [0.22, 0.9], [0.25, 0.97], [0.3, 1.0],
        [0.23, 1.05], [0, 1.06]], 14, 0.82);
      b.disc('umber', -1.85, 1.02, 1.9, 0.315, 0.265, 0.035, 10);
      b.disc('ivory', -1.85, 1.02, 1.93, 0.3, 0.25, 0.06, 10);
      b.box(paper, -1.85, 1.15, 1.395, 0.88, 0.42, 0.04);
      b.sign(-1.85, 1.36, 1.44, 0.78, 0.32, 'عسل طبیعی', 'PURE HONEY',
        paper, dark);
      // Oversized honey dipper rising from the jar, with dripping honey.
      b.rod('earth', [-1.85, 1.55, 1.02], [-1.85, 3.06, 1.02], 0.052, 0.038, 7);
      b.lathe('#d7a04b', -1.85, 1.02, 2.05, [[0.12, 0], [0.22, 0.05], [0.16, 0.12],
        [0.22, 0.19], [0.16, 0.26], [0.22, 0.33], [0.16, 0.4], [0.22, 0.47],
        [0.13, 0.54], [0.05, 0.6]], 10, 0.9);
      b.rod(honey, [-1.7, 2.42, 1.3], [-1.7, 2.15, 1.31], 0.045, 0.03, 6);
      b.rod(honey, [-1.7, 2.16, 1.31], [-1.8, 1.96, 1.33], 0.03, 0.02, 6);
      b.lathe(honey, -1.8, 1.33, 1.86, [[0, 0], [0.055, 0.05], [0.03, 0.11], [0, 0.15]], 7);
      b.box('goldLight', -1.63, 2.69, 1.22, 0.1, 0.05, 0.1);

      // Honeycomb panel on the right wall: rows of filled six-sided cells.
      b.box('umber', 1.75, 0.96, 0.44, 3.0, 1.46, 0.14);
      for (let r = 0; r < 3; r++) {
        const cy = 1.22 + r * 0.41;
        const count = r % 2 ? 4 : 5;
        for (let c = 0; c < count; c++) {
          const cu = 0.9 + c * 0.47 + (r % 2) * 0.235;
          if (cu > 3.02) continue;
          const col = (r + c) % 7 === 3 ? 'ivory' : ['#eab23a', '#d38a18', '#f2c65b'][(r + c) % 3];
          const col2 = (r + c) % 7 === 3 ? '#e8d4a2' : ['#dfa225', '#c47a12', '#edbd4c'][(r + c) % 3];
          b.quad(col, [cu, cy + 0.27, 0.55], [cu + 0.234, cy + 0.135, 0.55],
            [cu + 0.234, cy - 0.135, 0.55], [cu, cy - 0.27, 0.55]);
          b.quad(col2, [cu, cy + 0.27, 0.55], [cu, cy - 0.27, 0.55],
            [cu - 0.234, cy - 0.135, 0.55], [cu - 0.234, cy + 0.135, 0.55]);
        }
      }
      // Wooden counter with jars, honey bowl and sign.
      b.box(wood, 1.75, 0.46, 0.98, 2.75, 0.44, 0.78);
      b.box(deep, 1.75, 0.56, 1.38, 2.7, 0.32, 0.06);
      b.box('stoneRose', 1.75, 0.9, 1.0, 2.82, 0.08, 0.86);
      b.sign(1.75, 0.72, 1.432, 1.85, 0.36, 'عسل و موم', 'HONEY & COMB',
        deep, '#ffe8b2');
      const jars = [[0.68, 0.17, 0.4, '#e1a22a', 1.03], [1.16, 0.2, 0.52, '#d28a1a', 1.05],
        [1.64, 0.15, 0.34, '#efbb45', 1.02], [2.08, 0.19, 0.46, '#d9961f', 1.05],
        [2.62, 0.17, 0.42, '#e5aa2d', 1.06]];
      for (const [u, r, h, col, v] of jars) {
        b.lathe(col, u, v, 0.98, [[r * 0.82, 0], [r, 0.04], [r, h * 0.64],
          [r * 0.72, h * 0.82], [r * 0.5, h * 0.9], [r * 0.56, h], [0, h]], 10, 0.9);
        b.disc('ivory', u, v, 0.98 + h, r * 0.62, r * 0.56, 0.055, 10);
        b.disc('umber', u, v, 0.98 + h - 0.03, r * 0.64, r * 0.58, 0.03, 10);
        b.box(paper, u, 0.98 + h * 0.36, v + r * 0.9, r * 1.05, h * 0.3, 0.025);
      }
      b.lathe('bronze', 2.88, 1.05, 0.98, [[0.13, 0], [0.2, 0.1], [0.23, 0.18],
        [0.2, 0.2], [0.19, 0.15], [0.1, 0.06], [0, 0.04]], 10);
      b.rod('earth', [2.88, 1.14, 1.05], [3.02, 1.48, 1.05], 0.026, 0.018, 6);
      // Small honeycomb pieces and price tags on the counter.
      for (let i = 0; i < 3; i++) {
        b.box('#eab23a', 0.95 + i * 0.35, 1.0, 1.22, 0.2, 0.13, 0.16);
        b.box('#c47a12', 0.95 + i * 0.35, 1.07, 1.24, 0.16, 0.04, 0.12);
        b.box(paper, 0.95 + i * 0.35, 0.99, 1.43, 0.16, 0.11, 0.02);
      }
      // Left-hand stacked crates with a small jar on top.
      b.box('earth', -2.95, 0.46, 0.78, 1.0, 0.38, 0.72);
      b.box(wood, -2.95, 0.84, 0.78, 0.86, 0.34, 0.64);
      b.box('umber', -2.95, 1.18, 0.78, 0.94, 0.07, 0.72);
      b.lathe('#e0a12a', -2.95, 0.78, 1.25, [[0.15, 0], [0.19, 0.04], [0.18, 0.26],
        [0.12, 0.34], [0.14, 0.4], [0, 0.43]], 10, 0.85);
      b.disc('ivory', -2.95, 0.78, 1.67, 0.13, 0.11, 0.045, 10);
      b.box(paper, -2.95, 1.36, 0.95, 0.23, 0.16, 0.025);
      // Three little bees around the comb and jar.
      for (const [u, y, v] of [[-0.25, 2.32, 0.86], [0.32, 1.74, 1.12], [2.93, 2.48, 0.7]]) {
        b.box('#e5a62b', u, y, v, 0.17, 0.1, 0.09);
        b.box('umber', u - 0.04, y, v + 0.002, 0.035, 0.1, 0.094);
        b.box('umber', u + 0.04, y, v + 0.002, 0.035, 0.1, 0.094);
        b.quad('ivory', [u - 0.04, y + 0.09, v], [u - 0.2, y + 0.21, v - 0.06],
          [u - 0.01, y + 0.13, v - 0.02], [u + 0.04, y + 0.09, v]);
        b.quad('ivory', [u + 0.04, y + 0.09, v], [u + 0.21, y + 0.2, v - 0.05],
          [u + 0.15, y + 0.1, v - 0.02], [u + 0.08, y + 0.08, v]);
      }
    },
  },
  {
    // 10455 m, east wall beside ParkWay-ValiAsr Fire Station 88 (10466 m, 44 m E).
    // Original station vignette: apparatus bay, engine nose, hose tower and bell.
    frame: '21N',
    pin: ['Valiasr · Fire Station 88', 'ولیعصر · ایستگاه ۸۸ آتش‌نشانی', 'landmark',
      'Look for the red engine under the half-raised shutter and the hose coil on the tower.',
      'Fire Station 88 Parkway Valiasr Tehran fire brigade engine hose آتش‌نشانی ایستگاه ۸۸ پل پارک وی'],
    eye: [-0.9, 6.2], aim: [-0.1, 3.5], pitch: 0.22,
    solids: [[0, 0.5, 5.95, 1.0], [-0.5, 1.0, 3.25, 1.1],
      [-2.68, 1.08, 0.45, 0.5]],
    draw(b) {
      const red = '#b32724', deepRed = '#7a1f1d', tileRed = '#8f2421',
        cream = '#f1e2c3', glass = '#e5ad52', steel = '#c2c8ca', dark = '#151b1f';
      // Brick station house with stone plinth.
      b.box('bond', 0, -0.08, 0.32, 5.86, 8.8, 0.52);
      b.box('stoneRose', 0, -0.07, 0.4, 5.9, 0.62, 0.72);
      // Apparatus bay opening and red tile pilasters.
      b.box(dark, -0.5, 0.54, 0.6, 3.12, 3.96, 0.08);
      for (const u of [-2.27, 1.27]) {
        b.box(tileRed, u, 0.54, 0.68, 0.36, 4.45, 0.42);
        b.box('ivory', u - 0.1, 0.7, 0.9, 0.045, 4.1, 0.025);
        b.box('ivory', u + 0.1, 0.7, 0.9, 0.045, 4.1, 0.025);
        b.box(cream, u, 4.3, 0.7, 0.46, 0.2, 0.52);
      }
      b.box(deepRed, -0.5, 4.52, 0.66, 3.5, 0.48, 0.46);
      // Half-raised slatted shutter with steel bottom bar.
      for (let i = 0; i < 6; i++) {
        b.box(i % 2 ? '#b52c27' : '#9c211f', -0.5, 3.62 + i * 0.15, 0.66,
          3.1, 0.145, 0.06);
      }
      b.box('steel', -0.5, 3.52, 0.68, 3.14, 0.12, 0.11);
      // Fire engine nose beneath the shutter.
      b.box(red, -0.5, 0.82, 1.0, 2.48, 1.62, 0.54);
      b.box(red, -0.5, 2.36, 0.95, 2.22, 0.95, 0.44);
      b.box('ivory', -0.5, 1.12, 1.275, 2.3, 0.075, 0.03);
      b.box('#1f3d47', -0.5, 2.58, 1.18, 1.8, 0.5, 0.06);
      b.quad('#5c8d91', [-1.28, 2.62, 1.215], [-1.06, 2.62, 1.215],
        [-0.9, 3.04, 1.215], [-1.12, 3.04, 1.215]);
      b.quad('#5c8d91', [0.1, 2.62, 1.215], [0.32, 2.62, 1.215],
        [0.46, 3.04, 1.215], [0.24, 3.04, 1.215]);
      // Grille, chrome bars and bumper.
      b.box('steel', -0.5, 1.32, 1.3, 1.45, 0.62, 0.04);
      for (let i = 0; i < 5; i++) {
        b.box('#2c383c', -0.5, 1.37 + i * 0.105, 1.33, 1.32, 0.045, 0.025);
      }
      b.box('steel', -0.5, 1.34, 1.34, 0.07, 0.58, 0.025);
      b.box(steel, -0.5, 0.7, 1.33, 2.62, 0.24, 0.16);
      b.box('ivory', -0.5, 0.99, 1.31, 0.55, 0.16, 0.035);
      b.box(dark, -0.5, 1.06, 1.33, 0.46, 0.026, 0.012);
      b.box(dark, -0.5, 1.0, 1.33, 0.4, 0.024, 0.012);
      // Headlights, indicators and mirrors.
      for (const u of [-1.42, 0.42]) {
        b.rod('steel', [u, 1.62, 1.25], [u, 1.62, 1.34], 0.17, 0.17, 12);
        b.rod('goldLight', [u, 1.62, 1.34], [u, 1.62, 1.37], 0.115, 0.115, 12);
        b.rod('orange', [u, 1.31, 1.27], [u, 1.31, 1.34], 0.055, 0.055, 8);
      }
      for (const s of [-1, 1]) {
        const u = -0.5 + s * 1.43;
        b.rod(dark, [-0.5 + s * 1.2, 2.62, 1.02], [u, 2.62, 1.06], 0.035, 0.035, 5);
        b.box(red, u, 2.48, 1.06, 0.12, 0.3, 0.16);
      }
      // Roof light bar.
      b.box('steel', -0.5, 3.31, 1.02, 1.5, 0.1, 0.28);
      for (let i = 0; i < 4; i++) {
        const u = -1.02 + i * 0.345;
        b.box(i < 2 ? 'azure' : 'red', u, 3.41, 1.06, 0.29, 0.16, 0.22);
        b.box('light', u, 3.56, 1.06, 0.24, 0.025, 0.16);
      }
      // Personnel door under the tower.
      b.box(cream, 2.28, 0.55, 0.63, 1.04, 2.27, 0.14);
      b.box('#1d4e52', 2.28, 0.55, 0.7, 0.84, 2.14, 0.08);
      b.box('#2f6c6b', 2.28, 0.7, 0.745, 0.64, 0.86, 0.03);
      b.box('#18373c', 2.28, 1.8, 0.75, 0.62, 0.62, 0.035);
      b.box('bronze', 2.56, 1.28, 0.77, 0.07, 0.34, 0.06);
      b.box('bronze', 2.28, 2.54, 0.78, 0.72, 0.07, 0.06);
      // Brick tower with belfry, bell and roof finial.
      b.box(tileRed, 2.28, 4.95, 0.54, 1.2, 3.55, 0.7);
      b.box(cream, 2.28, 4.9, 0.58, 1.36, 0.18, 0.82);
      b.box(cream, 2.28, 7.0, 0.6, 1.32, 0.14, 0.8);
      b.box('#241b1c', 2.28, 8.52, 0.54, 1.02, 0.92, 0.56);
      for (const u of [1.81, 2.75]) {
        b.box(cream, u, 8.45, 0.54, 0.14, 1.08, 0.7);
      }
      b.rod('umber', [2.28, 9.32, 0.7], [2.28, 9.06, 0.7], 0.035, 0.035, 5);
      b.lathe('bronze', 2.28, 0.7, 8.74, [[0.21, 0], [0.17, 0.14], [0.08, 0.26],
        [0.04, 0.32], [0, 0.34]], 10, 0.9);
      for (const u of [1.9, 2.66]) {
        for (let k = 0; k < 4; k++) {
          b.box('umber', u, 8.58 + k * 0.2, 0.83, 0.11, 0.1, 0.04);
        }
      }
      b.box(cream, 2.28, 9.32, 0.55, 1.42, 0.2, 0.94);
      b.box(tileRed, 2.28, 9.52, 0.55, 1.1, 0.2, 0.75);
      b.box(cream, 2.28, 9.72, 0.55, 0.78, 0.14, 0.55);
      b.rod('bronze', [2.28, 9.86, 0.55], [2.28, 9.96, 0.55], 0.045, 0.01, 6);
      // Coiled hose on the tower face with bracket.
      b.box('umber', 2.28, 5.88, 0.92, 0.42, 0.1, 0.14);
      b.rod('ivory', [1.94, 6.28, 0.95], [2.62, 6.28, 0.95], 0.045, 0.045, 6);
      let prev;
      for (let i = 0; i <= 14; i++) {
        const t = i * Math.PI / 7;
        const p = [2.28 + 0.35 * Math.cos(t), 6.28 + 0.35 * Math.sin(t), 0.96];
        if (prev) {
          b.rod(i % 4 === 0 ? 'red' : 'ivory', prev, p, 0.075, 0.075, 6);
        }
        prev = p;
      }
      // Main station sign and locator plaque.
      b.box(deepRed, -0.5, 5.12, 0.72, 4.1, 1.2, 0.26);
      b.sign(-0.5, 5.72, 0.865, 3.78, 0.88, 'ایستگاه ۸۸ آتش‌نشانی',
        'FIRE STATION 88', deepRed, '#fff0cf');
      b.box(cream, -0.5, 6.38, 0.67, 2.3, 0.5, 0.18);
      b.sign(-0.5, 6.63, 0.77, 2.14, 0.4, 'پل پارک وی', 'PARKWAY', cream, '#6d1b1b');
      b.box(deepRed, 2.28, 2.7, 0.66, 1.42, 0.52, 0.18);
      b.sign(2.28, 2.96, 0.755, 1.28, 0.38, 'ورود پرسنل', 'CREW ENTRY',
        deepRed, '#fff0cf');
      // Two upper arched windows glowing amber.
      for (const u of [-1.55, 0.35]) {
        b.box(glass, u, 6.95, 0.62, 1.12, 1.15, 0.08);
        b.rod(glass, [u, 8.1, 0.58], [u, 8.1, 0.66], 0.48, 0.48, 16);
        b.box('ivory', u, 6.95, 0.67, 0.06, 1.15, 0.045);
        b.box('ivory', u, 7.5, 0.68, 1.08, 0.055, 0.045);
        b.box('stoneRose', u, 6.82, 0.73, 1.42, 0.13, 0.3);
        for (const s of [-1, 1]) {
          b.box(cream, u + s * 0.62, 6.95, 0.66, 0.14, 1.5, 0.24);
        }
        let last;
        for (let i = 0; i <= 8; i++) {
          const t = i * Math.PI / 8;
          const p = [u + 0.56 * Math.cos(t), 8.1 + 0.56 * Math.sin(t), 0.68];
          if (last) b.rod(cream, last, p, 0.08, 0.08, 5);
          last = p;
        }
      }
      // Cornice with corbels, downpipe and a red standpipe by the bay.
      for (let i = -4; i <= 4; i++) {
        b.box(cream, i * 0.63, 8.55, 0.64, 0.24, 0.13, 0.3);
      }
      b.box('stoneRose', 0, 8.68, 0.46, 5.94, 0.26, 0.86);
      b.box(tileRed, 0, 8.94, 0.46, 5.7, 0.1, 0.7);
      b.rod('steel', [-2.76, 0.34, 0.74], [-2.76, 8.1, 0.68], 0.055, 0.055, 6);
      b.rod(tileRed, [-2.68, 0.22, 1.08], [-2.68, 1.02, 1.08], 0.11, 0.095, 8);
      b.disc('iron', -2.68, 1.08, 0.0, 0.19, 0.19, 0.22, 10);
      b.disc('bronze', -2.68, 1.08, 1.02, 0.13, 0.13, 0.09, 10);
      b.rod('bronze', [-2.68, 0.78, 1.08], [-2.86, 0.78, 1.08], 0.055, 0.045, 6);
      b.rod('bronze', [-2.68, 0.78, 1.08], [-2.5, 0.78, 1.08], 0.055, 0.045, 6);
    },
  },
  {
    // 10490 m, west wall near Pop Stereo (10493 m, 9 m W) and Niavaran decor.
    // Retro sound-shop facade with a giant boombox is an original feature wall.
    frame: '21P',
    pin: ['Valiasr · Pop Stereo Sound Wall', 'ولیعصر · دیوار صوتی پاپ استریو', 'shop',
      'Find the giant cassette deck between twin speaker cones and the glowing equaliser bars.',
      'Pop Stereo cassette record boombox Niavaran music shop پاپ استریو نوار کاست صفحه لوازم صوتی نیاوران'],
    eye: [0.4, 6.0], aim: [0, 4.7], pitch: 0.19,
    solids: [[0, 0.5, 15.85, 1.0], [0, 1.18, 2.7, 1.05]],
    draw(b) {
      const cream = '#ecd8b4', teal = '#15545c', deep = '#0e3b42',
        orange = '#e48b32', plum = '#8a2d4a', brass = '#c6954f',
        dark = '#262e33', panel = '#343e44', glass = '#18363e';
      // Retro cream facade with stone base and teal upper band.
      b.box(cream, 0, -0.07, 0.3, 15.7, 9.35, 0.52);
      b.box('stoneRose', 0, -0.07, 0.38, 15.8, 0.63, 0.76);
      b.box(teal, 0, 7.92, 0.5, 15.8, 1.28, 0.3);
      b.box('bronze', 0, 7.84, 0.54, 15.84, 0.08, 0.38);
      b.box('bronze', 0, 9.2, 0.54, 15.84, 0.09, 0.38);
      // Mid cornice with orange stripe and lower trim.
      b.box('stoneRose', 0, 3.32, 0.62, 15.8, 0.16, 0.52);
      b.box(orange, 0, 3.48, 0.6, 15.7, 0.1, 0.4);
      b.box('#c9a97d', 0, 7.72, 0.54, 15.8, 0.12, 0.38);
      // Pilasters with cream bases and capitals.
      for (const u of [-7.38, -1.48, 1.48, 7.38]) {
        b.box(teal, u, 0.56, 0.62, 0.38, 7.1, 0.44);
        b.box('ivory', u, 0.48, 0.64, 0.5, 0.18, 0.56);
        b.box('ivory', u, 7.42, 0.64, 0.5, 0.2, 0.56);
        b.box('bronze', u, 1.05, 0.85, 0.06, 5.9, 0.04);
      }
      // Two large display windows with brass trims and stone sills.
      for (const s of [-1, 1]) {
        const u = s * 4.4;
        b.box(glass, u, 0.8, 0.65, 5.5, 2.48, 0.06);
        b.box('stoneRose', u, 0.56, 0.76, 5.72, 0.14, 0.48);
        b.box('ivory', u, 0.7, 0.76, 5.62, 0.09, 0.36);
        b.box('ivory', u, 3.29, 0.76, 5.62, 0.11, 0.36);
        b.box('bronze', u - 2.72, 0.7, 0.78, 0.11, 2.7, 0.28);
        b.box('bronze', u + 2.72, 0.7, 0.78, 0.11, 2.7, 0.28);
      }
      // Left window: twelve record sleeves and a large vinyl disc.
      const sleeves = ['#b43b45', '#d59a38', '#246a73', '#7a3a5b', '#e4d1a6', '#3b5577',
        '#cf6b36', '#2e7a66', '#c4a14a', '#8d3148', '#54707a', '#d8b673'];
      for (let r = 0; r < 2; r++) {
        for (let k = 0; k < 6; k++) {
          const u = -6.62 + k * 0.64, y = 0.96 + r * 1.07;
          const col = sleeves[r * 6 + k];
          b.box(col, u, y, 0.72, 0.54, 0.58, 0.05);
          b.box(r === 0 && k % 2 === 0 ? '#f3dfb4' : '#1f2528', u, y + 0.16,
            0.75, 0.23, 0.25, 0.025);
          b.box('ivory', u, y + 0.49, 0.75, 0.36, 0.035, 0.018);
        }
      }
      b.box('bronze', -4.95, 0.94, 0.72, 4.1, 0.05, 0.18);
      b.box('bronze', -4.95, 2.01, 0.72, 4.1, 0.05, 0.18);
      b.box('#f0dfb7', -2.38, 1.42, 0.71, 1.32, 1.32, 0.04);
      b.rod('#151b1f', [-2.38, 2.08, 0.74], [-2.38, 2.08, 0.8], 0.64, 0.64, 24);
      b.rod('#2b383d', [-2.38, 2.08, 0.8], [-2.38, 2.08, 0.812], 0.5, 0.5, 20);
      b.rod(orange, [-2.38, 2.08, 0.812], [-2.38, 2.08, 0.825], 0.22, 0.22, 16);
      b.rod(dark, [-2.38, 2.08, 0.825], [-2.38, 2.08, 0.83], 0.035, 0.035, 8);
      // Right window: eighteen cassette cases in three rows.
      const labels = ['#d59a38', '#b43b45', '#2e7a66', '#e4d1a6', '#3b5577', '#cf6b36'];
      for (let r = 0; r < 3; r++) {
        for (let k = 0; k < 6; k++) {
          const u = 2.05 + k * 0.92, y = 0.86 + r * 0.74;
          b.box('#232c30', u, y, 0.72, 0.62, 0.42, 0.06);
          b.box(labels[(k + r) % 6], u, y + 0.27, 0.755, 0.5, 0.11, 0.025);
          for (const s of [-1, 1]) {
            b.rod('ivory', [u + s * 0.14, y + 0.14, 0.755],
              [u + s * 0.14, y + 0.14, 0.775], 0.07, 0.07, 8);
            b.rod('#5f3a22', [u + s * 0.14, y + 0.14, 0.775],
              [u + s * 0.14, y + 0.14, 0.785], 0.03, 0.03, 6);
          }
        }
      }
      for (const y of [0.83, 1.57, 2.31]) {
        b.box('bronze', 4.4, y, 0.73, 5.0, 0.045, 0.16);
      }
      // Central entrance with warm doors, brass pulls and steps.
      b.box('bronze', 0, 0.56, 0.68, 2.3, 2.58, 0.16);
      b.box('#17343c', 0, 0.68, 0.77, 2.05, 1.98, 0.05);
      for (const s of [-1, 1]) {
        b.box('#d6a55f', s * 0.5, 0.74, 0.795, 0.87, 1.84, 0.035);
        b.box('#7d5739', s * 0.5, 1.5, 0.815, 0.87, 0.09, 0.025);
        b.rod('bronze', [s * 0.16, 1.25, 0.84], [s * 0.16, 1.95, 0.84], 0.035, 0.035, 6);
      }
      b.box('bronze', 0, 0.62, 0.8, 0.08, 2.1, 0.06);
      b.box('#3d6c72', 0, 2.74, 0.78, 1.95, 0.3, 0.05);
      b.box('fluorescent', 0, 2.62, 0.84, 1.72, 0.07, 0.05);
      b.box('stoneRose', 0, 0, 1.18, 2.6, 0.18, 0.98);
      b.box('stoneRose', 0, 0.18, 1.03, 2.25, 0.17, 0.68);
      b.box('stoneRose', 0, 0.35, 0.9, 1.95, 0.21, 0.42);
      // Frieze signs between cornice and boombox.
      b.box('bronze', -4.4, 3.84, 0.66, 3.58, 0.88, 0.18);
      b.sign(-4.4, 4.16, 0.76, 3.3, 0.62, 'نوار کاست و صفحه',
        'CASSETTES & RECORDS', plum, '#fff0d0');
      b.box('bronze', 4.4, 3.84, 0.66, 3.58, 0.88, 0.18);
      b.sign(4.4, 4.16, 0.76, 3.2, 0.62, 'لوازم صوتی', 'HI-FI & SOUND',
        teal, '#fff0d0');
      b.box('bronze', 0, 3.82, 0.66, 2.3, 0.68, 0.18);
      b.sign(0, 4.16, 0.76, 2.03, 0.54, 'تعمیر تخصصی', 'REPAIRS & SERVICE',
        '#c17a2a', '#231a16');
      // Side sound panels with retro equaliser bars.
      for (const s of [-1, 1]) {
        const u = s * 5.1;
        b.box(teal, u, 4.42, 0.64, 2.9, 3.1, 0.16);
        b.box('bronze', u, 4.42, 0.73, 3.02, 0.09, 0.18);
        b.box('bronze', u, 7.43, 0.73, 3.02, 0.09, 0.18);
        const heights = [1.15, 1.85, 2.45, 2.78, 2.35, 1.75, 1.05];
        for (let i = 0; i < 7; i++) {
          const bu = u + (i - 3) * 0.34, bh = heights[i];
          b.box(i % 2 ? orange : 'ivory', bu, 5.92 - bh / 2, 0.755, 0.17,
            bh, 0.07);
        }
      }
      // Giant boombox mounted over the entrance.
      b.box('bronze', 0, 4.72, 1.06, 5.48, 0.12, 0.76);
      b.box(dark, 0, 4.84, 1.04, 5.35, 2.0, 0.68);
      b.box('bronze', 0, 6.84, 1.06, 5.48, 0.13, 0.76);
      b.box(panel, 0, 4.86, 1.405, 5.15, 1.96, 0.04);
      // Twin speaker cones with rims and dust caps.
      for (const u of [-1.82, 1.82]) {
        b.rod('steel', [u, 5.86, 1.41], [u, 5.86, 1.46], 0.78, 0.78, 24);
        b.rod('#10171a', [u, 5.86, 1.46], [u, 5.86, 1.49], 0.71, 0.68, 24);
        b.rod('#39464b', [u, 5.86, 1.49], [u, 5.86, 1.56], 0.68, 0.26, 24);
        b.rod('#10171a', [u, 5.86, 1.56], [u, 5.86, 1.61], 0.24, 0.2, 16);
        b.rod('steel', [u, 5.86, 1.61], [u, 5.86, 1.63], 0.09, 0.07, 12);
      }
      // Central cassette deck: dial, window with reels, VU meters and keys.
      b.box('#171d20', 0, 5.02, 1.435, 1.9, 1.68, 0.05);
      b.box('#0d1316', 0, 5.76, 1.47, 1.56, 0.56, 0.04);
      b.box('#26444c', 0, 5.83, 1.495, 1.36, 0.42, 0.03);
      for (const s of [-1, 1]) {
        b.rod('ivory', [s * 0.34, 6.04, 1.5], [s * 0.34, 6.04, 1.53], 0.15, 0.15, 12);
        b.rod('#5f3a22', [s * 0.34, 6.04, 1.53], [s * 0.34, 6.04, 1.545], 0.06, 0.06, 8);
      }
      b.box('#2a1b1b', 0, 6.42, 1.47, 1.62, 0.15, 0.035);
      for (let i = 0; i < 7; i++) {
        b.box('goldLight', -0.63 + i * 0.21, 6.46, 1.495, 0.045, 0.075, 0.02);
      }
      for (const s of [-1, 1]) {
        b.box('ivory', s * 0.45, 5.46, 1.475, 0.72, 0.2, 0.025);
        b.box('#2b383d', s * 0.45, 5.54, 1.491, 0.03, 0.1, 0.012);
      }
      for (let i = 0; i < 6; i++) {
        b.box(['steel', 'orange', 'ivory', 'bronze', '#15545c', 'steel'][i],
          -0.68 + i * 0.272, 5.18, 1.48, 0.2, 0.15, 0.04);
      }
      b.box('bronze', 0, 5.07, 1.47, 1.6, 0.05, 0.03);
      // Handle, antenna and top controls.
      for (const s of [-1, 1]) {
        b.box('bronze', s * 1.55, 6.97, 1.05, 0.12, 0.72, 0.16);
      }
      b.rod('steel', [-1.55, 7.69, 1.05], [1.55, 7.69, 1.05], 0.09, 0.09, 8);
      b.box(dark, 0, 7.55, 1.05, 1.8, 0.11, 0.18);
      b.rod('steel', [2.25, 6.97, 1.05], [3.05, 8.05, 1.08], 0.027, 0.015, 5);
      b.rod('bronze', [2.25, 6.97, 1.05], [2.25, 7.08, 1.05], 0.06, 0.05, 7);
      // Main shop sign on the teal upper band with neon border.
      b.box(deep, 0, 8.02, 0.7, 4.85, 1.16, 0.14);
      b.box('goldLight', 0, 8.06, 0.79, 4.62, 0.045, 0.04);
      b.box('goldLight', 0, 9.14, 0.79, 4.62, 0.045, 0.04);
      for (const s of [-1, 1]) {
        b.box('goldLight', s * 2.31, 8.08, 0.79, 0.045, 1.08, 0.04);
      }
      b.sign(0, 8.58, 0.78, 4.55, 0.96, 'پاپ استریو', 'POP STEREO',
        deep, '#ffd27a');
    },
  },
];
