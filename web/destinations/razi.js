import * as T from '../vendor/three.module.min.js';
import { graphic, lambert, mats, mesh, polygon } from '../scenery.js';
import { Plaza, tau } from '../plaza.js';
import { beam } from '../architecture.js';
import { groundGroup, height } from '../terrain.js';
import { arcades, bridge, bunkers, decks, garden, kiosks, lamps, seats, shelves, shelters,
  shore, stalls, trees } from './razi-plan.js';

const { cos, sin, PI } = Math, both = [-1, 1];
const paint = {
  ink: 0x182b39, iron: 0x23434b, night: 0x122253, teal: 0x00787c, aqua: 0x39caca,
  green: 0x367450, leaf: 0x507934, stem: 0x9ca939, white: 0xfffcf2, cream: 0xffe6bb,
  ochre: 0xefa02e, yellow: 0xffce44, red: 0xc53538, plum: 0x772d52, rose: 0xe94e67,
  copper: 0xc57645, bronze: 0x9b6244, earth: 0x87492a, wood: 0x56372b, sand: 0xd5b18a,
  blue: 0x2165ad, slate: 0x435268, silver: 0xb5c6cf, skin: 0xce8965, hair: 0x32232a,
  amber: 0xffc15e, pearl: 0xfff0cc, ice: 0x8bf6fa, neon: 0xff5668,
};
const glow = new Set(['amber','pearl','ice','neon']);
const colours = ['teal','red','ochre','blue','aqua','plum'];
const labels = {
  west: ['بوستان رازی','RAZI PARK'], lake: ['دریاچه رازی','RAZI LAKE'],
  boat: ['اسکله قایقرانی','PEDAL BOATS'], fish: ['اسکله ماهیگیری','FISHING PIER'],
  bridge: ['پل دریاچه رازی','LAKE FOOTBRIDGE'], beacon: ['فانوس دریایی','LIGHTHOUSE'],
  fair: ['شهربازی رازی','RAZI FUNFAIR'], tickets: ['بلیت','TICKETS'],
  sweets: ['پشمک','CANDY FLOSS'], drinks: ['شربت','SHARBAT'],
  paint: ['پینت بال رازی','RAZI PAINTBALL'], center: ['فرهنگسرای رازی','RAZI CULTURAL CENTER'],
  books: ['کتابخانه رازی','RAZI LIBRARY'], fanous: ['نگارخانه فانوس','FANOUS GALLERY'],
  market: ['بازارچه صنایع دستی','HANDICRAFTS'], film: ['پردیس سینمایی رازی','RAZI CINEPLEX'],
  hall: ['سالن یک','SCREEN  1'], pottery: ['سفالگری','CERAMICS'],
  loom: ['گلیم','KILIM'], route: ['دریاچه و پل','LAKE & BRIDGE  →'],
  exit: ['خروج','EXIT'],
};
const signs = Object.keys(labels);

// One sheet holds the park's wayfinding and four original screen prints.
// The corresponding colours and silhouettes recur in the cinema short.
function posterSheet() {
  const map = graphic(1536, 1536, c => {
    signs.forEach((key, i) => {
      c.save();
      c.translate(i%3*512, Math.floor(i/3)*160);
      c.fillStyle = i === 15 || (i >= 6 && i <= 10) ? '#792339' : '#064150';
      c.fillRect(0,0,512,160);
      c.strokeStyle = '#d99b59';
      c.lineWidth = 3;
      c.strokeRect(8,8,496,144);
      for (const x of [25,487]) {
        c.fillStyle = '#ffc66a';
        c.beginPath();
        c.moveTo(x,49); c.lineTo(x+10,80); c.lineTo(x,111); c.lineTo(x-10,80);
        c.fill();
      }
      c.textBaseline = 'middle';
      c.textAlign = 'center';
      c.fillStyle = '#fff7dc';
      c.font = 'bold 61px Vazir';
      c.direction = 'rtl';
      c.fillText(labels[key][0],256,55,422);
      c.direction = 'ltr';
      c.fillStyle = '#f9c880';
      c.font = 'bold 32px Inter';
      c.fillText(labels[key][1],256,117,422);
      c.restore();
    });
    for (let i = 0; i < 4; i++) {
      c.save();
      c.translate(i*384,1152);
      c.beginPath(); c.rect(0,0,384,384); c.clip();
      c.fillStyle = ['#e76950','#94d4d1','#33305d','#ffb43a'][i];
      c.fillRect(0,0,384,384);
      c.fillStyle = '#ffe4a0';
      c.beginPath(); c.arc(87+i*64,130,68,0,tau); c.fill();
      for (let k = 0; k < 4; k++) {
        c.fillStyle = ['#ef8d5c','#b7454d','#287c83','#102e48'][k];
        c.beginPath(); c.moveTo(-20,410);
        for (let j = -1; j < 11; j++) c.lineTo(j*43, 149+k*33+37*sin(j*2.7+i+k));
        c.lineTo(420,420); c.fill();
      }
      const x = i%2 ? 110 : 250;
      c.fillStyle = '#ffefc3';
      c.beginPath(); c.moveTo(x-25,266); c.lineTo(x-10,95);
      c.lineTo(x+10,95); c.lineTo(x+25,266); c.fill();
      c.fillStyle = '#ab2f3e';
      c.fillRect(x-14,124,28,21); c.fillRect(x-18,181,36,24);
      c.fillRect(x-22,85,44,9); c.fillRect(x-27,56,54,10);
      c.fillStyle = '#ffe6ad'; c.fillRect(x-12,66,24,19);
      for (let j = 0; j < 48; j++) {
        c.fillStyle = j%3 ? '#1ca8a7' : '#f6ae57';
        c.fillRect((93*j)%373,270+(37*j)%104,12+29*(1+sin(j)),4);
      }
      c.restore();
    }
  });
  return new T.MeshBasicMaterial({ map });
}

function lakeSurface() {
  const n = 128, pixels = new Uint8Array(4*n*n);
  for (let j = 0; j < n*n; j++) {
    const u = j%n*tau/n, v = Math.floor(j/n)*tau/n;
    const a = sin(6*u+15*v+1.6*sin(3*u-v)), b = cos(7*u-8*v+sin(11*v+u));
    pixels[4*j] = 128+26*a+25*b;
    pixels[4*j+1] = 127+38*a-26*b+14*sin(23*v-u);
    pixels[4*j+2] = 249;
    pixels[4*j+3] = 255;
  }
  const normalMap = new T.DataTexture(pixels,n,n);
  normalMap.wrapS = normalMap.wrapT = T.RepeatWrapping;
  normalMap.minFilter = T.LinearMipmapLinearFilter;
  normalMap.magFilter = T.LinearFilter;
  normalMap.generateMipmaps = normalMap.needsUpdate = true;
  return new T.MeshStandardMaterial({ color:0x237f86, normalMap, normalScale:new T.Vector2(0.23,0.28),
    metalness:0.31, roughness:0.21, envMapIntensity:1.28, side:T.DoubleSide, emissive:0x04252b });
}

