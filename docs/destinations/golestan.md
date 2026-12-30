# Golestan · East garden / باغ شرقی گلستان

From the existing palace arrival, go east across the lawn path to **Golestan
Tile Walk**. Follow the blind arches south to **Shams-ol-Emareh** and look
below the two marble columns for the court musicians. Turn south for the
**Golestan Windcatcher Pavilion**: the central opening between the spiral
shafts leads straight onto the carpet in the coloured-glass hall. Return
west to **Golestan Fountain Garden** for the view back down the avenue.

## Layout

- `data/search.gz` locates Shamsol Emare at (1999, 2274) and عمارت بادگیر at
  (1967, 2326). `data/scene.pack` supplies the building outlines, walks, lawn
  edges and circular path. The pin for each garden walk describes the
  experience there; neither is a claim of an official monument name.
- The four replaced packet polygons start at (1990, 2247), (2002, 2270)
  inside that shell, (1951, 2333) and (1973, 2330). The tiled screen is on
  the garden side of the retained north-east range. The Naser Khosrow
  street frontage, central palace and pool, and Arg Square retain their
  existing models. Garden paths follow `web/assets/terrain.bin`; the halls
  and water have separate level datums.
- The pavilion compresses the change of floor level to a low threshold.
  The hall, furniture, skyline proportions, planted borders, fountain and
  paving are interpretive. The Shams iwan is viewed from the forecourt;
  its upper galleries are scenery. The clock face is fixed. Patterned
  silver and gold surfaces suggest mirror-work without a reflection pass.
  This depicts the historic visitor setting, not current conditions or
  access arrangements.

## References

- [UNESCO, Golestan Palace](https://whc.unesco.org/en/list/1422/) — garden
  composition and the mix of Qajar ornament and European influences.
- [Shams-ol-Emareh](https://en.wikipedia.org/wiki/Shams-ol-Emareh) —
  five storeys, 35 m, cast-iron supports. [West elevation panorama](https://commons.wikimedia.org/wiki/File:Palacio_de_Golest%C3%A1n,_Teher%C3%A1n,_Ir%C3%A1n,_2016-09-17,_DD_15-19_PAN.jpg),
  [iwan](https://commons.wikimedia.org/wiki/File:Shams-ol-Emareh_Iwan.jpg),
  [band panel](https://commons.wikimedia.org/wiki/File:Shams_ol_Emareh_01.jpg)
  and [street side](https://commons.wikimedia.org/wiki/File:Shams-ol-Emare.jpg)
  informed the two balcony levels, open rooftop kiosks, clock and plinth.
- [Windcatcher porch](https://commons.wikimedia.org/wiki/File:Emarat_badgir.jpg),
  [vent head](https://commons.wikimedia.org/wiki/File:Badgir-golestan-palace-tehr.jpg)
  and [hall](https://commons.wikimedia.org/wiki/File:Palacio_de_Golest%C3%A1n,_Teher%C3%A1n,_Ir%C3%A1n,_2016-09-17,_DD_24-26_HDR.jpg)
  — helical stone shafts, glazed chequers, triple air slots, chandeliers,
  red runners and orsi windows.
- [Garden walls](https://commons.wikimedia.org/wiki/File:Golestan_Palace_Walls.jpg),
  [painted tile detail](https://commons.wikimedia.org/wiki/File:Decorative_wall_panel_from_Golestan_palace,_Tehran.jpg)
  and [pool planting](https://commons.wikimedia.org/wiki/File:Golestan_Palace_Garden.jpg)
  — recessed arch rhythm, miniature landscapes in floral scrolls, urns,
  trees and cast lamps. All pictures here are visual references only.
  The flowers, birds, musicians, glass and masonry are drawn procedurally.

## Checks

Checked the modules with Node and sampled the local collision packets,
existing arrivals, and a half-metre walking grid from the central palace
to all four cameras, the Shams plinth, garden wall and inside the badgir.
Each camera has a clear one-metre margin. Geometry and sightlines were
checked offline using the game terrain and projected batch vertices.
