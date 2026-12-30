// City metres, X east / Z south. See docs/destinations/shahr.md.
export const bounds = [844, 1660, 1635, 2095];

// Each stop has its own approach, sometimes looking obliquely down a walk
// rather than straight at the POI. The last two columns override the aim.
const stops = [
  ['Park-e Shahr', 'پارک شهر', 1266, 1886, 'park', 'Sangelaj · Fountain garden at the crossing of the two axes',
    'Tehran City Park Park Shahr Park-e Shahre Tehran بوستان شهر', 1256, 1899, 0.045],
  ['Park-e Shahr Lake', 'دریاچه پارک شهر', 1521, 1785, 'lake', 'Two coves, pedal boats and a stone-edged lakeside walk',
    'City Park lake boating قایق سواری', 1514, 1809, -0.035, 1528, 1790],
  ['Park-e Shahr Bird Garden', 'باغ پرندگان پارک شهر', 1342, 1818, 'park', 'Eight aviaries, parakeets and a waterfowl pen',
    'City Park aviary Bagh-e Parandegan قفس پرندگان', 1346, 1832, 0.08],
  ['Sangelaj Theater', 'تماشاخانه سنگلج', 908, 2061, 'theater', 'Behesht Street · The former 25 Shahrivar playhouse',
    'Sanglaj Theatre Talar Sang-e Laj تئاتر سنگلج تالار ۲۵ شهریور', 918, 2015, 0.145, 916, 2039],
  ['Tehran City Park Central Library', 'کتابخانه مرکزی پارک شهر', 978, 1995, 'landmark', 'Reading rooms and the passage between the two wings',
    'Park-e Shahr Public Library کتابخانه عمومی', 982, 1960, 0.13, 993, 1976],
  ['Park Shahr Aquarium', 'آکواریوم پارک شهر', 1590, 1898, 'fair', 'Khayyam side · Freshwater fish at the east entrance',
    'Park-e Shahr Aquarium نمایشگاه ماهی های آب شیرین', 1586, 1910, 0.028, 1593, 1900],
  ['Sangelaj Traditional Restaurant', 'سفره‌خانه سنگلج', 1372, 1903, 'food', 'Tea, takht benches and the tiled veranda by the east lawn',
    'Sofreh Khaneh Sanglaj سفره خانه سنگلج رستوران سنگلج', 1368, 1900, 0.086, 1369, 1914],
  ['Park-e Shahr Birdwatching Site', 'سایت پرنده‌نگری پارک شهر', 1301, 1808, 'view', 'Field glasses and a spotting scope beside the aviaries',
    'Parandeh Negari پرنده نگری', 1293, 1806, 0.025],
  ['Park-e Shahr Reflecting Pools', 'آب‌نمای پلکانی پارک شهر', 1263, 1954, 'view', 'The long pools · Stepping jets along the central promenade',
    'City Park fountains استخر فواره پارک شهر', 1251, 2019, 0.015, 1258, 1982],
  ['Behesht Gate · Park-e Shahr', 'ورودی بهشت پارک شهر', 1251, 2042, 'park', 'South entrance · A view up the water garden',
    'Behesht Street در جنوبی خیابان بهشت', 1250, 2052, 0.116],
  ['Park-e Shahr Peacock', 'تندیس طاووس پارک شهر', 1398, 1826, 'landmark', 'A fan of enamel eyes among the flowers',
    'Peacock statue مجسمه طاووس', 1395, 1836, 0.045],
  ['Park-e Shahr Stone Lion', 'شیر سنگی پارک شهر', 1363, 1874, 'landmark', 'Carved lion and rose bed by the circular walk',
    'Stone lion statue مجسمه شیر', 1367, 1881, -0.015],
  ['Park-e Shahr Clock', 'ساعت پارک شهر', 1090, 1866, 'landmark', 'The garden clock · Persian dial and brass hands',
    'Garden clock ساعت بزرگ', 1091, 1876, 0.158],
  ['Park-e Shahr Tulip Walk', 'گل‌کاری لاله‌های پارک شهر', 1050, 1861, 'park', 'Spring colour and vine arches on the west promenade',
    'Tulips flower beds گلکاری گل لاله', 1030, 1859, 0.022, 1060, 1862],
  ['Park-e Shahr Amphitheater', 'آمفی‌تئاتر پارک شهر', 1026, 1802, 'theater', 'West grove · Open-air stage and curved seating',
    'Amphitheatre سالن نمایش آمفی تئاتر روباز', 1028, 1791, 0.084, 1025, 1810],
  ['Park-e Shahr Mosque', 'مسجد پارک شهر', 1316, 2004, 'landmark', 'Blue tilework and a garden portico off the south pool',
    'Masjed-e Park مسجد پارک', 1313, 1985, 0.167],
  ['Park-e Shahr Playground', 'زمین بازی پارک شهر', 1463, 1992, 'fair', 'Behesht gardens · Slide tower, swings and climbing frames',
    'Children’s play area بازی کودکان', 1466, 2002, 0.044],
  ['Park-e Shahr Sports Court', 'محوطه ورزشی پارک شهر', 1530, 1915, 'park', 'Table tennis and outdoor exercise stations',
    'Ping pong fitness ورزش پینگ پنگ', 1525, 1923, -0.051],
  ['Park-e Shahr Drinking Fountain', 'جایگاه آب خوردن پارک شهر', 1337, 1900, 'landmark', 'A tiled water stop between the lion and the long pools',
    'آبخوری سقاخانه', 1331, 1894, -0.018],
  ['Park-e Shahr Woodland Walk', 'پیاده‌راه چنارهای پارک شهر', 944, 1849, 'park', 'Vahdat-e Eslami side · Plane trees and lanterns',
    'Shapour entrance پیاده روی چنارستان وحدت اسلامی', 908, 1846, 0.078],
];
export const places = stops.map(s => s.slice(0, 7));
export function view([x, z]) {
  const s = stops.find(p => p[2] === x && p[3] === z);
  if (!s) return;
  const [, , , , , , , a, b, pitch, u = x, v = z] = s;
  return { p: [a, b], heading: Math.atan2(u - a, b - v), pitch };
}

