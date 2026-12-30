import * as T from '../vendor/three.module.min.js';
import { graphic, lambert, mats, mesh } from '../scenery.js';
import { Plaza, tau } from '../plaza.js';
import { groundGroup, height } from '../terrain.js';
import { hall, mall } from './foodhall-plan.js';

// One sheet for the street, retail gallery and kitchens. In particular the
// large Sana advertisements are drawn here, not fetched or photographed.
const labels = [
  ['sana','مرکز خرید سانا','SANA SHOPPING CENTER','#e9d8b8','#3a2a27'],
  ['dine','فودکورت سانا','SANA FOOD COURT','#193137','#7bf9ea'],
  ['avli','آولی','A V L I   •   CAFÉ RESTAURANT','#915438','#ffebad'],
  ['sindbad','سندباد','SINDBAD  •  JUICE & ICE CREAM','#1b1924','#ffe535'],
  ['anar','آب انار','POMEGRANATE','#4a122d','#ffacbc'],
  ['street','بلوار شهید اندرزگو','ANDARZGOO  BLVD.','#135288','#ffffff'],
  ['rice','ته‌چین','TAHCHIN','#772740','#ffd092'],
  ['fire','کباب','CHARCOAL GRILL','#2f2026','#ff9260'],
  ['pizza','پیتزا','PIZZA','#234037','#fff6bd'],
  ['coffee','کافه','COFFEE & CAKE','#512e30','#ffe0aa'],
  ['milk','شیر پسته  •  معجون','PISTACHIO MILK  •  MAJOON','#282233','#ffdb62'],
  ['exit','خروجی اندرزگو','ANDARZGOO  •  EXIT','#005e53','#efffff'],
  ['fashion','پوشاک','WOMENSWEAR','#312732','#fff1d2'],
  ['bags','کیف و چمدان','BAGS  •  TRAVEL','#2f4952','#ffebc4'],
  ['jewel','طلا و جواهر','GOLD  •  JEWELLERY','#282833','#ffce7e'],
  ['silk','فرش دستباف','SILK CARPETS','#6e2439','#ffe0a2'],
  ['books','کتاب','BOOKS','#216363','#ffe4bd'],
  ['guide','ورود به سانا','GALLERIES  •  FOOD COURT','#303136','#ffd39c'],
];
const tiles=new Map(labels.map(([name],i)=>[name,[i%3*512,Math.floor(i/3)*128,512,128]]));
for (let i=0;i<6;i++) tiles.set(i,[i*256,768,256,512]);
for (let i=0;i<3;i++) tiles.set('menu'+i,[i*512,1280,512,256]);

