export const section = {
  title: 'Almas food court · ROS.T and Aghaye Pizza',
  fa: 'فودکورت الماس؛ رست و آقای پیتزا',
  photos: [
    'https://www.iranmall.com/branch/1570',
    'https://panel.iranmall.com/uploads/2026-08-19-16-08-39-9156241-e8cbbe996a1f45f2a3041400be0a8f7d.webp',
    'https://panel.iranmall.com/uploads/2026-08-19-16-08-39-7650695-27aebe73b68d4b5296f85b7a7a9bfa0e.webp',
    'https://panel.iranmall.com/uploads/2026-08-19-16-08-40-0214705-0bf38f2faa2f4360943b2c6b4ca704b4.webp'
  ],
  observed: 'G1 east, Almas. Black sign bands interrupt the vertical fins over two counters. ROS.T has a ribbed front and overhead menu; Aghaye Pizza has a red illustrated wall, hanging black lamps and a full-width pizza panel. White shell chairs with crossed ties stand on wood inset into the pale tiled floor.',
  estimated: 'Two bays only. Heights and spacing scaled from the chairs and serving ledges; the seating rows and the pendant-lit recess at right are shortened. Logos, food graphics and the equipment behind the glass are simplified.',
  camera: [-2.08,1.64,4.2], target: [-.03,1.76,-1.32]
};

