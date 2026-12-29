import * as T from '../vendor/three.module.min.js';
import { Plaza, tau } from '../plaza.js';
import { graphic, lambert, mats } from '../scenery.js';
import { drape, height } from '../terrain.js';

export const both = [-1, 1];
export const tones = ['ruby','sun','blue','aqua','pink','leaf'];
export const lamps = ['!warm','!mint','!pink','!sky'];
const { cos, sin } = Math;
const paint = {
  ivory: 0xfff0cc, white: 0xf7fbff, gold: 0xf4af32, sun: 0xffc80c, amber: 0xff7c25,
  red: 0xd92932, ruby: 0xb81e38, wine: 0x741d42, pink: 0xec4278, lilac: 0xa686d7,
  violet: 0x643a9c, blue: 0x115fc4, navy: 0x182b59, sky: 0x29bbed, aqua: 0x00b8ae,
  teal: 0x006166, leaf: 0x6bb638, pine: 0x255736, black: 0x161b29, dark: 0x2d3d4d,
  silver: 0xb2c6cb, steel: 0x78979e, hickory: 0x84472c, oak: 0xbd7543, ochre: 0xd49d62,
  sand: 0xe7bd87, clay: 0x9e5946, stone: 0x8c8173, brown: 0x50322c, grey: 0x74828c,
  '!warm': 0xffda73, '!white': 0xfffcef, '!sky': 0x52d6ff, '!mint': 0x52ffcf,
  '!pink': 0xff4985, '!red': 0xff4526, '!lilac': 0xbb8fff,
};
const labels = {
  eram: ['پارک ارم سبز','ERAM  PARK'],
  wheel: ['چرخ و فلک','FERRIS WHEEL'],
  drop: ['سقوط آزاد','FREE FALL'],
  tower: ['تاور گردان','SKY TOWER'],
  swings: ['تاب زنجیری','CHAIN SWINGS'],
  train: ['ترن هوایی','ROLLER COASTER'],
  spin: ['ترن چرخشی','SPINNING COASTER'],
  horses: ['اسب گردان','CAROUSEL'],
  ship: ['کشتی صبا','SABA'],
  cars: ['ماشین برقی','BUMPER CARS'],
  star: ['ستاره گردان','SPINNING STAR'],
  frisbee: ['فریزبی','FRISBEE'],
  castle: ['قلعه شادی','MAGIC CASTLE'],
  arcade: ['بازی‌های رایانه‌ای','ARCADE'],
  ticket: ['بلیت','TICKETS'],
  juice: ['آبمیوه','FRESH JUICE'],
  pop: ['پاپ کورن','POPCORN'],
  ice: ['بستنی سنتی','SAFFRON ICE CREAM'],
  candy: ['پشمک','CANDY FLOSS'],
  corn: ['بلال','GRILLED CORN'],
  tea: ['چای و نبات','TEA & ROCK CANDY'],
  boats: ['قایقرانی','PEDAL BOATS'],
  fish: ['ماهیگیری','FISHING'],
  lake: ['دریاچه ارم','ERAM LAKE'],
  island: ['جزیره','LAKE ISLAND'],
  zoo: ['باغ وحش ارم','TEHRAN ZOO'],
  elephant: ['فیل آسیایی','ASIAN ELEPHANT'],
  tiger: ['ببر','TIGER'],
  pond: ['پرندگان آبزی','WATERFOWL'],
  bear: ['خرس قهوه‌ای','BROWN BEAR'],
  lion: ['شیر ایرانی','PERSIAN LION'],
  deer: ['گوزن خزر','CASPIAN RED DEER'],
};
const signs = Object.keys(labels);

