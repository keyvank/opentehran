import { beam } from '../architecture.js';
import { coffeeTables, denim } from './jordancafes-plan.js';
import { sides } from './jordancafes-kit.js';

// Seen from the Esfandiar side, the two-storey arches turn the clipped
// corner under a planted terrace. Its tall office wing stops at the tent.
export function arash(p) {
  const { w, d } = p.site;
  const back = [[-w, -d], [-w, d], [15.1, d], [w, 4.6], [w, -d]];
  p.box('sand', 0, -2.1, -d, 2 * w, 10.77, 0.39);
  p.box('limestone', -w, -2.1, 0, 0.39, 10.77, 2 * d);
  for (const y of [8.44, 8.67]) {
    p.floor('sand', -2.3, 0, 34.8, 18.4, y);
    p.quad('sand', [15.1,y,9.2], [w,y,4.6], [w,y,-d], [15.1,y,-d]);
  }
  for (let j = 0; j < 5; j++) {
    const [a, b] = [back[j], back[(j + 1) % 5]];
    for (const [h, thick, color] of [[8.11, 0.43, 'limestone'], [8.39, 0.09, 'glow'], [8.57, 0.25, 'sand']])
      beam(p, color, [a[0],h,a[1]], [b[0],h,b[1]], thick + 0.32, thick);
  }
  for (let i = 0; i < 7; i++) {
    const x = -w + 5.8 * i;
    column(p, x, d);
    if (i === 6) break;
    const u = x + 2.9;
    p.arch([x + 0.4, d], [x + 5.4, d], 5.4, 2.42, 8.1, 'sand', 'clear', 'glow');
    p.box('brass', u, 5.35, d, 5.02, 0.08, 0.2);
    for (let j = -2; j <= 2; j++)
      p.box('iron', u + j * 0.85, 5.39, d, 0.042, Math.sqrt(5.85 - (j * 0.83) ** 2), 0.077);
    p.box('limestone', u, 3.94, d, 5, 1.41, 0.28);
    if (i === 1 || i === 3 || i === 5) p.sign(i === 1 ? 'bal' : 'jeans', u, 4.05, d + 0.153, 4.57, 1.12);
    if (i !== 1) {
      p.panel('clear', u, -2.1, d, 5.1, 6.05);
      for (const s of sides) p.box('brass', u + s * 0.92, -2.1, d, 0.053, 6.1, 0.097);
    } else {
      for (const s of sides) p.box('walnut', u + s * 2.25, -0.5, d, 0.49, 4.45, 0.47);
    }
  }
  column(p, w, 4.6);
  p.wall('clear', [w, 4.6], [w, -d], -2.1, 7.51);
  for (let i = 0; i < 2; i++) {
    const z = 4.6 - i * 6.9;
    p.arch([w,z-0.42], [w,z-6.49], 5.4, 2.4, 8.1, 'sand', 'clear', 'glow');
    p.box('limestone', w, 3.95, z - 3.45, 0.24, 1.46, 6.42);
    p.picture('jeans', [w + 0.14,z-1.09], [w + 0.14,z-5.8], 4.04, 1.2);
    column(p, w, z - 6.9);
  }
  // Diagonal opening with independently mounted light boxes.
  const corner = (x, y, v) => [17.4 + (v + x) / Math.SQRT2, y, 6.9 + (v - x) / Math.SQRT2];
  beam(p, 'sand', corner(-3.2, 5.6, 0), corner(3.2, 5.6, 0), 0.6, 4.81);
  for (const [key, y, width, h] of [['jeans', 3.62, 4.56, 1.12], ['bal', 5.09, 4.95, 1.87]]) {
    const a = corner(-width / 2, y, 0.34), b = corner(width / 2, y, 0.34);
    p.picture(key, [a[0], a[2]], [b[0], b[2]], y, h);
  }
  p.box('iron', 19.38, -1.87, 10.9, 0.09, 3.66, 0.09);
  p.sign('jordan', 19.38, 1.23, 10.97, 2.7, 0.62);
  p.picture('arash', [19.46,12.1], [19.46,9.7], 0.55, 0.58);
  p.upper('mirror', -7.5, 8.68, 0, 23.8, 17.9, 23.9, 6);
  for (let i = 0; i <= 6; i++) {
    const x = -19.3 + i * 3.92;
    p.box('wood', x, 8.71, 8.97, 0.62, 24.7, 0.55);
    p.box('sand', x, 8.71, 9.25, 0.18, 24.7, 0.13);
    if (i < 6) {
      p.arch([x + 0.32, 9.04], [x + 3.6, 9.04], 10.97, 1.38, 12.62, 'sand', null, 'glow', 9);
      for (const j of [-1, 1]) p.box('brass', x + 1.96 + j * 0.56, 8.74, 9.12, 0.053, 3.62, 0.052);
    }
  }
  for (const y of [12.56, 32.56]) p.box('sand', -7.5, y, 0, 24.33, 0.41, 18.74);
  for (const z of [-8.7, -4.4, 0, 4.4, 8.7]) p.box('wood', 4.46, 8.9, z, 0.48, 23.68, 0.44);
  p.box('iron', -7, 32.93, -1, 12, 1.91, 8);
  // Pointed white fabric, scalloped by the four guy lines.
  const poles = [[6.2,6.1],[16.4,6.1],[16.4,-5.7],[6.2,-5.7]];
  for (let i = 0; i < 4; i++) {
    const [x,z] = poles[i], [u,v] = poles[(i+1)%4];
    p.box('iron', x, 8.63, z, 0.11, 3.18, 0.11);
    const a = [x,11.8,z], b = [u,11.8,v], m = [(x+u)/2,11.22,(z+v)/2];
    p.quad('milk', a, m, b, [11.3,14.4,0.2]);
    beam(p, 'iron', a, b, 0.082);
  }
  for (let j = 0; j < 3; j++) {
    const [x,z] = j === 0 ? [4.6, d] : back[j+1], [u,v] = back[j+2];
    beam(p, 'iron', [x,10,z], [u,10,v], 0.085);
    beam(p, 'laurel', [x,9.05,z], [u,9.05,v], 0.44, 0.62);
    p.wall('clear', [x,z], [u,v], 9.26, 0.72);
    for (let i = 0; i < 6; i++) p.box('iron', x+(u-x)*i/6, 8.58, z+(v-z)*i/6, 0.066, 1.45, 0.066);
  }
}
function column(p, x, z) {
  p.box('sand', x, -2.15, z, 0.81, 10.32, 0.78);
  p.box('limestone', x, 7.62, z, 1.08, 0.45, 1.02);
  p.box('brass', x, 7.57, z, 0.95, 0.09, 0.91);
  p.box('walnut', x, -2.16, z, 0.93, p.base(x, z) + 2.54, 0.92);
}

