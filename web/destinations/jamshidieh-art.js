import { height } from '../terrain.js';
import { beam } from '../architecture.js';
import { frame } from './jamshidieh-layout.js';
import { at, on, brass, stone, green } from './jamshidieh-craft.js';

const { sin, cos } = Math;
const lime = 0xdcd2ba, ivory = 0xfff2d9, grey = 0x918978, ink = 0x343233;

function carving(b, material, points, radii, n=7) {
  for (let i=1;i<points.length;i++) b.rod(material,points[i-1],points[i],radii[i-1],radii[i],n);
}

// A compact stone figure with interlocking elbows, hands, knees and toes.
// The grain and broken edges are the same as those of its boulder.
export function thinker(b) {
  const x=5841,z=-14021,y=height(x,z);
  b.rock(x,z,2.38,1.89,1.16,grey,y-0.42,9);
  b.rock(x,z,1.24,1.07,1.56,0xbfb39c,y+0.38,8);
  b.ball(lime,x,y+2.01,z-0.26,1.02,1.14,0.79);
  b.ball(lime,x,y+3.45,z+0.15,0.77,0.89,0.71);
  b.lathe(grey,x,z+0.15,y+3.97,[[0.7,0],[0.61,0.27],[0.43,0.36],[0,0.36]],10,1.12,0.08);
  for (const s of [-1,1]) {
    const q=(u,h,v)=>[x+s*u,y+h,z+v];
    b.ball(lime,...q(0.52,1.04,0.88),0.66,0.29,0.53,8);
    b.ball(lime,...q(0.95,1.64,0.28),0.5,0.65,0.59,8);
    carving(b,lime,[q(0.82,2.73,-0.43),q(1.34,2.03,0.72),q(0.99,2.18,1.12),
      q(0.27,2.91,1.08),q(0.22,3.21,0.94)],[0.32,0.26,0.24,0.19,0.2],9);
    b.ball(lime,...q(1.31,2.05,0.75),0.31,0.3,0.29,7);
    b.ball(grey,...q(0.31,3.55,0.77),0.239,0.25,0.091);
    b.ball(ivory,...q(0.31,3.54,0.82),0.161,0.16,0.091);
    b.ball(ink,...q(0.31,3.53,0.89),0.064,0.068,0.036,7);
    b.rod(lime,q(0.06,3.83,0.82),q(0.58,3.77,0.6),0.127,0.108);
    for (let i=0;i<4;i++) {
      const u=0.07+i*0.108;
      b.rod(ivory,q(u,2.97,1.16),q(u,3.25-i*0.02,1),0.066,0.059,6);
      b.rod(lime,q(u*2,1.12,1.28),q(u*2,0.96,1.48-i*0.05),0.12,0.088,6);
    }
    b.flowers(x+s*3.1,z+0.26,1.74,1.1,57);
    b.soil.tree(x+s*4.4,z-1.6,1.48,'hedge');
    b.lamp(x+s*5.45,z-0.2);
  }
  b.rod(lime,[x,y+3.66,z+0.77],[x,y+3.27,z+1.07],0.113,0.161);
  b.label('park',x,z+1.68,0,3.83,y+0.29);
  b.soil.floor('shadow',x,z,7,5.9,0.18);
}

