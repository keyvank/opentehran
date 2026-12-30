// https://www.openstreetmap.org/?mlat=35.786562&mlon=51.459481#map=19/35.786562/51.459481
// OpenTehran OSM extract: data/search.gz (Arghavan Park, Arqavan Library);
// data/scene.pack, four-corner lawn between Nourian and Arghavan and its forked paths.
// Library massing, spring planting, reading shade and recreation equipment are interpretive.
export const site = {
  name: 'Arghavan Park', fa: 'بوستان ارغوان', kind: 'park',
  x: 5383, z: -9604, angle: 0, arrival: [0, 15, 0.095],
  caption: 'Ekhtiarieh · Redbud walk, outdoor gym and Arghavan Library',
  aliases: 'Arqavan Park Arghavan Library Ekhtiyariyeh پارک ارغوان کتابخانه ارغوان اختیاریه',
  extent: [-38, -46, 24, 68],
  lots: [[-20, -40, 5.5, 6], [0, 0, 17, 16]],
  solids: [
    [-20, -40, 5, 5.5], [-3, 0, 0.48, 1.77], [3, 0, 0.48, 1.77],
    [0, -6, 2.1, 1], [0, -6, 1.6, 1.6], [0, -6, 1, 2.1],
    [-4.1, 4.6, 1.15, 1], [4.1, 4.6, 1.15, 1], [-15, 6, 1.37, 0.76],
    [-6.1, -6.5, 1.15, 1], [-16.4, -30.5, 1.15, 1],
    [8.6, 3.3, 0.98, 0.32], [12, 3.3, 1, 0.52], [11, 0, 1.4, 0.14],
  ],
};

const { sin, cos, PI } = Math;
const sides = [-1, 1];

// Arghavan (Cercis) flowers along the wood before it leafs out.
function redbud(b, x, z, turn) {
  b.disc('carved', x, z, 0, 1.4, 1.18, 0.38, 16);
  b.flowerBed(x, z, 1.26, 1.04, 'honey');
  const fork = [x + 0.16 * sin(turn), 1.36, z];
  b.rod('umber', [x, 0.07, z], fork, 0.18, 0.115);
  for (let i = 0; i < 9; i++) {
    const a = i * 2.4 + turn, r = 1.65 + 0.55 * sin(a * 3);
    const p = (u, h, v) => [fork[0] + u * cos(a) - v * sin(a), h, z + u * sin(a) + v * cos(a)];
    const elbow = p(r * 0.44, 2 + i * 0.18, 0);
    b.rod('umber', fork, elbow, 0.087, 0.048, 5);
    for (const s of sides) {
      const tip = p(r + s * 0.28, 3.1 + i * 0.19 + s * 0.32, s * 0.44);
      b.rod('earth', elbow, tip, 0.05, 0.012, 5);
      for (let j = 0; j < 9; j++) {
        const [u, h, v] = elbow.map((c, k) => c + (tip[k] - c) * j / 8);
        const t = a + j * 2.1, d = 0.17 + 0.08 * sin(j + a);
        for (const k of sides) {
          const dx = d * cos(t + k), dz = d * sin(t + k);
          b.quad(k < 0 ? 'plum' : j === 8 ? 'leaf' : 'rose',
            [u - dx, h - 0.09, v - dz], [u, h - d, v], [u + dx, h, v + dz],
            [u - dz * 0.5, h + d, v + dx * 0.5]);
        }
      }
    }
  }
}

// The two curled halves of the roof meet like the pages of a book.
function readingShade(b, sign) {
  for (const s of sides) {
    const page = (i, z, h = 0) => [s * 0.38 * i, 3.86 + 0.94 * sin(i * 0.2) + h, z];
    for (let i = 0; i < 12; i++) {
      const j = i + 1;
      b.quad('teal', page(i, 2.3), page(j, 2.3), page(j, -2.3), page(i, -2.3));
      b.quad('ivory', page(i, 2.3, -0.22), page(j, 2.3, -0.22), page(j, -2.3, -0.22), page(i, -2.3, -0.22));
      const [x, y] = page(j, 0);
      b.box('earth', x, y - 0.31, 0, 0.1, 0.14, 4.6);
      b.floor('umber', x, 0, 0.1, 4.6, y - 0.31);
      for (const z of [-2.3, 2.3]) {
        b.quad('stoneRose', page(i, z), page(j, z), page(j, z, -0.22), page(i, z, -0.22));
        b.rod('teal', page(i, z), page(j, z), 0.075, 0.075, 5);
        b.rod('goldLight', page(i, z, -0.2), page(j, z, -0.2), 0.024, 0.024, 4);
      }
    }
    b.quad('teal', page(12, -2.3), page(12, 2.3), page(12, 2.3, -0.22), page(12, -2.3, -0.22));
    for (const z of [-1.45, 1.45]) {
      const x = 3 * s;
      b.box('carved', x, 0, z, 0.64, 0.63, 0.64);
      b.box('teal', x, 0.63, z, 0.53, 0.14, 0.53);
      b.box('umber', x, 0.77, z, 0.26, 3.81, 0.26);
      b.rod('earth', [x, 2.46, z], [s * 1.73, 3.58, z], 0.12, 0.12, 6);
      b.rod('earth', [x, 3.26, z], [s * 4.18, 4.4, z], 0.12, 0.12, 6);
    }
    b.box('umber', 0, 3.51, 1.45 * s, 6.7, 0.21, 0.21);
    b.floor('umber', 0, 1.45 * s, 6.7, 0.21, 3.51);
    const u = s * 2.7;
    b.rod('bronze', [u, 3.53, 2], [u, 4.6, 2], 0.023);
    b.lathe('bronze', u, 2, 3.34, [[0.22, 0], [0.2, 0.07], [0.03, 0.21]], 6);
    b.disc('light', u, 2, 2.94, 0.16, 0.16, 0.41, 6);
    b.lathe('bronze', u, 2, 2.82, [[0, 0], [0.18, 0.1], [0.18, 0.16]], 6);
    b.bench(2.84 * s, 0, s * PI / 2);
  }
  b.box('bronze', 0, 2.6, 2.15, 4.72, 1.18, 0.16);
  sign(0, 3.19, 2.25, 4.56, 1.04, site.fa, site.name, '#164749', '#fff3ce');
  b.floor('lampPool', 0, 1, 11, 11, 0.19);
}

