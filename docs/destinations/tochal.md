# Tochal · توچال

`tochal` upgrades the former **Tochal** pin to the resort entrance and adds
20 other arrivals. The Health Road leads around the valley to the lower
terminal. There are two different viewpoints: the valley bend on the walk
and the south-facing **Bam-e Tehran** terrace near the top car park. For the
mountain itself, visit **Tochal Summit** or follow the marked ridge path
east from Station 7. The ski bowl and hotel are on the *north* side.

## Placement and references

- OpenTehran's local OpenStreetMap extract (`data/search.gz`, `data/graph.gz`,
  `data/scene.pack`; © OpenStreetMap contributors) supplies the place names,
  Health Road and summit trail centrelines, building outlines, parking aisles,
  service roads and recreation sites. The plan uses the game's projection
  from 51.4° E, 35.7° N, with east/south in metres. The lower entrance is at
  about 35.81356° N, 51.39880° E. The four telecabin stops are at approximately
  35.81975/51.40714, 35.83249/51.40830, 35.85775/51.39978 and
  35.88185/51.40832. The two shelter outlines at 35.88435/51.41988 anchor
  the summit.
- [Tochal Complex](https://en.wikipedia.org/wiki/Tochal_Complex) and
  [Tochal](https://en.wikipedia.org/wiki/Tochal) give the relationship of
  lifts, hotel, peak and pistes. Visual references:
  [approach](https://commons.wikimedia.org/wiki/File:Tochal_sport_complex.jpg),
  [gondola](https://commons.wikimedia.org/wiki/File:Tochal-telecabin.jpg)
  and [lattice towers near Station 7](https://commons.wikimedia.org/wiki/File:Tochal-7th-Station.jpg).
  All models and sign art are procedural; no reference photos are shipped.
- `web/assets/terrain.bin` supplies the actual game slopes. Snow, pavements,
  pools of lamplight, pylons and lift clearance are fitted to those slopes.
  The published 3,964 m summit elevation on the sign differs slightly from
  the sampled 32 m relief grid.

## Interpretation and checks

The route connections, wheelhouse layouts, pylon spacing, sag, operating
speeds, chalet details, snowline and course furniture are approximations.
The coaster is compressed to the sled hill; the zipline and chairlift
landings are offset from paths. Cabins, chairs, sleds and the zipline rider
are moving scenery. Exploration is on foot or by the guide arrivals. The
views use the game's existing draw distance and fog.

Checked the 21 unique guide positions and camera offsets against local
street packets, retained footprints and planned collision shapes. Sampled
the two cable strands against the terrain between supports. Node checks
also exercised lazy geometry creation, bounds, finite attributes, camera
clearance and departure hiding across all five lift sections.
