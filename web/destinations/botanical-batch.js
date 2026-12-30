import * as T from '../vendor/three.module.min.js';
import { graphic, lambert, mats, mesh, polygon } from '../scenery.js';
import { Plaza, tau } from '../plaza.js';
import { beam } from '../architecture.js';
import { groundGroup } from '../terrain.js';
import { angle, places, plots, world } from './botanical-plan.js';

const { cos, sin, sqrt, PI } = Math;
export const wood = 0x7d4830, dark = 0x273b37, stone = 0xe7d7b6, brass = 0xcd9946;
export const pair = [-1, 1];
export function random(seed) {
  let state = seed >>> 0;
  return () => (state = (Math.imul(state, 1664525) + 1013904223) >>> 0) / 4294967296;
}

const labels = {
  damask: ['Rosa × damascena', 'گل محمدی'],
  cypress: ['Cupressus sempervirens', 'سرو شیراز'],
  cedar: ['Cedrus deodara', 'سدروس هیمالیا'],
  cherry: ['Prunus serrulata', 'گیلاس ژاپنی'],
  ironwood: ['Parrotia persica', 'انجیلی'],
  maple: ['Acer velutinum', 'افرای پلت'],
  oak: ['Quercus brantii', 'بلوط ایرانی'],
  redbud: ['Cercis siliquastrum', 'ارغوان'],
  juniper: ['Juniperus excelsa', 'ارس'],
  saxaul: ['Haloxylon', 'تاغ'],
  samphire: ['Salicornia', 'سالیکورنیا'],
  willow: ['Salix babylonica', 'بید مجنون'],
  magnolia: ['Magnolia × soulangeana', 'مگنولیای بشقابی'],
  ginkgo: ['Ginkgo biloba', 'ژینکو'],
  lily: ['Nymphaea', 'نیلوفر آبی'],
  iris: ['Iris', 'زنبق'],
  tulip: ['Tulipa', 'لاله'],
  mint: ['Mentha', 'نعناع'],
  sage: ['Salvia', 'مریم گلی'],
  thyme: ['Thymus', 'آویشن'],
  borage: ['Borago', 'گاوزبان'],
  mangrove: ['Avicennia marina', 'حرا'],
  umbrella: ['Acacia tortilis', 'آکاسیای چتری'],
  pomegranate: ['Punica granatum', 'انار'],
  cones: ['Echinacea', 'سرخارگل'],
  mums: ['Chrysanthemum', 'گل داوودی'],
  fern: ['Dryopteris', 'سرخس'],
  linnaeus: ['Carl Linnaeus', 'کارل لینه'],
  darwin: ['Charles Darwin', 'چارلز داروین'],
  mendel: ['Gregor Mendel', 'گرگور مندل'],
  boissier: ['Edmond Boissier', 'ادمون بواسیه'],
  rechinger: ['Karl Heinz Rechinger', 'کارل هاینتس رشینگر'],
};
const ids = Object.keys(labels);
const wayfinding = [
  ['Tickets · Garden entrance', 'بلیت ورودی باغ'],
  ['Lotus Square · 400 m', 'میدان مرکزی ۴۰۰ متر'],
  ['Rose garden · Café', 'باغ رز و کافه'],
  ['Rock garden · Arboretum', 'باغ صخره‌ای و آربورتوم'],
];
const signStart = places.length + ids.length;
const rows = Math.ceil((signStart + wayfinding.length) / 4);
function signAtlas() {
  return graphic(2048, rows * 128, ctx => {
    [...places, ...Object.values(labels), ...wayfinding].forEach(([en, fa], i) => {
      ctx.save();
      ctx.translate(i % 4 * 512, Math.floor(i / 4) * 128);
      const plate = i >= places.length && i < signStart;
      ctx.fillStyle = plate ? '#f5edd9' : '#0c4640';
      ctx.fillRect(0, 0, 512, 128);
      ctx.fillStyle = plate ? '#17463c' : '#f9f2d8';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = 'bold 43px Vazir, sans-serif';
      ctx.fillText(fa, 293, 36, 402);
      ctx.font = plate ? 'italic 34px serif' : 'bold 30px Inter, sans-serif';
      ctx.fillText(en, 293, 93, 410);
      ctx.strokeStyle = ctx.fillStyle = plate ? '#4b8566' : '#edc678';
      ctx.lineWidth = 2;
      ctx.strokeRect(7, 7, 498, 114);
      ctx.fillRect(84, 18, 2, 92);
      ctx.fillRect(45, 37, 3, 54);
      for (let j = 0; j < 5; j++) {
        ctx.beginPath();
        ctx.ellipse(46 + (j ? (j % 2 ? -11 : 11) : 0), 32 + j * 11, 6, 14,
          j ? (j % 2 ? -0.83 : 0.83) : 0, 0, tau);
        ctx.fill();
      }
      ctx.font = 'bold 18px sans-serif';
      ctx.fillText(plate || i >= signStart ? 'NBGI' : String(i + 1).padStart(2, '0'), 46, 104);
      ctx.restore();
    });
  });
}

