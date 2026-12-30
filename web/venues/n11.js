// Lolagar Alley. Balad review_photo-186968 (closed), 186953 (open at night),
// 186967/962/960 (new interior); 186965/963/961/959/956/955/952/951/950/948 (earlier fit-out).
export const venue = {
  name: 'Davood Pizza', fa: 'پیتزا داوود',
  photos: ['https://balad.ir/p/1lS5gbeV8Gdgqi/gallery'],
  observed: 'پیتزا داوود on Hafez / Lolagar, Tehran, 14 m from pin. PIZZA DAVOOD and separate 1340 on a four-spot box, narrow brick piers and two rings of coloured glass around the open arch. The night view ties the fanlight to the two caged chandeliers, portrait between spear bearers, brick display shelves, abaci and hanging beads.',
  estimated: 'Scaled from the shutter, brick courses and door. Lower sidelights cropped; room length, kitchen and heights inferred. Earlier photos inform the glass counter, stocks, floor and stools below the new displays; the older off-centre grille and checkerboard front are not shown.',
  width: 3.2, depth: 5.8, entry: 0, eye: [.24,3.83,.069], aim: [0,-.35],
  solids: [[0,-5.71,1.6,.09],[0,-5.25,1.42,.37], [.43,-3.49,.92,.34],
    [-1.19,-1.92,.23,1.62], [1.24,-1.98,.18,1.64], [.85,-1.32,.19,.68],
    ...[-1,1].flatMap(s => [[1.51*s,-2.9,.09,2.9],[1.11*s,-.14,.49,.14]])],
};

