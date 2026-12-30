// https://fa.wikipedia.org/wiki/عمارت_قزاقخانه — Qajar barracks and parade balconies.
// https://utravs.com/umag/Iran-Attractions/Qazaq-khaaneh — south elevation and avenue.
// scene.pack: south range of the single perimeter outline starting at (1423,1244).
// Heights, the roof lantern, courtyard elevations and open passage are approximations.
const ranges = [
  [-89.5, -56.5, 8, 70.2], [77.25, -56.5, 7.25, 70.2],
  [-42.25, -118.7, 39.25, 8], [37.5, -118.7, 32.5, 8],
  [-62.5, 9.1, 19, 4.6], [56.75, 6.6, 13.25, 7.1],
];
const sides = [-1, 1];
export const site = {
  name: 'Cossack Barracks (Qazaqkhaneh)', fa: 'عمارت قزاقخانه', kind: 'landmark',
  x: 1522, z: 1232.5, angle: 0.025, arrival: [0, 47, 0.225],
  caption: 'The Qajar balconies overlook Mashq Square, where the Persian Cossack Brigade drilled.',
  aliases: 'Qazaq-Khaneh Ghazaghkhaneh Cossack House Bagh Melli Meydan-e Mashgh میدان مشق قزاق‌خانه',
  lots: [[0, -3, 44, 18.5], [27.7, 15.8, 2, 1.5]],
  solids: [...ranges, ...sides.flatMap(s => [
    [25.75 * s, 0, 17.75, 13.5], [5.2 * s, -2, 2.8, 11.5],
    [10.55 * s, 14.8, 2.65, 2.3], [2.65 * s, 14.15, 0.58, 0.42],
    [5.45 * s, 18.35, 2, 0.53],
  ])],
};

