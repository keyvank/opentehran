import { beam } from '../architecture.js';
import { height } from '../terrain.js';
import { frame, gates, yurts, shelterPost } from './jamshidieh-layout.js';
import { at, on, green, brass, timber, stone } from './jamshidieh-craft.js';

const { cos, sin, PI } = Math;
const red=0x9e412b, pine=0xbd885a, dark=0x452a24, pale=0xead8b8;

export function gateway(b,i) {
  const [x,z,angle]=gates[i], pt=frame(x,z,angle), crown=height(x,z)+3.99;
  for (const s of [-1,1]) {
    const pier=pt(2.94*s,0), base=height(...pier);
    b.box('jamFlag',pier[0],base-0.39,pier[1],0.84,crown-base+0.65,0.84);
    b.box(0x9d8b73,pier[0],crown+0.24,pier[1],1.04,0.14,1.04);
    b.ball('light',pier[0],crown+0.62,pier[1],0.23,0.29,0.23,7);
    const a=pt(s*3.23,0),c=pt(s*7.9,0);
    for (const h of [0.34,1.96]) beam(b,green,on(a,h),on(c,h),0.127);
    for (let j=0;j<20;j++) {
      const pos=pt(s*(3.28+j*0.24),0);
      b.box(green,pos[0],height(...pos)+0.01,pos[1],0.052,2.13,0.052);
    }
    b.flowers(...pt(s*5.36,0.67),0.9,0.68,25);
    b.soil.tree(...pt(s*8.6,-0.5),9.2,'cypress');
    b.soil.floor('lampPool',...pier,10,10,0.19);
  }
  beam(b,timber,at(pt(-3.74,0),crown),at(pt(3.74,0),crown),0.5,0.31);
  b.label('park',...pt(0,0.31),angle,4.59,crown,false);
  b.label(['south','east','west','north'][i],...pt(-4.81,0.11),angle,2.54,
    height(...pt(-4.81,0))+1.37,false);
  b.label(i===2 ? 'turnWest' : 'park',...pt(0,-0.31),angle+PI,4.6,crown,false);
  if(i) return;
  // Green timber keeper's booth with a low red hipped roof.
  const [a,c]=pt(6,-3.4), y=height(a,c);
  b.box(0x275238,a,y-0.51,c,3.35,3.32,2.96);
  b.box('glass',a,y+0.95,c,3.39,1.24,3.02);
  b.box(green,a,y+2.17,c,3.48,0.13,3.13);
  for (const s of [-1,1]) for (const u of [-1.67,-0.63,0.63,1.67])
    b.box(timber,a+u,y+0.86,c+s*1.52,0.09,1.39,0.09);
  b.lathe(red,a,c,y+2.73,[[3.02,0],[0.2,0.84],[0,0.92]],8);
}

export function theatre(b) {
  const x=5929,z=-14082,y=height(x,z);
  // Low curved benches follow the hillside, interrupted by a through-aisle
  // and a second pair of radial aisles. No raised floor under the spectator.
  for (let i=0;i<8;i++) {
    const r=5.4+i*1.53;
    for (const s of [-1,1]) for (let j=0;j<12;j++) {
      if (j===6 || j===7 && i<4) continue;
      const pt=(a,d) => [x+s*(r+d)*sin(a*0.079+0.92/r),z-(r+d)*cos(a*0.079+0.92/r)];
      const a=pt(j,0), c=pt(j+0.93,0);
      const h=on(a,0.49), k=on(c,0.49);
      beam(b,stone[i%5],on(a,0.22),on(c,0.22),0.51,0.59);
      beam(b,i%2 ? pine : timber,h,k,0.59,0.102);
      if (j===0 && i%2===0) b.box('light',a[0],h[1]-0.13,a[1]+0.255,0.13,0.08,0.029);
    }
  }
  b.soil.floor('jamFlag',x,z-1.6,15,4.6,0.13,3.4);
  b.box('jamFlag',x,y-0.67,z+0.45,16,2.09,1.1);
  for (let k=-3;k<=3;k++) {
    const u=x+k*2.15;
    b.box(timber,u,y+1.24,z+0.26,0.26,2.96,0.24);
    if (k===3) continue;
    const q=(i,r)=>[u+1.07+r*cos(i*PI/10),y+2.72+r*sin(i*PI/10),z+0.27];
    for(let i=0;i<10;i++) beam(b,pine,q(i,1.08),q(i+1,1.08),0.22,0.21);
    b.wall('jamKilim',[u+0.18,z+0.49],[u+1.95,z+0.49],y+1.27,1.49);
  }
  for (let i=-8;i<=8;i++) {
    const u=x+i*0.93;
    b.box(pine,u,y+4.18,z,0.131,0.22,3.56);
    if (i%2===0) b.box('light',u,y+4.08,z-1.3,0.34,0.12,0.31);
  }
  for (const s of [-1,1]) {
    b.box(timber,x,y+3.99,z+s*0.92,16,0.26,0.21);
    b.box('jamFlag',x+s*7.35,y-0.48,z,1.41,4.85,1.49);
    b.soil.tree(x+s*9.5,z,12.5,'cypress');
    b.lamp(x+s*10,z-3.1,4.8);
    b.flowers(x+s*8.15,z-1.78,1.09,1.1,31);
  }
  b.label('amph',x,z-1.74,PI,5.22,y+3.49,false);
}

