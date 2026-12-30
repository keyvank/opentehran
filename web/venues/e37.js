// Saba Garden & Mansion (باغ و عمارت صبا / خیابان صبا), Enghelab, Tehran.
// Photo study: Wikimedia Commons WLM 2015 files Saba-garden1.JPG, Saba2.JPG,
// Saba3.JPG and Saba4.JPG by Fzn.parham, all tagged Cultural Heritage Iran 9944.
export const venue = {
  name: 'Saba Garden & Mansion', fa: 'باغ و عمارت صبا',
  photos: [
    'https://commons.wikimedia.org/wiki/File:Saba-garden1.JPG', // elevated front-left view of mansion, yard sheds and right wing
    'https://commons.wikimedia.org/wiki/File:Saba2.JPG', // frontal upper view: 3-bay brick facade, hipped zinc roof, skylight, rear-left wing
    'https://commons.wikimedia.org/wiki/File:Saba3.JPG', // street view: blank side wall, boarded opening, blue site cabins, fence
    'https://commons.wikimedia.org/wiki/File:Saba4.JPG', // street view of brick complex, right roof-terrace wing and rooftop timber frame neighbour
  ],
  observed: 'Exact monument match: Wikimedia WLM Iran 2015 files by Fzn.parham are all described as باغ و عمارت خیابان صبا, Cultural Heritage Iran ID 9944, registered 1382 (2003), Qajar-era garden and mansion. Address: Enghelab Ave, Saba Jonubi St, corner of Sardmad alley; OSM node 5174990122 (surveyed 2020) puts باغ و عمارت صبا at 35.700885, 51.403728 on Baradaran Mozaffar, matching roster e37 and the site across Valiasr from City Theatre later occupied by Fire Station 46; Jahansanat interview (2025) confirms that site and the mansion demolition. Photos show a tall two-storey ochre-brick mansion with a three-bay main front: shallow brick piers, flat stepped brick lintels, projecting raked sills, horizontal string courses, corbelled dentil cornice; hipped grey zinc sheet roof with standing seams, short ridge, hip caps and an open raising zinc roof hatch/skylight; three upper and three lower rectangular cream-painted timber windows with three-light transoms, pale blue/dark missing panes, one open casement, board/plank infill and a red poster in the lower-left window; low semi-basement doorway in brick surround under the centre bay; blank left side elevation with tall boarded opening and lower blocked opening; lower hipped rear-left annex with plywood-boarded upper opening and lower window, plus leaning timber poles; attached right two-storey flat-roofed wing with brick parapet, cornice, two window bays, roof terrace, pale roof vent and brick stair bulkhead with old panelled wooden double door; zinc gutter and right downpipe. 2015 photos also show the derelict yard, blue site containers, corrugated fence and street trees, which are not part of the building.',
  estimated: 'Interior is never seen in the four photos and is represented only by dark recessed openings; no interior room is invented. Heights, bay spacing and footprints are scaled from window and door proportions. The left rear annex depth/position, hidden rear and left walls, right-wing rear rooms and roof-terrace parapet returns are inferred from oblique views; the right service wing is compressed to two visible window bays and the neighbouring taller brick building with rooftop timber frame is omitted. Roof hatch and timber infill follow the 2015 views; brick colour, weathered frames and pane patterns are approximate. The mansion was later demolished and replaced by the fire station/fruit market; this model reconstructs the photographed pre-demolition state, omitting containers, fence, vehicles, trees and construction debris.',
  width: 13.0, depth: 8.4, entry: -0.4,
  eye: [-0.2, 10.8, 0.27], aim: [-0.4, -1.3],
  solids: [
    [-0.4, -3.1, 4.2, 3.1],
    [5.15, -3.86, 1.35, 3.74],
    [-5.45, -4.5, 0.85, 2.9],
  ],
};

