import { asp, offset, passages, point, slabs } from './yousef-plan.js';

// Local +X follows the long balconies towards B; +Z runs down the slope.
// Place the shops, pilotis, walking cameras and collision in the same grid.
const pi = Math.PI;
export const bounds = [-210, -5050, 15, -4852];
export const halls = slabs.map((f, i) => offset(f, passages[i], 0));
export const gates = [
  offset(halls[0], 0, -29.5, pi),
  offset(halls[1], 0, 12),
  offset(halls[2], 0, -12, pi),
];
export const phone = offset(asp, -45.5, -43.5, pi);
export const burger = offset(asp, -28, -24, -pi / 2);
export const bread = offset(asp, 28, 16, pi / 2);
export const fountain = offset(asp, -24, 0);

export const places = [];
const cameras = [];
function stop(name, fa, kind, subtitle, aliases, f, u, v, pitch, a = 0, b = 0, pin) {
  const [x, z] = pin ?? point(f, a, b).map(Math.round);
  places.push([`A.S.P. · ${name}`, `آ اس پ · ${fa}`, x, z, kind, subtitle, `ASP ${aliases}`]);
  const p = point(f, u, v), t = point(f, a, b);
  cameras.push({ p, heading: Math.atan2(t[0] - p[0], p[1] - t[1]), pitch });
}
stop('A Gallery Entrance', 'ورودی گالری برج آ', 'landmark',
  'Block A · Across the lane from the clock canopy', 'Tower A Gate ورودی برج A', gates[0], -1, 15, 0.045);
stop('B Market Entrance', 'ورودی بازارچه برج بی', 'landmark',
  'Block B · Folded canopy facing the gardens', 'Tower B Gate ورودی برج B', gates[1], -3, 10.5, 0.355);
stop('C Garden Entrance', 'ورودی باغ برج سی', 'landmark',
  'Block C · Planted pergola and bakery passage', 'Tower C Gate ورودی برج C', gates[2], -2.6, 12, 0.088);
stop('Fountain Court', 'میدانچه آب‌نما', 'square',
  'Café terraces · Mosaic basin and the three towers', 'Plaza میدان آبنما محوطه برج های آ اس پ',
  fountain, -9, 8, 0.014);
stop('A Arcade', 'پاساژ برج آ', 'shop',
  'Block A · Architecture displays, east exit to the cafés', 'Vanak Nobonyad کوی نوبنیاد ونک پاساژ',
  halls[0], 0.7, -9.6, -0.04, -2.36, 0, point(halls[0], 0, 0).map(Math.round));
stop('Jita Mobile', 'فروشگاه جیتا', 'shop',
  'Block A · Phone displays beside the gallery', 'Jita Apple Store فروشگاه موبایل',
  phone, 0.7, 5, 0.17, 0, -1, [-163, -4949]);
stop('Gofo Burger', 'گوفوبرگر', 'food',
  'Café court · Grill facing Babylon', 'Gofo Burger Goofo Gofooburger گوفو برگر گوفوبرگر شعبه آ اس پ',
  burger, -1, 9, 0.15, 0, -1, [-133, -4939]);
stop('In Bakery Café', 'کافه بیکری این', 'cafe',
  'Block C · Bread counter, terrace and side door to the arcade', 'In Bakery Cafe کافه بیکری این',
  bread, -1.6, 10.7, 0.14, 0, -1, [-71, -4935]);
stop('Garden Arcade', 'رواق باغ', 'shop',
  'Covered book and print stalls above the chess garden', 'Garden Walk بازار کتاب گذر باغ',
  asp, 18, -31.5, 0.055, 44, -33);
stop('Chess Garden', 'باغ شطرنج', 'park',
  'Plane trees and chess tables between B and C', 'Chess tables باغچه فضای سبز میز شطرنج',
  asp, 63.6, -9.6, -0.108, 68, -13);
stop('Pantry Market', 'بازارچه برج بی', 'shop',
  'Block B · Tea, dried fruit and spices on the way to the Grand Restaurant', 'Spice bazaar آجیل چای ادویه',
  halls[1], -0.65, 9.5, 0.076, 2.36, 0, point(halls[1], 0, 0).map(Math.round));
stop('C Craft Passage', 'گذر صنایع دستی برج سی', 'shop',
  'Block C · Painted bowls, vases and flowers', 'Ceramics florist سفال گل‌فروشی',
  halls[2], -0.75, -9.2, -0.085, 2.36, 0, point(halls[2], 0, 0).map(Math.round));

export function view([x, z]) {
  return cameras[places.findIndex(p => p[2] === x && p[3] === z)];
}

// Yousef Abad already replaces the three tower roofs and their podiums.
// All additions fit those shells or the open ground between mapped lots.
export function lot(x, z, points) { return false; }

