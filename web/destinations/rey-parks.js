import { PI, sides, tau, sin, cos, noise, cream, wood, ink, iron, teal, ochre, jade, gold } from './rey-craft.js';

function bench(b,x,z,a) {
  b.at(x,z,a,() => {
    for (const s of sides) b.box(iron,s*0.84,0.07,0,0.12,0.49,0.5);
    for (let j=0;j<4;j++) b.box(wood,0,0.55,j*0.15-0.21,2.1,0.07,0.13);
    for (const s of sides) b.box(iron,s*0.84,0.39,-0.28,0.06,0.61,0.06);
    b.box(wood,0,0.76,-0.26,2,0.21,0.07);
  });
}
function pavilion(b,x,z) {
  b.oval('pave',x,z,6,6,0.138,2.2);
  b.at(x,z,0,() => {
    b.lathe('mosaic',0,0,3.8,[[4.8,0],[4.8,0.32],[2.12,1.66],[0,2.29]],8);
    b.lathe(wood,0,0,3.64,[[4.93,0],[4.93,0.18],[0,0.18]],8);
    b.lathe(gold,0,0,5.93,[[0.18,0],[0.12,0.27],[0.21,0.42],[0,0.7]],8);
    for (let j=0;j<8;j++) b.at(0,0,j*tau/8,() => {
      b.lathe(wood,0,3.91,-0.3,[[0.27,0],[0.24,0.87],[0.13,0.96],[0.13,3.43],[0.33,4]],7);
      b.lathe('lamp',0,2.35,2.95,[[0.05,0],[0.22,0.23],[0.12,0.52],[0.05,0.72]],6);
      if (j%2) bench(b,0,3.06,PI);
    });
  });
}

export function springGarden(b) {
  b.path([[3,11],[11,29],[22,46],[36,61]],3.71);
  b.path([[5,30],[22,46],[40,42]],3.5,'trail');
  pavilion(b,22,46);
  b.post(10,33,3.45,'بوستان چشمه‌علی','Cheshmeh Ali Park',PI);
  b.at(22,46,-0.51,() => {
    b.box(wood,0,3.07,-3.94,3.8,0.91,0.11);
    b.at(0,-4.03,PI,() => b.sign(0,3.52,0,3.51,'چای و نبات','Tea & rock sugar'));
    for (const s of sides) for (let j=0;j<4;j++)
      b.tree(7*s,-16+j*10,8.17+noise(j+s)*2.1,j%2?'cypress':'plane');
  });
  for (const s of sides) {
    b.flowers(22+6*s,40,4.4,1.19);
    b.lamp(22+6*s,46);
    bench(b,22+8*s,53,s*PI/2);
  }
}
export function rashkanPark(b) {
  b.path([[-134,89],[-158,75],[-162,36],[-176,16],[-219,8],[-236,32]],3,'trail',0.114);
  b.path([[-243,-6],[-236,32],[-236,59],[-230,68]],4.3);
  b.oval('pave',-236,32,11,11,0.133);
  pavilion(b,-236,32);
  for (const s of sides) {
    for (let i=0;i<5;i++) {
      b.tree(-238+s*9,8+i*12,6.43+2.46*noise(i),i%2?'plane':'cypress');
      if (i%2===0) b.lamp(-236+6*s,10+i*12);
    }
    b.flowers(-236+5*s,47,2.39,7.23);
    bench(b,-236+5*s,17,s*PI/2);
  }
  b.post(-240,42,3.6,'بوستان رشکان','Rashkan Park');
  b.post(-222,17,3.08,'دژ رشکان','Castle  ·  240 m',0.72);
}