function atlas() {
  return graphic(1536,1536,c=>{
    const circle=(x,y,r,ink)=>{
      c.fillStyle=ink; c.beginPath(); c.arc(x,y,r,0,tau); c.fill();
    };
    const text=(s,x,y,size,ink,rtl=false)=>{
      c.direction=rtl ? 'rtl' : 'ltr';
      c.font=`bold ${size}px ${rtl ? 'Vazir' : 'Inter'}, sans-serif`;
      c.fillStyle=ink; c.textAlign='center'; c.textBaseline='middle';
      c.fillText(s,x,y,455);
    };
    for (const [id,fa,en,bg,ink] of labels) {
      const [x,y]=tiles.get(id);
      c.save(); c.translate(x,y);
      c.fillStyle=bg; c.fillRect(0,0,512,128);
      c.strokeStyle=ink; c.lineWidth=2; c.strokeRect(8,7,496,114);
      if (id!=='sana') { c.shadowColor=ink; c.shadowBlur=6; }
      text(fa,256,43,56,ink,true); text(en,256,95,28,ink);
      c.restore();
    }
    const ink=['#e22149','#00a4c6','#ffc630','#177755','#105087','#ff7342'];
    for (let i=0;i<6;i++) {
      c.save(); c.translate(i*256,768);
      c.beginPath(); c.rect(0,0,256,512); c.clip();
      c.fillStyle='#fffaed'; c.fillRect(0,0,256,512);
      if (i===5) {
        // A woven medallion and repeating border for the carpet shop.
        for (let j=0;j<7;j++) {
          c.fillStyle=['#7b2030','#f4be69','#28394b'][j%3];
          c.fillRect(5*j,5*j,256-10*j,512-10*j);
        }
        for (let j=0;j<5;j++) for (let k=0;k<11;k++) {
          const x=j*40+48, y=k*42+46;
          circle(x,y,9,'#ebb76a'); circle(x,y,6,'#24425b');
        }
        c.translate(128,256); c.scale(1,1.65);
        for (let j=0;j<12;j++) {
          c.rotate(tau/12); circle(0,60,21,'#e5bf76'); circle(0,60,16,'#0b5465');
        }
        circle(0,0,52,'#dd9b50'); circle(0,0,45,'#132f47'); circle(0,0,26,'#eee5ca');
      } else {
        circle(i%2 ? 200 : 80,75,95,ink[0]);
        c.lineCap='round';
        for (let j=0;j<3;j++) {
          c.strokeStyle=ink[1+(i+j)%5]; c.lineWidth=56-j*9;
          c.beginPath(); c.moveTo(-44,310+j*68);
          c.bezierCurveTo(195,330+j*68,80,74+j*68,290,172+j*68); c.stroke();
        }
        circle(34+42*i,457,48,ink[i%2 ? 1 : 0]);
        if (i===1 || i===3) {
          circle(126,265,87,'#fffaf1');
          text('sana',126,262,54,'#192f40');
        }
      }
      c.restore();
    }
    // Illustrate the menus with plates, skewers, saffron rice and pizza.
    for (let i=0;i<3;i++) {
      c.save(); c.translate(512*i,1280);
      c.fillStyle=['#35182b','#291c19','#1b392a'][i]; c.fillRect(0,0,512,256);
      circle(127,128,105,'#f8ebd1'); circle(127,128,92,i===1 ? '#ecd3a4' : '#f7a930');
      if (i===1) for (let j=0;j<4;j++) {
        c.fillStyle='#863a25'; c.fillRect(69+j*31,68,24,112);
        c.fillStyle='#ffe9ae'; c.fillRect(79+j*31,37,4,35);
      }
      for (let j=0;j<18;j++) {
        const r=28+17*(j%4);
        circle(127+r*Math.cos(j*2.4),128+r*Math.sin(j*2.4),i===2 ? 11 : 5,j%3 ? '#bf3521' : '#5a7b27');
      }
      const [,fa,en,,fg]=labels[6+i];
      text(fa,370,76,48,fg,true); text(en,370,133,25,fg);
      for (let j=0;j<3;j++) {
        c.fillStyle=fg; c.fillRect(278,177+j*16,160-16*j,4);
      }
      c.restore();
    }
  });
}

const finishes={
  cream:0xf9eed6, pearl:0xfff9ef, sand:0xd9c19d, shade:0xb4997d, peach:0xe9ad84,
  granite:0x80766e, ink:0x171a22, slate:0x30414d, steel:0xa7babf, blue:0x215876,
  gold:0xd1a054, brass:0x97683c, wood:0x925432, cocoa:0x432623, toast:0xe79b58,
  mint:0x2a957f, leaf:0x4c883e, herb:0x8db54b, pine:0x195540, lime:0x92ad38,
  coral:0xe0514b, red:0xb02144, plum:0x682748, teal:0x087788, citrus:0xffba24,
};
const lighting={ milk:0xfff4da, honey:0xffb05a, neon:0xff4268, sky:0x54f6ee, lemon:0xffdf21 };
const rgb=Object.fromEntries(Object.entries({...finishes,...lighting}).map(([k,v])=>[k,new T.Color(v).toArray()]));

