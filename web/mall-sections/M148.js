// Tandis Center (Tajrish), Tehran — corner bay of the podium.
// Hamgardi place 20140819231, "تهران-مرکز-خرید-تندیس-62":
// https://cdn.hamgardi.com/Images/Place/20140731081/Main/Hamgardi_2557k79daEF.jpg
// Hamgardi "تهران-مرکز-خرید-تندیس-64":
// https://cdn.hamgardi.com/Images/Place/20140717211/Main/Hamgardi_2557eycxp3E.jpg
// Karnaval, Tandis Center:
// https://media.karnaval.ir/uploads/2019/03/atNTBqUQzgYLLaYn-1551870473396.jpg
export const section = {
  title: 'Tandis Center · corner glazing and Dior shopfront',
  fa: 'مرکز خرید تندیس · شیشه‌بندی گوشه و ویترین دیور',
  photos: [
    'https://cdn.hamgardi.com/Images/Place/20140731081/Main/Hamgardi_2557k79daEF.jpg',
    'https://cdn.hamgardi.com/Images/Place/20140717211/Main/Hamgardi_2557eycxp3E.jpg',
    'https://media.karnaval.ir/uploads/2019/03/atNTBqUQzgYLLaYn-1551870473396.jpg'
  ],
  observed: 'Hamgardi image 2557k79daEF shows the right-hand corner bay of the Tandis podium: a recessed, dark-tinted ribbon window above a white panelled spandrel, with small globe pendant lamps and curtains inside; a projecting pale stone block with a wide recessed horizontal window wrapped in a thick off-white surround; and, below, the Dior fascia over a tall two-pane shopfront of dark blue-grey glass. A yellow "50%" banner hangs in the neighbouring window to the left. The later Karnaval/Hamgardi views confirm the white panel cladding, pale blue curtains, globe lamps and blue-grey ribbon glazing.',
  estimated: 'Scaled from the shopfront and sign band. The 2014 corner photo is low resolution, so pane widths, mullion counts, stone-panel joints, the upper tower setbacks and the dim shop interior (plinths, shelving and stock silhouettes) are approximate. Tree reflections are represented by tinted transparent glass rather than mirrored scenery. The small Persian lettering beside "Dior" is not legible enough to reproduce and is omitted; the facade renovation between the two periods is reconciled to the corner bay shown.',
  camera: [-2.75, 2.4, 9.3], target: [0.35, 4.25, 0]
};

