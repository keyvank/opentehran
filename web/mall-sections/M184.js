export const section = {
  title: 'Gold arcade · the butterfly well', fa: 'راستهٔ طلافروشان و پروانه‌های آویز',
  photos: [
    // Balad poi_photo-280023 (Funzi): view down the gold arcade.
    'https://cdn.balad.ir/crowd-images/all/original/47dyqRwkHAfNDn-911189d5462a4d93bdd1239e1477aff6.jpg',
    // poi_photo-280027 and poi_photo-280026: hanging emblems, floor and guard details.
    'https://cdn.balad.ir/crowd-images/all/original/47dyqRwkHAfNDn-613bc3030e114ccb866e38d1a6afe54f.png',
    'https://cdn.balad.ir/crowd-images/all/original/47dyqRwkHAfNDn-572dd4bce6764d1d839c69132b6cc4b5.jpg'
  ],
  observed: 'Narrow galleries either side of a rectangular opening, polished tube rails over brown glass, black-framed and pale stone jewelers facing one another. White and gold butterflies hang in front of a black mirrored bay, round gold and green markers and paired red adverts.',
  estimated: 'Widths and heights scaled from the guardrail. Adjacent levels are cut back, shop depths compressed. Reflections, suspended motifs and merchandise are simplified; indistinct shop names omitted.',
  camera: [0, 1.65, 5.32], target: [0, 1.57, 0]
};

