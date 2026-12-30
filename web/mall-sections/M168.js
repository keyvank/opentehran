// Balad, Ava Center, review_photo-43296: bar seen past the concrete brace.
// Ava Platt DSC01414 and DSC08007: hex paving, ceiling and light fittings.
export const section = {
  title: 'Ava Platt · Coffee counter and chilled display',
  fa: 'آواپلت · پیشخوان قهوه و ویترین سرد',
  photos: [
    'https://cdn.balad.ir/crowd-images/review-photo/3JrSAGACoI8eCr.jpg',
    'https://avaplatt.com/wp-content/uploads/2022/06/DSC01414-1-1.jpg',
    'https://avaplatt.com/wp-content/uploads/2022/06/DSC08007.jpg'
  ],
  observed: 'A pale stone surround frames amber-lit vertical flutes above a metal toe kick. Coffee grinders and a blue-lit glass case sit below four rows of dark-framed frosted panes, with cylindrical tins lined up on top. A balloon bunch and folding tray stand mark the left end.',
  estimated: 'Scaled from the staff and tray stand. The service aisle depth, concealed right end and contents of the case are approximate. The script beyond the case is obscured, so the counter is not attributed to a tenant.',
  camera: [-1.34, 1.63, 4.52], target: [-.26, 1.52, -.1]
};

