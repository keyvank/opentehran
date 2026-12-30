import * as T from '../vendor/three.module.min.js';
import { graphic, lambert, mats, mesh } from '../scenery.js';
import { Plaza, tau } from '../plaza.js';
import { height } from '../terrain.js';
import { X, Z } from './dinosaurs-plan.js';

const { cos, sin } = Math;
export const both = [-1, 1];
export const level = (x, z) => height(X + x, Z + z);
export const local = ([x, z, , , a], u, v) =>
  [x + cos(a) * u + sin(a) * v, z - sin(a) * u + cos(a) * v];

const labels = {
  gate: ['پارک ژوراسیک تهران', 'TEHRAN  ·  JURASSIC PARK'],
  ticket: ['بلیت', 'TICKETS'],
  drinks: ['بستنی و آبمیوه', 'ICE CREAM  ·  JUICE'],
  walk: ['مسیر دایناسورها', 'DINOSAUR WALK'],
  bugs: ['اسپایدر پارک', 'SPIDER PARK'],
  rex: ['تیرانوسور  ·  گوشت‌خوار', 'Tyrannosaurus rex   /   Carnivore'],
  giant: ['براکیوسور  ·  گیاه‌خوار', 'Brachiosaurus   /   Herbivore'],
  young: ['بچهٔ براکیوسور', 'Young sauropod   /   Herbivore'],
  horns: ['تریسراتوپس  ·  سه شاخ', 'Triceratops   /   Herbivore'],
  plates: ['استگوسور  ·  گیاه‌خوار', 'Stegosaurus   /   Herbivore'],
  nest: ['از تخم تا تولد', 'Watch the egg hatch'],
  dig: ['کاوش فسیل', 'FOSSIL DIG   /   Count the ribs'],
  web: ['عنکبوت  ·  هشت پا', 'Orb weaver   /   Arachnid'],
  mantis: ['آخوندک  ·  شکارچی', 'Praying mantis   /   Insect'],
  beetle: ['کفشدوزک هفت‌نقطه‌ای', 'Seven-spot ladybird   /   Insect'],
  wings: ['پروانه  ·  گرده‌افشان', 'Butterfly   /   Pollinator'],
  bee: ['زنبور عسل', 'Honey bee   /   Pollinator'],
};
const keys = Object.keys(labels);
const rows = Math.ceil(keys.length / 2);

function fieldCards() {
  return graphic(1024, 144 * rows, c => {
    keys.forEach((key, i) => {
      c.save();
      c.translate(i % 2 * 512, Math.floor(i / 2) * 144);
      c.fillStyle = i < 5 ? '#184039' : i < 12 ? '#652f28' : '#173858';
      c.fillRect(0, 0, 512, 144);
      c.fillStyle = '#eeb35b';
      c.fillRect(6, 6, 500, 4);
      c.fillRect(6, 134, 500, 4);
      c.textBaseline = 'middle';
      c.textAlign = 'center';
      c.direction = 'rtl';
      c.font = 'bold 53px Vazir, sans-serif';
      c.fillStyle = '#fff7de';
      c.fillText(labels[key][0], 256, 52, 476);
      c.direction = 'ltr';
      c.font = 'bold 31px Inter, sans-serif';
      c.fillStyle = '#ffdb92';
      c.fillText(labels[key][1], 256, 107, 476);
      c.restore();
    });
  });
}

// A small repeating relief for the painted rubber casts. Vertex colours
// supply the animal's bands, countershading and patches over these scales.
function scales() {
  return graphic(256, 256, c => {
    c.fillStyle = '#c9c3bc';
    c.fillRect(0, 0, 256, 256);
    for (let j = -1; j <= 32; j++) for (let i = -1; i <= 32; i++) {
      const t = (i & 31) * 9.1 + (j & 31) * 1.7;
      const x = 8 * i + 4 * (j & 1), y = j * 8 + sin(t);
      for (let k = 0; k < 2; k++) {
        c.fillStyle = k ? '#ffffff' : '#9d9792';
        c.globalAlpha = k ? 0.85 + 0.15 * sin(18 * t) : 0.55;
        c.beginPath();
        c.ellipse(x, y - k, 4.1 + 0.45 * cos(t), 4, sin(t), 0, tau);
        c.fill();
      }
    }
    c.globalAlpha = 1;
    c.fillStyle = '#fff';
    c.fillRect(0, 0, 8, 8);
  });
}

