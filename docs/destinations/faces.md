# Pedestrian face and hair textures

`web/assets/azadi/male02-variants.webp` and `female02-variants.webp` each hold **eight complete 1024 × 512 atlases** in a 1024 × 4096 sRGB image. Row 0 is at the **top**. Each row keeps the source UV layout: body and hands on the left, the 256 × 256 head at (512, 0), hair at (512, 256) and tintable cloth on the right.

| Row | male02 | female02 |
| --- | --- | --- |
| 0 | Dark part, light stubble | Dark hair, straight brows |
| 1 | Clean shave, black frames | Chestnut, freckles, hazel eyes |
| 2 | Short boxed beard | Dark hair, plum frames |
| 3 | Silver stubble, wire frames | Silver hair, smile lines |
| 4 | Brown hair, trimmed moustache | Warm brown, full brows |
| 5 | Walnut brown, freckles | Greying hair, wire frames |
| 6 | Black hair, goatee | Black hair, arched brows, berry lip colour |
| 7 | Salt-and-pepper beard | Walnut brown, soft smile |

Use an integer row per walker, stable across culling and independent of outfit. With Three.js `TextureLoader`'s default `flipY = true`, map the original `(u, v)` to `(u, (v + 7.0 - row) / 8.0)`. Set `SRGBColorSpace` and use neutral multipliers for hair (rig slot 3) and skin (5); both colours are baked in. The painted male scalp, temples and nape also support a close crop by hiding slot 3 on selected instances. The female scarf uses the existing cloth region. Frames, facial hair and fine lines are surface details; they share the original head silhouette.

## Rebuild offline

Run `python3 tools/pedestrian_faces.py` from the repository root with Pillow and WebP support. The script reads only `male02.webp` and `female02.webp` and writes the two `-variants.webp` files. It uses seeded brushwork, small UV-local changes to features, and matched skin grading on the hands and forearms. The looks are illustrative adults; clothing and appearance can be mixed freely. For byte-level reproduction use the same encoder versions (built with Python 3.12.3, Pillow 10.2.0, libwebp 1.3.2).

## Sources

Adapted from the local Reallusion iClone / Google 3D Warehouse pedestrian textures packed by [azadi_people.py](../../tools/azadi_people.py), via the Three.js OBJ examples [male02](https://github.com/mrdoob/three.js/tree/dev/examples/models/obj/male02) and [female02](https://github.com/mrdoob/three.js/tree/dev/examples/models/obj/female02). See [Azadi asset credits](../../web/assets/azadi/credits.txt) for the original source links. No added portrait photographs or external texture downloads are used.
