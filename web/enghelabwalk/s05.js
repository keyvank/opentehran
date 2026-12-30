import { walks } from './street.js';

// College ramp to West Ferdowsi, chainage 2000–2500. Wall endpoints from
// the OSM-derived scene.pack; tenants from search.gz and the shop frames.
// GTVM92's Commons photo "Enghelab Street from Ferdowsi Square.jpg" (2019,
// looking WSW) gives the stepped office row and shadow line over the shops.
// The bays, folded shades, colours and cut-stone patterns are estimates.
function frame(x,z,dx,dz) {
  const len = Math.hypot(dx,dz), c = dx/len, s = dz/len;
  return (u,v,y = .177) => [x + c*u - s*v, y, z + s*u + c*v];
}

// Chamfered stones with separate diamond keys on the shop side of the
// tactile path. Keep the existing kerb, grilles and yellow strip exposed.
function edging(b,{ x,z,c,s,w }) {
  const p = frame(x,z,c,s), n = Math.round(w/1.32), step = (w-.28)/n;
  for (let i=0; i<n; i++) {
    const u = .14-w/2+i*step, l = u+.012, r = u+step-.012;
    const key = i%5 === 3 ? 'ivory' : 'steel';
    b.quad(key,p(l,.84),p(r,.84),p(r-.18,.66),p(l+.18,.66));
    b.quad(key,p(l+.18,.66),p(r-.18,.66),p(r,.48),p(l,.48));
    if (i) b.quad(x>1500 ? 'teal' : 'bronze',p(u-.16,.66),p(u,.82),p(u+.16,.66),p(u,.5));
  }
}

// Eight cut kites, all in one plane. The same small star appears in the
// metalwork over each entrance and in the stone just beyond the threshold.
function star(b,p,x,y,r,key) {
  const point = (i,d) => p(x+d*Math.cos(i*Math.PI/8),y+d*Math.sin(i*Math.PI/8));
  for (let i=0; i<8; i++) {
    const j = i*2;
    b.quad(i%2 ? 'bronze' : key,p(x,y),point(j-1,r*.54),point(j,r),point(j+1,r*.54));
  }
}

// A return at each end and a dark soffit, particularly visible on foot.
function brow(b,p,l,r,y,h,d,key) {
  b.quad('metal',p(l,0,y),p(r,0,y),p(r,d,y),p(l,d,y));
  b.quad(key,p(l,d,y),p(r,d,y),p(r,d,y+h),p(l,d,y+h));
  b.quad('steel',p(l,d,y+h),p(r,d,y+h),p(r,0,y+h),p(l,0,y+h));
  for (const x of [l,r]) b.quad(key,p(x,0,y),p(x,d,y),p(x,d,y+h),p(x,0,y+h));
}

// Shop centre and tangent, width of the existing paved apron, inlay.
const aprons = [
  [1207,-174,1,0,3.8,'umber'],       // Monologue
  [1273.5,-126.5,-1,-9,7.9,'slate'], // The Godfather, on the return
  [1343,-139,-1,0,14,'plum'],        // Romance
  [1364,-136,-1,0,7.4,'cherry'],     // Femme Chic
  [1373,-136,-1,0,9.4,'umber'],      // SET
  [1402,-142,-1,0,5.8,'teal'],       // Russo kiosk
  [1506.5,-144,-1,0,10,'earth'],
  [1522,-143,-1,0,10.4,'slate'],     // Agor
  [1599.5,-145,-1,0,10,'teal'],
  [1646,-146.73,-52,1,13,'teal'],    // Ayaran
];

function threshold(b,[x,z,dx,dz,w,key]) {
  const p = frame(x,z,dx,dz), half = w/2-.14;
  for (const u of [-.5,0,.5]) star(b,p,u,1.71,u ? .16 : .25,key);
  for (const s of [-1,1]) {
    const a = .78*s, t = half*s;
    for (const v of [1.49,1.88])
      b.quad(key,p(a,v),p(t,v),p(t,v+.045),p(a,v+.045));
    b.quad('bronze',p(a,1.61),p(t,1.61),p(t,1.8),p(a,1.8));
  }
  // Russo has no masonry above it; Ayaran sits beneath the long office brow.
  if (x===1402 || x===1646) return;
  brow(b,p,-half,half,3.98,.25,.71,key);
  const face = (u,y) => p(u,.726,y);
  const n = Math.floor(half/.41);
  for (let i=-n; i<=n; i++) {
    const u = i*(half-.15)/n;
    if (i%4 === 0) star(b,face,u,4.105,.102,'ivory');
    else b.quad('stoneRose',face(u-.142,4.105),face(u,4.054),face(u+.142,4.105),face(u,4.156));
  }
  for (const u of [-half*.6,0,half*.6]) {
    b.quad('goldLight',p(u-.27,.47,3.96),p(u+.27,.47,3.96),p(u+.27,.55,3.96),p(u-.27,.55,3.96));
  }
}

