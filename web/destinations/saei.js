import * as T from '../vendor/three.module.min.js';
import { graphic, lambert, mats, mesh, polygon } from '../scenery.js';
import { beam } from '../architecture.js';
import { Plaza, tau } from '../plaza.js';
import { groundGroup, height } from '../terrain.js';
import {
  world, steps, books, emarat, cinema, valiasr, avenue, flights, pools, bridges,
  animals, cafeTables, seats, shelves,
} from './saei-plan.js';

const { cos, sin, PI } = Math;
const both = [-1, 1];
const paint = {
  iron: 0x223337, ink: 0x132331, charcoal: 0x35384a, graphite: 0x565e68,
  pearl: 0xeee7d6, chalk: 0xfff8ea, limestone: 0xd4bb9b, clay: 0xae6144, buff: 0xd99054,
  brass: 0xdc9740, bronze: 0x966942, cast: 0x584738, earth: 0x8c4e31, cedar: 0x522f2a,
  wine: 0x81233b, scarlet: 0xdc3832, rose: 0xe84265, coral: 0xf48268, violet: 0x793779,
  jade: 0x24bba8, enamel: 0x007673, cobalt: 0x1d4980, sky: 0x42aeda, lake: 0x186972,
  leaf: 0x4c8235, fern: 0x266241, lime: 0x95bd47, gold: 0xf7b732, sage: 0x829584,
  silver: 0xb9c3cf, black: 0x11151e, curtain: 0x562234, velvet: 0xae2642,
  bulb: 0xffd792, redLed: 0xff5766, ice: 0x97f6ff, exit: 0x6ef4b1,
};
const colors = Object.fromEntries(Object.entries(paint).map(([k, v]) => [k, new T.Color(v)]));
const lights = new Set(['bulb', 'redLed', 'ice', 'exit']);
const paving = ['walk', 'pavers', 'porcelain', 'grass', 'shadow', 'lampPool'];

function water() {
  const map = graphic(256, 256, c => {
    c.fillStyle = '#187d83';
    c.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 170; i++) {
      const x = i * 139 % 256, y = i * 77 % 256;
      c.strokeStyle = ['#d3fff969', '#8cded861', '#e4fff830', '#003d4952'][i % 4];
      c.lineWidth = i % 4 + 0.6;
      for (const dx of [-256, 0, 256]) {
        c.beginPath();
        c.ellipse(x + dx, y, 4 + 13 * (1 + sin(i)), 2, 0.09 * cos(i), 0.1, PI);
        c.stroke();
      }
    }
  });
  return new T.MeshStandardMaterial({ side: T.DoubleSide, map, bumpMap: map, bumpScale: 0.16,
    roughness: 0.24, metalness: 0.21, emissive: 0x052a36 });
}

// Use a single sign sheet per patch, also for the small animal captions.
function lettering(labels) {
  const cols = Math.min(3, labels.length), rows = Math.ceil(labels.length / cols);
  const map = graphic(cols * 512, rows * 144, c => {
    labels.forEach(([fa, en, bg], i) => {
      c.save();
      c.translate(i % cols * 512, Math.floor(i / cols) * 144);
      c.fillStyle = bg;
      c.fillRect(0, 0, 512, 144);
      c.strokeStyle = '#ecbc76';
      c.lineWidth = 2;
      c.strokeRect(9, 8, 494, 128);
      for (const x of [26, 486]) {
        c.save(); c.translate(x, 72); c.rotate(PI / 4);
        c.fillStyle = '#ffc875'; c.fillRect(-6, -6, 12, 12);
        c.restore();
      }
      c.textBaseline = 'middle';
      c.textAlign = 'center';
      c.direction = 'rtl';
      c.font = 'bold 59px Vazir';
      c.fillStyle = '#fff8e6';
      c.fillText(fa, 256, 49, 422);
      c.direction = 'ltr';
      c.font = 'bold 32px Inter, sans-serif';
      c.fillStyle = '#ffdc9b';
      c.fillText(en, 256, 107, 425);
      c.restore();
    });
  });
  return new T.MeshBasicMaterial({ map });
}

// Keep the park furniture in the Plaza frame, then gather all flat colours
// into a vertex-colour draw and all bulbs into another. Only long ground
// ribbons are clipped to every terrain triangle.
class Patch extends Plaza {
  constructor(frame, palette) {
    super({});
    this.frame = frame;
    this.palette = palette;
    this.labels = [];
    this.custom = {};
  }
  grade(u, v) {
    return height(...world(this.frame, u, v));
  }
  // Rigid upper storeys, screens and rooflines; the threshold still follows
  // the terrain, which drops several metres across the width of Book City.
  quad(key, a, b, c, d, ...uv) {
    if (this.rigid) {
      const flat = ([u, y, v]) => [u, y + this.datum - this.grade(u, v), v];
      super.quad(key, flat(a), flat(b), flat(c), flat(d), ...uv);
    } else super.quad(key, a, b, c, d, ...uv);
  }
  sign(x, y, z, w, h, fa, en, angle = 0, bg = '#124b45') {
    const u = cos(angle)*w/2, v = sin(angle)*w/2;
    const j = this.labels.length;
    this.labels.push([fa, en, bg]);
    this.wall('letters', [x-u, z-v], [x+u, z+v], y-h/2, h);
    // One sign per quad, final atlas dimensions are only known at finish.
    this.parts.letters.uv.splice(-8, 8, j, 0, j, 1, j, 2, j, 3);
  }
  board(x, z, fa, en, angle = 0) {
    const p = (t, y) => [x + t*cos(angle), y, z + t*sin(angle)];
    for (const s of both) this.rod('iron', p(s, 0), p(s, 2.45), 0.071);
    beam(this, 'brass', p(-1.61, 1.94), p(1.61, 1.94), 0.13, 1);
    this.sign(x - 0.08*sin(angle), 1.94, z + 0.08*cos(angle), 3.15, 0.94, fa, en, angle);
  }
  strip(key, [x, z], [a, b], width, y = 0.09) {
    const l = Math.hypot(a-x, b-z), u = (b-z)*width/(2*l), v = (x-a)*width/(2*l);
    this.quad(key, [x-u,y,z-v], [a-u,y,b-v], [a+u,y,b+v], [x+u,y,z+v], l/3.5, width/3.5);
  }
  glow(x, z, size = 8, y = 0.223) {
    this.floor('lampPool', x, z, size, size, y);
  }
  lamp(x, z, h = 3.5) {
    this.lathe('iron', x, z, 0.08, [[0.17,0],[0.12,0.42],[0.07,0.58],[0.047,h-0.42],[0.19,h-0.3]], 6);
    this.lathe('bulb', x, z, h-0.23, [[0.15,0],[0.225,0.46]], 6);
    this.lathe('iron', x, z, h+0.22, [[0.31,0],[0.23,0.07],[0.048,0.22],[0,0.38]], 6);
    this.glow(x, z);
  }
  finish(parent) {
    const [ox, oz, angle] = this.frame;
    const c = cos(angle), s = sin(angle);
    const { labels } = this;
    if (labels.length) {
      const n = Math.min(3, labels.length), rows = Math.ceil(labels.length/n);
      const { uv } = this.parts.letters;
      for (let i = 0; i < uv.length; i += 2) {
        const index = uv[i], corner = uv[i+1];
        uv[i] = (index % n + (corner === 0 || corner === 3 ? 0.004 : 0.996))/n;
        uv[i+1] = 1 - (Math.floor(index/n) + (corner < 2 ? 0.99 : 0.01))/rows;
      }
      this.custom.letters = lettering(labels);
    }
    const batches = {};
    for (const [k, src] of Object.entries(this.parts)) {
      const rgb = colors[k], name = rgb ? (lights.has(k) ? 'glow' : 'solid') : k;
      const dst = batches[name] ??= { pos: [], uv: [], idx: [], tint: [] };
      const start = dst.pos.length/3;
      for (let i=0; i<src.pos.length; i+=3) {
        const x = src.pos[i], z = src.pos[i+2];
        dst.pos.push(x*c-z*s, src.pos[i+1], z*c+x*s);
        if (rgb) dst.tint.push(rgb.r, rgb.g, rgb.b);
      }
      for (const id of src.idx) dst.idx.push(start+id);
      for (const u of src.uv) dst.uv.push(u);
    }
    for (const [name, { pos, uv, idx, tint }] of Object.entries(batches)) {
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
      g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
      if (tint.length) g.setAttribute('color', new T.Float32BufferAttribute(tint, 3));
      g.setIndex(idx);
      if (name === 'current') this.palette.current ??= water();
      const m = mesh(parent, g, this.custom[name] || this.palette[name] || mats[name]);
      m.name = 'Saei · ' + name;
      m.castShadow = name === 'solid' || name === 'mirror' || name === 'bond';
    }
    parent.position.set(ox, 0, oz);
    parent.userData.trees = this.trees?.map(([x,z,...rest]) => [x*c-z*s, z*c+x*s, ...rest]);
    groundGroup(parent, ox, oz, paving.map(k => mats[k]).concat(this.palette.current));
  }
}

