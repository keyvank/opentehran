import { beam } from '../architecture.js';
import { Venue, flood } from './sports-kit.js';
import { ovalStrip } from './sports-tracks.js';
import { courts, archery, fields } from './sports-plan.js';

const both=[-1,1];

export function tennis(parent,kit,first,last) {
  // The pitches share a bearing. One batch per bank, including the nets.
  const f=courts[first], b=new Venue(kit);
  const clay=first===16;
  for(let i=first;i<last;i++) {
    const court=courts[i], dx=court.x-f.x,dz=court.z-f.z;
    const x=dx*f.c-dz*f.s,z=dx*f.s+dz*f.c;
    const half=clay?7:i>=10?8:9.35,end=clay?14.8:i>=10?15:19;
    b.floor(clay?'warm':'pista',x,z,half*2,end*2,0.091+i*0.0007);
    b.floor(clay?'clay':'blue',x,z,12.34,25.9,0.123);
    b.line(x,z,0.069,12.8);
    for (const s of both) {
      for (const u of [4.115,5.485]) b.line(x+s*u,z,0.078,23.78);
      b.line(x,z+s*11.885,11.02,0.092);
      b.line(x,z+s*6.4,8.24,0.074);
      b.line(x,z+s*11.76,0.08,0.26);
      const v=z+s*end;
      b.wall('net',[x-half+0.15,v],[x+half-0.15,v],0.2,3.55,half*2.7,5);
      b.wall('velvet',[x-half+0.15,v],[x+half-0.15,v],0.15,1.42);
      b.box('steel',x,3.75,v,2*half,0.09,0.082);
      for(let j=-2;j<=2;j++) b.box('steel',x+j*half/2,0,v,0.09,3.83,0.09);
      if(i===first) {
        flood(b,x-half+0.54,v-s*1.6,11.6);
        b.sign(x,2.38,v-s*0.16,6.1,1.5,'تنیس آزادی',clay?'Clay Courts':'Azadi Tennis',
          '#154b46',s>0?Math.PI:0);
      }
    }
    // Regulation net with white band and centre strap.
    b.wall('net',[x-6.4,z],[x+6.4,z],0.167,0.94,29,3.5);
    b.box('white',x,1.1,z,12.8,0.059,0.066);
    for(const s of [-1,0,1]) b.box(s?'ink':'white',x+s*6.4,0.16,z,0.097,s?1.06:0.97,0.1);
    for(let j=0;j<3;j++) b.ball('lemon',x+2.6+j*0.38,0.163,z+4.1+j*j*0.27,0.045,0.045,0.045,5);
  }
  b.finish(parent,f);
}

