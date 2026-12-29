import * as T from '../vendor/three.module.min.js';
import { graphic, lambert, mats, mesh } from '../scenery.js';
import { Plaza } from '../plaza.js';
import { drape, height } from '../terrain.js';

const ink = '#132e49', paper = '#f4ecd8', red = '#a52e32', sun = '#ffd554';
const signs = {
  1: ['ترمینال ۱', 'TERMINAL 1', paper, red],
  2: ['ترمینال ۲', 'TERMINAL 2', paper, red],
  4: ['ترمینال ۴', 'TERMINAL 4', '#063550'],
  6: ['ترمینال ۶', 'TERMINAL 6', '#07555a'],
  airport: ['فرودگاه بین‌المللی مهرآباد', 'MEHRABAD INTERNATIONAL AIRPORT', paper, ink],
  tehran: ['تهران   •   مهرآباد', 'TEHRAN     •     THR', ink, sun],
  welcome: ['به تهران خوش آمدید', 'WELCOME TO TEHRAN', '#056869'],
  arrivals: ['پروازهای ورودی', 'ARRIVALS', '#006858'],
  dep: ['پروازهای خروجی', 'DEPARTURES', ink, sun],
  check: ['پذیرش مسافر', 'CHECK–IN'],
  bags: ['تحویل بار', 'BAGGAGE CLAIM', '#006858'],
  meet: ['محل ملاقات', 'MEETING POINT', '#08776f'],
  lounge: ['تشریفات اختصاصی', 'CIP    •    LOUNGE', '#3c2935', '#ffdfa2'],
  exit: ['خروج  •  تاکسی', 'EXIT    •    TAXI', '#006858'],
  taxi: ['تاکسی فرودگاه', 'AIRPORT TAXI', sun, ink],
  cab: ['تاکسی', 'TAXI', sun, ink],
  city: ['میدان آزادی', 'AZADI SQUARE', '#185c93'],
  metro: ['مترو  •  بیمه', 'METRO    4A    •    BIMEH', sun, ink],
  to1: ['ترمینال ۱', 'TERMINAL  1    →'],
  to2: ['ترمینال ۲', '←    TERMINAL  2'],
  to4: ['خروجی  •  ترمینال ۴', '←    T4   DEPARTURES'],
  to6: ['ورودی  •  ترمینال ۶', 'T6   ARRIVALS    →', '#02605d'],
  desk: ['اطلاعات پرواز', 'FLIGHT INFORMATION', '#165285'],
  gate: ['سالن انتظار', 'WAITING LOUNGE'],
  iran: ['ایران ایر   •   هما', 'IRAN AIR', '#173668'],
  kish: ['کیش ایر', 'KISH AIR', '#9c3d32'],
  zagros: ['زاگرس', 'ZAGROS AIRLINES', '#9f202e'],
  mahan: ['ماهان', 'MAHAN AIR', '#145c46'],
  aseman: ['آسمان', 'ASEMAN', '#135b9f'],
  qeshm: ['قشم ایر', 'QESHM AIR', '#ac202f'],
  sinar: ['رستوران سینار کیش', 'SINAR KISH', '#083f49', '#f4ce90'],
  rastak: ['رستاک   •   فودکورت', 'RASTAK FOOD COURT', '#7f3033', '#ffe2b7'],
  mita: ['کافه میتا', 'MITA CAFÉ', '#42273a', '#fdd1af'],
  tea: ['چای   •   قهوه   •   کیک', 'TEA    •    COFFEE    •    CAKE', '#633123', '#ffdfb6'],
  saman: ['بانک سامان', 'SAMAN BANK', '#116594'],
  sepah: ['بانک سپه', 'BANK SEPAH', '#133d70'],
  parking: ['پارکینگ ترمینال‌های ۱ و ۲', 'P   •   TERMINALS 1 & 2', '#184788'],
  historic: ['مهرآباد   •   ۱۳۳۴', 'MEHRABAD    /    1955', '#24374b', '#fcdda9'],
  thr: ['مهرآباد', 'M E H R A B A D', '#164463'],
  flights: ['پروازهای خروجی', 'DEPARTURES'],
  inbound: ['پروازهای ورودی', 'ARRIVALS'],
};
const labels = Object.keys(signs);

