import { curbs } from '../valiasr/curbs.js';
import { trees, world } from '../valiasr/route.js';
import { stops } from '../valiasr/stops.js';

export const bounds = [385, -11965, 2650, -80];

// All additions are on the pavement or in front of existing walls.
export function lot(x, z, points) {
  return false;
}

const solids = new Map(), arrivals = new Map();
const cell = (x, z) => Math.floor(x / 16) * 1024 + Math.floor(z / 16);
function solid(x, z, angle, width, depth) {
  const c = Math.cos(angle), s = Math.sin(angle), a = width / 2, b = depth / 2;
  const dx = Math.abs(c) * a + Math.abs(s) * b, dz = Math.abs(s) * a + Math.abs(c) * b;
  const item = { x, z, c, s, a, b };
  for (let i = Math.floor((x - dx) / 16); i <= Math.floor((x + dx) / 16); i++) {
    for (let j = Math.floor((z - dz) / 16); j <= Math.floor((z + dz) / 16); j++) {
      const key = i * 1024 + j;
      if (!solids.has(key)) solids.set(key, []);
      solids.get(key).push(item);
    }
  }
}

export function blocked(x, z, drive) {
  const near = solids.get(cell(x, z));
  if (!near) return false;
  for (const r of near) {
    const u = x - r.x, v = z - r.z;
    if (Math.abs(u * r.c + v * r.s) < r.a && Math.abs(v * r.c - u * r.s) < r.b) return true;
  }
  return false;
}

export const places = [];
function visit(frame, [en, fa, kind, subtitle, aliases], eye, aim = [0, 0], pitch = 0.13) {
  const [x, z] = frame, p = world(frame, ...eye), q = world(frame, ...aim);
  places.push([en, fa, x, z, kind, subtitle, `${aliases} Valiasr Street Vali Asr ولیعصر خیابان ولی عصر`]);
  arrivals.set(`${x}:${z}`, { p, heading: Math.atan2(q[0] - p[0], p[1] - q[1]), pitch });
}
export function view([x, z]) {
  return arrivals.get(`${x}:${z}`);
}

for (const curb of curbs) trees(curb, (x, z) => solid(x, z, 0, 0.74, 0.74));
for (const { frame, solids, pin, eye, aim, pitch } of stops) {
  for (const [u, v, w, d] of solids) solid(...world(frame, u, v), frame[2], w, d);
  if (pin) visit(frame, pin, eye, aim, pitch);
}
