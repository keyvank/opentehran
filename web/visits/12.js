// https://www.wikidata.org/wiki/Q5880431 — 19.5 × 24.5 m, 1894. Snap the pin
// (35.6765, 51.41467) to the centre and axes of its outline in scene.pack.
// https://commons.wikimedia.org/wiki/Category:Mostowfi_House_(Tehran) — photos 1072, 9501, 0927.
// https://www.hamshahrionline.ir/news/564964 — Sangelaj, Mostowfi and the garden.
// Heights, planting and the return elevations are estimates; the pool is shown filled.
const sides = [-1, 1];
const lip = x => 10.8 + 1.36 * Math.max(0, 1 - (x / 4.5) ** 2);
const columns = sides.flatMap(s => [1.84, 4.03, 6.32, 8.67, 9.34].map(x => s * x));

export const site = {
  name: 'Mostowfi ol-Mamalek House', fa: 'خانه مستوفی‌الممالک', kind: 'landmark',
  x: 1323, z: 2608, angle: 0.185, arrival: [0, 31, 0.155],
  caption: 'Sangelaj · The 1894 home of six-time prime minister Hasan Mostowfi',
  aliases: 'Manshureh Mostofi al-Mamalek Mostowfi House Mostofi ol Mamalek Hassan Mostowfi عمارت مستوفی الممالک سنگلج',
  lots: [[0, 9, 13, 24]],
  solids: [[0, -1.5, 9.77, 9.8], [0, -11.85, 4.9, 0.65], [10.26, -1.5, 0.51, 3.63],
    [0, 22, 2.24, 5.5], [-6.1, 21.4, 1.58, 0.19],
    ...columns.map(x => [x, lip(x) - 0.43, 0.22, 0.22]),
    ...sides.flatMap(s => [[12.65 * s, 24.8, 0.17, 9.4], [8.52 * s, 23.8, 4.07, 7.3]])],
};