function promenade(b) {
  // Keep the strip outside the carriageway, even at the two tangent breaks.
  const cuts = [-4119,-4106,-4014,-3923,-3852,-3831];
  for (let i=1; i<cuts.length; i++) {
    const p = (j, t, y) => [valiasr(cuts[j])+t, y, cuts[j]];
    for (const [key, a, w, y] of [
      ['pavers',7.9,10.45,0.142], ['porcelain',10.3,5.25,0.156], ['current',8.9,0.79,0.163],
      ['walk',8.76,0.14,0.19], ['walk',9.69,0.15,0.19], ['walk',15.84,0.32,0.17],
    ]) b.quad(key,p(i-1,a,y),p(i,a,y),p(i,a+w,y),p(i-1,a+w,y),(cuts[i]-cuts[i-1])/3,w/3);
  }
  for (const [x,z,side,i] of avenue) {
    const h = 16 + 2.9*sin(i*7.54+side);
    b.tree(x,z,h,'plane',0.17);
    b.ring('cast',x,z,0.19,0.74,0.74,0.35,9);
    b.ring('brass',x,z,0.204,0.71,0.71,0.046,9);
    if (side > 0) {
      if (i%2 === 0) b.lamp(x+0.53,z+2.55,4.2);
      if (i%3 === 0 && i!==0) b.bench(x-1.6,z-4.1,1.254);
    } else b.strip('walk',[x+0.4,z+3.4],[x+2.7,z+2.67],1.53,0.208);
  }
  b.board(887,-3997,'خیابان ولیعصر','VALIASR  AVENUE',-0.08);
  b.board(866,-4065,'بوستان ساعی','SAEI  PARK',-0.08);
  b.board(922,-3890,'شهر کتاب ساعی','BOOK  CITY',-0.05);

  // Mirror garden. A folded, polished steel leaf turns the reflected sky
  // into a series of narrow crescents, held in a bronze double frame.
  const x = 870, z = -4057;
  b.disc('limestone',x,z,0.05,1.8,1.6,0.36,20);
  b.disc('cast',x,z,0.41,1.36,1.18,0.18,20);
  const p = (t,r) => [x + 1.42*r*cos(t) + 0.22*sin(t), 2.47 + 1.94*r*sin(t),
    z + 0.52*r*cos(t) + 0.23*cos(t*3)*r];
  for (let i=0; i<24; i++) {
    const a = i*tau/24, d = (i+1)*tau/24;
    b.quad('mirror',p(a,0.38),p(a,1),p(d,1),p(d,0.38));
    for (const r of [0.38,1]) b.rod('brass',p(a,r),p(d,r),0.065,0.065,5);
  }
  b.glow(x,z+1);
}

// A chain of low planted retaining walls, not a single tilted slab. At each
// tread compensate the terrain grade so the stepping stones have level tops.
function terraces(b) {
  b.floor('pavers',58,0,110,10.96,0.1,3.8);
  for (const s of both) b.floor('porcelain',58,s*3.25,110,3.47,0.116,3);
  for (const [a,end] of flights) {
    const n = Math.ceil((end-a)/0.82), step = (end-a)/n;
    for (let i=0; i<n; i++) {
      const x = a+i*step, u = x+step;
      const drop = Math.max(0, b.grade(x,0)-b.grade(u,0));
      for (const s of both) {
        const p = (t,v,y) => [t,y,v*s];
        b.quad(i%3 ? 'limestone' : 'pearl',p(x,1.35,0.16),p(x,5.25,0.16),
          p(u,5.25,0.16+drop),p(u,1.35,0.16+drop));
        b.wall('cast',[u,s*1.35],[u,s*5.25],0.105,0.055+drop);
      }
      b.quad('current',[x,0.21,-1.23],[x,0.21,1.23],[u,0.21+drop,1.23],[u,0.21+drop,-1.23],1,0.43);
      b.wall('spray',[u,-1.22],[u,1.22],0.18,0.05+drop);
    }
    const mid = (a+end)/2, w = end-a;
    for (const s of both) {
      b.box('brass',mid,0.08,s*1.31,w,0.27,0.16);
      for (let i=0; i<3; i++) {
        const h = 0.54+i*0.49, v = (6.2+1.29*i)*s;
        b.box('clay',mid,0.05,v,w,h,1.29);
        b.box('limestone',mid,h+0.05,v,w+0.08,0.12,1.37);
        b.box('fern',mid,h+0.17,v,w-0.26,0.24,1.04);
        for (let j=0; j<32; j++) {
          const x = a+0.42+(w-0.84)*j/31, z = v+0.28*cos(17*j);
          const y = h+0.38+0.07*sin(8*j);
          b.quad(['rose','gold','chalk'][i],[x-0.2,y+0.28,z],[x-0.05,y,z],
            [x+0.05,y,z+0.09],[x+0.2,y+0.29,z+0.17]);
        }
      }
      for (const x of [a+0.4,mid,end-0.4]) {
        b.rod('iron',[x,0.24,1.3*s],[x,1.02,1.3*s],0.037);
        b.tree(x,s*10.15,8.5+sin(x),'cypress');
      }
      b.rod('brass',[a,1.02,1.3*s],[end,1.02,1.3*s],0.054);
      b.lamp(a+0.4,5.9*s,3.13);
    }
  }
  // A spring spilling off shelves of rock into a faience-lined basin.
  b.box('cast',97.9,0.03,0,13.4,0.28,7.86);
  b.floor('current',98,0,12.3,7.1,0.338,3);
  for (const s of both) {
    b.box('faience',97.9,0.1,s*3.86,13.36,0.36,0.23);
    b.box('limestone',97.9,0.46,s*3.86,13.4,0.08,0.34);
    b.box('bond',95,0.04,s*6.4,0.74,4.9,0.74);
    b.box('brass',95,4.81,s*6.4,0.9,0.21,0.9);
    b.ball('bulb',95,5.33,s*6.4,0.32);
    b.glow(97,s*6.4,10);
    for (const x of [91,96,101,106]) b.tree(x,s*9.5,11+2*cos(x),'cypress');
  }
  for (let i=0;i<5;i++) {
    const h = 4.82-0.9*i, x = 93.1+1.72*i, d = 2.1+0.32*i;
    b.box('cast',x,0.23,0,2.1,h-0.26,d*2);
    b.floor('current',x,0,2.2,2*d,h,2);
    for (const s of both) {
      b.ball(i%2 ? 'bronze' : 'graphite',x,h-0.53,s*(d+0.21),1.16,0.84,0.82,7);
      b.ball('leaf',x-0.25,h+0.04,s*(d+0.4),0.71,0.46,0.52,6);
    }
    for (let j=-6;j<=6;j++) {
      const z = j*d/7, r = (0.66+0.24*sin(j*9+i))*d/7;
      b.quad('spray',[x+1.05,h,z-r],[x+1.05,h,z+r],[x+1.48,h-0.93,z+r*1.4],[x+1.48,h-0.93,z-r*1.4]);
      b.rod('ice',[x+1.48,h-0.88,z-r],[x+1.48,h-0.88,z+r],0.035,0.05,3);
    }
  }
  b.box('cedar',95,5.08,0,0.52,0.43,13.5);
  b.box('brass',95.35,4.64,0,0.23,1.94,7.9);
  b.sign(95.49,5.61,0,7.75,1.82,'بوستان ساعی','SAEI  PARK',-PI/2);
  b.floor('porcelain',115,0,13,14,0.108,3.2);
  for (const s of both) b.bench(110,s*6.1,s>0 ? PI : 0);
}

