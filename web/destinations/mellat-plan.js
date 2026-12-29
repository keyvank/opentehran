// The same little surveying frames drive the geometry, doors, collision and views.
// Angles turn local +X toward +Z. Visitors generally arrive from local +Z.
export const bounds = [587, -8990, 1345, -8410];
export const frames = {
  gate: [1142, -8598, -1.285],
  falls: [960, -8683, -0.974],
  engine: [885, -8707, 0.41],
  tables: [1099, -8695, 0.17],
  flower: [908, -8578, 0],
  cinema: [681, -8489, 0.935],
  motion: [616, -8650, -0.38],
  plants: [1065, -8516.5, 0.42],
  bazaar: [1246, -8632, 1.733],
  jam: [1307, -8958, 1.73],
  cafe: [830, -8779, 0.52],
  birds: [781, -8731, 0],
  deer: [757, -8759, 0.32],
  lake: [0, 0, 0],
};
export function world([x, z, a], u, v) {
  return [x + u * Math.cos(a) - v * Math.sin(a), z + u * Math.sin(a) + v * Math.cos(a)];
}
function local([x, z, a], u, v) {
  const c = Math.cos(a), s = Math.sin(a);
  return [(u - x) * c + (v - z) * s, (v - z) * c - (u - x) * s];
}

