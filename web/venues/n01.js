// Balad poi_photo-2130108. The glass centre joint is x=0; scale from a 2.2 m door.
export const venue = {
  name: 'Marvi Fast Food', fa: 'فست‌فود مروی',
  photos: ['https://balad.ir/p/2uqj7lBEgOHJA5/gallery'],
  observed: 'Balad lists Falafel Marvi on Nofel Loshato between Valiasr and Neda, Tehran, 6 m from the pin. The Neda street plate, فست فود مروی, Snapp Food Marvi and matching shop phone are in the same view. Red food fascia, ribbed soffit, partly lowered shutter, single pendant, split glass entrance, steel cart, cabinet, cooler, chair, yellow bin and rotisserie.',
  estimated: 'Proportions from one oblique street photograph; sliders shown open. Pavement display pulled inside the footprint, threshold levelled. Upper storey cropped. Depth, rear service area, unseen sides of appliances and seating layout inferred. Food graphics and lettering redrawn.',
  width: 5.34, depth: 6.6, entry: 0, eye: [-1.77, 4.75, .113], aim: [-.26, -.53],
  solids: [[0,-6.5,2.67,.1],[-2.5,-3.56,.17,3.04],[2.5,-3.56,.17,3.04],
    [-1.48,-.97,.85,.1],[1.48,-.97,.85,.1],[-1.49,-1.56,.84,.52],
    [-1.91,-3.03,.42,.95],[-.65,-4.33,1.66,.35],[1.67,-1.72,.66,.65],[-2.49,-.387,.093,.092],
    [1.92,-3.32,.41,.83],[1.2,-.48,.31,.4],[2.1,-.47,.5,.47]],
};

const steel='metal:#acaeaa', edge='metal:#e2e2dc', grey='metal:#73777c', dark='#25262a',
  pane='glass:#bdd5de', wood='wood:#754730', yellow='#e2b712', white='#fdf6e8';

// The painted فست فود مروی. Pairs of points along each side of the broad
// pen stroke, in centimetres from the upper left of the awning.
function title(b) {
  function ink(strip) {
    const p=(u,v,z=.104)=>[u/100-2.67,4.4-v/100,z];
    function outline([x,y],[u,v]) {
      const a=u-x, d=v-y, r=.012/Math.hypot(a,d);
      const q=(X,Y,t,s)=>[X+r*(s*a-t*d),Y-r*(s*d+t*a),.101];
      b.quad('#31272a',q(x,y,1,-1),q(u,v,1,1),q(u,v,-1,1),q(x,y,-1,-1));
    }
    let prev;
    for (const [x,y,u,v] of strip) {
      const a=p(x,y), c=p(u,v);
      if (prev) {
        b.quad(white,prev[0],a,c,prev[1]); outline(prev[0],a); outline(prev[1],c);
      } else outline(a,c);
      prev=[a,c];
    }
    outline(...prev);
  }
  const dot=(x,y)=>ink([[x-5,y,x,y+4.4],[x,y-4.4,x+5,y]]);
  const fa=(x,stem)=>{ ink([...stem,[x-12,44,x-12,55],[x-5,43,x-4,54],[x,41,x+2,51],
    [x-8,41,x+6,47],[x-12,39,x+8,40],[x-13,35,x+8,33],[x-11,28,x+7,27],
    [x-8,24,x+4,24],[x-4,23,x,23]]); dot(x-2,17); };
  fa(512,[[406,46,406,56],[433,46,434,56],[447,44,447,55],[453,42,452,53],
    [459,39,455,50],[459,44,457,53],[465,44,465,54],[468,39,470,52],[471,44,475,54],
    [476,44,480,53],[479,39,482,51],[482,44,486,54],[487,44,490,53],[490,39,493,51],[494,44,496,54]]);
  dot(423,32); dot(432,32);
  fa(394,[[346,46,346,56]]);
  function vav(x,y) {
    ink([[x-19,y+40,x-4,y+43],[x-9,y+35,x+3,y+38],[x,y+28,x+8,y+30],
      [x+2,y+25,x+10,y+23],[x-6,y+25,x+10,y+17],[x-12,y+23,x+9,y+11],
      [x-12,y+16,x+7,y+6],[x-9,y+7,x+4,y+2],[x-4,y+1,x,y]]);
  }
  vav(337,33); vav(219,28);
  ink([[304,45,304,56],[317,46,318,56],[324,45,324,54],[322,42,327,49],[316,38,327,42],[310,35,324,35],[306,35,319,30],[310,25,314,26]]);
  ink([[232,48,237,41],[240,55,244,46],[278,55,277,46],[283,54,282,45],[286,51,283,39],
    [290,56,286,35],[295,57,291,33],[300,55,296,35],[302,51,300,40],[303,47,302,44]]);
  ink([[232,48,237,41],[240,55,244,49],[239,59,243,57],[233,64,241,65],[225,68,237,71],[218,72,232,74]]);
  ink([[165,40,162,41],[164,47,159,47],[165,52,158,54],[171,56,160,61],[182,58,167,66],
    [195,58,180,69],[201,57,193,68],[205,55,202,65],[202,53,206,61],[187,52,208,55],
    [183,49,208,50],[182,43,206,46],[185,36,201,44],[190,30,189,42],[196,27,191,38],
    [201,27,196,36],[206,29,203,36],[210,34,209,38]]);
}