// The core of the park is a hollow between the two city streets. Carry
// the existing path alignments through it; keep the two pools' outlines.
function grove(b) {
  const walks = [
    [[867,-4168],[882,-4140],[902,-4081],[921,-4019],[935,-3980],[951,-3933],[965,-3900],[988,-3836]],
    [[937,-4171],[970,-4086],[1002,-4002]],
    [[965,-4147],[992,-4078],[1018,-4008],[1038,-3992],[1054,-3986]],
    [[1008,-4154],[1016,-4114],[1030,-4079],[1045,-4024],[1054,-3986],[1075,-3853]],
    [[1072,-4164],[1084,-4120],[1102,-4050],[1121,-3981]],
    [[1038,-3992],[1048,-3936],[1062,-3854],[1075,-3782]],
    [[965,-4147],[1008,-4154],[1072,-4164]],
    [[935,-3980],[1018,-4008],[1016,-3986],[1021,-3973],[1041,-3977]],
    [[965,-3900],[1000,-3896],[1054,-3901]],
    [[978,-4067],[1015,-4077],[1035,-4092],[1048,-4102]],
    [[932,-3930],[918,-3927],[901,-3925]],
    [[964,-3989],[976,-3958],[1000,-3896]],
    [[979,-3994],[991,-3961],[1016,-3898]],
    [[965,-3900],[950,-3855],[958,-3823],[978,-3800]],
  ];
  walks.forEach((line,i) => {
    for (let j=1; j<line.length; j++) b.strip('walk',line[j-1],line[j],4,0.07+0.001*i);
  });
  // Mixed, irregular-height groves beside the paths, with open windows
  // onto the water, the statue and both ends of the stepped walk.
  for (const [x,z,u,v,n] of [
    [882,-4149,903,-4083,9], [909,-4163,935,-4075,11], [950,-4141,965,-4085,8],
    [988,-4138,1004,-4095,6], [1016,-4148,1031,-4113,5], [1065,-4152,1070,-4120,5],
    [1083,-4093,1096,-4014,11], [1051,-4072,1068,-4003,8], [1012,-4065,1021,-4016,6],
    [985,-4049,996,-4017,4], [931,-4031,964,-4034,5], [905,-4021,924,-3960,7],
    [949,-3978,968,-3917,8], [922,-3978,929,-3950,4], [950,-3920,956,-3894,4],
    [930,-3889,952,-3826,7], [949,-3884,967,-3832,6], [972,-3896,989,-3843,6],
    [1002,-3988,1015,-3954,4], [1027,-3964,1035,-3942,4], [1042,-3932,1047,-3912,3],
    [1073,-3947,1084,-3871,9], [1104,-3961,1099,-3890,8],
    [1000,-3840,1051,-3835,8], [978,-3817,1006,-3813,5], [1100,-3872,1073,-3879,4],
  ]) {
    for (let i=0;i<n;i++) {
      const t = i/(n-1), a = x+(u-x)*t+2.4*sin(2.67*i+x), d = z+(v-z)*t+2.2*sin(8.7*i);
      b.tree(a,d,9.5+3.1*cos(i*3.86+z),['cedar','plane','cypress','plane'][(x+i)%4]);
      if (i%3===1) b.tree(a+1,d+2,1.3,'hedge');
    }
  }
  for (const [x,z] of [[884,-4146],[910,-4078],[924,-4020],[942,-3974],[954,-3936],[969,-3904],
    [989,-3865],[981,-4091],[996,-4076],[1003,-4057],[1012,-4015],[1024,-4077],[1044,-3995],
    [1055,-3940],[1064,-3898],[1065,-3852],[1021,-3912],[1000,-3995],[967,-3985]]) b.lamp(x,z);
  b.board(995,-4072,'باغ ژاپنی','JAPANESE  GARDEN',1.25);
  b.board(1009,-4007,'برکه پرندگان','WATERFOWL  POND',3.04);
  b.board(984,-3989,'حیات وحش','ANIMAL  WALK',2.8);
}

function pond(b, id) {
  const line = pools[id];
  polygon(b,'current',line,0.114,4.2);
  line.forEach(([x,z],i) => {
    const [u,v] = line[(i+1)%line.length], length = Math.hypot(u-x,v-z);
    for (let k=0;k<length;k+=1.34) {
      const a = x+(u-x)*k/length, d = z+(v-z)*k/length;
      if (!id && bridges.some(([,v])=>Math.abs(v-d)<2.1)) continue;
      const r = 0.63+0.28*cos(i-k*9);
      // Low faceted boulders and groups of rushes between them.
      b.lathe((i+k)%3<1 ? 'sage' : 'graphite',a,d,0,[[r,0],[r*0.81,r*0.52],[0,r*0.72]],6,0.82);
      if ((i+k)%4 < 1.15) for (let j=0;j<7;j++) {
        const t = j*tau/7;
        b.quad(j%2 ? 'leaf' : 'lime',[a-0.09,0,d],[a+0.09,0,d],
          [a+0.42*cos(t),1+0.3*sin(t),d+0.39*sin(t)],[a-0.06,0.67,d+0.14*sin(t)]);
      }
    }
  });
  for (const [x,z] of (id ? [[1022,-3992],[1028,-3984]] : [[1046,-4131],[1054,-4108],[1058,-4088]])) {
    for (let i=0;i<11;i++) {
      const v = z+sin(2.4*i)*i/7, u = x+cos(2.4*i)*i/7;
      b.disc(i%2 ? 'leaf' : 'fern',u,v,0.125,0.29,0.25,0.02,7);
      if (!(i%5)) b.ball('rose',u,0.24,v,0.16,0.12,0.16,5);
    }
  }
}

function lantern(b,x,z) {
  b.lathe('sage',x,z,0,[[0.45,0],[0.38,0.33],[0.17,0.44],[0.15,1],[0.46,1.22],[0,1.23]],7);
  b.box('bulb',x,1.22,z,0.48,0.57,0.48);
  for (const i of both) for (const j of both) b.box('cast',x+i*0.24,1.22,z+j*0.24,0.08,0.58,0.08);
  b.lathe('sage',x,z,1.79,[[0.81,0],[0.43,0.17],[0.19,0.4],[0.14,0.56],[0,0.7]],6);
  b.glow(x,z,5.7);
}

function japaneseGarden(b) {
  pond(b,0);
  for (const [x,z,w] of bridges) {
    // Low crown: the eye stays on the terrain sampler as one walks across.
    const point = (t,s,h) => [x+w*(t-0.5), 0.168+0.15*sin(PI*t)+h, z+1.7*s];
    for (let i=0; i<24; i++) {
      const a = i/24, d = (i+0.98)/24;
      b.quad(i%2 ? 'earth' : 'bronze',point(a,-1,0),point(a,1,0),point(d,1,0),point(d,-1,0));
      for (const s of both) {
        for (const h of [0.34,0.94]) beam(b,'scarlet',point(a,s,h),point(a+1/24,s,h),0.11,0.097);
        const [u,y,v] = point(a,s,0);
        b.box('wine',u,y,v,0.094,1.1,0.095);
        if (!(i%4)) b.ball('brass',u,y+1.16,v,0.094,0.11,0.094,5);
      }
    }
    for (const s of both) lantern(b,x+s*w/2,z+2.34*s);
  }
  b.strip('pavers',[1068,-4102],[1077,-4111],3.7);
  b.strip('walk',[1038,-4125],[1016,-4114],3);
  b.strip('walk',[1056,-4125],[1077,-4111],3);
  b.strip('walk',[1077,-4111],[1086,-4111],3);
  b.floor('pavers',1077,-4111,8.4,8.4,0.148,3);
  // Four post, double-eaved timber shelter. Each ridge curls up at its hip.
  for (const s of both) for (const t of both) {
    const x = 1077+3.25*s, z = -4111+3.25*t;
    b.disc('graphite',x,z,0.15,0.33,0.33,0.33,8);
    b.rod('wine',[x,0.37,z],[x,3.8,z],0.19,0.14);
    b.box('scarlet',x,3.16,z,0.65,0.38,0.56);
    b.box('brass',x,3.41,z,0.88,0.13,0.83);
    b.ball('bulb',x-0.61*s,2.77,z-0.61*t,0.21,0.32);
  }
  for (let side=0;side<4;side++) {
    const t = side*PI/2;
    const p = (a,r,y) => [1077+r*(cos(t)+a*sin(t)),y,-4111+r*(sin(t)-a*cos(t))];
    beam(b,'cedar',p(-1.28,3.25,3.64),p(1.28,3.25,3.64),0.36,0.27);
    for (let i=0;i<14;i++) {
      const a = i/7-1, d = (i+1)/7-1;
      for (const [r,y,h] of [[4.8,3.73,1.25],[2.5,4.83,1.58]]) {
        const roof = (k,f) => p(k,r*f,y+(1-f)**2*h+0.53*k**4*f**3);
        for (const f of [0.5,1]) {
          b.quad('lake',roof(a,f),roof(d,f),roof(d,f-0.5),roof(a,f-0.5));
          beam(b,'enamel',roof(a,f),roof(a,f-0.5),0.087,0.099);
        }
        beam(b,'scarlet',roof(a,1),roof(d,1),0.11,0.19);
      }
    }
  }
  b.lathe('brass',1077,-4111,6.35,[[0.34,0],[0.14,0.34],[0.22,0.44],[0,0.94]],8);
  b.glow(1077,-4111,12);
  b.board(1049,-4099,'باغ ژاپنی','JAPANESE  GARDEN',0.62);
  b.tree(1074,-4092,11,'cedar');
  b.tree(1064,-4119,9,'plane');
  b.tree(1038,-4110,9,'cypress');
}

