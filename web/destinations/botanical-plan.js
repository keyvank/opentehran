// The garden is laid out on its own oblique grid. Origin: the fountain at
// the intersection of the four boulevards, not the garden's search centroid.
export const bounds = [-21070, -5210, -19530, -3625];
export const angle = Math.atan(0.49);
const c = Math.cos(angle), s = Math.sin(angle);
export const world = (u, v) => [-20454 + u * c - v * s, -4328 + u * s + v * c];
export const local = (x, z) => [(x + 20454) * c + (z + 4328) * s, (z + 4328) * c - (x + 20454) * s];

// [collection, name, Persian, subject u/v, visitor u/v, pitch, kind, caption, search]
const stops = [
  ['gate', 'National Botanical Garden of Iran', 'باغ گیاه‌شناسی ملی ایران',
    622, -398, 641, -394, 0.075, 'landmark', 'Sarv-e Azad · East entrance, ticket lodge and main walk',
    'NBGI Bagh Melli Tehran Botanical Gardens باغ گیاه شناسی باغ گیاهشناسی چیتگر سرو آزاد'],
  ['lotus', 'Lotus Square · Botanical Garden', 'میدان مرکزی لوتوس',
    0, 0, 6, 14, 0.035, 'square', 'Chahar Bagh · Four rills meet the central fountain', 'چهارباغ میدان چهار باغ'],
  ['rose', 'National Rose Garden', 'باغ رز گیاه‌شناسی',
    -25, 30, -15, 23, -0.07, 'park', 'Hybrid teas, climbers and miniature roses around Lotus Square', 'Rosarium گل سرخ'],
  ['north', 'North Boulevard · Persian Garden', 'بلوار شمالی و چهارباغ ایرانی',
    0, -188, 5, -168, 0.04, 'park', 'Nine stepped basins between Shiraz cypresses', 'آبنماهای پلکانی سرو شیراز'],
  ['east', 'East Boulevard · Botanical Garden', 'بلوار شرقی باغ گیاه‌شناسی',
    188, 0, 211, 2, 0.055, 'park', 'Plane-tree promenade from the Alborz foothills', 'چنار'],
  ['west', 'Chrysanthemum Festival', 'جشنواره گل‌های داوودی',
    -330, 1, -310, 0, -0.025, 'park', 'West Boulevard · Autumn ribbons of garden mums', 'بلوار غربی داودی'],
  ['europe', 'European Garden', 'رویشگاه اروپا',
    385, -356, 370, -352, 0.11, 'park', 'Classical portico, rose trellises and ten flower mounds', 'Europe I کوشک یونانی'],
  ['botanists', 'Avenue of Botanists', 'دالان مشاهیر گیاه‌شناسی',
    339, -356, 348, -353, 0.01, 'view', 'Linnaeus, Darwin, Mendel, Boissier and Rechinger', 'اروپای مشاهیر'],
  ['himalaya', 'Himalayan Habitat', 'رویشگاه هیمالیا',
    555, -364, 550, -340, 0.2, 'mountain', 'Deodars and blue pines among three boulder-strewn peaks', 'Himalayas سدروس'],
  ['china', 'China & Japan Garden', 'باغ چین و ژاپن',
    610, -306, 597, -295, 0.028, 'park', 'A red timber footbridge, flowering cherries and a stone lantern', 'Far East خاور دور پل قرمز'],
  ['caspian', 'Hyrcanian Forest', 'رویشگاه هیرکانی خزر',
    335, -198, 331, -181, 0.105, 'park', 'Caspian ironwood, velvet maples and a fern walk', 'جنگل هیرکانی انجیلی'],
  ['khazar', 'Khazar Lake · Botanical Garden', 'دریاچه خزر باغ گیاه‌شناسی',
    391, -199, 382, -173, -0.028, 'lake', 'Two woodland streams and the white-railed crossing', 'Caspian Lake خزر'],
  ['caucasus', 'Caucasus & Azerbaijan Habitat', 'رویشگاه قفقاز و آذربایجان',
    128, -148, 135, -136, 0.105, 'park', 'Maple glade, Caucasian oaks and lime trees', 'افرا نمدار'],
  ['evergreen', 'Evergreen Broadleaf Collection', 'مجموعه پهن‌برگان همیشه‌سبز',
    91, -308, 83, -301, 0.07, 'park', 'Sheltered groves of glossy-leaved shrubs and evergreen oaks', 'همیشه سبز'],
  ['prairie', 'North American Prairie', 'چمنزارهای آمریکای شمالی',
    -78, -134, -66, -127, -0.024, 'park', 'Gold and purple prairie flowers below conifers', 'رویشگاه آمریکا'],
  ['alborz', 'Southern Alborz Habitat', 'رویشگاه البرز جنوبی',
    495, -61, 479, -55, 0.114, 'mountain', 'Juniper scree, birches and the mountain brook', 'Elburz ارس توس'],
  ['falls', 'Alborz Waterfall', 'آبشار البرز',
    555, -26, 539, -48, 0.09, 'view', 'Cascade between split rocks above the headwater pool', 'Artificial waterfall آبشار مصنوعی'],
  ['zagros', 'Zagros Oak Forest', 'رویشگاه زاگرس',
    487, 228, 481, 244, 0.14, 'park', 'Three hills of Persian oak, redbud and wild almond', 'بلوط ایرانی ارغوان'],
  ['steppe', 'Irano-Turanian Habitat', 'رویشگاه ایرانی تورانی',
    524, 342, 522, 356, 0.025, 'park', 'Sand ridges, saxaul and silver cushions of wormwood', 'کویر درمنه'],
  ['salt', 'Salt Lake · Botanical Garden', 'دریاچه نمک باغ گیاه‌شناسی',
    606, 373, 583, 363, -0.015, 'lake', 'Pale salt shore and red samphire beds', 'شوره زار سالیکورنیا'],
  ['system', 'Systematic Garden', 'باغ سیستماتیک',
    218, 227, 216, 242, -0.01, 'park', 'Botanical families in radiating study plots', 'Cronquist باغ رده‌بندی'],
  ['ginkgo', 'Gymnosperm Court', 'بازدانگان باغ سیستماتیک',
    138, 98, 134, 109, 0.16, 'park', 'A golden ginkgo at the entrance to the Systematic Garden', 'Ginkgo ژینکو'],
  ['lilies', 'Systematic Garden · Water Lilies', 'برکه نیلوفر آبی باغ سیستماتیک',
    256, 91, 250, 102, -0.085, 'view', 'Lilies and emergent monocots among the reeds', 'گیاهان آبزی'],
  ['cafe', 'Botanical Garden Café', 'کافه باغ گیاه‌شناسی',
    -7, 147, -10, 131, 0.097, 'food', 'A garden terrace between Lotus Square and the glasshouse', "Botanical Museum's Cafe کافه باغ گیاهشناسی"],
  ['glass', 'Southern Iran Greenhouse', 'گلخانه جنوب ایران',
    1, 202, 7, 180, 0.14, 'park', 'Tall central glass hall, mangrove pool and southern shrubs', 'Tropical house حرا گلخانه گرمسیری'],
  ['arboretum', 'National Arboretum', 'آربورتوم باغ ملی',
    -191, 244, -181, 254, 0.095, 'park', 'Magnolias, blue spruce and the twin lakes walk', 'آربرانوم باغ درختان'],
  ['bridges', 'Arboretum Lakes', 'دریاچه‌های آربورتوم',
    -303, 324, -307, 310, 0.013, 'lake', 'Willows, white lattice bridges and a connecting stream', 'پل سفید بید مجنون'],
  ['medicine', 'Medicinal & Aromatic Garden', 'باغ گیاهان دارویی و معطر',
    -285, -115, -276, -104, -0.074, 'park', 'Labelled beds of sage, mint, borage and thyme', 'گیاهان دارویی و صنعتی'],
  ['rock', 'Rock & Ornamental Garden', 'باغ صخره‌ای و گیاهان زینتی',
    -264, -231, -255, -220, 0.05, 'park', 'Stone paths, alpine cushions and flowering rock crevices', 'Rockery باغ صخره ای'],
  ['torrent', 'Rock Garden Waterfall', 'آبشار باغ صخره‌ای',
    -219, -286, -232, -267, 0.088, 'view', 'Eight-metre cascade above the ornamental lake', 'آبشار باغ زینتی'],
  ['bulbs', 'Iranian Bulb Garden', 'باغ پیازهای ایرانی',
    -444, -214, -442, -202, -0.026, 'park', 'Four levels of iris, tulip and narcissus', 'لاله نرگس زنبق'],
  ['nursery', 'Old Nursery', 'نهالستان قدیم',
    -435, -330, -441, -314, 0.044, 'park', 'Propagation frames, potting tables and sapling rows', 'نهالستان باغ گیاه‌شناسی'],
  ['forest', 'Shakay Recreation Forest', 'جنگل و گردشگاه شاکای',
    -317, -586, -323, -571, 0.085, 'park', 'Four timber pavilions among poplar and pine shelterbelts', 'Shakai جنگل تفرجگاهی'],
  ['fruit', 'Native Fruit Garden', 'باغ میوه‌های بومی ایران',
    14, -592, 4, -582, 0.033, 'park', 'Two orchard walks of blossom, pomegranates and pears', 'باغ میوه انار'],
  ['museum', 'Botanical Garden Insect Museum', 'موزه حشرات باغ گیاه‌شناسی',
    405, -487, 400, -464, 0.12, 'museum', 'Butterfly displays in the research institute precinct', 'پروانه موزه حشره شناسی'],
  ['restaurant', 'Botanical Garden Restaurant', 'رستوران باغ گیاه‌شناسی',
    500, -535, 497, -514, 0.092, 'food', 'Garden dining under a vine-covered portico', 'رستوران باغ گیاهشناسی'],
];

