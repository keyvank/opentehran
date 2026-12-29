// Reproducible street, service-yard and aerial comparisons. Start the server first.
import { createRequire } from 'node:module';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import assert from 'node:assert/strict';
const { chromium } = createRequire(import.meta.url)('playwright');
const [out, ...only] = process.argv.slice(2);
import { saadatPlaces, saadatView } from '../web/saadat-plan.js';
import { velenjakPlaces, velenjakView } from '../web/velenjak-plan.js';
import { readFileSync } from 'node:fs';
import { campusCameras } from '../web/campus-plan.js';
import { reviews } from '../web/grid.js';
const saadat = only[0] === '--saadat';
const velenjak = only[0] === '--velenjak';
const campuses = only[0] === '--campuses';
const grid = only[0] === '--grid';
if (saadat || velenjak || campuses || grid) only.shift();
const saadatCameras = [
  'kaj',
  'farhang',
  'third',
  'sarv',
  'sarvestan',
  'mosque',
  'north',
  'tower',
  'pond',
  'pedar',
  'park',
  'hospital',
  'keshavarz',
  'saadat',
];
function northernViews() {
  const roads = new Map(
    JSON.parse(readFileSync('web/assets/expressways.json')).map((w) => [w[0], { line: w[7] }]),
  );
  const names = [
    'gate',
    'chamran',
    'entry',
    'bridge',
    'west',
    'square',
    'ardebili',
    'alef',
    'zafaraniyeh',
    'yemen',
    'velenjak',
    'daneshjoo',
    'library',
    'station',
  ];
  return {
    ...Object.fromEntries(
      velenjakPlaces.map((s, i) => {
        const { p, heading, pitch, road } = velenjakView(s.slice(2), roads);
        return [names[i], [...p, heading, pitch, 0, 0, road]];
      }),
    ),
    night: [-314.8, -10599, 0.407, 0.303, 2],
    arch: [-308.94, -10605.66, 0.175, 0.397],
    interchange: [-123.9, -10216.2, 1.079, -0.56, 0, 66],
    campus: [-311, -10640, -0.22, 0.13],
  };
}
const views = grid
  ? Object.fromEntries(Object.entries(reviews).map(([id, r]) => [id, r.view]))
  : campuses
    ? {
        ...campusCameras,
        'ut-night': [...campusCameras.ut, 2],
        'aut-night': [...campusCameras.aut, 2],
        'sharif-night': [...campusCameras.sharif, 2],
        'ut-side': [-328.9, -140.5, -0.947, 0.165],
        'aut-side': [1123.76, -528.16, -1.973, 0.281],
        'ut-avenue': [-355.37, -162.48, -0.265, 0.088],
        'sharif-garden': [-4328, -379, -0.117, 0.321],
      }
    : velenjak
      ? northernViews()
      : saadat
        ? {
            ...Object.fromEntries(
              saadatPlaces.map((s, i) => {
                const { p, heading, pitch } = saadatView(s.slice(2));
                return [saadatCameras[i], [...p, heading, pitch]];
              }),
            ),
            rings: [-2219, -9013, -0.59, -0.57, 0, 66],
            east: [-1492, -9240, 1.06, -0.48, 0, 62],
            dusk: [-2251.8, -9045.2, -0.44, 0.095, 1],
            night: [-2225.1, -9072, 2.52, 0.15, 2],
            stairs: [-2084, -9513, -0.536, 0.005],
          }
        : {
            salehi: [-4743, -778, -2.45, 0.34],
            front: [-4784, -775, Math.PI, 0.37],
            doors: [-4785, -741, 3.08, 0.14],
            lobby: [-4784.54, -728.3, Math.PI, 0.03],
            dusk: [-4743, -778, -2.45, 0.34, 1],
            night: [-4784, -775, Math.PI, 0.37, 2],
            rear: [-4822, -668, 0.75, -0.22, 0, 29],
            aerial: [-4696, -812, -2.36, -0.46, 0, 81],
            alley: [-4812, -695, 0.07, 0.17],
            tarasht: [-5138, -712, 1.96, 0.07],
            lane: [-5159, -696.6, 2.035, 0.1],
            park: [-4804, -371, -1.96, 0.03],
            pitch: [-4878, -510, 2.994, 0.03],
            campus: [-4258, -37, 0, 0.12],
            dorms: [-5084, -1182, -1.57, 0.14],
            sharif: [-4138.4, -644.3, -1.06, 0.02],
            akbari: [-4723, -680, -0.35, 0.17],
          };
assert.ok(out, 'Specify an output directory');
await mkdir(out, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM,
  args: ['--enable-unsafe-swiftshader'],
});
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 750 } });
  const errors = [];
  page.on('pageerror', (e) => {
    errors.push(e.message);
    console.error(e.stack);
  });
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
  });
  page.on('response', (r) => {
    if (!r.ok()) errors.push(r.url());
  });
  const url = process.env.TEHRAN_URL || 'http://127.0.0.1:8080/';
  const app = await page.request.get(new URL('app.js', url).href, { timeout: 60000 });
  assert.ok(app.ok(), 'Could not load the application module');
  const body = (await app.text()) + `\nObject.defineProperty(window,'game',{get:()=>game});`;
  await page.route('**/app.js', (route) => route.fulfill({ contentType: 'text/javascript', body }));
  await page.goto(new URL('/explore.html', url).href, { timeout: 60000 });
  await page.waitForSelector('#splash', { state: 'hidden', timeout: 60000 });
  await page.evaluate(
    async (start) => {
      await game.jump(start);
      game.draw();
      game.active = false;
    },
    grid
      ? reviews['R128-C128'].view.slice(0, 2)
      : campuses
        ? [-348.055, -154.27]
        : velenjak
          ? [-306.89, -10617.29]
          : saadat
            ? [-2267, -9087]
            : [-4783, -715],
  );
  await page.waitForLoadState('networkidle');
  for (const name of only.length ? only : Object.keys(views)) {
    const { image, blocked, triangles } = await page.evaluate(
      async ([x, z, heading, pitch, mode = 0, altitude = 0, road]) => {
        const g = game;
        await g.streets.update(x, z);
        Object.assign(g, { x, z, heading, pitch, shadowPoint: null, deck: null, drive: false });
        g.bridges.update(x, z);
        if (road) {
          const { height } = await import('/terrain.js');
          g.deck = g.bridges.surface(x, z, height(x, z), true, true, road);
          if (g.deck?.segment.bid.id !== road) throw Error(`Wrong deck for ${road}`);
          g.drive = true;
        }
        for (let i = 0; i < 3 && g.scene.userData.sky !== ['day', 'sunset', 'night'][mode]; i++)
          document.getElementById('sky').click();
        const original = performance.now;
        performance.now = () => 36500;
        try {
          g.draw();
          if (altitude) {
            g.camera.position.y += altitude;
            g.renderer.render(g.scene, g.camera);
          }
          return {
            image: g.renderer.domElement.toDataURL('image/jpeg', 0.93).split(',')[1],
            blocked: g.streets.blocked(x, z),
            triangles: g.renderer.info.render.triangles,
          };
        } finally {
          performance.now = original;
        }
      },
      views[name],
    );
    await writeFile(join(out, `${name}.jpg`), Buffer.from(image, 'base64'));
    console.log(name, blocked ? 'occupied' : 'clear', triangles);
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
