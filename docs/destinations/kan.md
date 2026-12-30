# Kan · کن

`kan-plan.js` contains 29 bilingual stops. `kan.js` streams them individually along with eleven short river reaches. Representative arrivals:

- **Kan Old Village** `[-10946, -7014]`: timber balcony, coloured sash windows and a garden court. Continue south past the sangak bakery and Ab Anbar Lane to the shrine and Sar Asiab Hosseiniyeh.
- **Kan Orchards** `[-11562, -6955]`: walk through three garden gateways beside an irrigation rill. Café Milan and Aghajoon are uphill.
- **Kan River** `[-12213, -8752]`: a timber crossing between the two road bridges. The main river walk follows about 1.62 km of bends, with a separate 247 m reach at Gol-e Sahra Café.
- **Shahran Paragliding Site** `[-10356, -11873]`: animated windsock and three wings in daylight. Bam-e Tehran, the forest park, Jangalak Valley and both springs have separate approaches farther down the mountain.

## References and limits

- The bundled `data/search.gz` supplies the exact grid positions for 25 pins, including the local Persian spellings of the lanes, religious buildings, food stops, parks and springs. English labels include transliterations and descriptive names. Kan Old Village uses the local **کن** district point. The orchard is a representative grove in the open plots west of the old village.
- The other three positions use mapped water and crossings: a point on the `k=11` stream and rounded midpoints of ways **1461501817** and **100199103** in `web/assets/bridges.json`. Those decks, ramps and travel surfaces belong to `web/bridges.js`. The added masonry is a design inspired by Kan's Haj Mohammad Ali Kani bridge; the unnamed mapped crossing is **not** identified as the historic structure.
- The local `/api/scene/{u}/{v}?buildings=2` packets supplied road tangents, river centrelines and building outlines. Nine specific footprints are replaced, keyed by their first two vertices. Building proportions and plot orientation follow available space, with setbacks for lanes and entrances. Paths, planted ground and water are draped on `web/assets/terrain.bin`; the stream follows that relief rather than a hydrological simulation.
- [کن (تهران), especially بافت معماری, رود کن and محلات کن](https://fa.wikipedia.org/wiki/کن_(تهران)) describes the traditional quarters, timber and sheet-metal roofs, earth construction, mulberry and walnut gardens, irrigation and the old bridge. The narrow house fronts, orchard walls, stalls, tiled courts, windcatcher, garden restaurants and lookout furniture are original interpretations. The Ab Anbar model illustrates the street name; the timber footbridge, trails, furnishings and animation are scenic additions. No historic reconstruction, current business status or public access to private gardens is implied.

## Checks

Node syntax checks covered all six modules. Local checks compared pins and approaches with the street packets, retained footprints, parking and road widths; all 29 approaches were clear on foot. A Three.js scene check with the local terrain and a stub canvas built all 40 groups, checked finite vertex data, indices, geometry bounds, day/night motion and departure/re-entry. Visual review belongs to the integrated game.
