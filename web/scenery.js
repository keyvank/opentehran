import * as T from './vendor/three.module.min.js';
import { groundGroup, terrainMesh } from './terrain.js';
import { stations, closestStation } from './transit.js';
import { sites, covers, siteBlocked } from './sites.js';
import { tajLot, tajBlocked } from './tajrish-plan.js';
import { inTarasht, nearTarasht, tarashtLot, tarashtBlocked } from './tarasht-plan.js';
import { saadatArea, saadatBlocked } from './saadat-plan.js';
import { nearVelenjak, velenjakArea, velenjakBlocked, velenjakInfill } from './velenjak-plan.js';
import { campusApron, campusLot, campusBlocked } from './campus-plan.js';
import { coreBlocked, inCore } from './enghelab-plan.js';
import { addSigns } from './cell-atlas.js';
import { frontage, shopSigns } from './cells/frontages.js';
import { house, streetMaterials } from './cells/street-houses.js';
import { roadside } from './cells/roadside.js';
import { verges } from './cells/verges.js';
import { landscape } from './cells/landscape.js';
import { groundPatches, segmented } from './cells/grounds.js';
import { plazaLot, squareAt, squareBlocked } from './square-plan.js';
import { lakeLot, lakeBlocked, inWater } from './chitgar-plan.js';
import { miladLot, miladBlocked } from './milad-plan.js';
import { regionalBlocked, regionalLot } from './destinations/regions.js';

export const AZADI = [-5606, 29];
export const START = [-5679, 42.6];
export const RING = [-5680, 144];
export function inSquare(x, z) {
  return ((x + 5652) / 194) ** 2 + ((z - 30) / 99) ** 2 < 1;
}
export function inDistrict(x, z) {
  const u = x - AZADI[0],
    v = z - AZADI[1];
  return u > -835 && u < 1010 && v > -719 && v < 596;
}
export function replacementBlock(x, z) {
  const u = x - AZADI[0],
    v = z - AZADI[1];
  return (
    (u > 390 && u < 822 && v > -61 && v < 44) ||
    (u > 277 && u < 390 && v > -112 && v < 87) ||
    (u > -495 && u < -360 && v > -102 && v < -8)
  );
}
const WIDTH = [0, 2, 5, 7, 9, 11, 13, 15, 16, 23, 4, 6];
const loader = new T.TextureLoader();
const photos = new Map();
// The generic streets and Azadi district use several of the same 2K
// images. Share the actual GPU texture, not just the browser HTTP cache.
export async function districtPhoto(key) {
  if (!photos.has(key)) {
    photos.set(key, loader.loadAsync(`/assets/azadi/${key}.webp`).then(tex => {
      tex.wrapS = tex.wrapT = T.RepeatWrapping;
      tex.anisotropy = 4;
      tex.colorSpace = T.SRGBColorSpace;
      return tex;
    }));
  }
  return photos.get(key);
}
export const mats = {};
export const mesh = (parent, geometry, material, x = 0, y = 0, z = 0) => {
  const m = new T.Mesh(geometry, material);
  m.position.set(x, y, z);
  m.receiveShadow = true;
  parent.add(m);
  return m;
};
export function texture(canvas) {
  const t = new T.CanvasTexture(canvas);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 4;
  t.wrapS = t.wrapT = T.RepeatWrapping;
  return t;
}
export function graphic(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d'), w, h);
  return texture(c);
}
export function lambert(color, map = null, opts = {}) {
  return new T.MeshLambertMaterial({ color, map, side: T.DoubleSide, ...opts });
}

