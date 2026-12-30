import { beam, display } from '../architecture.js';
import { polygon } from '../scenery.js';
import { bazaar, green, arc, radius, depth, foodTables } from './gharb-plan.js';
import { both } from './gharb-kit.js';

const { cos,sin,PI } = Math;
const stores = ['dress','gold','gifts','time','shoes','books','tea','coffee'];

// Keep the window sheet behind the joinery. The sign and the inventory
// have separate atlases, so shop names stay legible in a long arcade.
function row(b,p,q,y,seed,number,depth=0.25) {
  b.front(p,q,w=>{
    const bay=w/number;
    b.wall('slate',[-w/2,0],[w/2,0],y-2,7);
    for(let i=0;i<number;i++) {
      const x=-w/2+bay*(i+0.5), k=(i+seed)%stores.length;
      display(b,[x-bay/2,0.06],[x+bay/2,0.06],y+0.24,2.8,(i*5+seed)%16);
      b.box('bronze',x-bay/2,y-0.8,depth/2,0.17,5.6,depth+0.12);
      b.box('gold',x+bay*0.22,y+0.11,0.13,0.057,3.05,0.09);
      b.box('light',x,y+3.03,0.17,bay-0.14,0.07,0.1);
      b.sign(stores[k],x,y+3.66,0.21,Math.min(4.1,bay*0.81),0.94);
    }
    b.box('cream',0,y+4.32,0.13,w,0.35,0.56);
  });
}

function guitar(b,x,y,key) {
  // Sound box silhouette, waist, upper bout and neck. In the shop frame
  // the top of the instrument faces the aisle (+Z).
  const edge=[[-0.22,0.08],[-0.17,0.19],[-0.07,0.21],[0.06,0.127],[0.19,0.159],
    [0.26,0.126],[0.31,0.045]];
  for(const s of both) for(let j=1;j<edge.length;j++) {
    const [a,u]=edge[j-1], [c,v]=edge[j];
    b.quad(key,[x,y+a,0.22],[x+s*u,y+a,0.22],[x+s*v,y+c,0.22],[x,y+c,0.22]);
    b.quad('mahogany',[x+s*u,y+a,0.08],[x+s*u,y+a,0.22],
      [x+s*v,y+c,0.22],[x+s*v,y+c,0.08]);
  }
  b.box('ebony',x,y+0.17,0.218,0.072,0.55,0.055);
  b.box('wood',x,y+0.72,0.205,0.106,0.139,0.065);
  b.ball('ebony',x,y+0.052,0.225,0.068,0.068,0.008,8);
  b.box('mahogany',x,y-0.093,0.224,0.135,0.028,0.03);
  for(const s of both) {
    b.wall('silver',[x+s*0.015-0.002,0.249],[x+s*0.015+0.002,0.249],y-0.09,0.88);
    for(let i=0;i<3;i++) b.box('gold',x+s*0.063,y+0.738+i*0.042,0.21,0.032,0.02,0.022);
  }
}
function music(b,g) {
  b.at(-12.86,21.5,PI/2,()=>{
    b.box('mahogany',0,-0.5,-0.13,10.6,6.1,0.25);
    for(const s of both) {
      b.box('wood',s*5.15,-0.5,4.24,0.16,6.1,8.75);
      for (let j=0;j<4;j++) b.box('bronze',s*5.02,1.3,1.08+2*j,0.17,3.91,0.31);
    }
    b.box('slate',0,4.71,4.3,10.4,0.4,8.8);
    b.floor('slate',0,4.3,10.4,8.8,4.71);
    for(let j=0;j<4;j++) {
      const z=1.1+j*2;
      b.box('gold',0,4.56,z,10.2,0.15,0.14);
      b.floor('light',0,z,9.7,0.1,4.55);
    }
    for(let j=0;j<12;j++) {
      const u=(j-5.5)*0.81;
      b.box('bronze',u,1,0.02,0.65,3.3,0.09);
      guitar(b,u,2.86,['wood','red','cream','saffron'][j%4]);
    }
    b.sign('music',0,4.26,8.8,6.2,1.4);
    b.sign('music',0,4.25,0.23,3.5,0.81);
  });
  // A full-size upright piano on the raised display rug.
  g.at(-10.9,21.5,PI/2,()=>{
    g.floor('faience',0,0,4.1,1.68,0.189);
    g.box('ebony',0,0.2,-0.28,2.55,1.35,0.53);
    g.box('mahogany',0,0.96,0,2.62,0.16,0.8);
    for(let j=0;j<36;j++) {
      const x=(j-17.5)*0.069;
      g.box('cream',x,1.12,0.21,0.066,0.044,0.39);
      if(![2,6].includes(j%7)) g.box('ebony',x+0.033,1.163,0.145,0.038,0.04,0.23);
    }
    g.box('gold',0,1.42,0.01,0.46,0.044,0.035);
  });
}

