import * as T from '../vendor/three.module.min.js';
import { beam } from '../architecture.js';
import { height } from '../terrain.js';
import { angle, counter, diagram, tables } from './tabiat-plan.js';
import { Trim, materials, frame, sides } from './tabiat-kit.js';
import { span } from './tabiat-span.js';

const ground = (x,z) => [x,height(x,z),z];
const flat = (b, key, p, a, d, h, u=1, v=1) =>
  b.quad(key,p(-a,d,h),p(a,d,h),p(a,-d,h),p(-a,-d,h),u,v);

function west(b) {
  const p = frame(ground(...diagram),Math.PI/2);
  for (const s of sides) {
    b.rod('alloy',p(s*0.79,0,-0.23),p(s*0.79,0,1.98),0.077);
    b.rod('alloy',p(s*0.79,0,0.22),p(s*0.23,0,1.03),0.052);
  }
  beam(b,'slate',p(-1.28,0,1.48),p(1.28,0,1.48),0.18,1.03);
  b.sign('diagram',frame(p(0,0.098,1.48),Math.PI/2),2.52);
  beam(b,'amber',p(-1.26,0.1,2),p(1.26,0.1,2),0.05,0.034);
}

// Each end has a cantilevered name board over the *outside* of its railing.
function gateway(b, deck) {
  for (const [x,side,id] of [[1695,-1,0],[1971,1,1]]) {
    const { at, angle } = deck.atX(x);
    const yaw = angle-side*Math.PI/2, p = frame(at(0,side*3.86,0),yaw);
    b.rod('alloy',p(0,0,-0.39),p(0,0,2.1),0.115,0.08,8);
    b.rod('alloy',p(0,0,0.42),p(-1.82,0,1.63),0.093,0.069);
    beam(b,'slate',p(-2.39,0,1.83),p(0.24,0,1.83),0.116,0.75);
    b.sign(id,frame(p(-1.075,0.063,1.83),yaw),2.56);
    beam(b,'amber',p(-2.37,0,1.454),p(0.2,0,1.454),0.095,0.055);
  }
}

function glass(b, [x,y,z]) {
  b.disc('ivory',x,z,y,0.114,0.114,0.018,10);
  b.lathe('bronze',x,z,y,[[0.038,0.021],[0.061,0.09],[0.049,0.13]],9);
  b.disc('umber',x,z,y+0.13,0.049,0.049,0.007,9);
}

function teaTable(b, x,z) {
  const y = height(x,z), p = frame([x,y,z],angle);
  b.rod('slate',p(0,0,0),p(0,0,0.85),0.07,0.052);
  b.disc('bronze',x,z,y+0.804,0.413,0.413,0.072,16);
  for (const s of sides) {
    // Keep individual seats level on the hillside.
    const [u,,v] = p(s*0.805,0,0), h = height(u,v);
    const q = frame([u,h,v],angle);
    for (const k of sides) {
      b.rod('slate',q(0,k*0.18,-0.09),q(0,k*0.18,0.514),0.032,0.032,5);
      b.rod('slate',q(0,k*0.18,0.49),q(0.24*s,k*0.18,0.937),0.024,0.024,5);
    }
    beam(b,'teal',q(-0.2,0,0.5),q(0.2,0,0.5),0.43,0.067);
    beam(b,'teal',q(0.22*s,-0.21,0.875),q(0.22*s,0.21,0.875),0.048,0.137);
    glass(b,p(s*0.18,-s*0.047,0.88));
  }
}

// The dining gallery is in the existing lower truss. A small serving hatch
// and café seating spill onto the walkable slope just below its east end.
function gallery(b, deck) {
  for (let x = 1917; x < 1951; x += 3.8) {
    const { at } = deck.atX(x);
    for (const s of sides) {
      const [u,y,v] = at(0,s*2.52,-4.62);
      b.rod('slate',[u,y,v],[u,y+0.727,v],0.07);
      b.disc('bronze',u,v,y+0.716,0.53,0.53,0.082,9);
      for (const k of sides)
        beam(b,'teal',at(0.76*k,s*2.52-0.42,-4.39),at(0.76*k,s*2.52+0.42,-4.39),0.41,0.46);
      b.rod('slate',[u,y+2.52,v],[u,y+4.14,v],0.02,0.02,4);
      b.lathe('amber',u,v,y+2.42,[[0.21,0],[0.18,0.12],[0.045,0.25]],8);
    }
  }
  const { at,angle } = deck.atX(1921);
  beam(b,'slate',at(-2.45,4.41,-1.23),at(2.45,4.41,-1.23),0.12,1.26);
  b.sign(8,frame(at(0,4.49,-1.23),angle),4.8);
}