function fountain(b) {
  b.disc('porcelain', 0, -6, 0.08, 2.15, 2.15, 0.38, 32);
  b.disc('poolTile', 0, -6, 0.46, 1.92, 1.92, 0.025, 32);
  b.ring('teal', 0, -6, 0.49, 2.01, 2.01, 0.12, 32);
  b.lathe('teal', 0, -6, 0.48, [[0.38, 0], [0.19, 0.36], [0.55, 0.59], [0.56, 0.68]], 16);
  b.disc('poolTile', 0, -6, 1.15, 0.55, 0.55, 0.015, 16);
  b.rod('spray', [0, 1.16, -6], [0, 2.05, -6], 0.088, 0.025);
  for (let i = 0; i < 8; i++) {
    const a = PI * i / 4;
    const jet = t => [(0.23 + 1.39 * t) * sin(a), 1.16 + 2.2 * t - 2.9 * t * t,
      (0.23 + 1.39 * t) * cos(a) - 6];
    for (let j = 0; j < 6; j++) b.rod('spray', jet(j / 6), jet((j + 1) / 6), 0.03, 0.036, 4);
    b.disc('light', 1.62 * sin(a), 1.62 * cos(a) - 6, 0.49, 0.085, 0.085, 0.02, 6);
  }
}

function recreation(b, sign) {
  // Shoulder wheels and a suspended air walker on the east side of the fork.
  b.disc('teal', 11, 2.6, 0.02, 5.3, 4, 0.09, 28);
  b.ring('ivory', 11, 2.6, 0.13, 5.1, 3.8, 0.09, 28);
  b.box('slate', 11, 1.32, 0, 2.8, 0.77, 0.12);
  sign(11, 1.7, 0.08, 2.68, 0.66, 'ورزش همگانی', 'Outdoor fitness', '#203947', '#ffdc71');
  for (const s of sides) {
    b.box('steel', 11 + s, 0.08, 0, 0.07, 1.3, 0.07);
    const x = 8.6 + 0.48 * s, u = 12 + 0.84 * s;
    for (const [a, h] of [[x, 1.62], [u, 1.3]]) {
      b.disc('azure', a, 3.1, 0.1, 0.09, 0.09, h, 8);
      b.disc('honey', a, 3.1, 0.1, 0.17, 0.17, 0.13, 8);
    }
    const rim = i => [x + 0.4 * cos(i * PI / 8), 1.47 + 0.4 * sin(i * PI / 8), 3.32];
    for (let i = 0; i < 16; i++) {
      b.rod('honey', rim(i), rim(i + 1), 0.032, 0.032, 5);
      if (i % 4 === 0) b.rod('steel', [x, 1.47, 3.1], rim(i), 0.021, 0.021, 4);
    }
    b.rod('iron', rim(2), [x + 0.28, 1.75, 3.52], 0.045);
    b.rod('honey', [u, 1.22, 3.1], [u - s * 0.36, 0.34, 3.1 + s * 0.31], 0.054);
    b.box('slate', u - s * 0.48, 0.29, 3.1 + s * 0.31, 0.32, 0.09, 0.46);
  }
  b.rod('honey', [11.16, 1.36, 3.1], [12.84, 1.36, 3.1], 0.055);

  // Outdoor ping-pong table in the plane-tree grove.
  b.floor('pavers', -15, 6, 7.5, 5, 0.12, 2);
  b.box('enamelBlue', -15, 0.76, 6, 2.74, 0.09, 1.52);
  b.box('slate', -15, 0.85, 6, 0.022, 0.15, 1.69);
  b.box('white', -15, 1, 6, 0.025, 0.013, 1.69);
  for (const s of sides) {
    b.box('carved', -15 + s * 0.94, 0.08, 6, 0.23, 0.68, 1.12);
    b.floor('white', -15 + s * 1.35, 6, 0.025, 1.51, 0.855);
    b.floor('white', -15, 6 + s * 0.74, 2.68, 0.025, 0.855);
  }
  b.floor('white', -15, 6, 2.68, 0.014, 0.855);
}