function birds(b) {
  pond(b,1);
  for (const [x,z,r,s] of [[1024,-3987,1,-1],[1026.5,-3990,0.84,1],
    [1023,-3984,0.43,1],[1024,-3983.5,0.38,1],[1025,-3983.9,0.42,1]]) {
    const p = (u,h,v=0) => [x+s*u*r,0.13+h*r,z+v*r], swan = r>0.6;
    const plumage = swan ? 'chalk' : 'bronze';
    b.ring('ice',x,z,0.133,r*1.35,r*0.72,0.034,18,0.12,PI*1.37);
    b.ball(plumage,...p(0,0.21),r*0.81,r*0.38,r*0.44,8);
    for (const t of both) b.rod(swan ? 'pearl' : 'cast',p(0.23,0.3,t*0.25),p(-1,0.68,t*0.17),r*0.24,0);
    const neck = swan ? [[0.43,0.28],[0.7,0.64],[0.55,1.14],[0.76,1.43]] : [[0.32,0.29],[0.52,0.69]];
    for (let j=1;j<neck.length;j++) b.rod(plumage,p(...neck[j-1]),p(...neck[j]),r*0.16,r*0.13);
    const [u,h] = neck.at(-1);
    b.ball(swan?'chalk':'fern',...p(u,h),r*0.23,r*0.19,r*0.19,7);
    b.rod('buff',p(u+0.1,h),p(u+0.47,h-0.14),r*0.12,r*0.036);
    for (const t of both) b.ball('ink',...p(u+0.08,h+0.04,t*0.175),r*0.034,r*0.034,r*0.034,5);
  }
  lantern(b,1018.6,-3991);
  lantern(b,1033,-3984);
  b.bench(1013,-3983,-PI/2);
  b.bench(1035,-3985,PI/2);
}

// Each animal is a little cast and painted sculpture on the narrow median
// between two parallel paths. Face across the median, towards the west walk.
function animalWalk(b) {
  const legends = {
    peacock: ['ط  •  طاووس','PEACOCK'], ram: ['ق  •  قوچ','RAM'],
    hare: ['خ  •  خرگوش','HARE'], squirrel: ['س  •  سنجاب','SQUIRREL'],
  };
  for (const [name,x,z] of animals) {
    const a = 1.16, p = (u,h,v=0) => [x+cos(a)*u-sin(a)*v,0.87+h,z+sin(a)*u+cos(a)*v];
    const oval = (k,u,h,v,r,ry=r,d=r) => b.ball(k,...p(u,h,v),r,ry,d,8);
    const link = (k,v,w,r,t) => b.rod(k,p(...v),p(...w),r,t,7);
    b.disc('cast',x,z,0.04,1.42,1.42,0.24,14);
    b.disc('enamel',x,z,0.28,1.21,1.21,0.5,14);
    b.disc('brass',x,z,0.78,1.32,1.32,0.09,14);
    const [u,,v] = p(0,0,1.23);
    b.sign(u,0.525,v,1.46,0.44,...legends[name],a,'#352932');
    b.glow(x-1,z,6);
    if (name==='peacock') {
      // Separate overlapping vanes with copper, turquoise and indigo eyes.
      for (let j=-9;j<=9;j++) {
        const t = j*0.154, r = 2.45-0.007*j*j;
        const tip = (k,d=0,h=0) => p(k*sin(t)+d*cos(t),0.53+k*cos(t)-d*sin(t),-0.25-k*0.19+h);
        b.quad(j%2?'fern':'enamel',tip(0,-0.04),tip(0,0.04),tip(r,0.21),tip(r,-0.21));
        b.rod('brass',tip(0,0,0.035),tip(r-0.21,0,0.035),0.024,0.01,4);
        for (const [k,d,h] of [['brass',0.17,0],['jade',0.134,0.045],['cobalt',0.09,0.085]])
          b.ball(k,...tip(r-0.05,0,h),d,d*1.14,d,5);
      }
      oval('enamel',0,0.68,0.14,0.54,0.57,0.48);
      link('cobalt',[0,0.63,0.28],[0,1.5,0.55],0.35,0.16);
      oval('cobalt',0,1.62,0.54,0.26);
      link('gold',[0,1.62,0.7],[0,1.52,1.03],0.12,0);
      for (const s of both) {
        link('bronze',[s*0.14,0,0.14],[s*0.17,0.49,0.19],0.06);
        oval('chalk',0.16*s,1.68,0.68,0.063);
        oval('black',0.17*s,1.69,0.712,0.04);
      }
      for (let j=-2;j<=2;j++) {
        link('jade',[0,1.8,0.51],[0.12*j,2.1,0.44],0.02);
        oval('sky',j*0.12,2.11,0.44,0.069);
      }
    } else if (name==='ram') {
      oval('buff',0,0.88,0,0.85,0.54,0.52);
      for (const s of both) {
        for (const t of both) {
          link('bronze',[s*0.52,0.05,t*0.27],[s*0.49,0.91,t*0.31],0.085,0.16);
          oval('cast',s*0.52,0.07,t*0.27,0.136,0.088);
        }
        for (let i=0;i<13;i++) {
          const q = j => [0.76+(0.56-j*0.029)*cos(j*0.47),1.6+(0.56-j*0.029)*sin(j*0.47),s*(0.26+j*0.019)];
          link('brass',q(i),q(i+1),0.14-i*0.008,0.133-i*0.008);
        }
      }
      link('clay',[0.47,0.84,0],[0.84,1.59,0],0.45,0.31);
      oval('bronze',0.88,1.58,0.04,0.34,0.41);
      link('buff',[1.03,1.64,0.11],[1.31,1.34,0.18],0.25,0.15);
      oval('cast',1.31,1.34,0.18,0.15,0.12);
      for (const s of both) oval('ink',1.09,1.67,0.06+0.21*s,0.06);
    } else {
      const hare = name==='hare', k = hare ? 'pearl' : 'clay';
      oval(k,-0.23,0.6,0,0.54,0.7,0.53);
      oval(hare?'chalk':'buff',0.14,0.86,0.1,0.44,0.58);
      oval(k,0.28,1.42,0.17,0.44,0.42);
      oval('cast',0.47,1.37,0.55,0.093);
      for (const s of both) {
        oval(k,0.03,0.14,s*0.32,0.32,0.14,0.19);
        oval('ink',0.28+s*0.22,1.51,0.516,0.078);
        if (hare) {
          oval(k,0.14+s*0.18,2.07,0.1,0.13,0.59,0.145);
          oval('coral',0.14+s*0.18,2.1,0.18,0.084,0.44,0.08);
        } else link(k,[0.16+s*0.21,1.63,0.17],[0.14+s*0.32,2.0,0.13],0.165,0);
        link(k,[0.17+s*0.28,0.92,0.23],[0.32+s*0.11,1.08,0.55],0.13,0.08);
      }
      if (hare) oval('chalk',-0.72,0.45,-0.09,0.26);
      else {
        oval('brass',0.33,1.03,0.58,0.18);
        for (let i=0;i<=7;i++) oval('buff',-0.53-0.67*sin(i*0.51),0.29+i*0.26,-0.27,0.22+sin(i*0.41)*0.15);
      }
    }
  }
  b.strip('pavers',[966,-3990],[1002,-3896],13.8,0.056);
  b.strip('grass',[971.4,-3990],[1005.5,-3903],3.23,0.091);
}

