// Darabad: from Ajudaniyeh to the summit. Last field is the approach
// [eye x, eye z, pitch, optional subject x & z], not the search location.
export const bounds = [7640, -17990, 8930, -12360];
const stops = [
  ['Darabad Museum of Natural History', 'موزه طبیعت و حیات وحش دارآباد', 7875, -12785, 'museum',
    'Shemiran · Wildlife galleries and the villa loggia', 'Dar Abad Iran Wildlife Museum موزه آثار طبیعی و حیات وحش ایران',
    [7872, -12754, 0.175, 7876, -12773]],
  ['Darabad Wildlife Museum Gate', 'سردر موزه حیات وحش دارآباد', 7913, -12761, 'landmark',
    'Museum Street · Split slate gateway', 'Mooze St خیابان موزه', [7922, -12760, 0.33]],
  ['Darabad Camptosaurus', 'مجسمه کامپتوزوروس دارآباد', 7885, -12763, 'landmark',
    'Museum court · Jurassic herbivore', 'Dinosaur دایناسور دارآباد', [7882, -12754, 0.16]],
  ['Darabad · Wildlife of Iran Hall', 'سالن حیات وحش ایران', 7875, -12793, 'museum',
    'Inside the museum · Wild goats of the Alborz', 'Persian ibex پستانداران کل و بز', [7874, -12782, 0.07, 7874, -12793]],
  ['Darabad · Geology Hall', 'سالن زمین‌شناسی دارآباد', 7858, -12784, 'museum',
    'Inside the museum · Minerals and fossils', 'Crystals سنگواره کانی سنگ', [7866, -12782, 0.03]],
  ['Darabad · Aquarium', 'سالن آبزیان دارآباد', 7893, -12784, 'museum',
    'Inside the museum · Freshwater tanks', 'Reptiles آکواریوم خزندگان', [7885, -12783, 0.04]],
  ['Human Park', 'هیومن پارک', 7858, -12829, 'fair',
    'Darabad · Anatomy and the giant heart', 'Human body park پارک بدن انسان', [7856, -12804, 0.12]],
  ['Doctor Land', 'دکترلند', 7872, -12829, 'fair',
    'Darabad · Children’s hospital play park', 'Dr Land دکتر لند', [7873, -12811, 0.11]],
  ['Darabad Solar Observatory', 'رصدخانه خورشیدی دارآباد', 7895, -12829, 'view',
    'Museum garden · Telescope dome and orrery', 'Observatory astronomy رصد خانه نجوم', [7888, -12808, 0.16]],
  ['Darabad Meteorite Museum', 'موزه شهاب‌سنگ دارآباد', 7899, -12818, 'museum',
    'Solar observatory · Space rocks', 'Meteor museum موزه شهاب سنگ', [7903, -12810, 0.04]],
  ['Darabad Insect Dome', 'گنبد حشرات دارآباد', 7830, -12818, 'museum',
    'Museum garden · Butterflies under copper ribs', 'Butterfly dome پروانه‌ها', [7833, -12805, 0.14]],
  ['Honeybee Research Centre · Darabad', 'مرکز تحقیقات زنبور عسل دارآباد', 7818, -12796, 'museum',
    'Museum garden · Apiary and honeycomb pavilion', 'Bee museum مرکز زنبور', [7824, -12783, 0.13]],
  ['Roya Park', 'رویا پارک', 7893, -12741, 'fair',
    'Darabad · Optical illusions and trick art', 'Dream Park پارک رویا موزه خطای دید', [7896, -12722, 0.15]],
  ['Darabad 6D Cinema', 'سینمای شش‌بعدی دارآباد', 7869, -12740, 'cinema',
    'Darabad · Motion cinema', 'سینمای ۶ بعدی موزه', [7867, -12726, 0.13]],
  ['Amir Chocolate · Darabad', 'امیر شکلات دارآباد', 7855, -12718, 'cafe',
    'Museum garden · Coffee terrace', 'Amirchocolate امیرشکلات', [7864, -12705, 0.21]],
  ['Darabad Nature Park', 'پارک طبیعت دارآباد', 7934, -12642, 'park',
    'South museum garden · Cypress walk and pavilion', 'Darabad museum park محوطه موزه حیات وحش', [7931, -12624, 0.2]],
  ['Darabad Fruit and Vegetable Market', 'میدان میوه و تره‌بار دارآباد', 7710, -12863, 'shop',
    'Kuhpayeh · Covered produce stalls', 'Bazaar میوه و تره بار', [7723, -12861, -0.07, 7705, -12871]],
  ['Shohadaye Darabad Sports Complex', 'مجموعه ورزشی شهدای دارآباد', 8001, -12988, 'stadium',
    'Varzeshgah Street · Football ground', 'Darabad Stadium ورزشگاه شهدای داراباد', [7996, -12995, 0.12, 8005, -13014]],
  ['Ajudaniyeh Park', 'بوستان آجودانیه', 7859, -12491, 'park',
    'Pocket garden · Tile fountain', 'Ajoudanieh پارک آجودانیه', [7869, -12486, 0.16]],
  ['Darabad Square', 'میدان دارآباد', 8273, -13133, 'square',
    'Pour Ebtehaj Street · Bronze eagle', 'Dar Abad Sq میدان داراباد', [8270, -13123, 0.16]],
  ['Life Cafe · Darabad', 'کافه لایف دارآباد', 8388, -13385, 'cafe',
    'Riverside café and footbridge', 'Life Café لایف کافه', [8379, -13377, 0.39]],
  ['Saheli Darabad Park', 'پارک ساحلی دارآباد', 8754, -12518, 'park',
    'River terraces · Footbridges and plane trees', 'Darabad River Park بوستان ساحلی', [8764, -12503, 0.09, 8748, -12518]],
  ['Darabad River', 'رودخانه دارآباد', 8725, -12568, 'lake',
    'Saheli Park · North river walk', 'Rudkhaneh Dar Abad رود دره دارآباد', [8744, -12556, 0.055]],
  ['Rahmanabad Forest Trail', 'جنگلبانی رحمان‌آباد', 7746, -13960, 'mountain',
    'Darabad · Forestry post and pine trail', 'Rahaman Abad Forestry جنگل رحمان آباد', [7733, -13952, 0.045]],
  ['Darabad Mountain Trailhead', 'ورودی کوه دارآباد', 8288, -13891, 'mountain',
    'River crossing below the switchbacks', 'Darabad hiking trail مسیر کوهنوردی دارآباد', [8289, -13878, 0.22, 8287, -13897]],
  ['Sarband Ghalak', 'سربند غلاک', 8319, -14135, 'mountain',
    'Darabad · Teahouse terrace and trail fork', 'Sarband Ghalagh داراباد', [8314, -14124, 0.33, 8328, -14118]],
  ['Zardband Valley', 'دره زردبند', 8424, -14367, 'view',
    'Darabad · Ridge lookout', 'Darreh Zard Band', [8432, -14362, -0.29, 8416, -14369]],
  ['Doab-e Sir Darud', 'دوآب سیردرود', 8105, -14736, 'mountain',
    'Darabad · Fork of the mountain streams', 'Do Ab Sirdaroud دو آب', [8102, -14747, -0.04, 8108, -14727]],
  ['Kabootar Khan Waterfall', 'آبشار کبوترخان', 8004, -14986, 'mountain',
    'Darabad · Western ravine', 'Kabutar Khan کبوتر خان', [7992, -14973, 0.4]],
  ['Hoda Narvan Spring', 'چشمه هدی نارون', 8438, -14995, 'mountain',
    'Darabad · Stone spring on the eastern trail', 'Hodi Narvan چشمه هدی', [8431, -14987, 0.4]],
  ['Tangeh Khoshkeh Waterfall', 'آبشار تنگه خشکه', 8493, -15180, 'mountain',
    'Darabad · Rock chute below the ridge', 'Tange Khoshke', [8481, -15167, 0.64]],
  ['Chal Magas Waterfall', 'آبشار چال مگس', 7844, -15750, 'mountain',
    'Darabad · Cascades at the tributary', 'Chalmagas چال‌مگس', [7827, -15744, 0.46]],
  ['Haft Howz Spring · Darabad', 'چشمه هفت حوض دارآباد', 7702, -16078, 'mountain',
    'Baghcheh Khalil trail · Seven basins', 'Haft Hoz سر هفت حوض', [7713, -16072, 0.31]],
  ['Darabad Peak & Shelter', 'قله و جانپناه دارآباد', 8854, -17913, 'mountain',
    'Shemiran ridge · Summit refuge', 'Mount Darabad Mongchal مونگچال دارآباد جان پناه', [8858, -17902, 0.08]],
];
export const places = stops.map(s => s.slice(0, 7));
export function view([x, z]) {
  const stop = stops.find(s => s[2] === x && s[3] === z);
  if (!stop) return;
  const [u, v, pitch, a = x, b = z] = stop[7];
  return { p: [u, v], heading: Math.atan2(a - u, v - b), pitch };
}

