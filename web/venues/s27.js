// The old Balad slug is کافه-مروارید-tehran-nei-sanaei_coffee-shop.
// https://morvaridhotel.com/services/service.php?slug=rhino-cafe identifies the roof garden.
const tables = [ // x, z, length, quarter turn
  [-3.62,-7.08,1.3], [-1.68,-7.08,1.26], [.29,-7.08,1.32], [2.39,-7.08,1.34,1],
  [-4.03,-4.18,1.36,1], [-1.87,-4.18,1.25], [.99,-4.18,1.36], [4.36,-4.18,1.34,1],
  [-3.95,-1.3,1.28], [-1.65,-1.3,1.25], [.7,-1.3,1.26],
];
export const venue = {
  name: 'Morvarid Cafe', fa: 'کافه مروارید',
  photos: ['https://balad.ir/p/20meAom8hnnNM4/gallery'], // Room behind the dishes: poi_photo-3975114, 3975113, 3975112, 3975111, 3975109, 3975108, 3975107.
  observed: 'Balad retains the Morvarid Cafe slug 6 m from the pin on Mofatteh. Now Rhino, same phone as Morvarid Hotel at Haft-e Tir / Lotfi, whose site confirms Rhino Café on the roof. Glazed gable, screen, hanging vines and basket lights, rhino head on timber post, yellow and mint sunset mural, cream seats on black sled frames.',
  estimated: 'Roof room brought to walking level. Reconstructed from partial views: size, spacing and number of tables, missing parts of the line drawings, near glazing, service side and direct entrance inferred.',
  width: 11.6, depth: 8.4, entry: 2.72, eye: [3.09,-1.33,-.055], aim: [.25,-8.1],
  solids: [[0,-8.25,5.8,.15],[-5.48,-4.2,.32,4.2],[5.72,-4.2,.08,4.2],
    [-1.94,-.07,3.86,.07],[4.66,-.07,1.14,.07],[-.25,-4.2,.11,.11],
    [-4.91,-7.72,.36,.38],[4.92,-7.38,.73,.77],
    ...tables.map(([x,z,l,r]) => r ? [x,z,.88,l/2] : [x,z,l/2,.88])],
};

