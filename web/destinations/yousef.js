import * as T from '../vendor/three.module.min.js';
import { Batch, graphic, lambert, mats, mesh } from '../scenery.js';
import { Plaza, tau } from '../plaza.js';
import { beam } from '../architecture.js';
import { groundGroup, height } from '../terrain.js';
import {
  places, point, offset, tower, towerSign, arms, halfWing, shoulder, tip, asp, aspSign,
  slabs, passages, bases, dining, mill, golriz, books,
} from './yousef-plan.js';

const pi = Math.PI, sides = [-1, 1];
const stone = 0xe2c9a2, cream = 0xffedd2, buff = 0xc3aa86, sand = 0xac8f70;
const iron = 0x293439, bronze = 0x71533d, copper = 0xb87e43, brass = 0xe1b26c;
const glass = 0x294654, wood = 0x723e2a, green = 0x20665f, ruby = 0x972d39;
const mix = i => 0.5 + 0.5 * Math.sin(17.37 * i + 0.6);

// Two different curtain walls. Short repeats in both directions let the
// lower openings retain their sashes, reflected horizon and pleated blinds.
function windows(residential) {
  const paint = light => graphic(1024, 1024, c => {
    const fill = (ink, ...r) => { c.fillStyle = ink; c.fillRect(...r); };
    fill(light ? '#000' : residential ? '#292d30' : '#2c3d3f', 0, 0, 1024, 1024);
    for (let j = 0; j < 16; j++) for (let i = 0; i < 16; i++) {
      const x = i * 64, y = j * 64, seed = i * 73 + j * 13 + i * j;
      const blind = mix(seed) < 0.48, lit = mix(seed * 1.73) < 0.36;
      const warm = ['#ffcc7c', '#f4aa75', '#cfecff', '#ffedcf'][seed % 4];
      if (light) {
        if (lit) {
          fill(warm, x + 5, y + 7, 54, 45);
          fill('#000', x + 3, y + 18, 59, 2);
          if (blind) fill('#52372a', x + 6, y + 6, 18, 46);
          if (residential) fill('#000', x + 31, y + 5, 3, 52);
        }
        continue;
      }
      const g = c.createLinearGradient(x, y, x + 8, y + 54);
      g.addColorStop(0, residential ? '#172230' : '#243337');
      g.addColorStop(0.64, residential ? '#465767' : '#73a2a3');
      g.addColorStop(1, residential ? '#252e37' : '#466b70');
      fill(g, x + 3, y + 3, 58, 52);
      if (blind) {
        const n = Math.round(mix(seed + 13.4) * 7) + 1;
        for (let k = 0; k < n; k++) {
          fill(k % 2 ? '#f5e1bf72' : '#f8dfc948', x + 5 + 3 * k, y + 5, 3, 48);
        }
      }
      fill('#19181484', x, y, 64, 10);
      fill('#17252b', x, y + 18, 64, 2);
      fill('#afa387', x + 2, y + 54, 60, 2);
      if (residential) {
        fill('#111820', x + 31, y, 3, 55);
        fill('#837460', x, y + 57, 64, 6);
      }
    }
  });
  return lambert(0xffffff, paint(false), { emissive: 0xffffff, emissiveMap: paint(true) });
}

// All lettering shares a backlit sheet. Keep both writing directions explicit
// so punctuation in A.S.P. and the Latin tower letters stay on the right line.
function finishes() {
  const map = graphic(2048, 1024, c => c.clearRect(0, 0, 2048, 1024));
  const c = map.image.getContext('2d'), cache = new Map();
  function label(fa, en, bg) {
    const key = fa + en + bg;
    if (cache.has(key)) return cache.get(key);
    const n = cache.size, x = n % 4 * 512, y = Math.floor(n / 4) * 128;
    c.save();
    c.translate(x, y);
    c.fillStyle = bg;
    c.fillRect(0, 0, 512, 128);
    c.fillStyle = '#eabc78';
    for (const i of [12, 496]) c.fillRect(i, 14, 4, 100);
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = '#fff3d4';
    c.direction = 'rtl';
    c.font = 'bold 53px Vazir, sans-serif';
    c.fillText(fa, 256, 42, 456);
    c.direction = 'ltr';
    c.font = 'bold 32px Inter, sans-serif';
    c.fillText(en, 256, 96, 462);
    c.restore();
    map.needsUpdate = true;
    const uv = [(x + 5) / 2048, 1 - (y + 123) / 1024, (x + 507) / 2048, 1 - (y + 5) / 1024];
    cache.set(key, uv);
    return uv;
  }
  return {
    body: lambert(0xffffff, null, { vertexColors: true }),
    letters: lambert(0xffffff, map, { emissive: 0xffffff, emissiveMap: map }),
    label,
  };
}

