// OSM Bahman Movie Theater (-671,-151); scene.pack's skewed hall fronts Enghelab at z=-128.
// https://fa.wikipedia.org/wiki/سینما_بهمن_تهران — formerly Capri, four screens.
// https://commons.wikimedia.org/wiki/Category:Bahman_Cinema_(Tehran) — Cinema_bahman4, 3 and entrance.
// Approximate the panel bow and raised lettering; foyer, playbills and programme are interpretations.
export const site = {
  name: 'Bahman Cinema · Enghelab', fa: 'سینما بهمن', kind: 'cinema', tour: 'Arts',
  x: -671, z: -151, angle: 0, arrival: [6, 42, 0.31], aim: [6, 22],
  caption: 'Follow the red script into the former Capri to see Tehran in silhouette.',
  aliases: 'Cinema Bahman Bahman Movie Theater Capri Cinema Kapri Enqelab سینما کاپری میدان انقلاب',
  lots: [[0, 1, 17, 19]],
  solids: [
    [-6, -23.2, 5.5, 1.8], [-9.3, -18.4, 10.1, 3], [-7.2, -12.4, 10.3, 3],
    [-5, -6.4, 10.45, 3], [-2.9, -0.4, 10.65, 3], [-0.8, 5.6, 10.8, 3],
    [1.3, 11.5, 11, 2.9], [-2, 18.3, 3.6, 4.3], [13.7, 18.3, 3.3, 4.3],
    [2.95, 22.1, 1.35, 0.22], [9.05, 22.1, 1.35, 0.22],
    [-1.6, 22.75, 1.6, 0.28], [2, 18.1, 0.38, 1.5], [10, 18.1, 0.38, 1.5],
  ],
};

const face = x => 21.6 + 0.012 * (x - 6) ** 2;

// Tube strokes in a 70-unit lettering grid. The underline and the two words
// rise together, standing proud of the ribs on short metal studs.
function script(b) {
  function point([u, v]) {
    const x = 9.42 + 0.077 * u;
    return [x, 7.68 + 0.077 * v, face(x) + 0.23];
  }
  function stroke(r, path) {
    const pts = path.map(point);
    pts.forEach(([x, y, z], i) => {
      if (i % 4 === 0) b.rod('iron', [x, y, z - 0.25], pts[i], 0.044, 0.044, 5);
      if (i) b.rod('red', pts[i - 1], pts[i], r, r, 8);
      b.ball('red', x, y, z, r, r, r, 6);
    });
  }
  stroke(0.06, [[0,0],[11,8],[27,18],[43,27],[57,35],[70,41]]);
  stroke(0.123, [[64,60],[61,56],[59,49],[58,41],[54,53],[51,45],[51,38],[47,49],
    [45,42],[46,37],[42,46],[41,39],[41,34],[37,43],[34,38],[33,29],[35,25],
    [39,25],[38,31],[33,39],[26,47],[17,53]]);
  stroke(0.104, [[23,36],[21,33],[20,28],[20,20],[17,27],[14,30],[11,29],[10,22],
    [11,19],[14,17],[16,18],[16,21],[13,25],[9,26],[6,24],[5,19],[6,13],[9,7],[13,4],[17,3]]);
  for (const p of [[34,53],[48,30],[52,32],[25,27],[0,31]]) {
    const [x,y,z] = point(p);
    b.rod('iron', [x,y,z-0.24], [x,y,z], 0.07);
    b.ball('red', x, y, z, 0.157, 0.157, 0.1);
  }
}

function shell(b) {
  // The auditorium runs diagonally into the block; only the foyer squares up to the street.
  function prism(key, ring, base, top) {
    for (let i = 0; i < 4; i++) b.wall(key, ring[i], ring[(i+1)%4], base, top-base);
    b.quad('metal', ...ring.map(([x,z]) => [x,top,z]));
  }
  prism('stoneRose', [[-19.8,-20.8],[-1.12,-25.75],[14.07,14],[-8.37,14]], -0.65, 16);
  prism('ivory', [[-7.5,14],[14.07,14],[16.8,21],[-4.8,21]], 3.8, 16);
  for (const x of [-7,-2]) {
    b.box('iron', x, 16, -8, 3.5, 0.32, 4.6);
    b.box('steel', x, 16.32, -8, 3.25, 1.18, 4.25);
    for (const z of [-9,-7]) b.disc('metal', x, z, 17.5, 0.88, 0.88, 0.1, 12);
  }
  // Transom ribbon and concave screen of folded sheet metal.
  b.box('glass', 6, 4, 21.1, 21.6, 1.6, 0.3);
  for (let i = 0; i <= 20; i++)
    b.box(i % 5 ? 'cherry' : 'white', i*1.08-4.8, 4, 21.29, i % 5 ? 0.06 : 0.35, 1.5, 0.19);
  for (let i = 0; i < 72; i++) {
    const x = i * 0.3 - 4.8, u = x + 0.3, z = face(x), v = face(u);
    b.wall('white', [x,z], [u,v], 5.48, 11.48);
    b.box('metal', x, 5.48, z+0.012, 0.018, 11.48, 0.065);
    for (let j = 1; j < 6; j++)
      b.wall('steel', [x,z+0.01], [u,v+0.01], 5.48+j*1.91, 0.022);
    for (const y of [5.48,16.96]) {
      b.quad('steel', [x,y,z], [u,y,v], [u,y,21], [x,y,21]);
      b.wall('steel', [x,z+0.055], [u,v+0.055], y-0.06, 0.12);
    }
  }
  for (const x of [-4.8,16.8]) b.wall('steel', [x,21], [x,face(x)], 5.48, 11.48);
  b.wall('steel', [-4.8,21], [16.8,21], 16, 0.96);
  script(b);
}

