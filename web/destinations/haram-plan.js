// The long axis of the sahn runs towards the Line 1 entrance, not due east.
export const X = -3023, Z = 16750, C = Math.cos(0.665), S = Math.sin(0.665);
export const world = (u, v) => [X + C*u - S*v, Z + S*u + C*v];
export const bounds = [-3350, 16458, -2440, 17205];

const cameras = [];
function stop(en, fa, x, z, kind, description, aliases, a, b, pitch, tx = x, tz = z) {
  const p = world(a, b), [u, v] = world(tx, tz);
  cameras.push({ p, heading: Math.atan2(u - p[0], p[1] - v), pitch });
  return [en, fa, ...world(x, z).map(Math.round), kind, description,
    'Haram-e Motahar Motahhar Imam Khomeini حرم مطهر امام خمینی ' + aliases];
}

export const places = [
  stop('Imam Khomeini Mausoleum', 'حرم مطهر امام خمینی', 0, 0, 'landmark',
    'See all four minarets from the east courtyard, then walk under the tiled iwan.',
    'Mausoleum of Ruhollah Khomeini shrine tomb Emam مرقد امام خمینی آرامگاه روح‌الله خمینی', 184, 0, 0.245),
  stop('Salam-e Imam Promenade', 'پیاده‌راه سلام امام', 557, -8, 'view',
    'Follow the fountains from the Line 1 exit to Gate 3.',
    'Salaam Salam Imam metro reflecting pool آب‌نما مترو', 652, -8, -0.024, 410, -5),
  stop('Haram Gate 3', 'دروازهٔ ۳ حرم', 412, -5, 'landmark',
    'Pass through the three arches on the way from the metro to the bazaar.',
    'Gate Three entrance درب ۳ ورودی سه', 460, -9, 0.17),
  stop('Haram Bazaar', 'بازارچه حرم', 237, -60, 'shop',
    'Browse the carpet and prayer-bead stalls under the courtyard awnings.',
    'Bazaarcheh Bazar bazarche بازار حرم', 226, -48, 0.065),
  stop('Haram South Portico', 'رواق جنوبی حرم', 0, 149, 'landmark',
    'Walk between the tall stone columns and look up at the coffered canopy.',
    'Blue dome south colonnade ایوان جنوبی گنبد آبی', 7, 186, 0.247),
  stop('Haram West Court Fountain', 'آب‌نمای صحن غربی حرم', -180, -6, 'park',
    'Circle the blue basin between the cypresses for a view back towards the dome.',
    'West courtyard sahn حوض صحن غربی', -203, 2, 0.19, -155, -5),
];

export function view([x, z]) {
  const camera = cameras[places.findIndex(p => p[2] === x && p[3] === z)];
  if (camera) return { ...camera, p: [...camera.p] };
}

// Exact starts from scene.pack, including the separately mapped roof pieces
// and imagery fragments under the arcades. Never clear a blanket rectangle.
const starts = [
  [-2870,16780], [-3084,16798], [-3063,16695], [-2950,16732], [-2977,16820],
  [-3062,16852], [-2971,16708], [-2948,16682], [-3072,16833], [-3149,16855],
  [-3133,16863], [-2964,16632], [-2993,16643], [-3114,16763], [-2987,16814],
  [-3095,16687], [-3106,16706], [-3055,16648], [-2944,16801],
  [-3224,16713], [-3225,16727], [-3121,16581], [-3128,16546], [-3132,16543],
  [-3233,16668], [-3252,16552], [-3267,16572],
  [-2849,16798], [-2845,16808], [-2952,16925], [-2952,16941], [-2812,16889],
  [-2841,16924], [-2806,16945], [-2807,16918], [-2834,16855], [-2854,16898],
  [-2710,17021], [-2697,16986], [-2716,17001],
];
const lots = new Set(starts.map(([x, z]) => x * 65536 + z));
export function lot(x, z, points) {
  const [a, b] = points?.[0] ?? [x, z];
  return lots.has(a * 65536 + b);
}

// All dimensions in this section are in the court frame. Renderers share
// these piers and garden islands with the walk test before anything streams.
export const wings = [
  [235,-82,110,40], [271,-42,38,40], [235,83,110,40], [271,43,38,40],
  [-265,-77,102,38], [-298,-37,36,42], [-263,83,104,38], [-296,43,38,42],
];
export const pavilions = [[158,-78],[158,86],[-190,-76],[-190,87]];
// x, z, width, thickness, half clear span, height
export const gates = [[82,0,30,11,8,21],[-82,0,30,11,8,21],
  [270,0,42,37,9,23],[-294,3,36,24,7,17]];
