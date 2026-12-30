const tables = [[-2.84,-3.22], [-2.07,-6.05], [1.92,-6.05], [-2.07,-8.88], [1.92,-8.88]];
export const venue = {
  name: 'Haj Hassan Chelo Goosht (Ferdowsi Branch)', fa: 'چلو گوشت حاج حسن (شعبه فردوسی)',
  // Balad: 933347 corner, 933348 sliders, 933349 stairs, 933350 dining room, 933354 place setting.
  photos: ['https://balad.ir/p/PovgI3dn3UvXVR/gallery'],
  observed: 'Tehran, Iranshahr St, no. 14 at Shanasa, 10 m from the pin. The Shanasa lane plate, gold Persian name and ۸۸۸۶۶۰۶۰ match the listing. Green wraparound fascia with chef H, flower stands, timber planters, black piers, sliding glass and roller shutters; side stair with brass rail. Stone floor, gilded scrolls, plank pillars, beige padded chairs, white flowers and green place mats.',
  estimated: 'Opening displays as photographed in 2022. Dimensions from doors and chairs. The dining photo appears to be upstairs; its furniture and finishes are brought into the walkable lower room behind the waiting chairs. Rear partition, stair run and ends of both elevations inferred; upper floor is a visual shell.',
  width: 8.6, depth: 12.6, entry: -1.54, eye: [-7.25,4.1,.145], aim: [-3.12,-1.08],
  solids: [
    [-2.97,-.64,.68,.11], [1.755,-.64,2.545,.11], [-3.53,-6.55,.18,6.05],
    [4.16,-6.55,.14,6.05], [.325,-11.4,3.975,1.2], [2.12,-2.49,2.18,1.9],
    [-3.43,-.29,.49,.28], [1.69,-.29,1.05,.28], [-3.98,-6.45,.3,1.61],
    [-3.98,-12.28,.27,.25], [-3.98,-10.07,.27,.25], [-3.02,-1.39,.31,.44],
    [-3.37,-4.59,.18,.13], [-3.37,-8.35,.18,.13], [3.95,-7.42,.18,.13],
    ...tables.map(([x,z])=>[x,z,.7,1.02]),
  ],
};

const {sin,cos,PI,hypot} = Math, tau = 2*PI;
const marble = 'stone:#191a22', iron = 'metal:#1b2024', steel = 'metal:#a7aeb3', jade = 'metal:#0b2926';
const oak = 'wood:#a06a43', nut = 'wood:#714125', gold = 'metal:#edbf6b', bronze = 'metal:#936022';
const ivory = 'plaster:#ede5d8', glass = 'glass:#9dc2c4', light = 'glow:#fff3dc', china = '#fff9ed';
const greens = ['#1a422a','#456324','#3e7539','#749436'], red = '#b8172a', lemon = '#ffcb39';
const pair = [-1,1];

