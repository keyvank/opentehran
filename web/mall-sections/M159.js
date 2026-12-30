export const section = {
  title: 'Rosha Home · Pendant lights under the timber baffles',
  fa: 'چراغ‌های آویز زیر سقف چوبی روشا هوم',
  photos: [
    // Balad poi_photo-856513: furniture and lighting display, 25 February 2022
    'https://cdn.balad.ir/crowd-images/all/original/2ffb507d9b9a4f118c7e0b57f48995a6-ei_1645813769850.jpg',
    // Balad poi_photo-856514: Rosha Home counter and a closer view of the baffle ends
    'https://cdn.balad.ir/crowd-images/all/original/51f310d5786c467da214a9b8d2774647-ei_1645813777200.jpg'
  ],
  observed: 'Rows of brown ceiling fins separated by black channels, round inset lights and tilting black spots. Staggered cone and dome shades, open diamond lattice, a brass globe and a tiered crystal light hang over the sofas.',
  estimated: 'Fin pitch, suspension hardware, drop lengths and finishes are approximated. The view isolates the pendant display; the furniture groups and rear wall are brought forward.',
  camera: [0, 1.64, 3.6], target: [0, 2.57, 0]
};

export function draw(b) {
  const black = 'metal:#222022', brass = 'metal:#d4a361', oak = 'wood:#b88965', light = 'glow:#fff3dc';
  const {sin, cos, PI} = Math, tau = 2 * PI;
  const line = (k, a, c, r) => b.rod(k, a, c, r, r, 5);
  // Four banks of transverse fins. The gap exposes the dark plenum and longitudinal bearers.
  b.box('#171519', 0,3.63,-1.04, 10.4,.15,10.4);
  for (const x of [-3.9,-1.3,1.3,3.9]) {
    for (const dx of [-.95,.95]) b.box(black, x+dx,3.56,-1.04, .055,.075,10.4);
    for (let i=0; i<65; i++)
      b.box(['wood:#906957','wood:#845e4e','wood:#916b59'][i%3], x,3.43,-6.16+i*.16, 2.46,.14,.028);
    for (let j=0; j<6; j++) {
      const z = -5.52+j*1.6;
      for (const u of [x-.62,x+.62]) {
        b.lathe(black,u,z,3.402, [[.05,0],[.074,0],[.074,.065]], 8);
        b.disc('glow:#fffdf6',u,z,3.409,.051,.051,.008,8);
      }
      if (j===5) continue;
      const a = x+(j%2 ? -.16 : .16), c = z+.48, dx = j%2 ? -.064 : .058;
      line(black,[a,3.46,c],[a,3.324,c],.012);
      const tip = [a+dx,3.22,c+.046];
      b.rod(black,[a,3.346,c],tip,.048,.048,9);
      b.rod(j===1 ? '#605446' : light,tip,[tip[0]+dx*.05,3.214,c+.048],.039,.002,9);
    }
  }

  function suspend(x,y,z,cord=black) {
    b.lathe(black,x,z,3.399, [[.006,0],[.047,0],[.047,.231]], 8);
    line(cord,[x,3.405,z],[x,y,z],.0055);
  }
  // The collar, folded lip and recessed diffuser are separate from the enamel shell.
  function shade(x,y,z,r,h,color,collar=brass,on=true,n=12) {
    const neck = h>r ? .043 : .029;
    suspend(x,y+h+.105,z);
    b.lathe(collar,x,z,y+h, [[neck,0],[neck*.68,.095],[.005,.11]],9);
    const crown = h>r ? [[neck,h]] : [[r*.97,h*.42],[r*.71,h*.78],[neck,h]];
    b.lathe('metal:#'+color,x,z,y, [[r-.007,.008],[r,0],[r,.014],...crown],n);
    b.disc(on ? light : '#cbb89f',x,z,y+.005,r-.006,r-.006,.007,n);
  }
  const white='eee3d7', coal='28272b', wood='wood:#c49b78';
  for (const [x,y,z,r,h,c,k,on] of [
    [-1.84,2.29,.5,.102,.26,white],[-1.58,2.62,.66,.108,.25,coal,wood,false],
    [-1.31,2.49,.5,.136,.123,'222025',brass,false],[-1.09,2.28,.33,.105,.23,white,wood],
    [-.98,2.8,.7,.102,.22,white],[-.71,2.84,.68,.113,.2,coal,wood,false],
    [-.54,2.45,.42,.194,.125,coal],[-.41,2.76,.94,.175,.237,white,wood],
    [-.16,2.34,.65,.1,.24,'425365',wood],[-.09,2.1,-.18,.108,.23,white,wood]
  ]) shade(x,y,z,r,h,c,k,on,16);
  for (const [x,y,z,r,h,c] of [
    [1.41,2.31,-.92,.133,.16,'946049'],[1.69,2.03,-1.12,.103,.247,'c88f56'],
    [1.93,2.29,-1.28,.112,.26,'503526'],[2.05,2.06,-.88,.18,.2,'996646'],
    [2.41,2.2,-1.3,.104,.26,'87503a'],[2.58,2.02,-.94,.165,.177,coal],
    [2.89,2.39,-1.25,.092,.218,white],[3.38,2.56,-1.69,.105,.21,white]
  ]) shade(x,y,z,r,h,c,wood);
  for (const [i,c] of [coal,'2e7280','952f37','1e5566','942e36','1a8384',coal].entries())
    shade(-3.76+i*.373, [1.94,2.06,2.21,1.93,2,1.88,2.11][i],-3.8+(i%2)*.46,
      i%3===0 ? .097 : .175,i%3===0 ? .207 : .135,c,brass,true,10);

  // Two open woven domes. Opposing helical strips converge on a small cap.
  for (const [x,y,z] of [[-2.7,1.91,-.52],[-2.15,2.14,-.38]]) {
    suspend(x,y+.21,z);
    b.ball(light,x,y+.094,z,.057,.086,.057,10);
    b.lathe(wood,x,z,y, [[.211,0],[.211,.014]],22);
    b.disc(brass,x,z,y+.19,.047,.047,.03,10);
    const p = (a,i) => [x+.207*cos(i*.283)*cos(a), y+.2*sin(i*.283), z+.207*cos(i*.283)*sin(a)];
    for (let j=0; j<14; j++) for (const d of [-1,1]) for (let i=0; i<5; i++) {
      const a=tau*j/14+i*d*.235, c=a+d*.235;
      b.quad(d<0 ? wood : 'wood:#e4c69f',p(a,i),p(a+.084,i),p(c+.084,i+1),p(c,i+1));
    }
  }
  // Tiered glass fringe and the neighbouring spherical cage.
  suspend(1.05,2.45,-1.44);
  for (let i=0; i<4; i++) {
    const y=1.97+i*.117, r=.077+i*.083, count=6+6*i;
    b.disc(light,1.05,-1.44,y+.025,r-.018,r-.018,.088,count);
    b.lathe(brass,1.05,-1.44,y, [[r+.018,.11],[r+.018,.129]],count);
    for (let j=0; j<count; j++) {
      const a=tau*j/count;
      b.box(j%3 ? 'glass:#fff2de' : 'glow:#fffaf0',1.05+r*cos(a),y,-1.44+r*sin(a),.045,.117,.037);
    }
  }
  suspend(.45,2.406,-2.42,brass);
  b.ball(light,.45,2.2,-2.42,.067,.117,.067,12);
  b.lathe(brass,.45,-2.42,2.19, [[.211,0],[.211,.021]],20);
  for (let j=0; j<3; j++) {
    const p = a => [.45+.21*cos(a)*sin(j*PI/3),2.2+.21*sin(a),-2.42+.21*cos(a)*cos(j*PI/3)];
    for (let i=0; i<16; i++) line(brass,p(i*PI/8),p((i+1)*PI/8),.008);
  }
  // Trailing fronds at the two white drops.
  for (const [x,y,z] of [[2.89,2.39,-1.25],[3.38,2.56,-1.69]]) for (let i=0; i<5; i++) {
    const dx=.32*cos(tau*i/5), dz=.32*sin(tau*i/5);
    for (let j=0; j<9; j++) {
      const t=j/9, a=x+dx*t, c=z+dz*t, h=y-.015-.65*t*t;
      line('#485236',[a,h,c],[a+dx/9,y-.015-.65*(t+1/9)**2,c+dz/9],.004);
      for (const s of [-1,1]) b.quad(j%2 ? '#749041' : '#567138',
        [a,h,c],[a+s*dz*.26,h-.018,c-s*dx*.26],[a+s*dz*.45,h-.116,c-s*dx*.45],[a,h-.041,c]);
    }
  }

  // Showroom context: grey display floor cut by the cream tiled aisle.
  b.box('stone:#776f67',0,-.12,-1.04,10.4,.115,10.4);
  for (let i=-6; i<=6; i++) for (let j=0; j<13; j++)
    b.floor(j===6 || j===7 || (j>7 && Math.abs(i)<2) ? 'stone:#e4d8c8' : 'stone:#a79c8f',i*.8,j*.8-5.84,.797,.797,0);
  b.box('plaster:#494543',0,0,-6.29,10.4,3.64,.1);
  for (const x of [-5.25,5.25]) b.box('plaster:#5b5350',x,0,-1.04,.1,3.64,10.4);
  b.box('plaster:#514f4c',.48,0,-5.24,1.24,3.64,1.44);
  b.disc(light,.48,-4.47,3.353,.063,.063,.047,10);
  for (let i=0; i<6; i++) {
    const w=.61-i*.088, y=1.67+i*.268, z=-4.519+.001*i;
    b.quad(['#585551','#605d57','#69645e','#706d64','#80786f','#91897b'][i],
      [.48-w,y,z],[.48+w,y,z],[.52,3.36,z],[.44,3.36,z]);
  }
  b.box('fabric:#d9c6af',-4.18,.93,-6.19,1.3,2.23,.04);
  for (let i=0; i<31; i++) b.box(i%3 ? 'fabric:#93786a' : 'fabric:#69483d',
    -4.18+.23*sin(i*1.44),1.08+i*.064,-6.161,.45+.37*cos(i*.37),.02+(i%4)*.009,.008);
  function shelf(x,z,k) {
    b.floor('#695f54',x,z,2.35,.56,.003);
    for (const dx of [-1.05,1.05]) for (const dz of [-.18,.18]) b.box(k,x+dx,0,z+dz,.036,2.01,.036);
    for (let j=0; j<4; j++) {
      const y=.18+j*.55;
      b.box(oak,x,y,z,2.26,.042,.46);
      for (let i=0; i<3; i++)
        b.lathe(['#e4d4b8','#986446','#325655','#413a36'][(i+j)%4],x-.79+.73*i,z,y+.042,
          [[.077,0],[.12,.094],[.04,.13+(i+j)%3*.078]],9);
    }
  }
  shelf(-1.75,-5.64,black);
  for (const d of [-1,1]) line(black,[-1.75+d,0,-5.86],[-1.75-d,1.97,-5.86],.018);
  shelf(1.97,-4.43,oak);
  function sofa(x,z,c,accent) {
    const k='fabric:#'+c;
    b.floor('#625b53',x,z,2.63,1.01,.003);
    for (const a of [-1.13,1.13]) for (const d of [-.31,.31]) line(oak,[x+a,.014,z+d],[x+a*.97,.26,z+d],.029);
    b.box(k,x,.203,z,2.54,.127,.86);
    for (let i=-1; i<=1; i++) {
      b.box(k,x+.758*i,.33,z+.08,.752,.142,.704);
      b.box(k,x+.758*i,.377,z-.325,.752,.502,.216);
      for (const dx of [-.18,.18]) b.ball('#55483e',x+.758*i+dx,.65,z-.216,.015,.015,.01,6);
      const u=x+.875*i, pillow=i===0 ? 'fabric:#c3a497' : 'fabric:#'+accent;
      const p=(a,d)=>[u+a*.203+i*d*.032,.658+d*.189-i*a*.029,z-.125];
      const rim=[p(-1,-1),p(1,-1),p(1,1),p(-1,1)];
      for (let j=0; j<4; j++) {
        const a=rim[j], c=rim[(j+1)%4], mid=[(a[0]+c[0])/2,(a[1]+c[1])/2,z-.058];
        for (const dz of [-.235,.006]) b.quad(pillow,a,mid,c,[u,.658,z+dz]);
      }
    }
    for (const d of [-1.2,1.2]) b.box(k,x+d,.3,z,.139,.41,.81);
  }
  sofa(-2.41,-4.76,'bf8858','833f50');
  sofa(-3.01,-2.82,'e8dace','c7776a');
  sofa(.46,-3.18,'62665a','498065');
  b.floor('#70675c',-.345,-2.12,.91,1.38,.004);
  b.box('fabric:#62665a',-.345,.225,-2.12,.853,.244,1.36);
  b.disc('#6c6358',.79,-2.08,.005,.77,.44,.002,16);
  for (const dx of [-1,1]) for (const dz of [-1,1])
    b.rod(brass,[.79+.49*dx,.012,-2.08+.28*dz],[.79+.39*dx,.445,-2.08+.213*dz],.009,.016,6);
  b.disc('wood:#a77450',.79,-2.08,.427,.676,.385,.074,18);
  // Open, two-tier wooden serving trolley at the right edge of the display.
  const teak='wood:#925938';
  b.floor('#695d50',3.75,-2.87,1.74,.65,.004);
  for (const x of [3.01,4.49]) for (const z of [-3.1,-2.64]) {
    b.ball(black,x,.056,z,.058,.057,.032,6);
    b.box(teak,x,.105,z,.048,.87,.047);
  }
  for (const y of [.162,.547,.892]) {
    b.box(teak,3.75,y,-2.87,1.65,.042,.5);
    for (let i=0; i<3; i++)
      b.lathe(['#ccb59d','#4c3832','#d8c5a5'][i],3.24+i*.52,-2.87,y+.042,
        [[.102,0],[.134,.048],[.146,.053],[.103,.058],[.146,.11]],9);
  }
  for (const [i,k] of [black,'#ddd4bf',black,'#eee5d9'].entries()) {
    const x=-1.99+i*.541, y=[.71,.56,.63,.79][i];
    b.box('#272324',x,0,.53,.54,y,.72);
    b.lathe(k,x,.53,y, i%2 ? [[.105,0],[.191,.125],[.181,.125],[.095,.01]] :
      [[.084,0],[.13,.207],[.073,.36],[.068,.402]],14);
  }
}
