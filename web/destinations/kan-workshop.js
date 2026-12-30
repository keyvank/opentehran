import * as T from '../vendor/three.module.min.js';
import { Plaza, tau } from '../plaza.js';
import { beam, plaque } from '../architecture.js';
import { graphic, lambert, mats } from '../scenery.js';
import { groundGroup, height } from '../terrain.js';
import { world } from './kan-plan.js';

const { cos, sin } = Math;
export const sides = [-1, 1];
export function random(seed) {
  let state = seed | 0;
  return () => {
    state = Math.imul(1664525, state) + 1013904223 | 0;
    return (state >>> 0) / 4294967296;
  };
}

// Only the woven fabric and current need new maps. Pigments, including the
// very small ones in the glass, fruit and awnings, share one vertex batch.
export function materials() {
  if (mats.kanPaint) return;
  mats.kanPaint = lambert(0xffffff, null, { vertexColors: true });
  mats.kanPlaster = lambert(0xe4b67f, mats.roof.map);
  mats.kanRug = lambert(0xffffff, graphic(256, 256, c => {
    c.fillStyle = '#9b292c';
    c.fillRect(0, 0, 256, 256);
    for (const [d, color, w] of [[4, '#371f25', 8], [11, '#f2be63', 3], [20, '#193d50', 11],
      [27, '#ffdaa3', 2], [33, '#5e2432', 4]]) {
      c.strokeStyle = color;
      c.lineWidth = w;
      c.strokeRect(d, d, 256 - d * 2, 256 - d * 2);
    }
    const diamond = (x, y, d, color) => {
      c.fillStyle = color;
      c.beginPath();
      c.moveTo(x, y - d); c.lineTo(x + d, y);
      c.lineTo(x, y + d); c.lineTo(x - d, y);
      c.fill();
    };
    for (let i = 0; i < 16; i++) {
      for (const d of [20, 236]) {
        diamond(i * 16, d, 4, '#ffdba4');
        diamond(d, i * 16, 4, '#ffdba4');
      }
    }
    for (const x of [65, 128, 191]) for (const y of [65, 128, 191]) {
      const odd = x % 2 !== y % 2;
      diamond(x, y, 29, '#ffd391');
      diamond(x, y, 25, odd ? '#197471' : '#162f44');
      diamond(x, y, 13, '#ffce80');
      diamond(x, y, 8, '#973f23');
    }
    c.fillStyle = '#37120b26';
    for (let y = 0; y < 256; y += 3) c.fillRect(0, y, 256, 1);
  }));
  mats.kanStream = lambert(0xffffff, graphic(256, 256, c => {
    const rand = random(102);
    const g = c.createLinearGradient(0, 0, 0, 256);
    for (const [y, color] of [[0, '#95bda1'], [0.2, '#4fa6ac'], [0.52, '#267884'],
      [0.8, '#42989a'], [1, '#95bda1']]) g.addColorStop(y, color);
    c.fillStyle = g;
    c.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 380; i++) {
      const x = rand() * 256, y = rand() * 256, l = rand() * 35 + 3;
      c.strokeStyle = i % 7 ? '#bde3cd4a' : '#e5ffffb2';
      c.lineWidth = 0.6 + rand() * 2;
      for (const u of [x, x - 256]) {
        c.beginPath(); c.moveTo(u, y);
        c.quadraticCurveTo(u + l * 0.5, y + 3, u + l, y - 2);
        c.stroke();
      }
    }
  }), { emissive: 0x082326 });
}

const pigments = new Map();
export class Paint extends Plaza {
  constructor() {
    super({});
    this.base = 0;
  }
  quad(key, a, b, c, d, ...uv) {
    const flat = typeof key === 'number';
    super.quad(flat ? 'kanPaint' : key, a, b, c, d, ...uv);
    const part = this.parts[flat ? 'kanPaint' : key];
    if (this.base)
      for (let i = part.pos.length - 11; i < part.pos.length; i += 3) part.pos[i] += this.base;
    if (!flat) return;
    if (!pigments.has(key)) pigments.set(key, new T.Color(key));
    const { r, g, b: blue } = pigments.get(key);
    const tint = part.tint ??= [];
    for (let i = 0; i < 4; i++) tint.push(r, g, blue);
  }
  disc(key, x, z, y, a, b, h, n = 16) {
    this.lathe(key, x, z, y, [[a, 0], [a, h], [0, h]], n, b / a);
  }
  bead(key, x, y, z, r, h = r, d = r) {
    // At fruit / rivet scale four kite-shaped faces suffice. Keep the
    // equatorial seam as the diagonal to make a proper octahedron.
    if (r < 0.13) {
      const n = [x, y + h, z], s = [x, y - h, z];
      const a = [x - r, y, z], c = [x + r, y, z], u = [x, y, z + d], v = [x, y, z - d];
      this.quad(key, a, n, u, s);
      this.quad(key, u, n, c, s);
      this.quad(key, c, n, v, s);
      this.quad(key, v, n, a, s);
      return;
    }
    this.lathe(key, x, z, y, [[0, -h], [r, -0.28 * h], [r * 0.92, h * 0.5], [0, h]],
      6, d / r);
  }
}

