import * as T from '../vendor/three.module.min.js';
import { Batch, graphic, lambert, mats, mesh } from '../scenery.js';
import { Plaza, tau } from '../plaza.js';
import { beam } from '../architecture.js';
import { height, groundGroup } from '../terrain.js';

// A common bilingual wayfinding system, printed once for the entire mountain.
// The notch on the left is a stylised silhouette of the three high ridges.
const labels = {
  entry: ['مجموعه ورزشی و تفریحی توچال', 'TOCHAL   •   SPORTS & RECREATION'],
  trail: ['جاده سلامتی توچال', 'HEALTH ROAD   /   BAM-E TEHRAN'],
  rest: ['استراحتگاه', 'TRAIL REST STOP'],
  valley: ['دره ولنجک', 'VELENJAK VALLEY'],
  bam: ['بام تهران', 'BAM-E TEHRAN'],
  paint: ['پینت‌بال توچال', 'TOCHAL PAINTBALL', '#913634'],
  zip: ['زیپ‌لاین توچال', 'TOCHAL ZIPLINE', '#af3426'],
  coffee: ['قهوه لمیز', 'LAMIZ   •   COFFEE', '#40241c'],
  movie: ['سینما ۵ بعدی', '5D  •  MOTION CINEMA', '#402c59'],
  sled: ['سورتمه توچال', 'TOCHAL   /   ALPINE COASTER', '#a42c21'],
  rental: ['باشگاه اسکی توچال', 'TOCHAL SKI CLUB'],
  chair: ['تله‌سیژ چشمه', 'CHESHMEH CHAIRLIFT', '#116865'],
  tickets: ['فروش بلیت', 'TICKETS   /   TOCHAL'],
  s1: ['تله‌کابین توچال • ایستگاه ۱', 'TOCHAL   /   STATION  1'],
  s2: ['تله‌کابین توچال • ایستگاه ۲', 'TOCHAL   /   STATION  2', '#903629'],
  s5: ['تله‌کابین توچال • ایستگاه ۵', 'TOCHAL   /   STATION  5', '#164f68'],
  s7: ['تله‌کابین توچال • ایستگاه ۷', 'TOCHAL   /   STATION  7', '#ad3022'],
  next: ['مسیر تله‌کابین', '1   •   2   •   5   •   7'],
  klassno: ['رستوران کلاسنو', 'KLASSNO   /   RESTAURANT', '#552b21'],
  rescue: ['ایستگاه امداد توچال', 'MOUNTAIN RESCUE', '#a01e24'],
  hotel: ['هتل توچال', 'TOCHAL  HOTEL', '#392524'],
  ski: ['پیست اسکی توچال', 'TOCHAL   /   SLALOM', '#214577'],
  peak: ['قله توچال', 'TOCHAL   •   3,964 m', '#b93320'],
  hut: ['جان‌پناه اردلان', 'ARDALAN SHELTER'],
  ridge: ['مسیر قله', 'TOCHAL SUMMIT   →'],
  piste: ['مسیر هتل', 'HOTEL   /   SKI LIFT', '#214577'],
  lift: ['ایستگاه اول', 'TELECABIN   /   1'],
  parking: ['پارکینگ توچال', 'TOCHAL   /   P'],
};
const keys = Object.keys(labels);
function signAtlas() {
  return graphic(2048, 1024, ctx => {
    keys.forEach((key, i) => {
      ctx.save();
      ctx.translate(i % 4 * 512, (i >> 2) * 128);
      const [fa,en,bg] = labels[key];
      ctx.fillStyle = bg || '#0c3446';
      ctx.fillRect(0,0,512,128);
      ctx.fillStyle = '#ffbf52';
      ctx.fillRect(12,115,488,4);
      ctx.beginPath();
      ctx.arc(32,38,12,0,tau);
      ctx.fill();
      ctx.fillStyle = '#6bd6d1';
      ctx.beginPath();
      for (const [x,y] of [[11,95],[37,58],[46,68],[64,29],[95,95]]) ctx.lineTo(x,y);
      ctx.fill();
      ctx.fillStyle = '#fff6db';
      ctx.beginPath();
      for (const [x,y] of [[43,77],[64,29],[82,67],[62,52],[61,64]]) ctx.lineTo(x,y);
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = 'bold 52px Vazir, sans-serif';
      ctx.direction = 'rtl';
      ctx.fillText(fa,299,38,386);
      ctx.direction = 'ltr';
      ctx.font = 'bold 31px Inter, sans-serif';
      ctx.fillText(en,299,92,389);
      ctx.restore();
    });
  });
}

