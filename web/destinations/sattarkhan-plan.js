// Sattarkhan, from the shopping galleries east of First Sadeghiyeh to
// Banafsheh. Local +u is right when facing a shop; +v is out to the street.
export const bounds = [-5142, -2452, -2874, -1730];
export const stops = [];
export const places = [];
export const sides = [-1, 1];
const south = Math.PI;

export function world(q, u, v) {
  return [q.x + u * q.c - v * q.s, q.z + u * q.s + v * q.c];
}

function stop(id, x, z, angle, reach, place, [u, v, tx, tz, pitch]) {
  const q = { id, x, z, angle, reach, place, c: Math.cos(angle), s: Math.sin(angle), parts: [] };
  const [a, b] = world(q, u, v), [i, j] = world(q, tx, tz);
  q.arrival = { p: [a, b], heading: Math.atan2(i - a, b - j), pitch };
  places.push(place);
  stops.push(q);
  return q;
}

export function view([x, z]) {
  return stops.find(({ place }) => x === place[2] && z === place[3])?.arrival;
}

// First vertex and vertex average of *only* the individual replacement
// roofs. Neighbouring lots often share corners, notably around Pardisan.
const roofs = new Map([
  [-5120, -2441, -5125.8, -2424], [-5124, -2378, -5115, -2387.75],
  [-5008, -2369, -5000.25, -2379.25], [-4912, -2351, -4903.33, -2359],
  [-4237, -2125, -4241.42, -2117.33], [-4166, -2282, -4162, -2272],
  [-4093, -2243, -4102.5, -2257.3], [-4108, -2268, -4116.17, -2262.5],
  [-3792, -2223, -3789.6, -2213], [-3515, -2208, -3492.25, -2210],
].map(([a, b, x, z]) => [a * 65536 + b, [x, z]]));

export function lot(x, z, points) {
  if (!points?.length || x < -5140 || x > -3470 || z < -2450 || z > -2080) return false;
  const roof = roofs.get(points[0][0] * 65536 + points[0][1]);
  return !!roof && Math.abs(roof[0] - x) < 0.02 && Math.abs(roof[1] - z) < 0.02;
}

// Footprints for the painter and first-person collision are one layout.
// 'walk' is a pedestrian-only apron, not a wall. A circle uses a zero depth.
function part(q, type, x, z, w, d = 0, h = 0) {
  q.parts.push({ type, x, z, w, d, h });
}
export function blocked(x, z, drive = false) {
  if (x < bounds[0] || x > bounds[2] || z < bounds[1] || z > bounds[3]) return false;
  const pad = drive ? 0.35 : 0.12;
  for (const q of stops) {
    const dx = x - q.x, dz = z - q.z;
    if (Math.abs(dx) > q.reach || Math.abs(dz) > q.reach) continue;
    const u = dx * q.c + dz * q.s, v = dz * q.c - dx * q.s;
    for (const p of q.parts) {
      if (p.type === 'walk' && !drive) continue;
      const a = u - p.x, b = v - p.z, r = p.w / 2 + pad;
      if (Math.abs(a) < r && (p.d ? Math.abs(b) < p.d / 2 + pad : a * a + b * b < r * r))
        return true;
    }
  }
  return false;
}

