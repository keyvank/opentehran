// Galleria Tehran, about-us gallery: the third-floor cross view and the head of the well.
export const section = {
  title: 'Galleria’s six-level escalator well', fa: 'وید شش‌طبقه و پله‌برقی‌های گالریا',
  photos: [
    'https://galleriatehran.com/wp-content/uploads/2026/05/DJI_20250224122319_0017_D-scaled.jpg',
    'https://galleriatehran.com/wp-content/uploads/2026/05/6C6A2314-copy-scaled-1536x1536.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/ad5df94202764d52a8a066585ed0e88f-IMG_20220908_114012.jpg', // poi_photo-1171984
    'https://cdn.balad.ir/crowd-images/all/original/29444c138dbd465a856ff6a576515c36-IMG_20220908_115623.jpg', // poi_photo-1171981
  ],
  observed: 'Opposing stacks of polished escalators flank a long hanging light. Blue step markers, luminous skirt strips, fluted square piers, dark stone nosings and clear rails repeat up to a gold and mirror ceiling recess.',
  estimated: 'Third-floor landing at zero. Storey heights, opening width and lower flight alignment scaled from the handrails. The galleries are cut short behind the windows; lower shops, chandelier scrolls and floor inlay are simplified.',
  camera: [-1.04, 1.65, 5.62], target: [1.87, 1.31, 0],
};

