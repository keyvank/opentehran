// The front of the villa faces the garden. +u runs along Marjan, +v out
// through the portico. The origin is the existing Tehran Music Museum POI.
export const X = 2579, Z = -11155, angle = 0.35;
const c = Math.cos(angle), s = Math.sin(angle);
export const world = (u, v) => [X + c * u - s * v, Z + s * u + c * v];
export const bounds = [2545, -11180, 2609, -11115];

export const places = [];
const views = [];
function stop(en, fa, kind, subtitle, aliases, u, v, tx, tz, pitch, pin = [u, v]) {
  const [x, z] = world(...pin).map(Math.round);
  places.push([en, fa, x, z, kind, subtitle, aliases]);
  views.push({ p: world(u, v), heading: angle + Math.atan2(tx - u, v - tz), pitch });
}
stop('Tehran Music Museum', 'موزه موسیقی ایران', 'museum',
  'Tajrish · Walk between the stone musicians into the instrument galleries',
  'Music Museum of Iran Tehran Museum of Music Muzeye Musighi موزه موسیقی تهران تجریش مقصودبیک',
  -2.9, 22.55, 0.26, 6, 0.17, [0, 0]);
stop('Music Garden Fountain', 'آبنمای باغ موزه موسیقی', 'park',
  'Rose borders, a carved fountain and the garden gate on Marjan',
  'Music Museum garden Bagh Mouze باغ موسیقی', 3.12, 14.1, -0.46, 17.59, -0.087);
stop('Tar & Kamancheh Gallery', 'تالار تار و کمانچه', 'museum',
  'Compare the double bowls of the tar with the round body of a spike fiddle',
  'Music Museum of Iran Setar Oud Persian strings سه‌تار عود سازهای زهی', -7.18, 2.05, -7.95, -1, -0.098);
stop('Santur & Ney Gallery', 'تالار سنتور و نی', 'museum',
  'Paired mallets and rows of bridges, with reed flutes beyond',
  'Music Museum of Iran Santoor dulcimer ney flute سازهای بادی', 5.75, -0.18, 6.4, -2.62, -0.16);
stop('Daf & Tombak Rotunda', 'تالار دف و تنبک', 'museum',
  'A curved gallery of frame drums, goblet drums and paired kettledrums',
  'Music Museum of Iran tonbak naghāreh percussion ضرب نقاره سازهای کوبه‌ای', 10.03, -0.21, 14, 0, -0.112);
stop('Golshan Ebrahimi Sound Archive', 'آرشیو صوتی گلشن ابراهیمی', 'museum',
  'The red gramophone horn, shellac records and reel-to-reel machines',
  'Music Museum of Iran gramophone Golshan Ebrahimi گرامافون صفحه گرام نوار', -0.4, -11.65, 0, -14.52, -0.09);

export function view([x, z]) {
  const i = places.findIndex(p => p[2] === x && p[3] === z);
  if (i !== -1) return views[i];
}

// Just the six-point imagery extrusion over the rear wing, not the
// neighbouring roofs along Museum Street or the separate buildings east.
export function lot(x, z, points) {
  return x > X + 5 && x < X + 6 && z > Z - 8 && z < Z - 7 &&
    points?.length === 6 && points[0][0] === 2588 && points[0][1] === -11161;
}

// Perimeter in walking order; leave breaks at Museum Street and Marjan.
export const fence = [
  [-21.9, 3], [-20.94, 1.75], [-18.19, -1.85], [-6.6, -17],
  [15, -17], [15, -9.2], [25, -9.2], [25, 28.7],
  [2.4, 28.7], [-2.4, 28.7], [-21.9, 28.7], [-21.9, 3],
];
export const gates = [1, 8];
export const bay = [[12.8, 3.9], [15.65, 1.55], [15.65, -1.55], [12.8, -3.9]];
export const columns = [[1.46, 9.83], [3.92, 7.72]];
export const fountain = [0, 17.45];
export const benches = [[-11, 12.12], [11, 12.12], [-9, 24.44], [9, 24.44]];
export const lamps = [[-4.45, 12.1], [4.45, 12.1], [-4.45, 24.4], [4.45, 24.4],
  [-16.5, 12.1], [19.25, 12.1], [-16.5, 24.4], [19.25, 24.4]];
