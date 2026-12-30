import * as T from '../vendor/three.module.min.js';
import { Batch, graphic, lambert, mats } from '../scenery.js';
import { Plaza, tau } from '../plaza.js';
import { beam } from '../architecture.js';
import { height, groundGroup } from '../terrain.js';
import { frame } from './jamshidieh-layout.js';

const { sin, cos } = Math;
export const stone = [0x938776, 0x7d7770, 0xa59c90, 0x847970, 0x968d83, 0xb5ab94];
export const green = 0x17654a, timber = 0x6b3b27, brass = 0xdaa355;
export const at = ([x, z], y) => [x, y, z];
export const on = ([x, z], h) => [x, height(x, z) + h, z];

export function random(seed) {
  let state = seed | 0;
  return () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return (state >>> 0) / 4294967296;
  };
}

const labels = {
  park: ['بوستان سنگی جمشیدیه', 'Jamshidieh Stone Park'],
  south: ['ورودی جنوبی', 'South Gate'],
  east: ['ورودی شرقی', 'East Gate'],
  west: ['خیابان کلک‌چال', 'Kolakchal Street'],
  north: ['دروازه کوهستان', 'Mountain Gate'],
  amph: ['آمفی‌تئاتر جمشیدیه', 'Open-air Theatre'],
  art: ['نگارخانه جمشیدیه', 'Jamshidieh Art House'],
  birds: ['پرندگان سنگی', 'Stone Birds'],
  hands: ['آبخوری', 'Drinking Fountain'],
  falls: ['آبشار جمشیدیه', 'Jamshidieh Waterfall'],
  lake: ['دریاچه جمشیدیه', 'Jamshidieh Lake'],
  coffee: ['رستوران و کافه جمشیدیه', 'Jamshidieh Restaurant & Café'],
  rush: ['چای و نبات', 'Tea & rock sugar'],
  city: ['چشم‌انداز تهران', 'Tehran · South'],
  garden: ['باغ سنگی فردوسی', 'Ferdowsi Stone Garden'],
  verse: ['توانا بود هر که دانا بود', 'Knowledge brings strength · Ferdowsi'],
  yurt: ['خانه اقوام ترکمن', 'Turkmen Restaurant'],
  pass: ['تنگ حصارک', 'Tang-e Hesarak'],
  trail: ['مسیر صعود به کلک‌چال', 'Kolakchal Trail  ↑'],
  turn: ['دریاچه و آبشار', 'Lake & Waterfall  ↑'],
  turnWest: ['باغ فردوسی', '←  Ferdowsi Garden'],
  goat: ['بز کوهی', 'Mountain Goat'],
  stairs: ['پلکان سنگی', 'Stone Steps'],
  tent: ['رستوران ترکمنی', 'Turkmen Restaurant  ↑'],
  picnic: ['آلاچیق جمشیدیه', 'Picnic Pavilion'],
  kolak: ['مسیر کلک‌چال', 'Kolakchal Trail  →'],
};
const keys = Object.keys(labels);
const rows = Math.ceil(keys.length / 2);

function signs(c) {
  for (const [i, id] of keys.entries()) {
    const [fa, en] = labels[id], gold = '#fac278';
    c.save();
    c.translate(i % 2 * 512, Math.floor(i / 2) * 128);
    c.fillStyle = ['garden', 'yurt', 'rush', 'coffee', 'tent'].includes(id) ? '#722e22' : '#103e35';
    c.fillRect(0, 0, 512, 128);
    c.strokeStyle = gold;
    c.lineWidth = 2.4;
    c.strokeRect(7, 7, 498, 114);
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = '#fff6db';
    c.font = 'bold 47px Vazir';
    c.fillText(fa, 256, 43, 456);
    c.fillStyle = gold;
    c.font = 'bold 29px Inter';
    c.fillText(en, 256, 94, 477);
    c.restore();
  }
}

