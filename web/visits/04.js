// Plan and east offset: https://www.openstreetmap.org/relation/4749898 and scene.pack (5,4).
// https://commons.wikimedia.org/wiki/Category:Dar_ul-Funun — دارالفنون.jpg (gate), 2088 (court).
// https://en.wikipedia.org/wiki/Dar_al-Fonun — founding and Ferdowsi inscription.
// Approximate elevations; the connecting passage and walkable west arcade are interpretive.
const g = -9, sides = [-1, 1];
const wings = [
  [0, -26.75, 28.5, 3.25], [-33.9, 0.5, 5.4, 30.5], [33.9, 0.5, 5.4, 30.5],
  [-19.45, 26, 9.05, 5], [10.45, 26, 18.05, 5],
  ...sides.map(s => [g + s * 7.2, 39, 5.8, 8]),
];
const piers = Array.from({ length: 20 }, (_, i) => [3 * i - 28.5, -21, 0.3, 0.3]);
export const site = {
  name: 'Dar ol-Fonun School', fa: 'مدرسه دارالفنون', kind: 'museum', tour: 'History',
  x: 1977.3, z: 1799.2, angle: -1.449, arrival: [g, 59, 0.255], aim: [g, 47],
  caption: 'Walk beneath Ferdowsi’s verse into the teaching court of Amir Kabir’s 1851 polytechnic.',
  aliases: 'Dar al-Fonun Dar ul-Funun Darolfonoon Dar ol Fonoun دار الفنون امیرکبیر ناصرخسرو',
  lots: [[0, 0, 40, 32], [g, 41, 14.5, 9]],
  solids: [...wings, ...piers, [0, 0, 3.9, 3.9],
    ...sides.flatMap(s => [[g + s * 5.2, 48, 3.2, 1.1], [g + s * 2.96, 50, 0.8, 0.47]])],
};

const rise = u => Math.sqrt(Math.max(0, 1 - u * u)) * (1 - 0.34 * Math.abs(u));

// Timber sashes: square lower lights, pointed upper lights. p maps the reveal to any wall.
function sash(b, p, upper) {
  const y = upper ? 4.65 : 0.87, h = upper ? 1.87 : 2.5;
  const panel = (key, x, a, w, l, d) => b.quad(key,
    p(x, a, d), p(x + w, a, d), p(x + w, a + l, d), p(x, a + l, d));
  panel('earth', -0.91, y, 1.82, h, 0.022);
  panel('glass', -0.8, y + 0.1, 1.6, h - 0.18, 0.038);
  for (const x of [-0.31, 0.25]) panel('stoneRose', x, y, 0.06, h, 0.063);
  panel('bronze', -0.82, y + h - 0.55, 1.64, 0.08, 0.07);
  panel('carved', -1, y - 0.08, 2, 0.1, 0.1);
  if (!upper) return;
  const tip = (i, r) => p(i * r / 4, y + h + rise(i / 4) * r, 0.045);
  for (let i = -4; i < 4; i++) {
    b.quad('glass', p(i * 0.2, y + h, 0.045), p((i + 1) * 0.2, y + h, 0.045),
      tip(i + 1, 0.8), tip(i, 0.8));
    b.quad('brick', tip(i, 0.8), tip(i + 1, 0.8), tip(i + 1, 0.99), tip(i, 0.99));
  }
}

// True openings, including the underside of each vault. Glazed lozenges line the tall iwan.
function vault(b, x, z, y, r, h, top, depth, tiled = false) {
  const n = tiled ? 24 : 8, rim = tiled ? 0.22 : 0.12;
  const point = (i, d, w = 0) => {
    const u = Math.sin(Math.PI * (i / n - 0.5));
    const chevron = tiled && d > 0 && d < depth ? (i % 2 - 0.5) * 0.14 : 0;
    return [x + (r + w) * u, y + (h + w) * rise(u), z - d + chevron];
  };
  for (let i = 0; i < n; i++) {
    const a = point(i, 0), c = point(i + 1, 0);
    b.quad(tiled ? 'enamelBlue' : 'stoneRose', a, c, [c[0], top, z], [a[0], top, z]);
    b.quad('stoneRose', point(i, depth), point(i + 1, depth), [c[0], top, z - depth], [a[0], top, z - depth]);
    b.quad(tiled ? 'stoneRose' : 'brick', point(i, -0.025), point(i + 1, -0.025),
      point(i + 1, -0.025, rim), point(i, -0.025, rim));
    const rows = tiled ? 8 : 1;
    for (let j = 0; j < rows; j++) {
      const u = depth * j / rows, v = depth * (j + 1) / rows;
      const key = tiled ? ['cobalt', 'jade', 'ivory', 'enamelBlue', 'honey'][(i + 2 * j) % 5] : 'carved';
      b.quad(key, point(i, u), point(i + 1, u), point(i + 1, v), point(i, v));
    }
  }
}

