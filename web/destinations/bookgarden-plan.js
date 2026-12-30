// Temporary exhibitions on the south forecourt, east of the main approach.
// The two southern exhibits face back up the walk (front = -1).
export const bounds = [2866, -5750, 2951, -5703];
export const places = [];
export const stops = {};

function stop(id, en, fa, x, z, kind, subtitle, aliases, a, b, pitch, front = 1) {
  places.push([en, fa, x, z, kind, subtitle, 'Tehran Book Garden باغ کتاب تهران ' + aliases]);
  stops[id] = { x, z, front, camera: [a, b, pitch] };
}
stop('cranes', 'Flight of the Paper Cranes', 'پرواز درناهای کاغذی', 2879, -5739, 'landmark',
  'Book Garden · Circle the giant book and its flock of folded birds',
  'Simorgh paper birds origami سیمرغ اوریگامی', 2874.5, -5728.35, 0.207);
stop('books', 'Sarvestan Reading Terrace', 'ایوان کتاب‌خوانی سروستان', 2902, -5741, 'shop',
  'Book Garden · Step on the footprints to turn the picture book’s pages',
  'Sarvestan bookstore storybook Baharestan کتاب‌فروشی بهارستان', 2903.5, -5729.4, 0.116);
stop('wind', 'Children’s Science Garden · Wind City', 'باغ علم کودک؛ شهر بادی', 2934, -5740, 'fair',
  'Book Garden · Step on all three pads to light up miniature Tehran',
  'Childrens science garden wind power turbine داستان شهر توربین بادی', 2934, -5728, 0.167);
stop('orca', 'Teen Science Garden · Orca Gallery', 'باغ علم نوجوان؛ گالری نهنگ قاتل', 2934, -5718, 'museum',
  'Book Garden · Stand on the footprints to see the animal around its skeleton',
  'Whale orca skeleton science garden اسکلت اورکا', 2939, -5727.8, 0.083, -1);
stop('wave', 'Book Garden Pendulum Wave', 'موج آونگ‌های باغ کتاب', 2910, -5716, 'museum',
  'Science walk · Step on the pad to release all thirteen colours together',
  'Physics pendulum wave lab باغ علم نوجوان فیزیک', 2916.8, -5724.2, 0.082, -1);

export function view([x, z]) {
  for (const stop of Object.values(stops)) {
    if (x !== stop.x || z !== stop.z) continue;
    const [a, b, pitch] = stop.camera;
    return { p: [a, b], heading: Math.atan2(x - a, b - z), pitch };
  }
}

// Neither the existing site nor a street-packet lot is being replaced.
export function lot() { return false; }

export const beds = [[2872,-5745],[2872,-5726],[2888,-5746],[2889,-5726],
  [2898,-5725],[2913,-5745],[2923,-5745],[2946,-5745],[2946,-5713],[2903,-5710]];
export const benches = [[2874.9,-5745],[2885,-5746],[2886,-5726],[2913,-5742],
  [2923,-5742],[2946,-5742],[2920,-5711],[2923,-5711],[2906,-5710]];
export const lamps = [[2871,-5732],[2890,-5733],[2913,-5735],[2923,-5735],
  [2946,-5730],[2946,-5720],[2920,-5718],[2901,-5720]];

// Half extents, or a radius. The small amount of clearance around the moving
// pendulums belongs to their plinth, not to the aisles or the controls.
const shapes = [];
function mark(id, u, v, w, d) {
  const { x, z, front } = stops[id];
  shapes.push([x + front * u, z + front * v, w, d]);
}
mark('cranes', 0, 0, 3.63);
mark('books', 0, -3.72, 7.72, 0.51);
mark('books', 0, 1.1, 1.63, 0.72);
mark('wind', 0, -0.46, 7.53, 2.26);
mark('wave', 0, 0, 5.63, 1.92);
mark('orca', 0, -0.12, 5.52, 2.08);
mark('orca', 0, -2.95, 6.85, 0.22);
for (const s of [-1, 1]) {
  mark('books', s * 4.86, 1.16, 2.18, 0.82);
  for (const v of [-4, 3.9]) mark('books', s * 8, v, 0.36);
  for (const u of [3.36, 5, 6.78]) mark('books', s * u, -1.32, 0.57);
  mark('orca', s * 6.55, 1.64, 0.36);
}
for (const [x, z] of beds) shapes.push([x, z, 1.23]);
for (const [x, z] of benches) shapes.push([x, z, 1.17, 0.42]);
for (const [x, z] of lamps) shapes.push([x, z, 0.26]);

export function blocked(x, z, drive) {
  if (x < bounds[0] || z < bounds[1] || x > bounds[2] || z > bounds[3]) return false;
  if (drive && x > 2869 && x < 2948 && z > -5748 && z < (x < 2900 ? -5724 : -5708)) return true;
  for (const [a, b, w, d] of shapes) {
    const u = x - a;
    if (Math.abs(u) >= w) continue;
    if (d ? Math.abs(z - b) < d : u * u + (z - b) ** 2 < w * w) return true;
  }
  return false;
}