// Set the doors back from the paired kerbs, even where an OSM building
// outline actually meets the road centreline. A continuous aisle runs
// between the showcases; the larger gallery also has a transverse passage.
function gallery(q, width, depth, floors, aisle) {
  Object.assign(q, { width, depth, floors, aisle });
  part(q, 'walk', 0, 2.65 - depth / 2, width, depth + 5.3);
  part(q, 'back', 0, 0.35 - depth, width, 0.7);
  const wing = (width - aisle) / 2;
  for (const s of sides) {
    const x = s * (width - wing) / 2;
    part(q, 'jamb', s * (aisle / 2 + 0.13), 0.13, 0.34, 0.66);
    if (q.id === 'kish') {
      part(q, 'shop', x, -3.2, wing, 6.4);
      part(q, 'shop', x, -13.1, wing, 6.4);
      part(q, 'planter', s * 9.5, 3.9, 3.6, 1.15);
      part(q, 'lamp', s * 16, 5, 0.28);
      part(q, 'tree', s * 20.5, 5, 0.48, 0, 8);
    } else {
      part(q, 'shop', x, -depth / 2 + 0.35, wing, depth - 0.7);
      part(q, 'planter', s * (width / 2 - 0.98), 1.15, 1.5, 0.78);
    }
  }
  for (const p of q.parts.filter(p => p.type === 'shop'))
    part(q, 'showcase', Math.sign(p.x) * (aisle / 2 - 0.22), p.z, 0.66, 2.74);
}
gallery(stop('pardisan', -5127, -2420, 0.035, 29,
  ['Pardisan Shopping Center', 'مجتمع تجاری پردیسان', -5122, -2413, 'shop',
    'Sattarkhan · North arcade, fashion and accessories',
    'Pardisan Passage Pardisan Mall Sadeghieh مانتو پاساژ پردیسان صادقیه ستارخان'],
  [-1, 4.65, 0, -1.6, 0.26]), 11.8, 21, 4, 5.4);
gallery(stop('negin', -5115, -2393, south + 0.04, 24,
  ['Negin Shopping Center', 'مجتمع تجاری نگین', -5109, -2396, 'shop',
    'Sattarkhan · The jewellers’ gallery opposite Pardisan',
    'Negin Mall Negin Passage Sadeghieh طلا و جواهر پاساژ نگین صادقیه ستارخان'],
  [1.7, 5.6, 0, -0.5, 0.23]), 16, 15, 3, 5.6);
gallery(stop('marjan', -4999.5, -2385, south + 0.06, 23,
  ['Marjan Passage', 'پاساژ مرجان', -5002, -2390, 'shop',
    'Sattarkhan · Porcelain and homeware shops',
    'Marjan Shopping Center Zarin Home Dorika Home چینی زرین غرب تهران دوریکا هوم ستارخان'],
  [-1.1, 4.65, 0, -0.8, 0.23]), 13, 16, 2, 5.2);
gallery(stop('kish', -4899.5, -2372, south + 0.03, 35,
  ['Kish Trade Center', 'مرکز خرید کیش', -4911, -2384, 'shop',
    'Sattarkhan · Glass lantern and crossing shopping arcades',
    'Kish Shopping Center Kish Mall Kids clothing بازار کیش پاساژ کیش دنیز کیدز ستارخان'],
  [4.5, 10.1, 0, -1.3, 0.22]), 50, 17, 3, 8);

// The bazaar occupies the wedge between the two service streets. Keep
// both ends of the vaulted passage open; no existing building here to cut.
const bazaar = stop('bazaar', -4426.6, -2375, -0.12, 31,
  ['Sattarkhan Traditional Bazaar', 'بازار سنتی ستارخان', -4421, -2372, 'shop',
    'Sattarkhan · Lantern vault, spice sellers and copperware',
    'Sattar Khan Bazar Bazaar-e Sonnati Sattarkhan Bazar بازارچه ستار خان ادویه مسگری'],
  [1.85, 5.2, 0.15, -1, 0.275]);
part(bazaar, 'walk', 0, -10.4, 12.2, 25);
for (const s of sides) {
  part(bazaar, 'pier', s * 3.16, 0, 0.82, 0.94);
  part(bazaar, 'pier', s * 3.16, -22, 0.82, 0.94);
  part(bazaar, 'partition', s * 5.92, -11, 0.4, 22.4);
  for (let i = 0; i < 4; i++) part(bazaar, 'stall', 4.2 * s, -2.825 - i * 5.45, 3.2, 5.2, i);
}