// Each corner is shared by neighbouring flags; the field repeats at the
// tile boundary. A second narrow highlight picks out the chipped upper edge.
function flags(c) {
  const rand = random(837);
  const knots = Array.from({ length: 64 }, () => [(rand() - 0.5) * 37, (rand() - 0.5) * 39]);
  function knot(i, j) {
    const [u, v] = knots[(j % 8) * 8 + i % 8];
    return [64 * i + u, 64 * j + v];
  }
  c.fillStyle = '#625f58';
  c.fillRect(0, 0, 512, 512);
  for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) {
    const points = [knot(i, j), knot(i+1, j), knot(i+1, j+1), knot(i, j+1)];
    c.fillStyle = ['#b2a898','#a49d92','#98938a','#c4b8a8','#8e8982','#beb9ad'][Math.floor(rand()*6)];
    for (const dx of [-512, 0, 512]) for (const dz of [-512, 0, 512]) {
      if (dx && i > 0 && i < 7 || dz && j > 0 && j < 7) continue;
      c.beginPath();
      for (let n = 0; n < 4; n++) for (const k of [3, 1]) {
        const [u, v] = points[n], [a, b] = points[(n + k) % 4];
        c.lineTo(dx + u * 0.88 + a * 0.12, dz + v * 0.88 + b * 0.12);
      }
      c.closePath();
      c.fill();
      c.lineWidth = 5;
      c.strokeStyle = '#e5d7c48a';
      c.stroke();
      c.lineWidth = 2.8;
      c.strokeStyle = '#5d554e';
      c.stroke();
    }
  }
  c.globalAlpha = 0.31;
  c.globalCompositeOperation = 'multiply';
  c.drawImage(mats.curb.map.image, 0, 0, 512, 512);
}

// One woven carpet strip used for both the saddle cushions and tent bands.
function kilim(c) {
  const cols = ['#81251c', '#ecb458', '#372438', '#d2e1cd', '#bd4931', '#28575b'];
  for (let j = 0; j < 32; j++) for (let i = 0; i < 64; i++) {
    const y = Math.min(j, 31-j), d = Math.abs(i%16 - 7.5) + 15.5 - y;
    const tone = y < 5 ? [2,1,0,3,2][y] : d > 9 ? y%2 : d > 7 ? 2 : d > 6 ? 1 :
      d > 3 ? 4 : d > 2 ? 3 : 5;
    c.fillStyle = cols[tone];
    c.fillRect(i*4, j*4, 4, 4);
  }
}

export function materials() {
  if (mats.jamStone) return;
  mats.jamStone = lambert(0xffffff, mats.curb.map, { vertexColors: true });
  mats.jamStone.color.setRGB(1.8, 1.8, 2.16);
  mats.jamFlag = lambert(0xffffff, graphic(512, 512, flags));
  mats.jamKilim = lambert(0xffffff, graphic(256, 128, kilim));
  mats.jamSigns = new T.MeshBasicMaterial({ map: graphic(1024, 128 * rows, signs) });
  const rand = random(42);
  const ripple = graphic(256, 256, c => {
    c.fillStyle = '#226761';
    c.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 750; i++) {
      const x = rand()*256, y = rand()*256;
      c.strokeStyle = i % 5 === 0 ? '#a5ded947' : i % 3 ? '#183d3b80' : '#86cdb54d';
      c.beginPath();
      c.ellipse(x,y,4+rand()*19,1+rand()*2,0,0,tau);
      c.stroke();
    }
  });
  mats.jamWater = new T.MeshStandardMaterial({ map: ripple, side: T.DoubleSide,
    roughness: 0.24, metalness: 0.26, emissive: 0x002831, emissiveIntensity: 0.36 });
  const spray = graphic(256, 512, c => {
    c.fillStyle = '#48b3c18a';
    c.fillRect(0, 0, 256, 512);
    for (let i = 0; i < 1050; i++) {
      const x = rand()*256, y = rand()*512, d = rand()**2*104+1.6;
      c.fillStyle = ['#f9ffff80','#ddffff52','#87dcf66c','#164b6c37'][i%4];
      const w = 0.9 + rand() * 5;
      c.fillRect(x,y,w,d);
      if (y+d>512) c.fillRect(x,y-512,w,d);
    }
  });
  mats.jamFalls = lambert(0xebffff, spray, { transparent: true, depthWrite: false,
    emissive: 0x23424c, opacity: 0.84 });
}

const tint = new T.Color();

