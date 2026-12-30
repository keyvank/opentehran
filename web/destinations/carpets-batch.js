import * as T from '../vendor/three.module.min.js';
import { graphic, lambert, mats, mesh } from '../scenery.js';
import { Plaza } from '../plaza.js';
import { groundGroup, height } from '../terrain.js';
import { origin } from './carpets-plan.js';
import { weave } from './carpets-patterns.js';

const colours = {
  chalk: 0xf2e5cf, cream: 0xfff0cf, stone: 0xc3b09a, shade: 0x908679, coal: 0x1c1e23,
  ink: 0x172b35, blue: 0x286280, turquoise: 0x69c8c0, jade: 0x116c61, moss: 0x436234,
  pale: 0xdbcdaf, cedar: 0xbb7047, walnut: 0x703f2b, dark: 0x482b1e, brass: 0xcd944e,
  gold: 0xffc15e, wine: 0x771b2a, madder: 0xbf3041, rose: 0xf08061, ochre: 0xe6a43b,
  olive: 0x899850, silver: 0xcccecb, white: 0xfffcfa, green: 0x109558, red: 0xce233a,
};
const tint = Object.fromEntries(Object.entries(colours).map(([k, v]) => [k, new T.Color(v)]));

// 0–11 correspond to the twelve atlas drawings; the final drawing is
// seen on the squared paper pattern and in progress on the warp.
const labels = [
  ['کاشان  ·  لچک و ترنج', 'Kashan   /   Medallion & corners'],
  ['تبریز  ·  ماهی درهم', 'Tabriz   /   Herati leaves'],
  ['اصفهان  ·  گنبدی', 'Isfahan   /   Dome'],
  ['هریس  ·  ترنج هندسی', 'Heriz   /   Geometric medallion'],
  ['کرمان  ·  گلدانی', 'Kerman   /   Flowering vase'],
  ['قالی چهارباغ', 'Chahar Bagh   /   Four gardens'],
  ['بختیاری  ·  خشتی', 'Bakhtiari   /   Garden panels'],
  ['قشقایی  ·  سه ترنج', 'Qashqai   /   Three diamonds'],
  ['سرابند  ·  بته‌جقه', 'Saraband   /   Boteh'],
  ['ورامین  ·  میناخانی', 'Varamin   /   Mina Khani'],
  ['نائین  ·  لچک و ترنج', 'Nain   /   Medallion & corners'],
  ['نقشهٔ قالی', 'Weaving chart'],
  ['موزه فرش ایران', 'CARPET MUSEUM OF IRAN'],
  ['ورودی نمایشگاه', 'GALLERY ENTRANCE'],
  ['نمایشگاه فرش ایران', 'PERSIAN CARPETS    →'],
  ['اطلاعات', 'Information'],
  ['کارگاه قالی‌بافی', 'Weaving studio'],
  ['رنگ‌های طبیعی', 'Natural dyes'],
  ['روناس   ·   نیل   ·   پوست انار', 'Madder    /    Indigo    /    Pomegranate'],
  ['تار و پود', 'Warp & weft'],
  ['خروج به پارک لاله', 'Exit to Laleh Park'],
  ['کارگاه قالی‌بافی', '←    Weaving studio'],
  ['قالی چهارباغ', 'Garden carpet    →'],
  ['باغ و پرنده در فرش ایران', 'Gardens & birds in Persian carpets'],
];

function lettering(c) {
  for (const [i, [fa, en]] of labels.entries()) {
    c.save();
    c.translate(i % 3 * 416, Math.floor(i / 3) * 112);
    c.fillStyle = i === 12 ? '#e5d6be' : i === 13 || i === 14 ? '#802338' : '#173238';
    c.fillRect(0, 0, 416, 112);
    if (i !== 12) {
      c.fillStyle = '#e9b564';
      c.fillRect(9, 8, 3, 96);
      c.fillRect(404, 8, 3, 96);
    }
    c.fillStyle = i === 12 ? '#232632' : '#fff1cb';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = 'bold 42px Vazir, sans-serif';
    c.fillText(fa, 208, 38, 365);
    c.font = 'bold 23px Inter, sans-serif';
    c.fillText(en, 208, 83, 370);
    c.restore();
  }
}

function wash(c) {
  // Two overlapping beams, with the cornice and kickboard left in shadow.
  c.fillStyle = '#54433c';
  c.fillRect(0, 0, 256, 384);
  for (const x of [68, 188]) {
    c.save();
    c.scale(1, 2.45);
    const g = c.createRadialGradient(x, 15, 0, x, 20, 156);
    g.addColorStop(0, '#ffedca');
    g.addColorStop(0.35, '#e4b789aa');
    g.addColorStop(1, '#e4b78900');
    c.fillStyle = g;
    c.fillRect(0, 0, 256, 160);
    c.restore();
  }
}

