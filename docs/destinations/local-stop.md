# Local visitor stop

The user wants 65 additional agents covering more locations in OpenTehran. Each agent builds **one** distinct real visitor destination in Tehran. Choose a nearby comparable site if the assignment is already modeled, out of bounds or cannot be verified. No changes to existing files. Create just `web/visits/ID.js`, replacing ID with your assigned two digits. Deliver actual code with rich, original, realistic, recognizable procedural architecture or landscaping. Aim for 80–220 lines, evocative local details, lighting, bilingual signs, pedestrian scale and an excellent arrival view. A street-level visitor should immediately recognize the attraction. Put 1–3 source URLs/reference notes in comments, distinguish approximations. No agents, git, servers, browsers or external runtime dependencies. Shared registry, batching and tests handled centrally.

Use the following standalone ES module API, **no imports, no DOM, no other files**, so the metadata can be indexed in Node and geometry loaded only nearby:

```js
export const site = {
  name: 'Specific English name', fa: 'نام فارسی', kind: 'museum',
  x: 123, z: 456, // replace with real centre in OpenTehran metres!
  angle: 0, // radians. 0 front faces south; +pi/2 faces west. X east, Z south.
  arrival: [0, 27, 0.14], // local x, local z, pitch radians from a clear approach looking at local (0,0)
  caption: 'Short visitor detail', aliases: 'additional search spellings',
  lots: [[0,0,10,6]], // local [centreX,centreZ, HALFwidth, HALFdepth] replaces generic buildings by centroid
  solids: [[0,0,10,6]], // local [centreX,centreZ, HALFwidth, HALFdepth] walking + driving collision boxes
  // optional aim:[x,z] in local coordinates; optional level:true for buildings with a level datum.
};
export function draw(b, sign) {
  b.box('brick',0,-0.5,0,20,7,12); // bottom Y; place high-quality original model here
  sign(0,4,6.08,6,1.3,site.fa,site.name,'#133240','#ffe6ab',0);
}
```

Coordinates: x=(longitude−51.4)×90500; z=(35.7−latitude)×110950. Bounds ±30150,±23550. For angle A, world x=site.x+localX*cos(A)−localZ*sin(A); world z=site.z+localX*sin(A)+localZ*cos(A). Your approach looks along local −Z when centered at positive Z. Sign angle 0 faces local +Z, π/2 faces local +X. Use `web/places.js` kinds. Do not duplicate names, end a name with " Square", obstruct streets, or block the visitor. Verify coordinates using geographic references or local `http://127.0.0.1:8080/api/search?q=...` and `data/scene.pack`. Use target/visit-ID for scratch if needed.

`b` is the project's **Plaza** builder: see `web/plaza.js` and `Batch` in `web/scenery.js` (box Y=bottom, disc `(key,x,z,y,rx,rz,h,n)`, rod endpoint arrays XYZ, tree(x,z,h,'plane'|'cypress'|'cedar'|'hedge',base)). Use `sign(x,y,z,width,height,fa,en,bg,fg,angle=0)` for up to 3 legible signs. Do not call b.finish or add custom materials. Models follow terrain per vertex unless `level:true` then every vertex is relative to the centre, so sink the bottom of buildings 2-4m and avoid thin detached paving below them. Stick to existing keys: ivory, slate, bronze, brick, stoneRose, enamelBlue, teal, jade, azure, white, trainBlue, cobalt, steel, red, orange, lemon, leaf, plum, earth, cherry, umber, clear (transparent), fluorescent, goldLight, porcelain, iron, metal, light, poolTile, spray, patina, cast, carved, rose, honey, pavers, lampPool, glass. Keep within ~12k triangles if possible; no unnecessary small geometry far from arrival. Use only constants, pure functions, `Math`. Validate syntax, arrival and bounds. Reply concisely with ID, name and key detail.
