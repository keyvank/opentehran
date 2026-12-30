// OSM search.gz: رصدخانه زعفرانیه (1864,-11819); scene.pack: 18 × 12 m block by the park path.
// https://www.kanoonnews.ir/news/377986 — buff brick, yellow library windows, eclipse sequence.
// https://www.kanoonnews.ir/photo/361346 — Saturn night, metal dome, white rail and portable scopes.
// Approximate heights and openings; the library display and star party are brought down to path level.
export const site = {
  name: 'Zafaranieh Observatory', fa: 'رصدخانه زعفرانیه', kind: 'museum',
  x: 1863.5, z: -11817, angle: 1.306, level: true,
  arrival: [4, 21.5, 0.17], aim: [0, 6.1],
  caption: 'Kanoon Centre 16 · Saturn night in Zafaranieh Park',
  aliases: 'Zafaraniyeh Zaferanieh Educational Observatory RAZ astronomy رصدخانه آموزشی زعفرانیه راز مرکز نجوم کانون',
  lots: [[0, 0, 9.2, 6.6]],
  solids: [[0, -2.72, 8.95, 3.42], [-5.79, 3.45, 3.16, 2.96], [5.79, 3.45, 3.16, 2.96],
    [-2.2, 5.63, 0.83, 0.64], [2.2, 6.15, 0.83, 0.12],
    [-5, 10, 0.77, 0.77], [5, 10, 0.77, 0.77], [8, 14, 0.12, 0.12]],
};

const { sin, cos, PI } = Math;
const sides = [-1, 1];
// Local tangent to terrain.bin; keep the roof horizontal but follow the fall across the court.
const grade = (x, z) => 0.026 * z - 0.058 * x;

function dome(b) {
  const x = 4.55, z = 1.83, y = 8.62, r = 2.87;
  b.disc('steel', x, z, 6.86, 2.81, 2.81, 1.62, 28);
  b.disc('metal', x, z, 8.23, 3.01, 3.01, 0.32, 28);
  b.disc('steel', x, z, 8.54, 3.07, 3.07, 0.08, 28);
  // Sheet-metal gores stop either side of a constant-width observing slit.
  const panel = (i, j, lift = 0) => {
    const t = j * 0.28, a = Math.asin(0.39 / (r * cos(t)));
    const az = -0.35 + a + (2 * PI - 2 * a) * i / 28;
    return [x + (r + lift) * cos(t) * sin(az), y + (r + lift) * sin(t),
      z + (r + lift) * cos(t) * cos(az)];
  };
  for (let j = 0; j < 5; j++) {
    for (let i = 0; i < 28; i++) {
      const h = i < 2 ? 0.09 : 0; // sliding cover, parked on the right
      const p = (u, v) => panel(u, v, h);
      b.quad('steel', p(i, j), p(i + 1, j), p(i + 1, j + 1), p(i, j + 1));
      b.rod(i % 5 ? 'steel' : 'white', p(i, j), p(i, j + 1), 0.021, 0.021, 4);
      if (j) b.rod('metal', p(i, j), p(i + 1, j), 0.012, 0.012, 4);
    }
    for (const i of [0, 2, 28])
      b.quad('metal', panel(i, j, -0.24), panel(i, j + 1, -0.24),
        panel(i, j + 1, 0.095), panel(i, j, 0.095));
    b.quad('slate', panel(0, j, -0.23), panel(28, j, -0.23),
      panel(28, j + 1, -0.23), panel(0, j + 1, -0.23));
  }
  b.lathe('steel', x, z, y, [[0.52, 2.82], [0.13, 2.91], [0, 3.06]], 20);
}

function roof(b) {
  b.box('carved', 0, 6.6, 0, 18.22, 0.3, 12.62);
  for (const s of sides) for (const front of [true, false]) {
    const run = front ? 17.68 : 12.04, n = front ? 68 : 46;
    const rail = (u, y, w, h, d, key) => front ?
      b.box(key, u, y, s * 6.02, w, h, d) : b.box(key, s * 8.84, y, u, d, h, w);
    rail(0, 6.9, run, 0.23, 0.22, 'steel');
    rail(0, 7.83, run, 0.065, 0.07, 'white');
    for (let i = 0; i < n; i++)
      rail(s * run * (i / n - 0.5), 7.12, 0.034, 0.72, 0.035, 'white');
  }
  dome(b);
}

