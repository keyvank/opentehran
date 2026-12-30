// Maryam Banaei's street, roof and sarbineh photos: https://www.karnaval.ir/things-to-do/navab-bath-house-tehran
// Roof cluster (~35.67988, 51.43643): https://www.google.com/maps/@35.67988,51.43643,107m/data=!3m1!1e3
// West gate on Navab, just north of Nikpour (scene.pack). Approximate vault plan;
// the sunken dressing hall is brought up to walking level, with the stair lights retained.
const walls = [
  [-7.5, -2.65, 6.5, 11.35], [4.5, -9.5, 5.5, 4.5], [9.5, 0, 0.5, 5],
  [2.75, 6.85, 3.75, 1.85], [5.975, 11.25, 0.525, 2.55], [9.35, 9.4, 0.65, 4.4],
];
const seats = [[4, -4.57, 2, 0.43], [-0.57, 0, 0.43, 2], [8.57, 0, 0.43, 2]];

export const site = {
  name: 'Navab Bathhouse', fa: 'حمام نواب', kind: 'landmark',
  x: 3297, z: 2232, angle: Math.PI / 2,
  arrival: [8.5, 19.7, 0.19], aim: [7.15, 14.2],
  caption: 'Oudlajan · A tiled dressing hall under glass-studded brick domes',
  aliases: 'Navvab Bath Hamam Hammam Garmabeh Navab Beyk Damghani Qeysar حمام تاریخی نواب گرمابه نواب عودلاجان قیصر',
  lots: [[-2, 0, 12.3, 14.8]],
  solids: [
    ...walls, ...seats, [4, 0, 1.14, 1.14], [-4.275, 10.95, 9.725, 2.25],
    [6.11, 14.22, 0.66, 0.48], [9.09, 14.22, 0.66, 0.48],
    ...Array.from({ length: 8 }, (_, i) => [...pier(i), 0.24, 0.24]),
  ],
};

function pier(i) {
  const a = (i + 0.5) * Math.PI / 4;
  return [4 + 4.5 * Math.cos(a), 4.5 * Math.sin(a)];
}

