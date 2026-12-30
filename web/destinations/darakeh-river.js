import { height } from '../terrain.js';
import { beam } from '../architecture.js';
import { tau } from '../plaza.js';
import { span, stream, trail, crags, bridges, edges, gate, gardenGate, cascade, markers, blocked } from './darakeh-plan.js';
import { wood, iron, cedar, ivory, teal, blue, ruby, brass, planter, strand } from './darakeh-kit.js';

const { abs, sin, cos, ceil } = Math;
const shale = [0x93806b, 0x74675d, 0x625958, 0xa59581, 0x897664, 0x948878];

function boulder(b, x, z, w, h, d, seed, y = height(x, z)) {
  const n = h > 2 ? 8 : 5;
  const layers = h > 2 ? [[0.88,-0.65],[1,0.2],[0.84,0.51],[0.68,0.87],[0.19,1]]
    : [[1,-0.55],[0.93,0.49],[0.47,0.95]];
  const ring = layers.map(([r, a], j) => Array.from({ length: n }, (_, i) => {
    const t = seed + tau * i / n, f = r * (1 + 0.13 * cos(13 * t + j * 2));
    return [x + w * (f * cos(t) + a * 0.17 * sin(seed)), y + h * (a + f * 0.13 * sin(7 * t)),
      z + d * (f * sin(t) + a * 0.24 * cos(seed))];
  }));
  for (let j = 0; j < ring.length; j++) for (let i = 0; i < n; i++) {
    const k = (i + 1) % n, top = [x, y + h, z];
    b.tint = shale[Math.floor(abs(sin(seed * 71 + j * 7 + i) * 55)) % shale.length];
    b.quad('rock', ring[j][i], ring[j][k], ring[j+1]?.[k] ?? top, ring[j+1]?.[i] ?? top,
      w / 3, h / 4);
  }
}

// Miter the two banks once per bend. Chainage supplies continuous UVs for
// the moving current, also across the seams between streamed reaches.
function ribbon(b, lines, reach, wet) {
  const line = lines.flatMap((p, i) => i ? p.slice(1) : p);
  const frames = line.slice(1).map((p, i) => span(line[i], p));
  const start = lines.slice(0, reach).reduce((a, p) => a + p.length - 1, 0);
  const edge = (i, side) => {
    const p = frames[i-1] ?? frames[0], q = frames[i] ?? frames.at(-1);
    const r = side * (wet ? 3.17 : 1.77) / (1 + q.s * p.s + q.c * p.c);
    return [line[i][0] + r * (p.s + q.s), wet ? 0.071 : 0.113, line[i][1] + r * (p.c + q.c)];
  };
  let t = 0;
  for (let i = 0; i < start + lines[reach].length - 1; i++) {
    const f = frames[i], next = t + f.length / (wet ? 5.3 : 3.2);
    if (i >= start) {
      const key = wet ? 'river' : 'flags';
      b.quad(key, edge(i, -1), edge(i, 1), edge(i+1, 1), edge(i+1, -1));
      b.parts[key].uv.splice(-8, 8, 0,t, 1,t, 1,next, 0,next);
      if (wet) rapids(b, f, i, reach);
    }
    t = next;
  }
}

function rapids(b, f, seed, reach) {
  // Keep the banks next to the narrow village paths low. Break up the
  // centre with exposed rock, pale wakes and smaller rounded cobbles.
  for (let j = 0; j < f.length - 1.5; j += 2.45) {
    const t = seed * 31 + j * 5.2;
    const mid = sin(t) > 0.39;
    const v = mid ? 1.33 * cos(t) : (cos(t) > 0 ? 1 : -1) * (2.76 + 0.34 * sin(t));
    const [x, z] = f.at(j + 1, v);
    if (blocked(x, z) || z > -12298 ||
        trail[reach].some(([a,c], i, path) => {
          if (!i) return false;
          const dx = path[i-1][0] - a, dz = path[i-1][1] - c;
          const t = Math.min(1, Math.max(0, ((x-a)*dx+(z-c)*dz)/(dx*dx+dz*dz)));
          return Math.hypot(x-a-dx*t, z-c-dz*t) < 2;
        }) ||
        bridges.some(g => {
          const dx = x - g.x, dz = z - g.z, u = dx * g.c - dz * g.s;
          return u > -1 && u < g.length + 1 && abs(dx * g.s + dz * g.c) < g.width + 0.91;
        })) continue;
    const r = 0.38 + 0.17 * sin(t * 1.7);
    boulder(b, x, z, r, r * 0.88, r * 1.25, t);
    if (!mid) continue;
    const p = (a, v) => {
      const [u, w] = f.at(j + a, v);
      return [u, height(u, w) + 0.102, w];
    };
    for (const k of [-1, 1]) b.quad('foam', p(-0.2, v + k * 0.57), p(0.13, v + k * 0.62),
      p(1.34, v + k * 0.37), p(1.2, v + k * 0.16));
  }
}