export function draw(b) {
  const iron = 'metal:#282326', steel = 'metal:#aea69a', pearl = 'stone:#ede3d9';
  const glass = 'glass:#c2dfe5', amber = 'glow:#ffda8b', ice = 'glow:#a0ecff';
  const {sin, cos, PI} = Math;
  const face = (k,x,y,z,w,h) => b.quad(k,[x,y,z],[x+w,y,z],[x+w,y+h,z],[x,y+h,z]);

  // Two half-hexagons share a diagonal. Keep a fine, dark joint between stones.
  b.box('stone:#77675e',0,-.104,1.5,12,.1,7.8);
  const stone = ['stone:#cbbcb0','stone:#d7cabe','stone:#dfd3c7','stone:#e4d7c8'];
  for (let j = 0; j < 20; j++) for (let i = -20; i < 21; i++) {
    const x = .29*(i+.5*(j%2)), z = j*.29*Math.sqrt(3)/2;
    const p = n => [x+.165*sin(n*PI/3),0,z+.165*cos(n*PI/3)];
    const k = stone[(i*i+17*i+j*7+120)%4];
    b.quad(k,p(0),p(1),p(2),p(3)); b.quad(k,p(3),p(4),p(5),p(0));
  }
  b.box('plaster:#d8bfa9',0,0,-2.31,12,3.55,.18);
  b.box('tile:#e3d7cd',0,0,-2.19,9.3,1.46,.06);
  b.box('metal:#695d53',0,0,-1.89,6.88,.88,.53);
  b.box(steel,0,.88,-1.88,6.96,.052,.57);
  for (const s of [-1,1]) {
    b.box('wood:#9c7357',s*5.25,0,-2.10,1.5,3.4,.22);
    b.box('concrete:#978779',s*5.79,0,.42,.48,3.55,5.3);
    // Moss and folded leaves in the two planted recesses flanking the light box.
    b.box('#243325',s*3.54,1.455,-2.09,2,1.46,.26);
    for (let i = 0; i < 280; i++) {
      const a = i*2.4, x = s*(2.58+1.9*((i*.618034)%1)), y = 1.46+1.43*((i*.2397)%1);
      const z = -1.93+.055*sin(i), u = .07*cos(a), v = .08*sin(a);
      const k = ['#688241','#364a2c','#a0aa65','#465f39','#2a4027'][i%5];
      b.quad(k,[x-u,y+v,z],[x+v*.63,y+u*.58,z+.05],[x+u,y-v-.052,z+.09],[x-v*.64,y-u*.51,z+.036]);
    }
  }

  // Paired glazed doors: warm upper light, grey lower panes and a shelf of tins.
  b.box(iron,0,1.399,-2.038,5.074,1.472,.36);
  const panes = ['#938987','#a49ea2','glow:#dbcaac','glow:#fff1cc'];
  for (let i = 0; i < 14; i++) {
    const x = (i-6.5)*.36;
    for (let j = 0; j < 4; j++) {
      face(panes[Math.min(3,j+(i>11?1:0))],x-.172,1.425+j*.36,-1.85,.344,.34);
    }
    if (i < 12) for (let m = 0; m < 2; m++) {
      const u = x-.08+.16*m, h = .12+.061*sin(i*2+m);
      face(i%2?'#8a8081':'#a3988e',u-.047,1.425,-1.847,.094,h);
      face('#958c8b',u-.02,1.425+h,-1.847,.04,.055);
    }
    const can = i%3?'metal:#76483b':'metal:#925e45';
    b.disc(can,x,-2.02,2.871,.119,.119,.264,12);
    b.disc(iron,x,-2.02,3.135,.121,.121,.012,12);
    face('#a54837',x-.053,3.055,-1.899,.106,.027);
    b.rod(steel,[x-.06,2.88,-1.918],[x-.06,3.13,-1.918],.006,.006,5);
  }
  face('glass:#e2d9d4',-2.52,1.415,-1.838,5.04,1.44);
  for (let i = -7; i <= 7; i++) b.box(iron,i*.36,1.398,-1.838,i%2?.032:.019,1.478,.055);
  for (let j = 0; j <= 4; j++) b.box(iron,0,1.403+j*.36,-1.842,5.07,.024,.052);

  // Waterfall ends, recessed stainless plinth and individually rolled flutes.
  b.floor('#766152',0,.1,6.75,.79,.002);
  b.box(steel,0,0,-.026,6.59,.099,.722);
  b.box('wood:#794126',0,.099,-.034,5.62,.73,.752);
  for (const s of [-1,1]) b.box(pearl,3.08*s,0,0,.56,.831,.88);
  b.box(pearl,0,.831,0,6.72,.209,.88);
  b.box('stone:#fff6e8',0,1.04,0,6.728,.012,.888);
  b.box(amber,0,.81,.389,5.6,.02,.079);
  const bands = ['wood:#b96b34','wood:#d79044','wood:#eca955','glow:#ffbd55'];
  const levels = [.099,.57,.721,.784,.813];
  for (let i = 0; i < 48; i++) {
    const x = (i-23.5)*5.6/48;
    const p = (a,j) => [x+.057*sin(a*PI/6),levels[j],.341+.049*cos(a*PI/6)];
    for (let a = -3; a < 3; a++) for (let j = 0; j < 4; j++)
      b.quad(bands[j],p(a,j),p(a+1,j),p(a+1,j+1),p(a,j+1));
  }

  // Curved white machine casing, chrome rail, two hoppers and syrup pumps.
  b.box(iron,-2.1,1.052,-.067,.87,.32,.49);
  b.rod('#fff2da',[-2.52,1.229,.095],[-1.68,1.229,.095],.172,.172,16);
  for (const x of [-2.52,-1.68]) b.ball('#fff2da',x,1.229,.095,.07,.172,.172,8);
  b.box(steel,-2.1,1.087,.251,.82,.078,.048);
  b.box(iron,-2.1,1.385,-.023,.813,.023,.34);
  for (const x of [-1.44,-1.14]) {
    const h = x < -1.3 ? .2 : .1;
    b.disc(iron,x,.08,1.052,.101,.121,.038,10);
    b.disc(steel,x,.08,1.09,.075,.075,.142,10);
    b.lathe('#442b20',x,.08,1.232,[[.039,0],[.086,h*.47],[.091,h]],10);
    b.lathe(glass,x,.08,1.232,[[.042,0],[.09,h*.46],[.097,h+.029]],10);
    b.disc(iron,x,.08,1.258+h,.097,.097,.013,10);
  }
  b.box(iron,-.765,1.052,-.04,.36,.33,.41);
  b.box(steel,-.765,1.071,.175,.32,.269,.032);
  for (let i = 0; i < 8; i++) {
    const x = -.47+i*.135;
    b.lathe(i%3?'#74452b':'#45232b',x,-1.77,.932,[[.05,0],[.05,.225],[.018,.26],[.018,.327]],8);
    b.disc('#f3e7d8',x,-1.77,1.001,.051,.051,.081,8);
    b.box(iron,x+.025,1.256,-1.77,.089,.019,.02);
  }
  for (let i = 0; i < 10; i++) {
    const x = .3+i%5*.099, z = i<5?.23:.12;
    b.lathe(glass,x,z,1.052,[[.033,0],[.039,.125],[.036,.125],[.031,.01]],8);
    b.disc(steel,x,z,1.055,.035,.035,.005,8);
  }

  // Cold case: blue strips under the rails, glazed shelves and the bell cover.
  for (const y of [1.052,1.395]) {
    b.box(iron,1.926,y,0,2.054,.031,.647);
    b.box(ice,1.926,y+.005,.327,2.02,.019,.009);
  }
  for (const x of [.91,1.926,2.942]) for (const z of [-.31,.31])
    b.box(iron,x,1.083,z,.018,.312,.019);
  face('glow:#74bcd7',.91,1.083,-.315,2.032,.312);
  face(glass,.91,1.083,.315,2.032,.312);
  for (const x of [.915,2.937]) b.box(glass,x,1.083,0,.008,.312,.618);
  for (const y of [1.087,1.237]) {
    b.box(glass,1.926,y,.01,2.01,.012,.571);
    b.box(ice,1.926,y,.297,2.01,.007,.006);
    for (let i = 0; i < 6; i++) {
      const x = 1.096+i*.332;
      b.disc('#f1fbff',x,.048,y+.012,.143,.143,.016,10);
      b.lathe(i%3?'#f4dbc3':'#95513b',x,.048,y+.028,[[.108,0],[.108,.06],[.093,.079],[0,.079]],10);
    }
  }
  b.disc('wood:#bc8b5a',1.31,0,1.426,.149,.149,.029,16);
  b.lathe(glass,1.31,0,1.455,[[.139,0],[.139,.153],[.12,.175],[.045,.215],[.03,.236]],16);
  b.ball('wood:#c58b51',1.31,1.693,0,.042);
  b.box(glass,1.688,1.426,0,.31,.217,.3);
  for (let i = 0; i < 18; i++) b.box(i%2?ice:'#dbf7ff',1.59+i%3*.093,1.43+.03*(i%4),.088*sin(i),.051,.045,.054);

  // Tray jack and balloons at the service end.
  for (const s of [-1,1]) for (const t of [-1,1]) {
    const z = .769+s*.158;
    b.rod(steel,[-2.59+t*.217,.01,z],[-2.59-t*.206,.69,z],.011);
    b.rod(iron,[-2.59+t*.217,.005,z],[-2.59+t*.207,.047,z],.015);
  }
  for (let i = 0; i < 3; i++) b.disc(iron,-2.59,.769,.69+i*.017,.335-i*.039,.229,.02,16);
  b.disc('wood:#87503b',-2.93,.11,1.052,.103,.086,.093,10);
  for (const [x,y,z,c] of [[-.19,2.26,0,'#87588e'],[.11,2.39,-.07,'#e7958b'],[.23,2.17,0,'#ebaf35'],
    [-.01,2.09,-.09,'#87588e'],[-.13,2.105,.18,'#c9bb64'],[.11,2.295,.16,'#ebcf76'],[.188,2.01,.2,'#ee9083'],[-.04,2.562,.08,'#f3bb35']]) {
    b.rod('metal:#d8ab73',[-2.93,1.14,.11],[-2.93+x,y-.15,.11+z],.002,.002,4);
    b.ball(c,-2.93+x,y,.11+z,.137,.164,.133,10);
  }
  b.box('#282323',0,3.49,1.5,12,.1,7.8);
  for (let i = -6; i <= 6; i++) b.box('metal:#534946',i*.965,3.326,1.5,.045,.164,7.8);
  for (let j = -2; j < 6; j++) b.box('metal:#665850',0,3.332,j*.965,12,.158,.037);
  for (let j = 0; j < 4; j++) {
    const x = j*.965;
    b.rod(iron,[x,3.34,.965],[x,2.809,.965],.006);
    b.disc(steel,x,.965,2.78,.026,.026,.048,8);
    b.ball(amber,x,2.695,.965,.026,.057,.026,8);
    b.ball('glass:#ffcf9c',x,2.695,.965,.102,.107,.102,12);
  }
}
