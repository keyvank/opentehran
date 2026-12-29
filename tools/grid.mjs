// Generate the human-readable ledger from the same IDs and progress as the map.
import assert from 'node:assert/strict';
import { readFile, writeFile, access } from 'node:fs/promises';
import {
  SIZE,
  TOTAL,
  WIDTH,
  HEIGHT,
  WEST,
  NORTH,
  cellId,
  parseCell,
  cellAt,
  centerOf,
  ringOf,
  centerOut,
  reviews,
  nextCell,
} from '../web/grid.js';

const file = new URL('../GRID.md', import.meta.url);
const order = [...centerOut()];
assert.equal(order.length, TOTAL);
assert.equal(new Set(order).size, TOTAL);
assert.deepEqual(order.slice(0, 4).map(cellId), ['R128-C128', 'R128-C129', 'R129-C129', 'R129-C128']);
assert.equal(cellAt(WEST, NORTH), 0);
assert.equal(cellAt(-WEST, -NORTH), TOTAL - 1);
assert.equal(cellAt(0, 0), parseCell('R129-C129'));
assert.equal(cellAt(WEST - 1, 0), -1);
assert.equal(parseCell('R257-C001'), -1);
assert.equal(parseCell('R000-C001'), -1);
const counts = { active: 0, done: 0 };
for (const [id, r] of Object.entries(reviews)) {
  assert.ok(['active', 'done'].includes(r.stage), id);
  assert.equal(cellId(cellAt(...r.view)), id);
  counts[r.stage]++;
  if (r.stage === 'done') {
    assert.ok(r.notes, `Describe completed work in ${id}`);
    await access(new URL(`../docs/grid/${id}.jpg`, import.meta.url));
  }
}
const next = nextCell();
const lines = [
  '# OpenTehran · 256 × 256 reconstruction grid',
  '',
  `**${counts.done} reviewed · ${counts.active} in progress · ${(TOTAL - counts.done - counts.active).toLocaleString('en-US')} queued · 65,536 cells**`,
  '',
  next < 0 ? 'All cells reviewed.' : `Next open cell: **${cellId(next)}** · Ring ${ringOf(next)}.`,
  '',
  'Press **Shift+H** in the world, or **Map → Layers → Grid heatmap**. Select **Grid progress** for the review status. Find an ID, click a cell, or use **Next open**. Choose **Visit in 3D** to inspect the street.',
  '',
  '[Heatmap](docs/grid/heatmap.jpg) · [Full grid](docs/grid/overview.jpg) · [Mobile](docs/grid/mobile.jpg) · [Street reviews, sources and walking checks](docs/grid/README.md)',
  '',
  '## Coordinates and review rules',
  '',
  `- Rows run north to south and columns west to east, both numbered 001–${SIZE}. IDs are fixed to the map, independent of zoom, district and player position.`,
  `- Map bounds: X ${WEST}…${-WEST} m, Z ${NORTH}…${-NORTH} m. Each cell covers ${WIDTH} × ${HEIGHT} m. The origin (51.4° E, 35.7° N) is the common corner of the first four cells.`,
  '- Work starts at the northwest corner of each ring and proceeds clockwise. Ring 1 has four cells, ring 2 adds twelve, and ring 128 reaches the map edges.',
  '- A check means a first street-level pass: inspect mapped roads and lots, add local landmarks and street detail, check pedestrian access and save a browser view. Building interiors and unverified dimensions can still need refinement.',
  '- Empty checks are queued unless marked **In progress**. The map also highlights existing built-in or published places in unreviewed cells. A single place never checks off the whole cell.',
  '- Update `reviews` in [web/grid.js](web/grid.js), then run `node tools/grid.mjs`. `node tools/grid.mjs --check` verifies every ID, centre, ring and review capture against this generated file.',
  '',
  '## Centre-out checklist',
];
let ring = 0;
for (const k of order) {
  const id = cellId(k),
    r = reviews[id];
  assert.equal(parseCell(id), k);
  assert.equal(cellAt(...centerOf(k)), k);
  if (ring !== ringOf(k)) {
    assert.equal(ringOf(k), ring + 1);
    ring++;
    lines.push('', `### Ring ${ring} · ${8 * ring - 4} cells`, '');
  }
  const note = !r
    ? ''
    : r.stage === 'done'
      ? ` · [${r.name}](docs/grid/${id}.jpg) — ${r.notes}`
      : ` · **In progress** · ${r.name}`;
  lines.push(`- [${r?.stage === 'done' ? 'x' : ' '}] ${id}${note}`);
}
const text = lines.join('\n') + '\n';
if (process.argv.includes('--check')) {
  assert.ok((await readFile(file, 'utf8')) === text, 'GRID.md is stale. Run node tools/grid.mjs');
} else await writeFile(file, text);
console.log(`GRID.md: ${order.length} unique cells, ${ring} rings, ${counts.done} reviewed.`);
