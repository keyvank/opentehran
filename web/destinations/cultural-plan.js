// Local metres, +v out of the principal facade; angles measured clockwise
// from north. Dimensions here are full widths/depths (including the pools).
// The shell, planting and exhibition furniture are also the collision plan:
// it must work before the renderer, or even the terrain, has loaded.
export const places = [], courts = [];
export const bounds = [75, -2830, 4750, 2110];
const views = [], both = [-1, 1], rad = Math.PI / 180;
const lotCenters = new Set(), corners = new Set();
const key = (x, z) => Math.round(x) * 65536 + Math.round(z);

function court(id, x, z, degrees, reach, lots = []) {
  const c = Math.cos(degrees * rad), s = Math.sin(degrees * rad);
  const q = { id, x, z, c, s, reach, objects: [], solids: [], names: [] };
  courts.push(q);
  // Arithmetic means and north-west bounds of specific replaced outlines
  // from /api/scene/*/*?buildings=2 (including overlapping infill shells).
  for (const [a, b, l, t] of lots) {
    lotCenters.add(key(a, b));
    corners.add(key(l, t));
  }
  const world = (u, v) => [x + c * u - s * v, z + s * u + c * v];
  const poi = (en, fa, X, Z, [u, v, tx, tz, pitch], info, aliases, kind = 'museum') => {
    places.push([en, fa, X, Z, kind, info, aliases]);
    q.names.push([fa, en]);
    const [a, b] = world(tx, tz), p = world(u, v);
    views.push([X, Z, p, Math.atan2(a - p[0], p[1] - b), pitch]);
  };
  const solid = (u, v, w, d, round = false) => q.solids.push([u, v, w / 2, d / 2, round]);
  const add = (type, ...args) => q.objects.push([type, ...args]);
  function mass(u, v, w, d, h, cladding, rows = 0, style = 'sash') {
    solid(u, v, w, d);
    add('mass', u, v, w, d, h, cladding, rows, style);
  }
  // Enterable illuminated gallery between two wings. Back wall at v-depth.
  function hall(u, v, w, d, h, opening, depth, cladding, rows, style, clear = 4.5) {
    for (const k of both)
      solid(u + k * (w + opening) / 4, v - d / 2, (w - opening) / 2, d);
    solid(u, v - (d + depth) / 2, opening, d - depth);
    add('hall', u, v, w, d, h, opening, depth, cladding, rows, style, clear);
  }
  const path = (u, v, w, d, color = 'stone') => add('path', u, v, w, d, color);
  function item(type, u, v, w, d, ...args) {
    solid(u, v, w, d, type === 'tree' || type === 'lamp' || type === 'column' || type === 'statue');
    add(type, u, v, w, d, ...args);
  }
  const tree = (u, v, h = 9, kind = 'plane') => item('tree', u, v, 0.42, 0.42, h, kind);
  const lamp = (u, v) => item('lamp', u, v, 0.25, 0.25);
  const seat = (u, v, side = 0) => item('seat', u, v, side ? 0.58 : 2, side ? 2 : 0.58, side);
  const pool = (u, v, w, d, jets = 3, round = false) => {
    solid(u, v, w, d, round);
    add('pool', u, v, w, d, jets, round);
  };
  function avenue(offset, from, count, step) {
    for (const k of both) for (let i = 0; i < count; i++) {
      const v = from + step * i;
      tree(k * offset, v, 9.5 + 2.2 * Math.cos(i * 5 + k), i % 3 ? 'plane' : 'cypress');
      if (i % 2) seat(k * (offset - 1.8), v, k);
      else lamp(k * (offset - 1.8), v);
    }
  }
  return { poi, mass, hall, solid, path, item, pool, tree, lamp, seat, avenue, add };
}

