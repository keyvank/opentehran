// Paris Cafe's online-shop announcement, 17 Nov 2025, attachment
// 11zon_Project-picture-login1500-note1 (one room view; the cream bands are page graphics).
const pi = Math.PI, { sin, cos } = Math;
const piers = [-3.47, .83, 3.47], pairs = [-2.27, -1.24, -.21, .71], fours = [-2.19, -.12];
export const venue = {
  name: 'Paris Cafe', fa: 'کافه پاریس',
  photos: ['https://parisbakery.ir/wp-content/uploads/2025/11/11zon_Project-picture-login1500-note1-.png'],
  observed: 'Paris Cafe’s own graphic names Mirza Shirazi, corner of Azadegan, no. 30, matching Balad 74KcTS4Du5XtSZ and parisbakery.ir/contact-us-2/. Looking along the glazing: stepped upholstered wall ribbon, veined two-tops, dark oval-back chairs, honey bentwood armchairs, cream lounge seats, orange drum stools beneath a white island, copper and silver pendants and the diagonal soffit beyond.',
  estimated: 'Scaled from seat and table heights in one cropped interior photo. Long glazed side treated as street frontage; entrance at near end and placement of the orange wordmark inferred. Bay lengths, hidden service area, ceiling, and whether the bright return behind the bar is glass or mirror are uncertain. Distant lettering illegible.',
  width: 12, depth: 5.42, entry: -4.87, eye: [-5.19, -3.89, -.088], aim: [3.9, -2.61],
  solids: [[0,-5.34,6,.08], [-5.92,-2.63,.08,2.63], [5.92,-2.63,.08,2.63],
    [-5.79,-.09,.21,.09], [.95,-.09,5.05,.09], ...piers.map(x => [x,-.24,.23,.24]),
    [-3.84,-4.83,.34,.34], [-1.22,-4.95,2.34,.31], [-3,-.36,.21,.21],
    ...pairs.map(x => [x,-4.02,.35,.64]), ...fours.map(x => [x,-1.27,.91,.91]),
    [1.54,-1.31,.37,.92], [2.41,-.8,.47,.54], [2.49,-2.06,.39,.39],
    [2.76,-4.145,1.66,1.065], [4.67,-2.68,.37,2.5], [3.96,-1.12,.42,.8]],
};

