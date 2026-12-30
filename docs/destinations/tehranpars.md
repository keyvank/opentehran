# Tehranpars · تهرانپارس

`tehranpars` covers six commercial blocks and ten public approaches. The
place names and positions come from OpenTehran's local OpenStreetMap extract
([© OpenStreetMap contributors](https://www.openstreetmap.org/copyright)).
The coordinates below are the **source records** in city metres, from
`data/search.gz`. The guide pins are on the walks, facing the shops.

| Source place(s) | Source X, Z | Modelled approach |
|---|---|---|
| Narsis Shopping Center · مجتمع تجاری تفریحی نارسیس | 12274, −5060 | Khoshvaqt Boulevard, beneath the curved brass bands |
| Narsis Cineplex · پردیس سینمایی نارسیس | 12265, −5053 | Enter from Khabazi (206), walk to the marquee, turn out to the boulevard |
| Sivan Shopping Center · مرکز خرید سیوان | 11815, −4186 | Boulevard entrance, crystal mobile, side exit towards Yazdandoost (180) |
| Hoopa Bookshop · کتاب فروشی هوپا تهرانپارس | 11393, −3078 | Book tables and paper birds on the east side of the boulevard |
| Cafilo Juice & Ice Cream · آبمیوه بستنی کافیلو | 11390, −3063 | Next storefront south, under the striped canopy |
| Sepid Shopping Center · مرکز خرید سپید | 11442, −2950 | Qaneh Street to the vaulted jewellery aisle |
| Café Baloot · کافه بلوط | 11452, −2911 | Coffee terrace on the Qaneh frontage of Sepid |
| Eshragh Fruit & Vegetable Market · بازار میوه و تره‌بار اشراق | 12536, −4142 | From Mozafari between the produce stalls; Keyhani exit in the northeast bay |
| Yas-e Shargh Shopping Center · مرکز خرید یاس شرق | 13788, −3954 | Mansour Zohdi frontage to the cross-aisle between 184th and Shariati |
| Bamdad Restaurant · رستوران و فست فود بامداد | 13756, −3975 | Grill counter at the 184th Street end of that cross-aisle |

## Geometry and limits

- `data/graph.gz` supplies the street alignments and names (the boulevard is
  indexed as *Ayatullah Khoshghovat Boulevard*). `data/scene.pack` supplies
  the street edges and six replacement shells. Sivan, Sepid, Eshragh and Yas
  are kind 16 building outlines. Narsis and Hoopa use kind 18 consolidated
  outlines. The Narsis shell extends well beyond the mall, so the model also
  follows the stepped row of smaller premises along Khabazi.
- The plan identifies a replacement by vertex average, vertex count and first
  vertex. It leaves adjoining buildings, including the narrow strip on the
  north side of Sepid, intact. Inscribed rectangular wings, recessed doors
  and clear passages approximate the sloping and irregular parcels. Upper
  floors stay level; the pavements follow `web/assets/terrain.bin`.
- The façades, storey counts, glasswork, roof profiles, marquees, bilingual
  lettering, posters, interior routes and displays are original interpretations,
  not surveyed elevations, a current tenant list or a film programme. Only
  the indicated ground-floor public areas are walkable. The market is a
  separate building from the Eshragh cultural grounds.

After registration, `node tools/check_destinations.mjs tehranpars` checks
the ten views against the city's collision lots and existing arrivals.
