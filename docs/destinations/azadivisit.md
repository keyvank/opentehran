# Azadi Tower visits · بازدید از مجموعه برج آزادی

Four pedestrian stops in the existing Azadi plaza:

- **Cultural complex, east entrance** — look down two flights past the plan reliefs to the bilingual lintel and the faceted entrance to the Passage of the Ancestors.
- **Azadi Tower Museum, camera cases** — walk around three red-lined vitrines with a cine camera, folding plate camera and twin-lens reflex.
- **Rose walk** — follow the flower borders at the northeastern fork. The angled garden key shows how the paths radiate around the tower.
- **Southwest photo point** — stand beside the field camera and compare its inverted ground-glass illustration with the tower.

## References and limits

The [Azadi complex's virtual tour](https://azadi-tower.ir/virtual-tour) is the photographic reference: nodes 121, 125, 140 and 141 for the entrance, stair landings, stainless rails, urns and courtyard; 12, 15 and 20 for the photography exhibition in the main museum; 127 and 129 for the northeastern borders and southwestern diagonal path. See also the operator's [entrance description](https://azadi-tower.ir/post/19/گذرگاه-ورودی) and [Passage of the Ancestors](https://azadi-tower.ir/post/21/گذرگاه-پیشینیان). The [Roudaki Foundation](https://roudakifoundation.com/en/azadi-cultural-and-artistic-complex/) documents the six plans, the garden geometry inspired by the Sheikh Lotfollah dome and the camera collection exhibited in the Ancient Hall. All meshes and graphics here are procedural; the photos are references only.

The real entrance is on the east axis. This scaled interpretation turns it towards the tower from the **northeast edge of the paved apron** to keep the striped central walk, pedestrians and rills clear. The playable threshold ends at the rope. A local depth projection clips the lower court to its opening above the existing paving; the underground museum is not traversable. The outdoor cases interpret an indoor exhibition; the display models, relief drawings, seasonal planting, garden key and field camera are illustrative. The guide names describe these stops rather than additional official facilities.

## Fit and checks

Coordinates use the tower origin `[-5606, 29]`. Garden edges follow `web/assets/azadi/lawns.json` (OpenStreetMap contributors, via `tools/azadi_assets.py`), especially lawns 36, 38 and 60; the tripod stands on lawn 28. The terrain grid is locally level here. The plan replaces no lots. The stops avoid the existing benches, cedar sites, tulip runs, basin, visitor lanes, west start and east tour arrival.

Checked the four walking positions and 1 m clearance rings against the street and plan collisions, the local terrain and the 35 m automatic reset radius. Checked bounds, mesh indices and finite attributes, distance hiding and all three skies with Node. Checked the views by projecting the geometry with `tower.bin` and the lawn polygons, and compiled and linked the court shader against the bundled Three.js chunks with GLES 3.
