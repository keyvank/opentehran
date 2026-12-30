import * as T from '../vendor/three.module.min.js';
import { Plaza, tau } from '../plaza.js';
import { beam } from '../architecture.js';
import { graphic, lambert, mats, mesh } from '../scenery.js';
import { groundGroup } from '../terrain.js';
import { places } from './shahr-plan.js';

const { cos, sin, PI } = Math;
const captions = [
  ...places.map(([en, fa]) => [fa, en]),
  ['پارک شهر', 'PARK-E SHAHR'], ['امیر ارسلان', 'AMIR ARSALAN · ۱۳۴۴'],
  ['نمایش ایرانی', 'IRANIAN THEATRE'], ['گیشه', 'BOX OFFICE'],
  ['مرغ عشق', 'BUDGERIGAR'], ['عروس هلندی', 'COCKATIEL'],
  ['طوطی برزیلی', 'LOVEBIRD'], ['کبوتر', 'PIGEON'],
  ['لطفاً سکوت را رعایت کنید', 'QUIET PLEASE'], ['ماهی کوی', 'KOI'],
  ['چای و نبات', 'TEA & ROCK CANDY'], ['پرندگان آبزی', 'WATER BIRDS'],
];

// One illuminated atlas for the architecture, species labels and walk signs.
export function palette() {
  const signs = graphic(2048, 1024, c => {
    captions.forEach(([fa, en], i) => {
      c.save();
      c.translate(i % 4 * 512, (i >> 2) * 128);
      c.fillStyle = [3, 21, 22, 23].includes(i) ? '#641e27' :
        [5, 6, 15, 29, 30].includes(i) ? '#133457' : '#0c4444';
      c.fillRect(0, 0, 512, 128);
      c.strokeStyle = '#d8b671';
      c.lineWidth = 2;
      c.strokeRect(8, 7, 496, 114);
      for (const x of [24, 488]) {
        c.save();
        c.translate(x, 64);
        c.rotate(PI / 4);
        c.fillStyle = '#e5c27b';
        c.fillRect(-6, -6, 12, 12);
        c.restore();
      }
      c.textBaseline = 'middle';
      c.textAlign = 'center';
      c.fillStyle = '#fff9e4';
      c.font = 'bold 50px Vazir';
      c.fillText(fa, 256, 43, 426);
      c.fillStyle = '#f1d49b';
      c.font = 'bold 28px Inter, sans-serif';
      c.fillText(en, 256, 95, 443);
      c.restore();
    });
  });
  const dial = graphic(384, 384, c => {
    c.fillStyle = '#f8edc5';
    c.fillRect(0, 0, 384, 384);
    c.translate(192, 192);
    c.fillStyle = '#1b3d3b';
    c.font = 'bold 43px Vazir';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    for (let i = 0; i < 60; i++) {
      if (i % 5 === 0) {
        const n = i / 5 || 12;
        c.fillText(String(n).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]),
          135 * sin(i * tau / 60), -135 * cos(i * tau / 60));
      }
      c.save();
      c.rotate(i * tau / 60);
      c.fillRect(-1.75, -182, 3.5, i % 5 ? 7 : 18);
      c.restore();
    }
  });
  const ripples = graphic(256, 256, c => {
    c.fillStyle = '#388e96';
    c.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 450; i++) {
      c.strokeStyle = i % 3 ? '#0c5d704c' : '#b4eff17a';
      c.lineWidth = 1 + (i % 4) * 0.6;
      const x = i * 163 % 256, y = i * 81 % 251, r = 5 + 6 * (1 + sin(i));
      for (const dx of [0, x < 128 ? 256 : -256]) {
        c.beginPath();
        c.moveTo(x + dx - r, y);
        c.quadraticCurveTo(x + dx, y + 4 * sin(x), x + dx + r, y);
        c.stroke();
      }
    }
  });
  return {
    sign: new T.MeshBasicMaterial({ map: signs }),
    face: new T.MeshBasicMaterial({ map: dial, alphaTest: 0.1 }),
    tint: lambert(0xffffff, null, { vertexColors: true }),
    ripple: new T.MeshStandardMaterial({ map: ripples, roughness: 0.29, metalness: 0.2,
      emissive: 0x073338, side: T.DoubleSide }),
    wire: lambert(0x243b31, graphic(128, 128, c => {
      c.strokeStyle = '#fff';
      c.lineWidth = 1.65;
      for (let i = -4; i < 9; i++) {
        c.beginPath();
        c.moveTo(i * 32, 0);
        c.lineTo(i * 32 - 128, 128);
        c.moveTo(i * 32, 0);
        c.lineTo(i * 32 + 128, 128);
        c.stroke();
      }
    }), { alphaTest: 0.33, transparent: true, opacity: 0.76, depthWrite: false }),
    jet: new T.MeshBasicMaterial({ color: 0xc3f6ff, transparent: true,
      opacity: 0.74, depthWrite: false, side: T.DoubleSide }),
    aquamarine: lambert(0x58f2dd, null, { emissive: 0x008284 }),
    windowLight: lambert(0x668181, null, { emissive: 0xf3b160 }),
  };
}

