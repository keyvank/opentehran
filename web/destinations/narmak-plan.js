// Local +z is the approach, +x runs to the right as you walk in. Angles
// follow the street grid clockwise from north. Dimensions in metres.
const east = 0.15 - Math.PI / 2;
const sides = [-1, 1];

export function world(q, u, v) {
  return [q.x + q.c * u - q.s * v, q.z + q.s * u + q.c * v];
}

function site(id, x, z, angle, a, b, [u, v, yaw, pitch], en, fa, kind, subtitle, aliases) {
  const q = { id, x, z, a, b, angle, c: Math.cos(angle), s: Math.sin(angle) };
  q.pin = world(q, u, v).map(Math.round);
  q.heading = angle + yaw;
  q.pitch = pitch;
  q.place = [en, fa, ...q.pin, kind, subtitle, aliases + ' Narmak نارمک'];
  return q;
}

function meydan(n, x, z, a, b, arrival, caption, alias, angle = 0.15) {
  const fa = 'میدان ' + String(n).replace(/\d/g, i => '۰۱۲۳۴۵۶۷۸۹'[i]);
  return site(n, x, z, angle, a, b, arrival, `Narmak Garden No. ${n}`, fa + ' نارمک',
    'park', caption, `Meydan ${n} Narmak Square ${n} میدان ${n} ${alias}`);
}

// The inscribed gardens leave the surrounding residential loops intact.
// In particular No. 42 is a narrow east–west strip between two streets.
export const stops = [
  meydan(1, 9361, -2681, 9.2, 13.7, [1, 10, -0.1, 0.02],
    'The first meydan · Pomegranate fountain', 'First pomegranate انار'),
  meydan(4, 9394, -3055, 11, 11, [-1, 9, 0.12, 0.11],
    'Four turning pinwheels over a flower carpet', 'Fourth pinwheels فرفره'),
  meydan(9, 9217, -3124, 8.7, 54, [-1, 22, 0.06, 0.055],
    'Lantern walk · A rose trellis nine bays long', 'Ninth pergola فانوس'),
  meydan(20, 9002, -3173, 11.6, 32, [2, 11, -0.16, -0.055],
    'Walk between the chess pieces and the garden clocks', 'Twentieth chess شطرنج'),
  meydan(42, 8513, -2791, 5.2, 38, [0, 17, 0, -0.045],
    'Water lilies · Twin channels and a tiled crossing', 'چهل و دوم نیلوفر', east),
  meydan(53, 8389.5, -3604, 11, 18.5, [0, 11, 0, 0.015],
    'Neighbourhood playground · Swings and slide', 'Playground تاب سرسره'),
  meydan(62, 8205, -3283, 24, 30, [3, 13, -0.23, -0.055],
    'Futsal court · Walk up to the ball to kick it', 'Football فوتبال فوتسال'),
  meydan(81, 7688, -2963, 14, 21, [-2, 11, 0.18, 0.085],
    'Book exchange · Open-air reading pavilion', 'Books کتاب'),

  site('seven', 8404, -3104, 0.17 - Math.PI / 2, 22, 21, [3, 26, -0.22, 0.21],
    'Seven Center', 'مجتمع تجاری سون سنتر', 'shop', 'Ayat Street · Glass shopping promenade',
    'Seven Centre 7 Center Ayat سون سنتر آیت'),
  site('sadaf', 8495.7, -3646.5, 0.16 - Math.PI, 5.45, 12, [0, 11, 0, 0.12],
    'Sadaf Passage', 'پاساژ صدف', 'shop', 'Fatemi alley · Jewellery and pearl lights',
    'Sadaf Shopping Center Pasaj بازار صدف'),
  site('kian', 8509, -3675, 0.15, 6.3, 7.7, [-1, 9, 0.14, 0.03],
    'Kian Juice & Ice Cream', 'آبمیوه بستنی کیان', 'cafe', 'Fresh juice, saffron ice cream and faludeh',
    'Kiyan Abmive Bastani بستنی فالوده'),
  site('kabab', 8457, -3497, 0.17 - Math.PI, 9.4, 13, [1, 12, -0.09, 0.035],
    'Sad Meydan Kabab', 'کبابی صد میدان', 'food', 'Charcoal grill · Skewers and a tiled dining court',
    '100 Meydan Kabab Kebab Sad Meidan کباب صدمیدان'),
  site('jameh', 7724.5, -2825, east, 19.6, 24, [1, 21, -0.055, 0.265],
    'Narmak Jameh Mosque', 'مسجد جامع نارمک', 'landmark',
    'Walk through the tile portal from the courtyard', 'Masjed Jame Jame Mosque مسجد جامع'),
  site('fadak', 7361.5, -3129, 0.115, 36, 30, [0, 20, 0, 0.025],
    'Fadak Park · Narmak', 'بوستان فدک نارمک', 'park', 'Timber footbridge · Memorial pavilion and fountain jets',
    'Fadak Garden Park-e Fadak پارک فدک'),
  site('mini', 7182, -3733, 0.14, 28, 16, [3, 11, -0.2, 0.085],
    'Tamaddon Park · Miniature Garden', 'بوستان تمدن • باغ مینیاتور', 'museum',
    'Small-scale Soltaniyeh, Chogha Zanbil and Persepolis', 'Tamadon Park Iran Miniature Garden پارک تمدن باغ موزه مینیاتور'),
];

