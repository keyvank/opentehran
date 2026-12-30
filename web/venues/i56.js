// CafeYab originals: 1-7 (Ad Cafe's own sheet: bar panorama and lounge inset),
// 7 (counter), 4-3 (print wall), -229 (lounge), 6-1 (deck). -263 and 3-4 for tableware.
export const venue = {
  name: 'Tablighat Cafe', fa: 'کافه تبلیغات',
  photos: ['https://www.cafeyab.com/guide/cafe-tablighat'],
  observed: 'The listing and Persian Ad Cafe poster both give 142 Somayeh, between Mofatteh and Ramsar, Tehran. Live-edge bar opposite a long shared table, staggered framed prints, two open diagonal shelving screens, olive jars and brown lounge seating. Dark plank seating area with two caged lights, bamboo and coloured shell chairs.',
  estimated: 'Historical gallery (2017); the directory pin is about 215 m west of the roster point. Dimensions, link from dark seating to bar, rear glazing, print designs, colours under the poster tint and branding placement inferred. Street elevation and service rooms not shown.',
  width: 8.8, depth: 14.8, entry: 0, eye: [-.42,-2.62,-.095], aim: [-.28,-9.6],
  solids: [
    [0,-14.72,4.4,.08], [-4.32,-7.32,.08,7.32], [4.32,-7.32,.08,7.32],
    [-2.48,-.08,1.76,.08], [2.48,-.08,1.76,.08], [.77,-.92,.05,.76],
    [-2.23,-11.94,2.01,2.7], [-3.88,-5.7,.36,3.54], [-1.72,-3.74,.51,1.3],
    [-1.56,-6.8,.7,1.76], [-.65,-6.16,.25,.83], [2,-6.8,1.13,2.2],
    [2.78,-10.73,1.29,1.51], [2.68,-13.35,1.58,.63], [.68,-14.01,.22,.22],
    [3.97,-4.18,.27,.25], [1.32,-1.24,.49,1.01], [2.16,-.91,.19,.19],
    [3.34,-1.23,.84,.99], [1.32,-3.11,.41,.88], [2.06,-3.08,.21,.21], [3.21,-3.1,.95,.9],
  ],
};

