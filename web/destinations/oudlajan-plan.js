// Metres in the house frame: u along the frontage, +v out into the court.
// The pair on Modarres Alley are on the same side of the street.
export const places = [
  ['Kazemi Mansion', 'عمارت کاظمی', 3087, 2474, 'landmark',
    'Tahmasbi Alley · Follow the pools through the carriageway to the three stained-glass arches',
    'Oudlajan Udlajan Kazemi House Old Tehran Museum خانه کاظمی موزه تهران قدیم عودلاجان'],
  ['Modarres House', 'خانه موزه شهید مدرس', 3083, 2056, 'landmark',
    'Oudlajan · A writing room and two flower courts linked by a brick passage',
    'Hassan Modarres House Museum Hasan Modares Shahid Modarres خانه سید حسن مدرس عودلاجان'],
  ['Nasir al-Dawla Mansion', 'عمارت نصیرالدوله', 3142, 2071, 'landmark',
    'End of Modarres Alley · Twin windcatchers over an old timber screen and star basin',
    'Oudlajan Nasiroddowleh Nasir ol Dowleh Asefi House خانه نصیر الدوله آصفی عودلاجان'],
];
export const bounds = [3043, 2029, 3162, 2510];

// Rectangles are left, back, right, front. Walls also supply the height.
// All three houses have an open, street-facing gateway.
export const houses = [
  {
    id: 'kazemi', angle: 17.5, look: [-2.15, 25.25, 0, 6, .13],
    court: [-11.4, -16.8, 9.1, 27.8], gate: [-8.35, -16.5, 2],
    walls: [
      [-11.4, -16.8, -9.8, -16.2, 4], [-6.9, -16.8, 9.1, -16.2, 4],
      [-11.4, -16.2, -10.8, 27.8, 4.7], [8.5, -16.2, 9.1, 27.8, 4.5],
      [-10.8, 27.2, 8.5, 27.8, 4],
      [-10.8, -5, -9.8, 6, 8.6], [-6.9, -5, -5, 6, 8.6],
      [5, -5, 8.5, 6, 8.6], [-5, -5, 5, -4.5, 8.6],
      [-5, -4.5, -4.6, 6, 8.6], [4.6, -4.5, 5, 6, 8.6],
      [-4.6, 5.55, -1.42, 6, 2.9], [1.42, 5.55, 4.6, 6, 2.9],
    ],
    beds: [-5.75, 5.75].flatMap(x => [14.1, 19.5].map(z => [x, z, 2.4, 4.35])),
    pots: [[-5.3, -11.2], [5.3, -11.2], [-3.8, 7.1], [3.8, 7.1]],
    solid: [
      [-3.25, -13.1, 3.25, -9.3], [-2.8, 11.9, 2.8, 21.7],
      [-.95, 11.1, .95, 22.5], [-3.94, -.05, -2.55, 1.4], [3.46, -2.8, 4.6, 3.7],
    ],
  },
  {
    id: 'modarres', angle: 16, look: [-7.8, 6.25, -14.2, -6.75, .088],
    court: [-24.6, -9.2, 11, 8.4], gate: [-16, 10.2, 0],
    wings: [[-24.6, 8.4, -9.45, 10.5], [-30.4, -4.4, -24.6, 3.6]],
    walls: [
      [-24.6, -9.2, -3.1, -8.1, 6.8], [-3.1, -9.2, 11, -5.8, 5.7],
      [-24.6, -8.1, -24, -1.8, 5.6], [-24.6, 1, -24, 9.9, 5.6],
      [-30.4, -4.4, -24.6, -3.9, 4.4], [-30.4, 3.1, -24.6, 3.6, 4.4],
      [-30.4, -3.9, -29.9, 3.1, 4.4], [10.4, -5.8, 11, 8.4, 5.4],
      [-3.7, -8.1, -3.1, 3.35, 5.5], [-3.7, 6.05, -3.1, 8.4, 5.5],
      [-24.6, 9.9, -17.45, 10.5, 4.8], [-14.55, 9.9, -9.45, 10.5, 4.8],
      [-10.05, 8.4, -9.45, 9.9, 4.8], [-10.05, 7.8, 10.4, 8.4, 4.8],
    ],
    pots: [[-15.85, -6.1], [-11.85, -6.1], [-19.55, -6.8], [-8.25, -6.8],
      [-17.15, 1.05], [-10.55, 1.05], [-17.15, -2.65], [-10.55, -2.65],
      [-.7, -2.4], [8, -2.4], [.2, 3.4], [7, 3.4]],
    solid: [
      [-16.65, -2.26, -11.05, .66], [-15.22, -8.1, -12.48, -5.98],
      [-5.45, -4.9, -3.7, -.75], [-29.9, -3.9, -29.35, 3.1],
      [-28.55, -1.6, -27.45, .8],
      ...[-1.95, 1.8, 5.55, 9.3].map(x => [x - .21, -3.76, x + .21, -3.34]),
    ],
    circle: [3.6, 1.4, 1.75],
  },
  {
    id: 'nasir', angle: 16, look: [2.4, 13.65, 0, -2.3, .169],
    court: [-10.85, -11.85, 10.85, 15.9], gate: [-5.8, 15.6, 0],
    walls: [
      [-10.85, -11.85, 10.85, -3.45, 8.7], [-4.35, -3.45, 4.35, -1.8, 8.7],
      [-10.85, -3.45, -10.3, 15.9, 5.4], [9.4, -3.45, 10.85, 15.9, 5.4],
      [-10.3, 15.3, -7.25, 15.9, 4.5], [-4.35, 15.3, 9.4, 15.9, 4.5],
    ],
    solid: [
      [-1, 5.25, 1, 14.85], [-2.72, 1.35, 2.72, 5.2], [-.72, .87, .72, 1.35],
      [-3.53, 2.45, 3.53, 4.1], [-6.64, 5.55, -5.86, 6.33],
      ...[-1, 1].map(s => [s * 6.85 - 2.2, -3.45, s * 6.85 + 2.2, -1.55]),
      ...[-2.8, .2, 3.2, 6.2, 9.2, 12.2, 15.2].map(z => [-8.15, z - .25, -7.65, z + .25]),
    ],
  },
].map((q, i) => {
  const [, , x, z] = places[i], r = q.angle * Math.PI / 180;
  for (const [a, b, w, d] of q.beds || []) q.solid.push([a - w / 2, b - d / 2, a + w / 2, b + d / 2]);
  for (const [a, b] of q.pots || []) {
    const r = q.id === 'modarres' && b === -6.1 ? .75 : .3;
    q.solid.push([a - r, b - r, a + r, b + r]);
  }
  // The door is swung inwards against one jamb.
  const [u, v, turn] = q.gate, side = turn ? 1 : -1;
  const a = u + side * 1.32, b = v + side * .6;
  q.solid.push([a - .18, b - .6, a + .18, b + .6]);
  return { ...q, x, z, i, c: Math.cos(r), s: Math.sin(r) };
});

