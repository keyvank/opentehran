// Verify the real terrain, guide arrivals, piers and the full boat circuit.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { height, loadTerrain } from '../web/terrain.js';
import { lake, level, lakePlaces, lakeView, lakeBlocked, inWater, closest } from '../web/chitgar-plan.js';
import { boatCourse } from '../web/chitgar.js';

globalThis.fetch = async path => new Response(readFileSync(new URL('../web' + path, import.meta.url)));
await loadTerrain();
assert.ok(inWater(-17071, -5176));
for (const xy of lake.shore) assert.ok(Math.abs(height(...xy) - level) < 0.01);
for (const place of lakePlaces) {
  const { p } = lakeView(place.slice(2));
  assert.ok(!lakeBlocked(...p, false), place[0]);
}
let distance = 0;
for (const path of [lake.walk, ...lake.piers]) {
  for (let i = 1; i < path.length; i++) {
    const [x, z] = path[i - 1], [u, v] = path[i];
    const l = Math.hypot(u - x, v - z);
    if (path === lake.walk) distance += l;
    for (let d = 0; d < l; d += 0.5) {
      const a = x + d * (u - x) / l, b = z + d * (v - z) / l;
      assert.equal(lakeBlocked(a, b, false), false, `blocked at ${a}, ${b}`);
      assert.equal(lakeBlocked(a, b, true), true, `drivable at ${a}, ${b}`);
    }
  }
}
assert.ok(distance > 4750 && distance < 4780);
const boat = boatCourse();
for (let i = 0; i < 2048; i++) {
  const { x, z } = boat.getPointAt(i / 2048);
  assert.ok(inWater(x, z) && closest(lake.shore, x, z).distance > 16);
}
console.log(`Checked ${lakePlaces.length} arrivals, ${Math.round(distance)} m of promenade, ` +
  `${lake.piers.length} dock runs, level water and ${Math.round(boat.getLength())} m of boat course.`);
