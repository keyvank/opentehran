import { tau } from '../plaza.js';
import { buildings, fountain, pavilion, parkTrees } from './elahieh-plan.js';
import { Studio, palette } from './elahieh-finish.js';
import { skyline } from './elahieh-skyline.js';
import { interior, portal } from './elahieh-arcades.js';

function planter(p,[x,z,w,d],index) {
  const y=p.base(x,z);
  const cap=0.6+Math.max(y,p.base(x-w,z),p.base(x+w,z));
  const long=w>2.8;
  p.box('iron',x,y-1.6,z,w*2,cap-y+1.6,2*d);
  p.box('limestone',x,cap-0.42,z,w*2+0.08,0.44,2*d+0.12);
  p.box('pearl',x,cap-0.45,z,w*2+0.055,0.049,2*d+0.067);
  p.box('moss',x,cap,z,2*w-0.14,0.13,d*1.6);
  p.floor('shadow',x,z,w*3,3.8,0.131);
  const shrubs=Math.round(w*3.25);
  for (let j=0;j<shrubs;j++) {
    const u=x-w+(j+0.5)*w*2/shrubs;
    const v=z+0.21*Math.sin(2.4*j);
    p.lathe(j%2 ? 'laurel' : 'moss',u,v,cap+0.06,
      [[0.28,0],[0.31,0.17],[0.19,0.36],[0,0.41]],5);
    for (let k=0;k<3;k++) {
      const t=2.4*k+j;
      const a=u+0.12*Math.cos(t), b=v+0.12*Math.sin(t);
      const key=['lilac','coral','ruby','chalk'][(j+index)%4];
      p.quad(key,[a-0.09,cap+0.53,b],[a,cap+0.39,b-0.05],
        [a+0.09,cap+0.54,b],[a,cap+0.58,b+0.05]);
    }
  }
  const cypress=index%2 || p.b.use==='tower';
  const tree=long ? x+Math.sign(x)*0.45*w : x;
  // Plant above the retaining wall; the bed already casts its own ground shadow.
  (p.trees ??= []).push([tree,z,(cypress ? 5.1 : 6.7)+0.4*w,
    cypress ? 'cypress' : 'plane',cap-p.base(tree,z)]);
  // The recessed strip under the timber seat continues as a lantern blade.
  const u=x-Math.sign(x)*0.84*w;
  p.box('iron',u,cap,z,0.17,2.7,0.19);
  p.box('pearl',u,cap+2.03,z,0.21,0.63,0.23);
  p.box('brass',u,cap+2.68,z,0.23,0.14,0.26);
  p.floor('lampPool',u,z,6,6,0.153);
  if (long) for (let j=0;j<3;j++)
    p.box('timber',x,cap-0.09,z+d-0.23+j*0.14,2*w-0.19,0.12,0.116);
}

function forecourt(p) {
  const {w,d,apron,beds}=p.b;
  p.floor('pavement',0,d+apron/2,2*w,apron,0.078,3.8);
  p.floor('inlay',0,d+apron-0.25,2*w,0.15,0.091,1);
  for (const s of [-1,1]) {
    p.floor('inlay',s*3.42,d+apron/2,0.21,apron,0.096,1);
    p.floor('inlay',s*3.73,d+apron/2,0.065,apron,0.096,1);
  }
  p.floor('lampPool',0,d+1,13,9,0.127);
  beds.forEach((bed,i)=>planter(p,bed,i));
}

