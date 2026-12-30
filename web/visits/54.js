// https://fa.wikipedia.org/wiki/پایانه_شرق_تهران — new Shargh terminal, steel space frame and routes.
// OpenTehran OSM data/search.gz (پایانه جدید شرق), scene.pack: bowed hall and three platform roofs.
// South frontage; vault, waiting room, coach livery, bay numbers and departure times are illustrative.
const sides = [-1, 1];
const bays = Array.from({ length: 19 }, (_, i) => (i - 9) * 9);
const front = x => -0.0013 * Math.max(0, Math.abs(x) - 9) ** 2;
const islands = [[-16, 0, 4], [41, 0, 5], [96, -6, 5]];
const bus = [5.15, 9.6];

export const site = {
  name: 'East Bus Terminal', fa: 'پایانه شرق تهران', kind: 'metro',
  x: 17245, z: -2357, angle: -0.127,
  arrival: [-2, 28, 0.145], aim: [1.35, 6],
  caption: 'Shargh · The coach bays for Sari and Gorgan beside Sorkheh Hesar',
  aliases: 'New East Terminal Shargh Bus Terminal Pardis-e Mosaferi-ye Shargh ترمینال شرق پایانه جدید شرق پردیس مسافری شرق',
  lots: [[4, -33, 90, 34], [-16, 20, 11, 18], [41, 27, 9, 24], [98, 18, 8, 24]],
  solids: [
    ...bays.map(x => {
      const inset = x === -9 || x === 0 ? 5 : 0;
      return [x + 4.5, front(x + 4.5) - 26 - inset, 4.5, 26 - inset];
    }),
    ...islands.flatMap(([x, z, n]) => Array.from({ length: n }, (_, i) => [x, z + i * 9 + 4.5, 0.36, 0.36])),
    [...bus, 1.35, 6.15], [0, -9, 4.2, 1.15], [-2.32, 7.8, 0.43, 0.73],
    ...sides.flatMap(s => [[s * 5, -3, 1.9, 0.4], [s * 8.4, 5, 0.3, 0.3]]),
  ],
};

function hall(b) {
  // The barrel follows the plan curve. A triangular lower chord ties the projecting ribs together.
  const roof = (x, i) => [x, 13.8 + 7 * Math.sin(i * Math.PI / 8), front(x) + 4 - 7 * i];
  for (const x of bays) {
    const r = x + 9, lz = front(x), rz = front(r);
    const band = (key, y, h, z) => b.wall(key, [x, lz + z], [r, rz + z], y, h);
    for (let i = 0; i < 8; i++)
      b.quad(i === 3 ? 'glass' : 'steel', roof(x, i), roof(r, i), roof(r, i + 1), roof(x, i + 1));
    band('glass', -0.4, 14.2, -52);
    for (const y of [0, 5.3, 10.7, 13.45]) band('ivory', y, 0.38, -52.1);
    const sill = x === -9 || x === 0 ? 5.6 : -0.4;
    band('glass', sill, 15.34 - sill, 0);
    band('teal', 5.6, 0.7, 0.08);
    for (const y of [6.32, 9, 11.6, 13.7]) band('steel', y, 0.1, 0.12);
    for (let i = 0; i < 3; i++)
      b.box('steel', x + i * 3, sill, lz + (rz - lz) * i / 3, 0.12, 15.3 - sill, 0.34);
    band('white', 13.76, 0.53, 4);
    band('goldLight', 13.68, 0.08, 4);
    band('steel', 12.06, 0.18, 3.3);
    for (let i = 0; i < 3; i++) {
      const node = (u, y, z) => [x + u * 3, y, lz + (rz - lz) * u / 3 + z];
      for (const s of [0, 1])
        b.rod('white', node(i + 0.5, 12.13, 3.3), node(i + s, 13.8, 4), 0.087, 0.087, 5);
    }
    if (x !== 0) {
      b.box('ivory', x, -0.2, lz + 0.1, 0.55, 11.7, 0.65);
      for (const s of sides)
        b.rod('white', [x, 8.2, lz + 0.2], [x + 1.5 * s, 12.14, lz + 3.3], 0.2, 0.115);
    }
  }
  for (const x of [-81, 90]) for (let i = 0; i < 8; i++) {
    const a = roof(x, i), c = roof(x, i + 1);
    const top = i ? a : [x, 15.34, front(x)];
    b.quad('glass', top, c, [x, -0.4, c[2]], [x, -0.4, top[2]]);
    b.box('steel', x, -0.4, top[2], 0.28, top[1] + 0.4, 0.24);
  }
}

