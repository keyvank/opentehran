import { beam, display, plaque } from '../architecture.js';
import { lamp } from '../tarasht.js';

export const cells = [
  {
    id: 'R127-C129',
    name: 'Alborz Hospital · Vesal',
    view: [17.25, -270.85, -.84, .19],
    walk: [[3.75, -271.83], [11.18, -274.8], [22.6, -279.37]],
    sites: [[3, -293], [28, -216], [212, -264]],
    notes: 'The Alborz drop-off has a covered entrance and a pedestrian crossing, with Vesal Book House and Giv Cafe on nearby streets.',
  },
  {
    id: 'R127-C130',
    name: 'Book Exchange Center · Yekom',
    view: [346.32, -209.57, -.39, .21],
    walk: [[330.77, -219.27], [342.19, -217.9], [353.61, -216.53]],
    sites: [[355, -230], [363, -215], [365, -202], [362, -188], [281, -265]],
    notes: 'The book exchange faces Yekom, with greenhouse trellises at the corner, two café terraces and an optician on Palestine Street.',
  },
];

const sides = [-1, 1];
const solids = [];
export function blocked(x, z, drive) {
  if (x < -1 || x > 400 || z < -310 || z > -185) return false;
  const pad = drive ? .82 : .13;
  return solids.some(([a, t, c, s, w, d]) =>
    Math.abs((x-a)*c + (z-t)*s) < w + pad && Math.abs((z-t)*c - (x-a)*s) < d + pad);
}

// Endpoints are directed scene.pack edges. u is measured from the midpoint
// along the wall, v out onto the pavement. Keep the pack's building and roof.
function frontage(root, b, [x, z], [a, t]) {
  const length = Math.hypot(a-x, t-z), c = (a-x)/length, s = (t-z)/length;
  const at = (u, v) => [(x+a)/2 + u*c - v*s, (z+t)/2 + u*s + v*c];
  const p = (u, y, v) => [(x+a)/2 + u*c - v*s, y, (z+t)/2 + u*s + v*c];
  const solid = (u, v, w, d) => solids.push([...at(u,v), c, s, w/2, d/2]);
  function box(key, u, y, v, w, h, d) {
    beam(b, key, p(u-w/2,y+h/2,v), p(u+w/2,y+h/2,v), d, h);
    for (const k of sides)
      b.wall(key, at(u+k*w/2,v+k*d/2), at(u+k*w/2,v-k*d/2), y, h);
  }
  function face(key, u, y, v, w, h, rep = 0) {
    b.wall(key, at(u-w/2,v), at(u+w/2,v), y, h, rep ? w/rep : 1, rep ? h/rep : 1);
  }
  function floor(key, u, v, w, d, y, rep = 0) {
    b.quad(key, p(u-w/2,y,v+d/2), p(u+w/2,y,v+d/2), p(u+w/2,y,v-d/2), p(u-w/2,y,v-d/2),
      rep ? w/rep : 1, rep ? d/rep : 1);
  }
  function sign(u, y, v, w, h, fa, en, bg, ink = '#fff', frame = 'steel') {
    box(frame, u, y-h/2-.06, v-.095, w+.12, h+.12, .16);
    const m = plaque(root, ...p(u,y,v), w, h, fa, en, bg, ink, Math.atan2(-s,c));
    // Let the parent's terrain pass lift both ends with the backing board.
    m.updateMatrix();
    m.geometry.applyMatrix4(m.matrix);
    m.position.set(0,0,0);
    m.rotation.set(0,0,0);
  }
  function pavement(start, end, depth, track, gap) {
    const w = end-start, u = (start+end)/2, n = Math.ceil(w/1.45);
    floor('sidewalk', u, depth/2, w, depth, .143, 3.4);
    floor('tactile', u, track, w, .29, .156, .32);
    for (let i=0; i<n; i++) {
      const q = start + (i+.5)*w/n;
      if (gap && Math.abs(q-gap[0]) < gap[1]) continue;
      box(i%2 ? 'curb' : 'curbo', q, .012, depth, w/n-.014, .18, .19);
    }
  }
  function tree(u, v, h, kind = 'plane') {
    const w = kind === 'plane' ? 1.24 : .75;
    box('cladding', u, .13, v, w, .29, w);
    floor('earth', u, v, w-.105, w-.105, .426);
    b.tree(...at(u,v), h, kind, .15);
    solid(u,v,w,w);
  }
  function light(u, v) {
    lamp(b, ...at(u,v), -s, c);
    solid(u,v,.29,.29);
  }
  return { b, length, at, p, solid, box, face, floor, sign, pavement, tree, light };
}

