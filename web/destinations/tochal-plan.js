// Coordinates in the navigator's metre grid. The first pin supersedes the
// old approximate "Tochal" pin; the mountain summit has its own arrival.
export const bounds = [-384, -21248, 1920, -12544];

const stops = [
  ['Tochal', 'توچال', -109, -12600, 'mountain', 'Sports & recreation complex · entrance',
    'Tochal Complex Bam Tehran ورودی بام تهران مجموعه تفریحی و ورزشی توچال', -125, -12582, 0.27],
  ['Tochal Health Road', 'جاده سلامتی توچال', 103, -12717, 'park', 'Bam-e Tehran · valley walk',
    'Bam Tehran walking trail Jadeh Salamati پیاده روی بام تهران', 89, -12711, 0.06],
  ['Tochal Paintball Club', 'باشگاه پینت‌بال توچال', -27, -13366, 'fair', 'Health Road · outdoor arena',
    'Paint Ball مجموعه پینتبال توچال', -11, -13361, 0.28],
  ['Bam-e Tehran · Valley Lookout', 'بام تهران · چشم‌انداز دره', -23, -13512, 'view',
    'Health Road · Velenjak valley', 'Bame Tehran Bam Tehran بام ولنجک', -32, -13519, -0.28],
  ['Tochal Zipline', 'زیپ‌لاین توچال', 212, -13411, 'fair', 'Velenjak valley crossing',
    'Tochal Zip Line باشگاه زیپ لاین توچال', 199, -13426, 0.33],
  ['Lamiz Coffee · Tochal', 'قهوه لمیز توچال', 240, -13421, 'cafe', 'Health Road · coffee terrace',
    'Lamise Lamiz بام تهران', 236, -13438, -0.06],
  ['Tochal 5D Simulator', 'سینما ۵ بعدی بام تهران', 504, -13296, 'cinema', 'Bam-e Tehran · motion cinema',
    '5D cinema سینما پنج بعدی توچال', 498, -13283, 0.4],
  ['Tochal Slope Ride', 'سورتمه توچال', 547, -13293, 'fair', 'Alpine coaster · valley terminus',
    'Tochal sled toboggan coaster سورتمه بام تهران', 555, -13276, 0.38],
  ['Bam-e Tehran', 'بام تهران', 771, -13096, 'view', 'Tehran panorama · south terrace',
    'Roof of Tehran Bam Tehran Bam e Tehran Bame Tehran Bam-e-Tehran بام توچال', 769, -13105, -0.13],
  ['Tochal Ski Club', 'باشگاه اسکی توچال', 642, -13264, 'shop', 'Station 1 · ski equipment',
    'Tochal ski rental اجاره اسکی', 650, -13248, 0.18],
  ['Tochal Telecabin · Station 1', 'ایستگاه اول تله‌کابین توچال', 646, -13286, 'mountain',
    'Bam-e Tehran · lower terminal', 'First Station of Tochal Telecabin cable car gondola تله کابین توچال ۱',
    629, -13320, 0.045],
  ['Cheshmeh Chairlift', 'تله‌سیژ چشمه', 679, -13315, 'fair', 'Open chairs above the valley',
    'Tochal telesiege تله سی یژ چشمه', 667, -13299, 0.24],
  ['Cheshmeh · Upper Station', 'ایستگاه بالای تله‌سیژ چشمه', 766, -14234, 'view',
    'Chairlift · mountain terrace', 'Cheshmeh Aerialway تله سیژ چشمه توچال', 757, -14218, 0.36],
  ['Tochal Telecabin · Station 2', 'ایستگاه دوم تله‌کابین توچال', 751, -14700, 'mountain',
    'Ridge transfer · valley trail', 'Second Station of Tochal Telecabin ایستگاه دو توچال ۲', 756, -14678, 0.46],
  ['Tochal Telecabin · Station 5', 'ایستگاه پنجم تله‌کابین توچال', -20, -17502, 'mountain',
    'Palangchal junction · upper transfer', 'Fifth Station of Tochal Telecabin ایستگاه پنج توچال ۵',
    2, -17470, 0.33],
  ['Klassno Restaurant', 'رستوران کلاسنو', 34, -17506, 'food', 'Tochal · Station 5',
    'Klasno restaurant ایستگاه پنجم توچال', 42, -17471, 0.37],
  ['Tochal Rescue Station', 'ایستگاه امداد توچال', -31, -17576, 'landmark',
    'Mountain rescue · above Station 5', 'Tochal rescue امداد کوهستان', -32, -17560, 0.24],
  ['Tochal Telecabin · Station 7', 'ایستگاه هفتم تله‌کابین توچال', 753, -20176, 'mountain',
    'Upper terminal · summit trail', 'Seventh Station of Tochal Telecabin ایستگاه هفت توچال ۷',
    730, -20146, 0.29],
  ['Tochal International Ski Resort', 'پیست بین‌المللی اسکی توچال', 506, -20482, 'mountain',
    'North bowl · slalom and chairlift', 'Tochal ski slope پیست اسکی توچال', 517, -20472, -0.14],
  ['Tochal Hotel', 'هتل توچال', 102, -20801, 'hotel', 'Ski resort · north bowl',
    'Hotel Tochal هتل پیست اسکی توچال', 95, -20764, 0.17],
  ['Tochal Summit', 'قله توچال', 1799, -20454, 'mountain', 'Alborz crest · Ardalan and Karegar shelters',
    'Mount Tochal Peak جانپناه اردلان جانپناه کارگر قله‌ی توچال', 1787, -20434, 0.22],
];
export const places = stops.map(s => s.slice(0, 7));
export function view([x, z]) {
  const stop = stops.find(s => s[2] === x && s[3] === z);
  if (!stop) return;
  const [, , , , , , , a, b, pitch] = stop;
  return { p: [a, b], heading: Math.atan2(x - a, b - z), pitch };
}

