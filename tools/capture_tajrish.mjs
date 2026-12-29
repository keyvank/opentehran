// Match camera positions and animation phase across the visual checklist.
// CHROMIUM=/path/to/chrome node tools/capture_tajrish.mjs output-folder [view ...]
import { createRequire } from 'node:module';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import assert from 'node:assert/strict';
const { chromium } = createRequire(import.meta.url)('playwright');
const [out, ...only] = process.argv.slice(2);
assert.ok(out, 'Specify a destination for the captures');
await mkdir(out, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM,
  args: ['--enable-unsafe-swiftshader'],
});
try {
  const page = await browser.newPage({ viewport: { width: 960, height: 600 } });
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('response', (r) => {
    if (!r.ok()) errors.push(r.url());
  });
  await page.route('**/app.js', async (route) => {
    const response = await route.fetch();
    await route.fulfill({
      response,
      body: (await response.text()) + `\nObject.defineProperty(window,'game',{get:()=>game});`,
    });
  });
  await page.goto(new URL('/explore.html', process.env.TEHRAN_URL || 'http://127.0.0.1:8080/').href);
  await page.waitForSelector('#splash', { state: 'hidden', timeout: 45000 });
  await page.evaluate(async () => {
    await game.jump([2682, -11719]);
    game.draw();
    game.active = false;
  });
  await page.waitForLoadState('networkidle');
  await page.waitForFunction(async () => {
    const { mats } = await import('/scenery.js');
    return Object.entries(mats)
      .filter(([key]) => key.startsWith('taj'))
      .every(([, mat]) =>
        [mat.map, mat.normalMap, mat.roughnessMap].every((texture) => !texture || texture.image?.width),
      );
  });
  const views = {
    hall: [2685, -11719, 1.57, 0.14],
    roof: [2685, -11719, 1.54, 0.56],
    counter: [2685, -11719, 1.07, -0.12],
    shrine: [2697, -11719, 2.01, 0.07],
    approach: [2678, -11727, 2.67, 0.2],
    gallery: [2689, -11719, 1.15, 0.59],
    column: [2686.8, -11718.2, 2.35, 0.04],
    night: [2685, -11719, 1.57, 0.14, 2],
    steel: [2686.9, -11717.7, -2.57, -0.15],
    windows: [2692, -11718.2, 0.3, 0.49],
    lettering: [2690, -11718.21, -0.19, 0.175],
    qods: [2959, -11650, -1.05, 0.14],
    gate: [2694, -11827, Math.atan2(-8, -12), 0.205],
    produce: [2689.6, -11720.44, 1.78, -0.31],
    juice: [2685.6, -11718.97, 0, -0.52],
    fruit: [2692.55, -11718.96, 0, -0.46],
    herbs:[2697.52,-11718.84,0,-.54],
    squash:[2698.95,-11718.89,0,-.59],
    hanging:[2698.44,-11718.79,0,.38],
    spices:[2687.6,-11726.41,0,-.27],
    nuts:[2686.83,-11726.96,.14,-.56],
    sweets:[2689.13,-11726.89,-.12,-.5],
    equipment:[2682.8,-11726.3,-.19,-.56],
    scale:[2690.72,-11715.58,-3,-.56],
    jars:[2688.65,-11726.39,.06,.22],
    cart:[2692.2,-11715.9,-3.14,-.06],
  };
  for (const name of only.length ? only : Object.keys(views)) {
    const image = await page.evaluate(async ([x, z, heading, pitch, mode = 0]) => {
      const g = game;
      await g.streets.update(x, z);
      Object.assign(g, { x, z, heading, pitch, shadowPoint: null, deck: null });
      const original = performance.now;
      performance.now = () => 36500;
      try {
        const sky = document.getElementById('sky');
        while (g.scene.userData.sky !== ['day', 'sunset', 'night'][mode]) sky.click();
        g.draw();
        return g.renderer.domElement.toDataURL('image/jpeg', 0.91).split(',')[1];
      } finally {
        performance.now = original;
      }
    }, views[name]);
    await writeFile(join(out, `${name}.jpg`), Buffer.from(image, 'base64'));
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