export function coffeeTable(p, x, z, i) {
  const y = p.base(x, z);
  p.box('wood', x, y + 0.72, z, 1.05, 0.083, 0.9);
  p.floor('walnut', x, z, 1.04, 0.89, y + 0.722);
  p.box('iron', x, y - 0.06, z, 0.14, 0.79, 0.14);
  p.floor('shadow', x, z, 3.4, 2.24, 0.124);
  for (const s of sides) {
    const u = x + s * 0.86, t = p.base(u, z);
    p.disc('iron', u, z, t - 0.11, 0.093, 0.093, 0.57, 6);
    p.disc('ruby', u, z, t + 0.43, 0.32, 0.32, 0.09, 10);
    const side = i % 2 ? 'jade' : 'ruby';
    for (let j = -2; j < 2; j++) {
      const a = k => [u + s * 0.32 * Math.cos(k * 0.65), z + 0.32 * Math.sin(k * 0.65)];
      const b = a(j), c = a(j + 1);
      p.wall(side, b, c, t + 0.51, 0.39);
      p.wall('brass', b, c, t + 0.9, 0.018);
    }
  }
  // Latte, porcelain saucer, and the café's tall two-colour fruit drink.
  p.disc('milk', x - 0.27, z, y + 0.803, 0.134, 0.134, 0.015, 9);
  p.lathe('cream', x - 0.27, z, y + 0.818, [[0.052,0],[0.091,0.096],[0.077,0.1]], 9);
  p.disc('copper', x - 0.27, z, y + 0.91, 0.078, 0.078, 0.004, 9);
  p.ring('milk', x - 0.27, z, y + 0.916, 0.046, 0.031, 0.014, 9);
  p.disc('saffron', x + 0.29, z, y + 0.81, 0.066, 0.066, 0.17, 7);
  p.disc('rose', x + 0.29, z, y + 0.98, 0.065, 0.065, 0.067, 7);
  p.rod('milk', [x+0.29,y+1,z], [x+0.36,y+1.18,z], 0.007, 0.007, 4);
}
export function coffeeBar(p, x, z) {
  const y = p.base(x, z);
  p.box('nickel', x, y + 1.12, z, 1.23, 0.47, 0.54);
  p.box('coal', x, y + 1.31, z + 0.27, 1.24, 0.21, 0.075);
  for (const s of sides) {
    p.box('frost', x + s * 0.35, y + 1.43, z + 0.31, 0.18, 0.04, 0.02);
    p.box('iron', x + s * 0.24, y + 1.3, z + 0.42, 0.067, 0.057, 0.42);
  }
  for (let i = 0; i < 6; i++) p.disc('milk', x - 0.49 + 0.19 * i, z, y + 1.59, 0.074, 0.074, 0.11, 7);
  p.disc('iron', x + 1.07, z, y + 1.12, 0.15, 0.15, 0.34, 8);
  p.lathe('espresso', x + 1.07, z, y + 1.46, [[0.07,0],[0.17,0.12],[0.17,0.33],[0,0.33]], 8);
}
function mannequin(p, x, z, color) {
  const y = p.base(x, z) + 0.39;
  for (const s of sides) {
    p.rod('denim', [x+s*0.117,y,z], [x+s*0.1,y+0.92,z], 0.071, 0.105, 6);
    p.rod(color, [x+s*0.29,y+0.9,z], [x+s*0.2,y+1.41,z], 0.06, 0.096, 6);
  }
  p.lathe(color, x, z, y + 0.83, [[0.21,0],[0.178,0.22],[0.25,0.57],[0.085,0.66]], 8, 0.62);
  p.lathe('cream', x, z, y + 1.47, [[0.06,0],[0.056,0.077],[0.113,0.18],[0.09,0.296],[0,0.33]], 8);
}
export function arcade(p) {
  coffeeTables.forEach(([x, z], i) => coffeeTable(p, x, z, i));
  p.floor('limestone', -11, 0, 16.9, 18.06, 5.17);
  for (const s of sides) {
    p.box('iron', -2.3, -1.4, s * 5.36, 0.68, 9.91, 7.54);
    for (let j = 0; j < 2; j++) {
      const v = 5.36 * s - 3.69 + j * 3.69;
      p.picture(2, [-2.66,v], [-2.66,v+3.68], 0.55, 3.85);
    }
  }
  // The coffee counter and open reading room share a black ceiling grid.
  for (let i = -3; i <= 3; i++) {
    const x = -11 + i * 2.27, y = p.base(x, -5.72);
    p.box('walnut', x, y - 0.47, -5.72, 2.269, 1.52, 1.21);
    p.box('sand', x, y + 1.05, -5.72, 2.27, 0.08, 1.27);
    p.box('glow', x, y + 0.89, -5.098, 2.23, 0.05, 0.034);
    p.box('iron', x, 4.97, 0, 0.077, 0.2, 17.96);
    p.rod('iron', [x,3.54,-5.36], [x,5.15,-5.36], 0.023, 0.023, 5);
    p.lathe('brass', x, -5.36, 3.34, [[0.39,0],[0.25,0.27],[0.049,0.34]], 9);
    p.disc('glow', x, -5.36, 3.31, 0.35, 0.35, 0.05, 9);
    if (i % 2) p.sign(2, x, 0.42, -8.97, 2.23, 3.88);
  }
  p.sign('bal', -11, 2.26, -8.96, 4.56);
  p.sign('coffee', -11, 1.51, -8.95, 3.52, 0.66);
  coffeeBar(p, -11.2, -5.76);
  // The red chairs sit against a run of framed prints and panel moulding.
  for (const z of [-3.6, 0.87, 5.34]) {
    p.box('walnut', -19.43, 1.28, z, 0.14, 3.32, 3.93);
    p.picture(1, [-19.34,z-1.81], [-19.34,z+1.81], 1.41, 3.05);
    p.box('glow', -19.24, 4.53, z, 0.23, 0.056, 1.88);
  }
  for (let z = -7; z < 9; z += 2.28) p.box('iron', -11, 4.95, z, 16.9, 0.083, 0.08);
  for (const x of [-15.54, -6.46]) {
    p.box('frost', x, 4.93, 2.04, 0.092, 0.043, 10.55);
    p.floor('lampPool', x, 1.7, 10.9, 15, 0.14);
  }
  // Hangers and folded jeans in the corner shop, visible through the arches.
  const shades = ['denim', 'cream', 'slate', 'ruby', 'ink', 'turquoise'];
  for (const [i, [x, z]] of denim.entries()) {
    const y = p.base(x, z);
    p.box('wood', x, y - 0.14, z, 2.42, 0.32, 1.29);
    for (const s of sides) p.box('iron', x + s * 1.08, y, z, 0.066, 1.86, 0.061);
    p.box('brass', x, y + 1.82, z, 2.25, 0.06, 0.06);
    for (let k = 0; k < 10; k++) {
      const u = x - 0.94 + k * 0.21;
      p.box('brass', u, y + 1.66, z, 0.022, 0.18, 0.022);
      p.box(shades[(k + i) % 6], u, y + 0.76, z, 0.147, 0.92, 0.61);
    }
  }
  for (let i = 0; i < 4; i++) {
    const x = 1.3 + i * 3.77, z = 7.89, y = p.base(x, z);
    p.box('walnut', x, y - 0.22, z, 3.68, 0.61, 1.36);
    for (const s of sides) mannequin(p, x + s * 0.62, z, shades[i + s + 1]);
  }
  for (let i = 0; i < 4; i++) {
    const z = 2.45 - 3.16 * i;
    p.box('iron', 18.4, p.base(18.4, z) - 0.34, z, 1.69, 0.73, 3.11);
    mannequin(p, 18.4, z, shades[i + 2]);
  }
  p.sign('jeans', 8, 3.99, -8.93, 8.2, 1.9);
  for (let k = 0; k < 5; k++) {
    const x = 0.5 + 4.18 * k, y = p.base(x, -8.34);
    for (let j = 0; j < 3; j++) {
      const h = y + 0.42 + j * 0.73;
      p.box('wood', x, h, -8.38, 4.05, 0.109, 1.24);
      for (let i = 0; i < 6; i++)
        p.box(shades[(k + i + j) % 6], x + (i - 2.5) * 0.61, h + 0.109, -8.28, 0.52, 0.26 + 0.08 * (i % 3), 0.7);
    }
    p.box('frost', x, 8.35, -0.26, 0.13, 0.09, 15.26);
  }
  p.floor('lampPool', 9, 0, 20, 15, 0.15);
}
