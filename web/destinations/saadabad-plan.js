// Clockwise from east in the city grid. Local +v faces out of the doorway.
export const bounds = [1920, -13192, 2246, -12310];
export function frame(x, z, angle = 0) {
  const c = Math.cos(angle), s = Math.sin(angle);
  return {
    x, z, angle,
    world: (u, v) => [x + c * u - s * v, z + s * u + c * v],
    local: (a, b) => [c * (a - x) + s * (b - z), c * (b - z) - s * (a - x)],
  };
}
export const green = frame(2013, -13080, 2.47);
export const arts = frame(2073, -12367, -2.24);
export const behzad = frame(2200, -12799, 0.1);
export const mir = frame(2126, -12733, 0.38);
export const brook = frame(2154, -12524, -1.23);

export const places = [
  ['Green Palace Museum', 'کاخ موزه سبز', 2014, -13082, 'museum',
    'Walk past the round pool and through the carved portal into the Mirror Hall',
    'Saadabad Shahvand Green Palace Kakh Sabz Reza Shah سعدآباد شهوند تالار آینه'],
  ['Saadabad Museum of Fine Arts', 'موزه هنرهای زیبای سعدآباد', 2073, -12368, 'museum',
    'Follow the flower channels under the Black Palace canopy to the picture gallery',
    'Fine Arts Museum Sa’dabad Kakh Siah کاخ اسود کاخ سیاه'],
  ['Hossein Behzad Miniature Museum', 'موزه مینیاتور استاد حسین بهزاد', 2198, -12802, 'museum',
    'Miniatures on the shaded veranda of the former Crown Prince’s palace',
    'Saadabad Master Behzad Karbas Palace کاخ کرباس کاخ ولیعهدی سعدآباد'],
  ['Mir Emad Calligraphy Museum', 'موزه خط و کتابت میرعماد', 2128, -12734, 'museum',
    'Poetry panels under a double loggia in the palace gardens',
    'MirEmad Manuscripts Saadabad Farahnaz Alireza میر عماد خوشنویسی سعدآباد'],
  ['Saadabad Garden Walk', 'گردشگاه باغ سعدآباد', 2154, -12524, 'park',
    'Cross the garden stream under the plane trees and follow the lantern path uphill',
    'Sa’adabad Palace Gardens Zafaraniyeh Saad Abad باغ سعد آباد چنارستان زعفرانیه'],
];
const shots = [
  [green, -5.3, 33, 0, 11.6, 0.045],
  [arts, 5.3, 39, -1.5, 14, 0.19],
  [behzad, -5.4, 28.5, -0.5, 8.5, 0.117],
  [mir, 4.7, 24.7, 0, 7.3, 0.22],
  [brook, 0.32, -12.4, 0, 0, -0.163],
];
export function view([x, z]) {
  const i = places.findIndex(p => p[2] === x && p[3] === z);
  if (i < 0) return;
  const [f, u, v, a, b, pitch] = shots[i], p = f.world(u, v), t = f.world(a, b);
  return { p, heading: Math.atan2(t[0] - p[0], p[1] - t[1]), pitch };
}

// Vertex means of just the four mapped shells. In particular neither the
// nearby Abkar museum nor either position of the White Palace is a replacement.
export function lot(x, z) {
  return (Math.abs(x - 2013.8) < 1 && Math.abs(z + 13081.27) < 1) ||
    (Math.abs(x - 2073.42) < 1 && Math.abs(z + 12366.08) < 1) ||
    (Math.abs(x - 2200) < 1 && Math.abs(z + 12799.25) < 1) ||
    (Math.abs(x - 2126) < 1 && Math.abs(z + 12733) < 1);
}

