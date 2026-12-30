// Gisha, between Koy-e Nasr and Chamran. X east, Z south, metres.
export const bounds = [-1755, -4585, -1543, -3583];
export const pair = [-1, 1];
export const expo = [-1712, -3661, 0.383];
export const italy = [-1617, -4482, -0.235];
export const japan = [-1622, -4330, -0.27];

export function at([x, z, a], u, v) {
  return [x + u * Math.cos(a) - v * Math.sin(a), z + v * Math.cos(a) + u * Math.sin(a)];
}

// The final tuple is a clear approach, target and pitch, including the local
// slope from terrain.bin. The park search point is on the west lake walk.
const guide = [
  ['Goft-o-gu Park', 'بوستان گفت‌وگو', -1620, -4238, 'park',
    'Gisha · Piroozi entrance, flower fountain and Milad view',
    'Goftegou Park Dialogue Park Goftogu Goftogo Goftogoo Goft-o-goo Goftegoo Boostan Goft o gu پارک گفتگو بوستان گفتگو پارک گفت و گو گیشا کوی نصر پیروزی شرقی',
    [-1654.7, -4207.8, -1663.5, -4219, 0.15]],
  ['Tehran Municipality Exhibition', 'محل دائمی نمایشگاه‌های شهرداری تهران', -1706, -3661, 'fair',
    'Goft-o-gu · East doors of the permanent exhibition hall',
    'Tehran Municipal Exhibitions Centre Gisha نمایشگاه شهرداری تهران نمایشگاه تخصصی بوستان گفتگو',
    [-1657.7, -3679.2, -1681.5, -3670, 0.25]],
  ['Tehran Flower and Plant Exhibition', 'نمایشگاه گل و گیاه بوستان گفتگو', -1715, -3662, 'fair',
    'Inside the hall · spring flower carpets, peacock and nursery stands',
    'International Flower Show Flower Festival Goftogu نمایشگاه بین المللی گل و گیاه تهران جشنواره گل',
    [...at(expo, -3, 10), ...at(expo, -4, -5), 0.076]],
  ['Goft-o-gu Open-Air Theatre', 'آمفی تئاتر روباز گفتگو', -1613, -3796, 'theater',
    'Negarestan · the semicircular auditorium and south stage',
    'Goftogu Amphitheatre تالار روباز پارک گفتگو',
    [-1613.5, -3769, -1613.5, -3798, 0.16]],
  ['Negarestan-e Shahr', 'نگارستان شهر', -1614, -3802, 'landmark',
    'Goft-o-gu · Qajar-style pavilion and coloured glass gallery',
    'Kushk Koushk Negarestan Shahr Goftogu عمارت قاجاری کوشک بوستان گفتگو',
    [-1615.7, -3823.3, -1613.5, -3804, 0.15]],
  ['Persian Garden · Goft-o-gu', 'باغ ایرانی بوستان گفتگو', -1614, -3847, 'park',
    'Cedar court · fountains along the axis of Negarestan',
    'Iranian Garden Bagh Irani Goftogu باغ ایرانی جوی آب حوض',
    [-1615.7, -3866.6, -1613.5, -3836, -0.059]],
  ['Shahr Bookshop · Goft-o-gu', 'فروشگاه کتاب نشر شهر', -1568, -3798, 'shop',
    'East of Negarestan · browse the garden bookstall',
    'Nashr Shahr Bookstore Goftogu کتابفروشی بوستان گفتگو',
    [-1571, -3789, -1568, -3798, 0.045]],
  ['Goft-o-gu Skating Rinks', 'زمین‌های اسکیت بوستان گفتگو', -1580, -3840, 'park',
    'Twin courts on either side of the Persian garden',
    'Goftogu Roller Skating پیست اسکیت پارک گفتگو',
    [-1580, -3816, -1580, -3844, 0.021]],
  ['Simón Bolívar Monument', 'تندیس سیمون بولیوار', -1579, -3956, 'landmark',
    'Goft-o-gu · sculpture walk by the Persian Howz footbridge',
    'Simon Bolivar Goftegou Park Venezuela ونزوئلا مشاهیر پارک گفتگو',
    [-1582, -3944.5, -1579, -3956, 0.089]],
  ['French Garden · Goft-o-gu', 'باغ فرانسوی بوستان گفتگو', -1591, -4020, 'park',
    'Clipped scrolls, white trellis and a parterre fountain',
    'French parterre Goftogu باغ فرانسه شمشاد',
    [-1591, -4001.5, -1591, -4023, 0.043]],
  ['Goft-o-gu Café Restaurant', 'کافه رستوران گفتگو', -1612, -4143, 'food',
    'Lakeside terraces · Café Shemroon and the tea counter',
    'Goftogu Shemron Shemroon Cafe کافه شمرون کافه رستوران پارک گفتگو',
    [-1605.7, -4141, -1620, -4141, 0.139]],
  ['Goft-o-gu Park Lake', 'دریاچه بوستان گفتگو', -1593, -4213, 'lake',
    'Willows, water lilies and the fountain walk to the footbridge',
    'Goftogu Goftegou Lake استخر آبنمای دریاچه پارک گفتگو',
    [-1577.8, -4202, -1592.4, -4216, 0.102]],
  ['Japanese Garden · Goft-o-gu', 'باغ ژاپنی بوستان گفتگو', -1622, -4330, 'park',
    'Zigzag water crossing · stone lanterns and a viewing pavilion',
    'Goftogu Japanese tea garden باغ ژاپن آلاچیق',
    [...at(japan, 1.7, 17), ...at(japan, 0, -1), 0.077]],
  ['English Garden · Goft-o-gu', 'باغ انگلیسی بوستان گفتگو', -1638, -4424, 'park',
    'Rose bower and winding meadow walk on the Gisha slope',
    'English rose garden Goftogu باغ انگلستان گل رز',
    [-1631, -4409, -1638, -4424, 0.108]],
  ['Italian Garden · Goft-o-gu', 'باغ ایتالیایی بوستان گفتگو', -1626, -4523, 'park',
    'North garden · white arcades and the upper fountain court',
    'Italian garden Goftogu باغ ایتالیا آبنمای شمالی',
    [...at(italy, 2.4, -17), -1626.5, -4523, 0.115]],
  ['Statue of Mary · Goft-o-gu', 'تندیس مریم مقدس', -1617, -4482, 'landmark',
    'Italian Garden · a gift of peace and friendship',
    'Maryam Virgin Mary Goftogu مجسمه حضرت مریم صلح و دوستی',
    [...at(italy, 0, 10), -1617, -4482, 0.099]],
];
export const places = guide.map(p => p.slice(0, 7));
export function view([x, z]) {
  const place = guide.find(p => p[2] === x && p[3] === z);
  if (!place) return;
  const [a, b, u, v, pitch] = place[7];
  return { p: [a, b], heading: Math.atan2(u - a, b - v), pitch };
}

