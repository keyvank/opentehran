import * as T from '../vendor/three.module.min.js';
import { mats, mesh, graphic, lambert } from '../scenery.js';
import { height, drape } from '../terrain.js';
import { beam } from '../architecture.js';
import { Plaza, tau } from '../plaza.js';
import { frames, world, twins } from './mellat-plan.js';

const { cos, sin } = Math;
// All the coloured metalwork, masonry, planting and furniture in a sector
// share a vertex-colour draw. No additions to the global material registry.
const paint = {
  ink: 0x182633, iron: 0x25363b, pine: 0x155345, copper: 0xb46840, cedarWood: 0x874432,
  redwood: 0x532c24, blush: 0xe9b887, brass: 0xd89a43, bronze: 0x60513d, patina: 0x3c6159,
  chalk: 0xfff3db, white: 0xf6f7f5, slate: 0x455664, zinc: 0xbfc9c9, sand: 0xd5b994,
  aqua: 0x2fb6b5, iris: 0x2545a3, peacock: 0x087d87, claret: 0x792033, rose: 0xe83559,
  purple: 0x973e99, saffron: 0xf7a523, lemon: 0xffdc4f, persimmon: 0xda4133,
  lilac: 0xc481c8, lime: 0x99b945, green: 0x508834, moss: 0x34632f, juniper: 0x295239,
  bulb: 0xffebb2, led: 0xaaf2ff, apricot: 0xffbc62, neon: 0xfc6178,
};
const glow = new Set(['bulb', 'led', 'apricot', 'neon']);
const colors = Object.fromEntries(Object.entries(paint).map(([k, v]) => [k, new T.Color(v)]));

export function palette() {
  const solid = lambert(0xffffff, null, { vertexColors: true });
  const lights = new T.MeshBasicMaterial({ side: T.DoubleSide, vertexColors: true });
  const mirror = new T.MeshStandardMaterial({
    side: T.DoubleSide, color: 0x89b6c6, metalness: 0.79, roughness: 0.13,
  });
  const glass = new T.MeshStandardMaterial({
    side: T.DoubleSide, color: 0x8dbecf, metalness: 0.26, roughness: 0.16,
    transparent: true, opacity: 0.29, depthWrite: false,
  });
  const ripple = graphic(256, 256, c => {
    // Ripples are periodic in both axes so the entire sheet can drift.
    const data = c.createImageData(256, 256);
    for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) {
      const u = x * tau / 256, v = y * tau / 256;
      const t = sin(u * 3 + v * 8 + sin(3 * v - u) * 2.4) +
        0.52 * cos(u * 7 - v * 15 + sin(v + u * 5)) + 0.32 * sin(u * 9 + v * 26);
      data.data.set([55 + t * 10, 136 + t * 13, 144 + t * 15, 255], 4 * (y * 256 + x));
    }
    c.putImageData(data, 0, 0);
  });
  const lake = new T.MeshStandardMaterial({ side: T.DoubleSide, map: ripple,
    bumpMap: ripple, bumpScale: 0.23, metalness: 0.32, roughness: 0.18,
    envMapIntensity: 0.87, emissive: 0x04272d, emissiveIntensity: 0.55 });
  const spray = new T.MeshBasicMaterial({ color: 0xc5faff, transparent: true,
    opacity: 0.75, depthWrite: false, side: T.DoubleSide });
  return { solid, lights, mirror, glass, lake, spray };
}

// Each streamed sector has one sign sheet; text stays upright on hills.
function signMap(plates) {
  const n = Math.min(3, plates.length), rows = Math.ceil(plates.length / n);
  const map = graphic(n * 512, rows * 160, c => {
    for (const [i, { fa, en, bg }] of plates.entries()) {
      c.save();
      c.translate(i % n * 512, Math.floor(i / n) * 160);
      c.fillStyle = bg;
      c.fillRect(0, 0, 512, 160);
      c.strokeStyle = '#e9bc78';
      c.lineWidth = 2;
      c.strokeRect(9, 9, 494, 142);
      for (const x of [25, 487]) {
        c.save();
        c.translate(x, 80);
        c.fillStyle = '#ffc875';
        c.fillRect(-6, -6, 12, 12);
        c.rotate(Math.PI / 4);
        c.fillRect(-6, -6, 12, 12);
        c.restore();
      }
      c.textBaseline = 'middle';
      c.textAlign = 'center';
      c.fillStyle = '#fff7df';
      c.direction = 'rtl';
      c.font = 'bold 61px Vazir';
      c.fillText(fa, 256, 54, 424);
      c.direction = 'ltr';
      c.fillStyle = '#ffdb95';
      c.font = 'bold 32px Inter';
      c.fillText(en, 256, 119, 420);
      c.restore();
    }
  });
  return new T.MeshBasicMaterial({ map, side: T.FrontSide });
}

