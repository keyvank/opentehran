// Shila's branch card 316618, image /Content/images/4418/shortcutTab/298233/abbasabad.jpg
const tables = [[.25,-6.8,0],[-1.95,-6.8,0],[-.97,-4.22,1],[1.99,-5.17,1]];
// x, z, direction of the chair back in quarter turns
const chairs = [
  [-.37,-6.48,3],[-.37,-7.1,3],[.87,-6.48,1],[.87,-7.1,1],
  [-1.33,-6.48,1],[-1.33,-7.1,1],[-2.57,-6.48,3],[-2.57,-7.1,3],
  [-.06,-4.35,1],[-1.88,-4.35,3],[1.59,-4.54,0],[2.31,-4.54,0],
];
export const venue = {
  name: 'Shila Fast Food · Abbas Abad', fa: 'فست‌فود شیلا · عباس آباد',
  photos: ['https://shilafood.co/Branches'],
  observed: 'Shila’s Abbas Abad card places no. 446 Beheshti between Mirza Shirazi and Qaem Maqam beside Parsian Bank, matching the pin. Its photo looks past four black illustrated panels and two pairs of bench cushions to timber pedestal tables, plywood chairs, glowing yellow brick under a split AC, and shallow brick vaults between rust-colored ribs.',
  estimated: 'Scaled from the seats and table heights in one interior view. Inferred room edges, entrance and unseen seating, omitted the diner. Legible headings only; tiny Persian paragraphs represented by strokes. Lighting baked into the masonry colors.',
  width: 7.6, depth: 7.8, entry: 1.73, eye: [1.73,-1.87,-.135], aim: [.56,-3.4],
  solids: [[0,-7.69,3.8,.11],[-3.72,-3.9,.08,3.9],[3.72,-3.9,.08,3.9],
    [-1.42,-.07,2.38,.07],[3.15,-.07,.65,.07],[-.99,-3.48,1.55,.09],[-.77,-3.23,1.16,.24],
    ...tables.map(([x,z,r]) => [x,z,r ? .64 : .38,r ? .38 : .64]), ...chairs.map(([x,z]) => [x,z,.24,.24])],
};

