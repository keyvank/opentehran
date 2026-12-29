import { beam } from '../architecture.js';
import { height } from '../terrain.js';
import { tau } from '../plaza.js';
import { bridges, frame, span, blocked, outcrops, walls } from './darband-plan.js';
import { geranium } from './darband-cafes.js';
import { lit } from './darband-craft.js';

const { cos, sin, abs, ceil, max, min } = Math;
const teal = 0x167674, timber = 0x683c26, brass = 0xc48137, dark = 0x343032;
const colors = [0xffc15b, 0x4fe2c9, 0xff7763, 0xffdf98, 0xe59adb];

// Footpath, road-verge links and restaurant courts, in order uphill. The
// Darband–Shirpala trail continues in the base map between village and falls.
const paths = [
  [[2415,-14179],[2413,-14202],[2415,-14218],[2411,-14222],[2406,-14230],
    [2411,-14241],[2402,-14256],[2392,-14274],[2392,-14298],[2374,-14323],[2377,-14330]],
  [[2377,-14330],[2379,-14346],[2379,-14365],[2374,-14386],[2365,-14405],[2355,-14433],
    [2359,-14466],[2370,-14504],[2362,-14525],[2362,-14536],[2355,-14552],[2349,-14580]],
  [[2349,-14580],[2342,-14623],[2352,-14662],[2387,-14700],[2388,-14715],[2393,-14725],
    [2383,-14746],[2367,-14760],[2357,-14764],[2355,-14775],[2346,-14787],[2348,-14803],
    [2345,-14814],[2362,-14831],[2362,-14841],[2355,-14852],[2344,-14865],[2337,-14868],
    [2328,-14869],[2314,-14866],[2310,-14866],[2296,-14874],[2292,-14875],[2278,-14872],
    [2264,-14878],[2245,-14899],[2231,-14920],[2221,-14916]],
  [[2221,-14916],[2209,-14926],[2189,-14949],[2182,-14974],[2176,-15012],[2149,-15054],
    [2142,-15068],[2148,-15076],[2140,-15108],[2134,-15114],[2126,-15118],[2121,-15124],
    [2120,-15134],[2122,-15144],[2119,-15153],[2112,-15157],[2099,-15161],[2095,-15167],[2095,-15180]],
  [[2671,-17139],[2665,-17146],[2667,-17155],[2674,-17155],[2673,-17161],[2680,-17163],
    [2664,-17175],[2651,-17186],[2642,-17189],[2642,-17197],[2645,-17204],[2648,-17219]],
];
const branches = [
  [[[2410,-14205],[2390,-14209],[2375,-14216]], [[2413,-14189],[2396,-14184]]],
  [[[2350,-14414],[2362,-14415]], [[2356,-14443],[2383,-14443]],
    [[2364,-14521],[2375,-14532],[2385,-14530]]],
  [[[2388,-14732],[2405,-14734],[2416,-14734],[2438,-14734]],
    [[2328,-14869],[2327,-14884]], [[2221,-14916],[2221,-14925],[2235,-14934]]],
  [[[2121,-15124],[2114,-15115],[2119,-15090],[2125,-15076]], [[2120,-15138],[2110,-15138]]],
  [[[2651,-17186],[2642,-17179],[2639,-17160],[2627,-17146]], [[2664,-17175],[2672,-17189]]],
];
const streams = [
  [],
  [[2418,-14374],[2387,-14407],[2370,-14431],[2376,-14455],[2376,-14477],[2376,-14493],
    [2379,-14518],[2360,-14533],[2357,-14535],[2343,-14558],[2334,-14590]],
  [[2334,-14590],[2335,-14624],[2334,-14659],[2366,-14691],[2387,-14708],[2406,-14724],
    [2410,-14730],[2408,-14738],[2401,-14748],[2368,-14764],[2349,-14770],[2337,-14779],
    [2334,-14789],[2336,-14801],[2359,-14821],[2367,-14832],[2367,-14842],[2362,-14857],
    [2351,-14872],[2342,-14879],[2330,-14880],[2284,-14866],[2263,-14873],[2233,-14905],[2220,-14925]],
  [[2220,-14925],[2205,-14943],[2199,-14949],[2192,-14962],[2185,-14979],[2182,-14998],
    [2176,-15020],[2165,-15038],[2156,-15064],[2152,-15068],[2138,-15076],[2133,-15102],
    [2148,-15122],[2137,-15148],[2130,-15162],[2120,-15169],[2089,-15171],[2083,-15175],[2077,-15194]],
  [[2622,-17125],[2627,-17169],[2624,-17195],[2646,-17207],[2669,-17242]],
];

