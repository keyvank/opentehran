# A.S.P. Towers · برج‌های آ اس پ

The `asp` region adds **12 walking arrivals** to the public ground level of Kooy-e Nobonyad-e Vanak. Start at the clock canopy across the lane from **A Gallery Entrance**. The gallery opens sideways into the café court. From there, walk past the fountain to the bakery and through its back door into C, or take the covered book walk through the gardens to B. The north end of B leads out beside the Grand Restaurant. At night (**N**), look for the illuminated signs, festoons, shop lights and fountain.

| Guide stops | What to look for |
| --- | --- |
| A Gallery Entrance · A Arcade · Jita Mobile | Clock, timber soffit, architecture prints, three-tower scale model, and a glazed phone shop with two doors |
| Fountain Court · Gofo Burger | Tiled basin with moving jets, striped grill awning, trays and copper-coloured lamps opposite Babylon |
| Garden Arcade · Chess Garden | Slotted skylight, book racks and illustrated postcards above planted terraces, plane trees, benches and two chess tables |
| B Market Entrance · Pantry Market | Folded brass canopy, hanging lanterns, tea urns, spice trays and dried fruit |
| C Garden Entrance · C Craft Passage · In Bakery Café | Planted pergola, flowers, painted bowls and vases, bakery racks, pastry counter and outdoor tables |

## Placement and references

- The local OpenStreetMap-derived `data/scene.pack` gives the three oblique tower outlines, the service lane, neighbouring housing and podiums. `data/search.gz` supplies the A/B/C labels and the pins for Jita Apple Store (−163, −4949), گوفوبرگر شعبه آ اس پ (−133, −4939) and کافه بیکری این (−71, −4935). `web/assets/shop-signs.json` associates the bakery with C. The grill is set back from its pin to keep the route to Babylon open.
- [A.S.P. Construction Company: Kooy-e Nobonyad-e Vanak](https://asp-co.ir/portfolio/مجتمع-مسکونی،-اداری-و-تجاری-کوی-نوبنیا/) describes the precast concrete, 140 commercial units, shopping centre and restaurant. The [terrace photograph](https://asp-co.ir/wp-content/uploads/2021/03/nobonyad1_2000.jpg) and [three-block view](https://asp-co.ir/wp-content/uploads/2021/03/nobonyad2_2000.jpg) show the pale projecting slabs, shaded recesses, green awnings, planting and mature trees.
- [Mehrad Afkham’s 2007 view from Tehran International Tower](https://commons.wikimedia.org/wiki/File:A.S.P_-_panoramio.jpg) shows the lower connecting roofs and courts. The [English](https://en.wikipedia.org/wiki/A.S.P._Towers) and [Persian](https://fa.wikipedia.org/wiki/آ.اس.پ.) accounts describe the ground-floor businesses and landscaped complex.
- The public walk, entrances, market kiosks, display stock, paving, fountain and chess garden are original interpretations. Camera labels describe this walk; exact shop leases, floor plans and access arrangements are not surveyed. The model keeps residential cores closed and omits the residents’ pool, gym and childcare facilities. No reference photos are distributed or fetched at runtime.

## Integration and checks

[`yousef`](yousef.md) still owns the tower shells, lot exclusions, original A.S.P. overview, Babylon Cafe, Sara Cake Studio and Grand Restaurant. Its `bases` divide each formerly solid ground floor around one bay between existing columns. The gallery and bakery also open through the adjacent podiums. `asp` fills the openings and gaps without suppressing any further roofs. Paving follows `terrain.bin`; shelves, furniture and the waterline use local level datums.

Run `node tools/check_destinations.mjs asp yousef` for the combined 20 arrivals. For geometry checks, follow each passage along its local Z axis at X = −1.4, 0 and +1.4 m, then check A’s east opening and C’s west opening. These routes should be clear on foot, closed to cars, with the service lane beside A still driveable. The three entrance cameras should each frame their own bilingual canopy sign.
