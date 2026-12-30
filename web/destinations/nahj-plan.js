// The two park phases, the Punak reach and the upper valley above Niayesh.
// Guide coordinates are map references, NOT where the walker should spawn.
export const bounds = [-5450, -9380, -5030, -4525];

// Last three fields: feet, pitch, optional bearing (otherwise look at pin).
const stops = [
  ['Nahj al-Balagheh Park', 'بوستان نهج‌البلاغه', -5256, -5602, 'park',
    'Hemmat terraces · down to the valley', 'Nahjol Balaqe Park Nahjul Balagha Nahjolbalagheh پارک نهج البلاغه',
    [-5272, -5609], -0.22, 3.09],
  ['Aseman Suspension Bridge', 'پل معلق آسمان', -5237, -5172, 'landmark',
    'West portal · walk across to Pardisan', 'Nahj al-Balagheh Suspension Bridge Sky Bridge Asman پل معلق بوستان نهج البلاغه',
    [-5386.68, -5140.42], 0.145, 1.354],
  ['Aseman Bridge · Pardisan Gate', 'ورودی پردیسان پل آسمان', -5095, -5198, 'view',
    'East ramp · facing Punak', 'Pardisan Park Sky Bridge پردیسان',
    [-5077.08, -5201.59], 0.15, -1.749],
  ['Farahzad River', 'رودخانه فرحزاد', -5271, -5356, 'lake',
    'Riffles below the high bridge', 'Poonak River رود فرحزاد رود پونک',
    [-5279, -5332], -0.025, 2.92],
  ['Nahj al-Balagheh · Phase 2', 'بوستان نهج‌البلاغه؛ فاز دو', -5270, -5107, 'park',
    'River bend · suspension bridge panorama', 'Nahjol Balaqe Park Phase 2 فاز دوم نهج البلاغه',
    [-5250, -5091], 0.23, -0.07],
  ['Farahzad · East Pools', 'آب‌نمای شرقی نهج‌البلاغه', -5207, -5117, 'lake',
    'Twin water gardens on the east bank', 'Phase 2 fountains آبنما',
    [-5188, -5102], -0.13],
  ['Marino Restaurant', 'رستوران مارینو', -5361, -5125, 'food',
    'West rim · bridge garden', 'Marino Nahj',
    [-5362, -5110], 0.06],
  ['Game Geek Café', 'کافه گیم گیک', -5379, -5096, 'cafe',
    'West rim · board games', 'GameGeekCafe',
    [-5379, -5084], 0.06],
  ['Abina Café Restaurant', 'کافه رستوران آبینا', -5364, -5094, 'cafe',
    'West rim · parasol terrace', 'Abina International کافه رستوران بین المللی ابینا',
    [-5365, -5080], 0.05],
  ['Nahj al-Balagheh Amusement Park', 'شهربازی نهج‌البلاغه', -5243, -4912, 'fair',
    'Phase 2 · riverbank rides', 'Phase 2 Funfair شهر بازی بوستان نهج البلاغه',
    [-5257, -4889], 0.22],
  ['Autism Park', 'بوستان اوتیسم', -5127, -4885, 'park',
    'Sensory garden on the eastern slope', 'Autism garden بوستان اتیسم',
    [-5127, -4871], -0.04],
  ['Nahj al-Balagheh Prayer Hall', 'نمازخانه بوستان نهج‌البلاغه', -5247, -4837, 'landmark',
    'Phase 2 · east bank', 'Namazkhaneh',
    [-5246, -4863], 0.18],
  ['Nahj al-Balagheh Playground', 'زمین بازی فاز دوم نهج‌البلاغه', -5386, -4806, 'fair',
    'West bank · slides and swings', 'Nahj Ol-Balagheh Park Second Phase Playground',
    [-5386, -4790], 0.185],
  ['Bidaki Entrance', 'ورودی بیدکی', -5392, -4590, 'landmark',
    'South gate · Hakim side', 'Bideki Gate Nahj',
    [-5404, -4595], -0.02, 1.48],
  ['Hemmat · Park Footbridge', 'پل عابر پیاده همت', -5312, -5670, 'view',
    'Walk between the two park phases', 'Hemmat Nahj connector همت نهج البلاغه',
    [-5311.9, -5626.5], 0.28, -0.006],
  ['Gol Café · Ostad Nazari', 'کافه گل استاد نظری', -5386, -5963, 'cafe',
    'West entrance · flower court', 'Cafe Gol',
    [-5395, -5948], 0.09, 0.02],
  ['Bilino Construction Park', 'شهربازی بیلینو', -5233, -6026, 'fair',
    'Phase 1 · little excavators', 'Billino kids park شهر بازی بیلینو کودکان',
    [-5234, -6006], 0.055],
  ['Nahj al-Balagheh Bridge', 'پل نهج‌البلاغه', -5200, -6269, 'view',
    'Phase 1 · west approach across the river', 'Nahjolbalagheh pedestrian bridge پل نهج البلاغه',
    [-5252.07, -6272.29], 0.145, 1.626],
  ['Eivanak Café', 'کافه ایوانک', -5095, -6318, 'cafe',
    'Upper east terrace', 'Eyvanak Cafe',
    [-5104, -6307], 0.11, 0.05],
  ['Eivanak Entrance', 'ورودی ایوانک', -5086, -6377, 'landmark',
    'From Shahrak-e Gharb to the mosque', 'Eyvanak gate',
    [-5101, -6368], -0.04, -1.56],
  ['Nahj · Unknown Martyrs Memorial', 'مقبره شهدای گمنام نهج‌البلاغه', -5168, -6327, 'landmark',
    'Garden pavilion above the footbridge', 'Shohadaye Gomnam مزار شهدای گمنام',
    [-5169, -6310], 0.155],
  ['Nahj al-Balagheh Mosque', 'مسجد بوستان نهج‌البلاغه', -5167, -6380, 'landmark',
    'Phase 1 · tile court and dome', 'Masjed Nahj',
    [-5172, -6348], 0.25],
  ['Wood Land Lounge', 'کافه رستوران وود لند لانژ', -5163, -6440, 'cafe',
    'River café · timber screens', 'Woodland Lounge',
    [-5171, -6434], 0.09, 0.73],
  ['6D Cinema · Nahj', 'سینما شش بعدی نهج‌البلاغه', -5171, -6487, 'cinema',
    'At the bend beside the river', '6D Cinema سینما ۶ بعدی',
    [-5183, -6476], 0.18],
  ['Nahj al-Balagheh · Phase 1', 'بوستان نهج‌البلاغه؛ فاز یک', -5150, -6778, 'park',
    'Punak · cycle path and picnic garden', 'Nahjol Balaqe Park Phase 1 فاز اول نهج البلاغه',
    [-5142, -6766], 0, -0.33],
  ['Nahj al-Balagheh Skate Park', 'زمین اسکیت پارک نهج‌البلاغه', -5160, -6833, 'stadium',
    'North lawn · ramps and grind rails', 'Skatepark roller skating',
    [-5162, -6814], 0.02],
  ['Bagh-e Safa', 'باغ صفا', -5286, -6894, 'park',
    'Punak · orchard and garden pool', 'Baghe Safa Garden',
    [-5286, -6875], -0.05],
  ['Termeh Traditional Restaurant', 'رستوران سنتی ترمه', -5359, -6937, 'food',
    'Punak · garden dining beside Bagh-e Safa', 'Terme',
    [-5358, -6921], 0.06],
  ['Baghestan Traditional Restaurant', 'رستوران سنتی باغستان', -5366, -6868, 'food',
    'Punak · pavilion in the trees', 'Baghestan',
    [-5366, -6853], 0.07],
  ['Lio Café', 'کافه لیو', -5332, -7173, 'cafe',
    'West bank · garden tables', 'Leo café',
    [-5332, -7159], 0.05],
  ['Farahzad Valley', 'روددره فرحزاد', -5210, -7249, 'park',
    'The willow bend below Punak', 'Farahzad river valley Darreh Farahzad دره فرحزاد',
    [-5197, -7267], -0.08, -2.95],
  ['Imamzadeh Eynali and Zeynali', 'امامزادگان عینعلی و زینعلی', -5345, -7365, 'landmark',
    'Punak · shrine court above the river', 'Ein Ali Zein Ali عین علی زین علی',
    [-5342, -7384], 0.25, -2.88],
  ['Punak · Farahzad Footbridge', 'پل پیاده فرحزاد در پونک', -5278, -7419, 'view',
    'Garden path to the shrine bank', 'Poonak bridge',
    [-5306.48, -7416.67], 0.11, 1.524],
  ['Farahzad Eco Park', 'اکوپارک فرحزاد', -5289, -9032, 'park',
    'Upper valley · riverside nature trail', 'Eco Park Farahzad اکو پارک فرحزاد',
    [-5306, -9032], -0.02, -1.49],
  ['Dayi Akbar Restaurant', 'رستوران دایی اکبر', -5270, -8946, 'food',
    'Dining platforms above the eco-park', 'Daei Akbar',
    [-5270, -8930], 0.09],
  ['Bistoon Restaurant', 'رستوران بیستون', -5246, -9186, 'food',
    'Abshar crossing · garden rooms', 'Bisutun Bistoun',
    [-5238, -9169], 0.05, -0.22],
  ['Chehelsotoun Restaurant', 'رستوران چهلستون', -5330, -9191, 'food',
    'Columned terrace on the west bank', 'Chehel Sotoun Forty pillars',
    [-5327, -9175], 0.065],
];