export function draw(b, sign) {
  const chrome = 'metal:#c6c7cc', edge = 'metal:#72696a', dark = 'metal:#27232a', black = 'stone:#151419';
  const stone = 'stone:#e4ceb1', white = 'plaster:#f3f1ec', gold = 'metal:#e4aa46', brass = 'metal:#997040';
  const light = 'glow:#ffefc9', ice = 'glow:#f6fbff', shadow = 'stone:#857974', sides = [-1, 1];
  const box = (...args) => b.box(...args);
  const tube = (m,a,c,r,n=7) => b.rod(m,a,c,r,r,n);
  const pane = (m,x,y,z,h,d) => b.quad(m,[x,y,z],[x,y,z+d],[x,y+h,z+d],[x,y+h,z]);
  const spot = (x,y,z,r,m) => {
    b.lathe(edge,x,z,y,[[r,.008],[r,-.009],[r*.83,-.008]],12);
    b.lathe(m,x,z,y,[[r*.84,-.007],[.001,-.006]],12);
  };

  // Two slim walkways; leave the slot open to the next floor in both directions.
  box('stone:#b9aea0',0,-3.47,.65,7.8,.17,10.1);
  box(white,0,6.35,.65,7.8,.16,10.1);
  for (const [z,d] of [[4.848,1.704],[-3.1,2.6]]) {
    box('stone:#d8d1c8',0,-.32,z,1.8,.32,d);
    box(white,0,3,z,1.8,.32,d);
  }
  for (const s of sides) {
    box(white,s*2.4,-.32,.65,3,.302,10.1);
    box(white,s*2.4,3,.65,3,.32,10.1);
    box('stone:#ede7df',s*1.03,-.018,.65,.26,.018,10.1);
    for (let i=0;i<20;i++) for (let j=0;j<3;j++)
      b.floor(['stone:#dad4ce','stone:#e4dcd3','stone:#ded8d2'][(i*7+j)%3],s*(1.4+j*.48),-4.1475+i*.505,.476,.501,0);
    for (let i=0;i<5;i++) spot(s*1.81,3,-3.35+i*1.87,.096,ice);
    b.floor(shadow,s*2.53,.65,.14,10.1,.003);
    // The thin white soffit, shops and sill seen below the balustrade.
    box('stone:#554947',s*2.65,-3.3,.65,.24,2.98,10.1);
    box(dark,s*2.65,3.32,.65,.24,3.03,10.1);
    for (const z of [-3.1,-.6,1.9,4.4]) {
      box('stone:#958272',s*2.51,-3.18,z,.12,2.25,2.38);
      box(light,s*2.43,-1,z,.05,.1,2.32);
    }

    // Square clamps on shoe plates, bronze glazing and continuous rounded top rail.
    const x = s*1.005;
    for (let i=0;i<=5;i++) {
      const z = -1.73+1.13*i;
      b.floor(shadow,x,z,.19,.19,.003);
      box(chrome,x,.004,z,.127,.046,.128);
      box(edge,x,.05,z,.063,1.02,.067);
      box(chrome,x-s*.031,.058,z,.009,1.007,.06);
      box(chrome,x,1.066,z,.081,.017,.081);
      if (i===5) break;
      pane('glass:#725440',x,.115,z+.032,.765,1.067);
      for (const y of [.155,.841]) for (const dz of [.063,1.067])
        tube(chrome,[x-.02,y,z+dz],[x+.02,y,z+dz],.023,6);
      box(edge,x,3.32,z,.052,1.01,.058);
      pane('glass:#725440',x,3.41,z,.81,1.13);
    }
    for (const y of [.1,.91,1.04,3.42,4.29])
      tube(chrome,[x,y,-1.8],[x,y,3.92],y===1.04?.038:.021,10);
    tube(ice,[x-s*.03,1.061,-1.8],[x-s*.03,1.061,3.92],.004,5);
    for (const y of [.1,.91,1.04]) for (let i=0;i<6;i++) {
      const p = k => [s*(.895+.11*Math.cos(k*Math.PI/12)),y,3.92+.11*Math.sin(k*Math.PI/12)];
      const r = y===1.04?.038:.021;
      tube(chrome,p(i-.06),p(i+1.06),r,10);
    }
    box(edge,s*.695,0,4.03,.068,1.087,.068);
    box(chrome,s*.695,.04,4.066,.059,1.04,.008);
  }
  for (const y of [.1,.91,1.04]) tube(chrome,[-.895,y,4.03],[.895,y,4.03],y===1.04?.038:.021,12);
  tube(ice,[-.895,1.061,4.06],[.895,1.061,4.06],.004,5);
  b.quad('glass:#735546',[-.94,.11,4.03],[.94,.11,4.03],[.94,.89,4.03],[-.94,.89,4.03]);

  // Terminal black pier, inset mirror and small red/white fan posters.
  box('wood:#45302b',0,0,-4.43,7.8,3,.1);
  box(black,0,-.4,-2.144,1.63,6.75,.727);
  box(edge,0,.32,-1.784,.766,1.63,.042);
  box('metal:#303039',0,.392,-1.764,.64,1.42,.015);
  for (const s of sides) {
    box('metal:#514845',s*.706,-.32,-1.776,.012,6.64,.02);
    box(chrome,s*.315,.39,-1.75,.014,1.44,.015);
    box('metal:#77634e',s*.17,.46,-1.751,.045,1.27,.009);
    box(dark,s*1.063,0,-2.23,.494,3,.47);
    box(stone,s*1.065,2.63,-1.982,.5,.136,.04);
    for (const [y,bg,fg] of [[2.27,'#9b1823','#ffefdb'],[1.32,'#eee0cc','#a62122']]) {
      const x = s*1.064;
      box(bg,x,y-.285,-1.978,.422,.533,.043);
      for (let i=-3;i<=3;i++) {
        const a = i*.35, u = x+.15*Math.sin(a), v = y-.172+.15*Math.cos(a);
        b.quad(fg,[x-.006,y-.17,-1.95],[u-.018,v,-1.95],[u+.015,v+.009,-1.95],[x+.006,y-.17,-1.95]);
      }
      box(fg,x,y+.135,-1.952,.35,.024,.01);
    }
    box('wood:#261f21',s*1.94,.06,-4.31,1.11,2.5,.15);
    for (const dz of [-.38,0,.38]) box(brass,s*1.94+dz,.12,-4.215,.024,2.33,.048);
    box(light,s*1.94,2.5,-4.19,1.1,.043,.15);
  }
  box(edge,0,.4,-1.746,.015,1.426,.015);
  box('metal:#645654',0,-3.3,-1.9,1.65,2.9,.18);
  box(ice,0,-1.17,-1.789,1.52,.62,.06);
  box('metal:#375359',0,-3.23,-1.785,1.49,2.06,.062);

  // Opposed vitrines; a cooler black reveal on the left and warm marble on the right.
  for (const s of sides) {
    box('stone:#c1ab94',s*3.83,0,.65,.14,3,10.1);
    box(stone,s*3.24,-.062,.65,1.32,.062,10.1);
    for (const [z,d] of [[-3.57,1.66],[-1.78,1.92],[.425,2.49],[3.685,4.03]]) {
      const frame = z<0 ? (z<-3?'wood:#51332a':dark) : s<0 && z<1 ? black : stone;
      const l = z-d/2, lamp = s>0?light:ice;
      box(frame,s*2.64,2.5,z,.17,.5,d-.006);
      box(frame,s*2.64,0,l+.063,.17,2.51,.126);
      box(frame,s*2.64,0,z+.065,.17,.156,d-.132);
      box(z>0?stone:frame,s*3.27,0,l+.035,1.08,2.5,.07);
      pane('glass:#d1e2e5',s*2.625,.154,l+.13,2.35,d-.13);
      box(brass,s*2.61,2.468,z+.06,.05,.03,d-.12);
      box(z<0?'wood:#503e37':white,s*3.727,.16,z,.05,2.39,d-.08);
      box(frame,s*3.25,2.51,z,1.04,.45,d-.1);
      if (z<-3) continue;
      box(lamp,s*2.83,2.462,z+.06,.067,.042,d-.17);
      for (let i=1;i<5;i++) spot(s*3.1,2.51,l+d*i/5,.065,lamp);
      if (z<0) {
        for (let i=0;i<3;i++) {
          box(s<0?'glow:#56b643':'fabric:#9c737e',s*2.7,.91+.36*i,z,.056,s<0?.067:.32,.85);
          for (let j=-3;j<=3;j++) box(dark,s*2.661,.904+.36*i,z+.105*j,.026,s<0?.079:.325,.018);
        }
        box(chrome,s*2.6,.12,z,.051,.041,1.7);
        continue;
      }
      const open = s>0 && z<1;
      box(frame,s*(open?3.38:3.21),.16,z+.076,open?.64:.98,.514,d-.2);
      box(lamp,s*(open?3.36:3.14),.676,z+.081,open?.65:.957,.027,d-.225);
      if (open) box(stone,2.88,.047,z+.08,.73,.113,d-.18);
      box(white,s*3.32,.703,z+.081,.554,.245,d-.23);
      box(brass,s*3.032,.918,z+.08,.028,.03,d-.24);
      for (const y of [.31,.59,1.27,1.59,1.9,2.23]) box(brass,s*3.08,y,l+.079,.84,.009,.017);
    }
  }
  // Shallow fascia frames and the sweeping gilded marks; lettering unresolved.
  for (const [s,z,d] of [[1,.47,2.29],[-1,2.56,1.55]]) {
    for (const y of [2.523,2.951]) box(stone,s*2.537,y,z,.052,.04,d);
    for (const k of sides) box(stone,s*2.537,2.56,z+k*d*.5,.052,.395,.039);
    for (let i=0;i<18;i++) {
      const p = j => [s*2.525,2.777+.088*Math.sin(j*.55)+.002*j,s*.014*j+z+.088*Math.cos(j*.55)-.04];
      b.rod(brass,p(i),p(i+1),.01+.007*Math.cos(i),.012,5);
    }
    box(gold,s*2.539,2.9,z+.031,.036,.027,.039);
  }
  // Stepped velvet neck forms with gold chains over the shoulders.
  function bust(s,x,y,z,m) {
    b.lathe(m,s*x,z,y,[[.064,0],[.077,.128],[.094,.24],[.055,.287],[.045,.33],[.001,.33]],8,1.38);
    for (const k of sides) tube(gold,[s*(x-.044),y+.291,z+k*.071],[s*(x-.099),y+.174,z],.007,5);
    b.ball(light,s*(x-.102),y+.16,z,.015,.022,.015,5);
  }
  for (let i=0;i<9;i++) {
    const z = -.52+i*.25;
    bust(-1,3.24,.948,z,'fabric:#34313a');
    bust(1,2.877,.97,z+2.475,'fabric:#69464a');
    if (i%2===0) bust(1,3.2,.948,z,i===2?'fabric:#ad6f92':'fabric:#f9eed4');
    for (const s of sides) {
      const u = z+(s>0?2.475:0);
      box('fabric:#f9ecd4',s*2.803,.704,u,.257,.098,.225);
      for (let j=-1;j<2;j++) tube(gold,[s*2.713,.808,u+j*.052],[s*2.824,.808,u+j*.052],.011,5);
    }
  }
  box(white,2.974,.802,3.04,.45,.168,2.41);
  box(black,-2.65,.646,.485,.119,.118,2.348);
  box(ice,-2.702,.17,.485,.043,.43,2.312);
  for (let i=0;i<5;i++) {
    const z = -.502+i*.383;
    box(dark,-2.66,.196,z,.071,.025,.173);
    tube(brass,[-2.661,.216,z],[-2.661,.489,z],.007,5);
    tube(brass,[-2.661,.487,z-.073],[-2.661,.487,z+.073],.01,5);
  }
  box(light,-2.54,.02,1.717,.033,2.93,.036);
  box(light,-2.54,2.937,.465,.025,.02,2.53);
  box(stone,-2.917,1.04,2.15,.502,.041,.656);
  b.lathe('metal:#337749',-2.813,2.035,1.081,[[.068,0],[.104,.12],[.063,.17],[.082,.27],[.04,.31]],10);
  for (const y of [1.097,1.214,1.348]) b.lathe(gold,-2.813,2.035,y,[[.088,0],[.088,.018]],10);
  for (const z of [2,2.58,3.16]) for (let j=-2;j<=2;j++) {
    const a = [2.984,2.04-j*j*.035,z+.065*j];
    tube(brass,a,[2.984,1.32+Math.abs(j)*.04,a[2]],.009,5);
    tube(gold,a,[2.984,2.16,z],.012,5);
  }
  for (const z of [-.31,1.45]) {
    b.lathe(stone,2.87,z,.16,[[.155,0],[.146,.075],[.081,.19],[.064,.45],[.159,.544],[.15,.59],[.001,.59]],10);
    bust(1,2.87,.75,z,'fabric:#f5eede');
  }
  for (const z of [1.035,1.13]) {
    tube(brass,[2.52,.84,z],[2.52,1.48,z],.018);
    for (const y of [.905,1.415]) tube(gold,[2.52,y,z],[2.63,y,z],.016);
  }
  b.lathe(white,2.886,.459,.16,[[.074,0],[.05,.133],[.072,.215]],9);
  for (let i=0;i<13;i++) b.ball(i%3?'fabric:#bf2660':'fabric:#ff8ca3',2.886+.075*Math.sin(i*2),.42+.034*Math.cos(i),.459+.124*Math.cos(i*2),.052,.044,.058,5);

  // Overlapping gilded medallions on the centre line of the well.
  function badge(y,z,m) {
    for (let i=0;i<22;i++) {
      const p = (k,r) => [r*Math.cos(k*Math.PI/11),y+r*Math.sin(k*Math.PI/11),z];
      b.quad(brass,p(i,.252),p(i+1,.252),p(i+1,.229),p(i,.229));
      b.quad(m,p(i,.229),p(i+1,.229),p(i+1,.001),p(i,.001));
    }
    tube(edge,[0,y+.245,z],[0,6.35,z],.0035,4);
    box(m,0,y-.406,z,.489,.171,.025);
  }
  badge(3.12,1.08,'#e6a543');
  sign(0,3.12,1.094,.404,.153,'','Diana','transparent','#512416');
  tube(edge,[0,3.23,2.06],[0,6.35,2.06],.004,4);
  box('#e0ac59',0,3.168,2.06,.62,.164,.027);
  sign(0,3.25,2.078,.566,.143,'طبقه دوم','','transparent','#522a18');
  for (const [y,z,m] of [[2.88,-.5,'#eaba63'],[-.48,-.58,'#87be43'],[-1.13,-.72,'#eaba63']]) {
    badge(y,z,m);
    b.quad(m,[-.246,y+.29,z+.012],[-.188,y+.351,z+.012],[.237,y+.29,z+.012],[0,y+.062,z+.012]);
    sign(0,y+.195,z+.021,.25,.108,'فاز ۲','','transparent','#5a3915');
    for (let i=0;i<10;i++) {
      const p = k => [.176*Math.cos(.232*k+.34),y-.036-.103*Math.sin(.232*k+.34)+.009*k,z+.006];
      b.rod('#5a3915',p(i),p(i+1),.006+i*.001,.007+i*.001,5);
    }
  }
  // Each ornament is folded along the body; stagger the two lobes and tilt each pair.
  for (let i=0;i<14;i++) {
    const outer = i>=12, x = outer ? (i===12?-1.42:1.51) : -.786+i*.141;
    const z = outer ? 2.35 : -.92+((i*7)%12)*.263;
    tube(edge,[x,outer?3:6.35,z],[x,outer?.46:-1.84,z],.0018,4);
    for (let j=0;j<(outer?5:13);j++) {
      const t = i*43+j*7.7, y = (outer?2.78:4.29)-j*.489+.111*Math.sin(t);
      const r = (outer?.063:.034)*(1+.38*Math.cos(3*t)), m = Math.sin(t*7)<0?gold:ice;
      const p = (u,v) => [x+r*(u+.55*v*Math.sin(t)),y+r*(v-.53*u*Math.sin(t)),z+r*(.65*Math.abs(u)+u*.47*Math.cos(t))];
      for (const k of sides) {
        b.quad(m,p(0,0),p(k,.39),p(k*.91,1),p(k*.13,.43));
        b.quad(m,p(0,-.27),p(k*.44,-.64),p(k*.75,-.26),p(0,.1));
      }
    }
  }
}
