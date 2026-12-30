# Venue renderer

`web/venues/render.js` consumes the [branch model API](replica.md) directly:

```js
const group = await renderVenue({ venue, draw });
scene.add(group); // apply the site's translation and yaw to the group
```

Coordinates stay in local metres. The caller manages terrain, collision,
camera and visibility. No tick is required: materials read `scene.userData.sky`
(`day`, `sunset`, `night`) at render time. When the group enters or leaves the
street, invalidate any cached sun shadow covering that area. To unload it:

```js
group.removeFromParent();
group.traverse(object => object.geometry?.dispose());
```

This releases the materials, local light volumes and lettering. Surface maps
and reflection probes are shared across venues; don't dispose their textures
in a per-site loop.

## What is drawn

- One indexed mesh per finish, with all authored colours stored as linear
  vertex colours. Boxes, discs and rods include their undersides. Lathe
  openings follow the supplied profile. Planar UVs line up across adjacent
  surfaces; swept surfaces follow the profile and ellipse. Timber and brushed
  metal follow the long axis.
- White-balanced surface variation leaves the author's paint, timber or
  fabric colour in control. `name.webp` packs linear lightness variation in
  red (neutral ≈ 160), roughness in green and, for brick, a mortar mask in
  blue. `name-n.webp` contains OpenGL tangent-space normals. Both are data
  textures. Bare hex colours use a much lighter version of the plaster grain.
- `MeshStandardMaterial` uses the scene's daylight, shadows and environment.
  Thin glazing and satin metal use the game's street-height reflection probes.
  Local shader additions target the bundled Three.js r180 WebGL2 renderer.
- At construction, the renderer voxelizes opaque shape proxies for contact
  shading and soft downward shadows. A coarser grid stores light energy and
  direction from `glow` geometry. The shader combines this with daylight
  entering at local +Z, warm bounce and a roughness-dependent reflection of
  the opening. Small bulbs share one additive halo pass. These are local
  approximations: no new scene lights, per-bulb shadow maps or live mirrors.
- Persian and English lettering uses one mipmapped canvas sheet per group.
  A `transparent` background leaves depth-writing cutout letters, including
  when the sign is in front of glazing. Either line can be empty.

The synthetic Chromium fixture in `target/venue-materials/` exercised all
eleven finishes, every primitive and six signs. With seven pendants and a lit
counter strip it used 13 batches (11 finishes, lettering, halos). The 16 new
WebP maps total about 1.57 MB. No asset compilation or external runtime
service is needed.

## Sources and adaptations

The following scans are from [Poly Haven](https://polyhaven.com/license),
released under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).
Their diffuse, normal and roughness maps were resampled, neutralized, adjusted
and repacked. The brick also uses ambient occlusion and a colour-derived
mortar mask. The tile was rotated onto straight courses and the marble's
original joints were retouched.

| Finish | Repeat | Scan / artist |
|---|---:|---|
| Brick | 1.40 m | [Red Brick](https://polyhaven.com/a/red_brick) — Rob Tuytel |
| Concrete | 2.00 m | [Smooth Concrete Floor](https://polyhaven.com/a/smooth_concrete_floor) — Dimitrios Savva |
| Fabric | 0.271 m | [Rough Linen](https://polyhaven.com/a/rough_linen) — colormass (photography), Rico Cilliers (processing) |
| Plaster | 1.00 m | [White Plaster 02](https://polyhaven.com/a/white_plaster_02) — Rob Tuytel |
| Stone | 1.50 m | [Marble 01](https://polyhaven.com/a/marble_01) — Rob Tuytel |
| Tile | 2.69 m | [Interior Tiles](https://polyhaven.com/a/interior_tiles) — Charlotte Baglioni |
| Wood | 1.83 m | [Oak Veneer 01](https://polyhaven.com/a/oak_veneer_01) — Jenelle van Heerden |

The satin metal maps (0.43 m repeat) are original procedural brushed grain,
fine scratches and directional height derivatives. Street probes are the
existing OpenTehran captures from `tools/street_probe.mjs`; see
`web/assets/city-credits.txt` and `web/assets/azadi/credits.txt`.
Lettering uses the existing local Inter and Persian (`Vazir` CSS family)
fonts, SIL OFL 1.1 (`web/fonts/inter.LICENSE.txt`, `web/fonts/fa.LICENSE.txt`).
Three.js is bundled under MIT (`web/vendor/three.LICENSE.txt`).
