import * as T from './vendor/three.module.min.js';
import { AZADI, graphic } from './scenery.js';
import { height } from './terrain.js';
import { cars, shadowGeometry } from './cars.js';
import { trafficModel } from './traffic-vehicles.js';
import { frame } from './roadworks.js';
import { stops } from './ashrafi-plan.js';

const palette = [
  0xefefea, 0xeceae4, 0xb4babf, 0x4a515e, 0xf1f0eb, 0xb6b8b4, 0xfffcf5, 0xa02329, 0x356780, 0x34363b,
  0xedece8, 0xd5d9de, 0xb6aa94, 0x21384c, 0xcacccd, 0x456462, 0x74242a, 0xeff3f6, 0x23252a, 0xf6f5f0,
];
const taxiPaint = [0xffbf14, 0xf5bd26, 0xf5cb23, 0xffcd26, 0xe9a723];
const mix = [
  'pride',
  '206',
  'pride',
  '405',
  'samand',
  '206',
  'pride',
  '405',
  '206',
  'zamyad',
  'samand',
  'pride',
];
const halfPi = Math.PI / 2;

// Find each section by its surveyed start, so reordering the OSM data
// doesn't change vehicle paths. Join coincident endpoints only once.
function paths(roads) {
  const way = (x, z, kind, endX) =>
    roads.find(
      ([p, , , k]) =>
        k === kind &&
        Math.hypot(p[0][0] - x, p[0][1] - z) < 1 &&
        (endX == null || Math.abs(p.at(-1)[0] - endX) < 1),
    )?.[0] || [];
  const ring = roads
    .filter(
      ([path, , , k]) =>
        k === 'trunk' && path.every(([x, z]) => x >= -255 && x < 161 && z > -117 && z < 120),
    )
    .flatMap(([p]) => p)
    .sort(([x, z], [a, b]) => Math.atan2(b, a + 46) - Math.atan2(z, x + 46));
  const east = [
    [139, 51],
    [409, -1],
    [427, -2],
    [592, -6],
  ].flatMap((p) => way(...p, 'primary'));
  const west = [
    [1010, -36],
    [512, -25],
    [406, -23, 217],
    [217, -18],
  ].flatMap(([x, z, end]) => way(x, z, 'primary', end));
  function curve(path, closed = false) {
    const points = [];
    for (const [x, z] of path) {
      const p = new T.Vector3(x, 0, z);
      if (!points.length || p.distanceTo(points.at(-1)) > 0.35) points.push(p);
    }
    if (points.length < 2) return;
    const spline = new T.CatmullRomCurve3(points, closed);
    spline.arcLengthDivisions = Math.max(200, points.length * 10);
    return spline;
  }
  const trunk = (x, z, end) => way(x, z, 'trunk', end);
  return {
    loop: curve(ring, true),
    outbound: curve([
      ...trunk(-722, 29),
      ...trunk(-320, 20),
      ...trunk(-241, -46, -81).filter((p) => p[1] > 73),
      ...trunk(-81, 116),
      ...trunk(43, 107),
      ...trunk(86, 95),
      ...east,
    ]),
    inbound: curve([
      ...west,
      ...trunk(137, -55),
      ...trunk(44, -112, -82),
      ...trunk(-82, -114),
      ...trunk(-241, -46, -324),
      ...trunk(-324, -2),
      ...trunk(-492, 7),
      [-670, -4],
      [-835, -6],
    ]),
    buses: curve(way(872, -28, 'busway').filter((p) => p[0] >= 382)),
  };
}

function instances(parent, geometry, mat, n, painted) {
  const m = new T.InstancedMesh(geometry, mat, n);
  m.instanceMatrix.setUsage(T.DynamicDrawUsage);
  if (painted) {
    const data = new T.InstancedBufferAttribute(new Float32Array(n * 4), 4);
    geometry.setAttribute('plate', data.setUsage(T.DynamicDrawUsage));
    m.receiveShadow = true;
  }
  m.count = 0;
  m.frustumCulled = false;
  parent.add(m);
  return m;
}

