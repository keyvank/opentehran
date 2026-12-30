import { beam } from '../architecture.js';
import { tau } from '../plaza.js';
import { restaurants, stalls } from './darakeh-plan.js';
import { cedar, wood, iron, teal, ivory, brass, ruby, blue, glow, planter, strand } from './darakeh-kit.js';

const { sin, cos, abs, ceil, min } = Math;
const white = 0xf6ede1, ochre = 0xd8903b;

function samovar(q, x, y, z) {
  q.lathe(brass, x, z, y, [[0.21,0],[0.2,0.09],[0.115,0.14],[0.115,0.2],
    [0.28,0.3],[0.32,0.53],[0.29,0.72],[0.18,0.79],[0.25,0.84],[0.14,0.87]], 12);
  for (const s of [-1, 1]) {
    for (const h of [0.41, 0.6]) q.rod(brass, [x+s*0.26,y+h,z], [x+s*0.42,y+h,z], 0.032);
    q.box(iron, x+s*0.42, y+0.38, z, 0.06, 0.25, 0.058);
  }
  q.rod(brass, [x,y+0.38,z+0.22], [x,y+0.38,z+0.49], 0.032);
  q.box(brass, x, y+0.29, z+0.46, 0.055, 0.21, 0.065);
  q.rod(iron, [x-0.085,y+0.5,z+0.46], [x+0.085,y+0.5,z+0.46], 0.024);
  q.lathe(ivory, x, z, y+0.86, [[0.1,0],[0.175,0.09],[0.135,0.19],[0.115,0.23],[0,0.27]], 10);
  q.lathe(ruby, x, z, y+0.86, [[0.168,0.065],[0.184,0.094],[0.155,0.15]], 10);
  q.rod(ivory, [x-0.12,y+0.94,z], [x-0.32,y+1.12,z], 0.06, 0.027);
  q.rod(ivory, [x+0.12,y+0.94,z], [x+0.25,y+1.045,z], 0.023);
  q.rod(ivory, [x+0.25,y+1.045,z], [x+0.12,y+1.08,z], 0.023);
  q.box(brass, x, y+1.114, z, 0.067, 0.065, 0.067);
}

function tray(q, x, y, z) {
  q.lathe(0xd0c3a9, x, z, y, [[0.33,0],[0.36,0.043],[0,0.042]], 12, 0.77);
  for (const s of [-1, 1]) {
    q.lathe(white, x+s*0.165, z, y+0.04, [[0.096,0],[0,0.016]], 8);
    q.lathe(0xa43918, x+s*0.165, z, y+0.055, [[0.05,0],[0.036,0.06],[0.056,0.12],[0,0.12]], 7);
    q.lathe(ivory, x+s*0.165, z, y+0.175, [[0.057,0],[0.057,0.01]], 7);
  }
  q.lathe(teal, x, z-0.119, y+0.04, [[0.047,0],[0.081,0.064]], 7);
  q.box(white, x, y+0.083, z-0.119, 0.086, 0.047, 0.084);
}

