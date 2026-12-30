import { beam } from '../architecture.js';
import { polygon } from '../scenery.js';
import { outlines, entry, median } from './foodhall-plan.js';

// Wrap the inclined side streets separately from the five display bays
// facing Andarzgoo. The short western bevel carries a sixth hanging banner.
function envelope(b) {
  const shell=outlines.mall;
  polygon(b,'granite',shell,19.05,4);
  for (let i=1;i<shell.length;i++) {
    const [x,z]=shell[i], [u,v]=shell[(i+1)%shell.length];
    const w=Math.hypot(u-x,v-z);
    const at=(t,d=0)=>[x+(u-x)*t-(v-z)*d/w,z+(v-z)*t+(u-x)*d/w];
    const strip=(key,y,h,d)=>beam(b,key,[x,y,z],[u,y,v],d,h);
    b.wall('sand',[x,z],[u,v],-1,20.05);
    strip('shade',16.95,0.42,0.5);
    strip('cream',17.85,1.42,0.86);
    strip('pearl',18.72,0.33,1.26);
    strip('honey',17.12,0.1,0.93);
    if (i===shell.length-1) {
      b.sign(0,at(0.12,0.05),at(0.88,0.05),6.1,9.9);
      b.wall('pane',at(0.11,0.04),at(0.89,0.04),0.46,3.8);
      strip('cream',5.35,0.64,1.05);
      continue;
    }
    const n=Math.max(2,Math.round(w/8));
    for (let j=0;j<n;j++) {
      const a=at((j+0.12)/n,0.035), c=at((j+0.88)/n,0.035);
      b.wall('cream',a,c,5.25,11.44);
      b.wall('pane',at((j+0.19)/n,0.08),at((j+0.81)/n,0.08),8.2,7.76);
      for (let k=1;k<=3;k++) {
        const [p,q]=at((j+0.19+0.155*k)/n,0.11);
        b.box('cream',p,8.17,q,0.13,7.92,0.13);
      }
    }
  }
  // The smaller office block steps back twice from the planted cornice.
  for (const [x,z,w,h,n] of [[43,-69,31,13,9],[43,-58.8,14,16.3,4]]) {
    const d=n===9 ? 18 : 5;
    b.box('cream',x,19,z,w,h,d);
    for (const s of [-1,1]) {
      for (let j=0;j<n;j++) {
        const u=x+w*((j+0.5)/n-0.5), v=z+s*(d/2+0.05);
        b.box('pane',u,20.3,v,w/n-1.08,h-2.36,0.07);
        b.box('pearl',u,20.3,v+s*0.06,0.1,h-2.36,0.08);
      }
      for (let j=0;j<Math.round(d/3);j++) {
        b.box('pane',x+s*(w/2+0.04),20.28,z-d/2+1.5+3*j,0.06,h-2.32,2.1);
      }
    }
    b.box('shade',x,18.55+h,z,w+0.55,0.16,d+0.6);
    b.box('pearl',x,18.78+h,z,w+1,0.4,d+1);
  }
}

function bay(b,x,w,i) {
  const y=b.base(x,0);
  b.box('shade',x,5.6,0.07,w-1.34,10.94,0.22);
  b.box('pearl',x,5.88,0.2,w-1.69,10.35,0.14);
  b.label(i,x,6.11,0.289,w-2.18,9.86);
  b.box('cream',x,16.17,0.31,w-1.25,0.23,0.42);
  for (const s of [-1,1]) {
    const a=x+s*(w/2-0.71);
    b.disc('pearl',a,0.28,5.42,0.235,0.235,10.4,8);
    b.box('sand',a,15.59,0.3,0.61,0.23,0.52);
    b.box('gold',a,15.82,0.33,0.68,0.065,0.52);
  }
  // A glazed, shallow arch with an actual window recess below the artwork.
  const r=w/2-0.89;
  b.box('slate',x,-0.75,-1.34,w,5.96,0.18);
  b.box('sand',x,-0.84,-0.46,w,1.39+y,1.41);
  b.wall('clear',[x-r,0],[x+r,0],y+0.51,4.2-y);
  for (const s of [-1,1]) {
    b.box('cream',x+s*(r+0.44),-0.74,-0.43,0.89,5.68,1.55);
    b.box('gold',x+s*r*0.5,y+0.56,-0.04,0.065,3.98-y,0.06);
  }
  const p=(j,d)=>[x+r*(j/6-1),3.71+0.76*Math.sin(Math.PI*j/12)+d,0.13];
  for (let j=0;j<12;j++) {
    const a=p(j,0), c=p(j+1,0);
    b.quad('sand',a,c,[c[0],5,0.13],[a[0],5,0.13]);
    beam(b,'honey',a,c,0.105,0.064);
  }
  b.label(['fashion','bags','jewel','silk','books'][i],x,2.94,-1.22,3.92,0.86);
  b.glow('honey',x,4.4,0.23,6,1.65);
}

