// Iran Mall's branch gallery, G1 RB156–159: https://www.iranmall.com/branch/180
export const section = {
  title: 'Fashion arcade · Jeanswest corner, G1', fa: 'گذر پوشاک · ویترین نبش جین وست، طبقه G1',
  photos: [
    'https://panel.iranmall.com/uploads/2026-08-19-16-33-02-7563727-858b75fffde04512a5dcdb68b3ea0cd5.webp',
    'https://panel.iranmall.com/uploads/2026-08-19-16-33-04-4426918-39c5d60c4dc5442ead632839e60ad96f.webp',
    'https://panel.iranmall.com/uploads/2026-08-19-16-33-11-2161603-efc8e30a532e46dd95cd916cf173a115.webp',
  ],
  observed: 'Two silver-edged vitrines meet at a sharp corner. Blue and violet sale panels, suspended silver squares and silver balls flank stepped mannequin groups. A veined white return carries the blue bilingual logo; security hoops stand under the suspended English name on the left.',
  estimated: 'Scaled from the mannequins and receding cornices. The study ends at the next window. Sales floor depth is compressed and the photographed clothing fixtures regrouped behind the entrance. Veins, outfits, lettering and reflections are simplified.',
  camera: [0, 1.62, 11.6], target: [0, 2.12, 0],
};

