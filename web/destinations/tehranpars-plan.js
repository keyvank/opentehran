// Metres in each building's own street grid. +z points out of the shopfront;
// +x runs to the right as seen from the pavement.
function block(id, x, z, angle, radius, firstX, firstZ, count) {
  return { id, x, z, angle, radius, firstX, firstZ, count, c: Math.cos(angle), s: Math.sin(angle) };
}

const narsis = block('narsis', 12274, -5054, 0.154, 91, 12280, -5072, 25);
const sivan = block('sivan', 11817.5, -4180.75, -1.177, 37, 11806, -4206, 4);
const hoopa = block('hoopa', 11404, -3076.4, 1.916, 18, 11400, -3089, 5);
const sepid = block('sepid', 11446.75, -2942.5, 0.158, 47, 11423, -2979, 4);
const eshragh = block('eshragh', 12532.75, -4144.75, 0.144 - Math.PI, 29, 12549, -4132, 4);
const yas = block('yas', 13778.75, -3963.5, -0.6, 34, 13805, -3951, 4);

export const blocks = [narsis, sivan, hoopa, sepid, eshragh, yas];
export const bounds = [11374, -5090, 13818, -2896];
export function world(q, u, v) {
  return [q.x + u * q.c - v * q.s, q.z + u * q.s + v * q.c];
}

const cameras = [];
function stop(q, [u, v, tx, tz, pitch], en, fa, kind, subtitle, aliases) {
  const [x, z] = world(q, u, v).map(Math.round);
  const [a, b] = world(q, tx, tz);
  cameras.push({ p: [x, z], heading: Math.atan2(a - x, z - b), pitch });
  return [en, fa, x, z, kind, subtitle, aliases + ' Tehranpars Tehran Pars تهرانپارس تهران پارس'];
}

export const places = [
  stop(narsis, [-21.8, 3.6, -12, 1.1, 0.24],
    'Narsis Shopping Center', 'مجتمع تجاری تفریحی نارسیس', 'shop',
    'Khoshvaqt Boulevard · Walk through to 206th Street', 'Narcis Narsis Mall Tirandaz Khoshghovat خوشوقت تیرانداز'),
  stop(narsis, [-1.4, -4.7, -0.4, 8, 0.1],
    'Narsis Cineplex', 'پردیس سینمایی نارسیس', 'cinema',
    'Khabazi entrance · Film posters and the ticket hall', 'Cinema Narsis Narcis Khabazi 206 سینما خبازی ۲۰۶'),
  stop(sivan, [4.1, 21.7, 0, 12, 0.24],
    'Sivan Shopping Center', 'مرکز خرید سیوان', 'shop',
    '180th Street · Glass gallery and suspended crystal', 'Sivan Center Sivan Mall Yazdandoost سیوان سنتر یزدان دوست ۱۸۰'),
  stop(hoopa, [-4.6, 7.9, -3.4, 2.4, 0.21],
    'Hoopa Bookshop', 'کتاب‌فروشی هوپا تهرانپارس', 'shop',
    'Khoshvaqt Boulevard · Books, paper birds and a reading aisle', 'Houpaa Hoopa Bookstore کتاب فروشی هوپا خوشوقت'),
  stop(hoopa, [9.7, 9.2, 6, 2, 0.14],
    'Cafilo Juice & Ice Cream', 'آبمیوه بستنی کافیلو', 'cafe',
    'Next to Hoopa · Ice cream counter and striped canopy', 'Kafilo Cafilo Abmive Bastani آبمیوه و بستنی کافیلو'),
  stop(sepid, [-2.7, 32.6, 0, 22.5, 0.22],
    'Sepid Shopping Center', 'مرکز خرید سپید', 'shop',
    'Qaneh Street · Covered jewellery passage', 'Sepid Mall Sepid Center Pasaj Sefid پاساژ سپید قانع'),
  stop(sepid, [12.4, 29.5, 11.6, 15, 0.075],
    'Café Baloot', 'کافه بلوط', 'cafe',
    'Qaneh Street · Sepid’s coffee terrace', 'Cafe Baloot Balut Balout Oak قهوه بلوط'),
  stop(eshragh, [-23.7, 2.4, -10.5, 0, 0.13],
    'Eshragh Fruit & Vegetable Market', 'بازار میوه و تره‌بار اشراق', 'shop',
    'Mozafari and Keyhani · Open-sided produce hall', 'Eshraq Bazaar Tarebar Mozaffari بازار میوه تره بار اشراق مظفری کیهانی'),
  stop(yas, [1.3, 24.5, 0, 14, 0.22],
    'Yas-e Shargh Shopping Center', 'مرکز خرید یاس شرق', 'shop',
    'Mansour Zohdi Street · Brick screens and a lantern arcade', 'Yas Shargh Yas East Mall Shariati شریعتی منصور زهدی'),
  stop(yas, [-0.8, -14.5, -8.2, -19.5, 0.09],
    'Bamdad Restaurant', 'رستوران و فست فود بامداد', 'food',
    '184th Street · Grill at the back of Yas-e Shargh', 'Bamdad Fast Food 184 بامداد ۱۸۴'),
];

export function view([x, z]) {
  const camera = cameras.find(({ p }) => p[0] === x && p[1] === z);
  if (camera) return { ...camera, p: [...camera.p] };
}

