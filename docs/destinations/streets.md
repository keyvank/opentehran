# Ordinary streets · کوچه‌ها

These are details on the existing streamed building footprints. The trades, gate numbers, laundry, plants and rooftop installations are illustrative. A shop with a mapped bilingual sign keeps that sign in place of a generic trade label. The extra shop windows and doors are scenery.

## Where to look

Use **Shift+H** to find the grid cell. The examples below are street positions in the game's local `[east, south]` metres, separate from the grid's default arrival point.

| Grid | Street position | Look for |
|---|---|---|
| R113-C129 | `[181.5, -2939.22]` | Face north towards a fruit and produce display, Persian shop fascia and striped awning. Look up for two furnished balconies. |
| R146-C136 | `[1785.67, 3284.04]` | Face west-northwest and look along the upper windows for the drying rack and wall condenser. |
| R152-C150 | `[4966.42, 4364.75]` | Face south-southwest. Look to either side of the frontage for the barred window, gate intercom and a kilim over a balcony rail. |

## Sources and construction

- [Zanjani alley](https://commons.wikimedia.org/wiki/File:کوچه_صرافی_زنجانی_-_panoramio.jpg) and [Parichehr alley](https://commons.wikimedia.org/wiki/File:کوچه_پریچهر_-_panoramio.jpg): brick courses, glazed steel doors, external pipes and bent iron over basement lights. [Gheytarieh](https://commons.wikimedia.org/wiki/File:Gheytarieh1399042815294345820793684.jpg) and [Kamyar Adl's alley photograph](https://commons.wikimedia.org/wiki/File:2011_Alleyway_Tehran_6072405247_by_Kamyar_Adl.jpg): gate shades, utility boxes, plaques and intercoms. [Alvand](https://commons.wikimedia.org/wiki/File:Alvand_5_-_panoramio_-_Navid_Bostan.jpg): pale railings, canopies and shaded balconies. These photographs informed the designs.
- The [city source register](../../web/assets/city-credits.txt) covers footprints, heights and roof colour. The [Azadi material register](../../web/assets/azadi/credits.txt) credits the bundled window, display, plaster and shutter images. The office sheet rearranges bays from Ninara's [Enghelab Square photo](https://commons.wikimedia.org/wiki/File:Enghelab_Square,_Tehran_(42453575204).jpg) ([CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)), adding blinds and curtains to keep street lamps and shop lettering off upper storeys.
- [Street houses](../../web/cells/street-houses.js) uses the kerb, lot orientation, local grade and a stable seed. One shared [1024² cutout sheet](../../web/cells/detail-atlas.js) replaces the number texture. Patterned grilles replace rows of individual bars. [Projecting fittings](../../web/cells/detail-fronts.js) check pavement clearance and skip uncertain street edges. [Roof equipment](../../web/cells/detail-roofs.js) checks the distance to every edge of the footprint, including re-entrant corners.
