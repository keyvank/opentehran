// CafeYab: 1--503 looks down the veranda; 5--321, 2--500 and 3--397 are table details.
export const venue = {
  name: 'Paprika House', fa: 'خانه پاپریکا',
  photos: ['https://www.cafeyab.com/guide/paprika-house'],
  observed: 'CafeYab names خانه پاپریکا at No. 9, Mohammadi at Afshar, off Nejatollahi, Tehran; the roster point is on Afshar, about 55 m north of the listing pin. The garden view shows stone piers and dark transomed glazing, a wired plaster soffit with a stepped bowl light, paired black pipes, pale square paving, ivory diamond-shell chairs on wood legs, trees and dark tubs. Close views show black lattice seating, a black table and a coloured stacking game.',
  estimated: 'From the 2021 listing. Dimensions scaled from the seats. The public walk starts in the veranda; no street elevation or legible sign shown. Opening the near bay, placing the black table inside, the extent of the room and garden, far sunshade and planting layout are inferred.',
  width: 6.4, depth: 7.5, entry: -1.05, eye: [-.8,-.52,.012], aim: [-.8,-5.7],
  solids: [
    [-2.75,-3.75,.45,3.75], [0,-7.43,3.2,.07], [3.13,-3.75,.07,3.75],
    [1.54,-.1,1.66,.1], [1.54,-3.4,1.66,.1], [0,-2.49,.12,.81],
    [1.67,-1.77,.47,1.16], [-2.13,-4.47,.15,.13],
    [-1.58,-4.74,.44,.43], [-1.59,-4.14,.3,.28], [-1.62,-5.34,.3,.28],
    [-1.01,-4.86,.28,.3], [.73,-6.05,.95,.42], [.26,-7.03,2.79,.32],
  ],
};

