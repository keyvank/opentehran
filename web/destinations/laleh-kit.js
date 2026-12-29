import * as T from '../vendor/three.module.min.js';
import { graphic, lambert, mats, mesh } from '../scenery.js';
import { Plaza, tau } from '../plaza.js';
import { beam } from '../architecture.js';
import { drape, height } from '../terrain.js';
import { offset } from './laleh-plan.js';

const { cos, sin, PI } = Math;
const colours = {
  iron: 0x233541, slate: 0x40525d, steel: 0x99a9b5, bronze: 0xa97740, gilded: 0xf2bd57,
  wood: 0x905637, earth: 0xa76940, umber: 0x552d27, cedar: 0xda9059, brick: 0xbc6141,
  ivory: 0xf4e7ca, stone: 0xcbb89f, marble: 0xf8f2e7, white: 0xfdfdf8, grey: 0x897d6d,
  pond: 0x288e99, jade: 0x4abeb4, teal: 0x066566, blue: 0x1c4e8c, navy: 0x172b52,
  coral: 0xe84537, saffron: 0xffaf26, raspberry: 0xc9274b, plum: 0x822650, sun: 0xffd661,
  petal: 0xf591aa, leaf: 0x4f8232, hedge: 0x2d653c, lime: 0x93b935, poppy: 0xf25732,
  cast: 0x776451, patina: 0x47544d, moss: 0x84914e, pine: 0x21482e, lacquer: 0xb42b22,
  ink: 0x171b23, latte: 0xe4c695, smoke: 0x93a4aa, lilac: 0xab71d0,
};
const tint = Object.fromEntries(Object.entries(colours).map(([k, v]) => [k, new T.Color(v)]));
const labels = {
  park: ['بوستان لاله', 'LALEH PARK'],
  hub: ['آبنمای مرکزی', 'Central Fountain'],
  steps: ['آبنمای پلکانی', 'Stepped Fountains'],
  biruni: ['ابوریحان بیرونی', 'Abu Rayhan Biruni'],
  english: ['باغ انگلیسی', 'English Garden'],
  japan: ['باغ ژاپنی', 'Japanese Garden'],
  poet: ['حکیم عمر خیام', 'Omar Khayyam'],
  market: ['بازارچه لاله', 'Laleh Handicrafts Market'],
  rugs: ['گلیم و جاجیم', 'Kilim & Jajim'],
  pottery: ['سفال و سرامیک', 'Pottery'],
  gems: ['سنگ‌های زینتی', 'Gemstones'],
  cookies: ['کلوچه فومن', 'Fuman Cookies'],
  tea: ['چای و دمنوش', 'Tea & Infusions'],
  stage: ['آمفی تئاتر روباز لاله', 'Laleh Amphitheatre'],
  kanoon: ['تئاتر عروسکی کانون', 'Kanoon Puppet Theatre'],
  ticket: ['گیشه', 'Tickets'],
  garden: ['باغ توپیاری', 'Topiary Garden'],
  chess: ['شطرنج و پینگ پنگ', 'Chess & Table Tennis'],
  courts: ['بسکتبال و والیبال', 'Basketball & Volleyball'],
  skate: ['زمین اسکیت', 'Roller Skating'],
  pitch: ['زمین چمن', 'Football'],
  walk: ['پیاده‌روی و دوچرخه', 'Walking & Cycling'],
  north: ['بازارچه و آمفی تئاتر', 'Market & Amphitheatre'],
  east: ['باغ انگلیسی و ژاپنی', 'English & Japanese Gardens'],
};