export function draw(b,sign) {
  const {sin,cos,PI}=Math, sides=[-1,1], box=(...a)=>b.box(...a), q=(...a)=>b.quad(...a);
  const white='#fbfaf5', iron='metal:#25232a', black='#18151b', steel='metal:#babbba', light='glow:#fff7e2';
  const ash='wood:#cd9f6b', oak='wood:#b67a46', nut='wood:#915530', red='#bf3030', gold='#ffc354';
  const face=(k,x,y,z,w,h)=>q(k,[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]);
  function oval(k,x,y,z,r,h=r,flat=false,n=12) {
    const p=i=>{const t=2*PI*i/n, d=h*sin(t);return [x+r*cos(t),y+(flat?0:d),z+(flat?d:0)];};
    for(let i=1;i<n-2;i+=2) q(k,p(0),p(i),p(i+1),p(i+2));
  }
  // Pale circulation strip and flush, staggered strips of parquet.
  box('tile:#ebe5da',2,-.12,0,18,.116,11);
  const boards=['wood:#c69360','wood:#d0a271','wood:#c89a6b','wood:#d4a978'];
  for(let i=0;i<34;i++) for(let j=-1;j<10;j++) {
    const x=-5.4+j*1.35+(i*7%11)*.12, a=Math.max(x,-5.4), c=Math.min(x+1.35,8.1);
    if(c-a>.01) b.floor(boards[(i*3+j*j+j+4)%4],(a+c)/2,-.91+i*.14,c-a-.003,.137,0);
  }
  for(const z of [-.98,3.78]) box('metal:#8d725a',1.35,-.004,z,13.52,.007,.018);
  box('plaster:#f5efe7',2,4.25,0,18,.17,11);
  box('wood:#684129',-.42,4.14,1.66,10.64,.11,6.96);
  for(let i=0;i<87;i++) box(ash,-.42,4.06,-1.78+i*.08,10.64,.08,.046);
  function spots(x,z,y) {
    b.floor(iron,x,z,.44,.144,y);
    for(const s of sides) oval(light,x+s*.125,y-.004,z,.047,.047,true,8);
  }
  for(let j=0;j<6;j++) for(let i=0;i<9;i++) spots(-5.1+1.16*i+(j%2)*.22,-1.38+1.12*j,4.056);
  for(const s of sides) box(steel,s*2.52,4.23,-2.36,3.54,.02,.12);

  // Service openings, continuous rails, black uprights and recessed sign trays.
  box('tile:#e9dfd4',0,0,-5.26,10,.14+4.11,.16);
  for(const x of [-4.96,0,4.96]) box('stone:#211d21',x,0,-4.08,.38,4.25,2.24);
  box(nut,-6.075,0,-3.22,1.85,4.25,.25);
  for(const s of sides) {
    const x=2.48*s;
    box('wood:#946d48',x,2.65,-4.16,4.58,1.6,2.04);
    box(black,x,2.91,-3.065,3.34,.57,.15);
    for(let i=-25;i<=25;i++) {
      const u=x+i*.09;
      if(Math.abs(i)>18) box(ash,u,2.65,-3.064,.044,1.6,.152);
      else {box(ash,u,2.65,-3.064,.044,.26,.152);box(ash,u,3.48,-3.064,.044,.77,.152);}
    }
    box(light,x,2.63,-3.07,4.53,.022,.065);
    box(steel,x,0,-3.55,4.54,.1,.76);
    box(s<0?'#ead9bd':'#263451',x,.1,-3.55,4.55,.84,.88);
    box('stone:#e6dfd0',x,.94,-3.54,4.6,.054,1);
    // Chilled display and till, with a steel rail along the glass cap.
    const dx=x-.32;
    face('glass:#c5e1e4',dx,1,-3.17,3.77,.32);
    b.floor('glass:#cbdfdf',dx,-3.42,3.77,.5,1.32);
    box(steel,dx,1.31,-3.166,3.79,.019,.022);
    for(const d of [-1,0,1]) box(steel,dx+d*1.875,1,-3.17,.019,.32,.022);
    for(let j=0;j<8;j++) {
      const u=dx+(j-3.5)*.454;
      b.disc(steel,u,-3.43,.995,.204,.185,.021,10);
      b.disc(j%3?'#eba953':'#f8cb7c',u,-3.43,1.016,.181,.169,.034,12);
      for(let t=0;t<6;t++) oval(t%3?'#ae3823':'#678238',u+.1*sin(t),1.051,-3.43+.094*cos(t),.037,.033,true,6);
    }
    box(iron,x+1.87,1,-3.43,.39,.06,.27);
    box(steel,x+1.87,1.06,-3.46,.06,.17,.05);
    box(iron,x+1.87,1.17,-3.46,.34,.23,.054);
    box(steel,x,.04,-4.87,4.47,.85,.58);
  }
  // Projected food illustrations on the menu lightbox and lower illuminated fascia.
  function pizza(x,y,z,r,h) {
    oval('#cb652d',x,y,z,r,h,false,20);
    oval('#ffe59a',x,y,z+.003,.91*r,.89*h,false,20);
    for(let j=0;j<13;j++) {
      const a=2.4*j, d=.19*Math.sqrt(j);
      oval(j%4?'#d3442e':'#78873e',x+r*d*cos(a),y+h*d*sin(a),z+.006,.14*r,.14*h,false,8);
    }
  }
  sign(-3.33,3.19,-2.974,1.34,.5,'','ROS.T','transparent',gold);
  sign(-1.63,3.19,-2.974,1.26,.5,'رست','','transparent',gold);
  oval('glow:#efffff',-2.47,3.21,-2.97,.235,.225);
  oval(black,-2.55,3.15,-2.963,.186,.157);
  q('#27c494',[-2.66,3.1,-2.95],[-2.51,3.1,-2.95],[-2.35,2.94,-2.95],[-2.52,2.97,-2.95]);
  for(let i=0;i<46;i++) box(oak,-4.73+i*.1,.1,-3.088,.044,.84,.044);
  box(iron,-2.48,1.85,-3.26,4.57,.79,.18);
  face('glow:#fff1b7',-2.48,1.883,-3.162,4.5,.72);
  for(let j=0;j<3;j++) pizza(-3.4+j*.63,2.24,-3.15+j*.012,.47,.23);
  pizza(-2.81,2.077,-3.11,.58,.178);
  oval(white,-1.09,2.14,-3.14,.47,.19);
  for(let i=0;i<14;i++) oval(i%3?'#dbb65f':'#478641',-1.09+.3*sin(i),2.16+.1*cos(i*2),-3.13+i*.001,.07,.038);
  sign(-1.06,2.455,-3.13,.91,.2,'','Lasagna','transparent','#655449');
  box('metal:#c89043',-3.11,1.55,-4.81,3.22,.57,.72);
  box(red,-1.04,0,-4.72,.76,1.94,.76);
  face('#48212b',-1.04,.21,-4.332,.68,1.43);
  for(let j=0;j<3;j++) {
    box(steel,-1.04,.91+.245*j,-4.31,.68,.018,.1);
    for(let i=0;i<5;i++) box(i%2?red:'#8bafbb',-1.28+.12*i,.94+j*.245,-4.31,.077,.17,.079);
  }
  box(steel,-2.74,1.351,-3.87,2.11,.036,.42);
  for(let i=0;i<5;i++) for(let j=0;j<6-i%3;j++) {
    const x=-3.54+i*.398, y=1.387+j*.053;
    box(i<3?red:'#cdab81',x,y,-3.87,.39,.05,.38);
    face('#f1dcb8',x,y+.016,-3.676,.23,.012);
  }
  b.disc(iron,-.4,-3.53,1,.092,.092,.134,8);
  for(let i=0;i<11;i++) b.rod(i%2?'#376735':'#6d8a34',[-.4,1.12,-3.53],[-.4+.16*sin(i*4),1.31+.15*cos(i),-3.53+.12*cos(i*4)],.036,.003,4);

  sign(2.77,3.19,-2.972,1.76,.53,'آقای پیتزا','','transparent','#f5fbff');
  sign(3.84,.54,-3.08,1.44,.55,'آقای پیتزا','','transparent','#f5fbff');
  sign(1.02,.58,-3.08,.83,.44,'','Hot','transparent','#ff5e63');
  oval('#af303a',1.52,3.18,-2.97,.19);
  oval('#ffcb94',1.52,3.16,-2.965,.11);
  for(const i of [-1,0,1]) oval(white,1.52+i*.084,3.296-.032*Math.abs(i),-2.96,.079);
  for(const s of sides) oval(black,1.52+s*.045,3.16,-2.956,.014,.021,false,6);
  pizza(2.39,.518,-3.097,.49,.403);
  box(red,2.48,0,-5.07,4.58,2.65,.21);
  box(red,2.48,1.89,-4.69,4.54,.76,.53);
  for(let j=0;j<16;j++) {
    const x=.384+.279*j, y=2.276+.132*sin(j*4);
    oval(black,x,y,-4.42,.155,.191);
    oval(['#ff9354','#6abd73','#bc5579','#6fbac8','#eed666'][j%5],x,y,-4.414,.144,.18);
    for(const s of sides) oval(white,x+.058*s,y+.03,-4.407,.025,.048,false,8);
    oval('#762134',x,y-.068,-4.404,.06,.033,false,8);
  }
  box(steel,1.17,.87,-4.72,1.55,.94,.76);
  for(const y of [1.01,1.43]) {
    box(black,1.15,y,-4.33,1.36,.25,.04); box(steel,1.08,y+.03,-4.298,1.11,.156,.036);
    box(iron,1.08,y+.148,-4.235,.76,.032,.1); box('glow:#ff6036',1.72,y+.09,-4.297,.055,.05,.025);
  }
  for(let i=0;i<5;i++) {
    const x=.67+i*.9;
    b.rod(iron,[x,2.41,-3.49],[x,2.66,-3.49],.012);
    b.lathe(iron,x,-3.49,2.22,[[.128,0],[.062,.087],[.064,.212],[0,.212]],10);
    oval(light,x,2.22,-3.49,.117,.117,true);
  }

  // The lower timber canopy turns down into a freestanding screen at its far edge.
  box(nut,7.19,3.58,.22,4.65,.67,6.66);
  box('wood:#734027',7.29,0,-3.3,4.28,3.58,.28);
  box('stone:#221d21',10.48,0,-3.27,2.1,4.25,.37);
  for(let i=0;i<53;i++) box(oak,5.2+i*.08,.92,-3.115,.049,2.66,.09);
  box('plaster:#e1cfc2',7.28,0,-3.03,4.26,.92,.35);
  for(let i=0;i<17;i++) box(oak,9.37,0,-2.9+i*.39,.27,3.58,.093);
  for(let i=0;i<4;i++) for(let j=0;j<5;j++) spots(5.52+i*1.09,-2.58+1.35*j,3.575);
  for(const x of [5.94,7.26,8.58]) for(const i of [-1,0,1]) {
    const u=x+.19*i, y=2.13+(i+1)*.144, z=-2.21+.1*cos(4*i);
    b.rod(iron,[u,y,z],[u,3.58,z],.007,.007,4);
    b.lathe('metal:#d69356',u,z,y,[[.109,0],[.081,.087],[.023,.137],[0,.137]],8);
    oval('glow:#ffcc7b',u,y,z,.105,.105,true,8);
  }

  // A continuous bent seat/back surface, pinched at the waist, on splayed dowels.
  function chair(x,z,s,k=white) {
    const curve=[[-.219,.431,.167],[-.198,.452,.211],[.097,.439,.215],[.164,.464,.207],
      [.186,.526,.193],[.202,.72,.206],[.23,.815,.222],[.232,.836,.176]];
    const p=([d,y,w],t)=>[x+t*w,y+(y<.5?.036:-.012)*t*t,z+s*(d-(y<.5?.008:.06)*t*t)];
    for(let i=1;i<curve.length;i++) for(let t=-1;t<1;t+=.5)
      q(k,p(curve[i-1],t),p(curve[i-1],t+.5),p(curve[i],t+.5),p(curve[i],t));
    for(const u of sides) for(const v of sides) {
      b.rod(ash,[x+.196*u,0,z+.197*v],[x+.123*u,.457,z+.118*v],.013,.024,5);
      b.rod(iron,[x+.16*u,.22,z+.159*v],[x-.128*u,.41,z+.128*v],.005,.005,3);
    }
  }
  function group(x,z,n) {
    const a=.36*n-.113;
    box(white,x,.718,z,n*.72,.041,.762);
    for(const u of sides) for(const v of sides) {
      b.rod(oak,[x+u*(a+.092),0,z+.36*v],[x+u*a,.722,z+.27*v],.022,.035,6);
      b.rod(iron,[x+u*(a+.027),.51,z+.298*v],[x-u*a,.719,z+.27*v],.009,.009,3);
    }
    for(let i=0;i<n;i++) for(const s of sides) chair(x+(i-(n-1)/2)*.72,z+s*(.493+.032*sin(x+i*s)),s);
  }
  for(const x of [-3.88,-1.49,1.29,3.97,6.52]) group(x,-.067,2);
  group(-1.65,1.93,3); group(1.51,1.98,2); group(4.5,2.12,2);
  for(const x of [5.94,7.26,8.58]) {
    box(white,x,.724,-2.13,.78,.037,.72);
    b.disc(steel,x,-2.13,0,.24,.24,.036,10); b.disc(steel,x,-2.13,.036,.052,.052,.688,8);
    for(const s of sides) chair(x,-2.13+s*.484,s,s<0?'fabric:#ab392b':'fabric:#4b3329');
  }
}