const colors = {
  beam: 0x233440, iron: 0x334651, rope: 0x172327, snow: 0xf2f9ff,
  timber: 0x754028, cedar: 0xb76931, sand: 0xd49b59, bark: 0x44291d,
  granite: 0x7d7772, shale: 0x524f50, scarlet: 0xd93224, glacier: 0x92c9d8,
  pine: 0x255643, spruce: 0x337365, marine: 0x086066, amber: 0xffae22,
  window: 0x24526a, glow: 0xffdd94, skyLight: 0xc3faff, beacon: 0xff5726,
  bubble: 0x142c42, mirror: 0x478595, carved: 0xe7d7be, night: 0x12202a,
};
export function palette() {
  const opt = { side: T.DoubleSide, vertexColors: true };
  const powder = graphic(256,256,ctx => {
    ctx.fillStyle = '#e9f4fd';
    ctx.fillRect(0,0,256,256);
    for (let i=0;i<4200;i++) {
      ctx.fillStyle = i%2 ? '#faffff8c' : '#9eb6d539';
      ctx.fillRect((i*73)%256,(i*i*31+Math.floor(i/256)*17)%256,1+(i%7),1);
    }
  });
  return {
    body: lambert(0xffffff,null,opt),
    windows: lambert(0x28586d,null,{emissive:0xffae57}),
    lamps: new T.MeshBasicMaterial(opt),
    text: new T.MeshBasicMaterial({ map: signAtlas() }),
    snowfield: lambert(0xffffff,powder),
  };
}
const color = k => colors[k] ? new T.Color(colors[k]) : mats[k].color;