// One local atlas for large fascia lettering, tiny taxi lights and the
// representative (not live) departures / arrivals displays.
function lettering() {
  return graphic(2048, 1536, c => {
    c.textBaseline = 'middle';
    labels.forEach((key, i) => {
      const [fa, en, paper = ink, color = '#fffcf4'] = signs[key];
      c.save();
      c.translate(i % 4 * 512, (i >> 2) * 128);
      c.fillStyle = paper;
      c.fillRect(0, 0, 512, 128);
      if (key === 'flights' || key === 'inbound') {
        c.scale(1, 0.5);
        c.fillStyle = sun;
        c.fillRect(0, 0, 512, 46);
        c.fillStyle = ink;
        c.font = 'bold 25px Inter, sans-serif';
        c.fillText(en, 18, 24);
        c.font = 'bold 28px Vazir, sans-serif';
        c.textAlign = 'right';
        c.fillText(fa, 490, 23);
        const inbound = key === 'inbound';
        const cities = inbound
          ? [['اصفهان', 'ISFAHAN'], ['شیراز', 'SHIRAZ'], ['اهواز', 'AHVAZ'], ['مشهد', 'MASHHAD']]
          : [['کیش', 'KISH'], ['مشهد', 'MASHHAD'], ['تبریز', 'TABRIZ'], ['یزد', 'YAZD']];
        cities.forEach(([fa, en], j) => {
          const y = 75 + j * 49;
          c.fillStyle = j % 2 ? '#0c1826' : '#203244';
          c.fillRect(0, y - 25, 512, 49);
          c.textAlign = 'left';
          c.fillStyle = '#ffda80';
          c.font = 'bold 23px monospace';
          c.fillText(['10:15', '10:50', '11:20', '11:45'][j], 17, y);
          c.fillStyle = 'white';
          c.fillText(en, 108, y);
          c.textAlign = 'right';
          c.font = 'bold 25px Vazir, sans-serif';
          c.fillText(fa, 329, y);
          c.fillStyle = j ? '#9addff' : '#89ffb0';
          c.fillText(inbound ? (j ? 'در راه' : 'نشست') : (j ? 'پذیرش' : 'سوار شدن'), 490, y);
        });
      } else {
        c.textAlign = 'center';
        c.fillStyle = color;
        c.font = 'bold 53px Vazir, sans-serif';
        c.fillText(fa, 256, 39, 472);
        c.font = 'bold 32px Inter, sans-serif';
        c.fillText(en, 256, 95, 475);
      }
      c.restore();
    });
  });
}

export function palette() {
  const tile = graphic(256, 256, c => {
    c.fillStyle = '#948c80';
    c.fillRect(0, 0, 256, 256);
    for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) {
      c.fillStyle = (x + y) % 2 ? '#dbd6ca' : '#e5e0d5';
      c.fillRect(x * 64, y * 64, 63, 63);
      c.fillStyle = '#585451';
      c.fillRect(x * 64, y * 64, 4, 4);
    }
  });
  return {
    paint: lambert(0xffffff, null, { vertexColors: true }),
    light: new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide }),
    label: new T.MeshBasicMaterial({ map: lettering() }),
    glass: new T.MeshStandardMaterial({ color: 0x7bb3c6, metalness: 0.25, roughness: 0.13,
      transparent: true, opacity: 0.21, side: T.DoubleSide, depthWrite: false }),
    tile: new T.MeshStandardMaterial({ map: tile, roughness: 0.39, metalness: 0.06, side: T.DoubleSide }),
    walk: mats.walk, street: mats.street, lampPool: mats.lampPool, shadow: mats.shadow,
  };
}

const lights = { ice: 0xcbf0ff, warm: 0xffd489, white: 0xfffbe6, ruby: 0xff3926, jade: 0x4af2a9 };
const colors = new Map();
const draped = new Set(['tile', 'walk', 'street', 'lampPool', 'shadow']);

// One draw per finish, not per paint colour. Numeric keys select the
// vertex-colour batch. Keep roofs level and drape only the ground surfaces.
export class Kit extends Plaza {
  constructor(frame) {
    super({});
    this.frame = frame;
    this.datum = frame ? height(frame.x, frame.z) : 0;
  }
  quad(key, a, b, c, d, u, v, off) {
    const color = typeof key === 'number' ? key : lights[key];
    const part = color == null ? key : lights[key] ? 'light' : 'paint';
    super.quad(part, a, b, c, d, u, v, off);
    const data = this.parts[part];
    if (color != null) {
      if (!colors.has(color)) colors.set(color, new T.Color(color).toArray());
      const rgb = colors.get(color);
      (data.tint ??= []).push(...rgb, ...rgb, ...rgb, ...rgb);
    }
    if (this.frame && !draped.has(part)) {
      const p = data.pos;
      for (let i = p.length - 12; i < p.length; i += 3) {
        const [x, z] = this.frame.world(p[i], p[i + 2]);
        p[i + 1] += this.level && p[i + 1] >= 2.5 ? this.datum : height(x, z);
      }
    }
  }
  sign(key, x, y, z, w, h, angle = 0) {
    const dx = Math.cos(angle) * w / 2, dz = Math.sin(angle) * w / 2;
    this.wall('label', [x + dx, z + dz], [x - dx, z - dz], y - h / 2, h);
    const i = labels.indexOf(String(key));
    const l = (i % 4 + 0.008) / 4, r = l + 0.984 / 4;
    const t = 1 - ((i >> 2) + 0.024) / 12, b = t - 0.952 / 12;
    this.parts.label.uv.splice(-8, 8, l, b, r, b, r, t, l, t);
  }
  slab(color, x, y, z, w, h, d) {
    this.box(color, x, y, z, w, h, d);
    this.floor(color, x, z, w, d, y);
  }
  geometry(key) {
    const { pos, uv, idx, tint } = this.parts[key];
    const g = new T.BufferGeometry();
    if (this.frame) for (let i = 0; i < pos.length; i += 3)
      [pos[i], pos[i + 2]] = this.frame.world(pos[i], pos[i + 2]);
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
    if (tint) g.setAttribute('color', new T.Float32BufferAttribute(tint, 3));
    g.setIndex(idx);
    if (draped.has(key)) drape(g);
    else g.computeVertexNormals();
    return g;
  }
  add(parent, materials) {
    for (const key of Object.keys(this.parts)) {
      const m = mesh(parent, this.geometry(key), materials[key]);
      m.castShadow = key === 'paint';
    }
  }
}
