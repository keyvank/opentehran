# Upper balconies · بالکن‌ها

[`balconies.block`](../../web/cells/balconies.js) uses the kerb-facing edge and the same rounded 3 m bays and courses as the generic 4 × 4 walls. It leaves the two lowest storeys clear. The projecting slabs, iron returns, reeded side screens, geranium pots, airing kilims and striped سایبان are illustrative. South and west exposures get deeper shade. See the [Alvand and Zanjani references](streets.md#sources-and-construction) and [shared cutout sheet](../../web/cells/detail-atlas.js).

Call with the terrain-relative batch once street strips are available. In the shipped [packet format](../../tools/scenery.py), `17` identifies 47 central shop supports. The citywide imagery buildings (`18`) currently use `house()` with a different floor datum, a 3.45 m bay grid and its own `upperFront()`.

Offline checks: `node --check web/cells/balconies.js`; replaying all 47 supports with their tile kerbs produced 11 landings and 10 shade-only fronts, 278 triangles total (5.91 per support). Checked deterministic output, bay centring, UV bounds and ground/roof clearance. A 65,536-seed oblique-wall test averaged 11.25 triangles in either winding.
