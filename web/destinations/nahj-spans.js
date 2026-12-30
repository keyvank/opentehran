import { bridges } from '../bridges.js';
import { height } from '../terrain.js';
import { beam } from '../architecture.js';
import { both, point } from './nahj-park.js';

const { hypot } = Math;
const aseman = 616050820, nahj = 402158403, hemmat = 182547030;

// Keep the centreline bends and the exact treads and 6-piece end ramps from
// Overpasses. This is a skin and superstructure, not a second collision deck:
// visitors under the suspension span can still cross on 384648005.
function stations({ line, width }) {
  const len = (a, q) => hypot(a[0] - q[0], a[1] - q[1]);
  const dist = [0];
  for (let i = 1; i < line.length; i++) dist.push(dist.at(-1) + len(line[i], line[i - 1]));
  const L = dist.at(-1), ramp = 5.4 * 2.9;
  const y0 = height(...line[0]), y1 = height(...line.at(-1));
  const plan = d => {
    let i = 1;
    while (i + 1 < dist.length && d > dist[i]) i++;
    const a = line[i - 1], q = line[i], l = dist[i] - dist[i - 1];
    const c = (q[0] - a[0]) / l, s = (q[1] - a[1]) / l;
    return [a[0] + (d - dist[i - 1]) * c, a[1] + (d - dist[i - 1]) * s, c, s];
  };
  const profile = [];
  for (let i = 6; i > 0; i--) {
    const d = -ramp * i / 6;
    profile.push([d, height(...plan(d)) + 5.4 - (5.4 - 0.049) * i / 6]);
  }
  profile.push([0, y0 + 5.4]);
  for (let i = 1; i < dist.length; i++) {
    const l = dist[i] - dist[i - 1], n = Math.ceil(l / 12);
    for (let j = 1; j <= n; j++) {
      const d = dist[i - 1] + j * l / n;
      profile.push([d, 5.4 + Math.max(height(...plan(d)), y0 + (y1 - y0) * d / L)]);
    }
  }
  for (let i = 1; i <= 6; i++) {
    const d = L + ramp * i / 6;
    profile.push([d, height(...plan(d)) + 5.4 - (5.4 - 0.049) * i / 6]);
  }
  function p(d, v = 0, h = 0) {
    let i = 1;
    while (i + 1 < profile.length && d > profile[i][0]) i++;
    const [a, u] = profile[i - 1], [b, w] = profile[i];
    const [x, z, c, s] = plan(d);
    return [x - s * v, u + (w - u) * (d - a) / (b - a) + h, z + c * v];
  }
  return { L, ramp, p, plan, profile, half: width / 2 };
}

function suspension(b, { L, p, plan }) {
  const inset = 6.5, N = 72;
  for (const west of [true, false]) {
    const d = west ? inset : L - inset, f = west ? 1 : -1;
    const [, , c, s] = plan(d);
    const yaw = Math.atan2(-c * f, -s * f);
    for (const side of both) {
      const [x, y, z] = p(d, side * 2.36), base = height(x, z);
      b.box('nahjStone', x, base - 1, z, 2.6, y - base + 0.74, 2.6);
      b.rod('ivory', [x, y - 0.2, z], [x, y + 22.8, z], 0.61, 0.46, 10);
      b.rod('nahjLed', p(d - 0.49 * f, side * 2.36, 7.18), p(d - 0.49 * f, side * 2.36, 21.8),
        0.06, 0.056, 5);
      for (const h of [0.75, 4.65, 6.15, 16.9, 18.18, 22.1])
        b.disc('steel', x, z, y + h, 0.66, 0.66, 0.24, 10);
      b.disc('light', x, z, y + 22.74, 0.48, 0.48, 0.38, 10);
      b.ball('rose', x, y + 23.27, z, 0.17, 0.22, 0.17, 6);
      const [ax, , az] = p(d - 21.5 * f, side * 4.1), ay = height(ax, az);
      b.box('nahjStone', ax, ay - 1.5, az, 1.64, 2.54, 2.1);
      for (const t of [-0.16, 0.16])
        b.rod('slate', [ax, ay + 0.65 + t * 1.6, az], p(d, side * 2.36 + t, 22.05), 0.085, 0.085, 6);
      const [u, , v] = p(d - 22.6 * f, side * 2.83);
      b.blooms(u, v, 1.14, side > 0 ? 'honey' : 'rose');
    }
    for (const h of [4.78, 6.3, 17.04, 18.22])
      beam(b, 'ivory', p(d, -2.35, h), p(d, 2.35, h), 0.71, 0.54);
    for (let j = -2; j <= 2; j++)
      b.rod('steel', p(d, 0.84 * j, 17.1), p(d, 0.84 * j, 18.16), 0.068);
    const [x, y, z] = p(d - f * 0.39, 0, 5.53);
    b.panel(x, y, z, 4.3, 'پل معلق آسمان', 'ASEMAN  ·  SKY BRIDGE', yaw, '#193858');
    const [u, , v] = p(d - 23 * f);
    b.land.floor('pavers', u, v, 9.2, 9.2, 0.048, 3.2);
    b.land.floor('lampPool', u, v, 15, 15, 0.144);
  }
  for (const side of both) {
    const v = side * 1.78;
    const x = t => inset + t * (L - 2 * inset);
    const cable = (t, h = 0) => {
      const a = (2 * t - 1) ** 2;
      return p(x(t), v + side * 0.58 * a, 2.43 + 19.63 * a + h);
    };
    for (let j = 0; j < N; j++) {
      const t = j / N, u = (j + 1) / N;
      b.rod('slate', cable(t), cable(u), 0.115, 0.115, 6);
      b.rod('nahjLed', cable(t, 0.119), cable(u, 0.119), 0.047, 0.047, 4);
      if (!j) continue;
      const node = cable(t);
      b.rod('iron', p(x(t), v, -0.37), node, 0.032, 0.032, 4);
      b.rod('ivory', cable(t, -0.18), cable(t, 0.18), 0.14, 0.14, 5);
      if (!(j % 4)) b.ball('light', node[0], node[1] + 0.22, node[2], 0.14, 0.16, 0.14, 5);
      beam(b, 'slate', p(x(t), side * 1.3, -0.4), p(x(t), side * 1.96, -0.4), 0.15, 0.19);
    }
  }
}

