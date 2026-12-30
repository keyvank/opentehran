import { beam } from '../architecture.js';
import { tau } from '../plaza.js';
import { soffit } from './elahieh-skyline.js';

const sides=[-1,1];
const stores={
  maryam:['sweets','gold','watch'], sam:['watch','gold','cafe','scent'],
  melal:['fashion','scent','gold','watch'], fereshteh:['gold','fashion','scent'],
  royal:['hes','gold','coffee'], utopia:['fashion','scent','fashion'],
  queen:['gold','watch','scent'], namad:['gold','fashion'], modern:['fashion','scent','watch','gold'],
};

// Project a showcase along any wall. The opening faces the left normal in
// x/z. All merchandise stays on the shop side of the glass.
function showcase(p,a,b,kind,index,front) {
  const len=Math.hypot(b[0]-a[0],b[1]-a[1]);
  const c=(b[0]-a[0])/len,s=(b[1]-a[1])/len;
  const pos=(x,z)=>[a[0]+c*(x+len/2)-s*z,a[1]+s*(x+len/2)+c*z];
  const y=p.base(...pos(0,0)), top=soffit(p.b.id)-0.34;
  const band=Math.min(y+3.08,top-0.64);
  const span=(key,x,z,h,w,H) => p.wall(key,pos(x-w/2,z),pos(x+w/2,z),h,H);
  const print=(id,x,z,h,w,H)=>p.sign(id,pos(x-w/2,z),pos(x+w/2,z),h,H);
  const box=(key,x,z,h,w,H,d)=>{
    const [u,v]=pos(x,z);
    p.box(key,u,h,v,c ? w : d,H,c ? d : w);
  };
  const back=kind==='art' ? 'porcelain' : kind==='books' ? 'coffee' : index%2 ? 'ink' : 'timber';
  const art=kind==='art', width=Math.min(2.6,len*0.85);
  span(back,0,-0.79,-5,len,top+5.12);
  box('iron',-len/2,-0.34,-5,0.12,top+5.06,0.86);
  box('brass',-len/2,0.105,-5,0.04,top+5.07,0.07);
  span(art ? 'chalk' : 'carbon',0,-0.035,band,len,top-band+0.12);
  span(index%3===0 ? 'pearl' : 'amber',0,0.031,band-0.105,len,0.073);
  if (!art || front) {
    const w=Math.min(len-0.34,2.52);
    print(kind,0,0.05,band+0.041,w,Math.min(w/4,0.55));
  }
  if (art || kind==='books') {
    const h=Math.min(band-y-0.53,art ? width : 2.45);
    if (art) {
      box('brass',0,-0.67,y+0.29,h+0.18,h+0.18,0.26);
      print(2+index%6,0,-0.53,y+0.38,h,h);
      box('pearl',0,-0.26,band-0.21,h*0.65,0.08,0.11);
      span('ink',h*0.56,-0.5,y+0.88,0.14,0.077);
    } else {
      for (let j=0;j<2;j++) {
        const x=(j-0.5)*len/2;
        print(1,x,-0.38,y+0.17,len/2-0.1,h+0.24);
        box('timber',x-len/4,-0.34,y,0.13,h+0.51,0.67);
      }
      box('brass',0,-0.4,y+0.09,len,0.12,0.63);
    }
    if (front) span('clear',0,0.01,-5,len,5+band);
    return;
  }
  span('clear',0,0.01,-5,len,5+band);
  const counter=y+(kind==='fashion' ? 0.39 : 0.87);
  box(index%2 ? 'limestone' : 'coffee',0,-0.39,-5,len-0.04,counter+5,0.73);
  box('pearl',0,-0.4,counter-0.06,len-0.08,0.062,0.76);
  box('brass',0,-0.4,counter+0.01,len-0.09,0.063,0.75);
  if (kind==='gold') {
    // Velvet necklace forms, bases and strings of graduated gold pendant beads.
    for (const sign of sides) {
      const x=sign*len*0.214;
      box('stone',x,-0.36,counter+0.071,0.84,0.21,0.57);
      const [u,v]=pos(x,-0.39);
      p.lathe(index%2 ? 'ink' : 'chalk',u,v,counter+0.26,
        [[0.17,0],[0.31,0.38],[0.163,0.53],[0.14,0.69],[0,0.7]],8);
      for (let i=-3;i<=3;i++)
        box(i===0 ? 'amber' : 'champagne',x+0.054*i,-0.087,counter+0.49+0.023*i*i,
          0.05,i===0 ? 0.099 : 0.052,0.045);
    }
  } else if (kind==='watch') {
    print(0,0,-0.74,counter+0.25,1.52,1.52);
    for (const sign of sides) {
      const x=sign*len*0.31;
      box('ink',x,-0.42,counter+0.075,0.66,0.34,0.59);
      box('brass',x,-0.31,counter+0.41,0.21,0.58,0.14);
      print(0,x,-0.21,counter+0.54,0.32,0.32);
    }
  } else if (kind==='fashion') {
    box('brass',0,-0.35,counter+2.16,len*0.79,0.034,0.04);
    for (let j=-2;j<=2;j++) {
      const x=j*len*0.15;
      const tone=['silver','petrol','sandstone','ruby','indigo'][j+2];
      box('champagne',x,-0.4,counter+1.86,0.04,0.34,0.06);
      box(tone,x,-0.38,counter+0.52,0.44,1.45,0.24);
      box(tone,x,-0.39,counter+1.47,0.61,0.39,0.22);
      box('brass',x,-0.249,counter+1.18,0.42,0.055,0.066);
    }
  } else {
    const scent=kind==='scent';
    for (let i=0;i<2;i++) {
      const h=counter+0.1+i*0.64;
      if (i) box('chalk',0,-0.46,h-0.09,len*0.81,0.074,0.54);
      for (let j=-2;j<=2;j++) {
        const x=len*j*0.14;
        const tone=(scent ? ['coral','turquoise','champagne','lilac','ruby'] :
          ['coffee','chalk','moss','sandstone','coral'])[(j+i+2)%5];
        const size=scent ? 0.25 : 0.34;
        box(tone,x,-0.42,h,size,scent ? 0.31 : 0.17,0.22);
        box(scent ? 'brass' : 'chalk',x,-0.42,h+(scent ? 0.31 : 0.17),size*0.62,0.081,0.19);
      }
    }
  }
}