// Original packet corners. The exhibition on the *other* side of the
// car park and the station entrance at -1564,-3626 stay with the city.
export const hall = [
  [-1686,-3682],[-1675,-3708],[-1690,-3726],[-1711,-3742],[-1743,-3663],
  [-1746,-3653],[-1746,-3634],[-1738,-3608],[-1730,-3597],[-1707,-3647],
  [-1704,-3640],[-1701,-3645],[-1699,-3639],[-1678,-3648],[-1681,-3656],[-1677,-3658],
];
export const cafe = [
  [-1601,-4152],[-1614,-4152],[-1630,-4152],[-1631,-4130],[-1602,-4130],
  [-1602,-4137],[-1618,-4137],[-1618,-4145],[-1601,-4145],
];
export function lot(x, z, points) {
  const p = Math.abs(x + 1707) < 0.3 && Math.abs(z + 3659.125) < 0.3 ? hall :
    Math.abs(x + 1613) < 0.3 && Math.abs(z + 4142.22) < 0.3 ? cafe : null;
  return !!p && (!points?.length || (points.length === p.length &&
    points.some(([a, b]) => a === p[0][0] && b === p[0][1])));
}

export const lakes = [
  [[-1591,-4242],[-1596,-4229],[-1598,-4202],[-1606,-4179],[-1602,-4174],
    [-1594,-4173],[-1594,-4169],[-1603,-4165],[-1604,-4159],[-1614,-4158],
    [-1614,-4152],[-1600,-4153],[-1600,-4129],[-1612,-4129],[-1610,-4119],
    [-1607,-4115],[-1587,-4112],[-1584,-4114],[-1583,-4128],[-1591,-4169],
    [-1585,-4214],[-1586,-4234]],
  [[-1594,-4242],[-1586,-4248],[-1592,-4254],[-1600,-4249]],
  [[-1584,-4071],[-1579,-4081],[-1584,-4098],[-1594,-4103],[-1600,-4102],
    [-1601,-4089],[-1590,-4083],[-1589,-4073]],
];
export const upper = [[-1629,-4505],[-1627,-4515],[-1631,-4515],[-1634,-4519],
  [-1635,-4523],[-1634,-4527],[-1631,-4532],[-1624,-4532],[-1620,-4530],
  [-1618,-4524],[-1618,-4519],[-1622,-4515],[-1617,-4507],[-1623,-4505]];
