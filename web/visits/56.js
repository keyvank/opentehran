// Pirraz's Abbasabad library: plans, elevations and Ahmad Aali's photographs
// https://www.caoi.ir/en/projects/item/229-national-library-of-iran-by-pirraz-consulting.html
// Centre and ENE footbridge axis from search.gz / scene.pack. The stepped
// envelopes, hillside levels, planting and running water are approximations.
export const site = {
  name: 'National Library of Iran', fa: 'کتابخانه ملی ایران', kind: 'landmark',
  x: 3107, z: -5781, angle: -Math.PI / 2 - 0.38, level: true,
  arrival: [37.6, 84, 0.13], aim: [24, 17],
  caption: 'Follow the water channel beneath the brick terraces to the library’s octagonal pool.',
  aliases: 'Iran National Library and Archives NLAI Ketabkhaneh Melli سازمان اسناد و کتابخانه ملی ایران',
  lots: [[-5, -10, 102, 77]],
  solids: [
    [-39, -17, 63, 53], [-8, -76, 31, 6], [50, -42, 26, 24],
    [74, 9, 19, 44], [40, 6, 3.8, 3.8], [34.5, 30, 0.23, 13], [45.5, 30, 0.23, 13],
    [31.9, -5, 0.45, 0.45], [48.1, -5, 0.45, 0.45],
    [31.9, -13.1, 0.45, 0.45], [48.1, -13.1, 0.45, 0.45],
    [31.5, 29.5, 2.4, 11.5], [48.5, 29.5, 2.4, 11.5],
    [31.5, 52, 2.4, 6], [48.5, 52, 2.4, 6], [31.5, 67, 2.4, 6],
  ],
};

// Each floor is hung out beyond a continuous, recessed clerestory. Keep
// the deep soffits and the dark coping folded around the clipped corners.
function terrace(b, left, right, back, front, cut, y, lower) {
  const outline = (d, h) => {
    const l = left - d, r = right + d, a = back - d, f = front + d;
    return [[l + cut, h, f], [r - cut, h, f], [r, h, f - cut], [r, h, a + cut],
      [r - cut, h, a], [l + cut, h, a], [l, h, a + cut], [l, h, f - cut]];
  };
  let prev = outline(-1.6, lower ? -12 : y - 3.2);
  const course = (key, d, h) => {
    const row = outline(d, h);
    for (let i = 0; i < 8; i++) {
      const j = (i + 1) % 8;
      b.quad(key, prev[i], prev[j], row[j], row[i]);
    }
    prev = row;
  };
  if (lower) {
    course('brick', -1.6, -5.3);
    course('glass', -1.6, -4.1);
    course('stoneRose', -1.6, -1.7);
    course('glass', -1.6, -0.65);
    course('bronze', -1.6, y - 1.4);
  }
  course('glass', -1.6, y);
  course('patina', 0, y);
  course('carved', 0, y + 0.18);
  course('stoneRose', 0, y + 2.55);
  course('earth', 0.93, y + 2.55);
  course('stoneRose', 0.93, y + 5.36);
  course('iron', 0.98, y + 5.51);
  for (const [i, j, k, l] of [[0, 1, 2, 7], [7, 2, 3, 6], [6, 3, 4, 5]])
    b.quad('carved', prev[i], prev[j], prev[k], prev[l], 12, 8);

  const edge = outline(0, y);
  for (let i = 0; i < 8; i++) {
    const [x, , z] = edge[i], [u, , v] = edge[(i + 1) % 8];
    const length = Math.hypot(u - x, v - z), count = Math.max(1, Math.round(length / 4.05));
    const c = (u - x) / length, s = (v - z) / length;
    const p = (t, d) => [x + c * t - s * d, z + s * t + c * d];
    for (let j = 0; j < count; j++) {
      const t = (j + 0.5) * length / count;
      b.wall('umber', p(t - 0.58, 0.03), p(t + 0.58, 0.03), y + 1.32, 1.07);
      b.wall((i + j) % 13 ? 'glass' : 'light', p(t - 0.43, 0.06), p(t + 0.43, 0.06), y + 1.42, 0.78);
      if (lower && !(i % 2)) {
        b.wall('glass', p(t - 0.83, -1.55), p(t + 0.83, -1.55), 1.45, 1.05);
        if (j % 2 && i === 0 && front > 0) {
          const [a, f] = p(t - 2, -0.83);
          b.lathe('carved', a, f, y, [[0.38, -11], [0.38, -1.05], [0.59, -0.72], [1.32, 0]], 8);
        }
      }
      if (!(i % 2) && j % 2) {
        b.wall('bronze', p(t - 0.14, 0.98), p(t + 0.14, 0.98), y + 4.12, 0.84);
        b.wall('iron', p(t - 0.09, -1.55), p(t + 0.09, -1.55), y - 1.39, 1.39);
      }
    }
  }
}

