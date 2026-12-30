import * as T from '../vendor/three.module.min.js';
import { height } from '../terrain.js';
import { world } from './chitgarforest-plan.js';
import { Park, pair, amber, iron, ivory, bark, oak, wood, red, orient, seat } from './chitgarforest-kit.js';

const { cos, sin } = Math;
const hide = 0x321f1d;

function horse(b, coat, moving) {
  b.oval(coat,-0.06,1.19,0,0.858,0.386,0.345,12);
  b.oval(coat,-0.6,1.244,0,0.425,0.422,0.364,10);
  b.oval(coat,0.474,1.31,0,0.385,0.441,0.339,10);
  b.rod(coat,[0.468,1.354,0],[0.84,2.068,0],0.337,0.184,10);
  b.rod(hide,[0.226,1.586,0],[0.751,2.221,0],0.108,0.092,7);
  b.oval(coat,0.92,2.079,0,0.224,0.247,0.178,10);
  b.rod(coat,[0.956,2.134,0],[1.29,1.823,0],0.181,0.124,9);
  b.oval(bark,1.293,1.807,0,0.144,0.136,0.127,9);
  b.rod(ivory,[1.077,2.221,0],[1.362,1.898,0],0.046,0.029,6);
  b.rod(hide,[-0.905,1.439,0],[-1.147,0.93,0],0.084,0.134,7);
  b.rod(hide,[-1.147,0.93,0],[-1.178,0.395,0],0.134,0.049,7);
  b.oval(moving ? 0x173b6d : red,0,1.475,0,0.428,0.193,0.349,9);
  b.oval(hide,0,1.587,0,0.374,0.135,0.319,9);
  for (const s of pair) {
    b.rod(coat,[0.819,2.259,s*0.095],[0.847,2.475,s*0.146],0.071,0.009);
    b.oval(iron,1.034,2.109,s*0.162,0.038,0.044,0.019);
    b.oval(iron,1.361,1.833,s*0.096,0.036,0.021,0.012);
    b.rod(hide,[0.862,2.266,s*0.14],[1.223,1.795,s*0.132],0.021);
    b.rod(hide,[1.218,1.802,s*0.143],[1.339,1.973,s*0.082],0.025);
    b.rod(hide,[1.223,1.795,s*0.136],[0.299,1.942,s*0.196],0.012);
    b.rod(hide,[0.224,1.57,s*0.302],[0.214,0.886,s*0.265],0.046);
    b.oval(amber,1.224,1.791,s*0.151,0.044,0.044,0.014);
  }
  if (moving) {
    b.oval(ivory,-0.06,1.763,0,0.168,0.151,0.195);
    b.rod(0x263e5a,[-0.06,1.788,0],[0.029,2.339,0],0.127,0.189);
    b.oval(0xc6875c,0.047,2.504,0,0.105,0.14,0.109);
    b.oval(iron,0.036,2.586,0,0.133,0.115,0.137);
    b.oval(iron,0.144,2.567,0,0.098,0.016,0.105);
    for (const s of pair) {
      b.rod(ivory,[-0.052,1.79,0.138*s],[0.19,1.513,0.327*s],0.094,0.079);
      b.rod(iron,[0.19,1.513,0.327*s],[0.038,1.085,0.389*s],0.079,0.061);
      b.oval(iron,0.093,1.061,0.389*s,0.132,0.049,0.067);
      b.rod(0x263e5a,[0,2.305,0.157*s],[0.041,2.018,0.21*s],0.076,0.05);
      b.rod(0x263e5a,[0.041,2.018,0.21*s],[0.31,1.946,0.196*s],0.052,0.039);
    }
  }
  const legs = [];
  for (const end of pair) for (const side of pair) {
    const start = b.parts.paint.pos.length;
    const z = side*0.193, x = end*0.582;
    const knee = x + (end < 0 ? -0.162 : 0.036), foot = x + side*0.104;
    b.rod(coat,[x,1.309,z],[knee,0.574,z],0.172,0.075,8);
    b.oval(coat,knee,0.578,z,0.082,0.108,0.079);
    b.rod(coat,[knee,0.58,z],[foot,0.237,z],0.069,0.048,7);
    b.rod(ivory,[foot,0.24,z],[foot+0.038,0.085,z],0.051,0.069,7);
    b.oval(iron,foot+0.049,0.061,z,0.107,0.078,0.077);
    legs.push({start, limit:b.parts.paint.pos.length, side:side*end});
  }
  return legs;
}