// High-deck intercity coach: swept windscreen, projecting mirrors, baggage doors and Caspian stripes.
function coach(b, x, z) {
  const p = (u, y, v) => [x + u, y, z + v];
  const box = (k, u, y, v, w, h, d) => b.box(k, x + u, y, z + v, w, h, d);
  box('iron', 0, 0.29, 0, 2.19, 0.4, 11.9);
  box('white', 0, 0.39, 0, 2.45, 1.59, 12);
  box('glass', 0, 1.98, -0.1, 2.44, 1.42, 11.8);
  box('white', 0, 3.4, -0.1, 2.46, 0.17, 11.84);
  box('steel', 0, 3.57, -1.6, 1.84, 0.23, 3.5);
  for (let i = 0; i < 6; i++) box('metal', 0, 3.8, -3 + 0.19 * i, 1.3, 0.02, 0.1);
  b.quad('glass', p(-1.21, 1.19, 6.1), p(1.21, 1.19, 6.1), p(1.21, 3.44, 5.82), p(-1.21, 3.44, 5.82));
  box('teal', 0, 0.32, 6, 2.42, 0.38, 0.18);
  box('iron', 0, 0.7, 6, 2.42, 0.5, 0.2);
  box('lemon', 0, 0.54, 6.12, 0.51, 0.14, 0.04);
  for (let i = 0; i < 3; i++) box('steel', 0, 0.79 + 0.12 * i, 6.11, 1.16, 0.035, 0.035);
  for (const s of sides) {
    b.quad('teal', p(s * 1.21, 1.19, 6.1), p(s * 1.21, 3.44, 5.82),
      p(s * 1.23, 3.44, 5.7), p(s * 1.23, 1.19, 5.7));
    for (const v of [-3.35, 3.43]) {
      const hub = u => p(u * s, 0.59, v);
      for (const [k, a, r, c, t] of [['iron', 1, 0.52, 1.3, 0.52], ['iron', 1.3, 0.52, 1.32, 0.32],
        ['steel', 1.32, 0.32, 1.33, 0.14], ['metal', 1.33, 0.14, 1.36, 0]])
        b.rod(k, hub(a), hub(c), r, t, 14);
    }
    for (let i = 0; i < 8; i++) {
      const v = -5.88 + i * 1.45;
      box('iron', s * 1.23, 1.95, v, 0.045, 1.46, 0.1);
      box('goldLight', s * 1.23, 3.28, v + 0.71, 0.02, 0.038, 1.18);
      const stripe = (j, dy) => p(1.233 * s, 1.48 + 0.32 * Math.cos(j * 0.64) + dy, -6 + 1.5 * j);
      for (const [key, a, c] of [['teal', -0.26, 0.06], ['orange', 0.11, 0.21]])
        b.quad(key, stripe(i, a), stripe(i + 1, a), stripe(i + 1, c), stripe(i, c));
    }
    for (const v of [-2.42, -0.82, 0.78, 2.38]) {
      box('metal', 1.24 * s, 0.44, v, 0.02, 1.15, 0.025);
      box('steel', 1.25 * s, 1.56, v + 0.24, 0.04, 0.055, 0.25);
    }
    box('red', s * 1.06, 0.63, -6, 0.22, 0.68, 0.06);
    box('fluorescent', s * 0.91, 0.86, 6.12, 0.41, 0.16, 0.07);
    box('orange', s * 1.15, 0.85, 6.12, 0.08, 0.19, 0.07);
    b.rod('iron', p(s * 1.1, 3.26, 5.82), p(s * 1.56, 2.96, 6.23), 0.047);
    box('teal', s * 1.56, 2.52, 6.21, 0.19, 0.5, 0.18);
    b.rod('metal', p(s * 0.92, 1.24, 6.13), p(s * 0.12, 1.67, 6.07), 0.019);
  }
  box('slate', -1.25, 0.4, 5.12, 0.05, 2.98, 1.06);
  for (const v of [4.61, 5.13, 5.65]) box('steel', -1.29, 0.42, v, 0.04, 2.9, 0.05);
  box('goldLight', -1.29, 1.28, 5.13, 0.04, 0.055, 1);
}

