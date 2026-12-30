// The pins use the search index, the frames use the actual plots. +v points
// out through the front door. Dimensions here are also used by the builders.
export const bounds = [-13030, -11970, -9830, -6340];
export const sites = [];
export const places = [];
const cameras = new Map(), rebuilt = new Map(), bins = new Map();
const cell = (x, z) => Math.floor(x / 64) * 2048 + Math.floor(z / 64);
const key = (x, z) => x * 65536 + z;

export function world({ x, z, c, s }, u, v) {
  return [x + c * u - s * v, z + s * u + c * v];
}

// [local centre, width, depth, vehicles only]. Index the solid parts, not
// entire bounding rectangles: lanes pass very close to the houses in Kan.
function solid(q, u, v, w, d, cars = false) {
  const [x, z] = world(q, u, v), { c, s } = q;
  const a = w / 2, b = d / 2;
  const dx = a * Math.abs(c) + b * Math.abs(s), dz = b * Math.abs(c) + a * Math.abs(s);
  const r = { x, z, a, b, c, s, cars };
  for (let i = Math.floor((x - dx) / 64); i <= Math.floor((x + dx) / 64); i++)
    for (let j = Math.floor((z - dz) / 64); j <= Math.floor((z + dz) / 64); j++) {
      const id = i * 2048 + j;
      if (!bins.has(id)) bins.set(id, []);
      bins.get(id).push(r);
    }
}

function site(id, place, [x, z, degrees], [u, v, pitch, tx = 0, tz = 0], blocks, lot) {
  const angle = degrees * Math.PI / 180;
  const q = { id, place, x, z, angle, c: Math.cos(angle), s: Math.sin(angle), blocks };
  const p = world(q, u, v), [a, b] = world(q, tx, tz);
  cameras.set(key(place[2], place[3]), { p, heading: Math.atan2(a - p[0], p[1] - b), pitch });
  if (lot) rebuilt.set(key(lot[0], lot[1]), lot);
  places.push(place);
  sites.push(q);
  for (const rect of blocks) solid(q, ...rect);
  return q;
}

// Replacement keys are the first two vertices of individual local scene
// outlines. Don't eat the next house, even when it shares a party wall.
site('village', ['Kan Old Village', 'بافت قدیم کن', -10946, -7014, 'landmark',
  'Timber gallery, coloured sash windows and a little tiled yard', 'Kan Kaan ده کن کن قدیم'],
  [-10953, -7014, -45], [-4, 17, 0.135],
  [[0, 0, 17, 6], [5.9, 5.2, 2.8, 1.8], [0, 5, 17, 4, true]], [-10963, -6994, -10958, -6989]);
site('sangak', ['Kan Sangak Bakery', 'نانوایی سنگکی کن', -11007, -6890, 'food',
  'Pebble oven, long paddles and sesame flatbreads', 'Nan-e Sangak نان سنگک'],
  [-11026, -6893, -125], [5, 18, 0.065, 0, 9],
  [[0, 0, 19, 18], [0, 9.55, 10, 1.2]], [-11019, -6904, -11025, -6911]);
site('anbar', ['Ab Anbar Lane', 'کوچه آب‌انبار کن', -10938, -6791, 'street',
  'Brick vault and windcatcher study on the old cistern lane', 'Abanbar آب انبار'],
  [-10932, -6790, 39], [4, 11, 0.29, 0, 2],
  [[0, 0, 13, 9]], [-10930, -6781, -10923, -6789]);
site('shrine', ['Imamzadeh Ali ibn Jafar', 'امامزاده علی بن جعفر کن', -11043, -6639, 'landmark',
  'Sar Asiab · turquoise dome, tiled portal and plane-tree court', 'علی ابن جعفر Emamzadeh Kan'],
  [-11035, -6648, 26], [-4, 29, 0.23],
  [[0, 0, 20, 14], [0, 8, 6, 2], [4.6, 16, 5, 3.2], [0, 8, 27, 35, true]]);
site('sar', ['Sar Asiab Hosseiniyeh', 'حسینیه سرآسیاب کن', -11092, -6594, 'landmark',
  'Sar Asiab · vaulted bays, banners and a lantern arcade', 'Hoseyniyeh سر آسیاب سراسیاب'],
  [-11095, -6593, -150], [-5, 17, 0.22, 0, 6],
  [[0, 0, 21, 13]], [-11081, -6583, -11078, -6587]);
site('qazi', ['Dar Qazi Lane', 'کوچه دارقاضی کن', -11337, -6714, 'street',
  'Inset wooden gates and clay jars under a long sheet-metal roof', 'Dar Ghazi Darghazi دار قاضی درقاضی'],
  [-11344, -6715, -131], [-6, 8, 0.065, 0, 2],
  [[0, 0, 15, 4.7]], [-11349, -6723, -11352, -6721]);
