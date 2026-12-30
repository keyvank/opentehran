// Bidgol Bookstore (نشر بیدگل / کتابفروشی بیدگل), Enghelab St No. 1274, Tehran.
// Researched from IBNA photo report 292059 (photos n00292059-r-b-000..008, viewed 9).
export const venue = {
  name: 'Bidgol Bookstore', fa: 'کتاب‌فروشی نشر بیدگل',
  photos: [
    'https://www.ibna.ir/photo/292059/کتاب‌فروشی-نشر-بیدگل-به-روایت-تصویر', // IBNA gallery: n00292059-r-b-000..008 (storefront, signage, door, display glass, shelves, counter, corner shelving)
  ],
  observed: 'Enghelab St branch matched by official address (No. 1274, opposite University of Tehran, between Forvardin & Fakhr Razi), the magenta ۱۲۷۴/1974 fascia plaque and the red Bidgol emblem plaque. Single-storey shopfront under a grey fascia with raised dark-bronze Persian lettering «نشر بیدگل»; stone-clad piers, recessed pale soffit with round downlights, grey aluminium-framed two-bay glazing: left large display window with high transom, middle pier, right fixed display pane with high transom, latch and open/aluminium-framed glazed door. Inside the glass: yellow/black «Bidgol Publishing co.» strip, white «ذهن و بازار» poster with painting, small blue poster, green round emblem, stepped display shelves of face-out books with warm spotlights. Interior: narrow bookshop with floor-to-ceiling golden-oak shelves on grey metal standards, eight shelf levels densely packed with colourful spines, white ceiling with flush square fluorescent panels, grey tile floor, light-wood panelled sales counter with register, purple round swivel stool, light-wood display rack, black merchandise wall with white/blue canvas tote bags, and upper facade of grey horizontal louvers beside blue curtain-wall glazing.',
  estimated: 'Exact plan dimensions, bay widths and depth are inferred from photos; doorway made 1.30 m wide to guarantee a 1.15 m clear walkway (photographed leaf is slightly narrower, shown swung inward). Book titles/covers, poster artwork, logo calligraphy and tote graphics are abstracted in original deterministic geometry. Hidden shelf corners, counter interior, ceiling rear and areas behind the black display panel are inferred. Neighbouring Cheshmeh bookshop, street trees and sidewalk are outside the venue and omitted. Photographed in 2020; later redecoration unknown.',
  width: 4.8, depth: 9.2, entry: 1.5,
  eye: [0.35, 6.2, 0.1], aim: [0.05, -1.5],
  solids: [
    [-2.17,-4.6,.15,4.6], [2.17,-5.2,.15,4.0], [0,-9.1,2.35,.1],
    [-1.30,0,.94,.1], [.38,0,.48,.1], [-.23,0,.13,.11], [2.28,0,.12,.11],
    [-1.60,-2.18,.38,.92], [-1.58,-3.38,.22,.22],
    [-.55,-1.52,.36,.31], [2.12,-1.85,.13,.64],
  ],
};

