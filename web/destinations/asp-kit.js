import * as T from '../vendor/three.module.min.js';
import { graphic, lambert, mats, mesh } from '../scenery.js';
import { Plaza, tau } from '../plaza.js';
import { groundGroup, height } from '../terrain.js';
import { point } from './yousef-plan.js';

export const sides = [-1, 1];
export const mix = i => 0.5 + 0.5 * Math.sin(i * 19.16 + 1.27);
const codes = {
  ivory: 0xfff0d7, stone: 0xe6cba3, sand: 0xb49774, shade: 0x867159, iron: 0x232e35,
  panel: 0x345368, brass: 0xd9a661, bronze: 0x785038, bark: 0x574331, cedar: 0xa96436,
  walnut: 0x5d3526, toast: 0xeaac5a, gold: 0xffbd3d, red: 0xb33239, rose: 0xfa767c,
  coral: 0xe65d36, green: 0x167069, jade: 0x49b6a8, blue: 0x164987, turquoise: 0x23a2b3,
  pine: 0x235444, leaf: 0x537839, tip: 0x96a64e, plum: 0x6a3449, silver: 0xc3cdd0,
};
const colors = Object.fromEntries(Object.entries(codes).map(([k, v]) => [k, new T.Color(v).toArray()]));
const labels = [
  ['gate0', 'ورودی گالری برج آ', 'A    /    A.S.P.   GALLERY', '#77373a'],
  ['gate1', 'ورودی بازارچه برج بی', 'B    /    A.S.P.   MARKET', '#254465'],
  ['gate2', 'ورودی باغ برج سی', 'C    /    A.S.P.   GARDEN', '#13534c'],
  ['private', 'فقط ساکنان', 'RESIDENTS ONLY', '#483934'],
  ['origin', 'کوی نوبنیاد ونک', 'VANAK   /   NOBONYAD', '#713838'],
  ['model', 'برج‌های آ اس پ', 'A.S.P.   /   TEHRAN', '#713838'],
  ['vanak', 'تهران در دههٔ پنجاه', 'TEHRAN   /   1970s', '#713838'],
  ['print', 'چاپ و تصویر', 'GRAPHIC ARTS', '#225d65'],
  ['tea', 'چای و دمنوش', 'TEA   /   INFUSIONS', '#255444'],
  ['nuts', 'آجیل و خشکبار', 'NUTS   /   RAISINS', '#a65335'],
  ['spices', 'ادویه و زعفران', 'SPICES   /   SAFFRON', '#942d43'],
  ['fruit', 'میوه خشک', 'DRIED FRUIT', '#783452'],
  ['vases', 'گلدان سفالی', 'GLAZED VASES', '#116865'],
  ['bowls', 'میناکاری', 'PAINTED BOWLS', '#194c7c'],
  ['flowers', 'گل‌فروشی', 'FRESH FLOWERS', '#86364c'],
  ['phone', 'جیتا  •  موبایل', 'J I T A    /    MOBILE', '#203242'],
  ['grill', 'گوفوبرگر', 'GOFO   /   BURGER', '#a72420'],
  ['menu', 'برگر  •  سیب‌زمینی', 'GRILL   /   FRIES', '#302428'],
  ['bread', 'نان تازه', 'FRESH BREAD', '#753e28'],
  ['coffee', 'قهوه  •  شیرینی', 'COFFEE   /   PASTRIES', '#4b3023'],
  ['grand', 'رستوران بزرگ', 'GRAND RESTAURANT   →', '#334965'],
  ['court', 'میدانچه و کافه‌ها', 'FOUNTAIN   /   CAFÉS', '#194948'],
  ['in', 'کافه بیکری این', 'IN   /   BAKERY CAFÉ', '#693f26'],
  ['books', 'کتاب‌های هنری', 'ART BOOKS', '#176058'],
  ['postcards', 'کارت پستال تهران', 'TEHRAN POSTCARDS', '#8e392c'],
  ['chess', 'باغ شطرنج', 'CHESS GARDEN', '#1d5244'],
  ['arcade', 'رواق باغ  •  آ اس پ', 'A.S.P.   /   GARDEN ARCADE', '#16554e'],
  ['exit', 'خروجی', 'EXIT', '#155448'],
];
const tiles = new Map(labels.map(([id], i) => [id, [i % 4 * 512, (i >> 2) * 128, 512, 128]]));
for (const [i, id] of ['map', 'slabs', 'sky', 'bloom'].entries()) tiles.set(id, [i * 512, 896, 512, 512]);

