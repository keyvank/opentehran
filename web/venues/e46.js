// Razi Apartment Hotel (هتل آپارتمان رازی), Enghelab St at Razi St, Tehran.
// Frontage reconstructed from eghamat24 Tehran-Razi-03 (snow), 08 (night), 09 (day)
// and ground-floor lobby from Tehran-Razi-05; room photos 01,02,06,07,10-14 used for palette only.
export const venue = {
  name: 'Razi Apartment Hotel',
  fa: 'هتل آپارتمان رازی',
  photos: ['https://www.eghamat24.com/TehranHotels/RaziHotel.html'], // Tehran-Razi-03/05/08/09 architectural views + 01,02,06,07,10-14 rooms
  observed: 'Matched roster e46 هتل آپارتمان رازی to eghamat24 Razi Apartment Hotel, Enghelab St, east side Daneshjou Park, corner of Razi St No. 91 (7 floors, 59 rooms, opened 1379 / renovated 1394). Facade photos show a tall left blue-grey fin carrying a white vertical blade sign with stacked dark RAZI HOTEL APT lettering and a dark lower panel with Persian هتل; a lower left wing with bright white spandrels and two-bay ribbons; a taller main right block of blue-grey metal spandrels and dark teal ribbon glazing with dark mullions, a few pale/red curtains and two open hopper panes; a dark blue-grey parapet with white Persian lettering هتل آپارتمان رازی and a row of seven black spotlights; a narrow white vertical RAZI HOTEL APARTMENT strip over the right block; a red square رازی plaque on the left wing; and a warm glass ground-floor entrance/lobby under a metal canopy. Lobby photo 05 shows a salmon-orange coffered ceiling, teal-green cove band with white moldings, dark horizontal wood-slat wall, colorful abstract painting and wood-framed portrait of a seated woman in red with a red caption strip, dark stone planter with peace lilies and blue fairy lights, black vertical posts, orange-red dining chairs and pale tables, a glossy oxblood leather sofa back, a white square column with classical stepped capital, and an opening to a dining alcove with wood wainscot and white-clothed table.',
  estimated: 'Dimensions (11.4 x 10 m, 7 storeys compressed to ~20.6 m), exact bay spacing, unseen far-right glazing and interior plan are estimated from photo proportions and a 390 px contact sheet plus the 596 px facade view. The rear, side returns, upper-floor rooms (red patterned bedspreads, dark red curtains, wood headboards, crystal chandeliers seen in room photos) and unobserved lobby furniture are not built in detail. Portrait and abstract artwork are simplified original geometry; blade/strip Latin letters are handcrafted geometric strokes approximating the photographed sign font. Neighbouring brick building, street trees, pavement and night-only red neon effects are omitted. No verified Balad token photo set existed for the hotel itself; the eghamat24 gallery is the verified photo source.',
  width: 11.4, depth: 10.0, entry: -3.35,
  eye: [0.25, 14.5, 0.40], aim: [0.1, 0],
  solids: [
    [-4.92, -5.0, 0.78, 5.0], [1.55, -5.0, 4.15, 5.0],
    [0, -9.9, 5.7, 0.1], [-3.35, -4.05, 1.02, 0.12],
  ],
};

