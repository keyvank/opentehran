import { beam, plaque } from '../architecture.js';
import { graphic, lambert, mats } from '../scenery.js';

export const cells = [
  {
    id: 'R125-C128',
    name: 'Asr-E Jadid Movie Theater · Taleqani',
    view: [-51.79, -594.23, -.814, .194],
    walk: [[-68.22, -599.96], [-59.76, -603.03], [-54.45, -604.97]],
    sites: [[-63, -603], [-54, -571]],
    notes: 'The walk passes the ticket window and sunburst marquee of Asr-E Jadid opposite Mondial Café.',
  },
  {
    id: 'R125-C129',
    name: 'Atana Hotel · Qods Mosque',
    view: [231.32, -690.02, -.705, .276],
    walk: [[202.92, -695.8], [216.58, -700.51], [229.34, -704.91]],
    sites: [[207, -717], [106, -675]],
    notes: 'A brass portico fronts the stepped Atana Hotel on Taleqani, east of the octagonal Qods Mosque.',
  },
  {
    id: 'R125-C130',
    name: 'Felestin Cinema · Felestin Square',
    view: [422.94, -723.9, 2.682, .236],
    walk: [[441.65, -709.33], [430.4, -708.88], [419.16, -708.43]],
    sites: [[430, -686], [325, -716]],
    notes: 'The north-facing poster arcade of Felestin Cinema looks onto Taleqani just east of the planted roundabout at Felestin Square.',
  },
];

const sides = [-1, 1], pi = Math.PI;
const solids = [];
export function blocked(x, z, drive) {
  if (z < -737.5 || z > -553.125 || x < -85 || x > 455) return false;
  const pad = drive ? .81 : .14;
  if (Math.hypot(x-325,z+716) < (drive ? 15.4 : 5.62)) return true;
  return solids.some(([a,t,c,s,w,d]) =>
    Math.abs((x-a)*c + (z-t)*s) < w+pad && Math.abs((z-t)*c - (x-a)*s) < d+pad);
}

// Local u follows a scene.pack edge; positive v points toward the road.
function edge(root, b, [x,z], [a,t]) {
  const len = Math.hypot(a-x,t-z), c = (a-x)/len, s = (t-z)/len;
  const at = (u,v) => [(x+a)/2+u*c-v*s, (z+t)/2+u*s+v*c];
  const p = (u,y,v) => [(x+a)/2+u*c-v*s, y, (z+t)/2+u*s+v*c];
  const solid = (u,v,w,d) => solids.push([...at(u,v),c,s,w/2,d/2]);
  function box(key,u,y,v,w,h,d) {
    beam(b,key,p(u-w/2,y+h/2,v),p(u+w/2,y+h/2,v),d,h);
    for (const k of sides) b.wall(key,at(u+k*w/2,v+k*d/2),at(u+k*w/2,v-k*d/2),y,h);
  }
  function wall(key,u,y,v,w,h,rep=0) {
    b.wall(key,at(u-w/2,v),at(u+w/2,v),y,h,rep ? w/rep : 1,rep ? h/rep : 1);
  }
  function sign(u,y,v,w,h,fa,en,color) {
    box('bronze',u,y-h/2-.07,v-.12,w+.14,h+.14,.21);
    const m = plaque(root,...p(u,y,v),w,h,fa,en,color,'#fff2cd',Math.atan2(-s,c));
    // Bake the pose so terrain lifts the ends with the supporting lintel.
    m.updateMatrix();
    m.geometry.applyMatrix4(m.matrix);
    m.position.set(0,0,0);
    m.rotation.set(0,0,0);
  }
  function pave(u,w,d,track) {
    const strip = (key,y,v1,v2,rep) => b.quad(key,
      p(u-w/2,y,v2),p(u+w/2,y,v2),p(u+w/2,y,v1),p(u-w/2,y,v1),w/rep,(v2-v1)/rep);
    strip('sidewalk',.14,0,d,3.54);
    strip('tactile',.153,track-.15,track+.15,.3);
    const n = Math.ceil(w/1.53);
    for (let i=0; i<n; i++) box(i%2 ? 'curbo' : 'curb',u-w/2+(i+.5)*w/n,.015,d,w/n-.01,.165,.18);
  }
  function tree(u,v,h) {
    box('cladding',u,.13,v,1.03,.29,1.03);
    box('earth',u,.4,v,.88,.04,.88);
    b.tree(...at(u,v),h,h>5 ? 'plane' : 'cypress',.15);
    solid(u,v,1.03,1.03);
  }
  function seat(u,v) {
    for (const k of sides) box('iron',u+k*.86,.13,v,.132,.43,.48);
    for (let i=0; i<4; i++) box('earth',u,.55,v-.19+i*.13,2.38,.078,.115);
    b.floor('shadow',...at(u,v),3.12,1.64,.15);
    solid(u,v,2.38,.52);
  }
  return { b,p,at,box,wall,sign,solid,pave,tree,seat };
}

