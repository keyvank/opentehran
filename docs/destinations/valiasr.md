# Valiasr · خیابان ولیعصر

The walk follows Valiasr from the Enghelab crossing by Tehran City Theater
`[470.5, -129.3]` to the south entrance to Tajrish Square `[2597.5, -11844.3]`.
The 376-vertex survey measures **12,758.8 m** horizontally in the local metre
grid: 25 full 500 m sections and a final 258.8 m. The two endpoints are on
the avenue, not at building centroids or the metro platforms.

## Survey and interpretation

- `web/valiasr/survey.js` preserves coordinates in decimetres from the
  bundled OpenStreetMap extract (`data/graph.gz`, decoded as in `src/map.rs`).
  Names 19, 28452 and 32259 in `data/search.gz` are spellings of Valiasr.
  The connected line follows the uphill arcs of Valiasr and Vanak squares
  (30241, 30240), stopping where it meets the Tajrish Square ring (30239).
  Near Motahhari the through line is interrupted by turning lanes. A short
  mapped crossing links `[918.3, -2611.8]` via `[912.2, -2615.9]` to
  `[910, -2616.9]`; chainage then follows the opposite trace uphill. The
  result describes the avenue, not legal turn directions for a car.
- Road edges and frontages use `data/scene.pack` in whole metres. The curb
  records refer to actual 13 m road edges, including the opposite bank
  of split carriageways. Tree slots and openings follow `web/cells/verges.js`;
  cutouts omit cross streets, interfering lots and dedicated entrances.
  The grade comes from `web/assets/terrain.bin`. Water strips are clipped to
  the terrain triangles; individual building fronts have level upperwork.
- Local captions use `data/search.gz` street, stop and landmark names.
  Bilingual shaded rest bays, brass route reliefs, plane-leaf finials,
  tree grilles, irrigation water and painted kerbs are original
  interpretations. Tree size, planting rhythm, signs, street furniture and
  frontage finishes are illustrative, not a census of contemporary fixtures.
  Distances on signs are along the route, not straight-line radii.
- The guide pins sit on the shared street furniture or facade frames; the
  views are offset onto a walking approach. No generic building lots are
  suppressed. The Valiasr, Vanak and Tajrish islands, City Theater, Azadi
  Cinema, Saei and Mellat gardens, museum buildings and market retain
  their own builders and collision plans.

The plan indexes small solid parts in 16 m cells. The renderer works in
250 m groups, sharing the city's plane-tree renderer and packing lettering
into one atlas per group. It hides and then releases distant groups, including
their label textures.
