// Kamran Diba's courtyard, light scoops and pool: https://kamrandiba.com/projects/cultural-center-of-niavaran/
// Plan and contemporary views: https://aoapedia.ir/مجموعه‌ی-نیاوران-پارک-و-فرهنگسرای-ن/
// OSM فرهنگسرای نیاوران (6252,-12001): centre the view in the east-facing court between
// the two scene.pack footprints. Heights, terracing, signs and little bronzes are interpretations.
const wings = [ // left, right, back, front, parapet above court datum
  [-11, 4, -32, -12.4, 8.35], [4, 11, -32, -10.6, 7.1], [11, 27, -15, 10.5, 10.8],
  [16, 34, -32, -19, 10], [10, 20, -26, -15, 9.5], [-27, -12.4, -7, 9, 7.25],
  [-52, -23, -7.2, 11, 5.7], [-34, -14, -26, -11, 6], [-19, -8, -12.4, -7, 6.7],
];
const sides = [-1, 1];
export const site = {
  name: 'Niavaran Cultural Center', fa: 'فرهنگسرای نیاوران', kind: 'landmark',
  x: 6265, z: -12001, angle: -1.506, arrival: [-.5, 22.5, .15], aim: [4.8, -4],
  caption: 'Kamran Diba’s concrete galleries · Find the bronze reader under the cedar.',
  aliases: 'Niavaran Cultural Centre Farhangsara Niyavaran Farhang Sara Kamran Diba فرهنگ سرای نیاوران کامران دیبا',
  lots: [[-9, -1, 44, 32]],
  solids: [
    ...wings.map(([l, r, a, d]) => [(l + r) / 2, (a + d) / 2, (r - l) / 2, (d - a) / 2]),
    ...[-11, -6, -1, 4].map(x => [x, -11, .23, .36]),
    ...[-7, -3, 1, 5, 9].map(z => [-11, z, .36, .23]),
    [8.6, -7.4, 2.4, 3.2], [-4.85, 11.15, 9.15, 1.55], [9.15, 11.15, 1.85, 1.55],
    [-3.6, 2.3, 1.8, 1.8], [-.7, -4, 1.5, 1.5], [0, -2.25, .35, .35],
    [-10, 16, 4, 1.8], [15, 16, 4, 1.8], [0, 29, 2.65, 2.65],
  ],
};

// Counter the roughly 11.5% northward rise for horizontal concrete pours; paths follow grade.
const pt = (x, y, z) => [x, y - .116 * x + .006 * z, z];
function slab(b, key, x, y, z, w, h, d) {
  const rim = v => [pt(x-w/2,v,z-d/2), pt(x-w/2,v,z+d/2), pt(x+w/2,v,z+d/2), pt(x+w/2,v,z-d/2)];
  const a = rim(y), c = rim(y + h);
  b.quad(key, ...c);
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    b.quad(key, a[i], a[j], c[j], c[i], Math.max(1, (i % 2 ? w : d) / 3), Math.max(1, h / 4));
  }
  if (y > 0) b.quad(key, ...a);
}

// Quarter-cylinder monitors: thick concrete cheeks, folded metal caps, recessed glazing.
function scoop(b, x, y, z, sideways = false) {
  const p = (u, h, v) => sideways ? pt(x - v, y + h, z + u) : pt(x + u, y + h, z + v);
  const edge = (s, i) => p(s * 1.45, 2.55 * Math.sin(i * Math.PI / 20), -3 * Math.cos(i * Math.PI / 20));
  for (let i = 0; i < 10; i++) {
    b.quad('metal', edge(-1,i), edge(-1,i+1), edge(1,i+1), edge(1,i));
    for (const s of sides) b.quad('carved', p(s*1.45,0,0), edge(s,i), edge(s,i+.5), edge(s,i+1));
  }
  b.quad('glass', p(-1.4,0,-.35), p(1.4,0,-.35), p(1.4,2.52,-.35), p(-1.4,2.52,-.35));
  for (const s of sides) {
    b.quad('carved', p(s*1.45,0,0), p(s*1.19,0,0), p(s*1.19,2.55,0), edge(s,10));
    b.rod('patina', p(.42*s,0,-.3), p(.42*s,2.45,-.3), .043);
  }
  b.quad('carved', edge(-1,10), edge(1,10), p(1.45,2.27,0), p(-1.45,2.27,0));
  b.quad('cast', p(-1.2,0,0), p(1.2,0,0), p(1.2,.44,-.36), p(-1.2,.44,-.36));
}

