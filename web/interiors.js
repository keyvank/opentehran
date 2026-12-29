import * as T from './vendor/three.module.min.js';
import { Batch, graphic, lambert, mats, AZADI } from './scenery.js';
import { height } from './terrain.js';

// All shops share a central doorway. Furniture and collision use the same
// measured floor plan; coordinates here are local, facing out towards +Z.
export function interiorMaterials(maps) {
  mats.produce = new T.MeshStandardMaterial({
    roughness: 0.43,
    vertexColors: true,
    envMapIntensity: 0.35,
  });
  mats.receipt = new T.MeshBasicMaterial({
    map: graphic(512, 288, (c) => {
      c.fillStyle = '#192e36';
      c.fillRect(0, 0, 512, 288);
      c.fillStyle = '#366566';
      c.fillRect(0, 0, 512, 68);
      c.fillStyle = '#fffbea';
      c.font = 'bold 34px Vazir';
      c.textAlign = 'right';
      c.fillText('صندوق فروش', 480, 47);
      c.fillStyle = '#c6ddd9';
      c.font = '24px Vazir';
      c.fillText('مبلغ  (ریال)', 482, 111);
      c.fillStyle = '#5deaca';
      c.font = 'bold 58px Vazir';
      c.fillText('۰', 86, 208);
    }),
  });
  mats.plaster = lambert(0xffeed9, maps.grey_plaster, { emissive: 0x736658 });
  mats.walnut = lambert(0x98603f, maps.rough_concrete, { emissive: 0x331e11 });
  mats.laminate = lambert(0xdcdad4, null, { emissive: 0x514b44 });
  mats.tile = lambert(
    0xece4d8,
    graphic(512, 512, (c) => {
      c.drawImage(maps.rough_concrete.image, 0, 0, 512, 512);
      c.fillStyle = '#fffbf2ad';
      c.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 512; i += 128) {
        c.fillStyle = '#675a5366';
        c.fillRect(i, 0, 2, 512);
        c.fillRect(0, i, 512, 2);
      }
    }),
    { emissive: 0x3e3734 },
  );
  for (const [key, text] of [
    ['entry', 'ورود   •   OPEN'],
    ['exit', 'خروج   •   EXIT'],
  ]) {
    mats[key] = new T.MeshBasicMaterial({
      map: graphic(512, 128, (c, w, h) => {
        c.fillStyle = key === 'exit' ? '#146443' : '#144249';
        c.fillRect(0, 0, w, h);
        c.textBaseline = 'middle';
        c.textAlign = 'center';
        c.font = 'bold 69px Vazir, Inter';
        c.fillStyle = '#fff5e0';
        c.fillText(text, w / 2, h / 2, 450);
      }),
    });
  }
  mats.packets = lambert(0xffffff, maps.displays, { emissiveMap: maps.displays, emissive: 0x777777 });
}

export function plan(s) {
  const { w, base } = s;
  const cafe = base === 4,
    office = base === 14;
  const fixtures = [['counter', 0, -8.19, w * 0.62, 0.83]];
  for (const sign of [-1, 1]) {
    if (cafe || office) {
      for (const z of [-3.22, -5.84])
        fixtures.push([cafe ? 'table' : 'desk', sign * w * 0.266, z, cafe ? 1.12 : 1.55, 1.52]);
    } else {
      fixtures.push(['rack', sign * (w / 2 - 0.635), -5.8, 0.61, 7.71]);
      fixtures.push([base === 0 ? 'produce' : 'aisle', sign * w * 0.192, -4.66, 0.771, 3.54]);
    }
  }
  s.fixtures = fixtures;
}

function stock(b, points, tile) {
  b.quad('packets', ...points);
  const u = (tile % 4) / 4,
    v = 1 - Math.floor(tile / 4) / 4;
  b.parts.packets.uv.splice(
    -8,
    8,
    u + 0.002,
    v - 0.248,
    u + 0.248,
    v - 0.248,
    u + 0.248,
    v - 0.002,
    u + 0.002,
    v - 0.002,
  );
}

function food(b, x, z, produce) {
  const colors = [0xf08c12, 0xc62012, 0xa0bc30, 0x498636];
  for (const [j, color] of colors.entries()) {
    const t = z - 1.28 + j * 0.833;
    b.box('walnut', x, 0.961, t, 0.731, 0.164, 0.77);
    b.floor('iron', x, t, 0.67, 0.705, 1.126);
    for (const sign of [-1, 1]) {
      b.box('walnut', x + 0.346 * sign, 1.121, t, 0.041, 0.087, 0.772);
      b.box('walnut', x, 1.121, t + 0.364 * sign, 0.733, 0.087, 0.038);
    }
    const n = j === 3 ? 3 : 6,
      step = 0.665 / n;
    for (let layer = 0; layer < 2; layer++) {
      const m = n - layer;
      for (let u = 0; u < m; u++)
        for (let v = 0; v < m; v++) {
          const k = x * 9.31 + u * 114 + v * 39 + j * 11 + layer * 31;
          const a = x + (u - (m - 1) * 0.5) * step + 0.007 * Math.sin(k);
          const d = t + (v - (m - 1) * 0.5) * step + 0.008 * Math.cos(k);
          const y = 1.124 + (0.422 + layer * 0.676) * step;
          const r = step * (0.502 + 0.035 * Math.cos(k * 11));
          produce.push([
            a,
            y,
            d,
            r,
            new T.Color(color).multiplyScalar(0.67 + 0.31 * Math.sin(k) + 0.4 * layer),
          ]);
        }
    }
  }
}

