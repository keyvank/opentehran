import * as T from '../vendor/three.module.min.js';
import { Plaza, tau } from '../plaza.js';
import { graphic, lambert, mats, mesh } from '../scenery.js';
import { groundGroup, height } from '../terrain.js';
import { ox, oz, c, s, world } from './vahdat-plan.js';

const { cos, sin } = Math;
export const both = [-1, 1], north = -Math.PI / 2;
const inks = {
  black: 0x15151c, ink: 0x212835, stone: 0x393c44, grey: 0x938d86,
  porcelain: 0xfff6df, sand: 0xd6bda1, paper: 0xffe6bf, brass: 0xdcaa62,
  gilt: 0xfddfa5, copper: 0xa6643f, walnut: 0x613326, oak: 0xbd7950,
  berry: 0x65182c, wine: 0x941b32, plush: 0xc23445, indigo: 0x233349,
  petrol: 0x12626c, leaf: 0x396237, mint: 0x83a670, red: 0xf14638,
  bulb: 0xffde9d, amber: 0xf3a655, cool: 0xa3e8ef, white: 0xfff5dc,
};
const colors = Object.fromEntries(Object.entries(inks).map(([k, v]) => [k, new T.Color(v).toArray()]));
const bright = new Set(['bulb', 'amber', 'cool', 'white']);
const paving = new Set(['walk', 'pavers', 'tiles', 'carpet', 'score', 'shadow', 'lampPool']);

const labels = [
  ['تالار فرهنگ', 'F A R H A N G   H A L L'],
  ['بنیاد فرهنگی هنری رودکی', 'ROUDAKI FOUNDATION'],
  ['پیاده‌راه استاد شهریار', 'SHAHRIYAR ARTS WALK'],
  ['دوسالانه مجسمه‌سازی تهران', 'TEHRAN SCULPTURE BIENNIAL'],
  ['تار', 'TAR'],
  ['سنتور', 'SANTUR'],
  ['کمانچه', 'KAMANCHEH'],
  ['تالار وحدت', 'VAHDAT HALL'],
];
const posters = [
  ['ارکستر سمفونیک تهران', 'TEHRAN SYMPHONY', '#1d3650', '#f09967'],
  ['موسیقی ایرانی', 'PERSIAN MUSIC', '#1e6667', '#ffe1a3'],
  ['شب پیانو', 'PIANO NIGHT', '#782b44', '#e99498'],
  ['تئاتر', 'THEATRE', '#392d4b', '#a8d7ce'],
];

// One sheet for all wayfinding, the instrument captions and the original
// four-colour festival prints. No image or font requests on entry.
function playbills(g) {
  function words(fa, en, size, w, top) {
    g.direction = 'rtl';
    g.fillStyle = '#fff6db';
    g.font = `bold ${size}px Vazir, sans-serif`;
    g.fillText(fa, w / 2, top, w - 42);
    g.direction = 'ltr';
    g.fillStyle = '#ffcb82';
    g.font = `bold ${size * .59}px Inter, sans-serif`;
    g.fillText(en, w / 2, top + size, w - 40);
  }
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  labels.forEach(([fa, en], i) => {
    g.save();
    g.translate(i % 2 * 512, (i >> 1) * 128);
    g.fillStyle = ['#672c28', '#12383b', '#1a4260', '#24253b'][i] || '#1b2029';
    g.fillRect(0, 0, 512, 128);
    g.lineWidth = 2;
    g.strokeStyle = '#d7b371';
    g.strokeRect(7, 7, 498, 114);
    words(fa, en, 49, 512, 43);
    g.restore();
  });
  posters.forEach(([fa, en, bg, fg], i) => {
    g.save();
    g.translate(i * 256, 512);
    g.fillStyle = bg;
    g.fillRect(0, 0, 256, 512);
    g.strokeStyle = fg;
    g.lineWidth = 2;
    g.strokeRect(9, 9, 238, 494);
    g.fillStyle = fg;
    g.beginPath();
    g.arc(128, 198, 102, 0, tau);
    g.fill();
    g.strokeStyle = bg;
    for (let j = -5; j <= 5; j++) {
      g.beginPath();
      const t = j * 7;
      g.moveTo(132 + t, 88);
      g.bezierCurveTo(280 - t, 172, -32 + t, 201 + t, 130 + t, 306);
      g.lineWidth = 5;
      g.stroke();
    }
    g.fillStyle = '#ffedca';
    for (let j = 0; j < 5; j++) {
      const x = 56 + 36 * j, y = 144 + 30 * sin(i + j * 2.4);
      g.beginPath();
      g.ellipse(x, y, 13, 9, -.52, 0, tau);
      g.fill();
      g.fillRect(x + 9, y - 64, 3, 62);
      g.fillRect(39, 331 + 5 * j, 178, 1.6);
    }
    words(fa, en, 35, 256, 407);
    g.restore();
  });
}

