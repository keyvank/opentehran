// Segment 14 · 6500–7000 m (Vanak). Frames/walls: target/valiasr/14.txt and
// target/valiasr/frames.json. POIs from data/search.gz: official translation
// office 685 (6564 m), Ghanoon 24-hour pharmacy (6579 m), Shila fast food
// (6612 m), Vanak medical arcade / dispute council 25 (6715 m), Jeanswest and
// Negar Tower (6946–6950 m). Street fittings and reliefs are original
// interpretive scenes; no branch architecture is claimed from photos.
export default [
  {
    // 14C · 6566 m · 15E wall, 18 m wide, 6 m deep, 19 m building.
    frame: '14C',
    pin: ['Valiasr · Translation Office 685', 'ولیعصر · دارالترجمه رسمی ۶۸۵', 'shop',
      'An open dictionary, globe and notary seal above the street-side desks.',
      'Dar ol Tarjomeh 685 official translation office world languages Persian English دارالترجمه رسمی زبان‌های دنیا دفتر ترجمه ۶۸۵'],
    solids: [[0, 0.31, 18, 0.62], [-5.05, 0.92, 3.7, 1.0],
      [3.75, 1.3, 4.48, 2.12], [7.35, 1.15, 1.3, 1.4]],
    draw(b) {
      const ink = '#123a42', cream = '#f5e4bd', wood = '#5b4332';
      // Limestone wall, base plinth and stepped cornice.
      b.box('#c9b79f', 0, -0.08, 0.2, 17.9, 8.0, 0.4);
      b.box('#b39a7d', 0, -0.09, 0.31, 18, 0.78, 0.62);
      b.box('bronze', 0, 0.69, 0.44, 17.9, 0.09, 0.74);
      b.box('#e6d5b7', 0, 7.62, 0.55, 18, 0.24, 1.1);
      b.box('#d6c2a2', 0, 7.3, 0.48, 18, 0.32, 0.96);
      b.box('#b8a081', 0, 7.86, 0.4, 18, 0.1, 0.8);
      b.box('#1b4c56', 0, 4.02, 0.43, 17.9, 0.18, 0.86);
      b.box('bronze', 8.82, 0.7, 0.55, 0.14, 6.9, 0.55);

      // Main fascia board.
      b.box(ink, 0, 5.33, 0.67, 12.5, 1.55, 0.7);
      b.box('bronze', 0, 5.3, 1.04, 12.58, 0.07, 0.05);
      b.box('bronze', 0, 6.86, 1.04, 12.58, 0.07, 0.05);
      b.sign(0, 6.12, 1.055, 11.7, 1.02, 'دارالترجمه رسمی زبان‌های دنیا',
        'WORLD LANGUAGES TRANSLATION OFFICE', ink, cream);

      // Recessed wood portal with double doors and bronze pull bars.
      b.box(wood, -5.05, 0.55, 0.5, 4.25, 3.55, 0.35);
      b.box('#d8c4a4', -7.25, 0.55, 0.65, 0.32, 3.85, 0.72);
      b.box('#d8c4a4', -2.85, 0.55, 0.65, 0.32, 3.85, 0.72);
      for (const x of [-5.72, -4.38]) {
        b.box('#28525b', x, 0.72, 0.74, 1.24, 2.5, 0.14);
        b.box('bronze', x, 0.72, 0.82, 1.24, 0.34, 0.04);
        b.box('bronze', x, 2.75, 0.82, 1.24, 0.08, 0.04);
        b.box('#3e7078', x, 1.35, 0.815, 0.82, 0.88, 0.03);
        b.box('#3e7078', x, 2.3, 0.815, 0.82, 0.35, 0.03);
      }
      b.rod('bronze', [-5.1, 1.35, 0.88], [-5.1, 2.12, 0.88], 0.035);
      b.rod('bronze', [-5.0, 1.35, 0.88], [-5.0, 2.12, 0.88], 0.035);
      b.box('#1d4a52', -5.05, 3.28, 0.76, 2.78, 0.5, 0.16);
      b.sign(-5.05, 3.53, 0.85, 2.62, 0.4, 'ترجمه رسمی',
        'CERTIFIED TRANSLATION', '#1d4a52', '#eef2dc');
      b.box('#1b4c56', -5.05, 4.26, 0.58, 4.3, 0.74, 0.5);
      b.sign(-5.05, 4.63, 0.84, 4.02, 0.58, 'دفتر ترجمه رسمی ۶۸۵',
        'OFFICIAL TRANSLATION OFFICE 685', '#1b4c56', '#f5e1ae');
      b.box('#cbb391', -5.05, -0.05, 0.92, 3.7, 0.16, 1.0);

      // Display window with shelves of passports and dictionaries.
      b.box('#6a503d', -0.8, 0.8, 0.55, 3.42, 3.22, 0.58);
      b.box('#e6cf9e', -0.8, 0.96, 0.72, 2.98, 2.86, 0.2);
      for (const y of [1.48, 2.2, 2.86]) {
        b.box('umber', -0.8, y, 0.87, 2.82, 0.055, 0.34);
        for (let j = 0; j < 9; j++) {
          const x = -2.02 + j * 0.305;
          const h = [0.27, 0.21, 0.31, 0.24, 0.29, 0.22, 0.3, 0.25, 0.28][j];
          const col = ['#8e3937', '#1e5863', '#344a6e', '#c59b56', '#603f5d', '#eadcc0'][(j * 2 + Math.round(y * 10)) % 6];
          b.box(col, x, y + 0.055, 0.9, 0.22, h, 0.2);
          b.box('goldLight', x, y + 0.055 + h * 0.55, 0.905, 0.12, 0.035, 0.22);
        }
      }
      b.box('bronze', -0.8, 3.78, 0.86, 3.05, 0.09, 0.12);
      b.box('bronze', -0.8, 0.86, 0.86, 3.05, 0.1, 0.12);
      b.box('bronze', -2.42, 0.88, 0.86, 0.09, 2.85, 0.1);
      b.box('bronze', 0.82, 0.88, 0.86, 0.09, 2.85, 0.1);
      b.box('#1b4c56', -0.8, 4.38, 0.58, 3.4, 0.78, 0.52);
      b.sign(-0.8, 4.77, 0.85, 3.15, 0.6, 'ترجمه همه زبان‌ها', 'ALL LANGUAGES',
        '#1b4c56', '#f5e1ae');
      b.box('bronze', -0.8, 3.78, 0.86, 3.05, 0.09, 0.12);

      // Open dictionary sculpture on a deep plinth; pages curve towards the street.
      b.box('#594334', 3.75, -0.06, 1.3, 4.35, 0.72, 2.0);
      b.box('#dcc7a5', 3.75, 0.66, 1.3, 4.48, 0.16, 2.12);
      b.box('#7c322f', 3.75, 0.06, 2.32, 3.45, 0.4, 0.08);
      b.box('bronze', 3.75, 0.42, 2.325, 3.55, 0.055, 0.09);
      for (const x of [2.6, 3.75, 4.9]) b.box('bronze', x, 0.17, 2.37, 0.16, 0.16, 0.04);
      b.box('#6f4d37', 3.75, 0.82, 1.42, 0.16, 2.25, 0.24);
      for (const s of [-1, 1]) {
        for (let i = 0; i < 4; i++) {
          const t0 = i / 4, t1 = (i + 1) / 4;
          const u0 = 3.75 + s * 1.72 * t0, u1 = 3.75 + s * 1.72 * t1;
          const vf0 = 1.42 + 0.48 * t0 - 0.12 * Math.sin(Math.PI * t0);
          const vf1 = 1.42 + 0.48 * t1 - 0.12 * Math.sin(Math.PI * t1);
          const vb0 = vf0 - 0.13, vb1 = vf1 - 0.13;
          const yb0 = 0.83 + 0.03 * t0, yb1 = 0.83 + 0.03 * t1;
          const yt0 = 3.1 - 0.14 * t0 * t0, yt1 = 3.1 - 0.14 * t1 * t1;
          b.quad('#f3e3c1', [u0, yb0, vf0 + 0.01], [u1, yb1, vf1 + 0.01],
            [u1, yt1, vf1 + 0.01], [u0, yt0, vf0 + 0.01]);
          b.quad('#d8c49d', [u0, yt0, vf0], [u1, yt1, vf1], [u1, yt1, vb1], [u0, yt0, vb0]);
          if (i === 3) {
            b.quad('#d8c49d', [u1, yb1, vf1], [u1, yb1, vb1], [u1, yt1, vb1], [u1, yt1, vf1]);
          }
          b.quad('#8b3732', [u0, yb0 - 0.04, vb0 - 0.04], [u1, yb1 - 0.04, vb1 - 0.04],
            [u1, yt1 + 0.09, vb1 - 0.04], [u0, yt0 + 0.09, vb0 - 0.04]);
          if (i === 3) {
            b.quad('#6d2927', [u1, yb1 - 0.04, vb1 - 0.04], [u1, yb1, vf1],
              [u1, yt1 + 0.09, vf1], [u1, yt1 + 0.09, vb1 - 0.04]);
          }
        }
        for (let k = 0; k < 6; k++) {
          const y = 1.22 + k * 0.28;
          const tA = k % 3 === 0 ? 0.14 : 0.1;
          const tB = k % 2 === 0 ? 0.86 : 0.76;
          const uA = 3.75 + s * 1.72 * tA, uB = 3.75 + s * 1.72 * tB;
          const vA = 1.42 + 0.48 * tA - 0.12 * Math.sin(Math.PI * tA) + 0.025;
          const vB = 1.42 + 0.48 * tB - 0.12 * Math.sin(Math.PI * tB) + 0.025;
          b.quad('#6a5847', [uA, y, vA], [uB, y, vB], [uB, y + 0.045, vB], [uA, y + 0.045, vA]);
        }
        if (s > 0) {
          b.quad('#8f3038', [4.025, 2.62, 1.56], [4.404, 2.62, 1.61],
            [4.404, 2.98, 1.61], [4.025, 2.98, 1.56]);
        }
      }
      for (let i = 0; i < 4; i++) {
        const y0 = 3.02 - i * 0.42, y1 = y0 - 0.42;
        const v0 = 1.64 + i * 0.025;
        b.quad(i % 2 ? '#a92d35' : '#bf3b42', [4.02, y0, v0], [4.19, y0, v0],
          [4.19, y1, v0 + 0.025], [4.02, y1, v0 + 0.025]);
      }
      // Notary seal with ring, plate, lettering and corner stars.
      for (let i = 0; i < 18; i++) {
        const a = i * Math.PI / 9, c = (i + 1) * Math.PI / 9;
        b.rod('bronze', [3.75 + 0.72 * Math.cos(a), 4.35 + 0.72 * Math.sin(a), 0.9],
          [3.75 + 0.72 * Math.cos(c), 4.35 + 0.72 * Math.sin(c), 0.9], 0.036, 0.036, 5);
      }
      b.box('#1d4a52', 3.75, 3.99, 0.82, 1.12, 0.72, 0.16);
      b.sign(3.75, 4.35, 0.91, 1.02, 0.45, 'رسمی', 'OFFICIAL', '#1d4a52', '#f1d999');
      for (const [dx, dy] of [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]]) {
        b.box('goldLight', 3.75 + dx, 4.31 + dy, 0.92, 0.08, 0.08, 0.04);
      }

      // Terrestrial globe on a turned bronze pedestal.
      b.lathe('bronze', 7.35, 1.15, -0.05, [[0.5, 0], [0.52, 0.12], [0.36, 0.24],
        [0.22, 0.38], [0.2, 0.65], [0.11, 0.82], [0.18, 0.96], [0.12, 1.08]], 12);
      b.ball('#2c7a86', 7.35, 2.48, 1.15, 1.0, 1.0, 1.0, 14);
      for (let i = 0; i < 20; i++) {
        const a = i * Math.PI / 10, c = (i + 1) * Math.PI / 10;
        b.rod('bronze', [7.35 + 1.13 * Math.cos(a), 2.48 + 1.13 * Math.sin(a), 1.15],
          [7.35 + 1.13 * Math.cos(c), 2.48 + 1.13 * Math.sin(c), 1.15], 0.028, 0.028, 5);
      }
      for (let i = 0; i < 18; i++) {
        const a = i * Math.PI / 9, c = (i + 1) * Math.PI / 9;
        b.rod('bronze', [7.35 + 1.05 * Math.cos(a), 2.48, 1.15 + 1.05 * Math.sin(a)],
          [7.35 + 1.05 * Math.cos(c), 2.48, 1.15 + 1.05 * Math.sin(c)], 0.023, 0.023, 4);
      }
      const conts = [[-0.28, 0.18, -0.52, 0.36, 2, 3], [0.2, 0.68, -0.06, 0.46, 2, 2],
        [-0.68, -0.32, -0.38, 0.46, 2, 2], [0.34, 0.6, -0.52, -0.32, 1, 1]];
      for (let c = 0; c < conts.length; c++) {
        const a0 = conts[c][0], a1 = conts[c][1], b0 = conts[c][2], b1 = conts[c][3];
        const nu = conts[c][4], nv = conts[c][5];
        for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
          const du = [a0 + (a1 - a0) * i / nu, a0 + (a1 - a0) * (i + 1) / nu,
            a0 + (a1 - a0) * (i + 1) / nu, a0 + (a1 - a0) * i / nu];
          const dy = [b0 + (b1 - b0) * j / nv, b0 + (b1 - b0) * j / nv,
            b0 + (b1 - b0) * (j + 1) / nv, b0 + (b1 - b0) * (j + 1) / nv];
          const pts = [];
          for (let k = 0; k < 4; k++) {
            const q = Math.max(0.02, 1.03 * 1.03 - du[k] * du[k] - dy[k] * dy[k]);
            pts.push([7.35 + du[k], 2.48 + dy[k], 1.15 + Math.sqrt(q)]);
          }
          b.quad((i + j + c) % 3 === 0 ? '#6f9e6c' : 'leaf', pts[0], pts[1], pts[2], pts[3]);
        }
      }
      b.ball('bronze', 7.35, 3.59, 1.15, 0.08);
      b.ball('bronze', 7.35, 1.37, 1.15, 0.09);
      // Wall sconce on the left pier.
      b.box('bronze', -8.2, 2.7, 0.65, 0.24, 0.5, 0.24);
      b.ball('goldLight', -8.2, 3.05, 0.7, 0.16, 0.2, 0.16, 8);
    },
  },
  {
    // 14D · 6591 m · 21E wall, 12 m wide, 1.5 m deep, 13 m building.
    frame: '14D',
    pin: ['Valiasr · Ghanoon Night Pharmacy', 'ولیعصر · داروخانه شبانه‌روزی قانون', 'shop',
      'A gilded crescent wraps a green cross above a bronze mortar and pestle.',
      'Ghanoon pharmacy 24 hours drugstore داروخانه شبانه‌روزی قانون نسخه‌پیچی'],
    solids: [[0, 0.28, 12, 0.56], [-4.3, 0.73, 3.16, 0.9],
      [-1.0, 0.78, 2.6, 0.84], [2.55, 0.9, 4.5, 1.12]],
    draw(b) {
      const deep = '#0f3b35', green = '#39dc8f';
      // Deep-green wall, plinth, deco fins and mouldings.
      b.box('#123f38', 0, -0.08, 0.19, 12, 7.7, 0.38);
      b.box('#c9b18c', 0, -0.09, 0.28, 12, 0.62, 0.56);
      b.box('bronze', 0, 0.5, 0.44, 12, 0.08, 0.72);
      b.box('#e6d3b0', 0, 5.79, 0.52, 12, 0.2, 1.04);
      b.box('#c5ab85', 0, 5.99, 0.42, 12, 0.12, 0.84);
      b.box('#e6d3b0', 0, 7.44, 0.44, 12, 0.16, 0.88);
      for (const x of [-5.25, -2.75, 0, 2.75, 5.25]) {
        b.box('#1e534a', x, 6.12, 0.43, 0.18, 1.32, 0.48);
      }
      b.box('#1e534a', 0, 6.74, 0.43, 10.7, 0.14, 0.48);
      for (const x of [-4, -1.375, 1.375, 4]) {
        b.box('#0b2f2a', x, 6.2, 0.42, 1.9, 0.9, 0.1);
        for (let k = 0; k < 4; k++) {
          b.box('#796b56', x, 6.34 + k * 0.2, 0.48, 1.82, 0.045, 0.06);
        }
      }
      // Main fascia.
      b.box('#e2cea8', 0, 4.54, 0.55, 11.9, 1.24, 0.98);
      b.box(deep, 0, 4.65, 0.97, 11.45, 1.0, 0.08);
      b.sign(0, 5.15, 1.02, 11.15, 0.86, 'داروخانه شبانه‌روزی قانون',
        'GHANOON 24-HOUR PHARMACY', deep, '#f6e7b8');

      // Left display window: back-lit shelves of jars, bottles and boxes.
      b.box('#d7c09b', -4.3, 0.72, 0.49, 3.16, 2.9, 0.78);
      b.box('#e8d2a0', -4.3, 0.9, 0.68, 2.72, 2.48, 0.22);
      for (let r = 0; r < 3; r++) {
        const sy = 1.44 + r * 0.66;
        b.box('umber', -4.3, sy, 0.86, 2.64, 0.055, 0.32);
        for (let j = 0; j < 9; j++) {
          const x = -5.44 + j * 0.285;
          const h = [0.26, 0.2, 0.31, 0.23, 0.28, 0.2, 0.3, 0.24, 0.27][(j + r) % 9];
          const col = ['#9e3c3a', '#1f6170', '#d1a958', '#5d3f63', '#f0e5cb', '#3c758d'][(j + 2 * r) % 6];
          b.box(col, x, sy + 0.055, 0.9, 0.17, h, 0.18);
          b.box('#f8efd7', x, sy + 0.055 + h, 0.9, 0.12, 0.065, 0.14);
        }
      }
      b.box('bronze', -4.3, 3.56, 0.84, 2.9, 0.08, 0.12);
      b.box('bronze', -4.3, 0.72, 0.84, 2.9, 0.1, 0.12);
      b.box('bronze', -5.8, 0.76, 0.84, 0.09, 2.84, 0.11);
      b.box('bronze', -2.8, 0.76, 0.84, 0.09, 2.84, 0.11);
      b.box('#e2cea8', -4.3, 3.72, 0.59, 3.12, 0.7, 0.68);
      b.box(deep, -4.3, 3.79, 0.9, 2.9, 0.55, 0.08);
      b.sign(-4.3, 4.06, 0.95, 2.72, 0.46, 'دارو و لوازم بهداشتی',
        'MEDICINE & CARE', deep, '#f5e3b2');

      // Entrance portal with illuminated glass leaves and prescription transom.
      b.box('#d7c09b', -1.0, 0.06, 0.53, 2.5, 3.6, 0.56);
      b.box('#153c38', -1.0, 0.14, 0.8, 2.12, 2.95, 0.1);
      for (const x of [-1.53, -0.47]) {
        b.box('goldLight', x, 0.28, 0.87, 0.96, 2.02, 0.06);
        b.box('#24574f', x, 0.2, 0.88, 1.02, 0.1, 0.1);
        b.box('#24574f', x, 2.28, 0.88, 1.02, 0.1, 0.1);
      }
      b.box('#24574f', -1.0, 0.2, 0.89, 0.1, 2.2, 0.1);
      b.box('#24574f', -1.0, 1.25, 0.885, 2.02, 0.08, 0.09);
      b.rod('bronze', [-1.14, 1.05, 0.93], [-1.14, 1.65, 0.93], 0.036);
      b.rod('bronze', [-0.86, 1.05, 0.93], [-0.86, 1.65, 0.93], 0.036);
      b.box('#e2cea8', -1.0, 3.13, 0.83, 2.06, 0.45, 0.12);
      b.box(deep, -1.0, 3.17, 0.89, 1.9, 0.37, 0.06);
      b.sign(-1.0, 3.36, 0.925, 1.82, 0.31, 'نسخه‌پیچی', 'PRESCRIPTIONS',
        deep, '#f6e5b4');
      b.box('#c9ae88', -1.0, -0.06, 0.78, 2.6, 0.18, 0.84);

      // Right relief panel: ogee-like crescent hugging a glowing medical cross.
      b.box('#0b2e2c', 2.55, 0.68, 0.52, 4.38, 3.82, 0.42);
      b.box('#174743', 2.55, 0.76, 0.74, 4.1, 3.62, 0.06);
      const ocx = 2.15, ocy = 3.0, orad = 1.15;
      const icx = 2.51, icy = 3.08, irad = 0.97;
      const cox = icx - ocx, coy = icy - ocy;
      for (let i = 0; i < 22; i++) {
        const a = -Math.PI / 2 + i * 2 * Math.PI / 22;
        const c = a + 2 * Math.PI / 22;
        const dx = Math.cos(a), dy = Math.sin(a);
        const cx = Math.cos(c), cy = Math.sin(c);
        const d1 = cox * dx + coy * dy;
        const d2 = cox * cx + coy * cy;
        const q1 = irad * irad - (cox * cox + coy * coy) + d1 * d1;
        const q2 = irad * irad - (cox * cox + coy * coy) + d2 * d2;
        if (q1 <= 0 || q2 <= 0) continue;
        const t1 = d1 + Math.sqrt(q1), t2 = d2 + Math.sqrt(q2);
        if (t1 > orad - 0.025 || t2 > orad - 0.025) continue;
        const oa = [ocx + orad * dx, ocy + orad * dy, 1.02];
        const ob = [ocx + orad * cx, ocy + orad * cy, 1.02];
        const ia = [ocx + t1 * dx, ocy + t1 * dy, 1.02];
        const ib = [ocx + t2 * cx, ocy + t2 * cy, 1.02];
        b.quad('#f2d285', oa, ob, ib, ia);
        b.quad('#c9a25b', [oa[0], oa[1], 0.9], [ob[0], ob[1], 0.9], ob, oa);
        b.quad('#a37e43', [ia[0], ia[1], 0.9], [ib[0], ib[1], 0.9], ib, ia);
      }
      b.box(green, 3.12, 2.48, 1.0, 0.34, 1.04, 0.18);
      b.box(green, 3.12, 2.83, 1.0, 0.94, 0.34, 0.18);
      b.box('light', 3.12, 2.78, 1.1, 0.16, 0.44, 0.04);
      b.box('light', 3.12, 2.9, 1.1, 0.44, 0.16, 0.04);
      // Mortar and pestle on the lower ledge of the panel.
      b.lathe('bronze', 2.55, 0.95, 0.76, [[0.26, 0], [0.34, 0.08], [0.5, 0.38],
        [0.46, 0.5], [0.42, 0.5], [0.39, 0.4], [0.18, 0.15], [0, 0.13]], 12);
      b.disc('#1b3e37', 2.55, 0.95, 1.22, 0.4, 0.4, 0.03, 10);
      b.rod('bronze', [2.55, 1.55, 0.95], [3.22, 2.38, 1.0], 0.085, 0.06, 7);
      b.ball('bronze', 3.22, 2.41, 1.0, 0.11, 0.11, 0.09, 8);
      // Vertical night-service lightbox and exterior cross.
      b.box('#e2cea8', 5.35, 1.12, 0.65, 1.08, 2.35, 0.3);
      b.box(deep, 5.35, 1.2, 0.81, 0.9, 2.15, 0.06);
      b.sign(5.35, 2.28, 0.85, 0.8, 1.92, 'شبانه‌روزی', 'OPEN 24 HOURS',
        deep, '#f6e5b4');
      b.box(green, 5.35, 3.72, 0.7, 0.18, 0.68, 0.16);
      b.box(green, 5.35, 3.97, 0.7, 0.62, 0.18, 0.16);
    },
  },
  {
    // 14E · 6610 m · 33E wall, 13 m wide, 2.5 m deep, 16 m building.
    frame: '14E',
    pin: ['Valiasr · Shila Fast Food', 'ولیعصر · فست فود شیلا', 'food',
      'A giant sesame burger, soda cup and striped awning over the takeaway counter.',
      'Shila fast food burger sandwich fries drink فست فود شیلا برگر ساندویچ سیب‌زمینی نوشیدنی'],
    solids: [[0, 0.31, 13, 0.62], [-5.78, 0.5, 1.36, 0.64],
      [-3.75, 1.0, 2.9, 1.1], [-0.75, 0.5, 3.25, 0.62], [3.7, 1.35, 5.22, 2.12]],
    draw(b) {
      const red = '#a52f32', cream = '#f4e1bb', teal = '#1c5360', ink = '#173c46';
      // Cream facade with red plinth and teal cornice.
      b.box('#f1e0c0', 0, -0.08, 0.2, 13, 8.1, 0.4);
      b.box('#a63234', 0, -0.09, 0.31, 13, 0.68, 0.62);
      b.box('#f3dfb5', 0, 0.56, 0.32, 13, 0.09, 0.64);
      b.box(teal, 0, 7.56, 0.55, 13, 0.46, 1.1);
      b.box('#e8c986', 0, 7.5, 0.59, 13, 0.1, 1.18);
      b.box(cream, 0, 6.92, 0.47, 13, 0.22, 0.94);
      for (let i = 0; i < 7; i++) {
        b.box(teal, -5.4 + i * 1.8, 6.94, 0.45, 0.55, 0.42, 0.1);
      }
      // Main sign board.
      b.box('#f1dfbd', 0, 5.35, 0.58, 12.3, 1.55, 0.92);
      b.box(red, 0, 5.45, 0.99, 11.9, 1.35, 0.1);
      b.sign(0, 6.12, 1.05, 11.55, 1.05, 'فست فود شیلا', 'SHILA FAST FOOD',
        red, '#fff1cf');

      // Narrow left window with takeaway cups on a shelf.
      b.box(teal, -5.78, 0.82, 0.5, 1.28, 2.62, 0.6);
      b.box('#e9c77f', -5.78, 0.98, 0.7, 1.02, 2.3, 0.2);
      b.box('umber', -5.78, 1.55, 0.83, 1.0, 0.05, 0.24);
      b.box(red, -6.05, 1.6, 0.83, 0.3, 0.42, 0.2);
      b.box(cream, -5.72, 1.6, 0.83, 0.28, 0.34, 0.2);
      b.box('#e8b344', -5.42, 1.6, 0.83, 0.22, 0.38, 0.2);
      b.box('goldLight', -5.78, 3.22, 0.78, 0.86, 0.05, 0.06);
      b.box('#d9c49d', -5.78, 0.78, 0.78, 1.38, 0.1, 0.7);

      // Entrance portal with glass doors and brass pulls.
      b.box(teal, -3.75, 0.02, 0.52, 2.78, 3.42, 0.62);
      b.box('#12363f', -3.75, 0.12, 0.82, 2.36, 2.98, 0.12);
      for (const x of [-4.42, -3.08]) {
        b.box('goldLight', x, 0.24, 0.87, 1.06, 2.02, 0.07);
        b.box(teal, x, 0.16, 0.9, 1.12, 0.1, 0.1);
        b.box(teal, x, 2.22, 0.9, 1.12, 0.1, 0.1);
      }
      b.box(teal, -3.75, 0.16, 0.91, 0.12, 2.16, 0.1);
      b.box(teal, -3.75, 1.17, 0.9, 2.26, 0.09, 0.1);
      b.rod('bronze', [-3.9, 1.02, 0.95], [-3.9, 1.64, 0.95], 0.035);
      b.rod('bronze', [-3.6, 1.02, 0.95], [-3.6, 1.64, 0.95], 0.035);
      b.box('#e9c77f', -3.75, 2.76, 0.88, 2.12, 0.32, 0.08);
      b.box(teal, -3.75, 2.76, 0.9, 2.22, 0.06, 0.1);
      b.box('#e7c27c', -3.75, 3.42, 0.64, 2.9, 0.08, 0.72);
      b.box('#8f2e31', -3.75, -0.07, 1.0, 2.9, 0.16, 1.1);

      // Striped awning over the entrance with scalloped valance.
      for (let i = 0; i < 10; i++) {
        const x0 = -5.2 + i * 0.29, x1 = x0 + 0.29;
        const col = i % 2 ? cream : red;
        b.quad(col, [x0, 3.78, 0.42], [x1, 3.78, 0.42], [x1, 3.22, 1.82], [x0, 3.22, 1.82]);
        b.quad(col, [x0, 3.22, 1.82], [x1, 3.22, 1.82], [x1, 3.04, 1.82], [x0, 3.04, 1.82]);
      }
      b.rod('bronze', [-5.16, 3.28, 1.76], [-5.0, 3.95, 0.42], 0.028);
      b.rod('bronze', [-2.34, 3.28, 1.76], [-2.5, 3.95, 0.42], 0.028);
      b.box('goldLight', -3.75, 3.2, 1.62, 2.6, 0.04, 0.07);

      // Retro tile band above the awning.
      for (let r = 0; r < 2; r++) for (let i = 0; i < 12; i++) {
        const x = -6.28 + i * 0.43;
        const col = (i + r) % 3 === 0 ? red : (i + r) % 3 === 1 ? teal : cream;
        b.box(col, x, 4.12 + r * 0.37, 0.44, 0.41, 0.34, 0.08);
      }

      // Centre display window with warm shelves of meal boxes.
      b.box(teal, -0.75, 0.72, 0.5, 3.25, 2.94, 0.6);
      b.box('#e9c77f', -0.75, 0.9, 0.68, 2.82, 2.52, 0.2);
      for (let r = 0; r < 3; r++) {
        const sy = 1.46 + r * 0.67;
        b.box('umber', -0.75, sy, 0.85, 2.74, 0.055, 0.3);
        for (let j = 0; j < 7; j++) {
          const x = -1.78 + j * 0.34;
          const hgt = [0.22, 0.3, 0.25, 0.34, 0.21, 0.29, 0.24][(j + r) % 7];
          const col = [red, cream, teal, '#e0a63e', '#7a3b35', '#3f7b66'][(j + 2 * r) % 6];
          b.box(col, x, sy + 0.055, 0.9, 0.25, hgt, 0.2);
          b.box('#fff2d0', x, sy + 0.055 + hgt * 0.6, 0.905, 0.14, 0.055, 0.21);
        }
      }
      b.box('#d9c49d', -0.75, 0.72, 0.84, 3.05, 0.09, 0.12);
      b.box('#d9c49d', -0.75, 3.58, 0.84, 3.05, 0.09, 0.12);
      b.box('#d9c49d', -2.32, 0.76, 0.84, 0.09, 2.86, 0.1);
      b.box('#d9c49d', 0.82, 0.76, 0.84, 0.09, 2.86, 0.1);

      // Serving counter with checker front.
      b.box(red, 3.7, -0.05, 1.35, 5.1, 0.56, 2.0);
      b.box('#e8d2a7', 3.7, 0.5, 1.35, 5.22, 0.14, 2.12);
      for (let i = 0; i < 12; i++) {
        const x = 1.36 + i * 0.425;
        b.box(i % 2 ? cream : teal, x, 0.2, 2.38, 0.4, 0.24, 0.06);
      }
      b.box('#d9c49d', 3.7, 0.09, 2.39, 5.0, 0.08, 0.08);
      for (let r = 0; r < 2; r++) for (let i = 0; i < 12; i++) {
        const x = 1.36 + i * 0.425;
        b.box((i + r) % 2 ? cream : '#2a7a78', x, 2.66 + r * 0.28, 0.44, 0.4, 0.25, 0.08);
      }

      // Menu board with header and three trade signs.
      b.box('#123b46', 3.7, 3.28, 0.53, 5.1, 1.72, 0.46);
      b.box('#e7c27c', 3.7, 3.31, 0.77, 5.18, 0.06, 0.05);
      b.box('#e7c27c', 3.7, 4.94, 0.77, 5.18, 0.06, 0.05);
      b.sign(3.7, 4.58, 0.78, 2.4, 0.48, 'منو', 'MENU', '#123b46', '#ffe4a3');
      b.sign(1.95, 3.88, 0.78, 1.55, 0.62, 'برگر', 'BURGER', '#123b46', '#fff1cf');
      b.sign(3.7, 3.88, 0.78, 1.55, 0.62, 'سیب‌زمینی', 'FRIES', '#123b46', '#fff1cf');
      b.sign(5.45, 3.88, 0.78, 1.55, 0.62, 'نوشیدنی', 'DRINKS', '#123b46', '#fff1cf');
      for (const x of [1.95, 3.7, 5.45]) {
        for (let k = 0; k < 2; k++) {
          b.box('#d8c39a', x, 3.35 + k * 0.12, 0.79, 1.1 - k * 0.25, 0.035, 0.03);
        }
      }
      b.ball('goldLight', 1.25, 4.9, 0.8, 0.06, 0.06, 0.06, 6);
      b.ball('goldLight', 6.15, 4.9, 0.8, 0.06, 0.06, 0.06, 6);

      // Giant stacked burger on the counter.
      b.lathe('#d9964a', 2.85, 1.35, 0.65, [[0.66, 0], [0.86, 0.08], [0.9, 0.2], [0.74, 0.28]], 14);
      b.disc('umber', 2.85, 1.35, 0.93, 0.92, 0.92, 0.22, 14);
      b.box('#f4c34e', 2.85, 1.13, 1.35, 1.58, 0.06, 1.58);
      b.disc('leaf', 2.85, 1.35, 1.17, 0.94, 0.94, 0.08, 14);
      for (let i = 0; i < 12; i++) {
        const a = i * Math.PI / 6;
        b.ball(i % 2 ? '#6fa44f' : 'leaf', 2.85 + 0.94 * Math.cos(a), 1.21,
          1.35 + 0.94 * Math.sin(a), 0.15, 0.075, 0.15, 6);
      }
      b.disc('red', 2.85, 1.35, 1.25, 0.88, 0.88, 0.09, 14);
      b.disc('#f1e4ce', 2.85, 1.35, 1.34, 0.85, 0.85, 0.05, 14);
      b.lathe('#dc9a4c', 2.85, 1.35, 1.39, [[0.86, 0], [0.86, 0.08], [0.78, 0.24],
        [0.56, 0.4], [0.28, 0.48], [0, 0.5]], 14);
      const seeds = [[0, 0], [0.28, 0.1], [-0.28, 0.1], [0, 0.32], [0.42, -0.18],
        [-0.42, -0.18], [0.2, -0.38], [-0.2, -0.38], [0.55, 0.18], [-0.55, 0.18],
        [0.34, 0.42], [-0.34, 0.42], [0.6, -0.22], [-0.6, -0.22]];
      for (let i = 0; i < seeds.length; i++) {
        const du = seeds[i][0], dv = seeds[i][1], rr = Math.sqrt(du * du + dv * dv);
        const yy = 1.385 + 0.5 * Math.sqrt(Math.max(0, 1 - (rr / 0.88) * (rr / 0.88)));
        b.box('ivory', 2.85 + du, yy, 1.35 + dv, 0.1, 0.03, 0.05);
      }

      // Giant soda cup with lid and bent straw.
      b.lathe('#b03134', 5.05, 1.4, 0.65, [[0.28, 0], [0.38, 0.12], [0.4, 1.44], [0.36, 1.47]], 12);
      b.disc('ivory', 5.05, 1.4, 1.22, 0.4, 0.4, 0.25, 12);
      b.disc('#8f2428', 5.05, 1.4, 1.54, 0.405, 0.405, 0.22, 12);
      b.disc('ivory', 5.05, 1.4, 2.1, 0.43, 0.43, 0.1, 12);
      b.lathe('#f2e0ba', 5.05, 1.4, 2.2, [[0.3, 0], [0.22, 0.1], [0.08, 0.14]], 10);
      b.rod('#b03134', [5.05, 2.26, 1.4], [5.25, 2.92, 1.4], 0.05, 0.05, 7);
      b.rod('#f3e2bd', [5.25, 2.92, 1.4], [5.43, 2.88, 1.4], 0.05, 0.05, 7);

      // Fries carton between burger and drink.
      b.box('#9f2b30', 4.28, 0.64, 1.15, 0.44, 0.62, 0.34);
      b.box('#f3d478', 4.28, 1.0, 1.15, 0.5, 0.14, 0.38);
      for (let i = 0; i < 7; i++) {
        const x = 4.08 + i * 0.066;
        const hht = 0.42 + ((i * 3) % 4) * 0.06;
        b.box('#ecc35a', x, 1.1, 1.15, 0.045, hht, 0.06);
      }
    },
  },
  {
    // 14H · 6715 m · 20E wall, 15 m wide, 6 m deep, 14 m building.
    frame: '14H',
    pin: ['Valiasr · Vanak Medical Arcade', 'ولیعصر · مجتمع پزشکان ونک', 'street',
      'Giant spectacles, an eye chart and a directory totem for Sanei clinics.',
      'Vanak medical arcade Sanei Street doctors physiotherapy ENT dispute council 25 ساختمان پزشکان مجتمع پزشکان ونک فیزیوتراپی گوش حلق بینی شورای حل اختلاف ۲۵'],
    solids: [[0, 0.35, 15, 0.7], [-2.65, 1.15, 3.9, 1.35], [2.0, 1.15, 2.35, 1.85]],
    draw(b) {
      const stone = '#d5c1a1', teal = '#1e5b60', cream = '#f2dfb6';
      const dark = '#103a40', ink = '#1b3438';
      // Stone facade with dark base, teal courses and heavy cornice.
      b.box(stone, 0, -0.08, 0.22, 14.9, 10.2, 0.44);
      b.box('#8a7660', 0, -0.09, 0.35, 15, 0.78, 0.7);
      b.box('#e8d6b6', 0, 9.72, 0.56, 15, 0.2, 1.12);
      b.box('#c7b08c', 0, 9.92, 0.62, 15, 0.22, 1.24);
      b.box(teal, 0, 7.48, 0.52, 15, 0.24, 1.04);
      b.box(teal, 0, 5.68, 0.48, 14.9, 0.2, 0.96);
      for (const x of [-7.1, -3.5, 0, 3.5, 7.1]) {
        b.box('#c9b38f', x, 7.72, 0.48, 0.55, 1.95, 0.96);
      }
      for (const x of [-5.3, -1.75, 1.75, 5.3]) {
        b.box(teal, x, 7.92, 0.46, 2.42, 1.53, 0.92);
        b.box('#274b54', x, 8.04, 0.95, 2.05, 1.24, 0.08);
        b.box(cream, x, 8.64, 1.0, 2.09, 0.06, 0.04);
        b.box(cream, x, 8.04, 1.0, 0.06, 1.26, 0.04);
      }
      // Main fascia.
      b.box('#143f47', 0, 6.02, 0.63, 13.4, 1.32, 0.84);
      b.box('bronze', 0, 6.0, 1.07, 13.48, 0.07, 0.06);
      b.box('bronze', 0, 7.27, 1.07, 13.48, 0.07, 0.06);
      b.sign(0, 6.68, 1.06, 12.9, 0.98, 'مجتمع پزشکان ونک',
        'VANAK MEDICAL ARCADE', '#143f47', '#f7e5b8');

      // Eye-chart board with rows of tumbling E optotypes.
      b.box(teal, -6.05, 1.02, 0.55, 2.52, 3.28, 0.34);
      b.box('#f3ebd8', -6.05, 1.12, 0.74, 2.24, 3.02, 0.08);
      b.box('bronze', -6.05, 4.12, 0.79, 2.05, 0.06, 0.05);
      const rows = [[3.56, 0.55, 1], [2.93, 0.38, 2], [2.4, 0.26, 3], [1.96, 0.18, 4], [1.58, 0.125, 5]];
      for (let r = 0; r < rows.length; r++) {
        const yc = rows[r][0], sz = rows[r][1], n = rows[r][2];
        const gap = sz * 2.05;
        for (let k = 0; k < n; k++) {
          const x = -6.05 + (k - (n - 1) / 2) * gap;
          const orient = (r + k) % 2;
          const dir = (r + 3 * k) % 4;
          if (orient === 0) {
            const mirror = dir === 2;
            b.box(ink, x + (mirror ? 0.28 : -0.28) * sz, yc - sz / 2, 0.82, 0.165 * sz, sz, 0.06);
            for (const oy of [-0.42 * sz, 0, 0.42 * sz]) {
              b.box(ink, x + (mirror ? -0.115 : 0.115) * sz, yc + oy - 0.075 * sz,
                0.82, 0.63 * sz, 0.15 * sz, 0.06);
            }
          } else {
            const up = dir === 3;
            b.box(ink, x, yc + (up ? 0.28 : -0.28) * sz, 0.82, sz, 0.165 * sz, 0.06);
            for (const ox of [-0.42 * sz, 0, 0.42 * sz]) {
              b.box(ink, x + ox - 0.075 * sz, yc + (up ? -0.115 : 0.115) * sz,
                0.82, 0.15 * sz, 0.63 * sz, 0.06);
            }
          }
        }
      }
      b.box('#c84a4a', -6.05, 1.22, 0.79, 1.3, 0.05, 0.05);
      b.box(teal, -6.05, 1.32, 0.79, 0.9, 0.04, 0.05);

      // Recessed lobby portal, glass leaves and brass pulls.
      b.box(teal, -2.65, 0.0, 0.52, 3.52, 3.5, 0.64);
      b.box('#11363c', -2.65, 0.12, 0.82, 2.98, 3.1, 0.12);
      for (const x of [-3.32, -1.98]) {
        b.box('goldLight', x, 0.24, 0.87, 1.22, 2.18, 0.07);
        b.box(teal, x, 0.16, 0.9, 1.3, 0.1, 0.1);
        b.box(teal, x, 2.38, 0.9, 1.3, 0.1, 0.1);
      }
      b.box(teal, -2.65, 0.2, 0.91, 0.13, 2.18, 0.1);
      b.box(teal, -2.65, 1.22, 0.9, 2.52, 0.09, 0.1);
      b.rod('bronze', [-2.82, 1.02, 0.95], [-2.82, 1.64, 0.95], 0.036);
      b.rod('bronze', [-2.48, 1.02, 0.95], [-2.48, 1.64, 0.95], 0.036);
      b.box('#e6c987', -2.65, 2.82, 0.88, 2.6, 0.28, 0.08);
      b.box(teal, -2.65, 2.82, 0.9, 2.68, 0.06, 0.1);
      b.box('#c4ad8b', -2.65, -0.06, 1.15, 3.9, 0.2, 1.35);

      // Oversized eyeglasses above the lobby: pale lenses, bronze rims, bridge and temples.
      for (const cx of [-3.65, -1.65]) {
        const cy = 4.62, r = 0.72, vz = 1.08;
        for (let i = 0; i < 6; i++) {
          const x0 = -r + 2 * r * i / 6, x1 = -r + 2 * r * (i + 1) / 6;
          const y0 = Math.sqrt(Math.max(0, r * r - x0 * x0)) * 0.9;
          const y1 = Math.sqrt(Math.max(0, r * r - x1 * x1)) * 0.9;
          b.quad('#9fd0cd', [cx + x0, cy - y0, vz], [cx + x1, cy - y1, vz],
            [cx + x1, cy + y1, vz], [cx + x0, cy + y0, vz]);
        }
        for (let i = 0; i < 18; i++) {
          const a = i * Math.PI / 9, c = (i + 1) * Math.PI / 9;
          b.rod('umber', [cx + r * Math.cos(a), cy + r * Math.sin(a), vz],
            [cx + r * Math.cos(c), cy + r * Math.sin(c), vz], 0.075, 0.075, 6);
        }
        const outerX = cx < -2.65 ? cx - r : cx + r;
        b.rod('umber', [outerX, cy + 0.08, vz],
          [outerX + (cx < -2.65 ? -0.35 : 0.35), cy + 0.12, 0.52], 0.05, 0.05, 6);
      }
      b.rod('umber', [-2.93, 4.68, 1.08], [-2.37, 4.68, 1.08], 0.065, 0.065, 6);

      // Entrance canopy on tie rods.
      b.box(teal, -2.65, 3.51, 1.25, 3.55, 0.18, 1.9);
      b.box('goldLight', -2.65, 3.47, 1.92, 3.2, 0.04, 0.08);
      b.rod('steel', [-4.34, 3.66, 2.12], [-4.5, 5.45, 0.5], 0.035, 0.035, 6);
      b.rod('steel', [-0.96, 3.66, 2.12], [-0.8, 5.45, 0.5], 0.035, 0.035, 6);

      // Directory totem on the right with four plaques and lower slats.
      b.box('#6b5746', 2.0, -0.05, 1.15, 2.35, 0.38, 1.85);
      b.box(teal, 2.0, 0.3, 1.15, 2.15, 5.05, 1.55);
      b.box('bronze', 2.0, 5.3, 1.17, 2.25, 0.1, 1.65);
      b.box('bronze', 2.0, 0.28, 1.17, 2.25, 0.09, 1.65);
      b.box('#e6d2ab', 1.0, 0.42, 1.93, 0.12, 4.8, 0.06);
      b.box('#e6d2ab', 3.0, 0.42, 1.93, 0.12, 4.8, 0.06);
      b.box(dark, 2.0, 4.88, 1.935, 1.9, 0.58, 0.06);
      b.sign(2.0, 4.88, 1.97, 1.78, 0.44, 'ساختمان پزشکان', 'MEDICAL BUILDING', dark, '#f5e2af');
      b.box(dark, 2.0, 4.18, 1.935, 1.9, 0.58, 0.06);
      b.sign(2.0, 4.18, 1.97, 1.78, 0.46, 'شورای حل اختلاف ۲۵',
        'DISPUTE COUNCIL 25', dark, '#f5e2af');
      b.box(dark, 2.0, 3.48, 1.935, 1.9, 0.58, 0.06);
      b.sign(2.0, 3.48, 1.97, 1.78, 0.46, 'فیزیوتراپی و لیزر',
        'PHYSIOTHERAPY & LASER', dark, '#f5e2af');
      b.box(dark, 2.0, 2.78, 1.935, 1.9, 0.58, 0.06);
      b.sign(2.0, 2.78, 1.97, 1.78, 0.46, 'گوش، حلق و بینی', 'ENT CLINIC', dark, '#f5e2af');
      for (let r = 0; r < 6; r++) {
        b.box(r % 2 ? '#d9c39b' : '#c5ad84', 2.0, 1.12 + r * 0.22, 1.94,
          1.55 - (r % 3) * 0.25, 0.075, 0.05);
      }
      b.box('jade', 2.0, 0.65, 1.99, 0.16, 0.3, 0.05);
      b.box('jade', 2.0, 0.74, 1.99, 0.32, 0.14, 0.05);

      // Right wall roundel with a raised medical cross.
      b.box(teal, 5.3, 1.65, 0.55, 3.1, 3.0, 0.34);
      b.box(dark, 5.3, 1.8, 0.73, 2.7, 2.7, 0.06);
      for (let i = 0; i < 20; i++) {
        const a = i * Math.PI / 10, c = (i + 1) * Math.PI / 10;
        b.rod('bronze', [5.3 + 1.48 * Math.cos(a), 3.15 + 1.48 * Math.sin(a), 0.84],
          [5.3 + 1.48 * Math.cos(c), 3.15 + 1.48 * Math.sin(c), 0.84], 0.05, 0.05, 6);
      }
      b.box('#f3e2bb', 5.3, 2.18, 0.86, 0.64, 1.94, 0.24);
      b.box('#f3e2bb', 5.3, 2.83, 0.86, 1.94, 0.64, 0.24);
      b.box('jade', 5.3, 2.5, 1.0, 0.3, 1.3, 0.08);
      b.box('jade', 5.3, 3.0, 1.0, 1.3, 0.3, 0.08);
      // Wall sconces at both ends.
      b.box('bronze', -7.15, 3.7, 0.55, 0.22, 0.3, 0.3);
      b.ball('goldLight', -7.15, 4.08, 0.66, 0.16, 0.22, 0.16, 8);
      b.box('bronze', 7.15, 3.7, 0.55, 0.22, 0.3, 0.3);
      b.ball('goldLight', 7.15, 4.08, 0.66, 0.16, 0.22, 0.16, 8);
    },
  },
  {
    // 14O · 6949 m · 18E wall, 6 m wide, 6 m deep, 80 m tower.
    frame: '14O',
    pin: ['Valiasr · Negar Tower & Denim', 'ولیعصر · برج نگار و جین‌وست', 'shop',
      'Giant hanging jeans in the display window beneath Negar Tower and Jeanswest.',
      'Negar Tower برج نگار Jeanswest جین وست denim jeans clothing شیز'],
    solids: [[0, 0.3, 6, 0.6], [-1.75, 0.5, 2.36, 0.64],
      [0.05, 0.75, 1.38, 0.74], [1.85, 0.9, 2.28, 0.95]],
    draw(b) {
      const stone = '#b9ab94', dark = '#283239', steel = '#9aa4a8';
      const denim = '#3d6c9f', denimDark = '#2b5078', stitch = '#d89a45';
      const bronze = '#b58b55';
      // Ground-floor stone wall and dark plinth.
      b.box(stone, 0, -0.08, 0.2, 5.95, 4.88, 0.4);
      b.box(dark, 0, -0.09, 0.3, 6, 0.55, 0.6);
      b.box(bronze, 0, 0.46, 0.34, 6, 0.08, 0.68);

      // Tower shaft and curtain wall above the shop signs.
      b.box('#3c444c', 0, 4.78, 0.2, 5.92, 9.44, 0.38);
      b.box('#183740', 0, 4.82, 0.57, 5.72, 1.28, 0.86);
      b.box(bronze, 0, 4.79, 1.02, 5.78, 0.07, 0.05);
      b.box(bronze, 0, 6.07, 1.02, 5.78, 0.07, 0.05);
      b.sign(0, 5.46, 1.01, 5.3, 0.9, 'برج نگار', 'NEGAR TOWER', '#183740', '#f4dfae');
      b.box(bronze, 0, 6.1, 0.55, 5.82, 0.2, 1.0);
      b.box('#162f39', 0, 6.3, 0.42, 5.45, 6.5, 0.26);
      for (let c = 0; c < 5; c++) for (let r = 0; r < 4; r++) {
        const x = -2.2 + c * 1.1;
        const y = 6.45 + r * 1.55;
        const col = (c + r) % 3 === 0 ? '#315d6b' : (c + r) % 3 === 1 ? '#234854' : '#2b5260';
        b.box(col, x, y, 0.57, 0.96, 1.35, 0.06);
      }
      for (const x of [-2.74, -1.65, -0.55, 0.55, 1.65, 2.74]) {
        b.box(steel, x, 6.3, 0.56, 0.1, 6.5, 0.42);
      }
      for (const y of [6.3, 7.8, 9.35, 10.9, 12.45]) {
        b.box(steel, 0, y, 0.56, 5.5, 0.18, 0.46);
      }
      b.box(bronze, 0, 12.82, 0.52, 5.88, 0.34, 0.94);
      b.box('#263038', 0, 13.16, 0.22, 5.92, 1.04, 0.4);

      // Left display window with dark interior and track spots.
      b.box('#2c3338', -1.75, 0.55, 0.5, 2.34, 3.0, 0.62);
      b.box('#0e2731', -1.75, 0.68, 0.68, 2.05, 2.74, 0.22);
      b.box('goldLight', -1.75, 3.22, 0.86, 1.9, 0.04, 0.08);
      b.box(bronze, -1.75, 3.46, 0.84, 2.4, 0.09, 0.12);
      b.box(bronze, -1.75, 0.6, 0.84, 2.4, 0.1, 0.12);
      b.box(bronze, -2.86, 0.62, 0.84, 0.09, 2.88, 0.1);
      b.box(bronze, -0.64, 0.62, 0.84, 0.09, 2.88, 0.1);

      // Hanger bar, hook and oversized hanging jeans.
      b.rod('bronze', [-2.62, 3.08, 1.02], [-0.88, 3.08, 1.02], 0.032, 0.032, 6);
      b.rod('bronze', [-1.75, 3.08, 1.02], [-1.75, 3.28, 1.02], 0.03, 0.03, 5);
      b.rod('bronze', [-1.75, 3.28, 1.02], [-1.62, 3.34, 1.02], 0.028, 0.028, 5);
      b.rod('bronze', [-1.62, 3.34, 1.02], [-1.5, 3.27, 1.02], 0.025, 0.025, 5);
      b.box(denim, -1.75, 2.78, 1.0, 1.86, 0.27, 0.24);
      b.box(denim, -1.75, 2.34, 1.0, 1.84, 0.45, 0.22);
      for (const x of [-2.58, -2.22, -1.75, -1.28, -0.92]) {
        b.box(denimDark, x, 2.8, 1.135, 0.085, 0.3, 0.045);
      }
      b.box(stitch, -1.75, 2.85, 1.125, 1.78, 0.028, 0.03);
      b.box(stitch, -1.75, 2.96, 1.125, 1.78, 0.028, 0.03);
      for (const s of [-1, 1]) {
        const topOuter = -1.75 + s * 0.91, topInner = -1.75 + s * 0.075;
        const botOuter = -1.75 + s * 0.87, botInner = -1.75 + s * 0.16;
        const yT = 2.37, yB = 1.02;
        const vFT = 1.075, vFB = 1.04, vBT = 0.9, vBB = 0.88;
        b.quad(denim, [topOuter, yT, vFT], [topInner, yT, vFT],
          [botInner, yB, vFB], [botOuter, yB, vFB]);
        b.quad(denimDark, [topInner, yT, vBT], [topOuter, yT, vBT],
          [botOuter, yB, vBB], [botInner, yB, vBB]);
        b.quad('#365f8b', [topOuter, yT, vBT], [topOuter, yT, vFT],
          [botOuter, yB, vFB], [botOuter, yB, vBB]);
        b.quad('#2a4c72', [topInner, yT, vFT], [topInner, yT, vBT],
          [botInner, yB, vBB], [botInner, yB, vFB]);
        b.quad('#223f5f', [botOuter, yB, vBB], [botInner, yB, vBB],
          [botInner, yB, vFB], [botOuter, yB, vFB]);
        b.rod(stitch, [topOuter - s * 0.02, yT - 0.02, vFT + 0.015],
          [botOuter - s * 0.02, yB + 0.03, vFB + 0.015], 0.018, 0.018, 5);
        b.rod(stitch, [botOuter, yB + 0.12, vFB + 0.015],
          [botInner, yB + 0.12, vFB + 0.015], 0.017, 0.017, 5);
        b.box(stitch, -1.75 + s * 0.5, 2.4, 1.085, 0.76, 0.024, 0.03);
        const p0 = [-1.75 + s * 0.82, 2.68, 1.14];
        const p1 = [-1.75 + s * 0.76, 2.44, 1.14];
        const p2 = [-1.75 + s * 0.58, 2.28, 1.14];
        const p3 = [-1.75 + s * 0.34, 2.2, 1.14];
        b.rod(stitch, p0, p1, 0.017, 0.017, 5);
        b.rod(stitch, p1, p2, 0.017, 0.017, 5);
        b.rod(stitch, p2, p3, 0.017, 0.017, 5);
        b.rod(stitch, [p0[0] - s * 0.06, p0[1] - 0.02, 1.14],
          [p1[0] - s * 0.06, p1[1] - 0.02, 1.14], 0.012, 0.012, 4);
        b.rod(stitch, [p1[0] - s * 0.06, p1[1] - 0.02, 1.14],
          [p2[0] - s * 0.05, p2[1] - 0.01, 1.14], 0.012, 0.012, 4);
        b.ball('#c9824c', -1.75 + s * 0.84, 2.61, 1.16, 0.05, 0.05, 0.03, 6);
        b.ball('#c9824c', -1.75 + s * 0.36, 2.22, 1.16, 0.05, 0.05, 0.03, 6);
      }
      // Coin pocket, fly stitching, copper button and red tab.
      b.box(stitch, -1.33, 2.5, 1.125, 0.34, 0.022, 0.03);
      b.box(stitch, -1.33, 2.65, 1.125, 0.34, 0.022, 0.03);
      b.box(stitch, -1.5, 2.5, 1.125, 0.022, 0.17, 0.03);
      b.box(stitch, -1.16, 2.5, 1.125, 0.022, 0.17, 0.03);
      b.ball('#c9824c', -1.5, 2.58, 1.14, 0.035, 0.035, 0.025, 6);
      b.ball('#c9824c', -1.16, 2.58, 1.14, 0.035, 0.035, 0.025, 6);
      b.rod(stitch, [-1.75, 2.78, 1.115], [-1.75, 2.44, 1.115], 0.018, 0.018, 5);
      b.rod(stitch, [-1.75, 2.44, 1.115], [-1.57, 2.31, 1.115], 0.018, 0.018, 5);
      b.ball('bronze', -1.75, 2.91, 1.15, 0.085, 0.085, 0.035, 8);
      b.box('#a82d33', -0.88, 2.72, 1.13, 0.09, 0.075, 0.03);

      // Shop door and transom sign.
      b.box('#2c3338', 0.05, 0.0, 0.52, 1.3, 3.45, 0.64);
      b.box('#12313b', 0.05, 0.1, 0.82, 1.0, 3.0, 0.12);
      b.box('goldLight', 0.05, 0.22, 0.87, 0.86, 2.2, 0.07);
      b.box(dark, 0.05, 0.16, 0.9, 1.0, 0.1, 0.1);
      b.box(dark, 0.05, 2.38, 0.9, 1.0, 0.1, 0.1);
      b.box(dark, 0.05, 1.25, 0.9, 0.9, 0.08, 0.1);
      b.rod('bronze', [0.43, 1.05, 0.95], [0.43, 1.62, 0.95], 0.034);
      b.box(dark, 0.05, 2.93, 0.895, 1.04, 0.44, 0.07);
      b.sign(0.05, 3.12, 0.94, 0.98, 0.36, 'پوشاک', 'CLOTHING', dark, '#f3dfb2');
      b.box('#c9b28c', 0.05, -0.06, 0.75, 1.42, 0.16, 0.74);

      // Shop canopy and valance carrying the denim sign.
      b.box('#252e35', -1.1, 3.75, 1.0, 3.68, 0.18, 1.46);
      b.box('goldLight', -1.1, 3.71, 1.6, 3.24, 0.04, 0.07);
      b.box('#25333a', -1.1, 3.53, 1.73, 3.56, 0.34, 0.08);
      b.sign(-1.1, 3.53, 1.78, 3.3, 0.28, 'جین و شلوار', 'DENIM & TROUSERS',
        '#25333a', '#f3dfb2');

      // Jeanswest fascia board above the canopy.
      b.box('#e6d2ab', -1.1, 4.3, 0.55, 3.6, 0.84, 0.86);
      b.box('#1d303c', -1.1, 4.3, 0.95, 3.4, 0.68, 0.1);
      b.sign(-1.1, 4.3, 1.01, 3.35, 0.66, 'جین‌وست', 'JEANSWEST', '#1d303c', '#f3dfb2');

      // Tower lobby portal with glass doors, glazed transom and upper lights.
      b.box('#2f373d', 1.85, 0.0, 0.52, 2.28, 4.6, 0.64);
      b.box('#15353f', 1.85, 0.1, 0.82, 1.9, 4.36, 0.12);
      for (const x of [1.42, 2.28]) {
        b.box('goldLight', x, 0.18, 0.87, 0.82, 2.36, 0.07);
        b.box('#4c5c61', x, 0.12, 0.9, 0.88, 0.1, 0.1);
        b.box('#4c5c61', x, 2.52, 0.9, 0.88, 0.1, 0.1);
      }
      b.box('#4c5c61', 1.85, 0.14, 0.91, 0.09, 2.5, 0.1);
      b.box('#4c5c61', 1.85, 1.34, 0.9, 1.8, 0.07, 0.1);
      b.rod('bronze', [1.53, 1.02, 0.95], [1.53, 1.62, 0.95], 0.034);
      b.rod('bronze', [2.17, 1.02, 0.95], [2.17, 1.62, 0.95], 0.034);
      b.box('#e6d2ab', 1.85, 3.02, 0.9, 1.86, 0.6, 0.1);
      b.box(dark, 1.85, 3.02, 0.955, 1.72, 0.44, 0.05);
      b.sign(1.85, 3.02, 0.99, 1.66, 0.34, 'ورودی برج', 'TOWER ENTRANCE', dark, '#f3dfb2');
      for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) {
        const x = 1.85 + (c - 0.5) * 0.86;
        const y = 3.42 + r * 0.46;
        b.box((r + c) % 2 ? '#2d5966' : '#244a56', x, y, 0.87, 0.8, 0.4, 0.06);
      }
      b.box(steel, 1.85, 3.38, 0.9, 0.06, 0.98, 0.1);
      b.box(steel, 1.85, 3.88, 0.9, 1.84, 0.06, 0.1);
      b.box('#c9b28c', 1.85, -0.06, 0.9, 2.28, 0.16, 0.95);
    },
  },
];
