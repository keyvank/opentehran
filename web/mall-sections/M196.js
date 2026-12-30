export const section = {
  title: 'Tirajeh 2 · Crossing escalators at the food court',
  fa: 'تیراژه ۲ · پله‌برقی‌های متقاطع فودکورت',
  photos: [
    // Balad, Tirajeh 2: poi_photo-1728272 (lit skirt and mirror casing)
    'https://cdn.balad.ir/crowd-images/all/original/2c5b41dd8ee6466ea4bf7b11370934f1-image_picker6f23d6df-d467-4663-a434-7fab5837fe38.jpg',
    // poi_photo-283698 (bank seen head-on from across the atrium)
    'https://cdn.balad.ir/crowd-images/all/original/6IQSwag0LcGhui-108d0c18e9fe4353a322f70070eab25f.jpg',
    // poi_photo-283705 (floor inlays)
    'https://cdn.balad.ir/crowd-images/all/original/6IQSwag0LcGhui-f1224b20b4854e0ab39be344bf3250a7.jpg'
  ],
  observed: 'Opposing flights cross behind the gallery. Black belts run above clear sides and bright white strips; broad mirror panels pick up the palms, seating and ceiling. Dark timber piers flank a stepped white fascia with geometric screens above.',
  estimated: 'One pair isolated, with the near bridge cut back to expose the crossover. Rise, track spacing, steps, combs and returns are scaled from the guardrails. Metal tints approximate reflections; the food stalls behind are compressed.',
  camera: [-5.15, 1.65, 8.44], target: [-1.62, 2.61, 0]
};

