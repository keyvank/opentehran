# Daneshjoo Park · بوستان دانشجو

Enter from Enghelab beside the red-lettered park sign. Follow the stepped
channel south, crossing at the breaks between reaches. Turn west at the
fountains for the shows, east for the rain curtain or south for the library.
At sunset the lamps, footlights and lanterns come on. Walk up the aisle
between the puppet audience benches to prompt a bow.

| Stop | In-game X, Z | Visit |
|---|---:|---|
| Daneshjoo Park · بوستان دانشجو | 602, −84 | Cypress walk, terracotta planters and a view down the runnel to the jets |
| Shahnameh Street Stage · نقالی شاهنامه | 552, −69 | A naqqāl points out Zāl and the Simorgh on a painted cloth, with City Theatre behind |
| Kheimeh Shab Bazi · خیمه‌شب‌بازی | 578, −42 | Two string puppets and a tombak player |
| Daneshjoo Rain Curtain · پردهٔ آب بوستان دانشجو | 626.4, −43.5 | Walk around both fountain basins and watch the falling water against the lights |
| Daneshjoo Public Library · کتابخانه عمومی دانشجو | 611, 14 | Enter from the north, pass the study tables and read Ferdowsi’s couplet at the lectern |

## Mapping and interpretation

- The local OpenStreetMap-derived `data/search.gz` records the library at
  (611, 14), the park at (513, −85) and City Theatre at (508, −17).
  `/api/scene/1/-1?buildings=2`, `/api/scene/1/0?buildings=2` and adjacent
  packets supply the park boundary, footways, three water polygons and
  surrounding lots. The square and narrow pools follow their mapped extents;
  the small irregular pool is squared off. The entrance walk is beside the
  north-south footway. Water heights step down the `web/assets/terrain.bin`
  slope. The curtain's placement within the pool pair is interpretive.
- The game’s **Tehran City Theater** in `sites.js` and `sights.js` stands
  at (528, −101), covering the park centroid in the index. The park pin
  therefore marks the cypress walk. Both the landmark and the round mapped
  lot farther south retain their existing footprints. The playbills flank
  the open sight line from (528, −45.75). The R128-C131 culture board at
  (580, −125), its camera and the R129-C131 café board remain separate.
  `enghelab.js` ends well to the west. No lots are suppressed.
- The two performances are an imagined festival programme. The library's
  open reading pavilion, interior, stage sites, characters, planting, lighting
  and illustrated prints are original designs. They do not establish current
  programming, building dimensions or a street address for a troupe.

## Visual and cultural references

- [بوستان دانشجو](https://fa.wikipedia.org/wiki/بوستان_دانشجو) for the park,
  streets and library. Wikimedia Commons photographs:
  [Daneshjoo Park 1](https://commons.wikimedia.org/wiki/File:Daneshjoo_Park_1.JPG)
  and [2](https://commons.wikimedia.org/wiki/File:Daneshjoo_Park_2.JPG)
  show the narrow tiled watercourse, pots, bracket lights and cypresses;
  [the fountain](https://commons.wikimedia.org/wiki/File:Daneshjoo_Park_fountain.jpg)
  shows the pale rectangular frame, falling threads, mosaic rim and jets;
  [the park sign](https://commons.wikimedia.org/wiki/File:Park_daneshjou2.jpg)
  informed the double posts, medallion and green/red lettering.
- [City Theater of Tehran](https://en.wikipedia.org/wiki/City_Theater_of_Tehran)
  and [forecourt photo](https://commons.wikimedia.org/wiki/File:Tatershahr,_Tehran.jpg)
  for the broad paved approach and curved inlay.
- [UNESCO: Naqqāli, Iranian dramatic story-telling](https://ich.unesco.org/en/USL/naqqli-iranian-dramatic-story-telling-00535)
  for storytelling with gestures and painted scrolls.
  [UNIMA, World Encyclopedia of Puppetry Arts: Iran](https://wepa.unima.org/en/iran/)
  describes the three-sided covered booth, string figures and accompaniment.
  The verse on the open book is from the opening of Ferdowsi’s *Shahnameh*.

## Checks

Node syntax and Three.js geometry checks use the local terrain, including
day, sunset and night updates. A 0.5 m walkability grid combining the
plan, the existing theatre collision and streamed building outlines connects
the old arrival, all five new approaches and the library aisle. Road and
footway clearance was sampled separately against the local packets.