// Shale with three separately broken courses and non-concentric ledges.
function rock(b, x, z, w, h, d, seed, y = height(x, z)) {
  const n = h > 4 ? 8 : 5;
  const p = (i, j) => {
    const t = (i % n) * tau / n + seed;
    const r = (1 + sin(t * 23 + j) * 0.18) * [0.83, 1, 0.84, 0.42, 0][j];
    return [x + w * (r * cos(t) + j * 0.035 * sin(seed)),
      y + h * ([-0.58, 0.19, 0.6, 0.91, 1][j] + 0.15 * sin(j * 7 + t * 9) * r),
      z + d * (r * sin(t) + 0.035 * j * cos(seed))];
  };
  for (let j = 0; j < 4; j++) for (let i = 0; i < n; i++) {
    const k = abs(Math.floor(sin(i * 35 + seed * 17 + j) * 10)) % 5;
    b.shale = [0x655b51, 0x786355, 0x8e7561, 0x9a8674, 0xb29983][k];
    b.quad('rock', p(i, j), p(i + 1, j), p(i + 1, j + 1), p(i, j + 1), w * 0.31, h * 0.18);
  }
}

function water(b, path) {
  let t = 0;
  for (let j = 1; j < path.length; j++) {
    const f = span(path[j - 1], path[j]), l = f.length;
    const uv = (u, v) => {
      const [x, z] = f.at(u, v);
      return [x, 0.103, z];
    };
    const wide = 3.32;
    b.quad('current', uv(-1, wide), uv(-1, -wide), uv(l + 1, -wide), uv(l + 1, wide));
    b.parts.current.uv.splice(-8, 8, 0, t - 0.14, 1, t - 0.14, 1, t + (l + 1) / 7, 0, t + (l + 1) / 7);
    t += l / 7;
    for (let u = 1; u < l; u += 2.92) {
      const seed = t * 83 + u, k = Math.round(seed);
      const v = (k % 2 ? 1 : -1) * (2.92 + 0.43 * sin(seed));
      const [x, z] = f.at(u, v);
      if (blocked(x, z) || bridges.some(q => abs((z - q.z) * q.c + (x - q.x) * q.s) < 2.9 &&
          Math.hypot(x - q.x, z - q.z) < q.length + 2.3)) continue;
      const r = 0.52 + 0.24 * sin(k);
      rock(b, x, z, r, r * 0.99, r * 1.21, k);
      if (k % 3 === 0) geranium(b, x, height(x, z) + r, z, k);
    }
  }
}

function globe(b, x, z, h, c = 0xffdb94) {
  const y = height(x, z);
  b.lathe(dark, x, z, y, [[0.126, 0.02], [0.115, 0.53], [0.05, 0.69], [0.058, h - 0.21], [0.18, h]], 6);
  b.bulb(x, y + h + 0.18, z, 0.25, c);
  b.floor('lampPool', x, z, 7.4, 7.4, 0.241);
}

function festoon(b, a, end, high, seed, flags = false) {
  const f = span(a, end), l = f.length, n = max(6, Math.round(l / 1.06));
  const left = height(...a) + high, right = height(...end) + high;
  const p = (j, h = 0) => {
    const t = j / n, [x, z] = f.at(l * t, 0);
    return [x, h + left * (1 - t) + right * t - sin(Math.PI * t) * (l * 0.071), z];
  };
  for (const [x, z] of [a, end]) b.box(dark, x, height(x, z), z, 0.086, high + 0.14, 0.086);
  for (let j = 0; j < n; j++) {
    b.quad(dark, p(j), p(j + 1), p(j + 1, 0.033), p(j, 0.033));
    if (flags && j % 2) {
      const t = p(j + 0.55, -0.5);
      b.quad([0xd03842, teal, 0xffad31, 0x326999, 0xbc3666][(seed + j) % 5], p(j + 0.16), p(j + 0.81), t, t);
    } else {
      const [x, y, z] = p(j + 0.5);
      b.box(dark, x, y - 0.17, z, 0.046, 0.19, 0.046);
      b.bulb(x, y - 0.23, z, flags ? 0.117 : 0.09, colors[(j + seed) % 5]);
    }
  }
}