function arcade(b, side, count, start, span, floor) {
  for (let i = 0; i <= count; i++) {
    const t = start + i * span;
    const part = (k, u, v, r, w, h, d) => side
      ? slab(b,k,-11+r,v,t+u,d,h,w) : slab(b,k,t+u,v,-11+r,w,h,d);
    part('carved', 0, -2, 0, .4, floor + 7.25, .66);
    if (i === count) break;
    const m = span / 2;
    part('carved', m, floor + 3.65, -.6, span, 1.6, 1.75);
    part('carved', m, floor, -.6, span, .62, 1.75);
    part('glass', m, -2, -1.3, span, floor + 2, .18);
    part('glass', m, floor + .62, -.32, span, 3.03, .15);
    for (let j = 0; j < 5; j++) {
      part('patina', j*span/4, -2, -1.16, .095, floor + 2, .14);
      part('patina', j*span/4, floor + .62, -.17, .095, 3.03, .15);
    }
    for (const h of [1.53, 2.75]) part('bronze', m, floor + h, -.12, span, .085, .12);
    part('patina', m, floor - .69, -1.12, span, .1, .14);
    for (const s of sides) part('bronze', m + .15*s, (side ? -1.36 : .116*(t+m)) + .95, -1, .05, .55, .1);
    part('goldLight', m, floor - .075, -.52, .9, .075, .14);
    if (side) b.floor('lampPool', -10, t+m, 5, 5, .174);
    else b.floor('lampPool', t+m, -10, 5, 5, .174);
  }
}

// Street-height sculpture studies after the figures at the steps and library.
function bronze(b, x, z, seated) {
  const p = (u, y, v) => [x+u, y+.17, z+v];
  const limb = (a, c, r, end) => b.rod('patina', a, c, r, end, 8);
  const h = seated ? .53 : .88, lean = seated ? .25 : .06;
  limb(p(0,h,0), p(0,h+.56,lean), .18, .234);
  b.ball('patina', ...p(0,h,0), .195, .118, .145, 8);
  b.ball('patina', ...p(0,h+.54,lean), .24, .132, .217, 8);
  b.ball('cast', ...p(0,h+.78,lean+.08), .127, .17, .142, 8);
  b.ball('patina', ...p(0,h+.86,lean+.05), .139, .116, .153, 8);
  for (const s of sides) {
    const raised = !seated && s < 0;
    const knee = p(s*.17,raised ? .76 : .49,seated ? .37 : .08);
    limb(p(s*.11,h,0), knee, .119, .091);
    const foot = p(s*.17, raised ? .52 : .065, seated ? .48 : raised ? -.42 : .08);
    limb(knee, foot, .086, .107);
    b.ball('patina', ...foot, .1, .07, .16, 6);
    const elbow = p(s*.26,h+.25,lean+.06);
    limb(p(s*.19,h+.5,lean), elbow, .089, .07);
    limb(elbow, p(s*.15,h+(seated ? .46 : .02),lean+(seated ? .39 : .15)), .064, .052);
    if (seated) b.quad('bronze', p(0,.94,.62), p(s*.205,.98,.59), p(s*.205,1.23,.71), p(0,1.19,.74));
  }
}

