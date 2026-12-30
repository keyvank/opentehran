// Ekbatan · OSM superblock axes in the local east/south metre grid.
// Both scene construction and collision use these same oriented rectangles.
export const bounds = [-8720, -1840, -7640, -155];
export const places = [];
const arrivals = [];
function stop(en, fa, x, z, kind, subtitle, aliases, tx, tz, pitch) {
  places.push([en, fa, x, z, kind, subtitle, aliases]);
  arrivals.push({ p: [x, z], heading: Math.atan2(tx - x, z - tz), pitch });
}

stop('Ekbatan', 'شهرک اکباتان', -7960, -1152, 'district',
  'District 5 · Phase 1, A4 garden', 'Shahrak-e Ekbatan Town Ecbatan A4 شهرک اکباتان فاز یک بلوک A۴',
  -7998, -1226, 0.22);
stop('Ekbatan · Block B4', 'بلوک بی ۴ اکباتان', -7940, -1483, 'view',
  'Phase 1 · Stepped courts', 'B4 اکباتان بلوک B۴', -8028, -1514, 0.2);
stop('Ekbatan Bazaar 11', 'بازارچه ۱۱ اکباتان', -7909, -1436, 'shop',
  'Phase 1 · Northern arcade', 'بازارچه یازده', -7913, -1465, 0.045);
stop('Ekbatan Bazaar 10', 'بازارچه ۱۰ اکباتان', -7906, -1333, 'shop',
  'Phase 1 · Sun shades', 'بازارچه ده', -7903, -1308, 0.04);
stop('Ekbatan Bazaar 9', 'بازارچه شماره ۹ اکباتان', -7905, -1271, 'shop',
  'Phase 1 · Opticians arcade', 'بازارچه نه', -7901, -1224, 0.035);
stop('Ekbatan Bazaar 8', 'بازارچه شماره ۸ اکباتان', -7901, -1106, 'shop',
  'Phase 1 · Coffee arcade', 'بازارچه هشت قهوه', -7905, -1140, 0.045);
stop('Dastgerdi Stadium', 'ورزشگاه شهید دستگردی', -7986, -789, 'stadium',
  'Ekbatan · PAS, south goal', 'Pas Stadium Shahid Dastgerdi ورزشگاه پاس اکباتان',
  -8014, -896, 0.075);
stop('Rah Ahan Stadium', 'ورزشگاه راه آهن', -7704, -1007, 'stadium',
  'Ekbatan Stadium · North end', 'Rahahan Apadana Stadium ورزشگاه اکباتان آپادانا',
  -7725, -921, 0.07);
stop('Ekbatan · Block B2', 'بلوک بی ۲ اکباتان', -7991, -579, 'view',
  'Phase 1 · The zigzag', 'B2 اکباتان بلوک B۲', -7937, -617, 0.18);
stop('Ekbatan · Block A3', 'بلوک آ ۳ اکباتان', -7832, -589, 'view',
  'Phase 1 · Play court', 'A3 اکباتان بلوک A۳', -7766, -524, 0.2);
stop('Ekbatan Bazaar 7', 'بازارچه ۷ اکباتان', -7891, -599, 'shop',
  'Phase 1 · North of the post office', 'بازارچه هفت', -7894, -628, 0.06);
stop('Ekbatan Bazaar 6', 'بازارچه ۶ اکباتان', -7889, -491, 'shop',
  'Phase 1 · Post office walk', 'بازارچه شش اداره پست', -7885, -523, 0.04);
stop('Ekbatan Bazaar 5', 'بازارچه ۵ اکباتان', -7886, -424, 'shop',
  'Phase 1 · South arcade', 'بازارچه پنج', -7882, -391, 0.04);
stop('Ekbatan Bazaar 4', 'بازارچه ۴ اکباتان', -7883, -258, 'shop',
  'Phase 1 · South end', 'بازارچه چهار', -7886, -275, 0.06);
