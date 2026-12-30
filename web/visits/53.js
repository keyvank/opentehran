// OSM scene.pack: 24-sided outer roof around (1714,5659), smaller drum at (1711,5660).
// https://commons.wikimedia.org/wiki/Category:Tehran_Southern_Bus_Terminal — photos 01–04, 08 and Tehran south terminal.jpg.
// The raised entrance and coach apron share one walkable grade here; stand positions and liveries are illustrative.
const { sin, cos, PI } = Math;
const step = PI / 12;
const radial = (t, r, y) => [r * sin(t), y, r * cos(t)];
const piers = (r, width) => Array.from({ length: 24 }, (_, i) => {
  const [x, , z] = radial((i - 0.5) * step, r, 0);
  return [x, z, width, width];
});
const coaches = [
  [-13.5, 58.2, -1, 'red', 'ivory'], [-9, 60.1, 1, 'ivory', 'azure'],
  [9, 59.4, 1, 'honey', 'cherry'], [13.5, 58.8, -1, 'white', 'trainBlue'],
];
const seats = [-11, -5, 5, 11].flatMap(x => [39, 43].map(z => [x, z, 1.52, 0.34]));

export const site = {
  name: 'South Bus Terminal', fa: 'پایانه مسافربری جنوب', kind: 'metro',
  x: 1714, z: 5659, angle: PI, arrival: [4.5, 81, 0.155], aim: [0, 52],
  caption: 'Payaneh Jonoub · Walk under the curled concrete eaves to the intercity waiting hall.',
  aliases: 'Tehran Southern Bus Terminal Terminal-e Jonub Jonoob Payaneh Jonub ترمینال جنوب پایانه جنوب تهران',
  lots: [[0, 0, 61, 64]],
  solids: [
    // Overlapping chords leave a complete walkable annulus around the ticket offices.
    ...Array.from({ length: 24 }, (_, i) => [0, 0, 34 * sin((i + 0.5) * PI / 48), 34 * cos((i + 0.5) * PI / 48)]),
    ...piers(51.5, 0.45), ...piers(35.6, 0.3), ...seats, ...coaches.map(([x, z]) => [x, z, 1.29, 6]),
    [0, 33.9, 4.4, 0.27],
    ...[-1, 1].flatMap(s => [[s * 4.23, 48.6, 2.1, 0.12], [s * 5, 61.5, 0.2, 6.5]]),
  ],
};

