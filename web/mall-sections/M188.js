// Balad, Ghaem Mall (Tajrish), poi_photo-280025: far end of the upper gallery.
export const section = {
  title: 'Painting studio and gilded frame display',
  fa: 'آتلیهٔ نقاشی و ویترین قاب‌های طلایی',
  photos: ['https://cdn.balad.ir/crowd-images/all/original/47dyqRwkHAfNDn-5a5dde1e9a594b90b9fc2f749cc8abfa.png'],
  observed: 'At the end of the gallery a stool and easel stand left of a warm-lit display under a dark fascia. A cream and black figure rests at floor level. Round and rectangular frames and ranks of corner samples fill the next window.',
  estimated: 'Closer view than the photograph. Dimensions, depth behind the glass and workbench fittings are estimated. The small pictures are original interpretations of the visible colours and silhouettes. The fascia mark is illegible.',
  camera: [-.74, 1.64, 3.65], target: [.06, 1.31, -.15]
};

export function draw(b) {
  const box = (...args) => b.box(...args), rod = (...args) => b.rod(...args);
  const chalk = 'plaster:#f4efe6', brass = 'metal:#d6a155', chrome = 'metal:#c8c3b9';
  const oak = 'wood:#b6804b', dark = 'wood:#39221d', pane = 'glass:#b4cad1';
  let seed = 188;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const pick = a => a[Math.floor(rand() * a.length)];

  // Pale, close-jointed gallery paving turns the corner of the floor opening.
  for (const [x,z,n,m] of [[-2.4,0,13,7],[-2.4,2.1,5,8]]) {
    box('stone:#a99d8d',x+.3*n,-.23,z+.15*m,.6*n,.226,.3*m);
    for (let i=0;i<n;i++) for (let j=0;j<m;j++)
      b.floor(pick(['stone:#ece5d9','stone:#e4ddcf','stone:#e9dfd4']),x+.3+.6*i,z+.15+.3*j,.597,.297,0);
  }
  box(chalk,1.5,2.54,-.05,7.8,1.24,.25);
  box(chalk,1.5,3.78,1.18,7.8,.12,3);
  for (const x of [-2.35,2,5.3]) box(chalk,x,0,-1.37,.2,2.54,2.85);
  box('plaster:#e7cbaa',-2.48,0,2.25,.16,3.78,4.5);
  box(chalk,-2.31,2.54,2.28,.25,1.24,4.44);
  for (const z of [.57,1.69,2.81,3.93]) {
    box(pane,-2.24,0,z,.011,2.54,1.11);
    for (const y of [0,2.46]) box(chrome,-2.23,y,z-.48,.045,.08,.14);
  }
  box('wood:#bca07d',1.5,-.06,-1.4,7.8,.064,2.8);
  box('plaster:#ffe1b9',-.175,0,-2.84,4.15,2.54,.12);
  box(chalk,1.5,2.54,-1.54,7.8,.12,2.73);
  box('wood:#79533d',.52,0,-.655,2.76,2.54,.19);
  for (let i=0;i<42;i++) box('wood:#b4865e',.52,.04+i*.059,-.553,2.76,.055,.014);
  box(dark,.355,2.29,-.19,3.09,.25,.42);
  // Only the slanting loops of the pale fascia mark resolve in the photo.
  for (let j=0;j<3;j++) {
    const p = i => [-.85+j*.065+.13*Math.cos(i),2.412+.087*Math.cos(i)+.04*Math.sin(i),.024+j*.006];
    for (let n=0;n<24;n++) rod('metal:#c2a787',p(n*Math.PI/12),p((n+1)*Math.PI/12),.004,.003,4);
  }
  box('glow:#ffd593',.5,2.266,-.24,2.65,.025,.084);
  for (const [x,w,h] of [[.52,2.76,2.29],[3.65,3.1,2.54]]) {
    box(pane,x,.018,-.015,w,h-.018,.011);
    for (const y of [0,h-.02]) box(chrome,x,y,-.015,w,.02,.034);
  }

  // Open side of the studio: easel with a sliding jaw, stool, bench and brush jars.
  const ex = -1.84;
  for (const s of [-1,1]) {
    rod(oak,[ex+s*.33,.005,-1.25],[ex+s*.04,1.91,-1.56],.044,.033,4);
    box(dark,-1.22+s*.31,0,-1.92,.075,.83,.5);
    for (const t of [-1,1]) rod('wood:#ecd6ac',[-1.42+s*.162,0,-.52+t*.162],
      [-1.42+s*.094,.59,-.52+t*.094],.026,.03,6);
    rod(oak,[-1.56,.19,-.52+s*.14],[-1.28,.19,-.52+s*.14],.016);
  }
  b.disc('wood:#f2deb9',-1.42,-.52,.58,.188,.188,.052,24);
  rod(oak,[ex,.005,-2.13],[ex,1.66,-1.53],.035,.035,4);
  rod(oak,[ex,.48,-1.29],[ex,2.04,-1.57],.041,.041,4);
  for (const [y,z,w] of [[.71,-1.326,.72],[1.68,-1.50,.2]]) {
    box(oak,ex,y,z,w,.06,.154);
    rod(brass,[ex,y+.03,z+.07],[ex,y+.03,z+.105],.019);
  }
  box(dark,-1.22,.83,-1.92,.79,.07,.63);
  for (const x of [-1.43,-1.16]) {
    b.lathe('metal:#918679',x,-1.72,.9,[[.067,0],[.076,.15],[.079,.16],[.066,.16],[.06,.02]],14);
    for (let i=0;i<9;i++) {
      const tip = [x+rand()*.16-.08,1.19+rand()*.13,-1.72+rand()*.13-.065];
      rod(oak,[x,.94,-1.72],tip,.005,.006,5);
      rod(dark,tip,[tip[0],tip[1]+.045,tip[2]],.012,.003,6);
    }
  }
  b.disc('glow:#ffd9a7',-1.52,-1.19,2.51,.115,.115,.03);

  // Box moulding with raised inner fillet, and turned, fluted circular moulding.
  function frame(x,y,z,w,h,r,key) {
    for (const s of [-1,1]) {
      box(key,x,y+s*(h-r)/2-r/2,z,w,r,.046);
      box(key,x+s*(w-r)/2,y-h/2+r,z,r,h-2*r,.046);
      box(brass,x,y+s*(h-1.65*r)/2-.005,z+.026,w-1.5*r,.01,.009);
      box(brass,x+s*(w-1.65*r)/2,y-h/2+.83*r,z+.026,.01,h-1.66*r,.009);
    }
  }
  function round(x,y,z,r) {
    const p = (i,k,d) => [x+r*k*Math.cos(i*Math.PI/32),y+r*k*Math.sin(i*Math.PI/32),z+d];
    for (let i=0;i<64;i++) for (const [k,d,l,e,c] of [
      [1,-.04,1,.018,dark],[1,.018,.95,.04,brass],[.95,.04,.84,.025,i%2?oak:'wood:#804521'],
      [.84,.025,.8,.046,brass],[.8,.046,.77,.03,oak],[.77,.03,.77,-.04,dark]])
      b.quad(c,p(i,k,d),p(i+1,k,d),p(i+1,l,e),p(i,l,e));
  }

  // Layered brush marks in local canvas coordinates. The floor piece tilts back.
  function canvas(x,y,z,w,h,base,lean=0) {
    const p = (u,v,k) => [x+(u-.5)*w,y+v*h,z-v*lean+k*.0005];
    const dab = (c,k,u,v,a,h,dx=0,t=a) =>
      b.quad(c,p(u,v,k),p(u+a,v,k),p(u+dx+t,v+h,k),p(u+dx,v+h,k));
    dab(base,0,0,0,1,1);
    return dab;
  }
  const amber = ['#7d3527','#b35129','#cf8049','#f4be66','#732c3f','#ffd495','#463032'];
  for (const [x,y,w,h,city] of [[-.42,1.72,.62,.92,false],[.428,1.901,1,.59,true],[.45,1.155,.91,.56,false]]) {
    frame(x,y,-.51,w,h,.032,city?'wood:#fae3b4':dark);
    box(dark,x,y-h/2,-.536,w,h,.018);
    const d = canvas(x,y-h/2+.028,-.514,w-.056,h-.056,city?'#ffebc5':'#e3ac68');
    if (!city) {
      const petals = x<0 ? ['#6b2033','#a12e40','#e07963','#f8ca86'] : ['#594633','#934520','#bd7734','#f9c763'];
      d('#564e3e',1,0,0,1,.4);
      for (let i=0;i<13;i++) {
        const u=.12+rand()*.73, v=.54+rand()*.24;
        d('#432828',2,u,.344,.024,v-.31,-.069,.008);
        for (let j=0;j<24;j++) d(pick(petals),3+i,u-.12+rand()*.2,v-.13+rand()*.29,.036,.054,.013);
        for (let j=0;j<11;j++) d(pick([...petals,'#98a799']),16+i,u-.1+rand()*.15,rand()*.35,.081,.017);
      }
      continue;
    }
    d('#d8a788',1,0,0,1,.42);
    for (let i=0;i<14;i++) {
      const u=i/14, a=Math.abs(u-.48), ht=.09+a*(.52+rand()*.47);
      d(pick(amber),2,u,.37,.0715,ht);
      for (let j=0;j<4;j++) d('#492923',3,u+.008+j%2*.033,.38+Math.floor(j/2)*ht*.46,.018,ht*.27);
    }
    for (let i=0;i<150;i++) {
      const u=rand()*.926, v=rand();
      d(pick(amber),4+i%9,u,.02+v*(.43+.67*Math.abs(u-.5)),.016+rand()*.044,.008+rand()*.065,.012);
    }
    for (let i=0;i<13;i++) {
      const u=.06+rand()*.85, y=.09+rand()*.22, t=.41-y;
      d('#372828',14,u,y,.018,t,.014,.005);
      d('#563026',15,u+.004,y+t,.018,.025);
      d('#f9cfa1',16,u-.01,y*.48,.032,y*.49,.01,.018);
    }
  }
  round(1.40,1.78,-.505,.421);
  rod('#cf9256',[1.4,1.78,-.544],[1.4,1.78,-.51],.33,.33,48);
  const arch = canvas(1.4,1.59,-.509,.48,.394,'#e3ae67');
  for (let i=0;i<5;i++) {
    arch('#5c3022',2,.04+i*.19,.28,.15,.39);
    arch('#794531',3,.04+i*.19,.67,.15,.14,.045,.06);
    arch('#ffe0a2',4,.024+i*.19,.21,.03,.54);
  }
  for (let i=0;i<38;i++) arch(pick(['#799291','#384e5b','#fcdfac']),5+i%8,rand()*.79,rand()*.18,.18,.033);
  box(oak,1.42,.84,-.43,.78,.039,.23);
  for (let i=-9;i<=9;i++) rod(i%2?oak:brass,[1.42,.88,-.39],[1.42+.32*Math.sin(i*.15),.88+.32*Math.cos(i*.15),-.39],.004,.026,4);
  const portrait = canvas(-.29,.002,.175,.633,.812,'fabric:#fff1cf',.171);
  const ink = '#221922', skin = '#ffedcd';
  portrait('#e5c591',1,.04,.032,.92,.936);
  function silhouette(c,k,...rows) {
    rows.slice(1).forEach(([v,l,r],i) => {
      const [y,a,t] = rows[i];
      portrait(c,k,a,y,t-a,v-y,l-a,r-l);
    });
  }
  silhouette(ink,2,[.05,.28,.84],[.16,.26,.68],[.38,.29,.55],[.46,.24,.44],[.64,.25,.51],[.78,.34,.47]);
  silhouette(ink,3,[.73,.32,.41],[.86,.154,.53],[.9,.127,.592],[.93,.208,.54]);
  silhouette(skin,4,[.733,.381,.432],[.77,.346,.498],[.802,.433,.537],[.845,.4,.496],[.882,.437,.475]);
  portrait(ink,5,.427,.829,.064,.012,.017,.024);
  portrait('#ac523e',5,.463,.771,.046,.014,-.006,.025);
  silhouette(skin,6,[.52,.34,.36],[.66,.301,.407],[.71,.19,.32],[.75,.16,.22]);
  silhouette(skin,7,[.219,.32,.408],[.295,.183,.47],[.35,.13,.217],[.469,.131,.166]);
  portrait(ink,8,.698,.081,.11,.14,.15,.058);

  // Frame shop beyond the white pier: suspended empty frames above dark joinery.
  box('wood:#a77c51',3.65,0,-.875,3.1,2.54,.13);
  box(dark,3.65,0,-.475,3.1,.925,.62);
  box(oak,3.65,.925,-.47,3.1,.048,.686);
  for (const x of [2.49,3.29,4.09,4.89]) {
    b.disc(chrome,x,-.29,2.425,.067,.067,.11);
    b.disc('glow:#ffdca1',x,-.29,2.41,.054,.054,.017);
    box(dark,x,1,-.725,.026,1.54,.153);
    if (x>4) continue;
    frame(x,2.107,-.66,.67,.511,.075,brass);
    round(x,1.515,-.65,.289);
  }
  box(dark,4.56,1,-.358,1.22,1.49,.065);
  for (let i=0;i<10;i++) frame(2.28+i*.285,1.073,-.326,.207,.20,.029,i%2?brass:dark);
  for (let i=0;i<6;i++) for (let j=0;j<7;j++) for (const s of [-1,1]) {
    const x=4.11+i*.18, y=1.29+j*.193;
    rod(pick([oak,dark,brass]),[x,y,-.3],[x+s*.085,y-.135,-.3],.026,.026,4);
  }

  // Smoked glass and paired tubular rails wrap the near corner of the void.
  for (const turn of [0,1]) {
    const p = (s,y) => [.51+(turn?0:s),y,2.01+(turn?s:0)];
    for (const [y,r] of [[1.03,.041],[.853,.018]]) rod(chrome,p(0,y),p(turn?2.49:4.89,y),r,r,16);
    for (let i=0;i<(turn?3:6);i++) {
      const t=i*.81, [x,,z]=p(t,0);
      box(chrome,x,0,z,.11,.053,.11);
      box(chrome,x,.053,z,.048,.99,.048);
      b.quad('glass:#625150',p(t+.025,.07),p(t+.79,.07),p(t+.79,.84),p(t+.025,.84));
    }
  }
}