// Original cut-paper prints: the foyer panorama, night skyline, cable car and projector.
function print(b, x, y, z, w, h, i) {
  const [sky, sun, ridge] = [['plum','goldLight','rose'], ['teal','honey','jade'],
    ['orange','fluorescent','red'], ['cobalt','light','enamelBlue']][i];
  const p = (u,v,d) => [x+(u-0.5)*w, y+v*h, z+d];
  b.box('bronze', x, y-0.075, z-0.07, w+0.15, h+0.15, 0.12);
  b.wall(sky, [x-w/2,z], [x+w/2,z], y, h);
  if (i === 3) {
    b.quad('goldLight', p(0.61,0.42,0.04), p(1,0.18,0.04), p(1,0.86,0.04), p(0.61,0.57,0.04));
    b.box('red', ...p(0.33,0.36,0.043), 0.68, 0.55, 0.02);
    for (const u of [0.2,0.49]) {
      b.ball('ivory', ...p(u,0.69,0.068), 0.206,0.206,0.02,12);
      for (let j = 0; j < 5; j++) {
        const t = 2*Math.PI*j/5;
        b.box(sky, ...p(u+0.079*Math.sin(t),0.675+0.05*Math.cos(t),0.1), 0.07,0.07,0.01);
      }
      b.rod('steel', p(0.34,0.36,0.06), p(u,0,0.06), 0.033);
    }
    return;
  }
  const r = Math.min(w,h)*0.18;
  b.ball(sun, ...p(i%2 ? 0.34 : 0.68,0.73,0.018), r,r,0.012,14);
  const heights = [0.41,0.57,0.46,0.72,0.54,0.65,0.39,0.52,0.4];
  for (let j = 0; j < 8; j++) {
    const a = j/8, c = a+0.125;
    b.quad(ridge, p(a,0,0.04), p(c,0,0.04), p(c,heights[j+1],0.04), p(a,heights[j],0.04));
    const v = 0.15 + ((j*7+i)%5)*0.044;
    b.quad('slate', p(a,0,0.06), p(c,0,0.06), p(c,v,0.06), p(a,v,0.06));
    if (j % 2) b.box('goldLight', ...p(a+0.04,v-0.06,0.07), w*0.042, h*0.018, 0.01);
  }
  if (i === 2) {
    b.rod('slate', p(0,0.65,0.08), p(1,0.95,0.08), 0.013);
    b.box('slate', ...p(0.35,0.63,0.08), 0.035,0.31,0.02);
    b.box('cherry', ...p(0.35,0.47,0.088), 0.52,0.41,0.025);
    for (const u of [0.27,0.43]) b.box('light', ...p(u,0.54,0.11), 0.18,0.15,0.01);
    return;
  }
  const u = i ? 0.7 : 0.31;
  b.rod('iron', p(u,0.1,0.09), p(u,0.89,0.09), 0.052, 0.009, 6);
  b.rod('iron', p(u,0.55,0.09), p(u,0.65,0.09), 0.045, 0.134, 8);
  b.rod('goldLight', p(u,0.65,0.09), p(u,0.67,0.09), 0.134, 0.123, 8);
}

function tickets(b, sign) {
  b.box('red', -1.6, 0.97, 22.65, 3.18, 1.62, 0.24);
  b.box('glass', -1.6, 1.11, 22.78, 2.97, 1.36, 0.05);
  b.box('metal', -1.6, 1.04, 22.88, 3.25, 0.074, 0.45);
  sign(-1.6, 3.06, 22.68, 3.12, 0.75, 'گیشه بلیت', 'TICKETS', '#feb957', '#241e23');
  // Amber seven-segment showtimes and a little half-round pass-through.
  for (const [j,time] of ['1630','1845','2115'].entries()) {
    const y = 2.11 - j*0.32;
    for (const [i,n] of [...time].entries()) {
      const x = -2.91 + i*0.18 + (i>1 ? 0.086 : 0);
      for (let k = 0; k < 7; k++) if ([63,6,91,79,102,109,125,7,127,111][n] & (1<<k)) {
        const [u,v,w,h] = [[0,2,1,0],[1,1,0,1],[1,0,0,1],[0,0,1,0],[0,0,0,1],[0,1,0,1],[0,1,1,0]][k];
        b.box('goldLight', x+(u+w/2)*0.095, y+v*0.1, 22.82, w*0.095+0.019, h*0.1+0.019, 0.01);
      }
    }
    for (const v of [0.05,0.15]) b.box('goldLight', -2.55, y+v, 22.82, 0.02, 0.02, 0.01);
    b.box('jade', -0.85, y+0.08, 22.82, 0.91-j*0.13, 0.036, 0.01);
  }
  b.ball('steel', -1.6, 1.14, 22.82, 0.23, 0.23, 0.04);
  b.ball('iron', -1.6, 1.14, 22.84, 0.19, 0.19, 0.045);
  b.box('bronze', -1.6, 1.1, 22.94, 0.54, 0.05, 0.29);
}

