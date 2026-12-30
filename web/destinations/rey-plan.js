// East, south, clockwise angle (XZ plane), radius including the approach.
// The renderer and the walk test both use these local metre frames.
export const plots = {
  tower: [4128, 11022, Math.PI / 4, 53],
  culture: [4214, 11176, 0, 130],
  spring: [4075, 10286, -0.37, 92],
  wall: [4048, 10249, -0.06, 78],
  rashkan: [4657, 10503, 0, 271],
  garden: [3955, 10827, 0.61, 190],
  shrine: [4094, 10696, 0.38, 42],
  train: [2062, 11732, -0.08, 36],
  javan: [2308, 10183, 0.35, 40],
  hill: [6187, 12261, 0, 133],
  bibi: [8419, 12139, 0.38, 70],
  gabri: [4588, 12891, -0.067, 125],
  bazaar: [3299, 12501, 0.59, 140],
  tuti: [3164, 12608, 0.52, 50],
  raga: [4385, 12736, 0.04, 90],
  razi: [3424, 11867, 0, 88],
};
export const bounds = [2010, 10090, 8520, 13030];

export function world(id, x, z) {
  const [a, b, t] = plots[id], c = Math.cos(t), s = Math.sin(t);
  return [a + x * c - z * s, b + x * s + z * c];
}