function platformDetails(b) {
  // Suspended dial between the two amber departure boards, just after eight.
  const dial = (i, r, z = 7) => [r * Math.sin(i * Math.PI / 6), 4.77 + r * Math.cos(i * Math.PI / 6), z];
  b.box('iron', 0, 5.3, 6.8, 0.09, 0.35, 0.1);
  b.rod('slate', dial(0, 0, 6.67), dial(0, 0, 6.9), 0.68, 0.68, 32);
  b.rod('steel', dial(0, 0, 6.9), dial(0, 0, 6.94), 0.68, 0.61, 32);
  b.rod('ivory', dial(0, 0, 6.94), dial(0, 0, 6.95), 0.61, 0, 32);
  for (let i = 0; i < 12; i++) b.rod('slate', dial(i, 0.48), dial(i, 0.57), 0.024);
  b.rod('slate', dial(0, 0), dial(8.06, 0.35), 0.045);
  b.rod('cherry', dial(0, 0), dial(0.7, 0.5), 0.026);

  // A porter’s trolley with strapped hard cases, clear of the central walk.
  b.box('steel', -2.32, 0.37, 7.8, 0.84, 0.1, 1.4);
  for (const s of sides) {
    const x = -2.32 + s * 0.34;
    for (const z of [7.28, 8.32]) b.box('iron', x, 0.17, z, 0.1, 0.21, 0.18);
    b.rod('steel', [x, 0.44, 8.37], [x, 1.23, 8.52], 0.039);
  }
  b.box('iron', -2.32, 1.2, 8.52, 0.76, 0.07, 0.07);
  for (const [k, z, h] of [['plum', 7.5, 0.74], ['orange', 8, 0.53]]) {
    b.box(k, -2.32, 0.47, z, 0.68, h, 0.43);
    for (const x of [-2.54, -2.1]) b.box('umber', x, 0.47, z, 0.05, h + 0.014, 0.45);
    b.box('iron', -2.32, h + 0.47, z, 0.21, 0.05, 0.07);
  }
}