function entrance(b, sign) {
  const block = (k, u, y, z, w, h, d) => b.box(k, g + u, y, z, w, h, d);
  const star = (x, y, z, r, ink) => {
    const p = (i, a) => [g + x + Math.cos(i * Math.PI / 4) * a, y + Math.sin(i * Math.PI / 4) * a, z];
    for (const i of [0, 1]) b.quad(ink, p(i, r), p(i + 2, r), p(i + 4, r), p(i + 6, r));
    b.quad('honey', [g + x - r / 2, y, z + 0.01], [g + x, y - r / 2, z + 0.01],
      [g + x + r / 2, y, z + 0.01], [g + x, y + r / 2, z + 0.01]);
  };
  b.floor('pavers', g, 52.5, 28.8, 11, 0.14, 2.4);
  vault(b, g, 49, 5.67, 2, 2.46, 8.92, 2, true);
  block('stoneRose', 0, 8.92, 47.15, 8.35, 1.39, 3.7);
  block('patina', 0, 10.31, 47.15, 8.56, 0.1, 4.02);
  block('brick', 0, 9.12, 49.02, 5.4, 0.92, 0.1);
  sign(g, 9.58, 49.09, 5.22, 0.77, 'توانا بود هر که دانا بود   ز دانش دل پیر برنا بود',
    'Knowledge gives strength and keeps the heart young', '#194079', '#fff2cc');
  sign(g, 3.82, 47.11, 2.78, 0.65, site.fa, 'Dar ol-Fonun · 1851', '#112b56', '#fff6db');
  // Coloured star lights above the open doors.
  block('umber', 0, 4.22, 47.03, 2.52, 1.62, 0.08);
  for (let i = -6; i < 6; i++) {
    const p = (j, r) => [g + j * r / 6, 5.84 + r * rise(j / 6), 47.08];
    b.quad('plum', [g + i * 0.21, 5.84, 47.08], [g + (i + 1) * 0.21, 5.84, 47.08],
      p(i + 1, 1.26), p(i, 1.26));
    b.quad('earth', p(i, 1.26), p(i + 1, 1.26), p(i + 1, 1.4), p(i, 1.4));
  }
  for (let i = -2; i <= 2; i++) for (let j = 0; j < 5 - Math.abs(i); j++)
    star(i * 0.47, 4.52 + j * 0.46, 47.12, 0.26, (i + j) % 2 ? 'azure' : 'ivory');
  for (const s of sides) {
    block('stoneRose', s * 6.25, -0.6, 47.72, 4.2, 8.63, 1.44);
    block('bronze', s * 6.25, 7.52, 48.47, 4.2, 0.38, 0.12);
    block('pavers', s * 6.25, -0.25, 48.46, 4.2, 0.94, 0.14);
    block('brick', s * 8.12, -0.1, 48.46, 0.44, 8.23, 0.21);
    for (let i = 0; i < 12; i++) block('honey', s * (4.38 + i * 0.34), 7.62, 48.55, 0.17, 0.28, 0.14);
    for (const upper of [false, true]) sash(b, (x, y, d) => [g + s * 6.25 + x, y, 48.44 + d], upper);
    for (let i = 0; i < 6; i++) for (const dir of sides) {
      const bar = (j, w) => [g + s * 6.25 - 0.65 + 0.26 * i + (j % 2 - 0.5) * dir * 0.26 + w,
        0.95 + j * 0.59, 48.55];
      for (let j = 0; j < 4; j++) b.quad('ivory', bar(j, 0), bar(j, 0.018), bar(j + 1, 0.018), bar(j + 1, 0));
    }
    block('stoneRose', s * 3.07, -0.6, 47.66, 2.14, 10.9, 1.32);
    block('stoneRose', s * 3.39, -0.6, 48.69, 1.56, 10.95, 0.8);
    block('pavers', s * 3.39, -0.4, 49.1, 1.58, 1.38, 0.08);
    for (let i = 0; i < 72; i++) {
      const x = g + s * 3.39;
      b.wall('brick', [x - 0.78, 49.105], [x + 0.78, 49.105], 1 + i * 0.13, 0.019);
      const wing = g + s * 6.25;
      if (i < 51) b.wall('brick', [wing - 2.1, 48.45], [wing + 2.1, 48.45], 1 + i * 0.13, 0.017);
    }
    block('enamelBlue', s * 2.31, 5.67, 48.66, 0.62, 3.25, 0.68);
    for (let i = 0; i < 9; i++) for (let j = 0; j < 11; j++) {
      const x = 0.15 + i * 0.286, y = 8.75 - j * 0.285;
      if (y > 5.82 + 2.7 * rise(x / 2.3)) star(s * x, y, 49.05, 0.14, (i + j) % 2 ? 'jade' : 'ivory');
    }
    const col = g + s * 2.31;
    block('patina', s * 2.31, -0.4, 48.68, 0.74, 1.32, 0.74);
    b.lathe('metal', col, 48.68, 0.92, [[0.35, 0], [0.35, 0.12], [0.24, 0.23],
      [0.2, 4.23], [0.27, 4.31], [0.24, 4.36], [0.4, 4.7]], 12);
    block('cast', s * 2.31, 5.55, 48.68, 0.81, 0.14, 0.81);
    // Panelled leaves swung out to the sides.
    const leaf = (u, y, d) => [g + s * (1.25 + 0.64 * u - d), y, 47.07 + 1.08 * u + d];
    b.quad('earth', leaf(0, 0.16, 0), leaf(1, 0.16, 0), leaf(1, 3.38, 0), leaf(0, 3.38, 0));
    for (const y of [0.3, 1.34, 2.38]) b.quad('bronze', leaf(0.1, y, 0.02), leaf(0.9, y, 0.02),
      leaf(0.9, y + 0.86, 0.02), leaf(0.1, y + 0.86, 0.02));
    const lamp = g + s * 3.4;
    b.rod('iron', [lamp, 0.12, 50.3], [lamp, 3.2, 50.3], 0.089, 0.053);
    b.ball('light', lamp, 3.34, 50.3, 0.23);
    b.floor('lampPool', lamp, 50.3, 7, 7, 0.18);
    const pot = g + s * 2.56;
    b.lathe('bronze', pot, 49.94, 0.11, [[0.21, 0], [0.33, 0.48], [0.39, 0.53], [0.39, 0.6]], 10);
    b.disc('umber', pot, 49.94, 0.67, 0.33, 0.33, 0.035, 10);
    for (let i = 0; i < 15; i++) {
      const blade = (a, r, h) => [pot + r * Math.cos(a), h, 49.94 + r * Math.sin(a)];
      const a = i * 2.4;
      b.quad('leaf', blade(a, 0, 0.7), blade(a - 0.35, 0.22, 1.1),
        blade(a, 0.25 + i * 0.018, 1.6 - i * 0.025), blade(a + 0.35, 0.22, 1.1));
    }
    b.tree(g + s * 9.3, 53.1, 8.4, 'plane', 0.14);
  }
}