stop('Ekbatan · Block A2', 'بلوک آ ۲ اکباتان', -7954, -320, 'view',
  'Phase 1 · The water garden', 'A2 اکباتان بلوک A۲', -8008, -356, 0.18);
stop('Pasargad Shopping Center', 'مجتمع تجاری پاسارگاد اکباتان', -8554, -1657, 'shop',
  'Ekbatan · Phase 2, Block 3', 'Pasargad Mall مرکز خرید پاسارگاد', -8550, -1626, 0.15);
stop('Ekbatan · Phase 2', 'فاز دوم شهرک اکباتان', -8558, -1203, 'district',
  'The green walk · Blocks 7 & 8', 'Saremi فاز دو اکباتان بلوک هفت', -8514, -1188, 0.32);
stop('Ekbatan · Block 9', 'بلوک ۹ اکباتان', -8533, -1031, 'view',
  'Phase 2 · Duplex wings', 'اکباتان فاز دو بلوک نه', -8478, -1060, 0.255);
stop('Ekbatan · Block 11', 'بلوک ۱۱ اکباتان', -8516, -767, 'view',
  'Phase 2 · Tree court', 'بلوک یازده اکباتان', -8467, -753, 0.26);
stop('Ekbatan · Block 13', 'بلوک ۱۳ اکباتان', -8440, -579, 'view',
  'Phase 2 · Across Saremi from Mega Mall', 'بلوک سیزده اکباتان', -8494, -555, 0.29);
stop('Kowsar Bazaar', 'بازارچه کوثر اکباتان', -8532, -436, 'shop',
  'Ekbatan · Café walk', 'Kosar market اکباتان دوراک فرمنتو', -8536, -408, 0.075);
stop('Mega Mall', 'مگا مال اکباتان', -8242, -704, 'shop',
  'Ekbatan · North plaza', 'Tehran Mega Mall Megamall مگامال مرکز خرید مگامال اکباتان',
  -8245, -641, 0.215);
stop('Mega Mall · Saremi Boulevard', 'بلوار صارمی • مگامال', -8380, -566, 'view',
  'Line 4 · Walk in from Shahrak-e Ekbatan', 'Mahmoud Saremi Metro ورودی مترو شهرک اکباتان',
  -8351, -551, 0.19);
stop('HyperMe Ekbatan', 'هایپرمی اکباتان', -8339, -556, 'shop',
  'Mega Mall · West gallery', 'Hyper Me هایپر می', -8330, -543, 0.105);
stop('Mega Mall Cineplex', 'پردیس سینمایی مگامال', -8260, -565, 'cinema',
  'Mega Mall · Cinema court', 'Mega Mall Cinema مگا مال سینما اکباتان',
  -8230, -552, 0.145);
stop('Mega Mall · Atrium', 'آتریوم مگامال', -8279, -517, 'view',
  'Ekbatan · Fountain and café gallery', 'مگامال آبنما', -8273, -554, 0.205);
stop('Ekbatan · Besat Mosque', 'مسجد جامع بعثت اکباتان', -7880, -315, 'landmark',
  'Phase 1 · Between Bazaars 4 and 5', 'Masjed-e Jame Baasat Be’sat مسجد بعثت', -7906, -327, 0.19);

export function view([x, z]) {
  let index = places.findIndex(p => Math.abs(p[2] - x) < 1.5 && Math.abs(p[3] - z) < 1.5);
  // Map search can return the OSM pin or the earlier neighbourhood pin.
  if (Math.hypot(x + 8150, z + 1030) < 2) index = 0;
  if (Math.hypot(x + 8276, z + 560) < 2 || Math.hypot(x + 8314, z + 580) < 2)
    index = places.findIndex(p => p[0] === 'Mega Mall');
  return arrivals[index];
}

