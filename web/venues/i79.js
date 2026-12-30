// https://www.openstreetmap.org/node/6445011685/history — Whale café in v1 & v2,
// Nairobi café in v3 (street survey 192886405), all at 35.7018824, 51.4236612.
export const venue = {
  name: 'Nairobi café', fa: 'کافه نایروبی',
  // Balad poi_photo-2490834 (alley), 2490840 (bar looking out), 2490826 (tree detail).
  photos: ['https://balad.ir/p/P85fp5HW7YzkBy/gallery'],
  observed: 'Historical view of this Shokouh Alley address off Enghelab, Tehran. Balad کافه وال (Whale Café) matches the original name of the exact Nairobi map node, with the ۵ plaque beside ۳. Brick window bases, dark panelled door, louvred fascia, ceiling grid, rope partition, three steps, hanging pots, grey booths opposite the espresso machine and a model ship.',
  estimated: 'The photographs and lettering are from the Whale period. No verified view after the Nairobi name change. Dimensions, rear limit, upper storey and positions behind the bar inferred; door widened and folded open, stair rise compressed for level walking.',
  width: 3.9, depth: 8.6, entry: 0, eye: [.06, -7.52, -.075], aim: [-.04, -.32],
  solids: [[0,-8.51,1.95,.09], [-1.875,-4.21,.075,4.21], [1.875,-4.21,.075,4.21],
    [-1.25,-.28,.55,.13], [1.25,-.28,.55,.13], [.69,-1.01,.092,.66],
    [-1.23,-2.06,.57,1.32], [1.21,-2.06,.59,1.32],
    [-1.22,-4.85,.58,1.18], [1.22,-5.62,.58,1.98]],
};

const iron = 'metal:#292122', trim = 'wood:#39211c', oak = 'wood:#a46539', board = 'wood:#724027';
const brass = 'metal:#c49254', steel = 'metal:#bbc7c7', glass = 'glass:#b3c9c8', lit = 'glow:#ffdfaa';
const rope = 'fabric:#cf9e65', ivory = '#f8ead2', tau = 2*Math.PI;