export function draw(b, sign) {
  const pour = (...args) => slab(b, 'carved', ...args);
  for (const [l,r,a,d,h] of wings) {
    pour((l+r)/2, -7, (a+d)/2, r-l, h+7, d-a);
    slab(b,'patina',(l+r)/2,h,(a+d)/2,r-l+.06,.07,d-a+.06);
  }
  for (let i = -3; i < 4; i++) b.floor('pavers', i*8, 15, 8, 16, .14, 3);
  for (let i = -1; i <= 1; i++) b.floor('pavers', i*9, -3, 9, 20, .14, 3);
  arcade(b, false, 3, -11, 5, 3.1);
  arcade(b, true, 4, -7, 4, 2);
  for (const y of [-1.5, 2.7]) {
    slab(b,'glass',-9.55,y,-6.96,2.38, y < 0 ? 3.55 : 2.44,.11);
    slab(b,'glass',-7.95,y,-9,.12,y < 0 ? 3.55 : 2.44,2.85);
  }
  pour(5.5, 7.1, -12.1, 3, 1.25, 3);
  scoop(b, 4, 8.35, -12.1, true);
  for (const x of [-23, -16]) scoop(b, x, 7.25, 7.6);
  for (let i = 0; i < 5; i++) {
    slab(b,'glass',-47+i*4, .45, 11.04, 3.4, 2.7, .1);
    pour(-47+i*4, 3.15, 11.38, 3.7, .33, .85);
    slab(b,'glass',-8+i*3.6, 3.4, -32.04, 2.8, 2.1, .1);
  }

  // Gallery: stone infill, a deep shadow box between paired roof lights, and the stair.
  slab(b,'porcelain',19,-.2,10.54,16,9.15,.12);
  slab(b,'porcelain',10.96,-.2,-1.7,.1,9.15,24.5);
  for (const x of [13,25]) scoop(b,x,10.8,10.5);
  slab(b,'glass',19,6.8,10.64,6,3.8,.12);
  for (const x of [15.8,22.2]) pour(x,1,10.93,.44,10.8,.94);
  pour(19,10.56,10.95,6.84,1.35,1);
  slab(b,'glass',10.84,3.25,-5.7,.15,5.68,3.5);
  for (const h of [5.1,7]) slab(b,'patina',10.74,h,-5.7,.12,.08,3.5);
  // Graphic exhibition hangings on the gallery's stone wall.
  for (const [i,key] of ['teal','cherry','cobalt'].entries()) {
    const z = 1.3 + i*2.7;
    slab(b,key,10.81,2.26,z,.08,3.7,2.16);
    const p = (t,r) => pt(10.73,4.32+r*Math.sin(t),z+r*Math.cos(t));
    for (let j = 0; j < 20; j++) {
      const t = i*1.6 + j*.25;
      b.quad('honey',p(t,.88),p(t+.25,.88),p(t+.25,.62),p(t,.62));
    }
    slab(b,'ivory',10.67,3.18,z-.24,.06,2.35,.2);
    for (const y of [2.57,2.73]) slab(b,'ivory',10.75,y,z,.06,.062,1.35);
    slab(b,'goldLight',10.7,5.99,z,.35,.08,1.48);
  }
  pour(8.6,.6,-9.6,4.8,2.6,2.1);
  pour(8.6,6.05,-9.52,4.8,1.73,2.4);
  pour(6.38,3.2,-9.52,.36,2.85,2.4);
  slab(b,'glass',8.62,3.2,-10.45,4.1,2.85,.27);
  for (const x of [7.6,8.6,9.6]) slab(b,'bronze',x,3.2,-10.28,.074,2.85,.09);
  for (let i = 0; i < 12; i++) {
    const y = 1.44 + i*.16, z = -4.7 - i*.34;
    pour(8.6,.35,z,4.8,y-.35,.34);
    slab(b,'ivory',8.6,y-.055,z+.16,4.8,.055,.09);
    if (i % 4 === 3) b.rod('patina',pt(6.46,y,z),pt(6.46,y+.81,z),.042);
  }
  b.rod('patina',pt(6.46,2.25,-4.7),pt(6.46,4.01,-8.44),.055);
  bronze(b,6.4,-4.21,false);
  sign(...pt(8.63,6.89,-8.28),3.7,.84,'نگارخانه نیاوران','Niavaran Gallery','#54412e','#fff4da');
  sign(...pt(-10.68,2.3,3),3.42,.58,'سالن خلیج فارس','Persian Gulf Hall','#45342b','#ffedc3',Math.PI/2);

  // Off-axis portal and shallow stepped reflecting pools on either side of the crossing.
  for (const x of [3.9,7.7]) pour(x,-.1,12.4,.8,4,.56);
  pour(5.8,3.9,12.4,4.6,1.04,.56);
  slab(b,'patina',5.8,4.94,12.4,4.7,.08,.65);
  slab(b,'goldLight',5.8,3.84,12.4,2.45,.06,.12);
  sign(...pt(5.8,4.42,12.72),4.42,.94,site.fa,site.name,'#203c3a','#fff2d6');
  b.rod('patina',pt(5.8,4.98,12.4),pt(5.8,7.52,12.4),.045,.031);
  const flag = (i,j) => pt(5.8+.21*i,7.47-.32*j-.09*Math.sin(.46*i),12.4+.12*Math.sin(i));
  for (let i = 0; i < 8; i++) for (const [j,key] of ['leaf','white','red'].entries())
    b.quad(key,flag(i,j),flag(i+1,j),flag(i+1,j+1),flag(i,j+1));
  for (const [a,d,n] of [[-14,4.3,4],[7.3,11,1]]) {
    b.box('carved',(a+d)/2,-.12,12.44,d-a,1.1,.48);
    for (let i = 0; i < n; i++) {
      const w = (d-a)/n, x = a+(i+.5)*w, y = x*.116 + .57;
      pour(x,y-1.1,10.9,w,1.1,2.6);
      slab(b,'poolTile',x,y,10.93,w-.19,.025,2.4);
      b.box('patina',x,.72,12.05,.23,.09,.38);
      b.rod('spray',[x,.76,11.89],pt(x,y,11.76),.05,.075);
    }
  }
  for (let i = 0; i < 4; i++) b.box('carved',5.8,.1,9.97+i*.65,2.96,.14+.066*i,.65);
  b.floor('lampPool',5.8,13.7,6,6,.18);

  for (const [x,z,w,d,h,kind] of [[-3.6,2.3,3.6,3.6,8,'plane'],[-.7,-4,3,3,9,'cedar'],
    [-10,16,8,3.6,14,'plane'],[15,16,8,3.6,12,'plane']]) {
    b.box('carved',x,.05,z,w,.56,d);
    b.box('leaf',x,.61,z,w-.5,.09,d-.5);
    b.tree(x,z,h,kind,.65);
    for (let i = 0; i < 14; i++) {
      const u = x+(w-.85)*Math.sin(7*i)*.5, v = z+(d-.85)*Math.cos(7*i)*.5;
      b.disc(i%4 ? 'rose' : 'ivory',u,v,.7,.092,.09,.07,5);
    }
  }
  bronze(b,0,-2.49,true);
  // Old garden qanat: axial rill, eight-sided basin and the plane-tree avenue.
  for (let x = -24; x <= 24; x += 8) {
    b.floor('pavers',x,29,8,12,.14,3);
    b.box('carved',x,.1,29,8,.14,1.1);
    b.floor('poolTile',x,29,8,.76,.25,2);
  }
  b.disc('carved',0,29,.12,2.75,2.75,.6,8);
  b.disc('poolTile',0,29,.72,2.52,2.52,.025,8);
  for (let x = -24; x <= 24; x += 8) for (const z of [24,34]) {
    if (z === 24 && x === 8) continue;
    b.tree(x,z,11 + 2*Math.sin(x+z),'plane',.12);
    b.rod('steel',[x+1,.12,z],[x+1,3.6,z],.072,.048);
    b.disc('light',x+1,z,3.54,.18,.18,.2,8);
    b.disc('patina',x+1,z,3.74,.26,.26,.075,8);
    b.floor('lampPool',x+1,z,7,7,.17);
  }
}