const arrivals = new Map();
export const places = stops.map(([, en, fa, x, z, u, v, pitch, kind, caption, aliases]) => {
  const [a, b] = world(x, z).map(Math.round);
  arrivals.set(`${a},${b}`, { p: world(u, v), heading: angle + Math.atan2(x - u, v - z), pitch });
  return [en, fa, a, b, kind, caption, aliases + ' باغ گیاه‌شناسی NBGI'];
});
export const view = ([x, z]) => arrivals.get(`${x},${z}`);
export const plots = Object.fromEntries(stops.map(([id, , , x, z, u, v], i) => [id, { i, x, z, u, v }]));

// Exact packet starts for the three rebuilt shells only.
export function lot(x, z, points) {
  if (x < bounds[0] || z < bounds[1] || x > bounds[2] || z > bounds[3]) return false;
  const [a, b] = points[0];
  return (a === -20510 && b === -4194) || (a === -19892 && b === -4585) ||
    (a === -19746 && b === -4603);
}

// Terraced garden lakes; the irregular outlines follow the local water
// polygons. Use the same edges in the model and in pedestrian collision.
export const ponds = {
  fruit: [[-43,-663],[-50,-666],[-51,-672],[-37,-688],[-18,-695],[10,-698],[36,-698],
    [48,-686],[54,-672],[50,-649],[45,-638],[35,-629],[23,-628],[-3,-665],[-27,-668]],
  rock: [[-202,-273],[-206,-284],[-219,-295],[-239,-304],[-246,-302],[-217,-250],
    [-174,-219],[-181,-237],[-201,-256]],
  west: [[-318,324],[-319,317],[-336,308],[-357,304],[-371,293],[-382,287],
    [-386,297],[-383,313],[-379,323],[-357,328],[-333,329]],
  east: [[-158,337],[-150,331],[-147,305],[-150,290],[-156,284],[-216,287],
    [-255,301],[-290,322],[-288,331],[-255,341]],
  salt: [[582,381],[581,374],[585,365],[594,358],[618,354],[630,359],[634,367],
    [635,382],[609,393],[601,395],[593,385]],
  alborz: [[533,-48],[530,-50],[526,-47],[525,-39],[529,-36],[543,-40]],
  herbs: [[-373,-107],[-381,-106],[-384,-98],[-395,-98],[-394,-94],[-382,-89],[-369,-92],[-366,-101]],
  khazar: [[340,-218],[364,-239],[397,-247],[426,-230],[438,-211],[432,-192],[413,-181],
    [396,-184],[384,-178],[362,-185],[351,-199]],
};
export const hills = [
  // centre, horizontal radii, height, planting
  [553,-366,18,14,18,'fir'],[532,-371,11,13,13,'fir'],[574,-355,10,12,14,'fir'],
  [493,-61,11,10,8,'juniper'],[475,-79,14,9,7,'juniper'],
  [489,224,15,12,8,'oak'],[463,237,11,12,6,'oak'],[510,243,13,12,10,'oak'],
  [524,341,12,8,2.4,'sand'],[551,365,17,7,3.8,'sand'],[566,345,11,9,2.7,'sand'],
  [-265,-232,9,8,4.2,'rock'],[-280,-226,6,6,2.8,'rock'],[-267,-249,8,7,4.5,'rock'],
];
export const cabins = [[-317,-586],[-377,-586],[-317,-526],[-377,-526]];
export const brook = [[555,-26],[539,-37],[529,-32],[521,-39],[521,-58],[502,-78],
  [494,-104],[486,-121],[467,-148],[442,-163],[422,-194]];

