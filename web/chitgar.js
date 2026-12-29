import * as T from './vendor/three.module.min.js';
import { Batch, mats } from './scenery.js';
import { height } from './terrain.js';
import { Plaza, tau } from './plaza.js';
import { beam } from './architecture.js';
import { nearLake, level, lake, closest } from './chitgar-plan.js';
import { lakeSurface } from './chitgar-water.js';
import { promenade, skyline, shoreMaterials, finishShore } from './chitgar-shore.js';

const { sin, cos } = Math;
const sides = [-1, 1];

function wheel(parent) {
  const base = new T.Group(), rotor = new T.Group();
  base.position.set(-16360, height(-16360, -5432), -5432);
  base.rotation.y = -0.83;
  const b = new Plaza({}), frame = new Plaza({});
  frame.disc('porcelain', 0, 0, 0, 12, 9.2, 0.62);
  for (const i of sides) for (const k of sides) {
    frame.rod('ivory', [7.71 * i, 0.42, 4.12 * k], [0, 21, 2.67 * k], 0.49, 0.29, 10);
    frame.rod('teal', [1.71 * i, 16, 2.91 * k], [0, 3.2, 4.12 * k], 0.14);
    frame.box('stoneRose', 7.71 * i, 0.6, 4.12 * k, 1.52, 1.14, 1.71);
  }
  frame.rod('metal', [0, 21, -3.09], [0, 21, 3.09], 0.62);
  for (const i of sides) {
    frame.box('teal', i * 9.54, 0, 6.41, 3.32, 3.24, 2.87);
    frame.box('glass', i * 9.54, 0.95, 7.87, 2.68, 1.83, 0.22);
    frame.box('ivory', i * 9.54, 3.12, 6.41, 3.92, 0.31, 3.31);
    frame.box('goldLight', i * 9.54, 3.16, 8.11, 3.74, 0.086, 0.126);
  }
  for (let i = -3; i <= 3; i++) {
    const x = i * 6.86;
    frame.rod('teal', [x, 0, 14], [x, 4.71, 14], 0.057);
    if (i === 3) continue;
    for (let j = 0; j < 12; j++) {
      const p = k => [x + 6.86 * k / 12, 4.62 - 0.85 * sin(Math.PI * k / 12), 14];
      beam(frame, 'iron', p(j), p(j + 1), 0.023);
      frame.ball(j % 2 ? 'whiteLamp' : 'goldLight', ...p(j), 0.088, 0.13, 0.092, 6);
    }
  }
  frame.finish(base);
  const point = (t, r, z) => [r * cos(t), r * sin(t), z];
  const lights = ['goldLight', 'aquaLED', 'pinkLED', 'whiteLamp'];
  mats.aquaLED = new T.MeshBasicMaterial({ color: 0x59ddf6 });
  mats.pinkLED = new T.MeshBasicMaterial({ color: 0xff5478 });
  const cars = [];
  for (let j = 0; j < 24; j++) {
    const t = tau * j / 24, u = t + tau / 24;
    for (const s of sides) {
      for (const r of [16, 18.1])
        b.rod('ivory', point(t, r, s), point(u, r, s), 0.116);
      b.rod('steel', point(t, 16, s), point(u, 18.1, s), 0.065);
      b.rod('red', point(t, 1.21, s), point(t, 18.1, s), 0.085);
      b.rod(lights[j % 4], point(t, 1.34, s * 1.09), point(t, 16.3, s * 1.09), 0.061);
      b.rod(lights[j % 4], point(t, 18.24, s), point(u, 18.24, s), 0.071);
    }
    b.rod('iron', point(t, 18.1, -1.11), point(t, 18.1, 1.11), 0.089);
    const car = new T.Group(), booth = new Batch();
    booth.box(['red', 'teal', 'yellow', 'azure'][j % 4], 0, -2.6, 0, 1.93, 0.89, 1.69);
    booth.box('glass', 0, -1.72, 0, 1.84, 1.12, 1.6);
    booth.box('ivory', 0, -0.62, 0, 2.06, 0.18, 1.87);
    booth.box('metal', 0, -0.6, 0, 0.13, 0.62, 0.13);
    booth.finish(car);
    car.position.fromArray(point(t, 18.1, 0));
    rotor.add(car);
    cars.push(car);
  }
  b.ball('goldLight', 0, 0, 0, 1.79, 1.79, 2.24, 16);
  b.finish(rotor);
  rotor.position.y = 21;
  base.add(rotor);
  parent.add(base);
  return t => {
    rotor.rotation.z = t * 0.000063;
    for (const car of cars) car.rotation.z = -rotor.rotation.z;
  };
}

