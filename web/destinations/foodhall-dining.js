import { beam } from '../architecture.js';
import { tau } from '../plaza.js';
import { tables } from './foodhall-plan.js';

export function leaves(b,x,z,h=1.5) {
  const y=b.base(x,z);
  b.lathe('peach',x,z,y-0.045,[[0.25,0],[0.44,0.56],[0.39,0.68],[0.31,0.7]],9);
  b.disc('cocoa',x,z,y+0.63,0.33,0.33,0.04,9);
  for (let i=0;i<13;i++) {
    const t=i*2.4, r=0.25+i%5*0.117;
    const p=(a,d,f)=>[x+r*a*Math.cos(t)-d*Math.sin(t),y+0.63+h*f,z+r*a*Math.sin(t)+d*Math.cos(t)];
    const top=1-r*0.71;
    for (const s of [-1,1]) b.quad((i+s)%3 ? 'leaf' : 'pine',
      p(0.01,0,0),p(0.56,s*0.135,top*0.82),p(1,0,top),p(0.61,0,top*0.91));
  }
  b.floor('shadow',x,z,2.4,2.4,0.113);
}

function plate(b,x,y,z,i) {
  b.disc('pearl',x,z,y,0.197,0.197,0.025,10);
  if (i===1) {
    for (let j=-1;j<=1;j++) b.box('cocoa',x+j*0.068,y+0.026,z,0.059,0.049,0.25);
    b.disc('coral',x+0.126,z+0.06,y+0.024,0.043,0.043,0.055,6);
  } else {
    b.disc(i===0 ? 'citrus' : 'toast',x,z,y+0.025,0.146,0.146,i ? 0.03 : 0.088,10);
    for (let j=0;j<5;j++) {
      const t=j*tau/5;
      b.disc(j%3 ? 'red' : 'pine',x+0.081*Math.cos(t),z+0.081*Math.sin(t),y+(i ? 0.055 : 0.113),
        0.024,0.024,0.009,5);
    }
  }
}

export function table(b,x,z,i,cafe=false) {
  const y=b.base(x,z), top=y+0.86;
  const chair=cafe ? 'wood' : i%2 ? 'lime' : 'slate';
  b.floor('shadow',x,z,3.8,2.73,0.122);
  b.box('ink',x,y-0.025,z,0.43,0.136,0.43);
  b.box('ink',x,y+0.08,z,0.12,0.74,0.12);
  b.box(cafe ? 'sand' : 'pearl',x,top-0.077,z,1.22,0.077,0.86);
  for (const s of [-1,1]) {
    const u=x+s*0.93, h=b.base(u,z);
    for (const j of [-1,1])
      b.box('ink',u,h-0.02,z+j*0.21,0.38,0.48,0.043);
    b.box(chair,u,h+0.46,z,0.49,0.085,0.54);
    b.box(chair,u+s*0.22,h+0.54,z,0.068,0.41,0.54);
    if (cafe) b.box('cream',u,h+0.55,z,0.41,0.045,0.49);
    const key=cafe ? 'cream' : s>0 ? 'coral' : 'mint';
    b.disc(key,x+s*0.41,z+s*0.292,top,0.076,0.076,0.15,7);
    b.disc('cocoa',x+s*0.41,z+s*0.292,top+0.15,0.062,0.062,0.004,7);
    if (cafe || i%3===0) plate(b,x+s*0.305,top,z-s*0.059,(i+1+s)%3);
  }
  b.box('slate',x,top,z+0.15,0.13,0.22,0.041);
  b.box('cream',x,top+0.04,z+0.174,0.086,0.13,0.012);
}

