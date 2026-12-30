import * as T from './vendor/three.module.min.js';
import {
  materials,
  Streets,
  START,
  RING,
  inSquare,
  mesh,
  graphic,
  AZADI,
  Batch,
  inside,
} from './scenery.js';
import { landmarks } from './landmarks.js';
import { district, tours } from './district.js';
import { driveCar, garage } from './cars.js';
import { Drivetrain } from './driving.js';
import { DriverView, supportsCabin } from './cockpits/view.js';
import { grove } from './grove.js';
import { height, elevation, loadTerrain } from './terrain.js';
import { Overpasses, loadBridges } from './bridges.js';
import { Expressways, loadExpressways, project } from './expressways.js';
import { highwayTraffic } from './traffic.js';
import { clamp } from './city.js';
import { $, dist, point, name, icon, approx, esc } from './hud.js';
import { districts, places } from './places.js';
import { squareView, squareAt } from './square-plan.js';
import { citySquares } from './squares.js';
import { chitgar } from './chitgar.js';
import { lakeView, lakeBlocked, nearLake, lakeMap } from './chitgar-plan.js';
import { milad, miladBlocked, miladView } from './milad-plan.js';
import { MiladLift } from './milad-lift.js';
import { regionalBlocked, regionalView, sceneryRegions } from './destinations/regions.js';
import { venueRise } from './venues/index.js';
import { streetCrowd } from './pedestrians.js';
import { driveView } from './ashrafi-plan.js';
import { rampDrives } from './ramp-plan.js';
import { daylight } from './daylight.js';
import { palette } from './architecture.js';
import { Metro } from './metro.js';
import { closestStation } from './transit.js';
import { attractions } from './sights.js';
import { siteView, malls, covers, sites } from './sites.js';
import { tajrish } from './tajrish.js';
import { tajView, marketLane, marketLevel } from './tajrish-plan.js';
import { tarasht } from './tarasht.js';
import { saadat } from './saadat.js';
import { saadatView, saadatLabel, saadatArea } from './saadat-plan.js';
import { velenjak } from './velenjak.js';
import { campuses } from './campuses.js';
import { enghelab } from './enghelab.js';
import { centralStreets } from './cells/central.js';
import { loadGrounds } from './cells/grounds.js';
import { loadShopSigns } from './cells/frontages.js';
import { loadCampusPhotos } from './campus-gates.js';
import { campusView, campusBlocked, campusAt } from './campus-plan.js';
import { velenjakView, velenjakLabel, velenjakBlocked, chamranStops } from './velenjak-plan.js';
import { tarashtView, inLobby, lobbyRise, tarashtBlocked, tower } from './tarasht-plan.js';

async function vehicle(scene, shadow) {
  const buf = await fetch('/assets/car.bin').then((r) => r.arrayBuffer());
  const length = new DataView(buf).getUint32(0, true);
  const data = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, length)));
  let start = 4 + Math.ceil(length / 4) * 4;
  const coat = new T.MeshPhysicalMaterial({
    color: 0xd5090d,
    metalness: 0.5,
    roughness: 0.22,
    clearcoat: 1,
    clearcoatRoughness: 0.1,
  });
  const windows = new T.MeshStandardMaterial({ color: 0x263342, metalness: 0.75, roughness: 0.11 });
  const lights = new T.MeshStandardMaterial({
    color: 0xa70103,
    emissive: 0xd30402,
    roughness: 0.18,
    metalness: 0.4,
  });
  const black = new T.MeshStandardMaterial({ color: 0x15151a, roughness: 0.58, metalness: 0.2 });
  const silver = new T.MeshStandardMaterial({ color: 0xababb1, roughness: 0.27, metalness: 0.85 });
  const gold = new T.MeshStandardMaterial({ color: 0xffb501 });
  const parts = data.map((n) => {
    const obj = new T.Group();
    obj.position.fromArray(n.translation);
    obj.quaternion.fromArray(n.rotation);
    if (n.mesh) {
      const [count, faces] = n.mesh;
      const g = new T.BufferGeometry();
      const array = () => {
        const values = new Int16Array(buf, start, count * 3);
        start += values.byteLength + (values.byteLength % 4);
        return values;
      };
      g.setAttribute(
        'position',
        new T.BufferAttribute(
          Float32Array.from(array(), (x) => x / 8000),
          3,
        ),
      );
      g.setAttribute('normal', new T.BufferAttribute(array(), 3, true));
      g.setIndex(new T.BufferAttribute(new Uint32Array(buf, start, faces * 3), 1));
      start += faces * 12;
      const mat =
        n.name === 'body'
          ? coat
          : n.name === 'glass'
            ? windows
            : n.name === 'lights_red'
              ? lights
              : /chrome|rim|metal|lights|nuts|centre/.test(n.name)
                ? silver
                : n.name === 'brakes'
                  ? lights
                  : /yellow|brake/.test(n.name)
                    ? gold
                    : black;
      mesh(obj, g, mat);
    }
    return obj;
  });
  data.forEach((n, i) => n.children?.forEach((j) => parts[i].add(parts[j])));
  const body = parts[0],
    wheels = parts.filter((_, i) => data[i].name.startsWith('wheel_'));
  scene.add(body);
  const shade = mesh(body, new T.PlaneGeometry(3.7, 7.2), shadow.clone(), 0, 0.012, 0);
  shade.material.opacity = 1;
  shade.rotation.x = -Math.PI / 2;
  const plate = graphic(512, 108, (c, w, h) => {
    c.fillStyle = '#eeeedd';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#224aa2';
    c.fillRect(0, 0, 50, h);
    c.font = 'bold 22px Inter';
    c.fillStyle = '#fff';
    c.fillText('IR', 11, 88);
    c.font = '900 72px Vazir';
    c.fillStyle = '#191920';
    c.fillText('۲۱ ب ۷۶۳', 69, 81);
    c.fillRect(402, 0, 5, h);
    c.font = 'bold 27px Vazir';
    c.fillText('ایران', 421, 30);
    c.font = '900 58px Vazir';
    c.fillText('۱۱', 425, 91);
  });
  mesh(body, new T.PlaneGeometry(0.44, 0.093), new T.MeshBasicMaterial({ map: plate }), 0, 0.712, 2.32);
  return { name: 'Ferrari 458 Italia', body, lights, wheels, R: 0.34, L: 2.27, accel: 9 };
}