// Each platform is level even on the sloping bank. Four legs are cut
// separately; only the narrow aprons of the rugs turn down over the frame.
function takht(q, x, z, i) {
  const y = q.base(x, z) + 0.62, fabric = i % 2 ? 0xf1c488 : 0x8e2533;
  for (const s of [-1, 1]) {
    for (const t of [-1, 1]) {
      const u = x + s * 1.42, v = z + t * 1.14, h = q.base(u, v);
      q.box(wood, u, h - 0.11, v, 0.117, y - h + 0.68, 0.117);
      q.bulb(u, y + 0.59, v, 0.077, 0xe9aa56);
    }
    q.box(teal, x + s * 1.42, y + 0.44, z, 0.093, 0.082, 2.26);
    for (let j = 0; j < 5; j++) {
      const u = x + s * 1.42, v = z - 1.1 + 0.44 * j;
      beam(q, brass, [u,y+0.04,v], [u,y+0.44,v+0.22], 0.035);
      beam(q, brass, [u,y+0.44,v+0.22], [u,y+0.04,v+0.44], 0.035);
    }
    q.box(fabric, x + s * 1.2, y + 0.03, z, 0.34, 0.32, 1.76);
    q.floor('rug', x + s * 1.2, z, 0.36, 1.78, y + 0.356);
  }
  q.box(wood, x, y-0.17, z, 3, 0.17, 2.39);
  q.floor('rug', x, z, 2.95, 2.34, y + 0.019);
  q.wall('rug', [x-1.42,z+1.204], [x+1.42,z+1.204], y-0.125, 0.135, 1, 0.1);
  for (let j = -11; j <= 11; j++)
    q.wall(ivory, [x+j*0.121-0.021,z+1.208], [x+j*0.121+0.024,z+1.208], y-0.184, 0.069);
  q.box(teal, x, y+0.46, z-1.12, 2.86, 0.085, 0.091);
  for (const s of [-1, 0, 1]) {
    const u = x + s * 0.78;
    q.box(s ? fabric : ivory, u, y+0.03, z-0.95, 0.74, 0.46, 0.31);
    q.wall('rug', [u-0.35,z-0.781], [u+0.35,z-0.781], y+0.085, 0.355);
  }
  q.floor('shadow', x, z, 4.65, 3.9, 0.189);
  if (i % 3 !== 2) tray(q, x, y + 0.02, z + 0.27);
}

function striped(q, left, right, y, z, d, ink) {
  const n = ceil((right - left) / 0.49);
  for (let i = 0; i < n; i++) {
    const a = left + i * (right - left) / n, b = a + (right - left) / n;
    const dye = i % 2 ? ivory : ink, v = z + d;
    q.quad(dye, [a,y,z], [b,y,z], [b,y-0.52,v], [a,y-0.52,v]);
    q.wall(dye, [a,v], [b,v], y-0.7, 0.18);
    q.quad(dye, [a,y-0.7,v], [b,y-0.7,v], [b-0.12,y-0.79,v], [a+0.12,y-0.79,v]);
  }
  for (const u of [left, right]) beam(q, iron, [u,y-1.63,z], [u,y-0.5,z+d], 0.092);
}

function produce(q, type, w, y) {
  const colors = type === 'nuts' ? [0xde9853,0xba7b44,0xf5c384,0x966434]
    : [0x901738,0xc21b36,0x561324,0xb94019,0x871328,0x692331];
  for (let j = 0; j < 6; j++) {
    const x = (j - 2.5) * w / 6, dye = colors[j % colors.length];
    q.lathe(0xc7c8bd, x, 0.52, y, [[0.17,0],[0.26,0.11],[0.285,0.135]], 10);
    q.lathe(dye, x, 0.52, y + 0.13, [[0.268,0],[0.175,0.077],[0,0.148]], 10);
    for (let i = 0; i < 10; i++) {
      const r = i * 0.023;
      q.lathe(i % 3 ? dye : colors[(j+1) % colors.length], x + r * cos(i * 2.4), 0.52 + r * sin(i * 2.4),
        y + 0.249 - r * 0.52, [[0.05,0],[0.04,0.054],[0,0.071]], 4);
    }
    q.box(white, x, y+0.12, 0.258, 0.054, 0.33, 0.04);
    q.box(ruby, x, y+0.35, 0.27, 0.32, 0.152, 0.044);
    for (let k = 0; k < 2; k++) q.box(ivory, x, y+0.395+k*0.045, 0.296, 0.17+0.065*k, 0.017, 0.012);
    // Sheets of dried fruit and strings of hanging packets behind the bowls.
    for (let i = 0; i < 4; i++) {
      q.box(colors[(j+i) % colors.length], x, y+0.024+i*0.046, 0.112, w/7, 0.039, 0.202);
      q.box([blue,ochre,0xe95226,teal][(j+i)%4], x, y+0.61+i*0.274, 0.123, 0.232, 0.254, 0.12);
      q.box(white, x, y+0.68+i*0.274, 0.191, 0.163, 0.067, 0.02);
    }
  }
}