function stacks(b) {
  terrace(b, -104, 26, -72, 38, 9, 4.5, true);
  terrace(b, -41, 25, -83, -55, 6, 4.24, true);
  terrace(b, 21, 78, -68, -16, 5, 4.68, true);
  terrace(b, 53, 95, -39, 56, 10, 4.33, true);
  terrace(b, -94, 16, -63, 32, 11, 12.35, false);
  terrace(b, -74, 11, -53, 26.8, 9, 20.48, false);

  // Daylight monitors and two planted lookouts above the reading halls.
  for (const x of [-85, -68, -51, -34, -17, 0, 17, 66, 82]) {
    const z = x > 30 ? 43 : 36, y = x > 30 ? 9.84 : 10.01;
    b.lathe('steel', x, z, y, [[2.3, 0], [1.96, 0.42], [0, 1.05]], 8);
  }
  b.disc('steel', -29, -8, 25.99, 8, 8, 2.1, 8);
  b.rod('iron', [-29, 27, -8], [-29, 36, -8], 0.19, 0.045);
  for (const x of [-61, -4]) {
    b.disc('glass', x, 18, 25.99, 5.6, 5, 2.1, 8);
    b.disc('stoneRose', x, 18, 28.09, 6.7, 6, 1.1, 8);
    b.disc('leaf', x, 18, 29.19, 6.3, 5.8, 0.56, 12);
    for (const dx of [-4, 4]) b.box('bronze', x + dx, 29.3, 19, 0.3, 2.1, 0.3);
    for (const z of [17, 19, 21]) b.box('metal', x, 31.29, z, 11, 0.14, 0.15);
  }
}

function portico(b, sign) {
  // Mushroom capitals on the 8.10 m module and a waffle slab with roof lights.
  b.box('stoneRose', 40, 7.31, -10, 34, 2.65, 14);
  b.floor('glass', 40, -10, 34, 14, 7.31);
  b.box('iron', 40, 9.95, -10, 34.18, 0.13, 14.14);
  for (let i = -10; i <= 10; i++) b.box('carved', 40 + i * 1.62, 7.06, -10, 0.19, 0.26, 14);
  for (let i = 0; i < 9; i++) b.box('carved', 40, 7.05, -3.4 - i * 1.62, 34, 0.26, 0.2);
  for (const side of [-1, 1]) {
    const x = 40 + side * 11.7;
    b.box('stoneRose', x, 4.35, -10.6, 9, 3.13, 13);
    b.floor('carved', x, -10.6, 9, 13, 4.35);
    for (const z of [-5, -13.1])
      b.lathe('carved', 40 + side * 8.1, z, 0.1, [[0.43, 0], [0.43, 3.27], [0.61, 3.54], [1.92, 4.25]], 8);
    for (const dx of [-2, 2]) b.box('glass', x + dx, 5.9, -4.05, 1.1, 0.98, 0.15);
    for (let j = 1; j < 19; j++) b.wall('bronze', [x - 4.5, -4.08], [x + 4.5, -4.08], 4.36 + j * 0.15, 0.014);
  }
  for (const x of [36.76, 40, 43.24]) {
    b.rod('iron', [x, 7.3, -6.66], [x, 5.6, -6.66], 0.026);
    b.disc('bronze', x, -6.66, 5.37, 0.19, 0.19, 0.24, 8);
    b.disc('light', x, -6.66, 5.29, 0.17, 0.17, 0.09, 8);
  }
  b.box('glass', 40, 0, -17.48, 16, 4, 0.5);
  for (let i = -5; i <= 5; i++) b.box('bronze', 40 + 1.57 * i, 0.2, -17.16, 0.12, 3.8, 0.16);
  b.box('steel', 40, 2.8, -17.11, 16, 0.09, 0.14);
  for (const x of [39.78, 40.22]) b.box('light', x, 1.04, -17, 0.048, 0.63, 0.09);
  sign(40, 8.65, -2.94, 10.3, 2.04, site.fa, site.name, '#eed0a6', '#462e20');
  sign(40, 3.49, -17.05, 4.57, 0.87, 'تالارهای مطالعه', 'Reading Halls', '#193740', '#fff1cb');
}

// The datum stays level across the library; the bridge falls about 4% to the garden.
const grade = z => 0.24 - 0.04 * Math.max(0, z - 17);
function strip(b, key, x, w, from, to, rise, depth = 0) {
  const a = grade(from) + rise, d = grade(to) + rise, l = x - w / 2, r = x + w / 2;
  b.quad(key, [l, d, to], [r, d, to], [r, a, from], [l, a, from], w / 3, (to - from) / 3);
  if (depth) for (const u of [l, r])
    b.quad(key, [u, a, from], [u, d, to], [u, d - depth, to], [u, a - depth, from]);
  if (depth) for (const [z, y] of [[from, a], [to, d]])
    b.wall(key, [l, z], [r, z], y - depth, depth);
}

