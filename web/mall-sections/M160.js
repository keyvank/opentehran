export const section = {
  title: 'Rosha at night · glowing ROSHA letters, curtain wall and orange light-strip portal',
  fa: 'روشا در شب · حروف نورانی روشا، نمای شیشه‌ای و حجم نارنجی با نوارهای نور',
  photos: [
    // Balad poi_photo-730696, evening view of the Dezashib entrance and the illuminated ROSHA letters
    'https://cdn.balad.ir/crowd-images/all/original/7melOyucSixvU3-b73f67953f64493e8e45d678dbaedf9d.jpg',
    // Balad poi_photo-390668, street view of the full corner building with copper portal and light strips
    'https://cdn.balad.ir/crowd-images/all/original/ei_1628869734584.jpg'
  ],
  observed: 'At dusk the white ROSHA letters glow across the blue-reflective curtain wall above the flat white canopy. Below sit a cream tiled pier with a red روشا / GO sport / WOMEN SPORT board, recessed warm-lit glass doors and a dark mosaic band. Higher up, a copper-orange clad portal wraps a dark loggia and is crossed by horizontal white light strips beside a glazed tower; a tall conifer, green-and-white curb and red bollards frame the street.',
  estimated: 'Transforms the dusk photograph into a full night view: lettering and strip brightness are increased, interior fittings behind the glass are suggested by warm ceiling bands and rack silhouettes, and the parked van is omitted. Tile joints, mullion counts, loggia depth and planting are approximated from the two photographs; the upper loggia is compressed to fit the frame.',
  camera: [-1.55, 1.7, 13.2], target: [0.75, 4.9, 0]
};

