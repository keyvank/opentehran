import { graphic, lambert, mats } from './scenery.js';
import { height } from './terrain.js';
import { stops, atJunction } from './ashrafi-plan.js';

export function ashrafiMaterials() {
  mats.busLane = lambert(0xa6a6af, mats.roadway.map);
  mats.busTile = lambert(0xdd9c87, mats.pavers.map);
  mats.busRoof = lambert(0xaebfc0, mats.panel.map);
  mats.medianSoil = lambert(0x877557, mats.grass.map);
  mats.kerbPaint = lambert(0xffffff, graphic(256, 64, c => {
    c.fillStyle = '#edece5';
    c.fillRect(0, 0, 256, 64);
    c.fillStyle = '#138673';
    c.fillRect(0, 0, 128, 64);
    c.fillStyle = '#373a3455';
    for (let x = 0; x < 256; x += 64) c.fillRect(x, 0, 2, 64);
  }));
  mats.chevrons = lambert(0xffffff, graphic(96, 256, c => {
    c.fillStyle = '#fefcf3';
    c.fillRect(0, 0, 96, 256);
    c.strokeStyle = '#c81729';
    c.lineWidth = 37;
    for (let i = 0; i < 4; i++) {
      c.beginPath();
      c.moveTo(-2, i * 86 + 56);
      c.lineTo(98, i * 86 - 10);
      c.stroke();
    }
  }));
}

// Low rails on a yellow plinth and the green/white concrete kerbs are
// especially visible on the Hemmat loops. Leave the merge tapers clear.
export function ashrafiEdge(b, s, p, side, band, each, beam, clear) {
  const ramp = s.bid.hemmatRamp;
  const mid = -(s.a[1] + s.b[1]) / 2;
  if (s.open & (side < 0 ? 1 : 2)) return;
  const t = side * s.half;
  const divider = side < 0 && !ramp;
  const elevated = s.high > 1.55 || s.bid.bridge;
  const r = t - side * (divider ? 0.1 : 0.21);
  const edge = divider ? 'yellow' : 'kerbPaint';
  const h = elevated || ramp ? 0.32 : 0.19;
  const kerb = (u, a, v, c) =>
    b.quad(edge, p(0, u, a), p(s.l, u, a), p(s.l, v, c), p(0, v, c), s.l / 2.4, 1, s.start / 2.4);
  kerb(r, -0.02, r, h);
  kerb(r, h, t + side * 0.11, h);
  band('slab', t + side * 0.11, t + side * 0.11, h, -0.25);
  if (divider || elevated || ramp) {
    for (const y of [0.42, 0.68, 0.94]) {
      const metal = ramp ? 'aluminium' : 'metal';
      band(metal, t, t, y, y + 0.077);
      band(metal, t - 0.046, t + 0.046, y + 0.076, y + 0.076);
    }
    each(2.6, d => beam(b, ramp ? 'yellow' : 'metal', p, d, t, h, 0.092, 0.096, 1.08 - h));
    each(12, d => beam(b, 'roadStud', p, d, t - side * 0.063, 0.74, 0.07, 0.1, 0.15));
  } else {
    // Paved commercial frontage with an open gutter next to the kerb.
    band('slate', t + 0.11, t + 0.46, 0.06, 0.06);
    band('slab', t + 0.46, t + 0.46, 0.03, h);
    band('porcelain', t + 0.46, t + 2.82, h, h + 0.04);
    band('girder', t + 2.82, t + 2.82, -0.58, h + 0.04);
    each(9.6, d => {
      const [x, y, z] = p(d, t + 1.35);
      if (!clear(x, y + 7, z)) return;
      const n = Math.sin(s.start + d);
      const tall = n > -0.46;
      b.tree(x, z, tall ? 6.4 + n : 1.46, tall ? 'plane' : 'hedge', y + h - height(x, z));
      beam(b, 'earth', p, d, t + 1.35, h + 0.03, 1.04, 1.85, 0.05);
    });
  }
  if (ramp && side === 1 && s.high > 2.3) {
    each(5.5, d => {
      beam(b, 'steel', p, d, t, 0.31, 0.075, 0.075, 5.34);
      flag(b, (x, y) => p(d - x, t + 0.14 * Math.sin(x * 5), y + 5.53), 1.22, 1.89);
    });
  }
  if ((ramp && side < 0) || (divider && mid < 2560)) {
    each(43, d => {
      beam(b, 'metal', p, d, t, 0.24, 0.071, 0.081, 2.05);
      b.quad('chevrons', p(d - 0.06, t - 0.19, 1), p(d - 0.06, t + 0.19, 1),
        p(d - 0.06, t + 0.19, 2.23), p(d - 0.06, t - 0.19, 2.23));
    });
  }
}

