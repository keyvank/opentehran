# Sattarkhan · ستارخان

The `sattarkhan` plan follows the commercial street east of First Sadeghiyeh. Its eleven guide points use the original map coordinates. `view` moves the walker onto the corresponding pavement or garden walk. The existing **Sattarkhan Park** entry is upgraded in place.

| Stop | Map X, Z (m) | Walkable scene |
|---|---:|---|
| Pardisan Shopping Center | −5122, −2413 | North-side fashion arcade under copper fins |
| Negin Shopping Center | −5109, −2396 | Gold lattice, jewellery windows and busts |
| Marjan Passage | −5002, −2390 | Homeware stalls and porcelain displays |
| Kish Trade Center | −4911, −2384 | Crossing galleries under a glass barrel roof |
| Sattarkhan Traditional Bazaar | −4421, −2372 | Open-ended vaulted aisle with spices and copper vessels |
| Tohid Sports Complex | −4230, −2094 | South approach, roof trusses, stands and futsal court |
| Akbar Mashti Juice Bar | −4157, −2276 | Fruit crates, striped shades, bastani counter |
| Sattarkhan Street · Carpet Row | −4102, −2256 | Noyan carpet showroom, loom and adjacent Shahr Azin frontage |
| Gol Mohammadi Restaurant | −3786, −2219 | Coloured screens, carpeted dining platforms and brass samovars |
| Sadr Tabrizi Restaurant | −3499, −2203 | Grill and dining colonnade between converging streets |
| Sattarkhan Park | −2943, −1843 | Cypress avenue, animated fountain, eight-column pavilion and chess tables |

## References and limits

- Names, Persian spellings and anchors: the repository’s `data/search.gz` index (© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)). The carpet-row anchor is **فروشگاه فرش نویان و قالی رز ارسان**; “Carpet Row” describes the cluster of carpets and furnishing stores along the street. Nearby records for Vida, Zarin, Deniz Kids and Shahr Azin informed the display themes.
- Siting: local `/api/scene/{u}/{v}?buildings=2` street packets, the park outline and diagonal paths between Banafsheh and Nargol, and `/assets/terrain.bin`. Ten individual roofs are identified by their first vertex and vertex average. If the street extract changes, recheck those pairs before moving a frontage. The bazaar uses the unbuilt wedge between service streets; the park retains its mapped grass and paths.
- Building widths, recesses and heights are adjusted for walking room and the rendered carriageway widths. Façades, signs, textiles, merchandise, lighting, planting, park features and the sports layout are original interpretations. The map does not establish exact interiors, current tenants or opening hours. Visitors can walk through the ground-floor galleries and dining spaces; upper floors are exterior scenery.

## Checks

Checked both ES modules with `node --check`. Compared all eleven anchors to the local index and sampled the approaches, preserved footprints, street centrelines, road edges and mapped footpaths across 22 nearby street packets. Also exercised the Three.js builder in Node with the terrain grid and a canvas stub to check mesh bounds, finite attributes, arrival directions and the fountain’s visibility range.
