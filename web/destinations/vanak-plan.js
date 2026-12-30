// The garden's axes are turned relative to the city grid. Local +Z points
// out through a building's front door, +X along the facade to the right.
export const bounds = [-1016, -8112, -746, -7693];
export const garden = [-884, -8051, 0.23];
export const east = [-785, -7935, garden[2] + Math.PI / 2];
export const mosque = [-835, -7839, Math.PI + 0.27];
export const lane = [-827, -7774, 0.43];
export const market = [-833, -7708, 0.2];
export function world([x, z, a], u, v) {
  return [x + u * Math.cos(a) - v * Math.sin(a), z + u * Math.sin(a) + v * Math.cos(a)];
}
export const gates = [[0, 42, 0], [116, 157, 0], [142, 62, -1], [-85, 62, 1]]
  .map(([u, v, turn]) => [...world(garden, u, v), garden[2] + turn * Math.PI / 2]);

// Pin (retain the original Iranian Garden bookmark), local eye, aim and tilt.
const stops = [
  [garden, [-872, -7962], [0, 38], [0, 2], 0.105,
    'Persian Garden', 'باغ ایرانی', 'park', 'Deh Vanak · The great pool and pavilion',
    'Iranian Garden Bagh Irani Bagh-e Irani Ali Mohammad Mokhtari باغ ایرانی ده ونک بوستان مهندس علی محمد مختاری'],
  [garden, [-884, -8051], [-4, 14], [0, 3], 0.18,
    'Persian Garden Pavilion', 'کوشک باغ ایرانی', 'landmark', 'North library · Step inside the reading hall',
    'Kushk Koushk Bagh Irani Men’s Library عمارت باغ ایرانی کتابخانه برادران'],
  [garden, [-894, -8010], [0, 73], [0, 42], 0.083,
    'Persian Garden · Central Arch', 'طاق میانی باغ ایرانی', 'view', 'Four water channels meet at the square pool',
    'Chahar Bagh Middle Arch Bagh Irani طاق وسط آبنما چهارباغ'],
  [garden, [-864, -7958], [41, 98], [41, 82], 0.016,
    'Persian Garden · Rose Walk', 'گلستان باغ ایرانی', 'park', 'Roses and spring tulips along the east walk',
    'Rose Garden Bagh Irani tulips گل رز گل لاله نسترن'],
  [east, [-785, -7935], [2, 20], [0, 2], 0.113,
    'Persian Garden · Women’s Library', 'کتابخانه خواهران باغ ایرانی', 'landmark', 'The garden reading room off Saberi Street',
    'East Library Bagh Irani Ladies Library کتابخانه بانوان'],
  [gates[1], [-807, -7872], [0, 13], [0, 0], 0.162,
    'Persian Garden · South Gate', 'سردر جنوبی باغ ایرانی', 'landmark', 'Saberi Street · Brick gateway and green chandelier',
    'Bagh Irani main entrance Masoud Saberi ورودی اصلی باغ ایرانی صابری'],
  [mosque, [-835, -7839], [-6, 23.5], [0, 7], 0.203,
    'Deh Vanak Jameh Mosque', 'مسجد جامع ده ونک', 'landmark', 'Tiled portal, ablution court and prayer hall',
    'Jame Masjed-e Jameh Deh-e Vanak مسجد جامع ونک'],
  [lane, [-827, -7774], [0, 14], [0, -2], 0.089,
    'Old Deh Vanak', 'بافت قدیمی ده ونک', 'district', 'The village passage between the mosque and the produce market',
    'Deh-e Vanak village historic alley کوچه باغ ده ونک روستای ونک'],
  [market, [-827, -7697], [0, 8.6], [0, -7], 0.033,
    'Deh Vanak Fruit & Vegetable Market', 'بازارچه میوه و سبزیجات ده ونک', 'shop', 'Saberi Street · Fruit stalls, fresh herbs and tea',
    'Deh-e Vanak produce market bazaar bazar میدان میوه و تره بار بازارچه میوه و سبزیجات'],
];
export const places = stops.map(([, [x, z], , , , en, fa, kind, subtitle, aliases]) =>
  [en, fa, x, z, kind, subtitle, aliases]);

export function view([x, z]) {
  for (const [site, [a, b], eye, aim, pitch] of stops) {
    if (x !== a || z !== b) continue;
    const p = world(site, ...eye), q = world(site, ...aim);
    return { p, heading: Math.atan2(q[0] - p[0], p[1] - q[1]), pitch };
  }
}