export function draw(b, sign) {
  const {sin,cos,PI} = Math, both = [-1,1], box = (...a) => b.box(...a), quad = (...a) => b.quad(...a);
  const iron = 'metal:#292529', steel = 'metal:#a7a5a0', brass = 'metal:#ae8351', walnut = 'wood:#784628';
  const oak = 'wood:#ad7040', espresso = 'wood:#3f2a22', cream = 'plaster:#f4e7d0', ink = '#19191b';
  const paper = '#fff8e9', light = 'glow:#fff1c8', olive = 'stone:#716333', leather = 'fabric:#814e32';
  const tube = (m,a,c,r=.012,n=5) => b.rod(m,a,c,r,r,n);
  const curve = (m,n,p,r) => { for (let i=0;i<n;i++) tube(m,p(i/n),p((i+1)/n),r,4); };
  const spot = (x,z,h) => {
    b.lathe(steel,x,z,h,[[.068,.011],[.055,0]],10);
    b.lathe(light,x,z,h,[[.055,0],[0,.001]],10);
  };
  box('stone:#d2c4ae',0,-.14,-7.4,8.8,.14,14.8);
  box('plaster:#fff7e7',0,2.82,-7.4,8.8,.18,14.8);
  for (const s of both) box(cream,4.32*s,0,-7.32,.16,2.82,14.64);
  box(cream,0,0,-14.72,8.8,2.82,.16);
  box(cream,-2.23,0,-11.94,4.02,2.82,5.4);
  box(cream,-1.76,2.32,-.08,4.96,.5,.16);
  box('glass:#a2b3b0',-2.48,.06,-.09,3.48,2.26,.025);
  for (const x of [-4.2,-2.49,-.755,.755]) box(steel,x,0,-.08,.07,2.32,.12);
  for (const y of [0,2.26]) box(steel,-2.48,y,-.08,3.45,.06,.12);
  sign(-1.61,1.53,-.046,1.27,.39,venue.fa,'','transparent','#fffaf2');
  sign(-1.61,1.316,-.046,.637,.159,'','Ad Cafe','#ebb328','#ffffff');
  box(cream,.77,0,-.92,.1,2.82,1.52);
  box(cream,3.97,0,-4.18,.54,2.82,.5);
  box(cream,2.04,2.65,-9.41,4.4,.17,10.46);
  box(cream,4.01,2.53,-9.41,.46,.12,10.46);
  for (let i=0;i<10;i++) { spot(3.96,-4.72-i*.76,2.52); spot(-.75,-1.64-i*.77,2.81); }

  // The wall of small offset advertising prints under the recessed spots.
  const print = (z,y,w,h,i) => {
    const panel = (m,u,v,a,d,x) => quad(m,[x,v,z+u],[x,v,z+u+a],[x,v+d,z+u+a],[x,v+d,z+u]);
    const c = ['#b14737','#32393a','#bc7b46','#49675f','#b85441'][i%5];
    box(iron,4.207,y,z,.056,h,w);
    panel(paper,-w*.45,y+.021,w*.9,h-.042,4.177);
    panel(i%3 ? '#e5c7a6':c,-w*.35,y+h*.17,w*.7,h*.7,4.175);
    const p = t => [4.173,y+h*(.55+.035*cos(i)+.225*sin(t)),z+w*(.07*sin(i)+.236*cos(t))];
    for (let j=0;j<4;j++) quad(i%3 ? c:paper,p(j*PI/2),p((j+.5)*PI/2),p((j+1)*PI/2),[4.173,y+h*.56,z]);
    if (i%2) panel(ink,-w*.14,y+h*.35,w*.19,h*(.28+.07*(i%4)),4.171);
    else quad(i%4 ? paper:ink,[4.171,y+.23*h,z-w*.26],[4.171,y+.23*h,z-w*.08],[4.171,y+.79*h,z+w*.29],[4.171,y+.69*h,z+w*.16]);
    panel(ink,-w*.27,y+h*.1,w*.54,.011,4.17);
  };
  for (let i=0;i<10;i++) {
    const z=-4.76-.465*i, h=.48+.07*(i%3);
    print(z,1.12+.046*(i%4),.412,h,i); print(z,1.33+h,.412,1.04-h,i+7);
  }
  box('plaster:#e7ad42',4.222,.01,-10.75,.035,2.51,2.16);

  function plant(x,z,y,r,h,slim=false) {
    b.lathe(y ? olive:iron,x,z,y,[[r*.72,0],[r,r*1.72],[r*.92,r*1.78],[0,r*1.74]],10);
    for (let i=0;i<10;i++) {
      const a=i*2.4+z, u=cos(a), v=sin(a), top=h*(.56+.046*i), w=r*(slim?.13:.41);
      const stem = f => [x+r*u*f,y+r*1.7+(top-r*1.7)*f,z+r*v*f];
      tube('#51602e',stem(0),stem(1),slim?.007:.004,4);
      for (let j=0;j<(slim?13:4);j++) {
        const [X,Y,Z]=stem(1-j*.057), l=r*(.93+.21*cos(i+j)), c=cos(a+j*2.4), d=sin(a+j*2.4);
        const leaf=(f,e,k)=>[X+c*l*f-d*w*e,Y+w*k,Z+d*l*f+c*w*e];
        const tone=['#39502c','#778042','#526833'][(i+j)%3], tip=leaf(1.46,0,slim?3.5+3*sin(j):-.7);
        for (const s of both) quad(tone,[X,Y,Z],leaf(.64,s,.87),tip,leaf(.83,0,1.31));
      }
    }
  }
  const tissue = (x,z,y) => {
    box('#63a49a',x,y,z,.155,.132,.155);
    for (const a of [-.045,0,.045]) for (const c of [.026,.066,.106]) {
      const u=x+a, v=y+c;
      quad('#21483f',[u-.015,v,z+.079],[u,v+.014,z+.079],[u+.015,v,z+.079],[u,v-.014,z+.079]);
    }
    quad(paper,[x-.05,y+.131,z],[x+.048,y+.131,z],[x+.025,y+.192,z-.02],[x-.03,y+.215,z+.02]);
  };
  // Two sets of floor-to-ceiling fins, the middle shelf left open.
  for (const z of [-9.47,-12.02]) {
    for (const s of both) for (const d of both) box(iron,3.02+s,0,z+.18*d,.027,2.65,.027);
    for (const y of [.04,1.01,1.48,2.61]) box(walnut,3.02,y,z,2.03,.034,.38);
    for (const [a,c,y,h] of [[2.03,2.54,1.514,2.61],[2.78,2.99,1.514,2.61],[3.97,3.47,1.514,2.61],[2.22,2.71,.074,1.01],[3.8,3.1,.074,1.01],[2.88,3.54,.074,1.01]]) {
      const u=[a,y,z-.18], v=[a+.04,y,z+.18], w=[c+.18,h,z+.18], t=[c,h,z-.18];
      quad(walnut,u,v,w,t);
      quad(espresso,v,[a+.075,y,z+.18],[c+.215,h,z+.18],w);
    }
    b.lathe(espresso,3.03,z,1.514,[[.1,0],[.12,.075],[.24,.19],[.24,.31],[.15,.44],[.042,.48],[.049,.52],[0,.52]],12,.34);
    tissue(3.12,z,1.044);
  }
  for (const [x,z] of [[1.78,-11.76],[3.78,-9.97]]) {
    b.lathe(olive,x,z,0,[[.16,0],[.245,.23],[.255,.61],[.233,.73],[.15,.94],[.176,1],[.18,1.018],[.15,1.018],[.137,.94]],18);
    b.disc(ink,x,z,.926,.138,.138,.012,16);
  }
  box(steel,1.37,.05,-14.595,2.14,2.45,.08);
  box('#9eabb0',1.37,.076,-14.548,2.05,2.38,.012);
  for (const x of [.44,1.24,2.22]) box(iron,x,.08,-14.534,.04,2.36,.015);
  for (let i=0;i<4;i++) {
    const x=2.75+i*.391, y=1.48+.18*(i%2);
    box(iron,x,y,-14.6,.33,.442,.06); box(paper,x,y+.02,-14.56,.29,.402,.022);
    box(i%2?olive:walnut,x,y+.092,-14.54,.206,.271,.02);
  }
  plant(.68,-14.01,0,.195,1.14);
  function lounge(x,z,s,d) {
    const m=s>0?'fabric:#ad7848':leather;
    for (const l of both) for (const t of both)
      b.rod(espresso,[x+l*.35,0,z+t*d*.43],[x+l*.29,.21,z+t*d*.38],.018,.046,6);
    box(m,x,.16,z,.76,.213,d); box(m,x+.036*s,.37,z,.68,.098,d-.16);
    box(m,x-.331*s,.34,z,.167,.43,d);
    for (const t of both) {
      const Z=z+t*(d-.11)/2;
      box(m,x+.063*s,.31,Z,.65,.245,.11);
      const arm=f=>[x+s*(f*.623-.29),.699-.161*sin(f*1.58),Z];
      curve(m,5,arm,.059);
      for (const t of both) {
        const edge=(f,y)=>[arm(f)[0],y||arm(f)[1],Z+t*.054];
        for (let i=0;i<4;i++) quad(m,edge(i/4,.54),edge((i+1)/4,.54),edge((i+1)/4),edge(i/4));
      }
    }
  }
  for (const s of both) lounge(2.64-1.11*s,-13.38,s,.96);
  lounge(3.73,-10.79,-1,1.62);
  for (const z of [-13.36,-10.81]) {
    const x=2.66, y=z<-12?.65:.44;
    for (const s of both) for (const t of both) box(iron,x+s*.38,0,z+t*.42,.036,y,.036);
    box(oak,x,y,z,.96,.045,1.02); tissue(x+.21,z-.24,y+.045);
    b.lathe('#953623',x,z,y+.045,[[.033,0],[.033,.12],[.016,.158],[.016,.2]],8);
    b.disc(paper,x,z,y+.245,.019,.019,.023,8); b.disc(paper,x-.19,z+.16,y+.045,.113,.113,.015,12);
  }
  box('fabric:#795640',1.86,.383,-10.75,.41,.067,1.12);
  for (const z of [-11.2,-10.3]) for (const s of both)
    curve(iron,7,t=>[1.86+s*.167*cos(PI*t),.39*t,z],.019);

  // Bentwood chairs along both edges of the shared table.
  box(walnut,2,.717,-6.8,1.08,.058,4.4);
  for (const z of [-8.74,-4.86]) for (const s of both)
    b.rod(iron,[2+s*.49,0,z],[2+s*.34,.72,z],.028,.04,5);
  for (const s of both) for (let i=0;i<6;i++) {
    const x=2+s*.852,z=-4.98-.728*i;
    b.disc(espresso,x,z,.425,.196,.208,.039,10);
    for (const a of both) for (const d of both)
      b.rod(iron,[x+.162*a,0,z+.151*d],[x+.115*a,.43,z+.122*d],.012,.02,5);
    for (const f of [1,.61]) curve(iron,8,t=>[x+s*(.108+.116*sin(PI*t)),.44+.416*f*sin(PI*t),z+.168*f*cos(PI*t)],.017*f);
  }
  for (const [z,r] of [[-5.62,.11],[-6.24,.143],[-7.45,.129]]) plant(2,z,.775,r,r*4.3);
  tissue(2,-8.51,.775); box(paper,1.79,.776,-5.05,.29,.005,.21);
  curve(iron,10,t=>[2,2.633-.14*sin(t*PI),-5.3-2.3*t],.006);
  for (const z of [-5.3,-7.6]) {
    tube(iron,[2,1.75,z],[2,2.65,z],.006); b.disc(iron,2,z,1.67,.045,.045,.1,9);
    b.ball(light,2,1.647,z,.034,.052,.034,7);
  }

  // Back bar: satin drawers, dark mirrored shelves, syrup bottles and coffee machine.
  box(steel,-3.89,.06,-5.7,.69,.83,7.04);
  box('stone:#b9af9f',-3.88,.89,-5.7,.72,.061,7.04);
  box(ink,-4.21,.951,-5.7,.059,1.84,7.04);
  box(iron,-4,2.24,-5.7,.47,.58,7.04);
  for (const y of [1.35,1.76]) box(iron,-4.02,y,-5.53,.34,.03,5.47);
  for (let i=0;i<8;i++) {
    const z=-2.626-.88*i;
    spot(-3.59,z,2.81); box(steel,-3.761,2.264,z,.015,.526,.868);
    for (let j=0;j<3;j++) {
      box('metal:#888482',-3.532,.078+.27*j,z,.025,.259,.863);
      box(steel,-3.509,.272+.27*j,z,.03,.021,.35);
    }
  }
  for (let i=0;i<24;i++) {
    const z=-3.48-.148*(i%12)-(i>=12?2.54:0), y=i>=12?1.79:1.38, h=.22+.025*(i%4);
    b.lathe(i%3?walnut:olive,-3.937,z,y,[[.048,0],[.048,h-.094],[.02,h-.062],[.02,h]],7);
    b.disc(i%4?paper:'#b14737',-3.937,z,y+.037,.05,.05,.081,7);
    b.disc(ink,-3.937,z,y+h,.023,.023,.023,6);
  }
  for (let i=0;i<10;i++) {
    const z=-6.46-.172*i;
    b.lathe(paper,-3.951,z,1.38,[[.048,0],[.052,.051],[.049,.057],[.057,.106],[.049,.11],[.061,.158],[0,.158]],8);
    b.lathe(i%3?steel:olive,-3.71,z,.951,[[.044,0],[.041,.19],[.018,.23],[.019,.28],[0,.28]],7);
  }
  box(light,-4.04,2.211,-5.7,.04,.021,6.65);
  box(steel,-3.89,.951,-5.67,.59,.409,.93);
  box(ink,-3.57,1.02,-5.67,.079,.201,.85);
  for (const z of [-5.96,-5.67,-5.38]) {
    b.disc(steel,-3.493,z,1.166,.081,.081,.07,10);
    tube(iron,[-3.49,1.19,z],[-3.31,1.17,z],.023);
    b.disc(paper,-3.49,z,1.023,.047,.047,.075,9);
    for (const x of [-3.78,-3.93]) b.disc(paper,x,z,1.36,.054,.054,.071,10);
  }
  box(espresso,-3.07,0,-9.211,1.13,2.41,.055); box(ink,-3.07,0,-9.176,.988,2.32,.032);
  box(iron,-1.41,1.19,-9.206,1,1.39,.065); box(paper,-1.41,1.217,-9.17,.95,1.336,.02);
  curve(iron,18,t=>[-1.41-.34*cos(PI*t),2.254-.312*sin(PI*t),-9.14],.016);
  for (const y of [2.099,2.295]) curve(iron,9,t=>[-1.694+.568*t,y-.042*sin(PI*t),-9.14],.014);
  for (const x of [-1.43,-1.359,-1.206,-1.135]) b.ball('#e8ac26',x,x<-1.29?2.306:2.178,-9.134,.034,.039,.01,6);
  sign(-1.41,1.704,-9.139,.922,.296,venue.fa,'','transparent','#494448');
  sign(-1.41,1.468,-9.139,.659,.169,'','Ad Cafe','#ebb328','#ffffff');

  // Live edge, including the pronounced hollow visible behind the row of cups.
  box(espresso,-1.72,0,-5.5,.96,.875,6.12);
  box(iron,-1.225,.07,-5.5,.032,.044,6.12);
  for (let i=0;i<13;i++) box('wood:#533527',-1.228,.124,-2.681-.47*i,.02,.69,.455);
  box('stone:#ded1bb',-1.72,.875,-3.74,1.02,.051,2.6);
  box(walnut,-1.69,.874,-6.8,.94,.17,3.52);
  const edge=[-.94,-.88,-.93,-1.06,-1.09,-1.06,-.95,-.89,-.92,-.98,-.99,-.92,-.88];
  for (let i=0;i<12;i++) {
    const z=-5.04-3.52*i/12, v=z-3.52/12, a=edge[i], c=edge[i+1];
    quad(oak,[-2.25,1.11,z],[a,1.11,z],[c,1.11,v],[-2.25,1.11,v]);
    quad(walnut,[a,1.11,z],[a-.024,1.038,z],[c-.024,1.038,v],[c,1.11,v]);
  }
  for (const [z,x] of [[-5.04,edge[0]],[-8.56,edge[12]]])
    quad(walnut,[-2.25,1.038,z],[x-.024,1.038,z],[x,1.11,z],[-2.25,1.11,z]);
  box(walnut,-1.678,1.037,-6.8,1.144,.064,3.5);
  b.disc(walnut,-1.21,-5.52,1.11,.056,.104,.001,14);
  b.disc(oak,-1.21,-5.514,1.111,.039,.087,.001,12);
  b.disc(espresso,-1.214,-5.494,1.112,.022,.043,.001,10);
  box(iron,-2,.926,-4.8,.271,.022,.34);
  box(iron,-2.01,.948,-4.8,.07,.421,.084); box(ink,-2,1.11,-4.8,.053,.364,.49);
  box(iron,-1.966,1.158,-4.8,.023,.187,.308);
  for (let i=0;i<8;i++) box(steel,-1.953,1.294,-4.893+i*.027,.006,.029,.008);
  box(paper,-1.47,1.111,-6.32,.295,.004,.408);
  for (const s of both) box(s>0?'#ab4029':'#63a49a',-1.47,1.115,-6.32+s*.119,.199,.002,.048);
  b.lathe(steel,-1.47,-5.82,1.11,[[.082,0],[.075,.026],[.05,.065],[.01,.08],[.012,.099],[0,.099]],12);
  for (const z of [-5.56,-6.76]) {
    b.disc(leather,-.65,z,.714,.213,.213,.071,12);
    b.disc(iron,-.65,z,.581,.027,.027,.134,8);
    for (const s of both) for (const t of both) tube(iron,[-.65+s*.176,0,z+t*.166],[-.65,.616,z],.017);
    curve(iron,10,t=>[-.65+.175*cos(2*PI*t),.195,z+.166*sin(2*PI*t)],.012);
    curve(leather,7,t=>[-.65+.176*sin(PI*t),.783+.066*sin(PI*t),z+.176*cos(PI*t)],.044);
  }
  for (const [x,z] of [[-1.62,-4.48],[-1.37,-4.47],[-1.51,-4.28],[-1.77,-4.28],[-1.58,-5.3]]) {
    const y=z<-5?1.11:.926;
    b.disc(paper,x,z,y,.095,.095,.013,12);
    b.lathe(paper,x,z,y+.013,[[.031,0],[.055,.026],[.06,.08],[.055,.08],[.054,.064]],12);
    b.disc('#bd824b',x,z,y+.076,.055,.055,.01,12);
    b.disc(paper,x,z,y+.086,.012,.029,.001,8);
    curve(paper,6,t=>[x+.052+.024*sin(t*PI),y+.059+.022*cos(t*PI),z],.007);
  }

  // Dark deck, seen separately and across the counter. Four overhead panels.
  box(cream,2.48,0,-.08,3.52,2.82,.16);
  box(iron,2.53,2.68,-2.12,3.42,.14,3.92);
  b.floor(ink,2.53,-2.13,3.42,3.94,.001);
  box(iron,.844,1.27,-1.083,.026,.726,.469);
  box(paper,.86,1.289,-1.083,.013,.686,.429);
  for (const z of [-1.144,-1.055]) tube(olive,[.879,1.588,z],[.879,1.804,z+.041],.022);
  for (let i=0;i<8;i++) box(ink,2.53,2.574,-.36-i*.509,3.42,.11,.061);
  for (let i=0;i<24;i++) b.floor(i%2?'wood:#675349':'wood:#705e55',2.53,-.242-i*.164,3.42,.159,.003);
  for (let i=0;i<4;i++) {
    const x=1.25+i*.85;
    box(iron,x,1.98,-.284,.847,.697,.248);
    box('metal:#383432',x,2.01,-.416,.792,.633,.021);
    box(brass,x+(i%2?-.365:.365),2.322,-.44,.035,.041,.03);
  }
  box('#ae342e',4.22,1.34,-1.49,.035,.78,1.24);
  tube(brass,[4.196,1.53,-1.79],[4.196,1.94,-1.35],.036);
  for (const x of [3.17,3.47]) {
    tube(ink,[x,1.98,-1.24],[x,2.68,-1.24],.006);
    b.lathe(brass,x,-1.24,1.875,[[.081,0],[.062,.018],[.025,.049],[.02,.085]],8);
    b.ball(light,x,1.79,-1.24,.044,.094,.044,8);
    for (const s of both) for (const t of both) {
      const a=[x+s*.05,1.71,-1.24+t*.05];
      tube(brass,[x,1.664,-1.24],a,.006); tube(brass,a,[a[0],1.881,a[2]],.005);
    }
  }
  plant(2.16,-.91,0,.185,2.59,true); plant(2.06,-3.08,0,.177,1.38,true);
  function shell(x,z,s,m=ink) {
    b.disc(m,x,z,.424,.216,.204,.043,10);
    for (const a of both) for (const d of both) {
      b.rod(oak,[x+.176*a,.003,z+.167*d],[x+.115*a,.43,z+.11*d],.012,.021,5);
      tube(iron,[x+.151*a,.16,z+.14*d],[x-.117*a,.42,z+.11*d],.006,4);
    }
    const p=(a,t)=>[x+(.216+t*.029)*sin(a),.44+t*(.255+.116*cos(a)),z+s*(.19+t*.062)*cos(a)];
    for (let i=-4;i<4;i++) {
      const base=j=>m===ink && Math.abs(j)<3?.62:0;
      quad(m,p(i*.325,base(i)),p((i+1)*.325,base(i+1)),p((i+1)*.325,1),p(i*.325,1));
    }
  }
  for (const [x,z] of [[3.36,-1.24],[1.33,-1.24],[1.32,-3.1],[3.16,-3.1]]) {
    const long=x>3 && z>-2;
    if (long) box(iron,x,.72,z,1.45,.053,.868);
    else b.disc(iron,x,z,.72,.38,.38,.053,16);
    for (const s of both) {
      for (const t of both) tube(long?iron:steel,[x+s*(long?.58:.204),.003,z+t*.205],[x+s*(long?.58:-.159),.72,z+t*.154],.015);
      shell(x+(long?.322:0),z+s*(long?.738:.63),s,x>3&&s<0?(long?paper:'#e6a438'):ink);
      if (long) shell(x-.322,z+s*.738,s,s<0?'#ab4029':ink);
    }
    b.disc(paper,x+.083,z,.773,.111,.111,.014,12);
    b.lathe('#e8b532',x-.115,z,.773,[[.027,0],[.044,.117],[.039,.117],[0,.106]],8);
  }
}
