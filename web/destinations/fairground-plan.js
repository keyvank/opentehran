// Metres, clockwise in the XZ plane. The front door of a rectangular
// pavilion is on +v. Keep the survey independent of scene/terrain loading.
export const bounds = [-975, -10170, 1272, -9740];
export const frames = {
  south: [257.5, -9785, 0.035],
  west: [-598, -9758, 1.337],
  melal: [-476, -9786, -0.224],
  tehran: [-102, -9888, -0.215],
  milad: [-64, -9967, -0.431],
  nations: [265, -10065, 0],
  mosque: [189.8, -10003, Math.PI + 0.698],
  expo: [280, -10098, 0],
  azadi: [-916, -9989, 0],
  independence: [1164, -10047, Math.PI + 0.091],
  east: [1235, -10018.5, Math.PI + 0.091],
};

// Half-spans, door setback from centre and the show on the floor.
export const halls = {
  38: [-192, -9913, -0.218, 38, 33, 'rugs'],
  35: [-132, -9816, Math.PI - 0.209, 36, 26, 'power'],
  44: [-89, -10064, -0.178, 40, 17, 'sea'],
  6: [137, -9955, -0.55, 19.5, 41, 'cities'],
  27: [219.5, -9927.8, Math.PI + 0.366, 26, 19, 'clay'],
  7: [204, -9879, 0.48, 34, 18, 'flowers'],
};

// Smaller, non-enterable pavilions. Each entry replaces only its own shell.
// The A–F pairs follow the inside bend of the eastern exhibition road.
export const wings = [
  [-305, -9926, -0.23, 50.5, 29, '38B'],
  [-303, -9872, Math.PI - 0.23, 36.3, 16, '38A'],
  [-225, -10032, -0.165, 34.6, 36.5, '41'],
  [-157, -10043, -0.172, 22, 36.5, '40'],
  [-408, -9837.8, -0.23, 19.5, 8.44, '23'],
  [-420, -9876, 1.35, 15, 8.6, '21'],
  [-393, -9905, 1.35, 18, 12, '20'],
  [-373, -9866, -0.217, 12, 19, '22'],
  [301, -9910, 0.02, 14.2, 8, '25A · 26A'],
  [339, -9915, -0.198, 14.8, 7.7, '25B · 26B'],
  [381, -9928, -0.434, 20.5, 7.7, '25C · 26C'],
  [425, -9962, -0.845, 20.4, 7.5, '25D · 26D'],
  [450, -10000, -1.12, 13, 7.6, '25E · 26E'],
  [462, -10035, -1.36, 14, 7.5, '25F · 26F'],
];

export function world([x, z, a], u, v) {
  return [x + u * Math.cos(a) - v * Math.sin(a), z + u * Math.sin(a) + v * Math.cos(a)];
}