// The two mapped water polygons in the southern garden.
export const pools = [
  [[2095,-12556],[2111,-12580],[2094,-12597],[2086,-12587],[2092,-12583],[2099,-12585],
    [2102,-12579],[2100,-12576],[2093,-12576],[2083,-12560],[2090,-12554]],
  [[2156,-12543],[2147,-12516],[2139,-12510],[2142,-12507],[2117,-12485],
    [2121,-12480],[2156,-12509],[2154,-12511],[2165,-12541],[2161,-12546]],
];
function wet(x, z, p) {
  let inPool = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const [a, b] = p[i], [c, d] = p[j];
    if ((b > z) !== (d > z) && x < a + (z - b) * (c - a) / (d - b)) inPool = !inPool;
  }
  return inPool;
}

// Trail and garden objects are shared by the collision index and the lazy
// builders. Index only occupied 8 m cells; no walking tests depend on rendering.
const index = new Map(), key = (x, z) => Math.floor(x / 8) * 4096 + Math.floor(z / 8);
export const props = new Map();
function item(f, kind, u, v, w, d, angle, extra) {
  const [x, z] = f.world(u, v), a = f.angle + angle, c = Math.cos(a), s = Math.sin(a);
  const r = Math.hypot(w, d) * 0.5 + 0.25;
  const hit = [x, z, c, s, w / 2, d / 2];
  for (let i = x - r; i <= x + r + 8; i += 8) for (let j = z - r; j <= z + r + 8; j += 8) {
    const k = key(i, j);
    if (!index.has(k)) index.set(k, []);
    index.get(k).push(hit);
  }
  if (!props.has(f)) props.set(f, []);
  props.get(f).push([kind, frame(x, z, a), w, d, extra]);
}
const lamp = (f, u, v) => item(f, 'lamp', u, v, 0.44, 0.44, 0);
const seat = (f, u, v, a) => item(f, 'seat', u, v, 2.06, 0.66, a);
const bed = (f, u, v, w, d, hue, a = 0) => item(f, 'bed', u, v, w, d, a, hue);
const sign = (f, u, v, text, a = 0) => item(f, 'sign', u, v, 2.6, 0.22, a, text);
const tree = (f, u, v, h, species = 'plane') =>
  item(f, 'tree', u, v, h * 0.039, h * 0.039, 0, [h, species]);

sign(green, -5.8, 12.9, 0, -0.18);
for (const s of [-1, 1]) {
  lamp(green, s * 9.7, 16.4);
  bed(green, s * 11.7, 18.4, 5.4, 1.75, 0);
  for (let i = 0; i < 9; i++) {
    const v = 23 + i * 8.14, u = s * 9.05 - (v - 16) * 0.043;
    tree(green, u, v, 14.5 + 2.35 * Math.sin(i * 5 + s));
    if (i % 2 === 0) lamp(green, u - s * 2.23, v + 1.4);
    if (i % 3 === 1) seat(green, u - s * 1.85, v + 2.3, s * Math.PI / 2);
    if (i < 7) tree(green, u + s * (9 + Math.cos(i)), v + 3.8, 11 + 3 * Math.sin(i), i % 3 ? 'plane' : 'cedar');
  }
  for (const v of [-10, 3, 13]) tree(green, 24 * s, v, 13 + Math.cos(v));
  for (const u of [6, 17]) tree(green, s * u, -23.6, u === 6 ? 7 : 12, 'cypress');

  const ax = -1.5 + s * 12.5;
  lamp(arts, ax, 21.8);
  lamp(arts, ax, 35);
  bed(arts, ax + s * 2.1, 28.5, 1.55, 11.5, 1);
  seat(arts, ax, 28.7, s * Math.PI / 2);
  for (let i = 0; i < 4; i++) {
    tree(arts, -1.5 + s * 17, 15 + i * 7.3, 13.5 + 1.9 * Math.sin(i));
    tree(arts, s * 29, 14 + i * 6.7, 11.6, i % 2 ? 'plane' : 'cedar');
    tree(arts, s * (6 + i * 6.3), -28, 12 + Math.cos(i));
  }
  for (const f of [behzad, mir]) {
    const a = f === mir ? 7.9 : 9.9;
    lamp(f, s * (a - 1.7), 13.2);
    bed(f, s * (a - 2.7), 15.2, a - 3.3, 1.45, f === mir ? 2 : 0);
    seat(f, s * (a + 0.6), f === mir ? 12 : 23.2, s * Math.PI / 2);
    tree(f, s * (a + 3.6), 13, 12.2);
    tree(f, s * (a + 3.6), 23, 14.1);
    tree(f, s * (a + 8.5), 1.4, 11.2, 'cedar');
  }
  for (let i = 0; i < 4; i++) tree(behzad, s * 16, -18 + i * 7.6, 13.5 + Math.sin(i));

  for (const v of [-7.8, 7.8]) {
    lamp(brook, s * 2.52, v);
    bed(brook, s * 3.4, v * 1.42, 2, 4.9, s > 0 ? 2 : 1);
    tree(brook, s * 7.7, v * 1.42, 14.9);
  }
}
for (let i = 0; i < 5; i++) bed(green, -0.88 - i * 0.52, 33 + i * 12.3, 3.28, 9.4, i % 3, 0.043);
sign(behzad, 4.9, 12.1, 2);
sign(mir, -4.9, 11.1, 3, -0.2);
sign(brook, -3.1, -14.8, 4, Math.PI);
for (const [x,z] of [[2191,-12517],[2203,-12524],[2217,-12530],[2223,-12511],
  [2194,-12504],[2207,-12510],[2214,-12497],[2187,-12496],[2231,-12521]]) {
  tree(brook, ...brook.local(x, z), 13.8 + 1.7 * Math.sin(x), x % 2 ? 'plane' : 'cedar');
}

