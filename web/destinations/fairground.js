import { beam, arch } from '../architecture.js';
import { tau } from '../plaza.js';
import { frames } from './fairground-plan.js';
import { workshop, sides } from './fairground-kit.js';
import { hotels } from './fairground-hotels.js';
import { pavilions } from './fairground-halls.js';

const midnight = '#103953', copper = '#ac6843';

function gate(stand, west) {
  const f = west ? frames.west : frames.south;
  const b = stand(f), p = stand(f, 'pave'), span = west ? 9.9 : 15;
  const roof = stand(f, 'level');
  for (const s of sides) {
    const x = s*(west ? 8 : 12.35), d = west ? 5 : 6.85;
    b.box('ivory', x, 0, 0, 3.86, 5.86, d);
    b.box('glass', x, 1.28, 0, 3.98, 1.49, d+0.19);
    b.box('teal', x, 2.8, 0, 4.12, 0.26, d+0.4);
    b.box(copper, x+s*1.9, 0, 0, 0.39, 8.67, d+0.09);
    b.box('light', x-s*1.96, 0.2, 0, 0.11, 5.63, d+0.18);
    b.sign(x, 3.88, d/2+0.16, 3.31, 0.94, s < 0 ? 'اطلاعات' : 'بلیت',
      s < 0 ? 'INFORMATION' : 'TICKETS');
    b.flagpole(x, d/2+0.62, 11.31, 2.56);
    p.floor('lampPool', x-s*1.95, 4.5, 9.5, 13, 0.135);
    // The folded canopy fans up and out beyond the ticket windows.
    for (let j = 0; j < 5; j++) {
      const tip = (i, z) => [s*(span+1.48)*i/5, 6.67+i*i*0.112+(i%2)*0.71+z*0.16, z*(4.32+i*0.31)];
      roof.quad(j % 2 ? 'ivory' : 'steel', tip(j,-1), tip(j+1,-1), tip(j+1,1), tip(j,1));
      beam(roof, midnight, tip(j,1), tip(j+1,1), 0.22, 0.56);
      beam(roof, 'bronze', tip(j+1,-1), tip(j+1,1), 0.28, 0.39);
      const low = i => { const [x,y,z] = tip(i,1); return [x,y-0.31,z]; };
      beam(roof, 'ice', low(j), low(j+1), 0.11, 0.1);
    }
  }
  if (!west) {
    b.box(midnight, 0, 0, 0, 2.85, 5.98, 7.18);
    b.sign(0, 2.55, 3.63, 2.58, 1, 'ورودی جنوبی', 'SOUTH GATE');
    b.box('light', 0, 3.24, 3.62, 2.59, 0.11, 0.1);
    p.floor('pavers', 0, -13.49, 5.67, 19.8, 0.116, 3.2);
    // Keep an approach lane either side of the central island.
    for (const s of sides) {
      p.floor('pavers', s*10.54, 9, 3.39, 9.9, 0.122, 3);
      for (let i = 0; i < 3; i++)
        b.tree(s*(12.67+i*0.48), 6.65+i*4.86, 5.3+i, 'cypress', 0.15);
    }
  } else {
    p.floor('pavers', -4.25, -12, 2.61, 20, 0.115, 3.8);
    for (let i = 0; i < 4; i++) {
      b.tree(-6, -8-i*5.45, 6.3+i%2, 'cypress', 0.08);
      b.lamp(5.1, -8-i*5.45);
    }
  }
  roof.slab(midnight, 0, 5.79, 0, span*2, 0.61, 9.7);
  for (const s of sides)
    roof.sign(0, 6.28, s*4.92, west ? 12.74 : 19.32, 2.57,
      west ? 'نمایشگاه بین‌المللی تهران' : 'محل دائمی نمایشگاه‌های بین‌المللی تهران',
      west ? 'TEHRAN FAIR  •  WEST GATE' : 'TEHRAN INTERNATIONAL PERMANENT FAIRGROUND',
      midnight, s < 0 ? Math.PI : 0);
}

// Banners belong to the exhibition, rather than random flags painted onto
// nearby roads. Leave openings at the radial paths to the lake.
function pennant(b, x, z, j, h = 7) {
  b.rod('steel', [x,0.12,z], [x,h,z], 0.083, 0.054, 6);
  b.box('goldLight', x, h-0.04, z, 0.15, 0.21, 0.15);
  const ink = ['teal', 'cherry', 'enamelBlue', 'orange'][j%4];
  for (let k = 0; k < 4; k++) {
    const pt = (i, t) => [x+i*0.44, h-0.18-2.36*t-0.08*i, z+0.135*Math.sin(i*1.6)];
    for (const [a, u, key] of [[0,0.76,ink],[0.76,0.88,'white'],[0.88,1,ink]])
      b.quad(key, pt(k,a), pt(k+1,a), pt(k+1,u), pt(k,u));
  }
}

