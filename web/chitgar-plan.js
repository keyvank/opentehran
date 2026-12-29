// Survey coordinates, in the same east/south metre grid as the street packets.
// The water outline includes the necks of the Tunb and eastern peninsulas.
export const level = 81.25;
export let lake;
let loading;
export const nearLake = (x, z, pad = 0) =>
  x > -17615 - pad && x < -16000 + pad && z > -5700 - pad && z < -4310 + pad;

export function lakeMap(c, view) {
  if (!lake) return;
  if (view) {
    const [x, z] = view.project(-16800, -5070);
    const margin = 1150 / view.scale;
    if (x < -margin || x > view.w + margin || z < -margin || z > view.h + margin) return;
  }
  function trace(line) {
    c.beginPath();
    for (const p of line) c.lineTo(...(view ? view.project(...p) : p));
  }
  c.save();
  trace(lake.shore);
  c.fillStyle = view ? '#389eca' : '#186684';
  c.fill();
  if (!view || view.scale < 9) {
    c.lineWidth = view ? Math.max(1.3, 3 / view.scale) : 4;
    c.strokeStyle = view ? '#47976d' : '#6db397';
    trace(lake.walk);
    c.stroke();
    c.strokeStyle = '#d7bd88';
    for (const line of lake.piers) {
      trace(line);
      c.stroke();
    }
  }
  c.restore();
}

const visits = [
  ['Chitgar Lake', 'دریاچه چیتگر', -17071, -5176, 'lake', -17465, -5154, -16940, -5580, -0.069,
    'West harbour · Persian Gulf Martyrs Lake', 'دریاچه شهدای خلیج فارس دریاچه خلیج فارس Chitgar Daryacheh'],
  ['Bamland Mall', 'بام لند', -16146, -4944, 'shop', -16175, -5009, -16144, -4972, 0.084,
    'Lakefront shops and restaurant terraces', 'Bam Land باملند مرکز خرید بام لند'],
  ['Chitgar · Wave Bridge', 'گذر موج', -16795, -4439, 'view', -16817, -4462, -16775, -4455, 0.046,
    'South shore · Timber arches', 'پل موج Mowj'],
  ['Chitgar · East Pier', 'اسکله شرقی دریاچه', -16426, -5409, 'view', -16406, -5417, -16438, -5400, -0.05,
    'Boat rentals and floating pontoons', 'قایقرانی'],
  ['Chitgar · Ferris Wheel', 'چرخ و فلک دریاچه چیتگر', -16360, -5432, 'fair',
    -16388, -5398, -16360, -5432, 0.37, 'East funfair and the big wheel', 'شهربازی'],
  ['Chitgar · North Beach', 'ساحل شمالی دریاچه چیتگر', -17100, -5624, 'view',
    -17123, -5582, -17298, -5523, -0.049, 'Pebble beach, jets and islands', 'ساحل سنگی'],
  ['Chitgar · Greater Tunb', 'جزیره تنب بزرگ', -16900, -5513, 'view',
    -16901, -5502, -17305, -5560, -0.042, 'Island garden · North shore', 'تنب بزرگ'],
  ['Chitgar · Lesser Tunb', 'جزیره تنب کوچک', -17378, -5512, 'view',
    -17375, -5503, -16900, -5513, -0.03, 'Memorial garden · Northwest shore', 'تنب کوچک'],
  ['Chitgar · Cycleway', 'پیست دوچرخه سواری چیتگر', -17099, -5756, 'view',
    -17081, -5752, -17017, -5745, 0.04, 'Northern cycle track', 'دوچرخه‌سواری'],
  ['Chitgar · Eastern peninsula', 'دماغه شرقی دریاچه چیتگر', -16490, -5148, 'view',
    -16530, -5148, -16360, -5432, 0.01, 'Across the water to the wheel and towers', 'دریاچه'],
];
export const lakePlaces = visits.map(([en, fa, x, z, k, , , , , , text, alias]) =>
  [en, fa, x, z, k, text, alias]);

