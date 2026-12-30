// Boostan Mall, Punak — Balad poi_photo-990932, uppermost gallery signage row.
export const section = {
  title: 'Uppermost gallery sign row above the pebbled concrete parapet',
  fa: 'ردیف تابلوهای نورانی بالاترین گالری بوستان روی جان‌پناه بتنی',
  photos: ['https://cdn.balad.ir/crowd-images/all/original/a8a329eeb7aa497db0dda14500569393-ei_1654353702803.jpg'],
  observed: 'Five backlit shop boxes — four yellow, one red with a white winged emblem — stand in a row on the cream pebble-aggregate parapet. Dark teal glazing with slim mullions rises behind, with white AC condensers, tan slat blinds, pipes, black signs and two small gold rosettes. White globe pendants hang in the atrium before galvanised railings.',
  estimated: 'The upper gallery is reconstructed at one level with a compressed void. Source resolution leaves the sign wording illegible, so lettering is modelled as abstract raised strokes rather than invented tenant names; glazing depth, shop interiors behind the glass, panel joints, AC positions and pendant depths are approximated from the single crop. Camera stands on the opposite gallery.',
  camera: [0.12, 1.65, 5.35], target: [0, 1.56, -0.12]
};

export function draw(b, sign) {
  let seed = 177;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const steel = 'metal:#b9bfbd', chrome = 'metal:#d7dcd9', dark = 'metal:#2d3637';
  const stone = 'stone:#d8cfbf', cream = 'concrete:#cdc1ab', ink = '#594613';

  // Foreground gallery slab, polished tile grid and recessed warm downlights.
  b.box('concrete:#9d9383', 0, -.26, 4.7, 13.2, .25, 5.48);
  for (let i = 0; i < 12; i++) for (let j = 0; j < 8; j++) {
    const k = ['stone:#ddd4c4', 'stone:#d5ccbc', 'stone:#e1d9ca'][(i * 5 + j * 3) % 3];
    b.floor(k, (i - 5.5) * 1.03, 2.12 + j * .665 + .331, 1.026, .662, 0);
  }
  b.floor('stone:#5f5a52', 0, 2.15, 12.36, .10, .002);
  b.box('plaster:#e3d7c3', 0, 4.45, 3.3, 12.8, .20, 8.2);
  for (const x of [-4.6, -2.3, 0, 2.3, 4.6]) for (const z of [3.72, 5.18]) {
    b.disc('metal:#8e8577', x, z, 4.425, .145, .145, .025, 12);
    b.disc('glow:#fff2cf', x, z, 4.414, .105, .105, .012, 12);
  }

  // Void floor, lower warm shop line and the pebbled concrete parapet of the far gallery.
  b.box('stone:#373432', 0, -3.9, 1.2, 12.8, .20, 2.6);
  b.box('plaster:#242a2b', 0, -3.05, -.56, 12.6, 2.40, .18);
  b.box('glow:#ffe8b2', 0, -.75, -.42, 12.45, .09, .12);
  b.box('concrete:#7e7567', 0, -.64, -.20, 12.66, .30, .52);
  b.box(cream, 0, -.34, -.20, 12.60, 1.20, .56);
  b.box('concrete:#d4c9b5', 0, .86, -.17, 12.66, .14, .64);
  b.box('stone:#bdb19c', 0, .995, -.17, 12.68, .022, .66);
  // Thin recessed panel joints, horizontal reveal and exposed aggregate flecks.
  for (let i = -5; i <= 5; i++) b.box('#aa9e89', i * 1.14, -.32, .061, .018, 1.16, .008);
  b.box('#b7ab95', 0, .34, .062, 12.56, .024, .008);
  for (let i = 0; i < 165; i++) {
    const x = (rand() - .5) * 12.3, y = -.24 + rand() * 1.04, w = .025 + rand() * .055;
    b.quad(['#ded4c1', '#b9ad97', '#c8bda8', '#d1c6b2'][i % 4],
      [x - w, y, .064], [x + w, y + .006 * (i % 3 - 1), .064],
      [x + w * .7, y + w, .064], [x - w * .8, y + w * .7, .064]);
  }

  // Dark glazing wall, backing and structural grid behind the sign boxes.
  b.box('plaster:#1b2122', 0, 0, -1.02, 12.5, 4.45, .12);
  b.box('glass:#2c3e40', 0, 1.0, -.645, 12.45, 3.42, .02);
  for (let i = -6; i <= 6; i++) b.box(dark, i * .96, 1.0, -.61, .062, 3.42, .075);
  for (const y of [1.04, 2.08, 3.02, 3.86, 4.39]) b.box(dark, 0, y, -.61, 12.45, .062, .075);
  b.box('metal:#294448', -3.10, 1.0, -.55, .16, 3.42, .18);
  b.box('metal:#294448', 3.42, 1.0, -.55, .13, 3.42, .16);
  for (const x of [2.34, 2.45, 2.58, -2.74, -5.63]) b.rod(dark, [x, 1.0, -.52], [x, 4.42, -.52], .024, .024, 5);

  // Slatted blinds and louvers seen dimly through the teal glass.
  for (let i = 0; i < 17; i++) {
    const y = 2.42 + i * .073;
    b.box(i % 3 ? 'wood:#b6a37b' : 'wood:#a48f67', 3.42, y, -.84, 1.62, .028, .055);
    b.box(i % 4 ? 'wood:#aa966f' : 'wood:#97815c', -4.45, y + .28, -.84, 1.44, .026, .05);
  }
  for (const x of [2.92, 3.92, -4.82, -4.08]) b.rod('metal:#4c4a44', [x, 2.35, -.80], [x, 3.72, -.80], .012, .012, 4);
  // Black box signs and air-conditioner units inside the glass.
  b.box('#15191b', 3.58, 1.55, -.80, 1.02, .46, .05);
  for (let i = 0; i < 5; i++) {
    const x = 3.22 + i * .18, h = .16 + (i % 2) * .08;
    b.rod('metal:#d8d5c8', [x, 1.65, -.772], [x + .05, 1.65 + h, -.772], .015, .015, 4);
    if (i % 2 === 0) b.rod('metal:#d8d5c8', [x - .02, 1.67, -.772], [x + .09, 1.67, -.772], .012, .012, 4);
  }
  b.box('#15191b', -4.72, 1.60, -.80, .82, .40, .05);
  for (let i = 0; i < 4; i++) {
    const x = -5.00 + i * .17;
    b.rod('metal:#d8d5c8', [x, 1.71, -.772], [x + .07, 1.86, -.772], .014, .014, 4);
  }
  function ac(x, y, w, h, d, z) {
    const f = z + d / 2;
    b.box('metal:#c6c6bd', x, y, z, w, h, d);
    b.box('metal:#a3a69f', x, y + h * .06, f + .006, w * .86, h * .74, .012);
    b.ball('metal:#303838', x - w * .08, y + h * .5, f + .016, h * .34, h * .34, .034, 12);
    for (const v of [-.16, 0, .16]) b.box('metal:#b0b3ad', x - w * .08, y + h * (.5 + v), f + .038, h * .66, .017, .014);
    b.ball('metal:#777e7a', x - w * .08, y + h * .5, f + .055, .034, .034, .018, 7);
    for (let i = 0; i < 4; i++) b.box('metal:#949891', x - w * .34, y + .06 + i * .07, f + .014, w * .17, .022, .01);
  }
  ac(-4.95, 2.04, .52, .43, .18, -.79);
  ac(3.00, 1.03, .65, .58, .31, -.23);
  ac(4.83, 1.03, .52, .47, .27, -.21);

  // Two gold rosette emblems low on the right glazing.
  for (const x of [4.32, 4.66]) {
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4;
      b.ball('glow:#d4a546', x + Math.cos(a) * .082, 1.34 + Math.sin(a) * .082, -.535, .039, .039, .020, 7);
    }
    b.ball('#8b5d22', x, 1.34, -.515, .048, .048, .026, 7);
    b.rod('metal:#4a493f', [x, 1.25, -.53], [x, 1.04, -.53], .015, .015, 4);
  }

  // Parapet-mounted backlit sign boxes: four yellow, one red with white winged mark.
  const boxes = [
    {x: -1.86, w: .78, h: .59, k: 'glow:#e7cf3f'},
    {x: -1.04, w: .84, h: .61, k: 'glow:#e6cd38'},
    {x: -0.22, w: .78, h: .65, k: 'glow:#b72227'},
    {x: 0.62, w: .86, h: .61, k: 'glow:#e7d040'},
    {x: 1.58, w: .94, h: .63, k: 'glow:#e4cb34'}
  ];
  for (const {x, w, h, k} of boxes) {
    const by = 1.025, zf = .072;
    b.box('metal:#5e4b19', x, by - .02, -.03, w + .05, h + .04, .16);
    b.box(k, x, by, -.015, w, h, .17);
    for (const s of [-1, 1]) {
      b.box('metal:#b69749', x + s * (w / 2 - .019), by + .014, zf + .002, .012, h - .028, .008);
      b.rod('metal:#5b4932', [x + s * (w * .34), 1.06, -.05], [x + s * (w * .30), 1.00, .02], .018, .018, 4);
    }
    b.box('metal:#b69749', x, by + h - .026, zf + .002, w - .035, .012, .008);
    b.box('metal:#b69749', x, by + .014, zf + .002, w - .035, .012, .008);
    if (k.endsWith('b72227')) {
      const mid = x, y = by + h * .26, white = 'glow:#fff2df';
      b.box(white, mid, by + h * .76, -.005, .31, .045, .03);
      b.quad(white, [mid, y, zf + .006], [mid - .07, y + h * .25, zf + .006],
        [mid - .27, y + h * .31, zf + .006], [mid - .15, y + h * .12, zf + .006]);
      b.quad(white, [mid, y, zf + .006], [mid + .16, y + h * .12, zf + .006],
        [mid + .28, y + h * .32, zf + .006], [mid + .09, y + h * .26, zf + .006]);
      b.rod(white, [mid - .07, y + .03, zf + .012], [mid + .10, y + .03, zf + .012], .020, .020, 5);
      b.ball(white, mid + .01, y + h * .52, zf + .012, .025, .025, .012, 6);
    } else {
      for (let line = 0; line < 2; line++) {
        const ly = by + h * (line ? .26 : .61), gh = h * (line ? .22 : .30);
        const n = line ? 4 : 5;
        for (let i = 0; i < n; i++) {
          const gx = x - w * .37 + (i + .5) * (w * .74 / n), r = rand();
          const zz = zf + .008;
          b.rod(ink, [gx - .035 + .025 * r, ly - gh * .5, zz],
            [gx - .015 + .03 * r, ly + gh * .42, zz], .013, .013, 5);
          if (r > .34) {
            b.rod(ink, [gx - .01, ly + gh * .42, zz], [gx + .07, ly - gh * .02, zz], .012, .012, 5);
            b.rod(ink, [gx + .07, ly - gh * .02, zz], [gx + .015, ly - gh * .34, zz], .011, .011, 5);
          }
          if (r > .58) b.ball(ink, gx + .028, ly + gh * .60, zz, .017, .017, .010, 6);
          if (r < .26) b.ball(ink, gx - .035, ly - gh * .62, zz, .015, .015, .010, 6);
        }
      }
    }
  }

  // White globe pendants in the void, hung on thin steel wires from the soffit.
  const globes = [[-3.45, 2.25, 1.55, .22], [-2.95, 3.35, 1.10, .26], [-1.75, 3.15, 1.75, .20],
    [2.85, 2.60, 1.62, .21], [3.35, 3.55, 1.15, .25], [2.15, 3.98, 1.00, .18],
    [-.55, 4.02, 1.05, .17], [3.75, 2.05, 1.85, .17], [-3.85, 3.90, 1.35, .19]];
  for (const [x, y, z, r] of globes) {
    b.rod(dark, [x, y + r, z], [x, 4.45, z], .007, .007, 4);
    b.ball('glow:#f5f4ee', x, y, z, r, r, r, 10);
    b.disc('metal:#55534d', x, z, y + r * .78, r * .34, r * .34, r * .14, 8);
  }

  // Galvanised foreground guard rail: dense balusters, heavier posts and round handrail.
  b.box('metal:#a6aaa5', 0, .01, 2.08, 12.32, .055, .065);
  for (let i = -18; i <= 18; i++) {
    b.rod(steel, [i * .335, .05, 2.08], [i * .335, 1.08, 2.08], .011, .011, 5);
  }
  for (let i = -5; i <= 5; i++) {
    b.box(steel, i * 1.2, 0, 2.08, .058, 1.10, .058);
    b.ball(chrome, i * 1.2, 1.10, 2.08, .042, .042, .042, 7);
  }
  b.rod(chrome, [-6.15, 1.12, 2.08], [6.15, 1.12, 2.08], .037, .037, 9);
  b.rod(steel, [-6.1, .72, 2.08], [6.1, .72, 2.08], .015, .015, 6);
  b.rod(steel, [-6.1, .38, 2.08], [6.1, .38, 2.08], .012, .012, 6);
}