function fountain(moving, frame, y, radius, count, h, level = false) {
  moving(frame, 0, y, 0, b => {
    for (let j = 0; j < count; j++) {
      const t = tau*j/count, high = (j%2 ? 1 : 0.72)*h;
      const at = k => {
        const q = k/8, r = radius*(0.9-0.54*q);
        return [r*Math.cos(t), 4*q*(1-q)*high, r*Math.sin(t)];
      };
      for (let i = 0; i < 8; i++) b.rod('spray', at(i), at(i+1), radius*0.005+0.019, radius*0.006+0.023, 4);
    }
  }, (m,t) => { m.scale.y = 0.88 + 0.16*Math.sin(t*1.72) + 0.09*Math.sin(t*0.61); }, level);
}

function garden(stand, moving, melal) {
  const f = melal ? frames.melal : frames.tehran, b = stand(f), p = stand(f, 'pave');
  const R = melal ? 28 : 21, a = melal ? 7.4 : 6.75;
  p.disc('grass', 0, 0, 0.043, R, R, 0.032, 48);
  p.ring('pavers', 0, 0, 0.107, R-1, R-1, 3.2);
  p.ring('porcelain', 0, 0, 0.134, a+4.1, a+4.1, 4.3);
  p.floor('walk', 0, 0, R*2, 4.65, 0.117, 4);
  p.floor('walk', 0, 0, 4.65, R*2, 0.128, 4);
  b.disc('porcelain', 0, 0, 0.12, a, a, 0.39);
  b.disc('poolTile', 0, 0, 0.51, a-0.28, a-0.28, 0.07);
  b.ring('goldLight', 0, 0, 0.596, a-0.3, a-0.3, 0.1);
  fountain(moving, f, 0.59, a-0.54, 12, 2.26);
  b.lathe('teal', 0, 0, 0.45, [[1.94,0], [1.32,0.69], [0.83,1.58], [0.3,4.1]], 16);
  for (let i = 0; i < 12; i++) {
    const t = (i+0.5)*tau/12;
    const pt = (u, y, r) => [r*Math.cos(t+u), y, r*Math.sin(t+u)];
    // Fluted copper tulip, twisting open above the pool.
    b.quad(i%2 ? 'bronze' : 'ivory', pt(0,1.1,1), pt(-0.2,3.8,1.96),
      pt(0.39,melal ? 8.72 : 6.33,3.44), pt(0.33,4.6,2.01));
    b.rod('goldLight', pt(0.33,4.6,2.01), pt(0.39,melal ? 8.72 : 6.33,3.44), 0.048, 0.032);
    const x = Math.cos(t), z = Math.sin(t);
    if (i%3 === 1) {
      b.bench(x*(a+3.45), z*(a+3.45), t+Math.PI/2);
      b.lamp(x*(R-4), z*(R-4));
      b.flowerBed(x*(R-7), z*(R-7), 2.2, 1.75, i%2 ? 'rose' : 'honey');
    } else {
      b.tree(x*(R-6.1), z*(R-6.1), i%2 ? 7.3 : 6.4, 'cypress', 0.11);
      if (melal) pennant(b, x*(R-1.42), z*(R-1.42), i);
    }
  }
}