export function palette() {
  return {
    cast: lambert(0xffffff, scales(), { vertexColors: true }),
    stone: lambert(0xb19f91, mats.curb.map),
    signs: new T.MeshBasicMaterial({ map: fieldCards() }),
    light: mats.light,
  };
}

export function frame(parent, x = 0, y = 0, z = 0, yaw = 0, scale = 1) {
  const g = new T.Group();
  g.position.set(x, y, z);
  g.scale.setScalar(scale);
  g.rotation.y = yaw;
  parent.add(g);
  return g;
}

// Cubic interpolation through anatomical sections. End sections taper to a
// point. Use a straight interpolation of radii near zero to avoid inversions.
function sections(profile, steps) {
  const p = profile.map(([x, y, z, r, w = r]) => [x, y, z, r, w]);
  if (steps === 1) return p;
  const result = [];
  for (let i = 0; i < p.length - 1; i++) {
    const b = p[i], c = p[i + 1], a = p[i - 1] || b, d = p[i + 2] || c;
    for (let j = 0; j < steps; j++) {
      const t = j / steps, q = 1 - t;
      result.push(b.map((v, k) => {
        if (k > 2 && Math.min(v, c[k]) < 0.09) return v * q + c[k] * t;
        return v * q * q * (1 + 2 * t) + c[k] * t * t * (1 + 2 * q)
          + 0.5 * q * t * (q * (c[k] - a[k]) - t * (d[k] - v));
      }));
    }
  }
  result.push(p.at(-1));
  return result;
}

