import { beam } from '../architecture.js';
import { height } from '../terrain.js';
import { tau } from '../plaza.js';
import { Venue, flood, oval, seats } from './sports-kit.js';
import { point, velo, skate, kart, turns } from './sports-plan.js';

const { cos,sin,PI }=Math;
const both=[-1,1];

function bankHeight(yaw,r) {
  // Ease down to a flush crossing at the south access, including the
  // wheel contact points of riders passing through the same transition.
  const ramp=sin(yaw)<0 ? Math.min(1,Math.max(0,(Math.abs(cos(yaw))*26-5)/10)):1;
  return 0.16+(r-25.4)*(0.117+0.43*sin(yaw)**2)*ramp;
}
function bicycle(parent,kit,jersey) {
  const b=new Venue(kit);
  const hub=(s,t,r)=>[0,0.343+r*cos(t),s*0.56+r*sin(t)];
  for(const s of both) {
    for(let i=0;i<18;i++) {
      const a=i*tau/18,c=a+tau/18;
      b.quad('ink',hub(s,a,0.343),hub(s,c,0.343),hub(s,c,0.286),hub(s,a,0.286));
      if(i%3===0) b.rod('steel',hub(s,a,0.28),hub(s,a,0),0.008,0.008,4);
    }
    b.rod(jersey,hub(s,0,0),[0,0.82,s*0.29],0.035);
    b.rod(jersey,[0,0.82,s*0.29],[0,0.35,-0.03],0.037);
    b.rod('ink',[s*0.1,0.97,-0.24],[s*0.13,0.72,0.16],0.1,0.085,6);
    b.rod('skin',[s*0.13,0.72,0.16],[s*0.12,0.38-s*0.14,0],0.068,0.046,5);
    b.rod('skin',[s*0.15,1.27,0.25],[s*0.19,0.85,0.42],0.057,0.044,5);
  }
  b.rod('steel',[0,0.82,-0.29],[0,0.82,0.29],0.031);
  b.rod('ink',[-0.22,0.85,0.39],[0.22,0.85,0.39],0.03);
  b.rod(jersey,[0,0.98,-0.25],[0,1.28,0.25],0.14,0.19);
  b.ball('skin',0,1.37,0.39,0.118,0.14,0.12,6);
  b.ball('white',0,1.45,0.36,0.134,0.095,0.187,7);
  return b.finish(parent);
}
export function velodrome(parent,kit) {
  const b=new Venue(kit);
  b.floor('grass',0,0,95,140,0.067,6);
  b.floor('walk',0,53,8.5,53,0.1,4.2);
  b.floor('walk',-21,0,6.6,62,0.108,4);
  const sample=(t,r,dy=0)=>{
    const [x,z,yaw]=oval(t,r,34,29);
    return [x,bankHeight(yaw,r)+dy,z];
  };
  for(let i=0;i<120;i++) {
    const a=i*tau/120,c=(i+1)*tau/120;
    const [x,,z]=sample((a+c)/2,26);
    const strip=(key,r,w,y=0)=>b.quad(key,sample(a,r,y),sample(c,r,y),sample(c,r+w,y),sample(a,r+w,y));
    strip('blue',25.4,1.72);
    strip('sand',27.12,7.98);
    for (const [r,key] of [[27.4,'ink'],[28.5,'vermilion'],[31.4,'blue'],[34.6,'white']])
      strip(key,r,0.112,0.026);
    if(z>45 && Math.abs(x)<4.4) continue;
    const la=sample(a,35.1),lb=sample(c,35.1);
    b.quad('bone',[la[0],0,la[2]],[lb[0],0,lb[2]],lb,la);
    beam(b,'white',sample(a,35.1,1.1),sample(c,35.1,1.1),0.085);
    if(i%2===0) b.box('steel',la[0],la[1],la[2],0.085,1.14,0.085);
  }
  for (const s of both) {
    b.quad('white',[-35.1,bankHeight(0,35.1)+0.04,s*0.35],[-26,bankHeight(0,26)+0.04,s*0.35],
      [-26,bankHeight(0,26)+0.04,s*0.086],[-35.1,bankHeight(0,35.1)+0.04,s*0.086]);
    for(const z of [-40,40]) flood(b,s*40,z,18);
  }
  seats(b,-36.95,0,82,13,-1,['deep','ash','blue','ash']);
  seats(b,36.98,0,60,8,1,['vermilion','ash']);
  // Shallow bowed grandstand roof, exposed rear cantilevers.
  for(let i=0;i<8;i++) {
    const roof=t=>[-51+19*t,9+2.2*sin(PI*t)+t,0];
    const [x,y]=roof(i/8),[u,h]=roof((i+1)/8);
    b.quad('bone',[x,y,-42],[x,y,42],[u,h,42],[u,h,-42]);
    for(let v=-40;v<=40;v+=10) beam(b,'slate',[x,y-0.18,v],[u,h-0.18,v],0.26,0.29);
  }
  for(let v=-40;v<=40;v+=10) {
    b.box('slate',-49,0,v,0.35,9.3,0.35);
    b.box('lamp',-34,9.92,v,0.53,0.15,3.8);
  }
  b.box('deep',-32,8.7,0,0.38,2.7,57);
  b.sign(-31.78,10.05,0,13.8,2.69,'پیست دوچرخه‌سواری آزادی','Azadi Velodrome',undefined,PI/2);
  for (const s of both) {
    b.sign(-31.78,10.05,s*19.5,9,2.3,'آزادی   •   تهران','00:21.34','clock',PI/2);
    b.flagpole(-18,s*34,8,1.95);
    for(const z of [8,17,26]) {
      const v=s*z;
      for (const a of both) b.box('steel',13,0,v+a*3.86,0.099,2.4,0.099);
      for(let j=0;j<7;j++){
        const x=11+j*0.64,u=x+0.64;
        const y=k=>2.3+0.5*sin(PI*k/7);
        b.quad(z===17?'vermilion':'pista',[x,y(j),v-4],[x,y(j),v+4],
          [u,y(j+1),v+4],[u,y(j+1),v-4]);
      }
    }
  }
  b.finish(parent,velo);
  const team=['red','turquoise','tangerine','deep'].map(key=>bicycle(parent,kit,key));
  return t=>{
    for(const [i,m] of team.entries()){
      const r=28.8+i*0.83;
      const [x,z,yaw]=oval(t*0.00027+i*0.089,r,34,29);
      const [a,c]=point(velo,x,z);
      m.position.set(a,height(a,c)+bankHeight(yaw,r)+0.044,c);
      m.rotation.set(0,velo.angle+yaw,0.11+0.36*sin(yaw)**2,'YXZ');
    }
  };
}