function materials() {
  const planks = graphic(256,256,c => {
    for (let i = 0; i < 12; i++) {
      c.fillStyle = ['#89523a','#975f41','#a86c45','#98603f'][i%4];
      c.fillRect(0,256*i/12,256,22);
      c.fillStyle = '#492c28';
      c.fillRect(0,256*i/12,256,1.8);
      for (const x of [9,245]) c.fillRect(x,256*i/12+10,2,2);
    }
  });
  return {
    solid: lambert(0xffffff,null,{vertexColors:true}),
    bulbs: new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}),
    prints: posterSheet(), lake: lakeSurface(), timber: lambert(0xffffff,planks),
    net: lambert(0x1d333e,graphic(64,64,c => {
      c.strokeStyle = '#fff'; c.lineWidth = 3;
      c.moveTo(0,0); c.lineTo(64,64); c.moveTo(0,64); c.lineTo(64,0); c.stroke();
    }),{alphaTest:0.22}),
  };
}

// Everything except genuinely moving parts is batched in city coordinates.
// Fold the individual paint colours into two vertex-coloured draws per zone.
class Park extends Plaza {
  constructor() { super({}); }
  local(x, z, a, draw) {
    const old = this.transform, c = cos(a), s = sin(a);
    this.transform = ([u,y,v]) => {
      const p = [x+u*c-v*s,y,z+u*s+v*c];
      return old ? old(p) : p;
    };
    draw();
    this.transform = old;
  }
  quad(key,a,b,c,d,...uv) {
    const f = this.transform;
    if (f) super.quad(key,f(a),f(b),f(c),f(d),...uv);
    else super.quad(key,a,b,c,d,...uv);
  }
  sign(key,x,y,z,w,h,angle = 0) {
    const print = typeof key === 'number', i = print ? key : signs.indexOf(key);
    const u = print ? i*384 : i%3*512, v = print ? 1152 : Math.floor(i/3)*160;
    const sx = print ? 384 : 512, sy = print ? 384 : 160;
    const p = (a,b) => [x+a*w*0.5*cos(angle),y+b*h*0.5,z+a*w*0.5*sin(angle)];
    this.quad('prints',p(-1,-1),p(1,-1),p(1,1),p(-1,1));
    const l = (u+2)/1536, r = (u+sx-2)/1536, top = 1-(v+2)/1536, bot = 1-(v+sy-2)/1536;
    this.parts.prints.uv.splice(-8,8,l,bot,r,bot,r,top,l,top);
  }
  board(key,x,z,a,w = 3.6) {
    this.local(x,z,a,() => {
      for (const s of both) this.box('iron',s*w*0.4,0,0,0.13,2.2,0.13);
      this.box('copper',0,1.08,0,w+0.12,1.18,0.16);
      this.sign(key,0,1.67,0.092,w,1.12);
      this.sign(key,0,1.67,-0.092,w,1.12,PI);
    });
  }
  finishPark(parent, m, grounded = true) {
    const group = new T.Group();
    if (this.trees) group.userData.trees = this.trees;
    const parts = {};
    for (const [key,src] of Object.entries(this.parts)) {
      if (!Object.hasOwn(paint,key)) { parts[key] = src; continue; }
      const col = new T.Color(paint[key]);
      const dst = parts[glow.has(key) ? 'bulbs' : 'solid'] ??= { pos:[],idx:[],uv:[],rgb:[] };
      const offset = dst.pos.length/3;
      for (let i = 0; i < src.pos.length; i += 3) {
        dst.pos.push(src.pos[i],src.pos[i+1],src.pos[i+2]);
        dst.rgb.push(col.r,col.g,col.b);
      }
      for (const uv of src.uv) dst.uv.push(uv);
      for (const i of src.idx) dst.idx.push(i+offset);
    }
    for (const [key,{pos,idx,uv,rgb}] of Object.entries(parts)) {
      const g = new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
      g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      if (rgb) g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
      g.setIndex(idx);
      if (!grounded) g.computeVertexNormals();
      const obj = mesh(group,g,m[key] ?? mats[key]);
      obj.name = 'Razi · '+key;
      obj.castShadow = grounded && (key === 'solid' || key === 'bond');
    }
    if (grounded) groundGroup(group,0,0,[m.lake,m.timber,mats.grass,mats.walk,mats.pavers,
      mats.lampPool,mats.shadow,mats.porcelain]);
    parent.add(group);
    return group;
  }
}

function visitor(b,x,z,a,i,pose = '',base = 0.13) {
  const sit = pose === 'sit', long = i%2, c = colours[i%6], scarf = ['cream','plum','ink'][i%3];
  const y = sit ? base-0.4 : base;
  b.local(x,z,a,() => {
    for (const s of both) {
      const u = s*0.105, step = sit ? 0.39 : s*0.093;
      b.box('ink',u,base,step+0.049,0.149,0.104,0.24);
      b.rod('slate',[u,base+0.09,step],[u,base+0.46,step],0.071,0.091,5);
      b.rod('slate',[u,base+0.46,step],[u,y+0.87,0],0.091,0.111,5);
      const hand = pose === 'read' || sit || pose === 'fish';
      const t = [s*0.264,y+1.06,0.112], p = [s*0.168,y+(hand ? 1.14 : 0.857),hand ? 0.344 : 0.162];
      b.rod(c,[s*0.18,y+1.36,0],t,0.083,0.068,5);
      b.rod(c,t,p,0.068,0.055,5);
      b.rod('skin',p,[p[0],p[1]-0.074,p[2]+0.034],0.062,0.044,5);
    }
    b.lathe(c,0,0,y,[[long ? 0.275 : 0.224,sit || !long ? 0.8 : 0.55],
      [0.19,1.08],[0.236,1.334],[0.104,1.427]],7,0.73);
    b.lathe('skin',0,0.038,y,[[0.085,1.38],[0.126,1.484],[0.13,1.633],[0.073,1.706]],7,1.05);
    b.lathe(long ? scarf : 'hair',0,-0.015,y,[[0.142,1.61],[0.12,1.72],[0,1.762]],7,1.25);
    if (long) {
      b.rod(scarf,[0,y+1.63,-0.058],[0,y+1.366,-0.036],0.127,0.188,6);
      b.rod(scarf,[0.094,y+1.47,0.116],[0.15,y+1.05,0.119],0.063,0.041,5);
    }
    if (pose === 'read') {
      b.box('night',0,y+1.055,0.348,0.36,0.037,0.219);
      b.box('cream',0,y+1.092,0.348,0.34,0.032,0.205);
    }
    if (!sit && base < 0.3) b.floor('shadow',0,0,1.66,1.12,0.21);
  });
}

function lantern(b,x,z,y,r = 0.24) {
  b.lathe('iron',x,z,y,[[0,0],[r,0.16],[r,0.21]],6);
  b.lathe('pearl',x,z,y,[[r,0.21],[r*1.14,0.58]],6);
  b.lathe('copper',x,z,y,[[r*1.5,0.57],[0,0.83]],6);
}

