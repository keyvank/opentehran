const tables = [[-.32,-1.5],[2.18,-1.5],[-3.34,-3.93],[-.35,-4.42],[3.26,-4.2],[-.35,-6.49],[3.26,-6.42]];
export const venue = {
  name: 'Capri Italian restaurant', fa: 'رستوران ایتالیایی کاپری',
  // Balad poi_photo-3823866 street; -3823885, -3823890, -3823877, -3823876 windows;
  // -3823889, -3823879 kitchen. Place settings and furniture: -3823880, -3823888, -3823869, -3823891.
  photos: ['https://balad.ir/p/71O9YvMkGN8hZO/gallery'],
  observed: 'Exact Persian listing on Fajr/Kamyab, Sanaei, Tehran, 22 m from pin; Capri pizza board outside and diagonal Capri above the pass. Banded buff frontage, lattice, black sill with trailing plants. Corner entry between two coolers, curved black soffit, ochre beam ceiling, fan-back chairs, music paintings, lit banded stone and blue check kitchen.',
  estimated: 'Assembled from cropped street and dining-room views. Corner angle, extent of glazing, seating count, scale and kitchen depth inferred. Pavement rise flattened; neighboring steps excluded. Painted panels and lettering reinterpreted in relief.',
  width: 9.2, depth: 10.6, entry: -3.19, eye: [1.21,-2.71,.087], aim: [.04,-7.72],
  solids: [[0,-10.51,4.6,.09],[4.49,-5.3,.11,5.3],[-4.49,-5.3,.11,5.3],
    [1.05,-.27,3.55,.27],[-4.11,-1.84,.33,.41],[-2.08,-.92,.48,.51],
    [-4.18,-5.45,.29,.55],[-3.66,-7.15,.84,.74],[0,-9.03,4.5,1.44],
    ...tables.map(([x,z]) => [x,z,.76,.92])],
};

const dark = 'wood:#231b18', oak = 'wood:#754225', nut = 'wood:#59301e', honey = 'wood:#ab6739',
  black = 'metal:#1b191a', steel = 'metal:#b0aca5', gold = '#e9b856', ivory = '#fff2d6',
  pane = 'glass:#a9c5cb', beam = 'wood:#593929', ochre = 'plaster:#cc914e', light = 'glow:#fff3ce';
const {sin, cos, PI, hypot} = Math, both = [-1,1];
const steps = (n, f) => Array.from({length:n+1}, (_,i) => f(i/n));
const arc = (x,y,w,h,a=0,d=2*PI,n=16) => steps(n, t => [x+w*cos(a+d*t),y+h*sin(a+d*t)]);

// Brushes for the signboard, the rising gold script and the two musical panels.
function relief(b, z, map) {
  const strip = (m, points, width) => {
    let c,d;
    z += .001;
    points.forEach(([x,y,r=width/2], i) => {
      const [u,v] = points[i-1] || points[i], [s,t] = points[i+1] || points[i];
      const k = r / (hypot(t-v,s-u) || 1), dx = k*(t-v), dy = k*(u-s);
      const a = [...map(x+dx,y+dy),z], e = [...map(x-dx,y-dy),z];
      if (i) b.quad(m,c,a,e,d);
      c = a; d = e;
    });
  };
  const oval = (m,x,y,w,h=w) => strip(m,steps(10,t=>[x,y-h*cos(PI*t),w*sin(PI*t)]));
  return {strip,oval};
}

