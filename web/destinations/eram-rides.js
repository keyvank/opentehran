import * as T from '../vendor/three.module.min.js';
import { height } from '../terrain.js';
import { tau } from '../plaza.js';
import { rides } from './eram-plan.js';
import { Fair, both, canopy, group, instances, lamps, radial, tones } from './eram-workshop.js';

const { cos,sin,PI } = Math;
const colours = [0xff4a59,0x33c6ff,0xffcf45,0x19f0cc,0xff75b9,0x96aaff].map(c=>new T.Color(c));

function platform(b,name,w,d) {
  const tone = ['train','star','spin','wheel','ship'].includes(name) ? 'ruby' : 'teal';
  if (d) {
    b.box('navy',0,-3,0,2*w,2.88,2*d);
    b.box(tone,0,-0.12,0,2*w,0.12,2*d);
    b.floor('silver',0,0,2*w-0.45,2*d-0.45,0.012);
  } else {
    b.disc('navy',0,0,-2,w,w,1.9);
    b.disc(tone,0,0,-0.1,w,w,0.12);
    b.ring('ivory',0,0,0.026,w-0.2,w-0.2,0.35);
  }
  const fence = (p,q) => {
    b.box('silver',p[0],0,p[1],0.07,0.96,0.07);
    for (const y of [0.32,0.94])
      b.pole(y>0.5?'ivory':'gold',[p[0],y,p[1]],[q[0],y,q[1]],0.04,0.04,4);
  };
  if (d) {
    for (const s of both) for (const [a,f,swap] of [[w,d,false],[d,w,true]]) {
      const count=Math.ceil(a*0.94);
      const p=i=>swap?[s*(f-0.06),a*(2*i/count-1)]:[a*(2*i/count-1),s*(f-0.06)];
      for (let i=0;i<count;i++) fence(p(i),p(i+1));
    }
  } else {
    const p=i=>[(w-0.06)*cos(tau*i/32),(w-0.06)*sin(tau*i/32)];
    for (let i=0;i<32;i++) fence(p(i),p(i+1));
  }
  const size=Math.min(6,w*0.72);
  for (const s of both) {
    const z=s*(d||w);
    b.box('gold',0,0.29,z,size+0.18,size/4+0.15,0.16);
    b.sign(name,0,0.365+size/8,z+s*0.093,size,size/4,s<0);
    for (let k=-4;k<=4;k++) b.bulb('!warm',size*k/9,0.51+size/4,z,0.079);
  }
}

function seat(b,x,y,z,tone,rider=false) {
  b.box(tone,x,y,z,0.6,0.19,0.65);
  b.box('navy',x,y+0.14,z-0.26,0.56,0.74,0.13);
  if (rider) {
    b.box('sky',x,y+0.19,z,0.39,0.47,0.27);
    b.ball('brown',x,y+0.8,z,0.14,0.166,0.14,5);
    for (const s of both) b.box('dark',x+s*0.12,y-0.31,z+0.39,0.14,0.55,0.15);
  }
  for (const s of both) b.box(tone,x+s*0.27,y+0.18,z,0.066,0.28,0.42);
  b.box('gold',x,y+0.43,z+0.28,0.68,0.057,0.067);
}

