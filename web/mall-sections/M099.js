export const section = {
  title: 'Milad Noor · Amir counters and the planted dining aisle',
  fa: 'میلاد نور · غرفه‌های امیر و راهروی سبز فودکورت',
  photos: [
    'https://www.karnaval.ir/things-to-do/milad-noor-shopping-center-tehran',
    'https://media.karnaval.ir/uploads/2019/03/poSCVaOZgWaDnEI1-1551866707275.jpg',
    // Balad, Amir at Milad Noor: poi_photo-1010457, -1010458 and -1010459.
    'https://cdn.balad.ir/crowd-images/all/original/5o8UKQOJmcQoj6-0a4aee454074409583c824679d176e09.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/5o8UKQOJmcQoj6-7d33d0473d08409e9f924c2f0614e0e6.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/5o8UKQOJmcQoj6-40c48be2bd58425b9524f3d0835ccc4c.jpg',
    // Balad, food court canopy: poi_photo-96755 and -96754.
    'https://cdn.balad.ir/poi-images/full/v/63048.jpg',
    'https://cdn.balad.ir/poi-images/full/v/63607.jpg'
  ],
  observed: 'A brown line runs down the mosaic floor between red tables and high-backed chairs. Pin lights hang below timber crossbeams beside a wall of foliage. Bays 43–41 have a ribbed red counter, a chilled jar display and a row of drink pictures above a gold-trimmed case.',
  estimated: 'A shortened stretch of the terrace. Bay widths, canopy height, seat spacing and the return behind the twin grilles are scaled by eye. The aisle view and stall close-ups are from different dates; menu pictures and kitchen fittings are simplified.',
  camera: [-.19,1.59,7.42], target: [.67,1.54,.1]
};

