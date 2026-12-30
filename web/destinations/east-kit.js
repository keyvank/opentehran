import * as T from '../vendor/three.module.min.js';
import { graphic, lambert, mats, mesh } from '../scenery.js';
import { Plaza, tau } from '../plaza.js';
import { beam } from '../architecture.js';
import { drape, height } from '../terrain.js';
import { random } from './east-layout.js';

export const wood = 0x7d482c, oak = 0xb47c48, bark = 0x4c3021, rust = 0xa1432d;
export const iron = 0x2d3d40, brass = 0xddaa51, cream = 0xffe6bc, slate = 0x606468;
export const blue = 0x105885, teal = 0x157471, turquoise = 0x34babb, stone = 0xbaa890;
export const sides = [-1, 1];
const { sin, cos, hypot, PI } = Math;

// A single vertex-coloured draw per site handles all solid hues, including
// branches, furniture, animal plumage and ornament. Reuse shared maps verbatim.
export function palette() {
  const ripple = graphic(256, 256, c => {
    c.fillStyle = '#339ba5';
    c.fillRect(0, 0, 256, 256);
    for (let j = 0; j < 80; j++) {
      c.strokeStyle = j % 4 ? '#bcebdc44' : '#1f677855';
      c.lineWidth = j % 3 + 0.8;
      c.beginPath();
      c.ellipse(j * 93 % 256, j * 57 % 256, 5 + j % 21, 1.5, 0.2 * sin(j), 0.15, 2.8);
      c.stroke();
    }
  });
  return {
    hues: lambert(0xffffff, null, { vertexColors: true }),
    trail: lambert(0xebc794, mats.walk.map),
    soil: lambert(0xdac282, mats.grass.map),
    lagoon: lambert(0xffffff, ripple, { emissive: 0x04212a }),
    foam: new T.MeshBasicMaterial({ color: 0xd7fcff, transparent: true, opacity: 0.7,
      depthWrite: false, side: T.DoubleSide }),
  };
}

function signMap([en, fa]) {
  return graphic(640, 176, c => {
    c.fillStyle = '#154642';
    c.fillRect(0, 0, 640, 176);
    c.lineWidth = 3;
    c.strokeStyle = '#debb77';
    c.strokeRect(7, 7, 626, 162);
    for (const x of [37, 603]) {
      c.fillStyle = '#edc371';
      for (let j = 0; j < 8; j++) {
        c.beginPath();
        c.ellipse(x + 10 * cos(j * PI / 4), 88 + 10 * sin(j * PI / 4), 8, 3,
          j * PI / 4, 0, tau);
        c.fill();
      }
    }
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = 'bold 67px Vazir';
    c.fillStyle = '#fff9dc';
    c.fillText(fa, 320, 56, 511);
    c.font = 'bold 38px Inter, sans-serif';
    c.fillStyle = '#f9d99b';
    c.fillText(en, 320, 127, 527);
  });
}

