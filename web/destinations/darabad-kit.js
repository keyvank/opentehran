import * as T from '../vendor/three.module.min.js';
import { graphic, lambert, mats, mesh } from '../scenery.js';
import { Plaza, tau } from '../plaza.js';
import { beam } from '../architecture.js';
import { groundGroup, height } from '../terrain.js';

const { cos, sin } = Math;
export const both = [-1, 1];
export const turn = Math.PI / 2;

// Keep the cut stone, tile and planting textures. Untextured paints (including
// the many colours of tiny specimens) share one vertex-colour draw per batch.
const paint = lambert(0xffffff, null, { vertexColors: true });
class Garden extends Plaza {
  constructor() {
    super({});
    this.labels = [];
  }
  sign(x, y, z, width, fa, en, bg = '#174a43', angle = 0, h = width / 4) {
    const u = cos(angle) * width / 2, v = sin(angle) * width / 2;
    this.wall('labels', [x - u, z - v], [x + u, z + v], y - h / 2, h);
    this.labels.push([fa, en, bg]);
  }
  finish(root) {
    const { labels } = this.parts;
    if (labels) {
      delete this.parts.labels;
      const cols = Math.ceil(this.labels.length / 12), rows = Math.ceil(this.labels.length / cols);
      const map = graphic(cols * 512, rows * 128, c => {
        c.textBaseline = 'middle';
        c.textAlign = 'center';
        this.labels.forEach(([fa, en, bg], i) => {
          const x = i % cols, y = Math.floor(i / cols);
          c.fillStyle = bg;
          c.fillRect(x * 512, y * 128, 512, 128);
          c.fillStyle = '#eabb71';
          c.fillRect(x * 512 + 17, y * 128 + 116, 478, 3);
          c.fillStyle = '#fffaeb';
          c.font = 'bold 53px Vazir';
          c.fillText(fa, x * 512 + 256, y * 128 + 42, 484);
          c.font = 'bold 31px Inter';
          c.fillText(en, x * 512 + 256, y * 128 + 91, 480);
          const l = (x + 0.006) / cols, r = (x + 0.994) / cols;
          const t = 1 - (y + 0.015) / rows, b = 1 - (y + 0.985) / rows;
          labels.uv.splice(i * 8, 8, l, b, r, b, r, t, l, t);
        });
      });
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(labels.pos, 3));
      g.setAttribute('uv', new T.Float32BufferAttribute(labels.uv, 2));
      g.setIndex(labels.idx);
      mesh(root, g, new T.MeshBasicMaterial({ map }));
    }
    const batch = { pos: [], idx: [], uv: [], tint: [] };
    for (const [key, p] of Object.entries(this.parts)) {
      const m = mats[key];
      if (!key.startsWith('#') && (!m?.isMeshLambertMaterial || m.map || m.transparent ||
        key === 'lines' || key === 'water' ||
        m.emissive.getHex() || m.vertexColors)) continue;
      const rgb = m?.color || new T.Color(key);
      const offset = batch.pos.length / 3;
      for (let i = 0; i < p.pos.length; i += 3) {
        batch.pos.push(p.pos[i], p.pos[i + 1], p.pos[i + 2]);
        batch.tint.push(rgb.r, rgb.g, rgb.b);
        batch.uv.push(0, 0);
      }
      for (const index of p.idx) batch.idx.push(index + offset);
      delete this.parts[key];
    }
    if (batch.idx.length) this.parts.white = batch;
    const start = root.children.length;
    super.finish(root);
    for (const m of root.children.slice(start)) {
      if (m.geometry.attributes.color) {
        m.material = paint;
        m.castShadow = true;
      }
      if (m.material === mats.carved || m.material === mats.bond) m.castShadow = true;
    }
  }
}

// Rigid architecture has a single survey datum; paved surfaces, railings and
// trail furniture follow the terrain. Rotate both in plan before batching.
export class Yard {
  ground = new Garden();
  fixed = new Garden();
  root = new T.Group();
  at(x, z, draw, angle = 0, follow = false) {
    const b = new Garden(), target = follow ? this.ground : this.fixed;
    draw(b);
    const c = cos(angle), s = sin(angle), y = follow ? 0 : height(x, z);
    for (const [key, src] of Object.entries(b.parts)) {
      const dst = (target.parts[key] ??= { pos: [], uv: [], idx: [] });
      const offset = dst.pos.length / 3;
      for (let i = 0; i < src.pos.length; i += 3) {
        const u = src.pos[i], v = src.pos[i + 2];
        dst.pos.push(x + u * c - v * s, y + src.pos[i + 1], z + v * c + u * s);
      }
      for (const i of src.idx) dst.idx.push(i + offset);
      for (const n of src.uv) dst.uv.push(n);
    }
    target.labels.push(...b.labels);
    for (const [u, v, h, key, base] of b.trees || [])
      (target.trees ??= []).push([x + u * c - v * s, z + v * c + u * s, h, key, base]);
  }
  finish() {
    const surface = new T.Group();
    this.ground.finish(surface);
    groundGroup(surface, 0, 0, [mats.walk, mats.pavers, mats.grass, mats.porcelain,
      mats.lampPool, mats.shadow, mats.water, mats.poolTile, mats.lines]);
    this.root.add(surface);
    this.fixed.finish(this.root);
    return this.root;
  }
}

