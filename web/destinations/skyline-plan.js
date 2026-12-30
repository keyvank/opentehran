// District 22, inland from Chitgar. The string of sites is nearly six km
// long; only the individual mapped roofs below belong to this destination.
export const bounds = [-21805, -6520, -15835, -5480];
const visits = [
  ['Shahid Kharrazi Residential Complex', 'مجموعه مسکونی شهید خرازی', -21507, -6040, 'tower',
    'Kharazi Town · B11 and the paired A towers', 'Shahid Kharazi Kharrazi A11 A12 برج‌های شهرک شهید خرازی',
    -21521, -6154, -21499, -6072, 0.419],
  ['Kharazi Town', 'شهرک خرازی', -21562, -6168, 'district',
    'District 22 · Looking down the north court', 'Shahrak Kharrazi Chitgar B6 A5 A6 شهید خرازی',
    -21689, -6242, -21625.5, -6192, 0.398],
  ['Almas Tower (B1)', 'برج الماس چیتگر', -20143, -6071, 'tower',
    'Shahrak-e Chitgar · The folded B1 high-rise', 'Almas Diamond Tower برج الماس پهنه بی شهرک چیتگر',
    -20277, -6148, -20178, -6103.5, 0.444],
  ['Chitgar Tower B3', 'برج بی ۳ چیتگر', -20029, -6073, 'tower',
    'Chitgar Town · Opposing wings of B3', 'B3 Tower برج B3 چیتگر',
    -19971, -6144, -20016, -6084, 0.346],
  ['G1 Chitgar Tower', 'برج جی ۱ چیتگر', -20088, -6300, 'tower',
    'Chitgar Town · West butterfly court', 'G1 Tower برج G1 چیتگر',
    -20048, -6363, -20105, -6322, 0.35],
  ['G2 Chitgar Tower', 'برج جی ۲ چیتگر', -19847, -6211, 'tower',
    'Chitgar Town · East wing and gallery', 'G2 Tower برج G2 چیتگر',
    -19776, -6260, -19830, -6222, 0.378],
  ['G3 Chitgar Tower', 'برج جی ۳ چیتگر', -19943, -6299, 'tower',
    'Chitgar Town · North-east fan', 'G3 Tower برج G3 چیتگر',
    -19932, -6378, -19921, -6309, 0.334],
  ['G4 Chitgar Tower', 'برج جی ۴ چیتگر', -20116, -6173, 'tower',
    'Chitgar Town · West-facing fins', 'G4 Tower برج G4 چیتگر',
    -20098, -6233, -20137, -6197, 0.409],
  ['Tritium Twin Towers', 'برج‌های دوقلوی تریتیوم', -18528, -5563, 'tower',
    'West Chitgar · The twin diagonal façades', 'Tritium 1 2 برج دوقلو تریتیوم ۱ و ۲',
    -18579, -5499, -18577.5, -5550.5, 0.409],
  ['Setareh Gharb Tower', 'برج ستاره غرب', -18029, -6078, 'tower',
    'Sayyad Shirazi · The corner above the shops', 'West Star برج ستاره غرب شهرک صیاد شیرازی',
    -17960, -6088, -18021.5, -6084.5, 0.416],
  ['Persian Gulf Shopping Center', 'مجتمع تجاری خلیج فارس', -17991, -6006, 'shop',
    'Sayyad Shirazi · Furniture showrooms', 'Khaleej Fars Khalij-e Fars ساردین چوب مبلمان تیدا چوب',
    -17969, -6051, -17980, -6013, 0.18],
  ['Tamas Tower', 'برج تماس', -16586, -6267, 'shop',
    'Chitgar · Mobile and computer centre', 'Borj Tamas Electronics مرکز تخصصی موبایل و کامپیوتر',
    -16581, -6225, -16586, -6253, 0.306],
  ['Rose Mall', 'رزمال', -16207, -6398, 'shop',
    'Nahavand Boulevard · The rose façade', 'Rozmall Rosemall Rez Mall رز مال مجتمع تجاری رزمال نهاوند',
    -16298, -6399, -16241.5, -6407.5, 0.357],
  ['Trita Hospital', 'بیمارستان تریتا', -15906, -6400, 'hospital',
    'District 22 · West entrance and blue-glass wards', 'Trita Specialty Hospital بیمارستان فوق تخصصی تریتا',
    -15955, -6409, -15916, -6400, 0.398],
];
export const places = visits.map(v => v.slice(0, 7));
export function view([x, z]) {
  const stop = visits.find(v => x === v[2] && z === v[3]);
  if (!stop) return;
  const [, , , , , , , a, b, tx, tz, pitch] = stop;
  return { p: [a, b], heading: Math.atan2(tx - a, b - tz), pitch };
}

