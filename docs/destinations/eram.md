# Eram Park · پارک ارم

The **Eram Park** guide pin opens on foot facing the midway gate. Continue through it to the wheel, turn east for the coasters, or walk west past the dodgems and south to **Lake Island**. Both bridges are open to walkers. The northwest **Magic Castle** has an open passage into a covered arcade. The zoo entrance is on the other side of the lake, near the end of the second footbridge.

## References

- Local `data/search.gz`, street packets (`/api/scene/{u}/{v}?buildings=2`), and `web/assets/terrain.bin`: road and path alignment, the replacement footprints, animal locations and elevation.
- Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), ODbL. [Lake relation 4108418](https://www.openstreetmap.org/relation/4108418) supplies the simplified two-basin shore and approximate island. [Eram Park](https://www.openstreetmap.org/way/100184558), fairgrounds [828793719](https://www.openstreetmap.org/way/828793719) and [828793720](https://www.openstreetmap.org/way/828793720), wheel node 6578564071, ride nodes 7736755448–52, coaster way 828793718, castle way 608944254, zoo way 100184666 and pond way 1293934271 were consulted via Overpass.
- [Eram-e Sabz ride list and photographs](https://erampark.ir/amusement_park) and [park site](https://erampark.ir/): local names, silhouettes, colours, boating and fishing. The models, lettering and animated motion are procedural; the scene does not load photographs or remote map data.

## Scope and checks

The wheel, two towers, swings and coaster area follow mapped centres. Exact mechanisms, track layouts, ride sizes, placement of the other attractions, arcade, kiosks, exhibits and lighting are illustrative. Fairground numbers vary between map labels and the operator's catalogue. The animals represent selected mapped exhibits, not a current inventory. Rides and boats animate as scenery; the player explores on foot. Water and decks follow the sampled city terrain, so the water is not perfectly level.

The park streams in six groups. Painted geometry and luminous trim are batched separately; moving cabins, horses, boats and trains use instancing. Only the generic Magic Castle and zoo gate shells are suppressed. Checks use Node, the local geometry and the terrain sampler for arrival clearance, ride enclosures, vehicular lanes, pedestrian deck access, finite transforms and distant visibility.