const park = {
  id:'park',x:fountain[0],z:fountain[1],angle:0,c:1,s:0,
  world:(x,z)=>[x+fountain[0],z+fountain[1]],
};
function garden(p) {
  for (const [i,[x,z]] of parkTrees.entries())
    p.tree(x-park.x,z-park.z,7+(i*17)%6,['cedar','plane','cypress','plane'][i%4]);
  // Use the existing path ring, not a second pavement over the footways.
  p.disc('limestone',0,0,-0.43,3.04,3.04,1.08,32);
  p.disc('petrol',0,0,0.64,2.83,2.83,0.07,32);
  p.ring('tile',0,0,0.73,3.06,3.06,0.42,32);
  p.ring('turquoise',0,0,0.719,2.59,2.59,0.08,32);
  p.lathe('tile',0,0,0.69,[[0.64,0],[0.35,0.43],[0.26,1.42],[0.95,1.71],[0.99,1.84]],16);
  p.disc('turquoise',0,0,2.49,0.93,0.93,0.035,24);
  for (let i=0;i<10;i++) {
    const t=i*tau/10;
    const at=k=>[Math.cos(t)*(0.94+k*1.34),2.52+1.3*k-3.13*k*k,Math.sin(t)*(0.94+k*1.34)];
    for (let k=0;k<7;k++) p.rod('frost',at(k/7),at((k+1)/7),0.022,0.033,4);
  }
  const x=pavilion[0]-park.x, z=pavilion[1]-park.z;
  const roof=p.base(x,z)+5;
  p.floor('pavement',x,z,11.4,11.4,0.078,3.8);
  for (const s of [-1,1]) {
    for (const v of [-1,1]) {
      const a=x+s*4.9, b=z+v*4.9, base=p.base(a,b);
      p.box('iron',a,base,b,0.42,roof-base,0.42);
      p.box('limestone',a,base-0.2,b,0.67,1.12,0.67);
      p.box('pearl',a,base+0.92,b,0.59,0.13,0.56);
    }
    p.box('timber',x,roof-0.26,z+s*4.94,11.34,0.32,0.43);
  }
  for (let j=-7;j<=7;j++) p.box('timber',x+j*0.74,roof,z,0.25,0.36,11.57);
  p.plaque('park',x,roof-1.4,z+5.25,5.25,1.19);
  p.floor('lampPool',x,z,11,11,0.1);
}

function spray(parent,material) {
  const p=new Studio(park);
  for (let i=0;i<7;i++) {
    const a=tau*i/7;
    const at=t=>[(0.18+0.6*t)*Math.sin(a),2.53+4.4*t*(1-t),(0.18+0.6*t)*Math.cos(a)];
    for (let j=0;j<9;j++) p.rod('turquoise',at(j/9),at((j+1)/9),0.025,0.037,4);
  }
  return p.finish(parent,material);
}

// Distant skylines, ground-floor exhibits and park are streamed separately.
// No per-frame traversal, terrain lookup or material creation on a revisit.
export function build(game) {
  const {scene}=game;
  const parcels=buildings.map(b=>({ b }));
  let material, grove, jets;
  return (x,z,timeMs)=>{
    for (const item of parcels) {
      const {b}=item;
      const dx=x-b.x,dz=z-b.z,r2=dx*dx+dz*dz;
      const visible=r2<(b.h>35 ? 435 : 325)**2;
      if (visible && !item.shell) {
        material ??= palette();
        const p=new Studio(b);
        skyline(p);
        portal(p);
        item.shell=p.finish(scene,material);
      }
      if (item.shell) item.shell.visible=visible;
      const near=r2<(126+Math.max(b.w,b.d))**2;
      if (near && !item.shops) {
        const p=new Studio(b);
        forecourt(p);
        if (b.use!=='tower') interior(p);
        item.shops=p.finish(scene,material);
      }
      if (item.shops) item.shops.visible=near;
    }
    const distance=Math.hypot(x-park.x,z-park.z);
    if (distance<284 && !grove) {
      material ??= palette();
      const p=new Studio(park);
      garden(p);
      grove=p.finish(scene,material);
      jets=spray(scene,material);
    }
    material?.light(scene.userData.sky ?? 'day');
    if (!grove) return false;
    grove.visible=distance<284;
    jets.visible=distance<78;
    if (jets.visible) jets.rotation.y=timeMs*0.00065;
    return jets.visible;
  };
}
