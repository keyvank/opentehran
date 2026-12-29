import * as T from './vendor/three.module.min.js';
import { graphic, lambert, mats } from './scenery.js';
import { height } from './terrain.js';
import { ashrafiEdge, ashrafiMaterials } from './ashrafi.js';

// Coordinates in the road frame: station, distance to the right, height.
// The transverse vectors are miters shared by both sections at a bend.
export function frame(s) {
  const { a, l, ya, yb } = s;
  return (d, r, y = 0) => {
    const t = d / l;
    const side = r < 0 ? 'left' : 'right';
    const start = r * (1 - t) * (s.innerA?.[side] ?? 1);
    const end = r * t * (s.innerB?.[side] ?? 1);
    return [
      a[0] + s.dx * d + start * s.ax + end * s.bx,
      ya + (yb - ya) * t + y,
      a[1] + s.dz * d + start * s.az + end * s.bz,
    ];
  };
}

export function roadMaterials() {
  ashrafiMaterials();
  const rough = mats.curb.map;
  mats.express = lambert(0xc5c5ce, mats.roadway.map);
  // The cut mask removes the original district asphalt and wheel wear.
  mats.expressWear = mats.ruts.clone();
  mats.rampShoulder = lambert(0x98969a, mats.roadway.map);
  mats.turnBoard = lambert(0xffffff, graphic(256, 288, c => {
    c.fillStyle = '#eceae1';
    c.fillRect(0, 0, 256, 288);
    c.fillStyle = '#272929';
    c.fillRect(7, 7, 242, 274);
    c.fillStyle = '#fabc28';
    c.beginPath();
    for (const [x, y] of [[24, 21], [131, 21], [234, 144], [131, 267], [24, 267], [128, 144]])
      c.lineTo(x, y);
    c.fill();
  }), { emissive: 0x3e320f, emissiveIntensity: 0.38 });
  mats.slab = lambert(0xc6c0b9, rough);
  mats.girder = lambert(0x928a84, rough);
  mats.soffit = lambert(0x686566, rough);
  mats.tarmac = lambert(0x817c79, mats.roadway.map);
  mats.enamel = lambert(0xfffaf0, rough);
  mats.aluminium = lambert(0x959b9e);
  mats.jersey = lambert(0xd0cebf, rough);
  mats.noise = new T.MeshStandardMaterial({
    color: 0x35528b,
    metalness: 0.31,
    roughness: 0.21,
    side: T.DoubleSide,
  });
  mats.roadStud = new T.MeshBasicMaterial({ color: 0xffbf32 });
  mats.whiteLamp = new T.MeshBasicMaterial({ color: 0xf9fffa });
  mats.escape = new T.MeshBasicMaterial({
    side: T.DoubleSide,
    map: graphic(256, 96, (c) => {
      c.fillStyle = '#008f57';
      c.fillRect(0, 0, 256, 96);
      c.strokeStyle = c.fillStyle = '#eeffe9';
      c.lineWidth = 5;
      c.strokeRect(4, 4, 248, 88);
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = 'bold 47px Vazir';
      c.fillText('خروج', 162, 41);
      c.lineWidth = 8;
      c.beginPath();
      c.moveTo(94, 48);
      c.lineTo(31, 48);
      c.moveTo(50, 27);
      c.lineTo(29, 48);
      c.lineTo(50, 69);
      c.stroke();
    }),
  });
  mats.tunnelBand = new T.MeshBasicMaterial({ color: 0xc2a674, map: rough, side: T.DoubleSide });
  mats.safety = new T.MeshBasicMaterial({ color: 0xd9a340, side: T.DoubleSide });
  mats.darkPanel = new T.MeshBasicMaterial({ color: 0x161b22, side: T.DoubleSide });
  // Two rows of LED signals: the speed limit, then a green lane arrow.
  mats.signals = new T.MeshBasicMaterial({
    map: graphic(2048, 448, (c) => {
      c.fillStyle = '#0c1017';
      c.fillRect(0, 0, 2048, 448);
      for (let i = 0; i < 8; i++) {
        c.save();
        c.translate(i * 256, 0);
        c.beginPath();
        c.arc(128, 128, 102, 0, Math.PI * 2);
        c.strokeStyle = '#ff2536';
        c.lineWidth = 16;
        c.shadowColor = '#ff1632';
        c.shadowBlur = 14;
        c.stroke();
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillStyle = '#fffdf8';
        c.font = 'bold 107px Inter';
        c.shadowColor = '#f9b398';
        c.shadowBlur = 6;
        c.fillText(50 + 10 * i, 128, 131, 164);
        c.strokeStyle = c.shadowColor = '#2aff9c';
        c.shadowBlur = 10;
        c.lineWidth = 25;
        c.beginPath();
        c.moveTo(128, 269);
        c.lineTo(128, 411);
        c.moveTo(56, 345);
        c.lineTo(128, 412);
        c.lineTo(200, 345);
        c.stroke();
        c.restore();
      }
      c.fillStyle = '#0004';
      for (let j = 0; j < 448; j += 6) c.fillRect(0, j, 2048, 1);
    }),
  });
  mats.fanGrille = new T.MeshBasicMaterial({
    map: graphic(256, 256, (c) => {
      c.fillStyle = '#16171a';
      c.fillRect(0, 0, 256, 256);
      c.translate(128, 128);
      for (let i = 0; i < 11; i++) {
        c.rotate((2 * Math.PI) / 11);
        c.fillStyle = '#464549';
        c.beginPath();
        c.moveTo(-2, 18);
        c.lineTo(16, 111);
        c.lineTo(53, 92);
        c.closePath();
        c.fill();
      }
      for (const r of [22, 109, 119]) {
        c.beginPath();
        c.arc(0, 0, r, 0, 2 * Math.PI);
        c.strokeStyle = '#979791';
        c.lineWidth = r === 119 ? 10 : 4;
        c.stroke();
      }
      c.fillStyle = '#9997';
      for (let i = -16; i < 17; i++) c.fillRect(7 * i, -127, 2, 254);
    }),
    side: T.DoubleSide,
  });
  mats.marker = lambert(
    0xffffff,
    graphic(256, 128, (c) => {
      c.fillStyle = '#222226';
      c.fillRect(0, 0, 256, 128);
      c.strokeStyle = '#ffbe25';
      c.lineWidth = 28;
      for (let i = -1; i < 5; i++) {
        c.beginPath();
        c.moveTo(i * 64, 130);
        c.lineTo(i * 64 + 62, -2);
        c.stroke();
      }
    }),
  );
  const lining = graphic(512, 512, (c) => {
    c.fillStyle = '#e3dac6';
    c.fillRect(0, 0, 512, 512);
    for (let x = 0; x < 512; x += 64)
      for (let y = 0; y < 512; y += 32) {
        c.fillStyle = `rgba(92,75,60,${0.03 + Math.abs(Math.sin(x * 11 + y)) * 0.123})`;
        c.fillRect(x, y, 64, 32);
        c.fillStyle = '#776e646e';
        c.fillRect(x, y, 64, 1);
        c.fillRect(x, y, 1, 32);
        c.fillStyle = '#fff6';
        c.fillRect(x, y + 1, 64, 1);
      }
  });
  // Baked falloff follows the fixtures along the tunnel. It works in
  // software WebGL too, without hundreds of shadow-casting point lights.
  for (const [name, map, color] of [
    ['vault', rough, 0x64605a],
    ['tiles', lining, 0xd4c4a4],
    ['bore', mats.roadway.map, 0xaca89e],
    ['stripe', rough, 0xffedc1],
  ]) {
    const m = (mats[name] = new T.MeshBasicMaterial({ color, map, side: T.DoubleSide }));
    m.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <map_fragment>',
        `
        #include <map_fragment>
        float u=fract(vMapUv.x*.5);
        float falloff=pow(cos(6.2831853*u)*.5+.5,2.);
        diffuseColor.rgb*=vec3(1.,.941,.82)*(.59+.52*falloff);
      `,
      );
    };
  }
}

