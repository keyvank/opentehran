import { graphic, lambert, mats } from './scenery.js';

// Tehran streets: tactile paths, open water channels with grate crossings,
// meter cabinets, tree pits and transit platforms. Distances are in the
// district frame, so all of this uses the same elevation cuts as the road.
function finishes() {
  mats.tactile = lambert(
    0xffdf83,
    graphic(128, 128, (c, w, h) => {
      c.fillStyle = '#ddad55';
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#ad8649';
      c.fillRect(0, 0, 3, h);
      for (let i = 0; i < 5; i++) {
        const z = 5 + i * 25;
        c.fillStyle = '#bc8d4a';
        c.fillRect(11, z, 109, 14);
        c.fillStyle = '#f1c464';
        c.fillRect(9, z, 108, 10);
        c.fillStyle = '#ffe9bb';
        c.fillRect(9, z, 108, 2);
      }
    }),
  );
  mats.sump = lambert(0x28272a, mats.roadway.map);
  mats.wayfinding = lambert(
    0xffffff,
    graphic(1024, 1024, (c) => {
      const directions = [
        ['میدان آزادی', 'Azadi Sq.', '↑'],
        ['فرودگاه مهرآباد', 'Mehrabad Airport', '↗'],
        ['خیابان آزادی', 'Azadi Ave.', '↑'],
        ['بزرگراه جناح', 'Jenah Expwy.', '↗'],
        ['پایانه غرب', 'West Terminal', '↗'],
        ['مترو میدان آزادی', 'Azadi Sq. Metro', '↓'],
        ['پایانه تاکسی شهید نظری', 'Shahid Nazari Taxi Terminal', '↓'],
        ['پایانه اتوبوس آزادی', 'Azadi Bus Terminal', '↓'],
      ];
      for (const [i, [fa, en, arrow]] of directions.entries()) {
        c.save();
        c.translate((i % 2) * 512, (i >> 1) * 256);
        c.fillStyle = i >= 5 ? '#12447a' : '#066043';
        c.fillRect(0, 0, 512, 256);
        c.strokeStyle = c.fillStyle = '#f2f1e7';
        c.lineWidth = 6;
        c.beginPath();
        c.roundRect(9, 9, 494, 238, 18);
        c.stroke();
        c.textBaseline = 'middle';
        c.textAlign = 'center';
        c.font = 'bold 142px Inter, sans-serif';
        c.fillText(arrow, 79, 132, 102);
        c.font = 'bold 71px Vazir';
        c.fillText(fa, 308, 83, 338);
        c.font = 'bold 43px Inter';
        c.fillText(en, 308, 181, 338);
        c.restore();
      }
    }),
  );
}

function sign(b, x, y, z, id, dir = 1, scale = 1) {
  const w = 2.27 * scale,
    h = w * 0.49;
  const pt = (s, v) => [x + dir * 0.063, y - h + v * h, z + s * dir * w];
  if (id < 5) {
    b.box('chrome', x, y - h, z, 0.116, h, 2 * w);
    b.quad('wayfinding', pt(1, 0), pt(-1, 0), pt(-1, 1), pt(1, 1));
  } else {
    b.box('metal', x, y - h, z, 2 * w, h, 0.11);
    b.wall('wayfinding', [x - w, z + 0.061], [x + w, z + 0.061], y - h, h);
  }
  const u = (id % 2) / 2,
    v = 1 - (id >> 1) / 4;
  b.parts.wayfinding.uv.splice(-8, 8, u, v - 0.25, u + 0.5, v - 0.25, u + 0.5, v, u, v);
}

function bollard(b, x, z) {
  b.box('iron', x, 0.13, z, 0.128, 0.81, 0.128);
  b.box('yellow', x, 0.729, z, 0.134, 0.091, 0.134);
  b.box('chrome', x, 0.94, z, 0.15, 0.035, 0.15);
  b.floor('shadow', x, z, 0.68, 0.65, 0.153);
}
function bin(b, x, z) {
  b.box('rail', x, 0.263, z, 1.14, 0.91, 0.93);
  b.box('iron', x, 1.16, z, 1.2, 0.06, 0.975);
  b.box('rail', x, 1.22, z + 0.081, 1.16, 0.093, 0.82);
  for (const s of [-1, 1]) {
    b.box('curb', x, 0.77, z + s * 0.476, 0.35, 0.17, 0.018);
    b.box('iron', x + s * 0.43, 0.128, z, 0.109, 0.16, 0.69);
    b.box('chrome', x + s * 0.579, 0.886, z, 0.065, 0.114, 0.395);
  }
  b.floor('shadow', x, z, 2.1, 1.66, 0.151);
}
function planter(b, x, z, h, kind) {
  b.floor('bed', x, z, 1.56, 1.02, 0.148, 1.25);
  for (const s of [-1, 1]) {
    b.box('granite', x, 0.126, z + s * 0.54, 1.72, 0.09, 0.11);
    b.box('granite', x + s * 0.805, 0.126, z, 0.106, 0.09, 1.1);
  }
  b.tree(x, z, h, kind);
  b.floor('shadow', x, z, 3.8, 2.57, 0.156);
}

