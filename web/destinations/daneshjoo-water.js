import * as T from '../vendor/three.module.min.js';
import { height } from '../terrain.js';
import { tau } from '../plaza.js';
import { brass, cream, turquoise, ink, both } from './daneshjoo-kit.js';
import { runs } from './daneshjoo-plan.js';

function planter(b, x, z, y) {
  b.lathe(0xb95236,x,z,y,[[0.133,0],[0.223,0.27],[0.223,0.31],[0,0.31]],5,2.4);
  for (let i=0;i<5;i++) {
    const u = x + 0.071*Math.sin(i*3), v = z-0.31+i*0.154;
    b.bead(0x447c34,u,y+0.35,v,0.099,0.104,0.13,4);
    b.bead(i%3 ? 0xf84065 : 0xfde074,u,y+0.43,v,0.07,0.061,0.07,4);
  }
}

function stream(b) {
  // The tree walk drops more than a metre here. Use independent short
  // reaches with a weir between each, and keep the crossings flush.
  for (const [a,t] of runs) {
    const l = (t-a)/3;
    for (let n=0;n<3;n++) b.at(602,a+l*(n+0.5),0,()=>{
      b.box('poolTile',0,-0.06,0,1.87,0.363,l-0.015);
      b.floor('water',0,0,1.58,l-0.09,0.31,1.82);
      for (const s of both) {
        b.box(cream,s*0.866,0.295,0,0.152,0.082,l);
        if (n !== 1) planter(b,s*0.729,0,0.376);
      }
      b.box(turquoise,0,0.3,l/2-0.047,1.59,0.048,0.093);
      b.wall('spray',[-0.71,l/2],[0.71,l/2],0.19,0.166);
    },true);
  }
}

function basin(b,w,d,y) {
  b.box('poolTile',0,-0.37,0,w,y+0.36,d);
  b.floor('water',0,0,w-0.55,d-0.55,y,2.9);
  for (const s of both) {
    b.box(cream,0,y-0.012,s*(d/2-0.147),w,0.105,0.3);
    b.box(cream,s*(w/2-0.15),y-0.012,0,0.3,0.105,d-0.6);
    b.box(turquoise,0,y+0.086,s*(d/2-0.222),w-0.6,0.013,0.041);
    b.box(turquoise,s*(w/2-0.222),y+0.086,0,0.041,0.013,d-0.6);
  }
}

// Each curved jet has a thin translucent core and a string of travelling
// droplets; the moving highlights of the rain curtain share the spray draw.
export function fountains(b, root, materials, software) {
  const paths = [];
  function flow(x,z,y,dx,dz,h,fall=false) {
    const [a,k,c] = b.point([x,y,z]);
    paths.push({ x:a, y:k+height(a,c), z:c, dx,dz,h,fall });
    if (fall) {
      b.wall('spray',[x,z-0.017],[x,z+0.017],y,h);
      return;
    }
    const p = t => [x+dx*t,y+4*h*t*(1-t),z+dz*t];
    for (let i=0;i<7;i++) b.rod('spray',p(i/7),p((i+1)/7),0.026,0.034,3);
  }
  function crown(x,z,y,r,h,count) {
    b.lathe(brass,x,z,y,[[r*0.23,0],[r*0.19,0.084],[0,0.084]],10);
    for (let i=0;i<count;i++) {
      const a = i*tau/count, dx = r*Math.sin(a), dz = r*Math.cos(a);
      flow(x+0.15*dx,z+0.15*dz,y,dx,dz,h*(i%2 ? 0.76 : 1));
      b.bulb(i%2 ? 0x7affff : 0xffe6a8,x+0.31*dx,y+0.018,z+0.31*dz,0.079,true);
    }
    for (let j=0;j<2;j++) b.ring('spray',x,z,y+0.017,r*(1.12+j*0.18),r*(1.12+j*0.18),0.038,24);
  }

  stream(b);
  b.at(516.8,-67,0,()=>{
    basin(b,6.1,6,0.398);
    crown(0,0,0.398,1.34,1.17,10);
  },true);
  b.at(602,-43,0,()=>{
    basin(b,18,18,0.55);
    crown(0,0,0.55,2.55,4.14,16);
    for (const s of both) for (const t of both) crown(s*4.68,t*4.68,0.55,1.49,2.27,8);
  },true);
  b.at(629.5,-43.5,0,()=>{
    basin(b,9,19,0.55);
    for (const s of both) {
      b.box(cream,-3.1,0.43,s*6.37,0.53,5.83,0.48);
      b.box(brass,-3.1,0.551,s*6.37,0.6,0.23,0.55);
      b.box(turquoise,-3.372,0.781,s*6.37,0.026,5.04,0.052);
      crown(1.37,s*4,0.55,1.58,2.33,8);
    }
    b.box(cream,-3.1,5.91,0,0.534,0.384,12.32);
    b.box(ink,-3.1,5.8,0,0.31,0.16,12.31);
    b.wall('light',[-3.264,-6.11],[-3.264,6.11],5.81,0.047);
    for (let i=0;i<72;i++) {
      const z = (i-35.5)*0.169;
      flow(-3.1,z,0.55,0,0,5.27,true);
      if (i%6 === 2) {
        b.bulb(i%12===2 ? 0x6ef4ff : 0xffd685,-3.14,0.603,z,0.093,true);
        b.ring('spray',-3.1,z,0.564,0.33,0.32,0.048,10);
      }
    }
  },true);

  const count = software ? 5 : 11, g = new T.BufferGeometry();
  const pos = new T.BufferAttribute(new Float32Array(paths.length*count*3),3);
  pos.setUsage(T.DynamicDrawUsage);
  g.setAttribute('position',pos);
  const drops = new T.Points(g,materials.droplets);
  drops.frustumCulled = false;
  root.add(drops);
  return t => {
    let i=0;
    for (const {x,y,z,dx,dz,h,fall} of paths) {
      const rate = fall ? 0.91 : 1.24/Math.sqrt(h);
      for (let j=0;j<count;j++) {
        const u = (t*rate+j/count+z*0.19+x)%1, f = fall ? 1-u*u : 4*u*(1-u);
        pos.setXYZ(i++, x+dx*u, y+h*f, z+dz*u);
      }
    }
    pos.needsUpdate = true;
    materials.water.map.offset.set(t*0.034,t*0.078);
  };
}