// Roadside assemblies are oriented with the road, including the underside
// of horizontal parts (visible from under a gantry or a flyover).
function beam(b, key, p, d, r, h, w, depth, tall) {
  const q = (i, j, k) => p(d + i * depth * 0.5, r + j * w * 0.5, h + tall * k);
  for (const a of [-1, 1]) {
    b.quad(key, q(a, -1, 0), q(a, 1, 0), q(a, 1, 1), q(a, -1, 1));
    b.quad(key, q(-1, a, 0), q(1, a, 0), q(1, a, 1), q(-1, a, 1));
  }
  for (const y of [0, 1]) b.quad(key, q(-1, -1, y), q(1, -1, y), q(1, 1, y), q(-1, 1, y));
}
function post(b, key, p, d, r, h0, h1, rad, top = rad) {
  const k = (i, h, w) => p(d + w * Math.cos(i), r + w * Math.sin(i), h);
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4,
      u = a + Math.PI / 4;
    b.quad(key, k(a, h0, rad), k(u, h0, rad), k(u, h1, top), k(a, h1, top), 0.36, (h1 - h0) / 3);
  }
}
function lamp(b, p, d, side, high) {
  const h = high ? 10.3 : 8.1;
  post(b, 'girder', p, d, side, 0, 0.81, 0.21, 0.17);
  post(b, 'metal', p, d, side, 0.75, h, 0.112, 0.066);
  const dir = -Math.sign(side);
  for (const [a, y, u, v] of [
    [0, h, 0.62, h + 0.54],
    [0.62, h + 0.54, 1.97, h + 0.78],
  ]) {
    for (const k of [-0.045, 0.045])
      b.quad(
        'metal',
        p(d + k, side + dir * a, y),
        p(d + k, side + dir * u, v),
        p(d + k, side + dir * u, v + 0.102),
        p(d + k, side + dir * a, y + 0.102),
      );
  }
  beam(b, 'iron', p, d, side + dir * 2.08, h + 0.76, 0.89, 0.45, 0.146);
  beam(b, 'whiteLamp', p, d, side + dir * 2.08, h + 0.723, 0.73, 0.339, 0.051);
  const c = side + dir * 2.08;
  b.quad(
    'lampPool',
    p(d - 9, c - 6, 0.042),
    p(d + 9, c - 6, 0.042),
    p(d + 9, c + 6, 0.042),
    p(d - 9, c + 6, 0.042),
  );
}