export function rect(x, z, w, d, angle = 0) {
  return { x, z, w, d, c: Math.cos(angle), s: Math.sin(angle) };
}
export function point(f, u, v) {
  return [f.x + u * f.c - v * f.s, f.z + u * f.s + v * f.c];
}
export function along(x, z, a, b, d) {
  return rect((x + a) / 2, (z + b) / 2, Math.hypot(a - x, b - z), d, Math.atan2(b - z, a - x));
}
function within({ x, z, w, d, c, s }, a, b, pad) {
  return Math.abs((a - x) * c + (b - z) * s) < w / 2 + pad &&
    Math.abs((b - z) * c - (a - x) * s) < d / 2 + pad;
}

// The two grids serve different purposes: retain narrow pilotis passages in
// the solid test, but remove the entire original roof (including imagery
// fragments along its edges) from the streets packet.
const solids = new Map(), roofs = new Map();
function insert(bins, f, pad = 0.5) {
  const dx = (Math.abs(f.w * f.c) + Math.abs(f.d * f.s)) / 2 + pad;
  const dz = (Math.abs(f.d * f.c) + Math.abs(f.w * f.s)) / 2 + pad;
  for (let i = Math.floor((f.x - dx) / 48); i <= Math.floor((f.x + dx) / 48); i++)
    for (let j = Math.floor((f.z - dz) / 48); j <= Math.floor((f.z + dz) / 48); j++) {
      const key = i * 1024 + j;
      if (!bins.has(key)) bins.set(key, []);
      bins.get(key).push(f);
    }
  return f;
}
function hits(bins, x, z, pad) {
  const bin = bins.get(Math.floor(x / 48) * 1024 + Math.floor(z / 48));
  if (bin) for (const f of bin) if (within(f, x, z, pad + (bins === roofs && f.style ? 2.45 : 0))) return true;
  return false;
}
export function blocked(x, z, drive = false) {
  return hits(solids, x, z, drive ? 0.32 : 0.13);
}
export function lot(x, z, points) {
  if (x < bounds[0] - 100 || z < bounds[1] - 100 || x > bounds[2] + 100 || z > bounds[3] + 100)
    return false;
  if (hits(roofs, x, z, 3.5)) return true;
  if (points) for (const [a, b] of points) if (hits(roofs, a, b, 0.65)) return true;
  return false;
}

export const quarters = [];
function zone(type, name, x, z, radius) {
  const q = { type, name, x, z, radius, wings: [], gardens: [], stalls: [], piers: [], walls: [] };
  quarters.push(q);
  return q;
}
function pier(q, f, u, v, w, d) {
  const [x,z] = point(f,u,v);
  const p = { ...f, x, z, w, d };
  q.piers.push(insert(solids, p));
}
function wing(q, f, style, entrance = 0) {
  Object.assign(f, { style, entrance });
  q.wings.push(insert(roofs, f, 6));
  // Recessed plinth with a covered way on both sides. Bridges spanning the
  // interstices sit on pairs of concrete blades instead of solid plinths.
  if (style === 'link') {
    const n = Math.round(f.w/10);
    for (let i=1;i<n;i++) for (const s of [-1,1]) pier(q,f,f.w*(i/n-0.5),s*2.7,0.78,1.42);
    return;
  }
  insert(solids, { ...f, d: f.d - 5.2 });
  const n = Math.round(f.w / 7.5);
  for (let i = 0; i <= n; i++)
    for (const side of [-1, 1]) pier(q, f, (f.w - 1.5) * (i / n - 0.5), side * (f.d / 2 - 0.65), 0.58, 0.8);
}
function garden(q, x, z, w, d, style) {
  const g = { x, z, w, d, style };
  insert(roofs, rect(x, z, w - 4, d - 4), 5);
  if (style === 'water') g.pool = insert(solids, rect(x, z, 4, 11));
  if (style === 'play') {
    g.hoops = [-1, 1].map(s => insert(solids, rect(x + 12 * s, z, 0.2, 0.2)));
  }
  q.gardens.push(g);
}

