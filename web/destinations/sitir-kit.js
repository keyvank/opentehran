import * as T from '../vendor/three.module.min.js';
import { graphic, lambert, mats, mesh } from '../scenery.js';
import { Plaza } from '../plaza.js';
import { groundGroup, height } from '../terrain.js';
import { atlas, atlasRows, setts, tiles } from './sitir-art.js';

export const black = 0x212433, milk = 0xffedc9, brass = 0xe7a447, steel = 0xbfcbd0;
export const timber = 0x8e4829, red = 0xe03837, green = 0x328c54, both = [-1, 1];
export const deck = 0.166;

export function finishes() {
  const dial = { value: 0 };
  const paint = lambert(0xffffff, null, { vertexColors: true });
  const people = paint.clone();
  // One crowd draw per pocket, including the musicians' hands. Each bend
  // carries its own local amplitude, phase and tempo in the vertex stream.
  people.onBeforeCompile = shader => {
    shader.uniforms.streetTime = dial;
    shader.vertexShader = 'uniform float streetTime;\nattribute vec4 motion;\n' +
      shader.vertexShader.replace('#include <begin_vertex>', `
        #include <begin_vertex>
        float beat = streetTime * motion.w + motion.z;
        transformed.xz += motion.xy * sin(beat);
        transformed.y += length(motion.xy) * cos(beat) * 0.54;
      `);
  };
  const mist = graphic(64, 64, c => {
    const g = c.createRadialGradient(32, 32, 1, 32, 32, 32);
    g.addColorStop(0, '#fff'); g.addColorStop(0.52, '#fff6'); g.addColorStop(1, '#fff0');
    c.fillStyle = g; c.fillRect(0, 0, 64, 64);
  });
  return {
    paint, people, dial, stones: lambert(0xece7df, setts()),
    print: new T.MeshBasicMaterial({ map: atlas(), side: T.DoubleSide }),
    bulb: new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide }),
    steam: new T.PointsMaterial({ size: 0.48, map: mist, depthWrite: false, transparent: true,
      opacity: 0.26, color: 0xfff6e2 }),
    halo: new T.PointsMaterial({ size: 0.88, map: mist, depthWrite: false, transparent: true,
      blending: T.AdditiveBlending, vertexColors: true }),
  };
}

export function lighting(m, sky) {
  const night = sky === 'night', dusk = sky === 'sunset';
  m.halo.visible = night || dusk;
  m.halo.opacity = night ? 0.68 : 0.33;
  for (const mat of [m.paint, m.people]) {
    mat.color.setRGB(...(night ? [2.4, 1.47, 1.03] : dusk ? [1.32, 1.2, 1.08] : [1, 1, 1]));
    mat.emissive.setHex(night ? 0x251407 : dusk ? 0x190b03 : 0);
  }
}

const rgb = new Map();
function pigment(key) {
  if (!rgb.has(key)) rgb.set(key, new T.Color(key));
  return rgb.get(key);
}

