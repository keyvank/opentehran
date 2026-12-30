import { beam } from '../architecture.js';
import { tau } from '../plaza.js';
import { dining, leaves } from './foodhall-dining.js';

// Each balcony slab follows a square on the outside and a round opening
// on the inside. Sightlines from the lobby pass up through all three.
function gallery(b,y) {
  const radial=(t,r,h)=>[r*Math.cos(t),h,-22+r*Math.sin(t)];
  const edge=t=>12/Math.max(Math.abs(Math.cos(t)),Math.abs(Math.sin(t)));
  const n=40;
  for (let j=0;j<n;j++) {
    const t=j*tau/n, u=(j+1)*tau/n;
    for (const [k,r,low,high] of [
      ['wood',8.65,y-0.64,y],['milk',8.61,y-0.62,y-0.55],
      ['sand',8.6,y-0.06,y+0.07],['clear',8.68,y+0.06,y+1.12],['steel',8.65,y+1.12,y+1.18],
    ]) b.quad(k,radial(t,r,low),radial(u,r,low),radial(u,r,high),radial(t,r,high));
    for (const h of [y-0.64,y]) b.quad('cream',
      radial(t,8.65,h),radial(u,8.65,h),radial(u,edge(u),h),radial(t,edge(t),h));
    if (j%2===0) {
      const [x,,z]=radial(t,8.7,y);
      b.box('steel',x,y,z,0.051,1.14,0.051);
    }
  }
}

function escalator(b) {
  // The moving level of the game follows terrain; the escalator is a display.
  const start=b.base(-11,-12.7), dy=6.9-start;
  for (let i=0;i<24;i++) {
    const y=start+dy*i/24;
    b.box('granite',-11,y-0.45,-12.96-i*0.46,2.1,0.55,0.46);
    b.box('lemon',-11,y+0.102,-12.77-i*0.46,1.96,0.012,0.041);
  }
  for (const s of [-1,1]) {
    const x=-11+s*1.1;
    const p=(u,v)=>[x,start+v+dy*u,-12.7-11.04*u];
    b.quad('slate',p(0,-0.41),p(1,-0.41),p(1,0.15),p(0,0.15));
    b.quad('clear',p(0,0.15),p(1,0.15),p(1,1.18),p(0,1.18));
    beam(b,'ink',p(0,1.18),p(1,1.18),0.12);
    beam(b,'sky',p(0,0.28),p(1,0.28),0.046);
  }
}

