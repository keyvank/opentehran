import { catalog } from './catalog.js';

const routes = [
  ['historywalk', 'Historic Tehran', 'تهران قدیم'],
  ['artswalk', 'Arts & cinema', 'هنر و سینما'],
  ['foodwalk', 'Food & markets', 'خوراک و بازارها'],
  ['greenwalk', 'Parks & sport', 'بوستان‌ها و ورزش'],
  ['citywalk', 'City landmarks', 'دیدنی‌های شهر'],
  ['cafes', 'Café walks', 'کافه‌گردی'],
];

function contains(boxes, x, z, pad) {
  for (const [a, b, w, d] of boxes)
    if (Math.abs(x - a) < w + pad && Math.abs(z - b) < d + pad) return true;
  return false;
}

// An edge intersects a box unless separated along x, z or the edge normal.
// The parity test also catches large roofs entirely enclosing the box.
function overlaps(points, [x, z, w, d]) {
  let [u, v] = points.at(-1), inside = false;
  for (const [a, b] of points) {
    if ((v > z) !== (b > z) && x < u + (a - u) * (z - v) / (b - v)) inside = !inside;
    if (Math.max(u, a) > x - w && Math.min(u, a) < x + w &&
        Math.max(v, b) > z - d && Math.min(v, b) < z + d &&
        Math.abs((x - u) * (b - v) - (z - v) * (a - u)) < w * Math.abs(b - v) + d * Math.abs(a - u))
      return true;
    u = a; v = b;
  }
  return inside;
}

function stop({ id, bounds, place, angle, arrival, aim, lots, solids }) {
  const [, , x, z] = place, c = Math.cos(angle), s = Math.sin(angle);
  const [u, v, pitch] = arrival, [a, b] = aim;
  const p = [x + c * u - s * v, z + s * u + c * v];
  const dx = a - u, dz = b - v, length = Math.hypot(dx, dz);
  const heading = Math.atan2(c * dx - s * dz, -s * dx - c * dz);
  const approach = [0, length / 2, .9, length / 2 + .55];
  // Street coordinates are rounded to the metre. Keep the adjoining
  // shell if rounding merely puts a shared party wall inside the model.
  const cores = solids.map(([u, v, w, d]) => [u, v, w - Math.min(w / 3, .6), d - Math.min(d / 3, .6)]);
  const [left, top, right, bottom] = bounds;

  function view([X, Z]) {
    if (Math.abs(X - x) < .55 && Math.abs(Z - z) < .55) return { p: [...p], heading, pitch };
  }
  function blocked(X, Z, drive) {
    const i = X - x, j = Z - z;
    return contains(solids, c * i + s * j, c * j - s * i, drive ? .72 : .17);
  }
  function lot(X, Z, points) {
    const i = X - x, j = Z - z;
    if (contains(lots, c * i + s * j, c * j - s * i, 0)) return true;
    if (!points?.length ||
        points.every(q => q[0] < left) || points.every(q => q[0] > right) ||
        points.every(q => q[1] < top) || points.every(q => q[1] > bottom)) return false;

    // Lots select whole shells by centroid. Also reject shells intruding
    // into the model or the narrow, sometimes diagonal, visitor approach.
    const local = points.map(([m, n]) => [c * (m - x) + s * (n - z), c * (n - z) - s * (m - x)]);
    if (cores.some(box => overlaps(local, box))) return true;
    const path = local.map(([m, n]) => [((m - u) * dz - (n - v) * dx) / length,
      ((m - u) * dx + (n - v) * dz) / length]);
    return overlaps(path, approach);
  }
  return { id, bounds, places: [place], view, blocked, lot };
}

// The guide groups stops by theme. Only the small per-stop bounds belong
// in the street index; the whole-tour plan is for guide and offline callers.
function tour([id, name, fa], i) {
  const parts = catalog.slice(i * 13, i * 13 + 13).map(stop);
  const plan = {
    parts,
    places: parts.flatMap(part => part.places),
    bounds: [0, 1, 2, 3].map(k => (k < 2 ? Math.min : Math.max)(...parts.map(part => part.bounds[k]))),
    view(p) {
      for (const part of parts) {
        const camera = part.view(p);
        if (camera) return camera;
      }
    },
    blocked: (x, z, drive) => parts.some(part => part.blocked(x, z, drive)),
    lot: (x, z, points) => parts.some(part => part.lot(x, z, points)),
  };
  async function load() {
    const { build } = await import('./render.js');
    return { build: game => build(game, parts) };
  }
  return { id, name, fa, plan, load };
}

export const tours = routes.map(tour);