// All lettering shares a backlit porcelain and enamel atlas. Canvas draws
// the Persian words in one pass so connected glyphs remain joined.
function enamel() {
  return graphic(2048,1024, c => {
    signs.forEach((key,i) => {
      c.save();
      c.translate(i%4*512, (i>>2)*128);
      c.fillStyle = i>=25 ? '#195242' : ['#173d64','#93213e','#05696b','#55367a'][i%4];
      c.fillRect(0,0,512,128);
      c.strokeStyle = '#ffc866';
      c.lineWidth = 3;
      c.strokeRect(7,7,498,114);
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillStyle = '#fffae5';
      c.direction = 'rtl';
      c.font = 'bold 53px Vazir, sans-serif';
      c.fillText(labels[key][0],256,42,405);
      c.direction = 'ltr';
      c.fillStyle = '#ffe299';
      c.font = 'bold 29px Inter, sans-serif';
      c.fillText(labels[key][1],256,95,415);
      for (const x of [30,482]) {
        c.save(); c.translate(x,64); c.rotate(Math.PI/4); c.fillRect(-6,-6,12,12); c.restore();
      }
      c.restore();
    });
  });
}

export function palette() {
  const surfaces = {
    finish: lambert(0xffffff,null,{vertexColors:true}),
    bulbs: new T.MeshBasicMaterial({ side:T.DoubleSide, vertexColors:true }),
    letters: new T.MeshBasicMaterial({ map:enamel() }),
    pavers: mats.pavers, path: mats.walk, shadow: mats.shadow, pool: mats.lampPool,
    grass: mats.grass,
    ochrePath: lambert(0xfacb9e,mats.walk.map),
    trim: lambert(0x298784,mats.walk.map),
    boards: lambert(0xffffff, graphic(256,256,c => {
      for (let i=0; i<10; i++) {
        c.fillStyle='#553523'; c.fillRect(25.6*i,0,26,256);
        c.fillStyle=['#a3653c','#be7a4e','#b77445','#c28053'][i%4];
        c.fillRect(25.6*i+1,0,24,256);
        c.fillStyle='#664b35';
        for (const j of [9,247]) c.fillRect(i*25.6+10,j,3,3);
      }
    })),
  };
  return surfaces;
}

export function group(parent, x=0, y=0, z=0, yaw=0) {
  const g = new T.Group();
  g.position.set(x,y,z);
  g.rotation.y = yaw;
  parent.add(g);
  return g;
}