function footbridge(b, f, i) {
  const l = f.length, N = ceil(l / 0.31), dye = i % 2 ? 0xbc4432 : teal;
  const p = (u, v, h) => {
    const [x, z] = f.at(u, v);
    return [x, height(x, z) + h, z];
  };
  // Deck and railing bases follow the same walking surface as the player.
  for (let j = 0; j < N; j++) {
    const a = l * j / N, d = l * (j + 1) / N;
    for (const s of [-1, 1]) {
      const x = 1.79 * s;
      b.quad(j % 3 ? 0xb37546 : 0x92603b, p(a, 0, 0.247), p(d - 0.009, 0, 0.247),
        p(d - 0.009, x, 0.247), p(a, x, 0.247));
      b.quad(timber, p(a, x, 0.25), p(d, x, 0.25), p(d, x, 0.001), p(a, x, 0.001));
    }
  }
  const count = ceil(l / 1.6);
  for (const s of [-1, 1]) {
    const v = 1.62 * s;
    for (let j = 0; j <= count; j++) {
      const a = l * j / count, d = l * (j + 1) / count, [x, y, z] = p(a, v, 0.1);
      b.box(dye, x, y, z, 0.133, 1.21, 0.133);
      if (j % 2 === 0) b.bulb(x, y + 1.29, z, 0.12);
      if (j === count) break;
      for (const h of [0.39, 1.23]) beam(b, dye, p(a, v, h), p(d, v, h), 0.092);
      for (const h of [0.44, 1.2]) beam(b, brass, p(a, v, h), p(d, v, 1.64 - h), 0.051);
    }
  }
  const [x, z] = f.at(l / 2, 0);
  b.floor('lampPool', x, z, 9, 9, 0.265);
}

function retainingWall(b, f) {
  const n = ceil(f.length / 1.65), pitch = f.length / n;
  const p = (i, offset, h) => {
    const [x, z] = f.at(pitch * i, offset);
    return [x, height(x, z) + h, z];
  };
  for (let i = 0; i < n; i++) {
    for (const v of [-0.17, 0.17]) {
      b.quad('stone', p(i, v, -0.22), p(i + 1, v, -0.22), p(i + 1, v, f.h), p(i, v, f.h),
        pitch * 0.38, f.h * 0.51);
    }
    beam(b, 0xcbb593, p(i, 0, f.h), p(i + 1, 0, f.h), 0.45, 0.096);
    if (f.h < 1) beam(b, teal, p(i, 0, f.h + 0.38), p(i + 1, 0, f.h + 0.38), 0.068);
    const [x, y, z] = p(i, 0, f.h);
    if (f.h < 1) b.box(teal, x, y, z, 0.059, 0.38, 0.059);
    if (i % 3 === 0) {
      b.box(teal, x, y, z, 0.09, 0.51, 0.09);
      b.bulb(x, y + 0.62, z, 0.15);
      b.floor('lampPool', x, z, 4.3, 4.3, 0.21);
    } else if (f.section !== 4) {
      const [u, h, v] = p(i + 0.5, 0, f.h);
      b.lathe(0xac5731, u, v, h, [[0.106, 0], [0.19, 0.28], [0, 0.28]], 6);
      geranium(b, u, h + 0.31, v, i, 0.39);
    }
  }
}

function path(b, points, w, branch, s) {
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1], c = points[i], f = span(a, c), l = f.length;
    b.road(a, c, w + 0.66, branch ? 0.12 : 0.141, 'path');
    b.road(a, c, w, branch ? 0.129 : 0.154, 'flags');
    if (branch) continue;
    // Occasional cross-bands break the long inclines into shallow stone treads.
    for (let j = 0.35; j < l; j += s === 4 ? 0.79 : 2.5) {
      const k = f.at(j, -w * 0.49), q = f.at(j, w * 0.49);
      const p = (pt, t) => [pt[0] + f.c * t, 0.165, pt[1] - f.s * t];
      b.quad('path', p(k, 0), p(q, 0), p(q, 0.112), p(k, 0.112));
    }
    if (l > 14 && s !== 4 && !(s === 1 && (i === 6 || i === 12))) {
      const side = i % 2 ? -1 : 1;
      const [x, z] = f.at(l * 0.53, side * (w / 2 + 0.66));
      if (!blocked(x, z, true)) globe(b, x, z, 2.63, colors[(s + i) % 5]);
    }
    if (l > 10 && ((s < 2 && i > 2 && !(s === 1 && i === 6)) || (s === 3 && i > 8 && i < 16))) {
      festoon(b, f.at(l * 0.24, -w / 2 - 0.46), f.at(l * 0.52, w / 2 + 0.46), 4.65, i, i % 3 !== 1);
    }
  }
}

