import { mall, hall, avli, juice } from './foodhall-plan.js';
import { batch, palette } from './foodhall-kit.js';
import { sana, cases, promenade } from './foodhall-sana.js';
import { interior } from './foodhall-gallery.js';
import { terrace, garden, sorbet, shakes } from './foodhall-street.js';

export function build({scene}) {
  let materials;
  const layers=[
    [5200,-11353,360,'street walls',[[mall,sana],[avli,terrace],[juice,sorbet]]],
    [5166,-11326,138,'windows',[[mall,cases],[mall,promenade]]],
    [5244,-11314,104,'tables and presses',[[avli,garden],[juice,shakes]]],
    [5182,-11360,76,'atrium and kitchens',[[hall,interior]]],
  ].map(([x,z,r,name,builders])=>({x,z,r2:r*r,name,builders}));
  return (x,z,timeMs)=>{
    for (const layer of layers) {
      const visible=(layer.x-x)**2+(layer.z-z)**2<layer.r2;
      if (visible && !layer.group) {
        materials ??= palette();
        layer.group=batch(scene,materials,layer.name,layer.builders);
      }
      if (layer.group) layer.group.visible=visible;
    }
    if (layers[0].group?.visible) materials.mode(scene.userData.sky ?? 'day');
    // Lighting changes only on a sky switch; no continuous frame requests.
    return false;
  };
}
