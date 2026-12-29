# Saadat Abad · سعادت‌آباد

Open **J → Saadat Abad → Kaj Square**. The first view faces the central pines. The mosque is to your left; Sarvestan and East Sarv are to your right. Search accepts `Meydan Kaj`, `میدان کاج`, `Tehrani Moghaddam Square`, `Meydan Farhang` and `میدان فرهنگ`.

![Kaj Square from the southern approach](after/kaj.jpg)

## Walks

- **East to Farhang:** follow the shops on East Sarv, crossing the junction with North Allameh. Continue past the hospital to the longer of the two traffic islands. The mapped eastbound route between the rings measures about 866 m. The [Farhang approach](after/farhang.jpg) faces the municipal sign, flag and pennants.
- **North from Kaj:** follow Saadat Abad Boulevard uphill past [Kaj Tower](after/tower.jpg). Turn right toward [Pedar Park](after/pedar.jpg) and Behzad. Follow the [stepped promenade](after/stairs.jpg) up to the [pond](after/pond.jpg) in Shaghayegh Mehr Park.
- **Between the boulevards:** choose **Saadat Abad** for [Third Street](after/third.jpg), or **Farhang Park** for the [garden](after/park.jpg) northwest of the roundabout. Continue north along [Mohammad Ali Keshavarz Boulevard](after/keshavarz.jpg). **F** switches to driving on open roads. **N** changes the lighting.

## Chromium views

| Area | Earlier scene | Reconstructed scene |
|---|---|---|
| Kaj | [Street](before/kaj.jpg) · [above](before/rings.jpg) | [Street](after/kaj.jpg) · [above](after/rings.jpg) · [sunset](after/dusk.jpg) |
| Farhang | [Street](before/farhang.jpg) · [above](before/east.jpg) | [Street](after/farhang.jpg) · [above](after/east.jpg) · [Parsian](after/hospital.jpg) |
| Shops | [East Sarv](before/sarv.jpg) | [East Sarv](after/sarv.jpg) · [Sarvestan](after/sarvestan.jpg) · [night](after/night.jpg) |
| Uphill | [Boulevard](before/north.jpg) · [residential](before/third.jpg) | [Boulevard](after/north.jpg) · [residential](after/third.jpg) · [mosque](after/mosque.jpg) |
| Parks | [Shaghayegh Mehr](before/pond.jpg) | [Fountain](after/pond.jpg) · [Saadat Park](after/saadat.jpg) |

The aerial views use inspection cameras. Some street cameras moved a few metres to clear old infill or face the newly modeled paths.

## Geography and references

The street model spans a 1,450 × 1,185 m section of District 2, from south of Kaj to the northern hillside around Yadegar-e Emam. The municipal square now named for Hassan Tehrani Moghaddam is at the intersection of Sarv and Saadat Abad boulevards. Nearby bus stops also carry the old name Kaj. The guide targets the actual ring.

- **Map:** [Kaj garden](https://www.openstreetmap.org/way/498496208), [Farhang garden](https://www.openstreetmap.org/way/451707242), [Farhang ring](https://www.openstreetmap.org/way/4413930), [East Sarv](https://www.openstreetmap.org/way/61650167), [northbound avenue](https://www.openstreetmap.org/way/93213592). Both carriageways, the separate islands and curved branches are preserved. [Kaj's name and pine garden](https://fa.wikipedia.org/wiki/میدان_کاج).
- **Sites:** Al-Rasool Mosque 160101936, Sarvestan 219780533 and 1231642782, garage 160102347, Abrisham 220512003, Kaj Tower 1255551822, Parsian Hospital 220510597, Shaghayegh Mehr Park 36543491, pond 553543581, Farhang Park 220519654, Pedar Park 547724475, Saadat Park 160102355 and Rocky Garden 206608469.
- **Photographs:** Sajjad Naseri, Tasnim, [28 April 2018 neighbourhood series](https://www.tasnimnews.ir/fa/news/1397/02/08/1711590). The [Farhang sign](https://commons.wikimedia.org/wiki/File:1397020812401011213977764_سعادت_آباد.jpg), [shopfront terraces](https://commons.wikimedia.org/wiki/File:1397020812401170613977764_سعادت_آباد.jpg), [street parking](https://commons.wikimedia.org/wiki/File:1397020812401211213977764_سعادت_آباد.jpg), [boulevard](https://commons.wikimedia.org/wiki/File:1397020812401392513977764_سعادت_آباد.jpg), [park steps](https://commons.wikimedia.org/wiki/File:1397020812401317513977764_سعادت_آباد.jpg) and [benches and paving](https://commons.wikimedia.org/wiki/File:1397020812401334613977764_سعادت_آباد.jpg) informed the model. The series is used for visual reference. See the [asset register](../../web/assets/city-credits.txt).

There are 319 mapped building footprints and 1,196 generated infill lots in the selected area of the street pack after reservations. Retail assignments, façade designs, architectural heights without tags, plantings, the promenade layout and traffic are estimates. Shopfronts and the hospital are exterior scenery.

## Rebuild

Use the same Iran extract as `data/scene.pack`. Run `python tools/saadat.py iran.osm.pbf` with pyosmium and Shapely 2 to rebuild `web/assets/saadat.json`. The runtime uses the packaged asset. With the [browser test setup](../../README.md#browser-travel-checks), run `node tools/check_world.mjs 0004`. To reproduce the views, run `node tools/capture_tarasht.mjs /tmp/opencode/saadat-review --saadat` and optionally append camera names.