function parapet(b, f, side, from, to, style) {
  const q = b.local(f), n = ceil((to - from) / (style === 'wall' ? 3.1 : 1.94));
  const p = (u, h) => [u, q.base(u, side) + h, side];
  const color = style === 'blue' || style === 'fork' ? blue : teal;
  for (let i = 0; i <= n; i++) {
    const u = from + (to - from) * i / n, next = from + (to - from) * (i + 1) / n;
    const y = q.base(u, side);
    if (style === 'wall') {
      if (i === n) break;
      const a = i % 2 ? 1.6 : 1.37, h = i % 2 ? 1.37 : 1.6;
      for (const v of [-0.2, 0.2]) {
        const face = (t, dy) => [t, q.base(t, side) + dy, v];
        q.quad('stone', face(u,-0.35), face(next,-0.35), face(next,h), face(u,a), 1.5, 0.92);
      }
      beam(q, 0x9a8674, p(u, a), p(next, h), 0.51, 0.14);
      if (i % 3 === 1) planter(q, u, y + a + 0.07, 0, 0.95, i);
      continue;
    }
    const post = style ? color : 0xb16435, cap = style ? 1.24 : 1.07;
    q.box(post, u, y + 0.01, side, 0.127, cap + 0.06, 0.127);
    q.box(ivory, u, y + 0.11, side, 0.23, 0.23, 0.23);
    if (style && (i === 0 || i === n)) {
      q.box(iron, u, y + cap, side, 0.09, 0.53, 0.09);
      q.bulb(u, y + cap + 0.59, side, 0.145);
    }
    if (i === n) break;
    beam(q, color, p(u, cap), p(next, cap), 0.101);
    beam(q, color, p(u, 0.55), p(next, 0.55), 0.06);
    if (!style) {
      beam(q, 0xa5917c, p(u, 0.14), p(next, 0.14), 0.22, 0.26);
      continue;
    }
    for (let j = 1; j < 5; j++) {
      const v = u + (next - u) * j / 5;
      q.box(color, v, q.base(v, side) + 0.23, side, 0.037, 0.98, 0.037);
    }
    if (style === 'flowers' || style === 'vine')
      planter(q, (u + next) / 2, (y + q.base(next, side)) / 2 + cap, side, next - u - 0.08, i);
  }
}

function crossing(b, f) {
  const q = b.local(f), n = ceil(f.length / 0.28);
  const p = (u, v, h) => [u, q.base(u, v) + h, v];
  for (let i = 0; i < n; i++) {
    const a = i * f.length / n, d = (i + 1) * f.length / n;
    const w = f.width + 0.13;
    for (const s of [-1, 1]) {
      const v = w * s;
      q.quad([0xb4855e,0xb97e4d,0xc39570][i % 3], p(a, 0, 0.201), p(d-0.01, 0, 0.201),
        p(d-0.01, v, 0.201), p(a, v, 0.201));
      q.quad(iron, p(a,v,0.2), p(d,v,0.2), p(d,v,0.04), p(a,v,0.04));
    }
  }
  for (const [v, start, end] of f.rails) parapet(b, f, v, start, end, f.style);
  q.floor('lampPool', f.length / 2, 0, 8.4, 6, 0.238);
}