const arrivals = [];
function stop(id, en, fa, x, z, kind, subtitle, aliases, u, v, pitch, tx = x, tz = z) {
  const p = world(id, u, v);
  const [a, b] = world(id, tx, tz);
  arrivals.push({ p, heading: Math.atan2(a - p[0], p[1] - b), pitch });
  return [en, fa, ...world(id, x, z).map(Math.round), kind, subtitle,
    'Rey Ray Shahr-e Rey شهرری ری ' + aliases];
}
export const places = [
  stop('tower', 'Toghrol Tower', 'برج طغرل', 0, 0, 'landmark',
    'Count the 24 brick folds and walk through the open drum.', 'Tughrul Toghrul Tughrol Toqrol Seljuk', 1.5, 31, 0.285),
  stop('spring', 'Cheshmeh Ali Spring', 'چشمه‌علی', 0, 4, 'landmark',
    'Follow the pool to the Qajar court carved in the rock.', 'Cheshme Ali Cheshmeh-Ali spring', -12, 16, 0.1, 0, 0),
  stop('spring', 'Fath Ali Shah Rock Relief', 'نقش‌برجستهٔ فتحعلی‌شاه', 0, 0, 'landmark',
    'Look for the crown, the falcon and the two rows of courtiers.', 'Fath-Ali Shah inscription کتیبه فتحعلی شاه', 1, 10.2, 0.245),
  stop('wall', 'Rey Castle Walls', 'باروی ری', 0, 0, 'landmark',
    'Pass through the rampart gate, then follow the path east to the bastion.', 'Ray Castle ancient fortification دیوار تاریخی چشمه علی', -9, 22, 0.18),
  stop('rashkan', 'Rashkan Castle', 'دژ رشکان', 0, 0, 'landmark',
    'Enter the broken south curtain and explore the rooms behind the iwan.', 'Rashkan Fortress Parthian قلعه رشکان', 2, 38, 0.13, -3, 10),
  stop('garden', 'Ibn Babawayh Cemetery', 'گورستان ابن بابویه', -37, 0, 'landmark',
    'Walk the cypress avenue between the memorials and the blue-tiled sanctuary.', 'Ibn-e Babawayh Ebn-e Babooyeh gardens', -62, 1, 0.075, 0, 0),
  stop('garden', 'Sheikh Saduq Mausoleum', 'آرامگاه شیخ صدوق', 0, 0, 'landmark',
    'Approach beneath the arcade from the south court.', 'Ibn Babawayh Sheikh Sadough Ebn Babouyeh', 0, 39, 0.195),
  stop('garden', 'Gholamreza Takhti Memorial', 'آرامگاه غلامرضا تختی', 26, 111, 'landmark',
    'The wrestler’s green stone beneath a modern pavilion.', 'Jahan Pahlavan Takhti جهان پهلوان تختی', 24, 99, -0.04),
  stop('garden', 'Dehkhoda Memorial', 'آرامگاه علی‌اکبر دهخدا', -146, 27, 'landmark',
    'Find the lexicographer’s pavilion on the west walk.', 'Dehkhoda Ali Akbar Dehkhoda', -146, 13, 0.04),
  stop('shrine', 'Imamzadeh Hadi & Zeynab Khatoon', 'امامزاده هادی و زینب خاتون', 0, 0, 'landmark',
    'Twin tiled bays on the northeast path from Ibn Babawayh.', 'Imamzadeh Hadi Zainab Khatun', -3, 19, 0.185, -5, 0),
  stop('bazaar', 'Rey Old Bazaar', 'بازار قدیمی ری', -41, 36, 'shop',
    'Walk among the spice shops to the lantern-lit crossing.', 'Traditional Grand Bazaar Bazar بازار سنتی شهر ری', -51, 0, 0.08, -2, 0),
  stop('bazaar', 'Rey Bazaar Chaharsu', 'چهارسوق بازار ری', 0, 0, 'shop',
    'Stand beneath the pierced brick cupola where the vaulted lanes meet.', 'Chahar Su Charsouq Charsou', 0, -13, 0.22),
  stop('bazaar', 'Hazrati Bazaar', 'بازار حضرتی', -1, 67, 'shop',
    'From the carpet aisle, take the west lane towards Bagh-e Tuti.', 'Hazrati Bazar راسته بازار شهر ری', -1, 63, 0.065, 0, 22),
  stop('tuti', 'Bagh-e Tuti', 'آرامستان باغ طوطی', 0, 5, 'landmark',
    'A quiet tree-lined memorial garden south of the old market.', 'Bagh Tooti Tuti Cemetery', 0, -15, 0.06, 0, 11),
  stop('train', 'Rey Steam Locomotive', 'ماشین دودی شهر ری', 0, 0, 'museum',
    'See the old “smoke car” beside Shahr-e Rey metro.', 'Mashin Doodi Mashin Dudi Tehran railway train', 13, 8, 0.015, 0, -1),
  stop('culture', 'Toghrol Cultural Complex', 'مجموعه فرهنگی و تجاری طغرل', 0, 0, 'shop',
    'Follow the curved shopping gallery to its reflecting pool.', 'Toghrol Mall cultural center Toghrul', 16, -27, 0.16, -12, 4),
  stop('javan', 'Javanmard-e Ghassab Tomb', 'بقعه جوانمرد قصاب', 0, 0, 'landmark',
    'A small Qajar monument on the edge of the park.', 'Javanmard Qassab Ghasab جوانمرد قصاب', 10, 16, 0.19),
  stop('hill', 'Naqareh Khaneh Tower', 'برج نقاره‌خانه', 0, 0, 'view',
    'Circle the ruined tower high above the plain of Rey.', 'Naghareh Khaneh Tabrak Yazid برج یزید', 14, 3, -0.08),
  stop('hill', 'Amir Inanj Dome Ruins', 'بقایای گنبد امیر اینانج', 50, 90, 'landmark',
    'Trace the surviving foundations and climb the trail to the tower.', 'Amir Inanaj Fakhr al-Dawla', 55, 107, 0.205),
  stop('bibi', 'Bibi Shahrbanu Shrine', 'بقعه بی‌بی شهربانو', 0, 0, 'landmark',
    'A mountain court with a tiled dome above the switchbacks.', 'Bibi Shahr Banu Shahrbanoo بی بی شهربانو', 26, 1, 0.105, 0, 0),
  stop('gabri', 'Gabr Castle', 'قلعه گبری', 20, 4, 'landmark',
    'Follow the earthen walls to the east gate of Qaleh Gabri.', 'Gabri Ghabri Castle Gabr Fortress', 103, 26, 0.125, 76, 6),
  stop('raga', 'Raga Cinema', 'پردیس سینمایی راگا', 3, 4, 'cinema',
    'Walk in from the park beneath the curved marquee to the three halls.', 'Raga Cineplex سینما راگا', -4, 56, 0.184, 0, 24),
  stop('razi', 'Razi Library', 'کتابخانه رازی', 11, -47, 'landmark',
    'Shaded book arcade at the north end of the park.', 'Ketabkhaneh Razi', -8, -31, 0.09),
  stop('razi', 'Zakariya Razi Park', 'بوستان زکریای رازی', 0, 0, 'park',
    'Take the garden loop from the fountain to the library.', 'Rhazes Park Zakaria Razi', 3, 19, 0.013),
  stop('spring', 'Cheshmeh Ali Park', 'بوستان چشمه علی', 7, 34, 'park',
    'Meet under the tea pavilion before following the path to the rock relief.', 'Cheshme Ali Park', 13, 30, 0.05, 22, 46),
  stop('rashkan', 'Rashkan Park', 'بوستان رشکان', -236, 32, 'park',
    'A shaded garden path leads east to the Parthian ruins.', 'Boostan Rashkan', -236, 54, 0.02),
];

