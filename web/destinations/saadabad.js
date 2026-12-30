import * as T from '../vendor/three.module.min.js';
import { green, arts, upper, middle, behzad, mir, lower, brook } from './saadabad-plan.js';
import { Court } from './saadabad-kit.js';
import { palette } from './saadabad-finishes.js';
import { shahvand } from './saadabad-green.js';
import { fineArts, manuscripts, miniatures } from './saadabad-museums.js';
import { grounds, royalGarden, parterre, crossing } from './saadabad-gardens.js';

const sectors = [
  ['Shahvand', green, 278, [green], [shahvand, royalGarden]],
  ['Upper walk', upper, 311, [upper], []],
  ['Artists’ gardens', middle, 260, [middle, behzad, mir], [miniatures, manuscripts]],
  ['Water gardens', lower, 270, [lower, brook], [crossing]],
  ['Black Palace', arts, 278, [arts], [fineArts, parterre]],
];

export function build(game) {
  const active = [], materials = palette();
  return (x, z, timeMs) => {
    let animated = false, visible = false;
    for (let i = 0; i < sectors.length; i++) {
      const [name, origin, distance, walks, draws] = sectors[i];
      let group = active[i];
      if (Math.hypot(x - origin.x, z - origin.z) > distance) {
        if (group) group.visible = false;
        continue;
      }
      if (!group) {
        group = active[i] = new T.Group();
        group.name = 'Saadabad · ' + name;
        const b = new Court();
        for (const draw of draws) draw(b);
        for (const walk of walks) grounds(b, walk);
        b.finish(group, materials);
        game.scene.add(group);
      }
      visible = group.visible = true;
      if (group.userData.flow) animated = true;
    }
    if (visible) materials.sky(game.scene.userData.sky, timeMs, animated);
    return animated;
  };
}
