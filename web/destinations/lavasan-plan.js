// North bank, west to east, then up into town. Local u follows each frontage
// (or the long axis of the airframe); v is a quarter turn clockwise from u.
function site(id, x, z, a, [u, v, tx, tz, pitch], en, fa, kind, subtitle, aliases) {
  const c = Math.cos(a), s = Math.sin(a);
  const p = [x + c * u - s * v, z + s * u + c * v].map(n => Math.round(n * 10) / 10);
  return {
    id, x, z, a, c, s, p, heading: a + Math.atan2(tx - u, v - tz), pitch,
    place: [en, fa, ...p, kind, subtitle, aliases],
    // Solid half extents; separate car-only gardens keep the footpaths open.
    solids: [], closed: [], trees: [], lamps: [], seats: [], pots: [],
  };
}

const jet = site('jet', 18149, -12568, 0.331, [20, 26, 4, 0, 0.143],
  'Lavasan Airplane Restaurant', 'رستوران هواپیمای لواسان', 'food',
  'Walk beneath the swept wings to the open-air dining court',
  'Lavasan Park aeroplane Havapeyma رستوران هواپیما پارک لواسان');
const shore = site('shore', 18470, -12435, 0.113, [-10.8, -9.8, 0, 0, 0.026],
  'Lavasan Lake Promenade', 'پیاده‌راه دریاچه لواسان', 'lake',
  'Tea pavilion, reed beds and waterbirds along the Jajrud',
  'Lavasan Riverside Park Jajrood Lavāsān دریاچه لواسان پارک ساحلی جاجرود');
const cycle = site('cycle', 18772, -12403, 0.055, [6.4, 10.8, 0, -1.5, 0.04],
  'Lavasan Park Cycle Loop', 'مسیر دوچرخه‌سواری پارک لواسان', 'park',
  'East circuit · Giant bicycle and the rental shelter',
  'Lavasan cycling trail bike path دوچرخه سواری بوستان ساحلی لواسان');
const villa = site('villa', 18857, -12745, Math.PI / 2, [9.5, 10.3, 0, 3.8, 0.339],
  'Bustan Sixth Villa Walk', 'پیاده‌روی ویلایی بوستان ششم', 'street',
  'Lavasan hillside · Rose stone, arched gateway and a glazed corner bay',
  'Lavasan Bostan Sheshom 6th بوستان ششم ویلاهای لواسان');
const cafe = site('cafe', 19206, -13093, -0.503, [2.4, 1.48, 6.34, 6.1, -0.075],
  'Lamiz Coffee · Lavasan', 'قهوه لمیز لواسان', 'cafe',
  'Sky Center · Brass coffee bar and the polka-dot lounge',
  'Lamiz Café Sky Centre Imam Khomeini Boulevard لمیز کافی اسکای سنتر بلوار امام خمینی');

export const stops = [jet, shore, cycle, villa, cafe];
export const places = stops.map(g => g.place);
export const bounds = [18090, -13130, 19258, -12336];

export function view([x, z]) {
  const g = stops.find(t => t.p[0] === x && t.p[1] === z);
  if (g) return { p: [...g.p], heading: g.heading, pitch: g.pitch };
}

// Only the mapped aircraft, the two-storey villa and the west L-shaped
// Sky Center shell. Preserve both the eastern retail wing and the corner shop.
const shells = [
  [18145.85714, -12568.52381, 21, 18139, -12554],
  [18867.4, -12744.6, 5, 18857, -12755],
  [19224.5, -13092.78571, 14, 19242, -13105],
];
export function lot(x, z, points) {
  for (const [cx, cz, n, u, v] of shells) {
    if (Math.abs(x - cx) < 0.01 && Math.abs(z - cz) < 0.01 &&
        (!points?.length || (points.length === n && points.some(p => p[0] === u && p[1] === v)))) return true;
  }
  return false;
}

// The airframe is overhead. Only its three supports, stair, counter and
// furniture stop a walker. There is a through route under both wings.
jet.closed.push([0, 0, 26, 21]);
jet.solids.push([13.6, 6.1, 1.12, 4.94], [14.9, -0.55, 0.76, 0.64],
  [6.6, 0, 3.23, 1.12], [8, 1.12, 0.88, 0.18]);
for (const v of [-4.25, 3.15]) jet.solids.push([-2.2, v, 1.1, 0.76]);
jet.seats.push([-14, 10], [-8, 10], [4, 8.6], [4, 13.6], [10, -8], [16, -8]);
jet.pots.push([0.6, 8.6], [0.6, 13.6], [11.6, 11], [15.6, 11], [6.7, -8]);
jet.lamps.push([-22, 14], [-12, 17], [0, 18.5], [21, 12], [21, -11], [3, -13]);
jet.trees.push([-29, 11, 9], [-26, -8, 10], [-20, -14, 12], [-14, -20, 8],
  [-1, -21, 11], [6, -19, 10], [15, -16, 8], [19, -15, 7], [-22, 17, 7]);

// The two loops and their tangents are in the street packets. Stay inside
// their islands or on the grass between the walks, not on the tracks.
shore.closed.push([0, 4, 38, 18]);
for (let i = 0; i < 8; i++) {
  const a = (i + 0.5) * Math.PI / 4;
  shore.solids.push([4.4 * Math.cos(a), 4.4 * Math.sin(a), 0.24, 0.24]);
}
shore.solids.push([-3.34, 0, 0.52, 1.32], [3.34, 0, 0.52, 1.32],
  [0, -3.4, 1.47, 0.42], [-14, 10, 1.35, 0.36], [14, 10, 1.35, 0.36]);