export function sector(parent, materials) {
  const parts = {}, plates = [], trees = [];
  function collect(b, frame) {
    const [ox, oz, angle] = frame, c = cos(angle), s = sin(angle);
    for (const [key, src] of Object.entries(b.parts)) {
      const rgb = colors[key];
      const name = rgb ? (glow.has(key) ? 'lights' : 'solid') : key;
      const dst = parts[name] ??= { pos: [], idx: [], uv: [], tint: [] };
      const i0 = dst.pos.length / 3;
      const flat = key.startsWith('/') || key === 'shadow' || key === 'lampPool';
      for (let i = 0; i < src.pos.length; i += 3) {
        const u = src.pos[i], v = src.pos[i + 2];
        const x = ox + u * c - v * s, z = oz + u * s + v * c;
        dst.pos.push(x, src.pos[i + 1] + (flat ? 0 : height(x, z)), z);
        if (rgb) dst.tint.push(rgb.r, rgb.g, rgb.b);
      }
      for (const i of src.idx) dst.idx.push(i0 + i);
      for (const t of src.uv) dst.uv.push(t);
    }
    for (const [u, v, h, kind, base] of b.trees ?? []) trees.push([...world(frame, u, v), h, kind, base]);
  }
  function finish() {
    if (trees.length) parent.userData.trees = trees;
    if (plates.length) {
      const n = Math.min(3, plates.length), rows = Math.ceil(plates.length / n);
      const data = parts.signs = { pos: [], uv: [], idx: [], tint: [] };
      data.material = signMap(plates);
      for (const [i, { x, y, z, w, h, angle }] of plates.entries()) {
        const a = i % n, b = rows - 1 - Math.floor(i / n);
        const j = data.pos.length / 3;
        for (const [u, v] of [[-1,-1],[1,-1],[1,1],[-1,1]]) {
          data.pos.push(x + u * w / 2 * cos(angle), y + h * v / 2, z + u * w / 2 * sin(angle));
          data.uv.push((a + 0.5 + 0.495 * u) / n, (b + 0.5 + 0.488 * v) / rows);
        }
        data.idx.push(j, j + 1, j + 2, j, j + 2, j + 3);
      }
    }
    for (const [name, { pos, uv, idx, tint, material }] of Object.entries(parts)) {
      const g = new T.BufferGeometry();
      const key = name.replace(/^\//, '');
      g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
      g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
      if (tint.length) g.setAttribute('color', new T.Float32BufferAttribute(tint, 3));
      g.setIndex(idx);
      if (key !== name || key === 'shadow' || key === 'lampPool') drape(g);
      else g.computeVertexNormals();
      const m = mesh(parent, g, material || materials[key] || mats[key]);
      m.name = 'Mellat · ' + key;
      m.castShadow = key === 'solid' || key === 'mirror' || key === 'bond';
    }
  }
  return {
    parent, materials, finish,
    site(id) { return new Site(frames[id], collect, plates); },
  };
}

class Site extends Plaza {
  constructor(frame, collect, signs) {
    super({});
    this.frame = frame;
    this.collect = collect;
    this.signs = signs;
  }
  commit() { this.collect(this, this.frame); }
  sign(u, y, v, w, h, fa, en, a = 0, bg = '#103c3e') {
    const [x, z] = world(this.frame, u, v);
    this.signs.push({ x, z, y: y + height(x, z), w, h, angle: this.frame[2] + a, fa, en, bg });
  }
  board(x, z, fa, en, angle = 0, w = 3.2) {
    const p = (a, v, y) => [x + a * cos(angle) - v * sin(angle), y, z + a * sin(angle) + v * cos(angle)];
    for (const i of twins) {
      this.rod('pine', p(i * w * 0.41, 0, 0), p(i * w * 0.41, 0, 2.18), 0.084);
      this.ball('brass', ...p(i * w * 0.41, 0, 2.23), 0.096, 0.1, 0.096, 5);
    }
    beam(this, 'pine', p(-w / 2, 0, 1.53), p(w / 2, 0, 1.53), 0.13, 1.02);
    const [a, , b] = p(0, 0.091, 0);
    this.sign(a, 1.53, b, w - 0.05, 0.96, fa, en, angle);
  }
  lamp(x, z, h = 3.8) {
    this.lathe('pine', x, z, 0, [[0.21,0],[0.15,0.43],[0.081,0.6],[0.057,h-0.18],[0.21,h]], 7);
    this.lathe('bulb', x, z, h, [[0.2,0],[0.245,0.35],[0.15,0.5]], 7);
    this.lathe('pine', x, z, h + 0.47, [[0.32,0],[0.07,0.17],[0,0.34]], 7);
    this.floor('lampPool', x, z, 10.5, 10.5, 0.192);
  }
  bench(x, z, angle) {
    const p = (u, v, h) => [x + u * cos(angle) - v * sin(angle), h, z + v * cos(angle) + u * sin(angle)];
    for (const i of twins) {
      this.rod('pine', p(i * 0.84, 0, 0), p(i * 0.84, 0, 0.59), 0.075, 0.065, 5);
      this.rod('pine', p(i * 0.84, -0.19, 0.52), p(i * 0.84, -0.32, 1.05), 0.045, 0.045, 5);
    }
    for (const h of [0.83, 1]) beam(this, 'cedarWood', p(-1.06, -0.3, h), p(1.06, -0.3, h), 0.09, 0.14);
    for (const v of [-0.16, 0, 0.16]) beam(this, 'cedarWood', p(-1.06, v, 0.57), p(1.06, v, 0.57), 0.15, 0.069);
    this.floor('shadow', x, z, 3.4, 2.1, 0.18);
  }
  bed(x, z, a, b, key = 'rose', density = 10) {
    this.disc('moss', x, z, -0.12, a, b, 0.42, 16);
    const n = Math.min(112, Math.ceil(a * b * density));
    for (let j = 0; j < n; j++) {
      const t = j * 2.39996, r = Math.sqrt((j + 0.34) / n);
      const u = x + a * r * cos(t), v = z + b * r * sin(t);
      const y = 0.51 + 0.07 * sin(j * 3.51);
      this.quad(j % 3 ? 'green' : 'lime', [u-0.15,0.26,v], [u,0.26,v+0.12],
        [u+0.15,y+0.03,v], [u,y-0.06,v-0.07]);
      for (const s of twins) {
        const w = 0.118, k = s * w;
        this.quad(j % 9 === 2 ? 'chalk' : key, [u-0.035,y-0.075,v-k*0.32],
          [u+0.035,y-0.075,v+k*0.32], [u+w,y+0.12,v+k], [u-w,y+0.12,v-k]);
      }
    }
  }
  strip(key, a, b, w, y = 0.086) {
    const [x, z] = a, [u, v] = b;
    const d = Math.hypot(u - x, v - z);
    const dx = (u - x) / d, dz = (v - z) / d;
    const p = (l, k) => [x + l * dx - k * w / 2 * dz, y, z + l * dz + k * w / 2 * dx];
    this.quad('/' + key, p(0, 1), p(d, 1), p(d, -1), p(0, -1), d / 3, w / 3);
  }
  fence(a, b, n, h = 1.1) {
    const p = (k, y) => [a[0] + (b[0] - a[0]) * k / n, y, a[1] + (b[1] - a[1]) * k / n];
    for (let j = 0; j <= n; j++) {
      this.rod('redwood', p(j, -0.05), p(j, h), 0.098, 0.082, 5);
      if (j === n) continue;
      for (const y of [0.29, 0.58, 0.9]) beam(this, 'cedarWood', p(j, h * y), p(j + 1, h * y), 0.08);
    }
  }
}
