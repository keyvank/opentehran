// Si Tir / 30th Tir Street. The road in the scene packets bends three metres
// west between Malekpour and the National Museum. Keep the centre lane open.
export const bounds = [1279, 897, 1301, 1392];
export function centre(z) {
  const ramp = (a, b) => Math.min(1, Math.max(0, (z - a) / (b - a)));
  return 1291 - ramp(951, 1006) - ramp(1170, 1254) - ramp(1336, 1419);
}

// Pins are on the public side of the counters, not inside the vans. The final
// tuple is the approach, point to look at, and upward tilt in radians.
const stops = [
  ['Si Tir Street Food Market', 'گذر غذای خیابان سی تیر', 1289, 1227, 'food',
    'Walk north between the food vans under strings of lights',
    'Si Tir Street 30 Tir 30th Tir Street Si-e Tir Sitir food trucks Qavam ol Saltaneh خیابان سی‌تیر ۳۰ تیر قوام السلطنه استریت فود',
    [1289.25, 1237.6, 1289.8, 1218, 0.075]],
  ['Si Tir · Charcoal Grills', 'منقل‌های سی تیر', 1286, 1371, 'food',
    'Jigar, saffron chicken and tomatoes over glowing coals',
    'Kebab Kabab Jigar Joojeh جگر کباب جوجه کباب',
    [1289.05, 1374.2, 1284.5, 1371, -0.035]],
  ['Si Tir · Bastani Cart', 'چرخ بستنی سی تیر', 1291, 1275, 'food',
    'Saffron ice cream and lime faloodeh at the striped pushcart',
    'Bastani sonnati faludeh dessert بستنی سنتی فالوده شیرازی',
    [1288.48, 1276.9, 1293.35, 1275, -0.045]],
  ['Si Tir · I Love Tehran', 'تهران دوستت دارم در سی تیر', 1287, 1213, 'view',
    'The illuminated lettering by the café tables',
    'I heart Tehran I love Tehran sign عکس یادگاری تهران را دوست دارم',
    [1289.67, 1214.2, 1284.12, 1213, -0.045]],
  ['Abadan City Falafel · Si Tir', 'فلافل آبادان سیتی سی تیر', 1287, 1197, 'food',
    'Southern-style falafel, pickles and bandari sandwiches',
    'Falafel Abadan City Samosa Sambuse Bandari سمبوسه بندری',
    [1290.65, 1194.6, 1285.24, 1197, 0.009]],
  ['Si Tir · Street Musicians', 'نوازندگان خیابان سی تیر', 1292, 1138, 'theater',
    'A tar and daf duet on a carpet at the kerb',
    'Street music buskers concert tar daf موسیقی خیابانی تار دف',
    [1289.6, 1139.3, 1295, 1138, -0.066]],
  ['Ghatogh Kadeh · Si Tir', 'قاتوق کده سی تیر', 1292, 1110, 'food',
    'Rice, herbs and Gilani dishes under the green awning',
    'Ghatoghkadeh Ghatoq Kadeh Gilani قاتوق‌کده غذای گیلانی',
    [1289.5, 1107.4, 1294.55, 1110, 0.01]],
  ['Si Tir · Samovar Tea Stand', 'بساط چای سماوری سی تیر', 1292, 1050, 'cafe',
    'Tea glasses, rock candy and a steaming brass samovar',
    'Chai Chay café tea cart چای نبات چرخ چای',
    [1289.98, 1051.85, 1294.3, 1050, -0.035]],
  ['Mr Patwalia · Si Tir', 'مستر پاتوالیا سی تیر', 1293, 979, 'food',
    'The Indian food stall · spice tins and copper pans',
    'Mister Patwalia Indian food Simar غذای هندی سیمار پاتوالیا',
    [1290, 981.4, 1295.1, 979, 0.005]],
  ['Si Tir · Sharbat Bar', 'شربت‌خانه سی تیر', 1293, 910, 'cafe',
    'Colourful dispensers, lime and freshly cut pomegranates',
    'Sherbet juice lemonade drinks شربت آبمیوه آب انار لیموناد',
    [1290.66, 907.16, 1295.6, 910, -0.005]],
];

export const places = stops.map(s => s.slice(0, 7));
export function view([x, z]) {
  const stop = stops.find(p => x === p[2] && z === p[3]);
  if (!stop) return;
  const [a, b, tx, tz, pitch] = stop[7];
  return { p: [a, b], heading: Math.atan2(tx - a, b - tz), pitch };
}

// No replacement shells: the restaurants here are mobile street pitches.
export function lot(x, z, points) { return false; }