// Each run is a separate streaming batch. Store the packet vertices as
// west/north metres. Keep the vertex means *before* simplifying any returns:
// they also identify the exact roofs to retire in both street readers.
export const runs = [];
const roofs = new Map();
const key = (x, z) => Math.round(x * 10) * 100000 + Math.round(z * 10);
function run(name, proxy) {
  runs.push({ name, proxy, sites: [], left: Infinity, top: Infinity, right: -Infinity, bottom: -Infinity });
}
function site(type, id, h, entry, coords, garden = false, original) {
  const r = runs.at(-1), polygon = [];
  let x = 0, z = 0, area = 0;
  for (let i = 0; i < coords.length; i += 2) {
    x -= coords[i];
    z -= coords[i + 1];
    polygon.push([-coords[i], -coords[i + 1]]);
  }
  x /= polygon.length;
  z /= polygon.length;
  const [mx, mz, count] = original || [x, z, polygon.length];
  roofs.set(key(mx, mz), count);
  for (let i = 0; i < polygon.length; i++) {
    const [a, b] = polygon[i], [u, v] = polygon[(i + 1) % polygon.length];
    area += a * v - b * u;
  }
  // Orient every edge left-to-right as seen from outside.
  if (area > 0) {
    if (entry >= 0) entry = (2 * polygon.length - entry - 2) % polygon.length;
    polygon.reverse();
  }
  const xs = polygon.map(p => p[0]), zs = polygon.map(p => p[1]);
  const left = Math.min(...xs), top = Math.min(...zs), right = Math.max(...xs), bottom = Math.max(...zs);
  const f = { type, id, h, x, z, polygon, entry, left, top, right, bottom };
  if (entry >= 0) {
    const [a, b] = polygon[entry], [u, v] = polygon[(entry + 1) % polygon.length];
    const w = Math.hypot(u - a, v - b);
    // The entrance and flanking seats use exactly the same frame as the mesh.
    f.door = { x: (u + a) / 2, z: (v + b) / 2, c: (u - a) / w, s: (v - b) / w, w, garden };
  }
  r.sites.push(f);
  r.left = Math.min(left, r.left);
  r.top = Math.min(top, r.top);
  r.right = Math.max(right, r.right);
  r.bottom = Math.max(bottom, r.bottom);
}