shore.seats.push([16, -6.2], [22, -6.2]);
shore.lamps.push([-31, 11], [-21, 6], [-9, 10], [9, 10], [21, 6], [31, 11]);
shore.pots.push([-4, 4], [4, -4], [12.4, -6.2], [25.6, -6.2]);
shore.trees.push([-37, -8, 9], [-30, -10, 11], [-19, -6, 8], [-15, 5, 9],
  [-26, 10, 8], [15, 5, 8], [26, 10, 8], [33, -7, 9], [38, -7, 10]);
for (const x of [-24, -12, 0, 12, 24]) shore.solids.push([x, 21.8, 6.13, 0.17]);

// Continue the walks between the destinations. West of the roundel the
// strands turn upstream twice; the verge pinches at the mouth of the lane.
for (let x = -292; x < -55; x += 16) {
  const z = x < -185 ? -36 + 0.13 * (x + 255) : -22 + 0.125 * (x + 115);
  if (x > -190 && x < -165) continue;
  shore.trees.push([x, z, 7 + Math.abs(x % 5)]);
  if (x % 32 === -4) shore.lamps.push([x + 5, z + 1.4]);
}
for (let x = 56; x <= 264; x += 13) {
  shore.trees.push([x, 3 + 1.6 * Math.sin(x), 7 + x % 4]);
  if (x % 2 === 0) shore.lamps.push([x + 5, 7.6]);
}

cycle.closed.push([0, -5, 27, 21]);
cycle.solids.push([0, 0, 4.45, 1.68, true], [0, -17.9, 7.08, 0.29],
  [-3.6, -15.85, 2.7, 1.06], [3.6, -15.85, 2.7, 1.06],
  [-13.9, 5, 1.35, 0.36], [13.9, 5, 1.35, 0.36]);
for (const x of [-6.9, 6.9]) cycle.solids.push([x, -12.1, 0.18, 0.18]);
cycle.lamps.push([-17, 3], [17, 3], [-11, -7], [11, -7]);
cycle.pots.push([-4.2, -4.5], [4.6, 4.1]);
cycle.trees.push([-24, -10, 8], [-15, -14, 11], [-11, -19, 8], [-10, -11, 9],
  [10, -11, 9], [13, -20, 12], [14, -14, 7], [20, -10, 9], [23, 5, 8], [-21, 6, 8]);

villa.closed.push([0, -4, 12, 13.8]);
villa.solids.push([0, -8.5, 9.9, 8.5], [6, -0.2, 2.26, 2.26, true]);
for (const i of [-1, 1]) villa.solids.push([7.03 * i, 5.9, 5.1, 0.33], [2.23 * i, 5.9, 0.37, 0.58]);
villa.trees.push([-10.95, 2.8, 8], [-8.7, 2.8, 6], [11.15, 2.6, 8], [13.6, 3.5, 7]);
villa.pots.push([-2.4, 3.3], [2.4, 3.3]);
villa.lamps.push([-13, 7.1], [14.6, 7.1]);

// Two open doors: north to the boulevard, west on the downhill side.
cafe.closed.push([18, 3.25, 19.5, 5.1], [7, 9, 9.8, 10.6]);
cafe.solids.push([0.58, 0, 0.72, 0.14], [7.6, 0, 3.55, 0.14], [0, 1.84, 0.14, 1.98],
  [0, 8.45, 0.14, 2.15], [5.5, 10.55, 5.5, 0.14],
  [24.02, 2.98, 13.08, 3.25], [13.92, 9.56, 3, 3.43],
  [4.62, 14.56, 4.68, 3.99], [3.84, 8.55, 3.7, 0.87],
  [5.99, 3.17, 1.93, 1.05], [10.33, 5.85, 0.67, 1.66],
  [8.7, 5.85, 0.55, 0.95], [9.56, 1.94, 0.88, 0.91],
  [9.56, 9.05, 0.89, 0.92], [0.89, 1.99, 0.53, 1.2]);

for (const g of stops) {
  for (const [x, z] of g.seats) g.solids.push([x, z, 1.32, 0.67]);
  for (const [x, z] of g.pots) g.solids.push([x, z, 0.47, 0.47, true]);
  for (const [x, z] of [...g.trees, ...g.lamps]) g.solids.push([x, z, 0.19, 0.19]);
}

function hits(rects, u, v, pad) {
  for (const [x, z, w, d, round] of rects) {
    if (Math.abs(u - x) > w + pad || Math.abs(v - z) > d + pad) continue;
    if (!round || ((u - x) / (w + pad)) ** 2 + ((v - z) / (d + pad)) ** 2 <= 1) return true;
  }
  return false;
}

export function blocked(x, z, drive = false) {
  if (x < bounds[0] || z < bounds[1] || x > bounds[2] || z > bounds[3]) return false;
  for (const g of stops) {
    const dx = x - g.x, dz = z - g.z;
    if (Math.abs(dx) > 46 || Math.abs(dz) > 46) {
      if (g !== shore || dx < -300 || dx > 275 || Math.abs(dz) > 78) continue;
    }
    const u = dx * g.c + dz * g.s, v = dz * g.c - dx * g.s;
    if ((drive && hits(g.closed, u, v, 0)) || hits(g.solids, u, v, drive ? 0.72 : 0.16)) return true;
  }
  return false;
}
