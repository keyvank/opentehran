// Coordinates in the game's metre grid. The square's pin is the existing
// sculpture (square-plan.js); Darband itself opens much further up the walk.
export const bounds = [2035, -17270, 2760, -14135];

export const places = [
  ['Sarband Square', 'میدان سربند', 2414, -14194, 'square',
    'Meet the mountaineer at the foot of the Darband trail', 'Darband Mountaineer Mojassameh مجسمه کوهنورد'],
  ['Darband Chairlift', 'تله سیژ دربند', 2373, -14215, 'mountain',
    'The open chairs leave Sarband for the ridge above Pas Ghaleh', 'Telesiege Tele Sij تله‌سیژ'],
  ['Koohsar Darband', 'سفره‌خانه کوهسار دربند', 2428, -14240, 'food',
    'Follow the fruit stalls to the teahouse at the bend', 'Kuhsar restaurant'],
  ['Bagh-e Behesht Restaurant', 'رستوران باغ بهشت', 2348, -14416, 'food',
    'Orange balconies, flower pots and a waterfall on the hillside', 'Baghe Behesht Darband باغ‌بهشت'],
  ['Koohpaye Restaurant', 'رستوران کوهپایه', 2377, -14441, 'food',
    'Across the river to the garden arcades and globe lamps', 'Kuhpaye Koohpayeh'],
  ['Darband', 'دربند', 2367, -14491, 'mountain',
    'Mountain cafés and lanterns on the riverside walk to Shirpala', 'Dar Band Sarband رودخانه دربند'],
  ['Kooh Nama Café', 'کافه کوه‌نما', 2379, -14525, 'cafe',
    'Carpeted platforms on the far bank above the footbridge', 'Koohnama کوه نما'],
  ['Javanan Restaurant', 'رستوران جوانان', 2362, -14554, 'food',
    'A timber balcony beside the path to Pas Ghaleh', 'Javanan Darband'],
  ['Sheydaei Café', 'کافه شیدایی', 2442, -14734, 'cafe',
    'Tea under the trees at the great bend of the Darband River', 'Sheydaee Sheydaei Darband'],
  ['Safa Café', 'کافه صفا', 2326, -14884, 'cafe',
    'A garden café at the meeting of the mountain streams', 'Safa Darband'],
  ['Spilet Restaurant', 'رستوران اسپیلت', 2238, -14937, 'food',
    'Stop at the red-roofed lodge above the boulder gardens', 'Espilet Darband'],
  ['Pas Ghaleh', 'پس قلعه', 2112, -15111, 'mountain',
    'Mountain village lanes between Sarband and Shirpala', 'Pas Qaleh Pasqaleh Pasghaleh پس‌قلعه'],
  ['Dogholou Falls', 'آبشار دوقلو', 2627, -17169, 'mountain',
    'Two ribbons of snowmelt below the Shirpala shelter', 'Twin Falls Dogholu Darband'],
  ['Shirpala Shelter', 'پناهگاه شیرپلا', 2675, -17209, 'mountain',
    'The high refuge above the falls on the ascent of Tochal', 'Shir Pala Shirpala پناهگاه کوهستانی'],
  ['Roast Restaurant', 'رستوران رست', 2389, -14226, 'food',
    'Grill by the chairlift and the square’s mountain fruit stalls', 'Roast Darband'],
  ['Pedarbozorg Restaurant', 'رستوران پدربزرگ', 2162, -15004, 'food',
    'A timber teahouse on the lower approach to Pas Ghaleh', 'Pedar Bozorg Darband'],
  ['Narvan Restaurant', 'رستوران نارون', 2124, -15158, 'food',
    'Village garden arches at the path above the river', 'Narvan Pas Ghaleh'],
];

