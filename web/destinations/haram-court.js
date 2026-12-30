import { beam } from '../architecture.js';
import { tau } from '../plaza.js';
import { cream, bronze, ink, turquoise, sides } from './haram-kit.js';
import { blueDome } from './haram-shrine.js';
import { wings, pavilions, beds, trees, benches, lamps } from './haram-plan.js';

const { sin,cos,PI } = Math;

function wing(b,w,d,h) {
  b.box('stone',0,-2,0,w,h+2,d);
  b.box(cream,0,h,0,w+0.58,0.42,d+0.58);
  b.box(bronze,0,h-0.77,0,w+0.24,0.28,d+0.24);
  for (let i=0;i<4;i++) b.at(0,0,i*PI/2,() => {
    const len=i%2 ? d : w, z=(i%2 ? w : d)/2;
    const n=Math.max(2,Math.round(len/6.4));
    b.wall('relief',[-len/2,z+0.035],[len/2,z+0.035],-0.56,h-2.37,n,1);
    b.wall('tile',[-len/2,z+0.046],[len/2,z+0.046],h-2.88,1.35,n*2,0.48);
    for (let j=0;j<=n;j++) {
      const x=len*(j/n-0.5);
      b.box(cream,x,-1.7,z+0.08,0.48,h+1.01,0.53);
    }
  });
}

function books(b) {
  for (let j=0;j<3;j++) {
    b.box(bronze,0,1.15+j*0.49,0.43,4.64,0.069,0.52);
    for (let i=0;i<18;i++) {
      const tint=[0xa14331,0xc1ac61,0x29354b,0x21736f,0x643748][(j+3*i)%5];
      const x=i*0.24-2, y=1.22+j*0.49;
      b.box(tint,x,y,0.51,0.217,0.34+0.052*sin(i*7),0.17);
      b.wall(cream,[x-0.075,0.6],[x+0.075,0.6],y+0.19,0.042);
    }
  }
}

function beads(b) {
  const colors=[0xcf7650,0x21a89a,0xffcb74,0xb6b9b3,0xa7473c];
  b.box(bronze,0,2.4,0.8,4.46,0.1,0.14);
  for (let j=0;j<8;j++) {
    const x=(j-3.5)*0.54, h=0.83+0.13*sin(j*6.92), color=colors[j%5];
    for (let i=0;i<20;i++) {
      const a=i*tau/20, y=2.41-h*(1-cos(a))/2, u=x+0.16*sin(a);
      b.quad(color,[u-0.039,y,0.83],[u,y-0.042,0.83],[u+0.039,y,0.83],[u,y+0.042,0.83]);
    }
    b.box(color,x,2.22-h,0.83,0.058,0.18,0.073);
    b.lathe(color,x,1.85,1.05,[[0.091,0],[0.091,0.2],[0.04,0.27],[0.04,0.32]],6);
    b.box(bronze,x,1.36,1.85,0.09,0.09,0.09);
  }
}

function carpets(b) {
  for (const x of [-1.57,0,1.57]) {
    b.wall('carpet',[x-0.72,0.48],[x+0.72,0.48],0.63,2.26);
    for (let j=-4;j<=4;j++) b.wall(cream,[x+j*0.14,0.49],[x+j*0.14+0.068,0.49],0.47,0.17);
  }
  for (let j=0;j<5;j++) {
    const x=j*0.75-1.6;
    b.box(j%2?turquoise:bronze,x,1.04,1.85,0.68,0.13,0.94);
    b.floor('carpet',x,1.85,0.67,0.93,1.18);
  }
}

