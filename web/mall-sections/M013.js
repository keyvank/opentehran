export const section = {
  title: 'Palladium atrium floor • the double black threshold',
  fa: 'کف آتریوم پالادیوم، آستانهٔ دو نواره',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/3e0tebjkiJDSan-9cb302ea313e4af29b464116d681f3e6.jpg', // Balad poi_photo-3821505
    'https://cdn.balad.ir/crowd-images/all/original/3e0tebjkiJDSan-ddfa2aa091494d5aa0053629df41b989.jpg', // Balad poi_photo-3821513
    'https://cdn.balad.ir/crowd-images/all/original/3e0tebjkiJDSan-0d84991a88854a1ca52ea3a4787c3d20.jpg', // Balad poi_photo-3821511, stone detail
  ],
  observed: 'Below the food hall, silvery, streaked stone runs up to black borders that double across the passage between Goharbin and Springfield. Glass island counters face round gold display tables. A tall black planter stands against the passage pier.',
  estimated: 'Scaled from the people, cases and rails in the two high views. Slab divisions, individual veins, passage depth, jewellery and the partly hidden sides of the kiosk are approximations. The upper gallery is cut back to its edge.',
  camera: [-5.2, 1.74, 3.8], target: [-2.08, .82, -1.62],
};

export function draw(b, sign) {
  const box = b.box.bind(b), flat = b.floor.bind(b), rod = b.rod.bind(b), disc = b.disc.bind(b);
  const black = 'stone:#17171e', trim = 'metal:#26252a', chrome = 'metal:#c6c8c6', gold = 'metal:#d6a25f';
  const cream = 'stone:#e4d6c3', white = 'plaster:#f6f2ec', pane = 'glass:#b7d9de', led = 'glow:#fff3dc';
  let state = 1305;
  const rand = () => (state = state * 16807 % 2147483647) / 2147483647;
  const glass = (l, r, z, y, h) => b.quad(pane, [l,y,z], [r,y,z], [r,y+h,z], [l,y+h,z]);

  // Sawn slabs: the long broken mineral streaks run perpendicular to the shopfront.
  box('stone:#978d83',0,-.224,-1.27,17.6,.22,10.98);
  const tones = ['#d3cabe','#cdc6bc','#d1c9be','#d5d0c6','#c9c4ba'];
  for (let i=0; i<16; i++) for (let j=0; j<4; j++) {
    const x = -8.8 + i*1.1, z = -2.45 + j*1.6, phase = rand()*6.28, drift = (rand()-.5)*.084;
    flat('stone:'+tones[Math.floor(5*rand())],x+.55,z+.8,1.096,1.596,0);
    for (let k=0; k<7; k++) {
      const axis = x+.117+k*.138+rand()*.025, step = .067+rand()*.13, start = z+.005+rand()*(1.59-8*step);
      const tone = rand()<.39 ? 'stone:#e4dcd1' : rand()<.6 ? 'stone:#b8b2a6' : 'stone:#c1b9af';
      let a = axis, v = start, r = .001;
      for (let m=1; m<=8; m++) {
        const c = axis+.031*Math.sin(m+phase+k*.49)+.03*(rand()-.5)+drift*(m-4)*.21;
        const w = m===8 ? .001 : .002+rand()**3*.023;
        b.quad(tone,[a-r,.001,v],[c-w,.001,v+step],[c+w,.001,v+step],[a+r,.001,v]);
        if(rand()<.4) b.quad(tone,[a+r,.001,v],[c+w+.03,.001,v+step],[c+w+.038,.001,v+step],[a+r+.003,.001,v]);
        a = c; v += step; r = w;
      }
    }
  }
  flat('glass:#dae3e0',0,.75,17.6,6.4,.0025);
  flat('stone:#bfbab2',0,-4.715,17.6,4.09,0);
  flat(black,0,-2.56,17.6,.22,.003);
  flat(black,2.5,-3.28,3.5,.22,.003);
  for (const x of [.86,4.14]) flat(black,x,-5.075,.22,3.37,.003);
  for (const x of [-8.25,8.45]) flat(black,x,-2.33,x<0?1.1:.7,.26,.004);
  flat(black,8.7,.875,.2,6.15,.004);
  flat(black,0,4.085,17.6,.27,0);
  for (const [x,w] of [[-8.25,1.1],[-1.275,.75],[4.66,.82],[8.45,.7]]) {
    box(cream,x,0,-3.1,w,3.49,Math.abs(x)>8?1.5:.86);
    box(black,x,0,-3.09,w+.01,.065,Math.abs(x)>8?1.51:.87);
  }
  box('plaster:#504a47',0,0,-6.76,17.6,3.5,.08);
  box('#373238',-.075,0,-4.72,1.65,3.48,4.06);
  box('wood:#54463a',4.93,0,-5.1,.16,3.48,3.2);
  box(pane,4.27,.1,-5.1,.015,2.7,3.13);
  box(trim,4.55,.015,-5.1,.62,.13,3.13);
  box(led,4.55,.145,-5.1,.6,.018,3.13);
  for (let i=0;i<5;i++) box(i%2?'fabric:#a59b94':'fabric:#4b4e56',4.56,.163+.114*i,-4.95,.36,.111,.64);
  box(white,0,3.48,-4.47,17.6,.17,4.6);
  for (const z of [-2.32,-4.12,-5.92]) for (let i=-5; i<=5; i++)
    disc(led,1.55*i,z,3.462,.09,.09,.02,8);

  // The gold lettering, patterned black panel and scalloped necklace stands.
  box('#201f26',-4.025,2.75,-2.73,9.55,.73,.5);
  sign(-5,3.11,-2.47,2.28,.49,'','Goharbin','transparent','#f7cd8b');
  sign(-.42,3.11,-2.47,1.35,.49,'گوهربین','','transparent','#f7cd8b');
  box('fabric:#211b1a',-.28,.06,-2.66,1.21,2.69,.13);
  for (let j=0;j<13;j++) for (let i=0;i<5;i++) {
    const x=-.77+i*.22+j%2*.1, y=.19+.194*j;
    b.quad('fabric:#3c3029',[x-.1,y,-2.59],[x,y-.091,-2.59],[x+.1,y,-2.59],[x,y+.091,-2.59]);
  }
  for (const x of [-.89,.33]) box(gold,x,.06,-2.58,.018,2.69,.026);
  box(white,-1.275,1.79,-2.657,.54,.32,.03);
  rod('#ae3942',[-1.275,1.95,-2.64],[-1.275,1.95,-2.627],.077,.077,14);
  rod(white,[-1.32,1.91,-2.62],[-1.23,1.99,-2.62],.012);
  sign(-.28,1.8,-2.57,.4,.42,'','G','transparent','#e6b471');
  sign(-.28,1.5,-2.57,1.04,.22,'','Goharbin','transparent','#edc886');
  box(gold,.54,.84,-2.57,.4,.07,.29);
  box(led,.54,1.74,-2.59,.38,.032,.24);
  box('stone:#766f6d',-4.68,0,-4.69,6.04,.055,4);
  box('#322f32',-4.68,0,-6.61,6.03,3.46,.16);
  for (let i=0; i<3; i++) {
    const x=-6.69+2.01*i;
    glass(x-1,x+1,-2.705,.055,2.695);
    box(chrome,x,.05,-2.7,2.01,.035,.075);
    box('wood:#594334',x,.05,-5.44,2,.81,.65);
    box(led,x,.86,-5.44,2,.035,.65);
    box(pane,x,.9,-5.44,2,.37,.65);
    box(chrome,x,1.26,-5.119,2,.026,.02);
    for(let n=-2;n<=2;n++) {
      box(trim,x+n*.36,.9,-5.4,.23,.09,.28);
      disc(gold,x+n*.36,-5.4,.99,.073,.064,.021,8);
      box('metal:#8d7556',x+n*.36,1.58,-6.5,.015,1.63,.02);
    }
  }
  for (const [x,h] of [[-7.06,1],[-6.06,.8],[-5.04,1.08],[-2.17,.92]]) {
    const z=-3.27;
    disc(trim,x,z,.055,.18,.18,.04,12);
    for (const s of [-1,1]) {
      rod(trim,[x,.09,z],[x+.17*s,h*.56,z],.035,.021);
      rod(trim,[x+.17*s,h*.56,z],[x+.13*s,h,z],.021,.032);
    }
    disc(gold,x,z,h,.39,.33,.045,18);
    disc('glow:#ffd090',x,z,h+.045,.37,.31,.012,18);
    b.lathe('fabric:#1d1b28',x,z,h+.057,[[.085,0],[.058,.09],[.145,.25],[.072,.36],[0,.36]],10,.63);
    for(const s of [-1,1]) {
      rod(gold,[x+.085*s,h+.35,z+.065],[x,h+.225,z+.091],.008);
      disc(trim,x+s*.247,z+.06,h+.058,.065,.065,.042,8);
    }
    b.ball(led,x,h+.217,z+.095,.019,.027,.014,6);
  }
  box('metal:#2e2828',-3.56,.055,-3.86,1.48,2.7,.13);
  // Facets of the tall twisted metallic feature in the window.
  for(let i=0;i<24;i++) {
    const p=(t,r)=>[-3.56+.19*Math.sin(t*.48)+r*Math.sin(t*.59),.06+.112*t,-3.35+r*Math.cos(t*.59)];
    for(let k=-3;k<3;k++) {
      const r=k*.137;
      b.quad([gold,chrome,trim,'metal:#a47848'][Math.floor(rand()*4)],p(i,r),p(i,r+.137),p(i+1,r+.137),p(i+1,r));
    }
  }

  // Warm timber recesses opposite the black planter; bed window returns at right.
  box('#39383e',6.51,2.75,-2.73,4.58,.73,.5);
  sign(6.6,3.115,-2.47,2.82,.47,'','SPRINGFIELD','transparent','#edffff');
  box('wood:#957859',6.58,0,-4.15,3.02,2.75,.12);
  glass(5.07,8.1,-2.73,.02,2.73);
  for (const x of [5.66,7.53]) {
    box('wood:#ba8250',x,.32,-3.72,.97,2.43,.74);
    box('#92afb6',x,.42,-3.338,.82,2.22,.032);
    box(led,x,.32,-3.52,.9,.03,.43);
  }
  for (let i=0;i<6;i++) box(i%2?'wood:#ce8756':'#60292a',6.6,.61+i*.25,-3.63,.88,.14,.57);
  box('wood:#684637',9.98,0,.79,2.36,.1,6.22);
  box(cream,11.12,.1,.79,.08,3.42,6.22);
  box(pane,8.81,.1,.79,.02,2.66,6.22);
  box(white,9.9,2.76,.79,2.64,.72,6.22);
  box(cream,10,0,-2.35,2.42,3.48,.13);
  for (let i=0;i<3;i++) box(white,9.9,3.48+i*.397,.79,2.7+i*.16,.39,6.22);
  box(black,9.9,4.66,.79,3.06,.044,6.22);
  box('wood:#8b5a3a',8.55,4.7,-2.1,1.25,2.4,.83);
  box('plaster:#ffefd6',10.7,4.7,1.1,.18,2.4,5.6);
  box(pane,8.58,4.71,1.1,.02,1.05,5.6);
  box('fabric:#b9a08c',10.91,.1,-.68,.22,1.48,2.3);
  box('fabric:#e6dace',9.85,.21,-.68,2,.43,2.08);
  box('fabric:#bea9a1',9.24,.64,-.68,.66,.05,2.11);
  for (const z of [-1.17,-.19]) b.ball('fabric:#fcf0dc',10.42,.71,z,.28,.13,.43,8);

  // Low, glazed cabinets ringing the work space beside the void.
  function cabinet(x,z,w,d) {
    flat('stone:#988e80',x,z,w+.035,d+.035,.005);
    box(gold,x,.01,z,w-.08,.13,d-.08);
    box('#e8e4de',x,.14,z,w,.73,d);
    box(trim,x,.87,z,w+.018,.035,d+.018);
    box('#56252a',x,.905,z,w-.04,.055,d-.04);
    box(pane,x,.96,z,w,.34,d);
    for (const s of [-1,1]) {
      box(led,x,1.28,z+d*.49*s,w,.021,.022);
      for (const t of [-1,1]) box(chrome,x+t*w*.49,.96,z+d*.49*s,.016,.34,.016);
    }
    for(let i=-1;i<=1;i++) for(const s of [-1,1]) {
      box('#ece3d9',x+i*w*.29,.962,z+s*d*.21,w*.23,.036,d*.29);
      disc(gold,x+i*w*.29,z+s*d*.21,1,.051,.041,.018,8);
    }
  }
  for (const x of [1.73,4.07]) {
    cabinet(x,1.27,2.18,.61);
    box(gold,x,.015,3.36,1.04,.18,.48);
    box('glow:#d6efff',x,.195,3.36,1.04,.93,.41);
  }
  for (const x of [.66,5.14]) {
    cabinet(x,2.36,.6,1.48);
    box('glow:#f0a3ae',x-.304,.2,2.36,.015,.59,1.34);
    for(let i=-5;i<=5;i++) box(white,x-.314,.2,2.36+i*.119,.014,.59,.056);
  }
  box('#dedbd6',2.9,.01,3.36,1.25,1.05,.55);
  for (const [x,z] of [[4.05,-2.95],[-8.37,2.08],[-4.8,3.91]]) {
    disc(trim,x,z,.005,.215,.215,.87,16);
    disc('stone:#a79c8e',x,z,.875,.19,.19,.016,16);
    for(let i=0;i<21;i++) {
      const u=Math.cos(i*2.4),v=Math.sin(i*2.4), h=1.09+rand()*.35;
      b.quad(i%2?'#385635':'#587240',[x,.89,z],[x+.13*u-.057*v,h-.1,z+.13*v+.057*u],
        [x+.28*u,h,z+.28*v],[x+.13*u+.057*v,h-.1,z+.13*v-.057*u]);
    }
  }

  box(cream,0,3.65,-4.45,17.6,1.02,4.62);
  box(black,0,4.67,-2.26,17.6,.055,.25);
  for (const [y,z,l,n] of [[.02,4.1,-4.4,12],[4.725,-2.26,-8.8,16]]) {
    rod(chrome,[l,y+1.05,z],[8.8,y+1.05,z],.037);
    for (let i=0;i<n;i++) {
      const x=l+1.1*i;
      glass(x+.007,x+1.093,z,y+.045,1);
      box(chrome,x,y,z-.045,.029,1.045,.04);
      for(const h of [.22,.89]) box(chrome,x,y+h,z,.139,.04,.084);
    }
  }
}
