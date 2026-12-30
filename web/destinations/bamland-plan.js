// East bank, in metres. Only the pedestrian courts inland of the umbrella row.
export const bounds = [-16187, -5060, -16105, -4783];

const stops = [
  ['Bamland · Kubaba Terrace', 'تراس رستوران کوبابا بام‌لند', -16161, -4829, 'food',
    'Walk through the lantern arches to a table facing Chitgar Lake',
    'Bam Land Koobaba Kubaba VIP Lebanese restaurant کوبابا بام لند رستوران لبنانی',
    [-16155.5, -4832, -16165, -4826.6, 0.038]],
  ['Bamland · Cheraghan Dining Room', 'رستوران چراغان بام‌لند', -16143, -4847, 'food',
    'Crystal chandeliers, saffron rice and kebabs in the VIP court',
    'Cheraghaan Cheraghoon Persian restaurant ته چین قیمه نثار چراغان بام لند',
    [-16147.25, -4854.3, -16141, -4842.9, 0.11]],
  ['Bamland · Brick Gateway', 'سردر آجری بام‌لند', -16147, -5035, 'landmark',
    'The brick portal and the lantern walk down to the lake',
    'Bam Land entrance Sadaf Boulevard ورودی بام لند بلوار صدف',
    [-16131, -5045.5, -16147, -5035, 0.115]],
  ['Bamland · Leather & Jewellery Walk', 'گذر چرم و زیورآلات بام‌لند', -16139, -4991, 'shop',
    'Window shopping · stitched bags, pendants and turquoise on velvet',
    'Bam Land leather jewellery jewelry bags earrings چرم منط خانه گوشواره ویترین',
    [-16144.72, -4985.83, -16138, -4991.2, 0.076]],
  ['Bamland · Donutto Café', 'کافه دوناتو بام‌لند', -16173, -4954, 'cafe',
    'Espresso and rows of glazed doughnuts at the open counter',
    'Donutto Donato donuts coffee کافه دوناتو بام لند دونات',
    [-16167.4, -4951, -16174.7, -4953.9, 0.041]],
  ['Bamland · Human Statue', 'مجسمه انسان بام‌لند', -16126, -4805, 'view',
    'The open palms of the bronze-coloured figure by the south gardens',
    'Bam Land sculpture plaza تندیس انسان مجسمه بام لند',
    [-16115, -4810, -16124, -4802, 0.182]],
];

export const places = stops.map(s => s.slice(0, 7));
export function view([x, z]) {
  const stop = stops.find(s => s[2] === x && s[3] === z);
  if (!stop) return;
  const [a, b, u, v, pitch] = stop[7];
  return { p: [a, b], heading: Math.atan2(u - a, b - v), pitch };
}

// Chitgar already omits the detached restaurant (way 1014272057) from
// street packets. Its three existing mall wings remain entirely lake-owned.
export function lot(x, z, points) { return false; }

// +z out of the doorway; dimensions below are full widths and depths.
// The same frames locate the furnishings and the pre-render collision tests.
export function frame(x, z, yaw) {
  return { x, z, yaw, c: Math.cos(yaw), s: Math.sin(yaw), solids: [] };
}
export const gate = frame(-16147, -5035, 2.12);
export const windows = frame(-16135.4, -4989.66, -Math.atan2(32.9, 21.3));
export const kiosk = frame(-16175.46, -4953.8, Math.PI / 2);
export const statue = frame(-16124, -4802, 2.28);
export const kubaba = frame(-16155.5, -4832, 0.506 - Math.PI / 2);
export const cheraghan = frame(-16140.97, -4842.91, 0.506 - Math.PI);
export const sides = [-1, 1];
export const tables = [
  [kubaba, [-1.22, 2.05, 5.85, 9.92], 3.04],
  [cheraghan, [-1.13, 2.45], 3.48],
];

for (const s of sides) {
  gate.solids.push([7.7 * s, 0, 2.34, 7.9]);
  for (const z of [-8, 8]) gate.solids.push([5.85 * s, z, 0.58, 0.58]);
  windows.solids.push([4.12 * s, 1.04, 6.34, 1.23], [8.44 * s, 1.33, 1.03, 1.03]);
  kiosk.solids.push([5.04 * s, 0.1, 2.14, 1.03]);
  statue.solids.push([6.7 * s, 0, 2.94, 1.85], [4.1 * s, 4.1, 0.58, 0.58]);
}
kiosk.solids.push([0, 0, 6.48, 2.5]);
statue.solids.push([0, 0, 4.6, 2.7]);
for (const [room, rows, offset] of tables) {
  const west = room === kubaba, edge = west ? 5.4 : 7.5;
  room.solids.push([0, -4.95, edge * 2 + 0.32, 0.34],
    [0, -3.64, west ? 8.6 : 11.6, 2.38]);
  for (const s of sides) {
    room.solids.push([s * edge, west ? -0.5 : 0, 0.42, west ? 9.3 : 10.3]);
    for (const z of rows) room.solids.push([s * offset, z, 1.81, 2.21]);
    if (west) {
      for (const z of [4, 8, 12]) room.solids.push([s * edge, z, 0.55, 0.55]);
      room.solids.push([s * 4.98, 10.02, 0.76, 3.65], [s * 4.63, 6, 1.1, 1.1]);
    } else {
      room.solids.push([s * 4.76, 4.96, 5.85, 0.46], [s * 5.97, 5.92, 1.1, 1.1]);
    }
  }
}

const courts = [gate, windows, kiosk, kubaba, cheraghan, statue];
export function blocked(x, z, drive) {
  if (x < bounds[0] || x > bounds[2] || z < bounds[1] || z > bounds[3]) return false;
  // Keep the service road east of the gateway and the lakeside circuit free.
  for (const p of courts) {
    const dx = x - p.x, dz = z - p.z;
    if (Math.abs(dx) > 24 || Math.abs(dz) > 24) continue;
    const u = dx * p.c - dz * p.s, v = dz * p.c + dx * p.s;
    if (drive && Math.abs(u) < 10 && v > (p === gate ? -19.8 : -7) &&
        v < (p === gate ? 20 : 13.8)) return true;
    for (const [a, b, w, d] of p.solids)
      if (Math.abs(u - a) < w / 2 + 0.17 && Math.abs(v - b) < d / 2 + 0.17) return true;
  }
  return false;
}