// Only these mapped shells are rebuilt. Require a footprint vertex as
// well as the centre; in particular leave the north gate buildings alone.
const shells = [
  [1026, 1801, 1038, 1788], [975, 1993, 1014, 2017], [908, 2057, 908, 2079],
  [1300, 1808, 1298, 1810], [1374, 1930, 1375, 1910], [1316, 2004, 1308, 1999],
  [1593, 1897, 1588, 1892],
];
export function lot(x, z, points) {
  if (x < 890 || x > 1605 || z < 1790 || z > 2075) return false;
  return shells.some(([a, b, u, v]) => Math.abs(x - a) < 2 && Math.abs(z - b) < 2 &&
    points.some(([px, pz]) => px === u && pz === v));
}

const park = [[1624,1760],[1619,1752],[930,1676],[912,1683],[905,1699],
  [854,2004],[1581,2091],[1585,2086]];
export const lake = [[1530,1776],[1524,1776],[1512,1763],[1495,1753],[1481,1753],
  [1474,1761],[1481,1780],[1478,1797],[1489,1803],[1512,1802],[1535,1822],
  [1570,1811],[1582,1801],[1583,1782],[1568,1768],[1540,1762]];
export const channels = [
  [[1275,1751],[1288,1753],[1275,1848],[1277,1855],[1263,1854]],
  [[1257,1907],[1272,1909],[1259,2005],[1262,2005],[1261,2012],[1249,2011],[1257,1938]],
];
export const theater = [[908,2079],[893,2074],[908,2037],[925,2039]];
function inside(x, z, polygon) {
  let hit = false;
  let a = polygon.at(-1);
  for (const b of polygon) {
    if ((a[1] > z) !== (b[1] > z) &&
      x < a[0] + (z - a[1]) * (b[0] - a[0]) / (b[1] - a[1])) hit = !hit;
    a = b;
  }
  return hit;
}

// Coordinates in an individual garden frame. Positive angle turns east
// towards south. The same transform is used by the static batches.
export function at([x, z, a], u, v) {
  return [x + u * Math.cos(a) - v * Math.sin(a), z + v * Math.cos(a) + u * Math.sin(a)];
}
export const tea = [1374,1931,-0.318], mosque = [1316.5,2004,0.065];
export const gate = [1251.4,2042,0.119], walk = [1090,1866,0.118];
export const deck = [1530,1915,0.12], play = [1463,1992,0.105];
export const cages = [[1318,1818],[1330,1819],[1342,1820],[1354,1821],
  [1316,1841],[1328,1842],[1340,1843],[1352,1844]];
