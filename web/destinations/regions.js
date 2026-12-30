import * as abbasabad from './abbasabad-plan.js';
import * as bahman from './bahman-plan.js';
import * as bazaar from './bazaar-plan.js';
import * as gharb from './gharb-plan.js';
import * as khavaran from './khavaran-plan.js';
import * as lalehzar from './lalehzar-plan.js';
import * as saei from './saei-plan.js';
import * as tehranpars from './tehranpars-plan.js';
import * as vanak from './vanak-plan.js';
import * as razi from './razi-plan.js';
import * as skyline from './skyline-plan.js';
import * as sattarkhan from './sattarkhan-plan.js';
import * as yousef from './yousef-plan.js';
import * as botanical from './botanical-plan.js';
import * as cultural from './cultural-plan.js';
import * as darabad from './darabad-plan.js';
import * as darband from './darband-plan.js';
import * as east from './east-plan.js';
import * as ekbatan from './ekbatan-plan.js';
import * as elahieh from './elahieh-plan.js';
import * as eram from './eram-plan.js';
import * as fairground from './fairground-plan.js';
import * as goftogu from './goftogu-plan.js';
import * as heritage from './heritage-plan.js';
import * as jamshidieh from './jamshidieh-plan.js';
import * as kan from './kan-plan.js';
import * as laleh from './laleh-plan.js';
import * as mehrabad from './mehrabad-plan.js';
import * as mellat from './mellat-plan.js';
import * as nahj from './nahj-plan.js';
import * as narmak from './narmak-plan.js';
import * as railway from './railway-plan.js';
import * as rey from './rey-plan.js';
import * as shahr from './shahr-plan.js';
import * as sitir from './sitir-plan.js';
import * as sports from './sports-plan.js';
import * as tochal from './tochal-plan.js';
import * as asp from './asp-plan.js';
import * as azadivisit from './azadivisit-plan.js';
import * as bamland from './bamland-plan.js';
import * as bookgarden from './bookgarden-plan.js';
import * as carpets from './carpets-plan.js';
import * as chitgarforest from './chitgarforest-plan.js';
import * as cinema from './cinema-plan.js';
import * as daneshjoo from './daneshjoo-plan.js';
import * as darakeh from './darakeh-plan.js';
import * as dinosaurs from './dinosaurs-plan.js';
import * as enghelabwalk from './enghelabwalk-plan.js';
import * as foodhall from './foodhall-plan.js';
import * as golestan from './golestan-plan.js';
import * as haram from './haram-plan.js';
import * as iranmuseum from './iranmuseum-plan.js';
import * as jordancafes from './jordancafes-plan.js';
import * as lavasan from './lavasan-plan.js';
import * as modernart from './modernart-plan.js';
import * as mosalla from './mosalla-plan.js';
import * as music from './music-plan.js';
import * as niavaran from './niavaran-plan.js';
import * as nofel from './nofel-plan.js';
import * as oudlajan from './oudlajan-plan.js';
import * as pardisan from './pardisan-plan.js';
import * as saadabad from './saadabad-plan.js';
import * as shemirandining from './shemirandining-plan.js';
import * as tabiat from './tabiat-plan.js';
import * as vahdat from './vahdat-plan.js';
import * as valiasr from './valiasr-plan.js';
import { dining } from '../venues/index.js';
import { tours } from '../visits/index.js';