const dark = 'metal:#17151e', oak = 'wood:#d49757', birch = 'wood:#efbd81', iron = 'metal:#272733';
const tau = Math.PI*2;
export function draw(b, sign) {
  const box = (...a) => b.box(...a);
  box('concrete:#5e5552',0,-.106,-3.9,7.6,.1,7.8);
  for (let i=0;i<12;i++) for (let j=0;j<12;j++) {
    const tile = ['#958988','#a79689','#b6a08b','#c4aa8f','#dac099','#f4ddaa'][Math.max(0,Math.floor(j-6-Math.max(0,Math.abs(i-6)-2)))];
    b.floor('concrete:'+tile,(i-5.5)*.62,-.324-j*.647,.617,.644,0);
  }
  box(iron,0,0,-7.725,7.6,2.71,.15);
  for (const s of [-1,1]) {
    box(iron,s*3.725,0,-3.825,.15,2.71,7.65);
    for (let i=0;i<6;i++) for (const y of [0,1.28])
      box('metal:#29232a',3.636*s,y,-.645-i*1.27,.028,1.272,1.264);
    box(dark,3.61*s,0,-3.83,.03,.095,7.64);
  }
  // The unpictured entrance is just a dark reveal and clear sidelights.
  box(iron,0,2.24,-.078,7.3,.43,.156);
  for (const x of [-3.59,-2.085,-.58,.91,2.55,3.59]) box(dark,x,0,-.07,.1,2.24,.14);
  for (const [x,w] of [[-1.34,4.5],[3.07,1.04]]) {
    box(iron,x,0,-.07,w,.19,.12);
    b.quad('glass:#a7adbb',[x-w/2,.19,-.07],[x+w/2,.19,-.07],[x+w/2,2.24,-.07],[x-w/2,2.24,-.07]);
  }
  sign(1.73,2.45,.006,1.06,.34,'شیلا','','transparent','#f9f0e2');
  // Segmental brick vaults. Spring lines run straight through to the rear wall.
  box('concrete:#352725',0,2.67,-3.9,7.6,.1,7.8);
  for (let i=-4;i<4;i++) {
    const x=i*.9125;
    box('metal:#9d4f2e',x,2.488,-3.91,.056,.125,7.5);
    const arc = (u,z) => [x+.9125*u,2.526+.444*u*(1-u),z];
    for (let j=0;j<8;j++) for (let k=0;k<11;k++) {
      const v=-.15-k*.682,w=v-.682,tint=['#906648','#af8057','#ca935a','#d7a671','#eab562','#efc378'][Math.floor(k/2)];
      b.quad('brick:'+tint,arc(j/8,v),arc((j+1)/8,v),arc((j+1)/8,w),arc(j/8,w));
    }
  }
  // Backlit stretcher bond, irregular projecting edges behind clipped glass.
  box('stone:#826137',.14,.08,-7.626,3.96,1.876,.048);
  const tones = ['#fff8cd','#fff0b5','#fff5b4','#ffe699','#f6d689','#f8db95','#f2ca76','#e5b260','#e6bc7e'];
  for (let row=0;row<24;row++) for (let k=0;k<16+row%2;k++) {
    const joint=u=>-1.84+.2475*(u-row%2*.5)+(u>0&&u<16 ? .025*Math.sin(u*19.7+row*2.7) : 0);
    const a=Math.max(-1.84,joint(k))+.004, c=Math.min(2.12,joint(k+1))-.004;
    const h=.085+row*.078, r=(row*5+k*11+k*row)%13, z=-7.583+r*.001;
    const key='stone:'+tones[Math.floor(row/4)+r%4], y=h+.064+r*.00073;
    b.quad(key,[a,h,z],[c,h+.002,z],[c-.002,y,z],[a+.003,y-.004,z]);
    b.quad(key,[a,h,z],[c,h+.002,z],[c,h,-7.602],[a,h,-7.602]);
    b.quad(key,[a,h,-7.602],[a,h,z],[a+.003,y-.004,z],[a,y,-7.602]);
    b.quad(key,[a+.003,y-.004,z],[c-.002,y,z],[c,y,-7.602],[a,y,-7.602]);
  }
  for (const y of [0,1.956]) box(dark,.14,y,-7.561,4,y ? .019 : .088,.087);
  box('glow:#ffe59c',.14,.09,-7.552,3.96,.025,.02);
  for (const x of [-1.84,-.52,.8,2.12]) {
    box('metal:#ba8d5c',x,.105,-7.551,.006,1.85,.008);
    for (const s of [-1,1]) box(iron,x+s*.06,1.875,-7.541,.046,.069,.024);
  }
  for (let i=0;i<6;i++) for (let j=0;j<3;j++) {
    const x=-1.42+i*.08, y=1.18+j*.14, z=-7.547;
    b.quad('#f28217',[x-.038,y,z],[x,y+.068,z],[x+.038,y,z],[x,y-.068,z]);
    if (i<5) b.quad('#eb7010',[x+.002,y+.07,z],[x+.04,y+.138,z],[x+.078,y+.07,z],[x+.04,y+.002,z]);
  }
  // Split unit, recessed louvres and surface-mounted control box.
  box('metal:#e4d6ce',.06,2.027,-7.532,1.16,.316,.225);
  box('metal:#cdbdb7',.06,2.113,-7.408,1.13,.205,.028);
  box(dark,.06,2.049,-7.414,1.046,.058,.018);
  for (const y of [2.05,2.072,2.095]) box('metal:#f0e6d9',-.024,y,-7.393,.873,.011,.04);
  box('glow:#bce9fa',.494,2.075,-7.4,.032,.011,.011);
  box('#c9bdd6',.81,1.996,-7.542,.21,.103,.124);
  for (const s of [-1,1]) {
    b.rod('#e8dadd',[.626,2.068,-7.494],[.761,2.159+s*.018,-7.55],.006);
    b.rod('#e8dadd',[.761,2.159+s*.018,-7.55],[.815,2.094,-7.55],.006);
    box(dark,s*1.825,2.47,-6.58,.04,.05,1.82);
    for (const z of [-7.19,-5.96]) {
      b.disc(dark,s*1.825,z,2.355,.051,.051,.118,10);
      b.disc('glow:#be5bff',s*1.825,z,2.345,.039,.039,.019,10);
    }
  }
  // Full-height divider on short feet and two maple benches with paired cushions.
  box(iron,-.99,.55,-3.49,3.1,2.08,.16);
  for (const x of [-2.46,.48]) {
    box(dark,x,0,-3.49,.114,.095,.114);
    box(oak,x,.095,-3.49,.126,.455,.126);
  }
  box('metal:#68646a',-.99,1.56,-3.398,3.096,.005,.006);
  box(dark,-.99,.55,-3.398,.007,2.01,.006);
  for (const x of [-1.765,-.215]) for (const y of [.557,1.571])
    box(y<1?'metal:#222331':'metal:#10121c',x,y,-3.405,1.542,1.002,.01);
  panelArt(b,sign);
  for (const x of [-1.37,-.17]) {
    box(oak,x,.284,-3.23,1.08,.052,.455);
    for (const s of [-1,1]) {
      box(dark,x+s*.544,.001,-3.23,.044,.026,.467);
      box(birch,x+s*.544,.027,-3.23,.054,.354,.48);
      const u=x+s*.256;
      box('fabric:#292834',u,.336,-3.231,.501,.103,.469);
      box('fabric:#44414b',u,.439,-3.231,.481,.015,.449);
      for (const a of [-1,1]) {
        b.rod('#625962',[u-.244,.439,-3.231+a*.221],[u+.244,.439,-3.231+a*.221],.014,.014,8);
        b.rod('#49434c',[u+a*.237,.439,-3.457],[u+a*.237,.439,-3.005],.014,.014,8);
      }
    }
  }
  for (const [x,z,r] of tables) {
    box('wood:#9e592d',x,.698,z,r ? 1.28 : .76,.042,r ? .76 : 1.28);
    box(oak,x,.74,z,r ? 1.28 : .76,.018,r ? .76 : 1.28);
    for (const s of [-.32,.32]) {
      const u=x+s*r,v=z+s*(1-r);
      box(dark,u,.004,v,.387,.025,.387);
      box(iron,u,.029,v,.094,.096,.094);
      box(oak,u,.125,v,.106,.573,.106);
    }
  }
  for (const [x,z,r] of chairs) chair(b,x,z,r);
  for (const x of [.25,-1.95]) {
    const z=-7.01;
    box(dark,x,.758,z,.328,.078,.107);
    for (const s of [-1,1]) {
      b.lathe(s<0?'#c92112':'#ecaa12',x-.09+s*.031,z,.804,[[.029,0],[.03,.074],[.016,.098],[.013,.126]],8);
      b.disc(dark,x-.09+s*.031,z,.93,.016,.016,.024,8);
    }
    for (let i=0;i<3;i++) box('#fff3dc',x+.066+i*.014,.836,z+i*.007,.112,.076-i*.01,.005);
  }
  box(dark,.411,.758,-6.443,.363,.016,.322);
  b.disc('#f3ece0',.41,-6.406,.774,.125,.11,.015);
  b.lathe('#cb241d',.308,-6.547,.774,[[.034,0],[.041,.124]],10);
  b.disc('#fef2de',.308,-6.547,.898,.044,.044,.011,10);
  b.rod('#e44c34',[.31,.909,-6.54],[.344,.971,-6.54],.004);
  b.disc(dark,.104,-6.483,.758,.051,.051,.018);
  b.rod(iron,[.104,.77,-6.483],[.104,1.066,-6.483],.008);
  b.disc('glow:#ffdf95',.104,-6.483,1.012,.051,.051,.013);
  b.lathe(dark,.104,-6.483,1.02,[[.068,0],[.026,.061],[0,.061]],12);
}

