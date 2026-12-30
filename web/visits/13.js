// OpenTehran OSM search: کوره آجرپزی, 35.63759 N, 51.32857 E. South Bahar
// runs along the back of the yard (scene.pack); the name here is locational.
// https://fa.wikipedia.org/wiki/کوره_هوفمن — chamber doors and roof feed holes.
// Interpretive reconstruction: ring layout, stack height, tram and signs are approximate.
const sides = [-1, 1];
const doors = [-13.5, -9, -4.5, 0, 4.5, 9, 13.5];
const piers = [-15.225, -11.25, -6.75, -2.25, 2.25, 6.75, 11.25, 15.225];
const halfPier = x => Math.abs(x) > 15 ? 0.525 : 1.05;
const stacks = [[-11, 12, 9], [-8, 15, 6], [17, 12, 8]];

export const site = {
  name: 'South Bahar Brick Kiln', fa: 'کوره آجرپزی بهار جنوبی', kind: 'landmark', tour: 'History',
  x: -6464, z: 6924, angle: 1.35, arrival: [11.5, 35, 0.326], aim: [2.8, 0],
  caption: 'Walk the firing ring beneath the chimney. The bricks stayed put as the fire moved from bay to bay.',
  aliases: 'Bahar Jonubi brickworks brick kilns Hoffmann chimney دودکش آجری کوره هوفمن کوره‌های آجرپزی',
  lots: [[0, 8, 25, 20]],
  solids: [
    [0, 0, 11.25, 1.93], [0, 14, 0.73, 1.22], [13, 18.6, 2.49, 0.22],
    ...stacks.map(([x, z]) => [x, z, 1.1, 0.64]),
    ...sides.flatMap(s => piers.map(x => [x, s * 6.48, halfPier(x), 0.7])),
    ...sides.flatMap(s => Array.from({ length: 7 }, (_, i) => {
      const w = Math.sqrt(49 - i * i) / 2;
      return [s * (15.75 + w), 0, w, i + 1];
    })),
  ],
};

function chimney(b) {
  const x = -3.6, n = 20;
  const radius = h => 2.62 - 0.042 * h;
  b.lathe('earth', x, 0, 0, [[3, 4.5], [3, 5.3], [2.66, 5.64], [2.66, 5.96], [2.35, 6.2]], n);
  b.lathe('stoneRose', x, 0, 0, [[2.74, 5.6], [2.74, 5.82]], n);
  // Patchy firing colour gives way to soot near the crown. Each hoop and the
  // ladder follow the taper, clear of the face even at the brick corbels.
  const point = (i, h) => [x + radius(h) * Math.cos(i * 2 * Math.PI / n), h,
    radius(h) * Math.sin(i * 2 * Math.PI / n)];
  for (let j = 0; j < 52; j++) {
    const y = 6 + j * 0.6;
    for (let i = 0; i < n; i++) {
      const d = Math.sin(i * 51 + j * 17.4) + Math.cos(i * 2 - j * 0.7);
      const key = y + d > 35 ? 'earth' : d > 1.48 ? 'bronze' : 'brick';
      b.quad(key, point(i, y), point(i + 1, y), point(i + 1, y + 0.6), point(i, y + 0.6));
    }
  }
  for (let h = 6.5; h < 37; h += 2.8)
    b.lathe('iron', x, 0, h, [[radius(h) + 0.045, 0], [radius(h) + 0.045, 0.105]], n);
  b.lathe('earth', x, 0, 0, [[radius(37.2), 37.2], [1.32, 37.45], [1.32, 37.7], [1.2, 37.7], [1.2, 38.6]], n);
  b.lathe('umber', x, 0, 0, [[1.2, 38.48], [1.39, 38.7], [1.39, 39], [0.83, 39], [0.83, 37.1]], n);
  b.disc('umber', x, 0, 37, 0.84, 0.84, 0.1, n);
  for (const s of sides) {
    const rail = h => [x + s * 0.26, h, radius(h) + 0.23];
    b.rod('patina', rail(5.87), rail(37.1), 0.04);
    for (let h = 6.5; h < 37; h += 5.6)
      b.rod('iron', rail(h), [x + s * 0.26, h, radius(h) - 0.09], 0.043, 0.043, 4);
  }
  for (let h = 6.15; h < 37; h += 0.4) b.box('metal', x, h, radius(h) + 0.23, 0.56, 0.05, 0.05);
}

