import { Plaza, tau } from '../plaza.js';
import { mats } from '../scenery.js';
import { groundGroup } from '../terrain.js';
import { X, Z, beds, benches, lamps, trees } from './dinosaurs-plan.js';
import { both, Cast, frame, level, local } from './dinosaurs-kit.js';
import { herd, jaws } from './dinosaurs-animals.js';
import { insects } from './dinosaurs-insects.js';

const { cos, sin, PI } = Math;
const bark = 0x68402d, wood = 0xa8683a, rope = 0xd4ae72, iron = 0x2d3e36;
const paint = 0x187052, cream = 0xffedb5;

function deer(b, antlers) {
  const fur = antlers ? 0xb58257 : 0xe7c69a;
  b.shape(fur,[[-1,1.23,0,0],[-0.61,1.21,0,0.392,0.282],[0.12,1.17,0,0.352,0.284],
    [0.631,1.34,0,0.293],[0.851,1.983,0,0.156],[0.926,2.095,0,0]],10);
  b.shape(fur,[[0.712,2.014,0,0],[0.932,2.04,0,0.19,0.155],
    [1.26,1.993,0,0.113,0.099],[1.365,2.012,0,0]],8);
  b.oval(iron,1.318,2.026,0,0.089,0.068,0.081,6);
  for (const k of both) {
    b.oval(0x291e18,1.006,2.093,k*0.14,0.033,0.034,0.02,6);
    b.shape(fur,[[0.89,2.138,k*0.097,0.051],[0.775,2.249,k*0.23,0.085],
      [0.643,2.331,k*0.284,0]],7);
    for (const side of both) {
      const x=side*0.511, z=k*0.163;
      b.shape(fur,[[x,1.32,z,0.144],[x,1.018,z,0.141],[x+side*0.078,0.526,z,0.06],
        [x+k*0.108,-0.01,z,0.034]],7);
      b.rod(iron,[x+k*0.108,0.09,z],[x+k*0.132,-0.112,z],0.045,0.074);
    }
    if (antlers) {
      const horn = 0x765030;
      b.shape(horn,[[0.878,2.17,k*0.088,0.052],[0.612,2.428,k*0.312,0.041],
        [0.137,2.602,k*0.427,0.026],[0.036,2.861,k*0.533,0]],6);
      b.rod(horn,[0.731,2.354,k*0.231],[1.124,2.609,k*0.358],0.042,0.003);
      b.rod(horn,[0.406,2.483,k*0.372],[0.507,2.851,k*0.474],0.037,0.003);
    }
  }
}

function gate(root,b,m) {
  const y=level(27,-65);
  b.at(27,y,-65,PI,()=>{
    for (const k of both) {
      b.box('stone',k*4.74,-1.28,0,4.27,5.75,3.54);
      for (let j=0;j<4;j++) {
        b.rock(k*4.88,0.34+j*1.29,0,2.71,1.733,2.43,j*2.35+k);
        b.rock(k*3.47,0.55+j*1.077,1.41,1.15,1.472,1.037,2*j+k);
        b.rock(k*6.223,0.53+j*1.046,1.24,1.42,1.092,1.22,8*j-k);
      }
      b.rock(k*4.53,5.218,0,1.84,0.833,1.916);
      b.rock(k*2.53,5.62,0.01,1.584,1.89,1.576);
      b.at(k*4.812,5.881,0.161,k===1 ? PI+0.46 : -0.46,()=>deer(b,k===1));
      b.box('light',k*2.47,3.288,0,0.18,0.174,1.48);
    }
    b.box('stone',0,3.5,0,6.42,3.58,2.534);
    b.floor('stone',0,0,6.42,2.52,3.503);
    for(let i=-2; i<=2; i++) {
      b.rock(i*1.397,4.043,1.452,1.27,0.902,0.816,i);
      b.rock(i*1.265,6.753-0.169*i*i,0.36,1.551,1.825,1.343,i*4);
    }
    b.box(bark,0,6.727,1.956,5.75,1.676,0.184);
    b.sign('gate',0,7.559,2.056,5.541);
    b.box(bark,0,5.223,-1.763,4.78,1.447,0.165);
    b.at(0,5.945,-1.858,PI,()=>b.sign('walk',0,0,0,4.59));
  });
  const head = frame(root,27,y+5.781,-66.67,PI/2,1.178);
  const snap = jaws(head,m,true);
  return t => {
    snap(t*0.86);
    head.rotation.y = PI/2 + 0.235*cos(t*0.816);
    head.rotation.z = -0.077+0.056*sin(t*1.45);
  };
}