export class Field extends Plaza {
  constructor(g) {
    super({});
    this.site = g;
    this.base = height(g.x, g.z);
    this.rand = random(g.x * 17 - g.z);
  }
  h(u, v) {
    const { x, z, c, s } = this.site;
    return height(x + u * c - v * s, z + u * s + v * c) - this.base;
  }
  // Small closed faceted ellipsoids cost far fewer triangles than spheres.
  pod(key, x, y, z, w, h = w, d = w, n = 6) {
    const p = (t, r, k) => [x + cos(t) * w * r, y + h * k, z + sin(t) * d * r];
    for (let j = 0; j < n; j++) {
      const a = tau * j / n, b = tau * (j + 1) / n;
      this.quad(key, p(a, 0.82, -0.5), p(b, 0.82, -0.5), p(b, 0.86, 0.4), p(a, 0.86, 0.4));
      for (const k of sides) {
        const r = k < 0 ? 0.82 : 0.86, l = k < 0 ? -0.5 : 0.4;
        this.quad(key, p(b, r, l), p(a, r, l), [x, y + h * k, z], [x, y + h * k, z]);
      }
    }
  }
  span(key, a, b, w, h = w) {
    beam(this, key, a, b, w, h);
  }
  // Straight building floors/roofs use one datum, with piers running to soil.
  post(key, x, z, y, radius, plinth = 0) {
    const bottom = this.h(x, z) - 0.13;
    this.rod(key, [x, bottom, z], [x, y, z], radius, radius * 0.94, 8);
    if (plinth) this.disc(slate, x, z, bottom, radius * 1.6, radius * 1.6, plinth + 0.13, 8);
  }
  panel(x, y, z, w, turn = 0) {
    const a = turn * PI / 2;
    const p = (u, v, h) => [x + u * cos(a) - v * sin(a), y + h, z + u * sin(a) + v * cos(a)];
    this.span(bark, p(-w * 0.52, 0, 0), p(w * 0.52, 0, 0), 0.14, 0.30 * w);
    for (const i of sides) {
      const v = 0.076 * i, r = w * 0.5 * i, h = w * 0.137;
      this.quad('sign', p(-r, v, -h), p(r, v, -h), p(r, v, h), p(-r, v, h));
    }
  }
  ribbon(key, width, points, level = 0.079) {
    const normals = [];
    for (let j = 1; j < points.length; j++) {
      const dx = points[j][0] - points[j - 1][0], dz = points[j][1] - points[j - 1][1];
      const n = hypot(dx, dz) || 1;
      normals.push([-dz / n, dx / n]);
    }
    let last;
    const closed = hypot(points[0][0] - points.at(-1)[0], points[0][1] - points.at(-1)[1]) < 0.01;
    points.forEach(([x, z], i) => {
      const [a, b] = normals[i - 1] || (closed ? normals.at(-1) : normals[0]);
      const [c, d] = normals[i] || (closed ? normals[0] : normals.at(-1));
      const h = width / (2 * Math.max(0.48, 1 + a * c + b * d));
      const pair = sides.map(k => [x + k * (a + c) * h, level, z + k * (b + d) * h]);
      if (last) {
        const [u, v] = points[i - 1];
        this.quad(key, last[1], pair[1], pair[0], last[0], hypot(x - u, z - v) / 3, width / 3);
      }
      last = pair;
    });
  }
  // Prefix _ means a continuous, terrain-cut surface. Rotate into the real DEM
  // triangles before cutting; then undo it so animation can share this frame.
  emit(parent, materials) {
    const { x, z, a } = this.site;
    const hues = { pos: [], idx: [], uv: [], tint: [] };
    for (const key of Object.keys(this.parts)) {
      if (!Number.isFinite(+key)) continue;
      const part = this.parts[key], offset = hues.pos.length / 3;
      const color = new T.Color(+key);
      for (const n of part.pos) hues.pos.push(n);
      for (const n of part.idx) hues.idx.push(offset + n);
      for (let j = 0; j < part.pos.length; j += 3) {
        hues.tint.push(color.r, color.g, color.b);
        hues.uv.push(0, 0);
      }
      delete this.parts[key];
    }
    this.parts.hues = hues;
    for (const [key, { pos, uv, idx, tint }] of Object.entries(this.parts)) {
      const k = key.replace(/^_/, '');
      const geom = new T.BufferGeometry();
      geom.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
      geom.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
      if (tint) geom.setAttribute('color', new T.Float32BufferAttribute(tint, 3));
      geom.setIndex(idx);
      if (key.startsWith('_')) {
        geom.rotateY(-a);
        drape(geom, x, z, (u, v) => height(u, v) - this.base);
        geom.rotateY(a);
      } else geom.computeVertexNormals();
      let mat = materials[k] || mats[k];
      if (k === 'sign') {
        mat = lambert(0xffffff, signMap(this.site.place), { emissive: 0x101715 });
        parent.userData.sign = mat;
      }
      const m = mesh(parent, geom, mat);
      m.castShadow = ['hues', 'plane', 'cypress', 'bond'].includes(k);
      if (k === 'shadow' || k === 'lampPool') m.renderOrder = 1;
    }
  }
}

