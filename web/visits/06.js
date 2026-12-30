// OSM way 760600534 / scene.pack: long south edge (7401,-7865) to (7431,-7858).
// https://commons.wikimedia.org/wiki/Category:Ein_al-Dawla_Mansion — Eyn-Aldole Palace-MSH 7–9
// (south loggias, busts, Barg cartouche) and Bagh emarat (north terrace).
// https://en.wikipedia.org/wiki/Ein_ad-Dowleh_Mansion — history. Heights, plaster motifs and planting approximate.
export const site = {
  name: 'Ein od-Dowleh Mansion', fa: 'عمارت عین‌الدوله', kind: 'landmark', tour: 'History',
  x: 7418, z: -7872, angle: 0.229, level: true, arrival: [0, 31, 0.245],
  caption: 'Look through the colonnade for the coloured fanlights of this Qajar summer house, now Barg Gallery.',
  aliases: 'Ein ad-Dowleh Ein al-Dawla Eyn ol Doleh Eynoldoleh Barg Gallery Heravi Jamali باغ و عمارت عین الدوله نگارخانه برگ هروی',
  lots: [[0, 1, 16, 12]],
  solids: [[0, 1.3, 15.55, 9.3], [0, -9, 7.7, 1], [0, 12, 3.9, 1.4], [6.8, 15, 1.9, 0.22],
    [-10, 19, 2.7, 0.7], [10, 19, 2.7, 0.7], [-10, 26, 2.7, 0.7], [10, 26, 2.7, 0.7]],
};

const { cos, sin, PI } = Math;
const sides = [-1, 1];
// Local wall coordinates: across, up, relief. The doors wrap both returns of the verandas.
const wall = (x, z, nx = 0, nz = 1) => (u, y, d = 0) => [x + nz * u + nx * d, y, z - nx * u + nz * d];

