import { beam, plaque, arch, display } from './architecture.js';
import { Batch, mats, lambert } from './scenery.js';

function escalators(b) {
  for (const s of [-1, 1])
    for (let n = 0; n < 3; n++) {
      const dir = n % 2 === 0 ? 1 : -1,
        y = 5 * n,
        x = s * 6.4;
      for (let i = 0; i < 30; i++) {
        const z = dir * (5.8 - i * 0.4);
        b.box('metal', x, y + i / 6 - 0.26, z, 2.9, 0.45, 0.405);
        b.floor('yellow', x, z + dir * 0.17, 2.88, 0.038, y + i / 6 + 0.195);
      }
      for (const k of [-1, 0, 1]) {
        const u = x + 1.53 * k;
        for (const [key, base, w, h] of [
          ['steel', 0, 0.22, 0.46],
          ['clear', 0.61, 0.12, 1],
          ['iron', 1.14, 0.18, 0.1],
        ]) {
          beam(b, key, [u, y + base, dir * 6], [u, y + base + 5, -dir * 6], w, h);
        }
      }
    }
}
function atrium(s, root, b) {
  const { w, d } = s;
  const cinema = s.id === 'kourosh';
  const shell = cinema ? 'cherry' : s.id === 'opal' ? 'ivory' : 'bronze';
  b.floor('mallTile', 0, 0, 30, 2 * d, 0.18, 4);
  b.floor('mallStone', 0, 0, 7, 2 * d, 0.192, 3);
  for (let i = 0; i < 4; i++) {
    const y = i * 5;
    for (const side of [-1, 1]) {
      b.box('laminate', side * 12.7, y + 4.57, 0, 6.6, 0.47, 2 * d);
      b.box('goldLight', side * 9.36, y + 4.61, 0, 0.07, 0.07, 2 * d);
      b.box('clear', side * 9.49, y + 5, 0, 0.09, 1.08, 2 * d);
      b.box('chrome', side * 9.49, y + 6.04, 0, 0.101, 0.1, 2 * d);
      if (i === 0) {
        const names = [
          ['جواهرات', 'JEWELLERY'],
          ['کیف و کفش', 'LEATHER'],
          ['کتاب', 'BOOKS'],
          ['ورزش', 'SPORT'],
          ['کافه', 'CAFE'],
          ['پوشاک', 'FASHION'],
        ];
        for (let j = 0; j < Math.floor(d / 6); j++) {
          const [fa, en] = names[(j + side + 1) % names.length];
          plaque(
            root,
            side * 14.19,
            3.98,
            -d + 3 + j * 12,
            4.35,
            0.73,
            fa,
            en,
            '#312a2b',
            '#fff5d8',
            (-side * Math.PI) / 2,
          );
        }
      }
      for (let j = 0; j < Math.floor(d / 3); j++) {
        const x = side * 14.75,
          z = -d + 3 + j * 6;
        b.box('mallStone', x - side * 0.36, y, z - 2.84, 0.76, 4.79, 0.44);
        b.box('fluorescent', side * 11, y + 4.26, z, 0.17, 0.13, 5.62);
        const a = z - 2.6 * side,
          t = z + 2.6 * side;
        if (cinema && i === 1) {
          for (let k = 0; k < 4; k++)
            b.box(
              ['red', 'orange', 'cherry', 'lemon'][(j + k) % 4],
              x,
              y + 0.2,
              z - 2 + k * 1.35,
              0.2,
              3.98,
              1.27,
            );
        } else display(b, [x, a], [x, t], y + 0.23, 3.38, j + i * 3 + (side + 1) * 4);
        b.box(shell, x - side * 0.2, y + 3.54, z, 0.32, 0.94, 5.73);
        b.box('goldLight', x - side * 0.39, y + 3.58, z, 0.08, 0.07, 5.35);
        b.box('clear', x - side * 0.52, y, z, 0.04, 3.6, 5.65);
        b.box('bronze', x - side * 0.55, y, z, 0.08, 3.6, 0.084);
      }
      if (i < 3) b.box('mallStone', 0, y + 4.56, side * (d - 3.1), 19, 0.45, 5.9);
    }
  }
  for (let i = -d; i < d; i += 2.5) b.box('steel', 0, 21, i, 30, 0.19, 0.16);
  for (let i = -14; i < 15; i += 3.5) b.box('white', i, 20.87, 0, 0.22, 0.36, 2 * d);
  b.floor('clear', 0, 0, 30, 2 * d, 21.21);
  b.box('porcelain', 0, 0, -d + 1, 30, 21, 0.7);
  b.box('glass', 0, 5, d - 0.28, 30, 16, 0.22);
  for (const i of [-1, 1]) {
    b.box('glass', i * 9.4, 0.16, d - 0.23, 11.4, 4.9, 0.22);
    b.box('mallStone', i * 3.79, 0.1, d, 0.56, 5, 0.65);
    b.box('fluorescent', i * 3.42, 0.19, d + 0.25, 0.055, 4.8, 0.11);
    b.box('granite', (i * (w + 15)) / 2, 0, 0, w - 15, 21, 2 * d);
  }
  escalators(b);
  b.box('mallStone', 0, 4.76, d + 1.25, 17, 0.47, 4);
  for (let i = -7; i < 8; i += 2) b.box('goldLight', i, 4.64, d + 1.23, 0.16, 0.13, 3);
  plaque(
    root,
    0,
    3,
    -d + 1.36,
    8.5,
    2.17,
    cinema ? 'پردیس سینمایی کوروش' : s.fa,
    cinema ? 'KOUROSH CINEPLEX' : s.name,
    cinema ? '#883026' : '#242932',
  );
  plaque(root, 0, 4.21, d - 0.52, 4.1, 0.71, 'خروج', 'EXIT', '#13624e', '#fff', Math.PI);
  plaque(root, 0, 5.22, d + 3.38, 8.7, 1.46, s.fa, s.name.toUpperCase(), '#2d3239', '#ffeab7');
}
function facade(s, root, b) {
  const { w, d, h, id } = s;
  const palladium = id === 'palladium',
    opal = id === 'opal';
  const face = palladium ? 'stoneRose' : opal ? 'ivory' : 'cladding';
  for (const side of [-1, 1]) {
    b.box('glass', (side * (w + 15)) / 2, 21, 0, w - 15, h - 21, 2 * d);
    for (let i = 0; i < d * 2; i += 3) {
      b.box(face, side * (w + 0.15), 0, -d + i, 0.34, h, 0.36);
    }
    for (let i = 1; i <= h / 5; i++) b.box(face, side * w, i * 5, 0, 0.67, 0.43, 2 * d + 0.6);
  }
  b.box('glass', 0, 21, d - 1.6, 2 * w, h - 21, 3.2);
  b.box('porcelain', 0, 21, -d, 2 * w, h - 21, 0.67);
  if (palladium) {
    for (let i = 0; i < 42; i++) {
      const a = i / 42,
        t = (i + 1) / 42;
      const curve = (k) => [(2 * k - 1) * w, d + 0.81 + 1.88 * Math.sin((k - 0.45) * 2 * Math.PI)];
      const p = curve(a),
        q = curve(t);
      b.wall('glass', p, q, 7, h - 8);
      b.box('bronze', p[0], 6.9, p[1], 0.13, h - 8, 0.18);
      for (let j = 0; j <= 6; j++)
        b.wall(
          j === 6 ? 'ivory' : 'bronze',
          [p[0], p[1] + 0.09],
          [q[0], q[1] + 0.09],
          7 + j * 5,
          j === 6 ? 1.77 : 0.24,
        );
      b.wall('goldLight', [p[0], p[1] + 0.1], [q[0], q[1] + 0.1], 36.8, 0.15);
    }
    for (const x of [-23, -14, 19, 23]) b.box(face, x, 0, d + 1, 2.1, h, 3.8);
    for (let j = 0; j < 2; j++)
      for (let i = 0; i < 30; i++) {
        const a = (i - 15) * 0.126,
          u = a + 0.126,
          y = 5.8 + j * 4.5;
        const p = (t) => [12 * Math.sin(t), d + 2.2 + 3.6 * Math.cos(t)];
        b.wall('ivory', p(a), p(u), y, 0.75);
        b.wall('clear', p(a), p(u), y + 0.75, 1.18);
      }
  } else if (opal) {
    for (let j = 0; j < 13; j++) {
      const y = j * 4.5;
      if (j) b.box(face, 0, y, d + 0.38, 2 * w, 0.52, 1);
      for (let k = -15; k <= 15; k++) {
        const x = k * 2.52;
        if (j > 0 || Math.abs(x) > 8) b.box('steel', x, y, d + 0.28, 0.125, 4.5, 0.4);
      }
    }
    for (const s of [-1, 1]) {
      b.box('ivory', s * 26, 0, d + 0.31, 27, 56, 1.3);
      for (let i = 0; i < 41; i++) b.box('panel', s * (13 + i * 0.65), 2, d + 1, 0.21, 53, 0.17);
    }
    b.box('ivory', 0, 56, d, 2 * w, 4.4, 2.4);
    for (let j = 0; j < 4; j++) b.box('goldLight', 0, 56.5 + j, d + 1.21, 78, 0.06, 0.15);
    plaque(root, 0, 15, d + 1.68, 15, 4, 'OPAL', 'SHOPPING CENTER', '#263a3f', '#fcf8de');
  } else {
    b.box('glass', 16, 0, d + 0.1, 27, 30, 0.45);
    b.box('panel', -13, 9, d + 1.22, 38, 16, 2.42);
    b.box('ivory', -13, 8, d + 0.8, 38, 0.96, 2.15);
    b.box('ivory', -13, 25, d + 0.8, 38, 0.88, 2.15);
    for (let i = 0; i < 14; i++) b.box('steel', 6 + i * 1.86, 0, d + 0.46, 0.11, 30, 0.16);
    for (let j = 0; j < 7; j++) b.box('metal', 17.5, 4 + j * 4, d + 0.45, 24, 0.13, 0.18);
    for (const x of [-31, 30]) b.box('cladding', x, 0, d, 2, 30, 2.4);
    plaque(root, -13, 17, d + 2.5, 11, 3.91, 'کوروش', 'KOUROSH', '#b7ab93', '#fff');
  }
}