function put(m, matrix, color, plate, lamps = 0, brake = 0, roll = 0, signal = 0) {
  const i = m.count++;
  m.setMatrixAt(i, matrix);
  m.setColorAt(i, color);
  // Keep the low four bits for registration, including during a flash.
  m.geometry.attributes.plate.setXYZW(i, plate + 16 * signal, lamps, brake, roll);
}

function upload(m) {
  m.visible = m.count > 0;
  if (!m.visible) return;
  m.instanceMatrix.needsUpdate = true;
  if (m.instanceColor) m.instanceColor.needsUpdate = true;
  if (m.geometry.attributes.plate) m.geometry.attributes.plate.needsUpdate = true;
}

function runningLights(parent) {
  while (parent.parent) parent = parent.parent;
  const sky = parent.userData.sky;
  return sky === 'night' ? 1 : sky === 'sunset' ? 0.47 : 0.015;
}

// Two soft lobes, one quad. Use the same graded road frame as the wheels;
// all of a fleet's low beams and brake spill cost one transparent draw.
let spillMaterial;
function lightSpill(parent, software) {
  spillMaterial ??= new T.MeshBasicMaterial({
    transparent: true, blending: T.AdditiveBlending, depthWrite: false, fog: false, opacity: 0.38,
    map: graphic(128, 192, (c, w, h) => {
      c.scale(1, 2.45);
      for (const x of [45, 83]) {
        const g = c.createRadialGradient(x, 54, 2, x, 54, 45);
        g.addColorStop(0, '#fff');
        g.addColorStop(0.4, '#ffffff7c');
        g.addColorStop(1, '#ffffff00');
        c.fillStyle = g;
        c.fillRect(0, 0, w, h);
      }
      c.globalCompositeOperation = 'destination-in';
      const fade = c.createLinearGradient(0, 56, 0, h / 2.45);
      fade.addColorStop(0, '#fff');
      fade.addColorStop(1, '#ffffff00');
      c.fillStyle = fade;
      c.fillRect(0, 0, w, h);
    }),
  });
  const plane = new T.PlaneGeometry(1, 1).rotateX(-halfPi);
  const m = instances(parent, plane, spillMaterial, software ? 30 : 64, false);
  const reach = software ? 42 : 74;
  const matrix = new T.Matrix4(), tint = new T.Color();
  function pool(pose, start, w, d, r, g, b) {
    if (m.count >= m.instanceMatrix.count) return;
    matrix.makeScale(w, 1, d).setPosition(0, 0.045, start - d / 2).premultiply(pose);
    m.setMatrixAt(m.count, matrix);
    m.setColorAt(m.count++, tint.setRGB(r, g, b));
  }
  return {
    mesh: m,
    add(pose, spec, distance, lamps, brake) {
      if (lamps < 0.1 || distance >= reach) return;
      const strength = lamps * Math.min(1, (reach - distance) / 18);
      pool(pose, -spec.L + 0.32, spec.W * 5, 9.6, strength, 0.79 * strength, 0.51 * strength);
      if (brake > 0.1) pool(pose, spec.L - 0.18, -spec.W * 4, -2.35, strength * brake, 0.012, 0.003);
    },
  };
}

