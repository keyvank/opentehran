import { beam } from '../architecture.js';
import { tau } from '../plaza.js';
import { twins, poets, tables } from './mellat-plan.js';

const { cos, sin, PI } = Math;
function spout(b, x, z, y, u, v, h) {
  const p = i => [x + u*i/7, y+4*h*i/7*(1-i/7), z+v*i/7];
  for (let j=0;j<7;j++) b.rod('spray',p(j),p(j+1),0.047,0.06,4);
  b.ball('led',x,y,z,0.084,0.052,0.084,4);
}

// Two ribbons of polished bronze fold into an open tulip; the spaces
// between the petals keep the long view up the water garden.
function tulip(b, x, z, size) {
  b.lathe('bronze',x,z,0.1,[[1.27,0],[1.27,0.44],[0.83,0.57],[0.35,0.62]],16);
  b.rod('brass',[x,0.69,z],[x,0.7+size*0.68,z],0.14,0.087);
  for (let j=0;j<6;j++) {
    const p=(i,s) => {
      const a=i/12, t=j*PI/3+0.6*a, r=size*(0.182*sin(a*PI)+0.089*a);
      const w=s*size*0.145*sin(a*PI);
      return [x+r*cos(t)-w*sin(t),0.6+size*a*(1+0.09*cos(j*PI)),z+r*sin(t)+w*cos(t)];
    };
    for (let i=0;i<12;i++) {
      b.quad(j%2?'brass':'copper',p(i,-1),p(i,1),p(i+1,1),p(i+1,-1));
      b.rod('apricot',p(i,1),p(i+1,1),0.028,0.028,4);
    }
  }
}

export function gate(q) {
  const b = q.site('gate');
  b.floor('/porcelain',0,-24,24,81,0.093,4);
  b.floor('/pavers',0,19,23,10,0.08,4);
  for (const s of twins) {
    b.strip('pavers',[s*3.1,-64],[s*3.1,15],0.5,0.107);
    b.strip('pavers',[s*8.6,-64],[s*8.6,15],0.55,0.119);
    const x = 8*s;
    b.box('slate',x,0,1,6.12,2.1,1.22);
    b.box('brass',x,2.1,1,6.2,0.09,1.31);
    b.sign(x,1.23,1.63,5.97,1.66,s>0?'بوستان ملت':'باغ تندیس‌ها',
      s>0?'M E L L A T   P A R K':'SCULPTURE  GARDEN');
    b.bed(x,2.7,3.8,1.2,s>0?'rose':'saffron',23);
    b.bed(x,7.15,3.4,1.25,s>0?'saffron':'rose',22);
    for (let i=0;i<7;i++) {
      const z=8-i*10.4;
      b.tree(13.4*s,z,13+2*sin(i),'plane');
      if (i!==1) b.lamp(10.3*s,z);
      if (i>1) {
        b.bench(8.04*s,z+1.6,s*PI/2);
        b.bed(9.9*s,z-4.8,1.55,3.21,i%2?'rose':'purple',16);
        b.tree(14.03*s,z-4.8,7.6,'cypress');
      }
    }
    // The historic Valiasr promenade continues north and south.
    for (let i=0;i<14;i++) {
      const u=(i*8+18)*s, v=13-u*0.112;
      b.tree(u,v,12+2*cos(i*4),'plane');
      if (i%2===0) b.lamp(u,v-3.1);
      if (i%3===0) b.bench(u,v-5,PI);
    }
  }
  for (const z of [-21,-43]) {
    b.box('slate',0,0.08,z,4.84,0.36,8.9);
    b.box('poolTile',0,0.43,z,4.35,0.032,8.38);
    for (const s of twins) for (let i=-1;i<=1;i++) spout(b,s*1.95,z+2.42*i,0.49,-1.69*s,0,1.39);
  }
  for (const z of [-3,-32]) {
    b.bed(0,z,2.47,2.75,z===-3?'rose':'saffron',18);
    tulip(b,0,z,z===-3?4.7:3.2);
    b.floor('lampPool',0,z,13,13,0.153);
  }
  b.commit();
}

