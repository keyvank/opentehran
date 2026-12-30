// East Tehran. One local metre frame per garden. Positive z faces the visitor;
// +a rotates its x axis from east towards south. Pins are on the walks, not in
// the centres of ponds or buildings. No dependence on renderer / streaming order.
import { layout } from './east-layout.js';

function garden(id, x, z, a, [u, v, yaw, pitch], en, fa, subtitle, aliases, kind = 'park') {
  const c = Math.cos(a), s = Math.sin(a);
  const p = [x + c * u - s * v, z + s * u + c * v].map(Math.round);
  return {
    id, x, z, c, s, a, p, heading: a + yaw, pitch,
    place: [en, fa, ...p, kind, subtitle, aliases],
  };
}

export const gardens = [
  garden('lavizan', 9386, -7765, 0.02, [-2, 15, 0.15, 0.035],
    'Lavizan Forest Park', 'بوستان جنگلی لویزان', 'High pine walk · Timber picnic shelters',
    'Lavizan Jungle Park Lavizān پارک جنگلی لویزان'),
  garden('shian', 9260, -7201, 0.32, [2, 10, -0.19, 0.14],
    'Shian Forest Park', 'بوستان جنگلی شیان', 'Samovars, kilims and a forest tea terrace',
    'Shiyan Shiaan Lavizan پارک جنگلی شیان'),
  garden('bam', 8742, -7231, -2.57, [1, 6, -0.12, -0.11],
    'Lavizan Lookout', 'بام لویزان', 'Shian ridge · Southwest panorama',
    'Bam e Lavizan Bam Shian بام شیان', 'view'),

  garden('birds', 11794, -7742, 0.28, [-1.5, 10, 0.24, 0.04],
    'Tehran Birds Garden', 'باغ پرندگان تهران', 'Lavizan · Flamingo pools and the timber crossing',
    'Bird Garden Tehran Bird Park باغ پرندگان لویزان'),
  garden('abchar', 11823, -7849, 0.67, [-1, 16, 0.09, 0.29],
    'Abchar Aviary', 'آبچر باغ پرندگان', 'Tehran Birds Garden · Cable canopy and flight pond',
    'Ab Char Abcher Aviary Waterfowl باغ پرندگان فاز دوم آبچر'),
  garden('dasht', 11808, -7695, -0.24, [-1, 7, 0.15, 0.005],
    'Dashtchar Garden', 'دشتچر باغ پرندگان', 'Tehran Birds Garden · Parrots and peacocks',
    'Dasht Char Dashtcher طاووس طوطی باغ پرندگان فاز اول'),

  garden('police', 13149.5, -6635.5, 0.34, [-3, 21, 0.12, 0.02],
    'Police Park', 'بوستان پلیس', 'Tehranpars · Octagonal fountain and pomegranate alleys',
    'Polis Park Police Garden Bagh Anari Tehran Pars پارک پلیس باغ اناری مجیدآباد'),
  garden('hormoz', 12912, -6586, 0.352, [-1, 28, 0.04, 0.15],
    'Arbab Hormoz Mansion', 'عمارت ارباب هرمز', 'Majidabad · Walk into the Iranian Graphics Museum',
    'Arbab Hormuz Iran Graphic Design Museum موزه گرافیک ایران عمارت مجیدآباد', 'museum'),
  garden('traffic', 13341, -6702, 0.34, [-5, 18, 0.26, -0.015],
    'Police Park Traffic Town', 'شهرک آموزش ترافیک پارک پلیس', 'Miniature streets · Tehranpars',
    'Traffic Education Park کودکان آموزش ترافیک'),
  garden('south', 12753.5, -6112, 0.29, [2, 29, -0.06, -0.04],
    'South Police Park', 'بوستان پلیس جنوبی', 'Esteghlal Boulevard · Pond and willow walk',
    'Tehranpars Police Park South پارک پلیس جنوبی'),

  garden('derakhti', 11535, -6316, 0.14, [15, 0, -1.57, -0.03],
    'Derakhti Park', 'بوستان درختی', 'Qanat Kowsar · Shaded exercise walk',
    'Derakhti Garden پارک درختی قنات کوثر'),
  garden('samar', 11268, -5339, 0.22, [2, 15, -0.12, 0.04],
    'Samarqandi Park', 'بوستان سمرقندی', 'Tile arcade and rose rills',
    'Samarghandi Samarkandi Park پارک سمرقندی'),
  garden('atlas', 11241, -4275, 0.15, [0, 10, 0, -0.025],
    'Atlas Park', 'بوستان اطلس', 'West Tehranpars · Climbing star and chess tables',
    'Atlas Garden پارک اطلس تهرانپارس غربی'),
  garden('water', 11607, -2867, -0.43, [-2, 11, 0.17, -0.03],
    'Tehranpars Water Park', 'بوستان آب تهرانپارس', 'Blue arches and a splash walk',
    'Water Park Tehran Pars پارک آب'),
  garden('eshragh', 13512, -3426, -0.63, [-4, 20, 0.18, 0.09],
    'Eshragh Cultural Center', 'فرهنگسرای اشراق', 'Garden stage · Music and print courts',
    'Eshraq Farhangsara فرهنگ سرای اشراق', 'landmark'),
  garden('piroozi', 8706, 329.5, -0.32, [0, -18, 3.14, 0],
    'Piroozi Park', 'بوستان پیروزی', 'Kolahdouz · Silver wings over the pool',
    'Pirouzi Victory Park پارک پیروزی'),
  garden('moallem', 8584, 564, -0.47, [-1, 12, 0.12, 0.055],
    'Moallem Park', 'بوستان معلم', 'Open book · Neighbourhood reading garden',
    'Moalem Teachers Park پارک معلم'),

  // The old pin (13838,-2351) is the district label. Gate 3 is on the winding
  // entrance road further east. Put the walk-through gate on its park side.
  garden('hesar', 16493, -2237, -1.65, [-1, 14, 0.07, 0.07],
    'Sorkheh Hesar', 'سرخه حصار', 'Forest park · Gate 3 and the wildlife walk',
    'Sorkhe Hesar Forest Park Sorkheh Hessar درب ۳ پارک جنگلی سرخه حصار سرخه‌حصار'),
  garden('cycle', 12647, -1777, -0.17, [-3, 10, 0.27, 0.035],
    'Sorkheh Hesar Cycle Trail', 'مسیر دوچرخه‌سواری سرخه حصار', 'Bicycle stand and pine circuit',
    'Sorkheh Hesar cycling پیست دوچرخه سواری سرخه حصار'),
  garden('west', 11942, -1821, 1.18, [2, 14, -0.14, 0.14],
    'Sorkheh Hesar Forest Walk', 'جنگل‌پیمایی سرخه حصار', 'Western woods · Stone picnic hearths and pines',
    'Sorkhehesar Jungle Park جنگل سرخه حصار'),
  garden('summit', 14910, -540, -1.21, [-2, 13, 0.1, -0.015],
    'Sorkheh Hesar Summit', 'قله سرخه حصار', 'Red ridge · Cairns and soaring eagles',
    'Sorkhehesar Peak Mount Sorkheh Hesar کوه سرخه‌حصار', 'mountain'),
  garden('yas', 14353, -10112, -2.61, [-4, 12, 0.24, -0.08],
    'Yas Fatemi Forest Park', 'بوستان جنگلی یاس فاطمی', 'North of Babaei · Wildflower trail',
    'Yas Forest Park Yas North یاس شمالی پارک جنگلی یاس فاطمی'),
  garden('yasSouth', 13058, -7603, 0.29, [4, 15, -0.24, 0.055],
    'South Yas Forest Park', 'بوستان جنگلی یاس جنوبی', 'South of Babaei · Twin family shelters',
    'Yas Fatemi South پارک یاس فاطمی جنوبی'),
  garden('sohanak', 13243, -10935, -2.95, [0, 12, 0, -0.105],
    'Sohanak Forest Park', 'بوستان جنگلی سوهانک', 'Alborz foothills · Raptor lookout',
    'Sohanak Forest Park Sohānak پارک جنگلی سوهانک', 'view'),
  garden('tello', 22732, -8447, -0.91, [-3, 15, 0.17, 0],
    'Tello Forest Park', 'بوستان جنگلی تلو', 'Hill camp · Pines above the switchbacks',
    'Tellow Telo Teloo Forest Park پارک جنگلی تلو'),
  garden('latian', 24765, -10694, -2.91, [-1, 10, 0.01, -0.125],
    'Latian Forest Park', 'پارک جنگلی لتیان', 'Latyan reservoir · South-facing shoreline walk',
    'Latyan Dam Lake Latian Lake دریاچه سد لتیان بوستان جنگلی لتیان', 'view'),
];

