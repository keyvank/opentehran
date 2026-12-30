export const section = {
  title: 'Sam Center · Montblanc corner lightboxes and glazing',
  fa: 'سام سنتر · قاب‌های نورانی و شیشهٔ کنج مون‌بلان',
  camera: [1.05, 1.65, 7.6],
  target: [0.72, 2.15, -0.6],
  photos: [
    'https://arcrealestate.ir/images/commercial/71/gallery/Sam1.jpg',
    'https://luxuryproperties.ir/uploads/images/images/properties-gallery/51/Sam2.jpg',
    'https://luxuryproperties.ir/uploads/images/images/properties-gallery/51/Sam3.jpg',
    'https://api2.kojaro.com/media/2021-6-ea9cec8b-6f25-4595-8275-77575d46798c-67c4610ac1067c5ba76763c0?w=1080&q=75',
    'https://cdn.mashreghnews.ir/d/old/files/fa/news/1392/2/6/312414_859.jpg'
  ],
  observed: 'At the right corner of the Fereshteh entrance, two blue pen displays meet across a polished upright. A mirror strip and close black horizontal blades wrap below both panes. The street window has a white Montblanc mark over small illuminated cases; white stones and a clipped shrub edge the return.',
  estimated: 'A close study of the street-level screens, not the upper facade. Scale from the risers, glazing build-up, case depths and hidden shop fittings are approximate. Pen artwork and reflected light are drawn in relief; the entrance and adjoining bays are cropped.'
};

