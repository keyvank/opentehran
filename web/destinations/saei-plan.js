// Metres in the street packet grid. Local +X follows the long terrace; the
// shop fronts and cinema have their own frames, following their street walls.
export const bounds = [820, -4210, 1475, -3035];
export const steps = [866, -4036, -0.27];
export const books = [955, -3804, -0.35];
export const emarat = [901, -3714, -0.33];
export const cinema = [1441, -3127, -0.3];
export function world([x, z, a], u, v) {
  return [x + u * Math.cos(a) - v * Math.sin(a), z + u * Math.sin(a) + v * Math.cos(a)];
}

// Pin and camera need not coincide. In particular use the Sa'i Park point
// from the local search extract, not the old guide point inside a north block.
const stops = [
  ['Saei Park', 'پارک ساعی', 1003, -4075, 'park', 'Waterfall at the foot of the stone terraces',
    "Saee Park Sa'i Park Sayee Saei Park بوستان ساعی آبشار ساعی", world(steps, 116, 0), world(steps, 96, 0), 0.055],
  ['Azadi Cinema', 'سینما آزادی', 1442, -3121, 'cinema', 'The cineplex at Beheshti and Vozara',
    'Azadi Cinema Complex Cinema Azadi Shahr-e Farang پردیس سینمایی آزادی سینما شهر فرنگ', [1402, -3057], [1441, -3120], 0.39],
  ['Valiasr Avenue · Saei Promenade', 'پیاده‌روی ولیعصر کنار پارک ساعی', 883, -3989, 'street',
    'Plane trees and the running joob', 'Vali Asr Vali-e Asr Pahlavi خیابان ولی عصر ولی‌عصر چنار جوی',
    [891, -3967], [877, -4009], 0.035],
  ['Saei Mirror Sculpture', 'مجسمه آینه پارک ساعی', 870, -4057, 'landmark',
    'The mirror at the Valiasr entrance', 'Ayeneh آیینه ورودی ساعی', [865, -4047], [870, -4057], -0.018],
  ['Saei Park · West Steps', 'پلکان غربی پارک ساعی', 895, -4044, 'view',
    'Water stairs and cypress landings', 'Pelleh steps Valiasr پله پله‌های ساعی',
    world(steps, 43, 3), world(steps, 21, 0), 0.145],
  ['Saei Japanese Garden', 'باغ ژاپنی پارک ساعی', 1054, -4104, 'park',
    'Cross the stream between the stone lanterns', 'Japanese bridge باغ ژاپنی پل چوبی برکه',
    [1043, -4095], [1063, -4103], -0.045],
  ['Saei Waterfowl Pond', 'برکه پرندگان آبزی پارک ساعی', 1024, -3986, 'lake',
    'Swans, ducks and reed beds', 'Saei pond آبگیر مرغابی قو', [1017, -3979], [1025, -3987], -0.085],
  ['Saei Animal Sculptures', 'مجسمه‌های حیوانات پارک ساعی', 988, -3949, 'park',
    'Alphabet walk · Find the peacock, ram, squirrel and hare', 'Wildlife zoo alphabet garden حیات وحش الفبا طاووس',
    [979, -3944], [988, -3949], 0.035],
  ['Saei Park · Round Fountain', 'آبنمای گرد پارک ساعی', 938, -3933, 'park',
    'A circle of water among the west trees', 'آب نما فواره ساعی', [926, -3930], [938, -3933], -0.09],
  ['Karim Saei Statue', 'تندیس مهندس کریم ساعی', 1036, -3902, 'landmark',
    'The forester’s bench', "Karim Sa'i Statue کریم ساعی مجسمه جنگلبان", [1032, -3893], [1035.6, -3902], 0.043],
  ['Saei Skating Rink', 'پیست اسکیت پارک ساعی', 1023, -3875, 'stadium',
    'South loop · Slalom and banked ramps', 'Roller skate زمین اسکیت', [1010, -3883], [1031, -3873], -0.06],
  ['Saei Table Tennis', 'تنیس روی میز پارک ساعی', 1084, -3966, 'park',
    'The shaded games lawn', 'Ping pong تنیس روی میز پینگ پنگ', [1075, -3960], [1084, -3966], -0.055],
  ['Saei Book City', 'شهر کتاب ساعی', 955, -3807, 'shop',
    'Walk into the book garden at Saei House', 'Shahr-e Ketab Shahr Ketab Saee خانه دکتر ساعی شهرکتاب',
    world(books, 8, 14), world(books, 4, 2), 0.18],
  ['Emarat 85 Café Restaurant', 'کافه رستوران عمارت هشتاد و پنج', 908, -3725, 'cafe',
    'Tea in the courtyard south of the park', 'Emarat Hashtad o Panj Cafe عمارت ۸۵ عمارت 85',
    world(emarat, 4, -19), world(emarat, 0, -6), 0.133],
  ['Pardis Ice Cream Café', 'کافه بستنی پردیس', 1429, -3119, 'cafe',
    'Azadi Cinema · The gelato counter', 'Bastani Pardis Cafe آزادی بستنی',
    world(cinema, -3.1, 13.3), world(cinema, -6, 4.8), 0.018],
  ['Shahr-e Farang Hall', 'سالن شهر فرنگ', 1438, -3138, 'cinema',
    'Azadi Cinema · Watch the night train cross Tehran', 'Azadi auditorium Shahr Farang شهرفرنگ سالن سینما آزادی',
    world(cinema, 0, -1.8), world(cinema, 0, -20.5), 0.166],
];
export const places = stops.map(row => row.slice(0, 7));
export function view([x, z]) {
  const stop = stops.find(p => x === p[2] && z === p[3]);
  if (!stop) return;
  const [, , , , , , , [u, v], [a, b], pitch] = stop;
  return { p: [u, v], heading: Math.atan2(a - u, v - b), pitch };
}

