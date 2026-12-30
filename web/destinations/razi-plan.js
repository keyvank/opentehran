// City metres. The last three fields at each stop are the approach,
// pitch and (when different from the pin) the subject of the view.
export const bounds = [-958, 3090, -582, 3578];
const stops = [
  ['Razi Park', 'بوستان رازی', -931, 3392, 'park', 'Moradi Street · West gate and the promenade to the lake',
    'Park-e Razi Park Razi Gomrok West entrance پارک رازی ورودی غربی پارک رازی گمرک', [-934,3392.6], 0.114, [-920,3391.7]],
  ['Razi Park Lake', 'دریاچه پارک رازی', -713, 3427, 'lake', 'West bank · Pedal boats, dancing jets and the lighthouse',
    'Razi Lake fountain artificial lake دریاچه مصنوعی بوستان رازی آبنما', [-773,3446], 0.036, [-713,3428]],
  ['Razi Park Lighthouse', 'فانوس دریایی پارک رازی', -631, 3446, 'landmark', 'East shore · The forty-metre lantern',
    'Razi lighthouse Fanoos Fanous فانوس دریایی بوستان رازی', [-653,3379], 0.24],
  ['Razi Lake Footbridge', 'پل عابر پیاده دریاچه رازی', -767, 3350, 'view', 'East ramp · Walk the curve between the two basins',
    'Razi Park bridge pedestrian overpass پل روگذر پارک رازی', [-698.5,3340.5], 0.161, [-719,3341]],
  ['Razi Lake Boat Landing', 'اسکله قایقرانی دریاچه رازی', -738, 3489, 'lake', 'South bank · The timber jetty and moorings',
    'Park Razi boating quay pedal boats قایق سواری پارک رازی قایق پدالی', [-738,3519], 0.019],
  ['Razi Lake Fishing Pier', 'اسکله ماهیگیری پارک رازی', -762, 3294, 'view', 'North basin · A shaded fishing deck',
    'Razi angling pavilion ماهیگیری دریاچه رازی آلاچیق', [-794,3294], 0.049],
  ['Razi Cultural Center', 'فرهنگسرای رازی', -825, 3144, 'landmark', 'The garden axis · Walk through the copper canopy',
    'Farhangsara Razi Cultural Centre Farhangsaraye Varzesh فرهنگسرای ورزش فرهنگ سرای رازی', [-827,3122], 0.123, [-833,3148]],
  ['Fanous Gallery', 'نگارخانه فانوس', -805, 3150, 'museum', 'Razi Cultural Center · A print exhibition inspired by the lake',
    'Fanoos art gallery Razi Gallery گالری فانوس نگارخانه فرهنگسرای رازی', [-805,3161], 0.084],
  ['Razi Library · Cultural Center', 'کتابخانه فرهنگسرای رازی', -936, 3145, 'landmark', 'Razi Cultural Center · The reading room and book stacks',
    'Razi Public Library Ketabkhaneh کتابخانه فرهنگسرای رازی', [-925,3165], 0.104, [-929,3151]],
  ['Razi Park Handicrafts Bazaar', 'بازارچه صنایع دستی پارک رازی', -858, 3172, 'shop',
    'South arcade · Glazed pottery, textiles and turned wood', 'Razi crafts market بازارچه صنایع دستی و هنری بوستان رازی', [-852,3159], 0.066, [-858,3171]],
  ['Razi Amusement Park', 'شهربازی رازی', -829, 3391, 'fair', 'West fairground · The wheel and the flying chairs',
    'Razi Park amusement park funfair شهربازی پارک رازی چرخ و فلک', [-849,3388], 0.288, [-865,3360]],
  ['Razi Paintball', 'پینت بال رازی', -797, 3448, 'park', 'West bank · Walk the slalom past the coloured bunkers',
    'Razi Paintball Club پینت‌بال رازی باشگاه پینت بال پارک رازی', [-825,3445], 0.063, [-798,3445]],
  ['Razi Cineplex', 'پردیس سینمایی رازی', -824, 3553, 'cinema', 'Helal Ahmar · Enter the cinema for a lake matinee',
    'Razi Cinema cinema complex پردیس رازی سینما رازی هلال احمر', [-840,3503], 0.165, [-833,3525]],
];
export const places = stops.map(s => s.slice(0, 7));
export function view([x, z]) {
  const stop = stops.find(s => s[2] === x && s[3] === z);
  if (!stop) return;
  const [a, b] = stop[7], [u, v] = stop[9] ?? [x, z];
  return { p: [a, b], heading: Math.atan2(u - a, b - v), pitch: stop[8] };
}