function landscape(b) {
  polygon(b,'grass',garden,0.01,5);
  for (const tree of trees) b.tree(...tree);
  for (const [x,z] of lamps) {
    b.lathe('iron',x,z,0,[[0.18,0],[0.13,0.54],[0.075,0.74],[0.053,3.54]],6);
    lantern(b,x,z,3.5);
    b.floor('lampPool',x,z,11,11,0.216);
  }
  for (const seat of seats) b.bench(...seat);
  // Connect the mapped promenade and the grid of walks north of the shops.
  for (const [w, ...points] of [
    [6,[-934,3392.6],[-822,3385],[-809,3397],[-800,3401]],
    [4,[-813,3399],[-825,3445],[-834,3494],[-833,3512]],
    [3.8,[-898,3390],[-890,3462],[-839,3500],[-779,3521]],
    [4,[-849,3388],[-832,3328],[-805,3294],[-782,3294]],
    [5,[-803,3263],[-764,3227],[-750,3200],[-733,3158],[-774,3159]],
    [3.9,[-779,3160],[-777,3198],[-764,3227]],
    [4.1,[-642,3420],[-619,3438],[-619,3486]],
    [4,[-710,3338],[-692,3332]], [5,[-664,3368],[-618,3364]],
    [4,[-771,3527],[-737,3528],[-737,3510]],
  ]) {
    for (let i = 1; i < points.length; i++) b.road(points[i-1],points[i],w,0.056,'walk');
  }
  for (const [x,z,a,i] of [[-904,3389,1,1],[-906,3389,-1.7,3],[-840,3389,2,4],
    [-815,3405,-0.5,5],[-777,3477,-1.2,3],[-728,3518,-2,4],[-647,3461,1.36,2],
    [-660,3374,1.9,0],[-701,3338,2,3],[-810,3289,-1,1],[-749,3199,0.3,4],
    [-777,3162,-1,5],[-798,3206,2.3,2],[-853,3180,0.5,2]]) visitor(b,x,z,a,i);
}

function waterline(b) {
  polygon(b,'lake',shore,0.084,10);
  const n = shore.length;
  const normal = i => {
    const [x,z] = shore[(i+n)%n], [a,c] = shore[(i+1)%n], d = Math.hypot(a-x,c-z);
    return [(c-z)/d,(x-a)/d];
  };
  // Mitre the promenade and the two lines of coping all the way round the
  // surveyed polygon. The narrow south-east corner meets a neighbouring lot.
  const edge = (i,w,y) => {
    const [x,z] = shore[i%n], [u,v] = normal(i-1), [a,c] = normal(i);
    const f = w/Math.max(0.65,1+u*a+v*c);
    return [x+f*(u+a),y,z+f*(v+c)];
  };
  for (let i = 0; i < n; i++) {
    const [x,z] = shore[i], [a,c] = shore[(i+1)%n], [u,v] = normal(i), d = Math.hypot(a-x,c-z);
    const width = j => j === 21 || j === 22 ? 3.6 : 6.1;
    b.quad('pavers',edge(i,0,0.115),edge(i+1,0,0.115),edge(i+1,width(i+1),0.115),
      edge(i,width(i),0.115),d/4,1.3);
    b.quad('porcelain',edge(i,0,0.151),edge(i+1,0,0.151),edge(i+1,0.53,0.151),edge(i,0.53,0.151),d/2,0.3);
    b.quad('porcelain',edge(i,0,-0.13),edge(i+1,0,-0.13),edge(i+1,0,0.15),edge(i,0,0.15),d/2,0.24);
    const count = Math.ceil(d/4.4);
    const p = (t,w,y) => [x+t*(a-x)+w*u,y,z+t*(c-z)+w*v];
    for (let k = 0; k < count; k++) {
      const t = (k+0.5)/count;
      const [px,,pz] = p(t,0.2,0);
      if (decks.some(([cx,cz,w,l]) => Math.abs(px-cx)<w+3 && Math.abs(pz-cz)<l+3) ||
        (pz > 3337 && pz < 3386 && px < -704 && px > -804)) continue;
      if ((k+i)%4 === 1) {
        b.box('iron',px,0.1,pz,0.15,0.47,0.15);
        b.box('pearl',px,0.57,pz,0.17,0.091,0.17);
        b.box('copper',px,0.661,pz,0.2,0.05,0.2);
      } else if ((k+2*i)%5 === 0) {
        // A sparse fringe of rushes, lily leaves and seed heads.
        for (let j = 0; j < 17; j++) {
          const t1 = t+sin(2.4*j)*1.46/d, w = -0.22-0.034*j;
          const h = 0.6+0.47*sin(j+0.4*i);
          b.quad(j%3 ? 'leaf' : 'stem',p(t1,w,0.058),p(t1+0.106/d,w,0.06),
            p(t1+0.21/d,w+0.127,h),p(t1+0.18/d,w+0.134,h+0.26));
          if (j%4 === 0) {
            const [rx,,rz] = p(t1,w-0.63,0);
            b.ring('green',rx,rz,0.111,0.26,0.21,0.21,7,j,5.75);
            b.rod('wood',p(t1,w,h*0.8),p(t1+0.04/d,w,h+0.32),0.032,0.022,4);
          }
        }
      }
    }
  }
}

function pavilion(b,x,z) {
  b.disc('porcelain',x,z,0.083,3.8,3.8,0.142,8);
  const pt = (i,r,h) => [x+r*cos((i+0.5)*tau/8),h,z+r*sin((i+0.5)*tau/8)];
  for (let i = 0; i < 8; i++) {
    const post = h => pt(i,3.16,h);
    b.rod('wood',post(0.21),post(3.55),0.137,0.115,7);
    b.rod('copper',post(0.24),post(0.61),0.15);
    for (const s of both) beam(b,'earth',post(2.58),pt(i+s*0.33,2.95,3.44),0.119);
    beam(b,'wood',post(3.42),pt(i+1,3.16,3.42),0.19,0.21);
    const a = pt(i,4.32,3.51), d = pt(i+1,4.32,3.51);
    b.quad(i%2 ? 'teal' : 'green',a,d,pt(i+1,1.36,4.76),pt(i,1.36,4.76));
    beam(b,'copper',a,pt(i,1.36,4.78),0.073);
    beam(b,'bronze',a,d,0.14,0.18);
    beam(b,'amber',pt(i,4.28,3.39),pt(i+1,4.28,3.39),0.052);
    if (i%2 === 0) {
      beam(b,'earth',pt(i,2.69,0.66),pt(i+1,2.69,0.66),0.43,0.124);
      for (const t of [i,i+1]) b.rod('wood',pt(t,2.69,0.2),pt(t,2.69,0.66),0.087,0.09,5);
    }
  }
  b.lathe('wood',x,z,4.71,[[1.31,0],[1.09,0.36]],8);
  b.lathe('copper',x,z,5.04,[[1.59,0],[0.2,0.56],[0,0.91]],8);
  lantern(b,x,z,2.72);
  b.floor('lampPool',x,z,9,9,0.252);
}

