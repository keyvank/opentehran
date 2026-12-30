import { beam } from '../architecture.js';
import { tau } from '../plaza.js';
import { cabins, plots } from './botanical-plan.js';
import { stone, dark, wood, brass, pair } from './botanical-batch.js';

const { cos, sin, PI } = Math;
const lime = 0xfff0d7, roof = 0x9c432b, iron = 0x25282c, teal = 0x226958;

export function gate(b) {
  // The actual entrance has separate square stone towers crowned by
  // spheres, not an arch. Fold the iron leaves inward for a clear span.
  b.floor('flagstone', 625, -398, 45, 37, 0.09, 4);
  b.path([[644,-394],[622,-398],[583,-399],[510,-402]], 8, 'pavers', 0.106);
  b.plate(plots.gate.i, 625, -385, 3.03, 6.8, PI / 2);
  b.guide(0, 626.5, -408.2, PI / 2);
  for (const d of pair) {
    const z = -398 + d * 7.4, k = -398 + d * 13;
    b.box(stone, 622, 0, z, 1.63, 6.72, 1.63);
    for (const [y, a, h] of [[0,2.1,0.42],[0.42,1.93,1.65],[2.07,2,0.14],
      [2.21,1.88,0.21],[6.06,1.83,0.17],[6.22,2.03,0.18],[6.4,1.86,0.25]])
      b.box(lime, 622, y, z, a, h, a);
    for (const s of pair) {
      b.box(0xb9a68d, 622 + s * 0.82, 2.82, z, 0.032, 2.91, 0.84);
      b.wall('faience', [622 + s * 0.85,z - 0.34], [622 + s * 0.85,z + 0.34], 2.92, 2.71, 1, 4);
    }
    b.ball(lime, 622, 7.05, z, 0.53, 0.55);
    b.box(stone, 622, 0, k, 5.4, 4.62, 6.8);
    b.box(lime, 622, 4.6, k, 5.78, 0.25, 7.2);
    for (const s of pair) {
      b.box(iron, 622 + s * 2.72, 1.16, k, 0.05, 1.48, 4.2);
      b.box(0x44615e, 622 + s * 2.76, 1.22, k, 0.04, 1.35, 3.96);
      b.box(lime, 622 + s * 2.88, 1.07, k, 0.57, 0.15, 4.37);
      for (let j = -2; j <= 2; j++) b.box(dark, 622 + s * 2.82, 1.16, k + j,
        0.08, 1.48, 0.06);
    }
    for (let j = 0; j <= 18; j++) {
      const x = 622 - j * 0.22, v = -398 + d * 4.8;
      b.box(iron, x, 0.2, v, 0.05, 3.9, 0.05);
      b.lathe(brass, x, v, 4.1, [[0.065,0],[0,0.24]], 5);
      if (j % 3 === 0) b.box(iron, x, 0.15, v, 0.098, 4.33, 0.098);
    }
    for (const y of [0.23,0.78,3.54,4.04]) {
      b.box(iron, 620, y, -398 + d * 4.8, 4.12, 0.086, 0.12);
      b.box(iron, 622, y, -398 + d * 5.65, 0.12, 0.086, 1.78);
    }
    b.bed(d < 0 ? 'red' : 'butter', 630, k, 3.3, 1.47, 0.7);
    b.lantern(632, -398 + d * 7.7);
    b.tree(627, -398 + d * 10, 7, 'cypress');
    for (let j = 0; j < 11; j++) b.tree(611 - 9 * j, -401 + d * 6.6, 9 + 2 * b.rand(), 'plane');
  }
}

