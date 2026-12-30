import { walks } from './street.js';

// Enghelab, 3000–3500 m: Saadi produce market, Darvazeh Dowlat and the
// Bahar turn. Wall ends and storey heights are the local OSM/search.gz and
// scene.pack front footprints in target/enghelabwalk (Saadi market pin
// 2325,-162; Darvazeh Dowlat metro 2355,-175; Bahar Hotel 2567,-234).
// The pointed gateway tile friezes, shallow brick/timber balconies and
// two-tone pavement links are original interpretations of the old city
// gate's tilework and the Saadi quarter's domestic joinery, not a survey.
const grade = .177;

function wall(x, z, a, t, towardZ) {
  let dx = a - x, dz = t - z;
  const len = Math.hypot(dx, dz);
  let c = dx / len, s = dz / len;
  if (c * towardZ < 0) {
    [x, a] = [a, x]; [z, t] = [t, z];
    c = -c; s = -s;
  }
  return { w: len, p: (u, y, v) => [x + c * u - s * v, y, z + s * u + c * v] };
}

function face(b, p, key, l, r, y, h, v) {
  if (l > r) [l, r] = [r, l];
  b.quad(key, p(l, y, v), p(r, y, v), p(r, y + h, v), p(l, y + h, v));
}

// Five faces of a shallow projection, including its underside and returns.
function relief(b, p, key, l, r, y, h, d) {
  if (l > r) [l, r] = [r, l];
  face(b, p, key, l, r, y, h, d);
  b.quad(key, p(l, y, 0), p(r, y, 0), p(r, y, d), p(l, y, d));
  b.quad(key, p(l, y + h, 0), p(l, y + h, d), p(r, y + h, d), p(r, y + h, 0));
  b.quad(key, p(l, y, 0), p(l, y, d), p(l, y + h, d), p(l, y + h, 0));
  b.quad(key, p(r, y, 0), p(r, y + h, 0), p(r, y + h, d), p(r, y, d));
}

function diamond(b, p, key, u, y, ru, ry, v) {
  b.quad(key, p(u, y + ry, v), p(u - ru, y, v), p(u, y - ry, v), p(u + ru, y, v));
}

function star(b, p, a, c, u, y, r, v) {
  const point = (angle, radius) => p(u + radius * Math.cos(angle), y + radius * Math.sin(angle), v);
  for (let i = 0; i < 8; i++) {
    const angle = i * Math.PI / 4;
    b.quad(i % 2 ? a : c, point(0, 0), point(angle - Math.PI / 8, r * .4),
      point(angle, r), point(angle + Math.PI / 8, r * .4));
  }
}

// Pointed tile niche filled with four horizontal slices plus its springing.
function arch(b, p, key, u, base, spring, apex, half, v) {
  face(b, p, key, u - half, u + half, base, spring - base, v);
  const rise = apex - spring, slices = 4;
  for (let k = 0; k < slices; k++) {
    const t0 = k / slices, t1 = (k + 1) / slices;
    const y0 = spring + rise * t0, y1 = spring + rise * t1;
    const w0 = Math.max(.008, half * Math.pow(1 - t0, .62));
    const w1 = Math.max(.004, half * Math.pow(1 - t1, .62));
    b.quad(key, p(u - w0, y0, v), p(u + w0, y0, v),
      p(u + w1, y1, v), p(u - w1, y1, v));
  }
}

// Darvazeh Dowlat tile arcade above the market row and the east end wall.
function gateArcade(b, f, palette, count) {
  const { w, p } = f, n = count ?? Math.max(1, Math.round((w - .32) / 3.5));
  const clear = w - .32, pitch = clear / n, start = .16;
  face(b, p, 'slate', start, w - start, 4.08, 1.16, .04);
  face(b, p, 'ivory', .08, w - .08, 4, .09, .09);
  face(b, p, 'stoneRose', .08, w - .08, 5.23, .14, .09);
  relief(b, p, 'ivory', .1, w - .1, 5.37, .12, .18);
  const teeth = Math.max(2, Math.floor((w - .7) / .95));
  for (let i = 0; i < teeth; i++) {
    const u = .35 + (i + .5) * (w - .7) / teeth;
    face(b, p, i % 3 ? 'brick' : 'stoneRose', u - .21, u + .21, 5.49, .2, .12);
    face(b, p, 'ivory', u - .21, u + .21, 5.69, .065, .12);
  }
  for (let i = 0; i < n; i++) {
    const u = start + (i + .5) * pitch, half = Math.min(1.08, pitch * .33);
    arch(b, p, 'ivory', u, 4.12, 4.68, 5.19, half + .075, .052);
    arch(b, p, palette[i % palette.length], u, 4.17, 4.66, 5.13, half, .058);
    star(b, p, 'goldLight', 'ivory', u, 4.45, .155, .064);
    diamond(b, p, i % 2 ? 'ivory' : 'goldLight', u, 4.93, .105, .155, .064);
    if (!i) continue;
    const joint = start + i * pitch;
    diamond(b, p, 'bronze', joint, 4.71, .26, .36, .056);
    diamond(b, p, i % 2 ? 'teal' : 'stoneRose', joint, 4.71, .18, .25, .062);
    diamond(b, p, 'ivory', joint, 4.71, .065, .095, .068);
  }
}

