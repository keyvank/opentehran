# Saadabad · سعدآباد

Five visitor stops, from the high northwestern terrace to the southern museum garden:

- **Green Palace Museum · کاخ موزه سبز** — Take either path around the fountain and enter between the open walnut doors. Look up at the silver vault and chandeliers. Outside, walk around to the lower garden for the three cusped arches.
- **Hossein Behzad Miniature Museum · موزه مینیاتور استاد حسین بهزاد** — View the pavilion studies on the covered veranda beneath the fanlight.
- **Mir Emad Calligraphy Museum · موزه خط و کتابت میرعماد** — Follow the path west to the two-storey loggia. Look for the diamond wall inlays and the three poetry panels.
- **Saadabad Garden Walk · گردشگاه باغ سعدآباد** — The timber footbridge crosses the narrow eastern watercourse. The western fork skirts the larger basin; the two paths rejoin near the flowers and lamp standards.
- **Saadabad Museum of Fine Arts · موزه هنرهای زیبای سعدآباد** — Pass the twin channels and enter the gallery beneath the low canopy of the Black Palace.

## References and limits

- Positions and names: bundled `data/search.gz`; angles, outlines, water polygons and path clearances: `data/scene.pack` and local `buildings=2` packets, [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), ODbL. The four replacement footprint centres are approximately `(2014,-13081)`, `(2200,-12799)`, `(2126,-12733)` and `(2073,-12366)`. The existing White Palace model and the separate mapped Mellat footprint are both outside the replacements. The walking links pass east of the existing model, away from Darband.
- [Sa'dabad Complex](https://en.wikipedia.org/wiki/Sa%27dabad_Complex) and [کاخ‌موزه سعدآباد](https://fa.wikipedia.org/wiki/کاخ‌موزه_سعدآباد) for museum names, uses and historical context. Green Palace: [front elevation](https://commons.wikimedia.org/wiki/File:Kakh-e-sabz.JPG), [arcade and rolled roof](https://commons.wikimedia.org/wiki/File:Green-Palace-Tehran.JPG), [columns](https://commons.wikimedia.org/wiki/File:View_of_the_saadabad_palace.JPG), [relief](https://commons.wikimedia.org/wiki/File:Relief_on_Green_Palace_Museum.jpg), [Mirror Hall](https://commons.wikimedia.org/wiki/File:Hall_Mirror_-_Shahvand_Castle_1.jpg), [lamp casting](https://commons.wikimedia.org/wiki/File:Green_museum.jpg) and [pool](https://commons.wikimedia.org/wiki/File:The_Geen_Palace_Pool.jpg).
- [Fine Arts façade and garden channels](https://commons.wikimedia.org/wiki/File:Tehran_Fine_Arts_Museum.jpg), [Behzad Museum, Encyclopaedia of Greater Tehran](https://www.cgie.org.ir/fa/article/238045/بهزاد،-موزه) including the exterior photograph, and [Farahnaz and Ali Reza Palace](https://commons.wikimedia.org/wiki/File:Farahnaz_and_Ali_Reza_Palace.jpg) for the calligraphy museum. [Grounds photographs](https://commons.wikimedia.org/wiki/Category:Sa%27dabad_Palace) informed the plane-tree walks, trimmed borders and stone-lined water.
- All textures and geometry added here are procedural. The carvings, copperwork, window grilles, miniature landscapes and verse settings are interpretations. The galleries, planting, bridge and pedestrian links are illustrative, not surveyed floor plans, a catalogue of artworks or access information. The public rooms and decks follow the game's terrain grade for continuous walking; exterior roofs, masonry and the circular basin use level datums. Upper floors are scenery.

## Checks

Syntax-checked the modules with Node. Tested the five cameras against terrain, existing site and square exclusions and local collision lots; sampled walking routes through the two interiors, verandas, footbridge and connecting gardens. Built the five proximity groups with Three.js and a stub canvas, checked finite vertex data, indices, geometry bounds, sky changes and departure visibility. Browser review and registry integration are central.