export const shelters = [[1593,1897,0.09],[1542,2042,0.10]];
export const trellises = [-49,-41,-33,-25,-17,17,25,33,41,49];

// Furniture and trunks use the same positions before and after streaming.
// Index the small obstacles once; the movement loop only visits one bin.
const bins = new Map();
function shape(x, z, w, d = 0, angle = 0) {
  const r = w + d, body = [x, z, w, d, Math.cos(angle), Math.sin(angle)];
  for (let i = Math.floor((x - r) / 16); i <= Math.floor((x + r) / 16); i++)
    for (let j = Math.floor((z - r) / 16); j <= Math.floor((z + r) / 16); j++) {
      const key = i * 256 + j;
      if (!bins.has(key)) bins.set(key, []);
      bins.get(key).push(body);
    }
}
function rect(frame, u, v, w, d) {
  shape(...at(frame, u, v), w, d, frame[2]);
}
for (const [x, z] of cages) shape(x, z, 5.38);
for (const frame of shelters) rect(frame, 0, -0.5, 5.6, 4.65);
for (const item of [
  [1266,1886,5.25], [1579,1818,6.6], [1430,1869,8.35], [1337,1900,1.43],
  [1398,1826,2.4], [1363,1874,2.48,1.38,0.08], [1090,1866,2.85],
  [996,1994,20.05,20.45,0.10],
  [1025,1811,6.05,2.65,0.07], [1301,1808,0.8],
]) shape(...item);
for (const s of [-1, 1]) rect([953,1992.5,0.1], 0, s*7, 12.1, 5.12);
rect([996,1994,0.1], -2, -21.2, 8.53, 1.1);
rect([996,1994,0.1], 11, -23.67, 1.49, .63);
rect(tea, 0, 2.5, 7.12, 17.12);
rect(mosque, 0, 0.95, 9.16, 3.65);
for (const s of [-1, 1]) {
  rect(gate, 7.5 * s, 0, 3.65, 0.58);
  rect(tea, 4.6 * s, -20.9, 1.8, 1.35);
  for (const u of [2.4, 6.7]) rect(tea, s * u, -18.9, 0.21, 0.21);
  for (const u of [2.7, 7.8]) rect(mosque, s * u, -4.1, 0.29, 0.29);
  for (const u of trellises) rect(walk, u, s * 2.22, 0.2, 0.2);
  for (const u of [-4, 4]) rect(deck, u, s * 3.4, 1.43, 0.83);
  for (const u of [0, 3, 6]) rect(deck, 11 + u, s * 2.7, 0.87, 0.86);
}
rect(play, 0, 0, 1.3, 1.4);
rect(play, 0, 3.1, 0.67, 1.8);
rect(play, 20, 0, 3.6, 1.5);
rect(play, 0, 16, 2.25, 1.35);
for (let i = 0; i < 4; i++) {
  const a = i * Math.PI / 2 + Math.PI / 4;
  shape(1301 + 3.1 * Math.cos(a), 1808 + 3.1 * Math.sin(a), 0.2);
}