// Qasr: keep the three different layers (Qajar kiosk, Markov brickwork,
// later white political wing) legible. The garden walks connect the visits.
{
  const p = court('qasr', 4373, -2601, -2, 150, [
    [4382, -2467, 4367, -2473], [4401, -2550, 4383, -2558],
  ]);
  p.poi('Qasr Museum', 'باغ موزه قصر', 4429, -2586, [4.5, 35, 0, 9, .107],
    'Walk through the brick vaults into the old prison courtyard', 'Ghasr Garden Prison Markov زندان مارکوف');
  p.poi('Café Loghanteh', 'کافه لقانطه', 4402, -2546, [23, 74, 28, 57, .085],
    'Qasr garden · café terrace beside the south promenade', 'Loghante Qasr', 'cafe');
  p.path(0, 3, 73, 55, 'sand');
  p.path(0, 81, 11, 99, 'red');
  p.path(0, -49, 9, 62);
  p.path(48, -73, 102, 8);
  p.path(53, 24, 127, 6);
  p.path(54, 53, 6, 116);
  p.path(82, 116, 154, 5);
  for (const k of both) {
    p.mass(k * 21, 5, 33, 11, 5.5, 'clay', 1, 'bars');
    p.mass(k * 33, -17, 9, 33, 5.2, 'clay', 1, 'bars');
    p.mass(k * 21, -38, 33, 9, 5.6, 'clay', 1, 'bars');
    p.mass(k * 5.2, 7, 2.5, 14, 8.6, 'clay');
    p.item('statue', k * 11, 17, 1.6, 1.6, 'bust');
    p.item('bed', k * 23, 18, 15, 2, 'red');
    p.item('bed', k * 19, -13, 11, 15, 'gold');
    p.mass(k * 8.6, 134, 10.4, 7.8, 4.1, 'clay', 1, 'bars');
    for (let i = 0; i < 6; i++) {
      p.tree(10 + 13 * i, 97 * k / 2 - 9, 11 + i % 3);
      p.tree(-47 - (k + 1) * 6, -38 + i * 14, 9 + i % 4, 'cypress');
      p.tree(77, k * (i * 13 + 5), 10 + k);
    }
  }
  p.pool(0, -16, 10, 10, 1, true);
  p.avenue(10, 31, 10, 10.3);
  p.hall(28, 59, 34, 13, 5.7, 7, 7, 'honey', 1, 'arch');
  for (const k of both) {
    p.item('table', 28 + k * 9, 64, 3.2, 2);
    p.item('table', 28 + k * 14, 64, 3.2, 2);
  }
}
{
  const p = court('wing', 4482, -2751, -2, 119, [
    [4488, -2741, 4442, -2785], [4386, -2789, 4382, -2794],
  ]);
  p.poi('Qasr Political Prison Museum', 'بند سیاسی زندان قصر', 4482, -2747,
    [-7, 59, 0, 30, .143], 'Stone portal, barred passages and the exercise yard', 'Political ward زندانیان سیاسی');
  p.poi('Qasr History Towers', 'برج‌های تاریخ زندان قصر', 4563, -2770,
    [70, 1, 81, -16, .26], 'North-east garden · illuminated watch posts', 'Qasr watchtower برجک');
  p.poi('Qajar Pavilion at Qasr', 'کوشک قاجاری قصر', 4386, -2789,
    [-88, -24, -94, -41, .123], 'Octagonal garden pavilion with an open arcaded walk', 'Kolah Farangi Qasr');
  p.path(2, 43, 88, 41);
  p.path(0, 0, 79, 63, 'sand');
  p.path(-48, -45, 99, 5, 'red');
  p.path(-94, -40, 24, 24);
  p.path(69, 1, 29, 5);
  p.path(59, 20, 5, 83);
  p.avenue(21, 38, 4, 10);
  for (const k of both) {
    p.mass(21 * k, 24, 36, 13, 9, 'bone', 2, 'bars');
    p.mass(32 * k, -5, 14, 45, 8.6, 'bone', 2, 'bars');
    p.mass(14 * k, -28, 22, 7, 8.4, 'bone', 2, 'bars');
    p.item('statue', k * 9, 37, 1.5, 1.5, 'bust');
    for (let i = 0; i < 3; i++) {
      p.item('cage', k * 11, i * 7 - 14, 8, 5.4, k);
      p.tree(-94 + 11 * k, i * 9 - 51, 10);
      p.tree(68 + 12 * k, 16 + i * 11, 11);
    }
  }
  for (let i = 0; i < 8; i++) {
    const t = (i + .5) * Math.PI / 4;
    p.solid(-94 + 4.7 * Math.cos(t), -41 + 4.7 * Math.sin(t), .6, .6, true);
  }
  p.solid(-94, -41, 4, 4, true);
  p.solid(81, -16, 7, 7);
  p.solid(63, -16, 6, 6);
  p.lamp(54, -3);
  p.lamp(72, -10);
}
{
  const p = court('watch', 4539.5, -2481.5, -2, 42, [[4540, -2481, 4536, -2485]]);
  p.poi('Qasr South Watchtower', 'برجک جنوبی زندان قصر', 4540, -2481, [-8, -20, 0, 0, .249],
    'The preserved perimeter above Police Street', 'Qasr garden south wall', 'landmark');
  p.solid(0, 0, 6.9, 6.9);
  p.mass(-19, 1, 31, 1, 3.8, 'clay');
  p.mass(19, 1, 31, 1, 3.8, 'clay');
  p.path(0, -11, 67, 8, 'sand');
  for (const i of [-28, -10, 10, 28]) p.lamp(i, -6);
}