function bench({ box, floor, solid }, u, v) {
  for (const k of sides) {
    box('iron', u+k*.81, .14, v, .09, .43, .52);
    box('iron', u+k*.81, .49, v-.23, .07, .64, .07);
  }
  for (let i=0; i<4; i++) {
    box('earth', u, .55, v-.18+i*.12, 2.18, .075, .109);
    box('earth', u, .72+i*.11, v-.18, 2.18, .093, .065);
  }
  floor('shadow', u, v, 3.1, 1.35, .154);
  solid(u,v,2.18,.54);
}

function doors({ box, face }, u, w, trim, stripe) {
  face('glass', u, .14, .26, w, 2.77);
  for (const k of [-.5, 0, .5]) box(trim, u+k*w, .14, .32, .073, 2.79, .1);
  for (const k of sides) {
    box(trim, u+k*.19, 1.03, .44, .047, .63, .064);
    face(stripe, u+k*w/4, 1.2, .381, w/2-.1, .12);
  }
  for (const y of [.15, 2.42, 2.87]) box(trim, u, y, .32, w, .078, .11);
}

function hospital(root, b) {
  // Two-storey, 16.16 × 25.63 m mapped block just east of Vesal.
  const front = frontage(root,b,[2,-276],[17,-282]);
  const wing = frontage(root,b,[17,-282],[8,-306]);
  for (const f of [front, wing]) {
    const w = f.length, n = f === front ? 6 : 10;
    f.box('cladding', 0, 0, .055, w, 7.36, .18);
    f.face('porcelain', 0, .22, .16, w, 6.95, 2.25);
    f.box('teal', 0, 6.91, .21, w+.14, .26, .21);
    f.box('cladding', 0, 7.33, .05, w+.48, .16, .86);
    for (let i=0; i<n; i++) {
      const u = (i+.5-n/2)*w/n;
      for (const y of f === front ? [4.57] : [1.32,4.57]) {
        f.face('glass', u, y, .195, w/n-.35, 1.82);
        f.box('steel', u, y, .25, .079, 1.83, .075);
        f.box('steel', u, y+1.33, .25, w/n-.32, .074, .076);
        f.box('white', u, y-.11, .33, w/n-.24, .12, .49);
        f.box('teal', u, y+1.84, .38, w/n-.21, .075, .56);
      }
    }
    f.solid(0,.29,w,.58);
  }
  wing.pavement(-12.7,12.7,3.8,1.94);
  for (const u of [-8, 3, 10.2]) wing.tree(u,2.95,5.6,'cypress');
  wing.sign(1.3,3.85,.36,5.24,.91,'بیمارستان البرز','ALBORZ HOSPITAL','#135567');
  const { box, face, p, sign, floor, solid } = front;
  front.pavement(-9.85,14.4,6.1,4.52,[.45,1.58]);
  floor('roadway', 2.6, 8.62, 26.4, 5.18, .068, 5.2);
  for (let i=0; i<6; i++) floor('wear', .45, 6.49+i*.81, 2.56, .38, .083);
  for (const u of [-6.6,7.53]) floor('yellow', u, 6.39, 9.32, .095, .082);
  floor('tactile', .45, 2.31, .315, 3.98, .16, .32);
  // Separate red casualty bay and steel-framed sliding doors.
  face('glass', 0, .32, .22, 15.92, 3.2);
  for (let i=-5; i<=5; i++) box('white', i*1.48, .17, .27, .086, 3.46, .12);
  doors(front,.45,3.6,'steel','jade');
  doors(front,-5.85,3.08,'red','red');
  box('red', -5.85, 2.98, 1.72, 4.12, .26, 3.38);
  box('white', -7.64, .13, 2.92, .23, 2.86, .23);
  solid(-7.64,2.92,.23,.23);
  box('fluorescent', -5.85, 2.94, 2.44, 2.52, .045, .12);
  sign(-5.85,3.47,3.51,3.91,.84,'اورژانس','EMERGENCY','#b41e2f');
  box('white', -5.43, 4.28, .36, 2.44, 2.45, .54);
  box('red', -5.43, 4.64, .71, .58, 1.73, .18);
  box('red', -5.43, 5.22, .71, 1.74, .57, .19);
  // A deep, lit porte-cochère, with two free-standing piers and handrails.
  box('cladding', .45, 3.21, 1.76, 8.28, .34, 3.65);
  box('teal', .45, 3.41, 1.78, 8.38, .26, 3.71);
  sign(.45,4.03,3.69,7.88,1.35,'بیمارستان البرز','ALBORZ HOSPITAL','#086576','#fcf8df','ivory');
  for (const k of sides) {
    const u = .45+3.68*k, r = .45+2.18*k;
    box('cladding', u, .13, 3.02, .44, 3.1, .55);
    box('teal', u, .14, 3.02, .48, .58, .59);
    box('jade', u, .88, 3.307, .11, 2.24, .04);
    solid(u,3.02,.48,.59);
    for (const v of [.75,1.89,2.89]) box('steel', r, .14, v, .06, .94, .06);
    for (const y of [.68,1.08]) beam(b,'steel',p(r,y,.69),p(r,y,2.95),.066);
    solid(r,1.8,.07,2.3);
    for (const v of [1.12,2.71]) box('fluorescent', .45+1.84*k, 3.17, v, 2.82, .045, .12);
  }
  for (const u of [-7.3,-4.5,-1.55,2.45,5.4,8.05]) {
    box('iron', u, .13, 5.71, .155, .8, .155);
    box('red', u, .69, 5.71, .168, .17, .168);
    box('white', u, .74, 5.71, .174, .05, .174);
    solid(u,5.71,.17,.17);
  }
  bench(front,6.27,1.27);
  front.tree(-8.66,2.01,6.9);
  front.tree(9.56,2.46,6.4);
  front.light(12.88,5.62);
  floor('lampPool', .45, 2.37, 10, 7, .18);
}