// Keep the plan data usable in the 2D map and offline checks. The matching
// geometry and animations are imported only on a visit to the area.
const catalog = {
  bahman: [bahman, 'South Tehran', 'جنوب تهران'],
  bazaar: [bazaar, 'Bazaar walks', 'بازار تهران'],
  gharb: [gharb, 'Shahrak-e Gharb', 'شهرک غرب'],
  khavaran: [khavaran, 'Khavaran', 'خاوران'],
  lalehzar: [lalehzar, 'Lalehzar', 'لاله‌زار'],
  saei: [saei, 'Saei Park', 'پارک ساعی'],
  tehranpars: [tehranpars, 'Tehranpars', 'تهرانپارس'],
  vanak: [vanak, 'Deh Vanak', 'ده ونک'],
  razi: [razi, 'Razi Park', 'پارک رازی'],
  skyline: [skyline, 'District 22', 'منطقه ۲۲'],
  sattarkhan: [sattarkhan, 'Sattarkhan', 'ستارخان'],
  yousef: [yousef, 'Yousef Abad', 'یوسف‌آباد'],
  abbasabad: [abbasabad, 'Abbasabad', 'عباس‌آباد'],
  botanical: [botanical, 'Botanical Garden', 'باغ گیاه‌شناسی'],
  cultural: [cultural, 'Culture & museums', 'فرهنگ و هنر'],
  darabad: [darabad, 'Darabad', 'دارآباد'],
  darband: [darband, 'Darband', 'دربند'],
  east: [east, 'East Tehran', 'شرق تهران'],
  ekbatan: [ekbatan, 'Ekbatan', 'اکباتان'],
  elahieh: [elahieh, 'Elahieh', 'الهیه'],
  eram: [eram, 'Eram Park', 'پارک ارم'],
  fairground: [fairground, 'Tehran Fairground', 'نمایشگاه بین‌المللی'],
  goftogu: [goftogu, 'Goftogu Park', 'بوستان گفت‌وگو'],
  heritage: [heritage, 'Sacred architecture', 'میراث معماری'],
  jamshidieh: [jamshidieh, 'Jamshidieh', 'جمشیدیه'],
  kan: [kan, 'Kan', 'کن'],
  laleh: [laleh, 'Laleh Park', 'پارک لاله'],
  mehrabad: [mehrabad, 'Mehrabad', 'مهرآباد'],
  mellat: [mellat, 'Mellat Park', 'پارک ملت'],
  nahj: [nahj, 'Nahj al-Balagheh', 'بوستان نهج‌البلاغه'],
  narmak: [narmak, 'Narmak', 'نارمک'],
  railway: [railway, 'Tehran Railway', 'راه‌آهن'],
  rey: [rey, 'Rey', 'ری'],
  shahr: [shahr, 'City Park', 'پارک شهر'],
  sitir: [sitir, 'Si Tir Street', 'خیابان سی تیر'],
  sports: [sports, 'Azadi Sports Complex', 'مجموعه ورزشی آزادی'],
  tochal: [tochal, 'Tochal', 'توچال'],
  asp: [asp, 'A.S.P. Towers', 'برج‌های آ.اس.پ'],
  azadivisit: [azadivisit, 'Azadi Cultural Complex', 'مجموعه فرهنگی آزادی'],
  bamland: [bamland, 'Bamland', 'بام‌لند'],
  bookgarden: [bookgarden, 'Book Garden', 'باغ کتاب'],
  carpets: [carpets, 'Carpet Museum', 'موزه فرش'],
  chitgarforest: [chitgarforest, 'Chitgar Forest', 'پارک جنگلی چیتگر'],
  cinema: [cinema, 'Cinema Museum', 'موزه سینما'],
  daneshjoo: [daneshjoo, 'Daneshjoo Park', 'پارک دانشجو'],
  darakeh: [darakeh, 'Darakeh', 'درکه'],
  dinosaurs: [dinosaurs, 'Jurassic Park', 'پارک ژوراسیک'],
  enghelabwalk: [enghelabwalk, 'Enghelab Street', 'خیابان انقلاب'],
  foodhall: [foodhall, 'Sana Food Court', 'فودکورت سانا'],
  golestan: [golestan, 'Golestan Palace', 'کاخ گلستان'],
  haram: [haram, 'Imam Khomeini Mausoleum', 'حرم امام خمینی'],
  iranmuseum: [iranmuseum, 'National Museum', 'موزه ملی ایران'],
  jordancafes: [jordancafes, 'Jordan cafés', 'کافه‌های جردن'],
  lavasan: [lavasan, 'Lavasan', 'لواسان'],
  modernart: [modernart, 'Contemporary Art', 'هنرهای معاصر'],
  mosalla: [mosalla, 'Grand Mosalla', 'مصلای تهران'],
  music: [music, 'Music Museum', 'موزه موسیقی'],
  niavaran: [niavaran, 'Niavaran Palace', 'کاخ نیاوران'],
  nofel: [nofel, 'Nofel Loshato Street', 'خیابان نوفل لوشاتو'],
  oudlajan: [oudlajan, 'Oudlajan', 'عودلاجان'],
  pardisan: [pardisan, 'Pardisan Park', 'پارک پردیسان'],
  saadabad: [saadabad, 'Saadabad', 'سعدآباد'],
  shemirandining: [shemirandining, 'Shemiran dining', 'رستوران‌های شمیران'],
  tabiat: [tabiat, 'Tabiat Bridge', 'پل طبیعت'],
  vahdat: [vahdat, 'Vahdat Hall', 'تالار وحدت'],
  valiasr: [valiasr, 'Valiasr Street', 'خیابان ولیعصر'],
};
const areas = Object.entries(catalog).map(([id, [plan, name, fa]]) =>
  ({ id, plan, name, fa, load: () => import(`./${id}.js`) }));
