# Saei Park and Azadi Cinema · بوستان ساعی و سینما آزادی

The `saei` plan has 16 bilingual stops. **Saei Park** opens below the cascade.
Walk around either side of the basin and take the stone steps uphill to the
mirror sculpture and Valiasr’s plane trees. Downhill, follow the signs to the
Japanese garden. Two low red footbridges cross its winding stream. The smaller
waterfowl pond is farther south, beside the animal alphabet walk.

The west paths lead to a circular fountain. On the east side, look for the
table tennis tables, Karim Saei’s bench and the skating circuit. Enter **Saei
Book City** through the courtyard or street door. **Emarat 85** has an open
café courtyard south of the park.

**Azadi Cinema** is a separate stop at Beheshti and Vozara. Walk into the
foyer from the marquee or side entrance. Pardis Ice Cream Café is opposite
the ticket windows. The centre aisle leads into Shahr-e Farang Hall, where
*Night Train* (قطار شب), an original animated cityscape, loops on the screen.

## References and limits

- The bundled OpenStreetMap search index (`data/search.gz`) locates Sa'i Park
  at `(1003, -4075)`, the statue at `(1036, -3902)`, and the cinema at
  `(1442, -3121)`. It also supplies the Book City, Emarat 85 and Pardis café
  records. The old Saei Park guide point `(928, -4316)` was inside a built-up
  block north of the park. The upgraded entry uses the park record.
- The local `/api/scene/{u}/{v}?buildings=2` packets supply the park and pond
  outlines, path alignments, avenue bends and three replacement footprints:
  the cinema, Book City and the house adjoining the Emarat 85 garden. The
  first two are mapped buildings; the house is imagery-derived. The paths
  and stairs follow the shared 32 m terrain, with short treads, low bridges
  and landings representing the changing grade.
- [بوستان ساعی](https://fa.wikipedia.org/wiki/بوستان_ساعی) describes the
  hillside planting, Jajrud stone steps, garden, water and wildlife; its
  gallery identifies the mirror at Valiasr. [Hamshahri’s park guide](https://www.hamshahrionline.ir/news/182151/آشنایی-با-بوستان-ساعی-تهران)
  documents skating, table tennis and shelters. The precise positions of
  the recreation areas and sculptures, the garden pavilion, waterfalls,
  planting, animal poses and signs are interpretations. The animals are
  decorative models.
- [Azadi Cinema Complex](https://en.wikipedia.org/wiki/Azadi_Cinema_Complex)
  and [پردیس سینمایی آزادی](https://fa.wikipedia.org/wiki/پردیس_سینمایی_آزادی)
  describe the rebuilt complex, height, screens, café facilities and hall
  names. The tower uses the packet’s 60 m height. The façade, seating,
  counter layouts, posters, bookshop and café designs are original
  approximations. The playable cinema compresses the vertically stacked
  programme into a street-level lobby and one auditorium. Upper floors are
  scenery; no external images, film or network services are used.

## Checks

`node --check` passed for both modules. Node checks against the local street
packets tested the 16 arrivals, forward clearance, the cinema entrances and
aisle, both bookshop doors, café courtyard, stair route and both bridges.
The plan retained 2,749 other footprints across the 20 sampled packets.
Sampling 2,286 road and path segments found no plan collisions on vehicle
lanes or footpath centrelines. A Three.js smoke test with stubbed canvas
drawing and the bundled height field checked finite geometry and bounds,
visibility on departure, sky changes and animation state.
