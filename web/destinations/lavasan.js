import * as T from '../vendor/three.module.min.js';
import { stops } from './lavasan-plan.js';
import { Valley, palette, garden } from './lavasan-craft.js';
import { jet } from './lavasan-jet.js';
import { shore, cycle } from './lavasan-shore.js';
import { villa, cafe } from './lavasan-town.js';

const builders = { jet, shore, cycle, villa, cafe };

function visit(g, materials) {
  const b = new Valley(g);
  const group = new T.Group();
  group.name = g.place[0];
  group.position.set(g.x, b.base, g.z);
  group.rotation.y = -g.a;
  const update = builders[g.id](b, group, materials);
  garden(b, group);
  b.emit(group, materials);
  return { group, update };
}

export function build(game) {
  const loaded = new Map();
  let materials;
  return (x, z, timeMs) => {
    let animated = false;
    for (const g of stops) {
      const d = (x - g.x) ** 2 + (z - g.z) ** 2;
      let site = loaded.get(g);
      if (!site) {
        if (d > 320 ** 2) continue;
        site = visit(g, materials ??= palette());
        game.scene.add(site.group);
        loaded.set(g, site);
      }
      site.group.visible = d <= 320 ** 2;
      if (d > 640 ** 2) {
        game.scene.remove(site.group);
        site.group.traverse(m => m.geometry?.dispose());
        loaded.delete(g);
      } else if (site.group.visible && site.update) {
        const near = d < 105 ** 2;
        site.update(near ? timeMs : 0);
        if (near) animated = true;
      }
    }
    if (loaded.size) {
      const sky = game.scene.userData.sky;
      materials.pane.emissiveIntensity = sky === 'night' ? 0.88 : sky === 'sunset' ? 0.32 : 0;
      materials.lettering.emissiveIntensity = sky === 'night' ? 0.57 : 0.17;
    }
    return animated;
  };
}