// Both the garden veil and the twin falls are continuous fluted ribbons.
// The v coordinate increases towards the source, as it does along the river.
function falls(b, garden) {
  const f = garden ? frame(2346, -14435, 90) : frame(2627, -17169);
  const h = garden ? 12 : 19, radius = garden ? 4.6 : 8.9, base = height(f.x, f.z);
  for (let j = -3; j <= 3; j++) {
    const [x, z] = f.at(j * radius / 3, -radius * 0.58 + 0.27 * sin(j + 1));
    rock(b, x, z, radius * 0.52, h * (0.95 + 0.12 * cos(j * 8)), radius * 0.48, 11 + j, base);
    const [u, v] = f.at(j * radius / 3, -1.08);
    rock(b, u, v, radius * 0.35, h * (0.29 + 0.19 * cos(j + 11)), radius * 0.39, 21 + j, base);
    if (garden && abs(j) === 3) b.flora(x - 1.6, z, h * 1.47);
  }
  for (const side of [-1, 1]) {
    const center = side * radius * (garden ? 0.16 : 0.42), w = radius * (side < 0 ? 0.22 : 0.14);
    const p = (j, k) => {
      const t = j / 12, v = radius * (0.42 * (1 - t) ** 2 + 0.2 * (1 - t) - 0.12) + 0.08 * sin(k * 2.33 + j);
      const [x, z] = f.at(center + w * (k / 3 + 0.07 * sin(j * 2 + side)) * (1.27 - 0.45 * t), v);
      return [x, (1 - t) * (height(x, z) + 0.15) + t * (base + h * 0.9), z];
    };
    for (let j = 0; j < 12; j++) for (let k = -3; k < 3; k++) {
      b.quad('cascade', p(j, k), p(j, k + 1), p(j + 1, k + 1), p(j + 1, k), 0.19, 0.37);
      b.parts.cascade.uv.splice(-8, 8, k * 0.16, j * 0.37, (k + 1) * 0.16, j * 0.37,
        (k + 1) * 0.16, (j + 1) * 0.37, k * 0.16, (j + 1) * 0.37);
    }
    for (let i = 0; i < 13; i++) {
      const [x, z] = f.at(center + w * cos(i * 2), radius * 0.5 + 0.53 * sin(i));
      b.ball(0xc3eeec, x, height(x, z) + 0.18, z, 0.41, 0.24, 0.53, 5);
    }
  }
}

function monument(b) {
  // The core square already supplies the 3.08 m climber, his stick, rock
  // plinth, curb and two lamps. Fit our rope, pack straps and plaque around it.
  b.floor('flags', 2414, -14195, 23, 28, 0.104, 3.76);
  const f = frame(2414, -14194);
  const p = (x, y, z) => [2414 + x, y + height(2414 + x, -14194 + z), -14194 + z];
  for (let i = 0; i < 3; i++) {
    const line = j => p(0.33 + 0.27 * cos(j * tau / 18) + i * 0.05,
      3.17 + 0.54 * sin(j * tau / 18) + i * 0.041, 0.49 - 0.057 * i);
    for (let j = 0; j < 18; j++) b.rod(0x986135, line(j), line(j + 1), 0.031, 0.031, 5);
  }
  for (const s of [-1, 1]) {
    b.rod(0x724730, p(s * 0.23, 4.03, -0.18), p(s * 0.26, 3.8, 0.265), 0.074);
    b.rod(0x724730, p(s * 0.26, 3.8, 0.265), p(s * 0.21, 3.39, 0.23), 0.067);
  }
  b.local(f).sign('sarband', 0, 1.08, 1.58, 1.91, 0.51);
  b.floor('lampPool', 2414, -14194, 10.1, 10.1, 0.26);
  for (let j = 0; j < 50; j++) {
    const a = tau * j / 50;
    if (abs(cos(a)) < 0.39) continue;
    const x = 2414 + 2.05 * cos(a), z = -14194 + 2.04 * sin(a);
    geranium(b, x, height(x, z) + 0.37, z, j, 0.47);
  }
}

function marker(b, x, z, angle, key) {
  const p = b.local(frame(x, z, angle));
  for (const s of [-1, 1]) p.box(timber, s * 1.15, -0.65, 0, 0.12, 3.26, 0.12);
  p.sign(key, 0, 2.03, 0.1, 2.94);
  p.box(lit(0xffcc79), 0, 2.51, 0.08, 3.12, 0.068, 0.28);
}

