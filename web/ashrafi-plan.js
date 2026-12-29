import { rampDrives } from './ramp-plan.js';

// The marks in the guide are survey points on the driving line, not the
// centre of the paired carriageways. Keep the road id to select the right deck.
const views = [
  ['Ashrafi Esfahani Expressway', 'بزرگراه اشرفی اصفهانی', -5978, -3663, 4537377,
    'Marzdaran · Line 10 median', 'Ashrafi Esfahani Highway اشرفی اصفهانی شمال اتوبان اشرفی اصفهانی'],
  ['Ashrafi · Hemmat', 'اشرفی اصفهانی · همت', -6169, -5537, 700864917,
    'Northbound · Hemmat flyovers', 'Ashrafi Esfahani interchange'],
  ['Hemmat · Ashrafi ramp', 'رمپ همت به اشرفی اصفهانی', -6080, -5686, 37017343,
    'Climbing curve · westbound flyover', 'Ashrafi Hemmat loop تقاطع غیرهمسطح'],
  ['Ashrafi · Punak', 'اشرفی اصفهانی · پونک', -5925, -6420, 702006535,
    'Northbound · Punak approach', 'Poonak Ashrafi Esfahani'],
  ['Ashrafi · Sadeghiyeh', 'اشرفی اصفهانی · صادقیه', -5901, -2798, 1537678899,
    'Southbound · Aryashahr', 'Ashrafi Sadeghieh آریاشهر'],
];
export const ashrafiPlaces = views.map(([en, fa, x, z, , info, alias]) =>
  [en, fa, x, z, 'view', info, alias]);

export function driveView([x, z], roads) {
  const match = v => x === v[2] && z === v[3];
  const view = views.find(match) || rampDrives.find(match);
  if (!view) return;
  const road = roads.get(view[4]);
  if (!road) return;
  let best = Infinity, at;
  const l = road.line;
  for (let i = 0; i < l.length - 3; i += 3) {
    const p = [l[i] / 10, l[i + 1] / 10];
    const d = Math.hypot(p[0] - x, p[1] - z);
    if (d >= best) continue;
    best = d;
    at = { p, road: road.id, heading: Math.atan2(l[i + 3] - l[i], l[i + 1] - l[i + 4]), pitch: 0 };
  }
  return at;
}

// OSM splits the two turning flyovers from their rising and falling approaches.
export const hemmatRamps = new Set([
  37017343, 563632174, 1545105335, 563632173, 563632172, 700864919,
  1410299383, 1545105334, 31983704, 37017478,
]);

// Stops between the Sadeghiyeh and Chahar Divari approaches. Stationing
// increases northward, in metres along the city's north-south axis.
export const stops = [
  [2756, 'سازمان آب', 'Sazman Ab'],
  [3206, 'مسجد جامع', 'Masjed Jame'],
  [3729, 'مرزداران', 'Marzdaran'],
  [4881, 'باغ فیض', 'Bagh Feyz'],
  [5302, 'تیراژه', 'Tirajeh'],
  [5851, 'همت', 'Hemmat'],
  [6030, 'مخبری', 'Mokhberi'],
  [6747, 'پونک', 'Punak'],
  [7259, 'عدل', 'Adl'],
  [7548, 'آبشناسان', 'Abshenasan'],
  [8276, 'طالقانی', 'Taleghani'],
];

export function atJunction(d) {
  return Math.abs(d - 6644) < 21 || Math.abs(d - 3939) < 10 || Math.abs(d - 4994) < 19;
}

// Join the *inside edges* of the two independently sampled OSM ways.
// Equal offsets from one centreline would put buses into opposing traffic
// on the bends at Hemmat, or leave a hole over the Niayesh bridge.
export function medianPlan(sections, frame, key) {
  const sides = [[], []];
  for (const s of sections) {
    const p = frame(s);
    const side = sides[s.dz < 0 ? 1 : 0];
    for (const d of [0, s.l]) {
      const [x, y, z] = p(d, -s.half);
      side.push({ x, y, d: -z, lift: s.high });
    }
  }
  const cells = new Map();
  if (sides.some(side => !side.length)) return cells;
  for (const side of sides) side.sort((a, b) => a.d - b.d);
  const begin = Math.ceil(Math.max(...sides.map(side => side[0].d), 2550));
  const end = Math.floor(Math.min(...sides.map(side => side.at(-1).d)));
  const cuts = new Set([end]);
  for (let i = begin; i < end; i += 5) cuts.add(i);
  for (const [d] of stops) for (const k of [-22, -18, 18, 22]) cuts.add(d + k);
  const cursor = [0, 0];
  function edge(side, i, d) {
    while (cursor[i] + 2 < side.length && side[cursor[i] + 1].d <= d) cursor[i]++;
    const a = side[cursor[i]], b = side[cursor[i] + 1];
    const t = (d - a.d) / (b.d - a.d || 1);
    return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t,
      lift: Math.max(a.lift, b.lift) };
  }
  let prev;
  for (const d of [...cuts].sort((a, b) => a - b)) {
    const [w, e] = sides.map((s, i) => edge(s, i, d));
    const half = (e.x - w.x) * 0.5;
    const x = w.x + half;
    const island = Math.max(0.13, half - 3.47);
    const point = (r, h = 0) => [x + r, (w.y + e.y) * 0.5 + (e.y - w.y) * r / (2 * half) + h, -d];
    const next = { d, x, half, island, point, lift: Math.max(w.lift, e.lift) };
    if (prev) {
      const k = key(x, -d);
      if (!cells.has(k)) cells.set(k, []);
      cells.get(k).push([prev, next]);
    }
    prev = next;
  }
  return cells;
}