function kebab(q, w, y) {
  q.box(iron, 0, y, 0.46, w, 0.15, 0.75);
  q.box(glow(0xf66127), 0, y+0.15, 0.46, w-0.09, 0.02, 0.63);
  for (let i = 0; i < w / 0.17; i++) {
    const x = -w/2 + 0.11 + 0.17*i;
    q.box(0xd9dad1, x, y+0.21, 0.56, 0.039, 0.034, 0.97);
    q.box(wood, x, y+0.2, 1.01, 0.076, 0.046, 0.27);
    if (i % 4) {
      for (let j = 0; j < 5; j++)
        q.box(j % 2 ? 0x97411c : 0xb86128, x, y+0.19, 0.225+0.1*j, 0.133, 0.09, 0.104);
    } else for (let j = 0; j < 3; j++)
      q.lathe(0xd3381b, x, 0.25+j*0.16, y+0.19, [[0,-0.01],[0.083,0.06],[0,0.13]], 5);
  }
  q.box(0x606465, 0, y+1.32, 0.5, w+0.21, 0.15, 1.13);
  q.quad(0x938f86, [-w/2,y+1.47,1.05], [w/2,y+1.47,1.05],
    [w/3,y+1.84,0.45], [-w/3,y+1.84,0.45]);
  q.box(glow(0xffc767), 0, y+1.295, 0.94, w-0.09, 0.04, 0.065);
}

function booth(b, f) {
  const q = b.local(f), { type, w, d } = f, y = 0.96 + q.base(0, 0.52);
  const high = type === 'bread' || type === 'grill' ? 3.84 : 3.34;
  q.box('stone', 0, -0.84, -d/2, w, high+0.84, d);
  q.box(iron, 0, y, 0.019, w - 0.4, high-y-0.16, 0.04);
  q.box(wood, 0, -0.74, 0.41, w - 0.22, y+0.7, 0.82);
  q.box(type === 'sour' ? 0xe1b22c : cedar, 0, y-0.14, 0.44, w - 0.09, 0.14, 0.89);
  q.box(cedar, 0, high, -d/2, w+0.3, 0.19, d+0.45);
  for (const s of [-1, 1]) q.box(wood, s*(w/2-0.14), -0.4, 0.13, 0.23, high+0.49, 0.27);
  striped(q, -w/2, w/2, high, 0.1, 1.23, type === 'nuts' || type === 'bread' ? ochre : ruby);
  q.sign(type, 0, high-0.03, 1.36, min(4.5, w*0.79));
  if (type === 'sour' || type === 'nuts') produce(q, type, w-0.55, y);
  if (type === 'grill') {
    kebab(q, 4.95, y);
    for (const s of [-1, 1]) {
      q.box(0x9ca49a, s*4.44, y, 0.37, 2.78, 1.68, 0.61);
      q.wall(0x243b3c, [s*4.44-1.3,0.686], [s*4.44+1.3,0.686], y+0.1, 1.41);
      for (let i = 0; i < 3; i++)
        q.box(glow(0xe5ca84), s*4.44, y+0.24+i*0.44, 0.719, 2.55, 0.038, 0.05);
    }
  }
  if (type === 'bread') for (let i = -4; i <= 4; i++) {
    q.lathe(0xe1ad5f, i, 0.5, y+0.01, [[0.4,0],[0.4,0.133],[0,0.17]], 8, 0.56);
    q.wall(0xbd7c3c, [i-0.26,0.12], [i+0.26,0.12], y+0.58, 0.81);
  }
  if (type === 'tea') {
    samovar(q, 0, y, 0.44);
    for (const u of [-2,-1,1,2]) tray(q, u, y, 0.43);
  }
  q.floor('flags', 0, 1, w, 2.2, 0.119, 3);
  q.floor('lampPool', 0, 1, w+1, 4, 0.198);
}