function forester(b) {
  const x = 1036, z = -3902;
  b.box('limestone',x,0.06,z,4.2,0.32,2.08);
  b.box('bronze',x,0.38,z,3.54,0.21,1.79);
  b.box('cast',x,0.59,z,3.35,0.57,0.78);
  b.sign(x,0.85,z+0.41,1.87,0.5,'کریم ساعی','KARIM  SAEI',0,'#383335');
  // Open book, jacket lapels and bent, separately posed limbs.
  const p = (u,y,v) => [x+u-0.43,y,z+v];
  b.lathe('cast',x-0.43,z,1.14,[[0.44,0],[0.33,0.42],[0.48,0.89],[0.2,1.04]],10,0.69);
  b.ball('bronze',...p(0,2.42,0.12),0.255,0.33,0.25);
  b.ball('cast',...p(-0.02,2.6,0.06),0.27,0.19,0.25);
  b.rod('bronze',p(0,2.46,0.31),p(0,2.34,0.43),0.06,0.025);
  for (const s of both) {
    b.ball('ink',...p(s*0.117,2.441,0.344),0.091,0.071,0.025,7);
    b.rod('brass',p(s*0.25,2.43,0.1),p(s*0.17,2.46,0.35),0.017);
    b.rod('bronze',p(s*0.23,2.1,0.19),p(0,1.72,0.28),0.073,0.023);
    b.rod('cast',p(s*0.21,1.28,0.05),p(s*0.235,1.26,0.68),0.19,0.135);
    b.rod('cast',p(s*0.235,1.29,0.68),p(s*0.26,0.62,0.68),0.14,0.085);
    b.ball('cast',...p(s*0.26,0.61,0.76),0.122,0.107,0.23);
    b.rod('cast',p(s*0.36,1.98,0.05),p(s*0.49,1.57,0.36),0.155,0.097);
    b.rod('cast',p(s*0.49,1.57,0.36),p(s*0.31,1.55,0.69),0.097,0.08);
    b.ball('bronze',...p(s*0.29,1.55,0.69),0.093);
    b.quad('brass',p(0,1.45,0.5),p(s*0.36,1.56,0.47),p(s*0.36,1.74,0.84),p(0,1.62,0.88));
  }
  b.floor('pavers',x,z+2,9,7.7,0.106,3);
  b.glow(x,z+0.6);
  b.tree(1031,-3907,13,'cedar');
  b.tree(1042,-3908,12,'plane');
}

function games(b) {
  const x = 1023, z = -3875;
  b.disc('pavers',x,z,0.02,23,22,0.07,48);
  b.disc('lake',x,z,0.09,18.3,17.4,0.048,48);
  for (const r of [7.6,12.4,16.3,17.4]) b.ring('chalk',x,z,0.16,r,r*0.95,0.133,48);
  b.ring('gold',x,z,0.16,17.1,16.25,0.34,48);
  for (let i=0;i<11;i++) b.lathe(i%2 ? 'scarlet' : 'gold',x+2.7*sin(i*0.39),z-10+i*2,0.14,[[0.21,0],[0.05,0.5],[0,0.5]],6);
  for (const s of both) {
    const p = (i,d) => [x+s*(10.65+4.62*i),0.168+i*i*2.15,z+d];
    for (let i=0;i<8;i++) {
      const a=i/8, d=(i+1)/8;
      b.quad(i===7?'gold':'graphite',p(a,-4.8),p(d,-4.8),p(d,4.8),p(a,4.8));
      for (const t of both) b.quad('coral',p(a,4.8*t),p(d,4.8*t),
        [p(d,0)[0],0.15,z+t*4.8],[p(a,0)[0],0.15,z+t*4.8]);
    }
    b.box('cast',x+s*15.25,0.08,z,0.13,2.26,9.6);
    b.rod('silver',p(1,4.8),p(1,-4.8),0.085);
  }
  for (let i=0;i<16;i++) {
    const a=i*tau/16, u=x+19.7*cos(a), v=z+18.7*sin(a);
    if (i%2) b.bench(u,v,a+PI/2);
    else b.lamp(u,v,4.1);
  }
  b.board(1007,-3885,'پیست اسکیت','SKATING  RINK',-0.9);
  b.floor('pavers',1084,-3966,23,16,0.105,3.5);
  for (const u of [1077,1084,1091]) {
    for (const s of both) {
      b.box('cobalt',u,0.858,-3966+0.71*s,1.65,0.087,1.39);
      b.box('chalk',u+0.784*s,0.945,-3966,0.06,0.013,2.83);
      b.box('chalk',u,0.945,-3966+1.376*s,1.65,0.013,0.061);
      b.box('iron',u,0.116,-3966+0.93*s,1.22,0.75,0.124);
      b.disc('scarlet',u+0.32*s,-3966+0.93*s,0.96,0.106,0.128,0.025,8);
      b.box('earth',u+0.32*s,0.962,-3966+1.08*s,0.043,0.029,0.17);
    }
    b.box('chalk',u,0.945,-3966,0.035,0.013,2.83);
    b.wall('ink',[u-0.92,-3966],[u+0.92,-3966],0.95,0.18);
    b.box('chalk',u,1.123,-3966,1.83,0.022,0.03);
    b.ball('gold',u-0.15,0.985,-3965.22,0.039);
    b.tree(u-2,-3974,13,'plane');
    b.bench(u,-3959,PI);
  }
  b.board(1093,-3963,'تنیس روی میز','TABLE  TENNIS');
  b.lamp(1073,-3962);
  b.lamp(1093,-3972);
}

function fountain(b) {
  const x=938,z=-3933;
  b.disc('porcelain',x,z,0.03,5.7,5.7,0.1);
  b.disc('enamel',x,z,0.13,4.3,4.3,0.34);
  b.disc('current',x,z,0.47,4,4,0.016);
  b.ring('pearl',x,z,0.495,4.3,4.3,0.31);
  b.lathe('brass',x,z,0.42,[[0.63,0],[0.16,0.67],[1.2,1.13],[1.2,1.21],[0.24,1.22],[0.12,1.73],[0.57,1.95],[0,1.96]],14);
  for (let i=0;i<12;i++) {
    const a=i*tau/12;
    const p = t => [x+(3.7-t*3.1)*cos(a),0.5+5.73*t*(1-t)+1.08*t,z+(3.7-3.1*t)*sin(a)];
    for (let j=0;j<7;j++) b.rod('spray',p(j/7),p((j+1)/7),0.036,0.045,4);
    b.ball('ice',...p(0),0.11,0.042,0.11,5);
    if (i%3===1) b.lamp(x+7*cos(a),z+7*sin(a));
  }
}

function table(b,x,z,parasol=false) {
  b.disc('iron',x,z,0.12,0.31,0.31,0.08,8);
  b.rod('iron',[x,0.17,z],[x,0.91,z],0.083,0.06);
  b.disc('earth',x,z,0.89,0.69,0.69,0.087,14);
  b.ring('brass',x,z,0.98,0.68,0.68,0.048,14);
  for (const s of both) {
    const u=x+s;
    for (const a of both) {
      b.box('iron',u,0.1,z+a*0.19,0.36,0.51,0.058);
      b.box('earth',u+0.19*s,0.59,z+a*0.19,0.046,0.47,0.046);
    }
    b.box('cedar',u,0.56,z,0.5,0.067,0.49);
    b.box('enamel',u+0.19*s,0.84,z,0.058,0.23,0.44);
    b.disc('pearl',x+s*0.39,z,0.98,0.124,0.124,0.02,8);
    b.lathe('chalk',x+s*0.39,z,1,[[0.055,0],[0.085,0.145],[0.075,0.145]],8);
    b.disc('cast',x+s*0.39,z,1.116,0.069,0.069,0.012,8);
  }
  if (!parasol) return;
  b.rod('cedar',[x,0.93,z],[x,3.54,z],0.046);
  const p = (t,r,y) => [x+cos(t)*r,y,z+sin(t)*r];
  for (let j=0; j<12;j++) {
    const a=j*tau/12,d=a+tau/12,k=j%2 ? 'pearl' : 'scarlet';
    b.quad(k,p(a,0.04,3.52),p(a,1.95,2.67),p(d,1.95,2.67),p(d,0.04,3.52));
    b.quad(k,p(a,1.95,2.67),p(a,1.95,2.48),p(d,1.95,2.48),p(d,1.95,2.67));
  }
  b.glow(x,z,5.4);
}

