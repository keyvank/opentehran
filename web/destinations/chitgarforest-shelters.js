import { tau } from '../plaza.js';
import { pair, bark, wood, oak, iron, steel, ivory, jade, amber, red, ribbon, seat } from './chitgarforest-kit.js';
import { grills, shelters } from './chitgarforest-plan.js';
import { bike } from './chitgarforest-riders.js';

const { cos, sin } = Math;
const copper = 0xbd6a46, tea = 0x9b3b0d;

function samovar(b, x, z, y) {
  b.lathe(copper,x,z,y,[[0.14,0],[0.12,0.07],[0.08,0.1],[0.17,0.21],[0.159,0.33],
    [0.18,0.35],[0.11,0.39],[0.11,0.41],[0,0.41]],12);
  b.oval(ivory,x,y+0.48,z,0.111,0.087,0.099);
  b.rod(ivory,[x+0.065,y+0.46,z],[x+0.179,y+0.54,z],0.045,0.019);
  b.oval(jade,x,y+0.56,z,0.079,0.024,0.079);
  b.rod(copper,[x,y+0.18,z+0.13],[x,y+0.18,z+0.26],0.022);
  b.rod(copper,[x,y+0.18,z+0.26],[x,y+0.14,z+0.26],0.023);
  for (const s of pair) b.box(bark,x+s*0.176,y+0.245,z,0.099,0.052,0.07);
}

function spread(b) {
  b.box(steel,-0.25,0.838,0,0.5,0.025,0.37);
  for (const x of [-0.38, -0.21,-0.058]) {
    b.oval(ivory,x,0.87,0.04,0.069,0.015,0.069);
    b.lathe(tea,x,0.04,0.879,[[0.034,0],[0.026,0.034],[0.038,0.083],[0,0.083]],7);
    b.lathe(steel,x,0.04,0.959,[[0.039,0],[0.041,0.014]],7);
  }
  samovar(b,-0.77,-0.05,0.836);
  // A cut melon, green rind, black pips, and peaches in an enamel bowl.
  b.oval(0x456736,0.72,0.978,0,0.24,0.158,0.153,10);
  b.oval(ivory,0.72,0.978,0.103,0.22,0.146,0.043,10);
  b.oval(0xdf4046,0.72,0.978,0.126,0.2,0.13,0.041,10);
  for (let i = 0; i < 8; i++) b.oval(iron,0.72+0.145*cos(tau*i/8),0.978+0.081*sin(tau*i/8),0.156,0.008);
  b.lathe(jade,0.21,0.05,0.837,[[0.09,0],[0.18,0.09]],10);
  for (let i = 0; i < 6; i++) b.oval(i % 2 ? amber : red,
    0.21+0.098*cos(tau*i/6),0.94,0.05+0.098*sin(tau*i/6),0.057,0.053,0.056,5);
}