// Arrival, point of interest in the frame and upward tilt (radians).
const views = [
  [2415, -14184, 2414, -14194, 0.047],
  [2375, -14203, 2372, -14217, 0.43],
  [2409, -14235, 2418, -14243, 0.14],
  [2371, -14420, 2349, -14419, 0.42],
  [2364, -14442, 2382, -14443, 0.15],
  [2367.3, -14492, 2373, -14518, 0.125],
  [2363, -14519, 2377, -14531, 0.145],
  [2351, -14547, 2363, -14555, 0.18],
  [2415, -14734, 2436, -14734, 0.49],
  [2327, -14870, 2326, -14885, 0.51],
  [2223, -14920, 2236, -14933, 0.33],
  [2120, -15107, 2115, -15131, 0.11],
  [2633, -17147, 2627, -17172, 0.65],
  [2673, -17164, 2672, -17190, 0.62],
  [2402, -14210, 2395, -14220, 0.37],
  [2177, -14998, 2167, -15004, 0.41],
  [2112, -15149, 2126, -15157, 0.26],
];
export function view([x, z]) {
  const i = places.findIndex(([, , a, b]) => Math.abs(x - a) < 1 && Math.abs(z - b) < 1);
  if (i < 0) return;
  const [u, v, tx, tz, pitch] = views[i];
  return { p: [u, v], heading: Math.atan2(tx - u, v - tz), pitch };
}

// u = along the façade as seen from outside, v = towards the visitor.
export function frame(x, z, degrees = 0) {
  const a = degrees * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
  const at = (u, v) => [x + c * u + s * v, z - s * u + c * v];
  return { x, z, c, s, at };
}
export function span([x, z], [a, b]) {
  return { ...frame(x, z, Math.atan2(z - b, a - x) * 180 / Math.PI), length: Math.hypot(a - x, b - z) };
}

// Shells are anchored on the front edge; paths, foregrounds and open pergolas
// are deliberately not part of their collision footprints.
export const houses = [
  // section, frontage, yaw, width, depth, storeys, sign, type
  [0, 2401, -14185, -36, 7, 5, 1, 'police', 'patrol'],
  [0, 2426, -14200, -66, 10, 7, 2, 'gear', 'shop'],
  [0, 2395, -14220, 34, 14, 11, 2, 'roast', 'shop'],
  [0, 2420, -14241, -52, 14, 10, 2, 'koohsar', 'house'],
  [0, 2396, -14251, 65, 15, 9, 2, 'juice', 'shop'],
  [0, 2386, -14282, 88, 12, 8, 1, 'nuts', 'shop'],
  [0, 2398, -14285, -88, 18, 8, 2, 'tea', 'house'],
  [0, 2371, -14312, 62, 10, 7, 2, 'ash', 'house'],
  [1, 2374, -14357, 91, 13, 9, 2, 'fruit', 'shop'],
  [1, 2348, -14416, 90, 24, 10, 3, 'behesht', 'terraces'],
  [1, 2383, -14443, -90, 23, 13, 2, 'koohpaye', 'arcade'],
  [1, 2357, -14452, 90, 10, 6, 1, 'fruit', 'shop'],
  [1, 2361, -14484, 105, 10, 7, 1, 'ash', 'shop'],
  [1, 2360, -14511, 86, 15, 7, 2, 'tea', 'house'],
  [1, 2383, -14526, -76, 15, 8, 1, 'nama', 'house'],
  [1, 2363, -14555, -78, 13, 9, 2, 'javanan', 'house'],
  [2, 2436, -14734, -90, 16, 10, 2, 'sheydaei', 'house'],
  [2, 2326, -14885, 0, 14, 10, 2, 'safa', 'arcade'],
  [2, 2234, -14933, -50, 16, 9, 2, 'spilet', 'house'],
  [3, 2167, -15004, 75, 12, 10, 2, 'pedar', 'house'],
  [3, 2125, -15084, 83, 15, 7, 2, 'fruit', 'shop'],
  [3, 2106, -15100, 67, 13, 10, 2, 'gear', 'shop'],
  [3, 2109, -15131, 92, 15, 9, 2, 'bakery', 'house'],
  [3, 2128, -15138, -92, 15, 8, 2, 'tea', 'house'],
  [3, 2126, -15157, -61, 11, 7, 2, 'narvan', 'arcade'],
  [3, 2110, -15164, 10, 13, 6, 1, 'koohestan', 'house'],
  [4, 2672, -17190, -8, 45, 10, 3, 'shelter', 'refuge'],
  [4, 2679, -17199, -8, 15, 25, 2, 'shelter', 'wing'],
  [0, 2366, -14212, 42, 5, 4, 1, 'tickets', 'booth'],
].map(([section, x, z, a, w, d, n, sign, type]) =>
  ({ ...frame(x, z, a), section, w, d, n, sign, type }));

