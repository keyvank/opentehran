import * as T from '../vendor/three.module.min.js';
import { graphic, lambert, mats, polygon } from '../scenery.js';
import { beam } from '../architecture.js';
import { Plaza, tau } from '../plaza.js';
import { groundGroup, height } from '../terrain.js';
import { at, pair } from './goftogu-plan.js';

const { sin, cos, PI } = Math;
const colours = {
  iron: 0x233d40, earth: 0x985434, plum: 0x842750, russet: 0xb6482e, red: 0xcb3028,
  wood: 0xc4814c, coffee: 0x512d25, green: 0x326232, moss: 0x558634, leaf: 0x7ca339,
  lime: 0xa2bd47, spruce: 0x194336, drift: 0x737572, granite: 0x96897b, sand: 0xceaa82,
  clay: 0xbb6644, buff: 0xe9bb83, white: 0xfffcf4, ivory: 0xffeac4, pale: 0xe5ddd0,
  gold: 0xf1af3e, brass: 0xc38647, bronze: 0x615246, patina: 0x3e756a, slate: 0x243945,
  steel: 0x8c9da1, panel: 0xb8c6c8, sea: 0x21818c, jade: 0x21c3bd, blue: 0x174c8f,
  pink: 0xfaabb9, coral: 0xed4e64, wine: 0xa02242, velvet: 0x8e255c, violet: 0x9b70cf,
};
const labels = {
  park: ['بوستان گفت‌وگو', 'GOFT-O-GU PARK  ·  Gisha'],
  hall: ['نمایشگاه‌های شهرداری تهران', 'TEHRAN MUNICIPALITY EXHIBITION'],
  show: ['نمایشگاه گل و گیاه', 'FLOWER & PLANT EXHIBITION'],
  roses: ['گل رز', 'Roses'], tulip: ['لاله و سنبل', 'Tulips & hyacinths'],
  citrus: ['نهالستان', 'Fruit trees'], plant: ['گل‌های آپارتمانی', 'House plants'],
  herbs: ['گیاهان دارویی', 'Medicinal plants'], iris: ['زنبق', 'Irises'],
  gallery: ['نگارستان شهر', 'Negarestan-e Shahr'],
  stage: ['آمفی تئاتر روباز', 'Open-air theatre'],
  books: ['کتابفروشی نشر شهر', 'Shahr Bookshop'],
  skate: ['زمین اسکیت', 'Skating rink'], persia: ['باغ ایرانی', 'Persian Garden'],
  bolivar: ['سیمون بولیوار', 'Simón Bolívar'],
  saadi: ['سعدی', 'Saadi'], rudaki: ['رودکی', 'Rudaki'],
  amir: ['امیرکبیر', 'Amir Kabir'], sanati: ['محمدعلی صنعتی', 'Mohammad Ali Sanati'],
  french: ['باغ فرانسوی', 'French Garden'], lake: ['دریاچه گفتگو', 'Goft-o-gu Lake'],
  cafe: ['کافه رستوران گفتگو', 'Goft-o-gu Café Restaurant'],
  shemroon: ['کافه شمرون', 'Café Shemroon'], tea: ['چای و دمنوش', 'Tea & infusions'],
  japan: ['باغ ژاپنی', 'Japanese Garden'], england: ['باغ انگلیسی', 'English Garden'],
  italy: ['باغ ایتالیایی', 'Italian Garden'], mary: ['مریم مقدس', 'Mary  ·  Peace & Friendship'],
  gardens: ['باغ‌های جهان', '↑  World gardens'], metro: ['مترو و نمایشگاه', 'Metro  ·  Exhibition  ↑'],
};
const ids = Object.keys(labels);
function signboard(c) {
  ids.forEach((key, i) => {
    c.save();
    c.translate(i % 3 * 448, Math.floor(i / 3) * 112);
    c.fillStyle = i > 0 && i < 9 ? '#892249' : i >= 14 && i < 19 ? '#59372c' : '#054a47';
    c.fillRect(0, 0, 448, 112);
    c.lineWidth = 2;
    c.strokeStyle = '#e0ad5d';
    c.strokeRect(6, 6, 436, 100);
    for (let j = 0; j < 8; j++) {
      const a = j * PI / 4;
      c.fillStyle = j % 2 ? '#f28477' : '#ffbd5f';
      c.beginPath();
      c.ellipse(42 + 15 * cos(a), 54 + 15 * sin(a), 11, 5, a, 0, tau);
      c.fill();
    }
    c.fillStyle = '#fff6db';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = 'bold 42px Vazir, sans-serif';
    c.fillText(labels[key][0], 249, 37, 344);
    c.font = 'bold 24px Inter, sans-serif';
    c.fillText(labels[key][1], 249, 80, 352);
    c.restore();
  });
}

