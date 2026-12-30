// Abbasabad hills, west and east of Modarres. Metres in the street packet grid.
export const bounds = [1460, -6400, 2190, -5050];

export const places = [];
export const signs = {};
const cameras = [];
function pin(id, en, fa, x, z, kind, subtitle, aliases, a, b, pitch) {
  const place = [en, fa, x, z, kind, subtitle, aliases];
  places.push(place);
  signs[id] = place;
  cameras.push([a, b, pitch]);
}

pin('park', 'Ab-o-Atash Park', 'پارک آب و آتش', 1628, -6281, 'park',
  'Abbasabad · Tulip walk to the water and fire court', 'Water and Fire Park Abo Atash Ebrahim بوستان آب و آتش حضرت ابراهیم', 1624, -6261, 0.1);
pin('jets', 'Ab-o-Atash Fountain', 'آبنمای آب و آتش', 1632, -6310, 'landmark',
  'Walk through the rings of dancing jets', 'Water play splash pad فواره آب بازی', 1608, -6292, 0.065);
pin('fire', 'Ab-o-Atash Fire Towers', 'برج‌های آتش', 1653, -6310, 'tower',
  'Four lantern towers · Flames at sunset and night', 'Water and Fire Towers برج آتش', 1634, -6283, 0.18);
pin('stage', 'Ab-o-Atash Amphitheater', 'آمفی‌تئاتر روباز آب و آتش', 1592, -6272, 'theater',
  'Open-air stage and scalloped tensile roof', 'Abo Atash Park Open Venue amphitheatre آمفی تئاتر', 1614, -6278, 0.16);
pin('horse', 'Siyavash Statue', 'تندیس سیاوش', 1625, -6240, 'landmark',
  'A rider from the Shahnameh', 'Siavash Siyavosh مجسمه سیاوش شاهنامه', 1628, -6229, 0.12);
pin('ebrahim', 'Ebrahim in the Fire', 'ابراهیم در آتش', 1645, -6264, 'landmark',
  'Ab-o-Atash · The story in metalwork', 'Abraham Hazrat Ebrahim حضرت ابراهیم', 1643, -6250, 0.07);
pin('khoone', 'Khoone Restaurant', 'رستوران خونه', 1569, -6365, 'food',
  'Kaman · Red-framed kitchen and terrace', 'Khooneh Khune', 1564, -6350, 0.075);
pin('bene', 'Bene Restaurant', 'رستوران گیلکی بنه', 1579, -6363, 'food',
  'Kaman · Gilaki kitchen', 'Gilaki Baneh', 1584, -6349, 0.055);
pin('gap', 'Gap Café Restaurant', 'کافه رستوران گپ', 1569, -6346, 'cafe',
  'Kaman · Coffee at the north entrance', 'Gap Cafe', 1582, -6344, 0.045);
pin('simorgh', 'Simorgh Park', 'بوستان سیمرغ', 1496, -6111, 'park',
  'Shahidi · Wing garden', 'Simorq پارک سیمرغ', 1500, -6099, 0.09);

pin('light', 'Ab-o-Atash Lighthouse', 'فانوس دریایی آب و آتش', 1655, -6008, 'tower',
  'Banader · Beacon by the west end of Tabiat Bridge', 'Fanoos Fanous Daryayi', 1628, -5995, 0.23);
pin('port', 'Banader Park', 'بوستان بنادر', 1676, -5930, 'park',
  'Ports Park · Sailboat lawn and anchor walk', 'Ports Park Bandar پارک بنادر', 1657, -5918, 0.08);
pin('kolbeh', 'Kolbeh Café Restaurant', 'کافه رستوران کلبه', 1602, -5968, 'cafe',
  'Banader · Timber cabin under the trees', 'Kolbeh Cafe', 1616, -5971, 0.065);
pin('venice', 'Venice Restaurant', 'رستوران ونیز', 1607, -5956, 'food',
  'Banader · Striped awnings and terrace', 'Venezia ونیز', 1620, -5953, 0.045);
pin('island', 'Jazireh Food Court', 'فودکورت جزیره', 1730, -5828, 'food',
  'Sail canopies above the island tables', 'Jazire Island فود کورت جزیره', 1731, -5809, 0.16);
pin('wood', 'The Wooden Path Food Court', 'مجموعه رستوران‌های راه چوبی', 1616, -5812, 'food',
  'Rah-e Choobi · Timber walk and restaurant stalls', 'Rahe Choobi Rah Chooby', 1602, -5805, 0.035);
