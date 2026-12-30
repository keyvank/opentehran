# Lavasan · لواسان

The walk follows the **north bank at the western end of Lavasan**, then climbs to Bustan Sixth and Imam Khomeini Boulevard. All five arrivals lie within `X 18090…19258, Z −13130…−12336` on the playable grid. The closest of them is over 5 km from the East pack’s Latian Forest Park. The water and the paired footpaths here are already in the city packets.

| Guide stop | Arrival (X, Z), m | What to explore |
| --- | --- | --- |
| Lavasan Airplane Restaurant | 18159.5, −12536.9 | Walk round the landing gear and under the wings to the tea counter and umbrella tables. The stair and cabin are exhibits, not climbable. |
| Lavasan Lake Promenade | 18460.4, −12446 | Cross the octagonal tea shelter to the reed beds and watch the ducks from the rail. |
| Lavasan Park Cycle Loop | 18777.8, −12391.9 | Follow the eastern circular path past the oversized bicycle to the covered racks. |
| Bustan Sixth Villa Walk | 18846.7, −12735.5 | Walk uphill along the stepped stone wall, through the arch and around the small forecourt. The house itself is closed. |
| Lamiz Coffee · Lavasan | 19208.8, −13092.9 | The Sky Center ground-floor café has boulevard and side entrances, a communal table, lounge and curved coffee bar. |

## Survey and interpretation

- **Placement:** OpenStreetMap contributors via the local `data/scene.pack` and `data/search.gz`, checked against `web/assets/terrain.bin`. See [the park and restaurant](https://www.openstreetmap.org/#map=18/35.81328/51.60054), [the waterfront](https://www.openstreetmap.org/#map=17/35.81206/51.60562), [Bustan Sixth](https://www.openstreetmap.org/#map=18/35.81487/51.60836) and [the boulevard](https://www.openstreetmap.org/#map=19/35.81802/51.61229). The local index pairs پارک لواسان with رستوران هواپیمای at the 21-vertex aircraft footprint and marks دریاچه لواسان in the water. The guide uses the nearest western pedestrian roundel for the lake, and the next distinct roundel for the cycling stop.
- **Café:** [Lamiz’s Lavasan branch page and photo gallery](https://lamizcoffee.com/branches/lavasan/) identify Sky Center, ground floor. The curved gold counter, grinders, dot wall, large indoor fig, light strips and pale tables interpret those photographs. The two entrances, exact fittings and upper façade are approximate. Only the west L-shaped shell is replaced.
- **Villa walk:** The park-side street is labelled بوستان ششم in the local index. The house follows the five-point, nominally 7 m building there. Its rose-stone gateway, round bay and roof colours draw on the Galandovak photographs [villa gate](https://commons.wikimedia.org/wiki/File:Lavasanat,_Galandoak_سردری_یک_ویلا_در_اطراف_سد_-_panoramio.jpg), [glazed corner](https://commons.wikimedia.org/wiki/File:Galandoak_ویلاهای_نازنین_کلا،_گلندویک_-_panoramio.jpg) and [roofline](https://commons.wikimedia.org/wiki/File:Galandoak_ویلاهای_اطراف_سد_لتیان_-_panoramio.jpg). This is a neighbourhood study, not an identification of a particular residence or a claim of public access.
- **Landscape:** [Lavasan view](https://commons.wikimedia.org/wiki/File:Lavasan_view.jpg) and [Sajjad Tolouei’s July 2019 lake photograph](https://commons.wikimedia.org/wiki/File:Latyan_Dam_2019-07-14_16.jpg) informed planting, colour and the contrast between the bank and the hillsides. Shoreline levels change. The park shelters, bicycle artwork, rental display, tables, signs, airframe profile and livery are original interpretations; the packet establishes the restaurant’s orientation and footprint, not its aircraft type or operating status. No external images are loaded.

## Checks

Checked the modules with `node --check` and constructed all five groups offline with the project terrain, Three.js and a canvas stub. Checked finite mesh attributes, world bounds, sky changes, near-only animation and removal on departure. Compared the three replacement fingerprints to the scene packets, sampled road and footpath widths, checked the local atlas arrivals and walked collision probes at 0.1 m intervals through each stop. The entrance cameras use the terrain underfoot; the house frontage alone drops about 4 m. Surface batches are cut to the terrain grid via `Field`/`Plaza`, while roofs and the airframe use local datums.
