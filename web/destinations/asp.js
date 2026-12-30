import * as T from '../vendor/three.module.min.js';
import { height } from '../terrain.js';
import { asp, offset } from './yousef-plan.js';
import { fountain, halls } from './asp-plan.js';
import { Arcade, palette } from './asp-kit.js';
import { passage } from './asp-passages.js';
import { bakery, grill, mobileShop } from './asp-shops.js';
import { garden, plaza } from './asp-garden.js';

// The distant silhouettes are already supplied by Yousef Abad. Stream the
// additions independently so the east market needn't load at the west gate.
export function build({ scene, software, mobile }) {
  const compact = software || mobile || globalThis.innerWidth < 710;
  const cells = [
    { f: offset(asp, -36, -18), r: 124, name: 'A · Gallery & fountain', draw(b) {
      plaza(b);
      passage(b, 0);
      mobileShop(b);
      grill(b);
    } },
    { f: halls[1], r: 95, name: 'B · Market', draw: b => passage(b, 1) },
    { f: offset(asp, 51, -5), r: 125, name: 'C · Garden arcade', draw(b) {
      garden(b);
      passage(b, 2);
      bakery(b);
    } },
  ];
  let kit, sky;
  return (x, z, time) => {
    let active = false;
    for (const cell of cells) {
      const { f, r } = cell;
      const near = (x - f.x) ** 2 + (z - f.z) ** 2 < (r * (compact ? 0.77 : 1)) ** 2;
      if (near && !cell.group) {
        kit ??= palette(compact);
        const b = new Arcade(compact);
        cell.draw(b);
        const group = cell.group = new T.Group();
        group.name = 'A.S.P. · ' + cell.name;
        b.finish(group, kit);
        scene.add(group);
      }
      if (cell.group) cell.group.visible = near;
      if (near) active = true;
    }
    if (!active) return false;
    if (sky !== scene.userData.sky) kit.sky(sky = scene.userData.sky);
    const group = cells[0].group;
    if (!group?.visible || Math.hypot(x - fountain.x, z - fountain.z) >= (compact ? 35 : 57)) return false;
    const jets = group.userData.jets;
    const scale = 0.91 + 0.16 * Math.sin(time * 0.0025) + 0.05 * Math.sin(time * 0.0042);
    jets.scale.y = scale;
    jets.position.y = (height(fountain.x, fountain.z) + 0.703) * (1 - scale);
    return true;
  };
}
