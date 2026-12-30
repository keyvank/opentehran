# East Tehran · forest parks, ridges and garden walks

26 bilingual arrivals. Merge **Sorkheh Hesar** and **Piroozi Park** by English
name. `east-plan.js` is independent of Three.js, DOM, requests and game state.
The same lazy `east-layout.js` surveys supply the renderer and 16 m collision
bins. `east.js` builds within 320 m, hides outside that radius and releases
individual gardens beyond 610 m. Only nearby flocks request animation frames.

## Walks and map anchors

The numbers here are **map reference points** in OpenTehran metres, not
necessarily the playable arrival (see `east-plan.js` for the camera positions).

- **Lavizan Forest Park** uses the Shian uplands by `(9394,-7764)`, on the
  crest west of the mapped restaurant. **Shian Forest Park** is the lower
  picnic and tea grove at `(9260,-7201)`. **Lavizan Lookout** faces southwest
  from the ridge beside the hotel pins `(8707,-7211)` / `(8738,-7271)`.
- **Tehran Birds Garden** `(11743,-7699)` has a walk between stepped
  flamingo pools. Continue north to the **Abchar Aviary** (flight enclosure)
  or south to **Dashtchar Garden** (parrots and a peacock).
- **Police Park** uses the mapped octagonal pool `(13150,-6635)`;
  **South Police Park** uses the long basin `(12754,-6112)`. **Traffic Town**
  is beside the education pin `(13352,-6706)`. In **Arbab Hormoz Mansion**,
  enter through the middle bay, pass the prints and fountain and leave through
  the opposite portico. The only replaced packet footprint is the four-point
  building starting `(12898,-6600)`, matching the Graphics Museum pin.
- **Derakhti**, **Samarqandi**, **Atlas**, **Tehranpars Water Park** and
  **Eshragh Cultural Center** use their named park clearings, separate from
  the four Tehranpars squares. **Piroozi** follows its mapped pool at
  `(8706,330)`; **Moallem** is the smaller garden to its south.
- **Sorkheh Hesar** now arrives beside Gate 3 `(16440,-2254)` rather than at
  a district centroid `(13838,-2351)`. **Cycle Trail** and **Forest Walk**
  use clearings near mapped water polygons `(12613,-1778)` and
  `(11909,-1816)`. **Sorkheh Hesar Summit** follows the high footpath to
  the peak pin `(14910,-540)`. These are separate stops in a large landscape.
- **Yas Fatemi**, **South Yas** and **Sohanak** are anchored at
  `(14353,-10112)`, `(13090,-7565)` and `(13243,-10935)`.
  **Tello** uses the park pin `(22732,-8447)`; **Latian Forest Park** uses
  the wooded reservoir margin near `(24765,-10694)`, southwest of its label.

## Sources and interpretation

- Repository OpenStreetMap extract (`data/search.gz`, `data/scene.pack`,
  `web/assets/large-areas.json`), © OpenStreetMap contributors, ODbL.
  Used the local 32 m elevation field `web/assets/terrain.bin` and the
  `terrain.js` triangle cuts for grounded paths and plazas. Shared vegetation,
  masonry and paving maps are the project's existing materials.
- [Lavizan Forest Park](https://fa.wikipedia.org/wiki/بوستان_جنگلی_لویزان):
  ridge views, planted species, picnic shelters, grills and tea facilities.
- [Tehran Birds Garden](https://fa.wikipedia.org/wiki/باغ_پرندگان_تهران):
  phase names, northern cable roof and masts, bird groups, timber and ponds.
- [Police Park](https://fa.wikipedia.org/wiki/بوستان_پلیس):
  former pomegranate orchard, divided gardens, formal paths and pools.
  [Arbab Hormoz Mansion](https://fa.wikipedia.org/wiki/عمارت_ارباب_هرمز):
  two storeys, paired wings, water hall and graphics museum.
- [Sorkheh Hesar National Park](https://en.wikipedia.org/wiki/Sorkheh_Hesar_National_Park):
  regional terrain, semi-arid ecology, raptors and cycling context. The
  playable recreational forest is on the Tehran edge of the wider landscape.

All structures, graphics, planting plans, art and animals are original
procedural interpretations. Smaller parks' features are illustrative. The
aviary compresses the northern enclosure to a walkable cable-roof section.
The museum has a playable ground-floor hall; upper rooms are exterior only.
Large basin skins follow the DEM; smaller raised pools are level. The two
city panoramas project representative distant blocks using terrain angles
and Milad Tower's bearing, not a surveyed skyline. No external runtime assets.

## Checks

Node syntax/import and Three.js construction tests used the local terrain,
stubbed canvas drawing and the game material names. Checked finite geometry,
indices, bounds, spawn clearance in both modes, visibility and eviction.
At the 26 arrivals the largest visible east cluster had 38 meshes and
35,776 triangles. Sampled 3,812 m of added path centerlines at ≤10 cm:
38,418 samples clear of the pack's 4,228 solid footprints. Checked the local
3 × 3 scene packets at each site for building, road and square conflicts;
one unique mapped lot removed. Browser and integrated play checks are
handled centrally.
