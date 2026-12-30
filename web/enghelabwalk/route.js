// Paired carriageways (graph.gz, class 6, names 29/14570/14571), averaged
// at common eastings. Retain the bends at both flyovers; omit intermediate
// vertices within 3 cm of a straight run. Chainage crosses the square centres.
const line = [
  [-799,-106], [-780,-104.76], [-777.8,-104.721], [-768.3,-105.384], [-764.7,-105.551],
  [-758.8,-105.619], [-755.6,-105.576], [-750.4,-105.638], [-747.1,-105.456], [-710.7,-105.852],
  [-708.6,-106.116], [-700,-106.818], [-697.7,-107.104], [-691.9,-107.413], [-661.3,-108.413],
  [-638.4,-109.05], [-548,-111.385], [-519.5,-112.192], [-141.9,-121.006], [32.1,-125.149],
  [73.5,-126.365], [243.2,-130.734], [259.2,-131.42], [367.8,-134.74], [460.1,-137.37],
  [472.4,-137.786], [522.1,-138.52], [591.7,-141.278], [598.2,-141.47], [855.1,-147.13],
  [888.4,-147.7], [892.9,-147.491], [904.3,-148.584], [910.1,-148.335], [970.4,-148.971],
  [1341.3,-159.04], [1368.6,-160.5], [1387.4,-162.5], [1437.5,-163.299], [1532,-165.13],
  [1598.7,-166.634], [1663.9,-168.043], [1664.6,-168.134], [1686.8,-166.657], [1687.6,-166.754],
  [1728,-169], [1766.65,-168.424], [1767.4,-168.649], [1780.1,-171.061], [1783.4,-171.136],
  [1792.2,-171.527], [1796.5,-171.325], [1809.4,-171.99], [1828.8,-172.479], [1948.4,-175.949],
  [2031,-178.676], [2086.1,-180.21], [2136.7,-181.23], [2185.8,-182.407], [2241.6,-183.239],
  [2328.9,-185.296], [2346.6,-185.829], [2380.7,-187.099], [2419.9,-188.139], [2458.3,-188.402],
  [2543.1,-190.06], [2629.6,-191.912], [2713,-193.638], [2756.1,-194.603], [3107.5,-202.048],
  [3176.7,-202.604], [3200.3,-202.613], [3255.5,-203.727], [3257.5,-203.808], [3328.9,-204.46],
  [3335.5,-204.641], [3402.1,-204.978], [3444.4,-205.729], [3473,-206.019], [3510.3,-206.274],
  [3545.4,-206.932], [3634.8,-208.018], [3654.7,-208.211], [3688.8,-208.727], [3727.7,-209.653],
  [3780.3,-210.513], [3797.5,-210.732], [3831.1,-211.588], [3937.2,-213.391], [3953.8,-213.512],
  [3961,-213.327], [3988.8,-213.598], [4002,-213.492], [4079.5,-213.35], [4092.3,-213.577],
  [4130,-214.89], [4154.3,-215.908], [4163.5,-216.204], [4197.1,-216.421], [4271.15,-217.145],
  [4356,-254],
];
const distances = [0];
for (let i = 1; i < line.length; i++) {
  const [a, b] = line[i - 1], [x, z] = line[i];
  distances.push(distances[i - 1] + Math.hypot(x - a, z - b));
}
export const metres = distances.at(-1);
export function at(m) {
  if (m <= 0) return line[0];
  if (m >= metres) return line.at(-1);
  const i = distances.findIndex(d => d >= m);
  const t = (m - distances[i - 1]) / (distances[i] - distances[i - 1]);
  const [a, b] = line[i - 1], [x, z] = line[i];
  return [a + t * (x - a), b + t * (z - b)];
}

// One public approach per measured interval. Street pins aim along the
// pavement; their coordinates are independent of the mathematical median.
const walks = [
  ['Enghelab Book Market', 'راسته کتاب‌فروشان انقلاب', -484,-94, 'shop',
    'Walk east from the book stalls to the publishers opposite the university',
    'Enghelab Book Bazaar Enqelab Book Market بازار کتاب انقلاب', -491,-95.6,.09],
  ['Enghelab Street', 'خیابان انقلاب اسلامی', -35,-140, 'street',
    'From the book windows to Sepideh’s poster arcade and Vesal',
    'Enghelab Enqelab Revolution Shahreza شاهرضا خیابان انقلاب', -54,-139.5,.1],
  ['Valiasr Crossroads', 'چهارراه ولیعصر', 470,-137, 'street',
    'Follow the south pavement towards City Theater and the park',
    'Vali Asr Chaharrah Valiasr چهارراه ولی عصر', 417,-115.7,.08],
  ['College Bridge', 'پل کالج', 1159,-147, 'street',
    'Look along the span above the Hafez crossing',
    'Hafez College Bridge چهارراه کالج حافظ', 1123,-132,.09],
  ['West Ferdowsi · Enghelab', 'انقلاب، فردوسی غربی', 1647,-151, 'street',
    'Walk past the coffee bars to the square and its statue',
    'West Ferdosi Ferdowsi Square', 1614,-150.7,.075],
  ['Ferdowsi Shoe Row', 'راسته کفش فردوسی', 1941,-155, 'shop',
    'A continuous row of shop windows and leather goods',
    'Enghelab Shoe Market بازار کفش مردانه انقلاب', 1914,-158.3,.09],
  ['Darvazeh Dowlat Crossing', 'چهارراه دروازه دولت', 2353,-173, 'street',
    'Walk past the produce market towards the pedestrian bridge',
    'Darvaze Dolat Saadi سعدی', 2311,-166,.08],
  ['Pich-e Shemiran', 'پیچ شمیران', 2789,-170, 'street',
    'Ceramics beneath the Roshandelan Bridge approach',
    'Shariati Roshandelan Bridge پل روشندلان شریعتی', 2775,-173.7,.1],
  ['Pol-e Choobi', 'پل چوبی', 3408,-205, 'street',
    'Look east across the crossing towards the trading houses',
    'Pole Chubi Pol Choubi', 3361,-184,.07],
  ['Fire Station No. 2', 'ایستگاه شماره ۲ آتش‌نشانی', 4095,-241, 'landmark',
    'The diagonal engine house before the metro and square',
    'Fire Station 2 آتش نشانی دو', 4101,-234,.13,4101.5,-247.5],
  ['Imam Hossein Mosque', 'مسجد امام حسین', 4259,-305, 'landmark',
    'The tiled entrance on the north-west approach to the square',
    'Emam Hoseyn Mosque', 4267,-266,.24,4272,-276.5],
];
export const sections = walks.map((p, index) => {
  const start = index * 500, end = Math.min(start + 500, metres);
  return {
    start, end, a: at(start), b: at(end), place: p.slice(0, 7),
    x: p[10] ?? p[2], z: p[11] ?? p[3], eye: p.slice(7, 9), pitch: p[9],
  };
});