function window(q, x, y, z, width, ink) {
  const w = width/2;
  q.wall(0x254344, [x-w,z], [x+w,z], y, 2.33);
  q.wall(glow(0xd8964a), [x-w+0.08,z+0.01], [x+w-0.08,z+0.01], y+0.13, 1.95);
  for (const i of [-1,0,1]) {
    q.box(ink, x+i*w, y, z+0.072, 0.093, 2.34, 0.12);
    q.box(ink, x, y+(i+1)*1.13, z+0.058, width, 0.089, 0.093);
  }
  for (const s of [-1,1]) {
    const a = x + s*w/2;
    for (const k of [-1,1]) beam(q, brass, [a+k*w*0.46,y+1.39,z+0.13], [a,y+2.18,z+0.13], 0.052);
    q.box(ink, a, y+0.12, z+0.12, 0.041, 1.29, 0.042);
  }
  q.box(wood, x, y, z+0.08, width+0.24, 0.122, 0.27);
}

function counter(q, grill) {
  q.box(iron, 0, 0.31, 0.08, 3.87, 2.64, 0.09);
  q.box(cedar, 0, -0.32, 0.43, 3.6, 1.24, 0.97);
  q.box(brass, 0, 0.87, 0.5, 3.72, 0.086, 0.98);
  for (const s of [-1,1]) {
    q.box(wood, 1.89*s, -0.31, 0.15, 0.16, 3.36, 0.23);
    q.bulb(s*1.6, 2.47, 0.41, 0.137);
  }
  if (grill) kebab(q, 2.27, 0.96);
  else {
    for (const s of [-1,1]) tray(q, 1.1*s, 0.96, 0.55);
    samovar(q, 0, 0.96, 0.54);
    for (const h of [1.32, 1.89, 2.45]) {
      q.box(cedar, 0, h, 0.19, 3.48, 0.073, 0.19);
      for (let i = 0; i < 11; i++) {
        const x = 0.28 * (i-5);
        q.box([0x923422,ivory,0x95862f][i%3], x, h+0.074, 0.193, 0.162, 0.29, 0.15);
        q.box(brass, x, h+0.36, 0.193, 0.181, 0.053, 0.19);
      }
    }
  }
}

function ridge(q, h, w, front, back, color) {
  const mid = (front + back)/2, rise = (front-back)*0.209;
  for (const z of [front, back]) {
    q.quad(color, [-w,h,z], [w,h,z], [w,h+rise,mid], [-w,h+rise,mid], w/2, rise);
    q.box(wood, 0, h-0.21, z, w*2, 0.23, 0.15);
    for (let i = -w; i <= w; i += 0.67)
      beam(q, color === teal ? 0x337262 : 0xc16242, [i,h+0.019,z], [i,h+rise+0.019,mid], 0.057);
  }
  for (const x of [-w+0.5,w-0.5]) {
    q.quad(cedar, [x,h,front], [x,h,back], [x,h+rise,mid], [x,h+rise,mid]);
    for (const z of [front,back]) beam(q, wood, [x,h,z], [x,h+rise,mid], 0.11, 0.18);
  }
}

