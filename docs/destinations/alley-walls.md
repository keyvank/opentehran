# Alley walls · دیوار حیاط

[alley-walls.js](../../web/cells/alley-walls.js) adds short courtyard walls to selected gaps on 5 m and 7 m streets. Paired steel garage leaves alternate with narrow garden doors under pointed, glazed brick arches. The piers, reveals, coping and recessed panels are geometry. A single shared 128 × 64 star pattern complements the existing gate and hardware sheets. See the [Zanjani and Gheytarieh references](streets.md#sources-and-construction) and [Kosar lane](../grid/kosar-lane.jpg).

The yards are illustrative. Nearby house-sized footprints suggest residential use; the bins lack heights. Walls leave 1.8 m at adjoining lots and sit behind the pavement. On the drainage side, gates align with existing joob bridges. The layer reserves the outer 138 m of each packet because [roads can start in another packet](../../tools/scenery.py). It skips steep ground and checks other roads, paths, trees and `clear`.

**Collision:** pass `solids` as the optional sixth argument to `street`. Index each `[x1,z1,x2,z2]` as a closed wall segment, including the gate, with a 0.24 m half-width before player/vehicle clearance. Keep both ends open.

**Checks:** `node --check web/cells/alley-walls.js` passed. An offline `scene.pack` run using the terrain grid, all unshortened class 2/3 roads, raw lots, `clear = () => true` and no verge trees produced 2,756 runs across 1,947 of 10,157 candidate packets. Including draped thresholds, active packets averaged 137 triangles and peaked at 656 (seven-run cap). Sampled centrelines cleared road edges by at least 2.25 m and missed local and overlapping neighbouring footprints. Live site and verge exclusions apply during integration.
