// Districts 14 & 15. Local -z is the direction into each venue. The buildings
// around Khavaran, in particular, are set quite obliquely to the city grid.
export const bounds = [5340, 2770, 6950, 5405];
export const venues = [];
export const places = [];

export function world(q, u, v) {
  return [q.x + u * q.c - v * q.s, q.z + u * q.s + v * q.c];
}

function venue(id, x, z, angle, radius, [u, v, aimX, aimZ, pitch], en, fa, kind, caption, alias) {
  const q = { id, x, z, angle, radius, c: Math.cos(angle), s: Math.sin(angle) };
  const p = world(q, u, v).map(Math.round), target = world(q, aimX, aimZ);
  q.camera = { p, heading: Math.atan2(target[0] - p[0], p[1] - target[1]), pitch };
  q.place = [en, fa, ...p, kind, caption, alias];
  places.push(q.place);
  venues.push(q);
}

venue('center', 6370, 5245, 0.925, 76, [1, 55, 0, 24, 0.17],
  'Khavaran Cultural Center', 'فرهنگسرای خاوران', 'landmark',
  'Between the twin pools · Walk into the octagonal gallery',
  'Khavaran Cultural Centre Farhangsara Farhangsaraye Khavaran نگارخانه فرهنگ سرای خاوران');
venue('bazaar', 6277, 5334, 2.5, 35, [2, 6, 0, -6, 0.07],
  'Khavaran Arts Bazaar', 'بازارچه فرهنگ و هنر خاوران', 'shop',
  'Open-air court · Handwoven rugs, print stalls and glazed pottery',
  'Bazaarcheh Farhang Honar Khavaran Art Market بازارچه هنر فرهنگسرای خاوران');
venue('pitch', 6417, 5374, 0.92, 26, [0, 15, 0, 8, -0.13],
  'Khavaran Football Pitch', 'زمین فوتبال فرهنگسرای خاوران', 'stadium',
  'Five-a-side · Walk into the ball to shoot at either goal',
  'Khavaran futsal soccer زمین چمن فوتسال خاوران');
venue('pardis', 6274, 5020, 0.925, 83, [-3, 48, 0, 20, 0.195],
  'Tehran Theater Complex', 'پردیس تئاتر تهران', 'theater',
  'Khavaran · Walk down the centre aisle to open the curtains',
  'Pardis Theatre Tehran Theater Campus Pardis Teatr Khavaran تئاتر خاوران پردیس تاتر تهران');

venue('gym', 5371, 3854, 0.32, 24, [0, 6, 0, -1, -0.015],
  'Doulab Zurkhaneh', 'زورخانه دولاب', 'stadium',
  'Traditional sports hall · Watch the wooden club routine',
  'Dulab Dolab Zoorkhaneh Zoorkhane Pahlevani مجموعه ورزشی و زورخانه دولاب ورزش باستانی');
venue('olive', 5691, 4287, 0.33, 18, [0, 13, 0, -3, 0.085],
  'Zeytoon House of Culture', 'خانه فرهنگ زیتون', 'theater',
  'Hosseinabad-e Doulab · The fox and the crow, a puppet show',
  'Zeytun Zeytoun Olive Cultural House Doulab خانه فرهنگ زيتون حسین آباد دولاب عروسکی');
venue('books', 5713, 4283, 0.33, 23, [-2, 18, 0, 4, 0.09],
  'Ahang Library', 'کتابخانه آهنگ', 'landmark',
  'Doulab · Follow the open book to the reading lamps',
  'Ahang Public Library Zeytoon Doulab کتابخانه عمومی آهنگ زیتون دولاب');
venue('garden', 5799, 4318, 0.34, 30, [2, 15, 0, 0, 0.06],
  'Zeytoon Park', 'بوستان زیتون', 'park',
  'Doulab · Swings and a silver olive branch in the play garden',
  'Zeytun Park Zeytoun Olive Park Doulab پارک زیتون دولاب');
venue('flowers', 6893, 4341, 1.71, 41, [0, 39, 0, 15, 0.1],
  'Mahallati Flower Market', 'بازار گل محلاتی', 'shop',
  'Western flower hall · Cut blooms, hanging baskets and clay pots',
  'Mahalati Mahallati Flower Bazaar Bazar Gol بازار گل و گیاه شهید محلاتی');