// Separate raised carpet takhts leave the ground between them walkable.
export const seats = [
  [0, 2416, -14235, -45], [0, 2418, -14238, -45],
  [1, 2353, -14408, 88], [1, 2353, -14423, 94],
  [1, 2379, -14451, -85], [1, 2380, -14435, -78],
  [1, 2369, -14489, -65], [1, 2372, -14496, -72],
  [1, 2364, -14508, 76], [1, 2363, -14516, 98],
  [1, 2379, -14531, -72], [1, 2377, -14526, -62],
  [1, 2358, -14557, -77], [1, 2358, -14561, -80],
  [2, 2425, -14728, -74], [2, 2426, -14741, -109],
  [2, 2321, -14882, 24], [2, 2331, -14882, -12],
  [2, 2229, -14933, -54], [3, 2170, -15008, 82],
  [3, 2116, -15142, 75], [3, 2124, -15152, -80],
].map(([section, x, z, a]) => ({ section, ...frame(x, z, a) }));

// Short footbridges at the river crossings and the restaurant entrances.
export const bridges = [
  [1, 2366, -14441, 2378, -14444], [1, 2362, -14476, 2365, -14484],
  [1, 2366, -14522, 2374, -14531], [1, 2362, -14528, 2360, -14539],
  [2, 2387, -14702, 2388, -14714], [2, 2405, -14734, 2416, -14734],
  [2, 2363, -14756, 2356, -14769], [2, 2345, -14812, 2353, -14823],
  [2, 2327, -14875, 2326, -14884], [2, 2303, -14870, 2291, -14874],
  [2, 2220, -14925, 2230, -14931], [3, 2144, -15073, 2146, -15082],
  [3, 2137, -15111, 2130, -15117], [3, 2095, -15166, 2095, -15176],
].map(([section, x, z, a, b]) => ({ section, ...span([x, z], [a, b]) }));

export const lift = span([2373, -14215], [2174, -14770]);
export const pylons = [0, 18, 67, 136, 211, 286, 360, 427, 503, 559, 577, lift.length];

// Retaining wall segments, set back from the shoulders of the mapped path.
export const walls = [
  [0, 2407, -14257, 2396, -14273, 1.15], [0, 2396, -14298, 2380, -14322, 1.08],
  [1, 2374, -14335, 2374, -14349, 0.95], [1, 2368, -14385, 2357, -14401, 1.23],
  [1, 2349, -14429, 2349, -14440, 0.72], [1, 2358, -14467, 2358, -14459, 0.68],
  [2, 2354, -14582, 2346, -14621, 1.42], [2, 2346, -14622, 2356, -14661, 1.3],
  [2, 2391, -14701, 2392, -14715, 0.56], [2, 2417, -14736, 2433, -14737, 0.62],
  [2, 2352, -14788, 2352, -14805, 0.92], [2, 2367, -14832, 2367, -14840, 0.68],
  [3, 2185, -14951, 2179, -14973, 1.24], [3, 2171, -15012, 2146, -15052, 1.19],
  [3, 2130, -15089, 2130, -15108, 0.83], [3, 2111, -15120, 2111, -15131, 0.88],
  [4, 2654, -17187, 2668, -17185, 0.74], [4, 2676, -17184, 2692, -17181, 0.74],
].map(([section, x, z, a, b, h]) => ({ section, h, ...span([x, z], [a, b]) }));

const cliffs = [
  [[2367,-14265],[2370,-14297],[2358,-14323]],
  [[2350,-14388],[2338,-14446],[2341,-14469],[2344,-14502],[2399,-14518],[2384,-14563]],
  [[2321,-14616],[2360,-14606],[2323,-14657],[2374,-14656],[2414,-14702],[2448,-14737],
    [2375,-14779],[2331,-14806],[2379,-14844],[2301,-14893],[2255,-14880],[2247,-14947]],
  [[2206,-14962],[2199,-14983],[2185,-15052],[2163,-15112],[2156,-15158]],
  [[2610,-17169],[2641,-17170],[2650,-17175],[2698,-17180],[2703,-17204],[2616,-17199]],
];
export const outcrops = cliffs.map((reach, section) => reach.flatMap(([x, z], i) =>
  Array.from({ length: section === 4 ? 6 : 4 }, (_, j) => {
    const seed = i * 41 + j * 3.8;
    const r = (section === 4 ? 5.6 : 4.5) * (1 + 0.31 * Math.sin(seed));
    return [x + r * Math.cos(seed), z + r * Math.sin(seed), r, seed];
  })));

