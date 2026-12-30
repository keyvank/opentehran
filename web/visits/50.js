// OSM (data/search.gz): آبشار بند عبدالله at 35.83222, 51.38025. The two
// reaches through the pin and the east-bank path are from data/scene.pack.
// https://fa.wikipedia.org/wiki/درکه — wooded river terraces, Palangchal route.
// The rock shelves, drop, seasonal flow and trail furniture are interpretations.
export const site = {
  name: 'Band-e Abdollah Waterfall', fa: 'آبشار بند عبدالله', kind: 'view',
  x: -1787, z: -14670, angle: 0.394,
  arrival: [7.2, 11.6, 0.005], aim: [0.45, 0],
  caption: 'Darakeh River · Watch the cascade from a bend on the Palangchal trail',
  aliases: 'Band Abdullah Falls Evin Darakeh Shemiran Darake رود درکه اوین درکه پلنگ‌چال',
  lots: [],
  solids: [
    [0, -6.5, 5.1, 10.9], [-8.4, -2.4, 3.9, 10.7], [7.2, -6.5, 2.5, 7.9],
    [0, 9.2, 4.85, 4.9], [5.65, 2.65, 1.53, 0.18], [12.95, 8.6, 0.95, 0.18],
  ],
};

const { sin, cos, PI } = Math;
// Across the central terrain triangle the east bank rises 21 cm/m. Cancel
// the crossfall on the water only; the shore and approach follow the DEM.
const water = (x, y, z) => [x, y - 0.2075 * x + 0.1845 * z, z];

