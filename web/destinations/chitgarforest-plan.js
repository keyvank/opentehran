// Local frames: west clearing, Ariasb's long stable wall, the mountain loop,
// the hire spur, the refreshment stand and the speed circuit at Kuhak.
export const bounds = [-17345, -3960, -14525, -2658];
const { cos, sin, abs } = Math;
function site(x, z, angle, reach, perimeter, solids, lights) {
  return { x, z, angle, c: cos(angle), s: sin(angle), reach, perimeter, solids, lights };
}
export const world = (g, x, z) => [g.x + g.c * x - g.s * z, g.z + g.s * x + g.c * z];

export const shelters = [[-5, -5], [10, -16], [-22, 6]];
export const grills = [[-10, -2.5], [14, -12], [-17, 8]];
export const picnic = site(-17236, -3882, 0, 100,
  [[-91,-16],[-50,-50],[-22,-58],[13,-54],[36,-46],[32,-14],[50,12],[53,25],
    [14,38],[10,56],[-12,72],[-52,38]],
  [[3.5, 1, 2.85, 0.32], [-8, 8, 1.15, 0.43], [7, -5, 1.15, 0.43], [-3,18,0.12,0.12]],
  [[-5, 4], [6.8, 2.8], [-15, -12], [-15, 3], [3, -15], [-4, 22], [-6, -29], [8, 40]]);
for (const [x, z] of shelters) {
  picnic.solids.push([x, z, 1.17, 1.1]);
  for (let i = 0; i < 6; i++)
    picnic.solids.push([x + 2.7 * cos(i * Math.PI / 3), z + 2.7 * sin(i * Math.PI / 3), 0.22, 0.22]);
}
for (const [x, z] of grills) picnic.solids.push([x, z, 0.77, 0.48]);

export const arena = site(-16404, -3743, Math.atan2(-21, 74), 50,
  [[-35,-17],[37,-17],[37,18],[-35,18]],
  [[0, -13, 30.15, 0.2], [0, 13, 30.15, 0.2], [-30, 0, 0.2, 13],
    [30, -7.5, 0.2, 5.5], [30, 7.5, 0.2, 5.5], [6, 10.1, 1.55, 0.52],
    [-10, -1.5, 2.33, 0.36], [8, 1, 2.33, 0.36], [-17, 15, 1.2, 0.42]],
  [[-29, 13.6], [28, 13.6], [27,-13.6], [-27,-13.6]]);

export const mountain = site(-15300, -2800, 0, 150,
  [[-54,29],[54,-110],[91,-109],[129,-92],[131,66],[81,121],[-39,109],[-58,83]],
  [[13, 23, 1.15, 0.43], [29, 30, 2.8, 0.23]], [[11, 25], [42, 48], [76, 80], [-37, 83], [73, -73]]);
export const hire = site(-14757, -2897, Math.atan2(41, 66), 65,
  [[-45,-7],[-25,-30],[35,-37],[43,8],[-46,8]],
  [[0,0,3.8,2], [-7,3,2.7,1.22], [7,3,2.7,1.22], [10, -1, 1.12, 0.4],
    [-4.7, 0, 0.35, 0.35]], [[-10.4, 5], [10.4, 5], [14, -10], [-12, -9]]);
export const snacks = site(-14673, -2754, -Math.atan2(32, -8), 35,
  [[-12,-6],[24,-9],[29,10],[-15,12]],
  [[0,0,3.16,1.87], [-6.6,4,1.57,1.12], [6.6,4,1.57,1.12], [11,0,1.57,1.12]],
  [[-9, 6.3], [9, 6.3]]);
export const speed = site(-14600, -2800, 0, 150,
  [[-62,-113],[-23,-131],[10,-126],[31,-97],[40,-92],[56,-77],[59,-65],[35,28],[15,114],
    [-18,119],[-42,95],[-57,20]],
  [[-35,-18,1.15,0.43]], [[-34, -28], [-33, 2], [-29, 56], [-26, 107], [4, 82],
    [4, 21], [10,-6], [38, -67], [16,-92], [-3,-33], [-26,-88], [-54, -59]]);
