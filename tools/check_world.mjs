// Browser acceptance checks. Run with the local Rust server and Playwright's
// Chromium installed. Restrict individual checks with e.g. `... 0001`.
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
const { chromium } = createRequire(import.meta.url)('playwright');
const checks = new Map();

checks.set('0001', async (page) => {
  const pose = () =>
    page.evaluate(() => {
      const { x, z, drive, deck, heading, metro, streets } = game;
      return {
        x,
        z,
        drive,
        heading,
        deck: deck && [deck.y, deck.segment.bid.id],
        tiles: [...streets.tiles.keys()].sort(),
        platform: metro.inside ? [metro.stop.en, metro.line.id, metro.x, metro.z] : null,
      };
    });
  let failures = 0;
  const fail = async (route) => {
    ++failures;
    await route.fulfill({ status: 503, body: 'Unavailable' });
  };
  const inject = async (action) => {
    const before = await pose(),
      count = failures;
    await page.route('**/api/scene/**', fail);
    await action();
    await page.waitForFunction(() => !game.loading);
    await page.unroute('**/api/scene/**', fail);
    assert.ok(failures > count, 'expected a scene request');
    assert.deepEqual(await pose(), before, 'loading failure changed location or discarded tiles');
    assert.equal(await page.evaluate(() => game.speed), 0);
    assert.match(await page.textContent('#toast'), /loading failed/);
  };
  // On foot, cross a real cell boundary near the south side of Azadi.
  await page.evaluate(() => game.jump([-5759.98, 143], { heading: -Math.PI / 2, pitch: 0 }));
  await inject(() =>
    page.evaluate(() => {
      game.keys.add('w');
      game.simulate(0.02);
    }),
  );
  await page.evaluate(() => {
    game.keys.add('w');
    game.simulate(0.02);
    game.keys.clear();
  });
  await page.waitForFunction(() => !game.loading);
  assert.ok((await pose()).x < -5760, 'failed tile was not retried');
  // The upper Sadr deck must not be resolved onto its lower carriageway.
  await page.evaluate(() => {
    game.roadIndex = 2;
    game.highwayTour();
  });
  await page.waitForFunction(() => !game.loading);
  assert.equal((await pose()).deck[1], 375541230);
  await inject(() => page.evaluate(() => game.jump([1866, 2170])));
  // A platform exit failure must leave the rider on the original platform.
  await page.evaluate(async () => {
    const { stations } = await import('/transit.js');
    game.metro.enter(stations[0]);
    game.metro.action();
  });
  await inject(() => page.evaluate(() => game.metro.exit()));
  await page.evaluate(() => game.metro.exit());
  const after = await pose();
  assert.equal(after.platform, null);
  assert.ok(Math.abs(after.x - 3022) < 2);
});