export function draw(b, sign) {
  const { cos, sin, PI } = Math, iron = 'metal:#26252a', beech = 'wood:#cd9664';
  const cream = '#fff4d4', lime = 'stone:#ddc8ad', chalk = 'plaster:#f3e7d2';
  const rod = (k,a,c,r,s=r,n=6) => b.rod(k,a,c,r,s,n);
  b.box('concrete:#978778',0,-.16,-3.75,6.4,.155,7.5);
  b.floor('#58402b',-2.75,-3.75,.9,7.5,0);
  const stones = ['#d3bda5','#d8c8b7','#ddc9b2','#ccbbaa','#e7d6bf'];
  for (let i=0; i<11; i++) for (let j=0; j<15; j++)
    b.floor('stone:'+stones[(i*7+j*j+3*j+i*j)%5],-2.05+i*.5,-.25-j*.5,.495,.495,0);
  b.box('plaster:#c4b095',-3.13,0,-3.75,.14,1.94,7.5);
  b.box('plaster:#303135',0,0,-7.43,6.12,2.49,.14);
  b.box('concrete:#514f48',0,2.49,-7.41,6.18,.065,.18);
  b.box(chalk,3.13,0,-3.75,.14,2.55,7.5);
  b.box(chalk,3.13,2.55,-2.52,.14,.58,5.04);
  b.box(chalk,.46,3.13,-2.52,5.48,.21,5.04);
  b.box('stone:#b9a489',-2.263,3.118,-2.52,.034,.012,5.04);
  for (const z of [-.1,-3.4]) {
    b.box(lime,1.47,.114,z,3.18,3.016,.2);
    b.box('stone:#887667',1.47,0,z,3.18,.114,.2);
  }
  b.box('stone:#887667',3.055,0,-1.75,.012,.114,3.1);
  // Two reveals seen edge-on at the right of the photograph.
  b.box(lime,0,.114,-2.28,.24,3.016,.24);
  b.box('stone:#887667',0,0,-2.28,.25,.114,.24);
  for (const z of [-.1,-2.28,-3.4]) for (let i=1; i<=6; i++)
    b.box('#b49c82',-.122,i*.47,z,.005,.006,z===-2.28?.24:.2);
  const pane = (a,c,y,h) => b.quad('glass:#94a19c',[0,y,a],[0,y,c],[0,y+h,c],[0,y+h,a]);
  for (const [a,c] of [[-.2,-2.16],[-2.4,-3.3]]) {
    for (const z of [a-.031,c+.031]) b.box(iron,0,0,z,.112,3.13,.062);
    for (const y of [2.35,3.05]) b.box(iron,0,y,(a+c)/2,.114,.08,a-c-.12);
    pane(a-.06,c+.06,2.43,.62);
  }
  b.box(iron,0,0,-1.645,.112,2.35,.066);
  for (const [a,c] of [[-1.678,-2.1],[-2.46,-3.24]]) {
    pane(a,c,.148,2.205);
    b.box(iron,0,0,(a+c)/2,.12,.15,a-c);
    b.box('metal:#684f3f',-.065,.132,(a+c)/2,.012,.014,a-c);
  }
  b.box(iron,-.071,.904,-1.645,.026,.26,.03);
  b.box('metal:#bfae93',-.091,1.08,-1.574,.04,.027,.175);

  // Cast-iron riser and offset downpipe with socket collars.
  const post = (x,r,y,h) => b.disc(iron,x,-4.47,y,r,r,h,12);
  post(-2.055,.061,0,3.13); post(-2.19,.053,.02,2.96);
  for (const y of [.052,2.895]) {
    post(-2.19,.059,y,.043); post(-2.055,.067,y,.043);
    b.box(iron,-2.12,y,-4.47,.14,.037,.113);
  }
  rod(iron,[-2.19,2.98,-4.47],[-2.135,3.06,-4.47],.053);
  rod(iron,[-2.135,3.06,-4.47],[-2.055,3.09,-4.47],.053);
  rod(iron,[-2.06,3,-4.47],[-1.92,3.045,-4.47],.047,.063);
  rod(iron,[-1.92,3.045,-4.47],[-1.87,3.13,-4.47],.063,.041);
  const loop = [[-2.054,.76,-4.42],[-2,.719,-4.39],[-2.045,.583,-4.391],[-2.05,.569,-4.414]];
  for (let i=0; i<3; i++) rod('#d3ccc2',loop[i],loop[i+1],.011);
  const cable = [[-2.055,3.09,-4.47],[-1.88,3.109,-3.19],[-.32,3.109,-3.07],[-.11,3.094,-3.34]];
  for (let i=0; i<3; i++) rod(iron,cable[i],cable[i+1],.008);
  for (const [x,z] of [[-1.97,-3.85],[-1.88,-3.19],[-1.12,-3.13],[-.32,-3.07]])
    b.box(iron,x,3.093,z,.023,.037,.03);
  b.box('metal:#ccc2a8',-1.56,3.061,-3.165,.125,.069,.094);
  const brass = 'metal:#756339';
  b.lathe(brass,-.94,-3.7,3.058,[[.096,0],[.117,.012],[.123,.042],[.132,.047],[.13,.072]],20);
  b.lathe('glow:#fff3ce',-.94,-3.7,2.999,[[.02,0],[.067,.011],[.1,.033],[.109,.064]],20);
  b.lathe(brass,-.94,-3.7,2.954,[[.006,0],[.009,.03],[.025,.037],[.022,.05]],10);
  rod(iron,[-2.055,2.99,-4.47],[-2.09,2.99,-5.045],.006);
  rod(iron,[-2.09,2.99,-5.045],[-.07,2.96,-5.05],.006);
  rod(iron,[-.07,2.96,-5.05],[.21,3.13,-5.01],.006);

  // The tub chairs flare into a continuous rising rim. Each row shifts half a diamond.
  function chair(x,z,t,kind) {
    const p = (u,h,v) => [x+u*cos(t)+v*sin(t),h,z+v*cos(t)-u*sin(t)];
    for (const i of [-1,1]) for (const j of [-1,1]) {
      rod(beech,p(i*.207,.004,j*.199),p(i*.134,.432,j*.13),.014,.024);
      rod(iron,p(i*.183,.143,j*.177),p(-i*.143,.389,j*.132),.004,.004,4);
    }
    if (kind==='shell') {
      const profile = [[-.237,.443,1],[-.08,.416,1],[.12,.433,.9],[.186,.49,.79],
        [.18,.57,.72],[.192,.663,.84],[.255,.768,.98],[.28,.79,.9]];
      const pt = (k,u) => {
        const [v,h,w] = profile[k];
        return p(.221*u*w,h+(k<4?.034:-.021)*u*u,v-(k<3?.01:.08)*u*u);
      };
      for (let i=-4; i<4; i++) for (let k=1; k<profile.length; k++)
        b.quad('#e5dfcd',pt(k-1,i/4),pt(k-1,(i+1)/4),pt(k,(i+1)/4),pt(k,i/4));
      return;
    }
    const n = kind===cream?11:8, rows = kind===cream?6:4;
    b.lathe(kind,x,z,.416,[[0,0],[.17,0],[.21,.023],[.203,.039],[0,.032]],16);
    const mesh = (i,j) => {
      const f=i/n, a=f*2.37, h=j/rows, r=.197+.102*h;
      return p(sin(a)*r,.45+h*(.007+.338*(1-f*f)),cos(a)*r+.024*h);
    };
    for (let i=-n; i<n; i++) {
      rod(kind,mesh(i,rows),mesh(i+1,rows),.014);
      for (let j=0; j<rows; j++) {
        const d=(i+j)&1;
        rod(kind,mesh(i+d,j),mesh(i+1-d,j+1),.006,.006,4);
      }
    }
    for (const i of [-n,n]) rod(kind,mesh(i,0),mesh(i,rows),.011);
  }
  function table(x,z,w,d,top,leg) {
    b.box(iron,x,.701,z,w-.027,.025,d-.027);
    b.box(top,x,.726,z,w,.03,d);
    for (const i of [-1,1]) for (const j of [-1,1])
      rod(leg,[x+i*(w/2-.03),0,z+j*(d/2-.03)],[x+i*(w/2-.125),.715,z+j*(d/2-.125)],.018,.032,8);
  }
  table(-1.58,-4.74,.88,.84,'#e6e2d5',beech);
  chair(-1.59,-4.14,.025,cream); chair(-1.62,-5.34,PI-.07,cream);
  chair(-1.01,-4.86,1.69,cream);
  table(.73,-6.05,.82,.79,'#967253',beech);
  chair(.105,-6.05,-1.48,'shell'); chair(1.37,-6.03,1.63,'shell');
  rod(iron,[.73,.756,-6.05],[.73,2.49,-6.05],.021);
  b.lathe('fabric:#dce1cd',.73,-6.05,2.04,[[1.19,0],[1.19,.076],[.47,.291],[0,.428]],8);
  for (let i=0; i<8; i++) rod(iron,[.73,2.38,-6.05],[.73+1.18*cos(i*PI/4),2.108,-6.05+1.18*sin(i*PI/4)],.012);

  // Table in the close-ups: stack of pale blocks with only the ends painted.
  table(1.67,-1.77,.89,1.23,'#262832',iron);
  chair(1.67,-.91,0,iron); chair(1.67,-2.63,PI,iron);
  const ends = ['#398a26','#cb4524','#196dae','#de7823'];
  const paint = ['2-3','---','-20','10-','12-','--0','002','---','1-3','---','1-1','---','32-','--0','---','-3-','---','1--'];
  for (let j=0; j<18; j++) for (let i=-1; i<=1; i++) {
    if (!i && (j===10 || j===14)) continue;
    const h=.756+j*.017, r=i*.03, offset=.003*sin(i+2*j), side=j%2;
    const x=1.46+(side?offset:r), z=-1.72+(side?r:offset);
    b.box('wood:#edc399',x,h,z,side?.09:.029,.0167,side?.029:.09);
    const cap=ends[paint[j][i+1]];
    if (cap) for (const dir of [-1,1]) {
      const end=(u,y)=>side?[x+dir*.0454,h+y,z+u]:[x+u,h+y,z+dir*.0454];
      b.quad(cap,end(-.014,0),end(.014,0),end(.014,.016),end(-.014,.016));
    }
  }
  b.disc('#faf6ef',1.65,-1.42,.756,.081,.081,.009,14);
  b.lathe('#fffaf4',1.65,-1.42,.765,[[.035,0],[.054,.024],[.056,.071],[.051,.071],[.05,.06]],14);
  b.disc('#ad5c2a',1.65,-1.42,.823,.051,.051,.004,12);
  for (let i=0; i<5; i++)
    b.disc('#fff1cf',1.65,-1.397-.009*i,.827,.007+.005*i,.004,.001,8);
  const handle = i => [1.617-.053*sin(i*PI/6),.798+.027*cos(i*PI/6),-1.42];
  for (let i=0; i<6; i++) rod('#fffaf4',handle(i),handle(i+1),.006);
  b.lathe('#54737e',1.86,-1.54,.756,[[0,.003],[.066,.003],[.1,.021],[.068,.011],[0,.011]],16);
  for (const [k,h,d] of [['#67381e',.767,.008],['#fff2dc',.775,.038]]) {
    const slice=[[1.815,-1.54],[1.895,-1.574],[1.895,-1.506]];
    const p=(i,t)=>[slice[i%3][0],h+t,slice[i%3][1]];
    for (let i=0; i<3; i++) b.quad(k,p(i,0),p(i+1,0),p(i+1,d),p(i,d));
    b.quad(k,p(0,d),p(1,d),p(2,d),[1.855,h+d,-1.523]);
  }
  b.disc('#b95f25',1.86,-1.54,.813,.009,.009,.002,8);
  b.disc('#151414',1.53,-2.14,.756,.043,.043,.145,10);
  rod(iron,[1.52,.9,-2.14],[1.492,.99,-2.14],.004);

  // Garden: spreading fork over the table, hedge in the soil strip and clipped shrubs in tubs.
  const bark='wood:#694228', leaves=['#1b2c14','#324918','#697e2b','#445522','#9daa43'];
  function crown(base,x,y,z,r,n) {
    const sx=Math.min(1,(3.18-Math.abs(x))/(1.47*r)), sz=Math.min(1,(-z-.01)/(1.47*r),(7.48+z)/(1.47*r));
    rod(bark,base,[x,y,z],r*.07,.014);
    for (let i=0; i<n; i++) {
      const a=i*2.4+x+y, s=r*(.55+.28*cos(1.71*i));
      const u=x+sx*s*cos(a), h=y+r*(1.34*i/n-.65), v=z+sz*s*sin(a);
      b.quad('#514425',[x-.009,y-.009,z],[x+.009,y+.009,z],[u+.003,h+.003,v],[u-.003,h-.003,v]);
      for (let j=0; j<10; j++) {
        const t=a+j*2.4, l=r*(.46+.115*sin(j+i)), dx=l*sx*cos(t), dz=l*sz*sin(t);
        const dy=l*(.69*cos(j*2.1+i)-.19), k=(j+2*i)%5;
        b.quad(leaves[k],[u,h,v],[u+.44*dx-.31*dz,h+.52*dy+.052,v+.44*dz+.31*dx],
          [u+dx,h+dy,v+dz],[u+.48*dx+.31*dz,h+.51*dy+.018,v+.48*dz-.31*dx]);
      }
    }
  }
  for (let j=0; j<6; j++) {
    const z=-.67-j*.89;
    crown([-2.88,0,z],-2.67,.6+j%2*.13,z,.56,13);
    crown([-2.63,0,z],-2.63-.15*sin(j),1.48+j%3*.21,z,.69,17);
    if (j>2) crown([-2.72,.05,z],-2.79,2.62+.15*cos(j),z,.63,16);
  }
  const fork = [-2.15,1.23,-5.65], elbow = [-1.3,1.855,-5.75];
  rod(bark,[-2.66,0,-5.12],fork,.089,.056,8);
  rod(bark,fork,elbow,.059,.037);
  rod(bark,fork,[-2.12,2.54,-5.44],.047,.02);
  for (const [x,y,z] of [[-2.13,2.43,-5.85],[-1.7,2.91,-5.72],[-1.42,2.24,-5.87],
    [-.86,2.66,-5.79],[-.58,2.09,-5.88],[-.17,3.01,-5.78],[.12,1.83,-5.81]])
    crown(x< -1.58?fork:elbow,x,y,z,.67,17);
  for (const [x,y] of [[-2.01,1.29],[-1.17,1.82],[-.4,1.11],[.19,1.55],[1.86,1.75],[2.65,1.22]]) {
    b.lathe('#373532',x,-6.97,0,[[.237,0],[.32,.42],[.34,.42],[.34,.47]],4);
    b.disc('#2e2418',x,-6.97,.45,.32,.32,.015,4);
    crown([x,.46,-6.97],x,y,-6.96,.571,16);
  }
}
