// Geometry and collision consume this same survey. Keep global map coordinates
// out of it: every path, tree, post and obstacle is local to a garden.
const surveys = new WeakMap();
const sides = [-1, 1];
const { cos, sin } = Math;
const tau = Math.PI * 2;
// Outer stands [u,v,r] in clearings checked against the scene packets.
// Keep the winding park roads and access to neighbouring lots intact.
const stands = {
  lavizan: [[65, 85, 37], [55, -95, 37], [-25, -85, 37], [-85, 25, 37]],
  shian: [[95, 15, 36], [85, -65, 36], [55, 95, 36], [-25, 95, 36]],
  bam: [[5, 85, 33], [95, 5, 27]],
  hesar: [[45, 95, 37], [-35, 95, 37], [-55, -85, 37], [-85, 35, 37]],
  cycle: [[95, 55, 36], [95, -25, 36], [-15, -95, 36], [-85, -65, 36]],
  west: [[95, 25, 36], [95, -55, 36], [55, 95, 36], [25, -85, 36]],
  yas: [[95, 5, 37], [45, 95, 37], [-35, 95, 37], [-75, -45, 37]],
  yasSouth: [[75, -65, 37], [5, -95, 37], [35, 95, 28], [-55, -55, 28]],
  sohanak: [[-75, 75, 36], [95, 55, 26], [-75, 5, 25], [95, -45, 26]],
  tello: [[-75, -45, 36], [-75, 35, 31], [25, 75, 25], [95, -55, 22]],
  latian: [[95, 55, 36], [25, 95, 36], [-55, 95, 36]],
};
export function random(seed) {
  let state = seed | 0;
  return () => (state = (Math.imul(state, 1664525) + 1013904223) >>> 0) / 4294967296;
}

function onPath(x, z, [width, points]) {
  for (let j = 1; j < points.length; j++) {
    const [a, b] = points[j - 1], u = points[j][0] - a, v = points[j][1] - b;
    const t = Math.max(0, Math.min(1, ((x - a) * u + (z - b) * v) / (u * u + v * v || 1)));
    if ((x - a - t * u) ** 2 + (z - b - t * v) ** 2 < (width / 2 + 1.4) ** 2) return true;
  }
  return false;
}

