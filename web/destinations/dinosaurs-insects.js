import { both, Cast, frame, level, local } from './dinosaurs-kit.js';
import { tau } from '../plaza.js';
import { beds } from './dinosaurs-plan.js';

const { cos, sin } = Math;
const ink = 0x211c23, ochre = 0xf2a331, ivory = 0xffecb6;

function stem(b,x,z,h,color,size) {
  const y = h;
  b.shape(0x447731,[[x+0.27,-0.5,z,0.12],[x-0.18,y*0.43,z,0.094],[x,y,z,0.084]],7);
  for (const k of both) {
    b.shape(0x699d35,[[x-0.11,y*0.45,z,0],[x+k*0.56,y*0.52,z,0.153,0.29],
      [x+k*1.23,y*0.65,z,0]],7);
  }
  for (let i=0;i<11;i++) {
    const t = i*tau/11;
    b.at(x,y,z,t,()=>{
      b.shape(i%2 ? color : 0xffcb42,[[0,0,0,0.06],[size*0.53,0.1,0,0.095,0.219*size],
        [size,0.08,0,0.057,0.16*size],[size*1.105,0.15,0,0]],7,1);
    });
  }
  b.oval(0xc86a19,x,y+0.148,z,size*0.39,0.185,size*0.39,10);
}

function mantis(b,ground) {
  const green=0x70aa38;
  b.shape(0x7ab637,[[-2.8,1.81,0,0],[-1.88,1.52,0,0.53,0.58],[-0.4,1.27,0,0.352],
    [0.51,1.43,0,0.229],[0.92,2.52,0,0.21],[1.27,3.54,0,0.247]],12,3);
  b.shape(0x436a2e,[[-2.94,1.8,0,0],[-1.24,2.01,0,0.22,0.622],[0.18,1.69,0,0.078]],10);
  b.shape(green,[[1.31,3.25,0,0],[1.32,3.56,0,0.417,0.44],[1.25,3.94,0,0.39,0.66],
    [1.23,4.14,0,0]],11);
  for (const k of both) {
    b.oval(0xc9d141,1.43,3.919,k*0.521,0.27,0.28,0.241);
    b.oval(ink,1.61,3.945,k*0.66,0.056,0.073,0.048,6);
    b.shape(ink,[[1.36,4.06,k*0.212,0.028],[1.74,4.754,k*0.46,0.025],
      [2.26,5.19,k*0.87,0]],6,3);
    b.shape(green,[[1,2.97,k*0.18,0.12],[1.43,2.39,k*0.591,0.147],
      [1.722,2.13,k*0.722,0.092]],9);
    b.shape(0x96ba3b,[[1.72,2.13,k*0.72,0.083],[2.217,2.792,k*0.854,0.202],
      [2.62,3.37,k*0.89,0.118],[2.74,3.61,k*0.92,0]],8);
    b.rod(0x637b28,[2.608,3.353,k*0.89],[2.349,2.09,k*0.93],0.082,0.011);
    for (let i=0;i<5;i++)
      b.rod(0xf1df72,[2.31+i*0.06,2.682+i*0.121,k*0.838],[2.443+i*0.047,2.51+i*0.134,k*0.85],
        0.041,0.002,5);
    for (const side of both) {
      const x=side*1.78-0.42, z=k*1.32;
      b.rod(green,[side*0.48-0.29,1.23,k*0.29],[x,2.039,z],0.152,0.087);
      b.rod(0x5d7826,[x,2.039,z],[x+side*0.47,ground(x+side*0.47,z*1.37),z*1.37],0.09,0.045);
    }
  }
}