export function path(b, p, w = 3, key = 'pavers', y = 0.122) {
  for (let i = 1; i < p.length; i++) b.road(p[i - 1], p[i], w, y + (i % 3) * 0.003, key);
}

export function board(yard, x, z, fa, en, angle = 0, width = 3, bg) {
  yard.at(x, z, b => {
    for (const k of both) b.box('umber', k * width * 0.4, -0.85, 0, 0.12, 3.04, 0.12);
    b.box('earth', 0, 1.66 - width / 8, 0, width + 0.15, width / 4 + 0.12, 0.16);
    b.sign(0, 1.71, 0.091, width, fa, en, bg);
    b.box('bronze', 0, 1.73 + width / 8, 0, width + 0.29, 0.1, 0.36);
  }, angle);
}

export function stone(b, x, y, z, w, h, d, key = '#827569') {
  const p = (i, j) => {
    const a = i * tau / 7, r = 1 + sin(i * 12.7 + x + z * 3) * 0.21;
    return [x + w * (cos(a) * r * [0.94, 1, 0.52][j] + j * 0.075),
      y + h * ([-0.36, 0.46, 0.92][j] + 0.11 * sin(3 * i + z)),
      z + d * sin(a) * r * [0.81, 1, 0.72][j]];
  };
  for (let i = 0; i < 7; i++) {
    const k = (i + 1) % 7;
    for (const j of [0, 1]) b.quad(key, p(i, j), p(k, j), p(k, j + 1), p(i, j + 1));
    b.quad(key, p(i, 2), p(k, 2), [x, y + h, z], [x, y + h, z]);
  }
}

export function pavilion(b, r = 3.7, h = 3.7, key = 'teal') {
  b.disc('pavers', 0, 0, -0.24, r + 0.45, r + 0.45, 0.41, 8);
  const p = (i, a, y) => [a * cos((i + 0.5) * tau / 8), y, a * sin((i + 0.5) * tau / 8)];
  for (let i = 0; i < 8; i++) {
    const [x, , z] = p(i, r, 0);
    b.box('umber', x, 0.1, z, 0.2, h, 0.2);
    beam(b, 'earth', p(i, r, h - 0.16), p(i + 1, r, h - 0.16), 0.28, 0.34);
    for (const k of both) {
      const q = p(i + k, r, h);
      beam(b, 'earth', p(i, r, h - 0.92), [(x + q[0]) / 2, h - 0.1, (z + q[2]) / 2], 0.1, 0.14);
    }
    b.quad(key, p(i, r + 0.68, h), p(i + 1, r + 0.68, h),
      p(i + 1, 0.2, h + 1.9), p(i, 0.2, h + 1.9));
    b.rod('bronze', p(i, r + 0.74, h + 0.01), [0, h + 2, 0], 0.058, 0.04, 5);
  }
  b.ball('bronze', 0, h + 2, 0, 0.22, 0.35);
  b.ball('light', 0, h - 0.05, 0, 0.22, 0.37);
}

export function umbrella(b, x, z, key) {
  b.box('iron', x, -0.2, z, 0.085, 3.31, 0.085);
  b.disc('earth', x, z, 0.91, 0.75, 0.75, 0.09, 12);
  for (const d of both) {
    b.disc('iron', x + d * 1.16, z, 0.1, 0.08, 0.08, 0.47, 6);
    b.disc('earth', x + d * 1.16, z, 0.55, 0.32, 0.32, 0.08, 10);
    b.box('earth', x + d * 1.45, 0.55, z, 0.08, 0.51, 0.47);
    b.disc('ivory', x + d * 0.4, z, 1, 0.08, 0.08, 0.13, 8);
  }
  const p = (i, y) => [x + 1.9 * cos(i * tau / 12), y, z + 1.9 * sin(i * tau / 12)];
  for (let i = 0; i < 12; i++) {
    const color = i % 2 ? key : 'ivory', apex = [x, 3.15, z];
    b.quad(color, p(i, 2.56), p(i + 1, 2.56), apex, apex);
    b.quad(color, p(i, 2.38), p(i + 1, 2.38), p(i + 1, 2.56), p(i, 2.56));
  }
}