export function draw(b, sign) {
  const box = (...args)=>b.box(...args), rod = (...args)=>b.rod(...args);
  box('concrete:#96918c',0,-.17,-6.3,8.6,.163,12.6);
  box('tile:#d7cfc2',.325,-.006,-6.6,7.95,.006,12);
  box(ivory,4.21,0,-6.7,.18,5.04,11.8);
  box(oak,.33,0,-12.49,7.9,5.04,.22);
  box(ivory,.33,2.71,-5.51,7.92,.17,9.82);
  box(ivory,2.72,2.71,-11.49,3.08,.17,2.14);
  box('stone:#e7dcd0',.022,5.04,-5.99,8.556,.75,13.22);
  box('stone:#c4b8aa',0,5.79,-5.98,8.6,.045,13.24);

  // A leaf tuft in horizontal plan. Separate pointed blades curl down past the stems.
  function sprig(x,y,z,r,h,tint,n=16) {
    for(let i=0;i<n;i++) {
      const a=i*2.4, u=r*cos(a), v=r*sin(a), f=.56+.44*sin(17*a)**2, k=y+h*f;
      b.quad(greens[(i%3+tint)%4],[x,y,z],[x+.54*u-.35*v,k,z+.54*v+.35*u],
        [x+u,k-h*.23,z+v],[x+.54*u+.35*v,k-.018,z+.54*v-.35*u]);
    }
  }
  // Draw both faces in elevation coordinates: u along the shop, v outward.
  for(const side of [false,true]) {
    const p=(u,y,v)=>side?[-3.65-v,y,u]:[u,y,v-.6];
    const slab=(k,u,y,v,w,h,d)=>box(k,...p(u,y,v),side?d:w,h,side?w:d);
    const panel=(k,u,y,v,w,h)=>b.quad(k,p(u-w/2,y,v),p(u+w/2,y,v),p(u+w/2,y+h,v),p(u-w/2,y+h,v));
    const bays=side?[-2.71,-6.47,-10.36]:[-1.54,2.215], mid=side?-6.6:.09, span=side?12:8.42;
    slab(jade,mid,2.69,.22,span,.62,.5);
    slab(iron,mid,2.655,.19,span,.034,.46);
    slab(marble,side?-6.6:.325,0,.065,side?12:7.95,side?.016:.017,.24);
    for(const u of side?[-4.59,-8.35,-12.375]:[-3.425,.34,4.08]) slab(marble,u,0,-.215,.44,5.04,.43);
    for(const [i,u] of bays.entries()) {
      const w=i===2?3.58:3.32;
      panel(glass,u,3.29,-.079,w,1.67);
      for(const s of [-.5,-.24,.24,.5]) slab(iron,u+w*s,3.3,-.068,.068,1.71,.105);
      for(const y of [2.43,4.94]) slab(iron,u,y,-.074,w,.1,.17);
      slab(steel,u,2.53,-.093,w,.125,.18);
      slab(light,u,4.993,.09,1.18,.043,.052);
      slab(steel,u,5.215,side?.61:1.225,.53,.387,.038);
      panel(iron,u,5.238,side?.632:1.247,.482,.34);
      for(let j=-7;j<=7;j++) panel('metal:#5f5e5a',u+.031*j,5.24,side?.635:1.25,.008,.337);
      if(i===0) {
        // The middle of the Iranshahr slider is open. The Shanasa pane is fixed.
        if(side) panel(glass,u,.07,-.075,w,2.37);
        for(const s of pair) {
          if(!side) panel(glass,u+1.228*s,.04,-.076,.814,2.4);
          for(const d of side?[1.622]:[.785,1.622]) slab(iron,u+s*d,.02,-.067,.056,2.43,.107);
        }
        slab(iron,u,.018,-.054,w,side?.072:.017,.16);
        slab(steel,u+1.55,2.17,.007,.16,.41,.13);
        for(const s of pair) slab(iron,u+s*1.286,2.56,.006,.056,.046,.039);
        if(!side) for(const s of pair) slab(steel,u,.036,s*.049,w,.006,.016);
      } else if(i===1) {
        const sill=side?1.27:.03;
        if(side) panel('glass:#335459',u,.02,-.12,w,1.26);
        slab(steel,u,sill,-.069,w,2.46-sill,.051);
        for(let y=sill+.01;y<2.43;y+=.095) {
          panel('metal:#737980',u,y,-.04,w,.015);
          b.quad('metal:#d2d6d9',p(u-w/2,y+.015,-.04),p(u+w/2,y+.015,-.04),p(u+w/2,y+.029,-.021),p(u-w/2,y+.029,-.021));
        }
      }
      // Plank troughs on the sign ledge, alternating clipped trees, annuals and lime shrubs.
      for(const j of [-1,0,1]) {
        const q=u+1.22*j, kind=((side?1-j:j+1)+i)%3, width=kind===0?.34:.95;
        for(let a=0;a<3;a++) slab(a===1?oak:'wood:#bb865e',q,3.31+.062*a,.228,width,.061,.32);
        const [x,,z]=p(q,0,.228);
        if(!kind) { rod(nut,[x,3.49,z],[x,3.73,z],.021,.014,5); sprig(x,3.61,z,.182,.34,0,31); }
        else for(let a=-2;a<=2;a++) {
          const [X,,Z]=p(q+.165*a,0,.228);
          sprig(X,3.486,Z,.132,.18+.034*sin(18*q+a),kind-1,12);
          if(kind===1) b.disc(red,X,Z,3.635+.041*sin(a*5),.05,.051,.041,6);
        }
      }
    }

    // Tapered pen strokes; raised returns on the two gold inscriptions.
    function stroke(k,at,path,rise=0) {
      if(path.length>4) path=path.flatMap((pt,i)=>i===0||i===path.length-1?[pt]:
        pair.map(d=>pt.map((v,j)=>.76*v+.24*path[i+d][j])));
      let a,c;
      for(let i=0;i<path.length;i++) {
        const [x,y,r]=path[i], [u,v]=path[Math.max(0,i-1)], [m,n]=path[Math.min(path.length-1,i+1)];
        const s=r/hypot(n-v,m-u), edge=(d,h)=>at(x+d*(n-v)*s,y-d*(m-u)*s,h);
        const l=edge(1,rise), t=edge(-1,rise);
        if(i) {
          b.quad(k,a[0],l,t,c[0]);
          if(rise) { b.quad(bronze,a[0],a[1],edge(1,0),l); b.quad(bronze,c[0],c[1],edge(-1,0),t); }
        }
        a=[l,edge(1,0)]; c=[t,edge(-1,0)];
      }
    }
    // H, fork and spoon under the scalloped cook's hat, repeated on glass and stair panel.
    function emblem(u,y,v,r,k) {
      const at=(x,h)=>p(u+r*x,y+r*h,v), pen=path=>stroke(k,at,path);
      for(const s of pair) panel(k,u+s*.367*r,y-.64*r,v,.34*r,1.25*r);
      panel(k,u,y-.16*r,v,.41*r,.31*r);
      pen(Array.from({length:29},(_,i)=>[cos(2.55+.154*i),sin(2.55+.154*i),.057]));
      pen([[.84,.54,.055],[.78,.65,.131],[.71,.78,.135],[.69,.85,.086],[.68,.884,.008]]);
      for(let i=0;i<4;i++) pen([[-.87,.52,.037],[-.89+i*.054,.67,.023],[-.77+i*.054,.89,.013]]);
      pen([[-.45,.94,.06],[-.407,.72,.061],[0,.748,.073],[.414,.72,.044],[.455,.985,.023]]);
      pen([[.302,1.092,.014],[.432,1.031,.034],[.568,1.066,.015]]);
      pen([[.18,1.12,.01],[.05,1.065,.047],[-.14,1.118,.043],[-.31,1.048,.052],[-.53,1.058,.061],[-.62,1.2,.047],[-.56,1.36,.039],[-.35,1.39,.032],[-.25,1.58,.029],[-.08,1.685,.025],[.12,1.665,.021],[.277,1.54,.02],[.325,1.425,.017],[.453,1.468,.015],[.59,1.39,.009]]);
    }
    if(side) {
      slab('metal:#00372b',-9.465,.02,-.062,1.79,2.41,.1);
      emblem(-9.46,1.165,.004,.444,china);
      emblem(-2.71,1.1,-.068,.49,'#ffcb3e');
    }
    const mark=side?-4.32:-3.18, ink=side?-3.85:-2.71;
    rod(bronze,p(mark,2.96,.464),p(mark,2.96,.553),.271,.271,28);
    rod('metal:#694526',p(mark,2.96,.553),p(mark,2.96,.556),.27,0,28);
    emblem(mark,2.96,.558,.258,light);
    sign(...p(mark+.35,3.158,.485),.21,.12,'مشهد','','transparent','#f9d389',side?-PI/2:0);
    // چلو گوشت حاج حسن – in a sloping hand, the gaf ascender breaking the fascia line.
    const script=path=>stroke(gold,(x,y,d)=>p(ink+(x-510)*.00345,3.49-y*.00324,.47+d),path,.035);
    script([[1294,74,4],[1286,95,9],[1280,146,11],[1285,169,13],[1301,176,12],[1323,166,14],[1345,129,12],[1332,125,7],[1319,132,7],[1303,153,3]]);
    for(const x of [1264,1185]) script([[x+2,142,3],[x-11,153,8],[x-19,171,10],[x-10,180,13],[x+8,177,10],[x+15,161,9],[x+8,181,9],[x-9,201,10],[x-43,216,3]]);
    script([[1192,100,4],[1202,122,15],[1200,151,9],[1184,177,4]]);
    script([[1192,99,1],[1206,76,6],[1292,0,9],[1313,-26,2]]);
    script([[1147,116,3],[1140,133,9],[1126,141,10],[1114,152,8],[1097,164,11],[1080,171,7],[1061,187,12],[1024,197,17],[970,199,18],[930,195,17],[912,183,10],[916,158,3]]);
    script([[853,145,3],[868,124,7],[880,117,6],[898,120,11],[882,148,13],[862,168,12],[839,167,11],[832,151,10],[833,110,10],[847,59,3]]);
    script([[726,110,3],[740,99,10],[765,99,12],[732,129,10],[710,166,10],[709,197,10],[727,213,15],[757,216,17],[790,198,13],[821,161,4]]);
    script([[666,91,3],[678,76,7],[704,78,10],[685,103,10],[662,117,10],[655,111,8],[645,123,9],[635,118,8],[620,131,10],[611,181,9],[593,211,12],[562,226,17],[532,220,16],[519,202,10],[523,165,7],[540,133,3]]);
    for(const [x,y] of [[1310,195],[1331,195],[1320,219],[1121,97],[1141,97],[1131,71],[978,141],[999,139],[751,164],[570,153]])
      script([[x-4,y-15,2],[x,y,11],[x+5,y+14,2]]);
    sign(...p(side?-6.23:1.99,2.99,.485),2.52,.535,'۸۸۸۶۶۰۶۰','','transparent','#f4c572',side?-PI/2:0);

    // Opening-day stands: pleated palm fans, rings of anthuriums and the orange bird-of-paradise tips.
    function stand(u,v,kind) {
      const tall=kind===0;
      for(const s of pair) rod(oak,p(u+.285*s,0,v+.135),p(u+.145*s,1.66,v-.07),.022,.025,4);
      if(tall) slab(nut,u,.006,v,.715,.15,.235);
      function bloom(q,h,z,r,colors,n,inner=0,fan=1) {
        for(let i=0;i<n;i++) {
          const a=i*tau*fan/n+.36+.055*sin(i*8+h), w=Math.min(.57,5/n), l=r*(.915+.144*sin(37*i+u));
          const pt=(d,f,k)=>p(q+l*(d*cos(a)-f*sin(a)),h+l*(d*sin(a)+f*cos(a)),z+l*k);
          b.quad(colors[i%colors.length],pt(inner,0,0),pt(.69,w,.12),pt(1,0,.045),pt(.69,-w,.18));
          if(n===16) b.quad('#fcd9a0',pt(.45,0,.16),pt(.57,.03,.18),pt(.84,0,.13),pt(.56,-.03,.18));
        }
      }
      const cream=['#fff5cd','#f0f3db','#fffdf2'], reds=[red,'#7f1126','#e32641'];
      const bunch=(a,h,r,c)=>{
        bloom(u+a,h,v,r*1.08,greens,39);
        bloom(u+a,h,v+.064,r*.83,cream,20,.43);
        bloom(u+a,h,v+.12,r*.63,c,16,.21);
        bloom(u+a,h,v+.175,r*.31,[lemon,'#fff291'],13);
      };
      bunch(0,tall?.61:.65,tall?.524:.49,reds);
      bunch(0,1.492,tall?.516:.6,tall?reds:kind===1?['#de6087','#822644']:reds);
      if(kind===1) for(const s of pair) bunch(s*.55,1.45+s*.108,.483,reds);
      if(kind!==2) for(let j=-3;j<=3;j++) bloom(u+.104*j,1.98-.022*j*j,v+.06,.149,['#ec681c','#f8932f'],5,.02,.36);
      if(!tall) for(const s of pair) for(let j=0;j<4;j++)
        bloom(u+s*(.265+.077*sin(16*j)),1.28-.22*j,v+.177,.146,cream,11);
      if(!tall) slab(china,u,.99,v+.231,.278,.172,.012);
    }
    if(side) { stand(-5.59,.316,2); stand(-7.22,.316,2); stand(-10.822,-1.25,0); }
    else { stand(-3.47,.31,0); stand(1.69,.31,1); }
  }

  // Separate Shanasa entrance and return stair.
  for(let i=0;i<16;i++) {
    const x=-3.15+.267*i, h=.18*(i+1);
    box(marble,x,0,-11.84,.267,h,.94);
    box('stone:#39373b',x-.124,h-.025,-11.84,.052,.025,.942);
    if(i%3===0) rod(gold,[x,h,-11.38],[x,h+.85,-11.38],.019);
  }
  rod(gold,[-3.15,1.03,-11.38],[.855,3.73,-11.38],.032);
  box(oak,-1.09,0,-12.32,4.57,2.7,.08);
  box(ivory,-2.945,2.694,-11.37,1.397,.189,1.895);
  for(const x of [-3.16,-2.58,-2,-1.42]) box(nut,x,0,-12.272,.023,2.692,.016);
  for(const x of [-3.62,-2.78,-1.94]) box(china,x,.02,-10.433,.048,2.5,.049);
  box(glass,-2.77,.021,-10.43,1.68,2.39,.017);
  for(const z of [-12.28,-10.07]) {
    const x=-3.98;
    b.lathe('concrete:#919aa4',x,z,0,[[.207,0],[.212,.05],[.181,.06],[.216,.168],[.231,.565],[.211,.577],[.201,.535]],14);
    b.disc(nut,x,z,.532,.204,.204,.01,12);
    rod(oak,[x,.54,z],[x,1.856,z],.032,.017);
    for(let j=0;j<5;j++) sprig(x,1.21+j*.133,z,.28,.435,j%2,24);
  }
  for(const [x,z] of [[-1.52,-2.18],[-2.95,-11.24]]) {
    rod(bronze,[x,2.06,z],[x,2.71,z],.026);
    for(let i=0;i<5;i++) {
      const X=x+.195*cos(i*tau/5), Z=z+.195*sin(i*tau/5);
      rod(gold,[x,2.047,z],[X,2.109,Z],.015);
      b.disc(bronze,X,Z,2.096,.069,.069,.021,9);
      b.disc(light,X,Z,2.118,.063,.063,.168,9);
    }
  }
  // Dining room and the white half-panelled waiting partition seen through the slider.
  box(ivory,.61,0,-2.575,.115,2.71,3.71);
  for(let i=0;i<3;i++) box('glass:#788c89',.538,1.1,-1.305-i*1.23,.022,1.49,1.144);
  box('stone:#54817b',2.35,0,-4.32,3.53,2.48,.18);
  box('stone:#54817b',.34,0,-10.323,7.66,2.49,.136);
  box(ivory,.315,2.466,-10.235,7.609,.246,.171);
  box(ivory,2.35,2.47,-4.355,3.54,.242,.234);
  box('stone:#63837c',4.084,0,-7.289,.071,2.426,5.81);
  for(const [x,z] of [[-.49,-10.278],[3.95,-10.278],[.63,-4.34],[3.95,-7.42],[-3.37,-4.59],[-3.37,-8.35]]) {
    box(oak,x,0,z,.344,2.71,.245);
    for(let j=1;j<17;j++) box(nut,x,j*.155,z+.125,.342,.006,.008);
  }
  for(const z of [-4.48,-9.86]) box(light,.29,2.648,z,6.93,.064,.081);
  // Mirrored tapered gilt scrolls in the two low plaster ceilings.
  for(const y of [2.703,5.035]) for(const z of [-2.66,-6.18,-8.73]) for(const x of [-1.52,1.99]) for(const s of pair) {
    const tip=(i,f)=>{
      const t=i/20, a=t*7.9-.83, r=.033+.955*t+f*(.013+.033*sin(t*PI)**2);
      return [x+s*(.74+r*cos(a)),y,z+s*r*sin(a)];
    };
    for(let i=0;i<20;i++) b.quad(gold,tip(i,1),tip(i+1,1),tip(i+1,-1),tip(i,-1));
  }
  box(ivory,-3.02,0,-1.39,.52,.896,.84);
  box(nut,-3.02,.896,-1.39,.572,.045,.882);

  function chair(x,z,s,waiting=false) {
    const p=(u,y,v)=>waiting?[x+v,y,z+u]:[x+u,y,z+s*v];
    for(const d of pair) {
      for(const t of pair) rod(nut,p(d*.193,0,t*.199),p(d*.167,.426,t*.163),.016,.025,4);
      rod(nut,p(d*.167,.405,.165),p(d*.185,.838,.262),.024,.019,5);
    }
    const pad='fabric:#b49e80';
    b.disc(pad,x,z,.395,.246,.224,.082,10);
    for(const d of pair) b.quad(pad,p(d*.246,.563,.099),p(d*.246,.556,.156),p(d*.246,.824,.222),p(d*.246,.842,.158));
    for(let j=-2;j<2;j++) {
      const pt=(i,h,t)=>p(i*.123,h,t-.013*i*i);
      let a=pt(j,.563,.151),c=pt(j+1,.563,.151);
      for(const [h,t] of [[.556,.208],[.58,.222],[.807,.28],[.84,.263],[.842,.21],[.563,.151]]) {
        const l=pt(j,h,t),r=pt(j+1,h,t);
        b.quad(h===.58?'fabric:#937c61':pad,a,c,r,l); a=l; c=r;
      }
    }
  }
  for(let i=0;i<5;i++) chair(.23,-1.16-i*.632,1,true);
  for(const [x,z] of tables) {
    box(nut,x,.681,z,1.33,.072,.894);
    box('wood:#885232',x,.753,z,1.395,.039,.95);
    for(const d of pair) for(const s of pair) {
      rod(nut,[x+d*.624,0,z+s*.412],[x+d*.54,.7,z+s*.34],.034,.049,7);
      const X=x+d*.344, Z=z+s*.269;
      chair(X,z+s*.701,s);
      b.floor('#244035',X,Z,.575,.37,.794);
      b.floor(gold,X,Z+s*.133,.573,.005,.795);
      b.lathe(china,X,Z,.796,[[0,.013],[.1,.013],[.118,.033]],11);
      b.lathe(china,X,Z,.808,[[.044,0],[.065,.071],[.063,.073]],9);
      b.lathe(glass,X+.207,Z-s*.096,.797,[[.028,0],[.043,.133]],7);
      const q=X+.207,r=Z-s*.096;
      b.quad(china,[q-.027,.865,r],[q+.03,.87,r],[q+.057,.992,r+.019],[q-.033,1.043,r-.017]);
      for(const f of pair) b.floor(steel,X+f*.152,Z+s*.037,.016,.186,.797);
    }
    box(nut,x-.456,.793,z,.128,.145,.116);
    b.lathe(nut,x+.45,z,.793,[[.058,0],[.062,.156],[.038,.179]],8);
    sprig(x+.45,.934,z,.118,.232,1);
    for(let j=0;j<5;j++) b.disc(china,x+.45+.054*cos(j*2.4),z+.061*sin(j*2.4),1.106+.022*sin(j*4),.038,.038,.057,6);
  }
}
