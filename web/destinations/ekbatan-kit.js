// One local colour/emission sheet for the district, including its signs.
// Each floor is a ribbon of windows set in a weathered structural spandrel.
import * as T from '../vendor/three.module.min.js';
import { Batch, texture, lambert } from '../scenery.js';
import { drape, height } from '../terrain.js';
import { point } from './ekbatan-plan.js';

const size = 2048;
export const digit = n => String(n).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);
export const cream = 0xe7d9bb, concrete = 0xcac0ad, dark = 0x383939, iron = 0x485561;
export const saffron = 0xef9f3a, teal = 0x146e78, cedar = 0x7d492d;
export const white = 0xffffff, glow = [1984, 992, 26, 26];
export const form = [2, 514, 508, 508], pane = [516, 516, 248, 248];
export const cooler = [772, 516, 120, 120], shutter = [900, 516, 120, 248];
export const poster = [1028, 516, 248, 504], mural = [1284, 516, 632, 248];
export const entrance = [516, 772, 376, 248], vent = [900, 772, 120, 248];
export const goods = n => [1024 + (n % 4) * 256, 0, 256, 512];
const plain = [1952, 800, 64, 64];
const box = (c, ink, x, y, w, h) => {
  c.fillStyle = ink;
  c.fillRect(x, y, w, h);
};
function paint(c, e) {
  let state = 130475;
  const rand = () => (state = state * 16807 % 2147483647) / 2147483647;
  const pick = a => a[Math.floor(rand() * a.length)];
  box(c, '#ffffff', 0, 0, size, size);
  box(e, '#000', 0, 0, size, size);
  box(e, '#fff0bd', 1960, 964, 88, 60);
  // Board marks, form ties, run-off stains below window reveals.
  box(c, '#e4dfd6', 0, 0, 1024, 1024);
  for (let i = 0; i < 7200; i++) {
    const x = rand() * 1024, y = rand() * 1024;
    box(c, i % 2 ? '#4a413610' : '#fdfbf335', x, y, 0.6 + rand() * 3, 5 + rand() * 64);
  }
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
    const x = i * 128, y = j * 128;
    box(c, '#584e3f88', x, y, 1, 128);
    box(c, '#554733ac', x, y, 128, 1);
    box(c, '#ffffff90', x + 1, y + 1, 126, 1.5);
    for (const u of [10, 118]) for (const v of [13, 118])
      box(c, '#6d665c', x + u, y + v, 2, 2);
    if (j >= 4) continue;
    box(c, '#1b1b19', x, y + 17, 128, 65);
    const lit = rand() < 0.39;
    const inside = pick(['#24303b', '#60717c', '#85837b', '#64747c', '#434449']);
    const blind = pick(['#ddd1bc', '#86989b', '#d2ab89', '#a5b8bf']);
    const lamps = pick(['#edba7c', '#ffdda4', '#bddbe8', '#ffd29e']);
    for (let k = 0; k < 4; k++) {
      const u = x + 3 + 31 * k;
      box(c, inside, u, y + 20, 28, 59);
      if (lit) box(e, lamps, u + 2, y + 25, 24, 51);
      if (k === 0 || k === 3 || rand() < 0.34) {
        const n = Math.round(rand() * 23) + 3;
        box(c, blind, u + (k === 3 ? 28 - n : 1), y + 23, n, 55);
        for (let s = 1; s < n; s += 4)
          box(c, '#372d2452', u + (k === 3 ? 28 - n : 1) + s, y + 24, 1, 53);
      }
      box(c, '#17181670', u, y + 21, 28, 13);
      box(c, '#27292a', u, y + 35, 29, 2);
      box(e, '#000', u, y + 35, 29, 2);
      box(c, '#b7c8ce4a', u + 3, y + 38, 21, 19);
    }
    box(c, '#fff7de', x, y + 82, 128, 2);
    box(c, '#5547366b', x, y + 84, 128, 4);
    if (rand() < 0.32) {
      box(c, '#604734', x + 12, y + 72, 39, 9);
      for (let a = 0; a < 22; a++)
        box(c, pick(['#506026', '#486638', '#d64838']), x + 12 + rand() * 36, y + 65 + rand() * 9, 4, 5);
    }
  }
  // Transom, revolving glass door and silver curtain wall.
  for (const [x, y, w, h] of [pane, entrance]) {
    const g = c.createLinearGradient(x, y, x + w * 0.4, y + h);
    for (const [i, color] of ['#395364','#8499a5','#3d515c','#203442','#52616b'].entries())
      g.addColorStop(i / 4, color);
    box(c, g, x, y, w, h);
    for (let i = 0; i <= 4; i++) {
      box(c, '#232938', x + i * w / 4 - 3, y, 6, h);
      box(c, '#b4c6cf', x + i * w / 4, y, 2, h);
    }
    for (const i of [0, 0.25, 0.97]) box(c, '#2b343a', x, y + i * h, w, 5);
    if (w > 300) {
      box(c, '#eadab6aa', x, y + 141, w, 12);
      for (const s of [-1, 1]) box(c, '#fce5b0', x + w / 2 + s * 12, y + 105, 5, 78);
      for (let i = 0; i < 4; i++) box(e, '#996336', x + i * w / 4 + 8, y + 11, w / 4 - 16, 44);
    }
  }
  for (const [x, y, w, h] of [vent, shutter]) {
    box(c, '#464a4d', x, y, w, h);
    for (let j = 0; j < h; j += 9) {
      box(c, '#a8afb0', x, y + j, w, 6);
      box(c, '#f8ead6', x, y + j, w, 2);
    }
  }
  box(c, '#ebeae2', 772, 516, 120, 120);
  c.fillStyle = '#303d40';
  c.beginPath(); c.arc(822, 576, 42, 0, 7); c.fill();
  for (let i = -38; i <= 38; i += 5)
    box(c, '#c2bfb0', 822 + i, 534, 2, 84);
  box(c, '#2a7b98', 870, 527, 18, 8);
  // Shop windows: books and records, food jars, stacked textiles and toys.
  for (let n = 0; n < 4; n++) {
    const x = 1024 + n * 256;
    box(c, '#28292c', x, 0, 256, 512);
    box(e, '#754c30', x + 5, 60, 246, 422);
    for (let row = 0; row < 5; row++) {
      const y = 124 + row * 84;
      box(c, '#d7b384', x + 7, y, 242, 7);
      box(c, '#f6eddb', x + 8, y + 1, 241, 2);
      box(e, '#ffbe64', x + 8, y, 241, 4);
      for (let u = 12; u < 218; u += 14 + n * 9) {
        const h = Math.round(37 + rand() * 33);
        const ink = pick(['#5e93a3','#fece65','#ec7545','#6c8447','#c7483e','#d1d8ce','#87535c']);
        box(c, ink, x + u, y - h, 11 + n * 8, h);
        box(c, '#fff5ce', x + u + 1, y - h + 8, 8 + n * 8, 6);
        box(c, '#2623354f', x + u, y - 11, 10 + n * 8, 10);
      }
    }
    box(c, '#98c5d73d', x + 4, 0, 248, 492);
    for (const i of [0, 125, 250]) box(c, '#47474b', x + i, 0, 6, 512);
    box(c, '#fff9dc', x + 15, 23, 222, 8);
    box(e, '#ffebc1', x + 15, 23, 222, 8);
  }
  // An original painted skyline for the lift cores and the cinema.
  function art([x, y, w, h], cinema) {
    box(c, cinema ? '#202542' : '#276e83', x, y, w, h);
    c.fillStyle = cinema ? '#f07848' : '#f7be54';
    c.beginPath(); c.arc(x + 0.62*w, y + 0.36*h, Math.min(w, h) * 0.289, 0, 7); c.fill();
    for (let i = 0; i < 4; i++) {
      c.fillStyle = ['#e9dcb6','#d37450','#2c444d','#132634'][i];
      c.beginPath(); c.moveTo(x, y + h);
      for (let j = 0; j <= 10; j++)
        c.lineTo(x + w * j / 10, y + h * (0.25 + 0.137 * i + 0.27 * rand()));
      c.lineTo(x + w, y + h); c.fill();
    }
    if (cinema) {
      c.fillStyle = '#ffdb92'; c.textAlign = 'center'; c.font = 'bold 48px Vazir';
      c.fillText('تهران', x + w / 2, y + h - 49, 220);
    }
  }
  art(mural, false); art(poster, true);
}