export function draw(b, sign) {
  const box = (...args) => b.box(...args), rod = (...args) => b.rod(...args);
  const white = 'plaster:#f4f3e8', iron = 'metal:#26272a', frame = 'metal:#928e80', oak = 'wood:#bf8857';
  const tan = 'fabric:#ba9372', sand = 'fabric:#ddc8b3', trim = 'fabric:#c6a691', cream = 'fabric:#efe5cc';
  const ember = '#c74e28', terra = 'fabric:#db6036', gold = 'metal:#bd8251', glow = 'glow:#ffdfa9';
  const glass = 'glass:#c7e2e4', stone = 'stone:#ede5d7', bark = 'wood:#72533f';
  const sides = [-1,1];
  // Large pale flags, tall shop glazing, slender dark gaskets and wrapped pier pads.
  box('stone:#ccd1d0',0,-.12,-2.71,12,.12,5.42);
  for (let i=1;i<10;i++) b.floor('#a5a9a7',i*1.2-6,-2.71,.005,5.4,.001);
  for (let i=1;i<5;i++) b.floor('#a5a9a7',0,-1.2*i,11.97,.005,.0013);
  box(white,0,3.98,-2.71,12,.15,5.42);
  box(white,-5.92,0,-2.71,.16,3.98,5.42);
  box(white,0,0,-5.34,11.68,3.98,.16);
  box(white,5.92,0,-4.86,.16,3.98,1.12);
  for (const [l,r,y] of [[-5.84,-5.61,0],[-5.61,-4.13,2.44],[-4.13,5.87,0]])
    b.quad(glass,[l,y,-.079],[r,y,-.079],[r,3.98,-.079],[l,3.98,-.079]);
  for (const x of [-5.61,-4.13,-1.32,2.15,4.7,5.87]) {
    box(frame,x,0,-.078,.058,3.98,.135);
    box(iron,x,0,-.15,.034,3.98,.012);
  }
  for (const y of [.04,2.405,3.925]) box(frame,y<1 ? .87 : 0,y,-.082,y<1 ? 9.96 : 11.86,.037,.13);
  box(white,-4.87,2.43,-.092,1.81,.53,.18);
  sign(-4.99,2.70,.004,1.27,.4,'کافه پاریس','PARIS CAFE','transparent','#db5e2e');
  // The cut-out tower in the P on the orange lockup.
  const mark = (u,v) => [-4.3+u*.16,2.55+v*.16,.006];
  b.quad('#db5e2e',mark(-1,0),mark(-.5,.5),mark(-.3,1.94),mark(-1,1.94));
  for (let i=0;i<10;i++) {
    const arc = k => mark(.04+.77*sin(k*pi/10),1.17+.77*cos(k*pi/10));
    b.quad('#db5e2e',mark(-.25+i*.029,1.94-i*.154),arc(i),arc(i+1),mark(-.25+(i+1)*.029,1.94-(i+1)*.154));
  }
  b.quad('#db5e2e',mark(-.62,0),mark(.04,0),mark(-.08,.24),mark(-.49,.24));
  for (const x of piers) {
    box(white,x,0,-.245,.42,3.98,.49);
    box(trim,x,.83,-.324,.46,.188,.384);
    box('#e0e1da',x-.03,2.68,-.556,.16,.245,.14);
    box('metal:#c5c7bd',x-.03,2.7,-.63,.138,.206,.014);
    const neck = t => [x,2.3+.11*sin(t),-.51-.12*(1-cos(t))];
    for (let i=0;i<6;i++) rod(gold,neck(pi*i/6),neck(pi*(i+1)/6),.009,.009,5);
    b.lathe(gold,x,-.75,2.18,[[.068,0],[.073,.04],[.045,.085],[.016,.12]],10);
    b.disc(glow,x,-.75,2.18,.06,.06,.012,8);
  }
  // Back window above the coffee line. The white fascia cuts diagonally across its dark recess.
  b.quad(glass,[5.93,0,-4.3],[5.93,0,-.08],[5.93,2.4,-.08],[5.93,2.4,-4.3]);
  for (const z of [-4.28,-2.94,-1.6]) box(frame,5.93,0,z,.13,2.42,.045);
  box(white,5.87,2.38,-2.19,.25,1.6,4.22);
  box(iron,5.727,2.38,-2.25,.04,1.35,4);
  b.quad(white,[5.7,2.34,-5.26],[5.7,2.79,-.23],[5.7,3.66,-.23],[5.7,3.5,-5.26]);
  for (let i=0;i<36;i++) box('metal:#49443e',5.692,3.64,-4.19+i*.109,.038,.091,.022);
  box(white,5.69,3.84,-2.71,.26,.14,5.09);
  box(white,5.75,0,-.22,.47,3.96,.44);
  box(iron,0,3.935,-.75,11.65,.045,.055);
  box(glow,0,3.97,-4.88,11.4,.01,.036);
  // Bench with a separate suspended back. Both runs change level at the same seam.
  box('wood:#594638',-1.22,.015,-4.97,4.6,.38,.53);
  for (const [l,r,h] of [[-3.54,-1.51,.44],[-1.28,1.1,.5]]) {
    const x=(l+r)/2;
    box(sand,x,.085,-4.96,r-l,h-.085,.61);
    box(trim,x,h+.27,-5.214,r-l,.21,.083);
    for (const [z,y,a] of [[-4.674,h-.023,.03],[-5.209,h+.476,.032]])
      rod(z < -5 ? trim : sand,[l,y,z],[r,y,z],a,a,8);
  }
  for (const [z,y,d,k] of [[-4.655,.44,.355,sand],[-5.1725,.92,.21,trim]]) {
    b.quad(k,[-1.51,y-d,z],[-1.28,y+.06-d,z],[-1.28,y+.06,z],[-1.51,y,z]);
    b.quad(k,[-1.51,y,z],[-1.28,y+.06,z],[-1.28,y+.06,-5.255],[-1.51,y,-5.255]);
  }
  // Slender ebonised frames, oval upholstered backs and domed pads.
  function seat(x,z,dir,wood=false) {
    const p=(u,v,h) => [x+v*cos(dir)-u*sin(dir),h,z+v*sin(dir)+u*cos(dir)];
    for (const a of sides) for (const c of sides)
      rod(wood?oak:iron,p(.205*a,c*(wood ? .264 : .228),.009),p(.179*a,c*.159,.417),.012,.022,6);
    // Soft seat with a straighter leading edge than the back, and a narrow rolled welt.
    const pad=wood?'fabric:#c6944f':tan, rings=[[.206,.39],[.225,.407],[.225,.423],[.203,.461],[.116,.481],[0,.486]];
    const edge=(i,[r,h])=>{
      const t=pi*i/8, curve=f=>Math.sign(f)*Math.pow(Math.abs(f),.56);
      return p(r*curve(sin(t))*(.942+.045*cos(t)),r*curve(cos(t)),h);
    };
    for (let i=0;i<16;i++) for (let j=1;j<rings.length;j++)
      b.quad(pad,edge(i,rings[j-1]),edge(i+1,rings[j-1]),edge(i+1,rings[j]),edge(i,rings[j]));
    if (!wood) {
      for (const a of sides) {
        rod(iron,p(a*.18,-.21,.35),p(a*.154,-.254,.724),.018,.015,5);
        box(iron,x+a*.171,.341,z,.032,.066,.358);
      }
      const [u,h,v]=p(0,-.23,.709);
      rod(iron,p(-.18,-.26,.714),p(.18,-.26,.714),.025,.025,6);
      b.ball(tan,u,h,v,.212,.158,.048,12);
      return;
    }
    // A continuous bent rail, broader and higher at the back, with forward swept braces.
    for (const a of sides) {
      rod(oak,p(a*.186,-.177,.393),p(a*.224,-.163,.665),.019,.014,6);
      rod(oak,p(a*.201,.178,.407),p(a*.244,.123,.588),.016,.014,6);
      rod(oak,p(a*.18,-.184,.38),p(a*.183,.183,.38),.025,.024,6);
    }
    const rail = (i,w,t) => {
      const a=i*pi/10, lift=Math.max(0,cos(a));
      return p((.249+w)*sin(a),Math.abs(i)===6 ? .207 : -(.257+w)*cos(a),.592+.075*lift*lift+t*(.016+.027*lift**4));
    };
    const rim=[[-.013,-1],[.013,-1],[.013,1],[-.013,1]];
    for (let i=-6;i<6;i++) for (let j=0;j<4;j++) {
      const a=rim[j], c=rim[(j+1)%4];
      b.quad(oak,rail(i,...a),rail(i+1,...a),rail(i+1,...c),rail(i,...c));
    }
    for (const i of [-6,6]) b.quad(oak,...rim.map(r=>rail(i,...r)));
  }
  function table(x,z,w,dark=false) {
    b.lathe(iron,x,z,0,[[.261,0],[.259,.023],[.061,.029],[.043,.044],[.043,.681],[.149,.707]],16);
    box(dark?'stone:#474743':stone,x,.707,z,w,.03,w);
    // Fine seams branching through the broad veins, continuing down the cut edge.
    if (!dark) for (let i=0;i<7;i++) {
      const v=-.464+i*.102+.023*sin(i*5+x), a=.006+.026*(i%3);
      const p=(k,t,h=.739)=>[x+w*(k/7-.5),h,z+w*(v+.035*k+.013*sin(2*k+x)+a*t*(.72+.24*cos(3*k+i)))];
      for (let k=0;k<7;k++) {
        b.quad(['#aa8162','#d8bda2','#b39781'][i%3],p(k,0),p(k,1),p(k+1,1),p(k+1,0));
        b.quad('#977664',p(k,1),p(k,1.22),p(k+1,1.08),p(k+1,1));
      }
      b.quad('#b2957b',p(-.012,0),p(-.012,1),p(-.012,1.14,.708),p(-.012,.21,.708));
    }
    box('#21201e',x-.107,.74,z,.117,.077,.139);
    b.quad('#fffdf3',[x-.15,.817,z-.053],[x-.073,.817,z+.038],[x-.091,.855,z+.052],[x-.14,.836,z-.036]);
    box('#ece9df',x+.066,.74,z-.097,.031,.087,.085);
    box('#303d41',x+.049,.755,z-.097,.004,.056,.061);
    b.disc(frame,x+.114,z+.06,.74,.046,.046,.025,8);
  }
  pairs.forEach((x,i) => { table(x,-4.265,.664,i===1); seat(x,-3.69,-pi/2); });
  for (const x of fours) {
    table(x,-1.27,.862);
    for (let i=0;i<4;i++) {
      const a=i*pi/2;
      seat(x-.63*cos(a),-1.27-.63*sin(a),a+.105*sin(x*3+i*8),true);
    }
  }
  table(1.54,-1.366,.67); seat(1.54,-1.94,pi/2);
  for (const [x,z,side] of [[1.54,-.652,0],[2.43,-.8,0],[2.49,-2.06,1]]) {
    box(iron,x,.06,z,.592,.22,.59);
    box(cream,x,.265,z,.71,.18,.685);
    box(cream,x-side*.295,.368,z+(1-side)*.286,side ? .136 : .72,.37,side ? .694 : .137);
    for (const a of sides) {
      const u=x+(1-side)*.307*a,v=z+side*.301*a;
      box(cream,u,.343,v,side ? .65 : .12,.235,side ? .12 : .65);
      rod(cream,[u-.32*side,.575,v-.32*(1-side)],[u+.32*side,.575,v+.32*(1-side)],.06,.06,8);
    }
  }
  // Orange-edged tall panel and the tripod clock visible in it.
  box(ember,1.59,0,-5.217,1.1,2.37,.082);
  box('metal:#becac5',1.59,.05,-5.169,1.01,2.274,.019);
  for (const x of [1.38,1.8]) rod(iron,[x,.04,-5.12],[1.59,1.43,-5.086],.012,.009,5);
  rod(iron,[1.59,1.59,-5.108],[1.59,1.59,-5.054],.164,.164,18);
  rod(stone,[1.59,1.59,-5.053],[1.59,1.59,-5.049],.148,.148,18);
  for (const [x,h] of [[1.55,1.67],[1.704,1.58]]) rod(iron,[1.59,1.59,-5.045],[x,h,-5.045],.007,.004,4);
  box(ember,4.68,0,-2.76,.736,1.045,4.88);
  box(stone,4.67,1.045,-2.76,.81,.046,4.93);
  box(ember,3.97,0,-1.14,.72,.865,1.41);
  box(iron,3.576,.04,-1.14,.07,.819,1.38);
  box('stone:#65584e',3.938,.862,-1.14,.804,.034,1.49);
  box(ember,2.72,0,-5.086,3.18,1.219,.141);
  rod('#e7855b',[1.138,.19,-5.005],[2.42,1.221,-5.005],.016,.016,5);
  box('#ded4bd',2.716,0,-4.39,2.976,.861,1.106);
  box('stone:#f1eee8',2.70,.86,-4.375,3.21,.086,1.32);
  b.disc('#a9c24e',2.21,-4.383,.946,.1,.082,.067,10);
  for (let i=0;i<6;i++) rod('#5e8638',[2.21,.995,-4.383],[2.21+.116*sin(i),1.114+.04*sin(8*i),-4.383+.082*cos(i)],.018,.005,5);
  for (let i=0;i<4;i++) {
    const x=1.55+i*.716;
    b.disc(iron,x,-3.427,.006,.185,.185,.04,12);
    b.disc(ember,x,-3.427,.044,.222,.222,.525,14);
    b.lathe(terra,x,-3.427,.569,[[.194,0],[.237,.014],[.237,.077],[.208,.09],[0,.093]],12);
    for (const a of sides) rod(iron,[x+.139*a,.55,-3.256],[x+.139*a,.84,-3.227],.013,.013,5);
    const lip=(k,y)=>[x+.239*sin(k*.28),y,-3.427+.239*cos(k*.28)];
    for (let k=-4;k<4;k++) rod(terra,lip(k,.821),lip(k+1,.821),.063,.063,7);
  }
  // Espresso machine, cup rail, grinder and hoppers.
  box(iron,4.65,1.091,-1.55,.49,.332,.844);
  box('metal:#a7a69a',4.433,1.106,-1.55,.09,.212,.87);
  box(iron,4.578,1.39,-1.55,.547,.061,.935);
  for (let i=0;i<5;i++) {
    const z=-1.87+.151*i;
    b.lathe('#fff6de',4.51,z,1.45,[[.056,0],[.054,.035],[.033,.079],[0,.079]],8);
    b.ball('#eee6dc',4.461,1.483,z,.025,.023,.011,6);
    b.disc(frame,4.36,z,1.358,.017,.017,.024,7);
  }
  for (const z of [-1.77,-1.41]) {
    b.disc(frame,4.367,z,1.277,.044,.044,.115,9);
    rod(iron,[4.374,1.302,z],[4.214,1.332,z+.05],.013,.02,6);
  }
  box('metal:#9ca199',4.316,1.095,-1.55,.184,.023,.859);
  box(iron,4.601,1.091,-3.818,.22,.358,.225);
  b.lathe('metal:#4a392e',4.64,-3.818,1.44,[[.054,0],[.129,.105],[.132,.309],[0,.31]],10);
  for (let i=0;i<5;i++) b.disc(i%2?gold:iron,4.46,-2.58+.096*i,1.091,.033,.033,.146+i*.025,7);
  // Cascading short rounded metal shades. Rings stagger in height rather than sharing a datum.
  for (const [n,r,h] of [[12,.945,2.36],[9,.643,2.67],[6,.342,2.98]]) for (let i=0;i<n;i++) {
    const a=2*pi*i/n+h, x=2.64+r*cos(a), z=-3.82+r*.9*sin(a), y=h+.115*cos(i*4.04);
    rod(iron,[x,y+.17,z],[x,3.989,z],.005,.005,4);
    b.lathe(i%3?gold:'metal:#a6a7a2',x,z,y,[[.041,0],[.068,.03],[.073,.135],[.058,.175],[.018,.191],[0,.191]],9);
    b.disc(glow,x,z,y-.002,.043,.043,.009,7);
  }
  rod(iron,[1.42,2.777,-4.971],[1.42,3.985,-4.971],.009,.009,5);
  b.lathe(ember,1.42,-4.971,2.75,[[0,0],[.131,.015],[.254,.07],[0,.107]],16);
  // The forked yucca by the near end of the bench, and the two window plants.
  function crown(x,y,z,r,n,palm=false) {
    for (let i=0;i<n;i++) {
      const a=i*2.4, rise=sin(i*4.1)*.54+.34, length=.56+cos(i*3.1)*.174;
      const p=(t,w)=>[x+r*(t*length*cos(a)+w*sin(a)),y+r*((palm?.25+rise*.6:rise)*t+.92*t*(1-t)+w*.6),
        z+r*(t*length*(palm?-.32:sin(a))-w*cos(a))];
      const leaf=['#2a4926','#4c6737','#203f2b','#426037'][i%4];
      const strip = (j,s) => p(j/4,s*[.007,.03,.035,.021,0][j]*(palm?2:1));
      for (let j=0;j<4;j++) b.quad(leaf,strip(j,-1),strip(j,1),strip(j+1,1),strip(j+1,-1));
    }
  }
  box(iron,-3.84,0,-4.83,.68,.541,.68);
  box('#453727',-3.84,.541,-4.83,.61,.006,.61);
  for (const [x,y,z,d] of [[-3.58,2.42,-4.76,.11],[-3.87,1.99,-4.74,-.115],[-3.77,1.74,-4.62,.12]]) {
    rod(bark,[-3.84+d,.547,-4.83],[x,1.23,z],.061,.043,7);
    rod(bark,[x,1.23,z],[x+.05,1.426,z-.013],.041,.033,7);
    rod(bark,[x+.05,1.424,z-.013],[x+d,y,z+.035],.034,.021,7);
    crown(x+d,y,z+.035,.64,34);
  }
  b.disc(iron,-3,-.355,0,.197,.197,.432,12);
  for (let i=0;i<6;i++) {
    const x=-3+.226*cos(i), y=.58+i*.212;
    rod('#465129',[-3,.42,-.355],[x,y,-.55],.012,.006,5);
    crown(x,y,-.55,.615,3,true);
  }
  b.disc(iron,3.92,-.61,.897,.173,.173,.31,12);
  rod(bark,[3.92,1.16,-.61],[3.92,2.598,-.75],.03,.015,6);
  for (let i=0;i<8;i++) {
    const x=3.92+.19*cos(i*2.4), h=2.04+.095*i;
    rod(bark,[3.92,h-.24,-.75],[x,h,-.75],.012,.005,5);
    crown(x,h,-.75,.39,17);
  }
}
