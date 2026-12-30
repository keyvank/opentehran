// Enghelab, 500–1000 m. OSM ways 978855444 / 978855445 and the actual
// Ofoq / Sepideh frames in enghelab.js. Photo references via docs/grid:
// commons.wikimedia.org/wiki/File:Cinema_sepideh_tehran.jpg (Fabien Dany)
// and File:Cinema_sepideh.jpg (درپیت). The light fittings and the inlaid
// pavement echoing the diagonal bands are interpretations, not a survey.
const grade = .177;

// The two authored buildings sit level on their centre datums. Compensate
// for the local terrain fall (m/m, sampled from terrain.bin) on the trim.
function front(x, z, yaw, rise, fall) {
  const c = Math.cos(yaw), s = Math.sin(yaw);
  return (u, y, d) => [
    x + c*u + s*d, y + rise + fall*u + .03*d, z - s*u + c*d,
  ];
}

function cinema(b) {
  const p = front(-38.83,-143.4,.021,.153,.006);
  // Folded metal over the top edge of the red marquee; eight runs of
  // inset lamps register with the six poster cases and paired doors.
  for (const sign of [-1,1]) {
    const u = sign*9.38;
    b.rod('steel',p(u,6.43,.07),p(u,5.08,1.02),.033,.033,6);
    b.rod('iron',p(u,6.43,.065),p(u,6.43,.19),.084,.084,8);
  }
  for (let i=0;i<8;i++) {
    const x = (i-3.5)*2.35;
    const l=x-1.17, r=x+1.17;
    b.quad('cherry',p(l,5.015,1.19),p(r,5.015,1.19),p(r,5.21,1.19),p(l,5.21,1.19));
    for (const y of [5.015,5.21])
      b.quad('steel',p(l,y,.98),p(r,y,.98),p(r,y,1.19),p(l,y,1.19));
    for (const u of [l,r])
      b.quad('bronze',p(u,5.015,.98),p(u,5.015,1.19),p(u,5.21,1.19),p(u,5.21,.98));
    for (let j=-3;j<=3;j++) {
      const u=x+j*.328;
      const bulb=(a,h)=>p(u+a,5.11+h,1.202);
      b.quad('goldLight',bulb(-.065,0),bulb(0,-.065),bulb(.065,0),bulb(0,.065));
    }
  }
}

function ofoq(b) {
  // Steel transoms, aluminium blinds and a bracketed cooler informed by
  // Ninara's Enghelab Square photo (web/assets/azadi/office.webp); the
  // seven-bay spacing is from the existing model, equipment is estimated.
  const p = front(-57.45,-142.78,.041,.13,.0081);
  for (let i=-3;i<=3;i++) for (let row=0;row<2;row++) {
    const x=i*2.42, y=4.75+3.46*row;
    const l=x-1.08, r=x+1.08;
    b.quad('steel',p(l,y+1.59,.18),p(r,y+1.59,.18),p(r,y+1.65,.18),p(l,y+1.65,.18));
    for (const u of [l,r])
      b.quad('metal',p(u-.035,y,.16),p(u+.035,y,.16),p(u+.035,y+2.18,.16),p(u-.035,y+2.18,.16));
    for (const a of [l,x+.04]) {
      const n=(i+3+row*2+(a===l?0:1))%5;
      if (n>2) continue;
      for (let k=0;k<2+n*3;k++) {
        const t=y+1.56-.091*k;
        b.quad(k%3?'ivory':'steel',p(a,t,.15),p(a+1.02,t,.15),
          p(a+1.02,t-.068,.203),p(a,t-.068,.203));
      }
    }
  }
  for (const [u,y] of [[-5.31,4.81],[3,8.27]]) {
    const [x,h,z]=p(u,y,.38);
    b.box('ivory',x,h,z,.86,.54,.42);
    for (let i=0;i<7;i++)
      b.box('slate',x-.07,h+.07+i*.061,z+.215,.55,.031,.023);
    for (const s of [-1,1]) {
      b.box('steel',x+s*.33,h-.047,z,.06,.05,.57);
      b.rod('iron',p(u+s*.33,y-.41,.014),[x+s*.33,h-.046,z+.17],.026,.026,5);
    }
  }
}

// Transverse offset from the authored 26.86 m carriageway, not the
// smoothed route. Its walks span 13.43–16.55 m either side of centre.
const walk = (x,v) => [x,grade,-123.96-x*11.62/476+v];
const west = (x,v) => [x,grade,-103.8-(x+238.8)*2.47/103.1+v]; // cells/west.js

