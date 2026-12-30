export const venue = {
  name: 'Vila Catering', fa: 'تهیه غذا ویلا',
  photos: ['https://balad.ir/p/3m48YDDQyutapE/gallery'], // poi_photo-699536
  observed: 'Balad lists کبابی ویلا on Nejatollahi at Fallahpour, Tehran. The takeaway has ویلا on the yellow food list beside a red drinks case, green delivery display and folding gate. The Qasr Shirin board on the corner identifies the junction (ghasreshirin.com, No. 37). Distinct from Café Restaurant Vila farther north.',
  estimated: 'Balad pin 29 m NW of roster; match by junction, name and takeaway use. Five-year-old view; a tree and car hide the left and base. Door opened and widened, menu fragments and scrolling line incomplete. Dimensions, short customer space and collection ledge inferred; upper storeys cut at the shared gate.',
  width: 8.8, depth: 5.2, entry: -.77,
  eye: [.34, 4.61, .127], aim: [-1.31, -.35],
  solids: [[-4.32,-2.6,.08,2.6], [0,-5.1,4.4,.1], [2.32,-2.6,2.08,2.6],
    [-2.82,-.86,1.42,.86], [.05,-.46,.19,.46], [-2,-4.13,2.24,.39]],
};

export function draw(b, sign) {
  const box = b.box.bind(b), dark = 'metal:#292a28', steel = 'metal:#a7a59a';
  const stone = 'stone:#938578', paint = 'metal:#dfd7bf', red = 'metal:#ae2524';
  const glass = 'glass:#92a7a7', cream = 'plaster:#d2be9d', band = 'plaster:#ad9886';
  const pane = (m,x,y,z,w,h) => b.quad(m,[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]);
  function pipe(m,r,...pts) {
    for (let i=1;i<pts.length;i++) b.rod(m,pts[i-1],pts[i],r,r,6);
  }
  box('tile:#a69b8a',0,-.12,-2.6,8.8,.12,5.2);
  box('plaster:#706457',0,0,-5.1,8.8,4.5,.2);
  for (const x of [-4.32,.32,4.32]) {
    box(stone,x,0,-2.5,.16,3.24,5);
    box(stone,x,3.24,-2.954,.16,1.26,4.092);
  }
  box('tile:#ad9f8d',-2,.01,-4.986,4.48,2.72,.026);
  box('plaster:#c9bba5',-2,2.73,-2.97,4.48,1.77,4.06);
  box('brick:#b1987c',0,3.24,-1.03,8.47,1.26,.24);
  box('stone:#978a7f',.55,0,-.61,.62,3.24,.84);
  for (const y of [.12,.87,1.62,2.37,3.12]) pane('#665f55',.55,y,-.185,.61,.009);
  box(steel,.505,2.64,-.157,.217,.161,.035);
  sign(.505,2.72,-.136,.193,.13,'۶۱','','#203859','#efeae0');
  box('#ded4bc',.505,2.48,-.16,.135,.119,.024);
  pipe(dark,.014,[.406,0,-.14],[.406,2.38,-.14],[.595,2.44,-.14],[.63,3.32,-.24]);

  // The host building's cream accordion grille: three double rows of scissors.
  box('#27231f',2.55,0,-1.53,3.38,3.25,.18);
  for (const y of [.028,3.15]) box(paint,2.55,y,-.365,3.38,.075,.12);
  for (let j=0;j<=20;j++) {
    const x=.91+j*.164;
    box(paint,x,.09,-.368,j%10 ? .023 : .058,3.09,.041);
    if (j===20) continue;
    for (const y of [.32,.61,1.35,1.64,2.37,2.66]) {
      for (const s of [0,1]) {
        const l=y+.29*s, r=y+.29*(1-s), z=-.337+.026*s;
        b.quad(paint,[x-.014,l,z],[x+.014,l,z],[x+.178,r,z],[x+.15,r,z]);
      }
      pane('#9c8d70',x,y-.012,-.344,.021,.024);
    }
  }
  for (const y of [1.01,1.87]) {
    box(steel,2.55,y,-.32,.18,.052,.044);
    pipe(dark,.011,[2.52,y,-.28],[2.52,y+.068,-.28],[2.58,y+.068,-.28],[2.58,y,-.28]);
    box('metal:#aa8859',2.55,y-.068,-.28,.092,.081,.047);
  }

  // Shallow, dark counter space visible through the shop door.
  box('tile:#918578',-2,0,-4.13,4.4,.93,.69);
  box(steel,-2,.93,-4.13,4.47,.062,.78);
  box(dark,-2,1.02,-4.94,4.46,.042,.044);
  for (const x of [-3.45,-.79]) for (const z of [-1.05,-2.52,-3.79]) {
    b.disc(dark,x,z,2.65,.098,.098,.08,12);
    b.lathe('glow:#fff3dc',x,z,2.59,[[0,0],[.056,.007],[.079,.062]],12);
  }
  pane(glass,-2.84,.06,-1.38,2.8,2.39);
  for (const x of [-4.21,-3.55,-1.48,-.117,.186]) box(steel,x,0,-.535,.046,2.53,.074);
  box(dark,-2.01,2.421,-.56,4.49,.114,.19);
  box('stone:#b9b3a5',-.77,.001,-.361,1.25,.015,.153);
  // Door leaf tucked in against the cooler, paired tubular pulls.
  b.quad(glass,[-1.49,.035,-.5],[-1.49,.035,-1.67],[-1.49,2.42,-1.67],[-1.49,2.42,-.5]);
  for (const y of [.015,2.356]) box(steel,-1.49,y,-.619,.043,.076,.24);
  for (const s of [-1,1]) {
    const x=-1.49+.063*s;
    pipe(steel,.014,[-1.49,.93,-1.53],[x,.93,-1.53],[x,1.34,-1.53],[-1.49,1.34,-1.53]);
  }
  // Narrow printed jamb, only the left strip of the list is legible.
  box('#eec956',.058,.09,-.481,.35,2.257,.038);
  sign(.058,2.19,-.457,.349,.144,'تهیه غذا ویلا','','transparent','#af2526');
  for (let i=0;i<16;i++) {
    const y=2.01-.117*i, blue=i===0||i===6;
    if (i===4||i===9) {
      sign(.064,y,-.457,.29,.093,i===4?'گوسفندی':'پلو با مرغ','','transparent','#483223');
      continue;
    }
    for (let j=0;j<3;j++) pane(blue?'#2d3972':'#63482b',.183-.087*j,y,-.456,
      .072-.011*((i+j)%3),blue?.054:.012+.009*((i*j+1)%3));
  }
  box(steel,-.101,1.49,-.434,.093,.069,.061);

  // Red merchandiser with a lit door edge, wire shelves and three ranks of bottles.
  const cx=-2.266;
  box(red,cx,.051,-.907,1.49,2.191,.798);
  box(dark,cx,0,-.848,1.402,.059,.861);
  box('#272322',cx,.55,-.499,1.365,1.485,.03);
  for (const s of [-1,1]) {
    box(red,cx+.712*s,.061,-.408,.065,2.16,.239);
    box(steel,cx+.734*s,.06,-.281,.019,2.17,.029);
    box(s>0?'glow:#ff8b38':paint,cx+.661*s,.534,-.286,.026,1.56,.026);
  }
  for (const y of [.44,.526,2.039,2.206]) box(paint,cx,y,-.31,1.415,.021,.041);
  for (const y of [.07,2.064]) box(red,cx,y,-.416,1.378,y>2?.14:.366,.214);
  sign(cx+.34,2.134,-.303,.46,.115,'','Shop','transparent','#f5d6b3');
  for (let i=0;i<9;i++) {
    const x=cx-.59+i*.146, h=.17+.07*Math.sin(i*2);
    b.quad(i%2?'#879da7':'#ceccbb',[x-.06,.082,-.303],[x+.05,.082,-.303],
      [x+.114,.18+h,-.303],[x+.048,.19+h,-.303]);
  }
  for (let i=0;i<46;i++) {
    const x=cx+.636*Math.sin(i*42.11), y=.259+.114*Math.cos(i*13.9);
    b.quad('#d7dad0',[x-.018,y,-.298],[x,y-.012,-.298],[x+.017,y,-.298],[x+.009,y+.011,-.298]);
  }
  for (let j=0;j<3;j++) {
    const y=.573+.481*j;
    box(steel,cx,y-.035,-.401,1.34,.033,.162);
    for (let i=0;i<12;i++) {
      const x=cx-.589+.107*i, milk=j===1 && i<7, water=j===2;
      const label=water?'#437ead':milk?'#69865b':'#cb3830';
      b.lathe(milk?'#e4dfc8':water?'#95b0b4':'#311d1a',x,-.406,y,
        [[.045,0],[.048,.035],[.045,.23],[.022,.278],[.02,.315]],8);
      b.lathe(label,x,-.406,y,[[.048,.075],[.047,.149]],8);
      b.disc(label,x,-.406,y+.312,.023,.023,.025,8);
    }
  }
  pane(glass,cx,.55,-.304,1.315,1.49);
  for (const x of [-3.78,-3.099]) for (const z of [-.21,-.65]) box(steel,x,0,z,.029,.771,.029);
  box(steel,-3.44,.77,-.43,.767,.045,.528);
  box('metal:#684637',-3.44,.815,-.43,.74,.018,.5);

  // Green scan lines and a handset in a narrow oval on the black ticker.
  box(dark,-2,2.48,-.515,4.48,.78,.785);
  pane('#131915',-2,2.526,-.116,4.388,.683);
  sign(-1.601,2.851,-.107,2.876,.63,'سرویس رایگان','','transparent','#54ffbe');
  for (let i=0;i<31;i++) {
    const a=2*Math.PI*i/31;
    pane('#54ffbd',.001+.117*Math.cos(a),2.87+.246*Math.sin(a),-.104,.033,.035);
  }
  for (let i=-3;i<=3;i++)
    pane('glow:#48ffc0',-.021+.005*i*i,2.864+i*.04,-.103,Math.abs(i)===3?.08:.043,.032);
  for (let j=0;j<16;j++) pane('#202921',-2,2.535+j*.043,-.092,4.375,.009);
  for (const x of [-4.171,-3.108,-2.042,-.976,.164]) box(dark,x,2.517,-.086,.009,.694,.012);

  // Equipment squeezed between the lintels and the projecting upper facade.
  function cooler(x,y,w,h,body) {
    box(body,x,y,-.517,w,h,.819);
    box(paint,x,y+.095,-.103,w-.14,h-.159,.026);
    for (let i=0;i<28;i++) {
      const v=y+.137+i*(h-.253)/27;
      box('metal:#857f73',x,v,-.081,w-.202,.018,.023);
      for (const s of [-1,1]) box(steel,x+w*.5*s,v,-.51,.021,.017,.636);
    }
    for (const s of [-1,1]) box(paint,x+s*w*.141,y+.118,-.069,.026,h-.202,.02);
    box(body,x,y+h*.762,-.042,.239,.088,.024);
    box('metal:#6e503d',x,y-.037,-.512,w+.031,.038,.865);
    for (const s of [-1,1]) box(dark,x+w*.36*s,y-.083,-.52,.04,.05,.844);
  }
  cooler(-.645,3.378,1.007,1.042,'metal:#417476');
  cooler(3.564,3.328,1.182,1.15,'metal:#526886');
  box('metal:#d1c5af',.582,3.338,-.555,.573,.648,.541);
  for (let i=0;i<14;i++) pane('#655241',.69,3.376+.037*i,-.277,.29,.025);
  for (const x of [.255,.905]) {
    box('metal:#694d3a',x,3.281,-.244,.034,1.22,.037);
    box(dark,x,3.264,-.567,.043,.05,.733);
  }
  box(paint,1.325,4.064,-.82,.198,.213,.205);
  pane(dark,1.33,4.093,-.712,.065,.132);
  for (let j=0;j<3;j++) {
    const wire=[];
    for (let i=0;i<=12;i++) wire.push([-4.22+.593*i,4.32-.192*j-.25*Math.sin(i*.697+j),-.844+.024*j]);
    pipe(dark,.009,...wire);
  }
  for (const x of [-3.61,-2.29,-1.585,1.027,2.284]) {
    pipe('#62554a',.013,[x,4.44,-.87],[x-.048,3.77,-.824],[x-.011,3.29,-.818]);
    box(steel,x-.051,3.687,-.857,.066,.025,.11);
  }
  pipe(steel,.03,[.416,3.493,-.259],[.86,3.719,-.223],[1.44,3.411,-.369],
    [1.685,3.362,-.42],[2.62,3.407,-.402],[3.036,3.524,-.376]);
  pipe(dark,.012,[2.479,4.5,-.69],[2.479,3.366,-.709],[1.184,3.308,-.655],[1.02,4.173,-.72],[1.26,4.173,-.72]);
  pipe('#574636',.017,[-1.03,4.5,-.077],[-.926,3.366,-.068],[-.862,3.314,-.089]);

  // Two storeys above the takeaway. Paired shades, blind strips and deep sienna spandrels.
  box(cream,0,4.5,-2.944,8.8,7.63,4.512);
  box(cream,0,4.5,-.555,8.8,1.12,.266);
  box(cream,0,7.19,-.555,8.8,1.817,.266);
  box(cream,0,10.64,-.555,8.8,1.49,.266);
  box(cream,0,5.62,-.555,4.21,1.57,.266);
  for (const s of [-1,1]) {
    const x=s*3.073;
    box(cream,s*4.204,5.62,-.555,.392,1.57,.266);
    for (const [y,h] of [[4.5,1.119],[7.19,1.816],[10.64,1.45]]) box(band,x,y,-.396,1.899,h,.068);
    for (const y of [7.174,10.618]) box('concrete:#bba88f',x,y,-.394,2.095,.075,.574);
    pane('#514d49',x,5.62,-.65,1.94,1.57);
    for (let i=0;i<49;i++) pane('#79726a',x,5.634+i*.031,-.64,1.889,.013);
    pane(glass,x,5.62,-.621,1.924,1.57);
    for (const u of [-.922,-.307,.307,.922]) box(stone,x+u,5.62,-.563,.054,1.101,.086);
    for (const u of [-.922,0,.922]) box(stone,x+u,6.722,-.563,.054,.468,.086);
    box(stone,x,6.703,-.56,1.896,.053,.095);
  }
  for (let i=-2;i<=2;i++) box(cream,i*2.038,9.007,-.555,Math.abs(i)===2?.648:.177,1.634,.266);
  for (let i=0;i<4;i++) {
    const x=(i-1.5)*2.038;
    pane('#24232a',x,9.007,-.648,1.868,1.633);
    pane(glass,x,9.01,-.619,1.857,1.625);
    for (const u of [-.899,0,.899]) box(stone,x+u,9.007,-.579,.058,1.633,.087);
  }
  box('concrete:#baa88d',0,11.44,-.39,8.8,.042,.128);
  box(steel,0,12.13,-2.713,8.8,.088,4.974);
  box(steel,-1.928,4.207,-.238,.331,8.264,.332);
  box(steel,-1.928,4.212,-.55,.324,.299,.62);
  for (const y of [5.08,6.89,8.74,10.56,12.32]) box(dark,-1.928,y,-.546,.304,.03,.337);
  for (const y of [4.23,5.08,6.89,8.74,10.56,12.32]) box('metal:#858882',-1.928,y,-.238,.35,.027,.347);
  box(steel,-1.928,12.416,-.303,.592,.537,.546);
  for (let j=0;j<3;j++) {
    const pts=[];
    for (let i=0;i<=10;i++) pts.push([-4.35+.868*i,8.31+.142*j-.63*Math.sin(i*.314+.227*j)+i*.034,-.334]);
    pipe(dark,.01,...pts);
  }
}