function coffee(b, paving) {
  const path = frame([1941,0,-6033.7],angle);
  flat(paving,'wood',path,9.87,4.31,0.074,8,2);
  for (const [x,z] of tables) {
    teaTable(b,x,z);
    flat(paving,'shadow',frame([x,0,z],angle),1.75,0.97,0.085);
  }
  flat(paving,'lampPool',path,5.2,3.8,0.098);
  const [x,z] = counter, p = frame([x,height(x,z)-0.07,z],angle);
  // Two offset worktops step up with the hill. The central aisle is clear.
  beam(b,'teal',p(-2.38,-0.88,1.34),p(2.38,-0.88,1.34),0.12,4.17);
  beam(b,'slate',p(-2.5,0,3.4),p(2.5,0,3.4),2.12,0.15);
  beam(b,'slate',p(-2.47,0.93,2.97),p(2.47,0.93,2.97),0.21,0.85);
  b.sign(2,frame(p(0,1.045,2.97),angle),3.22);
  beam(b,'opal',p(-2.47,1.03,2.536),p(2.47,1.03,2.536),0.074,0.046);
  for (const s of sides) {
    const h = 0.99+s*0.25;
    for (const k of sides) {
      b.rod('alloy',p(2.31*s,k*0.89,-0.85),p(2.31*s,k*0.89,3.45),0.093,0.093,8);
      b.rod('alloy',p(2.31*s,k*0.89,2.1),p(1.52*s,k*0.89,3.35),0.087,0.087,7);
    }
    beam(b,'earth',p(0,0.65,(h-0.88)/2),p(2.32*s,0.65,(h-0.88)/2),0.55,h+0.88);
    for (let j = 0; j < 17; j++) {
      const u = (j+0.5)*s*0.134;
      b.rod('bronze',p(u,0.935,-0.88),p(u,0.935,h),0.042,0.042,5);
    }
    beam(b,'ivory',p(0,0.65,h),p(2.35*s,0.65,h),0.76,0.085);
    beam(b,'slate',p(0,-0.54,h),p(2.29*s,-0.54,h),0.57,0.11);
    for (let j = 0; j < 6; j++) {
      const [u,y,v] = p(s*(0.39+0.25*j),-0.52,h+0.06);
      b.disc(['brick','honey','ivory'][j%3],u,v,y,0.093,0.093,0.245,8);
      b.disc('bronze',u,v,y+0.245,0.099,0.099,0.035,8);
    }
    for (const j of [0.26,0.57,0.88]) glass(b,p(s*j,0.773,h+0.05));
  }
  b.sign(7,frame(p(0,-0.804,2.02),angle),3.61);
  // Copper samovar with a lidded teapot and curved spout.
  const [u,y,v] = p(1.68,0.66,1.285);
  b.lathe('bronze',u,v,y,[[0.22,0],[0.135,0.14],[0.14,0.22],[0.267,0.33],
    [0.274,0.62],[0.23,0.69],[0.13,0.72],[0.13,0.78]],14);
  b.disc('ivory',u,v,y+0.775,0.123,0.123,0.158,10);
  b.disc('teal',u,v,y+0.93,0.125,0.125,0.032,10);
  b.rod('ivory',p(1.59,0.66,2.1),p(1.42,0.66,2.278),0.069,0.024);
  b.rod('bronze',p(1.68,0.87,1.622),p(1.68,1.055,1.622),0.028);
  b.rod('bronze',p(1.68,1.055,1.622),p(1.68,1.055,1.553),0.031);
  for (let i=0; i<3; i++) {
    const [a,h,d] = p(-1.23-0.29*i,0.68,0.788);
    b.disc('ivory',a,d,h,0.137,0.137,0.024,10);
    b.disc('honey',a,d,h+0.022,0.113,0.113,0.087,8);
    b.disc('cherry',a,d,h+0.109,0.103,0.103,0.019,8);
  }
}

export function build({ scene }) {
  let group, palette, sky;
  return (x,z) => {
    const visible = Math.abs(x-1822) < 389 && Math.abs(z+6026) < 283;
    if (visible && !group) {
      group = new T.Group();
      group.name = 'Tabiat · promenade';
      palette = materials();
      const b = new Trim(), paving = new Trim(), ground = new T.Group();
      const deck = span(b);
      if (deck) {
        gateway(b,deck);
        gallery(b,deck);
      }
      west(b);
      coffee(b,paving);
      paving.place(ground,palette,true);
      group.add(ground);
      b.place(group,palette);
      scene.add(group);
    }
    if (group) group.visible = visible;
    if (visible && sky !== scene.userData.sky) {
      sky = scene.userData.sky;
      palette.setSky(sky);
    }
    return false;
  };
}
