import * as T from '../vendor/three.module.min.js';
import { Plaza } from '../plaza.js';
import { graphic, lambert, mats, mesh } from '../scenery.js';
import { groundGroup } from '../terrain.js';
import { beam } from '../architecture.js';

export const both = [-1,1];
const { cos,sin,PI } = Math;
// Vertex colours keep everything from a guitar neck to a roof girder in
// one opaque batch. Separate luminous strips so the concrete stays dark.
const paint = {
  iron:0x303741, slate:0x364859, ebony:0x181e29, steel:0xa7b4bd, silver:0xd9e1eb,
  cream:0xf6e6c6, white:0xf6f5ee, ivory:0xf9eedb, sand:0xd9ba91, gold:0xc79552, bronze:0x80563b,
  clay:0xb45f44, earth:0x835036, wood:0xca874c, mahogany:0x71322c, grey:0x8c8174,
  tile:0x138280, teal:0x1d535c, pine:0x2d553f, leaf:0x498036, mint:0x71b9a2,
  navy:0x113670, blue:0x267dbc, jade:0x46bdb8, red:0xc83642, saffron:0xedaa24,
  rose:0xe24165, honey:0xf9bd29, violet:0x8e539f, orange:0xf0752c,
  light:0xffdd9d, whiteLamp:0xfff9df, amber:0xffb94c, cyan:0x69ffdf, neon:0xff7151,
};
const luminous = new Set(['light','whiteLamp','amber','cyan','neon']);
const signs = {
  noor:['میلاد نور','MILAD NOOR','#13514e'], music:['گالری موسیقی ژوان','ZHOVAN  MUSIC','#55233e'],
  gol:['مرکز خرید گلستان','GOLESTAN','#23513d'], jame:['مسجد جامع شهرک غرب','SHAHRAK GHARB  •  JAME MOSQUE','#194673'],
  platin:['مرکز خرید پلاتین','PLATIN  CENTER','#242634'], garden:['پلاتین فود گاردن','PLATIN  FOOD  GARDEN','#254939'],
  nezami:['نظامی گنجوی','NEZAMI GANJAVI'], hafez:['حافظ','HAFEZ'], saadi:['سعدی','SAADI'], khayyam:['خیام','KHAYYAM'],
  fadak:['بوستان فدک','FADAK PARK','#195640'], liv:['اسکیت پارک لیو','LIV  SKATE  PARK','#b03438'],
  tennis:['باشگاه تنیس هرمزان','HORMOZAN  TENNIS','#195640'], koodak:['بوستان کودک','KOODAK PARK','#195640'],
  play:['زمین بازی','PLAYGROUND','#2468ad'], path:['ایران زمین','IRAN ZAMIN','#175548'],
  tea:['چای و نبات','TEA  •  ROCK CANDY','#7c3b35'], ice:['بستنی','ICE CREAM','#1c7876'],
  breads:['نان و شیرینی','BAKERY','#83492d'], coffee:['قهوه','COFFEE','#492b29'],
  gold:['طلا و جواهر','GOLD  •  JEWELS','#432931'], time:['ساعت','WATCHES','#20252a'],
  gifts:['هدیه','GIFTS','#b44057'], shoes:['کیف و کفش','LEATHER','#824830'],
  books:['کتاب','BOOKS','#245b70'], dress:['پوشاک','BOUTIQUE','#522941'],
  exit:['خروج','EXIT','#176248'], entry:['ورودی','ENTRANCE','#165744'],
};
const keys = Object.keys(signs);
function signMap() {
  return graphic(2048,1024,c => {
    keys.forEach((key,i) => {
      const [fa,en,bg='#20334e'] = signs[key];
      c.save();
      c.translate(i%4*512,Math.floor(i/4)*128);
      c.fillStyle=bg;
      c.fillRect(0,0,512,128);
      c.strokeStyle='#e7bb78';
      c.lineWidth=2;
      c.strokeRect(7,7,498,114);
      c.fillStyle='#ffdd99';
      for (const x of [30,482]) {
        c.save(); c.translate(x,64); c.rotate(PI/4);
        c.fillRect(-6,-6,12,12); c.restore();
      }
      c.textBaseline='middle';
      c.textAlign='center';
      c.direction='rtl';
      c.fillStyle='#fff9e6';
      c.font='bold 54px Vazir, sans-serif';
      c.fillText(fa,256,43,411);
      c.fillStyle='#ffe0a2';
      c.direction='ltr';
      c.font='bold 29px Inter, sans-serif';
      c.fillText(en,256,94,418);
      c.restore();
    });
  });
}

