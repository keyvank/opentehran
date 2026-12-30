# Deh Vanak & Persian Garden · ده ونک و باغ ایرانی

Region `vanak` has nine guide stops. **Persian Garden** retains its existing pin and opens on the large pool facing the pavilion. The other garden stops are the pavilion library, central arch, rose walk, women’s library and south gate. Follow the village walk past **Deh Vanak Jameh Mosque**, through **Old Deh Vanak** and into the **Deh Vanak Fruit & Vegetable Market**. The paved crossings over the water, both reading halls, mosque courtyard, market aisle and side tea counter are accessible on foot.

## References and limits

- The local OpenStreetMap-derived `data/search.gz` supplies باغ ایرانی `(-872,-7962)`, کتابخانه برادران `(-884,-8051)`, کتابخانه خواهران `(-785,-7935)`, مسجد جامع ده ونک `(-835,-7839)` and بازارچه میوه و سبزیجات `(-827,-7697)`. The remaining stops mark features in the reconstruction.
- The garden polygon in scene packet `(-2,-22)`, streets and footprints in `(-3,-21)` and `web/assets/terrain.bin` guide the alignment and slope. Only the five-vertex mosque shell and the six- and 22-vertex village infill shells are replaced. The garden uses the existing grass polygon. The southern limit stops before the roundabout and Alzahra University.
- [Alibaba travel magazine, باغ ایرانی تهران؛ بهشتی پنهان در قلب پایتخت](https://www.alibaba.ir/mag/tehran/tehran-ci/irani-garden/) describes the three brick gates, green chandeliers, northern pavilion and libraries, axial watercourses, square basin, central arch, roses and tulips.
- The park’s internal layout, planting, dimensions and architecture are interpretive. The rose pergola, passage houses, mosque details, furnishings, market stalls and bilingual signs are original game scenery. Water follows the terrain mesh. Interior access represents gameplay, not real visiting arrangements.

## Checks

Both modules passed `node --check`. Local scene checks covered nine unique arrivals with 1.8 m walking clearance, nearby building and parking collisions, the library and mosque entrances, the village-to-market walk and the south gate route to the rose walk. Sampling across the road widths in the surrounding nine street packets found no blocked traffic lanes. A Node geometry check with a stub canvas exercised both detail levels, bounds, finite mesh attributes, sky changes, water animation and distance hiding.