function emarat85(b) {
  b.floor('pavers',3,-11.7,19.5,17,0.112,3.1);
  b.box('clay',0,-0.17,-0.2,12,8.1,10.4);
  b.wall('bond',[6,-5.42],[-6,-5.42],0.08,7.73,3,2);
  for (const y of [0.23,4.14,7.75]) b.box('pearl',0,y,-0.3,12.38,0.21,10.73);
  for (const x of [-4,0,4]) {
    for (const y of [0.37,4.48]) {
      b.box('cedar',x,y,-5.51,2.77,2.61,0.14);
      b.wall('mirror',[x+1.25,-5.592],[x-1.25,-5.592],y+0.14,2.28);
      for (let j=-2;j<=2;j++) b.box('brass',x+j*0.48,y+0.09,-5.62,0.056,2.29,0.043);
      b.box('pearl',x,y+1.78,-5.65,2.61,0.07,0.1);
      for (let j=0;j<12;j++) {
        const p = (n,r) => [x+cos(n*PI/12)*r,y+2.49+sin(n*PI/12)*r*0.42,-5.61];
        b.quad(j%2?'pearl':'buff',p(j,1.53),p(j+1,1.53),p(j+1,1.22),p(j,1.22));
      }
    }
  }
  b.box('limestone',0,4.12,-6.15,12.46,0.26,1.87);
  for (let i=-18;i<=18;i++) b.box('iron',i/3,4.36,-7.04,0.041,0.87,0.046);
  b.box('cedar',0,5.2,-7.04,12.12,0.08,0.1);
  for (const x of [-5.7,-2.61,2.61,5.7]) {
    b.lathe('limestone',x,-6.91,0.11,[[0.27,0],[0.27,0.42],[0.15,0.48],[0.13,3.74],[0.34,4]],8);
    b.ball('bulb',x,3.46,-7.16,0.126,0.23);
    b.box('fern',x,4.51,-7.14,0.74,0.31,0.37);
    for (const s of both) b.ball('rose',x+s*0.16,4.87,-7.14,0.181,0.13);
  }
  b.sign(0,3.72,-7.16,4.95,1.31,'عمارت هشتاد و پنج','EMARAT 85  •  CAFÉ',PI,'#5f2832');
  for (const [x,z] of cafeTables) table(b,x,z,true);
  for (const x of [-5.8,11.8]) {
    b.tree(x,-18,10,'plane',0.12);
    b.lamp(x,-12);
  }
  for (const z of [-17,-12,-7.55]) {
    const p = i => [-5.8+i*0.88,5.87-1.43*sin(i*PI/20),z];
    for (let i=0;i<20;i++) {
      b.rod('iron',p(i),p(i+1),0.018,0.018,3);
      if (i%2) b.ball('bulb',...p(i),0.08,0.124,0.08,5);
    }
  }
  for (const x of [-5.8,11.8]) {
    beam(b,'cedar',[x,5.87,-17.3],[x,5.87,-7.3],0.12);
    for (const z of [-17,-7.55]) b.box('cedar',x,0.11,z,0.13,5.84,0.13);
  }
}

function bookCity(b) {
  b.floor('porcelain',3.3,-5.5,29.4,15.2,0.112,3.6);
  b.floor('pavers',6.9,9.52,20,15,0.104,3.6);
  b.box('limestone',-7.15,0,9.5,8.1,8.35,14.7);
  b.box('cedar',3.31,0,-12.91,29,5.92,0.31);
  b.box('clay',17.71,0,-5.53,0.36,5.87,15.07);
  b.box('earth',-7,0,1.12,8.05,4.5,1.97);
  const curtain = (x,z,w,a) => {
    const p = t => [x+t*cos(a),z+t*sin(a)];
    b.wall('glass',p(-w/2),p(w/2),0.24,4.46);
    for (const y of [0.09,3.19,4.53]) {
      const [u,v] = p(-w/2),[l,r] = p(w/2);
      beam(b,'enamel',[u,y+0.13,v],[l,y+0.13,r],0.23,0.25);
    }
    const n = Math.ceil(w/1.49);
    for (let i=0;i<=n;i++) {
      const [u,v]=p(w*(i/n-0.5));
      b.box('cedar',u,0.11,v,0.139,4.63,0.139);
    }
  };
  curtain(-11.2,-9.9,6.21,PI/2);
  curtain(-11.2,0.3,3.62,PI/2);
  curtain(-0.3,2,5.55,0);
  curtain(11.8,2,11.76,0);
  b.box('clay',3.3,4.44,-5.45,29.32,3.5,15.16);
  b.floor('pearl',3.3,-5.45,29.38,15.23,4.43);
  b.box('enamel',3.3,7.93,-5.45,29.73,0.41,15.72);
  b.box('faience',3.3,4.46,2.2,29.71,0.55,0.28);
  for (let x=-9; x<17; x+=4) {
    b.box('cedar',x,5.24,2.14,2.67,2.23,0.24);
    b.box('mirror',x,5.4,2.29,2.39,1.94,0.045);
    b.box('pearl',x,5.4,2.33,0.095,1.94,0.073);
    b.box('limestone',x,5.58,2.34,2.39,0.078,0.06);
  }
  b.box('enamel',4.2,3.25,2.17,6.9,0.27,2.67);
  b.floor('cedar',4.2,2.17,6.9,2.67,3.245);
  b.sign(4.2,3.98,3.532,6.83,1.55,'شهر کتاب ساعی','SAEI  BOOK  CITY');
  b.sign(-11.48,4.39,-4.18,7.1,1.91,'شهر کتاب ساعی','SAEI  BOOK  CITY',PI/2);
  b.sign(-2.95,3.91,9.7,6,1.52,'خانه ساعی','SAEI  HOUSE',-PI/2);
  for (const [i,[x,z]] of shelves.entries()) {
    b.box('cedar',x,0.12,z,5,2.2,0.84);
    for (let row=0;row<5;row++) {
      const y=0.16+0.42*row;
      b.box('buff',x,y,z,5.01,0.049,1.02);
      for (let j=0;j<28;j++) {
        const a=x-2.34+0.174*j, h=0.22+0.13*Math.abs(sin(j*11+row));
        const k=['pearl','lake','wine','gold','cedar','jade','clay','cobalt','fern'][(7*j+5*row+i)%9];
        b.wall(k,[a-0.079,z+0.45],[a+0.079,z+0.45],y+0.049,h);
        b.wall(k,[a-0.079,z-0.45],[a+0.079,z-0.45],y+0.049,h);
        if (j%3===0) b.wall('brass',[a-0.062,z+0.455],[a+0.062,z+0.455],y+h-0.024,0.03);
      }
    }
    b.box('bulb',x,4.28,z,3.84,0.1,0.13);
    b.glow(x,z+1,6.2);
  }
  b.sign(0,2.85,-12.7,4.9,1.28,'ادبیات ایران','PERSIAN  LITERATURE',0,'#772d36');
  b.sign(9,2.85,-12.7,4.9,1.28,'هنر و معماری','ART  &  ARCHITECTURE',0,'#30365d');
  b.tree(0,11,11,'plane',0.1);
  b.tree(14,11,12,'plane',0.1);
  for (const x of [0,14]) {
    b.bench(x,8.8,PI);
    b.lamp(x-1.6,7);
  }
}