// All batch vertices are in world coordinates, even on the rotated sites.
// The tower floors stay level; only the walks, carpet and pools of light
// follow the actual terrain triangles. Sample each piece of furniture locally.
class Draw extends Plaza {
  constructor(kit) {
    super({});
    this.kit = kit;
    this.ground = new Batch();
    this.ink = new T.Color();
  }
  use(f, y = height(f.x, f.z)) {
    this.f = f;
    this.y = y;
  }
  grade(u, v) {
    return height(...point(this.f, u, v)) - this.y;
  }
  quad(key, a, b, c, d, u, v, off) {
    const f = this.f, p = ([x, y, z]) => [f.x + x * f.c - z * f.s, y + this.y, f.z + x * f.s + z * f.c];
    const paint = typeof key === 'number';
    super.quad(paint ? 'body' : key, p(a), p(b), p(c), p(d), u, v, off);
    if (paint) {
      const tint = this.parts.body.tint ??= [];
      const { r, g, b } = this.ink.setHex(key);
      for (let i = 0; i < 4; i++) tint.push(r, g, b);
    }
  }
  pave(key, x, z, w, d, y = 0.157, scale = 0) {
    const p = (i, j) => {
      const [u, v] = point(this.f, x + i * w / 2, z + j * d / 2);
      return [u, y, v];
    };
    this.ground.quad(key, p(-1, 1), p(1, 1), p(1, -1), p(-1, -1),
      scale ? w / scale : 1, scale ? d / scale : 1);
  }
  poolLight(x, z, size = 6) {
    this.pave('lampPool', x, z, size, size, 0.207);
  }
  face(key, x, y, z, w, h, u = 1, v = 1, off = 0) {
    const l = x - w / 2, r = l + w;
    this.quad(key, [l, y, z], [r, y, z], [r, y + h, z], [l, y + h, z], u, v, off);
  }
  label(x, y, z, w, fa, en, bg = '#173843', h = w * 0.25) {
    const [l, b, r, t] = this.kit.label(fa, en, bg);
    this.face('letters', x, y - h / 2, z, w, h);
    this.parts.letters.uv.splice(-8, 8, l, b, r, b, r, t, l, t);
  }
  name(id, x, y, z, w, bg, h) {
    this.label(x, y, z, w, places[id][1], places[id][0], bg, h);
  }
  slab(key, x, y, z, w, h, d) {
    this.box(key, x, y, z, w, h, d);
    this.floor(key, x, z, w, d, y);
  }
  cylinder(key, x, y, z, r, h, n = 12) {
    this.lathe(key, x, z, y, [[r, 0], [r, h], [0, h]], n);
  }
  finish(parent) {
    const paving = new T.Group();
    this.ground.finish(paving);
    if (paving.children.length) {
      groundGroup(paving, 0, 0, paving.children.map(m => m.material));
      parent.add(paving);
    }
    for (const key of ['body', 'letters', 'tehran', 'apartments']) {
      const part = this.parts[key];
      if (!part) continue;
      const g = new T.BufferGeometry();
      for (const [name, data, size] of [['position', part.pos, 3], ['uv', part.uv, 2], ['color', part.tint, 3]])
        if (data) g.setAttribute(name, new T.Float32BufferAttribute(data, size));
      g.setIndex(part.idx);
      g.computeVertexNormals();
      if (!this.kit[key]) this.kit[key] = windows(key === 'apartments');
      mesh(parent, g, this.kit[key]).castShadow = key !== 'letters';
      delete this.parts[key];
    }
    super.finish(parent);
  }
}

function marker(b, id, f, w) {
  b.use(f);
  const y = id ? 0.65 : 2.4;
  b.box(iron, 0, -0.5, 0, w, y + 0.5, 0.94);
  b.box(stone, 0, y, 0, w - 0.18, 1.94, 0.74);
  b.box(brass, 0, y + 1.94, 0, w, 0.082, 0.88);
  b.name(id, 0, y + 0.97, 0.382, w - 0.46, id ? '#273138' : '#1a494e');
  b.face('goldLight', 0, y - 0.09, 0.48, w - 0.18, 0.052);
  if (!id) {
    for (let k = -12; k <= 12; k++) b.face(bronze, k * 0.216, 0.43, 0.479, 0.038, 1.73);
    for (const s of sides) b.face(brass, s * 2.71, 0.38, 0.486, 0.091, 1.88);
  }
  b.poolLight(0, 0.5, w);
}

function leaves(b, x, z, y, r) {
  b.lathe(0x485d30, x, z, y,
    [[0.56 * r, 0], [r, r * 0.53], [0.68 * r, r], [0, r * 1.24]], 14, 1, 0.22);
  for (let j = 0; j < 13; j++) {
    const u = x + 0.75 * r * Math.cos(j * 2.4), v = z + 0.75 * r * Math.sin(j * 2.4);
    b.rod(j % 3 ? 0x849941 : 0x577735, [x, y, z], [u, y + r * (0.65 + mix(j)), v], 0.16 * r, 0.012, 4);
  }
}

// On each long face the spandrels disappear at the deep penthouse row.
// The return at each end has just two narrow lights between stone panels.
function grating(b, a, d, w, bays, seed) {
  const dx = d[0] - a[0], dz = d[1] - a[1], span = Math.hypot(dx, dz);
  const f = offset(b.f, (a[0] + d[0]) / 2, (a[1] + d[1]) / 2, Math.atan2(dz, dx));
  const base = b.y, old = b.f;
  b.use(f, base);
  b.face(glass, 0, -4.5, 0, span, 11.5);
  b.face('tehran', 0, 7, 0, w, 146, bays / 16, 49 / 16, seed / 16);
  b.face('tehran', 0, 153, 0, w, 6.4, bays / 16, 2 / 16, seed / 16);
  if (bays === 2) {
    for (const s of sides) {
      b.box(stone, s * (span + w) / 4, -4, 0.15, (span - w) / 2, 163.5, 0.64);
      for (let j = 0; j < 13; j++)
        b.face(buff, s * (span + w) / 4, 8 + 11.91 * j, 0.478, (span - w) / 2, 0.055);
    }
  }
  // Only three exposed sides per projecting fin and per horizontal shelf.
  for (let i = 0; i <= bays; i++) {
    const x = (i / bays - 0.5) * w;
    b.face(stone, x, -4, 0.54, 0.31, 163.4);
    for (const s of sides) b.wall(buff, [x + s * 0.155, 0], [x + s * 0.155, 0.54], -4, 163.4);
  }
  for (let j = 0; j <= 49; j++) {
    const y = 7 + j * 146 / 49;
    b.face(stone, 0, y - 0.34, 0.49, w, 0.57);
    b.floor(buff, 0, 0.25, w, 0.5, y - 0.34);
    b.floor(cream, 0, 0.25, w, 0.5, y + 0.23);
  }
  b.box(stone, 0, 159.4, 0, span + 0.36, 2.55, 1.15);
  b.box(cream, 0, 161.95, 0, span + 0.4, 0.05, 1.22);
  b.face('goldLight', 0, 159.12, 0.27, w, 0.085);
  b.use(old, base);
}

