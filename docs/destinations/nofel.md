# Nofel Loshato Street · خیابان نوفل لوشاتو

`nofel` follows Neauphle-le-Château Street for about **1.37 km** from
Valiasr at Amir Akram to Ferdowsi. The middle of the street stays on the
city's road mesh. Both pavements are fitted to its bends, with independent
breaks for the side streets. The plan does not remove any building lots.

## Walk

The eight guide views are on public ground. From the west:

1. **Valiasr end:** look east along the green and white kerb towards Neda.
2. **Vartan Arakelian:** look across to the newsstand and yellow postbox.
3. **Nofel Loshato Street:** walk east past Henri Corbin under the planes.
4. **Consolata Cathedral:** see the existing cross and windows between the
   cypresses. The church and its forecourt belong to the Khark street cell.
5. **Lolagar Alley:** look south between the matching brick returns and balconies.
6. **Mirza Kuchak Khan:** look back along the timber window bays towards Hafez.
7. **Bobby Sands:** follow the ironwork west between the garden walls.
8. **Ferdowsi end:** look towards Pirnia and the two arms of Pars Street.

Three pavement maps mark the walk at the cathedral approach, Lolagar and
the eastern garden stretch. Each has its own “you are here” marker.

## Street coordinates

Selected **centre-line** points from the local routing graph, west to east.
These are not the visitor cameras, which are set back onto the footways.
Latitude and longitude are approximate inverses of the project's metre
grid: `35.7 − z/110950`, `51.4 + x/90500`. The rendered packets round
to whole metres; the graph retains decimetres.

| Crossing / landmark | x, z (m) | Latitude, longitude |
|---|---:|---:|
| Valiasr / ولیعصر | 400.5, 339.5 | 35.696940, 51.404425 |
| Neda / ندا | 436.6, 338.1 | 35.696953, 51.404824 |
| Ta’avon / تعاون | 476.2, 335.9 | 35.696973, 51.405262 |
| Vartan Arakelian / وارطان آراکلیان | 514.1, 333.5 | 35.696994, 51.405681 |
| Ziba / زیبا | 553.3, 331.1 | 35.697016, 51.406114 |
| Razi / رازی | 635.8, 326.1 | 35.697061, 51.407025 |
| Mohammad Sheikholeslami / محمد شیخ‌الاسلامی | 713.3, 321.4 | 35.697103, 51.407882 |
| Henri Corbin / هانری کربن | 737.6, 320.0 | 35.697116, 51.408150 |
| Khark / خارک | 870.1, 312.0 | 35.697188, 51.409614 |
| Rome Alley / کوچه رم | 878.5, 311.5 | 35.697192, 51.409707 |
| Vaezi / واعظی | 928.2, 308.5 | 35.697219, 51.410256 |
| Lolagar / لولاگر | 1019.4, 303.0 | 35.697269, 51.411264 |
| Hafez west / حافظ | 1099.6, 298.1 | 35.697313, 51.412150 |
| Hafez east / حافظ | 1114.7, 297.0 | 35.697323, 51.412317 |
| Pedram / پدرام | 1167.6, 293.9 | 35.697351, 51.412902 |
| Keykhosrow Shahrokh / کیخسرو شاهرخ | 1210.8, 291.2 | 35.697375, 51.413379 |
| Mirza Kuchak Khan / میرزا کوچک خان | 1292.7, 286.0 | 35.697422, 51.414284 |
| Masoud Saad / مسعود سعد | 1371.4, 281.1 | 35.697466, 51.415154 |
| Goharshad / گوهرشاد | 1443.7, 276.6 | 35.697507, 51.415952 |
| Bobby Sands / بابی ساندز | 1537.7, 270.7 | 35.697560, 51.416991 |
| Pars west / پارس | 1640.9, 264.2 | 35.697619, 51.418131 |
| Pars east / پارس | 1680.5, 261.7 | 35.697641, 51.418569 |
| Pirnia / پیرنیا | 1686.0, 261.4 | 35.697644, 51.418630 |
| Ferdowsi / فردوسی | 1771.0, 256.0 | 35.697693, 51.419569 |

## Local references and interpretation

- The project's OpenStreetMap extract (`data/graph.gz`, `data/search.gz`)
  supplies name **1507**, four connected ways, the side-street sequence and
  the landmark names. The two search hits at `(713,321)` and `(1549,270)`
  are label anchors on the same road. Several lanes have Persian names only;
  their Latin lettering is transliterated here.
- `data/scene.pack`, chiefly cells **1/0–4/0**, supplies the 9 m class-4
  road, the extra split at `(804,316)`, lot edges and garden polygons.
  Lolagar's two returns follow `(1015,317)–(1016,331)` and
  `(1025,316)–(1026,330)`. The Italian street edge changes direction at
  `(812,324)` and `(838,323)`. The northern garden edge runs from around
  `(1290,276)` towards `(1646,255)`. Wall runs face the street and stop at
  intersecting ways. Diplomatic grounds are outside the visitor route.
- `web/cells/southeast.js` establishes the Valiasr corner;
  `web/cells/east4b.js` supplies the existing cathedral façade and kerb
  from x=759 to 783. `web/visits/23.js` establishes the approach to keep
  clear at x≈678. `web/assets/shop-signs.json` locates Marvasti Hospital
  east of Lolagar. The walk adds no theatre, café or restaurant models.
- `web/cells/roadside.js`, `web/cells/verges.js` and `web/streetscape.js`
  inform the kerbs, joob channels, drain bridges, tactile paths and railings.
  The new aggregate paving with diamond inlay, enamel blades, cast lamps,
  street furniture, illustrated maps and newsprint are original designs.
  Garden walls, tree positions, pavement widths, kiosk, brickwork and
  period window details are interpretations of the available space, not
  surveyed street furniture or a reconstruction of a particular year.

## Geometry checks

Checked the modules in Node against the local terrain and scene data.
The eight cameras and pins clear the plan and the surrounding building
footprints. Sampled the mapped carriageways and their side roads at 0.1 m
spacing across the full width. Checked the six lazy street batches for
finite geometry, valid indices, plan bounds and hiding on departure.