function curtain(b,w,i) {
  const n=Math.max(2,Math.round(w/2.1));
  // Green mirror wall, faint individual panels and two dark clerestories.
  for(let j=0;j<n;j++) {
    const x=-w/2+w*j/n;
    b.wall(['emerald','aqua','emerald','deep','emerald'][(j+3*i)%5],[x,0],[x+w/n,0],5.14,24.8);
    b.wall('teal',[x,0.024],[x+0.048,0.024],5.14,24.8);
  }
  for(let y=6.9;y<30;y+=2.06) b.wall('teal',[-w/2,0.031],[w/2,0.031],y,0.047);
  for(const s of both) {
    b.wall('smoke',[s*0.03*w,0.04],[s*0.45*w,0.04],26.3,2.1);
    b.box('cyan',s*0.24*w,26.26,0.05,0.42*w,0.066,0.09);
  }
  b.box('bronze',0,29.9,0,w+0.07,0.3,0.54);
  b.box('amber',0,5.24,0.08,w,0.11,0.16);
  b.box('teal',0,4.5,-0.1,w,0.72,0.61);
}
export function miladNoor(b,g) {
  polygon(b,'slate',green,30,1);
  polygon(g,'porcelain',green,0.148,3);
  for(let i=0;i<green.length;i++) {
    const p=green[i],q=green[(i+1)%green.length];
    b.front(q,p,w=>{
      curtain(b,w,i);
      if (i===2 || i===7) b.wall('title',[-Math.min(w*0.48,15),0.16],
        [Math.min(w*0.48,15),0.16],8.3,17.4);
      if (i===2) {
        b.sign('noor',0.75,5.78,1.85,12.7,2.42);
        for(const s of both) {
          b.box('smoke',0.75+s*5.9,-1.7,-0.12,4.74,6.34,0.21);
          b.post(0.75+s*3.86,-0.07,-1.5,6.2,0.33,'gold');
          b.box('light',0.75+s*3.54,-0.3,0.05,0.07,4.7,0.12);
        }
        b.floor('teal',0,1.1,w,2.9,4.54);
      } else if (w>10) row(b,[-w/2,0],[w/2,0],-0.06,i,Math.round(w/6.1));
      else b.wall('smoke',[-w/2,0],[w/2,0],-2,6.5);
    });
  }
  for(const [x,z] of [[-29,-4.5],[-5.5,0],[16,3.9]]) {
    b.lathe('deep',x,z,-1.7,[[2.15,0],[2.15,29.5],[1.9,30.5]],16);
    for(let j=0;j<7;j++) b.disc(j===6?'amber':'gold',x,z,4.9+j*4,2.26,2.26,0.105,16);
  }
  // Roof machinery and tensile parasol over the food court.
  b.box('silver',9,30,26,34,2,20);
  for(const x of [-7,2,11,20]) {
    b.box('grey',x,32,31,5,1.8,4);
    b.disc('iron',x,31,33.78,1.65,1.65,0.22,12);
  }
  for(const s of both) {
    const p=[6,36,17], q=[7,36,31];
    b.quad('tile',[6+19*s,34,13],p,q,[6+19*s,34,33]);
    for(const z of [13,33]) b.rod('steel',[6+19*s,30,z],[6+19*s,34,z],0.11);
  }
  // Tall ground-floor passage and west music room.
  b.floor('cream',2.5,14.4,14.2,31,9.22);
  b.floor('ice',2.5,15,6,25,9.17);
  for(let j=0;j<10;j++) b.box('gold',2.5,9.04,2+j*2.7,6.3,0.13,0.14);
  for(const s of both) {
    const x=2.5+s*7;
    b.wall('cream',[x,0],[x,29.5],4.24,5.1);
    b.box('amber',x-s*0.47,5.2,14.6,0.08,0.095,29.3);
    for(let j=0;j<9;j++) b.box('smoke',x-s*0.055,5.7,1.6+j*3.23,0.14,2.95,2.9);
    g.floor('pavers',x-s*0.45,14.6,0.74,29,0.179,3);
  }
  row(b,[-4.5,16.35],[-4.5,0],0.4,2,3);
  row(b,[9.5,0],[9.5,29.5],0.07,4,5);
  row(b,[-4.5,29.5],[-4.5,26.65],0.55,0,1);
  row(b,[9.5,29.5],[-4.5,29.5],0.4,5,3);
  b.wall('teal',[-4.5,29.5],[9.5,29.5],4.6,4.7);
  b.sign('noor',2.5,6.87,29.41,7.1,1.8,true);
  b.wall('slate',[-4.5,-0.4],[9.5,-0.4],4.55,4.9);
  b.sign('exit',2.5,5.48,-0.3,3);
  for(const z of [6,14,22]) {
    b.rod('gold',[2.5,6.7,z],[2.5,9.2,z],0.065);
    for(let j=0;j<3;j++) b.lathe(j===1?'light':'gold',2.5,z,6+j*0.32,
      [[0.56+j*0.44,0],[0.83+j*0.44,0.18],[0.74+j*0.44,0.26]],16);
    g.floor('lampPool',2.5,z,11,10,0.217);
  }
  music(b,g);
  for(const [x,z] of [[-13,-10],[17,-4]]) {
    g.disc('cream',x,z,0,2,2,0.5,16);
    g.flowerBed(x,z,1.9,1.9,'rose');
    g.tree(x,z,6.3,'cypress',0.48);
  }
  g.floor('lanePaving',2,-6.4,21,11.8,0.158,3);
  for(const s of both) g.lantern(2.5+7.5*s,-9.6);
}

