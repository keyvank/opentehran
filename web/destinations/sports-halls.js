import { beam } from '../architecture.js';
import { tau } from '../plaza.js';
import { Venue, flood, net, seats } from './sports-kit.js';
import { indoor, pool } from './sports-plan.js';

const { sin, cos, PI }=Math;
const both=[-1,1];

function scoreboard(b,x,y,z,w,score='21   18') {
  b.box('ink',x,y-w*0.145,z,w+0.38,w*0.29,0.65);
  b.sign(x,y,z+0.35,w,w*0.25,'آزادی   •   تهران',score,'clock');
  for(const s of both) b.box('lamp',x+s*(w/2+0.08),y-0.1*w,z+0.332,0.073,w*0.2,0.032);
}
function volleyball(b,big) {
  b.floor('turquoise',0,0,big?27:23,33,0.127);
  b.floor('coral',0,0,9,18,0.142);
  for (const s of both) {
    b.line(s*4.5,0,0.084,18.05);
    for (const z of [3,9]) b.line(0,s*z,9,0.084);
    for (let j=0;j<5;j++) b.line(s*(4.78+j*0.35),3,0.17,0.06);
    for (let j=0;j<5;j++) b.line(s*(4.78+j*0.35),-3,0.17,0.06);
    for(let i=0;i<8;i++) {
      const z=4+i*1.04;
      b.box('deep',s*10.4,0.14,z,0.65,0.43,0.76);
      b.box('lemon',s*10.7,0.57,z,0.11,0.55,0.73);
    }
  }
  b.line(0,0,9,0.071);
  net(b);
  b.ball('lemon',1.8,0.261,5,0.116);
  b.ring('blue',1.8,5,0.332,0.102,0.102,0.041,12);
}

// Historic indoor hall: circular curtain wall under a deep square fascia.
// The open radial aisle at the north end carries through to the court.
export function arena(root,kit) {
  const b=new Venue(kit);
  b.floor('walk',0,0,118,116,0.082,4.2);
  b.floor('paving',0,69,32,28,0.087,3.8);
  b.ring('maple',0,0,0.101,23.5,23.5,22.9,64);
  volleyball(b,true);
  const p=(a,r,y)=>[sin(a)*r,y,cos(a)*r];
  const n=72;
  for(let i=0;i<n;i++) {
    const a=i*tau/n,t=(i+1)*tau/n;
    const face=(key,r,y,h,u=1,v=1)=>{
      b.quad(key,p(a,r,y),p(t,r,y),p(t,r,y+h),p(a,r,y+h),u,v);
    };
    const strip=(key,r,y,w,h)=>{
      b.quad(key,p(a,r,y),p(t,r,y),p(t,r+w,y+h),p(a,r+w,y+h));
    };
    face('bone',47,6.6,6.6);
    face('glass',46.95,13.2,6.5,0.83,1);
    face('ash',47,19.7,2.4);
    if (i>=2 && i<n-2) {
      face('glass',46.4,-0.5,6.35,0.65,1);
      face('bone',46.4,5.84,0.8);
      strip('ash',46,6.68,4.5,0);
      face('bone',50.5,5.7,0.98);
      strip('bone',46,5.7,4.5,0);
      if(i%3===0) {
        const [u,,v]=p(a,46.8,0);
        b.box('bone',u,-0.3,v,1.35,22.35,1.35);
      }
    }
    // Interleaved banks of blue / orange seats with stair breaks.
    if (i<3 || i>=n-3) continue;
    face('bone',22,0,2.3);
    for (let j=0;j<17;j++) {
      const r=22+j*1.36, y=2.3+j*0.72;
      const paint=i%6===0?'ash':(i%12<5?'tangerine':'slate');
      strip(j===8?'ash':paint,r,y,1.36,0);
      face(j===8?'bone':paint,r+1.36,y,0.72);
      if (j===8 || j===16) face('lamp',r+1.33,y+0.36,0.048);
    }
    if(i%4===0){
      const [x,,z]=p(a,22.9,0);
      beam(b,'ink',[x,20.2,z],[0,20.2,0],0.35,0.74);
      b.box('lamp',x,18.9,z,1.15,0.4,1.15);
    }
  }
  // Sweeping stair cheeks either side of the main court-level doors.
  for(const s of both) {
    for(let j=0;j<24;j++) {
      const a=s*(0.175+j*0.022),c=a+s*0.022;
      const y=0.28*j+0.17;
      b.quad('ash',p(a,49,y),p(c,49,y),p(c,55,y),p(a,55,y));
      b.quad('bone',p(a,49,y),p(a,55,y),p(a,55,y-0.29),p(a,49,y-0.29));
      for (const r of [49,55]) {
        b.quad('bone',p(a,r,0),p(c,r,0),p(c,r,y+1.15),p(a,r,y+0.87));
        beam(b,'bone',p(a,r,y+0.87),p(c,r,y+1.15),0.38,0.18);
      }
    }
    b.rod('bone',[s*7,0,46],[s*7,21.8,46],1.28,1.34,12);
    b.box('lamp',s*5.45,0.28,46.8,0.17,5.1,0.09);
    b.flagpole(s*18,59,12,2.52);
    flood(b,s*13,66,5.2);
    // The shallow north portico in the imagery packet is open below.
    b.box('bone',s*13,-0.23,66,0.64,6.45,0.76);
    for(const v of [-40,40]) b.tree(s*57,v,8,'cypress');
  }
  b.box('bone',0,6.2,66,32,0.57,9.5);
  b.floor('ash',0,66,32,9.5,6.18);
  b.box('lamp',0,6.14,70.54,30,0.09,0.11);
  b.box('deep',0,5.4,46.45,16.3,1.25,4.2);
  b.box('lamp',0,5.4,48.6,15,0.09,0.17);
  b.sign(0,9.3,47.43,17,4.15,'سالن دوازده هزار نفری آزادی','Azadi Indoor Stadium');
  b.box('bone',0,21.5,0,110,5.1,110);
  b.floor('ash',0,0,110,110,21.47);
  for(const s of both) {
    b.box('slate',0,26.6,s*54.8,110,0.27,0.6);
    for (let j=-33;j<=33;j++) {
      b.box('ash',j*1.64,21.5,s*55.03,0.048,5.1,0.067);
      b.box('ash',s*55.03,21.5,j*1.64,0.067,5.1,0.048);
    }
  }
  b.box('slate',0,12.7,0,8.6,3.1,8.6);
  for(const s of both) {
    b.box('steel',s*3,15.7,0,0.36,6,0.36);
    b.sign(0,14.2,s*4.34,8.3,2.4,'آزادی   •   تهران','21   18','clock',s>0?0:PI);
    b.sign(s*4.34,14.2,0,8.3,2.4,'آزادی   •   تهران','21   18','clock',s*PI/2);
  }
  scoreboard(b,0,10,-33,12);
  b.floor('lampPool',0,0,52,52,0.247);
  b.finish(root,indoor,true);
}

