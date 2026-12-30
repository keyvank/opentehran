# OpenTehran

OpenTehran is a collaborative effort to build a 3D open-world model of the entire city of Tehran for games, virtual walks, education and design. A Rust server streams the city to a Three.js walking and driving world. No map service, API key, npm install or data download is required at runtime.

See [TASKS.md](TASKS.md) for 1,000 visual improvements to the 3D world, starting with Tajrish Bazaar and the surrounding streets. Each checkbox has a four-digit ID you can reference on the shared board.

[FUTURE.md](FUTURE.md) lists 1,000 independently assignable tasks, including ten architectural studies for each of twenty Tehran shopping centres. Use the `F` prefix on the shared board.

[GRID.md](GRID.md) tracks all 65,536 map cells in clockwise rings from central Tehran. [View the heatmap, street captures and walking checks](docs/grid/README.md).

```sh
cargo run --release
```

Open **http://127.0.0.1:8080** for the English/Persian project homepage. The interactive Milad model supports dragging, arrow keys, pause and zoom. Start the playable world at [Azadi Square](http://127.0.0.1:8080/explore.html), browse [new destinations](http://127.0.0.1:8080/explore.html#discover), open the [map](http://127.0.0.1:8080/explore.html#map), or contribute through [World tasks](http://127.0.0.1:8080/explore.html#tasks).

Run from this directory so Rust can find `web/` and `data/`. Use a browser with WebGL 2 and hardware acceleration. The map has a 2D fallback if WebGL 2 is unavailable. Use `cargo test` to check the packaged graph, bilingual search, streaming coverage and task leases.

## Explore

| Action | Controls |
|---|---|
| Accelerate, reverse, steer / walk and turn | W A S D or arrows |
| Get out, enter, or call the car if far away | F |
| Cycle vehicles | G or tap the vehicle name |
| Enter an Azadi shop | Walk through a doorway marked ورود · OPEN |
| Brake / sprint on foot | Space / Shift |
| Strafe on foot | Q / E |
| Look around | Drag |
| Cycle chase, driver (Pride, 206, Samand), high and hood cameras | C |
| Return to Azadi Square | R |
| Cycle Azadi neighborhood viewpoints | V or compass button |
| Cycle highway, bridge and tunnel drives | B or highway button |
| Metro stations, direction and route planner | T or train button |
| Enter, descend, board, request a stop or alight | X or the displayed action |
| Walk into Milad Tower and use its elevator | Follow the teal path, then X or tap the floor button |
| City guide, squares, Chitgar, ramps, Ashrafi, universities, malls and neighbourhoods | J or landmark button |
| Day → sunset → night | N or sky button |
| District work heat map | H or the chart button in the navigator |
| Grid heatmap · 256 × 256 | Shift+H or Map → Layers → Grid heatmap |
| Enter or leave the map | M or Esc |
| Map search, zoom, waypoint | `/`, wheel or pinch, click or tap |

On touchscreens use the direction buttons, swipe to look, and tap the car or map controls. The map has a full-city view via the logo, bookmarks, category filters and a tilted view. Select a destination and press **Start navigation** for an in-world route with manual controls, **Fast travel here** to relocate, or **Menu → Simulate route** for an automated map preview. A right-click or long press lets you choose a custom location.

### Coverage

The local extract covers a 60.4 × 47.2 km rectangle encompassing Tehran. It contains **724,609 building footprints** (650,472 from imagery and 74,137 from OpenStreetMap), 654,714 road/path segments and 124,558 searchable place/street records. All 22 municipal districts have imagery-derived buildings. Nearby geometry streams from Rust in 384 m cells. The graph handles one-way streets and basic access tags; times are estimates.

**Metro.** At the starting point press **T**, search for Tajrish, select it, then choose **Visit Meydan-e Azadi entrance**. Walk through the entrance and down the stairs. Cross the yellow line into an open doorway when the train arrives or tap **Board**. Head toward Shahid Kolahdouz on Line 4. At Darvazeh Dowlat, choose the starred transfer for Line 1 toward Tajrish. A planned trip steps you off at transfers and your destination. On an unplanned ride press **X** in motion to request the next stop, or walk out during the dwell. Use **Exit** or climb the stairs. **Map → Layers → Tehran Metro** shows geographic tracks and stops.