// Layered, flat-colour illustrations for the two different menu strips.
function graphics(b,sign) {
  const oval=(k,x,y,z,w,h,n=8)=>{
    const p=(i,t)=>[x+w*Math.cos(i*Math.PI/n),y+t*h*Math.sin(i*Math.PI/n),z];
    for(let i=0;i<n;i++) b.quad(k,p(i,-1),p(i+1,-1),p(i+1,1),p(i,1));
  };
  const bun='#edaf54', salad='#499136', sauce='#d73320', brown='#673020';
  function sandwich(x,y,z,r,wrap=false) {
    const spot=(k,u,v,w,h,l)=>oval(k,x+r*u,y+r*v,z+l*.0015,w*r,h*r,6);
    spot(bun,0,-.58,.85,.33,1); spot('#ffdc8c',0,-.53,.81,.21,2);
    spot(brown,0,-.33,1,.25,3); spot('#f1b727',-.11,-.19,.86,.12,4);
    for(const s of [-1,1]) spot(sauce,s*.43,-.03,.54,.16,5);
    for(let i=-4;i<=4;i++) spot(i%2?salad:'#7cba41',i*.2,.2+.06*Math.sin(i*2),.25,.23,6+i%2);
    if(wrap) {
      for(const s of [-1,1]) {
        spot('#8f401c',s*.45,.45,.37,.31,8); spot('#e18337',s*.42,.51,.28,.19,9);
        b.quad('#fbe5be',[x+s*r,y+.36*r,z+.016],[x+s*.82*r,y-.67*r,z+.016],[x,y-.86*r,z+.016],[x,y-.44*r,z+.016]);
      }
    } else {
      spot(bun,0,.57,.88,.42,8); spot('#ffd680',-.12,.7,.64,.27,9);
      for(let i=0;i<14;i++) spot(white,Math.sin(i*8)*.64,.52+.27*Math.cos(i*5)**2,.056,.028,10);
    }
  }
  b.box('metal:#6c6561',0,3.35,-.42,5.34,1.075,1);
  const reds=['#e15b33','#df5430','#dc4829','#d6442b','#cf3c29','#c83927','#c13427','#b72c25','#af2e27','#a92823'];
  reds.forEach((c,i)=>b.quad(c,[-2.65,3.38+i*.102,.083],[2.65,3.38+i*.102,.083],[2.65,3.482+i*.102,.083],[-2.65,3.482+i*.102,.083]));
  const swoosh=(j,h)=>[j*.221-2.652,3.45+.076*Math.cos(j*.215-.8)+h*(.078+.055*(j/24)**7),.086];
  for(let j=0;j<24;j++) b.quad('#ffe32e',swoosh(j,0),swoosh(j+1,0),swoosh(j+1,1),swoosh(j,1));
  title(b);
  sign(1.675,3.716,.11,1.69,.211,'','Snapp Food Marvi','transparent','#241c22');
  sign(-.24,3.53,.109,2.12,.18,'۶۶۴۱۷۸۱۵ – ۰۹۱۹۳۱۲۶۸۴۲','','transparent','#332226');
  // Chef, pizza, fries, sandwich and roast at the short end of the banner.
  oval(white,-2.39,3.901,.089,.224,.266); oval('#f3be7b',-2.405,4.138,.092,.116,.133);
  for(let i=-1;i<=1;i++) oval(white,-2.405+i*.087,4.285-.035*i*i,.095,.089,.083);
  for(const s of [-1,1]) {
    oval(dark,-2.405+.04*s,4.145,.097,.012,.02); oval(brown,-2.405+.03*s,4.075,.098,.041,.016);
    oval('#b83c21',-2.405+.038*s,4.014,.096,.039,.023);
    oval('#f5ca85',-2.405+.179*s,4.014,.097,.046,.069);
    for(let i=0;i<3;i++) oval(grey,-2.405+.034*s,3.815+.066*i,.098,.006,.008);
  }
  oval(bun,-2.43,3.59,.094,.209,.118); oval('#fce496',-2.43,3.603,.095,.2,.102);
  for(let i=0;i<9;i++) oval(i%3?sauce:salad,-2.43+Math.cos(i*.7)*.15,3.6+Math.sin(i*.7)*.062,.097,.025,.014);
  oval(white,-1.546,3.795,.089,.353,.11); oval('#a45322',-1.536,3.87,.091,.249,.143);
  oval('#e59533',-1.5,3.923,.092,.162,.076); oval(bun,-1.46,3.843,.094,.116,.068);
  for(let i=-5;i<=5;i++) {
    const x=-1.87+i*.042,y=4.26-.004*i*i;
    b.quad(i%2?'#ffcd46':'#ffe988',[-1.89+.02*i,3.93,.094],[x,y,.094],[x+.035,y,.094],[-1.86+.02*i,3.93,.094]);
  }
  b.quad('#dd4428',[-1.936,3.838,.096],[-1.768,3.838,.096],[-1.702,4.039,.096],[-2.018,4.039,.096]);
  sandwich(-1.986,3.694,.097,.224);
  b.box('#17151a',1.076,1.813,-.804,2.194,.296,.026);
  sign(.55,1.96,-.781,.56,.27,'','MARVI','transparent','#ffe169');
  for(const [x,w,wrap] of [[.135,.145,0],[1.039,.176,1],[1.456,.15,0],[1.92,.17,1]])
    sandwich(x,1.957,-.788,w,wrap);
  b.box('#eee9dd',1.355,.02,-.88,1.003,.923,.024);
  oval('#126539',1.38,.805,-.861,.21,.08); oval(sauce,1.672,.746,-.857,.154,.18);
  oval('#9e421e',1.047,.376,-.858,.166,.328); oval('#c85d21',.991,.648,-.857,.095,.205);
  for(let i=0;i<19;i++) oval(i%3?'#df8435':brown,1.025+.117*Math.cos(i*8),.486+.27*Math.sin(i*3),-.854,.018,.028,5);
}