// Coordinates in metres, +z out of the service hatch. Keep the two curbs and
// all of their small props together in material batches, even when rotated.
export class Market extends Plaza {
  constructor() {
    super({});
    this.lights = [];
    this.colours = [];
    this.kettles = [];
    this.at(0, 0, 0, 0);
  }
  at(x, z, angle, base = deck) {
    this.frame = { x, z, angle, c: Math.cos(angle), s: Math.sin(angle), base };
  }
  point([a, h, b]) {
    const { x, z, c, s, base } = this.frame;
    return [x + a * c + b * s, h + base, z + b * c - a * s];
  }
  turn(a, b, angle, draw, lift = 0) {
    const saved = this.frame;
    const [x, y, z] = this.point([a, lift, b]);
    this.at(x, z, saved.angle + angle, y);
    draw();
    this.frame = saved;
  }
  quad(key, a, b, c, d, ...uv) {
    const tinted = typeof key === 'number';
    const part = tinted ? (this.layer || 'paint') : key;
    super.quad(part, this.point(a), this.point(b), this.point(c), this.point(d), ...uv);
    if (!tinted) return;
    const buf = this.parts[part], tint = (buf.tint ??= []), { r, g, b: blue } = pigment(key);
    for (let i = 0; i < 4; i++) tint.push(r, g, blue);
    if (part === 'people') {
      const m = (buf.motion ??= []);
      for (const p of [a, b, c, d]) {
        const w = Math.max(0, Math.min(1, p[1] - 0.47));
        m.push(w * this.dx, w * this.dz, this.phase, this.tempo);
      }
    }
  }
  disc(key, x, z, y, r, depth, h, n = 8) {
    this.lathe(key, x, z, y, [[r, 0], [r, h], [0, h]], n, depth / r);
  }
  // Shorter profiles than the full garden sculptures for handheld objects.
  bead(key, x, y, z, r, h = r, d = r, n = 6) {
    this.lathe(key, x, z, y, [[0, -h], [r, -h * 0.32], [r, h * 0.32], [0, h]], n, d / r);
  }
  tile(id, a, b, c, d) {
    this.quad('print', a, b, c, d);
    const i = tiles.indexOf(id), u = (i % 4) / 4, v = 1 - Math.floor(i / 4) / atlasRows;
    const l = u + 0.001, r = u + 0.249, t = v - 0.002, h = v - 1 / atlasRows + 0.002;
    this.parts.print.uv.splice(-8, 8, l, h, r, h, r, t, l, t);
  }
  panel(id, x, y, z, w, h = w / 4) {
    const p = (a, b) => [x + w * a / 2, y + h * b / 2, z];
    this.tile(id, p(-1, -1), p(1, -1), p(1, 1), p(-1, 1));
  }
  lamp(colour, x, y, z, r, halo = false) {
    this.layer = 'bulb';
    this.lathe(colour, x, z, y, [[0, -r], [r, 0], [0, r]], 5);
    this.layer = null;
    if (!halo) return;
    const [a, h, b] = this.point([x, y, z]);
    this.lights.push(a, height(a, b) + h, b);
    const c = pigment(colour);
    this.colours.push(c.r, c.g, c.b);
  }
  steam(x, y, z) {
    const [a, h, b] = this.point([x, y, z]);
    this.kettles.push([a, height(a, b) + h, b]);
  }
  finish(parent, materials) {
    const group = new T.Group();
    parent.add(group);
    for (const [k, p] of Object.entries(this.parts)) {
      const g = new T.BufferGeometry();
      g.setIndex(p.idx);
      for (const [name, data, size] of [
        ['position', p.pos, 3], ['uv', p.uv, 2], ['color', p.tint, 3], ['motion', p.motion, 4],
      ]) if (data) g.setAttribute(name, new T.Float32BufferAttribute(data, size));
      const m = mesh(group, g, materials[k] || mats[k]);
      m.name = `Si Tir · ${k}`;
      m.castShadow = k === 'paint';
    }
    groundGroup(group, 0, 0, [materials.stones, mats.lampPool, mats.shadow]);
    if (this.lights.length) {
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(this.lights, 3));
      g.setAttribute('color', new T.Float32BufferAttribute(this.colours, 3));
      group.add(new T.Points(g, materials.halo));
    }
    return group;
  }
}

export function vapour(group, material, kettles) {
  if (!kettles.length) return;
  const g = new T.BufferGeometry(), p = new T.BufferAttribute(new Float32Array(kettles.length * 18), 3);
  g.setAttribute('position', p);
  const clouds = new T.Points(g, material);
  clouds.frustumCulled = false;
  group.add(clouds);
  return t => {
    let i = 0;
    for (const [x, y, z] of kettles) for (let j = 0; j < 6; j++) {
      const f = (t * 0.46 + i / 6 + x) % 1;
      p.setXYZ(i++, x + f * (0.18 + 0.12 * Math.sin(t * 3 + j)), y + f * 0.87,
        z + f * 0.19 * Math.cos(j * 8 + t * 1.8));
    }
    p.needsUpdate = true;
  };
}