// Recessed bookcases behind a shared sheet of glazing; individual spine
// heights, gilt bands and shelf lights are visible right down at eye level.
const bindings = ['cherry','bronze','trainBlue','ivory','teal','earth','orange','plum','leaf'];
function books({ box, face }, u, w) {
  const n = Math.floor(w/.121), step = (w-.14)/n;
  box('umber', u, .16, .12, w, 2.72, .21);
  for (let row=0; row<6; row++) {
    const y = .33+row*.4;
    box('earth', u, y, .33, w, .05, .31);
    for (let i=0; i<n; i++) {
      const x = u+(i+.5-n/2)*step, j = i*7+row*11+Math.floor(Math.abs(u)*3);
      const h = .267+.064*Math.sin(j*1.15);
      face(bindings[j%bindings.length], x, y+.05, .425, step-.008, h);
      if (j%3) face('ivory', x, y+h, .429, step-.02, .023);
    }
  }
  for (const k of sides) box('bronze', u+k*w/2, .15, .41, .085, 2.74, .19);
  box('light', u, 2.79, .44, w-.16, .046, .1);
  face('clear', u, .24, .51, w, 2.61);
}

function vesal(root,b) {
  const f = frontage(root,b,[21,-219],[29,-196]);
  f.pavement(-11.95,9.12,3.24,1.55);
  f.box('umber', -5.88, .04, .094, 11.92, 4.19, .23);
  f.face('faience', -5.88, 3.86, .23, 11.86, .34, .68);
  for (const u of [-10.36,-7.39,-1.44]) books(f,u,2.93);
  doors(f,-4.41,2.94,'bronze','ivory');
  f.box('metal', -5.88, 2.88, .47, 12.02, .18, 1.08);
  f.sign(-5.88,3.48,.57,8.48,1.08,'کتابسرای وصال','VESAL BOOK HOUSE','#6d2528','#ffe6ab','bronze');
  f.solid(-5.88,.27,11.93,.55);
  bench(f,2.12,.84);
  f.tree(5.2,2.39,6.8);
}