// Station-based traffic follows the actual deck (including its grade).
// Sample only the streamed road sections; the same lane schedule continues
// across cell edges and the templates are instanced by model, not road.
export function highwayTraffic(scene, pool, software) {
  const fleet = new Map(),
    tmp = new T.Object3D(),
    spill = lightSpill(scene, software);
  const colors = palette.map((c) => new T.Color(c)),
    cabs = taxiPaint.map((c) => new T.Color(c)),
    blue = [0x1469ae, 0x2261a0, 0x207aba, 0x4186bc].map((c) => new T.Color(c)),
    brtRed = new T.Color(0xbc302b);
  const radius = software ? 202 : 318;
  for (const id of new Set([...mix, 'taxi', 'taxi405', 'freight', 'bus'])) {
    const taxi = id.startsWith('taxi');
    const type = id === 'taxi' ? 'samand' : id === 'taxi405' ? '405' : id === 'freight' ? 'zamyad' : id;
    const batch = (detail) => {
      const body = trafficModel(type, taxi, detail, id === 'freight');
      return instances(scene, body, pool.material, detail ? 20 : 92, true);
    };
    const group = {
      spec: cars[type],
      paints: taxi ? cabs : type === 'zamyad' ? blue : colors,
      near: batch(true),
      far: batch(false),
      shadow: instances(scene, shadowGeometry(cars[type]), pool.shadow, 80, false),
    };
    fleet.set(id, group);
  }
  const meshes = [...fleet.values()].flatMap(({ near, far, shadow }) => [near, far, shadow]);
  meshes.push(spill.mesh);
  const queues = new Map();
  let time = 0,
    previous;
  return (express, x, z, floor, now, drive, parking = []) => {
    const dt = Math.min(0.35, (now - (previous ?? now)) * 0.001);
    time += dt;
    previous = now;
    const lamps = runningLights(scene);
    for (const m of meshes) m.count = 0;
    const used = new Set();
    let active = false;
    const stopped = new Set();
    // Share the instanced Iranian car templates with the moving traffic.
    // Curbside cars take priority close to the camera, including on foot.
    for (const car of parking) {
      const d = Math.hypot(car.x - x, car.z - z);
      if (d > (software ? 119 : 167)) continue;
      const id = mix[car.seed % mix.length];
      const { near, far, shadow, paints } = fleet.get(id);
      const m = d < 31 ? near : far;
      if (m.count >= m.instanceMatrix.count) continue;
      tmp.position.set(car.x, height(car.x, car.z) + 0.043, car.z);
      tmp.rotation.set(car.pitch, car.yaw, 0, 'YXZ');
      tmp.updateMatrix();
      put(m, tmp.matrix, paints[(car.seed >>> 4) % paints.length], car.seed % 16);
      if (d < 85 && shadow.count < shadow.instanceMatrix.count)
        shadow.setMatrixAt(shadow.count++, tmp.matrix);
    }
    // Both bus streams use the same interpolated edge elevations as the
    // reserved pavement. Slow and dwell at the platform before pulling out.
    for (const [a, b] of express.median) {
      if (Math.hypot(a.x - x, a.d + z) > radius) continue;
      active = true;
      for (const dir of [-1, 1]) {
        const period = 328;
        const origin = time * 11 * dir + (dir === 1 ? 120 : 0);
        const k = Math.round((a.d - origin) / period);
        const raw = origin + k * period;
        const stop = stops.find(([d]) => Math.abs(d - raw) < 79);
        let station = raw;
        if (stop) {
          const delta = raw - stop[0];
          station = stop[0] + Math.sign(delta) * 79 * (Math.max(0, Math.abs(delta) - 25) / 54) ** 1.6;
        }
        if (station < a.d || station >= b.d) continue;
        const t = (station - a.d) / (b.d - a.d);
        const lane = s => s.point(dir * (s.half + s.island) * 0.5, 0.018);
        const p = lane(a), q = lane(b);
        const { near, far, shadow } = fleet.get('bus');
        const range = Math.hypot(p[0] - x, p[2] - z);
        const m = range < 61 ? near : far;
        if (m.count >= m.instanceMatrix.count) continue;
        tmp.position.set(p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, -station);
        tmp.rotation.set(Math.atan2(dir * (q[1] - p[1]), b.d - a.d),
          Math.atan2(dir * (p[0] - q[0]), dir * (b.d - a.d)), 0, 'YXZ');
        tmp.updateMatrix();
        const approach = stop ? dir * (stop[0] - raw) : Infinity;
        const brake = approach >= -25 ? Math.min(1, Math.max(0, (62 - approach) / 31)) : 0;
        const plate = (k & 3) * 4 + (dir === 1 ? 3 : 2);
        put(m, tmp.matrix, brtRed, plate, lamps, brake, dir * station / cars.bus.R);
        spill.add(tmp.matrix, cars.bus, range, lamps, brake);
        if (range < 108) shadow.setMatrixAt(shadow.count++, tmp.matrix);
      }
    }
    for (const s of express.sections) {
      const { bid: r, dx, dz, ya, l, start, lane } = s;
      if (!r.major || r.link || r.twoWay || (s.a[0] === s.b[0] && s.a[1] === s.b[1])) continue;
      const range = Math.hypot(s.a[0] - x, s.a[1] - z);
      if (range > radius) continue;
      if (r.tunnel && Math.abs(ya - floor) > 9 + 0.09 * range) continue;
      active = true;
      for (let j = 0; j < r.lanes; j++) {
        const offset = (j + 0.5 - r.lanes * 0.5) * lane;
        const spacing = r.ashrafi ? 23 + j * 4 : 41 + j * 8,
          pace = (r.ashrafi ? 14.5 : 19.2) - j * 1.68;
        const origin = time * pace + 23 * j;
        const k = Math.ceil((start - origin) / spacing);
        const pos = k * spacing + origin - start;
        if (pos >= l) continue;
        // The stream ID survives cell boundaries. Use different bits for the
        // body, livery and registration so colours don't repeat by model.
        let seed = Math.imul((r.stream ^ (j * 463)) + k, 0x9e3779b1) >>> 0;
        let segment = s, station = start + pos, brake = 0;
        const p = frame(s)(pos, offset, 0.008);
        const ux = x - p[0],
          uz = z - p[2];
        const ahead = ux * dx + uz * dz,
          across = ux * dz - uz * dx;
        if (
          Math.abs(floor - p[1]) < 2.8 &&
          Math.abs(across) < (drive ? 2 : 1.28) &&
          ahead > -5 &&
          ahead < spacing
        ) {
          const key = r.stream + ':' + j;
          if (stopped.has(key)) continue;
          stopped.add(key);
          const gap = drive ? 6.7 : 4.7;
          const old = queues.get(key);
          brake = Math.min(1, Math.max(0, 1 - (ahead - gap) / (pace * 0.85)));
          // Retain a stopped lead vehicle as the procedural stream rolls
          // underneath it. Limit acceleration as the lane reopens.
          const here = start + pos,
            limit = here + ahead - gap;
          const travel = old
            ? Math.min(limit, old.travel + dt * Math.min(pace, old.speed + 3 * dt))
            : Math.min(here, limit);
          const speed = old ? Math.max(0, (travel - old.travel) / Math.max(dt, 0.001)) : pace;
          if (travel < here - 0.01 || old) {
            if (old) {
              seed = old.seed;
              brake = speed < 0.3 || speed < old.speed - 0.2 ? 1 : 0;
            }
            queues.set(key, { travel, speed, seed });
            const target = express
              .nearby(x, z)
              .find((t) => t.bid.stream === r.stream && t.start <= travel && t.start + t.l >= travel);
            if (!target) continue;
            segment = target;
            station = travel;
            const point = frame(target)(travel - target.start, offset, 0.008);
            p[0] = point[0];
            p[1] = point[1];
            p[2] = point[2];
          }
        }
        // Avoid overlapping streams at a fork or a change in lane count.
        const cell = Math.round(p[0] / 3) + ':' + Math.round(p[2] / 3) + ':' + Math.round(p[1] / 4);
        if (used.has(cell)) continue;
        used.add(cell);
        let id = mix[(seed >>> 8) % mix.length];
        if (seed % 9 === 1) id = seed & 64 ? 'taxi405' : 'taxi';
        else if (id === 'zamyad' && (seed & 32)) id = 'freight';
        const { near, far, shadow, paints, spec } = fleet.get(id);
        const distance = Math.hypot(p[0] - x, p[2] - z);
        const m = distance < 30 ? near : far;
        if (m.count >= m.instanceMatrix.count) continue;
        const road = segment.bid, offsetAlong = station - segment.start;
        const light = road.tunnel ? 1 : lamps;
        // Blend to the shared road miters over about one wheelbase rather
        // than snapping the nose to the next section in a single frame.
        let rightX = -segment.dz, rightZ = segment.dx;
        if (distance < 80) {
          const reach = Math.min(3, segment.l / 2);
          const a = Math.max(0, 1 - offsetAlong / reach);
          const b = Math.max(0, 1 - (segment.l - offsetAlong) / reach);
          rightX += a * (segment.ax - rightX) + b * (segment.bx - rightX);
          rightZ += a * (segment.az - rightZ) + b * (segment.bz - rightZ);
        }
        // Only the closing outside lane signals a merge.
        const merging = road.next?.lanes <= j && road.phase + road.length - station < pace * 2.4;
        const signal = merging && (time + (seed % 13) / 16) % 0.76 < 0.38 ? -1 : 0;
        tmp.position.fromArray(p);
        tmp.rotation.set(Math.atan((segment.yb - segment.ya) / segment.l), Math.atan2(-rightZ, rightX), 0, 'YXZ');
        tmp.updateMatrix();
        put(m, tmp.matrix, paints[(seed >>> 20) % paints.length], seed % 16,
          light, brake, station / spec.R, signal);
        spill.add(tmp.matrix, spec, distance, light, brake);
        if (distance < 89 && shadow.count < shadow.instanceMatrix.count)
          shadow.setMatrixAt(shadow.count++, tmp.matrix);
      }
    }
    for (const key of queues.keys()) if (!stopped.has(key)) queues.delete(key);
    for (const m of meshes) upload(m);
    return active;
  };
}