function wheel(b,parent) {
  const hub=26.4, r=22.5, n=36, wheel=group(parent,0,hub);
  for (const s of both) for (const j of both) {
    b.box('silver',s*10.4,0,j*4.85,2.82,1.15,2.12);
    b.pole('ivory',[s*10.4,0.48,j*4.85],[0,hub,j*2.7],0.59,0.35,9);
    b.pole('!warm',[s*10.4,1,j*5.31],[0,hub,j*3.06],0.068);
    b.pole('white',[s*4.1,16,j*3.52],[-s*9,1,j*4.8],0.102);
    b.pole('teal',[s*10.4,1.1,j*4.85],[s*10.4,1.1,-j*4.85],0.12);
  }
  b.pole('dark',[0,hub,-3],[0,hub,3],0.87,0.87,16);
  const frame=new Fair(b.materials);
  const p=(i,a,z)=>[a*cos(i*tau/n),a*sin(i*tau/n),z];
  for (let i=0;i<n;i++) {
    for (const s of both) {
      const z=1.36*s;
      for (const a of [r,r-1.6]) frame.pole('ivory',p(i,a,z),p(i+1,a,z),0.122);
      frame.pole('gold',p(i,r,z),p(i+1,r-1.6,z),0.066);
      frame.pole('white',p(i+2,1.3,z),p(i,r,z),0.073);
      frame.pole('silver',p(i-2,1.3,z),p(i,r-1.6,z),0.052);
      frame.pole(lamps[(i>>1)%4],p(i,3,z*1.08),p(i,r-1.6,z*1.08),0.053);
      for (const a of [r-0.3,r-1.39,9.3+2*(i%2)]) {
        const c=a<12 ? 9.3+2*((i+1)%2) : a;
        frame.pole(a<12?'!mint':'!warm',p(i,a,z*1.1),p(i+1,c,z*1.1),0.064);
      }
    }
    frame.pole('navy',p(i,r,-1.59),p(i,r,1.59),0.092);
  }
  for (const s of both) {
    frame.pole('ruby',[0,0,s*1.64],[0,0,s*3.25],2.42,2,24);
    for (let i=0;i<12;i++)
      frame.quad('!warm',p(i*3-1,1,s*3.27),p(i*3,2,s*3.27),p(i*3+1,1,s*3.27),[0,0,s*3.27]);
    frame.ball('!white',0,0,3.31*s,1.05,1.05,0.22,12);
  }
  frame.finish(wheel);
  // The axle orbits with the rim; cabins hang upright in the world frame.
  const cabins=instances(b,parent,n,m=>{
    m.lathe('white',0,0,-2.93,[[0,0],[0.65,0],[1.13,0.52],[1.1,1.01]],10,0.88);
    m.disc('ivory',0,0,-1.99,1.16,1.02,0.084,10);
    m.box('dark',0,-1.91,0,1.43,0.38,0.49);
    m.lathe('white',0,0,-0.78,[[1.25,0],[1.16,0.16],[0.68,0.37],[0,0.37]],10,0.88);
    for (const s of both) {
      m.box('silver',0,-1.9,s*0.93,0.13,1.96,0.102);
      for (const j of both) m.box('silver',s*0.81,-1.96,j*0.59,0.058,1.31,0.055);
    }
    m.ring('!white',0,0,-0.79,1.25,1.1,0.115,10);
  });
  return t=>{
    const angle=t*0.071;
    wheel.rotation.z=angle;
    cabins((m,i)=>{
      const u=i*tau/n+angle;
      m.position.set(r*cos(u),hub+r*sin(u),0);
      m.rotation.z=0.024*sin(t*1.32+i);
      return colours[i%6];
    });
  };
}

