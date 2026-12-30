# Bahman and south Tehran · بهمن و جنوب تهران

`bahman` adds 40 bilingual guide stops in 36 locally oriented sites. The long
buildings are easiest to explore on foot. Try these walks:

* **Bahman Cultural Center** — enter below the fanlight. The converted sheds
  have exposed tie trusses, a banded brick chimney and working flywheels.
  Visit the pool deck to the west or the moving brass orrery in **Khajeh
  Nasir Science Hall** to the east. **Chaplin Cinema** and **Shahid Fahmideh
  Library** occupy separate arms of the north wing. Look for the marquee
  and book spines on the two entrances.
* **Bahman Tea Garden** — take the radial walks to the tea pavilion, then go
  southeast to the circular **Fadak Hall** and the covered **Bahman Fruit &
  Vegetable Market**. The campus also has **Fadak Sports Hall**, **Bahman
  Food Court**, **Bahman Book City** and **Jahan Pahlavan Zurkhaneh**.
* **Javadiyeh** — the clock and wheel pavilion in **Javadiyeh Park**, **Gol-e
  Yas Kebab**, **Hemmatiyeh Mosque**, the **Jigaraki Row** on the bridge
  approach and a practice rally at **Velayat Park Tennis Courts**. **Sardar
  Jangal Park** has outdoor chess tables under a timber pergola.
* **Nazi Abad** — walk south through **Lotus Mall** under the folded-petal
  canopy and along the shop galleries to the **cineplex**. Compare **Hatami
  Passage** with the wider **Madaen Passage**, the **Behbood** displays,
  **Hatami Carpets** and **Choubi Café Restaurant**. Other stops include
  **22 Bahman Park**, **17 Shahrivar Park**, **Shahid Motahari Library**,
  **Shahid Marghoubkar Sports Complex** and its **outdoor pool**.
* **Khani Abad and Bahmanyar** — visit **Ostad Shahriar Cinema Theater**,
  **Ostad Shahriar Sofreh Khaneh** and **Shohada Sports Complex** along the
  green strip. Continue to **Allameh Amini Library**, **Mina Garden**,
  **Besat Park**, **Mehr Cultural Center**, **Qianouri Stadium**, **Misagh
  Produce Market** and the **South Khani Abad Community House**.

## Geography and references

Names and 37 exact metre-grid pins come from `data/search.gz`. Geometry was
laid out against `data/scene.pack`: in particular the paired north-wing
projections, the large rotated hall containing the pool, Fadak's round
footprint, the old market sheds, the long axis of Lotus Mall, the two
Marghoubkar pitches and the park-side line of Shahriar buildings. These are
the project's local [OpenStreetMap](https://www.openstreetmap.org/copyright)
and imagery-derived data; see the [source register](../../README.md#data-pipeline-and-credits).
Examples, using the game's fixed metres-per-degree conversion:

| Anchor | Grid X, Z | Latitude, longitude |
|---|---:|---:|
| [Bahman complex](https://www.openstreetmap.org/#map=18/35.64664/51.39741) | -234, 5920 | 35.64664, 51.39741 |
| [Javadiyeh Park](https://www.openstreetmap.org/#map=18/35.64638/51.39344) | -594, 5949 | 35.64638, 51.39344 |
| [Lotus Mall](https://www.openstreetmap.org/#map=18/35.63958/51.40474) | 429, 6704 | 35.63958, 51.40474 |
| [Hatami Passage](https://www.openstreetmap.org/#map=19/35.63674/51.40806) | 729, 7019 | 35.63674, 51.40806 |
| [Marghoubkar](https://www.openstreetmap.org/#map=18/35.64045/51.40782) | 708, 6607 | 35.64045, 51.40782 |
| [Mehr Cultural Center](https://www.openstreetmap.org/#map=18/35.63430/51.39147) | -772, 7289 | 35.63430, 51.39147 |
| [Qianouri Stadium](https://www.openstreetmap.org/#map=18/35.62694/51.39524) | -431, 8106 | 35.62694, 51.39524 |

The [English account of Bahman](https://en.wikipedia.org/wiki/Bahman_Cultural_Center)
describes the 1991 conversion of the former slaughterhouse. The
[Persian account](https://fa.wikipedia.org/wiki/فرهنگسرای_بهمن) lists the
library, science hall, tea garden and sports facilities; its Tehran cinemas
index also lists the Lotus Mall cineplex. See also Kaveh Ehsani,
[“Municipal Matters”](https://doi.org/10.2307/3012909), *Middle East Report*
212 (1999), on the civic context.

**Approximation limits.** The science hall, tea garden and Lotus cineplex are
placed within the parent sites for exploration; their individual positions
and floor levels are estimates. Area pins retain source coordinates even when
the camera is at a different entrance, side of a garden, pool or pitch.
The architecture, industrial exhibits, signs, landscaping, interiors,
merchandise, lights and animations are original interpretations. The guide
does not establish the present status of businesses, historical survival of
particular machinery, or real public access. Upper floors are scenery.

## Checks

Node syntax checks covered all seven modules. Before rendering, all 40 unique
arrivals were checked against the plan, existing square sites and retained
street-packet footprints, including a 1.5 m neighbourhood around each camera.
The replacement list matched 28 building records by directed first edge.
Sampling road and pedestrian path centrelines at metre intervals found no
new obstructions. A Node geometry check with the local elevation grid and
stand-in canvas context tested finite mesh attributes, bounds, visible sign
geometry, sky changes, animation and cleanup on departure. This is a geometry
check rather than a browser screenshot review.
