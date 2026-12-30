import { both, Cast, frame, level, local } from './dinosaurs-kit.js';
import { beds } from './dinosaurs-plan.js';
import { tau } from '../plaza.js';

const { cos, sin, PI } = Math;
const hunter = [0xb57443, 0x502e20, 0xeec588];
const longneck = [0xa39864, 0x595336, 0xe8c993];
const rhino = [0x788877, 0x374b40, 0xc3b691];
const plated = [0x76823b, 0x37462a, 0xe8b663];
const tooth = 0xffebc3, claw = 0x564738, pupil = 0x191714, gum = 0x7d3439;

function eye(b, x, y, z, k, r) {
  b.oval(0x483322, x, y, z*k, r*1.48, r*1.32, r*0.68);
  b.oval(0xeda13d, x, y, (z+r*0.47)*k, r, r*0.92, r*0.53, 10);
  b.oval(pupil, x+r*0.14, y, (z+r*0.88)*k, r*0.48, r*0.67, r*0.21);
  b.oval(0xfff9d6, x+r*0.26, y+r*0.36, (z+r*1.06)*k, r*0.16, r*0.16, r*0.1, 6);
}

// Each motor has a buried bearing inside a slightly larger overlapping cast.
// The teeth and tongue ride the mandible; the whole skull rides the neck.
export function jaws(parent, m, entrance = false) {
  const b = new Cast(), lower = new Cast(), jaw = frame(parent);
  const hide = entrance ? [0x708865,0x293f2d,0xc0ad76] : hunter;
  b.shape(hide, [[-0.7,0.11,0,0],[-0.47,0.1,0,0.57,0.48],[-0.1,0.11,0,0.65,0.59],
    [0.33,0.29,0,0.53,0.55],[0.61,0.32,0,0.4,0.46],[1.17,0.27,0,0.32,0.38],
    [1.46,0.25,0,0.31,0.32],[1.64,0.22,0,0.2,0.22],[1.72,0.22,0,0]], 16, 3);
  b.oval(gum,0.81,-0.028,0,0.87,0.075,0.425,14);
  lower.shape(hide, [[-0.28,-0.14,0,0],[-0.08,-0.22,0,0.28,0.48],
    [0.37,-0.21,0,0.22,0.46],[1.02,-0.18,0,0.15,0.32],
    [1.42,-0.18,0,0.15,0.28],[1.58,-0.14,0,0.1,0.17],[1.62,-0.14,0,0]], 14);
  lower.oval(gum,0.83,-0.037,0,0.76,0.07,0.36,14);
  lower.oval(0xd57068,0.77,0.008,0,0.64,0.094,0.233,12);
  for (const k of both) {
    eye(b,0.362,0.43,0.51,k,0.092);
    b.shape(hide, [[-0.19,0.42,k*0.42,0.03],[0.12,0.64,k*0.43,0.152],
      [0.4,0.61,k*0.46,0.121],[0.69,0.47,k*0.41,0.065],[0.78,0.38,k*0.39,0]], 9);
    b.oval(0x492c21,1.386,0.345,k*0.318,0.09,0.051,0.033);
    b.shape(hide, [[0.38,0.19,k*0.48,0.06],[0.87,0.085,k*0.417,0.083],
      [1.4,0.045,k*0.302,0.067],[1.66,0.085,k*0.131,0.015]], 7);
    for (let i = 0; i < 13; i++) {
      const t = i / 12, x = 0.26 + 1.37*t, z = (0.445 - 0.139*t - 0.205*t**9) * k;
      const h = 0.14 + 0.115*sin(PI*t) + 0.024*cos(13*i);
      b.shape(tooth, [[x,0.083,z,0.064],[x+0.013,-h*0.51,z,0.042],
        [x-0.046,-h,z,0]], 6, 1);
      lower.rod(tooth,[x*0.93,-0.105,z*0.85],[x*0.93-0.033,h*0.54,z*0.82],0.056,0.003,6);
    }
  }
  b.finish(parent,m);
  lower.finish(jaw,m);
  return t => {
    const gape = (0.5 + 0.5*sin(1.37*t + 1.8*sin(0.57*t))) ** 2;
    jaw.rotation.z = -(entrance ? 0.33 : 0.18) - 0.42*gape;
    return gape;
  };
}

