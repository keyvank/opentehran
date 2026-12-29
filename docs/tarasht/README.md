# Sharif Technology Tower · برج فناوری شریف

Open **J → Tarasht → Sharif Technology Tower**. The first view looks southwest across Salehi from the opposite pavement. **N** changes the sky and office lighting. **Sharif Tower · Entrance** starts immediately outside the recessed entrance. Walk straight through the open glass doors to reception. To reach the west side of the building, choose **Azadeh Alley**.

![Sharif Technology Tower from across Salehi Boulevard](after/salehi.jpg)

## Walks and comparisons

| Stop | Earlier scene | Updated scene |
|---|---|---|
| Salehi and Akbari | [Street](before/salehi.jpg) · [above](before/aerial.jpg) | [Street](after/salehi.jpg) · [above](after/aerial.jpg) · [sunset](after/dusk.jpg) |
| Salehi Boulevard | [North elevation](before/front.jpg) | [Day](after/front.jpg) · [night](after/night.jpg) · [entrance](after/doors.jpg) · [reception](after/lobby.jpg) |
| Behind the tower | | [South elevation](after/rear.jpg) · [Azadeh](after/alley.jpg) · [Akbari](after/akbari.jpg) |
| Tarasht | [Block interior](before/tarasht.jpg) | [Block interior](after/tarasht.jpg) · [Lotfali Khani](after/lane.jpg) · [student residences](after/dorms.jpg) |
| Tarasht Park | [Park](before/park.jpg) | [Park](after/park.jpg) · [football field](after/pitch.jpg) |
| Sharif University | [Azadi gate](before/campus.jpg) | [Azadi gate](after/campus.jpg) · [Line 2 approach](after/sharif.jpg) |

From the **Daneshgah-e Sharif** Line 2 street exit, follow Teymouri northwest. At the large intersection take the western branch of Salehi, pass Akbari and look left for the two pale wings. **Tarasht** station on the same line is farther north, closer to the Tarasht 3 residences. The metro button beside each guide entry uses the nearest in-bounds surface entrance.

## What is mapped

- [OSM way 1108121954](https://www.openstreetmap.org/way/1108121954) is the building outline, tagged `height=40`. The north corners are 43.86 m apart, rotated about 1.06° from the city grid. The two 17.46 m wings flank an 8.94 m opening recessed 5.2 m. The projected rear wall, stair return and roughly 34.4 m depth come from the same polygon. The roof plant rises above the main parapet.
- Salehi uses 4292765, 892671625, 4316764 and 892671626. Akbari uses 465869543, 4316765 and 1421531700. The corner slip lane is 182328358; Azadeh is 73834092. New paving meets the existing Azadi surface at the edge of its coverage.
- Tarasht Park (203193350), Razzaghi Park (203193332), the football field (202037375), the Tarasht 3 site (1102167460) and the Azadi gate location (node 10133005569) follow the local extract. Mapped apartment blocks include 325324985, 325324987, 1108121955, 1419094758 and 1419094759. The street packs also contain estimated infill where footprints were missing.

## Photographic references and estimates

- Sharif Technology Park's [project description](https://techpark.sharif.ir/tarasht/) identifies the Salehi–Akbari location and opening in spring 1400 SH (2021). Its [technology complexes](https://techpark.sharif.ir/tech-complex/) page has the completed building at street level (image uploaded December 2022). The [December 2020 project panel](https://techpark.sharif.ir/wp-content/uploads/2020/12/اسلایدر-scaled.jpg) shows the central recess during construction.
- The [September 2021 project catalogue](https://techpark.sharif.ir/wp-content/uploads/2021/09/Tarasht-tower.pdf), especially page 3, shows the opposite side, continuous glazed spine, side slots and twin rooftop housings. The [August 2019 design catalogue](https://techpark.sharif.ir/wp-content/uploads/2019/08/کاتالوگ-برج.pdf) includes earlier renderings. Completed photographs take precedence for the street elevation.
- [Tarasht street](https://commons.wikimedia.org/wiki/File:Tarasht,_Tehran,_Iran_-_panoramio.jpg), [local traffic](https://commons.wikimedia.org/wiki/File:Tehran_Tarasht_traffic.jpg), [campus buildings](https://commons.wikimedia.org/wiki/File:Sharif_University_of_Technology.jpg) and [university gate](https://commons.wikimedia.org/wiki/File:Sharif_univ.JPG) informed materials, tree planting, curb paint, signage and the campus entrances.

The office courses, 5.18 m podium, fin spacing and projection are visual estimates. Reception is an illustrative walkable interior; the lift doors and upper offices are scenery. Other façades, retail assignments, parked cars, garden paths and public furniture are reconstructions. The reference photographs and PDFs are not distributed with the scene. The local materials and OSM attribution are listed in the [source register](../../web/assets/city-credits.txt).

## Rebuild and review

`python tools/tarasht.py iran.osm.pbf` rebuilds `web/assets/tarasht.json` with pyosmium and Shapely 2. Use the same extract as `data/scene.pack`. Local runtime assets are included. With the [browser-check setup](../../README.md#browser-travel-checks), run `node tools/check_world.mjs 0003` for bilingual guide lookup, arrivals, the station-to-lobby walk, collisions and driving. `node tools/capture_tarasht.mjs /tmp/opencode/tarasht-review` renders the comparison cameras; append view names to limit a run. The two elevated views use inspection cameras.
