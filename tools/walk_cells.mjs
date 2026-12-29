// Verify authored viewpoints and pedestrian routes in the actual game. Do not
// add a review to the ledger until its capture has been visually inspected.
import { createRequire } from 'node:module';
import { copyFile, mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import assert from 'node:assert/strict';
import { TOTAL, cellAt, cellId, centerOf, centerOut, ringOf, reviews } from '../web/grid.js';
import { stops } from '../web/cells/culture.js';

const { chromium } = createRequire(import.meta.url)('playwright');
const url = process.env.TEHRAN_URL || 'http://127.0.0.1:8080/';
const args = process.argv.slice(2);
const survey = args.includes('--survey');
const out = resolve(process.env.CAPTURE_DIR || (survey ? 'target/grid-survey' : 'target/cell-walks'));
await mkdir(out, { recursive: true });
const core = {
  'R128-C128': [[-57, -140.5], [-30, -141], [-11, -141.5]],
  'R128-C129': [[69, -143], [52, -143], [49, -132]],
  'R129-C129': [[72, 75], [30, 76], [23, 76], [26, 42]],
  'R129-C128': [[-128, 80], [-174, 81], [-174, 71], [-169, 32]],
};
// Publish only an explicitly accepted batch of authored, inspected views.
// Survey runs never modify the review ledger.
if (args.includes('--accept')) {
  assert.ok(!survey);
  const passes = JSON.parse(await readFile(resolve(out, 'passes.json')));
  const accepted = {};
  for (const k of centerOut()) {
    if (ringOf(k) === 1) continue;
    if (ringOf(k) > 4) break;
    const id = cellId(k);
    const data = passes[id];
    assert.ok(data?.notes && data.name && cellAt(...data.view) === k, `Missing pass for ${id}`);
    assert.ok(data.sites?.length && data.sites.every((p) => cellAt(...p) === k), `Check sites in ${id}`);
    await copyFile(resolve(out, `${id}.jpg`), resolve('docs/grid', `${id}.jpg`));
    accepted[id] = { ...data, stage: 'done' };
  }
  await writeFile('web/cells/checked.js',
    `// Accepted street views from tools/walk_cells.mjs. See docs/grid/README.md.\nexport const checked = ${JSON.stringify(accepted, null, 2)};\n`);
  process.exit(0);
}
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM,
  args: ['--enable-unsafe-swiftshader'],
});
const failures = [];
try {
  const viewport = survey ? { width: 448, height: 252 } : { width: 1104, height: 621 };
  const page = await browser.newPage({ viewport });
  page.on('pageerror', (error) => failures.push(error.message));
  const app = await page.request.get(new URL('app.js', url).href, { timeout: 60000 });
  assert.ok(app.ok(), 'Could not load the game');
  const body = (await app.text()) + `\nObject.defineProperty(window,'game',{get:()=>game});`;
  await page.route('**/app.js', (route) => route.fulfill({ contentType: 'text/javascript', body }));
  async function load() {
    await page.goto(new URL('/explore.html', url).href, { timeout: 60000 });
    await page.waitForFunction(() => window.game?.active && !game.loading, null, { timeout: 60000 });
    await page.evaluate(() => { game.active = false; });
  }
  await load();
  const plans = new Map(Object.entries(core).map(([id, walk]) => [id, { ...reviews[id], walk }]));
  if (!args.includes('--core')) {
    const entries = await page.evaluate(async () => (await import('/cells/central.js')).cells);
    for (const cell of entries) plans.set(cell.id, cell);
  }
  const filter = args.filter((arg) => arg.startsWith('R'));
  const atlas = JSON.parse(await readFile(new URL('../web/assets/cell-atlas.json', import.meta.url)));
  if (!args.includes('--core')) {
    for (const k of centerOut()) {
      if (ringOf(k) > 3) break;
      if (ringOf(k) !== 3) continue;
      const id = cellId(k), [name, theme] = stops[id];
      const [cx, cz] = centerOf(k), [a, b, angle, , , , sx, sz] = atlas[k];
      const x = cx + a / 10, z = cz + b / 10;
      const dx = Math.sin(angle / 1000), dz = -Math.cos(angle / 1000);
      // Move past the plane tree on the university path.
      const step = id === 'R126-C127' ? 10.5 : 7;
      const u = x + step * dx, v = z + step * dz;
      plans.set(id, {
        name, sites: [[sx, sz]],
        view: [u, v, Math.atan2(sx - u, v - sz), 0.055].map((n) => +n.toFixed(4)),
        walk: [[x, z], [x + 10.5 * dx, z + 10.5 * dz]],
        notes: `Added the ${theme}-themed culture walk board and local street plan at (${sx}, ${sz}). Checked its pedestrian approach.`,
      });
    }
  }
  if (!survey) for (const id of filter) assert.ok(plans.has(id), `No plan for ${id}`);
  const statusFile = resolve('web/assets/grid-walks.bin');
  const states = new Uint8Array(TOTAL);
  if (survey) {
    try {
      states.set(await readFile(statusFile));
    } catch (e) {
      if (e.code !== 'ENOENT') throw e;
    }
  }
  const save = async () => {
    await writeFile(statusFile + '.tmp', states);
    await rename(statusFile + '.tmp', statusFile);
    await writeFile(resolve(out, 'failures.json'), JSON.stringify(failures, null, 2));
  };
  const limit = Number(process.env.THROUGH_RING || 128);
  const visited = filter.length && !survey
    ? JSON.parse(await readFile(resolve(out, 'passes.json'), 'utf8').catch(() => '{}'))
    : {};
  let scanned = 0, ring = 0;
  for (const key of centerOut()) {
    const id = cellId(key);
    if (ringOf(key) > limit) break;
    if (filter.length && !filter.includes(id)) continue;
    let plan = plans.get(id);
    if (survey) {
      if (states[key] === 1 && !filter.length && !args.includes('--restart')) continue;
      if (ring !== ringOf(key)) {
        if (ring) await save();
        ring = ringOf(key);
        console.log(`Ring ${ring} · ${scanned} visited this run`);
        await mkdir(resolve(out, String(ring)), { recursive: true });
      }
      if (++scanned % 256 === 0) await load();
      if (!plan) {
        const [cx, cz] = centerOf(key), [a, b, angle, kind, , , sx, sz] = atlas[key];
        if (kind < 0) {
          states[key] = 3; // no dry path: do not certify a walk across water
          continue;
        }
        const x = cx + a / 10, z = cz + b / 10, heading = angle / 1000;
        plan = {
          view: [x, z, sx == null ? heading : Math.atan2(sx - x, z - sz), sx == null ? 0 : 0.07],
          walk: [[x, z], [x + 10.5 * Math.sin(heading), z - 10.5 * Math.cos(heading)]],
        };
      }
    } else if (!plan) continue;
    try {
      assert.equal(cellAt(...plan.view), key, 'View outside cell');
      const { photo, distance } = await page.evaluate(async ({ view, walk, quality }) => {
        const g = game;
        const jump = async ([x, z, heading = 0, pitch = 0]) => {
          if (!(await g.jump([x, z], { heading, pitch, grid: true }))) throw Error('Streaming failed');
          g.active = false;
          if (g.drive || g.streets.blocked(g.x, g.z) || Math.hypot(g.x - x, g.z - z) > 0.3)
            throw Error(`Obstructed arrival at ${x}, ${z} (landed at ${g.x}, ${g.z})`);
        };
        await jump(view);
        if (view[0] !== walk[0][0] || view[1] !== walk[0][1]) {
          g.draw();
          await document.fonts.ready;
          await new Promise(requestAnimationFrame);
        }
        g.draw();
        const photo = g.renderer.domElement.toDataURL('image/jpeg', quality).split(',')[1];
        if (view[0] !== walk[0][0] || view[1] !== walk[0][1]) await jump(walk[0]);
        let distance = 0;
        for (const [x, z] of walk.slice(1)) {
          const length = Math.hypot(x - g.x, z - g.z);
          g.heading = Math.atan2(x - g.x, g.z - z);
          g.keys.add('w');
          g.keys.add('shift');
          for (let d = 0; d < length; d += 0.14) {
            g.simulate(Math.min(0.14, length - d) / 7);
            while (g.loading) await new Promise(requestAnimationFrame);
          }
          g.keys.clear();
          if (g.metro.inside || Math.hypot(x - g.x, z - g.z) > 0.35)
            throw Error(`Blocked at ${g.x.toFixed(2)}, ${g.z.toFixed(2)} toward ${x}, ${z}`);
          distance += length;
        }
        return { photo, distance };
      }, { ...plan, quality: survey ? 0.73 : 0.89 });
      assert.ok(distance >= 10, 'Walk less than 10 m');
      assert.ok(photo.length > (survey ? 4500 : 10000), 'Empty canvas');
      await writeFile(resolve(out, survey ? String(ring) : '.', `${id}.jpg`), Buffer.from(photo, 'base64'));
      if (survey) {
        states[key] = 1;
        if (scanned % 32 === 0) await save();
        continue;
      }
      const { name, view, notes, sites } = plan;
      visited[id] = { name, view, notes, sites };
      console.log(`${id} ${name}: walked ${distance.toFixed(1)} m`);
    } catch (e) {
      if (survey) states[key] = 2;
      failures.push(`${id}: ${e.message}`);
      if (survey && /Streaming failed|browser has been closed|context was destroyed/i.test(e.message)) {
        await save();
        throw e;
      }
    }
  }
  if (survey) {
    await save();
    console.log(`Walked: ${states.filter((s) => s === 1).length}. See ${out}/failures.json.`);
  } else {
    await writeFile(resolve(out, 'passes.json'), JSON.stringify(visited, null, 2));
    assert.deepEqual(failures, []);
  }
} finally {
  await browser.close();
}
