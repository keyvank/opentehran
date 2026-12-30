# Night lanes · روشنایی کوچه‌ها

Call [`street(batch, roads, eligible, clear, bins)`](../../web/cells/night-lanes.js) after `verges` and before `batch.finish`. Call `lighting(sky)` on initial sky selection and on changes. Day hides the glow; sunset runs at 34% of night intensity. The selected sky also applies to later tiles.

The 15 m lamp pools in [`scenery.js`](../../web/scenery.js) locate the existing avenue lamps. Their amber road light stays in place; a dappled wash follows the pavement. Selected 22 cm concrete poles from [`verges.js`](../../web/cells/verges.js) carry small steel hoods below the wires, with fluted pools, opal lenses and soft halos. Fixture placement and colour temperatures are illustrative. All four masks are procedural and share one vertex-tinted additive material.

The layer assumes the shared road endpoints and pole dimensions used by those two renderers. Only the current packet's roads and lots are available for clearance. Short strips follow the grade, stop at crossing roads and sit below the raised drain lips. Keep the glow out of the separate terrain `drape` list: `groundGroup` lifts its vertices alongside the fittings.

Checks: `node --check web/cells/night-lanes.js`; Node probes for sky changes, repeatability, missing supports, blocked footprints and crossings. A 571-tile offline sample from `data/scene.pack` with permissive `clear` and ordinary-road candidates averaged 665 added triangles (maximum 1,000), including brackets. Browser review is part of central integration.