export function interior(p) {
  const {w,d,door,aisle,hall,use,id}=p.b;
  const ceiling=soffit(id)-0.34;
  const shallow=d-2.5, back=2-d;
  const inventory=stores[id] || [use==='books' ? 'books' : 'art'];
  let index=0;
  function row(a,b,front=false) {
    const n=Math.max(1,Math.round(Math.hypot(a[0]-b[0],a[1]-b[1])/(front ? 5.2 : 6.35)));
    const at=i=>a.map((v,j)=>v+(b[j]-v)*i/n);
    for (let j=0;j<n;j++,index++) showcase(p,at(j),at(j+1),inventory[index%inventory.length],index,front);
  }
  row([-w,d],[-door,d],true);
  row([door,d],[w,d],true);
  row([-hall,back],[hall,back]);
  row([-hall,shallow],[-hall,back]);
  row([hall,back],[hall,shallow]);
  for (const s of sides) {
    if (hall>aisle) {
      if (s>0) row([hall,shallow],[aisle,shallow]);
      else row([-aisle,shallow],[-hall,shallow]);
    }
    p.wall('iron',[s*aisle,shallow],[s*aisle,d],-5,ceiling+5.1);
    p.wall('brass',[s*door,d-0.41],[s*door,d],-5,ceiling+5.1);
    p.wall('iron',[s*aisle,d-0.39],[s*door,d-0.39],-5,ceiling+5.1);
    p.box('pearl',s*(door+0.17),-4,d+0.07,0.062,ceiling+4,0.083);
    p.floor('pearl',s*(hall-0.38),0,0.12,2*d-5,ceiling-0.051);
    p.floor('inlay',s*(hall-0.41),0,0.19,2*d-5,0.097,1);
  }
  p.sign('exit',[1.21,d-0.51],[-1.21,d-0.51],p.base(0,d)+2.78,0.6);
  p.floor('pavement',0,0,w*2,2*d,0.078,3.8);
  p.floor('chalk',0,0,hall*2,2*d-4,ceiling-0.012);
  for (let i=0,n=Math.ceil((d*2-4)/5);i<n;i++) {
    const z=back+(i+0.5)*(shallow-back)/n;
    p.floor('lampPool',0,z,9,7,0.106);
    for (const s of sides) {
      const x=s*hall*0.52;
      p.floor('ink',x,z,hall*0.81,0.45,ceiling-0.063);
      p.floor('pearl',x,z,hall*0.79,0.25,ceiling-0.081);
    }
  }
  // Hanging concentric aluminium and LED hoops over the axis of the gallery.
  const size=Math.min(2.45,hall*0.63);
  for (let j=0;j<3;j++) {
    const y=ceiling-0.62-0.41*j, r=size*(1-j*0.22);
    p.ring('brass',0,0,y,r,r,0.22,28);
    p.ring('pearl',0,0,y-0.022,r-0.094,r-0.094,0.078,28);
    for (let i=0;i<3;i++) {
      const t=i*tau/3+0.41*j;
      p.box('iron',(r-0.13)*Math.sin(t),y,(r-0.13)*Math.cos(t),0.029,ceiling-y,0.029);
    }
  }
  if (id==='ariana') {
    // Two suspended metal ribbons. Leave the entire floor free for the walk.
    for (const s of sides) {
      const x=s*hall*0.52;
      const at=(i,r)=>{
        const a=tau*i/36;
        return [x+1.48*r*Math.sin(a),3.94+1.13*r*Math.cos(a),
          0.77*r*Math.sin(2*a+s*0.44)];
      };
      for (let i=0;i<36;i++) {
        p.quad(s>0 ? 'brass' : 'petrol',at(i,1),at(i+1,1),at(i+1,0.68),at(i,0.68));
        p.rod('pearl',at(i,1),at(i+1,1),0.019,0.019,4);
      }
      const [a,y,z]=at(0,1);
      p.box('iron',a,y,z,0.023,ceiling-y,0.023);
    }
  }
}

