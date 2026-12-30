// Metres from a point on the south lawn. Positive yaw takes +X towards north,
// as in Three. The two gardens are on *different* sides of Shaghayegh.
export const X = -4300, Z = -10000;
export const bounds = [-4380, -10282, -4114, -9912];

// Guide pin, then the visitor's feet and point of interest on the walk.
const stops = [
  ["Tehran's Jurassic Park", 'بوستان ژوراسیک', 2, 1, 'park',
    'Saadat Abad · enter through the rock grotto',
    'Tehran Jurassic Park Tehran Dinosaur Park Behrood ژوراسیک پارک تهران پارک ژوراسیک بوستان دایناسورهای متحرک سعادت آباد بهرود',
    27, -79, 27, -65, 0.14],
  ['Tyrannosaurus Trail', 'مسیر تیرانوسور', 12, -43, 'view',
    'Moving jaws · look for the two-fingered hands', 'Tyrannosaurus rex T Rex تی رکس تیرانوسوروس',
    19, -53.1, 13.1, -43.5, -0.015],
  ['Dinosaur Hatchery', 'لانهٔ دایناسورها', 25, -16, 'fair',
    'Watch a hatchling peek out of its shell', 'Jurassic Park hatching egg تخم دایناسور',
    16, -20, 25, -16, 0.12],
  ['Long-Neck Grove', 'بیشهٔ گردن‌درازها', -4, -8, 'view',
    'The high browsing sauropod and its young', 'Brachiosaurus براکیوسوروس گردن دراز',
    6, 9, -1.6, -8, 0.196],
  ['Triceratops Family', 'خانوادهٔ تریسراتوپس', -20, 26, 'view',
    'Three horns · follow the tracks to the dig', 'Jurassic Park horned dinosaurs سه شاخ',
    -11, 34, -18.9, 26.6, -0.094],
  ['Dinosaur Fossil Dig', 'محوطهٔ کاوش فسیل دایناسورها', -21, 56, 'museum',
    'Sand bed · ribs, vertebrae and a tail', 'Jurassic Park paleontology فسیل دیرینه شناسی',
    -13, 63, -21, 56, -0.255],
  ['Spider Park', 'پارک حشرات', 96, -191, 'park',
    'North of Shaghayegh · the giant orb web', 'Insect Park Tehran Spider Park اسپایدر پارک پارک حشرات غول پیکر عنکبوت',
    91.3, -186, 82, -191, 0.067],
  ['Pollinator Walk', 'مسیر گرده‌افشان‌ها', 123, -229, 'view',
    'Spider Park · wings above the flower beds', 'Giant butterfly honey bee پروانه زنبور عسل اسپایدر پارک',
    121, -218, 124, -229, 0.15],
];

export const places = stops.map(([en, fa, x, z, ...p]) => [en, fa, x + X, z + Z, ...p.slice(0, 3)]);
export function view([x, z]) {
  const stop = stops.find(p => p[2] + X === x && p[3] + Z === z);
  if (!stop) return;
  const [u, v, a, b, pitch] = stop.slice(7);
  return { p: [u + X, v + Z], heading: Math.atan2(a - u, v - b), pitch };
}

// No mapped or infill building needs replacement here.
export const lot = () => false;

// Timber edged islands: centre, radii, yaw, and the angle round the edge
// of the bilingual field card. Shared by terrain dressing and collisions.
export const beds = {
  rex: [12, -43, 8.9, 4.45, 0.08, -1.81],
  nest: [25, -16, 3.8, 3.55, -1.8, 0.7],
  giant: [-4, -8, 12.5, 5.9, 0.28, 1.7],
  young: [-25, 4, 6.2, 3.3, 0.42, 0.71],
  horns: [-20, 26, 7.3, 5.2, -0.18, 1.42],
  plates: [-43, 49, 7.6, 4.55, 0.66, 0.95],
  dig: [-21, 56, 5.4, 3.45, -0.45, -0.95],
  mantis: [53, -159, 4.7, 2.85, 0.84, 0.95],
  web: [82, -191, 6.4, 3.6, 0.76, 0.93],
  beetle: [103, -209, 4.2, 3.1, 0.7, 1.12],
  wings: [123, -229, 6.7, 4.55, 0.5, 0.8],
  bee: [141, -237, 4.7, 3.65, 0.4, 1.7],
};

