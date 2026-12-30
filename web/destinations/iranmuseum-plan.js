// The ancient museum's iwan and arrival belong to sites.js. Its playable
// east and north galleries and the Islamic museum share a garden walk.
export const bounds = [1303, 1389, 1438, 1497];
const stops = [
  ['Museum of Islamic Archaeology and Art of Iran', 'موزه باستان‌شناسی و هنر اسلامی ایران',
    1397, 1463, 'museum', 'Enter the black stone portal and follow the brass line to the domed hall',
    'National Museum of Iran Islamic Era Museum Post-Islamic Museum of Islamic Art موزه دوران اسلامی موزه ملی ایران',
    [1393, 1493, 1397.5, 1466, .268]],
  ['Baysonghor Quran Hall', 'تالار قرآن بایسنغری',
    1397, 1435, 'museum', 'See the monumental manuscript leaf beneath the central dome',
    'National Museum of Iran Baysunghur Koran calligraphy قرآن بایسنقر میرزا خوشنویسی',
    [1396.3, 1439.2, 1397.5, 1433, .144]],
  ['Dar-e Behesht Mihrab', 'محراب در بهشت',
    1379, 1436, 'museum', 'Ilkhanid gallery · compare the gold and cobalt reliefs with the pierced turquoise jugs',
    'Gate of Paradise Qom lustre tiles Islamic Art Ilkhanids ایلخانی کاشی زرین‌فام قم',
    [1382.7, 1436.4, 1376.6, 1435.5, .127]],
  ['Seljuq Astrolabe Gallery', 'تالار اسطرلاب سلجوقی',
    1398, 1417, 'museum', 'A brass star map in front of the carved plaster niche',
    'Seljuk Islamic Art astronomical instruments Saljuq سلجوقیان نجوم',
    [1396.8, 1419.45, 1397.5, 1415.5, .054]],
  ['Nishapur Ceramics Gallery', 'تالار سفال نیشابور',
    1417, 1435, 'museum', 'Look into the painted bowls of Khorasan in the eastern gallery',
    'Neyshabur early Islamic pottery Islamic Art سده‌های نخست اسلامی سفالینه خراسان',
    [1414.4, 1436.65, 1419.3, 1435.5, -.029]],
  ['Apadana Bull Capital', 'سرستون گاو دوسر آپادانا',
    1321, 1410, 'museum', 'Walk around the paired bulls and find the royal audience relief behind them',
    'Iran Bastan National Museum of Iran Persepolis Achaemenids تخت جمشید هخامنشی موزه ایران باستان',
    [1323.8, 1414.5, 1320, 1407, .169]],
  ['Shahr-e Sukhteh Goblet', 'جام شهر سوخته',
    1333, 1463, 'museum', 'Watch the five painted goats become a single leap in the pottery gallery',
    'Burnt City animation cup Iran Bastan National Museum of Iran بز کوهی پویانمایی موزه ایران باستان',
    [1334.82, 1463.48, 1331.45, 1463, .027]],
  ['National Museum Garden Walk', 'گذر باغ موزه ملی ایران',
    1353, 1466, 'park', 'Follow the fountains between the brick galleries and the white museum',
    'Iran Bastan Si Tir Islamic Museum garden حیاط موزه ملی سی تیر',
    [1353.4, 1469.7, 1353.5, 1446, -.027]],
];
export const places = stops.map(s => s.slice(0, 7));
export function view([x, z]) {
  const stop = stops.find(p => p[2] === x && p[3] === z);
  if (!stop) return;
  const [a, b, tx, tz, pitch] = stop[7];
  return { p: [a, b], heading: Math.atan2(tx - a, b - tz), pitch };
}

// /api/scene/3/3?buildings=2: stepped 20-vertex museum and specific
// inferred shells around the portals, planting and Iran Bastan galleries.
// In particular retain the blocks north of both buildings and east of here.
const lots = [
  [1397.5, 1435.7], [1394.6, 1470.2], [1413, 1458.5], [1423.5, 1449.5],
  [1418.3, 1416.7], [1373.1, 1444.5], [1362, 1461.8], [1325, 1434.1], [1311.8, 1480],
];
export function lot(x, z, points) {
  return x > 1311 && x < 1424 && z > 1416 && z < 1481 &&
    lots.some(([a, b]) => Math.abs(x - a) < .1 && Math.abs(z - b) < .1);
}