// Two OSM outlines and one imagery-derived house, by vertex average.
export function lot(x, z, points) {
  return (Math.abs(x - 1441.75) < 0.1 && Math.abs(z + 3117.125) < 0.1) ||
    (Math.abs(x - 956.833) < 0.1 && Math.abs(z + 3802.5) < 0.1) ||
    (Math.abs(x - 902.333) < 0.1 && Math.abs(z + 3713.333) < 0.1);
}

// East side of the mapped Valiasr carriageway. Offset along X at a given Z.
export function valiasr(z) {
  if (z < -4141) return 825 + 3 * (z + 4141) / 20;
  if (z < -4123) return 829 + 4 * (z + 4123) / 18;
  if (z < -4106) return 834 + 5 * (z + 4106) / 17;
  if (z < -4014) return 834 + 28 * (z + 4106) / 92;
  if (z < -3923) return 862 + 31 * (z + 4014) / 91;
  return 893 + 24 * (z + 3923) / 71;
}
export const pools = [
  [[1064,-4080],[1070,-4087],[1059,-4095],[1065,-4105],[1053,-4113],[1053,-4130],
    [1046,-4135],[1041,-4132],[1039,-4125],[1050,-4115],[1048,-4105],[1056,-4097],[1053,-4082]],
  [[1023,-3997],[1031,-3987],[1030,-3982],[1028,-3978],[1022,-3980],[1020,-3985],[1019,-3994]],
];
export const bridges = [[1047, -4125, 18], [1058, -4102, 20]];
export const flights = [[25, 34], [53, 68], [72, 86]];
export const animals = [
  ['hare', 974, -3983], ['ram', 979.5, -3969], ['peacock', 987.6, -3949], ['squirrel', 997, -3924],
];
export const cafeTables = [[-3.7,-9], [4.1,-9], [-3.7,-15], [6.8,-14.5], [11,-9]];
export const seats = [-4, -5.45, -6.9, -8.35, -9.8, -11.25, -12.7, -14.15, -15.6];
export const shelves = [[-7, -10], [0, -10], [7, -10], [14, -10], [-4, -3.4], [11, -3.4]];