export function draw(b, sign) {
  const white = 'plaster:#f6f5f0', stone = 'stone:#e4e0dc', steel = 'metal:#b6bcc4', black = 'metal:#363539';
  const light = 'glow:#fff9ed', cool = 'glow:#e2eeff', navy = 'fabric:#243355', dark = 'fabric:#2e2e34';
  // Work in metres along each shopfront, with depth measured out into the arcade.
  function front(X, Z, c, s) {
    const p = (x,y,z) => [X+c*x+s*z, y, Z-s*x+c*z];
    function box(k,x,y,z,w,h,d) {
      if (!s) return b.box(k,X+x,y,Z+z,w,h,d);
      const a = [-1,1,1,-1].map((t,i) => p(x+t*w/2,y,z+(i<2?d:-d)/2));
      const q = a.map(([u,v,r]) => [u,v+h,r]);
      b.quad(k,...q); b.quad(k,...a.reverse().reverse());
      for (let i=0;i<4;i++) { const j=(i+1)%4; b.quad(k,a[i],a[j],q[j],q[i]); }
    }
    const panel = (k,x,y,z,w,h) => b.quad(k,p(x-w/2,y,z),p(x+w/2,y,z),p(x+w/2,y+h,z),p(x-w/2,y+h,z));
    return {p,box,panel,yaw:Math.atan2(s,c)};
  }
  const L=front(-1.9,1.5,.8,-.6), R=front(-1.9,1.5,.6,.8), F=front(4.1,-6.5,1,0);
  b.box('stone:#53545c',0,-.17,0,46,.17,34);
  b.box(white,0,4.5,0,46,.22,34);
  for (let i=-15;i<=15;i++) b.floor('#a6a4a1',i*1.5,0,.009,34,.002);
  for (let i=-11;i<=11;i++) b.floor('#9e9c99',0,i*1.5,46,.009,.0025);
  L.box('stone:#b9b6b5',-11.2,.003,1.42,19.2,.006,2.84);
  for (let i=-20;i<-1;i++) L.box('#969492',i,.009,1.42,.007,.002,2.84);
  b.box(light,7.15,4.47,2,23,.031,.034);
  b.box(light,8,4.468,3,.035,.032,19);
  for (const x of [-10.8,-8,-5.2,-2.4,.4,3.2,6,8.8,11.6]) for (const z of [-3,1.5,6]) {
    b.box(black,x,4.47,z,.31,.03,.146);
    for (const dx of [-.076,.076]) b.box(light,x+dx,4.46,z,.095,.012,.095);
  }
  // Thin, tapering streaks in the large marble panels.
  function marble({p,box},x,y,w,h) {
    box(stone,x,y,-.106,w,h,.212);
    for (let i=0;i<w*h*1.24;i++) {
      const u=x+(w-1.1)*.49*Math.sin(13.71*i+2), v=y+h/2+(h-.86)*.49*Math.cos(4.8*i);
      const vein=(j,t)=>p(u+j*.14,v+Math.sin(i*3.1+j*2)*.037+(i%3?1:-1)*j*.084+t,.003);
      for (let j=-3;j<3;j++) b.quad('stone:#b7b4b6',vein(j,0),vein(j+1,0),vein(j+1,.023-.006*Math.abs(j+1)),vein(j,.023-.006*Math.abs(j)));
    }
  }
  function window(f,a,end,n,backA,backB) {
    const {box,panel,p}=f, w=end-a, x=(a+end)/2;
    marble(f,x,3.42,w,1.08);
    box('#b7b0a7',x,4.415,.025,w,.066,.059);
    box('#a09d96',x,0,-.68,w,.185,1.34);
    box(white,x,.185,-.72,w,.025,1.37);
    box('plaster:#d5d4ce',(backA+backB)/2,0,-1.47,backB-backA,3.46,.12);
    box(white,x,3.33,-.83,w,.105,1.55);
    for (const [y,h] of [[.016,.194],[3.29,.13]]) box(steel,x,y,-.007,w,h,.092);
    for (let i=0;i<=n;i++) {
      const u=a+i*w/n;
      if (i===0||i===n) box(steel,u,0,-.015,.104,3.42,.11);
      else box('metal:#c2cacc',u,.21,-.019,.011,3.08,.015);
      if (i===n) continue;
      panel('glass:#d8e6ed',u+w/n/2,.21,-.024,w/n-.012,3.08);
      const [X,,Z]=p(u+w/n/2,0,-.57);
      b.disc(cool,X,Z,3.303,.135,.135,.027,10);
    }
    box('#46434a',x,.004,.055,w,.009,.081);
  }
  window(L,-8.2,0,4,-8.2,-1.41); window(R,0,10,5,1.41,10); window(F,5.35,14.95,5,5.35,14.95);
  L.box(white,-8.15,0,-.76,.11,3.4,1.44);
  R.box(white,9.95,0,-.77,.1,3.4,1.44);
  for (const x of [5.36,14.91]) F.box(white,x,0,-.79,.09,3.4,1.46);
  marble(F,2.675,0,5.35,4.5); marble(F,16.9,0,3.9,4.5);
  for (const [f,x,y,w,h,fa] of [[F,2.675,2.82,4.25,1.27,'جین وست'],[L,-12.1,3.65,6.45,.98,'']]) {
    sign(...f.p(x,y-.025,.069),w*1.014,h*1.04,fa,'Jeanswest','transparent','#ffffff',f.yaw);
    sign(...f.p(x,y,.102),w,h,fa,'Jeanswest','transparent','#354db9',f.yaw);
  }
  // Paired spectrum light boxes. The two large numerals sit above the small discount text.
  for (const [f,x] of [[L,-6.15],[R,.98]]) {
    f.box(black,x,.21,-.39,1.2,2.15,.095);
    const bands=['#3149cc','#4a67fa','#4552c1','#273481','#27305a','#283259','#63499b','#9950c7','#c653e2'];
    bands.forEach((k,i)=>f.panel('glow:'+k,x+(i-4)*.13,.225,-.339,.13,2.12));
    const arc=(u,v,rx,ry,t)=>f.p(x+u+rx*Math.cos(t),v+ry*Math.sin(t),-.327);
    for (const [u,v,ry,start,span] of [[.212,1.44,.34,0,6.283],[-.206,1.318,.214,-2.88,5.28]]) {
      const pt=(i,d)=>arc(u,v,.17-d,ry-d,start+i*span/21);
      for(let i=0;i<21;i++) b.quad(light,pt(i,0),pt(i+1,0),pt(i+1,.045),pt(i,.045));
    }
    f.panel(light,x-.356,1.45,-.326,.048,.326); f.panel(light,x-.205,1.736,-.325,.34,.045);
    sign(...f.p(x+.2,.978,-.318),.44,.152,'','%OFF','transparent','#ffffff',f.yaw);
    f.panel(white,x,.51,-.326,.291,.291);
    for(let i=0;i<64;i++) if ((i*17%29)<14) f.panel(navy,x+(i%8-3.5)*.032,.529+Math.floor(i/8)*.032,-.322,.03,.03);
  }
  // Staggered reflective squares and faceted balls on narrow drums.
  for (const [f,x] of [[L,-5.4],[R,4.04],[F,6.23]]) for(let i=0;i<4;i++) {
    const u=x+[-.6,0,.69,.15][i], y=[1.11,1.29,1.63,1.97][i], z=-1.24+.07*i;
    f.box(steel,u,y,z,.85,.85,.055);
    for(let j=0;j<49;j++) {
      const k=['#b9b9ba','metal:#e4e7ed','#eeeeea','metal:#9d9c99','#cfced1'][(j*31+i+j*j)%5];
      f.panel(k,u+(j%7-3)*.116,y+.02+Math.floor(j/7)*.116,z+.03,.109,.108);
    }
    b.rod(steel,f.p(u,y+.85,z),f.p(u,3.34,z),.004,.004,4);
  }
  for (const [f,x,h] of [[L,-5.18,.54],[R,4.69,.86],[R,5.18,.69]]) {
    const [X,,Z]=f.p(x,0,-.47);
    b.disc(steel,X,Z,.21,.168,.168,h,16); b.ball('metal:#e0e3e3',X,h+.37,Z,.166,.166,.166,8);
  }
  function figure(f,x,rise,shirt,pants,style) {
    const y=.245+rise, p=(u,v,z=0)=>f.p(x+u,y+v,z-.69), [X,,Z]=p(0,0);
    const skin='#f4f4f1', boot=style==='hat'||style==='bag'?black:skin;
    f.box(white,x,.21,-.69,.86,.035+rise,.85);
    b.disc('#c3c2c0',X,Z,y,.28,.16,.006,10);
    for (const t of [-1,1]) {
      const a=t*(style==='vest'?.1:.174), z=t*.05;
      b.rod(pants,p(t*.091,.94),p(a,.089,z),.109,.078,8);
      b.rod(boot,p(a,.065,z-.075),p(a,.054,z+.174),.071,.058,8);
      const hand=style==='tee'?[t*.14,.96,-.11]:[t*.268,.881,.057];
      b.rod(skin,p(t*.289,1.209),p(...hand),.05,.035,7);
      b.ball(skin,...p(...hand),.037,.076,.049,6);
      b.rod(shirt,p(t*.174,1.448),p(t*.29,1.183),.089,.079,8);
    }
    b.lathe(shirt,X,Z,y,[[0,.858],[.217,.858],[.184,1.117],[.232,1.44],[.079,1.522],[0,1.522]],12,.602);
    b.disc(skin,X,Z,y+1.481,.061,.061,.151,8);
    b.lathe(skin,X,Z,y,[[0,1.563],[.068,1.59],[.093,1.72],[.078,1.785],[.044,1.813],[0,1.82]],10,1.06);
    if (style==='hat') { b.disc(black,X,Z,y+1.729,.166,.16,.02); b.disc(black,X,Z,y+1.74,.095,.104,.09); }
    if (style==='bag') f.box(dark,x-.27,y+.69,-.61,.274,.155,.14);
    if (style==='vest'||style==='coat') {
      b.quad(white,[X-.09,y+1.49,Z+.112],[X+.09,y+1.49,Z+.112],[X+.013,y+1.213,Z+.142],[X-.013,y+1.213,Z+.142]);
      for (let i=0;i<3;i++) b.ball(steel,X,y+1+i*.086,Z+.119,.013,.013,.013,5);
    }
  }
  const ice='fabric:#f6f7f5', jeans='fabric:#495d77';
  figure(L,-4.45,.226,navy,navy,'coat'); figure(L,-3.39,0,'fabric:#be7936',jeans,'tee');
  figure(R,5.72,0,ice,jeans); figure(R,6.81,.293,'fabric:#52769e',ice,'vest'); figure(R,7.94,0,ice,navy);
  figure(F,7,0,'fabric:#a6bdd8',dark,'bag'); figure(F,8.25,.25,ice,dark,'hat');
  // Open bay: shutter guide, suspended lettering, security loops, tracks and sales fixtures.
  const {box,p,panel}=L;
  box(white,-16.3,0,-4.49,.21,4.5,9); box(white,-8.85,0,-8.95,15,4.5,.21);
  box('tile:#e5dfd4',-8.8,.001,-4.45,14.8,.011,8.9);
  box(white,-8.8,3.94,-4.45,14.8,.56,8.9);
  marble(L,-19,0,5.39,4.5);
  for (let i=0;i<5;i++) box(steel,-12.25,4.007+i*.093,0,8.1,.08,.173);
  for (const u of [-15,-13.1,-11.2,-9.3]) {
    box(steel,u,3.89,.044,.022,.54,.021);
    for (const d of [-.37,.37]) box(white,u+d,.012,-.29,.068,1.49,.142);
    for (const h of [.025,.743,1.454]) box(white,u,h,-.29,.731,.066,.141);
    box(steel,u,.012,-.29,.86,.039,.266);
  }
  for (const z of [-1.25,-3.9,-6.7]) {
    box(black,-9.1,3.89,z,13.8,.05,.04);
    for (let u=-15.3;u<-2;u+=1.17) {
      b.rod(black,p(u,3.91,z),p(u,3.689,z-.049),.057,.069,7);
      b.rod(light,p(u,3.67,z-.053),p(u,3.69,z-.049),.054,.054,7);
    }
  }
  box(white,-12.9,.012,-2.9,1.37,3.93,1.17);
  box(black,-12.9,.15,-2.16,1.52,2.1,.33);
  for (let i=0;i<8;i++) for (let j=-2;j<=2;j++) {
    const u=-12.9+j*.279, y=.522+i*.193;
    panel(steel,u,y,-1.988,.244,.019);
    for (const t of [-1,1]) panel('#737375',u+t*.047,y-.055,-1.98,.081,.059);
  }
  for (const x of [-15.2,-13.6,-12,-10.4,-8.8,-7.2,-5.6,-4]) {
    box(steel,x,.091,-8.515,.037,2.7,.044);
    for (const y of [.23,1.48,2.64]) box(white,x,y,-8.46,1.572,.052,.71);
    for(let i=0;i<8;i++) {
      const u=x+(i-3.5)*.18, k=[navy,jeans,ice,'fabric:#81a2ad'][Math.round(-x)%4];
      box(i<4?k:dark,u,.414,-8.413,.141,.87,.49);
      box(steel,u,1.28,-8.413,.024,.2,.035);
      box(k,x+(i%3-1)*.46,1.54+Math.floor(i/3)*.081,-8.41,.4,.077,.532);
    }
  }
  for(const x of [-14.45,-9.3,-5.85]) {
    for(const t of [-1,1]) box(steel,x+t*.78,.014,-4.69,.062,.76,.81);
    box(white,x,.753,-4.69,1.77,.07,.87);
    for(let j=0;j<18;j++) box([navy,jeans,ice][j%3],x+(j%3-1)*.536,.823+Math.floor(j/3)*.051,-4.69,.485,.048,.629);
  }
}
