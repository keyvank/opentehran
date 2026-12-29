import * as T from './vendor/three.module.min.js';
import { Batch, mats, graphic } from './scenery.js';
import { height } from './terrain.js';
import { beam } from './architecture.js';
import {
  segments,
  shops,
  passage,
  hall as plan,
  dealers,
  setback,
  marketLevel,
} from './tajrish-plan.js';
import { photo } from './tajrish-materials.js';
import { galleryMaterials, column, windows, galleryEnds } from './tekiyeh.js';
import { produceKit, juiceCounter,greens } from './tajrish-produce.js';
import {provisionKit,spiceStand,preserves,counterTools,trolley} from './tajrish-spices.js';

// Coordinates in the stall frame are distance along the lane, distance
// outwards from the aisle and height above the local grade.
function frame(edge, side = 1) {
  return (d, r, h) => {
    const [x, z] = edge.pt(d, r * side);
    return [x, height(x, z) + marketLevel(x, z) + h, z];
  };
}
function box(b, key, p, d, r, h, w, depth, tall) {
  const a = d - w / 2,
    t = d + w / 2,
    l = r - depth / 2,
    u = r + depth / 2,
    y = h + tall;
  const v = [p(a, l, h), p(t, l, h), p(t, u, h), p(a, u, h)];
  const top = [p(a, l, y), p(t, l, y), p(t, u, y), p(a, u, y)];
  b.quad(key, ...top);
  for (let i = 0; i < 4; i++) {
    const n = (i + 1) % 4;
    b.quad(key, v[i], v[n], top[n], top[i]);
  }
}
function ribbon(b, key, p, a, t, r, y, s, h, u = 1, v = 1) {
  b.quad(key, p(a, r, y), p(t, r, y), p(t, s, h), p(a, s, h), u, v);
}
function sign(b, id, p, a, t, r, y, h, side) {
  photo(b, id, p(a, r, y), p(t, r, y), p(t, r, h), p(a, r, h), side > 0);
}
function cable(b, p, a, t, r, y, sag) {
  let prev = p(a, r, y);
  for (let i = 1; i <= 8; i++) {
    const u = i / 8,
      next = p(a + (t - a) * u, r, y - sag * 4 * u * (1 - u));
    beam(b, 'tajBlack', prev, next, 0.018);
    prev = next;
  }
}

// Instancing is local to short sections of the bazaar. Only nearby fruit,
// crockery and hardware use the close mesh, even from a long axial view.
function details(root, software) {
  const cells = new Map(),
    tmp = new T.Object3D();
  const shapes = {
    fruit: new T.SphereGeometry(1, software ? 7 : 10, software ? 5 : 7),
    banana: new T.TorusGeometry(0.098, 0.021, 5, 9, 2.1),
    bowl: new T.LatheGeometry(
      [
        [0, 0],
        [0.44, 0],
        [0.94, 0.76],
        [1, 0.85],
        [0.99, 0.96],
        [0.88, 0.97],
        [0.87, 0.78],
        [0.37, 0.13],
        [0, 0.13],
      ].map((v) => new T.Vector2(...v)),
      14,
    ),
    bulb: new T.SphereGeometry(1, 9, 6),
    rivet: new T.SphereGeometry(1, 7, 5),
    stem: new T.CylinderGeometry(0.8, 1, 1, 5),
  };
  const skin = graphic(128, 128, (c) => {
    for (let i = 0; i < 128 * 128; i++) {
      const shade = 223 + Math.floor(Math.sin(i * 53.24) * 17 + Math.sin(i * 0.475) * 13);
      c.fillStyle = `rgb(${shade},${shade},${shade})`;
      c.fillRect(i % 128, i >> 7, 1, 1);
    }
  });
  const fruit = new T.MeshStandardMaterial({ roughness: 0.43, map: skin });
  const materials = {
    fruit,
    banana: fruit,
    bowl: mats.tajCopper,
    bulb: mats.tajLit,
    stem: mats.earth,
    rivet: mats.metal,
  };
  const produce = produceKit();
  Object.assign(shapes, produce.shapes);
  Object.assign(materials, produce.materials);
  provisionKit(shapes,materials);
  function add(type, point, scale, col = 0xffffff, rotation = [0, 0, 0]) {
    const u = Math.floor(point[0] / 6),
      v = Math.floor(point[2] / 6),
      key = `${u}:${v}`;
    if (!cells.has(key)) cells.set(key, { x: u * 6 + 3, z: v * 6 + 3, data: {}, meshes: [] });
    const list = (cells.get(key).data[type] ??= []);
    tmp.position.fromArray(point);
    tmp.scale.fromArray(scale);
    tmp.rotation.set(...rotation);
    tmp.updateMatrix();
    list.push([tmp.matrix.clone(), col]);
  }
  function finish() {
    for (const cell of cells.values()) {
      for (const [type, items] of Object.entries(cell.data)) {
        const m = new T.InstancedMesh(shapes[type], materials[type], items.length);
        for (const [j, [matrix, color]] of items.entries()) {
          m.setMatrixAt(j, matrix);
          if (type === 'fruit' || type === 'banana'||type==='herb') m.setColorAt(j, color);
        }
        m.receiveShadow = true;
        m.userData.range =
          type === 'bulb' ? 54 : type === 'stem' ? 8 : type === 'fruit' ? (software ? 10 : 17) : 23;
        root.add(m);
        cell.meshes.push(m);
      }
      delete cell.data;
    }
    return (x, z) => {
      for (const cell of cells.values()) {
        const d = Math.hypot(cell.x - x, cell.z - z);
        for (const m of cell.meshes) m.visible = d < m.userData.range;
      }
    };
  }
  return { add, finish };
}