function strip(b, key, l, r, a, t) {
  b.quad(key,walk(l,t),walk(r,t),walk(r,a),walk(l,a));
}

function film(b) {
  // Four frames per bay. Leave real gaps in the graphite edges for
  // sprocket holes: the lighter paving itself shows through the cutouts.
  const step = 2.35/4;
  for (let i=0;i<32;i++) {
    const l=-38.83+(i-16)*step, r=l+step;
    for (const a of [-16.41,-15.71]) {
      strip(b,'slate',l,r,a,a+.043);
      strip(b,'slate',l,r,a+.114,a+.157);
      for (let j=0;j<4;j++) {
        const x=l+j*step/4;
        strip(b,'slate',x,x+.084,a+.043,a+.114);
      }
    }
    strip(b,'slate',l,l+.042,-16.253,-15.71);
    const key=i<12?'teal':i<20?'cherry':'enamelBlue';
    for (const a of [.07,.158,.246])
      b.quad(key,walk(l+a,-15.71),walk(l+a+.052,-15.71),
        walk(l+a+.291,-16.253),walk(l+a+.239,-16.253));
  }
}

function braid(b, p, a, t, v) {
  const n=Math.floor((t-a)/.56), step=(t-a)/n;
  for (let j=0;j<n;j++) {
    const l=a+j*step, r=l+step-.024;
    b.quad(j%7?'stoneRose':'teal',p(l+.14,v),p(r+.14,v),p(r,v-.16),p(l,v-.16));
    b.quad(j%7?'bronze':'slate',p(l,v+.16),p(r,v+.16),p(r+.14,v),p(l+.14,v));
  }
}

// Open-centred cast grilles around existing plane trunks. The two rings
// and radial ribs meet edge to edge, all flush with the apron graphics.
function grille(b, x, z) {
  const p=(i,r)=>[x+r*Math.cos(i*Math.PI/10),grade,z+r*Math.sin(i*Math.PI/10)];
  for (let i=0;i<20;i++) {
    for (const [a,r] of [[.205,.25],[.446,.49]])
      b.quad('iron',p(i,r),p(i,a),p(i+1,a),p(i+1,r));
    const mid=r=>p(i+.5,r*Math.cos(Math.PI/20));
    b.quad(i%5?'slate':'bronze',p(i,.446),p(i,.25),mid(.25),mid(.446));
  }
}

export function detail(b,q) {
  cinema(b);
  ofoq(b);
  film(b);
  // OSM graph.gz foot crossings at Qods / Daneshgah and the west arm
  // of Vesal. Pull the stud fields back onto the cut ends of the walks.
  for (const x of [-167,-140.6,17.4]) for (const side of [-1,1]) {
    for (let i=-7;i<=7;i++) for (let j=0;j<5;j++) {
      const u=x+i*.105, v=side*(13.76+j*.105);
      strip(b,'lemon',u-.034,u+.034,v-.034,v+.034);
    }
    for (let i=-2;i<=2;i++) {
      const u=x+i*.081, v=side*15.22;
      strip(b,'lemon',u-.022,u+.022,v-.89,v+.89);
    }
  }
  // Short runs of two-tone brick behind the traffic-side furniture.
  // Break at Osku, the forecourt driveway, Maharat and Soroush.
  braid(b,west,q.a[0]+1,-241,3.82);
  braid(b,walk,-68,-48.7,-16.09);
  for (const [l,r] of [[-236,-170],[-136,-83],[-26,14],[76,114],[124,138],
    [148,187],[191,q.b[0]-.6]]) braid(b,walk,l,r,16.09);
  for (const x of [-196,-115,-89,-68,-17,9,102,151,192])
    grille(b,x,-109.09-.024*x);
  grille(b,-279,-102.13);
  grille(b,-261,-102.45);
  // Drain slots beside (not over) the alternating kerbstones.
  for (const x of [-228,-201,-176,-133,-108,-94,-64,-45,-23,4,63,87,111,138,169,196]) {
    for (const v of [-14.14,-13.75]) strip(b,'slate',x-.55,x+.55,v,v+.055);
    for (let j=0;j<11;j++) {
      const u=x-.55+.1*j;
      strip(b,'iron',u,u+.057,-14.085,-13.75);
      strip(b,'steel',u+.057,u+.1,-14.085,-13.75);
    }
  }
}
