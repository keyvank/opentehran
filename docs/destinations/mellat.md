# Mellat Park · بوستان ملت

The 19 entries in `web/destinations/mellat-plan.js` share surveyed local
frames with the scene builders. The existing **Mellat Park** map pin opens
on the Valiasr promenade. Follow the flowers west to the cascade, turn past
the Mother sculpture toward the lake, or take the southern walk toward the
round fountain and Cineplex.

The covered passage through the Cineplex is open, with the gallery and
screening hall on opposite sides. The posters, sculpture and short looping
Alborz cable-car projection are original. Other walks include the island
restaurant, zoo exhibits, steam engine, ping-pong garden, plant centre,
west-side 4D theatre entrance, Safaviyeh Bazaar and the Jam-e Jam arcade
with Sahar Bakery. Try night mode for the lanterns and fountain lights.

## References and limits

- **© OpenStreetMap contributors**, [map and attribution](https://www.openstreetmap.org/copyright):
  the local `data/search.gz`, `/api/scene/{u}/{v}?buildings=2`, and
  `web/assets/bridges.json` supply names, footprints, paths, bridge axes and
  park edges. The main water multipolygon is missing from those packets.
  The simplified island and banks use the [park map](https://www.openstreetmap.org/#map=17/35.7791/51.4093)
  as a geographic reference. Both footbridges use the game's existing
  decks and ramp model.
- [ArchDaily · Mellat Park Cineplex / Fluid Motion Architects](https://www.archdaily.com/115928/mellat-park-cineplex-fluid-motion-architects):
  curved glass curtain, concrete soffit and the opening between volumes.
- [Mellat Park](https://en.wikipedia.org/wiki/Mellat_Park) and
  [بوستان ملت (تهران)](https://fa.wikipedia.org/wiki/بوستان_ملت_(تهران)):
  the locomotive's history, musical fountain, planted walks, island restaurant,
  aviary, gazelles, names of the portrait busts and Mother statue.
  These were references only; no external photographs, models or films ship.
- The architecture is a playable interpretation. Interiors, colours, public
  art, locomotive placement, planting, signage and show timing are illustrative.
  No live business or zoological inventory is implied. Water follows the
  shared terrain mesh rather than changing the city's elevation field.
  The fountain choreography is visual, without audio.

## Local checks

Node syntax and headless geometry checks used the actual terrain grid and
local scene packets with a mock canvas. All 19 pedestrian arrivals cleared
the solids and remaining lots; the ten replacement footprints were matched.
Sampled passage and aisle lines, both footbridge axes with their ramps, and
the surface street centrelines remained open. Bounds, finite geometry,
sector hiding and the screening-hall camera ray were checked separately.
