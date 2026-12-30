// Local +Z points out of a doorway. Both the pedestrian plan and the
// renderer use these frames, including the oblique grid of the A.S.P. site.
export const bounds = [-225, -5070, 590, -3575];
const pi = Math.PI;
function frame(x, z, angle) {
  return { x, z, angle, c: Math.cos(angle), s: Math.sin(angle) };
}
export function point(f, u, v) {
  return [f.x + u * f.c - v * f.s, f.z + u * f.s + v * f.c];
}
export function offset(f, u, v, angle = 0) {
  return frame(...point(f, u, v), f.angle + angle);
}

export const tower = frame(-95, -4729, pi / 2);
export const towerSign = offset(tower, -4.45, 104);
export const asp = frame(-105, -4928, -pi / 6);
export const aspSign = offset(asp, -82.5, -47, 2 * pi / 3);
export const mill = frame(467, -4910, 1.65);
export const golriz = frame(552, -3634, -1.75);
export const books = frame(557, -3801.5, 1.37);
export const slabs = [
  offset(asp, -62.6, -14), offset(asp, 119, -32.4), offset(asp, 62.1, 17.4),
];
// A public bay between two existing pilotis at each block. A and C also
// have a transverse opening to the café court and bakery respectively.
// The same pieces form the opaque ground floor and its collision footprint.
export const passages = [10.14, -10.14, -10.14];
export const bases = passages.map((x, i) => {
  const side = Math.sign(x), inner = x + side * 3.38;
  const core = [-side * 6.12, 0, 25.76, 24];
  const end = (z, d) => [(side * 19 + inner) / 2, z, 5.48, d];
  return i === 1 ? [core, end(0, 24)] : [core, end(-7.5, 9), end(7.5, 9)];
});
export const dining = [
  { ...offset(asp, -7, -25, pi / 2), w: 20, d: 14.5 },
  { ...offset(asp, 6, 11, pi), w: 19, d: 15 },
  { ...offset(asp, 124, -52, pi), w: 26, d: 7.5 },
];

export const places = [
  ['Tehran International Tower', 'برج بین‌المللی تهران', -96, -4726, 'tower',
    'Yousef Abad · West approach to the three wings',
    'Tehran Tower Borj Tehran برج تهران برج بین المللی تهران برج بین الملی تهران'],
  ['A.S.P. Towers', 'برج‌های آ.اس.پ', -105, -4928, 'tower',
    'Yousef Abad · Three 1970s towers and the shopping arcade',
    'ASP Towers ASP Residential Complex A S P مجتمع مسکونی آ اس پ برج های آ اس پ'],
  ['Babylon Cafe', 'بابیلون کافه', -123, -4945, 'cafe',
    'A.S.P. · Coffee terrace', 'Babylon Café کافه بابیلون'],
  ['Sara Cake Studio', 'کیک استودیو سارا', -93, -4922, 'cafe',
    'A.S.P. · Pastry counter', 'Sara Cake کیک سارا'],
  ['A.S.P. Grand Restaurant', 'رستوران بزرگ آ.اس.پ', -8, -5043, 'food',
    'Tower B · North arcade', 'ASP Grand Restaurant رستوران بزرگ آ اس پ'],
  ['Yousef Abad Small Watermill', 'آسیاب کوچک یوسف‌آباد', 461, -4906, 'landmark',
    'Asadabadi · Brick vault and millstones',
    'Yusef Abad Small Watermill Asiab Abi آسیاب آبی یوسف آباد آسیاب کوچک یوسف آباد'],
  ['Golriz Movie Theater', 'سینما گلریز', 553, -3638, 'cinema',
    'Asadabadi at 34th · Marquee, foyer and auditorium',
    'Golriz Cinema Theatre Goldis Cinema سینما تئاتر گلریز سینما گلدیس'],
  ['Farhang Book City', 'شهر کتاب فرهنگ', 566, -3806, 'shop',
    'Yousef Abad · Bookshop and reading tables',
    'Shahr Ketab Farhang Bookstore شهرکتاب فرهنگ یوسف آباد'],
];

function look(f, u, v, pitch, a = 0, b = 0) {
  const p = point(f, u, v), t = point(f, a, b);
  return { p, heading: Math.atan2(t[0] - p[0], p[1] - t[1]), pitch };
}
const arrivals = [
  look(tower, 0, 114, 0.525),
  look(asp, -91, -60, 0.375, -9, 4),
  look(dining[0], -2.6, 15, 0.115),
  look(dining[1], 2.4, 14, 0.145),
  look(dining[2], 3.2, 13.5, 0.155),
  look(mill, 0.85, 7.35, 0.116),
  look(golriz, 6.45, 21.3, 0.245, 0.75),
  look(books, -1.4, 10.1, 0.215),
];
export function view([x, z]) {
  return arrivals[places.findIndex(p => x === p[2] && z === p[3])];
}

// Vertex means in scene.pack, rounded to the nearest metre. In particular
// don't clear the housing between the towers, or the mill's street frontage.
const key = (x, z) => Math.round(x) * 65536 + Math.round(z);
const roofs = new Set([
  [-94, -4729], [-164, -4907], [-18, -5015], [-42, -4944], // towers
  [-167, -4937], [-172, -4925], // A's podium
  [-115, -4949], [-118, -4955], [-92, -4908], [-105, -4901], // café row
  [546, -3620], [565, -3803],
].map(p => key(...p)));
export function lot(x, z, points) {
  return x >= -180 && x < 570 && z > -5020 && z < -3610 && roofs.has(key(x, z));
}