// Eye and aim are in the same frame as the architecture, including the two
// staggered hotels at Parkway. The southern and western access lanes stay open.
const stops = [
  ['south', [257, -9785], [-2.9, 22], [-4.9, -8], 0.193,
    'Tehran International Permanent Fairground', 'محل دائمی نمایشگاه‌های بین‌المللی تهران',
    'fair', 'South Gate · Walk north up Hafez to the pavilions',
    'Tehran International Exhibition Centre Iran Fair Expo International Fairgrounds درب جنوبی نمایشگاه بین المللی تهران'],
  ['west', [-598, -9758], [2, 17.5], [0, -1], 0.17,
    'Tehran Fairground · West Gate', 'ورودی غربی نمایشگاه بین‌المللی تهران',
    'fair', 'Western entrance · The avenue to Melal Square', 'Western Gate درب غربی نمایشگاه'],
  ['melal', [-480, -9786], [-24, 1], [0, 0], 0.112,
    'Melal Square', 'میدان ملل نمایشگاه', 'park', 'Fairground · The west garden and flag walk',
    'Nations Square نمایشگاه بین المللی'],
  ['tehran', [-104, -9888], [15, 8], [0, 0], 0.098,
    'Tehran Square · Fairground', 'میدان تهران نمایشگاه', 'square',
    'The fountain between Milad and Hall 38', 'Meydan Tehran نمایشگاه بین‌المللی تهران'],
  [38, [-185, -9909], [5, 47], [0, 30], 0.196,
    'Tehran Fairground · Hall 38', 'سالن ۳۸ نمایشگاه تهران', 'fair',
    'Tehran Street · Persian rugs beneath the steel vault', 'Iran carpet exhibition سالن فرش 38 نمایشگاه'],
  [35, [-120, -9818], [-4, 42], [0, 23], 0.158,
    'Tehran Fairground · Hall 35', 'سالن ۳۵ نمایشگاه تهران', 'fair',
    'Tehran Street · Energy and wind machines', 'Iran energy exhibition سالن انرژی 35 نمایشگاه'],
  [44, [-90, -10073], [3, 32], [0, 12], 0.156,
    'Persian Gulf Hall', 'سالن خلیج فارس نمایشگاه', 'fair',
    'Hall 44 · Boats and navigation', 'Khalij Fars International Exhibition Hall 44 سالن ۴۴ نمایشگاه'],
  ['milad', [-63, -9961], [1, 38], [0, 20], 0.148,
    'Milad Hall · Tehran Fairground', 'سالن میلاد نمایشگاه بین‌المللی تهران', 'theater',
    'The concert hall · Walk the centre aisle to the grand piano',
    'Milad Concert Hall سالن کنسرت میلاد نمایشگاه'],
  ['nations', [100, -10097], [-169, 41], [-170, 8], 0.144,
    'Hall of Nations', 'سالن ملل نمایشگاه', 'fair',
    'Hall 5 · Follow the curved gallery to the north portico',
    "Nation's Hall Melal Hall Tehran International Exhibition سالن ۵ نمایشگاه"],
  ['mosque', [192, -9999], [9, 29], [0, 0], 0.266,
    'Hazrat Ibrahim Mosque', 'مسجد حضرت ابراهیم نمایشگاه', 'landmark',
    'Fairground · Stepped roof and courtyard pool', 'Masjed Ebrahim مسجد نمایشگاه بین‌المللی'],
  ['expo', [280, -10098], [-29, -30], [0, 0], 0.087,
    'Expo Square', 'میدان اکسپو', 'view',
    'Tehran Fairground · Fountain and international flag promenade',
    'Expo fountain Meydan Expo میدان اکسپو نمایشگاه بین المللی'],
  ['expo', [328, -10043], [27, 38], [46, 58], 0.132,
    'Expo Square · Ceremonial Stand', 'جایگاه مراسم نمایشگاه بین‌المللی', 'landmark',
    'Lakefront · The crescent colonnade', 'Ceremonial Site Tehran نمایشگاه جایگاه تشریفات'],
  [6, [141, -9953], [0, 26], [0, 0], 0.075,
    'Tehran Fairground · Hall 6', 'سالن ۶ نمایشگاه تهران', 'fair',
    'Architecture · A walk among miniature cities', 'Tehran International Exhibition architecture نمایشگاه معماری'],
  [27, [226, -9930], [1, 34], [0, 16], 0.162,
    'Tehran Fairground · Hall 27', 'سالن ۲۷ نمایشگاه تهران', 'fair',
    'The ceramics pavilion · Glazed vessels', 'Tehran exhibition pottery نمایشگاه سفال'],
  [7, [205, -9879], [-2, 31], [0, 14], 0.192,
    'Tehran Fairground · Hall 7', 'سالن ۷ نمایشگاه تهران', 'fair',
    'South exhibition walk · The flower show', 'Tehran International Exhibition نمایشگاه گل و گیاه'],
  ['azadi', [-916, -9983], [1, 64.2], [0, 20], 0.466,
    'Parsian Azadi Hotel', 'هتل پارسیان آزادی', 'hotel',
    'Evin · The glass portico and tower on Arghavan Street', 'Hyatt Crown Tehran Azadi Grand Hotel هتل آزادی هتل هایت'],
  ['azadi', [-916, -9960], [0, 36], [0, 6], 0.062,
    'Azadi Hotel · Lobby', 'لابی هتل پارسیان آزادی', 'hotel',
    'Through the glass porch to reception and the lounge', 'Parsian Azadi Hotel لابی هتل آزادی'],
  ['independence', [1174, -10037], [0, 38], [0, 9], 0.383,
    'Parsian Esteghlal Hotel', 'هتل پارسیان استقلال', 'hotel',
    'Parkway · West Tower and main lobby', 'Parsian Esteghal Hotel International Royal Tehran Hilton هتل استقلال هیلتون'],
  ['east', [1235, -10019], [-9, 40], [0, 8], 0.345,
    'Esteghlal Hotel · East Tower', 'برج شرقی هتل استقلال', 'hotel',
    'Parkway · Amber balconies and garden arcade', 'Parsian Esteghlal East Wing برج شرقی استقلال'],
  ['independence', [1166, -10053], [0, 11], [8, 2], 0.028,
    'Esteghlal Hotel · Grand Lounge', 'گرند لانژ هتل استقلال', 'cafe',
    'West Tower · Coffee and piano in the lobby', 'Parsian Esteghlal Grand Lounge لابی هتل پارسیان استقلال'],
];
export const places = stops.map(([, [x, z], , , , en, fa, kind, sub, alias]) =>
  [en, fa, x, z, kind, sub, alias]);