// Each display faces the middle of its arcade. Preserve the two side doors.
export const stalls = [
  [[-1, -7, 'origin'], [-1, 0, 'model'], [-1, 7, 'vanak'], [1, -7, 'print'], [1, 7, 'print']],
  [[-1, -7, 'tea'], [-1, 0, 'nuts'], [-1, 7, 'spices'], [1, -7, 'nuts'], [1, 0, 'tea'], [1, 7, 'fruit']],
  [[-1, -7, 'vases'], [-1, 7, 'flowers'], [1, -7, 'flowers'], [1, 0, 'bowls'], [1, 7, 'vases']],
];
export const gardenBays = [30, 45, 60, 75];
export const posts = [22.5, 37.5, 52.5, 67.5, 82.5];
export const tables = [[6, -9], [6, -4], [-6.5, 3.5], [6.5, 3.5]];
export const chess = [[68, -13], [75, -13]];
export const beds = [
  [-36, 0, 3.2, 10], [-12, 0, 3.2, 10], [-24, 12, 11, 2.8],
  [-36, -36, 4, 7], [-19, -40, 11, 3], [10, -42, 4.2, 9],
  [31, -20.5, 13, 3.2], [52, -20.5, 12, 3.2], [73, -20.5, 15, 3.2],
  [33, -5, 11, 3], [69, -5, 15, 3], [89, -12, 3, 6],
  [42, -46, 13, 3.3], [67, -46, 13, 3.3],
  [42, 35, 10, 3], [63, 35, 11, 3],
];
export const seats = [
  [-33.3, 0, -pi / 2], [-14.7, 0, pi / 2], [-24, 9.6, pi],
  [29, -18, 0], [52, -18, 0], [71, -18, 0], [32, -7.4, pi],
  [69, -7.4, pi], [61, 32.6, pi],
];
export const lamps = [
  [-33.4, -4], [-14.6, -4], [-33.4, 4], [-14.6, 4],
  [-36, -14], [-19, -37], [12, -9], [19, -21], [35, -18], [56, -18],
  [77, -18], [39, -5], [80, -5], [93, -14], [99, -14], [58, 32.5],
];
export const directories = [[-32, -9, pi], [19, -13, pi / 2], [82, -23, -pi / 2]];

// All axis changes are quarter turns relative to ASP. Pre-index the solids
// once in its local grid; even a test in the market only visits nearby props.
const bins = new Map();
const cell = n => Math.floor(n / 10);
const key = (i, j) => i * 64 + j;
function rect(f, u, v, w, d) {
  const [x, z] = point(f, u, v);
  const a = (x - asp.x) * asp.c + (z - asp.z) * asp.s;
  const b = (z - asp.z) * asp.c - (x - asp.x) * asp.s;
  if (Math.abs(Math.sin(f.angle - asp.angle)) > 0.5) [w, d] = [d, w];
  const box = [a, b, w / 2 + 0.15, d / 2 + 0.15];
  for (let i = cell(a - box[2]); i <= cell(a + box[2]); i++)
    for (let j = cell(b - box[3]); j <= cell(b + box[3]); j++) {
      const k = key(i, j);
      if (!bins.has(k)) bins.set(k, []);
      bins.get(k).push(box);
    }
}
for (const [i, f] of halls.entries()) {
  rect(slabs[i], 0, 12.15, 4, 0.3);
  for (const [side, z] of stalls[i]) rect(f, side * 2.7, z, 1.36, 5.6);
  for (const s of [-1, 1]) rect(gates[i], s * 3.2, 3.6, 0.54, 0.65);
}
// Front glazing leaves a central opening in each shop.
for (const [f, w, opening] of [[phone, 7, 2.8], [burger, 11, 4], [bread, 22, 4.8]])
  for (const s of [-1, 1]) rect(f, s * (w + opening) / 4, 0, (w - opening) / 2, 0.24);
rect(phone, -3.4, -8.75, 0.2, 17.5);
rect(phone, 3.4, -2.5, 0.2, 5);
rect(phone, 3.4, -13.5, 0.2, 8);
rect(phone, 0, -17.4, 7, 0.2);
for (const z of [-4.5, -9.6]) rect(phone, 0, z, 1.66, 1.5);
rect(phone, 0, -13.6, 4.9, 1.1);
for (const s of [-1, 1]) {
  rect(burger, s * 5.38, -3.1, 0.24, 6.2);
  rect(bread, s * 10.87, -7.5, 0.26, 15);
}
rect(burger, 0, -6.08, 11, 0.24);
rect(burger, 0, -4.85, 10.7, 3);
rect(bread, -6, -14.87, 10, 0.26);
rect(bread, 7.4, -14.87, 7.2, 0.26);
rect(bread, -6.55, -8.4, 2.2, 8.5);
rect(bread, -10.2, -8.4, 1.1, 10.4);
for (const [x, z] of tables) rect(bread, x, z, 2.72, 1.35);
for (const x of gardenBays) rect(asp, x, -36.1, 10.4, 3.2);
for (const x of posts) for (const z of [-37.6, -28.4]) rect(asp, x, z, 0.5, 0.5);
for (const [x, z] of chess) rect(asp, x, z, 2.57, 1.04);
for (const bed of beds) rect(asp, ...bed);
for (const [x, z, a] of seats) rect(offset(asp, x, z, a), 0, 0, 2.4, 0.78);
for (const [x, z] of lamps) rect(asp, x, z, 0.4, 0.4);
for (const [x, z, a] of directories) rect(offset(asp, x, z, a), 0, 0, 2.15, 0.3);

export function blocked(x, z, drive = false) {
  if (x < bounds[0] || z < bounds[1] || x > bounds[2] || z > bounds[3]) return false;
  const u = (x - asp.x) * asp.c + (z - asp.z) * asp.s;
  const v = (z - asp.z) * asp.c - (x - asp.x) * asp.s;
  if (drive && (
    (u > -83 && u < 137 && v > -49 && v < 25) ||
    (u > -36 && u < 98 && v > -50 && v < 38) ||
    (u > 106 && u < 111 && v > -56.5 && v < -48) ||
    (u > -66 && u < -39 && v > -61 && v < -56.5)
  )) return true;
  if ((u + 24) ** 2 + v * v < 4.15 ** 2) return true;
  const nearby = bins.get(key(cell(u), cell(v)));
  if (nearby) for (const [a, b, w, d] of nearby)
    if (Math.abs(u - a) < w && Math.abs(v - b) < d) return true;
  return false;
}