// The open corner of the brick L has two storeys of arcades, cylindrical
// bookends, and an octagonal lantern over the intersection of the galleries.
function brickFront(b,w,seed) {
  const n=Math.round(w/6.3), r=w/n/2;
  for(let j=0;j<n;j++) {
    const x=-w/2+r*(2*j+1);
    for(const y of [0,5.6]) {
      const base=y?y:-1.9;
      b.wall('smoke',[x-r,-0.46],[x+r,-0.46],base,y+4.68-base);
      if (!y) {
        display(b,[x-r+0.18,-0.39],[x+r-0.18,-0.39],0.35,3.25,(seed+j*3)%16);
        b.sign(stores[(seed+j)%8],x,3.76,-0.31,3.6,0.79);
      }
      b.box('sand',x-r,base,0,0.59,y+4.9-base,1.12);
      b.box('cream',x-r,y+3.45,0.27,0.94,0.22,0.85);
      const p=a=>[x+(r-0.29)*cos(a),y+3.6+0.99*sin(a),0.44];
      for(let k=0;k<8;k++) {
        const a=p(k*PI/8), c=p((k+1)*PI/8);
        b.quad('bond',a,c,[c[0],y+5.61,0.44],[a[0],y+5.61,0.44],0.5,0.84);
        b.quad('sand',a,c,[c[0],c[1],-0.48],[a[0],a[1],-0.48]);
      }
    }
    b.box('slate',x,5.75,0.47,2*r,0.77,0.17);
    b.box('gold',x,6.54,0.46,2*r,0.09,0.17);
    for(const s of both) b.box('dusk',x+s*r/2,12.1,0.12,r-0.26,1.6,0.19);
    if(j%2) {
      b.quad(seed?'pine':'mahogany',[x-r+0.32,3.44,2],[x+r-0.32,3.44,2],
        [x+r-0.32,4.02,0],[x-r+0.32,4.02,0]);
      b.box('cream',x,3.21,2,2*r-0.64,0.24,0.06);
    }
  }
  for(const y of [5.36,10.64,14.7]) b.box('cream',0,y,0.24,w,0.27,0.86);
}
function lanternRoof(b,x,z,r,h) {
  const p=(j,d,y)=>[x+d*cos(j*PI/8),y,z+d*sin(j*PI/8)];
  for(let j=0;j<16;j++) {
    const a=p(j,r,15.2), c=p(j+1,r,15.2), v=p(j,r*0.36,15+h);
    b.quad(j%3?'emerald':'aqua',a,c,p(j+1,r*0.36,15+h),v);
    beam(b,'gold',a,v,0.12);
  }
  b.lathe('deep',x,z,15+h,[[r*0.36,0],[r*0.36,1.3],[0,2.13]],16);
  b.disc('light',x,z,15+h+0.13,r*0.37,r*0.37,0.22,16);
}
export function golestanMall(b,g) {
  polygon(g,'lanePaving',bazaar,0.16,3);
  polygon(b,'sand',bazaar,15.1,1);
  for(let i=0;i<bazaar.length;i++) {
    const p=bazaar[i], q=bazaar[(i+1)%bazaar.length];
    b.front(q,p,w=>{
      const gate=i===17, end=i===15||i===20;
      b.wall('bond',[-w/2,0],[w/2,0],5.7,9.47,w/2.4,4);
      if(gate) {
        b.sign('gol',0,8.1,0.38,14.3,3.56);
        b.box('gold',0,5.42,0.15,w,0.33,1.55);
        b.floor('light',0,0.35,w*0.9,0.81,5.405);
      } else if(i===16||i===19) brickFront(b,w,i===16?4:0);
      else {
        if(end) {
          const center=i===15?-1.6:0.375;
          for(const s of both) {
            const edge=center+s*6;
            b.wall('bond',[edge,0],[s*w/2,0],-2,7.7,4,3);
          }
          b.sign('gol',center,7.76,0.31,9.6,2.51);
        } else b.wall('bond',[-w/2,0],[w/2,0],-2.6,8.31,w/2.4,3.5);
        for(let x=2.1-w/2;x<w/2-1.6;x+=4.2) {
          for(const y of [7.6,12.2]) b.box('smoke',x,y,0.07,3.38,1.37,0.15);
          if(!end) b.box('teal',x,2.1,0.04,3.51,2.55,0.16);
        }
      }
      b.box('cream',0,14.85,0.05,w,0.43,0.51);
    });
  }
  for(const [x,z] of [[-3.45,10],[10,-3.45]]) {
    b.disc('sand',x,z,-1.7,1.47,1.47,17.13,20);
    b.disc('bronze',x,z,15.43,1.68,1.68,0.29,20);
    for(let j=0;j<5;j++) b.disc(j===1?'light':'cream',x,z,1.2+3.31*j,1.53,1.53,0.14,16);
  }
  // Diagonal throat of the entrance. Leave a continuous, vehicle-free
  // passage to both ends of the L.
  row(b,[-2.5,8.5],[-12,-1],0.05,1,2);
  row(b,[-1,-12],[8.5,-2.5],0.05,3,2);
  for(const [p,q,y,n] of [
    [[-24,47.5],[-24,-24],0,11], [[-24,-24],[47,-24],1.6,11],
    [[-12,-1],[-12,47.5],-0.18,7], [[47,-12],[-1,-12],1.34,7],
  ]) {
    row(b,p,q,y,n,n);
    b.wall('sand',p,q,y+4.67,10.68-y);
  }
  for(let k=0;k<2;k++) {
    b.at(-18,-18,k*PI/2,()=>{
      b.floor('aqua',0,33,10.7,62,11.2);
      b.floor('porcelain',0,32,12.2,67,10.93,2);
      for(const s of both) {
        b.box('gold',s*5.4,5.88,33,0.29,0.17,65);
        b.box('light',s*5.35,5.68,33,0.12,0.19,65);
        g.at(-18,-18,k*PI/2,()=>g.floor('pavers',s*5.5,32,0.64,65,0.179,2));
      }
      for(let j=0;j<7;j++) {
        const z=12.8+j*7.42;
        // A chain of hipped green rooflights over each arm.
        const apex=[0,18.3,z];
        for(const s of both) {
          b.quad('emerald',[-5,15.22,z+s*3.51],[5,15.22,z+s*3.51],apex,apex);
          b.quad('aqua',[s*5,15.22,z-3.51],[s*5,15.22,z+3.51],apex,apex);
          beam(b,'gold',[s*5.76,10.71,z],[0,9.1,z],0.19);
        }
        b.disc('light',0,z,8.9,0.67,0.67,0.16,10);
      }
    });
  }
  lanternRoof(b,-18,-18,11.5,6);
  b.lathe('gold',-18,-18,6.5,[[0.8,0],[3.6,2],[3.6,2.21],[0.6,2.9],[0.45,8.6]],16);
  for(let j=0;j<3;j++) b.lathe('light',-18,-18,6.65+j*0.64,
    [[1+j*0.92,0],[1.27+j*0.92,0.21]],16);
  // Preserve the little freestanding court building and its approach.
  g.floor('pavers',1.8,21,15,54,0.126,3);
  g.floor('pavers',23,4,46,15,0.128,3);
  g.disc('cream',3.7,20.5,0,1.82,1.82,0.41,16);
  g.flowerBed(3.7,20.5,1.76,1.76,'honey');
  g.tree(3.7,20.5,6.7,'cypress',0.42);
  g.lantern(2.7,12.5);
  g.bench(4.2,26,PI/2);
  g.bench(4.2,30,PI/2);
  g.box('pine',40.3,3.1,2.6,7,0.17,5.1);
  for(const s of both) {
    g.post(40.3+2.9*s,4.7,0,3.2,0.13,'gold');
    g.bench(40.3+1.6*s,3.4,0);
  }
}