checks.set('0002', async (page) => {
  const result = await page.evaluate(async () => {
    const g = game,
      m = g.metro;
    const fail = (msg) => {
      throw Error(`${msg} at ${[g.x, g.z]} / ${m.stop?.en || 'street'} ${m.phase || ''}`);
    };
    const jumps = [];
    const jump = g.jump.bind(g);
    g.jump = (...args) => {
      jumps.push(args[1]?.station?.en);
      return jump(...args);
    };
    if (Math.hypot(g.x + 5606, g.z - 29) > 80 || g.drive) fail('Expected Azadi Tower on foot');
    // Step the regular input/physics loop, shortening the last turn frame
    // for precision. Never assign a player position, stop or direction.
    const hold = (key, duration) => {
      g.keys.add(key);
      for (; duration > 1e-8; duration -= 0.02) g.simulate(Math.min(duration, 0.02));
      g.keys.clear();
    };
    const walk = async (x, z) => {
      const delta = Math.atan2(x - g.x, g.z - z) - g.heading;
      hold(delta < 0 ? 'a' : 'd', Math.abs(delta) / 2.15);
      for (let i = 0; i < 10000 && !m.inside; i++) {
        if (Math.hypot(x - g.x, z - g.z) < 0.06) return;
        if (g.loading) await new Promise((resolve) => requestAnimationFrame(resolve));
        if (g.loading) continue;
        hold('w', 0.02);
        if (!g.loading && Math.abs(g.x + 6078) < 15) m.street();
      }
      if (!m.inside) fail('Street walk blocked');
    };
    await walk(-6078, 42.6);
    await walk(-6078, 13);
    if (m.stop?.en !== 'Meydan-e Azadi' || m.line.id !== '4' || m.z < 30) fail('Missed Line 4 stairs');
    hold('w', 9.5);
    if (m.z < 3 || m.z > 6) fail('Missed platform');
    const train = (dest, dir) => {
      const stops = [m.stop.en];
      for (let i = 0; i < 1500 && m.phase !== 'dwell'; i++) g.simulate(0.02);
      if (m.phase !== 'dwell' || m.dir !== dir) fail('Wrong train');
      hold('w', 2.24);
      if (!m.onboard) fail('Train boarding failed');
      for (let i = 0; i < 30000; i++) {
        g.simulate(0.025);
        if (stops.at(-1) !== m.stop.en) stops.push(m.stop.en);
        if (m.stop.en === dest && m.phase === 'dwell') {
          if (m.onboard) m.action();
          if (m.onboard || m.z < 0.23) fail('Failed to alight');
          return stops;
        }
      }
      fail(`Missed ${dest}`);
    };
    const first = train('Darvazeh Dowlat', 1);
    m.hud();
    const transfer = Array.from(document.querySelectorAll('#railButtons button')).find((b) =>
      b.textContent.includes('L1 → Tajrish'),
    );
    if (!transfer) fail('No transfer to Line 1');
    transfer.click();
    const second = train('Tajrish', -1);
    if (jumps.length) fail('Fast travel used');
    await m.exit();
    if (m.inside || g.drive) fail('Did not exit on foot');
    return { first, second, jumps, x: g.x, z: g.z };
  });
  assert.deepEqual(result.first, [
    'Meydan-e Azadi',
    'Ostad Moein',
    'Doctor Habib-o-llah',
    'Shademan',
    'Towhid',
    'Meydan-e Enghelab-e Eslami',
    'Teatr-e Shahr',
    'Ferdowsi',
    'Darvazeh Dowlat',
  ]);
  assert.deepEqual(result.second, [
    'Darvazeh Dowlat',
    'Ayatollah Taleghani',
    'Shohada-ye Haftom-e Tir',
    'Shahid Mofatteh',
    'Shahid Beheshti',
    'Mosalla-ye Emam Khomeini',
    'Shahid Hemmat',
    'Shahid Haghani',
    'Mirdamad',
    "Doctor Shari'ati",
    'Gholhak',
    'Shahid Sadr',
    'Gheytariyeh',
    'Tajrish',
  ]);
  assert.deepEqual(result.jumps, ['Tajrish']);
  assert.ok(Math.hypot(result.x - 3022.3, result.z + 11620.2) < 1);
});

checks.set('0003', async (page) => {
  await page.keyboard.press('j');
  await page.locator('#categories button', { hasText: 'Tarasht' }).click();
  await page.fill('#sightSearch', 'sharif-tech-tower');
  const tower = page.locator('#sightList > div');
  assert.equal(await tower.count(), 1);
  assert.match(await tower.textContent(), /Daneshgah-e Sharif/);
  await page.fill('#sightSearch', 'برج فناوری طرشت');
  await tower.locator('button').first().click();
  await page.waitForFunction(() => !game.loading && game.inTarasht);
  const result = await page.evaluate(async () => {
    const g = game;
    const { tarashtPlaces, tarashtView, toStreet, inLobby } = await import('/tarasht-plan.js');
    const { closestStation } = await import('/transit.js');
    if (g.drive || Math.hypot(g.x + 4743, g.z + 778) > 0.5) throw Error('Incorrect tower arrival');
    g.active = false;
    const wait = async () => {
      while (g.loading) await new Promise((r) => requestAnimationFrame(r));
    };
    for (const place of tarashtPlaces) {
      const { p } = tarashtView(place.slice(2));
      await g.streets.update(...p);
      if (g.streets.blocked(...p)) throw Error(`Obstructed arrival: ${place[0]}`);
    }
    // Walk west from the actual metro street exit. Exercise streaming and
    // movement without jumping to the next waypoint or overriding collisions.
    const stop = closestStation(-4783, -715);
    await g.metro.visit(stop);
    g.active = false;
    const walk = async ([x, z]) => {
      g.heading = Math.atan2(x - g.x, g.z - z);
      const steps = Math.ceil(Math.hypot(x - g.x, z - g.z) / 0.14);
      g.keys.add('w');
      g.keys.add('shift');
      for (let j = 0; j < steps; j++) {
        g.simulate(0.02);
        if (g.loading) await wait();
      }
      g.keys.clear();
      if (Math.hypot(g.x - x, g.z - z) > 0.32)
        throw Error(`Walk blocked at ${g.x},${g.z} toward ${x},${z}`);
    };
    for (const p of [
      [-4286.89, -733.37],
      [-4401.59, -809.51],
      [-4434.1, -810.82],
      [-4493, -784],
      [-4538.5, -772.15],
      [-4586, -766],
      [-4716, -761.84],
      [-4784, -761.8],
      toStreet(0, -5),
      toStreet(0, 10.7),
    ])
      await walk(p);
    if (!inLobby(g.x, g.z)) throw Error('Missed entrance');
    g.toggle();
    if (g.drive) throw Error('Car entered lobby');
    for (const p of [toStreet(0, 12.4), toStreet(-12, 10), toStreet(8, 3), [-4776, -746.97]])
      if (!g.streets.blocked(...p)) throw Error(`Walked through solid at ${p}`);
    await walk(toStreet(0, -5));
    await walk([-4784, -750.55]);
    g.toggle();
    g.heading = Math.PI / 2;
    g.keys.add('w');
    for (let i = 0; i < 145; i++) g.simulate(0.025);
    g.keys.clear();
    return { drive: g.drive, x: g.x, z: g.z, speed: g.speed };
  });
  assert.ok(result.drive && result.x > -4757 && result.speed > 10, JSON.stringify(result));
});

