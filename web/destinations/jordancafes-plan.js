// +u follows the storefront to the right, +v points out to the pavement.
// The two sides of Jordan and the shops facing across Saba have separate axes.
export const bounds = [1820, -8900, 2085, -7808];
function plot(x, z, angle, w, d, apron) {
  const c = Math.cos(angle), s = Math.sin(angle);
  return { x, z, angle, w, d, apron, c, s, obstacles: [],
    world: (u, v) => [x + c * u - s * v, z + s * u + c * v] };
}
export const sites = {
  arash: plot(1879, -7860, 1.74, 19.7, 9.2, 3.45),
  shandiz: plot(1999, -7901, -2.985, 13.9, 10.55, 3.55),
  asia: plot(1999.55, -7946.2, 0.16, 18.8, 6, 1.72),
  florist: plot(1859, -7997, -1.391, 7.5, 5.6, 2.95),
  danjeh: plot(1949, -8246, 1.756, 8.8, 5.8, 3.55),
  bime: plot(1939.5, -8439.88, -1.404, 11.3, 11.2, 1.75),
  meshki: plot(2019.6, -8837.17, -1.4, 10.6, 7.8, 1.75),
};
const { arash, shandiz, asia, florist, danjeh, bime, meshki } = sites;

// Keep the mapped POIs distinct from the visitor's eye. The Arash visit
// looks across the junction at Jeanswest; the café has its own north door.
const visits = [
  [arash, [31, 39.5], [10, 7], 0.23,
    'Jordan Street · Arash Corner', 'خیابان جردن، نبش آرش', 1868, -7846, 'street',
    'Nelson Mandela Boulevard · The arched Jeanswest shopfront and roof terrace',
    'Africa Avenue Africa Boulevard Jordan Street Nelson Mandela Blvd Esfandiar Jeanswest بلوار آفریقا نلسون ماندلا اسفندیار جین وست'],
  [arash, [-12.9, 7.86], [-10.16, -5.3], 0.014,
    'Bal Café · Jordan', 'بالکافه جردن', 1878, -7878, 'cafe',
    'Iraj end of the arcade · The coffee bar and reading tables',
    'Balcafe Bal Cafe Arash West بال کافه ایرج آرش غربی'],
  [shandiz, [1.72, 10.08], [0.4, -6.4], 0.072,
    'Shandiz Jordan', 'رستوران شاندیز جردن', 2011, -7911, 'food',
    '24 Saba Boulevard · Shishlik under the chandeliers',
    'Shandiz Restaurant Shandiz Saba Shandeez شاندیز صبا شیشلیک'],
  [asia, [0.7, 19], [6.9, 5], 0.2,
    'Asia Passage · Saba', 'پاساژ آسیا، بلوار صبا', 2008, -7943, 'shop',
    'Across from Shandiz · A gallery of rugs and brassware',
    'Asia Shopping Center Asiya Pasazh Jordan پاساژ اسیا جردن'],
  [florist, [-1.47, 8.25], [0.45, -0.5], 0.061,
    'Hooshang Flower Shop', 'گل‌فروشی هوشنگ', 1864, -7997, 'shop',
    'Atefi corner · Cut flowers under a glass roof',
    'Houshang Flowers Jordan Gol Foroushi گل فروشی هوشنگ عاطفی جردن'],
  [danjeh, [0.6, 8.87], [-0.93, -1.67], 0.014,
    'Danjeh Pastry Café', 'کافه شیرینی دانژه', 1942, -8246, 'cafe',
    'Jordan near Tandis · Cakes, fruit tarts and a window seat',
    'Danjeh the pastry cafe Danje bakery شیرینی دانژه جردن تندیس'],
  [bime, [28.7, 53.6], [1.2, 1], 0.436,
    'Central Insurance Tower', 'برج بیمه مرکزی', 1939, -8437, 'tower',
    'Maryam Street · The ribbed dome and lantern above Jordan',
    'Bimeh Markazi Tower Bime Tower Borj Bime Iran بیمه مرکزی جمهوری اسلامی ایران برج بیمه مریم جردن'],
  [meshki, [52, 47.8], [1, 1.5], 0.473,
    'Jordan Black Tower', 'برج مشکی جردن', 2015, -8837, 'tower',
    'Taheri Street · Dark glass and the clock in the entrance hall',
    'Meshki Tower Borj Meshki Black Tower Africa خیابان آفریقا طاهری برج مشکی'],
];
export const places = visits.map(row => row.slice(4));
export function view([x, z]) {
  const visit = visits.find(row => row[6] === x && row[7] === z);
  if (!visit) return;
  const [site, eye, aim, pitch] = visit, p = site.world(...eye), q = site.world(...aim);
  return { p, heading: Math.atan2(q[0] - p[0], p[1] - q[1]), pitch };
}

