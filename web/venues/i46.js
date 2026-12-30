// East Saremi, ground floor. Looking past the square café table towards the stairs.
const stacks = [[-4.18,-8.25,2.34,1], [2.26,-5.65,4.2,1], [4.1,-5.65,4.2,-1]];
export const venue = {
  name: 'Secafe', fa: 'کافه ث',
  photos: ['https://www.cafeyab.com/guide/cafe-se'], // cafe-se-1-.jpg (room), -3- (book aisle), -2-/-5- (table), logo
  observed: 'CafeYab کافه ث / Cafe Se, 38 East Saremi off Nejatollahi, Tehran; pin 35.7082355,51.4156213 within 11 m. Wire arches with hanging pots, split globe lights, corrugated pier, taupe, blue and check chairs, plum window bay and glazed stair lobby. Paired metal book stops, potted tree and high divided end window in the bookshop.',
  estimated: '1396 listing. Scale from chairs and stair opening; aisle placed alongside café, rear seating partly hidden. Shelf contents, stair run, street wall, entrance and placement of the listed mark are inferred. Arrival is higher than the seated photograph.',
  width: 9, depth: 11.8, entry: -2, eye: [-.93,-1.75,-.16], aim: [-1.58,-9],
  solids: [[0,-11.73,4.5,.07],[-4.43,-5.9,.07,5.9],[4.43,-5.9,.07,5.9],
    [-3.65,-.09,.85,.09],[1.65,-.09,2.85,.09],[1.94,-7.4,.08,4.26],
    [-.61,-5.43,.49,.33],[-.18,-8.71,.06,2.95],[.87,-8.86,.99,2.8],[.24,-5.59,.26,.26],
    [-3.02,-5.68,.73,.11],[-1.13,-9.29,.72,.11],[-.68,-4.08,.82,.82],
    [-3.56,-4.64,.8,.41],[.37,-1.27,.62,.68],[-2.98,-6.97,.92,.41],
    [-1.87,-10.51,1.34,.88],[3.1,-8.29,.21,.21],[3.77,-9.46,.27,.68],
    [3.19,-10.51,1.17,.18], ...stacks.map(([x,z,d]) => [x,z,.2,d/2])],
};