export function draw(b, sign) {
  const box = (...a) => b.box(...a);
  const quad = (...a) => b.quad(...a);
  const rod = (k, A, B, r = .02, r2 = r, n = 5) => b.rod(k, A, B, r, r2, n);
  const brick = 'brick:#b69865', brickL = 'brick:#c3a774', brickD = 'brick:#967a4d';
  const zinc = 'metal:#8d8b81', zincD = 'metal:#6d6b62', zincL = 'metal:#a09d92';
  const dark = '#15130f', fk = 'wood:#b7ad97', fkD = 'wood:#8e8470', ply = 'wood:#7d6245';
  const glassA = 'glass:#9fbac4', glassB = 'glass:#78919b', glassC = 'glass:#586e77';

  // ---------- ground slab and dark openings ----------
  box('stone:#8c8374', 0, -.18, -4.2, 13.0, .18, 8.4);
  box('brick:#a88b5b', 0, 0, -7.35, 1.6, .02, 1.5); // rear yard patch inside annex foot
  box('brick:#a88b5b', 5.15, 0, -7.35, 2.4, .02, 1.3);

  // ---------- reusable timber window ----------
  const win = (cx, y0, w, h, o = {}) => {
    const cols = o.cols || 3, tcols = o.tcols || cols, transom = o.transom ?? .34;
    const zf = o.zf ?? -.10, xl = cx - w / 2, xr = cx + w / 2;
    box(dark, cx, y0 - .03, zf - .245, w - .02, h + .06, .06);
    const st = .07, ix0 = xl + .06 + st / 2, ix1 = xr - .06 - st / 2;
    const yb = y0 + .05, yt = y0 + h - .09, yT = yt - transom;
    box(fk, cx, y0 + .025, zf, w - .08, st, .09);
    box(fk, cx, y0 + h - st - .025, zf, w - .08, st, .09);
    box(fk, xl + .06, y0 + .025, zf, st, h - .05, .09);
    box(fk, xr - .06, y0 + .025, zf, st, h - .05, .09);
    box(fkD, cx, yT, zf - .005, ix1 - ix0, .055, .075);
    for (let j = 1; j < cols; j++) box(fkD, ix0 + (ix1 - ix0) * j / cols, yb, zf - .005, .042, yT - yb, .075);
    for (let j = 1; j < tcols; j++) box(fkD, ix0 + (ix1 - ix0) * j / tcols, yT + .055, zf - .005, .04, yt - yT - .055, .075);
    const pane = (x0, x1, ya, yb2, k) => {
      if (!k) return;
      const z = zf - .065, q = .018;
      quad(k, [x0 + q, ya + q, z], [x1 - q, ya + q, z], [x1 - q, yb2 - q, z], [x0 + q, yb2 - q, z]);
    };
    for (let j = 0; j < cols; j++) {
      pane(ix0 + (ix1 - ix0) * j / cols, ix0 + (ix1 - ix0) * (j + 1) / cols, yb, yT, (o.glass || [])[j]);
    }
    for (let j = 0; j < tcols; j++) {
      pane(ix0 + (ix1 - ix0) * j / tcols, ix0 + (ix1 - ix0) * (j + 1) / tcols, yT + .055, yt, (o.tglass || [])[j]);
    }
    if (o.boards) {
      for (const yy of [y0 + .52, y0 + .83, y0 + 1.08]) box('wood:#94744e', cx + .08, yy, zf - .155, w * .62, .11, .035);
    }
    if (o.poster) {
      const px = cx - w * .16, z = zf - .095;
      box('#a92722', px, y0 + .54, z, .25, .52, .014);
      for (let j = 0; j < 4; j++) box('#efe3cf', px - .075 + (j % 2) * .08, y0 + .61 + j * .105, z + .010, .12 - (j % 2) * .02, .035, .006);
    }
    if (o.openLeaf) {
      const hingeX = ix1 - .015, hingeZ = zf - .015, lw = (ix1 - ix0) / 2 - .03;
      const a = .56, freeX = hingeX - lw * Math.cos(a), freeZ = hingeZ + lw * Math.sin(a), ly0 = yb + .035, ly1 = yT - .035;
      quad('glass:#aabfc7', [hingeX, ly0 + .035, hingeZ], [freeX, ly0 + .035, freeZ], [freeX, ly1 - .035, freeZ], [hingeX, ly1 - .035, hingeZ]);
      for (const y of [ly0, ly1]) rod(fk, [hingeX, y, hingeZ], [freeX, y, freeZ], .022, .022, 4);
      for (const [x, z] of [[hingeX, hingeZ], [freeX, freeZ]]) rod(fk, [x, ly0, z], [x, ly1, z], .022, .022, 4);
      const mx = (hingeX + freeX) / 2, mz = (hingeZ + freeZ) / 2;
      rod(fkD, [mx, ly0, mz], [mx, ly1, mz], .014, .014, 4);
    }
    // brick surround: jambs, stepped lintel and projecting sill
    for (const sx of [xl + .02, xr - .02]) box(brickL, sx, y0, .025, .08, h + .04, .07);
    box(brickL, cx, y0 - .11, .02, w + .30, .11, .17);
    box(brickL, cx, y0 + h, .02, w + .42, .15, .15);
    box(brick, cx, y0 + h + .15, .03, w + .28, .09, .11);
  };

  // ---------- MAIN MANSION: front facade (x -4.6..3.8, z 0..-6.2) ----------
  const mX0 = -4.6, mX1 = 3.8, mW = 8.4, mC = -.4, wZ = -.17;
  // base band with semi-basement doorway under centre bay
  const dL = -1.0, dR = .2, dY = .18, dH = .94;
  box(brick, (mX0 + dL) / 2, 0, wZ, dL - mX0, 1.30, .34);
  box(brick, (dR + mX1) / 2, 0, wZ, mX1 - dR, 1.30, .34);
  box(brick, -.4, 0, wZ, 1.2, dY, .34);
  box(brick, -.4, dY + dH, wZ, 1.2, 1.30 - dY - dH, .34);
  box(dark, -.4, dY - .02, -.31, 1.16, dH + .04, .05);
  box('wood:#55452f', -.62, dY, -.255, .52, dH - .02, .045);
  box('wood:#4a3b28', -.08, dY, -.255, .52, dH - .02, .045);
  box('wood:#6d593d', -.4, dY + dH - .10, -.25, 1.06, .07, .05);
  box(brickL, -.4, dY + dH + .02, .02, 1.52, .12, .16);
  // piers and spandrels
  box(brick, (mX0 - 3.725) / 2, 1.30, wZ, -3.725 - mX0, 4.85, .34);
  box(brick, (-2.275 - .975) / 2, 1.30, wZ, 1.30, 4.85, .34);
  box(brick, (.175 + 1.475) / 2, 1.30, wZ, 1.30, 4.85, .34);
  box(brick, (2.925 + mX1) / 2, 1.30, wZ, mX1 - 2.925, 4.85, .34);
  for (const [x, w] of [[-3.0, 1.45], [-.4, 1.15], [2.2, 1.45]]) box(brick, x, 3.05, wZ, w, 1.30, .34);
  box(brick, mC, 6.15, wZ, mW, .63, .34); // top frieze band
  // side and rear walls of main block
  box(brick, mX0 + .17, 0, -3.27, .34, 6.95, 5.86);
  box(brick, mX1 - .17, 0, -3.27, .34, 6.95, 5.86);
  box(brick, mC, 0, -6.03, mW - .30, 6.95, .34);

  // window openings: ground and upper floors
  win(-3.0, 1.30, 1.45, 1.75, { glass: [null, glassB, glassC], tglass: [glassB, null, glassC], poster: true });
  win(-.4, 1.30, 1.15, 1.75, { cols: 2, tcols: 2, transom: .78, glass: [null, glassC], tglass: [null, null] });
  win(2.2, 1.30, 1.45, 1.75, { glass: [glassC, glassB, null], tglass: [glassB, null, glassC] });
  win(-3.0, 4.35, 1.45, 1.80, { glass: [null, glassA, null], tglass: [glassA, glassB, null] });
  win(-.4, 4.35, 1.15, 1.80, { cols: 2, tcols: 2, transom: .36, glass: [null, null], tglass: [glassB, null], openLeaf: true });
  win(2.2, 4.35, 1.45, 1.80, { transom: .38, glass: ['wood:#957450', null, glassC], tglass: [null, glassA, glassB], boards: true, boardF: true });

  // horizontal brick courses, corbel stacks and dentiled cornice
  for (const [yy, hh, dd] of [[3.32, .09, .07], [4.10, .08, .06], [6.50, .09, .07]]) box(brickL, mC, yy, .015, mW, hh, dd);
  const slots = (x, y) => { for (let j = 0; j < 3; j++) box(brickL, x, y + j * .105, .02, .62 - j * .11, .065, .08); };
  for (const [x, y] of [[-4.14, 5.42], [-1.62, 5.42], [.82, 5.42], [3.36, 5.42], [-1.62, 3.58], [.82, 3.58], [-4.14, 3.58], [3.36, 3.58]]) slots(x, y);
  for (let i = 0; i < 28; i++) box(brickL, mX0 + .18 + i * .292, 6.78, .02, .15, .12, .12);
  box(brickL, mC, 6.90, -.08, mW + .12, .12, .42);
  box('metal:#66645c', mC, 6.985, .44, 9.28, .11, .09);
  // right corner downpipe and hopper
  rod('metal:#646159', [3.55, .15, .06], [3.55, 6.92, .06], .055, .055, 7);
  box('metal:#625f57', 3.55, 6.70, .08, .20, .23, .18);
  for (const y of [1.55, 3.45, 5.35]) box('metal:#5b5851', 3.55, y, .06, .15, .05, .14);

  // left side elevation (x=-4.6) boarded tall opening and lower blocked opening
  const sidePanel = (yc, y0, h, w, boarded) => {
    box(dark, -4.615, y0, yc, .04, h, w);
    box(brickL, -4.635, y0 - .10, yc, .09, .10, w + .26);
    box(brickL, -4.635, y0 + h, yc, .09, .14, w + .30);
    if (boarded) {
      box(ply, -4.655, y0 + .04, yc - w * .24, .03, h - .08, w * .46);
      box('wood:#6c543a', -4.665, y0 + .04, yc + w * .24, .025, h - .08, w * .44);
      for (const yy of [y0 + .34, y0 + h * .56, y0 + h - .34]) box('wood:#5b4832', -4.685, yy, yc, .025, .075, w * .92);
    } else {
      box(fkD, -4.645, y0 + .05, yc, .06, h - .10, .07);
      box(fkD, -4.645, y0 + .05, yc - w / 2 + .06, .06, .07, w - .12);
      box(fkD, -4.645, y0 + .05, yc + w / 2 - .06, .06, .07, w - .12);
      box(fk, -4.64, y0 + .07, yc, .055, .06, w - .12);
      box(dark, -4.65, y0 + .10, yc, .03, h - .20, w - .16);
      box('wood:#8d7652', -4.675, y0 + .12, yc - .10, .025, h - .24, w * .42);
    }
  };
  sidePanel(-.92, 4.30, 1.72, 1.00, true);
  sidePanel(-.92, 1.30, 1.48, .90, false);

  // ---------- MAIN HIP ROOF ----------
  const roofY = (x0, x1, z0, z1, yE, yR, axis) => ({ x0, x1, z0, z1, yE, yR, axis });
  const hip = (r, key = zinc, seamKey = zincD, ribs = true, step = .53) => {
    const { x0, x1, z0, z1, yE, yR, axis } = r, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    const FL = [x0, yE, z1], FR = [x1, yE, z1], BR = [x1, yE, z0], BL = [x0, yE, z0];
    if (axis === 'x') {
      const rh = Math.max(0, (x1 - x0 - (z1 - z0)) / 2);
      if (rh > .04) {
        const A = [cx - rh, yR, cz], B = [cx + rh, yR, cz];
        quad(key, FL, FR, B, A); quad(key, BR, BL, A, B); quad(key, BL, FL, A, A); quad(key, FR, BR, B, B);
        rod(zincD, [A[0], yR + .02, cz], [B[0], yR + .02, cz], .055, .055, 6);
        for (const [P, Q] of [[FL, A], [FR, B], [BR, B], [BL, A]]) rod('metal:#77756c', [P[0], P[1] + .015, P[2]], [Q[0], Q[1] + .015, Q[2]], .04, .04, 5);
        if (ribs) for (const [zE, sgn] of [[z1, 1], [z0, -1]]) {
          for (let x = x0 + .28; x < x1 - .24; x += step) {
            let t = 1;
            if (x < A[0]) t = Math.min(1, (x - x0) / (A[0] - x0));
            else if (x > B[0]) t = Math.min(1, (x1 - x) / (x1 - B[0]));
            if (t < .12) continue;
            const zt = zE + t * (cz - zE), yt = yE + t * (yR - yE) + .025;
            rod(seamKey, [x, yE + .025, zE], [x, yt, zt], .021, .016, 4);
          }
          for (const t of [.34, .67]) {
            const xl = x0 + t * (A[0] - x0), xr = x1 + t * (B[0] - x1);
            const y = yE + t * (yR - yE) + .025, z = zE + t * (cz - zE);
            if (xr - xl > .25) rod(seamKey, [xl, y, z], [xr, y, z], .014, .014, 4);
          }
        }
      } else {
        const P = [cx, yR, cz];
        quad(key, FL, FR, P, P); quad(key, BR, BL, P, P); quad(key, BL, FL, P, P); quad(key, FR, BR, P, P);
        rod(zincD, [cx, yR + .02, cz], [cx, yR + .02, cz - .01], .05, .05, 4);
        for (const [P0, P1] of [[FL, P], [FR, P], [BR, P], [BL, P]]) rod('metal:#77756c', [P0[0], yE + .015, P0[2]], [P1[0], yR + .015, P1[2]], .04, .04, 5);
      }
      return;
    }
    // ridge along z (annex)
    const rh = Math.max(0, (z1 - z0 - (x1 - x0)) / 2);
    const A = [cx, yR, cz - rh], B = [cx, yR, cz + rh];
    quad(key, FL, FR, B, B); quad(key, BR, BL, A, A); quad(key, BL, FL, B, A); quad(key, FR, BR, A, B);
    rod(zincD, [cx, yR + .02, A[2]], [cx, yR + .02, B[2]], .05, .05, 6);
    for (const [P, Q] of [[FL, B], [FR, B], [BL, A], [BR, A]]) rod('metal:#77756c', [P[0], P[1] + .015, P[2]], [Q[0], Q[1] + .015, Q[2]], .036, .036, 5);
    if (ribs) for (const [xE, side] of [[x0, -1], [x1, 1]]) {
      for (let z = z0 + .25; z < z1 - .22; z += step) {
        let tx = cx, ty = yR;
        if (z < A[2]) { const t = (z - z0) / Math.max(.01, A[2] - z0); tx = xE + t * (cx - xE); ty = yE + t * (yR - yE); }
        else if (z > B[2]) { const t = (z1 - z) / Math.max(.01, z1 - B[2]); tx = xE + t * (cx - xE); ty = yE + t * (yR - yE); }
        if (Math.abs(tx - xE) < .12) continue;
        rod(seamKey, [xE + side * .01, yE + .022, z], [tx, ty + .022, z], .019, .015, 4);
      }
    }
  };
  hip(roofY(-5.05, 4.25, -6.68, .46, 7.02, 9.38, 'x'));
  // roof hatch / raised skylight on the front slope
  const hy = z => 7.02 + 2.36 * (.46 - z) / 3.57;
  const hatch = [[-.3, -.95], [.68, -.95], [.68, -2.15], [-.3, -2.15]];
  const hTop = [.30, .30, .46, .46];
  quad(dark, [hatch[0][0], hy(hatch[0][1]) + .03, hatch[0][1]], [hatch[1][0], hy(hatch[1][1]) + .03, hatch[1][1]],
    [hatch[2][0], hy(hatch[2][1]) + .03, hatch[2][1]], [hatch[3][0], hy(hatch[3][1]) + .03, hatch[3][1]]);
  for (let i = 0; i < 4; i++) {
    const p = hatch[i], q = hatch[(i + 1) % 4];
    const p0 = [p[0], hy(p[1]) + .01, p[1]], q0 = [q[0], hy(q[1]) + .01, q[1]];
    const p1 = [p[0], p0[1] + hTop[i], p[1]], q1 = [q[0], q0[1] + hTop[(i + 1) % 4], q[1]];
    quad('metal:#7f7d73', p0, q0, q1, p1);
    rod('metal:#98968b', p1, q1, .023, .023, 4);
  }
  // eave flashing plates around hatch
  box('metal:#77756c', .19, hy(-.95) + .01, -.955, 1.25, .025, .07);

  // ---------- RIGHT FLAT-ROOF SERVICE WING (x 3.8..6.5, z -0.12..-7.6) ----------
  const rX0 = 3.8, rX1 = 6.5, rC = 5.15, rF = -.12, rB = -7.6, rT = -.28;
  box(brick, rX0 + .16, 0, (rF + rB) / 2, .32, 5.95, rF - rB);
  box(brick, rX1 - .16, 0, (rF + rB) / 2, .32, 5.95, rF - rB);
  box(brick, rC, 0, rB + .16, rX1 - rX0 - .30, 5.95, .32);
  // front wall segments with two window bays
  box(brick, rC, 0, rT, 2.7, 1.20, .32);
  box(brick, rC, 2.85, rT, 2.7, 1.15, .32);
  box(brick, rC, 5.65, rT, 2.7, .30, .32);
  box(brick, (rX0 + 4.23) / 2, 1.20, rT, 4.23 - rX0, 4.45, .32);
  box(brick, (5.01 + 5.29) / 2, 1.20, rT, .28, 4.45, .32);
  box(brick, (6.07 + rX1) / 2, 1.20, rT, rX1 - 6.07, 4.45, .32);
  for (const cx of [4.62, 5.68]) {
    win(cx, 1.20, .78, 1.65, { zf: rF - .10, cols: 2, tcols: 2, transom: .31, glass: [null, glassC], tglass: [glassB, null] });
    win(cx, 4.00, .78, 1.65, { zf: rF - .10, cols: 2, tcols: 2, transom: .32, glass: [glassB, null], tglass: [null, glassC] });
  }
  // wing cornice, parapet and roof terrace (stepped lower than the main eave)
  box(brickL, rC, 5.91, rF - .02, 2.7, .08, .08);
  for (let i = 0; i < 8; i++) box(brickL, rX0 + .18 + i * .31, 5.99, rF - .02, .14, .10, .10);
  box(brickL, rC, 6.10, rF - .05, 2.70, .13, .22);
  box('concrete:#b9aa8d', rC, 6.12, (rF + rB) / 2, 2.64, .12, rF - rB - .08);
  b.floor('concrete:#b3a487', rC, (rF + rB) / 2, 2.42, 6.95, 6.245);
  box(brick, rC, 6.22, rF - .02, 2.7, .36, .18);
  box(brick, rC, 6.22, rB + .09, 2.7, .36, .18);
  box(brick, rX1 - .09, 6.22, (rF + rB) / 2, .18, .36, rF - rB);
  box(brick, rX0 + .09, 6.22, (rF + rB) / 2, .18, .36, rF - rB);
  box('concrete:#c4b598', rC, 6.58, rF - .02, 2.68, .055, .23);
  box('concrete:#c4b598', rC, 6.58, rB + .09, 2.68, .055, .23);
  box('concrete:#c4b598', rX1 - .115, 6.58, (rF + rB) / 2, .23, .055, rF - rB);
  // rooftop stair bulkhead with old double wooden door
  const bx = 5.56, bz = -3.6, bY = 6.245;
  box('brick:#b29462', bx, bY, bz, 1.38, 1.98, 1.62);
  box('plaster:#bfae8e', bx - .16, bY + .10, bz + .815, .95, 1.68, .018);
  box('concrete:#b6a789', bx, bY + 1.96, bz, 1.58, .13, 1.82);
  box('concrete:#c4b598', bx, bY + 2.08, bz + .82, 1.70, .07, .18);
  const doorZ = bz + .84;
  box('wood:#6e5336', bx, bY + .06, doorZ, 1.05, 1.80, .08);
  for (const s of [-1, 1]) {
    const dx = bx + s * .25;
    box('wood:#8a6b48', dx, bY + .10, doorZ + .045, .44, 1.71, .035);
    for (const yy of [bY + .26, bY + .84]) box('wood:#745839', dx, yy, doorZ + .068, .31, .42, .025);
    box('metal:#4e463c', dx + s * .17, bY + .93, doorZ + .085, .035, .14, .04);
  }
  box('wood:#5a452f', bx, bY + .06, doorZ + .07, .035, 1.76, .045);
  box('wood:#5a452f', bx, bY + 1.78, doorZ + .05, 1.12, .09, .08);
  // roof vent box and small pipe
  box('plaster:#c1b193', 4.45, bY, -2.15, .54, .42, .54);
  box('concrete:#c9bca0', 4.45, bY + .42, -2.15, .68, .07, .68);
  rod('metal:#6d6b62', [4.2, bY, -1.55], [4.2, bY + .70, -1.55], .045, .045, 5);

  // ---------- REAR-LEFT LOWER HIP ANNEX (x -6.3..-4.6, z -1.6..-7.4) ----------
  const aX0 = -6.3, aX1 = -4.6, aC = -5.45, aF = -1.6, aB = -7.4, aT = -1.76;
  box(brick, aX0 + .16, 0, (aF + aB) / 2, .32, 5.35, aF - aB);
  box(brick, aC, 0, aB + .16, aX1 - aX0 - .30, 5.35, .32);
  box(brick, aX1 - .16, 0, (aF + aB) / 2, .32, 5.35, aF - aB);
  // front wall around upper boarded opening and lower window
  box(brick, aC, 0, aT, 1.7, 1.15, .32);
  box(brick, aC, 2.55, aT, 1.7, .90, .32);
  box(brick, aC, 5.0, aT, 1.7, .35, .32);
  box(brick, -6.3 + .22, 1.15, aT, .44, 1.40, .32);
  box(brick, -4.6 - .22, 1.15, aT, .44, 1.40, .32);
  box(brick, -6.3 + .18, 3.45, aT, .36, 1.55, .32);
  box(brick, -4.6 - .18, 3.45, aT, .36, 1.55, .32);
  // upper boarded opening (plywood + battens)
  box(dark, aC, 3.42, aF - .18, .98, 1.60, .05);
  box(brickL, aC, 3.35, aF - .04, 1.26, .11, .10);
  box(brickL, aC, 5.00, aF - .03, 1.30, .12, .12);
  box(ply, aC - .24, 3.48, aF - .09, .45, 1.47, .035);
  box('wood:#6e563c', aC + .24, 3.48, aF - .09, .45, 1.47, .035);
  for (const yy of [3.74, 4.16, 4.58, 4.92]) box('wood:#584531', aC, yy, aF - .06, .90, .07, .03);
  // lower window with timber frame and boards
  box(dark, aC, 1.15, aF - .20, .84, 1.42, .05);
  box(fkD, aC - .35, 1.17, aF - .10, .07, 1.36, .07);
  box(fkD, aC + .35, 1.17, aF - .10, .07, 1.36, .07);
  box(fk, aC, 1.17, aF - .10, .74, .07, .07);
  box(fk, aC, 2.49, aF - .10, .74, .07, .07);
  box('wood:#8a6f4c', aC - .14, 1.22, aF - .14, .28, 1.28, .03);
  quad(glassB, [aC + .02, 1.28, aF - .13], [aC + .31, 1.28, aF - .13], [aC + .31, 2.42, aF - .13], [aC + .02, 2.42, aF - .13]);
  box(brickL, aC, 1.05, aF - .03, 1.10, .11, .16);
  box(brickL, aC, 2.55, aF - .02, 1.16, .13, .12);
  // annex cornice and roof
  for (let i = 0; i < 6; i++) box(brickL, aX0 + .16 + i * .28, 5.22, aF - .02, .14, .10, .10);
  box(brickL, aC, 5.20, aF - .04, 1.74, .12, .15);
  hip(roofY(-6.48, -4.45, -7.68, -1.30, 5.35, 7.05, 'z'), zinc, zincD, true, .55);
  // leaning timber poles against the annex front
  for (let i = 0; i < 5; i++) {
    const x = -5.02 + i * .075;
    rod(i % 2 ? 'wood:#a8875b' : 'wood:#8f724d', [x, .04, -1.30], [x + .025, 3.25 - i * .12, -1.58], .024, .021, 4);
  }

  // subtle lime/dirt wash and mortar repair patches on the brick base
  for (const [x, y, w, h] of [[-4.2, .08, .85, .16], [1.2, .06, 1.1, .12], [3.15, .12, .55, .24], [-1.62, 4.55, .24, .45]]) {
    box('brick:#a18355', x, y, .006, w, h, .012);
  }
  // low brick plinth step at the semi-basement door
  box('stone:#7f786b', -.4, 0, -.14, 1.42, .08, .42);
}