export function draw(b, sign) {
  const { sin, cos, PI } = Math;
  const offWhite = 'stone:#e6e2d8', cream = 'stone:#d7d1c4', warmPanel = 'metal:#dcd8ce';
  const paleStone = 'stone:#b9b2a4', stoneA = 'stone:#c0b9ac', stoneB = 'stone:#b2ab9e';
  const darkStone = 'stone:#8d867a', granite = 'stone:#6a665f', bronze = 'metal:#3d3933';
  const silver = 'metal:#c9c6bd', frame = 'metal:#8e918f', deep = '#1c1b19';
  const glassA = 'glass:#9bb4bc', glassB = 'glass:#86a1ac', glassDark = 'glass:#52666e';
  const glow = 'glow:#fff0cd', warm = 'glow:#e6c486';
  const box = (k,x,y,z,w,h,d) => b.box(k,x,y,z,w,h,d);
  const rod = (k,A,B,r=.035,n=6) => b.rod(k,A,B,r,r,n);
  const tileFace = (k,x,y,z,w,h,d=.05) => b.box(k,x,y,z,w,h,d);

  // --- street plane, kerb and stone paving ---
  b.floor('concrete:#4a4a49', 0, 7.0, 18, 5.4, -0.12);
  b.box('concrete:#8d8981', 0, -0.13, 5.45, 18, 0.17, 0.34);
  b.box('stone:#c3bdb0', 0, 0.04, 5.62, 18, 0.09, 0.05);
  for (let i = -6; i <= 6; i++) for (let j = 0; j < 7; j++) {
    const k = (i + 2 * j) % 3 === 0 ? 'stone:#bdb7ab' : (i + j) % 2 ? 'stone:#c9c3b7' : 'stone:#b6b0a4';
    b.floor(k, i * 1.24 + 0.62, 0.42 + j * 0.78, 1.22, 0.76, 0.0);
  }
  b.box(granite, 0, 0, 0.06, 10.7, 0.14, 0.12);

  // --- building massing and occluding shell ---
  box('concrete:#928d84', -1.65, 0, -4.05, 7.0, 11.8, 7.3);
  box('stone:#a49d90', -5.38, 0, -2.05, 0.26, 11.8, 4.1);
  box(paleStone, 1.82, 0, -2.1, 3.36, 10.3, 4.2);
  box(deep, -1.65, 0.42, -2.72, 6.95, 3.0, 0.12);
  box(deep, -1.65, 5.34, -2.7, 6.95, 1.9, 0.12);

  // --- ground floor: neighbouring window and Dior corner glazing ---
  // plinth and piers
  box(granite, -3.72, 0, 0.02, 2.98, 0.43, 0.26);
  box(paleStone, -2.39, 0, -0.02, 0.26, 3.38, 0.3);
  box(cream, -0.26, 0, -0.02, 0.32, 3.38, 0.3);
  box(paleStone, 1.76, 0, 0.02, 0.2, 3.38, 0.28);
  // left neighbour (dark window, 50% banner)
  box(deep, -3.72, 0.43, -0.34, 2.44, 2.93, 0.12);
  for (const s of [-1, 1]) box(bronze, -3.72 + s * 0.6, 0.46, -0.12, 0.06, 2.86, 0.1);
  box(bronze, -3.72, 0.43, -0.11, 2.46, 0.12, 0.16);
  box(bronze, -3.72, 3.25, -0.11, 2.46, 0.12, 0.16);
  const pane = (k,x0,x1,y0,y1,z=.0) => b.quad(k,[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]);
  pane(glassDark, -4.92, -2.52, 0.46, 3.3, -0.05);
  pane('glass:#617881', -4.91, -3.12, 0.48, 3.28, -0.04);
  pane('glass:#5b727c', -4.3, -2.53, 0.48, 3.28, -0.04);
  // dim forms in the 50% shop window
  for (let i = 0; i < 3; i++) {
    const x = -4.35 + i * 0.62;
    box('#23201d', x, 0.52, -0.27, 0.24, 0.8, 0.16);
    box('#4c4037', x, 1.32, -0.27, 0.22, 0.7, 0.14);
    box('#c9c2b2', x, 1.95, -0.27, 0.18, 0.26, 0.16);
  }
  box(warm, -4.9, 3.18, -0.18, 0.55, 0.05, 0.08);
  box(warm, -2.8, 3.18, -0.18, 0.5, 0.05, 0.08);
  // Dior bay: two tall panes, bronze frame, stone mullion pier
  box(deep, -0.45, 0.42, -0.56, 4.1, 2.96, 0.12);
  box('plaster:#4b4035', -0.45, 0.44, -2.5, 4.0, 2.92, 0.1);
  box('stone:#7c7164', -0.45, 0.44, -2.45, 4.0, 0.5, 0.4);
  box(bronze, -0.45, 0.43, -0.06, 4.06, 0.16, 0.18);
  box(bronze, -0.45, 3.18, -0.06, 4.06, 0.16, 0.18);
  for (const x of [-2.34, -0.4, -0.12, 1.64]) box(bronze, x, 0.48, -0.06, 0.075, 2.78, 0.16);
  box(frame, -1.37, 0.58, -0.06, 0.035, 2.64, 0.12);
  box(frame, 0.78, 0.58, -0.06, 0.035, 2.64, 0.12);
  pane(glassA, -2.3, -0.46, 0.58, 3.2, 0.01);
  pane(glassB, -0.08, 1.62, 0.58, 3.2, 0.01);
  // lit display walls, plinths and accessories behind the Dior glass
  for (const x of [-1.9, -0.72, 0.55, 1.32]) {
    box(warm, x, 0.65, -2.38, 0.12, 2.42, 0.06);
    box('plaster:#2d2823', x + 0.2, 0.6, -2.34, 0.32, 2.52, 0.08);
  }
  box(glow, -1.38, 3.08, -0.95, 1.75, 0.05, 0.12);
  box(glow, 0.76, 3.08, -0.95, 1.55, 0.05, 0.12);
  const plinth = (x,z,h=0.72) => {
    box('stone:#d9cfbe', x, 0.44, z, 0.52, h, 0.54);
    box('stone:#efe7d7', x, 0.44 + h, z, 0.56, 0.06, 0.58);
    box(glow, x, 0.48, z + 0.285, 0.42, 0.035, 0.02);
  };
  plinth(-1.62, -1.28, 0.56); plinth(-0.92, -1.8, 0.86); plinth(0.35, -1.25, 0.7); plinth(1.15, -1.82, 0.9);
  for (const [x,z,y] of [[-1.62,-1.28,1.06],[-0.92,-1.8,1.36],[0.35,-1.25,1.2],[1.15,-1.82,1.4]]) {
    box('#1f1b18', x, y, z, 0.28, 0.24, 0.12);
    box('#efe6d5', x, y + 0.24, z, 0.2, 0.05, 0.08);
    const h = [[x - 0.11, y + 0.29, z], [x - 0.11, y + 0.45, z], [x, y + 0.51, z], [x + 0.11, y + 0.45, z], [x + 0.11, y + 0.29, z]];
    for (let i = 1; i < h.length; i++) rod('metal:#bd9b55', h[i - 1], h[i], 0.012, 5);
  }
  box('metal:#a3906f', -1.95, 1.1, -0.7, 0.035, 1.4, 0.16);
  box('metal:#a3906f', 1.44, 0.9, -0.7, 0.035, 1.8, 0.16);
  for (const y of [1.2, 1.62, 2.04]) box('glass:#b9d0d4', -1.0, y, -1.7, 1.6, 0.035, 0.3);

  // --- sign band and Dior lettering ---
  box(offWhite, -1.72, 3.38, 0.08, 6.96, 0.74, 0.22);
  box(cream, -1.72, 3.35, 0.12, 7.0, 0.055, 0.3);
  box(cream, -1.72, 4.1, 0.12, 7.0, 0.06, 0.32);
  box('#aaa395', -1.72, 3.39, 0.2, 6.94, 0.015, 0.02);
  sign(0.28, 3.73, 0.2, 1.36, 0.38, '', 'Dior', 'transparent', '#2d2925');
  sign(-3.72, 2.06, -0.015, 0.74, 0.82, '', '50%', '#dfbb3e', '#2f2a1a');
  box('metal:#cdb24e', -2.86, 1.35, 0.03, 0.16, 1.4, 0.04);

  // --- projecting white panelled spandrel ---
  const spandrelY = 4.17, spandrelH = 1.08;
  box(deep, -1.72, spandrelY, -0.17, 6.96, spandrelH, 0.22);
  for (let i = 0; i < 6; i++) {
    const x0 = -5.2 + i * 1.16, k = i % 2 ? offWhite : 'stone:#e1ddd3';
    box(k, x0 + 0.57, spandrelY + 0.015, 0.12, 1.125, spandrelH - 0.03, 0.22);
    box(warmPanel, x0 + 0.57, spandrelY + 0.02, 0.235, 1.0, 0.045, 0.03);
  }
  box(offWhite, -1.72, 5.25, 0.17, 7.08, 0.13, 0.46);
  box('stone:#c8c2b6', -1.72, 5.24, 0.37, 7.08, 0.045, 0.04);
  box('metal:#b7b4ac', -1.72, 5.31, 0.18, 7.08, 0.035, 0.42);

  // --- recessed first-floor ribbon glazing ---
  const gy0 = 5.38, gy1 = 7.16, gz = -0.28;
  box(deep, -1.72, gy0, -0.44, 6.94, 0.12, 0.55);
  box(deep, -1.72, gy1, -0.46, 6.96, 0.14, 0.56);
  box(offWhite, -1.72, gy0 - 0.04, -0.24, 7.02, 0.1, 0.4);
  box(offWhite, -1.72, gy1 + 0.04, -0.24, 7.02, 0.12, 0.4);
  // interior room behind the glass
  box('plaster:#d4c8b0', -1.72, gy0, -2.6, 6.9, 1.86, 0.1);
  box('wood:#70503a', -1.72, gy0, -1.46, 6.9, 0.05, 2.2);
  box('plaster:#d8d0be', -1.72, gy1 - 0.02, -1.45, 6.9, 0.08, 2.3);
  for (const x of [-4.7, -2.9, -1.1, 0.7]) box(warm, x, gy1 - 0.045, -1.2, 1.1, 0.02, 0.1);
  box('wood:#453326', -4.92, gy0, -0.75, 0.16, 1.78, 1.4);
  box('plaster:#b9ad99', 1.62, gy0, -1.7, 0.16, 1.8, 1.5);
  // pleated pale-blue curtain at the left end
  for (let i = 0; i < 11; i++) {
    const x = -4.86 + i * 0.085, z = -0.45 + 0.07 * sin(i * 1.9);
    rod(i % 2 ? 'fabric:#c6d4da' : 'fabric:#aebfc8', [x, gy0 + 0.03, z], [x + 0.015, gy1 - 0.02, z - 0.03], 0.045, 6);
  }
  rod('metal:#a8a59c', [-4.95, gy1 - 0.04, -0.43], [-3.88, gy1 - 0.04, -0.43], 0.025, 6);
  // globe pendants, tables and chairs seen through the tinted panes
  const globe = (x,z) => {
    rod('metal:#a9a69d', [x, gy1 - 0.08, z], [x, gy1 - 0.4, z], 0.014, 5);
    b.disc('metal:#8d877c', x, z, gy1 - 0.43, 0.085, 0.085, 0.055, 10);
    b.ball(glow, x, gy1 - 0.59, z, 0.155, 0.16, 0.155, 12);
    b.ball('glow:#fff8e7', x, gy1 - 0.535, z, 0.09, 0.095, 0.09, 10);
  };
  for (const [x,z] of [[-4.18,-1.1],[-2.66,-1.25],[-1.24,-1.05],[0.2,-1.25],[1.22,-1.05]]) globe(x, z);
  const table = (x,z,ry=0.42) => {
    b.disc('wood:#3b2b21', x, z, gy0 + 0.74, ry, ry, 0.045, 18);
    b.lathe('metal:#2b2622', x, z, gy0, [[0.16,0],[0.11,0.05],[0.045,0.14],[0.045,0.68],[0.1,0.72]], 10);
    const cup = (cx,cz) => {
      b.disc('plaster:#e5dece', cx, cz, gy0 + 0.785, 0.085, 0.085, 0.02, 10);
      b.disc('metal:#b9aa8a', cx, cz, gy0 + 0.805, 0.024, 0.024, 0.05, 8);
    };
    cup(x - 0.17, z + 0.08); cup(x + 0.16, z - 0.1);
    for (let i = 0; i < 4; i++) {
      const a = i * PI / 2 + 0.55, cx = x + cos(a) * (ry + 0.36), cz = z + sin(a) * (ry + 0.36);
      box('fabric:#4a3a2d', cx, gy0 + 0.43, cz, 0.34, 0.07, 0.34);
      box('wood:#2f2520', cx, gy0 + 0.02, cz, 0.28, 0.42, 0.28);
      const bx = cx + cos(a) * 0.15, bz = cz + sin(a) * 0.15;
      box('fabric:#5a4636', bx, gy0 + 0.48, bz, 0.08, 0.48, 0.34);
    }
  };
  table(-3.15, -1.65); table(-0.9, -1.7, 0.46); table(0.85, -1.65);
  // glass panes and aluminium frames in front of the room
  for (let i = 0; i < 6; i++) {
    const x0 = -5.1 + i * 1.13, x1 = x0 + 1.13;
    const k = i % 3 === 0 ? glassA : i % 3 === 1 ? glassB : 'glass:#adc3c9';
    pane(k, x0, x1, gy0, gy1, gz);
    box(frame, x0, gy0, -0.24, 0.055, gy1 - gy0, 0.12);
    box(silver, x0, gy0, -0.17, 0.022, gy1 - gy0, 0.03);
  }
  box(frame, 1.65, gy0, -0.24, 0.055, gy1 - gy0, 0.12);
  box(frame, -1.72, gy0 + 0.01, -0.23, 6.9, 0.055, 0.12);
  box(frame, -1.72, gy1 - 0.06, -0.23, 6.9, 0.055, 0.12);
  box(frame, -1.72, gy0 + 1.18, -0.2, 6.9, 0.035, 0.09);
  box('metal:#777b79', -1.72, gy0 + 1.19, -0.19, 6.86, 0.016, 0.02);

  // --- top fascia over the ribbon glazing ---
  box(deep, -1.72, 7.26, 0.03, 7.06, 0.07, 0.32);
  box(offWhite, -1.72, 7.3, 0.09, 7.15, 0.7, 0.34);
  for (let i = 0; i < 6; i++) box(i % 2 ? 'stone:#e3dfd5' : cream, -4.62 + i * 1.16, 7.33, 0.27, 1.12, 0.64, 0.05);
  box('metal:#b5b2aa', -1.72, 7.98, 0.14, 7.22, 0.09, 0.44);
  box(deep, -1.72, 8.05, -0.05, 7.0, 0.07, 0.25);

  // --- upper tower setback: pale stone bands and vertical glazed strips ---
  box('stone:#c7c1b5', -1.62, 8.05, -1.95, 6.5, 4.1, 3.5);
  for (let j = 0; j < 5; j++) {
    box(j % 2 ? 'stone:#c2bcb0' : 'stone:#cfc9bd', -1.62, 8.12 + j * 0.8, -0.16, 6.5, 0.075, 0.18);
    box('stone:#aaa396', -1.62, 8.2 + j * 0.8, -1.95, 6.5, 0.04, 3.4);
  }
  for (const x of [-4.55, -2.5, -0.45]) {
    box('glass:#7e99a6', x, 8.18, -0.2, 0.52, 3.9, 0.12);
    box('metal:#bdb8ad', x - 0.28, 8.18, -0.16, 0.055, 3.95, 0.16);
    box('metal:#bdb8ad', x + 0.28, 8.18, -0.16, 0.055, 3.95, 0.16);
    for (let j = 0; j < 4; j++) box('metal:#c7c1b5', x, 8.65 + j * 0.84, -0.16, 0.62, 0.055, 0.18);
  }
  box(paleStone, -4.95, 8.05, -0.25, 0.5, 4.1, 0.5);
  box(paleStone, 1.72, 8.05, -0.25, 0.4, 4.1, 0.5);

  // --- projecting right-hand stone corner block with recessed horizontal window ---
  const bx0 = 1.92, bx1 = 5.18, bz = 0.62;
  box(paleStone, 3.55, 0, 0.31, bx1 - bx0, 10.3, 0.62);
  const rows = 12, colX = [bx0, 2.74, 3.56, 4.38, bx1];
  const wy0 = 5.48, wy1 = 6.72, wx0 = 2.46, wx1 = 4.72;
  for (let j = 0; j < rows; j++) {
    const y0 = j * 10.3 / rows, y1 = (j + 1) * 10.3 / rows, h = y1 - y0 - 0.028;
    for (let i = 0; i < 4; i++) {
      const x0 = colX[i], x1 = colX[i + 1];
      if (x1 > wx0 - 0.12 && x0 < wx1 + 0.12 && y1 > wy0 - 0.12 && y0 < wy1 + 0.12) continue;
      const k = (i + j) % 3 === 0 ? stoneA : (i * 2 + j) % 3 === 0 ? stoneB : 'stone:#bcb5a7';
      box(k, (x0 + x1) / 2, y0 + 0.014, 0.65, x1 - x0 - 0.03, h, 0.05);
    }
  }
  // white stucco surround, deep reveal, sill and shadow gap
  box('stone:#e0dcd0', 3.59, 6.72, 0.72, 2.82, 0.36, 0.34);
  box('stone:#d6d1c5', 3.59, 5.16, 0.72, 2.82, 0.34, 0.38);
  box('stone:#ded9cd', 2.22, 5.16, 0.72, 0.32, 1.92, 0.34);
  box('stone:#ded9cd', 4.96, 5.16, 0.72, 0.32, 1.92, 0.34);
  box('stone:#a9a295', 3.59, 5.11, 0.75, 2.84, 0.055, 0.4);
  box(deep, 3.59, 5.5, 0.55, 2.3, 1.26, 0.26);
  box('stone:#c8c2b6', 3.59, 5.48, 0.6, 2.42, 0.06, 0.26);
  box('stone:#c8c2b6', 3.59, 6.72, 0.6, 2.42, 0.06, 0.26);
  box('stone:#c8c2b6', 2.38, 5.48, 0.6, 0.06, 1.3, 0.26);
  box('stone:#c8c2b6', 4.8, 5.48, 0.6, 0.06, 1.3, 0.26);
  box('#222527', 3.59, 5.54, 0.36, 2.34, 1.22, 0.1);
  b.quad(glassDark, [2.47, 5.55, 0.48], [4.71, 5.55, 0.48], [4.71, 6.7, 0.48], [2.47, 6.7, 0.48]);
  box('metal:#333738', 3.59, 5.52, 0.43, 0.04, 1.22, 0.1);
  box('metal:#333738', 2.44, 5.5, 0.43, 0.05, 1.26, 0.12);
  box('metal:#333738', 4.74, 5.5, 0.43, 0.05, 1.26, 0.12);
  box('metal:#333738', 2.44, 6.72, 0.43, 2.35, 0.05, 0.12);
  box('metal:#333738', 2.44, 5.5, 0.43, 2.35, 0.05, 0.12);
  // warm dim interior glimpse behind the recessed pane
  box('glow:#c79e58', 3.78, 5.78, 0.28, 0.42, 0.05, 0.05);
  box('metal:#4e4f4b', 4.35, 5.9, 0.29, 0.12, 0.46, 0.08);
  // block crown and roof-top glazed stair/lift box
  box(offWhite, 3.55, 10.3, 0.36, 3.62, 0.22, 1.45);
  box('stone:#9b9589', 3.55, 10.52, -0.5, 2.5, 1.15, 1.9);
  for (let j = 0; j < 3; j++) box('glass:#8b9da2', 3.55, 10.6 + j * 0.31, 0.46, 2.2, 0.22, 0.08);
  for (let j = 0; j < 3; j++) box('metal:#575955', 3.55, 10.86 + j * 0.24, 0.5, 2.32, 0.035, 0.06);
  box('stone:#b1aa9d', 3.55, 10.49, 0.42, 2.66, 0.08, 0.16);
  box('stone:#c5bfb2', 5.17, 0, 0.31, 0.08, 10.32, 0.64);
  box(deep, 5.17, 0.02, 0.64, 0.05, 10.3, 0.02);

  // --- a few street fixtures for scale ---
  const lamp = (x,z) => {
    b.lathe('metal:#8d8f8c', x, z, 0, [[0.13,0],[0.11,0.22],[0.06,0.3],[0.055,4.0],[0.08,4.05]], 10);
    b.disc('metal:#9a9c98', x, z, 4.05, 0.085, 0.085, 0.1, 10);
    const arm = (s) => {
      rod('metal:#8d8f8c', [x, 4.08, z], [x + s * 0.38, 4.08, z], 0.035, 6);
      b.disc('metal:#b1b3ae', x + s * 0.4, z, 4.0, 0.2, 0.2, 0.07, 14);
      b.ball('glow:#eee7d1', x + s * 0.4, 4.0, z, 0.17, 0.17, 0.17, 12);
    };
    arm(-1); arm(1);
  };
  lamp(-4.55, 3.15);
  for (const x of [-3.4, 2.9]) {
    b.lathe('metal:#b4b5b0', x, 4.65, 0, [[0.075,0],[0.065,0.12],[0.05,0.75],[0.055,0.82],[0.055,1.0],[0,1.02]], 10);
  }
  box('stone:#aaa497', -4.0, 0, 0.85, 1.15, 0.48, 0.5);
  for (let i = 0; i < 4; i++) b.ball('fabric:#2f5a38', -4.4 + i * 0.27, 0.66 + (i % 2) * 0.08, 0.85, 0.25, 0.27, 0.24, 9);
}
