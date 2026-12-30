# Branch reconstruction

**Assignment:** one researcher and 3D artist for one venue. Use the three-character ID from your brief, e.g. `i06`. The user wants the **exact venue**, photorealistic detail, researched and modeled from actual photos, no generic window design. The old illustrative recipes are superseded. No agents, commits, servers or changes outside your own `web/venues/ID.js` and scratch `target/refs/ID/`. Don't change the street or registry.

1. Run `python3 target/coffee/photos.py ID` from the project root (replace ID). This gives your exact roster entry, lat/lon and nearby **candidate** Balad listings with distance in metres, name, token, photo count and street. Check Persian + English names, coordinates, street, city and branch. A close venue alone is NOT a match. For a match run `python3 target/coffee/photos.py ID TOKEN`, then **use read on the resulting contact sheet**. Look at individual images and the list of photo IDs in the same folder as needed. For the next nine use `python3 target/coffee/photos.py ID TOKEN 9`. Only access your venue. Don't overwhelm services. Tools use the public place page `https://balad.ir/p/TOKEN` and local untracked scratch. Source photos are for visual study only, never included in the game.
2. Research further if necessary. Check official websites, relevant architectural projects, public neighbourhood galleries, historical reports, Google Maps if accessible, Iranian directories. `target/coffee/cafeyab.xml` is a local sitemap of CafeYab (look for transliterations). Web search may be unavailable; public pages and images via curl and `read` are useful. Respect rate limits, no bypasses or private sources. Do not invent references or confuse businesses. Do not send search queries containing secrets. If after investigating several plausible sources you cannot view ANY verified image of this specific branch's architecture or furnishings, supply just metadata with `photos: []`, `observed: ''` and state what you checked in `estimated`. A food close-up or sign alone is insufficient. No generic fallback.
3. Use the patch tool to write one pure JS module with the following API. Model only a verified subject. Distinguish photographed aspects from uncertain areas. Prioritize a high quality, richly detailed, immediately recognizable view of the **actual room, threshold or frontage**; if only interior photos are available, base the arrival on the interior, leave the unobserved exterior understated. Reproduce bay count, recesses, trim, stairs or paving, proportions from door size, furniture profiles and arrangement, pendant shapes and heights, precise material colors, lettering in the original language, etc. Include handcrafted small details. No invented slogans or unrelated decoration. Use only original geometry and lettering. No imports, `Math.random`, DOM, runtime dependencies or runtime image downloads. Work in metres. Demonstrate effort in the **geometry**, not just source notes. Typical 80–220 lines, within ~22k triangles.

```js
export const venue = {
  name: 'Actual name', fa: 'نام فارسی', // BOTH required; translate as needed
  photos: ['https://balad.ir/p/TOKEN/gallery'], // page URLs for images actually viewed; comment which images/IDs
  observed: 'What in the architecture was seen, including branch match',
  estimated: 'What is inferred, compressed, out of date or not known',
  width: 7.4, depth: 8.5, // full building width x depth, typically 3–12 m wide, 3–15 m deep
  entry: -0.5, // x at threshold; provide at least 1.15 m clear walking width
  eye: [0,5.8,0.12], // local x,z, pitch radians (+ looks up). May be inside, normal eye height 1.65 m
  aim: [0,0], // horizontal local x,z to look at
  solids: [[0,-8.4,3.7,0.1]], // walking collision [centreX,centreZ,HALFwidth,HALFdepth] include walls and furniture but keep approach clear
};
export function draw(b, sign) {
  b.box('brick:#913922',0,0,-8.4,7.4,3.5,0.2); // rear wall example
  sign(0,2.2,-8.28,1.9,0.4,'نام','','transparent','#f9e9cc',0);
}
```

Coordinates: local X right when facing venue, Y up, Z outward. **Street facade at Z=0, interior toward negative Z, rear at Z=-depth, x from -width/2 to +width/2**. Keep solid architecture inside the footprint. A projecting canopy or sign may reach z=+1.2 above y=2.3. Room floor top at y=0. Include floor slab, ceiling and rear/side walls as appropriate. Model at a level datum; terrain, street alignment, placement, searchable names and rendering are handled by parent. Avoid z-fighting. No isolated wall drawings; model in depth!

`b` extends `Plaza` (`web/plaza.js`, `web/scenery.js`). Use ONLY `b.box(key,x,yBottom,z,width,height,depth)` with bottom face included, `b.floor(key,x,z,width,depth,y)`, `b.quad(key,A,B,C,D)` four XYZ arrays, `b.rod(key,A,B,radius,endRadius=radius,n=7)`, `b.disc(key,x,z,yBottom,radiusX,radiusZ,height,n=16)`, `b.lathe(key,x,z,yBottom,[[radius,y],...],n=16,zRatio=1)`, `b.ball(key,x,yCenter,z,rx,ry=rx,rz=rx,n=10)`. `sign(x,yCENTER,z,width,height,fa,en,background,ink,yawRadians=0)` faces +Z, π/2 faces +X. Use `''` to omit a line, CSS `transparent` for floating text, max 6 signs. Don't call `b.finish` or `b.solid`.

Material keys are **'#rrggbb'** solid colors or **'material:#rrggbb'** where material is one of `plaster`, `concrete`, `brick`, `stone`, `wood`, `metal`, `fabric`, `tile`, `glass` (transparent), `glow` (illuminated). Brick and tile use scaled joint patterns; specify the primary color, textures add detail. All surfaces are double sided, textured and batched centrally.

Validate `node --check web/venues/ID.js` and your dimensions, geometry and camera. Reply **one short line**: ID, number of architectural photos inspected, model subject or gap.