// Carpeted takht and bolster. The legs, not the seat, take up the grade.
function takht(b,x,z) {
  const y=height(x,z)+0.66;
  b.box(timber,x,y-0.17,z,2.49,0.16,1.51);
  b.floor('jamKilim',x,z,2.41,1.46,y+0.009);
  for (const s of [-1,1]) {
    for (const v of [-0.64,0.64]) {
      const u=x+s*1.13, base=height(u,z+v);
      b.box(dark,u,base-0.09,z+v,0.12,y-base+0.46,0.12);
    }
    b.box(timber,x+s*1.12,y+0.34,z,0.108,0.091,1.46);
    b.ball(red,x+s*0.94,y+0.17,z,0.16,0.154,0.64,7);
  }
  b.box(pine,x,y+0.09,z-0.66,2.27,0.36,0.1);
  b.box('jamKilim',x,y+0.04,z-0.51,1.61,0.39,0.16);
  b.lathe(brass,x,z+0.17,y,[[0.276,0],[0.29,0.034],[0,0.031]],10);
  for (const s of [-1,1]) b.lathe('light',x+s*0.11,z+0.19,y,
    [[0.032,0.04],[0.043,0.08],[0.039,0.117],[0.048,0.146]],6);
}

// On the small circular mapped building by the lower walk. No central pier:
// you can walk between the two daybeds and continue uphill to the fountain.
export function picnic(b) {
  const x=5924,z=-13947, y=height(x,z), top=y+3.46;
  for(let i=0;i<8;i++) {
    const p=shelterPost(i), next=shelterPost(i+1);
    const q=(pt,r,h)=>[x+(pt[0]-x)*r,top+h,z+(pt[1]-z)*r];
    b.rod(green,on(p,-0.1),at(p,top),0.129,0.091);
    beam(b,timber,at(p,top),at(next,top),0.21,0.24);
    beam(b,timber,q(p,1,-0.76),q(next,1,-0.06),0.081);
    b.quad(i%2 ? red : 0x873222,q(p,1.26,0),q(next,1.26,0),q(next,0.22,1.68),q(p,0.22,1.68));
    beam(b,dark,q(p,1.26,0.02),q(p,0.22,1.7),0.089);
    beam(b,pine,q(p,1.26,0),q(next,1.26,0),0.092,0.12);
    b.quad(red,q(p,0.22,1.68),q(next,0.22,1.68),[x,top+2.03,z],[x,top+2.03,z]);
    if (i%2===0) b.rail(p,next,0.75);
  }
  b.lathe(brass,x,z,top+1.94,[[0.17,0],[0.12,0.17],[0,0.53]],8);
  b.rod(dark,[x,top-0.18,z],[x,top+1.96,z],0.032);
  b.ball('light',x,top-0.24,z,0.19,0.31,0.19,8);
  b.label('picnic',x,z+4.62,0,3.39,top-0.18,false);
  for (const side of [-1,1]) {
    const a=x+side*2.42;
    for (const v of [-1.23,1.23]) {
      const base=height(a,z+v);
      b.box(timber,a,base-0.08,z+v,1.05,y+0.68-base,0.18);
    }
    b.box(pine,a,y+0.58,z,1.14,0.11,2.77);
    b.floor('jamKilim',a,z,1.1,2.72,y+0.699);
    b.ball(red,a+side*0.36,y+0.85,z,0.16,0.18,1.35,7);
    b.flowers(x+side*4.29,z+2.68,1.19,0.93,34);
    b.soil.tree(x+side*6.86,z+0.5,10.6,'plane');
  }
  b.soil.floor('shadow',x,z,12,12,0.163);
  b.soil.floor('lampPool',x,z,9,9,0.189);
}

