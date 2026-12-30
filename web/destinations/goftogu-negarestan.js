import { beam } from '../architecture.js';
import { tau } from '../plaza.js';
import { fountains, pair, rinks, rows } from './goftogu-plan.js';

const { cos, sin, PI } = Math;

function orosi(b,x,z,h) {
  // Coloured glass lights in an arched timber sash.
  b.box('coffee',x,h,z,2.52,3.8,0.18);
  const tint = ['wine','jade','blue','gold','sea'];
  for (let j = 0; j < 5; j++) for (let i = 0; i < 4; i++) {
    const u = x+(i-1.5)*0.575, y = h+0.12+j*0.68;
    b.box(j%3 === 1 ? 'goftGlass' : tint[(i+j*2)%5],u,y,z,0.517,0.62,0.2);
    if (j%3 !== 1) b.box('light',u,y+0.245,z,0.107,0.105,0.213);
  }
}

function pavilion(b) {
  const c = -1613.5;
  b.carpet('porcelain',c,-3802,26,17);
  b.frame([c,-3802,0],() => {
    for (const s of pair) {
      b.box('sand',s*8,0,0,8,7.66,13);
      b.box('buff',s*8,7.63,0,8.48,0.5,13.55);
      b.box('coffee',s*8,8.1,0,8.66,0.24,13.66);
      for (let i = -2; i <= 2; i++) {
        b.box('brass',s*12.01,0.11,2.54*i,0.29,7.6,0.41);
        b.box('faience',s*3.98,0.63,2.54*i,0.1,2.78,1.94);
      }
      for (const z of [-4,0,4]) {
        b.box('wood',s*3.85,0,z,0.28,5.32,0.18);
        b.box('pale',s*3.77,0.16,z,0.53,0.66,0.66);
      }
    }
    b.box('sand',0,4.36,0,9.3,7.76,13.38);
    b.floor('ivory',0,0,8,13.75,4.32);
    b.floor('faience',0,0,6.6,12.3,4.304,3);
    b.box('buff',0,12.12,0,9.74,0.34,13.93);
    b.box('coffee',0,12.45,0,9.91,0.19,14.04);
    for (const s of pair) {
      b.quad('clay',[-5,12.63,s*7.1],[5,12.63,s*7.1],[2,13.97,0],[-2,13.97,0]);
      b.quad('russet',[s*5,12.63,-7.1],[s*5,12.63,7.1],[s*2,13.97,0],[s*2,13.97,0]);
    }
    b.rod('brass',[0,13.9,0],[0,15,0],0.082,0.018);
    for (const z of [-3.6,0,3.6]) {
      b.rod('brass',[0,4.36,z],[0,3.75,z],0.055);
      b.lathe('light',0,z,3.59,[[0,-0.43],[0.29,-0.22],[0.27,0.09],[0.06,0.3]],8);
    }
    for (const s of pair) b.frame([0,0,s < 0 ? PI : 0],() => {
      for (const k of pair) {
        for (const u of [2.4,5.2]) {
          const x = k*u;
          b.box('buff',x,0,7,0.66,10.98,0.7);
          b.box('pale',x,0,7,0.93,0.69,0.91);
          b.box('ivory',x,10.57,7,0.9,0.51,0.94);
          b.box('brass',x,0.84,7.364,0.14,9.5,0.055);
          b.box('light',x,0.23,7.465,0.52,0.19,0.054);
        }
        for (const u of [7,10]) orosi(b,k*u,6.58,2.06);
        b.box('buff',k*9,6.14,6.72,6.2,0.49,0.37);
        b.box('faience',k*9,6.61,6.59,5.9,0.66,0.17);
        orosi(b,k*3.68,6.765,6.77);
        b.box('buff',k*4.78,11,6.94,1.61,0.83,0.81);
        b.box('light',k*4.78,11,7.37,1.63,0.095,0.032);
      }
      orosi(b,0,6.765,6.77);
      b.box('earth',0,6.63,6.816,1.76,3.88,0.17);
      b.box('wine',0,6.75,6.92,1.39,3.63,0.08);
      b.box('buff',0,4.29,6.97,10.86,0.53,0.85);
      b.box('faience',0,4.82,6.8,9.6,0.74,0.52);
      b.sign('gallery',0,5.19,7.09,5.7);
      for (const key of ['brass','light']) {
        const p = i => [4.08*sin(i*PI/32),10.99+(key==='light'?0:0.21)+
          1.32*(1-Math.abs(sin(i*PI/32)))**0.6,7.39];
        for (let i = -16; i < 16; i++) beam(b,key,p(i),p(i+1),0.19,key==='light'?0.105:0.35);
      }
    });
  },true);
  for (const z of [-3793,-3802,-3811]) b.floor('lampPool',c,z,15,10,0.194);
  // South auditorium. Leave a central walk from the bridge to the stage.
  b.disc('porcelain',c,-3793,0.025,21.5,21.5,0.05,56);
  b.disc('pavers',c,-3793,0.084,8,8,0.055);
  for (let j = 0; j < rows.length; j++) for (const s of pair) {
    const r = rows[j], y = 0.51+0.123*j;
    const p = (i,h,e) => {
      const a = 1.7/r+(1.07-1.7/r)*i/14;
      return [c+s*(r+e)*sin(a),h,-3793+(r+e)*cos(a)];
    };
    for (let i = 0; i < 14; i++) {
      for (const k of pair) b.quad('sand',p(i,0,k*0.34),p(i+1,0,k*0.34),
        p(i+1,y,k*0.34),p(i,y,k*0.34));
      b.quad('pale',p(i,y,-0.34),p(i+1,y,-0.34),p(i+1,y,0.34),p(i,y,0.34));
    }
    b.ball('light',...p(0,y-0.09,0),0.077,0.064,0.095,5);
  }
  b.board('stage',-1633,-3779,-0.35);
  for (const s of pair) {
    b.bed(c+s*12.3,-3792,3.15,1.56,0);
    b.tree(c+s*17.9,-3800,10,'cedar');
    b.light(c+s*16.4,-3780);
  }
}

