import * as T from '../vendor/three.module.min.js';
import { graphic, lambert, mats, mesh } from '../scenery.js';
import { Plaza, tau } from '../plaza.js';
import { groundGroup, height } from '../terrain.js';
import { buildings } from './elahieh-plan.js';

// One sign sheet, including the back-lit prints in the shop windows and
// gallery. Paint in CSS pixels and share mipmaps even across the smaller shops.
const labels = new Map(buildings.filter(b => b.label).map(b => [b.id,b.label]));
for (const [id,fa,en] of [
  ['street','خیابان مرتضی فیاضی','FERESHTEH  ·  FAYYAZI ST.'],
  ['park','بوستان آقابزرگی','AGHA BOZORGI PARK'],
  ['watch','ساعت','TIMEPIECES'], ['gold','طلا و جواهر','FINE JEWELLERY'],
  ['scent','عطر','PARFUMS'], ['fashion','پوشاک','ATELIER'],
  ['books','کتاب','BOOKS'], ['sweets','شیرینی','PÂTISSERIE'],
  ['hes','حس توران','HESTOORAN'], ['cafe','سام کافه','SAM CAFÉ'],
  ['art','نمایشگاه','EXHIBITION'], ['exit','خروج','EXIT'],
  ['open','ورود','OPEN'], ['coffee','کافه','CAFÉ'],
]) labels.set(id,[fa,en]);
const indices = [...labels.keys()];
const signs = id => id==='west' ? 'east' : id;
const colours = ['#142329','#273f46','#492b26','#254d4d','#372837','#0f202c'];

function poster(c, n) {
  const ink = ['#182d36','#be5839','#f7da94','#edebd9','#3a9290','#203961'];
  c.fillStyle = ink[(n+3)%6];
  c.fillRect(0,0,512,512);
  if (n===0) {
    // Radial markers, guilloché and polished bezel of the arcade clock.
    c.translate(256,256);
    for (const [r,col] of [[244,'#322b26'],[240,'#e5bf7d'],[223,'#75614a'],
      [216,'#f1debe'],[210,'#142d37'],[142,'#24424d'],[138,'#102937']]) {
      c.fillStyle=col;
      c.beginPath(); c.arc(0,0,r,0,tau); c.fill();
    }
    for (let i=0;i<60;i++) {
      c.fillStyle=i%5 ? '#a9997c' : '#ffe3a3';
      c.fillRect(i%5 ? -1 : -5,153,i%5 ? 2 : 10,i%5 ? 16 : 43);
      c.rotate(tau/60);
    }
    c.fillStyle='#ffdc8c';
    c.rotate(-1.1); c.fillRect(-6,-117,12,140);
    c.rotate(2.1); c.fillRect(-3,-155,6,179);
    c.fillStyle='#f9ffff'; c.fillRect(-8,-8,16,16);
  } else if (n===1) {
    // A bookcase, including individual coloured bindings and gilded titles.
    c.fillStyle='#221819'; c.fillRect(0,0,512,512);
    for (let i=0;i<4;i++) {
      const y=128*i+113;
      for (let j=0;j<25;j++) {
        const x=20.48*j, h=63+((j*37+i*29)%44);
        c.fillStyle=ink[(i*3+j*5+Math.floor(j/3))%6];
        c.fillRect(x,y-h,18,h);
        c.fillStyle='#ffe0a6';
        for (const u of [4,9,13,h-8]) c.fillRect(x+3,y-h+u,12,2);
      }
      c.fillStyle='#936340'; c.fillRect(0,y,512,9);
    }
  } else {
    // Original hard-edge prints: stepped landscapes, arcs, cut-out suns.
    c.beginPath(); c.arc(100+47*(n-2),145,92,0,tau);
    c.fillStyle=ink[(n+1)%6]; c.fill();
    for (let j=0;j<7;j++) {
      c.beginPath(); c.moveTo(0,520);
      for (let u=0;u<=8;u++) c.lineTo(u*64,152+j*48+88*Math.sin((u+n)*0.7+j*0.41));
      c.lineTo(512,520); c.closePath();
      c.fillStyle=ink[(n+j)%6]; c.fill();
    }
    c.strokeStyle='#ffdc95'; c.lineWidth=4;
    for (let j=0;j<4;j++) c.strokeRect(20+j*13,20+j*13,472-j*26,472-j*26);
  }
}