export function view([x, z]) {
  const i = places.findIndex(p => p[2] === x && p[3] === z);
  const v = arrivals[i];
  if (v) return { ...v, p: [...v.p] };
}

// Exact packet starts avoid swallowing adjacent street fronts, including the
// warehouses still standing inside Qaleh Gabri. Centres support point-only calls.
const lots = [
  [4123,11012,4123,11021], [4092,11054,4097,11061],
  [4072,10295,4080,10283], [4154,11135,4216,11177], [4242,11121,4298,11151],
  [3951,10787,3955,10827], [3909,10840,3934,10832], [3820,10772,3820,10767],
  [3816,10777,3812,10778], [3834,10772,3829,10773], [3820,10787,3823,10781],
  [3911,10936,3918,10936], [3923,10937,3923,10933], [3906,10934,3910,10933],
  [4110,10696,4094,10696], [2310,10190,2308,10182], [3229,12593,3248,12506],
  [8421,12110,8419,12141], [8402,12140,8407,12115], [8419,12181,8426,12168],
  [8440,12118,8436,12123],
  [4407,12720,4388,12740], [3442,11808,3435,11820],
];
const starts = new Set(lots.map(([a, b]) => a * 32768 + b));
export function lot(x, z, points) {
  if (points?.length) return starts.has(points[0][0] * 32768 + points[0][1]);
  return lots.some(([a, b, u = a, v = b]) => Math.abs(x - u) < 1.5 && Math.abs(z - v) < 1.5);
}