function cafe(f, u, w, fa, en, fabric, bg, bookcase = false) {
  const { box, p, b, at, solid } = f;
  box('umber', u, .07, .092, w, 4.24, .23);
  doors(f,u,1.98,'bronze','ivory');
  for (const k of sides) {
    const x = u+k*(w/4+.5), span = w/2-1.11;
    if (k === 1 && bookcase) books(f,x,span);
    else {
      display(b, at(x-span/2,.25), at(x+span/2,.25), .33, 2.57, k===1 ? 14 : 5);
      box('bronze', x, .28, .32, .066, 2.61, .095);
      box('earth', x, .28, .4, span, .14, .42);
      f.face('clear', x, .48, .41, span, 2.36);
    }
  }
  solid(u,.3,w,.6);
  f.sign(u,3.75,.41,w-.43,1.03,fa,en,bg,'#fff0c9','bronze');
  for (let i=0; i<17; i++) {
    const l = u-w/2+i*w/17, r = l+w/17, key = i%2 ? 'ivory' : fabric;
    b.quad(key,p(l,3.16,.19),p(r,3.16,.19),p(r,2.68,2.22),p(l,2.68,2.22));
    f.face(key,(l+r)/2,2.47,2.22,w/17,.21);
  }
  // A pair of chairs and a tea table sit under the fabric, inside the walk.
  const x = u-w*.274;
  box('iron', x, .14, 1.44, .09, .73, .09);
  box('earth', x, .84, 1.44, .74, .075, .72);
  for (const k of sides) {
    box('ivory', x+.18*k, .92, 1.44, .106, .12, .106);
    box('iron', x+.69*k, .14, 1.44, .11, .47, .11);
    box(fabric, x+.69*k, .59, 1.44, .46, .08, .5);
    box(fabric, x+.89*k, .64, 1.44, .067, .53, .49);
  }
  f.floor('shadow', x, 1.44, 2.76, 1.64, .151);
  solid(x,1.44,1.86,.74);
  f.tree(u+w*.38,1.31,1.96,'cypress');
}

