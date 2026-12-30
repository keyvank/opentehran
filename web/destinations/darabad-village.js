import { beam } from '../architecture.js';
import { both, turn, path, board, pavilion, umbrella, stone } from './darabad-kit.js';
import { eagle } from './darabad-fauna.js';

const { cos, sin } = Math;

export function market(yard) {
  yard.at(7695, -12873, b => {
    b.box('bond', 0, -3, 0, 40, 8.6, 14.6);
    b.box('teal', 0, 5.57, 0, 41, 0.49, 15.62);
    b.box('ivory', 0, 6, 0, 40, 0.22, 15);
    b.box('slate', 0, 0.2, 7.32, 39.42, 4, 0.15);
    b.sign(0, 5.33, 7.92, 10.51, 'میوه و تره‌بار دارآباد', 'DARABAD PRODUCE MARKET');
    for (let i = -4; i <= 4; i++) {
      const x = 4.35 * i;
      b.box('steel', x - 2.13, -1.11, 7.6, 0.14, 5.43, 0.15);
      for (let j = 0; j < 8; j++) {
        const u = x - 2.18 + j * 0.545, key = j % 2 ? 'ivory' : i % 2 ? 'green' : 'orange';
        b.quad(key, [u, 4.22, 7.6], [u + 0.55, 4.22, 7.6],
          [u + 0.55, 3.64, 10.08], [u, 3.64, 10.08]);
        b.wall(key, [u, 10.08], [u + 0.55, 10.08], 3.42, 0.23);
      }
    }
  }, -1.45);
  yard.at(7695, -12873, b => {
    b.floor('pavers', 0, 13, 41, 12, 0.14, 3);
    for (let i = -4; i <= 4; i++) {
      if (!i) continue;
      const x = i * 4.35;
      b.box('earth', x, 0.16, 8.58, 3.65, 0.78, 1.04);
      for (let j = -1; j <= 1; j++) {
        const u = x + j * 1.17;
        const key = ['orange', 'leaf', 'rose', 'honey', 'red'][Math.abs(3 * i + j) % 5];
        b.box('stoneRose', u, 0.94, 8.58, 1.12, 0.14, 1.02);
        for (let a = -2; a <= 2; a++) for (let d = -1; d <= 1; d++)
          b.disc(key, u + a * 0.201, 8.57 + d * 0.264, 1.07, 0.11, 0.124, 0.1 + (1 - d) * 0.044, 5);
      }
    }
  }, -1.45, true);
  const g = yard.ground;
  for (const z of [-12889, -12878, -12850]) {
    g.tree(7729, z, 7.4, 'plane');
    g.lamp(7727, z);
  }
}

export function pitch(yard) {
  yard.at(8004, -13014, b => {
    b.floor('grass', 0, 0, 60, 35, 0.11, 4);
    const line = (x, z, w, d) => b.floor('lines', x, z, w, d, 0.133);
    line(0, 0, 0.13, 28);
    b.ring('lines', 0, 0, 0.142, 4.82, 4.82, 0.12);
    b.ball('white', 0.7, 0.229, 1.4, 0.122);
    for (const k of both) {
      line(k * 26, 0, 0.13, 28);
      line(0, k * 14, 52, 0.13);
      line(k * 18, 0, 0.13, 16);
      for (const s of both) {
        line(k * 22, s * 8, 8, 0.13);
        b.box('white', k * 26, 0.1, s * 2.7, 0.11, 2.35, 0.11);
        b.box('iron', k * 28, 0.1, s * 15, 0.18, 12.62, 0.18);
        b.box('slate', k * 28, 11.84, s * 15, 2.22, 1.19, 0.21);
        for (let i = -2; i <= 2; i++)
          b.box('light', k * 28 + i * 0.4, 12, s * 14.86, 0.34, 0.84, 0.17);
      }
      for (let i = -9; i <= 9; i++)
        b.rod('ivory', [27.9 * k, 0.17, i * 0.3], [26 * k, 2.44, i * 0.3], 0.012, 0.012, 3);
      b.box('white', k * 26, 2.38, 0, 0.11, 0.11, 5.5);
      for (let i = 0; i <= 6; i++)
        b.box('ivory', k * (27.9 - i * 0.315), 0.17 + i * 0.379, 0, 0.017, 0.017, 5.43);
    }
    for (let i = 0; i < 3; i++)
      b.box(i % 2 ? 'steel' : 'enamelBlue', 0, 0.12, -15.44 - i * 0.77, 41, (i + 1) * 0.48, 0.8);
    for (let i = -4; i <= 4; i++) b.box('metal', i * 5, 0.11, -17.88, 0.16, 4.99, 0.16);
    b.box('enamelBlue', 0, 5.11, -16.37, 42, 0.26, 4.2);
    b.sign(0, 4.27, -14.19, 11.8, 'ورزشگاه شهدای دارآباد', 'SHOHADAYE DARABAD', '#143e71', 0, 2.05);
  }, 0.283, true);
}

