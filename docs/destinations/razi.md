# Razi Park · بوستان رازی

The `razi` plan covers the central and southern recreation grounds in Tehran’s District 11. Its 13 guide stops are on foot.

- **Razi Park** starts at the Moradi Street west entrance. Follow the copper canopy east to **Razi Amusement Park** and its moving wheel and flying chairs. **Razi Paintball** has a walk-through west gate.
- **Razi Park Lake** looks across the fountains toward **Razi Park Lighthouse**. The **Razi Lake Footbridge** stop starts at the east ramp. Cross to the western promenade or follow the bank to the **Razi Lake Fishing Pier** in the north basin and the **Razi Lake Boat Landing** in the south. Try sunset and night for the beacon, bridge lights and lanterns.
- **Razi Cultural Center** opens onto a cross-shaped walk. Visit **Fanous Gallery**, the reading room of **Razi Library** and **Razi Park Handicrafts Bazaar**. The gallery’s original lighthouse prints are also the posters at **Razi Cineplex**, where the central aisle leads to a short animated lake scene.

## Sources and interpretation

- The bundled `data/search.gz` supplies the west entrance, cultural center, library, amusement park, paintball and cinema positions. `data/scene.pack` supplies the 25-vertex shoreline, paths, streets and building outlines, via `/api/scene/{u}/{v}` for columns −3 and −2, rows 7–9. See the [park on OpenStreetMap](https://www.openstreetmap.org/#map=17/35.66965/51.39185) and [local data credits](../../README.md#data-pipeline-and-credits) for OpenStreetMap and imagery-derived footprints.
- `web/assets/bridges.json` records [footbridge way 670773232](https://www.openstreetmap.org/way/670773232). The game’s shared overpass supplies the raised deck, rails and ramps. The custom light strips and trestles follow a simplified centerline. Only eight individual extrusions are replaced: the library, a small round-garden structure, five arcade sections and the cinema.
- Persian descriptions of [Razi Park](https://fa.wikipedia.org/wiki/بوستان_رازی), [Razi Cultural Center](https://fa.wikipedia.org/wiki/فرهنگسرای_رازی) and [Razi Cineplex](https://fa.wikipedia.org/wiki/پردیس_سینمایی_رازی) inform the reported 40 m lighthouse, fishing, boating, craft stalls, gallery name and cinema. [Mehr’s cultural center photographs](https://www.mehrnews.com/photo/3862468/فرهنگسرای-رازی) provide context. All models, prints, signs and animation are procedural.

The lighthouse position and finish, piers, pavilions, arcade tenancies, plantings, interiors, rides, visitors and fountain program are illustrative. The lake follows the local terrain grid to meet the walks without altering city elevations. The boats, rides and short film are scenery. The scene does not represent operating schedules, ride availability or a current survey.

## Checks

Node syntax checks and an in-memory Three.js build with the packaged terrain covered the five streaming zones, finite geometry, bounds, sky changes and departure. The local scene packets were checked for lot matches, clear approaches at all 13 pins, street and footpath clearance, and continuous pedestrian routes along the bridge, onto both piers and through the public entrances.
