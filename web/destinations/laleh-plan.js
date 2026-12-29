// Metres east / south. The anchor is searchable; the last tuple is the
// pedestrian approach (eye x,z, look-at x,z and pitch). See docs/destinations/laleh.md.
export const bounds = [-903, -1646, -365, -890];

const stops = [
  ['Laleh Park', 'پارک لاله', -686, -1144, 'park',
    'Central fountain · tulips and the circular promenade',
    'بوستان لاله آبنمای مرکزی Park-e Laleh Farah Park Keshavarz Boulevard',
    [-679, -1182, -686, -1144, 0.015]],
  ['Abu Rayhan Biruni Fountain', 'آبنمای ابوریحان بیرونی', -803, -972, 'landmark',
    'Laleh Park · bronze astronomer and celestial orbit',
    'ابوریحان بیرونی تندیس ابوریحان Al-Biruni Abureyhan Birouni',
    [-809, -958, -803, -972, 0.12]],
  ['Laleh Stepped Fountains', 'آبنمای پلکانی پارک لاله', -729, -1085, 'view',
    'Twin cascades · the walk from Biruni to the central pool',
    'آبنماهای پلکانی آبنمای پله ای Persian garden',
    [-747, -1069, -733, -1079, -0.08]],
  ['English Garden · Laleh Park', 'باغ انگلیسی پارک لاله', -589, -1117, 'park',
    'Flower borders and an open octagonal summerhouse',
    'باغ انگلیسی Bagh-e Englisi',
    [-586, -1102, -589, -1117, 0.055]],
  ['Japanese Garden · Laleh Park', 'باغ ژاپنی پارک لاله', -405, -1038, 'park',
    'Stream walk · red footbridge, stone lanterns and maples',
    'باغ ژاپنی Bagh-e Japoni Hejab',
    [-397, -1013, -397, -1030, -0.047]],
  ['Omar Khayyam Statue', 'تندیس عمر خیام', -510, -1295, 'landmark',
    'Laleh Park · the seated poet with his book',
    'مجسمه حکیم عمر خیام نیشابوری Hakim Omar Khayam Khayyam Neyshaburi',
    [-514, -1286, -510, -1295, 0.09]],
  ['Laleh Handicrafts Market', 'بازارچه خوداشتغالی پارک لاله', -874, -1433, 'shop',
    'Kargar · kilims, glazed pottery, gems and Fuman cookies',
    'بازارچه لاله بازار صنایع دستی Bazaar Bazarcheh Laleh Park',
    [-875.2, -1416, -873, -1430, 0.01]],
  ['Laleh Open-Air Theatre', 'آمفی تئاتر روباز لاله', -720, -1413, 'theater',
    'Park amphitheatre · fan seating and a canopied stage',
    'آمفی‌تئاتر روباز پارک لاله Open Air Theater Amphitheater',
    [-720, -1406, -720, -1425, 0.093]],
  ['Kanoon Puppet Theatre', 'مرکز تئاتر عروسکی کانون', -571, -1270, 'theater',
    'Laleh Park · children’s theatre and puppet foyer',
    'کانون پرورش فکری کودکان و نوجوانان Kanoon Parvaresh Children Theater Kanun',
    [-568, -1246, -567, -1260, 0.12]],
  ['Laleh Topiary Garden', 'باغ توپیاری پارک لاله', -629, -1508, 'park',
    'Clipped birds, spirals and patterned beds on the north walk',
    'باغ توپیاری شمشاد Topiary Garden',
    [-629, -1497, -629, -1508, 0.045]],
  ['Laleh Chess Tables', 'میزهای شطرنج پارک لاله', -732, -1490, 'park',
    'North grove · chess and outdoor table tennis',
    'شطرنج پینگ پنگ تنیس روی میز Ping Pong',
    [-731.5, -1485, -733.5, -1490, -0.115]],
  ['Laleh Sports Courts', 'زمین‌های ورزشی پارک لاله', -657, -1411, 'park',
    'Basketball and volleyball by the running path',
    'بسکتبال والیبال Laleh Park sport',
    [-653, -1403, -657, -1424, 0.065]],
  ['Laleh Skating Rink', 'زمین اسکیت پارک لاله', -686, -1618, 'park',
    'North end · slalom lanes and the roller rink',
    'پیست اسکیت Park Laleh roller skating',
    [-680.6, -1602.7, -686.5, -1617.5, -0.037]],
  ['Laleh Football Pitch', 'زمین چمن مصنوعی پارک لاله', -741, -1581, 'park',
    'Five-a-side pitch above the tree-lined loop',
    'فوتبال زمین چمن artificial turf soccer futsal',
    [-738, -1580, -762, -1575, 0.01]],
  ['Laleh Walking Loop', 'مسیر پیاده‌روی و دوچرخه پارک لاله', -668, -1395, 'park',
    'Cycle and walking paths · the bend below the amphitheatre',
    'مسیر اختصاصی پیاده روی و دوچرخه Laleh Park running trail',
    [-681, -1373, -698, -1395, 0.025]],
  ['Laleh Park · Keshavarz Walk', 'پیاده‌راه لاله در بلوار کشاورز', -750, -929, 'park',
    'South promenade · the flower walk towards Biruni',
    'بلوار کشاورز ورودی جنوبی Keshavarz Blvd',
    [-736, -931, -762, -927, 0.018]],
];

