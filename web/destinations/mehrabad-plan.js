// Passenger side only. Metres from the middle of each street frontage;
// +u follows the facade, +v goes through the doors. See docs/destinations/mehrabad.md.
export const bounds = [-7800, 710, -5580, 1760]; // includes the sky animation
function hall(id, x, z, angle, half, depth, roof) {
  const c = Math.cos(angle), s = Math.sin(angle);
  return {
    id, x, z, angle, half, depth, roof,
    world: (u, v) => [x + c * u - s * v, z + s * u + c * v],
    local: (a, b) => [c * (a - x) + s * (b - z), c * (b - z) - s * (a - x)],
    outline: [[-half, 0], [half, 0], [half, depth], [-half, depth]],
    walls: [], props: [],
  };
}
const t1 = hall(1, -7124, 884, 1, 48, 94, 12.6);
const t2 = hall(2, -7024, 948, Math.atan2(1, 3), 36, 59, 12);
const t4 = hall(4, -6136, 1330, -1.213, 51, 96, 11);
const t6 = hall(6, -6267, 1310, 0.31, 19, 72, 10.4);
const cafe = hall(0, -6941, 902, -Math.PI / 2, 8, 11, 4.3);
export const halls = [t1, t2, cafe, t4, t6];

// The rounded, silver-clad corner joins two different grids. Use T1's
// frame at the shared wall so the indoor passage matches exactly.
const join = (u, v) => t2.local(...t1.world(u, v));
const corner = join(48, 9);
const arc = Array.from({ length: 25 }, (_, i) => {
  const f = i / 24;
  return [
    corner[0] + (-36 - corner[0]) * (0.5 - 0.5 * Math.cos(Math.PI * f)),
    corner[1] * (1 - f) - 13 * Math.sin(Math.PI * f),
  ];
});
t2.outline.push(join(156, 94), join(48, 94), ...arc.slice(0, -1));

// The front wall is split around the sliding doors. These are actual gaps,
// not a teleporter; the player stays at normal street / terrain height.
for (const h of halls) {
  const { half: r, depth: d } = h;
  const span = (a, b, style = 'side') => h.walls.push([a, b, style]);
  span([-r, 0], [-3, 0], 'front');
  span([3, 0], [r, 0], 'front');
  if (h === t1) {
    span([r, 0], [r, 18]);
    span([r, 26], [r, d]);
  } else span([r, 0], [r, d]);
  if (h === t2) {
    span([r, d], join(156, 94));
    span(join(156, 94), join(48, 94), 'window');
    for (let i = 1; i < arc.length; i++) span(arc[i - 1], arc[i], 'curve');
  } else {
    span([r, d], [-r, d], h === cafe ? 'side' : 'window');
    span([-r, d], [-r, 0]);
  }
}

// Shared by collision and geometry. Widths/depths are full dimensions.
function prop(h, type, x, z, w, d, detail) {
  h.props.push({ type, x, z, w, d, detail });
}
for (const [h, step, n, setback] of [
  [t1, 8, 6, 6.4], [t2, 10, 4, 4.4], [t4, 9, 6, 5.2], [t6, 10, 2, 4],
]) {
  for (const sign of [-1, 1]) {
    for (let j = 0; j < n; j++)
      prop(h, 'pier', sign * (j + 0.5) * step, -setback, h === t1 ? 1 : 0.43, 0.54);
    for (let j = 0; j < 3; j++) prop(h, 'bollard', sign * (3 + 1.6 * j), -2, 0.24, 0.24);
    prop(h, 'cart', sign * (h === t6 ? 9 : 12), -1.3, 1.55, 1.04);
    for (const z of h === t6 ? [12, 48, 64] : [12, 42])
      prop(h, 'column', sign * (h === t6 ? 13 : 10), z, 0.68, 0.68);
    if (h !== t6) {
      prop(h, 'check', 18 * sign, 24, 14, 2.4, sign);
      for (const x of [12, 16, 20, 24]) prop(h, 'rope', x * sign, 18.6, 0.13, 5.3);
      prop(h, 'passenger', 14 * sign, 20.1, 1.14, 0.68, sign === 1 ? 1 : 2);
      prop(h, 'passenger', 22 * sign, 18.4, 1.14, 0.68, sign === 1 ? 3 : 0);
      prop(h, 'seat', 17 * sign, 35, 6, 0.88);
      prop(h, 'seat', 17 * sign, 38, 6, 0.88, 1);
      prop(h, 'palm', 22 * sign, 36.5, 1.3, 1.3);
    }
  }
  if (h === t1 || h === t4) {
    for (const x of [-34, -17, 17, 34]) {
      prop(h, 'column', x, 57, 0.75, 0.75);
      for (const z of [65, 68, 79]) prop(h, 'seat', x, z, 6, 0.88, z !== 65);
      prop(h, 'palm', x, 87, 1.6, 1.6);
    }
  }
}