function kitchen(b,x,i) {
  const z=-51.94, y=b.base(x,z);
  const key=['red','cocoa','pine'][i], light=['neon','honey','sky'][i];
  b.box(key,x,y-0.52,z,7.36,1.48,1.38);
  b.box('granite',x,y+0.91,z,7.46,0.15,1.52);
  b.box(light,x,y+0.79,z+0.72,7.28,0.054,0.07);
  for (let j=-6;j<=6;j++)
    b.box('brass',x+0.55*j,y-0.15,z+0.7,0.019,0.86,0.019);
  b.wall('clear',[x-3.52,z+0.52],[x+2.3,z+0.52],y+1.06,0.49);
  b.box('steel',x-0.61,y+1.55,z+0.5,5.89,0.043,0.36);
  b.box('milk',x-0.61,y+1.51,z+0.58,5.86,0.023,0.09);
  for (const a of [-3.44,-1.55,0.39,2.24])
    b.box('steel',x+a,y+1.06,z+0.52,0.038,0.52,0.038);
  for (let j=0;j<7;j++) plate(b,x-3+j*0.8,y+1.06,z+0.1,i);
  b.box('ink',x+2.91,y+1.06,z+0.17,0.51,0.37,0.2);
  b.box('sky',x+2.91,y+1.14,z+0.273,0.42,0.23,0.012);
  b.box('cream',x,y-0.79,z-3.34,7.38,3.7,0.31);
  b.box('steel',x,y-0.47,z-2.75,7.32,1.48,0.86);
  b.box('ink',x,y+1.1,z-2.66,3.46,1.05,1.07);
  for (let j=-3;j<=3;j++) {
    b.box('honey',x+j*0.43,y+1.22,z-2.11,0.35,0.18+0.19*Math.sin(1+j)**2,0.046);
    b.box('cocoa',x+j*0.43,y+1.44,z-2.08,0.3,0.059,0.11);
  }
  b.box('slate',x,y+2.23,z-2.75,4.59,0.42,1.45);
  b.box('ink',x,y+2.15,z-0.36,7.4,2.25,1.42);
  b.label(['rice','fire','pizza'][i],x-1.48,y+2.54,z+0.37,4.03,1.06);
  b.label('menu'+i,x+2.05,y+2.39,z+0.37,2.72,1.36);
  b.box(light,x,y+2.17,z+0.36,7.28,0.062,0.085);
  b.glow(light,x,y+2.17,z+0.46,8.34,1.89);
  b.glow(light,x,y+0.77,z+0.82,8.2,1.47);
  b.floor('lampPool',x,z+1.35,8.8,6.6,0.15);
}

export function dining(b) {
  // The wide, timber-slatted oval in the ceiling, with inset parallel LEDs.
  b.floor('cream',0,-44.5,24.8,21,7.66);
  b.disc('ink',0,-42.7,7.56,10.64,7.56,0.08,40);
  b.ring('honey',0,-42.7,7.51,10.71,7.63,0.1,40);
  for (let j=-29;j<=29;j++) {
    const x=j*0.35, d=Math.sqrt(1-(x/10.64)**2)*7.46;
    b.box('cocoa',x,7.465,-42.7,0.137,0.1,d*2);
    b.floor('wood',x,-42.7,0.136,d*2,7.459);
    if (j%4===0) for (const u of [-0.56,0,0.56]) {
      b.floor('milk',x,-42.7+u*d,0.156,d*0.31,7.43);
      b.wall('milk',[x-0.078,-42.7+u*d+0.154*d],[x+0.078,-42.7+u*d+0.154*d],7.43,0.06);
    }
  }
  for (const s of [-1,1]) {
    b.box('cream',s*12.32,1.2,-44.5,0.2,6.5,21);
    for (let j=0;j<3;j++) {
      const v=-38.5-j*4.4;
      b.sign((j+2)%5,[s*12.19,v-0.89*s],[s*12.19,v+0.89*s],3.71,3.23);
      leaves(b,s*11.83,v,1.82);
    }
    b.box('wood',s*11.53,1.5,-52.7,0.68,6.19,3.4);
    b.box('milk',s*11.49,3,-50.96,0.115,4.02,0.096);
  }
  tables.forEach(([u,v],i)=>table(b,u,v,i));
  for (let i=0;i<3;i++) kitchen(b,(i-1)*7.43,i);
  b.wall('wood',[-12.4,-55],[12.4,-55],1,6.7);
  for (const z of [-38.4,-42.7,-47]) b.floor('lampPool',0,z,18,8,0.147);
}

export function pendant(b,x,z,y,top) {
  b.rod('cocoa',[x,y+0.41,z],[x,top,z],0.017,0.017,4);
  b.lathe('honey',x,z,y,[[0.28,0],[0.24,0.36],[0.091,0.49]],10);
  b.disc('milk',x,z,y-0.055,0.14,0.14,0.055,9);
  for (let j=0;j<9;j++) {
    const t=tau*j/9;
    beam(b,'wood',[x+0.29*Math.sin(t),y,z+0.29*Math.cos(t)],
      [x+0.21*Math.sin(t),y+0.41,z+0.21*Math.cos(t)],0.027);
  }
  b.glow('honey',x,y+0.16,z+0.32,1.7,1.53);
}
