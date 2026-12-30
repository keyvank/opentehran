// One set of cloth, masonry, water and ceramic glazes shared by all the
// compounds, and one small type atlas per compound. No additions to mats.
import * as T from '../vendor/three.module.min.js';
import { Batch, graphic, lambert, mats, mesh } from '../scenery.js';
import { height, drape } from '../terrain.js';
import { plots } from './rey-plan.js';

export const tau = 2 * Math.PI, sides = [-1, 1];
export const { sin, cos, hypot, PI } = Math;
export const cream = 0xffe6bc, ochre = 0xc48147, gold = 0xe9aa45, wood = 0x874732,
  iron = 0x293438, ink = 0x202e3a, teal = 0x10888d, blue = 0x15577f, jade = 0x53c7ba;
export const noise = i => (sin(i * 83.137 + 15.6) + 1) / 2;
const tints = {
  brick: ['brick', 0xffe4bb, 1.94], russet: ['brick', 0xe5a277, 1.93],
  old: ['brick', 0xcc996f, 2.45], stucco: ['rough', 0xd3996d, 3.8],
  sand: ['rough', 0xffe6c6, 2.6], rock: ['rough', 0xbd9783, 3.3],
  strata: ['rough', 0x9b7363, 2.9], stone: ['stone', 0xe8c5a6, 3.6],
  rubble: ['stone', 0xb59783, 2.87], mosaic: ['glaze', 0xffffff, 1.3],
  turquoise: ['glaze', 0x79ffff, 1.16], silk: ['cloth', 0xffffff, 1],
  carpet: ['cloth', 0x77ddff, 1], lamp: ['lamp', 0xffce84, 1],
};
const raw = 0xffffff;
const ground = new Set(['pave','lawn','trail','aqua','shade']);

function rosette(c, x, y, r, color, petals = 8) {
  c.fillStyle = color;
  c.beginPath();
  for (let k = 0; k < petals * 2; k++) {
    const a = k * PI / petals, d = k % 2 ? r * 0.53 : r;
    c.lineTo(x + d * cos(a), y + d * sin(a));
  }
  c.closePath();
  c.fill();
}
function masonry(stone) {
  return graphic(512, 512, c => {
    c.fillStyle = stone ? '#726760' : '#aa9e8d';
    c.fillRect(0,0,512,512);
    const rows = stone ? 10 : 24;
    for (let k = 0; k < rows; k++) {
      const y = k * 512 / rows, h = 512 / rows;
      const dx = i => 64 * (i + (k & 1) / 2 + (stone ? 0.67 * noise((i + 8) % 8 + k*11) : 0));
      for (let i = -2; i < 9; i++) {
        const x = dx(i), w = dx(i+1) - x, v = noise((i+8)%8 + k*9);
        c.fillStyle = '#fff5e0';
        c.beginPath();
        c.roundRect(x, y, w - 2, h - 2, stone ? 5 + 6*v : 1.7);
        c.fill();
        c.fillStyle = `rgba(73,40,25,${(stone ? 0.37 : 0.19)*v + 0.07})`;
        c.fill();
        c.fillStyle = '#34180a38';
        c.fillRect(x+4, y+h-4, w-10, 2);
      }
    }
    for (let i = 0; i < 8700; i++) {
      c.fillStyle = i % 2 ? '#52240620' : '#fffffb5a';
      c.fillRect(i*157.3%512, i*i*51.19%512, 3, 1.5);
    }
  });
}
function glaze(cloth) {
  return graphic(256,256,c => {
    const colors = cloth ? ['#901e25','#e3b46e','#124159','#e86031'] :
      ['#124981','#efdfa9','#0d878d','#41c8bc'];
    c.fillStyle = colors[0];
    c.fillRect(0,0,256,256);
    for (let i = 0; i <= 4; i++) for (let j = 0; j <= 4; j++) {
      const x = i*64, y = j*64;
      rosette(c,x,y,40,colors[1],4);
      rosette(c,x,y,38,colors[2],4);
      rosette(c,x,y,24,colors[1]);
      rosette(c,x,y,21,colors[3]);
      rosette(c,x,y,9,colors[0]);
      rosette(c,x+32,y+32,15,colors[1]);
      rosette(c,x+32,y+32,11,colors[3]);
    }
    if (cloth) {
      for (const [j,k] of [2,0,1,2,1].entries()) {
        c.strokeStyle = colors[k];
        c.lineWidth = 5;
        c.strokeRect(4*j,4*j,256-8*j,256-8*j);
      }
      for (let i = 1; i < 5; i++) {
        rosette(c,128,128,111-i*14,colors[i%4]);
        rosette(c,128,128,107-i*14,colors[(i+2)%4]);
      }
      for (let k = 0; k < 8; k++) rosette(c,128+28*cos(k*PI/4),128+28*sin(k*PI/4),13,colors[1]);
      rosette(c,128,128,17,colors[0]);
    }
  });
}