function lettering(b, inside) {
  let lower=false;
  const {strip,oval} = relief(b,inside ? -7.724 : -.008, inside ?
    (x,y)=>[-.065+.52*x-.21*y,2.66+.339*x+.6*y] :
    (x,y)=>lower ? [2.91+.521*(x-3),3.893+.472*y] : [1.32+.54*x,4.128+.555*y]);
  // The tall C curls in on itself; the smaller letters sit in its lower half.
  function word(m,w) {
    const stroke = p => strip(m,p,w);
    const stem = (x,y=0) => {
      stroke([[x,y],[x,.5]]);
      if (!inside) for (const v of [y,.5]) strip(m,[[x-.118,v],[x+.11,v]],.055);
    };
    const a = x => {
      stroke(arc(x,.186,.17,.17,0,2*PI,12));
      stroke([[x-.16,.424],[x-.08,.49],[x+.071,.49],[x+.17,.414],[x+.17,0],[x+.24,0]]);
    };
    const p = x => { stem(x,inside ? -.55 : -.2); stroke(arc(x+.113,.255,.184,.236,-2.25,4.5,11)); };
    const i = x => { stem(x); oval(inside ? '#aa3641' : m,x,.649,w*.76); };
    stroke([[.518,.89],[.591,.945],[.66,.958],[.734,.919],[.778,.842],[.855,.807],[.922,.831],
      ...arc(.54,.57,.485,.553,.635,5.08,24)]);
    a(1.285); p(1.721); stem(2.267);
    stroke([[2.27,.316],[2.35,.464],[2.456,.485],[2.51,.44],[2.51,.354]]); i(2.707);
    if (inside) {
      stroke(arc(1.522,-.529,.2,.17,0,-4.45,12));
      strip(m,[[.74,.1],[.89,.238],[.837,.354],[.736,.35],[.718,.255]],w*.53);
    } else {
      lower=true; p(3.12); i(3.659);
      for (const x of [3.84,4.27]) stroke([[x,.373],[x,.499],[x+.323,.499],[x+.004,.01],[x+.337,.01],[x+.337,.146]]);
      a(4.893);
    }
  }
  if (inside) {
    word('#e6dfc7',.255); word('#513530',.166); word('glow:#ffc462',.092);
    strip(gold,arc(.35,-.18,.74,.29,1.6,4.55,20),.034);
    strip(gold,[[2,-.134,.025],[2.45,-.151,.04],[2.8,-.25,0]]);
  } else {
    strip('#ab3c39',[[-.055,.15,0],[.103,-.113,.113],[.43,-.26,.154],[.985,-.326,.115],[1.56,-.298,.07],[2.15,-.17,0]]);
    strip('#285143',[[1.04,.862,0],[1.64,.95,.084],[2.35,.914,.056],[2.92,.82,0]]);
    word(ivory,.131);
  }
}