function pier(b) {
  for (const [i,[x,z,w,d]] of decks.entries()) {
    b.floor('timber',x,z,w*2,d*2,0.181+i*0.01,2.8);
    for (const s of both) for (const j of both) {
      const a = x+s*(w-0.12), c = z+j*(d-0.12);
      b.lathe('wood',a,c,0,[[0.14,0],[0.14,0.73],[0,0.73]],6);
      b.lathe('amber',a,c,0.6,[[0.153,0],[0.153,0.063]],6);
    }
  }
  for (const [x,z] of shelters) pavilion(b,x,z);
  b.sign('fish',-764.94,2.93,3294,3.04,0.88,PI/2);
  b.sign('boat',-738,2.93,3505.94,3.12,0.93);
  b.board('lake',-771,3440.5,PI/2);
  b.board('bridge',-709,3333.5,-PI/2);
  for (const s of both) {
    const x = -738+2.18*s;
    for (let i = 0; i < 4; i++) {
      const z = 3493+i*2.18;
      b.box('teal',x,0.17,z,0.134,0.86,0.134);
      beam(b,'cream',[x,0.89,z],[x,0.89,z+2.18],0.054);
    }
    for (const z of [3488.5,3491]) {
      beam(b,'bronze',[-738+s*8.48,0.45,z],[-738+s*9.92,0.48,z+s*0.5],0.044);
    }
    // Two lines, floats and a bucket on the fishing platform.
    const z = 3294+s*3.97;
    visitor(b,-758.3,z,-PI/2,s+3,'fish',0.211);
    const tip = [-754,2.79,z+s*0.92];
    b.rod('ochre',[-758.1,1.2,z],tip,0.039,0.013,5);
    b.rod('silver',tip,[-752.8,0.16,z+s*1.03],0.009,0.009,3);
    b.ball('red',-752.8,0.15,z+s*1.03,0.091,0.12,0.091,5);
    b.lathe('blue',-758.5,z-s*0.78,0.214,[[0.14,0],[0.19,0.34],[0.16,0.34]],7);
  }
  visitor(b,-739.7,3487,0.9,1,'',0.2);
  visitor(b,-742,3491,1.76,3,'',0.2);
  visitor(b,-734,3490,-1.69,4,'',0.2);
}

function crossing(b) {
  // Brass light strips and splayed trestles only. Use the same height rule
  // as Overpasses, including its endpoint interpolation over the basin.
  const lengths = [0];
  for (let i = 1; i < bridge.length; i++) lengths.push(lengths[i-1]+
    Math.hypot(bridge[i][0]-bridge[i-1][0],bridge[i][1]-bridge[i-1][1]));
  const start = height(...bridge[0]), end = height(...bridge.at(-1));
  const p = (i,r,y) => {
    const [x,z] = bridge[i], [u,v] = bridge[Math.max(i-1,0)];
    const [a,c] = bridge[Math.min(i+1,bridge.length-1)];
    const f = r/Math.hypot(a-u,c-v), level = start+(end-start)*lengths[i]/lengths.at(-1);
    return [x-(c-v)*f,5.4+y+Math.max(0,level-height(x,z)),z+(a-u)*f];
  };
  for (let i = 0; i < bridge.length; i++) {
    for (const s of both) {
      const a = p(i,1.6*s,0.11);
      if (i > 0) {
        beam(b,'teal',p(i-1,1.6*s,0.11),a,0.13,0.32);
        beam(b,'amber',p(i-1,1.61*s,-0.12),p(i,1.61*s,-0.12),0.08,0.074);
      }
      if (i%2) continue;
      b.rod('iron',a,p(i,1.6*s,2.07),0.082,0.054,6);
      const [x,y,z] = p(i,1.6*s,2.07);
      lantern(b,x,z,y,0.175);
      if (i%4 === 2 && i+1 < bridge.length) {
        b.rod('teal',p(i,0.37*s,-5.58),p(i,0.42*s,-2.36),0.36,0.271,7);
        for (const k of both) b.rod('teal',p(i,0.42*s,-2.4),p(i+k,1.3*s,-0.44),0.259,0.185,6);
      }
    }
  }
}

function lighthouse(b,parent,m) {
  const x = -631, z = 3446;
  b.disc('pavers',x,z,0.01,8.4,8.4,0.114,28);
  b.lathe('bronze',x,z,0,[[4.5,0],[4.5,0.58],[4.08,0.76],[4.08,1.02],[3.6,1.02]],28);
  const size = y => 3.7-y*0.051;
  for (let i = 0; i < 7; i++) {
    const a = 1+4.38*i, d = a+4.38;
    b.lathe(i%2 ? 'red' : 'white',x,z,0,[[size(a),a],[size(d),d]],28);
    b.lathe('bronze',x,z,0,[[size(d)+0.05,d],[size(d)+0.05,d+0.082]],28);
    if (i === 0) continue;
    const t = i*1.64, p = y => [x+size(y)*cos(t),y,z+size(y)*sin(t)];
    b.rod('iron',p(a+1.3),p(a+2.94),0.47,0.47,7);
    b.rod('amber',p(a+1.48),p(a+2.76),0.482,0.482,7);
  }
  b.lathe('iron',x,z,31.54,[[2.1,0],[3.6,1.04],[3.6,1.56],[1.67,1.56],[1.67,1.97]],24);
  b.lathe('amber',x,z,32.74,[[3.64,0],[3.64,0.18]],24);
  b.lathe('clear',x,z,33.48,[[1.73,0],[1.73,3.3]],16);
  b.lathe('red',x,z,36.73,[[2.35,0],[2.35,0.31],[0.54,2.14],[0,2.42]],16);
  b.rod('bronze',[x,38.62,z],[x,40,z],0.094,0.044,6);
  b.ball('pearl',x,40,z,0.129);
  for (let i = 0; i < 24; i++) {
    const a = i*tau/24;
    const p = (r,y,t = a) => [x+r*cos(t),y,z+r*sin(t)];
    b.rod('iron',p(3.49,33.06),p(3.49,34.21),0.053,0.053,5);
    beam(b,'iron',p(3.49,34.21),p(3.49,34.21,a+tau/24),0.095);
    if (!(i%3)) b.rod('iron',p(1.75,33.11),p(1.75,36.79),0.093,0.093,5);
  }
  b.box('ink',x,1,z-3.46,1.68,2.88,0.36);
  b.sign('beacon',x,4.42,z-3.7,3.48,1.07,PI);
  b.floor('lampPool',x,z,16,16,0.182);
  // Revolving dioptric lens. At dusk two thin translucent fans appear
  // above the park without introducing shadow lights or a reflection pass.
  const lens = new Park();
  lens.box('iron',0,-1.34,0,1.34,2.68,0.88);
  for (const s of both) lens.ball('pearl',0,0,s*0.66,0.81,1.19,0.58,8);
  const rotor = lens.finishPark(parent,m,false);
  rotor.position.set(x,height(x,z)+35.1,z);
  const fan = new T.MeshBasicMaterial({ color:0xffe6ac,transparent:true,opacity:0.045,
    depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending });
  const cone = new T.CylinderGeometry(0.7,4.6,48,8,1,true);
  for (const s of both) mesh(rotor,cone,fan,0,-1.6,s*24).rotation.x = -s*1.5;
  return (t,sky) => {
    rotor.rotation.y = t*0.51;
    fan.visible = sky !== 'day';
    fan.opacity = sky === 'sunset' ? 0.024 : 0.05;
  };
}

function boat(b,key,riders) {
  // Twin pedal floats, scalloped striped sunshade, transom and wake.
  for (const s of both) {
    b.lathe(key,s*0.76,0,-0.26,[[0.27,0],[0.39,0.55],[0.31,0.73],[0,0.73]],10,4.75);
    b.lathe('cream',s*0.76,0,0.2,[[0.403,0],[0.399,0.081]],10,4.75);
    for (const k of both) b.rod('silver',[s*0.918,0.44,k*0.83],[s*0.81,2.03,k*0.89],0.041,0.035,5);
    if (riders) {
      visitor(b,0.423*s,0.22,PI,s+3,'sit',0.409);
      b.quad('spray',[s*0.65,0.042,1.1],[s*1.15,0.042,1.29],
        [s*2.28,0.044,5.21],[s*2.21,0.044,5.14]);
    }
    for (let j = 0; j < 6; j++) {
      const z = -1.32+j*0.44, tint = j%2 ? 'cream' : key;
      b.quad(tint,[0,2.25,z],[s*1.22,2.04,z],[s*1.22,2.04,z+0.44],[0,2.25,z+0.44]);
      b.quad(tint,[s*1.22,2.04,z],[s*1.22,1.94,z+0.11],
        [s*1.22,1.94,z+0.33],[s*1.22,2.04,z+0.44]);
    }
  }
  b.box('white',0,0.11,0,1.83,0.27,2.64);
  b.box(key,0,0.38,0.34,1.45,0.149,0.61);
  b.box('white',0,0.5,0.56,1.54,0.48,0.14);
  b.box(key,0,0.38,1.16,1.65,0.209,0.38);
  b.box('silver',0,0.62,1.22,0.068,0.5,0.09);
  b.box('red',0,0.9,1.22,0.37,0.22,0.037);
}

