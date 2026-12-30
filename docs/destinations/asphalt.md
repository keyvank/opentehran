# Ordinary street pavement

[Pavement materials](../../web/cells/asphalt.js) adds pale grit, sun-faded asphalt, sealed cracks and darker rectangular utility repairs. Their locations and ages are illustrative. The herringbone footways pick up the same dusty colour variation. The underlying [Asphalt 04](../../README.md#data-pipeline-and-credits), [Asphalt 02 and Herringbone Pavement 03](../../web/assets/azadi/credits.txt) photographs retain their original mapping.

Call `pavementMaterials(mats)` once after `streetMaterials` and before expressway cuttings. One shared 512² mask (1.33 MiB including mipmaps) is sampled twice on roads and once on footways. Both scales use world metres so the wear continues across streamed sections and crossing overlays.

**Checks:** A local Three.js shader-source check confirmed distinct program keys after cuttings, the original crack sampler and the trench discard on both surfaces. For a visual check, try the [ordinary street viewpoints](streets.md#where-to-look) on foot and in a car, then inspect an open expressway trench for pavement spanning the cut.