function music(b, right) {
  const {strip,oval} = relief(b,-7.726,(x,y)=>[right ? 2.227+x : -4.42+1.106*x,2.205+y]);
  const brass = '#da8f37', wine = '#a22c29', ink = '#251b19';
  if(right) {
    // The amber double scroll above the onyx, with the bow crossing the mauve spiral.
    oval('#574d41',1.064,1,1.04,.992); oval('#752f30',1.182,1.3,.877,.65);
    oval('#734454',1.642,.82,.473,.571);
    strip('#c89672',steps(31,t=>[1.63+.403*t*cos(13*t),.986+.306*t*sin(13*t)]),.051);
    strip('#dfac6b',[[.59,1.66],[.82,1.794],[1.33,1.557],[1.68,1.701],[1.886,1.478]],.174);
    for (const j of both) {
      oval('#ae6033',.967+.188*j,.789,.248,.353);
      oval('#d0843b',.967+.213*j,.328,.277,.263);
      strip(ink,steps(24,t=>[.976+j*(.225+.21*t*cos(9*t)),.337+.209*t*sin(9*t)]),.023);
    }
    strip('#683623',[[.933,.31,.039],[.968,.948,.044],[1.241,1.907,.074]]);
    strip(ink,[[.349,.716],[1.88,1.437]],.023);
    return;
  }
  oval('#7c743e',1.45,.999,1.41,.989); oval(wine,1.24,1.06,1.019,.892);
  oval('#b87363',2.02,1.2,.512,.51); oval('#ddad57',1.93,1.701,.459,.228);
  strip('#c1a477',[[.23,1.69,0],[.925,1.695,.119],[1.55,1.75,.189]]);
  strip('#ac816f',arc(2.142,1.18,.301,.277,-.5,5.44),.08);
  // Flowing bent keyboard, with black keys following the local normal.
  const key = t=>[.145+2.25*t,.35+.116*sin(PI*1.52*t)-.066*t];
  strip('#f8dfaf',steps(25,key),.283);
  for (let i=0;i<21;i++) {
    const t=i/21,[x,y]=key(t), h=.045*cos(PI*1.52*t);
    strip(ink,[[x+h,y-.14],[x-h,y+.14]],.01);
    if (![2,6].includes(i%7)) strip(ink,[[x+h,y-.14],[x,y+.018]],.049);
  }
  // Upright horn, drum and diagonal violin.
  strip('#f1b347',[[1.31,1.331,.267],[1.43,1.096,.074],[1.484,.602,.075],[1.596,.503,.075],[1.722,.623,.059],[1.69,1.43,.038]]);
  oval('#ffda77',1.318,1.315,.266,.125); oval('#9c591f',1.35,1.31,.153,.078);
  for(let i=0;i<5;i++) oval('#efc380',1.687,.744+i*.137,.061);
  for (const [x,y,r] of [[.391,.967,.315],[.764,1.256,.246]]) {
    oval(ink,x,y,r+.027,r+.071); oval(brass,x,y,r,r+.046);
  }
  strip(brass,[[.435,.903,.08],[1.676,1.782,.046],[1.86,1.826,.087]]);
  strip('#653922',[[.344,.834],[1.838,1.864]],.024); oval(ink,.633,1.059,.063);
  strip(brass,[[.543,.304],[1.235,.529]],.186); strip('#f5bf5b',[[.507,.407],[1.213,.633]],.063);
  for(let i=0;i<5;i++) oval('#824823',.625+.126*i,.325+.04*i,.025,.054);
  for(const [x,y] of [[.94,1.57],[2.03,.638],[1.967,1.65]]) {
    strip(ink,[[x,y],[x,y+.141],[x+.167,y+.187],[x+.167,y+.043]],.013);
    oval(ink,x-.025,y,.041,.025); oval(ink,x+.145,y+.043,.041,.025);
  }
}

function dining(b,x,z) {
  const dish = '#27262a', box = (...a)=>b.box(...a);
  box(honey,x,.714,z,1.49,.059,.869); box(nut,x,.621,z,1.387,.093,.779);
  box(black,x,.774,z,.225,.03,.175);
  for (const i of both) {
    b.lathe(steel,x+i*.048,z,.803,[[.036,0],[.036,.143],[.042,.16],[0,.168]],7);
    for (const j of both) {
      b.lathe(oak,x+i*.65,z+j*.344,0,[[.038,0],[.031,.066],[.055,.459],[.041,.51],[.068,.571],[.068,.68]],6);
      const u=x+i*.371, v=z+j*.619;
      box(oak,u,.421,v,.444,.045,.399);
      for (const a of both) for (const c of both)
        b.rod(nut,[u+a*.191,0,v+c*.222],[u+a*.164,.433,v+c*.15],.018,.031,4);
      // Fan slats flare out under the curved walnut crest.
      for (const s of [-1,-.55,-.18,.18,.55,1]) {
        const q=u+s*.152, r=u+s*.208, d=v+j*(.241-.049*s*s);
        b.quad(nut,[q-.016,.452,v+j*.169],[q+.016,.452,v+j*.169],[r+.024,.879,d],[r-.024,.879,d]);
      }
      const rail=(t,h)=>[u+t*(.234+h*.012),.835+.092*h+.018*t*t,v+j*(.241-.049*t*t+.016*h)];
      for (let t=-1;t<1;t+=.25) b.quad(oak,rail(t,0),rail(t+.25,0),rail(t+.25,1),rail(t,1));
      const p=z+j*.251;
      b.lathe(dish,u,p,.774,[[0,0],[.114,.002],[.138,.02]],10);
      box(steel,u+i*.016,.787,p,.021,.005,.176);
      const g=u+.169,k=z+j*.092;
      b.lathe(pane,g,k,.775,[[0,0],[.044,.002],[.008,.009],[.006,.066],[.042,.093],[.05,.14],[.04,.181]],6);
    }
  }
  if(x>1 || z>-2) {
    b.lathe('#ded0b8',x-.193,z,.775,[[.048,0],[.069,.129],[0,.129]],7);
    plants(b,x-.193,.898,z,12,.092);
  }
}

