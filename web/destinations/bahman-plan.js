// South Tehran. Each frame has a centre, clockwise survey angle and half
// extents; the public face is local +Z. This file must work without Three.
export const bounds = [-1770, 4990, 910, 8940];
export const places = [], sites = [];
const arrivals = new Map(), replaced = new Map();
const key = (x, z) => x * 16384 + z;
const sides = [-1, 1];

export function world(q, u, v) {
  return [q.x + u * q.c - v * q.s, q.z + u * q.s + v * q.c];
}

// Keep a second vertex as well: adjoining footprints can share a corner.
function site(id, x, z, degrees, a, b, corners = []) {
  const angle = degrees * Math.PI / 180;
  const q = { id, x, z, angle, c: Math.cos(angle), s: Math.sin(angle), a, b,
    radius: Math.hypot(a, b) + 2, signs: [], solids: [], furniture: [], apron: 0 };
  for (const [u, v, r, t] of corners) replaced.set(key(u, v), key(r, t));
  sites.push(q);
  return q;
}

export function lot(x, z, points) {
  if (!points || points.length < 2) return false;
  const next = replaced.get(key(points[0][0], points[0][1]));
  return next !== undefined && next === key(points[1][0], points[1][1]);
}

function pin(q, en, fa, x, z, kind, subtitle, aliases, [u, v, pitch, tx = 0, tz = 0]) {
  const p = world(q, u, v), [a, b] = world(q, tx, tz);
  const place = [en, fa, x, z, kind, subtitle, aliases];
  places.push(place);
  q.signs.push(place);
  arrivals.set(key(x, z), { x, z, p, heading: Math.atan2(a - p[0], p[1] - b), pitch });
}
export function view([x, z]) {
  const a = arrivals.get(key(x, z));
  if (a && a.x === x && a.z === z) return { p: [...a.p], heading: a.heading, pitch: a.pitch };
}

// Full widths and depths. Round fixtures use the same local centres in the
// collision-only plan and in the art, including during a cold fast travel.
function solid(q, x, z, w, d = w, round = false) {
  q.solids.push([x, z, w / 2 + 0.13, d / 2 + 0.13, round]);
  q.radius = Math.max(q.radius, Math.hypot(x, z) + (w + d) / 2 + 1);
}
function fit(q, tag, x, z, w, d = w, round = false) {
  q.furniture.push([tag, x, z, w, d]);
  solid(q, x, z, w, d, round);
}
function room(q, door, apron = 0) {
  const { a, b } = q;
  solid(q, 0, -b + 0.16, a * 2, 0.32);
  for (const i of sides) {
    solid(q, i * (a - 0.16), 0, 0.32, 2 * b);
    if (door < a) solid(q, i * (a + door) / 2, b - 0.16, a - door, 0.32);
  }
  q.door = door;
  q.apron = apron;
  q.radius += apron;
}

export function blocked(x, z, drive) {
  for (const q of sites) {
    const dx = x - q.x, dz = z - q.z;
    if (Math.abs(dx) > q.radius || Math.abs(dz) > q.radius) continue;
    const u = dx * q.c + dz * q.s, v = dz * q.c - dx * q.s;
    if (drive && Math.abs(u) < q.a && v > -q.b && v < q.b + q.apron) return true;
    if (drive && q.fields?.some(([cx, w, d]) => Math.abs(u - cx) < w && Math.abs(v) < d)) return true;
    if (drive && q.id === 'tennis' && Math.abs(u) < 16 && courts.some(z => Math.abs(v - z) < 8)) return true;
    for (const [a, b, w, d, round] of q.solids) {
      if (Math.abs(u - a) >= w || Math.abs(v - b) >= d) continue;
      if (!round || ((u - a) / w) ** 2 + ((v - b) / d) ** 2 < 1) return true;
    }
  }
  return false;
}

