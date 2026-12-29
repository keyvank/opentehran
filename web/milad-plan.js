// Centre of the concentric surveyed outlines, including the 251 m collar.
export const milad = [-2237.7, -4959.6];
export const miladPlaces = [
  ['Milad Tower', 'برج میلاد', ...milad, 'tower', '435 m · South garden panorama', 'Borj e Milad برج میلاد تهران'],
  ['Milad Tower · Fountain court', 'محوطه و آبنمای برج میلاد', -2187.2, -5045.5,
    'view', 'North approach · Lobby and reflecting pools', 'Milad Plaza'],
  ['Milad Tower · Crown', 'سازه رأس برج میلاد', -2805, -4050,
    'view', 'Telephoto view · Observation decks and sky dome', 'Milad observation deck گنبد آسمان'],
  ['Milad Tower · Entrance & elevator', 'ورودی و آسانسور برج میلاد', -2214.5, -5000.8,
    'view', 'Walk through the lobby to the 280 m observation deck', 'Lift Milad Tower lobby آسانسور سکوی دید باز'],
];

export function miladView([x, z], height) {
  const i = miladPlaces.findIndex(p => Math.hypot(p[2] - x, p[3] - z) < 1.6);
  if (i === 3) return { p: towerWorld(0, -47.3), heading: axis + Math.PI, pitch: 0.12 };
  if (i < 0 && Math.hypot(x - milad[0], z - milad[1]) >= 33) return;
  const p = i > 0 ? [x, z] : [-2180, -4678];
  const dx = milad[0] - p[0], dz = p[1] - milad[1];
  const angle = y => Math.atan2(height(...milad) + y - height(...p) - 1.7, Math.hypot(dx, dz));
  const pitch = i === 1 ? angle(13) : i === 2 ? angle(279) : (angle(0) + angle(435)) / 2;
  return { p, heading: Math.atan2(dx, dz), pitch, lens: i === 2 ? 6.2 : null };
}

// Keep the podium and the adjacent formal court level. The 32 m terrain
// grid otherwise varies by nine metres across the width of the lobby.
export function miladTerrace(field, width, step) {
  const u = Math.round(milad[0] / step) + 960, v = Math.round(milad[1] / step) + 760;
  const base = field[v * width + u];
  for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) {
    const r = Math.hypot(i, j) * step;
    const t = Math.min(1, Math.max(0, (123 - r) / 42));
    const k = (v + j) * width + u + i;
    field[k] += (base - field[k]) * t * t * (3 - 2 * t);
  }
}

export function miladLot(x, z) {
  return Math.abs(x - milad[0]) < 22 && Math.abs(z - milad[1]) < 22;
}

// Local -Z follows the five basins north-east to the conference centre.
export const axis = Math.atan2(0.491, 0.871);
const c = Math.cos(axis), s = Math.sin(axis);
export const towerWorld = (u, v) => [milad[0] + c * u - s * v, milad[1] + s * u + c * v];
export const towerLocal = (x, z) => [
  (x - milad[0]) * c + (z - milad[1]) * s, (z - milad[1]) * c - (x - milad[0]) * s,
];
export const deckHeight = 280;
export const cabin = { door: -15.6, rear: -12.06, width: 1.74, opening: 1.04 };
export const inCabin = (u, v) =>
  Math.abs(u) < cabin.width && v > cabin.door + 0.23 && v < cabin.rear;
// The same cabin opens into the ground lobby and the circular gallery.
export function insideBlocked(u, v, upper) {
  const a = Math.abs(u), r = Math.hypot(u, v);
  if (a < 2.45 && v > cabin.door - 0.48 && v < -10) {
    if (v < cabin.door + 0.32) return a > cabin.opening - 0.18;
    return a > cabin.width - 0.26 || v > cabin.rear - 0.28;
  }
  if (upper) return r < 11.42 || r > 29.24;
  if (r > 37.6) return false;
  if (r >= 32.89) return v > 0 || a > 2.92;
  return r < 15.92 || (a < 2 && v > -10 && v < 0);
}
export const miladPools = [
  [-4.94, -74.11, 5.94, 43.11],
  [17.42, -74.55, 6.43, 42.8],
  [6.36, -89.46, 2.61, 12.8],
  [6.39, -74.29, 2.74, 11.59],
  [6.49, -59.13, 2.91, 12.64],
];
export function miladBlocked(x, z, drive) {
  const dx = x - milad[0], dz = z - milad[1];
  if (Math.abs(dx) > 140 || Math.abs(dz) > 140) return false;
  const r = Math.hypot(dx, dz);
  const u = c * dx + s * dz, v = c * dz - s * dx;
  if (r < 37.6) return drive || insideBlocked(u, v, false);
  if (drive && r < 53) return true;
  if (drive && Math.abs(u - 6) < 32 && v > -113 && v < -33) return true;
  return miladPools.some(([a, b, w, l]) =>
    Math.abs(u - a) < w / 2 + 0.21 && Math.abs(v - b) < l / 2 + 0.21);
}