function span(b, bridge) {
  const sky = bridge.id === aseman, arch = bridge.id === nahj, overRoad = bridge.id === hemmat;
  const frame = stations(bridge);
  const { p, profile, L, half } = frame;
  if (sky) suspension(b, frame);
  for (let i = 1; i < profile.length; i++) {
    const a = profile[i - 1][0], d = profile[i][0];
    if (arch && d > L + 5.4) break; // Shared ramp continues over the service lane.
    for (const s of both) {
      const t = s * half;
      beam(b, sky ? 'ivory' : 'teal', p(a, t, 1.1), p(d, t, 1.1), 0.105, 0.105);
      beam(b, 'nahjLed', p(a, t - s * 0.05, 0.304), p(d, t - s * 0.05, 0.304), 0.068, 0.061);
      beam(b, sky ? 'cherry' : 'rail', p(a, t, -0.19), p(d, t, -0.19), 0.164, 0.66);
      if (sky) {
        for (const h of [0.42, 0.76, 0.9])
          beam(b, 'steel', p(a, t, h), p(d, t, h), 0.03, 0.03);
      }
      const n = Math.ceil((d - a) / (sky ? 1.94 : 2.45));
      for (let k = 0; k < n; k++) {
        const x = a + k * (d - a) / n, y = a + (k + 1) * (d - a) / n;
        if (sky) {
          b.rod('ivory', p(x, t, 0.02), p(x, 1.58 * s, 0.58), 0.051, 0.053, 5);
          b.rod('ivory', p(x, 1.58 * s, 0.58), p(x, t, 1.1), 0.053, 0.051, 5);
        } else {
          beam(b, 'bronze', p(x, t, 0.19), p(y, t, 1.02), 0.065);
          beam(b, 'bronze', p(y, t, 0.19), p(x, t, 1.02), 0.065);
        }
      }
    }
    if (sky) {
      const n = Math.ceil((d - a) / 0.37);
      for (let k = 0; k < n; k++) {
        const u = a + (d - a) * k / n, v = a + (d - a) * (k + 1) / n - 0.021;
        b.quad(k % 3 ? 'earth' : 'brick', p(u, -1.32, 0.019), p(v, -1.32, 0.019),
          p(v, 1.32, 0.019), p(u, 1.32, 0.019));
      }
    }
  }
  if (sky) return;
  for (const s of both) {
    if (arch || overRoad) {
      const node = t => p(t * L, s * 1.86, 0.12 + (arch ? 10 : 6) * 4 * t * (1 - t));
      for (let i = 1; i <= 32; i++) {
        b.rod(arch ? 'ivory' : 'teal', node((i - 1) / 32), node(i / 32), 0.255, 0.255, 7);
        if (!(i % 2)) b.rod('steel', node(i / 32), p(L * i / 32, s * 1.51, 0), 0.049, 0.049, 4);
        if (!(i % 4) && i < 32)
          b.rod('light', node(i / 32), p(L * i / 32, 0, node(i / 32)[1] - p(L * i / 32)[1]), 0.085);
      }
    }
    // Keep Hemmat clear below its existing deck.
    if (overRoad) continue;
    for (const d of [0, L]) {
      const [x, y, z] = p(d, s * 1.73);
      b.rod('nahjStone', point(x, z, -0.6), [x, y + 1.13, z], 0.39, 0.24, 7);
      b.disc('bronze', x, z, y + 1.13, 0.34, 0.34, 0.17, 8);
      b.ball('light', x, y + 1.55, z, 0.195, 0.26, 0.195, 6);
    }
  }
  if (arch) {
    const [x, y, z] = p(9, 0, 3.83);
    b.panel(x, y, z, 3.93, 'پل نهج‌البلاغه', 'NAHJ AL-BALAGHEH', -1.626);
  }
}

export function spans(b, ...ids) {
  for (const bridge of bridges) if (ids.includes(bridge.id)) span(b, bridge);
}