// Each plate is drawn once. Crossed sprays carry actual stem silhouettes,
// serrated canopies and small petals without a mesh per leaf or blossom.
const varieties = ['red','pink','white','butter','lilac','iris','tulip','daisy',
  'grass','reeds','sage','leaves','cherry','copper','gold','cedar'];
function plantAtlas() {
  const rng = random(418);
  return graphic(1024, 1024, ctx => {
    const ellipse = (x, y, w, h, a, ink) => {
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.ellipse(x, y, w, h, a, 0, tau);
      ctx.fill();
    };
    for (let n = 0; n < 16; n++) {
      ctx.save();
      ctx.translate(n % 4 * 256, Math.floor(n / 4) * 256);
      ctx.beginPath(); ctx.rect(3, 3, 250, 250); ctx.clip();
      if (n >= 11) {
        const colors = [
          ['#274b25','#42652c','#698937','#93aa52'],
          ['#773849','#c85b77','#f393a4','#ffdad5'],
          ['#642737','#9d2c30','#d55231','#f78d39'],
          ['#95711e','#c9a01d','#fdce3d','#ffe580'],
          ['#14372e','#284e3b','#416753','#648874'],
        ][n - 11];
        for (let i = 0; i < 215; i++) {
          const a = i * 2.4, r = sqrt(rng()), x = 128 + r * cos(a) * 106;
          const y = 128 + r * sin(a) * (n === 15 ? 80 : 99);
          const k = Math.max(0, Math.min(3, Math.floor((210 - y) / 90 + 2.5 * rng())));
          const ink = colors[k];
          if (r < 0.85) ellipse(x, y, 22, 24, a, colors[Math.max(0, k - 1)]);
          for (let j = 0; j < 12; j++) ellipse(x + 24 * rng() - 12, y + 24 * rng() - 12,
            n === 15 ? 2 : 3.8, 6 + 5 * rng(), rng() * PI, j < 5 ? colors[Math.max(0, k - 1)] : ink);
        }
      } else {
        const ink = ['#da1837','#fc6696','#fff5dc','#ffb424','#bb71c9','#6653d6',
          '#f23a23','#ffe143','#d6b963','#895229','#a399ed'][n];
        const light = ['#ff5763','#ffc7bd','#fffefa','#ffe36a','#e6b4ff','#bbabff',
          '#ffa944','#fff3ae','#f5dea2','#bf7137','#ddd3ff'][n];
        const count = n === 8 || n === 9 ? 90 : n === 6 ? 14 : 32;
        for (let i = 0; i < count; i++) {
          const t = 2 * rng() - 1, x = 128 + 105 * t;
          const y = 28 + 80 * rng() + 70 * t * t + (n < 5 ? i * 1.6 : 0);
          const col = n === 8 ? `hsl(47 50% ${30 + rng() * 43}%)` :
            `hsl(${n === 10 ? 151 : 77 + rng() * 28} ${30 + 22 * rng()}% ${21 + 21 * rng()}%)`;
          ctx.beginPath();
          ctx.moveTo(128 + t * 57, 259);
          ctx.quadraticCurveTo(x, 158, x, y);
          ctx.lineWidth = 3 + rng() * 2;
          ctx.strokeStyle = col; ctx.stroke();
          if (n < 8 || n === 10) for (let j = 0; j < 8; j++) {
            const f = j / 8, sign = j % 2 ? 1 : -1;
            ellipse(x - t * 45 * f * f + sign * 8, 235 - f * (226 - y), 6, 16,
              sign * (n === 6 || n === 5 ? -0.39 : -1.02), col);
          }
          if (n === 10) {
            for (let j = 0; j < 9; j++)
              ellipse(x + 4 * (j % 2), y + 4 * j, 4, 5, 0, j % 3 ? ink : light);
          } else if (n >= 8) {
            if (i % 6 === 0) ellipse(x, y, 3.6, 19, 0.1 * t, ink);
          } else if (n === 6) {
            for (const sign of [-1, 0, 1])
              ellipse(x + sign * 7, y, 9, 17, sign * 0.37, sign === 0 ? ink : '#ff692d');
          } else {
            const r = 9 + rng() * 8;
            for (let j = 0; j < 10; j++) {
              const a = j * tau / 10;
              ellipse(x - sin(a) * r * 0.64, y + cos(a) * r * 0.6,
                n === 7 ? 3 : r * 0.46, r * 0.61, a, j % 3 ? ink : light);
            }
            ellipse(x, y, r * 0.48, r * 0.44, 0, n === 7 ? '#6c3120' : light);
            ellipse(x, y, r * 0.25, r * 0.24, 0, '#eba224');
          }
        }
      }
      ctx.restore();
    }
  });
}

