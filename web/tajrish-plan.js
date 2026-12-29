// Surveyed waypoints, in the same east/south grid as the street packets.
export const square = [2607, -11871];
export const shops = [
  [2654, -11746],
  [2674, -11736],
  [2682, -11719],
  [2702, -11719],
  [2728, -11712],
  [2769, -11692],
  [2822, -11691],
  [2895, -11669],
  [2932, -11667],
  [2989, -11632],
];
export const passage = [
  [2654, -11746],
  [2668, -11788],
  [2686, -11815],
];
export const avenue = [
  [2650, -11854],
  [2668, -11836],
  [2696, -11824],
  [2742, -11810],
  [2783, -11795],
  [2815, -11778],
  [2873, -11734],
  [2930, -11691],
  [2968, -11666],
  [3021, -11646],
];
export const river = [
  [2612, -11788],
  [2589, -11772],
  [2571, -11763],
  [2553, -11759],
  [2540, -11735],
  [2534, -11710],
  [2540, -11692],
  [2561, -11668],
  [2575, -11648],
  [2581, -11624],
];
export const shrine = [2693, -11667];

// Proportions inferred from Vakili's 2019 tekiyeh views. The OSM way is
// the walk past the dealers, not the centre line of the roof or island.
export const hall = {
  west: 2682,
  east: 2702,
  z: -11721,
  half: 9.6,
  column: 4.65,
  eave: 8.55,
  ridge: 11.35,
  bays: 5,
};
export const dealers = [
  { x: 2687.1, w: 3.85, h: 0.73 },
  { x: 2692.55, w: 4.24, h: 0.91 },
  { x: 2698.02, w: 3.45, h: 0.65 },
];
export function tekiyeh(x, z, pad = 0) {
  return x >= hall.west - pad && x <= hall.east + pad && Math.abs(z - hall.z) <= hall.half + pad;
}
export function setback(i, side) {
  return (side > 0 ? [0.37, 0.02, 0.56, 0.27, 0.15] : [0.16, 0.52, 0.11, 0.44, 0.03])[i];
}
export function marketLevel(x, z) {
  if (!nearTajrish(x, z)) return 0;
  const d = range(lanes, x, z);
  if (!tekiyeh(x, z) && d > 5) return 0;
  // Shallow steps at the west entrance, shallow ramp on the east side.
  return 0.12 * Math.min(1, Math.max(0, (x - 2680) / 1.2), Math.max(0, (2704 - x) / 2));
}

