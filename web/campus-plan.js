import { survey } from './campus-survey.js';
import { local, world } from './sites.js';
import { tarashtPlaces } from './tarasht-plan.js';
import { velenjakPlaces } from './velenjak-plan.js';

// Local +Z looks out from each entrance; angles are radians about Y.
// The two Enghelab walks are on either side of the centre pier.
export const portals = {
  ut: { x: -348.055, z: -154.27, angle: 0.332, view: [0, 23, 0.102], walk: -5.94 },
  aut: { x: 1108.4, z: -520.01, angle: 1.479, view: [-3.71, 18.42, 0.155], walk: 0 },
  sharif: { x: -4258, z: -60, angle: 0.021, view: [0, 20, 0.125], walk: -2.7 },
  iust: { x: 9255.94, z: -4706.47, angle: -1.779, view: [-4, 19, 0.177], walk: 0 },
  tmu: { x: -1450.69, z: -2614.27, angle: 2.756, view: [1, 20, 0.151], walk: 0 },
  alzahra: { x: -639.3, z: -7643.46, angle: 2.627, view: [2, 19, 0.241], walk: -4.8 },
  kntu: { x: 918.2, z: -7113.62, angle: 1.405, view: [-1, 15, 0.103], walk: 0 },
  atu: { x: -1705.27, z: -8411.79, angle: 0.27, view: [0, 16, 0.129], walk: 0 },
};
const records = [
  ['ut', 'University of Tehran', 'دانشگاه تهران', 'UT Tehran University Enghelab سردر دانشگاه تهران'],
  [
    'aut',
    'Amirkabir University of Technology',
    'دانشگاه صنعتی امیرکبیر',
    'AUT Amir Kabir Tehran Polytechnic امیر کبیر پلی تکنیک تهران',
  ],
  ['iust', 'Iran University of Science and Technology', 'دانشگاه علم و صنعت ایران', 'IUST علم و صنعت'],
  ['tmu', 'Tarbiat Modares University', 'دانشگاه تربیت مدرس', 'TMU Tarbiat Modarres'],
  ['alzahra', 'Alzahra University', 'دانشگاه الزهرا', 'Al Zahra دانشگاه الزهراء'],
  [
    'kntu',
    'K. N. Toosi · Civil Engineering',
    'دانشگاه صنعتی خواجه نصیرالدین طوسی • عمران',
    'KNTU Khajeh Nasir Toosi University of Technology عمران و نقشه برداری',
  ],
  [
    'atu',
    'Allameh Tabataba’i · Humanities',
    'دانشگاه علامه طباطبایی • ادبیات',
    'ATU Allameh Tabatabaei University Tabatabai',
  ],
];
const scenes = {
  'ut-library': [-404, -312, -0.336, 0.276, 'UT · Central Library', 'کتابخانه مرکزی دانشگاه تهران'],
  'ut-arts': [
    -284.7,
    -322.54,
    -0.368,
    0.161,
    'UT · Literature & Humanities',
    'دانشکده ادبیات و علوم انسانی دانشگاه تهران',
  ],
  'aut-court': [
    790,
    -478,
    -1.139,
    0.168,
    'Amirkabir · Polytechnic Court',
    'محوطه دانشگاه صنعتی امیرکبیر',
  ],
  'aut-block': [
    725,
    -461.7,
    -0.874,
    0.34,
    'Amirkabir · Aboreyhan Building',
    'دانشگاه امیرکبیر • ساختمان ابوریحان',
  ],
  'sharif-avicenna': [
    -4328.6,
    -372.8,
    -0.04,
    0.359,
    'Sharif · Ibn Sina Building',
    'دانشگاه شریف • ساختمان ابن سینا',
  ],
};
export const campusPlaces = [
  ...records.map(([id, en, fa, alias]) => [
    en,
    fa,
    portals[id].x,
    portals[id].z,
    'university',
    'Universities',
    alias,
  ]),
  ...Object.values(scenes).map(([x, z, , , en, fa]) => [en, fa, x, z, 'university', 'Universities']),
];
export const universities = [
  campusPlaces[0],
  velenjakPlaces[0],
  campusPlaces[1],
  tarashtPlaces.find((p) => p[0] === 'Sharif University of Technology'),
  ...campusPlaces.slice(2),
  velenjakPlaces.find((p) => p[0] === 'SBU Central Library'),
];
export const campusCameras = {
  ...Object.fromEntries(
    Object.entries(portals).map(([id, s]) => {
      const [u, v, pitch] = s.view;
      return [id, [...world(s, u, v), -s.angle - Math.atan2(u - (id === 'aut' ? 2.86 : 0), v), pitch]];
    }),
  ),
  ...Object.fromEntries(Object.entries(scenes).map(([k, v]) => [k, v.slice(0, 4)])),
};
export function campusView([x, z]) {
  let key = Object.keys(portals).find((id) => Math.hypot(portals[id].x - x, portals[id].z - z) < 2);
  if (Math.hypot(x + 4258, z + 54) < 2) key = 'sharif';
  key ??= Object.keys(scenes).find((id) => Math.hypot(scenes[id][0] - x, scenes[id][1] - z) < 2);
  if (!key) return;
  const [a, b, heading, pitch] = campusCameras[key];
  return { p: [a, b], heading, pitch };
}

