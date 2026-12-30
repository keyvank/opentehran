import { Exhibit, both } from './bookgarden-print.js';
import { tau } from '../plaza.js';
import { beam } from '../architecture.js';

const { cos, sin } = Math;

function skyline(b) {
  // Two recognisable reference points on the tabletop Tehran relief.
  for (const s of both) {
    const p = i => [-4.46+s*0.887*cos(i),1.02+1.25*sin(i),0.94];
    for (let j=0;j<8;j++) {
      const a=p(j*tau/32),d=p((j+1)*tau/32);
      b.quad('cream',a,[a[0],2.52,0.94],[d[0],2.52,0.94],d);
    }
    b.quad('page',p(0),[-4.46+s*1.41,1.02,0.94],
      [-4.46+s*1.031,2.52,0.94],[-4.46+s*0.887,2.52,0.94]);
    b.rod('tin',[-4.46+s*1.19,1.02,0.96],[-4.46+s*0.96,2.55,0.96],0.019);
  }
  b.box('aqua',-4.46,2.51,0.88,2.04,0.13,0.29);
  b.lathe('cream',1.81,0.34,1,[[0.31,0],[0.124,0.48],[0.091,1.71],
    [0.304,2.16],[0.281,2.31],[0.108,2.64],[0.036,3.18]],12);
  b.disc('aqua',1.81,0.34,3.1,0.34,0.34,0.176,12);
  b.ball('led',1.81,4.17,0.34,0.054);
  b.ball('aqua',4.72,1.27,0.68,0.74,0.739,0.63,14);
  b.disc('cream',4.72,0.68,1,0.81,0.76,0.366,14);
}

function turbine(x,y,color,m) {
  const b=new Exhibit();
  for (let i=0;i<3;i++) {
    const a=tau*i/3;
    const p=(u,v,z) => [u*cos(a)-v*sin(a),v*cos(a)+u*sin(a),z];
    b.quad('page',p(0,0,0),p(1.37,-0.28,0),p(1.824,0.151,0.1),p(0.61,0.201,0.15));
    b.quad(color,p(0,0,0.02),p(1.37,-0.28,0.02),p(1.824,0.151,0.12),p(0.72,-0.092,0.25));
    b.quad(color,p(1.552,-0.084,0.07),p(1.824,0.151,0.13),p(1.73,0.154,0.135),p(1.46,-0.033,0.085));
  }
  b.ball(color,0,0,0.081,0.322,0.322,0.223,14);
  b.ball('cream',0,0,0.249,0.17,0.17,0.104);
  const wheel=b.group(m);
  wheel.position.set(x,y,-0.78);
  return wheel;
}

export function wind(b,root,m) {
  b.box('peacock',0,-0.33,-0.46,14.7,1.21,4.19);
  b.box('lime',0,0.87,-0.46,14.8,0.15,4.21);
  b.box('led',0,0.819,1.633,14.65,0.033,0.042);
  b.box('aqua',0,1.01,-2.43,14.33,1.75,0.141);
  for (let j=0;j<9;j++) {
    const x=-5.92+j*1.48,h=3.73+0.81*sin(j*4),z=-2.25+0.029*j;
    b.quad(j%2?'peacock':'blue',[x-1.42,2.73,z],[x+1.42,2.73,z],[x+0.17,h,z],[x-0.1,h,z]);
    b.quad('white',[x-0.1,h,z+0.01],[x+0.17,h,z+0.01],
      [x+0.64,h-0.386*(h-2.73),z+0.01],[x-0.6,h-0.386*(h-2.73),z+0.01]);
  }
  const switches = [];
  for (let i=0; i<3; i++) {
    const color=['coral','sun','violet'][i], x=(i-1)*4.63, y=i===1 ? 5.84:5.09;
    const wheel=turbine(x,y,color,m), bulbs=new Exhibit();
    b.rod('cream',[x,1,-1.126],[x,y,-1.126],0.161,0.089);
    b.rod('iron',[x,y,-1.28],[x,y,-0.77],0.134);
    b.box(color,x,0.048,1.638,4.196,0.273,0.05);
    for (let j=0;j<7;j++) {
      const u=x+0.633*(j-3), z=j%2 ? 0.059:-0.506, h=0.93+0.581*sin(i+4*j);
      const key=['orange','jade','blue','red','violet','peacock','plum'][(j+i*3)%7];
      b.box(key,u,1.02,z,0.581,h,0.78);
      b.box('cream',u,1+h,z,0.61,0.094,0.814);
      for (let k=0;k*0.267<h-0.21;k++) for (const s of both) {
        const a=u+0.124*s,v=1.148+0.267*k;
        b.box('ink',a,v,z+0.391,0.15,0.158,0.033);
        bulbs.box((j+k)%3?'led':'cyan',a,v,z+0.413,0.126,0.145,0.016);
      }
    }
    for (let j=0;j<8;j++) {
      const u=x+j*0.519-1.811;
      b.box('iron',u,0.472,1.664,0.42,0.178,0.048);
      bulbs.box('led',u,0.482,1.689,0.384,0.15,0.038);
    }
    const lights=bulbs.group(m), foot=b.pad(x,4.36,color);
    root.add(wheel,lights);
    let prev=0, charge=-1;
    switches.push((t,u,v)=>{
      if (foot(u,v)) charge=t+10;
      const speed=Math.max(0,Math.min(1,(charge-t)*0.63));
      lights.visible=charge>t;
      wheel.rotation.z+=Math.min(0.22,t-prev)*(0.49+i*0.085+speed*3.54);
      prev=t;
    });
  }
  skyline(b);
  for (const s of both) b.rod('navy',[s*3,1,-2.39],[s*3,8.35,-2.39],0.062);
  b.plate('wind',0,8.83,-2.278,6.53,1.167);
  b.plate('power',0,1.033,1.747,3.76,0.78);
  return (t,u,v) => { for (const move of switches) move(t,u,v); return true; };
}