export function draw(b, sign) {
  const { PI, cos, sin } = Math;
  const box = (...args) => b.box(...args);
  const rod = (k, a, c, r) => b.rod(k, a, c, r, r, 5);
  function rosette(pt, y, d, r) {
    const tip = (i, f) => pt(r * f * cos(i * PI / 4), y + r * f * sin(i * PI / 4), d);
    for (let i = 0; i < 8; i++) b.quad(i % 2 ? 'carved' : 'ivory',
      pt(0, y, d + 0.083), tip(i - 0.5, 0.47), tip(i, 1), tip(i + 0.5, 0.47));
  }
  box('stoneRose', 0, -2.4, -1.5, 19.5, 5.1, 19.4);
  box('steel', 0, 2.7, -1.5, 19.5, 6.6, 19.4);
  for (let i = 1; i < 10; i++) box('bronze', 0, i * 0.26, -1.5, 19.53, 0.018, 19.43);

  // Each opening has its own wall frame. The basement's ruby and amber panes
  // are set inside a second, three-colour fanlight.
  function bay(x, z, a, type) {
    const door = type === 'door', arch = type === 'round' || door;
    const p = (u, y, d) => [x + u * cos(a) + d * sin(a), y, z + d * cos(a) - u * sin(a)];
    function panel(k, u, y, w, h, d) {
      const l = u - w / 2, r = u + w / 2;
      b.quad(k, p(l, y, d), p(r, y, d), p(r, y + h, d), p(l, y + h, d));
    }
    function fan(k, y, inner, outer, d, start = 0, end = 12) {
      const pt = (i, r) => p(cos(i * PI / 12) * r, y + sin(i * PI / 12) * r, d);
      for (let i = start; i < end; i++)
        b.quad(k, pt(i, inner), pt(i, outer), pt(i + 1, outer), pt(i + 1, inner));
    }
    if (a === 0) {
      panel('umber', 0, 0.18, 1.08, 1.35, 0.04);
      fan('umber', 1.53, 0, 0.54, 0.04);
      fan('goldLight', 1.53, 0, 0.31, 0.065);
      for (let i = 0; i < 3; i++) fan(i === 1 ? 'jade' : 'red', 1.53, 0.36, 0.49, 0.07, i * 4, i * 4 + 4);
      for (const s of sides) {
        panel('enamelBlue', s * 0.42, 0.35, 0.13, 1.18, 0.06);
        panel('cherry', s * 0.17, 0.35, 0.28, 0.52, 0.06);
        panel('goldLight', s * 0.17, 0.91, 0.28, 0.62, 0.06);
      }
      panel('umber', 0, 1.51, 0.055, 0.36, 0.08);
    }
    const y = door ? 0.24 : 2.77, h = door ? 3.13 : 3.63, r = door ? 1.05 : 0.71;
    const top = y + h;
    panel('ivory', 0, y, 2 * r + 0.35, h, 0.045);
    panel('teal', 0, y, 2 * r, h, 0.065);
    for (const s of sides) {
      const u = s * r / 2;
      panel('bronze', u, y + 0.25, r - 0.15, h - 0.42, 0.08);
      panel(door ? 'teal' : 'glass', u, y + 0.31, r - 0.23, h - 0.54, 0.095);
      if (door) {
        panel('honey', u, 1.7, 0.66, 1.22, 0.104);
        panel('teal', u, 1.73, 0.6, 1.16, 0.116);
        const pane = (i, r, d) => {
          const t = i * PI / 10;
          return p(u + r * (0.24 + 0.055 * cos(4 * t)) * cos(t), 2.31 + r * 0.6 * sin(t), d);
        };
        for (let i = 0; i < 20; i++) {
          b.quad('slate', pane(i, 0, 0.13), pane(i, 1, 0.13), pane(i + 1, 1, 0.13), pane(i + 1, 0, 0.13));
          b.quad('honey', pane(i, 1, 0.13), pane(i, 1.09, 0.13), pane(i + 1, 1.09, 0.13), pane(i + 1, 1, 0.13));
        }
        b.ball('bronze', ...p(s * 0.15, 1.33, 0.14), 0.063, 0.083, 0.083, 6);
      }
      rod('carved', p(s * (r + 0.18), y, 0.09), p(s * (r + 0.18), top, 0.09), 0.067);
      if (!arch) rod('ivory', p(0, top + 0.66, 0.14), p(s * 1.06, top, 0.14), 0.085);
    }
    if (!door) panel('teal', 0, top - 0.59, 1.41, 0.105, 0.12);
    if (type === 'shutter') for (let i = 0; i < 21; i++) panel('teal', 0, y + 0.33 + i * 0.14, 1.25, 0.084, 0.13);
    if (arch) {
      fan('glass', top, 0, r, 0.065);
      fan('teal', top, r - 0.095, r, 0.09);
      fan('ivory', top, r, r + 0.24, 0.105);
      fan('bronze', top, r + 0.12, r + 0.15, 0.12);
      panel('teal', 0, top, 0.072, r, 0.13);
    } else panel('ivory', 0, top - 0.06, 2.02, 0.14, 0.155);
    const crown = top + (arch ? r + 0.2 : 0.34);
    rosette(p, crown, 0.19, door ? 0.44 : 0.23);
    for (const s of sides) rod('carved', p(0, crown, 0.15), p(s * 0.26, crown + 0.16, 0.14), 0.087);
    if (door) {
      fan('carved', 3.95, 2.13, 3.63, 0.55);
      for (const r of [2.13, 3.63]) {
        const edge = (i, d) => p(r * cos(i * PI / 12), 3.95 + r * sin(i * PI / 12), d);
        for (let i = 0; i < 12; i++)
          b.quad('ivory', edge(i, 0), edge(i, 0.55), edge(i + 1, 0.55), edge(i + 1, 0));
      }
      rosette(p, 6.72, 0.59, 0.52);
      for (const s of sides) box('ivory', 10.16, 3.88, z + s * 2.86, 0.82, 0.2, 1.58);
      for (const radius of [2.14, 2.24, 3.42, 3.58]) fan('ivory', 3.95, radius, radius + 0.08, 0.62);
      for (const s of sides) for (const u of [2.51, 3.21]) {
        box('carved', 10.16, 0, z + s * u, 0.8, 1, 0.72);
        b.lathe('ivory', 10.16, z + s * u, 1, [[0.35, 0], [0.29, 0.13], [0.26, 2.69], [0.36, 2.97]], 20, 1, 0.1);
      }
    }
  }
  for (const x of [-8.35, -5.75, -2.84, 0, 2.84, 5.75, 8.35])
    bay(x, 8.2, 0, Math.abs(x) < 4 ? 'round' : 'square');
  for (const x of [-7, -2.85, 0, 2.85, 7]) bay(x, -11.2, PI, x ? 'shutter' : 'round');
  for (const s of sides) for (const z of [-8, -1.5, 5])
    bay(s * 9.75, z, s * PI / 2, s === 1 && z === -1.5 ? 'door' : 'shutter');
  for (const x of [-4.35, -1.45, 1.45, 4.35])
    b.lathe('stoneRose', x, -11.81, 0, [[0.39, 0], [0.39, 2.76], [0.27, 3.4], [0.24, 8.6], [0.4, 9]], 10);
  box('carved', 0, 9, -11.66, 9.85, 0.81, 1.41);
  for (const s of sides) rod('ivory', [0, 10.86, -12.41], [s * 4.94, 9.81, -12.41], 0.14);

  // The garden balcony and the cornice above it share a bowed central bay.
  function ledge(k, y, h, d) {
    const w = 9.81 + d, xs = [-w, ...Array.from({ length: 11 }, (_, i) => (i - 5) * 0.9), w];
    for (let i = 1; i < xs.length; i++) {
      const l = xs[i - 1], r = xs[i], a = lip(l) + d, c = lip(r) + d;
      b.wall(k, [l, a], [r, c], y, h);
      for (const v of [y, y + h]) b.quad(k, [l, v, a], [r, v, c], [r, v, 8.18], [l, v, 8.18]);
    }
    for (const s of sides) b.wall(k, [s * w, 8.18], [s * w, lip(w) + d], y, h);
  }
  ledge('carved', 2.23, 0.43, 0);
  ledge('ivory', 2.66, 0.11, 0.09);
  ledge('ivory', 8.94, 0.2, 0.03);
  ledge('carved', 9.14, 0.93, 0.1);
  ledge('ivory', 10.07, 0.19, 0.24);
  ledge('carved', 10.26, 0.37, 0.35);
  ledge('brick', 10.63, 0.105, 0.53);
  for (const x of columns) {
    const z = lip(x) - 0.43;
    b.lathe('cast', x, z, 0, [[0.23, 0], [0.23, 0.28], [0.15, 0.39], [0.14, 1.99], [0.24, 2.24]], 9);
    box('carved', x, 2.77, z, 0.64, 0.72, 0.64);
    b.lathe('ivory', x, z, 3.49, [[0.36, 0], [0.36, 0.09], [0.28, 0.18], [0.233, 4.99],
      [0.29, 5.02], [0.28, 5.13], [0.4, 5.35]], 12);
    box('carved', x, 8.83, z, 0.77, 0.17, 0.77);
    for (const s of sides) b.disc('ivory', x + s * 0.235, z + 0.24, 8.61, 0.12, 0.12, 0.21, 7);
  }
  // Suspended plaster garlands, modillions and the fine cast-iron balustrade.
  for (let i = -24; i < 24; i++) {
    const x = i * 0.4, pt = (u, y, d) => [x + u, y, lip(x + u) + d];
    box('ivory', x, 9.92, lip(x) + 0.18, 0.16, 0.17, 0.21);
    if (i % 4 === 0) rosette(pt, 9.75, 0.19, i ? 0.16 : 0.34);
    const swag = j => 9.8 - 0.29 * Math.abs(sin(j * PI / 4));
    for (const [k, h, d] of [['ivory', 0.072, 0.15], ['bronze', 0.035, 0.135]]) {
      const y = swag(i) - h, v = swag(i + 1) - h;
      b.quad(k, pt(0, y, d), pt(0.4, v, d), pt(0.4, v + h, d), pt(0, y + h, d));
    }
    for (const y of [2.85, 3.49]) b.quad('iron', pt(0, y, -0.2), pt(0.4, y, -0.2),
      pt(0.4, y + 0.043, -0.2), pt(0, y + 0.043, -0.2));
    for (const s of sides) {
      const u = 0.2 + s * 0.16;
      for (const y of [2.88, 3.49]) b.quad('teal', pt(0.18, y, -0.2), pt(0.22, y, -0.2),
        pt(u + 0.02, 3.18, -0.2), pt(u - 0.02, 3.18, -0.2));
    }
  }

  // Low copper roof, glazed roof lantern and paired stacks over the side rooms.
  box('earth', 0, 9.23, -1.5, 20.48, 0.24, 20.26);
  b.floor('earth', 0, -1.5, 20.48, 20.26, 9.23);
  for (const s of sides) {
    b.quad('brick', [10.24 * s, 9.47, 8.63], [10.24 * s, 9.47, -11.63], [2 * s, 10.83, -3.2], [2 * s, 10.83, 0.2]);
    b.quad('brick', [-10.24, 9.47, -1.5 + 10.13 * s], [10.24, 9.47, -1.5 + 10.13 * s],
      [2, 10.83, -1.5 + 1.7 * s], [-2, 10.83, -1.5 + 1.7 * s]);
    for (const z of [-7.3, 4.3]) {
      box('stoneRose', 7.6 * s, 9.43, z, 0.78, 2.24, 0.78);
      for (const y of [10.96, 11.55]) box('earth', 7.6 * s, y, z, 0.99, 0.13, 0.99);
      box('brick', 7.6 * s, 11.67, z, 0.49, 0.3, 0.49);
    }
  }
  box('glass', 0, 10.77, -1.5, 3.5, 1.06, 3.3);
  box('brick', 0, 11.83, -1.5, 4.05, 0.21, 3.87);
  for (const s of sides) for (const x of [-1.72, -0.57, 0.57, 1.72]) box('earth', x, 10.8, -1.5 + 1.65 * s, 0.12, 1.04, 0.13);

  b.floor('pavers', 0, 21.3, 25.3, 25.8, 0.11, 3.8);
  b.floor('porcelain', 0, 12.29, 24, 8.35, 0.15, 3);
  b.floor('porcelain', 11.72, -0.65, 3.97, 17.62, 0.14, 2.7);
  box('carved', 0, -0.15, 22, 4.4, 0.43, 11);
  b.floor('poolTile', 0, 22, 3.94, 10.54, 0.30, 2.6);
  b.floor('clear', 0, 22, 3.92, 10.52, 0.315);
  for (const s of sides) {
    box('ivory', 2.08 * s, 0.27, 22, 0.24, 0.1, 11);
    box('ivory', 0, 0.27, 22 + 5.38 * s, 3.92, 0.1, 0.24);
    box('brick', 12.65 * s, -0.5, 24.8, 0.34, 3.14, 18.8);
    box('stoneRose', 12.65 * s, 2.64, 24.8, 0.43, 0.13, 18.9);
    box('carved', 8.52 * s, 0.04, 23.8, 8.12, 0.21, 14.6);
    b.floor('leaf', 8.52 * s, 23.8, 7.8, 14.28, 0.27);
    b.tree(9.1 * s, 18.8 + s, 11 + s, 'plane', 0.28);
    b.tree(10.85 * s, 24.6, 8.5, 'cypress', 0.28);
    for (const z of [18.1, 24.45, 27.1]) b.flowerBed(5.68 * s, z, 0.92, 1.05, 'rose');
    for (const z of [16.76, 27.24]) b.lathe('carved', 2.04 * s, z, 0.27,
      [[0.27, 0], [0.19, 0.18], [0.15, 0.56], [0.26, 0.7], [0.26, 0.8], [0, 0.83]], 8);
    for (const x of [3.38 * s, 7.25 * s]) {
      box('iron', x, 1.94, 9.46, 0.22, 0.3, 0.22);
      box('goldLight', x, 1.98, 9.46, 0.236, 0.21, 0.236);
      b.floor('lampPool', x, 10.1, 4.6, 4.6, 0.18);
    }
    box('bronze', -6.1 + s * 1.24, 0.07, 21.4, 0.085, 1.26, 0.085);
  }
  box('bronze', -6.1, 0.91, 21.4, 3.16, 0.92, 0.12);
  sign(-6.1, 1.37, 21.474, 3.08, 0.84, site.fa, site.name, '#103f43', '#ffedbe');
  sign(9.83, 1.73, 3.96, 2.86, 0.79, 'ثبت ملی ۱۵۰۵ • ۱۳۵۶', 'National Heritage 1505 · 1977', '#253549', '#ffedbe', PI / 2);
}