function chair(b,x,z,r) {
  const c=[1,0,-1,0][r],s=[0,1,0,-1][r], p=(u,y,v)=>[x+c*u+s*v,y,z+c*v-s*u];
  for (const a of [-1,1]) {
    for (const d of [-1,1]) {
      const toe=p(.201*a,.005,.208*d), hip=p(.152*a,.383,.146*d);
      b.rod(dark,p(.201*a,0,.208*d),p(.2*a,.012,.207*d),.015);
      b.rod(oak,toe,hip,.014,.024,7);
      b.rod(dark,hip,p(.146*a,.431,.14*d),.025,.024,7);
    }
    b.rod(dark,p(.037*a,.411,.14),p(.037*a,.412,.237),.008);
    b.rod(dark,p(.037*a,.412,.237),p(.037*a,.742,.254),.008);
    b.rod('#bbb3a6',p(.069*a,.724,.247),p(.069*a,.724,.25),.005,0,6);
  }
  b.box(dark,x,.403,z,.319,.032,.317);
  // Thin bent-ply seat and back, rounded corners and a black oval fixing plate.
  for (const back of [0,1]) {
    const edge=(i,side,d) => {
      const u=[-.211,-.201,-.172,0,.172,.201,.211][i], t=[.04,.014,0,0,0,.014,.04][i];
      return back ? p(u,.717+side*(.096-t),.22-u*u*.87+d+side*.013)
        : p(u,.44+d+u*u*.14,side*(.207-t));
    };
    for (let i=0;i<6;i++) {
      for (const d of [0,.015]) b.quad(oak,edge(i,-1,d),edge(i+1,-1,d),edge(i+1,1,d),edge(i,1,d));
      for (const a of [-1,1]) b.quad(birch,edge(i,a,0),edge(i+1,a,0),edge(i+1,a,.015),edge(i,a,.015));
    }
    for (const i of [0,6]) b.quad(oak,edge(i,-1,0),edge(i,1,0),edge(i,1,.015),edge(i,-1,.015));
  }
  const plate = t => p(.084*Math.cos(t),.724+.028*Math.sin(t),.247);
  for (let i=0;i<6;i++) b.quad(dark,plate(tau*i/12),plate(tau*(i+1)/12),plate(-tau*(i+1)/12),plate(-tau*i/12));
}