function atlas() {
  return graphic(1536,1536,c => {
    c.scale(0.75,0.75);
    let i=0;
    for (const [id,[fa,en]] of labels) {
      c.save(); c.translate((i%4)*512,Math.floor(i/4)*128);
      c.fillStyle=id==='street' ? '#21558b' : id==='exit' || id==='open' ? '#10644d' : colours[i%6];
      c.fillRect(0,0,512,128);
      c.strokeStyle='#d5bc8b'; c.lineWidth=2; c.strokeRect(9,8,494,112);
      c.fillStyle='#fff5db'; c.textAlign='center'; c.textBaseline='middle';
      c.font='600 51px Vazir, sans-serif'; c.direction='rtl';
      c.fillText(fa,256,43,469);
      c.fillStyle='#f6d395'; c.font='600 30px Inter, sans-serif'; c.direction='ltr';
      c.fillText(en,256,94,474);
      c.restore(); i++;
    }
    for (let n=0;n<8;n++) {
      c.save(); c.translate(512*(n%4),1024+Math.floor(n/4)*512);
      poster(c,n); c.restore();
    }
  });
}

// Eight panes by four storeys. Frame highlights and partial roller blinds are
// aligned to a second, selective emissive pass. Actual sky reflection comes
// from the game's environment, so it tracks the viewer rather than the wall.
function curtain(mask) {
  return graphic(768,512,c => {
    for (let i=0;i<32;i++) {
      c.save(); c.translate(i%8*96,Math.floor(i/8)*128);
      const seed=(i*17+Math.floor(i/8)*7)%31;
      const g=c.createLinearGradient(0,0,38,128);
      const shades=mask ? (seed<13 ? ['#6c4a36','#ffdea9','#9b6b49'] :
        seed===23 || seed===27 ? ['#39566a','#d2f3ff','#527295'] : ['#000','#000','#000'])
        : ['#294959',seed%2 ? '#9ebfca' : '#82aab9','#345360'];
      shades.forEach((s,j) => g.addColorStop(j/2,s));
      c.fillStyle=g; c.fillRect(0,0,96,128);
      c.fillStyle=mask ? '#0c111580' : '#d8e1de59';
      const drop=8+(seed*13)%57;
      c.fillRect(0,0,96,drop);
      for (let t=4;t<drop;t+=5) c.fillRect(0,t,96,1);
      c.fillStyle=mask ? '#050808' : '#25373e';
      c.fillRect(0,0,96,7); c.fillRect(0,111,96,17);
      c.fillRect(0,0,4,128); c.fillRect(94,0,2,128); c.fillRect(0,81,96,2);
      c.fillStyle=mask ? '#000' : '#c9ded9';
      c.fillRect(4,8,1,102); c.fillRect(0,114,96,2);
      c.restore();
    }
  });
}

const finishes = {
  ink:0x1d2c36, carbon:0x111921, iron:0x344446, nickel:0xa6bac4, silver:0xe9eff0,
  limestone:0xdfcfaf, chalk:0xfff1dc, sandstone:0xbd9570, stone:0xaea698,
  porcelain:0xf9f4ed, coffee:0x643e30, timber:0xa86339, clay:0xb4593b,
  brass:0xd19c56, champagne:0xf0cd91, moss:0x4e7936, laurel:0x265330,
  petrol:0x1a7076, ruby:0xb62547, coral:0xf28476, indigo:0x385578, lilac:0xcfa0db,
};
const strips = {
  pearl:0xffebbe, frost:0xd6f7ff, amber:0xffb762, turquoise:0x51d5d4, redLED:0xff4326,
};
const mirrors = {
  blue:0xb8daea, smoked:0x6a8495, bottle:0x89c6bd, bronze:0xf5c199, ice:0xffffff,
};
const hues = new Map(Object.entries({...finishes,...strips,...mirrors})
  .map(([k,v]) => [k,new T.Color(v).toArray()]));