export function palette() {
  const glass = graphic(128, 256, g => {
    const fill = g.createLinearGradient(0, 0, 12, 256);
    for (const [t, ink] of [[0, '#151e29'], [.42, '#70818b'], [.73, '#b8a382'], [1, '#272630']])
      fill.addColorStop(t, ink);
    g.fillStyle = fill;
    g.fillRect(0, 0, 128, 256);
    for (let i = 1; i < 17; i++) {
      g.fillStyle = i % 2 ? '#f4ecd024' : '#1a16271c';
      g.fillRect(i * 8, 0, 4, 256);
    }
  });
  const score = graphic(128, 512, g => {
    g.fillStyle = '#dfd4ba';
    g.fillRect(0, 0, 128, 512);
    g.fillStyle = '#3a3b42';
    for (let i = 0; i < 14; i++) {
      g.fillRect(0, i * 512 / 14, 128, 3);
      if (i % 7 !== 0 && i % 7 !== 3) g.fillRect(0, i * 512 / 14 - 9, 78, 20);
    }
  });
  const basic = opts => new T.MeshBasicMaterial({ side: T.DoubleSide, ...opts });
  return {
    solid: lambert(0xffffff, null, { vertexColors: true }),
    lit: basic({ vertexColors: true }),
    prints: basic({ map: graphic(1024, 1024, playbills) }),
    windows: lambert(0xe4e9e9, glass, { emissive: 0xffbe76, emissiveMap: glass }),
    curtain: lambert(0x9a192d, null, { emissive: 0x6a172d }),
    brick: lambert(0xbe9386, mats.bond.map),
    carpet: lambert(0x732638, mats.walk.map),
    score: lambert(0xffffff, score),
    wash: basic({ map: mats.lampPool.map, transparent: true, depthWrite: false,
      blending: T.AdditiveBlending, opacity: .48 }),
    tiles: mats.porcelain, pavers: mats.pavers, walk: mats.walk,
    plane: mats.plane, cypress: mats.cypress, lampPool: mats.lampPool, shadow: mats.shadow,
  };
}

// Each frame has a single level datum (a wall, row of seats or a planter).
// Reserve the separate draped batch for surfaces people can walk on.
export class Venue extends Plaza {
  constructor() {
    super({});
    this.at(0, 0);
  }
  at(u, v, angle = 0, base = height(...world(u, v))) {
    this.u = u;
    this.v = v;
    this.ca = cos(angle);
    this.sa = sin(angle);
    this.base = base;
  }
  point([x, y, z], flat) {
    const u = this.u + this.ca * x - this.sa * z, v = this.v + this.sa * x + this.ca * z;
    return [c * u - s * v, flat ? y : y + this.base, s * u + c * v];
  }
  quad(key, a, b, d, e, w = 1, h = 1) {
    const rgb = colors[key], flat = paving.has(key);
    const name = rgb ? bright.has(key) ? 'lit' : 'solid' : key;
    super.quad(name, this.point(a, flat), this.point(b, flat), this.point(d, flat), this.point(e, flat), w, h);
    if (rgb) (this.parts[name].tint ??= []).push(...rgb, ...rgb, ...rgb, ...rgb);
  }
  box(key, x, y, z, w, h, d) {
    if (key === 'brick') {
      for (const k of both) {
        this.wall(key, [x - w / 2, z + k * d / 2], [x + w / 2, z + k * d / 2], y, h, w / 2, h / 1.6);
        this.wall(key, [x + k * w / 2, z - d / 2], [x + k * w / 2, z + d / 2], y, h, d / 2, h / 1.6);
      }
      this.floor('walnut', x, z, w, d, y + h);
    } else super.box(key, x, y, z, w, h, d);
    if (y > 1.5) this.floor(key, x, z, w, d, y);
  }
  disc(key, x, z, y, a, b, h, n = 12) {
    this.lathe(key, x, z, y, [[a, 0], [a, h], [0, h]], n, b / a);
  }
  plate(id, x, y, z, w, h = w * .246) {
    const poster = id >= labels.length;
    this.box(poster ? 'ink' : 'brass', x, y - .035, z, w + .07, h + .07, .08);
    this.wall('prints', [x - w / 2, z + .05], [x + w / 2, z + .05], y, h);
    const l = poster ? (id - labels.length) / 4 : id % 2 / 2;
    const t = poster ? .5 : 1 - (id >> 1) / 8;
    const r = l + (poster ? .25 : .5), b = t - (poster ? .5 : .125);
    this.parts.prints.uv.splice(-8, 8, l + .002, b + .002, r - .002, b + .002,
      r - .002, t - .002, l + .002, t - .002);
  }
  finish(parent, materials) {
    const ground = new T.Group();
    for (const [key, { pos, uv, idx, tint }] of Object.entries(this.parts)) {
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
      g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
      if (tint) g.setAttribute('color', new T.Float32BufferAttribute(tint, 3));
      g.setIndex(idx);
      const flat = paving.has(key);
      if (!flat) g.computeVertexNormals();
      const m = mesh(flat ? ground : parent, g, materials[key]);
      m.name = key;
      m.castShadow = key === 'brick' || key === 'solid';
    }
    groundGroup(ground, ox, oz, ground.children.map(m => m.material));
    parent.add(ground);
    parent.position.set(ox, 0, oz);
  }
}