export function draw(b, sign) {
  // Split, leaning blocks with independent fracture planes at foot and crown.
  function crag(x, z, a, d, h, key = 'cast') {
    const seed = x * 7.2 + z * 2.61;
    function corner(i, row) {
      const t = seed + i * PI / 3, n = sin(5 * t + seed);
      const r = [1.12, 0.96, 0.68][row] + 0.14 * n;
      return [x + a * (r * cos(t) - row * 0.09),
        row ? h * ((row === 1 ? 0.58 : 0.95) + 0.13 * n) : -0.45,
        z + d * (r * sin(t) + row * 0.053 * cos(seed))];
    }
    for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) {
      b.quad(!j && i % 3 === 0 ? 'patina' : key, corner(i, j), corner(i + 1, j),
        corner(i + 1, j + 1), corner(i, j + 1), a, h * 0.5);
    }
    for (const i of [0, 3])
      b.quad(key, corner(i, 2), corner(i + 1, 2), corner(i + 2, 2), corner(i + 3, 2), a, d);
  }
  for (const block of [
    [-8, -6, 4.2, 6, 8], [-10.2, 0, 3.2, 4.5, 5.7, 'patina'], [-7.1, 4, 3.6, 4, 3.3],
    [-4.1, -3, 2.9, 4, 5.8, 'patina'], [-3.6, 0.2, 2.2, 2, 3.45],
    [7.5, -4.8, 3.2, 6, 4.7], [4.4, -3.2, 2.7, 3.8, 4.1, 'patina'],
    [3.6, 0.5, 1.8, 1.5, 1.78], [0, -4.7, 3.2, 4.1, 3.1, 'patina'],
    [0.8, -1.4, 0.52, 1.08, 3.96, 'slate'], [-0.95, -0.31, 0.6, 1.31, 2.1, 'patina'],
  ]) crag(...block);
  for (const s of [-1, 1]) {
    for (let j = 0; j < 19; j++) {
      const z = 1.58 * j - 16.4, x = s * (3.4 + 0.41 * cos(j * 3.9 + s));
      const h = z < -1 ? 5.4 - 0.21 * x + 0.18 * z : (s < 0 ? 2 : 0.88);
      crag(x, z, 1.18 + 0.29 * sin(j), 1.52, h * (1 + 0.18 * cos(j * 5)), j % 3 ? 'cast' : 'patina');
    }
    for (let j = 0; j < 23; j++) {
      const r = 0.34 + 0.21 * sin(j * 7 + s);
      crag(s * (2.47 + 0.49 * sin(j * 5)), 1.7 + j * 0.52, r, r * 1.5,
        r + (s < 0 ? 1.1 : 0.29), j % 4 ? 'patina' : 'stoneRose');
    }
  }

  // Headwater reaches, plunge basin and a second shallow riffle downstream.
  function reach(rows) {
    // At either end tuck the ribbon under the existing six-metre river.
    const edge = ([z, y, x, r], s) => y === null ? [x + s * r, 0.034, z] : water(x + s * r, y, z);
    for (let j = 1; j < rows.length; j++) {
      const a = rows[j - 1], c = rows[j];
      b.quad('teal', edge(a, -1), edge(c, -1), edge(c, 1), edge(a, 1));
      for (const s of [-1, 1]) {
        const p = edge(a, s), q = edge(c, s);
        b.quad('patina', p, q, [q[0], -0.3, q[2]], [p[0], -0.3, p[2]]);
      }
    }
  }
  reach([[-19.8, null, 0.2, 2.5], [-18, 4.6, 0.5, 2.7], [-9, 4.45, 0, 2.35],
    [-3, 4.27, -0.3, 2], [-1.32, 4.16, 0, 1.8]]);
  crag(-0.88, -18.6, 2.45, 1.57, 2.1, 'patina');
  reach([[-0.4, 0.66, 0, 2.5], [4.1, 0.62, 0, 3.12], [5.2, 0.4, -0.2, 2.6],
    [5.9, -0.09, 0, 2.33], [8, -0.41, 0.32, 2.98], [12, -1.49, 0.54, 2.84],
    [14, null, 0.52, 2.8]]);

  // An uneven lip fans out into bright filaments, split by a tooth of rock.
  const fall = (u, t, lift = 0) => water(
    u * (1.73 + 0.56 * t) + 0.23 * t + 0.08 * sin(11 * u) * t,
    4.21 - 3.82 * t * t + 0.047 * sin(17 * u) + lift * (1 - t),
    -1.67 + 2.86 * t + 0.12 * sin(u * 7) + 0.18 * u + lift * t);
  for (let i = 0; i < 24; i++) for (let j = 0; j < 7; j++) {
    const u = i / 12 - 1, v = u + 1 / 12, t = j / 7, f = t + 1 / 7;
    b.quad(i % 5 ? 'jade' : 'azure', fall(u, t), fall(u, f), fall(v, f), fall(v, t));
  }
  for (let i = 0; i < 78; i++) {
    const u = i / 39 - 1, w = 0.028 + 0.019 * cos(i * 4.5);
    const p = (t, s) => fall(u + s * w * (0.32 + t) + 0.013 * sin(i + t * 9),
      t, 0.068 + 0.042 * sin(i * 8));
    for (let j = 1; j <= 8; j++) {
      const t = j / 8;
      if (sin(i * 31 + j) < -0.86) continue;
      b.quad(i % 8 ? 'spray' : 'white', p(t - 0.125, -1), p(t, -1), p(t, 1), p(t - 0.125, 1));
    }
  }
  // Broken foam lines travel out from the impact, with droplets above them.
  for (let i = 0; i < 70; i++) {
    const x = 2.2 * sin(i * 43), z = 1.31 + 0.34 * cos(i * 4.1);
    const r = 0.35 + (i % 11) * 0.195, t = 1.57 + 1.31 * sin(i * 9);
    const wave = (a, d) => water(x * 0.37 + d * cos(a), 0.68 + i * 0.0004, z + d * sin(a));
    b.quad(i % 4 ? 'spray' : 'jade', wave(t, r), wave(t + 0.34, r), wave(t + 0.33, r + 0.05), wave(t, r + 0.02));
    const y = 0.72 + 0.6 * (0.5 + 0.5 * cos(i * 21)) ** 3;
    b.quad('spray', water(x, y, z), water(x + 0.06, y, z), water(x + 0.04, y + 0.09, z + 0.04),
      water(x + 0.02, y + 0.09, z + 0.04));
    if (i < 25) b.rod('spray', water(x, 0.47, 5.1), water(x + 0.15, -0.06, 6.12), 0.024, 0.058, 4);
  }
  // Part the current around the dark tips of partly submerged boulders.
  const ripple = (x, z) => water(x, -0.06 - (z - 5.9) * 0.152 - 0.118 * Math.max(0, z - 8), z);
  for (const [x, z, r] of [[-1.6, 6.46, 0.46], [-0.71, 6.3, 0.34], [0.85, 7.3, 0.52],
    [1.73, 7.9, 0.28], [0, 9.5, 0.45], [-0.56, 9.3, 0.16], [1.67, 10.1, 0.31]]) {
    crag(x, z, r, 1.34 * r, ripple(x, z)[1] + r * 0.78, 'patina');
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) {
      const arc = (t, k) => ripple(x + s * (0.32 + sin(t * PI) + i * 0.39 + k) * r, z + (4 * t - 1) * r);
      for (let j = 0; j < 5; j++) {
        const t = j / 5;
        b.quad(i ? 'jade' : 'spray', arc(t, 0), arc(t, 0.12), arc(t + 0.2, 0.06), arc(t + 0.2, 0));
      }
    }
  }

  // Plane trees tucked into the river terraces, and reeds among the scree.
  for (const tree of [[-12, 4, 13], [-8, 8, 10], [-6, 11, 12], [-13, -8, 15], [-6, -12, 13],
    [-4, -17, 10], [4.8, -14, 12], [9, -10, 11], [10.5, 0.7, 12], [10, 6, 9], [9.5, 15, 11]])
    b.tree(...tree, 'plane');
  for (let i = 0; i < 36; i++) {
    const x = i % 2 ? 4.3 : -5.3, z = 3.5 + i * 0.31;
    for (let j = 0; j < 8; j++) {
      const u = x + sin(j * i) * 0.23, a = u + 0.44 * sin(j + i);
      const h = 0.97 + 0.46 * cos(i + 3 * j);
      b.quad(j ? 'leaf' : 'honey', [u - 0.05, -0.02, z], [u + 0.05, -0.02, z],
        [a + 0.012, h, z + 0.29 * cos(j)], [a - 0.012, h, z + 0.29 * cos(j)]);
    }
  }

  // The mapped hiking path is at x ≈ 15. A short stone spur descends from
  // it to the lookout. Keep the centre open right up to the pipe rail.
  for (let j = 0; j < 5; j++) {
    const z = 5.5 + 1.87 * j;
    b.box('cast', 6.68, -0.25, z, 3.88, 0.36, 1.87);
    b.floor('pavers', 6.68, z, 3.84, 1.84, 0.122, 3);
  }
  for (let j = 0; j < 12; j++) {
    const a = 8.62 + j * 0.43, c = a + 0.43;
    b.quad('cast', [a, -0.06, 10.4], [a, -0.06, 12.5], [a, 0.18, 12.5], [a, 0.18, 10.4]);
    b.quad('carved', [a, 0.18, 10.4], [a, 0.18, 12.5], [c, 0.05, 12.5], [c, 0.05, 10.4]);
    for (const z of [10.4, 12.5])
      b.quad('cast', [a, -0.08, z], [c, -0.08, z], [c, 0.05, z], [a, 0.18, z]);
  }
  b.wall('cast', [13.78, 10.4], [13.78, 12.5], -0.08, 0.13);
  for (let i = 0; i <= 6; i++) {
    const z = 4.9 + i * 1.49;
    b.rod('cherry', [4.82, -0.09, z], [4.82, 1.13, z], 0.058);
    if (i) for (const h of [0.62, 1.12])
      b.rod(h > 1 ? 'red' : 'ivory', [4.82, h, z - 1.49], [4.82, h, z], 0.042);
    if (i % 3 === 0) {
      b.disc('iron', 4.82, z, 1.09, 0.14, 0.14, 0.11, 8);
      b.disc('goldLight', 4.82, z, 1.2, 0.105, 0.105, 0.16, 8);
      b.disc('iron', 4.82, z, 1.36, 0.15, 0.15, 0.04, 8);
      b.floor('lampPool', 5.51, z, 4.7, 4.7, 0.18);
    }
  }
  // Keep the framed boards level on the steep cross-slope.
  function board(x, z, w, h, grade, fa, en, bg) {
    const at = (u, v, d = 0) => [x + u, 1.66 + v - grade * u, z + d];
    const a = w / 2 + 0.075, r = h / 2 + 0.11;
    for (const u of [-a, a]) {
      b.rod('umber', [x + u, -0.23, z], at(u, r), 0.079);
      b.rod('red', at(u, -r - 0.2), at(u, -r - 0.09), 0.083);
    }
    b.quad('earth', at(-a, -r), at(a, -r), at(a, r), at(-a, r));
    b.rod('patina', at(-a - 0.1, r), at(a + 0.1, r), 0.112);
    b.rod('goldLight', at(-a, r - 0.064, 0.098), at(a, r - 0.064, 0.098), 0.019);
    sign(x, 1.66, z + 0.05, w, h, fa, en, bg, '#fff5ce', 0);
  }
  board(5.65, 2.65, 2.86, 0.77, 0.27, site.fa, site.name, '#13504b');
  board(12.95, 8.6, 1.77, 0.49, 0.326, 'مسیر پلنگ‌چال', '↑ Palangchal trail', '#653825');
}
