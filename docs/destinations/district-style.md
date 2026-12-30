# District wall palettes

Call `districtStyle(x, z, height, seed)` from [district-style.js](../../web/cells/district-style.js) once per footprint, using its first corner (metres east and south), height above grade in metres and the integer scenery seed. `style` selects `wall0` cream travertine, `wall1` weathered brick, `wall2` warm stone or `wall3` cool grey render. Multiply that material's **linear** RGB by `tint` on all its walls. Keep individual roof colours and authored façades.

**Coverage:** [scenery.py](../../tools/scenery.py) assigns `k=17` to 47 fixed frontage shells. The 724,609 mapped footprints are `k=16` (OSM) and `k=18` (imagery). A shell-only call site reaches just the central supports.

## References and limits

- The first grid samples the 22 [OSM district polygons](../../web/assets/districts.json) at integer kilometre points. Digits and A–M are districts 1–22. Lowercase letters mark 53 samples at rounded [local place anchors](../../data/districts.json). The weights express approximate building eras and uses: brick around the Bazaar and old Rey, more pale stone in Shemiran, grey render at Ekbatan and along the industrial belt. [Local street references](streets.md) inform the finishes. These are illustrative choices, not surveyed ages or property boundaries.
- The second grid uses [roof-tones.bin](../../web/assets/roof-tones.bin), **modified Copernicus Sentinel data 2026** ([sampling](../../tools/roof_tones.py), [credits](../../web/assets/city-credits.txt)). Group unique first corners by nearest kilometre, clamping the outer rows to ±23 km. Average `(R + 2G + B) / 4` and `R − B` per group. Round their offsets from 205 and 45 in steps of 11 and 6, clipping to ±2 and ±3 respectively. Encode `(brightness + 2) * 7 + warmth + 3` in base 36; `.` means fewer than 16 samples, using neutral offsets. This retains 719,948 anchors across 1,795 groups. Shadows, trees and adjacent roofs can share pixels, so the means only gently affect the odds and tint.
- Bilinear interpolation blends both grids across the city. Two tilted, continuous block-scale variations bias age and warmth. Height shifts the mix gradually because imagery heights use [WSF3D neighbourhood estimates](../../tools/buildings.py). A separate coordinate and seed hash varies adjacent lots even on identical-height streets. The decoded grid occupies about 67 KiB; each call uses four nearby samples, with no polygon searches or asset loading.

## Offline checks

`node --check web/cells/district-style.js` passed. Checked both grids against the source files and evaluated `data/scene.pack` before site filtering, using `Math.abs(x * 73 + z * 13)`. Reversing footprint order gave identical outputs. All 22 districts contained all four styles; linear channels ranged from 0.788 to 1.205. A separate 21 × 21 grid of equal-height lots at 8 m spacing around each of the 554 place records also yielded all four styles at every location.

| Sample | Travertine | Brick | Stone | Render |
| --- | ---: | ---: | ---: | ---: |
| All mapped footprints | 23.44% | 28.78% | 27.19% | 20.59% |
| District 1 | 46.25% | 13.54% | 24.08% | 16.12% |
| District 12 | 10.57% | 58.29% | 24.03% | 7.11% |
| District 22 | 33.38% | 9.61% | 18.42% | 38.59% |