function international(b) {
  const base = height(tower.x, tower.z), w = halfWing, start = w / Math.sqrt(3);
  for (const [i, arm] of arms.entries()) {
    b.use(arm, base);
    for (const s of sides) {
      const a = [start, s * w], d = [shoulder, s * w], t = [tip, 0];
      grating(b, ...(s > 0 ? [a, d] : [d, a]), shoulder - start, 20, 3 * i + s);
      grating(b, ...(s > 0 ? [d, t] : [t, d]), 3.65, 2, 5 * i + s);
    }
    b.quad(stone, [0, 161.8, 0], [start, 161.8, w], [shoulder, 161.8, w], [tip, 161.8, 0]);
    b.quad(stone, [0, 161.8, 0], [tip, 161.8, 0], [shoulder, 161.8, -w], [start, 161.8, -w]);
    b.box(buff, 23, 161.8, 0, 24, 1.35, 10.2);
    b.box(cream, 23, 163.15, 0, 24.3, 0.18, 10.5);
    for (let k = 0; k < 5; k++) {
      b.box(iron, 23, 162 + k * 0.22, 5.12, 16, 0.084, 0.1);
      b.box(iron, 23, 162 + k * 0.22, -5.12, 16, 0.084, 0.1);
    }
    b.rod(iron, [39, 161.8, 0], [39, 164.7, 0], 0.09);
    b.ball(0xe63c26, 39, 164.85, 0, 0.18, 0.21, 0.18, 6);
    b.rod(buff, [14, 163, -1], [14, 165, -1], 0.31);
    beam(b, sand, [12, 165, -1], [24, 165, -1], 0.39, 0.32);
    b.rod(iron, [24, 165, -1], [24, 164, -1], 0.047);
  }
  b.use(tower, base);
  b.rod(iron, [0, 161.8, 0], [0, 171, 0], 0.15, 0.06);
  for (const s of sides) b.rod(iron, [0, 168, 0], [s * 4, 161.8, 0], 0.035);
  b.box(glass, 0, -3.1, 16, 13, 9.5, 8);
  b.slab(bronze, 0, 5.25, 24.6, 15.6, 0.56, 19.2);
  b.box(stone, 0, 5.81, 24.6, 16.1, 0.4, 19.6);
}

function towerWalk(b) {
  marker(b, 0, towerSign, 5.8);
  b.use(tower);
  b.pave('porcelain', 0, 32, 19, 24, 0.16, 3.2);
  b.pave('pavers', -1.6, 108.5, 12.7, 12.3, 0.16, 2.2);
  b.pave('pavers', 0, 76, 8, 38, 0.16, 2.3);
  b.pave('shadow', 0, 28, 22, 20, 0.175);
  b.box(brass, 0, 4.82, 34.4, 8.3, 1.66, 0.21);
  b.name(0, 0, 5.65, 34.52, 8, '#193f44', 1.47);
  for (const s of sides) {
    b.box(bronze, s * 6.3, -1, 32, 0.7, 6.27, 0.7);
    b.face('goldLight', s * 6.3, 0.7, 32.36, 0.08, 3.9);
    b.floor('goldLight', s * 5, 27, 0.1, 13, 5.229);
    b.box(stone, s * 10, -1, 34, 3.1, 1.73, 6);
    for (const z of [32.6, 34.4, 35.6]) leaves(b, s * 10, z, 0.73, 1.16);
    const y = b.grade(5 * s, 40);
    b.cylinder(iron, s * 5, y, 40, 0.15, 1.12);
    b.cylinder('goldLight', s * 5, y + 1.12, 40, 0.144, 0.12);
    b.pave('porcelain', s * 4.1, 76, 0.19, 38, 0.172, 2);
    b.poolLight(s * 5, 40);
    b.poolLight(s * 4, 29, 12);
  }
  for (let i = -4; i <= 4; i++) {
    b.box(copper, 1.46 * i, -0.5, 20.09, 0.084, 5.75, 0.14);
    b.face(0x54737a, 1.46 * i, 3.32, 20.018, 1.34, 1.74);
  }
  b.box(brass, 0, 3.1, 20.11, 12.98, 0.13, 0.14);
  for (const i of [-1, 1]) b.box(brass, i * 0.2, 1.04, 20.21, 0.056, 1.16, 0.12);
}

// A.S.P.: large plain end panels, deep vertical ribs and two recessed
// balcony stacks on each of the long faces. The roof floats over a dark
// clerestory, with a second, smaller set-back storey behind it.
function apartment(b, f, i) {
  const y = height(f.x, f.z);
  b.use(f, y);
  for (const [x, z, w, d] of bases[i]) b.box(glass, x, -4, z, w, 9.4, d);
  b.slab(buff, 0, 5.4, 0, 44.6, 0.9, 30);
  b.box(bronze, 0, 6.3, 0, 42, 0.6, 27);
  for (let j = 0; j < 4; j++) {
    const end = j % 2, w = end ? 27 : 42;
    b.use(offset(f, 0, 0, j * pi / 2), y);
    const z = end ? 21 : 13.5;
    b.face('apartments', 0, 6.9, z, w, 59, end ? 0.75 : 1, 20 / 16, (3 * i + j) / 16);
    if (end) {
      for (const s of sides) {
        b.box(buff, s * 9.65, 6.9, z + 0.15, 7.6, 59, 0.38);
        for (const x of [6.8, 12.35]) b.box(sand, s * x, 6.9, z + 0.43, 0.17, 59, 0.43);
      }
    } else {
      for (const s of sides) {
        for (const x of [11, 16.9, 20.6]) b.box(buff, s * x, 6.9, z + 0.46, 0.61, 59, 1.02);
        for (let k = 0; k < 20; k++) {
          const a = 6.9 + k * 2.95;
          b.floor(sand, s * 14, z + 0.59, 5.6, 1.21, a);
          b.face(0x584e45, s * 14, a, z + 1.21, 5.6, 0.7);
          b.face(stone, s * 14, a + 0.7, z + 1.22, 5.65, 0.1);
          b.face(iron, s * 14, a + 1, z + 1.24, 5.65, 0.049);
        }
      }
    }
    const n = end ? 3 : 6;
    for (let k = -n; k <= n; k++) {
      const x = k * (end ? 1.8 : 1.63);
      b.box(k % 3 ? buff : stone, x, 6.84, z + 0.47, k % 3 ? 0.27 : 0.55, 59.1, 1.04);
    }
    b.face('goldLight', 0, 66.04, z + 0.36, w - 0.55, 0.065);
  }
  b.use(f, y);
  b.slab(buff, 0, 65.9, 0, 43.9, 0.39, 29.5);
  b.box(glass, 0, 66.29, 0, 41.5, 1.91, 26.4);
  b.slab(stone, 0, 68.2, 0, 45, 1.06, 30);
  b.box(buff, 0, 69.26, 0, 32, 2.74, 16);
  b.box(stone, 0, 72, 0, 32.65, 0.31, 16.8);
  for (const s of sides) {
    b.box(sand, s * 7.4, 72.3, 0, 6, 2.43, 6);
    b.box(glass, s * 8, 69.48, s * 8.04, 14, 1.35, 0.14);
    b.rod(iron, [s * 12, 72.2, 3], [s * 12, 77 - i, 3], 0.07, 0.032);
    for (let k = -3; k <= 3; k++)
      b.box(buff, k * 6.76, -3.2, s * 13.5, 0.6, 8.6, 0.65);
  }
}