function minimap(game) {
  const { x, z, heading: h, streets, state } = game;
  const c = $('radar').getContext('2d');
  const r = 180,
    scale = game.drive ? 0.475 : 0.72;
  c.setTransform(1, 0, 0, 1, r, r);
  c.fillStyle = '#20242e';
  c.fillRect(-r, -r, r * 2, r * 2);
  c.rotate(-h);
  c.scale(scale, scale);
  c.translate(-x, -z);
  c.lineCap = c.lineJoin = 'round';
  const lines = Array.from({ length: 12 }, () => new Path2D());
  for (const t of streets.tiles.values())
    if (t.roads) {
      for (const [a, b, k] of t.roads) {
        if (Math.abs(a[0] - x) > 520 || Math.abs(a[1] - z) > 520) continue;
        lines[k].moveTo(...a);
        lines[k].lineTo(...b);
      }
    }
  c.fillStyle = '#2c5647';
  c.beginPath();
  c.ellipse(-5618, 29, 212, 105, 0, 0, Math.PI * 2);
  c.fill();
  for (let i = 1; i < 12; i++) {
    c.lineWidth = i <= 2 ? 3 : i <= 5 ? 6 : 14;
    c.strokeStyle = i <= 2 ? '#505662' : i <= 5 ? '#808799' : '#c6c7d2';
    c.stroke(lines[i]);
  }
  c.fillStyle = '#229cc4';
  c.beginPath();
  c.arc(-5662.5, 30.3, 10, 0, Math.PI * 2);
  c.fill();
  if (nearLake(x, z, 408)) lakeMap(c);
  if (state.route) {
    c.beginPath();
    c.moveTo(x, z);
    for (let i = game.next; i < state.route.line.length; i++) c.lineTo(...state.route.line[i]);
    c.strokeStyle = '#b178ff';
    c.lineWidth = 9 / scale;
    c.stroke();
  }
  for (const p of [...places, ...game.hud.custom])
    if (dist(point(p), [x, z]) < r / scale) {
      c.beginPath();
      c.fillStyle = '#ffbb67';
      c.arc(p[2], p[3], 8 / scale, 0, 7);
      c.fill();
      c.lineWidth = 3 / scale;
      c.strokeStyle = '#18191b';
      c.stroke();
    }
  c.setTransform(1, 0, 0, 1, r, r);
  c.fillStyle = '#fff';
  c.strokeStyle = '#140f28';
  c.lineWidth = 5;
  c.beginPath();
  c.moveTo(0, -29);
  c.lineTo(22, 22);
  c.lineTo(0, 13);
  c.lineTo(-22, 22);
  c.closePath();
  c.stroke();
  c.fill();
  c.font = 'bold 24px Inter';
  c.textAlign = 'center';
  const nx = -Math.sin(h) * 151,
    ny = -Math.cos(h) * 151 + 7;
  c.strokeText('N', nx, ny);
  c.fillText('N', nx, ny);
}

