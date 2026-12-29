import * as T from './vendor/three.module.min.js';
import { AZADI, Batch, mesh, mats, graphic, lambert, districtPhoto } from './scenery.js';
import { storefronts } from './storefronts.js';
import { traffic } from './traffic.js';
import { motorPool } from './motor-pool.js';
import { streetscape } from './streetscape.js';
import { pedestrians } from './pedestrians.js';
import { groundGroup } from './terrain.js';
import { tulipBeds } from './tulips.js';

const ROOT = '/assets/azadi/';
const distance = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const locations = [
  ['Azadi Tower', 'برج آزادی', -73, 13.6, 1.398, 0.224],
  ['Azadi Avenue', 'خیابان آزادی', 402.9, 8.95, 1.65, 0.018],
  ['Azadi Market', 'بازارچه میدان آزادی', -424.895, -10.12, -0.03, 0.035],
  ['Meydan-e Azadi Metro', 'مترو میدان آزادی', -461, -3.4, -0.8, 0.075],
  ['Azadi Bus Terminal', 'پایانه اتوبوس آزادی', -139, -258, -0.35, 0.055],
  ['Shahid Nazari Taxi Station', 'پایانه شهید نظری', 35, -272.8, 1.56, 0.006],
  ['Azadi Square · East', 'میدان آزادی', 72, -9, -1.403, 0.205],
];
export const tours = locations.map(([en, fa, x, z, heading, pitch]) => ({
  en,
  fa,
  p: [x + AZADI[0], z + AZADI[1]],
  heading,
  pitch,
}));

async function textures() {
  const keys = [
    'asphalt_02',
    'rough_concrete',
    'grey_plaster',
    'painted_metal_shutter',
    'herringbone_pavement_03',
    'balcony',
    'office',
    'tileglass',
    'metro',
    'metro-logo',
    'hall',
    'displays',
    'sky', // also used by the local vehicle reflection probe
  ];
  const maps = Object.fromEntries(
    await Promise.all(keys.map(async key => [key, await districtPhoto(key)])),
  );
  mats.curb = lambert(0xfffdf6, maps.rough_concrete);
  mats.curbo = lambert(0x078858, maps.rough_concrete);
  mats.stucco = lambert(0xe4d5ba, maps.grey_plaster);
  mats.cladding = lambert(0xeeeae5, maps.rough_concrete);
  mats.shutter = lambert(0xd0c8b7, maps.painted_metal_shutter);
  mats.chrome = lambert(0x9ca1a6, maps.rough_concrete);
  mats.iron = lambert(0x353639);
  mats.glass = new T.MeshStandardMaterial({
    color: 0x2d3f48,
    roughness: 0.19,
    metalness: 0.64,
    side: T.DoubleSide,
  });
  mats.canopy = lambert(0x802524);
  mats.rail = lambert(0x196053);
  mats.wear = lambert(0xfaf8ed, maps.rough_concrete);
  mats.roadway = lambert(0xd0d0da, maps.asphalt_02);
  mats.sidewalk = lambert(0xfff7f3, maps.herringbone_pavement_03);
  mats.sidewalk.color.multiplyScalar(3.42);
  for (const key of ['sidewalk', 'roadway']) {
    const mat = mats[key];
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.weather = { value: maps.grey_plaster };
      shader.fragmentShader =
        'uniform sampler2D weather;\n' +
        shader.fragmentShader.replace(
          '#include <color_fragment>',
          `
        #include <color_fragment>
        float coarse=texture2D(weather,vMapUv*.113).g;
        float fine=texture2D(weather,vMapUv*3.09).g;
        diffuseColor.rgb*=clamp(.24+1.26*coarse+.75*fine,.45,1.37);
      `,
        );
    };
  }
  mats.ruts = new T.MeshBasicMaterial({
    transparent: true,
    opacity: 0.37,
    depthWrite: false,
    side: T.DoubleSide,
    map: graphic(256, 128, (c) => {
      const g = c.createLinearGradient(0, 0, 0, 128);
      for (const [stop, alpha] of [
        [0, 0],
        [0.16, 0.22],
        [0.26, 0.62],
        [0.41, 0.03],
        [0.59, 0.03],
        [0.74, 0.56],
        [0.84, 0.19],
        [1, 0],
      ]) {
        g.addColorStop(stop, `rgba(18,16,19,${alpha})`);
      }
      c.fillStyle = g;
      c.fillRect(0, 0, 256, 128);
    }),
  });
  return maps;
}

export function paving(parent, polys, height, material, scale) {
  const indices = [],
    pos = [],
    uv = [];
  for (const rings of polys) {
    const [rim, ...holes] = rings.map((loop) => loop.map((p) => new T.Vector2(...p)));
    const start = pos.length / 3;
    for (const [a, b, c] of T.ShapeUtils.triangulateShape(rim, holes))
      indices.push(start + a, start + c, start + b);
    for (const p of [rim, ...holes].flat()) {
      pos.push(p.x, height, p.y);
      uv.push(p.x / scale, p.y / scale);
    }
  }
  const geo = new T.BufferGeometry();
  geo.setIndex(indices);
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  geo.computeVertexNormals();
  mesh(parent, geo, material);
}