function podium(b, f, w, d, h, open = 0) {
  b.use(f);
  // Keep the upper storey continuous over the public A gallery and C bakery.
  const bottom = open ? 4.9 : -3;
  b.box(glass, 0, bottom, 0, w, h - bottom, d);
  if (open) b.floor(glass, 0, 0, w, d, bottom);
  if (open && open < w) b.box(glass, open / 2, -3, 0, w - open, bottom + 3, d);
  b.slab(stone, 0, h, 0, w + 2.1, 0.41, d + 2.1);
  b.box(buff, 0, open ? 4.9 : 3.74, 0, w + 0.64, 0.56, d + 0.64);
  const n = Math.round(w / 3);
  for (let j = 0; j <= n; j++) {
    const x = (j / n - 0.5) * w, start = open && x <= open - w / 2 ? bottom : -1.6;
    b.box(bronze, x, start, 0, 0.18, h - start, d + 0.3);
  }
}

function apartmentCourt(b) {
  slabs.forEach((f, i) => apartment(b, f, i));
  podium(b, offset(asp, -62.5, -34.5, pi), 41, 18, 7.8, 13.84);
  b.label(0, 4.16, 9.42, 9, 'برج آ', 'A.S.P.   /   A');
  podium(b, offset(asp, -13.25, 22, pi), 19.5, 10, 7.5);
  podium(b, offset(asp, 35.5, 16, pi / 2), 22, 15, 6.95, 22);
  b.label(0, 4, 7.91, 7.2, 'کافه بیکری این', 'BAKERY  ·  CAFÉ', '#693f26');
  for (const [i, f] of dining.entries()) {
    b.use(f);
    const accent = [green, ruby, bronze][i], { w, d } = f;
    const h = i === 2 ? 5.35 : 4.45;
    b.slab(buff, 0, h, -d / 2, w + 1.1, 0.43, d + 1.3);
    if (i !== 2) {
      b.box(glass, 0, h + 0.43, -d / 2, w - 0.4, 2.5, d);
      b.slab(stone, 0, h + 2.93, -d / 2, w + 2, 0.57, d + 2);
      for (let n = -4; n <= 4; n++)
        b.box(iron, n * (w - 0.9) / 8, h + 0.43, 0, 0.115, 2.5, 0.23);
      b.box(iron, 0, h + 1.24, 0.54, w + 0.67, 0.08, 0.08);
    }
    b.box(wood, 0, -2.2, -d + 0.2, w, h + 2.2, 0.4);
    for (const s of sides) {
      b.box(sand, s * (w / 2 - 0.2), -2.2, -d / 2, 0.4, h + 2.2, d);
      const a = (w - 4) / 2, x = s * (2 + a / 2);
      b.box(accent, x, -1.65, 0, a, 2.37, 0.31);
      b.face('clear', x, 0.72, 0, a, 2.7);
      for (let k = 0; k <= 5; k++)
        b.box(bronze, s * (2 + k * a / 5), 0.7, 0, 0.11, 2.73, 0.18);
      b.box(iron, x, 3.35, 0, a, h - 3.35, 0.26);
    }
    b.slab(accent, 0, 3.34, 1.1, w + 0.3, 0.27, 2.6);
    b.box(accent, 0, 3.55, 2.24, 8.65, 1.95, 0.39);
    b.name(i + 2, 0, 4.54, 2.45, 8.34, ['#124e43', '#852f48', '#402a23'][i], 1.77);
  }
}

function setting(b, x, z, accent, outside) {
  const y = b.grade(x, z) + 0.17;
  b.cylinder(iron, x, y, z, 0.33, 0.07);
  b.cylinder(iron, x, y, z, 0.064, 0.73, 6);
  b.cylinder(wood, x, y + 0.72, z, 0.59, 0.086);
  for (const s of sides) {
    const u = x + s * 0.97, h = b.grade(u, z);
    b.box(iron, u, h + 0.14, z, 0.33, 0.43, 0.39);
    b.box(accent, u, h + 0.57, z, 0.55, 0.13, 0.58);
    b.box(accent, u + s * 0.23, h + 0.69, z, 0.09, 0.47, 0.55);
    b.cylinder(cream, x + s * 0.34, y + 0.81, z, 0.096, 0.018, 8);
    b.cylinder(cream, x + s * 0.34, y + 0.83, z, 0.061, 0.083, 8);
  }
  if (!outside) return;
  b.rod(wood, [x, y + 0.82, z], [x, y + 3.02, z], 0.038);
  for (let j = 0; j < 10; j++) {
    const p = (i, r, h) => [x + r * Math.cos(i * tau / 10), y + h, z + r * Math.sin(i * tau / 10)];
    for (const [r, h, t, k] of [[0, 2.95, 1.84, 2.39], [1.84, 2.39, 1.84, 2.22]])
      b.quad(j % 2 ? accent : cream, p(j, r, h), p(j + 1, r, h), p(j + 1, t, k), p(j, t, k));
  }
  b.pave('shadow', x, z, 5, 4, 0.186);
}

