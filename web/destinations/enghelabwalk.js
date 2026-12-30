import * as T from '../vendor/three.module.min.js';
import { mats } from '../scenery.js';
import { Plaza } from '../plaza.js';
import { groundGroup } from '../terrain.js';
import { pedestrians } from '../pedestrians.js';
import { shopSigns } from '../cells/frontages.js';
import { sections } from '../enghelabwalk/route.js';
import { shops, windows, furniture } from '../enghelabwalk/layout.js';
import { shop } from '../enghelabwalk/fronts.js';
import { walks, pavement, streetItem, landmarks, landmark } from '../enghelabwalk/street.js';
import { detail as s01 } from '../enghelabwalk/s01.js';
import { detail as s02 } from '../enghelabwalk/s02.js';
import { detail as s03 } from '../enghelabwalk/s03.js';
import { detail as s04 } from '../enghelabwalk/s04.js';
import { detail as s05 } from '../enghelabwalk/s05.js';
import { detail as s06 } from '../enghelabwalk/s06.js';
import { detail as s07 } from '../enghelabwalk/s07.js';
import { detail as s08 } from '../enghelabwalk/s08.js';
import { detail as s09 } from '../enghelabwalk/s09.js';
import { detail as s10 } from '../enghelabwalk/s10.js';
import { detail as s11 } from '../enghelabwalk/s11.js';

// Keep the eleven measured walks, but stream shop windows in shorter pieces.
// Assign an object once by its anchor, including ones across a section seam.
function partition() {
  const cells = [];
  for (const [i, section] of sections.entries()) {
    const n = Math.ceil((section.end - section.start) / 125);
    for (let j = 0; j < n; j++) {
      const { a, b } = section;
      cells.push({
        name: `Enghelab · ${i + 1}.${j + 1}`, right: a[0] + (b[0] - a[0]) * (j + 1) / n,
        left: Infinity, east: -Infinity, north: Infinity, south: -Infinity, tasks: [],
      });
    }
  }
  const sectionDetails = sections.map((section, i) => ({
    ...section,
    x: (section.a[0] + section.b[0]) / 2,
    z: (section.a[1] + section.b[1]) / 2,
    w: section.b[0] - section.a[0],
    draw: [s01,s02,s03,s04,s05,s06,s07,s08,s09,s10,s11][i],
  }));
  for (const [items, draw] of [[shops,shop], [windows,shop], [walks,pavement],
    [furniture,streetItem], [landmarks,landmark],
    [sectionDetails, (b,q) => q.draw(b,q)]]) {
    for (const q of items) {
      if (q.style === 'existing') continue;
      const cell = cells.find(c => q.x < c.right) ?? cells.at(-1);
      cell.tasks.push([q,draw]);
      const r = q.w / 2 + 3;
      cell.left = Math.min(cell.left,q.x-r);
      cell.east = Math.max(cell.east,q.x+r);
      cell.north = Math.min(cell.north,q.z-r);
      cell.south = Math.max(cell.south,q.z+r);
      if (q.room) cell.shell = true;
    }
  }
  return cells.filter(c => c.tasks.length);
}

// Merge the numerous plain palette colours into one diffuse mesh per cell.
// Keep textured masonry, panes and lamps on their shared scene materials.
function finish(b, root, paint) {
  const plain = { pos: [], idx: [], uv: [], tint: [] };
  for (const [key, part] of Object.entries(b.parts)) {
    const m = mats[key];
    if (!m?.isMeshLambertMaterial || m.map || m.transparent || m.emissive.getHex() || m.vertexColors) continue;
    const start = plain.pos.length / 3;
    for (const i of part.idx) plain.idx.push(start+i);
    for (const coord of part.pos) plain.pos.push(coord);
    for (const coord of part.uv) plain.uv.push(coord);
    for (let i=0;i<part.pos.length;i+=3) plain.tint.push(m.color.r,m.color.g,m.color.b);
    delete b.parts[key];
  }
  if (plain.idx.length) {
    // Batch.finish looks up its material by key. Swap just this local mesh.
    b.parts.ivory = plain;
    b.finish(root);
    root.children.at(-1).material = paint;
  } else b.finish(root);
  shopSigns(root,b.signs);
  groundGroup(root,0,0,[mats.walk,mats.tactile,mats.avenueKerb,mats.pavers,mats.shadow,mats.lampPool]);
}

export function build(game) {
  const cells = partition();
  const paint = new T.MeshLambertMaterial({ vertexColors:true, side:T.DoubleSide });
  let crowd, animate;
  return (x,z,timeMs) => {
    let active = false;
    for (const cell of cells) {
      const d = Math.max(cell.left-x,x-cell.east,cell.north-z,z-cell.south);
      const visible = d < (cell.shell ? 278 : game.software ? 102 : 155);
      if (cell.root) cell.root.visible = visible;
      if (!visible) {
        if (cell.root && d > 800) {
          game.scene.remove(cell.root);
          // shopSigns disposes its own atlas on geometry disposal.
          for (const m of cell.root.children) m.geometry.dispose();
          cell.root = null;
        }
        continue;
      }
      active = true;
      if (cell.root) continue;
      const root = new T.Group(), b = new Plaza({});
      root.name = cell.name;
      b.signs = [];
      for (const [q,draw] of cell.tasks) draw(b,q);
      finish(b,root,paint);
      game.scene.add(root);
      cell.root = root;
    }
    if (crowd) crowd.visible = active;
    if (!active) return false;
    if (!crowd) {
      crowd = new T.Group();
      crowd.name = 'Enghelab · pavement walkers';
      game.scene.add(crowd);
      pedestrians(crowd,[],walks.map(q => q.lane),[0,0]).then(update => {
        animate = update;
        game.dirty = true;
      });
    }
    return animate?.(x,z,timeMs) ?? false;
  };
}