function library(b, sign) {
  b.floor('ivory', 0, 3.3, 6, 5.6, 3.31);
  b.box('slate', 0, 0.65, 0.51, 5, 2.25, 0.18);
  // Hanging Saturn in the reading-room window, including the division between rings.
  b.rod('bronze', [-2.04, 3.31, 5.48], [-2.04, 2.15, 5.48], 0.01);
  b.ball('honey', -2.04, 1.99, 5.48, 0.32, 0.29, 0.32, 16);
  const ring = (t, r) => [-2.04 + r * cos(t), 1.99 + r * (0.32 * cos(t) - 0.25 * sin(t)),
    5.48 + r * sin(t)];
  for (let j = 0; j < 32; j++) {
    const t = j * PI / 16, u = t + PI / 16;
    for (const [mat, r, a] of [['ivory', 0.38, 0.48], ['orange', 0.505, 0.58]])
      b.quad(mat, ring(t, r), ring(u, r), ring(u, a), ring(t, a));
  }
  // Nine snapshots of the Moon traversing Earth's umbra, from the library's photo strip.
  for (let i = -4; i <= 4; i++) {
    const phase = [0, 0.08, 0.35, 0.78, 1][Math.abs(i)];
    const point = (t, edge) => [i * 0.525 + 0.243 * edge * cos(t) * Math.sign(i || 1),
      1.96 - 0.038 * i + 0.243 * sin(t), 0.615];
    for (let j = 0; j < 12; j++) {
      const a = -1.5 + j / 4, c = a + 0.25, k = 1 - 2 * phase;
      if (phase < 1) b.quad(i ? 'brick' : 'cherry', point(a, -1), point(a, k), point(c, k), point(c, -1));
      if (phase) b.quad('fluorescent', point(a, k), point(a, 1), point(c, 1), point(c, k));
    }
  }
  sign(0, 1.15, 0.62, 3.3, 0.55, 'ماه‌گرفتگی', 'LUNAR ECLIPSE', '#263344', '#ffcf83');
  const spines = ['white', 'orange', 'teal', 'brick', 'azure', 'honey', 'plum'];
  for (const s of sides) {
    b.box('ivory', s * 2.94, -0.35, 3.25, 0.12, 3.59, 5.45);
    for (let j = 0; j < 5; j++) {
      const y = 0.57 + j * 0.42;
      b.box('honey', s * 2.78, y, 3.3, 0.36, 0.047, 3.85);
      for (let i = 0; i < 37; i++) {
        const z = 1.43 + i * 0.101, col = (i * 5 + j * 3 + Math.floor(i * j / 3)) % 7;
        b.wall(spines[col], [s * 2.66, z], [s * 2.66, z + 0.095], y + 0.046, 0.28 + col * 0.012);
      }
    }
    b.box('fluorescent', s * 1.5, 3.23, 3.4, 0.19, 0.085, 2.7);
    b.floor('fluorescent', s * 1.5, 3.4, 0.19, 2.7, 3.227);
  }
}

function house(b, sign) {
  b.box('stoneRose', 0, -2.5, -2.8, 17.8, 9.1, 6.6);
  b.box('stoneRose', 0, 3.32, 3.3, 6, 3.28, 5.6);
  for (const s of sides) {
    b.box('stoneRose', s * 5.95, -2.5, 3.3, 5.9, 9.1, 5.6);
    b.box('cast', s * 5.95, -2, 6.11, 5.91, 2.93, 0.22);
    for (const y of [1.27, 4.35]) {
      for (const z of [-4.3, -1.45, 1.45, 4.3]) {
        b.box('glass', s * 8.92, y, z, 0.07, 1.86, 1.66);
        b.box('ivory', s * 8.98, y - 0.1, z, 0.24, 0.1, 1.93);
        b.box('honey', s * 8.97, y, z, 0.07, 1.86, 0.06);
        b.box('glass', s * (4.38 + z * 0.75), y, -6.11, 1.17, 1.86, 0.05);
      }
      for (const u of [3.99, 5.95, 7.91]) {
        const x = s * u;
        b.box('honey', x, y - 0.05, 6.15, 1.39, 2, 0.12);
        b.box('glass', x, y + 0.02, 6.22, 1.26, 1.86, 0.025);
        if (u === 5.95 || (s < 0 && y > 4))
          b.wall('goldLight', [x - 0.62, 6.24], [x + 0.62, 6.24], y + 1.5, 0.37);
        b.box('umber', x, y, 6.27, 0.065, 1.9, 0.07);
        b.box('umber', x, y + 1.47, 6.27, 1.29, 0.06, 0.07);
        b.box('carved', x, y - 0.14, 6.23, 1.57, 0.105, 0.36);
      }
    }
    // Narrow projecting stacks with horizontal mortar joints.
    for (const u of [3.04, 4.97, 6.93, 8.81]) {
      const x = s * u;
      b.box('stoneRose', x, 0.91, 6.21, 0.37, 5.69, 0.33);
      for (let j = 0; j < 44; j++)
        b.wall('cast', [x - 0.185, 6.378], [x + 0.185, 6.378], 0.97 + j * 0.129, 0.012);
    }
    b.box('glass', s * 1.24, 4.47, 6.14, 2.37, 1.72, 0.11);
    for (let i = 1; i < 5; i++) b.box('honey', s * i * 0.6, 4.47, 6.23, 0.04, 1.73, 0.065);
    b.box('clear', s * 2.16, -0.1, 6.14, 1.5, 3.42, 0.045);
    b.box('teal', s * 1.4, -0.14, 6.14, 0.1, 3.45, 0.13);
    b.box('teal', s * 2.17, 2.6, 6.14, 1.54, 0.08, 0.13);
  }
  b.box('patina', 0, 3.21, 6.82, 6.27, 0.15, 1.86);
  b.floor('carved', 0, 6.82, 6.27, 1.86, 3.205);
  b.box('goldLight', 0, 3.18, 7.71, 5.93, 0.05, 0.09);
  b.box('teal', 0, 3.37, 6.39, 5.84, 1.28, 0.17);
  sign(0, 4.01, 6.49, 5.67, 1.15, site.fa, site.name, '#105457', '#fff9da');
  library(b, sign);
  roof(b);
}

