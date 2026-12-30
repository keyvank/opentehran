// Argo is in the cultural tour. Its sister space: No. 17 Ghazali, corner of Kandovan.
// https://pejman.foundation/kandovan/personoid-fa/ — corner at (1436,51) in scene.pack.
// https://pejman.foundation/kandovan/about/ — vault, lamps, inlaid floor and side openings.
// https://en.wikipedia.org/wiki/Argo_Factory — five floating roofs. The maquette and
// prints are an imagined show; NE parcel, apartment exterior and room sizes inferred.
const walls = [
  [-6, 0, 2.4, 11], [8.1, 0, .3, 11], [5.7, -7.5, 2.1, 3.5], [0, -11.5, 8.4, .5],
  [-5.1, 11.5, 3.3, .5], [5.1, 11.5, 3.3, .5], [-2.6, -4.3, 1, .3], [2.6, -4.3, 1, .3],
  [3.9, -3.55, .3, .45], [3.9, 1, .3, .9], [3.9, 6, .3, .9], [3.9, 10.55, .3, .45],
];
export const site = {
  name: 'Kandovan Projects', fa: 'پروژه‌های کندوان', kind: 'museum',
  x: 1451.5, z: 30.5, angle: .139, arrival: [1.32, 6.35, .045],
  caption: 'Pejman Foundation · Circle a model of Argo Factory beneath the brick vaults.',
  aliases: 'Kandovan Building Pejman Foundation Ghazali Gazali ساختمان کندوان بنیاد پژمان',
  lots: [[0, 0, 9, 12]],
  solids: [...walls, [0, 0, 1.7, 1.25], [-2.65, 13, .43, .43], [2.65, 13, .43, .43]],
};

const both = [-1, 1];
const { sin, cos, PI } = Math;

// The roof study sits on a light table, with a lowered court between the two rows.
function maquette(b, sign) {
  b.box('iron', 0, .16, 0, 3.12, .17, 2.26);
  b.box('ivory', 0, .33, 0, 3.4, .61, 2.5);
  b.box('goldLight', 0, .94, 0, 3.36, .033, 2.46);
  b.box('slate', 0, .973, 0, 3.4, .07, 2.5);
  sign(0, .64, 1.264, 2.24, .45, 'ماکت کارخانه آرگو', 'Argo Factory', '#1d252a', '#fff4da');
  for (const x of [-1.12, .72]) b.rod('iron', [x, 3.3, -1], [x, 3.76, -1], .016);
  b.box('iron', -.2, 2.84, -1, 2.4, .52, .06);
  sign(-.2, 3.1, -.958, 2.36, .49, 'بنیاد پژمان · کندوان', 'Pejman Foundation · Kandovan', '#18191d', '#faf7ef');
  for (const [x, z, w, d, y] of [[-.95, .63, .92, .91, 1.83], [.01, .63, .99, .91, 1.83],
    [1, .49, .98, 1.19, 1.66], [-.73, -.64, 1.34, .94, 1.92], [.43, -.71, .97, .8, 1.86]]) {
    b.box('brick', x, 1.04, z, w - .01, y - 1.04, d);
    b.box('earth', x, y - .055, z, w, .055, d + .02);
    b.box('goldLight', x, y, z, w - .09, .086, d - .09);
    const eave = y + .086, a = w * .49, depth = d / 2 + .03;
    b.floor('ivory', x, z, a * 2, depth * 2, eave);
    b.box('carved', x, eave, z, a * 2, .105, depth * 2);
    for (const s of both) {
      const p = (u, v) => [x + a * u, eave + .105 + (1 - Math.abs(u)) * a * .59, z + depth * v];
      b.quad('ivory', p(0, -1), p(s, -1), p(s, 1), p(0, 1));
      b.quad('carved', p(-1, s), p(1, s), p(.001, s), p(-.001, s));
      for (let i = -1; i <= 1; i++) {
        const u = x + w * i * .29, v = z + s * (d / 2 + .008);
        b.box('umber', u, 1.13, v, w * .185, .36, .02);
        b.box(i ? 'glass' : 'light', u, 1.15, v + s * .012, w * .135, .31, .01);
        const head = (t, h) => [u + w * t, h, v + s * .011];
        b.quad('umber', head(-.092, 1.49), head(.092, 1.49), head(.047, 1.535), head(-.047, 1.535));
        b.wall('iron', [u - w * .07, v + s * .02], [u + w * .07, v + s * .02], 1.34, .018);
      }
    }
  }
  b.lathe('brick', 1.19, -.58, 1.04, [[.18, 0], [.11, 1.84], [.14, 1.89], [.14, 2], [.085, 2]], 14);
  b.disc('umber', 1.19, -.58, 3, .09, .09, .03, 14);
  for (let i = 0; i < 6; i++) {
    const r = .181 - .011 * i;
    b.disc('iron', 1.19, -.58, 1.24 + i * .3, r, r, .024, 14);
  }
}