export function segments(path) {
  return path.slice(1).map(([a, b], i) => {
    const [x, z] = path[i],
      l = Math.hypot(a - x, b - z),
      c = (a - x) / l,
      s = (b - z) / l;
    return {
      l,
      c,
      s,
      x,
      z,
      pt: (d, r) => [x + c * d - s * r, z + s * d + c * r],
      yaw: Math.atan2(-s, c),
    };
  });
}
const lanes = segments(shops).concat(segments(passage));
const street = segments(avenue);
function range(edges, x, z) {
  let d = Infinity;
  for (const a of edges) {
    const u = x - a.x,
      v = z - a.z,
      t = Math.max(0, Math.min(a.l, u * a.c + v * a.s));
    d = Math.min(d, Math.hypot(u - t * a.c, v - t * a.s));
  }
  return d;
}
export const nearTajrish = (x, z) => x > 2250 && x < 3210 && z > -12160 && z < -11400;
export function tajLot(x, z) {
  if (!nearTajrish(x, z)) return false;
  return (
    tekiyeh(x, z, 1.2) ||
    range(lanes, x, z) < 7.5 ||
    range(street, x, z) < 26 ||
    (x > 2629 && x < 2731 && z > -11712 && z < -11629) ||
    (Math.abs(x - 2412) < 46 && Math.abs(z + 11979) < 40) ||
    (Math.abs(x - 2725) < 39 && Math.abs(z + 11759) < 32) ||
    Math.hypot(x - square[0], z - square[1]) < 57
  );
}
export function marketLane(x, z) {
  return nearTajrish(x, z) && (tekiyeh(x, z) || range(lanes, x, z) < 5.5);
}
export function tajBlocked(x, z, drive) {
  if (!nearTajrish(x, z)) return;
  for (const [u, w] of [
    [2551, 23],
    [2576, 20],
    [2634, 17],
    [2652, 15],
    [2672, 21],
  ]) {
    const f = u === 2576 ? -11919 : u === 2551 ? -11922 : -11923;
    if (Math.abs(x - u) < w * 0.5 + 0.15 && z < f + 0.95 && z > f - 16) return true;
  }
  // The Qods Square plaza and the two open ends of the market lead out to
  // Shahrdari Street. Do not cap the walkways with their side-wall radii.
  if (x > 2944 && z > -11669) {
    const end = lanes[shops.length - 2];
    const d = (x - end.x) * end.c + (z - end.z) * end.s;
    if (d > end.l + 1) return;
    const r = Math.abs((z - end.z) * end.c - (x - end.x) * end.s);
    if (r < 5.5) return drive || r > 2.42;
    return;
  }
  if (x > 2677 && x < 2696 && z < -11812 && z > -11836) return false;
  if (x < 2656 && z < -11736 && z > -11752) return drive;
  const island = Math.hypot((x - square[0]) / 35, (z - square[1]) / 19);
  if (island < 1.02) return drive || (Math.abs(x - 2607) < 4 && Math.abs(z + 11871) < 1.9);
  if (
    (Math.abs(x - 2412) < 42 && Math.abs(z + 11979) < 35) ||
    (Math.abs(x - 2725) < 29 && Math.abs(z + 11760) < 21)
  )
    return true;
  if (Math.abs(x - 2693) < 21 && Math.abs(z + 11667) < 15) return true;
  if (tekiyeh(x, z)) {
    const r = z - hall.z;
    if (drive) return true;
    if(Math.abs(x-2693.3)<.52&&r>5.38)return true;
    if ((x < hall.west + 0.32 || x > hall.east - 0.32) && Math.abs(z + 11719) > 2.38) return true;
    if (Math.abs(r) < 1.56 && dealers.some((d) => Math.abs(x - d.x) < d.w * 0.5 + 0.21)) return true;
    const bay = (hall.east - hall.west) / hall.bays;
    const i = Math.min(hall.bays - 1, Math.floor((x - hall.west) / bay));
    if (
      Math.abs(Math.abs(r) - hall.column) < 0.42 &&
      Math.abs(x - hall.west - bay * Math.round((x - hall.west) / bay)) < 0.43
    )
      return true;
    return Math.abs(r) > 6.08 + setback(i, Math.sign(r));
  }
  const r = range(lanes, x, z);
  if (r < 5.6) return drive || (r > 2.42 && !(Math.abs(x - 2707) < 3.8 && z > -11720));
  if (x > 2630 && x < 2730 && z > -11711 && z < -11638) return drive;
  const a = range(street, x, z);
  if (a < 24) return a > 16.5;
}
export function tajView([x, z]) {
  for (const [a, b, u, v, heading, pitch] of [
    [2607, -11883, 2597, -11831.8, 0.26, 0.088],
    [2682, -11719, 2685, -11719, Math.PI / 2, 0.04],
    [2686, -11815, 2694, -11827, Math.atan2(-8, -12), 0.205],
    [2989, -11632, 3002, -11624, Math.atan2(-13, 8), 0.205],
    [2693, -11667, 2698, -11709, -3.02, 0.37],
    [2412, -11979, 2412, -11918, 0, 0.28],
    [2725, -11750, 2725, -11727, 0, 0.39],
  ])
    if (Math.hypot(a - x, b - z) < 3) return { p: [u, v], heading, pitch };
}