function portal(b, x, s) {
  const arc = (i, r, z) => [x + r * Math.cos(i * Math.PI / 11), 2.04 + r * Math.sin(i * Math.PI / 11), s * z];
  for (let i = 0; i < 11; i++) {
    for (const z of [5.8, 7]) {
      const a = arc(i, 1.2, z), c = arc(i + 1, 1.2, z);
      b.quad(z === 7 ? 'brick' : 'earth', a, c, [c[0], 3.8, c[2]], [a[0], 3.8, a[2]]);
    }
    b.quad('umber', arc(i, 1.2, 5.8), arc(i + 1, 1.2, 5.8), arc(i + 1, 1.2, 7.16), arc(i, 1.2, 7.16));
    const r = i === 5 ? 1.65 : 1.54;
    b.quad(i % 3 === 1 ? 'bronze' : 'stoneRose', arc(i, 1.2, 7.16), arc(i + 1, 1.2, 7.16),
      arc(i + 1, r, 7.16), arc(i, r, 7.16));
    b.quad('earth', arc(i, r, 7), arc(i + 1, r, 7), arc(i + 1, r, 7.16), arc(i, r, 7.16));
  }
  for (const d of sides) {
    b.box('bronze', x + d * 1.37, -2, s * 7.07, 0.34, 4.04, 0.18);
    b.box('stoneRose', x + d * 1.4, 1.9, s * 7.1, 0.4, 0.14, 0.24);
  }
  b.disc('earth', x, s * 4.5, 4.63, 0.35, 0.35, 0.42, 8);
  b.disc('iron', x, s * 4.5, 5.05, 0.41, 0.41, 0.09, 8);
}

function roundEnd(b, s) {
  const p = (i, h) => [s * (15.75 + 7 * Math.sin(i * Math.PI / 18)), h, 7 * Math.cos(i * Math.PI / 18)];
  for (let i = 0; i < 18; i++) {
    for (const [key, y, h] of [['earth', -2, 0.52], ['brick', 0.52, 3.8], ['bronze', 3.8, 4.5], ['earth', 4.5, 4.7]])
      b.quad(key, p(i, y), p(i + 1, y), p(i + 1, h), p(i, h));
    if (i % 2 === 0)
      b.quad('earth', [s * 15.75, 4.7, 0], p(i, 4.7), p(i + 1, 4.7), p(i + 2, 4.7));
  }
  b.wall('earth', [s * 15.75, -7], [s * 15.75, 7], -2, 5.8);
}

function kiln(b) {
  b.box('umber', 0, -2, 0, 22.5, 5.8, 3.6);
  b.floor('earth', 0, 0, 31.5, 14, 3.8);
  b.box('bronze', 0, 3.8, 0, 31.5, 0.7, 14);
  b.box('earth', 0, 4.5, 0, 31.5, 0.2, 14);
  for (const s of sides) {
    roundEnd(b, s);
    for (const x of doors) portal(b, x, s);
    b.box('stoneRose', 0, 4.33, s * 7, 31.5, 0.15, 0.25);
    for (const x of piers) {
      const w = halfPier(x);
      b.box('brick', x, -2, s * 6.4, 2 * w, 5.8, 1.2);
      b.box('earth', x, -2, s * 7, 2 * w, 2.52, 0.24);
      if (s < 0) continue;
      // Stagger the exposed stretchers between the projecting arch jambs.
      for (let row = 0; row < 17; row++) {
        const y = 0.54 + row * 0.19;
        for (let u = -w + (row % 2) * 0.2; u < w - 0.3; u += 0.4) {
          const tone = Math.sin(17 * u + 2 * x + 13.6 * row);
          if (tone > 0) b.wall(tone > 0.85 ? 'earth' : 'bronze', [x + u, 7.012], [x + u + 0.38, 7.012], y, 0.17);
        }
      }
    }
    // Transverse brick ribs separate the chambers around the open circulation loop.
    for (const x of piers.slice(1, -1)) {
      const p = (i, dx) => [x + dx, 2.02 + 1.51 * Math.sin(i * Math.PI / 10),
        s * (3.8 + 2 * Math.cos(i * Math.PI / 10))];
      for (let i = 0; i < 10; i++) {
        b.quad('umber', p(i, -0.21), p(i + 1, -0.21), p(i + 1, 0.21), p(i, 0.21));
        for (const dx of [-0.21, 0.21]) {
          const a = p(i, dx), c = p(i + 1, dx);
          b.quad('brick', a, c, [c[0], 3.8, c[2]], [a[0], 3.8, a[2]]);
        }
      }
    }
    for (const x of [-9, -4.5, 0, 4.5, 9]) {
      b.box('earth', x, 0.25, s * 1.84, 1.65, 1.14, 0.12);
      b.box('iron', x, 0.34, s * 1.91, 1.39, 0.9, 0.04);
      for (let i = -2; i <= 2; i++) b.box('patina', x + i * 0.26, 0.34, s * 1.95, 0.045, 0.9, 0.055);
      b.box('iron', x, 3.55, s * 4, 0.62, 0.25, 0.4);
      b.box('goldLight', x, 3.44, s * 4, 0.52, 0.12, 0.32);
      b.floor('lampPool', x, s * 4, 6, 6, 0.16);
    }
  }
}