function ladybird(b,ground) {
  b.oval(ink,0,1.02,0,1.87,0.588,1.344,12);
  b.oval(0xe23418,-0.36,1.31,0,1.66,1.08,1.38,18);
  b.oval(ink,1.17,1.377,0,0.726,0.68,1.043,12);
  b.oval(ink,1.84,1.21,0,0.596,0.482,0.719,10);
  const seam = t => [-0.36+1.67*cos(t),1.31+1.086*sin(t),0];
  for(let j=0;j<12;j++) b.rod(ink,seam(j*tau/24),seam((j+1)*tau/24),0.027,0.027,5);
  b.oval(ink,0.59,2.177,0,0.306,0.155,0.317);
  for (const k of both) {
    for (const [x,y,z] of [[-1.446,1.866,0.721],[-0.519,1.688,1.262],[0.267,1.985,0.889]])
      b.oval(ink,x,y,k*z,0.337,0.283,0.238,10);
    b.oval(ivory,1.452,1.751,k*0.694,0.217,0.167,0.193);
    b.shape(ink,[[2.15,1.38,k*0.23,0.053],[2.72,1.8,k*0.613,0.042],
      [2.83,1.95,k*0.669,0.091],[2.91,2.02,k*0.72,0]],6);
    for(let i=-1;i<=1;i++) {
      const x=i*1.45+0.17, z=k*1.71;
      b.rod(ink,[i,0.91,k*0.74],[x,1.161,z],0.121,0.091);
      b.rod(ink,[x,1.161,z],[1.16*x,ground(x*1.16,z*1.22),z*1.22],0.084,0.043);
    }
  }
}

function web(b,ground) {
  const line = 0xd1dad3;
  const point = (t,r) => [5.4*r*cos(t),3.64+3.16*r*sin(t),-0.27*r];
  for (const k of both) {
    b.shape(0x76513a, [[k*4.74,ground(k*4.74,0)-0.35,0,0.427],[k*5.36,2.42,-0.33,0.315],
      [k*4.8,5.14,-0.363,0.25],[k*4.95,6.52,-0.59,0.14],[k*4.5,7.44,-0.705,0.02]],8);
    b.rod(0x684732,[k*4.8,5.126,-0.33],[k*1.88,7.259,-0.33],0.159,0.086);
  }
  for (let i=0; i<16; i++) {
    const t=i*tau/16, u=t+tau/16;
    b.rod(line,point(t,0.01),point(t,1),0.024,0.032,4);
    for(let j=2;j<=8;j++)
      b.rod(line,point(t,j/8),point(u,j/8),0.022,0.022,4);
  }
  b.oval(ink,0,3.31,0.44,0.833,0.817,0.787,12);
  b.oval(0x352528,0,4.488,0.32,1.063,1.326,0.955,14);
  for(let i=0;i<5;i++) {
    const dy=(i-2)*0.422;
    b.oval(i%2 ? 0xb94a27 : ochre,0,4.47+dy,1.239-0.31*dy*dy,
      0.659-0.29*dy*dy,0.144,0.126);
  }
  for (const k of both) {
    for(let i=0;i<4;i++) {
      const y=2.814+0.339*i, h=[1.698,2.71,4.791,6.07][i], l=[2.19,3.513,3.683,2.2][i];
      const elbow=[k*l*0.69,h,1.39], wrist=[k*l,h+0.153,0.556];
      b.rod(ink,[k*0.451,y,0.62],elbow,0.155,0.126);
      b.rod(ochre,elbow,wrist,0.142,0.085);
      b.rod(ink,wrist,[k*(l+0.35),h-0.39,-0.21],0.083,0.021);
      b.oval(0x984626,...elbow,0.182,0.164,0.166,6);
      b.oval(0x556173,k*(0.104+0.144*i),3.036+0.09*i,1.189-0.039*i,0.102,0.097,0.104,6);
    }
    b.shape(0xb8773b, [[k*0.21,2.999,1.05,0.197],[k*0.256,2.674,1.23,0.152],
      [k*0.077,2.544,1.241,0]],7);
  }
  b.box(0x62402c,0,6.41,-0.35,5.2,1.534,0.17);
  b.sign('bugs',0,7.17,-0.24,5.08);
}

