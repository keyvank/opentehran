import { beam } from '../architecture.js';
import { tau } from '../plaza.js';
import { twins } from './mellat-plan.js';

const { cos, sin, PI } = Math;

export function engine(q) {
  const b = q.site('engine');
  b.floor('/porcelain',0,1.2,17,9,0.095,3);
  b.box('slate',0,-0.23,0,11.4,0.61,3.2);
  for(let i=-8;i<=8;i++) b.box('redwood',i*0.65,0.38,0,0.28,0.1,2.38);
  b.box('persimmon',0,1.44,0,8.48,0.23,2.18);
  b.box('ink',-0.03,1.68,0,8.07,0.42,1.97);
  b.box('pine',-2.85,2.05,0,2.58,0.74,2.23);
  b.box('ink',-2.85,4.23,0,3.11,0.19,2.63);
  for (const i of twins) {
    b.box('zinc',0,0.49,i*0.76,11.25,0.095,0.097);
    b.box('brass',-2.89,2.72,1.14*i,2.57,0.052,0.053);
    b.box('pine',-2.87,4,1.11*i,2.61,0.23,0.09);
    for (const x of [-4.08,-2.84,-1.62]) b.box('pine',x,2.7,i*1.07,0.15,1.4,0.15);
    for (const x of [-2.49,-0.04,2.41]) {
      const p = (t,r,d) => [x+r*cos(t),1.236+r*sin(t),d*i];
      for (let j=0;j<20;j++) {
        const t=tau*j/20,u=t+tau/20;
        b.quad('persimmon',p(t,0.5,1.08),p(t,0.65,1.08),p(u,0.65,1.08),p(u,0.5,1.08));
        b.quad('iron',p(t,0.66,1.08),p(t,0.66,0.77),p(u,0.66,0.77),p(u,0.66,1.08));
        if (j%2) b.rod('persimmon',p(t,0,1.03),p(t,0.57,1.03),0.053,0.053,4);
      }
      b.ball('brass',x,1.236,i*1.1,0.158,0.158,0.07,7);
    }
    b.box('zinc',0.16,0.97,1.159*i,5.51,0.104,0.11);
    beam(b,'brass',[0.18,1,1.19*i],[3.55,1.32,1.19*i],0.112);
    b.box('ink',3.65,1.12,i*1.09,0.76,0.57,0.39);
    b.box('persimmon',4.2*i,1.24,0,0.2,0.58,2.58);
    b.rod('ink',[4.2,1.52,i*0.79],[4.67,1.52,i*0.79],0.14,0.24);
    b.ball('bulb',4.25,1.91,i*0.74,0.15,0.15,0.15,6);
  }
  b.rod('ink',[-1.69,2.59,0],[4,2.59,0],0.81,0.81,18);
  b.ball('iron',4,2.59,0,0.19,0.81,0.81,16);
  b.ball('brass',4.19,2.59,0,0.054,0.29,0.29,10);
  for (let j=0;j<6;j++)
    b.rod('brass',[-1.46+j,2.59,0],[-1.38+j,2.59,0],0.857,0.857,16);
  b.lathe('ink',3.06,0,3.19,[[0.54,0],[0.306,0.28],[0.283,1.11],[0.5,1.29],[0.5,1.46]],12);
  b.lathe('brass',3.06,0,4.59,[[0.51,0],[0.51,0.095]],12);
  b.lathe('pine',0.53,0,3.25,[[0.54,0],[0.42,0.19],[0.42,0.62],[0.28,0.78],[0,0.82]],12);
  b.sign(-2.87,2.35,1.164,1.41,0.57,'تهران ـ ری','TUBIZE  •  1887',0,'#2c3026');
  b.board(-4.97,2.84,'ماشین دودی','TEHRAN – REY',-0.42,3.52);
  b.bed(4.4,2.9,1.69,0.8,'rose');
  for (const i of twins) {
    b.lamp(i*6.79,1.84);
    b.tree(i*7.9,-4.06,10.4,'plane');
  }
  b.commit();
}