export const places = stops.map(s => s.slice(0, 7));
export function view([x, z]) {
  const stop = stops.find(s => s[2] === x && s[3] === z);
  if (!stop) return;
  const [, , , , , , , p, pitch, heading] = stop;
  return { p: [...p], heading: heading ?? Math.atan2(x - p[0], p[1] - z), pitch };
}

// Only these four measured outlines are replaced, including the small shrine
// inside its larger imagery-derived courtyard. Keep the adjoining buildings.
export function lot(x, z, points) {
  return (Math.abs(x + 5169) < 1 && Math.abs(z + 6378) < 1) ||
    (Math.abs(x + 5169.75) < 1 && Math.abs(z + 6487) < 1) ||
    (Math.abs(x + 5245.25) < 1 && Math.abs(z + 4835) < 1) ||
    (Math.abs(x + 5346.75) < 1 && Math.abs(z + 7366) < 1 && points?.length === 4);
}

// Counter locations differ slightly from POIs at parking and street edges.
export const cafes = [
  [-5361, -5125, 6, 'Marino', 'مارینو', 'sea'],
  [-5379, -5096, 4.7, 'Game Geek Café', 'کافه گیم گیک', 'game'],
  [-5364, -5094, 5, 'Abina', 'آبینا', 'sun'],
  [-5395, -5963, 4, 'Café Gol', 'کافه گل', 'rose'],
  [-5104, -6319, 4, 'Eivanak', 'کافه ایوانک', 'sun'],
  [-5163, -6442, 5, 'Wood Land Lounge', 'وود لند لانژ', 'wood'],
  [-5270, -8946, 8, 'Dayi Akbar', 'دایی اکبر', 'wood'],
  [-5240, -9186, 6, 'Bistoon', 'بیستون', 'rose'],
  [-5330, -9191, 8, 'Chehelsotoun', 'چهلستون', 'sea'],
  [-5359, -6937, 7, 'Termeh', 'ترمه', 'rose'],
  [-5366, -6868, 8, 'Baghestan', 'باغستان', 'wood'],
  [-5332, -7173, 5, 'Lio', 'کافه لیو', 'sun'],
];