export function palette() {
  const paint = (map, opts) => lambert(raw, map, { vertexColors:true, ...opts });
  const water = graphic(256,256,c => {
    c.fillStyle = '#299aad';
    c.fillRect(0,0,256,256);
    for (let i = 0; i < 250; i++) {
      c.strokeStyle = i%2 ? '#b1ffed55' : '#063d6250';
      c.lineWidth = 2;
      c.beginPath();
      c.ellipse(i*97.5%256,i*i*12.23%256,7 + 16 * noise(i), 4, sin(i)*0.4,0,3.8);
      c.stroke();
    }
  });
  return {
    color: paint(), brick: paint(masonry(false)), stone: paint(masonry(true)),
    rough: paint(mats.roof?.map), glaze: paint(glaze(false)), cloth: paint(glaze(true)),
    lamp: new T.MeshBasicMaterial({ side:T.DoubleSide, vertexColors:true }),
    trail: lambert(0xdab993, mats.walk?.map), pave: mats.porcelain || lambert(0xd7cbb8),
    lawn: mats.grass || lambert(0x698345), shade: mats.shadow,
    aqua: lambert(0xffffff, water, { emissive:0x062b31 }),
  };
}
function labels(rows) {
  const map = graphic(512,128*rows.length,c => {
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    for (const [fa,en,bg,fg] of rows) {
      c.fillStyle = bg;
      c.fillRect(0,0,512,128);
      c.lineWidth = 2;
      c.strokeStyle = fg;
      c.strokeRect(9,8,494,112);
      for (const x of [25,487]) rosette(c,x,64,11,fg);
      c.fillStyle = fg;
      c.font = 'bold 47px Vazir, sans-serif';
      c.direction = 'rtl';
      c.fillText(fa,256,44,423);
      c.font = 'bold 29px Inter, sans-serif';
      c.direction = 'ltr';
      c.fillText(en,256,93,432);
      c.translate(0,128);
    }
  });
  return new T.MeshBasicMaterial({ map, side:T.DoubleSide });
}

const length = (a,b) => hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
const colors = new Map();
function rgb(n) {
  if (!colors.has(n)) colors.set(n,new T.Color(n).toArray());
  return colors.get(n);
}

