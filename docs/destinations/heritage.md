# Central Tehran · places of worship / بناهای مذهبی تهران

`heritage` brings eleven outdoor destinations into the street scene. The
Mirza Kuchak Khan pair face the same street: leave the fire temple by its
brick portal, cross east and follow the paved walk to the Armenian church.
At Sepahsalar the two cross-axis iwans are passages; turn around in the court
to see the clock and its three bells.

## Locations and architectural references

All pins use the local OpenStreetMap-derived `data/search.gz` coordinates,
in the city metre grid. The locations below are latitude, longitude after
inverting that projection. The linked descriptions and exterior photographs
informed the silhouettes and details. Geometry, tile patterns, labels and
glass are made in code; no photographs are loaded into the scene.

| Site | Pin | Features used |
|---|---|---|
| [Sepahsalar Mosque](https://en.wikipedia.org/wiki/Sepahsalar_Mosque) | 35.688454, 51.432729 | Street portal, eight gallery-capped minarets, two-tier school arcades, domed prayer hall, clock iwan |
| [Saint Sarkis Cathedral](https://en.wikipedia.org/wiki/Saint_Sarkis_Cathedral,_Tehran) | 35.714935, 51.415072 | White west front, twin bell lanterns, ribbed conical roof, east apse and memorial |
| [Saint Mary's Armenian Church](https://en.wikipedia.org/wiki/Holy_Mother_of_God_Church,_Tehran) | 35.695737, 51.414807 | West porch, stepped gables, crossing, Byzantine-style dome and small bell turret |
| [Adorian Fire Temple](https://en.wikipedia.org/wiki/Adrian_Temple_of_Tehran) · [detail](https://fa.wikipedia.org/wiki/آتشکده_آدریان) | 35.695692, 51.414188 | Separate brick street gate, oval basin, six columns, bull capitals and balustrade |
| [Hayim Synagogue](https://en.wikipedia.org/wiki/Haim_Synagogue) | 35.692844, 51.413193 | Projecting chamfered bay, arched blue windows, pool and garden wing |
| [Saint Peter Evangelical Church](https://fa.wikipedia.org/wiki/کلیسای_انجیلی_حضرت_پطرس) | 35.691699, 51.414939 | Two levels of arched openings, brick piers and timber porch |
| [St. Joseph's Cathedral](https://en.wikipedia.org/wiki/St._Joseph%27s_Cathedral,_Tehran) | 35.704750, 51.421580 | Stepped crenellations, square tower, glazed trim and low pale dome |
| [Saint Nicholas Orthodox Church](https://fa.wikipedia.org/wiki/کلیسای_سنت_نیکولاس) | 35.708274, 51.425779 | Pitched entry gable and three open bell arches |
| [Fakhr al-Dawla Mosque](https://fa.wikipedia.org/wiki/مسجد_فخرالدوله) | 35.698071, 51.437116 | Buff brick, roundel, four corner shafts and a turquoise mosaic dome |
| [Imamzadeh Yahya](https://fa.wikipedia.org/wiki/امامزاده_یحیی_\(تهران\)) | 35.677756, 51.434917 | Octagonal core, twelve-sided tiled spire, lateral halls and old plane tree |
| [Greek Orthodox Church of Saint Mary](https://en.wikipedia.org/wiki/Greek_Orthodox_Church_of_Saint_Mary,_Tehran) | 35.706742, 51.426066 | Classical pediment, dentils, volutes and fluted columns |

## Placement and limits

* The Baharestan pin is **مسجد مطهری** in the local index. The court is
  centred on the mapped pool at `(2998,1235)`, rotated 38° to the street
  grid. The west portal follows Mostafa Khomeini Street independently.
  The fire temple pin marks the street side, with the sanctuary set back.
* `heritage-plan.js` matches the first vertices of 21 replaced building
  outlines in `/api/scene/{u}/{v}?buildings=2`. This keeps the surrounding
  shops, schools and adjoining blocks. Recheck these anchors when replacing
  the underlying street extract.
* These are exterior interpretations. Where the map shows a compound or
  coarse infill, the ancillary wings, court dimensions, planting, facade
  detail and heights are estimates. Entrances are simplified for walking.
  Court access in the game does not indicate real access or opening hours.
  Interiors, exact inscriptions and ritual arrangements are not depicted.
* The models share material batches and use the terrain grid. Only nearby
  pools facing the player request animation frames. Far groups are hidden,
  then released, including their sign textures.

Checks used Node syntax validation, the local terrain and street packets,
and headless Three.js geometry with canvas drawing stubbed. All eleven
arrival points had pedestrian clearance and a walkable path to a street.
Bounds, finite vertices, pin uniqueness, approach sightlines, sampled road
widths and neighbouring lots were also checked.
