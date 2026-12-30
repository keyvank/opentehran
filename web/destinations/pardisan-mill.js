import * as T from '../vendor/three.module.min.js';
import { height } from '../terrain.js';
import { tau } from '../plaza.js';
import { mill, crossing } from './pardisan-plan.js';
import { Sector, both, oak, iron, bark, cream } from './pardisan-kit.js';

const { cos, sin } = Math;
const wheelX = 0.62, wheelY = 2.48, wheelZ = -2.95;

function wheel(b) {
  const p = (a, r, z) => [r * cos(a), r * sin(a), z];
  for (let j = 0; j < 24; j++) {
    const a = j * tau / 24, c = a + tau / 24;
    for (const s of both) {
      const z = 0.43 * s;
      b.quad(bark, p(a, 1.53, z), p(c, 1.53, z), p(c, 1.94, z), p(a, 1.94, z));
      b.quad(oak, p(a, 1.54, z + 0.02), p(c, 1.54, z + 0.02),
        p(c, 1.64, z + 0.02), p(a, 1.64, z + 0.02));
      if (j % 3 === 0) {
        b.rod(bark, [0, 0, z * 0.86], p(a, 1.74, z * 0.87), 0.105, 0.064, 5);
        b.rod(iron, p(a, 1.74, z), p(a, 1.74, z + 0.065), 0.049, 0.049, 5);
      }
    }
    b.quad(j % 2 ? oak : bark, p(a, 1.62, -0.45), p(a, 1.62, 0.45),
      p(a + 0.15, 2, 0.45), p(a + 0.15, 2, -0.45));
    b.quad('#512f26', p(a, 1.54, -0.43), p(c, 1.54, -0.43),
      p(c, 1.54, 0.43), p(a, 1.54, 0.43));
  }
  b.rod(iron, [0, 0, -0.56], [0, 0, 0.58], 0.27, 0.27, 9);
  b.ball(oak, 0, 0, 0.55, 0.23, 0.23, 0.11, 8);
}

function pond(b) {
  // The wheel and waterline stay level, with the down-slope lip buried
  // in stone. The step tops follow the curved gap through the collision.
  b.lathe('#547d80', 0, 0, 0, [[7.71, -0.5], [7.71, 0.47]], 40, 4.8 / 7.71);
  b.disc('#407d78', 0, 0, 0.36, 7.7, 4.8, 0.053, 40);
  for (let i = 0; i < 53; i++) {
    const a = i * tau / 53, x = 7.75 * cos(a), z = 4.81 * sin(a);
    if (Math.abs(z - crossing(x)) < 1.24) continue;
    b.rock(x, 0.05, z, 0.77, 0.57 + 0.11 * sin(i * 5), 0.62, i % 3 ? '#af9d89' : '#84786a');
  }
  for (let i = -6; i <= 6; i++) {
    const x = i * 1.24, z = crossing(x);
    b.disc(i % 2 ? '#c1ab94' : '#cbb89c', x, z, 0.34, 0.65, 0.86, 0.17, 7);
    b.disc('#e3d1ae', x, z, 0.5, 0.63, 0.82, 0.038, 7);
  }
  for (let i = 0; i < 8; i++) {
    b.rock(1.43 * sin(2.4 * i) + 1.8, 0.29 * i, -4.85, 1.2, 1.11 + 0.32 * i, 0.96, i % 2 ? '#8a857a' : '#a9a397');
  }
  b.rod(iron, [wheelX, wheelY, -5.23], [wheelX, wheelY, wheelZ], 0.14);
  b.beam(oak, [2.41, 5.12, -4.6], [-0.38, 4.85, wheelZ], 0.46, 0.23);
  for (let i = 0; i < 4; i++) {
    const z = wheelZ - 0.2 + i * 0.115;
    b.rod('spray', [-0.38, 4.86, z], [-0.86, 4.39, z], 0.054, 0.041, 4);
    b.rod('spray', [-0.86, 4.39, z], [-1.34, 2.6, z], 0.041, 0.026, 4);
    b.rod('spray', [-1.34, 2.6, z], [-1.53, 0.42, z], 0.026, 0.049, 4);
  }
  for (let j = 0; j < 3; j++) b.ring('spray', -1.53, wheelZ, 0.433 + j * 0.006,
    0.33 + j * 0.3, 0.25 + j * 0.19, 0.035, 18);

  b.at(6.2, 0, -6.1, -0.14, () => {
    b.box('#b67c5f', 0, -0.6, 0, 4, 3.26, 3.22);
    for (const s of both) {
      b.quad('#c05435', [0, 3.77, -2.07], [0, 3.77, 2.07], [2.5 * s, 2.43, 2.07], [2.5 * s, 2.43, -2.07]);
      b.quad('#c68f6b', [0, 3.77, s * 1.61], [2 * s, 2.63, s * 1.61],
        [0, 2.63, s * 1.61], [0, 3.77, s * 1.61]);
      for (let j = -9; j <= 9; j++) b.rod('#a4412d', [0, 3.77, j * 0.22], [2.5 * s, 2.43, j * 0.22], 0.072, 0.072, 5);
    }
    b.box(bark, 0, 0.95, 1.64, 1.04, 1.21, 0.12);
    for (const s of both) b.box('#294b53', s * 0.219, 1.06, 1.72, 0.35, 0.96, 0.059);
    b.box(cream, 0, 0.91, 1.64, 1.31, 0.09, 0.35);
  });
}

export function waterMill(sector, root, materials) {
  sector.add(mill, pond, true);
  sector.add(mill, b => {
    b.board('mill', -5.5, 5.8, 2.87);
    b.lantern(-8.23, 6.26, true);
    b.lantern(8.7, 5.1, true);
    for (const s of both) {
      b.patch(s * 6.5, 3.63, 1.41, 44, '#f4cb48');
      b.tree(11 * s, -3, 7.4, 'plane');
      for (let i = 0; i < 8; i++) {
        const x = s * (4 + i * 1.8);
        b.tree(x, -10.8 + 0.22 * x + 0.7 * sin(i * 4.6), 4.6 + i % 5, i % 3 ? 'cypress' : 'plane');
      }
      b.road([s * 8, 0.61], [s * 12, 9], 3.4, 0.073, 'walk');
    }
    b.road([-16, 10.3], [13, 10.3], 5.2, 0.078, 'walk');
  });
  const pivot = new T.Group(), moving = new Sector();
  moving.add([0, 0, 0], wheel, 'local');
  moving.finish(pivot, materials);
  pivot.position.set(mill[0] + wheelX, height(...mill) + wheelY, mill[1] + wheelZ);
  root.add(pivot);
  return t => { pivot.rotation.z = t * 0.34; };
}