export function draw(b, sign) {
  for (const [x, z, a, d] of wings) {
    b.box('stoneRose', x, -0.65, z, 2 * a, 8.88, 2 * d);
    b.box('brick', x, 7.98, z, 2 * a + 0.16, 0.16, 2 * d + 0.16);
    b.box('metal', x, 8.23, z, 2 * a + 0.24, 0.13, 2 * d + 0.24);
  }
  // Lantern-lit passage between the street and the court.
  b.box('stoneRose', g, 3.4, 34, 2.8, 4.83, 26);
  b.floor('carved', g, 34, 2.8, 26, 3.4);
  b.floor('porcelain', g, 34, 2.8, 26, 0.14, 1.6);
  for (const z of [21.35, 26.45, 31.55, 36.65, 41.75, 46.85]) {
    vault(b, g, z, 2.22, 1.4, 1.11, 3.41, 0.32);
    b.box('goldLight', g, 3.17, z - 1.4, 0.36, 0.24, 0.36);
    b.floor('goldLight', g, z - 1.4, 0.36, 0.36, 3.17);
    b.floor('lampPool', g, z - 1.4, 4.8, 5.6, 0.19);
    for (const s of sides) b.box('brick', g + s * 1.38, 0, z - 0.16, 0.16, 3.39, 0.36);
  }
  entrance(b, sign);
  for (let i = -2.5; i <= 2.5; i++) for (let j = -3; j <= 3; j++)
    b.floor('pavers', i * 9.5, j * 6, 9.5, 6, 0.14, 2);
  b.floor('porcelain', 0, -22.25, 57, 2.5, 0.15, 1.8);
  b.box('stoneRose', 0, 4.12, -22.1, 57, 4.11, 2.8);
  b.floor('carved', 0, -22.1, 57, 2.8, 4.12);
  b.box('metal', 0, 8.23, -22, 57, 0.13, 2.95);
  b.box('brick', 0, 7.98, -20.71, 57, 0.16, 0.18);
  for (const [x, z] of piers) {
    b.box('stoneRose', x, 0, z, 0.6, 4.12, 0.6);
    b.box('carved', x, 2.53, z, 0.75, 0.17, 0.76);
    b.box('patina', x, -0.2, z, 0.69, 0.75, 0.69);
  }
  for (let x = -27; x <= 27; x += 3) {
    vault(b, x, -20.69, 2.7, 1.2, 1.21, 4.13, 0.62);
    for (const upper of [false, true]) {
      sash(b, (u, y, d) => [x + u, y, (upper ? -20.7 : -23.5) + d], upper);
      if (x !== g || upper) sash(b, (u, y, d) => [x + u, y, 21 - d], upper);
    }
  }
  sign(0, 4.24, -20.58, 3.35, 0.58, 'طب و مهندسی', 'Medicine · Engineering', '#16375a', '#fff2d6');
  for (const s of sides) {
    for (let i = -2; i <= 2; i++) {
      b.box('brick', s * 28.46, 0, i * 9, 0.26, 8, 0.39);
      b.box('enamelBlue', s * 28.44, 3.79, i * 9 + 1.5, 0.16, 0.5, 1.04);
    }
    for (let z = -19.5; z < 21; z += 3) for (const upper of [false, true])
      sash(b, (u, y, d) => [s * (28.5 - d), y, z + u], upper);
    for (const t of sides) {
      for (const [x, w] of [[5, 4], [17.5, 13]]) {
        b.box('leaf', s * x, 0.1, t * 10, w, 0.16, 12);
        b.box('leaf', s * x, 0.24, t * 4.3, w, 0.64, 0.66);
        b.tree(s * x, t * 8, x + s > 9 ? 15 : 11, 'cedar', 0.26);
        b.tree(s * (x + 1), t * 14, 9, 'plane', 0.26);
      }
      b.bench(s * 5.5, t * 3.51, t > 0 ? Math.PI : 0);
      b.lamp(s * 11.6, t * 3.5, 3.3);
    }
  }
  b.disc('porcelain', 0, 0, -0.12, 4.1, 4.1, 0.55, 8);
  b.disc('poolTile', 0, 0, 0.43, 3.89, 3.89, 0.02, 8);
  b.disc('azure', 0, 0, 0.45, 0.21, 0.21, 0.28, 8);
  for (let i = 0; i < 8; i++) {
    const p = (r, h) => [r * Math.cos(i * Math.PI / 4), h, r * Math.sin(i * Math.PI / 4)];
    b.rod('spray', p(0, 0.73), p(0.21, 1.1), 0.04, 0.02, 4);
    b.rod('spray', p(0.21, 1.1), p(0.5, 0.45), 0.02, 0.045, 4);
  }
}