pin('viuna', 'Café Viuna · Banader', 'کافه ویونا بنادر', 1593, -5823, 'cafe',
  'West entrance to the wooden path', 'Cafe Viuna Viona', 1599, -5815, 0.09);
pin('social', 'Social Café', 'کافه سوشال', 1640, -5802, 'cafe',
  'East end of the wooden path', 'Social Cafe', 1624, -5794, 0.12);
pin('pier', 'Eskeleh Café', 'کافه اسکله', 1662, -5842, 'cafe',
  'Pier café · A timber bow and portholes', 'Eskeleh Cafe', 1674, -5831, 0.15);
pin('rides', 'Ab-o-Atash Children’s Funfair', 'شهربازی کودک آب و آتش', 1723, -5778, 'fair',
  'Striped carousel by the clock garden', 'Carousel شهربازی کودکان', 1708, -5769, 0.06);
pin('clock', 'Ab-o-Atash Clock', 'ساعت بزرگ آب و آتش', 1735, -5742, 'landmark',
  'Garden clock · Above Hemmat', 'Big clock ساعت بزرگ', 1726, -5758, -0.035);
pin('silk', 'Abrisham Bridge', 'پل ابریشم', 1674, -5699, 'view',
  'Silk Bridge · North approach over Hemmat', 'Silk Bridge Pol-e Abrisham', 1689, -5793, 0.18);

pin('skate', 'Ab-o-Atash Skate Park', 'پیست اسکیت آب و آتش', 1638, -5616, 'fair',
  'Quarter pipes and grind rails', 'Skatepark BMX', 1645, -5598, 0.01);
pin('mina', 'Gonbad Mina Planetarium', 'آسمان‌نمای گنبد مینا', 1652, -5553, 'museum',
  'Mina Dome · Walk in from the south for the star show', 'Mina Dome Gonbad-e Mina آسمان نمای گنبد مینا', 1648, -5498, 0.24);
pin('cinema', 'Ab-o-Atash Game Cinema', 'سینما گیم آب و آتش', 1725, -5496, 'cinema',
  'Cinema Game · East of the planetarium', 'Cinema Game', 1719, -5483, 0.12);
pin('quest', 'Jostojo Park', 'بوستان جستجو', 1527, -5474, 'park',
  'Shahidi · Discovery garden and hedge paths', 'Jostoju Search Park جست‌وجو', 1541, -5473, 0.01);
pin('nowruz', 'Nowruz Park', 'بوستان نوروز', 1663, -5273, 'park',
  'Haft-sin garden and the Caspian shoreline', 'Nowruz Garden Norooz Park ECO پارک نوروز باغ نوروز هفت سین', 1660, -5260, 0.02);
pin('music', 'Nowruz Musical Fountain', 'آبنمای موزیکال بوستان نوروز', 1669, -5332, 'lake',
  'Waves of coloured jets on the upper lake', 'Nowrooz fountain آب نمای موزیکال', 1709, -5311, 0.105);
pin('fame', 'Mashaheer Square', 'میدان مشاهیر', 1701, -5255, 'square',
  'Square of Fame · Tiled portal and bronze busts', 'Square of Fame Mashahir مشاهیر ایران', 1723, -5256, 0.095);
pin('caspian', 'Caspian Lakes', 'دریاچه‌های خزر', 1680, -5182, 'lake',
  'Nowruz · Khazar lakes and the lakeside pavilions', 'Khazar Lake دریاچه مصنوعی خزر', 1668, -5144, 0.035);

pin('forest', 'Taleghani Forest Park', 'بوستان جنگلی طالقانی', 2063, -5964, 'park',
  'Woodland pavilion on the Abbasabad ridge', 'Taleghani Park Taleqani پارک طالقانی جهان کودک', 2046, -5972, 0.11);
pin('arghavan', 'Arghavan Path', 'گذر ارغوان', 2059, -6302, 'park',
  'North walk · Blossoms and picnic circles', 'Arqavan Redbud', 2049, -6293, 0.01);
pin('hoops', 'Taleghani Basketball Court', 'زمین بسکتبال طالقانی', 2054, -6093, 'stadium',
  'Outdoor hoops among the pines', 'Basketball Taleqani', 2043, -6074, -0.015);
