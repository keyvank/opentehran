// Two stops on the Valiasr approach to Tajrish, then two on the uphill
// Fanakhosrow route. Pins are the local search.gz points, not table centres.
export const bounds = [2033, -12662, 2839, -11746];
export const places = [
  ['Lux Shamshiri Restaurant', 'رستوران لوکس شمشیری', 2063, -11770, 'food',
    'Walk through the coloured glass arch to the skewers, saffron rice and tea urn',
    'Luxe Shamsheeri Shamshiry Tajrish Valiasr chelo kabab koobideh شمشیری تجریش چلوکباب'],
  ['Rad Halim', 'آش و حلیم راد', 2050, -11758, 'food',
    'Valiasr breakfast stop · copper pots of halim and ash reshteh',
    'Rad Haleem Restaurant رستوران راد آش رشته ولیعصر'],
  ['Nonstop Bakery Café', 'کافه نان استاپ', 2797, -12321, 'cafe',
    'Fana Khosrow · follow the bread racks to the glowing brick oven',
    'Nan Stop Noon Stop Non Stop Fanakhosrow نان‌استاپ فناخسرو'],
  ['Sam Café · Darband', 'سام کافه دربند', 2807, -12632, 'cafe',
    'Coffee on the terrace by Iraj Street, with a view into the espresso bar',
    'Darband Sam Cafe Sam Coffee Shemiran Fanakhosrow کافه سام ایرج'],
];

// Local u runs right along the frontage; v points out of the doorway.
// The same counter line, tables, glazing and planters are used by both
// the walk test and the builder. All dimensions below are full metres.
function room(x, z, degrees, width, depth, patio, door, counter, camera, tables, pots, wing) {
  const c = Math.cos(degrees * Math.PI / 180), s = Math.sin(degrees * Math.PI / 180);
  const at = (u, v) => [x + c * u + s * v, z - s * u + c * v];
  const [u, v, pitch] = camera, p = at(u, v), target = at(0, -0.5);
  const heading = Math.atan2(target[0] - p[0], p[1] - target[1]);
  return { x, z, c, s, at, width, depth, patio, door, counter, tables, pots, wing,
    view: { p, heading, pitch } };
}

export const rooms = [
  room(2058.2, -11773.4, 100, 15.4, 11.6, 4.5, 3.75, -8.67, [-0.74, 5.12, 0.238],
    [[-4.1, -2.35], [4.1, -2.35], [-4.1, -6.16], [4.1, -6.16], [-4.9, 1.99], [4.9, 1.99]],
    [[-2.27, 0.72], [2.27, 0.72], [-6.9, 2.7], [6.9, 2.7]]),
  room(2043.85, -11758.45, 37.24, 10.4, 6.35, 6.8, 3.3, -3.76, [1.32, 6.56, 0.155],
    [[-3.36, -1.65], [3.36, -1.65], [-3.34, 2.67], [3.34, 2.67]],
    [[-4.65, 0.72], [4.65, 0.72]]),
  room(2797.1, -12316.3, -103.7, 9.6, 4.8, 4.14, 3, -2.57, [-1.23, 4.38, 0.158],
    [[-3.05, 2.17], [3.05, 2.17]], [[-1.86, 0.62], [1.86, 0.62]],
    [[4.8, 0], [4.8, 2.35], [23.06, 2.35], [20.4, -16.54], [4.8, -8.54]]),
  room(2809, -12632.35, -7.125, 14, 5.6, 5.16, 3.5, -3.19, [1.23, 5.72, 0.206],
    [[-4.89, -1.54], [4.89, -1.54], [-3.61, 2.34], [3.61, 2.34]],
    [[-6.57, 2.84], [6.57, 2.84], [-2.68, 0.85], [2.68, 0.85]],
    [[7, -2.38], [10, 4.38], [13.68, 4.38], [19.25, 2.67], [17.66, -2.03],
      [26.35, -5.14], [14.68, -27.54], [3.48, -22.16], [12.69, -5.12]]),
];

export function view([x, z]) {
  const i = places.findIndex(p => p[2] === x && p[3] === z);
  return rooms[i]?.view;
}

// Only the three corresponding shop-sign shells in the scene packets.
// Rad is on open ground; the adjoining Zomorrod hall stays in place.
const lots = [
  [2057, -11775, 4, 2051, -11777.5],
  [2795, -12319, 4, 2799, -12305.5],
  [2815, -12654, 13, 2823.154, -12637.923],
];
export function lot(x, z, points) {
  if (x < 2050 || x > 2824 || z < -12639 || z > -11776) return false;
  return lots.some(([a, b, count, cx, cz]) => Math.abs(x - cx) < 0.05 && Math.abs(z - cz) < 0.05 &&
    (!points?.length || (points.length === count && points[0][0] === a && points[0][1] === b)));
}

function inWing(poly, u, v, pad) {
  let inside = false;
  for (let a = poly.at(-1), i = 0; i < poly.length; i++) {
    const b = poly[i], x = b[0] - a[0], z = b[1] - a[1];
    if ((a[1] > v) !== (b[1] > v) && u < a[0] + (v - a[1]) * x / z) inside = !inside;
    const t = Math.min(1, Math.max(0, ((u - a[0]) * x + (v - a[1]) * z) / (x * x + z * z)));
    if ((u - a[0] - x * t) ** 2 + (v - a[1] - z * t) ** 2 < pad * pad) return true;
    a = b;
  }
  return inside;
}

export function blocked(x, z, drive = false) {
  const pad = drive ? 0.63 : 0.16;
  for (let i = 0; i < rooms.length; i++) {
    const q = rooms[i], dx = x - q.x, dz = z - q.z;
    if (Math.abs(dx) > 34 || Math.abs(dz) > 34) continue;
    const u = dx * q.c - dz * q.s, v = dx * q.s + dz * q.c, a = Math.abs(u);
    if (q.wing && u > 2 && inWing(q.wing, u, v, pad)) return true;
    if (a > q.width / 2 + pad || v < -q.depth - pad || v > q.patio + pad) continue;
    if (drive || v <= q.counter + pad) return true;
    if (v < 0.31 && (a > q.width / 2 - 0.43 || (v > -0.41 && a > q.door / 2 - pad))) return true;
    if (i === 2 && a > 1.7 && v < -0.47) return true; // pastry cases
    for (const [t, r] of q.tables)
      if (Math.abs(t - u) < (i ? 1.19 : 1.45) && Math.abs(r - v) < (i ? 0.68 : 0.84)) return true;
    for (const [t, r] of q.pots) if ((t - u) ** 2 + (r - v) ** 2 < 0.47 ** 2) return true;
  }
  return false;
}