export function draw(b, sign) {
  hall(b);
  for (const [x, start, n] of islands) for (let i = 0; i < n; i++) {
    const z = start + 9 * i + 4.5;
    b.floor('pavers', x, z, 7, 9, 0.16, 3);
    b.box('steel', x, 0, z, 0.54, 4.9, 0.54);
    for (const s of sides) {
      const u = x + s * 6.6;
      b.quad('ivory', [x, 4.86, z - 4.5], [u, 5.8, z - 4.5], [u, 5.8, z + 4.5], [x, 4.86, z + 4.5]);
      b.box('teal', u, 5.57, z, 0.16, 0.3, 9);
      b.rod('steel', [x, 3.2, z], [x + s * 4.8, 5.56, z], 0.18, 0.105);
      b.floor('fluorescent', x + s * 2, z, 0.17, 3.2, 5.06);
    }
  }

  // Open waiting room with three glazed ticket windows and banks of linked seats.
  b.box('slate', 0, -0.35, -10.1, 18, 6, 0.3);
  b.box('teal', 0, 0, -8.55, 8.4, 1.12, 1.1);
  b.box('ivory', 0, 1.12, -8.55, 8.5, 0.09, 1.24);
  for (const x of [-2.8, 0, 2.8]) {
    b.box('steel', x, 1.2, -8.7, 2.76, 1.9, 0.15);
    b.box('glass', x, 1.21, -8.59, 2.6, 1.78, 0.13);
    b.box('goldLight', x, 2.61, -8.5, 1.7, 0.22, 0.08);
    b.box('iron', x + 0.6, 1.21, -8.37, 0.53, 0.4, 0.13);
  }
  b.floor('ivory', 0, -1.5, 18, 17, 5.59);
  b.box('steel', 0, 5.6, -1.5, 18, 0.36, 17);
  b.box('teal', 0, 5.55, 7, 18.2, 0.5, 0.2);
  b.box('white', 0, 8, 0.43, 12.3, 2.73, 0.6);
  sign(0, 9.36, 0.79, 12, 2.5, 'پردیس مسافری شرق  ·  سالن حرکت', 'EAST BUS TERMINAL  ·  DEPARTURES', '#075771', '#fffbe7');
  for (const s of sides) {
    b.box('glass', 9 * s, 0, -5, 0.2, 5.6, 10);
    b.box('steel', 8.4 * s, 0, 5, 0.42, 5.7, 0.42);
    for (const z of [-6, -1, 4]) {
      b.floor('fluorescent', 4.6 * s, z, 5.5, 0.26, 5.51);
      b.floor('lampPool', 4.6 * s, z, 10, 8, 0.21);
    }
    const x = s * 3.5;
    for (const d of sides) b.box('iron', x + d * 1.92, 5, 6.78, 0.06, 0.65, 0.06);
    b.box('slate', x, 4.2, 6.78, 5.2, 1.27, 0.29);
    sign(x, 4.83, 6.96, 5, 1.1, s > 0 ? 'سکوی ۱  ·  ساری' : 'سکوی ۲  ·  گرگان',
      s > 0 ? '01    SARI    08:15' : '02    GORGAN    09:00', '#111e29', '#ffcf58');
    b.box('metal', 5 * s, 0.5, -3, 3.6, 0.1, 0.32);
    for (const d of sides) b.box('steel', 5 * s + d, 0.1, -3, 0.1, 0.45, 0.51);
    for (let i = -2; i <= 2; i++) {
      const u = 5 * s + i * 0.72;
      b.box('enamelBlue', u, 0.59, -3, 0.65, 0.12, 0.58);
      b.box('enamelBlue', u, 0.68, -3.25, 0.65, 0.64, 0.11);
    }
  }

  // Keep the pedestrian island and painted crossing continuous over the sloping apron.
  for (const z of [-6.75, -0.25]) b.floor('porcelain', 0, z, 18, 6.5, 0.16, 2.8);
  b.box('steel', 0, 0, 2.94, 18, 0.158, 0.12);
  b.box('ivory', 0, 0, 18.94, 6.4, 0.16, 0.12);
  for (let z = 5; z < 30; z += 4) b.floor('metal', 0, z, 16, 4, 0.06);
  for (let z = 5; z < 20; z += 4) {
    b.floor('porcelain', 0, z, 6.4, 4, 0.165, 2.8);
    for (const s of sides) {
      b.floor('lemon', 2.81 * s, z, 0.19, 4, 0.185);
      b.floor('white', 7.16 * s, z, 0.13, 4, 0.083);
      for (let i = 0; i < 4; i++) b.box(i % 2 ? 'teal' : 'white', s * 3.2, 0, z - 1.5 + i, 0.19, 0.18, 1);
    }
  }
  for (let i = 0; i < 9; i++) b.floor('white', 0, 19.6 + i * 1.06, 4.5, 0.49, 0.09);
  platformDetails(b);
  coach(b, ...bus);
}