function portico(b, x, z) {
  b.floor('flagstone', x, z, 11, 12, 0.14, 3);
  for (const d of pair) {
    for (const v of [-4,0,4]) {
      const u = x + d * 3.2;
      b.lathe(lime, u, z + v, 0.13, [[0.58,0],[0.58,0.35],[0.43,0.44],[0.36,0.68],
        [0.29,4.8],[0.35,4.9],[0.6,5.08],[0.6,5.33]], 18, 1, 0.105);
      b.box(stone, u, 5.45, z + v, 1.2, 0.22, 1.2);
    }
    const face = x + d * 4.08;
    b.quad(stone, [face,6,z-5],[face,6,z+5],[face,8.1,z],[face,8.1,z]);
    b.box(lime, face, 5.78, z, 0.4, 0.26, 10.1);
    for (const s of pair) {
      beam(b, lime, [face,6,z + s * 5.2],[face,8.25,z], 0.47, 0.24);
      b.quad(0x616d63, [x-4,6,z+s*5.2],[x+4,6,z+s*5.2],[x+4,8.19,z],[x-4,8.19,z]);
    }
    for (let j = -9; j <= 9; j++) b.box(lime, face, 5.55, z + j * 0.49, 0.21, 0.28, 0.19);
    b.rod(brass, [face,6.99,z], [face+d*0.14,6.99,z], 0.44, 0.25, 12);
  }
  b.box(stone, x, 5.52, z, 8.18, 0.5, 9.91);
  b.floor(lime, x, z, 8.12, 9.88, 5.5);
}

export function europe(b) {
  b.path([[385,-402],[385,-328]], 5.7, 'flagstone', 0.095);
  b.path([[224,-356],[427,-356]], 8, 'pavers', 0.09);
  b.path([[427,-356],[432,-363],[454,-363],[461,-356],[454,-349],[432,-349],[427,-356]], 3.3);
  portico(b, 385, -356);
  b.welcome('europe', -1, 5, 4.1);
  b.welcome('botanists', 1, 6, 3.2);
  for (const s of pair) {
    for (let j = 0; j < 11; j++) {
      const x = 385 + 3.9 * s, z = -399 + j * 7;
      if (z > -366 && z < -346) continue;
      b.box('bond', x, 0, z, 0.61, 2.9, 0.61);
      b.box(stone, x, 2.9, z, 0.78, 0.16, 0.78);
      if (j === 10 || (z > -373 && z < -346)) continue;
      for (let k = 0; k <= 18; k++) {
        const v = z + 7 * k / 18, h = 2.71 + 0.62 * sin(PI * k / 18);
        b.box(iron, x, 0.17, v, 0.032, h, 0.038);
        if (k) beam(b, iron, [x,h+0.12,v], [x,2.83+0.62*sin(PI*(k-1)/18),v-7/18], 0.057);
        if (k % 3 === 1) b.spray(k % 2 ? 'red' : 'pink', x, v, 1.8 + b.rand(), 1.45);
      }
    }
    for (let j = 0; j < 5; j++) {
      const x = 401 + j * 18, z = -356 + s * 27;
      b.patch('loam', x, z, 7.7, 7.7, 0.09);
      b.lathe(0x518537, x, z, 0.09, [[7.5,0],[6.5,0.55],[4,1.25],[0,1.59]], 22);
      for (let k = 0; k < 72; k++) {
        const r = 7.2 * Math.sqrt(k / 72), a = k * 2.4;
        b.spray(['white','tulip','butter'][(j + Math.floor(r / 2)) % 3], x + r * cos(a),
          z + r * sin(a), 0.84, 1.63, 1.5 - 1.35 * (r / 7.2) ** 2);
      }
    }
    for (let i = 0; i < 10; i++) {
      b.tree(240 + i * 14, -356 + 10 * s, 9 + 2 * b.rand(), 'plane');
      if (i % 3 === 0) b.lantern(245 + i * 14, -356 + 5.2 * s);
    }
  }
  // Small bronze portrait busts on signed stone plinths.
  ['linnaeus','darwin','mendel','boissier','rechinger'].forEach((label, j) => {
    const x = 339 - 20 * j, z = -356, ink = 0x436d60;
    b.box(stone, x, 0.1, z, 1.5, 0.26, 1.5);
    b.box(0x8d7462, x, 0.36, z, 1.15, 1.53, 1.15);
    b.plate(label, x + 0.62, z, 1.24, 1.03, PI / 2);
    b.box(stone, x, 1.89, z, 1.3, 0.15, 1.3);
    b.lathe(ink, x, z, 2.04, [[0.27,0],[0.33,0.33],[0.27,0.49],[0.12,0.6],[0.12,0.72]], 10, 1.53);
    b.ball(ink, x, 2.94, z, 0.26, 0.37, 0.23, 8);
    b.ball(ink, x + 0.24, 2.92, z, 0.08, 0.075, 0.048, 5);
    if (j % 2) b.ball(ink, x + 0.09, 2.69, z, 0.21, 0.28, 0.21, 7);
    else b.ball(0x2b5043, x - 0.02, 3.18, z, 0.24, 0.15, 0.25, 7);
    for (const v of pair) b.bed(j % 2 ? 'red' : 'pink', x + v * 3, z, 2, 0.69, 0.58);
  });
  b.disc(stone, 443, -356, 0, 12, 4.2, 0.46);
  b.patch('pond', 443, -356, 11.6, 3.86, 0.49);
  for (let k = -3; k <= 3; k++)
    b.rod('flow', [443 + k * 2,0.47,-356],[443 + k * 2,3.6 - 0.6 * Math.abs(k),-356], 0.108, 0.056);
}