export function palette() {
  const opts={side:T.DoubleSide,vertexColors:true};
  const sheet = atlas();
  const material = {
    solid:lambert(0xffffff,null,opts),
    strip:new T.MeshBasicMaterial(opts),
    glass:new T.MeshStandardMaterial({...opts, map:curtain(false), metalness:0.38, roughness:0.24,
      emissive:0xffffff, emissiveMap:curtain(true)}),
    print:new T.MeshBasicMaterial({map:sheet,side:T.DoubleSide}),
    clear:mats.clear, shadow:mats.shadow, lampPool:mats.lampPool,
    pavement:lambert(0xece7dd,graphic(384,384,c => {
      c.fillStyle='#9f978c'; c.fillRect(0,0,384,384);
      for (let j=0;j<4;j++) for (let i=0;i<4;i++) {
        c.fillStyle=['#eee8df','#dbd5c7','#e8e1d7','#e2dfd8'][(j*3+i*7)%4];
        c.fillRect(i*96+1,j*96+1,94,94);
      }
      c.strokeStyle='#988368'; c.lineWidth=3; c.strokeRect(4,4,376,376);
      c.translate(192,192); c.rotate(Math.PI/4);
      c.fillStyle='#806f62'; c.fillRect(-10,-10,20,20);
    })),
    inlay:lambert(0x465257,mats.walk.map), tile:mats.faience,
  };
  let sky;
  material.light = key => {
    if (sky===key) return;
    sky=key;
    const night=sky==='night', dusk=sky==='sunset';
    material.glass.emissiveIntensity=night ? 0.96 : dusk ? 0.32 : 0;
    material.glass.envMapIntensity=night ? 0.32 : dusk ? 0.57 : 0.68;
    material.strip.color.setScalar(night ? 1.12 : dusk ? 0.94 : 0.74);
    material.print.color.setScalar(night ? 0.78 : 1);
    material.solid.emissive.setHex(night ? 0x100b06 : 0);
  };
  return material;
}

// Colour changes on the stonework, bronze fins, etc. cost no extra draw
// calls. The three coloured batches share geometry between all four façades.
export class Studio extends Plaza {
  constructor(b) {
    super({});
    this.b=b;
    this.y=height(b.x,b.z);
  }
  base(u,v) { return height(...this.b.world(u,v))-this.y; }
  sign(id, a,b,y,h) {
    this.wall('print',a,b,y,h);
    const square=typeof id==='number', i=square ? id : indices.indexOf(signs(id));
    const u=i%4*0.25, v=1-(square ? 0.5+Math.floor(i/4)*0.25 : Math.floor(i/4)/16);
    const x=u+0.002, t=u+0.248, z=v-0.002, r=v-(square ? 0.25 : 0.0625)+0.002;
    this.parts.print.uv.splice(-8,8, x,r,t,r,t,z,x,z);
  }
  plaque(id,x,y,z,w,h=w/4) {
    this.sign(id,[x-w/2,z],[x+w/2,z],y,h);
  }
  // Keep the relative elevations of the upper floors; drape only ground and
  // pools of light. The steep Mahdieh side falls over 10 m in one parcel.
  finish(parent,material) {
    const {b}=this, group=new T.Group(), rigid=new T.Group(), grade=new T.Group();
    const merged={};
    for (const [name,part] of Object.entries(this.parts)) {
      const key=name in finishes ? 'solid' : name in strips ? 'strip' : name in mirrors ? 'glass' : name;
      const dest=merged[key] ??= { pos:[],uv:[],idx:[],tint:[] };
      const offset=dest.pos.length/3, rgb=hues.get(name);
      if (rgb) for (let j=0;j<part.pos.length;j+=3) dest.tint.push(...rgb);
      for (const v of part.pos) dest.pos.push(v);
      for (const v of part.uv) dest.uv.push(v);
      for (const j of part.idx) dest.idx.push(offset+j);
    }
    const ground=['pavement','inlay','lampPool','shadow'];
    for (const [name,{pos,uv,idx,tint}] of Object.entries(merged)) {
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
      g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      if (tint.length) g.setAttribute('color',new T.Float32BufferAttribute(tint,3));
      g.setIndex(idx); g.computeVertexNormals();
      const level=ground.includes(name);
      if (level) g.rotateY(b.angle);
      const m=mesh(level ? grade : rigid,g,material[name]);
      m.castShadow=name==='glass' || name==='solid';
    }
    rigid.position.y=this.y; rigid.rotation.y=b.angle;
    if (grade.children.length) groundGroup(grade,b.x,b.z,ground.map(key=>material[key]));
    if (this.trees) group.userData.trees=this.trees.map(([u,v,...rest]) =>
      [u*b.c+v*b.s,v*b.c-u*b.s,...rest]);
    group.position.set(b.x,0,b.z);
    group.name='Elahieh · '+b.id;
    group.add(rigid,grade);
    parent.add(group);
    return group;
  }
}