function facade(style, base) {
  return graphic(512, 512, (c) => {
    c.fillStyle = ['#d2c2a8', '#a69b90', '#c3956a', '#8e9da2'][style];
    c.fillRect(0, 0, 512, 512);
    c.globalCompositeOperation = 'multiply';
    c.globalAlpha = 0.48;
    c.drawImage(base, 0, 0, 512, 512);
    c.globalAlpha = 1;
    c.globalCompositeOperation = 'source-over';
    for (let i = 0; i < 512; i += 16) {
      c.fillStyle = '#422f2820';
      c.fillRect(0, i, 512, 1);
      c.fillRect(i * 4, 0, 1, 512);
    }
    for (let y = 0; y < 512; y += 128) {
      for (let x = 0; x < 512; x += 128) {
        const w = [86, 100, 66, 120][style],
          l = x + (128 - w) / 2;
        c.fillStyle = '#eddfc9';
        c.fillRect(l - 4, y + 12, w + 8, 81);
        c.fillStyle = '#191e22';
        c.fillRect(l, y + 15, w, 75);
        const grad = c.createLinearGradient(0, y + 23, 0, y + 92);
        grad.addColorStop(0, Math.random() > 0.35 ? '#344551' : '#918577');
        grad.addColorStop(0.8, '#65757a');
        grad.addColorStop(1, '#152531');
        c.fillStyle = grad;
        c.fillRect(l + 4, y + 24, w - 7, 63);
        c.fillStyle = '#d2c4ac';
        c.fillRect(x + 63, y + 15, 4, 75);
        c.fillRect(l, y + 36, w, 3);
        c.fillStyle = '#15191da1';
        c.fillRect(l - 4, y + 93, w + 8, 5);
        if (style === 1 || style === 2) {
          c.fillStyle = '#363831';
          for (let j = 0; j < 20; j++) c.fillRect(x + 6 * j, y + 69, 2, 31);
          c.fillRect(x, y + 68, 128, 3);
          c.fillStyle = '#f0e2cc';
          c.fillRect(x, y + 99, 128, 12);
          c.fillStyle = '#190f0c77';
          c.fillRect(x, y + 111, 128, 12);
        }
      }
    }
  });
}

export async function materials(scene) {
  const names = [
    'asphalt_04',
    'grass_ground',
    'marble_01',
    'concrete_pavement',
    'concrete_wall_004',
    'plane',
    'cypress',
    'tochal',
  ];
  const [asphalt, grass, marble, paving, wall, plane, cypress, range] = await Promise.all(
    names.map(async (n) => {
      const tex = await loader.loadAsync(`/assets/${n}.webp`);
      tex.colorSpace = T.SRGBColorSpace;
      tex.anisotropy = 6;
      tex.wrapS = tex.wrapT = T.RepeatWrapping;
      return tex;
    }),
  );
  mats.ground = lambert(0xa1978a, paving);
  mats.street = lambert(0xaaa7ac, asphalt);
  mats.walk = lambert(0xdedbd2, paving);
  mats.grass = lambert(0xb2c56b, grass);
  mats.water = lambert(0x439caa);
  mats.lines = lambert(0xfaf4dd);
  mats.yellow = lambert(0xffbf4a);
  mats.green = lambert(0x008760);
  mats.roof = lambert(0xb8a996, wall);
  mats.metal = lambert(0x58565a);
  mats.light = new T.MeshBasicMaterial({ color: 0xffe6a3, side: T.DoubleSide });
  mats.lampPool = new T.MeshBasicMaterial({
    side: T.DoubleSide,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: T.AdditiveBlending,
    map: graphic(128, 128, (c) => {
      const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
      g.addColorStop(0, '#ffb96a');
      g.addColorStop(0.52, '#d3924b72');
      g.addColorStop(1, '#da864200');
      c.fillStyle = g;
      c.fillRect(0, 0, 128, 128);
    }),
  });
  for (let i = 0; i < 4; i++) mats['wall' + i] = lambert(0xffffff, facade(i, wall.image));
  await streetMaterials(wall);
  for (const [key, map] of Object.entries({ plane, cypress })) {
    mats[key] = lambert(0xdedecc, map, { alphaTest: 0.47 });
  }
  const shade = graphic(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 5, 64, 64, 64);
    g.addColorStop(0, '#1b140ef5');
    g.addColorStop(0.52, '#1b140ea0');
    g.addColorStop(1, '#15141c00');
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  });
  mats.shadow = new T.MeshBasicMaterial({
    map: shade,
    transparent: true,
    opacity: 0.65,
    depthWrite: false,
    side: T.DoubleSide,
  });
  range.wrapS = T.MirroredRepeatWrapping;
  range.wrapT = T.ClampToEdgeWrapping;
  range.repeat.x = 12;
  const mountains = mesh(
    scene,
    new T.CylinderGeometry(1460, 1460, 420, 128, 1, true),
    new T.MeshBasicMaterial({
      map: range,
      side: T.BackSide,
      transparent: true,
      fog: false,
      opacity: 0.78,
    }),
  );
  mountains.renderOrder = -10;
  return { mountains, marble, mats };
}