function diningRoom(b, f, i) {
  b.use(f);
  const accent = [green, ruby, bronze][i], z = -f.d + 2.2, y = b.grade(0, z);
  b.pave('porcelain', 0, -f.d / 2, f.w, f.d, 0.172, 2);
  b.pave('pavers', 0, 4.7, f.w, 9.4, 0.164, 2.4);
  for (const s of sides) {
    setting(b, 5.6 * s, 5, accent, true);
    setting(b, 6.4 * s, -3.1, accent, false);
    b.floor('goldLight', 4.1 * s, 3.315, 1.72, 7.18, 0.071);
    b.poolLight(4 * s, 1.4, 8);
    for (let k = 0; k < 7; k++) {
      const x = s * (2.1 + (f.w / 2 - 2.6) * k / 6);
      b.box(copper, x, 0.63, 0.16, 0.05, 0.14, 0.17);
      b.face(brass, x, 2.76, 0.113, 0.076, 0.31);
    }
  }
  b.box(wood, 0, y - 0.4, z, 7.4, 1.55, 1.2);
  b.box(cream, 0, y + 1.15, z, 7.45, 0.08, 1.27);
  for (let n = -15; n <= 15; n++) b.face(copper, n * 0.23, y + 0.15, z + 0.61, 0.036, 0.94);
  b.face('goldLight', 0, y + 1.07, z + 0.618, 7.1, 0.04);
  b.poolLight(0, z + 1, 8);
  const back = 0.42 - f.d;
  for (const a of [-1, 0, 1]) {
    const x = a * 2.6;
    b.rod(iron, [x, 4.45, z], [x, y + 2.7, z], 0.016, 0.016, 5);
    b.lathe(accent, x, z, y + 2.55, [[0.38, 0], [0.18, 0.24], [0, 0.32]], 12);
    b.ball('goldLight', x, y + 2.5, z, 0.14, 0.12, 0.14, 6);
    if (i === 1) {
      b.cylinder(brass, x, y + 1.23, z, 0.39, 0.09);
      for (let k = 0; k < 3; k++) {
        const r = 0.35 - k * 0.067;
        b.cylinder((k + a) % 2 ? 0xf1c5b5 : cream, x, y + 1.32 + k * 0.14, z, r, 0.14);
      }
      b.ball(ruby, x, y + 1.79, z, 0.08, 0.07, 0.08, 6);
    } else if (i === 0) {
      b.box(iron, x, y + 1.23, z, 0.94, 0.45, 0.47);
      b.box(copper, x, y + 1.51, z + 0.2, 0.97, 0.18, 0.29);
      for (const s of sides) b.cylinder(cream, x + s * 0.21, y + 1.23, z + 0.36, 0.08, 0.1);
    } else {
      b.lathe(copper, x, z, y + 1.23, [[0, 0], [0.36, 0.1], [0.36, 0.15], [0.23, 0.3], [0, 0.34]], 12);
      b.cylinder(iron, x, y + 1.57, z, 0.039, 0.08);
    }
  }
  b.label(0, 3.12, back, 5.6, ['قهوه', 'شیرینی', 'غذای ایرانی'][i],
    ['COFFEE', 'PATISSERIE', 'PERSIAN CUISINE'][i], '#392923');
}

function arcadeWalk(b) {
  marker(b, 1, aspSign, 6.5);
  b.use(asp);
  b.pave('pavers', -80, -60, 33, 7, 0.158, 2.8);
  b.pave('porcelain', -80, -57, 33, 0.32, 0.164, 2.8);
  b.pave('pavers', -57, -46.6, 62, 6.1, 0.16, 2.8);
  b.pave('pavers', 6, -7, 61, 12, 0.155, 2.8);
  b.pave('porcelain', 21, -19, 7, 80, 0.158, 2.4);
  b.pave('pavers', 78, -55, 61, 8, 0.157, 2.6);
  for (const [i, f] of slabs.entries()) {
    b.use(f);
    b.pave('porcelain', 0, 0, 44, 30, 0.148, 3);
    for (const s of sides) {
      b.use(offset(f, 0, 0, s < 0 ? pi : 0));
      for (let k = -8; k <= 8; k++)
        if (Math.abs(s * k * 2.3 - passages[i]) > 3.38)
          b.box(iron, k * 2.3, -2.7, 12.04, 0.14, 8.08, 0.11);
      if (s < 0 && i < 2) continue;
      b.label(0, 3.78, 12.18, 6.72, ['برج آ', 'برج بی', 'برج سی'][i], `A.S.P.   /   ${'ABC'[i]}`);
      for (let j = -2; j <= 2; j++) {
        b.floor('goldLight', j * 7.3, 13.64, 2.2, 0.12, 5.38);
        b.poolLight(j * 7.3, 13.6, 6);
      }
    }
  }
  dining.forEach((f, i) => diningRoom(b, f, i));
}

// A radial course of headers, a real soffit, and infill only above the
// curve. The entrance and each of the inner vaults remain open.
function voussoirs(b, x, y, z, r, band, depth, top) {
  const at = (a, t, v = z) => [x + t * Math.cos(a), y + t * Math.sin(a), v];
  for (let j = 0; j < 32; j++) {
    const a = pi * j / 32, t = a + pi / 32;
    b.quad(j % 3 ? stone : buff, at(a, r), at(t, r), at(t, r + band), at(a, r + band));
    b.quad(cream, at(a, r), at(a + 0.008, r), at(a + 0.008, r + band), at(a, r + band));
    b.quad(sand, at(a, r), at(t, r), at(t, r, z - depth), at(a, r, z - depth));
    if (top) {
      const p = at(a, r, z - 0.08), q = at(t, r, z - 0.08);
      b.quad('bond', p, q, [q[0], top, q[2]], [p[0], top, p[2]], 0.08, 0.8);
    }
  }
}

function watermill(b) {
  b.use(mill);
  b.pave('pavers', 0, 3.7, 7.3, 7.4, 0.156, 2.4);
  b.pave('porcelain', 0, -5.3, 7.2, 10.6, 0.171, 1.8);
  b.box(sand, 0, -1, -10.4, 7.2, 5.38, 0.4);
  b.slab(buff, 0, 4.36, -5.28, 7.45, 0.25, 10.88);
  b.box(stone, 0, 4.61, -5.28, 7.66, 0.16, 11.03);
  b.box(bronze, 0, 4.77, -6.4, 1.62, 0.52, 1.62);
  b.box(stone, 0, 5.29, -6.4, 1.9, 0.21, 1.9);
  for (const s of sides) {
    b.box(buff, s * 2.58, -0.75, -5.28, 2.04, 5.11, 10.48);
    b.box(cream, s * 2.4, -0.56, -0.14, 2.4, 4.92, 0.58);
    b.wall('bond', [s * 1.555, 0], [s * 1.555, -10.2], 0, 2.14, 6, 1.25);
    b.wall('bond', [s * 3.61, 0], [s * 3.61, -10.5], -0.45, 4.83, 6, 2.8);
  }
  voussoirs(b, 0, 2.04, 0.24, 1.2, 0.21, 0.68, 4.36);
  b.box(bronze, 0, 3.52, 0.26, 3.35, 0.84, 0.19);
  b.name(5, 0, 3.94, 0.366, 3.24, '#135b69', 0.76);
}