// Rigid pieces each have a level datum (a sloping restaurant may have
// several). Only paths, planted ground, pool surfaces and shadows are cut
// along terrain triangles. Grove instances need unrotated world offsets.
export class Yard extends Paint {
  constructor(q) {
    super();
    this.site = q;
    this.rand = random(q.x * 23 + q.z);
    this.ground = new Plaza({});
    this.root = new T.Group();
    this.root.position.set(q.x, 0, q.z);
    this.root.name = 'Kan · ' + (q.place?.[0] ?? q.id);
    this.body = new T.Group();
    this.body.position.y = height(q.x, q.z);
    this.body.rotation.y = -q.angle;
    this.root.add(this.body);
    this.motion = [];
  }
  rise(x, z) {
    return height(...world(this.site, x, z)) - this.body.position.y;
  }
  level(x = 0, z = 0) {
    this.base = this.rise(x, z);
  }
  tree(x, z, h, type = 'plane') {
    this.ground.tree(x, z, h, type, 0.1);
  }
  sign(x, y, z, w, bg = '#174a48', yaw = 0) {
    const [en, fa] = this.site.place;
    // Narrow bronze rim and a back, so trail signs also read as objects
    // when approached from the reverse side.
    const s = sin(yaw), c = cos(yaw);
    const end = d => [x + c * d - s * 0.065, y, z - s * d - c * 0.065];
    beam(this, 0xb3874c, end(-w / 2 - 0.065), end(w / 2 + 0.065), 0.11, w / 4 + 0.12);
    const face = plaque(this.body, x, this.base + y, z, w, w / 4, fa, en, bg, '#ffedca', yaw);
    face.geometry.addEventListener('dispose', () => {
      face.material.map.dispose();
      face.material.dispose();
    });
  }
  board(x, z, w, yaw = 0) {
    this.level(x, z);
    for (const s of sides) {
      const u = x + s * cos(yaw) * w * 0.36, v = z - s * sin(yaw) * w * 0.36;
      this.box(0x553826, u, -0.7, v, 0.15, 2.8, 0.15);
    }
    this.sign(x + sin(yaw) * 0.16, 1.65, z + cos(yaw) * 0.16, w, '#255142', yaw);
  }
  moving(batch, x, y, z, animate, daylight = false) {
    const group = new T.Group();
    batch.finish(group);
    group.position.set(x, y + this.base, z);
    this.body.add(group);
    this.motion.push((t, sky) => {
      group.visible = !daylight || sky !== 'night';
      if (group.visible) animate(group, t);
      return group.visible;
    });
  }
  complete() {
    const { x, z, c, s } = this.site;
    const skin = new T.Group();
    for (const { pos } of Object.values(this.ground.parts)) {
      for (let i = 0; i < pos.length; i += 3) {
        const u = pos[i], v = pos[i + 2];
        pos[i] = u * c - v * s;
        pos[i + 2] = v * c + u * s;
      }
    }
    for (const t of this.ground.trees || []) {
      const [u, v] = t;
      t[0] = u * c - v * s;
      t[1] = v * c + u * s;
    }
    this.ground.finish(skin);
    groundGroup(skin, x, z, skin.children.map(m => m.material));
    this.root.add(skin);
    this.finish(this.body);
    for (const m of this.body.children)
      if (m.material === mats.kanPaint || m.material === mats.kanPlaster || m.material === mats.bond)
        m.castShadow = true;
    return { group: this.root, motion: this.motion, flow: !!this.ground.parts.kanStream || !!this.parts.kanStream };
  }
}