const pedestrian = [[-1688,-4574],[-1608,-4574],[-1577,-4518],[-1550,-4370],[-1550,-4120],
  [-1560,-4080],[-1550,-3980],[-1550,-3788],[-1598,-3720],[-1644,-3696],
  [-1660,-3712],[-1694,-3760],[-1696,-3826],[-1690,-3852],[-1620,-4013],
  [-1625,-4042],[-1676,-4233],[-1687,-4243],[-1678,-4380],[-1694,-4450]];
function inside(x, z, ring) {
  let odd = false, a = ring.at(-1);
  for (const b of ring) {
    if (b[1] > z !== a[1] > z && x < (a[0] - b[0]) * (z - b[1]) / (a[1] - b[1]) + b[0]) odd = !odd;
    a = b;
  }
  return odd;
}

// Use the very same door cuts and display stands for the model and player.
export function walls(outline, doors) {
  const spans = [];
  outline.forEach(([x, z], i) => {
    const [u, v] = outline[(i + 1) % outline.length], dx = u - x, dz = v - z;
    const l = Math.hypot(dx, dz), a = Math.atan2(dz, dx), gap = doors[i] || 0;
    const mid = [(x + u) / 2, (z + v) / 2, a];
    if (!gap) spans.push([...mid, l]);
    else {
      for (const s of pair) spans.push([...at(mid, s * (l + gap) / 4, 0), a, (l - gap) / 2]);
      spans.push([...mid, gap, true]);
    }
  });
  return spans;
}
export const hallWalls = walls(hall, { 1: 6, 8: 6, 15: 9 });
export const cafeWalls = walls(cafe, { 1: 3, 2: 4, 3: 3, 5: 4, 6: 4, 7: 4 });
export const stands = [[-21,-48],[-21,-32],[-21,-16],[-21,0],[-21,16],
  [9,-48],[9,-32],[8,2],[-9,24],[-3,40]];
export const tables = [[-1626,-4148],[-1614,-4148],[-1606,-4148],[-1626,-4133.5],
  [-1614,-4133.5],[-1606,-4133.5],[-1614,-4143.2],[-1614,-4138.8]];
