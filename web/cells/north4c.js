// Taleghani and Rasht. Both venue pins fall on existing kind-17 lots:
// dress their public faces and leave the street pack in charge of the shells.
import { beam } from '../architecture.js';
import { graphic, lambert, mats } from '../scenery.js';

export const cells = [
  {
    id: 'R125-C131',
    name: 'Parsa Hotel · Taleghani',
    view: [601.5, -729.2, 2.832, .26],
    walk: [[582, -714.9], [600, -715.29], [616, -715.63], [628, -715.9]],
    sites: [[610, -710], [573, -701], [631, -708], [651, -698]],
    notes: 'Follow Taleghani’s south pavement from Jahan Hotel past Parsa’s brass marquee toward Bank Saderat and Tehran Pediatrics Hospital.',
  },
  {
    id: 'R125-C132',
    name: 'Yar Mansion · Rasht Street',
    view: [858.5, -581.9, .112, .206],
    walk: [[847, -587.1], [860, -591.3], [874, -595.84]],
    sites: [[860, -592], [838, -590]],
    notes: 'The north pavement of Rasht passes the film office and the striped terrace beneath Yar Mansion’s turquoise balcony.',
  },
];

const sides = [-1, 1];
const solids = [];
export function blocked(x, z, drive) {
  if (x < 566 || x > 890 || z < -724 || z > -570) return false;
  const pad = drive ? .72 : .12;
  return solids.some(([a,t,c,s,w,d]) =>
    Math.abs((x-a)*c + (z-t)*s) < w+pad && Math.abs((z-t)*c - (x-a)*s) < d+pad);
}

// One sheet: six enamel panels, Parsa's vertical blade and the two types
// of sash. The narrow frames and curtains need no individual meshes.
const labels = [
  ['هتل پارسا', 'P A R S A   H O T E L', '#173437', '#ffe4a3'],
  ['عمارت یار', 'YAR  MANSION   •   CAFÉ', '#0b514d', '#fff0c8'],
  ['هتل جهان', 'JAHAN HOTEL', '#792e30', '#ffe3b4'],
  ['بانک صادرات ایران', 'BANK SADERAT IRAN', '#163675', '#fff'],
  ['بیمارستان کودکان تهران', 'TEHRAN PEDIATRICS HOSPITAL', '#116078', '#fff'],
  ['ارمیا فیلم', 'ERMIA FILM', '#25202b', '#f7d8a2'],
];
function finishes() {
  const ink = graphic(1024, 768, c => {
    for (const [i,[fa,en,bg,fg]] of labels.entries()) {
      c.fillStyle = bg;
      c.fillRect(0,i*128,512,128);
      c.strokeStyle = c.fillStyle = fg;
      c.lineWidth = 2;
      c.strokeRect(7,i*128+7,498,114);
      c.textBaseline = 'middle';
      c.textAlign = 'center';
      c.font = 'bold 65px Vazir';
      c.direction = 'rtl';
      c.fillText(fa,256,i*128+43,467);
      c.font = 'bold 28px Inter, sans-serif';
      c.direction = 'ltr';
      c.fillText(en,256,i*128+98,466);
    }
    c.fillStyle = '#143637';
    c.fillRect(512,0,128,768);
    c.strokeStyle = c.fillStyle = '#ffdb8d';
    c.lineWidth = 4;
    c.strokeRect(521,9,110,750);
    c.font = 'bold 100px Georgia, serif';
    for (let j = 0; j < 5; j++) c.fillText('PARSA'[j],576,157+j*127,85);
    for (const y of [59,709]) {
      c.save();
      c.translate(576,y);
      for (let i = 0; i < 2; i++) {
        c.rotate(Math.PI/4);
        c.strokeRect(-18,-18,36,36);
      }
      c.restore();
    }
    const glass = c.createLinearGradient(0,0,0,384);
    glass.addColorStop(0,'#1f333c');
    glass.addColorStop(.52,'#627e83');
    glass.addColorStop(1,'#18262c');
    c.fillStyle = glass;
    c.fillRect(640,0,384,384);
    // Narrow casements and coloured diamond transoms at Yar.
    c.fillStyle = '#114741';
    for (let i = 0; i <= 3; i++) c.fillRect(640+i*62,0,6,384);
    for (const y of [0,93,233,376]) c.fillRect(640,y,192,8);
    for (let j = 0; j < 2; j++) for (let i = 0; i < 4; i++) {
      c.save();
      c.translate(664+48*i,27+43*j);
      c.rotate(Math.PI/4);
      c.fillStyle = ['#d58b39','#4cafa7','#af4038','#245684'][(i+j*2)%4];
      c.fillRect(-15,-15,30,30);
      c.strokeStyle = '#dbbd80';
      c.lineWidth = 2;
      c.strokeRect(-15,-15,30,30);
      c.restore();
    }
    for (let i = 0; i < 6; i++) {
      c.fillStyle = i%2 ? '#a58a69' : '#ecd6ac';
      for (const k of sides) c.fillRect(928+k*(90-i*8)-4,0,8,346-i*4);
    }
    c.fillStyle = '#253133';
    c.fillRect(832,72,192,8);
    c.fillRect(925,0,6,384);
    // A kite mural for the children's hospital.
    c.fillStyle = '#85d4d7';
    c.fillRect(640,384,384,384);
    c.strokeStyle = '#fff8d9';
    c.lineWidth = 6;
    c.beginPath();
    c.moveTo(831,578);
    c.bezierCurveTo(982,726,774,662,750,767);
    c.stroke();
    for (let i = 0; i < 4; i++) {
      const tips = [[802,400],[946,507],[858,649],[701,546],[802,400]];
      c.beginPath();
      c.moveTo(824,526);
      c.lineTo(...tips[i]);
      c.lineTo(...tips[i+1]);
      c.fillStyle = ['#e95435','#fff4ba','#288598','#f9b41f'][i];
      c.fill();
    }
  });
  mats.n4cInk = lambert(0xffffff, ink, { emissive: 0x8e826e, emissiveMap: ink });
}