checks.set('0004', async (page) => {
  await page.keyboard.press('j');
  await page.locator('#categories button', { hasText: 'Saadat Abad' }).click();
  await page.fill('#sightSearch', 'میدان فرهنگ');
  const rows = page.locator('#sightList > div');
  assert.equal(await rows.count(), 1);
  assert.match(await rows.textContent(), /Farhang Square/);
  await page.fill('#sightSearch', 'Meydan Kaj');
  assert.equal(await rows.count(), 1);
  await rows.locator('button').first().click();
  await page.waitForFunction(() => !game.loading && game.inSaadat);
  const trip = await page.evaluate(async () => {
    const g = game;
    g.active = false;
    const { saadatPlaces, saadatView } = await import('/saadat-plan.js');
    const { ways } = g.streets.saadatData;
    if (g.drive || Math.hypot(g.x + 2251.8, g.z + 9045.2) > 0.4) throw Error('Incorrect Kaj arrival');
    for (const place of saadatPlaces) {
      const { p } = saadatView(place.slice(2));
      await g.streets.update(...p);
      if (g.streets.blocked(...p)) throw Error(`Obstructed arrival: ${place[0]}`);
    }
    for (const [x, z] of [
      [-2267, -9087],
      [-1401, -9292],
      [-2124, -9577],
      [-1565, -9325],
    ])
      if (!g.streets.blocked(x, z, true)) throw Error(`Drive-through site at ${x},${z}`);
    // Test the whole signed carriageway as well as both closed circulation
    // loops. Swap the actual street neighborhood at each 384 m boundary.
    const lengths = {};
    for (const id of [
      'kaj',
      'north',
      'south',
      'east',
      'farhang',
      'west',
      'farhangN',
      'farhangS',
      'behzad',
    ]) {
      const path = ways[id];
      let length = 0;
      for (let j = 1; j < path.length; j++) {
        const [x, z] = path[j - 1],
          [u, v] = path[j],
          l = Math.hypot(u - x, v - z);
        for (let i = 0; i < l; i += 0.65) {
          const a = x + ((u - x) * i) / l,
            b = z + ((v - z) * i) / l;
          if (!g.streets.centered(a, b)) await g.streets.update(a, b);
          if (g.streets.blocked(a, b, true)) throw Error(`Blocked ${id} at ${a},${b}`);
        }
        length += l;
      }
      lengths[id] = length;
    }
    await g.jump([-2267, -9087]);
    g.active = false;
    const walk = async ([x, z]) => {
      g.heading = Math.atan2(x - g.x, g.z - z);
      const steps = Math.round(Math.hypot(x - g.x, z - g.z) / 0.14);
      g.keys.add('w');
      g.keys.add('shift');
      for (let i = 0; i < steps; i++) {
        g.simulate(0.02);
        while (g.loading) await new Promise((r) => requestAnimationFrame(r));
      }
      g.keys.clear();
      if (Math.hypot(g.x - x, g.z - z) > 0.36) throw Error(`Walk blocked at ${g.x},${g.z}`);
    };
    await walk([-2230, -9060]);
    await walk(ways.east[0]);
    for (const p of ways.east.slice(1)) await walk(p);
    await walk([-1397, -9243.8]);
    await walk(ways.avenue[1]);
    g.toggle();
    const [u, v] = ways.avenue[2];
    g.heading = Math.atan2(u - g.x, g.z - v);
    g.keys.add('w');
    for (let i = 0; i < 95; i++) g.simulate(0.025);
    g.keys.clear();
    return { drive: g.drive, speed: g.speed, lengths };
  });
  assert.ok(trip.lengths.east > 800 && trip.lengths.north > 630);
  assert.ok(trip.drive && trip.speed > 6, JSON.stringify(trip));
});

