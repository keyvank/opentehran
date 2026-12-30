export const section = {
  title: 'Blue-ring electronics window and adjoining displays',
  fa: 'ویترین لوازم دیجیتال با نشان حلقهٔ آبی و ویترین‌های کناری',
  photos: [
    // Balad, Atlas Mall, Tehran: poi_photo-2862826 (sign, displays and plant)
    'https://cdn.balad.ir/crowd-images/all/original/9a654601e8ff4c71b62c87b2e1f0c8b8-image_picker4452061d-1011-4ba5-b6e6-c9986e94010a.jpg',
    // poi_photo-3566433 (reverse oblique, left screen, arch and soffit)
    'https://cdn.balad.ir/crowd-images/all/original/e71d5812a47f48c1b9976fdb992d0873-image_pickera152dbfb-fe5c-46da-8daf-3b083f26f99a.jpg'
  ],
  observed: 'A continuous black header links the windows. The white apple, STORE lettering and blue rings hang over pale wood shelves, small white boxes and a wall of colour. A grey planter stands in front. The next display has hatted mannequins and a dark arch.',
  estimated: 'Scaled from figures across the atrium. Shop depths, glass joints, counter layout, stock, fabrics and details below the rail are approximate. The indistinct parts of the illuminated wordmark are represented by their shapes.',
  camera: [-1.37, 1.65, 4.68], target: [-.65, 1.69, 0]
};