function kiosk(b,tickets) {
  const x = tickets ? 38 : 0, z = tickets ? -65 : 48;
  const w = tickets ? 4.38 : 8.19, d = tickets ? 3.64 : 4.45;
  b.at(x,level(x,z),z,PI,()=>{
    b.box(bark,0,-0.907,0,w,1.914,d);
    b.box(iron,0,1,0,w-0.05,1.85,d-0.32);
    b.box(wood,0,0.961,d*0.5,w+0.18,0.141,0.75);
    for(let i=-3;i<=3;i++)
      b.box(i%2 ? wood : 0x99512e,i*w/7,-0.83,0.5*d+0.06,w/7-0.052,1.832,0.107);
    for(const k of both)
      b.box(wood,k*(w*0.5-0.186),0,0.5*d,0.27,2.779,0.31);
    if (!tickets) {
      for (let i=0;i<18;i++) {
        const u=(i-8.5)*0.396;
        const color=[0xe6542a,0x68bb4c,0xffcb29,0x57abbc][i%4];
        b.disc(color,u,2.16,1.11,0.105,0.105,0.32,7);
        b.disc(cream,u,2.16,1.43,0.092,0.092,0.043,7);
      }
      for (const k of both) b.rod(wood,[k*3.75,-1,6.5],[k*3.75,3.3,6.5],0.146);
      for (let i=0;i<12;i++)
        b.box(i%2 ? cream : paint,(i-5.5)*0.723,3.128,4.6,0.723,0.21,4.739);
    } else {
      b.box(iron,-1.252,1.113,1.79,0.566,0.37,0.23);
      b.box('light',-1.252,1.245,1.921,0.423,0.173,0.017);
    }
    b.box(paint,0,2.597,0,w+0.68,0.571,d+0.837);
    b.box(cream,0,2.49,d*0.5+0.27,w+0.8,0.071,0.22);
    b.sign(tickets ? 'ticket' : 'drinks',0,2.743,d*0.5+0.427,tickets ? 2.894 : 3.84);
  });
}

// Accompany the walk with directional prints inlaid in the paving.
function paths(p,route,w,y,prints=false) {
  for (let i=1;i<route.length;i++) {
    const [x,z]=route[i-1], [a,c]=route[i];
    const l=Math.hypot(a-x,c-z), dx=(a-x)/l, dz=(c-z)/l;
    const point = (t,u) => [x+t*dx-u*dz,z+t*dz+u*dx];
    const h = y+i%3*0.002;
    p.road([x,z],[a,c],w+0.49,h-0.023,'pavers');
    p.road([x,z],[a,c],w,h,'walk');
    if (prints) for(let j=0;j<l-0.82;j+=2.16) {
      const side = (j/2.16)%2 < 0.5 ? -0.173 : 0.173;
      const step = (u,v) => {
        const [px,pz]=point(j+u,side+v);
        return [px,h+0.026,pz];
      };
      p.quad('earth',step(0,-0.066),step(0,0.066),step(0.18,0.171),step(0.18,-0.171));
      for(let k=-1;k<=1;k++) {
        const f = k ? 0.36 : 0.475;
        p.quad('earth',step(0.16,k*0.11-0.059),step(0.16,k*0.11+0.059),
          step(f,k*0.216+0.012),step(f,k*0.216-0.012));
      }
    }
  }
}

function walks(p,north) {
  if(north) {
    paths(p,[[38,-139],[55,-155],[66,-165],[78,-175],[83,-179],[91,-187],
      [104,-198],[121,-218],[132,-225],[147,-232],[154,-243]],3.06,0.112);
    paths(p,[[66,-165],[62,-176],[69,-184],[75,-192],[90,-205],[106,-220],[125,-240],
      [144,-249],[154,-243]],2.56,0.096);
    return;
  }
  paths(p,[[27,-81],[27,-65],[27,-59],[20,-54],[8,-53],[-3,-46],
    [-7,-32],[-15,-22],[-22,-15],[-25,-5],[-34,2],[-39,18],[-44,31],[-55,44],
    [-53,56],[-44,64],[-29,65],[-13,63],[-7,53],[-7,41],[-3,38],[0,41],[4,32],
    [12,16],[19,4],[16,-6],[16,-20],[21,-30],[27,-44],[27,-59]],3.6,0.107,true);
  paths(p,[[16,-20],[10,-20],[-5,-20],[-15,-22]],3.31,0.088);
  paths(p,[[19,4],[6,9],[-8,10],[-21,12],[-34,18],[-39,18]],3.2,0.123);
  paths(p,[[-8,10],[-7,21],[-9,28],[-11,34],[-18,40],[-30,41],[-36,39],[-44,31]],3.4,0.135,true);
  paths(p,[[-7,53],[-14,45],[-18,40]],3.1,0.089);
  paths(p,[[-29,65],[-33,56],[-30,41],[-31,18]],3.17,0.129);
  paths(p,[[27,-72],[37,-71]],3.53,0.09);
  p.floor('pavers',0,42,10,7,0.094,4);
  p.floor('pavers',38,-70.47,7,6.36,0.085,4);
}