function gazelle(b,x,z,s,antlers) {
  b.ball('blush',x,1.04,z,0.73,0.335,0.25,10);
  b.ball('chalk',x,0.94,z,0.62,0.29,0.258,8);
  b.rod('sand',[x+s*0.45,1.16,z],[x+s*0.75,1.84,z+0.12],0.21,0.104);
  b.ball('blush',x+s*0.84,1.86,z+0.13,0.23,0.165,0.13,8);
  b.ball('bronze',x+s*1.03,1.82,z+0.17,0.067,0.07,0.06,5);
  for(const i of twins) {
    b.rod('sand',[x+0.64*s,1.91,z+0.14],[x+0.53*s,2.07,z+0.14+i*0.2],0.068,0.013);
    b.ball('ink',x+0.89*s,1.9,z+0.15+i*0.124,0.034,0.036,0.025,4);
    if(antlers) {
      b.rod('bronze',[x+0.78*s,1.95,z+0.12+i*0.08],[x+0.61*s,2.32,z+0.1+i*0.15],0.054,0.036);
      b.rod('bronze',[x+0.61*s,2.32,z+0.1+i*0.15],[x+0.7*s,2.57,z+0.1+i*0.12],0.036,0.006);
    }
    for (const k of twins) {
      const p=(u,y)=>[x+0.49*i+u,y,z+0.143*k];
      b.rod('sand',p(0,1.05),p(-0.06,0.52),0.118,0.046);
      b.rod('bronze',p(-0.06,0.52),p(0.13*k,0.07),0.045,0.041);
    }
  }
}
function peacock(b,x,z) {
  for (let j=-8;j<=8;j++) {
    const t=j*0.162, u=x+1.24*sin(t), y=0.56+1.24*cos(t);
    b.rod('pine',[x,0.44,z],[u,y,z],0.03,0.11,5);
    b.ball('lime',u,y,z,0.108,0.11,0.044,5);
    b.ball('iris',u,y,z+0.042,0.063,0.067,0.041,5);
  }
  b.ball('peacock',x,0.56,z+0.22,0.27,0.28,0.26,7);
  b.rod('iris',[x,0.55,z+0.24],[x+0.2,1.13,z+0.43],0.14,0.074);
  b.ball('iris',x+0.2,1.17,z+0.43,0.13,0.121,0.12,6);
  b.rod('lemon',[x+0.27,1.17,z+0.46],[x+0.41,1.16,z+0.59],0.052,0.002);
  for(const s of twins) b.rod('bronze',[x+s*0.1,0.13,z+0.31],[x+s*0.083,0.42,z+0.2],0.032);
}
export function zoo(q) {
  const b = q.site('birds'), d=q.site('deer');
  d.floor('/pavers',0,10.3,25.4,5.5,0.088,2.8);
  for(const s of twins) {
    d.fence([-11.5,8*s],[11.5,8*s],11);
    d.fence([11.5*s,-8],[11.5*s,8],8);
    d.tree(8*s,-4,9.3,'plane');
    for(const k of twins) d.box('cedarWood',s*3.1,-0.1,-5+k*1.83,0.21,3.05,0.21);
    d.quad('redwood',[-4,3.96,-5],[4,3.96,-5],[4,2.69,-5+s*2.35],[-4,2.69,-5+s*2.35]);
  }
  d.board(-6.5,9.5,'آهو','MELLAT  •  GAZELLE',-0.28);
  d.lamp(10.24,9);
  for(const p of [[-5.7,1,1,1],[-1.7,-0.9,-1,0],[3,4.9,-1,1],[0.3,5,1,0],[7,1,1,1]]) gazelle(d,...p);
  d.commit();
  b.disc('/pavers',0,0,0.049,16.3,16.3,0.03,36);
  b.disc('moss',0,0,-0.36,10.8,10.8,0.47,36);
  b.disc('/lake',-0.7,-0.9,0.148,5.3,3.41,0.05,24);
  const p = (j,k) => {
    const a=PI*k/12, r=10.72*cos(a), t=j*tau/24;
    return [r*cos(t),4.09+5.73*sin(a),r*sin(t)];
  };
  for(let j=0;j<24;j++) {
    const a=p(j,0),u=p(j+1,0);
    b.rod('pine',[a[0],0,a[2]],a,0.081,0.071,5);
    beam(b,'brass',a,u,0.124);
    beam(b,'pine',[a[0],0.68,a[2]],[u[0],0.68,u[2]],0.095);
    for(let i=0;i<6;i++) {
      if(!(j%2)) b.rod('pine',p(j,i),p(j,i+1),0.051,0.051,4);
      if(i%2) beam(b,'iron',p(j,i),p(j+1,i),0.057);
    }
  }
  b.lathe('brass',0,0,9.61,[[0.74,0],[0.45,0.36],[0,1.44]],10);
  b.sign(0,3.78,10.91,4.92,1.27,'باغ پرندگان','MELLAT  •  AVIARY');
  b.box('pine',0,3.09,10.75,5.13,1.37,0.22);
  for(const s of twins) {
    b.tree(6.65*s,-3.24,5.15,'plane');
    b.bed(8*s,9.44,2.31,1.24,'saffron');
    b.lamp(11.9*s,11.4);
    b.bench(8.81*s,13.55,PI);
  }
  for(const p of [[2.3,7.83],[-3.4,6.45],[6.36,1.74]]) peacock(b,...p);
  b.commit();
}