export const regions = [...areas, ...dining, ...tours].sort((a, b) => a.name.localeCompare(b.name, 'en'));

export const regionalPlaces = regions.flatMap(({ plan }) => plan.places);
const owner = new Map(), tiles = new Map(), empty = [];
const tileAt = (x, z) => Math.floor(x / 384) * 1024 + Math.floor(z / 384);
for (const region of regions) {
  for (const p of region.plan.places) owner.set(p, region);
  for (const plan of region.plan.parts ?? [region.plan]) index(plan);
}
function index(plan) {
  const [x0, z0, x1, z1] = plan.bounds;
  for (let x = x0 - 300; x < x1 + 684; x += 384) {
    for (let z = z0 - 300; z < z1 + 684; z += 384) {
      const key = tileAt(x, z);
      if (!tiles.has(key)) tiles.set(key, []);
      tiles.get(key).push(plan);
    }
  }
}
export const regionOf = p => owner.get(p);

function near({ bounds: [left, top, right, bottom] }, x, z, margin = 0) {
  return x >= left - margin && x <= right + margin && z >= top - margin && z <= bottom + margin;
}

export function regionalView(p) {
  for (const plan of tiles.get(tileAt(p[0], p[1])) || empty) {
    if (!near(plan, p[0], p[1], 5)) continue;
    const view = plan.view(p);
    if (view) return view;
  }
}

// A footprint can start outside a replacement site. Test the outline and
// its centre together, once for both the mesh and the collision index.
export function regionalLot(points) {
  let x, z;
  for (const plan of tiles.get(tileAt(...points[0])) || empty) {
    if (!near(plan, points[0][0], points[0][1], 300)) continue;
    if (x === undefined) {
      x = z = 0;
      for (const [a, b] of points) {
        x += a;
        z += b;
      }
      x /= points.length;
      z /= points.length;
    }
    if (plan.lot(x, z, points)) return true;
  }
  return false;
}

export function regionalBlocked(x, z, drive) {
  for (const plan of tiles.get(tileAt(x, z)) || empty)
    if (near(plan, x, z, 4) && plan.blocked(x, z, drive)) return true;
  return false;
}

export function sceneryRegions(game) {
  const active = new Map();
  return {
    // Called at street-cell transitions, not every frame. Include the next
    // cell so walking or driving toward a landmark doesn't wait on the network.
    async prepare([x, z]) {
      await Promise.all(regions.map(async region => {
        if (!near(region.plan, x, z, 1200)) return;
        if (region.plan.parts && !region.plan.parts.some(p => near(p, x, z, 900))) return;
        if (!active.has(region)) {
          const { build } = await region.load();
          if (!active.has(region)) active.set(region, build(game));
        }
        await active.get(region).prepare?.([x, z]);
      }));
    },
    draw(x, z, time) {
      let animated = false;
      // Run every loaded updater, including on departure, so it can turn
      // its geometry off. A moving ride must not short-circuit another area.
      for (const tick of active.values()) if (tick(x, z, time)) animated = true;
      return animated;
    },
  };
}
