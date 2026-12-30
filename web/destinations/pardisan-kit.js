import * as T from '../vendor/three.module.min.js';
import { Plaza, tau } from '../plaza.js';
import { mats, mesh, graphic, lambert } from '../scenery.js';
import { height, groundGroup } from '../terrain.js';
import { beam } from '../architecture.js';
import { world } from './pardisan-plan.js';

const { sin, cos } = Math;
export const both = [-1, 1];
export const iron = '#233e43', oak = '#af6132', bark = '#663b29', cream = '#fff1d2';
const surfaces = new Set(['shadow', 'lampPool', 'porcelain', 'pavers', 'walk', 'grass', 'street', 'poolTile']);

// One enamel sheet across the park, including all the small specimen plates.
const labels = {
  park: ['بوستان پردیسان', 'PARDISAN  PARK'],
  mill: ['آسیاب آبی', 'WATER  MILL'],
  kites: ['زمین بادبادک‌بازی', 'KITE  FIELD'],
  deer: ['تندیس محیط زیست', 'THE  TWO  STAGS'],
  path: ['مسیر پیاده‌روی', 'WALKING  TRAIL'],
  ride: ['مسیر دوچرخه', 'CYCLE  PATH'],
  uphill: ['بادبادک‌بازی', 'KITE  FIELD   ↑'],
  downhill: ['تندیس گوزن‌ها', 'DEER  MONUMENT   ↓'],
  natural: ['موزه تنوع زیستی', 'BIODIVERSITY  MUSEUM'],
  wildlife: ['موزه حیات وحش', 'WILDLIFE  MUSEUM'],
  alborz: ['کل و بز', 'WILD  GOAT'],
  cheetah: ['یوزپلنگ آسیایی', 'ASIATIC  CHEETAH'],
  fallow: ['گوزن زرد ایرانی', 'PERSIAN  FALLOW  DEER'],
  wetland: ['تالاب‌ها', 'WETLANDS'],
  insects: ['پروانه‌ها', 'BUTTERFLIES'],
  caspian: ['ببر خزری', 'CASPIAN  TIGER'],
};
const keys = Object.keys(labels);
export function palette() {
  const map = graphic(1024, 1024, c => {
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    keys.forEach((key, i) => {
      c.save();
      c.translate(i % 2 * 512, (i >> 1) * 128);
      c.fillStyle = i === 2 || i === 5 ? '#a53729' : i > 7 ? '#153547' : '#085446';
      c.fillRect(0, 0, 512, 128);
      c.fillStyle = '#ffc45f';
      c.fillRect(12, 118, 488, 3);
      for (const x of [25, 487]) {
        c.beginPath();
        c.ellipse(x, 58, 8, 19, x === 25 ? -0.5 : 0.5, 0, tau);
        c.fill();
      }
      c.fillStyle = '#fff5db';
      c.direction = 'rtl';
      c.font = 'bold 53px Vazir, sans-serif';
      c.fillText(labels[key][0], 256, 39, 408);
      c.fillStyle = '#ffdb91';
      c.direction = 'ltr';
      c.font = 'bold 30px Inter, sans-serif';
      c.fillText(labels[key][1], 256, 92, 420);
      c.restore();
    });
  });
  return {
    paint: lambert(0xffffff, null, { vertexColors: true }),
    label: new T.MeshBasicMaterial({ map }),
  };
}

export class Garden extends Plaza {
  constructor() { super({}); }