// South-facing upper windows on the north pavement. Pairs of outriggers
// carry three tilted aluminium slats below the lintel.
function shades(b,p,u,y,w) {
  for (const x of [u-w,u+w]) {
    b.rod('metal',p(x,.03,y),p(x,.66,y-.59),.031,.031,4);
    b.rod('metal',p(x,0,y-.59),p(x,.66,y-.59),.027,.027,4);
  }
  for (let j=0; j<3; j++) {
    const v = .13+j*.21, h = y-.04-j*.198;
    b.quad(j===1 ? 'steel' : 'ivory',p(u-w,v,h),p(u+w,v,h),
      p(u+w,v+.15,h-.14),p(u-w,v+.15,h-.14));
  }
}

// Small projecting iron guards, with paired lozenges below a brass rail.
function guard(b,p,u,y,w) {
  const face = (x,h) => p(u+x,.335,y+h);
  b.rod('bronze',face(-w,.62),face(w,.62),.038,.038,6);
  for (const x of [-w,w]) {
    b.rod('iron',face(x,0),face(x,.62),.03,.03,4);
    b.rod('bronze',face(x,.62),p(u+x,0,y+.62),.036,.036,5);
  }
  for (const s of [-1,1]) {
    const a = s*w/2;
    for (const t of [-1,1]) for (const k of [-1,1]) {
      const edge = a+t*w*.48;
      b.quad('iron',face(edge,.31),face(a,.31+k*.3),face(a,.31+k*.25),face(edge-t*.08,.31));
    }
  }
}

// Edges ordered as seen from outside. Match the packet's 3.45 m nominal
// bays. The last, 52 m facade carries Refah Bank and Ayaran on the approach
// from the West Ferdowsi stop. Stay below its existing high cloth awning.
const offices = [
  // x,z to x,z, first lintel, floor spacing if two tiers, stone trim
  [1265,-135,1238,-134,6.12,3.2,'steel'],
  [1236,-174,1267,-175,6.38,0,'stoneRose'],
  [1276,-176,1297,-176,6.79,0,'ivory'],
  [1308,-176,1337,-178,6.44,3.17,'steel'],
  [1350,-179,1363,-179,6.56,0,'stoneRose'],
  [1457,-141,1441,-141,6.02,3.25,'ivory'],
  [1553,-145,1536,-144,6.43,0,'steel'],
  [1579,-146,1565,-145,6.47,0,'ivory'],
  [1660,-147,1608,-146,6.32,3.05,'stoneRose'],
];

function office(b,[x,z,a,t,lintel,step,trim]) {
  const w = Math.hypot(a-x,t-z), p = frame(x,z,a-x,t-z);
  const n = Math.round(w/3.45), bay = w/n, sunny = a>x;
  const d = x===1660 ? .82 : .5;
  brow(b,p,.3,w-.3,4,.17,d,trim);
  for (let j=0; j<(step ? 2 : 1); j++) {
    const y = j ? lintel+.17 : 4.17, top = lintel+j*step;
    brow(b,p,.3,w-.3,top,.17,d,trim);
    for (let i=1; i<n; i++) {
      // Folded reveals catch the raking view along the facade.
      const u = i*bay;
      const section = [[u-.105,0],[u-.21,d-.14],[u-.05,d-.08],[u+.105,0]];
      for (let k=0; k<3; k++) {
        const l = section[k], r = section[k+1];
        b.quad(k===1 ? 'ivory' : k ? 'metal' : trim,
          p(...l,y),p(...r,y),p(...r,top),p(...l,top));
      }
    }
    for (let i=0; i<n; i++) {
      const u = (i+.5)*bay;
      if (sunny) {
        if ((i+2*j)%5 !== 1) shades(b,p,u,top-.12,bay*.34);
      } else if ((i+2*j)%3 !== 2) {
        guard(b,p,u,y,bay*.31);
      }
    }
  }
}

export function detail(b,q) {
  for (const walk of walks) if (walk.x>q.a[0] && walk.x<q.b[0]) edging(b,walk);
  for (const entry of aprons) threshold(b,entry);
  for (const edge of offices) office(b,edge);
}