function boats(b,parent,m) {
  for (const [i,x] of [-748,-728].entries()) b.local(x,3489,PI*i,() => boat(b,i ? 'rose' : 'teal',false));
  const fleet = [[-739,3291,12,21,0.08,'red'],[-713,3426,38,32,-0.043,'ochre'],
    [-713,3426,51,48,0.036,'aqua'],[-713,3426,22,18,0.091,'rose']].map(([x,z,r,d,v,c],i) => {
    const hull = new Park();
    boat(hull,c,true);
    const g = hull.finishPark(parent,m,false);
    return t => {
      const a = t*v+i*1.92;
      const u = x+r*cos(a), w = z+d*sin(a);
      g.position.set(u,height(u,w)+0.107+0.027*sin(3*t+i),w);
      g.rotation.set(0.013*cos(3*t+i),Math.atan2(v*r*sin(a),-v*d*cos(a)),0.028*sin(2*t+i),'YXZ');
    };
  });
  return t => { for (const move of fleet) move(t); };
}

function fountains(b,parent,m) {
  const x = -713, z = 3427;
  const sprays = [0,1].map(k => {
    const q = new Park();
    for (let i = 0; i < 12; i++) {
      const a = (i+0.5*k)*tau/12;
      const pos = t => {
        const r = k ? 3.2+6*t : 1+1.8*t;
        return [r*cos(a),t*(1-t)*(k ? 19 : 38)*(1+0.14*cos(3*a)),r*sin(a)];
      };
      const [u,,v] = pos(0);
      b.disc(k ? 'ice' : 'pearl',x+u,z+v,0.089,0.22,0.22,0.073,7);
      for (let j = 0; j < 10; j++) q.rod('spray',pos(j/10),pos((j+1)/10),0.096,0.116,4);
      const [dx,,dz] = pos(1);
      b.ring('spray',x+dx,z+dz,0.169,0.81,0.69,0.149,9);
    }
    const g = q.finishPark(parent,m,false);
    g.position.set(x,height(x,z)+0.16,z);
    return g;
  });
  return t => {
    sprays[0].scale.y = 0.86+0.16*sin(t*1.82);
    sprays[1].scale.y = 0.8+0.28*cos(t*1.8);
  };
}

function lake(b,parent,m) {
  waterline(b);
  pier(b);
  crossing(b);
  const lens = lighthouse(b,parent,m), fleet = boats(b,parent,m), jets = fountains(b,parent,m);
  return (t,sky) => {
    m.lake.normalMap.offset.set(t*0.021,t*0.029);
    m.lake.emissiveIntensity = sky === 'night' ? 0.67 : 0.26;
    lens(t,sky);
    fleet(t);
    jets(t);
  };
}

function westGate(b) {
  b.floor('pavers',-922,3391.8,14,20,0.098,4);
  b.local(-922,3391.8,PI/2,() => {
    for (const s of both) {
      b.box('bond',s*6.4,0.05,0,4.7,0.56,2.4);
      b.box('cream',s*6.4,0.61,0,4.84,0.13,2.49);
      b.box('teal',s*4.68,0.65,0,1.3,4.12,1.35);
      b.wall('faience',[s*4.68-0.49,0.69],[s*4.68+0.49,0.69],0.86,3.8,1,4);
      for (let j = 0; j < 17; j++) {
        const x = s*(5.6+j*0.171);
        b.rod('leaf',[x,0.72,0],[x,1.28+0.19*sin(j),0],0.21,0.36,5);
        b.lathe(j%2 ? 'rose' : 'yellow',x,0.21,1.27+0.19*sin(j),[[0.06,0],[0.153,0.19],[0,0.28]],5);
      }
    }
    // Thin copper ribs describe a pair of rolling waves over the opening.
    const h = x => 5.57+0.51*cos(x*0.684)+0.079*x;
    for (let i = 0; i < 32; i++) {
      const a = i*0.5-8, c = a+0.5;
      b.quad('teal',[a,h(a),-1.6],[c,h(c),-1.6],[c,h(c),1.6],[a,h(a),1.6]);
      beam(b,'copper',[a,h(a),-1.76],[a,h(a),1.76],0.14,0.29);
      beam(b,'amber',[a,h(a),1.61],[c,h(c),1.61],0.066);
    }
    b.box('iron',0,3.76,0,7.36,2,0.38);
    for (const s of both) b.sign('west',0,4.74,s*0.21,7.02,1.86,s === 1 ? 0 : PI);
    for (const x of [-3.6,3.6]) lantern(b,x,0,2.95);
  });
  for (const [i,[x,z,a]] of kiosks.entries()) {
    b.local(x,z,a,() => {
      b.box('cream',0,0,0,4.92,1.09,3);
      b.box('wood',0,1.09,0,5.06,0.13,3.29);
      b.box('teal',0,1.16,-1.45,4.91,2.24,0.12);
      for (const s of both) b.box('teal',s*2.35,1.2,1.43,0.116,2.14,0.112);
      for (let j = 0; j < 12; j++) {
        const k = j%2 ? 'cream' : colours[i+1], u = (j-6)*0.46;
        b.quad(k,[u,3.28,-1.61],[u+0.46,3.28,-1.61],[u+0.46,2.8,2.06],[u,2.8,2.06]);
        b.wall(k,[u,2.06],[u+0.46,2.06],2.55,0.25);
        b.lathe(i === 1 ? 'rose' : 'ochre',u*0.67,1.2,1.22,[[0.086,0],[0.118,0.26],[0,0.35]],6);
      }
      b.box('iron',0,2.81,1.73,3.62,1.12,0.15);
      b.sign(['tickets','sweets','drinks'][i],0,3.37,1.82,3.5,1.04);
      visitor(b,0.56,0.33,0,i+2,'',0.21);
      visitor(b,-0.9,2.35,PI,i+3);
    });
  }
}