export const rinks = [[-1651,-3835],[-1580,-3840]];
export const fountains = [[-1614,-3728,6],[-1591,-4020,3.8],[-1663.5,-4219,6.6]];
export const arches = [[-1640.5,-4534,-0.65],[-1612.5,-4535,0.65]];
export const lanterns = [[-2.8,4],[2.8,4],[-1.6,14],[4.3,14]].map(p => at(japan,...p));
export const scholars = [[-1594,-3964],[-1594,-3947],[-1564,-3964],[-1564,-3947]];
export const rows = Array.from({ length: 8 }, (_, j) => 8.6 + j * 1.73);
export const paths = [
  [[-1647,-3675],[-1614,-3714]],
  [[-1694,-3791],[-1672,-3804],[-1672,-3838],[-1669,-3852],[-1656,-3881],[-1643,-3915],[-1635,-3943]],
  [[-1614,-3870],[-1614,-3896],[-1616,-3916],[-1622,-3943],[-1601,-3950]],
  [[-1592,-3791],[-1560,-3790]],
  [[-1601,-3950],[-1601,-3974],[-1590,-4000],[-1591,-4014]],
  [[-1591,-4026],[-1591,-4065],[-1604,-4083],[-1612,-4102],[-1613,-4107],[-1624,-4111],[-1634,-4121]],
  [[-1634,-4121],[-1636,-4171],[-1655,-4171],[-1661,-4186],[-1663,-4196],[-1662,-4204]],
  [[-1579,-4058],[-1578,-4077],[-1577,-4099],[-1575,-4112],[-1566,-4152],[-1574,-4171],
    [-1577,-4197],[-1577,-4211],[-1573,-4222],[-1572,-4241],[-1577,-4261],[-1590,-4268]],
  [[-1659,-4233],[-1663,-4248],[-1657,-4275],[-1649,-4327],[-1643,-4361],[-1643,-4370],
    [-1665,-4446],[-1655,-4476],[-1658,-4507],[-1656,-4530]],
  [[-1590,-4268],[-1590,-4322],[-1592,-4354],[-1595,-4388],[-1604,-4426]],
];
export const lamps = [], benches = [];
for (const path of paths) {
  let along = 6;
  for (let j = 1; j < path.length; j++) {
    const [x, z] = path[j - 1], [u, v] = path[j];
    const l = Math.hypot(u - x, v - z), a = Math.atan2(v - z, u - x);
    for (; along < l; along += 23) {
      const p = at([x,z,a], along, 2.6);
      if (p[1] < -3925 && p[1] > -3950 || p[1] < -4162 && p[1] > -4177 ||
        p[1] < -4268 && p[1] > -4284 || p[1] < -4355 && p[1] > -4372 ||
        p[1] < -4058 && p[1] > -4068 || lakes.some(k => inside(...p, k))) continue;
      lamps.push(p);
    }
    along -= l;
  }
}
for (const s of pair) {
  for (const z of [-3851,-3831]) benches.push([-1613.5 + s * 12.8, z, s * Math.PI / 2]);
  for (const z of [-3859,-3841,-3822]) lamps.push([-1613.5 + s * 4.5, z]);
  for (const z of [-3939,-3973]) benches.push([-1579 + s * 7,z,z === -3939 ? Math.PI : 0]);
  benches.push([-1614 + s * 10,-3728,s * Math.PI / 2],[-1663.5 + s * 11,-4219,s * Math.PI / 2]);
}
benches.push([-1570.7,-4227,Math.PI/2],[-1574,-4207,Math.PI/2],[-1570,-4148,Math.PI/2],
  [-1611,-4129,0],[-1625,-4305,-0.72],[-1644,-4407,Math.PI],[-1636,-4509,-Math.PI/2]);

