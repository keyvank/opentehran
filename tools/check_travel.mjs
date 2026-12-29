// Run with Node 22+ from the project root. No browser or npm modules required.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { stations, lines, loadTransit, itinerary, closestStation } from '../web/transit.js';
import { siteBlocked, malls, world } from '../web/sites.js';
import { shops, passage, segments, tajBlocked, hall, dealers } from '../web/tajrish-plan.js';

globalThis.fetch = async (url) => ({ json: () => JSON.parse(readFileSync('web' + url)) });
await loadTransit();
assert.equal(stations.length, 145);
assert.deepEqual(
  lines.map((l) => l.stops.length),
  [29, 22, 25, 20, 13, 26, 22, 4, 3],
);
for (const l of lines) {
  assert.equal(l.tracks.length, l.stops.length - 1);
  for (const path of l.tracks) {
    assert.ok(path.length > 1 && path.flat().every(Number.isFinite));
    assert.notDeepEqual(path[0], path.at(-1));
  }
}
const stop = (en) => stations.find((s) => s.en === en);
function journey(a, b) {
  return itinerary(stop(a), stop(b)).map(({ line, dir, to }) => [line.id, dir, to.en]);
}
assert.deepEqual(journey('Meydan-e Azadi', 'Tajrish'), [
  ['4', 1, 'Darvazeh Dowlat'],
  ['1', -1, 'Tajrish'],
]);
assert.deepEqual(journey('Meydan-e Azadi', 'Mehrabad Airport Terminals 4 & 6'), [
  ['4', -1, 'Bimeh'],
  ['4A', 1, 'Mehrabad Airport Terminals 4 & 6'],
]);
assert.deepEqual(journey('Kahrizak', 'Imam Khomeini Airport'), [
  ['1', -1, 'Shahed - Bagher Shahr'],
  ['1A', 1, 'Imam Khomeini Airport'],
]);
let pairs = 0;
for (const a of stations) {
  if (a.street) {
    assert.equal(closestStation(...a.door), a);
    for (let i = 0; i <= 10; i += 0.25) {
      const [x, z] = a.door;
      assert.ok(
        !siteBlocked(x, z + i, false) && !tajBlocked(x, z + i, false),
        `Obstructed access at ${a.en}`,
      );
    }
  }
  for (const b of stations) {
    if (a === b) continue;
    let from = a;
    for (const { line, dir, to, count } of itinerary(a, b)) {
      assert.ok(from.routes.includes(line) && to.routes.includes(line));
      assert.equal(line.stops[line.stops.indexOf(from.id) + dir * count], to.id);
      from = to;
    }
    assert.equal(from, b);
    pairs++;
  }
}
for (const m of malls) {
  const [u, v] = m.id === 'iran' ? [161, 210] : [0, m.d];
  for (let d = -15; d <= 10; d += 0.25) {
    const p = world(m, u, v + d);
    assert.ok(!siteBlocked(...p, false), `${m.name} pedestrian entrance`);
    if (d < 0) assert.ok(siteBlocked(...p, true), `${m.name} car exclusion`);
  }
}
for (const edge of [...segments(shops), ...segments(passage)]) {
  for (let i = 0; i < edge.l; i += 0.2)
    assert.ok(!tajBlocked(...edge.pt(i, 0), false), 'Market passage blocked');
}
// Check continuous paths, including both cross-aisles between movable tables.
for (const offset of [-3, 2]) {
  for (let x = hall.west + 0.6; x < hall.east - 0.6; x += 0.1) {
    assert.ok(!tajBlocked(x,hall.z+offset,false), 'Hall aisle blocked');
    assert.ok(tajBlocked(x,hall.z+offset,true), 'Vehicle entered the tekiyeh');
  }
}
for(const [i,d] of dealers.entries()){
  assert.ok(tajBlocked(d.x,hall.z,false),'Walked through a produce table');
  if(i===0)continue;
  const prev=dealers[i-1];
  const mid=(prev.x+prev.w/2+d.x-d.w/2)/2;
  for(let z=hall.z-3;z<hall.z+3;z+=.1)
    assert.ok(!tajBlocked(mid,z,false),'Passage between dealers blocked');
}
for(let z=-11717;z<-11701;z+=.1)assert.ok(!tajBlocked(2707,z,false),'Shrine exit blocked');
console.log(
  `Checked ${pairs} metro journeys, door clearances, airport branches, malls and Tajrish passages.`,
);
