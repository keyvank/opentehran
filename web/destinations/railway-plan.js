// u follows the passenger lines east, v runs across the platforms to the south.
// The station node in the extract is at (-198,4647), not at the existing
// sights.js portico, which stands on the old baggage-office footprint.
export const bounds = [-525, 4560, -30, 4780];
export const origin = [-200, 4660], angle = 0.134;
const c = Math.cos(angle), s = Math.sin(angle);
export function world(u, v) {
  return [origin[0] + c * u - s * v, origin[1] + s * u + c * v];
}
export function local(x, z) {
  return [c * (x + 200) + s * (z - 4660), c * (z - 4660) - s * (x + 200)];
}

// Guide pin, eye, aim (world coordinates), pitch. The old portico's default
// siteView was across three tracks; use its own apron, not the track bed.
const stops = [
  [[-198, 4647], world(2, -25), world(0, -7), 0.149,
    'Tehran Railway Station', 'ایستگاه راه‌آهن تهران', 'metro',
    'Rah Ahan · Departure board and train concourse', 'Tehran train station Rahahan RAI قطار راه آهن تهران سالن حرکت'],
  [world(5, -46), world(-4, -62), world(1, -22), 0.154,
    'Tehran Station · Forecourt', 'محوطهٔ ایستگاه راه‌آهن تهران', 'view',
    'From the square · Stone planters, flags and clock', 'Rah Ahan plaza Railway Station محوطه راه آهن'],
  [world(-19, -76), world(-6, -75), world(-17.4, -80.5), -0.075,
    'Rah Ahan Taxi Rank', 'ایستگاه تاکسی راه‌آهن', 'street',
    'Tehran Station · Yellow cabs by the north walk', 'Rahahan railway taxi تاکسی راه آهن'],
  [[-405, 4590], [-403, 4620.7], [-405, 4608], 0.344,
    'Tehran Station · West Portico', 'رواق غربی راه‌آهن تهران', 'landmark',
    'The baggage apron · Portico, brass clock and handcarts', 'Baggage office railway station توشه انبار توشه راه آهن'],
  [world(27, 9.5), world(37, 9.1), world(26, 5.95), 0.068,
    'Tehran–Mashhad Express', 'قطار تهران مشهد', 'view',
    'Tehran Station · Diesel cab and blue sleeping cars', 'Raja locomotive passenger train rail لوکوموتیو قطار رجا مشهد'],
  [world(-52, 13), world(-47, 13.34), world(-80, 11.6), 0.107,
    'Tehran Station · Platform One', 'سکوی یک راه‌آهن تهران', 'landmark',
    'Under the lattice roof · Clock, porters and Yazd coaches', 'Platform 1 Tehran train Yazd ایستگاه قطار یزد سکوی ۱'],
  [world(-91, 32), world(-92, 33), world(-107, 35.9), 0.044,
    'Tehran–Qom Railcar', 'ریل‌باس تهران قم', 'view',
    'Tehran Station · Watch the commuter train arrive and depart', 'Tehran railway DMU railbus commuter train قطار حومه ای قم ریل باس'],
  [world(-211, 48), world(-225, 47.8), world(-212, 43.9), 0.064,
    'Tehran–Tabriz Sleeper', 'قطار شب تهران تبریز', 'view',
    'Tehran Station · West end of the long platforms', 'Night train Tabriz sleeper railway قطار تبریز واگن خواب'],
];
export const places = stops.map(([[x, z], , , , en, fa, kind, subtitle, aliases]) =>
  [en, fa, Math.round(x), Math.round(z), kind, subtitle, aliases]);
export function view([x, z]) {
  const i = places.findIndex(p => p[2] === x && p[3] === z);
  if (i < 0) return;
  const [, p, [a, b], pitch] = stops[i];
  return { p, heading: Math.atan2(a - p[0], p[1] - b), pitch };
}

// Exact roof outlines in scene.pack: five long platform canopies, the
// concourse and its narrow return, two east shades and two baggage awnings.
// Leave the mosque, adjacent offices, the site model and metro lots alone.
const roofs = new Set([
  '-377,4643', '-184,4688', '-489,4666', '-492,4684', '-153,4748',
  '-138,4666', '-213,4659', '-154,4682', '-178,4691', '-397,4622', '-479,4610',
]);
export function lot(x, z, points) {
  return x >= -490 && x < -120 && z > 4600 && z < 4750 && roofs.has(points[0].join(','));
}

