// The long sides of the garden run SE. The mansion is a separate, unrotated
// historic site; its own entrance and arrival are on the far (south) side.
export const bounds = [1940, -11430, 2052, -11323];
export const origin = [1996, -11375], angle = 0.566;
const c = Math.cos(angle), s = Math.sin(angle);
export const world = (u, v) => [origin[0] + c * u + s * v, origin[1] - s * u + c * v];

export const places = [
  ['Ferdows Fountain Walk', 'آب‌نمای باغ فردوس', 2001, -11367, 'park',
    'Follow the stepped rill under the plane trees', 'Bagh Ferdous fountains آبراه باغ فردوس'],
  ['Cinema Museum Camera Gallery', 'نمایشگاه دوربین‌های موزه سینما', 1973, -11373, 'museum',
    'Ferdows Garden · Tripods, film reels and the editing bench', '35mm projector آپارات فیلمبرداری تدوین'],
  ['Café Viuna · Ferdows Garden', 'کافه ویونا باغ فردوس', 2008, -11394, 'cafe',
    'Tea under the parasols on the east terrace', 'Viuna Café Viona coffee کافه ویونا'],
  ['Ferdows Garden Screen', 'سینمای روباز باغ فردوس', 2025, -11367, 'cinema',
    'A short film under the trees · Take the centre aisle', 'open air cinema اکران در فضای باز'],
  ['Cinema Museum Ticket Court', 'حیاط گیشه موزه سینما', 2014, -11348, 'cinema',
    'Ferdows, Tamadon and Cinematograph · Illustrated programme', 'گیشه سینما فردوس تمدن سینماتوگراف'],
];

// Local camera, point of interest, pitch (positive up).
const looks = [
  [0, -12, 0, 20, -0.084],
  [-21.9, -6.4, -20.6, -11, 0.012],
  [19.25, -2.35, 20.45, -13.1, 0.047],
  [20, 7.3, 20, 22, 0.038],
  [-1, 25.65, 0, 31.7, 0.093],
];
export function view([x, z]) {
  const i = places.findIndex(p => x === p[2] && z === p[3]);
  if (i < 0) return;
  const [u, v, a, b, pitch] = looks[i];
  return { p: world(u, v), heading: Math.atan2(a - u, v - b) - angle, pitch };
}

// Only this generated wedge behind the ticket windows is rebuilt. Match
// its outline, not the nearby mansion or the rest of the block.
export function lot(x, z, points) {
  return Math.abs(x - 2023.5) < 0.1 && Math.abs(z + 11348.75) < 0.1 &&
    points?.length === 4 && points.some(([a, b]) => a === 2029 && b === -11355);
}
export const ticketWall = [
  [-8, 31.5], [11, 31.5], [11, 33.6], [17.12, 34.58],
  [15.45, 46.54], [-5.65, 33.14], [-8, 33.14],
];
export const rills = [[-26, -14, 4], [-10, -2, 3], [2, 14, 4]];
export const lamps = [], trees = [], benches = [], tables = [], seats = [];
export const boards = [[-19, 16], [-23, 16], [-27, 16]];

// Plan and mesh share the furniture and planting centres. Leave the cross
// paths at -12, 0, 16 and the full apron in front of the ticket windows free.
const boxes = [], disks = [];
const box = (u, v, w, d) => boxes.push([u, v, w / 2 + 0.14, d / 2 + 0.14]);
const disk = (u, v, r) => disks.push([u, v, (r + 0.14) ** 2]);
for (const [a, b] of rills) box(0, (a + b) / 2, 1.56, b - a);
disk(0, 20.8, 3.17);
for (const side of [-1, 1]) {
  for (const z of [-25.6, -15.6, -4.7, 6, 14, 24.5]) lamps.push([4.38 * side, z]);
  for (const z of [-27, -18, -7, 5, 14, 23]) {
    const u = 7.5 * side;
    trees.push([u, z, 15 + Math.sin(z * side) * 2, 'plane']);
  }
  for (const z of [-27, -17, -8, 3, 13, 23, 30])
    trees.push([side * 32, z, 12 + Math.cos(z) * 3, 'plane']);
  for (const u of [14, 21, 27]) trees.push([side * u, -27, 11 + u % 4, 'plane']);
  for (const z of [-21, -6.6, 6.7, 20.8]) {
    benches.push([side * 4.65, z, -side * Math.PI / 2]);
    box(side * 4.65, z, 0.61, 2.04);
  }
  for (const [a, b] of [[-28, -14.3], [-9.7, -2.25], [2.25, 13.7], [17.35, 23]])
    box(5.85 * side, (a + b) / 2, 0.8, b - a);
  // Café; chairs are on the two ends of each table.
  for (const z of [-11.3, -6.1]) {
    tables.push([20 + side * 3.45, z]);
    box(20 + side * 3.45, z, 1.14, 2.48);
  }
  for (const x of [20 + side * 6.55, -21 + side * 6])
    for (const z of [-14, -3.6]) disk(x, z, 0.2);
  for (const z of [11, 13, 15, 17]) {
    seats.push([20 + side * 2.8, z]);
    box(20 + side * 2.8, z, 3.65, 0.76);
  }
  for (const z of [6.8, 13.6, 20.4]) trees.push([20 + side * 6.65, z, 9.7, 'cypress']);
  lamps.push([20 + 5.32 * side, 8], [-21 + side * 6, -1.6]);
}
for (const x of [-27, -19, -12.3, 12.6, 21, 27]) trees.push([x, 27, 11.6, 'cypress']);
for (const [u, v] of trees) disk(u, v, 0.33);
for (const [u, v] of lamps) disk(u, v, 0.17);
for (const [u, v] of boards) box(u, v, 2.56, 0.62);
box(20, -17.25, 10, 4.5); // café counter
box(-4.38, -25.73, 2.15, 0.11); // garden nameplate
box(-21, -12.67, 12, 1.22); // photographic wall
box(-20.6, -10.87, 6.55, 1.77); // projectors
box(-26.1, -7.5, 1.36, 3.4); // editing desk
box(-15.9, -7.5, 1.36, 3.4); // awards and microphone
box(20, 22.07, 10.94, 0.82); // outdoor screen
box(20, 4.75, 1.46, 1.28); // projection stand
box(0, 31, 8.6, 1.22); // ticket ledge
for (const u of [-6.25, 6.25]) box(u, 30.96, 2.56, 0.62);

function inTicketOffice(u, v) {
  let inside = false;
  for (let i = 0, j = ticketWall.length - 1; i < ticketWall.length; j = i++) {
    const [a, b] = ticketWall[i], [x, z] = ticketWall[j];
    if (b > v !== z > v && u < a + (v - b) * (x - a) / (z - b)) inside = !inside;
  }
  return inside;
}

export function blocked(x, z, drive) {
  if (x < bounds[0] || z < bounds[1] || x > bounds[2] || z > bounds[3]) return false;
  const dx = x - origin[0], dz = z - origin[1];
  const u = c * dx - s * dz, v = s * dx + c * dz;
  if (Math.abs(u) > 35 || v < -32 || v > 46.55) return false;
  if (drive && v < 32) return true;
  if (v >= 31.5 && inTicketOffice(u, v)) return true;
  for (const [a, b, w, d] of boxes) if (Math.abs(u - a) < w && Math.abs(v - b) < d) return true;
  for (const [a, b, rr] of disks) if ((u - a) ** 2 + (v - b) ** 2 < rr) return true;
  return false;
}