// Exact first corners of the library, fountain, three north and two south
// arcade sections and the cinema shell. Do not clear the entire campus.
const shells = [
  [-931.4,3148.1,-924,3132], [-883,3148.8,-886,3147], [-851.2,3149.2,-850,3146],
  [-796.7,3150.8,-781,3153], [-867.8,3171.8,-839,3174], [-803,3171.8,-780,3174],
  [-821.8,3552,-842,3566], [-832,3131.5,-831,3134],
];
export function lot(x, z, points) {
  if (x < -952 || x > -775 || z < 3130 || z > 3566) return false;
  return shells.some(([a,b,u,v]) => Math.abs(x-a) < 0.2 && Math.abs(z-b) < 0.2 &&
    (!points?.length || points.some(p => p[0] === u && p[1] === v)));
}

export const shore = [
  [-771,3497],[-764,3463],[-770,3431],[-783,3414],[-801,3399],[-799,3380],
  [-820,3376],[-820,3365],[-768,3311],[-801,3273],[-760,3234],[-734,3254],
  [-717,3283],[-714,3313],[-719,3343],[-704,3346],[-669,3366],[-654,3389],
  [-645,3425],[-650,3458],[-659,3474],[-674,3490],[-692,3503],[-727,3512],[-756,3507],
];
// Way 670773232. The shared bridges layer supplies the raised walking
// surface and the approach stairs; keep a clear lane between its rails.
export const bridge = [
  [-801.2,3380.8],[-798.3,3376.4],[-794.9,3372.1],[-790.5,3367.1],[-786.1,3362.7],
  [-781.9,3359],[-776.4,3355],[-770.4,3351.4],[-764.4,3348.4],[-758.4,3346.2],
  [-751.8,3344.1],[-744,3342.3],[-736.7,3341.5],[-728.7,3341.1],[-718.5,3340.9],
];
function onBridge(x, z) {
  if (z < 3339 || z > 3383 || x < -803 || x > -716) return false;
  for (let i = 1; i < bridge.length; i++) {
    const [a,b] = bridge[i-1], dx = bridge[i][0]-a, dz = bridge[i][1]-b;
    const t = Math.max(0, Math.min(1, ((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)));
    if ((x-a-t*dx)**2 + (z-b-t*dz)**2 < 1.45**2) return true;
  }
  return false;
}
function inside(x, z, p) {
  let hit = false;
  for (let i = 0, j = p.length-1; i < p.length; j = i++) {
    const [a,b] = p[i], [u,v] = p[j];
    if (b > z !== v > z && x < (z-b)*(u-a)/(v-b)+a) hit = !hit;
  }
  return hit;
}
// Follow the pedestrian side of both service lanes and stop before the
// southern lots on Helal Ahmar. Also used for the ground below the paths.
export const garden = [
  [-950,3116],[-875,3094],[-720,3099],[-705,3179],[-694,3296],[-692,3336],
  [-601,3338],[-590,3493],[-608,3525],[-630,3526],[-639,3495],[-681,3495],
  [-689,3517],[-710,3534],[-772,3534],[-800,3520],[-908,3515],[-935,3447],
  [-933,3365],[-919,3342],[-907,3310],[-907,3231],[-948,3210],
];
export const decks = [
  [-738,3503,2.4,14], [-738,3489,9,3.8], [-775,3294,15,2.1], [-762,3294,5.5,5.5],
];
export const shelters = [[-762,3294],[-738,3503],[-635,3385],[-890,3462]];
export const kiosks = [[-882,3379,0],[-854,3402,Math.PI],[-831,3371,Math.PI/2]];
export const bunkers = [
  [-800,3433,1.35],[-791,3438,1.45],[-800,3440,1.05],[-794,3445,1.36],
  [-799,3451,1.5],[-789,3453,1.18],[-790,3433,0.84],
];
export const arcades = [[-881.5,13],[-851.5,23],[-804,46]];
export const stalls = [-883,-876,-869,-862,-855,-848,-841,-822,-815,-808,-801,-794,-787];
export const shelves = [-943,-939,-919,-915];
export const seats = [[-895,3384,-0.06],[-881,3396,3.08],[-842,3375,-1.6],
  [-906,3396,3.08],[-847,3414,1.57],[-847,3448,0],[-852,3495,0],
  [-690,3356,0.53],[-648,3378,1.16],[-642,3456,1.76],[-651,3484,2.17],
  [-719,3519,3.04],[-791,3301,-0.74],[-742,3242,0.63],[-712,3313,1.63],
  [-864,3139,0],[-821,3138,0],[-903,3152,0],[-858,3183,3.14],[-805,3183,3.14]];
export const lamps = [
  [-916,3387],[-902,3396],[-890,3385],[-876,3396],[-858,3383],[-841,3392],[-828,3380],
  [-813,3406],[-784,3432],[-777,3460],[-781,3488],[-757,3514],[-724,3519],[-701,3511],
  [-665,3492],[-647,3473],[-640,3435],[-644,3400],[-659,3367],[-683,3352],[-708,3336],
  [-709,3310],[-712,3286],[-731,3249],[-769,3228],[-794,3253],[-799,3287],[-776,3307],
  [-801,3337],[-830,3359],[-879,3418],[-858,3452],[-847,3501],[-819,3509],
  [-938,3167],[-904,3154],[-887,3166],[-864,3156],[-842,3165],[-826,3156],
  [-806,3166],[-786,3156],[-839,3120],[-820,3124],[-842,3193],[-823,3194],
  [-777,3198],[-776,3168],[-746,3170],[-747,3207],[-801,3216],
];
export const trees = [];
for (const [x,z,u,v,n,kind] of [
  [-918,3374,-893,3352,5],[-920,3414,-902,3465,7],[-891,3429,-848,3437,6],
  [-913,3483,-894,3506,5],[-885,3504,-858,3498,4],[-874,3470,-844,3486,5],
  [-847,3462,-843,3427,4,'cypress'],[-897,3378,-910,3381,3,'cypress'],
  [-879,3340,-853,3339,4],[-830,3341,-806,3338,3,'cedar'],[-824,3291,-810,3261,4],
  [-782,3232,-767,3184,6],[-781,3122,-759,3123,3],[-756,3112,-722,3110,4],
  [-724,3181,-709,3252,7],[-698,3290,-701,3322,4,'cypress'],
  [-669,3345,-636,3358,5],[-612,3345,-609,3410,7],[-603,3437,-603,3505,7],
  [-631,3462,-632,3480,3],[-634,3496,-615,3511,3],[-622,3381,-623,3403,3],
  [-943,3117,-911,3114,5],[-903,3139,-907,3107,4],[-894,3103,-846,3099,6],
  [-892,3114,-892,3138,3,'cypress'],[-868,3114,-868,3138,3,'cypress'],
  [-844,3114,-844,3138,3,'cypress'],[-808,3115,-808,3137,3,'cypress'],
  [-787,3183,-787,3206,4],[-821,3183,-821,3206,3,'cypress'],
  [-843,3183,-843,3206,3,'cypress'],[-880,3183,-880,3206,3],[-898,3208,-931,3205,5],
]) {
  for (let i = 0; i < n; i++) {
    const a = i/(n-1);
    trees.push([x+(u-x)*a, z+(v-z)*a, 9.4+2.6*Math.sin(x+4*i), kind || (i%4 === 3 ? 'cedar' : 'plane')]);
  }
}

// Small, static items share a spatial index, independent of lazy rendering.
const bins = new Map();
function body(x, z, w, d = 0, angle = 0) {
  const obj = [x,z,w,d,Math.cos(angle),Math.sin(angle)], r = w+d;
  for (let i = Math.floor((x-r)/16); i <= Math.floor((x+r)/16); i++)
    for (let j = Math.floor((z-r)/16); j <= Math.floor((z+r)/16); j++) {
      const k = i*256+j;
      if (!bins.has(k)) bins.set(k, []);
      bins.get(k).push(obj);
    }
}
for (const [x,z,h] of trees) body(x,z,h*0.023);
for (const [x,z] of lamps) body(x,z,0.19);
for (const [x,z,a] of seats) body(x,z,1.04,0.32,a);
for (const [x,z,a] of kiosks) body(x,z,2.48,1.53,a);
for (const p of bunkers) body(...p);
for (const [x,z] of shelters) for (let i = 0; i < 8; i++) {
  const a = (i+0.5)*Math.PI/4;
  body(x+3.16*Math.cos(a),z+3.16*Math.sin(a),0.17);
  if (i%2 === 0) {
    const t = a+Math.PI/8;
    body(x+2.49*Math.cos(t),z+2.49*Math.sin(t),1.04,0.23,t+Math.PI/2);
  }
}
for (const s of [-1,1]) {
  body(-922,3391.8+s*6.4,1.24,2.35);
  body(-833+s*5.2,3143.6,0.51,0.51);
  body(-833+s*5.2,3155.4,0.51,0.51);
  body(-929+s*4.6,3144,1.34,1.03);
  body(-833+s*7.9,3530,2.34,0.87);
  body(-833+s*5.4,3549.6,3.5,9.7);
}
for (const x of shelves) body(x,3144,0.46,4.12);
for (const x of stalls) body(x,3170.7,2.01,0.55);
for (const p of [
  [-631,3446,4.51],[-865,3360,10.8,4.6,-0.44],[-869,3414,7.36],
  [-832,3131.5,2.95],[-845,3512,1.28],[-821,3512,1.28],
  [-881.5,3149.8,6.64,3.7],[-851.5,3149.8,11.67,3.7],
  [-771,3440.5,0.14,1.86],[-709,3333.5,0.14,1.86],
  [-804,3146.35,23.1,0.28],[-826.85,3150,0.26,3.52],[-781.15,3150,0.26,3.52],
  [-864,3173.75,24.1,0.24],[-803,3173.75,23.1,0.24],
  [-929,3137.3,19.1,0.26],[-948,3144.4,0.26,7.34],[-910,3144.4,0.26,7.34],
  [-844.8,3545,0.36,20.2],[-821.2,3545,0.36,20.2],
  [-833,3564,12,1.28],[-833,3561.6,10,0.42],
]) body(...p);

export function blocked(x, z, drive = false) {
  if (x < bounds[0] || z < bounds[1] || x > bounds[2] || z > bounds[3]) return false;
  if (drive && inside(x,z,garden)) return true;
  if (x >= -820 && x <= -645 && z >= 3234 && z <= 3512 && inside(x,z,shore)) {
    if (drive) return true;
    if (!onBridge(x,z) && (x+738)**2+(z-3503)**2 > 3.42**2 &&
      !decks.some(([a,b,w,d]) => Math.abs(x-a) < w && Math.abs(z-b) < d)) return true;
  }
  if (z > 3133 && z < 3175) {
    if (Math.abs(z-3153.25) < 0.28 && x > -827 && x < -781 && Math.abs(x+805) > 2.45) return true;
    if (Math.abs(z-3151.5) < 0.31 && x > -948 && x < -910 && Math.abs(x+929) > 2.36) return true;
    if (z > 3170 && stalls.some(u => Math.abs(x-u-3.1) < 0.21)) return true;
  }
  if (x > -806 && x < -786 && z > 3428 && z < 3459) {
    if (z < 3428.36 || z > 3458.64 || x > -786.36 || (x < -805.64 && Math.abs(z-3445) > 1.9)) return true;
  }
  if (x > -845 && x < -797 && z > 3524.7 && z < 3575) {
    if (x > -821 && x < -798.7 && z > 3541 && z < 3554) return true;
    if (x < -821 && z < 3565 && (drive || (z < 3525.4 && Math.abs(x+833) > 2.8) ||
      (Math.abs(z-3536) < 0.32 && Math.abs(x+833) > 1.84))) return true;
    if (x > -831 && x < -815 && z > 3565 && z < 3574) return true;
  }
  const list = bins.get(Math.floor(x/16)*256+Math.floor(z/16));
  if (!list) return false;
  for (const [a,b,w,d,c,s] of list) {
    const u = x-a, v = z-b;
    if (d ? Math.abs(u*c+v*s) < w && Math.abs(v*c-u*s) < d : u*u+v*v < w*w) return true;
  }
  return false;
}