function doors({box,wall},u,v,n,key) {
  const w = 1.21*n;
  wall('glass',u,.16,v,w,3.02);
  for (let i=0; i<=n; i++) {
    const x = u-w/2+i*1.21;
    box(key,x,.14,v+.04,.078,3.04,.09);
    if (i%2) for (const k of sides) box('steel',x+k*.16,1.02,v+.14,.054,.64,.08);
  }
  for (const y of [.17,2.48,3.1]) box(key,u,y,v+.05,w,.08,.105);
}

// Three original illustrated one-sheets in a single shared texture.
function films() {
  const map = graphic(768,384,(c) => {
    for (let i=0; i<3; i++) {
      c.save();
      c.translate(i*256,0);
      c.fillStyle = ['#b5482f','#19415f','#16847a'][i];
      c.fillRect(0,0,256,384);
      c.fillStyle = ['#fbc659','#f4e3bf','#ffc2a3'][i];
      c.beginPath();
      c.arc(87+38*i,111,67,0,2*pi);
      c.fill();
      for (let j=0; j<2; j++) {
        c.fillStyle = j ? '#151927' : '#704244';
        for (let k=0; k<16; k++) {
          const y = 163+62*j+Math.sin(k*7+i)*27;
          c.fillRect(16*k,y,16,384-y);
          if (j) {
            c.fillStyle = '#ffd58b';
            c.fillRect(16*k+5,y+7,4,8);
            c.fillStyle = '#151927';
          }
        }
      }
      c.textAlign = 'center';
      c.fillStyle = '#ffebbd';
      c.font = 'bold 47px Vazir';
      c.fillText(['فردا','شب تهران','بازگشت'][i],128,335,220);
      c.restore();
    }
  });
  mats.taleqaniFilms = lambert(0xffffff,map,{emissiveMap:map,emissive:0x777777});
}
function poster({b,box,p},u,y,v,w,i) {
  const l = u-w/2, r = u+w/2, top = y+w*1.5;
  box('bronze',u,y-.1,v-.1,w+.2,w*1.5+.2,.17);
  b.quad('taleqaniFilms',p(l,y,v),p(r,y,v),p(r,top,v),p(l,top,v),.329,1,i/3+.002);
  box('goldLight',u,top+.036,v+.015,w,.052,.09);
}

function asr(root,b) {
  // The cinema POI falls just ahead of synthetic infill. Fit the short
  // ticket wing in the gap between its western edge and the next building.
  const f = edge(root,b,[-66,-606],[-55,-610]);
  const {box,wall,p} = f;
  f.pave(-3,24,7.04,4.92);
  box('cladding',-8.68,.02,-3.84,5.63,9.86,9.62);
  f.solid(-8.68,-3.84,5.63,9.62);
  box('cladding',-2.9,0,.55,17.12,10.31,1.41);
  wall('glass',-2.9,.22,1.28,16.85,3.14);
  f.solid(-2.9,.76,17.15,1.6);
  doors(f,-3.14,1.34,6,'bronze');
  for (const [i,u] of [-10.12,1.98,4.12].entries()) poster(f,u,.51,1.55,1.56,i);
  box('cherry',-7.94,.13,2.12,1.95,2.98,1.81);
  box('glass',-7.94,1.13,2.15,1.99,1.23,1.85);
  box('bronze',-7.94,1.02,2.21,2.16,.11,2.03);
  f.sign(-7.94,2.69,3.12,1.84,.49,'بلیت','TICKETS','#531a23');
  f.solid(-7.94,2.14,2.16,2.11);
  // A fan of fluted stone and raised brass rays over the deep red marquee.
  box('cherry',-2.9,5.01,1.41,12.7,4.82,.31);
  for (let i=-7; i<=7; i++) {
    const a = i*.18;
    beam(b,'bronze',p(-2.9+.9*Math.sin(a),5.38+.54*Math.cos(a),1.63),
      p(-2.9+6*Math.sin(a),5.38+4.18*Math.cos(a),1.63),.14,.14);
  }
  for (const k of sides) {
    for (let i=0; i<4; i++) box('ivory',-2.9+k*(6.55+i*.52),4.6,1.48,.29,6.42-.35*i,.76);
    box('metal',-2.9+6.6*k,3.12,2.49,.18,.2,2.77);
  }
  box('canopy',-2.9,3.24,2.52,17.6,1.86,3.02);
  f.sign(-2.9,4.17,4.12,9.25,1.59,'سینما عصر جدید','ASR-E JADID MOVIE THEATER','#9b2330');
  for (const y of [3.27,5.02]) box('goldLight',-2.9,y,4.066,17.55,.069,.081);
  for (let i=-17; i<=17; i++) box('light',-2.9+i*.48,3.17,3.69,.105,.085,.106);
  f.seat(3.1,2.39);
  for (const u of [-12.9,7.28]) f.tree(u,6.12,6.95);

  const cafe = edge(root,b,[-51,-575],[-62,-570]);
  cafe.pave(0,11.98,3.61,2.17);
  cafe.box('umber',0,0,.21,11.95,4.32,.62);
  cafe.wall('glass',0,.33,.56,11.52,2.78);
  doors(cafe,0,.61,2,'bronze');
  for (const u of [-4.3,-2.84,2.84,4.3]) cafe.box('bronze',u,.31,.61,.082,2.84,.12);
  cafe.box('teal',0,3.05,1.13,11.96,.21,1.98);
  cafe.sign(0,3.74,.65,6.2,1.03,'کافه موندیال','MONDIAL CAFÉ','#164849');
  cafe.solid(0,.39,11.95,.79);
  cafe.seat(3.52,1.14);
}