export function draw(b, sign) {
  const box = (...a) => b.box(...a);
  const quad = (...a) => b.quad(...a);
  const rod = (k, A, B, r = .02, r2 = r, n = 7) => b.rod(k, A, B, r, r2, n);
  const { sin, cos, PI } = Math;

  // ---- geometric stroke alphabet for the photographed vertical Latin signs ----
  const G = {
    R: [[0,0,0,1],[0,1,.7,1],[.7,1,.7,.52],[0,.52,.7,.52],[.35,.52,.84,0]],
    A: [[0,0,.42,1],[.42,1,.84,0],[.17,.36,.67,.36]],
    Z: [[0,1,.8,1],[.8,1,0,0],[0,0,.8,0]],
    I: [[.4,0,.4,1]],
    H: [[0,0,0,1],[.8,0,.8,1],[0,.5,.8,.5]],
    O: [[0,0,0,1],[0,1,.8,1],[.8,1,.8,0],[.8,0,0,0]],
    T: [[0,1,.86,1],[.43,1,.43,0]],
    E: [[0,0,0,1],[0,1,.75,1],[0,.5,.62,.5],[0,0,.75,0]],
    L: [[0,0,0,1],[0,0,.72,0]],
    P: [[0,0,0,1],[0,1,.7,1],[.7,1,.7,.48],[.7,.48,0,.48]],
    M: [[0,0,0,1],[0,1,.45,.45],[.45,.45,.9,1],[.9,1,.9,0]],
    N: [[0,0,0,1],[0,1,.8,0],[.8,0,.8,1]],
  };
  const stroke = (x1, y1, x2, y2, t, z, k) => {
    const dx = x2 - x1, dy = y2 - y1, l = Math.hypot(dx, dy) || 1;
    const nx = -dy / l * t / 2, ny = dx / l * t / 2;
    quad(k, [x1+nx,y1+ny,z], [x2+nx,y2+ny,z], [x2-nx,y2-ny,z], [x1-nx,y1-ny,z]);
  };
  const letter = (ch, cx, top, w, h, t, z, k) => {
    for (const [u1,v1,u2,v2] of G[ch] || []) {
      const ax = cx + (u1-.4)*w, ay = top - (1-v1)*h;
      const bx = cx + (u2-.4)*w, by = top - (1-v2)*h;
      stroke(ax, ay, bx, by, t, z, k);
    }
  };
  const stack = (text, cx, yTop, pitch, w, h, t, z, k, gaps = {}) => {
    let y = yTop;
    for (let i = 0; i < text.length; i++) {
      if (gaps[i]) y -= gaps[i];
      if (text[i] !== ' ') letter(text[i], cx, y, w, h, t, z, k);
      y -= pitch;
    }
  };

  // ---- body mass, stepped roof and floor slab ----
  box('stone:#55585a', 0, -.20, -5.0, 11.4, .20, 10.0);
  box('concrete:#8b9293', -3.55, 0, -7.1, 4.30, 18.75, 5.8);   // left/rear mass
  box('concrete:#8b9293', 2.04, 0, -7.1, 7.25, 20.55, 5.8);    // taller right/rear mass
  box('concrete:#8b9293', -2.95, 3.1, -2.2, 2.80, 15.65, 4.0); // left wing upper
  box('concrete:#8b9293', 2.075, 3.1, -2.2, 7.25, 17.45, 4.0); // right block upper
  box('plaster:#e1d0b8', -4.32, 0, -2.2, .10, 2.9, 3.8);       // lobby left wall
  box('plaster:#e1d0b8', 5.44, 0, -2.2, .12, 2.9, 3.8);        // dining right wall

  // ---- upper facade: left white wing and right blue-grey block ----
  const xcL = -2.95, wL = 2.80, xcR = 2.075, wR = 7.25;
  const floorY = i => 3.1 + i * 2.45;
  const mullL = [-4.31, -2.95, -1.59];
  const mullR = [-1.51, -0.32, 0.89, 2.10, 3.31, 4.52, 5.66];
  for (let i = 0; i < 6; i++) {
    const y = floorY(i), gy = y + 1.28;
    // pale left spandrel with thin panel joint and shadow reveal
    box('metal:#e2e5df', xcL, y, -.04, wL - .02, 1.28, .20);
    box('metal:#c2c8c2', xcL, y + .62, .061, wL - .02, .016, .008);
    box('metal:#9da5a2', xcL, y + 1.245, -.037, wL - .02, .035, .205);
    // blue-grey right spandrel with vertical panel seams
    box('metal:#94a5ae', xcR, y, -.04, wR - .02, 1.28, .20);
    for (let j = 0; j < 6; j++)
      box('metal:#7c8e97', -1.52 + j * 1.21, y + .03, .061, .014, 1.22, .008);
    box('metal:#667983', xcR, y + 1.245, -.037, wR - .02, .035, .205);
    // dark teal ribbon glazing, recessed behind spandrel face
    for (const [cx, ww] of [[xcL, wL], [xcR, wR]]) {
      box('plaster:#11262e', cx, gy, -.16, ww - .02, 1.10, .06);
      box('glass:#356a79', cx, gy, -.08, ww - .05, 1.10, .03);
    }
    // mullions and rails
    for (const x of mullL) box('metal:#22292d', x, gy, -.04, .055, 1.10, .05);
    for (const x of mullR) box('metal:#22292d', x, gy, -.04, .06, 1.10, .05);
    for (const [cx, ww] of [[xcL, wL], [xcR, wR]]) {
      box('metal:#22292d', cx, gy, -.04, ww - .03, .045, .05);
      box('metal:#22292d', cx, gy + 1.055, -.04, ww - .03, .045, .05);
    }
  }
  // selected blinds / curtains behind the glazing
  const curtains = [
    [0,1,'#d8c7aa'],[1,0,'#813a36'],[2,3,'#d6c4a5'],[3,4,'#b34a42'],
    [4,1,'#d8c6a7'],[5,2,'#d1bfa1'],[2,5,'#c8b496'],[4,3,'#8b3c38'],
  ];
  for (const [fi, bi, col] of curtains) {
    const x = -0.925 + bi * 1.21, y = floorY(fi) + 1.32;
    box(col, x - .08, y, -.112, .44, .92, .012);
  }
  // two outward-tilted hopper panes visible in daylight facade photo
  for (const [fi, bi] of [[3,3],[4,1]]) {
    const x = -0.925 + bi * 1.21, y = floorY(fi) + 1.82;
    quad('glass:#56828d', [x-.27,y,-.06], [x+.27,y,-.06], [x+.23,y+.34,.14], [x-.23,y+.34,.14]);
    rod('metal:#1f272b', [x-.27,y,-.06], [x-.23,y+.34,.14], .013);
    rod('metal:#1f272b', [x+.27,y,-.06], [x+.23,y+.34,.14], .013);
  }
  // vertical seam between the two facade planes
  box('metal:#4b5b64', -1.55, 3.1, -.01, .09, 17.45, .16);

  // ---- stepped parapets, roof cap and Persian roof sign ----
  box('metal:#d6dad4', xcL, 17.8, -.04, wL - .02, .62, .20);
  box('plaster:#eff1ed', xcL, 18.42, -.04, wL + .06, .10, .28); // snowy pale ledge
  box('metal:#435864', xcR, 17.8, -.04, wR - .02, 2.75, .20);
  for (let j = 0; j < 8; j++)
    box('metal:#30434e', -1.50 + j * 1.0, 17.82, .061, .016, 2.70, .008);
  box('metal:#30434e', xcR, 18.92, .061, wR - .02, .02, .008);
  box('metal:#dfe3df', xcR, 20.55, -.02, wR + .18, .10, .34);
  sign(1.72, 19.88, .08, 5.05, .78, 'هتل آپارتمان رازی', '', 'transparent', '#eff1ea', 0);
  // seven black floodlights along the parapet, aimed down at the lettering
  box('metal:#2a3236', 1.90, 20.68, .22, 5.7, .035, .05);
  for (let i = 0; i < 7; i++) {
    const x = -0.55 + i * .82;
    rod('metal:#20262a', [x,20.65,.22], [x,21.04,.32], .024);
    box('metal:#191e21', x, 20.99, .32, .15, .10, .20);
    box('glow:#d8ddcc', x, 20.985, .43, .10, .055, .012);
  }
  // slim roof mast and right rooftop frame
  rod('metal:#70797b', [-5.0,21.88,-.02], [-5.0,22.65,-.02], .018);
  rod('metal:#70797b', [-5.12,22.45,-.02], [-4.88,22.45,-.02], .012);
  box('metal:#7f8b8e', 4.75, 20.65, -1.2, 1.0, .55, .8);
  rod('metal:#596366', [4.45,21.20,-1.2], [5.05,21.20,-1.2], .015);

  // ---- left projecting blade tower and vertical RAZI HOTEL APT sign ----
  box('metal:#75858e', -5.025, 0, -.17, 1.35, 21.65, .34);
  for (let y = 2.4; y < 21.4; y += 2.45)
    box('metal:#5c6c75', -5.025, y, .003, 1.33, .025, .008);
  box('metal:#5c6c75', -5.45, 0, .003, .015, 21.5, .008);
  box('metal:#5c6c75', -4.60, 0, .003, .015, 21.5, .008);
  box('metal:#d5d9d5', -5.025, 21.65, -.17, 1.43, .22, .44);
  // white sign panel, dark lower هتل panel, handcrafted dark letters
  box('metal:#f0f1ec', -5.025, 6.05, .028, .88, 12.0, .05);
  box('metal:#aeb5b3', -5.025, 6.03, .056, .90, .035, .008);
  box('metal:#2b3237', -5.025, 4.35, .028, .88, 1.50, .05);
  sign(-5.025, 5.10, .056, .78, 1.12, 'هتل', '', '#2b3237', '#f4f1e6', 0);
  stack('RAZIHOTELAPT', -5.025, 17.55, .90, .58, .60, .085, .057, 'metal:#252b2e', {4:.24, 9:.24});

  // ---- narrow white vertical RAZI HOTEL APARTMENT strip on right block ----
  box('metal:#eef0ec', 1.55, 8.15, .045, .62, 9.60, .12);
  box('metal:#b2b9b6', 1.55, 8.14, .108, .64, .03, .01);
  stack('RAZI HOTEL APARTMENT', 1.55, 17.42, .47, .34, .30, .032, .11, 'metal:#2a3034');
  // red رازی plaque on the left wing top spandrel
  sign(-3.82, 16.02, .075, .44, .44, 'رازی', '', '#9f1e27', '#f7ece0', 0);

  // ================= GROUND FLOOR / ENTRANCE =================
  // dark stone plinth, header band, piers and framed glass lobby frontage
  box('stone:#4b4f52', 1.63, 0, -.11, 8.12, .34, .20);
  box('metal:#3b484f', 1.63, 2.76, -.11, 8.12, .34, .22);
  for (const [x, w] of [[-2.36,.30],[-2.10,.10],[2.50,.26],[5.36,.50]])
    box('stone:#595d5e', x, 0, -.11, w, 3.1, .22);
  const gz = -.11;
  box('glass:#bfd4d5', .12, .35, gz, 4.36, 2.40, .025);   // main lobby window
  box('glass:#bfd4d5', 3.78, .35, gz, 2.58, 2.40, .025);  // dining alcove window
  for (const [x0, x1, mids] of [[-2.05, 2.35, [-.67,.88]], [2.62, 5.12, [3.87]]]) {
    for (const x of [x0, x1, ...mids])
      box('metal:#232a2e', x, .35, -.05, .06, 2.40, .10);
    box('metal:#232a2e', (x0+x1)/2, .33, -.05, x1-x0+.06, .07, .10);
    box('metal:#232a2e', (x0+x1)/2, 2.71, -.05, x1-x0+.06, .07, .10);
  }
  // entry portal: black frame, double glass door, transom, steel pull handles
  const dx = -3.35, dz = -.10;
  box('metal:#1e262a', -4.22, 0, -.10, .14, 2.90, .20);
  box('metal:#1e262a', -2.48, 0, -.10, .14, 2.90, .20);
  box('metal:#1e262a', dx, 2.58, -.10, 1.88, .30, .20);
  box('metal:#1e262a', dx, 2.50, -.09, 1.72, .05, .22);
  box('metal:#1e262a', dx, 2.72, dz, 1.72, .16, .025); // transom glass frame strip
  box('glass:#ead3b6', dx, .08, dz, 1.60, 2.44, .028);
  for (const x of [-4.16,-3.38,-3.32,-2.54])
    box('metal:#20272b', x, .06, dz, .055, 2.50, .065);
  for (const x of [-3.74,-2.94]) {
    box('metal:#20272b', x, .06, dz, .74, .10, .065);
    box('metal:#20272b', x, 2.47, dz, .74, .07, .065);
    box('metal:#20272b', x, 1.06, dz, .74, .035, .06);
  }
  for (const x of [-3.42,-3.28]) {
    rod('metal:#c8c3b2', [x,.95,-.03], [x,1.52,-.03], .018);
    rod('metal:#c8c3b2', [x,1.08,-.07], [x,1.08,-.03], .01);
    rod('metal:#c8c3b2', [x,1.40,-.07], [x,1.40,-.03], .01);
  }
  box('stone:#676a6b', dx, 0, -.12, 1.90, .035, .22); // threshold step
  box('#3c3834', dx, .012, -.72, 1.30, .008, .80);  // dark entry mat
  // projecting metal canopy, light fascia and entrance sign
  box('metal:#354248', dx, 2.95, .35, 2.60, .14, 1.05);
  box('metal:#c7cbc6', dx, 2.93, .86, 2.62, .055, .04);
  for (const x of [-4.30,-3.66,-3.04,-2.40])
    b.disc('glow:#ffe2b0', x, .38, 2.94, .065, .065, .012, 12);
  sign(dx, 3.015, .905, 2.10, .26, 'هتل آپارتمان رازی', '', '#2a353c', '#f6eedb', 0);

  // ================= LOBBY INTERIOR (photo 05) =================
  b.floor('tile:#ccbea7', .55, -2.2, 9.7, 3.85, .006);
  box('plaster:#b97a60', .55, 2.86, -2.17, 9.75, .10, 3.85); // warm salmon ceiling
  // coffered ceiling beams and warm recessed panels
  for (const x of [-3.4,-2.0,-.6,.8,2.2,3.6,4.9])
    box('plaster:#965b47', x, 2.79, -2.17, .055, .075, 3.80);
  for (const z of [-.65,-1.55,-2.45,-3.35])
    box('plaster:#965b47', .55, 2.79, z, 9.55, .075, .055);
  for (const x of [-2.7,-1.3,.1,1.5,2.9,4.25])
    for (const z of [-1.10,-2.00,-2.90])
      box('glow:#ffbe82', x, 2.835, z, .66, .02, .52);
  box('plaster:#4d9e83', -.9, 2.46, -3.885, 6.65, .20, .05); // teal cove band
  box('plaster:#f0e8dc', -.9, 2.405, -3.87, 6.68, .055, .06);
  box('plaster:#f0e8dc', -.9, 2.66, -3.87, 6.68, .055, .06);

  // lobby back wall and dark horizontal wood-slat panelling
  box('plaster:#e6d4bc', -.9, 0, -3.95, 6.75, 2.86, .10);
  for (let k = 0; k < 10; k++)
    box(k % 2 ? 'wood:#6b4328' : 'wood:#5e3a22', -1.65, 1.10 + k * .132, -3.865, 4.0, .112, .05);
  box('wood:#4e301d', -3.68, 1.08, -3.86, .06, 1.34, .06);
  box('wood:#4e301d', .38, 1.08, -3.86, .06, 1.34, .06);

  // left abstract painting: wood frame and multicoloured mosaic blocks
  const ax = -3.08, ay = 1.90, aw = .94, ah = .94, fz = -3.79;
  for (const [x, y, w, h] of [[ax-aw/2+.035, ay, .07, ah],[ax+aw/2-.035, ay, .07, ah],[ax, ay-ah/2+.035, aw-.14, .07],[ax, ay+ah/2-.035, aw-.14, .07]])
    box('wood:#7a4827', x, y - h/2, fz, w, h, .07);
  box('#d7c8a9', ax, ay-.405, -3.805, .80, .81, .025);
  const patches = [
    ['#b23b3b',-.26,.08,.22,.30],['#d8803a',.02,.22,.20,.15],['#2e7f86',.20,-.02,.16,.27],
    ['#e6d5b4',-.28,-.22,.24,.17],['#2b333a',.01,-.23,.28,.22],['#d8b24a',.27,.25,.11,.12],
    ['#8d3a52',-.05,.00,.16,.18],['#e9b464',.29,-.24,.13,.18],['#4f6c7a',-.30,-.02,.12,.15],
  ];
  for (const [col, ox, oy, w, h] of patches)
    box(col, ax + ox, ay + oy - h/2, -3.786, w, h, .008);

  // central wood-framed portrait of seated woman in red with caption strip
  const px = -1.86, py = 1.87, pw = .74, ph = 1.10;
  for (const [x, y, w, h] of [[px-pw/2+.033, py, .066, ph],[px+pw/2-.033, py, .066, ph],[px, py-ph/2+.033, pw-.13, .066],[px, py+ph/2-.033, pw-.13, .066]])
    box('wood:#7c4a27', x, y - h/2, fz, w, h, .07);
  box('#c8d0cd', px, py-.50, -3.805, .61, .97, .025);
  box('#586b6d', px+.17, py+.25, -3.789, .20, .26, .006);
  b.ball('fabric:#9a3334', px-.02, py+.07, -3.79, .125, .22, .045, 10);   // red dress torso
  box('fabric:#8e2f31', px-.02, py-.23, -3.79, .34, .30, .045);            // seated skirt
  box('fabric:#d7cfbc', px-.02, py-.22, -3.765, .17, .27, .012);           // white apron
  box('#d59a7d', px-.19, py+.05, -3.775, .07, .20, .03);                   // arm
  b.ball('#d59a7d', px-.02, py+.295, -3.772, .075, .09, .04, 10);          // face
  b.ball('wood:#3a2a20', px-.02, py+.325, -3.784, .12, .14, .04, 10);      // dark hair
  box('#a83445', px-.02, py-.48, -3.782, .61, .085, .012);                 // red caption band
  box('#e8ddc9', px-.06, py-.455, -3.771, .30, .012, .004);
  box('#e8ddc9', px+.20, py-.455, -3.771, .10, .012, .004);
  box('#e5dfd1', px+.215, py-.17, -3.78, .14, .20, .035);                  // tablecloth
  b.ball('#c23e45', px+.20, py+.10, -3.76, .055, .055, .035, 8);
  b.ball('#e4a13e', px+.25, py+.06, -3.76, .045, .045, .035, 8);
  b.ball('#c23e45', px+.16, py+.04, -3.76, .045, .045, .035, 8);

  // stone planter with peace lilies, carved sphere and blue fairy lights
  box('stone:#3b4042', -2.20, 0, -2.50, 3.40, .58, .55);
  box('stone:#5d6366', -2.20, .58, -2.50, 3.48, .06, .63);
  b.disc('stone:#484c4e', -3.52, -2.48, .64, .10, .10, .05, 12);
  b.ball('wood:#3a2518', -3.52, .86, -2.48, .20, .19, .19, 10);
  const leaf = (x, z, a, l, w, k) => {
    const c = cos(a), s = sin(a);
    quad(k, [x,.64,z],
      [x+c*l*.5 - s*w, .64+l*.46, z+s*l*.5 + c*w],
      [x+c*l, .64+l*.36, z+s*l], [x+c*l*.5 + s*w, .64+l*.46, z+s*l*.5 - c*w]);
  };
  const leaves = [
    [-2.95,-2.46,-1.10,.50,.10,'plaster:#3e7b3e'],[-2.88,-2.42,-.50,.44,.09,'plaster:#5b9852'],
    [-2.50,-2.48,-1.35,.56,.11,'plaster:#3e7b3e'],[-2.42,-2.42,-.20,.42,.09,'plaster:#5b9852'],
    [-2.05,-2.46,-1.15,.48,.10,'plaster:#3e7b3e'],[-1.98,-2.41,.35,.45,.09,'plaster:#5b9852'],
    [-1.58,-2.47,-1.30,.52,.10,'plaster:#3e7b3e'],[-1.50,-2.42,-.35,.43,.09,'plaster:#5b9852'],
    [-1.12,-2.46,-1.05,.46,.10,'plaster:#3e7b3e'],[-.78,-2.45,.25,.40,.09,'plaster:#5b9852'],
  ];
  for (const l of leaves) leaf(...l);
  for (const x of [-3.02,-2.64,-2.15,-1.72,-1.28,-.86])
    box('glow:#67b6ff', x, .63, -2.20, .032, .032, .032);
  for (const x of [-3.68,-2.50,-1.20,-.58])
    rod('metal:#1b1e20', [x,.64,-2.78], [x,2.44,-2.78], .016);

  // orange-red dining chairs and pale tables between planter and slat wall
  for (const [tx, tz] of [[-2.78,-3.28],[-1.43,-3.28]]) {
    box('#e7dcc7', tx, .72, tz, .86, .045, .56);
    box('metal:#4a4743', tx, .05, tz, .08, .68, .08);
    box('metal:#4a4743', tx, .02, tz, .46, .04, .34);
  }
  const chair = (x, z) => {
    box('fabric:#c25a43', x, .44, z, .42, .06, .42);
    box('fabric:#b74e39', x, .50, z-.20, .42, .46, .075);
    for (const sx of [-1,1]) for (const sz of [-1,1])
      rod('metal:#2a2623', [x+sx*.17,.02,z+sz*.17], [x+sx*.17,.44,z+sz*.17], .018);
  };
  chair(-3.05, -3.56); chair(-2.30, -3.56); chair(-1.72, -3.04); chair(-1.05, -3.56);

  // glossy oxblood leather sofa (back toward street glazing)
  box('stone:#5c211d', .75, .08, -1.05, 2.50, .35, .85);
  box('stone:#742a24', .75, .43, -1.22, 2.36, .14, .55);
  box('stone:#6b2620', .75, .50, -.78, 2.42, .46, .16);
  rod('stone:#7c2e27', [-.45,.96,-.78], [1.95,.96,-.78], .075, .075, 8);
  rod('stone:#712820', [-.45,.72,-1.10], [-.45,.72,-.60], .065, .065, 8);
  rod('stone:#712820', [1.95,.72,-1.10], [1.95,.72,-.60], .065, .065, 8);
  for (const x of [.15,.75,1.40]) box('stone:#581f1b', x, .58, -.855, .018, .33, .015);

  // white square column with classical stepped capital and base
  const column = (x, z) => {
    box('plaster:#dfd3c2', x, 0, z, .58, .14, .58);
    box('plaster:#e7ddd0', x, .14, z, .40, 2.28, .40);
    box('plaster:#e2d6c6', x, 2.42, z, .48, .08, .48);
    box('plaster:#ece2d4', x, 2.50, z, .58, .10, .58);
    box('plaster:#e2d6c6', x, 2.60, z, .66, .11, .66);
    box('plaster:#dfd3c2', x, 2.71, z, .52, .13, .52);
  };
  column(1.55, -1.95); column(2.62, -1.75);

  // right dining alcove: wood wainscot, teal band, white-clothed table, chairs
  box('plaster:#ead6ba', 4.02, 0, -3.68, 2.95, 2.86, .12);
  box('wood:#9f5a38', 4.02, 0, -3.61, 2.95, 1.25, .06);
  box('wood:#7f452b', 4.02, 1.20, -3.575, 2.98, .06, .04);
  box('plaster:#5da587', 4.02, 2.46, -3.61, 2.95, .20, .05);
  box('plaster:#f0e8dc', 4.02, 2.405, -3.60, 2.98, .055, .06);
  box('plaster:#f0e8dc', 4.02, 2.66, -3.60, 2.98, .055, .06);
  box('#e9e3d6', 4.02, .73, -2.55, .98, .055, .78);
  box('#e9e3d6', 4.02, .56, -2.55, .88, .20, .68);
  box('metal:#4a4743', 4.02, .04, -2.55, .12, .54, .12);
  chair(3.48, -2.10); chair(4.56, -2.10); chair(4.02, -3.02);
  for (const x of [3.1,4.9]) box('glow:#ffd2a0', x, 2.83, -2.30, .55, .02, .55);

  // small facade utilities: right downpipe and left-wing drain joint
  rod('metal:#6c7678', [5.58,.05,-.01], [5.58,20.50,-.01], .035);
  box('metal:#6c7678', 5.58, 2.9, .005, .12, .08, .08);
  box('metal:#6c7678', 5.58, 12.8, .005, .12, .08, .08);
}
