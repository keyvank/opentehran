import * as T from './vendor/three.module.min.js';
import { roofTone } from './roof-tones.js';

// XY plane in Three.js: +X east, +Y north, +Z above the map. Packets and
// the router use +Y south. View.scale is metres per CSS pixel at the centre.
const FOV = 40,
  TILE = 2048;
export const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
export class View {
  constructor() {
    this.x = 0;
    this.y = -2200;
    this.scale = 14;
    this.heading = this.pitch = 0;
    this.resize();
  }
  resize() {
    this.w = innerWidth;
    this.h = innerHeight;
    this.focal = this.h / (2 * Math.tan((FOV * Math.PI) / 360));
    this.ratio = Math.min(devicePixelRatio, 2);
  }
  update() {
    this.scale = clamp(this.scale, 0.13, Math.max(50, 54500 / this.w, this.workScale || 0));
    // On the grid the usable centre is beside or above the work panel.
    const dx = (this.workOffset?.[0] || 0) * this.scale;
    const dy = (this.workOffset?.[1] || 0) * this.scale;
    this.x = clamp(this.x, -30200 - dx, 30200 - dx);
    this.y = clamp(this.y, -23600 - dy, 23600 - dy);
    this.c = Math.cos(this.heading);
    this.s = Math.sin(this.heading);
    this.cp = Math.cos(this.pitch);
    this.sp = Math.sin(this.pitch);
  }
  project(x, y, z = 0) {
    const dx = x - this.x,
      dy = y - this.y;
    const along = dx * this.s - dy * this.c;
    const m = this.scale - (along * this.sp + z * this.cp) / this.focal;
    if (m <= 0.001) return [-10000, -10000];
    return [
      this.w / 2 + (dx * this.c + dy * this.s) / m,
      this.h / 2 - (along * this.cp - z * this.sp) / m,
    ];
  }
  ground(x, y) {
    const up = this.h / 2 - y;
    const along = (up * this.scale) / (this.cp + (up * this.sp) / this.focal);
    const right = (x - this.w / 2) * (this.scale - (along * this.sp) / this.focal);
    return [this.x + right * this.c + along * this.s, this.y + right * this.s - along * this.c];
  }
  zoomAt(x, y, scale) {
    const a = this.ground(x, y);
    this.scale = scale;
    this.update();
    const b = this.ground(x, y);
    this.x += a[0] - b[0];
    this.y += a[1] - b[1];
  }
}

// colour, map stroke in px, physical width in m. Index = pack feature type.
const paint = [
  null,
  ['#52575a', 0.75, 2],
  ['#595e64', 1, 4],
  ['#535962', 0.82, 6.5],
  ['#737984', 1.18, 8],
  ['#9299a4', 1.5, 10],
  ['#b2b7c1', 1.95, 12],
  ['#c0c5cd', 2.5, 14],
  ['#cdd1d7', 2.8, 15],
  ['#60646d', 1.9, 25],
  ['#42474d', 1.1, 5],
  ['#244965', 1.6, 8],
  ['#202329'],
  ['#242730'],
  ['#223e36'],
  ['#225171'],
  ['#41464f'],
];
const rgb = paint.map(
  (a) =>
    a &&
    a[0]
      .slice(1)
      .match(/../g)
      .map((s) => parseInt(s, 16) / 255),
);
const order = [12, 13, 14, 15, 11, 10, 9, 1, 2, 3, 4, 5, 6, 7, 8, 16];

function decode(data) {
  const cells = new Map();
  for (let i = 0; i < data.length;) {
    const header = data[i++],
      source = header & 255,
      kind = source === 18 ? 16 : source, // OSM and imagery share the Buildings layer
      extra = header >>> 8;
    const n = data[i++];
    const key = `${Math.floor(data[i] / 4096)},${Math.floor(data[i + 1] / 4096)}`;
    if (!cells.has(key))
      cells.set(
        key,
        Array.from({ length: 17 }, () => []),
      );
    cells.get(key)[kind].push({ xy: data.subarray(i, i + n * 2), extra });
    i += n * 2;
  }
  return [...cells.values()];
}

