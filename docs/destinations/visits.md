# Individual visitor stops

The 75 numbered modules in `web/visits/` follow the [local stop contract](local-stop.md).
The guide groups them by theme; a tour is a collection of pins, not a continuous route.

| Files | Tour ID | Examples |
|---|---|---|
| 01–13 | `historywalk` | Cossack Barracks, Navab Bathhouse |
| 14–26 | `artswalk` | Cinema Farhang, Shirin Art Gallery |
| 27–39 | `foodwalk` | Café Naderi, Parvaneh Friday Market |
| 40–52 | `greenwalk` | Takhti Stadium, Band-e Abdollah Waterfall |
| 53–65 | `citywalk` | South Bus Terminal, National Library of Iran |
| 66–75 | `cafes` | Chai Bar, Raees Coffee on Jam Street |

## Editing and checking

Edit the numbered `site` and `draw` together. The source comments there identify
the map pins, street outlines, photographs and other references for each stop.
These are procedural interpretations. Building heights, interior layouts, planting,
street furniture and signage are approximate. Some upper or lower floors are
represented at street level for walking, including Sam Cafe and Navab Bathhouse.

```sh
node tools/index_visits.mjs
node tools/index_visits.mjs --check
node tools/check_destinations.mjs historywalk artswalk foodwalk greenwalk citywalk cafes
```

The first command regenerates `web/visits/catalog.js`. The second checks freshness,
arrival clearance across all six tours, vertex data and visual bounds. The third
checks the integrated guide and street footprints against `data/scene.pack`.

The catalogue contains only plans. `index.js` exposes aggregate tour plans and a
`parts` array with one spatially indexed plan per stop. Each plan covers its pin,
arrival, aim, lots and collision boxes. Use optional `extent: [minX, minZ, maxX, maxZ]`
in local metres for scenery reaching farther, such as a cycle track. Extents do
not remove buildings. Lots replace shells by centroid; polygon intersection also
keeps the approach and solid interiors free of generic walls, allowing for the
street packet's metre rounding at shared walls.

`load()` imports the shared renderer. Call the returned updater's `prepare([x,z])`
on street-cell changes to fetch nearby numbered modules. Drawing builds visible
stops on demand and releases distant meshes and private sign textures. Models and
signs sample terrain after rotation unless `level: true` sets a common datum at
the pin. Omit a tree's base to plant it on the terrain; specify a base to root it
in a planter relative to the model's datum. Tree coordinates and base heights are
converted for the shared grove, which samples the ground again at each trunk.