// Exactly three shells: the mapped mosque and two generic infill lots.
// The park packet already supplies grass and has no buildings to remove.
const shells = [[-831.8, -7840.8, 5], [-827.83, -7778.67, 6], [-836.23, -7710.86, 22]];
export function lot(x, z, points) {
  if (x < -837 || x > -827 || z < -7841 || z > -7710) return false;
  return shells.some(([a, b, n]) => Math.abs(x - a) < 0.1 && Math.abs(z - b) < 0.1 &&
    (!points || points.length === n));
}

// Small, pre-render spatial index. Use the same dimensions for the renderer
// and walking collision, including the dry stone crossings over the rills.
const bins = new Map();
function solid(site, u, v, w, d, vehicles = false) {
  const [x, z] = world(site, u, v), c = Math.cos(site[2]), s = Math.sin(site[2]);
  const a = w / 2, b = d / 2, dx = Math.abs(c) * a + Math.abs(s) * b, dz = Math.abs(s) * a + Math.abs(c) * b;
  const part = { x, z, a, b, c, s, vehicles };
  for (let i = Math.floor((x - dx) / 16); i <= Math.floor((x + dx) / 16); i++)
    for (let j = Math.floor((z - dz) / 16); j <= Math.floor((z + dz) / 16); j++) {
      const key = i * 1024 + j;
      if (!bins.has(key)) bins.set(key, []);
      bins.get(key).push(part);
    }
}

export function blocked(x, z, drive = false) {
  if (x < bounds[0] || x > bounds[2] || z < bounds[1] || z > bounds[3]) return false;
  const parts = bins.get(Math.floor(x / 16) * 1024 + Math.floor(z / 16));
  if (!parts) return false;
  for (const r of parts) {
    if (r.vehicles && !drive) continue;
    const u = x - r.x, v = z - r.z;
    if (Math.abs(u * r.c + v * r.s) < r.a && Math.abs(v * r.c - u * r.s) < r.b) return true;
  }
  return false;
}

// Only the planted park and pedestrian courtyards are closed to cars.
solid(garden, 19, 38, 220, 132, true);
solid(garden, 132, 16, 10, 39, true);
solid(garden, 135, 77, 22, 86, true);
solid(garden, 58, 112, 164, 16, true);
solid(garden, 119, 142, 32, 46, true);
solid(mosque, 0, -1, 23, 20, true);
solid(lane, 0, 0, 21, 16, true);
solid(market, 0, -5, 12, 30, true);
solid(market, -13, 3, 14, 14, true);

export const pools = [[0, 24, 18, 16], [0, 62, 12, 12], [0, 100, 8, 8]];
export const rills = [], crossings = [];
function channel(start, end, cuts, across = false) {
  const box = (a, b, width) => across ? [(a + b) / 2, 62, b - a, width] : [0, (a + b) / 2, width, b - a];
  for (const [a, b] of cuts) {
    rills.push(box(start, a, 1.86));
    crossings.push(box(a, b, 2.45));
    start = b;
  }
  rills.push(box(start, end, 1.86));
}
channel(32, 56, [[34, 44], [51, 54]]);
channel(68, 96, [[69.5, 76], [85, 88]]);
channel(-74, -6, [[-63, -59], [-43, -39], [-23, -19], [-12, -9]], true);
channel(6, 132, [[9, 12], [19, 23], [39, 43], [59, 63], [87, 91], [110, 117]], true);
for (const rect of [...pools, ...rills]) solid(garden, ...rect);