function mosque(stand) {
  const f = frames.mosque, b = stand(f, 'level'), a = stand(f), p = stand(f, 'pave');
  p.floor('pavers', 0, 11, 42, 4.5, 0.125, 3);
  p.floor('kilim', 0, 0, 40, 18.5, 0.174, 4.5);
  p.floor('walk', 9, 23, 5.8, 23, 0.14, 3);
  p.floor('walk', 4.4, 16, 9.5, 4.45, 0.157, 3);
  p.floor('porcelain', 0, 13, 6, 8, 0.177, 2);
  b.box(midnight, 0, 0, -9.19, 40.55, 7.49, 0.4);
  b.wall('faience', [-5.45,-8.92], [5.45,-8.92], 0, 7.31, 5, 4);
  arch(b, 'goldLight', 0, 2.66, -8.78, 2.26, 2.72, 0.24, 1.63);
  for (const s of sides) {
    b.box('#412e2b', s*20, 0, 0, 0.56, 7.62, 18.7);
    b.box('#594037', s*11.83, 0, 9.16, 16.91, 6.98, 0.52);
    b.wall('faience', [s*3.47,9.45], [s*20,9.45], 3.73, 1.07, 12, 1);
    for (let j = 0; j < 5; j++) {
      b.box('bronze', s*(3.52+j*3.93), 0, 9.53, 0.16, 6.67, 0.16);
      b.box('goldLight', s*(3.75+j*3.93), 2.16, 9.55, 0.11, 1.47, 0.1);
    }
  }
  b.slab('#432d28', 0, 6.66, 0, 41.63, 1.12, 19.74);
  b.sign(0, 5.72, 9.84, 8, 1.78, 'مسجد حضرت ابراهیم', 'HAZRAT IBRAHIM MOSQUE', '#294a46');
  // The actual roof is a stepped pyramid, paired with a single square
  // minaret. Gradually shorten the ranks of ceramic teeth up to the apex.
  for (let i = 0; i < 10; i++) {
    const w = 17.7-i*1.73, y = 7.78+i*1.04;
    b.box('ivory', 0, y, 0, w, 1.07, w);
    for (const s of sides) for (let j = 0; j < 10-i; j++)
      b.box('white', w*((j+0.5)/(10-i)-0.5), y, s*w/2, 0.9, 1.24, 0.57);
  }
  const x = -16, z = 12;
  for (let j = 0; j < 4; j++) {
    const w = 4.66 - j*0.61;
    b.box('ivory', x, 5*j, z, w, 5.04, w);
    b.box(copper, x, 5*j+4.56, z, w+0.18, 0.46, w+0.18);
  }
  b.box(midnight, x, 20, z, 2.24, 6.2, 2.24);
  for (const s of sides) for (const t of sides) {
    b.box('ivory', x+s*1.14, 20, z+t*1.14, 0.3, 6.55, 0.3);
    b.box('light', x+s*1.24, 20, z+t*0.81, 0.12, 6.55, 0.12);
  }
  b.slab('ivory', x, 26.1, z, 4.34, 0.86, 4.34);
  b.box('faience', x, 26.91, z, 2.35, 1.8, 2.35);
  b.slab('ivory', x, 28.7, z, 3.52, 0.57, 3.52);
  b.lathe('ivory', x, z, 29.27, [[1.54,0], [1.35,0.79], [0,1.52]], 12);
  b.rod('goldLight', [x,30.5,z], [x,32.13,z], 0.12, 0.071);
  a.box('porcelain', -1, 0.055, 30, 8.68, 0.33, 16.95);
  a.floor('poolTile', -1, 30, 8.03, 16.3, 0.41, 2);
  for (const s of sides) {
    a.tree(-1+s*5.6, 21, 7, 'cypress', 0.11);
    a.flowerBed(-1+s*5.5, 27, 0.84, 3.3, 'rose');
    a.lamp(-1+s*5.62, 34);
  }
}

