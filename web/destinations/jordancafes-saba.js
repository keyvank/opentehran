import { beam } from '../architecture.js';
import { tau } from '../plaza.js';
import { banquets, rugTables } from './jordancafes-plan.js';
import { sides, room } from './jordancafes-kit.js';

export function shandiz(p) {
  room(p, 6.63, 'limestone', 'brass');
  p.upper('smoke', 0, 6.64, 0, 27.54, 20.86, 7.25, 2);
  for (let i = -3; i <= 3; i++) {
    p.box('sand', i * 4.46, 6.5, 10.49, 0.69, 7.86, 0.49);
    p.box('glow', i * 4.46, 6.5, 10.748, 0.074, 7.63, 0.05);
  }
  for (const y of [6.36, 13.88]) {
    p.box('cream', 0, y, 0, 28.27, 0.48, 21.63);
    p.box('brass', 0, y + 0.46, 0, 28.45, 0.13, 21.77);
  }
  for (const s of sides) {
    const x = 4.35 * s, z = 11.8, y = p.base(x, z);
    p.box('limestone', x, -0.3, z, 0.93, 6.4, 0.93);
    p.box('brass', x, y - 0.24, z, 1.24, 0.68, 1.25);
    p.box('cream', x, 5.13, z, 1.3, 0.49, 1.27);
    p.box('amber', x, y + 0.47, 12.28, 0.18, 3.25, 0.085);
    for (const a of [3.65, 8.82, 13.55]) {
      p.box('sand', s * a, -2, 10.54, 0.76, 8.42, 0.62);
      p.box('brass', s * a, 5.53, 10.55, 0.98, 0.25, 0.85);
    }
    p.box('ruby', s * 8.8, 3.96, 10.72, 9.23, 0.83, 0.19);
    p.box('gilt', s * 8.8, 4.79, 10.72, 9.23, 0.078, 0.23);
  }
  p.box('walnut', 0, 5.32, 11.47, 11.15, 1.62, 3.31);
  p.floor('sand', 0, 11.47, 11.15, 3.31, 5.31);
  p.sign('shandiz', 0, 5.47, 13.146, 7.18, 1.34);
  p.box('glow', 0, 5.28, 12.97, 10.92, 0.059, 0.08);
}
function chandelier(p, z) {
  p.rod('brass', [0,4.22,z], [0,6.59,z], 0.078);
  p.lathe('gilt', 0, z, 4.01, [[0.08,0],[0.48,0.28],[0.16,0.59],[0.21,1.52],[0.61,1.71]], 12);
  for (let j = 0; j < 12; j++) {
    const t = j * tau / 12;
    const at = (r, y) => [r * Math.sin(t), y, z + r * Math.cos(t)];
    beam(p, 'brass', at(0.13, 4.78), at(1, 4.39), 0.064);
    beam(p, 'gilt', at(1, 4.39), at(1.38, 4.76), 0.064);
    const [x, y, v] = at(1.38, 4.76);
    p.lathe('glow', x, v, y, [[0.09,0],[0.17,0.28],[0.1,0.36],[0,0.42]], 6);
    p.rod('frost', at(1, 4.39), at(1, 3.82 + 0.18 * (j % 2)), 0.062, 0.017, 4);
    p.rod('glow', at(0.28, 5.67), at(1.38, 4.76), 0.019, 0.029, 4);
  }
  p.floor('lampPool', 0, z, 14, 11.6, 0.159);
}
function dinner(p, x, z, length) {
  // Split the long banquet at the joins in the tablecloth; the grade falls
  // almost a metre along the centre table. Settings stay on their own leaf.
  const leaves = Math.round(length / 2.4);
  for (let j = 0; j < leaves; j++) {
    const v = z - length / 2 + 1.2 + j * 2.4, y = p.base(x, v);
    p.box('walnut', x, y - 0.17, v, 0.87, 0.91, 1.6);
    p.box('cream', x, y + 0.58, v, 1.44, 0.21, 2.398);
    p.box('gilt', x, y + 0.796, v, 0.22, 0.016, 2.395);
    for (const s of sides) for (const t of sides) {
      const u = x + s * 1.095, w = v + 0.57 * t, base = p.base(u, w);
      p.box('walnut', u, base - 0.08, w, 0.39, 0.51, 0.41);
      p.box('espresso', u, base + 0.43, w, 0.54, 0.095, 0.59);
      p.box('brass', u + s * 0.27, base + 0.36, w, 0.088, 0.73, 0.61);
      p.box('walnut', u + s * 0.318, base + 0.51, w, 0.021, 0.49, 0.47);
      p.disc('milk', x + s * 0.45, w, y + 0.79, 0.195, 0.195, 0.024, 8);
      p.box('ruby', x + s * 0.44, y + 0.82, w, 0.182, 0.04, 0.089);
    }
    if (x === 0) {
      p.disc('milk', x, v, y + 0.814, 0.29, 0.38, 0.028, 12);
      for (let i = -2; i <= 2; i++) {
        const k = v + i * 0.109;
        p.box('wood', 0, y + 0.846, k, 0.21, 0.065, 0.095);
        p.box('sand', 0.15, y + 0.866, k, 0.126, 0.035, 0.04);
        p.box('cherry', -0.17, y + 0.844, k, 0.072, 0.081, 0.074);
      }
    }
  }
  p.floor('shadow', x, z, 5.4, length + 2.3, 0.133);
}
export function diningRoom(p) {
  // The small dark inserts between the cream floor tiles continue down
  // both aisles, even where the terrain triangulation changes direction.
  for (const s of sides) for (let j = -5; j <= 5; j++) for (let i = 0; i < 3; i++) {
    const x = s * (3.2 + i * 1.6), z = j * 1.6, y = 0.109;
    p.quad('pavers', [x-0.18,y,z], [x,y,z+0.18], [x+0.18,y,z], [x,y,z-0.18], 0.09, 0.09);
  }
  for (const s of sides) {
    const x = s * 13.4;
    for (let i = -2; i <= 2; i++) {
      const z = i * 4.06;
      p.box('cream', x, -1.61, z, 0.57, 8.01, 0.74);
      p.box('sand', x, 5.49, z, 0.81, 0.49, 1.06);
      p.box('brass', x - s * 0.34, 3.62, z, 0.48, 0.19, 0.64);
      for (const t of sides) p.disc('glow', x - s * 0.48, z + t * 0.2, 3.77, 0.085, 0.085, 0.43, 6);
      if (i === 2) continue;
      const h = p.base(x, z) + 1.34;
      p.box('brass', x + s * 0.19, h, z + 2.03, 0.12, 2.28, 3.07);
      p.picture(1, [x + 0.11 * s, z + 2.03 - 1.4 * s],
        [x + 0.11 * s, z + 2.03 + 1.4 * s], h + 0.11, 2.06);
    }
    for (const a of [5.82, 11.98]) {
      p.box('sand', s * a, 6.16, 0, 0.79, 0.5, 20.83);
      p.box('glow', s * a, 6.1, 0, 0.142, 0.07, 20.5);
    }
    p.box('ruby', 7.8 * s, -1.51, -10.26, 6.34, 7.91, 0.19);
    for (let i = -4; i <= 4; i++)
      p.box('walnut', 7.8 * s + i * 0.71, -1.5, -10.11, 0.29, 7.86, 0.12);
  }
  p.sign('shandiz', 0, 2.11, -10.33, 7.26, 1.74);
  p.sign('grill', 0, 1.25, -10.32, 3.73, 0.76);
  for (const z of [-5.14, 1.95]) chandelier(p, z);
  for (const table of banquets) dinner(p, ...table);
}

