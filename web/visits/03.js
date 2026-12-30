// OpenTehran search: ایستگاه آتش نشانی ۱۰۱ حسن آباد (842,1450); scene.pack L-shaped hall.
// Entrance: https://commons.wikimedia.org/wiki/File:Fire_Station_of_Hassanabad_Square,_Tehran_1.jpg
// History: https://fa.wikipedia.org/wiki/سازمان_آتش‌نشانی_و_خدمات_ایمنی_شهرداری_تهران
// Station One moved here in 1311 SH. Yard, bays and period apparatus are interpretive.
const planes = [[-17.3, 46, 9], [-13, 23, 10], [-1, 32, 11], [1, 51, 13], [7, 57, 10]];

export const site = {
  name: 'Hasan Abad Fire Station No. 1', fa: 'ایستگاه آتش‌نشانی شماره یک حسن‌آباد',
  kind: 'landmark', tour: 'History', x: 842, z: 1450, angle: -1.426,
  arrival: [-9, 73, 0.145], aim: [-10, 60],
  caption: 'Look through the striped gateway for a brass-trimmed pumper and a turntable ladder.',
  aliases: 'Hasanabad Hassanabad Fire Brigade Etefaiyeh اطفائیه بلدیه ایستگاه آتش نشانی ۱۰۱ حسن آباد',
  lots: [[-2, 0, 10, 19]],
  solids: [[-1.6, 0.8, 4.95, 17.5], [-9, -14, 2.6, 2.7],
    [-17.8, 55.4, 1.85, 1.8], [-19, 60, 3.65, 0.25], [3.4, 60, 8.05, 0.25],
    [-13.1, 53.1, 1.2, 3.13], [-6.9, 51.3, 1.2, 3.13], [-15.47, 56.9, 0.26, 0.24],
    [-16.44, 61.6, 0.4, 0.4], [-3.56, 61.6, 0.4, 0.4], ...planes.map(([x, z]) => [x, z, 1.1, 1.1])],
};