function sportsHall(b,fa,en,large,accent) {
  const w=large?53:36.5,d=large?53:24,h=large?19:13;
  b.floor('walk',0,0,w*2+4,d*2+4,0.083,4);
  b.floor('tile',0,0,w*2-1,d*2-1,0.091,3.2);
  b.box('bone',0,-0.5,-d+0.36,2*w,h+0.5,0.72);
  b.box('bone',0,4.1,d-0.36,2*w,h-4.1,0.72);
  for (const s of both) {
    b.box('bone',s*(w-0.39),-0.5,0,0.78,h+0.5,2*d);
    b.box('bone',s*(w+3.6)/2,-0.5,d-0.36,w-3.6,4.6,0.72);
    b.wall('glass',[s*3.6,d+0.05],[s*(w-1),d+0.05],0.16,4.76,w/8,1);
    for(let i=0;i<9;i++){
      const x=s*(4.07+i*(w-6)/8);
      b.box('ash',x,0,d+0.24,0.52,h,0.58);
      b.box(accent,x-0.11,7,d+0.56,0.11,h-7,0.11);
    }
    for(let i=0;i<4;i++) {
      const x=s*(4.9+i*1.5);
      b.box('steel',x,1.3,d+0.17,0.08,0.94,0.1);
    }
    b.wall('glass',[s*w,d-0.5],[s*w,-d+0.5],h-4.1,3,d/3,1);
    b.box(accent,0,h-2.8,s*(d+0.18),w*2,0.68,0.59);
    b.box('lamp',0,h-2.22,s*(d+0.52),w*2,0.12,0.13);
    for(let j=-4;j<=4;j++) {
      const z=j*d/4.5;
      b.box('ash',s*w,-0.1,z,1.5,h,0.59);
      b.box(accent,s*(w+0.75),h*0.46,z,0.3,h*0.52,0.6);
    }
    seats(b,s*(large?31:25.7),0,large?78:35,large?17:9,s,[accent,'deep',accent]);
    b.floor('lampPool',s*9,0,35,d*1.55,0.237);
  }
  b.box('deep',0,4.1,d+1.9,19.4,0.62,4.9);
  b.floor('ash',0,d+1.9,19.3,4.9,4.09);
  b.box('lamp',0,4.16,d+4.4,17.4,0.13,0.075);
  b.sign(0,7.1,d+0.68,14.8,3.45,fa,en);
  // Sawtooth monitors and exposed transverse roof trusses.
  const span=2*d/(large?12:7);
  for(let i=0;i<(large?12:7);i++) {
    const z=-d+i*span;
    b.quad('ash',[-w-1,h,z],[w+1,h,z],[w+1,h+1.7,z+span],[-w-1,h+1.7,z+span],w/5,1);
    b.wall('glass',[-w-1,z+span],[w+1,z+span],h,1.7,w/3,1);
    b.box('slate',0,h-1.6,z,w*2,0.32,0.29);
    b.box('steel',0,h-0.15,z,w*2,0.24,0.31);
    for (let j=0;j<20;j++) {
      const x=-w+j*w/10;
      beam(b,'steel',[x,h-(j%2?1.5:0),z],[x+w/10,h-(j%2?0:1.5),z],0.14,0.14);
    }
    for (const x of [-16,-8,0,8,16]) b.box('lamp',x,h-1.83,z,3.5,0.19,0.54);
  }
  b.sign(0,4.9,-d+0.8,13.7,3.3,fa,en);
}