export function draw(b,sign) {
  const box=(...v)=>b.box(...v), rod=(...v)=>b.rod(...v);
  box('concrete:#79736d',0,-.15,-3.3,5.34,.14,6.6);
  box('tile:#afb4b7',0,-.01,-3.78,4.75,.01,5.62);
  box('tile:#48484c',0,-.01,-.485,5.34,.01,.97);
  box('stone:#26282d',0,0,-.943,4.68,.016,.143);
  box('plaster:#ccc8bd',0,0,-6.5,5.34,3.34,.2);
  box('plaster:#d1cec6',0,3.34,-3.61,5.34,.19,5.98);
  box('concrete:#b1aba0',0,3.53,-3.61,5.34,1.19,5.98);
  box('stone:#8e8b81',-.41,4.48,-.52,4.03,.085,.29);
  box('#42464b',-.41,4.565,-.591,3.92,.155,.066);
  for(const s of [-1,1]) {
    box('stone:#c1b6a4',s*2.5,0,-3.46,.34,3.34,5.9);
    box('stone:#535356',s*2.502,0,-.496,.329,1.59,.034);
    box('tile:#e3ddcf',s*2.318,.985,-3.69,.035,2.355,5.41);
    box('tile:#2c2b30',s*2.318,0,-3.69,.035,.985,5.41);
    box(steel,s*2.283,0,-.825,.091,3.34,.25);
    box(pane,s*1.548,.035,-1,1.37,2.155,.012);
    box(edge,s*1.556,.02,-.99,1.384,.024,.094);
    // Both glass leaves slid back, with parallel inside and outside grab bars.
    box(pane,s*1.052,.035,-.925,.84,2.141,.012);
    for(const x of [.636,1.47]) box('#74928e',s*x,.039,-.922,.009,2.13,.019);
    for(const y of [.04,2.111]) box(steel,s*.746,y,-.92,.104,.081,.042);
    for(const y of [.788,1.343]) box(steel,s*.736,y,-.927,.06,.062,.19);
    for(const z of [-1.025,-.826]) rod(edge,[s*.736,.811,z],[s*.736,1.383,z],.017);
    box('#52c9cc',s*.862,1.065,-.91,.176,.029,.005);
    b.quad('#52c9cc',[s*.943,1.036,-.907],[s*.993,1.077,-.907],[s*.993,1.082,-.907],[s*.943,1.124,-.907]);
    // Two small cameras screwed into the soffit.
    rod(edge,[s*2.245,3.34,-.14],[s*2.245,3.268,-.14],.016);
    rod(edge,[s*2.26,3.27,-.15],[s*2.193,3.214,-.068],.037,.033,6);
    b.ball(dark,s*2.19,3.213,-.064,.026,.023,.023,6);
  }
  box('#faeddb',-.826,1.457,-.907,.294,.162,.008);
  sign(-.899,1.542,-.898,.14,.133,'','Snapp! Food','#da2973','#ffffff');
  box(dark,-.752,1.52,-.9,.079,.011,.003);
  const circle=i=>[-.752+.052*Math.cos(i*Math.PI/8),1.542+.052*Math.sin(i*Math.PI/8),-.894];
  for(let i=0;i<16;i++) rod('#bd281d',circle(i),circle(i+1),.005,.005,4);
  rod('#bd281d',circle(6),circle(14),.006);
  box('#c23928',.875,1.149,-.906,.211,.035,.006);
  b.quad('#c23928',[.98,1.125,-.901],[1.056,1.162,-.901],[1.056,1.17,-.901],[.98,1.208,-.901]);
  sign(.88,1.168,-.897,.215,.035,'درب کشویی است','','transparent','#fffdf3');
  // Machine in the transom, shutter with ten rolled lips and old paper scraps.
  box(steel,0,2.177,-.921,4.54,.118,.185); box(edge,0,2.271,-.822,4.51,.012,.015);
  box(pane,0,2.295,-.95,4.48,.393,.012);
  box('metal:#babcae',-.25,2.306,-1.165,1.18,.282,.294);
  for(let i=0;i<14;i++) box(grey,-.775+i*.077,2.363,-1.016,.009,.101,.008);
  for(const x of [-.65,.21]) box(steel,x,2.289,-.989,.023,.38,.037);
  rod(edge,[-.912,2.36,-1.092],[-.924,2.726,-1.103],.031);
  box(grey,0,2.654,-.85,4.54,.69,.067);
  for(let i=0;i<10;i++) {
    const y=2.657+i*.068;
    box(steel,0,y,-.806,4.51,.061,.03);
    rod('metal:#c8c6c1',[-2.252,y+.031,-.801],[2.252,y+.031,-.801],.031,.031,10);
  }
  for(const [x,j,w] of [[-2.16,1,.07],[-1.18,1,.052],[-.83,2,.1],[-.332,0,.14],[-.14,0,.08],[.032,1,.125],[.143,1,.078],[.277,0,.067],[1.75,1,.092],[2.12,3,.066]]) {
    box(j===2?'#dec295':x===.143?'#bc4a40':'#e5deca',x,2.668+j*.068,-.768,w,.036,.006);
    for(let i=0;i<2;i++) box('#71655c',x,2.678+j*.068+.009*i,-.764,w*(.5+.25*i),.003,.004);
  }
  for(let i=-12;i<=12;i++) box(grey,i*.21,3.324,-.373,.017,.03,.818);
  for(const x of [-1.22,.25,1.78]) {
    box(steel,x,3.32,-.365,.174,.031,.31);
    box('#e0dbc8',x,3.316,-.365,.132,.007,.255);
  }
  for(const [x,h] of [[-2.54,.928],[-2.432,1.1]]) {
    b.disc('metal:#833928',x,-.393,0,.045,.045,h,10);
    b.disc('metal:#69362d',x,-.393,h-.061,.052,.052,.052,10);
  }
  rod('metal:#833928',[-2.54,.58,-.393],[-2.432,.646,-.393],.042);
  box('#193958',2.433,2.533,-.486,.154,.119,.022);
  for(const [x,y,a,c] of [[2.392,2.624,2.399,2.563],[2.415,2.591,2.426,2.595],[2.466,2.62,2.446,2.61],
    [2.446,2.61,2.465,2.596],[2.465,2.596,2.445,2.568],[2.445,2.568,2.48,2.568]])
    rod(white,[x,y,-.47],[a,c,-.47],.005);
  box('metal:#ac9373',2.53,2.14,-.457,.162,.282,.143);
  for(let i=0;i<4;i++) box(grey,2.53,2.342+i*.012,-.384,.061,.005,.009);
  // Exposed pendant with a radially finned neck.
  rod(dark,[.26,3.356,-.321],[.26,2.872,-.321],.004);
  b.lathe(dark,.26,-.321,2.75,[[.029,0],[.018,.113],[.007,.122]],10);
  b.lathe(steel,.26,-.321,2.673,[[.108,0],[.095,.035],[.026,.092]],20);
  for(let i=0;i<18;i++) {
    const t=i*Math.PI/9,p=(r,y)=>[.26+r*Math.cos(t),y,-.321+r*Math.sin(t)];
    rod(edge,p(.095,2.708),p(.03,2.764),.005,.003,4);
  }
  b.lathe('glow:#fff3cd',.26,-.321,2.568,[[0,0],[.055,.014],[.092,.047],[.108,.091],[.108,.108]],20);
  graphics(b,sign);
  kitchen(b,sign);
  display(b);
}