export const trees = [], seats = [], lights = [];
// Avenues along the mapped walks, cut at junctions. Tighter spacing on
// the wooded western side; the long water views stay unobstructed.
for (const [x, z, u, v, n, species] of [
  [916,1718,879,1967,18], [930,1784,921,1827,5], [904,1869,901,1933,6],
  [920,1875,920,1918,4], [945,1897,952,1921,4], [907,1974,924,1992,3],
  [961,1875,973,1907,5], [957,1931,980,1911,3], [980,1841,1000,1793,6],
  [950,1697,996,1695,5], [927,1740,947,1718,3], [984,1735,1023,1726,5],
  [963,1793,994,1756,5], [1004,1758,1031,1759,4], [1037,1698,1086,1701,4],
  [1058,1721,1140,1734,8], [1063,1750,1140,1773,6], [1127,1744,1151,1747,3],
  [1173,1739,1159,1772,4], [1192,1742,1232,1737,4], [1182,1776,1242,1789,6],
  [1060,1790,1148,1823,9], [1060,1816,1114,1824,5], [1182,1835,1197,1856,3],
  [1190,1819,1238,1855,5], [1204,1806,1240,1818,4], [1255,1747,1242,1858,9,'cypress'],
  [1296,1820,1292,1859,4,'cypress'], [1309,1863,1341,1859,4],
  [1367,1814,1366,1846,3,'cedar'], [1378,1785,1450,1797,7],
  [1394,1739,1454,1759,5], [1447,1840,1490,1852,4], [1486,1865,1519,1874,3],
  [1544,1842,1566,1872,4], [1591,1838,1596,1877,3], [1608,1774,1598,1798,3],
  [1498,1742,1542,1750,4,'cypress'], [1456,1779,1460,1802,3],
  [1003,1828,991,1843,3], [970,1864,987,1893,4], [1027,1901,1062,1913,4],
  [1096,1907,1159,1917,5], [1012,1934,1064,1937,6], [1020,1956,1066,1956,4],
  [997,1929,986,1949,3], [1042,1986,1064,1998,3], [1095,1943,1186,1945,7],
  [1095,1981,1186,1974,7], [1048,2017,1205,2020,13], [1202,2008,1227,1998,3],
  [1210,1890,1225,1931,3], [1201,1919,1194,1944,3], [1230,1955,1228,1970,2],
  [1285,1912,1280,1939,3,'cypress'], [1283,1965,1275,2008,5,'cypress'],
  [1282,2032,1334,2041,5], [1326,1963,1355,2007,5], [1367,1971,1384,2009,4],
  [1400,1914,1403,1947,3], [1448,1912,1428,1944,4], [1465,1956,1462,1971,2],
  [1498,1956,1517,1995,4], [1503,1946,1530,1966,3], [1557,1967,1551,2016,5],
  [1586,1943,1574,2042,8], [1366,2045,1413,2055,5], [1444,2051,1504,2059,5],
]) {
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1), a = x + (u - x) * t, b = z + (v - z) * t;
    const h = 9.6 + 2.7 * Math.sin(a * 2.72 + b);
    trees.push([a, b, h, species || (i % 5 === 3 ? 'cedar' : 'plane')]);
    shape(a, b, h * 0.024);
  }
}
for (const [x, z, a, n, gap, side] of [
  [906,1845.5,0.094,7,15.5,4.4], [906,1845.5,0.094,7,15.5,-4.4],
  [1010,1849,0.118,10,14,-5.7], [1014,1869,0.118,10,14,5.7],
  [1166,1874,0.104,6,12.3,-3.6], [1292,1888,0.109,6,11.4,-4.3],
  [1271,1764,1.698,7,14,4.8], [1292,1779,1.678,6,15,-3.7],
  [1244,1951,1.68,6,14,4.6], [1276,1915,1.665,8,14,-3.8],
  [1481,1811,0.14,3,14,3.8], [1364,1805,0.10,6,13,3.7],
  [1402,1900,0.118,5,14,4.1], [1036,1925,0.041,9,15,4.1],
]) {
  for (let i = 0; i < n; i++) {
    const [u, v] = at([x, z, a], i * gap, side);
    if (i % 3 === 1) {
      seats.push([u, v, a + (side > 0 ? Math.PI : 0)]);
      shape(u, v, 1.05, 0.34, a);
    } else {
      lights.push([u, v]);
      shape(u, v, 0.18);
    }
  }
}

export function blocked(x, z, drive) {
  if (x < 844 || x > 1635 || z < 1660 || z > 2095) return false;
  if (drive && inside(x, z, park)) return true;
  if (x > 892 && x < 926 && z > 2036 && z < 2080 && inside(x, z, theater)) return true;
  if (x >= 1474 && x <= 1583 && z >= 1753 && z <= 1822 && inside(x, z, lake)) return true;
  if (x > 1248 && x < 1289 && (inside(x, z, channels[0]) || inside(x, z, channels[1]))) return true;
  // The cut in the seating ring opens onto the path at the north rim.
  if (x > 1003 && x < 1049 && z > 1779 && z < 1826) {
    const u = x - 1026, v = z - 1802, r = Math.hypot(u, v);
    if (r >= 13.55 && r < 21.7 && Math.abs(Math.atan2(u, -v) - 0.29) > 0.26) return true;
  }
  const list = bins.get(Math.floor(x / 16) * 256 + Math.floor(z / 16));
  if (!list) return false;
  for (const [a, b, w, d, c, s] of list) {
    const u = x - a, v = z - b;
    if (d ? Math.abs(u * c + v * s) < w && Math.abs(v * c - u * s) < d :
      u * u + v * v < w * w) return true;
  }
  return false;
}