// Shared by every link, including the covered portion of a tunnel ramp.
// Paint follows the same miter and chainage as the driving surface.
function rampPaint(b, s, p, each, band) {
  const { half: w, bid: road } = s;
  for (const i of [-1, 1]) {
    if (s.open & (i < 0 ? 1 : 2)) continue;
    if (!road.tunnel) band('rampShoulder', i * (w - 0.79), i * w, 0.012, 0.012);
    each(7.5, d => {
      const t = i * (w - 0.95);
      beam(b, i < 0 ? 'roadStud' : 'whiteLamp', p, d, t, 0.024, 0.093, 0.14, 0.019);
    });
  }
  if (road.twoWay) return;
  each(72, d => {
    const local = s.start + d - road.phase;
    if (local < 6 || local > road.length - 7) return;
    for (let lane = 0; lane < road.lanes; lane++) {
      const center = (lane + 0.5 - road.lanes / 2) * s.lane;
      const q = (x, y) => p(d + y, center + x, 0.031);
      const key = road.tunnel ? 'stripe' : 'enamel';
      b.quad(key, q(-0.109, -2.35), q(0.109, -2.35), q(0.109, 0.67), q(-0.109, 0.67));
      for (const i of [-1, 1])
        b.quad(key, q(i * 0.73, 0.03), q(i * 0.47, 0.03), q(0, 0.63), q(0, 1.77));
    }
  }, 24);
}

function rampFurniture(b, s, p, i, each, band, clear) {
  const t = s.half * i;
  if (s.open & (i < 0 ? 1 : 2)) return;
  const outside = i * s.bend < -0.035;
  const covered = s.bid.tunnel;
  const wall = covered || s.low < -0.14;
  if (outside) each(12, d => {
    const r = t - i * (wall ? 0.39 : 0.1);
    const dir = -i;
    const q = (u, h) => p(d + 0.32 * u, r + dir * u, h);
    beam(b, 'metal', p, d + 0.08, r, wall ? 0.1 : 0.72, 0.065, 0.073, wall ? 1.76 : 0.91);
    b.quad('turnBoard', q(-0.394, 1.23), q(0.394, 1.23), q(0.394, 2.12), q(-0.394, 2.12));
  });
  if (wall) return;
  if (!s.bid.hemmatRamp) {
    const raised = s.bid.bridge || s.high > 1.55;
    const h = raised ? 0.26 : 0.21;
    const kerb = (u, y, v, z) => b.quad('kerbPaint',
      p(0, u, y), p(s.l, u, y), p(s.l, v, z), p(0, v, z), s.l / 2.6, 1, s.start / 2.6);
    kerb(t - i * 0.4, -0.02, t - i * 0.4, h);
    kerb(t - i * 0.4, h, t + i * 0.14, h);
    band('slab', t + i * 0.14, t + i * 0.14, h, -0.27);
    for (const y of raised ? [0.46, 0.76, 1.06] : [0.48, 0.77]) {
      band('aluminium', t, t, y, y + 0.083);
      band('steel', t - 0.054, t + 0.054, y + 0.082, y + 0.082);
    }
    each(3.2, d => {
      beam(b, 'metal', p, d, t, h, 0.105, 0.09, raised ? 0.94 : 0.63);
      beam(b, 'yellow', p, d, t, h + 0.025, 0.122, 0.11, 0.15);
    });
  }
  if (i > 0) each(37, d => {
    const [x, y, z] = p(d, t);
    if (clear(x, y + 9.8, z)) lamp(b, p, d, t, false);
  }, 17);
  if (!s.bid.bridge && s.high < 0.1 && !s.bid.hemmatRamp) each(8.7, d => {
    const [x, y, z] = p(d, t + i * 2.18);
    if (clear(x, y + 1.5, z)) b.tree(x, z, 1.16 + 0.21 * Math.sin(s.start + d), 'hedge');
  }, 3.2);
}

