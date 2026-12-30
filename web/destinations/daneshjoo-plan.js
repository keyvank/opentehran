// World metres. The site in sites.js and the round mapped lot to its south
// are separate obstacles. Leave both, and the walk between them, in place.
export const bounds = [474, -122, 677, 23];
export const scroll = [552, -69, 0.5], tent = [578, -42, -0.22];

const stops = [
  ['Daneshjoo Park', 'بوستان دانشجو', 602, -84, 'park',
    'Enghelab entrance · Follow the tiled stream between the cypresses',
    'Daneshju Daneshjou Student Park Park-e Daneshjoo پارک دانشجو چهارراه ولیعصر',
    598.6, -118.6, -0.083],
  ['Shahnameh Street Stage', 'نقالی شاهنامه', ...scroll.slice(0, 2), 'theater',
    'City Theatre forecourt · The storyteller, Zāl and the Simorgh',
    'Naqqali Naghal Pardeh Khani Ferdowsi Simurgh تئاتر خیابانی زال و سیمرغ پرده خوانی',
    555.75, -62.1, 0.092],
  ['Kheimeh Shab Bazi', 'خیمه‌شب‌بازی', ...tent.slice(0, 2), 'theater',
    'Daneshjoo Park · String puppets and a tombak player under the striped tent',
    'Kheymeh Shabbazi Tehran puppet show نمایش عروسکی خیمه شب بازی تنبک',
    576.84, -36.8, 0.023],
  ['Daneshjoo Rain Curtain', 'پردهٔ آب بوستان دانشجو', 626.4, -43.5, 'view',
    'East pool · Walk between the fountain jets and a falling sheet of water',
    'Water curtain fountains آبنمای پارک دانشجو پرده آب',
    616.1, -35.6, 0.084],
  ['Daneshjoo Public Library', 'کتابخانه عمومی دانشجو', 611, 14, 'landmark',
    'South garden · Step inside to see the illustrated Shahnameh reading desk',
    'Daneshjou Library reading room کتابخانه دانشجو فردوسی',
    611.9, -1.2, 0.061],
];
export const places = stops.map(s => s.slice(0, 7));
export function view([x, z]) {
  for (const p of stops) if (p[2] === x && p[3] === z) {
    const [, , , , , , , u, v, pitch] = p;
    return { p: [u, v], heading: Math.atan2(x - u, v - z), pitch };
  }
}

export function lot() { return false; }

// Keep the mapped north-south footway beside, rather than in, the runnel.
// The interruptions in the channel are cross paths.
export const runs = [[-111, -97], [-94, -80], [-77, -60]];
export const boards = [[505, -74, 0.43], [542, -72.8, -0.58]];
export const seats = [
  [499, -64, 1.85], [534, -62, -1.96], [557, -49, 0.13], [582, -61.5, Math.PI],
  [586.2, -42, -1.57], [615.1, -48, 1.57], [640.4, -38, -1.57],
  [575, -23.8, 0], [594, -13, -1.57], [626, 2, -2.35], [648, -60, 3.14],
];
export const lamps = [
  [498, -71, 0], [535, -59.9, -1.6], [545, -54, -0.6], [563, -54, 2.1],
  [585, -54, -0.9], [586, -33, Math.PI], [615, -52.8, 0], [640, -33, 3],
  [641, -53, 2.6], [661, -59, -1.2], [572, -26, 2.3], [594, -6, -0.3],
  [601, 3, 0.6], [621, 4, 2.4], [634, -20, 2.3],
];
export const trees = [
  [485,-86], [488,-70], [484,-58], [496,-84], [492,-94], [484,-99],
  [560,-101], [565,-110], [557,-89], [565,-80], [569,-94], [570,-69],
  [578,-73], [579,-88], [577,-104], [574,-114], [562,-63], [549,-78],
  [549,-49], [554,-41], [562,-37], [561,-20], [560,-10], [574,-49],
  [584,-48], [574,-12], [584,-19], [589,-8], [588,6], [580,14],
  [568,10], [576,3], [591,15], [622,-24], [630,-18], [642,-24],
  [643,-46], [650,-37], [660,-48], [664,-26], [662,-14], [654,-7],
  [636,-5], [634,10], [648,14], [659,8], [625,15], [623,-5],
  [623,-63], [629,-73], [622,-85], [629,-95], [622,-107], [636,-112],
  [643,-103], [645,-90], [650,-72], [662,-63], [669,-78], [661,-98],
];
for (const s of [-1, 1]) {
  for (let i = 0; i < 8; i++) {
    const z = -112 + i * 7;
    trees.push([602 + s * 7.5, z, 'cypress'], [602 + s * (13 + i % 2), z + 1]);
    if (i % 2 === 0) lamps.push([602 + s * 6.8, z + 3, s > 0 ? Math.PI : 0]);
    else seats.push([602 + s * 6.8, z, -s * Math.PI / 2]);
  }
}