export function palette() {
  function canvas() {
    const el = document.createElement('canvas');
    el.width = el.height = size;
    return el.getContext('2d');
  }
  const c = canvas(), e = canvas(), labels = new Map();
  paint(c, e);
  const map = texture(c.canvas), emissiveMap = texture(e.canvas);
  const material = lambert(white, map, { vertexColors: true, emissive: white, emissiveMap });
  function label(fa, en, bg = '#1c5269') {
    const key = fa + en + bg;
    if (labels.has(key)) return labels.get(key);
    const i = labels.size;
    const x = i % 6 * 340, y = 1024 + Math.floor(i / 6) * 80;
    const region = [x + 2, y + 2, 336, 76];
    for (const ctx of [c, e]) {
      box(ctx, ctx === c ? bg : '#272228', x, y, 340, 80);
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#fff6dc';
      ctx.font = 'bold 34px Vazir, sans-serif';
      ctx.direction = 'rtl'; ctx.fillText(fa, x + 170, y + 23, 309);
      ctx.font = 'bold 20px Inter, sans-serif';
      ctx.direction = 'ltr'; ctx.fillText(en, x + 170, y + 60, 316);
      box(ctx, '#f4ba52', x + 7, y + 6, 3, 68);
      box(ctx, '#f4ba52', x + 330, y + 6, 3, 68);
    }
    labels.set(key, region);
    map.needsUpdate = emissiveMap.needsUpdate = true;
    return region;
  }
  return { material, label };
}