function rill(b) {
  const c = -1613.5;
  b.carpet('pavers',c,-3842,33.6,57,0,0.052);
  for (const s of pair) {
    b.carpet('porcelain',c+s*2.52,-3845,3.56,47,0,0.108);
    b.carpet('porcelain',c+s*4.68,-3829,1.97,10.6,0,0.116);
    b.carpet('porcelain',c+s*15.25,-3842,3,56,0,0.108);
    b.hedge(c+s*12.01,-3842,0.65,46,0.5);
    for (let i = 0; i < 5; i++) {
      const z = -3862 + i*10;
      b.carpet('grass',c+s*8.01,z,6.9,8.9,0,0.103);
      b.tree(c+s*8.6,z,11.8+1.6*cos(i),'cedar',0.103);
      b.bed(c+s*5.87,z,1.05,3.93,[6,2,4,0,1][i]);
      b.bed(c+s*9.39,z+3.19,1.81,0.75,[1,0,3,4,2][i]);
    }
  }
  b.box('porcelain',c,0.04,-3847,1.5,0.28,30.42);
  b.floor('poolTile',c,-3847,1.23,30.31,0.341,2.1);
  b.box('porcelain',c,0.04,-3829,7.4,0.28,6.3);
  b.floor('poolTile',c,-3829,7,6,0.351,2);
  for (let i = 0; i < 12; i++) {
    const z = -3861+i*2.59;
    b.disc('brass',c,z,0.34,0.126,0.126,0.073,8);
    b.jet(c,z,c,z+0.23,i%2?0.57:0.88,0.38,0.032);
  }
  for (const s of pair) b.jet(c+s*2.64,-3829,c+s*0.32,-3829,1.47,0.37);
  b.board('persia',-1608,-3864.4,PI,3.65);
}

