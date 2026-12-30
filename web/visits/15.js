// OpenTehran OSM: Farhang Movie Theater (3249,-8472); centre and bearing from its 23 × 43 m scene.pack outline.
// https://fcf.ir/fa/cinema-farhang — Silver City history; sardar-farhang and gallery 01–02 show the entrance.
// https://commons.wikimedia.org/wiki/File:Farhang.jpg — filmstrip lobby floor. Depths, roof and showbills imagined.
const doors = -2.75;
const shrubs = [-10.45, 0.6, 10.15];
export const site = {
  name: 'Cinema Farhang', fa: 'سینما فرهنگ', kind: 'cinema', tour: 'Arts',
  x: 3245, z: -8469, angle: -1.639, level: true,
  arrival: [4.8, 52.8, 0.135], aim: [0, 21.4],
  caption: 'Once called Silver City, this Shariati cinema housed the Fajr Film Festival office upstairs.',
  aliases: 'Farhang Cinema Farhang Movie Theater Silver City Shariati Gholhak سینما سیلورسیتی شریعتی قلهک',
  lots: [[0, 2.6, 11.7, 24.5]],
  solids: [[0, -4.75, 11.5, 16.75], [-8.35, 16.7, 3.15, 4.7], [5.6, 16.7, 5.9, 4.7],
    [-4.47, 20.45, 0.78, 0.77], [-1.03, 20.45, 0.78, 0.77], [-1, 17.1, 0.76, 1.15],
    [-4.47, 15.6, 0.63, 0.55], ...shrubs.map(x => [x, 24.5, 0.44, 0.44])],
};

// Flat inks laid in layers on the raked hoardings. Coordinates in metres above the bottom rail.
function print(b, x, y, z, rake = 0) {
  const ink = (key, layer, ...points) => b.quad(key,
    ...points.map(([u, v]) => [x + u, y + v, z + v * rake + layer * 0.009]));
  const rect = (key, l, a, h, c, t) => ink(key, l, [a, h], [c, h], [c, t], [a, t]);
  function oval(key, l, u, v, w, h) {
    const p = i => [u + w * Math.cos(i * Math.PI / 12), v + h * Math.sin(i * Math.PI / 12)];
    for (let i = 0; i < 24; i += 2) ink(key, l, [u, v], p(i), p(i + 1), p(i + 2));
  }
  return { ink, rect, oval };
}

function poster(b, x, i) {
  for (const edge of [x - 2.39, x + 2.39])
    b.quad('iron', [edge, 2.85, 21.2], [edge, 2.85, 21.38], [edge, 5.15, 21.85], [edge, 5.15, 21.2]);
  const { ink, rect, oval } = print(b, x, 2.85, 21.38, 0.205);
  rect('steel', 0, -2.39, 0, 2.39, 2.3);
  rect(['plum', 'cherry', 'teal', 'cobalt'][i], 1, -2.34, 0.04, 2.34, 2.26);
  const side = i < 2 ? 1 : -1;
  oval(i % 2 ? 'honey' : 'ivory', 2, side, 1.35, 0.8, 0.8);
  if (i % 2) {
    // Noirs: a cut-paper silhouette against the searchlight.
    ink('orange', 3, [-2.32, 0.15], [-2.32, 1.12], [2.31, 2.18], [2.31, 2.22]);
    oval('iron', 4, side, 1.15, 0.42, 0.59);
    ink('slate', 5, [side - 1.16, 0.05], [side + 1.1, 0.05], [side + 0.25, 0.86], [side - 0.3, 0.77]);
    ink('iron', 6, [side - 0.5, 1.36], [side + 0.5, 1.47], [side + 0.28, 1.97], [side - 0.41, 1.87]);
    ink('slate', 7, [side - 0.8, 1.29], [side + 0.81, 1.48], [side + 0.74, 1.55], [side - 0.75, 1.38]);
    ink('ivory', 7, [side, 0.19], [side + 0.18, 0.65], [side, 0.57], [side - 0.15, 0.71]);
  } else {
    ink('rose', 3, [-2.34, 0.05], [2.34, 0.05], [2.34, 1.45], [-2.34, 0.61]);
    ink('slate', 4, [-2.34, 0.05], [2.34, 0.05], [2.34, 0.4], [-2.34, 1.22]);
    for (let j = 0; j < 5; j++) {
      const u = -side * (0.65 + 0.31 * j);
      oval('iron', 5, u, 0.95, 0.14, 0.92 - 0.11 * j);
    }
  }
  for (let j = 0; j < 4; j++) rect('ivory', 8, -side - 0.54, 0.22 + j * 0.09, -side + 0.49 - j * 0.14, 0.25 + j * 0.09);
  b.box('metal', x, 5.14, 21.59, 4.85, 0.08, 0.74);
  b.box('metal', x, 2.81, 21.29, 4.85, 0.07, 0.26);
  b.floor('fluorescent', x, 21.3, 3.54, 0.06, 2.8);
}