function wheel(b,parent,m) {
  const x = -865, z = 3360, a = -0.44, h = 13.2, r = 10.77;
  b.floor('pavers',x,z,32,28,0.083,3.5);
  b.local(x,z,a,() => {
    b.box('teal',0,0,0,21.46,0.67,9.12);
    for (const s of both) {
      for (const k of both) b.rod('cream',[s*6.2,0.67,k*3.63],[0,h,k*1.95],0.4,0.24,7);
      b.rod('red',[s*8,0.57,0],[0,h,0],0.33,0.25,7);
      b.box('ochre',s*7,0.67,3.66,6.45,1.11,0.22);
    }
    b.rod('ink',[0,h,-2.36],[0,h,2.36],0.78);
    b.box('red',0,2.45,4.53,7.18,1.6,0.18);
    b.sign('fair',0,3.24,4.64,6.94,1.42);
    for (const s of both) b.box('iron',s*3.41,0.68,4.52,0.12,1.99,0.12);
  });
  const q = new Park();
  for (let i = 0; i < 48; i++) {
    const t = i*tau/48;
    const pt = (u,d,f = 0) => [u*cos(t+f),u*sin(t+f),d];
    for (const s of both) {
      const d = s*1.23;
      q.rod('red',pt(r,d),pt(r,d,tau/48),0.14,0.14,5);
      q.rod('amber',pt(r-0.84,d),pt(r-0.84,d,tau/48),0.075,0.075,4);
      q.rod('cream',pt(r,d),pt(r-0.84,d,tau/48),0.058,0.058,4);
      if (i%2 === 0) {
        q.rod('teal',pt(1,d*0.64),pt(r,d),0.11,0.078,4);
        q.rod(i%4 ? 'neon' : 'ice',pt(2,d),pt(6.76,d,PI/8),0.074,0.055,4);
      }
    }
    if (i%4 === 0) q.rod('iron',pt(r,-1.31),pt(r,1.31),0.095);
  }
  q.ball('ochre',0,0,0,1.47,1.47,1.65,12);
  const pivot = new T.Group();
  parent.add(pivot);
  pivot.position.set(x,height(x,z)+h,z);
  pivot.rotation.y = -a;
  const rim = q.finishPark(pivot,m,false);
  // Counter-rotating tubs stay upright. One instanced draw for all cabins.
  const tub = new Park();
  tub.box('white',0,-1.79,0,1.72,0.77,1.87);
  tub.box('cream',0,-0.23,0,1.86,0.15,1.93);
  for (const s of both) for (const k of both) tub.box('silver',s*0.74,-1.11,k*0.85,0.053,1,0.053);
  const source = tub.finishPark(pivot,m,false);
  const cabins = new T.InstancedMesh(source.children[0].geometry,m.solid,12);
  pivot.remove(source);
  pivot.add(cabins);
  const matrix = new T.Matrix4();
  for (let i = 0; i < 12; i++) cabins.setColorAt(i,new T.Color(paint[colours[i%6]]));
  return t => {
    rim.rotation.z = t*0.104;
    for (let i = 0; i < 12; i++) {
      const a = t*0.104+i*tau/12;
      cabins.setMatrixAt(i,matrix.makeTranslation(r*cos(a),r*sin(a),0));
    }
    cabins.instanceMatrix.needsUpdate = true;
  };
}

function swings(b,parent,m) {
  b.disc('pavers',-869,3414,0.085,9.74,9.74,0.09,26);
  b.lathe('teal',-869,3414,0,[[2.1,0],[2.1,0.87],[0.86,1.74],[0.69,6.19]],16);
  const q = new Park();
  for (let i = 0; i < 20; i++) {
    const t = i*tau/20;
    const p = (r,y,a=0) => [r*cos(t+a),y,r*sin(t+a)];
    const c = i%2 ? 'cream' : 'red';
    q.quad(c,p(0.06,8.35),p(4.91,6.95),p(4.91,6.95,tau/20),p(0.06,8.35,tau/20));
    q.quad(c,p(4.91,6.95),p(4.91,6.37),p(4.91,6.37,tau/20),p(4.91,6.95,tau/20));
    q.rod('amber',p(4.92,6.35),p(4.92,6.35,tau/20),0.062,0.062,4);
    if (i%2) continue;
    for (const k of both) q.rod('silver',p(4.7,6.89,k*0.07),p(6.11,1.31,k*0.063),0.024,0.024,4);
    q.local(6.11*cos(t),6.11*sin(t),t,() => {
      q.box(colours[(i/2)%6],0,1.25,0,0.8,0.21,0.68);
      q.box('ochre',0,1.46,-0.285,0.81,0.55,0.12);
      if (i%4 === 0) visitor(q,0,0,0,i,'sit',1);
    });
  }
  const g = q.finishPark(parent,m,false);
  g.position.set(-869,height(-869,3414),3414);
  return t => { g.rotation.y = -0.54*t; };
}

function paintball(b) {
  b.floor('grass',-796,3443.5,20,31,0.076,3);
  for (const [x,z,r] of bunkers) {
    const h = r*1.51;
    b.lathe(z%2 ? 'blue' : 'rose',x,z,0,[[r,0],[r,h*0.74],[r*0.75,h],[0,h]],10);
    b.lathe('yellow',x,z,0,[[r+0.03,h*0.43],[r+0.03,h*0.63]],10);
    b.floor('shadow',x,z,4*r,3.6*r,0.098);
  }
  const line = [[-806,3443],[-806,3428],[-786,3428],[-786,3459],[-806,3459],[-806,3447]];
  for (let j = 1; j < line.length; j++) {
    const [x,z] = line[j-1], [u,v] = line[j], n = Math.ceil(Math.hypot(u-x,v-z)/4.3);
    b.wall('net',[x,z],[u,v],0,3.51,n*8,6);
    beam(b,'iron',[x,3.5,z],[u,3.5,v],0.122);
    for (let i = 0; i <= n; i++) b.box('iron',x+(u-x)*i/n,0,z+(v-z)*i/n,0.13,3.57,0.13);
  }
  b.box('ink',-806,2.59,3445,0.21,1.61,5.61);
  b.sign('paint',-806.12,3.4,3445,5.31,1.43,PI/2);
  for (const [i,[x,z]] of [[-800,3435],[-791,3449],[-799,3453],[-789,3435]].entries()) {
    visitor(b,x,z,0.69*i,i%2 ? 2 : 4);
    b.lathe('ink',x,z,1.59,[[0.168,0],[0.169,0.21],[0,0.32]],7);
    b.lathe('aqua',x,z,1.65,[[0.18,0],[0.18,0.072]],7);
  }
}

function fairground(b,parent,m) {
  westGate(b);
  paintball(b);
  const spin = wheel(b,parent,m), turn = swings(b,parent,m);
  for (const [x,z,a,i] of [[-871,3372,2,1],[-868,3373,3,2],[-863,3375,3.25,3],
    [-852,3382,1.9,4],[-858,3401,0.8,2],[-864,3403,0.7,5],[-884,3408,-1.1,1],
    [-814,3447,-1.2,3],[-811,3448,2.6,0]]) visitor(b,x,z,a,i);
  return t => { spin(t); turn(t); };
}

