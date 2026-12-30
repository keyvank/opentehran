import { shops, windows, furniture } from '../enghelabwalk/layout.js';
import { sections } from '../enghelabwalk/route.js';

export const bounds = [-801, -352, 4360, -25];
const stops = [...sections, ...shops];
export const places = stops.map(q => q.place);
const pins = new Map(stops.map(q => [`${q.place[2]},${q.place[3]}`, q]));
export function view([x, z]) {
  const q = pins.get(`${x},${z}`);
  if (!q) return;
  const [a, b] = q.eye;
  return { p: [a, b], heading: Math.atan2(q.x - a, b - q.z), pitch: q.pitch };
}

const shells = shops.filter(q => q.room);
export function lot(x, z, points) {
  if (!points?.length || x < bounds[0] || x > bounds[2] || z < bounds[1] || z > bounds[3]) return false;
  return shells.some(({ room: { outline } }) =>
    outline.length === points.length && outline.every(([a, b], i) => points[i][0] === a && points[i][1] === b));
}

// Build the index synchronously: walking, driving and guide arrival checks
// also run when the corresponding scenery has not been streamed yet.
const bins = new Map();
const cell = (x, z) => Math.floor(x / 16) * 64 + Math.floor(z / 16);
function index(q, r) {
  for (let x = q.x - r; x < q.x + r + 16; x += 16) {
    for (let z = q.z - r; z < q.z + r + 16; z += 16) {
      const key = cell(x,z);
      if (!bins.has(key)) bins.set(key, []);
      bins.get(key).push(q);
    }
  }
}
for (const q of [...shops, ...windows, ...furniture]) {
  if (q.style === 'existing') continue;
  const r = q.room ? Math.max(...q.room.outline.map(([x,z]) => Math.hypot(x - q.x, z - q.z))) : 0;
  index(q, Math.max(r, q.w / 2 + 3));
}
function inside(x, z, ring) {
  let hit = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [a,b] = ring[i], [u,v] = ring[j];
    if ((b > z) !== (v > z) && x < a + (z - b) * (u - a) / (v - b)) hit = !hit;
  }
  return hit;
}

export function blocked(x, z, drive) {
  if (x < bounds[0] || x > bounds[2] || z < bounds[1] || z > bounds[3]) return false;
  const near = bins.get(cell(x,z));
  if (!near) return false;
  for (const q of near) {
    const u = Math.abs((x - q.x) * q.c + (z - q.z) * q.s);
    const v = (z - q.z) * q.c - (x - q.x) * q.s;
    if (q.type) {
      if (u < q.w / 2 + .09 && Math.abs(v) < q.d / 2 + .09) return true;
      continue;
    }
    if (u < q.w / 2 && v > (q.kiosk ? -2.35 : -.1) && v < .6 &&
        (!q.room || drive || u > 1.18)) return true;
    if (!q.room || !inside(x,z,q.room.outline)) continue;
    // Paired shop windows flank the opening. The central aisle widens at
    // the back but ends before the service counter and against the shelves.
    if (drive || u > q.room.half - .63 || v < -q.room.depth + 1.08 ||
        (v > -.44 && u > 1.18)) return true;
  }
  return false;
}