// Phase 1. Alternate east- and west-facing wings down the diagonal spine.
// A blocks have a double-height (in plan) middle court; B blocks interlock.
for (const [name, x, z, sign, long, style] of [
  ['B4', -8019, -1521, 1, true, 'water'],
  ['A5', -7777, -1530, 1, false, 'play'],
  ['A4', -8030, -1272, -1, false, 'water'],
  ['B3', -7792, -1279, -1, true, 'play'],
  ['B2', -7999, -686, 1, true, 'water'],
  ['A3', -7759, -692, 1, false, 'play'],
  ['A2', -8012, -436, -1, false, 'water'],
  ['B1', -7774, -441, -1, true, 'play'],
]) {
  const q = zone('steps', name, x + sign * (long ? 20 : -22), z + 106, 145);
  let prev, no = 1;
  for (let i = 0; i < 7; i++) {
    if (!long && i === 3) continue;
    const side = i % 2 ? -sign : sign;
    const a = x - (i % 2 ? 22 * sign : 0) + i * 1.12, b = z + 35.35 * i;
    const full = name === 'A4' ? 63 : name === 'B1' ? 69 : 72;
    const w = i % 2 === (long ? 0 : 1) ? full : 43;
    if (prev) wing(q, along(...prev, a, b, 7.6), 'link');
    prev = [a, b];
    wing(q, along(a, b, a + side * w, b - 1.35 * side, 19.2), 'step', no);
    no += w > 50 ? 3 : 2;
  }
  if (long) {
    for (let i = 0; i < 3; i++)
      garden(q, x + 1.1 + 2.2 * i + sign * 38, z + 35 + 70.7 * i, 57, 48, i === 1 ? style : 'grove');
  } else {
    // Keep the lawns inside the curved bazaar service lanes.
    const [cx, w] = { A2: [-7944,82], A3: [-7812,60], A4: [-7970,58], A5: [-7838,72] }[name];
    garden(q, cx, z + 106, w, 116, style);
    garden(q, x + 23 * sign + 3, z + 106, 36, 44, 'grove');
  }
}

// Phase 2. From north to south, odd blocks beside Saremi and even blocks
// to the west. Pairs are west/north metres to the junctions; each branch
// is a full 18.6 m deep duplex bar.
function duplex(n, branches, court) {
  const lines = [];
  for (const coords of branches)
    for (let i = 2; i < coords.length; i += 2)
      lines.push(along(-coords[i - 2], -coords[i - 1], -coords[i], -coords[i + 1], 18.6));
  const q = zone('duplex', n, lines[0].x, lines[0].z, 145);
  lines.forEach((f, i) => wing(q, f, 'duplex', i + 1));
  if (court) garden(q, ...court);
}
duplex(1, [[8508,1810,8479,1793,8477,1740,8536,1703,8536,1675],[8536,1703,8561,1717]]);
duplex(2, [[8698,1800,8663,1785,8660,1721,8696,1704],[8663,1785,8631,1805],[8660,1721,8623,1705]],
  [-8620,-1753,38,38,'grove']);
duplex(3, [[8507,1641,8486,1635,8486,1581,8545,1542,8545,1508],[8486,1635,8463,1646],
  [8486,1581,8463,1568],[8545,1542,8569,1551]]);
duplex(4, [[8628,1678,8628,1639,8686,1602,8686,1544,8624,1512,8624,1488],[8628,1639,8602,1626]],
  [-8632,-1573,64,43,'grove']);
duplex(5, [[8538,1478,8535,1435,8489,1410,8488,1350,8453,1334],[8489,1410,8462,1428],
  [8488,1350,8514,1333]], [-8530,-1378,46,40,'grove']);
duplex(6, [[8682,1461,8645,1441,8646,1381,8674,1363],[8645,1441,8613,1457],[8646,1381,8605,1364]],
  [-8604,-1410,47,37,'grove']);