function bazaar(b) {
  b.at(216,-62,0,() => {
    b.box(ink,0,4.84,0.34,26,2,0.74);
    b.sign('bazaar',0,5.92,0.73,7.45);
  },0);
  for (let i=0;i<10;i++) b.at(183.6+7.2*i,-62,0,() => {
    const kind=i%3, k=[0x08777a,0x975145,0x315e80][kind];
    b.box(ink,0,-0.46,0.18,7.17,4.17,0.36);
    b.box(0x694537,0,0.12,1.85,6.65,0.86,1.08);
    b.wall('tile',[-3.29,2.41],[3.29,2.41],0.2,0.64,6,0.5);
    b.box(cream,0,0.99,1.85,6.87,0.074,1.21);
    for (const s of sides) {
      b.box(bronze,s*3.43,0,1.35,0.17,3.8,2.72);
      b.box('light',s*1.94,3.28,1.88,0.82,0.1,0.21);
    }
    for (let j=0;j<12;j++) {
      const x=0.6*j-3.6;
      b.quad(j%2?k:cream,[x,4.02,0.14],[x+0.6,4.02,0.14],[x+0.6,3.32,3.8],[x,3.32,3.8]);
      b.wall(j%2?k:cream,[x,3.81],[x+0.6,3.81],3.08,0.24);
    }
    b.sign(['carpets','beads','books'][kind],0,3.39,3.86,3.4);
    b.floor('lampPool',0,3.4,7,6,0.183);
    [carpets,beads,books][kind](b);
  },0);
}

// Two shaded water stops in the east court; the small taps face the
// pedestrian axis, with the blue canopy visible above the garden heads.
function drinks(b,z) {
  b.at(218,z,z>0?PI:0,() => {
    b.box('stone',0,-1,0,11,6,10);
    b.box(bronze,0,4.82,0,11.67,0.29,10.64);
    b.box(cream,0,5.1,0,12,0.44,11.24);
    blueDome(b,4.48,5.5);
    b.wall('tile',[-5,5.02],[5,5.02],0.13,4.61,7,3);
    b.sign('water',0,3.56,5.09,4.58);
    b.box('stone',0,0.14,5.35,9.78,0.73,0.64);
    b.box(cream,0,0.83,5.41,9.9,0.17,0.89);
    b.floor(turquoise,0,5.47,9.6,0.54,1.01);
    for (let x=-4;x<=4;x++) {
      b.box(bronze,x,1.47,5.18,0.09,0.09,0.35);
      b.box(bronze,x,1.38,5.37,0.086,0.18,0.09);
    }
  },0);
}

export function buildings(b) {
  for (const [x,z,w,d] of wings) b.at(x,z,0,() => wing(b,w,d,15),0);
  for (const [x,z] of pavilions) b.at(x,z,0,() => {
    wing(b,35,38,16.3);
    blueDome(b,11.4,16.7);
  },0);
  b.at(218,63,PI,() => {
    b.box(cream,0,5.62,1.55,24,1.12,3.13);
    b.sign('museum',0,6.46,3.14,9.4);
  },0);
  b.at(-278,31,-PI/2,() => b.sign('post',0,5.14,0.16,7.55),0);
  b.at(-56,-80,PI,() => {
    wing(b,48,22,6.7);
    b.sign('lost',0,4.38,11.2,6.63);
  },0);
  for (const [z,d] of [[-19,26],[9,12],[-56,10]]) b.at(-92,z,0,() => wing(b,10,d,7.9),0);
  drinks(b,-24);
  drinks(b,18);
  bazaar(b);
}

function lamp(b) {
  b.lathe(ink,0,0,0.1,[[0.24,0],[0.24,0.46],[0.12,0.69],[0.067,4.25],[0.23,4.63]],8);
  for (const s of sides) {
    beam(b,bronze,[0,3.85,0],[0.74*s,4.46,0],0.094);
    b.lathe('light',s*0.74,0,4.4,[[0.12,0],[0.26,0.36],[0.24,0.62]],6);
    b.lathe(ink,s*0.74,0,4.99,[[0.32,0],[0.08,0.22],[0.01,0.36]],6);
  }
  b.floor('lampPool',0,0,12,12,0.19);
}
function planting(b,x,z,w,d) {
  b.floor('grass',x,z,w,d,0.129,3);
  for (const s of sides) {
    b.floor('edge',x,z+s*d/2,w+0.37,0.24,0.149);
    b.floor('edge',x+s*w/2,z,0.24,d,0.15);
  }
  for (let i=0;i<13;i++) {
    const a=x-12+2*i;
    b.box(0x4d6933,a,0.07,z,2.04,0.46,3.6);
    for (let j=0;j<14;j++) {
      const u=a+cos(6.78*j+i), v=z+1.5*sin(j*2.7), h=0.68+0.13*cos(i+j);
      const tint=[0xc84261,0xffcf48,0xff8a59,0xffeef0][(i+j)%4];
      b.quad(tint,[u-0.16,h,v-0.09],[u,h-0.17,v],[u+0.17,h,v+0.09],[u,h+0.14,v]);
    }
  }
}

