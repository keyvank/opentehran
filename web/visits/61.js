// OpenTehran search: Ferdowsi Grand Hotel (1768,1302); scene.pack's chamfered L, not the adjoining courtyard.
// https://iran.1stquest.com/hotel/tehran/ferdowsi-international-grand-hotel — entrance, horses, tilework, corner neon.
// https://ferdowsihotel.com/ — No. 20 Kooshk-e Mesri, lobby & reception. Heights and interior plan approximated.
const door = -7;
export const site = {
  name: 'Ferdowsi International Grand Hotel', fa: 'هتل بین‌المللی بزرگ فردوسی', kind: 'hotel',
  x: 1768, z: 1302, angle: -Math.PI + .044, level: true,
  arrival: [-4.8, 40.3, .25], aim: [door, 24],
  caption: 'Kooshk-e Mesri · Walk between the stone horses beneath the seated poet',
  aliases: 'Ferdowsi Grand Hotel Ferdosi Ferdousi Hotel Bozorg Koushk Mesri هتل بزرگ فردوسی هتل فردوسی کوشک مصری',
  lots: [[4, -5, 9, 10]],
  solids: [
    [-.6, 9.05, 20.45, 2.45], [-17, 15.75, 4, 4.25], [9.4, 15.75, 10.4, 4.25],
    [21, 12, 1.65, 5.4], [21, 17.85, 1.4, .55], [20.4, 19, .7, .6],
    // Narrow, skewed west wing along the lane.
    [13.6, 2.1, 7.8, 4.5], [12.4, -6.9, 7.65, 4.5], [11.2, -15.9, 7.55, 4.5],
    [10, -24.9, 7.4, 4.5], [8.8, -33.9, 7.25, 4.5], [7.6, -42, 7.1, 3.9],
    [door, 12.9, 3.3, .65], [-10.8, 16, .75, .5],
    [-10.45, 20, 2.55, .38], [-3.55, 20, 2.55, .38],
    [-9.9, 24.15, .55, .56], [-4.1, 24.15, .55, .56],
    [-10.25, 26.35, .89, 1.23], [-3.75, 26.35, .89, 1.23],
    [-14.45, 26.7, 2.95, .65], [.45, 26.7, 2.95, .65],
  ],
};

// Sweep a carved profile along each limb, in the horse's own inclined plane.
function horse(b, side) {
  const x = door + 3.25 * side;
  const p = (u, y, v) => [x + side * (.64 * v - .77 * u), y, 26.35 + .64 * u + .77 * v];
  const carve = (v, path, key = 'ivory', n = 7) => {
    let prev;
    path.forEach(([u, y, r], i) => {
      const a = path[Math.max(0, i - 1)], c = path[Math.min(i + 1, path.length - 1)];
      const t = Math.atan2(c[1] - a[1], c[0] - a[0]);
      const row = Array.from({ length: n }, (_, j) => {
        const f = j * 2 * Math.PI / n, d = r * Math.cos(f);
        return p(u - d * Math.sin(t), y + d * Math.cos(t), v + r * Math.sin(f));
      });
      if (prev) row.forEach((q, j) => b.quad(key, prev[j], prev[(j + 1) % n], row[(j + 1) % n], q));
      prev = row;
    });
  };
  b.box('carved', x, -1, 26.35, 1.74, 1.52, 2.4);
  b.box('ivory', x, .45, 26.35, 1.82, .15, 2.48);
  b.box('stoneRose', x, .31, 26.35, 1.77, .05, 2.43);
  for (let i=-3; i<=3; i++) b.box('ivory', x+i*.236, .6, 27.47, .12, .09, .12);
  carve(0, [[-.68,1.22,.02],[-.47,1.31,.33],[-.18,1.55,.44],[.12,1.94,.37],
    [.22,2.2,.39],[.16,2.48,.28],[.14,2.78,.22],[.26,3,.17],[.36,3.04,.02]], 'ivory', 10);
  carve(0, [[.12,2.94,.08],[.3,2.99,.21],[.46,2.92,.2],[.67,2.73,.125],[.76,2.64,.14],[.83,2.58,.02]]);
  carve(0, [[-.4,1.54,.1],[-.75,1.5,.15],[-.89,1.19,.14],[-.85,.89,.11],[-1.09,.61,.04]], 'carved');
  carve(0, [[.33,3.12,.025],[.06,2.99,.16],[-.12,2.76,.13],[-.14,2.48,.12],[-.32,2.24,.015]], 'carved');
  for (const s of [-1, 1]) {
    const h = 2.1 + s * .13;
    carve(s * .21, [[-.31,1.55,.2],[-.16,1.3,.19],[-.45,.98,.088],[-.39,.74,.064],[-.36,.59,.115]]);
    carve(s * .22, [[.19,2.23,.155],[.46,2.06,.12],[.78,h,.095],[.85,h-.09,.07],
      [.81,h-.34,.06],[.77,h-.41,.09],[.75,h-.5,.083],[.74,h-.52,.01]]);
    b.rod('ivory', p(.25,3.09,s*.105), p(.16,3.34,s*.14), .075, .008, 5);
    b.ball('cast', ...p(.46,2.97,s*.19), .032, .027, .03, 4);
  }
}