// Half extents; only solid cores, never an entire park or a footbridge.
const solids = [
  ...cafes.map(([x, z, w]) => [x, z, w, 3]),
  ...cafes.flatMap(([x, z, w], i) => i === 5 ? [] :
    [-1, 1].map(s => [x + s * 0.7 * w, z + 7, 1.22, 0.64])),
  [-5169, -6378, 7, 11], [-5246, -4839, 6.5, 8], [-5346.7, -7366, 4.8, 4.9],
  [-5170, -6487, 4.3, 4], [-5168, -6327, 2.45, 1.5], [-5286, -6894, 5.2, 8.3],
  [-5243, -4912, 6.7, 3.8], [-5229, -4903, 4.9, 4.9],
  [-5235, -6026, 2.5, 1.5], [-5244, -6017, 2.5, 1.5], [-5389, -4808, 1.6, 1.6],
  [-5160, -6842, 5, 1.7], [-5155, -6825, 3, 1.5],
  [-5209.8, -5106, 3.9, 9.95], [-5222.2, -5036.5, 3.9, 10.36],
];

// [z, western edge, eastern edge]. Simplified water ways/polygon; separate
// reaches at street crossings, culverts and visibility boundaries.
export const banks = [
  [[-9350,-5265,-5257],[-9221,-5275,-5267],[-9197,-5281,-5273]],
  [[-9157,-5293,-5285],[-9076,-5321,-5313],[-8992,-5349,-5341],[-8907,-5378,-5370],
    [-8813,-5392,-5384],[-8760,-5376,-5368],[-8709,-5340,-5332],[-8658,-5303,-5295]],
  [[-8658,-5303,-5295],[-8549,-5287,-5279],[-8483,-5293,-5285],[-8401,-5291,-5283],
    [-8341,-5248,-5240],[-8260,-5254,-5246],[-8204,-5237,-5229],[-8135,-5211,-5203],
    [-8101,-5224,-5216],[-8086,-5220,-5212],[-8028,-5230,-5222],[-7980,-5279,-5271]],
  [[-7735,-5293,-5287],[-7689,-5294,-5288],[-7629,-5273,-5267],[-7596,-5273,-5267],
    [-7535,-5259,-5253],[-7483,-5255,-5249],[-7460,-5264,-5258],[-7413,-5284,-5278],
    [-7395,-5287,-5281],[-7343,-5278,-5272],[-7306,-5258,-5252],[-7243,-5193,-5187],
    [-7223,-5178,-5172],[-7187,-5163,-5157],[-7152,-5160,-5154],[-7106,-5170,-5164],[-7082,-5176,-5170]],
  [[-7047,-5176,-5170],[-6942,-5149,-5143],[-6838,-5121,-5115],[-6814,-5117,-5111],
    [-6742,-5120,-5114],[-6663,-5126,-5120],[-6615,-5125,-5119],[-6534,-5120,-5114],
    [-6515,-5125,-5119],[-6498,-5140,-5134]],
  [[-6475,-5166,-5160],[-6446,-5205,-5199],[-6414,-5213,-5207],[-6336,-5210,-5204],
    [-6288,-5208,-5202],[-6253,-5209,-5203],[-6205,-5220,-5214],[-6115,-5244,-5238]],
  [[-6115,-5244,-5238],[-6092,-5247,-5241],[-6057,-5237,-5231],[-6042,-5224,-5218],
    [-6021,-5212,-5206],[-5996,-5209,-5203],[-5986,-5211,-5205],[-5956,-5226,-5220],
    [-5933,-5235,-5229],[-5895,-5237,-5231],[-5837,-5251,-5245],[-5822,-5257,-5251],
    [-5805,-5269,-5263],[-5782,-5271,-5265]],
  [[-5531,-5276,-5270],[-5478,-5286,-5268],[-5430,-5296,-5276],[-5391,-5286,-5271],
    [-5327,-5272,-5253],[-5245,-5279,-5258],[-5206,-5266,-5245],[-5118,-5236,-5217]],
  [[-5118,-5236,-5217],[-4940,-5285,-5264],[-4883,-5296,-5280],[-4695,-5269,-5250],
    [-4643,-5274,-5253],[-4588,-5272,-5254],[-4547,-5267,-5254]],
];