export function draw(b, sign) {
  const box = (...a) => b.box(...a), rod = (...a) => b.rod(...a);
  const ink = 'metal:#222329', steel = 'metal:#afafb1', gold = 'metal:#c29a60', milk = 'plaster:#f6f1e7';
  const oak = 'wood:#d7a671', glass = 'glass:#c3e3ed', led = 'glow:#fff3d4', ice = 'glow:#d7faff';
  const {sin, cos, PI} = Math;
  // Pale square paving, recessed ribbon of light and stainless column collars.
  box('stone:#978f86', -1,-.15,1, 15,.146,10.8);
  for (let i=-8;i<7;i++) for (let j=-4;j<6;j++)
    b.floor((i+j)%3 ? 'stone:#e7e2db' : 'stone:#e2ddd6', i,j+.1,.995,.995,0);
  box(milk,-1,3.8,1,15,.2,10.8);
  box(milk,-1,3.33,-2.05,15,.47,4.4);
  box(milk,-1,3.6,.59,15,.2,1.03);
  box(milk,-1,3.6,4.08,15,.2,4.62);
  box(led,-1,3.785,1.44,15,.015,.44);
  box(ink,-1,3.586,3.31,15,.014,.048);
  for (const x of [-5.2,5.75]) {
    b.disc(steel,x,3.84,0,.382,.382,3.6,28);
    b.disc(milk,x,3.84,.085,.425,.425,3.34,32);
    box('metal:#9d9c97',x,.085,3.416,.008,3.34,.005);
  }
  for (const z of [.66,2.45,4.43]) for (let x=-7.65;x<6.45;x+=1.55) {
    b.disc(steel,x,z,3.583,.088,.088,.017,10);
    b.disc(led,x,z,3.58,.067,.067,.004,10);
  }
  // Black stone portals; leave an open entrance on the left of the sign.
  box('plaster:#b3a297',-1,0,-4.32,15,3.33,.16);
  box(ink,-1,3.18,0,15,.15,.23);
  for (const x of [-8.37,-2.46,2.46,6.37]) {
    box(milk,x,0,-2.19,.18,3.33,4.19);
    box(ink,x,0,0,.25,3.18,.24);
  }
  for (const [l,r] of [[-8.24,-3.69],[-1.12,2.33],[2.59,6.24]]) {
    const m=(l+r)/2;
    b.quad(glass,[l,.04,0],[r,.04,0],[r,3.18,0],[l,3.18,0]);
    box('stone:#aba69f',m,.002,.025,r-l,.004,.26);
    box(steel,m,.006,0,r-l,.04,.068);
    for (const x of [l,m,r]) box('metal:#a1bcc2',x,.04,0,.009,3.14,.017);
  }
  box('plaster:#9b8c85',0,3.17,-2.17,4.71,.16,4.16);
  for (const z of [-.54,-2.96]) {
    box(ink,0,3.115,z,4.38,.055,.05);
    for (let i=-2;i<=2;i++) {
      const x=i*.99;
      rod(ink,[x,3.13,z],[x,2.96,z-.07],.058,.075,10);
      rod(led,[x,2.96,z-.07],[x,2.951,z-.074],.058,.058,10);
    }
  }
  for (const z of [-1.16,-2.17]) for (let i=0;i<6;i++) {
    const p = a => [-1.24+.55*cos(a),3.037,z+.48*sin(a)];
    rod(led,p(i*PI/3),p((i+1)*PI/3),.028);
  }
  // Maple pigeonholes and lit shelves, with small boxed accessories and deeper end bays.
  box('wood:#b88256',0,.08,-4.18,4.51,2.67,.1);
  box(oak,0,.055,-3.994,4.51,.58,.36);
  for (const x of [-2.22,-1.25,1.23,2.22]) box(oak,x,.62,-3.995,.065,2.14,.365);
  const colours = ['#e06c56','#ebad52','#eece8b','#e89cab','#ad7694','#718eb2','#63b6ae','#3c4051'];
  for (let j=0;j<5;j++) {
    const y=.62+j*.52;
    box(oak,0,y,-3.99,4.5,.049,.374);
    if (j) box(led,0,y-.012,-3.83,4.4,.012,.02);
    if (j===4) break;
    for (let i=0;i<15;i++) {
      const x=(i-7)*(Math.abs(i-7)<5 ? .266 : .29), h=.175+.036*((j*4+i*3)%5), c=colours[(i+2*j)%8];
      box((i*j)%11===6 ? '#383138':'#fff6ed',x,y+.05,-3.98,.239,h,.095);
      box(c,x,y+.095,-3.928,.109,h-.087,.011);
      box('#967e72',x,y+.069,-3.928,.068,.008,.01);
    }
  }
  box(oak,2.304,0,-2.22,.13,2.75,3.96);
  for (let i=0;i<11;i++) for (let j=0;j<5;j++) {
    const y=.63+.395*j,z=-.57-i*.325;
    box('#fae9d8',2.2,y,z,.082,.335,.245);
    box(colours[(i*3+j)%8],2.152,y+.027,z,.022,.258,.174);
    box('#463841',2.137,y+.209,z+.049,.011,.058,.048);
  }
  box(ink,-2.305,1.26,-2.05,.113,.88,1.43);
  box('glow:#81cfdc',-2.243,1.31,-2.05,.014,.78,1.33);
  // A worktop to the left, glass-topped display case to the right.
  for (const [x,z,w] of [[-.8,-2.39,1.97],[1.06,-.88,1.82]]) {
    box('stone:#b1a69d',x,.002,z,w+.14,.006,.88);
    box(ink,x,.008,z,w-.14,.118,.59);
    box(oak,x,.112,z,w,.601,.71);
    box('#f3e5d6',x,.713,z,w+.026,.048,.74);
    box(x>0 ? glass : oak,x,.762,z,w,.235,.71);
    box(x>0 ? glass : '#fff3de',x,.998,z,w+.05,.044,.76);
    for (const s of [-1,1]) box(steel,x+s*(w/2-.012),.76,z+.348,.028,.25,.024);
    for (let i=-2;i<=2;i++) {
      const a=x+i*.31;
      box(steel,a,1.042,z,.11,.015,.15);
      box(ink,a,1.057,z,.12,.199,.023);
      box(colours[i+3],a,1.068,z+.014,.105,.174,.008);
      box('#faf4ec',a,1.042,z+.155,.083,.01,.054);
    }
  }
  // The illuminated mark sits clear of the glass on dark returns. Trace the fruit in relief.
  for (const x of [-.65,.42,1.62]) rod(ink,[x,2.59,.05],[x,3.19,.05],.008);
  const outline = [[0,14],[-6,16],[-12,15],[-16,11],[-18,4],[-17,-4],[-14,-11],[-10,-16],[-6,-18],[0,-16],[6,-18],[11,-16],[15,-11],[17,-7],[14,-4],[12,0],[12,4],[14,8],[16,10],[13,13],[9,15],[5,16]];
  const fruit = (x,y,z) => [-.64+x*.021,2.346+y*.022,z];
  for (let i=0;i<outline.length;i++) {
    const a=outline[i], c=outline[(i+1)%outline.length];
    b.quad(ink,fruit(...a,.047),fruit(...c,.047),fruit(...c,.105),fruit(...a,.105));
    if (!(i%2)) b.quad('glow:#ffffff',fruit(0,0,.105),fruit(...a,.105),fruit(...c,.105),fruit(...outline[(i+2)%outline.length],.105));
  }
  b.quad(ice,fruit(0,15,.104),fruit(.8,21,.104),fruit(7,25,.104),fruit(6,19,.104));
  const ring = (a,r,z) => [1.617+r*cos(a),2.37+r*sin(a),z];
  for (let i=0;i<36;i++) {
    const a=i*PI/18, c=a+PI/18;
    let r=.405;
    b.quad(ink,ring(a,r,.04),ring(c,r,.04),ring(c,r,.11),ring(a,r,.11));
    for (const [q,k] of [[.362,'glow:#294ee8'],[.205,ice],[.11,'glow:#1257ed'],[.032,'glow:#7ed9ff'],[.001,'#17337c']]) {
      b.quad(k,ring(a,r,.11),ring(c,r,.11),ring(c,q,.11),ring(a,q,.11));
      r=q;
    }
  }
  // Block strokes of the upper wordmark and the interlocked device preceding STORE.
  for (const [x,y,w,h] of [[0,36,5,21],[5,52,32,5],[5,44,32,5],[18,36,5,8],[18,49,5,3],[32,36,5,8],[32,49,5,3],[23,36,9,5],[38,36,5,21],[43,36,20,5],[58,41,5,5],[48,32,6,4],[0,17,4,15],[4,28,16,4],[8,17,4,11],[19,17,4,15],[4,22,4,3],[12,22,7,3]]) {
    box(ink,-.262+.022*(x+w/2),1.625+.021*y,.073,w*.022+.012,h*.021+.012,.06);
    box(ice,-.262+.022*(x+w/2),1.631+.021*y,.11,w*.022,h*.021,.017);
  }
  sign(.699,2.135,.121,.986,.42,'','STORE','transparent','#efffff');

  // Cream boutique: inset dark arch, mouldings, brass rail and dressed display forms.
  box(milk,-5.43,0,-3.02,5.66,3.33,.12);
  for (let i=0;i<24;i++) {
    const arch = (a,top) => [-6.43+1.02*cos(a),top ? 1.86+sin(a) : .04,-2.95];
    const a=i*PI/24, c=(i+1)*PI/24;
    b.quad('#544c47',arch(a,0),arch(c,0),arch(c,1),arch(a,1));
    rod(gold,arch(a,1),arch(c,1),.018);
  }
  for (const x of [-4.84,-3.04]) box(gold,x,0,-2.28,.032,2.06,.032);
  rod(gold,[-4.84,2.05,-2.28],[-3.04,2.05,-2.28],.022);
  for (let i=0;i<10;i++) {
    const x=-4.68+i*.16;
    rod(steel,[x,1.85,-2.28],[x,2.07,-2.28],.009);
    b.lathe(['fabric:#d6b49b','fabric:#faf4e5','fabric:#69584c'][i%3],x,-2.28,.94,[[.071,0],[.058,.73],[.074,.85],[.026,.96]],8,3.55);
  }
  for (const [x,cloth] of [[-4.19,'fabric:#f3e8ce'],[-6.3,'fabric:#ecd6bb'],[-7.43,'fabric:#39312e']]) {
    b.disc(steel,x,-.74,.01,.255,.24,.036);
    for (const s of [-1,1]) {
      rod('fabric:#c9b297',[x+s*.117,.05,-.74],[x+s*.092,.96,-.74],.096,.089,10);
      rod(cloth,[x+s*.18,1.47,-.74],[x+s*.24,.85,-.68],.083,.054,9);
    }
    b.lathe(cloth,x,-.74,.81,[[.226,0],[.174,.34],[.212,.57],[.206,.66],[.076,.727]],14,.73);
    b.ball('metal:#54433b',x,1.652,-.74,.109,.157,.111,10);
    b.lathe('fabric:#e5c092',x,-.74,1.715,[[.212,0],[.212,.018],[.131,.026],[.105,.109],[.003,.115]],16,.92);
    for (let j=0;j<4;j++) b.ball(gold,x,.99+j*.123,-.881,.014,.014,.01,6);
  }
  // Adjacent warm, tall mottled panels and small pendant cluster.
  box('wood:#50352d',4.42,0,-1.92,3.65,3.33,.18);
  for (const x of [3.07,5.01]) {
    const w=x<4 ? .8 : 1.63;
    box(gold,x,.12,-1.79,w,2.99,.1);
    box('stone:#c8a47f',x,.17,-1.71,w-.09,2.89,.1);
    for (const s of [-1,1]) box(led,x+s*(w/2-.068),.18,-1.651,.019,2.86,.02);
  }
  for (const i of [-1,0,1]) {
    const x=3.831+i*.177,y=2.541+.089*cos(i*2);
    rod(gold,[x,3.34,-.81],[x,y,-.81],.014);
    b.ball(led,x,y,-.81,.062,.086,.062,8);
  }
  // Low footed tub and broad leaves in front of the glazing.
  const x=.94,z=1.03;
  b.disc('stone:#bbb6ac',x,z,.001,.439,.392,.004,22);
  b.disc('#635d56',x,z,.005,.268,.268,.048,18);
  b.lathe('stone:#666868',x,z,.051,[[.224,0],[.295,.06],[.362,.34],[.368,.507],[.342,.527],[.333,.46]],24);
  b.disc('#41352c',x,z,.501,.333,.333,.021,20);
  rod('wood:#655339',[x,.52,z],[x-.04,1.675,z],.024,.009);
  for (let i=0;i<23;i++) {
    const a=i*2.4,y=.625+i*.046,h=.087+.044*sin(i),s=.218+.07*cos(i*3);
    const p=(u,v,w) => [x-.03+s*(u*cos(a)-v*sin(a)),y+h*w,z+s*(u*sin(a)+v*cos(a))];
    rod('wood:#675535',p(0,0,0),p(.61,0,1),.01,.006,5);
    for (const d of [-1,1]) {
      b.quad(d<0?'#344d2e':'#547043',p(.49,0,.88),p(.82,.34*d,1.51),p(1.37,.38*d,1.38),p(1.11,0,1.73));
      b.quad(d<0?'#3b5830':'#65834a',p(1.11,0,1.73),p(1.37,.38*d,1.38),p(1.68,.17*d,1.13),p(1.87,0,.79));
    }
  }
}
