import { beam } from '../architecture.js';
import { courts } from './bahman-plan.js';
import { canopy, sides } from './bahman-kit.js';

// Keep paint with the surface across the terrain grid. Both the paint and
// the court below it are subsequently sliced and draped by groundGroup.
function stripe(b, x, z, w, d) {
  b.floor('lines', x, z, w, d, 0.185);
}
function boundary(b, x, z, a, d, w = 0.115) {
  for (const i of sides) {
    stripe(b, x+i*a, z, w, 2*d);
    stripe(b, x, z+i*d, 2*a, w);
  }
}

export function court(b) {
  const { id, a, b: d } = b.site;
  const k = id === 'fadak' ? 'teal' : 'lapis';
  b.room(8, 'bond', false);
  b.floor(k, 0, 0, 32, 17, 0.16);
  b.floor('timber', 0, 0, 28, 15, 0.169);
  boundary(b, 0, 0, 14, 7.5);
  stripe(b, 0, 0, 0.09, 15);
  b.ring('lines', 0, 0, 0.19, 1.8, 1.8, 0.09);
  for (let j = 0; j < 3; j++) b.box(j%2 ? k : 'ivory', 0, 0.16, -d+0.97-j*0.23, a*2-2, 0.48+j*0.4, 1.23-j*0.33);
  for (const i of sides) {
    b.floor(k, 11*i, 0, 6, 4.9, 0.174);
    boundary(b, 11*i, 0, 3, 2.45);
    b.ring('lines', 8*i, 0, 0.19, 1.8, 1.8, 0.078);
    b.ring('lines', 12.4*i, 0, 0.19, 6.75, 6.75, 0.1, 32, i>0 ? Math.PI/2 : -Math.PI/2, Math.PI);
    b.box(k, i*14.8, 0, 0, 0.52, 2.8, 0.52);
    beam(b, 'steel', [i*14.8,2.4,0], [i*12.98,3.8,0], 0.19);
    b.box('ivory', i*12.98, 3.03, 0, 0.084, 1.27, 1.98);
    b.ring('red', i*12.62, 0, 3.2, 0.32, 0.32, 0.064, 16);
    b.lathe('white', i*12.62, 0, 2.82, [[0.15,0],[0.28,0.38]], 10, 1, 0.2);
    for (let j = 0; j < 3; j++) {
      const x = i*(7.6+j*(a-8)/3);
      b.window(x, 2.6, d+0.08, (a-8)/3-0.8, 4, 4);
      b.pendant(x, 8, 0, 1.1);
    }
  }
  const pt = (x, j) => [x, 8 + 4.8*Math.sin(j*Math.PI/14), d*(j/7-1)];
  for (let j = 0; j < 14; j++) {
    b.quad(j===7 ? 'pane' : 'panel', pt(-a,j), pt(a,j), pt(a,j+1), pt(-a,j+1), 18, 1.4);
    for (let n = -4; n <= 4; n++) {
      const x = a*n/4;
      beam(b, 'iron', pt(x,j), pt(x,j+1), 0.14);
      if (Math.abs(n) === 4) {
        const [u,,z] = pt(x,j), t = pt(x,j+1)[2];
        b.quad(k, pt(x,j), pt(x,j+1), [u,8,t], [u,8,z]);
      }
    }
  }
  b.box(k, 0, 4.31, d, 16, 3.74, 0.54);
  b.sign(0, 6.2, d+0.33, 13.2, 2.74, 0, id === 'fadak' ? '#10524c' : '#173665');
  b.sign(0, 5, -d+0.41, 10.74, 2.36, 0);
  canopy(b, 0, d+1.23, 16.4, 3, 3.97, k);
}

function lights(b, x, z, h) {
  b.rod('steel', [x,0,z], [x,h,z], 0.28, 0.13);
  b.box('ink', x, h-0.46, z, 3.63, 1.98, 0.24);
  for (let i = -2; i <= 2; i++) for (const j of [-0.29,0.52])
    b.box('light', x+i*0.69, h+j, z, 0.56, 0.58, 0.42);
  b.floor('lampPool', x, z, 38, 38, 0.24);
}