// Each crossed clump carries a handful of different blooms. Draw the small
// petals and veined leaves once; even a full carpet only needs one draw.
function nursery(c) {
  const swatches = [
    ['#bf112e','#ff4453'], ['#ee7a04','#ffdf36'], ['#a72f70','#ff7bac'],
    ['#7653af','#c2a6ff'], ['#efdfb6','#fffdfb'], ['#cd4312','#ff9954'],
    ['#44133a','#a1457a'], ['#32753a','#a8c454'],
  ];
  const ellipse = (x,y,w,h,t,ink) => {
    c.fillStyle = ink;
    c.beginPath(); c.ellipse(x,y,w,h,t,0,tau); c.fill();
  };
  swatches.forEach(([dark, light], i) => {
    c.save();
    c.translate(i * 144,0);
    c.beginPath(); c.rect(3,3,138,186); c.clip();
    for (let j = 0; j < 18; j++) {
      const x = 70 + 59 * sin(j * 2.4), y = 116 + 53 * cos(j * 1.2);
      ellipse(x,y,10,42,sin(j * 4.1),['#365e20','#56822f','#749a40'][j % 3]);
    }
    for (let j = 0; j < 5; j++) {
      const x = 19 + 26 * j, y = 25 + 20 * (1 + sin(3.9 * j + i));
      c.strokeStyle = '#689234'; c.lineWidth = 4;
      c.beginPath(); c.moveTo(72,189); c.quadraticCurveTo(x,y + 45,x,y); c.stroke();
      for (const s of pair) {
        ellipse(x + 10 * s,y + 55,8,34,s * 0.53,'#79a441');
        ellipse(x + 10 * s,y + 55,2,31,s * 0.53,'#a5bf4a');
      }
      if (i === 0 || i === 6) {
        ellipse(x,y,15,19,0,dark);
        for (const s of pair) ellipse(x + 6 * s,y,7,18,0.28 * s,light);
        ellipse(x,y + 5,7,15,0,dark);
      } else {
        for (let k = 0; k < 10; k++) {
          const a = tau * k / 10;
          ellipse(x + 10 * cos(a),y + 10 * sin(a),10,6,a,k % 2 ? light : dark);
        }
        ellipse(x,y,7,7,0,i === 7 ? dark : '#ecaa35');
        ellipse(x - 2,y - 2,3,3,0,i === 7 ? light : '#ffffb4');
      }
    }
    c.restore();
  });
}

export function palette() {
  if (mats.goftStone) return;
  mats.goftStone = lambert(0xffffff,null,{ vertexColors: true });
  mats.goftFlowers = lambert(0xffffff,graphic(1152,192,nursery),{ alphaTest: 0.42 });
  mats.goftType = new T.MeshBasicMaterial({ map: graphic(1344,1120,signboard) });
  mats.goftJet = mats.spray.clone();
  mats.goftGlass = lambert(0x9bb7ba,mats.walk.map,{ emissive: 0x74968e });
  mats.goftCarpet = lambert(0xe95265,mats.walk.map);
}

