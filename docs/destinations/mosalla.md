# Tehran Grand Mosalla · مصلای بزرگ تهران

The main arrival looks across the water to the twin minarets and the open
iwan. Walk around either side of the pool, through the tiled portico and
under the two vaults to the dome chamber. Turn back towards the white pen
nib and the northern shabestan for the book fair.

| Guide stop | Pin (city metres) | What to explore |
|---|---|---|
| Tehran Grand Mosalla · مصلای بزرگ تهران | 2224, −3764 | Ceremonial axis, lanterns and projecting iwan ribs |
| Tehran International Book Fair · نمایشگاه بین‌المللی کتاب تهران | 2391, −3973 | Central aisle, publishers’ stands, flared capitals and coffered ceiling |
| Mosalla Fountain Court · حوض صحن مرکزی مصلی | 2332, −3851 | Pool rim, jets and the view across to the west arcade |
| Mosalla East Ravaq · رواق شرقی مصلی | 2396, −3793 | Cross passage and covered walk past the fair marquees |
| Mosalla Dome Chamber · گنبدخانهٔ مصلی | 2146, −3668 | Open cardinal arches, radial paving and suspended lights |

## Placement and references

- Local `data/search.gz` fixes the two minarets at `(2171, −3808)` and
  `(2277, −3721)` and identifies the pool and ravaqs. The two long gallery
  footprints in `/api/scene/{u}/{v}?buildings=2` give the 38.8° rotation
  of the transverse axis. The pool is centred on the ceremonial axis;
  its search point `(2300, −3876)` falls inside it. The plan replaces ten
  specific shell outlines, including the stacked minaret footprints. Review
  the first-vertex keys if the street extract changes.
- [Mosalla architectural description](https://fa.wikipedia.org/wiki/مصلای_تهران):
  shell span of about 110 m, 72 m high iwan, 63 m dome, 140 m minarets,
  approximately 3,000 m² of water and the shabestans north of the court.
- [2025 court photograph](https://commons.wikimedia.org/wiki/File:Eid_al_Fitr_at_the_Imam_Khomeini_Mosque_%282025%29_%281404%29_123.jpg):
  double vault, dome through the opening, triple lamps, pennants, central
  jet and staggered tiers of gallery arches.
  [Night view](https://commons.wikimedia.org/wiki/File:Tehran_Grand_Mosala_-_panoramio.jpg):
  green gallery lights and gold lanterns.
- [2018 fair forecourt](https://commons.wikimedia.org/wiki/File:Tehran_International_Book_Fair_-_11_May_2018_10.jpg),
  [gallery detail](https://commons.wikimedia.org/wiki/File:Tehran_International_Book_Fair_-_5_May_2018_14.jpg)
  and [shabestan interior](https://commons.wikimedia.org/wiki/File:Tehran_International_Book_Fair_-_11_May_2018_07.jpg):
  pen nib, stalls, upper barrel vaults, signs, columns and ceiling lights.
  All geometry, patterns and book displays are procedural.

## Limits and checks

The scene combines the fair with the later iwan silhouette. The shabestan
is compressed to one playable exhibition hall and two outer wings. The
dome interior, chandelier, exact truss spacing, finishes, planting and
stall arrangement are interpretations. The pool follows the terrain mesh
and the stepped approach is a continuous walk. Game access does not imply
public access to every part of the real complex.

Checked the heritage plan, existing guide pins, neighbouring destinations
and `web/assets/metro.json`. Node checks used local street packets and
terrain, headless Three.js with canvas drawing stubbed, and projected
arrival geometry. Checks included finite vertices, bounds, pin and arrival
clearance, road widths, adjoining footprints and connected pedestrian
paths to the Mosalla-ye Emam Khomeini and Shahid Beheshti station approaches.
