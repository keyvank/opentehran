// The Z axis of each section follows a pedestrian way. Keep the two bends
// and the street junction between the Oudlajan sections out in the open.
export const bounds = [1589, 2425, 2485, 3020];
export const places = [
  ['Hajeb od-Dowleh Timcheh', 'تیمچه حاجب‌الدوله', 1854, 2668, 'shop',
    'Grand Bazaar · Crockery galleries around a lantern-lit crossing',
    'Timcheye Hajeboddowle Hajeb al Dowleh Hajeboddoleh Timche بازار بزرگ تهران تیمچه حاجب الدوله'],
  ['Oudlajan Traditional Bazaar', 'بازارچه سنتی عودلاجان', 2464, 2601, 'shop',
    'From 15 Khordad · Enamelware, pottery and handwoven kilims',
    'Oudlajan Traditional Market Oudlajan Bazaar Udlajan Oodlajan handicrafts بازارچه عودلاجان صنایع دستی'],
  ['15 Khordad Pedestrian Walk', 'پیاده‌راه پانزده خرداد', 1619, 2442, 'street',
    'East of the metro · Tea, fruit carts and striped awnings',
    'Panzdahe Khordad Panzdah-e Khordad Street 15th Khordad پیاده راه ۱۵ خرداد بازار پانزده خرداد'],
  ['Mesgarha Bazaar', 'بازار مسگرها', 2082, 3000, 'shop',
    'Grand Bazaar · Copper pots and trays under a brick barrel vault',
    'Mesgarha Mesgar Ha Coppersmiths Copper Bazaar بازار مسگران مسگری'],
  ['Khayyatha Bazaar', 'بازار خیاط‌ها', 1816, 2832, 'shop',
    'Grand Bazaar · Tailors’ arcades and a cloth-shaded court',
    'Khayyatha Khayatha Khayat Ha Tailors Bazaar بازار خیاطها پارچه'],
];

// Widths are half-extents: back of shop, counter edge, gallery pier.
function lane(id, pin, x, z, angle, bays, step, w, front, pier, camera, gap = 0) {
  const c = Math.sin(angle), s = Math.cos(angle);
  const row = Array.from({ length: bays + 1 }, (_, i) => (i - bays / 2) * step);
  const joints = gap ? row.map(v => v + gap + bays * step / 2) : row;
  const d = joints.at(-1);
  return { id, pin, x, z, c, s, w, front, pier, d, step, gap, camera,
    rows: gap ? [joints.map(v => -v).reverse(), joints] : [joints] };
}
export const lanes = [
  lane('timcheh', 0, 1854.5, 2668, 0.31, 3, 5, 6.55, 5.32, 3.6, [-0.38, -7.9, 0.31], 3.6),
  lane('gate', 1, 2463.75, 2601.5, 1.68, 5, 4.7, 2.65, 1.92, 0, [0.19, 10.6, 0.18]),
  lane('walk', 2, 1619, 2441.8, 0.244, 8, 5, 7.65, 6.25, 3.65, [-0.75, -23.8, 0.135]),
  lane('copper', 3, 2082.5, 2999.5, 1.885, 6, 4.8, 2.51, 1.82, 0, [-0.18, 12.8, 0.16]),
  lane('cloth', 4, 1815.8, 2831.5, 0.389, 8, 5, 5.1, 4.04, 2.54, [0.45, -15.4, 0.155]),
  lane('craft', 1, 2473.3, 2535.5, 1.774, 10, 5, 2.14, 1.54, 0),
];

export function view([x, z]) {
  const q = lanes.find(l => l.camera && x === places[l.pin][2] && z === places[l.pin][3]);
  if (!q) return;
  const [u, v, pitch] = q.camera;
  const dx = u * q.c + v * q.s, dz = v * q.c - u * q.s;
  return { p: [q.x + dx, q.z + dz], heading: Math.atan2(-dx, dz), pitch };
}

// A single low shell occupies two shops of the southwest gallery. Retain
// the rest of the block, including all the facades backing the narrow lanes.
export function lot(x, z, points) {
  return x === 1839.75 && z === 2669.5 && points?.length === 4 &&
    points.some(([a, b]) => a === 1834 && b === 2671);
}

export const carts = [-15, 0, 15];
export const trees = [-21, -8, 8, 21];
export const posts = [-15, -5, 5, 15];

export function blocked(x, z, drive) {
  for (const q of lanes) {
    const dx = x - q.x, dz = z - q.z;
    if (Math.abs(dx) > 31 || Math.abs(dz) > 31) continue;
    const u = dx * q.c - dz * q.s, v = dz * q.c + dx * q.s;
    const a = Math.abs(u), b = Math.abs(v);
    if (q.gap && u < -6.5 && u > -9.1 && v > -18.7 && v < -8.1) return true;
    if (q.id === 'walk') {
      if (drive && u > -7.8 && u < 5.9 && b < 25) return true;
      if (Math.abs(u - 4.6) < 1 && carts.some(t => Math.abs(v - t) < 1.55)) return true;
      if (Math.abs(u - 4.5) < 1 && trees.some(t => Math.hypot(u - 4.5, v - t) < 0.97)) return true;
      if (Math.abs(u - 3.28) < 0.28 && posts.some(t => Math.abs(v - t) < 0.28)) return true;
      if (u > 0) continue;
    }
    if (a > q.w + 0.12 || b > q.d + 0.41) continue;
    if (drive) return true;
    if (a >= q.front - 0.08 && b >= q.gap - 0.1 && b <= q.d + 0.14) return true;
    if (q.pier && Math.abs(a - q.pier) < 0.41 &&
        q.rows.some(row => row.some(t => Math.abs(v - t) < 0.41))) return true;
  }
  return false;
}