// A repeatable 4 x 4 apartment module, including curtains, reddish blinds
// and the shadows inside the balcony reveals. The second pass is an
// emission mask with just the windows of occupied flats.
function apartments(night) {
  return graphic(512,512,c => {
    c.fillStyle=night?'#000':'#252733';
    c.fillRect(0,0,512,512);
    for (let i=0;i<16;i++) {
      const x=i%4*128, y=Math.floor(i/4)*128;
      if (!night) {
        c.fillStyle='#c9b9a0'; c.fillRect(x,y,128,10); c.fillRect(x,y,6,128);
        c.fillStyle='#564738'; c.fillRect(x+6,y+9,122,5);
      }
      for (let j=0;j<3;j++) {
        const u=x+9+j*39;
        if (night) {
          if (i%5!==2 && i%4!==1) continue;
          c.fillStyle=i%3?'#ffc677':'#ffe6b8';
          c.fillRect(u,y+24,36,68);
          c.fillRect(u,y+96,36,27);
        } else {
          const g=c.createLinearGradient(0,y+20,0,y+128);
          g.addColorStop(0,'#1c2431');
          g.addColorStop(0.65,i%3?'#637984':'#6d6960');
          g.addColorStop(1,'#272b33');
          c.fillStyle=g; c.fillRect(u,y+21,36,103);
          if (j===2 && i%4!==2) {
            c.fillStyle=i%3?'#914c40':'#bd9f7e'; c.fillRect(u,y+20,36,104);
          } else if ((i+j)%3===1) {
            c.fillStyle='#eadcc84a';
            for(let k=0;k<6;k++) c.fillRect(u+6*k,y+21,4,91);
          }
          c.fillStyle='#242937'; c.fillRect(u,y+91,36,4);
        }
      }
    }
  });
}

export function palette() {
  const glass = new T.MeshStandardMaterial({ color:0xffffff, metalness:0.45,
    roughness:0.23, vertexColors:true, side:T.DoubleSide });
  return {
    paint:lambert(0xffffff,null,{vertexColors:true}),
    shine:new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}),
    sign:new T.MeshBasicMaterial({map:signMap()}),
    glass,
    flats:lambert(0xffffff,apartments(false),{emissive:0xffffff,emissiveMap:apartments(true)}),
    title:new T.MeshBasicMaterial({alphaTest:0.42,map:graphic(768,512,c => {
      c.textAlign='center'; c.textBaseline='middle'; c.direction='rtl';
      c.font='bold 249px Vazir, sans-serif';
      c.shadowColor='#432b1a'; c.shadowOffsetY=9; c.shadowOffsetX=4;
      c.fillStyle='#ffca63';
      c.fillText('میــلاد',384,131,730); c.fillText('نـور',384,331,600);
    })}),
  };
}
Object.assign(paint,{ emerald:0x2a766d, aqua:0x458984, deep:0x175e61,
  smoke:0x233d4a, ice:0x8faebc, lilac:0x50516a, dusk:0x373c50 });
const reflective = new Set(['emerald','aqua','deep','smoke','ice','lilac','dusk']);

export class Yard extends Plaza {
  constructor() { super({}); }