export function parkedFleet(spaces) {
  let seed = 365;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const fleet = new Map(),
    parked = [];
  function add(id, taxi = false, color) {
    const key = id + (taxi ? '-taxi' : '');
    if (!fleet.has(key)) fleet.set(key, { id, taxi, items: [] });
    const paint =
      color ??
      (taxi
        ? taxiPaint[Math.floor(rand() * taxiPaint.length)]
        : id === 'bus'
          ? [0xa42623, 0x5ca7ac, 0xe9a224][Math.floor(rand() * 3)]
          : id === 'zamyad'
            ? 0x1372b4
            : palette[Math.floor(rand() * palette.length)]);
    const item = { id, color: new T.Color(paint), plate: Math.floor(rand() * 16) };
    fleet.get(key).items.push(item);
    return item;
  }
  function park(id, x, z, yaw, taxi = false, color, ground = 0.051) {
    const v = add(id, taxi, color);
    Object.assign(v, { x, z, yaw, ground });
    parked.push(v);
  }
  const blocked = (x, z) =>
    parked.some((v) => {
      const dx = x - v.x,
        dz = z - v.z;
      if (Math.abs(dx) > 7 || Math.abs(dz) > 7) return false;
      const { W, L } = cars[v.id],
        s = Math.sin(v.yaw),
        c = Math.cos(v.yaw);
      return Math.abs(dx * c - dz * s) < W + 0.14 && Math.abs(dz * c + dx * s) < L + 0.14;
    });
  if (spaces) {
    for (const space of spaces) park(...space);
    return { fleet, parked, blocked, add, rand };
  }
  // Leave the intersections, zebra crossings and station entrances clear.
  for (const [i, x] of [
    407, 423, 434, 443, 499, 507, 522, 529, 552, 563, 576, 616, 627, 695, 721, 734, 746, 761, 779, 791,
  ].entries()) {
    const z = x > 592 ? -6.4 - (x - 592) * 0.033 + 2.42 : -1.19 - (x - 409) * 0.026 + 5.25;
    park(
      i === 2 ? 'zamyad' : mix[i % mix.length],
      x,
      z,
      -halfPi - 0.026 + (rand() - 0.5) * 0.045,
      false,
      i === 1 ? 0x277094 : undefined,
    );
  }
  for (const [i, x] of [
    -494, -485, -466, -456, -443, -434, -416, -405, -397, -386, -376, -356,
  ].entries()) {
    const z = 4 - (x + 424) * (x < -424 ? 0.043 : 0.063) - 3.54;
    park(
      i === 2 ? '206' : mix[(i + 2) % mix.length],
      x,
      z,
      halfPi - 0.05 + (rand() - 0.5) * 0.04,
      false,
      i === 7 ? 0x2d8192 : undefined,
    );
  }
  for (let i = 0; i < 18; i++) {
    const x = 489 + 17 * i;
    park(mix[i % mix.length], x, -24.5 - (x - 490) * 0.022 - 4.9, halfPi - 0.026);
  }
  for (const [i, z] of [-269, -282.8, -290].entries()) {
    for (let j = 0; j < 10; j++) {
      if (j === 2 + i || j === 7 - i) continue;
      const id = (i + j) % 3 === 0 ? '405' : 'samand';
      park(
        id,
        40 + j * 3.17,
        z + rand() * 0.45,
        (i === 1 ? Math.PI : 0) + 0.16 + rand() * 0.075,
        true,
        undefined,
        0.146,
      );
    }
  }
  for (let j = 0; j < 9; j++)
    park(j % 3 ? '405' : 'samand', -341 - j * 6.37, -140 - j * 0.49, halfPi + 0.078, true);
  for (let j = 0; j < 9; j++) park('bus', -196 + j * 9, -289, Math.PI + 0.05, false, undefined, 0.145);
  for (let j = 0; j < 6; j++) park('bus', -418 + j * 6, -193, Math.PI + 0.38);

  return { fleet, parked, blocked, add, rand };
}

