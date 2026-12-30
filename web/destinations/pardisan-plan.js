// Frames use the Three.js Y rotation: +u to the right, +v out of the picture.
export const bounds = [-4520, -5430, -3150, -4430];
export const picnic = [-4415, -4950, 0];
export const field = [-3750, -5220, -Math.PI / 2];
export const mill = [-3405, -5318, 0];
export const fork = [-3724, -4830, 0];
export const stags = [-3778, -4497, 0];
export const halls = [[-3272.5, -5207, 0.488], [-3244.75, -5221.25, 0.501]];
export const cases = [-32, -12, 12, 32];
export const crossing = x => 1.65 - x * x * 0.018;

export function world([x, z, yaw], u, v) {
  const c = Math.cos(yaw), s = Math.sin(yaw);
  return [x + c * u + s * v, z - s * u + c * v];
}

// Keep the park pin and use the north forecourt for the combined museum.
// The last four fields are the camera frame, feet, aim and pitch.
const stops = [
  ['Pardisan Park', 'بوستان پردیسان', -4415, -4950, 'park',
    'West hillside · picnic rugs and woodland rope play', 'Pardisan Forest Park Pardisan Nature Park پارک جنگلی پردیسان پیک نیک',
    picnic, [1.5, 15], [0, -1], 0.114],
  ['Pardisan Biodiversity Museum', 'موزه تنوع زیستی پردیسان', -3279, -5214, 'museum',
    'Walk through the twin natural history and wildlife galleries', 'Pardisan Natural History Museum Wildlife Museum موزه حیات وحش پردیسان موزه تاریخ طبیعی',
    halls[0], [-9, -63], [0.2, -45], 0.108],
  ['Pardisan Kite Field', 'زمین بادبادک‌بازی پردیسان', -3750, -5220, 'park',
    'Follow the kite strings above the east meadow', 'Kite flying ground بادبادک بازی بادبادک بازها پارک پردیسان',
    field, [0, 18], [0, -8], 0.295],
  ['Pardisan Water Mill', 'آسیاب آبی پردیسان', -3405, -5321, 'view',
    'North garden · cross the pond on stepping stones', 'Pardisan waterwheel آسیاب آبی پارک پردیسان موزه آب',
    mill, [-2.4, 12.5], [0.2, -2.8], 0.047],
  ['Pardisan Walking & Cycle Trail', 'مسیر پیاده‌روی و دوچرخه‌سواری پردیسان', -3724, -4830, 'park',
    'East fork · uphill towards the kites, downhill to the deer', 'Pardisan bike path jogging مسیر سلامت پردیسان',
    fork, [-0.7, 15], [0.1, -8], 0.025],
  ['Pardisan Deer Monument', 'تندیس گوزن‌های پردیسان', -3778, -4497, 'landmark',
    'South trail · the two bronze stags above Hakim', 'Environment sculpture fallow deer مجسمه گوزن تندیس محیط زیست',
    stags, [-1.6, 12.5], [0, 0], 0.195],
];
export const places = stops.map(s => s.slice(0, 7));
export function view([x, z]) {
  const entry = stops.find(s => s[2] === x && s[3] === z);
  if (!entry) return;
  const [, , , , , , , frame, feet, aim, pitch] = entry;
  const p = world(frame, ...feet), [u, v] = world(frame, ...aim);
  return { p, heading: Math.atan2(u - p[0], p[1] - v), pitch };
}

// Only the two mapped, long, parallel hall shells. The service road loops
// behind the buildings and the gap between them is an open passage.
export function lot(x, z, points) {
  if (Math.abs(x + 3260) > 24 || Math.abs(z + 5214) > 13) return false;
  return halls.some(([a, b]) => Math.abs(x - a) < 1 && Math.abs(z - b) < 1 &&
    points.length === 4 && points.every(([u, v]) => Math.abs(v - b) > 30 && Math.abs(u - a) < 34));
}