export function view([x, z]) {
  const q = houses.find(h => x === h.x && z === h.z);
  if (!q) return;
  const [u, v, a, b, pitch] = q.look;
  return {
    p: [x + u * q.c - v * q.s, z + u * q.s + v * q.c],
    heading: Math.atan2(a - u, v - b) + q.angle * Math.PI / 180, pitch,
  };
}

// Two OSM rectangles and the two small infill roofs under Nasir's north wing.
export function lot(x, z, points) {
  if (points?.length !== 4) return false;
  const [[u, v], [a, b]] = points;
  return (u === 3094 && v === 2471 && a === 3082 && b === 2467) ||
    (u === 3073 && v === 2062 && a === 3092 && b === 2067) ||
    (u === 3134 && v === 2062 && a === 3140 && b === 2063) ||
    (u === 3147 && v === 2067 && a === 3148 && b === 2062);
}

function inside(x, z, r, pad) {
  return x > r[0] - pad && x < r[2] + pad && z > r[1] - pad && z < r[3] + pad;
}

export function blocked(x, z, drive) {
  for (const q of houses) {
    const dx = x - q.x, dz = z - q.z;
    if (Math.abs(dx) > 34 || Math.abs(dz) > 34) continue;
    const u = q.c * dx + q.s * dz, v = q.c * dz - q.s * dx;
    if (!inside(u, v, q.court, .38) && !q.wings?.some(r => inside(u, v, r, .38))) continue;
    if (drive) return true;
    for (const r of q.walls) if (inside(u, v, r, .22)) return true;
    for (const r of q.solid) if (inside(u, v, r, .18)) return true;
    if (q.circle && Math.hypot(u - q.circle[0], v - q.circle[1]) < q.circle[2] + .18) return true;
  }
  return false;
}