// Two coolers flank the splayed doorway. Pepsi faces across the room, Coke along it.
function cooler(b,sign,cola) {
  const red = 'metal:#b81b26', blue = 'metal:#152845', m = cola ? red : blue;
  const x = cola ? -2.055 : -4.11, z = cola ? -.875 : -1.868;
  const part=(key,u,y,v,w,h,d)=>cola ? b.box(key,x-u,y,z-v,w,h,d) : b.box(key,x+v,y,z-u,d,h,w);
  part(m,0,0,-.055,.664,2.035,.518); part(black,0,.026,.267,.657,.121,.113);
  part(m,0,1.84,.249,.664,.195,.144);
  sign(cola?x:x+.329,1.938,cola?z-.329:z,.59,.169,'',cola?'Coca-Cola':'pepsi','transparent','#fff8ef',cola?PI:PI/2);
  for (const j of both) part(steel,j*.304,.145,.264,.05,1.7,.109);
  for (let row=0;row<6;row++) {
    part(steel,0,.148+row*.278,.269,.552,.019,.093);
    for (let j=-3;j<=3;j++) {
      const u=j*.076,v=.244,h=.182+row*.278;
      const a=cola ? x-u : x+v, c=cola ? z-v : z-u;
      b.disc([red,blue,steel,'#305645','#c36d2b'][((j+3)*3+row)%5],a,c,h,.032,.032,.173,5);
    }
  }
  part(pane,0,.15,.319,.55,1.684,.006);
  if(cola) {
    b.lathe('#4a2925',x+.332,z,.315,[[.134,0],[.161,.114],[.142,.463],[.17,.758],[.069,1],[.064,1.206]],10);
    b.disc(red,x+.332,z,.879,.172,.172,.315,10);
    sign(x+.51,1.038,z,.35,.157,'','Coca-Cola','transparent','#fffaf0',PI/2);
  }
}

function plants(b,x,y,z,n,s) {
  for (let i=0;i<n;i++) {
    const a=2.4*i,r=s*(.38+.58*(i%4)/3), u=x+r*cos(a), v=z+r*sin(a), h=y+r*(.9+cos(i*13.9));
    const w=.41*s*sin(a),d=-.41*s*cos(a);
    b.quad(['#738538','#96a54b','#385829','#556f31','#b1bb54'][i%5],
      [x,y,z],[u-w,h,v-d],[2*u-x,h-.56*r,2*v-z],[u+w,h,v+d]);
  }
}