function library(b, sign) {
  b.box('brick', -20, -0.3, -40, 10, 4.96, 11);
  b.box('carved', -20, 0, -40, 10.1, 0.5, 11.1);
  b.box('ivory', -20, 4.32, -40, 10.45, 0.22, 11.45);
  b.box('teal', -20, 4.66, -40, 10.28, 0.21, 11.28);
  b.box('glass', -14.91, 0.11, -40, 0.1, 2.9, 2.55);
  b.box('bronze', -14.83, 0.11, -40, 0.07, 2.9, 0.08);
  b.box('carved', -14.4, 3, -40, 1.6, 0.19, 4.4);
  sign(-14.93, 3.74, -40, 4.1, 0.89, 'کتابخانه ارغوان', 'Arghavan Library', '#542845', '#fff1cb', PI / 2);
  for (const z of [-43.5, -36.5]) {
    b.box('glass', -14.95, 0.96, z, 0.12, 2.66, 2.96);
    for (let i = -3; i <= 3; i++) b.box('stoneRose', -14.82, 0.88, z + i * 0.48, 0.3, 2.83, 0.09);
  }
  b.box('slate', -20, 0.8, -34.44, 8, 2.88, 0.16);
  for (let i = 0; i < 16; i++) {
    const h = 1.85 + 0.68 * sin(i * 4.6);
    b.box(['teal', 'stoneRose', 'plum', 'bronze'][i % 4], -23.75 + i * 0.5, 0.84, -34.31, 0.44, h, 0.15);
    b.box('ivory', -23.75 + i * 0.5, h + 0.44, -34.22, 0.42, 0.075, 0.05);
  }
  b.floor('porcelain', -13.6, -40, 3, 5.4, 0.1, 2);
  b.floor('lampPool', -13, -40, 8, 8, 0.15);
  b.box('light', -14.25, 2.94, -40, 0.16, 0.06, 3.5);
}

export function draw(b, sign) {
  // Join both arms of the mapped walk, leaving the full centre aisle open.
  b.road([-6, 15], [8, 14], 3.7, 0.074, 'pavers');
  b.road([-12, 6], [-3, 0], 2.7, 0.088, 'pavers');
  b.road([3, 0], [7, 2], 2.7, 0.088, 'pavers');
  b.disc('pavers', 0, -6, 0.03, 4.1, 4.1, 0.08, 28);
  b.disc('porcelain', 0, 0, 0.03, 4.6, 3.7, 0.11, 32);
  for (let z = 4; z <= 16; z += 4) {
    b.floor('pavers', 0, z, 4.5, 4, 0.123, 2.4);
    for (const s of sides) b.floor('ivory', s * 2.08, z, 0.12, 4, 0.15);
    b.quad('teal', [0, 0.16, z - 0.43], [0.43, 0.16, z], [0, 0.16, z + 0.43], [-0.43, 0.16, z]);
  }
  readingShade(b, sign);
  fountain(b);
  recreation(b, sign);
  library(b, sign);
  for (const s of sides) {
    redbud(b, s * 4.1, 4.6, s * 1.1);
    b.lamp(3.1 * s, 10.7, 3.12);
    for (let i = 0; i < 5; i++) b.tree(2.94 * s, 6.4 + 0.88 * i, 0.84, 'hedge');
    b.tree(5.8 * s, -19, 10, 'cypress');
    b.tree(3.3 * s, -16.5, 8, 'cypress');
  }
  redbud(b, -6.1, -6.5, 2);
  redbud(b, -16.4, -30.5, 0.3);
  for (const [x, z] of [[-13, -10], [-9, -32], [16, 12], [4, 28], [-20, 19]]) b.lamp(x, z);
  b.bench(-15, 2.87, 0);
  b.bench(-13.3, -16, -PI / 2);
  b.bench(10.6, 13, PI);
  for (const [x, z] of [[-29, -17], [-21, -11], [-17, -4], [-25, 4], [-10, 10], [-20, 12],
    [-31, 19], [-33, 33], [-21, 35], [-14, 28], [-9, 43], [0, 49], [3, 63], [10, 52],
    [13, 35], [15, 24], [0, 23], [-5, 33], [5, 17], [18, 16], [19, -6], [12, -9],
    [9, -21], [17, -26], [3, -35], [-6, -39], [-17, -25], [0, -19], [-2, -27]]) {
    b.tree(x, z, 10.8 + 2.8 * sin(x + z), x % 3 ? 'plane' : 'cedar');
    b.tree(x - 1.2, z + 1.2, 1.9, 'hedge');
  }
}
