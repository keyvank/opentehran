import { checked } from './cells/checked.js';

// Same local metre coordinates as the map, street packs and contributor pins.
// Internal keys are row-major integers. Public IDs are one-based and immutable.
export const SIZE = 256;
export const TOTAL = SIZE * SIZE;
export const WEST = -30200,
  NORTH = -23600;
export const WIDTH = (-2 * WEST) / SIZE,
  HEIGHT = (-2 * NORTH) / SIZE;
const pad = (n) => String(n).padStart(3, '0');
export const cellId = (k) => `R${pad(1 + Math.floor(k / SIZE))}-C${pad(1 + (k % SIZE))}`;
export function parseCell(text) {
  const m = /^R?(\d{1,3})\s*[-, ]\s*C?(\d{1,3})$/i.exec(text.trim());
  if (!m || +m[1] < 1 || +m[1] > SIZE || +m[2] < 1 || +m[2] > SIZE) return -1;
  return (+m[1] - 1) * SIZE + (+m[2] - 1);
}
export function cellAt(x, z) {
  if (!(x >= WEST && x <= -WEST && z >= NORTH && z <= -NORTH)) return -1;
  return (
    Math.min(SIZE - 1, Math.floor((z - NORTH) / HEIGHT)) * SIZE +
    Math.min(SIZE - 1, Math.floor((x - WEST) / WIDTH))
  );
}
export const centerOf = (k) => [
  WEST + ((k % SIZE) + 0.5) * WIDTH,
  NORTH + (Math.floor(k / SIZE) + 0.5) * HEIGHT,
];
export const ringOf = (k) =>
  Math.max(Math.abs(Math.floor(k / SIZE) - (SIZE - 1) / 2), Math.abs((k % SIZE) - (SIZE - 1) / 2)) + 0.5;

// Each ring starts at its northwest corner and runs clockwise.
export function* centerOut() {
  for (let n = 1; n <= SIZE / 2; n++) {
    const lo = SIZE / 2 - n,
      hi = SIZE / 2 + n - 1;
    for (let i = lo; i < hi; i++) yield lo * SIZE + i;
    for (let i = lo; i < hi; i++) yield i * SIZE + hi;
    for (let i = hi; i > lo; i--) yield hi * SIZE + i;
    for (let i = hi; i > lo; i--) yield i * SIZE + lo;
  }
}

// Shared by the browser and tools/grid.mjs. A completed pass requires
// a street-level capture and a checked traversal as well as local scenery.
export const reviews = {
  'R128-C128': {
    name: 'Sepideh Cinema · Enghelab',
    view: [-30, -111, -0.263, 0.205],
    stage: 'done',
    notes:
      'Rebuilt the striped cinema façade, Ofoq book display and BRT railing. Walked the Vesal crossing.',
  },
  'R128-C129': {
    name: 'Vesal · Enghelab',
    view: [67, -124, -0.486, 0.123],
    stage: 'done',
    notes:
      'Opened the filling-station canopy, added pump islands, lights, zebra crossing and street signs. Checked the turn into Aboreyhan.',
  },
  'R129-C129': {
    name: 'Aboreyhan · Nazari',
    view: [31, 71, -0.605, 0.123],
    stage: 'done',
    notes:
      'Added the Nazari bus shelter, shop windows and tree-lined sidewalk. Walked the westbound connection.',
  },
  'R129-C128': {
    name: 'Daneshgah · Nazari',
    view: [-177, 69, 0.555, 0.102],
    stage: 'done',
    notes:
      'Added the second shelter, student copy shop and painted curbs. Walked back north to Enghelab.',
  },
  ...checked,
};
export const reviewed = new Map(Object.entries(reviews).map(([id, r]) => [parseCell(id), r]));
export const nextCell = () => {
  for (const k of centerOut()) if (reviewed.get(k)?.stage !== 'done') return k;
  return -1;
};
