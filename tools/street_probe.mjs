// Bake a small reflection environment from the playable streets. A vehicle
// should reflect trees, buildings and pavement as well as the sky, without
// drawing six extra views of the city per frame.
import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright');
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM,
  args: ['--enable-unsafe-swiftshader'],
});
const url = process.env.TEHRAN_URL || 'http://127.0.0.1:8080/';
try {
  const page = await browser.newPage({ viewport: { width: 512, height: 512 } });
  const app = await page.request.get(new URL('app.js', url).href);
  const body = (await app.text()).replace('await game.load();',
    'await game.load(); game.active = false; window.worldGame = game;');
  await page.route('**/app.js', r => r.fulfill({ contentType: 'text/javascript', body }));
  await page.goto(new URL('/explore.html', url).href);
  await page.waitForFunction(() => window.worldGame, null, { timeout: 90000 });
  await page.evaluate(async () => {
    const g = worldGame;
    await g.jump([1152, -2330]);
    g.active = false;
    [g.x, g.z, g.heading] = g.streets.arrival(g.x, g.z);
    g.pitch = 0;
  });
  for (const sky of ['day', 'sunset', 'night']) {
    const [image, material] = await page.evaluate(async sky => {
      const { camera, renderer, scene } = worldGame;
      while (scene.userData.sky !== sky) document.querySelector('#sky').click();
      worldGame.draw();
      camera.position.y -= 0.61;
      camera.fov = 90;
      camera.updateProjectionMatrix();
      const size = renderer.domElement.width;
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = size;
      const c = canvas.getContext('2d', { willReadFrequently: true });
      const faces = [];
      for (let i = 0; i < 6; i++) {
        camera.rotation.set(i < 4 ? 0 : (i === 4 ? 1 : -1) * Math.PI / 2,
          i < 4 ? -i * Math.PI / 2 : 0, 0, 'YXZ');
        renderer.render(scene, camera);
        c.drawImage(renderer.domElement, 0, 0);
        faces.push(c.getImageData(0, 0, size, size).data);
      }
      const w = canvas.width = 1024, h = canvas.height = 512;
      const frame = c.createImageData(w, h);
      const pixel = t => Math.max(0, Math.min(size - 1, Math.floor((1 + t) * 0.5 * size)));
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
        const lon = ((i + 0.5) / w - 0.5) * 2 * Math.PI;
        const lat = (0.5 - (j + 0.5) / h) * Math.PI;
        const x = Math.cos(lon), z = Math.sin(lon), y = Math.tan(lat);
        const m = Math.max(Math.abs(x), Math.abs(y), Math.abs(z));
        const [f, u, v] = m === Math.abs(y) ? (y > 0 ? [4, x, z] : [5, x, -z]) :
          m === Math.abs(x) ? (x > 0 ? [1, z, -y] : [3, -z, -y]) :
          z > 0 ? [2, -x, -y] : [0, x, -y];
        const at = (pixel(u / m) + pixel(v / m) * size) * 4;
        frame.data.set(faces[f].subarray(at, at + 4), (i + j * w) * 4);
      }
      c.putImageData(frame, 0, 0);
      return [canvas.toDataURL('image/webp', 0.87).split(',')[1], worldGame.car.lights.type];
    }, sky);
    writeFileSync(`web/assets/sky/street-${sky}.webp`, Buffer.from(image, 'base64'));
    console.log(sky, material, 'baked', Math.round(image.length * 0.75 / 1024), 'KB');
  }
} finally {
  await browser.close();
}