export class Workshop extends Batch {
  constructor(id) {
    super();
    const [x,z,t] = plots[id];
    this.x = x;
    this.z = z;
    this.axes = [0,0,cos(t),sin(t)];
    this.rows = [];
  }
  // Nested axes for portals, radial details and stalls. Rigid items can
  // share one level even on an incline; the paving is always cut to the DEM.
  at(x,z,t,fn,rigid = false) {
    const old = this.axes, prev = this.level;
    const [a,b] = this.xy(x,z), [, , c,s] = old;
    this.axes = [a,b, c*cos(t)-s*sin(t), c*sin(t)+s*cos(t)];
    if (rigid) this.level = height(this.x+a,this.z+b);
    fn();
    this.axes = old;
    this.level = prev;
  }
  xy(x,z) {
    const [a,b,c,s] = this.axes;
    return [a+x*c-z*s,b+x*s+z*c];
  }
  quad(k,a,b,c,d,u,v,offset = 0) {
    const floor = ground.has(k), copy = floor || k === 'type';
    const [key,col,repeat] = copy ? [k,raw,1] : tints[k] || ['color',k,1];
    const point = ([x,y,z]) => {
      const [m,n] = this.xy(x,z);
      return [m,y+(floor ? 0 : this.level ?? height(this.x+m,this.z+n)),n];
    };
    super.quad(key,point(a),point(b),point(c),point(d),u ?? length(a,b)/repeat,
      v ?? length(a,d)/repeat,offset);
    if (!copy) {
      const tint = this.parts[key].tint ??= [], shade = rgb(col);
      tint.push(...shade,...shade,...shade,...shade);
    }
  }
  wall(k,[x,z],[a,b],y,h,u,v) {
    this.quad(k,[x,y,z],[a,y,b],[a,y+h,b],[x,y+h,z],u,v);
  }
  floor(k,x,z,w,d,y,repeat) {
    const a = w/2, b = d/2;
    this.quad(k,[x-a,y,z+b],[x+a,y,z+b],[x+a,y,z-b],[x-a,y,z-b],
      repeat && w/repeat,repeat && d/repeat);
  }
  tree(x,z,h,species='cypress') {
    (this.trees ??= []).push([...this.xy(x,z),h,species,0.12]);
    this.floor('shade',x,z,h*0.88,h*0.88,0.166,h*0.88);
  }
  sign(x,y,z,w,fa,en,bg='#114648',fg='#ffebbb') {
    const row = [fa,en,bg,fg];
    let i = this.rows.findIndex(q => q[0] === fa && q[1] === en && q[2] === bg);
    if (i < 0) i = this.rows.push(row)-1;
    this.quad('type',[x-w/2,y-w/8,z],[x+w/2,y-w/8,z],[x+w/2,y+w/8,z],[x-w/2,y+w/8,z]);
    this.parts.type.uv.splice(-8,8,0.01,i+0.98, 0.99,i+0.98, 0.99,i+0.02, 0.01,i+0.02);
  }
  post(x,z,w,fa,en,t=0) {
    this.at(x,z,t,() => {
      for (const s of sides) this.box(iron,w*0.37*s,-0.28,0,0.095,2.1,0.1);
      this.box(ochre,0,1.51-w/8,0.06,w+0.065,w/4+0.08,0.12);
      this.sign(0,1.55,0.127,w,fa,en);
    },true);
  }
  path(points,w=3,k='pave',y=0.1) {
    for (let i = 1; i < points.length; i++) this.road(points[i-1],points[i],w,y+i*0.001,k);
  }
  lathe(k,x,z,y,p,n=16,ratio=1) {
    const q = (i,[r,h]) => [x+r*cos(tau*i/n),y+h,z+r*ratio*sin(tau*i/n)];
    for (let i=0;i<n;i++) for (let j=1;j<p.length;j++) {
      const a=p[j-1], b=p[j];
      this.quad(k,q(i,a),q(i+1,a),q(i+1,b),q(i,b));
    }
  }
  disc(k,x,z,y,r,b,h,n=20) {
    this.lathe(k,x,z,y,[[r,0],[r,h],[0,h]],n,b/r);
  }
  // Ground ellipse with continuous texture, independent of the radial seams.
  oval(k,x,z,r,b,y=0.13,repeat=4,n=36) {
    const p = i => [x+r*cos(i*tau/n),y,z+b*sin(i*tau/n)];
    for (let i=0;i<n;i++) {
      const a=p(i), u=p(i+1), o=[x,y,z];
      this.quad(k,a,u,o,o);
      this.parts[k].uv.splice(-8,8,a[0]/repeat,a[2]/repeat,u[0]/repeat,u[2]/repeat,
        x/repeat,z/repeat,x/repeat,z/repeat);
    }
  }
  pool(x,z,r,d) {
    this.disc('sand',x,z,0.09,r,d,0.28,32);
    this.oval('aqua',x,z,r-0.23,d-0.23,0.386);
    this.lathe(teal,x,z,0,[[r,0.31],[r,0.41],[r-0.16,0.41]],32,d/r);
  }
  lamp(x,z,h=3.35) {
    this.lathe(iron,x,z,0,[[0.17,0],[0.155,0.4],[0.065,0.58],[0.055,h],[0.19,h+0.1]],6);
    this.lathe('lamp',x,z,h,[[0.14,0.1],[0.21,0.48],[0.1,0.64]],6);
    this.lathe(iron,x,z,h,[[0.26,0.53],[0.05,0.72],[0,0.83]],6);
  }
  flowers(x,z,a,d) {
    this.box(0x577243,x,0.09,z,a,0.31,d);
    for (let i=0;i<Math.min(56,a*d*15);i++) {
      const u=x+(noise(i+9)-0.5)*a, v=z+(noise(i*i)-0.5)*d;
      const c=[0xc32649,0xe68c2b,0xffdb94,0x961146][i%4];
      for (const s of sides) this.quad(c,[u-0.09,0.55,v+s*0.09],[u-0.02,0.37,v+s*0.02],
        [u+0.02,0.37,v-s*0.02],[u+0.09,0.55,v-s*0.09]);
    }
  }
  // Intrados, alternating voussoirs, spandrels, returns and matching piers.
  arch(x,z,r,y,rise,band,depth,k='brick',trim='russet',top=0,n=16) {
    const p = (i,d,v) => {
      const t=sin(i*PI/n-PI/2);
      return [x+(r+d)*t,y+(rise+d)*Math.sqrt(Math.max(0,1-Math.abs(t)**1.37)),z+v];
    };
    for (const s of sides) this.box(k,x+s*(r+band/2),-0.38,z,band,y+0.38,depth);
    for (let i=0;i<n;i++) {
      const a=depth/2;
      this.quad(k,p(i,0,a),p(i+1,0,a),p(i+1,0,-a),p(i,0,-a));
      for (const s of sides) {
        const j=p(i,band,s*a), l=p(i+1,band,s*a);
        this.quad(i%2 ? trim : k,p(i,0,s*a),p(i+1,0,s*a),l,j);
        if (top) this.quad(k,j,l,[l[0],top,z+s*a],[j[0],top,z+s*a]);
      }
      if (!top) this.quad(k,p(i,band,a),p(i+1,band,a),p(i+1,band,-a),p(i,band,-a));
    }
    if (top) this.floor(k,x,z,2*r+2*band,depth,top);
  }
  finish(parent,palette) {
    const group = new T.Group();
    group.position.set(this.x,0,this.z);
    group.userData.trees = this.trees;
    for (const [key,{pos,uv,idx,tint}] of Object.entries(this.parts)) {
      const g = new T.BufferGeometry();
      if (key === 'type') for (let i=1;i<uv.length;i+=2) uv[i] = 1-uv[i]/this.rows.length;
      g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
      g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      if (tint) g.setAttribute('color',new T.Float32BufferAttribute(tint,3));
      g.setIndex(idx);
      if (ground.has(key)) drape(g,this.x,this.z);
      else g.computeVertexNormals();
      const m = mesh(group,g,key === 'type' ? labels(this.rows) : palette[key]);
      m.castShadow = !!tint && key !== 'lamp';
    }
    parent.add(group);
    return group;
  }
}