function pitch(b, x, a, d) {
  for (let j = 0; j < 16; j++) b.floor(j%2 ? 'lawn' : 'shade', x, d*((j+0.5)/8-1), a*2, d/8, 0.142);
  boundary(b, x, 0, a, d, 0.18);
  stripe(b, x, 0, a*2, 0.16);
  b.ring('lines', x, 0, 0.195, 9.16, 9.16, 0.17, 54);
  for (const i of sides) {
    boundary(b, x, i*(d-8.25), 20.15, 8.25, 0.16);
    boundary(b, x, i*(d-2.75), 9.16, 2.75, 0.16);
    stripe(b, x, i*(d-11), 0.42, 0.42);
    b.ring('lines', x, i*(d-11), 0.196, 9.16, 9.16, 0.16, 22, -i*Math.PI/2-0.92, 1.84);
    for (const j of sides) {
      const u = x+j*3.66;
      lights(b, x+j*(a+2.6), i*(d-4), 18.5);
      b.box('white', u, 0.14, i*d, 0.14, 2.46, 0.14);
      b.box('white', u, 0.14, i*(d+2), 0.08, 2.46, 0.08);
      b.box('white', u, 2.57, i*(d+1), 0.08, 0.08, 2);
      for (let r = 0; r <= 8; r++) b.box('white', u, 0.15+r*0.3, i*(d+1), 0.024, 0.024, 2);
      b.box('white', x+a*j, 0.13, i*d, 0.057, 1.67, 0.057);
      b.wall('lemon', [x+a*j,i*d], [x+(a+0.62)*j,i*d], 1.47, 0.32);
    }
    b.box('white', x, 2.57, i*d, 7.42, 0.14, 0.14);
    for (let r = 0; r <= 8; r++) b.box('white', x, 0.15+r*0.3, i*(d+2), 7.32, 0.024, 0.024);
    for (let r = -12; r <= 12; r++) b.box('white', x+r*0.3, 0.14, i*(d+2), 0.021, 2.47, 0.021);
  }
}

export function stadium(b) {
  const { id, fields } = b.site;
  const blue = id === 'field', x = blue ? 44.8 : -39, z = blue ? -7 : 0;
  const w = blue ? 13.6 : 8, d = blue ? 92 : 82, face = blue ? -1 : 1;
  const k = blue ? 'lapis' : 'cloth';
  if (!blue) {
    b.ring('clay', 0, 0, 0.122, 42, 79, 7.2, 80);
    for (let i = 0; i <= 6; i++) b.ring('lines', 0, 0, 0.149, 42-i*1.2, 79-i*1.2, 0.09, 80);
  }
  for (const args of fields) pitch(b, ...args);
  b.brick(x, 0, z, w, 1.2, d);
  b.box(k, x, 1.2, z, w*0.26, 6.6, d);
  for (const i of blue ? sides : [1]) {
    for (let j = 0; j < 6; j++) {
      const u = x+i*(w*0.5-(j+0.5)*w*0.061);
      b.box('ivory', u, 1.17, z, w*0.062, 0.3+j*0.58, d-0.22);
      for (let r = 0; r < 8; r++)
        b.box((r+j)%5 ? k : 'mint', u, 1.47+j*0.58, z+d*((r+0.5)/8-0.5), 0.47, 0.32, d/8-0.92);
    }
    b.box(k, x+i*(w/2+2.18), 5.88, z, 0.26, 4.36, 29.43);
    b.sign(x+i*(w/2+2.36), 8.04, z, 29, 4.1, 0, blue ? '#123576' : '#64132d', i*Math.PI/2);
  }
  b.box('ivory', x, 8, z, w+3.4, 0.35, d+2.2);
  b.floor('steel', x, z, w+3.4, d+2.2, 7.99);
  for (let j = 0; j <= 10; j++) {
    const v = z+d*(j/10-0.5);
    b.box('steel', x, 7.68, v, w+4, 0.5, 0.16);
    beam(b, 'steel', [x,6,v], [x+face*(w/2+2),8,v], 0.13);
  }
  b.box(k, x+face*0.24, 8.32, z, w+2, blue ? 3.6 : 1.23, d*0.62);
  if (blue) b.window(x, 8.76, z+0.31*d+0.12, w-2, 2.62, 6);
  b.sign(x, 5.41, z+d/2+0.13, Math.min(11,w), 2.3, 0);
  b.ball('ivory', 0, 0.375, 0, 0.22);
}

