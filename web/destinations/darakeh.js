import * as T from '../vendor/three.module.min.js';
import { Valley, palette } from './darakeh-kit.js';
import { river } from './darakeh-river.js';
import { dining } from './darakeh-dining.js';

// Keep the garden, lower village and upper gorge independently streamable.
// One scrolling texture supplies all the water surfaces, including the weir.
export function build(game) {
  const sections = [
    { name: 'Sar Pol Bala', left: -1614, top: -12430, right: -1546, bottom: -12278 },
    { name: 'Chenaran', left: -1659, top: -12591, right: -1566, bottom: -12418 },
    { name: 'Jooybar', left: -1749, top: -12726, right: -1616, bottom: -12568 },
  ];
  let materials;
  return (x, z, ms) => {
    let active = false;
    for (let i = 0; i < sections.length; i++) {
      const s = sections[i];
      const d = Math.hypot(Math.max(s.left-x, 0, x-s.right), Math.max(s.top-z, 0, z-s.bottom));
      if (d > 111) {
        if (s.group) s.group.visible = false;
        continue;
      }
      if (!s.group) {
        materials ??= palette();
        const group = new T.Group(), b = new Valley();
        group.name = 'Darakeh · ' + s.name;
        river(b, i);
        dining(b, i);
        b.finish(group, materials);
        game.scene.add(group);
        s.group = group;
      }
      s.group.visible = true;
      active = true;
    }
    if (active) {
      const sky = game.scene.userData.sky;
      materials.lit.color.setScalar(sky === 'night' ? 1.65 : sky === 'sunset' ? 1.16 : 0.79);
      materials.river.map.offset.y = (ms * 0.00029) % 1;
    }
    return active;
  };
}
