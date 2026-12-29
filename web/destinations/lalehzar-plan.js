// North and South Lalehzar. Map pins mark the public side of the door,
// not the OSM centroids in the middle of the auditoria.
export const bounds = [1926, 398, 2168, 1450];
const stops = [
  ['Lalehzar Street', 'خیابان لاله‌زار', 2041, 1172, 'street',
    'Walk north from Bushehri Alley past the playhouse and the Grand Hotel',
    'Laleh Zar Street Laleh-Zar Lalezar Lalehzar South Old Tehran Champs Elysees خیابان لاله زار جنوبی لاله‌زار قدیم کوچه بوشهری',
    [2051.48, 1186.05, 2040.5, 1167, 0.16]],
  ['Nasr Theater', 'تئاتر نصر', 2041, 1167, 'theater',
    'Lalehzar · Step under the arch to the little curtained stage',
    'Tehran Theatre Tamashakhaneh Nasr Nasr Theatre تماشاخانه نصر تئاتر تهران تماشاخانه دائمی تهران لاله زار',
    [2053.04, 1169.2, 2038.6, 1167, 0.232]],
  ['Grand Hotel · Lalehzar', 'گراند هتل لاله‌زار', 2042, 1150, 'hotel',
    'Old Tehran · The long iron balcony and fanlights beside Nasr Theater',
    'Grand Hotel Tehran Laleh Zar گراند هتل تهران گراندهتل لاله زار',
    [2055.38, 1145.7, 2040.1, 1150.7, 0.219]],
  ['Crystal Cinema', 'سینما کریستال', 2126, 417, 'cinema',
    'North Lalehzar · Follow the aisle lights to a moving panorama of the Alborz',
    'Cinema Crystal Kristal Cristal Keristal Laleh Zar No لاله زار نو لاله زار شمالی سینما کریستال تهران',
    [2114.4, 412.78, 2128, 417.5, 0.315]],
  ['Foton Lighting', 'روشنایی فوتون', 2096, 614, 'shop',
    'North Lalehzar · Brass pendants and coloured shades behind a striped awning',
    'Photon Lighting Foton Laleh Zar lights chandeliers فروشگاه روشنایی فوتون لوستر لاله زار',
    [2105.56, 618.34, 2094.3, 615, 0.178]],
  ['Abhari Passage', 'پاساژ ابهری', 2067, 1032, 'shop',
    'Lalehzar · A tiled entrance flanked by switchboards, lamps and cable drums',
    'Abhari Arcade Abhary Electro Manouchehri پاساژ ابهری الکترو منوچهری بازار برق لاله زار',
    [2055.25, 1033.5, 2068.6, 1033, 0.149]],
  ['Jahan Electric Passage', 'پاساژ جهان الکتریک', 2042, 1288, 'shop',
    'Lalehzar · Walk into the chandelier gallery between Bita Noor and Payam Electric',
    'Jahan Electric Arcade Bita Noor Payam Electric lamp market لوستر فروشی بازار برق لاله زار روشنایی بیتانور پیام الکتریک',
    [2030.25, 1284.5, 2044.1, 1288.5, 0.185]],
  ['Sara Cinema', 'سینما سارا', 2029, 1431, 'cinema',
    'South Lalehzar · A curved marquee and a walk-in gallery of illustrated film bills',
    'Cinema Sara Laleh Zar سینما سارا تهران لاله زار جنوبی',
    [2017.6, 1434.6, 2031, 1430.9, 0.286]],
];

export const places = stops.map(s => s.slice(0, 7));
export function view([x, z]) {
  const stop = stops.find(p => p[2] === x && p[3] === z);
  if (!stop) return;
  const [a, b, u, v, pitch] = stop[7];
  return { p: [a, b], heading: Math.atan2(u - a, b - v), pitch };
}