function terminals(at) {
  const b = at(50, -275);
  // Taxi access aisle, ticket cabin and the raised passenger island run
  // clear of all three sawtooth parking rows.
  b.floor('roadway', 56, -277, 46, 38, 0.145, 7);
  b.box('curb', 54, -0.01, -276.4, 34, 0.288, 3.41);
  b.floor('sidewalk', 54, -276.4, 33.94, 3.16, 0.29, 3.4);
  for (const z of [-269, -282.8, -290]) {
    for (let i = 0; i <= 10; i++) {
      const x = 38.415 + i * 3.17;
      b.road([x - 0.535, z - 2.45], [x + 0.535, z + 2.6], 0.082, 0.16, 'wear');
    }
  }
  for (let j = 0; j < 20; j++) {
    for (const z of [-274.7, -278.1])
      b.box(j % 2 ? 'curbo' : 'curb', 37.85 + 1.7 * j, 0.14, z, 1.696, 0.16, 0.165);
  }
  for (const x of [37.5, 70.5]) for (const z of [-275.5, -277.31]) bollard(b, x, z);
  b.box('cladding', 74, 0.141, -276.5, 3.51, 2.89, 3.13);
  b.box('glass', 72.23, 1.12, -276.5, 0.1, 1.385, 2.74);
  b.box('metal', 72.06, 1.134, -276.5, 0.48, 0.116, 2.88);
  b.box('rail', 74, 3.052, -276.5, 4.27, 0.291, 3.82);
  sign(b, 50, 3.98, -274.66, 6, 1, 1.16);
  for (let j = 0; j < 11; j++) {
    b.tree(80 + Math.sin(j) * 1.5, -296 + j * 4.8, 8 + 2 * Math.cos(j), j % 3 ? 'plane' : 'cypress');
  }
  for (const x of [32, 43, 69, 76]) b.tree(x, -299, 8 + Math.sin(x));
  const bus = at(-156, -274);
  bus.floor('roadway', -161, -294, 90, 35, 0.144, 6.65);
  for (let i = 0; i < 10; i++) bus.floor('wear', -200.5 + 9 * i, -289, 0.13, 15, 0.158, 2);
  bus.box('curb', -153, 0.073, -272, 73, 0.151, 4.07);
  bus.floor('sidewalk', -153, -272, 72.8, 3.92, 0.235, 3.15);
  for (const x of [-185, -175, -130, -122]) {
    bin(bus, x, -270.7);
    bus.box('metal', x, 0.05, -273, 0.162, 8.34, 0.162);
    bus.box('chrome', x, 8.36, -273, 1.54, 0.166, 0.41);
    bus.box('light', x, 8.31, -273, 1.45, 0.063, 0.364);
  }
  sign(bus, -142.7, 3.949, -270.22, 7, 1, 1.2);
  for (let i = 0; i < 18; i++)
    bus.tree(-201 + i * 5.2, -314, 9 + Math.cos(i) * 2.1, i % 4 ? 'plane' : 'cypress');
}

function station(at) {
  const b = at(-472, -14);
  b.floor('sidewalk', -471, -14.5, 41, 15.3, 0.144, 3.76);
  b.floor('sidewalk', -483, -5.7, 15, 2.34, 0.143, 3.7);
  b.floor('tactile', -472, -9.41, 35, 0.377, 0.156, 0.38);
  b.road([-472, -9.41], [-472, -15.58], 0.388, 0.162, 'tactile');
  for (let i = 0; i < 14; i++) {
    const x = -488 + i * 2.52;
    if (Math.abs(x + 472) > 2) bollard(b, x, -7.83);
  }
  for (const s of [-1, 1]) {
    const x = -472 + s * 4.25;
    b.box('granite', x, 0.133, -14.662, 0.753, 0.846, 2.767);
    for (const z of [-13.48, -15.62]) b.box('chrome', x, 0.964, z, 0.068, 0.59, 0.068);
    for (const y of [1.124, 1.324, 1.524]) b.box('chrome', x, y, -14.55, 0.064, 0.043, 2.22);
    b.box('chrome', -472 + s * 2.74, 5.641, -15.99, 0.586, 0.196, 0.62);
    b.box('light', -472 + s * 2.74, 5.626, -15.744, 0.421, 0.035, 0.128);
    b.box('cladding', -472 + s * 4.29, 1.984, -15.639, 0.306, 0.461, 0.066);
  }
  for (const x of [-489, -484, -460, -453]) planter(b, x, -12.1, 7.4 + Math.sin(x) * 1.31, 'plane');
  bin(b, -481, -11);
  for (let i = 0; i < 10; i++) {
    const x = -504 + 5.88 * i;
    b.tree(x, -26 - Math.sin(i) * 2.3, 8.7 + Math.sin(x) * 1.87, i % 3 ? 'plane' : 'cypress');
    b.box('granite', x, 0.01, -23.9, 5.88, 1.56, 0.337);
    b.box('cladding', x, 1.51, -23.9, 5.91, 0.132, 0.52);
  }
  // Side faces of the station's yellow projecting cube.
  for (const s of [-1, 1]) {
    const x = -465.4 + s * 0.674;
    b.wall('metroLogo', [x, -15 + 0.606 * s], [x, -15 - 0.606 * s], 4.47, 1.23);
  }
  b.floor('sidewalk', -411.7, -15.08, 70.1, 5.5, 0.135, 3.22);
  b.floor('tactile', -411.7, -13.21, 70, 0.366, 0.15, 0.38);
  for (const x of [-445, -407, -381]) planter(b, x, -12.21, 6.51 + Math.sin(x), 'plane');
  for (const x of [-433, -394]) bin(b, x, -12.78);
}