// The metal mountain goat reads almost as a silhouette. Its body is made
// from separate tapered twists of iron suspended from the arched spine.
export function goat(b) {
  const x=5896,z=-14065,y=height(x,z), p=frame(x,z,-0.12);
  const q=(u,h,v)=>at(p(u,v),y+h);
  for (const s of [-1,1]) {
    for (let i=0;i<57;i++) {
      const t=i/56, u=t*3.1-1.52;
      const crown=2.21-0.34*sin(t*2.88)+0.4*(1-t)**5;
      const w=s*(0.2+0.15*sin(t*3));
      const tip=p(u+(t-0.5)*1.01+sin(i*4.8)*0.039,w*1.41);
      const a=q(u,crown,0), joint=q(u,crown-0.28,w);
      const col=[0x302d28,0x4c4946,0x272725,0x423e37][i%4];
      b.rod(col,a,joint,0.046,0.042,4);
      b.rod(col,joint,on(tip,0.21+0.142*sin(i*8.15)),0.045,0.022,4);
    }
    const horn=[q(-1.66,2.76,s*0.119),q(-1.6,3.14,s*0.27),
      q(-1.34,3.42,s*0.52),q(-0.88,3.54,s*0.75),q(-0.34,3.81,s*0.98)];
    carving(b,ink,horn,[0.118,0.084,0.071,0.043,0.006]);
    b.rod(brass,horn[3],horn[4],0.045,0.011);
    b.ball(brass,...q(-1.74,2.74,s*0.191),0.045,0.052,0.028,6);
    b.rod(ink,q(-1.48,2.76,s*0.1),q(-1.19,2.79,s*0.45),0.107,0.022);
  }
  carving(b,ink,[q(-1.24,2.31,0),q(-1.61,2.72,0),q(-2.01,2.45,0),
    q(-2.26,2.42,0)],[0.33,0.239,0.185,0.112],9);
  b.ball(ink,...q(-1.6,2.7,0),0.28,0.216,0.243);
  b.rod(ink,q(-2.03,2.45,0),q(-1.98,2.01,0),0.109,0.008);
  b.rod(ink,q(1.4,2,0),q(1.82,2.73,0),0.107,0.015);
  b.soil.floor('shadow',x,z,6,3,0.18);
  b.label('goat',5899.2,-14065,0,1.74,y+0.99);
}

export function hands(b) {
  const x=5923,z=-13970,y=height(x,z);
  b.box('jamFlag',x,y-0.31,z-0.38,4,2.42,0.81);
  b.box(grey,x,y+2.09,z-0.38,4.14,0.13,0.93);
  for (const s of [-1,1]) {
    const q=(u,h,v)=>[x+s*u,y+h,z+v];
    b.rock(x+s*0.27,z+0.44,0.43,0.44,0.5,lime,y+0.35);
    for (let i=0;i<4;i++) {
      const u=0.09+0.125*i;
      carving(b,lime,[q(u,0.66,0.29),q(u,0.7+0.032*i,0.91),
        q(u,0.99+0.04*i,0.83)],[0.098,0.087,0.066]);
    }
    b.rod(ivory,q(0.42,0.78,0.17),q(0.59,1.16,0.51),0.106,0.073);
    b.flowers(x+s*2.3,z,0.69,0.67,19);
  }
  b.rod(brass,[x,y+1.55,z],[x,y+1.55,z+0.56],0.059);
  b.rod('jamFalls',[x,y+1.55,z+0.56],[x,y+0.76,z+0.6],0.024,0.018,5);
  b.disc('jamWater',x,z+0.6,y+0.78,0.35,0.29,0.05,12);
  b.label('hands',x+1.08,z+0.1,0,1.45,y+1.27,false);
}

// Wings fan from the shoulder. Each primary has a folded ridge and a point,
// so the bird silhouettes work looking up from the paths as well as head-on.
function wings(b, x,y,z, size, colors) {
  for (const s of [-1,1]) {
    const p=(u,h,v)=>[x+s*u*size,y+h*size,z+v*size];
    for (let i=0;i<11;i++) {
      const t=i/10, reach=2.44-1.49*t*t;
      const base = p(0.08,0.06,0.35-t*0.64);
      const a=p(1.09-0.56*t*t,0.66-0.22*t,0.44-0.92*t);
      const end=p(reach,1.28-0.87*t,0.54-1.44*t);
      const l=p(reach-0.32,1.09-0.78*t,0.35-1.41*t);
      const m=p(0.83-0.52*t*t,0.47-0.25*t,0.29-0.98*t);
      b.quad(colors[i%3],base,a,end,l);
      b.quad(colors[(i+2)%3],base,l,m,base);
    }
  }
}