function bricks(b, x, y, z, rows, count) {
  // Cross-stack the courses with air gaps for drying.
  for (let i = 0; i < rows; i++) {
    const across = i % 2 === 1, n = across ? 4 : count;
    for (let j = 0; j < n; j++) {
      const key = ['stoneRose', 'brick', 'bronze', 'stoneRose', 'brick'][(i + 3 * j) % 5];
      const offset = j - (n - 1) / 2;
      if (across) b.box(key, x, y + 0.145 * i, z + offset * 0.3, count * 0.35 - 0.06, 0.145, 0.26);
      else b.box(key, x + offset * 0.35, y + 0.145 * i, z, 0.314, 0.145, 1.18);
    }
  }
}

function wagon(b) {
  for (let z = 3; z < 24; z += 1.1) b.box('earth', 0, 0.125, z, 1.42, 0.046, 0.18);
  for (const s of sides) {
    b.box('metal', s * 0.47, 0.17, 13.5, 0.072, 0.057, 21);
    for (const z of [13.32, 14.68]) {
      b.rod('iron', [0, 0.46, z], [s * 0.54, 0.46, z], 0.064);
      b.rod('patina', [s * 0.39, 0.46, z], [s * 0.55, 0.46, z], 0.24, 0.24, 12);
      b.rod('iron', [s * 0.55, 0.46, z], [s * 0.58, 0.46, z], 0.24, 0.038, 12);
    }
    b.box('cherry', s * 0.6, 0.56, 14, 0.1, 0.18, 2.34);
    b.box('iron', s * 0.56, 0.7, 15.09, 0.07, 0.6, 0.07);
  }
  b.box('iron', 0, 1.25, 15.09, 1.18, 0.08, 0.08);
  b.box('earth', 0, 0.72, 14, 1.34, 0.12, 2.28);
  bricks(b, 0, 0.84, 14, 5, 4);
}

export function draw(b, sign) {
  b.floor('pavers', 0, 0, 47, 17, 0.12, 3);
  b.floor('pavers', 0, 16.5, 39, 16, 0.12, 3);
  kiln(b);
  chimney(b);
  wagon(b);
  for (const [x, z, rows] of stacks) bricks(b, x, 0.12, z, rows, 6);
  for (const x of [11.1, 14.9]) b.box('iron', x, -2, 18.6, 0.16, 4.88, 0.16);
  b.box('bronze', 13, 1.25, 18.6, 4.98, 1.52, 0.22);
  b.box('iron', 13, 2.77, 18.6, 5.15, 0.09, 0.45);
  b.box('goldLight', 13, 2.72, 18.78, 4.67, 0.05, 0.06);
  b.floor('lampPool', 13, 19, 7, 6, 0.156);
  sign(13, 2, 18.73, 4.81, 1.36, site.fa, site.name, '#164746', '#ffe8b7');
  sign(4.5, 2.04, 1.84, 3.8, 0.95, 'خشت ثابت، آتش در گردش', 'The fire moved; the bricks stayed put', '#542f25', '#ffedca');
  b.box('iron', 0, 3.69, -7.16, 4.42, 1.11, 0.18);
  sign(0, 4.24, -7.27, 4.3, 1, 'کوره حلقوی هوفمن', 'Hoffmann ring kiln', '#164746', '#ffe8b7', Math.PI);
  for (const s of sides) {
    b.tree(s * 24, 10, 9, 'plane');
    b.tree(s * 22, 16, 6, 'cypress');
  }
}