// Project the upper gallery over the lower dining platforms. The second
// row of timbers carries the broad roof out past the flower boxes.
function gallery(q, w, d) {
  q.box(wood, 0, 3.53, 1.96, w+0.3, 0.29, 4.24);
  q.floor(0xc78a51, 0, 1.99, w, 4.2, 3.52);
  for (let i = -3; i <= 3; i++) {
    const x = i * 2.85;
    q.box(wood, x, 3.82, 3.86, 0.22, 3.81, 0.22);
    for (const s of [-1,1])
      beam(q, cedar, [x,6.24,3.85], [x+s*1.07,7.34,3.85], 0.135, 0.161);
    for (const h of [3.71, 5.3, 6.51]) q.box(brass, x, h, 3.86, 0.24, 0.093, 0.24);
    window(q, x, 4.17, 0.11, 2.24, wood);
    if (i === 3) break;
    const a = x + 1.425;
    q.box(cedar, a, 4.87, 3.93, 2.8, 0.113, 0.13);
    for (const s of [-1,1]) beam(q, teal, [x+0.11,4.32+s*0.49,3.93],
      [x+2.74,4.32-s*0.49,3.93], 0.131);
    if (abs(a) > 2) {
      planter(q, a, 4.98, 3.93, 2.52, i+3);
      striped(q, x, x+2.85, 7.37, 3.87, 1.51, 0xbf462c);
    }
    q.bulb(a, 6.53, 2.1, 0.207);
    q.box(iron, a, 6.72, 2.1, 0.046, 0.92, 0.046);
  }
  ridge(q, 7.62, w/2+0.78, 4.6, -d-0.41, 0x974633);
  q.sign('alborz', 0, 5.82, 4.11, 5.36);
  strand(q, [-8.51,3.62,4.23], [8.52,3.62,4.23], 23, 0.57);
}

function melonPool(q) {
  const x = -1, z = 6.9, y = q.base(x, z);
  q.lathe('stone', x, z, y, [[1.48,-0.3],[1.49,0.52],[1.57,0.59],[1.54,0.69],[1.06,0.69],[1.06,0.46]], 28);
  q.lathe(0x368a8d, x, z, y, [[1.08,0.48],[0,0.49]], 24);
  for (let i = 0; i < 13; i++) {
    const a = i * tau / 13, u = x + 1.32*cos(a), v = z + 1.32*sin(a);
    const r = 0.183 + 0.041 * sin(i * 8);
    for (let j = 0; j < 10; j++) {
      const p = (t, h, w) => [u+w*r*cos(t*tau/10+a), y+0.69+h*r, v+w*r*sin(t*tau/10+a)];
      const col = j % 2 ? 0x264f2e : 0x62883b;
      q.quad(col, p(j,0,0.41), p(j+1,0,0.41), p(j+1,0.77,1), p(j,0.77,1));
      q.quad(col, p(j,0.77,1), p(j+1,0.77,1), p(j+1,1.79,0.34), p(j,1.79,0.34));
      q.quad(col, p(j,1.79,0.34), p(j+1,1.79,0.34), p(j,1.9,0), p(j,1.9,0));
    }
  }
  for (let j = 0; j < 6; j++) {
    const p = t => [x+0.68*t*cos(tau*j/6),y+0.49+t*(1-t)*4.56,z+0.68*t*sin(tau*j/6)];
    for (let i = 0; i < 8; i++) q.rod('foam', p(i/8), p((i+1)/8), 0.025, 0.021, 4);
  }
}