// Reserve the ordinary Batch for surfaces that need terrain cuts. Everything
// else is built to absolute heights: no leaning trunks, signs or sloping roofs.
export class Garden extends Plaza {
  constructor() {
    super({});
    this.soil = new Batch();
  }
  quad(key, ...args) {
    if (typeof key !== 'number') return super.quad(key, ...args);
    super.quad('jamStone', ...args);
    const colors = this.parts.jamStone.tint ??= [];
    tint.setHex(key);
    for (let i = 0; i < 4; i++) colors.push(tint.r, tint.g, tint.b);
  }
  finish(parent) {
    const soil = new T.Group();
    this.soil.finish(soil);
    groundGroup(soil, 0, 0, soil.children.map(m => m.material));
    super.finish(parent);
    for (const m of parent.children) m.castShadow = m.material === mats.jamStone;
    parent.add(soil);
  }
  // Front faces +v. Keep the two scripts on one lit atlas.
  label(id, x, z, angle, w, y, posts = true) {
    const p = frame(x,z,angle), h = w/4;
    if (posts) for (const side of [-0.38,0.38]) {
      const [u,v] = p(w*side,-0.091), base = height(u,v);
      this.box(timber,u,base-0.1,v,0.099,y-base+0.12,0.1);
    }
    beam(this,0x522f1c,at(p(-w*0.51,-0.04),y),at(p(w*0.51,-0.04),y),0.14,h+0.065);
    this.quad('jamSigns',at(p(-w/2,0.04),y-h/2),at(p(w/2,0.04),y-h/2),
      at(p(w/2,0.04),y+h/2),at(p(-w/2,0.04),y+h/2));
    const i = keys.indexOf(id), l = i%2*0.5, t = 1-Math.floor(i/2)/rows;
    const bottom=t-1/rows+0.001;
    const uv = this.parts.jamSigns.uv;
    uv.splice(-8,8,l+0.001,bottom,l+0.499,bottom,l+0.499,t-0.001,l+0.001,t-0.001);
  }
  lamp(x, z, h = 3.18) {
    const base = height(x,z);
    this.box(green,x,base,z,0.094,h,0.094);
    this.box(0x665d52,x,base-0.09,z,0.26,0.48,0.26);
    this.lathe('light',x,z,base+h,[[0.09,-0.32],[0.31,-0.09]],6);
    this.lathe(green,x,z,base+h,[[0.4,-0.098],[0.037,0.08],[0,0.23]],6);
    this.soil.floor('lampPool',x,z,9,9,0.226);
  }
  rail(a, b, h = 0.96, color = green) {
    const n = Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/2.3);
    let prev;
    for (let i=0; i<=n; i++) {
      const p = [a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n];
      this.rod(color,on(p,0.02),on(p,h+0.11),0.052,0.045,5);
      if (i) for (const y of [0.43,h]) beam(this,color,on(prev,y),on(p,y),0.069);
      prev = p;
    }
  }
  flowers(x,z,a,d,amount=33) {
    const rand = random(x*72+z*13);
    for (let i=0; i<amount; i++) {
      const t = i*2.4, r = Math.sqrt((i+0.1)/amount);
      const u=x+a*r*cos(t), v=z+d*r*sin(t), y=height(u,v)+0.24+0.23*rand();
      for (const s of [-1,1]) {
        const p = (f,h) => [u+f,y+h,v+s*f];
        this.quad(i%3 ? 0x587831 : 0x759441,p(-0.09,-0.42),p(0.06,-0.39),p(0.25,0),p(-0.17,-0.09));
        this.quad(i%9 ? i%4 ? 0xd13857 : 0xffc72b : 0xffecdf,p(-0.03,-0.05),p(0.03,-0.05),
          p(0.097,0.095),p(-0.105,0.1));
      }
    }
  }
  // Off-centre fractured prism: irregular equator, tilted cleavage plane
  // and a recessed foot. Large stones key directly into the slope.
  rock(x,z,w,d,h,color=0x938676,y=height(x,z)-0.25,n=7) {
    const rand = random((x*85123+z*6137+h*3781)|0);
    const angle = rand()*tau, lean = (rand()-0.5)*0.45;
    const centre = [x+0.1*w,y+h,z-d*0.12], pts=[];
    for (let i=0; i<n; i++) {
      const t=angle+(i+0.28*rand())*tau/n;
      const u=cos(t)*w*(0.89+0.18*rand()), v=sin(t)*d*(0.9+0.17*rand());
      const r=0.56+rand()*0.32;
      pts.push([[x+0.77*u,y,z+0.77*v],[x+u,y+h*(0.22+0.4*rand()),z+v],
        [x+u*r+w*0.09,y+h*(0.76+0.21*rand()+cos(t)*lean),z+v*r-d*0.09]]);
    }
    for (let i=0; i<n; i++) {
      const a=pts[i], b=pts[(i+1)%n];
      for (let j=0; j<2; j++) this.quad(color,a[j],b[j],b[j+1],a[j+1],w*0.54,h*0.4);
      this.quad(color,a[2],b[2],centre,centre,w*0.63,d*0.64);
      this.quad(color,a[0],b[0],[x,y,z],[x,y,z]);
    }
  }
}
