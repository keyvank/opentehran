import * as T from '../vendor/three.module.min.js';
import { mats, mesh } from '../scenery.js';
import { Plaza, tau } from '../plaza.js';
import { groundGroup, height } from '../terrain.js';
import { world } from './niavaran-plan.js';

export const sides = [-1, 1], turn = Math.PI / 2;
export const cream = '#fff2d6', gold = '#c9964a', wood = '#4e3329',
  iron = '#283431', stone = '#c4b8a4', rose = '#ab5452';

// Rotation is baked before clipping the pavements against the heightfield.
// The roof, window heads and water in each individual basin stay level.
class Court extends Plaza {
  constructor() {
    super({});
  }
  at(x, z, angle, draw, y = 0) {
    const b = new Court(), c = Math.cos(angle), s = Math.sin(angle);
    draw(b);
    for (const [key, src] of Object.entries(b.parts)) {
      const dst = this.parts[key] ??= { pos: [], idx: [], uv: [] };
      const offset = dst.pos.length / 3;
      for (let i = 0; i < src.pos.length; i += 3) {
        const u = src.pos[i], v = src.pos[i + 2];
        dst.pos.push(x + u * c - v * s, y + src.pos[i + 1], z + v * c + u * s);
      }
      for (const index of src.idx) dst.idx.push(index + offset);
      for (const uv of src.uv) dst.uv.push(uv);
    }
    for (const [u, v, ...args] of b.trees || [])
      (this.trees ??= []).push([x + u * c - v * s, z + v * c + u * s, ...args]);
  }
  tile(key, id, a, b, c, d) {
    this.quad(key, a, b, c, d);
    const cols = key === 'labels' ? 2 : 3, x = id % cols, y = Math.floor(id / cols);
    const l = (x + 0.006) / cols, r = (x + 0.994) / cols;
    const t = 1 - (y + 0.007) / 3, base = 1 - (y + 0.993) / 3;
    this.parts[key].uv.splice(-8, 8, l, base, r, base, r, t, l, t);
  }
  panel(id, x, y, z, w, h, key = 'folio') {
    this.box(gold, x, y - 0.058, z, w + 0.116, h + 0.116, 0.08);
    this.tile(key, id, [x - w / 2, y, z + 0.048], [x + w / 2, y, z + 0.048],
      [x + w / 2, y + h, z + 0.048], [x - w / 2, y + h, z + 0.048]);
  }
  sign(id, x, y, z, w = 3.2) {
    this.panel(id, x, y, z, w, w / 4, 'labels');
  }
  finish(parent, palette) {
    if (this.trees) parent.userData.trees = this.trees;
    // Merge all small pieces of plain-colour ornament into one draw.
    const paint = { pos: [], idx: [], tint: [] };
    for (const [key, src] of Object.entries(this.parts)) {
      if (!key.startsWith('#')) continue;
      const rgb = new T.Color(key), offset = paint.pos.length / 3;
      for (const coord of src.pos) paint.pos.push(coord);
      for (const index of src.idx) paint.idx.push(index + offset);
      for (let i = 0; i < src.pos.length; i += 3) paint.tint.push(rgb.r, rgb.g, rgb.b);
      delete this.parts[key];
    }
    if (paint.pos.length) this.parts.paint = paint;
    for (const [key, { pos, idx, uv, tint }] of Object.entries(this.parts)) {
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
      if (uv) g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
      if (tint) g.setAttribute('color', new T.Float32BufferAttribute(tint, 3));
      g.setIndex(idx);
      g.computeVertexNormals();
      const m = mesh(parent, g, palette[key] || mats[key]);
      m.castShadow = key === 'paint' || key === 'buffs';
    }
  }
}

export class Grounds {
  rigid = new Court();
  paths = new Court();
  at(site, draw, u = 0, v = 0, angle = 0) {
    const [x, z] = world(site, u, v);
    this.rigid.at(x, z, site[2] + angle, draw, height(x, z));
  }
  floor(site, draw) {
    this.paths.at(...site, draw);
  }
  finish(palette) {
    const root = new T.Group(), ground = new T.Group();
    this.paths.finish(ground, palette);
    groundGroup(ground, 0, 0, [mats.walk, mats.pavers, mats.grass, mats.porcelain,
      mats.lampPool, mats.shadow, mats.faience, palette.folio]);
    root.add(ground);
    this.rigid.finish(root, palette);
    return root;
  }
}