// pin / local eye / local target / pitch. Keep the existing map pin for Mellat Park.
const stops = [
  ['gate', [929, -8680], [0, 19], [0, -9], 0.062,
    'Mellat Park', 'پارک ملت', 'park', 'Valiasr · Tulip promenade', 'بوستان ملت شاهنشاهی Mellat Park Valiasr entrance'],
  ['cinema', [681, -8491], [15, -52], [-1, 0], 0.158,
    'Mellat Cineplex', 'پردیس سینمایی ملت', 'cinema', 'Niayesh · The glass wave and open lobby', 'Mellat Cinema Complex Pardis cinema gallery Melat پردیس سینما گالری ملت'],
  ['cinema', [699, -8467], [27, 0], [51, 0], -0.02,
    'Mellat Cineplex · Screening Hall', 'سالن سینمای ملت', 'cinema', 'Screen 1 · A short film of the Alborz', 'Mellat cinema auditorium سالن نمایش'],
  ['cinema', [659, -8518], [-21, -1], [-41, 0], 0.09,
    'Mellat Gallery', 'گالری ملت', 'museum', 'Cinema gallery · Poster and sculpture exhibition', 'Mellat Art Gallery نگارخانه ملت'],
  ['falls', [960, -8683], [0, 27], [0, -6], 0.093,
    'Mellat Park · Cascade of Poets', 'آبنما و تندیس‌های مشاهیر پارک ملت', 'landmark',
    'The stepped water garden · Busts of poets and scholars', 'تندیس مشاهیر پلکان پارک ملت Ferdowsi Hafez Saadi'],
  ['falls', [936, -8700], [6, -19.8], [0, -30], 0.155,
    'Mother Statue · Mellat Park', 'مجسمه مادر پارک ملت', 'landmark', 'Upper garden · Mother and child', 'تندیس مادر Madar sculpture'],
  ['lake', [886, -8770], [936.5, -8740.5], [886, -8779], 0.046,
    'Mellat Park Lake', 'دریاچه پارک ملت', 'view', 'East shore · Musical fountain', 'استخر موزیکال آبنمای موزیکال Musical fountain Melat Lake'],
  ['cafe', [820, -8787], [8, 15.5], [-1, -3], 0.067,
    'AQU Island Restaurant', 'رستوران آکو پارک ملت', 'food', 'Mellat Lake · The island terrace', 'AQU Restaurant AQU Fast Food رستوران جزیره ملت'],
  ['lake', [895, -8852], [928, -8867], [872, -8832], 0.025,
    'Mellat Lake Footbridge', 'پل دریاچه پارک ملت', 'view', 'North bank · Walk over the lake', 'پل پیاده رو پارک ملت'],
  ['engine', [885, -8707], [5.6, 9.6], [0.5, 0], 0.023,
    'Tehran–Rey Steam Locomotive', 'ماشین دودی پارک ملت', 'landmark', 'Mellat Park · The railway to Rey', 'لوکوموتیو قطار بخار ماشین دودی تهران ری Tubize train'],
  ['birds', [781, -8731], [-1, 19], [0, 0], 0.135,
    'Mellat Park Aviary', 'باغ پرندگان پارک ملت', 'park', 'Zoo · The circular bird garden', 'Mellat Park Zoo باغ وحش پارک ملت پرندگان'],
  ['deer', [759, -8758], [4, 17], [-2, 1], 0.046,
    'Mellat Park · Gazelle Garden', 'محوطه آهوان پارک ملت', 'park', 'Zoo · The west paddock', 'Mellat mammals آهو باغ وحش پستانداران'],
  ['flower', [908, -8578], [-2, 20], [0, 0], 0.069,
    'Mellat Park · Round Fountain', 'آبنمای گرد پارک ملت', 'park', 'South gardens · Rings of flowers', 'آب‌نما بوستان ملت حوض مدور'],
  ['plants', [1079, -8512], [11, 18], [6, 0], 0.067,
    'Mellat Plant Education Centre', 'مرکز آموزش و مشاوره گل و گیاه', 'park', 'Mellat Park · The glasshouses', 'Plants Education Consultation Centre greenhouse گلخانه پارک ملت'],
  ['tables', [1098, -8709], [0, 12], [-2, -2], -0.01,
    'Mellat Park · Table Tennis', 'میزهای تنیس پارک ملت', 'park', 'Valiasr gardens · Ping-pong and foosball', 'تنیس روی میز پینگ پنگ فوتبال دستی'],
  ['motion', [612, -8651], [3, 21], [0, 0], 0.235,
    'Mellat 4D Cinema', 'سینما چهار بعدی پارک ملت', 'cinema', 'West garden · Motion cinema', 'سینما ۴ بعدی ملت 4D cinema'],
  ['bazaar', [1234, -8636], [7, 45], [0, 21], 0.23,
    'Safaviyeh Bazaar', 'بازار صفویه', 'shop', 'Valiasr · Tiled portal and carpet arcade', 'Safavaiyeh Bazzar Safavieh Safaviyeh passage پاساژ صفویه'],
  ['jam', [1302, -8961], [14, 47.5], [-2, 23], 0.124,
    'Jam-e Jam Shopping Center', 'مرکز خرید جام جم', 'shop', 'Valiasr · The shopping promenade', 'Jam-E-Jam shopping center مجتمع تجاری جام جم'],
  ['jam', [1301, -8960], [0, 15], [-10, 4], 0.002,
    'Sahar Bakery · Jam-e Jam', 'نان سحر جام جم', 'food', 'Shopping arcade · Bread and pastries', 'نان سحر نانوایی Sahar Bakery'],
];
export const places = stops.map(([, [x, z], , , , en, fa, kind, subtitle, aliases]) =>
  [en, fa, x, z, kind, subtitle, aliases]);

export function view([x, z]) {
  for (const [site, [a, b], eye, look, pitch] of stops) {
    if (x !== a || z !== b) continue;
    const p = world(frames[site], ...eye), q = world(frames[site], ...look);
    return { p, heading: Math.atan2(q[0] - p[0], p[1] - q[1]), pitch };
  }
}

// Mapped shells only. In particular leave the lots on either side of the
// bazaar, the hospital and the adjacent BRT lanes intact.
const replaced = [
  [682.1, -8487.2], [685.5, -8513.5], [668.2, -8539.8],
  [616, -8650], [820.8, -8784.8], [836.3, -8777.2],
  [1075.8, -8512], [1055, -8521], [1234.8, -8633.2], [1306.8, -8957],
];
export function lot(x, z, points) {
  if (x < bounds[0] || x > bounds[2] || z < bounds[1] || z > bounds[3]) return false;
  // Use the arithmetic centroid even if the caller uses an area centroid.
  if (points?.length) {
    x = z = 0;
    for (const p of points) { x += p[0]; z += p[1]; }
    x /= points.length;
    z /= points.length;
  }
  return replaced.some(([u, v]) => Math.abs(x - u) < 1.7 && Math.abs(z - v) < 1.7);
}