// Keep expensive roadside details local. The road surface, unlike props,
// spans cells so a freshly loaded tile can't leave a crack at its boundary.
function props(data, parent, blocks) {
  const cells = new Map();
  function at(x, z) {
    const a = Math.floor(x / 190),
      b = Math.floor(z / 190),
      key = a + ':' + b;
    if (!cells.has(key))
      cells.set(key, { x: 190 * a + 95, z: 190 * b + 95, b: new Batch(), group: new T.Group() });
    return cells.get(key).b;
  }
  for (const loop of data.kerbs) {
    let d = 0;
    for (let i = 1; i < loop.length; i++) {
      const a = loop[i - 1],
        b = loop[i],
        l = distance(a, b);
      // The Azadi buffer ends in a round cap at the Lotfali Khani clip.
      // Its continuation in Tarasht supplies the two real curb edges.
      if (Math.hypot(a[0] - 456.8, a[1] + 719) < 4.1 &&
          Math.hypot(b[0] - 456.8, b[1] + 719) < 4.1) continue;
      if (
        l < 0.01 ||
        Math.abs(a[0] + 835) < 1 ||
        Math.abs(a[1] - 596) < 1 ||
        Math.abs(a[0] - 1010) < 1 ||
        Math.abs(a[1] + 719) < 1
      )
        continue;
      const geom = at(...a),
        ux = (b[0] - a[0]) / l,
        uz = (b[1] - a[1]) / l;
      const p = (s, w, y) => [a[0] + s * ux - w * uz, y, a[1] + s * uz + w * ux];
      for (let j = 0; j < l;) {
        const n = Math.min(l, j + 1.75 - (d % 1.75) + 0.0001);
        const key = Math.floor(d / 1.75) % 2 ? 'curbo' : 'curb';
        geom.quad(
          key,
          p(j, -0.16, 0.195),
          p(n, -0.16, 0.195),
          p(n, 0.16, 0.195),
          p(j, 0.16, 0.195),
          0.73,
          0.19,
        );
        for (const t of [-0.16, 0.16])
          geom.quad(key, p(j, t, 0.04), p(n, t, 0.04), p(n, t, 0.195), p(j, t, 0.195), 0.73, 0.14);
        d += n - j;
        j = n;
      }
    }
  }
  const lamps = [];
  for (const [path, width, count, cls] of data.roads) {
    if (count < 2) continue;
    let start = 0,
      light = 17;
    for (let k = 1; k < path.length; k++) {
      const a = path[k - 1],
        b = path[k],
        l = distance(a, b);
      if (l < 0.15) continue;
      const batch = at(...a),
        c = (b[0] - a[0]) / l,
        s = (b[1] - a[1]) / l;
      const p = (d, t, y = 0.063) => [a[0] + d * c - t * s, y, a[1] + d * s + t * c];
      const strip = (key, x, t, len, w, y) =>
        batch.quad(key, p(x, t - w, y), p(x + len, t - w, y), p(x + len, t + w, y), p(x, t + w, y));
      const lane = width / count;
      for (let i = 0; i < count; i++) {
        const t = -width / 2 + lane * i;
        strip('ruts', 0, t + lane * 0.5, l, lane * 0.5, 0.054);
        if (!i) continue;
        for (let d = Math.floor(start / 9) * 9 - start; d < l; d += 9) {
          const x = Math.max(d, 0),
            end = Math.min(d + 3.06, l);
          if (end > x) strip('wear', x, t, end - x, 0.072, 0.062);
        }
      }
      if (count >= 3) {
        for (const sign of [-1, 1]) strip('wear', 0, (width / 2 - 0.28) * sign, l, 0.064, 0.06);
        for (; light < start + l; light += 34) {
          const [x, , z] = p(light - start, width / 2 + 1);
          if (blocks.locate(x, z, 2.1) || lamps.some((q) => distance(q, [x, z]) < 14)) continue;
          lamps.push([x, z]);
          batch.box('metal', x, 0.04, z, 0.134, 8.6, 0.134);
          batch.box('iron', x, 0.04, z, 0.25, 0.72, 0.25);
          batch.box(
            'metal',
            x + s * 1.1,
            8.56,
            z - c * 1.1,
            Math.abs(s) * 2.34 + 0.1,
            0.102,
            Math.abs(c) * 2.34 + 0.1,
          );
          batch.box('iron', x + s * 2.35, 8.55, z - c * 2.35, 0.55, 0.13, 0.61);
          batch.box('light', x + s * 2.35, 8.531, z - c * 2.35, 0.46, 0.032, 0.54);
          batch.floor('lampPool', x + s * 2.35, z - c * 2.35, 16, 16, 0.146);
        }
      }
      start += l;
    }
  }
  // BRT median railing along Azadi Avenue.
  for (const side of [-1, 1])
    for (let i = 0; i < 145; i++) {
      const x = 445 + i * 2.6,
        z = -11.2 - (x - 445) * 0.026 + side * 3.55;
      const b = at(x, z);
      b.box(i % 2 ? 'curbo' : 'curb', x, 0.055, z, 2.61, 0.21, 0.38);
      b.box('rail', x - 1.21, 0.23, z, 0.13, 0.97, 0.13);
      for (const y of [0.36, 1.13]) b.box('rail', x, y, z, 2.65, 0.085, 0.087);
      for (let j = 0; j < 7; j++) {
        const a = x - 1.12 + j * 0.316;
        b.quad('rail', [a, 0.39, z], [a + 0.044, 0.39, z], [a + 0.344, 1.14, z], [a + 0.3, 1.14, z]);
      }
    }
  for (const [x, z, n, vertical] of [
    [274, -20, 11],
    [275, 7, 10],
    [399, 1, 11],
    [633, -6, 9],
    [625, -28, 10],
    [-330, 3, 11],
    [-334, 19, 9],
    [-426, 5, 11],
    [-426, 24, 10],
    [13, -108, 10, true],
    [-32, 112, 11, true],
  ]) {
    const b = at(x, z);
    for (let i = 0; i < n; i++) {
      const t = (i - n * 0.5) * 1.12;
      b.floor(
        'wear',
        x + (vertical ? 0 : t),
        z + (vertical ? t : 0),
        vertical ? 4.6 : 0.56,
        vertical ? 0.56 : 4.6,
        0.073,
        1.4,
      );
    }
  }
  streetscape(at);
  for (const cell of cells.values()) {
    cell.b.finish(cell.group);
    delete cell.b;
    parent.add(cell.group);
  }
  return (x, z) => {
    for (const cell of cells.values())
      cell.group.visible = Math.abs(x - cell.x) < 410 && Math.abs(z - cell.z) < 410;
  };
}