export function razi(b) {
  b.floor('pave',-2,0,32,106,0.088,2.7);
  b.floor('pave',-2,0,3,118,0.113,2.7);
  b.pool(0,0,6,6);
  b.lathe('turquoise',0,0,0.26,[[1.61,0],[1.04,0.81],[0.4,0.98],[0.36,1.7],[1.72,2.08],
    [1.71,2.26],[0.28,2.26],[0.23,2.65],[0.98,2.93],[0.98,3.08],[0,3.08]],20);
  for (let j=0;j<20;j++) b.at(0,0,j*PI/10,() => {
    for (const [r,y,d,h] of [[1.69,2.46,2.19,0.37],[0.97,3.27,1.28,2.52]])
      b.quad(0x71d2e0,[-0.06,y,r],[0.06,y,r],[0.12,h,d],[-0.12,h,d]);
  });
  for (const s of sides) {
    for (let i=0;i<6;i++) {
      const z=11*i-19;
      b.tree(11*s,z,6.2+noise(i+s)*3,i%2?'plane':'cypress');
      b.lamp(14*s,z+1);
      if (i%2) bench(b,9*s,z,s*PI/2);
    }
    b.flowers(s*5,18,1.81,10.36);
    b.flowers(s*5,-18,1.81,10.36);
  }
  b.post(-4,10,3.55,'بوستان زکریای رازی','Zakariya Razi Park');
  b.box('brick',11,0,-47,13,5.72,23);
  b.box('sand',11,5.54,-47,13.64,0.48,23.64);
  b.box(teal,11,4.93,-47,13.33,0.48,23.33);
  b.at(4.44,-47,PI/2,() => {
    for (let i=-3;i<=3;i++) {
      const x=i*3;
      b.wall(ink,[x-1.21,0],[x+1.21,0],0.42,3.32);
      b.box('sand',x+1.47,0,2.17,0.43,4.4,0.44);
      if (i===0) {
        b.box(wood,0,0.19,0.06,2.4,3.35,0.12);
        b.box(0x517b8a,0,1.16,0.14,2.24,2.17,0.067);
        b.box(ochre,0,0.21,0.19,0.048,3.25,0.06);
      } else {
        for (let j=0;j<4;j++) {
          b.box(wood,x,0.77+j*0.55,0.22,2.5,0.082,0.47);
          for (let n=-5;n<=5;n++) b.box([cream,teal,0xb95b36,gold,0x3177ae][(n+5+j)%5],
            x+n*0.19,0.84+j*0.55,0.19,0.16,0.25+noise(j+n)*0.19,0.29);
        }
      }
    }
    b.box('sand',0,3.92,1.24,22.52,0.33,3);
    b.sign(0,4.95,2.74,4.52,'کتابخانه رازی','Razi Library');
    b.box(teal,0,4.12,2.45,4.71,1.47,0.49);
  });
  for (const x of [7,11,15]) {
    b.wall(0x39536a,[x-1.59,-35.44],[x+1.59,-35.44],0.78,2.91);
    b.box('sand',x,0.64,-35.32,3.43,0.2,0.43);
  }
  b.sign(11,4.31,-35.42,4.16,'کتابخانه رازی','Razi Library');
}

export function raga(b) {
  b.floor('pave',0,25,53,33,0.11,2.5);
  b.path([[0,27],[0,69],[-32,74]],5);
  b.box('sand',0,0,-6,72,17.41,27);
  b.box(iron,0,17.34,-6,72.55,0.44,27.56);
  b.box(ink,0,0,9,38,5.63,5);
  for (const s of sides) {
    b.box(0x724b41,s*23,0,13,18,15,11);
    b.box(iron,s*23,14.93,13,18.3,0.38,11.44);
    for (let i=0;i<4;i++) {
      b.tree(14*s,40+i*9,7.94+noise(i)*2,'plane');
      b.lamp(s*10,39+i*8);
    }
    b.flowers(s*8,49,1.53,11.62);
    for (let i=0;i<5;i++) {
      const x=(16+i*3.51)*s;
      b.box(0x214057,x,0.61,18.69,2.7,12.32,0.34);
      b.box(ochre,x,12.8,18.93,2.75,0.29,0.44);
    }
  }
  for (let i=0;i<3;i++) {
    const x=(i-1)*9;
    b.box(0x9a3535,x,0.1,11.64,3.71,3.2,0.25);
    b.box(iron,x,0.1,11.81,0.074,3.2,0.1);
    b.sign(x,4.16,11.72,3.64,'سالن '+['۱','۲','۳'][i],'Hall '+(i+1),'#802a32');
  }
  // Fan-shaped upper lobby. Reading the façade from below, the lit film
  // perforations wrap right around both flanks of the deep marquee.
  const p=(a,r,y)=>[sin(a)*r,y,cos(a)*r+2];
  for (let i=-18;i<18;i++) {
    const t=i*0.065,u=t+0.065;
    for (const [k,d,h,y] of [[ink,30,1.2,5.15],[i%2?0x426881:0x355868,28,8.6,6.35],
      [iron,28.5,1.4,14.83],[0xb44a35,28.67,1.38,16.09]])
      b.quad(k,p(t,d,y),p(u,d,y),p(u,d,y+h),p(t,d,y+h));
    for (const [y,r] of [[5.43,30.05],[15.18,28.55]])
      b.quad('lamp',p(t+0.013,r,y),p(u-0.013,r,y),p(u-0.013,r,y+0.61),p(t+0.013,r,y+0.61));
    for (const y of [5.15,17.46]) b.quad(y<8?0x874838:iron,p(t,30,y),p(u,30,y),[0,y,2],[0,y,2]);
    b.at(0,2,-t,() => {
      b.box(0xb4bbb0,0,6.32,28,0.14,8.51,0.44);
      if (i%6===3) {
        b.disc('sand',0,26,0,0.43,0.43,5.15,9);
        b.disc('lamp',0,26,4.63,0.49,0.49,0.38,9);
      }
    });
  }
  b.box(ink,0,8.48,29.9,17.62,5.65,0.47);
  b.sign(0,11.29,30.17,17.28,'پردیس سینمایی راگا','R A G A   •   C I N E M A','#8f302e');
  b.box(0xb54635,0,0,20,7.3,1.21,3.8);
  b.box(ink,0,1.15,20,7.61,0.12,4.13);
  b.box(0x507384,0,1.27,20,6.88,1.32,3.31);
  b.box(0xb54635,0,2.54,20,7.38,0.83,3.8);
  b.sign(0,2.97,21.94,3,'گیشه','Tickets');
}