function tree(b, x, z, h, kind, distant) {
  const y = b.h(x, z), phase = b.rand() * tau, a = h * 0.018;
  if (!distant) b.floor('_shadow', x, z, h * 0.86, h * 0.86, 0.146);
  // Low rosettes, seed heads and red spring poppies under the boughs.
  if (!distant && (kind === 'pine' || phase < 1.65)) {
    for (let j = 0; j < 5; j++) {
      const t = phase + j * 2.4, r = 0.56 + j * 0.26;
      const u = x + r * cos(t), v = z + r * sin(t), l = b.h(u, v) + 0.025;
      for (let k = 0; k < 7; k++) {
        const q = k * 0.898, w = 0.21 + 0.17 * b.rand();
        const h = l + 0.16 + 0.31 * b.rand();
        b.quad([0x718239, 0x7d8f56, 0x9c9b50][k % 3], [u, l, v],
          [u + w * cos(q - 0.4), h - 0.08, v + w * sin(q - 0.4)],
          [u + w * cos(q), h, v + w * sin(q)], [u + 0.1 * cos(q + 0.7), l, v + 0.1 * sin(q + 0.7)]);
      }
      if (j % 2) {
        const h = l + 0.49 + 0.19 * b.rand();
        b.quad(0x747231, [u, l, v], [u + 0.023, l, v], [u + 0.11, h, v], [u + 0.09, h, v]);
        b.quad(j === 1 ? 0xcd4326 : 0xe9bc63, [u, h + 0.08, v - 0.08], [u + 0.07, h - 0.03, v],
          [u + 0.13, h - 0.03, v], [u + 0.2, h + 0.06, v + 0.06]);
      }
    }
  }
  if (kind === 'plane' || kind === 'cypress') {
    const w = h * (kind === 'plane' ? 0.48 : 0.24);
    for (let j = 0; j < 2; j++) {
      const u = cos(phase + PI * j / 2) * w, v = sin(phase + PI * j / 2) * w;
      b.quad(kind, [x - u, y - 0.1, z - v], [x + u, y - 0.1, z + v],
        [x + u, y + h, z + v], [x - u, y + h, z - v]);
    }
    return;
  }
  const pine = kind === 'pine', fruit = kind === 'fruit';
  b.rod(wood, [x, y - 0.22, z], [x, y + h * 0.89, z], a * 1.3, a * 0.21, 7);
  const greens = pine ? [0x36552e, 0x486136, 0x284838, 0x617740] :
    fruit ? [0x4d702f, 0x648638, 0x829642] : [0x879941, 0x59773e, 0x769442];
  for (let j = 0; j < 6; j++) {
    const t = phase + 2.4 * j, r = (pine ? 0.14 : 0.23) * h * (1 - 0.14 * j);
    const u = x + r * cos(t), v = z + r * sin(t), l = y + h * (0.53 + 0.065 * j);
    b.rod(bark, [x, l - h * 0.21, z], [u, l, v], a * 0.66, a * 0.25, 4);
    const w = (pine ? 0.18 : 0.25) * h * (1 - j * 0.053);
    b.pod(greens[j % greens.length], u, l, v, w, w * (pine ? 0.63 : 0.91), w * 0.93, 5);
    if (fruit) for (let k = 0; k < 3; k++) {
      const f = t + k * 2.2;
      b.pod(k % 2 ? rust : 0xc13e29, u + 0.72 * w * cos(f), l - w * 0.5,
        v + 0.69 * w * sin(f), 0.098, 0.11, 0.098, 4);
    }
    if (kind === 'willow') for (let k = 0; k < 15; k++) {
      const f = t + 0.42 * k, m = w * (0.51 + b.rand() * 0.37);
      const q = [u + m * cos(f), l, v + m * sin(f)];
      const tip = [q[0] + 0.12, l - h * (0.31 + b.rand() * 0.14), q[2] + 0.09];
      b.rod(greens[k % 3], q, tip, 0.102, 0.008, 3);
    }
  }
}

