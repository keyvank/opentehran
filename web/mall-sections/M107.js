// Tirajeh 1, looking across the void towards the play floor. Balad poi_photo IDs below.
export const section = {
  title: 'Wonderland threshold · suspended lightbox', fa: 'تابلوی معلق ورودی سرزمین عجایب',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/f7dc6fc98bcf40919917ecbc95ec7224-image_picker38642c40-642a-43c8-af34-3bc464269eb3.jpg', // 1884097
    'https://cdn.balad.ir/crowd-images/all/original/61b3b4b51fd8413a87c97df8dffd88a0-image_pickera806cbbf-00b1-4ea6-b36d-3cac1576b92d.jpg', // 1884013
    'https://cdn.balad.ir/crowd-images/all/original/ei_1631708947982.jpg', // 411312
    'https://cdn.balad.ir/crowd-images/all/original/ei_1631708948093.jpg', // 411314
    'https://cdn.balad.ir/crowd-images/all/original/ca7439b87972414ea60b88f041bee431-IMG_۲۰۲۲۰۹۰۵_۲۲۳۸۲۵۲۶۷.jpg', // 1153699
    'https://cdn.balad.ir/crowd-images/all/original/c34a5cbaf2854c41b6ea308b848db71f-image_picker89b59393-d9e3-4946-9535-db45282d9aa5.jpg', // 3667509
  ],
  observed: 'Two cables above a flared, starry blue marquee with paired lamp rows, raised pink سرزمین عجایب lettering, a turquoise relief and a small gold Wonderland pendant. Grass-pattern glass screens the play deck behind it.',
  estimated: 'Play deck is the height datum. Scale from guardrail and roof bays; shortened view across the void. Letter bends, relief, lamp sequence, rear face and background displays simplified. The admission point is out of sight.',
  camera: [0.85, 1.66, 7.25], target: [0, 2.08, 0],
};

const steel = 'metal:#abb9c2', ink = 'metal:#252438', gold = 'metal:#ffbd27';
const sides = [-1, 1], mint = 'glow:#10e4b7', jade = 'metal:#006862', pink = 'glow:#ff49c6';

