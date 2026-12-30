import * as T from '../vendor/three.module.min.js';
import { mats, lambert } from '../scenery.js';
import { Plaza } from '../plaza.js';
import { plaque } from '../architecture.js';
import { groundGroup, height } from '../terrain.js';
import { layout, stops, world } from './narmak-plan.js';
import { garden } from './narmak-gardens.js';
import { civic } from './narmak-civic.js';
import { shops } from './narmak-shops.js';

// Keep the enamel, paint and wood palette in one vertex-colour draw per
// batch. Textured surfaces keep their shared materials and metre-scaled UVs.
const paint = lambert(0xffffff, null, { vertexColors: true });
const enamel = new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide });
function combine(b, keys, target) {
  const layer = { pos: [], idx: [], uv: [], tint: [] };
  for (const key of keys) {
    const data = b.parts[key];
    const { r, g, b: blue } = mats[key].color;
    const first = layer.pos.length / 3;
    for (let i = 0; i < data.pos.length; i += 3) {
      layer.pos.push(data.pos[i], data.pos[i + 1], data.pos[i + 2]);
      layer.tint.push(r, g, blue);
    }
    for (const i of data.uv) layer.uv.push(i);
    for (const i of data.idx) layer.idx.push(i + first);
    delete b.parts[key];
  }
  if (layer.pos.length) b.parts[target] = layer;
}

function finish(b, parent) {
  const flat = Object.keys(b.parts).filter(k => {
    const m = mats[k];
    return m.isMeshLambertMaterial && !m.map && !m.transparent && !m.emissive.getHex();
  });
  combine(b, flat, 'white');
  combine(b, Object.keys(b.parts).filter(k => ['light', 'goldLight', 'fluorescent'].includes(k)), 'goldLight');
  b.finish(parent);
  for (const m of parent.children) {
    if (m.material === mats.white) m.material = paint;
    if (m.material === mats.goldLight) m.material = enamel;
    if ([paint, mats.bond, mats.faience, mats.carved].includes(m.material)) m.castShadow = true;
  }
}

class Court extends Plaza {
  labels = [];
  motion = [];
  sign(x, y, z, w, h, fa, en, bg = '#103c58', yaw = 0) {
    this.labels.push([x, y, z, w, h, fa, en, bg, yaw]);
  }
  rig(x, y, z, draw, animate) {
    const pivot = new T.Group(), b = new Plaza({});
    draw(b);
    finish(b, pivot);
    pivot.position.set(x, y, z);
    this.motion.push({ pivot, animate, y });
  }
}

function furniture(b, q) {
  for (const [type, x, z, h] of layout(q).furniture) {
    if (type === 'sign') {
      for (const s of [-1, 1]) {
        b.box('slate', x + s * 1.05, 0.1, z, 0.08, 1.92, 0.08);
        b.ball('goldLight', x + s * 1.05, 2.03, z, 0.07);
      }
      b.box('ivory', x, 1.12, z, 2.77, 0.85, 0.16);
      const name = typeof q.id === 'number' ? 'Narmak  •  ' + q.id : q.place[0];
      b.sign(x, 1.54, z + 0.09, 2.69, 0.76, q.place[1], name, '#184372');
    } else if (type === 'lamp') b.lamp(x, z, 3.35);
    else if (type === 'bench') b.bench(x, z, h * Math.PI / 2);
    else b.tree(x, z, h, type, 0.12);
  }
}

function make(q) {
  const group = new T.Group(), b = new Court({});
  group.name = 'Narmak · ' + q.place[0];
  furniture(b, q);
  if (typeof q.id === 'number') garden(b, q);
  else if (q.place[4] === 'shop' || ['kian', 'kabab'].includes(q.id)) shops(b, q);
  else civic(b, q);
  finish(b, group);
  for (const m of group.children) m.geometry.rotateY(-q.angle);
  for (const t of group.userData.trees || []) {
    const [u, v] = t;
    t[0] = u * q.c - v * q.s;
    t[1] = v * q.c + u * q.s;
  }
  for (const [x, y, z, w, h, fa, en, bg, yaw] of b.labels) {
    const m = plaque(group, x * q.c - z * q.s, y, z * q.c + x * q.s,
      w, h, fa, en, bg, '#fff8df', yaw - q.angle);
    m.userData.ownLabel = true;
  }
  groundGroup(group, q.x, q.z, [mats.pavers, mats.walk, mats.porcelain, mats.grass,
    mats.shadow, mats.lampPool, mats.poolTile]);
  group.position.set(q.x, 0, q.z);
  const moving = new T.Group();
  moving.rotation.y = -q.angle;
  const { motion } = b;
  for (const { pivot } of motion) moving.add(pivot);
  group.add(moving);
  function tick(time, x, z) {
    const dx = x - q.x, dz = z - q.z;
    const u = q.c * dx + q.s * dz, v = q.c * dz - q.s * dx;
    let active = false;
    for (const { pivot, animate, y } of motion) {
      const p = pivot.position;
      p.y = y;
      if (animate(pivot, time, u, v) !== false) active = true;
      p.y += height(...world(q, p.x, p.z));
    }
    return active;
  }
  tick(0, -1000, -1000);
  return { group, tick };
}

function remove(scene, group) {
  scene.remove(group);
  group.traverse(m => {
    m.geometry?.dispose();
    if (m.userData.ownLabel) {
      m.material.map.dispose();
      m.material.dispose();
    }
  });
}

export function build({ scene }) {
  const models = new Map();
  return (x, z, timeMs) => {
    let animated = false;
    const sky = scene.userData.sky;
    enamel.color.setScalar(sky === 'night' ? 1.6 : sky === 'sunset' ? 1.18 : 0.84);
    for (const q of stops) {
      const range = Math.hypot(x - q.x, z - q.z) - Math.max(q.a, q.b);
      const reach = layoutRange(q);
      let model = models.get(q);
      if (!model) {
        if (range > reach) continue;
        model = make(q);
        models.set(q, model);
        scene.add(model.group);
      }
      if (range > reach + 145) {
        remove(scene, model.group);
        models.delete(q);
        continue;
      }
      model.group.visible = range <= reach;
      if (model.group.visible && range < 75 && model.tick(timeMs / 1000, x, z)) animated = true;
    }
    return animated;
  };
}

function layoutRange(q) {
  // Replacement buildings should already be present as the street comes
  // into view. A sheltered garden a few blocks away can stream much later.
  return typeof q.id === 'number' ? 160 : q.id === 'mini' || q.id === 'fadak' ? 225 : 355;
}