function millInterior(b, group) {
  b.use(mill);
  for (const s of sides) {
    const x = 2.45 * s;
    // Cream mortar, sandy bricks and the recessed blind arches at the sides.
    for (let j = 0; j < 37; j++) {
      for (let k = 0; k < 9; k++) {
        const u = 1.2 + k * 0.285 - j % 2 * 0.142;
        const l = Math.max(u, 1.2), r = Math.min(3.6, u + 0.27);
        if (l < r) b.face((j * 7 + k) % 4 ? stone : 0xe7be96, s * (l + r) / 2,
          0.28 + j * 0.11, 0.163, r - l, 0.098);
      }
    }
    b.face(buff, x, 0.54, 0.17, 1.34, 1.46);
    voussoirs(b, x, 2, 0.209, 0.67, 0.14, 0.035);
    for (const a of sides) b.face(stone, x + a * 0.74, 0.5, 0.209, 0.14, 1.5);
    b.box(stone, x, 0.43, 0.21, 1.76, 0.14, 0.26);
    b.box(stone, 1.31 * s, -0.1, 0.21, 0.22, 2.14, 0.15);
    b.box(wood, 1.15 * s, -0.16, -0.63, 0.14, 2.32, 1.22);
    for (let k = 0; k < 6; k++) {
      const z = -0.13 - k * 0.195;
      b.box(k % 2 ? 0xb47c45 : 0xb98251, 1.082 * s, 0.12, z, 0.036, 1.97, 0.18);
      for (const y of [0.44, 1.85]) b.ball(iron, 1.048 * s, y, z, 0.041, 0.046, 0.046, 5);
    }
    for (const z of [-1.4, -4.7, -8.7]) {
      b.box(bronze, s * 1.43, 1.65, z, 0.24, 0.53, 0.24);
      b.box('goldLight', s * 1.417, 1.75, z, 0.27, 0.31, 0.27);
      b.poolLight(s * 1.1, z, 4.1);
    }
  }
  for (let i = -10; i <= 10; i++) b.box(buff, i * 0.34, 4.2, 0.22, 0.195, 0.16, 0.31);
  for (let j = 0; j < 18; j++) {
    const at = (i, z) => [1.57 * Math.cos(i * pi / 18), 2 + 1.57 * Math.sin(i * pi / 18), z];
    b.quad('bond', at(j, -0.36), at(j, -10.21), at(j + 1, -10.21), at(j + 1, -0.36), 6, 0.22);
  }
  for (const z of [-0.76, -3.4, -6.1, -9.1])
    voussoirs(b, 0, 2, z, 1.42, 0.16, 0.19);
  b.face('faience', 0, 1.74, -10.18, 2.7, 0.49, 3, 0.5);
  b.label(0, 2.67, -10.15, 2.43, 'آسیاب آبی', 'WATERMILL', '#235c69');
  const y = b.grade(0, -7.4);
  b.cylinder(0x70685a, 0, y - 0.32, -7.4, 1.33, 0.93, 30);
  b.cylinder(buff, 0, y + 0.61, -7.4, 1.21, 0.18, 30);
  for (const s of sides) b.box(wood, s * 1.28, y, -7.4, 0.14, 2.12, 0.18);
  b.box(wood, 0, y + 2.06, -7.4, 2.75, 0.22, 0.3);
  b.lathe(copper, 0, -7.4, y, [[0.13, 1.65], [0.62, 2.51], [0.62, 2.65]], 4);
  // The runner and spindle rotate about the stone, not about the street grid.
  const rotor = new T.Group(), runner = new Draw(b.kit);
  runner.use({ x: 0, z: 0, c: 1, s: 0 }, 0);
  runner.cylinder(0x928571, 0, 0, 0, 1.15, 0.32, 32);
  runner.cylinder(iron, 0, 0.04, 0, 1.16, 0.071, 32);
  runner.cylinder(wood, 0, 0.32, 0, 0.15, 0.85);
  for (let j = 0; j < 12; j++) {
    const t = tau * j / 12;
    beam(runner, sand, [0.34 * Math.cos(t), 0.324, 0.34 * Math.sin(t)],
      [1.09 * Math.cos(t + 0.27), 0.324, 1.09 * Math.sin(t + 0.27)], 0.035, 0.012);
    runner.box(iron, 1.14 * Math.cos(t), 0.13, 1.14 * Math.sin(t), 0.093, 0.146, 0.093);
  }
  runner.finish(rotor);
  const [x, z] = point(mill, 0, -7.4);
  rotor.position.set(x, b.y + y + 0.8, z);
  group.add(rotor);
  return t => { rotor.rotation.y = t * 0.00052; };
}

function theater(b) {
  b.use(golriz);
  podium(b, offset(golriz, -27.9, -7.1), 20, 6.8, 10.9);
  b.use(golriz);
  for (const s of sides) {
    b.box(0x38212a, s * 7.6, -2, -15.4, 0.4, 12.35, 30.8);
    b.box(buff, s * 9.9, -2, -21.7, 4.2, 14.13, 17);
    b.box(0xc9a990, s * 12.45, -2, -3.55, 9.3, 15.4, 15.5);
    b.box(stone, s * 12.45, 13.4, -3.55, 9.57, 0.46, 15.93);
    b.box(iron, s * 12.45, -1.6, 4.25, 8.53, 5.9, 0.22);
    b.face('apartments', s * 12.45, 0.44, 4.38, 8.18, 3, 0.25, 1 / 16);
    for (let j = 0; j < 2; j++) {
      b.face('apartments', s * 12.45, 5.8 + j * 3.42, 4.225, 7.9, 2.55, 0.25, 1 / 16, j);
      b.box(stone, s * 12.45, 5.54 + j * 3.42, 4.36, 8.23, 0.22, 0.59);
    }
    b.box(iron, s * 5.15, -1.6, 0, 5.3, 2.36, 0.32);
    b.face('clear', s * 5.15, 0.76, 0, 5.3, 3.41);
    for (let j = 0; j <= 4; j++) b.box(bronze, s * (2.5 + j * 1.31), 0.76, 0, 0.092, 3.42, 0.15);
  }
  b.box(0x392027, 0, -1, -30.6, 15.6, 12.5, 0.4);
  b.slab(iron, 0, 10.19, -15.22, 15.6, 1.36, 31.2);
  b.box(bronze, 0, 4.22, -0.46, 16, 10.83, 1.34);
  for (let i = -21; i <= 21; i++) b.box(wood, i * 0.37, 5.1, 0.25, 0.23, 9.95, 0.22);
  b.slab(ruby, 0, 4.26, 2.55, 16.9, 0.62, 6.34);
  b.box(brass, 0, 4.88, 2.55, 17, 0.16, 6.44);
  b.box(iron, 0, 4.29, 5.66, 12.9, 2.68, 0.28);
  b.name(6, 0, 5.66, 5.816, 12.53, '#891c32', 2.24);
  b.box(iron, 0, 7.19, 0.48, 14.1, 6.89, 0.36);
  b.face(0x194252, 0, 7.51, 0.675, 13.55, 6.27);
  b.box(brass, 0, 14.99, -0.26, 16.42, 0.38, 1.74);
  b.box(iron, 0, 0.01, -28, 15.6, 1.56, 5.6);
}