function inChannel(x, z) {
  for (const line of banks) {
    if (line[0][0] > z || line.at(-1)[0] < z) continue;
    for (let j = 1; j < line.length; j++) {
      const a = line[j - 1], b = line[j];
      if (b[0] < z) continue;
      const t = (z - a[0]) / (b[0] - a[0]);
      return x > a[1] + (b[1] - a[1]) * t - 0.87 && x < a[2] + (b[2] - a[2]) * t + 0.87;
    }
  }
  return false;
}

// Longitudinal pockets closed to cars. Deliberate breaks at Abshar, Niayesh,
// the parking loops, Hemmat and Hakim. All heights on the bridges belong to
// the city's Overpasses sampler; the path BELOW must still work independently.
const gardens = [
  [-5390, -9300, -5250, -9200], [-5350, -9100, -5310, -9030],
  [-5390, -9030, -5318, -8950], [-5410, -8950, -5370, -8750],
  [-5350, -8650, -5240, -8410], [-5310, -8410, -5238, -8210],
  [-5270, -8210, -5200, -8050], [-5330, -7700, -5240, -7330],
  [-5290, -7330, -5140, -7100], [-5340, -6930, -5260, -6860],
  [-5180, -7100, -5100, -6860], [-5210, -6860, -5080, -6760],
  [-5250, -6430, -5185, -6140], [-5295, -6140, -5185, -5730],
  [-5360, -5630, -5170, -4770], [-5310, -4770, -5170, -4570],
  [-5410, -5230, -5360, -5110],
  [-5410, -4990, -5360, -4780],
];
export function blocked(x, z, drive) {
  if (x < bounds[0] || z < bounds[1] || x > bounds[2] || z > bounds[3]) return false;
  if (drive) for (const [a, b, c, d] of gardens)
    if (z > b && z < d && x > a && x < c) return true;
  for (const [u, v, w, d] of solids)
    if (Math.abs(z - v) < d + 0.1 && Math.abs(x - u) < w + 0.1) return true;
  return inChannel(x, z);
}