function bust(b, i) {
  const x = i%2 ? 11 : -11, z=12-(i>>1)*8;
  const hair = i===6 || i===7 ? 'bronze' : 'patina';
  b.box('slate',x,-0.05,z,1.58,0.42,1.58);
  b.box('porcelain',x,0.37,z,1.24,1.32,1.24);
  b.box('sand',x,1.69,z,1.5,0.12,1.5);
  b.sign(x,1.16,z+0.64,1.14,0.43,...poets[i],0,'#493d2d');
  b.sign(x-0.64*Math.sign(x),1.16,z,1.14,0.43,...poets[i],Math.sign(x)*PI/2,'#493d2d');
  b.lathe('bronze',x,z,1.79,[[0.4,0],[0.56,0.23],[0.49,0.35],[0.22,0.48],[0.19,0.65]],10,0.6);
  b.ball('bronze',x,2.59,z,0.287,0.381,0.278);
  b.rod('bronze',[x,2.71,z+0.23],[x,2.54,z+0.334],0.045,0.062,6);
  for (const s of twins) {
    b.rod(hair,[x+0.032*s,2.68,z+0.25],[x+0.174*s,2.71,z+0.21],0.021);
    b.rod('patina',[x,1.95,z+0.32],[x+0.34*s,2.21,z+0.11],0.052);
  }
  if (i<6) {
    b.lathe(hair,x,z+0.112,2.089,[[0.064,0],[0.22,0.176],[0.245,0.39]],8,0.86);
    for (let j=0;j<3;j++)
      b.ball(hair,x+0.032*sin(i+j),2.83+j*0.108,z,0.362-j*0.024,0.123,0.323,8);
  } else b.ball(hair,x,2.87,z-0.076,0.311,0.17,0.27,9);
}

function mother(b) {
  b.bed(0,-30,3.8,3.04,'rose',12);
  b.disc('slate',0,-30,-0.27,2.3,2.3,1.17,24);
  b.disc('blush',0,-30,0.86,2.04,2.04,0.21,24);
  b.sign(0,0.63,-27.665,1.74,0.46,'مادر','MOTHER',0,'#324146');
  // An abstract stone group: a sweeping garment enclosing a child.
  const p = (t,i) => {
    const [r,h,dx,dz] = [[1.72,1.08,-0.2,0],[1.42,1.83,-0.13,0],[0.97,3.06,-0.19,0],
      [1.01,3.6,-0.29,0],[0.87,4.39,-0.48,0.08],[0.72,4.92,-0.46,0.14],
      [0.47,5.36,-0.28,0.22],[0.05,5.58,-0.14,0.27]][i];
    return [dx+cos(t)*r,h,-30+dz+0.78*r*sin(t)];
  };
  for (let j=0;j<28;j++) for (let i=0;i<7;i++) {
    const t=j*tau/28, a=t+tau/28;
    b.quad(i<4 && j%3===0?'sand':'chalk',p(t,i),p(a,i),p(a,i+1),p(t,i+1));
  }
  b.ball('blush',-0.08,4.76,-29.44,0.45,0.52,0.44);
  b.ball('sand',0.66,3.19,-29.25,0.57,0.86,0.51);
  b.ball('chalk',0.65,4.02,-29.27,0.41,0.477,0.43);
  b.rod('chalk',[-1.16,4.01,-29.97],[-0.82,3.06,-29.01],0.31,0.34,10);
  b.rod('chalk',[-0.82,3.06,-29.01],[0.93,2.91,-28.91],0.34,0.23,10);
  b.rod('chalk',[0.19,4.04,-30.31],[1.3,3.1,-29.27],0.34,0.29,10);
  b.rod('chalk',[1.3,3.1,-29.27],[0.18,2.78,-29.01],0.29,0.19,10);
}