function islands(parent) {
  const q = new Plaza({});
  for (const [x, z, r] of [[-16904, -5514, 33], [-17377, -5507, 28], [-16550, -5147, 39]]) {
    q.disc('grass', x, z, 0.11, r, r, 0.055, 48);
    q.ring('pavers', x, z, 0.198, r * 0.77, r * 0.77, 2.96, 48);
    for (let i = 0; i < 18; i++) {
      const t = i * tau / 18, u = x + r * cos(t) * 0.83, v = z + r * sin(t) * 0.83;
      if (i % 3 === 1) q.lamp(u, v);
      else if (i % 3) q.tree(u, v, 4.56, 'plane', 0.18);
      else q.bench(u, v, t + tau / 4);
    }
    q.flagpole(x, z, 12, 2.88);
  }
  for (const i of sides) for (const s of sides) {
    q.box('ivory', -17358 + 3.24 * i, 0.19, -5498 + 3.24 * s, 0.52, 4.26, 0.52);
  }
  q.box('faience', -17358, 4.4, -5498, 7.56, 0.61, 7.56);
  q.lathe('azure', -17358, -5498, 4.97, [[3.5, 0], [3.1, 1.55], [2, 2.64], [0.71, 3.22], [0, 3.96]]);
  // The north adventure slides descend towards the lake.
  for (const x of [-17332, -17036]) {
    const z = x === -17332 ? -5698 : -5712;
    for (const i of sides) for (const j of sides) {
      q.box('steel', x + i * 3, 0, z + j * 2.6, 0.34, 17.6, 0.34);
      for (let h = 2; h <= 17; h += 4) {
        beam(q, 'metal', [x + i * 3, h - 2, z + j * 2.6], [x - i * 3, h + 2, z + j * 2.6], 0.12);
      }
    }
    q.box('teal', x, 16, z, 7.37, 0.52, 6);
    for (let i = -1; i <= 1; i++) for (let k = 0; k < 18; k++) {
      const p = j => [x + 2.11 * i + 25 * j / 18, 0.71 + 15.74 * (1 - j / 18) ** 2, z + 21 * j / 18];
      beam(q, ['azure', 'orange', 'red'][i + 1], p(k), p(k + 1), 1.49, 0.53);
    }
  }
  finishShore(q, parent);
}

function launch(tone, wake) {
  const b = new Plaza({}), boat = new T.Group();
  const rows = [[-3.1, 0.015, 0.98], [-1.52, 1.03, 0.63], [1.06, 1.18, 0.57], [2.77, 0.96, 0.55]];
  for (let j = 1; j < rows.length; j++) {
    for (const s of sides) {
      const p = (i, w, h) => [s * rows[i][1] * w, rows[i][2] * h, rows[i][0]];
      b.quad('ivory', p(j - 1, 0.64, -0.17), p(j, 0.64, -0.17), p(j, 1, 1), p(j - 1, 1, 1));
      b.quad(tone, p(j - 1, 1.018, 0.66), p(j, 1.018, 0.66), p(j, 1.018, 0.92), p(j - 1, 1.018, 0.92));
      b.quad('carved', p(j - 1, 1, 1), p(j, 1, 1), p(j, 0, 1), p(j - 1, 0, 1));
    }
  }
  b.box('metal', 0, -0.07, 2.85, 0.52, 0.98, 0.68);
  b.box('glass', 0, 0.65, -1.06, 1.89, 0.58, 0.17);
  for (const z of [-0.28, 1.47]) {
    b.box(tone, 0, 0.57, z, 1.83, 0.44, 0.32);
    if (wake) for (const s of sides) {
      b.box('orange', s * 0.46, 0.69, z - 0.21, 0.39, 0.62, 0.36);
      b.ball('umber', s * 0.46, 1.47, z - 0.21, 0.149, 0.18, 0.15);
    }
  }
  if (wake) for (const s of sides) {
    b.quad('spray', [s * 0.73, 0.037, 0], [s * 1.12, 0.12, 0], [s * 4.92, 0.051, 14], [s * 4.36, 0.052, 14]);
    for (let i = 0; i < 36; i++)
      b.ball('spray', s * (0.25 + 0.72 * sin(i * 35) + i * 0.043), 0.08 + 0.21 * sin(i),
        2.31 + i * 0.24, 0.235, 0.24, 0.54, 4);
  }
  b.finish(boat);
  return boat;
}

