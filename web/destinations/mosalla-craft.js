import * as T from '../vendor/three.module.min.js';
import { graphic, lambert, mats, mesh } from '../scenery.js';
import { Plaza, tau } from '../plaza.js';
import { height, groundGroup } from '../terrain.js';
import { origin, angle, world, places } from './mosalla-plan.js';

const { cos, sin, abs, PI } = Math;
const colours = Object.fromEntries(Object.entries({
  chalk: 0xfff6e5, alabaster: 0xe9dfcc, sand: 0xd4bea0, buff: 0xb69b77,
  cement: 0xb9b2a7, shade: 0x746e6c, tin: 0xa2acb0, bronze: 0x94714e,
  iron: 0x353639, earth: 0x7d4d36,
  basalt: 0x404552, shadowed: 0x242e37, brass: 0xe1b150, walnut: 0x804731,
  indigo: 0x173568, glass: 0x205065, jade: 0x008d9f, blue: 0x1b62a0,
  mint: 0x69cdc6, berry: 0xa02c4d, plum: 0x7b4268, mango: 0xff982e,
  pine: 0x305b3f, leaf: 0x708639, petal: 0xe45962, pages: 0xffecc9,
  amber: 0xffce73, pearl: 0xfff9e9, emerald: 0x44ffc4,
}).map(([name, value]) => [name, new T.Color(value)]));
const glowing = new Set(['amber', 'pearl', 'emerald']);
const draped = new Set(['porcelain', 'pavers', 'faience', 'lampPool', 'shadow', 'pool', 'inlay']);

const labels = [
  ...places.map(([en, fa]) => [en, fa]),
  ['West Ravaq', 'رواق غربی'],
  ['Persian Poetry', 'شعر فارسی'], ['History', 'تاریخ ایران'],
  ['Art & Architecture', 'هنر و معماری'], ['Children’s Books', 'کتاب کودک'],
  ['World Literature', 'ادبیات جهان'], ['Science', 'علم و دانش'],
  ['Shabestan', 'شبستان مصلی'], ['Book Fair', 'نمایشگاه کتاب'],
  ['Grand Iwan', 'ایوان بزرگ'], ['Central Court', 'صحن مرکزی'],
];

function lettering(c) {
  for (const [i, [en, fa]] of labels.entries()) {
    const x = (i % 2) * 512, y = Math.floor(i / 2) * 128;
    c.fillStyle = ['#123269', '#a42a43', '#006875', '#243e69', '#55305a', '#006267'][i % 6];
    c.fillRect(x, y, 512, 128);
    c.fillStyle = '#ffda88';
    for (const j of [6, 119]) c.fillRect(x + 7, y + j, 498, 3);
    for (const j of [27, 485]) {
      c.save();
      c.translate(x + j, y + 64);
      for (let k = 0; k < 2; k++) {
        c.rotate(PI / 4);
        c.fillRect(-9, -9, 18, 18);
      }
      c.restore();
    }
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.direction = 'rtl';
    c.font = 'bold 47px Vazir';
    c.fillStyle = '#fff9e7';
    c.fillText(fa, x + 256, y + 44, 416);
    c.direction = 'ltr';
    c.font = 'bold 30px Inter';
    c.fillStyle = '#ffda88';
    c.fillText(en, x + 256, y + 94, 420);
  }
}

// Two interlaced diamonds, eight turquoise lancets and a gold shamsa.
function kashi(c) {
  c.fillStyle = '#122e65';
  c.fillRect(0, 0, 512, 512);
  for (let i = 0; i <= 2; i++) for (let j = 0; j <= 2; j++) {
    c.save();
    c.translate(i * 256, j * 256);
    c.strokeStyle = '#efd592';
    c.lineWidth = 4;
    for (let k = 0; k < 8; k++) {
      c.rotate(PI / 4);
      if (k < 2) c.strokeRect(-92, -92, 184, 184);
      c.fillStyle = k % 2 ? '#0da0b4' : '#167c99';
      c.beginPath();
      c.moveTo(0, 132);
      c.lineTo(-29, 68);
      c.lineTo(0, 14);
      c.lineTo(29, 68);
      c.closePath();
      c.fill();
      c.stroke();
      c.fillStyle = '#b2efe6';
      c.beginPath();
      c.arc(0, 73, 8, 0, tau);
      c.fill();
    }
    c.fillStyle = '#f1b85c';
    c.beginPath();
    for (let k = 0; k < 16; k++) {
      const r = k % 2 ? 18 : 42;
      c.lineTo(cos(k * PI / 8) * r, sin(k * PI / 8) * r);
    }
    c.fill();
    c.restore();
  }
}

function shelves(c) {
  const jackets = ['#234268', '#c95242', '#eaa325', '#448481', '#822943', '#efd9bc',
    '#443354', '#4b8db7', '#93ac5d', '#db8362'];
  c.fillStyle = '#422c2a';
  c.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 5; i++) {
    const y = 100 + 102 * i;
    c.fillStyle = '#f4c38b';
    c.fillRect(0, y - 6, 1024, 6);
    for (let x = 1; x < 1020;) {
      const n = (i * 13 + x * 71) % 97, w = 7 + n % 15, h = 63 + n % 29;
      c.fillStyle = jackets[n % 10];
      c.fillRect(x, y - h - 6, w, h);
      c.fillStyle = '#ffdf9a';
      c.fillRect(x + 1, y - 14, w - 2, 2);
      c.fillRect(x + 1, y - h, w - 2, 3);
      c.fillStyle = n % 3 ? '#fff1d2' : '#22162e';
      for (let j = 1; j <= 4; j++) c.fillRect(x + w * 0.3, y - h + 8 + j * 5, w * 0.4, 3);
      x += w + 1;
    }
  }
}

