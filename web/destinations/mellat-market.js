import { beam, arch } from '../architecture.js';
import { twins } from './mellat-plan.js';

const { cos, sin, PI } = Math;
function lantern(b,x,z,h) {
  b.rod('bronze',[x,8.2,z],[x,h,z],0.027,0.027,4);
  b.lathe('brass',x,z,h,[[0.02,-0.27],[0.42,0],[0.36,0.07]],8);
  b.lathe('bulb',x,z,h,[[0.36,0.07],[0.34,0.55],[0,0.86]],8);
  b.floor('lampPool',x,z,8,8,0.184);
}
function kilim(b,s,z,i) {
  const c = ['claret','peacock','cedarWood','iris','bronze'][i];
  const base = (x,y,w,h,key) => b.wall(key,[s*x,z-w/2],[s*x,z+w/2],y,h);
  base(9.27,0.37,4.87,3.98,'chalk');
  base(9.25,0.46,4.67,3.79,c);
  base(9.23,0.68,4.22,3.38,'sand');
  base(9.21,0.73,4.13,3.28,c);
  for(let j=0;j<4;j++) {
    const r=1.53-0.37*j,x=s*(9.18-0.02*j);
    b.quad(['blush','ink','saffron','claret'][j],[x,2.38-r,z],[x,2.38,z-r],[x,2.38+r,z],[x,2.38,z+r]);
  }
  for(const a of twins) for(const d of twins) {
    const x=s*9.15,u=z+a*1.61,y=2.38+d*1.08;
    b.quad('sand',[x,y-0.34,u],[x,y,u-0.29],[x,y+0.34,u],[x,y,u+0.29]);
  }
}
export function market(q) {
  const b = q.site('bazaar');
  b.floor('/porcelain',0,1.3,45.68,48,0.095,3.1);
  b.floor('/pavers',0,22.69,16,6.1,0.12,2.8);
  // Two parallel shopping wings and a recessed, walk-through iwan.
  b.box('bond',0,-0.8,-20.56,45.3,15.92,3.29);
  b.box('faience',0,9.9,0,18.75,0.44,39);
  b.floor('faience',0,0,18.75,39,9.91,3);
  b.box('sand',0,11.88,19,10.26,4.51,6.6);
  b.floor('faience',0,19,10.26,6.6,11.88,3);
  for(const s of twins) {
    b.box('bond',s*15.96,-0.66,-1.34,13.43,15.45,42.19);
    b.box('sand',s*13.47,-0.46,19,18.21,15.36,6.67);
    for (const x of [5.15,20.86]) {
      b.box('faience',x*s,-0.37,22.35,1.49,15.37,0.29);
      b.box('brass',x*s,14.95,22.35,1.74,0.36,0.43);
    }
    b.box('chalk',s*13.44,14.62,22.37,18.47,0.48,0.45);
    for (let j=0;j<3;j++) {
      const x=s*(8.68+j*4.44);
      b.box('redwood',x,-0.23,22.41,3.93,8.81,0.22);
      b.box('mirror',x,1.01,22.54,3.52,6.15,0.081);
      arch(b,'faience',x,6.7,22.63,1.69,2.17,0.34,2.25);
      for (let i=-2;i<=2;i++) b.box('cedarWood',x+0.6*i,0.97,22.652,0.082,6.18,0.09);
      b.box('faience',x,9.68,22.43,3.78,4.32,0.09);
      b.box('ink',x,10.1,22.53,3.08,3.24,0.09);
      arch(b,'blush',x,12.12,22.68,1.32,1.58,0.24,2);
      b.box('apricot',x,9.17,22.71,3.39,0.094,0.061);
    }
    for(let i=0;i<5;i++) {
      const z=11.6-i*6.05;
      kilim(b,s,z,i);
      b.box('brass',9*s,4.37,z,0.094,0.12,4.97);
      b.box('faience',8.9*s,0,z-2.95,0.66,8.4,0.65);
      b.box('bulb',8.66*s,5.17,z,0.17,0.074,4.84);
      for(let j=0;j<3;j++) b.rod(['rose','iris','brass'][j],[8.65*s,0.39+j*0.35,z-1.42],
        [8.65*s,0.39+j*0.35,z+1.42],0.16,0.16,8);
    }
    for (const z of [-14,-6,3,11]) lantern(b,s*5.61,z,5.76);
    b.bed(s*7.75,23.75,1.61,0.73,'rose');
  }
  arch(b,'faience',0,6.4,22.58,4.31,5.27,0.84,2.27);
  arch(b,'brass',0,6.4,22.63,4.23,5.18,0.093,2.27);
  arch(b,'faience',0,6.4,15.57,4.3,5.26,0.74,2.27);
  const vault = (i,z) => {
    const x = sin(i*PI/32);
    return [4.3*x,6.4+5.25*Math.sqrt(1-Math.abs(x)**(2/2.27)),z];
  };
  for (let i=-16;i<16;i++) {
    const p=vault(i,22.31), r=vault(i+1,22.31);
    b.quad('sand',p,r,[r[0],11.95,r[2]],[p[0],11.95,p[2]]);
    b.quad('faience',p,r,vault(i+1,15.62),vault(i,15.62),0.18,2.9);
  }
  b.sign(0,14.13,22.49,8.47,2.46,'بازار صفویه','SAFAVIYEH  BAZAAR',0,'#142d61');
  b.sign(0,4.96,-18.83,8.53,2.34,'فرش و صنایع دستی','CARPETS   •   HANDICRAFTS');
  b.disc('faience',0,-1,-0.17,3.54,3.54,0.75,8);
  b.disc('poolTile',0,-1,0.58,3.31,3.31,0.026,8);
  b.lathe('blush',0,-1,0.54,[[0.48,0],[0.25,0.73],[1.04,1.07],[1.04,1.23],[0,1.23]],12);
  for(let j=0;j<8;j++) {
    const a=PI*j/4;
    const p=f=>[cos(a)*(0.86+1.6*f),1.81+1.95*f*(1-f)-1.2*f,sin(a)*(0.86+1.6*f)-1];
    for(let k=0;k<6;k++) b.rod('spray',p(k/6),p((k+1)/6),0.039,0.039,4);
  }
  b.commit();
}

