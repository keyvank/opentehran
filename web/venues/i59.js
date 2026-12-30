// CafeYab item 374, photograph item-5851b33129808.jpg (587 × 392, 1395/9/25).
export const venue = {
  name: 'Ba Kolah Cafe', fa: 'کافه با کلاه',
  photos: ['https://www.cafeyab.com/guide/ba-kolah-cafe'],
  observed: 'CafeYab places Ba Kolah on South Mofatteh in Tehran, 26 m from the بکلاه pin. The lettering reads کافه با کلاه. Horizontal knotty boards, white cutout at right, black head and deep jambs, finely striped two-part glass at left. Beyond: ochre walls with narrow dark frames, bell lights, high right shelf, suspended bottle rack on the left, twin ceiling lights and a ribbed amber pendant.',
  estimated: 'The 2016 view cuts off the top of the emblem and the lower shop. Scale from the right opening, sign lights, vertical screen, open door leaf, floor, room depth, lower counter and seating beneath the shelf are inferred. Current fit-out unknown.',
  width: 5.5, depth: 8.5, entry: 1.58,
  eye: [.09, 3.88, .21], aim: [0, -.5],
  solids: [
    [-2.67,-4.25,.08,4.25], [2.67,-4.25,.08,4.25], [0,-8.42,2.59,.08],
    [-.82,-.145,1.77,.145], [2.4,-.145,.19,.145], [2.39,-.87,.2,.58],
    [-1.34,-2.83,1.25,.41], [-.43,-4.95,.34,1.71], [-1.34,-8.06,1.25,.28],
    [2.15,-3.6,.36,.83], [2.15,-5.95,.36,.83],
  ],
};

const iron = 'metal:#231e1a', black = 'wood:#231813', brass = 'metal:#b28a52';
const oak = 'wood:#714524', light = 'glow:#ffd697', glass = 'glass:#bfaa89';

// The two repeated angular ka-alef shapes, dots and sweeping negative space
// of the mark are cut reliefs. Each section gives the two edges of a stroke
// in the photograph's elevation, at 9 mm per unit.
function lettering(b) {
  function stroke(rows, offset = 0, z = .202) {
    const point = (x, y, d) => [(x + offset - 245) * .009, 4.462 - y * .009, d];
    let prev;
    for (const [x,y,u,v] of rows) {
      const p = [point(x,y,z),point(u,v,z),point(u,v,.16),point(x,y,.16)];
      if (!prev) b.quad('#d2b88a', ...p);
      else for (const i of [0,1,3]) {
        const j = (i+1)%4;
        b.quad(i ? '#ceba97' : '#fff8df', prev[i],prev[j],p[j],p[i]);
      }
      prev = p;
    }
    b.quad('#ceba97', ...prev);
  }
  for (const x of [254,85]) stroke([
    [0,69,9,65],[1,91,9,89],[3,97,10,90],[9,100,11,90],[42,100,39,90],
    [47,98,41,89],[49,93,41,88],[48,85,40,87],[44,80,38,86],[37,77,34,86],
    [20,77,16,85],[18,76,11,82],[27,71,24,64],
  ],x);
  stroke([[208,73,217,75],[208,78,217,89],[201,83,218,90],[197,92,218,91],[201,97,219,91],
    [215,100,220,90],[243,100,242,90],[249,98,244,89],[252,92,244,88],[251,81,238,88],[248,75,236,84],[241,72,239,77]]);
  stroke([[144,68,153,64],[145,92,153,89],[148,98,154,90],[154,100,156,90],[180,100,177,90],
    [186,97,178,89],[187,91,178,88],[185,76,176,79]]);
  stroke([[69,72,74,64],[75,85,83,78],[75,90,84,89],[72,99,87,90],[86,99,87,91]],0,.205);
  stroke([[50,96,60,99],[49,90,66,96],[51,80,69,90],[54,72,66,80],[55,72,60,74]]);
  for (const [x,y] of [[237,59],[170,104]]) stroke([[x,y,x+8,y+3],[x-3,y+8,x+5,y+11]]);
  stroke([[350,-4,416,-4],[350,8,411,8],[350,35,409,35],[350,64,439,64],
    [360,71,441,71],[372,75,426,75],[387,76,409,76]],0,.214);
  stroke([[350,109,350,132],[362,113,362,132],[383,115,383,132],[407,115,407,132],
    [424,113,424,132],[438,109,438,132],[450,101,450,132],[458,91,475,132],
    [461,76,475,76],[459,61,475,61],[450,47,475,47],[431,28,475,28],[450,8,475,8],[461,-4,475,-4]],0,.214);
}