// Each line is a joined triangle strip. The shader expands its mitres in
// metres or screen pixels, so panning/zooming never rebuilds the network.
function roads(cell, material) {
  let count = 0;
  for (let k = 1; k <= 11; k++) for (const f of cell[k]) count += f.xy.length;
  if (!count) return;
  const pos = new Float32Array(count * 3),
    offset = new Float32Array(count * 2);
  const style = new Uint8Array(count * 3),
    color = new Uint8Array(count * 3);
  const indices = new Uint32Array(count * 3);
  let v = 0,
    j = 0;
  for (const kind of order) {
    if (kind > 11) continue;
    const [r, g, b] = rgb[kind].map((c) => Math.round(c * 255));
    for (const { xy, extra } of cell[kind]) {
      const link = extra && kind !== 9;
      const scale = link ? 0.65 : kind === 9 && extra ? 2 : 1;
      const width = Math.round(paint[kind][1] * scale * 40);
      const meters = paint[kind][2] * scale * 4;
      let ax = 0,
        ay = 0,
        prev = false;
      for (let i = 0; i < xy.length; i += 2) {
        const x = xy[i],
          y = -xy[i + 1];
        let bx = ax,
          by = ay;
        if (i + 2 < xy.length) {
          const dx = xy[i + 2] - x,
            dy = -xy[i + 3] - y;
          const length = Math.sqrt(dx * dx + dy * dy);
          if (!length) continue;
          bx = -dy / length;
          by = dx / length;
        }
        if (!prev) {
          ax = bx;
          ay = by;
        }
        const dot = Math.max(0.45, 1 + ax * bx + ay * by);
        for (let side = -1; side <= 1; side += 2) {
          pos[3 * v] = x;
          pos[3 * v + 1] = y;
          offset[2 * v] = (side * (ax + bx)) / dot;
          offset[2 * v + 1] = (side * (ay + by)) / dot;
          color[3 * v] = r;
          color[3 * v + 1] = g;
          color[3 * v + 2] = b;
          style[3 * v] = width;
          style[3 * v + 1] = meters;
          style[3 * v + 2] = kind;
          v++;
        }
        if (prev) {
          indices[j++] = v - 4;
          indices[j++] = v - 3;
          indices[j++] = v - 2;
          indices[j++] = v - 2;
          indices[j++] = v - 3;
          indices[j++] = v - 1;
        }
        ax = bx;
        ay = by;
        prev = true;
      }
    }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.BufferAttribute(pos, 3));
  geo.setAttribute('offset', new T.BufferAttribute(offset, 2));
  geo.setAttribute('style', new T.BufferAttribute(style, 3));
  geo.setAttribute('tint', new T.BufferAttribute(color, 3, true));
  geo.setIndex(new T.BufferAttribute(indices.subarray(0, j), 1));
  const mesh = new T.Mesh(geo, material);
  mesh.renderOrder = 2;
  return mesh;
}

function surfaces(cell, buildings, material) {
  // Dense detail tiles can contain thousands of roofs. Allocate once and
  // keep integer metre coordinates, rather than copying boxed JS arrays.
  const kinds = buildings ? [16] : [12, 13, 14, 15];
  let corners = 0;
  for (const k of kinds) for (const { xy } of cell[k]) corners += xy.length / 2;
  if (!corners) return;
  const capacity = corners * (buildings ? 5 : 1);
  const pos = new Int16Array(capacity * 3);
  const colors = new Uint8Array(capacity * 3);
  const Index = capacity < 65535 ? Uint16Array : Uint32Array;
  const indices = new Index(corners * (buildings ? 9 : 3));
  let v = 0, j = 0;
  function vertex(x, y, z, c, f = 1) {
    pos[3 * v] = x;
    pos[3 * v + 1] = y;
    pos[3 * v + 2] = z;
    for (let i = 0; i < 3; i++) colors[3 * v + i] = Math.round(c[i] * f * 255);
    v++;
  }
  for (const k of kinds) {
    for (const { xy, extra } of cell[k]) {
      // Keep roof variation under the navigator's dark cartographic tint.
      const color = buildings
        ? roofTone(xy[0], xy[1]).map((v, i) => rgb[k][i] * (0.38 + v / 320))
        : rgb[k];
      const poly = [];
      for (let i = 0; i < xy.length; i += 2) poly.push(new T.Vector2(xy[i], -xy[i + 1]));
      const triangles = T.ShapeUtils.triangulateShape(poly, []);
      const start = v;
      for (const p of poly) vertex(p.x, p.y, extra, color);
      for (const t of triangles) for (const index of t) indices[j++] = index + start;
      if (!buildings) continue;
      for (let i = 0; i < poly.length; i++) {
        const a = poly[i],
          b = poly[(i + 1) % poly.length],
          idx = v;
        const light = 0.56 + 0.2 * Math.cos(Math.atan2(b.y - a.y, b.x - a.x));
        vertex(a.x, a.y, extra, color, light);
        vertex(b.x, b.y, extra, color, light);
        vertex(a.x, a.y, 0, color, light * 0.65);
        vertex(b.x, b.y, 0, color, light * 0.65);
        indices[j++] = idx;
        indices[j++] = idx + 1;
        indices[j++] = idx + 2;
        indices[j++] = idx + 1;
        indices[j++] = idx + 2;
        indices[j++] = idx + 3;
      }
    }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.BufferAttribute(pos.subarray(0, v * 3), 3));
  geo.setAttribute('tint', new T.BufferAttribute(colors.subarray(0, v * 3), 3, true));
  geo.setIndex(new T.BufferAttribute(indices.subarray(0, j), 1));
  const mesh = new T.Mesh(geo, material);
  mesh.renderOrder = buildings ? 3 : 1;
  return mesh;
}