// A local coordinate frame for rotating a whole building, path or bed.
// Rigid details (e.g. arches) stay plumb on Gisha's steep cross-slope.
export class Garden extends Plaza {
  constructor(low) {
    super({});
    this.low = low;
    this.jets = [];
  }
  frame([x,z,a], build, level = false) {
    const offsets = {};
    for (const [k,p] of Object.entries(this.parts)) offsets[k] = p.pos.length;
    const nt = this.trees?.length || 0;
    build();
    const c = cos(a), s = sin(a), h = level ? height(x,z) : 0;
    for (const [key,{pos}] of Object.entries(this.parts)) {
      for (let i = offsets[key] || 0; i < pos.length; i += 3) {
        const u = pos[i], v = pos[i+2];
        const ax = pos[i] = x + c * u - s * v, az = pos[i+2] = z + s * u + c * v;
        if (level && pos[i+1] > 0.18) pos[i+1] += h - height(ax,az);
      }
    }
    if (this.trees) for (let i = nt; i < this.trees.length; i++) {
      const t = this.trees[i];
      [t[0],t[1]] = at([x,z,a],t[0],t[1]);
    }
  }
  sign(key, x, y, z, width, angle = 0) {
    const i = ids.indexOf(key), w = width / 2, h = width / 8;
    const p = (s,d) => [x + cos(angle) * s, d, z + sin(angle) * s];
    this.quad('goftType',p(-w,y-h),p(w,y-h),p(w,y+h),p(-w,y+h));
    const u = i % 3 / 3, v = 1 - Math.floor(i/3) / 10;
    this.parts.goftType.uv.splice(-8,8,u+0.001,v-0.099,u+0.332,v-0.099,u+0.332,v-0.001,u+0.001,v-0.001);
  }
  board(key,x,z,a = 0,w = 3.2) {
    this.frame([x,z,a], () => {
      for (const s of pair) this.box('iron',s*w*0.39,0,0,0.07,1.67,0.08);
      this.box('brass',0,1.37-w/8,0,w+0.09,w/4+0.06,0.095);
      this.sign(key,0,1.4,0.051,w);
      this.sign(key,0,1.4,-0.051,w,PI);
    });
  }
  light(x,z,h = 3.65) {
    this.lathe('iron',x,z,0,[[0.17,0],[0.12,0.44],[0.061,0.57],[0.052,h-0.28],[0.18,h-0.18]],6);
    this.lathe('light',x,z,h,[[0.12,-0.24],[0.24,-0.07],[0.24,0.1],[0.09,0.23],[0,0.24]],7);
    this.floor('lampPool',x,z,10,10,0.214);
  }
  walk(path,w = 3.4,y = 0.074,key = 'walk') {
    // Narrow terracotta edge, stone middle strip.
    for (let i = 1; i < path.length; i++) {
      this.road(path[i-1],path[i],w+0.46,y,'pavers');
      this.road(path[i-1],path[i],w,y+0.009,key);
    }
  }
  carpet(key,x,z,w,d,a = 0,y = 0.11) {
    const q = (s,t) => {
      const [u,v] = at([x,z,a],s*w/2,t*d/2);
      return [u,y,v];
    };
    this.quad(key,q(-1,1),q(1,1),q(1,-1),q(-1,-1),w/3,d/3);
  }
  tuft(x,z,id,h = 0.58,y = 0.17,a = 0) {
    const w = h * 0.48;
    for (const k of [a,a+PI/2]) {
      const u = w*cos(k), v = w*sin(k);
      this.quad('goftFlowers',[x-u,y,z-v],[x+u,y,z+v],[x+u,y+h,z+v],[x-u,y+h,z-v],
        0.124,1,id/8+0.0005);
    }
  }
  bed(x,z,rx,rz,id,a = 0,scale = 1) {
    // Elliptical border with a spiral planting (no visible rows or random holes).
    const t = [x,z,a], n = Math.min(this.low ? 70 : 128,
      Math.ceil(rx * rz * (this.low ? 7 : 12) / scale ** 2));
    const p = j => at(t,rx*cos(j*tau/16),rz*sin(j*tau/16));
    polygon(this,'green',Array.from({length:16},(_,i) => p(i)),0.24,3);
    for (let j = 0; j < 16; j++) this.wall('green',p(j),p(j+1),0.025,0.222);
    for (let i = 0; i < n; i++) {
      const r = Math.sqrt((i + 0.4) / n), b = i * 2.4;
      const [u,v] = at(t,rx*r*cos(b),rz*r*sin(b));
      this.tuft(u,v,i%13 ? id : 4,(0.53+0.16*(1-r)+0.089*sin(i*7.7))*scale,0.15,b);
    }
  }
  hedge(x,z,w,d,h = 0.63) {
    this.box('green',x,0.04,z,w,h,d);
    this.box('moss',x,h,z,w-0.04,0.12,d-0.04);
  }
  pot(x,z,id,y = 0.12,s = 1) {
    this.lathe('clay',x,z,y,[[0.19*s,0],[0.29*s,0.36*s],[0.33*s,0.37*s],
      [0.33*s,0.46*s],[0.09*s,0.46*s]],8);
    this.tuft(x,z,id,0.79*s,y+0.35*s,x);
  }
  // Two ribbons follow each arc. Record only the vertical throw so the
  // pulse never moves either end or a nozzle out of its terrain triangle.
  jet(x,z,u,v,h,y = 0.25,thick = 0.049) {
    const start = (this.parts.goftJet?.pos.length || 0)/3, steps = this.low ? 7 : 11;
    const rises = [];
    for (const j of [0,1]) {
      const point = (t,s) => {
        const dy = 4*h*t*(1-t), w = thick*s*(1+0.6*t);
        rises.push(dy);
        return [x+(u-x)*t+(j?w:0),y+dy,z+(v-z)*t+(j?0:w)];
      };
      for (let k = 0; k < steps; k++) {
        const r = k/steps, t = (k+1)/steps;
        this.quad('goftJet',point(r,-1),point(r,1),point(t,1),point(t,-1));
      }
    }
    this.jets.push({ start, rises, phase: x*0.56 + z*0.29 });
    this.ring('light',u,v,y+0.018,0.23,0.21,0.041,9);
  }
  pool(x,z,r,n = 10,h = 2.1) {
    this.disc('porcelain',x,z,0.03,r,r,0.38,36);
    this.disc('poolTile',x,z,0.41,r-0.26,r-0.26,0.025,36);
    this.ring('ivory',x,z,0.451,r+0.05,r+0.05,0.29,36);
    this.ring('jade',x,z,0.45,r-0.27,r-0.27,0.074,36);
    for (let i = 0; i < n; i++) {
      const a = tau*i/n, u = r*cos(a), v = r*sin(a);
      this.jet(x+u*0.79,z+v*0.79,x+u*0.15,z+v*0.15,h*(i%2 ? 0.76 : 1),0.47);
      this.disc('light',x+u*0.79,z+v*0.79,0.45,0.09,0.09,0.07,6);
    }
  }
  lake(outline) {
    polygon(this,'poolTile',outline,0.092,4.3);
    outline.forEach((p,i) => {
      const a = outline[(i+1)%outline.length];
      beam(this,'pale',[p[0],0.13,p[1]],[a[0],0.13,a[1]],0.34,0.22);
    });
  }
  finish(g) {
    // Collapse solid pigments (including Plaza's revolution meshes) before
    // uploading. Keep the shared tiled, cutout and night materials separate.
    const all = { pos:[],idx:[],uv:[],tint:[] };
    for (const [key,p] of Object.entries(this.parts)) {
      if (!Object.hasOwn(colours,key)) continue;
      const c = new T.Color(colours[key]), base = all.pos.length/3;
      for (const f of p.pos) all.pos.push(f);
      for (const f of p.uv) all.uv.push(f);
      for (const f of p.idx) all.idx.push(base+f);
      for (let i = 0; i < p.pos.length; i += 3) all.tint.push(c.r,c.g,c.b);
      delete this.parts[key];
    }
    this.parts.goftStone = all;
    super.finish(g);
    groundGroup(g,0,0,[mats.walk,mats.pavers,mats.porcelain,mats.shadow,
      mats.lampPool,mats.poolTile,mats.goftCarpet,mats.grass]);
    const m = g.children.find(m => m.material === mats.goftJet);
    if (!m) return;
    const p = m.geometry.getAttribute('position'), initial = p.array.slice();
    p.setUsage(T.DynamicDrawUsage);
    const jets = this.jets;
    return time => {
      for (const {start,rises,phase} of jets) {
        const pulse = 0.145*sin(time*0.0026+phase) + 0.068*sin(time*0.0043-phase);
        for (let i = 0; i < rises.length; i++)
          p.setY(start+i,initial[(start+i)*3+1]+pulse*rises[i]);
      }
      p.needsUpdate = true;
    };
  }
}