function frontage(b,sign) {
  const box=(...a)=>b.box(...a), sand='stone:#c8ab88', iron='metal:#716049';
  // Very thin buff courses return above the cut-off corner.
  box('brick:#ad9475',0,3.16,-.28,9.2,1.714,.38);
  for(let i=0;i<38;i++) box(sand,0,3.174+.0448*i,-.083,9.2,.035,.02);
  box(sand,0,4.874,-.276,9.2,.06,.456);
  box('#25252b',2.584,3.708,-.039,3.052,1.152,.061);
  lettering(b,false);
  box(black,1.026,2.69,-.373,7.138,.47,.274);
  box('stone:#bba998',1.012,0,-.286,7.12,.288,.448);
  box(black,1.012,.288,-.359,7.12,.773,.244);
  box(black,-2.066,1.05,-.409,.839,1.21,.039);
  b.quad(pane,[-2.49,1.06,-.431],[4.49,1.06,-.431],[4.49,2.7,-.431],[-2.49,2.7,-.431]);
  for(const x of [-2.49,-1.34,-.19,.96,2.11,3.26,4.41]) box(iron,x,1.05,-.424,.032,1.642,.07);
  for(const x of [.96,4.398]) box(oak,x,0,-.488,.365,2.75,.412);
  box('fabric:#221f21',1.014,2.147,-.501,7.08,.588,.048);
  box(iron,1.012,2.62,-.227,7.095,.079,.17);
  for (let i=0;i<40;i++) for(const j of both) {
    const u=-2.533+.166*i, a=2.921-.225*j, c=2.921+.225*j, v=-.176+.006*j;
    b.quad(iron,[u,a,v],[u+.022,a,v],[u+.522,c,v],[u+.50,c,v]);
  }
  box('#493830',1,3.148,.225,7.12,.115,.833);
  for (let i=0;i<31;i++) {
    const x=-2.44+i*.23;
    b.quad('#503d2e',[x-.115,3.15,.627],[x-.041,3.081,.627],[x+.041,3.081,.627],[x+.115,3.15,.627]);
  }
  for(const x of [-.491,2.501]) {
    box(iron,x,3.002,.486,1.414,.122,.138);
    for(let i=-3;i<=3;i++) box('glow:#ffdc95',x+i*.189,3.015,.569,.158,.09,.054);
  }
  for (let i=0;i<9;i++) {
    const u=-2.081+i*.766;
    box('stone:#b46543',u,1,-.229,.751,.164,.25);
    for(let j=-2;j<=2;j++) {
      plants(b,u+j*.145,1.167,-.221,13,.104);
      if ((j+i)%2===0) for(let k=0;k<3+(i*3+j+4)%5;k++)
        plants(b,u+j*.15+.026*sin(k),1.165-k*.043,-.092,6,.053);
    }
  }
  box('#d3c4ab',4.384,1.375,-.2,.216,.486,.187);
  // Recessed threshold, door standing open against the red cabinet.
  for(const [x,z] of [[-4.427,-1.31],[-2.501,-.405]]) box(dark,x,0,z,.138,3.17,.145);
  const corner=(y,v)=>[[-4.43,y,-1.31+v],[-2.5,y,-.4+v]];
  b.quad(black,...corner(2.2,0),...corner(3.2,0).reverse());
  b.quad('#e4e2db',...corner(2.256,-.167),...corner(2.599,-.167).reverse());
  for(const y of [2.26,2.307]) b.rod('#b9c9c5',...corner(y,-.169),.021,.021,6);
  box('wood:#48251e',-2.496,0,-.932,.057,2.2,1.055);
  box(steel,-2.548,1.06,-1.319,.072,.036,.16);
  b.floor('fabric:#34312b',-3.348,-.901,1.24,.74,.003);
  cooler(b,sign,true); cooler(b,sign,false);
}