function floor(c) {
  // Single baked stone floor, including the pools cast by the display lights.
  c.fillStyle = '#796d62';
  c.fillRect(0, 0, 880, 720);
  for (let x = 0; x < 880; x += 40) for (let y = 0; y < 720; y += 24) {
    c.fillStyle = `rgba(239,219,192,${0.308 + 0.045 * Math.sin(x * 5 + y * 1.4)})`;
    c.fillRect(x, y, 39, 23);
  }
  for (const [x, y, r] of [[214,156,187], [585,142,222], [440,470,275],
    [170,513,131], [710,513,131], [440,709,142]]) {
    const g = c.createRadialGradient(x, y, 4, x, y, r);
    g.addColorStop(0, '#ffdfa395');
    g.addColorStop(1, '#ffdfa300');
    c.fillStyle = g;
    c.fillRect(x - r, y - r, r * 2, r * 2);
  }
  for (const [x, y] of [[880, 0], [0, 720]]) {
    const shade = c.createLinearGradient(0, 0, x, y);
    for (const p of [0, 1]) {
      shade.addColorStop(p, '#332022cc');
      shade.addColorStop(p ? 0.88 : 0.12, '#231b1800');
    }
    c.fillStyle = shade;
    c.fillRect(0, 0, 880, 720);
  }
  c.fillStyle = '#49312e13';
  for (let i = 0; i < 6100; i++) c.fillRect(i * 71 % 880, i * 103 % 720, i % 8, 1);
}

const flat = opts => new T.MeshBasicMaterial({ side: T.DoubleSide, ...opts });
export function palette() {
  return {
    facade: lambert(0xffffff, null, { vertexColors: true }),
    letters: flat({ map: graphic(1248, 896, lettering) }),
    metalLight: flat({ color: 0xffdda1 }),
  };
}
export function exhibition(small) {
  const scale = small ? 0.75 : 1;
  return {
    studio: flat({ vertexColors: true }),
    textile: flat({ map: graphic(1536 * scale, 1728 * scale, weave), vertexColors: true }),
    pool: flat({ map: graphic(256, 384, wash) }),
    parquet: flat({ map: graphic(880, 720, floor) }),
  };
}

// Batch in the local museum frame; level the textiles, furniture and signs
// at their own bases before the common ground pass, not at street datum.
const [ox, oz] = origin;
const sample = (x, z) => height(x + ox, z + oz);
export class Museum extends Plaza {
  constructor(interior = false) {
    super({});
    this.interior = interior;
    this.at();
  }
  at(x = 0, z = 0, angle = 0, level = false) {
    this.x = x;
    this.z = z;
    this.c = Math.cos(angle);
    this.s = Math.sin(angle);
    this.y = level ? sample(x, z) : null;
  }
  quad(key, a, b, c, d, ...uv) {
    const pigment = tint[key];
    const k = pigment ? (this.interior ? 'studio' : 'facade') : key;
    const rigid = this.y != null && k !== 'lampPool' && k !== 'shadow';
    const point = ([u, y, v]) => {
      const x = this.x + u * this.c - v * this.s, z = this.z + u * this.s + v * this.c;
      return [x, rigid ? y + this.y - sample(x, z) : y, z];
    };
    super.quad(k, point(a), point(b), point(c), point(d), ...uv);
    if (!pigment) return;
    const colours = (this.parts[k].tint ??= []);
    // Keep the gallery under artificial light even when the sun goes down.
    let light = 1;
    if (this.interior) {
      if (a[1] === c[1] && a[1] === b[1]) light = 1.18;
      else if (a[0] === b[0] && c[0] === b[0]) light = 0.59;
      else light = 0.82;
    }
    for (let i = 0; i < 4; i++) colours.push(pigment.r * light, pigment.g * light, pigment.b * light);
  }
  // UV inset keeps neighbouring cells out of the filtered edge of a hanging.
  atlas(key, id, a, b, c, d, u = 0, v = 0, w = 1, h = 1, light = 1) {
    const art = key === 'textile', cols = art ? 4 : 3, rows = art ? 3 : 8;
    this.quad(key, a, b, c, d);
    const part = this.parts[key], dx = 1 / cols - 0.0032, dy = 1 / rows - 0.0032;
    const left = id % cols / cols + 0.0016 + u * dx, right = left + w * dx;
    const bottom = 1 - (Math.floor(id / cols) + 1) / rows + 0.0016 + v * dy, top = bottom + h * dy;
    part.uv.splice(-8, 8, left, bottom, right, bottom, right, top, left, top);
    if (art) for (const k of Array.isArray(light) ? light : [light, light, light, light])
      (part.tint ??= []).push(k, k, k);
  }
  label(id, x, y, z, w, back = false) {
    const hw = (back ? -1 : 1) * w / 2, h = w * 0.134;
    this.atlas('letters', id, [x - hw, y - h, z], [x + hw, y - h, z],
      [x + hw, y + h, z], [x - hw, y + h, z]);
  }
  finish(parent, materials) {
    parent.userData.trees = this.trees;
    parent.position.set(ox, 0, oz);
    for (const [k, { pos, uv, idx, tint }] of Object.entries(this.parts)) {
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
      g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
      if (tint) g.setAttribute('color', new T.Float32BufferAttribute(tint, 3));
      g.setIndex(idx);
      const m = mesh(parent, g, materials[k] ?? mats[k]);
      m.name = k;
      m.castShadow = k === 'facade' || k === 'limestone';
    }
    groundGroup(parent, ox, oz, [mats.porcelain, mats.walk, mats.lampPool, mats.shadow,
      materials.parquet]);
  }
}
