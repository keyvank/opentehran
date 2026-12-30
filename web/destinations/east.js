import * as T from '../vendor/three.module.min.js';
import { gardens } from './east-plan.js';
import { layout } from './east-layout.js';
import { Field, palette, fixtures } from './east-kit.js';
import { forest, flock, panorama } from './east-forest.js';
import { city } from './east-parks.js';

const builders = { ...fixtures, ...forest, ...city };

function plant(g, materials) {
  const b = new Field(g);
  const { items, paths } = layout(g);
  const group = new T.Group();
  group.name = g.place[0];
  group.position.set(g.x, b.base, g.z);
  group.rotation.y = -g.a;
  const hill = ['hesar', 'west', 'cycle', 'summit'].includes(g.id);
  if (hill) {
    // The local packet has no park surface along much of the Sorkheh Hesar
    // trail. Irregular dry grass edge, below the mapped streets and walks.
    const r = g.id === 'cycle' ? 35 : 72;
    const p = i => {
      const t = i * Math.PI / 14, q = r * (1 + 0.09 * Math.cos(5 * t) + 0.06 * Math.sin(9 * t));
      return [q * Math.cos(t), 0.016, q * Math.sin(t)];
    };
    for (let j = 0; j < 28; j++) {
      const a = p(j), c = p(j + 1);
      b.quad('_soil', a, c, [0, 0.016, 0], [0, 0.016, 0]);
      b.parts._soil.uv.splice(-8, 8, a[0] / 5, a[2] / 5, c[0] / 5, c[2] / 5, 0, 0, 0, 0);
    }
  }
  const surface = g.id === 'cycle' ? '_street' : '_trail';
  for (const [width, points] of paths) b.ribbon(surface, width, points);
  let flight;
  for (const [kind, ...args] of items) {
    if (kind === 'flight') flight = flock(group, materials, ...args);
    else builders[kind](b, ...args);
  }
  b.emit(group, materials);
  const horizon = g.id === 'bam' || g.id === 'summit' ? panorama(group, g) : null;
  return { group, flight, horizon };
}

// Draw only the local cluster. A wider eviction radius keeps a back-and-forth
// stroll from rebuilding a garden; only the sign texture is unique per site.
export function build(game) {
  let materials;
  const loaded = new Map();
  return (x, z, timeMs) => {
    let active = false;
    for (const g of gardens) {
      const d = (x - g.x) ** 2 + (z - g.z) ** 2;
      let site = loaded.get(g);
      if (!site) {
        if (d > 320 ** 2) continue;
        site = plant(g, materials ??= palette());
        game.scene.add(site.group);
        loaded.set(g, site);
      }
      const { group, flight, horizon } = site;
      group.visible = d <= 320 ** 2;
      if (horizon && group.visible) horizon(Math.sqrt(d));
      if (d > 610 ** 2) {
        game.scene.remove(group);
        group.traverse(m => {
          m.geometry?.dispose();
          if (m.userData.panorama) {
            m.material.map.dispose();
            m.material.dispose();
          }
        });
        group.userData.sign?.map.dispose();
        group.userData.sign?.dispose();
        loaded.delete(g);
      } else if (group.visible && flight) {
        const animate = d < 110 ** 2;
        flight(animate ? timeMs : null);
        if (animate) active = true;
      }
    }
    return active;
  };
}