// The park falls roughly 15 cm per metre across some of these exhibits.
// Cast each leg down to its own rock shoe, rather than tilting a whole animal.
function animal(parent, bed, scale = 1, dx = 0, dz = 0, yaw = 0) {
  const [x,z] = local(bed,dx,dz), y = level(x,z), a = bed[4] + yaw;
  const root = frame(parent, x, y, z, a, scale);
  const floor = (u,v) => (level(x+scale*(cos(a)*u+sin(a)*v),
    z+scale*(cos(a)*v-sin(a)*u)) - y) / scale;
  return { root, floor };
}

function tyrannosaur(parent, m) {
  const {root, floor} = animal(parent,beds.rex,1,1.3);
  const b = new Cast();
  b.shape(hunter, [[-7.83,1.93,0.89,0],[-7.44,1.99,0.88,0.09],
    [-6.28,2.38,0.69,0.22],[-4.67,2.81,0.19,0.37],[-2.63,3.04,-0.09,0.55,0.47],
    [-1.46,3.16,0,0.8,0.63],[-0.41,3.22,0,1.04,0.88],[0.38,3.14,0,1.13,0.96],
    [1.27,3.05,0,0.99,0.8],[1.96,3.15,-0.05,0.72,0.6],
    [2.41,3.55,-0.11,0.67,0.56],[2.99,3.97,-0.22,0.56,0.51],[3.4,4,-0.27,0]],18,3);
  for (const k of both) {
    const x = -0.46+k*0.63, z = 0.86*k, y = floor(x,z);
    b.rock(x+0.12,y+0.03,z,1.03,0.39,0.75);
    b.shape(hunter, [[-0.49,3.98,0.55*k,0],[-0.45,3.43,0.62*k,0.57,0.4],
      [-0.29,2.89,0.78*k,0.68,0.42],[0.18+k*0.26,2.16,z,0.41,0.36],
      [-0.14+k*0.45,1.83,z,0.35,0.27],[x-0.41,1.23,z,0.208,0.18],
      [x-0.18,0.76+y,z,0.144],[x,0.43+y,z,0.195,0.213],[x,0.33+y,z,0]],13,3);
    for (let j = -1; j <= 1; j++) {
      const u = x + (j ? 0.52 : 0.68), v = z + j*0.31;
      b.shape(0x94582f, [[x-0.17,y+0.35,z,0.1],[x+0.1,y+0.403,z+j*0.093,0.148],
        [u,y+0.357,v,0.097],[u+0.11,y+0.333,v,0]], 7);
      b.rod(claw,[u,y+0.38,v],[u+0.24,y+0.25,v+j*0.053],0.087,0.006);
    }
    b.shape(hunter, [[1.29,3.27,k*0.6,0.15],[1.73,2.9,k*0.658,0.2],
      [1.48,2.43,k*0.732,0.14],[1.93,2.34,k*0.64,0.091],[2.02,2.27,k*0.65,0.072]], 9);
    for (const j of both)
      b.shape(claw, [[1.958,2.32,k*0.65,0.05],[2.12,2.27,k*0.65+j*0.066,0.047],
        [2.14,2.09,k*0.65+j*0.092,0]], 6);
  }
  b.finish(root,m);
  const head = frame(root,3.17,3.98,-0.28);
  const snap = jaws(head,m);
  return t => {
    const gape = snap(t);
    head.rotation.z = -0.08 + 0.15*gape + 0.049*sin(t*1.62);
    head.rotation.y = 0.32 + 0.21*sin(t*0.68);
  };
}

