// Balad poi_photo-3649952 (square night view), -3649950/51 (pool axis),
// -3649964/63 (bike and left side of court), -3649954/58 (paving and tables).
const tables = [[-3.68,-4.65,2], [-2.46,-8.92,4], [2.95,-9,4], [1.48,-7.12,0], [1.97,-3.22,2]];
export const venue = {
  name: 'Cafe Dalon', fa: 'کافه دالون',
  photos: ['https://balad.ir/p/6aqm9dCsW117Rf/gallery'],
  observed: 'Balad: کافه دالون, Gol-e Yas dead end off Mohammadi, Nejatollahi, Tehran; the pin is 16 m from the roster and Cafe.dalon also matches OSM node 6312985385. Open tiled court with blue pool, handled jar fountain, potted edging, cross-back chairs and red parasol. Two brick galleries with pierced parapets, turquoise glazing, tied curtains and chandeliers.',
  estimated: 'Arrival is in the yard. Street entrance not pictured; short returns only. Depth, right boundary, spacing, curtained rooms and cropped right bay inferred. Night arrangement with the bicycle from the daytime views. Raised veranda and three steps are scenery.',
  width: 10, depth: 13.4, entry: -2.2, eye: [1.12,-.98,.016], aim: [-1.34,-9.6],
  solids: [[0,-11.98,5,1.42],[0,-10.26,.79,.3],[-4.9,-5.28,.1,5.28],[4.9,-5.28,.1,5.28],
    [-3.9,-.1,.9,.1],[3.1,-.1,1.7,.1],[-.18,-4.05,1.26,2.1],[1.65,-5.37,.47,.52],
    [-.61,-6.83,.94,.18],[-4.25,-9.54,.55,1.0],[3.43,-7.19,.25,.25],
    ...tables.map(([x,z,n])=>[x,z,n===2?.46:.81,n===0?.45:.81])],
};