export const places = stops.map(s => s.slice(0, 7));
export function view([x, z]) {
  const stop = stops.find(s => Math.abs(x - s[2]) < 1.1 && Math.abs(z - s[3]) < 1.1);
  if (!stop) return;
  const [u, v, a, b, pitch] = stop[7];
  return { p: [u, v], heading: Math.atan2(a - u, v - b), pitch };
}

// Two groups of imagery-derived stalls, the lens-shaped amphitheatre and
// Kanoon's multi-wing outline. Never clear a whole park, block or museum lot.
const remodel = [[-878, -1420], [-870, -1419], [-721, -1396], [-572, -1254]];
export function lot(x, z, points) {
  if (x < -889 || x > -545 || z < -1445 || z > -1250) return false;
  if (points?.length) return remodel.some(([a, b]) => points.some(p => p[0] === a && p[1] === b));
  return (Math.abs(x + 882) < 3 && Math.abs(z + 1414) < 3) ||
    (Math.abs(x + 862) < 4 && Math.abs(z + 1422) < 4) ||
    (Math.abs(x + 720) < 3 && Math.abs(z + 1414) < 3) ||
    (Math.abs(x + 569) < 5 && Math.abs(z + 1270) < 4);
}

// Shared layouts for geometry and collision. Local +Z points toward the
// visitor; angle is clockwise in the ground plane, dimensions in metres.
export const cascades = [[-775, -1013, 45.5, 0.582], [-730.5, -1081, 38, 0.558]];
export const stalls = [];
for (const [i, z] of [-1410, -1415, -1420, -1431, -1436, -1441, -1446].entries()) {
  stalls.push([-879, z, -Math.PI / 2, i % 5], [-869, z, Math.PI / 2, (i + 3) % 5]);
}
for (const [i, x] of [-864, -859, -854].entries()) {
  // The retained shop to the northeast clips the last northern bay.
  if (i < 2) stalls.push([x, -1431, 0, i + 1]);
  stalls.push([x, -1420, Math.PI, (i + 4) % 5]);
}
export const ponds = [
  [[-412,-1022],[-406,-1027],[-404,-1030],[-394,-1032],[-390,-1032],[-389,-1028],
    [-386,-1025],[-387,-1024],[-401,-1021],[-411,-1019]],
  [[-442,-1078],[-444,-1091],[-440,-1100],[-424,-1104],[-414,-1109],[-414,-1108],
    [-425,-1100],[-434,-1096],[-435,-1090],[-433,-1082],[-434,-1078],[-438,-1076]],
  [[-389,-995],[-394,-995],[-396,-998],[-391,-1006],[-392,-1009],[-395,-1008],
    [-402,-996],[-403,-993],[-393,-981],[-386,-981],[-385,-987]],
  [[-379,-993],[-376,-999],[-377,-1004],[-379,-1008],[-383,-1010],[-389,-1008],
    [-389,-1006],[-386,-1003],[-382,-999],[-384,-996],[-382,-993]],
];
export const birds = [[-629, -1509, 1.3], [-638, -1514, 0.87], [-621, -1502, 0.87]];
export const tables = [];
for (const x of [-739, -734, -729])
  for (const z of [-1495, -1490, -1485]) tables.push([x, z, false]);
for (const z of [-1496, -1490, -1484]) tables.push([-720, z, true]);
export const rink = [-686.5, -1617.5, -0.38];
export const pitch = [-746, -1582, -0.403];
export const bleachers = [];
for (let i = 0; i < 7; i++) {
  const r = 7.4 + i * 1.83;
  for (const s of [-1, 1]) {
    const gap = Math.asin(1.35 / r);
    bleachers.push([r, s * gap, s * (Math.asin((6 + i * 0.44) / r) - gap)]);
  }
}
export const kiosks = [ // full-width wings either side of the open puppet foyer
  [-578.5, -1269, 12, 24], [-555, -1267, 12, 18],
  [-566.75, -1276.5, 11.5, 7], [-566.75, -1271.6, 8, 2.8],
];
export const gazeboPosts = Array.from({length: 8}, (_, i) => {
  const a = (i + 0.5) * Math.PI / 4;
  return [-589 + 4.25 * Math.cos(a), -1117 + 4.25 * Math.sin(a)];
});