function tower(b,parent,small) {
  const h=small ? 31 : 48, n=small?8:4;
  for (let j=0;j<n;j++) {
    const a=PI/n+j*tau/n, u=a+tau/n;
    b.pole(small?'sun':'ruby',radial(a,1.42),radial(a,1.42,h),0.19,0.19,7);
    b.pole(lamps[j%4],radial(a,1.63,0.5),radial(a,1.63,h),0.06);
    for (let k=0;k<h;k+=3) {
      b.pole('ivory',radial(a,1.42,k),radial(u,1.42,k),0.066);
      b.pole('silver',radial(a,1.42,k),radial(u,1.42,k+3),0.068);
      b.bulb('!white',...radial(a,1.69,k+1.5),0.12);
    }
  }
  b.lathe('gold',0,0,h-1,[[1.51,0],[3,1],[3,1.93],[0.48,2.87],[0,3.1]],20);
  for (let i=0;i<24;i++) b.pole(lamps[i%4],radial(i*tau/24,3.04,h),radial(i*tau/24,3.04,h+1),0.106);
  b.ball('!red',0,h+3.1,0,0.24);
  const q=new Fair(b.materials), car=group(parent);
  q.lathe('red',0,0,0,[[1.85,0],[3.32,0.33],[3.45,0.62],[1.85,0.62]],24);
  q.ring('!pink',0,0,0.638,3.45,3.45,0.19,24);
  for (let j=0;j<20;j++) {
    const a=j*tau/20;
    q.at(...radial(a,2.84,0.62),PI/2-a,()=>seat(q,0,0,0,j%2?'sun':'red',j%3===0));
    q.bulb('!warm',...radial(a,3.43,0.53),0.12);
  }
  q.finish(car);
  return t=>{
    const f=(t/(small?18:24)+(small?0.33:0))%1;
    const rise=small ? (1-cos(f*tau))*0.5 : f<0.6 ? 0.5-0.5*cos(PI*f/0.6) :
      f<0.72 ? 1 : f<0.86 ? 1-((f-0.72)/0.14)**2 : 0.08*sin((f-0.86)*PI/0.14);
    car.position.y=1.2+(h-4.8)*rise;
    car.rotation.y=small ? t*0.68 : 0;
  };
}

function merry(b,parent,horses) {
  const h=horses?5.3:10.4;
  const cap=group(parent,0,h), q=new Fair(b.materials);
  b.lathe('gold',0,0,0,[[2.6,0],[2.12,0.86],[1.6,1.75],[1.22,h-2],[2.5,h]],16);
  for (let i=0;i<12;i++)
    b.pole(lamps[i%4],radial(i*tau/12,1.66,1.45),radial((i+1)*tau/12,1.46,h-1.7),0.055);
  const r=horses?7.53:5.8;
  canopy(q,0,0,0,r,2.55,horses?'ruby':'amber',24);
  for (let i=0;i<24;i++) {
    const a=i*tau/24;
    q.pole('gold',radial(a,0.32,0),radial(a,r,0),0.074);
    q.pole(i%2?'!warm':'!pink',radial(a,r,0),radial(a,0.76,2.55),0.058);
    q.bulb('!warm',...radial(a,r,0),0.168);
  }
  if (horses) {
    q.disc('ochre',0,0,0.04-h,r,r,0.38);
    for (let i=0;i<16;i++) {
      const a=i*tau/16, d=i%2?6.4:4.7;
      q.pole('gold',radial(a,d,0.46-h),radial(a,d,0),0.049);
    }
  }
  q.finish(cap);
  const row=instances(b,cap,16,m=>{
    if (horses) {
      m.ball('ivory',0,0,0,0.86,0.4,0.31,8);
      m.pole('ivory',[0.38,0,0],[0.78,0.74,0],0.36,0.225,7);
      m.pole('brown',[0.31,0.21,0],[0.67,0.92,0],0.21,0.09);
      m.ball('ivory',0.91,0.69,0,0.43,0.22,0.218,7);
      m.ball('ruby',-0.04,0.2,0,0.39,0.25,0.37,7);
      m.pole('hickory',[-0.7,0.13,0],[-1.27,-0.56,0],0.17,0.081);
      for (const s of both) {
        m.pole('ivory',[0.66,0.7,s*0.09],[0.71,1.11,s*0.13],0.119,0.01);
        m.bulb('black',0.98,0.737,0.216*s,0.061);
        for (const j of both) m.pole('ivory',[j*0.44,0,0.19*s],[j*(0.72+s*0.23),-0.88,0.19*s],0.139,0.067);
      }
    } else {
      for (const s of both) m.pole('dark',[0,0,s*0.08],[0,-6.8,s*0.29],0.029,0.029,4);
      m.box('white',0,-6.94,0,0.75,0.19,0.69);
      m.box('white',0.32,-6.79,0,0.102,0.67,0.66);
      m.box('silver',-0.29,-6.46,0,0.054,0.064,0.77);
    }
  });
  return t=>{
    cap.rotation.y=t*(horses?0.44:1.04);
    row((m,i)=>{
      const a=i*tau/16;
      if (horses) {
        const r=i%2?6.4:4.7;
        m.position.set(cos(a)*r,-h+1.94+0.31*sin(i*1.7+t*2.9),sin(a)*r);
        m.rotation.y=PI/2-a;
      } else {
        m.position.set(cos(a)*4.84,0,sin(a)*4.84);
        m.rotation.set(0,-a,0.64+0.126*sin(t*0.54+i*0.23),'YXZ');
        return colours[i%6];
      }
    });
  };
}

