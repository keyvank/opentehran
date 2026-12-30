import { sites } from './bahman-plan.js';
import { Yard, palette } from './bahman-kit.js';
import { works, north, rotunda, mosque, hall } from './bahman-culture.js';
import { lotus, passage, market, grill, restaurant, bookshop, rugs } from './bahman-trades.js';
import { court, stadium, tennis, lido, zur } from './bahman-sports.js';
import { furnish, garden } from './bahman-gardens.js';

const builders = {
  works, north, rotunda, mosque, lotus, tennis, bookshop, rugs, lido, zur,
  amini: hall, house: hall, mehr: hall, motahari: hall, stage: hall,
  hatami: passage, madaen: passage, boutique: passage,
  bazaar: market, misagh: market, grill, food: grill, yas: grill,
  dining: restaurant, wood: restaurant, shohada: court, fadak: court,
  field: stadium, ground: stadium,
  tea: garden, jav: garden, jangal: garden, shahrivar: garden,
  mina: garden, besat: garden, february: garden,
};

function create(q, local) {
  const b = new Yard(q, local);
  builders[q.id](b);
  furnish(b);
  return { group: b.place(), motion: b.motion };
}

export function build(game) {
  const active = new Map(), local = palette();
  const range = game.software || game.mobile ? 130 : 196;
  return (x, z, timeMs) => {
    let animated = false;
    const sky = game.scene.userData.sky;
    local.glass.emissiveIntensity = sky === 'night' ? 0.58 : sky === 'sunset' ? 0.21 : 0.01;
    for (const q of sites) {
      const d = Math.hypot(x - q.x, z - q.z) - q.radius;
      let model = active.get(q);
      if (d > (q.radius < 22 ? range*0.64 : range)) {
        if (!model) continue;
        model.group.visible = false;
        // Release meshes and sign sheets on long trips, not when crossing
        // the visibility boundary on foot. Shared textures stay with the city.
        if (d > range + 410) {
          game.scene.remove(model.group);
          model.group.traverse(m => {
            if (!m.isMesh) return;
            m.geometry.dispose();
            if (m.userData.ownSheet) {
              m.material.map.dispose();
              m.material.dispose();
            }
          });
          active.delete(q);
        }
        continue;
      }
      if (!model) {
        model = create(q, local);
        active.set(q, model);
        game.scene.add(model.group);
      }
      model.group.visible = true;
      for (const [pivot, move, a, b] of model.motion) {
        if (!pivot.visible || Math.hypot(x - a, z - b) > 85) continue;
        move(timeMs * 0.001);
        animated = true;
      }
    }
    return animated;
  };
}