// Suppress the specific mapped and imagery shells being rebuilt here, not
// their neighbours. Both the scene packet and collision reader use these
// same first vertices; a bounding box would also take out the access huts.
const shells = new Set([
  [-115,-12605], [103,-12709], [134,-12731], [140,-12742],
  [154,-12874], [155,-12880], [157,-12882], [162,-12885],
  [190,-12925], [190,-12928], [191,-12934], [191,-12939], [192,-12949],
  [-21,-13333], [-12,-13357], [-38,-13363], [-13,-13383],
  [211,-13410], [214,-13411], [238,-13429], [222,-13429],
  [494,-13299], [530,-13290], [529,-13289], [547,-13283],
  [631,-13301], [629,-13267], [666,-13231], [676,-13232], [684,-13315],
  [751,-14719], [746,-14735], [-23,-17477], [-38,-17507], [16,-17517],
  [-10,-17569], [756,-20158], [742,-20160], [85,-20796], [95,-20823],
  [1794,-20449], [1802,-20453],
].map(([x,z]) => x * 65536 + z));
export function lot(x, z, points) {
  return !!points?.length && shells.has(points[0][0] * 65536 + points[0][1]);
}

// [number, centre, clockwise bearing, half-width, half-depth]. A transfer
// station has two separate turning wheels, facing opposite valley mouths.
export const stations = [
  [1, 646, -13284, 0.07, 14, 15],
  [2, 747, -14711, -0.12, 8.6, 16],
  [5, -13, -17503, 0, 12, 19],
  [7, 753, -20176, 0.28, 8.5, 14],
];
// Pylon chainages along the projected spans, clear of the service roads.
export const lifts = [
  [[646,-13288], [748,-14705], [48,158,290,425,546,627,803,938,1065,1190,1283,1372]],
  [[746,-14718], [-15,-17496], [48,193,348,505,666,810,962,1107,1258,1405,1565,1720,1878,2032,2183,2329,2476,2630,2771,2834]],
  [[-16,-17509], [753,-20172], [70,188,336,486,634,788,936,1084,1235,1386,1513,1656,1802,1955,2107,2263,2419,2576,2720]],
  [[679,-13315], [766,-14234], [41,123,217,311,405,500,594,686,778,871], true],
  [[165,-20762], [716,-20214], [41,132,215,304,393,480,566,650,733], true],
].map(([a,b,marks,chair = false]) => {
  const length = Math.hypot(b[0]-a[0], b[1]-a[1]);
  const s = (b[0]-a[0])/length, c = (a[1]-b[1])/length;
  const line = [0,...marks,length].map(d => [a[0]+s*d, a[1]-c*d, d]);
  return { line, length, s, c, angle: Math.atan2(s, c), chair };
});