// A single atlas so every plaque (including the stalls) shares a draw.
function enamel(c) {
  Object.values(labels).forEach(([fa, en], i) => {
    c.save();
    c.translate(i % 3 * 384, Math.floor(i / 3) * 96);
    c.fillStyle = i >= 7 && i < 13 ? '#842736' : i >= 13 && i < 16 ? '#244782' : '#064e49';
    c.fillRect(0, 0, 384, 96);
    c.strokeStyle = '#ebb858';
    c.lineWidth = 2;
    c.strokeRect(7, 7, 370, 82);
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = '#fff6db';
    c.font = 'bold 36px Vazir, sans-serif';
    c.fillText(fa, 212, 34, 300);
    c.font = 'bold 21px Inter, sans-serif';
    c.fillText(en, 212, 69, 304);
    c.fillStyle = '#f6595b';
    c.beginPath();
    c.moveTo(20, 28);
    c.lineTo(31, 35);
    c.lineTo(37, 22);
    c.lineTo(43, 35);
    c.lineTo(54, 28);
    c.bezierCurveTo(51, 61, 23, 61, 20, 28);
    c.fill();
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(37, 53);
    c.lineTo(37, 76);
    c.quadraticCurveTo(35, 63, 23, 58);
    c.moveTo(37, 73);
    c.quadraticCurveTo(38, 63, 49, 56);
    c.stroke();
    c.restore();
  });
}

// Dense two-colour tulip clumps; keep the individual cups, sepals, blades
// and stems visible without tessellating thousands of separate flowers.
function blooms(c) {
  for (const [i, hue] of ['#ff2445', '#ffc119', '#e847a1', '#fff8db'].entries()) {
    c.save();
    c.translate(i * 256, 0);
    for (let j = 0; j < 42; j++) {
      const x = 20 + j * 79 % 216, y = 33 + (j * 17 % 88) + j * 1.6;
      c.fillStyle = ['#406e27', '#85ae38', '#598544', '#8ebc59'][j % 4];
      c.fillRect(x - 2, y + 9, 4, 240 - y);
      for (const s of [-1, 1]) {
        c.beginPath();
        c.moveTo(x, 256);
        c.quadraticCurveTo(x + 2 * s, y + 43, x + 23 * s, y + 27);
        c.lineTo(x + 8 * s, 256);
        c.fill();
      }
      c.fillStyle = j % 8 ? hue : '#ff7741';
      c.beginPath();
      c.moveTo(x - 13, y - 10);
      c.lineTo(x - 6, y - 5);
      c.lineTo(x, y - 14);
      c.lineTo(x + 6, y - 5);
      c.lineTo(x + 13, y - 10);
      c.bezierCurveTo(x + 14, y + 26, x - 14, y + 26, x - 13, y - 10);
      c.fill();
      c.fillStyle = '#ffffff73';
      c.fillRect(x - 7, y - 3, 3, 10);
    }
    c.restore();
  }
}

function carpet(c) {
  c.fillStyle = '#97272a';
  c.fillRect(0, 0, 256, 384);
  const diamond = (x, y, d, ink) => {
    c.fillStyle = ink;
    c.beginPath();
    for (let i = 0; i < 4; i++) c.lineTo(x + cos(i * PI / 2) * d, y + sin(i * PI / 2) * d);
    c.fill();
  };
  for (let i = 0; i < 11; i++) {
    c.strokeStyle = ['#1e2b4a', '#e8a652', '#ece7d3', '#782233'][i % 4];
    c.lineWidth = 3;
    c.strokeRect(i * 3, i * 3, 256 - i * 6, 384 - i * 6);
  }
  for (let x = 16; x < 256; x += 32) for (let y = 16; y < 384; y += 32) {
    diamond(x, y, 13, '#152642');
    diamond(x, y, 9, '#f4cd91');
    diamond(x, y, 5, '#30827c');
  }
  for (const y of [114, 270]) {
    for (const [i, k] of ['#eac491', '#122942', '#de632b', '#f7dca3', '#1d6977', '#d66939'].entries())
      diamond(128, y, 81 - i * 14, k);
  }
  for (let y = 0; y < 384; y += 3) {
    c.fillStyle = '#200e1644';
    c.fillRect(0, y, 256, 1);
  }
}