export const trees = [
  [-18.6, 6.7, 11], [-19.2, 17.5, 10], [-17, 26.3, 10],
  [21.4, -5.3, 10], [20.8, 4.7, 12], [21, 17.8, 11], [17.6, 26.4, 10],
  [-13.9, 20.45, 10], [13.8, 20.3, 11], [-5.7, 26.2, 7], [5.7, 26.1, 7],
  [-14, 9.6, 6.5], [14, 9.6, 6.5], [11, -12, 7],
];

// Full widths and depths. Rendering and collisions share the actual cases.
export const cabinets = [
  ['tar', -7.95, -1, 3.86, 1.52], ['santur', 6.4, -2.62, 2.92, 1.46],
  ['setar', -10.38, -6.31, 2.54, 0.96], ['fiddle', -7.75, -6.31, 2.54, 0.96],
  ['oud', -5.12, -6.31, 2.54, 0.96], ['ney', 5.18, -6.31, 2.66, 0.96],
  ['sorna', 7.96, -6.31, 2.66, 0.96], ['workshop', -8.1, 4.6, 4.9, 1.13],
  ['records', 0, -14.68, 1.16, 1.16], ['tape', -2.12, -14.65, 0.96, 0.84],
  ['tape', 2.12, -14.65, 0.96, 0.84],
];

const edges = [], boxes = [], circles = [];
function edge([x, z], [a, b], width = 0.36) {
  const dx = a - x, dz = b - z;
  edges.push([x, z, dx, dz, 1 / (dx * dx + dz * dz), (width / 2 + 0.25) ** 2]);
}
function box(x, z, w, d) { boxes.push([x, z, w / 2 + 0.24, d / 2 + 0.24]); }
function circle(x, z, r) { circles.push([x, z, (r + 0.23) ** 2]); }
for (let i = 0; i < fence.length - 1; i++) {
  if (!gates.includes(i)) edge(fence[i], fence[i + 1], 0.31);
  else for (const p of [fence[i], fence[i + 1]]) circle(...p, 0.38);
}
for (let i = 1; i < bay.length; i++) edge(bay[i - 1], bay[i]);
edge([-12.8, -7.25], [-12.8, 5.6]);
edge([-5.3, -16.25], [5.3, -16.25]);
for (const k of [-1, 1]) {
  edge([k * 1.83, 5.6], [k * 12.8, 5.6]);
  edge([12.8, k * 3.9], [12.8, k > 0 ? 5.6 : -7.25]);
  edge([k * 12.8, -7.25], [k * 2.15, -7.25]);
  edge([k * 5.3, -7.25], [k * 5.3, -16.25]);
  box(k * 10, 5.98, 4.6, 1);
  box(k * 2.7, 6.02, 1.3, 1.1);
  box(k * 4.56, -11.48, 0.81, 6.35);
  for (const [x, z] of columns) circle(k * x, z, 0.38);
  for (const z of [-6.46, -0.86, 4.68]) circle(k * 3, z, 0.42);
  for (const x of [6.8, 10.1]) circle(k * x, 9.4, 0.62);
  for (const z of [16.4, 20.45]) circle(k * 5.5, z, 0.52);
}
circle(...fountain, 1.42);
for (const [x, z] of lamps) circle(x, z, 0.22);
for (const [x, z] of trees) circle(x, z, 0.34);
for (const [x, z] of benches) box(x, z, 2.1, 0.67);
for (const [, x, z, w, d] of cabinets) box(x, z, w, d);

export function blocked(x, z, drive = false) {
  if (x < bounds[0] || z < bounds[1] || x > bounds[2] || z > bounds[3]) return false;
  const u = c * (x - X) + s * (z - Z), v = c * (z - Z) - s * (x - X);
  if (u < -22.6 || u > 25.7 || v < -17.7 || v > 29.4 || u + 0.765 * v < -20.48 ||
      (u > 15.7 && v < -9.9)) return false;
  if (drive) return true;
  for (const [a, b, w, d] of boxes)
    if (Math.abs(u - a) < w && Math.abs(v - b) < d) return true;
  for (const [a, b, r] of circles)
    if ((u - a) ** 2 + (v - b) ** 2 < r) return true;
  for (const [a, b, dx, dz, inv, r] of edges) {
    const t = Math.max(0, Math.min(1, ((u - a) * dx + (v - b) * dz) * inv));
    if ((u - a - t * dx) ** 2 + (v - b - t * dz) ** 2 < r) return true;
  }
  // The curved, stepped drum plinth follows the inside of the east bay.
  const r = (u - 10.12) ** 2 + v * v;
  return u > 10.53 && Math.abs(v) < 4.52 && r > 2.88 ** 2 && r < 4.69 ** 2;
}