function fern(b,x,y,z,r,seed) {
  for(let i=0; i<10; i++) {
    const t=i*2.4+seed, a=cos(t)*r, v=sin(t)*r, h=r*(0.62+0.33*cos(i*4.045));
    const tip=[x+a,y+h*0.672,z+v], mid=[x+a*0.5,y+h,z+v*0.5];
    for(const k of both)
      b.quad(k===1 ? 0x365735 : i%2 ? 0x718c3c : 0x98b448,[x,y,z],
        [mid[0]-0.108*v*k,mid[1]-0.08*r,mid[2]+0.108*a*k],tip,mid);
  }
}

function fossil(b) {
  const bone=0xf5dfaa;
  const spine = i => [-3.239+0.45*i,0.261,0.237*cos(0.421*i)];
  for(let i=0;i<15;i++) {
    const [x,y,z]=spine(i);
    b.rod(bone,spine(i),spine(i+1),0.127,0.086,7);
    b.oval(bone,x,y,z,0.151,0.156,0.182,7);
    if (i<6 || i>12) continue;
    for(const k of both)
      b.shape(bone,[[x,y,z,0.074],[x-0.133,y+0.058,z+0.54*k,0.091],
        [x-0.01,y+0.302,z+0.94*k,0.076],[x+0.36,y-0.058,z+1.6*k,0.041]],7);
  }
  for(const k of both) {
    b.shape(bone,[[-1.35,0.233,0,0.217],[-1.528,0.27,0.719*k,0.164],
      [-1.328,0.27,1.666*k,0.212]],8);
    b.rod(bone,[-1.328,0.27,1.666*k],[-2.556,0.213,1.867*k],0.133,0.097);
  }
  b.oval(bone,3.721,0.264,0.286,0.667,0.33,0.567,10);
  b.oval(bone,4.256,0.325,0.267,0.446,0.215,0.383);
  b.oval(0x695343,3.701,0.518,0.437,0.167,0.103,0.193);
  // Two little dusting brushes left at the edge of the excavation.
  for (const [x,z,a] of [[0.38,2.56,0.51],[1.23,2.46,0.22]]) {
    b.at(x,0.251,z,a,()=>{
      b.rod(wood,[-0.38,0,0],[0.06,0,0],0.057,0.048,6);
      b.box(iron,0.113,-0.052,0,0.17,0.113,0.226);
      for (let i=-3;i<=3;i++)
        b.rod(rope,[0.19,0,i*0.03],[0.395,0,i*0.045],0.021,0.038,5);
    });
  }
}

function island(b,p,name) {
  const bed = beds[name], [x,z,w,d,a,card] = bed;
  const outline = (t,r=1) => local(bed,w*r*cos(t),d*r*sin(t));
  const n = Math.ceil(PI*(w+d)/2.34);
  const point = (t,h) => {
    const [u,v] = outline(t);
    return [u,level(u,v)+h,v];
  };
  const dig = name==='dig';
  const e = dig ? 0.316 : 0.851;
  for (let i=0;i<n;i++) {
    const t=tau*i/n, u=tau*(i+1)/n;
    b.rod(bark,point(t,-0.04),point(t,e+0.092),0.076,0.087,6);
    b.rod(rope,point(t,e),point(u,e),dig ? 0.102 : 0.033,dig ? 0.102 : 0.033,6);
    if (dig) {
      const f=point(t,0.17), g=point(u,0.17);
      p.quad('stoneRose',[f[0],0.17,f[2]],[g[0],0.17,g[2]],[x,0.17,z],[x,0.17,z]);
      continue;
    }
    if (i%2 || cos(t-card)>0.88) continue;
    const [px,pz] = outline(t,0.793);
    const r=0.56+0.41*cos(4.92*i+x);
    fern(b,px,level(px,pz)+0.05,pz,0.56+r,2.1*i);
    if (i%4===0) b.rock(px+0.47,level(px,pz),pz,0.52,0.6*r,0.48);
  }
  if(!dig) p.floor('shadow',x,z,1.67*w,1.5*d,0.055);
  const [u,v] = outline(card,0.94);
  const yaw = a+Math.atan2(d*cos(card),w*sin(card));
  b.at(u,level(u,v),v,yaw,()=>{
    for(const k of both) b.rod(wood,[k*0.911,-0.279,0],[k*0.911,1.487,0],0.093);
    b.box(bark,0,0.834,0,2.073,0.728,0.214);
    b.sign(name,0,1.19,0.119,1.967);
    b.box(wood,0,1.514,0,2.277,0.139,0.332);
  });
}