  // Bake each short local frame into its parent, including Plaza's caps.
  at(x,z,a,draw,y=0) {
    const start={}, tree=this.trees?.length||0;
    for (const k in this.parts) start[k]=this.parts[k].pos.length;
    draw();
    const c=cos(a), s=sin(a);
    for (const k in this.parts) {
      const p=this.parts[k].pos;
      for(let i=start[k]||0;i<p.length;i+=3) {
        const u=p[i], v=p[i+2];
        p[i]=x+c*u+s*v; p[i+1]+=y; p[i+2]=z+c*v-s*u;
      }
    }
    for (let j=tree;j<(this.trees?.length||0);j++) {
      const t=this.trees[j], [u,v]=t;
      t[0]=x+c*u+s*v; t[1]=z+c*v-s*u;
    }
  }
  front([x,z],[a,b],draw) {
    this.at((x+a)/2,(z+b)/2,Math.atan2(z-b,a-x),()=>draw(Math.hypot(a-x,b-z)));
  }
  sign(key,x,y,z,w,h=w/4,back=false) {
    const i=keys.indexOf(key), u=i%4/4, v=1-(Math.floor(i/4)+1)/8;
    const dx=back?-w/2:w/2, dz=back?-0.09:0.09;
    this.box('bronze',x,y-h/2-0.037,z-dz,w+0.07,h+0.074,0.12);
    this.wall('sign',[x-dx,z],[x+dx,z],y-h/2,h);
    const uv=this.parts.sign.uv;
    for(let j=uv.length-8;j<uv.length;j+=2) {
      uv[j]=u+0.001+uv[j]*0.248;
      uv[j+1]=v+0.002+uv[j+1]*0.121;
    }
  }
  marker(key,x,z,a,w=3.6) {
    this.at(x,z,a,()=>{
      for(const s of both) this.box('iron',s*w*0.39,0,0,0.12,2.4,0.16);
      this.sign(key,0,2.19,0.18,w);
      this.box('light',0,2.22+w/8,0,w+0.14,0.045,0.28);
    });
  }
  // Low-cost square-headed path lights and localized pools from daylight.js.
  lantern(x,z,h=3.4) {
    this.box('iron',x,0,z,0.12,h,0.12);
    this.box('bronze',x,0,z,0.24,0.57,0.24);
    this.box('light',x,h,z,0.33,0.41,0.33);
    this.box('iron',x,h+0.41,z,0.47,0.09,0.47);
    this.floor('lampPool',x,z,8.2,8.2,0.23);
  }
  post(x,z,y,h,r=0.25,key='cream') {
    this.lathe(key,x,z,y,[[r*1.52,0],[r*1.52,0.32],[r,0.45],[r,h-0.4],[r*1.64,h]],8);
  }
  trim(key,a,b,y,w,h=w) {
    beam(this,key,[a[0],y,a[1]],[b[0],y,b[1]],w,h);
  }
  // One mesh per shared texture, plus vertex-tinted paint, glass and bulbs.
  // Wide ground surfaces are split on the DEM grid; masonry is kept level.
  assemble(parent,palette,site,ground=false,base=0) {
    const [x,z,a]=site, sets=new Map();
    for(const [ink,p] of Object.entries(this.parts)) {
      const key=reflective.has(ink)?'glass':luminous.has(ink)?'shine':ink in paint?'paint':ink;
      if (!sets.has(key)) sets.set(key,[]);
      sets.get(key).push([p,paint[ink]]);
    }
    const g=new T.Group();
    for(const [key,parts] of sets) {
      const m=palette[key]||mats[key];
      const total=parts.reduce((sum,[p])=>sum+p.pos.length,0);
      const pos=new Float32Array(total), uv=m.vertexColors?null:new Float32Array(total/3*2);
      const color=uv?null:new Uint8Array(total), idx=[];
      let n=0;
      for(const [p,hex] of parts) {
        pos.set(p.pos,n);
        if (uv) uv.set(p.uv,n/3*2);
        else {
          const t=new T.Color(hex);
          for(let j=n;j<n+p.pos.length;j+=3) {
            color[j]=Math.round(t.r*255); color[j+1]=Math.round(t.g*255); color[j+2]=Math.round(t.b*255);
          }
        }
        for(const i of p.idx) idx.push(i+n/3);
        n+=p.pos.length;
      }
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.BufferAttribute(pos,3));
      if(uv) geo.setAttribute('uv',new T.BufferAttribute(uv,2));
      else geo.setAttribute('color',new T.BufferAttribute(color,3,true));
      geo.setIndex(idx);
      geo.rotateY(a);
      if(!ground && !m.isMeshBasicMaterial) geo.computeVertexNormals();
      const obj=mesh(g,geo,m);
      obj.castShadow=key==='paint' || key==='glass' || key==='bond';
    }
    if(ground) groundGroup(g,x,z,[mats.lanePaving,mats.pavers,mats.walk,mats.porcelain,
      mats.lampPool,mats.shadow,mats.grass,mats.poolTile]);
    if(this.trees) g.userData.trees=this.trees.map(([u,v,...rest])=>
      [u*cos(a)+v*sin(a),v*cos(a)-u*sin(a),...rest]);
    g.position.set(x,base,z);
    parent.add(g);
    return g;
  }
}