// The long workshop building and the two small projections from the north
// wing are distinct map features. Leave the service ranges behind them alone.
const works = site('works', -158, 5943, 6, 57, 26, [
  [-102,5976,-96,5919], [-158,5974,-165,5973],
]);
pin(works, 'Bahman Cultural Center', 'فرهنگسرای بهمن', -234, 5920, 'landmark',
  'Javadiyeh · From slaughterhouse to arts centre, 1991',
  'Bahman Farhangsara Farhang Sara Bahman Cultural Centre کشتارگاه جوادیه', [-8, 63, 0.21, 1, 25]);
pin(works, 'Bahman Swimming Pool', 'استخر فرهنگسرای بهمن', -175, 5929, 'stadium',
  'West shed · Lane ropes under the old roof trusses', 'Estakhr Bahman استخر بهمن', [-38, 24, 0.07, -38, -7]);
pin(works, 'Khajeh Nasir Science Hall', 'تالار علوم و فنون خواجه نصیر طوسی', -120, 5943, 'museum',
  'East shed · Kinetic brass orrery', 'Bahman Tusi Toosi کاوشکده فرهنگسرای بهمن', [36, 14, 0.15, 38, -4]);
works.apron = 9;
solid(works, 0, -25.8, 114, 0.4);
for (const x of [-57, -19, 19, 57]) solid(works, x, 0, 0.48, 52);
for (const x of [-38, 0, 38]) for (const i of sides)
  solid(works, x + i * 12.5, 25.7, 13, 0.6);
solid(works, -38, -1, 24, 39);
solid(works, 38, -4, 6.4, 6.4, true);
solid(works, 23, 29, 5);
solid(works, 19, 29, 0.85, 0.45);
for (const i of sides) {
  fit(works, 'exhibit', i * 12, 0, 4, 4);
  fit(works, 'bed', i * 11, 33, 6, 2, true);
  fit(works, 'lamp', i * 7, 33, 0.4);
}
const north = site('north', -233, 5865, 5.7, 19.65, 14, [
  [-255,5877,-252,5856], [-249,5878,-250,5891], [-226,5880,-227,5893], [-234,5895,-233,5892],
]);
pin(north, 'Chaplin Cinema', 'سینما چاپلین', -247, 5896, 'cinema',
  'Bahman · Follow the chasing bulbs to the screening room', 'Chaplin’s Cinema Bahman چاپلین', [-10, 52, 0.18, -11.5, 36]);
pin(north, 'Shahid Fahmideh Library', 'کتابخانه شهید فهمیده', -227, 5896, 'landmark',
  'Bahman · Books and reading desks in the north wing', 'Fahmide Bahman Baran باران', [10, 49, 0.21, 11.5, 36]);
room(north, 20, 23);
solid(north, 0, 0, 0.45, 28);
for (const i of sides) {
  solid(north, i * 3, 13.8, 6, 0.4);
  solid(north, i * 18.5, 13.8, 3, 0.4);
  for (const j of sides) {
    solid(north, i * 11.5 + j * 5.5, 25, 0.36, 22);
    solid(north, i * 11.5 + j * 3.8, 35.8, 3.4, 0.4);
    fit(north, 'seats', -10 + j * 4.1, i * 3.6, 5.4, 5.4);
  }
  fit(north, 'books', 11.5 + i * 4.8, 25, 0.7, 16);
  fit(north, 'desks', 10 + i * 4, 0, 3.4, 9);
}
solid(north, -10, -12.8, 16, 2);

function court(id, x, z, angle, a, b, corners) {
  const q = site(id, x, z, angle, a, b, corners);
  room(q, 4.5, 5);
  for (const i of sides) solid(q, i * 14.8, 0, 0.55);
  solid(q, 0, 0.9 - b, 2 * a - 2, 1.8);
  return q;
}
const fadak = court('fadak', -55, 5931, 185, 23, 10.4, [[-79,5940,-78,5918]]);
pin(fadak, 'Fadak Sports Hall', 'سالن ورزشی فدک', -60, 5933, 'stadium',
  'Bahman · Walk onto the basketball court', 'Fadak Gym سالن فدک', [2, 28, 0.19, 0, 10]);