// Full dimensions throughout. Each wing is in a frame looking out of its
// end wall. The two open ends link the south forecourt and west garden.
export const wings = [
  [0, 1, 0, true], [-Math.PI / 2, 0, -1, true],
  [Math.PI, -1, 0, false], [Math.PI / 2, 0, 1, false],
];
export const both = [-1, 1];
export const beds = [
  [1312, 1480, 15, 2.8], [1332, 1480, 6, 2.8],
  [1346.6, 1417, 3.6, 22], [1360.4, 1417, 3.6, 22],
  [1346.6, 1454, 3.6, 22], [1360.4, 1454, 3.6, 22],
  [1377, 1463.5, 12, 4], [1418, 1463.5, 12, 4],
  [1381, 1485, 4, 17], [1414, 1485, 4, 17],
  [1371.5, 1419.7, 6, 4.4], [1423.5, 1419.7, 6, 4.4],
  [1371.5, 1451, 6, 4.4], [1423.5, 1451, 6, 4.4],
];
export const pools = [[1353.5, 1417, 4.6, 19], [1353.5, 1454, 4.6, 19]];
export const seats = [], lamps = [], trees = [];
for (const k of both) {
  for (const z of [1417, 1454]) {
    const x = 1353.5 + k * 6.9;
    seats.push([x - k * 2.35, z, k]);
    for (const t of both) {
      trees.push([x, z + t * 7.6, t === k ? 10 : 8, t === k ? 'plane' : 'cypress']);
      lamps.push([x - k * 2.35, z + t * 7.6]);
    }
  }
  for (const z of [1419.7, 1451]) trees.push([1397.5 + 26 * k, z, 10.5, 'cypress']);
  for (const z of [1479, 1491]) trees.push([1397.5 + 16.5 * k, z, 10 + k, 'cypress']);
  for (const z of [1475.5, 1492]) lamps.push([1397.5 + 12 * k, z]);
  seats.push([1397.5 + 13.4 * k, 1484.5, k]);
  trees.push([1397.5 + 22 * k, 1463.5, 10, 'plane']);
}
lamps.push([1330.4, 1480], [1364, 1464], [1359.8, 1401.5]);

// Partition the solids before rendering; walking around the glass cases
// should cost a handful of box checks rather than a scan of the museum.
const bins = new Map();
function solid(x, z, w, d) {
  const a = w / 2 + .2, b = d / 2 + .2;
  const rect = [x - a, z - b, x + a, z + b];
  for (let u = Math.floor(rect[0] / 8); u <= Math.floor(rect[2] / 8); u++)
    for (let v = Math.floor(rect[1] / 8); v <= Math.floor(rect[3] / 8); v++) {
      const key = u * 1024 + v;
      if (!bins.has(key)) bins.set(key, []);
      bins.get(key).push(rect);
    }
}
for (const [x, z, w, d] of [...beds, ...pools]) solid(x, z, w, d);
for (const [x, z] of seats) solid(x, z, .6, 2);
for (const [x, z] of lamps) solid(x, z, .42, .42);
solid(1343.6, 1440.8, 2.25, .48);
solid(1366.7, 1480, 2.25, .48);
for (const [, c, s, open] of wings) {
  const block = (u, v, w, d) => solid(1397.5 + c * u + s * v, 1435.5 + c * v - s * u,
    s ? d : w, s ? w : d);
  block(14.85, 14.85, 9.3, 9.3);
  for (const k of both) {
    block(k * 10.1, 24, .8, 8.99);
    block(k * 9.85, 19.12, .7, 18);
    block(k * 6.2, 28.5, 8.6, 1);
    block(k * 6.6, 29.65, 7.8, 1.3);
    block(k * 6.9, 31.06, 7.2, 1.52);
    if (open) block(k * 5.7, 32.25, 1.34, 1.34);
    block(k * 9.55, 6.7, .9, .9);
    block(k * 6.35, 18, 1.65, 4.2);
  }
  if (!open) {
    block(0, 29.4, 7, 4.3);
    block(0, 27.72, 19.5, .76);
  }
}
solid(1397.5, 1433, 3.7, 1.62); // folio
solid(1376.3, 1435.5, 1.6, 6.8); // freestanding mihrab
solid(1397.5, 1415.5, 3.5, 1.62);
solid(1419.3, 1435.5, 1.85, 5);

// The archaeology walk wraps the north and east sides of the brick block.
// Gaps: east crosswalk at 1435.5 and south door at 1335.5.
export const brickWalls = [
  [1324, 1393, 34, 5], [1307.46, 1409.75, .92, 28.5],
  [1318.6, 1422.5, 23.2, 3], [1330.23, 1447.5, .86, 53],
  [1340.54, 1414.25, .92, 37.5], [1340.54, 1456, .92, 36],
  [1331.4, 1473.55, 3.2, .9], [1339.5, 1473.55, 3, .9],
];
for (const r of brickWalls) solid(...r);
solid(1340, 1414.25, .28, 37.5);
solid(1340, 1456, .28, 36);
solid(1307.96, 1409.75, .28, 28.5);
solid(1320, 1407, 4, 4);
solid(1320, 1395.98, 15.5, 1.05);
for (const x of [1311, 1329]) {
  for (const z of [1402, 1414]) solid(x, z, 1.6, 4.3);
}
for (const z of [1427.5, 1451.5, 1463]) solid(1331.45, z, 1.58, 4);
for (const z of [1423.5, 1445.5, 1457]) solid(1338.98, z, 1.6, 4);

export function blocked(x, z, drive) {
  if (x < bounds[0] || x > bounds[2] || z < bounds[1] || z > bounds[3]) return false;
  // Leave the full width of the street along the southern kerb.
  if (drive) return (x >= 1304 && x < 1434 && z < 1495 && z > 1390 && (x >= 1329 || z <= 1424 || z >= 1477));
  const bin = bins.get(Math.floor(x / 8) * 1024 + Math.floor(z / 8));
  if (bin) for (const [l, t, r, b] of bin) if (x > l && z > t && x < r && z < b) return true;
  return false;
}