export function tennis(b) {
  for (const z of courts) {
    b.floor('pine', 0, z, 32, 16, 0.127);
    b.floor('clay', 0, z, 26, 13, 0.152);
    boundary(b, 0, z, 11.88, 5.48, 0.08);
    boundary(b, 0, z, 6.4, 4.11, 0.08);
    stripe(b, 0, z, 12.8, 0.07);
    for (const i of sides) {
      stripe(b, 0, z+i*4.11, 23.75, 0.078);
      b.box('iron', 0, 0.15, z+i*6.3, 0.08, 1.08, 0.08);
      lights(b, 15*i, z-7.4, 7);
    }
    for (let j = -35; j <= 35; j++) b.box('ink', 0, 0.2, z+j*0.18, 0.023, 0.95, 0.023);
    for (let j = 0; j < 6; j++) b.box('ink', 0, 0.22+j*0.16, z, 0.027, 0.024, 12.6);
    b.box('white', 0, 1.13, z, 0.079, 0.066, 12.6);
  }
  b.box('pine', 0, 0, -8.67, 12, 3.31, 0.15);
  b.sign(0, 1.87, -8.55, 11.5, 2.42);
  b.animate(0, 0.32, 0, m => m.ball('lemon',0,0,0,0.11), (m,t) => {
    const u = t*0.52%2, f = u>1 ? 2-u : u;
    m.position.set(21*f-10.5, 9.6*f*(1-f), 1.3*Math.sin(6*t));
  });
}

export function zur(b) {
  b.room(6.7);
  b.brick(0, 3.81, 7.89, 6, 3.62, 0.72, 'faience');
  b.sign(0, 5.23, 8.29, 5.68, 1.37, 0, '#173665');
  b.lathe('bond', 0, 0, 6.9, [[6.2,0],[5.75,1.56],[4.15,3.54],[2.1,4.6],[0.84,4.8]], 24);
  b.disc('goldLight', 0, 0, 11.6, 0.95, 0.95, 0.52, 16);
  b.disc('teal', 0, 0, 12.1, 1.22, 1.22, 0.18, 16);
  b.disc('timber', 0, 0, 0.153, 4.31, 4.31, 0.04, 8);
  b.ring('ivory', 0, 0, 0.21, 4.21, 4.21, 0.16, 8);
  b.ring('cloth', 0, 0, 0.21, 3.84, 3.84, 0.36, 8);
  for (const i of sides) {
    b.window(i*4.68, 1.16, 8, 2.85, 3.9);
    b.box('timber',i*5.56,0,0,1.04,0.63,10.4);
    for (let j = -5; j <= 5; j++) {
      const z = j*0.91;
      b.lathe(j%2 ? 'bronze' : 'copper', i*5.56, z, 0.65,
        [[0.24,0],[0.3,0.15],[0.17,0.87],[0.072,1.08],[0.064,1.36],[0.14,1.4],[0,1.44]], 8);
      b.disc('teal',i*5.56,z,1.07,0.26,0.26,0.09,8);
    }
    b.pendant(3.9*i,6.7,1,2.4);
  }
  b.box('iron', 0, 4.72, 0, 0.078, 2, 0.078);
  b.lathe('bronze', 0, 0, 4.1, [[0.64,0],[0.38,0.29],[0.33,0.66],[0,0.78]],16);
  b.sign(0,3,-7.46,6,1.52,['Pahlavani','ورزش پهلوانی']);
}

export function lido(b) {
  b.floor('porcelain',0,0,15.2,26,0.15,2);
  b.box('lapis',0,0.14,0,9.3,0.16,19.3);
  b.floor('poolTile',0,0,8.94,19,0.322,2.5);
  for (let i = -1; i <= 1; i++) {
    b.floor('lapis',2.94*i,0,0.16,17,0.36);
    b.box('white',2.94*i,0.25,-9,0.81,0.46,0.81);
  }
  for (const i of sides) {
    for (let j = -9; j <= 9; j++) b.box(j%2 ? 'red' : 'ivory',i*1.47,0.32,j,0.12,0.11,0.97);
    b.box('teal',i*6,0,-12,0.37,4.24,0.37);
    b.lamp(i*6,9,4.33);
  }
  b.awning(0,4.22,-12,13,3.3,'lapis');
  b.sign(0,3.14,-8.65,8.5,1.96,0,'#1b436b');
}