export function furnish(s, parent) {
  const { x, z, w, angle, base } = s,
    b = new Batch(),
    room = new T.Group(),
    produce = [];
  room.position.set(x, height(x + AZADI[0], z + AZADI[1]), z);
  room.rotation.y = angle;
  parent.add(room);
  const ends = [-1, 1],
    half = w * 0.5;
  for (const [kind, u, v, dx, dz] of s.fixtures) {
    b.floor('shadow', u, v, dx + 1.35, dz + 0.95, 0.301);
    if (kind === 'rack' || kind === 'aisle') {
      const tall = kind === 'rack',
        count = tall ? 4 : 2;
      const h = tall ? 2.36 : 1.127;
      b.box('iron', u, 0.29, v, dx, h, dz);
      for (const sign of ends) {
        const a = u + sign * (dx * 0.5 + 0.013);
        for (let i = 0; i < count; i++) {
          const d = v - dz / 2 + (i * dz) / count,
            e = d + dz / count;
          stock(
            b,
            [
              [a, 0.433, d],
              [a, 0.433, e],
              [a, h + 0.246, e],
              [a, h + 0.246, d],
            ],
            base === 0 ? [1, 10, 9, 1][i] : base + (i % 2),
          );
          b.box('chrome', a, 0.33, d, 0.081, h, 0.074);
        }
        for (let y = 0.4; y < h + 0.25; y += 0.42) b.box('laminate', a, y, v, 0.156, 0.036, dz);
      }
      b.box('laminate', u, h + 0.286, v, dx + 0.122, 0.063, dz + 0.067);
      b.box('walnut', u, 0.297, v + dz / 2, dx, 0.999, 0.092);
    } else if (kind === 'table' || kind === 'desk') {
      const table = kind === 'table';
      b.box('walnut', u, 1.012, v, dx, 0.086, 0.766);
      b.box('metal', u, 0.281, v, 0.18, 0.73, 0.18);
      for (const sign of ends) {
        const p = v + sign * 0.689;
        b.box('canopy', u, 0.692, p, 0.52, 0.085, 0.48);
        b.box('walnut', u, 0.627, p + sign * 0.207, 0.527, 0.632, 0.075);
        for (const a of ends) b.box('metal', u + 0.183 * a, 0.285, p, 0.053, 0.408, 0.053);
      }
      if (table) {
        b.box('curb', u, 1.106, v, 0.098, 0.157, 0.097);
        b.box('canopy', u - 0.186, 1.11, v, 0.118, 0.185, 0.054);
      } else b.box('iron', u, 1.101, v, 0.45, 0.334, 0.084);
    } else if (kind === 'produce') {
      b.box('walnut', u, 0.29, v, dx, 0.7, dz);
      food(b, u, v, produce);
    } else {
      b.box('walnut', u, 0.28, v, dx, 0.967, dz);
      b.box('laminate', u, 1.241, v, dx + 0.09, 0.073, dz + 0.117);
      b.box('rail', u, 1.086, v + 0.43, dx, 0.048, 0.077);
      b.box('iron', u + 0.535, 1.31, v, 0.102, 0.22, 0.102);
      b.box('iron', u + 0.535, 1.49, v, 0.627, 0.396, 0.075);
      b.wall('receipt', [u + 0.25, v + 0.043], [u + 0.82, v + 0.043], 1.52, 0.338);
      for (let k = 0; k < Math.floor(dx / 0.11); k++)
        b.box('walnut', u - dx * 0.5 + 0.056 + k * 0.11, 0.314, v + 0.421, 0.073, 0.77, 0.038);
      b.box('metal', u - 0.325, 1.327, v + 0.16, 0.283, 0.11, 0.21);
      for (const sign of ends) {
        const a = sign * half * 0.52;
        if (base !== 14)
          stock(
            b,
            [
              [a - w * 0.19, 0.441, -10.97],
              [a + w * 0.19, 0.441, -10.97],
              [a + w * 0.19, 2.4, -10.97],
              [a - w * 0.19, 2.4, -10.97],
            ],
            base === 0 ? (sign > 0 ? 1 : 10) : base + (sign > 0 ? 1 : 0),
          );
      }
    }
  }
  for (const i of [-1, 0, 1])
    for (const v of [-2.7, -6.14, -9.41]) {
      b.box('chrome', i * w * 0.297, 3.456, v, 1.76, 0.09, 0.422);
      b.floor('light', i * w * 0.297, v, 1.708, 0.379, 3.449);
    }
  b.finish(room);
  if (produce.length) {
    const geometry = new T.SphereGeometry(1, 10, 7);
    const p = geometry.attributes.position;
    // Darken the occluded lower half, and leave the sun-facing peel lighter.
    const tint = [];
    for (let i = 0; i < p.count; i++) {
      const light = 0.67 + 0.48 * p.getY(i) + 0.08 * Math.sin(p.getX(i) * 27);
      tint.push(light, light, light);
    }
    geometry.setAttribute('color', new T.Float32BufferAttribute(tint, 3));
    const fruit = new T.InstancedMesh(geometry, mats.produce, produce.length);
    const m = new T.Matrix4();
    for (const [i, [a, y, d, r, color]] of produce.entries()) {
      fruit.setMatrixAt(i, m.makeScale(r, r * 0.955, r).setPosition(a, y, d));
      fruit.setColorAt(i, color);
    }
    room.add(fruit);
  }
  // Follow the same grade as the tiled floor and the external walls.
  const dx = height(x + AZADI[0] + 0.5, z + AZADI[1]) - height(x + AZADI[0] - 0.5, z + AZADI[1]);
  const dz = height(x + AZADI[0], z + AZADI[1] + 0.5) - height(x + AZADI[0], z + AZADI[1] - 0.5);
  room.rotation.set(-Math.atan(s.sn * dx + s.c * dz), angle, Math.atan(s.c * dx - s.sn * dz), 'YXZ');
  return room;
}
