// Flytoday, «بهترین سینماهای تهران», image wp-image-109059 (پردیس سینمایی مگامال).
export const section = {
  title: 'Mega Mall Cineplex · lobby and ticket windows',
  fa: 'لابی و گیشه‌های پردیس سینمایی مگامال',
  photos: [
    'https://www.flytoday.ir/blog/best-cinemas-in-tehran/',
    'https://www.flytoday.ir/blog/wp-content/uploads/2026/12/پردیس-سینمایی-مگامال.webp'
  ],
  observed: 'Two lines of red Persian lettering on jointed silver panels, high louvres and glazing, a stone column with bright metal bands, an advertising wrap on the next column, oak-coloured ticket windows, two wall screens and paired roll-up signs.',
  estimated: 'Scaled from the people and counter in one oblique view. Bay depths, the window hidden by the column, upper and side returns, passage, rail and seating are approximate. Poster art, screen content and the adjoining lit shelves are abbreviated.',
  camera: [2.65, 1.65, 8.5], target: [-.35, 3.04, .65]
};

export function draw(b, sign) {
  const box = b.box.bind(b), quad = b.quad.bind(b), rod = b.rod.bind(b);
  const chrome = 'metal:#d5cdbf', gun = 'metal:#403d42', oak = 'wood:#ad835b', black = '#211f26';
  const stone = 'stone:#dbcebd', lamp = 'glow:#fff2c3', glass = 'glass:#acdbdf';
  const face = (k,x,y,z,w,h) => quad(k,[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]);

  // The promenade is cut diagonally by the atrium edge, x + z = 9.
  box('concrete:#79736e',-6.5,-.32,1,15,.31,14);
  box('concrete:#79736e',4.5,-.32,-2.5,7,.31,7);
  quad('concrete:#79736e',[1,-.01,8],[8,-.01,1],[1,-.01,1],[1,-.01,1]);
  quad('stone:#544f50',[1,-.32,8],[8,-.32,1],[8,-.01,1],[1,-.01,8]);
  for (let x=-14; x<8; x++) for (let z=-6; z<8 && x+z<=8; z++) {
    const tile = ['stone:#afa89e','stone:#b3ada3','stone:#b6b0a7'][Math.abs(3*x+z*2+x*z)%3];
    if (x+z===8) quad(tile,[x,0,z+.994],[x+.994,0,z],[x,0,z],[x,0,z]);
    else b.floor(tile,x+.497,z+.497,.994,.994,0);
  }
  quad('stone:#784445',[-14,.004,1.1],[-6.7,.004,1.1],[-1.42,.004,8],[-14,.004,8]);
  for (const [h,r] of [[.25,.014],[.49,.014],[.73,.014],[.94,.035]])
    rod(chrome,[1,h,7.61],[7.65,h,.96],r,r,12);
  for (let x=1; x<7.7; x+=.82) {
    const z=8.61-x;
    b.disc(gun,x,z,.005,.112,.112,.043,12);
    for (let i=0; i<5; i++) {
      const p = j => [x+.095*Math.sin(.63*j),.045+.18*j,z+.095*Math.sin(.63*j)];
      rod('metal:#555164',p(i),p(i+1),.052,.052,6);
    }
    rod(chrome,[x,.94,z],[x,.99,z],.05,.037,10);
  }

  // High transom: set the louvres behind the projecting column casings.
  box('plaster:#706e69',-3,8.5,2.85,22.9,.15,6.1);
  box('plaster:#928e86',-14.11,0,0,.2,8.5,11.8);
  for (let z=-5.4;z<5.9;z+=1.2) box('#b7b7b9',-13.98,3,z,.065,2.85,1.187);
  box('plaster:#ece6dc',-3,3,-2.39,22,.15,7.22);
  box('#49474a',-3,3.15,-2.49,22,2.7,7.02);
  box('metal:#494b4c',-3,5.85,.49,22,2.65,.23);
  for (const x of [-14,-6.7,.6,7.9]) {
    box('metal:#adaeac',x,5.85,.85,.86,2.65,.59);
    if (x>7) continue;
    box('#20272a',x+3.65,5.85,.64,6.42,.56,.14);
    for (let j=0; j<8; j++) {
      const u=x+.85+j*.8;
      face(glass,u,6.45,.82,.78,2.04);
      box(gun,u-.4,6.4,.81,.053,2.1,.13);
      rod('metal:#747979',[u-.39,7.96,.68],[u+.39,7.24,.68],.014);
    }
    box(chrome,x+3.65,6.39,.79,6.44,.072,.16);
    for (const u of [x+1.35,x+5.95]) for (let j=0;j<6;j++)
      box('metal:#777674',u,5.88+j*.083,.79,1.79,.037,.14);
    for (const u of [x+2.78,x+4.5]) box('metal:#a7a5a9',u,5.85,.78,1.07,.53,.13);
  }
  for (let i=0;i<24;i++) {
    const x=-14+(i+.5)*22/24;
    box(i%3===1?'#bcbdbf':'#b8b9bc',x,3,1.14,22/24-.014,2.85,.24);
  }
  for (const x of [-6.7,.6]) {
    box('#636265',x,3,1.47,1.78,2.85,.48);
    for (const dx of [-.665,0,.665]) box('#c1c2c2',x+dx,3,1.5,dx ? .43 : .87,2.85,.52);
    rod(gun,[x,5.86,1.14],[x,6.04,1.95],.047);
    box(gun,x,5.98,1.95,.36,.25,.19);
    box('glow:#effcff',x,6.01,2.05,.3,.19,.02);
  }
  // Standoff, ruby return and red acrylic face; concealed light washes the silver.
  for (const [text,y,w] of [['پردیس سینمایی',4.89,4.35],['مگامال',3.89,1.98]]) {
    box('glow:#f4092b',-3.58,y-.15,1.19,w*.81,.3,.02);
    for (const [z,ink] of [[1.272,'#571927'],[1.32,'#bc0829'],[1.365,'#ff2541']])
      sign(-3.58,y,z,w,1.08,text,'','transparent',ink);
  }
  for (let x=-12.6; x<7.5; x+=1.36) for (const z of [-4.3,-2.7,-.57,.79]) {
    b.disc(gun,x,z,2.977,.11,.11,.023,10);
    b.disc(lamp,x,z,2.968,.084,.084,.011,10);
  }

  // Banded drum and its poster-wrapped neighbour, with recessed bin lids.
  for (const x of [-6.7,.6]) {
    b.lathe(stone,x,1.15,0,[[.598,0],[.598,.13],[.58,.16],[.554,.18],[.554,2.95],[.58,3]],32);
    for (const [y,h] of [[.185,.1],[1.27,.009],[2.25,.048],[2.53,.048],[2.97,.03]])
      b.lathe(chrome,x,1.15,y,[[.552,0],[.562,.005],[.562,h],[.552,h+.003]],32);
    b.lathe('metal:#ac9274',x+.71,1.12,0,[[.172,0],[.174,.59],[.153,.64],[.106,.64],[.106,.56]],16);
    b.disc(black,x+.71,1.12,.554,.106,.106,.008);
  }
  for (let j=0;j<32;j++) {
    const p=(n,y)=>[-6.7+.566*Math.cos(n*Math.PI/16),y,1.15+.566*Math.sin(n*Math.PI/16)];
    for (const [y,t,k] of [[.29,.43,gun],[.43,1.24,oak],[1.24,1.8,'#d7b790'],[1.8,2.79,oak],[2.79,3,'#efe5d6']])
      quad(k,p(j,y),p(j+1,y),p(j+1,t),p(j,t));
    for (const y of [.5,1.87]) {
      const t=y+.16+(j*7%5)*.117;
      quad(['#473635','#9c6647','#ffdb95','#f2d9c4'][j%4],p(j+.07,y),p(j+.93,y),p(j+.93,t),p(j+.07,t));
    }
  }

  // The dark reveals between oak fins continue to either side of the glazed recess.
  box('plaster:#d3d4c9',-3,0,-5.88,22,3,.24);
  box(black,-3,.01,-5.71,22,.14,.1);
  face('#b0825b',-11.98,.15,-5.74,3.98,2.85);
  face('glow:#57aaa6',-8.99,.25,-5.7,1.14,1.83);
  for (let j=0;j<7;j++) b.ball('#c1dc7d',-8.99,.56+j*.19,-5.68,.37-j*.048,.185,.012,8);
  b.ball('#c68f5b',-11.8,1.45,-5.69,1.38,1.31,.04,24);
  for (const x of [-12.1,-11.4,-10.65]) poster(x,.04,-5.28,.6,1.36,'#86384a');
  box('#4f392e',-.6,0,-2.4,8.64,3,.2);
  for (const x of [-3.84,2.64]) {
    box(black,x,0,-1.77,2.16,3,1.12);
    for (let j=-3;j<=3;j++) box(j%2?oak:'wood:#be966f',x+j*.307,.04,-1.14,.244,2.96,.18);
  }
  box(oak,-.6,.045,-1.36,4.32,.835,.47);
  box(gun,-.6,0,-1.36,4.32,.05,.41);
  box('stone:#624840',-.6,.88,-1.31,4.36,.055,.73);
  box('wood:#70513e',-.6,1.97,-1.52,4.32,1.03,.51);
  box(lamp,-.6,2.88,-1.23,4.33,.045,.18);
  for (const x of [-2.04,-.6,.84]) {
    face(glass,x,.935,-1.18,1.43,1.035);
    box(gun,x-.705,.935,-1.17,.03,1.035,.13);
    face('#ac1636',x,1.72,-1.169,1.4,.208);
    box('#51232c',x+.65,.935,-1.158,.122,1.035,.046);
    for (let j=0;j<9;j++) face('#fff3d4',x-.57+j*.133,1.78,-1.16,.104,.022+(j%3)*.008);
    for (let j=0;j<6;j++) face('#eccdac',x+.65,1.07+j*.104,-1.13,.076,.031);
    box('glow:#633aff',x-.48,1.08,-2.23,.038,.66,.055);
    box(black,x-.28,.94,-1.48,.061,.2,.1);
    box('#342d2a',x-.28,1.08,-1.46,.47,.3,.063);
    box(chrome,x+.22,.936,-1.054,.34,.014,.134);
    box('#f3e7d4',x-.21,.936,-1.02,.205,.17,.015);
    rod(chrome,[x+.22,1.46,-1.19],[x+.22,1.46,-1.151],.065,.062,16);
    rod(gun,[x+.22,1.46,-1.15],[x+.22,1.46,-1.14],.042,.042,12);
  }
  // Small backlit poster cases, graphic busts and short title bars.
  function poster(x,y,z,w,h,bg) {
    box(gun,x,y,z-.025,w+.046,h+.025,.05);
    face(bg,x,y+.015,z+.003,w,h-.007);
    for (const s of [-1,1]) {
      const u=x+s*w*.17, v=y+.49*h+s*.055;
      b.ball('#39212a',u,v,z+.011,.113,.148,.012,8);
      b.ball('#efb786',u-s*.025,v-.012,z+.018,.062,.088,.009,8);
      b.ball(s>0?'#372b35':'#743035',u,v-.173,z+.012,.164,.119,.012,8);
    }
    for (let j=0;j<3;j++) face('#ffe8bc',x,y+h*.8-j*.064,z+.037,w*(.65-j*.16),.024);
  }
  for (const [x,k] of [[-2.22,'#974535'],[-.74,'#b08762'],[.76,'#84aea1']]) poster(x,1.99,-1.16,.87,.69,k);
  poster(2.85,.02,-.56,.84,1.92,'#bf986b');
  for (const x of [-3.84,2.64]) {
    box(black,x,2,-.96,.91,.62,.16);
    face(x<0?'#302e41':'glow:#599de3',x,2.025,-.876,.85,.57);
    for (let i=0;i<4;i++) for (let j=0;j<5;j++) {
      if (x<0) face((i+j)%3?'glow:#8792ab':'#b46e7c',x+(i-1.5)*.205,2.05+j*.103,-.87,.177,.074);
      else face(['#e44a53','#fbf7f1','#4183bf'][j%3],x+(i-1.5)*.14,2.11+.075*j+.035*i,-.87,.11,.032);
    }
  }
  for (const [x,k] of [[-4.1,'#cab334'],[-3.4,'#c8576e'],[3.58,'#fff6dc']]) {
    box(chrome,x,0,-.56,.697,.053,.29);
    rod(gun,[x,0,-.62],[x,1.82,-.917],.017);
    const stripe=(color,y,w,h,d)=>quad(color,[x-w/2,y,d-y*.18],[x+w/2,y,d-y*.18],
      [x+w/2,y+h,d-(y+h)*.18],[x-w/2,y+h,d-(y+h)*.18]);
    stripe(k,.05,.68,1.78,-.56);
    for (let j=0;j<6;j++) stripe(x>0?'#b59839':'#fff3d5',.83+j*.137,.49-(j%3)*.07,.05,-.552);
    stripe(x>0?'#ae3444':'#e7be90',.16,.5,.5,-.55);
  }
  // Bench and the warm shelf lights just visible past the ticket wall.
  box('wood:#754726',3.32,.398,1.09,1.84,.086,.51);
  for (const x of [2.59,4.05]) box(gun,x,.008,1.09,.135,.39,.45);
  box('wood:#674028',5.86,0,-1.79,4.28,3,.32);
  box(oak,5.86,0,-1,4.28,.88,.74);
  for (let j=0;j<5;j++) {
    const y=.9+j*.42;
    box(oak,5.86,y,-1.28,4.28,.045,.68);
    box('glow:#ffcb83',5.86,y+.343,-1.3,4.18,.025,.055);
    for (let i=0;i<23;i++) box(['#f8deb4','#b56842','#e6b369','#ffeda9'][(i*3+j)%4],
      3.88+i*.182,y+.05,-1.22,.143,.232+.031*((i+j)%3),.19);
  }
}
