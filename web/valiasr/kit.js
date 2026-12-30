import * as T from '../vendor/three.module.min.js';
import { mats, mesh, graphic, lambert } from '../scenery.js';
import { Plaza } from '../plaza.js';
import { height, groundGroup } from '../terrain.js';
import { world } from './route.js';

const lights = new Set(['light', 'goldLight', 'fluorescent']);
const textures = new Set(['bond', 'porcelain', 'pavers', 'faience', 'lampPool', 'shadow']);

// Per-game materials. Leave the core palette alone, including the night cycle.
export function palette() {
  const paint = lambert(0xffffff, null, { vertexColors: true });
  const glow = new T.MeshBasicMaterial({ side: T.DoubleSide, vertexColors: true });
  const water = lambert(0xffffff, graphic(256, 64, c => {
    c.fillStyle = '#206168';
    c.fillRect(0, 0, 256, 64);
    for (let i = 0; i < 80; i++) {
      c.fillStyle = ['#9fd9ca66', '#a8fff891', '#034658ac'][i % 3];
      c.fillRect(i * 83 % 256, i * 41 % 64, 3 + i * 7 % 33, i % 4 ? 1 : 2);
    }
  }), { emissive: 0x06222a });
  return { paint, glow, water };
}

// One bilingual sheet per visible stretch, shared by lettering on buildings,
// small counters, wayfinders and the reverse sides of direction boards.
function sheet(labels, uv) {
  const cols = Math.min(4, Math.ceil(Math.sqrt(labels.length)));
  const rows = Math.ceil(labels.length / cols);
  const map = graphic(448 * cols, 128 * rows, c => {
    labels.forEach(([fa, en, paper, ink], i) => {
      c.save();
      c.translate(i % cols * 448, Math.floor(i / cols) * 128);
      c.fillStyle = paper;
      c.fillRect(0, 0, 448, 128);
      c.strokeStyle = ink;
      c.lineWidth = 2;
      c.strokeRect(7, 7, 434, 114);
      c.fillStyle = ink;
      c.textBaseline = 'middle';
      c.textAlign = 'center';
      c.direction = 'rtl';
      c.font = 'bold 53px Vazir, sans-serif';
      c.fillText(fa, 224, en ? 42 : 62, 407);
      if (en) {
        c.direction = 'ltr';
        c.font = 'bold 32px Inter, sans-serif';
        c.fillText(en, 224, 93, 410);
      }
      c.restore();
      const a = i % cols, b = Math.floor(i / cols);
      for (const [x, y] of [[0, 1], [1, 1], [1, 0], [0, 0]]) {
        uv.push((a + 0.006 + x * 0.988) / cols, 1 - (b + 0.016 + y * 0.968) / rows);
      }
    });
  });
  return new T.MeshBasicMaterial({ map });
}

// Local +Z points out towards the reader. Each face has its own winding,
// including the plates on the back of a sign, so no mirrored lettering.
class Scene extends Plaza {
  constructor() {
    super({});
    this.labels = [];
  }
  sign(u, y, v, w, h, fa, en = '', bg = '#154946', ink = '#fff6df', angle = 0) {
    const dx = Math.cos(angle) * w / 2, dz = Math.sin(angle) * w / 2;
    this.labels.push([fa, en, bg, ink]);
    this.wall('letters', [u - dx, v - dz], [u + dx, v + dz], y - h / 2, h);
  }
}

// Gather all the small scenes on a stretch into a few material batches.
// The base follows the pavement. Above the foundation keep architecture
// level, allowing for the occasional steeply sloping storefront.
export class Stretch {
  constructor(x, z) {
    this.x = x;
    this.z = z;
    this.parts = {};
    this.labels = [];
    this.trees = [];
  }
  draw(frame, render, street = false) {
    const b = new Scene();
    render(b);
    this.labels.push(...b.labels);
    for (const [u, v, h, key, base] of b.trees || []) {
      const [x, z] = world(frame, u, v);
      this.trees.push([x - this.x, z - this.z, h, key, base]);
    }
    let datum = height(frame[0], frame[1]);
    const c = Math.cos(frame[2]), s = Math.sin(frame[2]);
    if (!street) for (const { pos } of Object.values(b.parts)) {
      for (let i = 0; i < pos.length; i += 3) {
        if (pos[i + 1] > 1.5) continue;
        const [x, z] = world(frame, pos[i], pos[i + 2]);
        datum = Math.max(datum, height(x, z) - 0.52);
      }
    }
    for (const [key, src] of Object.entries(b.parts)) {
      const flat = !textures.has(key) && key !== 'letters' && key !== 'water';
      const name = flat ? (lights.has(key) ? 'glow' : 'paint') : key;
      const dst = this.parts[name] ??= { pos: [], idx: [], uv: [], rgb: [] };
      const start = dst.pos.length / 3;
      const colour = flat && (key.startsWith('#') ? new T.Color(key) : mats[key].color);
      for (let i = 0; i < src.pos.length; i += 3) {
        const [u, y, v] = [src.pos[i], src.pos[i + 1], src.pos[i + 2]];
        const x = frame[0] + c * u - s * v, z = frame[1] + s * u + c * v;
        const grade = height(x, z);
        const lift = street ? 0 : (datum - grade) * Math.max(0, Math.min(1, (y - 0.15) / 1.35));
        dst.pos.push(x - this.x, y + lift, z - this.z);
        if (flat) dst.rgb.push(colour.r, colour.g, colour.b);
      }
      if (!flat && key !== 'letters') for (const t of src.uv) dst.uv.push(t);
      for (const j of src.idx) dst.idx.push(start + j);
    }
  }
  finish(materials) {
    const group = new T.Group();
    group.position.set(this.x, 0, this.z);
    if (this.trees.length) group.userData.trees = this.trees;
    for (const [name, { pos, idx, uv, rgb }] of Object.entries(this.parts)) {
      const material = name === 'letters' ? sheet(this.labels, uv) : materials[name] ?? mats[name];
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
      if (rgb.length) g.setAttribute('color', new T.Float32BufferAttribute(rgb, 3));
      if (uv.length) g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
      g.setIndex(idx);
      const m = mesh(group, g, material);
      m.castShadow = name === 'paint';
      m.name = `Valiasr · ${name}`;
    }
    groundGroup(group, this.x, this.z, [materials.water, mats.shadow, mats.lampPool]);
    return group;
  }
}