function pier(b, s, p, d, offset) {
  const [x, y, z] = p(d, offset);
  const low = height(x, z) - y - 0.51;
  if (low > -3.1) return;
  const w = Math.min(3.2, s.half * 0.64);
  post(b, 'slab', p, d, offset, low, -2.62, 0.92, 1.07);
  post(b, 'slab', p, d, offset, -2.62, -1.92, 1.07, 1.54);
  beam(b, 'girder', p, d, offset / 2, -1.99, w * 2.12 + Math.abs(offset), 2.38, 0.54);
  if (offset) {
    const q = (r, h, k) => p(d + k, r, h);
    for (const k of [-0.85, 0.85])
      b.quad(
        'slab',
        q(offset, -3.9, k),
        q(offset, -1.96, k),
        q(0, -1.96, k),
        q(offset * 0.62, -2.88, k),
      );
  }
  for (const i of [-1, 1]) beam(b, 'iron', p, d, i * w * 0.72, -1.47, 0.76, 1.28, 0.25);
}

function viaduct(b, s, p, band, each, clear) {
  const w = s.half;
  band('soffit', -w, w, -0.373, -0.373);
  for (const i of [-1, 1]) {
    band('slab', i * w, i * w, -0.375, 0.024);
    band('girder', i * w * 0.738, i * w * 0.546, -0.375, -1.26);
  }
  band('soffit', -w * 0.548, w * 0.548, -1.26, -1.26);
  each(31, (d) => {
    for (const offset of [0, -w * 0.82, w * 0.82, -w - 1.6, w + 1.6]) {
      if (clear(...p(d, offset))) {
        pier(b, s, p, d, offset);
        break;
      }
    }
  });
  each(19.2, (d) =>
    b.quad('iron', p(d, -w, 0.007), p(d, w, 0.007), p(d + 0.068, w, 0.007), p(d + 0.068, -w, 0.007)),
  );
}

function tunnel(b, s, p, band, each) {
  const w = s.half;
  for (const sign of [-1, 1]) {
    const t = sign * w;
    band('soffit', t, t - sign * 0.65, 0.22, 0.22);
    band('girder', t - sign * 0.65, t - sign * 0.65, 0, 0.22);
    band('tiles', t, t, 0.2, 3.54);
    band('safety', t - sign * 0.015, t - sign * 0.015, 0.61, 0.768);
    band('darkPanel', t - sign * 0.012, t - sign * 0.012, 0.39, 0.61);
    band('tunnelBand', t - sign * 0.02, t - sign * 0.02, 2.68, 2.94);
    for (let j = 0; j < 9; j++) {
      const a = (j * Math.PI) / 18,
        k = a + Math.PI / 18;
      band(
        'vault',
        t * Math.cos(a),
        t * Math.cos(k),
        3.49 + 3.94 * Math.sin(a),
        3.49 + 3.94 * Math.sin(k),
      );
    }
    const rail = t * 0.691;
    band('metal', rail - 0.137, rail + 0.137, 6.12, 6.12);
    for (let j = 0; j < 3; j++) {
      const h = 3.63 + 0.123 * j;
      band('darkPanel', t - sign * 0.068, t - sign * 0.068, h, h + 0.062);
    }
    each(8, (d) => {
      beam(b, 'darkPanel', p, d, rail, 5.97, 0.473, 2.37, 0.158);
      beam(b, 'light', p, d, rail, 5.934, 0.331, 2.19, 0.041);
      beam(b, 'roadStud', p, d, t - sign * 0.673, 0.128, 0.03, 0.19, 0.076);
    });
    each(24, (d) => {
      for (let j = 0; j < 9; j++) {
        const q = (u, n) =>
          p(u, t * 0.995 * Math.cos((n * Math.PI) / 18), 3.49 + 3.89 * Math.sin((n * Math.PI) / 18));
        b.quad('girder', q(d, j), q(d + 0.146, j), q(d + 0.146, j + 1), q(d, j + 1));
      }
    });
    each(96, (d) => {
      beam(b, 'darkPanel', p, d, t - sign * 0.094, 0.24, 0.214, 1.19, 2.08);
      beam(b, 'canopy', p, d, t - sign * 0.209, 0.29, 0.042, 1.04, 1.96);
      beam(b, 'aluminium', p, d + 0.32, t - sign * 0.25, 1.22, 0.043, 0.19, 0.05);
      const qExit = (u, h) => p(d + sign * u, t - sign * 0.08, h);
      b.quad('escape', qExit(-0.56, 2.4), qExit(0.56, 2.4), qExit(0.56, 2.82), qExit(-0.56, 2.82));
      // Paired longitudinal ventilation fans.
      const q = (j, x) => p(d + x, sign * 0.71 + 0.515 * Math.cos(j), 6.31 + 0.515 * Math.sin(j));
      for (const x of [0.34, 3.2]) beam(b, 'metal', p, d + x, sign * 0.71, 6.77, 0.16, 0.098, 0.72);
      for (let i = 0; i < 12; i++) {
        const a = (i * Math.PI) / 6,
          k = a + Math.PI / 6;
        b.quad('aluminium', q(a, 0), q(a, 3.54), q(k, 3.54), q(k, 0));
        for (const x of [0.06, 3.48]) {
          const center = p(d + x, sign * 0.71, 6.31);
          b.quad('fanGrille', q(a, x), q(k, x), center, center);
          b.parts.fanGrille.uv.splice(
            -8,
            8,
            0.5 + 0.493 * Math.cos(a),
            0.5 + 0.493 * Math.sin(a),
            0.5 + 0.493 * Math.cos(k),
            0.5 + 0.493 * Math.sin(k),
            0.5,
            0.5,
            0.5,
            0.5,
          );
        }
      }
    });
  }
}

