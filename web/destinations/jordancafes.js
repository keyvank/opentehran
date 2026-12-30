import * as T from '../vendor/three.module.min.js';
import { mats, mesh } from '../scenery.js';
import { sites } from './jordancafes-plan.js';
import { palette, Street } from './jordancafes-kit.js';
import { arash, arcade } from './jordancafes-arash.js';
import { asia, gallery, shandiz, diningRoom } from './jordancafes-saba.js';
import { florist, flowers, danjeh, pastry } from './jordancafes-shops.js';
import { bime, meshki } from './jordancafes-towers.js';

function floors(p, name) {
  const { w, d, apron } = p.site;
  p.floor('porcelain', 0, 0, 2 * w, 2 * d, 0.102, name === 'shandiz' ? 3.2 : 2.45);
  p.floor('lanePaving', 0, d + apron / 2, 2 * w, apron, 0.084, 2.8);
  p.floor('pavers', 0, d + apron - 0.25, 2 * w, 0.29, 0.097, 2.4);
  if (name === 'asia' || name === 'bime') {
    p.floor('faience', p.site.door, d - 0.41, 2 * p.site.gap - 0.4, 0.76, 0.114, 0.76);
  }
  if (name === 'arash') {
    p.floor('lanePaving', w + 0.9, 0.79, 1.8, 19.96, 0.084, 2.8);
    p.floor('lampPool', 16.9, 6.7, 9.7, 9.7, 0.15);
  }
  p.floor('lampPool', p.site.door ?? -11, d, 8.86, 5.98, 0.152);
}

// Keep the skyline at avenue distance; small wares, seating and floor
// patterns only stream when the pedestrian is on the block.
export function build({ scene }) {
  const parcels = [
    ['arash', arash, arcade, 380], ['asia', asia, gallery, 276],
    ['shandiz', shandiz, diningRoom, 270], ['florist', florist, flowers, 240],
    ['danjeh', danjeh, pastry, 281], ['meshki', meshki, null, 536], ['bime', bime, null, 511],
  ].map(([name, shell, detail, reach]) => ({ name, shell, detail, reach, site: sites[name] }));
  let materials, hand;
  return (x, z, timeMs = 0) => {
    let ticking = false;
    for (const item of parcels) {
      const { name, site, reach } = item;
      const r2 = (x - site.x) ** 2 + (z - site.z) ** 2;
      const visible = r2 < reach * reach, close = r2 < (83 + site.w) ** 2;
      if (visible && !item.outer) {
        materials ??= palette();
        const p = new Street(site);
        item.shell(p);
        if (!item.detail) floors(p, name);
        item.outer = p.finish(scene, name, materials);
        if (name === 'meshki') {
          // A single, pivoted seconds needle above the printed clock face.
          const needle = new T.BoxGeometry(0.028, 1.93, 0.016).translate(0, 0.61, 0);
          hand = mesh(item.outer.children[1], needle, mats.goldLight, 0, 2.855, site.d - 6.281);
        }
      }
      if (item.outer) item.outer.visible = visible;
      if (item.detail && close && !item.inner) {
        const p = new Street(site);
        floors(p, name);
        item.detail(p);
        item.inner = p.finish(scene, name + ' · interior', materials);
      }
      if (item.inner) item.inner.visible = close;
      if (name === 'meshki' && hand) {
        ticking = hand.visible = r2 < 25 ** 2 && (x - site.x) * -site.s + (z - site.z) * site.c > 1.5;
        if (ticking) hand.rotation.z = -timeMs * Math.PI / 30000;
      }
    }
    materials?.light(scene.userData.sky ?? 'day');
    return ticking;
  };
}
