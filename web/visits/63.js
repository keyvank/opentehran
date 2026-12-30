// OSM درب ورودی دانشگاه آزاد علوم و تحقیقات (data/search.gz); uphill lane to
// Danesh in scene.pack runs (+15,-15). Set the median just west of that lane.
// https://ana.ir/files/fa/news/1401/10/25/127756_325.jpg — sign, planting, needle.
// https://avije.org/رشته-های-کارشناسی-علوم-تحقیقات/ — reverse view of the split
// gate. Stone profiles, dimensions, kiosk and spacing down the slope estimated.
const sides = [-1, 1];
const axis = -5.6, gate = -6;
const boardX = -16.25, boardZ = 8.85, yaw = 0.38;

export const site = {
  name: 'Islamic Azad University · Science and Research Gate',
  fa: 'سردر دانشگاه آزاد اسلامی واحد علوم و تحقیقات', kind: 'university',
  x: -7491, z: -8998, angle: Math.PI / 4,
  arrival: [0.6, 25.9, 0.26], aim: [-9.6, gate],
  caption: 'Hesarak · Look for the two stone wings and central spire on the campus seal.',
  aliases: 'SRBIAU IAU Science & Research Branch Olum Tahqiqat Oloom Tahghighat حصارک علوم تحقیقات',
  lots: [[-5, -2, 18.5, 16]],
  solids: [
    [axis, gate, 2.12, 2.15], [6.65, -3.75, 1.92, 1.32], [17.5, -6.4, 6, 0.34],
    ...sides.map(s => [axis + 13.75 * s, gate, 3.45, 1.29]),
    ...[-1, 0, 1].map(i => [boardX + i * 3.1, boardZ - i * 1.24, 1.7, 1.36]),
  ],
};

// Counter the local grade sampled from terrain.bin for the carved work only.
// Kerbs, planting and walks stay draped. The sign has its own, higher datum.
const frame = (x, z, angle) => (u, y, v) => {
  const a = u * Math.cos(angle) + v * Math.sin(angle);
  const d = v * Math.cos(angle) - u * Math.sin(angle);
  return [x + a, y + 0.1193 * a + 0.0486 * d, z + d];
};
const centre = frame(axis, gate, 0);

// Sweep a closed section, including the soffits over the two approaches.
function sweep(b, key, rows) {
  b.quad(key, ...rows[0]);
  b.quad(key, ...rows.at(-1));
  for (let i = 1; i < rows.length; i++) {
    const a = rows[i - 1], c = rows[i];
    for (let j = 0; j < 4; j++) {
      const k = (j + 1) % 4;
      b.quad(key, a[j], a[k], c[k], c[j]);
    }
  }
}

function slab(b, key, point, back, front, profile) {
  sweep(b, key, profile.map(([x, lo, hi]) => [
    point(x, lo, back), point(x, lo, front), point(x, hi, front), point(x, hi, back),
  ]));
}

function wing(b, s) {
  const p = (x, y, z) => centre(s * x, y, z);
  // The cut-out follows a parabola, ending in a little downturned beak.
  const arch = t => [10.4 - 4.62 * t * t, 2.32 + t * (6.6 - 2.55 * t), 4.93 + 2.34 * t * t];
  const curve = Array.from({ length: 19 }, (_, i) => arch(i / 18));
  const tip = [5.14, 6.02, 6.09];
  slab(b, 'carved', p, -0.85, 0.85, [...curve, tip]);
  slab(b, 'ivory', p, -0.85, 0.85, [[10.4, -2.6, 4.93], [12.95, -2.6, 4.54]]);
  slab(b, 'carved', p, -0.91, 0.92, [...curve, tip].map(([x, , y]) => [x, y - 0.09, y + 0.04]));
  for (let i = 1; i < 10; i++) {
    const [x, low, top] = arch(Math.sqrt(i / 10));
    b.rod('cast', p(x, low, 0.85), p(x, top - 0.09, 0.85), 0.012, 0.012, 4);
  }
  for (const t of [0.32, 0.62, 0.84]) {
    const [x, y] = arch(t);
    b.rod('goldLight', p(x, y - 0.035, -0.5), p(x, y - 0.035, 0.5), 0.045);
  }
  // Staggered leaves of the book, rounding off towards the centre.
  for (let j = 0; j < 2; j++) {
    const a = 12.74 + 2.37 * j, w = j ? 1.96 : 2.3;
    const z = j ? 0.59 : 1.19;
    const leaf = Array.from({ length: 13 }, (_, i) => {
      const t = i * Math.PI / 24;
      return [a + w * (1 - Math.cos(t)), -2.8, 5.44 - 0.55 * j + 1.68 * Math.sin(t)];
    });
    slab(b, 'carved', p, -1.17, z, leaf);
    slab(b, 'ivory', p, -1.2, z + 0.046, leaf.map(([x, , y]) => [x, y - 0.14, y + 0.02]));
    for (const f of [0.18, 0.51, 0.84]) {
      const x = a + w * f, h = 5.44 - 0.55 * j + 1.68 * Math.sqrt(f * (2 - f));
      b.rod('stoneRose', p(x, -2.3, z), p(x, h - 0.14, z), 0.018, 0.018, 5);
    }
  }
  b.box('porcelain', axis + s * 13.75, -0.38, gate, 6.9, 0.91, 2.55);
  b.floor('lampPool', axis + s * 10, gate + 1.25, 8, 8, 0.2);
}

