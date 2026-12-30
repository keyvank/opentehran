import { gates, frame, yurts, crags, rills, shelterPost } from './jamshidieh-layout.js';

export const bounds = [5300, -14380, 6060, -13800];

// The original park, lake, theatre, restaurants and gorge retain their local
// search coordinates. For the unlabelled features the pin marks the exhibit.
// After each guide tuple: approach east, south, pitch and optional sightline
// target (e.g. along the gorge instead of directly into its eastern wall).
const guide = [
  ['Jamshidieh Park', 'پارک جمشیدیه', 5841, -14021, 'park',
    'Stone Park · The seated figure and rose beds', 'Jamshidiyeh Jamshidieh Rocky Garden بوستان جمشیدیه پارک سنگی جمشیدیه وزیری',
    5844, -14011.5, 0.18],
  ['Jamshidieh · South Gate', 'ورودی جنوبی بوستان جمشیدیه', 5941, -13836, 'park',
    'From the parking entrance to the plane-tree walk', 'Jamshidieh entrance در ورودی',
    5951, -13832.4, 0.06],
  ['Jamshidieh · Stone Steps', 'پلکان سنگی جمشیدیه', 5870, -13962, 'park',
    'Twin flights alongside the descending water channel', 'Stone stairway rill جوی آب',
    5875.5, -13947.5, 0.095],
  ['Jamshidieh · Picnic Pavilion', 'آلاچیق جمشیدیه', 5924, -13947, 'park',
    'Octagonal shelter in the lower grove', 'Gazebo picnic rest house آلاچیق پارک جمشیدیه',
    5924, -13936, 0.215],
  ['Jamshidieh · Stone Drinking Fountain', 'آبخوری سنگی جمشیدیه', 5923, -13970, 'landmark',
    'A pair of cupped hands at the lower junction', 'Hands آبخوری دست سنگی',
    5924.5, -13964, 0.08],
  ['Jamshidieh · Bird Sculptures', 'مجسمه‌های پرندگان جمشیدیه', 5946, -14001, 'park',
    'Stone birds, reeds and spring pools', 'Birds sculpture باغ پرندگان سنگی',
    5948.5, -13994, 0.17],
  ['Jamshidieh · East Gate', 'ورودی شرقی جمشیدیه', 6032, -14055, 'park',
    'Upper cross walk to the lake and open-air stage', 'Jamshidieh Street خیابان جمشیدیه',
    6041.5, -14055, 0.06],
  ['Jamshidieh Amphitheatre', 'آمفی‌تئاتر جمشیدیه', 5929, -14090, 'theater',
    'A stone fan of seats cut into the hillside', 'Open-air amphitheater آمفی تئاتر پارک جمشیدیه',
    5929, -14099, -0.245],
  ['Jamshidieh · Goat Sculpture', 'مجسمه بز جمشیدیه', 5896, -14065, 'landmark',
    'Swept horns and a coat of iron strands', 'Mashhadi Ismaili goat بز کوهی مش اسماعیل',
    5897.5, -14058.5, 0.12],
  ['Jamshidieh Lake', 'حوضچه پارک جمشیدیه', 5865, -14085, 'lake',
    'Green railings, goldfish and cascading pond terraces', 'Jamshidieh pond دریاچه جمشیدیه ماهی قرمز',
    5881.2, -14090.3, -0.09, [5861, -14091]],
  ['Jamshidieh Waterfall', 'آبشار جمشیدیه', 5860, -14099, 'lake',
    'The artificial falls behind the lake walk', 'Cascade آبشار مصنوعی آب نما',
    5852.5, -14090.7, 0.36],
  ['Jamshidieh Restaurant & Coffee Shop', 'رستوران و کافی شاپ جمشیدیه', 5837, -14074, 'food',
    'A timber loggia with rugs and a brass samovar', 'Mountain tea house cafe چایخانه کافه جمشیدیه',
    5838, -14065, 0.22, [5832, -14075]],
  ['Jamshidieh Art House', 'نگارخانه جمشیدیه', 5815, -14055, 'museum',
    'Mountain paintings and ceramics under the eaves', 'Art gallery خانه هنر جمشیدیه',
    5815, -14040.5, 0.23],
  ['Jamshidieh · Tehran Overlook', 'چشم‌انداز تهران از جمشیدیه', 5882, -14116, 'view',
    'Above the waterfall · South over the terraces', 'Viewpoint panorama بام جمشیدیه منظره تهران',
    5881.5, -14120, -0.165],
  ['Ferdowsi Stone Garden', 'باغ سنگی فردوسی', 5550, -14073, 'park',
    'The western extension · Open book of the Shahnameh', 'Ferdowsi Park Ferdosi garden بوستان فردوسی پارک فردوسی شاهنامه',
    5551, -14063, 0.14],
  ['Jamshidieh to Kolakchal', 'مسیر جمشیدیه به کلکچال', 5587, -14255, 'mountain',
    'Hillside walk to the Turkmen tents and the summit trail', 'Kolak Chal Kolakchal trailhead کلک چال کوهنوردی',
    5595, -14251, 0.31, [5587, -14259]],
  ['Turkmen Restaurant', 'رستوران ترکمنی', 5507, -14300, 'food',
    'Ferdowsi Garden · Circular felt tents and tea platforms', 'Turkman Yurt خانه اقوام ترکمن سفره خانه ترکمنی',
    5516.6, -14293, 0.47],
  ['Tang-e Hesarak', 'تنگ حصارک', 5373, -14276, 'mountain',
    'The narrow trail between high rock faces', 'Hesarak gorge Tang Hesarak دره حصارک',
    5366, -14260, 0.34, [5352, -14277]],
];

