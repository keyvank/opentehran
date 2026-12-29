// Validate the real walking corridor before publishing a metro asset. Read
// the same 3 x 3 neighborhoods, without allocating browser render buffers.
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import assert from 'node:assert/strict';
import { AZADI, inside, collisionLots } from '../web/scenery.js';
import { addressSites } from '../web/storefronts.js';
import { parkedFleet } from '../web/traffic.js';
import { loadTransit, stations, closestStation } from '../web/transit.js';
import { siteBlocked } from '../web/sites.js';
import { tajBlocked } from '../web/tajrish-plan.js';
import { tarashtBlocked } from '../web/tarasht-plan.js';

const source = process.argv[2] || 'web/assets/metro.json';
globalThis.fetch = async () => ({ json: () => JSON.parse(readFileSync(source)) });
await loadTransit();
const pack = readFileSync('data/scene.pack'),
  cells = new Map();
for (let at = 0; at < pack.length;) {
  const u = pack.readInt32LE(at),
    v = pack.readInt32LE(at + 4),
    size = pack.readUInt32LE(at + 8);
  at += 12;
  cells.set(`${u},${v}`, pack.subarray(at, at + size));
  at += size;
}
const { stores, roads } = JSON.parse(readFileSync('web/assets/azadi/district.json'));
const shops = addressSites(stores, roads);
const { blocked: parked } = parkedFleet();
const problems = [];
let checked = 0;
const street = (p) => Math.abs(p[0]) < 30140 && Math.abs(p[1]) < 23540;
for (const s of stations) {
  const [x, z] = s.door;
  assert.ok([...s.door, ...s.p].every(Number.isFinite), `Invalid coordinates: ${s.en}`);
  assert.ok(Math.hypot(x - s.p[0], z - s.p[1]) <= 240, `Entrance too far from ${s.en}`);
  assert.equal(s.street, street(s.p), `Door outside service area: ${s.en}`);
  if (!s.street) continue;
  checked++;
  const lots = [];
  for (let u = Math.floor(x / 384) - 1; u <= Math.floor(x / 384) + 1; u++)
    for (let v = Math.floor(z / 384) - 1; v <= Math.floor((z + 10) / 384) + 1; v++) {
      const data = cells.get(`${u},${v}`);
      if (!data) continue; // server returns 204
      const buf = gunzipSync(data);
      const bytes = new Int16Array(buf.buffer, buf.byteOffset, buf.byteLength / 2);
      for (const poly of collisionLots(bytes)) {
        if (
          poly.every(([a]) => a < x - 1) ||
          poly.every(([a]) => a > x + 1) ||
          poly.every(([, b]) => b < z) ||
          poly.every(([, b]) => b > z + 10)
        )
          continue;
        lots.push(poly);
      }
    }
  // Test the arrival point, exit point and intervening path at pedestrian
  // width. Check solids directly, before any station collision exceptions.
  approach: for (let i = 100; i >= 0; i--)
    for (const side of [0, -0.25, 0.25]) {
      const a = x + side,
        b = z + i / 10,
        u = a - AZADI[0],
        v = b - AZADI[1];
      let obstacle;
      if (closestStation(a, b) !== s) obstacle = 'wrong station';
      else if (parked(u, v)) obstacle = 'parked vehicle';
      else if (lots.some((p) => inside(a, b, p))) obstacle = 'building';
      else if (siteBlocked(a, b, false) || tajBlocked(a, b, false) || tarashtBlocked(a, b, false))
        obstacle = 'custom site';
      else if (
        shops.some((shop) => {
          const dx = u - shop.x,
            dz = v - shop.z,
            c = Math.cos(shop.angle),
            sn = Math.sin(shop.angle);
          const d = dx * sn + dz * c;
          return Math.abs(dx * c - dz * sn) < shop.w / 2 && d <= 0.34 && d >= -12.48;
        })
      )
        obstacle = 'storefront';
      if (obstacle) {
        problems.push(`${s.en}: ${obstacle} at [${a}, ${b}]`);
        break approach;
      }
    }
}
assert.ok(checked > 0 && cells.size > 0, 'Missing metro or street data');
if (problems.length) throw Error(`Unreachable metro entrances:\n${problems.join('\n')}`);
console.log(`Checked ${checked} street entrances; ${stations.length - checked} outside the extract.`);
