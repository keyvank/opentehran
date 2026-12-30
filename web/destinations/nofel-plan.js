// Neauphle-le-Château, west to east. Stations are X coordinates, NOT chainage.
// Class 4, name 1507 in the street graph. Use the actual rounded scene edges
// (including the split at 804) so even the short links meet the asphalt.
export const bounds = [400, 238, 1766, 358];
export const course = [
  [400,340], [437,338], [476,336], [514,334], [553,331], [636,326], [713,321],
  [738,320], [804,316], [870,312], [878,312], [928,308], [1019,303],
  [1100,298], [1115,297], [1168,294], [1211,291], [1293,286], [1300,286],
  [1371,281], [1444,277], [1538,271], [1641,264], [1680,262], [1686,261],
  [1765,256], [1771,256],
];

const stops = [
  ['Nofel Loshato Street', 'خیابان نوفل لوشاتو', 727, 314, 'street',
    'Walk east from Henri Corbin under the plane trees towards the cathedral',
    'NoFel Loshato Neauphle-Le-Château Street Neauphle le Chateau Nofel Loshatu Nofel Loshatoo Noufel Loshato Nofel Loshato St Khiyaban نوفل‌لوشاتو نوفل لوشاتو هانری کربن',
    [722.4,313.68, 747,319.2, 0.075]],
  ['Nofel Loshato · Valiasr End', 'ابتدای نوفل لوشاتو از ولیعصر', 416, 346, 'view',
    'The turn from Amir Akram past Neda Alley and the stepped brick frontage',
    'Vali Asr Vali-e Asr Amire Akram Labafinejad ولی عصر امیراکرم لبافی نژاد کوچه ندا',
    [411.8,346.18, 431.5,337.1, 0.085]],
  ['Vartan Arakelian Corner', 'نبش وارطان آراکلیان', 530, 325, 'view',
    'Nofel Loshato · The newsstand, yellow postbox and iron lamps',
    'Vartan Araklian Arakelian Nofel Loshato گیشه روزنامه فروشی وارطان آراکلیان',
    [530.65,339.7, 538,323.28, 0.043]],
  ['Consolata Cathedral · Street View', 'نمای خیابانی کلیسای کانسولاتا', 777, 325, 'landmark',
    'The cross and four tall windows beyond the cypresses on Nofel Loshato',
    'Cathedral of the Consolata Catholic Rome Alley کنسولاتا کلیسای کاتولیک کوچه رم',
    [771.7,311.02, 777.5,333.4, 0.152]],
  ['Lolagar Alley · Twin Frontages', 'کوچه لولاگر، خانه‌های قرینه', 1020, 309, 'view',
    'Nofel Loshato · Look down the lane between the paired brick balconies',
    'Lola Gar Lolagar Alley Lowlagar Lolagar Street symmetric alley خانه های قرینه کوچه قرینه لولاگر لولاگرها',
    [1018.38,296.77, 1020.3,319, 0.135]],
  ['Mirza Kuchak Khan Corner', 'نبش میرزا کوچک خان', 1279, 294, 'view',
    'Nofel Loshato · The garden wall opposite the brick and timber street front',
    'Mirza Koochak Khan Si Tir Keykhosrow Shahrokh باغ سفارت روسیه میرزا کوچک‌خان کیخسرو شاهرخ سی تیر',
    [1281.55,293.64, 1253.5,295.3, 0.084]],
  ['Bobby Sands Corner', 'نبش بابی ساندز', 1547, 277, 'street',
    'A street-level view west between the two walled gardens',
    'Bobby Sands St Churchill Neauphle le Chateau Nofel Loshato بابی ساندز چرچیل دیوار باغ',
    [1548.9,276.75, 1524,271.08, 0.076]],
  ['Nofel Loshato · Ferdowsi End', 'انتهای نوفل لوشاتو در فردوسی', 1751, 264, 'view',
    'Look back towards Pirnia and the fork in Pars Street',
    'Ferdosi Ferdowsi Street Parnia Pirnia Pars فردوسی پیرنیا پارس',
    [1755.4,263.3, 1736,254.5, 0.133]],
];
export const places = stops.map(s => s.slice(0, 7));
export function view([x, z]) {
  const stop = stops.find(p => p[2] === x && p[3] === z);
  if (!stop) return;
  const [a, b, tx, tz, pitch] = stop[7];
  return { p: [a, b], heading: Math.atan2(tx - a, b - tz), pitch };
}

// All period details are applied to existing street faces, never whole lots.
export function lot(x, z, points) { return false; }