// Paired side walls, as [centre X, centre Z, width, depth]. Open spaces
// remain playable both before and after the renderer has streamed the site.
export const ramparts = [
  [-21.75,0,40.5,3.8], [31,0,59,3.8],
];
export const keep = [
  [-12,-74,176,5], [-12,78,176,5], [-100,2,5,152], [76,-35.25,5,77.5], [76,44.75,5,66.5],
];
export const ruin = [
  [-16,15,23,3.6,6.2], [15.5,15,23,3.6,5.3], [-27,2,3,28,4.7],
  [27,5,3,22,3], [27,-16,3,13,1.8], [-15,-22,27,3,3.7], [16,-22,24,3,2.4],
  [-11,4,2.5,10,3.5], [-16,-1,12,2,2.1], [10,4,2.4,8,2], [17,-1,16,2,1.4],
  [-6,-11,6,3,6.4], [6,-11,6,3,6.4], [-8,-16,2,8,3.4], [8,-16,2,8,2.8],
  [16,-12,7,1.4,1], [19,-16,1.6,8,1.4], [-19,-10,13,1.7,1.2],
];
export const shops = [
  [-8,-21,9,35],[7.5,-21,8,35],[-8,33,9,59],[7.5,13,8,19],[5.3,36,3.6,12],
  [-31,-8,37,9],[-30,8,35,9],[15,-8,7,9],[14.5,8,6,9],
  [-30,44,35,6],[-30,56,35,6],[-35,61,45,6],[-33,75,53,7],
  [-20,93,15,29],[-52,93,15,29],[-43,-21,13,17],[-21,-21,17,17],
  [-43,26,10,29],[-20,26,15,29],
];
export const gallery = [
  [-59,-40],[-60,-12],[-52,7],[-24,37],[7,53],[42,60],[76,56],[96,41],
  [98,22],[91,12],[65,-1],[51,-1],[29,6],[12,20],[5,20],
  [-24,-12],[-25,-43],[-32,-59],[-40,-65],[-50,-60],
];
export const annex = [[29,-56],[68,-21],[99,-6],[116,4],[101,-27],[40,-87],[26,-73]];
export const screen = [[-9,0,12,8],[9,0,12,8]];
const rectangles = {
  tower: [[-9,37,13,1.5],[9,37,13,1.5],[11,8,1.6,2.5]],
  wall: ramparts,
  garden: [[0,0,32,28],[-146,27,8.5,6.5],
    [26,111,1.3,2.65],[26,114,10,0.5],[21,111,0.5,6],[31,111,0.5,6]],
  shrine: screen,
  spring: [[0,-6,38,12]],
  rashkan: ruin,
  bibi: [[-6,0,11,30],[5,-13,10,5],[5,12,10,6],[11,-8.76,1,12.58],[11,8.76,1,12.58],
    [1,21,30,0.5]],
  train: [[0,0,2.8,16]],
  javan: [[0,0,9,10]],
  gabri: keep,
  bazaar: [...shops,[-26,-3.04,46,0.87],[-26,3.04,46,0.87],
    [-3.04,-21,0.87,35],[3.04,-21,0.87,35],[-3.04,33,0.87,59],
    [3.04,33,0.87,59]],
  tuti: [[2.77,8.75,0.55,0.92],[-2.77,8.75,0.55,0.92]],
  razi: [[11,-47,13,23]],
  raga: [[0,-6,72,27],[-23,13,18,11],[23,13,18,11],[0,9,38,5],
    [0,20,7.3,3.8]],
};
const circles = {
  wall: [[-32,0,5.1],[31,0,5.1],[60,0,5.1]],
  rashkan: [[-26,15,4.9],[27,15,4.6]],
  gabri: [[-100,-74,8],[76,-74,8],[-100,78,8],[76,78,8]],
  culture: [[12,-7,7,4]],
  bazaar: [[-33,26,3.2,5.2],[-36,93,3,6]],
  spring: [[0,2,18.3,5.85],[-20,-4,6,5.5],[21,-4,6.6,6]],
  razi: [[0,0,6]],
  raga: Array.from({length:6}, (_, i) => {
    const t=(i*6-15)*0.065;
    return [26*Math.sin(t),2+26*Math.cos(t),0.43];
  }),
};
function inside(x, z, points) {
  let a = points.at(-1), hit = false;
  for (const b of points) {
    if ((a[1] > z) !== (b[1] > z) &&
      x < a[0] + (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1])) hit = !hit;
    a = b;
  }
  return hit;
}
const frames = Object.entries(plots).map(([id,[x,z,t,r]]) =>
  ({ id, x, z, c: Math.cos(t), s: Math.sin(t), r }));
export function blocked(x, z, drive = false) {
  const pad = drive ? 0.72 : 0.16;
  for (const f of frames) {
    const dx = x - f.x, dz = z - f.z;
    if (Math.abs(dx) > f.r || Math.abs(dz) > f.r) continue;
    const u = dx * f.c + dz * f.s, v = dz * f.c - dx * f.s;
    if (f.id === 'tower') {
      const r = Math.hypot(u,v);
      if (r < 8.22 + pad && r > 5.42 - pad && (drive || Math.abs(u) > 0.98)) return true;
    } else if (f.id === 'garden') {
      if (Math.abs(Math.abs(u)-22) < 0.58+pad && Math.abs(v) < 22+pad &&
          Math.abs(v-Math.round(v/6.28)*6.28) > 2.67-pad) return true;
    } else if (f.id === 'culture') {
      if (inside(u,v,gallery) || inside(u,v,annex)) return true;
    } else if (f.id === 'hill') {
      const r = Math.hypot(u,v);
      if (r >= 3.05 - pad && r <= 4.8 + pad && (v < 0 || Math.abs(u) > 1.08)) return true;
      const d = Math.hypot(u - 50, v - 90);
      if (d >= 6 - pad && d <= 8.1 + pad && Math.abs(u - 50) > 1.9) return true;
    }
    if (rectangles[f.id]) for (const [a,b,w,d] of rectangles[f.id])
      if (Math.abs(u - a) < w / 2 + pad && Math.abs(v - b) < d / 2 + pad) return true;
    if (circles[f.id]) for (const [a,b,r,t = r] of circles[f.id])
      if (((u-a)/(r+pad)) ** 2 + ((v-b)/(t+pad)) ** 2 < 1) return true;
  }
  return false;
}