export function draw(b, sign) {
  const {sin,cos,sqrt,PI} = Math, iron='metal:#212027', silver='metal:#c3b9a2', ash='wood:#af794a';
  const bone='plaster:#e5ded2', plum='plaster:#592537', frame='metal:#bfae90', pane='glass:#9daead';
  const box=(...a)=>b.box(...a), rod=(a,c,r=.012,k=iron,n=5)=>b.rod(k,a,c,r,r,n);
  const sides=[-1,1], H=2.9;
  box('concrete:#444d55',0,-.12,-5.9,9,.12,11.8);
  for(let i=1;i<13;i++) b.floor('#3b4146',0,-i*.9,8.72,.005,.001);
  for(let i=-4;i<=4;i++) b.floor('#3b4146',i*.9,-5.9,.005,11.5,.0011);
  box('plaster:#d1ccc1',0,H,-5.9,9,.16,11.8);
  for (const s of sides) box(bone,s*4.43,0,-5.83,.14,H,11.66);
  box(bone,0,0,-11.73,9,H,.14);
  box(bone,1.94,0,-7.4,.16,H,8.52);
  box(bone,-.18,0,-8.71,.12,H,5.9);
  box(bone,-2.73,2.62,-5.38,3.26,.28,.46);
  for (const x of [-4.35,1.85]) box('stone:#85827a',x,0,-5.82,.02,.082,5.36);
  // Plain street side, small circular nameplate with angular ث.
  box(bone,-3.58,0,-.1,1.56,H,.16);
  box(bone,1.58,0,-.1,5.56,H,.16);
  box(bone,-2,2.28,-.1,1.6,H-2.28,.16);
  for(const x of [-2.78,-1.22]) box(iron,x,0,-.095,.055,2.28,.19);
  sign(-2,2.58,-.012,1.14,.36,'کافه ث','','transparent','#252224',0);
  const mark=(x,y)=>[-.65+x,1.71-y,-.008], rim=t=>[-.65+.38*cos(t),1.71+.38*sin(t),-.014];
  for(let i=0;i<16;i++) b.quad('#141315',rim(i*PI/8),rim((i+.5)*PI/8),rim((i+1)*PI/8),[-.65,1.71,-.014]);
  const stroke=(x,y,w,h,d=0,e=0)=>b.quad('#fffdf7',mark(x,y),mark(x+w,y-d),mark(x+w,y+h-e),mark(x,y+h));
  stroke(-.13,-.092,.074,.11,.074); stroke(-.056,-.092,.139,.11); stroke(.083,-.128,.038,.146,0,.038);
  stroke(-.043,-.163,.077,.04); stroke(-.006,-.2,.04,.037); stroke(-.13,.103,.074,.029,.074,.074);
  sign(-.65,1.545,-.005,.308,.064,'','SE CAFE','transparent','#fffdf7',0);

  // Deep, plum-painted light well with narrow panes.
  for(const x of [-4.33,-.27]) box(plum,x,0,-10.08,.06,2.82,3.16);
  box(plum,-2.3,0,-11.61,4,.78,.1);
  box(plum,-2.3,2.14,-11.55,4,.68,.22);
  for(const [x,w] of [[-3.64,1.32],[-.41,.22]]) box(plum,x,.78,-11.55,w,1.36,.22);
  box('glow:#fff6e6',-1.75,.78,-11.646,2.46,1.36,.02);
  for(let i=0;i<=5;i++) box('wood:#60383a',-2.98+i*.492,.78,-11.55,.085,1.36,.114);
  box(ash,-1.75,.755,-11.46,2.55,.045,.38);
  box('plaster:#cfc7bc',-2.3,2.82,-10.08,4,.08,3.16);

  // Galvanised, closely folded sheet up to the narrow timber dado cap.
  box(bone,-.61,0,-5.44,.98,H,.64);
  box(ash,-.61,1,-5.43,1.004,.042,.69);
  for(let i=0;i<104;i++) {
    const x=-1.1+i*.98/104, z=-5.119+(i%2)*.012, u=x+.98/104, v=-10.226-z;
    b.quad(i%2?'metal:#a7a48a':'metal:#d2cfb4',[x,0,z],[u,0,v],[u,1,v],[x,1,z]);
  }
  // Cream metal stair screen: reeded side light, overlights and split AC unit.
  box('plaster:#d2dbe1',.87,0,-10.74,1.98,H,.18);
  for(let i=0;i<14;i++) {
    const z=-6.41-i*.24, y=(i+1)*.144;
    box('stone:#b9a991',1.36,0,z,1,y,.24);
    box('stone:#dcccb1',1.36,y-.027,z+.01,1,.029,.255);
  }
  box('stone:#cbbda3',1.36,0,-10.15,1,2.016,1);
  // The solid sloping return visible on the left of the stair flight.
  for(const x of [.744,.86]) b.quad('plaster:#f3efe3',[x,0,-6.39],[x,.58,-6.39],[x,2.53,-9.65],[x,0,-9.65]);
  b.quad(bone,[.744,.58,-6.39],[.86,.58,-6.39],[.86,2.53,-9.65],[.744,2.53,-9.65]);
  box(bone,.802,0,-6.406,.116,.58,.032);
  box(bone,.87,2.52,-6.18,1.98,.38,.19);
  box(frame,1.535,0,-6.16,.65,.28,.085);
  box('#9e9684',1.535,.28,-6.189,.60,1.8,.01);
  box(pane,1.535,.28,-6.17,.60,1.8,.014);
  for(let i=0;i<14;i++) box('metal:#c3bbaa',1.28+i*.039,.28,-6.159,.006,1.8,.007);
  for(const s of sides) {
    rod([1.535+s*.24,.75,-6.144],[1.535-s*.24,1.38,-6.144],.006,frame);
    rod([1.535+s*.24,1.07,-6.144],[1.535-s*.24,1.70,-6.144],.006,frame);
  }
  for (const x of [-.088,1.22,1.825]) box(frame,x,0,-6.16,.067,2.09,.1);
  for (const y of [2.05,2.46]) box(frame,.87,y,-6.16,1.98,.08,.105);
  for (const x of [-.088,.86,1.825]) box(frame,x,2.13,-6.16,.068,.33,.1);
  box('glass:#c3d6e0',.87,2.13,-6.17,1.93,.33,.025);
  box('#e4d7bf',1.16,2.559,-5.986,1.13,.303,.252);
  box('#383633',1.16,2.596,-5.855,1.034,.058,.018);
  for (const y of [2.609,2.632]) box(frame,1.16,y,-5.841,1.01,.006,.02);
  for(let i=0;i<10;i++) box(frame,.715+i*.099,2.596,-5.842,.007,.058,.014);

  function globe(x,z,y,r=.127) {
    rod([x,H,z],[x,y+r,z],.005);
    b.lathe(iron,x,z,y,[[.986*r,r*.17],[.91*r,r*.43],[.7*r,.73*r],[.35*r,.94*r],[0,r]],14);
    b.lathe('glow:#fff1cf',x,z,y,[[0,-r],[.5*r,-.87*r],[.866*r,-.5*r],[r,0],[.986*r,r*.17]],14);
  }
  for(const z of [-6.65,-8.29]) {
    rod([-2.77,H-.016,z],[-1.28,H-.016,z],.011,'metal:#888477');
    for (const x of [-2.77,-1.28]) globe(x,z,1.988,.103);
  }
  rod([-1.85,H-.02,-5.61],[-1.85,H-.02,-8.45],.014,'metal:#bbb6ac');
  globe(-.74,-4.12,1.78,.116);
  globe(-2.87,-5.02,1.93,.10);
  globe(-1.67,-10.46,1.85,.1);

  // Local furniture axes, with custom pads, tubular rails and raked uprights.
  const axes=(x,z,t)=>(u,y,v)=>[x+u*cos(t)+v*sin(t),y,z+v*cos(t)-u*sin(t)];
  function board(p,k,w,d,y,h) {
    const q=Y=>[p(-w,Y,-d),p(-w,Y,d),p(w,Y,d),p(w,Y,-d)], a=q(y), c=q(y+h);
    b.quad(k,...a); b.quad(k,...c);
    a.forEach((v,i)=>b.quad(k,v,a[(i+1)%4],c[(i+1)%4],c[i]));
  }
  function table(x,z,w,d,a=0,y=.745,k=ash) {
    const p=axes(x,z,a);
    board(p,iron,w,d,y-.053,.053);
    if(a) board(p,'metal:#b29770',w-.014,d-.014,y,.003);
    board(p,k,w-.022,d-.022,y,.007);
    for(const i of sides) for(const j of sides) {
      const leg=h=>p(i*(w-.045),h,j*(d-.045));
      rod(leg(0),leg(y-.05),y<.5 ? .012 : .022,y<.5?silver:iron,4);
    }
  }
  const blue='fabric:#164665', taupe='fabric:#846b60', check='fabric:#ede3c8';
  function chair(x,z,t,k,arms=false) {
    const p=axes(x,z,t), back=(u,h,d=0)=>p(u,h,.21+(h-.45)*.19+d);
    for(const s of sides) {
      rod(p(s*.19,0,-.226),p(s*.19,.43,-.178),.014);
      rod(p(s*.19,0,.24),p(s*.19,.43,.206),.014);
      rod(p(s*.19,.406,-.19),p(s*.19,.406,.21));
      rod(back(s*.19,.41),back(s*.19,.804),.014);
      if(arms) for(let j=0;j<10;j++) {
        const q=i=>p(.22*s,.435+.19*sin(i*PI/10),.207*cos(i*PI/10));
        rod(q(j),q(j+1),.012);
      }
    }
    board(p,k,.21,.207,.421,.048);
    const lo=arms ? .47 : .624, top=.877;
    for(const d of [-.046,-.007]) {
      b.quad(k,back(-.216,lo,d),back(.216,lo,d),back(.216,top-.036,d),back(-.216,top-.036,d));
      b.quad(k,back(-.216,top-.036,d),back(.216,top-.036,d),back(.181,top,d),back(-.181,top,d));
    }
    for (const s of sides) {
      const u=.216*s, v=.181*s;
      b.quad(k,back(u,lo,-.046),back(u,lo,-.007),back(u,top-.036,-.007),back(u,top-.036,-.046));
      b.quad(k,back(u,top-.036,-.046),back(u,top-.036,-.007),back(v,top,-.007),back(v,top,-.046));
      const y=s===1?.79:.65; rod(back(-.19,y),back(.19,y),.011);
    }
    b.quad(k,back(-.181,top,-.046),back(.181,top,-.046),back(.181,top,-.007),back(-.181,top,-.007));
    b.quad(k,back(-.216,lo,-.046),back(.216,lo,-.046),back(.216,lo,-.007),back(-.216,lo,-.007));
    if(k===taupe) for(let j=-4;j<=4;j++) {
      const [a,y,z]=back(j*.042,.841,-.006);
      b.disc('metal:#4a3428',a,z,y,.0045,.0045,.008,5);
    }
    if(k===check) for(let i=0;i<22;i++) for(let j=i%2;j<20;j+=2) {
      const tile=f=>b.quad('#2a292c',f(i,j),f(i+1,j),f(i+1,j+1),f(i,j+1));
      tile((u,v)=>p(-.21+u*.42/22,.471,-.207+v*.414/20));
      if(lo+(j+1)*.02<=top-.036) {
        tile((u,v)=>back(-.216+u*.432/22,lo+v*.02,-.048));
        if(arms) tile((u,v)=>back(-.216+u*.432/22,lo+v*.02,-.005));
      }
    }
  }
  const theta=.71;
  table(-.68,-4.08,.395,.395,theta,.745,'wood:#726148');
  for(let j=0;j<4;j++) {
    const t=theta+j*PI/2;
    chair(-.68+.639*sin(t),-4.08+.639*cos(t),t,j===1?blue:taupe);
  }
  table(-3.87,-4.64,.384,.38); chair(-3.13,-4.64,1.88,check,true);
  table(.37,-.96,.565,.39);
  chair(.09,-1.66,PI,blue); chair(.65,-1.66,PI,check);
  table(-2.98,-6.97,.395,.38);
  for(const s of sides) chair(-2.98+.64*s,-6.97,s*1.63,ash);
  table(-1.87,-10.51,1.285,.395);
  for(let j=0;j<4;j++) for(const s of sides) chair(-2.8+.62*j,-10.51+s*.6,s>0?0:PI,ash);

  // Arched welded mesh partitions on T feet, each grid cut to the half-circle.
  function mesh(x,z) {
    const point=i=>[x+.7*cos(i*PI/20),1.19+.7*sin(i*PI/20),z];
    for(let i=0;i<20;i++) rod(point(i),point(i+1),.019);
    for(const s of sides) {
      const u=x+s*.7;
      rod([u,0,z],[u,1.19,z],.019); rod([u,.018,z-.18],[u,.018,z+.18],.018);
    }
    rod([x-.7,.075,z],[x+.7,.075,z],.015);
    for(let i=-11;i<12;i++) {
      const u=i*.7/12;
      rod([x+u,.075,z],[x+u,1.19+sqrt(.49-u*u),z],.0032,iron,4);
    }
    for(let i=1;i<=30;i++) {
      const y=.075+i*.0585, w=sqrt(.49-Math.max(0,y-1.19)**2);
      rod([x-w,y,z],[x+w,y,z],.0032,iron,4);
    }
  }
  mesh(-3.02,-5.68); mesh(-1.13,-9.29);

  function plant(x,z,y,r,count,tree=false) {
    b.lathe('#3c3633',x,z,y,[[.68*r,0],[r,1.5*r],[1.05*r,1.52*r],[1.05*r,1.68*r],[0,1.68*r]],10);
    const base=y+1.6*r;
    if(tree) rod([x,base,z],[x,1.22,z],.017,'wood:#574536');
    for(let i=0;i<count;i++) {
      const p=axes(x,z,i*2.4), h=tree ? .86+(i%11)*.043 : base+i%3*r*.35, w=tree ? .017 : r*.47;
      const L=tree ? .19+i%7*.045 : r*(1.15+i%5*.273), lift=tree ? .165+(i%3)*.035 : r*(i%5)*.49;
      const k=['#416127','#668338','#2a4827'][i%3];
      const a=p(0,h,0), d=p(0,h+lift-(tree ? .34+i%3*.033 : r*.68),L);
      b.quad(k,a,p(w,h+lift,L*.57),d,p(-w,h+lift,L*.57));
    }
  }
  for(const [x,z] of [[-3.33,-5.61],[-3.18,-5.61],[-1.55,-9.22]]) {
    plant(x,z,1.213,.064,10); rod([x,1.294,z],[x,1.36,z-.08],.006);
  }
  table(.24,-5.59,.232,.232,0,.384,'wood:#97725a'); plant(.24,-5.59,.391,.142,32);
  plant(-2.63,-11.38,.8,.081,11);
  // Little green bottle with red cut flowers on the diagonal table.
  b.lathe('glass:#abb17d',-.59,-4.16,.752,[[.022,0],[.025,.071],[.013,.09],[.013,.114]],10);
  for(let j=0;j<5;j++) {
    const x=-.59+.035*cos(4*j), z=-4.16+.026*sin(4*j), y=.907+.027*cos(j*2);
    rod([-.59,.787,-4.16],[x,y,z],.0025,'#677436',4);
    b.ball('#ae3830',x,y,z,.017,.011,.014,5);
  }
  for (const [x,z] of [[-3.66,-4.56],[.1,-.98]]) {
    b.disc('#efebe1',x,z,.752,.083,.083,.01,16);
    b.lathe('#fff6ed',x,z,.762,[[.028,0],[.045,.04],[.047,.063],[.042,.064]],16);
    b.disc('#965322',x,z,.817,.043,.043,.004,16);
    b.disc('#e3bb84',x,z,.821,.021,.014,.001,12);
    rod([x+.043,.812,z],[x+.065,.804,z],.005,'#fff6ed');
    rod([x+.065,.804,z],[x+.037,.78,z],.005,'#fff6ed');
  }

  // Bookshop: a second, taller window behind the aisle and low reading light.
  box(bone,3.19,0,-10.54,2.34,H,.18);
  box('wood:#413337',3.19,.565,-10.422,1.48,2.195,.049);
  for(const x of [2.84,3.54]) {
    box('#394052',x,.613,-10.39,.65,1.641,.023);
    box('#929fb8',x,2.29,-10.39,.65,.418,.023);
    box(pane,x,.613,-10.368,.65,2.094,.011);
  }
  box(ash,3.19,.57,-10.326,1.54,.048,.24);
  globe(3.19,-6.49,2.106,.151); globe(3.75,-8.93,1.3,.136);
  plant(3.1,-8.29,0,.136,143,true); chair(3.67,-9.98,PI,ash);
  table(3.75,-9.28,.264,.274);
  const covers=['#602636','#a23329','#41434a','#c7873c','#275262','#b85b4c','#795365','#dac59e','#9e7139','#526366','#36282f','#e2d9be','#232a39'];
  for (const [x,z,length,s] of stacks) {
    const bays=length>3?6:3, step=length/bays;
    box('wood:#5d4434',x-s*.147,.115,z,.028,2.057,length);
    for(let j=0;j<=bays;j++) box(silver,x,.04,z-length/2+step*j,.028,2.14,.029);
    for(let j=0;j<=6;j++) {
      const h=.125+.337*j;
      box('wood:#ae825a',x,h-.03,z,.358,.03,length+.036);
      if(j===6) continue;
      for(let m=0;m<bays;m++) {
        const start=z-length/2+step*m+.034, index=m*13+j*23, n=s>0?6:13;
        const w=(step-.082)/n, u=x+.144*s;
        if(x<0&&m===1&&j===3) { plant(x,start+step/2,h,.065,17); continue; }
        for(let l=0;l<n;l++) {
          const v=start+l*w, id=index+l*7, t=h+.189+.01*(id%10), a=u-s*(id%3)*.003;
          const k=covers[(id*5+j+3*m)%covers.length];
          b.quad(k,[a,h,v],[a,h,v+w],[a,t,v+w],[a,t,v]);
          b.quad('#ccb99b',[a,t,v],[a,t,v+w],[x-.1*s,t,v+w],[x-.1*s,t,v]);
          if(l===0||l===n-1) {
            const end=l?v+w:v;
            b.quad(k,[a,h,end],[a,t,end],[x-.1*s,t,end],[x-.1*s,h,end]);
          }
          if(id%3===0) b.quad('#dfc391',[a+.002*s,t-.065,v+w*.2],[a+.002*s,t-.065,v+w*.8],
            [a+.002*s,t-.053,v+w*.8],[a+.002*s,t-.053,v+w*.2]);
        }
        for(const v of [start-.021,start+step-.057]) {
          rod([x+s*.177,h,v],[x+s*.177,h+.098,v],.006,silver,4);
          rod([x+s*.177,h+.098,v],[x-.093*s,h+.226,v],.006,silver,4);
          rod([x-.093*s,h+.226,v],[x-.093*s,h,v],.006,silver,4);
        }
      }
    }
  }
}