const goods = [
  [0xb81e22, 18, 0.063, 1.04],
  [0xff8711, 19, 0.054, 1],
  [0xf8d353, 16, 0.049, 1.12],
  [0xff6226, 18, 0.057, 0.85],
  [0xe2d24e, 16, 0.053, 0.97],
  [0x916337, 23, 0.046, 1.17],
  [0xae7542, 20, 0.034, 0.86],
  [0xe8c993, 20, 0.029, 0.77],
  [0xcb9056, 20, 0.03, 0.87],
  [0x622816, 23, 0.034, 1.13],
  [0x931716, 22, 0.031, 1.27],
  [0xba9459, 20, 0.032, 1.19],
  [0x427b26, 24, 0.04, 1.43],
  [0xc82913, 22, 0.052, 0.85],
  [0xca9257, 20, 0.03, 0.8],
  [0xbad541, 16, 0.061, 1.12],
];
function fruitCrate(b, add, p, x, r, y, w, id, random, side, fresh = false) {
  const [color, tile, radius, aspect] = goods[id],
    a = x - w / 2,
    t = x + w / 2;
  const depth = 0.56,
    top = y + 0.2;
  // Open slatted end boards: the recess between the stiles is a handhold.
  box(b,'tajwood',p,x,r+.28,y,w-.02,depth,.065);
  if(fresh){
    for(const z of [r,r+depth]){
      for(const s of [-1,1])box(b,'kraft',p,x+s*(w+.18)/4,z,y+.074,(w-.18)/2,.035,.092);
      box(b,'kraft',p,x,z,y+.163,w,.035,.039);
      const front=side<0?r+depth+.021:r-.021;
      if(z===(side<0?r+depth:r)){
        const l=x-w*.44;
        if(side<0)b.quad('cartonPrint',p(l,front,y+.069),p(l+.15,front,y+.069),p(l+.15,front,y+.158),p(l,front,y+.158));
        else b.quad('cartonPrint',p(l+.15,front,y+.069),p(l,front,y+.069),p(l,front,y+.158),p(l+.15,front,y+.158));
      }
    }
  }
  for (const z of [r, r + depth])
    for (const h of [y + 0.06, y + 0.17]) beam(b, 'brownCrate', p(a, z, h), p(t, z, h), 0.034, 0.061);
  for (const d of [a + 0.023, t - 0.023]) box(b, 'brownCrate', p, d, r + 0.28, y, 0.046, 0.64, 0.27);
  for (let j = 0; !fresh&&j < 3; j++)
    ribbon(
      b,
      'tajBlack',
      p,
      a + 0.05,
      t - 0.05,
      r - 0.007,
      y + 0.035 + j * 0.046,
      r - 0.007,
      y + 0.05 + j * 0.046,
    );
  photo(b, tile, p(a, r, top+.006), p(t, r, top+.006), p(t, r + depth, top+.006), p(a, r + depth, top+.006));
  const count = Math.floor((w - 0.03) / (2 * radius)),
    rows = Math.floor(depth / (radius * 2));
  for (let i = 0; i < count; i++)
    for (let j = 0; j < rows; j++) {
      const u = (i + 0.5) / count,
        v = (j + 0.5) / rows;
      // Fine-grained spices are photographic beds with a broken top layer.
      if (radius < 0.04 && random() < 0.72) continue;
      const size = radius * (0.9 + random() * 0.16),
        h = top+.006 + size * aspect*(0.84 + random() * 0.12);
      const d = a + u * w + (random() - 0.5) * size * 0.29,
        z = r + v * depth;
      const c = new T.Color(color).offsetHSL(
        (random() - 0.5) * 0.045,
        random() * 0.09 - 0.05,
        random() * 0.084 - 0.042,
      );
      c.multiplyScalar(0.72 + 0.7 * random());
      const shape = (fresh && ['anar', 'orange', null, 'persimmon', 'apple', 'plum'][id]) || 'fruit';
      add(shape, p(d, z, h), [size, size * aspect, size], c, [
        random() * 0.15,
        random() * 6,
        random() * 0.12,
      ]);
      if (shape === 'anar' || shape === 'persimmon')
        add(shape === 'anar' ? 'crown' : 'calyx', p(d, z, h + 0.89 * size * aspect), [size, size, size]);
      if (fresh && size > 0.04 && i < count - 1 && j < rows - 1 && (i + j) % 3 !== 0) {
        const q = d + w / (2 * count),
          v = z + depth / (2 * rows),
          y = h + radius * 1.38;
        add(shape, p(q, v, y), [size, size * aspect, size], c);
        if (shape === 'anar' || shape === 'persimmon')
          add(shape === 'anar' ? 'crown' : 'calyx', p(q, v, y + 0.89 * size * aspect), [
            size,
            size,
            size,
          ]);
      }
      if (random() < 0.25 && size > 0.046 && shape === 'fruit')
        add('stem', p(d, z, h + size * aspect), [0.006, 0.025, 0.006], 0xffffff, [0, 0, random() - 0.5]);
    }
  if (random() < 0.46) {
    const v = y + 0.34;
    box(b, 'tajwood', p, x, r + 0.1, y + 0.15, 0.012, 0.014, 0.3);
    photo(
      b,
      id,
      p(x - 0.126, r + 0.05, v),
      p(x + 0.126, r + 0.05, v + 0.016),
      p(x + 0.126, r + 0.1, v + 0.16),
      p(x - 0.126, r + 0.1, v + 0.144),
      side > 0,
      'tajTags',
    );
  }
}
function hanging(b, add, p, x, r, top, random, kind) {
  const y = 2.19 + random() * 0.6;
  box(b, 'iron', p, x, r, y, 0.013, 0.013, top - y);
  if (kind === 0) {
    add('stem', p(x, r, y - 0.075), [0.023, 0.24, 0.023]);
    for (let i = 0; i < 10; i++) {
      const a = i * 2.39;
      add(
        'banana',
        p(x + 0.053 * Math.cos(a), r + 0.054 * Math.sin(a), y - 0.019 * i),
        [1, 1.18, 1],
        new T.Color(0xffce2d).multiplyScalar(0.55 + random() * 0.43),
        [0.34, a, 2.1],
      );
    }
  } else if (kind === 1) {
    for(let i=0;i<24;i++){
      const a=i*.89;
      for(const sign of [-1,1])beam(b,'kraft',p(x+.017*sign*Math.cos(a),r,y+.07-.023*i),p(x+.017*sign*Math.cos(a+.89),r+.011*sign*Math.sin(a),y+.047-.023*i),.008,.009);
    }
    for (let i = 0; i < 27; i++)
      add(
        'fruit',
        p(x + 0.044 * Math.cos(i * 2.39), r + 0.047 * Math.sin(i * 2.39), y - i * 0.017),
        [0.034, 0.046, 0.035],
        new T.Color(i % 3 === 0 ? 0xebddba : 0xf8ecda),
      );
  } else {
    for(let i=0;i<7;i++){
      const point=j=>p(x+.047*Math.cos(j*.61),r,top-.036+.052*Math.sin(j*.61));
      beam(b,'steel',point(i),point(i+1),.01,.012);
    }
    const count=13+Math.floor(random()*12);
    for (let i = 0; i < count; i++)
      add(
        'fruit',
        p(x + 0.04 * Math.cos(i * 2.39), r + 0.04 * Math.sin(i * 2.39), y - i * 0.025),
        [0.019, 0.079, 0.023],
        new T.Color(0xce2515),
        [Math.sin(i) * 0.56, 0, 0.33],
      );
  }
}