function laneControl(b, s, p, d, portal = false) {
  const width = portal ? 0.91 : 1.04;
  const n = s.bid.lanes;
  const u = clampSignal(s.bid.speed) / 8;
  if (!portal) {
    for (const side of [-1, 1]) post(b, 'metal', p, d, side * s.half, 0, 6.79, 0.154, 0.133);
    for (const h of [5.69, 6.52]) beam(b, 'aluminium', p, d, 0, h, s.half * 2, 0.21, 0.156);
  }
  for (let i = 0; i < n; i++) {
    const r = (i - (n - 1) * 0.5) * s.lane;
    const y = portal ? 4.94 : 5.25;
    const top = y + width * 1.75;
    beam(b, 'darkPanel', p, d - 0.21, r, y - 0.044, width + 0.086, 0.344, top - y + 0.09);
    const q = (k, h) => p(d - 0.392, r + width * k, h);
    b.quad('signals', q(-0.5, y), q(0.5, y), q(0.5, top), q(-0.5, top));
    b.parts.signals.uv.splice(-8, 8, u, 0.005, u + 0.125, 0.005, u + 0.125, 0.995, u, 0.995);
  }
}
const clampSignal = (speed) => Math.max(0, Math.min(7, Math.round(speed / 10) - 5));

function mouth(b, s, p, end) {
  const w = s.half,
    d = end ? s.l : 0;
  for (const sign of [-1, 1]) {
    const q = (i, y) => p(d, sign * i, y);
    for (let j = 0; j < 10; j++) {
      const x = (j * w) / 10,
        t = ((j + 1) * w) / 10;
      const h = (u) => 3.49 + 3.94 * Math.sqrt(Math.max(0, 1 - (u / w) ** 2));
      b.quad('slab', q(x, h(x)), q(t, h(t)), q(t, 8.48), q(x, 8.48));
    }
    beam(b, 'slab', p, d, sign * (w + 0.34), 0, 0.695, 0.74, 8.46);
    beam(b, 'girder', p, d, sign * w * 0.5, 8.47, w + 1.333, 1.1, 0.239);
    const edge = (r, h) => p(d + (end ? 0.381 : -0.381), sign * r, h);
    b.quad(
      'marker',
      edge(w - 0.004, 0.21),
      edge(w + 0.658, 0.21),
      edge(w + 0.658, 2.1),
      edge(w - 0.004, 2.1),
    );
  }
  if (!end) {
    beam(b, 'darkPanel', p, d, 0, 5.63, 1.9 * w, 0.27, 0.25);
    laneControl(b, s, p, d, true);
  }
}