const part = () => ({ pos: [], idx: [], uv: [], tint: [] });
export class Cast extends Plaza {
  constructor() {
    super({});
  }
  // Bake multiples into one rigid piece; only actual pivots need scene nodes.
  at(x, y, z, angle, draw) {
    const start = {};
    for (const [k,p] of Object.entries(this.parts)) start[k] = p.pos.length;
    draw();
    const c = cos(angle), s = sin(angle);
    for (const [key, {pos}] of Object.entries(this.parts)) {
      for (let i = start[key] || 0; i < pos.length; i += 3) {
        const u = pos[i], v = pos[i + 2];
        pos[i] = x + c * u + s * v;
        pos[i + 1] += y;
        pos[i + 2] = z + c * v - s * u;
      }
    }
  }
  sign(key, x, y, z, w) {
    const i = keys.indexOf(key), u = (i % 2) * 0.5, v = 1 - (1 + Math.floor(i / 2)) / rows;
    this.wall('signs', [x - w / 2,z], [x + w / 2,z], y - w * 0.14, w * 0.28);
    const uv = this.parts.signs.uv;
    for (let j = uv.length - 8; j < uv.length; j += 2) {
      uv[j] = u + 0.003 + uv[j] * 0.494;
      uv[j + 1] = v + (0.02 + uv[j + 1] * 0.96) / rows;
    }
  }
  // Ellipses normal to a curved spine. The dorsal vector stays on the
  // sagittal plane as the spine turns up into a long neck or down a shin.
  shape(paint, profile, n = 10, steps = 2) {
    const p = sections(profile, steps), g = this.parts.cast ??= part();
    const skin = Array.isArray(paint);
    const base = new T.Color(skin ? paint[0] : paint);
    const dark = skin && new T.Color(paint[1]), belly = skin && new T.Color(paint[2]);
    const color = new T.Color(), tangent = new T.Vector3(), up = new T.Vector3(), side = new T.Vector3();
    const repeats = skin ? Math.ceil(5 * Math.max(...p.map(v => v[3]))) : 0;
    const stride = skin ? n + 1 : n;
    let length = 0;
    for (let j = 0; j < p.length; j++) {
      const prev = p[j - 1] || p[j], next = p[j + 1] || p[j];
      const [x, y, z, h, w] = p[j];
      length += Math.hypot(x - prev[0], y - prev[1], z - prev[2]);
      tangent.set(next[0]-prev[0], next[1]-prev[1], next[2]-prev[2]).normalize();
      if (Math.abs(tangent.z) > 0.999) up.set(0, 1, 0);
      else up.set(-tangent.y, tangent.x, 0).normalize();
      side.crossVectors(tangent, up).normalize();
      const start = g.pos.length / 3;
      for (let k = 0; k < stride; k++) {
        const a = k * tau / n - Math.PI, c = cos(a), s = sin(a);
        const u = c * Math.max(0.0001, h), v = s * Math.max(0.0001, w);
        g.pos.push(x + u * up.x + v * side.x, y + u * up.y + v * side.y, z + v * side.z);
        if (skin) {
          const band = sin(5.2 * length + 1.8 * sin(1.7 * length) + 2.8 * c + 0.4 * s);
          color.copy(base).lerp(dark, Math.max(0, 0.37 * c + 0.54 * band + 0.05))
            .lerp(belly, Math.min(1, Math.max(0, -c * 1.8 - 0.58)))
            .multiplyScalar(1 + 0.095 * cos(length * 23 + 13 * s));
          g.uv.push(length * 0.92, k * repeats / n);
        } else {
          color.copy(base);
          g.uv.push(0.015, 0.015);
        }
        g.tint.push(color.r, color.g, color.b);
        if (j && k < n) {
          const a0 = start + k, b = start + (k + 1) % stride;
          g.idx.push(a0 - stride, b - stride, b, a0 - stride, b, a0);
        }
      }
    }
  }
  oval(color, x, y, z, r, h = r, d = r, n = 8) {
    const p = [], count = Math.ceil(n / 2);
    for (let j = 0; j <= count; j++) {
      const t = j * Math.PI / count;
      p.push([x - r * cos(t), y, z, h * sin(t), d * sin(t)]);
    }
    this.shape(color, p, n, 1);
  }
  rock(x, y, z, w, h, d, seed = x + z) {
    const point = (i, j) => {
      const t = tau * (i % 7) / 7, a = t + seed + j * 0.23;
      const r = [0.63, 1, 0.82, 0.43, 0][j] * (1 + 0.21 * sin(3 * t + seed + j));
      return [x + w * (r * cos(a) + 0.06 * j), y + h * ([-1,-0.36,0.44,0.89,1][j]
        + 0.16 * sin(2 * t + seed) * r), z + d * r * sin(a)];
    };
    for (let i = 0; i < 7; i++) for (let j = 0; j < 4; j++)
      this.quad('stone', point(i, j), point(i, j+1), point(i+1, j+1), point(i+1, j), w, h);
  }
  finish(parent, materials) {
    const cast = this.parts.cast ??= part();
    for (const [key,p] of Object.entries(this.parts)) {
      if (key in materials) continue;
      const c = new T.Color(Number(key)), offset = cast.pos.length / 3;
      for (let i = 0; i < p.pos.length; i += 3) {
        cast.pos.push(p.pos[i],p.pos[i+1],p.pos[i+2]);
        cast.uv.push(0.015, 0.015);
        cast.tint.push(c.r, c.g, c.b);
      }
      for (const j of p.idx) cast.idx.push(offset + j);
      delete this.parts[key];
    }
    for (const [key,p] of Object.entries(this.parts)) {
      if (!p.pos.length) continue;
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(p.pos, 3));
      g.setAttribute('uv', new T.Float32BufferAttribute(p.uv, 2));
      if (p.tint) g.setAttribute('color', new T.Float32BufferAttribute(p.tint, 3));
      g.setIndex(p.idx);
      g.computeVertexNormals();
      const m = mesh(parent, g, materials[key]);
      m.castShadow = key === 'cast' || key === 'stone';
    }
  }
}