export function palette() {
  const ripples = graphic(256, 256, c => {
    c.fillStyle = '#268e9b';
    c.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 164; i++) {
      c.strokeStyle = i % 2 ? '#c2fffa6e' : '#0a3f684d';
      c.lineWidth = 0.6 + 1.2 * (1 + sin(i));
      c.beginPath();
      c.ellipse(i * 29 % 256, i * 83 % 256, 4 + i % 14, 2.4, sin(i) * 0.35, 0, tau);
      c.stroke();
    }
  });
  const water = new T.MeshStandardMaterial({ map: ripples, metalness: 0.31, roughness: 0.2,
    side: T.DoubleSide, emissive: 0x07404d });
  const jet = new T.MeshBasicMaterial({ color: 0xd7faff, transparent: true,
    opacity: 0.73, depthWrite: false, side: T.DoubleSide, forceSinglePass: true });
  return {
    colour: lambert(0xffffff, null, { vertexColors: true }),
    label: new T.MeshBasicMaterial({ map: graphic(1152, 768, enamel) }),
    blooms: lambert(0xffffff, graphic(1024, 256, blooms), { alphaTest: 0.48 }),
    rug: lambert(0xffffff, graphic(256, 384, carpet)),
    leafMap: lambert(0x99d05a, mats.grass.map),
    track: lambert(0xc56a4c, mats.walk.map),
    water, stream: water, jet, jet2: jet,
    glow: new T.MeshBasicMaterial({ color: 0xffdb91, side: T.DoubleSide }),
    cool: new T.MeshBasicMaterial({ color: 0x8fedff, side: T.DoubleSide }),
  };
}

const ground = new Set(['pavers', 'walk', 'grass', 'lampPool', 'shadow', 'track', 'stream', 'porcelain']);
const ids = Object.keys(labels);