function library(b) {
  b.floor('porcelain',-929,3144,38,15,0.12,3);
  b.box('bond',-929,0,3137.3,38,5.63,0.42);
  b.box('teal',-929,5.55,3144.4,39,0.44,15.7);
  b.floor('cream',-929,3144.4,39,15.7,5.52);
  b.box('copper',-929,4.27,3152.4,39,0.28,1.9);
  b.box('iron',-929,3.54,3153.13,8.2,2.01,0.22);
  b.sign('books',-929,4.55,3153.27,7.99,1.93);
  for (const s of both) {
    b.box('bond',-929+s*19,0,3144.4,0.36,5.66,14.4);
    b.box('bond',-929+s*10.7,0,3151.5,16.56,0.92,0.43);
    b.box('stoneRose',-929+s*10.7,4.36,3151.5,16.56,1.18,0.44);
    b.wall('clear',[-929+s*2.39,3151.5],[-929+s*19,3151.5],0.92,3.45);
    for (let j = 0; j < 8; j++) {
      const x = -929+s*(2.44+j*2.34);
      b.box('wood',x,0.57,3151.59,0.17,4.04,0.39);
      b.box('ochre',x,0.77,3151.82,0.17,0.49,0.09);
    }
    const x = -929+s*4.6;
    b.box('wood',x,0.16,3144,2.43,0.81,1.95);
    b.box('bronze',x,0.97,3144,2.67,0.12,2.1);
    b.box('pearl',x,4.99,3144,3.88,0.063,0.43);
    b.box('iron',x,1.09,3144,0.074,0.48,0.074);
    b.box('green',x,1.51,3144,0.68,0.21,0.31);
    for (let j = 0; j < 5; j++) b.box(colours[j],x+0.69,1.09+j*0.06,3144.36,0.39,0.053,0.51);
    visitor(b,x,3145.52,PI,s+3,'read');
  }
  for (const x of shelves) {
    b.box('wood',x,0.13,3144,0.72,2.51,8);
    for (let i = 0; i < 5; i++) {
      const y = 0.26+i*0.46;
      b.box('copper',x,y,3144,0.92,0.046,8);
      for (let j = 0; j < 30; j++) {
        b.box(colours[(j*5+i)%6],x,y+0.047,3140.2+j*0.26,0.82,0.31+sin(7*j+x)*0.065,0.231);
      }
    }
  }
  visitor(b,-921,3143,-1.47,5,'read');
  visitor(b,-937.5,3147,1.62,3,'read');
}

function gallery(b) {
  for (const [x,w] of arcades) {
    b.box('teal',x,5.02,3150,w+0.54,0.42,8.81);
    b.floor('cream',x,3150,w+0.54,8.81,5.01);
    b.box('bond',x,0,3146.35,w,5.04,0.42);
    for (const s of both) b.box('bond',x+s*(w/2-0.15),0,3150,0.33,5.06,6.73);
    for (let i = 1; i < w/2; i++) {
      const a = x-w/2+2*i;
      b.box('bronze',a,0,3146.13,0.149,5.39,0.37);
      if (x !== -804) b.box('iron',a,0,3153.24,0.14,4.98,0.21);
    }
    if (x !== -804) {
      b.box('ink',x,0,3153.1,w,4.98,0.18);
      for (let i = 0; i < Math.floor(w/4); i++)
        b.sign(i%4,x-w/2+2+i*4,2.46,3153.37,1.74,2.48);
    }
  }
  b.floor('porcelain',-804,3149.87,46,7,0.123,3);
  b.box('cream',-804,0,3146.65,45.68,4.97,0.18);
  b.box('iron',-804,3.6,3153.24,46,1.43,0.28);
  b.sign('fanous',-805,4.27,3153.45,7.18,1.32);
  for (const [l,r] of [[-827,-807.45],[-802.55,-781]]) {
    b.wall('clear',[l,3153.22],[r,3153.22],0,3.64);
    for (let j = 0; j <= 7; j++) b.box('iron',l+(r-l)*j/7,0,3153.23,0.11,3.63,0.19);
    b.box('copper',(l+r)/2,0,3153.23,r-l,0.32,0.31);
  }
  for (let i = 0; i < 9; i++) {
    const x = -825+i*5;
    b.box('wood',x,0.86,3146.83,2.8,2.81,0.124);
    b.sign(i%4,x,2.26,3146.911,2.64,2.64);
    b.box('pearl',x,4.81,3148.69,2.04,0.14,0.26);
    b.box('white',x+1.79,1.28,3146.79,0.44,0.21,0.12);
    b.floor('lampPool',x,3149.4,5.14,6,0.185);
  }
  for (const [i,x] of [-818,-812,-801,-794].entries()) visitor(b,x,3149+i%2,3.13,i+1);
}

function crafts(b) {
  for (const [x,w] of [[-864,48],[-803,46]]) {
    b.box('bond',x,0,3173.75,w,3.64,0.32);
    b.floor('pavers',x,3171,w,6.38,0.12,3);
  }
  for (const [i,x] of stalls.entries()) {
    const c = ['copper','teal','red','night'][i%4];
    b.box('wood',x+3.1,0,3171,0.21,3.47,0.21);
    b.box('teal',x,0.16,3170.7,3.85,0.86,1);
    b.box('sand',x,1.02,3170.7,4,0.11,1.09);
    b.quad(c,[x-3.45,3.1,3168.48],[x+3.45,3.1,3168.48],
      [x+3.45,3.74,3174.07],[x-3.45,3.74,3174.07]);
    b.wall(c,[x-3.45,3168.48],[x+3.45,3168.48],2.75,0.36);
    beam(b,'amber',[x-3.41,2.78,3168.44],[x+3.41,2.78,3168.44],0.061);
    if (i%2) {
      b.wall('faience',[x-1.42,3173.35],[x+1.42,3173.35],0.34,2.91,2,2);
      for (let j = 0; j < 6; j++) {
        const u = x-1.55+j*0.616;
        b.rod(colours[j],[u,1.27,3170.24],[u,1.27,3171.21],0.15);
        b.rod('cream',[u,1.27,3170.19],[u,1.27,3170.32],0.105,0.161);
      }
    } else for (let j = 0; j < 6; j++) {
      const u = x-1.55+j*0.616;
      b.lathe(j%2 ? 'aqua' : 'copper',u,3170.72,1.13,[[0.103,0],[0.204,0.21],[0.098,0.43],
        [0.122,0.49],[0.095,0.49]],7);
      b.lathe('cream',u,3170.72,1.13,[[0.214,0.19],[0.198,0.25]],7);
    }
    if (i%3 === 0) visitor(b,x,3172,PI,i%6);
  }
  for (const [x,title] of [[-862,'market'],[-815,'pottery'],[-794,'loom']])
    b.sign(title,x,3.05,3168.31,5.81,1.34,PI);
}

function culture(b) {
  b.floor('pavers',-835,3161,126,37,0.075,4);
  b.floor('walk',-833,3153,9,90,0.091,4);
  b.floor('walk',-849,3160,174,5.92,0.084,3);
  library(b);
  gallery(b);
  crafts(b);
  // Folded pages facing the two approaches on the garden axis.
  for (const s of both) {
    const x = -833+s*5.2;
    for (const z of [3143.6,3155.4]) {
      b.box('bond',x,0,z,0.91,6.43,0.94);
      b.box('copper',x,5.96,z,1.23,0.44,1.21);
      b.wall('faience',[x-0.35,z-0.49],[x+0.35,z-0.49],0.36,5.51,1,7);
      for (const k of both) beam(b,'bronze',[x,4.87,z],[x+k*1.72,6.58,z],0.19,0.29);
    }
  }
  const roof = x => 5.94+0.405*Math.abs(x)+0.4*sin(x*0.76);
  for (let i = -12; i < 12; i++) {
    const a = i*0.7, d = (i+1)*0.7;
    const p = (x,z) => [-833+x,roof(x),z];
    b.quad(i%2 ? 'teal' : 'aqua',p(a,3141),p(d,3141),p(d,3157),p(a,3157));
    beam(b,'copper',p(a,3140.7),p(a,3157.3),0.17,0.39);
    for (const z of [3141,3157]) beam(b,'amber',p(a,z),p(d,z),0.14);
  }
  b.box('ink',-833,3.89,3142,9.97,2.06,0.47);
  b.sign('center',-833,4.92,3141.74,9.68,1.92,PI);
  b.sign('center',-833,4.92,3142.26,9.68,1.92);
  b.sign('route',-821,4.38,3153.45,6.24,1.19);
  b.pool(-832,3131.5,2.94,2.94,7,1.06);
  for (const [x,z,c] of [[-844,3132,'rose'],[-820,3135,'yellow'],[-855,3125,'rose'],
    [-815,3182,'rose'],[-844,3181,'yellow']]) b.flowerBed(x,z,2.45,1.57,c);
  for (const [x,z,a,i] of [[-837,3135,-1,2],[-838,3136,-1.4,1],[-830,3138,2,5],
    [-835,3146,0,0],[-824,3161,2.3,1],[-861,3166,0.4,2],[-859,3165,0.3,5],
    [-850,3166.4,0,3],[-878,3167,0.11,4],[-810,3165,0.8,1],[-922,3156,2.8,2]]) visitor(b,x,z,a,i);
}

