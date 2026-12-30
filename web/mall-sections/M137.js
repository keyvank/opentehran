export const section = {
  title: 'Metal door bay beside the Karsan Safar lightbox',
  fa: 'درهای فلزی کنار تابلوی کارسان سفر',
  photos: [
    // Balad, Atlas Mall, Niavaran — poi_photo-2862826 (upper right), 3566432, 3566433.
    'https://cdn.balad.ir/crowd-images/all/original/9a654601e8ff4c71b62c87b2e1f0c8b8-image_picker4452061d-1011-4ba5-b6e6-c9986e94010a.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/ad093a725e884bac8329277ee5e0c2f5-image_picker2bd48ffe-f290-4274-9b30-ad8e56c591fa.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/e71d5812a47f48c1b9976fdb992d0873-image_pickera152dbfb-fe5c-46da-8daf-3b083f26f99a.jpg'
  ],
  observed: 'A yellow کارسان سفر panel separates the glazed شانا display from a black wall. A narrow metallic front with a red notice and a plate above it sits beside a wider grey door with a closer and triangular warning.',
  estimated: 'The photos do not establish lift glazing or the function of the narrow panel. This study focuses on the visible service bay. Dimensions, lower hardware hidden by cars, glazing build-up and skyline artwork are approximate.',
  camera: [1.3, 1.64, 4.14], target: [.08, 1.51, 0]
};