// Vertex average and vertex count of each street-packet footprint. Arash
// has two mapped front bays and two imagery fragments to their rear.
const shells = [
  [1876, -7866.143, 7], [1867.143, -7847.714, 7], [1887.5, -7868, 8], [1884, -7845.167, 6],
  [2002.571, -7905.571, 7], [1993.75, -7948, 4], [2015.333, -7945.333, 6],
  [1941.75, -8439.5, 4], [2016.5, -8838.833, 6],
];
export function lot(x, z, points) {
  return shells.some(([a, b, count]) => Math.abs(x - a) < 0.02 && Math.abs(z - b) < 0.02 &&
    (!points || points.length === count));
}

// Full dimensions, with a small walking clearance. Furniture and the door
// gaps are also used by the renderer. The carpet shop has an offset door.
function solid(site, u, v, w, d) {
  site.obstacles.push([u, v, w / 2 + 0.16, d / 2 + 0.16]);
}
function room(site, door, gap) {
  const { w, d } = site;
  site.door = door;
  site.gap = gap;
  solid(site, 0, -d, w * 2, 0.55);
  for (const side of [-1, 1]) {
    solid(site, side * w, 0, 0.43, 2 * d);
    solid(site, (door + side * (w + gap)) / 2, d, w - gap - side * door, 0.45);
  }
}
room(shandiz, 0, 3.1);
room(asia, 7.5, 2);
room(florist, 0, 2.2);
room(danjeh, 0, 1.85);
room(bime, 0, 3);
room(meshki, 0, 2.8);

// At Arash there is a cut-off corner door, and free passage between
// the shop and café through the opening in the middle of the book wall.
solid(arash, 0, -9.2, 39.4, 0.45);
solid(arash, -19.7, 0, 0.46, 18.4);
solid(arash, 19.7, -2.3, 0.46, 13.8);
solid(arash, -16.38, 9.2, 6.64, 0.58);
solid(arash, 3.1, 9.2, 24.08, 0.58);
for (const [u, v] of [[15.1, 9.2], [19.7, 4.6]]) solid(arash, u, v, 1.24, 1.24);
for (const s of [-1, 1]) solid(arash, -2.3, 5.36 * s, 0.82, 7.56);
solid(arash, -11, -7, 16.8, 4.02);
export const coffeeTables = [[-16.25, -2.2], [-16.25, 2], [-16.25, 6.3],
  [-6.6, -2.2], [-6.6, 2], [-6.6, 6.3]];
for (const p of coffeeTables) solid(arash, ...p, 2.45, 1.04);
export const denim = [[2.3, -2], [8, -2], [13.7, -2], [3.5, 3.4], [10, 3.4]];
for (const p of denim) solid(arash, ...p, 2.48, 1.36);
solid(arash, 8.6, -8.42, 21, 1.25);
solid(arash, 7, 7.94, 16.35, 1.52);
solid(arash, 18.5, -2.3, 1.86, 13.25);
solid(arash, 19.38, 10.9, 0.33, 0.33);

export const banquets = [[0, -0.5, 12], [-9.9, -3, 7.2], [9.9, -3, 7.2],
  [-9.9, 5.1, 4.8], [9.9, 5.1, 4.8]];
for (const [x, z, l] of banquets) solid(shandiz, x, z, 3.18, l);
for (const s of [-1, 1]) {
  solid(shandiz, s * 4.35, 11.8, 1.52, 1.52);
  solid(shandiz, s * 13.4, 0, 1, 21);
  solid(florist, s * 4.78, 4.95, 4.85, 3.32);
  solid(florist, s * 6.8, -1.4, 1.26, 7.62);
  solid(florist, s * 3.58, -0.72, 1.74, 1.74);
  solid(danjeh, s * 6.43, 3.24, 2.38, 1.1);
  solid(danjeh, s * 3.29, 6.47, 0.93, 0.93);
}
solid(florist, 0, -4.5, 14.45, 1.97);
solid(danjeh, 0, -3.69, 17.45, 4.15);
solid(asia, 0, -5.15, 37.5, 1.55);
export const rugTables = [-14.6, -8.2, -1.8];
for (const u of rugTables) solid(asia, u, 0, 3.94, 1.95);
solid(asia, 14, 0, 5.4, 1.68);
solid(asia, -6.45, 5, 23.8, 1.65);
solid(asia, 14, 5, 8.8, 1.65);
for (const site of [bime, meshki]) {
  solid(site, 0, -3.2, 2 * site.w, 2 * (site.d - 3.2));
  for (const s of [-1, 1]) solid(site, s * 7.25, site.d - 3.2, 0.98, 0.98);
}
const parcels = Object.values(sites);
export function blocked(x, z, drive = false) {
  if (x < bounds[0] || z < bounds[1] || x > bounds[2] || z > bounds[3]) return false;
  for (const site of parcels) {
    const dx = x - site.x, dz = z - site.z;
    if (Math.abs(dx) > 27 || Math.abs(dz) > 27) continue;
    const u = dx * site.c + dz * site.s, v = dz * site.c - dx * site.s;
    if (Math.abs(u) > site.w + 0.83 || v < -site.d - 0.5 || v > site.d + site.apron) continue;
    if (drive) return true;
    for (const [a, b, w, d] of site.obstacles)
      if (Math.abs(u - a) < w && Math.abs(v - b) < d) return true;
  }
  return false;
}