export function layout(site) {
  if (surveys.has(site)) return surveys.get(site);
  const { id } = site;
  const rand = random(site.x * 31 + site.z);
  const solids = [], items = [], paths = [], clear = [];
  const put = (...item) => items.push(item);
  const box = (u, v, w, d) => solids.push([u, v, w, d, false]);
  const oval = (u, v, w, d = w) => solids.push([u, v, w, d, true]);
  const path = (w, ...points) => paths.push([w, points]);
  function loop(u, v, w, d, width = 2.4) {
    const p = [];
    for (let j = 0; j <= 32; j++)
      p.push([u + w * Math.cos(j * tau / 32), v + d * Math.sin(j * tau / 32)]);
    path(width, ...p);
  }
  function lamp(u, v, low = false) {
    oval(u, v, 0.13);
    put('lamp', u, v, low);
  }
  function bench(u, v, turn = 0) {
    const across = turn % 2;
    box(u, v, across ? 0.31 : 1.03, across ? 1.03 : 0.31);
    put('bench', u, v, turn);
  }
  function way(u, v, turn = 0) {
    box(u, v, turn % 2 ? 0.12 : 1.75, turn % 2 ? 1.75 : 0.12);
    put('way', u, v, turn);
  }
  function tree(u, v, size, type = 'pine') {
    oval(u, v, size * 0.021);
    put('tree', u, v, size, type);
  }
  function shelter(u, v, type = 'tile') {
    for (const i of sides) for (const j of sides) oval(u + i * 2.8, v + j * 2.3, 0.21);
    put('shelter', u, v, type);
    clear.push([u, v, 5, 4]);
  }
  function picnic(u, v) {
    box(u, v, 1.18, 0.96);
    put('picnic', u, v);
  }
  function gate(u, v, style) {
    for (const i of sides) box(u + i * 3.5, v, 0.59, 0.6);
    put('gate', u, v, style);
  }
  // Only free-growing woods are scattered. Formal gardens have hand-spaced
  // rows; preserve a view cone on the downhill side of each overlook.
  function grove(a, b, count, gap, view = false, dry = false) {
    let planted = 0;
    for (let j = 0; j < count * 6 && planted < count; j++) {
      const u = (2 * rand() - 1) * a, v = (2 * rand() - 1) * b;
      if ((u / a) ** 2 + (v / b) ** 2 > 1 || Math.hypot(u, v) < gap ||
          (view && v < 0 && Math.abs(u) < 4 - v * 0.62) ||
          Math.hypot(site.p[0] - site.x - u * site.c + v * site.s,
            site.p[1] - site.z - v * site.c - u * site.s) < 5 ||
          [...solids, ...clear].some(([x, z, w, d]) => Math.abs(x - u) < w + 2.9 && Math.abs(z - v) < d + 2.9) ||
          paths.some(p => onPath(u, v, p))) continue;
      const h = (dry ? 4.7 : 6.7) + rand() * 5.2;
      tree(u, v, h, planted < 13 ? 'pine' : rand() < 0.56 ? 'cypress' : 'plane');
      planted++;
    }
  }
  function outlook(width, type) {
    put('lookout', 0, 0, width, type);
    for (const i of sides) {
      box(i * (width + 1) / 2, -2.6, (width - 1) / 2, 0.1);
      oval(i * 2.4, -1.6, 0.24);
      bench(i * (width - 1), 2.8, 2);
      lamp(i * (width + 0.5), -1.8, true);
    }
  }
  function avenue(w, start, end, step, type) {
    for (let j = 0, v = start; v <= end; j++, v += step)
      for (const i of sides) tree(w * i, v, type === 'fruit' ? 3.8 : 7 + rand() * 3, type);
  }

  switch (id) {
    case 'lavizan':
      path(3.6, [29, 34], [14, 29], [-3, 19], [0, 2], [1, -8], [-11, -26], [-28, -35], [-48, -39]);
      loop(0, 0, 21, 17);
      gate(0, 4, 'pine');
      for (const i of sides) {
        shelter(i * 10, -5, 'tile');
        picnic(i * 10, -5);
        lamp(i * 6, 6);
        bench(i * 7, 11, i);
        put('hearth', i * 15, -3);
        box(i * 15, -3, 0.63, 0.38);
      }
      path(2.6, [-21, -1], [21, -1]);
      shelter(-27, -17, 'reed');
      grove(47, 39, 154, 14);
      break;
    case 'shian':
      loop(0, 1, 20, 15);
      path(3.7, [-45, -25], [-34, -9], [-19, -4], [-9, 6], [0, 4], [4, 17], [9, 38]);
      shelter(0, 0, 'tea');
      put('tea', 0, -0.5);
      box(0, -1, 2.47, 0.61);
      for (const i of sides) {
        picnic(i * 6, 2.5);
        lamp(i * 4.7, 6);
        shelter(i * 11, -5, 'reed');
        bench(i * 11, -6.6);
        put('hearth', i * 6, -2.5);
        box(i * 6, -2.5, 0.63, 0.38);
        tree(i * 8, 9, 9);
      }
      grove(46, 45, 154, 13);
      break;
    case 'bam':
    case 'sohanak':
    case 'latian': {
      const lake = id === 'latian', hill = id === 'sohanak';
      path(3.4, hill ? [-21, 15] : lake ? [43, 6] : [42, 13], [hill ? -11 : 11, 12], [0, 9], [0, -8]);
      path(2.6, [-28, 4], [-13, 1], [0, 1], [12, 0], [24, 4]);
      outlook(6, id);
      way(-5.3, 5.3);
      if (hill) {
        put('nest', 8, -5);
        oval(8, -5, 0.35);
        put('flight', 0, -8, 'eagle');
      } else {
        shelter(11, 6, lake ? 'reed' : 'pergola');
        bench(11, 7.6, 2);
        if (lake) put('flight', 0, -12, 'ibis');
      }
      if (lake) {
        // The reservoir skin is already in large-areas.json. Leave its
        // north bank and the view to the inlet clear.
        for (const i of sides) for (let j = 0; j < 17; j++)
          tree(i * (8 + 30 * rand()), 14 + j * 1.55, 6 + rand() * 5, j < 4 ? 'pine' : 'plane');
      } else grove(hill ? 23 : 39, hill ? 24 : 38, hill ? 43 : 105, 10, true);
      break;
    }
    case 'birds':
      path(3, [0, -30], [0, 19], [11, 25], [19, 25]);
      loop(0, 0, 15, 11);
      put('flamingos', 0, 0);
      for (const i of sides) {
        oval(i * 6.3, 0, 5.1, 5.9);
        box(i * 1.28, 0, 0.07, 6.2);
        bench(i * 8, 12, 2);
        lamp(i * 3.1, 8, true);
        tree(i * 13, -7, 8, 'plane');
      }
      way(-7.3, 7.4);
      put('flight', 0, -3, 'ibis');
      grove(31, 24, 64, 15);
      break;
    case 'abchar':
      path(2.5, [-22, 6], [-8, 12], [5, 12], [19, 7]);
      loop(0, 0, 10, 7);
      way(-6.6, 8);
      oval(0, 0, 6.8, 3.9);
      put('aviary', 0, 0);
      put('flight', 0, -1, 'ibis');
      for (const x of [-18, -9, 9, 18]) for (const z of [-17, 0, 17]) oval(x, z, 0.38);
      for (const i of sides) {
        lamp(i * 5, 9, true);
        bench(i * 7, 14, 2);
        tree(i * 12, -9, 10, 'plane');
        tree(i * 13, 1, 7);
        put('nest', i * 7, -4);
        oval(i * 7, -4, 0.33);
      }
      break;
    case 'dasht':
      path(2.4, [-17, -19], [-10, -10], [-9, 4], [0, 9], [12, 5]);
      put('parrots', 0, 0);
      shelter(0, -3, 'reed');
      box(0, -1, 2.34, 0.32);
      way(4.5, 5);
      bench(-6.6, 3.5, -1);
      avenue(8, -13, -3, 5, 'plane');
      lamp(-4, 6, true);
      break;
    case 'police':
      oval(0, 0, 14.2);
      put('jets', 0, 0, 13.9);
      loop(0, 0, 19, 19, 5);
      path(3.5, [-48, 0], [-18, 0]);
      path(3.5, [18, 0], [48, 0]);
      path(3.5, [0, -47], [0, -18]);
      path(3.5, [0, 18], [0, 33]);
      for (let j = 0; j < 12; j++) {
        const t = (j + 0.5) * tau / 12;
        const x = Math.cos(t), z = Math.sin(t);
        lamp(21.3 * x, 21.3 * z);
        tree(25 * x, 25 * z, 4.2, 'fruit');
        tree(29 * x, 29 * z, 9, 'cypress');
        put('flowers', 23 * x, 23 * z, 1.5);
      }
      for (const i of sides) {
        bench(i * 7, 21, 2);
        bench(i * 7, -21);
      }
      way(-6.8, 15);
      break;
    case 'hormoz':
      put('mansion', 0, 0);
      // Enter the central hall from either face. A person can circle the
      // fountain, walk the exhibition and exit the other side.
      for (const i of sides) {
        box(i * 12.5, 0, 5.5, 8);
        for (const j of sides) {
          box(i * 4.3, j * 5.4, 2.7, 0.19);
          for (const x of [3.2, 6.4]) oval(i * x, j * 7.4, 0.24);
        }
        lamp(i * 6.7, 12.4);
        bench(i * 8.6, 19, i);
        tree(i * 11, 12, 7.6, 'cypress');
        tree(i * 13, 18, 4.5, 'fruit');
      }
      oval(0, 0, 1.53);
      path(5, [0, -21], [0, -8]);
      path(5, [0, 8], [0, 40]);
      path(3, [-24, 16], [25, 16]);
      way(-5.5, 11);
      avenue(5.3, 21, 45, 6, 'fruit');
      break;
    case 'traffic':
      put('traffic', 0, 0);
      oval(0, 0, 2.5);
      way(-6, 8.6);
      for (const i of sides) {
        bench(i * 9.5, 10, 2);
        lamp(i * 14, -9);
        box(i * 4.5, i * 4.5, 0.1, 0.1);
      }
      avenue(17, -13, 14, 5.4, 'plane');
      path(2.6, [-10, 24], [0, 16], [0, 9]);
      break;
    case 'south':
      box(0, 0, 13.57, 22.8);
      put('willowPond', 0, 0);
      for (const i of sides) {
        shelter(i * 22, -9, 'pergola');
        bench(i * 21, -9, i);
        lamp(i * 18, 8);
        lamp(i * 18, -16);
        bench(i * 8, 25, 2);
        tree(i * 17.7, 18, 10, 'willow');
        tree(i * 17.7, -2, 8, 'willow');
        path(3.4, [i * 16, -32], [i * 16, 33]);
      }
      path(3.4, [-31, 26], [31, 26]);
      way(-6, 23.8);
      grove(44, 43, 75, 29);
      break;
    case 'derakhti':
      put('gym', 0, 0);
      path(2.4, [-19, 0], [28, 0]);
      for (const i of sides) {
        bench(i * 7, 3.7, 2);
        box(i * 4, -3.2, 1.72, 0.29);
        lamp(i * 11, -3);
        for (let j = -4; j <= 4; j++) tree(j * 4.6, i * 6, 6 + rand() * 4, 'plane');
      }
      way(3, 3.5, -1);
      break;
    case 'samar':
      put('arcade', 0, 0);
      for (const i of [-6, -2, 2, 6]) box(i, -5, 0.35, 0.51);
      box(0, 0, 1.3, 3.2);
      way(5.4, 5);
      loop(0, 0, 10, 10);
      path(3, [0, -42], [0, -8]);
      path(3, [0, 8], [0, 45]);
      for (const i of sides) {
        bench(i * 6, 1, i);
        lamp(i * 4, 10);
        for (let j = -3; j < 4; j++) put('flowers', i * 3.6, j * 1.3, 0.86);
      }
      grove(27, 45, 97, 12);
      break;
    case 'atlas':
      put('play', 0, 0);
      oval(-1, -0.5, 3.1);
      for (const i of sides) {
        box(i * 9, 2, 0.68, 1.3);
        bench(i * 11, -2, i);
        lamp(i * 6, 7);
        for (let j = -3; j < 4; j++) tree(j * 5, i * 12, 7, 'plane');
      }
      way(-5.2, 4);
      loop(0, 0, 14, 9);
      break;
    case 'water':
      put('splash', 0, 0);
      path(4.5, [0, -20], [0, 17]);
      for (const i of sides) {
        for (const z of [-6, -2, 2, 6]) oval(i * 2.1, z, 0.11);
        bench(i * 6.7, 0, i);
        lamp(i * 8, 6);
      }
      way(-5.8, 6);
      grove(24, 20, 49, 9);
      break;
    case 'eshragh':
      put('stage', 0, 0);
      for (const i of sides) {
        for (let j = 0; j < 4; j++) box(i * 4.5, 6 + j * 2.4, 2.96, 0.26);
        box(i * 6.4, -2.7, 0.32, 3.1);
        lamp(i * 8.6, 5);
        shelter(i * 15, 0, 'pergola');
        bench(i * 15, -1.9);
      }
      box(0, -5.8, 6.72, 0.18);
      path(4.3, [0, 80], [0, 1]);
      path(3.2, [-72, 3], [75, 3]);
      loop(0, 0, 25, 21);
      way(5.6, 16);
      avenue(5, 25, 75, 7.6, 'cypress');
      grove(80, 77, 177, 19);
      break;
    case 'piroozi':
      oval(0, 0, 8.9, 12.2);
      put('wings', 0, 0);
      for (const i of sides) {
        bench(i * 14, -5, i);
        lamp(i * 11, 11);
        lamp(i * 11, -11);
        tree(i * 14, 13, 8, 'willow');
      }
      loop(0, 0, 11.6, 15.5, 3);
      way(11.9, -14.2, 2);
      grove(30, 30, 71, 18);
      break;
    case 'moallem':
      put('book', 0, 0);
      oval(0, 0, 2.1);
      way(-4.3, 4);
      path(2.6, [0, 13], [0, 4], [-9, -1], [-7, -17]);
      for (const i of sides) {
        bench(i * 6, -1, i);
        lamp(i * 4, -4);
        tree(i * 7.5, 6, 7, 'plane');
        tree(i * 5, -8, 6, 'cypress');
        put('flowers', i * 2.5, 1, 0.9);
      }
      break;
    case 'hesar':
      path(4, [0, -30], [0, 27], [20, 40], [16, 73], [32, 99]);
      loop(0, 26, 23, 23);
      gate(0, 0, 'ram');
      for (const i of sides) {
        put('ram', i * 7, -1, i);
        oval(i * 7, -1, 1.26);
        lamp(i * 5, 5);
        bench(i * 6, 11, i);
        tree(i * 9, 4, 9);
        tree(i * 11, 12, 10);
        shelter(i * 14, 23, 'reed');
      }
      grove(75, 28, 128, 15, false, true);
      break;
    case 'cycle':
      put('bikes', 0, 0);
      shelter(0, -1, 'pergola');
      box(0, 0, 2.1, 1.1);
      way(-9.8, 3.8);
      bench(6, 4, 1);
      lamp(4, -2);
      path(3.2, [-7, 10], [4, 8], [12, -1], [14, -17], [6, -25],
        [-12, -26], [-26, -19], [-23, -15], [-10, -13], [-5, -4], [-7, 10]);
      avenue(9, -12, -6, 6, 'pine');
      clear.push([-34, -7, 18, 21]);
      grove(29, 27, 48, 11, false, true);
      break;
    case 'west':
      path(2.4, [-41, -52], [-23, -31], [-5, -20], [1, 0], [2, 15], [21, 42], [14, 69]);
      shelter(0, -1, 'tile');
      way(-6.4, 2.2);
      loop(3, -6, 18, 13);
      for (const i of sides) {
        picnic(i * 7, -2);
        put('hearth', i * 5, -6);
        box(i * 5, -6, 0.63, 0.38);
        lamp(i * 4, 4);
      }
      clear.push([0, 34, 29, 16]);
      grove(43, 37, 143, 10);
      break;
    case 'summit':
      path(1.7, [-6, -5], [-2.7, -3.2], [-3, 1], [0, 4], [0, 11], [14, 32], [19, 43], [18, 74]);
      put('cairn', 0, 0);
      oval(0, 0, 1.34);
      put('flight', 0, -11, 'eagle');
      for (const i of sides) {
        put('ram', i * 6, -2, i);
        oval(i * 6, -2, 1.26);
        for (let j = 0; j < 10; j++) {
          const x = (7 + rand() * 26) * i, z = rand() * 60 - 29;
          if (paths.some(p => onPath(x, z, p))) continue;
          const r = 0.75 + rand() * 1.5;
          put('rock', x, z, r);
          oval(x, z, r * 0.92, r * 0.63);
        }
      }
      break;
    case 'yas':
      path(2.7, [31, -15], [19, -12], [6, -7], [3, 3], [-4, 14], [-19, 27], [-31, 26]);
      loop(0, 0, 17, 15);
      put('bloom', 0, 0);
      oval(0, 0, 1.85);
      way(-5.4, 4);
      for (const i of sides) {
        bench(i * 8, 1.5, i);
        lamp(i * 6, 8, true);
        for (let j = 0; j < 7; j++) put('flowers', i * (3 + 0.45 * j), -7 + 1.6 * j, 1.2);
      }
      grove(28, 31, 82, 11, true);
      break;
    case 'yasSouth':
      path(3, [2, 36], [3, 15], [0, 3], [-3, -16], [11, -28]);
      path(2.4, [-23, 4], [21, 4]);
      loop(0, 1, 17, 13);
      way(-1.9, 5);
      for (const i of sides) {
        shelter(i * 6, -2, i < 0 ? 'reed' : 'tile');
        picnic(i * 6, -2);
        lamp(i * 9, 5);
        bench(i * 6, 9, 2);
      }
      grove(31, 34, 86, 11);
      break;
    case 'tello':
      path(2.3, [61, -3], [41, 5], [26, 13], [4, 18], [-5, 7], [0, -2], [-3, -21], [-32, -40]);
      loop(0, 0, 23, 14);
      way(-7.2, 5.2);
      for (const i of sides) {
        put('tent', i * 5, 0, i);
        oval(i * 5, 0, 2.3, 2.1);
        tree(i * 9, -4, 9);
        picnic(i * 9, 5);
        lamp(i * 3, 8, true);
      }
      shelter(0, -8, 'reed');
      grove(48, 39, 141, 13, true, true);
      break;
  }
  for (const [a, b, r] of stands[id] || []) {
    const count = Math.floor(r * r / 22);
    for (let j = 0; j < count; j++) {
      const t = 2.4 * j + a, d = r * Math.sqrt((j + rand()) / count);
      const u = a + cos(t) * d, v = b + sin(t) * d;
      if (paths.some(p => onPath(u, v, p))) continue;
      const size = 6 + rand() * 7;
      oval(u, v, size * 0.02);
      put('tree', u, v, size, rand() < 0.58 ? 'cypress' : 'plane', true);
    }
  }
  // Player collision checks touch only the local 16 m cell, with allowance
  // for the larger vehicle footprint at cell edges.
  const bins = new Map();
  for (const solid of solids) {
    const [u, v, w, d] = solid;
    for (let i = Math.floor((u - w - 1) / 16); i <= (u + w + 1) / 16; i++)
      for (let j = Math.floor((v - d - 1) / 16); j <= (v + d + 1) / 16; j++) {
        const key = i * 32 + j;
        if (!bins.has(key)) bins.set(key, []);
        bins.get(key).push(solid);
      }
  }
  const result = { items, paths, solids, bins };
  surveys.set(site, result);
  return result;
}
