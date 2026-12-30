// Leave the existing Tabiat Bridge pin at midspan: a normal pin lands on the
// upper footway, whereas a guide camera starts on the terrain. Three separate
// ramps meet the terrain at the starts of the walks below.
export const bounds = [1664, -6061, 1984, -5989];
const stops = [
  ['Tabiat · Flower Walk', 'گذر گل‌های پل طبیعت', 1958, -6028, 'park',
    'Taleghani ramp · Walk west between the planted rails to the oval overlooks',
    'Tabiat Bridge east garden Pol-e Tabiat طالقانی باغچه', [1979.15, -6019.53], 0.095, [1963.6, -6025.5]],
  ['Tabiat Coffee Terrace', 'تراس کافه پل طبیعت', 1940, -6035, 'cafe',
    'Below the east span · Tea, coffee and the dining gallery',
    'Tabiat Bridge cafe food court کافی شاپ فودکورت طبیعت', [1940.65, -6029.28], 0.155, [1941, -6036.6]],
  ['Tabiat · Steel Tree Walk', 'گذر درختان فولادی پل طبیعت', 1885, -6040, 'view',
    'Follow the lower path beneath the illuminated truss towards Modarres',
    'Tabiat Bridge structure lights سازه نورپردازی مدرس', [1907.58, -6038.05], 0.18, [1891.1, -6039.7]],
  ['Tabiat · West Gateway', 'دروازه غربی پل طبیعت', 1674, -6005, 'landmark',
    'From the Banader beacon · Bridge diagram and the timber bench promenade',
    'Tabiat Bridge Ab-o-Atash Nature Bridge آب و آتش بنادر ورودی', [1667.7, -6005.57], 0.15, [1686.8, -6003.1]],
];
export const places = stops.map(s => s.slice(0, 7));

export function view([x, z]) {
  const stop = stops.find(s => s[2] === x && s[3] === z);
  if (!stop) return;
  const [a, b] = stop[7], [u, v] = stop[9];
  return { p: [a, b], heading: Math.atan2(u - a, b - v), pitch: stop[8] };
}

export function lot() { return false; }

// Table sets sit on the south side of the path, the serving hatch to its
// north. All the upper promenade furnishings belong to the bridge, not to
// the streets' 2D collision map (which would block the highway underneath).
export const angle = Math.atan2(6, 18.3);
export const counter = [1941, -6036.6];
export const tables = [[1935, -6033.1], [1938.4, -6032], [1944.4, -6030], [1947.6, -6028.9]];
export const diagram = [1672.4, -6008.25];
const c = Math.cos(angle), s = Math.sin(angle);
function within(x, z, [a, b], w, d) {
  return Math.abs((x-a)*c + (z-b)*s) < w && Math.abs((z-b)*c - (x-a)*s) < d;
}

export function blocked(x, z, drive) {
  if (x < bounds[0] || x > bounds[2] || z < bounds[1] || z > bounds[3]) return false;
  if (x < 1688) {
    if (drive && x > 1666 && z > -6011 && z < -6001) return true;
    return Math.abs(x - diagram[0]) < 0.46 && Math.abs(z - diagram[1]) < 1.35;
  }
  if (x < 1906) return false;
  if (drive && ((x > 1973 && z > -6025 && z < -6015) ||
      within(x, z, [1941, -6033.7], 10.1, 4.9))) return true;
  if ((x - 1911)**2 + (z + 6042.41)**2 < 1.21) return true;
  if (within(x, z, counter, 2.51, 1.08)) return true;
  for (const p of tables) if (within(x, z, p, 1.18, 0.51)) return true;
  return false;
}