const food = site('food', -24, 5946, 2, 5.9, 3.8, [[-14,5951,-26,5929]]);
pin(food, 'Bahman Food Court', 'فودکورت بهمن', -22, 5946, 'food',
  'Street terrace · Grill and samovar', 'Foodcourt Bahman فود کورت', [1, 13, 0.073]);
solid(food, 0, -1, 11.8, 5.6);
const bookshop = site('bookshop', -17, 5871.6, 62, 5.6, 3.3);
pin(bookshop, 'Bahman Book City', 'شهر کتاب بهمن', -26, 5868, 'shop',
  'Bahman · Bookshop in the bend of the street', 'Shahr-e Ketab Bahman شهرکتاب بهمن', [-1, 7, 0.32, 0, 3]);
room(bookshop, 1.65, 3);
for (const i of sides) fit(bookshop, 'books', i*4.68, 0, 0.73, 5.2);
const zur = site('zur', -11, 5972, 0, 6.7, 7.9);
pin(zur, 'Jahan Pahlavan Zurkhaneh', 'زورخانه جهان پهلوان', -8, 5973, 'stadium',
  'Bahman · Octagonal exercise ring, bell and wooden mils', 'Zurkhane Zoorkhaneh ورزش باستانی', [1, 21, 0.22, 0, 7]);
room(zur, 2.2, 5);
for (const i of sides) solid(zur, i*5.56, 0, 1, 10.4);

const tea = site('tea', -350, 6036, 0, 41, 41);
pin(tea, 'Bahman Tea Garden', 'چای باغ بهمن', -350, 6036, 'cafe',
  'Western garden · Tea pavilion on the radial walks', 'Bahman Chay Bagh چای‌باغ', [-4, 24, 0.105]);
solid(tea, 0, -2.6, 11, 5);
const rotunda = site('rotunda', -276, 6160, 180, 21, 21, [[-264,6178,-258,6173]]);
pin(rotunda, 'Fadak Hall', 'تالار فدک', -276, 6163, 'theater',
  'Bahman · Ribbed drum, gilded lantern and stage', 'Talar Fadak تالار بهمن', [-8, 50, 0.185, 0, 16]);
solid(rotunda, 0, -12, 23, 8);
for (let i = 0; i < 32; i++) {
  const t = (i + 0.5) * Math.PI / 16;
  solid(rotunda, 20.25 * Math.sin(t), 20.25 * Math.cos(t), 0.66);
}
for (const i of sides) fit(rotunda, 'seats', 7 * i, 3, 8, 9);

function market(id, x, z, angle, a, b, corners) {
  const q = site(id, x, z, angle, a, b, corners);
  room(q, 3, 3);
  for (const i of sides) for (const j of sides)
    fit(q, 'stall', i * (a / 2 + 1), j * 3.3, a - 4.5, 1.7);
  return q;
}
const bazaar = market('bazaar', -94.5, 6299.5, 187, 20, 8.5, [[-76,6311,-73,6293]]);
pin(bazaar, 'Bahman Fruit & Vegetable Market', 'بازار میوه و تره‌بار بهمن', -91, 6302, 'shop',
  'South gate · Citrus, melons and woven baskets', 'Bahman Bazaar Meyveh Tarebar میوه و تره بار', [-3, 24, 0.13, 0, 8]);

// Street corners along the surviving neighbourhood grid in Javadiyeh.
const grill = site('grill', -509, 5035, -63, 17, 4.8, [[-507,5054,-496,5049]]);
pin(grill, 'Javadiyeh Jigaraki Row', 'راسته جگرکی‌های جوادیه', -516, 5010, 'food',
  'Bridge approach · Rows of charcoal braziers', 'Javadieh Jigar Sara جگرسرا', [-5, 10.2, 0.11, 0, 4.5]);