function portal(b) {
  for (const s of [-1,1]) {
    b.box('sand',s*5.73,-1,-0.89,2.26,18.11,1.95);
    b.box('pearl',s*5.1,-0.81,0.13,0.72,13.07,0.61);
    b.box('cream',s*5.1,-0.7,0.29,1.03,1.46,0.7);
    b.box('shade',s*5.1,11.78,0.1,1.29,0.41,1.05);
    b.box('honey',s*4.68,0.65,0.32,0.078,11.28,0.09);
    b.box('steel',s*4.59,-0.6,-1.16,0.09,12.68,2.16);
    b.box('gold',s*5.9,1.1,0.16,0.66,1.8,0.11);
    b.label('guide',s*5.9,1.28,0.231,0.58,0.24);
    b.glow('honey',s*4.94,6,0.48,1.16,13);
    b.wall('clear',[s*2.65,-1.44],[s*4.56,-1.44],-0.15,3.82);
    b.box('ink',s*2.66,-0.16,-1.44,0.13,3.79,0.13);
    b.box('brass',s*2.92,0.83,-1.32,0.076,1.02,0.08);
    b.box('milk',s*3.66,1.33,-1.38,1.73,0.066,0.04);
  }
  b.box('cream',0,12.06,-0.72,13.7,6.98,1.87);
  for (const [y,w,h] of [[11.84,10.3,0.26],[12.15,11.5,0.4],[12.48,12.16,0.18],[17.71,13.8,0.43]])
    b.box('pearl',0,y,0.22,w,h,0.85);
  b.box('brass',0,13.48,0.27,8.84,2.52,0.34);
  b.label('sana',0,13.58,0.46,8.61,2.31);
  b.box('honey',0,12.05,0.65,11.31,0.105,0.14);
  b.box('pane',0,3.45,-1.6,9.21,8.63,0.23);
  for (let i=-2;i<=2;i++) b.box('steel',i*1.57,3.49,-1.39,0.085,8.5,0.14);
  for (const y of [3.48,5.64,7.8,9.96]) b.box('steel',0,y,-1.36,9.15,0.11,0.15);
  b.box('slate',0,3.44,-0.75,9.2,0.22,2.95);
  b.floor('milk',0,-0.75,9.1,2.86,3.428);
  b.label('guide',0,3.68,-1.23,4.4,0.78);
  b.box('honey',0,3.43,0.76,9.1,0.081,0.084);
  b.floor('lampPool',0,1.4,15,12,0.149);
}

export function sana(b) {
  envelope(b);
  portal(b);
  for (const [left,right,n,start] of [[-25,-6.5,2,0],[6.5,29,3,2]]) {
    const x=(left+right)/2, w=right-left;
    b.box('cream',x,4.86,-0.86,w,14.18,1.72);
    for (let i=0;i<n;i++) bay(b,left+(i+0.5)*w/n,w/n,start+i);
    for (let j=0;j<=n;j++) {
      const a=left+j*w/n;
      b.box('cream',a,5.37,0.22,0.72,11.72,0.74);
      b.box('pearl',a,15.62,0.32,1.48,0.42,0.84);
      b.box('shade',a,16.06,0.31,1.58,0.14,0.92);
      b.box('cream',a,-0.88,0.11,0.94,5.7,0.82);
      b.box('sand',a,-0.79,0.15,1.23,1.59,0.96);
      b.box('milk',a,5.6,0.58,0.4,0.11,0.2);
      b.glow('honey',a,6.4,0.76,2,5);
    }
    for (const [k,y,h,d] of [
      ['shade',4.72,0.28,0.51],['pearl',5,0.42,0.94],['honey',5.43,0.085,0.79],
      ['shade',16.91,0.26,0.57],['honey',17.19,0.08,0.68],['cream',17.3,1.03,0.64],
      ['pearl',18.32,0.42,0.91],['sand',18.78,0.34,0.68],
    ]) b.box(k,x,y,0.29,w+0.42,h,d);
    b.box('pine',x,19.09,-0.81,w-0.42,0.81,1.2);
    for (let j=0;j<Math.floor(w);j++)
      b.box(j%3 ? 'leaf' : 'pine',left+0.5+j,19.23,-0.71,0.96,0.72+0.11*Math.sin(j),1.1);
  }
}