function garden(b) {
  b.box('carved', 40, -1, -0.5, 34, 1.21, 35);
  b.floor('porcelain', 40, -0.5, 34, 35, 0.24, 3);
  strip(b, 'porcelain', 40, 11.5, 17, 109, 0, 0.6);
  strip(b, 'pavers', 40, 1.25, 10, 17, 0.022);
  strip(b, 'pavers', 40, 1.25, 17, 58, 0.022);
  strip(b, 'poolTile', 40, 0.77, 10, 17, 0.044);
  strip(b, 'poolTile', 40, 0.77, 17, 58, 0.044);
  for (const [z, r, h] of [[6, 4.2, 0.34], [58, 1.35, 0.12]]) {
    b.disc('patina', 40, z, grade(z) - 0.13, r, r, h + 0.13, 8);
    b.disc('poolTile', 40, z, grade(z) + h, r - 0.23, r - 0.23, 0.016, 8);
  }
  for (let z = 13; z < 59; z += 5) {
    const y = grade(z);
    b.disc('bronze', 40, z, y + 0.04, 0.09, 0.09, 0.08, 6);
    b.rod('spray', [40, y + 0.12, z], [40, y + 0.47, z], 0.05, 0.014, 5);
  }
  for (const side of [-1, 1]) {
    const x = 40 + side * 5.5;
    strip(b, 'carved', x, 0.45, 17, 43, 0.85, 1.32);
    strip(b, 'metal', x, 0.47, 17, 43, 0.9, 0.05);
    b.rod('steel', [x, grade(17) + 1.06, 17], [x, grade(43) + 1.06, 43], 0.05);
    for (const z of [17, 23.5, 30, 36.5, 43]) b.box('steel', x, grade(z) + 0.88, z, 0.07, 0.2, 0.07);
    for (const z of [10, 18, 30, 42, 55, 68]) {
      const y = grade(z);
      b.rod('metal', [x, y, z], [x, y + 2.83, z], 0.085, 0.052);
      b.lathe('light', x, z, y + 2.77, [[0.07, 0], [0.24, 0.15], [0.24, 0.33], [0.13, 0.46], [0, 0.49]], 8);
      strip(b, 'lampPool', x, 6.5, z - 3.25, z + 3.25, 0.027);
    }
    for (const z of [-7, 3, 12]) {
      const seat = 40 + side * 10.3;
      for (const dx of [-0.74, 0.74]) b.box('carved', seat + dx, 0.21, z, 0.24, 0.4, 0.58);
      b.box('goldLight', seat, 0.53, z, 1.4, 0.075, 0.46);
      b.box('porcelain', seat, 0.59, z, 2.24, 0.16, 0.8);
    }
    for (const start of side < 0 ? [18, 46, 61] : [18, 46]) {
      const bed = 40 + side * 8.5, end = start + (start === 18 ? 23 : 12);
      strip(b, 'carved', bed, 4.8, start, end, 0.22, 0.81);
      strip(b, 'leaf', bed, 4.48, start + 0.16, end - 0.16, 0.29, 0.09);
      for (let i = 0; i < 68; i++) {
        const u = bed + Math.sin(i * 19.4) * 1.92, z = start + 0.4 + (end - start - 0.8) * i / 68;
        const y = grade(z) + 0.39;
        b.quad(i % 5 ? 'honey' : 'rose', [u - 0.22, y, z], [u, y - 0.1, z], [u + 0.22, y, z], [u, y + 0.13, z]);
      }
      for (const z of [start + 2, end - 2]) {
        const h = 3.5 + Math.sin(z);
        b.lathe('leaf', bed, z, grade(z) + 0.28, [[0.38, 0], [0.83, 0.72], [0.64, h * 0.64], [0, h]], 9, 1, 0.24);
      }
    }
  }
}

export function draw(b, sign) {
  stacks(b);
  portico(b, sign);
  garden(b);
  // Bronze-edged marker beside the fork for the diagonal garden walk.
  const y = grade(73);
  b.box('carved', 31.6, y - 0.58, 73, 4.6, 1.22, 0.74);
  b.box('bronze', 31.6, y + 0.62, 73, 4.28, 1.22, 0.33);
  b.box('goldLight', 31.6, y + 1.85, 73.06, 3.97, 0.035, 0.14);
  sign(31.6, y + 1.23, 73.19, 4.11, 1.04, site.fa, site.name, '#183945', '#fff0bc');
}