export function draw(b,sign) {
  const wood = 'wood:#633f35', ebony = '#262126', steel = 'metal:#d0ccca', pane = 'glass:#bde2ec';
  const light = 'glow:#fff3d4', red = '#bc2334', gold = 'metal:#d9af55', both = [-1,1];
  const box = (...args) => b.box(...args);
  const face = (x,y,z,w,h,fa,en,ink) => sign(x,y,z,w,h,fa,en,'transparent',ink,-Math.PI/2);
  let seed = 99;
  const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;

  // Fine square paving within larger fields, with a continuous stone inlay.
  box('tile:#c7c0b5',1.33,-.16,.65,7.24,.16,14.1);
  for (let i=-18; i<=22; i++) b.floor('#857871',i*.112,.65,.005,14,.001);
  for (let i=-56; i<=68; i++) b.floor('#978981',.2,i*.112,4.7,.005,.002);
  b.floor('stone:#806357',0,.65,.105,14,.004);
  b.floor('stone:#443234',2.52,0,.14,10.56,.005);
  box('fabric:#213f2c',-2.2,0,.65,.18,3.2,14.1);
  box('fabric:#375338',.26,0,-6.32,4.79,3.2,.16);
  // Overlapping pairs of leaves, with the lighter outer tips turned towards the aisle.
  const greens = ['#688640','#507a36','#305b31','#277047','#3f773e','#779949','#294e2a'];
  for (let i=0; i<1280; i++) {
    const end = i>=1000, t = end ? -2.02+rnd()*4.52 : -6.17+rnd()*13.7;
    const y = .2+rnd()*2.9, reach = .07+.14*rnd();
    const p = (u,h,v) => end ? [t+u,y+h,-6.23+v] : [-2.1+v,y+h,t+u];
    for (const s of both) {
      const a = .05+.14*rnd();
      b.quad(greens[Math.floor(rnd()*7)],p(0,0,-.02),p(s*a,.03,reach*.4),
        p(s*a*1.45,-.08-rnd()*.17,reach),p(s*.015,-.13,reach*.6));
    }
  }
  box('metal:#c6c5c6',-.5,.2,-5.95,1.25,1.65,.53);
  for (const x of [-.79,-.21]) {
    box(ebony,x,1.02,-5.66,.48,.68,.06);
    for (let i=0;i<8;i++) box(steel,x,1.06+i*.08,-5.625,.48,.012,.02);
  }

  // Light through the pergola; short icicle drops off each sagging wire.
  box('#eee6db',.25,3.22,.65,5.08,.055,14.1);
  box(wood,-2.05,3,.65,.14,.22,14.1);
  for (let i=0;i<26;i++) {
    const z = -6.22+.55*i;
    box(wood,.23,3.055,z,4.62,.165,.108);
    if (i%4===0) {
      box(ebony,-1.92,2.96,z,.22,.11,.21);
      box(light,-1.92,2.94,z,.17,.025,.17);
    }
    const wire = x => 3.05-.12*(1-x*x/4);
    for (let j=0;j<20;j++) {
      const x=-2+j*.2, a=wire(x), c=wire(x+.2), h=a-.04-.24*rnd();
      b.quad('#544542',[x,a,z],[x+.2,c,z],[x+.2,c+.006,z],[x,a+.006,z]);
      b.quad('#71675e',[x,h,z],[x+.005,h,z],[x+.005,a,z],[x,a,z]);
      b.quad(j%3 ? light : 'glow:#ffdfaa',[x,h+.019,z],[x+.012,h,z+.007],[x,h-.019,z],[x-.012,h,z-.007]);
    }
  }

  // Three chairs per table. Local v points out through the canted padded back.
  function chair(x,z,dx,dz,key) {
    const p = (u,h,v) => [x+dz*u+dx*v,h,z+dz*v-dx*u];
    for (const s of both) for (const t of both)
      b.rod(steel,p(s*.197,.006,t*.202),p(s*.168,.41,t*.164),.012,.017,5);
    box(key,x,.398,z,.438,.064,.438);
    const edge = [[.155,.402],[.219,.402],[.31,.91],[.291,.936],[.236,.936],[.221,.912]];
    const v = (s,i) => p(s*.216,edge[i][1],edge[i][0]);
    for (let i=0;i<6;i++) {
      const j = (i+1)%6;
      b.quad(key,v(-1,i),v(1,i),v(1,j),v(-1,j));
    }
    for (const s of both) {
      b.quad(key,v(s,0),v(s,1),v(s,2),v(s,5));
      b.quad(key,v(s,5),v(s,2),v(s,3),v(s,4));
    }
  }
  for (let i=-3;i<=3;i++) for (const s of both) {
    const x=s*1.47, z=1.69*i+.18*s, seat=() => rnd()<.5 ? 'fabric:#852433' : 'fabric:#29252c';
    box(steel,x,0,z,.47,.026,.44);
    b.rod(steel,[x,.025,z],[x,.723,z],.042,.042,8);
    box(ebony,x,.713,z,.84,.025,.69);
    box('#c93c42',x,.738,z,.836,.018,.686);
    chair(x-s*(.49+.07*rnd()),z,-s,0,seat());
    for (const t of both) chair(x,z+t*(.49+.035*rnd()),0,t,seat());
    b.floor('#e3d2b2',x+s*.08,z,.28,.39,.757);
    for (let k=0;k<4;k++) b.floor(k%2?'#b78447':'#854232',x+s*.08,z-.14+k*.086,.24,.062,.759);
    if (s===1) {
      box('metal:#888382',x+.31,.756,z,.17,.088,.13);
      b.quad('#fffef3',[x+.25,.84,z],[x+.35,.84,z],[x+.36,.92,z-.03],[x+.29,.9,z+.02]);
    } else if (i===1 || i===2) {
      b.lathe(steel,x,z,.76,[[0,0],[.127,0],[.15,.016],[.14,.02],[.12,.01],[0,.01]],12);
      b.lathe(pane,x-.31,z-.12,.756,[[.04,0],[.04,.17],[.019,.2],[.019,.22]],8);
      b.disc(red,x-.31,z-.12,.976,.021,.021,.019,8);
    }
  }

  // Recessed stalls, seen in elevation from -X. Increasing Z runs from 41 to 43.
  box('tile:#d8cab9',4.91,0,0,.1,3.16,10.56);
  box('plaster:#e7dacc',3.76,2.19,0,2.3,.96,10.56);
  for (let i=0;i<7;i++) box(wood,2.04+.095*i,2.93,0,.09,.26,11);
  for (const z of [-5.28,-1.76,1.76,5.28]) {
    box('stone:#d4be9e',3.76,0,z,2.32,3.2,.48);
    box(wood,2.587,.15,z,.03,2.45,.132);
    for (const t of both) box(ebony,2.58,0,z+t*.237,.09,2.2,.04);
  }
  for (const n of [-1,0,1]) {
    const z=n*3.52;
    for (let j=0;j<7;j++) box(wood,2.565,2.2+j*.107,z,.12,.104,3.04);
    box(light,2.65,2.16,z,.094,.035,2.96);
    for (let j=0;j<3;j++) box('glow:#eff6ff',3.08+j*.65,2.168,z,.31,.024,.35);
    if (n>=0) {
      face(2.49,n?2.72:2.55,z+.31,2.02,n?.35:.43,n?'فست فود امیر':'سوخاری امیر','','#ffecea');
      box('#a32592',2.47,2.46,z-1.04,.054,.25,.49);
      box('#b361b7',2.47,2.32,z-1.04,.054,.094,.62);
      face(2.435,2.59,z-1.04,.47,.18,'',n?'Amir Fast Food':'Amir Restaurant','#fff9ec');
      box(red,3.96,0,z-1.21,.74,1.8,.56);
      box(pane,3.58,.16,z-1.21,.025,1.48,.46);
      box(steel,4.55,1.61,z+.5,.63,.36,1.96);
    }
    for (let j=0;j<(n===1?6:n===-1?7:0);j++) {
      const a=z+(n===1?-.44:-1.28)+j*(n===1?.351:.422), y=n===1?2.36:2.57;
      box(ebony,2.47,y-.11,a,.055,.23,.292);
      box(n===1?'#fff5dc':'#413059',2.436,y-.093,a,.018,.186,.274);
      for (let k=-1;k<=1;k++) box(['#db5132','#ffc956','#91aa4b'][k+1],2.42,y-.055,a+.061*k,.015,.07+rnd()*.061,.058);
    }
  }

  // Curved warming case over the fluted red front of 43.
  box(ebony,3.09,.04,3.87,.81,.95,2.27);
  for (let j=0;j<18;j++) box(red,2.676,.09+.047*j,3.87,.05,.043,2.24);
  face(2.639,.55,3.87,.94,.27,'','Coca-Cola','#5e1721');
  const arc = [[2.74,1],[2.748,1.19],[2.777,1.31],[2.85,1.39],[3.02,1.42],[3.46,1.42]];
  for (let i=1;i<arc.length;i++) {
    const p = (j,z) => [...arc[j],z];
    b.quad(pane,p(i-1,3.34),p(i,3.34),p(i,4.98),p(i-1,4.98));
    for (const z of [3.34,4.16,4.98]) b.rod(ebony,p(i-1,z),p(i,z),.012,.012,4);
  }
  box(light,3.11,1.392,4.16,.032,.021,1.55);
  for (let j=0;j<6;j++) box(j%2?'#d28947':'#ead69b',3.03,.99,3.48+j*.27,.42,.06,.24);

  // Stainless chiller, pickles on the top shelf, narrow drinks cabinet.
  box(steel,3.08,0,-.02,.76,.34,1.71);
  box(pane,3.08,.34,-.02,.75,1.19,1.71);
  for (let i=0;i<5;i++) box(i===4?steel:pane,3.08,.38+.282*i,-.02,.76,.02,1.71);
  box(light,2.77,1.46,-.02,.045,.02,1.62);
  for (let j=0;j<10;j++) {
    const z=-.76+j*.164;
    b.disc(['#622c29','#37422a','#dfa238','#a43743'][j%4],2.93,z,1.246,.065,.065,.155,8);
    b.disc(steel,2.93,z,1.401,.066,.066,.019,8);
  }
  box(ebony,3.08,0,1.16,.74,1.56,.63);
  for (let i=0;i<4;i++) for (let j=0;j<5;j++) box(i%2?'#508383':'#916438',2.686,.29+i*.28,.95+j*.104,.074,.215,.075);
  box(pane,2.64,.18,1.16,.012,1.27,.55);
  box(light,2.65,.26,1.4,.022,1.16,.026);

  // Drinks and ice cream, bay 41.
  box(red,3.1,.04,-4.32,.8,.89,1.4);
  box('#eee7de',3.1,.93,-4.32,.84,.05,1.44);
  face(2.69,.55,-4.32,1.19,.25,'','HEY DAY','#fff4bd');
  box(gold,3.1,.04,-2.86,.78,.62,1.56);
  box(pane,3.1,.66,-2.86,.78,.71,1.56);
  box(gold,3.1,1.37,-2.86,.79,.055,1.57);
  for (let i=0;i<8;i++) box(['#ebcc83','#99574d','#aed576','#e57770'][i%4],3.08,.7,-3.54+.19*i,.52,.11,.17);
}