function light(b, add, p, x, r, ceiling, y) {
  box(b, 'tajBlack', p, x, r, y, 0.014, 0.014, ceiling - y);
  box(b, 'ivory', p, x, r, y - 0.067, 0.062, 0.1, 0.092);
  add('bulb', p(x, r, y - 0.132), [0.067, 0.084, 0.067]);
  for (const s of [-1, 1])
    b.quad(
      'tajGlow',
      p(x - 0.49, r - 0.43 * s, y - 0.68),
      p(x + 0.49, r + 0.43 * s, y - 0.68),
      p(x + 0.49, r + 0.43 * s, y + 0.42),
      p(x - 0.49, r - 0.43 * s, y + 0.42),
    );
  ribbon(b, 'tajPool', p, x - 1.6, x + 1.6, r - 2.67, 0.208, r + 0.97, 0.208);
}

function scale(b, p, x, r, y) {
  box(b, 'ivory', p, x, r, y, 0.54, 0.39, 0.148);
  box(b, 'tajBlack', p, x, r - 0.202, y + 0.034, 0.45, 0.023, 0.086);
  box(b, 'steel', p, x, r, y + 0.15, 0.59, 0.46, 0.046);
  box(b, 'metal', p, x + 0.188, r + 0.15, y + 0.18, 0.034, 0.044, 0.42);
  box(b, 'iron', p, x + 0.07, r + 0.14, y + 0.58, 0.42, 0.12, 0.16);
  for (let i = 0; i < 3; i++)
    box(b, 'green', p, x - 0.049 + i * 0.116, r + 0.07, y + 0.61, 0.09, 0.024, 0.085);
}
function fascia(b, p, w, k, kind, side) {
  const id = [k % 4, 4 + (Math.floor(k / 2) % 4), 8 + (k % 2), 10 + (k % 2), 12 + (k % 2), 12][kind];
  const lit = k % 3 === 0;
  const face = (material, id, a, width, r, y, h) => {
    photo(
      b,
      id,
      p(a, r, y),
      p(a + width, r, y),
      p(a + width, r, y + h),
      p(a, r, y + h),
      side > 0,
      material,
    );
  };
  const margin = 0.15,
    width = w - margin * 2;
  // Mortar bed behind the original painted tiles, with two narrow returns.
  box(b, 'tajslab', p, w / 2, 3.126, 2.95, width, 0.202, 0.847);
  const size = Math.min(0.69, (width - 0.53) / 4.3),
    span = size * 4.3;
  const x = (w - span) / 2;
  sign(b, 8 + (k % 3), p, x, w - x, 3.013, 3.36 - size / 2, 3.36 + size / 2, side);
  for (const u of [margin, w - x + 0.015]) {
    const end = u + x - margin - 0.015;
    for (let i = 0; i < 2; i++)
      sign(b, 12, p, u, end, 3.012, 3.016 + i * 0.352, 3.349 + i * 0.352, side);
  }
  for (const d of [margin, x, w - x, w - margin])
    box(b, 'ivory', p, d, 2.986, 2.997, 0.035, 0.086, 0.74);
  if (kind === 5) {
    face('oldShop', id, 0.27, w - 0.54, 2.93, 3.1, 0.52);
    return;
  }
  const sw = Math.min(width - 0.16, lit ? 2.16 : 2.63),
    h = sw / 4.86;
  box(b, lit ? 'chrome' : 'iron', p, w / 2, 3.126, 2.81 - h, sw + 0.083, lit ? 0.35 : 0.18, h + 0.08);
  const r = lit ? 2.932 : 3.027;
  face(lit ? 'acrylicShop' : 'enamelShop', id, (w - sw) / 2, sw, r, 2.85 - h, h);
  for (const d of [(w - sw) / 2 + 0.076, (w + sw) / 2 - 0.076]) {
    box(b, 'steel', p, d, r - 0.02, 2.8, 0.033, 0.043, 0.033);
    box(b, 'iron', p, d, 3.14, 2.87, 0.031, 0.042, 0.118);
  }
}
function stall(b, add, p, w, k, side, hall, random) {
  const a = 0.09,
    t = w - 0.09,
    m = w / 2;
  const kind = hall ? [0, 1, 0, 2, 0][k % 5] : [0, 2, 3, 1, 4, 0, 3, 4, 1, 2, 0, 5][k % 12];
  const fruit = kind === 0,
    spice = kind === 1;
  const back = hall ? 5.28 : 4.7;
  sign(b, [4, 3, 0, 1, 2, 7][kind], p, a, t, back, 0.18, 2.89, side);
  ribbon(b, 'tajwood', p, 0, w, back, 2.91, 2.89, 3.16, 2, 1);
  for (const x of [a, t]) {
    b.quad('tajbrick', p(x, 3, 0.18), p(x, back, 0.18), p(x, back, 3.15), p(x, 3, 3.15), 1, 1.32);
    if (kind !== 5) {
      for (const s of [-1, 1])
        for (let j = 0; j < 3; j++) {
          const low = 0.87 + j * 0.64,
            high = low + 0.61;
          const detail = [
            [19, 22, 17],
            [3, 20, 7],
            [0, 26, 0],
            [1, 27, 6],
            [2, 7, 25],
          ][kind][(k + j + (s + 1)) % 3];
          const bins = kind < 2 ? 3 : 2;
          for (let n = 0; n < bins; n++) {
            const r = 3.38 + (n * (back - 3.46)) / bins,
              end = r + (back - 3.46) / bins;
            const split = kind < 2 ? 2 : 1;
            for (let f = 0; f < split; f++) {
              const h = low + (f * (high - low)) / split,
                cap = h + (high - low) / split;
              const crop = kind === 0 ? [17, 22, 18, 16, 19, 23][(k + j + n + f) % 6] : detail;
              if (kind === 0) {
                // Small open bins with real stock in front of a dark recess.
                const count = Math.max(2, Math.floor((end - r) / 0.126));
                for (let l = 0; l < count; l++) {
                  const pos = r + ((l + 0.5) * (end - r)) / count;
                  const color = new T.Color(goods[(k + f + n + j * 2) % 6][0]);
                  add('fruit', p(x + s * 0.077, pos, h + 0.078), [0.068, 0.064, 0.061], color);
                  add(
                    'fruit',
                    p(x + s * 0.056, pos, h + 0.186),
                    [0.059, 0.063, 0.056],
                    color.multiplyScalar(0.84),
                  );
                }
                beam(
                  b,
                  'brownCrate',
                  p(x + s * 0.128, r, h + 0.054),
                  p(x + s * 0.128, end, h + 0.054),
                  0.04,
                  0.08,
                );
              } else
                photo(
                  b,
                  crop,
                  p(x + s * 0.009, r, h),
                  p(x + s * 0.009, end, h),
                  p(x + s * 0.009, end, cap),
                  p(x + s * 0.009, r, cap),
                );
              beam(b, 'tajwood', p(x, r, h), p(x, end, h), 0.126, 0.04);
            }
            box(b, 'brownCrate', p, x, r, low, 0.146, 0.039, 0.614);
          }
          beam(b, 'tajwood', p(x, 3.34, low), p(x, back, low), 0.12, 0.076);
        }
    }
    box(b, 'tajwood', p, x, 3.21, 0.17, 0.145, 0.22, 3.06);
    box(b, 'tajFrame', p, x, 3.21, 0.14, 0.21, 0.27, 0.39);
  }
  box(b, 'tajwood', p, m, 3.21, 2.93, w, 0.36, 0.91);
  fascia(b, p, w, k, kind, side);
  for (const y of [2.91, 3.77]) box(b, 'bronze', p, m, 2.99, y, w, 0.15, 0.062);
  if (kind === 5) {
    ribbon(b, 'shutter', p, a, t, 3.12, 0.16, 3.12, 2.94, 1, 2);
    box(b, 'metal', p, m, 3.05, 0.21, w, 0.12, 0.09);
    box(b, 'metal', p, 0.47, 3.03, 1.08, 0.114, 0.154, 0.12);
    box(b, 'bronze', p, 0.47, 2.98, 0.986, 0.091, 0.065, 0.114);
    faceNote(b, p, side);
    return;
  }
  const shade = hall ? 2.54 : 2.86;
  ribbon(b, 'tajShade', p, -0.5, w + 0.5, 1.06, 0.203, 4.24, 0.203);
  const counter = 2.51 + random() * 0.31;
  const top = fruit ? 0.68 : spice ? 0.91 : 0.94;
  box(b, 'tajwood', p, m, counter + 0.65, 0.17, t - a, 1.26, top - 0.17);
  for (let i = 0; i < 4; i++) {
    const l = a + ((t - a) * i) / 4;
    box(
      b,
      i % 2 ? 'tajwood' : 'brownCrate',
      p,
      l + (t - a) / 8,
      counter - 0.03,
      0.21,
      (t - a) / 4 - 0.03,
      0.055,
      top - 0.21,
    );
    if ((i + k) % 3 === 0)
      sign(
        b,
        fruit ? 21 : spice ? 25 : kind === 2 ? 26 : 27,
        p,
        l + 0.03,
        l + (t - a) / 4 - 0.03,
        counter - 0.065,
        0.245,
        top - 0.04,
        side,
      );
    else
      for (let j = 0; j < 3; j++)
        box(b, 'tajBlack', p, l + (t - a) / 8, counter - 0.068, 0.33 + j * 0.099, 0.68, 0.013, 0.024);
  }
  if(hall&&spice)spiceStand(b,p,add,box,m,counter,top);
  if (fruit || spice) {
    const n = Math.max(3, Math.floor(w / 0.72)),
      size = (t - a) / n;
    const layers = fruit ? 3 : hall?0:2;
    const reserve = k % 3 === 0;
    for (let j = 0; j < layers; j++) {
      const r = counter + j * 0.56,
        y = top + j * 0.34;
      box(b, 'tajwood', p, m, r + 0.28, 0.23, w - 0.17, 0.56, y - 0.23);
      for (let i = 0; i < n; i++) {
        if (reserve && i === 0) {
          if (!j) {
            scale(b, p, a + size * 0.5, r + 0.32, y);
            counterTools(b,p,add,box,a+size*.5,r+.32,y,side);
          }
          continue;
        }
        const id = spice ? 6 + ((k + 2 * i + j) % 6) : [0, 1, 3, 4, 5, 2, 13, 12, 15][(i + j + k) % 9];
        fruitCrate(b, add, p, a + (i + 0.5) * size, r, y, size, id, random, side);
      }
    }
    if (fruit) {
      for (let j = 0; j < 2; j++) {
        const y = 1.69 + j * 0.31;
        box(b, 'tajwood', p, m, 4.51, y, t - a, 0.43, 0.073);
        for (let i = 0; i < 6; i++) {
          const x = a + ((i + 0.5) * (t - a)) / 6;
          box(b, 'brownCrate', p, x, 4.51, y + 0.11, 0.55, 0.42, 0.09);
          for (let n = 0; n < 5; n++)
            add(
              'fruit',
              p(x + (n - 2) * 0.103, 4.35, y + 0.216),
              [0.055, 0.052, 0.054],
              new T.Color(goods[(i + j + k) % 5][0]),
            );
        }
      }
    }
    if (spice || k % 3 === 0) {
      // Glass pickle and preserve jars: shadowed base, translucent lip
      // and a different cap for each batch.
      for (let j = 0; j < 2; j++) {
        const y = 1.83 + j * 0.46;
        box(b, 'tajwood', p, m, 4.09, y, t - a, 0.43, 0.068);
        for (let i = 0; i < 14; i++) {
          const x = 0.37 + ((w - 0.74) * i) / 13;
          preserves(add,p,x,4.08,y+.07,i+j*5);
        }
      }
    }
    if (spice&&!hall) {
      for (let i = 0; i < 5; i++) {
        const x = 0.48 + (i * (w - 0.92)) / 4;
        add('bowl', p(x, counter + 0.86, 1.42), [0.246, 0.16, 0.246]);
        add(
          'fruit',
          p(x, counter + 0.86, 1.565),
          [0.218, 0.108, 0.218],
          new T.Color([0x9b2516, 0xc58237, 0xf3cb52, 0x846834, 0x42241b][i]),
        );
      }
    }
    for (let i = 0; i < 4; i++)
      if (random() > 0.29)
        hanging(
          b,
          add,
          p,
          0.37 + (i * (w - 0.72)) / 3,
          2.83,
          3.1,
          random,
          fruit && i % 3 ? 0 : 1 + (k % 2),
        );
    if (k % 2 === 0) {
      // Stacks of empty vented crates and the dealer's low milking stool.
      for (let j = 0; j < 3; j++) {
        box(
          b,
          j === 1 ? 'green' : 'cobalt',
          p,
          w - 0.37,
          counter - 0.125,
          0.2 + j * 0.25,
          0.62,
          0.34,
          0.245,
        );
        for (let i = 0; i < 8; i++)
          box(
            b,
            'tajBlack',
            p,
            w - 0.62 + i * 0.071,
            counter - 0.299,
            0.236 + j * 0.25,
            0.046,
            0.017,
            0.127,
          );
      }
    }
  } else {
    for (let j = 0; j < 4; j++) {
      const y = 0.38 + j * 0.59;
      box(b, 'tajwood', p, m, 3.96, y, w - 0.21, 0.64, 0.086);
      sign(b, kind === 2 ? 26 : kind === 3 ? 27 : 25, p, 0.14, w - 0.14, 3.89, y + 0.09, y + 0.57, side);
      if (kind === 2)
        for (let i = 0; i < 9; i++) {
          const x = 0.3 + (i * (w - 0.58)) / 8;
          add('bowl', p(x, 3.65, y + 0.09), [0.17, 0.23, 0.17]);
          add('bowl', p(x, 3.65, y + 0.17), [0.168, 0.22, 0.168]);
        }
    }
    if (kind === 2)
      for (let i = 0; i < 11; i++) {
        const size = 0.14 + random() * 0.082;
        add('bowl', p(0.3 + ((w - 0.6) * i) / 10, counter + 0.36, top), [size, 0.24, size]);
      }
    if (kind === 4)
      for (let j = 0; j < 4; j++) hanging(b, add, p, 0.44 + ((w - 0.85) * j) / 3, 2.92, 3, random, 2);
  }
  cable(b, p, 0, w, shade, 2.96, 0.21);
  for (let i = 0; i < (hall ? 3 : 2); i++)
    light(b, add, p, ((i + 0.5) * w) / (hall ? 3 : 2), shade, 2.97, 2.57 + random() * 0.19);
}
function faceNote(b, p, side) {
  const q = (x, y) => p(x, 2.988, y);
  const a = q(0.58, 1.12),
    t = q(0.845, 1.147),
    u = q(0.818, 1.423),
    v = q(0.554, 1.392);
  if (side > 0) b.quad('tajNote', t, a, v, u);
  else b.quad('tajNote', a, t, u, v);
  box(b, 'ivory', p, 0.69, 2.976, 1.389, 0.116, 0.01, 0.042);
}