// Interpolate paired glass curtain lines; both the section and the centre
// line change along the length of the building.
const wings = [
  [-60, -13.6, 14], [-42, -16.7, 16], [-27, -14.8, 12.3],
  [-12, -10.8, 9.5], [0, -8, 10.7], [12, -8.7, 14.5],
  [27, -11.2, 17.6], [42, -13.7, 18.3], [60, -14.7, 15.4],
];
export function edge(x, s) {
  let k = 1;
  while (k < wings.length - 1 && x > wings[k][0]) k++;
  const j = s < 0 ? 1 : 2, a = wings[k - 1], b = wings[k];
  return a[j] + (b[j] - a[j]) * ((x - a[0]) / (b[0] - a[0]));
}

// Approximate the missing water multipolygon, keeping both mapped bridge
// landings and the restaurant island dry. The two rings run in the same sense.
export const shore = [
  [793,-8800],[799,-8837],[803,-8872],[815,-8880],[834,-8878],[860,-8869],
  [888,-8861],[904,-8855],[922,-8821],[936,-8790],[939,-8770],[932,-8750],
  [920,-8728],[906,-8715],[891,-8707],[879,-8711],[871,-8723],[858,-8733],
  [838,-8741],[828,-8747],[813,-8736],[803,-8750],[797,-8772],
];
export const island = [
  [804,-8798],[815,-8815],[830,-8823],[843,-8823],[853,-8817],[863,-8797],
  [867,-8781],[861,-8769],[850,-8757],[831,-8751],[822,-8754],[814,-8764],[807,-8781],
];
// Include the short sloping ends built by Bridges, not just the mapped decks.
const footbridges = [
  [[808.7,-8723.3],[817.2,-8736.4],[825.5,-8749.2],[834,-8762.3]],
  [[924.4,-8864.8],[909.9,-8858.9],[902.5,-8855.9],[894.8,-8852.4],
    [873.5,-8839.8],[855.5,-8828.9],[853,-8826.9],[840.8,-8817.1]],
];
function onBridge(x, z, path) {
  for (let i=1;i<path.length;i++) {
    const [a,b] = path[i-1], dx = path[i][0]-a, dz = path[i][1]-b;
    const f = Math.max(0, Math.min(1, ((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)));
    if ((x-a-f*dx)**2 + (z-b-f*dz)**2 < 2.56) return true;
  }
  return false;
}
function contains(x, z, p) {
  let hit = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const [u, v] = p[i], [a, b] = p[j];
    if (v > z !== b > z && x < u + (a - u) * (z - v) / (b - v)) hit = !hit;
  }
  return hit;
}
export const tables = [[-7, -6], [-7, 1], [3.8, -6], [3.8, 1]];
export const poets = [
  ['فردوسی', 'Ferdowsi'], ['حافظ', 'Hafez'], ['سعدی', 'Saadi'], ['عطار', 'Attar'],
  ['ابوعلی سینا', 'Avicenna'], ['زکریای رازی', 'Razi'], ['شهریار', 'Shahriar'], ['کمال‌الملک', 'Kamal-ol-Molk'],
];
export const twins = [-1, 1];
export function blocked(x, z, drive = false) {
  if (x < bounds[0] || x > bounds[2] || z < bounds[1] || z > bounds[3]) return false;
  let u, v;
  const near = (a, b, w, h = w) => Math.abs(x - a) < w && Math.abs(z - b) < h;
  const box = (a, b, w, d) => Math.abs(u - a) < w && Math.abs(v - b) < d;
  const disk = (a, b, r) => (u - a) ** 2 + (v - b) ** 2 < r * r;
  if (near(681, -8489, 61, 65)) {
    [u, v] = local(frames.cinema, x, z);
    const a = Math.abs(u);
    if (a >= 21 && a < 60.2 && v > edge(u, -1) && v < edge(u, 1)) {
      if (drive || a > 55 || v < edge(u, -1) + 1.15 || v > edge(u, 1) - 1.15 ||
          (a < 22 && Math.abs(v) > 4)) return true;
      if (box(-39, 0, 2, 2) || box(-29, 7.3, 4, 1.2) || box(52, 0, 0.8, 9)) return true;
      if (box(38, 0, 8.5, 8) && Math.abs(v) > 1.42) return true;
    }
    return box(-12, -4.1, 3.65, 1.63) || box(-19, -21.4, 2.45, 2.05) ||
      box(-49, -21.5, 2.25, 1.9);
  }
  if (near(616, -8650, 22)) {
    [u, v] = local(frames.motion, x, z);
    return box(0, -1, 13.95, 13) && (v < 2.5 || Math.abs(u) > 8 || drive);
  }
  if (near(867, -8791, 77, 93) && contains(x, z, shore) && !contains(x, z, island)) {
    // The core bridge system supplies raised decks and ramps.
    return drive || !footbridges.some(path => onBridge(x, z, path));
  }
  if (near(830, -8779, 28)) {
    [u, v] = local(frames.cafe, x, z);
    if (box(-10.7, -1.7, 7.7, 5.2) || disk(6, -1.8, 2.2)) return true;
    if (drive && disk(6, -1.8, 8.2)) return true;
  }
  if (near(960, -8683, 39)) {
    [u, v] = local(frames.falls, x, z);
    return box(0, -0.5, 5.6, 16.4) || disk(0, -30, 2.2) ||
      poets.some((_, i) => box(i % 2 ? 11 : -11, 12 - (i >> 1) * 8, 0.79, 0.79));
  }
  if (near(885, -8707, 9)) {
    [u, v] = local(frames.engine, x, z);
    return box(0, 0, 5.7, 1.6);
  }
  if (near(781, -8731, 12)) return Math.hypot(x - 781, z + 8731) < 10.8;
  if (near(757, -8759, 16)) {
    [u, v] = local(frames.deer, x, z);
    return box(0, 0, 11.6, 8.1);
  }
  if (near(908, -8578, 12)) return Math.hypot(x - 908, z + 8578) < 11.65;
  if (near(1142, -8598, 54)) {
    [u, v] = local(frames.gate, x, z);
    if (box(0, -21, 2.42, 4.45) || box(0, -43, 2.42, 4.45) ||
        box(0, -3, 1.8, 2.2) || box(0, -32, 1.8, 2)) return true;
    if (box(-8, 1, 3.1, 0.65) || box(8, 1, 3.1, 0.65)) return true;
  }
  if (near(1099, -8695, 17)) {
    [u, v] = local(frames.tables, x, z);
    return tables.some(([a, b]) => box(a, b, 1.4, 0.82)) ||
      box(-7, 7.5, 1, 0.65) || box(3.8, 7.5, 1, 0.65);
  }
  if (near(1065, -8516.5, 26)) {
    [u, v] = local(frames.plants, x, z);
    for (const i of twins) {
      const a = Math.abs(u - i * 10.5);
      if (a < 8.15 && Math.abs(v) < 5.9 &&
        (drive || a > 7.8 || v < -5.6 || (v > 5.55 && a > 2.2) ||
        (a > 3 && a < 6.4 && Math.abs(v) < 3.5))) return true;
    }
  }
  if (near(1246, -8632, 29)) {
    [u, v] = local(frames.bazaar, x, z);
    if (box(0, 0, 22.65, 22.48)) return drive || Math.abs(u) > 9.25 ||
      v < -19 || (v > 16 && Math.abs(u) > 4.3) || disk(0, -1, 3.55);
  }
  if (near(1307, -8958, 32)) {
    [u, v] = local(frames.jam, x, z);
    if (box(0, 0, 15.4, 25.65)) return drive || v < -14 || Math.abs(u) > 12 ||
      (v > 18 && Math.abs(u) > 5) || box(-9, 5, 2.95, 1.24) || box(9, 4, 2.5, 7);
  }
  return false;
}
