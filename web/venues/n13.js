// The long axis of PG's basement plan is shown looking west (towards the two booths).
export const venue = {
  name: 'Hanna Restaurant', fa: 'رستوران حنا',
  photos: [
    'https://hannaboutiquehotel.com/flavor/', // Flavor-1 (arrival), Flavor-2, DSC6924
    'https://hannaboutiquehotel.com/about-hanna/', // 012-Restaurant-Extention: door and terrace
    'https://persiangarden.net/projects/hanna-boutique-hotel/', // 006c, 007b, 008, 010, 011, 019, 020; D09 plan, D13/14 sections
    'https://www.cafeyab.com/guide/hanna-boutique-hotel', // 3--170, dining settings by the exposed brick pier
  ],
  observed: 'Hanna Boutique Hotel, Lolagar Alley off Neauphle-le-Château, Tehran. The hotel identifies this restaurant separately from its courtyard and cistern café. PG Studio plan D09 room 2: two parallel dining bays linked through the old brick wall. Ribbed pink pass, brass-edged white stone tables, stepped tubular chairs with disc backs, rolled banquettes, exposed reinforcement, stair window and carpet in the glass extension.',
  estimated: 'Scaled from plan, table heights and photo perspective. Court entrance turned onto the front and stairs inside it omitted for level access. Only the restaurant and a shallow kitchen reveal, not the hotel above. Directory small print, sgraffito, worn plaster, upholstery colours and table settings approximated; centre tables squared to match the photo rather than the plan.',
  width: 11, depth: 8.6, entry: 4.02, eye: [1, -.75, .014], aim: [1, -8],
  solids: [
    [0,-8.4,5.5,.2], [5.4,-4.3,.1,4.3], [4.1,-6.45,1.25,1.81],
    [-5.4,-6.65,.1,1.65], [-4.94,-2.55,.56,2.55], [-.65,-.12,3.98,.12], [5.1,-.12,.4,.12],
    [4.65,-.81,.018,.5], [-1.35,-4.83,.23,1.43], [-1.48,-.77,.19,.54], [-.811,-3.29,.28,.28],
    [2.77,-3.43,.25,1.21], [3.26,-4.46,.27,.18],
    [1,-3.09,.86,.86], [1,-5.15,.86,.86], [-.44,-.64,.78,.36], [2.3,-.64,.78,.36],
    [-2.7,-7.42,2.27,.78], [.54,-7.42,1.83,.78], [-3,-.47,1.4,.34],
    [-3.75,-1.23,.4,.69], [-2.3,-1.23,.4,.69], [-3.09,-4.11,.86,1.31],
  ],
};

