# Yousef Abad · یوسف‌آباد

The `yousef` region has eight walking arrivals. Approach **Tehran International Tower** from the west to see two wings framing its entrance. At **A.S.P. Towers**, start across the service lane from Block A; the café terrace, pastry counter and restaurant have separate entrances. On Asadabadi, walk through the arched mill door, follow the centre aisle at Golriz or browse the shelves at Farhang. Switch to night with **N** for the window lights and marquee.

| Guide stop | Pin X, Z (m) | Model |
| --- | --- | --- |
| Tehran International Tower | −96, −4726 | Three 120° wings, paired windows on the bevels, stone grid, double-height crown and west portico |
| A.S.P. Towers | −105, −4928 | Three separate ribbed slabs, balcony stacks, roof pavilions and commercial podiums |
| Babylon Cafe | −123, −4945 | Striped parasols and espresso counter |
| Sara Cake Studio | −93, −4922 | Pastry counter and terrace |
| A.S.P. Grand Restaurant | −8, −5043 | Dining room on the north side of Block B |
| Yousef Abad Small Watermill | 461, −4906 | Brick barrel vault, timber doors, hopper and rotating runner stone |
| Golriz Movie Theater | 553, −3638 | Ticket booth, marquee, foyer, auditorium and original *Tehran Nights* artwork |
| Farhang Book City | 566, −3806 | Book-spine frontage, display windows, reading lamps and shelves |

## References and limits

- Local OpenStreetMap-derived `data/search.gz` supplies the names and pin locations. `data/scene.pack` supplies the three A.S.P. outlines, the International Tower's Y plan, street tangents and neighbouring footprints. `web/assets/shop-signs.json` associates businesses with the tower blocks and Golriz with its irregular corner parcel. The plan selects twelve replaced roofs by rounded vertex mean; recheck those keys if the street extract changes. The mill is a point in the extract; its facade is set back on the north side of the pin to leave the street clear.
- [Tehran International Tower](https://en.wikipedia.org/wiki/Tehran_International_Tower) and [Persian description](https://fa.wikipedia.org/wiki/برج_بین‌المللی_تهران): 162 m roof, concrete structure, wing angles. The [2024 view](https://en.wikipedia.org/wiki/File:030422-IMG_8039-2.jpg) and [2011 view](https://en.wikipedia.org/wiki/File:Tehran_Tower_-_panoramio.jpg) informed the returns, window proportions and roof silhouette.
- [A.S.P. Towers](https://en.wikipedia.org/wiki/A.S.P._Towers), [Persian account](https://fa.wikipedia.org/wiki/آ.اس.پ.) and [courtyard photograph](https://commons.wikimedia.org/wiki/File:A.S.P_-_panoramio.jpg): contrasting fins and spandrels, roof overhangs and ground-level businesses. Tower heights follow the local 70 m shells approximately; the two accounts count the upper floors differently.
- [Qajar watermill](https://fa.wikipedia.org/wiki/آسیاب_کوچک_یوسف‌آباد) and [entrance photograph](https://commons.wikimedia.org/wiki/File:در_ورودی_آسیاب_آبی.jpg): brick arches, studded timber and recessed niches. The moving mechanism illustrates milling rather than the site's current operating condition.
- [Golriz](https://fa.wikipedia.org/wiki/سینما_گلریز): former Goldis, cinema and theatre at 34th Street. One reduced hall represents the venue. The bookshop, shops and dining rooms use mapped names and approximate footprints. Facade details, bilingual signage, displays, interiors and lighting are original interpretations. Residential floors are exterior models. Reference photographs are not distributed or loaded by the scene.

## Checks

Run `node --check web/destinations/yousef-plan.js`, `node --check web/destinations/yousef.js` and, with the region registered, `node tools/check_destinations.mjs yousef`. All eight views use the street terrain. In particular check the west service loop at the tower, the lane beside Block A and the gap between parked cars opposite Golriz.