// Domestic upper-storey balconies: tile-faced parapets or timber lattice,
// with a shallow stone sill, small wall brackets and an iron-coloured top
// rail. All geometry stays above 3.6 m and projects less than 0.55 m.
function balconies(b, f, bays, style, palette) {
  const { w, p } = f, n = Math.max(1, Math.round(w / 3.45));
  const bay = w / n, depth = .46, py = 4.2, ph = .88;
  const trim = style === 'tile' ? 'stoneRose' : 'umber';
  for (const i of bays ?? [...Array(n).keys()]) {
    if (i < 0 || i >= n) continue;
    const mid = (i + .5) * bay, bw = bay * .77;
    const l = mid - bw / 2, r = mid + bw / 2;
    relief(b, p, style === 'tile' ? 'stoneRose' : 'umber', l - .07, r + .07, 4.02, .18, depth + .05);
    for (const u of [l + .22, r - .22])
      b.quad('bronze', p(u - .13, 3.99, .025), p(u + .13, 3.99, .025),
        p(u + .065, 3.65, .025), p(u - .065, 3.65, .025));
    face(b, p, trim, l, r, py, ph, depth);
    face(b, p, style === 'tile' ? 'slate' : 'umber', l + .065, r - .065,
      py + .06, ph - .12, depth + .008);
    for (const u of [l, r])
      b.quad(trim, p(u, py, .04), p(u, py, depth), p(u, py + ph, depth), p(u, py + ph, .04));
    face(b, p, 'ivory', l - .03, r + .03, py + ph, .12, depth + .012);
    if (style === 'tile') {
      const il = l + .14, ir = r - .14, span = ir - il, yc = py + ph / 2 - .01;
      const key = palette[i % palette.length];
      for (let k = 0; k < 3; k++) {
        const u = il + span * (k + .5) / 3, ru = span / 3 * .34, ry = .21;
        diamond(b, p, 'bronze', u, yc, ru + .022, ry + .03, depth + .016);
        diamond(b, p, key, u, yc, ru, ry, depth + .022);
        diamond(b, p, k === 1 ? 'goldLight' : 'ivory', u, yc, ru * .42, ry * .42, depth + .028);
      }
    } else {
      const il = l + .12, ir = r - .12, iy = py + .09, ih = ph - .18;
      for (let k = 0; k < 5; k++) {
        const u = il + (ir - il) * k / 4;
        face(b, p, k % 2 ? 'teal' : 'jade', u - .022, u + .022, iy, ih, depth + .016);
      }
      for (const yy of [iy + ih * .33, iy + ih * .67])
        face(b, p, 'bronze', il, ir, yy - .024, .048, depth + .024);
      diamond(b, p, 'goldLight', (il + ir) / 2, iy + ih * .5, .075, .11, depth + .032);
    }
  }
}

// Two-tone pointed tile chain in the building-side margin of the authored
// walks, clear of the tactile strip, kerb, grates and furniture strip.
function gateChain(b, run) {
  const { x, z, c, s, w, side } = run;
  const vc = side * .64;
  const g = (u, t) => [x + c * u - s * (vc + t), grade, z + s * u + c * (vc + t)];
  const span = w - .3, n = Math.max(1, Math.floor(span / 1.45));
  const step = span / n, start = -span / 2;
  const palette = x < 2460
    ? ['cobalt', 'teal', 'enamelBlue', 'stoneRose']
    : ['jade', 'teal', 'stoneRose', 'cobalt'];
  for (let i = 0; i < n; i++) {
    const u = start + (i + .5) * step, len = step * .4, half = .145, k = .62;
    const outer = [[u - len, 0], [u - len * .38, half], [u + len * .38, half],
      [u + len, 0], [u + len * .38, -half], [u - len * .38, -half]];
    const inner = outer.map(([du, dt]) => [u + (du - u) * k, dt * k]);
    for (let j = 0; j < 6; j++) {
      const q = (j + 1) % 6;
      b.quad((i + j) % 4 ? 'bronze' : 'ivory',
        g(...outer[j]), g(...outer[q]), g(...inner[q]), g(...inner[j]));
    }
    b.quad(palette[i % palette.length],
      g(...inner[0]), g(...inner[1]), g(...inner[2]), g(...inner[3]));
    b.quad(palette[(i + 1) % palette.length],
      g(...inner[0]), g(...inner[5]), g(...inner[4]), g(...inner[3]));
    if (i < n - 1) {
      const ub = u + step / 2;
      b.quad(i % 2 ? 'stoneRose' : 'slate',
        g(ub, .075), g(ub + .115, 0), g(ub, -.075), g(ub - .115, 0));
    }
  }
}