// The produce tekiyeh has an open upper gallery and exposed steel supports.
// The narrower retail passages have a translucent ridge over brick piers.
function roof(b, p, w, hall, k, side) {
  const r = hall ? plan.half : 4.82,
    h = hall ? plan.eave : 5.86;
  ribbon(b, 'tajbrick', p, -0.07, w + 0.07, r, 2.85, r, h, 1.52, 2);
  sign(b, 12, p, 0, w, hall ? 6.73 : 3, 3.85, hall ? 4.56 : 4.24, side);
  if (hall) {
    box(b, 'tajwood', p, w / 2, 8.18, 3.76, w, 2.94, 0.21);
    box(b, 'tajFrame', p, 0.04, plan.column, 0.19, 0.16, 0.17, 9.46);
    box(b, 'tajFrame', p, 0.04, plan.column, 4.34, 0.33, 0.32, 0.32);
    box(b, 'tajFrame', p, 0.04, plan.column, 7.88, 0.33, 0.32, 0.46);
    windows(b, p, w, k, side, box);
    for (const y of [4.79, 7.91]) box(b, 'tajwood', p, w / 2, r - 0.34, y, w, 0.25, 0.16);
    for (let i = 0; i < 17; i++) box(b, 'tajFrame', p, (w * i) / 17, 6.89, 4.54, 0.035, 0.048, 0.88);
    box(b, 'tajFrame', p, w / 2, 6.89, 5.39, w, 0.15, 0.11);
    beam(b, 'tajFrame', p(0, plan.column, 6.45), p(w * 0.42, plan.column, h - 0.23), 0.098, 0.18);
    beam(b, 'tajFrame', p(w, plan.column, 6.45), p(w * 0.58, plan.column, h - 0.23), 0.098, 0.18);
    beam(b, 'tajFrame', p(0, plan.column, h - 0.23), p(w, plan.column, h - 0.23), 0.19, 0.25);
    beam(b, 'tajFrame', p(0, plan.column, 4.5), p(w, plan.column, 4.5), 0.17, 0.23);
  } else {
    box(b, 'tajbrick', p, w / 2, 3.39, 4.21, w, 0.76, 1.53);
    sign(b, 14, p, 0.25, w - 0.25, 2.98, 4.45, 5.49, side);
  }
  const span = hall ? r : 3.34;
  const ridge = hall ? plan.ridge : h + 0.8;
  const slope = (d) => ridge - (d * (ridge - h + 0.32)) / span;
  ribbon(b, 'tajribs', p, -0.16, w + 0.16, span, h - 0.32, 0.91, slope(0.91), 2, hall ? 4 : 1.8);
  ribbon(b, 'tajSky', p, -0.04, w + 0.04, 0.93, slope(0.93), -0.01, ridge);
  for (let j = 0; j < 5; j++) {
    const d = (j * w) / 5;
    beam(b, 'tajFrame', p(d, span, h - 0.41), p(d, 0, ridge - 0.06), 0.064, 0.09);
  }
  for (let i = 0; i < 5; i++) {
    const d = (i * span) / 5;
    beam(b, 'tajFrame', p(0, d, slope(d) - 0.13), p(w, d, slope(d) - 0.13), 0.095);
  }
  beam(b, 'tajFrame', p(0, span, h - 1.13), p(0, -0.02, h - 1.13), 0.125, 0.17);
  for (let j = 0; j < 5; j++) {
    const d = (j * span) / 5;
    beam(b, 'tajFrame', p(0, d, h - 1.1), p(0, d + span / 5, slope(d + span / 5) - 0.08), 0.054, 0.087);
  }
  cable(b, p, 0, w, 2.66, 4.25, 0.25 + Math.sin(k * 12) * 0.15);
  cable(b, p, 0, w, 2.68, 4.29, 0.17);
}

