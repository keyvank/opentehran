import * as T from '../vendor/three.module.min.js';
import { graphic, lambert, mats, mesh } from '../scenery.js';
import { height, groundGroup } from '../terrain.js';
import { Plaza, tau } from '../plaza.js';
import { beam } from '../architecture.js';
import { point } from './sports-plan.js';

const inks = {
  ink:0x142638, deep:0x123d69, blue:0x197fc1, marine:0x076688, turquoise:0x1bbac8,
  sand:0xe9c9a4, ash:0xc2bdb2, bone:0xf2e5d4, warm:0xe6a66f, maple:0xd9a36c,
  clay:0xc16440, pista:0x4c9585, velvet:0x154e46, vermilion:0xe14032, coral:0xf68b5b,
  tangerine:0xf49432, trim:0xffe6ad, skin:0xbd7c57, aqua:0x48bfce, shell:0xf6e695,
  carved:0xfff8ea, iron:0x353639,
};
const signsAcross = 4, signsDown = 12;

// All posters, scoreboards and fascia panels in one local atlas. Extend it
// on first visit to each venue, without adding anything to the city palette.
function atlas() {
  let c;
  const map = graphic(512*signsAcross,128*signsDown,ctx=>{ c=ctx; });
  const cards = new Map();
  function label(fa,en,style) {
    const key = fa+'|'+en+'|'+style;
    if (cards.has(key)) return cards.get(key);
    const i=cards.size, u=i%signsAcross, v=Math.floor(i/signsAcross);
    const gate=style==='gate', clock=style==='clock';
    c.save();
    c.translate(u*512,v*128);
    c.fillStyle=gate?'#efe6d9':clock?'#0c182d':style||'#12395d';
    c.fillRect(0,0,512,128);
    if (!gate && !clock) {
      for (let j=0;j<3;j++) {
        c.fillStyle=['#169d72','#fdf8e8','#e94834'][j];
        c.fillRect(10+j*5,12,5,104);
      }
      c.fillStyle='#ffcb73';
      c.fillRect(39,77,458,2);
    }
    c.textAlign='center';
    c.textBaseline='middle';
    c.fillStyle=gate?'#101622':'#fff9e9';
    c.direction='rtl';
    c.font='bold 54px Vazir, sans-serif';
    c.fillText(fa,gate?256:267,clock?30:42,448);
    c.fillStyle=gate?'#111722':clock?'#ffd367':'#ffffff';
    c.direction='ltr';
    c.font=clock?'bold 57px monospace':'bold 31px Inter, sans-serif';
    c.fillText(en.toUpperCase(),gate?256:267,clock?88:102,455);
    c.restore();
    map.needsUpdate=true;
    const rect=[(u+0.006)/signsAcross,1-(v+0.976)/signsDown,
                (u+0.994)/signsAcross,1-(v+0.024)/signsDown];
    cards.set(key,rect);
    return rect;
  }
  return { material: new T.MeshBasicMaterial({map,side:T.DoubleSide}), label };
}

export function palette() {
  const signs=atlas(), paint=lambert(0xffffff,null,{vertexColors:true});
  const glass = lambert(0x356478,graphic(256,128,c=>{
    const sky=c.createLinearGradient(0,0,0,128);
    for (const [t,ink] of [[0,'#def0f9'],[0.6,'#a6cde3'],[0.62,'#425476'],[1,'#778092']])
      sky.addColorStop(t,ink);
    c.fillStyle=sky;
    c.fillRect(0,0,256,128);
    c.fillStyle='#ffffff2a';
    for (const dx of [0,110,220]) {
      c.beginPath(); c.moveTo(dx+12,0); c.lineTo(dx+32,0); c.lineTo(dx-17,128);
      c.lineTo(dx-37,128); c.fill();
    }
    c.fillStyle='#203649';
    for(let i=0;i<4;i++) c.fillRect(i*64,0,4,128);
    for(let i=0;i<3;i++) c.fillRect(0,i*61,256,5);
  }),{emissive:0xff9f4b,emissiveIntensity:0});
  const net=lambert(0xfaf8ef,graphic(64,64,c=>{
    c.fillStyle='#ffffff';
    for (let i=0;i<4;i++) { c.fillRect(16*i,0,1.8,64); c.fillRect(0,16*i,64,1.8); }
  }),{alphaTest:0.22});
  const lamp=new T.MeshBasicMaterial({color:0xfff7dc,side:T.DoubleSide});
  const materials = {paint,net,lamp,glass,signs:signs.material,
    walk:mats.walk, tile:mats.porcelain, grass:mats.grass, paving:mats.pavers,
    shade:mats.shadow, shadow:mats.shadow, lampPool:mats.lampPool};
  function lights(mode) {
    const night=mode==='night', sunset=mode==='sunset';
    glass.emissiveIntensity=night?0.32:sunset?0.075:0;
    lamp.color.setHex(night?0xffefbe:sunset?0xffdeb2:0xe6eafa);
    paint.emissive.setHex(night?0x0b111c:0);
  }
  return {materials, label:signs.label, lights};
}

