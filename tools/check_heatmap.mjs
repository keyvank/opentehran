// Run with the local server and Playwright's Chromium: node tools/check_heatmap.mjs
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import { TOTAL, WIDTH, cellAt, cellId, centerOf, nextCell, parseCell, reviewed } from '../web/grid.js';

const { chromium } = createRequire(import.meta.url)('playwright');
const number = (s) => Number(s.replaceAll(',', ''));
const format = (n) => n.toLocaleString('en-US');

async function density(page) {
  const summary = await page.textContent('#gridTotals');
  const match = /^([\d,]+) places? in ([\d,]+) cells?$/.exec(summary);
  assert.ok(match, summary);
  const [places, cells] = match.slice(1).map(number);
  assert.ok(places >= cells && cells > 0, summary);

  // Legend bands must cover each integer from zero through the peak exactly once.
  let max = -1;
  for (const label of await page.locator('#gridKey.density:visible span').allTextContents()) {
    const [low, high = low] = label.split('–').map(number);
    assert.equal(low, max + 1, `Gap or overlap at ${label}`);
    assert.ok(high >= low, label);
    max = high;
  }
  assert.ok(max > 0 && max <= places, `Invalid legend maximum ${max}`);
  return { places, cells, max };
}

async function selection(page, id) {
  assert.equal(await page.textContent('#gridSelection'), id);
  assert.equal(await page.inputValue('#gridId'), id);
  const counts = await page.textContent('#gridCounts');
  const match = /^([\d,]+) built-in · ([\d,]+) published$/.exec(counts);
  assert.ok(match, counts);
  const [built, published] = match.slice(1).map(number);
  const mode = await page.inputValue('#workMode');
  const value = { all: built + published, built, published }[mode];
  if (mode !== 'progress') {
    const status = `${format(value)} ${value === 1 ? 'place' : 'places'}`;
    assert.equal(await page.textContent('#gridStatus'), status);
  }
  return value;
}

// Use the rendered 2D map's transform, not fixed pixels or a copy of the layout math.
async function mapPoint(page, position) {
  return page.locator('#city').evaluate(async (canvas, [x, y]) => {
    await new Promise(requestAnimationFrame);
    const p = canvas.getContext('2d').getTransform().transformPoint({ x, y });
    if (!document.elementFromPoint(p.x, p.y)?.closest('#map'))
      throw Error(`Map point ${x},${y} off-screen or covered at ${p.x},${p.y}`);
    return [p.x, p.y];
  }, position);
}