function portal(b, f, garden) {
  const q = b.local(f);
  const y = garden ? 3.5 : 3.95;
  for (const s of [-1, 1]) {
    const x = 2.28 * s, h = q.base(x, 0);
    q.box('stone', x, h - 0.2, 0, 0.82, 1.65, 0.85);
    q.box(0xbd9d78, x, h + 1.4, 0, 0.92, 0.14, 0.95);
    q.box(wood, x, h + 1.54, 0, 0.43, y - h - 1.4, 0.45);
    for (const v of [-0.24, 0.24]) {
      beam(q, cedar, [x, y - 1.23, v], [s * 1.07, y - 0.09, v], 0.09, 0.22);
      q.box(brass, x, y - 1.35, v, 0.46, 0.14, 0.058);
    }
    q.bulb(x, y - 0.36, 0.47, 0.19);
    q.box(iron, x, y - 0.19, 0.47, 0.41, 0.09, 0.41);
    if (garden) for (let i = 0; i < 24; i++) {
      const u = x + sin(i * 0.56) * 0.26, a = h + 1.42 + i * 0.09, d = 0.28 * cos(i * 0.56);
      q.quad(i % 3 ? 0x3e793a : 0x739137, [u,a,d], [u+0.16,a+0.11,d+0.1],
        [u+0.09,a+0.24,d+0.15], [u-0.14,a+0.13,d+0.14]);
      if (i % 3 === 1) q.bulb(u, a+0.13, d+0.16, 0.057, 0xf473a3);
    }
  }
  q.box(wood, 0, y - 0.12, 0, 6.28, 0.3, 0.62);
  if (!garden) {
    for (const s of [-1, 1]) {
      q.quad(teal, [0,y+1.79,-0.85], [0,y+1.79,0.85], [3.31*s,y+0.21,0.85], [3.31*s,y+0.21,-0.85]);
      for (const v of [-0.84, 0.84]) beam(q, 0xc16233, [0,y+1.79,v], [3.31*s,y+0.21,v], 0.12, 0.19);
      for (let i = 1; i <= 5; i++)
        q.box(wood, s * i * 0.465, y + 0.12, 0, 0.09, 1.6 - i * 0.22, 0.12);
    }
    q.sign('start', 0, y + 0.16, 0.41, 4.65);
    // At the fork, the riverside path leaves to the right immediately
    // after the crossing. The wide lane under the gable heads up the hill.
    q.sign('river', 3.56, 2.26, 0.17, 2.39);
    q.box(wood, 3.64, 2.2, 0.02, 2.74, 0.13, 0.18);
    for (const s of [-1, 1]) beam(q, brass, [4.85,2.26+s*0.32,0.18], [5.24,2.26,0.18], 0.11, 0.146);
  } else {
    q.sign('jooybar', 0, y + 0.2, 0.92, 4.73);
    for (let i = -4; i <= 4; i++) q.box(cedar, 0.7 * i, y + 0.19, 0, 0.16, 0.21, 1.72);
    planter(q, 0, y + 0.84, 0.84, 4.5);
  }
  strand(q, [-2.26,y-0.15,0], [2.26,y-0.15,0], 8, 0.37);
  q.floor('lampPool', 0, 0, 10, 9, 0.243);
}

// Darakeh's stacked garden weirs. Fan sheets of water out over three
// receding rows of projecting masonry before they join the current.
function weir(b) {
  const q = b.local(cascade);
  q.box('stone', 0, -0.84, -1.42, 12.5, 4.3, 1.82);
  for (let i = 0; i < 3; i++) {
    const v = i * 0.62, y = 3.36 - i * 1.08;
    for (let j = -4; j <= 4; j++) {
      const x = j * 1.34;
      q.box('stone', x, -0.82, v - 0.36, 1.31, y + 0.76, 0.82);
      q.box(0xab9981, x, y - 0.09, v, 1.29, 0.11, 0.31);
      if ((j + i) % 3 === 0) continue;
      const h = i === 2 ? q.base(x, v + 0.92) + 0.11 : y - 1.06;
      q.quad('foam', [x-0.62,h,v+0.93], [x+0.52,h,v+0.95],
        [x+0.42,y-0.16,v+0.52], [x-0.4,y-0.17,v+0.46]);
      q.quad('foam', [x-0.4,y-0.17,v+0.46], [x+0.42,y-0.16,v+0.52],
        [x+0.33,y+0.018,v-0.18], [x-0.26,y+0.02,v-0.18]);
    }
  }
  for (let j = -2; j <= 2; j++) planter(q, j * 2.45, 3.46, -0.61, 2.25, j + 2);
  q.floor('lampPool', 0, 1.9, 12, 6, 0.183);
}