checks.set('0005', async (page) => {
  await page.keyboard.press('j');
  await page.locator('#categories button', { hasText: 'Velenjak' }).click();
  await page.fill('#sightSearch', 'دانشگاه شهید بهشتی');
  const first = page.locator('#sightList > div').first();
  assert.match(await first.textContent(), /Shahid Beheshti University/);
  await first.locator('button').first().click();
  await page.waitForFunction(() => !game.loading && game.inVelenjak);
  const result = await page.evaluate(async () => {
    const g = game;
    g.active = false;
    const { velenjakPlaces, velenjakView, flyover, gate } = await import('/velenjak-plan.js');
    const { height } = await import('/terrain.js');
    const network = g.expressways.roads;
    if (g.drive || Math.hypot(g.x - gate.x, g.z - gate.z) > 23) throw Error('Incorrect campus arrival');
    if (!g.streets.blocked(gate.x, gate.z, true) || g.streets.blocked(gate.x, gate.z, false))
      throw Error('Gate access mismatch');
    const walk = async ([x, z]) => {
      g.heading = Math.atan2(x - g.x, g.z - z);
      const n = Math.round(Math.hypot(x - g.x, z - g.z) / 0.14);
      g.keys.add('w');
      g.keys.add('shift');
      for (let j = 0; j < n; j++) {
        g.simulate(0.02);
        while (g.loading) await new Promise((r) => requestAnimationFrame(r));
      }
      g.keys.clear();
      if (Math.hypot(g.x - x, g.z - z) > 0.35) throw Error(`Walk blocked at ${g.x},${g.z}`);
    };
    const { ways } = g.streets.velenjakData;
    for (const p of [...ways.walk, ...ways.spine.slice().reverse()]) await walk(p);
    for (const s of velenjakPlaces) {
      const { p, road } = velenjakView(s.slice(2), network);
      await g.streets.update(...p);
      if (!road && g.streets.blocked(...p)) throw Error(`Blocked: ${s[0]}`);
    }
    for (const k of [
      'east',
      'west',
      'daneshjoo',
      'downhill',
      'roundabout',
      'zafaraniyeh',
      'return',
      'yemen',
      'alef',
      'velenjak',
      'road',
      'libraryDrive',
      'libraryLane',
    ]) {
      const path = ways[k];
      for (let i = 1; i < path.length; i++) {
        const [x, z] = path[i - 1],
          [u, v] = path[i],
          l = Math.hypot(u - x, v - z);
        for (let d = 0; d < l; d += 0.74) {
          const a = x + ((u - x) * d) / l,
            b = z + ((v - z) * d) / l;
          if (!g.streets.centered(a, b)) await g.streets.update(a, b);
          if (g.streets.blocked(a, b, true)) throw Error(`Obstructed ${k} at ${a},${b}`);
        }
      }
    }
    // Sample the continuous signed deck, including the point where it
    // crosses the Chamran carriageway more than ten metres below.
    let high = 0,
      y;
    for (const id of flyover) {
      const road = network.get(id);
      for (let j = 0; j < road.line.length - 3; j += 3) {
        const [x, z, , u, v] = road.line.slice(j, j + 5);
        for (let i = 0; i < 16; i++) {
          const a = (x + ((u - x) * i) / 16) * 0.1,
            b = (z + ((v - z) * i) / 16) * 0.1;
          g.bridges.update(a, b);
          const q = g.bridges.surface(a, b, y ?? height(a, b), true);
          if (!q || Math.abs(q.y - (y ?? q.y)) > 0.88) throw Error(`Lost deck ${id} at ${a},${b}`);
          high = Math.max(high, q.y - height(a, b));
          y = q.y;
        }
      }
    }
    for (const s of velenjakPlaces.slice(1, 5)) {
      await g.jump(s.slice(2, 4));
      g.active = false;
      if (!g.drive || g.deck?.segment.bid.id !== velenjakView(s.slice(2), network).road)
        throw Error('Wrong highway arrival: ' + s[0]);
    }
    g.keys.add('w');
    for (let i = 0; i < 90; i++) g.simulate(0.025);
    g.keys.clear();
    return { speed: g.speed, high };
  });
  assert.ok(result.speed > 6 && result.high > 11.8, JSON.stringify(result));
});