// Pedestrian links close gaps between the mapped footways. Split by venue
// for distance culling, including the long, steep west side of the garden.
export const upper = frame(2040, -12940), middle = frame(2160, -12760), lower = frame(2100, -12570);
export const trails = new Map([
  [upper, [
    [[2035,-13076],[2054,-13042],[2054,-13014],[2032,-12977],[2022,-12945],[2025,-12884],
      [2049,-12855],[2104,-12840],[2138,-12827],[2171,-12813],[2175,-12782],[2198,-12781]],
  ]],
  [middle, [
    [[2198,-12781],[2196,-12765],[2178,-12746],[2152,-12734],[2144,-12715],[2118,-12712],
      [2100,-12705],[2091,-12681]],
  ]],
  [lower, [
    [[2091,-12681],[2082,-12658],[2076,-12616],[2080,-12596],[2078,-12557],[2080,-12522],
      [2104,-12487],[2104,-12468],[2081,-12439],[2070,-12424],[2089,-12410]],
    [[2076,-12616],[2110,-12616],[2130,-12592],[2132,-12556],[2132,-12532],[2173,-12517]],
    [[2078,-12557],[2096,-12544],[2132,-12532],[2113,-12512],[2104,-12487]],
  ]],
]);
for (const [f, walks] of trails) for (const path of walks) {
  for (let i = 1; i < path.length; i++) {
    const [a, b] = path[i - 1], [x, z] = path[i], l = Math.hypot(x - a, z - b);
    if (x === 2173 || (a === 2132 && b === -12532)) continue; // bridge garden
    for (let j = 5; j < l - 3; j += 8.9) {
      const u = a + j * (x - a) / l, v = b + j * (z - b) / l;
      // Leave both sides of road crossings open.
      if ((z === -12855 && u > 2030) || (b === -12840 && u > 2126) ||
          (z === -12813 && u < 2147) || (z === -12681 && v > -12699) ||
          (b === -12557 && j === 5) || (z === -12487 && v > -12497) ||
          z === -12439 || z === -12424 || z === -12410 || z === -12658 || z === -12782 || z === -12781 ||
          z === -12765 || z === -12712) continue;
      const put = (t, fn) => fn(u - f.x - t * (z - b) / l, v - f.z + t * (x - a) / l);
      for (const s of [-1, 1]) put(s * 5.15, (p, q) =>
        tree(f, p, q, 12.5 + 2.7 * Math.sin(j * s + x), Math.sin(j + s + z) > 0.75 ? 'cedar' : 'plane'));
      if (j === 5 || j > 25) put(i % 2 ? 2.6 : -2.6, (p, q) => lamp(f, p, q));
    }
  }
}
sign(upper, -5, -48, 5, 0.45);
sign(middle, -6, 30, 6, 0.35);
sign(lower, -17, -64, 7, 0.17);