solid(grill, 0, -0.5, 34, 8.6);
const mosque = site('mosque', -509, 5433.5, -31, 8.9, 9.5, [[-496,5437,-512,5447]]);
pin(mosque, 'Hemmatiyeh Mosque', 'مسجد همتیه', -507, 5434, 'landmark',
  'Javadiyeh · Tiled portal and prayer rugs', 'Hemmatieh Hemmatiye جوادیه', [4.1, 21.8, 0.32, 0, 8]);
room(mosque, 2.6, 2.9);
const yas = site('yas', -693, 5649, -27, 4.6, 3.1, [[-700,5646,-696,5655]]);
pin(yas, 'Gol-e Yas Kebab', 'کلبه کباب گل یاس', -698, 5650, 'food',
  'Javadiyeh · Corner kebab counter', 'Gol Yas Kebab Javadieh کبابی', [6.3, 14.5, 0.11, 0, 1.5]);
solid(yas, 0, -0.8, 9.2, 4.6);
const tennis = site('tennis', -1480, 5501, 8, 20, 11);
pin(tennis, 'Velayat Park Tennis Courts', 'زمین تنیس پارک ولایت', -1477, 5503, 'stadium',
  'Former airfield · Red clay courts and a practice rally', 'Velayat Tennis Velayat Park بوستان ولایت', [12, 9.2, 0.018]);
export const courts = [-21, 0, 27, 47];
for (const z of courts) solid(tennis, 0, z, 0.09, 12.6);
solid(tennis, 0, -8.67, 12, 0.15);
for (const z of courts) for (const i of sides) solid(tennis, i*15, z-7.4, 0.55);
tennis.radius = 66;

// Nazi Abad. The central arcade of Lotus Mall follows the long axis.
const lotus = site('lotus', 436, 6766, 187, 31, 64, [[415,6693,412,6713]]);
pin(lotus, 'Lotus Mall', 'لوتوس مال', 429, 6704, 'shop',
  'Nazi Abad · Walk through the petal canopy into the atrium', 'Lotusmall Lotus Mal نازی آباد', [8, 91, 0.27, 0, 64]);
pin(lotus, 'Lotus Mall Cineplex', 'پردیس سینمایی لوتوس مال', 430, 6811, 'cinema',
  'Nazi Abad · Cinema foyer at the south end of the arcade', 'Lotus Cinema پردیس لوتوس', [3, -18, 0.12, 0, -42]);
lotus.apron = 7;
for (const i of sides) {
  solid(lotus, 21 * i, 0, 20, 128);
  solid(lotus, 10.51 * i, 15, 1, 91);
  solid(lotus, i * 8.6, 62, 5.2, 4);
  for (const z of [40, 13, -13]) fit(lotus, 'bed', 7.5 * i, z, 2.7, 6, true);
  fit(lotus, 'seats', 5.7 * i, -51, 6.4, 8);
}
solid(lotus, 0, -62, 22, 4);
lotus.radius = 88;
const field = site('field', 697, 6607, 7.3, 29, 55, [
  [755,6559,740,6557], [744,6655,747,6617],
]);
pin(field, 'Shahid Marghoubkar Sports Complex', 'مجموعه ورزشی شهید مرغوبکار', 708, 6607, 'stadium',
  'Nazi Abad · Blue training ground and twin pitches', 'Marghubkar Morghoubkar Esteghlal مرغوب کار استقلال', [-16, 17, 0.05, 38, -6]);
const ground = site('ground', -490, 8110, -1.5, 41, 65);
pin(ground, 'Qianouri Stadium', 'ورزشگاه قیانوری', -431, 8106, 'stadium',
  'Bahmanyar · Athletics oval and football pitch', 'Ghianouri Qyanury Kianouri خانی آباد', [12, 42, 0.04, -39, -15]);