export const places = guide.map(p => p.slice(0, 7));
export function view([x, z]) {
  const entry = guide.find(p => p[2] === x && p[3] === z);
  if (!entry) return;
  const [, , , , , , , a, b, pitch, [u, v] = [x, z]] = entry;
  return { p: [a, b], heading: Math.atan2(u - a, b - v), pitch };
}

export function lot(x, z, points) {
  return Math.abs(x - 5815) < 3 && Math.abs(z + 14055) < 3 ||
    Math.abs(x - 5924) < 1.5 && Math.abs(z + 13947) < 1.5 ||
    yurts.some(([u, v]) => Math.abs(x - u) < 3 && Math.abs(z - v) < 3);
}

// Inset from the parking lanes, the western service loop and the road on
// the north rim. Avoid using the entire OSM garden polygon: it spans roads.
const gardens = [
  [[5952,-13831],[6007,-13952],[6039,-14094],[6025,-14137],[5980,-14141],
    [5923,-14145],[5868,-14122],[5824,-14119],[5786,-14142],[5775,-14077],
    [5801,-14004],[5819,-13968],[5864,-13927],[5875,-13900],[5873,-13858],
    [5895,-13817],[5935,-13816]],
  [[5332,-14284],[5367,-14336],[5434,-14285],[5486,-14356],[5544,-14300],
    [5643,-14239],[5641,-14176],[5579,-14053],[5528,-14024],[5402,-14150]],
];

// Only initialise the small collision table on approach. Coordinates in
// this table are shared with the geometry, independent of terrain and Three.
let bins;
function index() {
  bins = new Map();
  function shape(x, z, w, d, angle = 0, round = false) {
    const r = Math.hypot(w, d), c = Math.cos(angle), s = Math.sin(angle);
    const test = (u, v) => {
      const a = ((u - x) * c + (v - z) * s) / w;
      const b = ((v - z) * c - (u - x) * s) / d;
      return round ? a * a + b * b < 1 : Math.abs(a) < 1 && Math.abs(b) < 1;
    };
    for (let i = Math.floor((x - r) / 16); i <= Math.floor((x + r) / 16); i++)
      for (let j = Math.floor((z - r) / 16); j <= Math.floor((z + r) / 16); j++) {
        const key = i * 2048 + j;
        if (!bins.has(key)) bins.set(key, []);
        bins.get(key).push(test);
      }
  }
  const rock = (x, z, a, b) => shape(x, z, a, b, 0, true);
  for (const [x, z, a, b] of crags) rock(x, z, a * 0.96, b * 0.96);
  for (const gate of gates) {
    const pt = frame(...gate);
    for (const side of [-1, 1]) shape(...pt(5.2 * side, 0), 2.7, 0.54, gate[2]);
  }
  shape(...frame(...gates[0])(6, -3.4), 1.7, 1.52, gates[0][2]);
  for (const [[x, z], [u, v]] of rills)
    shape((x + u) / 2, (z + v) / 2, Math.hypot(x - u, z - v) / 2, 0.56, Math.atan2(v - z, u - x));
  shape(5861, -14084, 17.85, 5.94, -0.141);
  shape(5861, -14101.5, 12.5, 6.8, -0.141);
  shape(5831.8, -14078.8, 7.15, 2.72);
  shape(5815, -14055.5, 6.66, 5.9);
  for (const x of [5826.86, 5829.91, 5833.98, 5836.77]) shape(x, -14074.3, 1.26, 0.79);
  for (const x of [5490, 5494, 5498]) shape(x, -14292, 1.24, 0.77);
  for (const x of [5504.22, 5509.78]) shape(x, -14302.92, 1.24, 0.77);
  shape(5507, -14305.36, 1.31, 0.42);
  for (let i = 0; i < 8; i++) rock(...shelterPost(i), 0.22, 0.22);
  for (const s of [-1, 1]) shape(5924 + s * 2.42, -13947, 0.59, 1.43);
  shape(5896, -14065, 2.07, 0.67, -0.12);
  shape(5923, -13970, 2.1, 0.92);
  shape(5929, -14081.7, 8.2, 1.24);
  rock(5841, -14021, 2.3, 1.82);
  rock(5946, -14001, 5.28, 2.6);
  rock(5550, -14073, 3.04, 1.89);
  for (const [x, z, r, open] of yurts) {
    if (!open) rock(x, z, r, r);
    else {
      // Two south-facing bays are open all the way to the ground.
      for (let i = 0; i < 16; i++) {
        if (i === 2 || i === 3 || i === 4) continue;
        const t = (i + 0.5) * Math.PI / 8;
        shape(x + r * Math.cos(t), z + r * Math.sin(t), 0.28, 1.14, t);
      }
    }
  }
}

export function blocked(x, z, drive) {
  if (x < bounds[0] || z < bounds[1] || x > bounds[2] || z > bounds[3]) return false;
  if (drive) for (const poly of gardens) {
    let hit = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [a, b] = poly[j], [u, v] = poly[i];
      if (b > z !== v > z && x < a + (z - b) * (u - a) / (v - b)) hit = !hit;
    }
    if (hit) return true;
  }
  if (!bins) index();
  return bins.get(Math.floor(x / 16) * 2048 + Math.floor(z / 16))?.some(test => test(x, z)) ?? false;
}