function marquee(b, sign) {
  // The wide street screen: moonlit Alborz, Milad's observation pod and city lights.
  b.box('iron', -3.3, 6, 21.92, 14.5, 6.1, 1.38);
  b.floor('metal', -3.3, 21.92, 14.5, 1.38, 6);
  const { ink, rect, oval } = print(b, -3.3, 6.16, 22.63);
  rect('cobalt', 0, -7.08, 0, 7.08, 5.78);
  oval('goldLight', 1, -3.45, 3.14, 1.93, 1.93);
  const peaks = [1.9, 3.28, 2.56, 1.8, 2.48, 1.44, 1.15, 1.67, 1.23];
  for (let j = 0; j < 8; j++) {
    const x = -7.08 + j * 1.77;
    ink('enamelBlue', 2, [x, 0], [x + 1.77, 0], [x + 1.77, peaks[j + 1]], [x, peaks[j]]);
  }
  for (let i = 0; i < 38; i++) {
    const x = -7.08 + i * 0.372, top = 0.58 + (i * 13 % 19) * 0.063;
    rect('slate', 3, x, 0, x + 0.372, top);
    for (let y = top - 0.19; y > 0.15; y -= 0.3)
      rect(i % 3 ? 'goldLight' : 'jade', 4, x + 0.09, y, x + 0.24, y + 0.07);
  }
  ink('iron', 5, [-3.88, 0], [-3.04, 0], [-3.38, 3.58], [-3.59, 3.58]);
  rect('iron', 5, -3.52, 3.5, -3.45, 5.47);
  oval('iron', 6, -3.48, 3.61, 0.62, 0.34);
  rect('light', 7, -4.03, 3.64, -2.93, 3.71);
  sign(0.23, 9.83, 22.74, 6.3, 2.65, 'شب‌های تهران', 'TEHRAN NIGHTS', '#122659', '#ffedca');

  // Farhang's projecting peach brow with a split crimson soffit and five raised silver stars.
  const cx = 7.55;
  const arc = (u, z, lift = 0) => [cx + u, 8.53 - 0.065 * u * u + lift, z];
  const lip = u => 22.56 - 0.036 * u * u;
  const crown = u => [cx + u, 12.56, lip(u)];
  for (let i = -8; i < 8; i++) {
    const a = i * 0.38, c = a + 0.38;
    b.quad('stoneRose', arc(a, lip(a)), arc(c, lip(c)), crown(c), crown(a));
    b.quad('carved', crown(a), crown(c), [cx + c, 12.56, 21.55], [cx + a, 12.56, 21.55]);
    b.quad('cherry', arc(a, 21.45), arc(c, 21.45), arc(c, lip(c)), arc(a, lip(a)));
    b.quad('red', arc(a, 21.52, -0.02), arc(c, 21.52, -0.02), arc(c, lip(c) - 0.11, -0.02), arc(a, lip(a) - 0.11, -0.02));
  }
  for (const x of [cx - 3.04, cx + 3.04]) b.box('stoneRose', x, 7.88, 21.86, 0.12, 4.68, 0.78);
  b.box('brick', cx, 8.41, 22, 0.11, 0.12, 1.1);
  sign(cx, 6.91, 21.57, 7.16, 1.88, site.fa, 'CINEMA FARHANG', '#eee3cd', '#252832');
  for (let j = -2; j <= 2; j++) for (const r of [0.36, 0.295]) {
    const p = i => [cx + 1.05 * j + r * Math.sin(i * Math.PI / 5) * (i % 2 ? 0.45 : 1),
      5.59 + r * Math.cos(i * Math.PI / 5) * (i % 2 ? 0.45 : 1), 21.96 - r];
    for (let i = 0; i < 10; i += 2) b.quad(r > 0.3 ? 'iron' : 'fluorescent',
      [cx + 1.05 * j, 5.59, 21.96 - r], p(i + 1), p(i), p(i - 1));
  }
}