export function draw(b, sign) {
  const box = (...args) => b.box(...args);
  const rod = (k,a,c,r,n=7) => b.rod(k,a,c,r,r,n);
  const disk = (k,x,y,z,r,h,n=12) => b.disc(k,x,z,y,r,r,h,n);
  const wall = 'plaster:#d2ac75', trim = 'wood:#482c1c';
  box('tile:#82705e',0,-.116,-4.25,5.5,.116,8.5);
  box('plaster:#e1c59c',0,2.95,-4.394,5.5,.17,8.212);
  box(trim,0,0,-8.42,5.18,2.95,.16);
  for (const s of [-1,1]) {
    box(wall,2.67*s,0,-4.394,.16,2.95,8.212);
    box(black,2.57*s,0,-4.314,.04,.13,8.052);
    box(trim,2.541*s,2.82,-4.314,.098,.13,8.052);
  }
  box(black,0,2.66,-7.97,5.18,.29,.74);

  // Projecting sign cabinet: nine courses with staggered end joints and fixing heads.
  box(black,0,3.06,-.083,5.5,1.536,.41);
  box(iron,0,4.596,-.06,5.5,.028,.48);
  const timber = ['wood:#86552e','wood:#a36a38',oak,'wood:#915c31','wood:#794a27'];
  for (let i=0;i<9;i++) {
    const cuts = [-2.749,[-1.85,-.83,-2.27,-1.38][i%4],[.88,1.68,.37,2.53,1.13][i%5],2.749];
    const y = 3.063+i*.17;
    for (let j=0;j<3;j++) {
      const l = cuts[j], r = cuts[j+1];
      box(timber[(i*3+j*2)%5],(l+r)/2,y,.141,r-l-.006,.165,.042);
      for (const x of [l+.048,r-.049]) rod(iron,[x,y+.081,.161],[x,y+.081,.169],.007,6);
      const x = l+.1+(r-l-.2)*(.49+.28*Math.sin(13*i+7*j)), v = y+.086+.043*Math.cos(i*9+j);
      b.ball(trim,x,v,.163,.012+.006*((i+3*j)%4),.012,.003,6);
      b.quad(trim,[x-.09,v+.003,.164],[x,v-.016,.164],[x+.09,v-.008,.164],[x,v-.013,.164]);
    }
  }
  lettering(b);
  for (const x of [-2.34,2.37]) {
    box(iron,x,4.55,.37,.036,.034,.45);
    box(iron,x,4.47,.582,.23,.096,.142);
    box('glow:#ffce80',x,4.455,.577,.185,.015,.11);
  }

  // Two nearly frameless sheets, fine vertical lines stopping at the wide door post.
  box(black,0,2.72,-.071,5.5,.34,.434);
  box(iron,0,2.98,.14,5.5,.08,.063);
  box(iron,1.58,2.53,-.147,1.26,.19,.278);
  for (const [x,w] of [[-2.66,.18],[.805,.29],[2.48,.54]]) {
    box(black,x,0,-.154,w,2.72,.268);
    box(iron,x,.012,-.019,w-.04,2.707,.022);
  }
  box(black,-.955,0,-.15,3.23,.2,.26);
  box('stone:#533c2a',-.955,.2,-.146,3.23,.042,.28);
  for (const x of [-2.556,-.99,.646]) box(iron,x,.242,-.105,.028,2.478,.086);
  for (const [a,c] of [[-2.55,-.99],[-.99,.65]])
    b.quad(glass,[a,.24,-.11],[c,.24,-.11],[c,2.72,-.11],[a,2.72,-.11]);
  for (let i=0;i<105;i++) {
    const x = -2.537+i*.0304+.002*Math.sin(i*3.4);
    b.quad(i%4 ? 'fabric:#93734e' : 'fabric:#b69764',[x,.24,-.179],[x+.004,.24,-.179],
      [x+.005,2.72,-.18],[x,2.72,-.18]);
  }
  for (const y of [2.4,2.68]) {
    rod(iron,[2.61,y,-.021],[2.61,y,-.004],.092,12);
    rod(brass,[2.61,y,-.004],[2.61,y,0],.044,10);
  }
  b.floor('stone:#ae9877',1.58,-.16,1.26,.32,.005);
  for (const z of [-.26,-1.44]) box(iron,2.315,.012,z,.064,2.50,.067);
  for (const y of [.012,2.445]) box(black,2.315,y,-.85,.064,.067,1.12);
  b.quad(glass,[2.315,.076,-.26],[2.315,.076,-1.44],[2.315,2.45,-1.44],[2.315,2.45,-.26]);
  for (const y of [.79,1.29]) rod(brass,[2.21,y,-1.31],[2.315,y,-1.31],.016);
  rod(brass,[2.21,.762,-1.31],[2.21,1.318,-1.31],.021,10);

  // Narrow frames and the downturned bells on the two ochre returns.
  for (const [s,z] of [[-1,-2.36],[1,-1.89],[1,-3.35]]) {
    box(black,2.56*s,1.05,z,.06,1.18,.46);
    box('fabric:#b68d59',2.526*s,1.095,z,.008,1.09,.38);
    box(trim,2.519*s,1.155,z,.006,.97,.29);
  }
  function bell(x,y,z) {
    b.lathe(iron,x,z,y,[[.14,0],[.14,.026],[.105,.045],[.07,.171],[.032,.18],[.032,.218],[0,.218]],12);
    disk(brass,x,y+.015,z,.142,.008);
    disk(light,x,y-.007,z,.113,.013);
  }
  for (const [s,z] of [[-1,-1.62],[1,-2.69]]) {
    rod(iron,[s*2.59,2.36,z],[s*2.39,2.36,z],.022);
    bell(2.39*s,2.15,z);
  }
  box(black,-.24,2.784,-2.26,1.015,.166,.45);
  for (const x of [-.545,.065]) box(light,x,2.761,-2.26,.25,.023,.278);
  for (let i=0;i<7;i++) box(brass,-.345+i*.035,2.769,-2.26,.012,.015,.244);
  for (const z of [-3.35,-5.49]) {
    disk(iron,-.098,2.915,z,.094,.035);
    rod(iron,[-.098,2.92,z],[-.098,2.18,z],.016);
    bell(-.098,2,z);
  }
  // Lead ribs follow the eight facets of the glowing shade.
  const X = -.76, Z = -4.57;
  rod(iron,[X,2.95,Z],[X,2.29,Z],.015);
  disk(iron,X,2.3,Z,.128,.048,8);
  b.lathe('glow:#fabc56',X,Z,2.04,[[0,0],[.345,0],[.341,.069],[.154,.27],[0,.27]],8);
  for (let i=0;i<8;i++) {
    const t = i*Math.PI/4, p = (r,y) => [X+r*Math.cos(t),y,Z-r*Math.sin(t)];
    rod(trim,p(.35,2.106),p(.157,2.314),.013,5);
  }
  for (const [r,y] of [[.352,2.036],[.349,2.098],[.163,2.296]])
    b.lathe(trim,X,Z,y,[[r-.023,0],[r,0],[r,.017],[r-.023,.017]],8);

  // High box shelf receding along the right, and the shorter hanging rack opposite.
  box(trim,2.37,2.57,-4.36,.44,.084,5.45);
  for (const z of [-1.68,-4.36,-7.04]) box(black,2.37,2.654,z,.44,.296,.08);
  box(light,2.32,2.55,-5.56,.065,.02,2.58);
  for (const x of [-2.23,-1.01]) for (const z of [-2.69,-3.44])
    rod(iron,[x,1.93,z],[x,2.95,z],.018);
  box(iron,-1.62,1.92,-3.065,1.32,.132,.866);
  box(brass,-1.62,2.052,-3.065,1.34,.018,.88);
  box(light,-1.62,1.903,-3.065,1.13,.017,.155);
  for (let i=0;i<8;i++) {
    const x = -2.153+i*.15;
    b.lathe(glass,x,-2.81,1.722,[[.053,0],[.056,.054],[.014,.104],[.006,.161],[.05,.171]],9);
    disk('metal:#c6af8a',x,1.893,-2.81,.052,.009,9);
  }
  for (const z of [-2.749,-2.868]) rod(brass,[-2.23,1.888,z],[-1.01,1.888,z],.018);
  for (let i=0;i<20;i++) {
    const x = i<8 ? -2.16+i*.155 : 2.306, y = i<8 ? 2.07 : 2.654, z = i<8 ? -2.8 : -2.44-(i-8)*.323;
    const h = .186+.028*(i*7%4);
    b.lathe(['#492a1a','#364331','#684225'][i%3],x,z,y,[[.059,0],[.059,h-.08],[.03,h-.05],[.029,h]],8);
    disk(iron,x,y+h-.018,z,.033,.02,8);
    if (i%3) disk('fabric:#c3a576',x,y+.028,z,.061,.055,8);
  }

  // The cropped lower room: carry the rack down into a small return counter.
  for (const [x,z,w,d] of [[-1.34,-2.83,2.5,.82],[-.43,-4.95,.68,3.42],[-1.34,-8.06,2.5,.56]]) {
    box(black,x,0,z,w-.08,.13,d-.08);
    box(trim,x,.13,z,w-.05,.8,d-.05);
    box('stone:#51372a',x,.93,z,w,.071,d);
  }
  for (let i=0;i<24;i++) box(oak,-2.49+.1*i,.16,-2.44,.076,.736,.028);
  for (let i=0;i<33;i++) box(oak,-.11,.16,-3.325-.1*i,.028,.736,.076);
  for (let i=0;i<8;i++) box(oak,-.11,.16,-2.48-.1*i,.028,.736,.076);
  box(brass,-.076,.897,-4.53,.014,.025,4.2);
  for (const x of [-2.33,-1.57,-.81,-.14]) box(black,x,1.001,-8.178,.048,1.659,.315);
  for (const y of [1.49,2.09]) box(oak,-1.24,y,-8.164,2.38,.05,.352);
  rod(iron,[-.39,2.95,-6.62],[-.39,1.871,-6.62],.012);
  disk(brass,-.39,1.828,-6.62,.041,.09);
  b.ball(light,-.39,1.761,-6.62,.071,.089,.071,10);
  box(iron,-1.66,1.001,-2.86,1.14,.556,.554);
  box('metal:#96877a',-1.66,1.066,-2.575,1.07,.421,.032);
  for (let i=0;i<15;i++) box(iron,-2.04+i*.054,1.142,-2.555,.021,.185,.015);
  for (let i=0;i<6;i++) {
    const x = -2.084+.168*i;
    b.lathe('#efe2c8',x,-2.766,1.557,[[.064,0],[.056,.063],[.038,.08],[.037,.091],[0,.091]],9);
  }
  rod(brass,[-2.173,1.598,-2.6],[-1.156,1.598,-2.6],.009,6);
  for (const x of [-2.173,-1.156]) rod(brass,[x,1.557,-2.6],[x,1.598,-2.6],.009,6);
  b.lathe(iron,-.888,-2.847,1.001,[[.14,0],[.14,.039],[.089,.052],[.089,.29],[.108,.313],[.108,.34],[0,.34]],12);
  b.lathe('metal:#957e5c',-.888,-2.847,1.341,[[.06,0],[.128,.136],[.13,.218],[0,.218]],12);
  disk(iron,-.888,1.559,-2.847,.136,.022);
  for (const z of [-3.6,-5.95]) {
    disk(iron,2.15,.003,z,.23,.028);
    rod(iron,[2.15,.03,z],[2.15,.723,z],.044);
    disk(oak,2.15,.72,z,.36,.05,20);
    for (const a of [z-.61,z+.61]) {
      for (const dx of [-1,1]) for (const dz of [-1,1])
        rod(trim,[2.15+dx*.145,.01,a+dz*.145],[2.15+dx*.105,.427,a+dz*.105],.024);
      disk(trim,2.15,.407,a,.211,.044);
      disk('fabric:#76412b',2.15,.451,a,.202,.036);
    }
  }
}
