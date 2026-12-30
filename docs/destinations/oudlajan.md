# Oudlajan historic houses · خانه‌های تاریخی عودلاجان

`oudlajan` covers three houses east of the bazaar. The two on Modarres Alley are about 61 m apart; walk out of the street gate and follow the same side of the lane. Each visit starts inside a courtyard, at pedestrian height.

| Stop | Map and photographic basis | Visitor route |
| --- | --- | --- |
| Kazemi Mansion · عمارت کاظمی | Local `عمارت کاظمی` at (3087, 2474). [Tahmasbi Alley and the house](https://fa.wikipedia.org/wiki/عمارت_کاظمی); [Arash G Tehrani’s facade photograph](https://commons.wikimedia.org/wiki/File:Emarate_Kazemi_-_Arash_G_Tehrani.jpg) and [courtyard, camera and orsi photographs](https://commons.wikimedia.org/wiki/Category:Kazemi_Mansion_(Tehran)). | Look across the lobed pool at the three arches and windcatcher. Enter the lower room to see the bellows camera and glasswork, or take the side passage to the north court and lane. |
| Modarres House · خانه موزه شهید مدرس | Local `خانه موزه شهید مدرس` at (3083, 2056). [House history and multiple courts](https://fa.wikipedia.org/wiki/خانه_وزیر_مختار_فرانسه); [restored house and exhibition photographs](https://commons.wikimedia.org/wiki/Category:Hassan_Modarres_House_(Tehran)), including the 2018 series, the cart, curtains, canopy, flowerpots and circular pool. | Enter the book-lined study on the west, or cross the arch on the east to the smaller domestic court and covered walk. |
| Nasir al-Dawla Mansion · عمارت نصیرالدوله | [Mapped house and Mehr photographs](https://commons.wikimedia.org/wiki/Category:Nasir_al-Dawla_Mansion), 35°40′52.8″ N, 51°26′05″ E, rounded to (3142, 2071). [Axial courtyard view](https://commons.wikimedia.org/wiki/File:Nasiroddowleh_House_20151125_01.jpg) and [elevated view](https://commons.wikimedia.org/wiki/File:Nasiroddowleh_House_20151125_17.jpg). | Follow the narrow channel to the star basin, then walk under the west arches for an oblique view of the screened gable and paired windcatchers. |

## Placement and interpretation

The first two pins come from `data/search.gz`. Frontages follow the local `/api/scene/{u}/{v}?buildings=2` street and building bearings (17.5° at Kazemi, 16° at the alley pair). The replacement filter matches just the two mapped house shells and two smaller generic roofs beneath Nasir’s north wing. No part of the Imamzadeh Yahya model or the traditional bazaar is included.

These are playable interpretations, not surveyed interiors or claims of current public access. Dimensions, side passages, stair runs and planting are fitted to free space between existing buildings. The Kazemi display is brought to ground level. Modarres compresses the courtyards into two, with open trusses in place of the exhibition roof. Nasir takes its form from the 2015 photographs, with the water restored and a walkable side gallery. Screens, textiles, the sepia panorama, signs and furniture are original procedural designs. No photographs are shipped.

## Checks

Checked the plan and renderer in Node using the terrain sampler and local street packets, including a 0.2 m pedestrian flood fill from each arrival to its street, secondary courts or galleries. Compared with adjacent buildings, road widths, existing sites, squares and the heritage, bazaar and cultural plans. Verified finite buffer attributes and valid indices, world bounds, camera centre rays, daylight/sunset/night updates and hiding on departure. The water uses a private texture transform; paved surfaces follow the grade and each basin has a level waterline.