export function pocket(yard) {
  const g = yard.ground;
  g.disc('curb', 7859, -12491, -0.41, 2, 2, 0.74, 16);
  yard.at(7859, -12491, b => {
    b.disc('poolTile', 0, 0, 0.31, 1.8, 1.8, 0.08);
    b.lathe('teal', 0, 0, 0.38, [[0.56, 0], [0.24, 0.4], [0.28, 1.3], [1, 1.69], [0.87, 1.77]]);
    b.disc('poolTile', 0, 0, 2.14, 0.86, 0.86, 0.04);
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      b.rod('spray', [cos(a), 2.11, sin(a)], [1.32 * cos(a), 0.14, 1.32 * sin(a)], 0.035, 0.058, 4);
    }
  }, 0, true);
  path(g, [[7840, -12500], [7856, -12496], [7868, -12487], [7876, -12484]], 2.5);
  for (let i = 0; i < 5; ++i) {
    const x = 7845 + 6.46 * i, z = -12502 + 1.77 * i;
    g.tree(x, z, 7.7 + sin(i) * 1.7, 'plane');
    g.flowerBed(x, z, 2.35, 0.87, i % 2 ? 'honey' : 'rose');
    if (i % 2) g.bench(x, z + 1.76, 0.28);
  }
  board(yard, 7867, -12492, 'بوستان آجودانیه', 'AJUDANIYEH PARK');
}

function coffee(b) {
  b.box('bond', 0, -5, 0, 9.5, 12.3, 18);
  b.box('umber', 0, 7.3, 0, 10.57, 0.34, 19.2);
  for (const y of [-1.22, 3.51]) {
    b.box('#26424b', -4.85, y, 0, 0.18, 3.04, 17.4);
    b.box('bronze', -5.06, y, 0, 0.57, 0.13, 17.8);
    for (let j = -4; j <= 4; j++) b.box('earth', -4.96, y, j * 2.14, 0.24, 3.12, 0.13);
  }
  b.sign(-5.11, 2.73, 1, 6.23, 'کافه لایف', 'LIFE CAFÉ', '#412d25', turn);
  for (let i = -8; i <= 8; i++) {
    b.quad(i % 2 ? 'teal' : 'white', [-4.94, 2, i - 0.49], [-4.94, 2, i + 0.52],
      [-6.83, 1.48, i + 0.52], [-6.83, 1.48, i - 0.49]);
  }
}
export function village(yard) {
  const g = yard.ground;
  yard.at(8273, -13133, b => {
    b.disc('teal', 0, 0, -0.41, 1.58, 2.06, 0.77, 18);
    b.lathe('carved', 0, 0, 0.33, [[1.14, 0], [0.86, 0.41], [0.6, 1.82], [0.23, 2.57]], 9);
    b.sign(0, 1.33, 1.06, 1.94, 'دارآباد', 'DARABAD');
    eagle(b, 3.11, 1.05);
  }, 0.29);
  g.flowerBed(8272, -13128, 1.27, 1.88, 'rose');
  g.flowerBed(8275, -13139, 1.2, 2.7, 'honey');
  yard.at(8390, -13385, coffee, -0.1);
  yard.at(8377, -13401, b => {
    b.box('bond', 0, -8, 0, 26, 15.13, 8.3);
    b.box('umber', 0, 7.11, 0, 27, 0.39, 8.8);
    for (const y of [-1.5, 3]) for (let i = -5; i <= 5; ++i)
      b.box('#45646b', i * 2.28, y, 4.17, 1.67, 2.82, 0.13);
  }, 0.55);
  bridge(yard, 8374, -13375, 0.12, 'teal', 9);
  g.floor('pavers', 8382, -13382, 6.48, 17, 0.141, 2.2);
  g.lamp(8381.5, -13379);
  yard.at(8382, -13386, b => umbrella(b, 0, 0, 'cherry'), 0, true);
}

