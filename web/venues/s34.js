// Chaplin, looking past the plants down the long axis of the shop.
export const venue = {
  name: 'Cafe Chaplin', fa: 'کافه چاپلین',
  photos: ['https://balad.ir/p/2D82pjr452lBxO/gallery'], // poi_photo-3547928, entire room at night
  observed: 'Balad کافه چاپلین, Yekom off Qaem Maqam Farahani in Sanaei, Tehran, 38 m from the Chaplin pin. Ribbed cactus and umbrella plant at the near end; brown tiled walls with a narrow patterned band and staggered framed prints. Branching milk-glass lights, arched slat backs, amber bottle vases. Left aisle, plant stands, cup shelves and steps to glazing; white bar with a black top, open two-storey rack, jars and syrup display on the right.',
  estimated: 'Single view. Shell, scale, seat spacing and unseen sides of fittings inferred from door and furniture. Prints and marbling simplified; shallow planting recess stands in for the night view beyond the glass. Street side uncertain; near opening used for entry, with only the visible lintel suggested.',
  width: 4.12, depth: 9.84, entry: -1.12,
  eye: [.34, .73, -.041], aim: [.32, -6.35],
  solids: [[-1.99,-4.92,.07,4.92],[1.99,-4.92,.07,4.92],[0,-9.24,1.92,.6],
    [.67,-7.46,1.2,1.18],[-1.22,-8.29,.7,.35],[-1.8,-7.1,.12,.76],[-1.72,-5.52,.2,.77],
    [.46,-4.66,.82,1.05],[1,-2.31,.76,.93],[-.07,-2.31,.31,.23],[.55,-.52,1.05,.48]],
};

const { sin, cos, PI } = Math, both = [-1,1];
const walnut = 'wood:#754131', edge = 'wood:#48251e', iron = 'metal:#291e20', brass = 'metal:#af8058';
const white = '#fff1db', milk = 'glow:#fff1cc', black = '#20191c', silver = 'metal:#cfbeb0';
const darkGlass = 'glass:#795343', cream = '#efcf9d', greens = ['#1b5741','#39805e','#276b53','#559657'];