export function draw(b, sign) {
  const { sin, cos, PI } = Math;
  const panel = (key, x, y, z, w, h) => b.wall(key, [x - w / 2, z], [x + w / 2, z], y, h);

  // The mapped outer ranges wrap around two separate university buildings.
  for (const [x, z, a, d] of ranges) {
    const tall = z < 0, h = tall ? 15.8 : 10.1;
    b.box('stoneRose', x, -3, z, 2 * a, h + 3, 2 * d);
    b.box('bronze', x, h - 0.65, z, 2 * a + 0.26, 0.18, 2 * d + 0.26);
    b.box('metal', x, h, z, 2 * a + 0.6, 0.32, 2 * d + 0.6);
    const count = Math.floor(Math.max(a, d) * 0.43);
    for (let i = 0; i < count; i++) for (const s of sides) {
      const t = (2 * i + 1) / count - 1;
      const point = u => d > a ? [x + s * (a + 0.04), z + t * d + u] : [x + a * t + u, z + s * (d + 0.04)];
      for (let y = 1.6; y < h - 2; y += 4.8) {
        b.wall('glass', point(-0.88), point(0.88), y, 2.56);
        b.wall('ivory', point(-1), point(1), y - 0.13, 0.13);
      }
    }
  }

  // Radial brick lintels, fine divided lights and barred lower windows.
  function sash(x, y, z, r, h, angle = 0, fan = false) {
    const c = cos(angle), s = sin(angle), spring = h - r;
    const p = (u, v, d) => [x + c * u + s * d, y + v, z - s * u + c * d];
    const head = (i, a, d) => p(a * cos(i * PI / 8), spring + a * sin(i * PI / 8), d);
    for (let i = 0; i < 8; i++) {
      const foot = j => p(r * cos(j * PI / 8), 0, 0.04);
      b.quad('glass', foot(i + 1), foot(i), head(i, r, 0.04), head(i + 1, r, 0.04));
      const outer = r + (fan || i % 3 ? 0.13 : 0.23);
      b.quad(fan ? 'carved' : i % 3 ? 'bronze' : 'brick', head(i, r, 0.06), head(i, outer, 0.06),
        head(i + 1, outer, 0.06), head(i + 1, r, 0.06));
      if (fan && i % 4) b.rod('ivory', p(0, spring, 0.09), head(i, r, 0.09), 0.024, 0.02, 4);
    }
    const trim = y < 2 || y > 15 ? 'iron' : 'ivory';
    for (const u of [-0.88, 0, 0.88]) {
      const f = u * r, top = spring + r * (u ? 0.42 : 1);
      b.quad(trim, p(f - 0.034, 0, 0.08), p(f + 0.034, 0, 0.08),
        p(f + 0.034, top, 0.08), p(f - 0.034, top, 0.08));
    }
    for (const v of [0, spring * 0.5, spring])
      b.quad(trim, p(-r, v, 0.09), p(r, v, 0.09), p(r, v + 0.07, 0.09), p(-r, v + 0.07, 0.09));
  }

  // Folded sheet roofs and octagonal projections either side of the white loggia.
  for (const s of sides) {
    const x = 25.75 * s;
    b.box('stoneRose', x, -3, 0, 35.5, 13.7, 27);
    for (const y of [0.68, 4.58, 4.84, 10.32])
      b.box('bronze', x, y, 0, 35.7, 0.13, 27.32);
    for (const f of sides) {
      const eave = u => [x + u, 10.7, 13.97 * f], ridge = u => [x + u, 14.36, 0];
      b.quad('steel', eave(-18), eave(18), ridge(18), ridge(-18), 6, 3);
      b.box('metal', x, 10.58, 13.72 * f, 36, 0.22, 0.54);
      for (let u = -17; u <= 17; u += 2)
        b.rod('metal', eave(u), ridge(u), 0.047, 0.047, 4);
      b.quad('stoneRose', eave(17.75 * s), ridge(17.75 * s), [43.5 * s, 10.6, 0],
        [43.5 * s, 10.6, f * 13.97]);
    }
    for (let i = 0; i < 6; i++) {
      const u = s * (15.8 + i * 4.94);
      sash(u, 1.15, 13.5, 0.69, 1.81);
      sash(u, 5.94, 13.5, 0.83, 3.03);
      for (const y of [1.15, 5.94]) panel('glass', u, y, -13.55, 1.52, 2.4);
    }
    b.box('iron', 21 * s, 12.23, 6.2, 1.94, 2.6, 1.95);
    b.box('steel', 21 * s, 14.76, 6.2, 2.38, 0.23, 2.38);
    b.lathe('steel', 21 * s, 6.2, 14.96, [[1.27, 0], [0.07, 0.93]], 8);
    const tx = s * 10.55;
    const corner = (i, y, r) => [tx + r * sin((i - 0.5) * PI / 4), y, 14.25 + r * cos((i - 0.5) * PI / 4)];
    for (let i = 0; i < 8; i++) {
      const band = (key, y, top, r, end = r) => b.quad(key,
        corner(i, y, r), corner(i + 1, y, r), corner(i + 1, top, end), corner(i, top, end));
      band('stoneRose', -3, 17.75, 2.87);
      for (const y of [0.72, 4.56, 4.82, 10.3, 10.6, 15.02, 17.4]) {
        band('bronze', y, y + 0.14, 2.87, 3.03);
        band('stoneRose', y + 0.14, y + 0.18, 3.03, 2.87);
      }
      band('metal', 17.68, 18.08, 2.88, 3.3);
      band('steel', 18.08, 20.08, 3.3, 0.08);
      b.rod('metal', corner(i, 18.08, 3.3), [tx, 20.17, 14.25], 0.047, 0.035, 4);
    }
    b.rod('bronze', [tx, 20, 14.25], [tx, 20.87, 14.25], 0.1, 0.022);
    for (const a of [-PI / 4, 0, PI / 4])
      for (const [y, r, h] of [[1.14, 0.53, 1.78], [5.94, 0.62, 2.88], [11.41, 0.54, 2.92], [15.65, 0.34, 1.15]])
        sash(tx + 2.655 * sin(a), y, 14.25 + 2.655 * cos(a), r, h, a);
  }

  b.box('ivory', 0, 5.56, 0.55, 16, 11.98, 28.1);
  b.floor('patina', 0, 0.55, 16, 28.1, 5.55);
  for (const s of sides) {
    b.box('stoneRose', 5.2 * s, -3, -2, 5.6, 8.56, 23);
    b.box('bronze', 5.2 * s, 0.04, -2, 5.69, 0.78, 23.11);
    sash(5.3 * s, 1.18, 9.5, 0.79, 2.33);
    for (const d of sides) {
      b.lathe('bronze', 2.65 * s + 0.29 * d, 14.15, 0,
        [[0.28, 0], [0.28, 0.42], [0.21, 0.58], [0.17, 3.68], [0.26, 3.81], [0.2, 3.93], [0.31, 4.06]], 9);
      b.lathe('carved', 2.65 * s + 0.24 * d, 14.78, 11.25,
        [[0.24, 0], [0.16, 0.45], [0.145, 4.44], [0.26, 4.57], [0.22, 4.76], [0.35, 5.08]], 8);
    }
    b.box('cast', 2.65 * s, 4.02, 14.13, 1.32, 0.15, 0.98);
    b.box('carved', 2.65 * s, 5.74, 14.68, 0.41, 5.4, 0.26);
    b.box('carved', 2.65 * s, 16.23, 14.83, 1.28, 0.32, 0.65);
  }

  // Two shallow side vaults; the middle continues along the mapped north–south walk.
  for (const x of [-5.3, 0, 5.3]) {
    const back = x ? 9.48 : -13.5;
    const arch = (i, z, r = 1.27) => [x - 2.65 * cos(i * PI / 14),
      4.09 + r * sin(i * PI / 14) + (r - 1.27) * 0.43, z];
    for (let i = 0; i < 14; i++) {
      const a = arch(i, 14.6), c = arch(i + 1, 14.6);
      b.quad('cast', a, c, arch(i + 1, back), arch(i, back), 0.4, 2);
      for (const z of [back, 14.6])
        b.quad('stoneRose', arch(i, z), arch(i + 1, z), [c[0], 5.56, z], [a[0], 5.56, z]);
      b.quad('carved', arch(i, 14.64), arch(i + 1, 14.64), arch(i + 1, 14.64, 1.42), arch(i, 14.64, 1.42));
    }
    for (const [y, h, top] of [[6.82, 1.88, 2.95], [11.89, 2.76, 3.65]]) {
      sash(x, y, 14.6, 0.79, top, 0, true);
      for (const s of sides) {
        const u = x + 1.33 * s;
        panel('glass', u, y, 14.67, 0.68, h);
        for (const d of sides) for (let j = 0; j < 2; j++)
          b.rod('carved', [u - d * 0.31, y + j * h / 2, 14.72],
            [u + d * 0.31, y + (j + 1) * h / 2, 14.72], 0.021, 0.021, 4);
      }
      b.box('carved', x, y - 0.12, 14.72, 3.61, 0.12, 0.27);
      b.box('carved', x, y + h, 14.74, 3.55, 0.11, 0.31);
      panel('glass', x, y, -13.55, 1.85, 2.86);
    }
    const rim = (i, r) => [x + r * cos(i * PI / 16), 13.71 + r * sin(i * PI / 16), 14.77];
    for (let i = 0; i < 16; i++)
      b.quad('carved', rim(i, 2.08), rim(i + 1, 2.08), rim(i + 1, 2.25), rim(i, 2.25));
    for (let j = -5; j <= 5; j++) {
      const u = x + j * 0.38;
      b.lathe('carved', u, 15.18, 11.34, [[0.14, 0], [0.065, 0.24], [0.12, 0.49], [0.07, 0.76]], 5);
    }
  }
  for (const [y, key, h, d] of [[5.53, 'carved', 0.23, 0.57], [10.85, 'cast', 0.16, 0.9],
    [11, 'carved', 0.39, 1.08], [12.08, 'carved', 0.17, 0.97], [16.4, 'cast', 0.59, 0.67],
    [16.95, 'ivory', 0.36, 0.95], [17.31, 'metal', 0.44, 1.15]]) {
    b.box(key, 0, y, 14.48 + d / 3, 16, h, d);
    b.floor(key, 0, 14.48 + d / 3, 16, d, y);
  }
  for (let i = -22; i <= 22; i++) panel('ivory', i * 0.34, 16.49, 15.08, 0.14, 0.39);

  // Ribbed hip and the little open-sided sheet-metal lantern above the review stand.
  const eave = (u, v) => [u * 8.32, 17.54, 0.55 + v * 14.87];
  const crown = (u, v) => [u * 2.11, 22.06, 6.4 + v * 2.11];
  b.floor('metal', 0, 0.55, 16.64, 29.74, 17.53);
  for (const s of sides) {
    b.quad('steel', eave(-1, s), eave(1, s), crown(1, s), crown(-1, s));
    b.quad('steel', eave(s, -1), eave(s, 1), crown(s, 1), crown(s, -1));
    for (let j = -8; j <= 8; j++) b.rod('metal', eave(j / 8, s), crown(j / 8, s), 0.044, 0.032, 4);
  }
  b.box('iron', 0, 22.04, 6.4, 4.22, 1.49, 4.22);
  for (const x of [-2, -0.7, 0.7, 2]) b.box('bronze', x, 22, 8.55, 0.18, 1.55, 0.2);
  b.disc('steel', 0, 6.4, 23.5, 3.41, 3.41, 0.26, 8);
  b.lathe('steel', 0, 6.4, 23.76, [[3.41, 0], [0.15, 2.38]], 8);
  b.rod('metal', [0, 26, 6.4], [0, 29, 6.4], 0.15, 0.032);

  b.floor('pavers', 0, 18.6, 55, 12.8, 0.14, 4);
  b.floor('pavers', 0, -0.7, 4.86, 25.91, 0.13, 4);
  for (const s of sides) {
    b.box('carved', 5.45 * s, -0.15, 18.35, 4, 0.81, 1.06);
    b.box('leaf', 5.45 * s, 0.66, 18.35, 3.79, 0.12, 0.91);
    for (const u of [-1.46, 1.46]) b.tree(5.45 * s + u, 18.35, 1.21, 'cypress', 0.77);
    b.lamp(10.55 * s, 21.65, 3.75);
    b.tree(15.4 * s, 20.5, 9.65, 'plane', 0.14);
    b.tree(13.45 * s, 34, 10.35, 'plane');
    b.box('bronze', 1.26 * s - 5.45, 0.65, 18.49, 0.09, 1.34, 0.08);
  }
  for (const z of [-9, -2, 5, 12]) {
    b.box('iron', 0, 4.76, z, 0.46, 0.62, 0.46);
    b.box('goldLight', 0, 4.33, z, 0.38, 0.46, 0.38);
    b.floor('lampPool', 0, z, 6.6, 6.6, 0.17);
  }
  b.box('bronze', -5.45, 1.06, 18.55, 3.74, 1.1, 0.12);
  sign(-5.45, 1.61, 18.64, 3.62, 0.98, site.fa, 'Cossack Barracks', '#144942', '#ffe8b5');
  b.box('bronze', 5.3, 3.82, 9.56, 3.77, 1.02, 0.14);
  sign(5.3, 4.33, 9.67, 3.61, 0.92, 'دانشگاه هنر تهران', 'Tehran University of Art', '#136968', '#fff8db');
}
