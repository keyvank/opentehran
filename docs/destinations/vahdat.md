# Vahdat arts district · پهنه فرهنگی هنری رودکی

`vahdat` adds four stops around the two existing halls in `cultural`.

- **Farhang Hall · تالار فرهنگ** — arrive in the central aisle. Walk forward
  to the piano and string players’ music stands or back through the foyer
  to the garden. The long brick wall faces Hafez.
- **Shahriyar Arts Walk · پیاده‌راه استاد شهریار** — follow the piano-key
  edging, illustrated playbills and festoon lights east from the Khark side.
- **Roudaki Foundation · بنیاد فرهنگی هنری رودکی** — enter the north-facing
  gallery for the tar, santur and kamancheh displays.
- **Vahdat Sculpture Court · حیاط مجسمه‌های وحدت** — look past the folded
  white sculpture towards the opera house. Pass between the fountains
  to reach the original Vahdat and Roudaki foyers.

## Fit and references

The local `data/search.gz` and `/api/scene/{u}/{v}?buildings=2` packets
(© OpenStreetMap contributors) locate the halls, Foundation, footways,
fountains and neighbouring lots. Only Farhang's four-corner extrusion
with vertex average `(1117,88)` is replaced. The plan follows the existing
`cultural-plan.js` axes at `(1002,51)`, −82°. The new dark fins, brass
detailing, glass drops and light strips fit onto `cultural.js`'s façades
and open foyers; its guide pins, shells, signs, seats, columns, pools and
water animation stay with that pack. The Khark and Shahriyar cell builds
(`east4a.js`, `east4b.js`) are west of this work, as is Daneshjoo.

- [Farhang Hall](https://fa.wikipedia.org/wiki/تالار_فرهنگ) and
  [Hafez elevation photographs](https://commons.wikimedia.org/wiki/Category:Farhang_Hall):
  theatre use, brick piers, inset panels and stepped roof.
- [Vahdat and Roudaki](https://fa.wikipedia.org/wiki/تالار_وحدت),
  [the opera house and its auditorium](https://en.wikipedia.org/wiki/Vahdat_Hall)
  and [photographs of the complex](https://commons.wikimedia.org/wiki/Category:Vahdat_Hall):
  1970 garden view, dark stone fins and gold mullions in the opening
  photograph of the pedestrian street, and the outdoor setting of the
  Eighth Sculpture Biennial.
- [Shahriar Street photographs](https://commons.wikimedia.org/wiki/Category:Shahriar_Street_(Tehran)):
  paved pedestrian boulevard, paired rows of trees and planting.

The Foundation is mapped as a point. Its envelope and instrument exhibit
are interpretive. The sculpture display evokes the biennial; the works,
location between the pools, festival lighting, keyboard paving and posters
are original staging. Farhang's seating, door arrangement, stage, curtain
and flying musical motif are a playable interpretation inspired by Tehran
concert halls, not a surveyed interior. No reference photos ship with the
model. Dimensions, colours, public access and programming are approximate.

## Checks

Node syntax and Three.js construction with the local terrain and a stub
canvas: 16 meshes, 29,556 triangles, finite attributes, valid indices and
geometry inside the declared bounds. Checked day/sunset/night, lazy
creation, departure and the local curtain-light animation. Sampled the
surrounding lots and mapped road/footway widths for conflicts, the four
new and two existing arrivals (0.8 m ring, 4 m forward), and walking links
through both foyers, the gallery, plaza, stage aisles and pedestrian street.
Browser rendering and live traffic are outside these checks.