function expo(stand, moving) {
  const f = frames.expo, b = stand(f, 'level'), a = stand(f), p = stand(f, 'pave');
  p.disc('grass', 0, 0, 0.047, 54, 54, 0.035, 64);
  p.ring('pavers', 0, 0, 0.115, 52.75, 52.75, 6.5, 64);
  p.ring('porcelain', 0, 0, 0.128, 36, 36, 9.6, 64);
  // A level reflecting pool set into the hillside with a glazed retaining
  // edge. Sixteen radial jets pulse independently of the visitor's motion.
  b.disc('#307883', 0, 0, -0.5, 27, 27, 1.57, 64);
  b.disc('poolTile', 0, 0, 1.07, 26.84, 26.84, 0.067, 64);
  b.ring('ivory', 0, 0, 1.16, 27.1, 27.1, 0.65, 64);
  b.ring('ice', 0, 0, 1.181, 26.46, 26.46, 0.16, 64);
  b.lathe('ivory', 0, 0, 1.13, [[6,0], [4,0.8], [2,1.9], [2.4,2.61]], 24);
  // Openwork globe: intersecting great circles and parallels in brass.
  for (let i = 0; i < 8; i++) {
    const t = i*Math.PI/8;
    const at = j => [6.41*Math.cos(j*tau/24)*Math.cos(t), 10+6.41*Math.sin(j*tau/24),
      6.41*Math.cos(j*tau/24)*Math.sin(t)];
    for (let j = 0; j < 24; j++) b.rod(i%3 ? 'bronze' : 'goldLight', at(j), at(j+1), 0.085, 0.08, 4);
  }
  for (let j = -3; j <= 3; j++) {
    const r = Math.sqrt(6.41**2-(j*1.7)**2);
    b.lathe('bronze', 0, 0, 10+j*1.7, [[r,-0.096],[r,0.096]], 24);
  }
  fountain(moving, f, 1.16, 24.7, 16, 5.8, true);
  for (let i = 0; i < 32; i++) {
    const t = tau*i/32, x = Math.cos(t), z = Math.sin(t);
    if (!(i%4)) {
      p.road([29*x,29*z], [54*x,54*z], 5.25, 0.142, 'walk');
      a.bench(32*x-4.1*z, 32*z+4.1*x, t+Math.PI/2);
    } else if (i%4 === 2) {
      a.lamp(35*x, 35*z, 4.91);
      a.tree(42.4*x, 42.4*z, 8.2, 'cypress', 0.115);
      a.flowerBed(38*x, 38*z, 1.83, 1.91, i%8 === 2 ? 'honey' : 'rose');
    } else {
      if (i%8 === 1) a.flagpole(45*x, 45*z, 10.1, 2.84);
      else pennant(a, 45*x, 45*z, i>>1, 9);
    }
  }

  // Crescent on the southeast waterfront. Open on the pool side.
  const point = (r, i, y) => [r*Math.cos(0.4+i/15), y, r*Math.sin(0.4+i/15)];
  for (let i = 0; i < 14; i++) {
    const face = (r, y) => [point(r,i,y), point(r,i+1,y)];
    const top = 8.48+0.16*Math.sin(i*1.3);
    b.quad('ivory', ...face(62,top), ...face(88,6.11).reverse());
    b.quad('teal', ...face(62,8), ...face(62,top+0.26).reverse());
    b.quad('goldLight', ...face(62,7.83), ...face(62,8).reverse());
    b.quad('glass', ...face(84.5,0), ...face(84.5,6.63).reverse());
    p.quad('porcelain', ...face(64,0.146), ...face(85,0.146).reverse(), 2, 6);
    for (const j of i ? [i+1] : [i,i+1]) {
      b.rod('ivory', point(66,j,0), point(66,j,6.8), 0.43, 0.32);
      beam(b, 'bronze', point(66,j,6.8), point(62,j,8.17), 0.36, 0.54);
      beam(b, 'steel', point(66,j,6.8), point(86,j,6.09), 0.36, 0.54);
    }
  }
  const t = 0.4 + 7/15;
  b.sign(61.5*Math.cos(t), 7.88, 61.5*Math.sin(t), 14.8, 2.55,
    'جایگاه مراسم', 'CEREMONIAL STAND', midnight, t+Math.PI/2);
}

function walks(stand) {
  const b = stand([0, 0, 0]), p = stand([0, 0, 0], 'pave');
  // Islands within the paired Hafez carriageways. Follow their varying
  // spacing, keeping the small roundabout by the South Gate free.
  for (const [x,z] of [[261,-9841], [263,-9863], [269,-9902], [271,-9926], [273,-9951]]) {
    p.road([x-0.74,z+9.97], [x+0.74,z-9.97], 5.2, 0.116, 'pavers');
    b.lamp(x+1.74, z+4);
    pennant(b, x-1.75, z-6.3, Math.abs(x+z));
    b.tree(x-2, z+0.5, 6, 'cypress', 0.14);
  }
  for (const [x,z,fa,en] of [
    [257,-9806,'سالن ۷  •  میدان اکسپو','←  HALL 7     EXPO  ↑'],
    [271,-9937,'سالن ملل  •  اکسپو','←  NATIONS     EXPO  ↑'],
    [-112,-9904,'میلاد  •  سالن ۳۸','←  38     MILAD  ↑'],
    [-204,-9857,'تهران  •  سالن ۳۵','TEHRAN  →    35  ↓'],
    [76,-10030,'ملل  •  خلیج فارس','←  GULF     NATIONS  ↑'],
  ]) {
    b.box('steel', x, 0, z, 0.15, 3.2, 0.15);
    b.box(midnight, x, 2.18, z, 4.42, 1.22, 0.14);
    b.sign(x, 2.79, z+0.086, 4.34, 1.14, fa, en, midnight);
  }
}

export function build(game) {
  const { zone, update } = workshop(game.scene);
  hotels(zone);
  pavilions(zone);
  zone(frames.south, 267, stand => gate(stand, false));
  zone(frames.west, 240, stand => gate(stand, true));
  zone(frames.melal, 217, (s, m) => garden(s, m, true));
  zone(frames.tehran, 205, (s, m) => garden(s, m, false));
  zone(frames.mosque, 407, mosque);
  zone(frames.expo, 374, expo);
  zone([58,-9890,0], 385, walks);
  return update;
}