// One arch section, either a real opening with a curved soffit or an
// inset window with a curved fanlight and projecting stone archivolt.
export function arch(b, x, y, z, r, h, rise, key, depth = 0) {
  const top = y + h, base = top - rise;
  const p = (i, d, back = 0) => {
    const t = Math.PI * i / 14;
    return [x - (r + d) * Math.cos(t), base + (rise + d) * Math.sin(t), z - back];
  };
  for (let i = 0; i < 14; i++) {
    const a = p(i, 0), t = p(i + 1, 0);
    b.quad(key, a, t, p(i + 1, 0.12), p(i, 0.12));
    if (depth) {
      b.quad(key, a, t, p(i + 1, 0, depth), p(i, 0, depth));
      for (const d of [0.01, depth])
        b.quad(key, p(i, 0, d), p(i + 1, 0, d),
          [t[0], top + 0.2, z - d], [a[0], top + 0.2, z - d]);
    } else {
      b.quad('pane', a, t, [t[0], base, z], [a[0], base, z]);
      if (i % 2) {
        const [u, v] = a, d = (u - x) * 0.019, e = (v - base) * 0.019;
        b.quad(iron, [x - e, base + d, z + 0.02], [x + e, base - d, z + 0.02],
          [u + e, v - d, z + 0.02], [u - e, v + d, z + 0.02]);
      }
    }
  }
  if (depth) return;
  b.wall('pane', [x - r, z], [x + r, z], y, h - rise);
  for (const s of sides) b.box(key, x + s * (r + 0.06), y, z, 0.12, h - rise, 0.14);
  const n = Math.ceil(2 * r / 0.64);
  for (let j = 0; j <= n; j++) {
    const u = x - r + j * 2 * r / n;
    b.wall(iron, [u - 0.036, z + 0.06], [u + 0.036, z + 0.06], y, h - rise);
  }
  for (const t of [y, base, base - (h - rise) * 0.31])
    b.wall(iron, [x - r, z + 0.08], [x + r, z + 0.08], t - 0.055, 0.11);
  b.box(stone, x, y - 0.14, z, r * 2 + 0.44, 0.135, 0.39);
}

export function sash(b, x, y, z, w, h, ornate = false) {
  b.wall('pane', [x - w / 2, z], [x + w / 2, z], y, h);
  for (let j = 0; j <= 4; j++) {
    const off = (j / 4 - 0.5) * w;
    if (j % 2) b.wall(iron, [x + off - 0.022, z + 0.052], [x + off + 0.022, z + 0.052], y, h);
    else b.box(iron, x + off, y - 0.04, z + 0.043, 0.106, h + 0.12, 0.095);
  }
  for (let j = 0; j <= 6; j++)
    b.wall(iron, [x - w / 2, z + 0.082], [x + w / 2, z + 0.082],
      y + j * h / 6 - 0.046, j % 6 === 0 ? 0.13 : 0.052);
  if (ornate) b.wall('grille', [x - w / 2, z + 0.129], [x + w / 2, z + 0.129], y, h, 5, 7);
}

export function pendant(b, x, y, z, drop) {
  b.rod(iron, [x, y, z], [x, y - drop, z], 0.023, 0.023, 4);
  b.lathe(iron, x, z, y - drop, [[0.04, 0.17], [0.25, 0], [0.19, -0.07]], 6);
  b.lathe('light', x, z, y - drop, [[0.18, -0.07], [0.11, -0.39], [0.01, -0.43]], 6);
  for (let i = 0; i < 6; i++) {
    const a = i * tau / 6, p = (r, h) => [x + r * Math.cos(a), y - drop - h, z + r * Math.sin(a)];
    b.rod(iron, p(0.19, 0.06), p(0.11, 0.39), 0.015, 0.014, 4);
  }
}

export function basin(b, x, z, r, y) {
  b.disc(stone, x, z, -0.55, r, r, y + 0.55, 8);
  b.ring(cream, x, z, y + 0.018, r, r, 0.18, 8);
  b.disc('poolTile', x, z, y, r - 0.17, r - 0.17, 0.006, 8);
  b.lathe(gold, x, z, y, [[0.19, 0], [0.08, 0.1], [0.08, 0.27], [0.3, 0.43], [0.32, 0.48]], 12);
  b.disc('poolTile', x, z, y + 0.45, 0.29, 0.29, 0.036, 12);
}