// Pavement limits per bank, not a blanket buffer around the route. Stop
// independently at each side road. Leave both Hafez carriageways, both arms
// of Pars, the two short garden drives and the existing Khark paving open.
// The outer dimension is from the road centre; the asphalt half width is 4.5.
const north = [
  [412,509,8.35], [520,580,8.9], [580,598,6.12], [598,631,7.92],
  [642,669,6.04], [669,697,5.08], [697,733,8.06], [744,806,8.75],
  [806,844,5.74], [844,866,7.8], [876,923,6.43], [934,993,6.15],
  [993,1045,6.52], [1045,1093,5.88], [1123,1184,6.76], [1184,1287,7.8],
  [1305,1639,8.26], [1691,1715,6.8], [1715,1760,8.4],
];
const south = [
  [409,426,8.45], [426,434,6.17], [441,473,8.56], [480,521,8.42],
  [521,550,9.12], [557,629,8.36], [641,659,6.43], [659,709,6.38],
  [718,759,8.32], [783.5,874,7.52], [883,1015,9.1], [1024,1092,9.18],
  [1121,1164,8.9], [1171,1206,8.05], [1215,1288,9.4], [1298,1367,9.2],
  [1376,1440,9.35], [1449,1483,7.68], [1483,1534,6.21], [1543,1697,7.29],
  [1697,1733,6.84], [1733,1760,8.48],
];

export const walks = [];
for (const [side, bank] of [[-1, north], [1, south]]) {
  for (const [from, to, outer] of bank) {
    for (let i = 1; i < course.length; i++) {
      const [x, z] = course[i - 1], [u, v] = course[i];
      const left = Math.max(x, from), right = Math.min(u, to);
      if (left >= right) continue;
      const slope = (v - z) / (u - x), length = Math.hypot(1, slope);
      walks.push({ x, z, slope, length, left, right, side, outer,
        start: left === from && !bank.some(r => r[1] === left),
        end: right === to && !bank.some(r => r[0] === right) });
    }
  }
}

// Every solid, down to a single post, shares its surveyed frame with the
// renderer. Local +v faces the public side, +u is right as seen from there.
export const fixtures = [];
function piece(type, x, z, c, s, w, d, detail) {
  fixtures.push({ type, x, z, c, s, w, d, detail });
}
function verge(type, side, x, offset, w, d, detail) {
  const q = walks.find(a => a.side === side && x >= a.left && x < a.right);
  const z = q.z + (x - q.x) * q.slope + side * offset * q.length;
  piece(type, x, z, -side / q.length, -side * q.slope / q.length, w, d, detail);
}

// Keep the narrow Razi / Bahrami stretch, the approaches on either side of
// the former hospital and the existing cathedral court free of street props.
for (const [side, trees, lights, seats, bins] of [
  [-1,
    [422,435,449,461,480,498,526,547,562,576,602,615,704,717,752,765,787,799,
      855,911,998,1034,1136,1152,1167,1181,1196,1218,1230,1244,1258,1274,
      1316,1331,1344,1357,1369,1387,1400,1416,1434,1447,1463,1477,1492,
      1507,1521,1538,1561,1575,1589,1604,1622,1634,1698,1724,1739,1751],
    [443,487,553,607,711,747,794,861,904,1006,1129,1174,1211,1251,1281,
      1325,1363,1407,1440,1485,1515,1569,1613,1707,1744],
    [454,569,760,1170,1237,1349,1425,1500,1596,1731], [457,757,1234,1422,1593]],
  [1,
    [423,448,464,486,502,517,534,546,566,581,595,611,624,726,740,754,793,
      807,832,845,863,894,908,922,937,951,968,981,997,1039,1050,1068,1083,
      1130,1144,1159,1179,1194,1223,1236,1250,1263,1276,1307,1322,1337,
      1351,1361,1383,1396,1411,1424,1436,1458,1473,1558,1573,1586,1600,
      1615,1629,1644,1661,1676,1691,1707,1722,1742],
    [443,493,541,572,602,734,801,855,917,956,991,1045,1076,1137,1188,1229,
      1270,1315,1356,1390,1430,1467,1565,1610,1651,1684,1733],
    [454,525,587,748,838,943,974,1061,1149,1243,1330,1404,1621,1669],
    [451,528,590,751,946,977,1058,1152,1333,1407,1624,1672]],
]) {
  for (const x of trees) verge('plane', side, x, 5.54, 0.52, 0.52, 8.6 + (x * 17 % 42) / 10);
  for (const x of lights) verge('light', side, x, 5.48, 0.34, 0.34);
  for (const x of seats) verge('bench', side, x, 5.55, 2.02, 0.64);
  for (const x of bins) verge('bin', side, x, 5.51, 0.54, 0.54);
}

