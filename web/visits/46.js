// OpenTehran OSM search + scene.pack: Tehran Waterfall (35.77121, 51.21859),
// octagonal footprint and ponds 1–2. Pool outlines and terrace drops simplified.
// https://www.karnaval.ir/things-to-do/tehran-waterfall-park — timber louvres, twin chutes, garden stairs.
// https://fa.wikipedia.org/wiki/آبشار_تهران — stepped stone ponds, planes, silver cypress and cedar.
export const site = {
  name: 'Tehran Waterfall Park', fa: 'بوستان آبشار تهران', kind: 'park',
  x: -16418, z: -7901, angle: 0, arrival: [-5.7, 23.2, 0.35], aim: [2.6, 5.7],
  caption: 'Twin waterfalls below the timber lookout, high above Chitgar Lake',
  aliases: 'Abshar Tehran Park Abshar-e Tehran آبشار مصنوعی تهران پارک آبشار تهران',
  lots: [[3, 5, 16, 13]],
  solids: [[3, 2, 7.5, 4], [3, 2, 5, 6.8], [3, 11.5, 6, 5.2],
    [3, 18, 2.6, 2], [5, 22, 7.8, 2.6], [5, 28, 2.7, 4], [7, 34, 8, 3.2],
    [-5.35, 16.4, 1.42, 0.25]],
};

const { sin, cos, PI } = Math;
// Local 32 m terrain.bin samples, starting at (-30,-35). Counter the drape
// only for horizontal water, masonry and joinery; the paths climb the real hill.
const heights = [[12.1, 9.9, 14.5], [3, 0.8, 5.5], [-5.3, -8, -3.8], [-13.3, -16.6, -13.4]];
function grade(x, z) {
  const i = x < 2 ? 0 : 1, j = z < -3 ? 0 : z < 29 ? 1 : 2;
  const u = (x + 30) / 32 - i, v = (z + 35) / 32 - j;
  const a = heights[j], d = heights[j + 1];
  return (u + v <= 1 ? a[i] * (1 - u - v) + a[i + 1] * u + d[i] * v
    : d[i + 1] * (u + v - 1) + a[i + 1] * (1 - v) + d[i] * (1 - u)) - 0.14375;
}
const p = (x, y, z) => [x, y - grade(x, z), z];
const stone = ['cast', 'bronze', 'stoneRose', 'cast', 'patina', 'bronze'];