// A frame has a short list of full-size rectangles. The Y-shaped tower
// instead has three radial leaves, each ending in a pair of bevels.
const zones = [];
function zone(f, reach) {
  const q = { f, reach, boxes: [] };
  zones.push(q);
  return (u, v, w, d, vehicles = false) => q.boxes.push([u, v, w / 2, d / 2, vehicles]);
}
const west = zone(tower, 116);
west(0, 21, 14, 42, true);
west(0, 16, 13, 8);
zone(towerSign, 4)(0, 0, 5.8, 0.95);
for (const s of [-1, 1]) {
  west(s * 6.3, 32, 0.7, 0.7);
  west(s * 10, 34, 3.1, 6);
  west(s * 5, 40, 0.32, 0.32);
}
export const arms = [0, 2 * pi / 3, -2 * pi / 3].map(a => offset(tower, 0, 0, a - pi / 2));
export const halfWing = 11.55, shoulder = 41.25, tip = 47.5;

const arcade = zone(asp, 160);
arcade(21, -12, 232, 74, true);
arcade(-80, -60, 33, 7, true); // pavement on the other side of the service lane
zone(aspSign, 5)(0, 0, 6.5, 1);
arcade(-69.42, -34.5, 27.16, 18); // remainder of A's podium beside the arcade
arcade(-13.25, 22, 19.5, 10);
for (const [i, f] of slabs.entries()) {
  const s = zone(f, 26);
  for (const piece of bases[i]) s(...piece);
  s(0, 0, 45, 31, true);
  for (const side of [-1, 1])
    for (let i = -3; i <= 3; i++) s(i * 6.76, side * 13.5, 0.6, 0.65);
}

// Open shop fronts and a central aisle to the service counter.
function room(f, w, d, door, reach) {
  const wall = zone(f, reach);
  wall(0, -d / 2, w, d, true);
  wall(0, -d + 0.2, w, 0.4);
  for (const s of [-1, 1]) {
    wall(s * (w / 2 - 0.2), -d / 2, 0.4, d);
    wall(s * (w + door) / 4, 0, (w - door) / 2, 0.32);
  }
  return wall;
}
for (const f of dining) {
  const wall = room(f, f.w, f.d, 4, 20);
  wall(0, 4.5, f.w, 9, true);
  wall(0, -f.d + 2.2, 7.4, 1.25);
  for (const s of [-1, 1]) {
    wall(s * 6.4, -3.1, 2.5, 1.7);
    wall(s * 5.6, 5, 2.5, 1.7);
  }
}
const masonry = room(mill, 7.2, 10.6, 2.4, 13);
masonry(0, 3.9, 7.2, 7.8, true);
masonry(0, -7.4, 2.65, 2.65);
for (const s of [-1, 1]) {
  masonry(s * 1.16, -0.65, 0.18, 1.3);
  masonry(s * 2.48, -5.2, 1.8, 9.9);
}
const cinema = room(golriz, 15.6, 30.8, 5, 45);
cinema(0, 3.65, 35, 7.3, true);
cinema(0, 21, 16, 3.1, true);
cinema(-4.9, 0.7, 2.5, 1.8);
cinema(-27.9, -7.1, 20, 6.8);
cinema(0, -28, 15.6, 5.6);
for (const s of [-1, 1]) {
  cinema(s * 12.45, -3.55, 9.3, 15.5);
  cinema(s * 9.9, -21.7, 4.2, 17);
  cinema(s * 4.75, -7, 5.8, 0.42);
  for (let j = 0; j < 8; j++) cinema(s * 4.05, -10 - 1.84 * j, 4.85, 0.85);
}
const shelves = room(books, 10, 15, 3.2, 17);
shelves(0, 5.35, 10.8, 10.7, true);
shelves(0, -14.2, 9.6, 1.5);
for (const s of [-1, 1]) {
  shelves(s * 4.39, -7.5, 0.7, 14);
  shelves(s * 3.23, -0.5, 2.92, 0.55);
  for (const z of [-3.6, -9.5]) shelves(s * 2.48, z, 1.55, 3.1);
}

export function blocked(x, z, drive = false) {
  if (x < bounds[0] || z < bounds[1] || x > bounds[2] || z > bounds[3]) return false;
  const pad = drive ? 0.24 : 0.13;
  const dx = x - tower.x, dz = z - tower.z;
  if (Math.abs(dx) < 49 && Math.abs(dz) < 49) {
    for (const { c, s } of arms) {
      const u = c * dx + s * dz, v = Math.abs(c * dz - s * dx);
      if (u >= 0 && v <= halfWing + pad && u <= tip + pad - v * (tip - shoulder) / halfWing)
        return true;
    }
  }
  for (const { f, reach, boxes } of zones) {
    const a = x - f.x, b = z - f.z;
    if (Math.abs(a) > reach || Math.abs(b) > reach) continue;
    const u = a * f.c + b * f.s, v = b * f.c - a * f.s;
    for (const [i, j, w, d, vehicles] of boxes)
      if ((!vehicles || drive) && Math.abs(u - i) < w + pad && Math.abs(v - j) < d + pad) return true;
  }
  return false;
}