export function palette() {
  const water = graphic(256, 256, ctx => {
    const rng = random(621);
    ctx.fillStyle = '#438881';
    ctx.fillRect(0, 0, 256, 256);
    for (let j = 0; j < 1100; j++) {
      ctx.fillStyle = j % 3 ? '#133c4330' : '#bce6ce56';
      ctx.fillRect(rng() * 256, rng() * 256, 2 + rng() ** 2 * 29, rng() * 2.5);
    }
  });
  return {
    paint: lambert(0xffffff, null, { vertexColors: true }),
    label: new T.MeshBasicMaterial({ map: signAtlas(), side: T.DoubleSide }),
    plants: lambert(0xffffff, plantAtlas(), { alphaTest: 0.46, emissive: 0x11110a }),
    pond: lambert(0xffffff, water, { emissive: 0x0c282d }),
    flagstone: lambert(0xdbc69e, mats.walk.map),
    gravel: lambert(0xcaaa84, mats.walk.map),
    loam: lambert(0x907753, mats.walk.map),
    flow: lambert(0x86c8dd, water.clone(), { emissive: 0x438997 }),
  };
}

function atlas(uv, i, count) {
  const u = (i % 4) / 4, v = 1 - (Math.floor(i / 4) + 1) / count;
  uv.splice(-8, 8, u, v, u + 0.25, v, u + 0.25, v + 1 / count, u, v + 1 / count);
}