// Directed scene.pack edges. u is measured from the midpoint; v points
// outwards. Keep the signs and collision bounds in the same frame.
function edge(b, [x,z], [a,t]) {
  const length = Math.hypot(a-x,t-z), c = (a-x)/length, s = (t-z)/length;
  const at = (u,v) => [(x+a)/2+u*c-v*s, (z+t)/2+u*s+v*c];
  const p = (u,y,v) => [(x+a)/2+u*c-v*s, y, (z+t)/2+u*s+v*c];
  const block = (u,v,w,d) => solids.push([...at(u,v),c,s,w/2,d/2]);
  function face(key,u,y,v,w,h,n=1,m=1) {
    b.wall(key,at(u-w/2,v),at(u+w/2,v),y,h,n,m);
  }
  function floor(key,u,y,v,w,d,rep=0) {
    const l=u-w/2, r=u+w/2, f=v+d/2, back=v-d/2;
    b.quad(key,p(l,y,f),p(r,y,f),p(r,y,back),p(l,y,back),rep?w/rep:1,rep?d/rep:1);
  }
  function box(key,u,y,v,w,h,d) {
    floor(key,u,y+h,v,w,d);
    if (y>1.8) floor(key,u,y,v,w,d);
    for (const k of sides) {
      face(key,u,y,v+k*d/2,w*k,h);
      b.wall(key,at(u+k*w/2,v+k*d/2),at(u+k*w/2,v-k*d/2),y,h);
    }
  }
  function panel(id,u,y,v,w,h) {
    const [i,j,du,dv] = id < 6 ? [0,id*128,512,128] : [
      [512,0,128,768], [640,0,192,384], [832,0,192,384], [640,384,384,384],
    ][id-6];
    const l=(i+2)/1024, r=(i+du-2)/1024, top=1-(j+2)/768, bottom=1-(j+dv-2)/768;
    face('n4cInk',u,y,v,w,h);
    b.parts.n4cInk.uv.splice(-8,8,l,bottom,r,bottom,r,top,l,top);
  }
  return { p, at, length, block, face, box, floor, panel };
}