const polar=(t,r)=>[r*cos(t),r*sin(t)];
// A radial shell rather than a hemisphere: the surveyed Platin lot has
// a missing eastern sector, a shorter south arm and a projecting terrace.
export function platinCenter(b,g) {
  const start=arc[0][0], step=(arc.at(-1)[0]-start)/32;
  const panel=(a,r,y)=>[r*cos(a),y,r*sin(a)];
  for(let i=0;i<32;i++) {
    const a=start+i*step, t=a+step, r=radius(a), s=radius(t);
    const p=polar(a,r-depth(a)),q=polar(t,s-depth(t));
    b.wall('slate',p,q,-3,1.24);
    b.wall('slate',p,q,3.8,1.7);
    display(b,q,p,-1.76,5.56,i%16);
    b.trim('gold',p,q,3.92,0.44);
    b.trim('light',p,q,3.64,0.23,0.12);
    const [x,z]=polar(a,r-1.15);
    b.post(x,z,-2.6,7.87,0.25,'steel');
    b.quad('iron',panel(a,r,5),panel(t,s,5),panel(t,s-depth(t)-1,5),panel(a,r-depth(a)-1,5));
    b.trim('silver',polar(a,r),polar(t,s),5.24,0.64,0.78);
    b.trim('whiteLamp',polar(a,r+0.36),polar(t,s+0.36),5,0.1,0.11);
    b.wall('slate',polar(a,20.4),polar(t,20.4),-3,27);
    b.quad('grey',panel(a,20.4,24),panel(t,20.4,24),panel(t,29,24),panel(a,29,24));
    g.quad('porcelain',panel(a,r-depth(a)-1,0.151),panel(t,s-depth(t)-1,0.151),
      panel(t,s+1,0.151),panel(a,r+1,0.151),2.6,2.6);
    const surface=(k,j,delta=0)=>{
      const u=a+step*k/3, h=j*PI/26, d=r+(s-r)*k/3;
      return panel(u,28+(d-28)*cos(h),5.4+18.6*sin(h)+delta);
    };
    for(let j=0;j<13;j++) {
      for(let k=0;k<3;k++) {
        const v=surface(k,j), w=surface(k+1,j);
        const id=(31*i+5*k+17*j+11*j*i)%13;
        b.quad(id<2?'ice':id<7?'lilac':'dusk',v,w,surface(k+1,j+1),surface(k,j+1));
        beam(b,'iron',v,w,0.076);
      }
      if(i%8===0) beam(b,'silver',surface(0,j,0.13),surface(0,j+1,0.13),1.32,0.63);
    }
    if(i===0||i===31) {
      const u=i?t:a, d=i?s:r;
      b.wall('silver',polar(u,20.4),polar(u,d-6.2),-3,8.4);
      for(let j=0;j<13;j++) b.quad('steel',surface(i?3:0,j),surface(i?3:0,j+1),
        panel(u,20.4,5.4+18.6*sin((j+1)*PI/26)),panel(u,20.4,5.4+18.6*sin(j*PI/26)));
    }
  }
  for(let j=0;j<3;j++) {
    b.box('silver',-30,23+j*2,-20,26-j*4,2.1,8);
    b.box('dusk',-30,23.35+j*2,-24.08,25-j*4,0.85,0.21);
  }
  for(const a of [3.1,4.14,4.75]) {
    const r=radius(a)+1.2;
    b.at(...polar(a,r),PI/2-a,()=>{
      b.sign('platin',0,6.81,0.23,15.8,3.2);
      for(const s of both) b.box('iron',6*s,4.9,-0.52,0.18,3.63,1.32);
    });
  }
  b.at(-47,24,0.27,()=>b.sign('garden',0,3.62,0.14,8.4,2));
  for(const [x,z] of foodTables) {
    g.disc('iron',x,z,0,0.14,0.14,0.9,8);
    g.disc('wood',x,z,0.91,0.77,0.77,0.09,12);
    for(const s of both) {
      g.box('mahogany',x+s,0.1,z,0.45,0.53,0.54);
      g.box('clay',x+s*1.17,0.5,z,0.11,0.56,0.56);
      g.disc('cream',x+s*0.35,z,1.01,0.18,0.18,0.03,8);
    }
    g.lathe('gold',x,z,1,[[0.08,0],[0.05,0.19],[0.08,0.29]],8);
    g.ball('rose',x,1.42,z,0.12,0.18,0.13,6);
  }
  g.floor('lanePaving',-40,-66,38,19,0.127,3);
  for(const x of [-55,-27]) {
    g.lantern(x,-68);
    g.flowerBed(x,-64,3.5,1.4,'rose');
    g.tree(x,-64,6,'cypress',0.36);
  }
}