// Original cut-paper skyline for the poster cases and a short projected
// loop. Three parallax layers, with a lit train crossing the viaduct.
function cityPrint(c,w,h,t,poster=false) {
  c.save();
  c.scale(w/768,h/384);
  const sky=c.createLinearGradient(0,0,0,328);
  sky.addColorStop(0,'#112544'); sky.addColorStop(0.52,'#964564'); sky.addColorStop(1,'#ffb554');
  c.fillStyle=sky;
  c.fillRect(0,0,768,384);
  c.fillStyle='#ffe2a3';
  for (let i=0;i<60;i++) c.fillRect(i*417%768,i*73%123,2,2);
  c.beginPath(); c.arc(516,122+15*sin(t*0.4),61,0,tau); c.fill();
  for (let i=0;i<3;i++) {
    c.fillStyle=['#a45a68','#623f68','#283557'][i];
    c.beginPath(); c.moveTo(-2,360);
    for (let j=-2;j<19;j++) {
      const a = i*1.6+j;
      c.lineTo(j*53-12*sin(i*t*0.3),146+i*46+38*sin(a*2.7)+17*cos(a*7));
    }
    c.lineTo(768,360); c.closePath(); c.fill();
  }
  c.fillStyle='#152a49';
  c.fillRect(216,135,10,165); c.fillRect(219,61,4,91);
  c.beginPath(); c.moveTo(194,121); c.lineTo(248,121);
  c.lineTo(228,157); c.lineTo(214,157); c.closePath(); c.fill();
  c.fillRect(201,112,40,9);
  c.fillStyle='#e9764e'; c.fillRect(194,122,54,4);
  for (let i=0;i<42;i++) {
    const x=i*19,y=214+sin(i*14)*37;
    c.fillStyle=i%2?'#192847':'#17213b'; c.fillRect(x,y,21,131);
    c.fillStyle='#ffbc74';
    for (let j=0;j<7;j++) if ((i+j)%3) c.fillRect(x+5,y+7+9*j,4,4);
  }
  c.fillStyle='#0c1525'; c.fillRect(0,308,768,76);
  c.fillStyle='#35324f'; c.fillRect(0,298,768,17);
  for (let i=0;i<7;i++) c.fillRect(37+i*117,311,15,73);
  for (let i=0;i<4;i++) {
    const x=poster ? i*130+101 : (t*86%1390)+i*130-534;
    c.fillStyle='#ffc361'; c.fillRect(x,260,125,34);
    c.fillStyle='#c73e46'; c.fillRect(x,285,125,8);
    c.fillStyle='#193451';
    for (let j=0;j<7;j++) c.fillRect(x+5+17*j,265,14,14);
    c.fillStyle='#fff9ae'; c.fillRect(x+118,280,9,7);
  }
  if (poster) {
    c.fillStyle='#ffe6bc';
    c.textAlign='center'; c.textBaseline='middle'; c.direction='rtl';
    c.font='bold 67px Vazir'; c.fillText('قطار شب',340,58,385);
    c.direction='ltr'; c.font='bold 36px Inter, sans-serif'; c.fillText('N I G H T    T R A I N',380,351);
  }
  c.restore();
}

function cineplex(b) {
  // The mapped 21 × 44 m tower. The stepped fly tower is set back from
  // the glass lantern at the Beheshti / Vozara corner.
  b.datum=b.grade(0,0);
  b.rigid=true;
  b.box('graphite',0,9.81,-6.05,20.86,43.2,33.06);
  b.box('graphite',5.025,9.81,15.63,10.81,43.2,10.3);
  b.box('silver',1.22,52.83,-5.5,17.52,3.54,32.4);
  b.box('ink',2.4,56.31,-8.84,12.34,2.73,15.7);
  for (const z of [-14,-9,-4]) {
    b.box('silver',2.4,58.96,z,8.64,1.04,3.65);
    for (let i=0;i<11;i++) b.box('iron',i*0.74-1.3,60,z,0.28,0.08,3.22);
  }
  b.floor('ink',0,-0.92,21,43.6,9.8);
  b.custom.poster=new T.MeshBasicMaterial({map:graphic(768,384,(c,w,h)=>cityPrint(c,w,h,0,true))});
  for (let i=0;i<8;i++) {
    const h=10+i*5.36;
    for (const s of both) {
      b.box('silver',10.47*s,h,-6.06,0.39,0.48,33.02);
      b.box('mirror',10.52*s,h+0.52,-6.06,0.21,4.7,32.9);
      for (let j=0;j<13;j++) {
        const z=9.7-2.57*j;
        b.box('silver',s*10.66,h+0.27,z,0.19,5.1,0.14);
        if ((i+j)%4===1) b.box('bulb',10.66*s,h+3.46,z-1.16,0.06,0.13,1.97);
      }
    }
    // Segmented, projecting corner curtain with continuous cantilever fins.
    const p=(j,y,r=0)=> {
      const t=j*PI/24;
      return [-0.38-(10.27+r)*cos(t),y,10.48+(10.61+r)*sin(t)];
    };
    for (let j=0;j<12;j++) {
      b.quad('mirror',p(j,h),p(j+1,h),p(j+1,h+5.36),p(j,h+5.36));
      if (i===7) {
        const center=[-0.38,52.89,10.48];
        b.quad('graphite',p(j,52.89),p(j+1,52.89),center,center);
      }
      b.rod('silver',p(j,h,0.07),p(j,h+5.33,0.07),0.065,0.065,4);
      for (const [k,y,w,d] of [['silver',0.15,0.34,0.41],['ice',0.36,0.48,0.062],['graphite',3.42,0.15,0.1]]) {
        beam(b,k,p(j,h+y,w),p(j+1,h+y,w),w+0.15,d);
      }
    }
    b.box('mirror',5.21,h,20.99,11.1,5.27,0.3);
    b.box('silver',5.21,h,21.17,11.2,0.49,0.27);
    for (let j=0;j<8;j++) b.box('silver',j*1.52-0.18,h,21.19,0.084,5.36,0.18);
  }
  // Bronze blades sweep around the glazed quadrant.
  for (let i=0;i<11;i++) {
    const u=-9.92+i*0.91, v=10.63+Math.sqrt(10.47**2-(u+0.38)**2);
    b.box('buff',u,12+0.42*i,v,0.31,34.8,0.52);
  }
  b.box('ink',-10.95,21,-4,0.93,14.4,26);
  b.wall('poster',[-11.46,-16.3],[-11.46,8.3],21.66,13.07);
  b.box('ink',0,16.3,21.54,19.92,11.1,0.77);
  b.wall('poster',[-9.5,21.95],[9.5,21.95],16.87,9.86);
  b.box('ink',0,43.6,21.48,21.78,5.85,0.85);
  b.sign(0,46.54,21.93,21.5,5.69,'سینما آزادی','AZADI  CINEMA',0,'#751e36');
  b.sign(-11.03,45.46,-4.75,28.27,7.14,'پردیس سینمایی آزادی','AZADI  CINEMA  COMPLEX',PI/2,'#192a41');
  for (const s of both) {
    b.box('clay',10.85*s,9.6,-21,1.1,45.5,3.75);
    b.box('redLed',11.44*s,10,-20.4,0.09,44.8,0.25);
    b.box('redLed',s*10.32,14.1,21.46,0.108,27.23,0.15);
  }
  b.rigid=false;
  // Street-height glass, with open double doors on both public fronts.
  for (const s of both) {
    b.box('iron',s*6.59,0,21,7.89,0.19,0.41);
    b.wall('glass',[s*2.63,21],[s*10.42,21],0.17,9.96);
    for (let j=0;j<5;j++) b.box('silver',s*(2.63+1.94*j),0,21,0.14,10.45,0.19);
    b.box('brass',s*2.66,0.3,21.16,0.12,3,0.23);
    b.box('ink',s*10.42,0,-0.4,0.37,10.92,1.2);
  }
  for (const [u,v] of [[-22.8,9.46],[15.4,21]]) {
    b.wall('glass',[-10.45,u],[-10.45,v],0.09,10.33);
    const n=Math.ceil((v-u)/1.92);
    for (let j=0;j<=n;j++) b.box('silver',-10.46,0,u+(v-u)*j/n,0.19,10.67,0.14);
  }
  b.box('ink',10.46,0,-0.88,0.31,10.93,43.7);
  b.box('graphite',0,0,-22.76,21.1,10.12,0.37);
  b.box('ink',0,4.02,22.11,21.95,1.88,5.01);
  b.floor('wine',0,22.11,21.96,5.02,4.018);
  b.sign(0,4.97,24.64,12,1.8,'سینما آزادی','AZADI  CINEMA',0,'#661b32');
  b.box('ink',-11.48,4.09,12.4,2.76,1.51,19.81);
  b.sign(-12.9,4.86,12.24,11.4,1.45,'سینما آزادی','AZADI  CINEMA',PI/2,'#661b32');
  for (let i=-18;i<=18;i++) {
    b.box('bulb',i*0.58,3.92,24.36,0.18,0.14,0.18);
    b.box('bulb',-12.77,3.95,12+i*0.5,0.16,0.16,0.16);
  }
  b.box('silver',0,5.9,22.1,22.21,0.37,5.3);
  b.box('redLed',0,6.11,24.81,22.28,0.085,0.15);
  b.wall('mirror',[-10.46,21],[10.46,21],6.26,4.41);
  for (let j=-5;j<=5;j++) b.box('silver',j*2,6.26,21.17,0.09,4.47,0.12);
  b.floor('porcelain',0,27,22.5,12,0.098,3.7);
  b.floor('pavers',-12.41,3,3.8,38,0.102,3.4);
  for (const x of [-7,0,7]) b.glow(x,23,11);
}

