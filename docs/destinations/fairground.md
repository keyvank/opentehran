# Tehran International Permanent Fairground · نمایشگاه بین‌المللی تهران

`fairground` covers the exhibition grounds and the two Parsian hotel sites. The main pin is at the **South Gate** on the paired Hafez lanes, rather than at the exhibition area's administrative centroid. The Azadi pin upgrades the existing guide entry at `[-916,-9983]`.

## Walks

- **South Gate → Expo Square.** Follow Hafez north, turning left for the flower show (7), pottery (27) and architectural models (6). Continue to the stepped roof of Hazrat Ibrahim Mosque and its garden pool. Cross the ring road to the waterside flag walk and look southeast for the curved ceremonial stand. West of the mosque, walk the full bend of the Hall of Nations (5).
- **West Gate → Tehran Square.** Cross Melal Square and follow Tehran Street east. Halls 38 (carpets) and 35 (wind and solar power) have opposite-facing entrances. From the fountain, head north to Milad's concert hall and the Persian Gulf pavilion (44). The numbered smaller buildings, including the 25/26 pairs along the bend, are exterior models.
- **Hotels.** Approach Azadi from Arghavan Street between the planted beds. Walk under the pitched glass porch to reception. At Esteghlal, enter from the northern roundabout for the West Tower lounge or follow the garden path east to the recessed balcony arcade. The hotel walks end at lobby level.

## Geographic and design references

- The local OpenStreetMap-derived `data/search.gz`, `/api/scene/{u}/{v}?buildings=2` packets and `web/assets/terrain.bin` supply names, streets, shell orientations and grade. The plan selects 47 individual footprint averages, including overlapping podiums, towers and small shell fragments. The surrounding roads, Japanese Garden, Chamran infrastructure and nearby campuses are outside the replacement set.
- [Iran International Exhibitions Co. visitor map](https://www.iranfair.com/map) and [published hall plan](https://cdn1.iranfair.com/files/publics/contact/map.jpg) (updated September 19, 2023): gates, hall numbers, the Expo pool, ceremonial crescent and relative positions. The [operator's photograph](https://cdn1.iranfair.com/files/publics/1200_169525f8a9d302163.webp) informed the stepped mosque roof, square minaret and flags.
- [Parsian Azadi](https://azadihotel.com/) and [Parsian Esteghlal](https://esteghlalhotel.ir/) hotel photographs: Azadi's asymmetric glazed strip, light stone, porte-cochère and low wings; Esteghlal's staggered towers, contrasting balcony and window grids, evening lighting and Grand Lounge. Historical names and development: [Azadi](https://en.wikipedia.org/wiki/Parsian_Azadi_Hotel), [Esteghlal](https://en.wikipedia.org/wiki/Parsian_Esteghlal_International_Hotel).

Sample anchors, in latitude / longitude using the game metre grid:

| Place | X, Z | Latitude, longitude |
|---|---|---|
| South Gate | 257, -9785 | 35.788193, 51.402840 |
| West Gate | -598, -9758 | 35.787950, 51.393392 |
| Expo Square | 280, -10098 | 35.791014, 51.403094 |
| Hall of Nations | 100, -10097 | 35.791005, 51.401105 |
| Milad Hall | -63, -9961 | 35.789779, 51.399304 |
| Azadi | -916, -9983 | 35.789977, 51.389878 |
| Esteghlal | 1174, -10037 | 35.790464, 51.412972 |

## Limits and checks

All meshes, signs, textiles and window graphics are generated locally. Roof sections, facade modules, heights, accessible door positions and indoor layouts are interpretations of the mapped envelopes. The themed shows, globe, tulip sculptures, gardens, jets and lighting sequences are original scene dressing, not a current event calendar or a surveyed reconstruction. Floors follow the game's terrain for continuous walking; collisions simplify seating banks, stalls and planting.

Checked the modules with `node --check`, the 20 unique arrivals against local collision and retained street footprints, and the mapped road and footpath centrelines against the plan. Sampled through-walks in the six rectangular show halls, the curved gallery and both hotel approaches. A headless Three.js geometry check with the local elevation grid verified finite buffers, geometry inside the declared bounds and hiding on departure.