const markers = [
  [[2419,-14218,-19,'trail'], [2393,-14203,10,'lift']],
  [[2376,-14340,6,'uphill'], [2362,-14467,15,'uphill']],
  [[2346,-14619,23,'uphill'], [2328,-14865,99,'village']],
  [[2115,-15121,22,'village'], [2091,-15164,82,'uphill']],
  [[2639,-17153,-17,'falls'], [2643,-17186,17,'shelter']],
];
const strands = [
  [[2404,-14222,2417,-14227],[2392,-14269,2402,-14274],[2386,-14294,2397,-14291]],
  [[2349,-14404,2363,-14404],[2350,-14429,2365,-14434],[2368,-14437,2381,-14436],
    [2366,-14449,2381,-14454],[2361,-14492,2373,-14488],[2364,-14516,2377,-14510],
    [2365,-14526,2378,-14521],[2354,-14560,2364,-14553]],
  [[2414,-14739,2433,-14739],[2318,-14873,2336,-14877],[2222,-14920,2236,-14927]],
  [[2169,-15013,2179,-15010],[2110,-15116,2128,-15121],[2112,-15137,2125,-15140]],
  [],
];
const woods = [
  [[2421,-14180],[2404,-14195],[2420,-14207],[2386,-14203],[2387,-14213],[2393,-14214],
    [2405,-14224],[2416,-14249],[2408,-14254],[2391,-14265],[2398,-14273],[2386,-14295],
    [2395,-14305],[2385,-14313],[2370,-14321],[2381,-14330]],
  [[2366,-14343],[2385,-14351],[2383,-14367],[2369,-14370],[2354,-14391],[2383,-14390],
    [2364,-14397],[2353,-14402],[2342,-14428],[2351,-14442],[2377,-14430],[2379,-14454],
    [2383,-14460],[2393,-14464],[2381,-14468],[2368,-14464],[2354,-14462],[2354,-14472],
    [2385,-14488],[2372,-14492],[2361,-14499],[2381,-14509],[2355,-14520],[2376,-14537],
    [2368,-14541],[2348,-14540],[2345,-14550],[2361,-14565],[2353,-14571]],
  [[2364,-14631],[2330,-14642],[2364,-14666],[2388,-14694],[2395,-14704],[2416,-14719],
    [2429,-14722],[2421,-14744],[2430,-14744],[2406,-14751],[2378,-14741],[2348,-14773],
    [2360,-14796],[2341,-14806],[2355,-14812],[2360,-14844],[2335,-14872],[2318,-14871],
    [2321,-14885],[2299,-14859],[2291,-14883],[2270,-14870],[2251,-14897],[2235,-14923],[2227,-14939]],
  [[2171,-14993],[2171,-15013],[2142,-15048],[2136,-15067],[2138,-15088],[2138,-15103],
    [2126,-15114],[2108,-15116],[2117,-15128],[2128,-15149],[2100,-15167]],
  [],
];

export function walk(b, section) {
  const village = section === 3;
  path(b, paths[section], [5.4, 5, 3.65, 4.2, 3][section], false, section);
  for (const points of branches[section]) path(b, points, village ? 3.9 : 4.35, true, section);
  water(b, streams[section]);
  if (section === 1) water(b, [[2376,-14477],[2335,-14480]]);
  if (section === 0) monument(b);
  if (section === 1 || section === 4) falls(b, section === 1);
  if (section === 1) {
    b.floor('flags', 2355, -14416, 14, 29, 0.106, 3.6);
    b.floor('flags', 2381, -14444, 6, 24, 0.108, 3.6);
    b.road([2350,-14435], [2369,-14434], 2.71, 0.117, 'current');
  }
  if (section === 3) b.floor('flags', 2118, -15133, 18, 30, 0.108, 3.6);
  for (const f of walls) if (f.section === section) retainingWall(b, f);
  bridges.forEach((f, i) => { if (section === f.section) footbridge(b, f, i); });
  markers[section].forEach(m => marker(b, ...m));
  strands[section].forEach(([x, z, u, v], i) => festoon(b, [x, z], [u, v], 5.3, i, i % 2 === 1));
  for (const [x, z, r, seed] of outcrops[section])
    rock(b, x, z, r, r * (1.46 + abs(sin(seed * 13))), r * 1.2, seed);
  woods[section].forEach(([x, z], i) => {
    b.flora(x, z, 8.6 + 4.5 * abs(sin(x)), i % 6 === 0 ? 'cypress' : 'plane');
    if (i % 3 === 1) b.flora(x + 1.18, z - 1, 4.9, 'cypress');
  });
}
