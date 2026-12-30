// The mapped wings run SE / SW. Keep their local coordinates here so the
// exhibition walls, open doorways, furniture and the walk test stay in sync.
export const bounds = [-913, -1377, -824, -1186];
export const angle = 0.674;
const c = Math.cos(angle), s = Math.sin(angle);
export const court = (u, v) => [-854 + c * u - s * v, -1243 + s * u + c * v];

const stops = [
  ['TMoCA Sculpture Garden', 'باغ مجسمهٔ موزه هنرهای معاصر', [-868, -1335], 'park',
    'North lawn · bronze ribbons, a wind sculpture and the blue watercourse',
    'Tehran Museum of Contemporary Art Laleh باغ تندیس موزه هنرهای معاصر تهران',
    [-870, -1348.6], [-869.75, -1335], 0.065],
  ['TMoCA Lightwell Court', 'حیاط نورگیرهای موزه هنرهای معاصر', court(-1, 0), 'view',
    'Four sculptures on water · the quarter-round skylights of Kamran Diba',
    'Courtyard windcatchers حیاط مرکزی موزه هنرهای معاصر بادگیر کامران دیبا',
    court(-0.3, 12.3), court(-2.2, -8), 0.115],
  ['TMoCA Gallery · Mountain & Wind', 'نگارخانهٔ موزه هنرهای معاصر · کوه و باد', court(17, 7), 'museum',
    'An original exhibition of Tehran landscapes, ink and geometric prints',
    'Tehran Museum of Contemporary Art gallery گالری نمایشگاه هنرهای معاصر',
    court(14.65, 21.9), court(17.2, 9.2), 0.026],
  ['TMoCA Art Bookshop', 'کتاب‌فروشی موزه هنرهای معاصر', court(7, 45), 'shop',
    'Museum store · exhibition catalogues, art cards and print drawers',
    'Museum publications bookstore کتابفروشی تخصصی فروشگاه موزه هنرهای معاصر',
    court(7.5, 39.1), court(7.2, 45.9), -0.06],
  ['TMoCA Café', 'تم‌کافهٔ موزه هنرهای معاصر', [-847, -1260], 'food',
    'Tem Café · shared tables and coffee under a ceiling of little lights',
    'Tam Cafe TM cafe Tem Cafe تم کافه موزه هنرهای معاصر تهران',
    court(-5.05, -16.95), court(-3.95, -23.2), -0.018],
];
export const places = stops.map(([en, fa, p, ...more]) => [en, fa, ...p, ...more.slice(0, 3)]);
export function view([x, z]) {
  const stop = stops.find(([, , [a, b]]) => Math.abs(x - a) < 0.75 && Math.abs(z - b) < 0.75);
  if (!stop) return;
  const [, , , , , , p, [u, v], pitch] = stop;
  return { p, heading: Math.atan2(u - p[0], p[1] - v), pitch };
}

// The central museum already suppresses the one large mapped shell.
export function lot() { return false; }

export const gallery = [17, 13, 14, 24];
export const cafe = [-3.6, -20.8, 15.4, 10];
export const books = [7, 45, 16, 16];
export const pools = [[-6, -0.3], [4, -0.3]];
export const stools = [[-8.3, -19.2], [1.1, -19.2]];
export const seats = [[-7, 11], [5, 16], [1.5, 32]];
export const returns = [[-10.2, 1, 8.6, -1], [8, -6.4, 9.9, 1]];
export const cases = [ // local to the bookshop, facing the door
  [-7.21, 0, 0.6, 12], [0, -7.21, 13, 0.6], [7.21, -3.4, 0.6, 6],
  [0, -0.3, 4.1, 1.6], [4.85, -4.18, 2.55, 1.04], [-4.6, 3.75, 2.2, 0.9],
];
// Each run leaves a real opening rather than drawing a door on a solid box.
// u, v, length, tangent angle, room. End caps meet inside their thickness.
const half = Math.PI / 2;
export const walls = [
  [17, 1, 14.5, 0, 0], [24, 13, 24, half, 0],
  [10, 2.6, 3.2, half, 0], [10, 17.1, 15.8, half, 0],
  [12.4, 25, 5.3, 0, 0], [21.6, 25, 5.3, 0, 0],
  [-3.6, -25.8, 15.9, 0, 1], [-11.3, -20.8, 10, half, 1], [4.1, -20.8, 10, half, 1],
  [7, 53, 16.5, 0, 2], [15, 45, 16, half, 2],
  [-1, 46.5, 13, half, 2], [-1, 37.35, 0.7, half, 2],
];
export const chevrons = [];
for (const x of [-892, -879, -866]) for (const dir of [-1, 1])
  chevrons.push([x + dir * 3.25, -1297.5, Math.PI + dir * angle]);