duplex(7, [[8460,1294,8460,1255,8512,1220,8511,1163,8455,1131,8455,1101],
  [8512,1220,8543,1236],[8511,1163,8538,1148]], [-8464,-1194,58,46,'water']);
duplex(8, [[8676,1346,8675,1309,8609,1278,8609,1218,8672,1188,8672,1152],
  [8609,1278,8580,1293],[8609,1218,8578,1205]], [-8654,-1249,56,48,'play']);
duplex(9, [[8502,1078,8475,1064,8475,1004,8524,977,8524,952],[8475,1064,8446,1077],
  [8475,1004,8444,991],[8524,977,8546,989]], [-8527,-1034,60,37,'grove']);
duplex(10, [[8664,1125,8632,1109,8632,1047,8669,1030],[8632,1109,8595,1128],[8632,1047,8600,1035]],
  [-8598,-1078,33,40,'grove']);
duplex(11, [[8433,819,8467,800,8464,738,8514,714,8514,685],[8467,800,8500,814],
  [8464,738,8432,723],[8514,714,8545,728]], [-8516,-770,60,43,'grove']);
duplex(12, [[8656,746,8624,730,8621,668,8652,653],[8624,730,8591,746],[8621,668,8590,655]],
  [-8592,-701,29,39,'grove']);
duplex(13, [[8441,676,8441,643,8499,607,8498,546,8435,513,8435,483],
  [8499,607,8528,621],[8498,546,8528,532]], [-8449,-578,67,48,'water']);
duplex(14, [[8657,631,8656,597,8594,566,8593,505,8650,472,8650,436],
  [8594,566,8570,579],[8593,505,8563,490]], [-8641,-537,54,51,'play']);
duplex(15, [[8500,455,8464,437,8463,375,8491,361],[8464,437,8434,453],[8463,375,8426,359]],
  [-8495,-406,29,40,'grove']);
duplex(16, [[8646,405,8616,390,8615,329,8553,297,8553,266],[8616,390,8582,411],[8615,329,8650,310]],
  [-8571,-363,47,43,'grove']);
duplex(17, [[8487,333,8487,304,8427,274,8426,218,8479,181,8509,197]],
  [-8471,-243,58,53,'grove']);

// Bazaar aisles run north/south. Leave a cross passage at mid-row and an
// uninterrupted central aisle; the colonnade is an additional covered walk.
for (const [name, x, z, w, d, floors] of [
  [11,-7910,-1446,39,81,1], [10,-7906,-1342,37,85,2],
  [9,-7905,-1236,38,94,2], [8,-7901,-1120,39,88,1],
  [7,-7891,-612,37,76,2], [6,-7889,-511,37,86,1],
  [5,-7886,-410,37,79,2], [4,-7883,-258,36,82,1],
  ['Pasargad',-8554,-1623,42,50,3], ['Kowsar',-8533,-430,33,53,1],
]) {
  const q = zone('market', name, x, z, 58);
  Object.assign(q, { w, d, floors });
  insert(roofs, rect(x, z, w, d), 4);
  if (name === 11) {
    // The thin imagery infill between 11 and 10 becomes an open passage.
    q.passage = insert(roofs,rect(-7906,-1395,8,19),4);
    for (const side of [-1,1]) pier(q,q.passage,side*3.86,0,0.42,0.42);
  }
  for (const side of [-1, 1]) for (const end of [-1, 1]) {
    const stall = rect(x + side * (w / 4 + 3.2), z + end * (d / 4 + 1.6), d / 2 - 3.2, w / 2 - 6.4, side * Math.PI / 2);
    q.stalls.push(insert(solids, stall));
    for (let i = 0; i <= 4; i++) pier(q, stall, (i - 2) * (stall.w - 1) / 4, stall.d / 2 + 2.4, 0.36, 0.36);
  }
}

const mosque = zone('mosque', 'Besat', -7914,-326,36);
mosque.walls.push(insert(solids,rect(-7920,-326,24,20)),
  insert(solids,rect(-7904,-326,9,36)));