export function draw(b) {
  const box=b.box.bind(b), quad=b.quad.bind(b), rod=(k,a,c,r,s=r,n=4)=>b.rod(k,a,c,r,s,n);
  const {sin,cos,PI}=Math, tau=2*PI, sides=[-1,1];
  const brick='brick:#b17b58', stone='stone:#e6d9c6', chalk='plaster:#f4ead8', teal='wood:#70b9bb';
  const black='metal:#212325', brass='metal:#bc9052', bulb='glow:#fff3ce', wood='wood:#935d39';
  const blue='tile:#3783b9', leaf=['#38562b','#547438','#769044','#a3b458'];
  const radial=(x,y,z,t,r)=>[x+r*cos(t),y,z+r*sin(t)];
  box('stone:#e5ded2',0,-.14,-6.7,10,.14,13.4);
  // Four-lobed two-colour paving, with the cream ground showing in the cusps.
  const clover=[];
  for(let a=0;a<tau;a+=PI/2) for(const [u,v] of [[.078,-.078],[.191,-.098],[.244,0],[.191,.098]])
    clover.push([u*cos(a)-v*sin(a),u*sin(a)+v*cos(a)]);
  for(let i=-9;i<=9;i++) for(let j=0;j<21;j++) {
    const x=i*.5,z=-.26-j*.5;
    if((Math.abs(x+.18)<1.03 && Math.abs(z+4.05)<1.86) || (Math.abs(x)<.54 && z<-10)) continue;
    const k=(i+j)%2?'stone:#777781':'stone:#c4a785', p=clover.map(([u,v])=>[x+u,.004,z+v]);
    for(let n=0;n<16;n+=4) quad(k,p[n],p[n+1],p[n+2],p[n+3]);
    quad(k,p[0],p[3],p[4],p[7]); quad(k,p[8],p[11],p[12],p[15]); quad(k,p[0],p[7],p[8],p[15]);
  }
  // Double loggia: full-depth openings in the two staggered rows of brickwork.
  box(brick,0,0,-13.29,10,6.65,.22);
  box(brick,0,0,-11.9,9.62,.51,2.68);
  box(stone,0,.46,-11.86,9.63,.06,2.65);
  for(let i=0;i<3;i++) {
    box('stone:#b89e87',0,.173*i,-10.09-.286*i,1.56,.147,.31);
    box(stone,0,.147+.173*i,-10.065-.286*i,1.57,.026,.354);
  }
  function screen(x,y,w,n) {
    const step=(w-.21)/n;
    box(brick,x,y,-10.7,w,.13,.21);
    for(let j=0;j<2;j++) for(let i=0;i<n;i++) for(let h=0;h<3;h++) {
      const u=x+(i-(n-1)/2+(j-.5)*.49)*step, v=y+.13+(3*j+h)*.072;
      const r=step*(h===1?.17:.355), k=['#a16b4b','#b67f57','#bd8a68','#956446'][(i*7+h*3+j)%4];
      const a=u-r,c=u+r,t=v+.072,f=-10.59,g=-10.78;
      quad(k,[a,v,f],[c,v,f],[c,t,f],[a,t,f]);
      for(const d of [a,c]) quad('#774a32',[d,v,f],[d,v,g],[d,t,g],[d,t,f]);
      const e=y>2?v:t;
      quad('#896046',[a,e,g],[c,e,g],[c,e,f],[a,e,f]);
    }
    for(const s of sides) box(brick,x+s*(w/2-.06),y+.13,-10.7,.12,.432,.21);
    box(brick,x,y+.562,-10.7,w,.09,.21);
    box(stone,x,y+.652,-10.695,w+.048,.065,.30);
  }
  screen(0,3.58,9.54,30);
  for(const s of sides) {
    screen(s*2.78,.52,4,12);
    box('#243235',s*2.7,.055,-10.55,2.25,.375,.026);
    for(let j=0;j<4;j++) box('#58837e',s*2.7,.05+j*.12,-10.53,2.25,.035,.038);
    for(let j=-8;j<=8;j++) {
      const x=s*2.7+j*.13;
      quad('#58837e',[x-.021,.06,-10.517],[x+.021,.06,-10.517],[x+.021,.44,-10.517],[x-.021,.44,-10.517]);
    }
    box(brick,s*4.9,0,-11.91,.2,6.65,2.68);
    box(chalk,s*4.76,.5,-10.73,.19,6.14,.28);
    box(teal,s*4.43,.52,-13.075,.18,6,.18);
    box(stone,s*4.91,0,-10.567,.18,4,.023);
  }
  for(const y of [.52,3.58]) {
    box(chalk,0,y+2.86,-11.9,10,.2,3);
    box(stone,0,y+2.78,-13.055,9.6,.085,.24);
    box(stone,-1.13,y,-10.847,.105,2.86,.11);
    for(const x of [-2.81,0,2.81]) {
      const n=x?4:2, w=x?2.54:1.55;
      box('wood:#407f83',x,y,-13.11,w+.15,2.61,.14);
      box('glow:#ffdfaa',x,y+.05,-13.029,w,2.49,.03);
      box('#87c3b4',x,y+.055,-13.004,w,.73,.02);
      box(teal,x,y+2.55,-13.052,w+.31,.086,.2);
      for(let j=0;j<=n;j++) {
        const u=x-w/2+j*w/n;
        box(teal,u,y,-12.955,.078,2.57,.108);
        if(j===n) continue;
        const mid=u+w/n*.5, half=w/n*.47;
        // Pleats flare out again below the tie.
        const fold=(i,h)=>[mid+(i-3)*[half*.58,.052,half][h]/3,y+[.05,1,2.53][h],-12.955-(i%2)*.034];
        for(let i=0;i<6;i++) for(let h=0;h<2;h++)
          quad(i%2?'fabric:#ffedc8':'fabric:#dcc399',fold(i,h),fold(i+1,h),fold(i+1,h+1),fold(i,h+1));
        box('fabric:#c4a57b',mid,y+.98,-12.95,.118,.043,.082);
        quad('glass:#b3dfdb',[u,y,-12.918],[u+w/n,y,-12.918],[u+w/n,y+2.53,-12.918],[u,y+2.53,-12.918]);
      }
      for(const h of [.01,2.49]) box(teal,x,y+h,-12.94,w,.07,.106);
      const z=-11.63, h=y+2.21;
      b.lathe(brass,x,z,h,[[.045,-.14],[.095,.015],[.024,.13],[.019,.6],[.066,.65]],7);
      for(let j=0;j<6;j++) {
        const p=(r,v,t=0)=>radial(x,h+v,z,j*PI/3+t,r);
        quad(brass,p(.04,.023),p(.04,-.01),p(.19,-.062),p(.18,-.033));
        quad(brass,p(.18,-.033),p(.19,-.062),p(.268,.115),p(.236,.115));
        const [u,,v]=p(.253,0);
        b.lathe(bulb,u,v,h+.102,[[0,0],[.041,.07],[0,.152]],5);
        quad('glow:#ffe4a3',p(.18,-.041),p(.18,-.09,.135),p(.18,-.169),p(.18,-.09,-.135));
      }
    }
  }
  // The left garden wall has paired lights, a rectangular mirror and a high grille.
  for(const s of sides) {
    box(brick,s*4.9,0,-5.28,.2,2.12,10.56);
    box(stone,s*4.85,2.12,-5.28,.3,.085,10.56);
    box(chalk,s*4.91,2.205,-5.28,.18,1.74,10.56);
    box('#696763',s*4.875,4.76,-5.28,.05,.045,10.56);
    for(let i=0;i<52;i++) {
      const x=s*4.87,z=-.14-i*.2;
      quad('#88827a',[x,3.945,z],[x,4.78,z],[x,4.78,z+.022],[x,3.945,z+.022]);
    }
    for(const z of [-2.27,-5.58,-8.87]) {
      const x=s*4.64;
      box(black,s*4.713,1.68,z,.18,.052,.054);
      b.lathe(bulb,x,z,1.71,[[.055,0],[.108,.201]],6);
      b.lathe(black,x,z,1.707,[[.008,-.064],[.066,0],[.075,.032],[.052,.035]],6);
      b.lathe(black,x,z,1.9,[[.136,0],[.026,.082],[.012,.12]],6);
      for(let j=0;j<4;j++) rod(black,radial(x,1.72,z,j*PI/2,.066),radial(x,1.9,z,j*PI/2,.115),.007);
      rod(black,[s*4.82,3.08,z],[s*4.35,3.08,z],.011);
      rod(black,[s*4.35,3.08,z],[s*4.25,2.94,z],.011);
      b.lathe('#777369',s*4.25,z,2.92,[[.128,0],[.021,.058]],8);
      b.disc(bulb,s*4.25,z,2.892,.08,.08,.027,7);
    }
  }
  for(const [x,w] of [[-3.9,1.8],[3.1,3.4]]) box(brick,x,0,-.1,w,1.31,.2);
  box('glass:#9dbfc0',-4.763,.295,-7.06,.02,1.24,2.1);
  box('brick:#836452',-4.78,.296,-7.06,.01,1.236,2.095);
  box('#a2c6bd',-4.769,1.02,-7.06,.007,.50,2.09);
  box('#d7ba99',-4.768,.97,-7.06,.008,.075,2.09);
  box('#426764',-4.768,.303,-7.06,.008,.26,2.09);
  for(let i=0;i<5;i++) {
    const z=-7.91+i*.392;
    box('#cfbc99',-4.761,1.022,z,.004,.499,.344);
    quad('#516346',[-4.756,1.025,z-.08],[-4.756,1.025,z+.06],[-4.756,1.167,z+.12],[-4.756,1.146,z-.108]);
  }

  // Square blue edging, shallow water and the two very different vessels.
  const X=-.18, Z=-4.05;
  box(blue,X,0,Z,2.52,.092,4.2);
  b.floor('glass:#88cfee',X,Z,2.1,3.77,.135);
  function herb(x,z,y,r=.078) {
    b.lathe('#2e3230',x,z,y,[[r*.72,0],[r,r*1.25]],6);
    for(let j=0;j<8;j++) {
      const t=j*2.4+x*12+z*2, h=y+r*(j%3===0?2.46:1.9), u=(a,d,v)=>radial(x,v,z,t+a,d*r);
      quad(leaf[(3*j+2)%4],u(0,0,y+r*1.63),u(-.79,1.31,h),u(.04,1.74,h-r*1.05),u(.76,1.27,h+r*.13));
    }
  }
  for(const s of sides) {
    box(blue,X+s*1.14,0,Z,.24,.246,4.2);
    box(blue,X,0,Z+s*1.98,2.04,.246,.24);
    for(let j=-4;j<=4;j++) herb(X+s*1.14,Z+j*.474,.246);
    for(let j=-2;j<=2;j++) herb(X+.407*j,Z+s*1.98,.246);
    for(let j=0;j<7;j++) herb(s*(1.025+j*.565),-10.68,1.237,.09);
  }
  const jar='stone:#545c5c', jade='#225144', Y=.134;
  b.lathe(jar,X,Z,Y,[[.145,0],[.15,.095],[.245,.49],[.266,.62],[.239,.751],[.256,.77],[.23,.792],[.218,.767],[.194,.62]],16);
  b.disc('#293a3e',X,Z,Y+.652,.194,.194,.01,16);
  b.lathe(jade,X+.09,Z-1.17,Y,[[.08,0],[.138,.079],[.143,.191],[.089,.295],[.09,.4],[.104,.426],[.083,.424],[.076,.36]],11);
  for(let i=0;i<4;i++) {
    const t=i*PI/2, p=(a,h,r)=>radial(X,Y+h,Z,t+a,r);
    rod(jar,p(0,.724,.24),p(0,.67,.293),.018);
    for(let j=0;j<8;j++) {
      const q=(n,r)=>p(.126*cos(n*PI/4)*r,.634+.046*sin(n*PI/4)*r,.28);
      quad('#897d68',q(j,1.17),q(j+1,1.17),q(j+1,.78),q(j,.78));
    }
    const a=radial(X+.09,.48,Z-1.17,t,.129);
    for(const h of [.364,.509]) rod(jade,radial(X+.09,h,Z-1.17,t,.085),a,.012);
    for(let j=0;j<3;j++) {
      const swag=(k,d)=>{const h=.48-.055*j-.064*sin(k*PI/6)+d*.018; return p(k*PI/12,h,.132+h*.253);};
      for(let k=0;k<6;k++) quad('#8e8978',swag(k,0),swag(k+1,0),swag(k+1,1),swag(k,1));
    }
    const top=p(.1,1.058-i*.032,.024);
    rod(i?'glass:#d2f3ff':'#c6ebf0',p(.1,.67,.012),top,.02,.012,5);
    rod('#d5e9f4',top,p(.2,.925-i*.022,.069),.014,.003,4);
  }
  b.lathe('glass:#b2e2f5',X,Z,Y+.68,[[.039,0],[.035,.21],[.045,.289],[.02,.34],[.001,.33]],8);
  for(let i=0;i<23;i++) {
    const u=X+.83*sin(i*8),v=Z+1.71*cos(i*12);
    b.floor(i%4?'#8ebfce':'#f9da9b',u,v,.026+.064*(i%3),.015,.139);
  }
  // Leafy screen growing along the long side of the pool.
  for(let i=0;i<21;i++) {
    const t=i*2.4, h=1.35+1.72*(1-i/21)+.39*sin(i*9), p=y=>radial(1.65,h*y,-5.36,t,.055+y*(.25+i*.016));
    rod('#50412a',p(0),p(1),.016,.005,3);
    for(let j=0;j<20;j++) {
      const a=t+j*2.49,[x,y,z]=p(.065+.048*j+.016*sin(31*i+j)), q=(angle,d,v)=>radial(x,y+v,z,a+angle,d);
      quad(['#223c23','#375529','#466834','#274828'][(i+j)%4],[x,y,z],q(-.59,.188,.107),q(0,.295,.088+.099*sin(j*6.57)),q(.59,.189,.101));
    }
  }
  // Square tube tables and cross-backs, with the short curved strip of varnished wood.
  for(const [x,z,n] of tables) {
    const w=n===4?.47:.389;
    for(const s of sides) {
      for(const d of sides) rod(black,[x+s*(w-.038),0,z+d*.312],[x+s*(w-.038),.739,z+d*.312],.022,.022,4);
      box(black,x,0,z+s*.313,2*w-.058,.022,.03);
    }
    const oak='wood:#b99067',top=(u,v,h=.765)=>[x+u,h,z+v];
    b.floor(oak,x,z,2*w-.112,.72,.765);
    for(const s of sides) {
      const rim=[[w-.056,-.36],[w,-.304],[w,.304],[w-.056,.36],[-w+.056,.36]];
      const pt=(i,h)=>top(rim[i][0]*s,rim[i][1]*s,h);
      quad(oak,pt(0),pt(1),pt(2),pt(3));
      for(let j=0;j<4;j++) quad(oak,pt(j),pt(j+1),pt(j+1,.727),pt(j,.727));
    }
    box(black,x,.765,z-.157,.158,.068,.107);
    for(let i=0;i<3;i++) quad('#f5ead1',[x-.064,.805,z-.159],[x+.062,.805,z-.159],[x+.06-i*.02,.866,z-.17+i*.01],[x-.063,.834,z-.17+i*.01]);
    for(let i=0;i<(n===4?4:2);i++) {
      const a=n===4?i*PI/2:n===2?i*PI+PI/2:i*PI, d=a===0||a===PI?w+.139:.51;
      const p=(u,h,v)=>[x+(d+v)*cos(a)-u*sin(a),h,z+(d+v)*sin(a)+u*cos(a)];
      const [cx,,cz]=p(0,0,0);
      b.disc(wood,cx,cz,.424,.21,.206,.037,10);
      for(const s of sides) {
        for(const t of sides) rod(black,p(s*.16,.004,t*.165),p(s*.143,.437,t*.141),.013,.013,3);
        rod(black,p(s*.143,.43,.141),p(s*.164,.84,.209),.014,.014,3);
        const v=.145+s*.004;
        quad(black,p(s*.125,.45,v),p(s*.16,.45,v),p(-s*.181,.811,v+.064),p(-s*.148,.811,v+.064));
      }
      const curve=(u,v)=>p(u,v,.246-u*u*1.62);
      for(let j=-2;j<2;j++) quad(wood,curve(j*.106,.792),curve((j+1)*.106,.792),curve((j+1)*.106,.882),curve(j*.106,.882));
    }
  }
  const tea='glass:#9a571d';
  b.lathe(tea,1.733,-3.085,.765,[[.038,0],[.046,.009],[.046,.114],[.041,.114],[.041,.09]],12);
  b.disc('#7f3610',1.733,-3.085,.779,.04,.04,.081,10);
  for(const h of [.79,.847]) rod(tea,[1.769,h,-3.085],[1.806,h,-3.085],.006);
  rod(tea,[1.806,.79,-3.085],[1.806,.847,-3.085],.006);
  for(const s of sides) {
    box('fabric:#934e38',2.92+s*.65,.52,-12.12,1.24,.4,.7);
    box('fabric:#ad5e45',2.92+s*.65,.92,-12.36,1.24,.46,.2);
    box('#303536',-2.77+s*.56,.57,-11.65,.055,.87,.61);
  }
  box(wood,-2.77,1.216,-11.65,1.02,.056,.73);
  box(black,-2.77,.52,-11.65,.095,.696,.095);
  // Cantilever umbrella, deep red underside and articulated ribs.
  b.disc(black,3.43,-7.19,0,.242,.242,.064,10);
  rod(black,[3.43,0,-7.19],[3.43,2.72,-7.19],.04);
  rod(black,[3.43,2.45,-7.19],[1.89,2.69,-7.19],.036);
  for(let i=0;i<8;i++) {
    const p=(j,r,y)=>radial(1.89,y,-7.19,(j+.5)*PI/4,r);
    quad(i%2?'fabric:#ae223a':'fabric:#981e36',p(i,.023,2.64),p(i,1.635,2.15),p(i+1,1.635,2.15),p(i+1,.023,2.64));
    rod('#462932',p(i,.01,2.63),p(i,1.64,2.15),.011);
    rod(black,p(i,0,2.235),p(i,.7,2.406),.009);
  }
  rod(black,[1.89,2.19,-7.19],[1.89,2.734,-7.19],.026);
  // The black roadster at the end of the water.
  const bike=(x,y,z=0)=>[x-.61,y,z-6.83], tube=(a,c,r=.018,k=black)=>rod(k,bike(...a),bike(...c),r);
  for(const s of sides) {
    const rim=(j,r)=>bike(s*.565+r*cos(j*PI/12),.351+r*sin(j*PI/12));
    for(let i=0;i<24;i++) {
      rod(black,rim(i,.329),rim(i+1,.329),.022);
      if(i%2) rod('#808488',rim(i,0),rim(i,.316),.003,.003,3);
    }
  }
  const hub=[-.065,.298], seat=[-.205,.802], neck=[.365,.795], fork=[.416,.579];
  for(const a of [seat,hub]) for(const c of [[-.565,.35],a===hub?fork:neck]) tube(a,c);
  tube(hub,[-.234,.886]); tube(neck,fork); tube(fork,[.565,.35]); tube(neck,[.337,.944],.015,'#b7bebe');
  tube([.337,.944,-.163],[.337,.944,.163],.014,'#bac3c3');
  for(const s of sides) tube([.337,.944,s*.163],[.235,.994,s*.176],.019);
  box(black,-.846,.871,-6.83,.225,.058,.137);
  box('#9eaaaa',-1.22,.732,-6.83,.367,.022,.118);
  tube([-.565,.35],[-.729,.737],.009);
  // Stacked yellow drinks crates, wood troughs and the pedestal fan in the corner.
  for(let j=0;j<4;j++) for(let i=0;i<2;i++) {
    const z=-8.9-j*.42,y=i*.28;
    box('#b99c32',-4.588,y,z,.39,.269,.401);
    box('#564f31',-4.389,y+.089,z,.013,.142,.326);
    for(let k=-1;k<=1;k++) box('#c1a545',-4.375,y+.087,z+k*.088,.02,.15,.016);
  }
  for(let i=0;i<2;i++) {
    const x=-4.17-i*.18,z=-9.97+i*1.04;
    box(wood,x,0,z,.337,.233,.94);
    for(let j=-1;j<=1;j++) herb(x,z+j*.306,.23,.115);
  }
  box(black,-4.32,.52,-11.28,.058,1.35,.055);
  const fan=(t,r)=>[-4.32+r*cos(t)*.55,1.86+r*sin(t),-11.28-r*cos(t)*.835];
  for(let i=0;i<18;i++) {
    const t=i*tau/18;
    rod(black,fan(t,.26),fan(t+tau/18,.26),.017);
    rod(black,fan(t,.05),fan(t,.26),.004,.004,3);
    if(i%6===0) quad('#4c5253',fan(t,.037),fan(t+.4,.222),fan(t+1,.206),fan(t+.6,.055));
  }
}
