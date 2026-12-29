import { Group } from '../vendor/three.module.min.js';
import { Batch, mats } from '../scenery.js';
import { groundGroup } from '../terrain.js';
import { cellAt, parseCell, SIZE } from '../grid.js';
import * as northwest from './northwest.js';
import * as northeast from './northeast.js';
import * as east from './east.js';
import * as southeast from './southeast.js';
import * as southwest from './southwest.js';
import * as west from './west.js';
import * as north4a from './north4a.js';
import * as north4b from './north4b.js';
import * as north4c from './north4c.js';
import * as east4a from './east4a.js';
import * as east4b from './east4b.js';
import * as south4a from './south4a.js';
import * as south4b from './south4b.js';
import * as south4c from './south4c.js';
import * as west4a from './west4a.js';
import * as west4b from './west4b.js';

const parts = [
  northwest, northeast, east, southeast, southwest, west,
  north4a, north4b, north4c, east4a, east4b, south4a, south4b, south4c, west4a, west4b,
];
export const cells = parts.flatMap((part) => part.cells);

// A frontage can overhang the next cell. Check the owning section and the
// adjoining ones, rather than testing every shop and bollard on every step.
const nearby = new Map();
for (const part of parts) {
  for (const { id } of part.cells) {
    const key = parseCell(id);
    for (let i = -1; i <= 1; i++) {
      for (let j = -1; j <= 1; j++) {
        const k = key + i * SIZE + j;
        if (!nearby.has(k)) nearby.set(k, new Set());
        nearby.get(k).add(part);
      }
    }
  }
}

export function centralStreets(game) {
  const roots = new Map();
  game.streets.centralBlocked = (x, z, drive) => {
    const candidates = nearby.get(cellAt(x, z));
    if (candidates) for (const part of candidates) if (part.blocked?.(x, z, drive)) return true;
    return false;
  };
  let lastX = Infinity, lastZ = Infinity;
  return (x, z) => {
    if (Math.hypot(lastX - x, lastZ - z) < 16) return;
    lastX = x;
    lastZ = z;
    for (const part of parts) {
      const near = part.cells.some(({ view }) => Math.hypot(view[0] - x, view[1] - z) < 410);
      let root = roots.get(part);
      if (root) root.visible = near;
      if (!near || root) continue;
      root = new Group();
      root.name = part.cells.map((p) => p.id).join(' · ');
      const b = new Batch();
      part.build(root, b);
      b.finish(root);
      groundGroup(root, 0, 0, [
        mats.walk, mats.street, mats.roadway, mats.sidewalk, mats.tactile,
        mats.wear, mats.shadow, mats.lines, mats.lampPool,
      ]);
      game.scene.add(root);
      roots.set(part, root);
    }
  };
}
