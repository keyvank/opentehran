import { beam } from '../architecture.js';
import { awning, room, sides } from './jordancafes-kit.js';
import { coffeeBar, coffeeTable } from './jordancafes-arash.js';

// Two street shops occupying holes between packet outlines.
export function florist(p) {
  const { w, d } = p.site;
  room(p, 4.93, 'jade', 'iron', false);
  // Twin pitched glass roofs.
  for (const x of [-3.75, 3.75]) {
    for (const s of sides) {
      const u = x + s * 3.75;
      p.quad('clear', [x,7.23,-d], [x,7.23,d], [u,4.93,d], [u,4.93,-d]);
      for (let z = -d; z < d + 0.1; z += 1.4)
        beam(p, 'iron', [x,7.23,z], [u,4.93,z], 0.089);
      for (const z of [-d, d]) p.quad('mint', [x,4.93,z], [u,4.93,z], [u,5,z], [x,7.23,z]);
    }
    p.box('iron', x, 7.19, 0, 0.13, 0.13, 11.5);
  }
  p.box('jade', 0, 4.07, d, 2 * w, 1.05, 0.3);
  p.sign('florist', 0, 4.17, d + 0.17, 7.82, 1.62);
  awning(p, 3.46, 1.85, 'saffron');
}
// Fanned stems with a pair of folded leaves and an upturned tulip head.
function bunch(p, x, z, y, i, scale = 1) {
  const color = ['cherry','milk','rose','saffron','pink','ruby'][i % 6];
  p.lathe(i % 2 ? 'mint' : 'copper', x, z, y, [[0.174,0],[0.253,0.44],[0.27,0.47]], 8);
  for (let j = 0; j < 8; j++) {
    const angle = j * 2.4, r = Math.sqrt(j / 8) * 0.34;
    const u = x + r * Math.cos(angle), v = z + r * Math.sin(angle);
    const h = y + 0.45 + scale * (0.65 - r + 0.18 * Math.sin(2 * j + i));
    p.quad('laurel', [x-0.017,y+0.38,z], [x+0.017,y+0.38,z],
      [u+0.013,h,v], [u-0.013,h,v]);
    p.quad('sage', [x,y+0.44,z], [u-0.08,h-0.1,v], [u,h+0.074,v+0.08], [u+0.083,h-0.13,v]);
    p.lathe(color, u, v, h - 0.031, [[0.047,0],[0.102,0.088],[0.093,0.153],[0,0.142]], 5);
  }
}
export function flowers(p) {
  for (let j = -4; j <= 4; j++) {
    const x = j * 1.57, y = p.base(x, -4.43);
    p.box('wood', x, y - 0.19, -4.46, 1.563, 1.14, 1.7);
    p.box('brass', x, y + 0.92, -4.44, 1.57, 0.09, 1.82);
    bunch(p, x, -4.2, y + 1.01, j + 4);
    p.box('glow', x, 4.77, -4.2, 1.18, 0.07, 0.08);
  }
  p.sign('florist', 0, 2.89, -5.39, 6);
  for (const s of sides) {
    for (let i = 0; i < 5; i++) {
      const x = (2.91 + 0.93 * i) * s, y = p.base(x, 6.05);
      p.box('walnut', x, y - 0.19, 5.94, 0.92, 0.44, 1.14);
      bunch(p, x, 6, y + 0.25, s + i + 2, 1.18);
      const h = p.base(6.83 * s, i * 1.4 - 3.48);
      bunch(p, s * 6.83, i * 1.4 - 3.48, h - 0.024, i, 1.6);
      if (i % 2 === 0) {
        p.rod('iron', [x,2.52,6.35], [x,3.8,6.35], 0.014, 0.014, 4);
        p.lathe('brass', x, 6.35, 2.35, [[0.044,0],[0.24,0.11],[0.27,0.24]], 7);
        for (let j = -2; j <= 2; j++) {
          const v = 6.35 + j * 0.14;
          p.rod('laurel', [x,2.59,6.35], [x + 0.2 * Math.sin(i+j),2.02+0.1*j,v], 0.091, 0.024, 4);
        }
      }
    }
    for (let j = 0; j < 5; j++) {
      const z = -4.98 + 2.51 * j;
      p.box('wood', 7.21 * s, -0.6, z, 0.28, 5.57, 0.19);
    }
    for (const y of [2.17, 3.62]) p.box('sand', 7.18 * s, y, 0, 0.26, 0.08, 11.19);
    const x = s * 3.58, z = -0.72, y = p.base(x, z);
    p.disc('copper', x, z, y - 0.13, 0.76, 0.76, 0.53, 12);
    p.disc('sand', x, z, y + 0.36, 0.87, 0.87, 0.11, 12);
    bunch(p, x, z, y + 0.47, 2, 1.7);
    p.floor('lampPool', x, z, 7.1, 8, 0.14);
  }
}