function furniture(b,p,north) {
  for(const [x,z,yaw] of benches) {
    if((z<-100)!==north) continue;
    b.at(x,level(x,z),z,yaw,()=>{
      for(const k of both) {
        b.box(iron,k*0.761,-0.36,0,0.116,1.013,0.447);
        b.box(iron,k*0.761,0.4,-0.261,0.077,0.711,0.068);
      }
      for(let i=0;i<4;i++) b.box(wood,0,0.598,0.134*i-0.192,2,0.068,0.12);
      for(let i=0;i<2;i++) b.box(wood,0,0.781+0.18*i,-0.218,2,0.14,0.081);
    });
    p.floor('shadow',x,z,3.26,1.86,0.157);
  }
  for(const [x,z] of lamps) {
    if((z<-100)!==north) continue;
    const h=level(x,z);
    b.lathe(iron,x,z,h,[[0.146,0.009],[0.146,0.397],[0.068,0.538],[0.046,2.893],[0.217,2.986]],7);
    b.lathe('light',x,z,h,[[0.161,2.94],[0.247,3.41]],7);
    b.lathe(iron,x,z,h,[[0.314,3.395],[0.069,3.539],[0,3.67]],7);
    p.floor('lampPool',x,z,north ? 5.5 : 8.48,north ? 5.5 : 8.48,0.165);
  }
  for(const [x,z,h] of trees) if((z<-100)===north)
    p.tree(x,z,h,h<5 ? 'cypress' : h<7 ? 'pine' : 'plane');
}

// Low rosettes leave the visitor's view over the ropes clear, with taller
// planting at the rock portal, behind the eggs and along the uphill edges.
function planting(b,p,north) {
  const clumps = north ?
    [[62,-165],[81,-184],[90,-195],[99,-208],[109,-216],[129,-223],[146,-241]] :
    [[21,-68],[32,-68],[18,-64],[22,-61],[32,-61],[20,-48],[4,-42],
      [10,-37],[27,-22],[27,-12],[-3,-15],[-10,-1],[-28,29],[-28,8],
      [-35,44],[-52,49],[-23,51],[-2,53]];
  for (const [x,z] of clumps) {
    for (let j=0;j<3;j++) {
      const u=x+1.23*cos(j*2.4),v=z+0.86*sin(j*2.4);
      fern(b,u,level(u,v),v,1.19+0.31*cos(j+x),z+j);
    }
    p.tree(x,z,1.3+0.52*sin(x+z),'hedge');
    for (let j=0;j<11;j++) {
      const u=x+1.4*cos(j*3.71), v=z+1.12*sin(j*3.71);
      const h=level(u,v)+0.49+0.13*sin(j);
      b.quad(0x6a8a32,[u-0.059,h-0.6,v],[u+0.059,h-0.6,v],[u+0.021,h,v],[u-0.021,h,v]);
      for (const k of both) b.quad(j%3 ? 0xfbb02a : 0xe94e68,
        [u-0.129,h+0.118,v-0.106*k],[u-0.038,h,v-0.033*k],
        [u+0.038,h,v+0.033*k],[u+0.129,h+0.118,v+0.106*k]);
    }
  }
}

export function garden(root,materials,north) {
  const b = new Cast(), p = new Plaza({});
  walks(p,north);
  furniture(b,p,north);
  planting(b,p,north);
  for(const [name,bed] of Object.entries(beds)) if((bed[1]<-100)===north) island(b,p,name);
  let motors;
  if (north) {
    motors = insects(root,materials,b);
  } else {
    motors = [gate(root,b,materials),...herd(root,materials)];
    kiosk(b,true);
    kiosk(b,false);
    const [x,z,,,a] = beds.dig;
    const bones = new Cast();
    bones.at(x,0,z,a,()=>fossil(bones));
    // Sand and the partly exposed skeleton share exactly the ground's grade.
    const pit = frame(root);
    bones.finish(pit,materials);
    groundGroup(pit,X,Z,[]);
  }
  b.finish(root,materials);
  const paths = frame(root);
  p.finish(paths);
  groundGroup(paths,X,Z,[mats.walk,mats.pavers,mats.shadow,mats.lampPool,mats.stoneRose]);
  return motors;
}