export function draw(b, sign) {
  const H = 5.04, sides = [-1, 1], steel = 'metal:#b4bec0', edge = 'metal:#e7eded';
  const rubber = '#19191e', dark = 'metal:#384449', pane = 'glass:#92c9c6', led = 'glow:#f3ffff';
  const chalk = 'plaster:#f6f3eb', walnut = 'wood:#604135', umber = 'wood:#402b27';
  // Stations along each machine, with easing into the level combs at both ends.
  const path = [[-5.55,0],[-4.68,0],[-4.32,.0525],[-3.96,.21]];
  for (let i=1; i<=8; i++) path.push([-3.96+i*.99,.21+i*.5775]);
  path.push([4.32,H-.0525],[4.68,H],[5.55,H]);

  for (const dir of sides) {
    const z = dir*.96, X = u => u*dir;
    // Tapered pools of shade under the truss, and the step chain inside the skirts.
    for (const [w,l,y,c] of [[1.13,3.8,.002,'#dcd3c4'],[1.02,1.9,.004,'#cec6b8'],[.91,.25,.006,'#b3ac9f'],[.81,-1.4,.008,'#8e8b81']]) {
      const shade = (a,m,d,n) => b.quad(c,[X(a),y,z-m],[X(d),y,z-n],[X(d),y,z+n],[X(a),y,z+m]);
      shade(-5.41,w,-2.36,w);
      shade(-2.36,w,l-.89,w*.56);
      shade(l-.89,w*.56,l,.08);
    }
    for (let i=-15; i<15; i++) {
      const x = X((i+.5)*.36), y = Math.max(.009,Math.min(H+.009,H/2+(i+.5)*.21));
      b.box(dark,x,y-.245,z,.36,.244,1.016);
      b.floor(steel,x,z,.358,1.01,y);
      for (let j=-8; j<=8; j++) b.floor('#4d5659',x,z+j*.055,.343,.023,y+.002);
      b.floor(edge,x-dir*.172,z,.014,1,y+.003);
      for (const s of sides) b.floor('metal:#cfa74f',x,z+s*.484,.35,.022,y+.004);
    }
    for (const end of sides) {
      const x = X(end*5.91), y = end>0 ? H : 0;
      b.box(dark,x,y+.002,z,1.02,.012,1.54);
      b.floor(steel,x,z,.99,1.51,y+.015);
      for (let j=-18; j<=18; j++) b.floor('#747e81',x,z+j*.039,.94,.009,y+.017);
      b.floor('metal:#ceaa58',X(end*5.45),z,.09,1,y+.019);
      b.floor(dark,X(end*6.02),z,.013,1.5,y+.019);
    }
    for (let i=1; i<path.length; i++) {
      const [u,h]=path[i-1], [v,k]=path[i];
      const a=(dy,dz)=>[X(u),h+dy,z+dz], d=(dy,dz)=>[X(v),k+dy,z+dz];
      const strip = (c,y,t,Y,T) => b.quad(c,a(y,t),d(y,t),d(Y,T),a(Y,T));
      strip('metal:#667876',-1.11,-.72,-1.11,.72);
      for (const s of sides) {
        const outer=s*.77, belt=s*.626;
        // Folded stainless return, panel joints, twin bright lines and black deck gasket.
        const tint = dir>0 ? ['#92a9a4','#acbfbb','#9cafac','#becdcb'] : ['#b9b8b2','#d5d0c9','#bfc4c1','#ced0c9'];
        strip('metal:'+tint[i%4],-1.07,outer,-.11,outer);
        strip(dark,-1.11,s*.72,-1.07,outer);
        strip(edge,-1.07,s*.773,-1.045,s*.773);
        b.quad('metal:#72817e',a(-1.07,s*.772),a(-.11,s*.772),[X(u+.012),h-.104,z+s*.772],[X(u+.012),h-1.064,z+s*.772]);
        strip(dark,-.11,outer,.18,outer);
        strip(edge,-.078,s*.772,-.057,s*.772);
        strip(led,.018,s*.773,.087,s*.773);
        strip(steel,.136,s*.772,.18,s*.772);
        strip(steel,.18,outer,.18,s*.506);
        strip(dark,.18,s*.506,-.29,s*.506);
        strip(led,.116,s*.504,.148,s*.504);
        strip(rubber,.183,belt-s*.043,.183,belt+s*.043);
        strip(pane,.18,belt,.952,belt);
        strip(edge,.952,belt,.995,belt);
        b.rod(rubber,a(1.012,belt),d(1.012,belt),.041,.041,6);
        if (i>=4 && i<=11) b.rod('glass:#518781',a(.19,belt),a(.96,belt),.006,.006,4);
      }
    }
    // Reflected strips of the white gallery, cut into the mirror panels at the joints.
    const reflected = [-.91,-.76,-.55,-.48,-.64,-.81,-.74,-.58,-.55];
    for (let i=0;i<8;i++) {
      const a=i*.99-3.95, d=a+.963, t=z+.773;
      const pt=(u,f)=>[X(u),H/2+u*7/12+f,t];
      const lo=reflected[i], hi=reflected[i+1];
      b.quad('metal:#c7d4d0',pt(a,lo),pt(a,lo+.19),pt(d,hi+.19),pt(d,hi));
      b.quad('metal:#7f9793',pt(a,lo-.045),pt(a,lo-.022),pt(d,hi-.022),pt(d,hi-.045));
    }
    b.box(dark,X(5.59),H-1.13,z,.44,1.12,1.54);
    // The glass terminates in a half-disc; the travelling rubber curls under to the inlet.
    for (const end of sides) for (const s of sides) {
      const y=end>0 ? H : 0, t=z+s*.626;
      const tip = i => [X(end*(5.55+.416*Math.sin(i*Math.PI/11))),y+.596+.416*Math.cos(i*Math.PI/11),t];
      for (let i=0;i<11;i++) b.rod(rubber,tip(i),tip(i+1),.041,.041,6);
      for (let i=0;i<5;i++) b.quad(pane,tip(i),tip(i+1),tip(10-i),tip(11-i));
      b.box(steel,X(end*5.58),y+.018,t,.23,.145,.286);
      b.box(rubber,X(end*5.64),y+.122,t,.11,.08,.113);
      b.box('metal:#737f82',X(end*5.55),y+.018,t,.016,.161,.288);
    }
  }

  // Landing, inlaid tiles and the gallery returns around the open well.
  b.box('tile:#e9dfce',0,-.28,.25,21,.28,17.5);
  for (let i=-6;i<=6;i++) for (const z of [2.67,5.87]) b.floor('stone:#a4775e',i*1.6,z,.24,.24,.002);
  for (const s of sides) {
    b.box(walnut,s*10.56,0,.25,.12,9.12,17.5);
    b.box(chalk,s*7.95,H-.98,2,5.1,.98,8);
    for (const [y,h,w,c] of [[4.29,.35,.17,chalk],[4.64,.3,.24,chalk],[4.94,.10,.26,walnut]])
      b.box(c,s*(5.4-w/2),y,3.98,w,h,4.04);
    const start=s>0 ? 1.78 : -.14, x=s*5.45;
    b.quad(pane,[x,H,start],[x,H,6],[x,H+1.04,6],[x,H+1.04,start]);
    b.box(steel,x,H+1.03,(6+start)/2,.077,.055,6-start);
    for (let i=0;i<=4;i++) b.box(dark,x,H,start+(6-start)*i/4,.04,1.04,.04);
    for (const z of [-2.46,3.8]) {
      const x=s*6.95;
      b.box(walnut,x,0,z,.88,9.1,.92);
      b.box('stone:#e4d7c6',x-s*.438,0,z,.03,9.06,.61);
      for (let j=1;j<16;j++) b.box(umber,x,j*.56,z+.461,.87,.012,.007);
      b.box(umber,x,0,z,.91,.106,.95);
    }
  }
  b.box(chalk,0,9.1,.25,21,.22,17.5);
  for (const [z,depth] of [[-5.25,6.5],[7.5,3]]) b.box(chalk,0,4.06,z,21,.98,depth);
  for (const [y,h,d,c] of [[4.28,.19,.16,chalk],[4.47,.14,.15,dark],[4.61,.35,.32,chalk],[4.96,.08,.36,walnut]])
    b.box(c,0,y,-2+d/2,20.98,h,d);
  for (const y of [4.5,4.55]) b.box(steel,0,y,-1.84,20.98,.009,.02);
  for (const y of [4.06,9.1]) for (let i=-6;i<=6;i++) for (const z of [-5.18,-3.22,1.2,4.56]) {
    if (y<H && z>0 && Math.abs(i)<4) continue;
    b.disc('glow:#ffefcf',i*1.56,z,y-.016,.098,.098,.017,8);
  }
  // Stone-framed openings with interlaced squares on the gallery above the crossover.
  b.box('plaster:#373737',0,H,-7.55,21,4.06,.16);
  for (let i=-4;i<=4;i++) {
    const x=i*2.32;
    b.box('stone:#c1ab90',x,H,-2.14,.28,4.06,.78);
    b.box('stone:#d8bfa2',x,H,-2.15,2.32,.21,.76);
    if (i===4) continue;
    b.box(umber,x+1.16,H+.986,-1.93,2.05,.055,.073);
    for (const dx of [.54,1.16,1.78]) for (let j=0;j<8;j++) {
      const point=(r,k)=>[x+dx+r*Math.cos(k*Math.PI/4),H+.57+r*Math.sin(k*Math.PI/4),-1.94];
      b.quad('metal:#d7cbb2',point(.419,j),point(.419,j+2),point(.376,j+2),point(.376,j));
    }
  }
  // Only the strip of counters seen through and to the left of the trusses.
  b.box(umber,0,0,-8.32,21,4.06,.29);
  for (const x of [-7,0,7]) {
    b.box(x<0?'brick:#8b5340':umber,x,3.02,-6.18,7,1.04,.36);
    b.box(walnut,x-3.28,0,-6.25,.44,3.02,.5);
    b.box(x<0?'stone:#f6e8d1':'stone:#8d6a53',x,0,-5.95,6.21,1,.71);
    b.box('stone:#31292a',x,1,-5.95,6.32,.087,.83);
    for (let i=-2;i<=2;i++) {
      b.box(i%2?'#e1ba86':'glow:#fff3d4',x+i*1.09,2.28,-7.66,1.068,.69,.08);
      b.rod(rubber,[x+i,3.1,-6.29],[x+i,2.16,-6.29],.012);
      b.lathe(rubber,x+i,-6.29,1.99,[[.114,0],[.059,.145],[.036,.18]],8);
      b.disc('glow:#fff1ce',x+i,-6.29,1.98,.103,.103,.012,8);
    }
  }
  sign(-6.19,3.59,-5.985,3.19,.59,'فست فود دژ','','transparent','#ffdb71');
  for(let i=0;i<23;i++) b.ball('glow:#fff5cb',-10.05+i*.282,3.11,-5.982,.036,.036,.03,6);
  for (let i=0;i<10;i++) for (const y of [0,1]) {
    const x=-10+i*.6, dx=i<5 ? .3 : -.3;
    b.quad('#a8272b',[x,.54,-5.59],[x+.28,.54,-5.59],[x+.28+dx,y,-5.59],[x+dx,y,-5.59]);
  }
  for (const x of [.53,.84,1.31,1.62])
    b.quad('glow:#ff3935',[x,3.32,-5.99],[x+.16,3.46,-5.99],[x,3.6,-5.99],[x-.16,3.46,-5.99]);
  for (const x of [-2.35,-1.62,-.89]) {
    b.box('metal:#b72927',x,0,-7.37,.72,2.09,.64);
    b.box('#3e484b',x,.13,-7.045,.635,1.69,.019);
    b.box(led,x-.28,.16,-7.027,.023,1.62,.017);
    for (let j=0;j<3;j++) {
      b.box(edge,x,1.04+j*.25,-6.97,.59,.016,.13);
      for (let k=-2;k<=2;k++) b.disc(j===1?'#8f3227':'#9abcbc',x+k*.105,-6.97,1.06+j*.25,.043,.043,.174,6);
    }
    b.box(pane,x,.14,-6.89,.63,1.69,.012);
    sign(x,1.95,-7.026,.65,.185,'','Coca-Cola','transparent','#fffaf0');
  }
}
