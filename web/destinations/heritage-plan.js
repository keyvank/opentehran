// Local +Z points out of the main facade. The map pin can be a historic
// entrance rather than the centre of the structure behind it.
export const places = [
  ['Sepahsalar Mosque', 'مسجد سپهسالار', 2962, 1281, 'landmark',
    'Baharestan · Eight minarets, a clock iwan and a tiled school court',
    'Sepah Salar Masjed Shahid Motahhari Motahari mosque madrasa مسجد شهید مطهری مدرسه عالی سپهسالار'],
  ['Saint Sarkis Cathedral', 'کلیسای سرکیس مقدس', 1364, -1657, 'landmark',
    'Karim Khan · White marble, twin belfries and the Armenian memorial',
    'St Sarkis St Sargis Surp Sarkis Cathedral Nejatollahi Villa کلیسای جامع ارامنه تهران'],
  ["Saint Mary's Church", 'کلیسای مریم مقدس', 1340, 473, 'landmark',
    'Mirza Kuchak Khan · The former Armenian cathedral',
    'St Mary Church Holy Mother of God Surp Asdvadzadzin Armenian کلیسای حضرت مریم'],
  ['Adorian Fire Temple', 'آتشکده آدریان', 1284, 478, 'landmark',
    'Mirza Kuchak Khan · Zoroastrian garden and stone portico',
    'Adrian Adoriyan Atashkadeh Zoroastrian temple نیایشگاه آدریان آتشکده زرتشتیان'],
  ['Hayim Synagogue', 'کنیسه حییم', 1194, 794, 'landmark',
    'Near Si Tir · Qajar brickwork, blue fanlights and a courtyard pool',
    'Haim Chaim synagogue Kenisa کنیسه حیم کنیسای حییم'],
  ['Saint Peter Evangelical Church', 'کلیسای انجیلی حضرت پطرس', 1352, 921, 'landmark',
    'Si Tir · Garden approach to the red-brick Protestant church',
    'Saint Peters St Peter Presbyterian Church کلیسای پتروس کلیسای پطروس'],
  ["St. Joseph's Cathedral", 'کلیسای جامع سنت جوزف', 1953, -527, 'landmark',
    'North of Enghelab · Chaldean cathedral and stepped brick battlements',
    'Saint Joseph Assyrian Catholic Church کلیسای کاتولیک آشوری حضرت یوسف'],
  ['Saint Nicholas Orthodox Church', 'کلیسای ارتدکس سنت نیکولاس', 2333, -918, 'landmark',
    'Mofatteh · Russian Orthodox gables and an open bell wall',
    'St Nikolas Orthodox Church Russian Church Nikolai کلیسای روس‌ها کلیسای سنت نیکولای'],
  ['Fakhr al-Dawla Mosque', 'مسجد فخرالدوله', 3359, 214, 'landmark',
    'Fakhrabad · A turquoise dome between four slender corner towers',
    'Fakhr ol Dowleh Fakhr al Dowla Fakhrabad mosque مسجد فخرآباد'],
  ['Imamzadeh Yahya', 'امامزاده یحیی', 3160, 2468, 'landmark',
    'Oudlajan · A twelve-sided tiled spire and the old plane tree',
    'Emamzadeh Yahya shrine Udlajan عودلاجان امامزاده یحیی و محمد'],
  ['Greek Orthodox Church of Saint Mary', 'کلیسای ارتدکس یونانی مریم مقدس', 2359, -748, 'landmark',
    'Taleghani · Ionic columns and the pediment of the Greek church',
    'Greek Church of the Virgin Mary کلیسای یونانیان'],
];

