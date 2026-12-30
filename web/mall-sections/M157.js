// Balad, Rosha, Dezashib: poi_photo-856510 (watch aisle), 856512 (aisle finishes).
export const section = {
  title: 'Hamilton and Balmain watch islands', fa: 'ویترین‌های ساعت همیلتون و بالمن روشا',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/338c3c01eaac42139aebf330eaa54ec1-ei_1645813735877.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/25033c0912a14bedbed011d7c8113f29-ei_1645813762409.jpg'
  ],
  observed: 'A dark Hamilton counter with a silver belt faces a three-tier vitrine and blue aircraft lightbox. Balmain’s ivory island steps up to glass cubes at either end. Twin brass lines edge the white tiled walk.',
  estimated: 'Proportions from floor joints and case heights. Watch designs, advertising graphics and floral relief simplified; the watch wall and distant luggage shelves are compressed.',
  camera: [-1.68,1.62,2.94], target: [0,1.28,0]
};

export function draw(b,sign) {
  const box = (...a) => b.box(...a), left = -Math.PI/2, sides = [-1,1];
  const cocoa = '#332d2b', ink = '#19191d', cream = '#f1ebdf', nickel = 'metal:#c8bfb0',
    silver = 'metal:#dce1e2', gold = 'metal:#d9af67', edge = 'metal:#526966', light = 'glow:#fff7e2';

  // Open edge of the department: staggered oak boards, three tiles across the walk.
  box('#9e907e',-.68,-.125,-1.2,8.8,.12,10.4);
  for (let i=0;i<13;i++) for (let j=0;j<3;j++)
    b.floor((i+j)%3 ? 'stone:#ede9e2' : 'stone:#e7e4df',-3.08+j*.8,-6+i*.8,.797,.797,0);
  for (const [a,c] of [[-5.08,-3.48],[-1.08,3.72]]) for (let i=0;i<52;i++) {
    for (let u=a-i%3*.4;u<c-.001;u+=1.2) {
      const l = Math.max(a,u), r = Math.min(c,u+1.2);
      b.floor(['wood:#d7c19f','wood:#dfccae','wood:#d4be9e'][i%3],(l+r)/2,-6.3+i*.2,r-l-.002,.198,0);
    }
  }
  for (const x of [-3.48,-1.08]) for (const s of sides) box(gold,x+s*.012,0,-1.2,.009,.003,10.4);
  box('plaster:#ede7df',-.68,0,-6.35,8.8,3.75,.1);
  box('plaster:#e2dbce',3.65,0,-1.14,.14,3.75,10.28);
  box(ink,-.68,3.74,-1.2,8.8,.05,10.4);
  box(cream,-2.28,3.56,-1.2,2.44,.19,10.4);
  for (let i=0;i<52;i++) for (const [x,w] of [[-4.29,1.58],[1.33,4.78]])
    box('wood:#694d3d',x,3.59,-6.3+i*.2,w,.15,.046);
  for (const x of [-3.1,-1.46,1.7,2.96]) {
    box(ink,x,3.54,-1.2,.155,.05,10.4);
    for (let i=0;i<10;i++) for (const s of sides) b.disc(light,x,-5.95+i*1.04+s*.056,3.516,.042,.042,.025,8);
  }
  for (const z of [-4.3,-1.1,2.1]) for (let j=-6;j<=6;j++) box('#94908b',-2.28+j*.034,3.551,z,.022,.01,.19);
  box(cream,.03,3.48,-2.36,2.18,.24,2.22);
  box(ink,.03,3.46,-2.36,1.98,.026,2.04);
  box(cream,.03,3.44,-2.36,1.8,.025,1.86);

  function base(x,z,w,d,h,key,plinth=nickel) {
    b.floor('#b19a7c',x-.03,z+.02,w+.14,d+.12,.002);
    b.floor('#8e755f',x-.014,z+.01,w+.06,d+.046,.004);
    box(plinth,x,.005,z,w-.027,.094,d-.025);
    box(key,x,.099,z,w,h-.099,d);
  }
  function hood(x,y,z,w,h,d) {
    box('glass:#c5e1dc',x,y,z,w,h,d);
    for (const s of sides) {
      for (const t of sides) box(edge,x+s*w/2,y,z+t*d/2,.006,h,.006);
      box(edge,x,y+h,z+s*d/2,w,.006,.006);
      box(edge,x+s*w/2,y+h,z,.006,.006,d);
    }
  }
  // The straps curl around individual stands. Work in a tilted dial plane, not billboards.
  function watch(x,y,z,i,yaw,tall=false,far=false) {
    const a=yaw+Math.sin(i*3.8)*.26, h=(tall?.107:.063)+(i%3)*.016, metal=i%3? silver:gold;
    const strap=[gold,'#302828',silver,'#17161a'][i%4], n=far?7:12;
    const p=(u,v,w) => [x+u*Math.cos(a)+(w*.894-v*.448)*Math.sin(a),y+h+v*.894+w*.448,
      z-u*Math.sin(a)+(w*.894-v*.448)*Math.cos(a)];
    box(tall?cream:nickel,x,y,z,.063,tall?.055:.012,.061);
    box(silver,x,y+.01,z,.009,h-.01,.009);
    const loop=(j,u) => p(u,.034*Math.cos(j*2*Math.PI/n),.033*Math.sin(j*2*Math.PI/n));
    for (let j=0;j<n;j++) b.quad(strap,loop(j,-.01),loop(j,.01),loop(j+1,.01),loop(j+1,-.01));
    b.rod(metal,p(0,0,.026),p(0,0,.038),.023,.024,n);
    b.rod(metal,p(0,0,.038),p(0,0,.04),.024,.019,n);
    b.rod(i%2?ink:cream,p(0,0,.04),p(0,0,.0403),.019,.0001,n);
    if (far) return;
    const mark=(a,r,t) => { const q=(d,u)=>p(d*Math.cos(a)-u*Math.sin(a),d*Math.sin(a)+u*Math.cos(a),.041);
      b.quad(i%2?cream:ink,q(r,-.001),q(t,-.001),q(t,.001),q(r,.001)); };
    for (let j=0;j<12;j++) mark(j*Math.PI/6,.0155,.018);
    mark(.56,-.002,.014); mark(2.58,0,.01);
  }
  function hamilton(x,y,z,w) {
    box('glow:#ff5721',x-w*.46,y+w*.084,z,w*.134,w*.134,.006);
    sign(x,y,z+.006,w,w*.168,'','HAMILTON','transparent','#fffaf3');
  }

  // Silver-banded free-standing case, shallow trays and an orange insert behind the stock.
  base(0,0,1.38,.64,.875,cocoa);
  box(nickel,0,.695,.018,1.386,.032,.611);
  hamilton(.012,.791,.324,.535);
  hood(0,.875,0,1.366,.286,.627);
  box('#a2968a',0,.875,0,1.342,.021,.598);
  box('#cc6230',0,.896,-.287,.63,.235,.013);
  box(light,0,1.136,.29,1.32,.014,.014);
  for (let j=0;j<2;j++) {
    const z=.134-j*.264, y=.93+j*.048;
    box('#695f59',0,.896,z,1.16,y-.896,.225);
    box('#dbd3c8',0,y,z,1.155,.008,.221);
    for (let i=0;i<6;i++) watch((i-2.5)*.198,y+.008,z,i+3*j,-.34);
  }

  // Watch column: gunmetal kick, drawer pull, three lit niches with rust-red mats.
  box('plaster:#efece4',-.05,0,-2.46,1.68,3.44,1.56);
  box(cream,-.942,.045,-2.46,.126,2.56,1.54);
  box('#29272d',-1.007,.205,-2.46,.008,1.94,1.365);
  base(0,-1.48,1.72,.44,.91,cocoa);
  box(ink,0,.788,-1.255,1.7,.009,.01);
  box(nickel,-.672,.615,-1.235,.108,.014,.048);
  box(cocoa,0,.91,-1.676,1.72,1.77,.052);
  box(cocoa,0,2.165,-1.48,1.72,.515,.44);
  hamilton(-.28,2.395,-1.256,.835);
  hood(-.28,.91,-1.46,1.145,1.254,.386);
  for (let j=0;j<3;j++) {
    const y=.91+j*.418;
    box('#6e6058',-.28,y,-1.46,1.15,.036,.398);
    if (j!==1) for (const x of [-.56,0]) {
      box(nickel,x,y+.062,-1.64,.448,.32,.014);
      box(ink,x,y+.068,-1.626,.436,.308,.018);
      box('#ac5132',x,y+.108,-1.61,.337,.226,.018);
    } else box('#6c4650',-.28,y+.04,-1.63,1.13,.37,.025);
    for (let i=0;i<8;i++) {
      const x=-.77+i*.14, lift=i>1&&i<6?.068:.022;
      box('#514740',x,y+.036,-1.436,.139,lift,.208);
      watch(x,y+.036+lift,-1.422,i+j,.015);
      if (i%2) b.disc(light,x-.07,-1.36,y+.399,.028,.028,.018,9);
    }
  }
  // Narrow lightbox: a foreshortened chequer pylon and a banking aircraft.
  box(cocoa,.574,.91,-1.46,.568,1.256,.421);
  const blues=['#c2dfe2','#a5d6e5','#81c9e6','#6dbce1','#52aed9','#44a3d8','#3d9bce','#3895c9'];
  blues.forEach((c,j)=>box(c,.577,.112+j*.316,-1.237,.51,.316,.012));
  const cone=(i,j)=>[.831-.027*j-(1-i/6)*(.25-.015*j),.112+j*.134,-1.227];
  for (let j=0;j<14;j++) for (let i=0;i<6;i++)
    b.quad((j+(j>6?i:0))%2?'#307f69':'#def3dc',cone(i,j),cone(i+1,j),cone(i+1,j+1),cone(i,j+1));
  const air=(u,v)=>[.58+u*.88-v*.475,2.322+v*.88+u*.475,-1.223];
  for (const s of sides) b.quad('#597d50',air(0,.08),air(s*.19,.052),air(s*.18,-.007),air(0,-.013));
  b.quad('#fff2c6',air(-.027,.158),air(.027,.158),air(.008,-.15),air(-.008,-.15));
  b.quad('#e0dca4',air(-.061,-.12),air(.061,-.12),air(.051,-.144),air(-.051,-.144));

  // The ivory case runs at right angles to Hamilton. Two tall cubes flank the low deck.
  for (const z of [.57,2.09]) {
    base(.94,z,.46,.44,1.22,cream,'#dfd6c6');
    hood(.94,1.22,z,.403,.437,.405);
    for (const s of sides) {
      box(silver,.993,1.22,z+s*.124,.008,.348,.008);
      box(light,.938,1.56,z+s*.124,.12,.011,.016);
      for (const t of sides) watch(.94+t*.078,1.22,z+s*.075,4+s+t*2,left,true);
    }
  }
  sign(.706,1.11,.57,.367,.085,'','BALMAIN','transparent','#40332e',left);
  base(.94,1.33,.56,1.08,.824,cream,'#dfd6c6');
  sign(.656,.698,1.33,.475,.114,'','BALMAIN','transparent','#40332e',left);
  hood(.94,.824,1.33,.515,.23,1.054);
  for (const s of sides) {
    const x=.94+s*.12, h=.039+s*.018;
    box('#fffcf2',x,.824,1.33,.214,h,.962);
    for (let i=0;i<5;i++) watch(x,.824+h,.968+i*.181,i+(s+1)*2,left-.17);
  }

  // Receding watch wall and the luggage shelves at the end of the sight line.
  for (let j=0;j<3;j++) {
    const z=-3.43+2.42*j, key=[ink,'#201e20',cream][j];
    box(key,3.389,0,z,.38,2.565,2.42);
    box(key,3.14,2.134,z,.49,.43,2.414);
    box(key,3.14,0,z,.49,.782,2.414);
    if (j!==2) sign(2.886,2.36,z,.92,.21,'',j?'RADO':'TISSOT','transparent','#fafaff',left);
    for (const s of sides) box(j?key:'#ac2332',3.077,.782,z+s*1.106,.36,1.352,.176);
    for (let r=0;r<3;r++) {
      const y=.782+r*.451;
      box(j?key:'#e6edf8',3.184,y,z,.035,.45,2.036);
      box(nickel,3.03,y,z,.34,.044,2.048);
      box(light,3.02,y+.425,z,.02,.012,1.96);
      for (let k=0;k<5;k++) watch(3.017,y+.044,z+(k-2)*.372,k+r,left,true,true);
    }
  }
  for (const y of [.35,1.04,1.73]) {
    box(nickel,-2.58,y,-6.06,4.25,.04,.45);
    for (let i=0;i<11;i++) {
      const x=-4.46+i*.38, h=.37+(i%3)*.05;
      box('fabric:'+['#242638','#6e2b43','#be3941','#262327','#395580'][i%5],x,y+.04,-6.07,.34,h,.245);
      box(ink,x,y+.04+h,-6.08,.136,.038,.049);
      box('#d7cab9',x+.085,y+h*.68,-5.942,.078,.115,.008);
    }
  }
}