checks.set('0006', async (page) => {
  await page.keyboard.press('j');
  await page.locator('#categories button', { hasText: 'Universities' }).click();
  for (const [query, name] of [
    ['دانشگاه صنعتی شریف', 'Sharif University of Technology'],
    ['Shahid Beheshti', 'Shahid Beheshti University'],
    ['Tehran Polytechnic', 'Amirkabir University of Technology'],
    ['دانشگاه تهران', 'University of Tehran'],
  ]) {
    await page.fill('#sightSearch', query);
    const first = page.locator('#sightList > div').first();
    assert.ok((await first.textContent()).includes(name), query);
  }
  await page.locator('#sightList > div').first().locator('button').first().click();
  await page.waitForFunction(() => !game.loading && game.inCampus);
  const walked = await page.evaluate(async () => {
    const { campusPlaces, portals } = await import('/campus-plan.js');
    const { world } = await import('/sites.js');
    const g = game;
    g.active = false;
    if (Math.hypot(g.x + 348, g.z + 154) > 26) throw Error('Enghelab arrival missed the main gate');
    const go = async ([x, z]) => {
      g.heading = Math.atan2(x - g.x, g.z - z);
      const n = Math.round(Math.hypot(x - g.x, z - g.z) / 0.14);
      g.keys.add('w');
      g.keys.add('shift');
      for (let j = 0; j < n; j++) {
        g.simulate(0.02);
        while (g.loading) await new Promise((r) => requestAnimationFrame(r));
      }
      g.keys.clear();
      if (Math.hypot(g.x - x, g.z - z) > 0.33) throw Error(`Walk to ${x},${z} stopped at ${g.x},${g.z}`);
    };
    const visits = [];
    for (const [id, s] of Object.entries(portals)) {
      await g.jump(id === 'sharif' ? [-4258, -54] : [s.x, s.z]);
      g.active = false;
      if (g.drive || g.streets.blocked(g.x, g.z)) throw Error(`Bad arrival ${id}`);
      if (!g.streets.blocked(...world(s, s.walk, 0), true)) throw Error(`Can drive through ${id}`);
      await go(world(s, s.walk, 7));
      await go(world(s, s.walk, -11));
      if (id === 'ut') {
        await go([-368, -191]);
        await go([-404, -312]);
      }
      if (id === 'aut') await go([946, -505]);
      if (id === 'sharif') {
        await go([-4257.48, -114.38]);
        await go([-4253.11, -216.12]);
      }
      visits.push(id);
    }
    for (const place of campusPlaces) {
      await g.jump(place.slice(2, 4));
      g.active = false;
      if (g.drive || g.streets.blocked(g.x, g.z)) throw Error('Blocked at ' + place[0]);
    }
    return visits;
  });
  assert.ok(walked.length >= 8);
});

const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM,
  args: ['--enable-unsafe-swiftshader'],
});
try {
  const ids = process.argv.slice(2);
  for (const id of ids.length ? ids : checks.keys()) {
    const check = checks.get(id);
    assert.ok(check, `Unknown browser check ${id}`);
    const page = await browser.newPage({ viewport: { width: 880, height: 550 } });
    const errors = [];
    page.on('pageerror', (error) => {
      errors.push(error.message);
      console.error(error.stack);
    });
    // Expose the running instance only to this browser, without shipping
    // a test hook or replacing the production movement/collision routines.
    const url = process.env.TEHRAN_URL || 'http://127.0.0.1:8080/';
    const app = await page.request.get(new URL('app.js', url).href, { timeout: 60000 });
    assert.ok(app.ok(), 'Could not load the application module');
    const body = (await app.text()) + `\nObject.defineProperty(window,'game',{get:()=>game});`;
    await page.route('**/app.js', (route) => route.fulfill({ contentType: 'text/javascript', body }));
    await page.goto(new URL('/explore.html', url).href, { timeout: 60000 });
    await page.waitForSelector('#splash', { state: 'hidden', timeout: 45000 });
    await check(page);
    assert.deepEqual(errors, []);
    await page.close();
    console.log(`PASS ${id}`);
  }
} finally {
  await browser.close();
}
