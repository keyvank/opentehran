import * as T from '../vendor/three.module.min.js';
import { beam } from '../architecture.js';
import { height } from '../terrain.js';
import { basin as p, frame, rills } from './jamshidieh-layout.js';
import { at, on, stone, random } from './jamshidieh-craft.js';

const { cos, sin } = Math;

// Each pool has a horizontal surface, a retaining apron down to the actual
// terrain, and a narrow overflow. The rim path still follows the game's DEM.
function tank(b, point, half, top, bottom) {
  const y = Math.max(height(...point(-half,top)),height(...point(half,top))) + 0.13;
  const corners = [point(-half,bottom),point(half,bottom),point(half,top),point(-half,top)];
  b.quad('jamWater', ...corners.map(q => at(q,y)), half/2.5, (bottom-top)/3);
  for (let i=0; i<4; i++) {
    const a = corners[i], c = corners[(i+1)%4];
    b.quad('jamFlag',on(a,-0.17),on(c,-0.17),at(c,y),at(a,y),
      Math.hypot(a[0]-c[0],a[1]-c[1])/3.2,0.54);
    beam(b,0x897e68,at(a,y+0.002),at(c,y+0.002),0.23,0.085);
  }
  return y;
}

// A ribbon follows a parabolic trajectory, with a drifting veil of finer
// strands in front. V increases upwards so the animated map travels down.
function curtain(b, point, u, v, w, reach, low, high, strands) {
  for (let j=0; j<strands; j++) {
    const r = w / strands;
    const centre = u - w/2 + r*(j+0.5);
    const throwZ = reach * (1+0.13*sin(j*9.67));
    const q = (t,s) => at(point(centre+s*r*(0.47+t*0.21)+t*0.1*sin(j*3),
      v+throwZ*t),high+0.035-(high-low+0.035)*t*t);
    for (let i=0; i<5; i++) {
      const t=i/5, k=(i+1)/5;
      b.quad('jamFalls',q(k,-1),q(k,1),q(t,1),q(t,-1),0.36,0.63,j*0.23);
      if (j%2===0) {
        const a = q(t,0.43), c=q(k,0.43);
        b.quad('jamFalls',c,[c[0]+0.061,c[1],c[2]+0.18], [a[0]+0.042,a[1],a[2]+0.03],a);
      }
    }
    const [x,z]=point(centre,v+throwZ);
    b.ball('jamFalls',x,low+0.045,z,r*0.84,0.07+reach*0.064,0.21+reach*0.1,5);
  }
}

function falls(b) {
  const rand = random(825);
  const base=tank(b,p,10.6,-14.5,-11.3);
  // Cantilevered dark schist lips on a battered wall of pale granite.
  for (let j=0; j<3; j++) {
    for (let i=0; i<7; i++) {
      const u=(i-3)*3.36+0.72*rand(), v=-16.93-j*2.35+0.52*rand();
      const rise=2.8+1.4*rand()+(j===2 && Math.abs(u)<4 ? 1.6 : 0);
      b.rock(...p(u,v),2.6+rand(),2.34+rand(),rise,stone[(i+j*3)%6],base+j*2.18-0.8,8);
    }
  }
  for (const [v,y,w] of [[-19.32,8.65,4.35],[-16.97,5.51,6.1],[-14.64,2.4,6.8]]) {
    const a = (x,z) => at(p(x,z),base+y);
    b.quad('jamWater',a(-w,v),a(w,v),a(w,v-2.95),a(-w,v-2.95),3,1);
    for (let i=0; i<4; i++) {
      const u=(i-1.5)*w*0.5;
      b.rock(...p(u,v-1.46),w*0.42,1.67,1.46,0x494946,base+y-1.53);
      beam(b,0x444543,a(u-w/4,v),a(u+w/4,v),0.23,0.12);
    }
  }
  for (const s of [-1,1]) {
    for (let i=0;i<10;i++) {
      const u=s*(6.36+rand()*4), v=-12.65-i*0.91;
      const [x,z]=p(u,v);
      b.rock(x,z,1.24+rand()*1.5,1.48+rand()*1.24,2.6+rand()*2.87,stone[i%6],
        height(x,z)-0.56);
      if (i%2===0) b.soil.tree(x+s*2.74,z,2.2,'hedge',0.15);
    }
    for (let i=0;i<13;i++) {
      const [x,z]=p(s*(0.54+i*0.81),-11.28);
      b.rock(x,z,0.62,0.32,0.24+rand()*0.22,stone[i%6],base-0.14,5);
      if (i%4===0) b.box('light',x,base+0.12,z,0.16,0.035,0.14);
    }
  }
  for (const [u,v,w,drop,floor,top] of [
    [-1.4,-19.18,3.8,1.69,5.51,8.65],[1.77,-19.18,1.19,1.13,5.51,8.65],
    [1.71,-16.83,4.3,1.68,2.4,5.51],[-2.8,-16.83,1.78,1.62,2.4,5.51],
    [-1.11,-14.49,4.71,2.16,0,2.4],[3.4,-14.49,1.3,1.07,0,2.4],
  ]) curtain(b,p,u,v,w,drop,base+floor,base+top,Math.ceil(w*2.75));
  b.label('falls',...p(-9.7,-10.8),-0.14,3.26,base+0.96);
}