function fence(b, x, z, u, v, n) {
  const g = b.site;
  for (let i=0; i<=n; i++) {
    const a = x+(u-x)*i/n, d = z+(v-z)*i/n;
    b.at(a,d);
    b.box(wood,0,-0.13,0,0.133,1.33,0.133);
    b.box(ivory,0,1.08,0,0.145,0.15,0.145);
    if (i===n) continue;
    const dx = (u-x)/n, dz = (v-z)/n;
    const rise = height(...world(g,a+dx,d+dz)) - b.base;
    for (const y of [0.57,1.026])
      b.span(ivory,[0,y,0],[dx,y+rise,dz],0.08,0.119);
  }
}

function jump(b, ink) {
  for (const s of pair) {
    b.box(ivory,s*2,-0.14,0,0.15,1.78,0.15);
    b.box(ink,s*2,0.028,0,0.51,0.18,0.612);
    b.oval(ink,s*2,1.72,0,0.106);
  }
  for (let i = 0; i < 9; i++) for (const y of [0.6,1.14])
    b.rod(i%2 ? ivory : ink,[-2+4*i/9,y,0],[-2+4*(i+1)/9,y,0],0.059);
}

export function riding(b, group, paints) {
  b.at();
  b.floor('_sand',0,0,60.3,26.28,0.046,5);
  b.floor('_trail',0,15.2,60.3,4,0.044,3.8);
  for (const s of pair) {
    fence(b,-30,s*13,30,s*13,20);
    fence(b,30,s*13,30,s*2,4);
  }
  fence(b,-30,-13,-30,13,9);
  seat(b,-17,15,Math.PI);
  b.at(11.9,13);
  for (const s of pair) b.box(bark,1.05*s,0.81,0,0.083,1.76,0.092);
  b.sign(1,2.06,0,2.52);
  jump(b.at(-10,-1.5),0x226588);
  jump(b.at(8,1),red);
  b.at(6,10.1,0.1);
  b.base += 0.05;
  horse(b,0x985032,false);
  b.floor('_shadow',0,0,3.6,1.63,0.09);
  for (let i = 0; i < 3; i++) {
    b.at(-21+i*1.6,-11.9);
    b.box(oak,0,0.019,0,1.36,0.48,0.67);
    for (const s of pair) b.box(wood,0.42*s,0.01,0,0.041,0.499,0.69);
  }

  const model = new T.Group(), moving = new Park();
  group.add(model);
  const legs = horse(moving,0x603826,true);
  const m = moving.finish(model,paints);
  const attr = m.geometry.attributes.position, original = attr.array.slice();
  attr.setUsage(T.DynamicDrawUsage);
  const shade = new T.Mesh(new T.PlaneGeometry(3.9,1.69).rotateX(-Math.PI/2),paints.shadow);
  model.add(shade);
  // An oval schooling walk, inside the rails and outside the two jumps.
  return (time,x,z,night) => {
    model.visible = !night && Math.hypot(x,z)<105;
    if (!model.visible) return false;
    const a = time*0.000123, stride = time*0.0059;
    orient(model,b.site,24*cos(a),7.15*sin(a),Math.atan2(7.15*cos(a),-24*sin(a)),0.067);
    for (const {start,limit,side} of legs) {
      const step = sin(stride)*0.233*side, rise = Math.max(0,cos(stride)*side)*0.153;
      for (let j=start;j<limit;j+=3) {
        const k = Math.max(0,1-original[j+1]/1.237);
        attr.array[j] = original[j]+step*k;
        attr.array[j+1] = original[j+1]+rise*k;
      }
    }
    attr.clearUpdateRanges();
    attr.addUpdateRange(legs[0].start,original.length-legs[0].start);
    attr.needsUpdate = true;
    return true;
  };
}