// Enamel blades are above head height; the collision is the cast post.
for (const [side, x, key] of [
  [-1,415,'valiasr'], [1,431,'neda'], [1,469,'taavon'], [-1,505,'vartan'],
  [1,560,'ziba'], [-1,627,'razi'], [1,721,'sheikh'], [-1,730,'corbin'],
  [-1,848,'khark'], [1,869,'rome'], [-1,919,'vaezi'], [1,1009,'lolagar'],
  [1,1087,'hafez'], [-1,1126,'hafez'], [1,1175,'pedram'], [1,1200,'shahrokh'],
  [1,1284,'mirza'], [1,1365,'masoud'], [1,1453,'gohar'], [1,1531,'bobby'],
  [1,1636,'pars'], [-1,1694,'pirnia'], [-1,1757,'ferdowsi'],
]) verge('sign', side, x, 5.49, 0.22, 0.22, key);

for (const [side, starts] of [
  [-1, [424,466,529,555,619,754,778,887,1141,1198,1224,1264,1309,1335,1376,
    1410,1451,1494,1527,1563,1591,1625,1716,1745]],
  [1, [414,455,506,536,576,614,741,810,824,857,897,925,960,1031,1078,1153,
    1182,1216,1255,1309,1342,1398,1426,1460,1580,1603,1638,1678,1710,1746]],
]) for (const left of starts) verge('rail', side, left + 2.55, 4.77, 5.1, 0.1);

verge('press', -1, 538, 9.84, 3.9, 2.35);
verge('post', -1, 542, 8.23, 0.61, 0.57);
for (const [side, x] of [[-1,759], [1,1029], [1,1394]]) verge('atlas', side, x, 8.69, 2.51, 0.22);

// x,z → u,v run along the outward face. The narrow returns of Lolagar
// follow the opposing buildings, not the slightly different alley bearing.
function face(type, x, z, u, v, d, detail) {
  const w = Math.hypot(u - x, v - z), c = (u - x) / w, s = (v - z) / w;
  piece(type, (x + u - s*d) / 2, (z + v + c*d) / 2, c, s, w, d, detail);
}
face('front', 463,327, 483,327, 0.48, 'moderne');
face('front', 1015,317, 1000,318, 0.52, 'twins');
face('front', 1036,316, 1025,316, 0.52, 'twins');
face('front', 1016,331, 1015,317, 0.43, 'return');
face('front', 1025,316, 1026,330, 0.43, 'return');
face('front', 1255,301, 1215,301, 0.53, 'timber');
face('front', 1408,291, 1379,292, 0.53, 'brick');
face('front', 1730,247, 1753,246, 0.52, 'moderne');

// Street-side masonry only. The three Italian stretches abut mapped lots;
// the longer northern garden follows the grass polygon. Preserve the breaks
// for Rome, the garden approaches, Bobby Sands and the Pars fork.
face('wall', 623,341.7, 604,342.9, 0.42, 'ochre');
face('wall', 812,324, 786,326, 0.35, 'ochre');
face('wall', 838,323, 812,324, 0.35, 'ochre');
face('wall', 873,322, 838,323, 0.35, 'ochre');
face('wall', 954,319.5, 885,323.8, 0.52, 'sand');
face('wall', 996,318, 954,319.5, 0.42, 'sand');
face('wall', 1188,285.2, 1270,278.36, 0.44, 'clay');
face('wall', 1270,278.36, 1287,276.3, 0.38, 'clay');
face('wall', 1306,275.1, 1473,265.2, 0.45, 'clay');
face('wall', 1473,265.2, 1638,255.47, 0.45, 'clay');
face('wall', 1655,272, 1545,278.7, 0.43, 'russet');

// Small X bins keep the walk and vehicle tests local even at the long walls.
const bins = new Map();
function index(l, r, item) {
  for (let i = Math.floor(l / 32); i <= Math.floor(r / 32); i++) {
    if (!bins.has(i)) bins.set(i, []);
    bins.get(i).push(item);
  }
}
for (const q of walks) index(q.left, q.right, q);
for (const q of fixtures) {
  const half = (Math.abs(q.c)*q.w + Math.abs(q.s)*q.d) / 2 + 0.3;
  index(q.x - half, q.x + half, q);
}
export function blocked(x, z, drive) {
  if (x < bounds[0] || x > bounds[2] || z < bounds[1] || z > bounds[3]) return false;
  const bin = bins.get(Math.floor(x / 32));
  if (!bin) return false;
  for (const q of bin) {
    const dx = x - q.x, dz = z - q.z;
    if (!q.type) {
      if (!drive || x < q.left || x > q.right) continue;
      const offset = (dz - q.slope * dx) * q.side / q.length;
      if (offset > 4.56 && offset < q.outer) return true;
    } else {
      const pad = drive ? 0.08 : 0.15;
      if (Math.abs(dx*q.c + dz*q.s) < q.w/2 + pad &&
          Math.abs(dz*q.c - dx*q.s) < q.d/2 + pad) return true;
    }
  }
  return false;
}
