import * as T from '../vendor/three.module.min.js';
import { Sector, palette } from './pardisan-kit.js';
import { picnic, fork, field, mill, stags, halls } from './pardisan-plan.js';
import { hillside, rest, northTrail, southTrail, valley } from './pardisan-trails.js';
import { meadow } from './pardisan-kites.js';
import { museum, exhibits } from './pardisan-museum.js';
import { waterMill } from './pardisan-mill.js';
import { monument } from './pardisan-fauna.js';

// Independent sight distances: the terrain hides the far side of the park;
// do not even build the indoor exhibits for a walk on the ridge.
export function build({ scene }) {
  const patches = [
    [picnic, 280, hillside],
    [[-4094, -5060], 551, valley],
    [field, 372, meadow],
    [[-3676, -5200], 464, northTrail],
    [[-3710, -4750], 540, southTrail],
    [fork, 221, rest],
    [stags, 315, monument],
    [halls[0], 410, museum],
    [halls[0], 141, exhibits],
    [mill, 204, waterMill],
  ].map(([[x, z], radius, draw]) => ({ x, z, radius, draw }));
  let materials;
  return (x, z, timeMs) => {
    let active = false;
    for (const p of patches) {
      if ((x - p.x) ** 2 + (z - p.z) ** 2 > p.radius ** 2) {
        if (p.group) p.group.visible = false;
        continue;
      }
      if (!p.group) {
        const sector = new Sector(), group = new T.Group();
        materials ??= palette();
        p.animate = p.draw(sector, group, materials);
        sector.finish(group, materials);
        scene.add(group);
        p.group = group;
      }
      p.group.visible = true;
      if (p.animate) {
        p.animate(timeMs * 0.001, scene.userData.sky);
        active = true;
      }
    }
    return active;
  };
}