function coaster(b,parent,small) {
  // An arc-length parameter is shared by the sleepers and every bogie.
  // The two lines have different runs, lift hills, dips and station straights.
  const points=small ? [
    [-14,3,4], [-5,1.15,6], [7,1.15,6], [14,3,3], [14,6,-3],
    [6,8,-6], [0,3,-4], [-6,2.4,-5], [-14,4,-5], [-15.6,4.7,-1],
  ] : [
    [-20,4,3], [-16,2,7], [-8,1.3,8], [5,1.3,8], [15,2,7],
    [20,4,3], [20,6,-3], [16,8,-7], [5,14,-8], [-1,15,-8],
    [-12,4,-8], [-19,4.1,-5], [-21,5.6,-1], [-16,7,2], [-7,6,0],
    [4,3,-1], [11,5,0], [8,7.3,4], [-4,10,5], [-15,8.4,4],
  ];
  const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)),true);
  const len=curve.getLength(), n=small?72:120;
  const tone=small?'ruby':'leaf';
  const section=i=>{
    const t=(i%n)/n, a=curve.getPointAt(t), dir=curve.getTangentAt(t);
    const l=Math.hypot(dir.x,dir.z);
    return (s,h=0)=>[a.x-s*dir.z/l,a.y+h,a.z+s*dir.x/l];
  };
  for (let i=0;i<n;i++) {
    const p=section(i), q=section(i+1);
    for (const s of both) {
      b.pole(tone,p(s*0.72),q(s*0.72),0.128);
      if (s===1) b.pole(small?'!pink':'!mint',p(0.82),q(0.82),0.062);
    }
    b.pole('silver',p(0,-0.45),q(0,-0.45),0.14);
    b.pole('ivory',p(-0.88,-0.1),p(0.88,-0.1),0.089);
    b.pole(tone,p(0,-0.1),p(0,-0.5),0.124);
    // Leave the return crossing and the low station run free of columns.
    const [x,y,z]=p(0);
    if (i%4 || (!small && y>5 && z>1 && x<-9)) continue;
    for (const s of both) {
      const foot=p(s*1.25,-y);
      b.pole(small?'sun':'ivory',foot,p(s*0.56,-0.17),0.149,0.105);
      if (y>4) b.pole('silver',foot,p(-s*0.66,-0.7),0.061);
    }
  }
  const z=small?6:8;
  b.box('steel',0,0,z+1.94,12,1.34,1.62);
  for (const x of [-5,0,5]) b.box('blue',x,1.3,z+2.42,0.14,2.65,0.12);
  b.box('blue',0,3.9,z+1.93,12.76,0.19,2.53);
  b.box('!warm',0,3.91,z+3.21,12.76,0.087,0.079);
  const cars=instances(b,parent,small?5:6,m=>{
    m.box('black',0,0.03,0,1.28,0.35,1.45);
    m.floor('navy',0,0,1.28,1.45,0.025);
    if (small) {
      m.lathe('white',0,0,0.36,[[0.74,0],[1,0.36],[0.99,0.83]],12);
      m.ring('gold',0,0,1.21,1,1,0.19,12);
    } else {
      m.box('white',0,0.37,0,1.79,0.48,1.98);
      for (const s of both) m.box('!warm',0.85*s,0.58,0,0.119,0.106,1.95);
    }
    for (const s of both) seat(m,s*0.35,0.79,0,'red',s===1);
  });
  return t=>cars((m,i)=>{
    const u=((t*(small?5.3:10.1)+(small?i*len/5:-i*2.27))%len+len)%len/len;
    const v=curve.getTangentAt(u);
    m.position.copy(curve.getPointAt(u));
    m.rotation.set(small?0:-Math.asin(v.y),small?i+t*1.64:Math.atan2(v.x,v.z),0,'YXZ');
    return small?colours[i]:colours[0];
  });
}