pin('sarv', 'Sarvestan Path', 'گذر سروستان', 2073, -6020, 'park',
  'Cypress avenue above Tabiat Bridge', 'Sarvestān Cypress', 2052, -6031, 0.025);
pin('flag', 'Iran Flag Tower', 'برج پرچم ایران', 2100, -5782, 'tower',
  'Taleghani · The giant tricolour on the hill', 'Iranian flagpole پرچم بزرگ ایران', 2103, -5624, 0.455);
pin('elm', 'Narvan Path', 'گذرگاه نارون', 2144, -5626, 'park',
  'Southern elm walk and spiral garden', 'Nārvan Path', 2149, -5605, 0.13);

export function view([x, z]) {
  const i = places.findIndex(p => p[2] === x && p[3] === z);
  if (i < 0) return;
  const [a, b, pitch] = cameras[i];
  return { p: [a, b], heading: Math.atan2(x - a, b - z), pitch };
}

// Vertex averages of the two OSM roofs and four small imagery shells.
// In particular preserve the Maritime Organization towers behind Rah-e Choobi.
const replace = [[1583.2, -6269.7], [1652.9, -5551.2], [1573.25, -6366.25],
  [1628.75, -5817.5], [1622.5, -5811], [1632.25, -5806]];
export function lot(x, z, points) {
  return replace.some(([a, b]) => Math.abs(x - a) < 0.4 && Math.abs(z - b) < 0.4);
}

// OSM water rings. The dry causeways between the three basins stay walkable.
export const lakes = [
  [[1670,-5358],[1644,-5352],[1656,-5337],[1642,-5319],[1641,-5302],[1644,-5292],
    [1699,-5292],[1703,-5295],[1705,-5337]],
  [[1709,-5234],[1659,-5233],[1657,-5212],[1645,-5199],[1642,-5166],[1646,-5155],
    [1654,-5150],[1669,-5148],[1706,-5153],[1714,-5158],[1727,-5187],[1726,-5194]],
  [[1761,-5126],[1742,-5126],[1743,-5137],[1735,-5140],[1725,-5128],[1720,-5131],
    [1719,-5140],[1707,-5144],[1659,-5135],[1655,-5131],[1682,-5088],[1694,-5079],
    [1708,-5076],[1771,-5090],[1776,-5105],[1775,-5118]],
];
function inLake(x, z, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [a, b] = ring[i], [u, v] = ring[j];
    if ((b > z) !== (v > z) && x < (u - a) * (z - b) / (v - b) + a) inside = !inside;
  }
  return inside;
}

export const towers = [[1647, -6328], [1653, -6317], [1653, -6303], [1647, -6292]];
// Key, centre, full width and depth, plan angle (front faces south at 0).
export const stalls = [
  ['khoone', 1569, -6365, 7.8, 13, 0], ['bene', 1577, -6365, 7.8, 13, 0],
  ['gap', 1569, -6346, 5, 5, -1.571],
  ['kolbeh', 1602, -5968, 10, 9, -1.571], ['venice', 1607, -5956, 10, 8, -1.571],
  ['pier', 1662, -5842, 9, 6, -0.72],
  ['island', 1730, -5830, 12, 6, 0], ['fish', 1719, -5825, 8, 5, -0.84],
  ['viuna', 1595, -5823, 6, 5, -0.51], ['wood', 1623, -5812, 7.6, 5, 1.33],
  ['grill', 1630, -5817, 7, 5.2, -0.23], ['social', 1634, -5806, 10, 5.8, 0],
  ['cinema', 1725, -5496, 14, 11, 0],
];

