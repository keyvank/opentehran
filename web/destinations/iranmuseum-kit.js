import * as T from '../vendor/three.module.min.js';
import { Plaza, tau } from '../plaza.js';
import { graphic, lambert, mats, mesh } from '../scenery.js';
import { groundGroup } from '../terrain.js';
import { sheet, tiles } from './iranmuseum-art.js';

export const brass = 0xc49655, ink = 0x232433, black = 0x181a20, plaster = 0xf1dfbe;
export const walnut = 0x71381b, bone = 0xfff4da, teal = 0x12525e, slate = 0x36404b;
const { cos, sin } = Math;
const tints = new Map();
function pigment(key) {
  if (!tints.has(key)) tints.set(key, new T.Color(key));
  return tints.get(key);
}

function joints(wood) {
  return graphic(256, 256, c => {
    c.fillStyle = wood ? '#835639' : '#c8c0b4'; c.fillRect(0, 0, 256, 256);
    const w = wood ? 16 : 64, h = wood ? 128 : 32;
    for (let x = 0; x < 256; x += w) for (let y = -h; y < 256; y += h) {
      const top = y + (wood && x % 32 ? 64 : 0);
      c.fillStyle = wood ? '#986546' : '#f6f1e4'; c.fillRect(x, top, w - .8, h - .8);
      c.fillStyle = `rgba(93,56,31,${.087 + .076 * cos(x * .17 + y * .21)})`;
      c.fillRect(x, top, w - 1, h - 1);
      c.fillStyle = wood ? '#411e0a1a' : '#ab87611b';
      for (let j = 0; j < 17; j++) {
        const u = (1 + sin(j * 86 + y + x)) * .45, v = (1 + cos(j * 17 + x)) * .42;
        if (wood) c.fillRect(x + u * w, top + v * h, .8, 29);
        else c.fillRect(x + u * w, top + v * h, 5, .76);
      }
    }
  });
}
export function palette() {
  const map = joints(false);
  return {
    limestone: lambert(0xfffcf4, map), basalt: lambert(0x3c4049, map),
    paint: lambert(0xffffff, null, { vertexColors: true }),
    exhibit: lambert(0xffffff, null, { vertexColors: true }),
    parquet: lambert(0xffffff, joints(true)),
    print: new T.MeshBasicMaterial({ map: sheet(), side: T.DoubleSide }),
    glazing: new T.MeshBasicMaterial({ color: 0x9de0ef, side: T.DoubleSide,
      transparent: true, opacity: .103, depthWrite: false }),
  };
}
export function lighting(m, sky) {
  const n = sky === 'night', s = sky === 'sunset';
  m.paint.color.setRGB(...(n ? [2.4, 1.65, 1.18] : s ? [1.32, 1.1, 1.03] : [1, 1, 1]));
  m.limestone.color.setRGB(...(n ? [3.1, 1.8, 1.28] : s ? [1.4, 1.2, 1.08] : [1, .98, .93]));
  m.limestone.emissive.setHex(n ? 0x482c18 : s ? 0x241709 : 0);
  m.exhibit.color.setRGB(...(n ? [4.1, 2.98, 2] : s ? [1.96, 1.56, 1.21] : [1.4, 1.26, 1.14]));
  m.exhibit.emissive.setHex(n ? 0x281506 : 0x160b04);
  m.parquet.emissive.setHex(n ? 0x351b0b : 0x241205);
  m.print.color.setScalar(n ? .84 : .98);
}

// Local v points toward the viewer of a case, u is to their right.
// Collapse solid colors into one vertex-tinted draw per distance layer.
export class Museum extends Plaza {
  constructor(interior = false) {
    super({});
    this.layer = interior ? 'exhibit' : 'paint';
    this.frame = { x: 0, z: 0, c: 1, s: 0 };
  }
  world([u, y, v]) {
    const { x, z, c, s } = this.frame;
    return [x + c * u + s * v, y, z + c * v - s * u];
  }
  at(u, v, angle, draw) {
    const saved = this.frame, [x, , z] = this.world([u, 0, v]);
    const c = cos(angle), s = sin(angle);
    this.frame = { x, z, c: c * saved.c - s * saved.s, s: c * saved.s + s * saved.c };
    draw();
    this.frame = saved;
  }
  quad(key, a, b, c, d, ...uv) {
    const tint = typeof key === 'number';
    super.quad(tint ? this.layer : key, this.world(a), this.world(b), this.world(c), this.world(d), ...uv);
    if (!tint) return;
    const colors = (this.parts[this.layer].tint ??= []), rgb = pigment(key);
    for (let i = 0; i < 4; i++) colors.push(rgb.r, rgb.g, rgb.b);
  }
  wall(key, a, b, y, h, u, v) {
    const stone = key === 'limestone' || key === 'basalt', brick = key === 'bond';
    if (stone || brick) {
      const scale = brick ? 2 : 5;
      u = Math.hypot(a[0] - b[0], a[1] - b[1]) / scale;
      v = h / scale;
    }
    super.wall(key, a, b, y, h, u, v);
  }
  disc(key, x, z, y, r, depth, h, n = 12) {
    this.lathe(key, x, z, y, [[r, 0], [r, h], [0, h]], n, depth / r);
  }
  print(key, a, b, c, d, coords = [0, 0, 1, 0, 1, 1, 0, 1]) {
    this.quad('print', a, b, c, d);
    const [x, y, w, h] = tiles[key], uv = this.parts.print.uv;
    for (let i = 0; i < 8; i++) uv[uv.length - 8 + i] = i % 2 ?
      1 - (y + h - 2 - coords[i] * (h - 4)) / 2048 : (x + 2 + coords[i] * (w - 4)) / 2048;
  }
  panel(key, x, y, z, w, h = w * .25) {
    const p = (a, b) => [x + w * a * .5, y + h * b * .5, z];
    this.print(key, p(-1, -1), p(1, -1), p(1, 1), p(-1, 1));
  }
  // Map the same image continuously around a circular dial or down the
  // sloping inner surface of a dish.
  circle(key, point, n = 28) {
    const uv = (t, r) => [.5 + .5 * r * cos(t), .5 + .5 * r * sin(t)];
    for (let i = 0; i < n; i++) {
      const t = tau * i / n, u = tau * (i + 1) / n;
      this.print(key, point(0, 0), point(t, 1), point(u, 1), point(0, 0),
        [.5, .5, ...uv(t, 1), ...uv(u, 1), .5, .5]);
    }
  }
  finish(scene, palette, name) {
    const group = new T.Group();
    group.name = 'National Museum · ' + name;
    if (this.trees) group.userData.trees = this.trees;
    for (const [key, p] of Object.entries(this.parts)) {
      const g = new T.BufferGeometry();
      g.setIndex(p.idx);
      g.setAttribute('position', new T.Float32BufferAttribute(p.pos, 3));
      g.setAttribute('uv', new T.Float32BufferAttribute(p.uv, 2));
      if (p.tint) g.setAttribute('color', new T.Float32BufferAttribute(p.tint, 3));
      const m = mesh(group, g, palette[key] || mats[key]);
      m.name = key;
      m.castShadow = ['limestone', 'basalt', 'bond', 'paint'].includes(key);
    }
    groundGroup(group, 0, 0, [
      mats.shadow, mats.lampPool, mats.walk, mats.pavers, mats.bronze, mats.porcelain, palette.parquet,
    ]);
    scene.add(group);
    return group;
  }
}