function rotunda(b) {
  // Each pair of round columns frames one glass curtain bay and a separate rolled-up lip.
  const lip = [[57, 10.8], [58.35, 11.04], [59.24, 11.65], [59.64, 12.35], [59.7, 13.8],
    [59.27, 13.8], [59, 12.25], [58.75, 11.87], [58.25, 11.54], [57, 11.24]];
  for (let i = 0; i < 24; i++) {
    const t = i * step, a = t - step / 2, c = t + step / 2;
    const span = (k, r, y, R, h, gap = 0) => b.quad(k, radial(a + gap, r, y), radial(c - gap, r, y),
      radial(c - gap, R, h), radial(a + gap, R, h), r * step / 3, Math.hypot(R - r, h - y) / 3);
    const [x, , z] = radial(a, 51.5, 0);
    b.rod('steel', [x, -0.3, z], [x, 10.85, z], 0.44, 0.48, 10);
    b.rod('metal', [x, 0.08, z], [x, 1.19, z], 0.46, 0.46, 10);
    span('carved', 32, 10.8, 57, 10.8);
    span('steel', 12, 11.24, 57, 11.24);
    span('metal', 57, 10.8, 57, 11.24);
    for (let j = 1; j < lip.length; j++)
      span(j >= 5 ? 'steel' : 'carved', ...lip[j - 1], ...lip[j], 0.006);
    for (const edge of [a + 0.006, c - 0.006]) for (let j = 0; j < 4; j++)
      b.quad('steel', ...[j, j + 1, 8 - j, 9 - j].map(k => radial(edge, ...lip[k])));

    span('glass', 49, 4.4, 49, 10.8);
    for (const h of [5.4, 7.3, 10.45]) span('steel', 49.05, h, 49.05, h + 0.075);
    const battens = i < 4 || i > 20 ? 10 : 5;
    for (let j = 0; j < battens; j++) {
      const u = a + j * step / battens;
      const r = 49 * cos(step / 2) / cos(u - t);
      b.rod('metal', radial(u, r, 4.4), radial(u, r, 10.8), 0.067, 0.067, 4);
    }
    // Lower boarding canopy with tension stays and warm linear lights.
    span('ivory', 48.8, 4.25, 54.5, 4.25);
    span('steel', 48.8, 4.65, 54.5, 4.65);
    span(i ? 'slate' : 'carved', 54.5, 4.25, 54.5, 4.65);
    span('goldLight', 53.8, 4.22, 53.93, 4.22, 0.022);
    b.rod('steel', radial(a, 51.5, 6.8), radial(a, 54.4, 4.6), 0.06, 0.06, 5);
    span('porcelain', 33, 0.145, 52.3, 0.145);
    span('pavers', 52.3, 0.145, 53.3, 0.145);
    span('stoneRose', 53.3, -0.2, 53.3, 0.145);
    span('porcelain', 34, -0.5, 34, 1.12);
    span('glass', 34, 1.12, 34, 2.9);
    span(['teal', 'cherry', 'trainBlue'][i % 3], 34, 2.9, 34, 3.94);
    span('ivory', 34, 3.94, 34, 10.85);
    span('slate', 34.05, 5.2, 34.05, 8.6);
    span('carved', 34, 4.12, 36, 4.12);
    span('steel', 36, 4.12, 36, 4.65);
    span('fluorescent', 35.6, 4.1, 35.72, 4.1, 0.025);
    b.rod('ivory', radial(a, 35.6, 0.1), radial(a, 35.6, 10.82), 0.29, 0.29, 8);
    b.rod('steel', radial(a, 35.6, 0.1), radial(a, 35.6, 1.6), 0.31, 0.31, 8);
    b.rod('steel', radial(a, 35.6, 10.6), radial(a, 49, 10.6), 0.17, 0.17, 4);
    b.rod('fluorescent', radial(t - 0.036, 42, 10.5), radial(t + 0.036, 42, 10.5), 0.085, 0.085, 4);
    if (i % 2 === 0) b.floor('lampPool', 42 * sin(t), 42 * cos(t), 13, 13, 0.2);
  }
  // Ribbed terracotta lantern, slightly offset from the perimeter in the map.
  b.lathe('stoneRose', 3, -1, 10.9, [[16.5, 0], [8, 8.4]], 24);
  for (let i = 0; i < 24; i++) {
    const p = (r, h) => [3 + r * cos(i * step), h, -1 + r * sin(i * step)];
    b.rod('brick', p(16.5, 10.9), p(8, 19.3), 0.07, 0.07, 4);
  }
  b.disc('slate', 3, -1, 19.26, 8, 8, 0.52, 24);
  b.disc('steel', 3, -1, 19.75, 8.55, 8.55, 1.85, 24);
  b.rod('metal', [3, 21.6, -1], [3, 27, -1], 0.12, 0.04);
}