// Rigid frames for structures and machinery; paths, lamp pools and shadows
// instead pass through the exact 32 m / diagonal terrain splitter.
export class Works extends Plaza {
  constructor() {
    super({});
    this.under = new Batch();
    this.frame(0,0,0,0);
  }
  frame(x,z,a = 0,y = height(x,z)) {
    this.x = x; this.z = z; this.base = y;
    this.c = Math.cos(a); this.s = Math.sin(a);
  }
  world(u,v) { return [this.x+u*this.c-v*this.s, this.z+v*this.c+u*this.s]; }
  y(u,v) { return height(...this.world(u,v))-this.base; }
  point([u,y,v],drape = false) {
    const [x,z] = this.world(u,v);
    return [x,drape ? y : y+this.base,z];
  }
  quad(k,a,b,c,d,u,v,o) {
    super.quad(k,this.point(a),this.point(b),this.point(c),this.point(d),u,v,o);
  }
  pave(k,x,z,w,d,y = 0.1,rep = 0) {
    const p = (a,b) => this.point([x+a*w/2,y,z+b*d/2],true);
    this.under.quad(k,p(-1,1),p(1,1),p(1,-1),p(-1,-1),rep ? w/rep : 1,rep ? d/rep : 1);
  }
  disc(k,x,z,y,w,d,h,n = 12) {
    this.lathe(k,x,z,y,[[w,0],[w,h],[0,h]],n,d/w);
  }
  post(k,x,z,top,w = 0.12,d = w) {
    const floor = this.y(x,z) - 0.45*(w+d);
    this.box(k,x,floor,z,w,top-floor,d);
  }
  flagpole(x,z,h,size) {
    const base = this.base;
    this.base += this.y(x,z)-0.25;
    super.flagpole(x,z,h,size);
    this.base = base;
  }
  sign(key,x,y,z,w,side = 1) {
    const p = (a,b) => [x+a*w*side/2,y+b*w/8,z+0.072*side];
    this.box('beam',x,y-w*0.13,z,w+0.08,w*0.26,0.12);
    this.quad('text',p(-1,-1),p(1,-1),p(1,1),p(-1,1));
    const i = keys.indexOf(key), u = (i%4)/4, v = 1-(i>>2)/8;
    const l = u+0.002, r = u+0.248, t = v-0.004, b = v-0.121;
    this.parts.text.uv.splice(-8,8,l,b,r,b,r,t,l,t);
  }
  board(key,x,z,w,side = 1,h = 1.86) {
    const y = this.y(x,z)+h;
    for (const s of [-1,1]) this.post('timber',x+s*w*0.4,z,y+w*0.13,0.13);
    this.sign(key,x,y,z+side*0.14,w,side);
    this.box('sand',x,y+w*0.13+0.04,z,w+0.35,0.085,0.54);
    this.box('glow',x,y+w*0.13,z+side*0.23,w-0.2,0.025,0.035);
  }
  pole(x,z,h = 4) {
    const y = this.y(x,z);
    this.disc('granite',x,z,y-0.12,0.2,0.2,0.55,7);
    this.rod('beam',[x,y+0.36,z],[x,y+h,z],0.095,0.045,5);
    this.lathe('glow',x,z,y+h,[[0.085,-0.23],[0.254,0],[0.23,0.08]],8);
    this.lathe('iron',x,z,y+h,[[0.35,0.07],[0.35,0.14],[0,0.28]],8);
    this.pave('lampPool',x,z,9,9,0.17);
  }
  rail(ax,az,bx,bz,h = 1.05) {
    const n = Math.ceil(Math.hypot(ax-bx,az-bz)/2.3);
    let prev;
    for (let i=0;i<=n;i++) {
      const x = ax+(bx-ax)*i/n, z = az+(bz-az)*i/n, y = this.y(x,z);
      this.post('iron',x,z,y+h,0.09);
      if (prev) for (const t of [0.26,0.62,1])
        beam(this,t===1 ? 'cedar' : 'steel',[prev[0],prev[1]+h*t,prev[2]],
          [x,y+h*t,z],t===1 ? 0.105 : 0.035);
      prev = [x,y,z];
    }
  }
  fir(x,z,h) {
    const y = this.y(x,z);
    this.rod('timber',[x,y-0.17,z],[x,y+h*0.72,z],0.14,0.07,5);
    for (let j=0;j<3;j++)
      this.lathe(j===1 ? 'spruce':'pine',x,z,y+h*(0.2+0.185*j),
        [[0,0],[h*(0.24-0.045*j),-0.02],[0,h*0.43]],7,0.94,0.18);
    this.pave('shadow',x,z,h*0.9,h*0.9,0.145);
  }
  // Fold untextured finishes into a single vertex-coloured mesh per block.
  // Kept separate for rolling stock so the same geometry can be instanced.
  geometry(keys,paint = false) {
    const g = new T.BufferGeometry(), pos = [], idx = [], uv = [], rgb = [];
    for (const k of keys) {
      const p = this.parts[k], n = pos.length/3, tint = paint && color(k);
      for (const v of p.pos) pos.push(v);
      for (const v of p.idx) idx.push(n+v);
      if (paint) for (let i=0;i<p.pos.length;i+=3) rgb.push(tint.r,tint.g,tint.b);
      else if (k === 'text') for (const v of p.uv) uv.push(v);
    }
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    if (paint) g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
    if (uv.length) g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }
  finish(root,pal) {
    const base = new T.Group();
    this.under.finish(base);
    if (base.children.length) {
      groundGroup(base,0,0,base.children.map(m => m.material));
      root.add(base);
    }
    const groups = { body:[], lamps:[], text:[], windows:[] };
    for (const k of Object.keys(this.parts)) {
      if (k==='text') groups.text.push(k);
      else if (k==='window') groups.windows.push(k);
      else if (['glow','skyLight','beacon'].includes(k)) groups.lamps.push(k);
      else groups.body.push(k);
    }
    for (const [k,list] of Object.entries(groups)) {
      if (!list.length) continue;
      const m = mesh(root,this.geometry(list,k==='body' || k==='lamps'),pal[k]);
      m.castShadow = k==='body';
    }
  }
}

// Gabled overhangs with end rafters, purlins and raised standing seams.
export function gable(b,w,d,eave,rise,finish,peak = 0) {
  const ridge = eave+rise;
  for (const s of [-1,1]) {
    b.quad(finish,[s*w,eave,d],[peak,ridge,d],[peak,ridge,-d],[s*w,eave,-d],4,6);
    b.box('timber',s*w,eave-0.3,0,0.21,0.32,d*2);
    for (const t of [-1,1]) {
      beam(b,'timber',[s*w,eave-0.14,t*d],[peak,ridge-0.14,t*d],0.25,0.37);
      beam(b,'ivory',[s*w,eave,t*(d+0.14)],[peak,ridge,t*(d+0.14)],0.06,0.09);
    }
    for (let k=-Math.floor(d);k<=d;k+=2)
      beam(b,finish,[s*w,eave+0.055,k],[peak,ridge+0.055,k],0.058,0.105);
  }
  b.box('steel',peak,ridge-0.09,0,0.25,0.22,2*d+0.2);
}
