// Metres east and south of the Azadi mesh. +v points out towards the visitor.
const X = -5606, Z = 29;
export const bounds = [-5682, -18, -5537, 83];

function frame(x, z, yaw = Math.atan2(x, z)) {
  return { x, z, yaw, c: Math.cos(yaw), s: Math.sin(yaw) };
}
export const court = frame(25.44, -15.9);
export const cases = frame(28.2, 18.8);
export const tripod = frame(-68.2, 49.9);
export const tablet = frame(51, -32.6, 2.5);

// Keep both markers and arrivals outside the 35 m automatic reset to START.
const stops = [
  ['Azadi Cultural Complex · East Entrance', 'ورودی شرقی مجموعه فرهنگی هنری برج آزادی',
    32, -20, 'landmark', 'Look down the exhibition steps towards the Passage of the Ancestors',
    'Azadi Tower art galleries exhibition Shahyad گذرگاه ورودی گذرگاه پیشینیان نگارخانه آزادی',
    [31.2, -19.5, court.x, court.z, -0.276]],
  ['Azadi Tower Museum · Camera Cases', 'ویترین دوربین‌های موزه برج آزادی',
    30, 20, 'museum', 'A selection from the history of photography on the southeast apron',
    'Azadi Museum Camera Museum Ancient Hall Shahyad موزه آزادی تالار کهن موزه عکاسی دوربین',
    [30.75, 20.5, cases.x, cases.z, -0.12]],
  ['Azadi · Rose Walk', 'گذر گل‌های رز میدان آزادی',
    58, -39, 'park', 'Follow the hexagonal garden paths in from the northeast',
    'Azadi Tower gardens flower beds باغچه‌های میدان آزادی گل‌کاری',
    [60, -40.2, 0, 0, 0.17]],
  ['Azadi · Southwest Photo Point', 'قاب جنوب غربی برج آزادی',
    -71, 49, 'view', 'Line up the tower beside a wooden field camera on the diagonal walk',
    'Azadi Tower photo spot Shahyad عکاسی میدان آزادی دوربین فانوسی',
    [-73.8, 50.55, -44, 35.5, 0.112]],
];

export const places = stops.map(([en, fa, x, z, ...rest]) =>
  [en, fa, X + x, Z + z, ...rest.slice(0, 3)]);

export function view([x, z]) {
  const i = places.findIndex(p => p[2] === x && p[3] === z);
  if (i < 0) return;
  const [u, v, a, b, pitch] = stops[i][7];
  return { p: [X + u, Z + v], heading: Math.atan2(a - u, v - b), pitch };
}

export function lot() { return false; }

function inBox(f, x, z, a, b, pad) {
  const dx = x - f.x, dz = z - f.z;
  return Math.abs(dx * f.c - dz * f.s) < a + pad &&
    Math.abs(dx * f.s + dz * f.c) < b + pad;
}

export function blocked(x, z, drive) {
  const u = x - X, v = z - Z, pad = drive ? 0.95 : 0.2;
  if (u < 0) return (u - tripod.x) ** 2 + (v - tripod.z) ** 2 < (0.79 + pad) ** 2;
  if (u > 40) return inBox(tablet, u, v, 0.69, 0.27, pad);
  if (v > 0) return inBox(cases, u, v, 2.32, 0.5, pad);
  return inBox(court, u, v, 3.78, 5.52, pad);
}
