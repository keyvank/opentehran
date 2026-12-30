# Jordan cafés · کافه‌های جردن

`jordancafes` follows **Nelson Mandela Boulevard** (Africa Avenue / Jordan) uphill from Arash and Esfandiar to Taheri. The eight stops are east of the Valiasr and Mellat Park sites and south of the Elahieh pack.

- **Jordan Street · Arash Corner** looks across the junction at the diagonally cut Jeanswest entrance. Walk through the denim displays, then through the break in the book wall to **Bal Café · Jordan**. The café also opens directly onto Jordan at the Iraj end of the arcade.
- **Shandiz Jordan** starts just inside the entrance at 24 Saba. Follow the two aisles past the shishlik platters and crystal pendants. Across Saba, look for the peaked turquoise sign at **Asia Passage** and turn left inside for the carpets.
- **Hooshang Flower Shop** is at Atefi, under twin glass roofs. Farther up the opposite side, **Danjeh Pastry Café** has a stepped cake counter near Tandis.
- **Central Insurance Tower** faces the junction of Maryam and Golshahr. **Jordan Black Tower** stands at Taheri. Both have shallow entrance halls. Approach the latter to see the moving clock hand. At night the shop lights, office windows and cornices light up.

## References and limits

- The bundled `data/search.gz` supplies the point coordinates, including Jeanswest for the Arash corner, and English or Persian POI names. `data/graph.gz` gives the street names. [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), ODbL. [Boulevard name and context](https://en.wikipedia.org/wiki/Nelson_Mandela_Boulevard).
- `data/scene.pack` supplies the carriageways, footprints and the 75 m and 90 m tower heights. Nine packet outlines are replaced: four at the Arash complex, two at Asia Passage, one at Shandiz and one at each tower. The florist and pastry shop use gaps between existing shells. Outlines are inset and simplified to leave the pavements open. See [city data sources](../../README.md#data-pipeline-and-credits) for the Microsoft imagery layer. Paving follows `web/assets/terrain.bin`.
- [Bal Café branches](https://www.balcafe.ir/fa/branches), [Jordan exterior](https://www.balcafe.ir/images/branches/1.jpg) and [gallery](https://www.balcafe.ir/fa/gallery): corner arches, terrace canopy, signs, red chairs, service and tabletop details. The real café is upstairs; the playable room is brought down to street grade and connected to the boutique. The terrace and upper floors are scenery.
- [Shandiz Jordan](https://shandizjordan.com/order/shandiz-jordan): address, menu and [dining-room photo](https://img.delino.com/get/3840/2/vendo/19ebe58b-ddc3-4af0-b5fa-19edc50051e6.jpg?v=1) for the chandeliers, floor inserts and long tables.
- [Central Insurance](https://www.centinsur.ir/) and [Bime Markazi Tower 1, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Bime_Markazi_Tower_1.jpg): stone ribs, dark vertical windows, curved pediment, drums and domed lantern.

All artwork, stock, fittings and architecture are procedural interpretations. The Black Tower façade and lobby clock, shop layouts, merchandise at Asia Passage, upper floors, lighting and details without photographic coverage are illustrative. No photographs are loaded by the game. The map pins identify the premises; arrivals use separate pedestrian coordinates.

Checked the module syntax, three sky modes, visibility, finite geometry, bounds, walking clearance at arrivals and doors, and overlaps with neighbouring packets and road edges. Recheck the footprint keys after a city data rebuild.