function coach(b, x, z, dir, paint, trim) {
  const p = (u, h, v) => [x + dir * u, h, z + dir * v];
  const box = (k, u, h, v, w, H, d) => b.box(k, ...p(u, h, v), w, H, d);
  box('iron', 0, 0.25, 0, 2.22, 0.43, 11.6);
  box(paint, 0, 0.39, -0.14, 2.5, 1.59, 11.72);
  box('glass', 0, 1.98, -0.3, 2.48, 1.44, 11.34);
  box(paint, 0, 3.42, -0.22, 2.5, 0.16, 11.5);
  box('steel', 0, 3.58, -0.6, 1.87, 0.21, 4.4);
  box(paint, 0, 0.39, 5.84, 2.46, 0.8, 0.34);
  b.quad('glass', p(-1.23, 1.18, 6.02), p(1.23, 1.18, 6.02), p(1.2, 3.45, 5.51), p(-1.2, 3.45, 5.51));
  b.quad('slate', p(-1.2, 3, 5.63), p(1.2, 3, 5.63), p(1.2, 3.44, 5.54), p(-1.2, 3.44, 5.54));
  box('glass', -1.26, 0.44, 4.97, 0.028, 2.63, 1.02);
  box(paint, -1.28, 0.49, 4.97, 0.024, 0.77, 0.91);
  box('slate', 0, 0.69, 6.02, 1.18, 0.26, 0.05);
  box('lemon', 0, 0.47, 6.02, 0.48, 0.14, 0.04);
  box(trim, 0, 1.15, 6.03, 2.41, 0.09, 0.04);
  for (let i = 0; i < 4; i++) box('iron', 0, 1.44 + i * 0.12, -6.01, 1.9, 0.06, 0.03);
  for (const s of [-1, 1]) {
    const side = (h, v) => p(s * 1.255, h, v);
    b.quad('glass', side(1.18, 4.46), p(s * 1.23, 1.18, 6.02), p(s * 1.2, 3.45, 5.51), side(3.45, 4.46));
    b.rod(trim, p(s * 1.23, 1.16, 6.03), p(s * 1.21, 3.46, 5.52), 0.055, 0.068, 5);
    b.rod('iron', p(s * 0.14, 1.3, 6.025), p(s * 1.03, 1.56, 5.965), 0.024, 0.016, 4);
    box('goldLight', s * 1.02, 3.47, 5.54, 0.19, 0.055, 0.04);
    b.rod(paint, p(s * 1.18, 3.13, 5.53), p(s * 1.52, 3, 6.23), 0.065, 0.047, 5);
    box(trim, s * 1.52, 2.63, 6.23, 0.115, 0.42, 0.18);
    box('fluorescent', s * 0.91, 0.78, 6.028, 0.43, 0.14, 0.045);
    box('red', s * 1.08, 0.54, -6, 0.14, 0.72, 0.07);
    b.quad(trim, side(1.91, -5.95), side(1.99, -5.95), side(1.99, 4.46), side(1.22, 4.46));
    for (let j = 0; j < 7; j++) {
      const v = 4.41 - 1.49 * j;
      b.quad('bronze', side(2, v), side(2, v - 0.1), side(3.41, v - 0.32), side(3.41, v));
      b.quad('iron', side(2, v), side(2, v + 0.08), side(3.41, v + 0.08), side(3.41, v));
    }
    for (const v of [-1.6, 0, 1.6]) {
      box('metal', s * 1.255, 1.29, v, 0.026, 0.07, 0.24);
      b.quad('metal', side(0.39, v + 0.78), side(0.39, v + 0.8), side(1.34, v + 0.8), side(1.34, v + 0.78));
    }
    for (const v of [-3.43, 3.58]) {
      const hub = w => p(s * w, 0.55, v);
      b.rod('iron', hub(1), hub(1.32), 0.53, 0.53, 12);
      b.rod('iron', hub(1.32), hub(1.35), 0.53, 0.315, 12);
      b.rod('steel', hub(1.35), hub(1.39), 0.315, 0.092, 12);
      b.rod('metal', hub(1.39), hub(1.41), 0.092, 0.005, 8);
    }
    b.floor('white', x + s * 1.83, z, 0.09, 12.8, 0.044);
  }
}

