import * as T from '../vendor/three.module.min.js';
import { Plaza } from '../plaza.js';
import { height } from '../terrain.js';
import { mesh, mats } from '../scenery.js';
import { tiles } from './golestan-tiles.js';

export const sides = [-1, 1], turn = Math.PI / 2;
const colours = Object.fromEntries(Object.entries({
  sand: 0xe7be86, stone: 0xd7c6a9, cream: 0xffefd2, shadowStone: 0x9f8465,
  ochre: 0xbb7948, gold: 0xe3aa42, walnut: 0x6a3924, cedar: 0x402324,
  black: 0x211c23, iron: 0x303036, dark: 0x172b37, ruby: 0x912a32,
  sea: 0x17a8ad, pine: 0x155346, leaf: 0x367535, sage: 0x7d9d41,
  rose: 0xe93467, honey: 0xffbe35, white: 0xfff9ed, indigo: 0x153768,
  silver: 0xc6d8dd, steel: 0x778893, roof: 0x443738,
}).map(([name, value]) => [name, new T.Color(value)]));

// Keep a single batch even when drawing the four different faces of a tower.
// Architectural datums are level. Garden props use the local terrain instead.
export class Court extends Plaza {
  constructor() {
    super({});
    this.frame = { x: 0, z: 0, c: 1, s: 0 };
  }
  at(x, z, angle, draw, datum = this.frame.datum) {
    const f = this.frame, c = Math.cos(angle), s = Math.sin(angle);
    this.frame = {
      x: f.x + f.c * x - f.s * z, z: f.z + f.s * x + f.c * z,
      c: f.c * c - f.s * s, s: f.s * c + f.c * s, datum,
    };
    draw();
    this.frame = f;
  }
  point([x, y, z]) {
    const f = this.frame, u = f.x + f.c * x - f.s * z, v = f.z + f.c * z + f.s * x;
    return [u, y + (f.datum ?? height(u, v)), v];
  }
  quad(key, a, b, c, d, u, v, offset, uv) {
    const tint = colours[key], tile = tiles[key], k = tint ? 'detail' : tile ? 'enamel' : key;
    super.quad(k, this.point(a), this.point(b), this.point(c), this.point(d), u, v, offset);
    const part = this.parts[k];
    if (tint) {
      const rgb = (part.tint ??= []);
      for (let i = 0; i < 4; i++) rgb.push(tint.r, tint.g, tint.b);
    }
    if (tile || uv) {
      const j = part.uv.length - 8;
      for (let i = 0; i < 8; i += 2) {
        const x = uv ? uv[i] : part.uv[j + i], y = uv ? uv[i + 1] : part.uv[j + i + 1];
        part.uv[j + i] = tile ? (tile[0] + 1 + x * (tile[2] - 2)) / 1536 : x;
        part.uv[j + i + 1] = tile ? 1 - (tile[1] + 1 + (1 - y) * (tile[3] - 2)) / 1024 : y;
      }
    }
  }
  face(k, x, y, z, w, h, repeat = 0) {
    this.wall(k, [x - w / 2, z], [x + w / 2, z], y, h, repeat ? w / repeat : 1, repeat ? h / repeat : 1);
  }
  slab(k, x, y, z, w, h, d) {
    this.box(k, x, y, z, w, h, d);
    this.floor(k, x, z, w, d, y);
  }
  block(x, y, z, w, h, d, k = 'brickwork') {
    const rep = k === 'shaft' ? 2 : 2.45;
    this.floor(k, x, z, w, d, y + h, rep);
    for (const s of sides) {
      this.face(k, x, y, z + s * d / 2, w, h, rep);
      this.wall(k, [x + s * w / 2, z - d / 2], [x + s * w / 2, z + d / 2], y, h, d / rep, h / rep);
    }
  }
  sign(i, x, y, z, w) {
    this.box('gold', x, y - 0.05, z, w + 0.1, w / 4 + 0.1, 0.09);
    this.face('sign' + i, x, y, z + 0.05, w, w / 4);
  }
  // The field and spandrel have independent, continuous UVs. Recess each
  // arched panel behind a real voussoir band, including the curved soffit.
  arch(x, y, z, w, h, pane, rise = w * 0.46, trim = 'sand', band = 0.13, pointed = false) {
    const r = w / 2, spring = y + h - rise, n = w > 2.5 ? 14 : 8;
    const back = z - 0.16, top = y + h + band + 0.19;
    const contour = (i, expand, depth = 0) => {
      const t = (i / n - 0.5) * Math.PI, u = Math.sin(t);
      const v = pointed ? Math.sqrt(1 - Math.abs(u)) : Math.cos(t);
      return [x + u * (r + expand), spring + v * (rise + expand), z - depth];
    };
    const patch = (k, p, a, bottom, height) => {
      const uv = [];
      for (const [u, v] of p) uv.push(0.5 + (u - x) / (2 * a), (v - bottom) / height);
      this.quad(k, ...p, 1, 1, 0, uv);
    };
    for (let i = 0; i < n; i++) {
      const a = contour(i, 0), b = contour(i + 1, 0);
      const c = contour(i + 1, band), d = contour(i, band);
      const e = contour(i, 0, 0.16), f = contour(i + 1, 0, 0.16);
      this.quad(i % 2 && trim === 'sand' ? 'ochre' : trim, a, b, c, d);
      this.quad('shadowStone', a, e, f, b);
      patch('roses', [d, c, [c[0], top, z], [d[0], top, z]], r + band, spring, top - spring);
      if (pane) patch(pane, [[a[0], y, back], [b[0], y, back], f, e], r, y, h);
    }
    for (const s of sides)
      this.box(trim, x + s * (r + band / 2), y, z - 0.08, band, h - rise, 0.16);
    if (pane) this.box('stone', x, y - 0.09, z - 0.055, w + 2 * band + 0.11, 0.09, 0.28);
  }
  disc(k, x, z, y, a, b, h, n = 16) {
    this.lathe(k, x, z, y, [[a, 0], [a, h], [0, h]], n, b / a);
  }
  complete(group, finishes) {
    for (const [key, { pos, uv, idx, tint }] of Object.entries(this.parts)) {
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
      g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
      if (tint) g.setAttribute('color', new T.Float32BufferAttribute(tint, 3));
      g.setIndex(idx);
      g.computeVertexNormals();
      const m = mesh(group, g, finishes[key] || mats[key]);
      m.name = key;
      m.castShadow = key === 'brickwork' || key === 'shaft' || key === 'detail';
    }
  }
}
