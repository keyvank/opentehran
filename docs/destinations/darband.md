# Darband · دربند

Seventeen walking arrivals cover Sarband Square, the chairlift, the cafés and
Pas Ghaleh, plus the high section at Dogholou Falls and Shirpala Shelter.
`Darband` opens on the riverside path; `Darband Square` is still the separate
spring farther south. The centre of `Sarband Square` uses the existing
mountaineer and plinth in `square-art.js`, dressed here with a climbing rope,
straps, plaque and flowers.

Try **Bagh-e Behesht Restaurant** to see the curved orange balconies and
cascade, **Koohpaye Restaurant** for the walk over the river to the arcades,
and **Kooh Nama Café** for a close view of the carpeted takhts. The lift seats
move; boarding is not implemented. The water and terrace lights use the same
time and day/night controls as the rest of the city.

## References and interpretation

- Local `data/search.gz` and `/api/scene/{u}/{v}?buildings=2`, derived from
  [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)
  (ODbL): Persian and English names, restaurant and mountain POIs, the
  Sarband–Pas Ghaleh route, watercourse, footprints and the outline of the
  high shelter. Locations in the plan are in OpenTehran's metre grid.
  Terrain is sampled from `web/assets/terrain.bin`.
- [Darband, Tehran](https://en.wikipedia.org/wiki/Darband,_Tehran) for the
  village and café trail; Wikimedia Commons photographs for visual study:
  [Bagh-e Behesht](https://commons.wikimedia.org/wiki/File:Darband,_Teher%C3%A1n,_Ir%C3%A1n,_2016-09-18,_DD_16.jpg),
  [garden parapets and lamps](https://commons.wikimedia.org/wiki/File:Summer_Time,_A_Resturant_in_Darband,_Tehran,_Iran_-_panoramio.jpg),
  [shop displays](https://commons.wikimedia.org/wiki/File:0978.Stores.Darband_(1405186693).jpg),
  [stone lanes](https://commons.wikimedia.org/wiki/File:Darband_road_1_-_panoramio.jpg),
  [Sarband from above](https://commons.wikimedia.org/wiki/File:Sarband_from_above_2023.jpg)
  and [the shelter and twin falls](https://commons.wikimedia.org/wiki/File:Shirpala_Shelter.jpg).
  Geometry, signs, textiles and water textures are procedural. The pack loads
  no external imagery.
- Interpretive exterior models, not measured buildings. The chairlift is
  aligned near the mapped lift label, with estimated terminals and adjusted
  clearance over the village. Seating, bridges, heights, small vendors, and
  many façades are illustrative. The walking surface follows the 32 m terrain
  grid, so the water and decks follow its slope rather than a hydraulic model.
  The stretch between the village and the high falls uses the base game's
  trails. Rocks and rails have approximate collision; no indoor routing.

## Checks

Node syntax checks and an offline build with the game terrain, local street
packets and a canvas stub verified all 17 arrivals, six metres of forward
clearance against pack solids and remaining lots, the 14 bridge centrelines,
the 22 replaced footprints, finite mesh attributes and indices, lazy creation
and distant hiding. The footprint test accepts either the polygon's first
vertex or its centre when the polygon is unavailable. Shared street furniture
and the final WebGL lighting need the integrated game for visual review.