function pot(b,x,z,i) {
  b.lathe('copper',x,z,0.11,[[0.38,0],[0.52,0.56],[0.55,0.62],[0,0.64]],8);
  const h=1.1+0.79*(0.5+0.5*sin(6.81*i));
  if(i%3) {
    for(let j=0;j<12;j++) {
      const a=j*2.39996, r=0.5+0.19*sin(i+j);
      const x1=x+r*cos(a), z1=z+r*sin(a), y1=h+0.5*cos(j);
      b.quad(j%2?'green':'lime',[x,0.65,z],[x1-0.17*sin(a),y1,z1+0.17*cos(a)],
        [x1+0.173*cos(a),y1+0.37,z1+0.173*sin(a)],[x1+0.17*sin(a),y1,z1-0.17*cos(a)]);
    }
    b.ball(i%2?'lilac':'rose',x,h+0.19,z,0.29,0.22,0.28,6);
  } else {
    b.rod('green',[x,0.58,z],[x,h+0.54,z],0.18,0.132);
    for (const s of twins) {
      b.rod('moss',[x,0.94,z],[x+s*0.31,1.3,z],0.12);
      b.rod('green',[x+s*0.31,1.3,z],[x+s*0.31,h+0.17,z],0.116,0.09);
    }
    b.ball('rose',x,h+0.54,z,0.14,0.14,0.15,6);
  }
}
export function plants(q) {
  const b = q.site('plants');
  b.floor('/porcelain',0,2,40,17,0.1,3);
  b.floor('/pavers',0,15,37,11,0.083,3.2);
  for(const k of twins) {
    const x=k*10.5;
    for(const i of twins) {
      b.box('pine',x+8*i,0,0,0.19,0.63,11.7);
      b.wall('glass',[x+8*i,-5.7],[x+8*i,5.7],0.61,3.54);
      b.wall('glass',[x+2.2*i,5.72],[x+8*i,5.72],0.19,4);
      b.box('pine',x+5.1*i,0.1,5.72,5.8,0.49,0.14);
      b.quad('glass',[x+i*8,4.12,-5.7],[x,7.2,-5.7],[x,7.2,5.7],[x+i*8,4.12,5.7]);
      for (const z of [-5.7,5.7])
        b.quad('glass',[x+i*8,4.12,z],[x,7.2,z],[x,4.12,z],[x+i*8,4.12,z]);
      for(let j=0;j<7;j++) {
        const z=5.7-j*1.9;
        b.box('chalk',x+8*i,0.5,z,0.109,3.71,0.1);
        beam(b,'chalk',[x+8*i,4.14,z],[x,7.25,z],0.118);
      }
      for(const a of [2.2,4.2,6.23,8]) b.box('chalk',x+a*i,0.11,5.74,0.087,4.1,0.118);
      for(let j=0;j<4;j++) for(let m=0;m<2;m++) pot(b,x+i*(3.74+1.59*m),-2.9+j*1.93,j*2+m+(k>0?3:1));
      b.bed(x+5.5*i,7.73,2.57,1.14,k>0?'rose':'purple',18);
    }
    b.box('glass',x,0.16,-5.71,16,4.03,0.11);
    b.box('chalk',x,4.13,5.74,16.2,0.16,0.15);
    b.box('pine',x,3.4,5.78,7.2,1.55,0.19);
    b.sign(x,4.17,5.94,7.03,1.48,k>0?'مرکز گل و گیاه':'گلخانه ملت',
      k>0?'PLANT EDUCATION CENTRE':'MELLAT  •  GLASSHOUSE');
    b.box('bulb',x,6.72,0,0.2,0.11,11.4);
    b.tree(20.3*k,8.34,11.7,'cedar');
    b.tree(17.4*k,-8,8.9,'cypress');
    b.lamp(17*k,12.4);
    b.bench(6*k,12,PI);
  }
  b.bed(0,15.14,3.92,2.41,'lemon');
  b.commit();
}
