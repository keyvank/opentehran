// Offline geometry and route checks. Run with node tools/check_roads.mjs.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Expressways, section } from '../web/expressways.js';
import { frame } from '../web/roadworks.js';
import { squareView, squares, squareBlocked } from '../web/square-plan.js';
import { plazaGeometry } from '../web/squares.js';
import { places } from '../web/places.js';

const data = file => JSON.parse(readFileSync(new URL('../web/assets/' + file, import.meta.url)));
const roads = new Expressways(null, data('expressways.json'), data('ramp-destinations.json'));
let links = 0, segments = 0, metres = 0, signs = 0, main = 0;
const routes = new Set(), signed = new Set();
for (const road of roads.roads.values()) {
  if (!road.link && !road.major) continue;
  const route = `${road.stream}:${road.link}`;
  routes.add(route);
  for (const board of road.boards) {
    assert.ok(board.label.some(Boolean) && board.d >= 0 && board.d <= road.length);
    signed.add(route);
    if (road.link) signs++;
    else main++;
  }
  if (!road.link) continue;
  assert.ok(road.destination.some(Boolean), `Missing ramp destination ${road.id}`);
  links++;
  metres += road.length;
  let prev;
  for (let i = 0; i < road.line.length - 3; i += 3) {
    const s = section(road, i);
    assert.ok(s && s.half >= 4, `Missing or narrow connector ${road.id}:${i}`);
    const p = frame(s);
    for (const t of [-s.half, 0, s.half]) {
      const a = p(0, t), b = p(s.l, t);
      assert.ok([...a, ...b].every(Number.isFinite));
      const forward = (b[0] - a[0]) * s.dx + (b[2] - a[2]) * s.dz;
      assert.ok(forward > 0, `Folded inside edge ${road.id}:${i}`);
      if (prev) {
        const q = frame(prev)(prev.l, t);
        assert.ok(Math.hypot(a[0] - q[0], a[2] - q[2]) < 0.001, `Open seam ${road.id}:${i}`);
      }
    }
    prev = s;
    segments++;
  }
}
assert.deepEqual(signed, routes);
assert.match(roads.roads.get(37017343).destination[1], /Hemmat/);
assert.match(roads.roads.get(4832323).destination[1], /Chamran/);
const busway = [...roads.busway.values()].flat().sort(([a], [b]) => a.d - b.d);
for (let i = 0; i < busway.length; i++) {
  const [a, b] = busway[i];
  if (i) assert.equal(a.d, busway[i - 1][1].d);
  for (const s of [a, b]) assert.ok(s.half - s.island > 2.8);
}
const catalogue = places.filter(p => p[0].endsWith(' Square'));
assert.equal(new Set(catalogue.map(p => p[0])).size, catalogue.length);
for (const q of squares) {
  if (['azadi', 'taj'].includes(q.design)) continue;
  const b = plazaGeometry(q);
  for (const { pos, uv, idx } of Object.values(b.parts)) {
    assert.ok(pos.every(Number.isFinite) && uv.length * 3 === pos.length * 2);
    assert.ok(idx.every(i => i * 3 < pos.length));
  }
  assert.ok(!squareBlocked(...squareView([q.x, q.z]).p, false), q.name);
}
console.log(`${links} ramp ways, ${segments} segments, ${Math.round(metres / 1000)} km. ` +
  `${signs} ramp and ${main} highway sign locations planned. ` +
  `${catalogue.length} squares in the guide.`);
