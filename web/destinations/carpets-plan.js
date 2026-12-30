// Local metres from the end of the park path, facing south. The historic
// 'loom' site still owns the entire closed block to our west (u < -11).
export const origin = [-824, -1529];
export const bounds = [-892, -1555, -804, -1486];
export const places = [
  ['Carpet Museum of Iran', 'موزه فرش ایران', -862, -1538, 'museum',
    'Laleh Park · follow the loom façade to the open doors on the right',
    'Muzeh Farsh Iran Museum of Carpets Kargar Fatemi موزهٔ فرش ایران پارک لاله'],
  ['Persian Carpet Gallery', 'تالار فرش دستباف ایران', -824, -1541, 'museum',
    'Kashan medallion, Herati leaves and the dome of Isfahan',
    'Carpet Museum toranj mahi Kashan Tabriz قالی کاشان لچک ترنج اصفهان تبریز'],
  ['Four Gardens Carpet', 'قالی چهارباغ', -818, -1545, 'museum',
    'Walk around the garden carpet · trace the waterways between cypresses',
    'Carpet Museum Chahar Bagh Chaharbagh Persian garden فرش باغی چهار باغ'],
  ['Carpet Weaving Studio', 'کارگاه قالی‌بافی', -832, -1545, 'museum',
    'Upright loom · follow a row of knots from the paper pattern to the wool',
    'Carpet Museum dar ghali rug weaving dye yarn دار قالی تار و پود رنگرزی قالیبافی'],
];

const views = [
  [-837.5, -1500.8, -834, -1525, 0.146],
  [-824, -1533.25, -824, -1541.45, 0.166],
  [-823.18, -1543.58, -818.2, -1545.3, -0.214],
  [-827.2, -1543.85, -832.2, -1545.62, 0.097],
];
export function view([x, z]) {
  const i = places.findIndex(p => x === p[2] && z === p[3]);
  if (i < 0) return;
  const [u, v, tx, tz, pitch] = views[i];
  return { p: [u, v], heading: Math.atan2(tx - u, v - tz), pitch };
}

// The sole mapped museum footprint is already suppressed by sites.js.
export function lot() { return false; }

// x, z, clockwise turn (+z is the viewing side), width, carpet index.
export const screens = [
  [0, -12.8, 0, 5.2, 0],
  [-4.3, -11.99, -0.44, 3.77, 1],
  [4.3, -11.99, 0.44, 3.77, 2],
  [-6.6, -6.73, -Math.PI / 2, 4.38, 3],
  [6.6, -6.73, Math.PI / 2, 4.38, 4],
];
export const beds = [ // bushy planters, outside the two mapped paths
  [-54, 15, 5.4, 1.65], [-28.8, 18.9, 6, 1.9],
  [-21.2, 25.8, 2.4, 4.8], [-4.5, 25.8, 2.4, 4.8],
  [-13.1, 13.6, 3.4, 1.55], [2.4, 12.7, 4.8, 1.55],
  [-8.35, 3.43, 3.2, 1.65], [8.35, 3.43, 3.2, 1.65],
];
export const banners = [[-46, 13.8], [-18.5, 17.4], [1.32, 15.28]];
export const seats = [[-49.3, 14.7], [-28.8, 20.25], [6.5, 12.7]];
export const lamps = [[-41.3, 35], [-34.7, 35], [-41.3, 24.7], [-34.7, 24.7],
  [-20.95, 21.75], [-4.75, 21.75], [-6.2, 4], [6.2, 4]];

const solids = [
  [-38.2, 7.81, 54.3, 3.08], // low plinth directly under the existing angled fins
  [-10.85, -11, 0.3, 18], [10.85, -11, 0.3, 18], [0, -19.85, 22, 0.3],
  [-6.5, -2, 9.0, 0.38], [6.5, -2, 9.0, 0.38],
  [-4.47, -3.4, 2.92, 0.88], [4.47, -3.4, 2.92, 0.88],
  [5.8, -16.3, 4.93, 3.36], // Chahar Bagh floor case
  [-8.24, -16, 1.22, 3.75], [-7.05, -16, 0.5, 2.6], // loom & seat
  [-6.3, -19.19, 5.45, 0.94], // skein rack
  [5.77, -19.41, 4.35, 0.55], [0, -19.41, 4.35, 0.55],
  [10.41, -15.68, 0.55, 4.35],
  [-10.41, -7, 0.55, 4.35], [10.41, -7, 0.55, 4.35],
  [-9.67, 1.45, 0.58, 0.58], // flag
  ...beds,
  ...seats.map(([x, z]) => [x, z, 2.38, 0.61]),
  ...banners.map(([x, z]) => [x, z, 1.72, 0.52]),
  ...lamps.map(([x, z]) => [x, z, 0.27, 0.27]),
];
export const ribs = [-10.8, -6.48, -2.16, 2.16, 6.48, 10.8];
for (const x of ribs) solids.push([x, -0.27, 0.36, 0.95]);
for (const [x, z, a, w] of screens) solids.push([x, z, w, 1.04, a]);
const boxes = solids.map(([x, z, w, d, a = 0]) =>
  ({ x, z, w: w / 2 + 0.14, d: d / 2 + 0.14, c: Math.cos(a), s: Math.sin(a) }));

export function blocked(x, z, drive = false) {
  if (x < bounds[0] || x > bounds[2] || z < bounds[1] || z > bounds[3]) return false;
  const u = x - origin[0], v = z - origin[1];
  if (drive && ((u > -11.6 && u < 11.6 && v > -20.6 && v < 8) ||
      (u > -66 && u < 11.6 && v >= 7 && v < 30))) return true;
  for (const q of boxes) {
    const dx = u - q.x, dz = v - q.z;
    if (Math.abs(dx * q.c + dz * q.s) < q.w && Math.abs(dz * q.c - dx * q.s) < q.d)
      return true;
  }
  return false;
}