export function draw(b, sign) {
  shell(b);
  // Recessed black stone returns beside the metro entrance; keep the pavement open.
  prismWing(-7.45,1.6,-4.76,1.6);
  prismWing(10.4,14.02,10.4,16.77);
  function prismWing(a,c,d,e) {
    b.wall('iron', [a,14], [d,22.56], -0.4, 4.22);
    b.wall('iron', [c,14], [e,22.56], -0.4, 4.22);
    b.wall('glass', [d,22.56], [e,22.56], -0.4, 4.22);
  }
  b.box('steel', 6, 3.8, 22.66, 21.8, 0.29, 3.65);
  b.floor('white', 6, 22.66, 21.8, 3.65, 3.8);
  b.floor('white', 6, 17.42, 8.8, 6.84, 3.8);
  b.box('red', 6, 3.91, 24.5, 21.8, 0.09, 0.08);
  for (let i = 0; i < 14; i++) {
    const x = i * 1.55 - 4.08;
    b.floor('iron', x, 23.65, 0.4, 0.32, 3.79);
    b.floor('fluorescent', x, 23.65, 0.31, 0.22, 3.78);
  }
  b.box('slate', 6, -0.35, 23.13, 21.6, 0.46, 1.88);
  b.box('metal', 6, -0.35, 22.92, 21.58, 0.56, 1.64);
  b.box('metal', 6, -0.35, 18.05, 8.8, 0.56, 8.1);
  b.box('steel', 6, 0.2, 23.72, 21.55, 0.022, 0.08);
  for (const x of [-1.6,6,13.7]) b.floor('lampPool', x, 23.2, 6, 2, 0.235);
  tickets(b, sign);
  for (let i = 1; i <= 3; i++) print(b, 9.8+i*1.9, 0.66, 22.72, 1.52, 2.42, i);
  b.box('iron', 6, 2.74, 22.32, 8.84, 1.06, 0.58);
  sign(6, 3.32, 22.65, 5.45, 0.88, site.fa, 'CINEMA  BAHMAN', '#211e23', '#ffc56f');
  for (let i = -16; i <= 16; i++) b.box('light', 6+i*0.156, 2.79, 22.63, 0.084, 0.054, 0.02);
  for (const s of [-1,1]) {
    const x = 6+s*2.95;
    b.wall('clear', [x-1.35,22.1], [x+1.35,22.1], 0.2, 2.54);
    for (const u of [-1.34,0,1.34]) b.box('steel', x+u, 0.2, 22.1, 0.07, 2.54, 0.12);
    for (const y of [0.22,1.13,2.61]) b.box('red', x, y, 22.1, 2.7, 0.09, 0.09);
    b.box('bronze', x-s*1.16, 0.81, 22.21, 0.057, 0.78, 0.09);
    // Warm cove lighting over the red upholstered waiting benches.
    b.box('iron', 6+s*4.05, 0.2, 18.1, 0.65, 0.34, 2.92);
    for (let j = -2; j <= 2; j++) {
      b.box('cherry', 6+s*4.05, 0.54, 18.1+j*0.6, 0.72, 0.15, 0.58);
      b.box('red', 6+s*4.29, 0.65, 18.1+j*0.6, 0.16, 0.73, 0.58);
    }
    b.floor('goldLight', 6+s*3.92, 18, 0.2, 7.76, 3.77);
    b.box('cherry', x, 0.2, 14.13, 1.96, 3.54, 0.24);
    for (let j = -4; j <= 4; j++) b.box('red', x+j*0.21, 0.21, 14.28, 0.12, 3.5, 0.12);
    b.box('goldLight', x, 2.97, 14.39, 1.67, 0.068, 0.12);
  }
  b.box('slate', 6, 0.2, 14.05, 8.8, 3.6, 0.1);
  print(b, 6, 0.68, 14.29, 3.63, 1.98, 0);
  sign(6, 3.19, 14.33, 3.75, 0.74, 'سالن‌های نمایش', 'SCREENS  1–4', '#271723', '#ffcf88');
}