export function draw(b, sign) {
  const {sin,cos,PI,abs} = Math, iron = 'metal:#272322', bronze = 'metal:#946038', light = 'glow:#ffce76';
  const box = (...a) => b.box(...a), bar = (a,c,r=.021,m=iron) => b.rod(m,a,c,r,r,4);
  const ceiling = z => 3.62-abs(z+4.2)*.23;
  box('tile:#c4aa8d',0,-.12,-4.2,11.6,.12,8.4);
  // Canvas on a peaked black frame. The old projection screen sits up in the glazed triangle.
  for (const z of [-8.4,0]) {
    const h = ceiling(z);
    b.quad('fabric:#f1d8ac',[-5.8,h,z],[5.8,h,z],[5.8,3.62,-4.2],[-5.8,3.62,-4.2]);
    for (let i=0;i<21;i++) {
      const x = (i-10)*.573;
      bar([x,h-.02,z?z+.02:-.02],[x,3.60,-4.2],i%5?.009:.06,i%5?'#bc9c72':iron);
    }
    box(iron,0,2.55,z? -8.32:-.08,11.6,.12,.15);
    box(light,0,2.55,z? -8.225:-.175,11.45,.026,.041);
  }
  box(iron,0,3.5,-4.2,11.58,.12,.11);
  for (const x of [-5.735,5.735]) {
    box('metal:#443934',x,0,-4.2,.12,.47,8.12);
    b.quad('glass:#69858c',[x,.47,-8.3],[x,2.6,-8.3],[x,2.6,-.1],[x,.47,-.1]);
    b.quad('glass:#53646a',[x,2.6,-8.3],[x,3.6,-4.2],[x,2.6,-.1],[x,2.6,-4.2]);
    for (let i=-3;i<=3;i++) box(iron,x,0,-4.2+1.37*i,.105,ceiling(-4.2+1.37*i),.063);
    for (const y of [.45,2.53]) box(iron,x,y,-4.2,.13,.076,8.36);
  }
  box('fabric:#e6d3ac',-5.62,2.49,-4.2,.035,.61,2.66);
  for (const y of [2.49,3.1]) bar([-5.62,y,-5.58],[-5.62,y,-2.82],.04,'metal:#ab9373');
  for (const [x,w] of [[-1.94,7.72],[4.66,2.28]]) {
    b.quad('glass:#769498',[x-w/2,0,-.07],[x+w/2,0,-.07],[x+w/2,2.58,-.07],[x-w/2,2.58,-.07]);
    for (const y of [.03,2.24]) box(iron,x,y,-.07,w,.06,.105);
  }
  for (const x of [-5.74,-4.2,-2.67,-1.14,.39,1.92,3.52,4.67,5.74]) box(iron,x,0,-.07,.064,2.57,.12);
  box(iron,2.72,2.24,-.07,1.6,.32,.115);

  // Mural in three fields with an orange disc, ink foliage and a rhinoceros crossing the stile.
  for (const [x,w,c] of [[-3.7,4.2,'#f1deb2'],[-.025,3.15,'#a9d8c5'],[3.675,4.25,'#cedab6']]) {
    box('plaster:'+c,x,0,-8.34,w,2.58,.12);
    box(iron,x-w/2+.045,0,-8.263,.084,2.59,.131);
  }
  box('wood:#61462e',0,0,-8.18,11.42,.74,.19);
  for (let i=-4;i<=4;i++) box('glow:#ffbc38',i*1.24,.74,-8.17,1.2,.05,.058);
  const sun = i => [-.88+.286*cos(i*PI/18),1.99+.286*sin(i*PI/18),-8.268];
  for(let i=0;i<18;i++) b.quad('#ff901a',sun(i),sun(i+1),sun(-i-1),sun(-i));
  function ink(points, r=.011, color='#46514a', z=-8.249) {
    for (let i=2;i<points.length;i+=2) {
      const x=points[i-2],y=points[i-1],u=points[i],v=points[i+1],a=Math.atan2(v-y,u-x);
      const p=(s,t,w)=>[s+w*sin(a),t-w*cos(a),z];
      b.quad(color,p(x,y,r),p(u,v,r),p(u,v,-r),p(x,y,-r));
    }
  }
  for (const [x,h,a] of [[-3.68,.74,-.39],[-2.63,1.48,-.59],[-2.51,1.64,.12],[-2.32,1.28,.6],[-1.06,.71,-.25],[-.91,.86,.27],[3.21,1.13,-.31],[3.4,1.62,.02],[3.47,1.2,.36]]) {
    const p=(t,d=0)=>[x+t*t*a+d,.73+h*t-d*a];
    for(let i=0;i<8;i++) {
      const t=i/8, d=.047+.098*sin(t*PI);
      ink([...p(t),...p(t+.125)],.008,'#687963',-8.264);
      for (const s of [-d,d]) ink([...p(t),...p(t+.025,s*.79),...p(t+.108,s),...p(t+.06,s*.42),...p(t)],.006,'#657260',-8.261);
    }
  }
  ink([-.4,1.2,-.48,1.32,-.37,1.43,-.42,1.53,-.47,1.69,-.32,1.58,-.18,1.54,-.22,1.68,-.08,1.63,
    .02,1.72,.01,1.85,.14,1.8,.18,1.89,.3,1.82,.53,1.95,.77,1.98,1.32,1.9,1.95,1.86,2.31,1.9,2.51,1.83,
    2.68,1.63,2.73,1.42,2.67,1.17,2.73,.87,2.43,.87,2.4,1.09,2.21,1.23,1.87,1.15,1.39,1.1,1.02,1.16,
    .85,.85,.55,.85,.61,1.22,.34,1.36,.15,1.31,-.04,1.19,-.4,1.2],.011);
  ink([.3,1.82,.45,1.7,.5,1.49,.34,1.36]); ink([.53,1.95,.82,1.73,.93,1.42,1.02,1.16]);
  ink([2.35,1.89,2.15,1.73,2.08,1.49,2.21,1.23,2.16,.87,1.88,.87,1.94,1.23]);
  ink([-.36,1.3,-.25,1.29,-.15,1.33]); ink([.04,1.53,.1,1.54],.017);
  ink([.005,1.56,.075,1.58,.135,1.56]); ink([-.35,1.38,-.3,1.37],.016);
  ink([.54,1.81,.68,1.65,.78,1.43],.007); ink([.78,1.96,1.05,1.72,1.2,1.45],.008);
  ink([2.57,1.75,2.73,1.64,2.79,1.43,2.86,1.33,2.83,1.44],.008);
  ink([1.13,1.14,1.01,.92,1.2,.92,1.35,1.1],.01);
  for (const [x,y] of [[-.27,2.05],[-.08,1.97],[.12,2.14]]) ink([x-.046,y+.04,x,y,x+.052,y+.032],.015);
  sign(-3.87,1.91,-8.24,1.06,.31,'','RHINO!','transparent','#343331');
  // White contour emblem on the high charcoal board.
  box('metal:#262326',4.83,1.04,-8.156,1.59,1.47,.125);
  ink([4.29,1.98,4.24,2.19,4.37,2.05,4.46,2.04,4.46,2.14,4.56,2.09,4.76,2.21,4.82,2.36,4.92,2.3,4.96,2.23,5.21,2.36,5.18,2.2,5.29,2.06,5.32,1.88,5.2,1.8,5.02,1.78,4.9,1.84,4.56,1.8,4.4,1.8,4.29,1.98],.016,'#f8e6bf',-8.08);
  ink([4.74,2.02,4.79,2.04],.02,'#f8e6bf',-8.08);
  for(const [text,y,w,h] of [['RHINO',1.57,1.19,.307],['C A F E',1.32,.82,.16]])
    sign(4.83,y,-8.075,w,h,'',text,'transparent','#ffe8c9');
  box('wood:#4d2a1c',4.92,0,-7.69,1.45,.94,.71);
  box('wood:#7a4222',4.92,.94,-7.67,1.5,.047,.79);
  box(iron,4.92,.836,-7.329,1.45,.099,.02);
  box(light,4.92,.889,-7.312,1.426,.016,.028);
  for(let i=0;i<18;i++) box('wood:#66402c',4.243+i*.079,.08,-7.328,.064,.75,.028);
  box(iron,4.91,0,-7.01,.26,.46,.26);
  box('fabric:#a92220',4.91,.46,-7.01,.4,.11,.4);
  // Tall vent unit at the glazed end.
  box('#eee4d0',-4.91,0,-7.71,.69,2.07,.51);
  box(iron,-4.91,1.68,-7.448,.606,.311,.024);
  for(let i=0;i<6;i++) box('metal:#676260',-4.91,1.7+i*.048,-7.431,.587,.013,.024);
  box('glow:#86bef2',-4.91,1.58,-7.445,.117,.037,.023);

  // Wood-clad ridge support, projector and the small three-dimensional black trophy.
  box('wood:#955a35',-.25,0,-4.2,.193,2.58,.196);
  box(iron,-.25,2.55,-4.2,.136,.98,.14);
  box(iron,-.53,2.48,-4.2,.47,.044,.33);
  box('metal:#59504c',-.54,2.524,-4.2,.35,.135,.286);
  bar([-.717,2.6,-4.12],[-.77,2.6,-4.12],.052,'glass:#6890a2');
  const hide='metal:#282425';
  b.ball(hide,-.09,2.53,-4.2,.156,.186,.121,9);
  b.ball(hide,.06,2.48,-4.2,.151,.093,.092,9);
  for (const s of [-1,1]) {
    b.rod(hide,[-.094,2.65,-4.2+s*.056],[-.127,2.79,-4.2+s*.113],.042,.006,6);
    b.ball('#c9a05f',.004,2.565,-4.2+s*.09,.013,.011,.012,6);
  }
  for (const x of [.03,.135]) b.rod('stone:#b29873',[x,2.53,-4.2],[x+.07,2.65+x,-4.2],.047,.003,8);

  // Suspended vines on rafters; each leaf tapers out of a wandering stem.
  const greens=['#354622','#5a712e','#748447','#2c4c28'];
  function tendril(x,y,z,k) {
    const n=4+Math.floor(7*(.5+.5*cos(k*8.34)));
    for(let i=0;i<n;i++) {
      const u=x+.023*sin(k+i*.63),v=y-i*.058,t=z+.021*cos(k+i*.71);
      const a=k+2.47*i,dx=.073*cos(a),dz=.073*sin(a);
      b.quad('#394120',[u-.009,v,t],[u+.009,v,t],[u+.02,v-.072,t],[u-.018,v-.072,t]);
      b.quad(greens[(i+k)%4],[u,v,t],[u+dx*.5-dz*.51,v-.02,t+dz*.5+dx*.51],
        [u+dx,v-.107,t+dz],[u+dx*.53+dz*.51,v-.034,t+dz*.53-dx*.51]);
    }
  }
  for (let i=0;i<34;i++) {
    const z=-.21-i*.24;
    for (const [x,k] of [[-2.87,31],[0,9],[2.87,67]]) if((i+k)%5) tendril(x,ceiling(z)-.055,z,i+k);
    tendril(-5.45+i*.327,2.56,-8.16,i);
    tendril(-5.38+i*.327,3.51,-4.21,i+4);
  }
  box('metal:#40362d',-5.46,0,-4.09,.49,.59,6.65);
  box(light,-5.2,.486,-4.09,.02,.046,6.64);
  for(let i=0;i<25;i++) {
    const z=-7.15+i*.253,x=-5.42+.073*cos(i),h=.55+.47*(1+sin(i*4.74));
    bar([x,.59,z],[x,h+.55,z],.012,'#4e4b26');
    for(let j=0;j<24;j++) {
      const y=.58+h*(.15+j/28),dx=.26*sin(j*2.39+i),dz=.33*cos(j*2.39+i);
      const p=[x,y,z],q=[x+dx*.73,y+.17,z+dz*.73],tip=[x+dx,y+.11+.19*cos(j*3.4+i),z+dz];
      for (const s of [-1,1]) b.quad(greens[(i+j+(s+1)/2)%4],p,
        [x+dx*.52-s*dz*.23,y+.114,z+dz*.52+s*dx*.23],tip,q);
    }
    if(i%4===0) b.ball(light,-5.24,.81,z,.055,.073,.055,6);
  }
  // Open woven pumpkin shades around a bright suspended globe.
  for (const [x,z,y] of [[-4,-5.73,2.18],[-1.53,-5.73,2.13],[1.54,-5.73,2.21],[4.08,-5.73,2.13],[-3.61,-2.68,2.12],[-.93,-2.68,2.21],[2.36,-3.18,2.18]]) {
    bar([x,y+.24,z],[x,ceiling(z),z],.008);
    b.disc(iron,x,z,y+.314,.075,.075,.039,10);
    b.ball('glow:#ffe29e',x,y+.158,z,.089,.092,.089,8);
    const band=[[.133,0],[.199,.06],[.221,.17],[.196,.257],[.071,.327]];
    for(let i=0;i<14;i++) for(const s of [-1,1]) {
      const p=([r,h],w)=>[x+r*cos(i*PI/7+s*h*1.44+w),y+h,z+r*sin(i*PI/7+s*h*1.44+w)];
      for(let j=1;j<band.length;j++) b.quad(s>0?'wood:#d08b41':'wood:#f1b765',
        p(band[j-1],0),p(band[j-1],.1),p(band[j],.1),p(band[j],0));
    }
    b.lathe(bronze,x,z,y,[[.131,0],[.143,.016]],14);
  }
  // Cream double seats, exposed upper and lower rails, square tube runners.
  for(const [x,z,l,turn] of tables) {
    const put=(m,u,y,v,w,h,d)=>turn ? box(m,x+v,y,z-u,d,h,w) : box(m,x+u,y,z+v,w,h,d);
    put('wood:#623b27',0,.727,0,l,.046,.78);
    put(iron,0,.687,0,l-.034,.04,.749);
    for(const s of [-1,1]) {
      for(const q of [-1,1]) {
        const u=(l/2-.021)*q;
        put(iron,u*.88,0,.304*s,.042,.69,.042);
        put(iron,u,0,s*.608,.025,.025,.505);
        put(iron,u,0,s*.369,.025,.388,.025);
        put(iron,u,0,s*.848,.025,.916,.025);
      }
      for (const y of [.372,.617,.89]) put(iron,0,y,s*.852,l,.026,.025);
      put(iron,0,.368,s*.374,l,.035,.027);
      put('fabric:#dfc7a6',0,.399,s*.589,l-.027,.074,.453);
      put('fabric:#ead3b5',0,.638,s*.802,l-.057,.251,.075);
    }
    const a=turn?x+.16:x-l*.34,c=turn?z+l*.34:z-.116;
    b.disc(bronze,a,c,.773,.065,.065,.024,8);
    b.lathe('glow:#ffd580',a,c,.797,[[.051,0],[.044,.101],[0,.105]],9);
    put(iron,.36,.773,-.185,.18,.104,.105);
    put('#fbf3de',.36,.877,-.185,.128,.021,.015);
  }
  // Berry cheesecakes on a black tray and the neighbouring pair of footed fruit drinks.
  box(iron,.97,.773,-4.07,.46,.016,.205);
  for (const x of [.855,1.085]) {
    b.disc('#ffedc8',x,-4.07,.789,.083,.083,.006,13);
    for (const [y,h,m] of [[.795,.012,'#573120'],[.807,.052,'#ffecce'],[.859,.012,'#9b1129']])
      b.disc(m,x,-4.07,y,.065,.065,h,14);
  }
  box(iron,4.28,.773,-3.99,.336,.014,.194);
  for (const x of [4.21,4.36]) {
    const red=x>4.3;
    box('#ffefd4',x,.787,-3.99,.13,.004,.13);
    b.lathe('glass:#d7eded',x,-3.99,.791,[[.05,0],[.012,.013],[.012,.04],[.046,.058],[.054,.237]],10);
    b.disc(red?'#ad1e35':'#0476cc',x,-3.99,.85,.045,.045,.049,10);
    b.lathe(red?'#fa6d63':'#e6d578',x,-3.99,.899,[[.045,0],[.052,.124],[0,.124]],10);
    bar([x,.994,-3.99],[x-.013,1.098,-3.99],.005);
    bar([x-.013,1.098,-3.99],[x-.069,1.129,-3.99],.005);
    b.rod('#e8b842',[x+.044,1.022,-3.99],[x+.044,1.022,-3.981],.025,.025,9);
  }
}