// Draw in a movable local frame. Most furniture follows grade, while masonry,
// basins and merchandise use a level datum with the foundation buried uphill.
export class Park extends Plaza {
  constructor() {
    super({});
    this.at();
  }
  at(x = 0, z = 0, a = 0, rigid = false) {
    this.x = x;
    this.z = z;
    this.angle = a;
    this.c = cos(a);
    this.s = sin(a);
    this.base = rigid ? height(x, z) : null;
  }
  quad(key, a, b, c, d, ...uv) {
    const colour = tint[key], k = colour ? 'colour' : key;
    const flat = ground.has(k) || k === 'jet' || k === 'jet2';
    const lift = ([u, y, v]) => {
      const x = this.x + u * this.c - v * this.s, z = this.z + u * this.s + v * this.c;
      return [x, flat ? y : y + (this.base ?? height(x, z)), z];
    };
    super.quad(k, lift(a), lift(b), lift(c), lift(d), ...uv);
    if (colour) {
      const dst = (this.parts.colour.tint ??= []);
      for (let i = 0; i < 4; i++) dst.push(colour.r, colour.g, colour.b);
    }
  }
  disc(k, x, z, y, a, b, h, n = 20) {
    this.lathe(k, x, z, y, [[a, 0], [a, h], [0, h]], n, b / a);
  }
  floor(k, x, z, w, d, y, repeat) {
    // Narrow court paint and solid-colour surfaces share a single tinted mesh.
    // Tessellate them across terrain breaks instead of draping the whole mesh.
    if (tint[k] && y > 0 && y < 0.19 && Math.max(w, d) > 2.4 && this.base == null) {
      const m = Math.ceil(w / 1.2), n = Math.ceil(d / 1.2);
      for (let i = 0; i < m; i++) for (let j = 0; j < n; j++)
        super.floor(k, x + w * ((i + 0.5) / m - 0.5), z + d * ((j + 0.5) / n - 0.5), w / m, d / n, y);
    } else super.floor(k, x, z, w, d, y, repeat);
  }
  tree(x, z, h, kind = 'plane') {
    (this.trees ??= []).push([...offset(this.x, this.z, this.angle, x, z), h, kind, 0.025]);
    this.floor('shadow', x, z, h * 0.87, h * 0.87, 0.162);
  }
  sign(id, x, z, w, a = 0, y = 1.79, posts = true) {
    const pt = (u, v, h) => {
      const [i, j] = offset(x, z, a, u, v);
      return [i, h, j];
    };
    const r = w / 2, h = w / 8;
    beam(this, 'iron', pt(-r - 0.04, 0, y), pt(r + 0.04, 0, y), 0.12, 2 * h + 0.08);
    for (const s of [-1, 1]) {
      if (posts) this.rod('iron', pt(s * r * 0.8, 0, -0.07), pt(s * r * 0.8, 0, y), 0.056);
      this.quad('label', pt(-r * s, 0.067 * s, y - h), pt(r * s, 0.067 * s, y - h),
        pt(r * s, 0.067 * s, y + h), pt(-r * s, 0.067 * s, y + h));
      const i = ids.indexOf(id), u = (i % 3) / 3, v = (7 - Math.floor(i / 3)) / 8;
      this.parts.label.uv.splice(-8, 8, u + 0.003, v + 0.004, u + 0.33, v + 0.004,
        u + 0.33, v + 0.121, u + 0.003, v + 0.121);
    }
  }
  lamp(x, z, h = 3.8) {
    this.lathe('iron', x, z, 0.03, [[0.18, 0], [0.14, 0.4], [0.07, 0.53],
      [0.046, h - 0.45], [0.24, h - 0.29]], 6);
    this.lathe('light', x, z, h - 0.26, [[0.17, 0], [0.26, 0.39], [0.2, 0.53]], 6);
    this.lathe('iron', x, z, h + 0.27, [[0.38, 0], [0.07, 0.16], [0, 0.31]], 6);
    this.floor('lampPool', x, z, 10.8, 10.8, 0.185);
  }
  seat(x, z, a = 0) {
    const p = (u, v, h) => {
      const [i, j] = offset(x, z, a, u, v);
      return [i, h, j];
    };
    for (const s of [-0.74, 0.74]) {
      beam(this, 'iron', p(s, -0.2, 0.31), p(s, 0.2, 0.31), 0.08, 0.56);
      this.rod('iron', p(s, -0.2, 0.51), p(s, -0.34, 1.04), 0.043, 0.043, 4);
    }
    for (let i = 0; i < 3; i++)
      beam(this, i % 2 ? 'cedar' : 'earth', p(-1, i * 0.18 - 0.18, 0.582),
        p(1, i * 0.18 - 0.18, 0.582), 0.16, 0.058);
    for (const h of [0.82, 1]) beam(this, 'wood', p(-1, -0.29, h), p(1, -0.29, h), 0.08, 0.14);
    this.floor('shadow', x, z, 3.3, 2, 0.16);
  }
  flowers(x, z, w, d, col = 0, a = 0) {
    const p = (i, j) => offset(x, z, a, i, j);
    const m = Math.ceil(w / 0.74), n = Math.ceil(d / 0.72);
    for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) {
      const u = w * ((i + 0.5) / m - 0.5), v = d * ((j + 0.5) / n - 0.5);
      const [cx, cz] = p(u, v), t = sin(cx * 12 + cz * 6);
      for (const k of [t, t + PI / 2]) {
        const [dx, dz] = [cos(k) * 0.54, sin(k) * 0.54];
        this.wall('blooms', [cx - dx, cz - dz], [cx + dx, cz + dz], 0.09, 0.69 + 0.12 * t,
          0.248, 1, col * 0.25 + 0.001);
      }
    }
  }
  finish(parent, materials) {
    parent.userData.trees = this.trees;
    for (const [k, p] of Object.entries(this.parts)) {
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(p.pos, 3));
      g.setAttribute('uv', new T.Float32BufferAttribute(p.uv, 2));
      if (p.tint) g.setAttribute('color', new T.Float32BufferAttribute(p.tint, 3));
      g.setIndex(p.idx);
      if (ground.has(k)) drape(g);
      else g.computeVertexNormals();
      const m = mesh(parent, g, materials[k] ?? mats[k]);
      m.name = k;
      if (m.material === materials.water) parent.userData.water = true;
      m.castShadow = k === 'colour' || k === 'leafMap' || k === 'bond';
      if (k === 'jet' || k === 'jet2') {
        m.position.y = this.waterline;
        (parent.userData.jets ??= []).push(m);
      }
    }
  }
}