export function draw(b, sign) {
  const black = 'metal:#171719', steel = 'metal:#b0aaa1', edge = 'metal:#ede4cf';
  const glass = 'glass:#b3c8d1', white = 'glow:#fff9e9', gold = 'metal:#c49c64';
  const box = (...args) => b.box(...args);
  const front = (x,y,d) => [x,y,d];
  function badge(at,x,y,d,r) {
    b.rod(black,at(x,y,d-.006),at(x,y,d),r,r,24);
    for (let i=0; i<6; i++) {
      const u=x+r*.45*Math.cos(i*Math.PI/3), v=y+r*.45*Math.sin(i*Math.PI/3);
      b.rod(white,at(u,v,d),at(u,v,d+.003),r*.39,r*.39,10);
    }
    b.rod(white,at(x,y,d),at(x,y,d+.004),r*.32,r*.32,12);
  }

  // The two different pen compositions sit behind glass, in local face coordinates.
  box(black,.83,1.02,-.83,1.58,2.88,1.58);
  for (const side of [false,true]) {
    const at = (u,y,d) => side ? [-d,y,u-.83] : [u+.83,y,d];
    const strip = (m,d,x,y,w,X,Y,W) => b.quad(m,at(x-w,y,d),at(x+w,y,d),at(X+W,Y,d),at(X-W,Y,d));
    const sky = ['#192333','#233047','#2c405b','#385172','#4a6789','#607fa1','#7898b9','#92b4d5','#aed1ed','glow:#ceebff'];
    for (let i=0; i<32; i++) {
      const k = Math.round(9*Math.exp(-(((i-(side?16:20))/8.5)**2)));
      strip(sky[k],-.035,0,1.02+i*.09,.7,0,1.11+i*.09,.7);
    }
    if (!side) {
      const peak = i => 2.74-.014*i+.046*Math.sin(i*1.7)+.19*Math.sin(i*.17);
      for (let i=0; i<20; i++) {
        const x=i*.07-.7, l=peak(i), r=peak(i+1);
        b.quad(i%3?'#dcebf6':white,at(x,l,-.031),at(x+.07,r,-.031),at(x+.07,r-.23,-.031),at(x,l-.23,-.031));
        b.quad(sky[4+i%4],at(x,l-.06,-.029),at(x+.07,r-.19,-.029),at(x+.07,2.16,-.029),at(x,2.16,-.029));
      }
    }
    // Stripes follow the changing widths of the nib, barrel, cap and clip.
    const silver = ['#61718b',white,'#364354','#b8cce1',white,'#d8ecf1','#859baf'];
    const resin = ['#839eb6','#162337','#0c1121','#171b27','#141c2b','#42617d','#9ec1d2'];
    function profile(colors,x,slope,rows,d=-.022) {
      for (let i=1; i<rows.length; i++) {
        const [y,w]=rows[i-1], [Y,W]=rows[i];
        colors.forEach((m,j) => {
          const a=(2*j+1)/colors.length-1;
          strip(m,d,x+slope*(y-1.6)+a*w,y,w/colors.length,x+slope*(Y-1.6)+a*W,Y,W/colors.length);
        });
      }
    }
    strip('#364760',-.028,.24,1.25,.04,.24,1.62,side?.09:.21);
    if (side) {
      profile(resin,-.34,.265,[[2.1,.08],[3.04,.071],[3.27,.065],[3.31,.04],[3.33,.012]]);
      profile(silver,-.34,.265,[[1.6,.005],[1.73,.049],[1.81,.033],[1.83,.061],[2.1,.065]]);
      profile(silver,-.34,.265,[[3.02,.075],[3.04,.075]]);
      profile(resin,.26,-.04,[[1.61,.083],[2.24,.088],[2.32,.074],[2.36,.018]]);
      profile(silver,.26,-.04,[[2.23,.106],[2.29,.106],[2.32,.081]],-.016);
      profile(['#963040','#e34c53',white],.26,-.04,[[2.32,.082],[2.36,.069],[2.383,.023]]);
      profile(silver,.27,-.04,[[1.73,.008],[1.8,.044],[1.88,.022],[2.22,.025],[2.24,.065]],-.011);
      for (const [y,text] of [[3.63,'MONT'],[3.51,'BLANC']])
        sign(...at(.39,y,-.012),.4,.136,'',text,'transparent','#ffffff',-Math.PI/2);
      badge(at,.63,3.69,-.01,.045);
    } else {
      profile(silver,-.23,0,[[1.61,.24],[1.76,.221],[2.58,.166],[2.62,.166],[2.63,.092],[3.12,.154],[3.43,.017]]);
      strip('#253644',-.015,-.23,3,.006,-.23,3.43,.004);
      b.rod(black,at(-.23,3,-.016),at(-.23,3,-.009),.029,.029,12);
      profile(silver,.26,0,[[1.61,.25],[2.38,.22],[2.56,.18],[2.62,.11]]);
      profile(resin,.26,0,[[1.62,.014],[2.21,.034],[2.33,.058],[2.48,.06]],-.016);
      badge(at,.26,2.53,-.01,.161);
    }
    strip(glass,.004,0,1.02,.7,0,3.9,.7);
    for (const s of [-1,1]) strip(edge,.01,.7*s,1.02,.009,.7*s,3.9,.009);
  }

  // Stainless corner, sill and fine louver screen; bent reflections of the tread lights.
  box(steel,.063,1.02,-.063,.132,2.88,.132);
  box(edge,.016,1.02,-.016,.043,2.88,.043);
  box(steel,1.636,1.02,-.084,.2,2.88,.17);
  box(steel,.08,1.02,-1.62,.17,2.88,.166);
  box(black,3.64,0,-2.14,7.14,.69,4.14);
  for (let i=0; i<15; i++) {
    box('metal:#25252a',3.605,.021+i*.045,-.046,7.21,.027,.093);
    box('metal:#202124',.046,.021+i*.045,-2.15,.093,.027,4.2);
  }
  box(steel,3.6,.69,-2.12,7.21,.33,4.25);
  for (let j=0; j<3; j++) for (let i=0; i<30; i++) {
    const y = t => .75+j*.096+.023*Math.sin(t*.87+j*.47)+.008*Math.cos(t*2);
    const p = (t,h) => [-.007,y(t)+h,-.12*t];
    b.quad('glow:#ffde9e',p(i,0),p(i+1,0),p(i+1,.012),p(i,.012));
  }

  // Street window, shop return and shallow cut through the backlit display wall.
  box('stone:#6e6052',3.6,.97,-2.14,7.2,.05,4.15);
  box(black,3.6,1.02,-4.18,7.2,2.9,.13);
  box('wood:#392922',7.15,1.02,-2.1,.13,2.9,4.2);
  box(black,4.46,3.34,-.143,5.46,.56,.18);
  sign(4.44,3.565,-.033,2.36,.37,'','MONTBLANC','transparent','#fffdf4',0);
  badge(front,5.74,3.71,-.026,.144);
  for (let i=0; i<3; i++) {
    const x=1.74+1.79*i;
    b.quad(glass,[x,1.02,0],[x+1.79,1.02,0],[x+1.79,3.9,0],[x,3.9,0]);
    box('metal:#514e49',x,1.02,-.013,.018,2.88,.034);
  }
  box(black,4.45,1.02,-1.65,5.37,2.12,.31);
  for (let i=0; i<8; i++) {
    const x=2.15+.65*i;
    box('glow:#ffe0a2',x,1.38,-1.482,.582,1.49,.045);
    for (let j=0; j<3; j++) {
      const y=1.38+.48*j;
      box(glass,x,y,-1.296,.59,.018,.34);
      box(gold,x,y,-1.125,.58,.02,.012);
      for (const s of [-1,1]) {
        const X=x+s*.123, h=.074+((3*i+2*j+s+1)%5)*.032;
        box('#d7bc91',X,y+.02,-1.284,.214,.031,.18);
        box((i+j+s)%3?black:'wood:#774632',X,y+.052,-1.28,.157,h,.092);
        box(gold,X,y+.05+h*.57,-1.23,.064,.013,.008);
      }
    }
  }
  for (const x of [3.2,5.52]) {
    for (const s of [-1,1]) box(black,x+s*.86,1.02,-.59,.094,.72,.44);
    box(gold,x,1.74,-.59,1.88,.032,.51);
    box(black,x,1.772,-.59,1.9,.074,.53);
    box(glass,x,1.846,-.59,1.87,.37,.51);
    for (let i=-2; i<=2; i++) {
      box('#ccb69e',x+.31*i,1.85,-.59,.23,.062,.21);
      b.rod(gold,[x+.31*i,1.94,-.59],[x+.31*i,1.96,-.55],.055,.052,12);
    }
  }
  for (let i=0; i<9; i++) box('wood:#d09952',6.73+i*.049,1.02,-.19,.031,2.33,.136);
  box(glass,.026,1.02,-2.945,.018,2.88,2.47);
  box('wood:#291f1d',.54,1.02,-2.94,.15,2.88,2.5);
  box('glow:#f6cb82',.44,1.89,-3.56,.04,1.49,.93);
  box(black,.275,1.79,-3.56,.43,.1,1.02);
  box('fabric:#9b301d',.233,1.89,-3.55,.18,.27,.39);
  for (let i=0; i<8; i++) {
    const p=t=>[.19,2.16+.11*Math.sin(t*Math.PI/8),-3.55+.093*Math.cos(t*Math.PI/8)];
    b.rod('fabric:#7d2718',p(i),p(i+1),.012);
  }

  // Spandrel, shop soffit and the edge of the entrance.
  box('plaster:#e2d9c9',1,3.9,-2.1,12.4,.25,4.3);
  box(steel,3.6,3.9,-.08,7.21,.126,.27);
  for (let i=0; i<9; i++) for (let j=0; j<3; j++)
    box(j===0?black:'stone:#222124',-4.5+1.38*i,4.15+j*.56,-.107,1.374,.555,.33);
  box(steel,1,5.83,-.06,12.4,.134,.23);
  box('metal:#5d6871',1,5.964,-.09,12.4,1.35,.17);
  for (let i=0; i<7; i++) {
    box('stone:#dacdb8',-2.69,0,-2.29-.302*i,4.69,.145*(i+1),.303);
    box(white,-2.69,.145*i+.084,-2.132-.302*i,4.62,.035,.02);
  }
  box('stone:#201e1f',-2.58,0,-4.33,5.18,3.9,.19);
  box('metal:#323339',-2.6,1.02,-4.21,4.55,2.49,.046);
  for (let i=0; i<=5; i++) box(steel,-4.86+.906*i,1.02,-4.17,.029,2.49,.05);
  b.quad(glass,[-.29,.13,-2.14],[-.29,1.03,-4.19],[-.29,1.92,-4.19],[-.29,1.02,-2.14]);
  b.rod(steel,[-.29,1.02,-2.14],[-.29,1.92,-4.19],.026);
  for (let i=0; i<16; i++) {
    const x=-1.52-i%4*.61+.21*Math.sin(i), z=-.52-Math.floor(i/4)*.79+.16*Math.cos(i);
    b.ball(steel,x,3.88,z,.29,.135,.24,12);
    b.disc(white,x,z,3.739,.065,.065,.021,10);
  }
  box('stone:#262931',1,-.13,.575,12.4,.13,5.45);
  for (let i=0; i<161; i++) b.floor('metal:#48494a',-5.16+.077*i,.575,.006,5.45,.002);
  for (let i=0; i<11; i++) b.floor(white,-4.79+1.12*i,i%2?1.63:1.04,.045,i%2?1.05:1.38,.004);
  for (let i=0; i<62; i++) {
    const r=.027+.012*Math.sin(7*i);
    b.ball(i%3?'stone:#ded9cc':'stone:#a59f91',-.085+.042*Math.cos(i*13),.025,-i*.033,r,.024,r*.87,5);
  }
  b.disc('#1a1b1d',-.58,-1.57,.004,.42,.34,.005);
  b.lathe('metal:#27282e',-.6,-1.54,.01,[[.17,0],[.182,.035],[.267,.47],[.268,.513],[.24,.514],[.224,.46]],20);
  b.disc('stone:#362a24',-.6,-1.54,.466,.223,.223,.012);
  b.rod('wood:#574437',[-.6,.47,-1.54],[-.6,.74,-1.54],.035);
  b.ball('#465934',-.6,.827,-1.54,.41,.39,.41);
  for (let i=0; i<92; i++) {
    const y=i/46-1, r=.37*Math.sqrt(1-y*y), a=i*2.4;
    b.ball(['#354429','#697630','#55602e','#424e21'][i%4],-.6+r*Math.cos(a),.83+y*.345,-1.54+r*Math.sin(a),.08,.085,.08,5);
  }
}
