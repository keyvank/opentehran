// Guide positions are the actual POIs. The second pair and angles put the
// visitor on a public approach instead of in the middle of a traffic island.
const stops = [
  [
    'Kaj Square',
    'میدان کاج',
    -2267,
    -9087,
    'landmark',
    -2251.8,
    -9045.2,
    -0.44,
    0.095,
    'Meydan Kaj Meydan-e Kaj Meydan Kaaj Kaaj Square Tehrani Moghaddam Square میدان شهید حسن طهرانی مقدم میدان تهرانی مقدم',
  ],
  [
    'Farhang Square',
    'میدان فرهنگ',
    -1401,
    -9292,
    'landmark',
    -1393.25,
    -9242.65,
    0.262,
    0.074,
    'Meydan Farhang Meydan-e Farhang Meydane Farhang Farhang Sq',
  ],
  [
    'Saadat Abad',
    'سعادت‌آباد',
    -1978,
    -9552,
    'district',
    -1954,
    -9358,
    -0.275,
    0.065,
    "Sa'adat Abad Saadatabad سعادت آباد",
  ],
  [
    'East Sarv Boulevard',
    'بلوار سرو شرقی',
    -1882,
    -9195,
    'view',
    -1934,
    -9168.2,
    1.31,
    0.064,
    'Sarv Sharghi Sarv East Boulevard سرو شرق',
  ],
  [
    'Sarvestan Shopping Center',
    'مجتمع خرید سروستان',
    -2206,
    -9061,
    'shop',
    -2225.1,
    -9072,
    2.52,
    0.15,
    'Sarvestan Mall',
  ],
  [
    'Al-Rasool Mosque',
    'مسجد الرسول',
    -2341,
    -9116,
    'landmark',
    -2305,
    -9106,
    -1.34,
    0.235,
    'Masjed al Rasoul',
  ],
  [
    'Saadat Abad Boulevard',
    'بلوار سعادت آباد',
    -2331,
    -9300,
    'view',
    -2309,
    -9233,
    -0.24,
    0.144,
    'North of Kaj',
  ],
  ['Kaj Tower', 'برج کاج', -2411, -9507, 'tower', -2371, -9492, -1.21, 0.26, 'Borj Kaj'],
  [
    'Shaghayegh Mehr Park',
    'بوستان شقایق مهر',
    -2124,
    -9578,
    'park',
    -2116,
    -9565,
    -0.51,
    -0.034,
    'Saadat Abad Park پارک سعادت آباد',
  ],
  ['Pedar Park', 'بوستان پدر', -2328, -9695, 'park', -2338, -9651, 0.31, 0.053, 'Dad Park'],
  ['Farhang Park', 'بوستان فرهنگ', -1468, -9357, 'park', -1452, -9356, -1.2, 0.04, 'پارک فرهنگ'],
  ['Parsian Hospital', 'بیمارستان پارسیان', -1568, -9326, 'hospital', -1576, -9283, 0.15, 0.22],
  [
    'Mohammad Ali Keshavarz Boulevard',
    'بلوار محمدعلی کشاورز',
    -1442,
    -9567,
    'view',
    -1390,
    -9418,
    -0.44,
    0.09,
    '24 Metri سعادت آباد ۲۴ متری',
  ],
  ['Saadat Park', 'بوستان سعادت', -1589, -9882, 'park', -1587, -9870, -0.8, 0.04],
];
export const saadatPlaces = stops.map(([en, fa, x, z, kind, , , , , alias]) => [
  en,
  fa,
  x,
  z,
  kind,
  'Saadat Abad · District 2',
  alias,
]);
export const saadatArea = (x, z, pad = 0) =>
  x > -2640 - pad && x < -1190 + pad && z > -10015 - pad && z < -8830 + pad;
export function saadatBlocked(data, x, z, drive, inside) {
  if (!data || !saadatArea(x, z)) return false;
  const { sites } = data;
  if (Math.abs(x + 1566) < 42 && Math.abs(z + 9328) < 40 && inside(x, z, sites.parsian)) return true;
  if (Math.hypot(x + 2123.83, z + 9577.43) < 7.8) return true;
  const d = Math.hypot(x + 2267.36, z + 9087);
  if (d < 5.7 || (d < 30 && drive)) return true;
  if (Math.abs(x + 1401) < 35 && Math.abs(z + 9292) < 45 && inside(x, z, sites.farhang)) {
    return drive || Math.hypot(x + 1400, z + 9293) < 5.4;
  }
  if (drive)
    for (const k of ['shaghayegh', 'farhangPark', 'pedar', 'saadat', 'rocky'])
      if (inside(x, z, sites[k])) return true;
  return false;
}
export function saadatView([x, z]) {
  if (!saadatArea(x, z)) return;
  const stop = stops.find((s) => Math.hypot(s[2] - x, s[3] - z) < 3);
  if (stop) return { p: stop.slice(5, 7), heading: stop[7], pitch: stop[8] };
}
export function saadatLabel(x, z) {
  if (!saadatArea(x, z)) return;
  for (const [name, , u, v] of stops)
    if (Math.hypot(x - u, z - v) < (name.includes('Square') ? 58 : 32)) return name;
  if (Math.abs(z + 9090 + (x + 2260) * 0.277) < 21 && x > -2227) return 'East Sarv Boulevard';
  return 'Saadat Abad';
}
