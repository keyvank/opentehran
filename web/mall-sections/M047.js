// Balad, Arg Tajrish, poi_photo-351812, @marco_polo.ir, 11 June 2021: lower right of the atrium view.
export const section = {
  title: 'LC Waikiki · atrium-level retail bays', fa: 'ویترین و ورودی ال‌سی وایکیکی در همکف ارگ',
  photos: ['https://cdn.balad.ir/crowd-images/all/original/ei_1624783630972.jpg'],
  observed: 'Blue Latin lettering over the lower opening, a dark pier and tall fashion portrait on its left, a red hanging 50, pale grooved wall bays, densely hung garments, a yellow rail and a low open shelf unit.',
  estimated: 'The photo cuts off the right side. This study stops at the amber return. Depth, dimensions and stock are approximate; the portrait is reduced to colour planes and only the legible sale number is shown.',
  camera: [.78, 1.65, 5.04], target: [-.08, 1.98, -.08]
};

export function draw(b, sign) {
  const box = (...args) => b.box(...args);
  const panel = (key,x,y,z,w,h) => b.quad(key,[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]);
  const satin = 'metal:#d3bda1', enamel = 'metal:#f3e5cd', graphite = 'metal:#282631', lamp = 'glow:#ffeac4';
  // From the concourse's stone grid and dark inlay over the flush sill to honey-coloured boards.
  box('stone:#80746f',0,-.11,3.8,16,.106,8.4);
  for (let i=-8;i<8;i++) for (let j=0;j<8;j++)
    b.floor((i+j)%3 ? 'stone:#d2c3b4' : 'stone:#cbbcb0',i+.5,j+.5,.996,.996,0);
  for (const z of [.07,.8]) b.floor('stone:#594341',0,z,16,z<.2 ? .14 : .066,.006);
  box('wood:#885d3a',2.24,-.1,-2.4,6.8,.097,4.8);
  for (let j=0;j<24;j++) for (let i=0;i<5;i++)
    b.floor(['wood:#cb9354','wood:#dea966','wood:#d49d60'][(i+j*2)%3],-.48+i*1.36,-.1-j*.2,1.357,.197,0);
  box(satin,1.06,0,.005,4.42,.012,.05);
  box('plaster:#d6c6b8',0,4.04,1.7,16,.45,3.8);
  box('plaster:#f3d09e',2.24,3.78,-2.47,6.8,.35,4.6);
  const spot = (x,y,z) => {
    b.disc(graphite,x,z,y-.016,.093,.093,.018,12);
    b.disc(lamp,x,z,y-.02,.071,.071,.006,12);
  };
  for (let i=-5;i<=5;i++) spot(i*1.23,4.04,.35+.025*i*i);
  for (let i=0;i<5;i++) for (let j=0;j<3;j++) spot(-.6+i*1.38,3.78,-.89-j*1.58);
  for (const x of [.09,2.85]) {
    box(satin,x,3.758,-2.47,.48,.024,.48);
    for (let i=0;i<9;i++) box(graphite,x,3.753,-2.646+.044*i,.405,.009,.023);
  }

  // The wall-sized profile under glass, built as bands across the print rather than a standing figure.
  box('plaster:#85695e',-4.95,0,-.18,6.1,4.04,.22);
  const print = (ink,z,rows) => {
    const p = (i,j) => [rows[i][j],rows[i][0],z];
    for (let i=1;i<rows.length;i++) b.quad(ink,p(i-1,1),p(i-1,2),p(i,2),p(i,1));
  };
  for (let i=0;i<7;i++) {
    const w=.61-i*.056, x=-2.54;
    print(['#8b7061','#907765','#977f6b','#a18a74','#b09780','#bea78b','#d9c6a9'][i],-.068+i*.001,
      [[.08,x-w*.62,x+w*.62],[.27,x-w,x+w],[.86-.089*i,x-w*.7,x+w*.7]]);
  }
  print('#50403c',-.064,[[0,-4.18,-3.22],[.9,-4.12,-3.24]]);
  print('#b88066',-.06,[[2.96,-3.98,-3.5],[3.22,-4.06,-3.51],[3.26,-4.28,-3.56],[3.45,-4.32,-3.52],[3.47,-4.4,-3.52],[3.6,-4.31,-3.48],[3.91,-4.25,-3.62]]);
  print('#915d4e',-.056,[[3,-3.96,-3.54],[3.23,-4.04,-3.49],[3.54,-3.71,-3.48]]);
  print('#382f34',-.054,[[3.48,-3.71,-3.57],[3.62,-3.92,-3.43],[3.79,-4.05,-3.4],[3.83,-4.31,-3.41],[4.03,-4.23,-3.58]]);
  print('#543932',-.053,[[3.58,-4.29,-4.19],[3.63,-4.28,-4.1]]);
  print('#20212a',-.049,[[.54,-4.26,-3],[1.68,-4.22,-3.09],[2.65,-4.17,-3.01],[2.93,-4.12,-3.14],[3.14,-3.88,-3.5],[3.22,-3.82,-3.62]]);
  print('#36333c',-.045,[[.68,-3.42,-3.08],[1.57,-3.5,-3.02],[2.62,-3.52,-3.02],[2.92,-3.41,-3.16]]);
  print('#a08a78',-.04,[[2.17,-3.51,-3.03],[2.32,-3.51,-3.03]]);
  print('#292834',-.039,[[1.04,-3.51,-3.35],[1.68,-3.49,-3.4],[2.16,-3.41,-3.14]]);
  print('#514956',-.037,[[.75,-4.24,-4.21],[2.58,-4.15,-4.12]]);
  print('#554952',-.038,[[2.44,-4.14,-4.09],[3.04,-3.97,-3.88],[3.19,-3.84,-3.78]]);
  panel('glass:#ae918a',-3.52,0,.004,3.26,4.04);
  box(graphite,-4.95,0,-.025,6.1,.092,.135);
  box(lamp,-2.54,.092,-.005,.42,.009,.017);
  box(graphite,-1.52,0,-.185,.76,4.04,.45);
  box('plaster:#d99550',5.64,0,-.13,4.72,4.04,.19);
  panel('glass:#f3c583',5.64,0,.004,4.72,4.04);
  box(satin,5.64,0,-.005,4.72,.045,.112);
  for (const x of [-5.16,-1.92,-1.14,3.28]) box(satin,x,0,.02,.034,4.04,.086);
  box('plaster:#efc591',1.07,3.39,-.21,4.4,.65,.41);
  box(satin,1.07,3.37,-.19,4.4,.022,.43);
  for (const x of [-.03,1.07,2.17]) box('metal:#c09f80',x,3.39,0,.007,.65,.012);

  // Raised LC Waikiki channel letters. Mitre each stroke across the face and return both edges to the fascia.
  function stroke(path) {
    const normal = (i,j) => {
      const dx=path[j][0]-path[i][0], dy=path[j][1]-path[i][1], d=Math.hypot(dx,dy);
      return [-dy/d,dx/d];
    };
    const edge = (i,r,z) => {
      const [x,y]=path[i], a=normal(Math.max(i-1,0),Math.max(i,1)), j=Math.min(i,path.length-2), c=normal(j,j+1);
      const m=r/(1+a[0]*c[0]+a[1]*c[1]);
      return [-.67+x*.46+(a[0]+c[0])*m,3.47+y*.46+(a[1]+c[1])*m,z];
    };
    for (let i=1;i<path.length;i++) {
      for (const [r,z,k] of [[.06,.068,'glow:#a5baff'],[.047,.073,'glow:#1036ee']])
        b.quad(k,edge(i-1,r,z),edge(i,r,z),edge(i,-r,z),edge(i-1,-r,z));
      for (const r of [-.06,.06]) b.quad('metal:#4052c3',edge(i-1,r,0),edge(i,r,0),edge(i,r,.068),edge(i-1,r,.068));
    }
    for (const i of [0,path.length-1]) b.quad('metal:#4052c3',edge(i,-.06,0),edge(i,.06,0),edge(i,.06,.068),edge(i,-.06,.068));
  }
  stroke([[0,1],[0,.1],[.56,.1]]);
  stroke(Array.from({length:17},(_,i)=>[1.16+.38*Math.cos(.64+i*.313),.51+.425*Math.sin(.64+i*.313)]));
  stroke([[2,1],[2.25,.1],[2.32,.1],[2.6,.91],[2.67,.91],[2.94,.1],[3.01,.1],[3.26,1]]);
  stroke([[3.57,.82],[3.68,.91],[3.91,.94],[4.08,.87],[4.15,.72],[4.15,.04]]);
  stroke([[4.14,.59],[3.81,.53],[3.62,.45],[3.57,.32],[3.6,.19],[3.71,.1],[3.87,.08],[4,.15]]);
  for (const x of [4.57,5.97,7.37]) stroke([[x,0],[x,1]]);
  for (const x of [4.99,6.39]) {
    stroke([[x,0],[x,1]]); stroke([[x,.44],[x+.56,.98]]); stroke([[x+.22,.62],[x+.63,.04]]);
  }

  // Ivory slatwall, cantilever rails and garment groups. Coordinates on each hanger turn with the cloth.
  box('plaster:#f7d8ac',2.24,0,-4.7,6.8,3.8,.2);
  for (const x of [-1.22,5.7]) box('plaster:#dbb37e',x,0,-2.43,.15,3.8,4.54);
  for (let j=0;j<24;j++) panel('wood:#bd9569',2.24,.15+j*.15,-4.59,6.74,.014);
  const clothes = ['#d85d38','#833041','#f5cca0','#273049','#d2a580','#fff0c4','#ac3942','#567380','#e5b048','#463048'];
  const rail = (x,y,z,w) => b.rod(satin,[x-w/2,y,z],[x+w/2,y,z],.019,.019,8);
  function shirt(x,y,z,color,len,turn,stripe) {
    const u=Math.cos(turn), v=Math.sin(turn), k='fabric:'+color;
    const p=(a,h,d=0)=>[x+a*u-d*v,y-h,z+a*v+d*u];
    box(graphite,x,y-.107,z,.012,.12,.012);
    for (const s of [-1,1]) {
      b.quad('wood:#87552d',p(0,.045),p(.18*s,.13),p(.18*s,.15),p(0,.065));
      b.quad(k,p(.055*s,.085),p(.18*s,.136),p(.17*s,.25,.04),p(0,.24,.055));
      b.quad(k,p(.18*s,.136),p(.265*s,.32),p(.194*s,.37,.025),p(.142*s,.18,.036));
      b.quad(k,p(0,.24,.055),p(.17*s,.25,.04),p(.18*s,.47,.03),p(0,.47,.054));
      b.quad(k,p(0,.47,.054),p(.18*s,.47,.03),p(.205*s,len,.012),p(0,len,.072));
      b.quad(k,p(.17*s,.25,.04),p(.17*s,.25,-.016),p(.205*s,len,-.02),p(.205*s,len,.012));
      b.quad(k,p(0,.24,.055),p(.055*s,.085),p(0,.125,.02),p(0,.19,.045));
      if (stripe) for (const h of [.32,.39]) b.quad('fabric:#f6e1ba',p(0,h,.06),p(.173*s,h,.042),p(.175*s,h+.033,.042),p(0,h+.033,.06));
    }
  }
  for (let i=0;i<=4;i++) {
    const x=-1.14+i*1.68;
    box('wood:#efd2a8',x,0,-4.44,.084,3.78,.31);
    if (i===4) break;
    box('wood:#e5bc89',x+.84,.06,-4.25,1.58,.1,.7);
    box('wood:#ebc99a',x+.84,2.58,-4.35,1.58,.06,.5);
    box(lamp,x+.84,2.56,-4.22,1.51,.024,.045);
    for (const y of [1.25,2.43]) {
      rail(x+.84,y,-4.14,1.59);
      for (const dx of [.11,1.57]) box(satin,x+dx,y-.02,-4.36,.032,.04,.47);
      for (let j=0;j<10;j++) shirt(x+.21+j*.14,y,-4.14,clothes[(i*4+j+(y>2?2:0))%10],
        .77+.07*((i+j)%5),j%5===0 ? .85 : 1.32,(j+i)%3===0);
    }
  }
  function shadow(x,z,w) {
    b.floor('wood:#ad7542',x,z,w+.19,.75,.004);
    b.floor('wood:#805330',x,z,w,.53,.007);
  }
  for (const [x,z,h] of [[-.49,-1.12,2.04],[1.72,-2.2,1.56]]) {
    shadow(x,z,1.04);
    rail(x,h,z,1.02);
    for (const dx of [-.5,.5]) {
      box(enamel,x+dx,0,z,.045,.045,.59);
      box(enamel,x+dx,.04,z,.037,h-.02,.04);
    }
    for (let i=0;i<9;i++) shirt(x-.395+.102*i,h,z,x<0?clothes[i]:['#fed68a','#edb955','#ffebac'][i%3],
      h-.77+((i*3)%5)*.069,i===0 ? .92 : 1.22+.07*(i%3),i%4===0);
    box(enamel,x,.125,z,.98,.04,.49);
    for (let i=0;i<5;i++) box('fabric:'+clothes[i+1],x,.165+i*.053,z,.5,.051,.37);
  }
  // Tiered white island, folded stock and a line of caps.
  shadow(2.77,-.88,1.36);
  for (const x of [2.12,3.42]) for (const z of [-1.11,-.65]) box(enamel,x,0,z,.03,1.4,.03);
  for (let i=0;i<5;i++) {
    const y=.09+.32*i;
    box(enamel,2.77,y,-.88,1.36,.032,.52);
    for (let j=0;j<4;j++) {
      const x=2.31+j*.307;
      if (i<4) {
        for (let t=0;t<3+(j+i)%2;t++) {
          const k='fabric:'+clothes[(j*3+i*2+Math.floor(t/2))%10], a=x+.012*(t%2), h=y+.033+t*.057;
          box(k,a,h,-.855,.268,.055,.34);
          b.rod(k,[a-.132,h+.027,-.688],[a+.132,h+.027,-.688],.027,.027,6);
        }
      } else {
        const k='fabric:'+clothes[3+j*2];
        b.lathe(k,x,-.89,y+.032,[[.112,0],[.109,.075],[.085,.116],[.033,.143],[.005,.148]],12,1.08);
        b.disc(k,x,-.777,y+.033,.107,.099,.009,12);
      }
    }
  }
  for (const x of [2.31,2.75]) box(satin,x,3.16,-.88,.008,.62,.008);
  box('fabric:#bc1523',2.53,2.32,-.88,.54,.85,.021);
  for (const y of [2.35,3.13]) panel('#ffb183',2.53,y,-.865,.48,.008);
  sign(2.53,2.74,-.86,.51,.5,'','50','transparent','#fff5dc');
}