export function flag(b, point, w, h) {
  for (const [j, key] of ['green', 'white', 'red'].entries()) {
    for (let i = 0; i < 6; i++) {
      const q = (x, y) => point(x * w / 6, -y * h / 3 - 0.02 * x);
      b.quad(key, q(i, j), q(i + 1, j), q(i + 1, j + 1), q(i, j + 1));
    }
  }
}

export function buildMedian(b, [a, e], signs) {
  const len = e.d - a.d;
  const mid = (a.d + e.d) * 0.5;
  const stop = stops.find(([d]) => Math.abs(d - mid) <= 22);
  const junction = atJunction(mid);
  const bridge = Math.max(a.lift, e.lift) > 1.55;
  const strip = (key, p, q, scale = 4) =>
    b.quad(key, p(a), p(e), q(e), q(a), len / scale, 1, a.d / scale);
  const outside = side => s => s.point(side * (s.half + 0.055));
  const edge = (side, y, r = 0) => s => s.point(side * (s.island + r), y);
  strip('busLane', outside(-1), outside(1));
  if (bridge) {
    const bottom = side => s => s.point(side * (s.half + 0.1), -0.54);
    strip('soffit', bottom(-1), bottom(1));
  }
  if (junction) return;
  const y = stop ? 0.36 : 0.2;
  strip(stop ? 'busTile' : 'medianSoil', edge(-1, y), edge(1, y), 2);
  for (const side of [-1, 1]) {
    strip('kerbPaint', edge(side, 0), edge(side, y), 2.4);
    strip(stop ? 'yellow' : 'slab', edge(side, y + 0.008), edge(side, y + 0.008, -0.105));
    const line = s => s.point(side * (s.half - 0.26), 0.015);
    strip('yellow', line, s => s.point(side * (s.half - 0.39), 0.015));
  }
  const place = (r, h, off = 0) => {
    const t = off / len, p = a.point(r, h), q = e.point(r, h);
    return p.map((n, i) => n + (q[i] - n) * t);
  };
  const box = (key, r, h, w, tall, depth, off = 0) => {
    const [x, base, z] = place(r, h, off);
    b.box(key, x, base, z, w, tall, depth);
  };
  if (stop) {
    // Shallow paired vaults on a central spine. The two boarding faces
    // are open, with the timetable and benches between the columns.
    const [d, fa, en] = stop;
    const roof = Math.abs(mid - d) < 18;
    if (roof) {
      for (const side of [-1, 1]) {
        const rib = (i, h = 0) => s => s.point(side * i * 0.29, 3.19 + 0.44 * Math.sin(i * 0.49) + h);
        for (let i = 0; i < 6; i++) strip('busRoof', rib(i), rib(i + 1), 1.6);
        strip('red', rib(6), rib(6, -0.18));
        strip('fluorescent', rib(5, -0.05), rib(5.5, -0.05));
      }
    }
    if (a.d % 5 === 0 && Math.abs(a.d - d) < 18) {
      box('metal', 0, y, 0.18, 2.88, 0.17);
      box('steel', 0, 3.08, 3.47, 0.15, 0.1);
      for (const side of [-1, 1]) {
        b.quad('steel', place(0, 2.38), place(side * 1.24, 3.18),
          place(side * 1.08, 3.18), place(0, 2.55));
      }
      box('metal', 0, y, 0.23, 0.39, 1.82);
      box('brick', 0, y + 0.39, 0.74, 0.09, 2.15);
      box('steel', 0, y + 0.47, 0.09, 0.33, 2.15);
    }
    for (const side of [-1, 1]) {
      if (a.d === d - 18 * side) {
        const pos = (r, h) => place(r * side, h);
        signs.stop([pos(-1.48, 2.51), pos(1.48, 2.51), pos(1.48, 3.18), pos(-1.48, 3.18)], fa, en);
      }
    }
    return;
  }
  if (bridge || a.island < 0.39) return;
  if (a.d % 35 === 0 && Math.abs(a.d - 5670) > 48) {
    box('teal', 0, y, 0.16, 10.37, 0.16);
    for (const side of [-1, 1]) {
      b.quad('teal', place(0, 10.38), place(1.8 * side, 11.18),
        place(1.8 * side, 11.29), place(0, 10.5));
      box('metal', side * 1.8, 11.19, 0.91, 0.14, 0.38);
      box('whiteLamp', side * 1.8, 11.14, 0.74, 0.055, 0.33);
    }
  } else if (a.d % 5 === 0 && a.lift < 0.1 && Math.abs(a.d - 5670) > 36) {
    const [x, base, z] = place(0, y);
    const tree = a.d % 20 === 0 && a.island > 0.75;
    b.tree(x, z, tree ? 5.1 + Math.cos(x) : 1.28, tree ? 'plane' : 'hedge', base - height(x, z));
  }
}
