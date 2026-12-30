// Metres, +Z downhill. The u-axis runs along a frontage; +v is its public face.
export function frame(x, z, angle = 0) {
  const c = Math.cos(angle), s = Math.sin(angle);
  return (u, v) => [x + c * u - s * v, z + s * u + c * v];
}

export const basin = frame(5861, -14084, -0.141);
export const gates = [
  [5941, -13836, -1.228], [6032, -14055, -1.59],
  [5806, -13997.5, 1.32], [5913, -14139, Math.PI],
];

// [centre, radius, open dining tent]. Three roof detections by the upper trail.
export const yurts = [[5507, -14302, 5.36, true], [5492.6, -14299, 3.94, false],
  [5507.6, -14284.7, 4.93, false]];

// Principal tors along the trail, at the overlook, and in Tang-e Hesarak.
// The same ellipses are used for their collision cores.
export const crags = [
  [5903, -14128, 4, 3.6, 3.1], [5923, -14134, 3.3, 5, 4.2],
  [5844, -14106, 6, 5, 5], [5875, -14104, 5.2, 4.7, 6.7],
  [5862, -14032, 3.1, 2.4, 2.1], [5833, -14029, 4.1, 3, 3.3],
  [5570, -14058, 4.7, 5, 4.8], [5536, -14063, 5, 5, 2.2],
  [5505, -14106, 4.9, 6.3, 5], [5471, -14158, 4.4, 5, 3.8],
  [5435, -14198, 3.1, 5.2, 4], [5420, -14225, 4, 5, 6],
  [5406, -14210, 4.5, 4, 2.5], [5395, -14246, 5.6, 6.5, 4.4],
  [5385, -14258, 4.4, 6, 6.3], [5374, -14268, 6.5, 5.6, 9.5],
  [5373, -14279, 7.5, 5.8, 13], [5361, -14280, 5, 7, 10.1],
  [5351, -14284, 5.8, 4.5, 8], [5342, -14264, 4.5, 6.1, 6.7],
  [5351, -14256, 6, 7.4, 8], [5363, -14249, 6.3, 7, 6.1],
  [5377, -14240, 4.9, 6, 4], [5418, -14267, 6, 8, 5],
  [5453, -14271, 5, 4, 7], [5485, -14309, 5, 4, 4.9],
  [5536, -14289, 5, 3.4, 3], [5584, -14266, 4, 4.1, 4.1],
];

export function shelterPost(i) {
  const a = (i + 0.5) * Math.PI / 4;
  return [5924 + 3.91 * Math.cos(a), -13947 + 3.91 * Math.sin(a)];
}

export const rills = [
  [[5898.6, -13865.5], [5878.3, -13934.5]],
  [[5873.6, -13953], [5862.6, -14002]],
  [[5857.6, -14019], [5849.4, -14040.6]],
];
