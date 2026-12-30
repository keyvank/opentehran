export const section = {
  title: 'Tajrish passage · blossom walk and painted carts', fa: 'گذر شکوفه‌ها و چرخ‌دستی‌های نقاشی‌شده در پاساژ قائم تجریش',
  photos: [
    // Balad, Ghaem Mall, Hooman — poi_photo-3304544
    'https://cdn.balad.ir/crowd-images/all/original/5fe01494e22443caad714a5e3249d2ec-image_pickerc0926bd6-e408-4230-9716-844cbdc0fc94.jpg'
  ],
  observed: 'A raised cobalt-lined runnel between a round metal-lined planter and a pool, rough square tree beds, coloured festoons, green carts with red floral panels and perforated wheels, a studded shutter under reed blinds and a turquoise doorway beyond.',
  estimated: 'A single view of the decorated indoor passage, not a verified street connection. Length, side bays, planter heights and pool outline are estimated; flower sprays, painted motifs and the distant porch are simplified. No shop lettering is legible.',
  camera: [-1.12, 1.63, 5.5], target: [-.04, 1.49, .05]
};

export function draw(b) {
  const {sin, cos, PI} = Math, tau = 2*PI;
  let seed = 181;
  const rand = () => (seed = seed*16807 % 2147483647) / 2147483647;
  const lime='plaster:#e1d3bc', clay='concrete:#b89266', adobe='concrete:#c6a579', blue='stone:#17458b';
  const green='wood:#11513c', teal='wood:#2089a5', wood='wood:#a08060', iron='metal:#403933', trim='metal:#a7aaa3';
  const shade=(x,z,w,d) => {
    b.floor('stone:#a49a8d',x,z,w+.14,d+.14,.002);
    b.floor('stone:#75695e',x,z,w+.04,d+.04,.004);
  };
  // Pale entry paving gives way to wider grey slabs along the windows.
  b.box('stone:#a39d92',0,-.13,-.6,6.6,.124,14.4);
  for(let j=0;j<32;j++) for(let i=0;i<11;i++) {
    const h=j<16?.6:.3, z=j<16?-7.5+j*h:1.95+(j-16)*h;
    b.floor((j<16?['stone:#c1bdb5','stone:#c9c4bb']:['stone:#dfd7c9','stone:#e4ddcf'])[rand()<.4?0:1],(i-5)*.6,z,.597,h-.003,0);
  }
  b.box('plaster:#ede2ce',0,3.54,-.6,6.66,.14,14.4);
  b.box('plaster:#685c4b',0,0,-7.85,6.6,3.55,.1);
  for(const s of [-1,1]) {
    b.box(lime,s*3.29,0,-.6,.12,3.54,14.4);
    b.box('plaster:#f6eee0',s*3.05,2.58,-.6,.42,.96,14.4);
    for(let i=0;i<6;i++) {
      const z=5.4-2.4*i;
      b.disc(trim,s*2.35,z,3.515,.113,.113,.025,10);
      b.disc('glow:#fff7de',s*2.35,z,3.509,.081,.081,.009,10);
      if(s===1 && i===2) continue;
      const frame=i===2||i===4?teal:trim;
      b.box('metal:#34454c',s*3.21,0,z,.025,2.58,2.39);
      for(const d of [-1.18,0,1.18]) b.box(frame,s*3,.01,z+d,.075,2.57,.04);
      for(const y of [.04,.59,2.5]) b.box(frame,s*3,y,z,.075,.05,2.37);
      b.box('wood:#667276',s*3.1,.09,z,.16,.49,2.35);
      for(const y of [.82,1.45]) {
        b.box(trim,s*3.11,y,z,.17,.025,2.35);
        for(let k=0;k<6;k++) {
          const v=z-1+k*.4, h=.32+rand()*.16;
          b.box(wood,s*3.14,y+.026,v,.045,h,.31);
          b.box(k%2?'stone:#ded8c4':'stone:#9baeb0',s*3.113,y+.06,v,.012,h-.07,.25);
        }
      }
      b.quad('glass:#a5c7ce',[s*3,.07,z-1.18],[s*3,.07,z+1.18],[s*3,2.5,z+1.18],[s*3,2.5,z-1.18]);
    }
  }
  // Folded planks at the right stair mouth, nail heads and woven drops.
  for(let i=0;i<8;i++) {
    const x=2.95-.112*Math.min(i,7-i), z=-.52+.148*i;
    b.box(i%2?wood:'wood:#b29876',x,.04,z,.085,2.27,.145);
    for(const y of [.27,1.14,1.93]) b.rod(iron,[x-.043,y,z],[x-.063,y,z],.024,.002,7);
  }
  for(let i=0;i<4;i++) b.box(teal,2.86,0,1.45+i*.17,.1,2.24,.166);
  for(let i=0;i<4;i++) b.box(iron,3.06,-.015,.71+.09*i,.35,.022,.038);
  for(let i=0;i<3;i++) {
    b.box('fabric:#c9ab7c',2.73,1.93,-.22+i*.81,.05,.67,.79);
    for(let j=0;j<16;j++) b.box(wood,2.698,1.93+.04*j,-.22+i*.81,.018,.009,.78);
  }
  // Low porch at the end of the sightline.
  b.box(adobe,0,0,-7.07,3.94,.39,1.44);
  for(let i=0;i<3;i++) b.box(adobe,1.51,0,-5.85-i*.2,.82,.13*(i+1),.2);
  b.floor('fabric:#792b34',-.3,-7,2.74,1.21,.395);
  b.box(wood,0,.39,-7.69,3.94,2.42,.16);
  for(const s of [-1,1]) {
    b.box(teal,.32*s,.41,-7.57,.62,2.18,.09);
    for(const x of [.32,.97,1.38]) for(let j=0;j<3;j++)
      b.box('glass:#c1e3e1',x*s,1.12+j*.43,-7.49,.36,.38,.04);
  }
  for(let i=0;i<5;i++) b.box(wood,-1.85+i*.71,.39,-6.42,.085,.51,.085);
  b.box(wood,-.43,.78,-6.42,2.9,.07,.07);

  // Earthen drum and inset metal bowl, open narrow blue channel and far pool.
  b.disc('stone:#998b79',0,4,.002,.68,.68,.003,24);
  b.lathe(clay,0,4,0,[[.6,0],[.6,.57],[.58,.63],[.46,.63]],28);
  b.lathe(trim,0,4,0,[[.465,.63],[.451,.645],[.435,.632],[.39,.51]],28);
  b.disc('metal:#c3b9ab',0,4,.49,.39,.39,.026,28);
  shade(0,.08,.37,6.7);
  b.box(blue,0,0,.08,.26,.38,6.76);
  for(const s of [-1,1]) {
    b.box(lime,.156*s,0,.08,.095,.46,6.76);
    b.box(blue,.103*s,.375,.08,.014,.078,6.76);
  }
  b.box(lime,0,0,-3.39,.56,.63,.24);
  b.rod('stone:#11244a',[0,.407,-3.27],[0,.407,-3.264],.1,.001,14);
  b.disc(blue,0,-4.43,0,1.27,1.08,.09,8);
  b.lathe(lime,0,-4.43,0,[[1.17,.09],[1.17,.44],[1.055,.44]],8,.86);
  b.disc('stone:#22639c',0,-4.43,.1,1.057,.91,.29,8);
  b.lathe(blue,0,-4.43,0,[[1.054,.39],[1.054,.444],[1.102,.444]],8,.86);

  // The little carts are turned across the paving. Each face has a painted inset.
  for(const [x,z,a] of [[-1.17,1.15,.59],[-.98,-1.87,.37]]) {
    shade(x,z,.81,.76);
    for(let side=0;side<4;side++) {
      const t=a+side*PI/2, p=(u,y,d)=>[x+u*cos(t)+d*sin(t),y,z-u*sin(t)+d*cos(t)];
      const panel=(m,w,y,h,d)=>b.quad(m,p(-w,y,d),p(w,y,d),p(w,y+h,d),p(-w,y+h,d));
      panel(green,.33,.15,.65,.33);
      panel('wood:#9c3233',.221,.218,.526,.332);
      panel('wood:#9c3233',.263,.29,.382,.333);
      for(let j=0;j<9;j++) {
        const u=(j%3-1)*.142+.022*sin(j*4), y=.336+Math.floor(j/3)*.146;
        const dot=(m,c,h,r,d)=>b.quad(m,p(c-r,h,d),p(c,h+r,d),p(c+r,h,d),p(c,h-r,d));
        for(let k=0;k<5;k++) dot(j%2?'#ffcd68':'#ffecd2',u+.031*cos(tau*k/5),y+.031*sin(tau*k/5),.019,.337);
        dot('#783125',u,y,.015,.338);
      }
      panel(green,.48,.8,.075,.48);
      b.quad(green,p(-.48,.875,.48),p(.48,.875,.48),p(.45,.875,.45),p(-.45,.875,.45));
      b.rod('metal:#75322d',p(.21,.56,.33),p(.21,.805,.47),.012,.012,5);
      if(side%2) for(const u of [-.19,.19]) {
        b.rod(iron,p(u,.149,.326),p(u,.149,.393),.15,.15,16);
        b.rod('metal:#963f36',p(u,.149,.394),p(u,.149,.409),.142,.001,16);
        b.rod('metal:#7c2d25',p(u,.149,.402),p(u,.149,.444),.075,.006,12);
        for(let k=0;k<12;k++) {
          const v=u+.111*cos(k*PI/6), y=.149+.111*sin(k*PI/6);
          b.rod('#301b17',p(v,y,.398),p(v,y,.401),.015,.001,5);
        }
      }
      if(!side) for(let j=0;j<6;j++) {
        const u=-.469+j*.157;
        b.quad(z<0?'wood:#9c3233':wood,p(u,.825,-.48),p(u+.155,.825,-.48),p(u+.155,.825,.48),p(u,.825,.48));
      }
    }
  }

  // Fork the flowering stems, scattering small overlapping petal fans along the tips.
  const trees = [
    [-.72,2.52,.88,'#723d80','#cb89ca'],[1.04,1.07,.6,'#ad5088','#f59fc6'],
    [-1.51,-.55,.91,'#862541','#e25273'],[1.34,-2.62,.76,'#ebb5aa','#fff2d6'],
    [-1.6,-3.29,.71,'#a44367','#df88a4'],[.19,4.05,.73,'#da7791','#fff1d2']
  ];
  trees.forEach(([x,z,r,dark,pale],i)=>{
    const bowl=i===5, bark=i===1?'wood:#392827':'wood:#664734';
    if(!bowl) {
      shade(x,z,.83,.83);
      b.box(clay,x,0,z,.791,.418,.791);
      for(let j=0;j<6;j++) b.box(j%2?adobe:clay,x,.006+j*.071,z,.81+.02*rand(),.066,.81+.02*rand());
      for(const s of [-1,1]) {
        b.box(adobe,x+.36*s,.427,z,.1,.047,.82);
        b.box(adobe,x,.427,z+.36*s,.62,.047,.1);
      }
      b.disc('stone:#927245',x,z,.428,.14,.085,.002,10);
    }
    const h=bowl?.52:.427, joint=[x+.06,h+.4,z-.04], fork=[x-.045,i===1||bowl?1.09:1.56,z+.035];
    b.rod(bark,[x,h,z],joint,.057,.044,8);
    b.rod(bark,joint,fork,.046,.032,7);
    for(let j=0;j<12;j++) {
      const a=j*2.4+rand()*.48, l=r*(.47+rand()*.53), y=1.47+.088*j+rand()*.27;
      const joint2=[x+l*.58*cos(a),y,z+l*.58*sin(a)];
      b.rod(bark,j<3?joint:fork,joint2,.023,.013,5);
      for(const s of [-1,1]) {
        const tip=[x+l*cos(a+s*.36),y+.26+rand()*.49,z+l*sin(a+s*.36)];
        b.rod(bark,joint2,tip,.013,.003,4);
        for(let k=0;k<7;k++) {
          const [u,v,w]=tip.map((e,n)=>e+(joint2[n]-e)*k/9+(rand()-.5)*.095);
          const radius=.035+.041*rand(), twist=rand()*tau;
          const petal=(t,f)=>[u+radius*f*cos(t+twist),v+radius*f*sin(t+twist),w+f*.032*sin(2*t+twist)];
          for(let q=0;q<3;q++) {
            const t=q*tau/3;
            b.quad(rand()<.52?dark:pale,[u,v,w],petal(t-.84,.66),petal(t,1.1),petal(t+.84,.7));
          }
        }
      }
    }
  });
  const lights=['#fd788a','#86f4ec','#ffb749','#f281f3','#ffef66','#90ef89'];
  for(const z of [2.83,.24,-2.28,-4.6]) {
    const cable=i=>[(i-5)*.58,2.32+.027*(i-5)**2,z+(i-5)*.16];
    for(let i=1;i<=10;i++) {
      b.rod(iron,cable(i-1),cable(i),.006,.006,3);
      const [x,y,v]=cable(i);
      b.rod(iron,[x,y,v],[x,y-.044,v],.016,.025,5);
      b.lathe('glow:'+lights[Math.floor(rand()*6)],x,v,y-.114,[[.002,0],[.035,.023],[.036,.051],[.018,.079]],6);
    }
  }
}
