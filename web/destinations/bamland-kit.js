import * as T from '../vendor/three.module.min.js';
import { Plaza, tau } from '../plaza.js';
import { graphic, lambert, mats, mesh } from '../scenery.js';
import { groundGroup, height } from '../terrain.js';
import { sides } from './bamland-plan.js';

export const black = 0x222127, cream = 0xfff0d7, gold = 0xd79c50, teak = 0x995638;
export const oak = 0xe7b77e, walnut = 0x512d25, pine = 0x174545, wine = 0x8e3039;
const { sin, cos } = Math;
const titles = {
  entry: ['بام‌لند', 'BAM LAND'],
  lake: ['دریاچه چیتگر', 'CHITGAR LAKE'],
  bag: ['چرم', 'L E A T H E R'],
  gems: ['خانه گوشواره', 'JEWELLERY'],
  donutto: ['دوناتو', 'DONUTTO'],
  coffee: ['قهوه و دونات', 'ESPRESSO   /   DOUGHNUTS'],
  human: ['انسان', 'HUMAN'],
  kubaba: ['کوبابا', 'K U B A B A'],
  cheraghan: ['چراغان', 'CHERAGHAN'],
  rice: ['ته‌چین قیمه نثار', 'TAHCHIN   /   GHEYMEH NESAR'],
  grill: ['کباب لبنانی', 'LEBANESE GRILL'],
  dining: ['رستوران‌های بام‌لند', 'BAM LAND   /   DINING'],
};

// Twelve two-language signs in one sheet. Give the type some space inside
// the border so it holds up on the oblique shop-window views.
function lettering() {
  return graphic(1024, 768, c => {
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    let i = 0;
    for (const [k, [fa, en]] of Object.entries(titles)) {
      c.save();
      c.translate(i % 2 * 512, Math.floor(i / 2) * 128);
      c.fillStyle = ({ bag: '#562c22', gems: '#174449', cheraghan: '#571925',
        kubaba: '#143936', entry: '#672927' })[k] || '#19191e';
      c.fillRect(0, 0, 512, 128);
      c.strokeStyle = '#d79c50';
      c.lineWidth = 2;
      c.strokeRect(8, 8, 496, 112);
      c.fillStyle = '#fff1c8';
      c.font = 'bold 53px Vazir';
      c.fillText(fa, 256, 39, 440);
      c.fillStyle = k === 'donutto' ? '#ffc843' : '#ffc983';
      c.font = 'bold 36px Inter';
      c.fillText(en, 256, 94, 452);
      c.restore();
      i++;
    }
  });
}

export function palette() {
  return {
    paint: lambert(0xffffff, null, { vertexColors: true }),
    letters: new T.MeshBasicMaterial({ map: lettering(), side: T.DoubleSide }),
    light: new T.MeshBasicMaterial({ color: 0xffdd9d, side: T.DoubleSide }),
    bronze: new T.MeshStandardMaterial({ color: 0xa2623c, metalness: 0.65, roughness: 0.39,
      flatShading: true, side: T.DoubleSide }),
    halo: new T.PointsMaterial({ size: 1.24, transparent: true, depthWrite: false,
      map: mats.lampPool.map, blending: T.AdditiveBlending }),
    candle: new T.PointsMaterial({ size: 0.39, transparent: true, depthWrite: false,
      map: mats.lampPool.map, blending: T.AdditiveBlending }),
  };
}

const colours = new Map();
const datum = 0.185;