function pendulum(b,parent,ship) {
  const h=ship?14.5:17, d=ship?3.65:6.16;
  for (const s of both) {
    for (const k of both) {
      b.pole(ship?'silver':'sun',[s*7.55,0,k*d],[0,h,k*(d-0.67)],0.43,0.3,8);
      b.pole('!warm',[s*7.55,0,k*(d+0.39)],[0,h,k*(d-0.31)],0.057);
      b.box('navy',s*7.55,0,d*k,1.23,1.64,1.05);
    }
    b.ball('gold',0,h,s*d,1.28,1.28,0.37,10);
    b.ball('!pink',0,h,s*(d+0.27),0.77,0.77,0.24,10);
  }
  b.pole('navy',[0,h,-d],[0,h,d],0.48);
  const arm=group(parent,0,h), q=new Fair(b.materials);
  let spinner;
  if (ship) {
    for (const s of both) for (const j of both) {
      q.pole('steel',[s*5.83,-11.65,j*1.88],[0,0,j*1.88],0.137);
      q.pole('!sky',[s*5.68,-11.65,j*1.89],[0,0,j*1.89],0.048);
    }
    const ribs=[[-9,0.08,4.3],[-7,1.39,2.5],[-5,1.96,2],[-2,2.02,1.78],
      [2,2.02,1.78],[5,1.96,2],[7,1.39,2.5],[9,0.08,4.3]];
    for (let i=1;i<ribs.length;i++) for (const s of both) {
      const p=(j,f)=>[ribs[j][0],-13.4+ribs[j][2]*(0.17+0.83*f),s*(0.29+0.71*f)*ribs[j][1]];
      for (const [f,k,tone] of [[0,0.6,'brown'],[0.6,0.8,'hickory'],[0.8,1,'ruby']])
        q.quad(tone,p(i-1,f),p(i,f),p(i,k),p(i-1,k));
      q.pole('!warm',p(i-1,1),p(i,1),0.073);
      q.quad('oak',p(i,1),p(i-1,1),[ribs[i-1][0],p(i-1,1)[1],0],[ribs[i][0],p(i,1)[1],0]);
    }
    for (let j=-4;j<=4;j++) {
      const x=j*1.34, y=-11.63+0.021*x*x;
      q.box('navy',x,y,0,0.24,0.77,3.17);
      for (const s of both) q.ball(j%2?'gold':'!warm',x,y-0.48,2*s,0.29,0.29,0.11,7);
    }
  } else {
    q.pole('teal',[0,0,0],[0,-14,0],0.85,0.58,8);
    for (const s of both) q.pole('!mint',[0,0,s*0.84],[0,-14,s*0.59],0.092);
    const m=new Fair(b.materials);
    spinner=group(arm,0,-14);
    m.lathe('amber',0,0,0,[[0,-0.59],[3.72,-0.34],[4.32,0.21],[0,0.25]]);
    for (let j=0;j<24;j++) {
      const t=j*tau/24;
      m.at(...radial(t,3.91,0.25),PI/2-t,()=>seat(m,0,0,0,j%2?'red':'amber',j%4===0));
      m.bulb(lamps[j%4],...radial(t,4.29,0.13),0.171);
    }
    m.finish(spinner);
  }
  q.finish(arm);
  return t=>{
    arm.rotation.z=sin(t*(ship?0.84:0.73))*(ship?0.98:1.45);
    if (spinner) spinner.rotation.y=t*1.15;
  };
}