// Each streamed cell owns its sign atlas. Persian and Latin lines have
// independent baselines so mixed-direction text can't flip a lane arrow.
export function boards(b, group) {
  const signs = [];
  function add(s, p) {
    const w = s.half, road = s.bid;
    const { d, label, side, metres, exit } = s.board;
    if (s.board.paint) {
      const length = Math.min(7.6, s.l * 0.95);
      const start = Math.max(0, Math.min(d - length / 2, s.l - length));
      const r = road.lanes % 2 ? 0 : s.lane / 2;
      const half = Math.min(1.86, s.lane * 0.47);
      const q = (i, off) => p(start + off, r + i * half, 0.044);
      signs.push({ points: [q(-1, 0), q(1, 0), q(1, length), q(-1, length)],
        road, label, paint: true });
      return;
    }
    const tunnel = road.tunnel;
    const bottom = tunnel ? 4.65 : 5.29;
    const top = tunnel ? 5.94 : 7.34;
    // At merges support the span from the closed edge. Inside a bore
    // suspend the panel from the crown instead of planting legs in a lane.
    if (tunnel) {
      for (const r of [-0.29, 0.29]) beam(b, 'steel', p, d, r * w, top, 0.09, 0.09, 1.49);
    } else for (const dir of [-1, 1]) {
      if (s.open & (dir < 0 ? 1 : 2)) continue;
      post(b, 'aluminium', p, d, dir * w, 0, 6.73, 0.149, 0.105);
      beam(b, 'girder', p, d, dir * w, 0.16, 0.41, 0.45, 0.87);
      for (const h of [0.94, 1.2, 1.46])
        post(b, 'yellow', p, d, dir * w, h, h + 0.12, 0.154);
    }
    for (const h of [bottom + 0.31, top - 0.71])
      beam(b, 'metal', p, d, 0, h, (tunnel ? 1.54 : 2) * w, 0.24, 0.14);
    const double = exit && w > 4.34;
    for (const branch of double ? [false, true] : [false]) {
      const r = double ? w * 0.47 * (branch ? side : -side) : 0;
      const half = Math.min(double ? w * 0.452 : w * 0.87, 4.44);
      beam(b, 'aluminium', p, d - 0.21, r, bottom - 0.04, half * 2, 0.128, top - bottom + 0.08);
      // The face is just ahead of the backing, with a different UV order
      // for the opposite flow of two-way roads.
      const panel = (dir) => {
        const q = (i, h) => p(d - 0.21 - dir * 0.086, r + i * dir * half, h);
        return [q(-1, bottom), q(1, bottom), q(1, top), q(-1, top)];
      };
      signs.push({
        points: panel(1), road, label: branch ? exit : label,
        exit: branch, side, metres: branch ? metres : 0,
      });
      if (road.twoWay && !branch) signs.push({ points: panel(-1), road,
        label: (road.fa || road.en) ? [road.fa, road.en] : ['مسیر برگشت', 'Return'] });
    }
  }
  function finish() {
    if (!signs.length) return;
    const cols = Math.min(3, signs.length),
      rows = Math.ceil(signs.length / cols);
    const map = graphic(cols * 640, rows * 192, (c) => {
      for (const [i, { road, exit, stop, label, side, metres, paint }] of signs.entries()) {
        c.save();
        c.translate((i % cols) * 640, Math.floor(i / cols) * 192);
        if (paint) {
          c.fillStyle = '#e6e2d4';
          c.textAlign = 'center';
          c.font = label[0] ? 'bold 100px Vazir' : 'bold 81px Inter';
          c.fillText(label[0] || label[1], 320, 155, 587);
          c.beginPath();
          c.moveTo(286, 43);
          c.lineTo(320, 12);
          c.lineTo(354, 43);
          c.strokeStyle = c.fillStyle;
          c.lineWidth = 12;
          c.stroke();
          c.fillRect(313, 12, 14, 53);
          c.restore();
          continue;
        }
        c.fillStyle = stop ? '#91202c' : exit ? '#115c48' : road.motorway ? '#164686' : '#00654c';
        c.fillRect(0, 0, 640, 192);
        c.strokeStyle = c.fillStyle = '#fffcf1';
        c.lineWidth = 5;
        c.beginPath();
        c.roundRect(7, 7, 626, 178, 14);
        c.stroke();
        c.textBaseline = 'middle';
        c.textAlign = 'center';
        const [fa, en] = stop || label;
        const bilingual = fa && en;
        c.font = 'bold 56px Vazir';
        if (fa) c.fillText(fa, 365, bilingual ? 62 : 96, 499);
        c.font = '600 37px Inter';
        if (en) c.fillText(en.replace('Expressway', 'Expwy'), 365, bilingual ? 134 : 96, 499);
        if (stop) {
          c.fillText('BRT', 64, 69);
          c.fillText('10', 64, 122);
          c.restore();
          continue;
        }
        if (metres >= 30) {
          c.font = 'bold 23px Inter';
          c.fillText(metres + ' m', 67, 151, 91);
        }
        c.translate(66, metres >= 30 ? 73 : 98);
        if (exit) c.rotate(side * 0.73);
        c.lineWidth = 15;
        c.beginPath();
        c.moveTo(0, 55);
        c.lineTo(0, -46);
        c.moveTo(-32, -12);
        c.lineTo(0, -48);
        c.lineTo(32, -12);
        c.stroke();
        c.restore();
      }
    });
    const g = new T.BufferGeometry(),
      pos = [],
      uv = [],
      idx = [];
    for (const [i, s] of signs.entries()) {
      pos.push(...s.points.flat());
      const u = ((i % cols) + 0.002) / cols,
        v = 1 - (Math.floor(i / cols) + 0.002) / rows;
      const a = u + 0.996 / cols,
        h = v - 0.996 / rows;
      uv.push(u, h, a, h, a, v, u, v);
      const n = i * 4;
      idx.push(n, n + 1, n + 2, n, n + 2, n + 3);
    }
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    const m = new T.Mesh(
      g,
      lambert(0xffffff, map, { emissive: 0xffffff, emissiveMap: map, emissiveIntensity: 0.23, alphaTest: 0.45 }),
    );
    group.add(m);
    group.userData.signs = m;
  }
  const stop = (points, fa, en) => signs.push({ points, stop: [fa, en] });
  return { add, stop, finish };
}