function swim(b) {
  b.floor('marine',0,0,25.45,50.45,0.122);
  b.floor('aqua',0,0,25,50,0.139);
  b.floor('marine',0,-36,20.3,16.72,0.135);
  b.floor('blue',0,-36,20,16.4,0.15);
  for(let i=0;i<10;i++){
    const x=(i-4.5)*2.5;
    b.line(x,0,0.23,46,0.153,'marine');
    for (const s of both) b.line(x,s*22.9,1.21,0.21,0.153,'marine');
    b.box('white',x,0.11,25.76,0.56,0.62,0.77);
    b.box('blue',x,0.73,25.76,0.73,0.072,0.88);
    for(let j=0;j<5;j++) {
      const key=j===0||j===4?'vermilion':i>2&&i<7?'lemon':'blue';
      const a=[-25,-20,-5,5,20,25];
      b.box(key,x-1.25,0.153,(a[j]+a[j+1])/2,0.1,0.09,a[j+1]-a[j]);
    }
    for(let j=0;j<20;j++) b.line(x-1.25,-23.7+2.5*j,0.128,0.54,0.257);
  }
  // Backstroke flags hang on catenaries five metres from each wall.
  for(const s of both) {
    const z=s*20;
    for(const x of [-13.9,13.9]) b.box('steel',x,0,z,0.09,3.6,0.09);
    const p=(x,d=0)=>[x,3.03+0.0025*x*x-d,z];
    for(let j=0;j<36;j++) {
      const x=-13.85+j*0.77;
      beam(b,'ink',p(x),p(x+0.77),0.025);
      b.quad(['green','white','red'][j%3],p(x),p(x+0.76),p(x+0.39,0.5),p(x+0.365,0.5));
    }
    for(const i of [-5,0,5]) {
      const u=s*13;
      b.box('steel',u,0,i,0.055,0.84,0.055);
      b.box('steel',u,0,i+0.54,0.055,0.84,0.055);
      b.box('steel',u,0.82,i+0.27,0.06,0.05,0.54);
    }
    b.box('bone',s*1.35,-0.3,-46,1.2,10.3,1.9);
  }
  for(const [x,y] of [[-2.9,3],[2.5,5],[-1.8,7.5],[0.8,10]]) {
    b.box('white',x,y-0.44,-44.3,2.4,0.45,6.4);
    b.box('turquoise',x,y,-44.18,2.4,0.08,6.4);
    for(const s of both) {
      b.box('steel',x+s*1.17,y+0.96,-45.27,0.07,0.07,4.3);
      for(const z of [-47.3,-45.2,-43.1]) b.box('steel',x+s*1.17,y,z,0.059,1,0.059);
    }
  }
  scoreboard(b,-16,11,-51,12,'00:54.21');
}
export function natatorium(root,kit) {
  const b=new Venue(kit);
  sportsHall(b,'استخر قهرمانی آزادی','Qahramani Pool',true,'marine');
  swim(b);
  for (const s of both) {
    b.tree(s*22,59,8.7,'cypress');
    flood(b,s*11,59,4.8);
  }
  b.finish(root,pool,true);
}