function boats(parent) {
  const moored = [];
  for (const [path, sign, n] of [[lake.piers[2], 1, 8], [lake.piers[3].slice(1), -1, 5]]) {
    const [x, z] = path[0], [u, v] = path.at(-1);
    const length = Math.hypot(u - x, v - z);
    const dx = (u - x) / length, dz = (v - z) / length;
    for (let i = 0; i < n; i++) {
      const step = (i + 1) * length / (n + 1);
      const a = x + step * dx - sign * 5.34 * dz;
      const c = z + step * dz + sign * 5.34 * dx;
      if (lake.piers.some(line => closest(line, a, c).distance < 3.2)) continue;
      const boat = launch(['red', 'azure', 'orange'][i % 3], false);
      boat.position.set(a, level + 0.12, c);
      boat.rotation.y = Math.atan2(sign * dz, -sign * dx);
      moored.push(boat);
      parent.add(boat);
    }
  }
  const course = boatCourse();
  const launches = ['red', 'azure', 'teal'].map(k => launch(k, true));
  parent.add(...launches);
  return t => {
    moored.forEach((v, i) => { v.rotation.z = 0.032 * sin(t * 0.0014 + i * 1.63); });
    launches.forEach((v, i) => {
      const f = (t / 246000 + i / 3) % 1;
      const dir = course.getTangentAt(f);
      v.position.copy(course.getPointAt(f));
      v.rotation.set(-0.027 + 0.014 * sin(t * 0.005), Math.atan2(-dir.x, -dir.z), 0.015 * sin(t * 0.002), 'YXZ');
    });
  };
}

export function boatCourse() {
  // Pass west of the narrow eastern peninsula before turning for Bamland.
  return new T.CatmullRomCurve3([
    [-17412, -5147], [-17302, -5321], [-17026, -5396], [-16576, -5352],
    [-16515, -5360], [-16640, -5290], [-16742, -5120], [-16650, -4960],
    [-16332, -4874], [-16366, -4653], [-16662, -4607], [-17138, -4791],
  ].map(([x, z]) => new T.Vector3(x, level + 0.132, z)), true);
}

function jets(parent) {
  const positions = [], seeds = [];
  for (let i = 0; i < 11; i++) {
    const x = -17253 + 19.34 * i, z = -5544 + 0.109 * (x + 17253);
    for (let j = 0; j < 900; j++) {
      positions.push(x, level + 0.12, z);
      seeds.push((j * 0.618) % 1, (j * 2.4) % tau, 0.62 + 0.45 * sin(j * 17.89));
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  g.setAttribute('seed', new T.Float32BufferAttribute(seeds, 3));
  const clock = { value: 0 };
  const m = new T.ShaderMaterial({
    uniforms: { clock }, transparent: true, depthWrite: false,
    vertexShader: `
      uniform float clock;
      attribute vec3 seed;
      void main() {
        float s=fract(seed.x+clock*(.73+.3*seed.z));
        float a=seed.y;
        float r=.25+s*(2.88-1.42*seed.z);
        vec3 p=position+vec3(r*cos(a),5.24*s*(1.-s)*seed.z,r*sin(a));
        vec4 v=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*v;
        gl_PointSize=clamp(99./max(1.,-v.z),.75,4.);
      }`,
    fragmentShader: `
      void main(){
        float fade=1.-smoothstep(.15,.5,length(gl_PointCoord-.5));
        gl_FragColor=vec4(.8,.96,1.,.51*fade);
      }`,
  });
  parent.add(new T.Points(g, m));
  return t => { clock.value = t / 1000; };
}

export function chitgar(game) {
  let update;
  const group = new T.Group();
  game.scene.add(group);
  function build() {
    shoreMaterials();
    const city = skyline(group);
    const walk = promenade(group, game);
    islands(group);
    const rotate = wheel(group), sail = boats(group), spray = jets(group);
    group.traverse(o => o.layers.enable(2));
    const reflect = lakeSurface(game, group);
    return (x, z, t) => {
      city(x, z);
      walk(x, z, t);
      rotate(t);
      sail(t);
      spray(t);
      reflect(t);
    };
  }
  return (x, z, t) => {
    group.visible = nearLake(x, z, 334);
    if (!group.visible) return false;
    update ??= build();
    const margin = Math.max(0, -17615 - x, x + 16000, -5700 - z, z + 4310);
    game.scene.fog.density = 0.00084 + 0.00336 * Math.min(1, margin / 334);
    update(x, z, t);
    return true;
  };
}