site('mian', ['Mian Deh', 'میان‌ده کن', -11199, -6392, 'district',
  'Old Kan · plaster and timber houses by the bend in the lane', 'Miyandeh میان ده میونده'],
  [-11209, -6399, -53], [3, 17, 0.19, 0, 6],
  [[0, 0, 10.5, 15]], [-11220, -6392, -11216, -6393]);
site('seyyed', ['Seyyed al-Shohada Hosseiniyeh · Kan', 'حسینیه سیدالشهدا کن', -11176, -6411, 'landmark',
  'Mian Deh · enamel chevrons, green shutters and a roof lantern', 'سید الشهدا'],
  [-11172, -6406, 26], [3, 10, 0.31, 0, 3],
  [[0, 0, 15, 7]], [-11178, -6414, -11182, -6406]);
site('market', ['Kan Fruit & Vegetable Market', 'بازار میوه و تره‌بار کن', -10487, -6635, 'shop',
  'Two rows of produce stalls beneath striped canvas', 'Bazar Miveh بازار میوه و تره بار'],
  [-10492, -6637, 39], [-17, 0, 0.085, 2, 0],
  [[0, -4.4, 24, 3.3], [0, 4.4, 24, 3.3], [0, 0, 26, 13, true]], [-10481, -6619, -10472, -6626]);

// Each terrace has a different number of seating platforms. The centre
// aisle, including the path back out to the road, is always open on foot.
function terrace(w, d, rows = 1) {
  const blocks = [[0, 0, w, d], [0, d / 2 + 2.4 * rows, w, rows * 4.8, true]];
  for (let i = 0; i < rows; i++) for (const s of [-1, 1])
    blocks.push([s * (w / 2 - 2.2), d / 2 + 2.8 + 4.4 * i, 3, 2.4]);
  return blocks;
}
site('qajari', ['Qajari Restaurant', 'رستوران قاجاری', -11081, -7288, 'food',
  'Kan · mirror diamonds, arched windows and a charcoal grill', 'Ghajari Qajar'],
  [-11086, -7285, -164], [-1, 12, 0.092, 0, 3], terrace(12, 6));
site('aghajoon', ['Aghajoon Arabic Café', 'کافه عربی آقاجون', -11334, -7261, 'cafe',
  'Carved screens, red cushions and brass coffee pots in the orchard', 'Aghajun آقا جون'],
  [-11351, -7279, 22], [-1, 16, 0.1, 0, 5], terrace(16, 8));
site('milan', ['Café Milan · Kan', 'کافه میلان کن', -11424, -7139, 'cafe',
  'Espresso bar and canvas parasols at the orchard fork', 'Cafe Milan Milano'],
  [-11438, -7130, -124], [-6, 12, 0.062, 0, 4], terrace(11, 6));
site('mahestan', ['Mahestan Garden', 'باغ مهستان', -11837, -7828, 'food',
  'Baharan · tiled garden court and a central water channel', 'Bagh Mahestan'],
  [-11837, -7828, 90], [1.5, 24, 0.24, 0, 7],
  [...terrace(20, 9, 3), [0, 11, 1.6, 9]]);
site('asal', ['Mah Asal Restaurant', 'رستوران ماه عسل', -11882, -8440, 'food',
  'Sulqan road · honey-coloured awnings over the hillside', 'Mahe Asal Mah-e Asal'],
  [-11884, -8438, 49], [-2, 17, 0.25, 0, 5], terrace(16, 8, 2));
site('ferdows', ['Ferdows Traditional Teahouse', 'سفره‌خانه فردوس', -12360, -8780, 'food',
  'River bend · samovar, garden seats and a path to the water', 'Sofreh Khaneh سفره خانه فردوس'],
  [-12360, -8780, -154], [2, 20, 0.16, 0, 6], terrace(18, 8, 2), [-12369, -8792, -12374, -8783]);
site('gol', ['Gol-e Sahra Café', 'کافه گل صحرا', -12973, -11420, 'cafe',
  'Sulqan road · streamside kiosk by the confluence', 'Gol Sahra Gole Sahra'],
  [-12973, -11420, 86], [2, 16, 0.09, 0, 4], terrace(12, 6));
site('lamia', ['Lamia Café Restaurant', 'کافه رستوران لمیاء', -10725, -8912, 'cafe',
  'Koohsar · timber chalet with a view between the pines', 'Lamya لمیا'],
  [-10725, -8915, -23], [-1, 14, 0.39, 0, 4], terrace(13, 6));

const orchard = site('orchard', ['Kan Orchards', 'باغات کن', -11562, -6955, 'park',
  'Follow the irrigation rill past fruit trees, harvest baskets and garden doors', 'Baghat Kan توتستان کوچه باغ کن'],
  [-11562, -6955, 0], [1.1, 12, 0.11, 0, -2],
  [[0, 0, 110, 53, true], [-3.8, 3, 2.6, 1.6], [4, -7, 2.3, 1.4]]);
for (const v of [0, -20, 21]) for (const s of [-1, 1])
  solid(orchard, s * 15, v, 25.6, 0.7);