function parsa(b) {
  const { p, at, face, floor, box, block, panel } = edge(b,[614,-712],[600,-712]);
  face('porcelain',0,0,.155,14,18,3.5,4.5);
  face('glass',0,.12,.19,13.7,3.66);
  block(0,.15,14,.32);
  for (const k of sides) {
    for (const u of [2.28,4.35,6.42]) box('bronze',k*u,.08,.23,.095,3.77,.12);
    // Narrow bays of fluted stone with a continuous projecting sill.
    for (const u of [1.32,4.02,6.71]) {
      box('cladding',k*u,3.9,.285,.44,13.72,.38);
      face('bronze',k*u,4.1,.488,.067,13.33);
    }
    for (let j=0;j<4;j++) {
      const y=4.53+j*3.23;
      for (const u of [2.67,5.36]) {
        panel(8,u*k,y,.205,1.96,2.35);
        if ((u<4) === (j%2===0)) face('steel',u*k,y+1.91,.222,1.96,.44);
      }
      box('stucco',4.04*k,y-.15,.37,5.61,.14,.56);
    }
    box('bronze',k*1.14,4.1,.44,.113,13.39,.24);
    box('teal',k*4.85,.13,1.24,.92,.6,.92);
    box('bronze',k*4.85,.69,1.24,.99,.09,.99);
    block(k*4.85,1.24,.99,.99);
    b.tree(...at(k*4.85,1.24),1.81,'hedge',.78);
  }
  box('teal',0,4,.32,2.04,14.53,.39);
  panel(6,0,5.16,.532,1.56,11.94);
  for (const [y,w] of [[17.55,14.24],[17.86,14.03],[18.16,4.17],[18.46,2.85]])
    box('stucco',0,y,.19,w,.22,.93);

  // Faceted drum and brass revolving leaves under the canopy.
  const ring = i => at(1.63*Math.sin(i*Math.PI/12),.18+1.63*Math.cos(i*Math.PI/12));
  for (let i=-6;i<6;i++) {
    const l=ring(i), r=ring(i+1);
    b.wall('bronze',l,r,2.49,.18);
    b.wall('bronze',l,r,.14,.11);
    if (i<-2 || i>=2) b.wall('clear',l,r,.25,2.24);
    if (i%2===0) b.box('bronze',l[0],.17,l[1],.066,2.35,.066);
  }
  const [endX,endZ] = ring(6);
  b.box('bronze',endX,.17,endZ,.066,2.35,.066);
  for (const i of [-4,0,4]) {
    b.wall('glass',at(0,.18),ring(i),.19,2.26);
    b.wall('bronze',at(0,.18),ring(i),1.13,.052);
  }
  block(0,.94,3.24,1.78);
  floor('cherry',0,.143,2.29,2.61,2.15);
  box('metal',0,2.61,1.46,9.12,.27,2.94);
  box('rail',0,2.88,1.44,9.05,1.15,2.83);
  panel(0,0,2.9,2.87,6.82,1.1);
  for (const k of sides) {
    box('light',k*2.9,2.566,1.72,2.65,.046,.16);
    for (const y of [2.79,4.02])
      beam(b,'bronze',p(k*4.64,y,0),p(k*4.64,y,2.96),.17,.102);
  }
  for (const y of [2.79,4.02]) box('bronze',0,y,2.92,9.39,.11,.14);
  b.floor('lampPool',...at(0,2),9,7,.16);
}

function mansionWall(e, courtyard) {
  const { length, face, box, panel, block } = e;
  face('stucco',0,0,.151,length+.26,12,length/3,3);
  face('bond',0,0,.17,length+.26,.74,length/2,.45);
  block(0,.177,length+.25,.358);
  for (const y of [3.8,7.78,11.6]) {
    face('faience',0,y-.31,.19,length+.24,.32,length/.37);
    box('ivory',0,y,.19,length+.44,.23,.55);
  }
  box('teal',0,11.84,.18,length+.65,.26,.76);
  for (const k of sides) {
    box('ivory',k*(length/2-.14),.12,.19,.39,11.48,.33);
    for (const y of [.84,4.52,8.35]) {
      for (const u of [1.32,3.98]) {
        if (!courtyard && y<1 && u<2) continue;
        const x = k*u;
        box('rail',x,y,.193,1.79,2.66,.14);
        panel(7,x,y+.095,.279,1.62,2.48);
        box('stucco',x,y-.135,.276,2,.143,.32);
        for (const s of sides) face('teal',x+s*1.04,y,.211,.27,2.63);
      }
    }
  }
}