function tekiyeh(b, add, lanes, emit, random) {
  const { west, east, z, half, bays, ridge, eave } = plan;
  const width = (east - west) / bays;
  const p = (x, r, y) => [x, height(x, z + r) + marketLevel(x, z + r) + y, z + r];
  for (let i = 0; i < bays; i++) {
    const x = west + i * width;
    for (const s of [-1, 1]) {
      const bay = (d, r, y) => p(x + d, s * r, y);
      column(b, bay, box, add);
      ribbon(b, 'tajflagstone', bay, 0, width, 0, 0.195, half, 0.195, width / 2.5, half / 2.5);
      ribbon(b, 'tajslab', bay, 0, width, 4.4, 0.202, 4.87, 0.202, 3, 0.43);
      roof(b, bay, width, true, i, s);
      const depth = 3.92 + setback(i, s);
      const shop = (d, r, y) => bay(d, r + depth, y);
      if(i===2&&s===1)trolley(b,bay,box,3.3,5.96);
      stall(b, add, shop, width, i + (s === 1 ? 4 : 0), s, true, random);
      emit.push(shop(width / 2, 1.98, 2.4));
      const [a, , v] = bay(0.7, depth + 4.8, 0);
      lanes.push([a, v, a, v, 0.32, s === 1 ? Math.PI : 0]);
      lanes.push([x + 0.43, z + s * 5.45, x + width - 0.43, z + s * 5.45, 0.32]);
      cable(b, bay, 0, width, plan.column, 4.54, 0.28);
      light(b, add, bay, width / 2, plan.column, 4.36, 3.55);
    }
  }
  galleryEnds(b, p, box);
  // Solid gables apart from the two actual passage mouths. The western
  // approach turns sharply, so its opening extends further north.
  for (const end of [west, east]) {
    const wall = (d, r, y) => p(end + d, r, y);
    for (const s of [-1, 1]) {
      const inside = s === 1 ? 4.6 : end === west ? -5.7 : -1.3;
      b.quad(
        'tajbrick',
        wall(0, inside, 0),
        wall(0, s * half, 0),
        wall(0, s * half, eave),
        wall(0, inside, eave),
        3,
        3,
      );
      b.quad(
        'tajbrick',
        wall(0, 0, 6.32),
        wall(0, s * half, 6.32),
        wall(0, s * half, eave),
        wall(0, 0, ridge),
        3,
        1.8,
      );
      beam(b, 'tajFrame', wall(0.01, 0, ridge - 0.13), wall(0.01, s * half, eave - 0.32), 0.25, 0.25);
      const face = end === west ? 0.12 : -0.12;
      // The lower vaulted lane meets the taller gable behind a deep lintel,
      // which masks the roof joint when seen from the courtyard.
      const start = end === west ? -5.7 : -1.3;
      if (s > 0) {
        const centre = (start + 4.6) / 2,
          span = 4.6 - start;
        box(b, 'tajbrick', wall, 0, centre, 4.81, 0.94, span, 1.66);
        box(b, 'tajwood', wall, 0, centre, 4.66, 1.1, span + 0.23, 0.19);
        const x = end === west ? 0.49 : -0.49;
        photo(
          b,
          11,
          wall(x, start + 0.15, 5.08),
          wall(x, 4.45, 5.08),
          wall(x, 4.45, 6.21),
          wall(x, start + 0.15, 6.21),
          end === west,
        );
        for (const z of [start, 4.6]) box(b, 'tajwood', wall, 0, z, 0.21, 0.6, 0.21, 4.55);
      }
      for (let j = 0; j < 2; j++) {
        const l = j * 4.76 * s,
          r = l + s * 4.76;
        photo(b, 12, wall(face, l, 6.47), wall(face, r, 6.47), wall(face, r, 7.36), wall(face, l, 7.36));
      }
    }
  }
  // Each independently standing table has trestles, feet and a low shelf;
  // narrow cross-aisles between them stay open to shoppers.
  for (const [index, { x, w, h }] of dealers.entries()) {
    const a = x - w / 2,
      t = x + w / 2;
    for (const s of [-1, 1]) {
      const table = (d, r, y) => p(d, s * r, y);
      ribbon(b, 'tajShade', table, a - 0.48, t + 0.48, 0, 0.212, 2, 0.212);
      for (const u of [a + 0.13, x, t - 0.13]) {
        box(b, 'tajFrame', table, u, 0.96, 0.2, 0.083, 0.086, h - 0.15);
        box(b, 'tajBlack', table, u, 0.96, 0.19, 0.15, 0.15, 0.074);
        beam(b, 'metal', table(u, 0.96, 0.26), table(u, 0.15, h), 0.054, 0.058);
      }
      box(b, 'tajwood', table, x, 0.47, 0.38, w - 0.24, 0.83, 0.078);
      box(b, 'brownCrate', table, x, 0.58, h, w, 1.19, 0.084);
      if(index===2&&s===1)greens(b,add,table,box,beam,x,h);
      const n = index===2&&s===1?0:Math.floor(w / 0.67);
      for (let i = 0; i < n; i++) {
        const u = a + ((i + 0.5) * w) / n;
        for (let j = 0; j < 2; j++) {
          const y = h + 0.086 + j * 0.29;
          if (j) box(b, 'tajwood', table, u, 0.3, h + 0.07, w / n - 0.018, 0.55, 0.31);
          const id = [
            [13, 12, 4, 0, 15, 2],
            [5, 1, 3, 7, 8, 2],
            [0, 2, 6, 9, 1, 4],
          ][index][(i + j + (s === 1 ? 2 : 0)) % 6];
          if (index === 0 && s === 1 && j === 0 && i < 2) continue;
          fruitCrate(b, add, table, u, 0.62 - 0.58 * j, y, w / n, id, random, -s, true);
        }
      }
      for (const u of [a + 0.12, t - 0.12])
        box(b, 'tajFrame', table, u, 0.81, h, 0.048, 0.048, 2.96 - h);
      beam(b, 'tajFrame', table(a, 0.81, 2.96), table(t, 0.81, 2.96), 0.071, 0.084);
      cable(b, table, a, t, 0.86, 2.97, 0.16);
      for (let i = 0; i < 5; i++) {
        const u = a + ((0.5 + i) * w) / 5;
        if (i % 2) light(b, add, table, u, 0.85, 2.92, 2.45 + random() * 0.23);
        else hanging(b, add, table, u, 0.85, 2.92, random, index === 0 ? 2 : index===2&&i===0?1:i % 3);
      }
      emit.push(table(x, 1.46, 2.19));
    }
    if (index === 0) juiceCounter(add, b, p, box, beam, a + 0.74);
    if (index === 1) {
      box(b, 'kraft', p, x, 1.18, 0.54, 1.5, 0.4, 0.085);
      for (let i = 0; i < 24; i++) {
        const d = x - 0.67 + (i % 12) * 0.12,
          r = 1.09 + Math.floor(i / 12) * 0.162;
        add('bruised', p(d, r, 0.68), [0.058, 0.061, 0.055]);
        add('stem', p(d + 0.021, r + 0.025, 0.727), [0.026, 0.009, 0.019]);
      }
      b.quad(
        'tajDiscount',
        p(x - 0.145, 1.4, 0.51),
        p(x + 0.145, 1.4, 0.51),
        p(x + 0.145, 1.4, 0.68),
        p(x - 0.145, 1.4, 0.68),
      );
    }
  }
  for (const s of [-1, 1])
    for (let i = 0; i < 7; i++) {
      const d = z + s * (2.37 + (i % 3) * 0.65);
      lanes.push([west + 1.4 + (i % 3) * 1.32, d, east - 1.42 - (i % 4) * 1.18, d, 0.32]);
    }
}

