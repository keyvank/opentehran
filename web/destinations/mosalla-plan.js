// The line between the two minarets is almost parallel to the short sides
// of the mapped ravaqs. +v runs towards the dome, -v to the shabestans.
export const bounds = [2078, -4090, 2525, -3595];
export const origin = [2224, -3764.5], angle = 38.8 * Math.PI / 180;
const c = Math.cos(angle), s = Math.sin(angle);
export function world(u, v) {
  return [origin[0] + u * c - v * s, origin[1] + v * c + u * s];
}
export function local(x, z) {
  const dx = x - origin[0], dz = z - origin[1];
  return [dx * c + dz * s, dz * c - dx * s];
}

const pin = (u, v) => world(u, v).map(Math.round);
export const places = [
  ['Tehran Grand Mosalla', 'مصلای بزرگ تهران', ...pin(0, 0), 'landmark',
    'Abbasabad · Twin minarets and the great open iwan across the pool',
    'Grand Mosalla of Tehran Imam Khomeini Mosalla Musalla Mosala Mosallah مصلی امام خمینی مصلای امام خمینی تهران ایوان بزرگ'],
  ['Tehran International Book Fair', 'نمایشگاه بین‌المللی کتاب تهران', ...pin(0, -267), 'fair',
    'Mosalla · Booksellers in the vaulted northern shabestan',
    'TIBF Tehran Book Fair book exhibition شبستان مصلی نمایشگاه کتاب تهران'],
  ['Mosalla Fountain Court', 'حوض صحن مرکزی مصلی', ...pin(30, -135), 'view',
    'Central courtyard · Water jets, globe lamps and vaulted galleries',
    'Mosalla reflecting pool water garden آبنمای مصلی حوض مرکزی'],
  ['Mosalla East Ravaq', 'رواق شرقی مصلی', ...pin(116, -130), 'landmark',
    'East passage · Two tiers of arches and a covered walk to the fair',
    'Mosalla eastern arcade riwaq ایوان شرقی رواق شرقی مصلای تهران'],
  ['Mosalla Dome Chamber', 'گنبدخانهٔ مصلی', ...pin(0, 124), 'landmark',
    'Beyond the iwan · A ring of pointed arches and a suspended chandelier',
    'Mosalla Jameh Mosque gonbadkhaneh گنبدخانه مسجد جامع مصلی'],
];

const looks = [
  [0, -197, 0, 0, 0.265],
  [1.35, -248, -2, -271, 0.124],
  [32, -142, -1, -134, 0.102],
  [67, -104, 112, -134, 0.313],
  [3.8, 102, 0, 124, 0.483],
];
export function view([x, z]) {
  const shot = looks[places.findIndex(q => x === q[2] && z === q[3])];
  if (!shot) return;
  const [u, v, a, b, pitch] = shot, p = world(u, v), t = world(a, b);
  return { p, heading: Math.atan2(t[0] - p[0], p[1] - t[1]), pitch };
}

// Exact first-vertex keys from the buildings=2 packets. In particular keep
// the second roof west of the galleries and the buildings behind the dome.
const shells = new Set([
  [2172, -3802], [2173, -3805], [2278, -3715], // concentric minaret shells
  [2234, -3722], [2161, -3676],                // iwan and dome
  [2253, -4076], [2290, -4041], [2106, -3849], [2308, -3691], // ravaqs
  [2350, -3924],                              // north approach
].map(([x, z]) => x * 65536 + z));
export function lot(x, z, points) {
  if (x < bounds[0] || x > bounds[2] || z < bounds[1] || z > bounds[3] || !points?.length)
    return false;
  return shells.has(points[0][0] * 65536 + points[0][1]);
}

export const sides = [-1, 1];
export const wings = [[-1, -114, 57], [1, 111, 50]];
export const sections = [-258, -114]; // 8 × 14 m bays either side of a 32 m passage
export const stands = [], canopies = [], columns = [], lights = [], beds = [], seats = [];
export const screen = [], banners = [];
// Index the repeated objects once, independently of streamed render detail.
const cells = new Map();
const cell = (x, z) => Math.floor(x / 16) * 128 + Math.floor(z / 16);
function solid(x, z, w, d, round = false) {
  const a = w / 2 + 0.18, b = d / 2 + 0.18, shape = [x, z, a, b, round];
  for (let i = Math.floor((x - a) / 16); i <= Math.floor((x + a) / 16); i++) {
    for (let j = Math.floor((z - b) / 16); j <= Math.floor((z + b) / 16); j++) {
      const key = i * 128 + j;
      if (!cells.has(key)) cells.set(key, []);
      cells.get(key).push(shape);
    }
  }
}