// Batch static geometry by material, not by building or road.
export class Batch {
  parts = {};
  quad(key, a, b, c, d, u = 1, v = 1, offset = 0) {
    const part = (this.parts[key] ??= { pos: [], uv: [], idx: [] });
    const i = part.pos.length / 3;
    part.pos.push(...a, ...b, ...c, ...d);
    part.uv.push(offset, 0, offset + u, 0, offset + u, v, offset, v);
    part.idx.push(i, i + 1, i + 2, i, i + 2, i + 3);
  }
  floor(key, x, z, w, d, y, repeat = 0) {
    this.quad(
      key,
      [x - w / 2, y, z + d / 2],
      [x + w / 2, y, z + d / 2],
      [x + w / 2, y, z - d / 2],
      [x - w / 2, y, z - d / 2],
      repeat ? w / repeat : 1,
      repeat ? d / repeat : 1,
    );
  }
  box(key, x, y, z, w, h, d) {
    this.floor(key, x, z, w, d, y + h);
    const p = [
      [x - w / 2, z - d / 2],
      [x - w / 2, z + d / 2],
      [x + w / 2, z + d / 2],
      [x + w / 2, z - d / 2],
    ];
    for (let i = 0; i < 4; i++) this.wall(key, p[i], p[(i + 1) % 4], y, h);
  }
  wall(key, [x, z], [a, b], y, h, u = 1, v = 1) {
    this.quad(key, [x, y, z], [a, y, b], [a, y + h, b], [x, y + h, z], u, v);
  }
  tree(x, z, h, kind = 'plane', base = 0) {
    (this.trees ??= []).push([x, z, h, kind, base]);
    this.floor('shadow', x, z, h * 0.87, h * 0.87, Math.max(0.146, base + 0.009));
  }
  // Wide continuous ribbons and lane dividers.
  road(a, b, w, y, kind, lanes = 0) {
    const dx = b[0] - a[0],
      dz = b[1] - a[1],
      l = Math.hypot(dx, dz);
    if (l < 0.01) return;
    const c = dx / l,
      s = dz / l;
    const pt = (d, t, h) => [a[0] + c * d - s * t, h, a[1] + s * d + c * t];
    const strip = (key, t, start, end, half, h, rep = 1) => {
      this.quad(
        key,
        pt(start, t + half, h),
        pt(end, t + half, h),
        pt(end, t - half, h),
        pt(start, t - half, h),
        (end - start) / rep,
        (2 * half) / rep,
      );
    };
    strip(kind, 0, -0.8, l + 0.8, w / 2, y, 5);
    if (lanes) {
      for (const sign of [-1, 1]) strip('lines', sign * (w / 2 - 0.38), 0, l, 0.08, y + 0.01);
      for (let j = 1; j < lanes; j++) {
        for (let i = 0; i < l; i += 8)
          strip('lines', w * (j / lanes - 0.5), i, Math.min(l, i + 3.4), 0.075, y + 0.012);
      }
    }
  }
  finish(parent) {
    if (this.trees) (parent.userData.trees ??= []).push(...this.trees);
    for (const [key, { pos, uv, idx, tint }] of Object.entries(this.parts)) {
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
      g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
      if (tint) g.setAttribute('color', new T.Float32BufferAttribute(tint, 3));
      g.setIndex(idx);
      g.computeVertexNormals();
      const m = mesh(parent, g, mats[key]);
      m.castShadow =
        key.startsWith('wall') ||
        [
          'plane',
          'cypress',
          'cedar',
          'limestone',
          'metal',
          'cladding',
          'office',
          'stucco',
          'canopy',
          'laneStone', 'laneBrick', 'laneOffices', 'laneFlats', 'laneRoof',
        ].includes(key);
    }
  }
}

export function polygon(batch, key, p, y, rep) {
  const poly = p.map(([x, z]) => new T.Vector2(x, z));
  for (const [i, j, k] of T.ShapeUtils.triangulateShape(poly, [])) {
    const data = (batch.parts[key] ??= { pos: [], uv: [], idx: [] });
    for (const n of [i, k, j]) {
      const [x, z] = p[n];
      data.idx.push(data.pos.length / 3);
      data.pos.push(x, y, z);
      data.uv.push(x / rep, z / rep);
    }
  }
}
const square = inSquare;