function court(b, f) {
  const { id, w, d, seats } = f, q = b.local(f);
  const high = id === 'alborz' ? 7.6 : 4.45, deep = id === 'behesht' ? 6.9 : 10.4;
  const ink = id === 'jooybar' ? blue : teal;
  q.floor('flags', 0, deep/2, w+0.31, deep+0.1, 0.122, 3.7);
  q.box('stone', 0, -1.57, -d/2, w, high+1.57, d);
  for (const s of [-1,1]) {
    const x = s*(w/2-0.16);
    for (const z of [-d+0.15, 0]) q.box(cedar, x, -1.2, z, 0.34, high+1.2, 0.34);
    const count = w > 15 ? 3 : 2;
    const pitch = (w/2 - 2.17)/count;
    for (let i = 0; i < count; i++) {
      const a = s*(2.08+(i+0.5)*pitch);
      window(q, a, 0.59 + q.base(a, 0), 0.035, pitch-0.26, ink);
    }
    q.floor('lampPool', x*0.61, 3.8, w*0.66, 10.4, 0.195);
  }
  counter(q, id === 'alborz');
  for (const [x, z] of f.columns) {
    const y = q.base(x, z), top = id === 'behesht' ? 3.07 : 3.61;
    q.box(wood, x, y-0.1, z, 0.18, top-y+0.1, 0.18);
    for (const h of [y+1.4, top-0.98]) q.box(brass, x, h, z, 0.2, 0.103, 0.2);
    if (id === 'alborz') for (const s of [-1,1])
      beam(q, cedar, [x,2.52,z], [x+s*1.06,3.53,z], 0.13, 0.15);
  }
  if (id === 'alborz') gallery(q, w, d);
  else if (id === 'behesht') {
    // Slender painted steel hoops over the café veranda and a red valance.
    ridge(q, high, w/2+0.31, 0.29, -d-0.23, 0x943236);
    for (const s of [-1,1]) {
      const x = s*4.1;
      const arc = (u, a) => [u, 3.14 + 1.32*sin(a), 5.63*cos(a)];
      for (let i = 0; i < 12; i++) {
        const a = i*tau/48, c = (i+1)*tau/48;
        q.quad(i % 3 ? ruby : 0xe07d58, arc(x-1.96,a), arc(x+1.96,a), arc(x+1.96,c), arc(x-1.96,c));
        for (const j of [-1, 1]) q.rod(brass, arc(x+1.96*j,a), arc(x+1.96*j,c), 0.047, 0.047, 4);
      }
      q.box(wood, x, 3.02, 5.62, 3.92, 0.16, 0.16);
      q.bulb(x, 2.92, 5.49, 0.18);
    }
    q.sign(id, 0, 3.53, 0.23, 4.03);
    for (const s of [-1,1]) planter(q, s*4.1, 0.33+q.base(s*4.1, 5.47), 5.47, 2.91);
    strand(q, [-5.8,3.29,5.63], [5.8,3.29,5.63], 14, 0.48);
  } else {
    const garden = id === 'chenaran';
    ridge(q, high, w/2+0.41, 2.15, -d-0.36, garden ? teal : 0xa4422e);
    q.sign(id, 0, 3.82, 2.25, 5.21);
    if (garden) melonPool(q);
    for (const s of [-1,1]) {
      if (garden) {
        // Raised independently to clear the steep cross-fall of the court.
        const x = s*5.5, h = q.base(x, 8.6);
        striped(q, x-2.07, x+2.07, h+3.89, 1.9, 7.1, s > 0 ? ruby : ochre);
        for (const a of [-1,1]) {
          const u = x+a*1.48, y = q.base(u, 8.53);
          q.box(ink, u, y, 8.53, 0.11, 3.48+h-y, 0.11);
          q.box(ink, u, q.base(u, 1.94), 1.94, 0.11, 3.91+h-q.base(u, 1.94), 0.11);
          q.bulb(u, h+3.25, 8.73, 0.14);
        }
        q.box(ink, x, h+3.34, 8.54, 4.13, 0.12, 0.1);
        strand(q, [x-1.47,h+3.36,8.52], [x+1.47,h+3.36,8.52], 6, 0.28);
      } else {
        for (let i = 0; i < 9; i++) {
          const x = s*(i+0.5)*0.957;
          q.box(cedar, x, 3.72, 3.41, 0.16, 0.23, 3.37);
          planter(q, x, 3.96, 4.76, 0.84, i);
        }
      }
    }
    if (!garden) {
      q.box(wood, 0, 3.51, 4.31, 17.68, 0.22, 0.21);
      strand(q, [-8.14,3.56,4.49], [8.14,3.56,4.49], 19, 0.42);
    }
  }
  for (const [i, [x,z]] of seats.entries()) takht(q, x, z, i);
}

export function dining(b, reach) {
  for (const f of stalls) if (f.reach === reach) booth(b, f);
  for (const f of restaurants) if (f.reach === reach) court(b, f);
}