function gardens(parent, maps) {
  const b = new Batch();
  mats.bed = lambert(0x714833, maps.grey_plaster);
  const flowers = tulipBeds(parent, b);
  for (const [x, z] of [
    [-25, 5],
    [-25, 3],
    [-25, -5],
    [-25, -3],
    [-17, 10],
    [-17, -10],
    [17, 10],
    [17, -10],
    [0, -21],
    [0, 21],
  ]) {
    b.box('granite', x, 0.067, z, 1.38, 0.13, 0.94);
    b.box('limestone', x, 0.19, z, 1.24, 0.54, 0.79);
    b.box('granite', x, 0.73, z, 1.42, 0.09, 0.96);
    for (let j = 0; j < 12; j++) b.box('limestone', x - 0.61 + j * 0.11, 0.235, z, 0.08, 0.42, 0.86);
    b.floor('shadow', x, z, 2.4, 1.82, 0.094);
    b.tree(x, z, 1.3, 'cypress', 0.79);
  }
  b.finish(parent);
  return flowers;
}

export async function district(scene, software) {
  const [data, maps] = await Promise.all([
    fetch(ROOT + 'district.json').then((r) => r.json()),
    textures(),
    document.fonts.load('bold 56px Vazir', 'آزادی'),
  ]);
  const parent = new T.Group();
  parent.position.set(AZADI[0], 0, AZADI[1]);
  scene.add(parent);
  paving(parent, data.surfaces, 0.05, mats.roadway, 7.3);
  paving(parent, data.walks, 0.122, mats.sidewalk, 3.4);
  const blocks = storefronts(parent, data, maps);
  const flowers = gardens(parent, maps);
  const roadFurniture = props(data, parent, blocks);
  const people = await pedestrians(parent, blocks.sites);
  const pool = motorPool(maps, mats.plane.map);
  const vehicles = traffic(parent, data, pool, software);
  groundGroup(parent, ...AZADI, [
    mats.roadway,
    mats.sidewalk,
    mats.ruts,
    mats.wear,
    mats.tactile,
    mats.lampPool,
    mats.sump,
  ]);
  return {
    pool,
    shop: (x, z) => blocks.locate(x - AZADI[0], z - AZADI[1]),
    blocked: (x, z, drive) => blocks.blocked(x, z, drive) || vehicles.blocked(x, z),
    update(east, south, t, drive) {
      const x = east - AZADI[0],
        z = south - AZADI[1];
      parent.visible = Math.abs(x) < 1550 && Math.abs(z) < 1200;
      if (!parent.visible) return;
      roadFurniture(x, z);
      blocks.update(x, z);
      people(x, z, t);
      vehicles.update(x, z, t, drive);
      flowers(x, z);
    },
  };
}