// Two generations of appliances, both facing out. Keep a walk between their running boards.
function engine(b, x, z, ladder) {
  const paint = ladder ? 'red' : 'cherry', trim = ladder ? 'steel' : 'honey';
  const box = (k, u, y, v, w, h, d) => b.box(k, x + u, y, z + v, w, h, d);
  const p = (u, y, v) => [x + u, y, z + v];
  const pipe = (k, a, c, r, end = r, n = 7) => b.rod(k, p(...a), p(...c), r, end, n);
  box('iron', 0, 0.66, 0, 1.42, 0.25, 5.85);
  box(paint, 0, 0.88, -1.59, 1.91, ladder ? 0.88 : 0.38, 2.75);
  box(paint, 0, 0.86, 0.57, 1.93, 0.8, 1.56);
  box(paint, 0, 0.88, 2.11, 1.25, 0.73, 1.57);
  b.ball(paint, x, 1.58, z + 2.07, 0.63, 0.17, 0.89, 14);
  box(trim, 0, 0.79, 2.92, 1.15, 0.91, 0.09);
  box('slate', 0, 0.85, 2.98, 1.02, 0.79, 0.05);
  for (let i = -5; i <= 5; i++) box(trim, i * 0.087, 0.86, 3.01, 0.023, 0.77, 0.025);
  box('steel', 0, 0.59, 3.035, 2.25, 0.17, 0.17);
  box('iron', 0, 0.56, 3.13, 0.54, 0.17, 0.028);
  box(trim, 0, 1.23, 2.56, 1.82, 0.06, 0.065);
  for (const s of [-1, 1]) {
    box('metal', s * 0.98, 0.55, 0, 0.45, 0.1, 2.85);
    box(trim, s * 1.2, 0.57, 0, 0.03, 0.05, 2.85);
    box(trim, s * 0.97, 1.51, 0.57, 0.025, 0.046, 1.56);
    pipe(trim, [s * 0.91, 1.26, 2.49], [s * 0.91, 1.26, 2.77], 0.09, 0.18, 12);
    b.ball('light', x + s * 0.91, 1.26, z + 2.77, 0.166, 0.166, 0.055);
    for (const v of [-1.97, 2.03]) {
      // Rolled mudguards, tyres with inset rims and painted hubs.
      const axle = u => [s * u, 0.61, v];
      pipe('iron', axle(0.73), axle(1.11), 0.505, 0.505, 16);
      pipe('iron', axle(1.11), axle(1.14), 0.505, 0.318, 16);
      pipe(trim, axle(1.14), axle(1.155), 0.318, 0.265, 16);
      pipe(paint, axle(1.155), axle(1.17), 0.265, 0.12, 16);
      pipe('steel', axle(1.17), axle(1.21), 0.12, 0, 10);
      const arch = (i, u, r) => p(u * s, 0.61 + r * Math.sin(i * Math.PI / 12),
        v + r * Math.cos(i * Math.PI / 12));
      for (let i = 0; i < 12; i++) {
        const a = arch(i, 1.2, 0.62), c = arch(i + 1, 1.2, 0.62);
        b.quad(paint, a, c, arch(i + 1, 0.59, 0.62), arch(i, 0.59, 0.62));
        b.quad('iron', a, c, arch(i + 1, 1.2, 0.55), arch(i, 1.2, 0.55));
      }
    }
    box(trim, s * 0.48, 1.61, 1.33, 0.95, 0.06, 0.07);
    box(trim, s * 0.91, 1.65, 1.33, 0.065, 0.79, 0.07);
    pipe(trim, [s * 0.91, 2, 1.3], [s * 1.22, 2.22, 1.3], 0.022);
    box('glass', s * 1.22, 2.16, 1.3, 0.13, 0.23, 0.08);
  }
  box(ladder ? 'glass' : 'clear', 0, 1.66, 1.33, 1.78, 0.74, 0.034);
  box(trim, 0, 1.65, 1.36, 0.05, 0.78, 0.05);
  box(trim, 0, 2.39, 1.33, 1.91, 0.06, 0.08);
  if (ladder) {
    box('glass', 0, 1.65, 0.52, 1.85, 0.79, 1.57);
    box('red', 0, 1.64, -0.2, 1.94, 0.84, 0.22);
    box('ivory', 0, 2.44, 0.54, 2.02, 0.16, 1.77);
    for (const s of [-1, 1]) {
      b.ball('red', x + s * 0.76, 2.67, z + 1.16, 0.113, 0.155, 0.113, 8);
      for (let i = 0; i < 3; i++) box('steel', s * 0.96, 1.29, -2.46 + i * 0.89, 0.04, 0.38, 0.81);
    }
    b.disc('iron', x, z - 1.95, 1.76, 0.87, 0.87, 0.25, 14);
    b.disc('red', x, z - 1.95, 2.01, 0.7, 0.7, 0.28, 14);
    const rail = (s, i, h = 0) => [s * 0.47, 2.08 + i * 0.16 + h, -2.7 + i * 0.37];
    for (const s of [-1, 1]) {
      pipe('red', [s * 0.47, 1.74, -1.84], rail(s, 6), 0.069);
      for (const h of [0, 0.32]) pipe('steel', rail(s, 0, h), rail(s, 17, h), 0.048);
      for (let i = 0; i < 17; i++)
        pipe('ivory', rail(s, i, i % 2 * 0.32), rail(s, i + 1, (1 - i % 2) * 0.32), 0.025);
    }
    for (let i = 0; i <= 17; i++) pipe('steel', rail(-1, i), rail(1, i), 0.03);
  } else {
    box('umber', 0, 1.64, -0.04, 1.74, 0.48, 0.21);
    pipe('iron', [0.48, 1.6, 1.14], [0.48, 1.86, 0.81], 0.034);
    b.ring('iron', x + 0.48, z + 0.81, 1.86, 0.24, 0.24, 0.037, 14);
    box('bronze', -0.83, 1.55, 1.44, 0.18, 0.08, 0.42);
    b.lathe('honey', x - 0.83, z + 1.54, 1.6, [[0.08, 0], [0.055, 0.33],
      [0.17, 0.36], [0.105, 0.52], [0.05, 0.55], [0, 0.65]], 12);
    // Linen delivery hose on a crosswise reel, with brass drum flanges.
    for (let i = -7; i <= 7; i++) {
      const u = i * 0.099;
      pipe(i % 2 ? 'ivory' : 'stoneRose', [u - 0.05, 1.83, -1.81], [u + 0.05, 1.83, -1.81], 0.56, 0.56, 14);
    }
    for (const s of [-1, 1]) {
      const drum = u => [s * u, 1.83, -1.81];
      pipe(trim, drum(0.74), drum(0.8), 0.62, 0.62, 16);
      pipe(paint, drum(0.8), drum(0.84), 0.62, 0.12, 16);
      pipe(trim, drum(0.84), drum(1.05), 0.12, 0, 10);
      pipe('bronze', [s * 0.88, 1.21, -1.81], drum(0.88), 0.07);
      pipe(trim, [s * 0.98, 1.45, -2.89], [s * 0.98, 1.45, -0.34], 0.038);
      for (const v of [-2.89, -0.34]) box(trim, s * 0.98, 1, v, 0.065, 0.46, 0.065);
    }
  }
}