export function ovalStrip(b,key,r,d,w,y=0.127,n=84) {
  const p=(i,a)=>{
    const [x,z]=oval(i*tau/n,a,d,r);
    return [x,y,z];
  };
  for(let i=0;i<n;i++) b.quad(key,p(i,r),p(i+1,r),p(i+1,r+w),p(i,r+w));
}
export function skating(parent,kit) {
  const b=new Venue(kit);
  b.floor('grass',0,0,53,103,0.075,4.5);
  ovalStrip(b,'blue',12,30,7.9);
  ovalStrip(b,'turquoise',12,30,1.6,0.141);
  for(const r of [12,13.6,16.3,19.5]) ovalStrip(b,'white',r,30,0.11,0.16);
  for (const s of both) {
    b.line(16*s,-13,7.3,0.18,0.17);
    b.line(16*s,-14,7.3,0.18,0.17);
    for(const z of [-32,32]) flood(b,21*s,z,10.8);
    for(let i=-6;i<=6;i++){
      const z=4*i;
      b.box('white',s*11.4,0.08,z,0.32,0.12,0.32);
      b.rod('tangerine',[s*11.4,0.19,z],[s*11.4,0.48,z],0.15,0.04,6);
    }
  }
  b.board(0,-24,8,'پیست اسکیت آزادی','Azadi Skating Track');
  b.flagpole(6,-24,7.4);
  b.flagpole(-6,-24,7.4);
  b.finish(parent,skate);
}

