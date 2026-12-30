// Darakeh's village square is almost 550 m downhill. The river itinerary
// starts at the end of the road, where the path fans out at Sar Pol Bala.
export const bounds = [-1755, -12727, -1536, -12270];
export const places = [
  ['Darakeh River Walk', 'پیاده‌راه رود درکه', -1583, -12375, 'mountain',
    'Walk upstream between the plane trees, the Alborz terraces and the flower bridge',
    'Darake Darakeh River Evin Darakeh درکه رودخانه درکه اوین درکه'],
  ['Darakeh Trailhead · Sar Pol Bala', 'آغاز مسیر درکه · سر پل بالا', -1573, -12299, 'mountain',
    'Cross the upper village bridge for the fruit stalls and the trail to Palangchal',
    'Darakeh hiking trail Sar-e Pol-e Bala Palang Chal مسیر کوهنوردی درکه به پناهگاه پلنگچال'],
  ['Alborz Restaurant · Darakeh', 'رستوران البرز درکه', -1590, -12390, 'food',
    'Two tiers of mountain dining above the charcoal grill', 'Alborz Darake البرز'],
  ['Behesht Café · Darakeh', 'کافه بهشت درکه', -1574, -12385, 'cafe',
    'Follow the flower boxes across the stream to the samovar', 'Cafe Behesht Darake چای'],
  ['Chenaran Garden Restaurant', 'باغچه‌سرای چناران', -1607, -12525, 'food',
    'A plane-tree court with carpeted platforms and watermelons cooling by the fountain',
    'Chenaran Baghcheh Saray Darakeh باغچه سرای چناران درکه'],
  ['Jooybar Garden · Darakeh', 'باغ رستوران جویبار', -1688, -12648, 'cafe',
    'Walk through the vine gate to the cascade and the shaded garden over the river',
    'Jouybar Juybar garden restaurant Darakeh جویبار درکه'],
];

const arrivals = [
  [-1582.85, -12374, -1585.45, -12389.5, 0.061],
  [-1566.1, -12294.4, -1576.7, -12301.35, 0.257],
  [-1584.35, -12394.1, -1596.8, -12395.4, 0.201],
  [-1583.1, -12385.8, -1569.25, -12385.8, 0.03],
  [-1620, -12523.5, -1604.6, -12526, 0.114],
  [-1688, -12640, -1687.4, -12656, 0.133],
];
export function view([x, z]) {
  const i = places.findIndex(p => p[2] === x && p[3] === z);
  if (i < 0) return;
  const [a, b, tx, tz, pitch] = arrivals[i];
  return { p: [a, b], heading: Math.atan2(tx - a, b - tz), pitch };
}

// Two low grill rooms, the café & its annexe and the small group at
// Jooybar. Match pairs of vertices, never a swathe of the village.
const remodel = [
  [-1597,-12374,-1598,-12368], [-1603,-12368,-1604,-12363],
  [-1578,-12390,-1578,-12381], [-1577,-12394,-1576,-12391],
  [-1678,-12631,-1676,-12632], [-1684,-12641,-1680,-12640],
  [-1690,-12650,-1690,-12644], [-1686,-12658,-1686,-12655],
  [-1688,-12664,-1688,-12661], [-1680,-12675,-1681,-12666],
];
export function lot(x, z, points) {
  if (!points?.[1] || x < -1700 || x > -1560 || z < -12680 || z > -12355) return false;
  const [[u, v], [s, t]] = points;
  return remodel.some(([a, b, c, d]) => a === u && b === v && c === s && d === t);
}

// +u to the right as seen from outside, +v out the door.
export function frame(x, z, yaw = 0) {
  const c = Math.cos(yaw), s = Math.sin(yaw);
  const at = (u, v) => [x + c * u + s * v, z - s * u + c * v];
  return { x, z, c, s, at };
}
export function span([x, z], [a, b]) {
  return { ...frame(x, z, Math.atan2(z - b, a - x)), length: Math.hypot(a - x, b - z) };
}

// Keep collision and modelling in the same frames, including individual
// takhts. The covered aisles, courts, walk and crossings stay open on foot.
const cells = new Map();
function solid(f, u, v, w, d, cars = false) {
  const [x, z] = f.at(u, v), { c, s } = f;
  const dx = (Math.abs(w * c) + Math.abs(d * s)) / 2 + 0.6;
  const dz = (Math.abs(w * s) + Math.abs(d * c)) / 2 + 0.6;
  const q = { x, z, c, s, w: w / 2, d: d / 2, cars };
  for (let i = Math.floor((x - dx) / 32); i <= Math.floor((x + dx) / 32); i++)
    for (let j = Math.floor((z - dz) / 32); j <= Math.floor((z + dz) / 32); j++) {
      const key = i * 2048 + j;
      if (!cells.has(key)) cells.set(key, []);
      cells.get(key).push(q);
    }
}
export function blocked(x, z, drive = false) {
  const nearby = cells.get(Math.floor(x / 32) * 2048 + Math.floor(z / 32));
  if (!nearby) return false;
  const pad = drive ? 0.55 : 0.13;
  for (const q of nearby) {
    if (q.cars && !drive) continue;
    const u = x - q.x, v = z - q.z;
    if (Math.abs(u * q.c - v * q.s) <= q.w + pad &&
        Math.abs(u * q.s + v * q.c) <= q.d + pad) return true;
  }
  return false;
}