const fragmentShader = `
  varying vec3 vColor;
  void main() { gl_FragColor = vec4(vColor,1.); }`;

function material(buildings, lines) {
  return new T.ShaderMaterial({
    side: T.DoubleSide,
    depthTest: buildings,
    depthWrite: buildings,
    uniforms: { mpp: { value: 1 }, rise: { value: 0 } },
    fragmentShader,
    vertexShader: `
      attribute vec3 tint;
      attribute vec2 offset;
      attribute vec3 style;
      uniform float mpp;
      uniform float rise;
      varying vec3 vColor;
      void main() {
        vec3 p=position;
        vColor=tint;
        ${
          lines
            ? `
          float w=style.x/40.;
          float detail=1.-smoothstep(2.,15.,mpp);
          w *= clamp(pow(13./mpp,.44), .41, 1.62);
          w=max(w*mpp,style.y*.25);
          p.xy+=offset*.5*w;
          if (style.z < 4.) vColor*=1.+detail*.36;
          if (style.z < 5.) vColor*=clamp(1.3-mpp*.018,.58,1.);
        `
            : 'p.z *= rise;'
        }
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,
  });
}

export class CityMap {
  constructor(canvas, view, refresh) {
    this.canvas = canvas;
    this.view = view;
    this.refresh = refresh;
    this.tiles = new Map();
    this.layers = { buildings: true, labels: true, terrain: true };
    this.overview = [];
    this.districts = [];
    this.relief = new Image();
    this.relief.src = '/assets/relief.webp';
    this.altitudes = new Image();
    this.altitudes.src = '/assets/elevation.webp';
    const gl = canvas.getContext('webgl2', { antialias: true, alpha: false });
    if (!gl) {
      this.ctx = canvas.getContext('2d');
      return;
    }
    this.renderer = new T.WebGLRenderer({ canvas, context: gl, antialias: true });
    this.renderer.setClearColor(0x1a1d22);
    this.scene = new T.Scene();
    this.camera = new T.PerspectiveCamera(FOV, 1, 0.5, 200000);
    this.roads = material(false, true);
    this.land = material(false, false);
    this.buildings = material(true, false);
    const map = new T.Texture(this.relief);
    map.colorSpace = T.SRGBColorSpace;
    this.background = new T.Mesh(
      new T.PlaneGeometry(96000, 64000),
      new T.MeshBasicMaterial({ map, depthWrite: false, depthTest: false }),
    );
    this.scene.add(this.background);
    const heights = new T.Texture(this.altitudes);
    heights.colorSpace = T.SRGBColorSpace;
    this.hypsometry = new T.Mesh(
      new T.PlaneGeometry(61440, 48640),
      new T.MeshBasicMaterial({
        map: heights,
        transparent: true,
        opacity: 0.59,
        depthWrite: false,
        depthTest: false,
      }),
    );
    this.hypsometry.visible = false;
    this.scene.add(this.hypsometry);
  }
  async load() {
    const [buffer, districts, poi] = await Promise.all([
      fetch('/api/map').then((r) => r.arrayBuffer()),
      fetch('/api/districts').then((r) => r.json()),
      fetch('/api/poi').then((r) => r.json()),
      this.relief.decode(),
      this.altitudes.decode(),
    ]);
    this.districts = districts;
    this.poi = poi;
    const cells = decode(new Int16Array(buffer));
    if (this.renderer) {
      this.background.material.map.needsUpdate = true;
      this.hypsometry.material.map.needsUpdate = true;
      this.build(cells, false);
    } else this.overview = cells;
    this.refresh();
  }
  build(cells, detail) {
    const meshes = [];
    for (const cell of cells) {
      for (const mesh of [
        roads(cell, this.roads),
        surfaces(cell, detail, detail ? this.buildings : this.land),
      ]) {
        if (mesh) {
          if (detail && mesh.renderOrder === 2) mesh.renderOrder = 1.5;
          this.scene.add(mesh);
          meshes.push(mesh);
        }
      }
    }
    return meshes;
  }
  async tile(x, y, key) {
    const tile = { visible: true, meshes: [], labels: [], cells: [], loading: true };
    this.tiles.set(key, tile);
    try {
      const r = await fetch(`/api/tile/${x}/${y}?buildings=2`);
      if (!r.ok) throw Error(r.status);
      if (r.status === 204) return;
      const buf = await r.arrayBuffer();
      const len = new DataView(buf).getUint32(0, true);
      tile.labels = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, len + 4)));
      const cells = decode(new Int16Array(buf, 4, len / 2));
      if (this.renderer) tile.meshes = this.build(cells, true);
      else tile.cells = cells;
      this.refresh();
    } catch (e) {
      console.warn('Tile unavailable', key, e);
    } finally {
      tile.loading = false;
    }
  }
  details() {
    const v = this.view;
    for (const tile of this.tiles.values()) tile.visible = false;
    if (v.scale <= 4.5) {
      const corners = [
        [0, 0],
        [v.w, 0],
        [0, v.h],
        [v.w, v.h],
      ].map((p) => v.ground(...p));
      const bounds = [0, 1].map((i) => {
        const a = corners.map((p) => p[i]);
        return [Math.floor((Math.min(...a) - 400) / TILE), Math.floor((Math.max(...a) + 400) / TILE)];
      });
      for (let x = bounds[0][0]; x <= bounds[0][1]; x++) {
        for (let y = bounds[1][0]; y <= bounds[1][1]; y++) {
          const key = `${x},${y}`;
          if (this.tiles.has(key)) this.tiles.get(key).visible = true;
          else this.tile(x, y, key);
        }
      }
    }
    for (const [key, t] of this.tiles) {
      for (const mesh of t.meshes)
        mesh.visible = t.visible && (mesh.renderOrder !== 3 || this.layers.buildings);
      if (!t.loading && !t.visible && this.tiles.size > 48) {
        for (const m of t.meshes) {
          this.scene.remove(m);
          m.geometry.dispose();
        }
        this.tiles.delete(key);
      }
    }
  }
  resize() {
    const v = this.view;
    if (this.renderer) {
      this.renderer.setPixelRatio(v.ratio);
      this.renderer.setSize(v.w, v.h, false);
      this.camera.aspect = v.w / v.h;
      this.camera.updateProjectionMatrix();
    } else {
      this.canvas.width = v.w * v.ratio;
      this.canvas.height = v.h * v.ratio;
    }
  }
  draw() {
    const v = this.view;
    v.update();
    this.details();
    if (!this.renderer) return this.fallback();
    const d = v.focal * v.scale;
    // A full grid on a narrow portrait screen can be more than 200 km away.
    const far = Math.max(200000, v.focal * (v.workScale || 0) + 50000);
    if (this.camera.far !== far) {
      this.camera.far = far;
      this.camera.updateProjectionMatrix();
    }
    this.camera.position.set(v.x - d * v.s * v.sp, -v.y - d * v.c * v.sp, d * v.cp);
    this.camera.rotation.set(v.pitch, 0, -v.heading, 'ZXY');
    this.roads.uniforms.mpp.value = v.scale;
    this.buildings.uniforms.rise.value = clamp(1.65 - v.scale * 0.38, 0, 1);
    this.background.visible = this.layers.terrain && this.relief.complete;
    this.hypsometry.visible = this.layers.elevation && this.altitudes.complete;
    this.renderer.render(this.scene, this.camera);
  }
  // Keep the navigator usable on devices where WebGL2 has been disabled.
  fallback() {
    const c = this.ctx,
      v = this.view;
    c.setTransform(v.ratio, 0, 0, v.ratio, 0, 0);
    c.fillStyle = '#1a1d22';
    c.fillRect(0, 0, v.w, v.h);
    c.translate(v.w / 2, v.h / 2);
    c.rotate(-v.heading);
    c.scale(1 / v.scale, 1 / v.scale);
    c.translate(-v.x, -v.y);
    if (this.layers.terrain && this.relief.naturalWidth)
      c.drawImage(this.relief, -48000, -32000, 96000, 64000);
    const cells = [
      ...this.overview,
      ...[...this.tiles.values()].filter((t) => t.visible).flatMap((t) => t.cells),
    ];
    const radius = Math.hypot(v.w, v.h) * v.scale * 0.5 + 700;
    for (const k of order) {
      if (k === 16 && !this.layers.buildings) continue;
      c.fillStyle = c.strokeStyle = paint[k][0];
      c.beginPath();
      for (const cell of cells)
        for (const { xy } of cell[k]) {
          if (xy.length < 40 && (Math.abs(xy[0] - v.x) > radius || Math.abs(xy[1] - v.y) > radius))
            continue;
          c.moveTo(xy[0], xy[1]);
          for (let i = 2; i < xy.length; i += 2) c.lineTo(xy[i], xy[i + 1]);
        }
      if (k >= 12) c.fill();
      else {
        c.lineWidth = Math.max(paint[k][1] * v.scale, paint[k][2]);
        c.stroke();
      }
    }
    if (this.layers.elevation && this.altitudes.naturalWidth) {
      c.globalAlpha = 0.59;
      c.drawImage(this.altitudes, -30720, -24320, 61440, 48640);
      c.globalAlpha = 1;
    }
  }
}