venue('trades', 6914, 2802, 0.322, 20, [0, 15, 0, 1, 0.12],
  'Sahand Park Trades Museum', 'پارک موزه اصناف دارالمؤمنین', 'museum',
  'Carpet loom, copper vessels and a spinning potter’s wheel',
  'Asnaf Darolmomenin Guilds Museum پارک موزه اصناف دارمومنین بوستان سهند');
venue('pool', 6918, 2834, Math.PI / 4, 22, [-2, 12, 0, 0, 0.035],
  'Sahand Park', 'بوستان سهند', 'park',
  'The diamond pond · Watch water pour from the bronze ewers',
  'Sahand Garden District 14 پارک سهند آبنما منطقه ۱۴');
venue('band', 6852, 2885, 0.25 - Math.PI, 34, [0, 5, 0, -12, 0.04],
  'Sahand Open-Air Theater', 'تئاتر روباز بوستان سهند', 'theater',
  'Follow the curved seats to the santur and daf performance',
  'Sahand Amphitheatre Open Air Theatre آمفی تئاتر روباز پارک سهند سنتور دف');

export function view([x, z]) {
  for (const { camera } of venues)
    if (camera.p[0] === x && camera.p[1] === z) return { ...camera, p: [x, z] };
}

// Scene packet signatures: first vertex, vertex count and integer sums of
// vertex coordinates. Two pairs of parts in the cultural centre share a vertex.
const shells = [
  [6361,5223,10,63734,52185], [6361,5223,4,25432,20922],
  [6350,5231,10,63428,52408], [6355,5247,8,50950,41954],
  [6384,5226,4,25534,20935], [6355,5247,4,25420,21020],
  [6382,5251,4,25518,21034], [6377,5266,10,63660,52709],
  [6388,5259,10,63961,52483], [6404,5242,7,44861,36750],
  [6374,5279,7,44555,36982], [6336,5248,7,44321,36674],
  [6383,5214,7,44631,36450], [6316,5242,14,88668,73545],
  [6362,5298,6,38145,31766], [6354,5263,7,44467,36883],
  [6265,5358,10,62857,53446], [6267,5320,10,62661,53215], // bazaar
  [6286,5061,29,182271,146030], [6286,5055,12,75067,60411], // theatre
  [5368,3845,10,53666,38493], [6860,4327,8,55146,34729],
  [6918,2810,4,27656,11208], [6861,2896,14,95919,40380],
];
const footprint = new Map(shells.map(([x, z, n, sx, sz]) => [sx / n, [x, z, n, sz / n]]));

export function lot(x, z, points) {
  if (x < 5360 || z < 2800 || x > 6920 || z > 5350) return false;
  const f = footprint.get(x);
  return !!f && z === f[3] && (!points ||
    (points.length === f[2] && points[0][0] === f[0] && points[0][1] === f[1]));
}

const sides = [-1, 1];
const cache = new Map();

