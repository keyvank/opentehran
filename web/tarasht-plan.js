import { local, world } from './sites.js';
import { height } from './terrain.js';

// Origin halfway between the two north corners of OSM 1108121954.
// Local u runs east along the façade, v runs into the building.
export const tower = {
  x: -4784.345,
  z: -735.625,
  angle: -Math.atan2(0.81, 43.85),
  half: 21.93,
  recess: 4.47,
  depth: 34.39,
  setback: 5.2,
  height: 40,
};
export const toStreet = (u, v) => world(tower, u, v);
export const floorY = () => height(tower.x, tower.z) + 0.24;

export const tarashtPlaces = [
  [
    'Sharif Technology Tower',
    'برج فناوری شریف',
    -4783,
    -715,
    'tower',
    'Salehi × Akbari · Tarasht',
    'Sharif Tech Tower Tarasht Technology Tower Sharif Science and Technology Park برج فناوری طرشت پارک علم و فناوری دانشگاه صنعتی شریف',
  ],
  [
    'Tarasht',
    'طرشت',
    -5137,
    -707,
    'district',
    'West Tehran · District 2',
    'Tarasht neighbourhood محله طرشت',
  ],
  ['Sharif Tower · Entrance', 'ورودی برج فناوری شریف', -4784, -731, 'landmark', 'Salehi Boulevard'],
  ['Tarasht Park', 'بوستان طرشت', -4804, -371, 'park', 'South of Salehi', 'پارک طرشت'],
  ['Tarasht Football Field', 'زمین فوتبال طرشت', -4875, -473, 'stadium'],
  ['Razzaghi Park', 'بوستان رزاقی', -4722, -362, 'park'],
  [
    'Sharif University of Technology',
    'دانشگاه صنعتی شریف',
    -4258,
    -54,
    'university',
    'Azadi gate',
    'Sharif University SUT',
  ],
  [
    'Sharif University · Tarasht 3',
    'خوابگاه طرشت ۳ دانشگاه صنعتی شریف',
    -5166,
    -1156,
    'university',
    'Student residences',
  ],
  ['Salehi Boulevard', 'بلوار حمید صالحی', -4784, -756, 'view', 'Facing Sharif Technology Tower'],
  ['Akbari Boulevard', 'بلوار جواد اکبری', -4723, -680, 'view', 'Tarasht · Northbound view'],
  ['Azadeh Alley', 'کوچه آزاده', -4812, -695, 'view', 'West of Sharif Technology Tower'],
];
const views = [
  [-4743, -778, -2.45, 0.34],
  [-5159, -696.6, 2.035, 0.1],
  [-4785, -741, 3.08, 0.14],
  [-4804, -371, -1.96, 0.03],
  [-4878, -510, 2.994, 0.03],
  [-4722, -362, 2.82, 0.03],
  [-4258, -37, 0, 0.12],
  [-5084, -1182, -1.57, 0.14],
  [-4784, -775, Math.PI, 0.37],
  [-4723, -680, -0.35, 0.17],
  [-4812, -695, 0.07, 0.17],
];
export function tarashtView([x, z]) {
  let i = tarashtPlaces.findIndex((p) => Math.hypot(p[2] - x, p[3] - z) < 2);
  if (i < 0 && Math.hypot(x + 4786, z + 701) < 3) i = 2;
  if (i < 0) return;
  const [a, b, heading, pitch] = views[i];
  return { p: [a, b], heading, pitch };
}

export function inTarasht(x, z) {
  return (
    (x > -5340 && x < -4090 && z > -1000 && z < -310) ||
    (x > -4596 && x < -4190 && z >= -310 && z < -40) ||
    (x > -5290 && x < -4850 && z <= -1000 && z > -1310) ||
    (x > -5260 && x < -4980 && z > -1880 && z < -1600)
  );
}
export function nearTarasht(x, z) {
  return (
    (x > -5740 && x < -3690 && z > -1400 && z < (x < -4950 ? 0 : 360)) ||
    (x > -5690 && x < -4450 && z > -2280 && z <= -1400)
  );
}
export function tarashtLot(x, z) {
  return (
    (x > -4809 && x < -4731 && z > -746 && z < -680) ||
    (x > -4788 && x < -4700 && z > -787 && z < -769) ||
    (x > -4281 && x < -4240 && z > -68 && z < -36)
  );
}
export function inLobby(x, z) {
  if (Math.abs(x - tower.x) > 6 || Math.abs(z - tower.z) > 17) return false;
  const [u, v] = local(tower, x, z);
  return Math.abs(u) < tower.recess && v >= tower.setback && v < 16;
}
export function lobbyRise(x, z) {
  if (Math.abs(x - tower.x) > 6 || Math.abs(z - tower.z) > 17) return 0;
  const [u, v] = local(tower, x, z);
  if (Math.abs(u) > tower.recess || v < 0 || v > 16) return 0;
  return (floorY() - height(x, z)) * Math.min(1, v / 3.5);
}

// The same trenches, planters and parked-car clearances are used by walkers
// and the front bumper. Do not mask the underlying street/metro collisions.
export function tarashtBlocked(x, z, drive) {
  if (x > -4810 && x < -4758 && z > -745 && z < -698) {
    const [u, v] = local(tower, x, z),
      a = Math.abs(u);
    if (drive && v > -6.7 && a < 22.6) return true;
    if (v >= -0.22 && v <= tower.depth + 0.16 && a <= tower.half + 0.16) {
      if (a > tower.recess - 0.24) return true;
      if (v < 0) return false;
      if (Math.abs(v - tower.setback) < 0.32 && a > 1.47) return true;
      return (
        v > 15.48 ||
        (v > 11.5 && v < 13.45 && a < 2.54) ||
        (v > 7.5 && v < 11.1 && a > 3.01) ||
        (v > 2.65 && v < 4.2 && a > 2.95)
      );
    }
    if ((a < 5.93 && v > 34 && v < 36.16) || (u > 21 && u < 24.15 && v > 28.55 && v < 34.58))
      return true;
    if (v < -1.35 && v > -3.24 && a > 7.3 && a < 21.45) return true;
    if (Math.abs(v + 1.35) < 0.31 && Math.abs(a - 4.92) < 0.48) return true;
  }
  const gate = Math.abs(x + 4258);
  if (gate < 14.48 && Math.abs(z + 60) < 1.76)
    return gate > 5.75 || gate < 0.65 || (Math.abs(z + 58.73) < 0.29 && gate > 3.78);
  const dorm = Math.abs(z + 1182.04);
  if (dorm < 13.36 && Math.abs(x + 5105.9) < 1.76)
    return dorm > 4.77 || (Math.abs(x + 5104.63) < 0.29 && dorm > 2.93);
  if (
    drive &&
    ((Math.abs(x + 4805) < 38 && Math.abs(z + 373) < 34) ||
      (Math.abs(x + 4875) < 20 && Math.abs(z + 473) < 39))
  )
    return true;
  return false;
}