export class Explore {
  active = false;
  jumpId = 0;
  drive = false;
  x = START[0];
  z = START[1];
  heading = 1.398;
  yaw = 0;
  pitch = 0.224;
  speed = 0;
  keys = new Set();
  cameraMode = 0;
  power = new Drivetrain();
  dirty = true;
  constructor(state, hud, openMap, toast) {
    this.state = state;
    this.hud = hud;
    this.openMap = openMap;
    this.toast = toast;
    this.scene = new T.Scene();
    this.camera = new T.PerspectiveCamera(54, 1, 0.19, 2000);
    const canvas = $('world');
    const context = canvas.getContext('webgl2', {
      antialias: true,
      powerPreference: 'high-performance',
    });
    const info = context.getExtension('WEBGL_debug_renderer_info');
    this.software = !!(
      info && /swiftshader|llvmpipe|software/i.test(context.getParameter(info.UNMASKED_RENDERER_WEBGL))
    );
    this.renderer = new T.WebGLRenderer({ canvas, context, antialias: true });
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = this.software ? T.BasicShadowMap : T.PCFShadowMap;
    this.renderer.shadowMap.autoUpdate = false;
    this.scene.fog = new T.FogExp2(0xf4ddc4, 0.0042);
    this.sun = new T.DirectionalLight(0xffdfad, 2.45);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.setScalar(this.software ? 1024 : 2048);
    Object.assign(this.sun.shadow.camera, {
      left: -65,
      right: 65,
      bottom: -65,
      top: 65,
      near: 0.1,
      far: 300,
    });
    this.sun.shadow.normalBias = 0.075;
    this.sun.shadow.bias = this.software ? -0.0006 : -0.00015;
    this.hemi = new T.HemisphereLight(0xfff7f8, 0xe5c2a8, 1.52);
    this.scene.add(this.sun, this.sun.target, this.hemi);
    this.resize();
  }
  async load() {
    const [assets, roads] = await Promise.all([
      materials(this.scene),
      loadExpressways(),
      loadTerrain(),
      loadBridges(),
      loadGrounds().catch((e) => console.warn('Using original park and lake packets', e)),
      loadShopSigns().catch((e) => console.warn('Shop names unavailable', e)),
    ]);
    this.expressways = new Expressways(this.scene, roads.rows, roads.destinations);
    this.bridges = new Overpasses(this.scene, this.expressways);
    assets.mats.gps = new T.MeshBasicMaterial({
      color: 0xa961ff,
      side: T.DoubleSide,
      transparent: true,
      opacity: 0.83,
      depthWrite: false,
    });
    this.mountains = assets.mountains;
    this.streets = new Streets(
      this.scene,
      () => {
        this.dirty = true;
        this.shadowPoint = null;
      },
      this.expressways,
    );
    const [sports, site, trees] = await Promise.all([
      vehicle(this.scene, assets.mats.shadow),
      landmarks(this.scene, assets, this.software),
      grove(this.scene, this.software),
      this.streets.update(this.x, this.z),
      loadCampusPhotos(),
    ]);
    this.landmarks = site;
    this.trees = trees;
    this.streets.district = await district(this.scene, this.software);
    palette();
    this.expressways.initialize();
    this.metro = new Metro(this);
    [this.light] = await Promise.all([daylight(this), this.metro.load()]);
    this.attractions = attractions(this);
    this.squares = citySquares(this.scene);
    this.chitgar = chitgar(this);
    this.lift = new MiladLift(this);
    this.tajrish = tajrish(this);
    this.tarasht = tarasht(this);
    this.saadat = saadat(this);
    this.velenjak = velenjak(this);
    this.campuses = campuses(this);
    this.enghelab = enghelab(this);
    this.centralStreets = centralStreets(this);
    this.motorists = highwayTraffic(this.scene, this.streets.district.pool, this.software);
    this.fleet = new Map([['ferrari', sports]]);
    this.driver = new DriverView(this);
    this.scene.remove(sports.body);
    this.chooseCar(0);
    this.regions = sceneryRegions(this);
    this.pedestrianStreets = await streetCrowd(this);
    await this.regions.prepare([this.x, this.z]);
    this.car.body.position.set(RING[0], height(...RING) + 0.083, RING[1]);
    this.car.body.rotation.y = -Math.PI / 2;
    this.rememberSurface();
    this.input();
    this.resume();
    requestAnimationFrame((t) => this.tick(t));
  }
  resize() {
    this.camera.aspect = innerWidth / innerHeight;
    this.camera.fov = innerWidth < 710 ? 70 : 60;
    this.camera.updateProjectionMatrix();
    this.pixelRatio = Math.min(1.5, devicePixelRatio);
    this.renderer.setPixelRatio(this.pixelRatio);
    this.renderer.setSize(innerWidth, innerHeight, false);
    this.dirty = true;
  }
  resume() {
    document.body.classList.add('exploring');
    this.active = this.dirty = true;
    this.keys.clear();
    this.speed = 0;
    this.prev = 0;
    this.routeOverlay();
    this.sync();
  }
  routeOverlay() {
    if (this.guide) {
      this.scene.remove(this.guide);
      this.guide.children.forEach((child) => child.geometry.dispose());
    }
    this.next = 0;
    this.guide = new T.Group();
    const r = this.state.route;
    if (!r) return;
    let d = 0;
    this.lengths = [0];
    this.origin = [this.x, this.z];
    for (let i = 1; i < r.line.length; i++) {
      d += dist(r.line[i - 1], r.line[i]);
      this.lengths.push(d);
    }
    this.scene.add(this.guide);
    this.guidePosition = null;
  }
  guideSurface(floor) {
    if (
      !this.state.route ||
      (this.guidePosition &&
        dist([this.x, this.z], this.guidePosition) < 30 &&
        Math.abs(this.guideY - floor) < 2)
    )
      return;
    this.guidePosition = [this.x, this.z];
    this.guideY = floor;
    for (const obj of this.guide.children) obj.geometry.dispose();
    this.guide.clear();
    const batch = new Batch(),
      route = this.state.route.line;
    let a = this.guidePosition,
      y = floor,
      road = this.deck?.segment.bid.id;
    // Sample forward from the occupied deck. A distant route point at an
    // interchange cannot tell us whether the driver is above or below grade.
    for (let i = this.next; i < route.length; i++) {
      const b = route[i],
        l = dist(a, b);
      if (dist(a, this.guidePosition) > 350) break;
      if (l < 0.05) continue;
      const n = Math.ceil(l / 2.5),
        nx = ((b[1] - a[1]) * 0.27) / l,
        nz = ((a[0] - b[0]) * 0.27) / l;
      const edge = ([x, z], h, s) => [x + nx * s, h + 0.17, z + nz * s];
      let before = a;
      for (let j = 1; j <= n; j++) {
        const p = [a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n];
        const deck = this.bridges.surface(...p, y, this.drive, false, road);
        const h = deck?.y ?? height(...p);
        if (Math.abs(h - y) < 1.5)
          batch.quad('gps', edge(before, y, -1), edge(before, y, 1), edge(p, h, 1), edge(p, h, -1));
        y = h;
        road = deck?.segment.bid.id;
        before = p;
      }
      a = b;
    }
    batch.finish(this.guide);
  }
  guidePlayer(p) {
    const el = $('target'),
      { route, dest } = this.state;
    el.hidden = !dest;
    if (!dest) return;
    const goal = point(dest),
      arrival = route?.line.at(-1) || goal;
    let ahead = goal,
      label = name(dest),
      remaining = dist(goal, p);
    if (route) {
      let a = this.origin,
        nearest = Infinity,
        progress = 0;
      for (const [i, b] of route.line.entries()) {
        const x = b[0] - a[0],
          y = b[1] - a[1];
        const t = clamp(((p[0] - a[0]) * x + (p[1] - a[1]) * y) / (x * x + y * y || 1), 0, 1);
        const delta = Math.hypot(a[0] + x * t - p[0], a[1] + y * t - p[1]);
        if (delta < nearest) {
          nearest = delta;
          this.next = i;
          progress = this.lengths[i] - Math.hypot(x, y) * (1 - t);
        }
        a = b;
      }
      const step = route.steps.find((s) => s.at > progress + 4);
      remaining = route.metres - progress + nearest;
      if (step && step.turn !== 'arrive' && step.at - progress < 260) {
        label = step.street;
        remaining = step.at - progress;
      }
      let j = this.next;
      while (j < route.line.length - 1 && this.lengths[j] < progress + 22) j++;
      ahead = route.line[j];
      if (nearest > 55 && !this.rerouting && performance.now() > (this.retryAt || 0)) {
        this.reroute(p, dest);
      }
    }
    const angle = Math.atan2(ahead[0] - p[0], p[1] - ahead[1]) - this.heading - this.yaw;
    el.innerHTML = `<i style="transform:rotate(${angle}rad)">${icon('arrow-up')}</i><span>${esc(label)}</span>${approx(remaining)}`;
    if (dist(p, goal) < 15 || dist(p, arrival) < 10) {
      this.toast(
        dist(p, goal) < 20
          ? 'Waypoint reached'
          : 'End of route · ' + approx(dist(p, goal)) + ' from pin',
      );
      this.state.dest = this.state.route = null;
      this.routeOverlay();
      el.hidden = true;
      this.dirty = true;
    }
  }
  async reroute(p, dest) {
    this.rerouting = true;
    const mode = this.drive ? 'drive' : 'walk';
    try {
      const r = await fetch('/api/route', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ from: p, to: point(dest), mode }),
      });
      if (!r.ok) return;
      const route = await r.json();
      if (this.active && this.state.dest === dest && mode === (this.drive ? 'drive' : 'walk')) {
        this.state.route = route;
        this.routeOverlay();
        this.dirty = true;
      }
    } finally {
      this.rerouting = false;
      this.retryAt = performance.now() + 4000;
    }
  }
  pause() {
    document.body.classList.remove('exploring');
    this.keys.clear();
    this.active = false;
    this.state.player = [this.x, this.z];
    this.state.angle = this.heading;
    this.openMap();
  }
  sync() {
    $('switch').innerHTML =
      icon(this.drive ? 'car-front' : 'person-standing') +
      (this.drive ? 'Exit car' : 'Enter car') +
      '<kbd>F</kbd>';
    $('speedometer').hidden = !this.drive;
    $('action').textContent = this.drive ? 'Drive' : 'Walk';
    $('altkey').textContent = this.drive ? 'Space' : 'Shift';
    $('altact').textContent = this.drive ? 'Brake' : 'Sprint';
    $('compass').hidden = false;
    this.dirty = true;
  }
  chooseCar(index) {
    this.selection = index % garage.length;
    const [id, taxi] = garage[this.selection];
    if (!this.fleet.has(id)) {
      const car = driveCar(this.streets.district.pool, id, taxi);
      this.vehicleFinish(car.body);
      this.fleet.set(id, car);
    }
    const next = this.fleet.get(id);
    if (this.car) {
      next.body.position.copy(this.car.body.position);
      next.body.rotation.copy(this.car.body.rotation);
      this.scene.remove(this.car.body);
    }
    this.car = next;
    this.power.reset();
    if (this.cameraMode === 3 && !supportsCabin(next.id)) this.cameraMode = 0;
    if (this.driver.active) this.driver.load(next.id);
    this.scene.add(next.body);
    $('carName').textContent = next.name;
    this.dirty = true;
  }
  toggle() {
    if (this.metro.inside || this.loading || this.lift.active || this.lift.moving) return;
    if (
      !this.drive &&
      (this.streets.district.shop(this.x, this.z) ||
        sites.some((s) => covers(s, this.x, this.z)) ||
        marketLane(this.x, this.z) ||
        lakeBlocked(this.x, this.z, true) ||
        miladBlocked(this.x, this.z, true) ||
        regionalBlocked(this.x, this.z, true) ||
        tarashtBlocked(this.x, this.z, true) ||
        velenjakBlocked(this.x, this.z, true) ||
        campusBlocked(this.x, this.z, true, inside) ||
        (saadatArea(this.x, this.z) && this.streets.blocked(this.x, this.z, true)))
    ) {
      this.toast('Walk outside to call your car');
      return;
    }
    if (this.drive) {
      for (const side of [-1, 1]) {
        const x = this.x + Math.cos(this.heading) * 1.75 * side,
          z = this.z + Math.sin(this.heading) * 1.75 * side;
        if (!this.streets.blocked(x, z)) {
          this.x = x;
          this.z = z;
          break;
        }
      }
      this.heading += this.yaw;
    } else {
      const p = this.car.body.position;
      if (Math.hypot(p.x - this.x, p.z - this.z) < 6) {
        this.x = p.x;
        this.z = p.z;
        this.heading = -this.car.body.rotation.y;
      } else if (inSquare(this.x, this.z)) {
        [this.x, this.z] = RING;
        this.heading = Math.PI / 2;
        this.toast('Car parked on the Azadi ring road');
      } else this.toast('Car called to your position');
    }
    this.speed = this.yaw = this.pitch = this.cameraMode = 0;
    this.power.reset();
    this.drive = !this.drive;
    this.sync();
    this.followSurface();
    if (this.state.dest && this.active) this.reroute([this.x, this.z], this.state.dest);
  }
  rememberSurface() {
    const { x, z, heading, pitch, yaw, cameraMode, drive, deck } = this;
    if (!deck && this.streets.blocked(x, z, drive)) return;
    this.safeSurface = { x, z, heading, pitch, yaw, cameraMode, drive, deck };
  }
  followSurface() {
    if (this.streets.centered(this.x, this.z)) return;
    this.loadNeighborhood([this.x, this.z]);
  }
  async loadNeighborhood(p) {
    const job = ++this.jumpId;
    this.loading = true;
    try {
      await this.regions.prepare(p);
      if (this.jumpId !== job) return false;
      await this.streets.update(...p);
      // The local builders register their solid surfaces as they load. Do
      // this before jump() validates the landing spot, not on the first frame.
      if (this.jumpId === job) this.centralStreets(...p);
      return this.jumpId === job;
    } catch (error) {
      if (this.jumpId !== job) return false;
      if (!this.metro.inside) {
        Object.assign(this, this.safeSurface);
        this.bridges.update(this.x, this.z);
        this.guidePosition = null;
      }
      this.speed = 0;
      this.keys.clear();
      this.sync();
      this.toast('Street loading failed · returned to safety. Try again.');
      console.warn('Street streaming failed:', error);
      return false;
    } finally {
      if (this.jumpId === job) {
        this.loading = false;
        this.prev = 0;
        this.dirty = true;
      }
    }
  }
  async jump(p, viewpoint) {
    if (!this.loading && !this.metro.inside) this.rememberSurface();
    if (!viewpoint) {
      const s = closestStation(...p);
      const square = squareView(p);
      const region = regionalView(p);
      if (!square && !region && dist(s.door, p) < 2) return this.metro.visit(s);
      viewpoint =
        region ||
        square ||
        lakeView(p) ||
        miladView(p, height) ||
        driveView(p, this.expressways.roads) ||
        campusView(p) ||
        velenjakView(p, this.expressways.roads) ||
        saadatView(p) ||
        tarashtView(p) ||
        tajView(p) ||
        siteView(p);
      if (viewpoint) p = viewpoint.p;
    }
    const azadi = !viewpoint?.grid && dist(p, AZADI) < 35;
    if (azadi) p = START;
    // Keep the old scene (including a live metro platform) until the
    // destination is known to have a complete collision neighborhood.
    if (!(await this.loadNeighborhood(p))) return false;
    this.metro.reset();
    this.lift.reset();
    this.power.reset();
    this.metro.goal = viewpoint?.goal ?? null;
    this.x = p[0];
    this.z = p[1];
    this.heading = -Math.PI / 2;
    this.pitch = this.yaw = this.speed = this.cameraMode = 0;
    this.lens = viewpoint?.lens;
    if (p === START) {
      this.tourIndex = 0;
      this.drive = false;
      this.heading = 1.398;
      this.pitch = 0.224;
      this.car.body.position.set(RING[0], height(...RING) + 0.083, RING[1]);
      this.car.body.rotation.set(0, -Math.PI / 2, 0, 'YXZ');
    }
    this.state.route = this.state.dest = null;
    if (viewpoint) {
      this.drive = !!viewpoint.road;
      this.heading = viewpoint.heading;
      this.pitch = viewpoint.pitch;
    }
    this.resume();
    this.bridges.update(this.x, this.z);
    const surfaceVisit = viewpoint && !viewpoint.road;
    const pinDeck = surfaceVisit
      ? null
      : this.bridges.surface(
          this.x,
          this.z,
          height(...p),
          this.drive && !!viewpoint?.road,
          true,
          viewpoint?.road,
        );
    if (pinDeck?.segment.bid.kind === 'foot') this.drive = false;
    this.sync();
    const arrival = this.streets.arrival(...p);
    if (
      !viewpoint &&
      !pinDeck &&
      p !== START &&
      arrival &&
      (this.drive || this.streets.blocked(...p))
    ) {
      [this.x, this.z, this.heading] = arrival;
    } else if (!pinDeck && this.streets.blocked(...p)) {
      outer: for (let r = 1; r < 70; r += 2)
        for (let a = 0; a < 6.28; a += 0.4) {
          const x = p[0] + Math.cos(a) * r,
            z = p[1] + Math.sin(a) * r;
          if (!this.streets.blocked(x, z)) {
            this.x = x;
            this.z = z;
            break outer;
          }
        }
    }
    this.bridges.update(this.x, this.z);
    this.deck = surfaceVisit
      ? null
      : this.bridges.surface(this.x, this.z, height(this.x, this.z), this.drive, true, viewpoint?.road);
    if (this.deck && !viewpoint) {
      const { dx, dz } = this.deck.segment;
      this.heading = Math.atan2(dx, -dz);
      this.pitch = -0.065;
    }
    this.rememberSurface();
    this.followSurface();
    this.dirty = true;
    return true;
  }
  input() {
    window.addEventListener('keydown', (e) => {
      if (!this.active || $('dialog').open || e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if ([' ', 'arrowleft', 'arrowup', 'arrowright', 'arrowdown'].includes(k)) e.preventDefault();
      this.keys.add(k);
      if (e.repeat) return;
      if (k === 'n') $('sky').click();
      if (k === 't') this.metro.planner();
      if (k === 'x' && !this.lift.action()) this.metro.action();
      if (k === 'j') $('sights').click();
      if (k === 'f') this.toggle();
      if (k === 'g') this.chooseCar(this.selection + 1);
      if (k === 'm' || k === 'escape') this.pause();
      if (k === 'r') this.jump(START);
      if (k === 'v') this.tour();
      if (k === 'b') this.highwayTour();
      if (k === 'c') this.cameraChange();
      if (k === '?') $('gamehelp').click();
    });
    window.addEventListener('keyup', (e) => this.keys.delete(e.key.toLowerCase()));
    window.addEventListener('blur', () => this.keys.clear());
    window.addEventListener('resize', () => this.resize());
    $('world').onpointerdown = (e) => {
      $('world').setPointerCapture(e.pointerId);
      this.drag = [e.clientX, e.clientY];
    };
    $('world').onpointermove = (e) => {
      if (!this.drag) return;
      const dx = e.clientX - this.drag[0],
        dy = e.clientY - this.drag[1];
      this.drag = [e.clientX, e.clientY];
      if (this.driver.active) this.yaw = clamp(this.yaw + dx * 0.0045, -1.32, 1.32);
      else if (this.drive) this.yaw -= dx * 0.006;
      else this.heading += dx * 0.005;
      this.pitch = clamp(this.pitch - dy * 0.004, this.driver.active ? -0.7 : this.drive ? -0.55 : -1.25,
        this.driver.active ? 0.38 : this.drive ? 0.18 : 1.28);
      this.dirty = true;
    };
    $('world').onpointerup = $('world').onpointercancel = () => (this.drag = null);
    for (const b of document.querySelectorAll('#pad button')) {
      b.onpointerdown = (e) => {
        b.setPointerCapture(e.pointerId);
        this.keys.add(b.dataset.key);
      };
      b.onpointerup = b.onpointercancel = () => this.keys.delete(b.dataset.key);
    }
    $('radarButton').onclick = $('gameMap').onclick = () => this.pause();
    $('camera').onclick = () => this.cameraChange();
    $('switch').onclick = () => this.toggle();
    $('garage').onclick = () => this.chooseCar(this.selection + 1);
    $('reset').onclick = () => this.jump(START);
    $('visit').onclick = () => this.tour();
    $('highways').onclick = () => this.highwayTour();
  }
  highwayTour() {
    const stops = [
      [438491179, 132],
      [76886397, 260],
      [375541230, 1160],
      [702903396, 345],
      [689001693, 16],
      [206517478, 220],
      [16774521, 130],
      ...chamranStops,
      [4537377, 651],
      [700864917, 523],
      [37017343, 268],
      ...rampDrives.map(r => [r[4], 36]),
    ];
    const [id, d] = stops[this.roadIndex ?? 0];
    this.roadIndex = ((this.roadIndex ?? 0) + 1) % stops.length;
    const road = this.expressways.roads.get(id);
    const i =
      Math.max(
        0,
        Math.min(
          road.dist.length - 2,
          road.dist.findIndex((x) => x >= d),
        ),
      ) * 3;
    const [x, z, , a, b] = road.line.slice(i, i + 5);
    const heading = Math.atan2(a - x, z - b),
      r = road.lanes % 2 ? 0 : 1.72;
    this.jump([x / 10 + r * Math.cos(heading), z / 10 + r * Math.sin(heading)], {
      heading,
      pitch: 0,
      road: id,
    });
    this.toast(`${road.en} · ${road.fa}`);
  }
  tour() {
    const view = tours[(this.tourIndex = (1 + (this.tourIndex || 0)) % tours.length)];
    this.jump(view.p, view);
    this.toast(`${view.en} · ${view.fa}`);
  }
  cameraChange() {
    this.yaw = this.pitch = 0;
    if (this.drive) {
      const modes = supportsCabin(this.car.id) ? [0, 3, 1, 2] : [0, 1, 2];
      this.cameraMode = modes[(modes.indexOf(this.cameraMode) + 1) % modes.length];
      if (this.driver.active) this.driver.load(this.car.id);
      this.toast(['Chase', 'High chase', 'Hood', 'Driver’s seat · Drag to look around'][this.cameraMode]);
    }
    this.dirty = true;
  }
  simulate(dt) {
    if (this.loading) return;
    if (this.lift.moving) {
      this.lift.advance(dt);
      return;
    }
    if (this.metro.inside) this.metro.advance(dt);
    const k = this.keys,
      forward = Number(k.has('w') || k.has('arrowup')) - Number(k.has('s') || k.has('arrowdown'));
    const turn = Number(k.has('d') || k.has('arrowright')) - Number(k.has('a') || k.has('arrowleft'));
    let sideways = 0;
    if (this.drive) {
      const s = Math.sin(this.heading), c = Math.cos(this.heading);
      const seg = this.deck?.segment;
      const grade = seg ? (seg.yb - seg.ya) / seg.l * (s * seg.dx - c * seg.dz) / seg.l :
        (height(this.x + s, this.z - c) - height(this.x - s, this.z + c)) * 0.5;
      this.power.step(this, dt, forward, turn, k.has(' '), grade);
      if (!this.drag && Math.abs(this.speed) > 0.2) {
        this.yaw *= Math.exp(-dt * 4);
        if (this.driver.active) this.pitch *= Math.exp(-dt * 4);
      }
    } else {
      const pace = k.has('shift') ? 7 : 2.8;
      this.speed = forward * pace;
      this.heading += turn * 2.15 * dt;
      sideways = (Number(k.has('e')) - Number(k.has('q'))) * pace;
    }
    if (!this.speed && !sideways && !turn) return;
    const s = Math.sin(this.heading),
      c = Math.cos(this.heading);
    const dx = (s * this.speed + c * sideways) * dt,
      dz = (-c * this.speed + s * sideways) * dt;
    if (this.metro.inside) return this.metro.move(dx, dz);
    const lead = this.drive ? this.car.L : 0.25,
      dir = this.speed < 0 ? -1 : 1;
    const floor = this.deck?.y ?? height(this.x, this.z);
    if (!this.streets.centered(this.x + dx, this.z + dz)) this.rememberSurface();
    const test = (x, z) => {
      if (this.lift.top) return this.lift.blocked(x, z);
      if (this.bridges.surface(x, z, floor, this.drive)) return false;
      if (this.deck && Math.abs(floor - height(x, z)) > 0.88) return true;
      if (this.deck?.road && this.drive) {
        const s = this.deck.segment,
          q = project(s, x, z);
        if (q.d > 0 && q.d < s.l && !(s.open & (q.r < 0 ? 1 : 2))) return true;
      }
      return (
        (this.drive && inSquare(x, z)) ||
        this.streets.blocked(x + lead * dir * s, z - lead * dir * c, this.drive)
      );
    };
    if (!test(this.x + dx, this.z + dz)) {
      this.x += dx;
      this.z += dz;
    } else if (!this.drive) {
      if (!test(this.x + dx, this.z)) this.x += dx;
      if (!test(this.x, this.z + dz)) this.z += dz;
    } else this.speed = 0;
    this.bridges.update(this.x, this.z);
    this.deck = this.bridges.surface(this.x, this.z, floor, this.drive);
    this.followSurface();
    this.dirty = true;
  }
  updateHud() {
    minimap(this);
    const p = [this.x, this.z];
    let district = 'Tehran',
      min = Infinity;
    for (const [text, x, y] of districts) {
      const d = dist([x, y], p);
      if (d < min) {
        district = text;
        min = d;
      }
    }
    if (dist(p, AZADI) < 340) district = 'Azadi Square';
    else if (dist(p, milad) < 220) district = 'Milad Tower';
    else if (Math.hypot(p[0] - tower.x, p[1] - tower.z) < 78) district = 'Sharif Technology Tower';
    district = velenjakLabel(...p) || saadatLabel(...p) || district;
    district = squareAt(...p, 19)?.name || district;
    if (nearLake(...p)) district = 'Chitgar Lake';
    const campus = campusAt(...p, inside);
    if (campus)
      district = {
        ut: 'University of Tehran',
        aut: 'Amirkabir University',
        sharif: 'Sharif University',
        iust: 'Iran University of Science & Technology',
        tmu: 'Tarbiat Modares',
        alzahra: 'Alzahra University',
        kntu: 'K. N. Toosi',
        atu: 'Allameh Tabataba’i',
      }[campus];
    const bridge = this.deck?.segment.bid;
    let nearest,
      range = 64;
    for (const v of tours) {
      const d = dist(v.p, p);
      if (d < range) {
        range = d;
        nearest = v;
      }
    }
    const shop =
      this.streets.district.shop(...p) ||
      malls.find((s) => covers(s, ...p)) ||
      (marketLane(...p) ? { name: 'Tajrish Bazaar' } : null) ||
      (inLobby(...p) ? { name: 'Sharif Technology Tower' } : null);
    const landmark = sites.find((s) => covers(s, ...p, 36));
    const ramp = bridge?.link && (bridge.destination?.[0] || bridge.destination?.[1]);
    this.lift.hud();
    $('district').textContent =
      this.lift.label ||
      shop?.name ||
      (ramp && `رمپ · ${ramp}`) ||
      (bridge ? bridge.en || bridge.fa || (bridge.link ? 'Interchange ramp' : 'Bridge')
        : nearest?.en || landmark?.name || district);
    $('garage').hidden = $('switch').hidden = !!shop || this.lift.active;
    const grade = (this.deck?.y ?? height(...p)) - height(...p) + this.lift.rise;
    $('elevation').textContent = `${Math.round(elevation(...p) + grade).toLocaleString('en-US')} m ASL`;
    $('speed').textContent = String(Math.round(Math.abs(this.speed) * 3.6)).padStart(3, '0');
    $('gear').textContent = this.power.gear < 0 ? 'R' : this.power.gear;
    $('rev').style.width = `${Math.min(100, this.power.rpm / 70)}%`;
    $('game').classList.toggle('cockpit', this.driver.active);
    const a = (((((this.heading + this.yaw) * 180) / Math.PI) % 360) + 360) % 360;
    $('bearing').textContent = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][Math.round(a / 45) % 8];
    $('degrees').textContent = Math.round(a) + '°';
    this.guidePlayer(p);
  }
  draw() {
    const h = this.heading + this.yaw;
    this.bridges.update(this.x, this.z);
    const floor = this.lift.active ? height(...milad) + 0.212 + this.lift.rise :
      this.deck?.y ?? height(this.x, this.z);
    const look = (angle, amount) =>
      height(this.x + Math.sin(angle) * amount, this.z - Math.cos(angle) * amount);
    const slope = (angle) => Math.atan((look(angle, 1.65) - look(angle, -1.65)) / 3.3);
    let cameraHeight = this.streets.district.shop(this.x, this.z) ? 1.9 : 1.7,
      distance = 0,
      pitch = this.pitch;
    if (!this.drive) cameraHeight += marketLevel(this.x, this.z) + lobbyRise(this.x, this.z)
      + venueRise(this.x, this.z, height);
    if (this.drive) {
      const mobile = innerWidth < 710;
      this.car.body.position.set(this.x, floor + (this.deck?.road ? 0.006 : 0.083), this.z);
      const seg = this.deck?.segment;
      const carPitch = seg
        ? Math.atan(
            ((seg.yb - seg.ya) / seg.l) *
              (seg.dx * Math.sin(this.heading) - seg.dz * Math.cos(this.heading)),
          )
        : slope(this.heading);
      this.car.body.rotation.set(
        carPitch,
        -this.heading,
        seg ? 0 : slope(this.heading + Math.PI / 2),
        'YXZ',
      );
      const long = Math.max(0, this.car.L - 2.35);
      distance = [(mobile ? 7.5 : 6.55) + long, 10 + long, -1.9 - long, 0][this.cameraMode];
      cameraHeight = [this.car.H ? this.car.H + 0.94 : 2.18, 4.7 + long,
        Math.max(1.24, (this.car.H || 0) * 0.74), this.car.H - 0.23][this.cameraMode];
      pitch += [-0.109, -0.255, -0.04, -0.105][this.cameraMode];
      this.driver.slope = carPitch;
      pitch += carPitch * 0.7;
      if (distance > 0) {
        cameraHeight -= Math.sin(this.pitch) * distance;
        distance *= Math.cos(this.pitch);
        // Keep the chase camera on the player's side of nearby walls.
        for (let i = 0.8; i < distance; i += 0.55) {
          const x = this.x - i * Math.sin(h),
            z = this.z + i * Math.cos(h);
          const section = this.deck?.road && this.expressways.surface(x, z, floor, true);
          if (!section && (this.deck?.segment.bid.tunnel || this.streets.blocked(x, z))) {
            distance = i - 0.5;
            if (distance < 3) this.car.body.visible = false;
            break;
          }
        }
      }
    }
    this.car.body.visible = !this.drive || distance > 2.9;
    const near = dist([this.x, this.z], AZADI) < 340;
    if (this.drive || this.speed || this.drag || this.keys.size) this.lens = null;
    const fov = this.driver.active ? (this.camera.aspect < 1 ? 80 : 64) :
      this.lens ? this.lens / Math.min(1, this.camera.aspect) :
      near && !this.drive ? (this.camera.aspect < 1 ? 79 : 55) : innerWidth < 710 ? 70 : 60;
    if (fov !== this.camera.fov) {
      this.camera.fov = fov;
      this.camera.updateProjectionMatrix();
    }
    const underground =
      this.deck?.road && (this.deck.segment.bid.tunnel || floor < height(this.x, this.z) - 0.25);
    if (underground) cameraHeight = Math.min(cameraHeight, 3.54);
    this.camera.position.set(
      this.x - distance * Math.sin(h),
      Math.max(
        floor + cameraHeight - (this.drive ? Math.sin(pitch - this.pitch + 0.109) * distance * 0.64 : 0),
        (underground ? floor : look(h, -distance)) + 0.65,
      ),
      this.z + distance * Math.cos(h),
    );
    if (this.driver.active) {
      // Offset the eye to the driver's left, just behind the steering column.
      this.camera.position.x -= 0.355 * Math.cos(this.heading);
      this.camera.position.z -= 0.355 * Math.sin(this.heading);
    }
    this.camera.rotation.set(pitch, -h, this.driver.active ? -this.car.body.rotation.z : 0, 'YXZ');
    if (!this.shadowPoint || dist(this.shadowPoint, [this.x, this.z]) > 28) {
      this.sun.position.set(this.x - 83, floor + 67, this.z - 55);
      this.sun.target.position.set(this.x, floor, this.z);
      this.shadowPoint = [this.x, this.z];
      this.renderer.shadowMap.needsUpdate = true;
    }
    this.scene.fog.density = near ? 0.0028 : 0.0042;
    this.light(floor, this.deck?.segment.bid.tunnel);
    this.guideSurface(floor);
    this.mountains.position.set(this.x, floor + (near ? -80 : 83), this.z);
    this.streets.district.update(this.x, this.z, performance.now(), this.drive);
    this.inMall = this.attractions(this.x, this.z, performance.now());
    this.squares(this.x, this.z);
    this.inTajrish = this.tajrish(this.x, this.z, performance.now());
    this.inTarasht = this.tarasht(this.x, this.z, performance.now());
    this.inSaadat = this.saadat(this.x, this.z, performance.now());
    this.inVelenjak = this.velenjak(this.x, this.z, performance.now());
    this.inCampus = this.campuses(this.x, this.z, performance.now());
    this.inEnghelab = this.enghelab(this.x, this.z, performance.now());
    this.centralStreets(this.x, this.z);
    this.inRegion = this.regions.draw(this.x, this.z, performance.now());
    this.inCrowd = this.pedestrianStreets(this.x, this.z, performance.now());
    this.inTraffic = this.motorists(
      this.expressways,
      this.x,
      this.z,
      floor,
      performance.now(),
      this.drive,
      this.streets.parking,
    );
    this.trees(this.x, this.z, performance.now(), this.renderer.shadowMap.needsUpdate);
    this.landmarks(this.x, this.z, this.renderer, this.camera, performance.now(), this.lift.rise);
    this.lift.draw();
    this.inChitgar = this.chitgar(this.x, this.z, performance.now());
    this.renderer.render(this.scene, this.camera);
    if (this.driver.active) this.driver.draw(performance.now());
  }
  tick(t) {
    requestAnimationFrame((now) => this.tick(now));
    if (!this.active || $('dialog').open || this.loading) return;
    let delta = Math.min(0.35, (t - (this.prev || t)) / 1000);
    this.prev = t;
    while (delta > 0) {
      const dt = Math.min(0.025, delta);
      this.simulate(dt);
      delta -= dt;
    }
    const moving = this.keys.size || this.drag || this.speed !== 0 || this.lift.moving;
    if (this.software) {
      const target = moving ? Math.min(0.65, 700 / innerWidth) : this.pixelRatio;
      if (this.renderer.getPixelRatio() !== target) {
        this.renderer.setPixelRatio(target);
        this.dirty = true;
      }
    }
    if (
      (this.inTraffic ||
        this.inRegion ||
        this.inCrowd ||
        this.inChitgar ||
        this.inTajrish ||
        this.inTarasht ||
        this.inSaadat ||
        this.inVelenjak ||
        this.inCampus ||
        this.inEnghelab ||
        this.inMall ||
        Math.hypot(this.x + 5606, this.z - 29) < 1050) &&
      t - (this.waterFrame || 0) > (this.software ? 270 : 32)
    ) {
      this.waterFrame = t;
      this.dirty = true;
    }
    if (this.dirty && !this.loading) {
      this.dirty = false;
      if (!this.metro.inside) this.metro.street();
      if (this.metro.inside) {
        this.metro.hud();
        this.metro.render(this.metro, t);
        return;
      }
      this.updateHud();
      this.draw();
    }
  }
}
