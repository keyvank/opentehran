// The two Qajar façades face each other across the hillside. Angles here
// measure the bearing of the local x axis from east towards the south.
export const bounds = [6418, -12438, 6706, -12225];
export const pavilion = [6546, -12410, 0.19];
export const palace = [6524.5, -12255.5, 0.21];
export const gallery = [6503.25, -12302.25, 0.205];
export const museum = [6471, -12246, 0.14];
export const library = [6682, -12400, 0.18];
export const forecourt = [6626, -12397, 0];

export function world([x, z, angle], u, v) {
  const c = Math.cos(angle), s = Math.sin(angle);
  return [x + u * c - v * s, z + u * s + v * c];
}

// Keep the mapped search positions, including those inside walls. Only
// the guide camera is displaced to the path or the public gallery.
export const places = [
  ['Ahmad Shahi Pavilion', 'کوشک احمدشاهی', 6545, -12404, 'landmark',
    'Niavaran · Brick bays, a wraparound veranda and the marble pool',
    'Ahmad Shah Palace Koushk Ahmadshahi کوشک احمد شاهی نیاوران'],
  ['Sahebqaraniyeh Palace', 'کاخ صاحبقرانیه', 6529, -12255, 'landmark',
    'Niavaran · The Qajar court and vaulted howz khaneh',
    'Sahebgharaniyeh Sahebqraniyeh Sahebgharanieh Sahibqaranieh حوضخانه صاحبقرانیه'],
  ['Jahan Nama Museum', 'موزه جهان‌نما', 6470, -12249, 'museum',
    'Niavaran · Ceramics under a painted flower and bird ceiling',
    'Jahannama Jahan Nama Art Museum موزه جهان نما نیاوران'],
  ['Jahan Nama Gallery', 'نگارخانه جهان‌نما', 6503, -12297, 'museum',
    'Niavaran · A walk through the west wing art arcade',
    'Jahannama Gallery Negarkhaneh نگارخانه جهان نما نیاوران'],
  ['Niavaran Royal Library', 'موزه کتابخانه سلطنتی نیاوران', 6684, -12398, 'museum',
    'Niavaran · The private library’s glass chandelier and reading room',
    'Farah Pahlavi Private Library کتابخانه اختصاصی کاخ نیاوران'],
  ['Niavaran Palace Gardens', 'باغ کاخ نیاوران', 6565, -12378, 'park',
    'Niavaran · Plane tree walk and the garden fountain',
    'Niyāvarān Museum Niavaran Complex مجموعه فرهنگی تاریخی کاخ نیاوران'],
];

const approaches = [
  [pavilion, -1.2, 30.8, 0, 6, 0.206],
  [palace, 1.4, -44, 0, -10.6, 0.012],
  [museum, -1.2, -6.6, 0.55, 1.6, 0.15],
  [gallery, 2.5, 12.6, -1.4, 3.6, 0.19],
  [library, 1.6, 7.5, -0.5, -2.6, 0.224],
  [pavilion, 24.5, 51, 24.5, 28, 0.089],
];
export function view([x, z]) {
  const i = places.findIndex(p => p[2] === x && p[3] === z);
  if (i < 0) return;
  const [site, u, v, a, b, pitch] = approaches[i];
  return { p: world(site, u, v), heading: site[2] + Math.atan2(a - u, v - b), pitch };
}

// Vertex means of just the five replaced shells in the street packets.
const shells = [
  [6546.33, -12404.75, 12], [6530.12, -12254.92, 25], [6471.6, -12247.8, 5],
  [6503.25, -12302.25, 4], [6682, -12400, 4],
];
export function lot(x, z, points) {
  if (x < 6460 || x > 6690 || z < -12410 || z > -12240) return false;
  return shells.some(([u, v, n]) =>
    Math.abs(x - u) < 0.05 && Math.abs(z - v) < 0.05 && points.length === n);
}

// The same low plinths, trees and path furniture are used by the renderer.
export const urns = [[0, 1.5, 1], [-5.6, -1.8, 0.8], [5.6, -1.8, 0.8],
  [-6, 4.9, 0.86], [6, 4.9, 0.86]];
export const exhibits = [-18, -6, 6, 18];
export const channels = [36, 41, 46, 51, 56, 61, 66, 71];
export const jets = [-34, -30.4, -26.8];
export const benches = [
  [pavilion, -11.9, 22, -1.57], [pavilion, 11.9, 22, 1.57],
  [palace, -18.4, -31, -1.57], [palace, 18.4, -31, 1.57],
  [forecourt, -19, 38, -1.57], [forecourt, 19, 38, 1.57],
];
export const lamps = [], trees = [];
for (const s of [-1, 1]) {
  for (const z of [14.3, 27.5, 46, 64]) lamps.push([pavilion, 8.1 * s, z]);
  for (const z of [17, 26, 38, 50, 62, 74]) lamps.push([pavilion, 24.5 + 6.35 * s, z]);
  for (const z of [43, 55, 67]) benches.push([pavilion, 24.5 + 6.7 * s, z, s * 1.57]);
  for (const z of [2, 13, 30, 41, 53, 65, 75])
    trees.push([pavilion, 14 * s, z, 14 + (z % 4)]);
  for (const z of [8, 22, 35, 46, 57, 68])
    trees.push([pavilion, 24.5 + 8.4 * s, z, 16 + (z % 5)]);
  for (const z of [13, 30, 40, 53, 63, 74])
    trees.push([pavilion, 24.5 + 7.9 * s, z, 6 + (z % 3), 'cypress']);
  for (const z of [-19, -40]) lamps.push([palace, s * 14, z]);
  for (const z of [-20, -34, -49, -63]) trees.push([palace, s * 21, z, 14 + z % 4]);
  for (const z of [-54, -68]) lamps.push([palace, s * 11, z]);
  for (const z of [29, 46]) lamps.push([forecourt, s * 15, z]);
  for (const z of [29, 43, 57]) trees.push([forecourt, s * 22, z, 12, 'cedar']);
}
for (const x of [-36, -26, -16, -6, 6, 16, 29, 40]) trees.push([pavilion, x, -12.8, 15]);
for (const z of [3, 17, 28, 48, 62, 72]) {
  trees.push([pavilion, -30, z, 18], [pavilion, -39, z + 4, 14], [pavilion, 40, z, 15]);
}
for (const x of [-38, -23, 22, 38]) trees.push([palace, x, -86, 13]);
for (const z of [-28, -12, 4, 21]) trees.push([gallery, -15.1, z, 16]);
for (const x of [-14, 14]) trees.push([library, x, 20, 13]);
for (const x of [-9, 9]) lamps.push([library, x, 15]);
for (const x of [-9, 9]) lamps.push([museum, x, -14]);