export function draw(b, sign) {
  gallery(b, sign);
  // Sign-maker's coordinates in cm, from centre of the roundel.
  const p = (x,y,z) => [x/100, 2.47+y/100, z/100];
  const ring = (x,y,a,h,t=0,n=16) => Array.from({length:n}, (_,i) => {
    const u = a*Math.cos(i*2*Math.PI/n), v = h*Math.sin(i*2*Math.PI/n);
    return [x+u*Math.cos(t)-v*Math.sin(t), y+u*Math.sin(t)+v*Math.cos(t)];
  });
  function relief(k,x,y,z,pts,back=z-3,edge=jade) {
    const at = (i,h) => p(...pts[i%pts.length],h);
    for (let i=0;i<pts.length;i++) {
      if (back<z) b.quad(edge,at(i,back),at(i+1,back),at(i+1,z),at(i,z));
      if (!(i%2)) b.quad(k,p(x,y,z),at(i,z),at(i+1,z),at(i+2,z));
    }
  }
  const oval = (k,x,y,z,a,h,t=0,back=z-2,edge=jade,n=16) => relief(k,x,y,z,ring(x,y,a,h,t,n),back,edge);
  for (const s of sides) {
    const pt = (x,y,z) => p(x*s,y,z);
    for (const d of sides) {
      const q = (x,y,z) => pt(x,d*y,z);
      const panel = (k,x,y,w,h,z) => b.quad(k,q(99,0,z),q(x,0,z),q(w,h,z),q(99,y,z));
      panel('#172750',376,95,403,125,-14);
      panel('#66ad19',376,95,403,125,14);
      panel('#123581',364,67,383,95,15);
      b.quad(ink,q(376,0,-14),q(403,125,-14),q(403,125,14),q(376,0,14));
      b.quad(ink,q(403,125,-14),q(99,95,-14),q(99,95,14),q(403,125,14));
      // Folded lamp channels and the short mitred returns at the four tips.
      relief(gold,s*260,d*102,22,[[120,78],[399,106],[403,125],[120,97]].map(([x,y])=>[s*x,d*y]),13,ink);
      relief(gold,s*388,d*85,22,[[372,68],[391,69],[399,106],[380,104]].map(([x,y])=>[s*x,d*y]),13,ink);
      for (let i=0;i<27;i++) for (let j=0;j<2;j++) {
        const x = i<24 ? 126+11.7*i : 376+8*j+2.7*(i-24);
        const y = i<24 ? 83+1.16*i+8*j : 75+(i-24)*11;
        const lamp = ['glow:#fff38a','metal:#326233','metal:#962e50','glow:#ffcd4c'][i%4];
        b.rod(lamp,q(x,y,22),q(x,y,26),.032,.024,5);
      }
    }
    const flare = [[371,0],[388,64],[390,37],[414,45],[404,16],[431,0],[404,-16],[414,-45],[390,-37],[388,-64]];
    relief('#ff5322',s*394,0,12,flare.map(([x,y])=>[s*x,y]),-12,'metal:#b12a17');
    for (let i=0;i<23;i++) {
      const x=s*(181+(i*61)%174), y=-s*(5+(i*37)%70), r=1.3+(i%3);
      b.quad('#d7faff',p(x-r,y,16),p(x,y+r*1.3,16),p(x+r,y,16),p(x,y-r*1.3,16));
    }
    for (const [x,y] of [[238,19],[287,63],[337,26]]) {
      const star = (i,r) => pt(x+Math.sin(.628*i)*(i%2?.46:1)*r,-s*(y+Math.cos(.628*i)*(i%2?.46:1)*r),17);
      for(let i=0;i<10;i++) b.quad('#91c3e9',star(i,14),star(i+1,14),star(i+1,10),star(i,10));
    }
    for (const z of [-.08,.08]) b.rod(ink,[s*2.03,4.87,0],[s*2.04,3.47,z],.013);
    b.box(steel,s*2.04,3.46,0,.07,.08,.21);
  }
  // Fold a constant-width channel around each stroke of the Persian tube lettering.
  function neon(path,z=29) {
    const strip = path.map(([x,y],i) => {
      const a=path[Math.max(0,i-1)], c=path[Math.min(path.length-1,i+1)], u=c[0]-a[0], v=c[1]-a[1];
      return [[-6,16],[-6,z-2],[-4,z],[4,z],[6,z-2],[6,16]].map(([r,h])=>p(x-v*r/Math.hypot(u,v),y+u*r/Math.hypot(u,v),h));
    });
    for (let i=1;i<strip.length;i++) for(let j=0;j<5;j++) {
      const k = [1,3].includes(j) ? 'glow:#fa097a' : j===2 ? pink : 'metal:#8d164c';
      b.quad(k,strip[i-1][j],strip[i][j],strip[i][j+1],strip[i-1][j+1]);
    }
    for(const [x,y] of [path[0],path.at(-1)]) oval(pink,x,y,z+.25,5.9,5.9,0,16,'#971658',10);
  }
  // سرزمین
  neon([[357,67],[364,49],[364,43],[361,39],[355,39],[348,43],[343,55],[340,66]]);
  neon([[348,43],[342,39],[336,39],[329,44],[325,57],[324,69]],29.4);
  neon([[329,44],[320,38],[311,38],[305,42],[302,52],[299,41],[291,28],[284,22]],29.8);
  neon([[287,65],[286,54],[283,44],[277,34],[265,24]]);
  neon([[235,71],[240,51],[246,43],[254,39],[259,42],[260,50],[257,62],[251,70],[243,71],[239,63],[240,49],[235,42],[228,40],[220,46],[216,57],[213,71]]);
  neon([[220,46],[214,41],[206,40],[198,43],[193,50],[190,68]],29.4);
  neon([[193,50],[188,39],[181,33],[170,30],[157,30],[147,34],[141,42],[139,51],[141,61],[146,68],[155,73]],29.8);
  // عجایب
  neon([[-181,-19],[-190,-18],[-201,-22],[-210,-29],[-213,-36],[-210,-42],[-204,-45],[-192,-43],[-175,-36]]);
  neon([[-175,-36],[-192,-47],[-211,-56],[-221,-57],[-229,-54],[-234,-45],[-241,-38],[-252,-33],[-264,-23]],29.5);
  neon([[-231,-40],[-243,-43],[-256,-51],[-265,-54],[-274,-53],[-279,-45],[-283,-26],[-283,-3]],30);
  neon([[-301,-24],[-297,-38],[-297,-49],[-302,-56],[-311,-57],[-317,-53],[-320,-46],[-328,-52],[-340,-56],[-352,-56],[-364,-51],[-369,-43],[-369,-34],[-366,-27]]);
  for(const [x,y] of [[288,83],[214,23],[224,23],[165,53],[-242,-71],[-304,-74],[-314,-74],[-351,-80]])
    oval(pink,x,y,29,7,7,0,16,'#8d164c',12);

  // Laminated roundel, coloured acrylic insets and the ringed planet on the shirt.
  b.rod('metal:#0b3149',p(0,0,-19),p(0,0,24),1.49,1.49,48);
  oval('#0a2453',0,0,25,145,145,0,24,'#1b5882',48);
  oval(mint,12,-99,32,89,29,0,25);
  const shirt = [[-84,-19],[-61,2],[-16,8],[30,22],[68,23],[101,-7],[78,-36],[94,-62],[99,-87],[56,-93],[12,-105],[-37,-89],[-65,-90],[-57,-50]];
  relief('glow:#ffd955',9,-42,35,shirt,25,'metal:#935b28');
  oval('#eb9135',14,-39,36,26,26); oval('glow:#4cbaff',14,-39,37,52,10,.5);
  for(const s of sides) {
    const x=s<0?-100:166, y=s<0?-67:-28;
    oval(mint,s*101+17,-53+s*12,36,44,23,s*.28,25);
    oval(mint,x,y,39,33,31,0,30);
    for(const [u,v,t] of [[-12,31,.15],[16,27,.64],[32,5,1.19],[33,-19,1.87]])
      oval(mint,x+u*s,y+v,38,12,26,-t*s,28);
  }
  oval(mint,-20,66,39,88,56,.25,25,jade,32);
  for(const s of sides) {
    oval(mint,s*101-22,56+25*s,38,17,25,.22*s,25);
    b.rod(mint,p(-25+45*s,109+12*s,32),p(-25+57*s,134+12*s,35),.085,.012,9);
    const x=-25+33*s, y=79+9*s;
    oval(jade,x,y,40,15,16,.22); oval('#f5fffb',x,y,41,12,12,.22);
    oval('#162042',x+3,y-3,42,6,8); oval('#ffffff',x+4,y,43,2,2);
    oval('glow:#ffca76',x+13*s,y-15,44,21,7,.25);
  }
  oval('#27385b',-10,32,41,20,10,.39); oval('#ff80ab',-8,28,42,12,5,.39);
  oval('glow:#ff9953',-23,65,46,29,19,.23,39,'#b45347',24);
  oval('#fff1bc',-34,70,47,5,5);
  for(const s of sides) b.rod(gold,p(58*s,-127,19),p(58*s,-166,19),.016);
  for(const d of sides) {
    const yaw = d<0 ? Math.PI : 0;
    sign(0,.88,d*.21,1.7,.35,'','Wonderland','transparent','#ffba24',yaw);
    if(d<0) for(const [x,y,word] of [[-2.5,2.95,'سرزمین'],[2.62,2.08,'عجایب']])
      sign(x,y,-.21,2.32,.93,word,'','transparent','#ff41b9',yaw);
  }
}