function avenue(at) {
  // Aprons meet the shop thresholds. Keep the residential side roads open.
  for (const [start, end, base, slope, side] of [
    [397, 411, 16.3, -0.022, -1],
    [419, 450, 15.84, -0.022, -1],
    [491, 539, 11.4, -0.024, -1],
    [546, 644, 10.06, -0.015, -1],
    [662, 822, 9.65, -0.022, -1],
    [412, 476, -36.95, 0.002, 1],
    [490, 615, -38.5, -0.029, 1],
    [629, 709, -45.5, -0.003, 1],
    [723, 820, -43.1, -0.024, 1],
  ]) {
    const atZ = (x, dist) => base + (x - start) * slope + side * dist;
    const dist = start === 397 || start === 419 ? 9.8 : 6.25;
    const b = at(start, base);
    const path = (n, width, h, key) => b.road([start, atZ(start, n)], [end, atZ(end, n)], width, h, key);
    path(dist * 0.5, dist, 0.131, 'sidewalk');
    path(2.84, 0.385, 0.146, 'tactile');
    path(dist - 1.6, 0.58, 0.151, 'sump');
    for (const s of [-1, 1]) path(dist - 1.6 + s * 0.342, 0.12, 0.17, 'granite');
    for (let x = start + 2; x < end; x += 9.3) {
      const z = atZ(x, dist - 1.6);
      for (let j = 0; j < 15; j++) b.box('metal', x - 0.665 + j * 0.096, 0.162, z, 0.066, 0.044, 0.714);
      for (const s of [-1, 1]) b.box('chrome', x, 0.17, z + s * 0.323, 1.42, 0.046, 0.057);
    }
    for (let i = 0, x = start + 4.4; x < end - 2; x += 11.65, i++) {
      const z = atZ(x, dist - 0.792);
      if (i % 4 === 3) bin(b, x, z);
      else planter(b, x, z, 6.6 + Math.sin(x) * 1.68, i % 4 === 2 ? 'cypress' : 'plane');
    }
    for (let x = start + 1; x < end; x += 3.14) bollard(b, x, atZ(x, dist - 0.116));
    const x = start + 1.127,
      z = atZ(x, dist - 3.092);
    b.box('chrome', x, 0.131, z, 1.255, 1.48, 0.621);
    b.box('iron', x, 0.18, z + 0.33, 0.037, 1.35, 0.053);
    for (let i = 0; i < 6; i++) b.box('metal', x, 0.364 + i * 0.06, z - 0.316, 0.957, 0.027, 0.038);
    b.box('metal', x, 1.61, z, 1.337, 0.085, 0.679);
  }
}

export function streetscape(at) {
  finishes();
  station(at);
  avenue(at);
  terminals(at);
  // Paired roadside direction boards on the main approaches.
  for (const [x, z, dir, a, d] of [
    [-101, 126.6, -1, 2, 3],
    [282, -29, 1, 0, 4],
    [-355, 27, -1, 0, 1],
    [376, 12, -1, 2, 3],
  ]) {
    const b = at(x, z);
    b.box('metal', x, 0.061, z, 0.231, 6.96, 0.231);
    b.box('chrome', x, 6.81, z + dir * 4.72, 0.259, 0.26, 9.68);
    for (let j = 0; j < 2; j++) {
      const p = z + dir * (2.61 + 4.6 * j);
      for (const s of [-1, 1]) b.box('iron', x, 5.26, p + s * 1.585, 0.115, 1.506, 0.124);
      sign(b, x + dir * 0.225, 6.696, p, j ? d : a, dir, 0.979);
    }
  }
}