// Bin the small ground-level features before a view is ever requested. Each
// entry uses half extents, or a radius when depth is absent.
const bins = new Map();
const cell = (x, z) => Math.floor(x / 16) * 1024 + Math.floor(z / 16);
function solid(x, z, w, d, angle = 0) {
  const r = w + (d || 0), c = Math.cos(angle), s = Math.sin(angle);
  const item = [x, z, w, d, c, s];
  for (let u = x - r; u < x + r + 16; u += 16) for (let v = z - r; v < z + r + 16; v += 16) {
    const key = cell(u, v);
    if (!bins.has(key)) bins.set(key, []);
    bins.get(key).push(item);
  }
}
function local(frame, u, v, w, d) {
  solid(...world(frame, u, v), w, d, frame[2]);
}
export const avenue = [];
for (let i = 0; i < 30; i++) {
  const z = -4114 + 9.5 * i;
  for (const side of [-1, 1]) {
    const x = valiasr(z) + (side < 0 ? 8.04 : 17.15);
    // Break the two rows at the stair axis and the short transverse paths.
    if (Math.abs(z + 4038) < 7 || Math.abs(z + 4057) < 4 || Math.abs(z + 3946) < 4 ||
        (side > 0 && i === 24) || (side < 0 && i === 29)) continue;
    avenue.push([x, z, side, i]);
    solid(x, z, 0.47);
    if (side > 0 && i % 2 === 0) solid(x+0.53, z+2.55, 0.19);
    if (side > 0 && i && i % 3 === 0) solid(x-1.6, z-4.1, 1.07, 0.38, 1.254);
  }
}
for (const [a, b] of flights) {
  local(steps, (a + b) / 2, 0, (b - a) / 2, 1.28);
  for (const s of [-1, 1]) local(steps, (a + b) / 2, s * 7.5, (b - a) / 2, 2.04);
}
local(steps, 98, 0, 6.8, 4.05);
for (const s of [-1, 1]) local(steps, 95, 6.4 * s, 0.43, 0.43);
solid(870, -4057, 1.83);
solid(938, -3933, 4.3);
for (const [, x, z] of animals) solid(x, z, 1.42);
solid(1036, -3902, 2.14, 1.12);
for (const s of [-1, 1]) {
  for (const t of [-1, 1]) solid(1077 + s * 3.25, -4111 + t * 3.25, 0.29);
  solid(1023 + s * 13, -3875, 2.4, 4.8);
}
for (const x of [1077, 1084, 1091]) {
  solid(x, -3966, 1, 1.56);
  solid(x, -3959, 1.05, 0.36);
}
for (const [x, z, w] of bridges) {
  for (const s of [-1, 1]) solid(x, z + 1.7 * s, w / 2, 0.18);
}
// Bookshop: closed return, courtyard door, west door and a continuous aisle.
for (const p of [
  [-7.15,9.5,4.16,7.35],
  [3.3,-13,14.65,0.27], [17.7,-5.5,0.27,7.62], [-11.2,-9.9,0.26,3.2], [-11.2,0.3,0.26,2.16],
  [-0.3,2,2.9,0.26], [11.8,2,6.12,0.26], [-7,1.1,4.1,1.15],
]) local(books, ...p);
for (const [u, v] of shelves) local(books, u, v, 2.55, 0.56);
for (const x of [0,14]) {
  local(books, x, 11, 0.34);
  local(books, x, 8.8, 1.04, 0.36);
}
local(emarat, 0, -0.3, 6.15, 5.38);
for (const p of cafeTables) local(emarat, ...p, 1.46, 0.86);
for (const x of [-5.7,-2.61,2.61,5.7]) local(emarat, x, -6.91, 0.27);
for (const x of [-5.8,11.8]) {
  local(emarat, x, -18, 0.34);
  for (const z of [-17,-7.55]) local(emarat, x, z, 0.15);
}
// Cinema: two public entrances, tickets to the right, ice cream to the
// left, a centre aisle plus passages down both outer edges of the hall.
for (const p of [
  [0,-21.55,10.6,1.55], [10.45,-1,0.32,22.4], [-10.45,-6.7,0.32,16.3],
  [-10.45,17.4,0.32,3.9], [-6.6,21,4.05,0.33], [6.6,21,4.05,0.33],
  [-6.3,0,4.2,0.32], [6.3,0,4.2,0.32], [6.6,2.6,3.6,2.58], [-6.6,2.6,3.6,2.58],
  [-8,8,1.45,0.94], [7.8,13,1.45,0.94],
]) local(cinema, ...p);
for (const z of seats) for (const s of [-1, 1]) local(cinema, s * 4.85, z, 3.47, 0.57);

function inPond(x, z, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [a, b] = ring[i], [u, v] = ring[j];
    if ((b > z) !== (v > z) && x < (u - a) * (z - b) / (v - b) + a) inside = !inside;
  }
  return inside;
}
function pedestrian(x, z) {
  if (z >= -4160 && z < -3816 && x > valiasr(z) + 7.4 && x < (z < -4070 ? 1086 : 1105))
    return true;
  const [a, b, t] = x > 1300 ? cinema : z < -3770 ? books : emarat;
  const u = (x-a)*Math.cos(t) + (z-b)*Math.sin(t), v = (z-b)*Math.cos(t) - (x-a)*Math.sin(t);
  if (a === cinema[0]) return u > -14.2 && u < 11.6 && v > -23 && v < 33;
  if (a === books[0]) return u > -12 && u < 18 && v > -13 && v < 17;
  return u > -6.9 && u < 14 && v > -20 && v < 5;
}
export function blocked(x, z, drive) {
  if (x < bounds[0] || z < bounds[1] || x > bounds[2] || z > bounds[3]) return false;
  if (drive && pedestrian(x, z)) return true;
  if (x >= 1039 && x <= 1070 && z >= -4135 && z <= -4080 &&
      Math.abs(z + 4125) > 1.7 && Math.abs(z + 4102) > 1.7 && inPond(x, z, pools[0])) return true;
  if (x >= 1019 && x <= 1031 && z >= -3997 && z <= -3978 && inPond(x, z, pools[1])) return true;
  const group = bins.get(cell(x, z));
  if (group) for (const [a, b, w, d, c, s] of group) {
    const dx = x - a, dz = z - b;
    if (d ? Math.abs(dx*c + dz*s) < w && Math.abs(dz*c - dx*s) < d : dx*dx + dz*dz < w*w) return true;
  }
  return false;
}