export function birds(b) {
  const x=5946,z=-14001, y=height(x,z)+0.69;
  b.disc('jamFlag',x,z,y-1.62,5.22,2.46,1.57,32);
  b.disc('jamWater',x,z,y-0.065,4.99,2.27,0.069,32);
  b.ring(grey,x,z,y+0.042,5.24,2.51,0.27,32);
  for (const [u,v,s,sign] of [[1.24,-0.14,1.08,-1],[-2.25,0.23,0.78,1],[0.02,1.4,0.52,1]]) {
    const h=y+0.2, a=x+u,c=z+v;
    const q=(f,e,k)=>[a+f*s*sign,h+e*s,c+k*s];
    b.rock(a,c,s*0.86,s*0.53,0.46,stone[1],y-0.1);
    for (const side of [-0.11,0.11]) {
      carving(b,grey,[q(-side,0,side),q(side,0.6,side),q(-side,1.22,side)],[0.045,0.063,0.075]);
    }
    b.ball(lime,...q(0,1.19,0),0.7*s,0.35*s,0.32*s);
    b.rod(grey,q(-0.25,1.2,0),q(-1,1.38,0),0.24*s,0.017);
    carving(b,lime,[q(0.4,1.23,0),q(0.65,1.63,0),q(0.39,2.18,0),q(0.54,2.51,0)],
      [0.21*s,0.11*s,0.096*s,0.11*s]);
    b.ball(lime,...q(0.62,2.5,0),0.24*s,0.179*s,0.16*s);
    b.rod(brass,q(0.79,2.5,0),q(1.54,2.37,0),0.093*s,0.008);
    for (const side of [-0.14,0.14]) b.ball(ink,...q(0.73,2.54,side),0.037*s,0.037*s,0.034*s,5);
    if (s>1) wings(b,a,h+1.25*s,c,0.83,[grey,ivory,lime]);
    else for (const side of [-0.21,0.21])
      b.ball(grey,...q(-0.04,1.26,side),0.59*s,0.23*s,0.083*s,7);
    b.ring('jamFalls',a,c,y+0.017,s,0.64*s,0.021,12);
  }
  for (let i=0; i<43; i++) {
    const t=i*0.61, u=x+4.62*cos(t), v=z+1.91*sin(t);
    if (u>x+2) continue;
    b.rod(green,[u,y,v],[u+0.13*cos(i),y+0.69+0.33*sin(i),v+0.16*sin(t)],0.026,0.011,4);
  }
  b.label('birds',5950.1,-13998.8,0,2.44,height(5950.1,-13998.8)+1.08);
  b.flowers(5942,-13998,2,0.85,43);
}

export function shahnameh(b) {
  const x=5550,z=-14073,y=height(x,z);
  b.rock(x,z,3.1,2.01,1.54,stone[2],y-0.65,9);
  for (const s of [-1,1]) {
    const p=(u,h,v)=>[x+u*s,y+h,z+v];
    const panel=(d,key,a,h)=> b.quad(key,p(0,0.75-d,h),p(a,0.96-d,h-0.46),
      p(a,2.8-d,h-0.92),p(0,2.54-d,h-0.46));
    panel(0,0x77382a,2.75,1.1);
    panel(0.013,ivory,2.57,1.18);
    for (let i=0;i<6;i++) {
      const h=1+i*0.24, v=1.28-i*0.06;
      beam(b,i===0 || i===5 ? brass : 0x8e5533,p(0.29,h,v-0.089),
        p(2+0.24*sin(i),h+0.17,v-0.39),0.028,0.029);
    }
    b.lamp(x+s*4.28,z);
    b.flowers(x+s*3,z+1.7,1.45,0.67,39);
  }
  b.rod(brass,[x,y+0.74,z+1.22],[x,y+2.58,z+0.75],0.077);
  b.label('verse',x,z+1.28,0,4.25,y+1.74,false);
  b.label('garden',x,z+1.9,0,3.73,y+0.31);
  // A copper Simorgh taking wing behind the open pages.
  wings(b,x,y+3.25,z-0.22,1.42,[0x417574,0xd18c3e,0x6da794]);
  b.rod(0x397365,[x,y+2.36,z-0.11],[x,y+3.68,z-0.17],0.19,0.43,9);
  b.ball(0x559084,x,y+3.89,z-0.02,0.34,0.42,0.32);
  b.rod(brass,[x,y+3.91,z+0.18],[x+0.29,y+3.72,z+0.77],0.178,0.019);
  for (let i=-2; i<=2; i++)
    b.rod(brass,[x,y+4.06,z-0.1],[x+0.18*i,y+4.94-0.13*Math.abs(i),z-0.47],0.085,0.012,5);
}
