# Azadi Sports Complex · مجموعه ورزشی آزادی

The `sports` plan adds 23 stops around the existing Azadi Stadium. The stadium, its pitch arrival, and its own collision and building replacement remain in `sites.js` / `sights.js`.

## Walks

- **Azadi Sports Complex** faces the east gate. **West Gate** looks down the boulevard from the Olympic Hotel side. Follow the planted median past the hotel towards the swimming hall and the indoor arena.
- **Azadi Indoor Stadium** is a **historical reconstruction of the pre-March 2026 hall**. Walk under the north portico and through the open aisle, or choose **Arena Court** to start beside the volleyball court. The championship pool and the five smaller halls also have open ground-floor approaches. Seating decks, upper stairs, diving platforms and the hotel interior are scenery.
- **Azadi Lake** and **Azadi Rowing Club** start on separate walkable pontoons. Watch the sculls from the decks or follow the bank. For other moving scenes try the velodrome infield and the karting circuit.
- The north-west group includes basketball, volleyball, both wrestling halls, the Iranian conference / weightlifting hall, and two banks of tennis courts. The national-team camp, football grounds 2–4, archery field and skating oval have separate arrivals.

## Sources and interpretation

Positions are in the OpenTehran metre grid (`x = (lon − 51.4) × 90500`, `z = (35.7 − lat) × 110950`). The local `search.gz`, scene and detail packets, `web/assets/large-areas.json` shoreline and terrain grid were used with **© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), ODbL 1.0**. See the [map data credits](../../README.md) for the imagery-derived building and elevation sources. The following [OSM map area](https://www.openstreetmap.org/#map=16/35.72570/51.27001) features informed the layouts:

| Area | OSM ways / references |
|---|---|
| Campus, east and west approach roads | 158264390, 628749016, 393028865–66, 1016874988 |
| Indoor arena, pool, hotel | 521987618, 158264259, 240810611 |
| Five Halls | 240810616, 240810619, 240810621–23 |
| Cycle infield, tennis and football | 302730106; 158264392–416, 704106425, 943920479–80; 513395441, 702097541 |
| Archery, kart circuit and skating | 158264410, 485914458–63, 704094302, 1293051767–68 |

Visual references: [complex gate photograph](https://commons.wikimedia.org/wiki/File:Azadi_Sport_complex_2.jpg), [indoor stadium exterior, court and history](https://en.wikipedia.org/wiki/Azadi_Indoor_Stadium), [velodrome location and cycling photographs](https://en.wikipedia.org/wiki/Azadi_Velodrome), and the [campus facilities list](https://en.wikipedia.org/wiki/Azadi_Sport_Complex). The oval mapped as a pitch fits the cycling infield; the surrounding banking and stands are inferred. All geometry, score panels and painted graphics are generated locally. No reference images are shipped.

The scene combines different dates. Building heights, interiors, court colours, signs, gate positions along the mapped approaches, plantings, paths, pontoons and lighting are illustrative. The actors run short demonstration loops. The water and playing surfaces follow the game's elevation mesh; they are not survey-level horizontal planes. There is a flush pedestrian crossing at the south bend of the velodrome. In-game routes and open doors do not imply present-day access.

## Checks

Checked the modules with Node's syntax checker. A Three.js smoke test with a mock canvas and the served terrain visited every stop, checked finite geometry and scene bounds, sampled both boat paths and the hall and dock approaches, and checked arrival clearance against the local packet footprints, stadium and square collision. Sampled 1,014 drivable road segments in bounds at their centre and 1.35 m either side. Visual review is separate from these geometry checks.