const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM,
  args: ['--disable-webgl'],
});
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 820 } });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.clock.install();
  const [response] = await Promise.all([
    page.waitForResponse('**/api/world'),
    page.goto(new URL('/explore.html', process.env.TEHRAN_URL || 'http://127.0.0.1:8080/').href),
  ]);
  const world = await response.json();
  await page.locator('#splash').waitFor({ state: 'hidden', timeout: 60000 });
  assert.equal(await page.textContent('#gridVisit'), 'Set waypoint');
  const measure = page.getByLabel('Heatmap measure');
  const input = page.getByLabel('Grid ID');

  await page.keyboard.press('h');
  await page.locator('#workList button').first().waitFor();
  assert.equal(await page.textContent('#workTitle'), 'District work map');
  assert.equal(await page.getAttribute('#districtLayer', 'aria-pressed'), 'true');
  assert.ok(await page.isHidden('#gridPane'));
  await page.keyboard.press('Shift+h');
  await page.locator('#gridPane').waitFor();
  assert.equal(await page.getAttribute('#gridLayer', 'aria-pressed'), 'true');
  assert.equal(await measure.inputValue(), 'all');
  const top = await page.textContent('#gridSelection');
  const initial = await density(page);
  assert.equal(await selection(page, top), initial.max);
  await mapPoint(page, centerOf(parseCell(top)));

  await measure.selectOption('built');
  const built = await density(page);
  await selection(page, top);
  await measure.selectOption('published');
  const results = world.tasks.map((t) => t.result).filter(Boolean);
  assert.equal(initial.places, built.places + results.length);
  if (!results.length) {
    assert.equal(await page.textContent('#gridTotals'), 'No published places yet');
    assert.ok(await page.isHidden('#gridKey'));
    assert.ok(await page.isHidden('#gridPeak'));
    assert.equal(await selection(page, top), 0);

    // Simulate a publication on the next board refresh, only in this page.
    await input.fill('R12');
    const at = centerOf(parseCell(top)).map(Math.round);
    const result = ['Test entrance', '', ...at, 'landmark'];
    world.tasks.push({ status: 'published', at, result });
    results.push(result);
    await page.route('**/api/world', (route) => route.fulfill({ json: world }));
    await page.clock.fastForward(15000);
    await page.locator('#gridPeak').waitFor();
    assert.equal(await input.inputValue(), 'R12', 'Refresh overwrote the pending lookup');
  }
  const published = await density(page);
  const cells = results.map((p) => cellAt(p[2], p[3]));
  assert.equal(published.places, results.length);
  assert.equal(published.cells, new Set(cells).size);
  await page.click('#gridPeak');
  const peak = await input.inputValue();
  assert.equal(await selection(page, peak), published.max);
  assert.equal(cells.filter((k) => cellId(k) === peak).length, published.max);
  await measure.selectOption('all');
  const combined = await density(page);
  assert.equal(combined.places, built.places + published.places);
  assert.equal(combined.cells, initial.cells);

  await measure.selectOption('footprints');
  const coverage = await page.textContent('#gridTotals');
  const totals = /^([\d,]+) footprints in ([\d,]+) cells$/.exec(coverage);
  assert.ok(totals && number(totals[1]) > 400000 && number(totals[2]) > 10000, coverage);
  await page.click('#gridPeak');
  const sources = /^(\d+) satellite-derived · (\d+) OpenStreetMap$/.exec(await page.textContent('#gridCounts'));
  assert.ok(sources && +sources[1] + +sources[2] > 0);
  assert.equal(await page.textContent('#gridStatus'), `${+sources[1] + +sources[2]} footprints`);

  await measure.selectOption('progress');
  const done = [...reviewed.values()].filter((r) => r.stage === 'done').length;
  assert.equal(await page.textContent('#gridTotals'), `${format(done)} / ${format(TOTAL)} reviewed`);
  const counts = await page.locator('#gridKey b').allTextContents();
  assert.equal(counts.map(number).reduce((a, b) => a + b, 0), TOTAL);
  if (nextCell() >= 0) {
    await page.click('#gridNext');
    await selection(page, cellId(nextCell()));
  } else assert.ok(await page.isDisabled('#gridNext'));

  await page.click('#districtLayer');
  assert.ok(await page.isVisible('#workList'));
  assert.equal(await measure.inputValue(), 'all');
  await page.click('#gridLayer');
  assert.ok(await page.isVisible('#gridPane'));
  await page.keyboard.press('Escape');
  assert.ok(await page.isHidden('#workPane'));
  assert.equal(await page.getAttribute('#work', 'aria-pressed'), 'false');
  await page.keyboard.press('Shift+h');
  const before = await page.textContent('#gridSelection');
  await input.fill('R257-C001');
  await page.click('#gridForm button');
  assert.ok(await input.evaluate((el) => !el.validity.valid));
  assert.equal(await page.textContent('#gridSelection'), before);
  await input.fill('r128,c128');
  await input.press('Enter');
  await selection(page, 'R128-C128');
  await page.mouse.click(...(await mapPoint(page, centerOf(parseCell('R128-C129')))));
  await selection(page, 'R128-C129');

  // Both corners must be clickable above the sheet, then focus clear of it.
  await page.setViewportSize({ width: 390, height: 844 });
  for (const k of [0, TOTAL - 1]) {
    await page.click('#gridCity');
    const center = centerOf(k);
    await page.mouse.click(...(await mapPoint(page, center)));
    await selection(page, cellId(k));
    const [x] = await mapPoint(page, center);
    assert.ok(Math.abs(x - page.viewportSize().width / 2) < 2, `Failed to focus ${cellId(k)}`);
    const outside = [center[0] + (k === 0 ? -WIDTH : WIDTH), center[1]];
    await page.mouse.click(...(await mapPoint(page, outside)));
    await selection(page, cellId(k));
  }
  await page.click('#gridCenter');
  const target = cellId(cellAt(0, 0));
  await selection(page, target);
  const [request] = await Promise.all([page.waitForRequest('**/api/route'), page.click('#gridVisit')]);
  assert.equal(cellId(cellAt(...request.postDataJSON().to)), target);
  assert.ok(await page.isHidden('#workPane'));
  assert.ok(await page.isVisible('#card'));
  assert.equal(await page.textContent('#title'), target);
  assert.deepEqual(errors, []);
  console.log('PASS 2D heatmap: district/grid, measures, lookup, selection, mobile edges and waypoint');
} finally {
  await browser.close();
}