// Each first edge runs left to right when viewed from the street. Preserve
// the irregular backs of the blocks, including the alley behind Nasr. The
// separate key is [first two packet vertices, vertex count] from buildings=2.
// Door = centre, half width, depth in the facade frame; +v is outdoors.
export const fronts = [
  {
    id: 'crystal', key: [2127,427,2129,408,4], h: 14.6,
    outline: [[2129,408],[2127,427],[2162,431],[2164,412]],
    door: [0, 3.6, 4], hall: [6.8, 25.5],
  },
  {
    id: 'foton', key: [2088,628,2091,607,4], h: 10.1,
    outline: [[2092.7,627.9],[2095.3,607.7],[2081,605],[2074,624]],
    door: [2.4, 2.45, 4.5],
  },
  {
    // The packet frontage encroached on the carriageway. Pull back just
    // that edge, keeping the return walls and the neighbouring mosque clear.
    id: 'abhari', key: [2067,1019,2075,1020,4], h: 7.8,
    outline: [[2070,1019.38],[2067.2,1047.4],[2072,1048],[2075,1020]],
    door: [0, 2.65, 4.1],
  },
  {
    id: 'nasr', key: [2027,1208,2028,1203,28], h: 10.45,
    outline: [[2038,1174],[2041,1140],[1996,1151],[1995,1162],[1989,1162],[1989,1164],
      [1932,1159],[1927,1210],[2034,1218],[2035,1208],[2027,1208],[2028,1203],[2036,1203],
      [2037,1185],[2026,1184],[2029,1196],[2023,1197],[2023,1201],[2014,1201],[2015,1181],
      [2030,1183],[2031,1176],[2009,1174],[2008,1185],[2005,1170],[2028,1172],[2029,1167],
      [2030,1173]],
    door: [-10.2, 3.48, 6.9],
  },
  {
    id: 'jahan', key: [2066,1275,2055,1274,28], h: 10.65,
    outline: [[2044.6,1275],[2043.6,1302],[2051,1302],[2056,1308],[2056,1303],[2060,1303],
      [2062,1307],[2066,1307],[2066,1300],[2082,1289],[2086,1294],[2086,1296],[2092,1296],
      [2092,1277],[2091,1275],[2091,1270],[2093,1269],[2101,1269],[2102,1249],[2100,1249],
      [2099,1252],[2097,1252],[2091,1256],[2088,1252],[2067,1251],[2066,1275],[2055,1274],
      [2053,1276]],
    door: [0, 3.15, 11],
  },
  {
    // The northern end shares a party wall with an existing low shop.
    // Open the cinema at its clear southern end opposite Dehghan Alley.
    id: 'sara', key: [2038,1445,2030,1439,5], h: 15.4,
    outline: [[2035,1399],[2030,1439],[2038,1445],[2087,1423],[2087,1403]],
    door: [11.8, 4.05, 6.4],
  },
].map(q => {
  const [[a,b],[u,v]] = q.outline, length = Math.hypot(u - a, v - b);
  return { ...q, x: (a + u) / 2, z: (b + v) / 2, c: (u - a) / length, s: (v - b) / length,
    half: length / 2, minX: Math.min(...q.outline.map(p => p[0])) - 6,
    maxX: Math.max(...q.outline.map(p => p[0])) + 6,
    minZ: Math.min(...q.outline.map(p => p[1])) - 2,
    maxZ: Math.max(...q.outline.map(p => p[1])) + 2 };
});

export function lot(x, z, points) {
  if (!points || points.length < 2 || x < bounds[0] || x > bounds[2] ||
      z < bounds[1] || z > bounds[3]) return false;
  return fronts.some(({ key: [a,b,u,v,n] }) => n === points.length && points[0][0] === a &&
    points[0][1] === b && points[1][0] === u && points[1][1] === v);
}

function inside(x, z, points) {
  let hit = false;
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    const [a,b] = points[i], [u,v] = points[j];
    if ((b > z) !== (v > z) && x < a + (z - b) * (u - a) / (v - b)) hit = !hit;
  }
  return hit;
}

export const seatRows = [9, 10.5, 12, 13.5, 15, 16.5];
export function blocked(x, z, drive) {
  for (const q of fronts) {
    if (z < q.minZ || z > q.maxZ || x < q.minX || x > q.maxX) continue;
    const u = (x - q.x) * q.c + (z - q.z) * q.s;
    const v = (z - q.z) * q.c - (x - q.x) * q.s;
    const [centre, half, depth] = q.door;
    if (Math.abs(u) <= q.half && v >= 0) {
      // Reserve the pavement under the canopies, never the driving lanes.
      if (drive) {
        const curb = { crystal: 2, foton: 2.1, abhari: 1.94, nasr: 5.36,
          jahan: 3.23 + 0.053 * u, sara: 2.6 }[q.id];
        if (v < curb) return true;
      }
      if (v < 0.38 && Math.abs(u - centre) > half - 0.22) return true;
      continue;
    }
    if (!inside(x, z, q.outline)) continue;
    if (drive) return true;
    if (q.hall && v <= -depth) {
      const a = Math.abs(u);
      if (a > q.hall[0] - 0.25 || v < -q.hall[1] + 0.45) return true;
      return a > 1.03 && a < 5.53 && seatRows.some(row => Math.abs(v + row) < 0.49);
    }
    return Math.abs(u - centre) > half - 0.22 || v < -depth + (q.id === 'nasr' ? 1.55 : 0.24);
  }
  return false;
}