function landscaping(b,metro) {
  for (const [x,z,h,k] of trees) if ((x>440)===metro) b.plant(x,z,h,k);
  for (const [x,z,a] of benches) if ((x>440)===metro) b.at(x,z,a,() => {
    for (const s of sides) b.box(ink,s*0.8,0.1,0,0.14,0.55,0.5);
    for (const i of [-1,0,1]) b.box(0x9c623c,0,0.61,0.19*i,2.37,0.06,0.17);
  },0);
  for (const [x,z] of lamps) if ((x>440)===metro) b.at(x,z,Math.abs(z)>90?0:PI/2,() => lamp(b),0);
}

// Thin intersecting ribbons describe the jets, leaving the water texture
// free to move without allocating any per-particle meshes.
function jet(b,x,z,dx,dz,h) {
  const p=(j,u,v) => {
    const t=j/9;
    return [x+t*dx+u,0.48+4*h*t*(1-t),z+t*dz+v];
  };
  for (let j=0;j<9;j++) for (const [u,v] of [[0.037,0],[0,0.037]])
    b.quad('spray',p(j,-u,-v),p(j,u,v),p(j+1,u,v),p(j+1,-u,-v));
  b.box('light',x,0.37,z,0.15,0.12,0.15);
}

export function grounds(b) {
  b.floor('marble',-3,0,626,144,0.108,8);
  for (const s of sides) {
    b.floor('marble',0,s*127,79,110,0.108,8);
    b.floor('strip',-3,s*10,626,0.41,0.13);
    b.floor('strip',s*32,0,0.39,360,0.134);
    b.floor('strip',-3,s*12,626,0.15,0.13);
    for (const x of [-263,-196,-112,96,164,238]) b.floor('strip',x,s*31,0.32,42,0.131);
  }
  for (const bed of beds) planting(b,...bed);
  landscaping(b,false);
  b.at(-180,-6,0,() => {
    b.lathe('stone',0,0,0,[[12.74,0],[12.74,0.56],[12.14,0.56],[12.14,0.31]],32);
    b.ring('pool',0,0,0.36,12.31,12.31,11.07,48);
    b.ring('strip',0,0,0.13,14.4,14.4,0.26);
    for (let i=0;i<16;i++) {
      const a=tau*i/16, u=cos(a), v=sin(a);
      jet(b,10.86*u,10.86*v,-5.7*u,-5.7*v,1.58+0.44*(i%2));
    }
    b.lathe('tile',0,0,0,[[1.6,0.34],[1.6,0.79],[0.84,0.97],[0.58,1.65],[1.8,2.17]],24);
    b.lathe(cream,0,0,0,[[1.8,2.14],[1.88,2.46],[0.01,2.48]],24);
    for (let i=0;i<8;i++) jet(b,0,0,2.3*cos(tau*i/8),2.3*sin(tau*i/8),3.7);
  });
}

export function promenade(b) {
  b.floor('marble',565,-10,214,31.5,0.105,7);
  b.floor('marble',686,-9,28,12,0.105,6);
  // The mapped footpaths flank the long water rectangle. Neither the
  // pavement nor the new rim extends onto the two roads by Gate 3.
  b.floor('pool',557,-8,178.32,13.66,0.365,3.65);
  for (const s of sides) {
    for (let j=0;j<18;j++) b.box('stone',557+(j-8.5)*179/18,0, -8+s*6.98,179/18,0.53,0.46);
    b.box('stone',557+s*89.26,0,-8,0.48,0.53,13.53);
    b.floor('strip',557,-8+8.8*s,186,0.26,0.125);
    for (let i=0;i<12;i++) jet(b,480.5+i*14,-8+s*5.64,0,-s*4.25,1.13+0.82*(i%3===0));
  }
  for (let i=0;i<6;i++) jet(b,487.5+i*28,-8,0.45,0,2.58);
  b.at(696,-4,-PI/2,() => {
    for (const s of sides) b.box(ink,2.48*s,0,0,0.15,3.34,0.16);
    b.box(bronze,0,1.64,0,5.48,1.53,0.21);
    b.sign('walk',0,2.41,0.12,5.32);
    b.at(0,0,PI,() => b.sign('metro',0,2.41,0.12,5.32));
  },0);
  landscaping(b,true);
}