function diners(b, x, z, shade) {
  b.lathe(dark, x, z, 0.12, [[0.32,0],[0.09,0.1],[0.07,0.73],[0.57,0.77],[0.57,0.84],[0,0.84]], 10);
  for (const s of pair) {
    b.box(wood, x + 0.89 * s, 0.52, z, 0.45, 0.092, 0.47);
    b.box(wood, x + 1.09 * s, 0.57, z, 0.09, 0.48, 0.47);
    b.box(dark, x + 0.89 * s, 0.1, z, 0.16, 0.43, 0.16);
    b.lathe(lime, x + 0.31 * s, z, 0.96, [[0.06,0],[0.08,0.15],[0,0.15]], 6);
  }
  if (!shade) return;
  b.box(brass, x, 0.95, z, 0.063, 2.33, 0.063);
  for (let i = 0; i < 10; i++) {
    const p = (t,r,h) => [x + r * cos(t * tau / 10),h,z + r * sin(t * tau / 10)];
    const ink = i % 2 ? teal : lime;
    b.quad(ink,p(i,1.94,2.59),p(i+1,1.94,2.59),p(i+1,0,3.28),p(i,0,3.28));
    b.quad(ink,p(i,1.94,2.39),p(i+1,1.94,2.39),p(i+1,1.94,2.59),p(i,1.94,2.59));
  }
}

export function cafe(b) {
  b.floor('flagstone', 0, 144, 74, 38, 0.1, 3);
  b.path([[0,100],[0,134]], 7);
  for (const d of pair) {
    const x = 24 * d;
    b.box(stone, x, 0, 152, 20, 5.22, 16);
    b.box(wood, x, 5.22, 152, 21, 0.36, 17.5);
    b.box(0xa6c0b3, x, 5.58, 152, 20.5, 0.16, 17);
    for (let j = -2; j <= 2; j++) {
      const u = x + j * 3.67;
      b.box(dark, u, 0.55, 143.83, 3.15, 3.81, 0.3);
      b.box(0x558080, u, 0.77, 143.65, 2.83, 3.32, 0.1);
      b.box(wood, u, 0.6, 143.52, 0.13, 3.61, 0.15);
      b.box(wood, u, 3.3, 143.52, 3.1, 0.12, 0.15);
      b.quad(j % 2 ? lime : teal, [u-1.83,4.25,143.6],[u+1.83,4.25,143.6],
        [u+1.83,3.49,141.2],[u-1.83,3.49,141.2]);
    }
    for (let j = 0; j < 4; j++) diners(b, d * (12 + 6 * j), 136, true);
    for (const x of [18,31]) b.lantern(d * x, 129);
    b.bed('red', d * 6, 139, 1.3, 3.3, 0.74);
    b.tree(37 * d, 141, 13);
  }
  b.disc(0x307170, 0, 157, 0, 12, 10, 6.3, 24);
  b.lathe(wood, 0, 157, 6.3, [[13,0],[13,0.4],[6,2.4],[0,3.1]], 24, 0.85);
  b.box(stone, 0, 0, 156, 31, 5.1, 7);
  for (let j = -5; j <= 5; j++) {
    const a = j * 0.23;
    b.lathe(lime, 12.35 * sin(a), 157 - 10.46 * cos(a), 0, [[0.23,0],[0.19,6.42]], 8);
  }
  b.plate(plots.cafe.i, 0, 146.35, 4.56, 8.8, PI);
  b.welcome('cafe', -1);
}