function legs(b, floor, skin, { span, width, hip, shoulder, shin, stride }) {
  for (const k of both) for (const side of both) {
    const h = side < 0 ? hip : shoulder, r = shin * (side < 0 ? 1.17 : 1);
    const u = span*side, z = k*width, x = u - k*stride*side;
    const y = floor(x,z);
    b.rock(x,y-0.04,z,r*1.98,0.64*r,r*1.82);
    b.shape(skin, [[u,h+1.12*r,z*0.67,0],[u,h,z*0.8,1.49*r,1.21*r],
      [u+0.2*r*side,h*0.78,z*0.93,r*(side < 0 ? 1.67 : 1.22),1.24*r],
      [(x+u)*0.5-0.49*r*side,h*0.55+y*0.5,z,r*0.97,r],
      [x-0.34*r,h*0.31+y*0.69,z,r*0.77],[x,y+r*1.09,z,r*0.95],
      [x+0.083*r,y+0.54*r,z,1.14*r,1.08*r],[x+0.1*r,y+0.22*r,z,0]], 11, 2);
    for (let i=-1; i<=1; i++)
      b.oval(0xae946e,x+r*(1.07-0.21*i*i),y+r*0.66,z+0.56*i*r,
        0.225*r,0.27*r,0.245*r,6);
  }
}

function sauropod(parent,m,young) {
  const {root,floor} = animal(parent, young ? beds.young : beds.giant,
    young ? 0.47 : 1, young ? 0.77 : 1.62);
  const b = new Cast(), n = young ? 12 : 18;
  b.shape(longneck, [[-12.4,1.8,0.42,0],[-11.57,1.96,0.37,0.117],[-10,2.3,-0.22,0.24],
    [-8,2.95,-0.58,0.49,0.4],[-5.7,3.86,-0.28,0.72,0.57],[-3.73,4,0,1.14,0.94],
    [-2.4,4.1,0,1.58,1.32],[-0.83,4.07,0,1.89,1.49],[0.73,4.21,0,1.96,1.41],
    [1.89,4.49,0,1.83,1.21],[2.91,4.95,0,1.11,0.96],[3.67,5.63,0,0.76,0.7],
    [3.77,6.1,0,0]],n,3);
  legs(b,floor,longneck,{span:1.98,width:1.11,hip:4.19,shoulder:4.81,shin:0.6,stride:0.57});
  b.finish(root,m);
  const neck = frame(root,3.54,5.4,0);
  const c = new Cast();
  c.shape(longneck, [[-0.58,-0.58,0,0],[-0.16,-0.16,0,0.84,0.73],[0.43,0.84,0,0.715,0.616],
    [1.01,2.58,0,0.56,0.49],[1.46,4.98,0,0.433,0.382],[1.92,6.73,0.17,0.368,0.326],
    [2.61,7.77,0.38,0.31],[3,8.06,0.43,0.35],[3.22,8.07,0.43,0]],n,3);
  c.shape(longneck, [[2.68,8.04,0.43,0],[3.19,8.13,0.43,0.477,0.399],
    [3.62,8.06,0.43,0.391,0.36],[4,7.94,0.43,0.22,0.314],[4.19,7.94,0.43,0]],12);
  c.oval(0x3e2e22,3.713,7.795,0.43,0.432,0.077,0.314);
  c.oval(0xc8ab6e,3.609,7.69,0.43,0.477,0.123,0.31);
  for (const k of both) {
    eye(c,3.38,8.135,0.376+0.43*k,k,0.082);
    c.oval(pupil,3.95,8.03,0.43+k*0.268,0.06,0.04,0.045);
  }
  c.finish(neck,m);
  return t => {
    t = t * (young ? 0.81 : 0.49) + (young ? PI : 0);
    neck.rotation.z = (young ? -0.33 : -0.084) + 0.126*sin(t) + 0.031*sin(3*t);
    neck.rotation.x = 0.11*sin(t*1.23);
    neck.rotation.y = -0.18 + 0.12*cos(t);
  };
}