export function collisionLots(bytes) {
  return parse(bytes, null, true).lots;
}
function parse(bytes, express, lotsOnly = false, saadat, tile) {
  const batch = new Batch(),
    group = new T.Group(),
    lots = [],
    roads = [],
    eligible = [],
    blocks = [],
    fronts = [];
  const doors = stations.filter(
    (s) => s.street && Math.abs(s.door[0] - bytes[2]) < 750 && Math.abs(s.door[1] - bytes[3]) < 750,
  );
  const stationLot = (x, z) =>
    doors.some((s) => Math.abs(s.door[0] - x) < 5.5 && z > s.door[1] - 6 && z < s.door[1] + 11);
  const nearbySites = sites.filter(
    (s) => Math.abs(s.x - bytes[2]) < 1100 && Math.abs(s.z - bytes[3]) < 1100,
  );
  const custom = (x, z) =>
    tarashtLot(x, z) || tajLot(x, z) || nearbySites.some((s) => covers(s, x, z, 2));
  const clear = (x, z) =>
    !stationLot(x, z) && !custom(x, z) && !campusApron(x, z) && !express?.obstructed(x, z) &&
    !squareAt(x, z, 1) && !inWater(x, z) && !regionalBlocked(x, z, true);
  for (let i = 0; i < bytes.length;) {
    const k = bytes[i] & 255,
      h = bytes[i++] >>> 8,
      n = bytes[i++],
      points = [];
    if (!(n >= 2) || i + n * 2 > bytes.length) throw Error('Truncated street geometry');
    if (lotsOnly && k < 16) {
      i += 2 * n;
      continue;
    }
    for (let j = 0; j < n; j++) points.push([bytes[i++], bytes[i++]]);
    const [x, z] = points[0],
      seed = Math.abs(x * 73 + z * 13);
    if (square(x, z) && k !== 7 && k !== 6) continue;
    if (k <= 11) {
      const a = points[0],
        b = points[1],
        w = WIDTH[k] * (h && k < 9 ? 0.73 : 1);
      if (k === 7 || k === 8 || (k < 9 && inDistrict((a[0] + b[0]) / 2, (a[1] + b[1]) / 2))) {
        roads.push([a, b, k]);
        continue;
      }
      batch.road(
        a,
        b,
        w,
        0.024 + k * 0.002,
        k === 1 ? 'walk' : k === 11 ? 'water' : 'street',
        k >= 4 && k < 10 && !velenjakArea(x, z) ? Math.round(w / 3.6) : 0,
      );
      if (k >= 2 && k <= 6 && !inCore(x, z) && !saadatArea(x, z) && !inTarasht(x, z) &&
          !velenjakArea(x, z) && !campusApron(x, z)) {
        roadside(batch, a, b, k, w, seed);
        if (Math.abs(x) > 1020 || Math.abs(z) > 815) eligible.push([a, b, k, w]);
      }
      roads.push([a, b, k]);
      const dx = b[0] - x,
        dz = b[1] - z,
        l = Math.hypot(dx, dz);
      if (
        l > 12 &&
        k >= 4 &&
        k < 9 &&
        !(inTarasht(x, z) && k === 4) &&
        !saadatArea(x, z) &&
        !velenjakArea(x, z) &&
        !inCore(x, z)
      ) {
        const sign = seed % 2 === 0 ? 1 : -1;
        const u = x - (dz / l) * (w * 0.5 + 1) * sign,
          v = z + (dx / l) * (w * 0.5 + 1) * sign;
        if (clear(u, v)) {
          batch.box('metal', u, 0, v, 0.12, 7, 0.12);
          batch.box('light', u, 7, v, 0.55, 0.09, 0.55);
          batch.floor('lampPool', u, v, 15, 15, 0.082);
        }
        if (k < 7 && clear(2 * x - u, 2 * z - v))
          batch.tree(
            x + (dz / l) * (w * 0.5 + 1) * sign,
            z - (dx / l) * (w * 0.5 + 1) * sign,
            6 + (seed % 5),
          );
      }
    } else if (k === 14 || k === 15) {
      if (!segmented(k, points)) polygon(batch, k === 14 ? 'grass' : 'water', points, 0.014, 6);
      if (k === 14 && points.length >= 5 && !saadatArea(x, z)) {
        for (let j = 0; j < points.length; j += 5) {
          const [a, b] = points[j];
          const h = 6 + (Math.abs(a * b) % 7);
          if (
            !square(a, b) &&
            !stationLot(a, b) &&
            !custom(a, b) &&
            !campusApron(a, b) &&
            !squareAt(a, b, 1) &&
            !express?.obstructed(a, b, h + 1, 2.4)
          )
            batch.tree(a, b, h);
        }
      }
    } else if (k >= 16) {
      if (campusLot(points, inside)) {
        if (lotsOnly && k === 16 && !(x === -442 && z === -304) && !tarashtLot(x, z)) lots.push(points);
        continue;
      }
      if (
        replacementBlock(x, z) || miladLot(x, z) || plazaLot(points) || lakeLot(points) || regionalLot(points) ||
        points.some((p) => stationLot(...p)) ||
        doors.some(
          ({ door: [x, z] }) =>
            inside(x, z, points) ||
            // A long wall can cross the approach between two vertices.
            (k !== 16 && inside(x, z + 10, points)),
        )
      )
        continue;
      if (points.some((p) => custom(...p)) || nearbySites.some((s) => inside(s.x, s.z, points)))
        continue;
      if (
        saadat &&
        Math.abs(x + 1566) < 67 &&
        Math.abs(z + 9328) < 65 &&
        points.some((p) => inside(...p, saadat.sites.parsian))
      )
        continue;
      if (k === 17 && velenjakInfill(x, z)) continue;
      // The Vesal filling station is a canopy over open pump lanes.
      if (k === 16 && x === 58 && z === -146) continue;
      lots.push(points);
      if (lotsOnly) continue;
      if (inCore(x, z) && ((x === -29 && z === -144) || (x === -48 && z === -143))) continue;
      if (inTarasht(x, z) || saadatArea(x, z) || velenjakArea(x, z) || inCore(x, z)) {
        blocks.push({
          points,
          h,
          seed,
          mapped: k !== 17,
          saadat: saadatArea(x, z) || inCore(x, z),
          velenjak: velenjakArea(x, z),
        });
        continue;
      }
      fronts.push([points, h, seed, k !== 17]);
      if (k !== 17) continue;
      for (let j = 0; j < n; j++) {
        const a = points[j],
          b = points[(j + 1) % n];
        const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
        batch.wall(
          'wall' + (seed % 4),
          a,
          b,
          0,
          h,
          Math.max(1, Math.round(len / 3)) * 0.25,
          Math.max(1, Math.round(h / 3)) * 0.25,
        );
      }
      polygon(batch, 'roof', points, h, 4);
      if (seed % 2 === 0)
        batch.box('roof', (x + points[2][0]) / 2, h, (z + points[2][1]) / 2, 4, 2, 3);
    }
  }
  if (lotsOnly) return { lots };
  // Road-facing entrances need all the kerbs, including ones later in the packet.
  const signs = [], buildings = new Batch(), street = batch.parts.street?.pos ?? [];
  const bins = indexLots(lots);
  const posts = addSigns(tile.key, group, batch, (x, z) => !inDistrict(x, z) && clear(x, z), mats.metal, roads, lots);
  const walks = [];
  const parking = verges(batch, roads, bins, eligible, (x, z) =>
    clear(x, z) && !posts.some(p => Math.hypot(x - p.x, z - p.z) < 4.5) &&
    !doors.some(s => Math.hypot(x - s.door[0], z - s.door[1]) < 22) &&
    !nearbySites.some(s => covers(s, x, z, 42)) && !inDistrict(x, z), walks);
  for (const [points, h, seed, mapped] of fronts) {
    if (mapped) house(buildings, points, h, seed, street, signs);
    else frontage(batch, points, h, seed, false);
  }
  groundPatches(tile, batch);
  landscape(batch, tile.u, tile.v, roads, lots);
  batch.finish(group);
  groundGroup(group, 0, 0, [
    mats.street, mats.walk, mats.water, mats.grass, mats.lines, mats.lampPool,
    mats.shadow, mats.yellow, mats.green, mats.lanePaving, mats.joob,
  ]);
  // The mapped shells and their shop signs already have absolute elevations.
  buildings.finish(group);
  shopSigns(group, signs);
  return { group, lots, roads, blocks, posts, bins, parking, walks };
}
// A footprint belongs to the packet with its first vertex, but long roofs
// can extend well beyond it. Index the whole box, including negative cells.
function indexLots(lots) {
  const bins = new Map();
  for (const lot of lots) {
    let l = Infinity, r = -Infinity, t = Infinity, b = -Infinity;
    for (const [x, z] of lot) {
      l = Math.min(l, x); r = Math.max(r, x);
      t = Math.min(t, z); b = Math.max(b, z);
    }
    for (let u = Math.floor(l / 32); u <= Math.floor(r / 32); u++) {
      for (let v = Math.floor(t / 32); v <= Math.floor(b / 32); v++) {
        const key = u * 2048 + v;
        if (!bins.has(key)) bins.set(key, []);
        bins.get(key).push(lot);
      }
    }
  }
  return bins;
}