// Bake local frames into the static batch, including caps emitted directly
// into the part by Plaza.disc. Use separate frames only for moving pieces.
export class Fair extends Plaza {
  constructor(materials) {
    super({});
    this.materials = materials;
  }
  at(x,y,z,a,draw) {
    const start = {};
    for (const k in this.parts) start[k] = this.parts[k].pos.length;
    draw();
    const c=cos(a), s=sin(a);
    for (const k in this.parts) {
      const p=this.parts[k].pos;
      for (let i=start[k] || 0; i<p.length; i+=3) {
        const u=p[i], v=p[i+2];
        p[i]=x+c*u+s*v;
        p[i+1]+=y;
        p[i+2]=z+c*v-s*u;
      }
    }
  }
  on(x,z,yaw,draw) {
    this.at(x,height(x,z),z,yaw,draw);
  }
  sign(key,x,y,z,w,h=w/4, back=false) {
    const i=signs.indexOf(key), u=(i%4)/4, v=1-((i>>2)+1)/8;
    const half=back ? -w/2 : w/2;
    this.wall('letters',[x-half,z],[x+half,z],y-h/2,h);
    const uv=this.parts.letters.uv;
    for (let j=uv.length-8; j<uv.length; j+=2) {
      uv[j]=u+0.001+uv[j]*0.248;
      uv[j+1]=v+0.002+uv[j+1]*0.121;
    }
  }
  // Short, flat-sided lamps instead of hundreds of tiny spheres.
  bulb(key,x,y,z,r=0.105) {
    for (const s of both)
      this.quad(key,[x-r,y,z-s*r],[x,y+r,z],[x+r,y,z+s*r],[x,y-r,z]);
  }
  pole(key,p,q,r,end=r,n=5) {
    this.rod(key,p,q,r,end,n);
  }
  // All painted geometry in one draw and all luminous trim in another.
  // Textures have their own batches; only ground layers get DEM cuts.
  finish(parent, count=0, staticBatch=false) {
    if (this.trees) (parent.userData.trees ??= []).push(...this.trees);
    const batches = {};
    for (const [k,p] of Object.entries(this.parts)) {
      const key = paint[k] == null ? k : k[0]==='!' ? 'bulbs' : 'finish';
      const batch = batches[key] ??= { verts:0, indices:0, pieces:[] };
      batch.verts+=p.pos.length;
      batch.indices+=p.idx.length;
      batch.pieces.push([p,paint[k]]);
    }
    const meshes=[];
    for (const [key,{verts,indices,pieces}] of Object.entries(batches)) {
      const g=new T.BufferGeometry(), material=this.materials[key];
      const pos=new Float32Array(verts), color=material.vertexColors;
      const data=color ? new Uint8Array(verts) : new Float32Array(verts*2/3);
      const idx=verts>196605 ? new Uint32Array(indices) : new Uint16Array(indices);
      let n=0, f=0;
      for (const [p,hex] of pieces) {
        pos.set(p.pos,n);
        for (const j of p.idx) idx[f++]=j+n/3;
        if (color) {
          const c=new T.Color(hex);
          for (let j=n; j<n+p.pos.length; j+=3) {
            data[j]=Math.round(c.r*255); data[j+1]=Math.round(c.g*255); data[j+2]=Math.round(c.b*255);
          }
        } else data.set(p.uv,2*n/3);
        n+=p.pos.length;
      }
      g.setAttribute('position',new T.BufferAttribute(pos,3));
      g.setAttribute(color?'color':'uv',new T.BufferAttribute(data,color?3:2,color));
      g.setIndex(new T.BufferAttribute(idx,1));
      if (!color && key!=='letters') drape(g);
      else if (key==='finish') g.computeVertexNormals();
      const m=count ? new T.InstancedMesh(g,material,count) : new T.Mesh(g,material);
      if (count) m.instanceMatrix.setUsage(T.DynamicDrawUsage);
      m.receiveShadow=key!=='bulbs' && key!=='letters';
      // The city refreshes its sun shadow only after walking several metres.
      // Never leave a moving train or gondola imprinted on that cached map.
      m.castShadow=key==='finish' && staticBatch;
      parent.add(m);
      meshes.push(m);
    }
    return meshes;
  }
}

// A row of identical articulated parts (gondolas, coaster cars, horses...)
// costs the same draw count as one, with optional per-instance paint.
export function instances(b,parent,count,draw) {
  const model=new Fair(b.materials), pose=new T.Object3D();
  draw(model);
  const meshes=model.finish(parent,count);
  return fn => {
    for (let i=0;i<count;i++) {
      const tint=fn(pose,i);
      pose.updateMatrix();
      for (const m of meshes) {
        m.setMatrixAt(i,pose.matrix);
        if (tint) m.setColorAt(i,tint);
      }
    }
    for (const m of meshes) {
      m.instanceMatrix.needsUpdate=true;
      if (m.instanceColor) m.instanceColor.needsUpdate=true;
      m.computeBoundingSphere();
    }
  };
}

export const radial = (t,r,y=0) => [r*cos(t),y,r*sin(t)];
export function canopy(b,x,y,z,r,h,colour,n=20) {
  const p=(j,d,k) => [x+r*d*cos(tau*j/n),y+h*k,z+r*d*sin(tau*j/n)];
  for (let i=0;i<n;i++) {
    const tone=i%2 ? 'ivory' : colour;
    b.quad(tone,p(i,1,0),p(i+1,1,0),p(i+1,0.12,1),p(i,0.12,1));
    b.quad(tone,p(i,1,0),p(i+1,1,0),p(i+1,1,-0.13),p(i,1,-0.13));
    b.bulb(i%2?'!warm':'!white',...p(i,1.005,-0.12),r*0.017);
  }
  b.disc('gold',x,z,y+h-0.1,r*0.125,r*0.125,0.13,12);
  b.ball('!warm',x,y+h+0.12,z,0.175,0.19,0.175,6);
}