export const sculpture = [ // centre, bearing, pedestal width and depth
  [-868, -1335, Math.PI - 0.15, 6.4, 3.2], [-885.5, -1326, -2.35, 3.5, 3.5],
  [-853, -1357, 0.45, 4.4, 2.2], [-894, -1353, -0.77, 3.9, 2.3],
  [-855.5, -1318, Math.PI + 0.38, 4.85, 2.7],
];
export const rills = [[-883, -1308.5, 46], [-847.1, -1308.5, 9.8]];
export const gardenSeats = [[-899, -1330, -1.26], [-874, -1365, -0.11], [-847, -1342, 1.18]];
export const markers = [[-851, -1304, 0], [-907, -1340, Math.PI / 2], [-882, -1226.5, 0]];
export const bollards = [[-853, -1292], [-853, -1280], [-853, -1268], [-854, -1311],
  [-859.5, -1322], [-850, -1340], [-861, -1367], [-890, -1364], [-902, -1346], [-897, -1317]];

const solids = [];
function box(x, z, w, d, a = 0) {
  solids.push({ x, z, w: w / 2, d: d / 2, r: (w + d) / 2 + 0.5, c: Math.cos(a), s: Math.sin(a) });
}
const room = (u, v, w, d, a = 0) => box(...court(u, v), w, d, angle + a);
for (const [u, v, w, a, i] of walls) room(u, v, w, i === 0 ? 1.02 : 0.72, a);
for (const [u, v] of pools) room(u, v, 2.9, 10.8);
for (const [u, v] of seats) room(u, v, 3.3, 0.63);
for (const [u, v, d] of returns) room(u, v, 2.8, d);
for (const [u, v] of stools) room(u, v, 3.65, 2.35);
for (const [u, v, w, d] of cases) room(7 - u, 45 - v, w, d);
room(-3.6, -22.9, 9.5, 1);
room(-3.6, -25.17, 12, 0.75);
room(17, 16.65, 1.82, 3.9);
for (const dir of [-1, 1]) {
  room(17 + dir * 5.52, 11.6, 2.93, 0.67);
  room(-3.6 + dir * 5, -15.8, 5.76, 0.41);
  room(7 + dir * 5.2, 37, 5.91, 0.41);
}
for (const [x, z, a] of chevrons) box(x, z, 8.34, 2.55, a);
for (const [x, z, a, w, d] of sculpture) box(x, z, w, d, a);
for (const [x, z, w] of rills) box(x, z, w, 1.56);
for (const [x, z, a] of gardenSeats) box(x, z, 3.3, 0.63, a);
for (const [x, z, a] of markers) box(x, z, 2.6, 0.32, a);
for (const [x, z] of bollards) box(x, z, 0.21, 0.21);
box(-857.28, -1274, 0.79, 32);

export function blocked(x, z, drive = false) {
  if (x < bounds[0] || z < bounds[1] || x > bounds[2] || z > bounds[3]) return false;
  if (drive) {
    if (x > -910 && x < -844 && z > -1373 && z < -1293) return true;
    const u = c * (x + 854) + s * (z + 1243), v = c * (z + 1243) - s * (x + 854);
    if ((u > -12 && u < 5 && v > -26 && v < 1) ||
        (u > -10 && u < 25 && v >= 1 && v < 37) ||
        (u > -1 && u < 15 && v >= 37 && v < 54)) return true;
  }
  const pad = drive ? 0.45 : 0.17;
  for (const b of solids) {
    const u = x - b.x, v = z - b.z;
    if (Math.abs(u) > b.r || Math.abs(v) > b.r) continue;
    if (Math.abs(b.c * u + b.s * v) < b.w + pad && Math.abs(b.c * v - b.s * u) < b.d + pad)
      return true;
  }
  return false;
}