for (const [q, x, width, length] of [[field, 0, 27, 50], [field, 96, 31, 42], [ground, 0, 30, 45]]) {
  (q.fields ??= []).push([x, width, length]);
  for (const i of sides) {
    solid(q, x, i * (length + 1), 7.5, 2.1);
    for (const j of sides) solid(q, x + i * (width + 2.6), j * (length - 4), 0.55);
  }
}
solid(field, 44.8, -7, 13.6, 92);
solid(ground, -39, 0, 8, 82);
const lido = site('lido', 625.5, 6628, 6, 7.6, 13);
pin(lido, 'Marghoubkar Outdoor Pool', 'استخر روباز مرغوبکار', 569, 6610, 'stadium',
  'Nazi Abad · Open-air lanes and a striped shade deck', 'Marghubkar swimming pool استخر روباز مرغوب کار',
  [4.1, 21, 0.05, 0, -8]);
solid(lido, 0, 0, 9.3, 19.3);
for (const i of sides) {
  solid(lido, i*6, -12, 0.37);
  solid(lido, i*6, 9, 0.4);
}
const boutique = site('boutique', 604, 6915.5, 185, 16, 8, [[587,6921,595,6921]]);
pin(boutique, 'Behbood Clothing · Nazi Abad', 'پوشاک بهبود نازی آباد', 619, 6899, 'shop',
  'Nazi Abad · Draped fabrics and the tailoring counter', 'Behboud Fashion پوشاک بهبود', [4, 12.4, 0.2, 1, 8]);
const hatami = site('hatami', 731, 7019.5, 8, 5.35, 10.6, [[727,7008,739,7009]]);
pin(hatami, 'Hatami Passage', 'پاساژ حاتمی', 729, 7019, 'shop',
  'Nazi Abad · Shoes, scarves and a skylit passage', 'Hatami shopping center Pouria Ladora پوریا لادورا', [1.1, 16, 0.33, 0, 10]);
const madaen = site('madaen', 872.5, 7102.5, 184, 15, 14.8, [[888,7119,889,7109]]);
pin(madaen, 'Madaen Passage', 'پاساژ مدائن', 877, 7076, 'shop',
  'Nazi Abad · Framing gallery and jewellers', 'Madain Madaein Madayen مداین', [3, 31, 0.19, 0, 14]);
for (const q of [boutique, hatami, madaen]) {
  const gap = q === hatami ? 2 : 3.6;
  q.apron = q === boutique ? 5 : 6;
  for (const i of sides) solid(q, i * (q.a + gap - 1) / 2, 0, q.a - gap + 1, 2 * q.b);
  solid(q, 0, -q.b + 0.18, 2 * gap, 0.36);
  q.gap = gap;
}
const wood = site('wood', 244, 7013.5, 186, 10.3, 18.5, [[225,7040,223,7054]]);
pin(wood, 'Choubi Café Restaurant', 'کافه رستوران چوبی', 246, 6984, 'cafe',
  'Nazi Abad · Timber portico, tea and lattice screens', 'Choobi Chubi Rendezvous راندوو', [3, 28, 0.24, 0, 18]);
room(wood, 4, 6);
solid(wood, 0, -6.5, 20.6, 24);
for (const i of sides) for (const v of [10, 15]) fit(wood, 'table', i * 6, v, 3.2, 2);
const rugs = site('rugs', 251.5, 6966.3, 2.7, 10.3, 3.1, [[241,6963,241,6969]]);
pin(rugs, 'Hatami Carpets', 'فرش حاتمی', 249, 6966, 'shop',
  'Nazi Abad · Medallion carpets across from Choubi', 'Hatami Farsh قالی', [2.8, 21.3, 0.091, 0, 3]);
room(rugs, 9.7, 2.6);
for (const i of sides) solid(rugs, i*7, 1.05, 3.2, 2);