// Rectangles are centre X/Z, *full* width and depth. Gardens share their
// prop positions with the offline collision test, including the thin posts.
export const courts = [
  {
    id: 'sepah', origin: [2998, 1235], angle: 38,
    look: [4, -24, 0, 31, 0.248],
    yards: [[0, 2.8, 68, 68.4], [0, 46, 34, 20], [-43, 17.5, 18, 27]],
    walls: [[0, -30.4, 68, 2], [0, 33.2, 68, 7.6], [0, 46.5, 34, 19],
      ...[-32, 32].flatMap(x => [[x, -17.25, 4.8, 24.5], [x, 17.25, 4.8, 24.5]])],
    pool: [0, 0, 9.5, 9.5],
    trees: [[-16, -16, 9], [16, -16, 10], [-16, 16, 8], [16, 16, 8.5],
      [-21, -16, 5], [21, -16, 5], [-21, 16, 6], [21, 16, 6]],
    lamps: [[-12, 12], [12, 12], [-12, -12], [12, -12], [-26, -8], [-26, 8],
      [26, -8], [26, 8], [-8.8, 26], [8.8, 26]],
    benches: [[-16, 12.5, 2], [16, 12.5, 2], [-16, -12.5, 0], [16, -12.5, 0]],
  },
  {
    id: 'sarkis', angle: 90, look: [-3.6, 39, 0, 13, 0.344],
    yards: [[0, 8, 26, 66]],
    walls: [[0, -2, 17.8, 32], [0, 15.4, 10.6, 3.2], [0, -19, 9, 4],
      [10.5, 25, 2, 1.4], [12.4, 0, 0.6, 40],
      [0, 17.3, 6.62, 0.62], [-7.04, 14.3, 3.42, 0.6], [7.04, 14.3, 3.42, 0.6]],
    trees: [[-11, 25, 7], [10.9, 33, 5.2], [-11, -11, 8], [9, -22, 6]],
    lamps: [[-7, 21], [7, 21], [-10, 34], [9, 29], [-10.8, 8]],
    benches: [[-10, 29, -1], [10.7, 20, 1]],
  },
  {
    id: 'mary', angle: 90, look: [3.8, 36, 0, 12, 0.237],
    yards: [[0.5, 10, 23, 60]],
    walls: [[-1.5, -3.2, 15, 30.4], [-1.5, -4.5, 19.2, 8.8], [-1.5, 12.8, 8, 2.2],
      [-8.6, 22, 1.2, 1.2]],
    trees: [[-8.5, 28, 8, 'plane'], [9, 20, 6.8], [9, -11, 6]],
    lamps: [[-7.5, 17.8], [4.5, 17.8], [6.8, 31], [-9, 34]],
    benches: [[-8.5, 25, -1], [8.8, 24, 1]],
  },
  {
    id: 'adorian', origin: [1264, 466], angle: 0,
    look: [3, 26.2, 0, 6, 0.123],
    yards: [[-3.5, 10, 24, 36], [14.5, 17, 12, 19]],
    walls: [[0, -0.5, 16, 12], [-13, 13, 4, 16],
      [19.9, 10.75, 1, 6.5], [19.9, 22.25, 1, 8.5]],
    posts: [-6.6, -4.1, -1.6, 1.6, 4.1, 6.6].map(x => [x, 7.45]),
    pool: [0, 16, 4, 2.1],
    trees: [[-8.8, 10, 7], [-8.8, 23, 9], [8, 23, 6.8], [10.2, 11, 7.8]],
    lamps: [[-5.7, 11.6], [5.7, 11.6], [-5.7, 20.4], [5.7, 20.4], [17.5, 19.5]],
    benches: [[-7.5, 16, -1], [4.8, 24, 2]],
  },
  {
    id: 'hayim', angle: 5, look: [-4, 15.7, -0.3, -2.2, 0.19],
    yards: [[2, 3, 31, 29]],
    walls: [[0, -6.9, 25, 9.4], [0, -1.3, 7.3, 2], [14.8, 9.5, 4, 15]],
    pool: [1, 7, 3.1, 2.7],
    trees: [[-10.5, 4.8, 6.8], [-10.8, 13.7, 5], [10, 10.2, 6.7]],
    lamps: [[-5, 1.4], [5, 1.4], [-7.3, 11], [7, 11]],
    benches: [[-10.5, 8, -1], [10.3, 6, 1]],
  },
  {
    id: 'peter', angle: 0, look: [-28, 16.8, -4.5, 3, 0.17],
    yards: [[-12, 4, 40, 42], [-40, 3, 16, 6]],
    walls: [[1, 3, 12, 26]],
    posts: [[-8, 0.7], [-8, 5.3]],
    trees: [[-14, -8, 10, 'plane'], [-22, -9, 7, 'plane'], [-14, 21, 9, 'plane'],
      [4.6, 21, 5], [-4, -14, 6], [-26, 23, 7], [-32, -4, 7], [-36, 9, 9, 'plane']],
    lamps: [[-10, -1], [-10, 7], [-21, -1], [-27, 7], [1, 21]],
    benches: [[-17, -4, 0], [-9, 18, 1]],
  },
  {
    id: 'joseph', angle: 84, look: [-6.4, 23, 1, 5, 0.328],
    yards: [[0, -0.5, 20, 49], [-3, -31, 13, 12]],
    walls: [[1, -9, 16, 30], [4, 6, 7.2, 4], [-3, -30.5, 13, 13]],
    trees: [[8.9, 15, 7], [-8.6, -6, 6.8], [-8.6, -17, 8]],
    lamps: [[7.5, 10.5], [-5.4, 10], [8, 20]],
    benches: [[7.6, 18, 1]],
  },
  {
    id: 'nicholas', angle: 90, look: [23, 0.6, 0, -6, 0.241],
    yards: [[-0.8, -9, 16, 26], [16, -2.5, 18, 13]],
    walls: [[0, -9, 10, 18], [0, -0.5, 6.6, 4], [0, -19, 7, 3.6]],
    trees: [[-7, -7, 6], [11, -8, 6.8], [16, 2, 7.2, 'plane']],
    lamps: [[8, 1.5], [9, -7.3], [19, -6]],
    benches: [[13.5, -7, 0]],
  },
  {
    id: 'fakhr', angle: 43, look: [-2.7, 23, 0, -3, 0.238],
    yards: [[0, -12, 24, 17], [4, 11.5, 19, 30]],
    walls: [[0, -11.8, 21, 15.6], [0, -3.6, 7, 1.4]],
    trees: [[11.3, 4, 8], [10, 21, 6.2], [-4, 17, 5.8]],
    lamps: [[-4.8, 1], [4.8, 1], [7.6, 16]],
    benches: [[10, 11.5, 1]],
  },
  {
    id: 'yahya', angle: 28, look: [22.7, 4.8, 3.7, 0, 0.263],
    yards: [[0, 0, 17.4, 31], [16, 0, 16, 26]],
    walls: [[-1, 0, 12, 11], [-0.5, -9, 10, 7], [-1, 9, 11, 7.3],
      [13, -9.1, 2.5, 2.5]],
    trees: [[13, -9.1, 11, 'plane'], [14, 10, 6.6], [21.5, -9.4, 6]],
    lamps: [[7.7, 6.5], [7.7, -6.5], [19, -7.9], [18, 10]],
    benches: [[16.4, -9.1, 0], [18, 11.4, 2]],
  },
  {
    id: 'greek', angle: 90, look: [-13.3, 19.5, -1, 8, 0.264],
    yards: [[-3.5, 6.5, 26, 28]],
    walls: [[-1, 0.9, 13.6, 16]],
    posts: [-7, -4.7, -2.5, 0.5, 2.7, 5].map(x => [x, 11.1]),
    trees: [[-13, -2, 8.5, 'plane'], [7.6, 15, 6]],
    lamps: [[-9.6, 9.5], [5.5, 16]],
    benches: [[-12.5, 5, -1]],
  },
].map((q, i) => {
  const place = places[i], [x, z] = q.origin || place.slice(2, 4);
  const angle = q.angle * Math.PI / 180;
  return { ...q, x, z, place, angle, c: Math.cos(angle), s: Math.sin(angle) };
});