export function draw(b, sign) {
  const box = b.box.bind(b);
  const floors = [0.66, 5.86];
  // The villa sits across a steep grade. Its north terrace is almost at ground level.
  box('carved', 0, -3, 1.3, 31, 3.57, 18.5);
  box('ivory', 0, 0.57, 1.3, 31.12, 0.09, 18.6);
  box('stoneRose', 0, 0.66, 1.75, 24.8, 9.84, 10.3);
  for (const s of sides) box('stoneRose', 9.2*s, 0.66, -4.3, 6.4, 9.84, 1.8);
  box('stoneRose', 0, -2, -6.5, 30, 7.3, 2.98);
  box('stoneRose', 0, -2, -8.9, 15.4, 7.3, 2.2);
  box('steel', 0, 5.3, 1.3, 31.2, 0.5, 18.8);
  box('steel', 0, 5.3, -9.125, 15.6, 0.5, 2.05);
  box('carved', 0, 5.8, 1.3, 31.6, 0.06, 19.2);
  box('carved', 0, 5.8, -9.3, 16, 0.06, 2);
  box('metal', 0, 10.5, 2.5, 31.6, 0.39, 16.8);
  for (let i = 1; i <= 8; i++)
    box('carved', 0, -1.6, 10.425 + 0.35 * i, 6.7 + 0.14 * i, 2.26 - 0.18 * i, 0.355);

  // Timber double doors, five panes of coloured glass over the transom.
  function door(p, u, y) {
    const pane = (key, a, l, w, h, d) => b.quad(key, p(u+a,y+l,d), p(u+a+w,y+l,d),
      p(u+a+w,y+l+h,d), p(u+a,y+l+h,d));
    pane('umber', -0.7, 0, 1.4, 2.25, 0.015);
    pane('earth', -0.63, 0.04, 1.26, 2.13, 0.03);
    pane('slate', -0.56, 0.59, 1.12, 1.48, 0.044);
    for (const i of [-1, 0, 1]) pane('earth', i * 0.29 - 0.03, 0.55, 0.06, 1.57, 0.056);
    for (const h of [1.01, 1.55]) pane('bronze', -0.58, h, 1.16, 0.043, 0.069);
    pane('umber', -0.024, 0, 0.048, 2.16, 0.08);
    const arc = (t, r, d) => p(u + 0.7 * r * cos(t), y + 2.25 + 0.61 * r * sin(t), d);
    for (let j = 0; j < 5; j++) {
      const a = j * PI / 5, c = a + PI / 5;
      b.quad('umber', arc(a,1,0.02), arc((a+c)/2,1,0.02), arc(c,1,0.02), p(u,y+2.25,0.02));
      const glass = ['teal', 'goldLight', 'cherry', 'goldLight', 'teal'][j];
      b.quad(glass, arc(a+0.04,0.23,0.036), arc(a+0.04,0.86,0.036),
        arc(c-0.04,0.86,0.036), arc(c-0.04,0.23,0.036));
    }
  }

  function column(x, z, y, square, entry = false) {
    if (square) return box('stoneRose', x, y, z, 1.02, 4.64, 1);
    if (!entry) {
      box('stoneRose', x, y, z, 0.62, 0.68, 0.62);
      box('ivory', x, y + 0.68, z, 0.71, 0.08, 0.71);
    }
    b.lathe('ivory', x, z, y, [[0.24, entry ? 0 : 0.76], [0.204, 4.16],
      [0.26, 4.22], [0.216, 4.28], [0.36, 4.64]], 8);
    if (z !== 10) return;
    // Petal tips turning out under the abacus.
    const tip = (t, r, h) => [x + r * cos(t), y + h, z + r * sin(t)];
    for (let i = 0; i < 8; i++) {
      const a = i * PI / 4;
      b.quad('bronze', tip(a,0.24,4.27), tip(a-0.31,0.34,4.5), tip(a,0.44,4.59), tip(a+0.31,0.34,4.5));
    }
  }

  function railing(p, a, c, y, n) {
    const strip = (l, h, r, k, w) => b.quad('iron', p(l,y+h), p(r,y+k), p(r,y+k+w), p(l,y+h+w));
    for (const h of [0.07, 0.61]) strip(a,h,c,h,0.05);
    const d = (c-a) / n;
    for (let i = 0; i < n; i++) {
      const x = a + (i + 0.5) * d;
      for (const s of sides) {
        strip(x,0.09,x+s*d/2,0.34,0.045);
        strip(x,0.59,x+s*d/2,0.34,0.045);
      }
    }
  }

  function rosette(point, r, count) {
    const tip = (a, f) => point(r*f*cos(a), r*f*sin(a));
    for (let i = 0; i < count; i++) {
      const a = i*2*PI/count, w = PI/count;
      b.quad(i%2 ? 'bronze' : 'earth', tip(a,0.07), tip(a-w,0.5), tip(a,1), tip(a+w,0.5));
    }
  }
  for (const y of floors) {
    const low = y === floors[0];
    b.floor('stoneRose', 0, 2.5, 31.2, 16.5, y + 4.64);
    for (let i = -5; i <= 5; i++) {
      door(wall(0,6.9), 2.3*i, y);
      rosette((x,z) => [2.3*i+x,y+4.62,8.48+z], 0.65, 8);
    }
    for (const s of sides) {
      for (let i = 0; i < 6; i++)
        column(s*(i+0.5)*2.3, 10, y, low && (i === 1 || i === 2), low && !i);
      for (const z of [-5, 10]) column(s*14.95, z, y, true);
      for (const z of [-2, 1, 4, 7]) column(s*14.95, z, y, false);
      for (const z of [-3.6, -1.2, 1.2, 3.6, 6]) door(wall(s*12.4,z,s,0), 0, y);
      railing(wall(s*14.95,2.5,s,0), -7.5, 7.5, y, 16);
      railing(wall(0,10), s*(low ? 3.45 : 0), s*14.95, y, low ? 15 : 19);
    }
    // Painted plaster pendants and brass sconces in the shadow of each storey.
    box('cherry', 0, y+3.83, 6.94, 24.8, 0.47, 0.08);
    for (let i = -15; i <= 15; i++) {
      const x = i * 0.8, h = y + 4.31;
      b.quad('ivory', [x-0.4,h,7], [x,h-0.4,7], [x+0.4,h,7], [x,h+0.1,7]);
    }
    for (let i = -5; i < 5; i++) {
      const x = (i+0.5)*2.3;
      box('iron', x, y+2.64, 7.08, 0.24, 0.1, 0.38);
      b.lathe('goldLight', x, 7.2, y+2.72, [[0.065,0],[0.12,0.28]], 6);
      b.lathe('iron', x, 7.2, y+3, [[0.16,0],[0,0.15]], 6);
    }
  }
  // The pierced plaster surround climbs to the frieze over the central fanlight.
  box('carved', 0, 0.66, 6.9, 2.06, 3.83, 0.02);
  rosette((x,y) => [x,4+y,6.94], 0.38, 12);
  for (const s of sides) for (let i = 0; i < 10; i++)
    rosette((x,y) => [s*0.86+x,0.88+i*0.36+y,6.94], 0.14, 6);
  for (let i = -5; i <= 5; i++) door(wall(0,Math.abs(i)>2 ? -5.2 : -3.4,0,-1), i*2.3, 5.86);
  for (const x of [-3.45,-1.15,1.15,3.45]) column(x,-5.15,5.86,false);
  for (const x of [-11,-6,-3,0,3,6,11]) door(wall(x,Math.abs(x)>8 ? -7.99 : -10,0,-1),0,1.02);
  railing(wall(0,-10.04),-7.7,7.7,5.86,18);
  for (const s of sides) {
    railing(wall(0,-7.98),s*7.7,s*14.8,5.86,8);
    railing(wall(7.7*s,-9,1,0),-1.04,1.02,5.86,3);
  }

  // Seam-metal hip roof. Both gables have raised, round-headed plaster cartouches.
  for (const s of sides) {
    const z = 2.5 + 8.4*s;
    b.quad('steel', [-15.8,10.89,z], [15.8,10.89,z], [7.4,13.4,2.5], [-7.4,13.4,2.5]);
    b.quad('metal', [s*15.8,10.89,10.9], [s*7.4,13.4,2.5], [s*11.6,12.145,-1.7], [s*15.8,10.89,-5.9]);
    for (let i = -14; i <= 14; i++) {
      const x = i*1.07, v = Math.min(1,(15.8-Math.abs(x))/8.4), h = 10.9+2.51*v, k = z-s*8.4*v;
      b.quad('metal',[x,10.9,z],[x+0.03,10.9,z],[x+0.03,h,k],[x,h,k]);
    }
    const p = wall(0,z,0,s);
    const edge = [[0,13.42],[0.61,13.3],[1.13,12.95],[1.45,12.45],[1.54,11.98],
      [2.67,11.98],[2.73,11.52],[2.96,11.13],[3.42,10.89]];
    for (const side of sides) for (let j = 1; j < edge.length; j++) {
      const [x,h] = edge[j-1], [u,v] = edge[j], a = side*x, c = side*u;
      b.quad('ivory',p(a,10.5,0.02),p(c,10.5,0.02),p(c,v,0.02),p(a,h,0.02));
      b.quad('metal',p(a,h,0.06),p(c,v,0.06),p(c,v-0.25,0.06),p(a,h-0.25,0.06));
      b.quad('steel',p(a,h,0.12),p(c,v,0.12),p(c,v,-0.36),p(a,h,-0.36));
    }
    for (let i = -32; i <= 32; i++) if (Math.abs(i) > 7)
      b.quad('steel',p(i*0.48-0.08,10.57,0.05),p(i*0.48+0.08,10.57,0.05),
        p(i*0.48+0.08,10.8,0.05),p(i*0.48-0.08,10.8,0.05));
    rosette((x,y) => p(x,12.27+y,0.07), 0.64, 12);
    for (const k of sides) rosette((x,y) => p(k*1.86+x,11.14+y,0.07), 0.52, 8);
  }
  sign(0,11.12,10.96,2.08,0.6,'نگارخانه برگ','Barg Gallery','#743722','#ffedbd');

  // Paired plaster portrait studies, facing each other across the main stair.
  for (const s of sides) {
    const x = 2.58*s;
    box('iron',x,0.66,9.5,0.29,0.32,0.29);
    b.lathe('carved',x,9.5,0.98,[[0.21,0],[0.48,0.61],[0.19,0.77],[0.17,0.95]],9,0.67);
    b.ball('carved',x,2.08,9.5,0.256,0.35,0.226,8);
    b.rod('carved',[x-s*0.17,2.12,9.5],[x-s*0.345,2.01,9.5],0.105,0.032,5);
  }

  // The forecourt descends about 8 cm per metre, unlike the level loggias.
  const grade = (z, x = 0) => 0.1 - 0.078*z - 0.006*x;
  const paving = (key,x,z,w,d,h) => {
    const corner = (i,j) => [x+i*w/2,grade(z+j*d/2,x+i*w/2)+h,z+j*d/2];
    const corners = [corner(-1,1),corner(1,1),corner(1,-1),corner(-1,-1)];
    b.quad(key,...corners,w/3,d/3);
    if (key === 'pavers') corners.forEach((a,i) => {
      const c = corners[(i+1)%4];
      b.quad('cast',a,c,[c[0],c[1]-0.45,c[2]],[a[0],a[1]-0.45,a[2]]);
    });
  };
  paving('pavers',0,22,35,23,0);
  for (const s of sides) {
    paving('carved',s*4.6,22,0.19,23,0.02);
    for (const x of [5.75*s,12.65*s]) {
      b.disc('light',x,11.3,grade(11.3,x),0.12,0.12,0.045,8);
      paving('lampPool',x,12.1,3.8,3,0.016);
    }
    for (const z of [16,24,32]) {
      const x = 14*s, y = grade(z,x);
      b.lathe('brick',x,z,y-0.18,[[0.45,0],[0.65,0.84],[0.71,0.94]],6);
      b.lathe('leaf',x,z,y+0.68,[[0.59,0],[0.85,0.8],[0.74,2.7],[0.04,5.3]],8,1,0.18);
    }
    for (const z of [-12,-4,4]) b.tree(20*s,z,11,'cedar',-0.45);
    for (const z of [19,26]) {
      const x = 10*s, y = grade(z,x);
      box('carved',x,y-0.46,z,5.4,0.68,1.4);
      box('leaf',x,y+0.22,z,5.1,0.32,1.18);
      for (let i = 0; i < 20; i++) b.disc(i%4 ? 'rose' : 'ivory',x+0.24*i-2.27,
        z+0.31*sin(5*i),y+0.54,0.123,0.12,0.11+0.06*cos(i),5);
    }
  }
  const y = grade(15);
  for (const x of [5.43,8.17]) box('iron',x,y-0.4,15,0.12,2.39,0.12);
  box('bronze',6.8,y+0.9,15,3.78,1.16,0.15);
  sign(6.8,y+1.48,15.09,3.62,1.01,site.fa,site.name,'#193d37','#ffecc2');
}