function exchange(root,b) {
  const f = frontage(root,b,[330,-222],[355,-219]);
  const { box, face, p, sign } = f;
  f.pavement(-12.55,12.22,4.57,2.62);
  box('brick', 0, .02, .05, 25.16, 7.16, .18);
  face('bond', 0, .13, .157, 25.16, 7.02, 2.6);
  box('teal', 0, 6.77, .23, 25.26, .22, .47);
  box('cladding', 0, 7.13, .12, 25.32, .175, .84);
  face('faience', 0, 3.33, .17, 25.1, .65, .76);
  for (let i=-4; i<=4; i++) {
    const u = i*2.7;
    face('glass',u,4.56,.21,2.19,1.82);
    box('bronze',u,4.55,.29,.072,1.84,.12);
    box('ivory',u,4.44,.32,2.26,.12,.43);
    for (const k of sides) box('stoneRose',u+k*1.13,4.52,.33,.13,1.95,.36);
  }
  doors(f,0,3.72,'bronze','ivory');
  for (const k of sides) {
    for (let i=0; i<3; i++) books(f,k*(4.08+i*3.23),3.12);
    box('teal', k*2.2, .15, .33, .55, 4.17, .58);
    // Oversized bindings flank the lobby.
    for (let i=0; i<4; i++) {
      const u = k*(3.04+i*.47), h = 2.78+.22*Math.sin(i*4);
      box(bindings[i+1],u,.17,.64,.437,h,.33);
      for (const y of [.42,.55,h-.21]) face('bronze',u,y,.811,.42,.058);
    }
    f.solid(k*3.73,.65,1.9,.34);
    box('bronze', k*3.32, .15, 1.72, .177, 4.18, .177);
    f.solid(k*3.32,1.72,.18,.18);
    bench(f, k*8.01, 1.07);
    f.tree(k*10.83,3.79,6.84);
  }
  f.solid(0,.32,25.16,.64);
  // The door hood is an open book. Each leaf rolls up from the central
  // binding and terminates in three bands of cream-coloured page edges.
  for (const k of sides) {
    const page = (i,y,v) => p(k*i*.55,4.11+y+.48*Math.sin(i*.32),v);
    for (let i=0; i<8; i++) {
      b.quad('teal',page(i,0,.13),page(i+1,0,.13),page(i+1,0,2.36),page(i,0,2.36));
      for (let j=0; j<3; j++) {
        const y = .08+j*.107;
        b.quad('ivory',page(i,y,2.32),page(i+1,y,2.32),page(i+1,y+.09,2.32),page(i,y+.09,2.32));
      }
      beam(b,'bronze',page(i,.04,2.35),page(i+1,.04,2.35),.12,.09);
      beam(b,'teal',page(i,.41,2.3),page(i+1,.41,2.3),.12,.088);
    }
  }
  sign(0,3.49,1.91,6.85,1.21,'مرکز تبادل کتاب','BOOK EXCHANGE CENTER','#153c44','#ffedc5','bronze');
  box('goldLight', 0, 2.83, 1.73, 6.48, .058, .12);
  f.floor('lampPool', 0, 1.42, 10, 6, .18);
  f.light(-9.16,4.04);

  // The greenhouse projects six metres beyond the exchange, almost to
  // Yekom's centreline. Wrap its planting and trellis onto the east wall.
  const g = frontage(root,b,[368,-211],[368,-217]);
  g.pavement(-2.87,2.99,5.43,3.35);
  g.face('glass',0,.19,.09,5.98,3.62);
  for (let i=-4; i<=4; i++) g.box('rail',i*.704,.15,.23,.077,3.72,.13);
  for (let i=0; i<4; i++) g.box('rail',0,.93+i*.81,.24,5.95,.062,.15);
  g.sign(0,4.1,.38,5.74,1.03,'گلخانه مرکز','GREENHOUSE CENTER','#175e42');
  g.solid(0,.15,5.98,.32);
  for (let i=-2; i<=2; i++) g.tree(i*1.13,1.18,2.91-.33*Math.cos(3*i),'cypress');
}

function optic(root,b) {
  // Alborz Optic is on the west-facing edge of the Palestine/Parastou lot.
  const f = frontage(root,b,[280,-287],[276,-264]);
  f.pavement(1.3,11.48,1.66,1.01);
  f.box('cobalt',6.5,.06,.113,10.05,4.34,.26);
  f.face('glass',6.5,.36,.25,9.71,2.64);
  doors(f,9.43,2.02,'steel','azure');
  for (const u of [2.4,4.61,6.82]) {
    f.box('steel',u,.19,.32,.067,2.81,.11);
    for (let i=0; i<4; i++) f.box('ivory',u+1,.5+i*.53,.39,1.89,.047,.29);
  }
  f.solid(6.5,.27,10.05,.55);
  f.sign(8.15,3.72,.41,6.05,1.12,'عینک البرز','ALBORZ OPTIC','#152953');
  for (const u of [2.44,3.91]) {
    const lens = i => f.p(u+.594*Math.cos(i*Math.PI/12),3.69+.51*Math.sin(i*Math.PI/12),.47);
    for (let i=0; i<24; i++) beam(b,'goldLight',lens(i),lens(i+1),.093);
  }
  f.box('goldLight',3.17,3.76,.47,.42,.093,.09);
}

export function build(root,b) {
  hospital(root,b);
  vesal(root,b);
  const giv = frontage(root,b,[205,-264],[215,-263]);
  giv.pavement(-5.04,5.04,5.37,3.09);
  cafe(giv,0,9.95,'کافه گیو','GIV CAFE','cherry','#772228');
  giv.tree(-4.06,4.42,6.3);
  exchange(root,b);
  const row = frontage(root,b,[365,-190],[367,-205]);
  row.pavement(-7.56,7.52,5.97,3.35);
  cafe(row,3.78,7.42,'کافه کتاب ٢٧','CAFE KETAB 27','teal','#15545a',true);
  cafe(row,-3.78,7.42,'کافه سورین','SORIN CAFE','orange','#713722');
  row.tree(-5.88,5,6.8);
  row.light(6.69,5.24);
  optic(root,b);
}
