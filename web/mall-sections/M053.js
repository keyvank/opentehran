// Balad, Mega Mall Ekbatan gallery (5vKUOvvLsgGUNM), poi_photo-3763653.
export const section = {
  title: 'Mega Mall · folded white corner and copper-coloured surround',
  fa: 'مگامال اکباتان؛ کنج سفید نما با قاب مسی‌رنگ',
  photos: ['https://cdn.balad.ir/crowd-images/all/original/40a7be210aea40f2b81f10168e6a4df2-image_pickera2761886-8c76-449e-a07b-0846f2d275f5.jpg'],
  observed: 'Five courses of pale panels turn the corner, three bays on the front and four on the return. Dark open joints, deep orange surround, banded grey plinth and silver parapet between tall dark glazing and horizontal louvres.',
  estimated: 'Scale from the parked cars and kerb. Panel folds, fastenings, materials, recess depths and glazing behind the fins are interpretations. Adjoining wings are cropped; the roof badge is reduced to its coloured outline. Lettering is illegible.',
  camera: [18, 1.65, 29.8], target: [1, 11.9, 2.4]
};

export function draw(b) {
  const orange = 'metal:#d58b54', copper = 'metal:#b77045', edge = 'metal:#efb881';
  const silver = 'metal:#c8cfd5', tin = 'metal:#929da8', joint = 'metal:#393435';
  const dark = 'metal:#24252a', flash = 'metal:#e2e4df';
  const box = (...args) => b.box(...args);
  box(silver, -1.625, 0, -.8, 12.05, 24.8, 13.6);
  box(tin, -1.625, 24.8, -.8, 12.23, .13, 13.78);

  // Both elevations measured away from the exposed corner. n is the outer
  // face of the sheet relative to the ivory panel, t its folded depth.
  for (const side of [false, true]) {
    const count = side ? 4 : 3, span = 3.2 * count, end = span + 1.23;
    function strip(k, u, y, n, w, h, t) {
      const a = u + w / 2, d = n - t / 2;
      if (side) box(k, 4.8 + d, y, 6.4 - a, t, h, w);
      else box(k, 4.8 - a, y, 6.4 + d, w, h, t);
    }
    function wrap(k, y, n, h, t) {
      const start = (side ? t : 0) - n;
      strip(k, start, y, n, end - start, h, t);
    }
    // Undercut at pavement, panelised stone base and darker ledge under the sill.
    wrap(dark, 0, -.31, 4, .14);
    for (let i = 0; i < count * 2; i++) {
      const u = .35 + i * (end - .35) / (count * 2);
      strip('stone:#85827d', u, .56, -.18, (end - .35) / (count * 2) - .022, 3.43, .2);
      strip(tin, u, 0, -.27, .14, .56, .12);
    }
    wrap('stone:#8b8886', .49, -.22, 3.5, .15);
    wrap('stone:#a59f94', 1.97, -.09, .27, .26);
    wrap('metal:#585553', 2.24, -.13, .06, .12);
    wrap('metal:#675447', 3.63, -.14, .37, .1);
    wrap(joint, 5.25, -.135, 15, .29);
    // Copper-coloured overframe: deep lintel, fine drip and projecting sill cap.
    for (const y of [4, 20.25]) {
      wrap(copper, y, .26, 1.25, .71);
      wrap(side ? copper : orange, y + .064, .31, 1.15, .06);
      wrap(edge, y + .05, .32, .025, .04);
      wrap(joint, y + 1.215, .35, .065, .76);
      for (let u = 1.6; u < end; u += 3.2)
        strip(copper, u, y + .064, .318, .021, 1.15, .013);
    }
    strip(copper, span, 5.25, .26, 1.23, 15, .68);
    for (let r = 0; r < 5; r++) {
      const y = 5.25 + 3 * r;
      strip(side ? 'metal:#c38052' : orange, span + .04, y, .31, 1.19, 2.98, .052);
      strip('metal:#78492f', span - .13, y, .007, .13, 3, .16);
      for (let i = 0; i < count; i++) {
        const u = 3.2 * i + .055;
        const face = side ? 'metal:#d4d2cc' : 'metal:#f1ede2';
        strip(tin, u, y + .064, -.048, 3.09, 2.872, .13);
        strip(face, u + .01, y + .078, 0, 3.07, 2.844, .065);
        strip(flash, u, y + .064, .012, 3.09, .045, .072);
        strip('metal:#86817c', u, y + 2.9, .009, 3.09, .04, .072);
        // Subtle horizontal folds inside the large dark-jointed modules.
        for (let j = 1; j < 7; j++)
          strip(side ? 'metal:#bfbeb9' : 'metal:#dbd8d1', u + .01, y + j * 3 / 7, .006, 3.07, .014, .012);
        if (r === 4) strip('metal:#aaa8a3', u, y + 2.52, .014, 3.09, .4, .025);
        if (i && r) {
          strip(joint, u - .145, y - .11, .018, .18, .22, .17);
          strip(tin, u - .095, y - .04, .036, .08, .08, .025);
        }
      }
    }
    strip(joint, 0, 5.26, 0, .058, 14.99, .15);
    for (let i = 1; i < count * 2; i++)
      strip('metal:#acb6bf', 1.6 * i, 21.53, -.392, .02, 3.27, .02);
  }
  // Only the circular colour patch on the high return resolves in the photo.
  for (const [k, x, r] of [[tin, 4.49, .96], [flash, 4.55, .91], [orange, 4.61, .8], [silver, 4.66, .55]])
    b.rod(k, [x - .1, 22.83, 3.22], [x, 22.83, 3.22], r, r, 28);

  // Vertical glazed slot to the left: deep silver cheeks and a light steel hood.
  box(silver, -11.65, 0, .1, 8, 25.7, 11.3);
  box(dark, -11.65, 0, 5.92, 6.72, 23.8, .38);
  for (const x of [-15.33, -7.97]) box(silver, x, 0, 6.28, .64, 24.35, 1.11);
  box(silver, -11.65, 23.72, 6.28, 8, 1.45, 1.13);
  box(tin, -11.65, 25.7, .1, 8.14, .12, 11.42);
  for (let i = 0; i <= 6; i++) {
    const x = -15.01 + i * 1.12;
    box('metal:#706961', x, .04, 6.25, .065, 23.65, .21);
    if (i < 6) box('glass:#544e4a', x + .56, .04, 6.2, 1.06, 23.65, .06);
  }
  for (let j = 1; j < 14; j++) box('metal:#564f4b', -11.65, 1.69 * j, 6.27, 6.68, .067, .12);
  box(tin, -11.65, 3.36, 7.57, 6.76, .28, 2.78);
  for (const x of [-14.74, -12.68, -10.62, -8.56])
    b.rod(silver, [x, 5.12, 6.32], [x, 3.58, 8.9], .046);
  box('concrete:#96979d', -20, 0, -.1, 8.7, 21, 10.8);
  for (const y of [3.7, 9.5, 15.1, 20.2]) {
    const w = y === 9.5 ? 3.2 : 8.7;
    box(orange, -24.35 + w / 2, y, 5.95, w, 1.4, 1.36);
    box(copper, -24.35 + w / 2, y, 6, w, .115, 1.35);
  }
  for (const y of [5.1, 10.9, 16.5]) {
    box(dark, -20, y, 5.36, 8.7, 3.69, .1);
    for (let j = 0; j < 6; j++) box('metal:#4e4845', -24.24 + j * 1.3, y, 5.45, .075, 3.69, .18);
  }
  box(orange, -17.32, 4, 5.97, 1.13, 12, 1.29);
  for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++)
    box('metal:#e4e1d7', -18.4 - j * 1.1, 5.15 + i * 2.48, 6.13, 1.055, 2.41, .32);
  for (const x of [-21.92, -15.96]) {
    box(silver, x, 15.14, 6.72, .49, 6.89, .41);
    box(tin, x, 14.93, 5.85, .49, .31, 1.98);
  }

  // Narrow glimpse of the neighbouring bronze window wall and its silver blades.
  box('metal:#362b29', 12.2, 0, -10, 15.6, 23.1, 4.8);
  box(orange, 6, 0, -7.34, 3.2, 23.1, 1.2);
  for (const [y, h] of [[3.97, 1.28], [17.6, 1.3], [21.1, 2]])
    box(orange, 13.8, y, -7.34, 12.4, h, 1.2);
  for (let i = 0; i <= 10; i++) box('metal:#735842', 7.6 + i * 1.23, 0, -7.54, .09, 21.1, .2);
  for (let i = 0; i < 38; i++) {
    const y = 5.32 + .322 * i;
    box(tin, 14.51, y, -7.15, 10.98, .085, .54);
    box(flash, 14.51, y, -6.88, 10.98, .106, .036);
  }

  // Street-level scale: pale apron, alternating painted kerbs and clipped shrubs.
  box('concrete:#bcb9b1', 0, -.3, 2.2, 58, .3, 20.2);
  box('concrete:#686870', 0, -.33, 17.1, 58, .15, 9.6);
  box('concrete:#c2bfb4', 0, -.3, 26, 58, .3, 8.2);
  b.floor('#96938c', -1.68, 6.67, 12.5, 1.07, .006);
  b.floor('#8e8982', 4.93, -.28, .96, 13.86, .006);
  for (let i = -10; i <= 10; i++) b.floor('#938f89', 2.5 * i, 9.7, .021, 5, .004);
  // Two small plates in front of the left frame leg; no readable legend.
  b.rod(tin, [-4.7, 0, 10.7], [-4.7, 4.73, 10.7], .047);
  for (const y of [3.53, 4.28]) {
    box(tin, -4.7, y, 10.77, .77, .71, .051);
    box(flash, -4.7, y + .03, 10.81, .71, .65, .04);
    box('#778890', -4.7, y + .1, 10.84, .48, .074, .015);
  }
  for (const z of [12.3, 21.9]) {
    for (let i = -29; i < 29; i++) box(i % 2 ? '#749c85' : '#f1eee1', i + .5, -.18, z, .994, .2, .26);
    for (let i = -4; i < 5; i++) {
      const x = 4 * i + (z > 20 ? 2 : 0), p = z > 20 ? 22.7 : 11.4;
      b.disc('stone:#777568', x, p, .003, .71, .52, .012, 10);
      b.rod('wood:#6d5138', [x, .01, p], [x, .65, p], .065, .028);
      for (let j = 0; j < 7; j++) {
        const a = 2.4 * j;
        b.ball(['#536a3e', '#77854e', '#405a38'][j % 3], x + .27 * Math.cos(a),
          .38 + j * .09, p + .23 * Math.sin(a), .26, .31, .26, 6);
      }
    }
  }
}