export function buildSection(b, s, signs, clear) {
  const p = frame(s),
    { l, half: w, bid: road, start, lane } = s;
  const { lanes, tunnel: covered, bridge, link } = road;
  const concrete = covered ? 'stripe' : 'enamel';
  const each = (spacing, emit, shift = 0) => {
    for (let d = Math.ceil((start - shift) / spacing) * spacing - start + shift; d < l; d += spacing)
      if (d >= -0.00001) emit(d);
  };
  const strip = (key, r, t, h, y, d, e) =>
    b.quad(
      key,
      p(d, r, h),
      p(e, r, h),
      p(e, t, y),
      p(d, t, y),
      (e - d) / (covered ? 4 : 6.3),
      Math.hypot(t - r, y - h) / 4.2,
      (start + d) / (covered ? 4 : 6.3),
    );
  const band = (key, r, t, h, y) => strip(key, r, t, h, y, 0, l);
  // Continuous stationing keeps paint and wheel wear in phase at OSM splits.
  band(covered ? 'bore' : 'express', -w, w, 0, 0);
  for (let i = 0; i < lanes; i++) {
    const t = (i - lanes * 0.5) * lane;
    if (!covered)
      b.quad('expressWear', p(0, t, 0.007), p(l, t, 0.007), p(l, t + lane, 0.007), p(0, t + lane, 0.007));
    if (!i) continue;
    if (road.twoWay && i === Math.floor(lanes / 2)) band('yellow', t - 0.088, t + 0.088, 0.02, 0.02);
    else
      for (let d = Math.floor(start / 10) * 10 - start; d < l; d += 10) {
        const a = Math.max(0, d),
          e = Math.min(l, d + 3.38);
        if (e > a) strip(concrete, t - 0.073, t + 0.073, 0.018, 0.018, a, e);
      }
  }
  const cut = s.low < -0.14;
  if (link) rampPaint(b, s, p, each, band);
  if (covered) {
    tunnel(b, s, p, band, each);
    if (s.entrance) mouth(b, s, p, false);
    if (s.exit) mouth(b, s, p, true);
  } else if ((bridge && !cut) || s.high > 1.55) viaduct(b, s, p, band, each, clear);
  for (const i of [-1, 1]) {
    const t = i * w,
      paint = i * (link ? w - 0.82 : lane * lanes * 0.5 + 0.132);
    if (!(s.open & (i < 0 ? 1 : 2))) band(concrete, paint - i * 0.078, paint + i * 0.078, 0.019, 0.019);
    if (link) rampFurniture(b, s, p, i, each, band, clear);
    if (covered) continue;
    if ((!bridge || cut) && s.high <= 1.55) {
      // Skirts and wing walls close the gap between the level carriageway
      // and the varying topography on either side of a cutting.
      const foot = (d, r, add) => {
        const q = p(d, r);
        q[1] = height(q[0], q[2]) + add;
        return q;
      };
      if (!cut)
        b.quad(
          'girder',
          p(0, t),
          p(l, t),
          foot(l, t + i * 0.28, -0.34),
          foot(0, t + i * 0.28, -0.34),
          l / 3,
          1,
        );
      if (cut) {
        b.quad(
          'jersey',
          foot(0, t, 0.48),
          foot(l, t, 0.48),
          foot(l, t + i * 0.65, 0.48),
          foot(0, t + i * 0.65, 0.48),
          l / 3,
          0.27,
        );
        b.quad(
          'slab',
          p(0, t),
          p(l, t),
          foot(l, t, 0.48),
          foot(0, t, 0.48),
          l / 3,
          Math.max(1, -s.low / 2),
        );
        if (s.low < -1.35) {
          band('girder', t - i * 0.023, t - i * 0.023, 1.08, 1.26);
          each(5.52, (d) => {
            const r = t - i * 0.025;
            b.quad(
              'girder',
              p(d, r, 0.2),
              p(d + 0.068, r, 0.2),
              foot(d + 0.068, r, 0.47),
              foot(d, r, 0.47),
            );
          });
        }
      }
    }
    if (road.ashrafi || road.hemmatRamp) {
      ashrafiEdge(b, s, p, i, band, each, beam, clear);
      continue;
    }
    if (link && !cut) continue;
    if (s.open & (i < 0 ? 1 : 2)) continue;
    if (bridge || cut || s.high > 1.55 || i === -1) {
      band('jersey', t - i * 0.43, t - i * 0.43, 0, 0.24);
      band('slab', t - i * 0.43, t - i * 0.244, 0.24, 0.52);
      band('jersey', t - i * 0.244, t - i * 0.185, 0.52, 0.895);
      band('slab', t - i * 0.185, t + 0.086 * i, 0.895, 0.895);
      band('girder', t + 0.086 * i, t + 0.086 * i, 0.895, -0.25);
      if (bridge) {
        band('aluminium', t, t, 1.18, 1.27);
        each(2.8, (d) => beam(b, 'metal', p, d, t, 0.872, 0.083, 0.073, 0.309));
      }
      if (road.sadr && bridge && i === 1) {
        band('noise', t, t, 1.24, 2.77);
        band('noise', t, t - 0.32, 2.77, 3.38);
        for (const y of [1.73, 2.27, 2.75]) band('aluminium', t - 0.016, t - 0.016, y, y + 0.036);
        each(3.21, (d) => {
          beam(b, 'aluminium', p, d, t + 0.014, 0.864, 0.139, 0.11, 1.92);
          b.quad(
            'aluminium',
            p(d, t, 2.75),
            p(d + 0.12, t, 2.75),
            p(d + 0.12, t - 0.34, 3.4),
            p(d, t - 0.34, 3.4),
          );
        });
      }
    } else {
      // Corrugated W-beam outside rail and black/yellow reflector posts.
      band('tarmac', t - i * 0.29, t + i * 0.79, 0, 0);
      for (let j = 0; j < 4; j++)
        band(
          'aluminium',
          t + (j % 2) * 0.082,
          t + ((j + 1) % 2) * 0.082,
          0.481 + j * 0.086,
          0.567 + j * 0.086,
        );
      each(4.1, (d) => beam(b, 'metal', p, d, t + 0.121, -0.18, 0.106, 0.094, 1.01));
    }
    each(12, (d) => beam(b, 'roadStud', p, d, t - i * 0.34, 0.379, 0.068, 0.174, 0.095));
    if (!link && !cut && lanes >= 2 && i === -1) each(38, (d) => lamp(b, p, d, t, lanes >= 3));
    if (!link && !bridge && !cut && s.high < 0.21 && lanes >= 2) {
      each(i === 1 ? 10.3 : 12.9, (d) => {
        const [x, y, z] = p(d, t + i * (i < 0 ? 2.45 : 4.7 + Math.sin(d)));
        const line =
          i > 0 && /modarres|hemmat|hakim|chamran|مدرس|همت|حکیم|چمران/i.test(road.en + road.fa);
        const n = Math.sin(s.start + d);
        const tall = line || n > 0.41;
        const h = tall ? 6.12 + 1.38 * n : 1.53;
        // Check the crown, not just the trunk, under a rising slip road.
        if (clear(x, y + h, z)) b.tree(x, z, h, tall ? (n > 0.3 ? 'cypress' : 'plane') : 'hedge');
      });
    }
  }
  if (s.board) signs.add(s, p);
  if (road.ashrafi) return;
  if (!covered && !cut && road.major && !link && !s.open && lanes >= 2 && road.length > 330) {
    const local = s.start - road.phase;
    // Alternate speed gantries and direction signs on longer straights.
    const station = 261 + Math.ceil((local - 261) / 880) * 880;
    if (station >= local && station < local + l && s.board == null)
      laneControl(b, s, p, station - local);
  }
}