// Distance from centre, half-length along the street, half-depth across it.
const sizes = {
  van: [5.24, 2.64, 1.01], stall: [5.24, 1.77, 0.95], cart: [4.94, 1.18, 0.53],
  table: [5.03, 1.1, 0.49], band: [5.17, 1.98, 0.74], sign: [5.48, 2.21, 0.29],
};

// Pole stations, then pitches [station, east/west, furniture, menu].
// The pockets end before each crossing. Leave the west pavement free where
// the buildings pinch in, and give the museum frontages a wide break.
function row(poles, stands) {
  const items = stands.map(([z, side, type, dish]) => {
    const [setback, w, d] = sizes[type];
    return { x: centre(z) + side * setback, z, side, type, dish, w, d };
  });
  return { from: poles[0], to: poles.at(-1), poles, items };
}
export const rows = [
  row([901, 914, 929, 940], [
    [904.7, 1, 'cart', 'corn'], [910, 1, 'stall', 'juice'], [917, 1, 'table'],
    [932, 1, 'cart', 'ice'], [936, 1, 'table'],
    [917, -1, 'cart', 'fruit'], [931, -1, 'table'], [935.5, -1, 'van', 'coffee'],
  ]),
  row([965, 974, 985, 994], [
    [969, 1, 'table'], [979, 1, 'stall', 'curry'], [989, 1, 'cart', 'chai'],
  ]),
  row([1036, 1045, 1056, 1073], [
    [1040, 1, 'van', 'coffee'], [1050, 1, 'cart', 'chai'], [1053.8, 1, 'table'],
    [1062, 1, 'table'], [1068, 1, 'cart', 'fruit'],
  ]),
  row([1100, 1123, 1131, 1144, 1160], [
    [1104, 1, 'cart', 'juice'], [1110, 1, 'stall', 'gilani'], [1120, 1, 'table'],
    [1126, 1, 'cart', 'corn'], [1138, 1, 'band'], [1149, 1, 'van', 'bandari'],
    [1156, 1, 'table'], [1150, -1, 'table'], [1156, -1, 'cart', 'chai'],
  ]),
  row([1181, 1192, 1203, 1218, 1233, 1245], [
    [1186, -1, 'cart', 'corn'], [1197, -1, 'van', 'falafel'], [1200.9, -1, 'table'],
    [1207, -1, 'table'], [1213, -1, 'sign'], [1222, -1, 'cart', 'chai'],
    [1228, -1, 'van', 'kebab'], [1237, -1, 'table'], [1241, -1, 'cart', 'ice'],
    [1186, 1, 'stall', 'juice'], [1196, 1, 'table'], [1200, 1, 'cart', 'bandari'],
    [1221, 1, 'table'], [1225, 1, 'cart', 'fruit'], [1229.8, 1, 'van', 'coffee'],
    [1238, 1, 'stall', 'ash'], [1242.3, 1, 'table'],
  ]),
  row([1264, 1271, 1279, 1288], [
    [1267.6, 1, 'table'], [1275, 1, 'cart', 'ice'], [1283, 1, 'cart', 'juice'],
  ]),
  row([1357, 1366, 1376, 1387], [
    [1361, -1, 'table'], [1371, -1, 'van', 'kebab'], [1381, -1, 'cart', 'corn'],
    [1361, 1, 'cart', 'bandari'], [1370, 1, 'table'], [1382, 1, 'stall', 'juice'],
  ]),
];

export const poleOffset = 4.52;
export function blocked(x, z, drive) {
  if (x < bounds[0] || x > bounds[2] || z < bounds[1] || z > bounds[3]) return false;
  const r = x - centre(z);
  if (Math.abs(r) < 3 || Math.abs(r) > 6.65) return false;
  for (const { from, to, poles, items } of rows) {
    if (z < from - 3 || z > to + 3) continue;
    for (const a of poles) {
      if (Math.abs(z - a) < (drive ? 2.55 : 0.19) &&
          Math.abs(Math.abs(r) - poleOffset) < (drive ? 1.4 : 0.19)) return true;
    }
    for (const p of items) {
      const u = Math.abs(z - p.z), v = (p.x - x) * p.side;
      // Protect the loading apron and queue from vehicles, including
      // automatically parked cars. On foot only the furniture is solid.
      if (drive && r * p.side > 0 && u < p.w + 2.55) return true;
      if (u > p.w + 0.08) continue;
      if (Math.abs(v) < p.d + 0.08) return true;
      if (p.type === 'van' && v > 0 && v < 1.36 && (z - p.z) * p.side > -1) return true;
      if (p.type === 'cart' && v < -0.5 && v > -1.03 && u < 0.37) return true;
    }
    return false;
  }
  return false;
}