function kitchen(b,sign) {
  const box=(...v)=>b.box(...v), rod=(...v)=>b.rod(...v);
  // X-pressed stainless trolley, stacks of plates and blue folded hood.
  box('metal:#aaaba0',-1.566,.082,-1.47,1.301,.967,.738);
  for(const [x,z] of [[-2.168,'metal:#b9baaf'],[-.962,'metal:#93958f']])
    b.quad(z,[x,.11,-1.099],[x,1.024,-1.099],[-1.566,.568,-1.092],[-1.566,.566,-1.092]);
  for(const s of [-1,1]) {
    const x=-1.566+s*.607;
    for(const z of [-1.17,-1.78]) b.ball(dark,x,.054,z,.036,.054,.054,7);
    box(steel,x,1.04,-1.144,.035,.594,.041);
    for(const y of [.104,1.027]) rod(edge,[x,y,-1.097],[-1.566,.566,-1.09],.006);
  }
  box(edge,-1.566,1.043,-1.47,1.32,.021,.744);
  box(pane,-1.566,1.068,-1.141,1.21,.55,.009);
  for(let i=0;i<18;i++) b.disc(i%2?white:'#c5c6bf',-2.023,-1.348,1.067+.023*i,.127,.121,.023,12);
  box('metal:#a7bfcc',-1.566,1.612,-1.49,1.332,.079,.812);
  b.quad('metal:#91a9bb',[-2.232,1.691,-1.084],[-.9,1.691,-1.084],[-.9,1.795,-1.41],[-2.232,1.795,-1.41]);
  box('metal:#93a9b5',-1.566,1.681,-1.653,1.331,.114,.492);
  for(let i=0;i<11;i++) b.disc(grey,-1.651,-1.611,1.795+i*.031,.102,.102,.027,12);
  rod(grey,[-1.651,2.1,-1.611],[-2.206,2.393,-1.66],.1,.113,10);
  box(steel,-2.135,1.823,-1.708,.342,.622,.324);
  for(let j=0;j<7;j++) box(grey,-2.132,2.016+.044*j,-1.544,.264,.017,.008);
  box('metal:#e4e6e2',-.791,.051,-1.762,.259,1.802,.668);
  box(grey,-.79,.019,-1.766,.227,.032,.577);
  box(grey,-.675,.058,-1.434,.013,1.775,.021);
  box(steel,-1.918,.037,-3.04,.76,.893,1.858);
  box('metal:#676260',-.66,.062,-4.331,3.3,.898,.628);
  box('stone:#b9ac92',-.66,.96,-4.331,3.355,.058,.695);
  for(const z of [-2.26,-4.99]) box('glow:#fff3dc',0,3.308,z,.168,.034,1.051);
  // Maroon welcome strip below the gridded menu behind the transom.
  box('#6e211b',-.876,2.172,-3.932,2.761,1.167,.067);
  sign(-.876,2.319,-3.885,2.687,.284,'به ساندویچ فلافل مروی خوش آمدید','','transparent','#ffdf9a');
  for(let i=0;i<6;i++) for(let j=0;j<4;j++) {
    const x=-2.013+i*.453,y=2.489+j*.197;
    box('#e0d0a0',x,y,-3.894,.432,.185,.014);
    box(['#933c20','#9f6b35','#b2532a'][(j+i)%3],x-.133,y+.015,-3.882,.134,.15,.013);
  }
  // Right side: black wainscot, wooden chair backs, narrow table and cooler.
  box(wood,1.717,.745,-1.758,1.026,.041,.588);
  for(const x of [1.32,2.111]) for(const z of [-1.97,-1.561]) box(wood,x,0,z,.051,.747,.051);
  for(const s of [-1,1]) {
    const z=-1.757+s*.422;
    box(wood,1.353,.437,z,.399,.039,.384);
    for(const d of [-1,1]) {
      const x=1.353+d*.168;
      rod(wood,[x,0,z-s*.153],[x,.44,z-s*.153],.02,.024,5);
      rod(wood,[x,0,z+s*.195],[x,.45,z+s*.15],.021,.025,5);
      rod(wood,[x,.45,z+s*.15],[x,.953,z+s*.205],.024,.02,5);
    }
    for(const y of [.8,.895]) box(wood,1.353,y,z+s*(y*.11+.103),.355,.047,.021);
  }
  const blue='#163875';
  box(blue,2.247,.018,-3.313,.098,2.124,1.602);
  for(const y of [0,1.912]) box(blue,1.92,y,-3.313,.746,.223,1.607);
  for(const z of [-4.064,-3.316,-2.564]) box(blue,1.926,.222,z,.733,1.698,.088);
  box('glass:#a7dcef',1.543,.224,-3.313,.015,1.682,1.501);
  for(const z of [-4.064,-3.315,-2.564]) box(edge,1.518,.221,z,.037,1.69,.037);
  for(let j=0;j<4;j++) {
    const y=.237+j*.404;
    box(steel,1.886,y,-3.315,.648,.02,1.526);
    for(let i=0;i<7;i++) {
      const z=-3.915+i*.183, k=i<4?'#4487b3':'#632923';
      b.lathe(k,1.732,z,y+.02,[[.048,0],[.051,.2],[.021,.247],[.02,.275],[0,.275]],7);
      b.disc(i<4?'#add5e3':'#c44c2e',1.732,z,y+.113,.052,.052,.071,7);
    }
  }
  box('glow:#dbfdff',1.632,.227,-3.371,.014,1.662,.017);
  // Printed roundel on the near end panel.
  for(let i=0;i<22;i++) {
    const p=(j,t)=>{
      const a=j*Math.PI/22, x=Math.cos(a), y=Math.sin(a);
      return [1.917+.239*x,1.207+.239*y*(t+x*.743*(1-t*t)),-2.515];
    };
    for(const [a,d,c] of [[-1,-.28,'#185093'],[-.28,.19,white],[.19,1,'#cf3128']])
      b.quad(c,p(i,a),p(i+1,a),p(i+1,d),p(i,d));
  }
}

