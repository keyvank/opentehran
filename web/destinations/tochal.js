import * as T from '../vendor/three.module.min.js';
import { palette, Works } from './tochal-works.js';
import { liftSectors } from './tochal-lifts.js';
import { foothills } from './tochal-walk.js';
import { highCountry } from './tochal-alpine.js';

// The complex covers over eight kilometres north to south. A sector owns
// its static batching and, optionally, one local animation controller.
export function build(game) {
  const sectors = [];
  const add = (x,z,r,create,near) => sectors.push({x,z,r2:r*r,create,near});
  foothills(add);
  highCountry(add);
  liftSectors(add);
  let pal;
  return (x,z,timeMs) => {
    let animated = false;
    for (const q of sectors) {
      if ((x-q.x)**2+(z-q.z)**2 > q.r2 || (q.near && !q.near(x,z))) {
        if (q.root) q.root.visible = false;
        continue;
      }
      if (!q.root) {
        pal ??= palette();
        const b = new Works(), root = new T.Group();
        root.name = `Tochal · توچال · ${Math.round(q.x)}, ${Math.round(q.z)}`;
        q.tick = q.create(b,root,pal);
        b.finish(root,pal);
        game.scene.add(root);
        q.root = root;
      }
      q.root.visible = true;
      if (q.tick?.(x,z,timeMs)) animated = true;
    }
    if (pal) {
      const sky = game.scene.userData.sky;
      pal.windows.emissiveIntensity = sky==='night' ? 0.94 : sky==='sunset' ? 0.4 : 0.015;
      pal.lamps.color.setScalar(sky==='day' ? 0.83 : 1.24);
    }
    return animated;
  };
}