// Keep the big structural faces and their detail layer separate. World Y is
// absolute throughout, so upper floors don't bend when crossing DEM cells.
export class Draw {
  constructor(kit) {
    this.kit = kit;
    this.pos = [];
    this.uv = [];
    this.rgb = [];
    this.idx = [];
    this.ink = new T.Color();
    this.ground = new Batch();
  }
  use(f) { this.f = f; }
  p(x, y, z) {
    const f = this.f;
    return [f.x + x * f.c - z * f.s, y, f.z + x * f.s + z * f.c];
  }
  y(x = 0, z = 0) { return height(...point(this.f, x, z)); }
  quad(color, a, b, c, d, tile = plain) {
    const [x, y, w, h] = tile, i = this.pos.length / 3;
    const l = (x + 0.6) / size, r = (x + w - 0.6) / size;
    const t = 1 - (y + 0.6) / size, v = 1 - (y + h - 0.6) / size;
    this.uv.push(l, v, r, v, r, t, l, t);
    const { r: red, g, b: blue } = this.ink.setHex(color);
    for (const p of [a, b, c, d]) {
      this.pos.push(...this.p(...p));
      this.rgb.push(red, g, blue);
    }
    this.idx.push(i, i + 1, i + 2, i, i + 2, i + 3);
  }
  wall(color, x, y, z, w, h, tile, s = 1) {
    const a = x - w * s / 2, b = x + w * s / 2;
    this.quad(color, [a,y,z], [b,y,z], [b,y+h,z], [a,y+h,z], tile);
  }
  floor(color, x, y, z, w, d, tile) {
    this.quad(color, [x-w/2,y,z+d/2], [x+w/2,y,z+d/2],
      [x+w/2,y,z-d/2], [x-w/2,y,z-d/2], tile);
  }
  box(color, x, y, z, w, h, d, tile, bottom = false) {
    this.floor(color, x, y + h, z, w, d, tile);
    if (bottom) this.floor(color, x, y, z, w, d, tile);
    for (const s of [-1, 1]) {
      this.wall(color, x, y, z + s*d/2, w, h, tile, s);
      const u = x + w*s/2, a = z + d*s/2, b = z - d*s/2;
      this.quad(color, [u,y,a], [u,y,b], [u,y+h,b], [u,y+h,a], tile);
    }
  }
  // A beam between arbitrary local points, including inclined braces.
  beam(color, a, b, w, h = w) {
    const dx = b[0]-a[0], dz = b[2]-a[2], n = Math.hypot(dx, dz);
    if (n < 0.0001)
      return this.box(color, a[0], Math.min(a[1], b[1]), a[2], w, Math.abs(b[1]-a[1]), h);
    const p = (t,i,j) => [t[0]-i*dz*w/(2*n), t[1]+j*h/2, t[2]+i*dx*w/(2*n)];
    for (const s of [-1,1]) {
      this.quad(color, p(a,s,-1), p(b,s,-1), p(b,s,1), p(a,s,1));
      this.quad(color, p(a,-1,s), p(b,-1,s), p(b,1,s), p(a,1,s));
    }
  }
  sign(x, y, z, w, h, fa, en, bg, s = 1) {
    this.wall(white, x, y, z, w, h, this.kit.label(fa, en, bg), s);
  }
  pad(key, x, z, w, d, y, repeat) {
    this.ground.quad(key, this.p(x-w/2,y,z+d/2), this.p(x+w/2,y,z+d/2),
      this.p(x+w/2,y,z-d/2), this.p(x-w/2,y,z-d/2), repeat ? w/repeat : 1, repeat ? d/repeat : 1);
  }
  tree(x, z, h, kind = 'plane') {
    this.ground.tree(...point(this.f, x, z), h, kind, 0.15);
  }
  finish(parent, cast = false) {
    if (this.idx.length) {
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(this.pos, 3));
      g.setAttribute('uv', new T.Float32BufferAttribute(this.uv, 2));
      g.setAttribute('color', new T.Float32BufferAttribute(this.rgb, 3));
      g.setIndex(this.idx);
      g.computeVertexNormals();
      const m = new T.Mesh(g, this.kit.material);
      m.castShadow = cast;
      m.receiveShadow = true;
      parent.add(m);
    }
    const start = parent.children.length;
    this.ground.finish(parent);
    for (let i = start; i < parent.children.length; i++) drape(parent.children[i].geometry);
  }
}

