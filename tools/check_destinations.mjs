// Check the public POIs against the same ground, site exclusions, collision
// footprints and arrival cameras that the playable world uses.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadTerrain, height } from '../web/terrain.js';
import { places, kinds } from '../web/places.js';
import { loadTransit } from '../web/transit.js';
import { collisionLots, inside } from '../web/scenery.js';
import { siteBlocked } from '../web/sites.js';
import { squareBlocked, squares, squareView } from '../web/square-plan.js';
import { regionalBlocked, regionalView, regions } from '../web/destinations/regions.js';
import { miladPlaces, miladView, miladBlocked, insideBlocked, towerWorld } from '../web/milad-plan.js';

globalThis.fetch = async path => new Response(readFileSync(new URL('../web' + path, import.meta.url)));
await Promise.all([loadTerrain(), loadTransit()]);
const packets = readFileSync(new URL('../data/scene.pack', import.meta.url));
const offsets = new Map(), tiles = new Map();
for (let i = 0; i < packets.length;) {
  const x = packets.readInt32LE(i), z = packets.readInt32LE(i + 4), n = packets.readUInt32LE(i + 8);
  offsets.set(`${x},${z}`, packets.subarray(i + 12, i + 12 + n));
  i += 12 + n;
}
function occupied(x, z) {
  const a = Math.floor(x / 384), b = Math.floor(z / 384);
  for (let u = -1; u <= 1; u++) for (let v = -1; v <= 1; v++) {
    const id = `${a + u},${b + v}`;
    if (!offsets.has(id)) continue;
    if (!tiles.has(id)) {
      const data = gunzipSync(offsets.get(id));
      tiles.set(id, collisionLots(new Int16Array(data.buffer, data.byteOffset, data.length / 2)));
    }
    if (tiles.get(id).some(points => inside(x, z, points))) return true;
  }
  return false;
}
const problems = [];
let count = 0;
const filter = process.argv.slice(2);
for (const { id, plan } of regions) {
  if (filter.length && !filter.includes(id)) continue;
  const [left, top, right, bottom] = plan.bounds;
  assert.ok(right > left && bottom > top && plan.places.length, id);
  for (const p of plan.places) {
    const [en, fa, x, z, kind] = p;
    count++;
    const issue = message => problems.push(`${id}: ${en}: ${message}`);
    if (!en || !fa || !kinds[kind] || !places.includes(p)) issue(`invalid or duplicate entry (${kind})`);
    if (!(x >= left && z >= top && x <= right && z <= bottom)) issue(`outside bounds: ${x}, ${z}`);
    const view = plan.view([x, z]);
    if (!view || !Number.isFinite(view.heading + view.pitch + view.p[0] + view.p[1])) {
      issue('invalid camera');
      continue;
    }
    const [a, b] = view.p;
    const camera = regionalView([x, z]);
    if (!camera || Math.hypot(a - camera.p[0], b - camera.p[1]) > 0.01) issue('overlapping arrival');
    if (!Number.isFinite(height(a, b))) issue('invalid height');
    if (regionalBlocked(a, b, false) || siteBlocked(a, b, false) || squareBlocked(a, b, false))
      issue(`blocked arrival ${a}, ${b}`);
    if (occupied(a, b)) issue(`inside generic footprint ${a}, ${b}`);
  }
}
for (const q of squares) {
  const v = squareView([q.x, q.z]);
  if (v && regionalBlocked(...v.p, false)) problems.push(`Blocked existing square: ${q.place[0]}`);
}
for (const p of miladPlaces) {
  const { p: [x, z] } = miladView(p.slice(2), height);
  assert.ok(!miladBlocked(x, z, false) && !regionalBlocked(x, z, false), p[0]);
}
for (let v = -47.3; v <= -13; v += 0.08) {
  assert.ok(!miladBlocked(...towerWorld(0, v), false), `lobby blocked at ${v}`);
  if (v >= -29.2) assert.ok(!insideBlocked(0, v, true), `gallery blocked at ${v}`);
}
assert.ok(insideBlocked(0, -30, true) && insideBlocked(0, -11, false));
assert.deepEqual(problems, []);
console.log(`Checked ${count} regional arrivals, ${squares.length} existing squares and Milad's lobby, lift and deck.`);