const sport = stop('tohid', -4224, -2090, 0.33, 65,
  ['Tohid Sports Complex', 'مجموعه ورزشی توحید', -4230, -2094, 'stadium',
    'Dastband West · Walk through the south gates to the futsal floor',
    'Tohid Sport Complex Towhid Futsal Dast Neshan سالن ورزشی توحید فوتسال دستبند غربی دست نشان'],
  [-2.4, 13.5, 0, -5, 0.135]);
part(sport, 'walk', 0, -9, 76, 40);
part(sport, 'club', -32.5, -14.2, 15, 29.6, 9.2);
part(sport, 'club', 31, -14.2, 12, 29.6, 7.6);
part(sport, 'stands', 0, -27, 50, 4);
for (const s of sides) {
  for (const u of [4, 11, 18]) part(sport, 'column', u * s, 0, 0.42, 0.46);
  part(sport, 'goal', 20.53 * s, -14, 1.15, 3.26);
  part(sport, 'planter', 12 * s, 3.8, 5, 1.4);
  part(sport, 'lamp', 8 * s, 5.4, 0.28);
}

const juice = stop('akbar', -4160.5, -2279, south + 0.21, 22,
  ['Akbar Mashti Juice Bar', 'آبمیوه اکبر مشتی', -4157, -2276, 'cafe',
    'Sattarkhan Street · Citrus counter and bastani',
    'Akbar Mashdi Ice Cream Abmiveh آبمیوه و بستنی اکبر مشدی ستارخان'],
  [-1.6, 5, 0, -0.9, 0.23]);
part(juice, 'walk', 0, -5.2, 10.8, 21.6);
part(juice, 'kitchen', 0, -11, 10.5, 10);
part(juice, 'counter', 0, -4.85, 10.5, 2.4);
for (const s of sides) {
  part(juice, 'frame', s * 5.09, -1.8, 0.32, 3.6);
  part(juice, 'fruit', s * 4.35, 0.5, 1.4, 1.8);
  part(juice, 'table', s * 3.2, 2.1, 1.3);
}

const row = stop('noyan', -4101.5, -2261.5, south + 0.18, 30,
  ['Sattarkhan Street · Carpet Row', 'راسته فرش ستارخان', -4102, -2256, 'shop',
    'Noyan Carpet Gallery · Kilims, runners and a weaving loom',
    'Sattar Khan Street Noyan Carpet Roza Ersan Shahr Azin فرش نویان قالی رزارسان شهر آذین بازار فرش خیابان ستارخان'],
  [-2.8, 10.3, 1, -1, 0.13]);
part(row, 'walk', -0.2, -2.5, 15.4, 28);
part(row, 'walk', 13.2, 1, 11.8, 23);
part(row, 'back', 0, -16.1, 15, 0.8);
part(row, 'shop', 13.3, -2.5, 11.6, 15);
part(row, 'loom', 0, -13.6, 3.6, 1.2);
for (const s of sides) {
  part(row, 'frame', 7.23 * s, -7.85, 0.54, 15.7);
  part(row, 'rug', s * 5.6, -6.8, 1.65, 12.6);
  part(row, 'planter', s * 6.65, 2.2, 1.4, 1.1);
}

const gol = stop('gol', -3787.9, -2217, south + 0.16, 24,
  ['Gol Mohammadi Restaurant', 'رستوران گل‌محمدی', -3786, -2219, 'food',
    'Sattarkhan · Rose windows, carpeted takhts and tea',
    'Golmohammadi Gol-e Mohammadi Gol Mohamadi traditional restaurant چایخانه رستوران سنتی گل محمدی ستارخان'],
  [0.35, 4.65, 0, -1.7, 0.21]);
part(gol, 'walk', 0, -6.45, 9.6, 23.5);
part(gol, 'kitchen', 0, -16.8, 9.6, 2.8);
part(gol, 'tea', 0, -14, 5.9, 1.1);
for (const s of sides) {
  part(gol, 'frame', s * 4.56, -7.7, 0.48, 15.4);
  part(gol, 'pier', s * 2.46, 0, 0.48, 0.5);
  part(gol, 'orosi', s * 3.5, 0.15, 1.68, 0.08);
  part(gol, 'planter', s * 3.65, 1.06, 1.6, 0.78);
  for (const z of [-3.1, -7.3, -11.5]) part(gol, 'takht', s * 3.08, z, 2.42, 3.4);
}

