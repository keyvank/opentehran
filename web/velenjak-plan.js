// The main SBU portico is west of the former University Square, not at
// either of the bus stops named for the university on Daneshjoo.
export const gate = { x: -306.89, z: -10617.29, angle: -0.175 };
export const junction = [-185.55, -10582.27];
export const flyover = [618173256, 638576786, 687887732];
export const chamranStops = [
  [690076050, 130],
  [618173256, 4],
  [638576786, 11],
  [835570967, 6],
];
const stops = [
  [
    'Shahid Beheshti University',
    'دانشگاه شهید بهشتی',
    gate.x,
    gate.z,
    'university',
    [-314.8, -10599, 0.407, 0.303],
    'SBU Shahid Beheshti University of Tehran دانشگاه ملی ایران ورودی اصلی دانشگاه شهید بهشتی',
  ],
  [
    'Chamran Expressway',
    'بزرگراه شهید چمران',
    -505,
    -10104,
    'view',
    chamranStops[0],
    'Chamran Highway Shahid Chamran بزرگراه چمران اتوبان چمران',
  ],
  [
    'Velenjak Entrance · Chamran',
    'ورودی ولنجک از چمران',
    -315.75,
    -10170.55,
    'view',
    chamranStops[1],
    'Velenjak Exit Velenjak Interchange خروجی ولنجک',
  ],
  [
    'Nowrouzi Bridge',
    'پل شهید خلبان نوروزی',
    -3,
    -10275.8,
    'view',
    chamranStops[2],
    'Norouzi Bridge Velenjak ramp',
  ],
  [
    'Velenjak · Westbound Exit',
    'خروجی ولنجک و زعفرانیه',
    1030,
    -10211,
    'view',
    chamranStops[3],
    'Yemen Exit Zafaraniyeh',
  ],
  [
    'Shahriari Square',
    'میدان دکتر شهریاری',
    ...junction,
    'landmark',
    [-173.3, -10549, -0.367, 0.081],
    'University Square Meydan Daneshgah میدان دانشگاه میدان شهید شهریاری',
  ],
  [
    'Moghaddas Ardebili Street',
    'خیابان مقدس اردبیلی',
    571,
    -10752,
    'view',
    [565, -10745.5, 1.34, 0.04],
    'Moghadas Ardebili Moghaddas Ardabili Moghadass Ardebili Moghadas Ardabili مقدس اردبيلي',
  ],
  [
    'Alef Square',
    'میدان الف',
    1085,
    -10792,
    'landmark',
    [1080.4, -10769, 0.18, 0.11],
    'Meydan Alef Zafaraniyeh',
  ],
  [
    'Zafaraniyeh · Moghaddas Ardebili',
    'زعفرانیه · مقدس اردبیلی',
    1408,
    -11129,
    'view',
    [1383.1, -11092.4, 0.75, 0.124],
    'Zaferanieh Zafaranieh',
  ],
  ['Yemen Street', 'خیابان یمن', 467, -10611, 'view', [476, -10595, -0.22, 0.13], 'Yaman St'],
  [
    'Velenjak',
    'ولنجک',
    126,
    -11834,
    'district',
    [389.6, -11293, -0.532, 0.142],
    'Valenjak خیابان ولنجک',
  ],
  [
    'Daneshjoo Boulevard',
    'بلوار دانشجو',
    -319,
    -11027,
    'view',
    [-298.7, -11016, -0.475, 0.122],
    'Daneshjou Blvd Daneshju Boulevard',
  ],
  [
    'SBU Central Library',
    'کتابخانه مرکزی دانشگاه شهید بهشتی',
    -522,
    -10943,
    'university',
    [-530.4, -10898.1, 0.16, 0.241],
    'Shahid Beheshti Library',
  ],
  [
    'Velenjak Petrol Station',
    'پمپ بنزین ولنجک',
    560,
    -10281,
    'fuel',
    [534, -10287, 1.79, 0.042],
    'Velenjak Gas Station',
  ],
];
export const velenjakPlaces = stops.map(([en, fa, x, z, kind, view, alias]) => [
  en,
  fa,
  x,
  z,
  kind,
  view.length === 2 ? 'Chamran · Drive' : 'Velenjak · North Tehran',
  alias,
]);
export const nearVelenjak = (x, z, pad = 0) =>
  x > -1030 - pad && x < 1950 + pad && z > -11930 - pad && z < -9810 + pad;
export const onCampus = (x, z) =>
  x < -206 &&
  x > -910 &&
  z < -10616 &&
  z > -11640 &&
  x < -208 + (z + 10604) * 0.28 + Math.max(0, (-z - 11340) * 1.12);
