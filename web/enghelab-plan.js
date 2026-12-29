// The first four cells share streets. Keep their geometry continuous across
// the grid axes, particularly the Nazari crossings and Enghelab bus corridor.
export const coreSites = [
  [-39, -144], // Sepideh
  [-57, -144], // Ofoq
  [52, -152], // Vesal forecourt
  [18.1, 50.13], // Nazari, Aboreyhan side
  [-164.2, 48.06], // Nazari, Daneshgah side
];
export const inCore = (x, z) => Math.abs(x) < 239 && Math.abs(z) < 190;
export function coreBlocked(x, z) {
  if (!inCore(x, z)) return false;
  if (Math.abs(x - 52.6) < 1.07 && Math.abs(z + 153.1) < 4.87) return true;
  if (Math.abs(x - 18.1) < 0.95 && Math.abs(z - 50.13) < 2.92) return true;
  if (Math.abs(x + 164.2) < 0.95 && Math.abs(z - 48.06) < 2.92) return true;
  if (x > -60.1 && x < 8.2 && Math.abs(z + 123.86 + x * 0.024) < 0.38) return true;
  return false;
}