function triceratops(parent,m,calf) {
  const {root,floor} = animal(parent,beds.horns,calf ? 0.48 : 1,
    calf ? -1.85 : 0.38, calf ? 2.06 : -0.58, calf ? 0.26 : -0.23);
  const b = new Cast();
  b.shape(rhino, [[-4.89,0.91,0.4,0],[-4.41,1.04,0.32,0.126],[-3.07,1.82,0.13,0.41],
    [-2.1,2.15,0,0.75,0.632],[-1.28,2.14,0,1.1,0.92],[-0.11,2,0,1.23,1.02],
    [1.02,1.96,0,1.012,0.96],[1.82,1.96,0,0.746],[2.25,1.92,0,0]],14,3);
  legs(b,floor,rhino,{span:1.19,width:0.77,hip:2.18,shoulder:2.01,shin:0.36,stride:0.31});
  b.finish(root,m);
  const head = frame(root,1.86,1.95,0);
  const c = new Cast();
  // Radial fluting and scalloped rim of the neck shield.
  const fan = (t,r) => [-0.5*r*cos(t)-0.165*r, 0.46+1.24*r*cos(t), 1.238*r*sin(t)];
  for (let i = 0; i < 32; i++) {
    const t = i*tau/32, u = t+tau/32;
    const a = i%2 ? 1 : 0.916, d = 1.916-a;
    c.quad(i%2 ? 0x718475 : 0x657764,fan(t,0.08),fan(t,a),fan(u,d),fan(u,0.08));
    c.rod(0x483f32,fan(t,a),fan(u,d),0.066,0.066,6);
    if (i%2 && cos(t)>-0.6) {
      c.rod(0x9d8b63,fan(t,0.36),fan(t,a),0.03,0.064,6);
      c.rod(0xf5dfaa,fan(t,0.93),fan(t,1.115),0.095,0.004,7);
    }
  }
  c.shape(rhino,[[-0.43,0.1,0,0],[-0.08,0.08,0,0.69,0.66],[0.44,0.01,0,0.725,0.649],
    [0.96,-0.28,0,0.518,0.422],[1.52,-0.49,0,0.32,0.313],[1.79,-0.53,0,0]],15,3);
  c.shape(0x544235,[[1.31,-0.56,0,0.26],[1.72,-0.55,0,0.197,0.282],
    [1.81,-0.64,0,0.122,0.197],[1.79,-0.79,0,0.021]]);
  c.oval(0x42322b,1.39,-0.779,0,0.37,0.09,0.289);
  c.oval(0x938265,1.23,-0.867,0,0.432,0.118,0.287);
  c.shape(tooth,[[1.387,-0.31,0,0.206],[1.47,-0.015,0,0.136],[1.55,0.34,0,0]]);
  for (const k of both) {
    c.shape(tooth,[[0.108,0.47,k*0.39,0.178],[0.52,0.655,k*0.483,0.187],
      [1.14,1.06,k*0.62,0.106],[1.86,1.32,k*0.758,0]],11,3);
    eye(c,0.6,0.1,0.59,k,0.083);
    c.oval(pupil,1.337,-0.473,0.337*k,0.085,0.061,0.027);
    c.rod(0x829283,[0.297,-0.25,0.512*k],[0.212,-0.56,0.963*k],0.165,0.015);
  }
  c.finish(head,m);
  return t => {
    head.rotation.z = -0.107 + 0.128*sin(1.2*t + (calf ? 1.32 : 0));
    head.rotation.y = 0.21*sin(t*0.73);
  };
}

function stegosaur(parent,m) {
  const {root,floor} = animal(parent,beds.plates,1,0.8);
  const b = new Cast();
  b.shape(plated,[[-5.8,1.66,0,0],[-4,2.09,0,0.439],[-2.58,2.47,0,0.7],
    [-1.26,2.56,0,1.242,0.96],[0,2.27,0,1.29,1.11],[1.41,1.84,0,0.923,0.838],
    [2.34,1.59,0,0.562],[3.24,1.28,0,0.33],[3.78,1.13,0,0.299],[4.15,1.1,0,0]],14,3);
  legs(b,floor,plated,{span:1.36,width:0.81,hip:2.67,shoulder:1.97,shin:0.394,stride:0.21});
  for (const k of both) {
    eye(b,3.68,1.19,0.291,k,0.064);
    for (let i = 0; i < 2; i++) b.rod(tooth,[-5.6+i*0.62,1.763+i*0.101,0.04*k],
      [-6.186+i*0.67,1.993+i*0.34,k*1.034],0.163,0.003,8);
  }
  const ridge=[2.09,2.31,2.59,2.79,2.99,3.29,3.51,3.62,3.59,3.47,3.29,2.98,2.61,2.32,2.03,1.77];
  ridge.forEach((y,i)=>{
    const x = -4.25 + 0.483*i, h = 0.47 + sin(PI*i/15)*1.12, k = i%2 ? 1 : -1;
    const fin = [0xa9462e,0x773323,0xffbb60];
    b.shape(fin, [[x,y-0.21,k*0.09,h*0.213,0.123],[x,y+h*0.4,k*0.179,h*0.32,0.127],
      [x-0.17,y+h*0.76,k*0.25,h*0.207,0.107],[x-0.133,y+h,k*0.34,0]],9,1);
  });
  b.finish(root,m);
}