export function palette() {
  const opt={side:T.DoubleSide,vertexColors:true};
  const p={
    body:lambert(0xffffff,null,opt),
    light:new T.MeshBasicMaterial(opt),
    art:new T.MeshBasicMaterial({side:T.DoubleSide,map:atlas()}),
    clear:mats.clear, shadow:mats.shadow, lampPool:mats.lampPool,
    pane:new T.MeshStandardMaterial({color:0x638998,metalness:0.48,roughness:0.23,
      side:T.DoubleSide,emissive:0xffad6a,emissiveMap:graphic(256,256,c=>{
        c.fillStyle='black'; c.fillRect(0,0,256,256);
        for (let i=0;i<3;i++) {
          c.fillStyle=['#ffe9d6','#201717','#95725a'][i];
          c.fillRect(4,4+84*i,248,78);
        }
      })}),
    halo:new T.MeshBasicMaterial({...opt,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
      map:graphic(64,64,c=>{
        const g=c.createRadialGradient(32,32,0,32,32,32);
        g.addColorStop(0,'#fff'); g.addColorStop(0.45,'#ffffff61'); g.addColorStop(1,'#ffffff00');
        c.fillStyle=g; c.fillRect(0,0,64,64);
      })}),
    tiles:lambert(0xf8e8d0,mats.porcelain.map), path:mats.walk,
    line:lambert(0x5c4640), trim:lambert(0xc69b58),
  };
  let sky;
  p.mode=k=>{
    if (k===sky) return;
    sky=k;
    const night=k==='night', dusk=k==='sunset';
    p.light.color.setScalar(night ? 1.65 : dusk ? 1.24 : 0.94);
    p.art.color.setScalar(night ? 0.89 : 1);
    p.pane.emissiveIntensity=night ? 0.59 : dusk ? 0.27 : 0;
    p.pane.envMapIntensity=night ? 0.23 : 0.76;
    p.body.emissive.setHex(night ? 0x160d08 : dusk ? 0x0a0503 : 0x040202);
    p.halo.opacity=night ? 0.52 : dusk ? 0.23 : 0.04;
  };
  return p;
}

class Stand extends Plaza {
  constructor(frame) {
    super({});
    this.frame=frame;
    const f=frame===hall ? mall : frame;
    this.datum=height(f.x,f.z);
  }
  base(x,z) { return height(...this.frame.at(x,z))-this.datum; }
  sign(id,a,b,y,h) {
    this.wall('art',a,b,y,h);
    const [x,v,w,d]=tiles.get(id);
    const l=(x+3)/1536, r=(x+w-3)/1536, t=1-(v+3)/1536, u=1-(v+d-3)/1536;
    this.parts.art.uv.splice(-8,8,l,u,r,u,r,t,l,t);
  }
  label(id,x,y,z,w,h=w/4) { this.sign(id,[x-w/2,z],[x+w/2,z],y,h); }
  glow(key,x,y,z,w,h) { this.wall('halo'+key,[x-w/2,z],[x+w/2,z],y-h/2,h); }
}

// Pack the four frames into common position, colour and index buffers.
// Only paving and pools of light follow every cut in the terrain triangle grid.
const draped=['shadow','lampPool','tiles','path','trim','line'];
export function batch(scene,p,name,builders) {
  const parts={}, group=new T.Group(), grade=new T.Group();
  for (const [frame,draw] of builders) {
    const b=new Stand(frame);
    draw(b);
    for (const [id,src] of Object.entries(b.parts)) {
      const halo=id.startsWith('halo');
      const key=halo ? 'halo' : id in finishes ? 'body' : id in lighting ? 'light' : id;
      const color=rgb[halo ? id.slice(4) : id];
      const dst=parts[key] ??= {pos:[],uv:[],idx:[],tint:[]};
      const offset=dst.pos.length/3, y=draped.includes(key) ? 0 : b.datum;
      for (let j=0;j<src.pos.length;j+=3) {
        const [x,z]=frame.at(src.pos[j],src.pos[j+2]);
        dst.pos.push(x-mall.x,y+src.pos[j+1],z-mall.z);
        if (color) dst.tint.push(...color);
      }
      for (const v of src.uv) dst.uv.push(v);
      for (const v of src.idx) dst.idx.push(v+offset);
    }
  }
  for (const [key,{pos,uv,idx,tint}] of Object.entries(parts)) {
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    if (tint.length) g.setAttribute('color',new T.Float32BufferAttribute(tint,3));
    g.setIndex(idx); g.computeVertexNormals();
    const m=mesh(draped.includes(key) ? grade : group,g,p[key]);
    m.castShadow=key==='body' || key==='pane';
    m.name=key;
  }
  groundGroup(grade,mall.x,mall.z,draped.map(k=>p[k]));
  group.add(grade); group.position.set(mall.x,0,mall.z);
  group.name='Andarzgoo · '+name;
  scene.add(group);
  return group;
}