const spectrum=['red','coral','orange','sun','lime','grass','jade','aqua','blue','violet','plum','lilac','coral'];
export function wave(b,root,m) {
  b.box('navy',0,-0.33,0,10.97,0.817,3.57);
  b.box('iron',0,0.47,0,10.98,0.071,3.59);
  for (const s of both) {
    const x=5.13*s;
    for (const k of both) {
      b.rod('orange',[x,0.45,1.56*k],[x,4.77,0],0.188,0.122,12);
    }
    b.box('led',0,0.37,s*1.786,10.72,0.042,0.028);
    b.rod('cream',[x,4.59,0],[s*4.43,5.56,0],0.141);
    b.ball('gold',x,4.7,0,0.318);
  }
  b.box('ink',0,4.54,0,10.47,0.223,0.316);
  b.box('led',0,4.686,0.163,10.26,0.05,0.026);
  beam(b,'cream',[-4.5,5.56,0],[4.5,5.56,0],0.16,0.15);
  b.plate('wave',0,5.304,0.18,4,0.953);
  b.plate('reset',-3,0.784,1.812,3.06,0.681);
  const pendulums = new Exhibit(), pivot=4.54, seconds=58;
  for (const [j,key] of spectrum.entries()) {
    // At small angles T=2π√(L/g); 16 ... 28 complete swings per cycle.
    const x=(j-6)*0.708, length=9.81*(seconds/(tau*(j+16)))**2;
    b.box(key,x,0.551,0,0.49,0.013,3.19);
    for (const s of both)
      pendulums.rod('tin',[x+0.211*s,0,0],[x,-length,0],0.014,0.025,5);
    pendulums.ball(key,x,-length,0,0.295,0.295,0.295,14);
    pendulums.disc('cream',x,0,0.242-length,0.126,0.126,0.078,9);
    pendulums.lathe('gold',x,0,-length,[[0.3,-0.026],[0.3,0.026]],14);
  }
  // One moving batch. Every vertex belongs to the nearest hinge along X.
  const rack=pendulums.group(m), geo=rack.children[0].geometry;
  rack.position.y=pivot;
  root.add(rack);
  const {position,normal}=geo.attributes;
  const base=position.array.slice(), normals=normal.array.slice();
  const angles=spectrum.map(()=>0), old=angles.slice(), c=angles.slice(), s=angles.slice();
  const foot=b.pad(-3.13,4.43,'violet');
  let pressed=false, epoch=0;
  return (t,x,z) => {
    const down=foot(x,z);
    if (down && !pressed) {
      epoch=t+0.5;
      for (let j=0;j<angles.length;j++) old[j]=angles[j];
    }
    pressed=down;
    for (let j=0;j<angles.length;j++) {
      const a=t<epoch ? 0.413+(old[j]-0.413)*(epoch-t)*2 :
        0.413*cos((t-epoch)*(16+j)*tau/seconds);
      angles[j]=a; c[j]=cos(a); s[j]=sin(a);
    }
    for (let i=0;i<base.length;i+=3) {
      const j=6+Math.round(base[i]/0.708);
      position.array[i+1]=c[j]*base[i+1]-s[j]*base[i+2];
      position.array[i+2]=s[j]*base[i+1]+c[j]*base[i+2];
      normal.array[i+1]=c[j]*normals[i+1]-s[j]*normals[i+2];
      normal.array[i+2]=s[j]*normals[i+1]+c[j]*normals[i+2];
    }
    position.needsUpdate=normal.needsUpdate=true;
    return true;
  };
}