function shelter(b, shade) {
  b.floor('_shadow',0,0,8.2,8.2,0.108);
  const p = (i,h,r) => [r*cos(i*tau/6),h,r*sin(i*tau/6)];
  for (let i = 0; i < 6; i++) {
    b.quad('_walk',p(i,0.057,3),p(i+1,0.057,3),[0,0.057,0],[0,0.057,0]);
    b.rod(bark,p(i,-0.36,2.7),p(i,2.7,2.7),0.136,0.115);
    b.rod(oak,p(i,2,2.7),p(i,3.073,1.66),0.08);
    b.rod(wood,p(i,2.64,2.68),p(i+1,2.64,2.68),0.112);
    b.span(bark,p(i,2.57,3.31),p(i+1,2.57,3.31),0.11,0.19);
    // Corrugated, flared hip roof, raised lantern and exposed rafters.
    b.quad(shade,p(i,2.64,3.36),p(i+1,2.64,3.36),p(i+1,3.78,0.56),p(i,3.78,0.56));
    b.rod(copper,p(i,2.63,3.36),p(i,3.78,0.56),0.067,0.052,6);
    for (let j = 1; j < 8; j++) {
      const q = (y,r) => p(i,y,r).map((v,n) => v + (p(i+1,y,r)[n]-v)*j/8);
      b.span(shade,q(2.665,3.36),q(3.805,0.56),0.054,0.043);
    }
    b.rod(wood,p(i,3.74,0.49),p(i,4.07,0.49),0.062);
  }
  b.lathe(shade,0,0,4.04,[[0.82,0],[0,0.45]],6);
  b.oval(amber,0,4.5,0,0.082);
  b.rod(iron,[0,3.68,0],[0,2.78,0],0.023);
  b.oval('light',0,2.66,0,0.17,0.224);
  b.floor('_lampPool',0,0,7,7,0.124);
  for (const s of pair) {
    b.box(bark,s*0.78,-0.24,0,0.16,1.03,0.3);
    b.box(bark,s*0.78,0.331,0,0.14,0.13,1.91);
    for (const r of pair) b.box(wood,s*0.78,-0.23,r*0.79,0.15,0.63,0.19);
    b.box(oak,0,0.46,s*0.82,2.25,0.09,0.365);
  }
  for (let j = -2; j <= 2; j++) b.box(j%2 ? oak : wood,0,0.756,j*0.167,2.25,0.08,0.156);
  spread(b);
}

export function clearing(b) {
  const trails = [
    [[15,56],[8,48],[3,29],[-1,16],[1,8],[-1,1],[-1,-10],[3,-24],[0,-36],[1,-56]],
    [[-1,1],[-9,2],[-16,0],[-24,2],[-37,9],[-55,12],[-68,25]],
    [[-1,-10],[7,-12],[17,-14],[24,-11],[37,-11]],
  ];
  for (const path of trails) ribbon(b,'_trail',path,2.85,0.039);
  for (const [i,[x,z]] of shelters.entries()) shelter(b.at(x,z), i === 1 ? jade : red);
  for (const [x,z] of grills) {
    b.at(x,z);
    b.box('bond',0,-0.16,0,1.29,1,0.8);
    b.box(iron,0,0.84,0,1.24,0.079,0.79);
    for (const s of pair) b.box('bond',s*0.59,0.84,0,0.13,0.34,0.8);
    b.box('bond',0,0.84,-0.35,1.1,0.34,0.13);
    for (let i = -4; i <= 4; i++) b.box(steel,0,0.945,0.069*i,1.08,0.019,0.025);
  }
  seat(b,-8,8,Math.PI);
  seat(b,7,-5,0);
  for (const [x,z,a] of [[-5.3,1.4,-0.25],[9,-9,0.3],[-13,5.3,0.34]]) {
    b.at(x,z,a);
    b.floor('_rug',0,0,2.85,1.77,0.069);
    b.oval(red,0,0.195,0.51,0.42,0.123,0.22);
    b.oval(amber,-0.83,0.17,0.51,0.38,0.096,0.22);
    b.box(oak,-0.72,0.05,-0.42,0.48,0.345,0.34);
    for (let i=0; i<6; i++) b.box(wood,-0.72,0.119+0.05*i,-0.42,0.49,0.011,0.35);
    for (const s of pair) b.rod(wood,[-0.72,0.38,-0.42+s*0.142],[-0.72,0.59,-0.42],0.018);
  }
  // The park's green and yellow ironwork and tricolour skirting.
  b.at(3.5,1);
  for (const s of pair) {
    const x = 2.55*s;
    b.box(wood,x,-0.38,0,0.25,3.29,0.25);
    b.box('bond',x,-0.36,0,0.5,1.036,0.5);
    b.box(oak,x,0.67,0,0.55,0.111,0.55);
    b.box(amber,x,2.78,0,0.31,0.18,0.31);
  }
  for (const [i,ink] of [red,ivory,jade].entries()) b.box(ink,0,0.64+i*0.092,0,5.06,0.092,0.12);
  b.sign(0,1.81,0,4.9);
  for (const s of pair) b.quad(red,[-2.96,2.76,s*0.52],[2.96,2.76,s*0.52],[2.96,3.08,0],[-2.96,3.08,0]);
  b.box(bark,0,2.59,0,5.92,0.175,0.99);
  b.box('light',0,2.569,0.34,3.85,0.028,0.06);
  b.at(-3,18);
  b.box(jade,0,-0.13,0,0.07,1.33,0.08);
  b.sign(6,1.19,0,1.46);
  return trails;
}