export function restaurant(b) {
  b.floor('flagstone', 500, -524, 33, 26, 0.095, 4);
  const walls = [[486.6,-532.5],[513.4,-532.5],[513.4,-557.5],[486.6,-557.5]];
  walls.forEach((p, i) => b.wall('bond', p, walls[(i+1)%4], -0.15, 7.6, 16, 5));
  b.box(stone, 500, 7.43, -545, 27.5, 0.41, 25.7);
  for (let j = -3; j <= 3; j++) {
    const x = 500 + j * 3.64;
    b.box(0x38545c, x, 0.28, -532.46, 3.15, 4.67, 0.18);
    b.box(wood, x, 0.26, -532.24, 0.15, 4.8, 0.21);
    b.box(stone, x, 3.22, -532.24, 3.13, 0.16, 0.18);
    if (j) diners(b, x, -528, false);
  }
  b.plate(plots.restaurant.i, 500, -532.09, 6.12, 8.48);
  for (let j = -3; j <= 3; j++) b.box(wood, 500 + j * 4.1, 0.13, -523.6, 0.28, 4.3, 0.28);
  b.box(wood, 500, 4.32, -523.6, 26, 0.34, 0.42);
  for (let j = -12; j <= 12; j++) {
    const x = 500 + j * 1.06;
    b.box(wood, x, 4.63, -527.81, 0.18, 0.26, 9.7);
    if (Math.abs(j) > 3) b.spray('leaves', x, -523.92, 1.41, 2.6, 3.87);
  }
  for (const j of pair) {
    b.bed('lilac', 500 + j * 9, -521, 5.9, 0.88, 0.7);
    b.specimen('copper', 500 + j * 13, -518, 6);
  }
  b.welcome('restaurant');
}

