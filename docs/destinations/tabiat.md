# Tabiat Bridge walks · گردش در پل طبیعت

The original **Tabiat Bridge** pin still lands on the promenade at midspan.
The four new guide cameras start at ground level. Three face the foot of a
ramp, so walking straight ahead takes you onto the corresponding footway.

- **Flower Walk** — climb from Taleghani Park and follow the planted rails
  west, past the oval overlooks. Look north for the Alborz.
- **Coffee Terrace** — walk up to the serving counter under the east end.
  Look for the copper samovar, then turn back towards the tables.
- **Steel Tree Walk** — follow the lower approach west towards Modarres for
  a view up through the forked steelwork. Try it at night.
- **West Gateway** — read the bridge elevation by the Banader approach.
  Take the middle ramp from the lighthouse to the folded timber benches.

## References and limits

- Local `web/assets/bridges.json`, `web/assets/expressways.json`,
  `data/scene.pack` and `data/search.gz`, © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)
  (ODbL). Way `327418796` supplies the main alignment. The trim also follows
  `451826579` and `1428776590`–`1428776592`. Outline `430540330` informed the
  oval bays. The search data locates a coffee shop and the level-one food
  court near the east end.
- Diba Tensile Architecture, [Tabiat Pedestrian Bridge, ArchDaily](https://www.archdaily.com/566387/tabiat-pedestrian-bridge-diba-tensile-architecture):
  level plans, section AA and photographs of the steel branches, cable
  panels, folded slat seats, planting and low lights. See also
  [پل طبیعت](https://fa.wikipedia.org/wiki/پل_طبیعت) for the architecture,
  opening date and visitor facilities. All textures and geometry are original.
- `web/bridges.js` supplies the decks, trusses, ramps, piers and walking
  heights. The timber finish, tube sleeves and lighting follow that model's
  dimensions and pier positions. The two upper ovals with skylights, side
  stairs and glazed dining gallery are scenery. Walk on the existing main
  and lower paths. The café's hillside serving area, furnishings, diagram,
  lights and descriptive stop names are interpretations, not a tenant survey.
  Collision covers the ground-level furniture, counter, diagram and east
  pier; the deck trim leaves the roadway collision map clear.

## Checks

Node syntax, place uniqueness and camera clearance against other plans and
local street lots. Built with Three.js, the local terrain and bridge data
and a canvas stub for all three skies; checked visibility, bounds, finite
attributes and indices. Sampled approach heights and both carriageways.
Tested the added triangles against a 2 m wide walking lane on the main deck
and 1.2 m on the narrow approaches, to 2.14 m above the walking surface.