// Low, walkable links at the entrances. Avoid the water channel, the
// turning loop, the parking aisles and the traffic island between the sites.
const gardens = [
  [[4,-79],[50,-79],[54,-72],[11,69],[4,74],[-40,81],[-75,82],[-44,1]],
  [[32,-130],[152,-278],[171,-263],[185,-261],[186,-246],[105,-198],[60,-155]],
];
function contains(points, x, z) {
  let inside = false, prev = points.at(-1);
  for (const p of points) {
    if ((prev[1] > z) !== (p[1] > z) &&
      x < p[0] + (z - p[1]) * (prev[0] - p[0]) / (prev[1] - p[1])) inside = !inside;
    prev = p;
  }
  return inside;
}

export const benches = [
  [36,-53,-1.28], [0,-30,0.27], [28,-5,-1.36], [-24,16.3,2.9], [11.8,23,-1.38],
  [-36,33,0.47], [-51,61,2.7], [-32,68,2.9], [94,-201,0.66], [143,-226,-2.62],
];
export const lamps = [
  [19,-74], [35,-73], [30,-58], [9,-51], [26.4,-36], [7,-26], [18,-15],
  [12,-4], [20,10], [-12,2], [-18,-14], [-34,12], [-9,18], [-4,31],
  [-34,27], [-28,46], [-39,58], [-14,51], [-6,63], [7,49],
  [47,-151], [69,-174], [93,-194], [113,-205], [132,-218], [152,-235],
];
export const trees = [
  [10,-71,9], [15,-68,5.6], [14,-60,7.5], [45,-69,8], [46,-63,4.7],
  [40,-55,9], [1,-58,7.5], [-6,-54,5.4], [-13,-46,8.5], [-13,-40,4.8],
  [36,-43,10], [38,-38,5.8], [32,-28,8], [3,-32,7.7], [-3,-28,4.7],
  [-21,-27,9.3], [-26,-20,7.1], [-30,-17,4.4], [-17,-9,6.1], [-33,-8,8.4],
  [-10,-16,3.8], [2,-17,4.8], [31,-9,8], [23,-6,4.4], [23,1,6.2],
  [-39,4,7], [-44,8,4.7], [-46,16,8], [-15,6,5.8], [-33,9,4.8],
  [1,17,7.8], [19,18,8], [17,24,5.7], [9,35,7.2], [12,42,6.6],
  [-50,29,8], [-53,36,5], [-38,26,7.2], [-28,22,4.8], [-19,17,8],
  [-23,35,4.5], [-3,30,6.7], [-10,40,4.9], [-24,46,3.7], [-41,37,4.1],
  [-57,46,6.3], [-59,53,8.2], [-58,61,7], [-52,68,5.1], [-44,71,7.8],
  [-35,72,8], [-27,73,4.8], [-18,69,6.5], [-7,69,8.6], [1,64,5.8], [7,56,8.1],
  [44,-150,6.5], [58,-169,4.2], [90,-201,6.7], [101,-218,5.5],
  [114,-233,6.4], [113,-213,4.5], [133,-246,7.7], [148,-259,9.2], [161,-254,4.5],
];
const obstacles = [
  // Rock arch, ticket desk, refreshment counter, timber arbor supports.
  [22.2,-65,2.73,2.45], [31.8,-65,2.73,2.45], [38,-65,2.3,1.9],
  [0,48,4.2,2.3], [-3.75,41.5,0.24,0.24], [3.75,41.5,0.24,0.24],
  ...benches.map(([x,z,a]) => [x,z,1.04,0.35,a]),
  ...lamps.map(([x,z]) => [x,z,0.2,0.2]),
  ...trees.map(([x,z]) => [x,z,0.22,0.22]),
];
const barriers = [];
for (const [shapes, round] of [[Object.values(beds), true], [obstacles, false]]) {
  for (const [x, z, a, b, yaw = 0] of shapes)
    barriers.push([x, z, a + 0.13, b + 0.13, Math.cos(yaw), Math.sin(yaw), round]);
}
export function blocked(x, z, drive) {
  if (x < bounds[0] || z < bounds[1] || x > bounds[2] || z > bounds[3]) return false;
  x -= X;
  z -= Z;
  if (drive && contains(gardens[z < -100 ? 1 : 0], x, z)) return true;
  for (const [a, b, w, d, c, s, round] of barriers) {
    const u = x - a, v = z - b;
    if (Math.abs(u) > w + d || Math.abs(v) > w + d) continue;
    const l = (u * c - v * s) / w, r = (u * s + v * c) / d;
    if (round ? l * l + r * r < 1 : Math.abs(l) < 1 && Math.abs(r) < 1) return true;
  }
  return false;
}