// Pre-index the smaller solids, rather than doing hundreds of rotations
// for each movement check. Half extents include a small walking clearance.
const bins = new Map();
function box(site, x, z, w, d = w, angle = 0, vehicles = false, chamfer = 0) {
  const [u, v] = world(site, x, z), a = site[2] + angle, r = w + d;
  const item = { u, v, w, d, vehicles, chamfer, c: Math.cos(a), s: Math.sin(a) };
  for (let i = (u - r) >> 5; i <= (u + r) >> 5; i++)
    for (let j = (v - r) >> 5; j <= (v + r) >> 5; j++) {
      const k = i * 2048 + j;
      if (!bins.has(k)) bins.set(k, []);
      bins.get(k).push(item);
    }
}
for (const [site, x, z, w, d] of [
  [pavilion, 0, 34, 45, 47], [palace, -9, -32, 54, 45],
  [library, 0, 6, 11, 17], [forecourt, 0, 40, 27, 16],
]) box(site, x, z, w, d, 0, true);

for (const s of [-1, 1]) {
  box(pavilion, s * 6.99, -2.25, 3.71, 8.18);
  box(pavilion, s * 6.99, 6.99, 3.71, 3.71, 0, false, 2.12);
  box(pavilion, s * 2.39, 5.06, 1.16, 0.31);
  box(pavilion, s * 1.75, 7.45, 0.38);
  box(pavilion, s * 2.92, -0.95, 0.6, 1.94);
  box(palace, s * 16.4, 0, 9.68, 9.21);
  box(palace, s * 29.6, 0, 5.13, 11.1);
  box(palace, s * 16, -9.93, 2.9, 0.95);
  box(palace, s * 6.92, -9.48, 0.54, 1.75);
  for (const z of [-6.5, -1.5, 3.5]) box(palace, s * 3.3, z, 0.52);
  box(museum, s * 11.75, 0, 0.48, 9.1);
  box(museum, s * 6.96, -8.75, 5.1, 0.44);
  box(gallery, 0, s * 25.65, 4.8, 0.44);
  box(library, s * 9.46, 0, 0.62, 10.4);
  box(library, s * 6.06, 10, 4.02, 0.39);
  box(library, s * 5.5, -1, 1.88, 2.7);
  box(library, s * 5.7, -7, 0.98);
  for (const z of channels) box(pavilion, 24.5 + s * 2.95, z, 0.9, 2.49);
}
box(pavilion, 0, -7.53, 3.64, 2.93);
box(pavilion, 0, 0, 1.17);
box(pavilion, 0, 22, 5.72, 2.94);
box(palace, 0, 8.55, 7.5, 2.6);
box(palace, 0, -10.45, 3.69, 0.55);
box(palace, 0, -1.5, 1.79);
box(palace, 35.1, -0.4, 1.8, 2.7);
for (const z of jets) box(palace, 0, z, 1.38, 1.62);
box(museum, 0, 8.71, 12.2, 0.5);
for (const [x, z, r] of urns) box(museum, x, z, r);
for (const z of exhibits) box(gallery, -1.9, z, 0.95);
for (const z of [-14, 14]) box(gallery, -4.46, z, 0.42, 12.08);
for (let i = -3; i <= 3; i++) box(gallery, 4.3, i * 8.5, 0.55);
box(library, 0, -9.72, 9.87, 0.77);
box(library, 0, -4.1, 1.23);
for (const [site, x, z, angle] of benches) box(site, x, z, 1.17, 0.46, angle);
for (const [site, x, z] of lamps) box(site, x, z, 0.26);
for (const [site, x, z] of trees) box(site, x, z, 0.37);
const fountain = world(pavilion, 24.5, 28);
export function blocked(x, z, drive) {
  if (x < bounds[0] || z < bounds[1] || x > bounds[2] || z > bounds[3]) return false;
  if ((x - fountain[0]) ** 2 + (z - fountain[1]) ** 2 < 3.8 ** 2) return true;
  const items = bins.get((x >> 5) * 2048 + (z >> 5));
  if (!items) return false;
  for (const q of items) {
    if (q.vehicles && !drive) continue;
    const u = x - q.u, v = z - q.v;
    const a = Math.abs(u * q.c + v * q.s), b = Math.abs(v * q.c - u * q.s);
    if (a <= q.w && b <= q.d && (!q.chamfer || a + b < q.w + q.d - q.chamfer)) return true;
  }
  return false;
}