function boutiques(b) {
  for (const s of [-1,1]) {
    const u=s*12.23;
    b.wall('slate',[u,-34],[u,-10],-0.4,19.36);
    for (let j=0;j<4;j++) {
      const z=-13-6*j;
      const p=(v,d=0)=>[u-d*s,z+v*s];
      b.wall('wood',p(-2.87,0.018),p(2.87,0.018),0,6.33);
      b.sign(['fashion','books','silk','jewel'][j],p(-2.43,0.12),p(2.43,0.12),5,0.98);
      for (let i=-1;i<=1;i++) {
        const key=j===2 ? 5 : (i+2+j)%5;
        b.sign(key,p(i*1.6-0.62,0.079),p(i*1.6+0.62,0.079),2.27,2.48);
      }
      b.wall('clear',p(-2.74,0.16),p(2.74,0.16),0.11,4.76);
      b.wall('honey',p(-2.81,0.19),p(2.81,0.19),4.84,0.081);
      for (const h of [7.03,11.02,15.04]) {
        b.wall('pane',p(-2.73,0.083),p(2.73,0.083),h,3.12);
        b.box('steel',s*12.07,h,z,0.12,3.14,0.11);
      }
    }
    for (const v of [-10.03,-33.95]) {
      b.box('sand',s*8.83,-0.49,v,6.87,19.53,0.2);
      b.box('wood',s*5.45,0.04,v,0.27,6.71,0.36);
      b.box('honey',s*5.29,1.68,v,0.058,4.2,0.36);
    }
    for (const z of [-14,-30]) {
      b.disc('pearl',s*8.4,z,-0.38,0.34,0.34,19.23,12);
      for (const y of [6.11,10.07,14.07]) b.disc('gold',s*8.4,z,y,0.4,0.4,0.15,10);
    }
    const x=s*5.8, y=b.base(x,-22);
    b.box('plum',x,y-0.09,-22,1.26,0.62,3.4);
    b.box('red',x+s*0.48,y+0.52,-22,0.29,0.53,3.4);
    for (const z of [-24.18,-19.82]) leaves(b,x,z,1.16);
    for (let i=0;i<4;i++) b.box('red',x-s*0.15,y+0.52,-23.28+i*0.85,0.9,0.14,0.8);
    b.floor('shadow',x,-22,3.2,6,0.132);
  }
  for (const z of [-10.11,-33.95]) b.box('cream',0,6.26,z,24.3,12.76,0.12);
  b.box('cocoa',0,5.19,-33.77,10.94,1.34,0.53);
  b.label('dine',0,5.21,-33.48,7.26,1.28);
  b.sign('exit',[2.7,-34.06],[-2.7,-34.06],5.26,1.11);
  b.sign('exit',[2.7,-10.23],[-2.7,-10.23],5.34,0.92);
  b.box('sky',0,5.11,-33.46,10.82,0.094,0.094);
  b.glow('sky',0,5.12,-33.36,13,1.78);
  for (let j=0;j<3;j++) {
    b.label(1+j,6.4*(j-1),7.37,-33.81,4.84,2.36);
    b.sign(j+1,[6.4*(j-1)+2.42,-10.24],[6.4*(j-1)-2.42,-10.24],7.37,2.36);
  }
}

function chandelier(b) {
  b.floor('cream',0,-22,24.47,24,18.75);
  b.disc('milk',0,-22,18.55,8.1,8.1,0.08,36);
  b.ring('brass',0,-22,18.48,8.3,8.3,0.29,40);
  // A helix of faceted glass drops picks up the colours of the façade.
  for (let i=0;i<22;i++) {
    const t=i*tau/12, r=1.8+i*0.082, y=4.8+i*0.41;
    const x=r*Math.cos(t), z=-22+r*Math.sin(t);
    b.rod('brass',[x,y,z],[x,18.56,z],0.018,0.018,4);
    const light=['neon','honey','sky','milk'][i%4];
    b.lathe(light,x,z,y,[[0,-0.48],[0.26,0.06],[0.18,0.32],[0,0.43]],6);
    b.disc('brass',x,z,y+0.029,0.264,0.264,0.046,6);
  }
  for (let i=0;i<3;i++) b.ring(i%2 ? 'line' : 'trim',0,-22,0.101,4.4+i*0.23,4.4+i*0.23,0.11,36);
  for (let i=0;i<16;i++) {
    const p=(t,r)=>[Math.cos(t)*r,0.1,-22+Math.sin(t)*r], t=i*tau/16;
    b.quad(i%2 ? 'trim' : 'line',p(t,1.05),p(t-0.17,2.13),p(t,4.16),p(t+0.17,2.13));
  }
  b.floor('lampPool',0,-22,21,21,0.158);
}

export function interior(b) {
  // Stop the marble at the two jambs. The trapezoid meets both the
  // orthogonal entry and the diagonal paving grid without doubled faces.
  b.quad('tiles',[-1,0.08,1],[6.36,0.08,-4.52],[5.4,0.08,-10],[-5.4,0.08,-10],3,3);
  b.floor('tiles',0,-32.5,24.5,45,0.08,5.2);
  for (const s of [-1,1]) {
    b.floor('trim',s*10.83,-22,0.11,24,0.102);
    b.floor('line',s*11.11,-22,0.27,24,0.1);
  }
  boutiques(b);
  for (const y of [6.9,10.9,14.9]) gallery(b,y);
  escalator(b);
  chandelier(b);
  dining(b);
}