function display(b) {
  const box=(...v)=>b.box(...v), rod=(...v)=>b.rod(...v);
  // Glass rotisserie at the right jamb, back box, trim, spits and drip pan.
  box(grey,2.028,.013,-.893,.774,1.708,.081);
  box('#48352d',2.03,.319,-.844,.703,1.283,.019);
  box(steel,2.028,1.589,-.645,.794,.137,.58);
  box('glow:#ffdf77',1.923,1.575,-.347,.462,.035,.039);
  box(pane,2.029,.323,-.377,.711,1.257,.012);
  for(const x of [1.661,2.393]) box(steel,x,.014,-.641,.033,1.594,.581);
  box(steel,2.026,.039,-.621,.738,.239,.549);
  box(edge,2.027,.287,-.63,.756,.029,.562);
  box(dark,2.255,1.523,-.335,.163,.101,.063);
  for(let j=0;j<5;j++) box(grey,2.023,.095+.025*j,-.344,.634,.012,.007);
  for(const x of [1.699,2.343]) rod(steel,[x,.304,-.717],[x,1.602,-.717],.015);
  for(const y of [.554,.844,1.143,1.43]) {
    rod(edge,[1.664,y,-.572],[2.393,y,-.572],.011);
    for(const x of [1.699,2.343]) rod(grey,[x,y,-.717],[x,y,-.57],.016);
    if(y===1.143) continue;
    for(const x of y>1?[1.947]:[1.847,2.177]) {
      b.ball('#b66a24',x,y,-.572,.143,.115,.126,10);
      for(const s of [-1,1]) {
        b.ball('#df9739',x+.051*s,y-.033,-.472,.049,.043,.039,6);
        rod('#d4934d',[x+.08*s,y,-.49],[x+.123*s,y+.047,-.499],.034,.012);
      }
    }
  }
  // Yellow tapered wheeled bin with folded black liner and wraparound pedal.
  const corner=(i,t)=>[1.204+[-1,1,1,-1][i]*(.228+.044*t),.025+.785*t,-.504+[1,1,-1,-1][i]*(.241+.05*t)];
  for(let i=0;i<4;i++) b.quad(yellow,corner(i,0),corner((i+1)%4,0),corner((i+1)%4,1),corner(i,1));
  for(const s of [-1,1]) {
    const x=1.204+s*.262;
    rod('#efc61c',[1.204+s*.174,.034,-.258],[1.204+s*.204,.81,-.206],.009);
    b.ball(dark,x,.102,-.733,.05,.101,.101,10);
    rod(grey,[x,.151,-.72],[x,.12,-.162],.011);
  }
  rod(grey,[.94,.12,-.162],[1.468,.12,-.162],.013);
  box('#29262a',1.204,.798,-.503,.591,.085,.633);
  box(yellow,1.204,.883,-.503,.575,.041,.619);
  box('#f3c91a',1.204,.924,-.503,.453,.022,.515);
  box(yellow,1.204,.946,-.503,.317,.014,.403);
  box('#f5cd2c',1.204,.903,-.182,.232,.023,.042);
  // A sliver of the pavement tea table fits in front of the grill.
  b.disc(wood,2.226,-.17,.652,.31,.169,.052,28);
  b.disc(grey,2.226,-.17,0,.053,.053,.652,12);
  box('#e1dbbe',2.181,.704,-.174,.268,.012,.159);
  for(const x of [2.116,2.248]) {
    b.lathe(pane,x,-.171,.716,[[.045,0],[.031,.02],[.025,.046],[.042,.115],[.039,.115]],12);
    if(x<2.2) b.lathe('#8a3c11',x,-.171,.735,[[.029,0],[.024,.026],[.036,.079],[0,.079]],12);
  }
}
