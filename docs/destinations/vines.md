# Alley climbers · پیچ‌های کوچه

[Vines](../../web/cells/vines.js) uses the streamed lot edges and the [street-house](../../web/cells/street-houses.js) gate and window measurements to find solid wall sections along eligible kind 2–3 lanes. The plants are illustrative. The folds at about 2.5 m suggest a garden wall or trained vine; the street layer has no surveyed wall heights. Deeper setbacks sometimes have brick planting pockets.

One original 768 × 192 cutout sheet supplies the woody stem, trailing leaves, cream honeysuckle and orange trumpet flowers. For a visual check, look north from `[-152.46, -4262.61]` or south from `[-370.63, -4474.77]` (local metres; candidate locations before live exclusions).

`node --check web/cells/vines.js` passed. A geometry scan across 15,395 `scene.pack` cells with `clear` stubbed true checked finite coordinates, indices, triangle area and off-wall foliage vertices against local lot interiors. Peak: 636 triangles; hard limit: 32 plants × 26 triangles. Separate checks exercised blocked sites, intersections, deterministic regeneration and terrain lifting.
