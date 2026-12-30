import { shops } from './rey-plan.js';
import { PI, sides, tau, sin, cos, cream, wood, ochre, ink, iron, gold, teal, jade } from './rey-craft.js';

const trades = [
  ['ادویه و زعفران','Spices  ·  Saffron'],
  ['فرش و گلیم','Carpets  ·  Kilim'],
  ['ظروف مسی','Copper vessels'],
  ['عطاری','Herbs  ·  Remedies'],
  ['تسبیح و مهر','Prayer beads'],
  ['سوهان و گز','Sohan  ·  Gaz'],
  ['چایخانه','Tea house'],
];
const spices = [0xeb9b17,0x9a371d,0xc84a28,0xffd692,0x9c8139,0x823937,0x8e9959];
function stock(b,kind) {
  if (kind===0 || kind===3) {
    for (let i=-2;i<=2;i++) {
      const x=i*0.68, z=i%2?0.31:0.51;
      b.lathe(cream,x,z,0.87,[[0.21,0],[0.31,0.23],[0.29,0.33],[0.23,0.31]],9);
      b.lathe(spices[i+kind+2],x,z,1.14,[[0.27,0],[0.05,0.26],[0,0.28]],9);
    }
    for (let i=-4;i<=4;i++) b.box(spices[(i+5)%7],i*0.45,1.56,0.17,0.34,0.63,0.24);
  } else if (kind===1) {
    for (let i=-1;i<=1;i++) {
      const x=i*1.39;
      b.wall(i?'silk':'carpet',[x-0.64,0.25],[x+0.64,0.25],0.75,1.99,1,1);
      for (let j=0;j<4;j++) b.box([cream,wood,teal,0x9d3e2d][j],x,0.92+0.094*j,0.64,1.23,0.08,0.54);
    }
  } else if (kind===2 || kind===6) {
    for (let i=-1;i<=1;i++) {
      const x=i*1.17;
      b.lathe(i?ochre:gold,x,0.48,0.9,[[0.31,0],[0.17,0.13],[0.17,0.26],[0.38,0.35],
        [0.34,0.69],[0.22,0.81],[0.27,0.85],[0.09,0.93],[0.07,1.03]],10);
      for (const s of sides) b.box(wood,x+s*0.41,1.47,0.48,0.18,0.094,0.09);
      b.box(gold,x,1.21,0.85,0.088,0.078,0.26);
    }
    for (let j=-3;j<=3;j++) b.box(cream,j*0.45,2.1,0.21,0.21,0.27,0.18);
  } else if (kind===4) {
    for (let i=-3;i<=3;i++) {
      const x=i*0.53, t=[cream,gold,jade,0x923639][(i+3)%4];
      for (let j=0;j<12;j++) {
        const a=tau*j/12;
        b.box(t,x+0.144*cos(a),1.93+0.48*sin(a),0.29,0.078,0.115,0.064);
      }
      b.box(t,x,1.24,0.29,0.057,0.24,0.063);
    }
  } else {
    for (let i=-3;i<=3;i++) {
      const y=1.04+0.1*((i+3)%3);
      b.disc(i%2?teal:0x9c3d29,i*0.53,0.54,0.91,0.25,0.25,y-0.91,8);
      b.disc(gold,i*0.53,0.54,y,0.23,0.23,0.047,8);
      b.box(cream,i*0.53,1.98,0.19,0.43,0.37,0.17);
    }
  }
}
// Front on +Z. Individual shop bays face the mapped crossing, not the street grid.
function stall(b,i) {
  const kind=i%trades.length;
  b.wall(ink,[-2.25,0.02],[2.25,0.02],0.15,3.55);
  for (const s of sides) b.box(wood,s*2.18,0.15,0.13,0.18,3.61,0.29);
  b.box(wood,0,0.12,0.39,4.27,0.72,0.8);
  b.box(ochre,0,0.83,0.43,4.33,0.087,0.96);
  for (const y of [1.53,2.04]) b.box(wood,0,y,0.13,4.13,0.065,0.31);
  b.box('mosaic',0,2.81,0.11,4.47,0.91,0.27);
  b.sign(0,3.25,0.27,3.23,...trades[kind],['#904224','#075763','#463140'][kind%3]);
  b.box('lamp',0,2.71,0.37,2.63,0.049,0.072);
  stock(b,kind);
}
function vault(b,start,end,salt) {
  b.floor('pave',0,(start+end)/2,7.19,end-start,0.132,1.41);
  const n=Math.round((end-start)/6.03), step=(end-start)/n;
  for (let i=0;i<n;i++) {
    const z=start+i*step;
    // Two centred arches form a pointed barrel; leave clerestory slots.
    const p=(j,v) => [3.65*sin(j*PI/16),3.6+3.1*Math.sqrt(1-Math.abs(sin(j*PI/16))**1.5),z+v];
    for (let j=-8;j<8;j++) {
      const d=j===0||j===-1?step-0.39:step;
      b.quad('brick',p(j,0),p(j+1,0),p(j+1,d),p(j,d));
    }
    b.arch(0,z,3.17,3.6,2.77,0.46,0.44,'russet',i%3?'brick':'mosaic',0,12);
    if (i%2===0) {
      b.box(iron,0,4.53,z,0.051,1.88,0.051);
      b.lathe(gold,0,z,3.76,[[0.02,0],[0.31,0.21],[0.32,0.67],[0.07,0.89]],6);
      b.lathe('lamp',0,z,3.76,[[0.33,0.22],[0.33,0.68]],6);
    }
    for (const s of sides) {
      b.at(s*3.47,z+step*0.5,s*PI/2,() => stall(b,(i+salt)*2+s+2));
    }
  }
}
function crossing(b) {
  b.floor('pave',0,0,8.6,8.6,0.143,1.83);
  for (let j=0;j<4;j++) b.at(0,0,j*PI/2,() => {
    b.arch(0,3.61,3.2,3.64,2.77,0.56,0.64,'brick','mosaic',7.29);
    b.box('russet',3.65,0,3.65,0.92,7.3,0.92);
    b.box('turquoise',3.65,1.38,3.65,0.97,1.29,0.97);
  });
  b.lathe('brick',0,0,7.26,[[5.27,0],[4.77,0.29],[4.13,1.36],[3.03,2.23],[1.81,2.85],[0.9,3.16]],24);
  b.lathe('mosaic',0,0,7.26,[[4.75,0.24],[4.29,0.93],[4.16,1.23]],24);
  b.lathe(gold,0,0,10.38,[[0.94,0],[0.94,0.27],[0.84,0.29]],24);
  b.lathe(iron,0,0,4.96,[[1.65,0],[1.65,0.13],[1.48,0.13]],24);
  for (let i=0;i<12;i++) {
    const a=i*PI/6,x=1.57*cos(a),z=1.57*sin(a);
    b.lathe('lamp',x,z,4.22,[[0.03,0],[0.19,0.24],[0.16,0.54],[0.04,0.75]],6);
    b.at(0,0,a,() => b.quad(iron,[1.55,5,0],[1.59,5,0],[0.91,10.42,0],[0.87,10.42,0]));
  }
}