function display(b,x,y,z,i) {
  const key=['coral','teal','citrus','mint','red'][i%5];
  if (i===0) {
    b.rod('gold',[x,y,z],[x,y+1.88,z],0.033);
    b.lathe('teal',x,z,y+0.18,[[0.44,0],[0.2,0.8],[0.31,1.31],[0.18,1.4]],9,0.6);
    b.ball('cream',x,y+1.74,z,0.14,0.185);
  } else if (i===1) {
    b.box('toast',x,y,z,0.84,0.52,0.34);
    b.box('brass',x,y+0.34,z+0.18,0.84,0.038,0.03);
    b.ring('ink',x,z,y+0.54,0.38,0.145,0.03,12);
    for (const s of [-1,1]) b.box('cocoa',x+s*0.27,y+0.31,z,0.064,0.4,0.055);
    b.box('cocoa',x,y+0.7,z,0.59,0.061,0.052);
  } else if (i===2) {
    b.lathe('ink',x,z,y,[[0.22,0],[0.41,0.43],[0.35,0.51],[0.135,0.66],[0.135,0.78]],9,0.56);
    for (const s of [-1,1]) b.rod('lemon',[x+s*0.24,y+0.59,z+0.084],[x,y+0.28,z+0.206],0.014);
    b.ball('sky',x,y+0.24,z+0.202,0.05,0.07,0.04,6);
  } else if (i===3) {
    b.label(5,x,y,z,1.08,2.04);
    for (const s of [-1,1]) b.disc('brass',x,z,y+s*0.02+1.02+s,0.04,0.04,0.025,6);
  } else {
    for (let j=0;j<9;j++)
      b.box([key,'teal','ink','cream'][j%4],x+(j-4)*0.132,y,z,0.12,0.38+(j%3)*0.074,0.29);
  }
}

export function cases(b) {
  for (const [i,x] of [-20.375,-11.125,10.25,17.75,25.25].entries()) {
    for (let j=-1;j<=1;j++) {
      const u=x+j*1.53, y=b.base(u,0)+0.75+0.46*(i!==0 && i!==3)+0.15*(1-Math.abs(j));
      b.box('cocoa',u,-0.28,-0.62,1.28,y+0.28,0.74);
      b.box('milk',u,y,-0.62,1.3,0.042,0.76);
      display(b,u,y+0.045,-0.56,i);
      b.box('honey',u,3.91,-0.61,1.25,0.07,0.39);
    }
    b.floor('lampPool',x,0.61,7.6,5.4,0.129);
  }
  // Angled lobby gives the two non-parallel walls a common door.
  const [a,d,c,e]=entry;
  b.floor('tiles',0,-1.1,9.2,2.2,0.08,5.2);
  b.wall('wood',a,e,-0.6,7.05); b.wall('wood',c,d,-0.6,7.05);
  polygon(b,'cream',entry,6.35,1);
  for (const s of [-1,1]) {
    const [u,v]=s<0 ? e : c;
    const p=f=>[s*4.6+(u-s*4.6)*f-s*0.045,-2.2+(v+2.2)*f];
    for (const j of [0.19,0.5,0.81]) {
      const [x,z]=p(j);
      b.box('honey',x,0.3,z,0.08,5.83,0.08);
      b.sign(s<0 ? 1 : 3,p(j-0.116),p(j-0.018),1.45,2.45);
    }
    beam(b,'milk',[s*3.95,6.24,-2.27],[u-s*0.83,6.24,v],0.11);
  }
  b.floor('cream',0,-1.16,9.14,2.34,6.31);
  b.sign('exit',[2.2,-2.1],[-2.2,-2.1],3.54,0.81);
}

export function promenade(b) {
  b.floor('path',0,3.32,55,6.66,0.078,3.2);
  b.floor('line',0,5.4,54.8,0.17,0.094);
  for (const s of [-1,1]) {
    b.floor('trim',s*2.88,3.1,0.18,6.2,0.101);
    b.floor('shadow',s*14.35,0.93,24,3.4,0.118);
  }
  for (const x of median) {
    const z=21.4+x*0.0374, y=b.base(x,z);
    b.box('pine',x,y-0.36,z,8.4,0.92,1.42);
    for (let i=-3;i<=3;i++) {
      const u=x+1.2*i, v=z+0.045*i, t=b.base(u,v);
      for (const s of [-1,1]) b.box(i%2 ? 'cream' : 'mint',u,t-0.15,v+s*0.72,1.19,0.42,0.17);
      b.box(i%3 ? 'leaf' : 'pine',u,y+0.41,v,1.17,0.24+0.096*Math.sin(i),1.22);
      for (let j=0;j<4;j++) b.quad(j%2 ? 'coral' : 'cream',
        [u+j*0.28-0.58,y+0.66,v],[u+j*0.28-0.46,y+0.57,v-0.12],
        [u+j*0.28-0.31,y+0.7,v],[u+j*0.28-0.48,y+0.83,v+0.12]);
    }
  }
  const x=23, z=22.26, y=b.base(x,z);
  b.box('steel',x,y+0.4,z,0.11,3.16,0.11);
  b.box('blue',x,y+2.58,z,4.1,1.07,0.18);
  b.label('street',x,y+2.62,z+0.11,4,0.98);
  b.sign('street',[x+2,z-0.11],[x-2,z-0.11],y+2.62,0.98);
}