// Khani Abad: three separate mapped buildings in a line on the park edge.
const stage = site('stage', -987, 6761.5, 163.5, 19, 10.6, [[-1009,6756,-996,6752]]);
pin(stage, 'Ostad Shahriar Cinema Theater', 'سینما تئاتر استاد شهریار', -990, 6757, 'theater',
  'Khani Abad · Footlights and a velvet stage', 'Shahriyar Shahriar Cinema سینما تاتر استاد شهریار', [2, 31, 0.16, 0, 10]);
room(stage, 4, 8);
solid(stage, 0, -7, 29, 6);
for (const i of sides) fit(stage, 'seats', 8 * i, 3, 10, 7);
const dining = site('dining', -942, 6710.5, 164, 19.3, 10.3, [[-926,6695,-922,6707]]);
pin(dining, 'Ostad Shahriar Sofreh Khaneh', 'سفره‌خانه استاد شهریار', -938, 6707, 'food',
  'Khani Abad · Carpeted takhts around a tiled pool', 'Shahriyar Traditional Restaurant سفره خانه', [-6, 26, 0.17, 0, 10]);
room(dining, 5, 7);
fit(dining, 'basin', 0, 0, 7, 4.5, true);
for (const i of sides) for (const v of [-5, 0, 5]) fit(dining, 'takht', i * 12, v, 7, 3.2);
const shohada = court('shohada', -1047, 6797.5, 161, 29.5, 13.2, [[-1023,6775,-1014,6801]]);
pin(shohada, 'Shohada Sports Complex · Khani Abad', 'مجموعه ورزشی شهدای خانی آباد', -1042, 6792,
  'stadium', 'Khani Abad · Indoor court under bowstring trusses', 'Shohadaye Khaniabad خانی‌آباد نو', [-7, 33, 0.17, 0, 12]);
const amini = site('amini', -1322, 6958, 163, 11.7, 5, [[-1312,6950,-1309,6960]]);
pin(amini, 'Allameh Amini Library', 'کتابخانه علامه امینی', -1320, 6957, 'landmark',
  'Khani Abad · Brick reading room at the park edge', 'Alameh Amini Velayat کتابخانه', [-3, 18, 0.17, 0, 4]);
const motahari = site('motahari', 51, 7147, -84, 15, 7.5);
pin(motahari, 'Shahid Motahari Library', 'کتابخانه شهید مطهری', 50, 7147, 'landmark',
  'Nazi Abad · Reading pavilion opposite the long pool', 'Motahhari Library نازی آباد', [-5, 25, 0.17, 0, 7]);
const mehr = site('mehr', -771, 7292, 179, 12.5, 9.5, [[-784,7303,-757,7302]]);
pin(mehr, 'Mehr Cultural Center', 'فرهنگسرای مهر', -772, 7289, 'theater',
  'Khani Abad · Garden theatre at the edge of Besat Park', 'Farhangsara Mehr مهر بعثت', [3, 28, 0.19, 0, 8]);
const house = site('house', -707, 8899, 179, 15, 7, [[-723,8907,-723,8892]]);
pin(house, 'South Khani Abad Community House', 'سرای محله خانی آباد جنوبی', -710, 8901, 'landmark',
  'Khani Abad-e No · Community gallery and study tables', 'Saray-e Mahalle Khaniabad سراى محله', [3, 17, 0.19, 0, 7]);
for (const q of [amini, motahari, mehr, house]) {
  room(q, 3.2, 5);
  for (const i of sides) {
    if (q === mehr) fit(q, 'seats', i * 5.8, 2, 6, 5);
    else {
      fit(q, 'desks', i * 6, 0, 3, 3);
      fit(q, 'books', i * (q.a - 1), 0, 0.7, 2 * q.b - 2);
    }
  }
}
solid(mehr, 0, -6.4, 19, 5.5);
const misagh = market('misagh', -737, 8865.5, -3, 18.5, 7.8, [[-717,8872,-718,8856]]);
pin(misagh, 'Misagh Produce Market', 'بازار میوه و تره‌بار میثاق', -730, 8864, 'shop',
  'South Khani Abad · Neighbourhood greengrocers', 'Misaq Misagh bazaar میوه و تره بار', [-1, 19.5, 0.14, 0, 7]);