// Draw in the rectified 2:1.3 panel plane. Red Tehran pictograms, white tracery,
// gold paragraph breaks. Tiny print is treated as broken lines of varying weight.
function panelArt(b,sign) {
  const red='#d0191c', white='#e6e2ea', gold='#ffa329';
  const X=u=>-2.54+u*.00155, Y=v=>2.57-v*.00155;
  const patch=(key,z,...pts)=>b.quad(key,...pts.map(([u,v])=>[X(u),Y(v),z]));
  const stroke=([x,y],[u,v],w=3,key=white) => {
    const d=w/Math.hypot(u-x,v-y)/2,a=(v-y)*d,c=(x-u)*d;
    patch(key,-3.39,[x-a,y-c],[u-a,v-c],[u+a,v+c],[x+a,y+c]);
  };
  for (const [x,y,w,n,skip,text,ww] of [[655,271,560,8,0],[1650,205,565,12,0],[659,819,560,9,0],
    [1727,703,638,7,143,'فرهنگسرای نیاوران',143],[1913,927,630,9,0]]) {
    if (text) sign(X(x-ww/2),Y(y),-3.386,ww*.00155,.041,text,'','transparent',gold);
    for (let i=0;i<n;i++) {
      const v=y+23*i, end=x-(i===n-1?w*.47:w);
      let u=x-(i===0?skip:0);
      if (x===1913 && (i===0||i===2)) {
        sign(X(x-211),Y(v),-3.386,.205,.041,i?'امامزاده صالح':'بازار تجریش','','transparent',gold);
      }
      for (let j=0;u>end;j++) {
        if (x===1913 && (i===0||i===2) && u<x-138 && u>x-283) u=x-283;
        const len=Math.min(u-end,17+(j*13+i*19)%37), k=(!i && j===3 && !skip && x!==1913)?gold:'#bcbac9';
        const d=(j*31+i*23)%11, y0=v+d*.45-2;
        stroke([u,y0-d*.44],[u-len*.69,y0+1],4+d*.25,k);
        stroke([u-len*.66,y0+1],[u-len,v+4-d],4,k);
        stroke([u-len*.38,y0+2],[u-len*.46,v-11+d*.48],4,k);
        stroke([u-len*.8,v-8+d*1.6],[u-len*.8-4,v-8+d*1.6],3,k);
        u-=len+5;
      }
      if (i===n-1) for (let j=0;j<10;j++) {
        const t=end-j*17;
        patch(gold,-3.39,[t-7,v],[t,v+8],[t+7,v],[t,v-8]);
      }
    }
  }
  for (const [x,y,r,n] of [[802,347,116,18],[1830,769,85,8],[1162,1021,76,6]]) {
    const p=(j,f=1)=>[x+r*f*Math.sin(j*tau/n),y+r*f*Math.cos(j*tau/n)];
    for (let i=0;i<n;i++) {
      patch(red,-3.395,[x,y],p(i),p(i+.5,n===18?1:.76),p(i+1));
      stroke(p(i,.92),p(i+1,.92)); stroke([x,y],p(i,.9));
      stroke(p(i,.87),p(i+(n===18?3:2),.87),2);
      stroke(p(i+.5,.67),p(i+2.5,.67),2);
      if (n===8) for (const s of [-1,1]) {
        stroke(p(i,.76),p(i+s*.4,.47),2); stroke(p(i+s*.4,.47),[x,y],2);
      }
    }
  }
  patch(red,-3.395,[1748,231],[1863,231],[1916,436],[1686,436]);
  for (let i=-12;i<=12;i++) for (const s of [-1,1]) {
    const u=i/13, net=t=>[1804+s*(u+t-.5)*104/(1-.49*t),236+99*t/(1-.49*t)];
    stroke(net(Math.max(0,-u)),net(Math.min(1,1-u)),2.3);
  }
  const profile=[[710,847,881],[742,817,865],[761,773,878],[801,780,907],[833,790,873],[887,792,863],
    [941,814,875],[966,784,855],[983,825,855],[1002,767,868],[1038,777,866],[1042,778,848],[1152,792,838],[1170,774,838]];
  for (let i=1;i<profile.length;i++) {
    const [y,a,u]=profile[i-1],[v,c,d]=profile[i];
    patch(red,-3.395,[a,y],[u,y],[d,v],[c,v]); stroke([a,y],[c,v]); stroke([u,y],[d,v]);
    if (i%2 || i===10) stroke([a,y],[u,y]);
  }
  for (let v=1058;v<1164;v+=19) stroke([788,v],[841,v+3]);
  stroke([832,753],[812,712],7,red); stroke([899,805],[917,785],10,red);
  stroke([816,819],[816,946]); stroke([844,768],[822,1158],2);
}
