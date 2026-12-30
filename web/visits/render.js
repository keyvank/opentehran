import { Group } from '../vendor/three.module.min.js';
import { plaque } from '../architecture.js';
import { Plaza } from '../plaza.js';
import { Batch, mats } from '../scenery.js';
import { groundGroup, height } from '../terrain.js';

function model({ site, draw }) {
  const { x, z, angle, level } = site;
  const c = Math.cos(angle), s = Math.sin(angle), datum = height(x, z);
  const group = new Group(), body = new Group(), planting = new Batch();
  group.name = site.name;
  group.position.set(x, 0, z);

  // Grove adds the world origin and samples ground at every trunk. It
  // doesn't inherit a parent's rotation or elevation. Bare trees root in
  // the terrain, while explicit bases can be on a level terrace or roof.
  class Garden extends Plaza {
    tree(u, v, h, kind, base) {
      const a = u * c - v * s, b = u * s + v * c;
      if (level && base !== undefined) base += datum - height(x + a, z + b);
      planting.tree(a, b, h, kind, base);
    }
  }
  const batch = new Garden({}); // Plaza initializes its own scratch solids.
  draw(batch, (u, y, v, w, h, fa, en, bg, fg, yaw = 0) => {
    const m = plaque(body, 0, 0, 0, w, h, fa, en, bg, fg);
    m.geometry.rotateY(yaw).translate(u, y, v);
    m.userData.ownLabel = true;
  });
  batch.finish(body);
  planting.finish(group);
  groundGroup(group, x, z, [mats.shadow]);

  // Rotate first so every sample, including each corner of a long sign,
  // uses its final world coordinates. Split paving across terrain seams.
  for (const mesh of body.children) mesh.geometry.rotateY(-angle);
  if (level) body.position.y = datum;
  else groundGroup(body, x, z, [mats.pavers, mats.poolTile, mats.lampPool]);
  group.add(body);
  return group;
}

function release(group) {
  group.removeFromParent();
  group.traverse(m => {
    m.geometry?.dispose();
    if (m.userData.ownLabel) {
      m.material.map.dispose();
      m.material.dispose();
    }
  });
}

const reach = 390;
function near([l, t, r, b], x, z, margin) {
  return x >= l - margin && z >= t - margin && x <= r + margin && z <= b + margin;
}

export function build({ scene }, parts) {
  const loaded = new Map();
  function update(x, z) {
    for (const [part, entry] of loaded) {
      const visible = near(part.bounds, x, z, reach);
      if (visible && !entry.group) {
        entry.group = model(entry.module);
        scene.add(entry.group);
      }
      if (!entry.group) continue;
      entry.group.visible = visible;
      if (!visible && !near(part.bounds, x, z, reach + 140)) {
        release(entry.group);
        entry.group = null;
      }
    }
    return false; // Static scenery; the shared grove animates its foliage.
  }
  update.prepare = async ([x, z]) => {
    // Cover a full street cell of movement before the next prepare. Import
    // never touches the scene, even if a jump supersedes this one.
    await Promise.all(parts.map(async part => {
      if (loaded.has(part) || !near(part.bounds, x, z, reach + 384)) return;
      const module = await import(`./${part.id}.js`);
      if (!loaded.has(part)) loaded.set(part, { module });
    }));
  };
  return update;
}