export function jam(q) {
  const b = q.site('jam');
  b.floor('/porcelain',0,0.8,31,53,0.095,4);
  b.box('sand',0,-1.2,-19.8,30.74,12.6,11.52);
  b.box('chalk',0,6.31,0,30.92,5.38,51);
  b.floor('slate',0,0,30.92,51,6.31);
  for(const s of twins) {
    b.box('chalk',s*13.6,-0.21,2.6,3.31,6.67,42.9);
    b.box('slate',s*10.2,-0.2,21.88,10.44,6.7,7.44);
    b.box('mirror',s*10.2,0.58,25.69,9.87,5.58,0.122);
    for(let i=0;i<5;i++) {
      const x = (1.62+3.01*i)*s;
      b.box('mirror',x,7.23,25.61,2.86,3.91,0.141);
      b.box('zinc',x+s*1.24,7.17,25.76,0.17,4.08,0.66);
      if (i>1) b.box('zinc',x,0.48,25.89,0.098,5.64,0.127);
    }
    b.box('apricot',s*5.13,0.15,25.72,0.126,6.17,0.089);
    b.box('bulb',s*4.8,6.2,3.7,0.21,0.14,40.31);
    for(let i=0;i<5;i++) b.floor('lampPool',s*6,16-7*i,10,10,0.135);
  }
  b.box('slate',0,6.2,25.75,31.1,0.48,0.84);
  b.box('bulb',0,6.25,26.2,31.16,0.081,0.123);
  b.box('ink',0,6.71,26.19,13.03,3.88,0.32);
  b.sign(0,8.61,26.41,12.8,3.68,'مرکز خرید جام جم','JAM-E JAM   •   SHOPPING',0,'#292438');
  b.sign(-9.9,4.46,25.89,7.45,1.8,'نان سحر','SAHAR  BAKERY',0,'#76351f');
  b.sign(-9,3.33,6.36,6.2,1.7,'نان سحر','SAHAR  •  BAKERY',0,'#62241d');
  b.box('redwood',-9,2.43,6.18,6.36,1.84,0.21);
  b.box('cedarWood',-9,0.09,5,5.9,1.07,2.48);
  b.box('sand',-9,1.15,5,5.98,0.09,2.5);
  b.box('glass',-9,1.24,5,5.88,0.87,2.43);
  for(const s of twins) b.box('pine',-9+s*2.85,1.2,6,0.09,1.47,0.09);
  for(let i=0;i<3;i++) {
    const y=0.56+0.93*i;
    b.box('redwood',-11.31,y,-3,1.27,0.17,11.07);
    for(let k=0;k<10;k++) {
      b.ball(k%3?'blush':'brass',-11.27,y+0.34,-7.67+k*1.06,0.39,0.19,0.32,6);
      b.ball(i===0?'blush':'saffron',-11.49+0.54*k,1.39,5.97-i*0.81,0.21,0.13,0.31,6);
    }
  }
  b.box('slate',9,0.11,4,4.97,1.1,14.2);
  for (let i=0;i<7;i++) {
    b.box('glass',9,1.19,-2+i*2,4.6,1.21,1.92);
    b.lathe(i%2?'peacock':'brass',8,-2+i*2,1.22,[[0.29,0],[0.45,0.39],[0.23,0.73],[0.27,0.96]],9);
  }
  b.bed(0,-11,4.2,1.87,'rose');
  b.commit();
}
