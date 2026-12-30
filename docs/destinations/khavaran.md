# Khavaran & Doulab · خاوران و دولاب

`khavaran` adds twelve walking arrivals in southeast Tehran. The three
Khavaran Cultural Center stops follow the southwest–northeast axis of the
campus. The separate Tehran Theater Complex is farther north.

| Place | What to try |
| --- | --- |
| Khavaran Cultural Center | Follow the rose tiles between the two pools into the gallery. Look up for the folded swallows. |
| Khavaran Arts Bazaar | Walk between the print, textile and pottery stalls under the striped awning. |
| Khavaran Football Pitch | Walk straight into the ball to shoot, or approach from the side to bank it off a rail. After a goal it resets in the other half. |
| Tehran Theater Complex | Walk through the central doors. The curtains part for a mechanical horse show and close on departure. |
| Doulab Zurkhaneh | Circle the octagonal exercise floor and watch the paired wooden clubs. |
| Zeytoon House of Culture | Walk between the seats for a fox and crow rod-puppet show. |
| Ahang Library | Enter beneath the open book to find the reading lamps and shelves. |
| Zeytoon Park | Walk up to the swings on either side of the silver olive branch. |
| Mahallati Flower Market | Walk through the western flower hall or cross between the plant benches. |
| Sahand Park Trades Museum | Visit the carpet loom, copper vessels and turning potter’s wheel. |
| Sahand Park | Walk around the diamond pond and its pair of pouring ewers. |
| Sahand Open-Air Theater | Follow one of three aisles to the santur and daf players. |

## References and limits

- The bundled OpenStreetMap-derived `data/search.gz` supplies the Persian
  names and locations. `data/scene.pack` supplies the lot outlines, path
  alignments, garden boundaries and pond. `web/assets/terrain.bin` supplies
  ground heights. Coordinates are in the city metre grid, with guide pins on
  public approaches instead of polygon centroids.
- [Khavaran Cultural Center](https://fa.wikipedia.org/wiki/فرهنگسرای_خاوران)
  describes the central building, galleries, open-air arts market and eastern
  football ground. The model follows the cluster of chamfered wings around
  `(6370,5245)`, the two market outlines around `(6277,5334)` and the small
  rectangular field at `(6417,5374)`. It keeps the market at terrain level
  for continuous walking rather than excavating the real sunken courtyard.
- [Tehran Theater Complex](https://fa.wikipedia.org/wiki/پردیس_تئاتر_تهران)
  describes the main hall, black boxes, stage and seating dimensions. The
  model uses a 28 m audience hall and roughly 23 m proscenium within the
  mapped massing; seating is reduced and the stage depth compressed. Side
  volumes are exterior models.
- The Zeytoon venues are placed by their separate POIs inside the mapped
  park; the extract has no corresponding individual shells. The flower market
  represents one long western shed rather than the whole bazaar. The open-air
  theatre's seating follows the mapped crescent, and the museum uses the
  small square footprint north of the pond.
- Facades, roofs, room arrangements, artworks, bilingual lettering, planting,
  lighting and silent animated performances are original interpretations.
  The shows and exhibits are game scenes, not claims about current programming
  or collections. The plan replaces 24 specific scene-packet parts by vertex
  signatures; other buildings, streets and surrounding places of worship stay
  in the base map.

After registry integration, run `node tools/check_destinations.mjs khavaran`
to check the guide cameras against the city's collision data.