// The two raised road decks are already walkable via Overpasses. The
// valley dressing never closes those alignments, even at river level.
site('bridge', ['Kan River Bridge', 'پل رودخانه کن', -12118, -8257, 'view',
  'A brick arch inspired by the Haj Mohammad Ali Kani crossing', 'Pol Kan پل حاج محمد علی کنی'],
  [-12117.8, -8257.15, 36.5], [8, 24, 0.08], []);
site('river', ['Kan River', 'رود کن', -12213, -8752, 'park',
  'Walk the winding bank between the two road bridges', 'Kan Rud رودخانه کن سولقان'],
  [-12213, -8752, -16], [9, 10, -0.14], [[0, 0, 22, 3, true], [0, -1.42, 17, 0.2], [0, 1.42, 17, 0.2]]);
site('sulqan', ['Sulqan Road Bridge', 'پل جاده سولقان', -12383, -8985, 'view',
  'Stone banks and the road to Imamzadeh Davoud', 'Solghan Soleghan سولقان امامزاده داوود'],
  [-12382.8, -8984.9, 41.2], [-10, 25, 0.2], []);

site('pardis', ['Pardis Garden · Kan', 'باغ پردیس کن', -10746, -8204, 'park',
  'Cypress walks, rills and a little garden pavilion', 'Bagh Pardis'],
  [-10746, -8204, 5], [-2, 21, 0.23], [[0, 0, 44, 44, true], [3.7, 10, 4, 3], [-3.7, 10, 4, 3]]);
site('khers', ['Khers Ab Spring', 'چشمه خرس آب', -10986, -8655, 'mountain',
  'Koohsar foothills · a spring and a stone rest on the trail', 'Khersab خرس‌آب'],
  [-10986, -8655, 82], [3, 12, 0.17], [[0, 0, 9, 4], [0, 3.2, 4, 2.6]]);
site('park', ['Koohsar Forest Park', 'بوستان جنگلی کوهسار', -10094, -8915, 'park',
  'Pine glades, timber picnic shelters and a winding footpath', 'Kouhsar Kuhsar پارک جنگلی کوهسار'],
  [-10094, -8915, -14], [2.4, 18, 0.26], [[0, 0, 46, 52, true], [0, 0, 4, 3], [-14, -11, 4, 3]]);
site('bam', ['Bam-e Tehran · Koohsar', 'بام تهران کوهسار', -10153, -9143, 'view',
  'Look south over Shahran from the bend in the mountain road', 'Bam Tehran بام شهران'],
  [-10156, -9143, 0], [-1.6, -7, -0.07, 0, 4],
  [[0, 0, 15, 14, true], [0, 3.4, 13, 0.23], [2.4, 2.5, 0.9, 0.8]]);
site('memorial', ['Koohsar Martyrs Memorial', 'مقبره شهدای کوهسار', -10186, -8715, 'landmark',
  'A star canopy and flower beds on the southern turn', 'Maqbareh Shohada مقبره الشهدا'],
  [-10186, -8717, -24], [0, 13, 0.29],
  [[0, 0, 13, 12, true], [0, 0, 5.8, 3]]);
site('valley', ['Jangalak Valley', 'دره جنگلک', -10926, -9851, 'mountain',
  'A trail through the wooded hollow above Koohsar', 'Jangalak Darreh'],
  [-10926, -9851, 0], [2, 16, 0.18], [[0, 0, 60, 106, true], [-5.4, -1, 3.1, 0.52], [-5.4, 5, 3.1, 0.52]]);
site('spring', ['Koohsar Spring', 'چشمه کوهسار', -9930, -10261, 'mountain',
  'Twin paths above the forest · water over dark rock', 'Kuhsar Spring Cheshmeh Kouhsar'],
  [-9923, -10261, -33], [2, 11, 0.31], [[0, 0, 7, 3.5], [0, 2.7, 3, 2]]);
site('launch', ['Shahran Paragliding Site', 'سایت پرواز گلایدر شهران', -10356, -11873, 'mountain',
  'Windsock and soaring wings high above Koohsar', 'Shahran Glider Launch پاراگلایدر شهران'],
  [-10356, -11873, -25], [2, -14, -0.09, 0, 22], [[0, 0, 31, 32, true]]);

export function view([x, z]) {
  if (!Number.isInteger(x) || !Number.isInteger(z)) return;
  return cameras.get(key(x, z));
}

export function lot(x, z, points) {
  if (!points?.length || x < -12410 || x > -10450 || z < -8830 || z > -6360) return false;
  const p = rebuilt.get(key(points[0][0], points[0][1]));
  return !!p && points[1]?.[0] === p[2] && points[1][1] === p[3];
}

export function blocked(x, z, drive) {
  const nearby = bins.get(cell(x, z));
  if (!nearby) return false;
  for (const r of nearby) {
    if (r.cars && !drive) continue;
    const u = x - r.x, v = z - r.z;
    if (Math.abs(u * r.c + v * r.s) < r.a && Math.abs(v * r.c - u * r.s) < r.b) return true;
  }
  return false;
}