function lookout(b) {
  const at = (t, r, y) => p(3 + r * sin(t), y, 2 + r * cos(t));
  // Battered drum: staggered, uneven courses over a recessed mortar face.
  for (let i = 0; i < 48; i++) {
    const a = i * PI / 24, d = (i + 1) * PI / 24;
    b.quad('patina', at(a, 8, -3.3), at(d, 8, -3.3), at(d, 7.2, 2.4), at(a, 7.2, 2.4));
    const block = (k, j, s, h) => {
      const y = 2.34 - 0.51 * j + (j ? 0.102 * sin(7 * k + 5 * j) : 0) + h;
      return at((k + 0.18 * (j % 2) + 0.17 * cos(k * 5 + j * 11) + s) * PI / 24,
        7.32 + j * 0.072 + 0.043 * sin(19 * k + j), y);
    };
    for (let j = 0; j < 11; j++) {
      if (grade(3 + 7.5 * sin(a), 2 + 7.5 * cos(a)) > 2.9 - j * 0.51) break;
      b.quad(stone[(i * 13 + j * 5 + i * j) % 6], block(i, j, 0.014, 0), block(i + 1, j, -0.014, 0),
        block(i + 1, j + 1, -0.014, 0.023), block(i, j + 1, 0.014, 0.023));
    }
    b.quad('carved', at(a, 7.48, 2.3), at(d, 7.48, 2.3), at(d, 7.48, 2.55), at(a, 7.48, 2.55));
    b.quad('pavers', at(a, 7.48, 2.55), at(d, 7.48, 2.55), p(3, 2.55, 2), p(3, 2.55, 2));
    if (i % 2 === 0 && i !== 24) b.rod('umber', at(a, 7.2, 2.54), at(a, 7.2, 3.63), 0.11, 0.11, 4);
    if (i >= 22 && i < 26) continue;
    for (const y of [2.83, 3.18, 3.53])
      b.quad('earth', at(a, 7.21, y), at(d, 7.21, y), at(d, 7.21, y - 0.17), at(a, 7.21, y - 0.17));
  }
  // The hillside path runs right behind the drum, almost at deck level.
  for (let k = 0; k < 4; k++) {
    const step = (s, u, v) => p(3 + 1.49 * s, 2.4 - (k + u) * 0.16, -5.25 - (k + v) * 0.38);
    b.quad('carved', step(-1, 0, 0), step(1, 0, 0), step(1, 0, 1), step(-1, 0, 1));
    b.quad('cast', step(-1, 0, 1), step(1, 0, 1), step(1, 5, 1), step(-1, 5, 1));
    for (const s of [-1, 1]) b.quad('cast', step(s, 0, 0), step(s, 0, 1), step(s, 5, 1), step(s, 5, 0));
  }
  for (let i = 0; i < 8; i++) {
    const a = (i - 0.5) * PI / 4, d = a + PI / 4;
    const post = at(a, 6.85, 2.55);
    b.box('stoneRose', ...post, 0.55, 3.12, 0.55);
    b.box('cast', ...post, 0.68, 0.28, 0.68);
    b.rod('umber', at(a, 6.85, 5.53), at(d, 6.85, 5.53), 0.22, 0.22, 4);
    b.rod('earth', at(a, 4.82, 5.58), at(d, 4.82, 5.58), 0.18, 0.18, 4);
    for (let k = 0; k < 10; k++) {
      const t = a + k * PI / 40;
      b.rod('earth', at(t, 4.1, 5.73), at(t, 7.43, 5.73), 0.092, 0.092, 4);
    }
    // Open octagonal lantern, dark reveals between each horizontal sun blade.
    const roof = (t, f) => at(t, 5.16 - 4.26 * f, 5.79 + 7.91 * f);
    b.rod('bronze', roof(a, 0), roof(a, 1.02), 0.13, 0.075, 5);
    for (let k = 0; k < 42; k++) {
      const f = k / 42, g = (k + 0.74) / 42;
      b.quad(k % 4 ? 'umber' : 'earth', roof(a, f), roof(d, f), roof(d, g), roof(a, g));
    }
    b.rod('umber', roof(a, 1), roof(d, 1), 0.09, 0.09, 4);
    b.rod('light', at(a, 5, 5.46), at(d, 5, 5.46), 0.038, 0.038, 4);
  }
}

function rock(b, x, z, y, r, i) {
  const h = Math.max(0.27, y - grade(x, z));
  b.lathe(stone[i % 6], x, z, 0, [[r, -0.24], [r * 1.1, h * 0.52],
    [r * (0.66 + 0.18 * sin(i)), h], [0, h + r * 0.24]], 5, 0.91 + 0.14 * cos(i), 0.18);
}

function pond(b, x, z, y, w, d) {
  const edge = (i, h, extra = 0) => {
    const t = i * PI / 16, f = 1 + 0.06 * sin(3 * t) + 0.044 * sin(7 * t);
    return p(x + (w * f + extra) * sin(t), h, z + (d * f + extra) * cos(t));
  };
  for (let i = 0; i < 32; i++) {
    const a = edge(i, y), c = edge(i + 1, y);
    b.quad('poolTile', a, c, p(x, y, z), p(x, y, z), 0.17, 0.73);
    b.quad('pavers', edge(i, y + 0.06, 0.25), edge(i + 1, y + 0.06, 0.25),
      edge(i + 1, y - 4, 0.55), edge(i, y - 4, 0.55), 0.36, 1);
    b.quad('stoneRose', a, c, edge(i + 1, y + 0.06, 0.25), edge(i, y + 0.06, 0.25));
    if (i > 1 && i < 31 && (i < 13 || i > 19)) {
      const [u, , v] = edge(i, y, 0.45);
      rock(b, u, v, y - 0.2 + 0.27 * sin(14 * i + z), 0.65 + 0.23 * cos(13 * i + z), i);
      if (i % 3 === 1) b.tree(u, v, 0.64 + 0.29 * cos(i), 'hedge');
    }
  }
}