export function draw(b, sign) {
  const box = (...args) => b.box(...args);
  const panel = (k, x, y, z, w, h) => b.wall(k, [x-w/2,z], [x+w/2,z], y, h);
  const diamond = (k, x, y, z, r) =>
    b.quad(k, [x-r,y,z], [x,y-r,z], [x+r,y,z], [x,y+r,z]);
  const A = [-21.05,20], B = [19.8,20], C = [23.6,17], D = [14,-46], E = [.25,-46];
  const F = [6.25,6.6], G = [-21.05,6.6], J = [22.02,6.6], K = [19.8,6.6];
  const roof = ([x,z]) => [x,22,z];
  for (const face of [[A,B,K,G],[B,C,J,K],[F,J,D,E]]) b.quad('carved', ...face.map(roof));
  // Return wing, cut corner and courtyard. Keep the rear edge clear of the separate block.
  for (const [a,c,count] of [[B,C,1],[C,D,15],[D,E,3],[E,F,12],[F,G,6],[G,A,3]]) {
    b.wall('stoneRose', a, c, -2, 24);
    const point = t => [a[0]+t*(c[0]-a[0]), a[1]+t*(c[1]-a[1])];
    const width = Math.hypot(c[0]-a[0],c[1]-a[1]);
    for (let i=0; i<count; i++) {
      const [x,z] = point((i+.5)/count);
      const at = u => [x+((c[0]-a[0])*u-(c[1]-a[1])*.055)/width, z+((c[1]-a[1])*u+(c[0]-a[0])*.055)/width];
      if (a === C || a === B) {
        b.wall('bronze', at(-1.7), at(-1.5), 4.6, 17.3);
        box('light',x,22,z,.23,.17,.23);
      }
      for (let j=0; j<5; j++) b.wall((i+7*j)%17 ? 'glass':'goldLight', at(-1.05), at(1.05), 6.05+3.25*j, 1.16);
    }
  }
  b.wall('stoneRose', A, B, 4.65, 17.35);
  box('bronze', -.62, 4.56, 20, 41, .18, .65);
  box('goldLight', -.62, 21.83, 20.02, 41, .07, .16);
  // Star-and-cross spandrels between the grooved piers and small diamond tile borders.
  for (let i=0; i<9; i++) {
    const x = -19 + i*4;
    panel('teal', x, 4.79, 20.04, 3.4, 16.56);
    panel('porcelain', x, 4.8, 20.06, 2.37, 16.53);
    box('stoneRose', x+2, 4.7, 20.12, .62, 17.3, .42);
    box('bronze', x+2, 4.7, 20.34, .095, 17.3, .08);
    for (const s of [-1, 1]) {
      box('light', x+s, 22, 19.85, .26, .21, .26);
      for (let k=0; k<34; k++) diamond('ivory',x+s*1.445,5.04+.48*k,20.075,.154);
    }
    for (let j=0; j<5; j++) {
      const y = 6.05 + j*3.25;
      panel('umber', x, y-.08, 20.09, 2.4, 1.3);
      panel('glass', x, y, 20.11, 2.26, 1.13);
      for (let k=-1; k<=1; k++) if ((k+i+j*3)%5)
        panel((i+j*2)%7 ? 'steel':'goldLight', x+k*.75, y+.05, 20.13, .65, .99);
      box('bronze', x, y-.14, 20.19, 2.48, .105, .31);
      for (const u of [-.78,0,.78]) for (const v of j ? [-1.52,-.65] : [-.65]) {
        panel('teal', x+u, y+v-.275, 20.08, .55, .55);
        diamond('enamelBlue', x+u, y+v, 20.1, .374);
        diamond('ivory', x+u, y+v, 20.12, .103);
      }
    }
  }
  // Projecting vertical HOTEL letters on the blind end bay.
  ['101111101','111101111','111010010','111110111','100100111'].forEach((glyph,i) => {
    for (let j=0; j<9; j++) if (glyph[j] === '1') {
      const x = 17.55 + (j%3-1)*.49, y = 17.75-i*2.39-Math.floor(j/3)*.59;
      panel('light', x, y, 20.05, .58, .67);
      panel('red', x, y+.04, 20.09, .49, .59);
    }
  });
  // Glazed shopfronts and the blue fascia of the traditional cafe on the corner.
  for (const [x,w] of [[-17,8],[9.4,20.8]]) {
    box('earth',x,-2,15.75,w,6.65,8.5);
    box(x<0?'brick':'enamelBlue',x,3.23,20.1,w,1.27,.26);
    for (let j=0; j<Math.floor(w/4); j++) {
      const u = x-w/2+2+j*4;
      panel('glass',u,.5,20.05,3.65,2.68);
      box('bronze',u,.49,20.14,.074,2.69,.13);
      box('goldLight',u,3,20.12,3.58,.095,.15);
      box('stoneRose',u+1.86,-1,20.09,.27,4.24,.25);
      diamond('honey',u,3.85,20.25,.36);
    }
  }
  sign(12,3.86,20.29,11.8,1.1,'کافه سرای سنتی هتل بزرگ فردوسی','Ferdowsi Traditional Café','#174b8d','#ffcd88');
  // Open vestibule, checkerboard marble, red reception wall and a brass luggage cart.
  box('cherry',door,-2,9.1,12,6.65,4.8);
  b.floor('umber',door,15.75,12,8.5,4.64);
  for (let i=0; i<12; i++) for (let j=0; j<9; j++) {
    b.floor((i+j)%2?'ivory':'iron',door-5.5+i,12+j,1,1,.155);
    if (i%2 && j%2) b.rod('goldLight',[door-5.5+i,4.64,12+j],[door-5.5+i,4.3,12+j],.28,.03,4);
  }
  box('umber',door,.13,12.9,6.55,1.05,1.25);
  box('bronze',door,1.18,12.9,6.82,.11,1.39);
  for (let i=-3; i<=3; i++) {
    diamond('goldLight',door+i,.68,13.55,.3);
    diamond('bronze',door+i,.68,13.57,.23);
    b.rod('bronze',[door+i,4.63,12.1],[door+i,3.84,12.1],.027);
    b.lathe('light',door+i,12.1,3.5,[[0,0],[.18,.19],[.11,.34],[0,.39]],7);
  }
  sign(door,2.56,11.56,4.6,.91,'پذیرش','Reception','#581725','#ffe8aa');
  box('bronze',-10.8,.26,16,1.39,.12,.87);
  box('earth',-10.8,.38,16,1.08,.64,.65);
  box('cherry',-10.92,1.02,16,.76,.32,.6);
  box('carved',door,-1,24.3,11.4,1.12,8.6);
  b.floor('porcelain',door,24.3,11.4,8.6,.135,2.65);
  box('glass',door,3.07,20,12,1.58,.16);
  for (let i=-6; i<=6; i++) {
    const h = .95-Math.abs(i)*.12;
    panel('goldLight',door+i*.25,3.45,20.11,.13,h);
  }
  b.disc('bronze',door,20,2.93,1.66,1.66,.35,22);
  b.disc('honey',door,20,3.15,1.685,1.685,.055,22);
  b.floor('goldLight',door,20,3.15,2.3,2.93);
  for (const s of [-1,1]) {
    const x = door + s*2.9;
    box('iron',-10.8+s*.56,.15,16,.16,.15,.65);
    b.rod('honey',[-10.8+s*.64,.37,16],[-10.8+s*.64,1.76,16],.034);
    b.rod('honey',[-10.8+s*.64,1.76,16],[-10.8,2.08,16],.034);
    panel('clear',door+s*3.78,.15,20,4.44,2.93);
    const arc = t => [door+s*1.6*Math.cos(t),20+1.6*Math.sin(t)];
    for (let i=-4; i<4; i++) {
      const a = arc(i*.22), c = arc((i+1)*.22);
      b.wall('clear',a,c,.15,2.8);
      b.wall('bronze',a,c,.14,.12);
      b.wall('honey',a,c,1.12,.044);
    }
    for (const t of [-.88,0,.88]) {
      const [u,z] = arc(t);
      box('bronze',u,.15,z,.088,2.82,.088);
    }
    // Channelled stone piers and the corbels under the lit porte-cochère.
    for (const z of [20.36,24.15]) {
      box('stoneRose',x,-1,z,.77,5.7,.83);
      box('carved',x,.16,z,1.01,.71,1.06);
      box('ivory',x,4.3,z,.98,.17,1.01);
      panel('bronze',x,1.06,z+.423,.49,3);
      panel('stoneRose',x,1.13,z+.434,.4,2.86);
    }
    b.quad('stoneRose',[x,4.1,24.63],[x-s*.47,4.1,24.63],[x-s*.95,4.78,24.63],[x,4.78,24.63]);
    diamond('bronze',door+s*3.1,5.13,24.85,.245);
    diamond('light',door+s*3.1,5.13,24.87,.135);
    const bed = door+s*7.45;
    box('carved',bed,-1,26.7,5.9,1.24,1.3);
    box('leaf',bed,.24,26.7,5.73,.11,1.16);
    b.flowerBed(bed,26.7,2.79,.58,'rose');
    horse(b,s);
  }
  box('stoneRose',door,4.66,22.39,6.8,.93,4.88);
  box('ivory',door,5.56,22.39,7.02,.16,5.05);
  b.floor('goldLight',door,22.39,6.8,4.88,4.66);
  for (let i=-2; i<=2; i++) box('bronze',door+i,4.6,22.4,.065,.08,4.7);
  b.floor('lampPool',door,23,9,10,.17);
  sign(door,5.1,24.88,5.58,.82,site.fa,site.name,'#3b2b26','#ffebbe');
  // Turbaned Ferdowsi, seated with a volume of the Shahnameh on his knee.
  box('carved',door,5.72,24,1.29,.87,.94);
  b.lathe('ivory',door,24,6.51,[[.54,0],[.44,.58],[.55,.95],[.22,1.1]],10,.72);
  b.ball('ivory',door,7.84,24.1,.27,.39,.29);
  b.ball('carved',door,8.1,24.06,.345,.19,.34);
  b.rod('ivory',[door,7.94,24.33],[door,7.8,24.46],.064,.043);
  b.rod('carved',[door,7.73,24.33],[door,7.46,24.38],.145,.04);
  for (const s of [-1,1]) {
    b.rod('ivory',[door+s*.32,6.5,24],[door+s*.35,6.55,24.66],.29,.24);
    b.rod('ivory',[door+s*.35,6.55,24.66],[door+s*.35,5.73,24.76],.23,.15);
    b.rod('ivory',[door+s*.41,7.42,24],[door+s*.55,6.88,24.23],.18,.148);
    b.rod('ivory',[door+s*.55,6.88,24.23],[door+s*.32,6.83+s*.15,24.59],.15,.095);
  }
  box('carved',door+.24,6.73,24.48,.4,.55,.13);
}