for (const sign of [-1, 1]) {
  for (const i of [0, 1, 2]) {
    prop(t1, 'bed', sign * (13 + i * 6), -16, 4, 12);
    prop(t1, 'taxi', sign * (21 + i * 6.4), -34.2, 4.53, 1.78, i);
    prop(t4, 'taxi', sign * (14 + i * 6.4), -21, 4.53, 1.78, i);
  }
  prop(t1, 'lamp', sign * 36, -21, 0.33, 0.33);
  prop(t1, 'palm', sign * 8, -9, 1.55, 1.55);
  prop(t4, 'lamp', sign * 33, -29, 0.33, 0.33);
  prop(t4, 'bed', sign * 27, -39, 4, 12);
  prop(t6, 'palm', sign * 11, 7, 1.4, 1.4);
  prop(t6, 'seat', sign * 9, 54, 6, 0.88);
  prop(t6, 'seat', sign * 9, 57, 6, 0.88, 1);
}
prop(t1, 'lounge', -35, 10, 15, 3);
prop(t1, 'gate', 16, 88, 6, 1.4);
prop(t1, 'gate', -16, 88, 6, 1.4);
prop(t1, 'desk', 34, 15, 6, 1.4);
prop(t1, 'aircraft', 2, 136, 4.2, 37, 0);
prop(t1, 'aircraft', 100, 138, 4.2, 37, 1);
prop(t2, 'food', -54, 14, 15, 3, 'rastak');
prop(t2, 'desk', 14, 9, 6, 1.4, 'iran');
prop(t2, 'belt', -34, 54, 17, 4.6);
for (const x of [-55, -78, -99]) {
  prop(t2, 'column', x, 45, 0.75, 0.75);
  for (const z of [65, 68]) prop(t2, 'seat', x, z, 6, 0.88, z === 68);
  prop(t2, 'seat', x + 17, 81, 6, 0.88, 1);
}
for (const x of [-28, -21, -14]) prop(t2, 'taxi', x, -6.5, 4.53, 1.78, 1);
prop(t4, 'food', -39, 17, 15, 3, 'sinar');
prop(t4, 'bus', 15, -47, 10.4, 2.6);
prop(t4, 'desk', 35, 14, 6, 1.4);
prop(t4, 'gate', -30, 86, 6, 1.4);
prop(t4, 'gate', 30, 86, 6, 1.4);
prop(t6, 'desk', -11, 18, 6, 1.4);
prop(t6, 'belt', 0, 35, 17, 4.6);
prop(t6, 'aircraft', 20, 104, 3.4, 29, 2);
for (const x of [10, 16, 22]) prop(t6, 'taxi', x, -13, 4.53, 1.78, 0);
// Taxi totems and Line 4A fingerposts. The two in-game metro doors are
// already provided by the transit pack; these stop short of the entrances.
for (const [h, x, z] of [[t1, 20, -30.7], [t2, -21, -3], [t4, -19, -24.4], [t6, 14, -9.5]])
  prop(h, 'taxiSign', x, z, 0.12, 0.12);
for (const [h, x, z, next] of [
  [t2, 7, -38, [12, -95]], [t2, 12, -95, [32, -142]],
  [t2, 32, -142, [160, -235]], [t2, 160, -235, [173, -256]],
  [t4, 5, -32, [15, -90]], [t4, 18, -71, [23, -101]], [t6, 16, -25, [30, -49]],
]) prop(h, 'metro', x, z, 0.46, 0.46, next);
for (const [h, u, v] of [[t2, -54, 5], [t4, -39, 8], [cafe, 0, 4]]) {
  for (const sign of [-1, 1])
    for (const z of [v, v + 3.4]) prop(h, 'table', u + sign * 4.4, z, 2.25, 1.3);
}
prop(cafe, 'food', 0, 9.5, 7, 2.1, 'mita');
prop(cafe, 'parking', -20, 15, 24, 30, 'sepah');
prop(cafe, 'parking', 37, 15, 58, 30, 'saman');
prop(cafe, 'parking', 0, 20.5, 16, 19);