export function lake(b) {
  const y=[];
  for (let i=0; i<3; i++) {
    const v=-5.66+i*3.79;
    y.push(tank(b,p,17.58,v,v+3.77));
    if (i) for (const u of [-12.1,0,11.8])
      curtain(b,p,u,v+0.11,2.48,0.65,y[i],y[i-1]+0.05,5);
  }
  for (const s of [-1,1]) {
    b.rail(p(s*17.86,-5.75),p(s*17.86,5.75));
    b.rail(p(-17.86,s*5.89),p(17.86,s*5.89),s<0 ? 0.75 : 0.98);
    for (const u of [-21.18,21.18]) b.lamp(...p(u,s*8.01),3.7);
    for (let i=0; i<6; i++) {
      const [x,z]=p(s*(3+i*1.35),-0.85);
      b.rock(x,z,0.92,0.68,0.34+0.21*cos(i*8),stone[i],y[1]-0.18,6);
      if (i%2) b.ring('jamFalls',x,z,y[1]+0.014,1.07,0.83,0.031,14);
    }
  }
  b.label('lake',...p(8,6.29),-0.141,3.45,height(...p(8,6.29))+1.64);
  falls(b);
  return y;
}

// An instanced school runs around three narrow, level orbits. The fish
// break the surface, rather than trying to see through the terrain mesh.
export function goldfish(group,levels) {
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute([
    0.23,0,0, 0.08,0.055,0, 0.1,0,0.077, 0.1,0,-0.077,
    -0.18,0.013,0, -0.28,0.042,0.092, -0.28,0.04,-0.092,
    -0.041,0.08,0, -0.11,0,0.12, -0.11,0,-0.12],3));
  geometry.setIndex([0,2,1,1,3,0,1,2,4,4,3,1,4,5,6,1,7,4,1,8,2,1,3,9]);
  geometry.computeVertexNormals();
  const fish=new T.InstancedMesh(geometry,new T.MeshBasicMaterial({side:T.DoubleSide}),36);
  const m=new T.Matrix4(), colors=[0xff6723,0xf5c34c,0xfeeee1,0xf3461d].map(v=>new T.Color(v));
  for (let j=0; j<36; j++) fish.setColorAt(j,colors[j%4]);
  group.add(fish);
  fish.boundingSphere = new T.Sphere(new T.Vector3(5861,levels[1],-14084),21);
  const move = t => {
    for (let j=0; j<36; j++) {
      const i=j%3, a=t*(0.000057+0.00001*(j%5))+j*6.79;
      const [x,z]=p(14.86*cos(a)+sin(j*3),-3.63+i*3.79+0.87*sin(a)+0.29*cos(j*94));
      m.makeRotationY(0.141+Math.atan2(-0.87*cos(a),-14.86*sin(a))+0.18*sin(t*0.006+j));
      m.setPosition(x,levels[i]+0.013+0.011*cos(t*0.001+j),z);
      fish.setMatrixAt(j,m);
    }
    fish.instanceMatrix.needsUpdate=true;
  };
  move(0);
  return move;
}

// Keep the rise of each individual tread small enough that the walking
// camera still follows the DEM. The paths continue around both ends.
export function waterSteps(b) {
  for (const [a,c] of rills) {
    const angle=Math.atan2(a[0]-c[0],c[1]-a[1]);
    const point=frame(...a,angle);
    const length=Math.hypot(a[0]-c[0],a[1]-c[1]), n=Math.ceil(length/0.61);
    for (let i=0; i<n; i++) {
      const start=i*length/n, end=(i+1)*length/n;
      for (const s of [-1,1]) {
        const near=point(s*0.62,end), far=point(s*2.91,end);
        const h=on(near,0.099), k=on(far,0.099);
        const u=at(point(s*0.62,start),h[1]), v=at(point(s*2.91,start),k[1]);
        b.quad('jamFlag',u,v,k,h,0.69,0.19,(i%7)*0.18);
        b.quad(stone[i%6],on(point(s*0.62,start),0.045),on(point(s*2.91,start),0.045),v,u);
      }
    }
    const steps=Math.ceil(length/1.94);
    for (let i=0; i<steps; i++) {
      const start=i*length/steps, end=(i+1)*length/steps;
      const h=height(...point(0,end))+0.15;
      const q = (u,v) => at(point(u,v),h);
      b.quad('jamWater',q(-0.43,start),q(0.43,start),q(0.43,end),q(-0.43,end));
      b.quad('jamFalls',on(point(-0.43,start),0.11),on(point(0.43,start),0.11),
        q(0.43,start+0.17),q(-0.43,start+0.17));
      for (const s of [-1,1]) {
        const left=on(point(s*0.53,start),0.36), right=on(point(s*0.53,end),0.36);
        beam(b,stone[i%6],left,right,0.22,0.62);
        beam(b,0xd4c9ad,on(point(s*0.53,start),0.69),on(point(s*0.53,end),0.69),0.26,0.064);
      }
    }
  }
  b.label('stairs',5877.8,-13954,-0.31,2.98,height(5877.8,-13954)+1.62);
}