// The service lane converges with the main carriageway west of Sadr.
// Step the kitchen back in three stages parallel to its angled rear wall.
const sadr = stop('sadr', -3496.5, -2208.5, 0.137, 32,
  ['Sadr Tabrizi Restaurant', 'رستوران صدر تبریزی', -3499, -2203, 'food',
    'Sattarkhan · Grill counter and the tiled Tabriz dining room',
    'Sadr Tabrizi Chelo Kabab Kebab کبابی چلوکباب رستوران سنتی صدر تبريزي ستارخان'],
  [-2.5, 2.45, 0.45, -1.6, 0.24]);
part(sadr, 'walk', 5.5, 0.15, 37, 6);
part(sadr, 'kitchen', -9.5, -1.4, 9, 2.8);
part(sadr, 'kitchen', 1, -4.15, 12, 1.5);
part(sadr, 'kitchen', 15.7, -8, 17.4, 3.2);
part(sadr, 'counter', 0.9, -2.77, 11.8, 1.3);
for (const u of [7.2, 24.2]) part(sadr, 'frame', u, -3.2, 0.4, 6.4);
for (const u of [12, 19.5]) part(sadr, 'column', u, 0, 0.28, 0.34);
for (const u of [9.6, 13.6, 17.6, 21.6]) part(sadr, 'dinner', u, -4.15, 2.6, 2.7);

const park = stop('park', -2943, -1843, 0, 108,
  ['Sattarkhan Park', 'بوستان ستارخان', -2943, -1843, 'park',
    'Banafsheh · Cypress walk, fountain pavilion and chess garden',
    'Sattar Khan Park Boostan ستار خان پارک ستارخان پارک ستار خان بنفشه نارگل شطرنج'],
  [1.15, 23.2, 0, 5, 0.107]);
part(park, 'walk', 8, 14, 88, 113);
part(park, 'walk', 2, -61, 43, 42);
part(park, 'pool', 0, -3.6, 10.8);
for (let i = 0; i < 8; i++) {
  const a = (i + 0.5) * Math.PI / 4;
  part(park, 'pillar', 5.4 * Math.cos(a), -22 + 5.4 * Math.sin(a), 0.47);
}
for (const s of sides) {
  part(park, 'pier', s * 3.7, 12, 0.86, 0.9);
  part(park, 'post', -24 + 1.4 * s, 3.75, 0.1);
  for (const z of [1, 9, 18, 27, 36, 45, 54])
    part(park, 'cypress', 8.2 * s, z, 0.36, 0, 7.9 + Math.cos(z));
  for (const z of [-16, -3, 14, 31, 48]) {
    part(park, 'lamp', s * (z < 1 ? 10 : 4.9), z, 0.26);
    part(park, 'bench', s * (z < 1 ? 10 : 5), z + 4, 0.74, 2);
  }
  for (const z of [-38, -30, -22, -14]) part(park, 'tree', 16 * s, z, 0.51, 0, 10.5);
}
for (const z of [8, 15, 22]) {
  part(park, 'chess', -24, z, 2.55, 1);
  part(park, 'tree', -29, z, 0.46, 0, 9);
}
for (const [u, v] of [[-35, -8], [-36, 7], [-35, 17], [-31, 31], [-20, 33], [-23, 45],
  [-32, 51], [-14, 55], [-14, -58], [3, -60], [16, -69], [18, -52],
  [27, -34], [29, -23], [30, -11], [25, 6], [20, 22], [15, 37], [38, 29],
  [45, 15], [49, 39], [34, 52], [22, 69], [29, 79], [15, 84]])
  part(park, 'tree', u, v, 0.55, 0, 9.7 + 2.2 * Math.cos(u + v));