function foyer(b) {
  b.box('porcelain', doors, -2, 16.85, 5.5, 2.29, 9.7);
  b.floor('ivory', doors, 16.41, 5.4, 8.8, 2.82);
  for (const s of [-1, 1]) {
    const x = doors + 1.73 * s;
    b.floor('iron', x, 16.5, 0.6, 8.7, 0.298);
    for (let j = 0; j < 13; j++) b.floor('ivory', x, 12.6 + j * 0.64, 0.32, 0.34, 0.302);
    b.floor('goldLight', doors + s * 1.19, 16.6, 0.14, 7.4, 2.806);
    b.box('cherry', doors + 0.57 * s, 0.3, 12.09, 1.12, 2.32, 0.16);
    b.box('bronze', doors + 0.12 * s, 1.07, 12.23, 0.045, 0.6, 0.09);
    b.ball('goldLight', doors + 1.54 * s, 2, 12.17, 0.11, 0.24, 0.09);
  }
  // Fluted ticket desk inside the glass.
  b.lathe('ivory', -0.98, 17.1, 0.29, [[0.66, 0], [0.66, 0.96]], 36, 1.57, 0.055);
  for (const y of [0.32, 0.9, 1.24]) b.disc('earth', -0.98, 17.1, y, 0.72, 1.12, 0.07, 24);
  b.box('iron', -1.11, 1.3, 17.57, 0.55, 0.36, 0.09);
  b.box('glass', -1.11, 1.35, 17.63, 0.46, 0.27, 0.05);

  // A miniature of the cinema's memorabilia display: two perforated reels and a brass lens.
  const cx = -4.47;
  b.box('umber', cx, 0.29, 15.6, 1.23, 0.095, 1.07);
  for (const [x, z] of [[-0.46, 0.32], [0.46, 0.32], [0, -0.37]])
    b.rod('bronze', [cx + x, 0.38, 15.6 + z], [cx, 1.32, 15.6], 0.028, 0.044);
  b.box('iron', cx, 1.3, 15.6, 0.64, 0.44, 0.32);
  b.rod('bronze', [cx + 0.29, 1.5, 15.6], [cx + 0.54, 1.5, 15.6], 0.08, 0.14);
  b.ball('glass', cx + 0.54, 1.5, 15.6, 0.025, 0.132, 0.132);
  for (const x of [cx - 0.23, cx + 0.23]) {
    b.ball('steel', x, 1.9, 15.6, 0.215, 0.215, 0.066, 16);
    for (let i = 0; i < 5; i++)
      b.ball('iron', x + 0.13 * Math.cos(i * 1.257), 1.9 + 0.13 * Math.sin(i * 1.257), 15.657, 0.05, 0.05, 0.014, 6);
  }
  b.floor('fluorescent', cx, 15.6, 0.92, 0.19, 2.81);
  b.floor('lampPool', doors, 19, 5, 5, 0.31);

  // Sliding halves parked open on the elliptical track.
  const arc = i => [doors + 2.46 * Math.sin(i * Math.PI / 16), 19.9 + 1.35 * Math.cos(i * Math.PI / 16)];
  for (let i = -8; i < 8; i++) {
    const a = arc(i), c = arc(i + 1);
    b.wall('steel', a, c, 2.62, 0.21);
    if (i >= -2 && i < 2) continue;
    b.wall('clear', a, c, 0.36, 2.26);
    b.wall('steel', a, c, 0.29, 0.07);
    if (i % 2 === 0 && i !== 2) b.box('steel', a[0], 0.29, a[1], 0.055, 2.42, 0.055);
  }
  for (const i of [-2, 2]) {
    const [x, z] = arc(i);
    b.box('steel', x, 0.29, z, 0.065, 2.4, 0.07);
    b.rod('bronze', [x, 0.84, z + 0.075], [x, 1.7, z + 0.075], 0.03);
  }
}