function hall(b) {
  b.box('stoneRose', -1.6, -0.6, 0.8, 9.6, 8.5, 35);
  b.box('brick', -9, -0.6, -14, 5.2, 8.5, 5.4);
  for (const [k, h, t] of [['brick', 4.45, 0.42], ['ivory', 4.87, 0.14], ['slate', 7.9, 0.24]])
    b.box(k, -1.6, h, 0.8, 9.94, t, 35.4);
  // Long south elevation and shorter east return looking down the approach.
  for (let i = 0; i < 8; i++) {
    const side = i < 6, x = side ? -6.4 : -3.95 + 4.7 * (i - 6), z = side ? -8.7 + i * 4.88 : 18.3;
    const bay = (k, u, y, d, w, h) => b.box(k, x - (side ? d : u), y, z + (side ? u : d),
      side ? 0.09 : w, h, side ? w : 0.09);
    bay('teal', 0, 0, 0.03, 4.04, 4.43);
    bay('glass', 0, 2.42, 0.09, 3.94, 1.68);
    bay('glass', 0, 5.33, 0.03, 3.94, 1.91);
    for (const u of [-1, 0, 1]) {
      bay('steel', u, 0, 0.15, 0.075, 4.44);
      bay('ivory', u, 5.33, 0.12, 0.074, 1.91);
    }
    bay('carved', 0, 5.2, 0.15, 4.12, 0.13);
    bay('goldLight', 0, 4.66, 0.22, 1.16, 0.085);
  }
}