function shelter(b, x, z, type) {
  const y = b.h(x, z), h = y + 3.26, reed = type === 'reed', tea = type === 'tea';
  const tile = tea ? teal : reed ? 0xa67444 : 0x9d3e2e;
  const p = (u, v, d) => [x + u, h + d, z + v];
  b.floor('_pavers', x, z, 7.3, 5.85, 0.106, 2.7);
  b.floor('_shadow', x, z, 9.6, 8.9, 0.146);
  for (const i of sides) {
    for (const j of sides) {
      b.post(wood, x + 2.8 * i, z + 2.3 * j, h, 0.145, 0.43);
      b.rod(oak, p(i * 2.8, j * 2.3, -0.78), p(i * 2.03, j * 2.3, -0.04), 0.088);
      b.rod(oak, p(i * 2.8, j * 2.3, -0.78), p(i * 2.8, j * 1.5, -0.04), 0.088);
      b.disc(brass, x + 2.8 * i, z + 2.3 * j, h - 0.87, 0.156, 0.156, 0.08, 8);
    }
    b.box(bark, x, h - 0.17, z + 2.3 * i, 7.15, 0.22, 0.19);
    b.box(wood, x + 2.8 * i, h - 0.17, z, 0.18, 0.22, 5.8);
  }
  if (type === 'pergola') {
    for (let j = -10; j <= 10; j++) b.box(oak, x + j * 0.34, h, z, 0.14, 0.2, 6);
  } else {
    for (const i of sides) {
      b.quad(tile, p(-3.78, i * 3.13, 0), p(3.78, i * 3.13, 0), p(1.2, 0, 1.67), p(-1.2, 0, 1.67));
      b.quad(tile, p(i * 3.78, -3.13, 0), p(i * 3.78, 3.13, 0), p(i * 1.2, 0, 1.67), p(i * 1.2, 0, 1.67));
      b.box(oak, x, h - 0.05, z + i * 3.13, 7.6, 0.14, 0.14);
      b.box(oak, x + i * 3.78, h - 0.05, z, 0.14, 0.14, 6.26);
      for (let j = -10; j <= 10; j++) {
        const k = j / 10;
        b.span(reed ? 0xc59553 : oak, p(k * 3.77, i * 3.13, 0), p(k * 1.19, 0, 1.68), 0.05);
        b.span(reed ? 0xc59553 : oak, p(i * 3.78, k * 3.13, 0), p(i * 1.2, 0, 1.67), 0.05);
      }
    }
    b.box(bark, x, h + 1.63, z, 2.77, 0.15, 0.17);
  }
  b.rod(iron, p(0, 0, 0.08), p(0, 0, -0.44), 0.022);
  b.pod('light', x, h - 0.51, z, 0.15, 0.21);
  b.floor('_lampPool', x, z, 7, 7, 0.17);
  if (tea) b.panel(x, h + 0.26, z + 3.26, 4.65);
}