export function draw(b, sign) {
  const box = b.box.bind(b), quad = b.quad.bind(b), rod = b.rod.bind(b), {sin,cos,PI} = Math;
  const wood = 'wood:#513328', edge = 'wood:#886048', black = 'metal:#201c1a', steel = 'metal:#b4b1a7';
  const gold = 'metal:#bf8844', lamp = 'glow:#fff3ce', buff = 'brick:#cdaa87', sides = [-1,1];
  const lit = (x,y,z,r) => b.lathe(lamp,x,z,y,[[0,0],[r,0],[r,.009]],12);
  box('tile:#e5cfad',0,-.12,-2.9,3.2,.12,5.8);
  box('stone:#b9b1a4',0,-.044,-.102,2.32,.047,.199);
  box(buff,0,0,-5.71,3.2,3.82,.18);
  box('concrete:#5a524c',0,3.69,-2.9,3.2,.131,5.79);
  box('stone:#494647',0,3.821,-2.9,3.2,.064,5.8);
  // Two stretchers per jamb. Individual fired faces and bevels over dark recessed joints.
  box('#4b382e',0,3.042,-.13,3.2,.778,.22);
  const clay = ['stone:#ac714e','stone:#b47c55','stone:#9b6141','stone:#c18b64','stone:#9a684e'];
  for (let j=0;j<49;j++) for(let i=0;i<16;i++) {
    const x = -1.6+.22*i-(j%2)*.11+(j<39&&i>8?.12:0);
    const a=Math.max(j<39 && i>8?1.16:-1.6,x)+.005, c=Math.min(j<39&&i<=8?-1.16:1.6,x+.22)-.005;
    if(c-a<.02) continue;
    const y=.078*j+.005, z=-.011-.002*cos(i*41+j*7), m=clay[(i*3+j*j+j*7)%5];
    quad(m,[a,y,z],[c,y,z],[c-.003,y+.068,z],[a+.002,y+.068,z]);
    quad(m,[a,y,z],[a+.002,y+.068,z],[a,y+.07,-.021],[a,y,-.021]);
    quad(m,[a+.002,y+.068,z],[c-.003,y+.068,z],[c,y+.072,-.021],[a,y+.072,-.021]);
  }
  for (const s of sides) {
    box(buff,1.51*s,0,-2.93,.18,3.69,5.38);
    box('#4b382e',1.38*s,0,-.13,.44,3.042,.22);
    box(steel,1.148*s,0,-.065,.024,3.045,.055);
    box(wood,1.105*s,0,-.169,.108,3.04,.132);
    box(wood,.661*s,0,-.179,.082,1.965,.116);
    for (const y of [0,.71,1.84]) box(wood,.876*s,y,-.179,.351,y===0?.71:.1,.104);
    box(edge,.876*s,.092,-.12,.296,.548,.027);
    box(wood,.876*s,.122,-.099,.244,.49,.02);
    box('glass:#a8b8ba',.876*s,.81,-.175,.35,1.03,.01);
    box(edge,.887*s,1.938,-.164,.4,.028,.091);
    b.disc(black,1.373*s,.051,3.019,.05,.05,.116,10); lit(1.373*s,3.018,.051,.041);
  }
  // Eight radial lights, divided once more by the thin curved muntin.
  box(wood,0,2.996,-.176,2.2,.05,.146);
  const jewel = ['#098549','#f79821','#1e47b1','#c12642'];
  const arch = (i,r,z) => {
    const t=i*PI/32, x=cos(t), y=sin(t), d=r || 1.06/Math.max(Math.abs(x),y);
    return [d*x,1.94+d*y,z];
  };
  for(let i=0;i<32;i++) {
    const strip=(m,a,c,z,u=z)=>quad(m,arch(i,a,z),arch(i,c,u),arch(i+1,c,u),arch(i+1,a,z));
    for (const [a,c,k] of [[.694,.865,7-(i>>2)],[.865,0,i>>2]]) {
      strip('glass:'+jewel[k%4],a,c,-.165);
      strip('glass:'+jewel[k%4],a,c,-.184);
    }
    for(const [a,c] of [[.62,.698],[.851,.882]]) {
      strip(wood,a,c,-.106); strip(wood,a,a,-.106,-.227); strip(wood,c,c,-.106,-.227);
      strip(wood,a,c,-.227); strip(edge,a+.004,a+.012,-.103);
    }
    if(i && !(i%4)) rod(wood,arch(i,.681,-.158),arch(i,0,-.158),.025,.025,6);
  }
  for (let i=-1;i<=1;i++) box(['glow:#42ff88','glow:#ff5360','glow:#557aff'][i+1],.36*i,2.896,-.226,.355,.022,.018);

  // Cantilevered box, inset walnut panels and narrow separate date cartouche.
  box(wood,0,3.042,.198,2.64,.455,.45);
  box('#261f21',0,3.036,.19,2.63,.012,.448);
  for(let i=-6;i<=6;i++) box('#151419',.197*i,3.033,.19,.005,.006,.44);
  for(const x of [-.923,-.26,.26,.923]) lit(x,3.024,.23,.057);
  for(const y of [3.04,3.47]) box('wood:#624035',0,y,.216,2.68,.033,.462);
  for(const [x,w] of [[-.229,2.092],[1.066,.417]]) {
    box(black,x,3.079,.43,w+.008,.378,.02);
    box('wood:#845948',x,3.09,.451,w,.365,.035);
  }
  sign(1.066,3.27,.477,.401,.27,'','1340','transparent','#f2ebeb');
  for (const x of [-1.35,0]) {
    rod(black,[x,3.62,-.016],[x,3.75,.177],.019);
    box(black,x,3.686,.189,.221,.143,.044);
    box(steel,x,3.697,.214,.195,.121,.009);
    for (const d of sides) box(lamp,x+d*.041,3.735,.223,.047,.043,.012);
  }
  // Raised sans capitals; curved bowls for P, D and O.
  let pen=-1.234;
  for(const ch of 'PIZZA DAVOOD') {
    const w={P:.84,I:.25,Z:.86,A:1,D:.93,V:.99,O:.99,' ':.32}[ch];
    const stroke=(a0,b0,c0,d0,arc=false)=>{
      const q=[a0,b0,c0,d0].map(([x,y])=>[pen+x*.189,3.17+y*.201,.488]);
      quad('#fcf6ef',...q);
      for(let j=0;j<4;j+=arc?2:1) {
        const a=q[j], c=q[(j+1)%4];
        quad('#43302d',a,c,[c[0],c[1],.468],[a[0],a[1],.468]);
      }
    };
    const bar=(x,y,r,t)=>stroke([x,y],[r,y],[r,t],[x,t]);
    if('IPD'.includes(ch)) bar(0,0,.235,1);
    if('PDO'.includes(ch)) {
      const x=ch==='O'?.495:.454, y=ch==='P'?.667:.5;
      if(ch!=='O') { bar(.235,.811,x,1); bar(.235,2*y-1,x,2*y-.811); }
      const p=(j,d)=>[x+(w-x-d*.238)*sin(j*PI/12),y+(1-y-d*.189)*cos(j*PI/12)];
      for(let j=0;j<(ch==='O'?24:12);j++) stroke(p(j,0),p(j+1,0),p(j+1,1),p(j,1),true);
    }
    if(ch==='Z') { bar(0,0,w,.195); bar(0,.805,w,1); stroke([0,.195],[.31,.195],[w,.805],[.55,.805]); }
    if(ch==='A'||ch==='V') {
      const v=ch==='V'?1:0, y=v?.27:.73;
      for(const s of sides) stroke([.5+s*.5,v],[.5+s*.25,v],[.5+s*.002,y],[.5+s*.233,y]);
      stroke([.267,y],[.733,y],[.634,1-v],[.366,1-v]);
      if(!v) stroke([.316,.194],[.684,.194],[.624,.37],[.376,.37]);
    }
    pen+=.189*(w+.067);
  }

  // Above the low kitchen pass: paneled cupboard, pinned menus, paired carved guards.
  box(buff,0,2.014,-3.987,2.84,1.676,.174);
  box(steel,0,1.992,-4.76,2.84,.022,1.72);
  box(lamp,0,1.973,-4.188,2.19,.019,.062);
  for (const s of sides) {
    const u=1.011+s*.198;
    box(wood,u,2.17,-3.815,.392,1.49,.169);
    for (const y of [2.242,2.951]) {
      box(edge,u,y,-3.725,.303,.635,.019); box('wood:#834b2f',u,y+.021,-3.71,.268,.592,.018);
    }
    box(gold,1.011+s*.038,2.846,-3.68,.012,.14,.042);
    const x=-.384+s*.731, bronze='metal:#403436', trim='metal:#68504a';
    const point=(u,y,d=.053)=>[x-u*s,y+2.55,-3.9+d];
    const limb=(u,v,r,t=r,m=bronze)=>rod(m,point(...u),point(...v),r,t,7);
    limb([.146,0],[.146,.951],.012); limb([.146,.951],[.146,1.021],.019,.001,trim);
    for(const f of sides) {
      const a=f*.061;
      limb([a,.056],[a,.296],.041,.062); limb([a-.039,.035],[a+.08,.035],.046,.029);
      limb([a,.29],[a*.7,.525],.087,.049); limb([a,.782],[a*1.35,.609],.062,.047);
      limb([a*1.35,.61],[.143,.58+f*.023,.113],.052,.028);
    }
    limb([0,.52],[0,.768],.081,.105); limb([.017,.779],[.031,.936],.074,.095);
    limb([.027,.937],[.027,1.018],.086,.118); limb([.085,.891],[.085,.795],.048,.019,trim);
    for(let i=0;i<5;i++) limb([-.124+i*.005,.287+.041*i,.137],[.121-i*.005,.315+.041*i,.137],.009,.009,trim);
  }
  const plaque=(x,y,w,h,m,rim='#f4dec2')=>{
    box(rim,x,y,-3.882,w,h,.036); box(m,x,y+.009,-3.858,w-.018,h-.018,.014);
  };
  plaque(-1.111,2.055,.459,.465,'#bf3117'); plaque(.323,2.049,.596,.448,'#b5110c');
  plaque(-.096,2.036,.189,.293,'#c32215'); plaque(-.433,2.07,.364,.195,gold,black);
  for(const [i,t] of ['سلام','دوست','عزیز'].entries()) sign(-1.111,2.443-.151*i,-3.845,.42,.153,t,'','transparent','#ffd05a');
  sign(.323,2.426,-3.845,.53,.092,'منو پیتزا داوود','','transparent','#fff1ce');
  for(let i=0;i<6;i++) for(const [x,w] of [[-.096,.138],[.151,.103],[.393,.326]])
    box('#eeb77b',x,2.091+i*.049,-3.848,w-.015*sin(i),.006,.005);

  // Layered cut-colour study of the cook in profile under the amber oven light.
  plaque(-.384,2.354,.784,1.102,black,'#ddc6a9');
  box('#35242d',-.384,2.413,-3.848,.656,.98,.014);
  let layer=-3.838;
  const paint=(m,...p)=>quad(m,...p.map(([x,y])=>[x-.712,y+2.413,layer+=.0005]));
  paint('#8b4933',[.18,.42],[.656,.39],[.656,.82],[.16,.83]);
  paint('#ffd989',[.11,.685],[.65,.699],[.65,.763],[.12,.743]);
  paint('#d97942',[.154,.756],[.345,.652],[.449,.862],[.263,.937]);
  paint('#f4d0a6',[.105,.785],[.253,.804],[.409,.954],[.22,.943]);
  paint('#eab27b',[0,.157],[.39,.208],[.225,.778],[0,.648]);
  paint('#fff0c8',[.044,.591],[.16,.358],[.282,.698],[.198,.782]);
  paint('#bc5637',[.165,.427],[.553,.254],[.578,.31],[.253,.526]);
  paint('#ffcd8e',[.236,.464],[.574,.286],[.562,.341],[.25,.573]);
  paint('#865663',[0,0],[.319,0],[.405,.246],[0,.189]);
  paint('#efac4b',[.438,.101],[.608,.117],[.629,.153],[.474,.136]);

  // Deep wall ledges. The framed blue diptych and assorted portraits face the abaci.
  for(const s of sides) {
    box(buff,1.29*s,2.011,-2.083,.26,.117,3.636);
    for(let j=0;j<7;j++) box('brick:#934621',1.415*s,.188+j*.279,-2.93,.017,.068,5.34);
    for(let i=0;i<5;i++) {
      const z=-.652-i*.702;
      box(black,1.189*s,3.509,z,.038,.181,.036); b.disc(black,1.189*s,z,3.463,.066,.066,.109,10);
      lit(1.189*s,3.458,z,.053);
    }
  }
  const frame=(z,y,w,h,m,side=-1)=>{
    box(wood,side*1.387,y,z,.066,h,w);
    box(gold,side*1.347,y+.016,z,.019,h-.032,w-.032);
    box(m,side*1.332,y+.028,z,.014,h-.056,w-.056);
  };
  frame(-1.362,2.128,.855,.65,'#497d8a');
  for (const [j,[z,y,w,h]] of [[-.61,2.215,.38,.91],[-1.16,2.897,.471,.545],[-1.825,2.837,.54,.371],
    [-1.988,2.128,.334,.437],[-2.452,2.143,.465,.713],[-2.39,3.016,.364,.363],[-3.208,2.128,.783,1.181]].entries()) {
    frame(z,y,w,h,['#d8bc8a','#527278','#924935','#b48145'][j%4]);
    b.ball('#463532',-1.312,y+.64*h,z,.012,h*.173,w*.179,6);
    b.ball('#4b4236',-1.318,y+.269*h,z,.011,h*.209,w*.355,6);
  }
  for (const s of sides) {
    const z=-1.362+s*.181;
    rod('#203c47',[-1.311,2.372,z],[-1.311,2.545,z+s*.056],.094,.06);
    b.ball('#d6b985',-1.302,2.604,z+s*.056,.019,.06,.053,6);
  }
  for(const z of [-1.125,-1.876]) {
    frame(z,2.128,.725,.502,'#262021',1);
    for(let i=0;i<12;i++){
      const v=z+(i-5.5)*.053;
      box(steel,1.305,2.144,v,.006,.446,.006);
      for(let j=0;j<7;j++) {
        const y=2.178+.05*j+(i%4===2 && j>3?.084:0);
        quad((i+j)%3?'#7b5737':'#ce9959',[1.28,y-.022,v-.021],[1.28,y-.022,v+.021],[1.28,y+.022,v+.021],[1.28,y+.022,v-.021]);
      }
    }
  }
  frame(-3.427,2.13,.506,.722,'#53636b',1);
  b.lathe('stone:#d8b27b',1.31,-2.669,2.185,[[.018,0],[.123,.281],[.072,.387]],8,.9);
  for(const s of sides) {
    const p=(u,y)=>[1.235-u*.38,y,-2.669+s*u];
    rod(edge,p(.038,2.51),p(.248,2.74),.036,.024); rod(edge,p(.248,2.74),p(.345,3.22),.024,.003);
    rod(edge,p(.187,2.67),p(.077,2.982),.023,.002);
  }

  // Two openwork lamp boxes suspended from the black ceiling mesh.
  box(black,0,3.663,-2.06,2.84,.027,3.68);
  for(let i=-16;i<=16;i++) b.floor('#574838',0,-2.06+.11*i,2.83,.008,3.654);
  for(let i=-12;i<=12;i++) b.floor('#574838',i*.11,-2.06,.008,3.67,3.648);
  for(const z of [-1.203,-2.975]) {
    for (const s of sides) {
      const v=z+s*.172;
      box(gold,0,2.94,v,1.321,.069,.032); box(black,0,3.273,v,1.321,.048,.032);
      box(gold,.644*s,2.94,z,.032,.069,.31);
      for (const f of sides) box(black,.644*f,3.006,v,.019,.642,.019);
      for(let j=0;j<6;j++) {
        const x=-.644+j*.215;
        rod(edge,[x,3.009,v],[x+.215,3.273,v],.009,.009,4);
        rod(edge,[x+.215,3.009,v],[x,3.273,v],.009,.009,4);
      }
    }
    for(let i=-3;i<=3;i++) {
      const x=i*.176;
      b.disc(black,x,z,3.168,.034,.034,.49,6);
      b.lathe('glow:#ffdc91',x,z,2.978,[[0,0],[.049,.016],[.053,.068],[.028,.137],[.026,.19]],8);
    }
  }
  // Coiled strings, large faceted prayer beads and the dark oil lantern between the lights.
  for (let i=0;i<11;i++) {
    const x=(i%2?-.956:.947)+.154*sin(i*3), z=-.49-i*.307;
    const m=[gold,wood,'#7b2521','#b79a6f'][i%4];
    const string=(j,d)=>[x+.083*cos(PI*j/16)+d,3.651-(.474+.18*sin(2*i))*sin(PI*j/16)+d,z+d];
    for(let j=0;j<17;j++) {
      const [u,y]=string(j,0);
      if(j) quad(m,string(j-1,-.006),string(j-1,.006),string(j,.006),string(j,-.006));
      if(j && j<16 && i%3) b.lathe(m,u,z,y,[[0,-.038],[.031,0],[0,.038]],5);
    }
    if(!(i%3)) b.lathe(gold,x,z,3.085-.18*sin(2*i),[[.052,0],[.036,.072],[.011,.095]],8);
  }
  rod(black,[0,3.65,-2.14],[0,3.23,-2.14],.009);
  b.lathe('metal:#25403d',0,-2.14,2.714,[[0,0],[.103,.01],[.125,.081],[.072,.125],[.072,.32],[.125,.367],[.051,.445],[.023,.524]],10);
  b.ball('glass:#c5b286',0,2.947,-2.14,.095,.123,.095,8);

  // Narrow eating ledge, square, splayed stools with foot rails. Left hand packing table.
  box(edge,1.239,.944,-1.318,.362,.063,1.956);
  box(wood,-1.198,0,-1.92,.427,.938,3.232); box(steel,-1.19,.938,-1.92,.46,.046,3.24);
  for (const z of [-.922,-1.756]) {
    box(wood,.852,.624,z,.328,.085,.319); box(edge,.852,.709,z,.351,.033,.338);
    for(const s of sides) {
      for(const f of sides) rod(wood,[.852+.177*s,.005,z+.176*f],[.852+.115*s,.651,z+.115*f],.031,.037,4);
      box(edge,.852,.152,z+.16*s,.324,.031,.028); box(edge,.852+s*.149,.281,z,.026,.031,.31);
    }
    rod(black,[1.077,.945,z],[1.41,.626,z],.017);
  }
  const can=(x,y,z)=>{
    b.disc('metal:#b97b2f',x,z,y,.039,.039,.133,8);
    b.disc(steel,x,z,y+.133,.037,.037,.006,8);
    box('#413323',x+.033,y+.069,z+.021,.018,.032,.041);
  };
  for(let i=0;i<8;i++) for(let j=0;j<4;j++) can(-1.029,.984+.139*j,-2.272-i*.088);
  for(let j=0;j<4;j++) can(-1.12-.081*(j%2),.984+.139*Math.floor(j/2),-2.271);
  box('glass:#dcdfd1',-1.144,.984,-2.583,.315,.565,.73);
  for(let i=0;i<6;i++) {
    const x=-1.076-.115*(i%2), z=-2.121+.105*Math.floor(i/2);
    b.lathe('glass:#87bfd1',x,z,.984,[[.045,0],[.047,.149],[.032,.18],[.018,.199],[.018,.214]],7);
    b.disc('#236cbb',x,z,1.197,.02,.02,.016,7);
    b.disc('#81b8ce',x,z,1.048,.047,.047,.064,7);
  }
  for(let j=0;j<2;j++) {
    box(steel,1.249,.927+.54*j,-2.72,.34,.026,.838);
    for(let i=0;i<3;i++) {
      const z=-2.461-i*.26, y=.953+j*.54;
      b.disc('#eeeae8',1.25,z,y,.119,.119,.246,10);
      b.disc('#c52119',1.25,z,y+.246,.124,.124,.022,10);
      box('#117851',1.131,y+.059,z,.01,.095,.131);
    }
  }
  // Stainless cold case, backed by the low, brightly lit prep alcove.
  box(steel,0,0,-5.27,2.84,.89,.7); box('metal:#716865',.493,.89,-5.293,1.617,1.077,.641);
  for(const y of [.953,1.371]) {
    box(black,.493,y,-4.964,1.485,.332,.041); box(steel,.491,y+.043,-4.938,1.367,.215,.018);
    box(black,.491,y+.074,-4.914,1.132,.124,.033); box(steel,.491,y+.201,-4.884,1.143,.031,.044);
    box('glow:#df4721',1.171,y+.143,-4.933,.038,.045,.02);
  }
  box(steel,-.845,1.421,-5.464,1.124,.037,.295);
  for (const x of [-1.12,-.958,-.796,-.634]) {
    b.lathe('#e9cc4e',x,-5.429,1.458,[[.055,0],[.056,.191],[.028,.24],[.021,.269]],8);
    b.disc('#c3351d',x,-5.429,1.727,.023,.023,.022,8);
  }
  for(let i=0;i<8;i++) b.disc(steel,-.834,-5.239,.89+.031*i,.161,.161,.019,10);
  box(black,.43,.142,-3.762,1.747,.896,.136);
  box(black,.43,0,-3.49,1.84,.142,.68);
  for(const x of [-.465,1.325]) box(steel,x,.142,-3.49,.05,.873,.68);
  for(const y of [.141,.39,.631,.87]) box(steel,.43,y,-3.45,1.78,.018,.579);
  for(let i=0;i<12;i++){
    const x=-.361+i*.144;
    for(const y of i<6?[.73]:[.73,.491]) b.ball('#b6331d',x,y,-3.283,.072,.077,.108,6);
    if(i<6) can(x,.409,-3.276);
    if(!(i%2)) b.ball('#b9815d',x+.064,.24,-3.354,.134,.078,.164,6);
  }
  quad('glass:#b4d2d3',[-.441,.142,-3.154],[1.301,.142,-3.154],[1.301,.888,-3.154],[-.441,.888,-3.154]);
  box('metal:#426063',.43,.888,-3.449,1.78,.127,.582);
  sign(.43,.949,-3.149,1.552,.127,'','Welcome To Pizza Davood','transparent','#e6fbf9');
  box(steel,.43,1.015,-3.49,1.86,.043,.694); box('#ece2c8',.359,1.058,-3.494,1.606,.037,.636);
  // Mortadella slices on foil (186958) and the red, cheese-covered round (186954).
  b.disc(steel,1.218,-.956,1.007,.156,.155,.006,9);
  for(let i=0;i<9;i++){
    const x=1.214+.074*sin(i*2), z=-.956+.072*cos(i*2);
    b.disc('#eca180',x,z,1.013+.004*i,.066,.054,.005,7);
    b.disc('#b83417',x+.02,z,1.018+.004*i,.032,.033,.003,6);
  }
  b.disc(steel,.513,-3.447,1.095,.194,.194,.018);
  b.disc('#bc652b',.513,-3.447,1.113,.168,.168,.038); b.disc('#f3b657',.513,-3.447,1.151,.157,.157,.022);
  for(let j=0;j<14;j++) b.disc(j%3?'#ba3821':'#fff2b3',.513+.111*sin(7*j),-3.447+.114*cos(j*4),1.173+j*.001,.034,.033,.005,7);
  for(const x of [-.25,-.139]) b.lathe(steel,x,-3.52,1.095,[[.036,0],[.039,.109],[.031,.135],[0,.135]],9);
}
