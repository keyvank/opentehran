# Shared street and park trees

Use `batch.tree(x, z, height, kind, base)` in a `Batch` or `Plaza`. Coordinates and dimensions are metres. `base` is the planting surface **above the terrain at that tree**, including a raised bed or pot. Finish the batch on the group that streams with the planting. The renderer adds the group's world X/Z translation; bake any layout rotation into the coordinates, as for the square gardens.

- `plane` (default) chooses a spreading or more upright chenar. `oak` and `ash` select those respective forms explicitly.
- `cypress` gives a narrow sarv; `cedar` has spreading, tiered branches. `pine` uses the cedar form.
- `hedge` uses a clipped mound about 0.62 times the supplied height and about 1.5 times as wide, retaining the scale of existing low borders. Rows and individual shrubs use the same batch.

The two resolutions share the branching plan. The closer model adds root flares, finer twigs and curled shoots. Plane trees have mottled bark, pruning scars and hanging seed heads. Tree position determines lean, proportions and a late-summer range of leaf colours. These are illustrative forms and seasonal colours, not a tree survey or a calendar simulation. The bark and foliage maps are the [existing Azadi materials](../../web/assets/azadi/credits.txt).

Trees switch detail at 59 m (32 m with software rendering), hedges at 13 m. The outer radii are 418 m and 244 m respectively. Each form has space for 128 close and 768 distant instances. If a batch fills, closer trees take priority and excess close trees can use distant geometry. Hedges have their own budget, so a long border cannot displace the shade trees beside it.