function bookshop(b) {
  b.frame([-1568,-3798,0],() => {
    b.floor('porcelain',0,0,11,8.2,0.103,3);
    b.box('sand',0,0,-3.25,10,3.8,0.35);
    b.box('coffee',0,3.72,0,11.2,0.28,7.83);
    b.floor('ivory',0,0,10.92,7.68,3.71);
    for (const s of pair) {
      b.box('buff',s*5,0,0,0.36,3.75,6.8);
      b.box('wood',s*3.6,0,3.4,2.8,3.7,0.33);
      b.box('goftGlass',s*3.6,0.76,3.6,2.33,2.21,0.11);
      b.box('wood',s*3.4,0,0,1.74,0.85,2.68);
      for (let i = 0; i < 6; i++)
        b.box(['plum','sea','blue','wine'][i%4],s*3.4,0.86,i*0.4-1.02,1.22,0.13,0.35);
      b.box('light',s*1.95,3.67,0,0.17,0.084,5.84);
      b.floor('lampPool',s*2.2,0,9,10,0.169);
    }
    for (let j = 0; j < 5; j++) {
      b.box('earth',0,0.45+j*0.56,-2.62,9.55,0.063,0.81);
      for (let i = 0; i < 42; i++) {
        const key = ['sea','ivory','coffee','blue','gold','wine','leaf'][Math.floor(4.62*i+5.73*j)%7];
        b.box(key,i*0.22-4.54,0.52+j*0.56,-2.6,0.206,0.43+0.055*cos(i*j+i),0.54);
      }
    }
    for (let j = -7; j <= 7; j++) {
      const x = j*0.689;
      b.quad(j%2?'spruce':'ivory',[x-0.35,3.75,3.5],[x+0.35,3.75,3.5],
        [x+0.35,3.12,4.88],[x-0.35,3.12,4.88]);
    }
    b.sign('books',0,3.81,4.92,5.3);
    b.light(-5.6,4.46);
    b.pot(4,4.37,2,0.13,1.3);
  });
}

function skate(b,x,z) {
  b.frame([x,z,0],() => {
    b.carpet('walk',0,0,21,40);
    for (const s of pair) {
      for (const y of [0.53,0.98]) {
        b.box('sea',s*10.5,y,0,0.11,0.073,40);
        for (const t of pair) b.box('sea',s*6.3,y,t*20,8.52,0.073,0.11);
      }
      for (let i = -5; i <= 5; i++) b.box('steel',s*10.5,0,i*4,0.102,1.04,0.102);
      for (const t of pair) {
        b.light(11.25*s,t*17);
        b.box('steel',s*2.07,0,t*20,0.13,1.1,0.13);
      }
      b.floor('ivory',s*6.4,0,0.125,17,0.154);
      for (let i = -5; i <= 5; i++)
        b.lathe(i%2 ? 'russet':'gold',s*3.83,i*2.46,0.12,[[0.17,0],[0.045,0.42]],6);
    }
    b.ring('ivory',0,0,0.155,8,17,0.13,44);
    b.board('skate',5.38,20.2);
  });
}

export function negarestan(b) {
  pavilion(b);
  rill(b);
  bookshop(b);
  for (const p of rinks) skate(b,...p);
  const [x,z,r] = fountains[0];
  b.disc('pavers',x,z,0.043,15,15,0.061);
  b.pool(x,z,r,14,2.65);
  for (let i = 0; i < 8; i++) {
    const a = tau*(i+0.5)/8;
    b.bed(x+9*cos(a),z+9*sin(a),1.46,2.31,[0,3,1,6][i%4],a);
    b.light(x+12.7*cos(a),z+12.7*sin(a));
  }
  b.walk([[-1614,-3743],[-1614,-3766]],3.5);
  b.board('metro',-1611,-3712,PI);
  for (const s of pair) for (let j = 0; j < 5; j++)
    b.tree(-1614+s*(19+3.7*j),-3729-5.8*j,7.7+2.15*sin(j),'plane');
  for (let j = 0; j < 6; j++) {
    b.tree(-1663.8,-3816-j*7.8,9+cos(j),'cypress');
    b.tree(-1563,-3817-j*7.5,9.7+sin(j),'cypress');
  }
  b.board('gardens',-1671,-3807,-1.7);
}