function telescope(b, s) {
  const x = s * 5, z = 10, y = grade(x, z) + 0.1;
  const foot = i => [x + 0.72 * sin(i * 2 * PI / 3), y - 0.12, z + 0.72 * cos(i * 2 * PI / 3)];
  for (let i = 0; i < 3; i++) b.rod('steel', foot(i), [x, y + 1.1, z], 0.034, 0.061);
  b.disc('iron', x, z, y + 0.52, 0.38, 0.38, 0.04, 12);
  b.disc('metal', x, z, y + 1.04, 0.17, 0.17, 0.38, 12);
  const axis = t => [x - 0.72 * t, y + 1.54 + 0.56 * t, z + 0.41 * t];
  const r = s > 0 ? 0.22 : 0.154;
  b.rod(s > 0 ? 'ivory' : 'azure', axis(-0.65), axis(0.97), r, r, 16);
  for (const t of [-0.69, -0.15, 0.26, 0.9]) b.rod('iron', axis(t), axis(t + 0.1), r + 0.02, r + 0.02, 16);
  for (const t of [-0.69, 1]) b.rod('slate', axis(t), axis(t + 0.004), r + 0.02, 0, 16);
  b.rod('glass', axis(1.007), axis(1.01), r * 0.8, 0, 16);
  const [u, h, v] = axis(0.71);
  b.rod('iron', [u, h, v], [u, h, v + r + 0.18], 0.068, 0.046);
}

export function draw(b, sign) {
  house(b, sign);
  const pave = (key, x, z, a, d, lift, repeat = 1) => {
    const p = (u, v) => [u, grade(u, v) + lift, v];
    b.quad(key, p(x, d), p(a, d), p(a, z), p(x, z), repeat, 1);
    if (key === 'pavers') for (const [u, v, m, n] of [[x, z, x, d], [x, d, a, d], [a, d, a, z]]) {
      b.quad('cast', p(u, v), p(m, n), [m, grade(m, n) - 0.15, n], [u, grade(u, v) - 0.15, v]);
    }
  };
  pave('pavers', -8.97, 6, 8.97, 14, 0.09, 2.25);
  pave('carved', -3, 0.45, 3, 6, 0.09);
  for (const s of sides) {
    pave('teal', s * 2 - 0.06, 6, s * 2 + 0.06, 14, 0.105);
    telescope(b, s);
    for (const [x, z, h] of [[s < 0 ? 14.5 : 11, 5, 10], [12, 11, 7], [12, 17, 5.8]])
      b.tree(s * x, z, h, z === 5 ? 'plane' : 'cypress', grade(s * x, z));
    const x = s * 7.8, y = grade(x, 9);
    b.disc('iron', x, 9, y - 0.1, 0.073, 0.073, 2.89, 8);
    b.ball('light', x, y + 2.95, 9, 0.21, 0.24);
    pave('lampPool', x - 3.5, 5.5, x + 3.5, 12.5, 0.12);
  }
  b.box('steel', 8, -0.5, 14, 0.09, 3.03, 0.09);
  b.box('orange', 7.07, 1.83, 14.08, 2, 0.66, 0.09);
  sign(7.08, 2.16, 14.14, 1.93, 0.62, 'باشگاه نجوم', '← Astronomy Club', '#ff920e', '#142134');
}