function iranMall(root, b) {
  // The mapped southern door, east/west gallery, garden and western market
  // use the same metre frame so visitors can walk between all four.
  b.floor('mallTile', 0, 66, 570, 288, 0.19, 4);
  for (const side of [-1, 1]) {
    for (let j = 0; j < 6; j++) {
      const y = j * 5.2;
      const x = side < 0 ? -68 : 230,
        w = side < 0 ? 432 : 110;
      b.box('porcelain', x, y, 209.6, w, 5.12, 0.8);
      b.box('glass', x, y + 0.13, 210.11, w, 2.61, 0.25);
      b.box('goldLight', x, y + 3, 210.36, w, 0.09, 0.16);
    }
    b.box('ivory', 161 + side * 16, 0, 210, 14, 33, 2);
    b.box('ivory', 161 + side * 8.74, 0.17, 126, 1.1, 18, 151);
    b.box('glass', 161 + side * 8.1, 0.18, 126, 0.23, 13, 151);
    for (let j = 0; j < 21; j++) {
      const z = 55 + j * 7.5;
      b.box('mallStone', 161 + side * 7.83, 0, z, 0.54, 17, 0.64);
      display(b, [161 + side * 7.97, z], [161 + side * 7.97, z + 6.6], 0.33, 3.77, j + side + 1);
      for (let k = 1; k <= 3; k++) {
        b.box('laminate', 161 + side * 6.55, k * 4.6, z, 3.4, 0.59, 7.5);
        b.box('goldLight', 161 + side * 4.83, k * 4.6, z, 0.11, 0.14, 7.5);
      }
    }
    for (let j = 0; j < 55; j++) {
      const x = -273 + j * 8,
        z = 43 + side * 8;
      if (Math.abs(x) < 20 || (x > 148 && side === 1)) continue;
      b.box(x < -140 ? 'bond' : 'mallStone', x, 0, z, 8.1, 15, 0.55);
      display(b, [x + 3.45, z - side * 0.33], [x - 3.45, z - side * 0.33], 0.26, 3.36, j + side + 1);
      b.box('goldLight', x, 3.78, z - side * 0.36, 6.92, 0.17, 0.37);
      if (x < -140) arch(b, 'bond', x, 2.4, z - side * 0.51, 3.3, 3.5, 0.66, 1.45);
    }
    b.box('goldLight', side * 2.67, 0.24, 0, 0.09, 0.18, 78);
    for (let j = 0; j < 14; j++) {
      const z = -60 + j * 8;
      b.box('granite', side * 9, 0.18, z, 4, 0.54, 4);
      b.tree(side * 9, z, 6 + (j % 4), 'cypress', 0.74);
      b.box('mallStone', side * 16.5, 0.15, z, 1.2, 21, 1.2);
      b.box('goldLight', side * 15.86, 0.18, z, 0.12, 18, 0.24);
    }
  }
  b.box('ivory', 161, 9, 210, 36, 23, 2.8);
  b.box('porcelain', 0, 0, -78, 570, 32, 1);
  for (const s of [-1, 1]) {
    b.box('panel', s * 285, 0, 66, 1, 32, 288);
    for (let i = 0; i < 4; i++) b.box('white', s * 16.5, 4 + i * 4, -7, 0.6, 0.78, 122);
    b.box('glass', s * 17, 0, -17, 0.42, 21, 104);
  }
  for (const [x, z, w, d] of [
    [-151, -19, 268, 116],
    [151, -19, 268, 116],
    [-68, 131, 432, 157],
    [231, 131, 108, 157],
  ])
    b.floor('panel', x, z, w, d, 31, 9);
  b.box('glass', 161, 13, 211.45, 22, 17, 0.4);
  b.box('ivory', 161, 7, 212, 27, 2, 7);
  plaque(root, 161, 9.25, 215.57, 14, 3.84, 'ایران مال', 'IRAN MALL', '#32312c', '#ffc56f');
  b.floor('panel', 161, 126, 17, 152, 16.9, 7);
  b.floor('porcelain', -47, 43, 464, 16, 14, 5);
  b.box('granite', 0, 0.15, 0, 5.5, 0.22, 78);
  b.floor('azure', 0, 0, 5.18, 77, 0.41);
  for (let j = 0; j < 38; j++) {
    const z = -37 + j * 2;
    for (const x of [-1, 1]) b.box('fluorescent', x, 0.41, z, 0.05, 0.6 + 0.3 * Math.cos(j), 0.05);
  }
  b.floor('clear', 0, -7, 34, 124, 21);
  for (let i = -68; i < 55; i += 2.4) b.box('steel', 0, 20.8, i, 34, 0.34, 0.18);
  for (let i = 0; i < 17; i++) {
    const x = -275 + i * 8;
    for (let j = 0; j < 16; j++) {
      const p = (t) => [x, 4.8 + 6 * Math.sin(t), 43 + 8 * Math.cos(t)];
      const a = p((j * Math.PI) / 16),
        d = p(((j + 1) * Math.PI) / 16);
      b.quad('bond', a, d, [x + 8, d[1], d[2]], [x + 8, a[1], a[2]], 1, 3);
      beam(b, 'teal', a, d, 0.24, 0.31);
    }
    b.box('bronze', x, 5, 43, 0.08, 5.8, 0.08);
    b.box('goldLight', x, 4, 43, 0.63, 1, 0.63);
  }
  plaque(
    root,
    161,
    4.22,
    35.9,
    12,
    2.7,
    'باغ ماهان  •  بازار سنتی',
    '←  MAHAN GARDEN     /     BAZAAR',
    '#23394a',
  );
  plaque(root, 0, 4.2, -61, 13, 3, 'باغ ماهان', 'MAHAN GARDEN', '#1b4943');
  plaque(
    root,
    -275,
    3.7,
    43,
    10,
    2.3,
    'بازار سنتی',
    'TRADITIONAL BAZAAR',
    '#64382a',
    'white',
    Math.PI / 2,
  );
}
export function mall(s, root) {
  mats.mallStone ??= lambert(0xffedcf, mats.porcelain.map, { emissive: 0x736555 });
  mats.mallTile ??= lambert(0xfaf1ed, mats.porcelain.map, { emissive: 0x746e64 });
  const b = new Batch();
  if (s.id === 'iran') iranMall(root, b);
  else {
    atrium(s, root, b);
    facade(s, root, b);
  }
  b.finish(root);
}