// Only these mapped shells are replaced. First-vertex IDs from buildings=2,
// with centre fallbacks for callers without the source polygon.
const remodel = [
  [2404, -14186, 2408.5, -14187], [2399, -14188, 2397, -14191.7],
  [2418, -14201, 2425.5, -14200.5], [2366, -14222, 2370.5, -14222.5],
  [2403, -14223, 2395.5, -14220.25], [2374, -14230, 2389.3, -14232.8],
  [2418, -14239, 2419, -14234.5], [2431, -14239, 2430, -14235.5],
  [2419, -14258, 2419.44, -14244.67], [2388, -14241, 2388.5, -14255.25],
  [2406, -14265, 2402.625, -14288.375], [2383, -14267, 2379.5, -14274],
  [2378, -14298, 2375, -14300.5], [2381, -14307, 2375.4, -14310.4],
  [2370, -14309, 2363, -14306], [2378, -14571, 2378.4, -14558],
  [2417, -14729, 2420.25, -14737.5], [2432, -14743, 2434, -14741],
  [2327, -14885, 2324.5, -14883.25], [2224, -14941, 2227.25, -14935.75],
  [2154, -15009, 2161, -15004.25], [2673, -17225, 2675.62, -17208.23],
];
export function lot(x, z, points) {
  if (z > -14160 || (z < -14340 && z > -14520) || (z < -14590 && z > -14710) ||
      (z < -15030 && z > -17160)) return false;
  if (points?.length) return remodel.some(([a, b]) => points[0][0] === a && points[0][1] === b);
  return remodel.some(([, , a, b]) => Math.abs(a - x) < 0.8 && Math.abs(b - z) < 0.8);
}

// Use the very same local frames for collisions, independent of lazy loading.
const bins = new Map();
const cell = (x, z) => Math.floor(x / 32) * 2048 + Math.floor(z / 32);
function solid(f, u, v, w, d) {
  const [x, z] = f.at(u, v), shape = { x, z, c: f.c, s: f.s, w: w / 2, d: d / 2 };
  const r = Math.hypot(w, d) / 2 + 0.85;
  for (let a = Math.floor((x - r) / 32); a <= Math.floor((x + r) / 32); a++)
    for (let b = Math.floor((z - r) / 32); b <= Math.floor((z + r) / 32); b++) {
      const key = a * 2048 + b;
      if (!bins.has(key)) bins.set(key, []);
      bins.get(key).push(shape);
    }
}
for (const f of houses) {
  solid(f, 0, -f.d / 2, f.w, f.d);
  if (f.type === 'shop') solid(f, 0, 0.54, f.w - 0.8, 1.1);
  if (f.type === 'terraces') solid(f, 6.8, 1.4, 7, 3.2);
}
for (const f of seats) solid(f, 0, 0, 3, 2.45);
for (const f of bridges) {
  for (const sign of [-1, 1]) solid(f, f.length / 2, sign * 1.62, f.length, 0.14);
}
for (const f of walls) solid(f, f.length / 2, 0, f.length, 0.33);
for (const u of pylons) solid(lift, u, 0, 0.95, 0.95);
for (const reach of outcrops) for (const [x, z, r] of reach)
  solid(frame(x, z), 0, 0, 1.42 * r, 1.58 * r);
solid(frame(2627, -17169), 0, -4, 20, 12);
solid(frame(2346, -14435), 0, 0, 10, 12);

export function blocked(x, z, drive = false) {
  const list = bins.get(cell(x, z));
  if (!list) return false;
  const pad = drive ? 0.78 : 0.13;
  for (const q of list) {
    const dx = x - q.x, dz = z - q.z;
    if (Math.abs(dx * q.c - dz * q.s) <= q.w + pad &&
        Math.abs(dx * q.s + dz * q.c) <= q.d + pad) return true;
  }
  return false;
}