The local network contains 145 stations on seven main lines, plus services **1A** (Shahed – Bagher Shahr to Parand via Imam Khomeini Airport) and **4A** (Bimeh to Mehrabad terminals). The suffixes identify branches in the game. Stop order and track paths come from OSM route relations. The planner minimizes stops plus a four-stop cost per change. Travel time is compressed; stations and carriage interiors use representative layouts. Stations outside the street extract (Atmosfer through Shahid Qasem Soleimani, Imam Khomeini Airport and Parand) support train arrivals, alighting and return travel only.

**Destinations.** Press **J** to search English and Persian names. Select the place to visit, or its train button to plan a trip to the nearest station. Distances shown here are straight-line estimates. Walk through the public entrances at Palladium, Kourosh (Koroush), Opal and Iran Mall. Retail galleries and the garden and bazaar at Iran Mall are representative; upper galleries and escalators are scenery. Other highlights include Golestan Palace, Niavaran, Saadabad, the National Museum, Tabiat Bridge, the Grand Bazaar and City Theater. A guide entry may be a mapped place with generic buildings rather than an individually reconstructed landmark.

**Milad Tower.** Visit the [tower entrance](http://127.0.0.1:8080/explore.html#milad) or choose **J → Milad → Entrance & elevator**. Walk straight through the lobby into the lift and press **X**. The glass doors close and the city comes into view. At 280 m walk out onto the gallery. To return, re-enter the cabin and choose **Lobby**. The onscreen action also offers guided entry on touchscreens. The gallery, lift and travel time are representative.

**New places.** Press **J → New places**, or choose an area next to the search box. You can search in Persian or English and select the train icon for metro directions. [How to add an area](docs/destinations/README.md). Run `node tools/check_destinations.mjs` to check arrivals against the map and terrain.

**3D photo studies.** Press **J → 3D venues** or **J → 3D malls** to open the independent architectural viewer. Each study records the observed architecture, estimates and public photo-source URLs in its own module under `web/venues/` or `web/mall-sections/`; the viewer supports drag/arrow rotation, zoom, day/night lighting, reset and direct links such as `#study-e01`, `#study-i01`, `#malls` and `#M001`. Photo-labelled models are reconstructions from verified source images, not surveyed floor plans; places without verified photos remain documented metadata gaps rather than invented geometry. The Valiasr and Enghelab segments add independent street-level detail passes to the mapped walks.

**Squares.** **J → Squares** lists [67 Tehran squares in English and Persian](docs/city-guide/README.md#squares). Try the eight domes at Hasan Abad, the bronze relief at Enghelab, the equestrian monument at Hor, or the seven pools in Narmak. Alternate names such as توپخانه, Aryashahr and Haft Hoz also work.

**Chitgar Lake.** **J → Chitgar** opens ten waterfront viewpoints. Walk the 4.76 km lakeside circuit, visit the east and west piers, and look back at the illuminated wheel from across the bay. **N** changes the sky and water reflections. [Lake and road screenshots](docs/city-guide/README.md).

**Interchanges.** **J → Ramps** offers ten sample drives; **J → Ashrafi** follows the BRT corridor. The shared link treatment covers all 3,026 connector ways. Overhead signs follow the road network, with exit distances, ramp destinations and through directions. Adjacent short ways can share one sign. Pavement markings carry directions at open merges and under low decks.

**Universities.** Press **J → Universities**. Explore the University of Tehran’s Enghelab gates and clock tower, Amirkabir’s illuminated Hafez arches, Sharif’s Azadi gate and Ibn Sina building, and Shahid Beheshti’s brick portico and landscaped hillside. The guide includes five further campuses, bilingual search and separate interior-campus viewpoints. [Walks, browser screenshots and architectural references](docs/universities/README.md).

**Chamran and Velenjak.** Press **J → Velenjak**. Drive up the Nowrouzi flyover or take the westbound slip road toward Yemen. Walk from Shahriari Square to Shahid Beheshti University or explore Moghaddas Ardebili from the Yemen junction through Alef toward Zafaraniyeh. [Route guide and images](docs/velenjak/README.md).

**Saadat Abad.** Press **J → Saadat Abad → Kaj Square**. Follow East Sarv past Sarvestan and the Allameh junction to Farhang Square, or go uphill on Saadat Abad Boulevard toward Kaj Tower and Pedar Park. The guide also includes the residential streets, Farhang Park and Shaghayegh Mehr Park's pond and stepped promenade. [Walkthrough, browser views and sources](docs/saadat/README.md).

**Tarasht.** Press **J → Tarasht → Sharif Technology Tower** for the view across Salehi Boulevard. Choose **Sharif Tower · Entrance** to walk into reception, or **Salehi Boulevard** for a straight-on view of the façade. Search also accepts `sharif-tech-tower`, `برج فناوری شریف` and `برج فناوری طرشت`. From Line 2, leave **Daneshgah-e Sharif** and follow Teymouri northwest to Salehi, then west past Akbari. The tower is on the south side. See the [walkthrough, comparison views and references](docs/tarasht/README.md).

**Tajrish.** The Line 1 terminus is at Qods Square. Walk west along Shahrdari Street to Tajrish Square or take the covered market passage past Ghaem to the Imamzadeh Saleh courtyard. The guide has separate arrival points for the metro end of the district, the market, the shrine and the square. Look for the roundabout relief, Darband watercourse, shopfronts and yellow taxis.

Press **J → Tajrish → Tajrish Bazaar** to start in the produce hall. Turn toward the counters for spice bowls, fruit crates, Persian price cards and hanging bunches. Follow the steelwork into the lower retail arcades. **N** changes the light coming through the roof. The square relief, glazed tile bands and merchandise use [local photographic materials](web/assets/tajrish/credits.txt). The shop layout, signs, prices, crowd and individual architectural dimensions are illustrative. `tools/tajrish_materials.py` rebuilds the material sheets from the listed sources.

**Roads and lighting.** The highway tour visits the Tohid approach and bore, Sadr upper deck, Modarres, Hemmat, Niayesh and Resalat. The highway layer includes 8,491 ways divided into 226,525 sections, including 1,196 bridge ways and 344 tunnel ways. Lane counts, ramps, grades and tunnel cross-sections use estimates where survey tags are absent. Switch the photographic sky with **N**. The browser remembers the selection; vehicle, street, building and tower lighting, haze and water reflections respond to it.

You start on foot beside Azadi's reflecting pool. Press **F** to enter the car on the perimeter road. **V** visits Azadi Avenue, the market, Line 4 station, bus and taxi terminals, then the east and west approaches. The tower has a modeled vault, glazed recesses and a baked light field. The garden follows mapped footpaths. `web/assets/azadi/district.json` contains the 54 local OSM business records, including source positions and a named/unnamed flag. Shop signs and fronts are placed along nearby streets, supplemented with generic businesses. Photographic details are regional references, not a survey of individual façades. Buildings without surveyed height tags use estimates.

From the initial view press **V twice** to face Azadi Market. Walk straight through the open door, explore the aisles and turn back toward the green **خروج · EXIT** sign. Shops load their fixtures as you approach. Floor plans, furnishings and pedestrian routes are illustrative. The pedestrian meshes use animated legs, arms and head turns. The tree layer builds tapered trunks, forks and wind-animated foliage and selects branch detail by distance.

**G** cycles through the Saipa Pride 131, Peugeot 206, Peugeot 405 GLX taxi, IKCO Samand, Zamyad Z24 pickup, Ferrari 458 Italia, Paykan, Dena Plus, Quik R, Renault 5, Patrol and O 309 minibus. In the Pride, 206 and Samand press **C** from chase view for the driver's seat, working instruments and a live mirror. Drag to look around. The vehicles and driving model are approximations.

**Map → Layers → Elevation** displays a color relief from the same 32 m grid used to ground roads, buildings and players. Elevations are approximate metres above sea level. The source is a surface model, filtered for isolated structures; the central terrace is locally leveled. **Highlight bridges** shows all 3,048 tagged ways in the snapshot, including 1,459 road, 1,351 pedestrian/cycle, 167 rail, 54 construction and 17 other features. A crossing may comprise several ways. Type `bridge 327418796` or `Tabiat Bridge` in search to visit an example. Deck elevations, supports and ramps are estimated using topography, widths and OSM layers. The dataset cannot establish unmapped crossings or exact clearances.

The **work map** ranks all 22 municipal districts by completed place count. It counts built-in landmarks, university sites, modeled sites in Velenjak, Saadat Abad, Tarasht and Tajrish, five Azadi neighborhood stops, mapped local shop records, and successful public place submissions by their coordinates. The selector separates built-in scenery from published work. Unclaimed or active tasks, generic storefronts and automatically extruded geometry do not contribute. The counts measure places, not working hours or percent completion.

**Shift+H** opens the 256 × 256 grid. Select a cell, search an ID, or use **Top cell** for the highest count in the current filter. **Centre** returns to central Tehran, **Full grid** shows the entire extent, and **Focus cell** zooms back in. **Visit in 3D** opens a street-level view; in 2D the button sets a waypoint. Try `R128-C128` for Sepideh Cinema, `R128-C130` for Saba Garden or `R130-C129` for Zee Café.

The three place filters show counts per cell. **Grid progress** tracks street reviews in [GRID.md](GRID.md); **Next open** finds the first unchecked cell in clockwise, center-out order. **Automated walking checks** displays a separate set of in-game movement tests, refreshed every 15 seconds while visible. See [the review guide](docs/grid/README.md) for reproduction and coverage.

**Shift+H → Building footprints** shows [density across the entire map](docs/grid/footprints-city.jpg). Select a cell to see the satellite-derived and OpenStreetMap counts, or choose **Visit in 3D**. Each footprint is counted once, at its first vertex, even if it straddles several cells. These counts describe the map data; modeled landmarks can replace the corresponding extrusions at street level. Zoom in on the normal map to see individual outlines and tilt it to see heights.

### Browser travel checks

With the Rust server running, install Playwright locally (`npm install --no-save --package-lock=false playwright` and `npx playwright install chromium`). Run `node tools/check_world.mjs` for street-loading recovery, the walk and metro ride from Azadi Tower to Tajrish via Darvazeh Dowlat, and the walk from Daneshgah-e Sharif to the technology tower followed by a drive on Salehi. Set `CHROMIUM` to use an existing executable. Browser check numbers are independent of visual checklist IDs.

`node tools/check_world.mjs 0004` runs just the Saadat Abad checks: guide lookup, street arrivals, roundabouts, uphill road clearance, the continuous Kaj–Farhang walk and manual driving.

`node tools/check_world.mjs 0005 0006` checks both Chamran approaches, Velenjak street clearances, the Shahid Beheshti campus walk, university search, the other eight entrances and the walks into UT, Sharif and Amirkabir.

## Shared world tasks

In the map, set a waypoint or pan to the area of interest, then choose **Menu → World tasks**. Queue an item for anyone or reserve it for a named worker. Contributors can claim from the browser or connect an agent. The same Rust process hosts the board and the stateless Streamable HTTP MCP endpoint at `/mcp`. A worker that does not request a specific ID gets its named assignments first, then the oldest available open task. Claims last one hour. Completed places appear on the map, in search, and on the game radar. Open clients refresh published places every 12 seconds.

With the server running, use **one** of these in the agent project:

```sh
opencode mcp add tehran --url http://127.0.0.1:8080/mcp
opencode mcp list
```

```sh
claude mcp add --transport http tehran http://127.0.0.1:8080/mcp
claude mcp list
```

Example request to a coordinator:

> Give two subagents distinct worker names, north and west. Each should use the tehran MCP tools to claim one task without an id, look up local features, and verify a source. Publish the verified place with the returned lease or release the task if unsure. Do not copy leases into shared task descriptions.

The server distributes work via **pull**, not by running agent processes. Agent tools are `list_tasks`, `add_task`, `claim_task`, `release_task`, `search_map`, and `publish_place`. A publication is a validated place with a name, coordinates, category and source, within 1.5 km of the task. This interface does not execute code or accept arbitrary models. All coordinates in the API are metres `[east, south]` relative to 51.4° E, 35.7° N: `[(longitude - 51.4) * 90500, (35.7 - latitude) * 110950]`.

The server binds to loopback by default. For a shared instance set `TEHRAN_BIND`, e.g. `0.0.0.0:8080`, and set a secret `TEHRAN_TOKEN` in the server environment. Use HTTPS for remote access. The map and task summaries remain publicly readable. Requests to `/mcp` then require an `Authorization: Bearer …` header; the web board prompts for the token. For OpenCode use `--header 'Authorization=Bearer {env:TEHRAN_TOKEN}'` with `mcp add`; for Claude Code use an HTTP entry with `"headers":{"Authorization":"Bearer ${TEHRAN_TOKEN}"}` in `.mcp.json`. Use separate worker names; names are scheduling hints, not authenticated user identities. The returned claim secret authorizes release or publication.

One server process owns the atomic JSON task file (`world.json`, configurable with `TEHRAN_WORLD`). Keep it outside `web/`. Empty installations start with three sample tasks.

## Data pipeline and credits

The bundled `data/` packs are derived from **© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)**, [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/), via the [Geofabrik Iran extract](https://download.geofabrik.de/asia/iran.html) of 26 December 2026. The derived map databases are available under the same license.

**Buildings.** The imagery layer uses [Microsoft Global ML Building Footprints](https://github.com/microsoft/GlobalMLBuildingFootprints) (12 November 2026 distribution, [CDLA Permissive 2.0](web/assets/CDLA-Permissive-2.0.txt)), supplemented where there is no newer detection by the [25 April 2023 Planetary Computer archive](https://planetarycomputer.microsoft.com/dataset/ms-buildings) (ODbL). These dates identify releases, not image acquisition dates. Both Iran quadkeys `123003002` and `123003003` are processed across the full extract. The importer prioritizes OSM geometry, reserves streets, paths, parks, water, metro access and custom sites, and trims or discards conflicts before rounding to metres. The new outlines replace procedural street infill. `tools/frontage_shells.json` preserves fixed supports for hand-modeled street fronts in the centre.

The Microsoft tiles have no individual height measurements here. The importer interpolates **DLR [World Settlement Footprint 3D v02](https://download.geoservice.dlr.de/WSF3D/files/READMEs/README_BuildingHeight.txt)** neighborhood mean heights (approximately 90 m grid, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)), using 6 m where no usable estimate is available. See the [source register](web/assets/city-credits.txt). Detections can miss, merge or split buildings and may reflect earlier development. Façades and interiors are illustrative.

**Colour and streets.** Contains modified Copernicus Sentinel data 2026. `tools/roof_tones.py` samples a 10 July 2026 Sentinel-2B true-colour scene at 10 m resolution. The map and game share `web/assets/roof-tones.bin` (little-endian count, sorted uint32 first-corner keys, RGB triplets). Small roofs share pixels with their surroundings. Colour and brightness inform roof tones, brick, stone and balcony choices. Street details are inspired by [photographs of Tehran](web/assets/city-credits.txt), including Molavi, Gheytarieh and Valiasr. Parking and the appearance of individual façades are illustrative.

Rebuild with Python 3, `osmium`, `shapely` 2.1, `numpy`, `duckdb`, `rasterio`, `Pillow` and Node 22+. To refresh just the buildings against the shipped data, start at `tools/buildings.py`. It downloads and checks the source tiles once into `target/footprints/` and replaces the imagery records in `detail.pack`. Run the remaining scenery and atlas steps together. The game itself works offline.

```sh
python3 tools/extract.py iran-latest.osm.pbf tehran.cache
python3 tools/compile_map.py tehran.cache
python3 tools/districts.py iran-latest.osm.pbf
python3 tools/bridges.py iran-latest.osm.pbf
python3 tools/expressways.py iran-latest.osm.pbf
python3 tools/guideposts.py
python3 tools/chitgar.py
python3 tools/metro.py iran-latest.osm.pbf
python3 tools/azadi_district.py tehran.cache
python3 tools/buildings.py
python3 tools/roof_tones.py
python3 tools/scenery.py
node tools/plan_cells.mjs
python3 tools/check_buildings.py
node tools/check_doors.mjs
```

`web/assets/metro.json` and `web/assets/expressways.json` are derived OSM databases under ODbL 1.0. The optional second argument to either exporter is a local cache; use a new cache for each extract. `node tools/check_travel.mjs` (Node 22+) checks all 20,880 distinct ordered station pairs, interchange directions, both airport branches and custom pedestrian clearances. See the [city source register](web/assets/city-credits.txt) for relation IDs, reference photographs and the CC0 panoramas.

`tools/topography.py` takes [Copernicus GLO-30 N35 E051](https://copernicus-dem-30m.s3.amazonaws.com/Copernicus_DSM_COG_10_N35_00_E051_00_DEM/Copernicus_DSM_COG_10_N35_00_E051_00_DEM.tif) and produces both `terrain.bin` and `elevation.webp`. It uses NumPy, Pillow and SciPy. `terrain.bin` is a 1921 × 1521 north-to-south grid in decimetres; rows store little-endian uint16 horizontal differences.

To rebuild the pedestrian meshes and the tree textures with NumPy and Pillow, run `python3 tools/azadi_people.py path/to/three.js/examples/models/obj` and `python3 tools/azadi_foliage.py path/to/ez-tree/src/lib/assets` using the assets listed in [the credits](web/assets/azadi/credits.txt).

`tools/azadi_tower.py` uses NumPy, Pillow and Embreex. `tools/azadi_assets.py` and `tools/azadi_textures.py` use OpenCV and the photos listed in [the Azadi source and license register](web/assets/azadi/credits.txt). The asset directory is shipped ready for use. To rebuild photographic crops, use the original-size JPEGs named `<source key>-0.jpg` and the Poly Haven 2k `concrete_pavement_02-diff.jpg` and `concrete_pavement_02-nor_gl.jpg`. Pass the photo folder to both scripts and the local OSM cache as a second argument to `azadi_assets.py`.

`tools/relief.py` uses NumPy, SciPy, Pillow and a directory containing `N35E050.hgt.gz` and `N35E051.hgt.gz` from [AWS Terrain Tiles](https://registry.opendata.aws/terrain-tiles/), Skadi elevation data (Mapzen, SRTM). `tools/trees.py` regenerates cutout textures. `tools/car.cjs` converts and simplifies the car with `draco3dgltf` and `meshoptimizer`.

- [Ferrari 458 Italia by vicent091036](https://sketchfab.com/models/57bf6cc56931426e87494f554df1dab6), from [Three.js examples](https://github.com/mrdoob/three.js/tree/dev/examples/models/gltf), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Exterior simplified, interior removed, new materials and plate.
- Mountains from [Tochal and Milad Tower from Chitgar Park](https://commons.wikimedia.org/wiki/File:Tochal_and_Milad_Tower_from_Chitgar_Park.jpg), xiquinhosilva, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), cropped, masked and tiled.
- [Tehran end-year traffic](https://commons.wikimedia.org/wiki/File:Tehran_end-year_traffic,_19_March_2018_(13961228001006636570840100161167_81764)_(cropped).jpg), Soheil Sahranavard / Fars Media Corporation, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), cropped and color graded.
- [Poly Haven](https://polyhaven.com) CC0: Kloppenheim 06 by Greg Zaal; Asphalt 04 by Jenelle van Heerden and Sergej Majboroda; Grass Ground and Concrete Pavement by Charlotte Baglioni; Concrete Wall 004 by Dario Barresi and Charlotte Baglioni; Marble 01 by Rob Tuytel.
- Three.js r180, Lucide icons, Inter, Barlow and Vazirmatn: licenses beside the local files under `web/vendor` and `web/fonts`.