function furniture(b, kind, x, z, param) {
  const y = b.h(x, z), a = (param || 0) * PI / 2;
  const p = (u, v, h) => [x + u * cos(a) - v * sin(a), y + h, z + u * sin(a) + v * cos(a)];
  if (kind === 'way') {
    for (const i of sides) {
      const [u, , v] = p(1.14 * i, 0, 0);
      b.post(wood, u, v, y + 2.24, 0.086, 0.27);
      b.pod(brass, u, y + 2.24, v, 0.11);
    }
    b.panel(x, y + 1.55, z, 3.37, param);
    b.span(rust, p(-1.9, 0, 2.16), p(1.9, 0, 2.16), 0.39, 0.11);
    b.span('light', p(-1.47, 0.09, 2.09), p(1.47, 0.09, 2.09), 0.042, 0.036);
  } else if (kind === 'lamp') {
    const h = y + (param ? 1.08 : 3.47);
    b.post(iron, x, z, h, 0.06, 0.28);
    b.disc(brass, x, z, h - 0.08, 0.16, 0.16, 0.08, 8);
    b.lathe('light', x, z, h, [[0.134, 0], [0.19, 0.33]], 8);
    b.lathe(iron, x, z, h, [[0.26, 0.33], [0.08, 0.51], [0, 0.59]], 8);
    b.floor('_lampPool', x, z, param ? 4 : 9.7, param ? 4 : 9.7, 0.17);
  } else if (kind === 'bench') {
    for (const i of sides) {
      const [u, , v] = p(i * 0.79, 0, 0);
      b.post(iron, u, v, y + 0.5, 0.062);
      b.rod(iron, p(i * 0.79, 0, 0.46), p(i * 0.79, -0.29, 1.02), 0.04);
    }
    for (let j = -1; j <= 1; j++)
      b.span(j ? oak : wood, p(-1, j * 0.15, 0.54), p(1, j * 0.15, 0.54), 0.14, 0.046);
    for (const h of [0.83, 0.98]) b.span(wood, p(-1, -0.26, h), p(1, -0.26, h), 0.08, 0.127);
  } else if (kind === 'picnic') {
    for (const i of sides) {
      for (const j of sides) {
        b.rod(bark, p(i * 0.86, j * 0.54, -0.2), p(i * 0.86, -j * 0.29, 0.81), 0.063);
        b.rod(wood, p(i * 0.86, 0, 0.51), p(i * 0.86, j * 0.88, 0.51), 0.054);
      }
      b.box(oak, x, y + 0.54, z + i * 0.75, 2.25, 0.055, 0.32);
    }
    for (let j = -2; j <= 2; j++) b.box(j % 2 ? oak : wood, x, y + 0.82, z + j * 0.155, 2.32, 0.06, 0.14);
    b.box(cream, x, y + 0.885, z, 0.74, 0.02, 0.77);
    for (let j = -2; j <= 2; j++) b.box(rust, x + j * 0.14, y + 0.907, z, 0.05, 0.008, 0.78);
    b.pod(teal, x, y + 1.05, z, 0.17, 0.14);
    for (const i of sides) b.disc(cream, x + i * 0.26, z, y + 0.919, 0.07, 0.07, 0.12, 6);
  } else if (kind === 'hearth') {
    b.box(slate, x, y - 0.13, z, 1.24, 0.97, 0.72);
    b.box(iron, x, y + 0.84, z, 1.27, 0.12, 0.74);
    for (let j = -6; j <= 6; j++) b.box(stone, x + j * 0.09, y + 0.965, z, 0.024, 0.023, 0.69);
    for (const i of sides) b.box(rust, x + i * 0.59, y + 0.86, z, 0.12, 0.33, 0.75);
  }
}

export function flowers(b, x, z, radius) {
  for (let j = 0; j < 42; j++) {
    const a = j * 2.4, r = radius * Math.sqrt(j / 42);
    const u = x + r * cos(a), v = z + r * sin(a), y = b.h(u, v) + 0.1;
    const h = y + 0.18 + 0.19 * b.rand();
    b.quad(0x56722c, [u - 0.16, y, v], [u + 0.12, y, v], [u, h, v - 0.13], [u, h, v + 0.13]);
    const key = [0xe24b39, 0xf6a039, 0xf56284, 0xfff6bd][j % 4];
    for (const i of sides) b.quad(key, [u - 0.1, h + 0.06, v - i * 0.1], [u, h - 0.08, v],
      [u + 0.02, h - 0.08, v], [u + 0.1, h + 0.06, v + i * 0.1]);
  }
}

export const fixtures = {
  tree, shelter, flowers,
  ...Object.fromEntries(['way', 'lamp', 'bench', 'picnic', 'hearth'].map(k =>
    [k, (b, x, z, param) => furniture(b, k, x, z, param)])),
};