// A little backlit mountain-and-city film on the façade and on stage.
function movie(b, y, z, scale) {
  const p = (x, v, d) => [x * scale, y + v * scale, z + d];
  b.face(0x2a4357, 0, y, z, 13 * scale, 6 * scale);
  for (let i = 0; i < 32; i++) {
    const solar = j => p(3.6 + 1.35 * Math.cos(j * tau / 32), 4.1 + 1.35 * Math.sin(j * tau / 32), 0.02);
    b.quad('goldLight', solar(i), solar(i + 1), p(3.6, 4.1, 0.02), p(3.6, 4.1, 0.02));
  }
  for (let k = 0; k < 3; k++) {
    const h = j => (0.32 + mix(j * 2 + k + 1)) * (3.4 - k * 1.07);
    const d = 0.04 + k * 0.02;
    for (let j = -10; j < 10; j++) {
      const x = j * 0.65, u = x + 0.65;
      b.quad([0xd89358, 0xb04c41, 0x752737][k],
        p(x, 0, d), p(u, 0, d), p(u, h(j + 1), d), p(x, h(j), d));
    }
  }
  for (let j = -12; j <= 12; j++) {
    const x = j * 0.5, h = 0.39 + 0.82 * mix(j);
    b.quad(iron, p(x - 0.25, 0, 0.12), p(x + 0.25, 0, 0.12), p(x + 0.25, h, 0.12), p(x - 0.25, h, 0.12));
    if (j % 4) b.face('goldLight', x * scale, y + 0.3 * scale, z + 0.14, 0.23 * scale, 0.06);
  }
  b.label(-1.3 * scale, y + 4.52 * scale, z + 0.18, 7.6 * scale, 'شب‌های تهران', 'TEHRAN NIGHTS', '#40253a');
}

function theaterWalk(b) {
  b.use(golriz);
  b.pave('porcelain', 0, -0.2, 15.6, 14.2, 0.16, 2.7);
  b.pave('pavers', 0, -16.3, 15.6, 18.3, 0.161, 2.4);
  b.pave('shadow', 0, 3, 17.4, 9.4, 0.185);
  movie(b, 7.66, 0.72, 1);
  movie(b, 2.13, -28.42, 1);
  for (let j = -24; j <= 24; j++) {
    for (const y of [4.41, 6.88]) b.ball('goldLight', 0.26 * j, y, 5.854, 0.058, 0.058, 0.058, 5);
    for (const y of [7.28, 14.01]) b.face('goldLight', 0.28 * j, y, 0.69, 0.149, 0.115);
  }
  for (const s of sides) {
    b.box(ruby, s * 4.75, -0.7, -7, 5.8, 10.9, 0.42);
    b.box(bronze, s * 1.86, 0.3, -6.75, 0.15, 4.2, 0.16);
    for (let j = 0; j < 6; j++) {
      b.box(ruby, s * (6.1 + 0.23 * j), 1.56, -26.97 + mix(j) * 0.45, 0.25, 8.55, 0.49);
      b.box(iron, s * 7.31, 0, -9 - 3 * j, 0.18, 10, 0.49);
      b.face('goldLight', s * 7.31, 3, -8.74 - 3 * j, 0.16, 1.8);
    }
    b.poolLight(s * 3, 2.4, 9);
    b.floor('goldLight', s * 4.1, 4.235, 4.7, 7.6, 0.105);
    b.pave('porcelain', s * 1.38, -16.1, 0.085, 17.8, 0.168, 1);
    for (let j = 0; j < 8; j++) {
      const z = -10 - 1.84 * j;
      for (let k = 0; k < 6; k++) {
        const x = s * (2.05 + k * 0.8), y = b.grade(x, z);
        b.box(iron, x, y + 0.1, z, 0.67, 0.4, 0.59);
        b.box(0xaf3046, x, y + 0.5, z, 0.73, 0.17, 0.63);
        b.box(ruby, x, y + 0.61, z + 0.3, 0.74, 0.72, 0.23);
        b.box(iron, x + 0.37, y + 0.53, z, 0.063, 0.32, 0.6);
      }
      b.face('goldLight', s * 1.74, b.grade(s * 1.74, z) + 0.25, z + 0.33, 0.12, 0.083);
    }
  }
  b.box(ruby, 0, 4.39, -7, 4, 5.8, 0.45);
  b.label(0, 3.88, -6.71, 3.34, 'سالن نمایش', 'AUDITORIUM');
  b.box(ruby, -4.9, -0.54, 0.7, 2.5, 1.78, 1.8);
  b.box(brass, -4.9, 1.24, 0.7, 2.57, 0.11, 1.88);
  b.box(bronze, -4.9, 2.83, 0.7, 2.56, 0.73, 1.86);
  b.label(-4.9, 3.19, 1.641, 2.39, 'گیشه', 'TICKETS', '#76202c');
  for (const x of [-6.07, -3.73]) b.box(brass, x, 1.34, 1.51, 0.09, 1.54, 0.08);
}