// Kharrazi: the narrow A pairs splay in opposite directions between two
// broader B slabs. The C blocks at either end stay with the street layer.
[
  [21771,6309, 21734,6308, 21734,6281, 21772,6282],
  [21683,6285, 21720,6281, 21725,6303, 21684,6308],
  [21675,6310, 21638,6306, 21640,6280, 21676,6286],
  [21633,6310, 21596,6309, 21596,6282, 21634,6282],
  [21516,6311, 21479,6310, 21479,6283, 21516,6284],
  [21429,6289, 21466,6285, 21470,6307, 21430,6312],
  [21422,6311, 21385,6307, 21387,6281, 21424,6287],
  [21379,6309, 21341,6308, 21342,6281, 21379,6282],
  [21780,6193, 21744,6193, 21744,6165, 21780,6165],
  [21734,6188, 21696,6185, 21696,6164, 21736,6168],
  [21654,6189, 21652,6168, 21692,6164, 21691,6185],
  [21644,6192, 21607,6192, 21608,6165, 21644,6166],
  [21520,6193, 21484,6193, 21484,6166, 21521,6166],
  [21472,6193, 21434,6189, 21434,6167, 21474,6172],
  [21431,6189, 21431,6167, 21392,6170, 21393,6192],
  [21385,6193, 21348,6192, 21348,6165, 21385,6166],
  [21778,6072, 21741,6073, 21741,6046, 21778,6046],
  [21735,6070, 21694,6075, 21694,6052, 21732,6047],
  [21689,6075, 21648,6071, 21651,6048, 21688,6052],
  [21642,6073, 21605,6073, 21604,6045, 21642,6045],
  [21522,6073, 21484,6073, 21484,6046, 21522,6046],
  [21476,6070, 21473,6049, 21436,6054, 21437,6075],
  [21432,6054, 21394,6049, 21391,6070, 21432,6075],
  [21386,6072, 21349,6072, 21349,6046, 21386,6046],
  [21730,5955, 21730,5927, 21766,5927, 21766,5955],
  [21722,5953, 21726,5931, 21684,5921, 21684,5945],
  [21642,5952, 21639,5929, 21681,5921, 21680,5946],
  [21598,5954, 21598,5926, 21633,5926, 21633,5954],
  [21520,5952, 21483,5953, 21483,5926, 21520,5926],
  [21473,5950, 21436,5945, 21436,5923, 21476,5928],
  [21432,5945, 21432,5924, 21392,5927, 21394,5948],
  [21385,5953, 21349,5953, 21349,5927, 21385,5926],
].forEach((p, i) => {
  const bank = Math.floor(i / 4), j = i % 4;
  if (!j) run(`Kharrazi ${bank + 1}`);
  const letter = 'BAAB'[j], n = 1 + bank * 2 + (j > 1 ? 1 : 0);
  const south = (bank < 2 && i !== 0 && i !== 2) || i === 31;
  const mid = t => p[t * 2 + 1] + p[(t * 2 + 3) % 8];
  let entry = 0;
  for (let k = 1; k < 4; k++) {
    if (south ? mid(k) < mid(entry) : mid(k) > mid(entry)) entry = k;
  }
  site(letter, letter + n, bank === 6 ? 90 : 94, entry, p, !south || bank > 5);
});

// The G wings do not meet at right angles. In particular the waist of G4
// is only ten metres deep. Do not box in the triangular courts.
run('Chitgar G1');
site('wing', 'G1', 60, 6, [
  20043,6263, 20035,6276, 20026,6302, 20039,6305, 20058,6306, 20084,6305,
  20091,6310, 20120,6338, 20126,6342, 20135,6328, 20140,6314, 20142,6307,
  20144,6300, 20134,6297, 20105,6295, 20084,6294, 20076,6295, 20075,6289, 20055,6272,
], true);
run('Chitgar G2');
site('wing', 'G2', 60, 3, [
  19816,6180, 19808,6186, 19800,6200, 19796,6221, 19853,6221, 19863,6226,
  19897,6257, 19904,6240, 19912,6214, 19854,6209, 19843,6202,
], true);
run('Chitgar G3');
site('wing', 'G3', 60, 3, [
  19912,6267, 19904,6274, 19897,6287, 19892,6309, 19949,6309, 19960,6313,
  19993,6344, 20001,6327, 20008,6301, 19950,6296, 19940,6289,
], true);
run('Chitgar G4');
site('wing', 'G4', 60, 6, [
  20074,6136, 20066,6149, 20057,6175, 20070,6178, 20090,6179, 20115,6178,
  20122,6183, 20152,6211, 20158,6215, 20166,6201, 20171,6187, 20176,6173,
  20165,6170, 20136,6168, 20116,6168, 20108,6168, 20106,6162, 20087,6145,
], true);
run('Almas B1');
site('almas', 'B1', 140, 7, [
  20144,6067, 20120,6034, 20113,6045, 20107,6056, 20106,6069, 20116,6083,
  20145,6081, 20172,6112, 20184,6095, 20186,6081, 20178,6068,
], true);
run('Chitgar B3');
site('almas', 'B3', 60, 4, [
  20028,6066, 20058,6060, 20072,6069, 20058,6111, 20031,6080, 20000,6087,
  19986,6077, 20002,6040,
]);