// Barrel roofs with gridded glazing. The centre aisle has open doors at
// both ends; in the wings raised planters leave a perimeter walk.
export function glasshouse(b) {
  b.floor('flagstone', 0, 211, 59, 36, 0.077, 3);
  b.path([[41,111],[41,169],[34,182],[0,182],[0,227],[0,252]], 5);
  b.path([[-41,111],[-41,169],[-34,182],[0,182]], 5);
  for (const bay of [-1,0,1]) {
    const x = bay * 19, r = bay ? 9 : 10, h = bay ? 5 : 8;
    const pt = (u, z) => [x - r * cos(u * PI / 12), h + r * 0.58 * sin(u * PI / 12), z];
    for (let j = 0; j < 12; j++) {
      b.quad('clear', pt(j,195),pt(j+1,195),pt(j+1,227),pt(j,227));
      beam(b, lime, pt(j,195), pt(j,227), 0.12, 0.13);
      for (let k = 0; k <= 8; k++) beam(b, lime, pt(j,195+4*k), pt(j+1,195+4*k), 0.14);
    }
    for (const z of [195,227]) {
      for (let j = 0; j < 12; j++) {
        const [u,y] = pt(j,z), [v,w] = pt(j+1,z);
        b.quad('clear',[u,h,z],[v,h,z],[v,w,z],[u,y,z]);
        b.box(lime, u, h, z, 0.078, y - h + 0.06, 0.078);
      }
      for (let j = -5; j < 5; j++) {
        const u = x + r * j / 5, w = r / 5;
        const door = !bay && j >= -1 && j <= 0, sill = door ? 4.4 : 0.48;
        b.wall('clear', [u,z],[u+w,z], sill, h - sill);
        if (!door) b.box(stone, u+w/2, 0, z, w, 0.49, 0.39);
        b.box(lime, u, door && j === 0 ? sill : 0, z, 0.13, h - (door && j === 0 ? sill : 0), 0.17);
        for (let y = sill; y < h; y += 1.28) b.box(lime, u+w/2, y, z, w, 0.082, 0.18);
      }
      b.box(lime, x, h-0.18, z, 2*r, 0.27, 0.26);
    }
  }
  for (const s of pair) {
    b.box(stone, 28*s, 0, 211, 0.48, 0.59, 32);
    b.wall('clear', [28*s,195],[28*s,227], 0.59, 4.44);
    for (let j = 0; j <= 8; j++) {
      const z = 195 + 4*j;
      b.box(lime, 28*s, 0, z, 0.23, 5.06, 0.23);
      b.lathe(lime, 10*s, z, 0, [[0.39,0],[0.27,0.52],[0.21,7.53],[0.4,8]], 8);
      b.box('light', 10*s, 5, z, 1.6, 0.075, 0.22);
    }
    for (let j = 0; j < 3; j++) {
      const z = 201 + 9.5 * j;
      b.bed('leaves', 6.2*s, z, 2.7, 3.5, 0.86);
      b.specimen('leaves', 6.3*s, z, 5.2 + j);
      b.bed(['white','pink','lilac'][j], 19, z, 5.91, 3.74, 1.12);
    }
    b.specimen('leaves', -20, 209 + 6*s, 4.3);
    for (let j = 0; j < 8; j++) {
      const a = j * tau / 8;
      b.rod(wood, [-20,1.47,209+6*s],[-20+cos(a),0,209+6*s+sin(a)], 0.09, 0.05);
    }
  }
  b.disc(stone, -16, 209, 0.064, 6, 4, 0.35);
  b.patch('pond', -16, 209, 5.7, 3.66, 0.44);
  b.board('mangrove', -14, 213.7);
  b.board('umbrella', 4, 205, -PI / 2);
  b.plate(plots.glass.i, 0, 194.69, 6.16, 8.2, PI);
  b.welcome('glass', 1, 8, 5.7);
}

function butterfly(b, x, y, z, w, ink) {
  for (const s of pair) {
    const p = (u,v,h=0) => [x + s*u*w, y + v*w, z + (0.25*u+h)*w];
    for (const k of pair) {
      const m = k === 1 ? 1 : 0.71;
      b.quad(iron, p(0,0),p(0.94*m,k*0.1),p(m,k*0.82*m),p(0.33*m,k*0.55*m));
      b.quad(ink, p(0.06,0,0.02),p(0.87*m,k*0.12,0.02),p(0.92*m,k*0.71*m,0.02),
        p(0.38*m,k*0.48*m,0.02));
      for (let j = 1; j <= 3; j++)
        b.rod(iron, p(0,0,0.041), p(0.88*m,k*0.18*j*m,0.041), 0.015*w, 0.01*w, 4);
      b.ball(lime, ...p(0.72*m,0.37*k*m,0.05), 0.079*w, 0.088*w, 0.041*w, 5);
    }
    b.rod(iron, p(0,0.23), p(0.14,0.52), 0.014*w, 0.004*w, 4);
  }
  b.ball(iron, x, y, z + 0.03*w, 0.08*w, 0.47*w, 0.078*w, 6);
}