// Local bins for the small obstacles. This data is independent of which
// scenery chunks have been visited; even the planetarium door works offline.
const cells = new Map();
const cell = (x, z) => Math.floor(x / 32) * 1024 + Math.floor(z / 32);
function solid(x, z, w, d, angle = 0) {
  const c = Math.cos(angle), s = Math.sin(angle), r = w + (d || 0);
  const test = d ? (a, b) => Math.abs((a-x)*c + (b-z)*s) < w && Math.abs((b-z)*c - (a-x)*s) < d
    : (a, b) => (a-x)**2 + (b-z)**2 < w*w;
  for (let a = x-r; a < x+r+32; a += 32) for (let b = z-r; b < z+r+32; b += 32) {
    const k = cell(a, b);
    if (!cells.has(k)) cells.set(k, []);
    cells.get(k).push(test);
  }
}
for (const [, x, z, w, d, angle] of stalls) solid(x, z, w/2 + 0.12, d/2 + 0.12, angle);
for (const [x, z] of towers) solid(x, z, 1.54);
export const gazebos = {
  lakes: [[1630,-5191,5],[1747,-5193,4],[1635,-5138,4]],
  north: [[2050,-6281,4.9],[2048,-6216,4.9]],
  forest: [[2063,-5964,5.28],[2077,-5923,4]],
  elm: [[2159,-5646,3.8],[2041,-5702,4.6]],
};
for (const [x,z,r] of Object.values(gazebos).flat()) for (let j=0; j<8; j++) {
  const t = (j+0.5)*Math.PI/4;
  solid(x+r*Math.cos(t),z+r*Math.sin(t),0.27);
}
for (let j=0; j<=5; j++) {
  const t = -1.19+j*0.476;
  solid(1599-22*Math.cos(t),-6272+22*Math.sin(t),0.54);
}
for (const p of [
  [1625,-6240,2.38,1.04], [1645,-6264,5.1,0.84], [1496,-6111,1.7],
  [1655,-6008,2.66], [1676,-5930,6.45,1.85], [1658,-5948,1.55],
  [1723,-5778,5.22], [1735,-5742,5.1], [1680,-5764,0.75], [1690,-5764,0.75],
  [1621,-5616,2.6,7.6], [1646,-5616,2.6,7.6], [1635,-5616,3.8,2.8],
  [1527,-5474,1.6], [1663,-5273,3.25,1.35], [2100,-5782,3.5],
  [2054,-6107.9,0.42], [2054,-6078.1,0.42], [2144,-5626,1.55],
  [1716,-5835,0.28], [1741,-5835,0.28], [1741,-5815,0.28], [1716,-5815,0.28],
  [1598,-6279.7,0.63,0.56], [1598,-6264.3,0.63,0.56],
]) solid(...p);
for (const s of [-1, 1]) {
  solid(1701, -5255 + 6.4*s, 1.68, 2.45);
  for (let x = 1620; x <= 1740; x += 15) solid(x, -5255 + 10*s, 0.79);
}
export const fins = 20;
for (let i = 0; i < fins; i++) {
  const t = (i + 0.5) * 2 * Math.PI / fins;
  solid(1652 + 24.7*Math.cos(t), -5553 + 24.7*Math.sin(t), 1.15);
}

function pedestrian(x, z) {
  if (x > 1986 && x < 2172 && z > -6360 && z < -5580) return true;
  if (z < -5730) return (
    (x > 1572 && x < 1690 && z > -6325 && z < -6040) ||
    (x > 1582 && x < 1662 && z > -6040 && z < -5926) ||
    (x > 1640 && x < 1760 && z > -5940 && z < -5752) ||
    (x > 1595 && x < 1640 && z > -5820 && z < -5784)
  );
  return (x > 1600 && x < 1650 && z > -5630 && z < -5570) ||
    (x > 1600 && x < 1704 && z > -5570 && z < -5480) ||
    (x > 1600 && x < 1768 && z > -5444 && z < -5100) ||
    (x > 1496 && x < 1554 && z > -5500 && z < -5420);
}

export function blocked(x, z, drive) {
  if (x < bounds[0] || x > bounds[2] || z < bounds[1] || z > bounds[3]) return false;
  if (drive && pedestrian(x, z)) return true;
  if (x >= 1641 && x <= 1776 && z >= -5358 && z <= -5076)
    for (const ring of lakes) if (inLake(x, z, ring)) return true;
  if (Math.abs(x - 1652) < 22 && Math.abs(z + 5553) < 22) {
    const r = Math.hypot(x - 1652, z + 5553);
    if (r > 18.7 && r < 21.3 && (z < -5553 || Math.abs(x - 1652) > 3.08)) return true;
  }
  // The concrete fan faces east; the orchestra and middle aisle are open.
  if (x < 1596 && x > 1575 && z > -6294 && z < -6250) {
    const r = Math.hypot(x - 1599, z + 6272);
    if (r > 12 && r < 21.4 && x < 1599 - r*0.39 && Math.abs(z + 6272) > 1.15) return true;
  }
  const bin = cells.get(cell(x, z));
  if (bin) for (const hit of bin) if (hit(x, z)) return true;
  return false;
}
