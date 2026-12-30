# Tehran mall sections

The user wants ten independent specialists per famous mall, one section per specialist. Your assignment is a single code **M001 … M200**. Run `node --input-type=module -e "import {centers} from './web/mall-sections/catalog.js';const c=centers.find(m=>m.sections.some(s=>s.code==='M001')); console.log(c)"` using YOUR code. Own ONLY `web/mall-sections/M001.js` (replace code) and your scratch folder `target/mallwork/M001/`. No other files, git, servers or agents.

Work from photos of this exact Tehran branch. Check shared `target/mallrefs/<mall id>/sheet.jpg` and `refs.txt` when present. Use `read` on the contact sheet and appropriate individual images. Look up official galleries, reports or architectural photography when necessary; no need to re-download shared photos. Respect rate limits. Credit original URLs and image IDs. No redistribution of source images or runtime network. Don't infer a tenant or feature from the brief alone. If this particular detail is invisible in all available photos, instead zoom in on an identifiable, relevant part of this mall, differentiate it from your nine neighbours' assignments and state the limit. If absolutely no photo can be verified, document the research and use `photos:[]` without a draw function. No fictitious model.

Produce **a detailed, independent 3D study** of your physical section, fitted to its own frame for the interactive viewer. Include sufficient context for a great arrival shot, with material, construction, fittings, shop lettering, illumination and shadows at true scale. Center the *subject* around x=z=0, y=0 is the floor. Local +Z toward the viewer, +X viewer's right. Set camera and target as local XYZ triples (eye-height near 1.65 for interiors, farther out for whole buildings). Vertical FOV 55°. No collision metadata needed in this viewer. Pure ES module, no imports, DOM, or side effects. Typical 60–180 lines, aim for 5–22k triangles. Use patch. API:

```js
export const section = {
  title: 'Specific English subject', fa: 'عنوان فارسی', photos: ['https://...'],
  observed: 'Specific visible architectural details', estimated: 'What is inferred or compressed',
  camera: [0,1.65,7], target: [0,2,0]
};
export function draw(b,sign) { /* detailed original geometry */ }
```

Use the geometry and PBR key API at the end of [replica.md](replica.md), **only the last two paragraphs**; ignore its other instructions. No external dependencies. Never put a sign in a language absent from the reference. Verify syntax `node --check web/mall-sections/M001.js`. Reply in one short line with code and section or gap.