// Index oriented footprints once, including the two pairs of audience benches.
const bins = new Map();
const cell = (x, z) => Math.floor(x / 12) * 64 + Math.floor(z / 12);
function solid(x, z, w, d, angle = 0) {
  const c = Math.cos(angle), s = Math.sin(angle), r = w + d;
  const box = { x, z, w, d, c, s };
  for (let a = x - r; a <= x + r + 12; a += 12)
    for (let b = z - r; b <= z + r + 12; b += 12) {
      const k = cell(a, b);
      if (!bins.has(k)) bins.set(k, []);
      bins.get(k).push(box);
    }
}
for (const [x, z] of trees) solid(x, z, 0.32, 0.32);
for (const [x, z] of lamps) solid(x, z, 0.25, 0.25);
for (const [x, z, a] of seats) solid(x, z, 1.16, 0.48, a);
for (const [x, z, a] of boards) solid(x, z, 0.95, 0.39, a);
solid(596.2, -107, 1.05, 0.26, 2.82);
for (const [a, b] of runs) solid(602, (a + b) / 2, 0.96, (b - a) / 2 + 0.1);
solid(516.8, -67, 3.2, 3.3);
solid(602, -43, 9.2, 9.2);
solid(629.5, -43.5, 4.7, 9.7);
solid(639.9, -48.2, 1.23, 0.33, -1.57);
export const galleries = [
  [scroll, 3.92, 1.85, 2.8, 4.2],
  [tent, 2.79, 1.45, 2.35, 3.3],
];
for (const [[x, z, a], w, d, wing, row] of galleries) {
  solid(x, z, w, d, a);
  for (const s of [-1, 1]) {
    const u = s * wing, c = Math.cos(a), t = Math.sin(a);
    solid(x + c * u + t * row, z - t * u + c * row, 1.15, 0.67, a + Math.PI + s * 0.42);
  }
}
// North-facing library; keep both sides of the lectern accessible.
solid(611, 19.42, 8.12, 0.49);
solid(611, 16.4, 1.07, 0.65);
for (const s of [-1, 1]) {
  solid(611 + 7.55 * s, 14, 0.61, 5.72);
  solid(611 + 5.1 * s, 8.55, 3.04, 0.34);
  solid(611 + 3.95 * s, 14, 1.69, 1.56);
}
export function blocked(x, z, drive) {
  if (x < bounds[0] || z < bounds[1] || x > bounds[2] || z > bounds[3]) return false;
  if (drive && x > 478 && x < 668 && z > -117 && z < 20 &&
      (z < -46 || x > 554 || (x > 544 && z < 10))) return true;
  const boxes = bins.get(cell(x, z));
  if (boxes) for (const b of boxes) {
    const u = x - b.x, v = z - b.z;
    if (Math.abs(u * b.c - v * b.s) < b.w && Math.abs(v * b.c + u * b.s) < b.d) return true;
  }
  return false;
}
