export const section = {
  title: 'Rosha’s twin doors, stone steps and glass canopy',
  fa: 'پلکان، درهای دوقلو و سایبان شیشه‌ای ورودی روشا',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/7melOyucSixvU3-b73f67953f64493e8e45d678dbaedf9d.jpg', // Balad poi_photo-730696
    'https://cdn.balad.ir/crowd-images/all/original/338c3c01eaac42139aebf330eaa54ec1-ei_1645813735877.jpg', // Balad poi_photo-856510
    'https://cdn.balad.ir/crowd-images/all/original/ei_1628869734584.jpg' // Balad poi_photo-390668, exterior rendering
  ],
  observed: 'Two banks of bright metal-framed glass doors sit up a short flight of stone steps. Vertical strings of tiny lights cross the header. Tapered white beams carry point-fixed glass and freestanding ROSHA letters. A red GO SPORT sale board hangs to the right.',
  estimated: 'Scaled from a 2.3 m door. A van obscures most of the lower leaves and stairs; their joints continue from the visible right edge. Canopy projection, street reflections and the shallow view into the store are approximate. The aisle photo informs finishes, not the exact counter positions.',
  camera: [1.24, 1.57, 8.05], target: [.49, 2.86, .5]
};

export function draw(b, sign) {
  const box = (...args) => b.box(...args);
  const trim = 'metal:#d3d0c8', shade = 'metal:#786e64', bright = 'metal:#f3ecdb';
  const white = 'metal:#e5e2db', dark = '#302e2c', seam = '#685f58', light = 'glow:#fff3dc';
  const face = (k,x,y,z,w,h) => b.quad(k,[x,y,z],[x+w,y,z],[x+w,y+h,z],[x,y+h,z]);

  // The sidewalk is the datum. The curb alternates long painted lengths.
  box('concrete:#454448',.32,-.32,5.86,14.08,.17,4.36);
  box('concrete:#696967',.32,-.19,2.24,14.08,.182,2.24);
  for (let i=-21; i<23; i++) for (let j=0; j<7; j++) {
    if ((i===10 || i===11) && (j===3 || j===4)) continue;
    b.floor(['stone:#a19e99','stone:#979693','stone:#9a9997'][(i+21+j*j)%3],.32*i+.16,1.28+j*.32,.314,.314,0);
  }
  for (let i=0;i<11;i++) box(i%2?'concrete:#37614a':'concrete:#dcdcd4',-6.08+1.28*i,-.16,3.52,1.273,.163,.32);
  b.floor('#584637',3.52,2.4,.63,.63,-.004);
  b.rod('wood:#898176',[3.52,0,2.4],[3.47,2.25,2.4],.027,.013);
  for (let i=0;i<6;i++) {
    const dx = (i%2?1:-1)*(.18+.05*Math.sin(i)), y=1.65+i*.145;
    b.rod('wood:#766d60',[3.47,Math.min(2.23,y-.26),2.4],[3.47+dx,y,2.36],.011,.005);
    for (let j=-1;j<=1;j++) b.ball('fabric:#728049',3.47+dx+.022*j,y+.018*j,2.36,.018,.033,.014,5);
  }

  // Five risers, inset stone joints, projecting lips and a deeper landing at the door tracks.
  for (let i=0;i<5;i++) {
    const z=1.12-.32*i, h=.16*(i+1), d=i===4?.8:.32;
    box('stone:#b2a69a',0,0,z-d/2,5.92,h-.032,d);
    box(seam,0,h-.049,z,5.92,.017,.008);
    box('stone:#d1c6b7',0,h-.032,z-d/2+.011,5.92,.032,d+.022);
    for (let j=0;j<8;j++) box('#8b8278',-.38*7+j*.76,h-.16,z-d/2+.012,.006,.161,d+.024);
  }
  // Recessed reveals and the panelled right cheek.
  box('concrete:#514e4a',-7,-.05,-1.34,7.44,4.21,.2);
  box('concrete:#787574',-7,-.15,-.06,7.44,.15,2.36);
  box('#373331',-7,0,-1.219,7.44,.09,.05);
  box('#454040',-7,3.52,-1.17,7.44,.38,.14);
  box('plaster:#938c83',-7,3.9,-1.12,7.44,.26,.24);
  box(seam,-3.13,0,-.08,.32,4.16,2.4);
  box(seam,5.17,0,.08,4.4,4.16,2.04);
  for (let j=0;j<8;j++) {
    for (const s of [-1,1]) box('stone:#a39688',s*2.974,j*.52,0,.028,.51,2.24);
    box('stone:#c8bcb0',-3.13,j*.52,1.12,.33,.51,.026);
    for (let i=0;i<4;i++) box(j%3?'stone:#dfd3c4':'stone:#dccfbf',i?3.02+1.24*i:3.3,j*.52,1.11,i?1.23:.67,.51,.04);
  }
  box('#9c8476',5.49,1.47,1.137,3.67,1.63,.012);
  box('metal:#b12a2c',5.49,1.54,1.17,3.67,1.58,.074);
  const bubble = [[4.64,2.89],[6.79,2.71],[6.79,1.91],[5.3,1.98],[5.33,1.79],[5.06,2],[4.64,2.02],[4.64,2.89]];
  bubble.slice(1).forEach(([x,y],i)=>b.rod('#4d2022',[...bubble[i],1.21],[x,y,1.21],.014,.014,5));
  sign(5.7,2.53,1.219,1.87,.56,'حراج','','transparent','#321b1c');
  sign(5.75,2.17,1.219,1.48,.24,'','Winter Sale','transparent','#321b1c');
  box('#252125',4.26,1.81,1.212,.41,.38,.015);
  sign(4.26,2.047,1.225,.4,.256,'','GO','transparent','#faf4f4');
  sign(4.26,1.872,1.225,.38,.105,'','S P O R T','transparent','#faf4f4');

  // A short, shadowed strip of the sales floor behind the reflective leaves.
  box('tile:#c0b9ac',0,.66,-3.08,6,.14,4.24);
  box('#373331',0,.8,-5.24,6,2.8,.08);
  box('plaster:#aa9f90',0,3.48,-3.08,6,.12,4.24);
  for (const s of [-1,1]) {
    box('#574f4a',2.99*s,.8,-3.08,.06,2.68,4.24);
    box(dark,.93*s,3.45,-3.08,.21,.03,4.24);
    for (let i=0;i<5;i++) b.disc(light,.93*s,-1.45-i*.83,3.44,.05,.05,.012,8);
    box('wood:#a38b73',2*s,.8,-3.1,1.94,.008,4.16);
    box('#574b41',2.05*s,.81,-3.45,1.56,.1,.76);
    box('plaster:#d1c6b3',2.05*s,.91,-3.45,1.66,.61,.8);
    box('glass:#b3cbc9',2.05*s,1.52,-3.45,1.66,.36,.8);
    box(trim,2.05*s,1.88,-3.45,1.66,.027,.8);
    for (let j=0;j<3;j++) {
      box(shade,1.77*s,1.32+.52*j,-4.93,2.22,.04,.48);
      box(light,1.77*s,1.78+.52*j,-4.8,2.18,.013,.025);
      for (let i=0;i<7;i++) box(['#69332d','#ae8765','#26242b'][(i+j)%3],s*(.87+.3*i),1.36+.52*j,-4.94,.22,.19+i%3*.045,.19);
    }
  }
  box('metal:#b1a597',0,.8,-.91,.16,2.38,.22);
  for (const x of [-1.48,1.48]) {
    box(trim,x/.5-Math.sign(x)*.04,.8,-.912,.08,2.38,.21);
    box(shade,x,.802,-.92,2.8,.025,.19);
    for (const z of [-.97,-.89]) box(bright,x,.827,z,2.8,.008,.015);
    box(trim,x,3.05,-.91,2.8,.13,.21);
    box(dark,x,3.039,-.81,2.8,.012,.02);
    box('#24201f',x,3.013,-.774,.18,.061,.09);
    for (let i=0;i<4;i++) {
      const p=x+(i-1.5)*.7, z=(i===1 || i===2)?-.88:-.958;
      face('glass:#928a73',p-.35,.85,z,.7,2.17);
      const y=2.23+i*.133;
      b.quad('glass:#d7d4be',[p-.33,y,z+.004],[p+.33,y+.124,z+.004],[p+.33,y+.36,z+.004],[p-.33,y+.236,z+.004]);
      for (const t of [-1,1]) {
        box(trim,p+.331*t,.842,z,.038,2.193,.064);
        box(bright,p+.324*t,.842,z+.034,.009,2.193,.006);
        box(shade,p+.308*t,.88,z+.01,.009,2.1,.022);
      }
      for (const y of [.835,2.991]) box(trim,p,y,z,.623,.048,.066);
    }
  }
  box('plaster:#c4b397',0,3.18,-.92,5.92,.73,.19);
  for (const y of [3.211,3.845]) box(shade,0,y,-.807,5.91,.015,.022);
  for (let i=0;i<71;i++) {
    const x=(i-35)*.0825;
    box('#57483b',x,3.22,-.8,.008,.63,.008);
    for (let j=0;j<10;j++) {
      const y=3.238+.062*j, t=(j+i)%2?1:-1;
      box((i+j)%4?'metal:#967958':light,x+.01*t,y,-.794,.021,.012,.013);
    }
  }

  // Upper curtain wall: blue-grey reflected street, dark joints and projecting silver caps.
  box('#455968',-.68,4.16,.94,16.08,4.18,.18);
  b.quad('#827f78',[-6.72,4.16,1.04],[.58,4.16,1.04],[.58,5.39,1.04],[-6.72,7.58,1.04]);
  b.quad('#737376',[.72,4.16,1.04],[3.42,4.16,1.04],[3.42,6.12,1.04],[.72,6.57,1.04]);
  for (let i=0;i<7;i++) face('#4e585c',-6.45+.89*i,5.79-.19*i,1.047,.54,.79);
  face('glass:#82aabd',-8.72,4.16,1.06,16.08,4.18);
  for (let i=0;i<=16;i++) box(i%2?dark:trim,-8.72+i*1.005,4.16,1.082,i%2?.022:.055,4.18,i%2?.046:.106);
  box(dark,-.68,6.23,1.084,16.08,.027,.05);
  box(trim,-.68,4.138,1.096,16.08,.063,.133);
  box('plaster:#d6cab7',-.68,3.9,.04,16.08,.26,2.12);

  // Cantilevered knife ends; each fork carries two round glass buttons.
  for (let i=-3;i<=3;i++) {
    const x=i*.96;
    box(white,x,3.765,.11,.14,.405,2.16);
    const edge = u => [[u,3.765,1.19],[u,3.977,2.44],[u,4.17,2.44],[u,4.17,1.19]];
    const l=edge(x-.07), r=edge(x+.07);
    b.quad(white,...l); b.quad(white,...r);
    for (let k=0;k<3;k++) b.quad(white,l[k],r[k],r[k+1],l[k+1]);
    for (const z of [-.45,.31,1.07]) b.disc(shade,x,z,3.761,.017,.017,.005,7);
    for (const z of [1.35,2.24]) for (const s of [-1,1]) {
      if (s*i===3) continue;
      b.rod(trim,[x,4.17,z],[x+s*.083,4.294,z],.016,.016,6);
      b.disc(bright,x+s*.083,z,4.267,.034,.034,.064,8);
    }
    if (i<3) {
      b.floor('glass:#80abae',x+.48,1.79,.954,1.32,4.3);
      box('metal:#719495',x+.48,4.284,2.45,.954,.016,.009);
    }
  }
  box(shade,0,4.32,2.25,4.76,.052,.17);

  // Hollow, deep channel letters; sweep between paired outer and inner contours.
  function stroke(x,stations) {
    let prev;
    stations.forEach(([a,h,c,j],i)=>{
      const p=[[x+a,4.372+h,2.34],[x+c,4.372+j,2.34],[x+c,4.372+j,2.16],[x+a,4.372+h,2.16]];
      if ((!i || i===stations.length-1) && stations.length!==29) b.quad(white,...p);
      if (prev) for (let k=0;k<4;k++) b.quad(k?'metal:#c8c8c6':'#fffaf3',prev[k],p[k],p[(k+1)%4],prev[(k+1)%4]);
      prev=p;
    });
  }
  const arc=(x,y,r,a,n)=>Array.from({length:n+1},(_,i)=>{
    const t=a-i*Math.PI/14, u=Math.cos(t), v=Math.sin(t);
    return [x+r*u,y+r*v,x+(r-.165)*u,y+(r-.165)*v];
  });
  const stem=x=>stroke(x,[[0,0,.17,0],[0,.94,.17,.94]]);
  stem(-2.225);
  stroke(-2.225,[[.17,.94,.17,.775],...arc(.49,.65,.29,Math.PI/2,14),[.17,.36,.17,.525]]);
  stroke(-2.225,[[.44,.36,.633,.386],[.63,0,.82,0]]);
  stroke(-1.34,arc(.47,.47,.47,0,28));
  stroke(-.35,[[.74,.784,.604,.684],[.62,.893,.53,.755],[.49,.94,.438,.782],[.31,.946,.33,.786],
    [.16,.9,.248,.753],[.068,.806,.221,.7],[.045,.679,.225,.658],[.084,.559,.273,.614],
    [.208,.466,.438,.556],[.485,.37,.605,.485],[.557,.315,.695,.393],[.564,.247,.731,.28],
    [.513,.193,.702,.15],[.4,.154,.594,.045],[.246,.188,.402,-.004],[.18,.235,.154,.045],[.116,.305,.007,.176]]);
  stem(.453); stem(1.115);
  stroke(.623,[[0,.54,0,.38],[.492,.54,.492,.38]]);
  stroke(1.35,[[0,0,.184,0],[.397,.94,.464,.68],[.555,.94,.486,.68],[.948,0,.764,0]]);
  stroke(1.35,[[.25,.39,.2,.238],[.7,.39,.743,.238]]);
}