export function offset(x, z, a, u, v) {
  return [x + u * Math.cos(a) - v * Math.sin(a), z + v * Math.cos(a) + u * Math.sin(a)];
}

// Small, static bins; collision must work without a DOM, terrain or renderer.
const bins = new Map();
const key = (x, z) => Math.floor(x / 16) * 256 + Math.floor(z / 16);
function solid(x, z, width, depth = 0, a = 0) {
  const r = Math.hypot(width, depth) / 2 + 0.6;
  const q = { x, z, w: width / 2, d: depth / 2, c: Math.cos(a), s: Math.sin(a) };
  for (let i = Math.floor((x - r) / 16); i <= Math.floor((x + r) / 16); i++)
    for (let j = Math.floor((z - r) / 16); j <= Math.floor((z + r) / 16); j++) {
      const k = i * 256 + j;
      if (!bins.has(k)) bins.set(k, []);
      bins.get(k).push(q);
    }
}
solid(-686, -1144, 61.2);
solid(-803, -972, 18.6);
solid(-510, -1295, 3.8);
for (const [x, z, l, a] of cascades) solid(x, z, 4.15, l, a);
for (const [x, z, a] of stalls) solid(x, z, 4.7, 3.7, a);
for (const box of kiosks) solid(...box);
for (const [x, z, r] of birds) solid(x, z, 2.5 * r);
for (const p of gazeboPosts) solid(...p, 0.29);
for (const [x, z, ping] of tables) {
  solid(x, z, ping ? 2.75 : 0.89, ping ? 1.53 : 0.89);
  if (!ping) for (const s of [-1, 1]) solid(x + s * 0.96, z, 0.43, 0.89);
}
solid(-720, -1425.5, 14, 8);
for (const s of [-1, 1]) {
  solid(-397 + 1.45 * s, -1026, 0.19, 14);
  for (const t of [-1, 1]) solid(-397 + 2.14 * s, -1026 + 7.42 * t, 0.6);
  for (let i = -2; i <= 2; i++) solid(...offset(-750, -929, -0.15, i * 5.1, s * 2.29), 0.31);
  solid(-657, -1411 + 15.1 * s, 0.33);
  solid(...offset(...pitch, s * 19.1, 0), 0.11, 3.7, pitch[2]);
  for (const t of [-1, 1]) solid(...offset(...pitch, s * 18, t * 1.8), 0.11);
  solid(...offset(...rink, s * 7.4, 0), 0.15, 22, rink[2]);
  for (const t of [-1, 1]) solid(...offset(...rink, s * 4.7, t * 11), 5.4, 0.15, rink[2]);
}
solid(-630, -1411, 0.18, 10.1);

function inPond(x, z, outline) {
  let inside = false, a = outline.at(-1);
  for (const b of outline) {
    if (a[1] > z !== b[1] > z &&
      x < a[0] + (z - a[1]) * (b[0] - a[0]) / (b[1] - a[1])) inside = !inside;
    a = b;
  }
  return inside;
}

export function blocked(x, z, drive = false) {
  if (x < bounds[0] || x > bounds[2] || z < bounds[1] || z > bounds[3]) return false;
  const pad = drive ? 0.55 : 0.12;
  const bucket = bins.get(key(x, z));
  if (bucket) for (const q of bucket) {
    const u = x - q.x, v = z - q.z;
    if (q.d ? Math.abs(q.c * u + q.s * v) < q.w + pad && Math.abs(q.c * v - q.s * u) < q.d + pad
      : u * u + v * v < (q.w + pad) ** 2) return true;
  }
  if (x > -731 && x < -709 && z > -1419 && z < -1401) {
    const r = Math.hypot(x + 720, z + 1421), a = Math.atan2(x + 720, z + 1421);
    if (bleachers.some(([d, start, span]) => Math.abs(r - d) < 0.36 + pad &&
      Math.abs(a - start - span / 2) < Math.abs(span) / 2 + pad / d)) return true;
  }
  if (x > -445 && x < -375 && z > -1110 && z < -980) {
    if (Math.abs(x + 397) < 1.45 && Math.abs(z + 1026) < 7) return false;
    return ponds.some(p => inPond(x, z, p));
  }
  return false;
}