// Plane canopy and smaller understorey use OpenTehran's instanced grove.
const orchard = [
  [[-1579,-12291],[-1581,-12306],[-1564,-12305],[-1557,-12316],[-1571,-12316],[-1570,-12329],
    [-1556,-12328],[-1577,-12338],[-1578,-12345],[-1584,-12354],[-1566,-12355],[-1569,-12365],
    [-1587,-12366],[-1587.5,-12378],[-1573,-12374],[-1599,-12382.8],[-1572,-12397],[-1589,-12408],
    [-1571,-12409],[-1587,-12419],[-1570,-12423]],
  [[-1586,-12429],[-1576,-12433],[-1599,-12430],[-1580,-12446],[-1600,-12453],[-1586,-12456],
    [-1607,-12457],[-1603,-12467],[-1614,-12477],[-1586,-12472],[-1593,-12491],
    [-1619,-12495],[-1628,-12505],[-1606,-12512],[-1632,-12517],[-1616,-12530],[-1636,-12533],
    [-1614,-12537],[-1610,-12548],[-1631,-12543],[-1642,-12551],[-1632,-12561],[-1618,-12562],[-1645,-12571]],
  [[-1649,-12583],[-1626,-12586],[-1649,-12599],[-1634,-12602],[-1656,-12616],[-1639,-12619],
    [-1666,-12619],[-1652,-12634],[-1682,-12627],[-1666,-12638],[-1694,-12639],[-1667,-12651],
    [-1709,-12644],[-1694,-12652],[-1696,-12664],[-1720,-12662],[-1710,-12668],[-1729,-12674],
    [-1712,-12681],[-1730,-12689],[-1698,-12694],[-1716,-12705],[-1735,-12706]],
];

function landscape(b, reach) {
  for (const [i, [x, z]] of orchard[reach].entries()) {
    const h = 9.3 + 2.5 * sin(i * 5.4) + (i % 3 === 1 ? 2 : 0);
    b.tree(x, z, h, 'plane', 0.02);
    const u = x + sin(i) * 1.36, v = z + cos(i) * 1.31;
    if (!blocked(u, v, true)) b.tree(u, v, 1.05 + 0.61 * abs(cos(i)), 'hedge');
  }
  for (const [r, x, z, w, h] of crags) if (r === reach) {
    boulder(b, x, z, w, h, w * 0.92, x * z);
    for (let j = 0; j < 6; j++) {
      const t = j * 2.4 + x, u = x + w * 0.76 * cos(t), v = z + w * 0.67 * sin(t);
      boulder(b, u, v, w * 0.33, h * (0.32 + j * 0.07), w * 0.27, t);
    }
  }
}

function marker(b, f, text) {
  const q = b.local(f);
  for (let j = 0; j < 5; j++) q.box(j % 2 ? ruby : ivory, 0, j * 0.54, 0, 0.15, 0.54, 0.15);
  q.sign(text, 0, 2.21, 0.12, 2.35);
  q.bulb(0, 2.76, 0);
}

export function river(b, reach) {
  ribbon(b, trail, reach, false);
  ribbon(b, stream, reach, true);
  for (const f of bridges) if (reach === f.reach) crossing(b, f);
  for (const f of edges) if (reach === f.reach) parapet(b, f, 0, 0, f.length, f.style);
  for (const f of markers) if (reach === f.reach) marker(b, f, f.text);
  landscape(b, reach);
  if (!reach) {
    portal(b, gate, false);
    b.road([-1578,-12302], [-1573,-12299], 3.7, 0.106, 'flags');
    b.road([-1584,-12380], [-1600,-12381], 4.6, 0.109, 'flags');
    for (const [x, z, a, v] of [[-1588,-12373,-1573,-12380],[-1595,-12388,-1569,-12391],
      [-1596,-12403,-1571,-12397]]) {
      for (const [u, w] of [[x,z],[a,v]]) b.box(iron, u, height(u,w)-0.07, w, 0.068, 5.19, 0.068);
      strand(b, [x,height(x,z)+5,z], [a,height(a,v)+5,v], 20, 1.16);
    }
    // Low water-worn stones along the east abutment of the flower bridge.
    for (let j = 0; j < 19; j++) {
      const z = -12376 - 0.4*j, x = -1576.45 - j*0.14 + 0.6*sin(j*4);
      const r = 0.41 + 0.2*cos(j*2.7);
      boulder(b, x, z, r, r*0.83, r*0.75, j);
      if (j % 4 === 1) {
        const p = (u, w) => [u, height(u,w)+0.085, w];
        b.quad('foam', p(x-0.8,z+1.3), p(x-0.31,z+0.8), p(x-0.27,z), p(x-0.61,z-0.2));
      }
    }
  } else if (reach === 2) {
    portal(b, gardenGate, true);
    weir(b);
    b.road([-1688,-12640], [-1688,-12648], 4.1, 0.123, 'flags');
  }
}