export function detail(b, q) {
  for (const run of walks) if (run.x > q.a[0] && run.x < q.b[0]) gateChain(b, run);

  // North side: Saadi market row, then the residential frontages to the cut.
  gateArcade(b, wall(2328, -163, 2271, -158, -1),
    ['cobalt', 'teal', 'jade', 'enamelBlue'], 16);
  balconies(b, wall(2459, -168, 2425, -169, -1), [1, 2, 4, 6, 8], 'tile',
    ['teal', 'cobalt', 'stoneRose']);
  balconies(b, wall(2483, -164, 2463, -163, -1), [1, 2, 4], 'wood');
  balconies(b, wall(2568, -167, 2537, -166, -1), [0, 1, 3, 4, 6, 7], 'tile',
    ['jade', 'teal', 'cobalt']);
  balconies(b, wall(2598, -167, 2571, -167, -1), [0, 2, 3, 5, 6], 'wood');
  balconies(b, wall(2612, -169, 2599, -170, -1), [1, 2], 'wood');
  balconies(b, wall(2631, -170, 2622, -170, -1), [0, 2], 'tile',
    ['stoneRose', 'teal', 'jade']);
  balconies(b, wall(2665, -169, 2645, -169, -1), [1, 3, 4], 'tile',
    ['cobalt', 'jade', 'stoneRose']);

  // South side: market frontage, Darvazeh Dowlat corner and Bahar Hotel.
  balconies(b, wall(2208, -198, 2236, -199, 1), [1, 2, 4, 5, 6], 'tile',
    ['stoneRose', 'teal', 'cobalt']);
  balconies(b, wall(2248, -199, 2263, -200, 1), [1, 3], 'wood');
  balconies(b, wall(2284, -200, 2295, -200, 1), [0, 2], 'tile',
    ['teal', 'jade', 'stoneRose']);
  balconies(b, wall(2295, -200, 2307, -200, 1), [1], 'wood');
  balconies(b, wall(2307, -200, 2318, -201, 1), [1, 2], 'tile',
    ['cobalt', 'stoneRose', 'teal']);
  balconies(b, wall(2318, -201, 2330, -201, 1), [1, 2], 'wood');
  balconies(b, wall(2330, -201, 2340, -201, 1), [1], 'tile',
    ['jade', 'teal', 'ivory']);
  balconies(b, wall(2375, -207, 2384, -207, 1), [1], 'tile',
    ['teal', 'cobalt', 'stoneRose']);
  balconies(b, wall(2384, -207, 2391, -207, 1), [1], 'wood');
  balconies(b, wall(2391, -207, 2398, -207, 1), [0], 'tile',
    ['stoneRose', 'teal', 'cobalt']);
  balconies(b, wall(2398, -207, 2408, -208, 1), [1, 2], 'wood');
  balconies(b, wall(2408, -208, 2423, -207, 1), [1, 2], 'tile',
    ['cobalt', 'teal', 'stoneRose']);
  balconies(b, wall(2423, -207, 2437, -209, 1), [1, 2], 'wood');
  balconies(b, wall(2462, -206, 2483, -206, 1), [1, 2, 4], 'tile',
    ['teal', 'stoneRose', 'cobalt']);
  balconies(b, wall(2486, -206, 2511, -207, 1), [1, 3, 4, 6], 'wood');
  balconies(b, wall(2511, -207, 2529, -207, 1), [1, 2, 4], 'tile',
    ['jade', 'teal', 'stoneRose']);
  balconies(b, wall(2529, -207, 2541, -208, 1), [1], 'wood');
  balconies(b, wall(2578, -209, 2600, -210, 1), [0, 1, 3, 4], 'tile',
    ['jade', 'stoneRose', 'teal', 'goldLight']);
  balconies(b, wall(2600, -210, 2622, -210, 1), [1, 2, 4, 5], 'tile',
    ['stoneRose', 'jade', 'cobalt', 'ivory']);
  balconies(b, wall(2622, -210, 2646, -210, 1), [1, 2, 4, 5], 'wood');
  gateArcade(b, wall(2646, -210, 2671, -211, 1),
    ['jade', 'stoneRose', 'teal', 'cobalt'], 7);
  balconies(b, wall(2677, -210, 2696, -210, 1), [1, 3, 4], 'tile',
    ['cobalt', 'jade', 'stoneRose']);
}