export function draw(b, sign) {
  const box = (...a) => b.box(...a), can = (k,x,y,z,r,h,n=9) => b.disc(k,x,z,y,r,r,h,n);
  const wire = (k,a,c,r=.009) => b.rod(k,a,c,r,r,5);
  box('stone:#635650',0,-.12,-4.92,4.12,.12,9.84);
  box('plaster:#ffdfb6',0,2.82,-4.92,4.12,.13,9.84);
  box('plaster:#858388',0,2.36,-.076,3.84,.46,.152);
  box(iron,0,2.34,-.07,3.84,.02,.14);
  for (let i=-3;i<=3;i++) b.floor('#a08a70',.525*i,-4.3,.005,8.6,.002);
  for (let i=1;i<=16;i++) b.floor('#99836e',0,-.525*i,3.84,.005,.0025);
  for (const s of both) {
    const x = s*1.92;
    box('stone:#8c6e5f',s*1.99,0,-4.92,.14,2.82,9.84);
    // Broad brown courses, thin double piping and alternating pale motifs in the border.
    const patch = (k,d,z,y,w,h) => {
      const a = x-s*d;
      b.quad(k,[a,y,z],[a,y,z+w],[a,y+h,z+w],[a,y+h,z]);
    };
    for (let i=0;i<11;i++) for (let j=0;j<7;j++)
      patch(['stone:#653e34','stone:#593732','stone:#6b463c','stone:#51332d'][(i*3+j*j+(i*j%7))%4],
        .003,-(i+1)*.79,j*.402,.785,.398);
    box(iron,x-s*.012,1.735,-4.32,.022,.102,8.64);
    for (const y of [1.737,1.823]) patch('#dab996',.026,-8.64,y,8.64,.008);
    for (let i=0;i<96;i++) {
      const z = -.09*(i+1);
      patch('#bfa086',.027,z,1.752,.009,.064);
      patch(i%2 ? '#957465' : '#ead1a8',.027,z+.026,1.758+i%2*.01,.031,.042);
    }
    box(edge,x-s*.022,.006,-4.32,.04,.08,8.64);
  }
  // Sepia photographic mounts: two rows of small prints in the long frame on the left.
  for (const [s,z,y,w,h,n] of [[-1,-3.36,1.96,.5,.68,1],[-1,-5.11,2.10,1.64,.76,4],
    [1,-2.32,2.08,.54,.67,1],[1,-3.64,1.63,.43,.57,1],[1,-5.08,2.09,.49,.59,1]]) {
    box(edge,s*1.879,y-h/2,z,.066,h,w);
    const card = (c,x,y0,z0,w0,h0,skew=0) => {
      const p = (a,v) => [s*x,y0+v*h0,z0+a*w0+skew*v];
      b.quad(c,p(-.5,0),p(.5,0),p(.5,1),p(-.5,1));
    };
    card('#e8cba6',1.842,y-h/2+.033,z,w-.066,h-.066);
    for (let i=0;i<n;i++) for (const j of n>1 ? [-1,1] : [0]) {
      const W=(w-.11)/n, H=(h-.11)/(n>1?2:1), Z=z+(i+.5-n/2)*W, Y=y+(j-1)*H/2;
      card('#b79373',1.838,Y,Z,W-.014,H-.014);
      if (n===1) {
        const d=sin(z)<0?-1:1;
        // Suggest the figure studies in the single frames with blocks of light and dark.
        card('#755848',1.836,Y,Z+.233*W,.37*W,H*.81,.05*d);
        card('#3a2924',1.83,Y+H*.08,Z,.42*W,H*.57,-.082*d);
        card('#edcf9f',1.828,Y+H*.36,Z,.14*W,H*.23,-.063*d);
        card('#533c2f',1.824,Y+H*.617,Z-.057*d,.251*W,H*.187,-.019*d);
      } else for (let k=0;k<6;k++) {
        const u=Z+W*(k-2.5)*.15, v=H*(.49+.32*sin(k*9.8+i*12+z+j));
        card(k%2?'#695347':'#412f29',1.834,Y+.02,u,W*.144,v);
        card('#debd96',1.83,Y+v*.78,u,W*.08,H*.05);
      }
    }
    card(darkGlass,1.821,y-h/2+.031,z,w-.062,h-.062);
  }
  box(iron,1.745,2.445,-4.85,.34,.335,1.24);
  for (let i=0;i<4;i++) box('#55423b',1.59,2.46+i*.019,-4.85,.09,.009,1.16);
  for (const z of [-3.75,-5.92]) {
    box(iron,1.83,1.986,z,.17,.052,.203);
    box(milk,1.81,1.96,z,.145,.032,.17);
  }

  // Offset, articulated twelve-globe stem suspended on fine ties.
  let prev;
  for (let i=0;i<12;i++) {
    const s=i%2?1:-1, z=-1.48-i*.247, x=-.066+.062*s+.036*sin(i*1.6), p=[x,2.526,z];
    if (prev) wire(brass,prev,p);
    if ([1,5,10].includes(i)) wire(iron,p,[x,2.82,z],i===5?.009:.0035);
    if (i===5) can(brass,x,2.765,z,.075,.055);
    can(brass,x,2.503,z,.028,.046,6);
    wire(brass,p,[x+.132*s,2.526,z]);
    b.rod(brass,[x+.079*s,2.526,z],[x+.108*s,2.526,z],.017,.043,8);
    b.ball(milk,x+.175*s,2.526,z,.081,.081,.081,10);
    prev=p;
  }
  const arc = i => [-1.12+.223*cos(.82+i*.227),2.402+.223*sin(.82+i*.227),-6.13];
  for (let i=0;i<20;i++) wire(iron,arc(i),arc(i+1));
  wire(iron,[-1.12,2.625,-6.13],[-1.12,2.82,-6.13]);
  for (const i of [-1,0,1]) {
    wire(brass,arc(17),[-1.12+.152*i,2.225,-6.13]);
    b.ball(milk,-1.12+.152*i,2.255-.041*i*i,-6.13,.084,.084,.084,9);
  }

  // The chair rails have shallow bowed crowns; five broad slats lean away from the table.
  function chair(x,z,dx,dz) {
    const p=(u,y,v=.168+(y-.45)*.15) => [x+v*dx-u*dz,y,z+v*dz+u*dx];
    box(walnut,x,.403,z,.426,.062,.426);
    for (const i of both) for (const j of both)
      b.rod(edge,p(.187*i,0,.199*j),p(.176*i,.42,.176*j),.024,.036,4);
    for (const h of [.19,.565]) wire(edge,p(-.18,h,.183),p(.18,h,.183),.022);
    for (let i=-2;i<=2;i++) {
      const a=.084*i-.039, d=a+.078, crown=u=>.982-u*u;
      const low=Math.abs(i)===2?.44:.566;
      for (const r of [0,.032]) {
        const face=(u,h)=>p(u,h,.168+(h-.45)*.15+r);
        b.quad(walnut,face(a,low),face(d,low),face(d,crown(d)-.05),face(a,crown(a)-.05));
        b.quad(walnut,face(a-.003,crown(a)-.05),face(d+.003,crown(d)-.05),face(d+.003,crown(d)),face(a-.003,crown(a)));
      }
      const l=p(a,crown(a)), r=p(d,crown(d)), move=([X,Y,Z])=>[X+.032*dx,Y,Z+.032*dz];
      b.quad('wood:#9e6545',l,r,move(r),move(l));
      for (const u of [a,d]) b.quad(edge,p(u,low),p(u,crown(u)),move(p(u,crown(u))),move(p(u,low)));
    }
  }
  for (const [x,z,w,d] of [[.46,-5.26,.84,.9],[.46,-4.14,.84,.94],[1,-2.31,1.52,.85]]) {
    for (const s of both) for (const t of both) box(edge,x+s*(w/2-.078),0,z+t*(d/2-.078),.08,.715,.08);
    box(edge,x,.635,z,w-.1,.08,d-.1);
    box(walnut,x,.708,z,w,.049,d);
    for (let u=.12;u<w;u+=.12) b.floor('#351e1c',x-w/2+u,z,.004,d,.759);
    b.floor(darkGlass,x,z,w,d,.762);
    if (w>1) continue;
    for (const s of both) chair(x+s*.567,z,s,0);
    b.lathe('#763823',x,z,.764,[[.036,0],[.04,.01],[.04,.103],[.018,.13],[.017,.16]],9);
    for (const i of [-1,0,1]) {
      wire(greens[0],[x,.9,z],[x+i*.043,1.011,z],.004);
      b.quad(i?'#81983b':'#a7ba56',[x+i*.043,1.011,z],[x+i*.075,1.052,z-.034],
        [x+i*.122,1.082,z-.005],[x+i*.07,1.067,z+.03]);
    }
    box(black,x+.127,.764,z+.045,.133,.066,.1);
    box(white,x+.127,.824,z+.045,.067,.017,.024);
  }
  for (const s of both) chair(.46+s*.567,-4.7,s,0);
  chair(-.077,-2.31,-1,0);
  chair(1.02,-1.7,0,1);
  for (const x of [.63,1.36]) chair(x,-2.93,0,-1);

  // White bar, espresso machine, hopper, till, and stepped rack of labelled syrups.
  box('#f3d9bf',.71,0,-6.65,2.36,1.017,.64);
  box('stone:#241b1e',.70,1.017,-6.65,2.42,.067,.74);
  box(iron,.71,.01,-6.32,2.36,.063,.029);
  box(edge,.69,0,-8.142,2.36,1.052,.73);
  box(white,1.51,1.054,-8.11,.69,.974,.72);
  box(silver,.66,1.054,-8.12,.786,.515,.476);
  box(black,.66,1.16,-7.88,.75,.218,.048);
  for (const dx of [-.17,.17]) {
    box(iron,.66+dx,1.442,-7.865,.18,.059,.044);
    box(cream,.66+dx,1.455,-7.84,.15,.027,.014);
    can(silver,.66+dx,1.311,-7.809,.054,.084);
    wire(black,[.66+dx,1.33,-7.80],[.74+dx,1.342,-7.63],.016);
    can(white,.7+dx,1.569,-8.03,.044,.069);
  }
  box(iron,-.07,1.052,-8.01,.22,.35,.3);
  b.lathe('#957555',-.07,-8.01,1.4,[[.043,0],[.107,.046],[.107,.277],[.09,.293]],9);
  can(black,-.07,1.69,-8.01,.112,.028);
  box(iron,-.15,1.084,-6.6,.2,.034,.139);
  box(iron,-.15,1.105,-6.6,.045,.112,.066);
  box(black,-.15,1.16,-6.6,.411,.27,.078);
  for (let i=0;i<7;i++) {
    const x=.162+i*.106, h=.205-.063*Math.max(0,i-3), z=-6.654;
    box(iron,x,1.084,z,.106,h,.14);
    b.lathe(['#85382b','#ddae74','#d27533','#995021'][i%4],x,z,1.084+h,
      [[.044,0],[.045,.222],[.02,.261],[.02,.335]],8);
    can('#f6d8ad',x,1.126+h,z,.047,.165,8);
    can(cream,x,1.39+h,z,.023,.052,8);
    for (let j=0;j<3;j++) box('#956d4a',x,1.163+h+.033*j,z+.047,.054-.007*j,.007,.004);
  }
  wire(iron,[.089,1.382,-6.562],[.496,1.382,-6.562],.005);
  wire(iron,[.496,1.382,-6.562],[.854,1.139,-6.562],.005);
  for (const x of [-.451,1.86]) box(iron,x,1.084,-6.364,.036,1.736,.036);
  for (const y of [1.912,2.405,2.768]) box(iron,.7,y,-6.526,2.335,.037,.353);
  box(iron,.7,1.998,-6.35,2.33,.025,.023);
  for (let i=0;i<11;i++) {
    const x=-.325+i*.204;
    if (i%2) {
      box(i===3?'#d6b58c':iron,x,2.442,-6.53,.168,.27,.131);
      for (let j=0;j<4;j++) box(cream,x-.02,2.489+j*.032,-6.46,.096-j*.008,.009,.006);
      box(brass,x+.053,2.456,-6.46,.016,.218,.006);
    } else {
      can('#d2ad79',x,2.442,-6.53,.098,.304,10);
      can(iron,x,2.483,-6.53,.101,.207,10);
      box(brass,x,2.482,-6.431,.034,.212,.009);
    }
  }
  for (let i=0;i<15;i++) {
    const x=-.334+.127*i, h=i%2?.157:.233;
    can('glass:#f4cd9d',x,1.949,-6.49,.051,h,8);
    can(i%3?'#78513d':'#43342b',x,1.95,-6.49,.048,h*.43,8);
    can('#c47938',x,1.949+h,-6.49,.055,.021,8);
    box('#edc995',x-.03,1.961,-6.449,.005,h-.011,.005);
  }
  for (const x of [-.265,.393,1.05]) can(milk,x,1.893,-6.532,.043,.022);
  b.ball('#211720',1.663,1.717,-6.76,.203,.193,.103,12);
  for (let i=0;i<22;i++) {
    const a=2*PI*i/22;
    box(['#db9d3c','#e7c7b1','#b25155','#6d8397'][i%4],1.66+.16*cos(a),1.705+.15*sin(a),-6.697,.021,.022,.015);
  }
  sign(1.66,1.728,-6.65,.298,.117,'','Happy Birthday','transparent','#eac582',0);

  // Left wall's display of cups, saucers, colourful stove-top pots and packets.
  for (const z of [-6.364,-7.84]) box(edge,-1.794,0,z,.234,2.382,.036);
  for (let j=0;j<7;j++) {
    const y=.365+j*.324;
    box(walnut,-1.79,y,-7.1,.244,.034,1.495);
    for (let i=0;i<6;i++) {
      const z=-6.51-.231*i, c=[white,'#c06444',white,'#d4ac63','#528c91'][((j+2)*i+j)%5];
      if (j%3===0) {
        box(i%2?iron:edge,-1.763,y+.034,z,.105,.191,.134);
        box(c,-1.707,y+.117,z,.008,.077,.084);
      }
      else {
        can(cream,-1.778,y+.034,z,.084,.012,8);
        b.lathe(c,-1.778,z,y+.046,[[.041,0],[.059,.089],[.05,.089],[.04,.034]],7);
        box(c,-1.759,y+.071,z+.057,.021,.043,.048);
      }
    }
  }

  // Each umbrella leaf is folded down its midrib. Smaller versions sit in the plant étagère.
  function plant(x,z,y,h,r,count) {
    b.lathe(white,x,z,y,[[.69*r,0],[r,1.27*r],[r,1.37*r],[.87*r,1.37*r],[.85*r,1.26*r]],10);
    can('#402d24',x,y+1.238*r,z,.875*r,.023,10);
    const stem=[x,y+h*.54,z];
    wire('#635130',[x,y+r,z],stem,r*.096);
    for (let i=0;i<count;i++) {
      const a=2.4*i, m=(i/count)**.6, u=x+.414*h*m*cos(a), v=z+.198*h*m*sin(a), H=y+h*(1-.37*m+.079*sin(i*14));
      wire('#576434',stem,[u,H,v],r*.026);
      for (let j=0;j<7;j++) {
        const t=a+j*.9, d=h*(.136+.035*cos(i+j));
        const p=(l,w,q) => [u+d*(l*cos(t)-w*sin(t)),H+d*q,v+d*(l*sin(t)+w*cos(t))];
        const drop=.26+.14*cos(i+3*j), tip=p(1,0,-drop);
        for (const s of both) {
          const c=greens[(i+j+s+1)%4], a=p(.34,0,.092), r=p(.407,.172*s,.042);
          const l=p(.761,0,-.36*drop), e=p(.811,.148*s,-.6*drop);
          b.quad(c,p(0,0,0),r,a,p(.22,0,.08));
          b.quad(c,a,r,e,l);
          b.quad(c,l,e,p(.969,.068*s,-.938*drop),tip);
          if (j%2&&count>8) b.quad('#a8b763',p(.117,0,.056),p(.41,.069*s,.096),p(.64,0,-.18*drop+.006),p(.34,0,.107));
        }
      }
    }
  }
  plant(.412,-.542,0,1.334,.189,19);
  plant(1.473,-.42,0,.827,.165,8);
  can(white,-.356,0,-.47,.147,.297);
  for (const [h,tilt] of [[1.816,.264],[1.568,.049]]) {
    const p=(i,t,r) => [-.36+tilt*t+cos(i*PI/6)*r,.288+(h-.288)*t,-.47+sin(i*PI/6)*r];
    for (let i=0;i<12;i++) {
      const r=i%2?.038:.068, q=.106-r, k=i%2?'#397f75':'#16594e';
      for (const [a,c,l,m] of [[0,.89,.76,1],[.89,.973,1,.77],[.973,1,.77,.13]])
        b.quad(k,p(i,a,l*r),p(i+1,a,l*q),p(i+1,c,m*q),p(i,c,m*r));
      if (i%2===0) for (let j=2;j<42;j++) {
        const v=j/47,d=.068*(.76+.24*v/.89);
        b.quad('#b2ab76',p(i,v,d),p(i+.12,v+.002,d-.007),p(i,v+.003,d+.005),p(i-.12,v+.002,d-.007));
      }
    }
  }
  for (const z of [-5.13,-5.87]) {
    for (const s of both) {
      const p=t=>[-1.546,.342+.294*t,z+s*(.123+.048*sin(t*4.74))];
      for (let j=-5;j<5;j++) wire(white,p(j/5),p((j+1)/5),.008);
      wire(white,[-1.867,.02,z+s*.13],[-1.867,.64,z+s*.13]);
      for (const y of [.084,.567]) {
        const curl=t=>[-1.546,y+.052*cos(t),z+s*(.172+.052*sin(t))];
        for (let i=0;i<11;i++) wire(white,curl(i*.48),curl((i+1)*.48),.007);
      }
    }
    for (const y of [.205,.64]) {
      can(white,-1.707,y,z,.191,.023);
      plant(-1.707,z,y+.023,y>.5?.483:.344,.099,4);
    }
  }
  // Two dark treads; pale taped frame with planting seen through glazing at night.
  box('#201c20',0,0,-9.77,4.12,2.82,.14);
  for (let i=0;i<2;i++) {
    box(edge,-1.214,i*.16,-8.295-.169*i,1.375,.16,.71-.338*i);
    box('stone:#766555',-1.214,.146+i*.16,-7.965-.338*i,1.38,.018,.062);
  }
  box('stone:#886f60',0,0,-9.158,3.84,.47,1.02);
  box('glass:#68524d',0,.316,-8.66,3.78,2.314,.019);
  box('#dadbe0',0,2.592,-8.628,3.84,.228,.072);
  for (const x of [-1.845,-.873,1.655]) box(silver,x,.313,-8.609,.052,2.304,.063);
  sign(0,2.636,-8.584,3.52,.075,'','VINEX     VINEX     VINEX     VINEX     VINEX','transparent','#405174',0);
  for (let i=0;i<7;i++) b.ball('glow:#f6c784',-.72+i*.196,1.952+.126*sin(i*5),-9.49,.065,.065,.041,6);
  b.quad('#dbb734',[-1.32,.473,-9.14],[-.961,.473,-9.14],[-.724,2.36,-9.14],[-1.205,2.188,-9.14]);
  for (const [x,h] of [[-1.36,.903],[-.58,1.061],[.72,1.582]]) {
    wire('#71664a',[x,.47,-9.17],[x,h+.47,-9.17],.016);
    for (let i=0;i<52;i++) {
      const a=i*2.4, d=.466*(1-i/59), y=.58+i*h/56;
      const p=(r,w,t)=>[x+r*d*cos(a)+w*sin(a),y+t,-9.17+r*d*sin(a)-w*cos(a)];
      b.quad(greens[i%4],p(0,0,0),p(.64,.051,.046),p(1,0,.018),p(.65,-.052,-.012));
    }
  }
}