export function lamp(b, x, z) {
  const y = b.y(x, z);
  b.box(iron, x, y, z, 0.18, 3.46, 0.18);
  b.box(dark, x, y, z, 0.34, 0.52, 0.34);
  b.box(dark, x, y+3.36, z, 0.66, 0.09, 0.66);
  b.box(white, x, y+3.45, z, 0.51, 0.38, 0.51, glow);
  b.box(iron, x, y+3.83, z, 0.71, 0.14, 0.71);
  b.pad('lampPool', x, z, 10, 10, 0.183);
}
export function bench(b, x, z, s = 1) {
  const y = b.y(x, z);
  for (const u of [-0.8, 0.8]) {
    b.box(iron, x+u, y, z, 0.12, 0.58, 0.53);
    b.box(iron, x+u, y+0.56, z-s*0.25, 0.07, 0.52, 0.07);
  }
  for (let i = 0; i < 4; i++)
    b.box(cedar, x, y+0.58, z+(i-1.5)*0.15, 2.2, 0.075, 0.132);
  for (const v of [0.83, 1.02]) b.box(cedar, x, y+v, z-s*0.22, 2.2, 0.15, 0.07);
  b.pad('shadow', x, z, 3.6, 1.45, 0.165);
}
export function lightStrip(b, x, y, z, w) {
  b.box(iron, x, y, z, w + 0.16, 0.12, 0.3);
  b.box(white, x, y - 0.07, z, w, 0.08, 0.245, glow, true);
}