export function view([x, z]) {
  for (const [site, [u, v], eye, look, pitch] of stops) {
    if (u !== x || v !== z) continue;
    const f = frames[site] || halls[site], p = world(f, ...eye), q = world(f, ...look);
    return { p, heading: Math.atan2(q[0] - p[0], p[1] - q[1]), pitch };
  }
}

// Arithmetic vertex averages in the local street packets, including the
// separately mapped podium, roof and drum wings and the 38 / Milad slivers.
const replaced = [
  [-916.3,-9983.2], [-916.8,-9988.5], [-884,-9963.9], [-953.9,-9961.6], [-919.4,-9950.2],
  [1164,-10047], [1229.8,-10020], [1181.2,-10071.8],
  [245.8,-9784], [274.2,-9778.5],
  [99.5,-10099.1], [104.2,-10033.7], [189.8,-10003], [326.2,-10041.6],
  [-60.9,-9963.1], [-76,-9994.8], [-95.7,-9960.3], [-64,-9937],
  [-189.5,-9901.2], [-231.5,-9904.5], [-126.4,-9822], [-91.4,-10071.6],
  [136.6,-9954.8], [219.5,-9927.8], [215,-9947.2], [206.9,-9875.7],
  [227.3,-9897], [175.3,-9910.3],
  [-305,-9926], [-303,-9872], [-221.8,-10010], [-228,-10046.8], [-154,-10020],
  [-160.5,-10057.2], [-408.8,-9841.9], [-417.4,-9877.2], [-392.7,-9896.8], [-375.9,-9864.9],
  [301,-9909.8], [339.3,-9915.3], [380.3,-9927.7], [424.2,-9962.4], [449.7,-10000],
  [463.6,-10035], [416.5,-9970.2], [439,-10002.3], [353.3,-9925],
];
export function lot(x, z, points) {
  if (x < bounds[0] || x > bounds[2] || z < bounds[1] || z > bounds[3]) return false;
  return replaced.some(([a, b]) => Math.abs(x - a) < 0.45 && Math.abs(z - b) < 0.45);
}

// One clear central aisle, a cross aisle and a perimeter walk in every hall.
export function stands([, , , w, d]) {
  const cells = [];
  for (const s of [-1, 1]) for (const a of w > 28 ? [9, 22] : [10])
    for (const z of d > 30 ? [-22, -9, 9, 22] : [-8, 8]) cells.push([s * a, z]);
  return cells;
}

// Local test rectangles are indexed just once, before the lazy scene loads.
const blocks = [];
function site(frame, reach, test) {
  blocks.push([...frame.slice(0, 2), Math.cos(frame[2]), Math.sin(frame[2]), reach, test]);
}
for (const f of wings) {
  site(f, f[3] + f[4], (u, v) => Math.abs(u) < f[3] + 0.2 && Math.abs(v) < f[4] + 0.2);
}
for (const f of Object.values(halls)) {
  const [, , , w, d] = f, cells = stands(f);
  site(f, w + d, (u, v, drive) => {
    if (Math.abs(u) > w + 0.3 || Math.abs(v) > d + 0.3) return false;
    return drive || Math.abs(u) > w - 0.57 || (Math.abs(v) > d - 0.47 && Math.abs(u) > 4.2) ||
      cells.some(([a, b]) => Math.abs(u - a) < 4.36 && Math.abs(v - b) < 3.27);
  });
}

site(frames.south, 20, (u, v) => Math.abs(v) < 3.8 &&
  (Math.abs(u) < 1.58 || (Math.abs(u) > 10 && Math.abs(u) < 14.8)));