export const bounds = [1160, -1695, 3410, 2510];

export function world(q, u, v) {
  return [q.x + u * q.c - v * q.s, q.z + u * q.s + v * q.c];
}

export function view([x, z]) {
  const q = courts.find(({ place }) => place[2] === x && place[3] === z);
  if (!q) return;
  const [u, v, a, b, pitch] = q.look, p = world(q, u, v), target = world(q, a, b);
  return { p, heading: Math.atan2(target[0] - p[0], p[1] - target[1]), pitch };
}

// First vertices in the buildings=2 packets. Matching the actual outlines
// avoids removing long adjacent roofs (including the school at St Mary's).
const shells = new Set([
  [2962, 1227], [2936, 1304], [2981, 1208], [3049, 1238], [2952, 1250],
  [1348, -1661], [1350, -1647], [1327, 479], [1349, 481], [1275, 487], [1248, 486],
  [1181, 781], [1347, 911], [1979, -535], [1948, -515], [2339, -916],
  [3363, 190], [3363, 216], [3361, 215], [3170, 2459], [2366, -742],
].map(([x, z]) => x * 65536 + z));

export function lot(x, z, points) {
  if (!points?.length || x < 1160 || x > 3410 || z < -1695 || z > 2510) return false;
  return shells.has(points[0][0] * 65536 + points[0][1]);
}

function inBox(x, z, [u, v, w, d], pad = 0) {
  return Math.abs(x - u) < w * 0.5 + pad && Math.abs(z - v) < d * 0.5 + pad;
}

export function blocked(x, z, drive) {
  for (const q of courts) {
    const dx = x - q.x, dz = z - q.z;
    if (Math.abs(dx) > 80 || Math.abs(dz) > 80) continue;
    const u = dx * q.c + dz * q.s, v = dz * q.c - dx * q.s;
    if (drive) for (const yard of q.yards) if (inBox(u, v, yard)) return true;
    for (const rect of q.walls) if (inBox(u, v, rect, 0.18)) return true;
    if (q.pool) {
      const [a, b, w, d] = q.pool;
      if (((u - a) / w) ** 2 + ((v - b) / d) ** 2 < 1) return true;
    }
    if (q.id === 'sepah') {
      // The public portal is on the street's bearing, not the prayer axis.
      const a = (x - 2941) * 0.9945 + (z - 1235) * 0.1045;
      const b = (z - 1235) * 0.9945 - (x - 2941) * 0.1045;
      if (Math.abs(a) < 3.6 && Math.abs(b) < 24 && (drive || Math.abs(b) > 3.85)) return true;
      // Jambs project from the galleries on both faces.
      const au = Math.abs(u), av = Math.abs(v);
      if (au > 27.3 && au < 36.68 && av > 4.77 && av < 8.33) return true;
      if (av > 27.15 && av < 31.7) {
        const opening = v < 0 ? 5.6 : 6.5;
        if (au > opening - 0.22 && au < opening + 3.25) return true;
      }
    }
    for (const [a, b, side] of q.benches) {
      if (Math.abs(u - a) < (side % 2 ? 0.41 : 1.1) &&
          Math.abs(v - b) < (side % 2 ? 1.1 : 0.41)) return true;
    }
    for (const items of [q.trees, q.lamps, q.posts]) {
      if (!items) continue;
      for (const [a, b] of items) if ((u - a) ** 2 + (v - b) ** 2 < 0.16) return true;
    }
  }
  return false;
}