export function bazaar(b) {
  for (const [x,z,w,d] of shops) {
    b.box('brick',x,-0.27,z,w,5.92,d);
    b.box('sand',x,5.63,z,w+0.13,0.22,d+0.13);
    b.box('old',x,0,z,w+0.02,0.77,d+0.02);
  }
  vault(b,-38.5,-3.5,0);
  vault(b,3.5,62.5,9);
  b.at(0,0,PI/2,() => vault(b,3.5,49.5,20));
  crossing(b);
  b.at(0,-38.5,PI,() => {
    b.arch(0,0,3.26,3.52,2.77,0.88,1.17,'brick','mosaic',8.55);
    b.sign(0,7.84,0.61,4.43,'بازار تاریخی ری','Rey Old Bazaar');
  });
  b.at(-49.5,0,PI/2,() => {
    b.arch(0,0,3.26,3.52,2.78,0.88,1.07,'brick','mosaic',8.55);
    b.sign(0,7.84,0.57,4.34,'چهارسوق بازار','Chaharsu');
  });
  b.at(0,62.5,0,() => {
    b.arch(0,0,3.17,3.59,2.77,0.67,1.07,'brick','mosaic',8.21);
    b.sign(0,7.44,0.57,4.42,'بازار حضرتی','Hazrati Bazaar');
  });
  b.path([[-55,0],[19,0]],5,'pave',0.11);
  b.path([[-60,67],[-4,67],[5,111]],4.8);
  b.path([[-54,50],[-10,50]],4.5);
  b.path([[-64,112],[-2,112]],3.7);
  // The courts are open to the sky. A fabric souk under striped awnings
  // looks onto an old-style blue-tiled howz.
  for (const [x,z,r,d] of [[-33,26,3.2,5.2],[-36,93,3,6]]) {
    b.floor('pave',x,z,17.1,30,0.136,2);
    b.pool(x,z,r,d);
    for (const s of sides) {
      for (const t of sides) {
        b.tree(x+4.41*s,z+t*8.46,6.11,'plane');
        b.lamp(x+s*4.21,z+6.46*t);
      }
    }
  }
  for (const s of sides) {
    b.at(-36+s*8.45,93,s*PI/2,() => {
      for (let j=-2;j<=2;j++) {
        const x=j*5.29;
        b.box(wood,x,0,0,5.2,0.4,0.68);
        b.wall(j%2?'carpet':'silk',[x-2.37,0.16],[x+2.37,0.16],0.42,2.72,2,1);
        for (let n=-3;n<=3;n++) {
          const a=x+n*0.73;
          b.quad(n%2?0xac3a30:cream,[a-0.37,3.36,0],[a+0.37,3.36,0],
            [a+0.37,2.89,1.61],[a-0.37,2.89,1.61]);
        }
        b.arch(x,0.31,2.31,2.66,1.42,0.37,0.54,'brick','russet',0,10);
      }
    });
  }
}