function palace(u, v, drive) {
  const a = Math.abs(u);
  if (drive && a < 16 && v > -13 && v < 92) return true;
  if (u * u + (v - 21.3) ** 2 < 3.16 ** 2) return true;
  if (v < -12.65 || v > 12.26) return false;
  if (v < -11.05) return a < 6.3;
  if (v > 10.2 && a > 7.25) return false;
  if (a > 14.95) return false;
  if (v > 9.4) return a > 1.38;
  return a > 4.13 || v < -4.6 || (a > 2.98 && v > -2.9 && v < 5.1) ||
    (a < 1.8 && v < -3.5);
}
function fine(u, v, drive) {
  const a = Math.abs(u + 1.5);
  if (drive && Math.abs(u) < 31 && v > -21 && v < 38) return true;
  if (v >= 20.25 && v <= 34.6 && a < 3.42) return true;
  if (Math.abs(a - 9.5) < 0.32 && Math.abs(v - 19.8) < 0.32) return true;
  if (v > 17.7) return false;
  if (v > 8.15) return a > 7.07 && a < 7.98 && v > 16.4;
  if (v < -20.1 || (v < -8.13 ? Math.abs(u) > 20.25 : Math.abs(u) > 30.15)) return false;
  if (v > 7.13) return a > 2;
  return a > 6.4 || v < -6.2 || (a < 1.7 && Math.abs(v) < 0.6);
}
export function blocked(x, z, drive = false) {
  if (x < bounds[0] || x > bounds[2] || z < bounds[1] || z > bounds[3]) return false;
  const nearby = index.get(key(x, z));
  if (nearby) for (const [px, pz, c, s, w, d] of nearby) {
    const a = x - px, b = z - pz;
    if (Math.abs(c * a + s * b) < w + 0.12 && Math.abs(c * b - s * a) < d + 0.12) return true;
  }
  if (z < -13036 && x < 2070) return palace(...green.local(x, z), drive);
  if (z > -12418 && x < 2140) return fine(...arts.local(x, z), drive);
  if (Math.abs(x - 2200) < 17 && Math.abs(z + 12799) < 19) {
    const [u, v] = behzad.local(x, z);
    return Math.abs(u) < 11.17 && v > -10.16 && (v < 5.9 || v < 10.16 &&
      (drive || Math.abs(u) > 7 || [2.4, 6.7].some(n => Math.abs(Math.abs(u) - n) < 0.3 && v > 9.4)));
  }
  if (Math.abs(x - 2126) < 16 && Math.abs(z + 12733) < 17) {
    const [u, v] = mir.local(x, z);
    return Math.abs(u) < 8.66 && v > -7.6 && (v < 3.3 || v < 7.7 &&
      (drive || Math.abs(u) > 5.85 || (Math.abs(Math.abs(u) - 2.13) < 0.34 && v > 6.94)));
  }
  if (x > 2082 && x < 2170 && z > -12600 && z < -12476) {
    const [u, v] = brook.local(x, z);
    if (Math.abs(u) < 2.02 && Math.abs(v) < 7.18) return drive || Math.abs(u) > 1.55;
    return wet(x, z, pools[0]) || wet(x, z, pools[1]);
  }
  return false;
}