function goal(b,s) {
  const z=s*51,v=s*53.7;
  b.box('white',0,2.51,z,7.44,0.149,0.15);
  b.wall('net',[-3.65,v],[3.65,v],0.1,1.96,15,4);
  b.quad('net',[-3.65,2.52,z],[3.65,2.52,z],[3.65,2.06,v],[-3.65,2.06,v],15,5.4);
  for(const k of both) {
    b.box('white',3.65*k,0,z,0.15,2.54,0.15);
    b.box('steel',3.65*k,0,v,0.075,2.1,0.075);
    b.quad('net',[3.65*k,0.1,z],[3.65*k,0.1,v],[3.65*k,2.06,v],[3.65*k,2.5,z],5.4,4);
  }
}
export function football(parent,kit,i) {
  const [f,fa,en]=fields[i], b=new Venue(kit);
  const athletics=i===1;
  if(athletics) {
    ovalStrip(b,'clay',37,42,8.6,0.09);
    for(let j=0;j<=7;j++) ovalStrip(b,'white',37+j*1.21,42,0.086,0.114);
    for(let j=0;j<7;j++) b.line(37.6+j*1.21,28-j*1.24,1.22,0.12,0.131);
  }
  b.floor('grass',0,0,71.9,108.1,0.119,5.5);
  for(let j=0;j<12;j++) b.floor('grass',0,-46.75+j*8.5,65,8.5,0.128,j%2?7.2:3.3);
  b.line(0,0,64,0.166);
  b.ring('white',0,0,0.156,9.15,9.15,0.147);
  b.line(0,0,0.36,0.36);
  for(const s of both) {
    b.line(s*32,0,0.16,102);
    b.line(0,s*51,64,0.16);
    b.line(0,s*40,0.28,0.28);
    b.ring('white',0,s*40,0.155,9.15,9.15,0.17,20,
      (s<0?Math.PI/2:-Math.PI/2)-0.925,1.85);
    for(const [w,d] of [[40.32,16.5],[18.32,5.5]]) {
      b.line(0,s*(51-d),w,0.147);
      for(const k of both) b.line(k*w/2,s*(51-d/2),0.15,d);
    }
    for(const k of both) {
      const x=k*32,z=s*51;
      b.box('white',x,0,z,0.064,1.85,0.064);
      b.wall('tangerine',[x,z],[x+k*0.54,z+0.14],1.46,0.39);
      flood(b,athletics?48*k:35.5*k,s*(athletics?40:48),17.5);
    }
    goal(b,s);
  }
  b.board(0,athletics?-69:-53.9,10,fa,en,0,4.59);
  const side=i===2?1:-1;
  if(!athletics) b.board(35*side,-8,8,fa,en,-side*Math.PI/2,3.25);
  for(let j=0;j<5;j++) {
    b.rod('tangerine',[15,0.13,j*3],[15,0.49,j*3],0.17,0.046,6);
    b.line(15,j*3,0.41,0.41,0.157,'tangerine');
  }
  b.ball('white',0.78,0.252,0.45,0.121);
  b.ring('ink',0.78,0.45,0.336,0.094,0.094,0.043,7);
  b.finish(parent,f);
}

export function targets(parent,kit) {
  const b=new Venue(kit);
  b.floor('grass',0,0,97,102,0.086,5.4);
  for(let j=-4;j<=4;j++) {
    const x=j*8;
    for(const s of both) beam(b,'earth',[x+s*0.74,0,-36.58],[x,2.08,-37.4],0.13);
    for(let i=0;i<10;i++) {
      const r=0.798-i*0.078,z=-36.83+0.008*i;
      const key=['white','ink','blue','red','lemon'][Math.floor(i/2)];
      const p=a=>[x+Math.cos(a)*r,1.43+r*Math.sin(a),z];
      for(let k=0;k<20;k++) b.quad(key,p(Math.PI*k/10),p(Math.PI*(k+1)/10),[x,1.43,z],[x,1.43,z]);
    }
    b.box('steel',x,1.98,-37,0.04,0.76,0.04);
    b.wall('red',[x,-37],[x+0.69,-36.9],2.42,0.34);
    b.line(x+4,0,0.12,76);
  }
  for(const v of [-27,-17,-7,3,13,23,33]) {
    b.line(0,v,73,0.131,0.126,v===33?'tangerine':'white');
  }
  b.floor('walk',0,41,82,11.7,0.111,3.6);
  for (const s of both) {
    b.board(s*23,-44,10,'تیراندازی با کمان آزادی','Azadi Archery',0,4.7);
    for(const v of [-30,28]) flood(b,s*41,v,14);
  }
  for (let j=-4;j<=4;j++) {
    b.box('steel',j*8,0,45,0.25,4.8,0.25);
    beam(b,'deep',[j*8,4.1,45],[j*8,5.1,36],0.15);
  }
  b.quad('bone',[-33,4,46],[33,4,46],[33,5.1,36],[-33,5.1,36]);
  b.sign(0,4.01,36,13,2.4,'تیراندازی با کمان آزادی','Azadi Archery',undefined,Math.PI);
  b.finish(parent,archery);
}