// Colonnades: length runs along X unless turned.
export const arcades = [];
export const beds = [], benches = [], lamps = [], trees = [];
const solids = [
  [0,0,130,130], ...wings, ...pavilions.map(([x,z]) => [x,z,35,38]),
  [-56,-80,48,22], [-92,-19,10,26], [-92,9,10,12], [-92,-56,10,10],
  [218,-24,11,12], [218,18,11,12], [216,-60.6,72,2.8],
  [557,-8,179,14.4], [696,-4,0.28,5.6],
];
for (const s of [-1,1]) {
  solids.push([0,105*s,52,80], [0,145*s,58,4]);
  for (const x of [-25,-15,-5,5,15,25]) solids.push([x,154*s,1.9,1.9]);
  for (const t of [-1,1]) {
    solids.push([s*62,t*62,10,10]);
    arcades.push([s*82,t*39,48,6,true]);
  }
  arcades.push([114,s*66,52,7,false],[-129,s*66,82,10,false]);
  arcades.push([130,s*36,64,8,false]);
  // Side arches at Gate 3 leave the central mapped pedestrian path open.
  solids.push([412,-5+s*9.5,10,3],[412,-5+s*19,10,4]);
  for (const [x,z,w,d,r] of gates) solids.push([x,z+s*(r+w/2)/2,d,w/2-r]);
  for (const x of [115,154,-124,-230]) {
    const z = s*(x > 0 ? 20 : 26);
    beds.push([x,z,26,5]);
    benches.push([x,z-3.35*s,s < 0 ? 0 : Math.PI]);
    for (const t of [-1,1]) trees.push([x+8*t,z,8.5,'cypress']);
  }
  for (const x of [100,135,169,204,238,-110,-148,-215,-249]) lamps.push([x,13*s]);
  for (const x of [-153,-138,-123,-108,105,120,135,150,165]) trees.push([x,s*51,9,'plane']);
  for (const z of [-167,-133,-102,102,133,167]) lamps.push([38*s,z]);
  for (const x of [481,511,541,571,601,631]) {
    const z = s < 0 ? -30 : 9;
    trees.push([x,z,10,'cypress'],[x+14,z,8,'plane']);
    lamps.push([x+6,s < 0 ? -24 : 5.2]);
    benches.push([x+10,s < 0 ? -25 : 5.3,s < 0 ? 0 : Math.PI]);
  }
}
for (const [x,z,length,n,turn] of arcades) {
  for (let i=0; i<=n; i++) {
    const d = length*(i/n-0.5);
    solids.push([x+(turn?0:d),z+(turn?d:0),1.25,1.25]);
  }
}
const bins = new Map();
for (const [x,z,w,d] of [...solids, ...beds, ...benches.map(([x,z]) => [x,z,2.4,0.58]),
  ...lamps.map(([x,z]) => [x,z,0.5,0.5]), ...trees.map(([x,z]) => [x,z,0.4,0.4])]) {
  const a = w/2 + 0.18, b = d/2 + 0.18;
  for (let i=Math.floor((x-a)/32); i<=Math.floor((x+a)/32); i++) {
    for (let j=Math.floor((z-b)/32); j<=Math.floor((z+b)/32); j++) {
      const key = i*256+j;
      if (!bins.has(key)) bins.set(key,[]);
      bins.get(key).push([x,z,a,b]);
    }
  }
}

export function blocked(x,z,drive=false) {
  const u = (x-X)*C + (z-Z)*S, v = (z-Z)*C - (x-X)*S;
  if (u < -320 || u > 700 || Math.abs(v) > 180) return false;
  if (drive && ((u < 316 && Math.abs(v) < 107) || (Math.abs(u)<43 && Math.abs(v)<175) ||
      (Math.abs(u-412)<6 && Math.abs(v+5)<21) || (u>464 && u<660 && v>-34 && v<13))) return true;
  if ((u+180)**2 + (v+6)**2 < 12.95**2) return true;
  const list = bins.get(Math.floor(u/32)*256+Math.floor(v/32));
  if (list) for (const [a,b,w,d] of list) if (Math.abs(a-u)<w && Math.abs(b-v)<d) return true;
  return false;
}
