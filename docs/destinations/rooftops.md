# Ordinary flat roofs · پشت‌بام

[`rooftops.block`](../../web/cells/rooftops.js) adds illustrative Tehran stair headhouses, single and paired evaporative coolers, ribbed water tanks, capped privacy walls and drying racks. The seed selects the fittings; they are not surveyed per address. The designs reuse the [street detail atlas](../../web/cells/detail-atlas.js) and [mapped roof equipment](../../web/cells/detail-roofs.js) as references.

Pass the **terrain-relative** eave height before `groundGroup`. Equipment fits inside a single roof triangle's incircle. The feet follow that triangle’s slope, while the tops compensate for the later terrain lift. Parapets follow inset boundary segments. The layer reserves space for the low infill cooler in `frontage`.

Offline checks: `node --check web/cells/rooftops.js` passed. Running the layer in isolation over `data/scene.pack` averaged 13.62 triangles on 47 fixed shells (`k=17`) and 13.10 on 650,472 imagery outlines (`k=18`). All vertices were inside their footprints. With the bundled terrain, 6,017 sampled decorated roofs had contact with the roof plane and no vertices beneath it. These are geometry checks, not counts of installed layers.