// West-bank trail, east-bank gardens, west-bank ascent. At the narrowest
// points the mapped 6 m water and 2 m footpath overlap; widen inland.
export const trail = [
  [[-1573,-12299],[-1570.9,-12306],[-1565.5,-12324],[-1571.5,-12341],
    [-1578.3,-12358],[-1584.7,-12380],[-1585.3,-12399],[-1583.5,-12411],[-1583,-12425]],
  [[-1583,-12425],[-1590.6,-12447],[-1596,-12464],[-1600.5,-12478],
    [-1599,-12487],[-1607,-12502],[-1619,-12522],[-1620,-12545],[-1637,-12554],[-1638,-12557],[-1640,-12574]],
  [[-1640,-12574],[-1644,-12587],[-1644,-12601],[-1651,-12616],[-1662,-12624],[-1674,-12627],
    [-1673,-12638],[-1684,-12643],[-1695,-12643],[-1706,-12651],[-1715,-12662],[-1722,-12679],[-1726,-12701]],
];
for (const path of trail) for (let i = 1; i < path.length; i++) {
  const f = span(path[i - 1], path[i]);
  solid(f, f.length / 2, 0, f.length + 0.4, 3.3, true);
}

export const stream = [
  [[-1575,-12282],[-1562,-12324],[-1567,-12342],[-1574,-12359],[-1581,-12382],[-1578,-12425]],
  [[-1578,-12425],[-1596,-12476],[-1621,-12508],[-1628,-12525],[-1625,-12561],[-1634,-12586]],
  [[-1634,-12586],[-1645,-12622],[-1673,-12646],[-1692,-12657],[-1699,-12667],[-1707,-12697],[-1710,-12724]],
];
for (const path of stream) for (let i = 1; i < path.length; i++) {
  const f = span(path[i-1], path[i]);
  // Leave the short overlap of the base water ribbon and the road end open.
  const start = f.z === -12282 ? 18 : 0;
  solid(f, (start + f.length) / 2, 0, f.length - start, 5.8, true);
}

export const bridges = [
  // The lower footbridge ends on a fork. Keep the two exits separate.
  [0,-1567.9,-12295.65,-1576.3,-12301.1,1.56,'fork'],
  [0,-1584.35,-12385.8,-1575.8,-12385.8,1.64,'flowers'],
  [1,-1600.5,-12478,-1599,-12487,1.43,'blue'],
  [1,-1620,-12545,-1637,-12554,1.57,'green'],
  [2,-1688,-12647.8,-1688,-12661.1,1.56,'vine'],
].map(([reach, x, z, a, b, width, style]) => {
  const f = span([x, z], [a, b]);
  const rails = [-1, 1].map(side => {
    let start = 0, end = f.length;
    if (style === 'fork') {
      if (side > 0) end = 3.93;
      else start = 3.4;
    }
    if (style === 'flowers') start = 3.2;
    solid(f, (start + end) / 2, side * width, end - start, 0.16);
    return [side * width, start, end];
  });
  if (style !== 'fork') solid(f, f.length / 2, 0, f.length, width * 2, true);
  return { ...f, reach, width, style, rails };
});

export const edges = [
  [0,-1568.8,-12304,-1563.7,-12321], [0,-1563.9,-12325,-1569.7,-12341],
  [0,-1569.7,-12341,-1576.1,-12358], [0,-1576.1,-12358,-1581.2,-12377],
  [0,-1573.5,-12341,-1579.8,-12357,'wall'], [0,-1582.2,-12360,-1584,-12365,'wall'],
  [0,-1581.8,-12390,-1581.4,-12408], [0,-1581.4,-12408,-1581,-12425],
  [0,-1592,-12406,-1589,-12423,'wall'],
  [1,-1581,-12425,-1588.7,-12447], [1,-1588.7,-12447,-1593.3,-12463],
  [1,-1587.4,-12427,-1596.7,-12455,'wall'], [1,-1596.7,-12455,-1602.7,-12470,'wall'],
  [1,-1615.7,-12508,-1621,-12522], [1,-1621,-12522,-1622,-12542],
  [1,-1636.3,-12558,-1638,-12574], [1,-1641,-12556,-1643,-12574,'wall'],
  [2,-1638,-12574,-1642,-12587], [2,-1642,-12587,-1642,-12601],
  [2,-1642,-12601,-1649,-12617], [2,-1649,-12617,-1661,-12626],
  [2,-1647,-12585,-1647,-12600,'wall'], [2,-1647,-12600,-1654,-12614,'wall'],
  [2,-1698,-12648,-1704.6,-12653], [2,-1704.6,-12653,-1713,-12663],
  [2,-1713,-12663,-1720,-12680], [2,-1718,-12661,-1725,-12679,'wall'],
].map(([reach, x, z, a, b, style]) => {
  const f = span([x, z], [a, b]);
  solid(f, f.length / 2, 0, f.length, style ? 0.48 : 0.19);
  return { ...f, reach, style };
});

