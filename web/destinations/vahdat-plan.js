// Same axes as the cultural pack's Vahdat court: u towards Shahriyar
// (roughly north), v towards Hafez (roughly east). All distances in metres.
export const bounds = [928, -49, 1146, 124];
export const ox = 1002, oz = 51;
export const c = Math.cos(-82 * Math.PI / 180), s = Math.sin(-82 * Math.PI / 180);
export const world = (u, v) => [ox + c * u - s * v, oz + s * u + c * v];

export const places = [
  ['Farhang Hall', 'تالار فرهنگ', 1118, 93, 'theater',
    'Hafez Street · Walk the stalls to the grand piano and chamber stage',
    'Talar Farhang concert theatre تالار فرهنگ حافظ'],
  ['Shahriyar Arts Walk', 'پیاده‌راه استاد شهریار', 1014, -18, 'street',
    'Festival posters, lights and piano paving on the way to Vahdat Hall',
    'Shahriar pedestrian street Roudaki Arts District پهنه فرهنگی هنری رودکی گذر شهریار'],
  ['Roudaki Foundation', 'بنیاد فرهنگی هنری رودکی', 942, 25, 'landmark',
    'Khark side · See a tar, santur and kamancheh in the instrument gallery',
    'Rudaki Roodaki Cultural and Artistic Foundation سازهای ایرانی'],
  ['Vahdat Sculpture Court', 'حیاط مجسمه‌های وحدت', 1057, 65, 'view',
    'Between the fountains · Outdoor sculpture and the illuminated opera façade',
    'Tehran Sculpture Biennial Roudaki garden دوسالانه مجسمه سازی تهران'],
];

const views = [
  [-15.8, 119, -34, 119, .108],
  [69.9, -23, 69.5, 6, .068],
  [46.5, -49.4, 29, -52, .157],
  [-10.8, 68, 3.8, 40, .106],
];
export function view([x, z]) {
  const i = places.findIndex(p => p[2] === x && p[3] === z);
  if (i < 0) return;
  const [u, v, a, b, pitch] = views[i], p = world(u, v), t = world(a, b);
  return { p, heading: Math.atan2(t[0] - p[0], p[1] - t[1]), pitch };
}

// Just the four-corner mapped extrusion on Hafez; leave its western
// neighbour, both cultural-plan halls and all the Khark plots in place.
export function lot(x, z, points) {
  return x === 1117 && z === 88 && (!points || (points.length === 4 &&
    points.some(([a, b]) => a === 1121 && b === 114)));
}

const solids = [];
function rect(u, v, w, d) {
  solids.push([u, v, w / 2, d / 2]);
}
export const seating = [-26, -15.5];
// Stage, walls, entrance, and four seating banks with cross aisle.
rect(-37.9, 119, 14.2, 15);
for (const k of [-1, 1]) {
  rect(-13.4, 119 + k * 7.34, 34.8, .94);
  rect(3.69, 119 + k * 4.85, .62, 5.3);
  for (const z of seating) rect(z + 3.78, 119 + k * 3.58, 8.29, 4.28);
}
// Foundation: open gallery between two wings, exhibits against the back.
rect(12, -52, 12, 24);
rect(18.58, -52, 1.16, 11.6);
for (const k of [-1, 1]) rect(24, -52 + 9 * k, 12, 6);

// Projecting fins on the north return and trim beyond the old wall line.
for (let i = 0; i < 10; i++) rect(36.07, 20.39 - i * 4.45, 1.18, .71);
rect(35.66, 23.21, .37, 5.47);
for (const k of [-1, 1]) {
  rect(17 + k * 17.98, 26.24, 1.02, .52);
  rect(-18.5 + k * 3.77, 21.215, .62, .35);
}

// Sculptures, then the edges of the pedestrian street. Keep the two
// mapped footways and the cross paths at v = -30 and 35 unobstructed.
rect(-6.5, 56, 4.5, 4.5);
rect(-7, 41, 2.2, 2.2);
rect(-4.9, 67, 2, 2);
export const spans = [-49, -19, -4, 11, 19.5, 43, 58, 73, 88, 103];
export const halfSpan = 8.4;
export const trees = [
  [35, -63], [35, -41], [40, -59], [42, -38], [49, -46],
  [39, 43], [39, 58], [40, 73], [41, 88], [40, 103],
  [7, 67], [27, 67], [25, 82], [15, 81], [-11, 75], [-12, 34.4],
  [18, 110], [18, 127], [9, 110], [9, 127],
];
export const benches = [[38, -40], [39, 51], [39, 66], [39, 81], [39, 96], [14, 110]];
for (let i = 0; i < spans.length; i++) {
  const v = spans[i];
  for (const k of [-1, 1]) {
    const u = 69.5 + k * halfSpan;
    rect(u, v, .54, .54);
    if (i % 2 === (k + 1) / 2) {
      rect(u, v + 2.5, 1.8, 1.8);
      trees.push([u, v + 6]);
    } else {
      benches.push([u, v + 3]);
    }
  }
}
for (const [u, v] of trees) rect(u, v, 1.32, 1.32);
for (const [u, v] of benches) rect(u, v, .7, 2.05);

export function blocked(x, z, drive) {
  if (x < bounds[0] || z < bounds[1] || x > bounds[2] || z > bounds[3]) return false;
  const u = c * (x - ox) + s * (z - oz), v = c * (z - oz) - s * (x - ox);
  if (drive && (
    (u > 60 && u < 74 && v > -67 && v < 114) ||
    (u > -45 && u < 5 && v > 111 && v < 127) ||
    (u > 5 && u < 32 && v > -65 && v < -39) ||
    (u > -28 && u < 37 && v > 20 && v < 76)
  )) return true;
  const pad = drive ? .73 : .18;
  for (const [a, b, w, d] of solids)
    if (Math.abs(u - a) < w + pad && Math.abs(v - b) < d + pad) return true;
  return false;
}
