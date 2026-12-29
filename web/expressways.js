import * as T from './vendor/three.module.min.js';
import { Batch, inDistrict, mats } from './scenery.js';
import { height } from './terrain.js';
import { boards, buildSection, frame, roadMaterials } from './roadworks.js';
import { medianPlan, hemmatRamps, atJunction } from './ashrafi-plan.js';
import { buildMedian } from './ashrafi.js';
import { roundRamp } from './ramp-plan.js';
import { planSigns } from './guideposts.js';

const CELL = 384;
const key = (x, z) => Math.floor(x / CELL) * 300 + Math.floor(z / CELL);
const clamp = (v, a, b) => Math.max(a, Math.min(v, b));
const bucket = (x, z) => Math.floor(x / 32) * 2048 + Math.floor(z / 32);
const xy = (line, i) => [line[i] / 10, line[i + 1] / 10];
const joint = (p, i) => p[i] + ':' + p[i + 1];

export async function loadExpressways() {
  const [response, signs] = await Promise.all([
    fetch('/assets/expressways.json'), fetch('/assets/ramp-destinations.json'),
  ]);
  if (!response.ok || !signs.ok) throw Error('Missing expressway data');
  return { rows: await response.json(), destinations: await signs.json() };
}

// Cut out the ground under surface pavement and open trenches. Above a
// covered bore the surface remains usable; below a bridge it stays intact.
function cuttings() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 2048;
  const ctx = canvas.getContext('2d', { alpha: false });
  const tex = new T.CanvasTexture(canvas);
  tex.flipY = false;
  tex.generateMipmaps = false;
  tex.minFilter = T.LinearFilter;
  const origin = new T.Vector2();
  for (const material of [
    mats.ground,
    mats.walk,
    mats.street,
    mats.lanePaving,
    mats.joob,
    mats.lines,
    mats.grass,
    mats.roadway,
    mats.sidewalk,
    mats.curb,
    mats.curbo,
    mats.wear,
    mats.ruts,
  ]) {
    const compile = material.onBeforeCompile;
    material.onBeforeCompile = (shader) => {
      compile.call(material, shader);
      shader.uniforms.cutMap = { value: tex };
      shader.uniforms.cutOrigin = { value: origin };
      shader.vertexShader =
        `varying vec2 siteXZ;\n` +
        shader.vertexShader.replace(
          '#include <begin_vertex>',
          `
        #include <begin_vertex>
        siteXZ=(modelMatrix*vec4(position,1.)).xz;`,
        );
      shader.fragmentShader =
        `uniform sampler2D cutMap;uniform vec2 cutOrigin;varying vec2 siteXZ;\n` +
        shader.fragmentShader.replace(
          '#include <clipping_planes_fragment>',
          `
          #include <clipping_planes_fragment>
          vec2 uvCut=(siteXZ-cutOrigin)/1152.;
          if (all(greaterThan(uvCut,vec2(0.))) && all(lessThan(uvCut,vec2(1.))) &&
              texture2D(cutMap,uvCut).r>.45) discard;`,
        );
    };
    const previous = compile.toString();
    material.customProgramCacheKey = () => previous + '-cut';
    material.needsUpdate = true;
  }
  return (x, z, sections, median) => {
    origin.set((Math.floor(x / CELL) - 1) * CELL, (Math.floor(z / CELL) - 1) * CELL);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, 2048, 2048);
    ctx.scale(2048 / 1152, 2048 / 1152);
    ctx.translate(-origin.x, -origin.y);
    ctx.lineJoin = 'round';
    ctx.lineWidth = 0.36;
    ctx.strokeStyle = ctx.fillStyle = '#fff';
    for (const s of sections) {
      if (s.bid.tunnel || s.bid.bridge || s.high > 1.55) continue;
      const p = frame(s),
        w = s.half;
      ctx.beginPath();
      for (const [d, t] of [
        [0, -w],
        [s.l, -w],
        [s.l, w],
        [0, w],
      ]) {
        const [u, , v] = p(d, t);
        ctx.lineTo(u, v);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    for (const [a, b] of median) {
      if (a.lift > 1.55 || b.lift > 1.55) continue;
      ctx.beginPath();
      ctx.moveTo(a.x - a.half, -a.d);
      ctx.lineTo(b.x - b.half, -b.d);
      ctx.lineTo(b.x + b.half, -b.d);
      ctx.lineTo(a.x + a.half, -a.d);
      ctx.fill();
    }
    tex.needsUpdate = true;
  };
}