// Half extents; a positive bevel cuts the corners and -1 denotes an ellipse.
// The same furniture, masonry, stalls and curved seat runs drive the meshes.
export function layout(q) {
  if (cache.has(q)) return cache.get(q);
  const solids = [], items = [], yards = [];
  function add(type, x, z, a, b = a, bevel = 0, detail) {
    solids.push([x, z, a, b, bevel]);
    if (type) items.push({ type, x, z, a, b, bevel, detail });
  }
  const yard = (x, z, a, b) => yards.push([x, z, a, b]);
  const wall = (x, z, a, b, h, key = 'bond') => add('wall', x, z, a, b, 0, [h, key]);
  const lamp = (x, z) => add('lamp', x, z, 0.18, 0.18, -1);
  const seat = (x, z) => add('bench', x, z, 0.32, 1);
  const tree = (x, z, h, kind = 'cypress') => add('tree', x, z, 0.22, 0.22, -1, [h, kind]);
  const post = (x, z, h) => add('post', x, z, 0.16, 0.16, 0, h);
  function room(x, z, a, b, door, h, key) {
    wall(x, z - b + 0.2, a, 0.2, h, key);
    for (const s of sides) {
      wall(x + s * (a - 0.2), z + 0.2, 0.2, b - 0.2, h, key);
      wall(x + s * (a + door) / 2, z + b - 0.2, (a - door) / 2, 0.2, h, key);
    }
  }
  switch (q.id) {
    case 'center':
      yard(0, 12, 39, 51);
      wall(0, -17, 7, 5, 13);
      wall(0, -11.8, 13, 0.2, 12, 'ivory');
      for (const s of sides) {
        wall(16.25 * s, 0, 5.25, 7, 12);
        for (const k of sides) {
          add('octagon', 18 * s, 17.5 * k, 11.5, 11.5, 7, k > 0 ? 14 : 16);
          wall(28 * s, 27.5 * k, 9.5, 9.5, 10.2);
        }
        wall(s * 5.2, 17.6, 1.8, 5.4, 12);
        wall(s * 9, 9.8, 2.5, 3, 11);
        add('plinth', s * 5.7, -0.5, 1.35, 1.35, -1);
        add('pool', s * 8, 42, 3.3, 6.3, -1);
        for (const z of [30, 52]) lamp(s * 12.8, z);
        for (const z of [40, 46]) seat(s * 14, z);
        for (const z of [44, 51, 58]) {
          tree(s * 19, z, 8.5);
          tree(s * 31, z, 9.6, 'plane');
        }
      }
      break;
    case 'bazaar':
      yard(0, -7, 24, 14);
      yard(0, 20, 16, 3);
      wall(0, -16.3, 17, 1.8, 5.2);
      wall(0, 20.5, 16, 2.5, 5.7);
      wall(14, 12.5, 2.5, 5.5, 5.7);
      for (const s of sides) {
        wall(s * 20.5, -8.7, 3.5, 4.2, 6);
        for (let j = -2; j <= 2; j++) add('stall', 6.6 * j, s < 0 ? -12 : -6, 2.45, 0.53, 0, j + (s > 0 ? 4 : 2));
        lamp(s * 15, 1);
      }
      for (let i = -5; i <= 5; i += 2) post(i * 3.3, -4.4, 4.6);
      break;
    case 'pitch':
      yard(0, 0, 11, 21);
      for (const s of sides) {
        for (const k of sides) {
          add('', k * 1.8, s * 18.7, 0.08, 0.75);
          add('', k * 10.5, s * 11.1, 0.09, 8.9);
          add('', k * 5.25, s * 20, 5.25, 0.09);
        }
        add('', 0, s * 19.45, 1.8, 0.07);
      }
      break;
    case 'pardis':
      yard(6, 10, 57, 39);
      yard(56, 0, 18, 28);
      wall(-34, 0, 20, 20, 16, 'panel');
      wall(-31, 0, 6, 26, 22, 'slate');
      wall(23, 0, 9, 19, 16, 'panel');
      wall(35, 0, 3, 9, 10, 'slate');
      wall(55.5, -1, 17.5, 16, 13, 'panel');
      wall(55, -1, 5.7, 27, 18, 'slate');
      wall(0, -18, 14, 1, 24, 'slate');
      add('', 0, -12.7, 14, 4.3);
      for (const s of sides) {
        wall(s * 9.5, 19.6, 4.5, 0.4, 13, 'glass');
        add('mask', s * 14, 29, 1.95, 1.95, -1);
        for (let j = 0; j < 8; j++) add('chairs', s * 7.1, -3 + j * 2.25, 4.9, 0.45);
        for (const z of [33, 44]) {
          lamp(s * 19, z);
          tree(s * 24, z, 9, 'plane');
        }
      }
      break;
    case 'gym':
      yard(0, -1, 17, 10);
      room(0, 0, 8, 7.5, 2.5, 5.8);
      wall(-13, -2.5, 5, 7.5, 7);
      wall(12, 0, 4, 7.5, 6.2);
      add('', 0, -1, 3.65, 3.65, 2.15);
      for (const s of sides) {
        add('', s * 6.7, -1, 0.55, 4.6);
        seat(s * 5.9, 5.2);
      }
      break;
    case 'olive':
      yard(0, 1, 7.8, 12);
      room(0, -1.5, 7, 7.5, 4.1, 5);
      add('', 0, -5.8, 5.5, 2.8);
      for (const s of sides) {
        lamp(s * 6, 9.5);
        for (const z of [-0.5, 2]) add('chairs', s * 3.35, z, 1.95, 0.45);
      }
      break;
    case 'books':
      yard(0, 1, 9, 12);
      room(0, 0, 8.2, 7, 3, 5, 'ivory');
      for (const s of sides) {
        add('', s * 7.2, 0, 0.55, 6.6);
        add('', s * 3.7, -0.7, 1.4, 2.3);
        lamp(s * 6.5, 10);
        tree(s * 8, 14, 7.2);
      }
      break;
    case 'garden':
      yard(1, 1, 21, 17);
      add('', 0, 0, 2.4, 2.4, -1);
      add('', -6, 10, 1.8, 0.12);
      for (const s of sides) {
        add('', s * 10, -2, 3.6, 2.4);
        for (const k of sides) {
          lamp(s * 5, k * 7);
          seat(s * 15, k * 7);
        }
        for (let j = -2; j <= 2; j++) tree(s * 18, j * 7, 8 + Math.cos(j), j % 2 ? 'plane' : 'cypress');
      }
      break;
    case 'flowers':
      yard(0, 0, 8.8, 32);
      for (const s of sides) {
        for (let i = -4; i <= 4; i++) post(8.35 * s, i * 7.8, 4.2);
        for (let i = -3; i <= 3; i++) add('blooms', 4.8 * s, i * 8.6, 2.1, 3.45, 0, i + (s > 0 ? 5 : 3));
      }
      break;
    case 'trades':
      yard(0, 1, 10, 14);
      room(0, 0, 6.25, 6.25, 3.85, 5);
      add('', 0, -4.3, 2.5, 0.58);
      for (const s of sides) {
        lamp(s * 5.5, 10);
        add('', s * 3.6, 0.4, 1.2, 1.2, -1);
        tree(s * 8.8, -3, 8);
        tree(s * 8.8, 5, 7.5);
      }
      break;
    case 'pool':
      yard(0, 0, 7, 7);
      add('', 0, 0, 6, 6);
      add('', -4.7, 8, 1.75, 0.15);
      for (const s of sides) {
        for (const k of sides) lamp(s * 6.7, k * 6.7);
        seat(s * 9, 0);
        for (const z of [-6, 2, 9]) tree(16 * s, z, 7.5 + s, 'plane');
      }
      break;
    case 'band':
      yard(0, -4, 22, 19);
      add('', 0, -14, 10, 5);
      for (const s of sides) {
        lamp(17 * s, -8);
        lamp(12 * s, 10);
        for (const z of [-17, -9, 0, 9]) tree(23 * s, z, 9, z ? 'plane' : 'cypress');
      }
      break;
  }
  const l = { items, solids, yards };
  cache.set(q, l);
  return l;
}