export const places = stops.map(q => q.place);
export const bounds = [7140, -3762, 9420, -2658];

export function view([x, z]) {
  const q = stops.find(q => q.pin[0] === x && q.pin[1] === z);
  if (q) return { p: [...q.pin], heading: q.heading, pitch: q.pitch };
}

// Packet vertex averages, first vertex and count. The kebab shop fits a
// gap in the extract. Neither it nor any of the gardens clears a footprint.
const shells = [
  [8402, -3101.7692, 8425, -3123, 13], // Seven Center
  [8496.8, -3648.2, 8503, -3655, 5],  // Sadaf
  [8506.5, -3672.3333, 8503, -3684, 6], // Kian
  [7724.5, -2824.75, 7701, -2849, 4], // Jameh
];
export function lot(x, z, points) {
  if (x < 7724 || x > 8507 || z < -3673 || z > -2824) return false;
  return shells.some(([u, v, firstX, firstZ, n]) =>
    Math.abs(x - u) < 0.001 && Math.abs(z - v) < 0.001 &&
    (!points?.length || (points.length === n && points[0][0] === firstX && points[0][1] === firstZ)));
}

// Lazy, shared layout. Rectangles use half extents. Furnishings appear in
// the walk test even if the area has not yet been rendered.
const layouts = new Map();
export function layout(q) {
  if (layouts.has(q)) return layouts.get(q);
  const { a, b, id } = q;
  const solids = [], furniture = [], walls = [];
  const rect = (x, z, w, d) => solids.push([x, z, w, d]);
  const oval = (x, z, w, d = w) => solids.push([x, z, w, d, true]);
  function wall(x1, z1, x2, z2) {
    const r = [(x2 + x1) / 2, (z2 + z1) / 2, (x2 - x1) / 2, (z2 - z1) / 2];
    walls.push(r);
    solids.push(r);
  }
  function furnish(key, x, z, h) {
    furniture.push([key, x, z, h]);
    if (key === 'bench') rect(x, z, 0.32, 1.02);
    else if (key === 'sign') rect(x, z, 1.36, 0.11);
    else oval(x, z, key === 'lamp' ? 0.17 : 0.23);
  }
  if (typeof id === 'number') {
    const count = Math.ceil(b / 9);
    for (const s of sides) {
      for (let i = 0; i < count; i++) {
        const z = b * ((2 * i + 1) / count - 1);
        furnish(i % 3 ? 'cypress' : 'plane', s * (a - 1.3), z, 5.9 + (i + id) % 4);
      }
      for (const k of sides) {
        furnish('lamp', (a - 1.4) * s, (b - 1.7) * k);
        const l = id === 42 ? 0.7 : 0.54;
        furnish('bench', (a - 2.1) * s, b * k * l, s);
      }
    }
    const [x, z] = {
      1: [-3.45, 4], 4: [-3.4, 4.5], 9: [3.7, 15], 20: [-4.7, 5.5],
      42: [-2.5, 11], 53: [-4.5, 5.2], 62: [-8.1, 3.5], 81: [4.1, 4.5],
    }[id];
    furnish('sign', x, z);
  }
  switch (id) {
    case 1: oval(0, 0, 2.95); break;
    case 4:
      for (const s of sides) for (const k of sides) oval(s * 2.35, k * 1.85, 0.37);
      break;
    case 9:
      for (const s of sides) for (let j = -5; j <= 4; j++) rect(2.45 * s, j * 4, 0.18, 0.18);
      break;
    case 20:
      for (const s of sides) {
        for (const i of [-3, -1, 1, 3]) oval(i * 0.55, s * 3.85, 0.39);
        for (const i of [-2.5, 0.5, 2.5]) oval(i * 1.1, s * 2.35, 0.29);
        oval(s * 0.84, -6.4, 0.14);
      }
      break;
    case 42:
      for (const s of sides) {
        rect(0, s * 5.7, 1.68, 4);
        for (const k of sides) rect(k * 1.82, s * 2.1, 0.1, 0.1);
      }
      break;
    case 53:
      rect(-2.6, 0, 2.35, 1.32);
      rect(3.2, -0.4, 1.2, 3.5);
      break;
    case 62:
      for (const s of sides) {
        rect(0, s * 16.9, 1.9, 0.76);
        rect(13.2 * s, 0, 1.4, 6.5);
        for (const k of sides) rect(s * 10, k * 10, 0.075, 6.3);
      }
      break;
    case 81:
      for (const s of sides) {
        rect(s * 3.75, -1, 0.45, 3.6);
        rect(s * 2.1, -2.6, 0.52, 1.1);
      }
      break;
    case 'seven':
      // The promenade has an east entrance and a second exit to the north.
      wall(-25, -1.3, -5, 20.5);
      wall(-10.6, -20.5, -5, -1.3);
      wall(-5, -20.5, 5, -18.9);
      wall(5, -20.5, 21, 1);
      wall(5, 8, 21, 20.5);
      for (const s of sides) for (const v of [-10.5, -1, 10.5]) rect(4.5 * s, v, 0.5, 2.8);
      break;
    case 'sadaf':
      wall(-5.3, -12, 5.3, -10.6);
      for (const s of sides) {
        wall(3.9 * s - 1.4, -10.6, 3.9 * s + 1.4, 6.6);
        for (const v of [-8, -3, 2]) rect(2.15 * s, v, 0.35, 1.75);
      }
      break;
    case 'kian':
    case 'kabab': {
      const juice = id === 'kian';
      const w = juice ? 5.95 : 8.9, end = juice ? 2 : 3.2;
      wall(-w, -b, w, -b + 2.2);
      for (const s of sides) {
        wall((w - 0.3) * s - 0.3, 2.2 - b, (w - 0.3) * s + 0.3, end);
        wall((w - 1.78) * s - 1.18, end - 0.28, (w - 1.78) * s + 1.18, end);
        oval(s * (w - 1.65), end + 2.1, 0.94);
      }
      rect(0, juice ? -2.1 : -4.4, juice ? 3.9 : 5.6, juice ? 0.73 : 0.86);
      if (!juice) {
        rect(0, -7.5, 3.8, 0.72);
        for (const s of sides) oval(5.5 * s, -0.6, 1.1);
      }
      break;
    }
    case 'jameh':
      wall(-19.5, -24, 19.5, -21);
      for (const s of sides) {
        wall(s * 15 - 4.5, -21, s * 15 + 4.5, -3);
        wall(s * 7.25 - 3.25, -4.5, s * 7.25 + 3.25, -2);
        wall(s * 18.7 - 0.8, -3, s * 18.7 + 0.8, 23);
        for (let j = 0; j < 5; j++) rect(12.9 * s, -1.6 + j * 6, 0.46, 0.46);
        rect(s * 7.3, 9.6, 1.95, 6.3);
        oval(10.3 * s, -1.5, 1.23);
        furnish('cypress', 9.7 * s, 18, 7.2);
        furnish('lamp', 4.6 * s, 17.5);
      }
      break;
    case 'fadak':
      // Walkable crossing on the mapped path, through the middle of the pond.
      for (const s of sides) {
        rect(1.75 * s, 0, 0.09, 12.6);
        for (let j = -5; j <= 5; j++) {
          const w = Math.sqrt(144 - (2 * j) ** 2);
          rect(s * (w + 1.7) / 2, 2 * j, (w - 1.7) / 2, 1);
        }
        for (let j = -2; j <= 2; j++) {
          furnish('plane', s * (25 + 3 * Math.cos(j)), 11 * j, 9 + j);
          furnish('cypress', s * (21 - Math.abs(j)), 11 * j + 4, 6.8);
        }
        for (const k of sides) {
          furnish('lamp', 4 * s, 13 * k);
          furnish('bench', 20.7 * s, 7.8 * k, s);
        }
      }
      furnish('sign', -5, 11.9);
      break;
    case 'mini':
      oval(0, -4, 5.2);
      rect(-13.5, -2, 5.25, 4.8);
      rect(14, -3, 5.6, 4.3);
      for (const s of sides) {
        for (let j = -3; j <= 3; j++) furnish('cypress', 23 * s, 4 * j, 5.2 + j * 0.4);
        furnish('lamp', 6.3 * s, 3.4);
        furnish('bench', 19.6 * s, 7.5, s);
      }
      furnish('sign', -3.2, 4.3);
      break;
  }
  const result = { solids, furniture, walls };
  layouts.set(q, result);
  return result;
}

export function blocked(x, z, drive = false) {
  if (x < bounds[0] || z < bounds[1] || x > bounds[2] || z > bounds[3]) return false;
  for (const q of stops) {
    const dx = x - q.x, dz = z - q.z;
    if (Math.abs(dx) > 60 || Math.abs(dz) > 60) continue;
    const u = dx * q.c + dz * q.s, v = dz * q.c - dx * q.s;
    if (Math.abs(u) > q.a + 6 || Math.abs(v) > q.b + 6) continue;
    if (drive && Math.abs(u) < q.a && Math.abs(v) < q.b &&
      !(q.id === 'seven' && u < -10.6 && v < -1.3)) return true;
    const pad = drive ? 0.72 : 0.15;
    for (const [a, b, w, d, round] of layout(q).solids) {
      if (Math.abs(u - a) > w + pad || Math.abs(v - b) > d + pad) continue;
      if (!round || ((u - a) / (w + pad)) ** 2 + ((v - b) / (d + pad)) ** 2 < 1) return true;
    }
  }
  return false;
}