// Drape flat paint separately so even long touchlines and water edges
// follow the terrain grid. Vertical work gets a skirt and a level roof.
// Collapse all the solid, untextured colours into one vertex-colour draw.
export class Venue extends Plaza {
  constructor(kit) {
    super({});
    this.kit=kit;
  }
  quad(key,a,b,c,d,...uv) {
    if (a[1]>=0.03 && a[1]<0.39 && b[1]===a[1] && c[1]===a[1] && d[1]===a[1]) key='$'+key;
    super.quad(key,a,b,c,d,...uv);
  }
  // yaw zero faces +Z, as does the front of a venue.
  sign(x,y,z,w,h,fa,en,style,yaw=0) {
    const [u,v,a,b]=this.kit.label(fa,en,style);
    const dx=Math.cos(yaw)*w/2,dz=-Math.sin(yaw)*w/2;
    this.wall('signs',[x-dx,z-dz],[x+dx,z+dz],y-h/2,h);
    this.parts.signs.uv.splice(-8,8,u,v,a,v,a,b,u,b);
  }
  board(x,z,w,fa,en,yaw=0,base=2.35) {
    const dx=Math.cos(yaw), dz=-Math.sin(yaw);
    for(const s of [-0.4,0.4]) {
      const a=x+s*dx*w,b=z+s*dz*w;
      this.box('ink',a,0,b,0.13,base+w/8,0.13);
    }
    beam(this,'deep',[x-w*dx*0.52,base,z-w*dz*0.52],[x+w*dx*0.52,base,z+w*dz*0.52],
      0.22,w/4+0.19);
    this.sign(x-dz*0.13,base,z+dx*0.13,w,w/4,fa,en,undefined,yaw);
  }
  line(x,z,w,d,y=0.155,key='white') {
    this.floor(key,x,z,w,d,y);
  }
  // Local pitch frame -> world X/Z before terrain splitting. An omitted
  // frame leaves a moving actor entirely local to its animation pivot.
  finish(parent,f,level=false) {
    const surfaces = new T.Group(), group=new T.Group(), parts=[], colors=[];
    const {materials}=this.kit;
    if (f) {
      group.position.set(f.x,0,f.z);
      if (this.trees) group.userData.trees=this.trees.map(([x,z,...t])=>{
        const [u,v]=point(f,x,z);
        return [u-f.x,v-f.z,...t];
      });
    }
    for (const [k,{pos,uv,idx}] of Object.entries(this.parts)) {
      const flat=k[0]==='$', key=flat?k.slice(1):k;
      const mat=materials[key] || materials.paint;
      const g=new T.BufferGeometry();
      if(f) {
        const datum=level?height(f.x,f.z):0;
        for(let i=0;i<pos.length;i+=3) {
          const x=pos[i],z=pos[i+2];
          pos[i]=x*f.c+z*f.s;
          pos[i+2]=z*f.c-x*f.s;
          if (!flat) {
            const h=height(f.x+pos[i],f.z+pos[i+2]);
            const blend=level?Math.min(1,Math.max(0,(pos[i+1]-3)/8)):0;
            pos[i+1]+=h+(datum-h)*blend;
          }
        }
      }
      g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
      g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      g.setIndex(idx);
      const m = mesh(flat && f?surfaces:group,g,mat);
      if (!(flat && f)) g.computeVertexNormals();
      if (mat===materials.paint) {
        const tint=inks[key] ? new T.Color(inks[key]) : mats[key].color;
        parts.push(m);
        colors.push(tint);
      }
    }
    if(f) {
      groundGroup(surfaces,f.x,f.z,Object.values(materials));
      for (const m of [...surfaces.children]) group.add(m);
    }
    if(parts.length) {
      const n=parts.reduce((s,m)=>s+m.geometry.attributes.position.count,0);
      const xyz=new Float32Array(n*3),rgb=new Float32Array(n*3),idx=[];
      let start=0;
      for (const [i,m] of parts.entries()) {
        const p=m.geometry.attributes.position;
        xyz.set(p.array,start*3);
        for(let j=0;j<p.count;j++) colors[i].toArray(rgb,(start+j)*3);
        for(const j of m.geometry.index.array) idx.push(j+start);
        start+=p.count;
        group.remove(m);
        m.geometry.dispose();
      }
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.BufferAttribute(xyz,3));
      g.setAttribute('color',new T.BufferAttribute(rgb,3));
      g.setIndex(idx); g.computeVertexNormals();
      mesh(group,g,materials.paint).castShadow=!!f;
    }
    parent.add(group);
    return group;
  }
}