export function portal(p) {
  const {id,w,d,door,apron,use}=p.b;
  const bottom=p.base(0,d);
  const span=Math.min(w*1.35,use==='tower' ? 10.7 : 8.6);
  const shade=Math.min(apron*0.75,3.1);
  const top=bottom+3.72;
  const bronze=id==='sam' || id==='melal' || id==='queen';
  const trim=id==='royal' ? 'petrol' : bronze ? 'brass' : 'iron';
  // Outriggers and a suspended glass soffit. Street names sit on the side
  // parapets rather than on posts in the walking or driving lanes.
  p.box(trim,0,top,d+shade/2,span+1.3,0.24,shade+0.24);
  p.floor('ink',0,d+shade/2,span+1.3,shade+0.24,top);
  p.box('pearl',0,top+0.052,d+shade+0.14,span+1.32,0.095,0.074);
  const th=Math.min(span/4,1.94);
  p.box('ink',0,top+0.21,d+shade+0.01,span+0.24,th+0.13,0.29);
  p.plaque(id,0,top+0.28,d+shade+0.178,span,th);
  for (const side of sides) {
    const x=side*span*0.48;
    beam(p,trim,[x,top+1.88,d],[x,top+0.24,d+shade*0.85],0.086);
    const u=side*(door+0.39);
    p.box(trim,u,-9,d+0.1,0.32,top+9,0.33);
  }
  for (let j=-3;j<=3;j++) p.floor('pearl',j*span/7,d+shade*0.53,0.12,shade*0.71,top-0.039);
  if (use!=='tower') {
    p.box('ink',0,top-0.93,d-0.12,door*2,1.05,0.39);
    p.plaque('open',0,top-0.83,d+0.099,2.39,0.61);
  }
  if (id==='sam' || id==='ariana' || id==='fereshteh' || id==='farhangan') {
    p.box('nickel',w-2.44,top-0.35,d+0.19,4.55,1.14,0.31);
    p.plaque('street',w-2.44,top-0.31,d+0.359,4.42,1.05);
  }
  if (id==='sam' || id==='farhangan' || id==='royal' || id==='maryam') {
    const fabric=({sam:'iron',farhangan:'clay',royal:'petrol',maryam:'laurel'})[id];
    for (const s of sides) {
      const a=s*(span/2+0.85),b=s*(w-0.3);
      const n=Math.ceil(Math.abs(b-a)/0.67);
      for (let i=0;i<n;i++) {
        const x=a+(b-a)*i/n, u=x+(b-a)/n;
        const z=d+1.67;
        const key=id==='maryam' && i%2 ? 'chalk' : fabric;
        p.quad(key,[x,top+0.16,d],[u,top+0.16,d],[u,top-0.34,z],[x,top-0.34,z]);
        p.wall(key,[x,z],[u,z],top-0.54,0.21);
        p.wall('champagne',[x,z],[u,z],top-0.58,0.045);
      }
    }
  }
}