// Each filament has a slightly different throw and spreads towards the foot.
function fall(b, x, z, top, end, bottom, width) {
  // Only the two upper jets are free of the rock. The lower runs have a
  // wet stone bed leading down from each pool lip.
  for (let j = 0; j < 7; j++) {
    const bed = (s, k, depth = 0) => {
      const t = (j + k) / 7;
      return p(x + width * s * (0.44 + 0.11 * t), top + (bottom - top) * t * t - 0.11 - depth,
        z + (end - z) * t - 0.15);
    };
    b.quad(top < 0 ? 'teal' : 'spray', bed(-1, 0), bed(1, 0), bed(1, 1), bed(-1, 1));
    if (top < 0) for (const s of [-1, 1])
      b.quad('cast', bed(s, 0), bed(s, 1), bed(s, 1, 3), bed(s, 0, 3));
  }
  for (let i = 0; i < 23; i++) {
    const q = sin(i * 7.9 + z);
    const stream = (t, side, offset = 0) => p(x + (i - 11 + side * (0.78 + 0.29 * q)
      + 0.54 * t * sin(i * 3 + t * 9)) * width / 23 * (1 + t * 0.38),
      top + (bottom - top - 0.05) * t * t, z + (end - z + 0.18 * q) * t + offset);
    for (let j = 0; j < 7; j++) {
      const a = j / 7, d = (j + 1) / 7;
      b.quad('spray', stream(a, -1), stream(a, 1), stream(d, 1), stream(d, -1));
      if ((i + j) % 3 === 0) b.quad('white', stream(a, 0, 0.09), stream(a, 0.18, 0.08),
        stream(d, 0.67, 0.13), stream(d, 0.16, 0.12));
    }
    const u = x + (i - 11) * width / 17, v = end + q * 0.45;
    b.quad('spray', p(u - 0.23, bottom, v), p(u + 0.28, bottom, v),
      p(u + 0.14, bottom + 0.53 + q * 0.34, v + 0.2), p(u, bottom + 0.13, v + 0.3));
  }
  for (const r of [0.54, 0.89, 1.26]) {
    const wave = (i, f) => p(x + (width * 0.58 + f) * cos(i * PI / 14), bottom + 0.023,
      end + f * sin(i * PI / 14) * 0.73);
    for (let i = 0; i < 14; i++)
      b.quad('spray', wave(i, r), wave(i + 1, r), wave(i + 1, r + 0.054), wave(i, r + 0.054));
  }
}

function stairs(b, x, z) {
  b.floor('pavers', x, z - 11, 3.6, 27, 0.1, 3.2);
  for (let i = 0; i < 42; i++) {
    if (i % 11 > 8) continue;
    const v = z - i * 0.54;
    const end = (s, h, t) => [x + 1.7 * s, h, v - t];
    b.quad('porcelain', end(-1, 0.261, 0), end(1, 0.261, 0), end(1, 0.12, 0.54), end(-1, 0.12, 0.54), 2, 0.32);
    b.quad('cast', end(-1, 0.261, 0), end(1, 0.261, 0), end(1, 0.08, 0), end(-1, 0.08, 0));
  }
  for (const s of [-1, 1]) {
    const u = x + 1.83 * s;
    b.box('pavers', u, -0.16, z - 11.2, 0.36, 0.59, 23);
    b.box('stoneRose', u, 0.43, z - 11.2, 0.42, 0.11, 23);
    for (let k = 0; k < 5; k++) {
      const v = z - k * 5.5;
      if (k) b.tree(u + 1.25 * s, v - 1.2, 1.2 + 0.4 * cos(k), 'hedge');
      if (k % 2 === 0) {
        b.box('umber', u, 0.51, v, 0.18, 0.75, 0.18);
        b.ball('light', u, 1.39, v, 0.16, 0.17, 0.16, 5);
      }
    }
  }
}

