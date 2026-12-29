// Half extents in the city metre grid. The arrival point is on the public
// approach rather than at the POI centroid, which is often inside a wall.
export const malls = [
  {
    id: 'palladium',
    name: 'Palladium Mall',
    fa: 'پالادیوم',
    x: 1185,
    z: -10832,
    w: 24,
    d: 20,
    h: 40,
    angle: 0.27,
  },
  {
    id: 'kourosh',
    name: 'Kourosh Mall',
    fa: 'مجتمع کوروش',
    x: -7786,
    z: -4270,
    w: 31,
    d: 47,
    h: 30,
    angle: -0.15,
  },
  {
    id: 'iran',
    name: 'Iran Mall',
    fa: 'ایران مال',
    x: -18768,
    z: -6007,
    w: 285,
    d: 134,
    h: 36,
    angle: 0,
  },
  {
    id: 'opal',
    name: 'Opal Shopping Center',
    fa: 'اُپال',
    x: -4398,
    z: -8558,
    w: 40,
    d: 34,
    h: 60,
    angle: 0.21,
  },
];
export const historic = [
  ['Golestan Palace', 1866, 2170, 38, 12, 'palace'],
  ['National Museum of Iran', 1300, 1450, 29, 25, 'iwan'],
  ['Niavaran Palace', 6626, -12397, 24, 21, 'modern'],
  ['Saadabad Palace', 1980, -13005, 27, 17, 'white'],
  ['Tehran City Theater', 528, -101, 25, 25, 'theater'],
  ['National Garden Gate', 1528, 1547, 20, 3, 'gate'],
  ['Masoudieh Palace', 2561, 1158, 20, 11, 'qajar'],
  ['Ferdows Garden', 2017, -11329, 17, 13, 'garden'],
  ['Time Museum', 1746, -11722, 12, 10, 'clock'],
  ['Tehran Grand Bazaar', 2099, 3141, 15, 51, 'bazaar'],
  ['Carpet Museum of Iran', -862, -1538, 27, 15, 'loom'],
  ['Tehran Museum of Contemporary Art', -888, -1274, 30, 18, 'wind'],
  ['Azadi Stadium', -11267, -2715, 137, 176, 'stadium'],
  ['Tehran Book Garden', 2862, -5779, 87, 28, 'books'],
  ['Abgineh Glassware and Ceramic Museum', 1361, 731, 11, 11, 'qajar'],
  ['Shah Abdol-Azim Shrine', 3330, 12200, 28, 21, 'shrine'],
  ['Tehran Railway Station', -405, 4590, 53, 18, 'railway'],
].map(([name, x, z, w, d, id]) => ({ name, x, z, w, d, id, angle: 0 }));
export const sites = [...malls, ...historic];
export function local(s, x, z) {
  const c = Math.cos(s.angle),
    t = Math.sin(s.angle);
  return [(x - s.x) * c - (z - s.z) * t, (x - s.x) * t + (z - s.z) * c];
}
export function world(s, u, v) {
  const c = Math.cos(s.angle),
    t = Math.sin(s.angle);
  return [s.x + u * c + v * t, s.z - u * t + v * c];
}
export function covers(s, x, z, pad = 0) {
  if (Math.abs(x - s.x) > s.w + s.d + pad || Math.abs(z - s.z) > s.w + s.d + pad) return false;
  const [u, v] = local(s, x, z);
  if (s.id === 'iran') return Math.abs(u) < 285 + pad && v > -78 - pad && v < 210 + pad;
  return Math.abs(u) < s.w + pad && Math.abs(v) < s.d + pad;
}
export function siteView(p) {
  const [x, z] = p;
  if (Math.hypot(x + 18768, z + 6007) < 3) return { p: [-18773, -5955], heading: 0, pitch: 0.16 };
  if (Math.hypot(x + 19004, z + 5964) < 3)
    return { p: [-18979, -5964], heading: -Math.PI / 2, pitch: 0.08 };
  for (const s of sites) {
    if (!covers(s, x, z, 1)) continue;
    if (s.id === 'iran') return { p: [-18607, -5778], heading: 0, pitch: 0.28 };
    if (s.id === 'stadium') return { p: [s.x, s.z + 73], heading: 0, pitch: 0.09 };
    const setback = s.h ? Math.min(23, s.w * 0.72) : Math.min(39, s.w * 1.21);
    return { p: world(s, 0, s.d + setback), heading: -s.angle, pitch: s.h ? 0.32 : 0.24 };
  }
}
export function siteBlocked(x, z, drive) {
  for (const s of sites) {
    if (!covers(s, x, z, 0.17)) continue;
    const [u, v] = local(s, x, z),
      a = Math.abs(u),
      b = Math.abs(v);
    if (s.id === 'stadium') return drive || Math.hypot(a / 103, b / 138) > 1;
    if (s.id === 'theater') return Math.hypot(a, b) < s.w;
    if (s.id === 'gate') return drive || a > 3.1;
    if (s.id === 'bazaar') return drive || a > 3;
    if (!s.h || drive) return true;
    if (s.id === 'iran') {
      const pool = a < 2.8 && b < 39;
      const arcade = Math.abs(v - 43) < 7.5 && u > -277 && u < 170;
      const gate = Math.abs(u - 161) < 8 && v > 39;
      return pool || !(arcade || gate || (a < 16 && v < 55 && v > -69));
    }
    if (v > s.d - 0.94) return a > 3.32;
    return v < -s.d + 1.6 || a > 14.1 || (a > 4.42 && a < 8.4 && v > -6 && v < 6);
  }
}