export const gate = frame(-1576.7, -12301.35, 0.993);
export const gardenGate = frame(-1688, -12648);
for (const f of [gate, gardenGate]) for (const side of [-1, 1])
  solid(f, side * 2.28, 0, 0.82, 0.85);

export const markers = [
  [0, -1575.2, -12377.65, -0.75, 'river'],
  [1, -1596.25, -12486, -0.54, 'onward'],
  [1, -1617, -12544, -0.18, 'river'],
  [2, -1696.5, -12640.5, 0.6, 'onward'],
  [2, -1721.6, -12692, 0.2, 'onward'],
].map(([reach, x, z, yaw, text]) => {
  const f = frame(x, z, yaw);
  solid(f, 0, 0, 0.21, 0.21);
  return { ...f, reach, text };
});

export const stalls = [
  [0, -1575, -12309, 1.16, 'sour', 5.2, 2.7],
  [0, -1570.6, -12323, 1.55, 'nuts', 4.5, 2.8],
  [0, -1592.4, -12374.25, 2.98, 'grill', 13.7, 5.1],
  [0, -1597.3, -12368.7, 2.98, 'bread', 10.1, 5.1],
  [2, -1675.55, -12634, 1.57, 'tea', 6.3, 4.3],
  [2, -1682.2, -12639.6, 2.76, 'sour', 4.6, 2.75],
].map(([reach, x, z, yaw, type, w, d]) => {
  const f = frame(x, z, yaw);
  solid(f, 0, (0.85 - d) / 2, w, d + 0.85);
  return { ...f, reach, type, w, d };
});

export const restaurants = [
  [0, 'alborz', -1596.8, -12395.4, Math.PI / 2, 18, 7.6,
    [[-6.55,4],[-3.2,4],[3.2,4],[6.55,4],[-5,8],[5,8]]],
  [0, 'behesht', -1569.25, -12385.8, -Math.PI / 2, 12.1, 4.3,
    [[-4.1,3.8],[4.1,3.8]]],
  [1, 'chenaran', -1604.6, -12526, -1.26, 16, 3.6,
    [[-5.5,3],[5.5,3],[-5.5,7.4],[5.5,7.4]]],
  [2, 'jooybar', -1682, -12665.2, 0, 18.6, 8.5,
    [[-1.6,3.1],[2,3.1],[5.6,3.1]]],
].map(([reach, id, x, z, yaw, w, d, seats]) => {
  const f = frame(x, z, yaw);
  solid(f, 0, -d / 2, w, d);
  solid(f, 0, 4.8, w, 9.6, true);
  solid(f, 0, 0.51, 3.6, 1.02);
  for (const [u, v] of seats) solid(f, u, v, 3, 2.44);
  if (id === 'chenaran') solid(f, -1, 6.9, 3.02, 3.02);
  const columns = [];
  for (const s of [-1, 1]) {
    if (id === 'alborz') for (const u of [1.47, 4.88, 8.38]) columns.push([s*u, 3.86]);
    if (id === 'behesht') for (const u of [2.14, 6.06]) columns.push([s*u, 5.61]);
    if (id === 'jooybar') columns.push([s*8.01, 4.31]);
  }
  for (const [u, v] of columns) solid(f, u, v, 0.18, 0.18);
  return { ...f, reach, id, w, d, seats, columns };
});
export const cascade = frame(-1675.9, -12653.35, -0.524);
solid(cascade, 0, -0.82, 12.6, 3);

// Outcrops frame the bends without occupying the walking surface.
export const crags = [
  [0,-1586,-12316,5.7,5], [0,-1579,-12331,5.3,6.6], [0,-1556,-12341,4,4],
  [0,-1598,-12417,5.7,6.7], [1,-1603,-12440,6.2,7], [1,-1592,-12434,3,3.3],
  [1,-1618,-12465,6,6.4], [1,-1624,-12495,7,9], [1,-1639,-12521,6,5],
  [1,-1648,-12562,6,7.1], [1,-1618,-12572,5.2,4],
  [2,-1656,-12589,7.2,7.8], [2,-1660,-12609,5.4,5], [2,-1631,-12613,6.4,6],
  [2,-1698,-12632,6.2,6], [2,-1728,-12654,8.5,10], [2,-1736,-12676,9,13],
  [2,-1705,-12680,4,5], [2,-1716,-12696,5,6.8],
];
for (const [, x, z, r] of crags) solid(frame(x, z), 0, 0, r * 1.62, r * 1.52);