export function draw(b, sign) {
  const stone='stone:#c6c1b4', stoneD='stone:#88857d', alu='metal:#b4b7b4', steel='metal:#8d8e88',
    oak='wood:#bf8f55', oakL='wood:#d2a46a', oakD='wood:#7a4c28', black='wood:#202020',
    glass='glass:#9fbfc8', glow='glow:#fff0c6';
  const bx=(...a)=>b.box(...a), rod=(...a)=>b.rod(...a);
  const quadZ=(k,x0,x1,y0,y1,z)=>b.quad(k,[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]);
  const quadX=(k,x,y0,y1,z0,z1)=>b.quad(k,[x,y0,z0],[x,y0,z1],[x,y1,z1],[x,y1,z0]);
  const light=(k,x,y,z,r,h,n=12)=>{ const d=b.disc(k,x,z,y,r,r,h,n); return d; };

  // Floor slab, shell walls, ceiling and upper mass.
  bx('concrete:#7d7a72',0,-.18,-4.6,4.8,.18,9.2);
  b.floor('tile:#8b8983',0,-4.6,4.8,9.2,0);
  for(const s of [-1,1]) bx('stone:#bdb7a8',s*2.35,0,-4.6,.1,5.4,9.2);
  bx('plaster:#e7e1d4',0,0,-9.12,4.7,2.92,.16);
  bx('plaster:#f0ece1',0,2.92,-4.5,4.7,.14,9.0);

  // Front piers, plinths and aluminium frames.
  bx(stone,-2.32,0,-.03,.16,2.56,.18);
  bx(stone,-.23,0,-.03,.26,2.56,.18);
  bx(stone,2.28,0,-.03,.24,2.56,.18);
  bx(stoneD,-1.30,0,-.08,1.88,.28,.16);
  bx(stoneD,.38,0,-.08,.92,.28,.16);
  bx(stoneD,1.51,0,-.02,1.3,.025,.22);
  // left display window frame
  bx(alu,-2.22,.28,-.035,.05,2.28,.08); bx(alu,-.38,.28,-.035,.05,2.28,.08);
  bx(alu,-1.30,.28,-.035,1.88,.05,.08); bx(alu,-1.30,2.50,-.035,1.88,.06,.08);
  bx(alu,-1.30,2.02,-.035,1.88,.055,.09);
  // right fixed pane frame + transom latch
  bx(alu,-.105,.28,-.035,.04,2.28,.08); bx(alu,.86,.28,-.035,.05,2.28,.08);
  bx(alu,.38,.28,-.035,.92,.05,.08); bx(alu,.38,2.50,-.035,.96,.06,.08);
  bx(alu,.38,2.35,-.035,.92,.05,.09);
  bx('metal:#d4d5cf',.63,2.40,.005,.13,.032,.045);
  bx(alu,2.155,0,-.035,.05,2.56,.08);
  // glass panes
  bx(glass,-1.30,.30,-.06,1.84,1.72,.02);
  bx(glass,-1.30,2.075,-.06,1.84,.425,.02);
  bx(glass,.38,.30,-.06,.92,2.05,.02);
  bx(glass,.38,2.40,-.06,.92,.10,.02);

  // Open glazed door leaf, swung inward from right jamb.
  const H=[2.15,-.075], E=[1.86,-1.20];
  const dp=(u,y)=>[H[0]+(E[0]-H[0])*u,y,H[1]+(E[1]-H[1])*u];
  b.quad(glass,dp(.04,.08),dp(.96,.08),dp(.96,2.36),dp(.04,2.36));
  for(const u of [0,.985]) rod(alu,dp(u,.01),dp(u,2.45),.022,.022,6);
  for(const y of [.06,1.05,2.39]) rod(alu,dp(0,y),dp(1,y),.02,.02,6);
  rod('metal:#d7d8d3',dp(.88,.96),dp(.88,1.36),.014,.014,6);
  rod('metal:#d7d8d3',dp(.86,1.16),dp(.98,1.16),.012,.012,6);

  // Recessed soffit with downlights, fascia and raised lettering panels.
  bx('plaster:#d9d6cc',0,2.56,.10,4.8,.12,.34);
  for(const x of [-1.9,-1.1,-.28,.52,1.26,1.95]) light(glow,x,2.547,.14,.052,.016,12);
  bx('stone:#cac5ba',0,2.68,.10,4.8,1.20,.24);
  bx('metal:#8e8a82',0,2.68,.225,4.8,.035,.02);
  bx('metal:#8e8a82',0,3.85,.225,4.8,.03,.02);
  bx('#a33e66',-2.02,3.00,.235,.48,.54,.025);
  bx('#a32b24',1.70,3.02,.235,.42,.50,.025);
  sign(-.48,3.25,.252,2.55,.55,'نشر بیدگل','','transparent','#3b241c',0);
  sign(-2.02,3.30,.252,.40,.36,'۱۲۷۴','1974','transparent','#f5ece5',0);
  sign(1.70,3.27,.252,.32,.40,'','بیدگل','transparent','#fbf2e9',0);

  // Upper facade: grey louver band and blue curtain wall.
  bx('concrete:#a8a59c',0,3.88,-.02,4.8,.24,.22);
  bx('concrete:#9d9a92',0,4.10,-.05,4.8,1.32,.12);
  bx('glass:#4c7791',1.12,4.12,.045,2.50,1.25,.04);
  for(const x of [-.12,.42,.96,1.50,2.04]) bx('metal:#737775',x,4.10,.065,.045,1.30,.06);
  for(const y of [4.52,4.94]) bx('metal:#737775',1.12,y,.065,2.54,.045,.06);
  for(let i=0;i<7;i++) bx('metal:#b2b4af',-1.30,4.14+i*.175,.08,2.12,.055,.20);
  for(const x of [-2.33,-1.3,-.3]) bx('metal:#8f918c',x,4.10,.075,.05,1.32,.10);

  // ---- Window displays behind both glass bays ----
  const cols=['#d9c9a8','#efe5cf','#a43c2e','#c65a3a','#2f4f7a','#43729c','#2f6557','#679b80','#c79a3b','#dfb64d','#372b27','#6b4a3a','#7d3b63','#4b3a70','#cfcfc4','#203049','#9c6d50','#d88955'];
  const zback=-.72;
  [[-1.30,1.76,6],[.38,.86,3]].forEach(([xc,wAll,slots],bi)=>{
    bx(oakD,xc,.30,zback,wAll,1.82,.035);
    bx('wood:#b58650',xc,0,-.45,wAll,.36,.50);
    for(let t=0;t<5;t++) {
      const y=.42+t*.33;
      bx(oakL,xc,y,-.46,wAll,.038,.48);
      for(let s=0;s<slots;s++) {
        const idx=bi*97+t*17+s*7;
        const hh=.19+.07*(((idx*37)%11)/10);
        const bw=(wAll-.08)/slots-.035;
        const x=xc-wAll/2+.055+s*((wAll-.08)/slots);
        const col=cols[(idx*13+s*5+t*3)%cols.length];
        const zz=-.24-.055*t;
        bx(col,x+bw/2,y+.045,zz,bw,hh,.03);
        if((idx+t)%3===0) quadZ(cols[(idx*7+3)%cols.length],x+.025,x+bw-.025,y+.08,y+.16,zz+.016);
        if((idx+t)%4===1) quadZ('#f3ead4',x+.03,x+bw-.03,y+.045+hh-.055,y+.045+hh-.025,zz+.016);
      }
    }
  });
  // window track lighting and flared shades
  rod('metal:#8b7a5f',[-2.14,2.36,-.42],[.78,2.36,-.42],.014,.014,5);
  for(const x of [-2.02,-1.56,-1.10,-.64,-.18,.28,.68]) {
    rod('metal:#7d7b72',[x,2.36,-.42],[x,2.29,-.42],.012,.012,5);
    b.lathe('metal:#a9a18e',x,-.42,2.24,[[.022,.01],[.052,.075],[.062,.10]],10);
    light('glow:#ffe8b4',x,2.235,-.42,.024,.02,10);
  }
  // Yellow/black publishing strip, poster, blue poster and green sticker.
  sign(-1.30,1.88,-.086,1.60,.19,'نشر بیدگل','Bidgol Publishing co.','#e3b32a','#1c1a18',0);
  bx('#f3f1ea',.48,1.02,-.11,.50,.92,.02);
  quadZ('#af8e63',.26,.70,1.44,1.86,-.097);
  quadZ('#a84032',.335,.625,1.50,1.82,-.095);
  quadZ('#3f4d5c',.27,.36,1.62,1.84,-.095);
  quadZ('#e3c9a7',.42,.53,1.68,1.80,-.093);
  sign(.48,1.26,-.094,.42,.14,'ذهن و بازار','','transparent','#181616',0);
  bx('#4d82b6',.28,1.86,-.11,.15,.40,.018);
  bx('#28313b',.28,2.02,-.095,.045,.15,.012);
  bx('glass:#bfd7e4',.28,2.14,-.094,.085,.035,.012);
  rod('#7fb69c',[.74,2.10,-.096],[.74,2.10,-.074],.066,.066,16);
  rod('#5e927b',[.74,2.10,-.073],[.74,2.10,-.068],.047,.047,14);

  // ---- Interior shelving on three walls ----
  const tops=[.16,.51,.86,1.21,1.56,1.91,2.26,2.61];
  const hash=i=>{let t=(i*2654435761)>>>0;t^=t>>>13;t=(t*1274126177)>>>0;return t/4294967296;};
  for(const s of [-1,1]) {
    bx(oakD,s*2.285,0,-5.0,.03,2.90,7.96);
    for(const t of tops) bx(oak,s*2.175,t-.045,-5.0,.25,.045,7.92);
    for(let z=-1.18;z>=-8.96;z-=.78) bx(steel,s*2.043,0,z,.026,2.86,.045);
    for(let d=-2.2;d>=-7.8;d-=1.85) bx(oakD,s*2.06,0,d,.035,2.88,.055);
    let seed=s>0?700:100;
    for(const t of tops) {
      let z=s>0?-2.52:-1.04;
      while(z>-8.93) {
        const i=seed++, th=.03+.04*hash(i*3+1), ht=.17+.11*hash(i*3+2);
        if(z-th<-8.94) break;
        const col=cols[Math.floor(hash(i*3+3)*cols.length)];
        const xx=s*(2.036-.012*hash(i*5+2)), y0=t+.004;
        b.quad(col,[xx,y0,z],[xx,y0,z-th],[xx,y0+ht,z-th],[xx,y0+ht,z]);
        z-=th+.003+.012*hash(i*7);
      }
    }
  }
  // Rear wall shelving
  bx(oakD,0,0,-8.955,4.10,2.90,.03);
  for(const t of tops) bx(oak,0,t-.045,-8.86,4.06,.045,.26);
  for(let x=-2.0;x<=2.01;x+=.8) bx(steel,x,0,-8.727,.04,2.86,.028);
  let rs=300;
  for(const t of tops) {
    let x=-2.02;
    while(x<2.00) {
      const i=rs++, th=.03+.04*hash(i*3+1), ht=.17+.11*hash(i*3+2);
      if(x+th>2.02) break;
      const col=cols[Math.floor(hash(i*3+3)*cols.length)];
      const zz=-8.724+.008*hash(i*5+2), y0=t+.004;
      b.quad(col,[x,y0,zz],[x+th,y0,zz],[x+th,y0+ht,zz],[x,y0+ht,zz]);
      x+=th+.003+.012*hash(i*7);
    }
  }
  // ceiling crown strips and flush square fluorescent panels
  for(const s of [-1,1]) bx('plaster:#e4dfd2',s*2.18,2.80,-4.8,.14,.10,8.4);
  for(const z of [-1.72,-3.55,-5.38,-7.21]) {
    bx('metal:#8c8d87',.12,2.902,z,.62,.018,.62);
    bx(glow,.12,2.882,z,.56,.024,.56);
  }

  // ---- Sales counter, register, books, stool and display rack ----
  bx('wood:#a87846',-1.60,0,-2.15,.66,.88,1.70);
  for(const z of [-1.42,-1.72,-2.02,-2.32,-2.62,-2.90]) bx('wood:#8a5c32',-1.263,.06,z,.012,.78,.022);
  bx('wood:#c99b60',-1.57,.88,-2.15,.78,.06,1.84);
  bx('wood:#b1804a',-1.80,.94,-2.15,.24,.17,1.80);
  bx('wood:#c99b60',-1.80,1.11,-2.15,.26,.035,1.84);
  bx('#dedbd0',-1.58,.94,-1.58,.30,.19,.28); // register
  quadZ('#2b3134',-1.69,-1.47,1.00,1.11,-1.437);
  bx('metal:#6c6d69',-1.58,.94,-1.78,.26,.035,.20);
  for(let i=0;i<5;i++) bx(cols[(i*4+2)%cols.length],-1.66,.94+i*.038,-2.74,.32,.036,.23);
  // counter side face cream+wood shelf, small card stand
  bx(oakD,-1.25,.04,-2.76,.03,.80,.14);
  // purple swivel stool
  b.disc('metal:#bfc1bc',-1.58,-3.36,.015,.19,.19,.035,16);
  rod('metal:#c7c9c4',[-1.58,.04,-3.36],[-1.58,.48,-3.36],.026,.026,8);
  b.disc('fabric:#7a406c',-1.58,-3.36,.48,.20,.20,.085,18);
  rod('metal:#aeb0ab',[-1.58,.30,-3.36],[-1.34,.30,-3.36],.016,.016,6);
  // central light-wood display stand with face-out book and stacks
  bx('wood:#b98c56',-.55,0,-1.55,.56,.78,.42);
  bx('wood:#c99b60',-.55,.78,-1.55,.62,.05,.48);
  for(const x of [-.83,-.27]) bx('wood:#c99b60',x,.83,-1.55,.055,.77,.06);
  bx('wood:#c99b60',-.55,1.54,-1.55,.62,.06,.07);
  bx('#e9e2d1',-.55,1.02,-1.24,.30,.38,.026);
  quadZ('#5b4a3c',-.65,-.45,1.16,1.34,-1.225);
  quadZ('#c9b089',-.61,-.49,1.10,1.18,-1.225);
  bx('#a43c2e',-.72,.83,-1.48,.26,.036,.20);
  bx('#2f4f7a',-.71,.87,-1.49,.28,.032,.21);
  bx('#d9c9a8',-.68,.90,-1.50,.24,.03,.19);
  bx('#2f6557',-.36,.83,-1.48,.22,.034,.19);

  // ---- Black merchandise wall with canvas totes and small black shelf ----
  bx(black,2.17,0,-1.85,.24,2.88,1.28);
  bx('wood:#1b1b1b',2.01,.77,-1.85,.14,.045,1.24);
  for(const [z,col,logo] of [[-1.45,'fabric:#eee9dc','#a63366'],[-1.77,'fabric:#e9e4d6','#a63366'],[-2.09,'fabric:#3e67a0','#d9e2ed']]) {
    bx(col,2.015,1.17,z,.04,.42,.30);
    quadX(logo,1.993,1.26,1.44,z-.055,z+.055);
    quadX(col,1.991,1.38,1.43,z-.035,z+.035);
    rod(col,[2.015,1.59,z-.10],[2.015,1.74,z-.05],.012,.012,5);
    rod(col,[2.015,1.59,z+.10],[2.015,1.74,z+.05],.012,.012,5);
  }
  for(const z of [-1.45,-1.77,-2.09]) bx(steel,2.04,1.73,z,.07,.035,.035);
  // round portrait artwork on the black wall and two face-out books on ledge
  rod('#e2c7a4',[2.035,1.02,-2.27],[2.055,1.02,-2.27],.115,.115,18);
  quadX('#5b4636',2.032,1.08,1.15,-2.34,-2.20);
  bx('#d9c9a8',1.995,.82,-1.42,.035,.30,.21);
  bx('#a43c2e',1.995,.82,-1.70,.035,.28,.20);
  bx('#6b4a3a',2.005,.82,-2.30,.035,.26,.18);
}