function samovar(b,x,y,z) {
  b.lathe(brass,x,z,y,[[0.28,0],[0.27,0.1],[0.16,0.21],[0.17,0.38],
    [0.32,0.48],[0.38,0.73],[0.32,0.88],[0.38,0.92],[0.16,1],[0.16,1.14]],14);
  b.lathe('faience',x,z,y+1.12,[[0.11,0],[0.17,0.14],[0.15,0.29],[0,0.33]],9);
  for (const s of [-1,1]) b.rod(dark,[x+s*0.29,y+0.78,z],[x+s*0.58,y+0.78,z],0.061);
  b.rod(brass,[x,y+0.52,z+0.19],[x,y+0.54,z+0.63],0.055);
  b.rod(brass,[x,y+0.45,z+0.61],[x,y+0.72,z+0.61],0.036);
  b.rod(pale,[x,y+1.24,z],[x-0.29,y+1.42,z],0.056,0.027);
}

// The eaves project over an open, walkable porch. Each house has an opaque
// service block uphill; all the seat groups are out on the downhill side.
export function pavilion(b, gallery) {
  const [x,z,w,d]=gallery ? [5815,-14055.5,6.6,5.93] : [5831.8,-14078.8,7.15,2.72];
  const front=z+d, y=height(x,front), top=y+(gallery ? 5.19 : 4.1);
  const roof=gallery ? green : red;
  b.box('jamFlag',x,y-1.48,z,2*w,top-y+1.42,2*d);
  b.box(timber,x,top-0.42,z+1.8,2*w+0.48,0.45,2*d+3.94);
  for (const s of [-1,1]) {
    const a=z+1.66, v=a+s*(d+2.26);
    b.quad(roof,[x-w-0.62,top,v],[x+w+0.62,top,v],[x+w+0.62,top+1.57,a],[x-w-0.62,top+1.57,a]);
    b.quad(pine,[x+s*w,top,z-d],[x+s*w,top,front+3.8],[x+s*w,top+1.57,a],[x+s*w,top+1.57,a]);
    for(let i=-9;i<=9;i++) {
      const u=x+(w+0.51)*i/9;
      beam(b,dark,[u,top+0.034,v],[u,top+1.61,a],0.054);
    }
  }
  for (let i=-3;i<=3;i++) {
    const u=x+i*w/3.5;
    const base=height(u,front+3.1);
    if (i) b.box(timber,u,base-0.14,front+3.1,0.21,top-base+0.14,0.19);
    b.box(dark,u,y+0.65,front,1.75,2.31,0.26);
    b.box('glass',u,y+0.79,front+0.13,1.6,2.04,0.066);
    for (const k of [-1,0,1]) b.box(pine,u+k*0.51,y+0.79,front+0.19,0.049,2.1,0.041);
    b.rod(dark,[u,top-0.2,front+2.47],[u,top-0.73,front+2.47],0.015,0.015,4);
    b.lathe('light',u,front+2.47,top-1.12,[[0,0],[0.17,0.1],[0.108,0.37],[0,0.41]],6);
  }
  b.label(gallery ? 'art' : 'coffee',x,front+3.9,0,5.21,top-0.34,false);
  b.soil.floor('jamFlag',x,front+2.2,2*w,4.88,0.14,3);
  b.soil.floor('lampPool',x,front+1.86,14,9,0.199);
  if (gallery) {
    // Three original mountain studies, assembled from inset coloured facets.
    for (let i=-1;i<=1;i++) {
      const u=x+i*3.87;
      b.box(brass,u,y+0.8,front+0.38,2.85,1.97,0.18);
      b.box([0x8dbfd1,0x354968,0xf5a166][i+1],u,y+0.88,front+0.47,2.71,1.81,0.066);
      b.ball(0xffda73,u+0.47*i,y+2.24,front+0.53,0.24,0.24,0.025,8);
      const q=(a,h,v)=>[u+a,y+h,front+v];
      for (let k=0;k<3;k++) {
        const m=k*0.63-0.65,h=1.84+0.38*sin(k+i*4),v=0.56+k*0.028;
        b.quad([0x726583,0x465269,0x236363][k],q(-1.35,0.89,v),q(1.35,0.89,v),
          q(m,h,v),q(m,h,v));
        b.quad(pale,q(m-0.14,h-0.19,v+0.01),q(m,h-0.12,v+0.01),q(m+0.12,h-0.16,v+0.01),q(m,h,v+0.01));
      }
    }
    for (const s of [-1,1]) for(let i=0;i<3;i++) {
      const u=x+s*(4.4+i*0.63),v=front+2.18;
      b.lathe(i%2 ? red : 'faience',u,v,height(u,v)+0.12,
        [[0.16,0],[0.26,0.37],[0.23,0.52],[0.115,0.64],[0.146,0.78+i*0.11]],10);
    }
  } else {
    for (const u of [-4.94,-1.89,4.97]) takht(b,x+u,front+1.78);
    const u=x+2.18;
    b.box(timber,u,y-0.61,front+1.16,2.61,1.27,0.78);
    b.box(pine,u,y+0.66,front+1.16,2.78,0.14,0.82);
    b.label('rush',u,front+1.63,0,2.21,y+0.19,false);
    samovar(b,u,y+0.81,front+1.19);
  }
}