export const beds = [], trees = [], lamps = [], seats = [];
for (const side of [-1, 1]) {
  for (const [x, z, w, d] of [
    [13.6, 24, 2.8, 17], [13.6, 46, 2.7, 17], [13.6, 78, 2.7, 16], [13.6, 98, 2.7, 12],
    [5.1, 49.8, 1.7, 7], [5.1, 80, 1.7, 9], [5.1, 91, 1.7, 6],
    [30, 55, 14, 2.6], [30, 69, 14, 2.6], [51, 55, 13, 2.6], [51, 69, 13, 2.6],
  ]) beds.push([side * x, z, w, d]);
  beds.push([41 + side * 3.8, 85, 3.2, 22], [41 + side * 10, 85, 5.5, 17]);
  for (const z of [14, 34, 52, 72, 92, 104]) lamps.push([side * 9.5, z]);
  for (const z of [24, 44, 80, 98]) seats.push([side * 16.9, z, side * Math.PI / 2]);
  for (const v of [13, 23, 33, 43, 53, 71, 81, 91, 104])
    trees.push([side * 19, v, 10.5 + 2 * Math.sin(v), 'cypress']);
  for (const u of [-72, -52, -32, 32, 52, 73, 99, 123, 134])
    lamps.push([u, 62 + side * 4.3]);
  for (const z of [109, 125, 141, 151]) lamps.push([116 + side * 5, z]);
  for (const z of [109, 120, 132, 144, 151]) trees.push([116 + side * 9, z, 10, 'cypress']);
}
for (const x of [-75, -64, -52, -32, -19, -6, 7, 21, 34, 48, 62, 80, 94, 109, 122]) {
  for (const z of [-20, -8, 7, 17, 33, 46, 78, 92]) {
    if ((Math.abs(x) < 27 && z >= -8) || (x >= 30 && x < 60 && z > 65) ||
        (x > 102 && z > 65) || (z === 92 && x > 60)) continue;
    const u = x + 1.8 * Math.sin(x + z), v = z + 1.6 * Math.cos(x - z);
    if (Math.abs(v - 10) < 2.4 || (v > 8 && (Math.abs(u + 61) < 2.4 || Math.abs(u - 61) < 2.4))) continue;
    trees.push([u, v,
      13 + 3 * Math.sin(2 * x + z), z === -8 || x === -75 ? 'cedar' : 'plane']);
  }
}
for (const [x, z, w, d] of beds) solid(garden, x, z, w, d);
for (const [x, z] of lamps) solid(garden, x, z, 0.4, 0.4);
for (const [x, z] of seats) solid(garden, x, z, 0.82, 2.2);
for (const [x, z] of trees) solid(garden, x, z, 0.52, 0.52);
export const boards = [
  [110, 108, 'کوشک و گلستان', 'Pavilion & roses  ←'],
  [26, 96, 'حوض بزرگ', 'Great pool  ←'],
  [44.8, 66, 'گلستان', 'Rose Walk  ↑', Math.PI],
];
for (const [x, z] of boards) solid(garden, x, z, 2.74, 0.2);
for (const z of [74, 79.5, 85, 90.5, 96])
  for (const x of [38.95, 43.05]) solid(garden, x, z, 0.32, 0.32);
for (const gate of gates) for (const s of [-1, 1]) {
  solid(gate, s * 3.87, 0, 1.2, 2.2);
  solid(gate, s * 8.36, 0, 1.25, 2.2);
  if (gate !== gates[0]) solid(gate, s * 12.5, 0, 7, 0.54);
}

export const libraries = [[garden, 5], [east, 3]];
for (const [site, bays] of libraries) {
  const w = 5 * bays;
  solid(site, 0, -5.7, w, 1.1);
  for (let i = 0; i <= bays; i++) solid(site, 5 * i - w / 2, 6, 0.8, 0.8);
  for (const s of [-1, 1]) {
    solid(site, s * w / 2, -1, 0.54, 10);
    solid(site, s * (w / 4 + 0.97), 3.75, w / 2 - 1.85, 0.5);
    for (let i = 0; i < (bays - 1) / 2; i++) solid(site, s * (4 + 5 * i), -1, 2.6, 2.9);
  }
}

solid(mosque, 0, -10.8, 22, 0.55);
solid(mosque, 0, 0.95, 3, 3);
for (const s of [-1, 1]) {
  solid(mosque, s * 7, 8.26, 8.4, 1);
  solid(mosque, s * 10.8, -1, 0.6, 20);
  solid(mosque, s * 9.5, 7.25, 2.6, 2.6);
  for (const x of [2.4, 7.2]) solid(mosque, s * x, -3.2, 0.72, 0.72);
  solid(lane, s * 6.62, 0, 7, 15);
  solid(lane, s * 2.83, 6.85, 0.82, 1.25);
}

// The west arm of the market is reached through the break in the stall row.
export const stalls = [[-4.3, -15], [-4.3, -10], [-4.3, -5], [-4.3, 5],
  [4.3, -15], [4.3, -10], [4.3, -5], [4.3, 0], [4.3, 5]];
for (const [x, z] of stalls) solid(market, x, z, 3.12, 4.64);
solid(market, -17.8, 3.5, 3, 12);
solid(market, -11.9, 7.5, 7, 2.6);
solid(market, -11.9, -1.65, 7, 1.1);