// Only clear procedural lots. Actual footprint polygons keep their original
// collision boundary, including the medical buildings along Daneshjoo.
export function velenjakInfill(x, z) {
  return (
    (x > 533 && x < 574 && z < -10262 && z > -10305) ||
    (x > -349 && x < -206 && z < -10606 && z > -10660) ||
    (x > -710 && x < -225 && z < -10655 && z > -11550 && onCampus(x, z))
  );
}
export function gatePoint(u, v) {
  const c = Math.cos(gate.angle),
    s = Math.sin(gate.angle);
  return [gate.x + u * c + v * s, gate.z - u * s + v * c];
}
// Midpoints of the paired Moghaddas Ardebili ways. Use their local bearing
// for the shop-facing side even where the avenue bends sharply above Alef.
const ardebili = [
  [451, -10728],
  [656, -10777],
  [720, -10785],
  [1089, -10825],
  [1131, -10849],
  [1156, -10866],
  [1240, -10944],
  [1338, -11047],
  [1407, -11131],
  [1546, -11297],
  [1829, -11466],
];
export function ardebiliFront(x, z) {
  if (x < 440 || x > 1840) return;
  for (let i = 1; i < ardebili.length; i++) {
    const [u, v] = ardebili[i - 1],
      [a, b] = ardebili[i];
    if (x > a && i < ardebili.length - 1) continue;
    const slope = (b - v) / (a - u),
      offset = z - v - (x - u) * slope;
    return { slope, offset, distance: Math.abs(offset) / Math.hypot(1, slope) };
  }
}
export function velenjakArea(x, z) {
  return (
    (x > -919 && x < 610 && z < -10085 && z > -11642) ||
    (x > 570 && x < 1210 && z < -10235 && z > -11063) ||
    (x > 1030 && x < 1860 && Math.abs(z + 10820 + (x - 1090) * 0.93) < 165) ||
    (z < -11034 && z > -11820 && Math.abs(x - 486 - (z + 11035) * 0.403) < 115)
  );
}
export function highwayView(roads, [id, index]) {
  const { line } = roads.get(id);
  const [x, z, , u, v] = line.slice(3 * index, 3 * index + 5);
  return { p: [x / 10, z / 10], heading: Math.atan2(u - x, z - v), pitch: 0.018, road: id };
}
export function velenjakView([x, z], roads) {
  if (!nearVelenjak(x, z)) return;
  const stop = stops.find((s) => Math.hypot(s[2] - x, s[3] - z) < 3);
  if (!stop) return;
  const v = stop[5];
  return v.length === 2 ? highwayView(roads, v) : { p: v.slice(0, 2), heading: v[2], pitch: v[3] };
}
export function velenjakLabel(x, z) {
  if (Math.abs(x - gate.x) < 43 && Math.abs(z - gate.z) < 34) return stops[0][0];
  if (Math.hypot(x - junction[0], z - junction[1]) < 50) return 'Shahriari Square';
  if (onCampus(x, z)) return stops[0][0];
  if (ardebiliFront(x, z)?.distance < 56) return stops[6][0];
  if (x < 600 && x > -500 && z < -10520 && z > -11870) return 'Velenjak';
}
export function velenjakBlocked(x, z, drive) {
  if (!nearVelenjak(x, z)) return false;
  const r = Math.hypot(x - junction[0], z - junction[1]);
  if ((r < 23 && drive) || r < 3.96) return true;
  if (
    r < 23 &&
    [
      [0, -12],
      [0, 12],
      [-12, 0],
      [12, 0],
    ].some(([u, v]) => Math.abs(x - junction[0] - u) < 2.57 && Math.abs(z - junction[1] - v) < 1.76)
  )
    return true;
  if (x > 538 && x < 578 && z < -10260 && z > -10305) {
    if (x > 567.6 && z < -10269 && z > -10297) return true;
    if (Math.abs(x - 551) < 1.2 || Math.abs(x - 560) < 1.2)
      return Math.abs(z + 10289) < 2.48 || Math.abs(z + 10277) < 2.48;
  }
  const a = x - gate.x,
    b = z - gate.z;
  if (Math.abs(a) > 61 || Math.abs(b) > 14) return false;
  const u = Math.abs(a * Math.cos(gate.angle) - b * Math.sin(gate.angle)),
    v = a * Math.sin(gate.angle) + b * Math.cos(gate.angle);
  if (Math.abs(v) < 2.47 && u < 11.85) return drive || (u > 5.28 && (u < 7.91 || u > 10.1));
  if (u > 15.9 && u < 59.25 && Math.abs(v - 0.14) < 0.31) return true;
  if (u > 12 && u < 16.2 && Math.abs(v) < 2.5) return true;
  if (Math.abs(v - 2.36) < 0.34 && u > 4.33 && u < 23.2) return true;
  return false;
}