// Shallow brick arch to the rear room, repeated in white along the side gallery.
function arch(b, z, side) {
  const p = (t, h, v) => side ? [3.9 + v, h, z + t * 1.6] : [1.6 * t, h, z + v];
  const y = t => 2.57 + (side ? .18 : .46) * (1 - t * t);
  for (let i = 0; i < 16; i++) {
    const a = i / 8 - 1, c = a + .125;
    b.quad(side ? 'white' : 'earth', p(a, y(a), -.3), p(a, y(a), .3), p(c, y(c), .3), p(c, y(c), -.3));
    for (const s of both) {
      const v = s * .3, u = s * .32;
      b.quad(side ? 'white' : 'brick', p(a, y(a), v), p(c, y(c), v), p(c, 4, v), p(a, 4, v));
      if (!side) b.quad(i % 3 ? 'stoneRose' : 'bronze', p(a, y(a), u), p(c, y(c), u),
        p(c * 1.14, y(c) + .23, u), p(a * 1.14, y(a) + .23, u));
    }
  }
}

function vault(b) {
  const p = (x, z, recess = 0) => [x, 3.82 - .05 * x * x + recess, z];
  for (let i = 0; i < 30; i++) {
    const x = i * .24 - 3.6;
    b.quad('patina', p(x, -4, .015), p(x + .24, -4, .015), p(x + .24, 11, .015), p(x, 11, .015));
    for (let j = -(i % 2); j < 50; j++) {
      const start = -4 + .3 * j + .15 * (i % 2), z = Math.max(start, -4), end = Math.min(start + .285, 11);
      const tone = sin(i * 123 + j * 73 + i * j);
      const key = tone > .96 ? 'stoneRose' : tone > .04 ? 'bronze' : 'brick';
      b.quad(key, p(x, z), p(x + .229, z), p(x + .229, end), p(x, end));
    }
  }
  for (let z = -4; z <= 11; z += 3) {
    for (let i = -7; i < 7; i++)
      b.rod('iron', p(i * .515, z, -.03), p((i + 1) * .515, z, -.03), .067, .067, 4);
    for (const x of [0, 1.96]) {
      const y = p(x, z)[1] - .23;
      b.lathe('fluorescent', x, z, y, [[.018, 0], [.15, .035], [.15, .14]], 10);
      b.disc('metal', x, z, y + .14, .18, .18, .055, 10);
      for (const s of both) b.rod('steel', [x + s * .06, y, z - .15], [x + s * .06, y, z + .15], .013);
    }
    b.floor('lampPool', .7, z, 6, 5, .198);
  }
}

// Lenticular colour studies: the thin fins hide different parts of each sun as one walks by.
function print(b, x, z, s, n) {
  const ink = ['plum', 'cobalt', 'cherry'][n], paper = ['ivory', 'jade', 'stoneRose'][n];
  const q = (u, y, d) => [x + s * d, y, z - s * u];
  b.box('iron', x, .79, z, .074, 1.97, 2.22);
  b.box(paper, x + s * .045, .84, z, .028, 1.87, 2.12);
  const r = (t, a) => q(.14 + a * cos(t), 1.8 + a * sin(t), .066);
  for (let i = 0; i < 28; i++) {
    const a = i * PI / 14, c = a + PI / 14;
    b.quad(ink, r(a, .12), r(a, .815), r(c, .815), r(c, .12));
  }
  for (let i = -8; i <= 8; i++) {
    const u = i * .117, y = 1.85 + .48 * sin(i * .56 + n);
    b.quad(i % 2 ? 'honey' : 'red', q(u, .895, .06), q(u + .036, .895, .157),
      q(u + .036, y, .157), q(u, y, .06));
  }
  b.box('metal', x, .6, z - s * .93, .05, .09, .27);
}