// Garden furniture is described in the same frame as the paths; the
// through-walks at Sardar Jangal and the radial tea garden stay open.
const jav = site('jav', -594, 5952, -15, 33, 26);
pin(jav, 'Javadiyeh Park', 'بوستان جوادیه', -594, 5949, 'park',
  'Javadiyeh · Clock pavilion and a garden of wheels', 'Javadieh Park Javadiye پارک جوادیه', [6, 23, 0.115]);
const jangal = site('jangal', -355, 6356, 5, 29, 17);
pin(jangal, 'Sardar Jangal Park', 'بوستان سردار جنگل', -355, 6389, 'park',
  'Bahman · Chess tables under a cypress pergola', 'Sardare Jangal Sardar-e Jangal پارک سردار جنگل', [2, 19, 0.07]);
const besat = site('besat', -822, 7247, 0, 46, 40);
pin(besat, 'Besat Park · Khani Abad', 'بوستان بعثت خانی آباد', -814, 7250, 'park',
  'Khani Abad · Garden pavilion walk to Mehr', 'Be’sat Park بعثت', [7, 32, 0.06, 0, -8]);
const mina = site('mina', -1723, 7350, 0, 11, 16);
pin(mina, 'Mina Garden', 'بوستان مینا', -1722, 7362, 'park',
  'Khani Abad · Bird sculpture and blue-glazed rill', 'Mina Park پارک مینا', [4, 14, 0.1, 0, -5]);
const shahrivar = site('shahrivar', 105, 7140, 6, 31, 29);
pin(shahrivar, '17 Shahrivar Park', 'بوستان هفده شهریور', 110, 7158, 'park',
  'Nazi Abad · Long pool and flowering walks', '17th Shahrivar Seventeen ۱۷ شهریور', [6, 28, 0.072, 0, -10]);
const february = site('february', 469, 6546, 6, 24, 19);
pin(february, '22 Bahman Park · Nazi Abad', 'بوستان ۲۲ بهمن نازی آباد', 569, 6573, 'park',
  'Nazi Abad · Fountain parterre by the children’s centre', '22nd Bahman Twenty Two بیست و دو بهمن', [5, 19, 0.09]);
for (const q of [tea, jav, jangal, besat, mina, shahrivar, february]) {
  const scale = Math.min(q.a / 32, q.b / 24, 1);
  if (q === jav) solid(q, 0, 0, 3.4, 3.4, true);
  if (q === mina) fit(q, 'basin', 0, -4, 6, 13, true);
  if (q === february) fit(q, 'basin', 0, 0, 29, 19, true);
  if (q === shahrivar) fit(q, 'basin', 0, 0, 8.4, 32, true);
  if (q === besat) fit(q, 'basin', 0, 1, 12, 17, true);
  if (q === february || q === shahrivar)
    for (const i of sides) solid(q, i*4.77, -q.b*0.71, 0.21);
  for (const i of sides) for (const j of sides) {
    const u = i * (q.a - (q === tea ? 9 : 4)), v = j * (q.b - (q === tea ? 15 : 4));
    fit(q, 'tree', u, v, 0.44);
    fit(q, 'lamp', 0.81 * u, v, 0.4);
    fit(q, 'bench', u * 0.75, v * 0.76, 2, 0.7);
    if (q === tea) fit(q, 'table', i * 15, j * 6, 3.2, 2);
    if (q === jangal) fit(q, 'chess', i * 5.5, j * 3.6, 2.7, 1.25);
    if (q !== tea && q !== february && q !== mina)
      fit(q, 'bed', u * 0.77, v * 0.51, 6 * scale, 2.7 * scale, true);
  }
  if (q === jangal || q === jav || q === besat) {
    const z = q === besat ? -20 : 0;
    for (const i of sides) for (const j of sides)
      solid(q, i * 9, z + j * 6, 0.45);
  }
}