function spire(b) {
  b.box('cast', axis, -0.47, gate, 4.22, 0.96, 4.28);
  const rings = [[-0.1, 2.01], [1.26, 2.01], [1.48, 1.86], [2, 1.51], [2.7, 1.17],
    [3.6, 0.91], [4.5, 0.73], [6.3, 0.62], [13.5, 0.54], [19.9, 0.47]];
  const corners = [[-1, 1], [1, 1], [1, -1], [-1, -1]];
  sweep(b, 'carved', rings.map(([y, r]) => corners.map(([u, v]) => centre(u * r, y, v * r))));
  for (const s of sides) {
    // Narrow crossed inlays split the top of the shaft like a pen nib.
    for (const face of sides) {
      b.rod('bronze', centre(-s * 0.51, 13.48, face * 0.55), centre(s * 0.51, 14.56, face * 0.54), 0.049);
      b.rod('cast', centre(s * 0.09, 14.14, face * 0.54), centre(s * 0.09, 19.93, face * 0.47), 0.075);
    }
    slab(b, 'ivory', centre, -0.47, 0.47, [[s * 0.09, 19.82, 20.02], [s * 0.47, 19.82, 20.43]]);
    for (let i = 1; i < 7; i++) {
      const [y, a] = rings[i], [h, d] = rings[i + 1];
      b.rod('stoneRose', centre(s * a * 0.73, y, a), centre(s * d * 0.73, h, d), 0.045);
    }
    b.rod('goldLight', centre(1.01 * s, 1, 2.02), centre(1.86 * s, 1, 2.02), 0.052);
  }
  b.rod('steel', centre(0, 19.75, 0), centre(0, 22.35, 0), 0.062, 0.04);
  const flag = (i, j) => centre(i * 0.34, 22.24 - j * 0.51 - 0.02 * i, 0.19 * Math.sin(i * 1.23));
  for (const [j, key] of ['teal', 'white', 'red'].entries())
    for (let i = 0; i < 8; i++) b.quad(key, flag(i, j), flag(i + 1, j), flag(i + 1, j + 1), flag(i, j + 1));
}

function nameStone(b, sign) {
  const p = frame(boardX, boardZ, yaw);
  const bar = (key, x, y, z, w, h, d) => slab(b, key, p, z - d / 2, z + d / 2,
    [[x - w / 2, y, y + h], [x + w / 2, y, y + h]]);
  b.disc('porcelain', boardX, boardZ, -0.24, 4.55, 1.85, 0.79, 32);
  b.disc('leaf', boardX, boardZ, 0.54, 4.41, 1.7, 0.035, 32);
  for (const s of sides) {
    b.rod('patina', p(s * 0.36, 0.27, 0), p(s * 1.48, 1.42, 0), 0.41, 0.34);
    bar('carved', 4.91 * s, 1.32, 0, 0.21, 3.58, 0.97);
  }
  bar('ivory', 0, 1.39, 0, 9.77, 3.42, 0.78);
  bar('carved', 0, 1.27, 0, 10.06, 0.17, 0.95);
  bar('carved', 0, 4.77, 0, 10.08, 0.2, 1.03);
  sign(...p(0, 4, 0.41), 6.7, 1.42, 'دانشگاه آزاد اسلامی', 'ISLAMIC AZAD UNIVERSITY', '#f4e8d2', '#643d29', yaw);
  sign(...p(0, 2.4, 0.41), 9.36, 1.76, 'واحد علوم و تحقیقات', 'SCIENCE & RESEARCH BRANCH', '#f4e8d2', '#643d29', yaw);
  // Folded wings of the Azad emblem in relief at the right of the inscription.
  for (const s of sides) {
    const q = (x, y) => p(4.09 + s * x, y, 0.43);
    b.quad('patina', q(0, 3.98), q(0.35, 3.8), q(0.32, 3.43), q(0, 3.82));
    for (const y of [3.83, 4.04, 4.25])
      b.quad('bronze', q(0, y), q(0.48, y + 0.32), q(0.48, y + 0.51), q(0, y + 0.19));
  }
  b.rod('iron', p(-4.83, 5.29, 1.24), p(4.83, 5.29, 1.24), 0.033);
  for (const x of [-4.8, 0, 4.8]) b.rod('iron', p(x, 4.87, 0), p(x, 5.29, 1.24), 0.035);
  for (const x of [-3.9, -1.3, 1.3, 3.9]) {
    bar('iron', x, 5.04, 1.23, 0.43, 0.28, 0.29);
    bar('light', x, 5.01, 1.17, 0.35, 0.035, 0.22);
  }
  b.floor('lampPool', boardX, boardZ + 1, 12, 9, 0.21);
}