function flashing(b, points) {
  const chain = segments(points);
  for (let i = 1; i < chain.length; i++) {
    const a = chain[i - 1],
      c = chain[i];
    if (a.x === plan.west || c.x === plan.west) {
      const west = c.x === plan.west;
      const fn = frame(west ? a : c);
      const d = west ? a.l : 0;
      ribbon(b, 'tajribs', fn, d - 2.2, d + 2.2, -4.62, 5.33, 4.62, 5.33, 3, 3);
      for (const pos of [-2, 0, 2])
        beam(b, 'tajFrame', fn(d + pos, -4.3, 5.26), fn(d + pos, 4.3, 5.26), 0.125, 0.14);
      continue;
    }
    for (const sign of [-1, 1]) {
      const from = frame(a, sign),
        to = frame(c, sign);
      for (const [r, h, u, v] of [
        [0, 6.7, 0.98, 6.4],
        [0.98, 6.4, 3.5, 5.51],
      ]) {
        b.quad(
          'tajribs',
          from(a.l - 0.36, r, h),
          from(a.l - 0.36, u, v),
          to(0.36, u, v),
          to(0.36, r, h),
          1.2,
          1,
        );
      }
      b.quad(
        'tajbrick',
        from(a.l - 0.12, 3.39, 3),
        to(0.12, 3.39, 3),
        to(0.12, 3.39, 5.59),
        from(a.l - 0.12, 3.39, 5.59),
      );
    }
  }
}
export function market(root, lanes, software) {
  galleryMaterials();
  const { add, finish } = details(root, software);
  let seed = 19715,
    k = 0;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  mats.brownCrate = mats.tajwood.clone();
  mats.brownCrate.color.set(0xffcf99);
  // The roof casts its shade via the interior materials, not a low-resolution
  // directional shadow on the floor. Local luminaires fill the nearest bays.
  const lights = Array.from({ length: software ? 2 : 4 }, () => new T.PointLight(0xffe6c6, 9, 7, 1.72));
  const emitter = [];
  root.add(...lights);
  const groups = [];
  for (const edge of [...segments(shops), ...segments(passage)]) {
    const { l, pt } = edge,
      div = Math.ceil(l / 4.6),
      w = l / div;
    const full = frame(edge);
    const b = new Batch(),
      group = new T.Group();
    if (edge.x === plan.west) {
      tekiyeh(b, add, lanes, emitter, random);
      flashing(b, shops);
      flashing(b, passage);
    } else
      for (let j = 0; j < div; j++, k++) {
        const a = j * w,
          t = a + w;
        b.quad(
          'tajflagstone',
          full(a - 0.06, -5, 0.195),
          full(t + 0.06, -5, 0.195),
          full(t + 0.06, 5, 0.195),
          full(a - 0.06, 5, 0.195),
          w / 2.5,
          4,
        );
        ribbon(b, 'tajslab', full, a, t, -0.116, 0.201, 0.116, 0.201, 4, 0.22);
        for (const s of [-1, 1]) {
          const fn = frame(edge, s),
            p = (d, r, y) => fn(a + d, r, y);
          const [u, v] = pt((a + t) / 2, 3 * s);
          const open =
            (s > 0 && Math.abs(u - 2706) < 6 && v > -11722) ||
            (edge.x === 2674 && s < 0 && j >= div - 2);
          const id = k + (s > 0 ? 4 : 0);
          if (!open) roof(b, p, w, false, id, s);
          else ribbon(b, 'tajribs', p, -0.23, w + 0.23, 3.6, 5.65, -0.1, 6.68, 1.9, 2);
          if (!open) {
            stall(b, add, p, w, id, s, false, random);
            emitter.push(p(w / 2, 2.04, 2.43));
            if (k % 3 === 0) lanes.push([...pt(a + 0.4, s * 1.94), ...pt(t - 0.4, s * 1.94), 0.2]);
          }
        }
        if (k % 2 === 0) light(b, add, full, (a + t) / 2, 0, 4.73, 3.58);
        const walkers = k % 2;
        for (let i = 0; i < walkers; i++) {
          const z = (i % 2 === 0 ? 1 : -1) * (0.46 + random() * 0.9);
          lanes.push([...pt(Math.max(0, a - w), z), ...pt(Math.min(l, t + w), z), 0.205]);
        }
      }
    b.finish(group);
    for (const mesh of group.children) mesh.castShadow = false;
    root.add(group);
    groups.push({ group, center: pt(l / 2, 0), radius: l / 2 + 68 });
  }
  const nearby = finish();
  return (x, z) => {
    nearby(x, z);
    for (const { group, center, radius } of groups)
      group.visible = Math.hypot(x - center[0], z - center[1]) < radius;
    const d = (p) => (x - p[0]) ** 2 + (z - p[2]) ** 2;
    emitter.sort((a, b) => d(a) - d(b));
    for (const [i, lamp] of lights.entries()) {
      lamp.intensity = Math.max(0, 1 - d(emitter[i]) / 58) * 11;
      lamp.position.fromArray(emitter[i]);
    }
  };
}