export class Garden extends Plaza {
  constructor() {
    super({});
  }
  // Rotate only the appended range; even the intricate small details end
  // up in the same world-space batches, with a single terrain pass.
  frame([x, z, a], draw) {
    const offsets = {};
    for (const key in this.parts) offsets[key] = this.parts[key].pos.length;
    draw(this);
    const c = cos(a), s = sin(a);
    for (const key in this.parts) {
      const p = this.parts[key].pos;
      for (let i = offsets[key] || 0; i < p.length; i += 3) {
        const u = p[i], v = p[i + 2];
        p[i] = x + u * c - v * s;
        p[i + 2] = z + u * s + v * c;
      }
    }
  }
  sign(i, x, y, z, w, a = 0) {
    const h = w * 0.25, c = cos(a), s = sin(a);
    const p = (u, v) => [x + c * u, y + v, z + s * u];
    beam(this, 'bronze', [x - w * c * 0.505 + s * 0.06, y, z - w * s * 0.505 - c * 0.06],
      [x + w * c * 0.505 + s * 0.06, y, z + w * s * 0.505 - c * 0.06], 0.08, h + 0.04);
    this.quad('sign', p(-w/2,-h/2), p(w/2,-h/2), p(w/2,h/2), p(-w/2,h/2));
    const u = i % 4 / 4, v = 1 - ((i >> 2) + 1) / 8;
    this.parts.sign.uv.splice(-8, 8, u+.001,v+.001, u+.249,v+.001, u+.249,v+.124, u+.001,v+.124);
  }
  board(i, x, z, a = 0, w = 3) {
    for (const d of [-0.36, 0.36]) {
      const u = x + w * d * cos(a) + 0.15 * sin(a), v = z + w * d * sin(a) - 0.15 * cos(a);
      this.rod('rail', [u, 0.08, v], [u, 1.62, v], 0.055, 0.045, 5);
    }
    this.sign(i, x, 1.62, z, w, a);
  }
  // The repeated flower borders are four triangles per flower. Alternate
  // the leaf and petal planes to keep their colour visible at eye height.
  bed(x, z, w, d, colour, count = 40) {
    this.box('leaf', x, 0.1, z, w, 0.28, d);
    for (let i = 0; i < count; i++) {
      const u = x + w * (i * 0.618034 % 1 - 0.5), v = z + d * (i * 0.26373 % 1 - 0.5);
      const y = 0.6 + 0.08 * sin(i * 7.31);
      this.quad('green', [u-.06,.34,v], [u+.06,.34,v], [u+.11,y,v-.11], [u-.13,y,v+.1]);
      for (const s of [-1, 1]) this.quad(i % 11 ? colour : 'ivory',
        [u-.047,y-.08,v-.04*s], [u+.047,y-.08,v+.04*s],
        [u+.128,y+.12,v+.12*s], [u-.128,y+.12,v-.12*s]);
    }
  }
  lantern(x, z) {
    this.lathe('rail', x, z, 0.09, [[.2,0],[.17,.37],[.085,.46],[.05,3.2],[.24,3.33]], 6);
    this.lathe('light', x, z, 3.41, [[.196,0],[.27,.45]], 6);
    this.lathe('rail', x, z, 3.86, [[.34,0],[.08,.22],[0,.4]], 6);
    this.floor('lampPool', x, z, 10, 10, 0.246);
  }
  // Merge flat swatches into one vertex-colour draw per zone. Don't
  // alter the shared palette; textures and luminous materials stay live.
  commit(local, ground = true) {
    const group = new T.Group();
    if (this.trees) group.userData.trees = this.trees;
    const tint = { pos: [], idx: [], rgb: [] };
    for (const [key, p] of Object.entries(this.parts)) {
      const mat = mats[key];
      if (!mat?.isMeshLambertMaterial || mat.map || mat.transparent || local[key] ||
          mat.emissive.getHex() || mat.onBeforeCompile !== T.Material.prototype.onBeforeCompile) continue;
      const offset = tint.pos.length / 3;
      for (let i = 0; i < p.pos.length; i += 3) {
        tint.pos.push(p.pos[i], p.pos[i+1], p.pos[i+2]);
        tint.rgb.push(mat.color.r, mat.color.g, mat.color.b);
      }
      for (const index of p.idx) tint.idx.push(index + offset);
      delete this.parts[key];
    }
    if (tint.pos.length) this.parts.tint = tint;
    for (const [key, p] of Object.entries(this.parts)) {
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(p.pos, 3));
      if (p.uv) g.setAttribute('uv', new T.Float32BufferAttribute(p.uv, 2));
      if (p.rgb) g.setAttribute('color', new T.Float32BufferAttribute(p.rgb, 3));
      g.setIndex(p.idx);
      if (!ground) g.computeVertexNormals();
      const m = mesh(group, g, local[key] || mats[key]);
      m.name = key;
      m.castShadow = ['tint', 'bond', 'stucco', 'carved'].includes(key);
    }
    if (ground) groundGroup(group, 0, 0, [mats.pavers, mats.walk, mats.porcelain,
      mats.poolTile, local.ripple, mats.lampPool, mats.shadow, mats.sidewalk]);
    this.parts = {};
    return group;
  }
}
