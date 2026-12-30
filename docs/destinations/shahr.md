# Park-e Shahr · پارک شهر

`shahr` covers the public garden between Vahdat-e Eslami, Fayaz Bakhsh, Khayyam and Behesht, and the Sangelaj playhouse across Behesht Street. The 20 guide stops are walking approaches. From the south gate, follow the jets to the circular fountain. The western walk goes towards the clock, tulip beds, open-air stage and library; the eastern one leads past the tea garden, bird garden and lake to the aquarium.

## Placement and references

- The project's OpenStreetMap-derived `data/search.gz` and `/api/scene/{u}/{v}?buildings=2` packets (primarily cells 2–4 east, 4–5 south) supply POI names and positions, the park boundary, footpaths, the two long water polygons and the lake's irregular shore. The fountain crossing is the approach for the overall park. The library, theater, aquarium, teahouse, mosque, bird garden and drinking point use local pins. Seven rebuilt footprints are matched by centre **and** vertex; other mapped buildings, including those by the north entrance, are retained. The library's passages follow the through paths in the packets.
- [Hamshahri, آشنایی با بوستان شهر](https://www.hamshahrionline.ir/news/182175/آشنایی-با-بوستان-شهر-تهران): boundaries, western woodland, eight large aviaries, bird species, the former shelter's two entrances and the library.
- [Tehranica, پارک شهر تهران](https://tehranica.info/attractions/trip/park/پارک-شهر-تهران/): boating, stepped fountain jets, stone lion, peacock, clock and spring tulips. The [park overview](https://en.wikipedia.org/wiki/Park-e_Shahr_(Tehran)) lists the outdoor stage, exercise and play facilities. [پارک شهر](https://fa.wikipedia.org/wiki/پارک_شهر) describes the birdwatching equipment beside the cages.
- The Commons camera locations for [bird cages](https://commons.wikimedia.org/wiki/File:City_Park_(Park-E_Shahr)_Bird_Cages_-_panoramio.jpg), [birds site](https://commons.wikimedia.org/wiki/File:City_Park_(Park-E_Shahr)_Birds_Site_-_panoramio.jpg) and [animal statue](https://commons.wikimedia.org/wiki/File:City_Park_(Park-E_Shahr)_Animals_Statue_-_panoramio.jpg) help place the east garden. Camera positions are approximate, not surveyed object locations.
- [تماشاخانه سنگلج](https://fa.wikipedia.org/wiki/تماشاخانه_سنگلج): Behesht frontage, 25 Shahrivar name and opening production *Amir Arsalan*. Its published 35.681444° N, 51.410028° E gives approximately (908, 2059) in the game grid.

## Interpretation and checks

The silhouettes, facade details, art, signs, plants and water effects are original interpretations. Placement within the garden is approximate for the clock, sculptures, stage, sports and play equipment, scope pavilion and individual cages. The two aquarium pins are interpreted as entrance pavilions with visible tanks at grade. No underground interior is implied. Pools follow the shared terrain rather than flattening the city. Boat activity, flower season and illuminated jets are illustrative.

Checked the modules in Node, sampled arrivals and local path and road centrelines against the collision plan, and built the batches with the real terrain grid and a stub canvas to check mesh bounds, finite vertices, camera clearance and visibility changes. All references are for placement and subject matter only; the scene has no external runtime requests.