// Numeric inks are combined into a single, vertex-coloured draw. Textures
// and the city's light/shadow materials remain shared and unmodified.
export class Garden extends Plaza {
  constructor(seed) {
    super({});
    this.rand = random(seed);
  }
  finish(parent, paints) {
    const paint = { pos: [], idx: [], tint: [] };
    for (const key of Object.keys(this.parts)) {
      if (Number.isNaN(+key)) continue;
      const { pos, idx } = this.parts[key], color = new T.Color(+key);
      const start = paint.pos.length / 3;
      for (const n of idx) paint.idx.push(n + start);
      for (let i = 0; i < pos.length; i += 3) {
        paint.pos.push(pos[i], pos[i + 1], pos[i + 2]);
        paint.tint.push(color.r, color.g, color.b);
      }
      delete this.parts[key];
    }
    if (paint.pos.length) this.parts.paint = paint;
    for (const [k, { pos, uv, idx, tint }] of Object.entries(this.parts)) {
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
      if (uv) g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
      if (tint) g.setAttribute('color', new T.Float32BufferAttribute(tint, 3));
      g.setIndex(idx);
      g.rotateY(-angle);
      const m = mesh(parent, g, paints[k] ?? mats[k]);
      m.castShadow = k === 'paint' || k === 'bond';
    }
    const [ox, oz] = world(0, 0);
    if (this.trees) parent.userData.trees = this.trees.map(([x, z, ...p]) => {
      const [a, b] = world(x, z);
      return [a - ox, b - oz, ...p];
    });
    parent.position.set(ox, 0, oz);
    groundGroup(parent, ox, oz, [paints.flagstone, paints.gravel, paints.loam, paints.pond,
      mats.pavers, mats.grass, mats.walk, mats.shadow, mats.lampPool, mats.poolTile]);
  }
  // Plates have both a front and a correctly lettered reverse.
  plate(id, x, z, y, w, yaw = 0) {
    const i = typeof id === 'string' ? places.length + ids.indexOf(id) : id;
    const h = w * 0.25, dx = cos(yaw), dz = -sin(yaw);
    const p = (a, v, d) => [x + a * dx - d * dz, v, z + a * dz + d * dx];
    beam(this, dark, p(-w * 0.515, y, 0), p(w * 0.515, y, 0), 0.085, h + 0.074);
    for (const j of pair) {
      const a = j * w / 2, d = j * 0.05;
      this.quad('label', p(-a, y - h / 2, d), p(a, y - h / 2, d),
        p(a, y + h / 2, d), p(-a, y + h / 2, d));
      atlas(this.parts.label.uv, i, rows);
    }
  }
  board(id, x, z, yaw = 0, w = 3) {
    const plant = typeof id === 'string', y = plant ? 0.95 : 1.72;
    const width = plant ? 1.08 : w;
    this.plate(id, x, z, y, width, yaw);
    for (const s of plant ? [0] : pair) {
      const a = x + s * width * 0.41 * cos(yaw), b = z - s * width * 0.41 * sin(yaw);
      this.box(dark, a, 0, b, 0.076, y, 0.076);
    }
  }
  welcome(id, side = 1, forward = 6, offset = 3.7) {
    const { x, z, u, v, i } = plots[id];
    const a = Math.atan2(u - x, v - z);
    this.board(i, u - sin(a) * forward + side * cos(a) * offset,
      v - cos(a) * forward - side * sin(a) * offset, a - side * Math.atan2(offset, forward));
  }
  guide(index, x, z, yaw) {
    this.board(signStart + index, x, z, yaw, 3.5);
  }
  path(points, width = 3, key = 'flagstone', y = 0.083) {
    for (let i = 1; i < points.length; i++) this.road(points[i - 1], points[i], width, y, key);
  }
  patch(key, x, z, a, b, y = 0.07, n = 24) {
    polygon(this, key, Array.from({ length: n }, (_, j) =>
      [x + a * cos(j * tau / n), z + b * sin(j * tau / n)]), y, 4);
  }
  spray(type, x, z, h, w = h, y = 0.065, a = this.rand() * PI, count = 2) {
    const n = varieties.indexOf(type);
    for (let j = 0; j < count; j++, a += PI / count) {
      const u = w * cos(a) * 0.5, v = w * sin(a) * 0.5;
      this.quad('plants', [x - u, y, z - v], [x + u, y, z + v],
        [x + u, y + h, z + v], [x - u, y + h, z - v]);
      atlas(this.parts.plants.uv, n, 4);
    }
  }
  bed(type, x, z, a, b, h = 0.75, y = 0.12, count = Math.min(50, Math.ceil(5 * a * b))) {
    this.patch('loam', x, z, a, b, y, 14);
    for (let j = 0; j < count; j++) {
      const t = j * 2.399, r = sqrt(j / count);
      this.spray(type, x + a * r * cos(t), z + b * r * sin(t),
        h * (0.85 + this.rand() * 0.35), 1.06, y - 0.02);
    }
  }
  // Exposed limbs join independently tilted fans of foliage. Fruit hang
  // below the sprays; willow tips almost touch the water.
  specimen(type, x, z, h = 5, base = 0.04, fruit = false) {
    const willow = type === 'willow', fir = type === 'cedar', crown = willow ? 'leaves' : type;
    const limb = (p, q, r, end) => this.rod(0x634731, p, q, h * r, h * end, 5);
    const crotch = [x - h * 0.035, base + h * 0.38, z + h * 0.02];
    limb([x, base - 0.16, z], crotch, 0.041, 0.026);
    limb(crotch, [x, base + h * 0.89, z], 0.026, 0.005);
    for (let j = 0; j < 10; j++) {
      const t = j * 2.4 + x, f = j / 10, span = h * (fir ? 0.37 : 0.42) * (1 - 0.77 * f * f);
      const u = x + span * cos(t), v = z + span * sin(t), y = base + h * (0.49 + f * 0.44);
      const end = [u, y + h * (fir ? -0.02 : 0.105), v];
      limb([x - 0.035 * h * (1 - f), y - h * 0.11, z + 0.02 * h * (1 - f)], end, 0.012, 0.004);
      this.spray(crown, u, v, h * (fir ? 0.31 : 0.44), h * 0.54, end[1] - h * 0.15, t);
      if (willow) this.spray('leaves', u * 1.09 - 0.09 * x, v * 1.09 - 0.09 * z,
        h * 0.56, h * 0.24, end[1] - h * 0.49, t + PI / 2);
      if (fruit) for (let k = 0; k < 3; k++) {
        const a = u + this.rand() - 0.5, b = v + this.rand() - 0.5;
        this.lathe(fruit, a, b, end[1] - h * 0.135, [[0,0],[0.094,0.055],[0.082,0.15],[0,0.2]], 5);
      }
    }
    this.floor('shadow', x, z, h * 1.2, h, base + 0.12);
  }
  rock(x, z, a, b, h, y = 0, ink = 0x928371) {
    const n = 6, phase = this.rand() * 2;
    const rim = Array.from({ length: n }, (_, i) => {
      const t = phase + i * tau / n, r = 0.76 + 0.36 * this.rand();
      return [cos(t) * a * r, sin(t) * b * r];
    });
    const p = (i, f, k) => [x + rim[i % n][0] * f, y + h * k, z + rim[i % n][1] * f];
    const top = [x + a * 0.15, y + h, z + b * 0.06];
    for (let i = 0; i < n; i++) {
      const q = j => p(j, 0.77, 0.66 + 0.18 * cos(phase + j * tau / n));
      this.quad(ink, p(i, 1, -0.16), p(i + 1, 1, -0.16), q(i + 1), q(i));
      this.quad(ink, q(i), q(i + 1), top, top);
    }
  }
  benchAt(x, z, yaw = 0) {
    for (const j of pair) this.box(dark, x + 0.74 * j * cos(yaw), 0.03,
      z + 0.74 * j * sin(yaw), 0.08, 0.59, 0.3);
    const p = (d, t, y) => [x + d * cos(yaw) - t * sin(yaw), y, z + d * sin(yaw) + t * cos(yaw)];
    for (const y of [0.61, 0.82, 0.99]) {
      const seat = y === 0.61, t = seat ? 0 : -0.22;
      beam(this, 0xaa5831, p(-1.12, t, y), p(1.12, t, y), seat ? 0.5 : 0.068, 0.13);
    }
    for (const j of pair) this.rod(dark, p(j * 0.76, 0, 0.5), p(j * 0.76, -0.22, 1.04), 0.035);
  }
  lantern(x, z, h = 3.3) {
    this.lathe(dark, x, z, 0.02, [[0.16,0],[0.13,0.37],[0.07,0.5],[0.045,h],[0.19,h+0.08]], 6);
    this.lathe('light', x, z, h, [[0.15,0.07],[0.2,0.42]], 6);
    this.lathe(dark, x, z, h, [[0.29,0.4],[0.08,0.58],[0,0.72]], 6);
    this.floor('lampPool', x, z, h * 3, h * 3, 0.21);
  }
}