const bindings = [0x953645, green, 0xde9948, 0x37536e, 0x7d4237, 0xc98e69, 0x7f8753];
function bookCity(b) {
  b.use(books);
  b.box(wood, 0, -1.6, -14.8, 10, 11.46, 0.4);
  for (const s of sides) {
    b.box(sand, 4.8 * s, -1.6, -7.5, 0.4, 11.46, 15);
    b.box(iron, 3.3 * s, -0.5, 0, 3.4, 1.02, 0.33);
    b.face('clear', 3.3 * s, 0.52, 0, 3.4, 3.1);
    for (let j = 0; j < 3; j++) b.box(iron, s * (1.6 + j * 1.65), 0.52, 0, 0.092, 3.1, 0.14);
  }
  b.slab(wood, 0, 4.21, -7.5, 10.1, 0.32, 15.2);
  b.slab(stone, 0, 9.84, -7.5, 10.5, 0.35, 15.57);
  b.box(0x44332b, 0, 4.5, -0.16, 10, 5.34, 0.31);
  b.face('apartments', 0, 7.07, 0.016, 9.45, 2.45, 0.375, 1 / 16);
  for (let i = -10; i <= 10; i++) {
    const h = Math.abs(i) < 7 ? 0.3 + mix(i) * 0.9 : 2.8 + mix(i) * 1.4;
    b.box(bindings[(i + 10) % 7], i * 0.462, 5.35, 0.24, 0.39, h, 0.51);
    b.face(brass, i * 0.462, 5.18 + h, 0.504, 0.37, 0.065);
  }
  b.box(green, 0, 3.6, 0.08, 10.19, 1.83, 0.38);
  b.name(7, 0, 4.51, 0.284, 7.42, '#11594e', 1.67);
  b.slab(iron, 0, 3.37, 0.95, 10.44, 0.23, 2.31);
  for (let i = -9; i <= 9; i++) b.face(i % 2 ? green : cream, i * 0.54, 3.16, 2.12, 0.54, 0.44);
}

function shelf(b, f, y, w, rows) {
  b.use(f, y);
  b.box(wood, 0, -0.55, -0.15, w, rows * 0.43 + 0.97, 0.15);
  for (let k = 0; k < rows; k++) {
    const h = 0.31 + k * 0.43;
    b.box(copper, 0, h, 0, w, 0.048, 0.48);
    b.face('goldLight', 0, h + 0.043, 0.25, w, 0.018);
    const n = Math.floor(w * 7.5), d = w / n;
    for (let j = 0; j < n; j++) {
      const x = (j - (n - 1) / 2) * d, t = j * 13 + k * 17;
      const a = 0.16 + mix(t) * 0.198, z = 0.19 + mix(t * 3) * 0.029;
      b.face(bindings[t % 7], x, h + 0.05, z, d - 0.012, a);
      if (j % 4 !== 0) b.face(cream, x, h + a, z + 0.004, d - 0.032, 0.016);
    }
  }
  b.box(brass, 0, rows * 0.43 + 0.31, 0, w, 0.084, 0.48);
}

function readingRoom(b) {
  b.use(books);
  b.pave('porcelain', 0, -7.5, 10, 15, 0.165, 1.8);
  b.pave('pavers', 0, 5, 10.5, 10, 0.16, 2);
  b.floor('goldLight', 0, 3.352, 1.49, 9.6, 0.085);
  const y = b.y;
  for (const s of sides) {
    for (const z of [-2.7, -7.3, -11.9]) {
      shelf(b, offset(books, s * 4.38, z, s * pi / 2), height(...point(books, s * 4.38, z)), 4.57, 6);
      b.use(books, y);
      b.floor('goldLight', s * 3.1, 4.199, z, 0.105, 3.1);
      b.poolLight(s * 2.57, z, 6);
    }
    for (const z of [-9.5, -3.6]) {
      const x = s * 2.48, a = b.grade(x, z);
      b.box(wood, x, a - 0.18, z, 1.37, 1.11, 2.9);
      b.box(copper, x, a + 0.93, z, 1.55, 0.084, 3.1);
      for (let j = 0; j < 7; j++) {
        const u = x + s * (j % 2 ? -0.25 : 0.25), v = z - 1.2 + j * 0.31;
        const h = a + 1.015;
        for (let k = 0; k <= j % 4; k++)
          b.box(bindings[(j + k) % 7], u, h + k * 0.052, v, 0.28, 0.052, 0.32);
      }
      b.cylinder(brass, x, a + 1.01, z + 1.16, 0.034, 0.48, 7);
      b.lathe(green, x, z + 1.16, a + 1.4, [[0.22, 0], [0.12, 0.17], [0, 0.17]], 10);
      b.ball('goldLight', x, a + 1.4, z + 1.16, 0.105, 0.095, 0.105, 6);
    }
  }
  shelf(b, offset(books, 0, -14.1), y + b.grade(0, -14), 8.18, 5);
  b.label(0, 3.21, 0.31, 4.5, 'کتاب‌های تازه', 'NEW BOOKS', '#114339');
  for (const s of sides)
    shelf(b, offset(books, 3.23 * s, -0.48), height(...point(books, s * 3.23, 0)), 2.92, 4);
}

// Keep the skyline a little longer than the ordinary street geometry, but
// defer all the seats, counters, books and draped pavements until a visit.
export function build({ scene, software }) {
  const cells = [
    [tower, 510, 142, international, towerWalk],
    [asp, 488, 197, apartmentCourt, arcadeWalk],
    [mill, 230, 64, watermill, millInterior],
    [golriz, 310, 94, theater, theaterWalk],
    [books, 255, 74, bookCity, readingRoom],
  ].map(([f, radius, near, shell, walk]) => ({ f, radius, near, shell, walk }));
  const root = new T.Group();
  root.name = 'Yousef Abad · یوسف‌آباد';
  let kit;
  function layer(cell, draw) {
    if (!kit) {
      kit = finishes();
      scene.add(root);
    }
    const batch = new Draw(kit), group = new T.Group();
    group.name = draw.name;
    const animate = draw(batch, group);
    if (animate) cell.animate = animate;
    batch.finish(group);
    root.add(group);
    return group;
  }
  return (x, z, time) => {
    let active = false, moving = false;
    for (const cell of cells) {
      const d = Math.hypot(cell.f.x - x, cell.f.z - z);
      const visible = d < cell.radius * (software ? 0.85 : 1);
      if (visible) {
        active = true;
        cell.building ??= layer(cell, cell.shell);
        if (d < cell.near) cell.detail ??= layer(cell, cell.walk);
      }
      if (cell.building) cell.building.visible = visible;
      if (cell.detail) cell.detail.visible = visible && d < cell.near;
      if (cell.detail?.visible && cell.animate && d < 23) {
        cell.animate(time);
        moving = true;
      }
    }
    root.visible = active;
    if (active) {
      const sky = scene.userData.sky;
      const glow = sky === 'night' ? 1.12 : sky === 'sunset' ? 0.36 : 0;
      for (const m of [kit.tehran, kit.apartments]) if (m) m.emissiveIntensity = glow;
      kit.letters.emissiveIntensity = 0.22 + 0.76 * glow;
    }
    return moving;
  };
}
