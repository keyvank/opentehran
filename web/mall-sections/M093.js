// Balad, مجتمع تجاری میلاد نور, Eyvanak: https://balad.ir/p/3QbxF49TrFIhV7/gallery
export const section = {
  title: 'Milad Noor private parking wayfinding board', fa: 'تابلوی پارکینگ اختصاصی مجتمع میلاد نور',
  photos: [
    'https://cdn.balad.ir/poi-images/full/v/29711.jpg', // poi_photo-38105, approach
    'https://cdn.balad.ir/poi-images/full/v/63553.jpg', // poi_photo-38102, oblique
  ],
  observed: 'A blue P and two Persian lines inside a rounded black rule. Chains descend from the rusted crossbeam to a red clearance strip. Beyond the white gate arm are a 10 sign, a second Persian fascia, blue-bordered vents and motorcycles behind a curved red rail.',
  estimated: 'The photographs show the parking approach, not an interior directory. Scale is estimated from the vehicles; the gantry ends, fixings, setbacks, tunnel depth and parked vehicles are reconstructed.',
  camera: [-.85, 1.67, 4.14], target: [0, 2.77, 0],
};

export function draw(b, sign) {
  const {sin, cos, PI} = Math, box = (...args) => b.box(...args);
  const zinc = 'metal:#9d9c92', dark = 'metal:#33363a', rust = 'metal:#905538', red = 'metal:#bc3526';
  const ink = '#151826', white = '#edf0e9', black = '#181a20', stone = 'concrete:#8c8983';
  const pipe = (m,a,c,r,n=5) => b.rod(m,a,c,r,r,n);
  const stud = (x,y,z,r=.012) => pipe(zinc,[x,y,z],[x,y,z+.009],r,6);

  // Channel web and rolled edges; the pale finish has gone along the top seam.
  for (const x of [-4.25,3.35]) {
    box(zinc,x,0,-.17,.32,.045,.36);
    box(zinc,x,.045,-.17,.13,3.49,.14);
    for (const s of [-1,1]) for (const t of [-1,1]) b.disc(dark,x+s*.118,-.17+t*.135,.042,.022,.022,.024,6);
  }
  box('metal:#aa9983',-.45,3.52,-.17,7.77,.185,.045);
  for (const y of [3.51,3.69]) box(zinc,-.45,y,-.17,7.78,.022,.19);
  for (let i=0;i<36;i++) {
    const x=-4.33+i*.216, p=(j,y)=>[x+j*.216,y,-.145];
    b.quad(i%3 ? rust : 'metal:#744a35',p(0,3.65+.022*sin(4*i)),p(1,3.65+.022*sin(4*i+4)),p(1,3.69),p(0,3.69));
  }
  for (const x of [-.68,.68]) box(dark,x,3.09,-.061,.06,1.1,.08);
  box(zinc,0,2.94,0,1.98,1.4,.064);
  box(white,0,2.974,.035,1.91,1.332,.012);
  for (const s of [-1,1]) {
    box('metal:#c7c4b8',s*.968,2.95,.036,.027,1.38,.03);
    box('metal:#c7c4b8',0,3.63+s*.681,.036,1.91,.02,.03);
    for (const x of [-.92,-.68,0,.68,.92]) stud(x,3.64+s*.683,.05);
  }
  // The keyline turns on a small radius, set well inside the folded rim.
  for (const s of [-1,1]) {
    box(ink,.9*s,3.072,.043,.027,1.136,.003);
    box(ink,0,3.627+.626*s,.043,1.684,.027,.003);
    for (const t of [-1,1]) {
      const p=(j,r)=>[s*(.842+r*cos(j*PI/16)),3.64+t*(.568+r*sin(j*PI/16)),.0445];
      for (let j=0;j<8;j++) b.quad(ink,p(j,.0445),p(j,.0715),p(j+1,.0715),p(j+1,.0445));
    }
  }
  box('#153663',0,3.872,.044,.294,.307,.008);
  sign(0,4.026,.054,.283,.33,'','P','transparent',white);
  sign(0,3.65,.046,1.825,.366,'پارکینگ اختصاصی','','transparent',ink);
  sign(0,3.244,.046,1.825,.378,'مجتمع میلاد نور','','transparent',ink);

  // Alternate planes for individual links. Each separate red blade hangs at both ends.
  for (let i=0;i<=5;i++) {
    const x=-3.45+i*1.15;
    for (let j=0;j<24;j++) {
      const p=(k,r)=>[x+r*cos(k*PI/5),2.35+j*.05+(.022+r*.72)*sin(k*PI/5),-.17+(j%2?1:-1)*r*cos(k*PI/5)];
      for (let k=0;k<10;k++) b.quad(dark,p(k,.006),p(k,.013),p(k+1,.013),p(k+1,.006));
    }
    if (i<5) {
      box(dark,x+.575,2.19,-.17,1.15,.129,.026);
      box(i%2 ? red : 'metal:#b12c21',x+.575,2.15,-.17,.989,.202,.045);
      for (const u of [.116,1.034]) stud(x+u,2.316,-.148);
    }
  }
  box(zinc,-3.65,0,.58,.34,1.21,.39);
  box(white,-.43,.965,.58,6.52,.105,.065);
  for (let x=-3.41;x<2.8;x+=.92) box(red,x, .985,.616,.281,.064,.009);
  for (const x of [-3.65,-1.09,.98]) {
    box(zinc,x,.96,.58,.093,.117,.074);
    for (const y of [.98,1.05]) stud(x,y,.617,.008);
  }

  // Shadowed vehicle opening, second name panel and speed disc behind the gantry.
  box('concrete:#515354',0,-.16,-2,16,.16,15);
  box('#181d23',-2,0,-9.3,6,.01,8.9);
  box('#0e1219',-2,0,-9.1,5.9,3.1,.18);
  for (const x of [-5,.97]) box('stone:#393a3b',x,0,-7,.32,3.88,4.32);
  box('#272b2f',-2,2.99,-7,5.92,.88,4.32);
  for (const z of [-5.4,-7.2,-8.65]) {
    box(dark,-2,2.87,z,5.85,.13,.21);
    box('glow:#d6e1d8',-2,2.855,z,.85,.025,.077);
  }
  box('stone:#373937',-3.43,3.87,-6.4,9.12,3.5,3.12);
  box('#d7d4c9',-1.68,3.012,-4.807,3.34,.83,.078);
  sign(-1.68,3.44,-4.758,3.49,.47,'مجتمع تجاری میلاد نور','','transparent','#174439');
  for (const [m,z,r] of [[dark,-4.76,.36],['#b22821',-4.715,.35],[white,-4.70,.284]])
    pipe(m,[.29,3.48,z],[.29,3.48,z+.042],r,32);
  sign(.29,3.48,-4.645,.44,.42,'','10','transparent',black);
  for (let i=0;i<3;i++) {
    const y=3.21+i*.25;
    pipe(black,[.783,y,-4.84],[.783,y,-4.66],.117,12);
    pipe(['#264136','#574729','glow:#862b1b'][i],[.783,y,-4.66],[.783,y,-4.65],.081,12);
    box(dark,.783,y+.093,-4.63,.196,.025,.2);
  }
  for (let i=0;i<10;i++) {
    const x=.55-i*.894;
    box(zinc,x,5.59,-4.93,.89,1.49,.16);
    box(i%3 ? '#8a8d89' : '#797e7e',x,5.67,-4.832,.79,1.325,.05);
    box('glass:#aab8bc',x,5.67,-4.8,.79,1.325,.009);
    box('metal:#c5c2b9',x,7.08,-5.27,.883,3.25,.98);
  }
  box(zinc,-3.47,7.035,-4.83,9.01,.052,.26);

  // Faded ochre side wall: inset vents with blue tile surrounds and tied curtains.
  box('plaster:#d2ba92',4.53,0,-5.49,6.8,5.66,1.28);
  box('stone:#a69078',4.53,0,-4.83,6.8,.67,.085);
  for (const x of [2.05,5.89]) {
    for (const [m,w,z] of [[white,1.08,-4.8],['#668ea6',.99,-4.782],['#213952',.785,-4.76],[white,.703,-4.737],[dark,.536,-4.71]])
      box(m,x,4.02-w/2,z,w,w,.067);
    for (let j=0;j<9;j++) box('metal:#55595c',x,3.78+j*.054,-4.66,.52,.021,.047);
    for (const s of [-1,1]) b.quad(white,[x-.1,4.02+s*.32,-4.69],[x,4.02+s*.447,-4.69],[x+.1,4.02+s*.32,-4.69],[x,4.02+s*.29,-4.69]);
  }
  box('#7a9da7',3.97,.83,-4.80,2.22,3.73,.11);
  box('wood:#957342',3.97,.88,-4.73,2.07,3.61,.09);
  for (const x of [3.48,4.46]) {
    box('#37404a',x,1.85,-4.67,.88,2.55,.065);
    for (const s of [-1,1]) for (const t of [-1,1]) {
      const p=(i,j)=>[x+s*i,3.125+t*j,-4.626];
      b.quad('fabric:#c2d0d5',p(.04,0),p(.15,0),p(.416,1.26),p(.017,1.26));
    }
    box('glass:#96b9c9',x,1.85,-4.618,.88,2.55,.008);
    for (const y of [2.665,3.5]) box('wood:#9c885f',x,y,-4.597,.892,.053,.045);
  }
  box(stone,4.52,5.64,-5.24,6.86,.13,.97);
  box('brick:#a78059',5.7,0,-8.43,7.7,10.45,3.6);
  for (const y of [5.82,7.32]) box(dark,4.52,y,-4.95,6.84,.038,.047);
  for (let i=0;i<11;i++) for (const s of [-1,1]) {
    const x=1.42+i*.62;
    for (const t of [-1,1]) {
      const p=(a,h)=>[x+s*a,6.58+t*h,-4.95];
      pipe(dark,p(0,0),p(.099,.166),.012);
      pipe(dark,p(.099,.166),p(.099,t>0?.89:.82),.012);
    }
    if (s>0) box(dark,x+.31,5.77,-4.95,.027,1.71,.027);
  }
  for (let i=0;i<3;i++) pipe(black,[-7.6,9.9-i*.35,-4.5],[7.6,5.1-i*.11,-3.9],.009);

  // Quarter-round island and the low red guard over its kerb.
  const kerb=(i,r,h)=>[3.8-r*cos(i*PI/32),h,-4.2+r*sin(i*PI/32)];
  box(stone,4.28,0,-4.52,7.36,.18,.64);
  box(stone,5.88,0,-2.6,4.16,.18,3.2);
  for (let i=0;i<16;i++) {
    const p=(r,h)=>kerb(i,r,h), q=(r,h)=>kerb(i+1,r,h);
    b.quad(stone,[3.8,.18,-4.2],p(3.2,.18),q(3.2,.18),[3.8,.18,-4.2]);
    b.quad(i%2 ? stone : 'concrete:#777776',p(3.2,0),p(3.2,.18),q(3.2,.18),q(3.2,0));
    pipe(red,p(3.05,.735),q(3.05,.735),.021);
    if (i%5===0) pipe(red,p(3.05,.18),p(3.05,.735),.022);
  }
  // Parked bikes: local wheelbase, steering stem, engine, seat and steel mirrors.
  for (const [x,z,a,m] of [[1.82,-3.9,2.58,dark],[2.43,-3.1,2.37,zinc],[3.67,-2.05,-.27,'metal:#982528']]) {
    const p=(u,y,v=0)=>[x+u*cos(a)-v*sin(a),y+.18,z+u*sin(a)+v*cos(a)];
    for (const u of [-.61,.61]) {
      for (const [r,w,k] of [[.295,.062,black],[.225,.064,zinc],[.192,.067,dark],[.082,.071,zinc]])
        pipe(k,p(u,.295,-w),p(u,.295,w),r,16);
      for (let i=0;i<5;i++) for (const s of [-1,1])
        pipe(zinc,p(u,.295,s*.068),p(u+.2*cos(i*PI*.4),.295+.2*sin(i*PI*.4),s*.068),.012);
      pipe(dark,p(u,.295),p(0,.61),.043);
    }
    pipe(black,p(-.82,.752),p(.27,.682),.101,9);
    pipe(m,p(-.79,.673),p(-.21,.592),.079,8);
    pipe(m,p(-.035,.788),p(.293,.843),.158,10);
    pipe(zinc,p(.04,.44,-.15),p(.04,.44,.15),.153,10);
    pipe(zinc,p(-.83,.347,.16),p(.046,.313,.16),.054,8);
    pipe(black,p(.443,1.044,-.32),p(.443,1.044,.32),.025);
    pipe(zinc,p(.482,.866),p(.64,.866),.101,12);
    pipe(white,p(.64,.866),p(.662,.866),.086,12);
    for (const s of [-1,1]) {
      pipe(zinc,p(.61,.295,.09*s),p(.443,1.044,.09*s),.024);
      pipe(dark,p(.443,1.044,.22*s),p(.52,1.29,.33*s),.009);
      b.ball(black,...p(.52,1.29,.33*s),.063,.045,.056,7);
    }
  }
}