export function palette() {
  const tile = lambert(0xffffff, graphic(512, 512, kashi), { emissive: 0xa5ddff });
  tile.emissiveMap = tile.map;
  const pool = new T.MeshStandardMaterial({
    color: 0x84e1de, map: mats.poolTile.map.clone(), emissive: 0x064355,
    roughness: 0.25, metalness: 0.28, side: T.DoubleSide,
  });
  return {
    stone: lambert(0xffffff, null, { vertexColors: true }),
    lit: new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide }),
    print: new T.MeshBasicMaterial({ map: graphic(1024, 1024, lettering) }),
    shelves: new T.MeshBasicMaterial({ map: graphic(1024, 512, shelves), side: T.DoubleSide }),
    inlay: lambert(0x236377, mats.porcelain.map.clone()), tile, pool,
  };
}

export function light(m, sky) {
  const night = sky === 'night', dusk = sky === 'sunset';
  m.tile.emissiveIntensity = night ? 0.55 : dusk ? 0.2 : 0.02;
  m.pool.emissiveIntensity = night ? 1.33 : dusk ? 0.7 : 0.16;
  m.lit.color.setScalar(night ? 1.4 : dusk ? 1 : 0.77);
}

// In a level frame, ground-contact vertices still reach the sampled grade
// while lintels, the two vault skins and the chandelier share one datum.
export class Court extends Plaza {
  constructor() {
    super({});
    this.frame = { x: 0, z: 0, a: angle, c: cos(angle), s: sin(angle) };
    this.level = null;
  }
  datum(x, z) {
    this.level = height(...world(x, z));
  }
  at(x, z, turn, draw) {
    const f = this.frame, a = f.a + turn;
    this.frame = { a, c: cos(a), s: sin(a),
      x: f.x + f.c * x - f.s * z, z: f.z + f.s * x + f.c * z };
    draw();
    this.frame = f;
  }
  point([x, y, z], ground) {
    const f = this.frame;
    const u = f.x + f.c * x - f.s * z, v = f.z + f.c * z + f.s * x;
    // Sink the feet of long, rigid walls through local hollows between
    // sampled corners. Freestanding objects instead follow the grade.
    const h = ground ? 0 : this.level !== null && y > 0 ? this.level :
      height(origin[0] + u, origin[1] + v) - (this.level !== null ? 1.5 : 0);
    return [u, y + h, v];
  }
  quad(key, a, b, c, d, u, v, offset) {
    const colour = colours[key], ground = draped.has(key);
    const batch = colour ? glowing.has(key) ? 'lit' : 'stone' : key;
    super.quad(batch, this.point(a, ground), this.point(b, ground),
      this.point(c, ground), this.point(d, ground), u, v, offset);
    if (colour) {
      const tint = (this.parts[batch].tint ??= []);
      for (let i = 0; i < 4; i++) tint.push(colour.r, colour.g, colour.b);
    }
  }
  disc(key, x, z, y, r, d, h, n = 16) {
    this.lathe(key, x, z, y, [[r, 0], [r, h], [0, h]], n, d / r);
  }
  // Readable from +Z. One shared atlas includes the fair's section names.
  sign(i, x, y, z, w, h = w / 4) {
    this.wall('print', [x - w / 2, z], [x + w / 2, z], y - h / 2, h);
    const uv = this.parts.print.uv, a = (i % 2) / 2, b = 1 - (Math.floor(i / 2) + 1) / 8;
    uv.splice(-8, 8, a + 0.002, b + 0.002, a + 0.498, b + 0.002,
      a + 0.498, b + 0.123, a + 0.002, b + 0.123);
  }
  // Front archivolt, curved soffit, optional spandrel. A semicircle is
  // used for the ravaq roofs and a cusp for the lancets below them.
  arch(x, z, spring, r, rise, band, depth, key, top = 0, pointed = true, n = 10) {
    const p = (i, rim, back = 0) => {
      const t = PI * (i / n - 0.5), w = sin(t);
      const v = pointed ? cos(t) / (1 + abs(w)) ** 0.33 : cos(t);
      return [x + (r + rim) * w, spring + (rise + rim) * v, z - back];
    };
    for (let i = 0; i < n; i++) {
      const a = p(i, 0), b = p(i + 1, 0), c = p(i + 1, band), d = p(i, band);
      this.quad(key, a, b, c, d, 0.5, 0.5);
      if (depth) this.quad('sand', a, p(i, 0, depth), p(i + 1, 0, depth), b);
      if (top) this.quad('alabaster', d, c, [c[0], top, z], [d[0], top, z]);
    }
  }
  complete(name, materials) {
    const group = new T.Group(), paving = new T.Group();
    group.name = 'Mosalla · ' + name;
    group.position.set(origin[0], 0, origin[1]);
    const floor = [];
    for (const [key, { pos, uv, idx, tint }] of Object.entries(this.parts)) {
      const mat = materials[key] || mats[key], g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
      g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
      if (tint) g.setAttribute('color', new T.Float32BufferAttribute(tint, 3));
      g.setIndex(idx);
      if (draped.has(key)) {
        mesh(paving, g, mat);
        floor.push(mat);
      } else {
        g.computeVertexNormals();
        mesh(group, g, mat).castShadow = key === 'stone';
      }
    }
    // groundGroup samples non-draped parts too, so isolate the paving.
    groundGroup(paving, ...origin, floor);
    if (paving.children.length) group.add(paving);
    return group;
  }
}
