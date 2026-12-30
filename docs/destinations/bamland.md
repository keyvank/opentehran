# Bamland · بام‌لند

Six pedestrian stops on Chitgar Lake’s east bank. Enter through the brick
gateway, browse the leather and jewellery windows, and stop at Donutto.
Farther south, Cheraghan opens onto a chandelier-lit dining room. At Kubaba
the camera starts inside, facing west through the lantern arches to the lake.
Walk between the restaurants under the coloured umbrellas to reach the garden
with the raised-arm statue. Sunset and night bring up the lamps and candlelight.

## Placement and references

- The local OSM extract (`data/scene.pack`, `data/search.gz`) and
  `web/assets/chitgar.json` supply the three mall wings, paths and shoreline.
  The gateway sits between the axes of ways
  [1014272036](https://www.openstreetmap.org/way/1014272036) and
  [1014272037](https://www.openstreetmap.org/way/1014272037). The cases face
  the walk beside [1014272043](https://www.openstreetmap.org/way/1014272043);
  the shop references are [leather](https://www.openstreetmap.org/node/10243799227)
  and [earrings](https://www.openstreetmap.org/node/9034223796).
- [Donutto](https://www.openstreetmap.org/node/13306182591) is beside the
  original café row. The [metal figure](https://www.openstreetmap.org/node/11962188211)
  stands at the mapped garden node. The two dining rooms follow the axes of
  the detached [restaurant wing](https://www.openstreetmap.org/way/1014272057),
  already cleared by `lakeLot`. The west end is shortened to leave the last
  Chitgar pedestrian lane open. The plan removes no extra extrusions.
- Kojaro’s [Bamland photo guide](https://www.kojaro.com/attraction/25484-bamland-chitgar/)
  shows the entry lettering, white wind-tower crowns, lattice lanterns,
  umbrellas and sculpture. Its [restaurant guide](https://www.kojaro.com/food/192334-bamland-restaurants-tehran/)
  locates Kubaba and Cheraghan in the VIP building and shows the wire arches,
  cylindrical shades, chandeliers, table settings and Donutto counter.
  Geometry, signs and patterns are procedural; the photographs are references only.

The courts are interpretations at walking scale. The VIP building is split into
two accessible ground-floor rooms and an open passage; its upper gallery is
scenery. The terrace, merchandise, lettering, statue facets, lighting and exact
shop positions are approximate. Pins are on public floor space. These are
visitor experiences, not a current business directory.

## Checks

Checked syntax, terrain-loaded Three.js batches, bounds, finite attributes,
indices, sky changes and distance culling in Node. Tested the approaches and
pins on a half-metre walking grid against the new solids, surviving packet
lots, mall footprints, umbrella and planter rows. All six link back to the
promenade. Checked the original ten lake arrivals, the mall pedestrian
lanes and samples along `boatCourse()` against the plan. Chitgar retains
its own lake, boat trip, waterfront collision and mall viewpoint.