function facade(b, sign) {
  b.box('stoneRose', 0, 4, 0, 16.8, 6.85, 24);
  for (const y of [4, 7.24, 10.58]) b.box('carved', 0, y, 0, 17.12, .16, 24.36);
  b.box('patina', 0, 10.85, 0, 17.25, .085, 24.42);
  for (const s of both) {
    b.box('brick', 5.1 * s, -.4, 12.04, 6.6, 4.4, .08);
    b.box('stoneRose', 8.43 * s, -.4, 0, .06, 4.4, 24);
    b.box('cast', 5.1 * s, -.32, 12.1, 6.6, 1, .15);
    b.box('iron', 1.8 * s, .16, 11.55, .13, 2.92, 1.22);
    b.box('bronze', 1.69 * s, .94, 11.75, .1, 1.02, .08);
    b.lathe('teal', s * 2.65, 13, .16, [[.23, 0], [.38, .52], [.42, .62], [.35, .63]], 12);
    b.disc('patina', s * 2.65, 13, .71, .36, .36, .05, 12);
    for (let i = 0; i < 17; i++) {
      const a = i * 2.4, h = .46 + .25 * cos(i * 3);
      const leaf = (r, y, t) => [s * 2.65 + r * cos(a + t), .74 + y, 13 + r * sin(a + t)];
      b.quad('leaf', leaf(.08, 0, 0), leaf(.26, .4, -.35), leaf(.56, h, 0), leaf(.26, .4, .35));
    }
  }
  b.box('iron', 0, 3.01, 11.77, 4.51, .99, 1.6);
  b.floor('light', 0, 11.85, 3.47, 1.19, 3);
  sign(0, 3.51, 12.59, 4.42, .91, site.fa, site.name, '#161b21', '#fcf2d9');
  b.floor('pavers', 0, 15, 17, 6, .16, 3);
  b.floor('lampPool', 0, 13.6, 7, 6, .2);
  for (const y of [.94, 4.76, 8]) for (const side of [false, true]) {
    for (const x of side ? [-9, -5.4, -1.8, 1.8, 5.4, 9] : [-6.4, -3.38, 0, 3.38, 6.4]) {
      if (y < 1 && x === 0) continue;
      const bay = (key, u, v, r, w, h, d) => side ?
        b.box(key, -8.4 - r, y + v, x + u, d, h, w) : b.box(key, x + u, y + v, 12 + r, w, h, d);
      const bar = (key, u, v, r, w, h) => {
        const p = i => side ? [-8.4 - r, x + u + i] : [x + u + i, 12 + r];
        b.wall(key, p(-w / 2), p(w / 2), y + v, h);
      };
      bay('earth', 0, 0, .087, 2.18, 2.12, .09);
      bar((x > 4 && y < 5) || (x === 0 && y > 5) ? 'light' : 'glass', 0, .1, .155, 1.95, 1.92);
      for (const i of [-1, 0, 1]) bar('ivory', i, .06, .175, .058, 2);
      for (const h of [.07, 1.45, 2]) bar('ivory', 0, h, .18, 2, .061);
      bay('carved', 0, -.1, .21, 2.38, .13, .46);
      if (!side && y > 1) {
        for (let i = -6; i <= 6; i++) bar('iron', i * .18, .03, .39, .027, .64);
        bay('iron', 0, .67, .39, 2.23, .052, .07);
      }
    }
  }
}

export function draw(b, sign) {
  for (const [x, z, w, d] of walls) b.box('white', x, -.45, z, 2 * w, 4.45, 2 * d);
  b.floor('ivory', 0, 0, 16.8, 24, 4);
  b.floor('porcelain', 0, .5, 16.8, 23, .171, 2);
  for (const s of both) {
    b.floor('metal', s * 3, 3.5, .21, 13.5, .184);
    b.floor('metal', 0, 3.5 + 6.85 * s, 6.2, .21, .184);
    b.box('light', s * 2.18, 2.62, -10.97, 1.35, .83, .09);
    b.box('steel', s * 2.18, 2.62, -10.91, .044, .83, .05);
    b.box('brick', s * 2.6, 2.17, -3.992, 2, 1.83, .016);
  }
  arch(b, -4.3, false);
  for (let i = 0; i < 3; i++) {
    const z = i * 5 - 1.5;
    arch(b, z, true);
    print(b, -3.55, z, 1, i);
    print(b, 7.75, z, -1, 2 - i);
    b.box('metal', 6, 3.95, z, .18, .05, 2.25);
    b.floor('fluorescent', 6, z, .15, 2.2, 3.94);
    b.floor('lampPool', 6, z, 4.3, 5, .19);
    for (let j = 0; j < 8; j++)
      b.ring(['red', 'honey', 'cobalt'][i], (i - 1) * 1.85, -8, 2.34 + j * .18, .83 - j * .067, .67, .053, 24);
    for (const s of both) {
      const x = (i - 1) * 1.85, v = -8 + .65 * s;
      b.rod('iron', [x, 2.33, v], [x, 4, v], .011);
    }
  }
  vault(b);
  maquette(b, sign);
  facade(b, sign);
}