// All courts share one set of materials. Floor finishes follow every DEM
// triangle. A rigid object instead gets a level top and feet at the actual
// grade of each corner (nearly a metre across some of the dining rooms).
export class Court extends Plaza {
  constructor() {
    super({});
    this.lights = [];
    this.candles = [];
  }
  at(frame, rigid = false) {
    this.frame = frame;
    this.level = rigid ? height(frame.x, frame.z) : null;
  }
  fixed(x, z, draw) {
    const saved = this.level;
    this.level = this.ground(x, z);
    draw();
    this.level = saved;
  }
  ground(a, b) {
    const { x, z, c, s } = this.frame;
    return height(x + a * c + b * s, z + b * c - a * s);
  }
  point([a, h, b]) {
    const { x, z, c, s } = this.frame;
    const u = x + a * c + b * s, v = z + b * c - a * s;
    return [u, datum + h + (this.level == null || h <= 0 ? 0 : this.level - height(u, v)), v];
  }
  quad(key, a, b, d, e, ...uv) {
    const tint = typeof key === 'number';
    super.quad(tint ? 'paint' : key, this.point(a), this.point(b), this.point(d), this.point(e), ...uv);
    if (!tint) return;
    if (!colours.has(key)) colours.set(key, new T.Color(key));
    const { r, g, b: blue } = colours.get(key);
    const buf = this.parts.paint.tint ??= [];
    for (let i = 0; i < 4; i++) buf.push(r, g, blue);
  }
  paving(x, z, w, d) {
    this.floor('porcelain', x, z, w, d, 0, 3.2);
    for (const s of sides) this.floor('pavers', x + s * (w / 2 - 0.64), z, 0.54, d, 0.009, 2.8);
  }
  sign(key, x, y, z, w, h = w / 4, side = 1) {
    const dx = side * w / 2;
    this.wall('letters', [x - dx, z], [x + dx, z], y - h / 2, h);
    const i = Object.keys(titles).indexOf(key);
    const a = i % 2 / 2, b = 1 - Math.floor(i / 2) / 6;
    const l = a + 0.002, r = a + 0.498, t = b - 0.002, low = b - 1 / 6 + 0.002;
    this.parts.letters.uv.splice(-8, 8, l, low, r, low, r, t, l, t);
  }
  // A low-poly turned profile for small crockery, fruit and pendant lights.
  bead(key, x, y, z, a, h = a, d = a, n = 6) {
    this.lathe(key, x, z, y, [[0, -h], [a, -h * 0.23], [a, h * 0.35], [0, h]], n, d / a);
  }
  halo(x, y, z, candle = false) {
    const [u, h, v] = this.point([x, y, z]);
    (candle ? this.candles : this.lights).push(u, h + height(u, v), v);
  }
  pot(x, z) {
    this.fixed(x, z, () => {
      this.lathe(teak, x, z, 0, [[0.29, 0], [0.46, 0.59], [0.46, 0.68], [0, 0.68]], 10);
      this.lathe(gold, x, z, 0.54, [[0.46, 0], [0.47, 0.035]], 10);
      for (let i = 0; i < 16; i++) {
        const t = i * tau / 16, r = 0.42 + 0.18 * cos(5 * i);
        const p = (a, y, w) => [x + a * cos(t) - w * sin(t), y, z + a * sin(t) + w * cos(t)];
        this.quad([0x285636, 0x6a873e, 0x345e39][i % 3], p(0, 0.66, 0),
          p(r * 0.55, 1.18, 0.13), p(r, 1.93 - 1.24 * r, 0), p(r * 0.42, 1.21, -0.13));
      }
    });
  }
  finish(parent, paints, reflect) {
    const group = new T.Group();
    parent.add(group);
    for (const [name, part] of Object.entries(this.parts)) {
      const g = new T.BufferGeometry();
      for (const [k, data, size] of [
        ['position', part.pos, 3], ['uv', part.uv, 2], ['color', part.tint, 3],
      ]) if (data) g.setAttribute(k, new T.Float32BufferAttribute(data, size));
      g.setIndex(part.idx);
      const m = mesh(group, g, paints[name] || mats[name]);
      m.name = 'Bamland · ' + name;
      m.castShadow = reflect && (name === 'paint' || name === 'bond');
      if (reflect) m.layers.enable(2);
    }
    groundGroup(group, 0, 0, [mats.pavers, mats.porcelain, mats.shadow, mats.lampPool]);
    for (const [data, mat] of [[this.lights, paints.halo], [this.candles, paints.candle]]) {
      if (!data.length) continue;
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(data, 3));
      group.add(new T.Points(g, mat));
    }
    return group;
  }
}
