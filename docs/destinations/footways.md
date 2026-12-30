# Ordinary pavement edges · پیاده‌روها

[Footways](../../web/cells/footways.js) adds red or green diamond mosaics, scored and patched concrete aprons, paired utility hatches and recessed iron grates. Look beside the short concrete driveway bridges over the *joob*. On avenues the paving leaves a gap for the existing yellow guide. Narrow alleys get grates on the drain side and occasional paving repairs opposite.

The street geometry and drainage references are in the [city register](../../web/assets/city-credits.txt). The spacing and offsets follow [verges](../../web/cells/verges.js) and [roadside](../../web/cells/roadside.js). Patterns, colours and maintenance locations are illustrative. One shared 512² Lambert atlas uses the existing `walk` concrete for grain.

Call `street(batch, roads, eligible, clear, bins)` after `verges` so the layer can avoid tree trunks. Each inset stays within a single terrain triangle. The layer checks local ways, footprints and clearance; it skips grates where the kerb and terrain grades diverge by over 4 cm.

**Checks:** `node --check web/cells/footways.js` passed. A headless geometry pass over all 15,395 `scene.pack` packets used local terrain and lot bins, all class 2–6 roads, permissive clearance and no tree exclusions. Of the 10,530 packets with details, the mean was 238 triangles, the 95th percentile 596 and the maximum 934 (hard cap 1,000). Positions, UV bounds and terrain-triangle containment passed.