export function blocked(x, z, drive = false) {
  if (x < bounds[0] || z < bounds[1] || x > bounds[2] || z > bounds[3]) return false;
  for (const q of venues) {
    const dx = x - q.x, dz = z - q.z;
    if (Math.abs(dx) > q.radius || Math.abs(dz) > q.radius) continue;
    const u = q.c * dx + q.s * dz, v = q.c * dz - q.s * dx;
    const { yards, solids } = layout(q);
    if (drive) for (const [a, b, w, d] of yards)
      if (Math.abs(u - a) < w && Math.abs(v - b) < d) return true;
    const pad = drive ? 0.7 : 0.16;
    for (const [a, b, w, d, shape] of solids) {
      const rx = Math.abs(u - a), rz = Math.abs(v - b);
      if (rx > w + pad || rz > d + pad) continue;
      if (!shape || (shape < 0 ? (rx / (w + pad)) ** 2 + (rz / (d + pad)) ** 2 < 1 :
        rx + rz < w + d - shape + pad * 1.4)) return true;
    }
    if (q.id === 'band') {
      // Five curved benches split by a central and two radial aisles.
      const r = Math.hypot(u, v + 16), angle = Math.abs(Math.atan2(u, v + 16));
      const row = Math.round((r - 16) / 2.25);
      if (row >= 0 && row < 5 && Math.abs(r - 16 - row * 2.25) < 0.46 + pad &&
        angle > 0.08 && angle < 0.99 && Math.abs(angle - 0.54) > 0.05) return true;
    }
  }
  return false;
}