function kitchen(b) {
  const box=(...a)=>b.box(...a), silver='metal:#d4d7d2', stone='stone:#514e46';
  // The bright tiled gap to the right of the pass is open all the way to the range.
  box('tile:#e9dfcf',0,0,-10.51,9.2,4.3,.18);
  b.floor('#efede5',0,-9.075,8.9,2.751,.005);
  for(let i=-6;i<=5;i++) for(let j=0;j<5;j++) {
    const x=.529*i+(j%2)*.2645,z=-8-j*.529;
    b.quad('#849fbd',[x-.261,.009,z],[x,.009,z-.261],[x+.261,.009,z],[x,.009,z+.261]);
  }
  box(steel,0,.15,-9.962,5.6,.718,.875);
  box(silver,0,.868,-9.937,5.68,.083,.941);
  for(let i=-3;i<=3;i++) {
    const x=.741*i;
    box(silver,x,.207,-9.503,.704,.509,.058);
    box('#55504f',x,.608,-9.457,.373,.041,.061);
    for (const j of both) box(black,x+j*.135,.75,-9.491,.081,.081,.095);
  }
  box(silver,0,1.843,-9.687,5.7,.288,1.406);
  box('glow:#e3f5ff',0,1.833,-9.026,5.59,.094,.108);
  box(steel,-1.05,.94,-9.623,1.964,.7,1.023);
  box(black,-1.1,1.113,-9.102,1.642,.28,.05);
  box(steel,-.422,2.085,-8.015,5.13,.221,.595);
  box('glow:#c4e7ff',-.368,2.051,-8.067,4.957,.041,.113);
  box(dark,-3.711,0,-7.903,1.49,2.194,.337); box(black,3.291,0,-7.903,2.303,2.194,.337);
  box(black,0,2.194,-7.929,8.96,2.106,.371);
  box(stone,.545,2.193,-7.737,1.916,2.028,.018);
  for(const x of [-1.093,-.429,1.52,2.184]) box(steel,x,2.19,-7.713,.038,2.038,.052);
  lettering(b,true); music(b,false); music(b,true);
  for(const x of [-.9,-.647]) b.rod(oak,[x,2.268,-7.667],[x,2.903,-7.667],.028,.017,6);
  b.ball(steel,-.647,2.869,-7.673,.094,.144,.035,8);
  box(steel,-.9,2.787,-7.669,.152,.079,.023);
  for(let j=0;j<4;j++) box(steel,-.965+j*.044,2.865,-7.669,.02,.143,.019);
  box('#18171a',1.84,2.215,-7.64,.327,.497,.26);
  b.ball('#494649',1.84,2.401,-7.513,.109,.11,.041,8);
  box(light,3.451,.857,-7.699,1.951,1.28,.071);
  const onyx=relief(b,-7.654,(x,y)=>[x,y]);
  for(const j of both) ['#a77735','glow:#ffe197','#74462e','glow:#fff3dc','#c98e30'].forEach((m,i)=>{
    onyx.strip(m,steps(23,t=>[2.508+1.89*t,1.49+j*(.356+.114*sin(6.283*t+.9*j)+.034*sin(14*t)+.041*i)]),.067);
  });
  // Ticket shelf, dark wood counter, sauce dispensers and stacks of flat pizza cartons.
  box(nut,-.895,0,-7.932,4.2,1.01,.703);
  for(const y of [1,1.489]) box(steel,-.895,y,-7.94,4.237,.06,.75);
  for(const x of [-2.939,1.147]) box(steel,x,1.05,-7.593,.043,.461,.043);
  b.quad(pane,[-2.93,1.05,-7.59],[1.15,1.05,-7.59],[1.15,1.497,-7.59],[-2.93,1.497,-7.59]);
  for (const j of both) b.lathe(j===1?'#ac3223':'#d99b26',.673+.098*j,-7.788,1.057,
    [[.053,0],[.054,.185],[.02,.216],[.006,.25]],7);
  for(let i=0;i<3;i++) for(let k=0;k<8-i;k++) box(k%2?'#dcc7a5':'#e7d9bb',-2.706+.471*i+.018*cos(k),1.552+.051*k,-7.889,.462,.049,.46);
  box('tile:#777367',-3.806,0,-7.015,1.206,2.26,1.018);
  for(let i=0;i<12;i++) box(beam,-4.317+i*.092,0,-6.494,.052,2.261,.059);
  box(black,-3.946,2.295,-6.899,.631,.338,.22);
}