function star(b,parent) {
  b.pole('sun',[0,0,-2],[0,15,-1],1.28,0.78,8);
  b.pole('dark',[0,15,-1],[0,15,1],0.67);
  for (const s of both) b.pole('ruby',[s*4.6,0,-2],[0,13,-1],0.42,0.22);
  const rotor=group(parent,0,15,1), q=new Fair(b.materials);
  for (let i=0;i<6;i++) {
    const p=(r,v=0,z=0)=>[r*cos(i*PI/3)-v*sin(i*PI/3),r*sin(i*PI/3)+v*cos(i*PI/3),z];
    q.pole('gold',p(0),p(10.43),0.84,0.52,6);
    q.pole(lamps[i%4],p(1,0,0.77),p(10,0,0.52),0.118);
    for (let j=0;j<6;j++) {
      const r=7+j*0.89;
      q.pole('ruby',p(r,-0.45,0.58),p(r,0.46,0.58),0.391);
      q.pole('navy',p(r,-0.29,0.95),p(r,0.27,0.95),0.31);
      q.bulb('!warm',...p(r,-0.38,1.05),0.154);
      for (const s of both) q.pole('gold',p(r+s*0.18,0.28,1.16),p(r+s*0.18,-0.16,1.26),0.067);
    }
  }
  q.ball('!warm',0,0,0.51,1.27);
  q.finish(rotor);
  return t=>{ rotor.rotation.z=t*0.86; };
}

function dodgems(b,parent) {
  for (const s of both) {
    for (let j=-2;j<=2;j++) {
      b.box('blue',j*5.95,0,s*7.65,0.194,5,0.194);
      b.box('!sky',j*5.95,1,s*7.76,0.072,3.72,0.058);
    }
    b.box('gold',0,4.77,s*8,25.64,0.83,0.18);
    b.sign('cars',0,5.2,s*8.112,6.52,1.41,s<0);
  }
  for (let i=-6;i<=6;i++) {
    b.box(i%2?'ruby':'ivory',i*1.98,5,0,1.98,0.45,16);
    b.box(lamps[(i+6)%4],i*1.98,4.84,0,0.153,0.2,15);
    b.floor('navy',i*1.98,0,1.98,16,4.98);
  }
  const cars=instances(b,parent,9,m=>{
    m.disc('black',0,0,0.081,0.87,1.18,0.287,10);
    m.lathe('white',0,0,0.36,[[0.79,0],[0.76,0.3],[0.62,0.45],[0.42,0.42]],10,1.4);
    m.box('dark',0,0.47,-0.28,0.77,0.74,0.24);
    m.pole('navy',[0,0.59,-0.88],[0.11,4.86,-0.88],0.022);
    for (const s of both) m.bulb('!white',s*0.37,0.61,0.95,0.14);
  });
  return t=>cars((m,i)=>{
    const a=t*0.68+tau*i/9+0.068*sin(t+i);
    m.position.set((9.54+0.53*sin(3*a))*cos(a),0,4.9*sin(a));
    m.rotation.y=Math.atan2(-9.54*sin(a),4.9*cos(a));
    return colours[i%6];
  });
}

const builds={
  wheel, drop:tower, tower, swings:merry, horses:merry, train:coaster, spin:coaster,
  ship:pendulum, frisbee:pendulum, star, cars:dodgems,
};
export function ride(b,parent,name) {
  const [x,z,w,d,a=0]=rides[name];
  let base=height(x,z);
  for (const i of both) for (const j of both)
    base=Math.max(base,height(x+i*w*cos(a)+j*(d||w)*sin(a),z-i*w*sin(a)+j*(d||w)*cos(a)));
  base+=0.28;
  const g=group(parent,x,base,z,a);
  let update;
  b.at(x,base,z,a,()=>{
    platform(b,name,w,d);
    update=builds[name](b,g,name==='horses'||name==='tower'||name==='spin'||name==='ship');
  });
  b.floor('shadow',x,z,2.9*w,3*(d||w),0.169);
  b.floor('pool',x,z+(d||w),16,16,0.175);
  return update;
}
