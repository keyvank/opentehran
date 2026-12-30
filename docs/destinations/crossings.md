# Ordinary street crossings

`web/cells/crossings.js` exports `street(batch, roads, eligible, clear, bins)`.
Call once after `roadside.js` and before `batch.finish`. The layer infers
markings from shared street-packet endpoints, not surveyed crossing locations.
It marks the terminating arm of a T and available approaches at an X. It
assumes right-hand traffic; the packet has no one-way flags.

Widths and junction angles set the setback and stripe spacing. The layer
checks the existing `roadside.js` crossing pads, nearby roads, lots and the
parking and railing schedule in `verges.js`. A shared, weathered Lambert
material adds one draw per painted tile. `terrain.js` cuts the paint at DEM
edges before the normal vertex lift, keeping it 7–8 mm above its pavement.

Checks: `node --check web/cells/crossings.js`, synthetic T/X and exclusion
cases, and 2,358 triangle-centre height checks with the local terrain grid.
An offline `data/scene.pack` pass with `clear` always true averaged 81 added
triangles across 12,635 eligible tiles (peak 922, including paint cuts and
asphalt masks before the renderer subdivides those masks).