export function draw(b, sign) {
  const box = (...args) => b.box(...args);
  const line = (m,a,c,r=.008,n=5) => b.rod(m,a,c,r,r,n);
  // A pair of narrow, crossed strips keeps the many looped cords legible edge-on.
  function swag(m,x,y,z,w,d,drop,r) {
    const p = (t,u,v) => [x+w*t+u, y-4*drop*t*(1-t)+v, z+d*t+u];
    for (let i=0; i<8; i++) {
      const a=i/8, c=(i+1)/8;
      b.quad(m,p(a,0,-r),p(c,0,-r),p(c,0,r),p(a,0,r));
      b.quad(m,p(a,-r,0),p(c,-r,0),p(c,r,0),p(a,r,0));
    }
  }
  box(trim,0,-.17,-4.305,3.896,.168,8.59);
  b.floor('wood:#673922',0,-4.411,3.65,8.022,0);
  box('stone:#403130',0,-.025,-.235,3.61,.026,.47);
  box('plaster:#aa866b',0,0,-8.51,3.9,3.1,.18);
  box(trim,0,2.92,-4.35,3.89,.18,8.14);
  for (let i=0; i<6; i++) for (let j=0; j<14; j++)
    b.floor([board,'wood:#865238','wood:#75402a'][(j*i+i+j)%3],(i-2.5)*.6,-.54-.58*j,.584,.568,2.914);
  for (const s of [-1,1]) {
    box('plaster:#d2af8b',s*1.875,0,-4.21,.15,3.098,8.42);
    box(board,s*1.78,0,-4.36,.045,.82,8.1);
    for (let k=0;k<32;k++) box(trim,s*1.755,.035,-.48-.252*k,.012,.74,.012);
    for (const y of [.015,.775]) box(trim,s*1.75,y,-4.36,.065,.067,8.1);
    // Brick spandrel with a stepped black sill and an inset single light.
    box('brick:#ad7960',s*1.24,0,-.29,1.12,.8,.24);
    box('stone:#382622',s*1.24,0,-.152,1.12,.088,.04);
    for (const [y,d] of [[.785,.268],[.82,.194],[.849,.128],[2.25,.148]]) box(iron,s*1.24,y,-.29,1.12,.038,d);
    box(iron,s*.745,0,-.297,.09,2.31,.155);
    box(iron,s*1.755,.805,-.29,.09,1.5,.15);
    box('brick:#bd937b',s*1.817,0,-.155,.054,2.32,.305);
    box('metal:#c7bcac',s*1.773,.021,-.08,.04,2.278,.06);
    b.quad(glass,[s*.79,.885,-.296],[s*1.71,.885,-.296],[s*1.71,2.25,-.296],[s*.79,2.25,-.296]);
  }
  // Open right-hand leaf: raised lower field, gridded upper glass and turned pull.
  box(iron,.686,.015,-1,.067,.795,1.31);
  for (const z of [-.395,-1.605]) box(iron,.686,.81,z,.071,1.46,.1);
  for (const y of [.105,.685,.932,2.048,2.2]) box(iron,.686,y,-1,.079,y===2.2?.07:.025,1.17);
  for (const z of [-.62,-1.38]) box(iron,.686,.81,z,.026,1.4,.023);
  box(trim,.686,.14,-1,.084,.524,1.076);
  b.quad(glass,[.682,.81,-.445],[.682,.81,-1.555],[.682,2.2,-1.555],[.682,2.2,-.445]);
  line(brass,[.62,.89,-1.6],[.62,1.23,-1.6],.017,9);
  for (const y of [.94,1.18]) line(brass,[.61,y,-1.6],[.69,y,-1.6],.024);
  for (const x of [1.18,1.49]) line(iron,[1.34,1.68,-.261],[x,1.46,-.261],.004);
  box(trim,1.335,1.29,-.263,.374,.18,.024);
  sign(1.335,1.38,-.248,.335,.132,'','OPEN','#e4cca4','#392522');

  // Box fascia: smaller word at the right, red returns, four recessed lights.
  box('metal:#c9c0af',0,2.27,-.23,3.89,.2,.4);
  box(iron,0,2.45,-.04,3.889,1.18,.74);
  for (let k=0;k<4;k++) box('metal:#ebe2d3',0,2.288+.039*k,-.028,3.52,.033,.011);
  box('metal:#8d654c',-.284,2.504,.338,3.235,1.07,.03);
  for (const x of [-1.02,.18]) box('metal:#5c4134',x,2.51,.354,.009,1.056,.006);
  for (let i=0;i<11;i++) box('metal:#684535',1.604,2.524+.095*i,.347,.46,.033,.055);
  for (const [x,y,w,h,t] of [[-.315,3.04,1.06,.91,'وال'],[.82,3.075,.804,.534,'کافه']]) {
    sign(x-.015,y-.016,.365,w*1.055,h*1.055,t,'','transparent','#aa2d26');
    sign(x,y,.397,w,h,t,'','transparent','#fff1ce');
  }
  box('glow:#c73535',-1.51,2.74,.387,.43,.603,.063);
  sign(-1.51,3.164,.424,.21,.195,'۵','','transparent',ivory);
  box(ivory,-1.51,3.057,.425,.354,.012,.012);
  box('metal:#c7c3b4',0,2.428,.136,3.84,.028,.38);
  for (const x of [-1.38,-.46,.46,1.38]) b.disc('glow:#fff3d4',x,.117,2.409,.093,.093,.022,12);
  // Round projecting lightbox and the little whale below the address number.
  line(iron,[-1.88,1.93,-.117],[-1.56,1.93,-.117],.047);
  line(iron,[-1.55,1.93,-.152],[-1.55,1.93,-.051],.287,24);
  line('glow:#fff6de',[-1.55,1.93,-.055],[-1.55,1.93,-.042],.267,24);
  for (const [x,y,z,r,m] of [[-1.55,1.92,-.038,.184,'#328d8a'],[-1.51,2.925,.426,.145,ivory]]) {
    const v=(u,h)=>[x+r*u,y+r*h,z];
    b.quad(m,v(-1,.22),v(-.43,.04),v(.65,.04),v(-.84,-.35));
    b.quad(m,v(-.84,-.35),v(.65,.04),v(.19,-.4),v(-.42,-.61));
    b.quad(m,v(.28,-.29),v(.67,.14),v(1,.31),v(.76,-.17));
    line(iron,v(-.66,-.155),[x-.66*r,y-.155*r,z+.004],.065*r);
  }
  line(iron,[1.742,.02,-.046],[1.742,2.29,-.046],.019);
  box('metal:#867467',1.73,1.74,-.064,.128,.213,.089);
  line(steel,[1.73,1.87,-.028],[1.73,1.87,-.007],.044,10);
  swag(iron,1.61,2.27,-.131,.12,0,.51,.008);
  // Barred upper lights, condenser and the start of the alley's strings of bulbs.
  box('plaster:#8f6853',0,3.1,-.577,3.9,1.58,.36);
  for (const x of [-1.18,.44]) {
    box(iron,x,3.61,-.374,1.28,.94,.062);
    box('#e9cfa3',x,3.642,-.336,1.204,.85,.024);
    for (let i=-3;i<=3;i++) box(iron,x+.165*i,3.63,-.299,.019,.88,.034);
    for (const s of [-1,1]) line(iron,[x-s*.56,3.64,-.29],[x+s*.56,4.49,-.29],.012);
  }
  box('metal:#a7a092',-.863,3.631,-.162,.866,.608,.303);
  line(iron,[-.994,3.928,-.03],[-.994,3.928,-.008],.248,18);
  for (let i=-5;i<=5;i++) box('metal:#8a8174',-.994,3.92+.04*i,-.005,.49-.009*i*i,.01,.008);
  line(iron,[-1.794,3.78,1.167],[1.794,3.78,1.167],.008);
  for (let i=0;i<9;i++) {
    const x=(i-4)*.442;
    line(iron,[x,3.626,.275],[x,3.78,1.168],.005,4);
    for (let k=0;k<4;k++) box(lit,x,3.598+.036*k,.314+.239*k,.023,.052,.023);
  }

  // Landing, compressed three-step stair and black posts beneath the knotted rail.
  box('wood:#b6885c',0,0,-1.903,3.5,.126,2.85);
  for (let j=0;j<3;j++) {
    const z=-3.47-.28*j, y=.042*(2-j);
    box(board,0,0,z,1.34,y+.009,.283);
    box(oak,0,y+.009,z,1.31,.018,.266);
    box('wood:#d49857',0,y+.02,z-.136,1.332,.016,.026);
  }
  box(oak,0,2.606,-3.275,3.59,.102,.107);
  for (const s of [-1,1]) {
    for (const x of [.669,1.732]) box(iron,s*x,0,-3.275,.047,2.61,.05);
    box(trim,s*1.2,.079,-3.27,1.105,.157,.157);
    box(oak,s*1.2,1.024,-3.27,1.06,.071,.085);
    box(iron,s*1.2,1.186,-3.27,1.104,.052,.205);
    box(board,s*1.2,1.238,-3.27,1.112,.037,.24);
    for (let i=0;i<5;i++) {
      const x=s*(.721+.194*i);
      line(rope,[x,1.105,-3.293],[x,.877,-3.326],.012);
      swag(rope,x,.906,-3.327,s*.194,0,.176,.012);
      for (const a of [-1,1]) line(rope,[x+(a<0?s*.194:0),.9,-3.328],[x+(a>0?s*.194:0),.234,-3.328],.01);
    }
    line(rope,[s*1.691,1.105,-3.293],[s*1.691,.878,-3.326],.012);
  }
  for (let j=0;j<5;j++) for (let i=0;i<7;i++)
    swag(rope,-1.75+.5*i,2.757,-.536-.534*j,.5,0,.164+.025*((i+j)%3),.015);
  for (let i=-3;i<=3;i++) box(trim,i*.5,2.743,-1.78,.033,.042,2.96);
  for (const s of [-1,1]) swag(rope,s*.67,2.21,-3.258,s*1.03,0,.229,.019);

  // Faded climbing lozenges on the wallpaper behind the ship shelf.
  for (let j=0;j<20;j++) for (let k=0;k<4;k++) for (const s of [-1,1]) {
    const p=(u,v)=>[-1.796,.866+.509*k+v,-.545-.397*j+s*u];
    const m='plaster:#be9977';
    b.quad(m,p(0,0),p(.168,.24),p(.127,.22),p(0,.039));
    b.quad(m,p(.168,.24),p(0,.509),p(0,.47),p(.127,.22));
    b.quad(m,p(0,.176),p(.07,.285),p(.053,.329),p(0,.28));
    b.quad(m,p(0,.294),p(.031,.357),p(0,.42),p(.014,.357));
  }
  // Ship's wheel on horizontal planks opposite a small three-masted model.
  box(trim,1.78,.845,-1.828,.067,2.064,2.82);
  for (let i=0;i<8;i++) box('wood:#cf9254',1.704,1.128+.13*i,-1.83,.078,.125,2.037);
  for (let i=0;i<16;i++) {
    const p=(a,r)=>[1.619,1.62+r*Math.cos(a*tau/16),-1.83+r*Math.sin(a*tau/16)];
    line(trim,p(i,.182),p(i+1,.182),.016);
    if (!(i%2)) {
      line(trim,p(i,0),p(i,.327),.018);
      line(brass,p(i,.216),p(i,.229),.023);
    }
  }
  line(brass,[1.588,1.62,-1.83],[1.68,1.62,-1.83],.047,9);
  box(trim,-1.68,1.39,-3.82,.238,.052,.618);
  for (const z of [-4.02,-3.62]) box(iron,-1.71,1.26,z,.132,.14,.026);
  b.lathe(board,-1.652,-3.82,1.443,[[.045,0],[.081,.105],[0,.105]],9,3.34);
  for (let i=-1;i<=1;i++) {
    const z=-3.82+.14*i, h=1.935-.064*Math.abs(i);
    line(trim,[-1.652,1.54,z],[-1.652,h,z],.007);
    line(rope,[-1.65,h,z],[-1.65,1.54,z+.129],.003,4);
    for (let j=0;j<2;j++) {
      const y=h-.158-.135*j;
      b.quad(ivory,[-1.64,y,z-.067],[-1.63,y,z+.055],[-1.65,y+.128,z+.045],[-1.66,y+.128,z-.047]);
    }
  }
  for (const [z,y] of [[-1.16,1.87],[-1.93,1.46],[-2.65,1.914],[-4.37,2.036]]) {
    box(trim,-1.705,y,z,.19,.037,.248);
    b.lathe(brass,-1.692,z,y+.037,[[.033,0],[.053,.052],[.016,.091],[.014,.125]],7);
  }
  line(iron,[-1.794,2.574,-4.38],[-1.728,2.574,-4.38],.096,12);
  box(oak,-1.778,2.557,-4.955,.053,.05,1.154);
  line(oak,[-1.765,2.55,-4.46],[-1.765,2.27,-4.78],.028);
  box(trim,-1.772,1.23,-.81,.062,.36,.492);
  box('fabric:#626055',-1.736,1.264,-.81,.015,.29,.422);

  // Edison pendants under the coffer grid, with cords drooping over a bar beam.
  box(oak,1.118,2.56,-4.62,.163,.161,2.55);
  for (const z of [-4.01,-5.741]) line(iron,[1.118,2.72,z],[1.118,2.92,z],.011);
  for (let j=0;j<3;j++) swag(iron,.28,2.91,-4.64-j,.85,.2,.51,.006);
  for (const [x,z,y,r] of [[-1.57,-1.56,2.19,.062],[-.775,-2.17,2.274,.053],[.035,-3.27,2.304,.063],
    [-1.682,-3.37,2.093,.052],[-1.269,-3.59,1.944,.074],[-1.542,-5.71,2.112,.057],
    [.796,-2.058,2.091,.066],[1.583,-3.04,2.02,.078],[1.12,-3.737,1.85,.056],
    [1.115,-4.301,2.114,.061],[1.116,-4.902,1.912,.077],[1.116,-5.586,2.23,.054],[.408,-5.973,2.45,.048]]) {
    line(iron,[x,2.916,z],[x,y+.115,z],.005,4);
    b.disc(iron,x,z,y+.09,.029,.029,.088,7);
    b.disc(brass,x,z,y+.08,.031,.031,.022,7);
    b.lathe(lit,x,z,y,[[0,-r],[.77*r,-r*.66],[r,0],[.032,.065],[.024,.09],[0,.09]],8);
  }
  for (const x of [-1.102,.863,1.433]) {
    const y=x<0?1.787:1.824;
    line(rope,[x,2.69,-3.264],[x,2.337,-3.325],.014);
    for (const u of [-.126,0,.126]) line(rope,[x,2.337,-3.325],[x+u,y+.079,-3.31+(u ? .064 : -.139)],.006);
    b.lathe('stone:#ba693e',x,-3.31,y,[[0,0],[.119,0],[.129,.026],[.09,.036],[.129,.182],[.133,.211],[0,.211]],9);
    for (let j=0;j<13;j++) {
      const p=(d,w,h)=>[x+d*Math.cos(2.4*j)+w*Math.sin(2.4*j),y+h,-3.31+d*Math.sin(2.4*j)-w*Math.cos(2.4*j)];
      b.quad(j%2?'#68733e':'#8c934c',p(0,0,.207),p(.113,-.05,.322),p(.205,0,.14+.084*(j%4)),p(.113,.05,.322));
    }
  }
  // Seasonal fir beside the landing; layered tips and the blue and cerise ornaments.
  line(board,[1.021,.12,-2.815],[1.021,2.24,-2.815],.045);
  b.lathe(trim,1.021,-2.815,.126,[[.096,0],[.153,.191],[0,.191]],9);
  for (let j=0;j<12;j++) for (let k=0;k<11;k++) {
    const a=k*tau/11+j*1.82, y=.409+j*.148, r=.37-.025*j;
    const p=(t,d,h)=>[1.021+r*d*Math.cos(a+t),y+h,-2.815+r*d*Math.sin(a+t)];
    b.quad(['#30402b','#1b3325','#435232'][(j+k)%3],p(0,.01,.239),p(-.34,.78,-.01),p(0,1.04,-.071),p(.34,.79,-.025));
    for (const u of [-1,1]) b.quad('#213822',p(0,.37,.11),p(.18*u,.64,.084),p(u*.46,1.075,.012),p(.21*u,.84,-.06));
    if (k===3 || k===8) {
      const size=k===3 ? .015 : .039;
      b.ball(k===3?lit:['metal:#be2259','metal:#28498d',brass][j%3],...p(0,.943,-.053),size,size,size,5);
    }
  }

  // Window tables and curved-back chairs. Dark broad boards with lighter edges.
  for (const s of [-1,1]) {
    const x=s*1.31;
    for (const u of [-1,1]) for (const v of [-1,1]) box(iron,x+u*.318,.126,-1.62+v*.296,.049,.714,.049);
    box(trim,x,.808,-1.62,.807,.048,.768);
    for (let i=-2;i<=2;i++) box(i%2?board:'wood:#8b4d25',x+.16*i,.856,-1.62,.158,.044,.74);
    box(iron,x+.129*s,.901,-1.66,.214,.096,.116);
    box(ivory,x+.129*s,.993,-1.66,.094,.035,.007);
    const cup=x-s*.16;
    b.lathe(ivory,cup,-1.45,.901,[[0,0],[.067,0],[.09,.016],[.087,.019],[.064,.007],[0,.007]],12);
    b.lathe('#d9b795',cup,-1.45,.908,[[.031,0],[.052,.028],[.055,.065],[.05,.065],[.049,.057]],12);
    b.disc('#b07140',cup,-1.45,.964,.049,.049,.004,12);
    for (const u of [-1,1]) b.disc(ivory,cup+.009*u,-1.449,.968,.013,.024,.002,8);
    for (let i=0;i<4;i++) {
      const handle=t=>[cup+.05+.023*Math.sin(t),.947+.018*Math.cos(t),-1.45];
      line('#d9b795',handle(i*tau/8),handle((i+1)*tau/8),.004,4);
    }
    for (const v of [-1,1]) {
      const z=-1.62+v*.568;
      for (const u of [-1,1]) for (const a of [-1,1])
        line(trim,[x+u*.17,.126,z+a*.181],[x+u*.163,v===a ? .995 : .554,z+a*(a===v ? .223 : .16)],.023);
      b.disc(trim,x,z,.521,.221,.214,.038,10);
      b.disc('fabric:#5d4434',x,z,.559,.21,.203,.047,10);
      for (const y of [.86,.98]) box(board,x,y,z+v*.212,.356,.045,.041);
    }
  }
  // Twin grey upholstered seats facing one table. Narrow contrasting piping.
  for (const v of [-1,1]) {
    const z=-4.85+v*.828;
    box(trim,-1.224,.013,z,1.04,.345,.581);
    box('fabric:#706767',-1.224,.348,z,1.102,.145,.568);
    box('fabric:#574f4d',-1.224,.212,z+.244*v,1.103,.866,.147);
    for (const h of [.43,.76]) box('fabric:#827a71',-1.224,h,z+.142*v,1.095,.312,.095);
    for (const h of [.262,.676]) box('fabric:#786f69',-1.224,h,z+.31*v,1.073,.404,.048);
    box('fabric:#b2a08d',-1.224,1.075,z+.243*v,1.107,.018,.152);
    for (const x of [-1.769,-.678]) box('fabric:#a39180',x,.263,z+.24*v,.018,.813,.161);
  }
  box(iron,-1.24,.006,-4.85,.195,.716,.256);
  box(board,-1.24,.72,-4.85,1.056,.058,.69);
  box('#ded4bd',-.895,.78,-4.71,.212,.013,.254);
  line(brass,[-.985,.799,-4.808],[-.808,.799,-4.703],.006);
  box(iron,-1.215,.779,-4.848,.242,.021,.343);
  b.quad(iron,[-1.094,.794,-5.02],[-1.094,.794,-4.676],[-1.021,1.032,-4.676],[-1.021,1.032,-5.02]);

  // Long polished side counter. The machine faces the camera, across the worktop.
  box(trim,1.243,0,-5.62,1.01,.869,3.814);
  box(board,1.219,.867,-5.62,1.146,.074,3.94);
  for (let i=0;i<6;i++) box(oak,.727,.092,-4.06-.63*i,.04,.718,.609);
  box(trim,1.452,.941,-6.644,.615,.192,1.832);
  box(oak,1.452,1.133,-6.644,.655,.052,1.857);
  box(steel,1.182,.941,-5.239,.96,.092,.57);
  box(steel,1.182,1.033,-5.057,.958,.345,.196);
  box(steel,1.182,1.336,-5.234,.958,.132,.554);
  box(iron,1.177,1.36,-5.519,.903,.048,.017);
  for (const y of [1.052,1.308]) box('metal:#e4ebea',1.179,y,-4.956,.917,.028,.028);
  for (let i=0;i<16;i++) box('metal:#535658',.834+i*.045,1.228,-4.952,.027,.039,.022);
  for (const x of [.753,1.611]) box(steel,x,1.454,-5.232,.026,.057,.534);
  for (const z of [-5.475,-4.985]) line(steel,[.754,1.491,z],[1.61,1.491,z],.007);
  for (const x of [.894,1.464]) {
    line(ivory,[x,1.423,-5.522],[x,1.423,-5.534],.033,10);
    line(iron,[x,1.423,-5.537],[x-.012,1.44,-5.537],.003);
  }
  for (let i=0;i<11;i++) box(i%3?'#aab5b5':'#c44c33',1.059+.026*i,1.37,-5.531,.016,.026,.008);
  box('glow:#c4eef4',1.183,1.319,-5.277,.829,.018,.108);
  for (const x of [.728,1.635]) box(iron,x,1.01,-5.215,.052,.443,.493);
  for (let k=0;k<13;k++) box(iron,.818+k*.06,1.033,-5.348,.008,.005,.282);
  for (const x of [.817,1.01,1.296,1.55]) line(iron,[x,1.427,-5.51],[x,1.427,-5.551],.03,8);
  for (const x of [1.031,1.346]) {
    b.disc(iron,x,-5.362,1.249,.086,.086,.09,10);
    b.disc(steel,x,-5.362,1.199,.045,.045,.058,9);
    line(iron,[x,1.235,-5.36],[x+.094,1.203,-5.607],.021,6);
  }
  line(steel,[.848,1.342,-5.415],[.806,1.086,-5.513],.013);
  for (const x of [.804,.914]) {
    b.lathe(ivory,x,-5.259,1.468,[[.045,0],[.045,.187],[.032,.299],[0,.299]],9);
    for (let i=0;i<12;i++) b.disc('#d2bca0',x,-5.259,1.475+i*.015,.05,.05,.005,7);
  }
  box('fabric:#826099',1.263,1.47,-5.262,.462,.045,.365);
  for (let i=0;i<6;i++) line('fabric:#916aaa',[1.075+.072*i,1.511,-5.452],[1.058+.072*i,1.516,-5.093],.017,6);
  box('fabric:#b1c9ca',1.051,.943,-5.946,.166,.043,.252);
  b.lathe(iron,.821,-5.87,.942,[[.074,0],[.086,.16],[.073,.161],[.068,.033],[0,.033]],11);
  b.disc(steel,.868,-6.175,.943,.058,.058,.019,9);
  b.lathe(iron,.868,-6.175,.962,[[.017,0],[.034,.073],[.031,.094],[0,.106]],8);
}
