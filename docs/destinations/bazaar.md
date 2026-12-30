# Grand Bazaar lanes · گذرهای بازار بزرگ

Region `bazaar` adds five walks. Coordinates are guide pins in the city metre grid. The numbers in the last column are **local name indices** in `data/search.gz`, shared by the pedestrian ways in `data/graph.gz`, not OSM way IDs.

| Walk | Pin | Mapped street |
| --- | --- | --- |
| [Hajeb od-Dowleh Timcheh](https://www.openstreetmap.org/#map=19/35.675953/51.420486) | 1854, 2668 | 15976 · تیمچه حاجب الدوله |
| [Oudlajan Traditional Bazaar](https://www.openstreetmap.org/#map=19/35.676557/51.427227) | 2464, 2601 | 12001 · بازارچه عودلاجان |
| [15 Khordad Pedestrian Walk](https://www.openstreetmap.org/#map=19/35.677990/51.417890) | 1619, 2442 | 16634 · پانزده خرداد |
| [Mesgarha Bazaar](https://www.openstreetmap.org/#map=19/35.672961/51.423006) | 2082, 3000 | 14408 · بازار مسگرها |
| [Khayyatha Bazaar](https://www.openstreetmap.org/#map=19/35.674475/51.420066) | 1816, 2832 | 14416 · بازار خیاطها |

## What to explore

- At Hajeb od-Dowleh, walk through the crockery galleries and turn under the stained-glass drum into either arm of the crossing. There is also a route behind each row of piers.
- Start near the southern end of Oudlajan, head north through the craft stalls, cross the open junction and continue under the second series of skylights.
- On the pedestrian section east of 15 Khordad Metro, walk between the pomegranate carts and the tea and spice arcade. The model ends before the road junction.
- Look for hanging trays and samovars along Mesgarha, and the change from shaded vaults to daylight under the fabric shades of Khayyatha.

## Sources and limits

The local OpenStreetMap extract (© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)) supplies the names, alignments, junctions and neighbouring lots. The [Grand Bazaar overview and gallery](https://en.wikipedia.org/wiki/Grand_Bazaar,_Tehran) give context for the covered lanes and coloured glass. The timcheh here is Tehran’s Hajeb od-Dowleh; the well-known Amin od-Dowleh timcheh is in Kashan.

These are short playable sections, not a survey of complete market buildings. Span, height, bay count, the lantern and vault patterns, signs, textiles and merchandise are original interpretations. The trades evoke the lanes rather than identify current tenants. The only generic shell replaced is the small four-corner footprint starting at `(1834,2671)` under the timcheh’s southwest shops. The existing Tehran Grand Bazaar model at `(2099,3141)` has its own entrance and camera.

## Checks

Both modules passed `node --check`. Compared the plan with the local graph and `/api/scene/{u}/{v}?buildings=2` packets for cells 3–7 by 5–8. Checked all five approaches with 0.72 m clearance, the widths of nearby street segments, the cross-lane and gallery walks, and nearby site, square and heritage exclusions. A Node Three.js geometry check with the local terrain and a stub canvas verified finite buffers, bounds, visibility on departure and unobstructed rays at 0.5, 1.7 and 2.1 m through each main aisle, side gallery and the timcheh crossing.