solid(0, -135, 56, 54);
solid(0, -202, 5.2, 5.2, true);
for (const [dir, x, depth] of wings) {
  for (const z of sections) {
    solid(x + dir * (depth + 11) / 2, z + 56, depth - 11, 112);
    for (let i = 0; i <= 8; i++) solid(x + dir, z + i * 14, 2.3, 2.3);
  }
  for (const z of [-146, -114]) solid(x + 2 * dir, z, 10, 4);
  for (const z of [-207, -193, -179]) {
    const u = x - dir * 7;
    canopies.push([dir, u, z]);
    solid(u, z, 5.6, 12);
  }
}
for (const dir of sides) {
  solid(dir * 68.5, 0, 14.8, 14.8, true);
  solid(dir * 51.5, 38, 7, 48);
  for (let i = 0; i <= 8; i++) {
    const x = dir * (11 + i * 12);
    screen.push(x);
    solid(x, -14, i ? 2 : 4, i ? 4 : 6);
  }
  // Shabestan: open central hall, solid outer wings and two through doors.
  solid(dir * 70, -270, 68, 64);
  solid(dir * 21, -301, 30, 2);
  solid(dir * 26, -239, 20, 2);
  solid(dir * 19, -224, 6, 28);
  for (let i = 0; i <= 5; i++) solid(dir * (24 + 16 * i), -231, 2, 2);
  for (const z of [-250, -270, -290]) for (const x of [10.5, 28]) {
    columns.push([dir * x, z]);
    solid(dir * x, z, 2.6, 2.6, true);
  }
  for (const x of [5.15, 17, 24]) for (const z of [-254.5, -265, -275.5, -286]) {
    stands.push([x === 17 ? -dir : dir, x * dir, z]);
    solid(x * dir, z, 3.4, 7.2);
  }
  for (const [x, z, w, d] of [[13, -187, 4, 27], [13, -168, 4, 6],
    [35, -98, 12, 4], [85, -150, 4, 15], [85, -74, 4, 20]]) {
    beds.push([dir * x, z, w, d]);
    solid(dir * x, z, w, d);
  }
  for (const [x, z] of [[39, -102], [31, -102], [13, -204], [13, -160], [85, -62]]) {
    seats.push([dir * x, z]);
    solid(dir * x, z, 2.1, 0.7);
  }
  for (const [x, list] of [[9, [-211, -196, -180, -167]], [41, [-158, -135, -112]],
    [57, [-180, -84]], [82, [-220, -168, -92, -43]]]) {
    for (const z of list) {
      lights.push([dir * x, z]);
      solid(dir * x, z, x === 57 ? 1.15 : 0.5, x === 57 ? 1.15 : 0.5, true);
    }
  }
  for (const z of [-207, -193, -179]) {
    banners.push([dir * 94, z]);
    solid(dir * 94, z, 0.7, 0.7, true);
  }
}

export function blocked(x, z, drive) {
  if (x < bounds[0] || x > bounds[2] || z < bounds[1] || z > bounds[3]) return false;
  const [u, v] = local(x, z), a = Math.abs(u);
  if (drive && ((v > -303 && v < -258 && a < 105) ||
      (v >= -258 && v < -2 && u > -172 && u < 162) ||
      (v >= -2 && v < 65 && a < 82) || (v >= 65 && v < 154 && a < 36))) return true;
  if (v > 94 && v < 154 && a < 30) {
    // Sixteen chords with four open cardinal arches and jambs at the joins.
    const t = Math.atan2(u, v - 124), step = Math.PI / 8;
    const i = Math.round(t / step), r = Math.hypot(u, v - 124);
    if (Math.abs(r * Math.cos(t - i * step) - 25.5) < 1.35 &&
        (i % 4 !== 0 || Math.abs(r * Math.sin(t - i * step)) > 3.88)) return true;
  }
  const objects = cells.get(cell(u, v));
  if (objects) for (const [p, q, w, d, round] of objects) {
    if (round ? (u - p) ** 2 + (v - q) ** 2 < w ** 2 :
      Math.abs(u - p) < w && Math.abs(v - q) < d) return true;
  }
  return false;
}