export function draw(b, sign) {
  const {cos, sin, PI} = Math, rise = 4.65, roof = rise*2+3.3, both = [-1,1];
  const ivory = 'stone:#ecdfc8', honey = 'stone:#d7bda0', espresso = 'stone:#352a27';
  const steel = 'metal:#d3d0c8', black = 'metal:#221f21', glass = 'glass:#bfddde', light = 'glow:#fff3dc';
  const panel = (k,a,c,d,e) => b.quad(k,a,c,d,e);

  // Four local frames per gallery: u runs along the parapet, d recedes towards the shop.
  function gallery(f, side) {
    const end = side%2===0, ax = [1,0,-1,0][side], az = [0,1,0,-1][side];
    const y = f*rise, r = end ? 5.3 : 3.35, w = end ? 6.7 : 10.6, span = end ? 13.7 : w;
    const p = (u,h,d) => [ax*u+az*(r+d),y+h,az*u-ax*(r+d)];
    const box = (k,u,h,d,W,H,D) => b.box(k,...p(u,h,d),end?W:D,H,end?D:W);
    const face = (k,u,h,d,W,H) => panel(k,p(u-W/2,h,d),p(u+W/2,h,d),p(u+W/2,h+H,d),p(u-W/2,h+H,d));
    box(honey,0,-1.35,1.75,span,1.35,3.5);
    box('plaster:#f5ebdc',0,3.27,1.75,span,.03,3.5);
    if(f===2) box(black,0,3.3,.05,w,.25,.1);
    box(espresso,0,-.105,.075,w,.104,.18);
    const count = f===-3 ? 0 : end ? 14 : 22;
    if(count) face('#ac9079',0,-1.08,-.003,w,.7);
    for(let i=0;i<count;i++) face(i%5===1?'stone:#d2b798':honey,((i+.5)/count-.5)*w,-1.074,-.005,w/count-.008,.688);
    if(f>-3) {
      const gap = end?3.04:w, n = end?3:9;
      box(steel,0,0,.074,gap,.09,.13);
      for(let j=0;j<n;j++) {
        const u = gap*((j+.5)/n-.5);
        face(glass,u,.09,.08,gap/n-.008,.96);
        face('metal:#769898',u-gap/(2*n),.09,.078,.012,.96);
      }
      b.rod(steel,p(-gap/2,1.05,.08),p(gap/2,1.05,.08),.033,.033,6);
      face('#f7f6f0',0,1.054,.046,gap,.009);
    }
    for(const u of end ? [-.2] : [-3.45,3.45]) {
      box(ivory,u,.13,.42,.67,3.04,.67);
      box(espresso,u,0,.42,.8,.13,.8);
      for(const h of [.13,3.17]) box(ivory,u,h,.42,.76,.13,.76);
      if(f>=-1) {
        box('stone:#d2c0a9',u,3.12,.42,.71,.055,.71);
        for(let i=-4;i<=4;i++) {
          face('stone:#c5b299',u+i*.066,.26,.081,.017,2.86);
          const a = i*.066+.42, v = u+az*.337;
          if(!end) panel('stone:#c5b299',p(v,.26,a),p(v,.26,a+.017),p(v,3.12,a+.017),p(v,3.12,a));
        }
      }
    }
    // Soffit lights and the dark, recessed heads of the glazed retail bays.
    face(ivory,0,0,3.46,end?span:17.52,3.3);
    box('plaster:#fffaed',0,3.21,2.52,span,.06,.085);
    const bays = end ? 4 : 3, pitch = span/bays;
    for(let j=0;j<bays;j++) {
      const u = pitch*(j+.5-bays/2), width = pitch-.36, bright = (side+j+f)%2===0;
      if(f>=-1) for(const d of [1.03,2.13]) {
        const [x,h,z] = p(u-.6,3.248,d);
        b.lathe(light,x,z,h,[[0,0],[.098,.023]],8);
      }
      const sport = f===0 && side===1 && j<2, display = f===0 && side===0;
      face('#302827',u,.09,3.43,width,2.42);
      face(sport?'#bee2fa':bright||display?'#ffedcd':'#827875',u,.15,3.4,width-.12,2.29);
      face(f===2?honey:f===1?'wood:#633f2c':'#201f21',u,2.61,3.13,width,.54);
      face('glow:#fff8e4',u,2.32,3.28,width-.14,.07);
      face(glass,u,.15,3.08,width,2.33);
      face(steel,u,.14,3.072,.043,2.35);
      if(f>=-1 && f<2) {
        for(const s of both) box(ivory,u+s*(width/2+.065),0,3.27,.13,3.25,.39);
        box(display?ivory:'wood:#9c7357',u,.13,3.25,width-.3,.22,.18);
        if(display) {
          for(let i=-8;i<=8;i++) face('wood:#aa7052',u+.075*i,.37,3.38,.05,1.94);
          const [X,H,Z] = p(u+.78,1.93,3.24);
          b.lathe('#eed6bd',X,Z,H,[[0,-.17],[.108,-.065],[.11,.07],[0,.16]],7);
          panel('#303139',p(u+.6,1.11,3.21),p(u+.96,1.11,3.21),p(u+1,1.77,3.21),p(u+.56,1.77,3.21));
          for(const s of both) {
            face('#363236',u+.78+s*.11,.35,3.22,.16,.78);
            b.rod('#48434a',p(u+.78+s*.2,1.71,3.23),p(u+.78+s*.27,1.2,3.2),.079,.054,4);
          }
        } else for(let i=-3;i<=3;i++) {
          const k = (sport?['#263449','#20466d','#dce6f0','#bc3230','#22222c']:['#493e46','#cba987','#434b58','#f8e5c4','#82685e'])[(j+i+4+f)%5];
          const x = u+i*.36, hem = .67+.16*sin(i*7+j);
          panel(k,p(x-.15,hem,3.24),p(x+.15,hem,3.24),p(x+.126,1.64,3.24),p(x-.126,1.64,3.24));
          if(sport) {
            panel(k,p(x-.2,1.44,3.23),p(x+.2,1.44,3.23),p(x+.08,1.71,3.23),p(x-.08,1.71,3.23));
            face(black,x,1.7,3.24,.017,.14);
          }
        }
        if(!display) face(steel,u,1.83,3.23,width-.34,.027);
      }
      if(f===1 && side===0 && j===1) for(let i=-1;i<=1;i++) face('glow:#fcfaff',u+i,.035,3,.72,2.34);
    }
  }

  // Flights run in opposite directions on opposite sides, one above the next.
  function flight(f,s) {
    const P = (t,u,h) => [s*(2.32+u),rise*(f+Math.max(0,Math.min(1,.5+t/7.5)))+h,-s*t];
    const stations = [-5.3,-4.18,-3.75,-3.32,3.32,3.75,4.18,5.3];
    for(let i=1;i<stations.length;i++) {
      const bend=t=>Math.abs(t)===3.75 ? -.065*Math.sign(t):0;
      const strip = (k,u,h,v,l,limit=5.3) => {
        const a=Math.max(-limit,stations[i-1]), c=Math.min(limit,stations[i]);
        panel(k,P(a,u,h+bend(a)),P(c,u,h+bend(c)),P(c,v,l+bend(c)),P(a,v,l+bend(a)));
      };
      strip('metal:#897e73',-.75,-.91,.75,-.91);
      for(const v of both) {
        strip('metal:#c5b8a2',v*.75,-.91,v*.75,.13);
        strip(steel,v*.75,.13,v*.515,.13);
        strip('metal:#706e70',v*.515,.13,v*.515,-.24);
        strip('glow:#b8faff',v*.751,.083,v*.751,.13);
        strip(glass,v*.65,.13,v*.65,1.02,4.88);
        strip(black,v*.65,.99,v*.65,1.045,4.88);
        strip(black,v*.69,1.045,v*.61,1.045,4.88);
      }
    }
    // Panel joints and broken streaks of reflected ceiling light on the two exposed skins.
    if(f>=-1) for(let j=0;j<20;j++) {
      const t=3.32-j*.332, next=t-.332;
      if(j%4===0) {
        panel('#6d625a',P(t,-.75,-.914),P(t,.75,-.914),P(t+.009,.75,-.914),P(t+.009,-.75,-.914));
        panel('#796b61',P(t,-.754,-.91),P(t,-.754,.08),P(t+.009,-.754,.08),P(t+.009,-.754,-.91));
      }
      for(let m=0;m<4;m++) {
        const glint=(q,d)=>{
          const h=[-.27,-.17,.08,.23][m]+.038*sin(4*q+m*.57)+.016*cos(q*9)+d*(1-(q/3.34)**6);
          return s>0?P(q,-.753,h-.39):P(q,h-.19,-.913);
        };
        panel(m%2?'metal:#e4d8c6':'metal:#ffebc5',glint(t,0),glint(next,0),glint(next,.018),glint(t,.018));
      }
    }
    for(const e of both) {
      b.floor(steel,s*2.32,-s*e*4.525,1.03,1.55,rise*(f+(e+1)/2)+.003);
      for(const v of both) {
        panel(steel,P(e*5.3,v*.515,0),P(e*5.3,v*.75,0),P(e*5.3,v*.75,.13),P(e*5.3,v*.515,.13));
        const rim = (i,r) => P(e*(4.88+r*sin(i*PI/6)),v*.65,.59+r*cos(i*PI/6));
        for(let i=0;i<6;i++) {
          panel(black,rim(i,.455),rim(i+1,.455),rim(i+1,.4),rim(i,.4));
          panel(glass,rim(i,.4),rim(i+1,.4),rim(0,0),rim(0,0));
        }
      }
    }
    const n=22;
    for(let i=0;i<n;i++) {
      const a=7.5*(i/n-.5), c=a+7.5/n;
      panel('metal:#686765',P(a,-.516,0),P(a,.516,0),P(c,.516,-rise/n),P(c,-.516,-rise/n));
      panel('metal:#37383a',P(c,-.516,-rise/n),P(c,.516,-rise/n),P(c,.516,0),P(c,-.516,0));
      panel('#d9a333',P(a,-.51,.005),P(a,.51,.005),P(a+.022,.51,.005-.022*rise/7.5),P(a+.022,-.51,.005-.022*rise/7.5));
      if(i%2===0) for(const v of both) panel('glow:#248aff',P(a,v*.512,.03),P(a+.05,v*.512,.03),P(a+.05,v*.512,.083),P(a,v*.512,.083));
    }
  }
  for(let f=-3;f<=2;f++) {
    for(let side=0;side<4;side++) gallery(f,side);
    if(f<2) for(const s of both) flight(f,s);
  }
  sign(6.466,2.88,-3.53,2.6,.47,'نایکی ولنجک','','transparent','#ff5e30',-PI/2);
  sign(6.466,2.88,0,2.72,.44,'','NIKE VELENJAK','transparent','#ff5e30',-PI/2);
  sign(6.37,2.21,-1.76,.18,.12,'','308','#e3dfd1','#141513',-PI/2);
  sign(6.466,-2*rise+2.88,0,2.2,.46,'','Serica','transparent','#d2ad62',-PI/2);
  b.box(honey,0,-3*rise-.28,0,6.7,.28,10.6);
  for(const s of both) for(let j=0;j<28;j++) {
    const scroll=(i,d)=>{
      const t=i*.31, r=1.63-.052*i+d;
      return [s*(.14+r*cos(t)),-3*rise+.006,s*(1.92+r*1.33*sin(t))];
    };
    panel(espresso,scroll(j,0),scroll(j+1,0),scroll(j+1,.06),scroll(j,.06));
    panel('stone:#975e42',scroll(j,.06),scroll(j+1,.06),scroll(j+1,.26),scroll(j,.26));
  }

  // The pendant drops from a concave gold lozenge in a dark reflective coffer.
  b.box('metal:#413c39',0,roof+.24,0,7,.25,11);
  for(let i=-6;i<=6;i++) for(let j=-10;j<=10;j++) {
    const x=i*.49, z=j*.49;
    if(Math.abs(x)>2.7*(1-Math.abs(z/5.04))**2)
      b.floor((i+j)%3?'metal:#484442':'metal:#5d5750',x,z,.45,.45,roof+.236);
  }
  for(let i=-12;i<12;i++) {
    const edge = (j,s) => [s*2.7*(1-Math.abs(j/12))**2,roof+.195,j*.42];
    panel('metal:#be9e6d',edge(i,-1),edge(i,1),edge(i+1,1),edge(i+1,-1));
  }
  b.rod(black,[0,roof+.24,0],[0,-10.51,0],.047,.031,7);
  for(let i=0;i<240;i++) {
    const a=2.4*i, h=roof-1.6-.09*i, R=.94+.15*cos(.27*i)+.1*sin(3*i);
    const point=(t,v) => {
      const theta=a+.87*t*sin(7*i), turn=t*5.2, w=v*(.027+.095*sin(t*2.9));
      const r=R*(.44-.44*cos(turn)+.12*t)+w*cos(turn)*cos(a);
      return [cos(theta)*r-sin(theta)*w*sin(a),h+.32*sin(turn)+w*sin(turn)*cos(a)-.13*t,sin(theta)*r+cos(theta)*w*sin(a)];
    };
    for(let j=0;j<7;j++) panel(i%3?'metal:#393432':'metal:#9d968e',point(j/7,-1),point(j/7,1),point((j+1)/7,1),point((j+1)/7,-1));
    if(i%2===0) {
      const [x,y,z]=point(4/7,0);
      b.lathe('glow:#ffe1a4',x,z,y,[[0,-.11],[.068,-.045],[0,.045]],5);
    }
  }
}