function nest(parent,m) {
  const {root} = animal(parent,beds.nest,1,0,0,0.025);
  const b = new Cast();
  for (let i=0; i<49; i++) {
    const t = 2.4*i, r = 1.4 + 0.65*cos(3*i);
    b.rod(i%3 ? 0x805536 : 0xb48346,[r*cos(t),0.49+0.12*cos(i),r*sin(t)],
      [r*cos(t)-1.48*sin(t),0.534+0.17*sin(i),r*sin(t)+1.48*cos(t)],0.118,0.052,5);
  }
  for (const [x,z,h] of [[-1.42,0.33,0.73],[1.52,-0.24,0.88],[-0.74,-1.27,0.91],[0.51,-1.23,0.68]]) {
    b.oval(0xf7dfb3,x,h,z,0.7*h,h,0.7*h,12);
    for (let i=0;i<17;i++) {
      const t = i*2.4, l = h*(i/19), r = 0.695*Math.sqrt(h*h-l*l);
      b.oval(0xb18862,x+r*cos(t),h+l,z+r*sin(t),0.057,0.068,0.05,5);
    }
  }
  for (let i=0; i<24; i++) {
    const shell = (j,r,y) => [r*cos(tau*j/24),y,0.39+r*sin(tau*j/24)];
    const lip = (j,r) => shell(j,r,j%2 ? 1.77 : 1.47);
    b.quad(0xd7b985,shell(i,0.389,0.29),shell(i+1,0.389,0.29),shell(i+1,0.91,1.13),shell(i,0.91,1.13));
    b.quad(0xf7e4ba,shell(i,0.91,1.13),shell(i+1,0.91,1.13),lip(i+1,0.84),lip(i,0.84));
    b.quad(tooth,lip(i,0.84),lip(i+1,0.84),lip(i+1,0.77),lip(i,0.77));
  }
  b.finish(root,m);
  const chick = frame(root,0,1.25,0.39);
  const c = new Cast();
  c.shape([0x60916d,0x2d5440,0xf2da9c], [[-0.14,-1.39,0,0.38],[-0.22,-0.6,0,0.31],
    [-0.19,-0.2,0,0.292],[-0.06,0.046,0,0.43,0.35],[0.24,0.095,0,0.32,0.336],
    [0.5,0.015,0,0.231,0.294],[0.651,-0.035,0,0]],14,3);
  for (const k of both) {
    eye(c,0.132,0.139,0.333,k,0.068);
    c.oval(0x354934,0.499,0.072,k*0.257,0.043,0.034,0.03);
  }
  c.oval(0x472226,0.4,-0.133,0,0.211,0.05,0.27);
  c.oval(0xeed490,0.356,-0.203,0,0.221,0.06,0.237);
  c.finish(chick,m);
  return t => {
    const rise = Math.min(1,Math.max(0,0.835+sin(1.11*t)));
    chick.position.y = 0.96 + 1.57*rise*rise*(3-2*rise) + 0.08*sin(t*4);
    chick.rotation.y = -PI/2 + 0.68*sin(2*t);
    chick.rotation.z = 0.13*cos(3*t);
  };
}

export function herd(root,m) {
  stegosaur(root,m);
  return [tyrannosaur(root,m),sauropod(root,m,false),sauropod(root,m,true),
    triceratops(root,m,false),triceratops(root,m,true),nest(root,m)];
}
