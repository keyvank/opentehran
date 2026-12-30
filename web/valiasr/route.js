import { survey } from './survey.js';

// Keep chainage on the decimetre graph, even though the curb is fitted to
// the separately rounded metre-resolution scene packets.
const stations = [0];
for (let i = 1; i < survey.length; i++) {
  const [x, z] = survey[i - 1], [u, v] = survey[i];
  stations.push(stations[i - 1] + Math.hypot(u - x, v - z) / 10);
}
export const length = stations.at(-1);
export function at(m) {
  const t = Math.max(0, Math.min(m, length));
  let a = 0, b = stations.length - 1;
  while (b > a + 1) {
    const mid = (a + b) >> 1;
    if (stations[mid] <= t) a = mid;
    else b = mid;
  }
  const f = (t - stations[a]) / (stations[b] - stations[a]);
  return survey[a].map((p, i) => (p + f * (survey[b][i] - p)) / 10);
}
export const sections = Array.from({ length: Math.ceil(length / 500) }, (_, i) =>
  [500 * i, Math.min(length, 500 * i + 500)]);

export function world([x, z, angle], u, v) {
  const c = Math.cos(angle), s = Math.sin(angle);
  return [x + c * u - s * v, z + s * u + c * v];
}

// Same slots as cells/verges. The collision plan reserves the trunks so
// the generic street renderer doesn't plant a second tree at these sites.
export function trees([, x, z, a, b, side, mask], plant) {
  const seed = Math.abs(Math.imul(x, 19349663) ^ Math.imul(z, 73856093));
  const l = Math.hypot(a - x, b - z), c = (a - x) / l, s = (b - z) / l;
  for (let t = 9.7 + seed % 5; mask; mask >>= 1, t += 11) {
    if (mask & 1) plant(x + c * t - s * side * 7.59, z + s * t + c * side * 7.59);
  }
}