  // Nested local frames for small objects. Rotate before sampling the hillside.
  at(x, y, z, yaw, draw, scale = 1) {
    const start = {}, c = cos(yaw) * scale, s = sin(yaw) * scale;
    for (const k in this.parts) start[k] = this.parts[k].pos.length;
    draw();
    for (const k in this.parts) {
      const { pos } = this.parts[k];
      for (let i = start[k] || 0; i < pos.length; i += 3) {
        const u = pos[i], v = pos[i + 2];
        pos[i] = x + c * u + s * v;
        pos[i + 1] = y + scale * pos[i + 1];
        pos[i + 2] = z + c * v - s * u;
      }
    }
  }
  label(key, x, y, z, width, reverse = false) {
    const i = keys.indexOf(key), r = (reverse ? -1 : 1) * width / 2;
    this.wall('label', [x - r, z], [x + r, z], y - width / 8, width / 4);
    const uv = this.parts.label.uv;
    for (let j = uv.length - 8; j < uv.length; j += 2) {
      uv[j] = i % 2 * 0.5 + 0.002 + 0.496 * uv[j];
      uv[j + 1] = (7 - (i >> 1)) / 8 + 0.002 + 0.121 * uv[j + 1];
    }
  }
  board(key, x, z, w) {
    for (const s of both) this.box(bark, x + s * w * 0.4, -0.06, z, 0.13, 1.94, 0.14);
    this.box(oak, x, 1.38 - w / 8, z, w + 0.14, w / 4 + 0.12, 0.17);
    this.label(key, x, 1.44, z + 0.09, w);
    this.label(key, x, 1.44, z - 0.09, w, true);
    this.box('light', x, 1.49 + w / 8, z + 0.094, w * 0.98, 0.024, 0.024);
  }
  // Double crook lamps in the museum garden, single globes on the paths.
  lantern(x, z, twin = false) {
    this.lathe(iron, x, z, 0, [[0.15, 0], [0.12, 0.42], [0.066, 0.5], [0.047, 3.42]], 6);
    for (const s of twin ? both : [1]) {
      const dx = twin ? s * 0.39 : 0;
      if (twin) {
        this.rod(iron, [x, 3.1, z], [x + dx / 2, 3.65, z], 0.028, 0.028, 4);
        this.rod(iron, [x + dx / 2, 3.65, z], [x + dx, 3.4, z], 0.028, 0.028, 4);
      }
      const h = twin ? 3.1 : 3.54;
      this.lathe('light', x + dx, z, h, [[0.08, -0.17], [0.2, 0.05], [0.15, 0.2]], 6);
      this.lathe(iron, x + dx, z, h, [[0.24, 0.2], [0.01, 0.33]], 6);
    }
    this.floor('lampPool', x, z, 11, 11, 0.174);
  }
  seat(x, z, angle) {
    this.at(x, 0, z, angle, () => {
      for (const u of [-0.8, 0.8]) {
        this.box(iron, u, 0, 0, 0.095, 0.48, 0.46);
        this.rod(iron, [u, 0.44, -0.2], [u, 1, -0.31], 0.04, 0.04, 4);
      }
      for (let j = -1; j <= 1; j++) this.box(oak, 0, 0.48, 0.17 * j, 2.1, 0.08, 0.15);
      for (const h of [0.74, 0.94]) this.box(oak, 0, h, -0.26, 2.1, 0.15, 0.07);
      this.floor('shadow', 0, 0, 3.1, 1.6, 0.16);
    });
  }
  // Faceted boulders and sparse poppy clumps, rather than lawn throughout.
  rock(x, y, z, r, h, d = r, key = '#ae9b81') {
    this.lathe(key, x, z, y, [[r, -0.35 * h], [r * 0.97, h * 0.44],
      [r * 0.68, h * 0.9], [0, h]], 7, d / r, 0.17);
  }
  patch(x, z, r, count, colour = '#ee462e') {
    for (let j = 0; j < count; j++) {
      const a = j * 2.4, s = Math.sqrt(j / count) * r;
      const u = x + s * cos(a), v = z + s * sin(a), h = 0.41 + 0.18 * cos(j * 7.2);
      for (const side of both) {
        const p = (t, y) => [u + t, y, v + t * side];
        this.quad(j % 3 ? '#789246' : '#a9ac53', p(-0.09, 0), p(0.09, 0), p(0.24, h), p(-0.16, h * 0.65));
        if (j % 2) this.quad(j % 5 ? colour : cream, p(-0.045, h), p(0.045, h), p(0.116, h + 0.133), p(-0.12, h + 0.133));
      }
    }
  }
  // Use capless beams only where their ends will be buried in a support.
  beam(key, a, end, w, h = w) { beam(this, key, a, end, w, h); }
}

// Each sector shares one vertex-colour draw and a handful of textured draws.
// Rigid specimens sit at one datum. The ground itself must follow *every*
// terrain triangle, even on the long slopes between the two entrances.
export class Sector {
  parts = {};
  trees = [];
  add(frame, draw, rigid = false) {
    const b = new Garden();
    draw(b);
    const [x, z, yaw] = frame, c = cos(yaw), s = sin(yaw);
    const base = rigid === 'local' ? 0 : height(x, z);
    for (const [k, src] of Object.entries(b.parts)) {
      const rgb = k.startsWith('#') ? new T.Color(k) : null;
      const dst = this.parts[rgb ? 'paint' : k] ??= { pos: [], idx: [], uv: [], tint: [] };
      const offset = dst.pos.length / 3, ground = surfaces.has(k);
      for (let i = 0; i < src.pos.length; i += 3) {
        const u = x + c * src.pos[i] + s * src.pos[i + 2];
        const v = z + c * src.pos[i + 2] - s * src.pos[i];
        dst.pos.push(u, src.pos[i + 1] + (ground ? 0 : rigid ? base : height(u, v)), v);
        if (rgb) dst.tint.push(rgb.r, rgb.g, rgb.b);
      }
      for (const i of src.idx) dst.idx.push(i + offset);
      for (const n of src.uv) dst.uv.push(n);
    }
    for (const [u, v, ...params] of b.trees || []) this.trees.push([...world(frame, u, v), ...params]);
  }
  finish(parent, materials) {
    const ground = new T.Group();
    parent.add(ground);
    parent.userData.trees = this.trees;
    for (const [key, { pos, uv, idx, tint }] of Object.entries(this.parts)) {
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
      g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
      if (tint.length) g.setAttribute('color', new T.Float32BufferAttribute(tint, 3));
      g.setIndex(idx);
      if (!surfaces.has(key)) g.computeVertexNormals();
      const m = mesh(surfaces.has(key) ? ground : parent, g, materials[key] ?? mats[key]);
      m.name = key;
      m.castShadow = key === 'paint' || key === 'bond';
    }
    groundGroup(ground, 0, 0, ground.children.map(m => m.material));
  }
}