export function draw(b, sign) {
  const box = (...args) => b.box(...args);
  const { PI, cos, sin, abs } = Math;
  const gate = 7.6;
  // The old bazaar shops share a stone fascia. Part-drawn corrugated shutters,
  // steel kickplates and a sagging pair of supply cables continue up the lane.
  box('porcelain', -4.275, -0.5, 10.85, 19.45, 4.72, 4.3);
  box('carved', -4.275, 4.22, 10.9, 19.45, 0.13, 4.5);
  for (let i = 0; i < 4; i++) {
    const x = 3.02 - 4.86 * i, h = [2.25, 2.67, 1.99, 0.22][i];
    box('patina', x, 0.14, 13.02, 4.16, 3.43, 0.11);
    box('slate', x, 0.24, 13.09, 3.98, 3.2, 0.06);
    box('steel', x, 0.21, 13.15, 4, 0.67, 0.05);
    for (let j = -2; j <= 2; j++) box('metal', x + j * 0.99, 0.19, 13.19, 0.058, h, 0.05);
    box('metal', x, h, 13.19, 4.03, 3.5 - h, 0.07);
    for (let y = h; y < 3.47; y += 0.105) b.wall('steel', [x - 2, 13.24], [x + 2, 13.24], y, 0.072);
  }
  for (const y of [3.77, 3.85]) {
    const cable = t => [5.48 - 19.4 * t, y + 0.17 * cos(4 * PI * t), 13.25];
    for (let i = 0; i < 20; i++) b.rod('iron', cable(i / 20), cable((i + 1) / 20), 0.018, 0.018, 4);
  }

  // Flat-headed portal, four receding brick orders and an open timber door.
  const bond = (x, y, w, rows) => {
    for (let j = 0; j < rows; j++) for (let k = -1; k * 0.31 < w; k++) {
      const u = k * 0.31 + (j % 2) * 0.155;
      const a = Math.max(0, u), c = Math.min(w, u + 0.298);
      if (c > a) b.wall((j * 3 + k) % 9 ? 'stoneRose' : 'bronze',
        [x + a, 14.715], [x + c, 14.715], y + j * 0.1, 0.088);
    }
  };
  for (const s of [-1, 1]) {
    const x = gate + 1.735 * s;
    box('carved', x, -0.4, 14.25, 0.83, 5.16, 0.9);
    bond(x - 0.415, 0.5, 0.83, 42);
    box('porcelain', x, -0.25, 14.27, 0.86, 0.75, 0.96);
    box('cast', x, 0.48, 14.28, 0.9, 0.045, 0.99);
    box('umber', gate + s * 0.97, 0.14, 13.46, 0.1, 2.46, 0.94);
    for (const y of [0.39, 1.54]) box('earth', gate + s * 0.91, y, 13.46, 0.045, 0.84, 0.68);
    box('bronze', gate + s * 0.85, 1.18, 13.17, 0.12, 0.16, 0.06);
  }
  box('carved', gate, 3.1, 14.25, 2.64, 1.66, 0.9);
  for (let i = 0; i < 4; i++) {
    const w = 1.2 - 0.12 * i, h = 2.97 - 0.13 * i, z = 14.19 - 0.145 * i;
    for (const s of [-1, 1]) box(i % 2 ? 'bronze' : 'stoneRose', gate + s * (w + 0.06), -0.25, z, 0.12, h + 0.38, 0.73);
    box('bronze', gate, h, z, 2 * w, 3.11 - h, 0.73);
    b.floor('bronze', gate, z, 2 * w, 0.73, h);
    for (let j = 0; j < 20; j++) b.wall('stoneRose', [gate - w + j * w / 10, z + 0.37],
      [gate - w + (j + 0.91) * w / 10, z + 0.37], h, 0.124);
  }
  bond(gate - 1.32, 3.1, 2.64, 16);
  for (let i = 0; i < 13; i++) for (let j = 0; j < 2; j++) {
    const x = 5.65 + 0.31 * i + 0.15 * j;
    box('bronze', x, 4.08 + j * 0.28, 14.75, 0.15, 0.23, 0.13);
    box('stoneRose', x, 4.14 + j * 0.28, 14.82, 0.23, 0.14, 0.11);
  }
  box('stoneRose', gate, 4.68, 14.26, 4.4, 0.13, 1.19);
  box('carved', gate, 3.13, 14.75, 3.04, 0.93, 0.12);
  box('azure', gate, 3.17, 14.82, 2.94, 0.85, 0.045);
  for (let i = -10; i <= 10; i++) for (const s of [-1, 1]) {
    const x = gate + i * 0.139, y = 3.595 + 0.349 * s;
    b.quad(i % 2 ? 'ivory' : 'cobalt', [x - 0.066, y, 14.85], [x, y + 0.06, 14.85],
      [x + 0.066, y, 14.85], [x, y - 0.06, 14.85]);
  }
  for (const s of [-1, 1]) for (let j = -1; j <= 1; j++) {
    const x = gate + 1.38 * s, y = 3.595 + 0.187 * j;
    for (let i = 0; i < 8; i++) {
      const tip = (t, r) => [x + r * cos(t * PI / 4), y + r * sin(t * PI / 4), 14.856];
      b.quad(i % 2 ? 'ivory' : 'cobalt', tip(i, 0), tip(i - 0.46, 0.04), tip(i, 0.08), tip(i + 0.46, 0.04));
    }
  }
  sign(gate, 3.595, 14.87, 2.59, 0.58, site.fa, site.name, '#19183f', '#fff8e4');
  sign(9.34, 4.27, 14.92, 0.98, 0.38, 'بیک دامغانی', 'Beyk Damghani', '#19417e', '#ffffff');
  box('steel', 9.32, 1.48, 14.76, 0.16, 0.38, 0.07);
  box('iron', 9.32, 1.71, 14.81, 0.09, 0.06, 0.04);

  // Passage and tiled dado of the sarbineh. Leave the south-east diagonal
  // of the octagonal arcade clear so the basin is visible past the door.
  for (const [x, z, a, c] of walls) {
    const w = 2 * a, d = 2 * c;
    box('ivory', x, -0.5, z, w, 4.05, d);
    box('teal', x, -0.3, z, w + 0.04, 1.38, d + 0.04);
    box('cobalt', x, 1.08, z, w + 0.05, 0.23, d + 0.05);
    box('stoneRose', x, 3.55, z, w, 0.07, d);
  }
  box('stoneRose', gate, 2.9, 9.4, 2.2, 0.72, 8.8);
  b.floor('ivory', gate, 9.4, 2.2, 8.8, 2.9);
  b.floor('pavers', gate, 14.8, 4.6, 1.3, 0.19, 2);
  b.floor('porcelain', gate, 9.7, 2.2, 9.55, 0.16, 1.5);
  for (let i = 0; i < 12; i++) {
    const z = 6 + i * 0.55;
    b.floor('cast', gate, z, 2.2, 0.035, 0.17);
    for (const s of [-1, 1]) box('light', gate + s * 1.06, 0.32, z, 0.07, 0.07, 0.11);
  }
  for (const z of [6.4, 10.1, 13.5]) {
    b.disc('iron', gate, z, 2.76, 0.21, 0.21, 0.14, 8);
    b.ball('goldLight', gate, 2.75, z, 0.15, 0.08, 0.15, 8);
    b.floor('lampPool', gate, z, 3, 4, 0.21);
  }
  b.floor('porcelain', 4, 0, 10, 10, 0.15, 2.5);
  for (const [x, z, a, c] of seats) {
    box('enamelBlue', x, 0.13, z, 2 * a, 0.49, 2 * c);
    box('jade', x, 0.62, z, 2 * a, 0.07, 2 * c);
    for (let j = -7; j <= 7; j++) {
      const dx = a > c ? j * 0.25 : 0, dz = a > c ? 0 : j * 0.25;
      box('azure', x + dx, 0.16, z + dz, a > c ? 0.237 : 0.88, 0.43, a > c ? 0.88 : 0.237);
    }
  }
  b.disc('teal', 4, 0, 0.14, 1.24, 1.24, 0.18, 8);
  b.ring('carved', 4, 0, 0.335, 1.25, 1.25, 0.18, 8);
  b.disc('poolTile', 4, 0, 0.32, 1.08, 1.08, 0.01, 8);
  b.lathe('cast', 4, 0, 0.33, [[0.17,0],[0.09,0.4],[0.14,0.46],[0,0.48]], 8);
  sign(4, 1.93, -4.95, 1.86, 0.5, 'سربینه', 'Dressing hall', '#194b55', '#fff5cb');

  // Pointed soffits, plastered ribs and the eight-point web below the skylight.
  for (let i = 0; i < 8; i++) {
    const [x, z] = pier(i), [u, v] = pier(i + 1);
    box('ivory', x, 0.13, z, 0.44, 2.41, 0.44);
    box('teal', x, 0.14, z, 0.49, 0.94, 0.49);
    box('cobalt', x, 1.08, z, 0.5, 0.23, 0.5);
    const arch = (t, y, f = 1) => [4 + (x - 4 + t * (u - x)) * f, y, (z + t * (v - z)) * f];
    const rise = t => 2.25 + 1.03 * Math.sqrt(1 - abs(t * 2 - 1));
    for (let j = 0; j < 12; j++) {
      const a = j / 12, c = (j + 1) / 12, l = rise(a), r = rise(c);
      b.quad('stoneRose', arch(a, l), arch(c, r), arch(c, 3.65), arch(a, 3.65));
      b.quad('bronze', arch(a, l), arch(c, r), arch(c, r, 1.07), arch(a, l, 1.07));
      b.rod('ivory', arch(a, l), arch(c, r), 0.064, 0.064, 5);
    }
    for (const f of [0.26, 0.74]) {
      const knee = arch(f, 4.25, 0.66);
      b.rod('ivory', arch(0.5, 3.28), knee, 0.066, 0.066, 5);
      b.rod('ivory', knee, arch(f < 0.5 ? 0 : 1, 5.18, 0.2), 0.066, 0.066, 5);
    }
  }
  // An open central cupola, then progressively smaller vaults and vent stacks.
  const radial = (t, r) => [4 + r * cos(t), 3.62, r * sin(t)];
  const edge = t => radial(t, 5 / Math.max(abs(cos(t)), abs(sin(t))));
  for (let i = 0; i < 24; i++) {
    const a = i * PI / 12, c = (i + 1) * PI / 12;
    b.quad('stoneRose', edge(a), edge(c), radial(c, 4.1), radial(a, 4.1));
  }
  for (const [x, z, r] of [[4, 0, 4.1], [-5, 0, 3.5], [-10.9, 0, 2.2], [-10.4, 5.1, 2.5],
    [-4.7, 5.9, 2], [-10, -8, 3.1], [-3, -9.4, 3.6], [5, -9.4, 3.8]]) {
    const y = 3.62 + 0.4 * r, a = 0.21 * r;
    b.lathe('stoneRose', x, z, 3.62, [[r, 0], [0.91*r, 0.16*r], [0.62*r, 0.32*r], [a, 0.4*r]], 24);
    b.lathe('bronze', x, z, y, [[a, 0], [a, 0.48*a], [0.72*a, 0.86*a], [0.48*a, a]], 16);
    b.disc('light', x, z, y + a * 0.95, a * 0.5, a * 0.5, 0.055 * a, 12);
    for (let i = 0; i < 8; i++) {
      const t = i * PI / 4, color = ['azure', 'jade', 'goldLight', 'enamelBlue'][i % 4];
      const pane = j => {
        const u = a * 0.19 * cos(j * PI / 4);
        return [x + a * cos(t) - u * sin(t), y + a * (0.31 + 0.19 * sin(j * PI / 4)),
          z + a * sin(t) + u * cos(t)];
      };
      for (let j = 1; j <= 5; j += 2) b.quad(color, pane(0), pane(j), pane(j + 1), pane(j + 2));
    }
  }
  for (const [x, z] of [[-8, 3], [-5, -4.7], [0, 5.6], [9, -7], [-12, -12]]) {
    box('bronze', x, 3.61, z, 0.64, 1.18, 0.64);
    box('umber', x, 4.79, z, 0.53, 0.23, 0.53);
    box('carved', x, 5.02, z, 0.79, 0.09, 0.79);
  }
  // Screen the roof with a low parapet and a row of blind arches.
  for (const x of [-13.94, 9.94]) {
    const d = x < 0 ? 22.7 : 27.8, z = d / 2 - 14;
    box('stoneRose', x, -0.35, z, 0.26, 4.96, d);
    box('bronze', x, 4.61, z, 0.35, 0.085, d);
    for (let j = 0; j < 8; j++) box('bronze', x, 3.61, -13.6 + j * 2.69, 0.38, 1, 0.22);
  }
  box('stoneRose', -2, -0.35, -13.95, 24, 5.56, 0.22);
  box('bronze', -2, 5.21, -13.95, 24, 0.12, 0.35);
  for (let i = 0; i < 8; i++) {
    const head = j => [-13.5 + 3 * i + j / 3, 4.21 + 0.46 * sin(j * PI / 6), -13.78];
    for (let j = 0; j < 6; j++) b.rod('bronze', head(j), head(j + 1), 0.08, 0.08, 4);
    for (const j of [0, 6]) box('bronze', head(j)[0], 3.6, -13.79, 0.13, 0.61, 0.12);
  }
}