export const bounds = [8340, -11150, 24980, 710];
export const places = gardens.map(g => g.place);

export function view([x, z]) {
  const g = gardens.find(g => g.p[0] === x && g.p[1] === z);
  if (g) return { p: [...g.p], heading: g.heading, pitch: g.pitch };
}

// Only the mapped 36 × 16 m mansion is superseded. Preserve the food court,
// outbuildings and every other mapped / inferred building, even within parks.
export function lot(x, z, points) {
  return Math.abs(x - 12912) < 1 && Math.abs(z + 6585.75) < 1 &&
    (!points?.length || points.some(([u, v]) => u === 12898 && v === -6600));
}

export function blocked(x, z, drive = false) {
  if (x < bounds[0] || z < bounds[1] || x > bounds[2] || z > bounds[3]) return false;
  for (const g of gardens) {
    const dx = x - g.x, dz = z - g.z;
    if (Math.abs(dx) > 180 || Math.abs(dz) > 180) continue;
    const u = dx * g.c + dz * g.s, v = dz * g.c - dx * g.s;
    const pad = drive ? 0.73 : 0.14;
    const solids = layout(g).bins.get(Math.floor(u / 16) * 32 + Math.floor(v / 16));
    if (!solids) continue;
    for (const [a, b, w, d, round] of solids) {
      if (Math.abs(u - a) > w + pad || Math.abs(v - b) > d + pad) continue;
      if (!round || ((u - a) / (w + pad)) ** 2 + ((v - b) / (d + pad)) ** 2 <= 1) return true;
    }
  }
  return false;
}