function yar(b) {
  // The west return is oblique to the street face; it backs the tables.
  mansionWall(edge(b,[854,-606],[858,-595]),true);
  const e = edge(b,[858,-595],[869,-598]);
  const { p, at, face, box, floor, block, panel } = e;
  mansionWall(e,false);
  floor('pavers',0,.133,1.61,11.64,3.24,2.76);
  box('umber',0,.12,.19,2.72,3.22,.23);
  for (const k of sides) {
    const u = k*3.06;
    panel(7,k*.626,.49,.316,1.09,2.7);
    box('bronze',k*.118,.97,.368,.052,.57,.119);
    box('rail',u,.13,1.79,.176,3.65,.18);
    box('cladding',u,.13,1.79,.395,.43,.392);
    box('ivory',u,3.36,1.79,.334,.25,.334);
    block(u,1.79,.395,.392);
    box('light',k*1.76,2.44,.38,.215,.44,.255);
    box('bronze',k*1.76,2.88,.38,.34,.084,.331);
    box('brick',k*3.6,4.12,1.66,1.49,.33,.41);
    for (const s of sides) b.tree(...at(k*3.6+s*.32,1.66),.88,'hedge',4.46);
  }
  box('teal',0,3.55,1.08,9.76,.49,2.23);
  box('ivory',0,4.04,1.17,10.05,.112,2.38);
  for (let j=-16;j<=16;j++) box('rail',j*.288,4.145,2.065,.038,.93,.04);
  for (const y of [4.27,5.04]) box('rail',0,y,2.065,9.3,.069,.076);
  box('bronze',0,2.905,2.183,5.54,1.107,.11);
  panel(1,0,2.97,2.25,5.42,.98);
  b.floor('lampPool',...at(0,1.8),8,6,.158);

  // A freestanding shade in the gap between the mansion and Ermia Film.
  // Leave the full north-side through-walk in front of the valance.
  floor('walk',-10,.125,-.35,8.7,6.69,3.1);
  for (const u of [-13.28,-6.72]) for (const v of [-2.7,1.91]) {
    box('umber',u,.1,v,.121,v<0 ? 3.56 : 2.92,.12);
    block(u,v,.14,.14);
  }
  for (const u of [-13.28,-10,-6.72]) beam(b,'earth',p(u,3.73,-3),p(u,3,2.18),.147,.145);
  box('earth',-10,3.61,-2.7,6.9,.13,.16);
  box('earth',-10,2.96,1.91,6.9,.14,.16);
  for (let j=0;j<16;j++) {
    const l=-13.6+.45*j, r=l+.45, key=j%2 ? 'ivory' : 'canopy';
    b.quad(key,p(l,3.09,2.23),p(r,3.09,2.23),p(r,3.82,-3.04),p(l,3.82,-3.04));
    face(key,l+.225,2.83,2.23,.45,.26);
    const point = i => p(-13.6+i*.45,2.94-.49*Math.sin(i*Math.PI/16),2.16);
    beam(b,'iron',point(j),point(j+1),.019,.025);
    if (j%2) {
      const [x,y,z] = point(j);
      b.box('goldLight',x,y-.11,z,.091,.11,.091);
    }
  }
  for (const u of [-11.74,-8.25]) {
    box('iron',u,.125,.12,.1,.76,.1);
    box('earth',u,.88,.12,.94,.062,.77);
    block(u,.12,.94,.77);
    for (const s of sides) {
      box('ivory',u+s*.29,.94,.17,.1,.115,.1);
      const chair = u+.895*s;
      box('teal',chair,.556,.12,.481,.074,.496);
      box('teal',chair+.207*s,.624,.12,.061,.46,.49);
      for (const k of sides) box('iron',chair,.124,.12+k*.201,.425,.439,.056);
      block(chair,.12,.49,.5);
    }
  }
  for (const u of [-14.14,6.88]) {
    b.tree(...at(u,1),7.68,'plane',.125);
    block(u,1,.46,.46);
  }
}

function neighbours(b) {
  for (const [id,a,t,key] of [
    [2,[580,-712],[574,-712],'cherry'],
    [3,[645,-712],[633,-712],'trainBlue'],
    [4,[662,-711],[648,-711],'azure'],
    [5,[832,-581],[845,-586],'iron'],
  ]) {
    const { length, panel, face, box, block } = edge(b,a,t);
    const w=length-.19;
    face('glass',0,.06,.153,w,3.48);
    for (const k of sides) {
      box('steel',k*.998,.1,.186,.08,2.69,.13);
      face(key,k*w*.31,1.06,.185,w*.33,.235);
      if (id===4) panel(9,k*4.86,.34,.217,2.26,2.26);
    }
    box(key,0,2.61,.3,w,1.32,.56);
    panel(id,0,2.7,.597,Math.min(w-.2,7.23),1.14);
    block(0,.126,w,.26);
  }
}

function pavement(b,a,t,half,depth,trees) {
  const { length, p, at, floor, block } = edge(b,a,t);
  const l = length/2-5;
  floor('walk',0,.105,half+depth/2,2*l,depth,3.38);
  floor('tactile',0,.118,half+1.91,2*l,.32,.45);
  for (let u=-l,i=0;u<l;u+=2.32,i++)
    beam(b,i%2 ? 'curb' : 'curbo',p(u,.095,half+.1),p(Math.min(u+2.32,l),.095,half+.1),.19,.133);
  for (const u of trees) {
    floor('sump',u,.119,half+.82,1.4,1.05);
    b.tree(...at(u,half+.82),7.54+Math.cos(u),'plane',.12);
    block(u,half+.82,.42,.42);
  }
}

export function build(root,b) {
  solids.length = 0;
  finishes();
  parsa(b);
  yar(b);
  neighbours(b);
  pavement(b,[570,-723],[663,-725],6.5,5.52,[-31,-21,1,13,31]);
  pavement(b,[887,-593],[816,-570],4.5,4.82,[-27,21,29]);
}