function atana(root,b) {
  // The mapped 15 m podium projects 6.32 m ahead of the 40 m tower.
  const f = edge(root,b,[200,-700],[229,-710]);
  const {box,wall,p} = f;
  f.pave(0,30.63,7.78,4.92);
  for (const [v,y,h,n] of [[.59,4.62,10.54,3],[-6.02,15.1,24.98,7]]) {
    box('cladding',0,y,v-.34,30.66,h,.72);
    wall('glass',0,y+.24,v+.04,29.42,h-.53);
    for (let i=0; i<=n; i++) {
      box('cladding',0,y+i*h/n,v+.14,30.76,.29,.87);
      box('bronze',0,y+i*h/n,v+.57,30.74,.07,.08);
    }
    for (let i=-7; i<=7; i++) box(i%3 ? 'steel' : 'bronze',i*2.06,y,v+.17,.128,h,.23);
  }
  box('slate',0,.01,.26,30.67,4.64,.64);
  wall('glass',0,.28,.62,29.92,3.91);
  for (let i=-7; i<=7; i++) box('bronze',i*2.06,.17,.69,.096,4.12,.15);
  // The existing avenue tree is at u=-1.2, v=6.9. Keep the entrance east of it.
  doors(f,4.8,.78,6,'bronze');
  box('metal',4.8,3.69,2.23,11.68,.49,4.28);
  box('bronze',4.8,4.13,2.23,11.84,.25,4.36);
  f.sign(4.8,4.65,4.52,9.68,1.56,'هتل آتانا','ATANA HOTEL','#282a34');
  for (const k of sides) {
    const u = 4.8+4.84*k;
    box('bronze',u,.14,3.47,.37,3.56,.46);
    box('slate',u,.14,3.47,.56,.67,.62);
    f.solid(u,3.47,.56,.62);
    box('light',4.8+2.35*k,3.64,2.88,3.57,.063,.17);
  }
  box('slate',4.8,5.12,.98,5.41,7.93,.89);
  for (const k of sides) {
    const u = 4.8+1.79*k;
    b.quad('goldLight',p(u,7.34,1.46),p(u-.41*k,7.34,1.46),p(4.8,11.16,1.46),p(4.8,12.28,1.46));
    box('bronze',4.8+2.57*k,5.12,1.5,.15,7.93,.18);
  }
  box('goldLight',4.8,8.48,1.49,2.35,.24,.07);
  f.solid(0,.51,30.67,1.03);
  for (const u of [-12.5,-6.63,12.87]) f.tree(u,2.05,3.72);
  f.seat(-9.45,2.05);
  f.seat(-3.64,1.89);
  b.floor('lampPool',...f.at(4.8,2.8),12,8,.176);
}