// Two of the six shells are consolidated outlines. The Narsis packet also
// includes the low shop row on Khabazi; its vertex average is east of the mall.
export function lot(x, z, points) {
  if (x < bounds[0] || x > bounds[2] || z < bounds[1] || z > bounds[3]) return false;
  for (const q of blocks) {
    const a = q === narsis ? 12307.24 : q.x, b = q === narsis ? -5047.32 : q.z;
    if (Math.abs(x - a) > 0.001 || Math.abs(z - b) > 0.001) continue;
    return !points?.length || (points.length === q.count &&
      points[0][0] === q.firstX && points[0][1] === q.firstZ);
  }
  return false;
}

// Both the model and collision use these same floor plans. Rectangles are
// [left, back, right, front]; fixtures are [type, centre x, centre z, w, d].
const plans = new Map();
export function layout(q) {
  if (plans.has(q)) return plans.get(q);
  const walls = [], walks = [], fixtures = [];
  const wall = (...r) => walls.push(r);
  const walk = (...r) => walks.push(r);
  const item = (type, x, z, w, d = w) => fixtures.push([type, x, z, w, d]);
  switch (q.id) {
    case 'narsis':
      // L-shaped public lobby. Retain the setbacks of the southern tail
      // and the stepped eastern end of the consolidated street frontage.
      wall(-14, -15.5, -5, -5);
      wall(5, -15.5, 20, 8);
      wall(-18, 8, 20, 18);
      wall(-23, 18, -4, 35);
      wall(5, 18, 20, 23.8);
      wall(20, -14.5, 42, 10.6);
      wall(42, -14.5, 63, 7.6);
      wall(63, -14.5, 86, 2.7);
      walk(-22.2, -2, -14, 16);
      walk(-18, -10, -14, -2);
      walk(-15, -18.1, 86, -14.5);
      walk(-14, -14.5, 5, 8);
      walk(-26, 16, -18, 35);
      item('tickets', -0.5, 7.08, 5.3, 1.7);
      break;
    case 'sivan':
      wall(-19, -13.8, -5, 13.4);
      wall(-5, -15.8, 18, -10);
      wall(5, -1.8, 21, 13.4);
      walk(-19, -10, 21, 17.4);
      walk(0, 17.4, 24, 22.4);
      walk(18, -12, 20, -1.8);
      for (const s of [-1, 1]) item('glass', s * 3.89, 5.5, 1.06, 4.2);
      break;
    case 'hoopa':
      wall(-10, -9.2, 9.5, -7.3);
      wall(-10, -7.3, -9, 3.5);
      wall(2.4, -7.3, 3.3, 3.5);
      wall(8.7, -7.3, 9.5, 3.5);
      walk(-10, -7.3, 11.6, 8.7);
      walk(2, 8.7, 11.6, 9.6);
      for (const x of [-7, 0.35]) item('books', x, -1.2, 1.4, 4.2);
      item('scoops', 6, -0.2, 5.4, 1.3);
      break;
    case 'sepid':
      wall(-28, -31, -5, 24);
      wall(-5, -31, 5, -27);
      wall(5, -31, 28, 13);
      wall(20, 13, 28, 24);
      walk(-28, -27, 28, 33.2);
      item('glass', 0, -8, 2.25, 7.3);
      item('coffee', 12.2, 15.55, 9.5, 1.5);
      for (const x of [7.6, 16.9]) item('table', x, 21.1, 2.6, 1.65);
      item('pier', 19.8, 24, 0.54);
      item('pier', 5.45, 24, 0.54);
      break;
    case 'eshragh':
      wall(-15.8, -9.6, 16, -8.5);
      // The adjacent building has a thin return along Keyhani. Keep
      // the north opening in the easternmost bay, clear of its tip.
      walk(-24.6, -9, 16.6, 10.5);
      walk(-24.6, 10.5, -7.8, 12.6);
      for (const x of [-15.6, -7.8, 7.8, 15.6]) {
        item('pier', x, 8.5, 0.3);
        for (const z of [-3.6, 3.6]) item('pier', x, z, 0.24);
      }
      for (const x of [-11.7, -3.9, 3.9, 11.7])
        for (const z of [-3.6, 3.6]) item('fruit', x, z, 5.2, 1.5);
      break;
    case 'yas':
      wall(-12.7, -11.2, -4.5, 16.5);
      wall(4.5, -11.2, 12.7, 16.5);
      wall(-12.7, -22.5, 12.7, -19.5);
      walk(-13, -22.5, 15.5, 25);
      item('grill', -8, -18.1, 7, 1.3);
      break;
  }
  const solids = walls.concat(fixtures.map(([, x, z, w, d]) => [x - w/2, z - d/2, x + w/2, z + d/2]));
  const plan = { walls, walks, fixtures, solids };
  plans.set(q, plan);
  return plan;
}

export function blocked(x, z, drive = false) {
  if (x < bounds[0] || x > bounds[2] || z < bounds[1] || z > bounds[3]) return false;
  for (const q of blocks) {
    const dx = x - q.x, dz = z - q.z;
    if (Math.abs(dx) > q.radius || Math.abs(dz) > q.radius) continue;
    const u = q.c * dx + q.s * dz, v = q.c * dz - q.s * dx;
    const { walks, solids } = layout(q);
    if (drive) for (const [l, t, r, b] of walks)
      if (u >= l && u <= r && v >= t && v <= b) return true;
    const pad = drive ? 0.74 : 0.2;
    for (const [l, t, r, b] of solids)
      if (u >= l - pad && u <= r + pad && v >= t - pad && v <= b + pad) return true;
  }
  return false;
}