export function inside(x, z, p) {
  let hit = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const a = p[i],
      b = p[j];
    if (a[1] > z !== b[1] > z && x < ((b[0] - a[0]) * (z - a[1])) / (b[1] - a[1]) + a[0]) hit = !hit;
  }
  return hit;
}

export class Streets {
  constructor(scene, onload, express) {
    this.scene = scene;
    this.tiles = new Map();
    this.onload = onload;
    this.express = express;
    this.recenter = terrainMesh(scene, mats.ground);
  }
  centered(x, z) {
    return this.a === Math.floor(x / 384) && this.b === Math.floor(z / 384);
  }
  // Keep the entire old collision/render neighborhood until its replacement
  // is complete. A failed or superseded fetch must not leave cache entries.
  async update(x, z) {
    this.request?.abort();
    if (this.centered(x, z)) return;
    const request = new AbortController();
    this.request = request;
    const timeout = setTimeout(() => request.abort(), 6000);
    const a = Math.floor(x / 384),
      b = Math.floor(z / 384);
    const missing = [],
      next = new Map();
    const dispose = (t) => t.group.traverse((m) => m.geometry?.dispose());
    try {
      for (let u = a - 1; u <= a + 1; u++)
        for (let v = b - 1; v <= b + 1; v++) {
          const key = `${u},${v}`;
          if (this.tiles.has(key)) next.set(key, this.tiles.get(key));
          else missing.push({ key, u, v });
        }
      const cx = a * 384 + 192,
        cz = b * 384 + 192;
      const needed = [];
      if (nearTarasht(cx, cz) && !this.tarashtData) needed.push('tarasht');
      if (saadatArea(cx, cz, 576) && !this.saadatData) needed.push('saadat');
      if (nearVelenjak(cx, cz, 380) && !this.velenjakData) needed.push('velenjak');
      const [packets, areas] = await Promise.all([
        Promise.all(
          missing.map(async ({ u, v }) => {
            const url = `/api/scene/${u}/${v}?buildings=2`;
            const r = await fetch(url, { signal: request.signal });
            if (!r.ok) throw Error(`${url}: ${r.status}`);
            const bytes = new Int16Array(await r.arrayBuffer());
            // Empty cells in the local extract are explicitly served as 204.
            if (!bytes.length && r.status !== 204) throw Error(`Empty response from ${url}`);
            return bytes;
          }),
        ),
        Promise.all(
          needed.map(async (key) => {
            const r = await fetch(`/assets/${key}.json`, { signal: request.signal });
            if (!r.ok) throw Error(`${key}: ${r.status}`);
            return r.json();
          }),
        ),
      ]);
      request.signal.throwIfAborted();
      for (const [i, tile] of missing.entries()) {
        Object.assign(
          tile,
          parse(packets[i], this.express, false, this.saadatData || areas[needed.indexOf('saadat')], tile),
        );
        next.set(tile.key, tile);
      }
      needed.forEach((key, i) => (this[key + 'Data'] = areas[i]));
    } catch (error) {
      request.abort();
      for (const tile of missing) if (tile.group) dispose(tile);
      throw error;
    } finally {
      clearTimeout(timeout);
      if (this.request === request) this.request = null;
    }
    for (const [key, t] of this.tiles)
      if (!next.has(key)) {
        this.scene.remove(t.group);
        dispose(t);
      }
    this.tiles = next;
    this.parking = [...next.values()].flatMap(t => t.parking);
    this.parked = new Map();
    for (const car of this.parking) {
      for (let u = Math.floor((car.x - 3) / 32); u <= Math.floor((car.x + 3) / 32); u++)
        for (let v = Math.floor((car.z - 3) / 32); v <= Math.floor((car.z + 3) / 32); v++) {
          const key = u * 2048 + v;
          if (!this.parked.has(key)) this.parked.set(key, []);
          this.parked.get(key).push(car);
        }
    }
    this.a = a;
    this.b = b;
    this.recenter(a * 384, b * 384);
    for (const tile of missing) this.scene.add(tile.group);
    this.onload();
  }
  blocked(x, z, drive = false) {
    if (Math.abs(x) > 30150 || Math.abs(z) > 23550) return true;
    if (squareBlocked(x, z, drive) || regionalBlocked(x, z, drive)) return true;
    const bank = lakeBlocked(x, z, drive);
    if (bank !== undefined) return bank;
    const site = siteBlocked(x, z, drive);
    if (site !== undefined) return site;
    const taj = tajBlocked(x, z, drive);
    if (taj !== undefined) return taj;
    if (tarashtBlocked(x, z, drive) || this.tarashtParking?.(x, z)) return true;
    if (campusBlocked(x, z, drive, inside)) return true;
    if (coreBlocked(x, z) || this.centralBlocked?.(x, z, drive)) return true;
    if (velenjakBlocked(x, z, drive) || (velenjakArea(x, z) && this.velenjakParking?.(x, z)))
      return true;
    if (
      saadatArea(x, z) &&
      (saadatBlocked(this.saadatData, x, z, drive, inside) || this.saadatParking?.(x, z))
    )
      return true;
    const s = closestStation(x, z);
    if (s) {
      const a = Math.abs(s.door[0] - x),
        b = z - s.door[1];
      if (a < (s.en === 'Tajrish' ? 6.6 : 4.7) && b < 0.5 && b > -6)
        return drive || a > 2.8 || b < -0.09;
    }
    const dx = Math.abs(x + 5606),
      dz = Math.abs(z - 29);
    if (Math.hypot(x + 5662.5, z - 30.3) < 9.96) return true;
    if (dz > 9.6 && dz < 32.4 && dx > Math.max(3, (dz - 10) * 0.55 + 3) && dx < (dz - 9) * 0.5 + 8.6)
      return true;
    if (this.district?.blocked(x - AZADI[0], z - AZADI[1], drive)) return true;
    if (this.district?.shop(x, z)) return false;
    if (miladBlocked(x, z, drive)) return true;
    if (square(x, z)) return false;
    const key = Math.floor(x / 32) * 2048 + Math.floor(z / 32);
    for (const car of this.parked?.get(key) || []) {
      const u = x - car.x, v = z - car.z;
      if (Math.abs(u) > 3 || Math.abs(v) > 3) continue;
      if (Math.abs(u * car.c + v * car.s) < 2.19 && Math.abs(v * car.c - u * car.s) < 0.91)
        return true;
    }
    for (const t of this.tiles.values()) {
      const lots = t.bins.get(key);
      if (lots) for (const lot of lots) if (inside(x, z, lot)) return true;
      for (const post of t.posts || []) {
        const dx = x - post.x, dz = z - post.z;
        if (post.u == null) {
          if (dx * dx + dz * dz < 0.053) return true;
        } else if (Math.abs(dx * post.u + dz * post.v) < 1.33 &&
                   Math.abs(dz * post.u - dx * post.v) < 0.26) return true;
      }
    }
    return false;
  }
  // Choose an unobstructed section of road, aligned with its tangent.
  arrival(x, z) {
    let best = Infinity,
      spawn;
    for (const tile of this.tiles.values())
      for (const [a, b, k] of tile.roads || []) {
        if (k < 2 || k > 8) continue;
        const dx = b[0] - a[0],
          dz = b[1] - a[1],
          l = dx * dx + dz * dz;
        if (l < 1) continue;
        const t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / l));
        const px = a[0] + t * dx,
          pz = a[1] + t * dz;
        const d = Math.hypot(px - x, pz - z);
        if (d < best && !this.blocked(px, pz)) {
          spawn = [px, pz, Math.atan2(dx, -dz)];
          best = d;
        }
      }
    return spawn;
  }
}