function inHall(u, v, drive) {
  const a = Math.abs(u), b = Math.abs(v);
  if (a > 12.5 || b > 53) return false;
  if (drive) return true;
  if (b < 46) {
    if (b > 44.9 && a < 11.7 && a > 2.8) return true;
    if (a > 9.65 && a < 10.36 && b > 2.8) return true;
    if (a > 10 && a < 11.94 && Math.abs(b - 7.5 * Math.round(b / 7.5)) < 0.37 && b > 3) return true;
    if (a > 5.84 && a < 9.72 && (Math.abs(b - 32) < 6.42 || Math.abs(b - 12) < 6.42)) return true;
    if (a < 2.3 && Math.abs(b - 22) < 1.32) return true;
  }
  return false;
}

// Small exhibits and furniture share the same local centres as the builder.
// Half extents; no exclusion disc around a whole foot-accessible clearing.
const parkBoxes = [
  [-4, 2, 2.18, 0.34], [3, -3, 1.56, 1.35], [-9, -7, 3.26, 0.36],
  [-11, -2.4, 0.28, 2.5], [5.4, 6.6, 0.49, 0.49], [8, 1, 1.09, 0.38],
];
for (const x of [0.3, 5.7]) for (const z of [-5.3, -0.7]) parkBoxes.push([x, z, 0.23, 0.23]);
const inBoxes = (x, z, boxes) => {
  for (const [u, v, w, d] of boxes)
    if (Math.abs(x - u) < w && Math.abs(z - v) < d) return true;
  return false;
};
const trailBoxes = [[4.8, 1, 1.66, 0.34], [-4.6, 1, 1.72, 0.88], [5, -6.5, 0.4, 1.15]];
const millBoxes = [[6.2, -6.1, 2.3, 1.92], [-5.5, 5.8, 1.5, 0.3], [1.9, -4.7, 2.25, 1.45]];
export const flyers = [[-2.8, 10.5], [4, 6], [-8, 1], [1.5, -6], [11, -11], [-16, -12], [-6, -20]];

export function blocked(x, z, drive) {
  if (x < bounds[0] || x > bounds[2] || z < bounds[1] || z > bounds[3]) return false;
  if (x > -3360 && Math.abs(z + 5214) < 82) {
    for (const [a, b, yaw] of halls) {
      const c = Math.cos(yaw), s = Math.sin(yaw);
      if (inHall((x - a) * c - (z - b) * s, (x - a) * s + (z - b) * c, drive)) return true;
    }
    // Narrow blue watercourse on the west side of the entrance walk.
    const u = x + 3338, v = z + 5277;
    if (Math.abs(u) < 20 && Math.abs(v - u * 0.4) < 0.91) return true;
  }
  const near = ([a, b], r) => Math.abs(x - a) < r && Math.abs(z - b) < r;
  if (near(picnic, 26)) return !!drive || inBoxes(x - picnic[0], z - picnic[1], parkBoxes);
  if (near(stags, 14)) {
    const u = x - stags[0], v = z - stags[1];
    return !!drive || (u / 4.2) ** 2 + (v / 2.55) ** 2 < 1 ||
      (Math.abs(u - 4.1) < 1.38 && Math.abs(v - 3.8) < 0.28);
  }
  if (near(mill, 12)) {
    const u = x - mill[0], v = z - mill[1];
    return !!drive || inBoxes(u, v, millBoxes) ||
      ((u / 7.7) ** 2 + (v / 4.8) ** 2 < 1 && Math.abs(v - crossing(u)) > 0.78);
  }
  if (near(field, 44)) {
    const u = z - field[1], v = field[0] - x;
    if (drive || (Math.abs(u + 6) < 1.68 && Math.abs(v - 8.7) < 0.3) ||
        (Math.abs(u - 7.5) < 1.75 && Math.abs(v - 10.2) < 0.89)) return true;
    for (const [a, b] of flyers) if ((u - a) ** 2 + (v - b) ** 2 < 0.085) return true;
  }
  if (near(fork, 15)) return !!drive || inBoxes(x - fork[0], z - fork[1], trailBoxes);
  return false;
}