export function draw(b, sign) {
  rotunda(b);
  for (const bus of coaches) coach(b, ...bus);
  // Granite parapets and tricolours frame the broad north walk.
  b.floor('pavers', 0, 60.8, 10.4, 16, 0.157, 2.8);
  for (let j = 0; j < 8; j++) b.floor('porcelain', 0, 54 + j * 2, 9.9, 0.44, 0.17, 2);
  for (let j = -4; j <= 4; j++) b.floor('white', j * 0.87, 72, 0.42, 6, 0.06);
  for (const s of [-1, 1]) {
    b.box('brick', s * 5, 0, 61.5, 0.33, 0.94, 13);
    b.box('porcelain', s * 5, 0.94, 61.5, 0.41, 0.07, 13.1);
    for (let j = 0; j < 5; j++) b.box('carved', s * 5, 0.4, 56.3 + j * 2.6, 0.35, 0.36, 2.17);
    b.box('clear', s * 4.23, 0.15, 48.6, 4.2, 3, 0.07);
    for (const x of [2.13, 3.53, 4.93, 6.33]) b.box('steel', s * x, 0.14, 48.6, 0.1, 3.16, 0.15);
    b.box('bronze', s * 4.23, 1.24, 48.6, 4.2, 0.09, 0.12);
  }
  for (const z of [59.5, 62.6, 65.7]) {
    b.rod('steel', [-5, 1, z], [-5, 10.2, z], 0.07, 0.036);
    const f = (u, v) => [-5 - u * 0.5, 10 - v * 0.42 - 0.04 * u, z + 0.16 * sin(2 * u)];
    for (const [j, k] of ['teal', 'white', 'red'].entries()) for (let i = 0; i < 4; i++)
      b.quad(k, f(i, j), f(i + 1, j), f(i + 1, j + 1), f(i, j + 1));
  }
  b.box('bronze', 0, 11.4, 59, 11.8, 2.24, 0.64);
  b.box('slate', 0, 3.14, 48.6, 12.9, 1.2, 0.34);
  sign(0, 12.52, 59.37, 11.65, 2.15, site.fa, site.name, '#ddd8c9', '#422e1e');
  sign(0, 3.72, 48.83, 8.3, 1.04, 'سالن انتظار و فروش بلیت', 'Waiting hall · Tickets', '#232d36', '#ffd391');
  sign(0, 3.42, 33.84, 7.95, 0.98, 'اصفهان  ·  شیراز  ·  یزد', 'Isfahan  ·  Shiraz  ·  Yazd', '#135957', '#fff8df');
  for (let j = -3; j <= 3; j++) b.box('steel', j * 1.4, 1.08, 33.74, 0.09, 1.83, 0.15);
  b.box('cast', 0, 1.06, 33.9, 8.8, 0.13, 0.54);
  // Enamel-faced concourse clock above the ticket windows.
  const dial = (i, r) => [r * sin(2 * i * step), 6.8 + r * cos(2 * i * step), 34.11];
  b.rod('bronze', [0, 6.8, 33.69], [0, 6.8, 34.04], 1.24, 1.24, 32);
  b.rod('bronze', [0, 6.8, 34.04], [0, 6.8, 34.06], 1.24, 1.13, 32);
  b.rod('fluorescent', [0, 6.8, 34.06], [0, 6.8, 34.07], 1.13, 0.01, 32);
  for (let i = 0; i < 12; i++) b.rod('iron', dial(i, 0.91), dial(i, 1.07), 0.037, 0.037, 4);
  b.rod('slate', dial(0, 0), dial(10.2, 0.57), 0.072, 0.046, 5);
  b.rod('slate', dial(0, 0), dial(2, 0.81), 0.051, 0.027, 5);
  for (const [x, z] of seats) {
    b.box('iron', x, 0.47, z, 3, 0.095, 0.21);
    b.box('steel', x, 1.07, z - 0.35, 2.97, 0.045, 0.06);
    for (const u of [-1, 1]) b.box('steel', x + u, 0.13, z, 0.12, 0.42, 0.53);
    for (let i = -2; i <= 2; i++) {
      const u = x + i * 0.6;
      b.box('cherry', u, 0.56, z, 0.56, 0.08, 0.49);
      b.quad('cherry', [u - 0.28, 0.62, z - 0.22], [u + 0.28, 0.62, z - 0.22],
        [u + 0.28, 1.14, z - 0.34], [u - 0.28, 1.14, z - 0.34]);
    }
  }
  for (const [x, z, k] of [[4, 43.5, 'plum'], [-5.8, 39.5, 'trainBlue']]) {
    b.box(k, x, 0.2, z, 0.47, 0.61, 0.29);
    for (const s of [-1, 1]) {
      b.box('steel', x + s * 0.1, 0.8, z, 0.026, 0.39, 0.026);
      b.box('iron', x + s * 0.15, 0.14, z, 0.046, 0.68, 0.31);
    }
    b.box('metal', x, 1.18, z, 0.25, 0.044, 0.042);
  }
}