// One sheet for the whole complex. The map uses the same oblique grid as the
// pedestrian plan; the other squares are original screen prints for the shops.
function atlas(compact) {
  const scale = compact ? 0.75 : 1;
  return graphic(2048 * scale, 1408 * scale, c => {
    c.scale(scale, scale);
    const fill = (ink, ...r) => { c.fillStyle = ink; c.fillRect(...r); };
    const disc = (ink, x, y, r) => {
      c.fillStyle = ink;
      c.beginPath(); c.arc(x, y, r, 0, tau); c.fill();
    };
    const text = (s, x, y, size, ink, fa = false) => {
      c.fillStyle = ink;
      c.direction = fa ? 'rtl' : 'ltr';
      c.font = `bold ${size}px ${fa ? 'Vazir' : 'Inter'}, sans-serif`;
      c.textBaseline = 'middle'; c.textAlign = 'center';
      c.fillText(s, x, y, 465);
    };
    const cream = '#ffefcd', teal = '#114f52', orange = '#dc5932', gold = '#ffbe57', ink = '#25354a';
    for (const [id, fa, en, bg] of labels) {
      const [x, y] = tiles.get(id);
      fill(bg, x, y, 512, 128);
      for (let j = 0; j < 3; j++) fill(gold, x + 12 + j * 7, y + 20, 3, 88);
      text(fa, x + 266, y + 43, 53, cream, true);
      text(en, x + 266, y + 97, 30, gold);
    }
    c.translate(0, 896);
    fill(cream, 0, 0, 512, 512);
    fill(teal, 0, 0, 512, 110);
    text('راهنمای آ اس پ', 256, 39, 43, cream, true);
    text('A.S.P.   /   WALKING MAP', 256, 84, 26, gold);
    fill('#ccdfba', 250, 212, 106, 79);
    fill('#86ad82', 242, 165, 126, 40);
    fill('#86ad82', 128, 270, 72, 72);
    disc(teal, 164, 306, 21); disc('#7fd9df', 164, 306, 14);
    for (const [x, y, name] of [[85, 228, 'A'], [438, 199, 'B'], [316, 338, 'C']]) {
      fill(ink, x - 40, y - 28, 80, 56);
      text(name, x, y, 34, cream);
    }
    for (const [x, y, w, h] of [[99, 138, 8, 201], [99, 224, 120, 8], [215, 187, 8, 129],
      [215, 302, 81, 8], [291, 245, 8, 137], [215, 241, 209, 8], [418, 134, 8, 114]])
      fill(orange, x, y, w, h);
    text('گالری   •   بازارچه   •   باغ', 256, 421, 35, ink, true);
    text('A   GALLERY      B   MARKET      C   GARDEN', 256, 467, 21, teal);
    for (let i = 0; i < 3; i++) {
      c.translate(512, 0);
      fill([teal, cream, ink][i], 0, 0, 512, 512);
      if (i < 2) {
        disc(i ? orange : gold, i ? 160 : 355, 117, 84);
        for (let j = 0; j < 3; j++) {
          const x = 28 + j * 157, y = [148, 77, 185][(i + j) % 3];
          fill(i ? teal : ink, x, y, 141, 385 - y);
          fill(i ? ink : cream, x - 7, y - 15, 155, 12);
          for (let k = 0; k < 10; k++) fill(i ? '#79b5a3' : cream, x + 5 + k * 14, y, 6, 384 - y);
        }
        fill(orange, 11, 385, 490, 15);
        text(i ? 'V A N A K' : 'A   /   S   /   P', 256, 454, 48, i ? teal : cream);
      } else {
        c.save(); c.translate(256, 256);
        for (let k = 0; k < 12; k++) {
          c.rotate(tau / 12);
          disc(k % 2 ? orange : '#38a8ac', 159, 0, 44); disc(cream, 159, 0, 21);
        }
        disc(gold, 0, 0, 106); disc(teal, 0, 0, 89); disc(cream, 0, 0, 28);
        c.restore();
      }
    }
  });
}

