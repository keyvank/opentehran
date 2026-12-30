import * as T from '../vendor/three.module.min.js';
import { beam } from '../architecture.js';
import { height } from '../terrain.js';
import { benches, trees, spans, halfSpan, world, c, s } from './vahdat-plan.js';
import { Venue, palette, both, north } from './vahdat-kit.js';
import { farhang } from './vahdat-stage.js';
import { foundation, opera } from './vahdat-gallery.js';

const { cos, sin, PI } = Math;

function garden(b) {
  for (const [i, [u, v]] of trees.entries()) {
    b.at(u, v);
    const pine = i % 4 === 1;
    const h = 7.4 + (i * 3.17) % 4.2, w = h * (pine ? .294 : .449);
    b.box('stone', 0, -.34, 0, 1.24, .81, 1.24);
    b.box('sand', 0, .45, 0, 1.32, .14, 1.32);
    b.box('leaf', 0, .59, 0, 1.21, .078, 1.21);
    b.rod('walnut', [0, .63, 0], [0, 3.49, 0], .14, .09, 6);
    for (const a of [.44, 2.01])
      b.wall(pine ? 'cypress' : 'plane', [-w * cos(a), -w * sin(a)], [w * cos(a), w * sin(a)], .49, h);
    for (let j = 0; j < 15; j++) {
      const a = j * 2.4, x = .49 * sin(a), z = .49 * cos(a);
      b.quad(j % 3 === 0 ? 'red' : 'mint', [x - .08, .68, z], [x, .68, z + .08],
        [x + .13, .85, z + .17], [x - .22, .84, z - .17]);
    }
    b.floor('shadow', 0, 0, w * 2.36, w * 2.36, .198);
  }
  for (const [u, v] of benches) {
    b.at(u, v, u > 69 ? -north : north);
    for (const k of both) b.box('ink', k * .74, .03, 0, .1, .52, .48);
    for (let i = 0; i < 4; i++) b.box('oak', 0, .55, -.225 + .15 * i, 2, .081, .127);
    for (const k of both) b.box('ink', k * .74, .62, -.246, .074, .57, .086);
    for (const y of [.84, 1.04]) b.box('walnut', 0, y, -.21, 2, .156, .08);
    b.floor('shadow', 0, 0, 2.94, 1.62, .2);
  }
}

function shahriyar(b) {
  b.at(69.5, 22);
  b.floor('walk', 0, 0, 9.56, 179, .13, 3.42);
  b.floor('pavers', 0, 0, 5.17, 179, .145, 3.26);
  for (const k of both)
    b.quad('score', [k * 2.61, .15, -89], [k * 3.24, .15, -89], [k * 3.24, .15, 89], [k * 2.61, .15, 89], 1, 49);
  // The paths into the sculpture court and out towards Farhang.
  b.at(0, 0);
  b.floor('walk', 50.6, 35, 5.9, 33, .122, 2.9);
  b.floor('pavers', 32.2, 77, 5.26, 89, .134, 3.3);
  b.floor('walk', 8, 97, 45, 6.4, .128, 3);
  b.floor('walk', -8.8, 84, 5.53, 26, .121, 3);
  b.floor('walk', 54.8, -30, 23.5, 4.23, .125, 3.27);
  b.floor('pavers', 43.9, -4, 4.37, 73, .134, 3.3);
  for (const [i, v] of spans.entries()) {
    b.at(69.5, v);
    // Warm Edison bulbs on a shallow cable, with circulating pairs of
    // festival playbills below. Only the two edge poles meet the pavement.
    const strand = x => [x, 5.16 + .0171 * x * x, 0];
    for (let j = 0; j < 16; j++) {
      const step = halfSpan / 8, x = (j - 8) * step, h = strand(x)[1] - .19;
      beam(b, 'black', strand(x), strand(x + step), .029, .028);
      if (j === 0) continue;
      b.box('ink', x, h, 0, .055, .19, .053);
      b.box(j % 4 ? 'bulb' : 'cool', x, h - .16, 0, .118, .175, .118);
    }
    for (const k of both) {
      const u = 69.5 + halfSpan * k;
      b.at(u, v);
      b.disc('stone', 0, 0, -.27, .253, .253, .74, 8);
      b.rod('ink', [0, .42, 0], [0, 6.48 + height(...world(69.5, v)) - b.base, 0], .106, .062, 7);
      b.box('brass', -.44 * k, 4.71, 0, .97, .088, .09);
      b.box('ink', -.82 * k, 4.73, 0, .54, .12, .51);
      b.box('bulb', -.82 * k, 4.627, 0, .41, .105, .41);
      b.floor('lampPool', -k * 2.48, 0, 12, 12, .213);
      if (i % 2 !== (k + 1) / 2) continue;
      b.at(u, v + 2.5, k * 1.05 + PI);
      b.box('stone', 0, -.27, 0, 1.67, .69, .53);
      b.box('brass', 0, .42, 0, 1.52, 2.91, .21);
      b.plate(8 + i % 4, 0, .509, .132, 1.37, 2.74);
      b.box('bulb', 0, 3.356, 0, 1.49, .063, .342);
      b.at(u, v + 2.5, k * 1.05);
      b.plate(8 + (i + 1) % 4, 0, .509, .132, 1.37, 2.74);
    }
    if (i === 2 || i === 8) {
      for (const angle of [PI, 0]) {
        b.at(69.5, v, angle);
        b.plate(2, 0, 3.77, .05, 3.67);
        for (const k of both) b.box('brass', k * 1.38, 4.69, .04, .037, .51, .045);
      }
    }
  }
}