function inside(x, z, points) {
  let inPoly = false, a = points.at(-1);
  for (const b of points) {
    if ((a[1] > z) !== (b[1] > z) && x < (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]) + a[0])
      inPoly = !inPoly;
    a = b;
  }
  return inPoly;
}

// Bins keep both the streaming clear() test and movement independent of
// how many other collections have been built.
const bins = new Map();
const cell = (x, z) => Math.floor(x / 32) * 128 + Math.floor(z / 32);
function solid(x, z, a, b, hit) {
  for (let i = Math.floor((x - a) / 32); i <= Math.floor((x + a) / 32); i++)
    for (let j = Math.floor((z - b) / 32); j <= Math.floor((z + b) / 32); j++) {
      const id = i * 128 + j;
      if (!bins.has(id)) bins.set(id, []);
      bins.get(id).push((u, v) => hit(u - x, v - z));
    }
}
const box = (x, z, a, b) => solid(x, z, a, b, (u, v) => Math.abs(u) < a && Math.abs(v) < b);
const oval = (x, z, a, b = a) => solid(x, z, a, b, (u, v) => (u / a) ** 2 + (v / b) ** 2 < 1);
for (const p of Object.values(ponds)) {
  const x = p[0][0], z = p[0][1];
  solid(x, z, Math.max(...p.map(q => Math.abs(q[0] - x))), Math.max(...p.map(q => Math.abs(q[1] - z))),
    (u, v) => inside(u + x, v + z, p));
}
for (const [x, z, a, b] of hills) oval(x, z, a, b);
for (const [x, z] of cabins) oval(x, z, 4.65);
for (const [x, z, a, b] of [
  [0,0,8.35,8.35],[443,-356,12,4.2],[256,91,9,6.2],[138,98,1.9,1.9],
  [556,-25,7,6],[-218,-291,7,6],[-16,209,6,4],[0,157,12,10],
]) oval(x, z, a, b);
for (const [x, z, a, b] of [
  [0,0,1.4,19],[0,0,19,1.4],[622,-385,2.7,3.4],[622,-411,2.7,3.4],
  [0,156,32.6,3.5],[500,-545,13.4,12.5],[405,-503.5,13.7,0.42],
  [405,-490,6,0.55],[-304,324,14,3.6],
]) box(x, z, a, b);
for (let i = 0; i < 9; i++) box(0, -116 - 18 * i, 2.45, 7.7);
for (let i = 0; i < 5; i++) box(339 - i * 20, -356, 0.74, 0.74);
for (const d of [-1, 1]) {
  box(622, -398 + d * 7.4, 1, 1);
  box(620, -398 + d * 4.8, 2.05, 0.16);
  box(d * 33, 151.7, 1.65, 8.4);
  box(d * 23, 151.7, 8.4, 7.4);
  box(d * 28, 211, 0.22, 16);
  box(405 + d * 13.4, -491, 0.35, 12.6);
  box(405 + d * 7.8, -478.5, 5.95, 0.42);
  for (const z of [195, 227]) box(d * 15.5, z, 12.5, 0.22);
  for (const z of [-487, -496]) box(405 + d * 8.6, z, 2.3, 0.6);
  for (const z of [-352, -360]) oval(385 + d * 3.2, z, 0.42);
}

export function blocked(x, z, drive) {
  if (x < bounds[0] || z < bounds[1] || x > bounds[2] || z > bounds[3]) return false;
  const [u, v] = local(x, z);
  // Leave the institute's service road, parking and outside roads driveable.
  if (drive && u > -482 && u < 651 && v > -697 && v < 384 + u * 0.088 &&
      (u < 540 || v > -395)) return true;
  if (Math.abs(u - 610) < 14 && Math.abs(v + 306) < 18)
    return Math.abs(v + 306) > 1.58 && ((u - 610) / 11) ** 2 + ((v + 306) / 17) ** 2 < 1;
  // The crossing between the two arboretum lakes runs north–south.
  if (Math.abs(u + 303) < 1.52 && Math.abs(v - 324) < 6) return false;
  const row = bins.get(cell(u, v));
  if (row) for (const hit of row) if (hit(u, v)) return true;
  return false;
}