function foyer(b) {
  b.floor('porcelain',0,10.5,21,21,0.13,2.89);
  b.floor('pavers',0,10.5,4.18,21,0.14,2.8);
  for (const s of both) {
    b.box('brass',2.17*s,0.14,10.4,0.085,0.013,20.75);
    b.box('wine',s*6.31,0,0,8.28,10.34,0.5);
    b.box('ink',s*6.6,0.14,2.42,6.86,1.1,4.84);
    b.box('brass',s*6.6,1.18,2.53,7.01,0.1,5.04);
    b.box('ice',s*6.6,0.27,4.87,6.65,0.056,0.036);
    b.box('ink',s*6.6,3.22,3.07,7,1.6,3.81);
    b.sign(s*6.6,4.04,5.012,6.82,1.55,
      s<0?'کافه بستنی پردیس':'گیشه بلیت',s<0?'PARDIS  •  ICE CREAM':'TICKETS',0,s<0?'#07646d':'#612739');
    b.glow(s*6.6,5.75,8);
    for (let j=0;j<9;j++) b.box('bulb',s*6.6+(j-4)*0.78,3.15,4.81,0.2,0.09,0.18);
    for (const z of [8.4,13.3,18.3]) {
      b.rod('brass',[s*5.9,5.39,z],[s*5.9,10.9,z],0.012);
      b.lathe('bulb',s*5.9,z,5.32,[[0,0],[0.44,0.07],[0.25,0.36],[0.08,0.54]],9);
      b.glow(s*5.8,z,6);
    }
  }
  b.box('black',0,3.42,0,4.72,7.22,0.63);
  b.sign(0,4.31,0.341,4.57,1.29,'سالن شهر فرنگ','SHAHR-E FARANG',0,'#74213d');
  for (const x of [4.25,6.6,8.95]) {
    b.box('glass',x,1.27,4.42,2.22,1.86,0.085);
    b.box('silver',x-1.14,1.27,4.42,0.074,1.86,0.092);
    b.box('ink',x,1.3,3.62,0.81,0.55,0.17);
    b.disc('brass',x,4.72,1.29,0.32,0.2,0.036,9);
  }
  // Sloped vitrine and tubs of rose, saffron, pistachio and chocolate.
  b.quad('glass',[-9.89,1.29,5.14],[-3.3,1.29,5.14],[-3.3,2.03,4.49],[-9.89,2.03,4.49]);
  b.box('silver',-6.6,2.02,4.47,6.79,0.06,0.13);
  for (let i=0;i<8;i++) {
    const x=-9.41+0.79*i;
    b.box('silver',x,1.27,4.47,0.73,0.16,0.77);
    for (let j=0;j<3;j++)
      b.ball(['coral','leaf','gold','cedar','pearl','violet','lime','rose'][i],x+0.16*(j-1),1.46,4.54+0.13*cos(3*j),0.183,0.19,0.183,6);
    b.rod('buff',[x,1.29,3.47],[x,1.73,3.47],0.019,0.135);
  }
  table(b,-8,8);
  table(b,7.8,13);
}

function screening(b) {
  b.floor('curtain',0,-11,20.7,22,0.13);
  for (const s of both) {
    b.box('black',10.23*s,0,-11,0.35,10.37,21.92);
    for (let i=0;i<11;i++) {
      const z=-1.24-i*1.83;
      b.box(i%2?'ink':'charcoal',10*s,0.1,z,0.47,9.7,1.65);
      b.box('redLed',9.73*s,0.21,z,0.032,0.052,1.39);
      if (i%2===0) b.box('bulb',9.73*s,3.4,z,0.051,0.32,0.54);
    }
    for (const z of seats) {
      b.box('ink',4.85*s,0.14,z,6.84,0.35,0.78);
      b.box('bulb',1.42*s,0.22,z,0.074,0.06,0.51);
      for (let j=0;j<8;j++) {
        const x=s*(1.9+j*0.84);
        b.box('velvet',x,0.46,z-0.17,0.71,0.17,0.63);
        b.box('wine',x,0.49,z+0.23,0.736,0.79,0.21);
        b.box('velvet',x,1.16,z+0.23,0.69,0.17,0.21);
        b.box('black',x+s*0.397,0.53,z,0.086,0.25,0.68);
      }
    }
  }
  b.box('black',0,0,-21.38,20.94,9.91,2.17);
  b.sign(0,3.94,-0.36,2.74,0.8,'خروج','EXIT',PI,'#154b44');
  b.rigid=true;
  b.datum=b.grade(0,-20);
  const map=graphic(768,384,(c,w,h)=>cityPrint(c,w,h,0));
  map.generateMipmaps=false;
  map.minFilter=T.LinearFilter;
  b.custom.film=new T.MeshBasicMaterial({map});
  b.wall('film',[-7.28,-20.18],[7.28,-20.18],1.54,7.28);
  for (const s of both) for (let j=0;j<6;j++)
    b.box(j%2?'wine':'curtain',s*(7.67+j*0.43),-0.4,-20.1+0.24*cos(j*PI),0.53,9.27,0.48);
  b.rigid=false;
  let last=-1;
  return ms => {
    const frame=Math.floor(ms*0.012);
    if (frame===last) return;
    cityPrint(map.image.getContext('2d'),768,384,frame/12);
    map.needsUpdate=true;
    last=frame;
  };
}

// Build the heavy patches only inside their individual sight ranges. Shared
// colours are local to this game; leave the city's material registry intact.
export function build(game) {
  const palette = {
    solid: lambert(0xffffff,null,{vertexColors:true}),
    glow: new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}),
    mirror: new T.MeshStandardMaterial({color:0x9cbecf,roughness:0.16,metalness:0.73,side:T.DoubleSide}),
    glass: new T.MeshStandardMaterial({color:0x7bcdd9,roughness:0.13,metalness:0.21,
      side:T.DoubleSide,transparent:true,opacity:0.27,depthWrite:false}),
  };
  const grid=[0,0,0];
  const zones=[
    [968,-4002,366,grove,grid],
    [884,-3976,273,promenade,grid],
    [932,-4053,205,terraces,steps],
    [1056,-4104,178,japaneseGarden,grid],
    [1025,-3986,95,birds,grid],
    [985,-3950,110,animalWalk,grid],
    [938,-3933,98,fountain,grid],
    [1036,-3902,91,forester,grid],
    [1059,-3923,180,games,grid],
    [955,-3804,203,bookCity,books],
    [903,-3724,161,emarat85,emarat],
    [1441,-3127,433,cineplex,cinema],
    [1444,-3117,102,foyer,cinema],
    [1438,-3138,54,screening,cinema],
  ].map(([x,z,r,draw,frame])=>({x,z,r,draw,frame}));
  let sky;
  return (x,z,timeMs) => {
    const next=game.scene.userData.sky || 'day';
    if (sky!==next) {
      sky=next;
      palette.glow.color.setScalar(sky==='night' ? 1.85 : sky==='sunset' ? 1.27 : 0.84);
      palette.mirror.envMapIntensity=sky==='night' ? 0.53 : 0.94;
    }
    let active=false, flowing=false;
    for (const q of zones) {
      const d2=(x-q.x)**2+(z-q.z)**2;
      if (d2>q.r*q.r) {
        if (q.node) q.node.visible=false;
        continue;
      }
      if (!q.node) {
        const b=new Patch(q.frame,palette), node=new T.Group();
        node.name='Saei · '+q.draw.name;
        q.animate=q.draw(b);
        q.current=!!b.parts.current;
        b.finish(node);
        game.scene.add(node);
        q.node=node;
      }
      q.node.visible=true;
      if (q.animate && d2 < 27**2) {
        q.animate(timeMs);
        active=true;
      }
      if (q.current && (q.draw===promenade ? Math.abs(x-valiasr(z)-9)<42 && z>-4143 && z<-3807 : d2<82**2))
        flowing=true;
    }
    if (flowing) {
      const m=palette.current;
      m.map.offset.set(0.018*sin(timeMs*0.001),timeMs*0.000059 % 1);
      m.emissiveIntensity=sky==='night' ? 1.05 : 0.46;
    }
    return active || flowing;
  };
}