for (const f of mosque.walls) insert(roofs,f,5);
for (const z of [-334,-318]) pier(mosque,rect(-7897,z,1,1),0,0,1.26,1.26);

// Mega Mall: north and west doors and a continuous T gallery to the south
// forecourt. Leave the atrium, service cut and both approaches open.
const mall = zone('mall', 'Mega Mall', -8276, -556, 153);
mall.walls.push(
  rect(-8313, -572, 92, 16), rect(-8320, -523, 68, 43),
  rect(-8290, -599, 46, 30), rect(-8272, -629, 10, 30),
  rect(-8218, -604, 38, 80), rect(-8250, -518, 28, 53),
  rect(-8222, -550, 30, 28), rect(-8255, -488, 18, 8),
);
for (const f of mall.walls) {
  insert(solids, f);
  insert(roofs, f, 6);
}
// North-side cinema wall and corner beyond the end of the east gallery.
mall.walls.push(insert(solids, rect(-8246, -606, 18, 55)));
insert(roofs, rect(-8272, -655, 11, 12), 5);
insert(roofs, rect(-8276, -479, 23, 18), 5);
mall.pool = insert(solids, rect(-8274, -553, 8, 8));
mall.kiosks = [-589, -608].map(z => insert(solids, rect(-8263, z, 3, 8)));
for (const x of [-8243, -8261]) pier(mall, rect(x, -644, 1, 1), 0, 0, 0.94, 0.94);
for (const x of [-8356, -8334, -8312, -8291])
  for (const z of [-562, -546]) pier(mall, rect(x, z, 1, 1), 0, 0, 0.75, 0.75);
for (const z of [-538, -519, -500]) for (const x of [-8284, -8266])
  pier(mall, rect(x, z, 1, 1), 0, 0, 0.7, 0.7);
// A sheltered path replaces the stray L-shaped extrusion immediately
// outside the station door; the metro itself stays with the metro system.
mall.metro = insert(roofs,rect(-8376,-595,10,12),4);
for (const x of [-4,4]) pier(mall,mall.metro,x,0,0.41,0.41);

// PAS has a horseshoe of stepped banks; the other ground has two straight
// tribunes and a low south stand. Keep gaps at the gates and corners.
for (const [name, x, z, w, d] of [['PAS',-7988,-858,66,103],['Rah Ahan',-7710,-949,65,99]]) {
  const q = zone('sport', name, x, z, 121);
  Object.assign(q, { w, d });
  const stand = (f, rows, roof) => {
    q.walls.push(insert(solids, Object.assign(f, { rows, roof })));
    insert(roofs, f, 6);
  };
  if (name === 'PAS') {
    for (const s of [-1, 1]) {
      const end = s * 39;
      for (let j = 0; j < 12; j++) {
        if (j === 3) continue;
        const a = Math.PI * (j + 0.5) / 12;
        stand(rect(x - 54 * Math.cos(a), z + end + 54 * s * Math.sin(a), 13.85, 11,
          s * (Math.PI / 2 - a) + (s === 1 ? Math.PI : 0)), 12, false);
      }
    }
    stand(rect(x - 58, z, 78, 19, -Math.PI / 2), 20, true);
    stand(rect(x + 54, z, 78, 11, Math.PI / 2), 12, false);
  } else {
    stand(rect(x - 51, z, 108, 18, -Math.PI / 2), 19, true);
    stand(rect(x + 47, z, 110, 11, Math.PI / 2), 11, false);
    stand(rect(x, z + 64, 87, 12, Math.PI), 12, false);
  }
  for (const sign of [-1, 1]) {
    for (const side of [-1, 1]) {
      pier(q, rect(x, z, 1, 1), side * 3.66, sign * d / 2, 0.13, 0.13);
      pier(q, rect(x, z, 1, 1), side * 38, sign * (d / 2 + 3), 0.65, 0.65);
    }
  }
}