export function traffic(parent, data, pool, software) {
  const routes = paths(data.roads);
  return streetFleet(parent, pool, software, AZADI, undefined, [
    [routes.loop, 26, -3.22, 10.5],
    [routes.loop, 18, 0, 9.12],
    [routes.outbound, 56, 3.25, 10.1],
    [routes.inbound, 59, 3.25, 9.55],
    [routes.buses, 3, 0, 8.6, true],
  ]);
}
export function streetFleet(parent, pool, software, origin, spaces, streams) {
  const altitude = (x, z) => height(x + origin[0], z + origin[1]);
  const { fleet, parked, blocked, add, rand } = parkedFleet(spaces);
  const spill = lightSpill(parent, software);
  const moving = [];
  function stream(path, count, lane, speed, bus = false) {
    if (!path) return;
    const length = path.getLength(),
      line = [];
    for (let i = 0; i < count; i++) {
      const taxi = !bus && rand() < 0.215;
      const id = bus
        ? 'bus'
        : taxi
          ? rand() > 0.42
            ? '405'
            : 'samand'
          : mix[Math.floor(rand() * mix.length)];
      const v = add(id, taxi, bus ? 0xab2825 : undefined);
      if (bus) v.plate = (v.plate & 12) + (path.getTangentAt(0).x > 0 ? 1 : 0);
      Object.assign(v, {
        path,
        lane,
        speed,
        length,
        travel: (length * (i + 0.1 + rand() * 0.58)) / count,
      });
      line.push(v);
      moving.push(v);
    }
    line.forEach((v, i) => (v.next = line[(i + 1) % count]));
  }
  for (const args of streams) stream(...args);

  for (const f of fleet.values()) {
    const { id, taxi, items } = f;
    const batch = (detail) =>
      instances(parent, trafficModel(id, taxi, detail), pool.material, items.length, true);
    f.near = batch(true);
    f.far = batch(false);
    f.shadow = instances(parent, shadowGeometry(cars[id]), pool.shadow, items.length, false);
  }
  const temp = new T.Object3D();
  function pose(v) {
    const c = Math.cos(v.yaw),
      s = Math.sin(v.yaw);
    const slope = (a, b) => Math.atan((altitude(v.x + a, v.z + b) - altitude(v.x - a, v.z - b)) / 2);
    temp.position.set(v.x, altitude(v.x, v.z) + (v.ground ?? (spaces ? 0.076 : 0.051)), v.z);
    temp.rotation.set(slope(-s, -c), v.yaw, slope(c, -s), 'YXZ');
    temp.updateMatrix();
    return temp.matrix;
  }
  for (const v of parked) v.matrix = pose(v).clone();
  let prev;
  function update(x, z, t, drive) {
    const dt = Math.max(0, Math.min(0.3, (t - (prev ?? t)) * 0.001));
    prev = t;
    const lamps = runningLights(parent);
    spill.mesh.count = 0;
    for (const v of moving) {
      const { path, travel, length, next, lane } = v;
      const u = travel / length,
        p = path.getPointAt(u),
        dir = path.getTangentAt(u);
      // Move in one lane after the exits to clear curbside parking.
      const offset =
        spaces || path.closed || v.id === 'bus'
          ? lane
          : lane * Math.max(0, Math.min(1, (320 - Math.abs(p.x)) / 85));
      v.x = p.x - offset * dir.z;
      v.z = p.z + offset * dir.x;
      v.yaw = Math.atan2(-dir.x, -dir.z);
      const gap = ((next.travel - travel + length) % length) - cars[v.id].L - cars[next.id].L - 1.6;
      let speed = Math.min(v.speed, Math.max(0, gap * 1.35));
      const dx = x - v.x,
        dz = z - v.z;
      const ahead = dir.x * dx + dir.z * dz;
      if (ahead > 0 && Math.abs(dir.z * dx - dir.x * dz) < (drive ? 1.95 : 1.26)) {
        speed = Math.min(speed, Math.max(0, ahead - cars[v.id].L - (drive ? 3.5 : 1.45)) * 1.6);
      }
      // The Azadi approach changes lanes between 235 and 320 m out.
      // Indicate before starting the move; don't signal every road bend.
      v.signal = 0;
      if (!spaces && !path.closed && lane && v.id !== 'bus') {
        const out = Math.sign(p.x * dir.x);
        const r = Math.abs(p.x);
        const change = Math.max(0, Math.min(1, (r - 235) / 5, (320 - r) / 5));
        v.yaw += change * Math.atan((lane * dir.x * Math.sign(p.x)) / 85);
        if (
          r > (out > 0 ? 222 : 235) && r < (out > 0 ? 320 : 333) &&
          (t * 0.001 + v.plate / 16) % 0.76 < 0.38
        ) v.signal = -out;
      }
      const braking = speed < 0.45 || speed < (v.currentSpeed ?? v.speed) - 0.04;
      v.brake = braking ? Math.min(1, (v.brake || 0) + dt * 7) : Math.max(0, (v.brake || 0) - dt * 4);
      v.currentSpeed = speed;
      v.roll = travel / cars[v.id].R;
      v.travel = (travel + dt * speed) % length;
    }
    for (const { near, far, shadow, items } of fleet.values()) {
      near.count = far.count = shadow.count = 0;
      for (const v of items) {
        const d = Math.hypot(x - v.x, z - v.z);
        if (d > (software ? 235 : 365)) continue;
        const m = d < (software ? 29 : 48) ? near : far;
        const matrix = v.matrix || pose(v);
        put(m, matrix, v.color, v.plate, v.matrix ? 0 : lamps, v.brake, v.roll, v.signal);
        if (!v.matrix) spill.add(matrix, cars[v.id], d, lamps, v.brake);
        if (d < 112) shadow.setMatrixAt(shadow.count++, matrix);
      }
      upload(near);
      upload(far);
      upload(shadow);
    }
    upload(spill.mesh);
  }
  return { update, blocked };
}