// Small, static bins; the collision shape doesn't depend on a render pass.
const cells = new Map();
const cell = (i,j) => i * 2048 + j;
function rect(x,z,w,d,a = 0,driveOnly = false) {
  const r = Math.hypot(w,d) + 0.2;
  const box = [x,z,w+0.14,d+0.14,Math.cos(a),Math.sin(a),driveOnly];
  for (let i = Math.floor((x-r)/32); i <= Math.floor((x+r)/32); i++)
    for (let j = Math.floor((z-r)/32); j <= Math.floor((z+r)/32); j++) {
      const key = cell(i,j);
      if (!cells.has(key)) cells.set(key,[]);
      cells.get(key).push(box);
    }
}
for (const { line, chair, angle } of lifts) {
  for (const [x,z] of line.slice(1,-1)) rect(x,z,chair ? 0.7 : 1.65,chair ? 0.7 : 1.55,angle);
  if (chair) for (const [x,z] of [line[0],line.at(-1)]) {
    rect(x,z,0.68,0.68);
    rect(x,z,4,4,angle,true);
  }
}
for (const [,x,z,a,w,d] of stations) {
  const c = Math.cos(a), s = Math.sin(a);
  rect(x,z,w,d,a,true);
  for (const t of [-1,1]) {
    rect(x+t*(w-1.6)*c,z+t*(w-1.6)*s,1.58,d-2,a);
    // Platform barriers, not an invisible wall across either entrance.
    rect(x+t*4.22*c,z+t*4.22*s,0.12,d-2.6,a);
  }
  rect(x,z,3.8,d-3,a);
}
// Freestanding structures, railings and stalls.
for (const box of [
  [-114.5,-12600.2,2.1,2.15,0.74], [-123.3,-12609,0.65,1.4,0.74],
  [-99.8,-12587.5,0.65,1.4,0.74], [117,-12712,11,3.9,-0.52],
  [140,-12736,4,4.7], [154.5,-12879,1.6,5.2,0.57], [192,-12935,1.45,12],
  [-25,-13380,10,4, -0.76], [-21,-13351,2,6,0.27],
  [-15,-13355,0.14,6], [-15,-13373,0.14,7], [-28,-13344,13,0.14],
  [-23,-13512,9.3,6,0.53,true], [-18.8,-13510.2,0.15,5,0.53],
  [212,-13411,3.1,3.1], [-25,-13332,2.4,2.4], [239,-13420,7.2,4,0.34],
  [504,-13296,9,3.9,0.12], [552,-13290,3.6,5], [530,-13292,3.6,5.5],
  [771,-13094,14,6,0,true], [771,-13088,14,0.15], [642,-13264,10.6,2.2],
  [669,-13228,8.5,2.5,-0.18], [34,-17506,15.2,11.5,-0.18],
  [-28,-17582,5,15,-0.7], [106,-20802,16,15,0.48],
  [1796,-20446.5,2.15,2.5], [1805,-20451.5,2.3,2.4],
  [1800,-20457,0.6,0.6], [511,-20491,2.5,3,-0.79],
]) rect(...box);
export const bunkers = [[-20,-13358],[-24,-13363],[-32,-13360],[-35,-13369],
  [-19,-13371],[-30,-13366],[-39,-13356],[-31,-13351]];
for (const [x,z] of bunkers) rect(x,z,1.1,1);
export function blocked(x,z,drive) {
  if (x < bounds[0] || z < bounds[1] || x > bounds[2] || z > bounds[3]) return false;
  const boxes = cells.get(cell(Math.floor(x/32), Math.floor(z/32)));
  if (boxes) for (const [a,b,w,d,c,s,vehicles] of boxes) {
    if (vehicles && !drive) continue;
    if (Math.abs((x-a)*c + (z-b)*s) <= w && Math.abs((z-b)*c - (x-a)*s) <= d) return true;
  }
  return false;
}