// The same low-profile luminaires along the promenades and on field masts.
export function flood(b,x,z,h=15) {
  const high=h>9;
  b.box('slate',x,-0.1,z,0.44,0.75,0.44);
  b.rod('steel',[x,0.5,z],[x,h,z],high?0.19:0.105,0.074,6);
  if (high) {
    b.box('ink',x,h-0.8,z,4.6,1.9,0.46);
    for(let i=-2;i<=2;i++) for(const y of [h-0.6,h+0.28])
      b.box('lamp',x+i*0.87,y,z,0.76,0.71,0.55);
  } else {
    b.box('lamp',x,h,z,0.52,0.42,0.52);
    b.box('ink',x,h+0.42,z,0.68,0.093,0.68);
  }
  b.floor('lampPool',x,z,h*2.35,h*2.35,0.234);
}

export function seats(b,x,z,w,rows,dir=1,keys=['blue','deep']) {
  for(let i=0;i<rows;i++) {
    const y=0.36+i*0.42, u=x+dir*i*0.92;
    b.box('ash',u,0,z,0.93,y,w);
    const n=Math.max(1,Math.round(w/8));
    for(let j=0;j<n;j++){
      const v=z+w*((j+0.5)/n-0.5);
      const key=keys[j%keys.length];
      b.box(key,u,y,v,0.5,0.22,w/n-1.05);
      b.box(key,u+dir*0.24,y+0.22,v,0.13,0.41,w/n-1.05);
    }
  }
  const outer=x+dir*(rows-0.8), y=rows*0.42+1.1;
  b.box('steel',outer,y,z,0.07,0.08,w);
  for(let j=-w/2;j<=w/2;j+=4) b.box('steel',outer,y-1.1,z+j,0.07,1.1,0.07);
}

export function net(b,half=5.6,h=2.43) {
  const bottom=Math.max(0.16,h-1);
  b.wall('net',[-half,0],[half,0],bottom,h-bottom,half*3.4,3);
  b.box('white',0,h,0,half*2,0.074,0.065);
  b.box('ink',0,bottom,0,half*2,0.033,0.061);
  for (const s of [-1,1]) {
    b.box('steel',s*half,0,0,0.094,h+0.12,0.094);
    if (h>2) {
      b.box('deep',s*half,0.16,0,0.27,1.94,0.27);
      for(let j=0;j<6;j++) b.box(j%2?'red':'white',s*4.58,h+j*0.13,0,0.035,0.13,0.035);
    }
  }
}

// Track geometry and rolling stock use the identical capsule parameter.
// Parameter t advances by 2π per lap, with straight lengths in metres.
export function oval(t,r,d,base=r) {
  const length=4*d+tau*base;
  let s=((t/tau%1)+1)%1 * length;
  if(s<2*d) return [r,s-d,0];
  s-=2*d;
  if(s<Math.PI*base) return [r*Math.cos(s/base),d+r*Math.sin(s/base),-s/base];
  s-=Math.PI*base;
  if(s<2*d) return [-r,d-s,Math.PI];
  s=(s-2*d)/base;
  return [-r*Math.cos(s),-d-r*Math.sin(s),Math.PI-s];
}