export function palette(compact) {
  const map = atlas(compact);
  const body = lambert(0xffffff, null, { vertexColors: true });
  const signs = lambert(0xffffff, map, { emissive: 0xffffff, emissiveMap: map });
  const light = new T.MeshBasicMaterial({ side: T.DoubleSide });
  const water = lambert(0x85e2eb, mats.poolTile?.map, { emissive: 0x0c8b9b });
  return {
    body, signs, light, water,
    sky(mode) {
      const n = mode === 'night' ? 1 : mode === 'sunset' ? 0.42 : 0;
      signs.emissiveIntensity = 0.18 + 0.78 * n;
      light.color.setRGB(1 + 0.8 * n, 0.74 + 0.34 * n, 0.38 + 0.12 * n);
      water.emissiveIntensity = 0.11 + 0.95 * n;
      body.emissive.setRGB(0.012 * n, 0.006 * n, 0.003 * n);
    },
  };
}

const draped = new Set(['porcelain', 'pavers', 'lampPool', 'shadow']);
export class Arcade extends Plaza {
  constructor(compact) {
    super({});
    this.compact = compact;
  }
  use(f, y = height(f.x, f.z)) {
    this.f = f;
    this.y = y;
  }
  grade(x, z) {
    return height(...point(this.f, x, z)) - this.y;
  }
  quad(key, a, b, c, d, ...uv) {
    const f = this.f, base = draped.has(key) ? 0 : this.y;
    const world = ([x, y, z]) => [f.x + f.c * x - f.s * z, y + base, f.z + f.s * x + f.c * z];
    const rgb = colors[key];
    super.quad(rgb ? 'body' : key, world(a), world(b), world(c), world(d), ...uv);
    if (rgb) {
      const tint = this.parts.body.tint ??= [];
      tint.push(...rgb, ...rgb, ...rgb, ...rgb);
    }
  }
  slab(k, x, y, z, w, h, d) {
    this.box(k, x, y, z, w, h, d);
    this.floor(k, x, z, w, d, y);
  }
  cyl(k, x, y, z, r, h, n = 8) {
    this.lathe(k, x, z, y, [[r, 0], [r, h], [0, h]], n);
  }
  face(key, x, y, z, w, h) {
    this.wall(key, [x - w / 2, z], [x + w / 2, z], y, h);
  }
  sign(id, x, y, z, w, h = w * 0.25) {
    const [u, v, a, d] = tiles.get(id);
    const l = (u + 4) / 2048, r = (u + a - 4) / 2048;
    const t = 1 - (v + 4) / 1408, b = 1 - (v + d - 4) / 1408;
    this.face('signs', x, y - h / 2, z, w, h);
    this.parts.signs.uv.splice(-8, 8, l, b, r, b, r, t, l, t);
  }
  spot(x, z, size = 6) {
    this.floor('lampPool', x, z, size, size, 0.215);
  }
  tree(x, z, h, kind = 'plane') {
    (this.trees ??= []).push([...point(this.f, x, z), h, kind, 0.44]);
    this.floor('shadow', x, z, h, h, 0.193);
  }
  finish(parent, palette) {
    if (this.trees) parent.userData.trees = this.trees;
    const paving = new T.Group();
    for (const [key, { pos, uv, tint, idx }] of Object.entries(this.parts)) {
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
      g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
      if (tint) g.setAttribute('color', new T.Float32BufferAttribute(tint, 3));
      g.setIndex(idx);
      const ground = draped.has(key);
      if (!ground) g.computeVertexNormals();
      const m = mesh(ground ? paving : parent, g, palette[key] ?? mats[key]);
      m.name = key;
      m.castShadow = key === 'body';
      if (key === 'spray') parent.userData.jets = m;
    }
    if (paving.children.length) {
      groundGroup(paving, 0, 0, paving.children.map(m => m.material));
      parent.add(paving);
    }
  }
}