export function danjeh(p) {
  room(p, 5.45, 'cream', 'ruby');
  const { w, d } = p.site;
  p.box('ruby', 0, 4.11, d, 2 * w, 1.88, 0.37);
  p.sign('danjeh', 0, 4.24, d + 0.205, 7.22, 1.61);
  awning(p, 3.65, 1.88, 'ruby');
  p.upper('mirror', 0, 5.48, 0, 17.45, 11.37, 8.44, 2);
  for (let i = 0; i <= 5; i++) {
    const x = -w + i * w * 0.4;
    p.box('limestone', x, 5.52, d, 0.35, 8.67, 0.47);
    if (i < 5) p.arch([x + 0.19,d], [x + 3.33,d], 12.24, 1.42, 14.11, 'sand', null, 'brass', 8);
  }
  for (const y of [6.02, 9.81, 13.93]) p.box('sand', 0, y, 0, 17.89, 0.23, 12.3);
  p.box('walnut', 0, 14.15, 0, 18.21, 0.15, 12.53);
}
function cake(p, x, z, y, i) {
  const icing = ['pink', 'cream', 'espresso', 'mint'][i % 4];
  p.disc('milk', x, z, y, 0.235, 0.235, 0.026, 9);
  p.disc(i % 2 ? 'copper' : 'espresso', x, z, y + 0.026, 0.187, 0.187, 0.148, 10);
  p.disc(icing, x, z, y + 0.127, 0.192, 0.192, 0.079, 10);
  for (let j = 0; j < 4; j++)
    p.disc(j ? 'cherry' : 'saffron', x + 0.1 * Math.cos(j * 1.57), z + 0.1 * Math.sin(j * 1.57),
      y + 0.206, 0.036, 0.036, 0.043, 5);
}
export function pastry(p) {
  p.sign('menu', 0, 2.19, -5.58, 6.5, 1.37);
  for (let i = -3; i <= 3; i++) {
    const x = i * 2.3, z = -2.45, y = p.base(x, z);
    p.box('ruby', x, y - 0.26, z, 2.28, 1.34, 1.53);
    p.box('sand', x, y + 1.04, z, 2.296, 0.08, 1.63);
    p.box('glow', x, y + 0.91, z + 0.78, 2.25, 0.042, 0.046);
    if (i === 0) coffeeBar(p, x, z);
    else {
      p.box('clear', x, y + 1.12, z, 2.24, 0.73, 1.37);
      p.box('brass', x, y + 1.84, z + 0.68, 2.27, 0.039, 0.038);
      for (let j = 0; j < 4; j++) cake(p, x + (j - 1.5) * 0.534, z + 0.25, y + 1.12, j + i + 3);
      for (const j of [-1, 0, 1]) {
        const u = x + 0.71 * j;
        p.disc('copper', u, z - 0.28, y + 1.12, 0.068, 0.068, 0.33, 6);
        cake(p, u, z - 0.28, y + 1.45, i + j + 4);
      }
    }
    p.rod('brass', [x,3.1,-1.89], [x,5.45,-1.89], 0.025, 0.025, 4);
    p.lathe('glow', x, -1.89, 2.82, [[0.18,0],[0.27,0.25],[0.078,0.39]], 9);
  }
  for (const s of sides) {
    coffeeTable(p, s * 6.43, 3.24, 0);
    bunch(p, 3.29 * s, 6.47, p.base(3.29 * s, 6.47), 4, 1.17);
    p.sign('danjeh', s * 5.77, 2.88, -5.58, 4.67, 1.01);
    for (const y of [1.53, 2.22, 4.21]) {
      p.box('walnut', s * 5.73, y, -5.35, 5.34, 0.09, 0.48);
      for (let k = -3; k <= 3; k++) {
        const x = s * 5.73 + k * 0.69;
        p.box(k % 2 ? 'pink' : 'ruby', x, y + 0.09, -5.34, 0.56, 0.4, 0.34);
        p.box('gilt', x, y + 0.085, -5.16, 0.09, 0.41, 0.024);
      }
    }
    p.floor('lampPool', 3.92 * s, -1.5, 9.27, 8.5, 0.145);
  }
}