function sculptureCourt(b) {
  b.at(-6.5, 56);
  b.floor('tiles', 0, -.5, 8.52, 42, .16, 2.74);
  b.disc('stone', 0, 0, -.62, 2.24, 2.24, 1.14, 24);
  b.ring('amber', 0, 0, .531, 2.2, 2.2, .071, 24);
  b.plate(3, 0, .184, 2.26, 1.27);
  // A pierced white shell: three arching bights built from twisted slats.
  // Keep the steel and copper pieces offset, in the gap between the two
  // existing pools rather than anywhere on the east-west hall approach.
  for (let i = 0; i < 3; i++) {
    const p = (t, r) => {
      const a = (i + t) * 2 * PI / 3, d = (1.72 + r * cos(PI * t)) * (1 - .41 * sin(PI * t));
      return [d * cos(a), .51 + (3.77 + r) * sin(t * PI), d * sin(a)];
    };
    for (let j = 0; j < 36; j++) {
      for (const k of both) {
        const a = p(j / 36, k * .38), d = p((j + 1) / 36, k * .38);
        beam(b, 'porcelain', a, d, .056, .076);
      }
      b.quad('porcelain', p(j / 36, -.38), p(j / 36, .38), p((j + .78) / 36, .38), p((j + .78) / 36, -.38));
    }
  }
  b.floor('lampPool', 0, 0, 9, 9, .234);
  b.floor('shadow', 0, 0, 6.7, 6.7, .206);
  b.at(-7, 41);
  b.box('ink', 0, -.42, 0, 2.17, 1.07, 2.17);
  for (let i = 0; i < 33; i++) {
    const p = (j, k) => [.74 * k * cos(j * .17), .64 + j * .112, .74 * k * sin(j * .17)];
    b.quad('copper', p(i, -1), p(i + 1, -1), p(i + 1, 1), p(i, 1));
    for (const k of both) beam(b, 'brass', p(i, k), p(i + 1, k), .061);
  }
  b.floor('lampPool', 0, 0, 6, 6, .211);
  b.at(-4.9, 67);
  b.disc('grey', 0, 0, -.2, .99, .99, .79);
  for (let i = -5; i <= 5; i++)
    b.rod(i % 2 ? 'brass' : 'ink', [0, .52, 0], [.17 * i, 3.2 + sin(i * .49), .025 * i], .062, .08);
  b.floor('lampPool', 0, 0, 5, 5, .213);
}

export function build(game) {
  const [sx, sz] = world(-17, 119);
  let root, materials;
  return (x, z, time) => {
    if (Math.abs(x - 1037) > 370 || Math.abs(z - 41) > 335) {
      if (root) root.visible = false;
      return false;
    }
    if (!root) {
      const b = new Venue();
      farhang(b);
      foundation(b);
      opera(b);
      sculptureCourt(b);
      shahriyar(b);
      garden(b);
      root = new T.Group();
      root.name = 'Vahdat · Shahriyar arts district';
      b.finish(root, materials = palette());
      game.scene.add(root);
    }
    root.visible = true;
    const sky = game.scene.userData.sky;
    const night = sky === 'night', dusk = sky === 'sunset';
    materials.windows.emissiveIntensity = night ? 1.09 : dusk ? .42 : .08;
    materials.wash.opacity = night ? .65 : dusk ? .38 : .14;
    // Only the velvet footlight cue changes continuously, and only while
    // the visitor can see the stage. All exterior pools follow the city sky.
    const near = Math.abs(c * (x - sx) + s * (z - sz)) < 28 &&
      Math.abs(c * (z - sz) - s * (x - sx)) < 7.8;
    materials.curtain.emissiveIntensity = (night ? 1.68 : 1.14) + (near ? .32 * sin(time * .0016) : 0);
    return near;
  };
}
