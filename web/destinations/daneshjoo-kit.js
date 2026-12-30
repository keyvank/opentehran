import * as T from '../vendor/three.module.min.js';
import { graphic, lambert, mats, mesh } from '../scenery.js';
import { Plaza } from '../plaza.js';
import { groundGroup, height } from '../terrain.js';
import { prints, sheets } from './daneshjoo-art.js';

export const brass = 0xe9a848, cream = 0xffe6be, ink = 0x182338, turquoise = 0x158e96,
  wood = 0x7f3b26, wine = 0x981c3d, saffron = 0xf6af30, both = [-1, 1];

export function palette() {
  const spot = graphic(64, 64, c => {
    const fill = c.createRadialGradient(32, 32, 0, 32, 32, 32);
    fill.addColorStop(0, '#fff');
    fill.addColorStop(0.25, '#fff6');
    fill.addColorStop(1, '#fff0');
    c.fillStyle = fill;
    c.fillRect(0, 0, 64, 64);
  });
  const print = prints();
  return {
    paint: lambert(0xffffff, null, { vertexColors: true }),
    print: lambert(0xffffff, print, { emissive: 0xffffff, emissiveMap: print }),
    glow: new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide }),
    halos: new T.PointsMaterial({ size: 1.15, map: spot, vertexColors: true,
      transparent: true, depthWrite: false, blending: T.AdditiveBlending }),
    droplets: new T.PointsMaterial({ color: 0xe7fcff, size: 0.083, map: spot,
      transparent: true, depthWrite: false, blending: T.AdditiveBlending }),
    water: lambert(0xffffff, graphic(256, 256, c => {
      c.fillStyle = '#187a91';
      c.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 250; i++) {
        c.fillStyle = ['#d4f7ff74', '#296aa879', '#79fff18c'][i % 3];
        c.fillRect((i * 73) % 252, (i * 97) % 256, 3 + i % 21, 1 + i % 3);
      }
    })),
    stones: lambert(0xf6e2ca, mats.walk.map),
  };
}
export function light(m, sky) {
  const night = sky === 'night', dusk = sky === 'sunset';
  m.halos.visible = night || dusk;
  m.halos.opacity = night ? 0.84 : 0.4;
  m.print.emissiveIntensity = night ? 0.76 : dusk ? 0.46 : 0.21;
  m.paint.color.setRGB(...(night ? [2.4, 1.75, 1.25] : dusk ? [1.32, 1.2, 1.13] : [1, 1, 1]));
  m.paint.emissive.setHex(night ? 0x20140b : dusk ? 0x0f0803 : 0);
  m.water.emissive.setHex(night ? 0x066983 : dusk ? 0x074858 : 0x00242c);
}

const colors = new Map();
function rgb(color) {
  if (!colors.has(color)) colors.set(color, new T.Color(color));
  return colors.get(color);
}

// Build in temporary stage axes; +Z is the audience. A level prop cancels
// the vertex lift in groundGroup, while paths and contact shadows drape.
export class Park extends Plaza {
  constructor() {
    super({});
    this.frame = { x: 0, z: 0, angle: 0, c: 1, s: 0 };
    this.halos = [];
    this.tint = [];
  }
  at(x, z, angle, draw, level = false) {
    const f = this.frame;
    const a = f.x + f.c * x + f.s * z, b = f.z + f.c * z - f.s * x;
    angle += f.angle;
    this.frame = { x: a, z: b, angle, c: Math.cos(angle), s: Math.sin(angle),
      base: level ? height(a, b) : f.base };
    draw();
    this.frame = f;
  }
  point([u, y, v]) {
    const f = this.frame, x = f.x + u * f.c + v * f.s, z = f.z - u * f.s + v * f.c;
    return [x, f.base === undefined ? y : y + f.base - height(x, z), z];
  }
  quad(key, a, b, c, d, ...uv) {
    const layer = typeof key === 'number' ? (this.glowing ? 'glow' : 'paint') : key;
    super.quad(layer, this.point(a), this.point(b), this.point(c), this.point(d), ...uv);
    if (typeof key === 'number') {
      const tint = (this.parts[layer].tint ??= []), col = rgb(key);
      for (let i = 0; i < 4; i++) tint.push(col.r, col.g, col.b);
    }
  }
  bulb(key, x, y, z, r, halo = false) {
    this.glowing = true;
    this.lathe(key, x, z, y, [[0, -r], [r, 0], [0, r]], 5);
    this.glowing = false;
    if (halo) {
      const [a, h, b] = this.point([x, y, z]);
      this.halos.push(a, h + height(a, b), b);
      const col = rgb(key);
      this.tint.push(col.r, col.g, col.b);
    }
  }
  bead(key, x, y, z, r, h = r, d = r, n = 7) {
    this.lathe(key, x, z, y, [[0, -h], [r, -0.43*h], [r, 0.37*h], [0, h]], n, d/r);
  }
  print(id, a, b, c, d) {
    this.quad('print', a, b, c, d);
    const [x, y, w, h] = sheets[id];
    const l = (x + 2)/2048, r = (x + w - 2)/2048, t = 1 - (y + 2)/1024, v = 1 - (y + h - 2)/1024;
    this.parts.print.uv.splice(-8, 8, l, v, r, v, r, t, l, t);
  }
  panel(id, x, y, z, w, h) {
    const p = (i, j) => [x + i * w/2, y + j * h/2, z];
    this.print(id, p(-1,-1), p(1,-1), p(1,1), p(-1,1));
  }
  finish(parent, materials, local = false) {
    const group = new T.Group();
    parent.add(group);
    for (const [k, p] of Object.entries(this.parts)) {
      const g = new T.BufferGeometry();
      g.setIndex(p.idx);
      g.setAttribute('position', new T.Float32BufferAttribute(p.pos, 3));
      g.setAttribute('uv', new T.Float32BufferAttribute(p.uv, 2));
      if (p.tint) g.setAttribute('color', new T.Float32BufferAttribute(p.tint, 3));
      if (local) g.computeVertexNormals();
      const m = mesh(group, g, materials[k] || mats[k]);
      m.name = `Daneshjoo · ${k}`;
      m.castShadow = k === 'paint' || k === 'bond';
    }
    if (!local) groundGroup(group, 0, 0, [materials.stones, mats.lampPool, mats.walk, mats.shadow]);
    if (this.trees) group.userData.trees = this.trees;
    if (this.halos.length) {
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(this.halos, 3));
      g.setAttribute('color', new T.Float32BufferAttribute(this.tint, 3));
      group.add(new T.Points(g, materials.halos));
    }
    return group;
  }
}