export function museum(b) {
  b.floor('flagstone', 405, -487, 31, 36, 0.104, 3);
  b.box(stone, 405, 0, -503.5, 27, 10.6, 0.7);
  b.box(lime, 405, 10.6, -491, 28, 0.77, 26);
  b.floor(stone, 405, -491, 28, 26, 10.6);
  b.box(stone, 405, 4, -478.5, 27, 6.61, 0.77);
  for (const s of pair) {
    b.box(stone, 405 + 13.4*s, 0, -491, 0.68, 10.65, 25);
    b.box(0x344e51, 405 + 7.8*s, 0, -478.5, 11.86, 4.07, 0.75);
    for (let j = 0; j < 5; j++) {
      b.box(lime, 405 + s * (2.1+2.6*j), 0, -478, 0.29, 10.6, 0.67);
      b.box(0x496a6a, 405 + s * (3.4+2.6*j), 6.39, -478.1, 1.84, 3.32, 0.15);
    }
    b.box('light', 405 + s*7, 10.32, -491, 0.36, 0.19, 21);
    b.bed('lilac', 405 + s*8, -475, 4.5, 1.51);
    for (const z of [-487,-496]) {
      const x = 405 + s*8.6;
      b.box(wood, x, 0.1, z, 4.6, 1.05, 1.2);
      b.box('clear', x, 1.15, z, 4.4, 1.53, 1.16);
      for (let j = -2; j < 3; j++)
        butterfly(b, x + 0.83*j, 1.87, z, 0.35, [0x1fbac5,0xf5c043,0xba453a][(j+2)%3]);
    }
  }
  b.box(wood, 405, 0.11, -490, 12, 4.1, 1.03);
  for (let j = 0; j < 10; j++) {
    const x = 399.78 + j * 1.16;
    b.box(lime, x, 0.84, -489.46, 1.09, 3.24, 0.1);
    for (let k = 0; k < 3; k++) butterfly(b, x, 1.46+k, -489.36, 0.42,
      [0x259cba,0xca4029,0x7d8b3c,0xf3a632][(k+j)%4]);
  }
  b.box(dark, 405, 4.17, -477.35, 18, 0.43, 3.5);
  b.plate(plots.museum.i, 405, -477.37, 5.52, 7.72);
  butterfly(b, 405, 8.46, -477.76, 2.26, 0x2c8bad);
  b.welcome('museum', -1, 7);
}

export function forest(b) {
  for (const [x, z] of cabins) {
    b.patch('flagstone', x, z, 8, 8, 0.083);
    b.lathe(wood, x, z, 0, [[4.8,0],[4.8,3.7],[0,3.7]], 8);
    b.lathe(roof, x, z, 3.63, [[5.78,0],[5.78,0.22],[2.32,1.56]], 8);
    b.lathe(0x3e5551, x, z, 5.16, [[2.34,0],[2.34,1.12]], 8);
    b.lathe(roof, x, z, 6.21, [[2.88,0],[2.88,0.14],[0,1.65]], 8);
    for (let j = 0; j < 8; j++) {
      const a = (j+0.5) * PI / 4, dx = sin(a), dz = cos(a);
      const p = (r,u,y) => [x+r*dx+u*dz,y,z+r*dz-u*dx];
      const door = j === 0;
      for (const s of pair) {
        const r = 4.48, k = s * 1.22;
        beam(b, stone, p(r,k,door ? 1.52 : 1.94),p(r,k+0.13,door ? 1.52 : 1.94),0.17,door ? 2.92 : 2);
        beam(b, wood, p(4.4,1.8*s,1.85),p(4.5,1.8*s,1.85),0.23,3.7);
        beam(b, brass, p(2.16,s*0.85,5.72),p(2.16,s*0.92,5.72),0.08,1.12);
      }
      beam(b, 0x3f5150, p(4.48,-1.2,1.94),p(4.48,1.2,1.94),0.054,2);
      beam(b, stone, p(4.56,-1.21,1.94),p(4.56,1.21,1.94),0.055,0.082);
      beam(b, stone, p(4.56,-0.05,1.94),p(4.56,0.05,1.94),0.055,2);
    }
    b.benchAt(x - 4, z + 5, 0.38);
    b.benchAt(x + 4, z + 5, -0.38);
    b.specimen('cherry', x - 8, z + 4, 6);
    b.specimen('cherry', x + 8, z + 1, 7);
    b.lantern(x + 6, z + 8);
  }
  b.welcome('forest');
  for (const x of [-317,-377]) b.path([[x,-580],[x,-544],[x+8,-529],[x,-511],[x,-402]], 3);
  for (const z of [-577,-517]) b.path([[-418,z],[-292,z],[-235,z]], 3.4);
}
