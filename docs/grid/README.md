# Tehran grid · Street reviews

Press **Shift+H** and select **Grid progress**. Enter `R128-C128` to start across from Sepideh Cinema, or click a cell and choose **Visit in 3D**. **Full grid** shows the map extent; **Next open** moves to the first unchecked entry in [GRID.md](../../GRID.md).

[![Grid progress at the centre of Tehran](heatmap.jpg)](heatmap.jpg)

[Full map](overview.jpg) · [Mobile view](mobile.jpg)

## Building coverage

Choose **Shift+H → Building footprints**. Select a grid square for the source breakdown. **Full grid** shows the [map-wide distribution](footprints-city.jpg); **Visit in 3D** takes you to the selected cell. For example, `R151-C143` in Kosar has 83 imagery-derived footprints and no OSM building anchors. `R116-C166` shows coverage from the older imagery near Narmak.

| Kosar · tilted map | `R151-C143` · initial street | Same lane after the photo pass |
|---|---|---|
| [![Kosar footprints and streets](footprints.jpg)](footprints.jpg) | [![Street with two-storey buildings](footprints-street.jpg)](footprints-street.jpg) | [![Kosar lane with brick, stone, gates and parking](kosar-lane.jpg)](kosar-lane.jpg) |

`grid-buildings.bin` stores two little-endian uint16 counts per cell (OSM, imagery). Each shape belongs to the cell containing its first vertex. Empty cells can include open terrain or gaps in the imagery. [Sources and rebuild instructions](../../README.md#data-pipeline-and-credits).

### Streets and alleys

These are in-game captures. Visit the cells with **Shift+H** and use **N** to change the light. The [Kosar roof view](kosar-roofs.jpg) uses an elevated inspection camera. Roof colours come from Sentinel-2; [local street photographs](../../web/assets/city-credits.txt) informed the ground-level details.

| `R110-C128` · residential gates | `R114-C137` · Motahhari Street |
|---|---|
| [![Gates and street trees](residential-street.jpg)](residential-street.jpg) | [![Avenue with painted kerbs](motahhari-street.jpg)](motahhari-street.jpg) |
| `R208-C039` · courtyard walls and cables | `R116-C166` · Narmak at night |
| [![Cables and blue house plaques](courtyard-gates.jpg)](courtyard-gates.jpg) | [![Lit windows](narmak-night.jpg)](narmak-night.jpg) |

## Street review

The first four cells cover the junction of Enghelab and Vesal and extend south to Nazari. The walking check starts opposite the cinema, crosses Enghelab near Vesal, turns south on Aboreyhan, follows Vahid Nazari west, then returns north along Daneshgah.

| Cell | Initial view | First street pass |
|---|---|---|
| R128-C128 | [Enghelab](before/R128-C128.jpg) | [Sepideh Cinema, Ofoq Bookstore and bus lane](R128-C128.jpg) |
| R128-C129 | [Vesal](before/R128-C129.jpg) | [Vesal filling station and crossing](R128-C129.jpg) |
| R129-C129 | [Aboreyhan](before/R129-C129.jpg) | [Nazari stop and streetscape](R129-C129.jpg) |
| R129-C128 | [Daneshgah](before/R129-C128.jpg) | [Nazari stop, print shop and avenue](R129-C128.jpg) |

These are in-game browser captures. Review covers the visible street and the walking connection. Shop displays, posters, tenant assignments, building heights and some landscaping are illustrative.

### Ring 2 · University, bookshops and hospital entrances

The next 12 cells add local streetscapes using the packaged building footprints, street segments, campus survey and bilingual place index. Open an image below for the in-game pedestrian view.

| Area | Street captures |
|---|---|
| North-west | [Fine Arts courtyard](R127-C127.jpg) · [Book City and Bozorgmehr](R127-C128.jpg) |
| North-east | [Alborz Hospital](R127-C129.jpg) · [Book Exchange Center](R127-C130.jpg) |
| East | [Saba Garden](R128-C130.jpg) · [Mada’en Hospital](R129-C130.jpg) |
| South-east | [Kashani Passage](R130-C130.jpg) · [Zee Café](R130-C129.jpg) |
| South-west | [Khorsandi Publications](R130-C128.jpg) · [Pars Apartment Hotel](R130-C127.jpg) |
| West | [Panj Khat](R129-C127.jpg) · [Bidgol and Every Cafe](R128-C127.jpg) |

### Ring 3 · Culture walk

The next 20 cells have roadside information boards near mapped destinations. Each shows a north-up neighborhood plan with a position dot. The illustrated boards and shelters are fictional street furniture. The pointers give straight-line directions to mapped destinations, not walking routes or surveyed entrances. Example captures: [Vesal market](R126-C126.jpg), [Literature & Humanities](R126-C127.jpg), [Daneshjoo Park](R128-C131.jpg), [Asia Cinema](R131-C130.jpg). [All views are linked in the checklist](../../GRID.md#ring-3--20-cells).

### Map-wide generation and checks

The build reads `data/scene.pack` and `data/search.gz` to choose a view for each cell. It checks dry walking segments against the packaged lots, water and road corridors. Cells without a candidate show that limitation in the panel. Generic street packets add drainage, crossings, building entrances, roof details and wayfinding; rural terrain uses elevation, slope and exposure. Automatic features and walking results do not mark a whole cell reviewed.

The **Automated walking checks** layer reads `web/assets/grid-walks.bin`, one byte per cell in row-major order: 0 pending, 1 passed, 2 needs inspection, 3 no dry path. A pass requires an in-cell view, a browser capture and at least 10 m of walking through the game's movement and collision code. The run saves JPEGs under `target/grid-survey/<ring>/`, with problems in `target/grid-survey/failures.json`. Only the compact status file is served. `Grid progress` and its checklist use the individually inspected views instead.

## References and reproduction

- [Cinema Sepideh](https://commons.wikimedia.org/wiki/File:Cinema_sepideh.jpg) and [street view of the entrance](https://commons.wikimedia.org/wiki/File:Cinema_sepideh_tehran.jpg) informed the diagonal façade bands, red marquee, kiosk, poster panels and green/yellow railings. The cinema graphics were drawn locally.
- [Cinema](https://www.openstreetmap.org/way/978855445), [bookshop](https://www.openstreetmap.org/way/978855444), [fuel station](https://www.openstreetmap.org/way/378648045), both sides of Enghelab (`504760639`, `1540956377`), Vesal `4295229`, Aboreyhan `33181292`, Daneshgah `485345417` and Vahid Nazari `193899237`. Shelters are offset toward the sidewalk from stops `14040132845` and `11866263935`. Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright).
- [Grid definitions and progress](../../web/grid.js) are shared by the heatmap and checklist generator. Rings 2–3 use [accepted captures](../../web/cells/checked.js). For another review, add the ID, name and `[x,z,heading,pitch]` camera in `reviews`. Set `stage: 'active'` until the route and capture are checked, then set `stage: 'done'` with a short `notes` entry.

```sh
# With the server and Playwright installed, optionally add IDs after --grid.
node tools/capture_tarasht.mjs docs/grid --grid
node tools/check_ring.mjs docs/grid
node tools/check_heatmap.mjs

# Validate all authored routes and inspect target/cell-walks/*.jpg.
node tools/walk_cells.mjs
# Only after inspecting the views, publish rings 2–3 and rebuild the ledger.
node tools/walk_cells.mjs --accept
node tools/grid.mjs
node tools/grid.mjs --check

# Rebuild the atlas, building counts and shop signs after a map pack update.
node tools/plan_cells.mjs
python3 tools/check_buildings.py
# Run one survey at a time. Without a ring limit it continues through ring 128.
THROUGH_RING=4 node tools/walk_cells.mjs --survey
node tools/walk_cells.mjs --survey
# Pass --restart to recheck previously passed cells after a scenery change.
```