function tangent(line, i, j) {
  const dx = line[j] - line[i],
    dz = line[j + 1] - line[i + 1],
    l = Math.hypot(dx, dz) || 1;
  return [dx / l, dz / l];
}
function miter(dx, dz, [x, z]) {
  const k = Math.max(1.06, 1 + dx * x + dz * z);
  return [-(dz + z) / k, (dx + x) / k];
}
export function section(road, i) {
  const { line, lanes, link, tunnel } = road;
  const n = line.length;
  const a = xy(line, i),
    b = xy(line, i + 3);
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
  if (l < 0.05) return;
  const low = Math.min(line[i + 2], line[i + 5]) * 0.01;
  const high = Math.max(line[i + 2], line[i + 5]) * 0.01;
  if (
    !link &&
    !tunnel &&
    !road.bridge &&
    high === 0 &&
    low === 0 &&
    inDistrict((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)
  )
    return;
  const [dx, dz] = tangent(line, i, i + 3);
  const prev = i ? tangent(line, i - 3, i) : road.before || [dx, dz];
  const next = i + 6 < n ? tangent(line, i + 3, i + 6) : road.after || [dx, dz];
  const [ax, az] = miter(dx, dz, prev);
  const [bx, bz] = miter(dx, dz, next);
  const ya = height(...a) + line[i + 2] * 0.01 + 0.081;
  const yb = height(...b) + line[i + 5] * 0.01 + 0.081;
  // Allow for tracking on the tight connector curves and for paved
  // shoulders inside both rails. This is also the collision/deck envelope.
  const lane = link ? (lanes === 1 ? 4.8 : 3.8) : road.ashrafi ? 3.19 : road.major ? 3.48 : 3.26;
  const shoulder = link ? 1.6 : road.ashrafi ? 0.52 : tunnel ? 1.013 : road.motorway ? 1.44 : 0.896;
  const half = (lanes * lane) / 2 + shoulder;
  const narrow = road.insideEdge;
  return {
    a,
    b,
    l,
    dx,
    dz,
    ya,
    yb,
    ax,
    az,
    bx,
    bz,
    bid: road,
    bend: prev[0] * next[1] - prev[1] * next[0],
    lane,
    half,
    innerA: narrow?.get(i),
    innerB: narrow?.get(i + 3),
    low,
    high,
    open: 0,
    start: road.dist[i / 3] + road.phase,
    entrance: !i && road.entrance,
    exit: i + 6 === n && road.portal,
    board: null,
  };
}

// On a few tightly spaced OSM vertices the radius is smaller than the
// shoulder offset. Clip only the inside turn before the edge doubles back.
// Both adjoining sections use the very same cross-section at the joint.
function fitBends(road) {
  const limit = (i, sign, factor) => {
    road.insideEdge ??= new Map();
    const edge = road.insideEdge.get(i) || { left: 1, right: 1 };
    const side = sign < 0 ? 'left' : 'right';
    edge[side] = Math.min(edge[side], factor);
    road.insideEdge.set(i, edge);
  };
  for (let i = 0; i < road.line.length - 3; i += 3) {
    const s = section(road, i);
    if (!s) continue;
    const a = (s.dx * s.ax + s.dz * s.az) * s.half;
    const b = -(s.dx * s.bx + s.dz * s.bz) * s.half;
    for (const sign of [-1, 1]) {
      const length = Math.max(0, sign * a) + Math.max(0, sign * b);
      if (length <= 0.96 * s.l) continue;
      if (sign * a > 0) limit(i, sign, 0.96 * s.l / length);
      if (sign * b > 0) limit(i + 3, sign, 0.96 * s.l / length);
    }
  }
}

// Nearest point on a segment. Preserve the sign of the lateral distance:
// positive is the right shoulder in the direction of traffic.
export function project(s, x, z) {
  const u = x - s.a[0],
    v = z - s.a[1];
  const d = clamp(s.dx * u + s.dz * v, 0, s.l);
  return {
    d,
    r: s.dx * v - s.dz * u,
    distance: Math.hypot(u - d * s.dx, v - d * s.dz),
    y: s.ya + ((s.yb - s.ya) * d) / s.l,
  };
}

export class Expressways {
  constructor(scene, rows, destinations = {}) {
    this.scene = scene;
    this.cells = new Map();
    this.rendered = new Map();
    this.roads = new Map();
    const starts = new Map(),
      ends = new Map();
    const joints = new Set();
    for (const row of rows) {
      joints.add(joint(row[7], 0));
      joints.add(joint(row[7], row[7].length - 3));
    }
    for (const [id, flags, lanes, speed, en, fa, exit, raw] of rows) {
      const line = flags & 2 ? roundRamp(raw, joints) : raw;
      const road = {
        id,
        lanes,
        speed,
        en,
        fa,
        exit,
        line,
        kind: 'road',
        major: !!(flags & 1),
        link: !!(flags & 2),
        bridge: !!(flags & 4),
        tunnel: !!(flags & 8),
        twoWay: !!(flags & 16),
        motorway: !!(flags & 32),
        entrance: !!(flags & 64),
        portal: !!(flags & 128),
        sadr: /sadr.*layer/i.test(en),
        ashrafi: en === 'Ashrafi Esfahani Expressway',
        hemmatRamp: hemmatRamps.has(id),
        dist: new Float32Array(line.length / 3),
        phase: 0,
      };
      const n = line.length;
      const from = joint(line, 0),
        to = joint(line, n - 3);
      if (!starts.has(from)) starts.set(from, []);
      if (!ends.has(to)) ends.set(to, []);
      starts.get(from).push(road);
      ends.get(to).push(road);
      for (let i = 0; i < n - 3; i += 3) {
        road.dist[i / 3 + 1] =
          road.dist[i / 3] + Math.hypot(line[i] - line[i + 3], line[i + 1] - line[i + 4]) * 0.1;
        const id = key(line[i] * 0.1, line[i + 1] * 0.1);
        if (!this.cells.has(id)) this.cells.set(id, []);
        this.cells.get(id).push(road, i);
      }
      road.length = road.dist.at(-1);
      this.roads.set(id, road);
    }
    for (const road of this.roads.values()) {
      const { line } = road;
      const atStart = ends.get(joint(line, 0)) || [],
        atEnd = starts.get(joint(line, line.length - 3)) || [];
      const choose = (list) =>
        list.find((r) => r.link === road.link && r.major === road.major) || list[0];
      road.next = choose(atEnd);
      const prev = choose(atStart);
      if (prev) road.before = tangent(prev.line, prev.line.length - 6, prev.line.length - 3);
      if (road.next) road.after = tangent(road.next.line, 0, 3);
      road.merge = atStart.length > 1;
      road.fork = atEnd.length > 1;
    }
    // Continue the station count through ordinary splits, including ones
    // between a bridge and its ramps. Do not follow cycles twice.
    const seen = new Set();
    const roads = [...this.roads.values()];
    const roots = roads.filter((r) => !ends.has(joint(r.line, 0)));
    const priority = (r) => (r.major && !r.link ? 0 : r.major ? 1 : 2);
    // Disconnected loops have no source. Seed them after the through roads
    // so a slip road cannot reset the spacing on a longer carriageway.
    for (const root of [...roots, ...roads].sort((a, b) => priority(a) - priority(b))) {
      let r = root,
        d = 0;
      while (r && !seen.has(r)) {
        seen.add(r);
        r.phase = d;
        r.stream = root.id;
        d += r.length;
        r = r.next;
      }
    }
    planSigns(roads, starts, destinations);
    const pair = [];
    for (const road of roads) {
      if (road.link) fitBends(road);
      if (!road.ashrafi) continue;
      for (let i = 0; i < road.line.length - 3; i += 3) {
        const s = section(road, i);
        if (s) pair.push(s);
      }
    }
    this.busway = medianPlan(pair, frame, key);
  }
  initialize() {
    roadMaterials();
    this.cut = cuttings();
  }
  nearby(x, z) {
    return this.grid?.get(bucket(x, z)) || [];
  }
  obstructed(x, z, clearance = 6, margin = 1.25) {
    // Street tiles can load before the driving grid has been centered.
    const id = key(x, z);
    for (let i = -1; i <= 1; i++)
      for (let j = -1; j <= 1; j++) {
        const data = this.cells.get(id + i * 300 + j) || [];
        for (let n = 0; n < data.length; n += 2) {
          const road = data[n],
            k = data[n + 1],
            p = road.line;
          if (Math.abs(p[k] - x * 10) > 310 || Math.abs(p[k + 1] - z * 10) > 310 || road.tunnel)
            continue;
          const s = section(road, k);
          if (s && s.low < clearance) {
            const q = project(s, x, z);
            if (q.distance < s.half + margin + (road.ashrafi && q.r < 0 ? 6.4 : 0)) return true;
          }
        }
      }
    return false;
  }
  update(x, z) {
    const id = key(x, z);
    if (this.current === id) return;
    this.current = id;
    const visible = new Set();
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) visible.add(id + i * 300 + j);
    for (const [k, t] of this.rendered)
      if (!visible.has(k)) {
        this.scene.remove(t.group);
        const m = t.group.userData.signs;
        if (m) {
          m.material.map.dispose();
          m.material.dispose();
        }
        t.group.children.forEach((c) => c.geometry.dispose());
        this.rendered.delete(k);
      }
    this.sections = [];
    this.median = [];
    this.grid = new Map();
    for (let i = -1; i <= 1; i++)
      for (let j = -1; j <= 1; j++) {
        const k = id + i * 300 + j;
        let tile = this.rendered.get(k);
        if (!tile) {
          const data = this.cells.get(k) || [],
            sections = [];
          for (let n = 0; n < data.length; n += 2) {
            const s = section(data[n], data[n + 1]);
            if (s) sections.push(s);
          }
          tile = { sections, median: this.busway.get(k) || [], group: new T.Group() };
          this.rendered.set(k, tile);
        }
        this.median.push(...tile.median);
        for (const s of tile.sections) {
          this.sections.push(s);
          const pad = s.half + 5;
          for (
            let u = Math.floor((Math.min(s.a[0], s.b[0]) - pad) / 32);
            u <= Math.floor((Math.max(s.a[0], s.b[0]) + pad) / 32);
            u++
          )
            for (
              let v = Math.floor((Math.min(s.a[1], s.b[1]) - pad) / 32);
              v <= Math.floor((Math.max(s.a[1], s.b[1]) + pad) / 32);
              v++
            ) {
              const cell = u * 2048 + v;
              if (!this.grid.has(cell)) this.grid.set(cell, []);
              this.grid.get(cell).push(s);
            }
        }
      }
    for (const tile of this.rendered.values()) {
      if (tile.built) continue;
      const b = new Batch(),
        signs = boards(b, tile.group);
      for (const s of tile.sections) {
        this.edges(s);
        buildSection(b, s, signs, (x, y, z) => this.clear(x, y, z, s));
      }
      for (const pair of tile.median) buildMedian(b, pair, signs);
      b.finish(tile.group);
      signs.finish();
      tile.built = true;
      for (const m of tile.group.children)
        if ([mats.soffit, mats.girder].includes(m.material)) m.castShadow = true;
      this.scene.add(tile.group);
    }
    this.cut(x, z, this.sections, this.median);
  }
  clear(x, y, z, owner = null) {
    return this.nearby(x, z).every((s) => {
      if (s.bid === owner?.bid || s.bid.tunnel) return true;
      const q = project(s, x, z);
      return q.distance > s.half + (s.bid.ashrafi && q.r < 0 ? 6.4 : 1.7) || q.y > y + 1.9;
    });
  }
  edges(s) {
    const road = s.bid;
    const mid = s.start - road.phase + s.l / 2;
    const from = s.start - road.phase;
    const sign = road.boards.find(q => q.d >= from && q.d < from + s.l);
    if (sign) s.board = { ...sign, d: sign.d - from };
    if (road.tunnel) return;
    const p = frame(s);
    for (const side of [-1, 1]) {
      // Check the ends as well as the midpoint where a slip road fans out.
      // A single short length of rail across a merge can otherwise close it.
      const overlap = (road.link || road.merge || road.fork ? [0.12, 0.5, 0.88] : [0.5]).some(t => {
        const [x, y, z] = p(s.l * t, side * s.half);
        return this.nearby(x, z).some((other) => {
          if (other.bid === road || other.bid.tunnel) return false;
          const q = project(other, x, z);
          return q.distance < other.half + 0.53 && Math.abs(q.y - y) < 1.9;
        });
      });
      if (overlap || (side === 1 && ((road.fork && mid > road.length - 19) || (road.merge && mid < 19))))
        s.open |= side === 1 ? 2 : 1;
    }
    if (road.ashrafi && atJunction(-(s.a[1] + s.b[1]) / 2)) s.open = 3;
    if (road.link && !road.bridge && !road.tunnel &&
        ((!road.before && mid < 10) || (!road.next && mid > road.length - 10))) s.open = 3;
    if (s.board) {
      // On very low crossings and open gore tapers mark the pavement
      // instead. Neither support can safely be planted in a merge lane.
      const [x, y, z] = p(s.board.d, 0);
      s.board.paint = s.open === 3 || this.nearby(x, z).some(other => {
        if (other.bid === road) return false;
        const q = project(other, x, z);
        return q.distance < other.half + 0.8 && q.y > y + 2.4 && q.y < y + 9.1;
      });
    }
  }
  surface(x, z, y, drive, spawn = false, preferred) {
    let best = null,
      score = Infinity;
    for (const s of this.nearby(x, z)) {
      const q = project(s, x, z);
      const margin = s.open & (q.r < 0 ? 1 : 2) ? 0 : drive ? 0.84 : 0.19;
      let half = s.half;
      if (s.innerA || s.innerB) {
        const side = q.r < 0 ? 'left' : 'right';
        const t = q.d / s.l;
        half *= (s.innerA?.[side] ?? 1) * (1 - t) + (s.innerB?.[side] ?? 1) * t;
      }
      if (q.distance > Math.max(0.5, half - margin)) continue;
      const delta = Math.abs(q.y - y);
      if (!spawn && delta > (drive ? 0.89 : 0.57)) continue;
      const err = (spawn ? 0 : delta) + q.distance * 0.125 - (s.bid.id === preferred ? 2 : 0);
      if (err < score) {
        score = err;
        best = { y: q.y, segment: s, road: true };
      }
    }
    return best;
  }
}