// Only the mapped market shed, Life Café and the small summit hut are
// generic extrusions. The museum itself is a green polygon with POIs.
export function lot(x, z, points) {
  return (Math.abs(x - 7695.31) < 0.2 && Math.abs(z + 12888.77) < 0.2 && points.length === 13) ||
    (Math.abs(x - 8380.1) < 0.2 && Math.abs(z + 13395.3) < 0.2 && points.length === 10) ||
    (Math.abs(x - 8853.8) < 0.2 && Math.abs(z + 17913.4) < 0.2 && points.length === 5);
}

// Sparse footprint grid; visits to the very long empty sections of ridge
// shouldn't scan all the small exhibits down in the museum.
const bins = new Map();
function solid(x, z, a, b = a, angle = 0, mode = 'box') {
  const r = Math.hypot(a, b) + 1;
  const item = { x, z, a, b, mode, c: Math.cos(angle), s: Math.sin(angle) };
  for (let i = (x - r) >> 5; i <= (x + r) >> 5; ++i) {
    for (let j = (z - r) >> 5; j <= (z + r) >> 5; ++j) {
      const key = i * 2048 + j;
      if (!bins.has(key)) bins.set(key, []);
      bins.get(key).push(item);
    }
  }
}
const round = (x, z, r) => solid(x, z, r, r, 0, 'disc');
// Entrance, cutaway gallery and loggia supports.
for (const s of [-1, 1]) {
  solid(7875 + 20.8 * s, -12785, 0.38, 12);
  solid(7875 + 12 * s, -12773.2, 9.2, 0.4);
  solid(7875 + 18.3 * s, -12784, 2.4, 8.2);
  solid(7875 + 3.8 * s, -12770, 0.45);
  solid(7913, -12761 + 4.1 * s, 1.1, 1.12);
  solid(7908.5, -12761 + 5.51 * s, 5.43, 0.29);
  solid(7830 + 1.65 * s, -12818, 0.56);
  solid(7818 + 5.06 * s, -12790.5, 1.04, 0.4);
  round(7858 + 7.97 * s, -12819.1, 1.03);
  solid(7893 + 6.49 * s, -12733.8, 2.92, 0.71);
}
solid(7875, -12796.8, 21, 0.37);
solid(7875, -12793, 5.2, 2.5);
round(7885, -12763, 3.32);
solid(7858, -12829, 11.6, 8.6);
solid(7873, -12829, 4.5, 8.6);
round(7895, -12829, 6.72);
solid(7899, -12818, 1.95, 0.9);
round(7890, -12817, 1.37);
solid(7830, -12818, 5.88, 5.88, 0, 'dome');
solid(7818, -12796, 6.6, 4.3);
solid(7893, -12741, 10.1, 6.4);
solid(7869, -12740, 7.3, 5.3);
solid(7857, -12718, 6.75, 4.9);
round(7853, -12709.5, 0.81);
round(7862.8, -12709.5, 0.81);
solid(7920, -12663, 3.5, 2.2);
round(7934, -12656, 3.8);
solid(7695, -12873, 20, 7.4, -1.45);
solid(7695 + 8.58 * Math.sin(1.45), -12873 + 8.58 * Math.cos(1.45), 19.3, 0.56, -1.45);
solid(8004 + 16.3 * Math.sin(0.283), -13014 - 16.3 * Math.cos(0.283), 20.5, 1.4, 0.283);
solid(8273, -13133, 1.62, 2.1);
round(7859, -12491, 1.95);
solid(8390, -13385, 4.8, 9.1, -0.1);
solid(8377, -13401, 13, 4.2, 0.55);
solid(7746, -13960, 4.3, 3.6);
solid(8329, -14118, 4.3, 3.4, 0.76);
solid(8854, -17913, 2.43, 3.86, -0.45);
for (const a of [[8004, -14986, 5.6], [8493, -15180, 3.64], [7844, -15750, 6.6],
  [8438, -14995, 1.6], [7702, -16078, 1.8]]) round(...a);
// Vehicle-free areas stop short of the through streets and the museum drive.
for (const [x, z, a, b, angle] of [
  [7857, -12812, 45, 33, 0], [7876, -12767, 39, 33, 0], [7928, -12644, 21, 31, 0],
  [8004, -13014, 30, 18, 0.283], [8758, -12478, 18, 86, -0.17],
  [8729, -12569, 11, 33, -0.54], [8288, -13891, 6, 10, 0],
]) solid(x, z, a, b, angle, 'pedestrian');

export function blocked(x, z, drive) {
  const list = bins.get((x >> 5) * 2048 + (z >> 5));
  if (!list) return false;
  for (const q of list) {
    if (!drive && q.mode === 'pedestrian') continue;
    const u = x - q.x, v = z - q.z;
    if (q.mode === 'dome') {
      if ((v < 0 || Math.abs(u) > 2.1) && Math.abs(Math.hypot(u, v) - 5.74) < 0.16) return true;
      continue;
    }
    if (q.mode === 'disc' ? u * u + v * v <= q.a * q.a :
      Math.abs(u * q.c + v * q.s) <= q.a && Math.abs(v * q.c - u * q.s) <= q.b) return true;
  }
  return false;
}
