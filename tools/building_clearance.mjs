// Export the same public approaches and hand-built sites used by the game.
// Each record is [clearance in metres, points]; zero denotes a filled ring.
import { cells } from '../web/cells/central.js';
import { reviewed } from '../web/grid.js';
import { coreSites } from '../web/enghelab-plan.js';
import { sites, siteView, world } from '../web/sites.js';
import { portals, campusCameras } from '../web/campus-plan.js';
import { survey } from '../web/campus-survey.js';
import { avenue, shops, passage, square } from '../web/tajrish-plan.js';
import { saadatPlaces, saadatView } from '../web/saadat-plan.js';
import { tarashtPlaces, tarashtView } from '../web/tarasht-plan.js';
import { velenjakPlaces, velenjakView } from '../web/velenjak-plan.js';
import { tours } from '../web/district.js';

const areas = [];
const point = (p, r = 3) => areas.push([r, [p.slice(0, 2)]]);
for (const s of sites) {
  const [a, b] = s.id === 'iran' ? [-78, 210] : [-s.d, s.d];
  const w = s.w + 2;
  areas.push([0, [[-w, a - 2], [w, a - 2], [w, b + 2], [-w, b + 2]].map(p => world(s, ...p))]);
  const { p } = siteView([s.x, s.z]);
  areas.push([4, [s.id === 'iran' ? world(s, 161, b) : world(s, 0, b), p]]);
}
for (const { outline } of Object.values(survey)) areas.push([0, outline]);
for (const { x, z } of Object.values(portals)) point([x, z], 22);
for (const p of Object.values(campusCameras)) point(p);
for (const { walk, sites, view } of cells) {
  areas.push([2, walk]);
  for (const p of sites) point(p, 9);
  point(view);
}
for (const p of coreSites) point(p, 9);
for (const { view, sites } of reviewed.values()) {
  point(view);
  for (const p of sites || []) point(p);
}
for (const { p } of tours) point(p, 6);
for (const p of saadatPlaces) point(saadatView(p.slice(2)).p);
for (const p of tarashtPlaces) point(tarashtView(p.slice(2)).p);
for (const p of velenjakPlaces)
  if (p[5] !== 'Chamran · Drive') point(velenjakView(p.slice(2)).p);
areas.push([26, avenue], [10, shops], [9, passage]);
point(square, 58);
process.stdout.write(JSON.stringify(areas));