function hoops(b) {
  b.floor('deep',0,0,35,22,0.112);
  b.floor('maple',0,0,28,15,0.128);
  for (let j=-18;j<=18;j++) b.line(0,0.4*j,28,0.016,0.133,'warm');
  b.line(0,0,0.086,15);
  b.ring('white',0,0,0.156,1.84,1.84,0.084);
  for(const s of both) {
    b.line(14*s,0,0.087,15);
    b.line(0,7.5*s,28,0.087);
    b.floor('marine',s*11.1,0,5.75,4.9,0.14);
    b.ring('white',s*8.2,0,0.153,1.84,1.84,0.082);
    b.ring('white',s*12.4,0,0.153,6.76,6.76,0.083,32,s<0?-PI/2:PI/2,PI);
    for(const k of both) {
      b.line(s*13.2,k*6.72,1.67,0.087);
      b.line(s*11.1,k*2.45,5.8,0.087);
    }
    b.line(s*8.2,0,0.087,4.95);
    b.box('deep',15.3*s,0.14,0,1.21,1.35,1.54);
    beam(b,'steel',[s*15.3,1.45,0],[s*13.2,3.49,0],0.25,0.27);
    b.box('white',s*12.84,2.93,0,0.15,1.14,1.82);
    b.box('deep',s*12.84,2.89,0,0.19,0.12,1.94);
    for (const k of both) b.box('red',s*12.75,3.07,k*0.31,0.03,0.5,0.032);
    b.box('red',s*12.75,3.54,0,0.03,0.038,0.64);
    b.ring('vermilion',s*12.45,0,3.16,0.27,0.27,0.054,20);
    b.lathe('net',s*12.45,0,2.73,[[0.14,0],[0.24,0.42]],14);
  }
  b.ball('orange',1.9,0.255,3.1,0.126);
  scoreboard(b,0,9,-23,10,'74   69');
}
function wrestling(b,training) {
  const n=training?3:2;
  for(let i=0;i<n;i++) {
    const x=(i-(n-1)/2)*(training?14:18), ink=training?'lemon':'blue';
    b.floor(ink,x,0,13,13,0.133);
    b.ring(training?'red':'tangerine',x,0,0.152,4.5,4.5,0.99);
    b.ring(ink,x,0,0.143,3.55,3.55,3.4);
    b.ring('white',x,0,0.159,0.57,0.57,0.1,28);
    for (const s of both) b.line(x+s*5.75,5.75,1,1,0.153,s<0?'red':'deep');
  }
  scoreboard(b,0,8.9,-22.9,8,'04  02');
}
function platform(b) {
  b.floor('deep',0,0,38,27,0.131);
  b.box('slate',0,0.15,-3,12,0.51,8.4);
  b.floor('maple',0,-2,4,4,0.67);
  b.box('deep',0,0.61,-6.8,12,4.9,0.44);
  b.sign(0,3.47,-6.54,10,2.5,'وزنه‌برداری','Weightlifting');
  b.rod('steel',[-1.28,0.96,-1],[1.28,0.96,-1],0.038);
  for (const s of both) for(let j=0;j<4;j++) {
    const key=['red','blue','lemon','green'][j];
    b.rod(key,[s*(0.71+j*0.1),0.96,-1],[s*(0.8+j*0.1),0.96,-1],0.28,0.28,14);
    b.disc(key,s*4.2,-3,0.65+j*0.14,0.41,0.41,0.13,16);
  }
  scoreboard(b,0,9.3,-23,8,'155 KG');
}
export function fiveHall(root,kit,[f,type,fa,en]) {
  const b=new Venue(kit);
  const accent={basket:'tangerine',volley:'turquoise',wrestle:'red',second:'blue',weights:'pista'}[type];
  sportsHall(b,fa,en,false,accent);
  if(type==='basket') hoops(b);
  else if(type==='volley') { volleyball(b,false); scoreboard(b,0,9,-23,9); }
  else if(type==='weights') platform(b);
  else wrestling(b,type==='second');
  b.finish(root,f,true);
}