function hut(b, rental) {
  const w = rental ? 3.64 : 3.05;
  const paint = rental ? jade : red;
  b.at();
  b.floor('_walk',0,2,2*w+2,9.3,0.052,3);
  b.floor('_shadow',0,0,3*w,7.5,0.117);
  b.box(bark,0,-0.4,-0.4,w*2,3.36,2.62);
  for (let i = 0; i < 13; i++) {
    b.box(i%2 ? wood : oak,0,-0.44+i*0.11,1.38,w*2,0.102,0.57);
    for (const s of pair) b.box(wood,s*w,-0.4+i*0.255,0,0.071,0.24,3.38);
  }
  b.box(jade,0,0.93,1.54,w*2+0.18,0.084,0.71);
  b.box(iron,0,1.078,0.91,w*2-0.18,1.55,0.05);
  for (const s of [-1,-0.39,0.39,1]) b.box(wood,s*(w-0.08),0.93,1.55,0.174,1.85,0.174);
  for (const s of pair) {
    for (const y of [1.32,1.86]) b.box(oak,s*w*0.69,y,1.21,0.58*w,0.054,0.57);
    for (let i=0;i<5;i++) {
      const x = s*(w*0.46+i*w*0.116);
      if (rental) {
        b.oval([ivory,red,amber,0x2196bf][i%4],x,1.465,1.26,0.159,0.124,0.16);
        b.box(iron,x,1.401,1.405,0.146,0.047,0.04);
      }
      for (const y of (rental ? [1.887] : [1.35,1.887])) {
        b.lathe([red,jade,amber,ivory][i%4],x,1.26,y,[[0.075,0],[0.076,0.204],
          [0.03,0.25],[0.031,0.291],[0,0.291]],6);
        b.lathe(ivory,x,1.26,y+0.088,[[0.077,0],[0.077,0.06]],6);
      }
    }
  }
  // A shaded serving window with a capped attendant.
  b.oval(jade,-0.31,1.284,1.147,0.264,0.343,0.192);
  b.oval(0xc28661,-0.31,1.716,1.156,0.135,0.182,0.126);
  b.oval(amber,-0.31,1.858,1.189,0.147,0.075,0.162);
  for (const s of pair) {
    b.oval(iron,-0.31+s*0.061,1.726,1.262,0.013);
    b.rod(jade,[-0.31+s*0.196,1.408,1.22],[-0.31+s*0.315,1.109,1.48],0.09,0.064);
    b.oval(0xc28661,-0.31+s*0.315,1.073,1.53,0.071);
  }
  b.box(iron,0,2.756,0,w*2+0.7,0.232,3.85);
  b.box(paint,0,2.988,0,w*2+0.68,0.118,3.8);
  for (let i = 0; i < 19; i++) {
    const l = (w*2+0.48)/19, x = -w-0.24+i*l, ink = i%2 ? ivory : paint;
    b.quad(ink,[x,2.96,1.7],[x+l,2.96,1.7],[x+l,2.51,2.91],[x,2.51,2.91]);
    b.wall(ink,[x,2.91],[x+l,2.91],2.359,0.151);
    b.oval(ink,x+l/2,2.37,2.91,l/2,0.103,0.016,6);
  }
  b.box('light',0,2.714,1.39,3.45,0.05,0.067);
  b.floor('_lampPool',0,2,9,7,0.14);
  b.sign(rental ? 3 : 4,3.67,1.39,rental ? 5.34 : 4.65);
}