export function draw(b, sign) {
  spire(b);
  for (const s of sides) wing(b, s);
  nameStone(b, sign);
  // Paved pedestrian lane and the green-and-white edge of the planted fork.
  b.floor('pavers', -10.8, -9.5, 8.8, 26, 0.145, 2.6);
  b.floor('porcelain', -6.24, 7.65, 2.53, 14, 0.157, 2.1);
  for (let i = 3; i < 20; i++)
    b.box(i % 2 ? 'white' : 'teal', -7.57, -0.1, 1 + 0.69 * i, 0.18, 0.34, 0.69);
  for (let i = 0; i < 11; i++) {
    const x = boardX - 4.7 + 1.02 * i, z = boardZ + 4.32 - i * 0.34;
    b.tree(x, z, 0.85 + 0.25 * Math.sin(i * 4), 'hedge', 0.08);
    for (let j = 0; j < 9; j++) {
      const a = j * 2.4 + i, h = 1.06 + 0.38 * Math.sin(i + j);
      b.quad(j % 3 ? 'leaf' : 'bronze', [x - 0.05, 0.1, z], [x + 0.05, 0.1, z],
        [x + 0.46 * Math.cos(a), h, z + 0.4 * Math.sin(a)], [x + 0.16 * Math.cos(a), h * 0.72, z]);
    }
  }
  b.flowerBed(-10.2, 11.6, 2.05, 0.84, 'rose');
  b.flowerBed(-14.3, 13.2, 1.9, 0.72, 'white');
  b.flowerBed(9.7, -3.25, 0.88, 1.02, 'rose');
  for (const x of [-21, -17.5, 10.8, 16.3, 22]) {
    b.tree(x, -12.8, 7.4 + Math.sin(x), 'cypress');
    b.tree(x + 1, -18.5, 10.4 + Math.cos(x), 'plane');
  }
  // Enamel-roofed information window beside the open vehicle passage.
  const x = 6.65, z = -3.75;
  b.box('porcelain', x, -0.6, z, 3.8, 1.61, 2.56);
  b.box('glass', x, 1, z, 3.74, 1.66, 2.51);
  for (const y of [1, 2.24, 2.61]) b.box('steel', x, y, z, 3.84, 0.09, 2.59);
  for (const s of sides) {
    for (const i of [-1, 0, 1]) b.box('steel', x + 1.88 * s, 1, z + 1.25 * i, 0.09, 1.64, 0.1);
    b.box('steel', x + 0.68 * s, 1, z + 1.27, 0.09, 1.66, 0.09);
  }
  b.box('enamelBlue', x, 2.68, z, 4.32, 0.78, 3.16);
  b.floor('ivory', x, z, 4.32, 3.16, 2.68);
  b.box('fluorescent', x, 2.59, z + 1.48, 3.58, 0.085, 0.09);
  sign(x, 3.07, z + 1.61, 2.4, 0.46, 'اطلاعات', 'Information', '#204a78', '#fff8dd');
  // The campus fence has circular iron scallops between the stone posts.
  b.box('carved', 17.5, -0.46, -6.4, 12, 1.5, 0.5);
  b.box('ivory', 23.5, 1, -6.4, 0.16, 1.88, 0.38);
  for (let i = 0; i < 5; i++) {
    const u = 11.5 + 2.4 * i;
    b.box('ivory', u, 1, -6.4, 0.16, 1.88, 0.38);
    const q = k => [u + 1.2 + 1.19 * Math.sin(k * Math.PI / 12), 1.92 + 0.98 * Math.cos(k * Math.PI / 12), -6.4];
    for (let j = 0; j < 24; j++) b.rod('iron', q(j), q(j + 1), 0.047, 0.047, 5);
    b.tree(u + 1.2, -5.46, 1.2, 'hedge');
  }
}
