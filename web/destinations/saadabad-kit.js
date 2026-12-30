import * as T from '../vendor/three.module.min.js';
import { Plaza } from '../plaza.js';
import { mesh } from '../scenery.js';
import { groundGroup, height } from '../terrain.js';
import { frame } from './saadabad-plan.js';

const draped = new Set(['walk', 'pavers', 'porcelain', 'grass', 'shadow', 'lampPool', 'rug', 'poolTile']);
const colours = new Map();
export const brass = 0xc49953, ink = 0x273333, pearl = 0xefe3c9, wood = 0x6a3523;
export const both = [-1, 1];
export const street = frame(0, 0);

// Keep stonework horizontal at a surveyed doorway, while paving follows the
// terrain's exact diagonals and standing objects use their own ground level.
export class Court extends Plaza {
  constructor() {
    super({});
    this.at(street);
  }
  at(f, datum = null) {
    this.f = f;
    this.datum = datum;
  }
  level(x, z) {
    return height(...this.f.world(x, z));
  }
  turn(x, z, angle, draw) {
    const f = this.f, y = this.datum;
    this.f = frame(...f.world(x, z), f.angle + angle);
    draw();
    this.at(f, y);
  }
  quad(key, a, b, c, d, ...uv) {
    const tint = typeof key === 'number', k = tint ? 'pigment' : key;
    const flat = draped.has(k);
    const lift = ([u, y, v]) => {
      const [x, z] = this.f.world(u, v);
      return [x, flat ? y : y + (this.datum ?? height(x, z)), z];
    };
    super.quad(k, lift(a), lift(b), lift(c), lift(d), ...uv);
    if (tint) {
      if (!colours.has(key)) colours.set(key, new T.Color(key));
      const { r, g, b } = colours.get(key);
      const out = this.parts.pigment.tint ??= [];
      for (let i = 0; i < 4; i++) out.push(r, g, b);
    }
  }
  disc(k, x, z, y, r, d, h, n = 16) {
    this.lathe(k, x, z, y, [[r, 0], [r, h], [0, h]], n, d / r);
  }
  // UV density of long ashlar walls should be independent of block length.
  block(k, x, z, w, d, bottom, top, rep = 4) {
    this.floor(k, x, z, w, d, top, rep);
    for (const s of both) {
      const u = x + s * w / 2, v = z + s * d / 2;
      this.wall(k, [x - w / 2, v], [x + w / 2, v], bottom, top - bottom, w / rep, (top - bottom) / rep);
      this.wall(k, [u, z - d / 2], [u, z + d / 2], bottom, top - bottom, d / rep, (top - bottom) / rep);
    }
  }
  card(key, id, x, y, z, w, h) {
    const nx = key === 'label' ? 2 : 4, ny = key === 'label' ? 4 : 3;
    this.wall(key, [x - w / 2, z], [x + w / 2, z], y, h);
    const u = id % nx / nx, v = 1 - (Math.floor(id / nx) + 1) / ny;
    const l = u + 0.002, r = u + 1 / nx - 0.002, t = v + 1 / ny - 0.003, b = v + 0.003;
    this.parts[key].uv.splice(-8, 8, l, b, r, b, r, t, l, t);
  }
  painting(id, x, y, z, w, h = w * 1.25) {
    this.box(wood, x, y - 0.09, z, w + 0.18, h + 0.18, 0.11);
    this.box(brass, x, y - 0.062, z + 0.048, w + 0.124, h + 0.124, 0.083);
    this.card('picture', id, x, y, z + 0.093, w, h);
    this.box(brass, x, y - 0.26, z, w * 0.29, 0.102, 0.08);
    this.box(ink, x, y + h + 0.26, z + 0.16, w * 0.61, 0.071, 0.33);
    this.floor('light', x, z + 0.25, w * 0.59, 0.1, y + h + 0.255);
  }
  finish(parent, palette) {
    const floor = new T.Group(), materials = [];
    for (const [key, { pos, uv, idx, tint }] of Object.entries(this.parts)) {
      const g = new T.BufferGeometry(), material = palette.get(key), ground = draped.has(key);
      g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
      g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
      if (tint) g.setAttribute('color', new T.Float32BufferAttribute(tint, 3));
      g.setIndex(idx);
      if (ground) materials.push(material);
      else g.computeVertexNormals();
      const m = mesh(ground ? floor : parent, g, material);
      m.name = 'Saadabad · ' + key;
      m.castShadow = key === 'pigment' || key === 'jade' || key === 'marble';
      if (key === 'spray') parent.userData.flow = true;
    }
    groundGroup(floor, 0, 0, materials);
    parent.add(floor);
    if (this.trees) parent.userData.trees = this.trees;
  }
}

// Shallow hipped roofs, with individually folded standing seams to catch sun.
export function roof(b, x, z, w, d, y, rise, colour, trim) {
  const u = w / 2, v = d / 2, a = Math.max(0.06, u - v), r = Math.max(0.06, v - u);
  b.box(trim, x, y - 0.17, z, w, 0.17, d);
  b.floor(trim, x, z, w, d, y - 0.17);
  for (const s of both) {
    b.quad(colour, [x - u, y, z + s * v], [x + u, y, z + s * v],
      [x + a, y + rise, z + s * r], [x - a, y + rise, z + s * r]);
    b.quad(colour, [x + s * u, y, z - v], [x + s * u, y, z + v],
      [x + s * a, y + rise, z + r], [x + s * a, y + rise, z - r]);
    for (const t of both) b.rod(trim, [x + s * u, y, z + t * v],
      [x + s * a, y + rise, z + t * r], 0.061, 0.061, 5);
    for (let i = 0.74 - u; i < u; i += 0.74) {
      const k = Math.min(1, (u - Math.abs(i)) / (u - a));
      b.rod(trim, [x + i, y, z + s * v], [x + i, y + rise * k, z + s * (v + (r - v) * k)],
        0.024, 0.024, 4);
    }
  }
  b.box(trim, x, y + rise - 0.05, z, 2 * a + 0.11, 0.14, 2 * r + 0.11);
}