export function rentals(b) {
  hut(b,true);
  // Spoked yellow wheels on the hire kiosk echo the park's iron gates.
  for (const s of pair) {
    const p = (a,r) => [s*3.23+r*cos(a),3.637+r*sin(a),1.396];
    for (let j=0;j<20;j++) {
      const a = j*tau/20;
      b.rod(amber,p(a,0.45),p(a+tau/20,0.45),0.032,0.032,5);
      if (j%2) b.rod(red,p(a,0),p(a,0.424),0.012,0.012,4);
    }
    b.oval(jade,...p(0,0),0.085);
    b.box(jade,s*3.23,3.019,1.386,0.052,0.21,0.063);
  }
  for (const s of pair) {
    b.at(s*7,3);
    b.floor('_walk',0,0,5.18,4,0.051,2.6);
    for (const d of pair) {
      b.box(amber,2.43*d,-0.25,-0.75,0.08,1.01,0.08);
      b.box(steel,0,0.123,d*0.45,5.01,0.055,0.055);
    }
    b.box(amber,0,0.693,-0.75,4.94,0.07,0.07);
    for (let j=0; j<5; j++) {
      b.at(s*7+j-2,3.05,1.206).onSlope(0.053);
      bike(b,[red,amber,0x2488b6,jade,0xd86098][j],true);
    }
  }
  b.at(-4.7,0);
  b.box(iron,0,-0.1,0,0.44,0.23,0.38);
  b.rod(red,[0,0.1,0],[0,0.86,0],0.06);
  b.rod(steel,[0,0.84,0],[0,1.17,0],0.03);
  b.box(iron,0,1.16,0,0.41,0.05,0.072);
  seat(b,10,-1);
  b.sign(7,1.45,-0.23,1.95);
  for (const s of pair) b.box(jade,0.82*s,0.94,-0.23,0.064,0.41,0.064);
  return [[[-27,-26],[-16,-12],[-14,-3],[-12,6],[-4,7],[0,9],[0,11]]];
}

export function buffet(b) {
  hut(b,false);
  samovar(b,-1.89,1.57,1.019);
  for (let i = 0; i < 6; i++) {
    const x = 1.31+i*0.231;
    b.oval(amber,x,1.101,1.635,0.093);
    b.oval(0xef6937,x,1.219,1.601,0.09);
  }
  for (const [x,z] of [[-6.6,4],[6.6,4],[11,0]]) {
    b.at(x,z);
    b.floor('_shadow',0,0,4,4,0.116);
    b.box(wood,0,-0.19,0,0.21,0.99,0.21);
    b.box(oak,0,0.761,0,1.91,0.083,1.15);
    for (const s of pair) {
      b.box(jade,0,0.423,s*0.876,1.9,0.07,0.314);
      for (const t of pair) b.box(iron,0.7*t,-0.21,s*0.876,0.072,0.64,0.14);
      b.lathe(tea,s*0.52,0.178,0.849,[[0.063,0],[0.071,0.18],[0,0.18]],8);
    }
    b.rod(iron,[0,0.8,0],[0,3.09,0],0.039);
    const p = (i,y,r) => [cos(i*tau/12)*r,y,sin(i*tau/12)*r];
    for (let i = 0; i < 12; i++) {
      const shade = i%2 ? ivory : x < 0 ? red : jade;
      b.quad(shade,p(i,2.24,1.89),p(i+1,2.24,1.89),p(i+1,2.81,0.76),p(i,2.81,0.76));
      b.quad(shade,p(i,2.81,0.76),p(i+1,2.81,0.76),[0,3.08,0],[0,3.08,0]);
    }
  }
  return [[[0,3],[0,16.3]]];
}