site(frames.west, 18, (u, v) => Math.abs(v) < 2.8 && Math.abs(u) > 6 && Math.abs(u) < 10.1);
site(frames.melal, 30, (u, v, drive) => u*u + v*v < (drive ? 30 ** 2 : 7.65 ** 2));
site(frames.tehran, 25, (u, v, drive) => u*u + v*v < (drive ? 24 ** 2 : 6.95 ** 2));
site(frames.milad, 43, (u, v, drive) => {
  const a = Math.abs(u);
  if (a > 32.25 || Math.abs(v) > 22.25) return false;
  return drive || a > 30.95 || v < -13.1 || (v < -9.19 && a < 17.1) || (v > 21.65 && a > 4.3) ||
    (v > 10.6 && v < 11.4 && a > 3.2) ||
    (v > -9.1 && v < 8 && ((a > 2.1 && a < 12.6) || (a > 15 && a < 25.5))) ||
    (a > 14 && a < 26 && v > 14.8 && v < 17.2);
});
export const bend = [-0.154, 0.54];
site(frames.nations, 190, (u, v, drive) => {
  const r = Math.hypot(u, v), t = Math.atan2(-v, -u);
  if (r < 157.25 || r > 186.75 || t < bend[0] - 0.002 || t > bend[1] + 0.002) return false;
  if (drive || r < 158.3 || r > 185.7) return true;
  if ((t < bend[0] + 0.003 || t > bend[1] - 0.003) && Math.abs(r - 172) > 4.8) return true;
  const bay = (t - bend[0]) * 14 / (bend[1] - bend[0]);
  return Math.abs(Math.abs(r - 172) - 8.5) < 2.5 && bay > 1 && bay < 13 &&
    Math.abs(bay % 2 - 1.5) < 0.32;
});
site(frames.mosque, 36, (u, v, drive) => {
  const a = Math.abs(u);
  if (a < 20.5 && Math.abs(v) < 9.7)
    return drive || a > 19.8 || v < -8.7 || (v > 8.8 && a > 3.1);
  return (Math.abs(u + 16) < 2.5 && Math.abs(v - 12) < 2.5) ||
    (Math.abs(u + 1) < 4.5 && Math.abs(v - 30) < 8.6);
});
site(frames.expo, 92, (u, v, drive) => {
  const r = Math.hypot(u, v);
  if (r < (drive ? 53 : 27.3)) return true;
  if (u < 0 || v < 0 || r < 63 || r > 88.5) return false;
  const t = Math.atan2(v, u);
  return t > 0.397 && t < 1.337 && (drive || r > 84 ||
    (Math.abs(r - 66) < 0.67 && Math.abs((t - 0.4) * 15 - Math.round((t - 0.4) * 15)) < 0.13));
});

export const sofaSets = [[-9, 6], [-9, -1], [9, 6]];
function lounge(u, v, drive) {
  const a = Math.abs(u);
  if (a > 15.4 || v < -9.3 || v > 14.35) return false;
  if (drive || a > 14.75 || v < -8.65 || (v > 13.6 && a > 3.25)) return true;
  return (a < 5.2 && Math.abs(v + 5.1) < 1) ||
    (Math.abs(u - 9) < 2.1 && Math.abs(v + 1) < 2.1) ||
    sofaSets.some(([x, z]) => Math.abs(u - x) < 2.57 && Math.abs(v - z) < 1.7);
}
site(frames.azadi, 64, (u, v, drive) => {
  const a = Math.abs(u);
  return (a < 31 && v > -22 && v < 9) ||
    ((a - 30) ** 2 + (v - 22) ** 2 < 13.6 ** 2) ||
    (a < 30 && a > 14.8 && v > 8 && v < 29) ||
    lounge(u, v - 18, drive) ||
    (Math.abs(a - 8.7) < 0.45 && Math.abs(v - 43.5) < 0.46) ||
    (Math.abs(a - 11.5) < 3.45 && Math.abs(v - 54) < 7.1);
});
site(frames.independence, 45, (u, v, drive) => {
  const a = Math.abs(u);
  return lounge(u, v, drive) || (a < 27 && v > -9.7 && v < 9.7 && (a > 15 || v < -8.9)) ||
    (Math.abs(a - 8.5) < 0.54 && Math.abs(v - 24) < 0.52) ||
    (Math.abs(a - 17.8) < 4.45 && Math.abs(v - 24.5) < 7);
});
site(frames.east, 41, (u, v, drive) => Math.abs(u) < 26.4 &&
  (Math.abs(v) < 10.7 || (v > 10 && v < 14 && (drive || Math.abs(u / 4 - Math.round(u / 4)) < 0.11))));

export function blocked(x, z, drive = false) {
  if (x < bounds[0] || x > bounds[2] || z < bounds[1] || z > bounds[3]) return false;
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i], u = x - b[0], v = z - b[1];
    if (Math.abs(u) <= b[4] && Math.abs(v) <= b[4] &&
        b[5](u * b[2] + v * b[3], v * b[2] - u * b[3], drive)) return true;
  }
  return false;
}