export function draw(b, sign) {
  b.box('carved', 0, -3, -4.75, 23, 16, 33.5);
  b.box('iron', 0, 2.82, 16.63, 23, 2.36, 9.26);
  b.box('ivory', 0, 5.18, 16.75, 23, 7.26, 9.5);
  b.box('steel', 0, 12.44, 16.72, 23.16, 0.13, 9.74);
  b.box('metal', 0, 13, -4.75, 23.14, 0.17, 33.63);
  for (const s of [-1, 1]) {
    b.box('stoneRose', 11.45 * s, -2, -4.75, 0.2, 15, 33.5);
    for (let i = 0; i < 8; i++) b.box('carved', 11.56 * s, -2, -20.6 + i * 4.5, 0.18, 14.94, 0.45);
  }
  b.box('pavers', -8.37, -2, 16.25, 6.26, 4.91, 8.5);
  b.box('pavers', 5.62, -2, 16.25, 11.76, 4.91, 8.5);
  b.floor('iron', 0, 21, 23, 1.04, 2.835);
  for (const x of [-11.1, -5.5, 0, 5.5, 11.1]) {
    b.box('metal', x, -2, 20.68, 0.8, 7.2, 1.32);
    b.wall('pavers', [x - 0.384, 21.35], [x + 0.384, 21.35], -0.5, 5.68, 0.25, 1);
    b.box('iron', x, 2.72, 20.77, 0.82, 0.105, 1.22);
  }
  for (const [i, x] of [-8.25, doors, 2.75, 8.25].entries()) {
    poster(b, x, i);
    if (x === doors) continue;
    b.box('iron', x, 0.92, 20.6, 4.67, 1.88, 0.21);
    b.box('glass', x, 1, 20.73, 4.56, 1.68, 0.07);
    b.box('steel', x, 0.96, 20.91, 4.67, 0.08, 0.63);
    for (const u of [-1.13, 0, 1.13]) b.box('steel', x + u, 1, 20.8, 0.048, 1.69, 0.07);
    if (i === 0) for (let j = 0; j < 14; j++) for (const s of [-1, 1])
      b.rod('iron', [x - 2.08 + j * 0.32 + s * 0.17, 1, 20.87], [x - 2.08 + j * 0.32 - s * 0.17, 2.68, 20.87], 0.018, 0.018, 4);
  }
  sign(2.75, 2.31, 20.9, 2.55, 0.65, 'گیشه', 'TICKETS', '#23303d', '#fff1cb');
  marquee(b, sign);
  foyer(b);

  // A lip above Shariati's sloping pavement, with a clear path to the vestibule.
  const foot = (x, z, y = 0) => [x, 0.26 + 0.027 * x + 0.01 * (z - 22) + y, z];
  for (const [z, end, key] of [[20.5, 22.3, 'pavers'], [22.3, 22.49, 'brick'], [22.49, 24.05, 'pavers'],
    [24.05, 24.34, 'porcelain'], [24.34, 25.25, 'pavers']])
    b.quad(key, foot(-11.5, end), foot(11.5, end), foot(11.5, z), foot(-11.5, z), 8, (end - z) / 3);
  b.quad('metal', foot(-11.5, 25.25, -0.24), foot(11.5, 25.25, -0.24), foot(11.5, 25.25), foot(-11.5, 25.25));
  for (const x of shrubs) {
    const [, y] = foot(x, 24.5);
    b.box('carved', x, y - 0.26, 24.5, 0.88, 0.43, 0.88);
    b.box('earth', x, y + 0.16, 24.5, 0.75, 0.04, 0.75);
    b.tree(x, 24.5, 1.66, 'plane', y + 0.2);
  }
}