export function restaurant(b) {
  for (const [x,z,r,open] of yurts) {
    const y=height(x,z), top=y+4.37;
    const p=(i,h,scale=1)=>[x+r*scale*cos(i*PI/8),h,z+r*scale*sin(i*PI/8)];
    for(let i=0;i<16;i++) {
      const q=(j,h,k=1)=>p(j,h,k);
      const base = j => {
        const [u,,v]=p(j,0);
        return height(u,v)-0.25;
      };
      const skin=(key,h,a,k,l)=>b.quad(key,q(i,h,k),q(i+1,h,k),q(i+1,a,l),q(i,a,l));
      // Seams, a woven red skirt and a raised smoke ring.
      skin(i%2 ? 0xdfc9a6 : pale,top,top+1.24,1.08,0.78);
      skin(0xe4cfad,top+1.24,top+2.02,0.78,0.23);
      skin('jamKilim',top-0.41,top+0.01,1.08,1.08);
      skin(red,top+2.02,top+2.55,0.23,0.23);
      skin(timber,top+2.54,top+2.72,0.27,0);
      for (const [h,a,k,l] of [[0,1.24,1.09,0.79],[1.24,2.03,0.79,0.23]])
        beam(b,brass,q(i,top+h,k),q(i,top+a,l),0.08);
      if(open && i>=2 && i<=4) continue;
      const h=Math.max(base(i),base(i+1))+1.42;
      const wood=(key,a,t)=>skin(key,a,t,1,1);
      b.quad('jamFlag',q(i,base(i)),q(i+1,base(i+1)),q(i+1,h),q(i,h));
      wood('glass',h,top-0.72);
      wood(timber,top-0.72,top);
      skin('jamKilim',h-0.37,h,1.015,1.015);
      for (const j of [i,i+1]) b.rod(timber,q(j,base(j)),q(j,top),0.081,0.076,5);
      for(const s of [-1,1]) {
        const u=s>0 ? i : i+1;
        beam(b,pine,q(u,h,1.01),q(u+s,top-0.65,1.01),0.081);
      }
    }
    if (open) {
      b.label('yurt',x+2.26,z+5.25,-0.41,4.25,top-0.57,false);
      for(const s of [-1,1]) {
        takht(b,x+s*2.78,z-0.92);
        b.lathe('light',x+s*2.5,z-0.6,y+3.41,[[0.06,0],[0.31,0.36],[0.12,0.58]],7);
        b.rod(dark,[x+s*2.5,y+3.91,z-0.6],[x+s*2.5,top+1.76,z-0.6],0.029);
      }
      b.box(dark,x,y+0.75,z-3.36,2.58,1.42,0.74);
      samovar(b,x,y+2.18,z-3.31);
      b.soil.floor('lampPool',x,z,13,13,0.2);
    }
    b.soil.floor('shadow',x,z,r*3.1,r*2.9,0.178);
  }
  for(const u of [5490,5494,5498]) takht(b,u,-14292);
  b.rail([5486,-14290],[5499,-14290]);
  b.label('tent',5520,-14288,-1.04,3,height(5520,-14288)+1.55);
}