// [centre, half-width, west end, east end, east end of lattice canopy]
export const islands = [
  [12.15, 5.22, -178, 62, 20], [30.5, 4.65, -178, 64, 20],
  [49.25, 4.94, -285, 140, 140], [67.17, 4.37, -285, 116, 116],
  [84.75, 4, -285, 59, 59],
];
export const tracks = [4.87, 19.36, 24.03, 37.05, 42.44, 56.06, 60.8, 73.47, 78.9, 90.68];
export const trains = [
  // track, eastern limit, coaches, cab faces east, destination, livery
  [0, 29, 7, true, 'Mashhad', 0],
  [1, 6, 6, false, 'Yazd', 1],
  [4, 22, 9, false, 'Tabriz', 2],
  [5, 36, 7, true, 'Shiraz', 1],
  [7, -38, 9, true, 'Rasht', 0],
];
export const shuttle = { track: 3, west: -166, east: 35, length: 88 };
export const crossing = 54;
export const taxiBays = [-28, -22, -16, -10, 10, 16, 22, 28];
export const beds = [[17.5, -55, 10.8, 1.85], [26, -38, 7.6, 1.4], [46, -47, 1.5, 13]];
export const lamps = [[6, -68], [31, -62], [33, -48], [14, -43], [39, -28]];
export const benches = [[11, -51.5], [22, -51.5], [29, -41], [40, -36], [28, -68]];
export const carts = [[-225, -14], [-197, -13], [-171, -12], [-24, -12], [23, -10]];
export const bays = islands.map(([, , a, , b]) => {
  const row = [];
  for (let u = -276; u <= b - 5; u += 18)
    if (u > a + 4) row.push(u);
  return row;
});

// Index furniture by strip; collision is available even before railway.js loads.
const strips = new Map();
function solid(x, z, w, d) {
  for (let i = Math.floor((z - d) / 4); i <= Math.floor((z + d) / 4); i++) {
    if (!strips.has(i)) strips.set(i, []);
    strips.get(i).push([x, z, w, d]);
  }
}
for (const [t, end, n] of trains) {
  const half = 10 + n * 12;
  solid(end - half, tracks[t], half + 0.14, 1.7);
}
// Reserve the moving train's swept path; all trains stop west of the walk.
const a = shuttle.west - shuttle.length, b = shuttle.east;
solid((a + b) / 2, tracks[shuttle.track], (b - a) / 2 + 0.18, 1.75);
for (const [i, [v]] of islands.entries()) {
  for (const [j, u] of bays[i].entries()) {
    solid(u, v, 0.47, 0.47);
    if (j % 2 === 0) solid(u + 3.2, v, 1.15, 0.48);
    if (j % 3 === 1) solid(u - 2, v, 0.51, 0.41);
  }
  if (i < 2) for (const u of [26, 44]) solid(u, v, 0.33, 0.33);
}
for (const sign of [-1, 1]) {
  for (const [x, z, w, d] of beds) solid(x * sign, z, w + 0.13, d + 0.13);
  for (const [x, z] of lamps) solid(sign * x, z, 0.35, 0.35);
  for (const [x, z] of benches) solid(sign * x, z, 1.14, 0.5);
  for (const x of [6, 18, 30, 42, 54])
    for (const z of [-23, -3]) solid(x * sign, z, 0.86, 0.86);
  solid(sign * 39, -12, 9.1, 3.2);
  solid(sign * 10, -31, 0.43, 0.43);
  for (const x of [12, 24]) solid(sign * x, -74, 0.23, 0.23);
  for (const x of [11, 24]) solid(sign * x, -17, 1.15, 0.45);
}
for (const x of taxiBays) solid(x, -80, 2.45, 1.08);
for (const [x, z] of carts) solid(x, z, 1.42, 0.65);
for (const x of [-282, -261, -240, -193, -175, -157]) solid(x, -13.6, 0.32, 0.32);
export function blocked(x, z, drive) {
  if (x < bounds[0] || x > bounds[2] || z < bounds[1] || z > bounds[3]) return false;
  const [u, v] = local(x, z);
  if (drive && (
    (Math.abs(u) < 62 && v > -76 && v < 3) ||
    (u > -291 && u < -145 && v > -16.8 && v < 3) ||
    (u > -302 && u < 145 && v >= 3 && v < 93)
  )) return true;
  const row = strips.get(Math.floor(v / 4));
  if (row) for (const [a, b, w, d] of row)
    if (Math.abs(u - a) < w && Math.abs(v - b) < d) return true;
  return false;
}