export function cascade(q) {
  const b = q.site('falls');
  b.floor('/porcelain',0,-2,25,70,0.089,3);
  b.floor('/pavers',0,-29,32,14,0.111,3);
  b.strip('walk',[0,30],[-2,119],14,0.077);
  // Broad terraced chadar between the two gently sloped, walkable wings.
  for (let j=0;j<8;j++) {
    const z=13.45-j*4.02, y=0.32+j*0.176;
    b.box('slate',0,-0.2,z,11.06,y+0.24,4.023);
    b.box('poolTile',0,y+0.04,z,10.48,0.016,4.024);
    if (j) {
      b.box('spray',0,y-0.136,z+2.035,9.68,0.211,0.17);
      b.box('led',0,y-0.145,z+2.126,9.4,0.057,0.07);
    }
    for (const s of twins) {
      b.box('sand',s*5.41,-0.12,z,0.48,y+0.34,4.04);
      spout(b,s*4.76,z,y+0.076,-s*4.17,0,1.22+0.11*j);
    }
  }
  for (const s of twins) {
    b.strip('pavers',[s*6.14,25],[s*6.14,-23],0.54,0.109);
    b.board(s*9.7,16.3,s<0?'آبنمای پلکانی':'باغ مشاهیر',s<0?'THE  CASCADE':'POETS  &  SCHOLARS',0.32*s);
    for (let j=0;j<6;j++) {
      b.tree(15*s,12-8*j,8.7+j%2,'cypress');
      if (j<4) b.bed(s*11,8-8*j,1.68,2.31,j%2?'rose':'lemon');
      b.lamp(s*12.67,15.5-8*j);
    }
    for (let j=0;j<6;j++) {
      const z=35+j*14, u=11-z*0.017;
      b.tree(s*u,z,10.7+2*sin(j),'plane');
      b.bench(s*8-1,z+0.7,s*PI/2);
      b.lamp(s*8-1,z+5.7);
    }
    b.bed(s*4.5,-30,1.35,2.08,'saffron');
  }
  for (let i=0;i<poets.length;i++) bust(b,i);
  mother(b);
  b.commit();
}

export function fountain(q) {
  const b = q.site('flower');
  b.disc('/porcelain',0,0,0.052,17.1,17.1,0.041,54);
  b.ring('/pavers',0,0,0.117,15.48,15.48,0.76);
  b.disc('slate',0,0,-0.39,11.63,11.63,0.82,48);
  b.disc('/lake',0,0,0.42,11.2,11.2,0.031,48);
  b.ring('chalk',0,0,0.479,11.71,11.71,0.58);
  for (let i=0;i<20;i++) {
    const t=i*tau/20,x=cos(t),z=sin(t);
    spout(b,9.65*x,9.65*z,0.48,-6.8*x,-6.8*z,i%2?1.49:2.79);
    if (i%5===0) continue;
    b.tree(x*23,z*23,10+i%4,i%2?'plane':'cypress');
    b.bed(x*18,z*18,1.97,1.86,['rose','purple','saffron'][i%3]);
    if(i%2) b.lamp(x*16,z*16);
    else b.bench(x*15.46,z*15.46,t+PI/2);
  }
  tulip(b,0,0,7.1);
  b.board(-14,6,'باغ گل','FLOWER  GARDEN',-0.66);
  b.commit();
}
export function sports(q) {
  const b = q.site('tables');
  b.floor('/pavers',0,0,22,22,0.074,3);
  for (const [x,z] of tables) {
    for (const s of twins) {
      b.box('iron',x+s*1.12,0,z,0.12,0.8,1.21);
      b.box('white',x+s*1.343,0.86,z,0.03,0.01,1.53);
      b.box('white',x,0.86,z+s*0.742,2.74,0.01,0.036);
      b.box('iron',x,0.86,z+s*0.89,0.05,0.176,0.07);
    }
    b.box('peacock',x,0.77,z,2.74,0.09,1.53);
    b.box('white',x,0.86,z,2.74,0.01,0.026);
    b.box('slate',x,0.86,z,0.027,0.15,1.79);
    b.box('white',x,1.01,z,0.034,0.017,1.82);
    b.ball('saffron',x+0.66,0.903,z,0.043,0.043,0.043,5);
    b.ball('persimmon',x+1,0.89,z+0.25,0.13,0.02,0.11,7);
    b.box('blush',x+1.19,0.875,z+0.25,0.21,0.026,0.058);
  }
  for (const x of [-7,3.8]) {
    b.box('cedarWood',x,0.68,7.5,1.5,0.25,0.85);
    b.floor('green',x,7.5,1.36,0.76,0.933);
    for(const s of twins) b.box('ink',x+s*0.59,0,7.5,0.13,0.69,0.69);
    for(let i=0;i<6;i++) {
      b.rod('zinc',[x-0.52+i*0.21,1.049,6.86],[x-0.52+i*0.21,1.049,8.14],0.019);
      for (let j=0;j<3;j++) b.box(i%2?'iris':'persimmon',x-0.52+i*0.21,0.948,7.3+j*0.2,0.062,0.16,0.081);
    }
  }
  for (const s of twins) {
    for (let j=0;j<4;j++) b.tree(s*12.49,10-j*7,10+sin(j),'plane');
    b.lamp(s*9.4,9);
    b.bench(s*9.8,-1,s*PI/2);
  }
  b.board(-1.6,-9.6,'تنیس روی میز','TABLE TENNIS');
  b.commit();
}