export const courses = [[mountain, 29, 34, 1.466, 2.12], [speed, -26.08, -24, Math.PI + 0.12, 2.6]];
for (const [g, x, z, a, r] of courses)
  for (const k of [-r, r]) g.solids.push([x + cos(a) * k, z + sin(a) * k, 0.22, 0.22]);

export const sites = [picnic, arena, mountain, hire, snacks, speed];
// Preserve the original featured pin at the actual forest centroid.
const stops = [
  ['Chitgar Park', 'بوستان جنگلی چیتگر', 'park', [0,0], [2.4,11.3], [-0.5,-1], -0.005,
    'West forest · Tea and picnic shelters under the pines',
    'Chitgar Forest Park Jangali پارک چیتگر پارک جنگلی چیتگر آلاچیق پیک نیک'],
  ['Ariasb Riding Club', 'باشگاه سوارکاری آریاسب چیتگر', 'stadium', [0,0], [12.4,17.4], [8,7.3], -0.055,
    'Chitgar · Rail-side view of the horses and practice jumps', 'Ariasp Chitgar equestrian آریا اسب اسب سواری'],
  ['Chitgar Mountain Bike Trail', 'پیست کوهستان چیتگر', 'park', [29,34], [17,30], [30,35], 0.025,
    'East forest · The twisting dirt circuit above Golestan', 'MTB Chitgar دوچرخه سواری کوهستان'],
  ['Chitgar Forest Bike Hire', 'ایستگاه کرایه دوچرخه چیتگر', 'park', [0,0], [4.1,10.3], [0,1.2], 0.025,
    'East forest · Rental racks and repair bench', 'Chitgar Park bicycle rental اجاره دوچرخه چیتگر'],
  ['Chitgar Trail Buffet', 'بوفه مسیر دوچرخه‌سواری چیتگر', 'food', [0,0], [-3.6,10.3], [0,1], 0.094,
    'Tea, fruit and parasols beside the cycling paths', 'Chitgar forest snack stand بوفه تغذیه'],
  ['Chitgar Forest Speed Circuit', 'پیست سرعت بوستان جنگلی چیتگر', 'stadium',
    [-26,-24], [-31,-35], [-25,-18], -0.02,
    'Kuhak edge · Follow the riders through the hairpins', 'Chitgar Park racing bikes پیست دوچرخه سواری سرعت'],
];
export const places = stops.map(([en, fa, kind, pin, , , , caption, aliases], i) =>
  [en, fa, ...world(sites[i], ...pin), kind, caption, aliases]);

export function view([x, z]) {
  const i = places.findIndex(p => x === p[2] && z === p[3]);
  if (i < 0) return;
  const [, , , , [u,v], [a,b], pitch] = stops[i], g = sites[i];
  return { p: world(g, u, v), heading: g.angle + Math.atan2(a - u, v - b), pitch };
}

// All six sites fit between packet footprints.
export function lot() { return false; }

export function inside(g, u, v) {
  let state = false, prev = g.perimeter.at(-1);
  for (const p of g.perimeter) {
    if ((prev[1] > v) !== (p[1] > v) && u < p[0] +
        (prev[0] - p[0]) * (v - p[1]) / (prev[1] - p[1])) state = !state;
    prev = p;
  }
  return state;
}

export function blocked(x, z, drive) {
  if (x < bounds[0] || z < bounds[1] || x > bounds[2] || z > bounds[3]) return false;
  for (const g of sites) {
    const dx = x - g.x, dz = z - g.z;
    if (abs(dx) > g.reach || abs(dz) > g.reach) continue;
    const u = g.c * dx + g.s * dz, v = g.c * dz - g.s * dx;
    if (drive && inside(g, u, v)) return true;
    for (const r of g.solids) if (abs(u - r[0]) < r[2] && abs(v - r[1]) < r[3]) return true;
    for (const p of g.lights) if ((u - p[0]) ** 2 + (v - p[1]) ** 2 < 0.045) return true;
  }
  return false;
}