function qods(root,b) {
  const f = edge(root,b,[106,-663],[113,-666]);
  f.box('cladding',0,0,.19,7.54,5.08,.56);
  f.wall('faience',0,.15,.49,7.48,4.87,1.19);
  doors(f,0,.56,2,'bronze');
  f.sign(0,4,.79,4.52,1.15,'مسجد قدس','QODS MOSQUE','#124479');
  f.solid(0,.39,7.54,.8);
  // The eight-sided prayer hall in the pack already supplies the drum.
  const point = (i,j) => {
    const a = i*pi/12, r = 8.82*Math.cos(j*pi/12);
    return [105.5+r*Math.cos(a),9.94+6.72*Math.sin(j*pi/12),-674+r*Math.sin(a)];
  };
  for (let i=0; i<24; i++) for (let j=0; j<6; j++) {
    b.quad(j ? 'teal' : 'faience',point(i,j),point(i+1,j),point(i+1,j+1),point(i,j+1));
    if (!(i%3)) beam(b,'jade',point(i,j),point(i,j+1),.124);
  }
  b.box('bronze',105.5,16.5,-674,.155,1.91,.155);
}

function felestin(root,b) {
  const f = edge(root,b,[443,-707],[418,-706]);
  const {box,wall,p} = f;
  f.pave(0,25,4.15,2.38);
  box('cladding',0,.01,.19,25,19.23,.73);
  wall('porcelain',0,.21,.58,24.93,18.64,4.26);
  wall('glass',0,.15,.63,24.5,3.39);
  doors(f,0,.71,8,'steel');
  for (const k of sides) {
    doors(f,k*7.26,.71,2,'bronze');
    poster(f,k*9.98,.49,.93,1.63,k===1 ? 2 : 1);
    f.seat(k*9.98,1.32);
    f.tree(k*11.54,3.46,4.23);
  }
  f.solid(0,.5,25,1);
  box('teal',0,3.31,1.71,25.17,.61,2.91);
  box('goldLight',0,3.42,3.18,25,.084,.05);
  box('cobalt',0,3.86,2.96,15.04,2.03,.44);
  f.sign(0,4.9,3.25,12.13,1.89,'سینما فلسطین','FELESTIN CINEMA','#103957');
  // Three raised tiled arches enclose the illuminated upper poster gallery.
  for (const [i,u] of [-7.87,0,7.87].entries()) {
    const spring = i===1 ? 12.77 : 11.84;
    wall('slate',u,4,.61,6.72,spring-4);
    poster(f,u,6.21,.86,3.92,i);
    for (const k of sides) {
      box('teal',u+k*3.59,3.89,.84,.53,spring-3.89,.61);
      wall('faience',u+k*3.59,4.04,1.16,.49,spring-4.04,.78);
      box('bronze',u+k*3.22,4,.91,.084,spring-4,.17);
    }
    const arc = (j,r,v) => p(u+r*Math.sin(j*pi/20),spring+r*Math.cos(j*pi/20),v);
    for (let j=-10; j<10; j++) {
      b.quad('slate',arc(j,0,.61),arc(j,3.4,.61),arc(j+1,3.4,.61),arc(j+1,0,.61));
      b.quad('faience',arc(j,3.31,1.16),arc(j,3.86,1.16),arc(j+1,3.86,1.16),arc(j+1,3.31,1.16));
      beam(b,'bronze',arc(j,3.26,1),arc(j+1,3.26,1),.114);
    }
  }
  for (let i=-21; i<=21; i++) wall('cobalt',i*.56,17.66,.61,.32,.49);
  box('teal',0,18.86,.52,25.26,.44,1.03);
}

function square(b) {
  // Keep the island inside the 13 m circular carriageway and its joining arms.
  const point = (i,r,y) => [325+r*Math.cos(i*pi/16),y,-716+r*Math.sin(i*pi/16)];
  for (let i=0; i<32; i++) {
    const band = (key,r,y,s,h) => b.quad(key,point(i,r,y),point(i+1,r,y),point(i+1,s,h),point(i,s,h));
    band('grass',5.45,.14,14.9,.14);
    band('water',0,.46,5.16,.46);
    band('faience',5.45,.14,5.45,.61);
    band('teal',5.16,.46,5.16,.61);
    band('ivory',5.45,.61,5.16,.61);
    beam(b,i%2 ? 'curb' : 'curbo',point(i,14.9,.14),point(i+1,14.9,.14),.3,.28);
    if (i%4) continue;
    const [x,,z] = point(i,11.64,0);
    b.tree(x,z,4.28,'cypress',.15);
    solids.push([x,z,1,0,.22,.22]);
    const jet = j => point(i,4.54-.52*j,.46+.32*j*(8-j));
    for (let j=0; j<8; j++) beam(b,'water',jet(j),jet(j+1),.09);
  }
}

export function build(root,b) {
  films();
  asr(root,b);
  atana(root,b);
  qods(root,b);
  felestin(root,b);
  square(b);
}
