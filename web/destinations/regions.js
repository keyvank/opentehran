import * as darband from './darband-plan.js';
import * as eram from './eram-plan.js';
import * as laleh from './laleh-plan.js';
import * as mehrabad from './mehrabad-plan.js';
import * as mellat from './mellat-plan.js';

// Keep the plan data usable in the 2D map and offline checks. The matching
// geometry and animations are imported only on a visit to the area.
export const regions = [
  { id: 'darband', name: 'Darband', fa: 'دربند', plan: darband, load: () => import('./darband.js') },
  { id: 'eram', name: 'Eram Park', fa: 'پارک ارم', plan: eram, load: () => import('./eram.js') },
  { id: 'laleh', name: 'Laleh Park', fa: 'پارک لاله', plan: laleh, load: () => import('./laleh.js') },
  { id: 'mehrabad', name: 'Mehrabad', fa: 'مهرآباد', plan: mehrabad, load: () => import('./mehrabad.js') },
  { id: 'mellat', name: 'Mellat Park', fa: 'پارک ملت', plan: mellat, load: () => import('./mellat.js') },
];

export const regionalPlaces = regions.flatMap(({ plan }) => plan.places);
const owner = new Map(), tiles = new Map(), empty = [];
const tileAt = (x, z) => Math.floor(x / 384) * 1024 + Math.floor(z / 384);
for (const region of regions) {
  for (const p of region.plan.places) owner.set(p, region);
  const [x0, z0, x1, z1] = region.plan.bounds;
  for (let x = x0 - 300; x < x1 + 684; x += 384) {
    for (let z = z0 - 300; z < z1 + 684; z += 384) {
      const key = tileAt(x, z);
      if (!tiles.has(key)) tiles.set(key, []);
      tiles.get(key).push(region.plan);
    }
  }
}
export const regionOf = p => owner.get(p);

function near({ bounds: [left, top, right, bottom] }, x, z, margin = 0) {
  return x >= left - margin && x <= right + margin && z >= top - margin && z <= bottom + margin;
}

export function regionalView(p) {
  for (const plan of tiles.get(tileAt(p[0], p[1])) || empty) {
    if (!near(plan, p[0], p[1], 5)) continue;
    const view = plan.view(p);
    if (view) return view;
  }
}

// A footprint can start outside a replacement site. Test the outline and
// its centre together, once for both the mesh and the collision index.
export function regionalLot(points) {
  let x, z;
  for (const plan of tiles.get(tileAt(...points[0])) || empty) {
    if (!near(plan, points[0][0], points[0][1], 300)) continue;
    if (x === undefined) {
      x = z = 0;
      for (const [a, b] of points) {
        x += a;
        z += b;
      }
      x /= points.length;
      z /= points.length;
    }
    if (plan.lot(x, z, points)) return true;
  }
  return false;
}

export function regionalBlocked(x, z, drive) {
  for (const plan of tiles.get(tileAt(x, z)) || empty)
    if (near(plan, x, z, 4) && plan.blocked(x, z, drive)) return true;
  return false;
}

export function sceneryRegions(game) {
  const active = new Map();
  return {
    // Called at street-cell transitions, not every frame. Include the next
    // cell so walking or driving toward a landmark doesn't wait on the network.
    async prepare([x, z]) {
      await Promise.all(regions.map(async region => {
        if (active.has(region) || !near(region.plan, x, z, 1200)) return;
        const { build } = await region.load();
        if (!active.has(region)) active.set(region, build(game));
      }));
    },
    draw(x, z, time) {
      let animated = false;
      // Run every loaded updater, including on departure, so it can turn
      // its geometry off. A moving ride must not short-circuit another area.
      for (const tick of active.values()) if (tick(x, z, time)) animated = true;
      return animated;
    },
  };
}