function racer(parent,kit,key) {
  const b=new Venue(kit);
  b.box('ink',0,0.18,0,1.36,0.11,2.11);
  b.box(key,0,0.24,0.89,1.41,0.26,0.38);
  b.box(key,0,0.27,0.45,0.48,0.29,0.63);
  b.box(key,0,0.23,-0.84,1.2,0.28,0.38);
  b.box('white',0,0.48,0.9,0.65,0.06,0.37);
  for (const s of both) for(const z of [-0.62,0.62]) {
    b.box('ink',s*0.61,0.1,z,0.28,0.41,0.44);
    b.box('steel',s*0.75,0.199,z,0.045,0.18,0.18);
  }
  b.rod(key,[0,0.31,-0.27],[0,0.84,-0.22],0.23,0.18);
  for (const s of both) b.rod('ink',[s*0.16,0.77,-0.22],[s*0.16,0.69,0.21],0.066);
  b.ball('white',0,1,-0.22,0.188,0.2,0.197,8);
  b.ball('ink',0,1.02,-0.124,0.19,0.094,0.128,8);
  return b.finish(parent);
}
export function circuit(parent,kit) {
  const b=new Venue(kit);
  let length=0;
  const track=turns.map(([x,z],i)=>{
    const [a,c]=turns[(i+1)%turns.length],d=Math.hypot(a-x,c-z);
    const u=(a-x)/d,v=(c-z)/d;
    const at=(l,r,h)=>[x-kart.x+l*u-r*v,h,z-kart.z+l*v+r*u];
    const start=length;
    length+=d;
    const y=0.091+(i%3)*0.004;
    b.quad('slate',at(-1.6,-4,y),at(-1.6,4,y),at(d+1.6,4,y),at(d+1.6,-4,y));
    for (const s of both) for(let j=0;j<Math.ceil(d/2);j++) {
      const l=j*2,k=Math.min(d,l+2);
      b.quad((i+j)%2?'white':'red',at(l,3.54*s,0.128),at(l,4.17*s,0.128),
        at(k,4.17*s,0.128),at(k,3.54*s,0.128));
    }
    if (i===2) {
      for(let j=0;j<12;j++) for(let k=0;k<2;k++) {
        const r=-3.6+j*0.6,l=8+k*0.6;
        b.quad((j+k)%2?'white':'ink',at(l,r,0.145),at(l+0.6,r,0.145),
          at(l+0.6,r+0.6,0.145),at(l,r+0.6,0.145));
      }
      for(const s of both) {
        const [px,,pz]=at(8,s*4.8,0);
        b.box('ink',px,0,pz,0.23,5.1,0.23);
      }
      beam(b,'ink',at(8,-5,4.58),at(8,5,4.58),0.29,1.48);
      const [px,,pz]=at(7.81,0,0);
      b.sign(px,4.58,pz,7.9,1.42,'پیست کارتینگ آزادی','Azadi Karting',undefined,Math.atan2(-u,-v));
    }
    return {start,d,x,z,u,v};
  });
  for(const [x,z] of [[-60,-19],[48,-1],[-13,73],[41,-77]]) flood(b,x,z,12);
  b.finish(parent,kart);
  const cars=['tangerine','red','blue','pista'].map(key=>racer(parent,kit,key));
  return t=>{
    for(const [i,m] of cars.entries()) {
      const l=(t*0.012+length*i/4)%length;
      const h=track.findLast(seg=>seg.start<=l);
      const x=h.x+h.u*(l-h.start), z=h.z+h.v*(l-h.start);
      m.position.set(x,height(x,z)+0.074,z);
      m.rotation.y=Math.atan2(h.u,h.v);
    }
  };
}