function cornice(b) {
  const box=(...a)=>b.box(...a);
  // The downlight shelf sweeps continuously between the two runs of windows.
  box(black,.974,2.71,-.725,7.128,.175,.663);
  box(black,-4.208,2.71,-5.014,.657,.175,5.332);
  box(black,4.234,2.71,-4.43,.606,.175,6.75);
  const point=(t,r,y)=>[-2.59-cos(t)*r,y,-2.35+sin(t)*r];
  for(let i=0;i<16;i++) {
    const a=PI*i/32, c=a+PI/32, p=(r,y)=>point(a,r,y), q=(r,y)=>point(c,r,y);
    for (const y of [2.71,2.885]) b.quad(black,p(1.29,y),p(1.946,y),q(1.946,y),q(1.29,y));
    for (const r of [1.29,1.946]) b.quad(black,p(r,2.71),q(r,2.71),q(r,2.885),p(r,2.885));
  }
  const spot=(x,z)=>{
    b.disc(steel,x,z,2.696,.074,.074,.011,8);
    b.disc(light,x,z,2.688,.051,.051,.006,8);
  };
  for (let i=0;i<7;i++) {
    spot(-2.409+i*1.082,-.761);
    for (const j of both) spot(j*4.172,-2.417-.805*i);
    box(beam,0,4.014,-.91-i*.95,8.874,.29,.238);
  }
  for(const a of [.39,.87,1.259]) { const [x,,z]=point(a,1.582,0); spot(x,z); }
  box(black,0,3.98,-6.607,6.52,.04,.055);
  for(const x of [-2.939,-.223,.376,1.063]) {
    const y=x===-.223?3.366:3.74;
    b.rod(black,[x,4,-6.607],[x,y,-6.692],.017,.02,5);
    b.rod(black,[x,y+.093,-6.647],[x,y-.016,-6.776],.039,.061,7);
    b.disc(light,x,-6.776,y-.029,.046,.045,.009,7);
  }
  for (const z of [-2.98,-3.55,-4.38,-4.79,-5.174,-6.59,-7.07]) {
    b.lathe('#926039',-4.178,z,2.885,[[.089,0],[.132,.21],[0,.21]],7);
    plants(b,-4.178,3.078,z,14,.136);
  }
  box('#e7e2d5',-4.265,3.075,-5.84,.375,.399,1.243);
  box('#4d443d',-4.072,3.116,-5.84,.022,.066,1.178);
}

export function draw(b,sign) {
  const box=(...a)=>b.box(...a);
  box('stone:#56555a',0,-.116,-5.3,9.2,.116,10.6);
  for (let i=-7;i<=7;i++) b.floor('#36353a',i*.617,-3.852,.007,7.683,.002);
  for (let i=1;i<=12;i++) b.floor('#36353a',0,-i*.617,9.125,.007,.002);
  box(ochre,0,4.3,-5.46,9.2,.184,10.156);
  box(ochre,0,2.876,-.532,9.2,1.424,.186);
  box(ochre,4.515,0,-5.4,.17,4.3,10.4);
  box(ochre,-4.515,2.716,-5.4,.17,1.584,10.4);
  box(black,-4.505,0,-5.85,.181,.955,9.11);
  box(black,-4.506,0,-9.006,.174,2.72,3.025);
  b.quad(pane,[-4.496,.94,-1.31],[-4.496,.94,-7.54],[-4.496,2.73,-7.54],[-4.496,2.73,-1.31]);
  box('fabric:#221f21',-4.477,2.113,-4.479,.064,.607,6.251);
  box(nut,-4.33,0,-2.57,.289,2.735,.325);
  for (let i=0;i<5;i++) {
    const z=-3.535-i*.731;
    box(i>1?'fabric:#e1d3b9':'fabric:#b8a78d',-4.369,.612,z,.038,2.096,.676);
    box(steel,-4.348,.612,z,.038,.023,.685);
  }
  box(dark,4.379,0,-4.084,.119,1.357,7.148);
  box('wood:#31221b',-4.18,0,-5.45,.437,2.139,1.024);
  for(let i=0;i<4;i++) {
    for(let j=0;j<10;j++) box([nut,'#a59876',black,oak][(i+j)%4],-3.917,1.055+i*.257,-5.824+j*.082,.118,.181+.052*sin(j),.073);
    box(dark,-3.996,1.262+i*.257,-5.45,.271,.036,.994);
    b.lathe('#ac8764',-4.082,-5.78+i*.199,2.139,[[.045,0],[.062,.193],[.03,.236]],6);
    plants(b,-4.082,2.373,-5.78+i*.199,7,.077);
  }
  frontage(b,sign); cornice(b); kitchen(b);
  for(const [x,z] of tables) dining(b,x,z);
}