// A compact 16 m index: boxes, discs, and narrow pieces of railing. Soft
// borders and lawns are walkable. Dimensions below are full widths.
const bins = new Map();
function block(x, z, w, d = 0, a = 0) {
  const r = Math.hypot(w, d) / 2 + 0.65;
  const box = { x, z, w: w / 2, d: d / 2, c: Math.cos(a), s: Math.sin(a) };
  for (let i = Math.floor((x - r) / 16); i <= Math.floor((x + r) / 16); i++)
    for (let j = Math.floor((z - r) / 16); j <= Math.floor((z + r) / 16); j++) {
      const k = i * 128 + j;
      if (!bins.has(k)) bins.set(k, []);
      bins.get(k).push(box);
    }
}
for (const [x,z,a,w,door] of [...hallWalls,...cafeWalls]) if (!door) block(x,z,w,0.32,a);
for (const p of tables) block(...p, 1.5, 2.7);
block(-1625.5,-4141,2.4,5.1);
for (const p of stands) block(...at(expo,...p),6,7.8,expo[2]);
block(...at(expo,-4,-5),10.2);
for (const s of pair) block(...at(expo, -5 + 6.5 * s, -38),5,17,expo[2]);
for (const [x,z,r] of fountains) block(x,z,r * 2);
for (const p of lamps) block(...p,0.32);
for (const [x,z,a] of benches) block(x,z,2.06,0.58,a);
for (const p of scholars) block(...p,1.3,1.3);
block(-1579,-3956,3.3);
block(-1613.5,-3829,7.3,6.3);
block(-1613.5,-3847,1.45,30.2);
block(-1617,-4482,3.4);
for (const a of arches) for (const t of [-6,-2,2,6]) block(...at(a,t,0),0.66);
for (let i = 0; i < 8; i++) {
  const a = Math.PI * (i + 0.5) / 4;
  block(-1638 + 4 * Math.cos(a),-4424 + 4 * Math.sin(a),0.34);
}
for (const s of pair) {
  for (const v of [-3,3]) block(...at(japan,3.8 * s,v),0.36);
  block(...at(japan,3.8 * s,0),0.21,4,japan[2]);
  block(-1613.5 + s * 8,-3802,8,13);
  for (const v of [-7,7]) for (const u of [2.4,5.2]) block(-1613.5 + s * u,-3802 + v,0.68);
  for (const [x,z] of rinks) {
    block(x + s * 10.5,z,0.16,40);
    for (const t of pair) block(x + s * 6.3,z + t * 20,8.5,0.16);
  }
  block(-1568 + s * 5,-3798,0.34,6.8);
  block(-1568 + s * 3.6,-3794.6,2.8,0.33);
  block(-1568 + s * 3.4,-3798,1.7,2.7);
  block(-1663.5 + s * 3.85,-4231,0.5);
  block(-1591 + s * 3.6,-4036,0.42);
}
block(-1568,-3801,10,1.1);
for (const [x,z] of lanterns) block(x,z,0.85);

export function blocked(x, z, drive = false) {
  if (x < bounds[0] || z < bounds[1] || x > bounds[2] || z > bounds[3]) return false;
  if (drive && (inside(x,z,pedestrian) || inside(x,z,hall))) return true;
  const pad = drive ? 0.36 : 0.14;
  const cell = bins.get(Math.floor(x / 16) * 128 + Math.floor(z / 16));
  if (cell) for (const q of cell) {
    const u = x - q.x, v = z - q.z;
    if (q.d ? Math.abs(q.c * u + q.s * v) < q.w + pad && Math.abs(q.c * v - q.s * u) < q.d + pad :
      u * u + v * v < (q.w + pad) ** 2) return true;
  }
  if (z > -3793 && z < -3771 && Math.abs(x + 1613.5) < 20) {
    const a = Math.abs(Math.atan2(x + 1613.5, z + 3793)), r = Math.hypot(x + 1613.5, z + 3793);
    if (a < 1.07 && Math.abs(x + 1613.5) > 1.65 && rows.some(t => Math.abs(r - t) < 0.47)) return true;
  }
  if (z < -4504 && z > -4533) return inside(x,z,upper);
  if (x > -1634 && x < -1606 && z > -4330 && z < -4313) {
    const c = Math.cos(japan[2]), s = Math.sin(japan[2]);
    const u = (x-japan[0])*c + (z-japan[1])*s, v = (z-japan[1])*c - (x-japan[0])*s;
    if (((u-0.8)/8.6)**2 + ((v-9)/4.2)**2 < 1)
      return Math.abs(u - 1.7 * Math.max(0, Math.min(1, (v-7)/2))) > 1.05;
  }
  if (x > -1615 && x < -1578 && z < -4070 && z > -4255) {
    if (Math.abs(z + 4170.3) < 1.6) return false; // city bridge and ramps
    return lakes.some(p => inside(x,z,p));
  }
  return false;
}