export function planter(b, x, z, y = 0, r = 0.33) {
  b.lathe(0xbe5936, x, z, y, [[0.64 * r, -0.08], [r, 1.14 * r], [1.09 * r, 1.2 * r],
    [1.09 * r, 1.48 * r], [0, 1.48 * r]], 8);
  for (let i = 0; i < 9; i++) {
    const a = i * 2.4, u = x + 1.14 * r * cos(a), v = z + 1.14 * r * sin(a);
    const h = y + r * (2.1 + (i % 3) * 0.5);
    b.quad(i % 2 ? 0x577836 : 0x32603c, [x, y + r, z], [u, h, v],
      [u + r * sin(a) * 0.47, h - 0.07, v - r * cos(a) * 0.47], [x, y + r * 2.2, z]);
    b.bead(i % 3 ? 0xe34954 : 0xffc494, u, h, v, r * 0.22);
  }
}

export function lantern(b, x, y, z, drop = 0.34) {
  b.rod(0x372520, [x, y, z], [x, y - drop, z], 0.019, 0.019, 4);
  b.lathe(0x4c3021, x, z, y - drop, [[0, 0], [0.225, -0.14], [0.17, -0.17]], 6);
  b.lathe('goldLight', x, z, y - drop, [[0.162, -0.15], [0.127, -0.46], [0, -0.54]], 6);
  b.bead(0xb77b38, x, y - drop - 0.46, z, 0.154, 0.08);
  b.ground.floor('lampPool', x, z, 6, 6, 0.181);
}

export function festoon(b, x, z, w, h, flags = false) {
  const p = i => [x + w * (i / 18 - 0.5), h - 0.68 * sin(i * Math.PI / 18), z];
  for (let i = 0; i < 18; i++) {
    const [u, y, v] = p(i + 0.5);
    beam(b, 0x382a22, p(i), p(i + 1), 0.022);
    if (flags) b.quad([0x178473, 0xe5af55, 0xb54136][i % 3], p(i + 0.11), p(i + 0.89),
      [u + 0.02, y - 0.49, v + 0.09], [u - 0.02, y - 0.49, v + 0.09]);
    else b.bead('goldLight', u, y - 0.08, v, 0.053, 0.085);
  }
}

export function pool(b, x, z, w, d) {
  b.ground.floor('poolTile', x, z, w, d, 0.2, 2.4);
  b.ground.floor('kanStream', x, z, w - 0.52, d - 0.52, 0.215, 4.5);
  b.level();
  for (const s of sides) {
    for (const [u, v, dx, dz] of [[x + s * w / 2, z, 0, d], [x, z + s * d / 2, w, 0]]) {
      const p = t => [u + dx * t, 0.15 + b.rise(u + dx * t, v + dz * t), v + dz * t];
      const n = Math.ceil((dx + dz) / 2);
      for (let i = 0; i < n; i++)
        beam(b, 0xe9d5af, p(i / n - 0.5), p((i + 1) / n - 0.5), 0.36, 0.34);
    }
  }
}

// Hip roofs with folded ribs, a cap and the exposed ends of the rafters.
export function hip(b, x, z, w, d, y, h, roof = 0x84615a) {
  const ridge = w * 0.31;
  for (const s of sides) {
    const a = [x - w / 2, y, z + s * d / 2], c = [x + w / 2, y, z + s * d / 2];
    b.quad(roof, a, c, [x + ridge, y + h, z], [x - ridge, y + h, z]);
    const end = x + s * w / 2;
    b.quad(roof, [end, y, z - d / 2], [end, y, z + d / 2], [x + s * ridge, y + h, z],
      [x + s * ridge, y + h, z]);
    beam(b, 0x5c3324, a, c, 0.16, 0.28);
    for (const j of sides) beam(b, 0xc28b60, [end, y, z + j * d / 2], [x + s * ridge, y + h, z], 0.13);
    for (let u = -w / 2 + 0.35; u < w / 2; u += 0.56) {
      const f = Math.min(1, (w / 2 - Math.abs(u)) / (w / 2 - ridge));
      const v = z + s * d / 2;
      beam(b, 0x533932, [x + u, y + 0.02, v], [x + u, y + h * f + 0.02, v - s * d / 2 * f], 0.029);
      b.box(0x7d492f, x + u, y - 0.2, v, 0.13, 0.15, 0.42);
    }
  }
  b.box(0x633b33, x, y + h - 0.05, z, ridge * 2 + 0.3, 0.18, 0.23);
}