const entries = Object.entries(survey);
const gates = Object.values(portals);
export function campusApron(x, z) {
  return gates.some((s) => Math.abs(x - s.x) < 23 && Math.abs(z - s.z) < 23);
}
export function nearbyCampus(id, x, z, pad = 0) {
  const [w, n, e, s] = survey[id].bounds;
  return x >= w - pad && x <= e + pad && z >= n - pad && z <= s + pad;
}
export function campusAt(x, z, inside) {
  for (const [id, r] of entries) if (nearbyCampus(id, x, z) && inside(x, z, r.outline)) return id;
}
// Replace the metre-quantized scenery lot with the original surveyed polygon.
// Use the centroid because a footprint can straddle the campus perimeter.
export function campusLot(points, inside) {
  const [x, z] = points[0];
  if (!entries.some(([id]) => nearbyCampus(id, x, z, 88))) return false;
  let a = 0,
    b = 0;
  for (const [u, v] of points) {
    a += u;
    b += v;
  }
  a /= points.length;
  b /= points.length;
  if (campusAt(a, b, inside)) return true;
  return gates.some((s) => Math.abs(a - s.x) < 16 && Math.abs(b - s.z) < 13);
}
export function campusBlocked(x, z, drive, inside) {
  for (const [id, r] of entries) {
    if (!nearbyCampus(id, x, z, 40)) continue;
    const [u, v] = local(portals[id], x, z),
      a = Math.abs(u);
    if (Math.abs(v) < 2.9 && a < 22) {
      if (drive) return true;
      if (id === 'ut') {
        if (a < 1.01 || Math.abs(a - 8.08) < 1.07 || a > 14.68) return true;
        if (Math.abs(v - 0.35) < 0.24 && Math.abs(a - 5.86) > 1.21) return true;
      } else if (id === 'aut') {
        if ((a > 6.05 && a < 10.35) || (u > 10.23 && u < 17.16)) return true;
      } else if (id === 'sharif') {
        if (a < 0.68 || (a > 5.72 && a < 14.5)) return true;
      } else if (id === 'alzahra') {
        if (a < 2.32 || (a > 7.23 && a < 12.5)) return true;
      } else if (a > (id === 'tmu' || id === 'iust' ? 5.4 : 3.64) && a < 12.2) return true;
    }
    if (
      id === 'aut' &&
      ((a > 6.86 && a < 9.44 && Math.abs(v) < 4.77) || (u > 12.75 && u < 16.69 && v > 0 && v < 5.68))
    )
      return true;
    if (id === 'sharif' && x > -4334.1 && x < -4325.8 && z < -406.68 && z > -414.22) return true;
    if (r.buildings.some(([, , p]) => inside(x, z, p))) return true;
  }
  return false;
}