// Real local POIs, but place the visits on walkable paths with a view, not
// at the polygon centroids (in particular, not in the middle of the airfield).
const visits = [
  ['Mehrabad International Airport', 'فرودگاه بین‌المللی مهرآباد', 'airport',
    'THR · Historic entrance and glass rotunda', 'Mehrabad Airport Tehran THR فرودگاه مهرآباد تهران',
    t1, 9, -44, 18, 0, 0.115],
  ['Mehrabad Terminal 1', 'ترمینال ۱ مهرآباد', 'airport',
    '1955 terminal · Departures forecourt', 'THR T1 Terminal 1 پایانه یک ترمینال یک',
    t1, 0, -28, 0, 0, 0.155],
  ['Mehrabad CIP Lounge', 'جایگاه تشریفات اختصاصی مهرآباد', 'airport',
    'Terminal 1 · Reception', 'CIP Mehrabad سالن سی آی پی',
    t1, -31, 3, -35, 10, 0.025],
  ['Mehrabad · Terminal 1 Windows', 'پنجره‌های ترمینال ۱ مهرآباد', 'view',
    'Airliners from the waiting hall', 'Mehrabad Airport planes plane spotting هواپیما سالن انتظار',
    t1, -11, 87, 3, 136, 0.065],
  ['Mehrabad Terminal 2', 'ترمینال ۲ مهرآباد', 'airport',
    'Glass corner · Domestic departures', 'THR T2 Terminal 2 ترمینال دو پایانه دو',
    t2, 0, -34, -6, 0, 0.15],
  ['Rastak Food Court · Mehrabad', 'فودکورت و رستوران رستاک مهرآباد', 'food',
    'Terminal 2 · Inside the rotunda', 'Rastak Restaurant مهرآباد ترمینال ۲',
    t2, -54, 2.3, -54, 14, 0.075],
  ['Iran Air · Mehrabad', 'ایران ایر مهرآباد', 'airport',
    'Terminal 2 · Iran Air passenger desk', 'Homa IranAir هما بلیت ایران ایر',
    t2, 11, 3.4, 14, 9, 0.075],
  ['Mita Café · Mehrabad', 'کافه میتا مهرآباد', 'cafe',
    'Terminals 1 & 2 · Car park arcade', 'Mita Cafe parking پارکینگ مهرآباد',
    cafe, 2, -4.7, 0, 4, 0.155],
  ['Mehrabad Terminal 4', 'ترمینال ۴ مهرآباد', 'airport',
    'Departures · Taxi and city bus court', 'THR T4 Terminal 4 ترمینال چهار پرواز خروجی',
    t4, -4, -35, 0, 0, 0.145],
  ['Sinar Kish Restaurant · Mehrabad', 'رستوران سینار کیش مهرآباد', 'food',
    'Terminal 4 · Dining hall', 'Restaurant Sinar Kish ترمینال ۴',
    t4, -39, 5, -39, 17, 0.06],
  ['Mehrabad Terminal 6', 'ترمینال ۶ مهرآباد', 'airport',
    'Arrivals · Meeting point and taxis', 'THR T6 Terminal 6 پرواز ورودی ترمینال شش',
    t6, 4, -23, 0, 0, 0.16],
  ['Mehrabad · Baggage Claim', 'تحویل بار مهرآباد', 'airport',
    'Terminal 6 · Arrivals carousel', 'T6 luggage reclaim چمدان سالن ورودی',
    t6, -5, 25, 0, 35, -0.035],
];
export const places = visits.map(([en, fa, kind, subtitle, aliases, h, x, z]) =>
  [en, fa, ...h.world(x, z).map(Math.round), kind, subtitle, aliases]);
export function view([x, z]) {
  const i = places.findIndex(p => p[2] === x && p[3] === z);
  if (i < 0) return;
  const [, , , , , h, , , u, v, pitch] = visits[i];
  const [a, b] = h.world(u, v);
  return { p: [x, z], heading: Math.atan2(a - x, z - b), pitch };
}

// Six mapped shells in the packaged scene (the car park has two overlapping
// parts). Do not clear the neighbourhood, roads or either metro entrance.
const shells = [
  [-7150, 916, -7221, 886], [-7056, 1024, -7096, 945], [-6074, 1354, -6122, 1281],
  [-6270, 1347, -6285, 1303], [-6924, 886, -6946, 933], [-6937, 896, -6951, 847],
];
export function lot(x, z, points) {
  return shells.some(([a, b, u, v]) =>
    (Math.abs(x - a) < 3 && Math.abs(z - b) < 3) ||
    (points?.[0]?.[0] === u && points[0][1] === v));
}

export function blocked(x, z, drive = false) {
  if (x < -7300 || x > -5980 || z < 775 || z > 1480) return false;
  const pad = drive ? 0.67 : 0.14;
  for (const h of halls) {
    if (Math.abs(x - h.x) > 250 || Math.abs(z - h.z) > 200) continue;
    const [u, v] = h.local(x, z);
    if (drive && Math.abs(u) < 3 && Math.abs(v) < 1) return true;
    for (const { x: a, z: b, w, d } of h.props) {
      if (Math.abs(u - a) < w / 2 + pad && Math.abs(v - b) < d / 2 + pad) return true;
    }
    for (const [[a, b], [c, d]] of h.walls) {
      const dx = c - a, dz = d - b;
      const f = Math.max(0, Math.min(1, ((u - a) * dx + (v - b) * dz) / (dx * dx + dz * dz)));
      if ((u - a - dx * f) ** 2 + (v - b - dz * f) ** 2 < (0.22 + pad) ** 2) return true;
    }
  }
  return false;
}