export function draw(b, sign) {
  const glass = 'glass:#38536b', darkGlass = 'glass:#1c2a37', frame = 'metal:#4d4a45';
  const white = 'metal:#dedbd2', cream = 'stone:#dcd0b8', copper = 'metal:#b8642f';
  const warm = 'glow:#ffe1ad', bright = 'glow:#fff4de', night = 'concrete:#34363b';

  // Street datum: dark asphalt, tiled pavement and the painted kerb from the photograph.
  b.box(night, 0, -.32, 2.2, 19, .16, 12.6);
  for (let i = -12; i < 12; i++) for (let j = 0; j < 8; j++)
    b.floor(['stone:#77736b', 'stone:#827d74', 'stone:#6f6c66'][(i + 2 * j + 36) % 3],
      i * .78 + .39, j * .4 + .2, .766, .388, 0);
  for (let i = 0; i < 15; i++)
    b.box(i % 2 ? 'concrete:#d8d5c9' : 'concrete:#2f6045', -7 + i * 1, -.02, 3.31, .993, .14, .22);
  b.box('#55524c', 0, -.02, 3.48, 15.2, .09, .1);
  // Bollards with white reflective bands standing in the parking apron.
  for (const [x, z] of [[-3.55, 5.15], [-2.55, 5.4], [2.7, 5.25], [3.7, 5.05]]) {
    b.lathe('glow:#d53a2e', x, z, 0, [[.12, 0], [.11, .04], [.085, .11], [.075, .5], [.06, .76], [.045, .8]], 12);
    for (const y of [.2, .42, .64]) b.disc('glow:#eee7da', x, z, y, .081 - y * .037, .081 - y * .037, .075, 12);
  }

  // Backing mass and warm lobby cavity behind the recessed entrance.
  b.box('#25282d', 0, 0, -.72, 15, 13.4, .22);
  b.box('plaster:#6b5a45', -1.3, 0, -2.55, 5.8, 3.3, .12);
  b.box('plaster:#5d4e3c', -4.15, 0, -1.6, .12, 3.3, 1.9);
  b.box('plaster:#cfc3ab', 1.62, 0, -1.5, .14, 3.3, 2.0);
  for (const y of [2.35, 2.62]) b.box(warm, -1.3, y, -1.15, 5.35, .07, .08);
  // Shop interior visible through the doors: racks and a low counter silhouette.
  for (let i = 0; i < 5; i++) {
    const x = -3.45 + i * .95;
    b.rod(frame, [x, 0, -1.75], [x, 1.35, -1.75], .022, .022, 6);
    for (let k = 0; k < 4; k++)
      b.box(['fabric:#b23c46', 'fabric:#e2c9a6', 'fabric:#44546b', '#2f2f34'][(i + k) % 4],
        x + .13, .42 + k * .19, -1.7, .28, .17, .06);
  }
  b.box('wood:#8f7353', -1.1, 0, -1.42, 1.7, .95, .5);
  b.box(warm, -1.1, .95, -1.42, 1.74, .06, .54);
  // Recessed entrance glazing: four framed leaves with transom, warm light behind.
  b.box(warm, -1.3, .05, -1.06, 5.2, 2.75, .03);
  for (const x of [-3.95, -2.55, -1.3, -.05, 1.35]) b.box(frame, x, 0, -1.02, .09, 2.9, .12);
  for (const y of [.06, 2.18, 2.89]) b.box(frame, -1.3, y, -1.02, 5.38, .095, .13);
  for (let i = 0; i < 4; i++) {
    const x = -3.25 + i * 1.25;
    b.box('metal:#a9a297', x - .38, 1.0, -0.94, .035, .55, .05);
    b.box('metal:#a9a297', x + .38, 1.0, -0.94, .035, .55, .05);
    b.box('glass:#6d7e84', x, 0.12, -0.95, 1.08, 1.94, .035);
  }
  // Dark glazed mosaic band above the doors.
  for (let i = 0; i < 26; i++) for (let j = 0; j < 3; j++)
    b.box(i % 3 ? '#4a4238' : '#6a5c49', -3.9 + i * .2, 2.96 + j * .19, -0.34, .192, .182, .07);

  // Cream tiled piers flanking the entrance.
  function tiledPier(x0, x1, y0, y1) {
    b.box('stone:#b8ac96', (x0 + x1) / 2, y0, -.02, x1 - x0, y1 - y0, .16);
    const cols = Math.round((x1 - x0) / .82), rows = Math.round((y1 - y0) / .78);
    const w = (x1 - x0) / cols, h = (y1 - y0) / rows;
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++)
      b.box(['#ddd1b9', '#d6c9af', '#e2d7c0'][(i * 2 + j) % 3],
        x0 + (i + .5) * w, y0 + j * h + .015, .075, w - .022, h - .026, .03);
  }
  tiledPier(1.6, 7.5, 0, 4.05);
  tiledPier(-7.5, -4.25, 0, 4.05);
  // Red identity board on the right pier (context for the entrance; night-lit).
  b.box('#2c2724', 4.05, 1.66, .1, 4.24, 1.72, .08);
  b.box('glow:#c5202a', 4.05, 1.69, .145, 4.12, 1.62, .02);
  sign(4.55, 2.35, .165, 1.9, .62, 'روشا', '', 'transparent', '#fff6ea', 0);
  b.box('#2a2523', 2.32, 1.99, .17, .46, .46, .025);
  sign(2.32, 2.22, .19, .4, .22, '', 'GO sport', 'transparent', '#fff6ea', 0);
  sign(5.15, 2.0, .168, 1.3, .24, '', 'WOMEN SPORT', 'transparent', '#fff2e4', 0);

  // Flat white entrance canopy, tapered brackets, point-fixed glass lip and downlights.
  b.box(white, -1.3, 3.55, .78, 6.7, .15, 1.6);
  b.box('metal:#b9b5ac', -1.3, 3.5, .78, 6.62, .06, 1.54);
  for (let i = 0; i < 7; i++) {
    const x = -4.35 + i * .98;
    b.quad('metal:#e6e1d5', [x - .09, 3.48, 1.48], [x + .09, 3.48, 1.48], [x + .05, 3.2, .72], [x - .05, 3.2, .72]);
    b.quad('metal:#c4beb1', [x + .09, 3.48, 1.48], [x + .09, 3.48, .08], [x + .05, 3.2, .2], [x + .05, 3.2, .72]);
    b.disc(bright, x, .55, 3.485, .09, .09, .025, 10);
  }
  for (const x of [-4.3, -2.8, -1.3, .2, 1.5]) {
    b.box('metal:#a6a39b', x, 3.7, 1.35, .045, .95, .045);
    b.box(glass, x + .56, 3.7, 1.57, 1.05, .86, .025);
  }
  b.box('metal:#b7b3aa', -1.3, 4.62, 1.35, 5.9, .05, .05);

  // Curtain wall base: reflective panes, interior luminaire bands, dark mullion grid.
  b.box('#121a22', 0, 3.98, -.36, 15, 3.55, .1);
  for (let i = 0; i < 12; i++)
    b.box(i % 4 === 3 ? '#2b3944' : glass, -6.88 + i * 1.25, 4.02, -.03, 1.22, 3.35, .035);
  for (let i = 0; i < 11; i++) {
    const x = -6.55 + i * 1.31;
    b.box(warm, x, 6.25, -.24, .95, .09, .05);
    b.box('#d6c5a7', x, 4.14, -.27, .85, .09, .05);
    b.box('fabric:#7f4039', x - .22, 4.25, -.23, .22, .7, .04);
  }
  for (const x of [-7.45, -6.25, -5, -3.75, -2.5, -1.25, 0, 1.25, 2.5, 3.75, 5, 6.25, 7.45])
    b.box(frame, x, 3.95, .02, .11, 3.6, .14);
  for (const y of [3.96, 5.55, 7.2]) b.box(frame, 0, y, .02, 15, .12, .16);
  // Point-fixed mounting pins behind the letters and soft downlight wash.
  for (const x of [-3.0, -1.6, -.15, 1.2])
    b.rod('metal:#cbc6bb', [x, 4.68, .03], [x, 4.72, .2], .018, .018, 6);
  sign(-.95, 5.05, .21, 4.7, .96, '', 'ROSHA', 'transparent', '#fffdf4', 0);
  for (const x of [-3.4, -1.8, -.2, 1.4, 3.0]) b.disc(bright, x, 1.7, 7.16, .1, .1, .025, 10);

  // Copper-orange upper portal with recessed loggia and five glowing horizontal strips.
  b.box(copper, -2.15, 7.25, .12, 10.7, 5.1, .26);
  b.box('metal:#8f4a24', -2.15, 7.25, .25, 10.5, .16, .08);
  b.box('#1c1b1c', -3.25, 8.35, -.42, 2.7, 2.75, .3);
  b.box('#3a2a20', -3.25, 8.35, -.55, 2.5, 2.55, .12);
  b.box(warm, -3.25, 10.98, -.28, 2.5, .06, .18);
  for (const x of [-4.25, -2.25]) b.box('metal:#8f4a24', x, 8.2, .18, .28, 2.9, .4);
  b.box('metal:#8f4a24', -3.25, 8.15, .18, 2.5, .26, .4);
  b.box('metal:#8f4a24', -3.25, 11.14, .18, 2.5, .26, .4);
  for (const [x, w] of [[-5.85, 2.45], [-.85, 4.3]]) for (const y of [7.85, 8.75, 9.65, 10.55, 11.45]) {
    b.box(bright, x, y, .245, w, .07, .05);
    b.box('glow:#ffc986', x, y - .05, .24, w, .03, .04);
  }
  // Planter greenery and downlights inside the recessed loggia.
  for (let i = 0; i < 5; i++) b.ball('fabric:#3e5d37', -4.1 + i * .42, 8.75 + (i % 2) * .12, -0.12, .28, .24, .2, 8);
  b.box('metal:#80512f', -3.25, 8.12, -.12, 2.2, .42, .24);
  for (const x of [-3.9, -2.6]) b.disc(bright, x, -.02, 11.08, .07, .07, .03, 8);
  sign(-.75, 9.85, .29, 2.7, .95, 'روشا', '', 'transparent', '#fff2d6', 0);
  for (const y of [8.35, 9.15, 9.95, 10.75]) b.box(bright, 1.35, y, .26, 2.5, .045, .04);

  // Right glazed tower, with illuminated floor bands climbing above the copper box.
  b.box('#131c24', 5.4, 7.25, .0, 4.2, 6.4, .12);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++)
    b.box(['glass:#3c5871', 'glass:#2b4257', 'glass:#496a84'][(i + j) % 3],
      3.95 + i * 1.38, 7.45 + j * 1.55, .09, 1.3, 1.48, .03);
  for (const x of [3.3, 4.65, 6.0, 7.35]) b.box(frame, x, 7.2, .12, .1, 6.5, .12);
  for (const y of [7.4, 8.9, 10.4, 11.9, 13.5]) b.box(frame, 5.35, y, .12, 4.2, .1, .12);
  for (let j = 0; j < 3; j++) b.box('glow:#c9d9c4', 4.6 + (j % 2) * 1.1, 8.25 + j * 1.55, .04, .75, .08, .04);

  // Foreground conifer in its low planter, framing the right edge of the night frontage.
  b.box('concrete:#d6d4cc', 5.6, 0, 2.55, 1.55, .52, 1.1);
  b.box('stone:#8d8a82', 5.6, .5, 2.55, 1.38, .06, .94);
  b.rod('wood:#5a4635', [5.55, .5, 2.55], [5.45, 8.9, 2.5], .135, .025, 8);
  for (let i = 0; i < 15; i++) {
    const t = i / 15, y = 1.55 + t * 6.8, r = 1.45 * (1 - t * .72);
    const a0 = i * 1.73;
    for (let k = 0; k < 5; k++) {
      const a = a0 + k * 1.26, x = 5.5 + Math.cos(a) * r * .85, z = 2.45 + Math.sin(a) * r * .55;
      b.rod('wood:#4b3d30', [5.5, y - .28, 2.5], [x, y + .15, z], .03, .012, 5);
      for (let m = 0; m < 3; m++) {
        const f = .45 + m * .28, u = 5.5 + Math.cos(a) * r * .85 * f, w = 2.45 + Math.sin(a) * r * .55 * f;
        b.ball(['fabric:#263d2d', 'fabric:#304a35', 'fabric:#1e3225'][m], u, y - .05 - m * .18, w,
          .42 + t * .3, .21, .32, 7);
      }
    }
  }
  // Tree up-light and facade spill across the pavement.
  b.disc('glow:#fff0ce', 5.6, 2.1, .53, .055, .055, .04, 8);
  b.floor('stone:#a79a80', -1.3, 1.2, 5.0, 2.2, .003);
  b.floor('stone:#918872', 4.05, 1.5, 4.2, 1.8, .003);
}
