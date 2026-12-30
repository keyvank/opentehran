# Tehran’s Jurassic Park & Spider Park · بوستان ژوراسیک و پارک حشرات

The `dinosaurs` cluster has eight bilingual stops in Saadat Abad, near Behrood. The two gardens are on opposite sides of Shaghayegh Boulevard.

- **Tehran's Jurassic Park** starts on the north apron of the rock entrance. Walk between the deer, under the moving head and along the three-toed tracks to **Tyrannosaurus Trail**.
- Take the eastern branch to **Dinosaur Hatchery**. Wait for the egg to hatch, then take the lower path to **Long-Neck Grove**. The west path passes the smaller sauropod.
- South of the grove are the **Triceratops Family** and the **Dinosaur Fossil Dig**. Look across the excavation for the plated herbivore, or walk uphill to the striped refreshment canopy.
- Start the northern walk at **Spider Park**. The mantis is downhill; uphill, the ladybird leads to **Pollinator Walk** and its flapping butterfly and hovering bee.

## References and limits

- [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), as packaged in OpenTehran. `data/search.gz` supplies the park references at `(-4298,-9999)` and `(-4204,-10191)`. The local `buildings=2` street packets (cells `-13…-10`, `-28…-25`) show the two separate green polygons, the water channel, bordering streets, parking aisles and neighbouring buildings. The visitor starts inside the gardens. The slopes come from `web/assets/terrain.bin`. This site is west of the existing Saadat Abad collection and northeast of Nahj/Farahzad. No building lots are replaced.
- [Persian overview](https://fa.wikipedia.org/wiki/پارک_ژوراسیک_تهران): location, moving animal models, scientific displays, hatching egg and adjoining giant insect park. The Commons photographs of the [grotto and deer](https://commons.wikimedia.org/wiki/File:Jurassic_park_tehran_1.jpg), [tall sauropod](https://commons.wikimedia.org/wiki/File:Jurassic_park_tehran_2.jpg), [horned dinosaur](https://commons.wikimedia.org/wiki/File:Jurassic_park_tehran_3.jpg) and [smaller long-neck](https://commons.wikimedia.org/wiki/File:Jurassic_park_tehran_4.jpg) informed silhouettes, rocky footings, planting and signs.

All models, skin patterns, lettering and motion are original procedural work. The selection, sizes, colours and placement of specimens, interior paths, railings, fossil display, web, kiosks and lighting are interpretations. The guide’s six exhibit names describe the walk; they are not separately mapped businesses. The animated displays run on a loop. The counters and excavation are scenery.

## Checks

Node syntax and Three.js geometry checks used local terrain, street packets and a stub canvas. Checked position and index validity, bounds, distance hiding and the eight camera approaches, including five metres ahead against the collision plan and nearby building outlines. Sampled the paths at 10 cm intervals along their centre and up to one metre either side, and checked vehicle exclusion against road widths and the water channel. Inspected CPU projections of the exhibits at the arrival bearings; browser review belongs to integration.