run('Tritium');
site('twin', '2', 60, 3, [18566,5545, 18554,5570, 18577,5581, 18589,5556]);
site('twin', '1', 60, 0, [18524,5548, 18512,5574, 18534,5585, 18546,5559]);
// Where the distant shore scene already has a silhouette, give the near
// model the same 300 m proxy tile centre (see chitgar-shore.js).
run('Setareh Gharb', [-18150, -6150]);
site('star', 'star', 70, 0, [18015,6070, 18028,6099, 18050,6090, 18037,6060], true);
run('Persian Gulf Center');
site('gulf', 'gulf', 16, 0, [
  17953,5967, 18007,6059, 18028,6050, 18026,6037, 18008,6009, 17990,5997, 17966,5960,
], true);
run('Tamas');
site('tamas', 'tamas', 13, 7, [
  16547,6277, 16561,6280, 16565,6288, 16587,6290, 16600,6287, 16603,6292, 16607,6287,
  16620,6288, 16625,6258, 16610,6256, 16609,6261, 16602,6260, 16600,6258, 16597,6259,
  16591,6251, 16583,6256, 16580,6253, 16577,6256, 16568,6254, 16568,6250, 16553,6247,
]);
// Recessed electronics frontage in the supplemental packet, set back from
// the angled kerb to give it an open covered walk.
site('screen', 'screen', 26, 0, [
  16611,6249, 16548,6240, 16536,6260, 16549,6260, 16552,6246, 16568,6249,
  16569,6249, 16569,6254, 16577,6256, 16580,6253, 16583,6256, 16591,6251,
  16597,6259, 16602,6260, 16609,6261, 16611,6255,
], false, [-16580.86, -6248.89, 28]);
run('Rose Mall', [-16050, -6450]);
site('rose', 'rose', 50, 2, [
  16199,6457, 16229,6459, 16239,6425, 16244,6390, 16245,6377, 16236,6355, 16226,6351,
  16218,6357, 16146,6349, 16142,6363, 16188,6375, 16192,6386, 16189,6411, 16213,6419, 16201,6435,
], true);
site('petal', 'petal', 60, -1, [
  16188,6449, 16179,6445, 16170,6446, 16167,6452, 16165,6460, 16164,6480,
  16168,6488, 16176,6490, 16183,6489, 16189,6485, 16192,6476, 16194,6460,
]);
run('Trita', [-15750, -6450]);
site('trita', 'trita', 55, 4, [
  15871,6425, 15879,6434, 15892,6426, 15902,6410, 15918,6409, 15915,6391,
  15892,6395, 15878,6399, 15876,6411,
]);

function outside(x, z) {
  return x < bounds[0] || z < bounds[1] || x > bounds[2] || z > bounds[3];
}
export function lot(x, z, points) {
  if (outside(x, z)) return false;
  const count = roofs.get(key(x, z));
  return count !== undefined && (!points || points.length === count);
}
function inside(x, z, path) {
  let hit = false;
  for (let i = 0, j = path.length - 1; i < path.length; j = i++) {
    const [a, b] = path[i], [u, v] = path[j];
    if ((b > z) !== (v > z) && x < a + (z - b) * (u - a) / (v - b)) hit = !hit;
  }
  return hit;
}
export function blocked(x, z, drive = false) {
  if (outside(x, z)) return false;
  for (const r of runs) {
    if (x < r.left - 10 || x > r.right + 10 || z < r.top - 10 || z > r.bottom + 10) continue;
    for (const f of r.sites) {
      if (x >= f.left && x <= f.right && z >= f.top && z <= f.bottom && inside(x, z, f.polygon))
        return true;
      const e = f.door;
      if (!e) continue;
      const u = Math.abs((x - e.x) * e.c + (z - e.z) * e.s);
      const v = (z - e.z) * e.c - (x - e.x) * e.s;
      if (v < 0 || v > (e.garden ? 5.2 : 2.8)) continue;
      if (u < 3.84 && v <= 0.41) return true;
      if (drive && u < (e.garden ? 9.5 : 4.8)) return true;
      if (e.garden && Math.abs(u - 7.6) < 1.8 && Math.abs(v - 3.8) < 0.97) return true;
    }
  }
  return false;
}