export function draw(b, sign) {
  const box = (...args) => b.box(...args);
  const black = 'metal:#202225', steel = 'metal:#b8b8b2', edge = 'metal:#e4e0d4';
  const shade = '#101419', warm = 'metal:#c5b396', light = 'glow:#fff3d4';
  const face = (k, x, y, z, w, h) => b.quad(k, [x,y,z], [x+w,y,z], [x+w,y+h,z], [x,y+h,z]);
  const line = (k, z, x, y, u, v, w) => {
    const r = .5*w/Math.hypot(u-x,v-y), dx = (y-v)*r, dy = (u-x)*r;
    b.quad(k, [x+dx,y+dy,z], [u+dx,v+dy,z], [u-dx,v-dy,z], [x-dx,y-dy,z]);
  };

  // Pale square slabs, a darker course along the aisle and light spilling from the panel.
  box('stone:#918b83', 0,-.17,2, 16,.162,8);
  const stone = ['#e1dbd1','#e7e1d7','#ded9d1','#e4dfd6'];
  for (let i=-10; i<10; i++) for (let j=-2; j<8; j++) {
    const color = j === 4 ? '#aca59a' : i === -3 && j === 0 ? '#efe4b6' : stone[(3*i+j*j+41)%4];
    b.floor('stone:'+color, i*.8+.4,j*.8+.4,.795,.795,0);
  }
  for (const [w,k,h] of [[.135,'#b3aca1',.001],[.064,'#817d77',.002],[.023,'#4c4a48',.003]])
    b.floor(k,0,w/2,16,w,h);
  box('plaster:#f6f2e9',0,3.46,2,16,.22,8);
  box('plaster:#eee8dd',0,3.12,-.66,16,.34,1.92);
  box(black,0,3.025,.016,16,.095,.086);
  for (const z of [.94,2.22,3.5,4.78]) for (let i=-5; i<=5; i++) {
    const x = i*1.42+.32;
    b.disc('metal:#918b82',x,z,3.444,.078,.078,.016,12);
    b.disc(light,x,z,3.44,.062,.062,.005,12);
  }
  for (const x of [-4.84,4.19]) {
    const z = 1.85;
    b.disc('#aea9a0',x,z,.001,.454,.454,.003,32);
    b.lathe(steel,x,z,0,[[.411,0],[.411,.087],[.398,.097],[.398,3.327],[.41,3.34],[.41,3.46]],32);
    b.disc('plaster:#f5f3ed',x,z,.096,.419,.419,3.236,32);
    for (const d of [-1,1]) box('metal:#8c8981',x,.096,z+d*.418,.01,3.236,.004);
  }

  // Black facing is stopped at each jamb; the door skins sit back from the returns.
  box(shade,.36,0,-.22,6.28,3.03,.22);
  for (const [l,r,y] of [[-2.78,-1,0],[-1,-.16,2.2],[-.16,.82,0],[.82,2.1,2.2],[2.1,3.5,0]]) {
    const mid = (l+r)/2;
    for (const [lo,hi] of [[y,2.2],[2.2,3.025]]) if (hi>lo)
      box(mid<0?'stone:#29292a':'stone:#222427',mid,lo,-.055,r-l-.006,hi-lo-.005,.11);
    if (!y) box(black,mid,0,.005,r-l,.085,.018);
  }
  for (const [x,w,t,trim,skin] of [[-.58,.84,.081,warm,'metal:#a99e8d'],[1.46,1.28,.046,'metal:#60605e','metal:#92938f']]) {
    box(trim,x,2.2-t,-.034,w,t,.112);
    box(black,x,2.185-t,-.048,w-2*t,.015,.05);
    for (const side of [-1,1]) {
      box(trim,x+side*(w-t)/2,0,-.034,t,2.2-t,.112);
      box(edge,x+side*(w/2-t+.006),0,.023,.009,2.2-t,.004);
      box(shade,x+side*(w/2-t-.007),0,-.067,.014,2.2-t,.084);
    }
    box(skin,x,.019,-.052,w-2*t-.022,2.155-t,.059);
    box(steel,x,.006,.007,w-2*t,.012,.104);
    for (const z of [.008,.027,.046]) box('metal:#646562',x,.018,z,w-2*t,.002,.003);
    box('metal:#767672',x,.03,-.021,w-2*t-.027,.087,.006);
  }
  box(warm,-.58,2.2,.018,.149,.246,.036);
  face('metal:#887963',-.622,2.238,.037,.084,.162);
  face('metal:#b7aa93',-.611,2.249,.039,.061,.14);
  for (const [x,w,k] of [[-.79,.037,'#b7aa93'],[-.75,.012,'#cec0a3'],[-.482,.071,'#a29785']])
    face(k,x,.126,-.021,w,1.968);
  face('#eee3ce',-.672,1.49,-.014,.184,.259);
  face('#c74631',-.645,1.532,-.012,.13,.177);
  for (const y of [1.567,1.593,1.669]) face('#f7dec3',-.627,y,-.01,.094,.009);

  // Articulated closer, hinges, lever and the small warning on the wider leaf.
  box(steel,1.037,2.032,.018,.206,.068,.084);
  box(black,1.139,2.038,.018,.011,.056,.075);
  box(steel,1.201,2.16,.044,.086,.029,.045);
  b.rod(steel,[.994,2.105,.043],[1.098,2.131,.181],.011);
  b.rod(steel,[1.098,2.131,.181],[1.2,2.173,.06],.009);
  b.disc(black,1.098,.181,2.118,.015,.015,.026);
  for (const y of [.23,1.06,1.8]) b.disc(steel,.868,.019,y,.014,.014,.104,10);
  box('metal:#545858',1.959,.887,-.014,.052,.203,.024);
  b.rod(steel,[1.959,1.036,-.006],[1.959,1.036,.068],.022);
  b.rod(edge,[1.959,1.036,.068],[1.834,1.036,.068],.014);
  face('#eee9d9',1.352,1.57,-.019,.216,.204);
  for (const [w,z,k] of [[.086,-.016,shade],[.069,-.013,'#efbb32']])
    b.quad(k,[1.46-w,1.646-w*.46,z],[1.46+w,1.646-w*.46,z],[1.464,1.646+w*1.19,z],[1.456,1.646+w*1.19,z]);
  line(shade,-.01,1.46,1.654,1.46,1.698,.012);
  face(shade,1.454,1.633,-.01,.012,.012);
  box('#245147',2.93,1.587,.016,.59,.524,.029);
  face('#e5dfcd',2.779,1.699,.032,.302,.39);
  for (let i=0; i<9; i++) face('#b1ad9f',2.805,1.752+i*.033,.036,i%3===0?.194:.244,.009);

  // Glazed advertising blade: thin rolled bezel and the faint stepped skyline under the heading.
  box(black,-1.95,.016,.084,1.66,3.009,.168);
  face('glow:#dfdb61',-2.721,.112,.17,1.542,2.856);
  for (const x of [-2.743,-1.157]) box('metal:#39372c',x,.075,.175,.038,2.918,.025);
  for (const y of [.078,2.97]) box(black,-1.95,y,.175,1.564,.031,.025);
  const ink = '#b7b557';
  for (const [x,w,h] of [[-2.56,.16,.32],[-2.35,.17,.48],[-2.08,.24,1.12],[-1.81,.16,.56],[-1.59,.18,.4],[-1.375,.14,.22]]) {
    const tiers = h>1?6:2;
    for (let i=0; i<tiers; i++) {
      const a = w*(1-i/tiers)/2, y = .757+i*h/tiers;
      for (const d of [-1,1]) face(ink,x+d*a,y,.173,.009,h/tiers);
      face(ink,x-a,y+h/tiers,.173,2*a,.009);
    }
    line(ink,.173,x,.757+h,x,.862+h,.009);
  }
  for (const y of [2.216,2.352]) for (let i=0; i<7; i++)
    face(ink,-2.61+i*.192,y,.173,.112+(i%3)*.028,.017);
  face('glass:#fffbba',-2.721,.112,.181,1.542,2.856);
  sign(-1.95,2.612,.194,1.455,.345,'کارسان سفر','','transparent','#3a3c22');

  // Only the adjacent slice of the green window display is visible from the bay.
  box('plaster:#e7e3d8',5.75,0,-.09,4.5,3.025,.18);
  box('plaster:#254b40',-5.39,0,-1.391,5.22,3.12,.15);
  for (const x of [-7.98,-2.8]) box(black,x,0,-.66,.04,3.12,1.32);
  box('stone:#444840',-5.39,0,-.664,5.22,.136,1.32);
  box('metal:#766149',-5.39,2.458,-.746,5.22,.025,.025);
  for (const x of [-4.47,-4.29,-4.11]) {
    b.rod(warm,[x,3.12,-.39],[x,2.612,-.39],.008);
    b.disc(warm,x,-.39,2.573,.033,.033,.055,10);
    b.ball(light,x,2.525,-.39,.058,.068,.058,10);
  }
  for (const [x,k] of [[-3.54,'fabric:#eddbb8'],[-4.8,'fabric:#e1c4ab'],[-5.58,'fabric:#b95052'],[-6.59,'fabric:#cab797']]) {
    b.rod(warm,[x,2.46,-.75],[x,1.996,-.75],.006);
    for (const d of [-1,1]) {
      b.rod(warm,[x,2,-.75],[x+d*.204,1.922,-.75],.01);
      b.rod(k,[x+d*.153,1.864,-.75],[x+d*.271,1.622,-.75],.089,.115,10);
    }
    b.lathe(k,x,-.75,.76,[[.327,0],[.314,.055],[.172,.715],[.215,1.078],[.18,1.17],[.082,1.206]],20,.52);
    b.disc('fabric:#af8666',x,-.75,1.452,.182,.098,.035,20);
  }
  for (let i=0; i<3; i++) {
    const x = -8+1.74*i;
    face('glass:#bddfda',x,.096,.008,1.735,2.929);
    box(black,x+1.734,0,.01,.018,3.03,.043);
  }
  box(black,-5.39,0,.021,5.22,.098,.063);
  sign(-3.623,2.243,.041,1.051,.379,'شانا','','transparent','#edfbff');
}