function gallery(b,sign) {
  const cream='plaster:#f6e8d1', amber='stone:#d39341', recess='#292235';
  b.box(recess,0,-4,-12,28,8.85,.3);
  b.box(cream,0,-.8,-8.25,28,.76,7.5);
  b.box('stone:#868183',0,-.04,-8.25,28,.04,7.5);
  b.box('plaster:#c9b8a0',0,-1,-8.52,28,.2,6.96);
  b.box('#544748',0,4.86,-9,28,.2,6);
  for(const y of [.05,1,1.10]) b.rod(steel,[-14,y,-4.58],[14,y,-4.58],.031);
  for(let i=-7;i<7;i++) {
    const x=i*2;
    b.box(steel,x,.04,-4.58,.052,1.05,.05);
    b.box('glass:#699c9c',x+1,.05,-4.58,1.96,.94,.02);
    for(let j=0;j<10;j++) {
      const u=x+.12+j*.2, a=.07*Math.sin(5*j), k=j%2?'#2d8d45':'#6cb533';
      const v=(t,w)=>[u+a*Math.sin(t*7)+w*(1-t),.06+t*.91,-4.56];
      for(let n=0;n<3;n++) b.quad(k,v(n/3,0),v(n/3,.09),v((n+1)/3,.09),v((n+1)/3,0));
    }
    b.disc('glow:#fff1c8',x+1,-5.7,-1.03,.095,.095,.03,8);
    b.box('glow:#fff4d8',x+1,4.82,-8,.14,.04,.14);
    b.box('metal:#4a454b',x,-4,-10,.07,3,.12);
    if(Math.abs(x+1)>4) b.box('#d39356',x+1,-4,-10.4,1.93,2.9,.12);
  }
  for (const s of sides) {
    for(const x of [6,12]) {
      b.box(amber,x*s,-4,-5.96,.72,8,.72);
      b.box(cream,x*s,4,-5.96,.62,.86,.62);
      b.box(amber,x*s,3.95,-5.96,.91,.14,.91);
    }
    b.quad(steel,[-4,-2.62+s*1.45,-8],[-4,-2.25+s*1.45,-8],[4,-2.25-s*1.45,-8],[4,-2.62-s*1.45,-8]);
    b.box(recess,s*13.9,-4,-8,.25,9,8);
  }
  for(let i=0;i<5;i++) {
    const x=-11+i*1.55;
    b.box('#594779',x,0,-8,1.5,4,.8);
    b.box('#90b6c8',x,2.73,-7.54,1.55,.18,.16);
    b.box('#64af48',x-.72,0,-7.51,.1,2.73,.14);
    b.ball(i%2?'#ebd7a4':'#c77d52',x,2.21,-7.34,.27,.25,.23,8);
  }
  b.box('#297998',6.9,0,-7.2,2,3.88,.8);
  sign(6.9,2.96,-6.77,1.92,.98,'','6D','transparent','#f3495d');
  // Recessed roof wells with dark pairs of linear ventilation grilles.
  for(const x of [-9,-3,3,9]) {
    b.box(cream,x,4.86,-1,.88,1.85,10);
    for(const s of sides) for(let j=0;j<4;j++) b.box(ink,x+s*(.22+.045*j),4.846,-1,.027,.014,10);
  }
  for(const z of [-6,0]) {
    b.box(cream,0,4.86,z,28,1.85,.92);
    for(const s of sides) for(let j=0;j<4;j++) b.box(ink,0,4.83,z+s*(.22+.045*j),28,.025,.027);
    for(const x of [-9,-3,3,9]) b.box(cream,x,4.8,z,1.07,.07,1.07);
  }
  b.box('#857970',0,6.71,-1,28,.1,10);
  for(const x of [-6,0,6]) for(let i=-7;i<=7;i++) for(let j=0;j<3;j++)
    b.rod('glow:#dcf6ff',[x+i*.32,6.68,-5.25+j*.38],[x+i*.32,6.72,-5.25+j*.38],.117,.117,8);
}