{
  const p = court('artists', 1886, -1036, -1, 159, [
    [1886, -1036, 1844, -1047], [1988, -1078, 1947, -1088],
  ]);
  p.poi('Artists Park', 'بوستان هنرمندان', 1920, -1109, [34, -56, 23, -73, .052],
    'Sculpture trail between the two arts buildings', 'Honarmandan Iranshahr Park باغ هنر', 'park');
  p.poi('Iranian Artists Forum', 'خانه هنرمندان ایران', 1888, -1035, [-4.7, 39, 0, 10, .145],
    'Brick galleries overlooking the reflecting pool', 'Khaneh Honarmandan Artists House');
  p.poi('Iranshahr Theater', 'تماشاخانه ایرانشهر', 1982, -1079, [96, -11, 100, -32, .134],
    'Poster arcade and theatre lobby in Artists Park', 'Iranshahr Theatre Samandarian Nazerzadeh', 'theater');
  p.hall(0, 10, 21, 20, 14.6, 7, 11, 'russet', 2, 'grid');
  p.hall(101, -31, 78, 17, 9.5, 15, 10, 'clay', 1, 'grid', 5.3);
  p.path(0, 23, 52, 36, 'red');
  p.path(101, -22, 82, 18, 'sand');
  p.path(46, -44, 9, 166, 'red');
  p.path(66, -75, 138, 8);
  p.path(24, -71, 29, 59, 'red');
  p.path(2, -105, 212, 5, 'sand');
  p.pool(0, 27, 6.6, 13, 3);
  p.pool(24, -51, 7.5, 7.5, 1, true);
  p.avenue(14, 17, 3, 9);
  for (const k of both) {
    p.mass(20 * k, 0, 19, 10, 9.4, 'russet', 2, 'grid');
    p.mass(35.5 * k, 0, 12, 20, 11.6, 'russet', 2, 'grid');
    p.item('column', 5 * k, 13, .66, .66, 4.55, 'bone');
    p.item('statue', 9 * k, 28, 1.3, 1.3, 'bust');
    p.item('table', 24 * k, 11, 3.2, 2);
    p.item('bed', 22 * k, 24, 3, 12, 'red');
    p.item('column', 101 + k * 8, -28, .5, .5, 5.3, 'iron');
    for (let i = 0; i < 7; i++) {
      p.tree(46 + k * 6.8, -112 + i * 13, 9 + (i % 3));
      p.tree(-91 + i * 13, -105 + 6.5 * k, 10 + 2 * k);
      p.tree(-51 + i * 14, k * 8 + 27, 10);
      if (i % 2 === 0) p.lamp(46 + k * 4, -108 + 15 * i);
    }
  }
  for (let i = 0; i < 4; i++) {
    p.item('statue', 23, -73 - 18 * i, 4.2, 4.2, ['ribbon', 'sails', 'frame', 'figure'][i]);
    p.seat(14, -62 - 18 * i, -1);
    p.lamp(32, -69 - 18 * i);
    p.item('bed', 32, -63 - 18 * i, 2, 7, i % 2 ? 'red' : 'gold');
    p.tree(88 + i * 12, -9, 11);
    p.lamp(79 + i * 13, -16);
    p.seat(81 + i * 13, -16);
  }
}
{
  // The school faces the long garden across its own smaller, north court.
  const p = court('negar', 2966, 615, 193, 104, [
    [2972, 610, 2924, 586], [3000, 596, 2990, 588], [2939, 581, 2930, 574], [2952, 594, 2941, 577],
  ]);
  p.poi('Negarestan Garden', 'باغ موزه نگارستان', 2971, 585, [-8, 65, 0, 23, .052],
    'Plane trees, long pool and garden paths to the school', 'Negarestan Museum Garden Bagh');
  p.poi('Kamal-ol-Molk School Museum', 'موزه مدرسه کمال‌الملک', 2966, 615, [2, 26, 0, 5, .104],
    'Portrait court and painting galleries at Negarestan', 'Kamal ol Molk Madreseh');
  p.poi('Rouhi Café', 'کافه روحی', 2956, 532, [18, 59, 27, 77, .05],
    'Teahouse in the north garden', 'Roohi cafe', 'cafe');
  p.hall(0, 5, 78, 13, 7, 6, 8, 'honey', 1, 'arch');
  p.path(0, 19, 72, 32, 'sand');
  p.path(2, 55, 24, 43, 'red');
  p.path(10, 72, 52, 12, 'sand');
  p.path(0, -19, 47, 21);
  p.pool(0, 49, 7, 23, 5);
  p.pool(0, -19, 12, 5, 2);
  p.item('statue', -3.4, 16, 1.8, 1.8, 'bust');
  p.avenue(11, 25, 5, 11);
  for (const k of both) {
    p.mass(k * 17, 20, 8, 29, 6.8, 'honey', 1, 'arch');
    p.mass(k * 30, 29, 18, 11, 7.6, 'honey', 1, 'arch');
    p.item('bed', k * 8.6, 15, 3, 11, 'red');
    p.item('bed', k * 6, 49, 2.2, 21, 'gold');
    for (let j = 0; j < 5; j++) {
      p.tree(k * 43, -11 + j * 16, 11 + j % 3);
      p.tree(k * 24, -30 + j * 4.7, 9, 'cypress');
      p.tree(k * (19 + j * 5), 44, 9 + j);
    }
  }
  p.mass(29, 77, 17, 6, 4, 'honey', 1, 'sash');
  for (const u of [22, 28, 34]) p.item('table', u, 68, 3.2, 2);
}
{
  const p = court('moghadam', 436, 1441, 7, 32, [[430, 1446, 413, 1439]]);
  p.poi('Moghadam Museum', 'خانه موزه مقدم', 445, 1444, [7, 11, 0, -6, .128],
    'Tile loggia, castle turret and courtyard fountain', 'Moghaddam House Muqaddam');
  p.path(-1, 0, 37, 32, 'red');
  p.hall(1, -7, 26, 8, 7, 6, 4.2, 'honey', 1, 'orsi');
  p.mass(-15, 0, 8, 26, 7.7, 'honey', 1, 'arch');
  p.mass(15, 0, 5, 27, 5.2, 'bone', 1, 'orsi');
  p.mass(-5, 14, 27, 4, 3.8, 'honey');
  p.mass(15.3, 14, 4.5, 4, 3.8, 'honey');
  p.solid(-10, -1, 4.3, 4.3, true);
  p.pool(.6, 3, 6.2, 5.2, 1);
  for (const k of both) {
    p.item('bed', .6 + k * 5.4, 3, 1.8, 5, 'red');
    p.tree(.6 + k * 7.8, 7.4, 7.8, 'cypress');
    p.lamp(.6 + k * 5, -2);
  }
  for (const v of [-5, -.8, 3.4, 7.6]) p.item('column', 10.2, v, .45, .45, 3.8, 'bone');
}
{
  const p = court('malek', 1475, 1441, -90, 60, [
    [1475, 1441, 1451, 1395], [1504, 1440, 1501, 1432], [1464, 1466, 1462, 1463],
  ]);
  p.poi('Malek Museum and Library', 'کتابخانه و موزه ملی ملک', 1475, 1443,
    [-8, 46, 0, 17, .237], 'Enter the tiled portal to see the book and coin cases', 'Malek National Library Bagh Melli');
  p.hall(0, 15, 88, 29, 13.8, 12, 14, 'honey', 2, 'orsi', 8);
  p.path(0, 29, 84, 31);
  for (const k of both) {
    p.mass(k * 37, 1, 12, 43, 16, 'honey', 2, 'orsi');
    p.item('column', 6.7 * k, 21, 1.6, 1.6, 15, 'honey');
    p.item('bed', 22 * k, 28, 16, 3, 'red');
    p.item('case', k * 3.4, 6, 2.8, 1.3, k === 1 ? 'book' : 'coin');
    for (const i of [12, 29, 40]) {
      p.tree(k * i, 34, 8, 'cypress');
      p.lamp(k * i, 30);
    }
  }
}
{
  // West end stops short of the separate Sardar-e Bagh Melli model.
  const p = court('post', 1624, 1527, -.75, 88, [[1605, 1525, 1542, 1505]]);
  p.poi('Post Museum', 'موزه ارتباطات و پست', 1594, 1530, [-12, 31.6, 0, 19, .283],
    'Sepah Street · letter boxes and telegraph gallery', 'Communications Museum Post and Telegraph');
  p.hall(0, 20, 146, 40, 13.8, 14, 14, 'wheat', 2, 'arch', 6);
  p.path(0, 24.5, 146, 9.5, 'sand');
  for (const k of both) {
    p.item('case', 4.1 * k, 12, 2.7, 1.3, k > 0 ? 'telegraph' : 'stamps');
    p.item('postbox', k * 11, 24, .93, .93);
    for (const i of [16, 35, 54, 69]) p.lamp(k * i, 26);
  }
}
{
  const p = court('ebrat', 1705, 1421, -3, 43, [
    [1708, 1424, 1666, 1394], [1712, 1452, 1703, 1446], [1688, 1403, 1680, 1398],
    [1671, 1414, 1666, 1405], [1723, 1433, 1715, 1428], [1715, 1405, 1710, 1398],
    [1685, 1446, 1682, 1442],
  ]);
  p.poi('Ebrat Museum', 'موزه عبرت', 1708, 1425, [-4, 9, 0, -13, .177],
    'Circular exercise court and concentric galleries', 'Ebrat Prison Museum');
  p.path(0, 0, 51, 52, 'sand');
  p.pool(0, 0, 7, 7, 0, true);
  for (const k of both) {
    p.mass(k * 19.5, 0, 9, 48, 12, 'ash', 3, 'bars');
    p.mass(k * 9, 21, 12, 10, 12, 'ash', 3, 'bars');
    p.mass(k * 8, -20, 16, 9, 12, 'ash', 3, 'bars');
  }
  for (let i = 0; i < 24; i++) {
    const t = i * Math.PI / 12;
    if (i !== 0) p.solid(13 * Math.sin(t), 13 * Math.cos(t), .47, .47, true);
  }
}
{
  const p = court('peace', 1320, 1735, 6, 37, [[1320, 1736, 1306, 1722]]);
  p.poi('Museum of Peace', 'موزه صلح تهران', 1323, 1739, [8, 29, 0, 6, .057],
    'Park-e Shahr · white wings, bell and garden of remembrance', 'Tehran Peace Museum');
  p.hall(0, 6, 28, 16, 5.2, 8, 9, 'bone', 1, 'grid', 3.9);
  p.path(0, 15, 26, 19);
  p.item('statue', -7, 16, 2.4, 2.4, 'dove');
  p.item('statue', 9, 16, 2.5, 2.5, 'bell');
  p.avenue(11.9, 10, 3, 8);
  p.item('bed', 0, 20, 7, 2, 'red');
}
{
  const p = court('marble', 180, 1216, 7.5, 96, [[180, 1216, 159, 1193]]);
  p.poi('Marble Palace', 'کاخ مرمر', 183, 1220, [-6, 56, 0, 14, .214],
    'Turquoise dome and marble portico across the reflecting pool', 'Marmar Palace Art Museum کاخ موزه مرمر');
  p.hall(0, 19, 36, 39, 13.1, 8, 10, 'marble', 2, 'sash', 5.1);
  p.path(0, 37, 53, 38);
  p.path(0, 68, 11, 40, 'red');
  p.pool(0, 36, 18, 12, 6, true);
  p.avenue(19, 30, 6, 11);
  for (const k of both) {
    for (const u of [4.1, 7.7]) p.item('column', k * u, 22.8, .89, .89, 11.6, 'marble');
    p.item('bed', k * 11, 63, 5, 28, 'red');
    p.tree(30 * k, 8, 12);
    p.tree(30 * k, -6, 11);
  }
}
{
  const p = court('quran', 162, 1374, 8, 50);
  p.poi('National Quran Museum', 'موزه ملی قرآن کریم', 162, 1374, [-9, 24, 0, 4, .11],
    'Garden entrance, geometric lanterns and illuminated folios', 'Quran Koran National Museum');
  p.hall(0, 5, 22, 14, 5.1, 7, 9, 'honey', 0, 'arch', 3.9);
  p.path(0, 11, 29, 25, 'sand');
  p.path(0, -39, 7, 62, 'red');
  p.avenue(13, 9, 3, 7);
  for (const k of both) {
    p.item('case', 2.2 * k, .4, 1.8, 1, 'book');
    p.solid(19 * k, 0, 9, 9, true);
    p.item('bed', 8 * k, 13, 3, 9, 'gold');
  }
}
{
  const p = court('jewels', 1746, 758, -93.8, 49, [
    [1729, 759, 1711, 736], [1768, 780, 1756, 778], [1713, 747, 1709, 741],
  ]);
  p.poi('National Jewelry Treasury', 'موزه جواهرات ملی', 1728, 758, [-7, 48, 0, 32, .25],
    'Ferdowsi Street · jewel globe and crown display', 'National Jewellery Museum Crown Jewels خزانه');
  p.hall(0, 31, 39, 47, 14.5, 10, 16, 'ash', 2, 'grid', 6.3);
  p.solid(0, -16, 39, 37, true);
  p.path(0, 39, 38, 15);
  p.item('statue', 0, 22, 2.2, 2.2, 'globe');
  for (const k of both) {
    p.item('case', 3.5 * k, 26, 2, 1.2, k === 1 ? 'crown' : 'coin');
    p.lamp(k * 10, 37);
  }
}
{
  const p = court('melli', 1773, 872, -94, 65, [
    [1771, 870, 1722, 821], [1722, 876, 1720, 854], [1788, 840, 1782, 839],
  ]);
  p.poi('Bank Melli Museum', 'موزه بانک ملی ایران', 1772, 872, [8, 28.5, 0, 15, .292],
    'The old banking hall · stone columns and numismatics', 'Melli Bank Museum');
  p.hall(0, 15, 86, 24, 13, 9, 11, 'bone', 2, 'sash', 5.2);
  p.mass(0, -28, 40, 38, 12.2, 'bone', 2);
  p.path(0, 25, 82, 16, 'sand');
  for (const k of both) {
    p.item('case', 2.8 * k, 9, 2.3, 1.2, 'coin');
    for (const i of [5, 10, 15]) p.item('column', k * i, 20, 1.2, 1.2, 11.5, 'bone');
    p.item('bed', 29 * k, 20, 15, 2.4, 'red');
    p.lamp(19 * k, 22);
  }
}
{
  const p = court('sardar', 1674, 936, -5, 44, [[1674, 937, 1662, 921]]);
  p.poi('Sardar Asad Mansion', 'عمارت سردار اسعد بختیاری', 1673, 936, [-11, -32, 0, -10, .19],
    'Bakhtiari house · an intimate brick villa in the bank grounds', 'Sardar Asaad Bakhtiari Mansion', 'landmark');
  p.mass(0, -1, 22, 21, 9.2, 'clay', 2, 'arch');
  p.path(0, -18, 32, 17, 'sand');
  p.pool(0, -24, 10, 4.1, 2);
  for (const k of both) {
    p.item('column', k * 5, -14, .45, .45, 8.6, 'bone');
    p.tree(k * 13, -16, 8, 'cypress');
    p.lamp(k * 8, -21);
  }
}
{
  const p = court('argo', 1944, 94, 177, 27, [[1945, 95, 1931, 75]]);
  p.poi('Argo Factory', 'کارخانه آرگو', 1954, 74, [.5, 4.1, -1.7, -10, .392],
    'Contemporary art among suspended gables and the old chimney', 'Pejman Foundation Argo');
  p.mass(1, 12.5, 22, 12, 8.8, 'clay', 2, 'grid');
  p.hall(-3, -7, 15, 12, 9.2, 6.8, 8, 'clay', 1, 'grid', 5.8);
  p.solid(4.5, -6, 2.4, 2.4, true);
  p.path(0, 0, 22, 15, 'red');
  p.item('statue', -6, .8, 2.5, 2.5, 'frame');
  p.item('statue', -1.7, -11.9, 1.7, 1.7, 'sails');
  p.seat(4, 4);
  p.lamp(7, 4);
}
{
  const p = court('vahdat', 1002, 51, -82, 84, [[1017, 43, 970, 11], [1031, 50, 1027, 49]]);
  p.poi('Vahdat Hall', 'تالار وحدت', 1012, 48, [1, 66, 14, 26, .201],
    'Walk the columned foyer and opera poster gallery', 'Roudaki Opera Vahdat Concert Hall', 'theater');
  p.poi('Roudaki Hall', 'تالار رودکی', 982, 79, [-30, 40, -20, 21, .157],
    'The smaller concert hall and long fountain terrace', 'Rudaki Hall', 'theater');
  p.hall(17, 26, 37, 51, 16, 20, 15, 'bone', 2, 'grid', 6.5);
  p.hall(-18.5, 21, 34, 46, 11.7, 7, 9, 'wheat', 2, 'grid', 5);
  p.path(9, 43, 58, 42);
  p.path(-24, 31, 26, 18, 'sand');
  p.pool(19, 53, 10, 10, 3, true);
  p.pool(-19, 51, 6.5, 28, 6);
  for (const k of both) {
    for (const i of [4, 10, 16]) p.item('column', 17 + k * i, 29, .72, .72, 13.8, 'bone');
    p.lamp(17 + k * 13, 42);
    p.seat(17 + k * 15, 42);
    p.lamp(-19 + k * 6, 49);
  }
}
{
  const p = court('pavilion', 3770, -1048, 10, 50, [[3768, -1039, 3759, -1044]]);
  p.poi('Eshratabad Pavilion', 'کلاه فرنگی عشرت‌آباد', 3770, -1048, [12, 41, 0, 0, .256],
    'The four-storey Qajar belvedere with its open top gallery', 'Eshrat Abad Kolah Farangi', 'landmark');
  p.hall(0, 7.5, 16, 15, 14.6, 4.5, 6, 'wheat', 3, 'arch', 4.8);
  p.path(0, 13, 33, 30, 'sand');
  p.pool(0, 23, 13, 8, 4, true);
  p.avenue(15, 8, 3, 10);
}
{
  const p = court('photo', 2873, -1967, 208, 27, [[2876, -1967, 2860, -1978]]);
  p.poi('City Photo Museum', 'موزه عکسخانه شهر', 2879, -1971, [4, 16, 0, 6, .138],
    'Darkroom windows and a bellows camera in the park', 'Akskhaneh Shahr photography');
  p.hall(0, 5, 18, 12, 6.4, 7, 6, 'ash', 1, 'grid');
  p.path(0, 10, 21, 9, 'red');
  p.item('statue', -4.5, 9, 1.5, 1.5, 'camera');
  p.lamp(-8, 11);
  p.tree(10, 7, 7.5);
}
{
  const p = court('glass', 2744, 111, 194, 32, [[2744, 111, 2729, 86]]);
  p.poi('Reverse Glass Painting Museum', 'موزه نقاشی پشت شیشه', 2745, 116,
    [5.4, 20, 0, 4, .187], 'Painted glass, stained transoms and a small fountain garden', 'Posht-e Shisheh');
  p.hall(0, 3, 17, 23, 9, 5, 6, 'wheat', 2, 'orsi');
  p.path(0, 13, 17, 22, 'red');
  p.pool(-.8, 13, 5, 6, 1);
  p.avenue(7.5, 9, 2, 9);
}
{
  const p = court('saba', 2687, 654, -76, 17, [[2687, 653, 2677, 642]]);
  p.poi('Abolhasan Saba House Museum', 'خانه موزه ابوالحسن صبا', 2695, 658, [-3, 10, 0, 3, .11],
    'A Persian violin and strings on Zahir-ol-Eslam Street', 'Ostad Saba Music Museum');
  p.hall(0, 3, 9.4, 11, 5.5, 5.7, 7, 'honey', 1, 'sash', 3.6);
  p.path(0, 6, 10, 7);
  p.item('case', 1.6, .5, 1.7, 1.1, 'music');
  p.lamp(4, 6);
}
{
  const p = court('petrol', 2332, -121, -81, 37, [
    [2331, -118, 2325, -126], [2318, -131, 2295, -143],
  ]);
  p.poi('Darvazeh Dowlat Gas Station Museum', 'موزه پمپ بنزین دروازه دولت', 2344, -128,
    [-7, 11, 2, 0, .105], 'Historic petrol pumps beneath the service canopy', 'Oil Museum Gasstation');
  p.poi('International Dolls Museum', 'موزه عروسک‌های ملل', 2315, -139, [4, -4, 10, -13, .145],
    'A small theatre of costume dolls beside the old petrol station', 'Dolls and Culture Museum');
  p.hall(10, -13, 10, 21, 7.5, 5.4, 6, 'wheat', 2, 'sash', 4);
  p.mass(-2.2, -6, 10, 5.5, 4.1, 'bone', 1, 'grid');
  p.path(2, 2, 18, 18);
  p.path(10, -10, 10, 9, 'red');
  for (const i of [-4, -.4, 3.2, 6.8]) p.solid(i, 2, .88, .78);
  for (const k of [-5.5, 8.3]) p.solid(k, 2, .43, .43);
  p.item('case', 10, -16.8, 3.6, .9, 'dolls');
}
{
  const p = court('power', 4634, 886, -96, 42, [[4634, 886, 4610, 861]]);
  p.poi('Iran Electricity Museum', 'موزه صنعت برق ایران', 4639, 890, [-10, 33, 0, 15, .195],
    'A generator, insulators and gantry in the old power station', 'Bargh Power Industry Museum');
  p.hall(0, 15, 44, 36, 11, 15, 19, 'russet', 2, 'grid', 7);
  p.path(0, 22, 44, 13);
  p.solid(0, 6, 6, 3);
  for (const k of both) {
    p.solid(15 * k, 20, 3.6, 3.6);
    p.lamp(9 * k, 21);
  }
}
{
  const p = court('kanoon', 4706.5, 940, 80, 31, [[4707, 943, 4686, 921]]);
  p.poi('Kanoon History Museum', 'موزه تاریخ کانون پرورش فکری', 4704, 941,
    [6, 16.6, 0, 10, .278], 'Colorful book spines and a children’s theatre display', 'Kanoon children literature');
  p.hall(0, 10, 27, 24, 8.5, 9, 8, 'honey', 1, 'grid');
  p.path(0, 15, 27, 10, 'red');
  p.item('case', 0, 4, 4, 1.2, 'dolls');
  p.item('statue', -9, 15, 2.3, 2.3, 'sails');
  p.lamp(10, 15);
}
{
  const p = court('martyrs', 1929, -730, 176, 29, [[1929, -724, 1914, -745]]);
  p.poi('Martyrs Museum', 'موزه شهدا', 1922, -748, [-5, 21, 0, 10, .219],
    'Taleghani Street · tulip relief and remembrance gallery', 'Shohada Museum of Martyrs');
  p.hall(0, 10, 26, 22, 10, 8, 8, 'marble', 2, 'sash', 5.3);
  p.path(0, 15, 27, 10, 'sand');
  for (const k of both) {
    p.item('bed', k * 9, 14, 5, 1.6, 'red');
    p.lamp(12.5 * k, 15);
  }
}
{
  const p = court('malekTheater', 3410, -2061, -78, 27, [[3410, -2064, 3393, -2083]]);
  p.poi('Malek Theater', 'تماشاخانه ملک', 3422, -2071, [9.5, 12.4, 0, 7, .278],
    'Lantern canopy and open rehearsal stage', 'Malek Theatre', 'theater');
  p.hall(0, 7, 24, 19, 9.5, 11, 11, 'ash', 1, 'grid', 5.9);
  p.path(0, 10, 24, 6, 'red');
  for (const k of both) p.item('column', k * 6.4, 9, .44, .44, 5.4, 'iron');
  p.item('statue', -3.1, .6, 2.4, 2.4, 'figure');
}
{
  const p = court('nationalArts', 2933, 856, 191, 61, [[2932, 875, 2894, 826]]);
  p.poi('National Arts Museum', 'موزه هنرهای ملی ایران', 2941, 838, [-7, 19, 0, 3, .136],
    'Crafts court · inlaid panels, ceramics and miniature gallery', 'Honarhaye Melli Baharestan');
  p.hall(0, 3.5, 27, 16, 7.8, 7, 10, 'honey', 1, 'arch');
  p.path(0, 11, 32, 21, 'red');
  p.pool(0, 13, 6, 5, 1, true);
  p.mass(0, -18, 49, 11, 10, 'wheat', 2, 'sash');
  p.mass(-17, -34, 11, 21, 9.2, 'wheat', 2, 'sash');
  for (const k of both) {
    p.mass(19.2 * k, 3, 10, 30, 10, 'wheat', 2, 'sash');
    p.item('case', 2.24 * k, -.94, 1.65, 1.2, 'ceramic');
    p.tree(10.2 * k, 12, 9, 'cypress');
    p.lamp(7.5 * k, 9);
  }
}
{
  const p = court('calligraphy', 2948, -438, 116, 22);
  p.poi('Iranian Calligraphy Museum', 'موزه خوشنویسی ایران', 2930, -444, [2, 13.8, 0, 2, .179],
    'An ink and paper gallery off Fouladvand Alley', 'Khoshnevisi Fouladvand House');
  p.hall(0, 3, 10.1, 10.3, 6.25, 5.6, 6.3, 'honey', 1, 'sash', 3.6);
  p.path(0, 8, 11, 10, 'sand');
  p.item('case', 1.61, -.9, 1.72, .9, 'book');
  p.item('bed', -4, 7, 1.3, 5.2, 'gold');
  p.lamp(4.2, 6);
}
{
  const p = court('famouri', 923, 508, 94, 16);
  p.poi('Famouri House', 'خانه فاموری', 915, 504, [-3.6, 6.1, 0, 1, .266],
    'Qajar house gallery just off Jomhouri', 'Khaneh Famouri Famoory');
  p.hall(0, 1, 14, 6, 7, 5, 4.1, 'honey', 2, 'orsi', 3.6);
  p.path(0, 4, 14, 6, 'red');
  p.lamp(5.5, 5.5);
  p.item('bed', -5, 4, 2.8, 1.1, 'rose');
}
{
  const p = court('sepah', 1735, 1524, -1, 38, [
    [1733, 1524, 1708, 1506], [1752, 1508, 1749, 1505], [1752, 1540, 1742, 1537],
  ]);
  p.poi('Bank Sepah Coin Museum', 'موزه سکه بانک سپه', 1735, 1525, [7, 31, 0, 14, .206],
    'A bronze medallion above the coin gallery', 'Sepah Money Museum');
  p.hall(0, 14, 42, 28, 12.4, 8, 13, 'bone', 2, 'grid', 5.4);
  p.path(0, 22, 43, 16);
  for (const k of both) {
    p.item('case', 2.65 * k, 8, 2.32, 1.4, 'coin');
    p.item('column', 5.34 * k, 16, .95, .95, 10.6, 'ash');
    p.lamp(k * 13, 24);
    p.seat(16 * k, 22);
  }
}

export function view([x, z]) {
  for (const [a, b, p, heading, pitch] of views) {
    if (Math.abs(x - a) < 1 && Math.abs(z - b) < 1) return { p: [...p], heading, pitch };
  }
}

export function lot(x, z, points) {
  if (lotCenters.has(key(x, z))) return true;
  if (!points?.length) return false;
  let l = Infinity, t = Infinity;
  for (const [a, b] of points) {
    if (a < l) l = a;
    if (b < t) t = b;
  }
  return corners.has(key(l, t));
}

export function blocked(x, z, drive) {
  const pad = drive ? .72 : .17;
  for (const q of courts) {
    const dx = x - q.x, dz = z - q.z;
    if (Math.abs(dx) > q.reach || Math.abs(dz) > q.reach) continue;
    const u = dx * q.c + dz * q.s, v = dz * q.c - dx * q.s;
    for (const [a, b, w, d, round] of q.solids) {
      const du = Math.abs(u - a), dv = Math.abs(v - b);
      if (du < w + pad && dv < d + pad &&
        (!round || (du / (w + pad)) ** 2 + (dv / (d + pad)) ** 2 < 1)) return true;
    }
  }
  return false;
}
