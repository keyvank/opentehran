# Chitgar Forest Park · بوستان جنگلی چیتگر

`chitgarforest` adds six pedestrian stops in District 22. **Chitgar Park** keeps the featured name and location. Its approach looks through the west picnic grove toward a roofed table, tea and a kilim. At **Ariasb** follow the outer rail to the opening on the east. On the other side of the park, the **mountain bike trail** and **speed circuit** have moving cyclists. **Bike hire** and the **trail buffet** are by the eastern paths, west of the speed course. The lake promenade, its separate north cycleway and the National Botanical Garden lie outside this pack.

## Survey and references

OpenTehran's OpenStreetMap extract (`data/search.gz`, `/api/scene/{u}/{v}?buildings=2`, `web/assets/large-areas.json`, © OpenStreetMap contributors) supplies the forest polygon, path segments, roads, building outlines and POIs. The coordinate pairs below are east/south metres in the city frame.

| Stop | Guide point | Basis |
|---|---|---|
| Chitgar Park | −17236, −3882 | Existing park pin, between the western forest drives |
| Ariasb Riding Club | −16404, −3743 | Mapped club; sand ring aligned with the long south building, `atan2(-21,74)` |
| Mountain Bike Trail | −15271, −2766 | Southern bend on the closed path near پیست کوهستان |
| Forest Bike Hire | −14757, −2897 | ایستگاه کرایه دوچرخه; counter parallel to the access spur |
| Trail Buffet | −14673, −2754 | بوفه تغذیه; serving side faces the footpath |
| Forest Speed Circuit | −14626, −2824 | Western straight of the folded track by پیست سرعت |

The [Persian park overview](https://fa.wikipedia.org/wiki/بوستان_جنگلی_چیتگر) describes the eastern cycling facilities, western picnic shelters, rental stands, grills, Eldar pines, cypress, ash and redbud. [Chitgar Park](https://en.wikipedia.org/wiki/Chitgar_Park) places the forest in District 22. Visual references: the [open picnic understory](https://commons.wikimedia.org/wiki/File:Chitgar_Park_-_panoramio_(1).jpg), [multi-stem planting and dry ground](https://commons.wikimedia.org/wiki/File:Chitgar_Park_-_panoramio_(2).jpg), [woodland edge](https://commons.wikimedia.org/wiki/File:Chitgar_Park_-_panoramio_(3).jpg) and [painted gates and timber hut](https://commons.wikimedia.org/wiki/File:Closed_Chitgar_Park_during_coronavirus_pandemic.jpg). Photographs informed the design only. Geometry, atlas signs and kilim artwork are procedural.

## Interpretation and checks

The six groups are selected clearings within a much larger park. The two rendered loops follow closed ways in the local packets (about 1.2 km of speed track and 0.62 km of mountain track). They do not represent every route or the full published course lengths. The mountain return moves a few metres inward from the service road. Start gantries, planting, picnic layouts, stalls, ring, jumps and visitor activity are interpretations. The grove renderer supplies the nearest available tree habits. Small plants and moving visitors allow passage. The riders retire at night; shared park lighting follows the city sky.

Checked syntax, place and coordinate conflicts, approach clearance, mesh bounds and finite attributes against the live local terrain in Node. Sampled adjacent road centrelines and edges, existing footprint boundaries and rider paths against the pre-render collision plan. No packet buildings are suppressed. Also checked night switching and hiding the six groups on departure. Browser review is part of central integration.