// Low, walkable plank decks. The rise is in the steel side trusses, not
// the deck: pedestrians and terrain still use the same height sampler.
export function bridge(yard, x, z, a, key = 'teal', w = 12) {
  yard.at(x, z, b => {
    for (let j = 0; j < 30; j++)
      b.box(j % 3 ? 'earth' : 'bronze', (j - 14.5) * w / 30, -0.04, 0, w / 30 - 0.009, 0.26, 3.08);
    for (const k of both) {
      const p = i => [w * (i / 12 - 0.5), 1.06 + 1.76 * sin(Math.PI * i / 12), k * 1.4];
      for (let i = 0; i <= 12; i++) {
        const [u, y, v] = p(i);
        b.box(key, u, 0.17, v, 0.085, y - 0.17, 0.089);
        if (i) beam(b, key, p(i - 1), p(i), 0.14, 0.19);
        if (!(i % 6)) b.ball('light', u, y + 0.14, v, 0.112, 0.17, 0.112, 6);
      }
      b.box(key, 0, 0.24, k * 1.4, w, 0.17, 0.21);
      b.box('bronze', 0, 1.03, k * 1.4, w, 0.071, 0.16);
    }
  }, a, true);
}

export function riverfront(yard) {
  const g = yard.ground;
  // The actual k=11 river points through the Saheli green polygon.
  const line = [[8706, -12593], [8725, -12568], [8743, -12536], [8752, -12501],
    [8757, -12479], [8764, -12457], [8766, -12421], [8765, -12398]];
  bridge(yard, 8725, -12568, -0.55, 'teal', 15);
  bridge(yard, 8747.6, -12518, -0.25, 'cherry', 15);
  bridge(yard, 8765, -12439, -0.07, 'teal', 14);
  for (const k of both) {
    const walk = line.map(([x, z], i) => [x + 7.91 * k, z - (i < 3 ? 4.94 : 0.96) * k]);
    path(g, walk, 3.46);
    for (let i = 1; i < line.length; i++) {
      const [x, z] = line[i - 1], [u, v] = line[i];
      for (let j = 0; j < 8; j++) {
        const a = x + (u - x) * j / 8, d = z + (v - z) * j / 8;
        stone(g, a + 3.31 * k, 0.05, d, 0.92, 0.68 + 0.25 * sin(i + j), 1.43,
          (i + j) % 2 ? '#a99988' : '#876d59');
        if (i === 1 && k < 0) continue;
        if (j % 2 === 1 && !(i === 2 && k > 0 && j === 3))
          g.tree(a + (12 + 1.62 * cos(j)) * k, d, 8.61 + 2.19 * cos(i * j), j === 3 ? 'cedar' : 'plane');
        if (j === 3) g.lamp(a + 5.84 * k, d);
        if (j === 6) g.bench(a + 10 * k, d, k * turn);
      }
    }
  }
  for (const [x, z] of [[8753, -12588], [8778, -12509], [8744, -12465]]) {
    yard.at(x, z, b => pavilion(b, 3.51, 3.43, 'earth'), 0, true);
    for (const k of both) g.flowerBed(x + 4.48 * k, z + 1, 1.22, 2.47, k > 0 ? 'honey' : 'rose');
  }
  path(g, [[8733, -12573], [8753, -12588], [8780, -12582], [8796, -12591]], 3.81, 'walk');
  path(g, [[8755, -12520], [8778, -12509], [8788, -12510]], 4, 'walk');
  board(yard, 8759, -12523, 'پارک ساحلی دارآباد', 'SAHELI DARABAD PARK', -0.62, 4.1);
  board(yard, 8736, -12576, 'رودخانه دارآباد', 'DARABAD RIVER', -0.76, 3.47);
}
