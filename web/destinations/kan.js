import { mats } from '../scenery.js';
import { sites } from './kan-plan.js';
import { Yard, materials } from './kan-workshop.js';
import { village } from './kan-village.js';
import { river, stretches } from './kan-river.js';
import { hills } from './kan-hills.js';

const bank = new Set(['bank', 'river', 'bridge', 'sulqan']);
const gardens = new Set(['orchard', 'park', 'valley', 'pardis', 'khers', 'spring', 'memorial', 'bam', 'launch']);

// The glider ridge is five kilometres north of the old village. Stream
// individual plots and short river reaches, not a district-sized mesh.
export function build(game) {
  const plots = [...sites, ...stretches].map(q => {
    const make = bank.has(q.id) ? river : gardens.has(q.id) ? hills : village;
    const range = q.section ? 258 : make === village && q.id !== 'shrine' ? 174 : 239;
    return { q, make, range, data: null };
  });
  return (x, z, timeMs) => {
    const t = timeMs / 1000;
    let flow = false, moving = false;
    for (const plot of plots) {
      const { q, range } = plot;
      const d2 = (q.x - x) ** 2 + (q.z - z) ** 2;
      if (d2 > range * range) {
        if (plot.data) {
          plot.data.group.visible = false;
          // Keep the walk back warm, but don't pin three valleys' worth of
          // mesh buffers and sign textures after the player leaves Kan.
          if (d2 > 900 * 900) {
            game.scene.remove(plot.data.group);
            plot.data.group.traverse(m => m.geometry?.dispose());
            plot.data = null;
          }
        }
        continue;
      }
      if (!plot.data) {
        materials();
        const yard = new Yard(q);
        plot.make(yard);
        plot.data = yard.complete();
        game.scene.add(plot.data.group);
      }
      const { group, motion } = plot.data;
      group.visible = true;
      if (plot.data.flow) flow = true;
      for (const animate of motion) if (animate(t, game.scene.userData.sky)) moving = true;
    }
    if (flow) mats.kanStream.map.offset.x = -(t * 0.145 % 1);
    return moving || flow;
  };
}
