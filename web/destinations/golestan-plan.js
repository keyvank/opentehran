// East and south sides of the garden. The old palace view looks north from
// (1866,2221); the west end of our walk joins it just beyond its pool.
export const bounds = [1868, 2184, 2010, 2342];
export const places = [
  ['Shams-ol-Emareh', 'شمس‌العماره', 1999, 2274, 'landmark',
    'Golestan · Twin rooftop pavilions, the clock and a tiled brass band',
    'Shams ol Emareh Shamsol Emare Edifice of the Sun Shams al Emareh کاخ گلستان شمس العماره'],
  ['Golestan Windcatcher Pavilion', 'عمارت بادگیر گلستان', 1967, 2326, 'museum',
    'Walk between the spiral columns into the hall of coloured glass',
    'Emarat-e Badgir Badgir Mansion Wind Towers Golestan Palace عمارت بادگیر کاخ گلستان'],
  ['Golestan Tile Walk', 'گذر کاشی‌کاری گلستان', 1984, 2213, 'view',
    'East garden wall · Look for the birds, rose bouquets and miniature landscapes',
    'Golestan Palace Qajar haft rang seven colour tiles کاشی هفت رنگ کاخ گلستان'],
  ['Golestan Fountain Garden', 'باغ و آب‌نمای گلستان', 1911, 2287, 'park',
    'A ring walk between the cypresses, facing the towers across the water',
    'Golestan Palace garden fountains howz حوض فواره باغ کاخ گلستان'],
];

// Stand off the mapped trees at the ends of the radial walks. Aim at the
// architectural axis rather than the point label, which can be off centre.
const cameras = [
  [1953, 2294, 1991, 2283, 0.298],
  [1957, 2280, 1962, 2318, 0.221],
  [1976.5, 2204, 1984.3, 2212.7, 0.127],
  [1897, 2287, 1911, 2287, 0.065],
];
export function view([x, z]) {
  const q = cameras[places.findIndex(p => x === p[2] && z === p[3])];
  if (!q) return;
  const [a, b, u, v, pitch] = q;
  return { p: [a, b], heading: Math.atan2(u - a, b - v), pitch };
}

// Only the two parts of the badgir, the tall eastern shell and the tiny
// extrusion *inside* that shell. Leave the street frontage behind it alone.
export function lot(x, z, points) {
  if (x < 1944 || x > 2003 || z < 2246 || z > 2340 || !points?.length) return false;
  const [a, b] = points[0], n = points.length;
  return (n === 4 && ((a === 1990 && b === 2247) || (a === 2002 && b === 2270))) ||
    (n === 11 && a === 1951 && b === 2333) || (n === 6 && a === 1973 && b === 2330);
}

export const sun = [1999, 2283], wind = [1962, 2326], basin = [1911.4, 2287];
export const columns = [-7.5, -3.1, 3.1, 7.5];
export const lamps = [
  [1973.6, 2196], [1973.6, 2217], [1973.6, 2238], [1972, 2250],
  [1938, 2251], [1900, 2252], [1881, 2253],
  [1904, 2280], [1919, 2280], [1904, 2294], [1919, 2294],
  [1938, 2289], [1969, 2279], [1984, 2303], [1940, 2310], [1978, 2310],
  [1950, 2298], [1968, 2297],
];
export const pots = [
  [1974, 2201], [1974, 2213], [1974, 2234], [1980, 2257],
  [1987, 2267], [1987, 2299], [1949, 2311], [1975, 2311],
  [1899, 2289.6], [1899, 2284], [1922, 2283], [1922, 2291],
  [1944, 2288.7], [1964, 2288.4], [1968, 2306],
  [1952, 2298], [1966, 2297], [1970, 2293], [1970, 2280],
];
export const benches = [[1973.7, 2209, 1], [1973.7, 2230, 1],
  [1895, 2282, 0], [1930, 2281, 0], [1933, 2290, 2], [1946, 2251, 0]];

export const trees = [
  [1884, 2277, 10], [1893, 2277, 8], [1884, 2295, 10], [1893, 2295, 8],
  [1928, 2277, 9], [1937, 2276, 10], [1945, 2275, 8], [1940, 2298, 9],
  [1931, 2307, 11, 'plane'], [1884, 2307, 12, 'plane'],
  [1973, 2269, 8], [1973, 2299, 7], [1945, 2306, 9], [1973, 2307, 8],
  [1884, 2202, 12, 'plane'], [1906, 2205, 10, 'plane'], [1930, 2203, 13, 'plane'],
  [1887, 2233, 11, 'plane'], [1914, 2234, 12, 'plane'], [1936, 2231, 10, 'plane'],
  ...[2197, 2206, 2216, 2225, 2235, 2244].map((z, i) => [1970, z, 8 + i % 3]),
  ...[1881, 1893, 1905, 1917, 1929, 1941].map((x, i) => [x, 2246 - i * 0.4, 8 + i % 3]),
];

// Centre, full width and depth. Under the wind towers the two jambs,
// side chambers and back wall enclose a genuinely open visitor route.
export const walls = [
  [1985.25, 2216, 1.1, 52],
  [1999, 2283, 15.6, 37.2], [1999, 2255.7, 15.6, 17.4],
  [1999.8, 2308, 13, 12.8],
  [1948.9, 2326, 9.4, 14.4], [1975.1, 2326, 9.4, 14.4],
  [1962, 2332.9, 16.8, 0.6], [1956, 2336.3, 8, 6.2],
  [1956.9, 2319.1, 6.6, 0.6], [1967.1, 2319.1, 6.6, 0.6],
];
export const borders = [
  [1971, 2219, 1, 54], [1912, 2248, 72, 0.8],
  [1884, 2281, 17, 0.85], [1884, 2291, 17, 0.85],
  [1938, 2278, 22, 0.8], [1967, 2278, 6, 0.8], [1932, 2292, 11, 0.8],
  [1950.5, 2302.6, 9.5, 0.89], [1967.4, 2302.6, 7.5, 0.89],
  [1945, 2301, 0.85, 11], [1971.7, 2299, 0.85, 15],
];

const solids = [
  ...walls.map(([x, z, w, d]) => [x, z, w / 2 + 0.43, d / 2 + 0.43]),
  ...borders.map(([x, z, w, d]) => [x, z, w / 2, d / 2]),
  ...benches.map(([x, z, t]) => t % 2 ? [x, z, 0.45, 1.1] : [x, z, 1.1, 0.45]),
  ...columns.map(x => [wind[0] - x, 2315, 0.55, 0.55]),
  [1900, 2292, 0.28, 1.52],
  [1965.9, 2329.6, 1.78, 1.25], // ceremonial chairs and table
];
const posts = [...lamps, ...trees, ...pots];

export function blocked(x, z, drive) {
  if (x < 1869 || x > 2008 || z < 2186 || z > 2340) return false;
  if (drive && x <= 1990 && z < 2318) return true;
  if (Math.hypot(x - basin[0], z - basin[1]) < 5.2) return true;
  for (const [a, b, u, v] of solids)
    if (Math.abs(x - a) < u && Math.abs(z - b) < v) return true;
  if (drive && x > 1944 && x < 1980 && z < 2334) return true;
  for (const [a, b] of posts) if ((x - a) ** 2 + (z - b) ** 2 < 0.25) return true;
  return false;
}
