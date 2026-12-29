// Verify the first review loop with the live work panel and movement controller.
// Pass an output directory to refresh the grid heatmap screenshots.
import { createRequire } from 'node:module';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { cellAt, cellId, nextCell, reviewed } from '../web/grid.js';

const { chromium } = createRequire(import.meta.url)('playwright');
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM,
  args: ['--enable-unsafe-swiftshader'],
});
const out = process.argv[2];
try {
  const page = await browser.newPage({ viewport: { width: 1290, height: 820 } });
  const url = process.env.TEHRAN_URL || 'http://127.0.0.1:8080/';
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  const app = await page.request.get(new URL('app.js', url).href, { timeout: 60000 });
  assert.ok(app.ok());
  const body = (await app.text()) + `\nObject.defineProperty(window,'game',{get:()=>game});`;
  await page.route('**/app.js', (route) => route.fulfill({ contentType: 'text/javascript', body }));
  await page.goto(new URL('/explore.html', url).href);
  const loaded = () => page.waitForSelector('#splash', { state: 'hidden', timeout: 60000 });
  const frame = () =>
    page.evaluate(
      () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r()))),
    );
  const capture = async (name) => {
    if (!out) return;
    await frame();
    await page.screenshot({ path: join(out, name + '.jpg'), quality: 94 });
  };
  if (out) await mkdir(out, { recursive: true });
  await loaded();
  await page.keyboard.press('Shift+h');
  await page.locator('#gridPane').waitFor();
  await loaded();
  await page.waitForLoadState('networkidle');
  const search = async (id) => {
    await page.fill('#gridId', id);
    await page.press('#gridId', 'Enter');
    await frame();
    assert.equal(await page.textContent('#gridSelection'), id);
  };
  await page.selectOption('#workMode', 'progress');
  await page.click('#gridNext');
  assert.equal(await page.textContent('#gridSelection'), cellId(nextCell()));
  const done = [...reviewed.values()].filter((r) => r.stage === 'done').length;
  assert.equal(
    await page.textContent('#gridTotals'),
    `${done.toLocaleString('en-US')} / 65,536 reviewed`,
  );
  await search('R001-C001');
  await search('R256-C256');
  await search('R128-C128');
  await capture('heatmap');
  await page.click('#gridCity');
  await capture('overview');
  await page.setViewportSize({ width: 390, height: 844 });
  await search('R128-C128');
  await capture('mobile');
  await page.setViewportSize({ width: 1290, height: 820 });
  await page.click('#districtLayer');
  assert.equal(await page.locator('#workList button').count(), 22);
  await page.click('#gridLayer');
  await page.selectOption('#workMode', 'built');
  await search('R128-C128');
  assert.match(await page.textContent('#gridCounts'), /^2 built-in/);
  await page.click('#gridVisit');
  await page.waitForFunction(() => game.active && !game.loading && game.inEnghelab);
  const walk = await page.evaluate(async () => {
    const g = game;
    g.active = false;
    const start = [g.x, g.z];
    const { coreSites } = await import('/enghelab-plan.js');
    const { reviews } = await import('/grid.js');
    for (const [id, { view }] of Object.entries(reviews)) {
      if (!/^R12[89]-C12[89]$/.test(id)) continue;
      if (g.streets.blocked(...view.slice(0, 2))) throw Error('Blocked viewpoint: ' + id);
    }
    for (const [x, z] of coreSites.slice(2)) {
      if (!g.streets.blocked(x, z)) throw Error(`Missing pump or shelter collision at ${x},${z}`);
    }
    const pts = [start];
    // Cross at Vesal, pass Aboreyhan and turn west down Nazari, then
    // walk back along Daneshgah to the Enghelab bookshops.
    for (const [x, z] of [
      [18, -117],
      [18, -133],
      [49, -134],
      [67, -124],
      [45, -108],
      [27, 31],
      [21, 76],
      [-132, 80],
      [-175, 81],
      [-169, 32],
      [-153, -112],
      [-30, -111],
    ]) {
      g.heading = Math.atan2(x - g.x, g.z - z);
      const n = Math.round(Math.hypot(x - g.x, z - g.z) / 0.14);
      g.keys.add('w');
      g.keys.add('shift');
      for (let j = 0; j < n; j++) {
        g.simulate(0.02);
        while (g.loading) await new Promise((r) => requestAnimationFrame(r));
      }
      g.keys.clear();
      if (Math.hypot(g.x - x, g.z - z) > 0.34)
        throw Error(`Blocked walking toward ${x},${z} at ${g.x},${g.z}`);
      pts.push([g.x, g.z]);
    }
    return pts;
  });
  const cells = new Set(walk.map((p) => cellId(cellAt(...p))));
  assert.deepEqual([...cells], ['R128-C128', 'R128-C129', 'R129-C129', 'R129-C128']);
  assert.deepEqual(errors, []);
  console.log('PASS grid search, filters, district switch, 3D arrival and walking loop:', ...cells);
} finally {
  await browser.close();
}
