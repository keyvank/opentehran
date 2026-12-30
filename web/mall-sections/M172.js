export const section = {
  title: 'Entrance C · red-edged barrel canopy',
  fa: 'سایبان قوسی با لبهٔ قرمز ورودی C بوستان',
  photos: [
    'https://cdn.balad.ir/poi-images/full/v/13910.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/3409f058c5704ecaad059b6fea6f09ad-ei_1661605045577.jpg'
  ],
  observed: 'Balad poi_photo-36520: shallow red-rimmed arch with vertical panel joints, red Persian lettering above ورودی C, glazed porch, silver rails and the white scalloped roof behind it. Balad poi_photo-1124203 shows the door monogram more clearly at the other entrance.',
  estimated: 'Width and rise scaled from the people and door head. Porch depth, roof panel profile, lighting, glass reflections and sliding tracks are approximations. The landing, steps, rail run and adjacent window bays are shortened.',
  camera: [-2.42, 1.38, 7.36], target: [-.5, 2.01, -.08]
};

export function draw(b, sign) {
  const chrome = 'metal:#d1d6d2', joint = 'metal:#455056', bronze = 'metal:#887e70';
  const pane = 'glass:#7b989b', rim = 'metal:#bd462a', granite = 'stone:#c4bcb0';
  const { sin, PI } = Math;
  const tube = (a, c, r, k = chrome) => b.rod(k, a, c, r, r, 8);

  // The shallow vault projects in front of the glass line. Folded red drip
  // flashing wraps the arc rather than following the six flat panel joints.
  const arch = x => 4.065 - .057 * x * x;
  for (let i = 0; i < 36; i++) {
    const x = (i - 18) * 7 / 30, X = (i - 17) * 7 / 30, y = arch(x), Y = arch(X);
    const band = (k, z, h, Z, H) =>
      b.quad(k, [x, y+h, z], [X, Y+h, z], [X, Y+H, Z], [x, y+H, Z]);
    b.quad(i % 12 < 6 ? '#ced0cc' : '#d6d7d2', [x,2.77,.2], [X,2.77,.2], [X,Y,.2], [x,y,.2]);
    band('metal:#69534b', .202, -.036, .233, 0);
    band(rim, .233, 0, .233, .133);
    band('metal:#dc6a43', .233, .133, .114, .133);
    band(rim, .114, .133, .114, .065);
    band('metal:#aeafaa', .114, .065, -3.28, .065);
    if (i % 3 === 0) tube([x,y+.071,.11], [x,y+.071,-3.28], .015);
  }
  for (let i = -3; i <= 3; i++) {
    const x = i * 1.4;
    b.box('metal:#90928f', x, 2.77, .201, .016, arch(x)-2.77, .007);
    b.box(chrome, x+.011, 2.77, .204, .005, arch(x)-2.77, .006);
  }
  for (const s of [-1,1]) {
    b.box(chrome, s*4.185, 2.77, -1.54, .03, .358, 3.48);
    for (let j = 0; j < 3; j++) b.box(joint, s*4.2, 2.84+j*.09, -1.54, .016, .012, 3.48);
  }
  b.box(joint, 0, 2.696, -1.54, 8.4, .074, 3.48);
  b.box(chrome, 0, 2.723, .203, 8.42, .047, .035);
  for (let i = 0; i < 12; i++)
    b.box('metal:#a7a69d', i*.7-3.85, 2.684, -1.54, .689, .014, 3.45);
  for (const z of [-.08,-1.89]) for (const x of [-2.8,-1.4,0,1.4,2.8]) {
    b.disc(joint, x, z, 2.661, .094, .094, .026, 12);
    b.disc('glow:#ffe6bb', x, z, 2.653, .068, .068, .01, 12);
  }
  // Individually mounted words follow the bow, with the entrance ID beneath.
  for (const [x,y,w,fa] of [[2.075,3.36,1.28,'مجتمع'],[.82,3.57,1.2,'تجاری'],
    [-.435,3.61,1.26,'اداری'],[-1.85,3.42,1.55,'بوستان'],[.15,3.015,.94,'ورودی']])
    sign(x,y,.242,w,fa === 'ورودی' ? .396 : .467,fa,'','transparent','#9c3422');
  sign(-.489,3.02,.244,.292,.37,'','C','transparent','#9c3422');

  // Glazed returns, transom and the two leaves parked behind the sidelights.
  b.box(joint, 0, 2.298, -.365, 7.98, .065, .18);
  b.box(chrome, 0, 2.332, -.271, 4.24, .105, .083);
  b.box(pane, 0, 2.362, -.371, 7.93, .326, .012);
  b.box('#2c3231', 0, 2.347, -.21, .235, .053, .061);
  b.box('metal:#aba692', 0, .004, -.35, 4.1, .018, .27);
  b.floor('fabric:#424646', 0, -1.31, 2.14, 1.55, .009);
  for (const s of [-1,1]) {
    for (const x of [1.035,2.025,3.015,4.005]) {
      b.box(chrome, s*x, 0, -.346, x>4 ? .123 : .061, 2.691, .107);
      b.box(bronze, s*x-.022, .017, -.29, .011, 2.64, .011);
    }
    b.box(pane, s*2.52, .035, -.35, 2.97, 2.263, .013);
    b.box(chrome, s*2.52, .012, -.35, 2.97, .076, .081);
    b.box(pane, s*1.52, .036, -.453, 1.025, 2.26, .014);
    for (const x of [1.01,2.03]) b.box(joint, s*x, .032, -.456, .044, 2.267, .043);
    for (const h of [1.017,1.117,1.217])
      b.box('metal:#a1ada9', s*2.52, h, -.337, 2.94, h === 1.117 ? .062 : .027, .005);
    b.box(pane, s*4, .04, -1.76, .013, 2.65, 2.82);
    for (const z of [-1.27,-2.206,-3.14]) b.box(chrome, s*4, 0, z, .093, 2.69, .075);
    for (const h of [.05,1.08,1.74,2.29]) b.box(chrome, s*4, h, -1.76, .079, .044, 2.82);
    b.lathe(chrome, s*1.151, -.478, 0, [[.094,0],[.094,.038],[.068,.055],[.068,.96],[.079,.98],[.055,1.016],[0,1.03]], 12);
  }
  // Swept white monogram visible on the dark left-hand pane.
  const logo = (x,y) => [-2.52+x,1.25+y,-.319];
  for (const path of [[[-.221,-.22],[-.194,-.086],[-.118,.062],[-.036,.157],[.064,.216],[.111,.216],[.012,-.11]],
    [[.11,.216],[.175,.2],[.209,.14],[.192,.076],[.136,.032],[-.094,.019]],
    [[.107,.03],[.15,-.04],[.129,-.115],[.06,-.164],[-.046,-.169],[-.104,-.125],[-.153,-.142],[-.221,-.22]]])
    for (let i = 1; i < path.length; i++) tube(logo(...path[i-1]),logo(...path[i]),.021,'#e4e6d9');

  // Shadowed lobby and the dark triangular glazing under the larger roof.
  b.box('#272d2e', -2.26, -1.1, -5.13, 12.9, 5.29, 3.82);
  for (let i = 0; i < 14; i++) {
    const x = -8.71+i*.92;
    b.box(joint, x, 0, -3.163, .067, 4.19, .092);
    b.quad('metal:#597079',[x,3.2,-3.21],[x+.92,3.2,-3.21],[x,4.19,-3.21],[x,4.19,-3.21]);
    if (Math.abs(x+.46) > 1.2) {
      b.box(i%3 ? 'metal:#35474b' : 'metal:#465659', x+.46, .06, -3.202, .895, 2.63, .027);
      for (const y of [.24,1.06,1.73,2.53]) b.box(bronze,x+.46,y,-3.16,.9,.03,.063);
    }
  }
  b.box(joint, -2.26, 4.12, -3.92, 12.94, .104, 1.81);
  // Rows of white roof pillows on a rising deck, with scalloped front edges.
  const base = ([x,,z]) => [x,4.19,z];
  const skirt = (a,c) => b.quad(joint,base(a),base(c),c,a);
  for (let i = 0; i < 18; i++) for (let j = 0; j < 7; j++) {
    const p = (a,c) => {
      const x = -8.72+(i+a)*.717, t = j+c;
      return [x,4.208 + t*(.27-.022*x) + .21*sin(PI*a)*(.7+.3*sin(PI*c)), -3.025-t*.575];
    };
    if (i===0) skirt(p(0,1),p(0,0));
    if (i===17) skirt(p(1,0),p(1,1));
    for (let u=0; u<4; u++) for (let v=0; v<2; v++) {
      const a = u/4, c = v/2;
      b.quad('metal:#f5f4e9',p(a,c),p(a+.25,c),p(a+.25,c+.5),p(a,c+.5));
      if (!j && !v) skirt(p(a,0),p(a+.25,0));
      if (j===6 && v) skirt(p(a+.25,1),p(a,1));
    }
  }
  // Short section of the right-hand office ribbon and its condenser bank.
  b.box('concrete:#b4ad9e',7.49,-1.1,-5.1,6.6,4.16,3.7);
  b.box('stone:#d3cbbb',7.49,2.882,-3.23,6.68,.176,.46);
  for (let j = 0; j < 7; j++) {
    const x = 4.68+j*.931;
    b.box('metal:#394f60',x,1.116,-3.225,.866,1.232,.076);
    b.box(pane,x,1.12,-3.176,.862,1.23,.019);
    tube([x-.43,1.11,-3.02],[x-.43,2.39,-3.215],.037);
    b.box('#dfdace',x,.55,-3.048,.852,.535,.41);
    tube([x-.128,.817,-2.86],[x-.128,.817,-2.828],.217,joint);
    for (let k=-3;k<=3;k++) b.box(chrome,x-.128,.81+k*.052,-2.82,.423,.013,.018);
  }

  // Broad stone top landing, nosed steps and polished tubular guard.
  b.box('concrete:#978e80',1.04,-1.23,1.56,19.5,.108,9.64);
  b.box('concrete:#a39e90',0,-1.12,-.78,9.42,1.09,4.92);
  for (let i = 0; i < 12; i++) for (let j = 0; j < 6; j++)
    b.box(j<4 ? 'stone:#9b978f' : granite,(i-5.5)*.785,-.03,-2.83+j*.82,.781,.03,.816);
  for (let i=0; i<6; i++) {
    const z = 1.68+i*.35, h = -.16*i;
    b.box('stone:#999487',0,-1.12,z+.175,9.416,1.12+h-.049,.35);
    b.box(granite,0,h-.049,z+.189,9.43,.049,.374);
    b.box(joint,0,h-.065,z+.355,9.386,.014,.028);
  }
  b.box('stone:#afa89b',0,-1.12,5.08,9.42,.16,2.6);
  const rail = t => [4.52,1.013-.16*Math.min(6,Math.max(0,t)),1.854+t*.35];
  for (const [a,c] of [[-8,0],[0,6],[6,9]]) {
    for (const h of [0,.16,.748]) {
      const point = t => [4.52,rail(t)[1]-h,rail(t)[2]];
      tube(point(a),point(c),h ? .014 : .032);
    }
    for (let t=a; t<c; t+=.5) tube(rail(t),[4.52,rail(t)[1]-.76,rail(t)[2]],.012);
  }
  for (const t of [-8,-4,0,3,6,9]) {
    const [x,y,z] = rail(t);
    b.disc(chrome,x,z,y-1.013,.044,.044,1.08,12);
    b.disc(bronze,x,z,y-1.013,.086,.086,.045,12);
    b.ball(chrome,x,y+.066,z,.056,.055,.056,8);
  }
  b.box('stone:#878070',-4.1,0,1,1.095,.405,1.27);
  b.box(granite,-4.1,.405,1,1.144,.071,1.32);
  for (let i = 0; i < 25; i++)
    b.ball(i%3 ? '#475236' : '#39462e',-4.51+i%5*.2,.659+.073*sin(i*7),.55+Math.floor(i/5)*.224,.223,.275,.232,6);
  b.box(chrome,-3.22,0,1.15,.481,.833,.448);
  b.box(joint,-3.22,.833,1.15,.496,.038,.461);
  for (let k=-4;k<=4;k++) b.box(bronze,-3.22+k*.047,.057,1.381,.013,.738,.015);
}