export function draw(b, sign) {
  lookout(b);
  pond(b, 3, 13.7, -2.53, 6.1, 2.7);
  pond(b, 5, 22, -4.15, 7.7, 3.2);
  pond(b, 7, 34, -7, 8.1, 3.15);
  for (const x of [0, 6]) {
    const chute = (s, y, z) => p(x + s * 1.06, y, z);
    b.quad('teal', chute(-1, 2.54, 8.2), chute(1, 2.54, 8.2), chute(1, 2.13, 10.6), chute(-1, 2.13, 10.6));
    b.quad('cast', chute(-1, 2.31, 8.2), chute(1, 2.31, 8.2), chute(1, 1.97, 10.6), chute(-1, 1.97, 10.6));
    for (const s of [-1, 1])
      b.rod('carved', chute(s, 2.6, 8.2), chute(s, 2.19, 10.6), 0.21, 0.16, 5);
    b.rod('patina', chute(-1, 2.06, 10.6), chute(1, 2.06, 10.6), 0.12, 0.12, 4);
    fall(b, x, 10.55, 2.14, 13.75, -2.53, 1.88);
  }
  fall(b, 3, 16.23, -2.45, 20.7, -4.15, 2.9);
  fall(b, 5, 25.05, -4.05, 32.35, -7, 3.55);
  for (const s of [-1, 1]) for (let i = 0; i < 9; i++) {
    const z = i < 3 ? 16.8 + i : 25.7 + (i - 3) * 0.93;
    const x = (i < 3 ? 3 : 5) + s * (2.12 + 0.05 * i);
    rock(b, x, z, grade(x, z) + 1.3 + 0.4 * cos(3 * i), 1.09, i);
  }
  stairs(b, -8.9, 20.8);
  stairs(b, 15.6, 21.3);
  for (const s of [-1, 1]) {
    b.floor('pavers', s === 1 ? 15.6 : -8.9, 29, 4.3, 16.3, 0.13, 3.6);
    for (let i = 0; i < 15; i++) {
      const x = 3 + s * (16 + 2.7 * sin(i * 4.3)), z = i * 3 - 6;
      b.tree(x, z, 6.7 + 2.5 * cos(i * 4), ['plane', 'cedar', 'cypress'][i % 3]);
      b.tree(x + 2 * s, z + 1.4, 2.3, 'hedge');
    }
    for (const z of [1, 5, 8, 12]) b.tree(3 + s * 8.9, z, 3.7 + 1.7 * sin(z), 'cypress');
    for (let i = 0; i < 8; i++) {
      const h = s < 0 && i > 4 ? 0.78 : 1.3 + 0.5 * sin(i);
      b.tree(3 + s * (8.3 + sin(i)), 12.5 + 0.5 * i, h, 'hedge');
    }
  }
  for (let i = 0; i < 9; i++) b.tree(-3.13 + i * 0.48, 16.45 + sin(i * 0.4), 0.81 + 0.2 * sin(i), 'hedge');
  b.flowerBed(-2.04, 17.76, 1.41, 0.61, 'rose');
  b.floor('pavers', -5.65, 22.1, 4, 9.4, 0.16, 3.6);
  b.flowerBed(-5.3, 16.9, 1.42, 0.65, 'rose');
  b.flowerBed(-3.75, 20.7, 0.86, 1.45, 'honey');
  const board = (s, y) => p(-5.35 + s * 1.42, grade(-5.35, 16.53) + y, 16.4);
  for (const x of [-6.58, -4.12]) b.box('umber', x, 0, 16.3, 0.17, 2.08, 0.17);
  b.quad('bronze', board(-1, 1), board(1, 1), board(1, 2.01), board(-1, 2.01));
  sign(-5.35, 1.51, 16.53, 2.67, 0.85, site.fa, site.name, '#164539', '#fff1cb');
  b.bench(-10.5, 25, -PI / 2);
  b.lamp(-10.5, 23.1);
  b.lamp(17, 25.6);
}