export function asia(p) {
  room(p, 5.05, 'cream', 'brass');
  p.upper('petrol', 0, 5.06, 0, 37.47, 11.82, 13.8, 4);
  p.upper('smoke', 8, 18.9, -0.16, 20.92, 11, 3.17, 1);
  for (const y of [5.05, 8.5, 11.95, 15.4, 18.85])
    p.box('sand', 0, y, 0, 37.8, 0.24, 12.42);
  for (let i = 0; i <= 12; i++) {
    const x = -18.6 + i * 3.1;
    p.box('cream', x, 5.25, 6.19, 0.37, 13.68, 0.53);
    p.box('brass', x, 5.25, 6.473, 0.064, 13.68, 0.066);
  }
  // A deep pointed frame in front of the projecting brass screen.
  for (const s of sides) {
    const x = 7.5 + 2.65 * s;
    p.box('jade', x, -1.24, 6.2, 1, 8.71, 0.73);
    p.box('gilt', x, 1.59, 6.59, 0.47, 5.86, 0.055);
    for (let j = 0; j < 3; j++)
      beam(p, j % 2 ? 'glow' : 'jade', [x + s * 0.42, 7.1 + j * 0.24, 6.65],
        [7.5, 9.43 + j * 0.24, 6.65], 0.21, 0.24);
  }
  p.sign('asia', 7.5, 4.08, 6.739, 6.59, 1.74);
  p.sign('rugs', -6, 3.17, 6.18, 5.63);
  p.sign('brass', 14.7, 3.17, 6.18, 5.63);
}
export function gallery(p) {
  for (let i = 0; i < 10; i++) {
    const x = -16.7 + 3.7 * i, y = p.base(x, -5.43);
    p.box('walnut', x, y - 0.42, -5.42, 3.61, 0.99, 0.84);
    p.box('glow', x, 4.66, -4.85, 3.08, 0.109, 0.16);
    if (i < 8) {
      const w = i % 2 ? 3.31 : 2.48;
      p.sign(0, x, y + 0.59, -5.18, w, 3.35);
      p.box('brass', x, y + 3.95, -5.2, 3.42, 0.08, 0.13);
    }
  }
  p.sign('brass', 14.4, 2.6, -5.23, 6);
  for (const x of rugTables) {
    const y = p.base(x, 0);
    p.box('walnut', x, y - 0.23, 0, 3.8, 0.81, 1.78);
    for (let i = 0; i < 4; i++) {
      p.box(['sage','ruby','jade','ink'][i], x, y + 0.59 + i * 0.088, 0, 3.73 - i * 0.075, 0.084, 1.7);
      p.box('gilt', x, y + 0.598 + i * 0.088, 0.85, 3.51 - i * 0.075, 0.013, 0.018);
    }
    for (let i = 0; i < 6; i++) {
      const u = x + (i - 2.5) * 0.66;
      const h = p.base(u, 5.11), l = 1.63 + (i % 3) * 0.39;
      p.disc(['jade','ruby','ink'][i % 3], u, 5.11, h - 0.14, 0.3, 0.3, l, 9);
      for (const delta of [0.26, l - 0.39, l - 0.22])
        p.disc('gilt', u, 5.11, h + delta, 0.308, 0.308, 0.046, 9);
    }
  }
  for (const z of [0, 4.98]) {
    const y = p.base(14, z);
    p.box('jade', 14, y - 0.31, z, 5.31, 1.13, 1.53);
    for (let i = -3; i <= 3; i++) {
      const x = 14 + i * 0.71;
      p.lathe(i % 2 ? 'copper' : 'gilt', x, z, y + 0.81,
        [[0.25,0],[0.15,0.11],[0.29,0.29],[0.26,0.47],[0.085,0.56],[0.087,0.76],[0.19,0.84]], 10);
    }
    p.box('clear', 14, y + 0.826, z, 5.26, 0.96, 1.49);
  }
  for (const x of [-14, -6, 2, 10, 16]) {
    p.box('iron', x, 4.91, 0, 0.15, 0.14, 11.89);
    for (const z of [-3, 0, 3]) p.disc('glow', x, z, 4.69, 0.254, 0.254, 0.23, 8);
    p.floor('lampPool', x, 0, 11, 12, 0.146);
  }
}