// Each fore and hind wing is a fan of coloured cells between dark veins.
function butterfly(parent,m) {
  const b = new Cast();
  b.oval(ink,0,0,0,0.256,1.171,0.261,10);
  b.oval(ink,0,1.167,0.03,0.312);
  const pivots = [];
  for (const k of both) {
    b.shape(ink,[[k*0.074,1.24,0,0.042],[k*0.31,1.75,0.12,0.025],
      [k*0.754,2.19,0.14,0.04]],6);
    b.oval(0x3f8e93,k*0.193,1.27,0.223,0.107);
    const pivot=frame(parent,k*0.1);
    const wing = new Cast();
    const edge = [[0.134,0.773],[0.801,1.412],[1.891,2.02],[2.788,2.268],
      [3.481,2.209],[3.831,1.89],[3.724,1.296],[3.438,0.663],
      [2.819,0.105],[2.191,-0.087],[2.731,-0.514],[2.986,-1.081],
      [2.734,-1.672],[2.421,-1.785],[2.12,-2.337],[1.863,-1.843],
      [1.374,-1.865],[0.867,-1.62],[0.28,-1.103],[0.047,-0.446]];
    const cell=(i,r) => [k*edge[i][0]*r,edge[i][1]*r,0.076*sin(0.82*i)*r-0.15*r];
    for(let i=1;i<edge.length;i++) {
      for (const [r,q,color] of [[0,0.33,0x243f58],[0.33,0.719,i%2 ? 0x00b8c2 : 0x289dda],
        [0.719,0.89,i < 9 ? 0x2652a1 : 0x137ba9],[0.89,1,ink]])
        wing.quad(color,cell(i-1,r),cell(i,r),cell(i,q),cell(i-1,q));
      wing.rod(ink,cell(i,0),cell(i,1),0.032,0.026,4);
      if (i%2 === 0) {
        const [x,y,z] = cell(i,0.93);
        wing.oval(ivory,x,y,z+0.024,0.094,0.071,0.033,6);
      }
    }
    for (const [x,y] of [[2.64,1.137],[1.819,-1.12]]) {
      wing.oval(ink,k*x,y,-0.058,0.425,0.38,0.076,10);
      wing.oval(ochre,k*x,y,0.018,0.342,0.285,0.049,10);
      wing.oval(ink,k*x,y,0.066,0.181,0.193,0.031,8);
    }
    wing.finish(pivot,m);
    pivots.push(pivot);
  }
  b.finish(parent,m);
  return t => {
    pivots[0].rotation.y = 0.314 + 0.311*sin(1.94*t);
    pivots[1].rotation.y = -pivots[0].rotation.y;
  };
}

function honeybee(parent,m) {
  const b = new Cast();
  b.oval(0x865131,0,0,0,0.81,0.67,0.653,12);
  b.oval(ink,0.951,-0.097,0,0.583,0.639,0.587,10);
  for (let i=0;i<6;i++) {
    const r=0.68-0.042*(i-2)**2;
    b.oval(i%2 ? ink : ochre,-0.669-i*0.331,0.17,0,0.458,r,r,10);
  }
  for (const k of both) {
    b.oval(0x535160,1.141,-0.026,k*0.473,0.233,0.388,0.186,8);
    b.rod(ink,[1.32,0.27,k*0.24],[1.867,0.667,k*0.424],0.042,0.022);
    b.shape(0xa6dede,[[0,0.39,k*0.241,0.094],[-0.53,1.087,k*0.973,0.451,0.119],
      [-1.53,1.76,k*1.689,0.633,0.093],[-2.31,1.853,k*1.986,0]],10,3);
    for (let i=-1;i<=1;i++) {
      b.rod(ink,[i*0.487,-0.245,k*0.27],[i*0.763,-0.679,k*0.835],0.092,0.055);
      b.rod(ink,[i*0.763,-0.679,k*0.835],[i*0.892-0.28,-1.227,k*0.661],0.075,0.035);
    }
  }
  b.finish(parent,m);
  return t => {
    parent.position.y = 3.434+sin(t*2.7)*0.21;
    parent.rotation.z = -0.291 + 0.106*cos(t*2.7);
  };
}

export function insects(root,m,b) {
  const moves = [];
  for (const name of ['mantis','web','beetle','wings','bee']) {
    const bed = beds[name], [x,z,,,a] = bed, y=level(x,z);
    b.at(x,y,z,a,()=>{
      const ground = (u,v) => level(...local(bed,u,v))-y;
      if (name==='mantis') mantis(b,ground);
      if (name==='web') web(b,ground);
      if (name==='beetle') ladybird(b,ground);
      if (name==='wings' || name==='bee') {
        const g = frame(root,x,y,z,a);
        if (name==='wings') {
          stem(b,0,0,1.871,0xd95669,1.384);
          moves.push(butterfly(frame(g,0,3.64,0),m));
        } else {
          stem(b,1.413,0,2.104,0xff884a,1.72);
          moves.push(honeybee(frame(g,0,3.47,0),m));
        }
        for(const k of both) stem(b,k*(name==='bee' ? 2.71 : 4.322),-0.823,
          1.779+k*0.48,0xffdd85,1.03);
      }
    });
  }
  return moves;
}