export function lakeView([x, z]) {
  const place = visits.find(v => Math.hypot(v[2] - x, v[3] - z) < 1.5);
  if (place) {
    const [, , , , , a, b, u, v, pitch] = place;
    return { p: [a, b], heading: Math.atan2(u - a, b - v), pitch };
  }
  // A dropped pin in open water should arrive at a usable shore.
  if (inWater(x, z) && !onPier(x, z)) {
    const { p } = closest(lake.walk, x, z);
    return { p, heading: Math.atan2(x - p[0], p[1] - z), pitch: -0.04 };
  }
}

export function contains(path, x, z) {
  let inside = false;
  for (let i = 1; i < path.length; i++) {
    const [a, b] = path[i - 1], [c, d] = path[i];
    if ((b > z) !== (d > z) && x < a + (c - a) * (z - b) / (d - b)) inside = !inside;
  }
  return inside;
}

export function closest(path, x, z) {
  let best = Infinity, px, pz;
  for (let i = 1; i < path.length; i++) {
    const [a, b] = path[i - 1], u = path[i][0] - a, v = path[i][1] - b;
    const t = Math.max(0, Math.min(1, ((x - a) * u + (z - b) * v) / (u * u + v * v || 1)));
    const r = a + t * u, s = b + t * v;
    const d = (x - r) ** 2 + (z - s) ** 2;
    if (d < best) {
      best = d;
      px = r;
      pz = s;
    }
  }
  return { distance: Math.sqrt(best), p: [px, pz] };
}
export const inWater = (x, z) => !!lake && nearLake(x, z) && contains(lake.shore, x, z);
export const onPier = (x, z) => lake.piers.some(path => closest(path, x, z).distance < 1.55);
export function lakeBlocked(x, z, drive) {
  if (!lake || !nearLake(x, z)) return;
  if (onPier(x, z)) return drive;
  if (inWater(x, z)) return true;
  if (drive && (contains(lake.walk, x, z) || closest(lake.walk, x, z).distance < 4.65)) return true;
  if (lake.bam.some(path => contains(path, x, z))) return true;
  if (Math.hypot(x + 16360, z + 5432) < 8.5) return true;
  if (closest(lake.walk, x, z).distance < 2.66) return false;
}
export function lakeLot(points) {
  if (!lake || !nearLake(...points[0], 80)) return false;
  const [a, b] = points[0];
  if ((a > -16203 && a < -16131 && b > -5185 && b < -4796) ||
      (Math.abs(a + 16800) < 64 && Math.abs(b + 4451) < 34) ||
      (Math.abs(a + 17103) < 21 && Math.abs(b + 5737) < 31)) return true;
  return points.some(([x, z]) => inWater(x, z) ||
    lake.bam.some(path => closest(path, x, z).distance < 1.55 || contains(path, x, z)) ||
    closest(lake.walk, x, z).distance < 4);
}

// Keep the DEM and CPU sampler in agreement across the basin. DEM pixels
// include tall buildings along the bank; a lake must have a single datum.
export async function levelLake(field, width, step) {
  loading ??= fetch('/assets/chitgar.json').then(r => {
    if (!r.ok) throw Error('Missing Chitgar survey');
    return r.json();
  });
  lake = await loading;
  lake.piers.push([[-17501, -5115], [-17477, -5144], [-17458, -5161]],
    [[-17493, -5125], [-17475, -5110]], [[-17478, -5143], [-17460, -5128]]);
  for (let x = -17728; x <= -15904; x += step) for (let z = -5792; z <= -4224; z += step) {
    const d = inWater(x, z) ? 0 : closest(lake.shore, x, z).distance;
    if (d >= 104) continue;
    const t = Math.min(1, (104 - d) / 57);
    const i = (z / step + 760) * width + x / step + 960;
    field[i] += (level - field[i]) * t * t * (3 - 2 * t);
  }
}