function cineplex(b,parent,m) {
  const x = -833;
  b.floor('pavers',x,3518,30,17,0.092,4);
  b.floor('porcelain',x,3545,24,40,0.124,3);
  b.box('bond',-810,0,3547.5,22.58,8.89,13);
  b.box('teal',-810,8.88,3547.5,22.67,0.44,13.07);
  b.box('bond',-823,0,3569.5,16,6.76,9);
  b.box('ink',x,12.41,3545,24.38,0.47,40.31);
  b.floor('night',x,3545,24,40,12.4);
  b.box('ink',x,0,3564,24,12.41,2.02);
  b.box('ink',x,0,3561.6,20,10.03,0.6);
  b.box('teal',x,4.13,3525,24,8.29,0.57);
  for (const s of both) {
    b.box('bond',x+s*11.8,0,3545,0.43,12.41,40);
    b.box('plum',x+s*11.43,0,3550,0.34,11,26);
    b.box('iron',x+s*7.42,0,3525,9.16,4.13,0.44);
    b.box('plum',x+s*6.86,0,3536,9.98,10.48,0.41);
    b.box('red',x+s*7.9,0.16,3530,4.52,1,1.51);
    b.box('cream',x+s*7.9,1.16,3530,4.72,0.11,1.6);
    b.sign('tickets',x+s*7.9,0.75,3529.21,2.63,0.73,PI);
    visitor(b,x+s*7.9,3531.3,PI,s+3);
    for (let i = 0; i < 2; i++) b.sign(i+(s+1),x+s*(4.82+i*4.36),2.15,3524.76,2.71,3.33,PI);
    b.flowerBed(x+s*12,3512,1.28,1.28,'rose');
    for (let i = 0; i < 10; i++) {
      b.box('red',x+s*5.4,0.29,3540.82+2*i,6.78,0.48,0.76);
      for (let j = 0; j < 6; j++) {
        b.box('plum',x+s*(2.52+j*1.13),0.24,3540.47+2*i,1.03,1.13,0.23);
      }
      b.box('amber',x+s*1.94,0.21,3540.8+2*i,0.14,0.124,0.57);
    }
  }
  b.box('night',x,3.06,3536,5.4,3.4,0.42);
  b.sign('hall',x,3.81,3535.76,4.15,1.08,PI);
  b.sign('exit',x,3.81,3536.24,4.15,1.08);
  // Fan of vertical fins like a film winding onto a reel.
  for (let i = -14; i <= 14; i++) {
    const h = 6.84+2.18*cos(i*0.33);
    b.box(i%2 ? 'copper' : 'cream',x+0.8*i,5.03,3524.37,0.37,h,0.98);
    b.box('pearl',x+0.8*i,h+4.43,3523.81,0.21,0.61,0.19);
  }
  b.box('red',x,4.09,3523.33,25.61,0.58,4.32);
  b.floor('cream',x,3523.33,25.61,4.32,4.084);
  b.box('ink',x,4.71,3522,16.14,3.1,0.35);
  b.sign('film',x,6.25,3521.78,15.83,2.85,PI);
  for (let i = -25; i <= 25; i++) b.box('amber',x+0.49*i,4.26,3521.1,0.17,0.17,0.15);
  visitor(b,-837,3521,2.4,3);
  visitor(b,-838,3520,-1.1,0);
  visitor(b,-830,3533,2.81,4);
  for (const [u,z] of [[-828,3545],[-838,3549],[-837,3549]]) visitor(b,u,z,0,3,'sit',0.35);

  // Cut-paper lake matinee: same tower as the gallery prints. The boat
  // glides between the mountains and the foreground ripples.
  b.wall('amber',[x-9,3561.24],[x+9,3561.24],1.51,8);
  for (let i = 0; i < 14; i++) {
    const a = x-9+18*i/14, d = a+18/14;
    b.quad('plum',[a,3.07,3561.17],[d,3.07,3561.17],
      [d,5.8+sin(i+1),3561.17],[a,5.8+sin(i),3561.17]);
  }
  b.wall('aqua',[x-9,3561.12],[x+9,3561.12],1.51,2.57);
  for (let i = 0; i < 4; i++) b.box(i%2 ? 'red' : 'pearl',x-4,4.06+i*0.91,3561.06,1.33-0.15*i,0.91,0.06);
  b.box('night',x-4,7.7,3561.06,1.39,0.23,0.07);
  b.box('pearl',x-4,7.93,3561.06,0.69,0.72,0.07);
  const film = new Park();
  film.quad('neon',[-1.49,0.31,0],[1.49,0.31,0],[0.96,-0.23,0],[-1.1,-0.23,0]);
  film.quad('pearl',[0,0.39,0],[-1.29,0.42,0],[-0.06,2.28,0],[0,2.33,0]);
  film.quad('ice',[0.07,0.39,0],[1.14,0.41,0],[0.14,1.74,0],[0.07,1.8,0]);
  const g = film.finishPark(parent,m,false);
  return t => {
    const u = x+7*sin(t*0.24);
    g.position.set(u,height(u,3561)+2.83+0.11*sin(t*2),3560.98);
    g.rotation.z = 0.053*sin(t*1.33);
  };
}

export function build(game) {
  let palette;
  const zones = [
    [-784,3334,454,landscape],
    [-733,3376,339,lake,292],
    [-861,3402,251,fairground,203],
    [-845,3154,217,culture],
    [-833,3544,212,cineplex,56],
  ].map(([x,z,r,make,range]) => ({x,z,r,make,range}));
  return (x,z,timeMs) => {
    let active = false;
    const sky = game.scene.userData.sky;
    for (const q of zones) {
      const d = (x-q.x)**2+(z-q.z)**2;
      if (d > q.r*q.r) {
        if (q.node) q.node.visible = false;
        continue;
      }
      if (!q.node) {
        palette ??= materials();
        const b = new Park();
        const group = new T.Group();
        group.name = 'Razi · '+q.make.name;
        q.animate = q.make(b,group,palette);
        b.finishPark(group,palette);
        game.scene.add(group);
        q.node = group;
      }
      q.node.visible = true;
      if (q.animate && (q.sky !== sky || !q.started || d < q.range*q.range)) {
        q.animate(timeMs*0.001,sky);
        q.started = true;
        q.sky = sky;
        if (d < q.range*q.range) active = true;
      }
    }
    return active;
  };
}