export function draw(b, sign) {
  hall(b);
  b.floor('pavers', -10, 3.5, 7.6, 29, 0.1, 3);
  b.floor('pavers', -5, 29, 18.4, 22, 0.1, 3);
  // Short paving panels follow the sloping apron under the wheels.
  for (let x = -17.5; x < 10; x += 5) for (let z = 42; z < 72; z += 4)
    b.floor('pavers', x, z, 5, 4, 0.1, 4);
  for (const x of [-14.45, -11.75, -8.25, -5.55])
    b.floor('ivory', x, 51.5, 0.085, 10.6, 0.136);
  b.floor('iron', -10, 59.55, 10.8, 0.28, 0.13);
  for (let i = 0; i < 80; i++) b.floor('metal', -15.36 + i * 0.135, 59.55, 0.056, 0.27, 0.14);
  engine(b, -13.1, 53.1, false);
  engine(b, -6.9, 51.3, true);

  // Glazed gatehouse and the raised red-white barrier arm on the left.
  b.box('carved', -17.8, -0.4, 55.4, 3.7, 1.64, 3.6);
  b.box('glass', -17.8, 1.24, 55.4, 3.56, 1.62, 3.46);
  for (let i = -2; i <= 2; i++) {
    b.box('ivory', -17.8 + i * 0.9, 1.24, 57.16, 0.08, 1.62, 0.09);
    b.box('ivory', -15.98, 1.24, 55.4 + i * 0.88, 0.09, 1.62, 0.08);
  }
  b.box('brick', -17.8, 2.86, 55.4, 4.16, 0.3, 4.08);
  b.box('slate', -17.8, 3.16, 55.4, 4.33, 0.1, 4.22);
  b.box('honey', -15.47, 0, 56.9, 0.46, 1.2, 0.48);
  for (let i = 0; i < 11; i++) b.box(i % 2 ? 'white' : 'red', -15.2, 1 + i * 0.4, 56.9, 0.1, 0.4, 0.11);
  sign(-17.8, 0.72, 57.25, 3.1, 0.8, 'اطفائیه بلدیه • ۱۳۱۱', 'Municipal Fire Brigade', '#205264', '#ffe8af');

  // Pale masonry plinth, alternating painted railings and the broad, gold-edged header.
  for (const [x, w] of [[-19.1, 7.2], [3.45, 16]]) {
    b.box('carved', x, -0.4, 60, w, 1.62, 0.38);
    b.box('stoneRose', x, 1.22, 60, w, 0.11, 0.47);
    b.box('red', x, 2.77, 60, w, 0.1, 0.13);
    const bars = Math.round(w / 0.32);
    for (let i = 0; i <= bars; i++)
      b.box(['white', 'red', 'honey'][i % 3], x - w / 2 + i * w / bars, 1.3, 60, 0.058, 1.5, 0.068);
  }
  for (const x of [-15.5, -4.5]) {
    b.box('white', x, 0, 60, 0.25, 7.42, 0.26);
    for (let j = 0; j < 7; j++) b.box(j % 2 ? 'lemon' : 'red', x, j * 0.41, 60, 0.27, 0.41, 0.28);
    b.box('fluorescent', x, 4.92, 60.15, 0.27, 0.18, 0.17);
    b.floor('lampPool', x, 60, 9, 10, 0.14);
    const u = x < -10 ? x - 0.94 : x + 0.94;
    b.lathe('stoneRose', u, 61.6, 0.1, [[0.31, 0], [0.43, 0.53], [0.46, 0.59], [0, 0.59]], 8);
    b.tree(u, 61.6, 1.56, 'cypress', 0.66);
  }
  b.box('bronze', -10, 5.08, 60, 11.46, 2.54, 0.38);
  b.floor('carved', -10, 60, 11.46, 0.38, 5.08);
  b.box('honey', -10, 5.13, 60.21, 11.36, 2.44, 0.06);
  sign(-10, 6.35, 60.27, 11.23, 2.3, 'آتش‌نشانی تهران • ایستگاه شماره یک',
    'HASAN ABAD  •  FIRE STATION No. 1', '#fff8e6', '#402a23');
  b.rod('metal', [-10, 7.55, 60], [-10, 8.06, 61.12], 0.068);
  b.ball('steel', -10, 8.05, 61.17, 0.25, 0.13, 0.4);
  b.ball('light', -10, 7.97, 61.17, 0.21, 0.08, 0.32);
  b.box('cherry', -0.36, 2.55, 60.1, 7.9, 2.22, 0.22);
  sign(-1.26, 3.66, 60.26, 5.94, 2.06, 'در صورت آتش‌سوزی با ۱۲۵ تماس بگیرید',
    'FIRE EMERGENCY  •  125', '#ac2020', '#fff5cd');
  b.ball('honey', 2.63, 3.63, 60.26, 0.59, 0.64, 0.15);
  b.box('ivory', 2.63, 3.44, 60.42, 1.45, 0.12, 0.09);
  b.box('slate', 2.63, 3.23, 60.38, 0.89, 0.21, 0.1);
  b.ball('red', 2.63, 3.87, 60.42, 0.18, 0.23, 0.045, 8);
  for (const [x, z, h] of planes) {
    b.disc('carved', x, z, 0, 1.31, 1.31, 0.37, 12);
    b.disc('leaf', x, z, 0.37, 1.19, 1.19, 0.07, 12);
    b.tree(x, z, h, 'plane', 0.42);
  }
}