export function draw(b, sign) {
  const {sin, cos, PI} = Math, box = (...args) => b.box(...args), pair = [-1,1];
  const ivory = 'plaster:#f3eee6', old = 'brick:#986749', grey = 'concrete:#a99987', dark = 'metal:#3e3937';
  const brass = 'metal:#d3a969', white = 'stone:#fff8ee', trim = 'metal:#674736', light = 'glow:#ffdfb4';
  const pane = 'glass:#c7e0e1', rose = '#dfa09c', coal = '#211f20';
  box('concrete:#bba998',0,-.16,-4.3,11,.16,8.6);
  box(ivory,0,3.17,-4.3,11,.21,8.6);
  box(old,0,0,-8.4,11,3.17,.4);
  box(ivory,5.4,0,-4.2,.2,3.17,8.4);
  box(ivory,-5.4,0,-6.66,.2,3.17,3.08);

  // Courtyard: scored ochre panels over a grey dado; black directory and recessed bronze portal.
  for (const [x,w,h] of [[.88,4.84,0],[5.105,.79,0],[4.005,1.41,2.4]]) {
    box(ivory,x,h,-.16,w,3.17-h,.16);
    if (!h) box('plaster:#797776',x,0,-.066,w,1.41,.03);
    const n = Math.round(w/.46);
    for (let i=0;i<n;i++) for (let j=0;j<2;j++) {
      const u=x+w*((i+.5)/n-.5), y=1.41+j*.99;
      if (y<h) continue;
      box('concrete:#d1bfa2',u,y,-.066,w/n-.006,.982,.042);
      const p=(a,h)=>[u+a,y+h,-.042], ink='#ae9e84';
      if (!j && i%4===0) {
        b.quad(ink,p(-.167,.04),p(.14,.04),p(.022,.52),p(.003,.52));
        b.quad(ink,p(-.12,.956),p(.155,.956),p(.022,.52),p(.003,.52));
      } else for (let k=0;k<5;k++) {
        const r=.1+k*.16, a=k%2 ? -.021 : .034;
        if (!j && i%2) for(const s of pair)
          b.quad(ink,p(0,r),p(s*.16,r+.141),p(s*.17,r+.154),p(0,r+.04));
        else if (i%2) b.quad(ink,p(r*.4-.17,.04),p(r*.4-.132,.04),p(r*.4-.164,.925),p(r*.4-.19,.9));
        else b.quad(ink,p(-.166,r),p(.142,r+a),p(.15,r+a+.022),p(-.171,r+.065));
      }
    }
  }
  for (const s of pair) box(trim,4.02+.701*s,0,-.22,.047,2.4,.44);
  box(trim,4.02,2.36,-.22,1.45,.055,.44);
  box(coal,4.987,0,-.03,.433,1.4,.043);
  sign(4.85,1.317,-.006,.078,.073,'','←','transparent','#faf8ea');
  for (const [i,en,fa] of [[0,'GALLERY','گالری'],[1,'PLATFORM','پلتفرم'],[2,'RESTAURANT','رستوران']])
    sign(4.93,1.17-i*.119,-.006,.261,.094,fa,en,'transparent','#fffdf1');
  box('glass:#544948',4.65,0,-.81,.018,2.35,.96);
  for(const z of [-.333,-1.29]) box(trim,4.65,0,z,.03,2.35,.034);
  sign(4.636,2,-.81,.8,.075,'','RESTAURANT | CAFÉ','transparent','#fffdeb',-PI/2);
  sign(4.636,1.15,-.81,.16,.17,'','H','transparent','#fff2b1',-PI/2);
  box('#fff2b1',4.634,1.248,-.81,.003,.018,.13);
  b.floor(coal,4.02,-.29,1.29,.55,.004);
  for(let i=0;i<7;i++) b.floor('metal:#c8c0b4',4.02,-.08-i*.066,1.28,.013,.008);

  // White terrace fascia, open corner seam and the step-shaped sill against the stairs outside.
  box(ivory,-3.005,0,-.12,2.93,1.04,.24);
  box(ivory,-3.005,2.35,-.12,2.93,.82,.24);
  box(ivory,-4.49,2.35,-2.68,.22,1.02,4.88);
  b.quad(pane,[-4.47,1.04,-.11],[-1.54,1.04,-.11],[-1.54,2.35,-.11],[-4.47,2.35,-.11]);
  b.quad(pane,[-4.47,1.04,-.11],[-4.47,2.35,-.11],[-4.47,2.35,-5.12],[-4.47,1.04,-5.12]);
  box(ivory,-4.49,0,-1.31,.22,1.04,2.14);
  box(grey,-5.05,0,-1.19,.9,1.012,2.38);
  for(let i=0;i<9;i++) {
    const z=-2.533-i*.304, h=1.04+.149*(i+1);
    box(ivory,-4.49,0,z,.22,h,.304);
    box(grey,-5.05,0,z,.9,h-.023,.304);
  }
  box(ivory,-4.84,0,-5.21,.92,3.17,.18);
  for(const [x,z,u,v,n] of [[-3,-.075,2.94,0,23],[-4.47,-2.57,0,4.99,39]]) {
    box(dark,x,4.24,z,u+.04,.038,v+.04);
    for(let i=0;i<n;i++) box(trim,x+u*(i/n-.5),3.38,z+v*(i/n-.5),.021,.86,.023);
  }

  // Stripped pier and exposed west wall. Irregular edges on both render coats reveal the masonry.
  box(old,-1.35,0,-4.83,.36,3.17,2.86);
  box(old,-1.48,0,-.77,.38,3.17,1.08);
  box(ivory,-1.35,2.8,-2.355,.36,.37,2.09);
  box(ivory,-1.35,2.66,-7.23,.36,.51,1.94);
  for(const [x,z,s] of [[-1.35,-3.4,1],[-1.48,-1.31,-1]]) {
    const p=(i,t)=>[x+t*(.112+.03*sin(i*6.8)+.027*cos(i*2.7+t)),i*.072,z+s*(.031+.021*cos(i*2.1+t))];
    for(let i=0;i<39;i++) {
      b.quad(i%3?'concrete:#a9937e':'concrete:#b39d86',p(i,-1),p(i,1),p(i+1,1),p(i+1,-1));
      for(const t of pair) b.quad(grey,p(i,t),p(i+1,t),[x+.165*t,(i+1)*.072,z],[x+.164*t,i*.072,z]);
    }
  }
  for(const [x,z,w] of [[-1.54,-4.83,2.84],[-1.67,-.77,1.06]]) {
    box('concrete:#cbbfab',x,1.04,z,.044,2.12,w);
    for(let i=0;i<25;i++) box(grey,x,.947+.047*sin(i*26.8),z+w*((i+.5)/25-.5),.038,.14,w/25);
  }
  box('concrete:#978471',-1.158,0,-4.83,.035,1.225,2.844);
  box('plaster:#dccdb6',-1.135,1.21,-4.84,.086,1.59,2.71);
  box(ivory,-1.117,1.25,-4.84,.077,1.51,2.62);
  for(const [x,w] of [[-.27,1.64],[2.12,.32],[-3.75,1.48]]) for(let j=0;j<2;j++) {
    const edge=(i,s)=>[x+s*(w+.1*sin(i*.24+x+s)+.044*cos(i*3.1)+.025*sin(i*1.35)-j*.114)
      +(x===-.27 && s===-1 ? .46+.2*sin(i*.1)+.1*j : 0),i*.064,-8.183+j*.009];
    for(let i=0;i<42;i++) b.quad(j?'plaster:#c6a889':'concrete:#9c8777',edge(i,-1),edge(i,1),edge(i+1,1),edge(i+1,-1));
  }
  for(const x of [1.73,2.63]) {
    const h=x<2 ? .93 : 0;
    box(dark,x,h,-8.111,.174,2.7-h,.159);
    box('metal:#77675e',x,h,-8.024,.114,2.7-h,.027);
  }
  box(dark,2.18,1.29,-8.108,.82,.127,.144);

  // Lower plaster soffits stop at the iron beam across the old shallow brick vaults.
  box(ivory,0,2.66,-6.465,10.6,.51,4.13);
  box(ivory,-3.44,2.88,-2.32,3.8,.29,4.16);
  box(ivory,4.19,2.89,-2.32,2.22,.28,4.16);
  box('brick:#ba896b',.946,3.133,-2.3,4.27,.037,4.19);
  for(const x of [-1.055,.265,1.585,2.905]) box(dark,x,3.104,-2.26,.072,.054,4.04);
  box('metal:#595351',2.08,2.834,-4.238,6.45,.308,.162);
  box(dark,2.08,2.818,-4.238,6.45,.023,.264);
  box(coal,.97,2.995,-3.594,3.05,.05,.045);
  for(const x of [.265,1.585]) box(coal,x,3.045,-3.594,.042,.063,.045);
  for(const x of [.01,.97,1.93]) {
    b.disc(coal,x,-3.594,2.808,.037,.037,.187,10);
    b.disc(light,x,-3.594,2.803,.031,.031,.008,10);
  }
  for(const [x,y,z] of [[-.04,2.66,-5.055],[.01,2.66,-6.24],[.04,2.66,-7.59],[-3.78,2.66,-7.2],
    [-2,2.88,-3.6],[-3.93,2.88,-3.6],[-2,2.88,-1.14],[-3.93,2.88,-1.14],[4.19,2.89,-2.28],[.98,3.13,-1]])
    for(const s of pair) b.disc(light,x+.062*s,z, y-.011,.021,.021,.014,7);
  const elbow=[2.19,2.08,-5.79], head=[1.11,1.98,-6.24];
  for(const y of [1.8,2.13]) b.rod(ivory,[2.85,y,-5.49],elbow,.007,.007,5);
  b.rod(ivory,[2.85,1.8,-5.49],[2.85,2.13,-5.49],.01);
  b.rod(ivory,elbow,head,.012);
  b.rod(ivory,head,[1.09,1.94,-6.24],.048,.084,12);
  b.disc(light,1.09,-6.24,1.927,.08,.08,.017,12);

  // Service opening and rose-coloured slatted return, on a recessed brass kick.
  box(ivory,2.936,0,-6.42,.156,2.66,3.56);
  box(ivory,3.39,0,-4.78,.78,2.66,.28);
  box(ivory,5.16,0,-4.78,.3,2.66,.28);
  box(ivory,4.4,2.27,-4.78,1.235,.39,.28);
  box('metal:#c7b9a2',4.395,2.244,-4.782,1.234,.032,.311);
  for(const x of [3.785,5.005]) box('metal:#c7b9a2',x,0,-4.782,.036,2.25,.311);
  box('tile:#f6eee1',4.15,0,-5.78,2.3,2.66,.18);
  box('metal:#b0a698',4.15,0,-5.43,2.3,.91,.5);
  box('glow:#ffe3bc',4.39,2.455,-5.25,.78,.022,.09);
  for(const [x,z,w,d] of [[2.77,-3.43,.46,2.42],[3.26,-4.459,.52,.362]]) {
    box('metal:#b98b66',x,.002,z,w-.054,.24,d-.065);
    box('#aa625e',x,.231,z,w,.822,d);
    box(white,x,1.049,z,w+.032,d<1?.036:.04,d+.035);
    const n=Math.round(w/.055);
    for(let i=0;i<n;i++) box(rose,x+w*((i+.5)/n-.5),.235,z+d/2,.048,.816,.02);
  }
  for(let i=0;i<44;i++) box(rose,2.536,.235,-2.2475-.055*i,.019,.816,.048);

  // Areca by the broken jamb. Each arching rachis carries paired, drooping pinnae.
  const X=-.811, Z=-3.29, pot=[[.24,0]];
  for(let i=1;i<=38;i++) pot.push([i%2?.274:.266,i*.014]);
  b.lathe('stone:#a59f8b',X,Z,0,[...pot,[.236,.532],[.236,.48]],14);
  b.disc('#392b23',X,Z,.464,.237,.237,.024,14);
  for(let i=0;i<17;i++) {
    const angle=i*2.399, u=cos(angle), v=sin(angle), h=1.13+i*.099, span=.58+.47*sin(i*.77)**2;
    const green=['#35532a','#517432','#628435','#254c28'][i%4];
    const p=(t,s=0,drop=0)=>[X+u*(.058+span*t*t)+v*s, .48+(h-.48)*t+1.94*t*(1-t)-drop,
      Z+v*(.058+span*t*t)-u*s];
    b.rod('#796d3f',p(0),p(.39),.015,.009,5);
    for(let j=0;j<17;j++) {
      const a=.39+j*.035, w=.182*sin((j+2)*.164);
      b.quad(green,p(a,-.005),p(a,.005),p(a+.035,.005),p(a+.035,-.005));
      for(const s of pair) b.quad(green,p(a),p(a+.017),p(a+.048,w*s,w*.75),p(a+.045,w*s,w*.76));
    }
  }

  // Upholstered channels and the bent, stepped arm rails of the round-back chairs.
  function booth(x,z,w,s) {
    const hide='fabric:#513e36';
    box('#312722',x,.083,z,w,.31,.54);
    box(hide,x,.36,z,w,.097,.634);
    for(let i=0;i<6;i++) b.rod(hide,[x-w/2,.478+i*.087,z-.25*s],[x+w/2,.478+i*.087,z-.25*s],.05,.05,9);
  }
  booth(-.36,-7.866,1.94,1); booth(1.59,-7.866,1.94,1);
  booth(-3.075,-7.866,2.83,1); booth(-2.976,-.578,2.775,-1);
  function chair(x,z,dx,dz,blue=false) {
    const fabric=blue?'fabric:#075179':'fabric:#4b4937', tube=blue?'metal:#282c33':'metal:#706957';
    const p=(u,v,h)=>[x+dz*u+dx*v,h,z+dz*v-dx*u];
    const rail=(a,c)=>b.rod(tube,a,c,.012,.012,5);
    for(const s of pair) {
      const u=s*.231;
      rail(p(u,.193,.007),p(u,.193,.636));
      rail(p(u,-.19,.007),p(u,-.19,.52));
      rail(p(u,-.19,.52),p(u,-.071,.52));
      rail(p(u,-.071,.52),p(u,-.057,.636));
      rail(p(u,-.057,.636),p(u,.219,.636));
    }
    rail(p(-.241,.219,.636),p(.241,.219,.636));
    box(tube,x,.398,z,.46,.017,.46);
    box(fabric,x,.415,z,.452,.044,.452);
    b.rod(fabric,p(0,.162,.683),p(0,.205,.683),.171,.171,16);
  }
  function table(x,z,w=.94,d=.94) {
    b.lathe('metal:#8d7766',x,z,0,[[.228,0],[.143,.706],[.238,.722]],8);
    box(brass,x,.714,z,w,.032,d);
    box(white,x,.744,z,w-.014,.009,d-.014);
    const vein=i=>[x+w*(.022+.027*i+.02*sin(i*4.2)),.754,z+d*(i/12-.493)];
    for(let i=0;i<12;i++) {
      const a=vein(i), c=vein(i+1);
      b.quad('#b7ada5',a,c,[c[0]+.008,.754,c[2]],[a[0]+.003,.754,a[2]]);
    }
  }
  for(const z of [-3.09,-5.15]) {
    table(1,z);
    for(const s of pair) { chair(1+.616*s,z,s,0); chair(1,z+.616*s,0,s); }
  }
  for(const x of [-.44,2.3]) {
    table(x,-.64,.72,.69);
    for(const s of pair) chair(x+s*.534,-.64,s,0);
  }
  for(const [x,w] of [[-.39,1.61],[1.53,1.61],[-2.25,.85],[-3.84,1.45]]) {
    table(x,-7.44,w,.716);
    for(const u of w>1 ? [-.372,.372] : [0]) chair(x+u,-6.883,0,1);
  }
  for(const x of [-2.3,-3.75]) { table(x,-.982,.78,.76); chair(x,-1.54,0,-1); }
  for(const s of pair) {
    table(-3.09,-4.11+s*.443,.912,.884);
    for(const t of pair) chair(-3.09+.611*s,-4.11+.443*t,s,0,true);
    chair(-3.09,-4.11+1.069*s,0,s,true);
  }

  // Low red patterned rug beneath the blue six, seen through the hacked-out opening.
  const rust='fabric:#9f3921', navy='fabric:#263343', sand='fabric:#cc944e';
  for(const [i,key] of [sand,rust,navy,rust,sand,rust].entries())
    b.floor(key,-3.09,-4.11,2.15-i*.082,3.48-i*.082,.004+i*.001);
  function knot(x,z,r,key,y) {
    b.quad(key,[x-r,y,z],[x,y,z-r],[x+r,y,z],[x,y,z+r]);
  }
  for(const s of pair) {
    for(let i=0;i<26;i++) knot(-3.09+s*.96,-5.61+i*.12,.047,i%2?sand:rust,.01);
    for(let i=0;i<15;i++) knot(-3.93+i*.12,-4.11+s*1.63,.045,i%2?sand:rust,.01);
  }
  for(let i=-3;i<=3;i++) for(let j=-6;j<=6;j++) {
    const x=-3.09+.222*i,z=-4.11+j*.222;
    knot(x,z,.098,navy,.011); knot(x,z,.053,(i+j)%2?sand:rust,.012);
  }
  // Dining extension set for service; leave the central pair bare as in Flavor-1.
  for (const [x,z] of [[-3.09,-4.52],[-3.09,-3.7],[-2.3,-.98],[-3.75,-.98]]) {
    const blue=z<-2;
    b.lathe('glass:#d4eeee',x,z,.754,[[.039,0],[.039,.102],[.021,.132],[.025,.16]],9);
    b.disc('glass:#92babd',x,z,.759,.035,.035,.064,8);
    for(let i=0;i<5;i++) {
      const u=.064*cos(i*2.4),v=.064*sin(i*2.4),y=1.016+.033*sin(i*3.7);
      b.rod('#52672c',[x-u*.31,.762,z-v*.31],[x+u,y,z+v],.003,.003,3);
      b.lathe(blue?'#f08125':'#a92645',x+u,z+v,y,[[0,0],[.033,.039],[0,.031]],5);
    }
    for(const s of pair) {
      const a=x+(blue?s*.27:0), c=z+(blue?0:s*.224);
      b.floor('fabric:#ede4cf',a,c,blue?.315:.43,blue?.43:.292,.756);
      b.lathe(white,a,c,.758,[[.074,0],[.109,.016],[.09,.016],[0,.006]],10);
      box('fabric:#fff9ef',a,.778,c,.125,.015,.103);
      for(const t of pair) box('metal:#c2beb6',a+(blue?0:t*.14),.757,c+(blue?t*.14:0),blue?.18:.016,.006,blue?.016:.18);
    }
  }
}
