export const section = {
  title: 'Arrival hall · scrollwork floor and motor display', fa: 'سرسرای ورودی؛ سنگ‌فرش اسلیمی و نمایش خودرو',
  photos: [
    // Balad, Tehran Galleria, Velenjak · poi_photo-1171981 (hall), poi_photo-1171982 (fluting), poi_photo-1171984 (atrium edge)
    'https://cdn.balad.ir/crowd-images/all/original/29444c138dbd465a856ff6a576515c36-IMG_20220908_115623.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/3f29070a25c6407ba3bdc6ca982a4d5c-IMG_20220908_114048.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/ad5df94202764d52a8a066585ed0e88f-IMG_20220908_114012.jpg'
  ],
  observed: 'Dark-edged chestnut scrolls in buff stone, fluted square piers, timber planter and Second Cup board facing the red ropes of the Viseman Khodro stand in September 2022.',
  estimated: 'Spacing and inlay curves reconstructed in perspective. A slice of the hall, not a surveyed route from the doors. Peripheral bays, car, printed code and atrium beyond the timber canopy simplified.',
  camera: [-1.94,1.65,5.95], target: [.08,1.18,-.42]
};

const cream='stone:#f5ecda', ink='stone:#30201d', gold='metal:#e2af55', steel='metal:#d3d0c8',
  black='metal:#242128', white='plaster:#fffbf6', light='glow:#fff7e7', sides=[-1,1];

// Stations in cm in the rectified floor plane. Sweep two narrow dark fillets
// either side of the varying-width centre, turning through a half circle at the buds.
function marquetry(b) {
  b.box('stone:#dfc39b',1,-.15,-1,18,.15,18);
  function scroll(...p) {
    let prev, dx, dz, r, x, z;
    function join(row) {
      if (prev) for(let j=0;j<3;j++)
        b.quad(j===1?'stone:#865440':ink,prev[j],prev[j+1],row[j+1],row[j]);
      prev=row;
    }
    const point=(u,v)=>[x+u,.004,z+v];
    for(let i=0;i<p.length-1;i++) {
      const a=p[i-1]||p[i], c=p[i], d=p[i+1], e=p[i+2]||d;
      const curve=t=>c.map((v,k)=>v+.5*t*(d[k]-a[k]+t*(2*a[k]-5*v+4*d[k]-e[k]+t*(3*(v-d[k])+e[k]-a[k]))));
      for(let j=i?1:0;j<=7;j++) {
        const t=j/7, [u,v,w]=curve(t), [l,m]=curve(t-.001), [h,k]=curve(t+.001), len=Math.hypot(h-l,k-m);
        dx=(h-l)/len; dz=(k-m)/len; x=u/100-6; z=v/100-7; r=Math.max(.004,w/100);
        const f=Math.max(.001,r-.031);
        join([-r,-f,f,r].map(s=>point(-s*dz,s*dx)));
      }
    }
    if(r>=.3) b.quad(ink,prev[0],prev[3],point(-r*dz+.03*dx,r*dx+.03*dz),point(r*dz+.03*dx,-r*dx+.03*dz));
    else if(r>.08) for(let j=1;j<=9;j++) {
      const t=j*Math.PI/18, c=Math.cos(t), s=Math.sin(t);
      join([-r,-r+.031,r-.031,r].map(w=>point(Math.abs(w)*s*dx-w*c*dz,Math.abs(w)*s*dz+w*c*dx)));
    }
  }
  scroll([-175,654,18],[250,767,18],[376,847,18],[530,1012,18],[600,1017,18],[837,977,18],[1190,803,18],[1580,690,18]);
  scroll([467,900,9],[517,867,9],[581,870,10],[609,914,10],[599,952,12],[550,956,21]);
  scroll([562,841,1],[661,867,29],[696,921,45],[706,959,53]);
  scroll([436,870,12],[505,808,22],[565,789,32],[621,784,29]);
  scroll([538,727,1],[612,666,19],[667,639,27],[715,632,29]);
  scroll([598,622,1],[657,575,17],[711,564,22]);
  scroll([551,739,1],[642,706,7],[724,702,12],[785,729,20]);
  scroll([655,819,1],[761,851,7],[849,894,15],[905,847,24],[885,785,29],[837,789,22],[842,824,16]);
  scroll([623,731,1],[685,759,9],[744,764,7],[770,801,3],[748,821,5]);
  scroll([621,551,2],[650,462,12],[703,413,17],[777,388,2],[735,469,18],[684,497,11],[633,527,1]);
  scroll([598,553,1],[601,459,10],[564,373,11],[504,320,9],[494,286,12]);
  scroll([407,849,1],[503,700,17],[562,559,14],[555,450,13],[464,355,20],[378,338,5]);
  scroll([391,767,4],[357,614,17],[367,513,50],[417,452,56],[397,371,1]);
  scroll([380,672,1],[431,711,19],[469,678,12],[439,629,23],[450,551,39]);
  scroll([934,897,2],[1008,762,20],[1120,713,22],[1211,664,2]);
  scroll([842,720,6],[976,679,27],[1051,591,24],[1008,518,24],[966,563,18]);
  scroll([1109,674,1],[1145,571,14],[1099,478,16],[1015,442,22]);
  for(const u of [52,265,886,1318,1510])
    scroll([u-113,630,2],[u-57,508,11],[u+31,388,14],[u+61,271,17],[u+19,217,27],[u-37,248,14],[u-9,299,16]);
}

function pier(b,x) {
  b.floor('stone:#5d4434',x,0,1.01,1.01,.009);
  for(const [y,h,w,k] of [[0,.12,.95,ink],[.12,.08,.94],[.20,.045,.96],[.245,.04,.89],[.285,.035,.92],
    [.32,3.08,.79],[3.4,.04,.83],[3.44,.04,.86],[3.48,.04,.9],[3.52,.05,.96],[3.57,.05,1]])
    b.box(k||cream,x,y,0,w,h,w);
  for(const s of sides) for(const cross of [false,true]) for(let i=-5;i<=5;i++) {
    const p=(u,v,y)=>cross?[x+s*v,y,.055*i+u]:[x+.055*i+u,y,s*v];
    for(const a of sides) b.quad(a<0?'stone:#e7d9c6':cream,p(a*.024,.407,.32),p(0,.396,.32),p(0,.396,3.4),p(a*.024,.407,3.4));
  }
}

function planter(b) {
  const x=-2.32,z=.88;
  b.floor('stone:#493329',x,z,.95,.7,.01);
  b.box(ink,x,.025,z,.81,.65,.54);
  for(let i=0;i<6;i++) b.box(i%2?'wood:#b17250':'wood:#b87a58',x,.065+i*.101,z,.9,.097,.63);
  for(const s of sides) for(let i=0;i<6;i++) b.box(ink,x+s*.384,.107+i*.101,z+.316,.012,.012,.003);
  for(let i=0;i<52;i++) {
    const a=2.4*i, c=Math.cos(a), s=Math.sin(a), r=.18+.285*(i%9)/8;
    const leaf=(j,w)=>{
      const t=j/5, d=r*(.32+.68*t), m=w*.073*Math.sin(Math.PI*t);
      return [x+.115*(i%3-1)+c*d-m*s,.64+(1.35-3.1*r)*t*t+.37*Math.sin(Math.PI*t)-Math.abs(m)*.49,z+.84*s*d+m*c];
    };
    for(let j=0;j<5;j++) for(const w of sides) b.quad(w===1?(i%2?'#689866':'#508264'):'#28563c',
      leaf(j,0),leaf(j,w),leaf(j+1,w),leaf(j+1,0));
  }
}

function board(b,sign) {
  const x=2.45, f=y=>.671-.089*y;
  b.box(black,x,.01,.58,.67,.06,.24);
  b.box(black,x,1.827,f(1.83),.655,.016,.018);
  const panel=(k,u,v,w,h,d)=>b.quad(k,...[[-1,0],[1,0],[1,1],[-1,1]].map(([i,j])=>[x+u+i*w/2,v+j*h,f(v+j*h)+d]));
  const fade=['#f7f0ec','#f5eaea','#ecd4dc','#e6aaca','#c37caa','#975b94','#674a8c','#494882','#373970','#303767'];
  fade.forEach((k,i)=>panel(k,0,.07+i*.176,.64,.176,0));
  panel('#ffffff',0,.78,.422,.422,.004);
  for(let i=0;i<21;i++) for(let j=0;j<21;j++) {
    const r=Math.max(Math.abs(Math.min(i,20-i)-3),Math.abs(Math.min(j,20-j)-3));
    if(r<=3&&(i<7||j>13)?r!==2:Math.sin(17*i+5*j*j)>.28) panel('#252438',.018*(i-10),.801+.018*j,.018,.018,.007);
  }
  for(let j=0;j<6;j++) panel('#fff8eb',0,1.47+j*.015,.148*Math.sqrt(1-(1-j/6)**2*.9),.015,.003);
  panel('#fff8eb',0,1.45,.18,.009,.003); panel('#fff8eb',.08,1.505,.025,.04,.003);
  for(let i=0;i<3;i++) panel(i===1?'#e35258':'#fff8eb',.01*(i%2),1.565+i*.021,.058,.015,.003);
  for(const [y,w,h,text] of [[1.36,.5,.085,'SECOND CUP'],[1.28,.45,.05,'COFFEE COMPANY'],[.56,.42,.071,'08:30 – 22:30'],[.39,.42,.071,'10:00 – 22:30']])
    sign(x,y,f(y)+.007,w,h,'',text,'transparent',y>1?'#ffffff':'#443746');
  sign(x,.22,f(.22)+.009,.47,.13,'کافه سکند کاپ','@secondcupiran','transparent','#46374a');
}

function motor(b) {
  // Nose turned into the aisle; the right hand door is open in the photograph.
  const P=(u,y,v)=>[1.5+.95*u-.312*v,y,-4.02+.312*u+.95*v];
  const face=(k,...p)=>b.quad(k,...p.map(q=>P(...q)));
  const pane=(k,x,y,z,w,h)=>face(k,[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]);
  const paint='metal:#29272d', dark='#121318', screen='metal:#31414a';
  b.quad('#31221b',P(-.95,.009,0),P(.96,.009,0),P(1,.009,-4.28),P(-1,.009,-4.28));
  pane(paint,0,.21,0,1.82,.76); pane(steel,0,.44,.011,1.13,.48); pane(dark,0,.46,.017,1.08,.44);
  for(let j=0;j<5;j++) for(let i=-5;i<=5;i++) {
    const u=i*.094+j%2*.038, y=.51+.084*j;
    face(steel,[u-.021,y,.02],[u,y+.036,.025],[u+.021,y,.02],[u,y-.036,.025]);
  }
  pane('#165b3d',0,.31,.025,.5,.105);
  pane(dark,0,.225,.02,1.63,.068); pane(steel,0,.246,.024,1.4,.015);
  face(paint,[-.91,.97,0],[.91,.97,0],[.93,1.08,-1.15],[-.93,1.08,-1.15]);
  face(screen,[-.93,1.08,-1.15],[.93,1.08,-1.15],[.72,1.64,-1.9],[-.72,1.64,-1.9]);
  face(paint,[-.72,1.64,-1.9],[.72,1.64,-1.9],[.74,1.61,-4.2],[-.74,1.61,-4.2]);
  b.rod(paint,P(-.74,1.64,-1.9),P(.74,1.64,-1.9),.046);
  b.rod(black,P(-.91,1.078,-1.14),P(.91,1.078,-1.14),.03);
  face(screen,[-.74,1.61,-4.2],[.74,1.61,-4.2],[.93,1.08,-4.3],[-.93,1.08,-4.3]);
  pane(paint,0,.26,-4.3,1.86,.82);
  for(const s of sides) {
    pane(steel,.734*s,.79,.02,.326,.105); pane(light,.734*s,.847,.027,.29,.022);
    pane(dark,.734*s,.44,.017,.24,.14); pane(steel,.734*s,.45,.022,.18,.018);
    face(paint,[s*.91,.26,0],[s*.91,.97,0],[s*.93,1.08,-4.3],[s*.93,.26,-4.3]);
    face(screen,[s*.93,1.08,-1.15],[s*.72,1.64,-1.9],[s*.74,1.61,-4.2],[s*.93,1.08,-4.3]);
    b.rod(paint,P(s*.93,1.08,-1.15),P(s*.72,1.64,-1.9),.041);
    b.rod(steel,P(s*.58,1.675,-2),P(s*.58,1.64,-4),.023);
    b.rod(paint,P(s*.93,1.07,-1.35),P(s*1.12,1.13,-1.4),.045,.074);
    b.rod('metal:#676874',P(s*.54,.98,0),P(s*.61,1.09,-1.11),.012,.013,4);
    for(const z of [-.78,-3.56]) {
      b.rod(dark,P(.64*s,.35,z),P(.95*s,.35,z),.34,.34,16);
      b.rod(steel,P(.952*s,.35,z),P(.962*s,.35,z),.216,.216,14);
    }
  }
  face(paint,[.93,.27,-1.15],[1.83,.34,-1.74],[1.83,1.05,-1.74],[.93,1.08,-1.15]);
  const rim=[[.93,1.08,-1.15],[1.26,1.56,-1.37],[1.8,1.6,-1.74],[1.83,1.05,-1.74],[.93,1.08,-1.15]];
  face('glass:#89a1ae',...rim.slice(0,4));
  for(let i=0;i<4;i++) b.rod(paint,P(...rim[i]),P(...rim[i+1]),.023);
}

function stand(b,sign) {
  for(const y of [2.12,2.77]) b.box(black,.5,y,-3.25,7.44,.105,.1);
  for(const x of [-3.16,.11,4.16]) b.box(black,x,0,-3.25,.1,2.77,.1);
  b.box('glass:#91a5a9',.5,2.225,-3.25,7.22,.545,.015);
  for(const x of [-1.54,1.46,2.91]) b.box(black,x,2.225,-3.25,.074,.545,.083);
  for(let i=0;i<29;i++) b.box('wood:#885338',-3.14+i*.26,2.54,-5.27,.064,.37,4);
  for(const x of [-2,-.44,1.15,2.71]) for(const z of [-3.68,-5.55]) b.disc(light,x,z,2.515,.056,.056,.03,10);
  b.box('#17482f',-1.3,0,-4.99,3,2.54,.18);
  sign(-1.07,1.16,-4.89,2.18,.49,'ویسمن خودرو','VISEMAN KHODRO','transparent','#fff17c');
  const arc=t=>[-1.07+.34*Math.cos(t),1.81+.34*Math.sin(t),-4.87];
  for(let j=0;j<24;j++) b.rod('glow:#fbe882',arc(j*Math.PI/12),arc((j+1)*Math.PI/12),.012,.012,4);
  const wing=[[-1.36,1.67],[-1.28,1.85],[-1.13,1.98],[-.93,2.018],[-.81,1.98],[-1,1.92],[-1.09,1.8],[-.93,1.8],[-.81,1.72]];
  for(let j=1;j<wing.length;j++) b.rod('glow:#fbe882',[...wing[j-1],-4.87],[...wing[j],-4.87],.012,.012,4);
  b.box(gold,-1.07,1.66,-4.87,.54,.055,.028);
  b.box('wood:#be7d4d',-.64,.038,-3.77,.69,.08,.66); b.box('#392f31',-.64,.118,-3.77,.76,.44,.73);
  b.box(black,3.65,0,-3.53,.81,.93,.6); b.box(black,3.65,.93,-3.53,.12,.17,.08);
  b.box(black,3.65,1.08,-3.51,.49,.33,.06); b.box('glow:#a5d7ee',3.65,1.104,-3.476,.44,.277,.012);
  motor(b);
  for(let i=0;i<6;i++) {
    const x=-2.62+.97*i,z=-2.98;
    b.lathe(gold,x,z,.008,[[.146,0],[.146,.025],[.062,.062],[.02,.12],[.02,.918],[.055,.938],[.019,.96]],12);
    b.ball(gold,x,.999,z,.047,.05,.047,8);
    const rope=t=>[x+.97*t,.928-1.8*t*(1-t),z];
    if(i<5) for(let j=0;j<12;j++) b.rod('fabric:#af2430',rope(j/12),rope((j+1)/12),.021,.021,5);
  }
}

export function draw(b,sign) {
  marquetry(b);
  for(const x of [-6.6,-2.32,2.32,6.6]) pier(b,x);
  planter(b); board(b,sign); stand(b,sign);
  b.box(white,1,3.62,3.86,18,.25,8.28);
  for(const s of sides) {
    b.box(cream,1+8.9*s,0,-1,.2,6.7,18); b.box(ink,1+8.78*s,0,-1,.06,.12,18);
    b.box(white,1+6.6*s,3.62,-5.14,4.8,.25,9.72);
    for(let j=0;j<3;j++) {
      const z=-2.8*j-2;
      b.box(cream,1+8.63*s,0,z,.42,3.62,.68); b.box(ink,1+8.62*s,0,z,.49,.12,.76);
      b.box(cream,1+8.59*s,3.49,z,.55,.13,.8);
      for(const x of [6.15,8.25]) b.disc(light,1+x*s,z,3.596,.084,.084,.027,10);
    }
  }
  for(const x of [-4.47,0,4.47,7.99]) {
    for(const s of sides) {
      for(let i=0;i<3;i++) {
        b.box(white,x+s*(1.71+i*.037),3.537+i*.023,3.62,.038,.083-i*.023,5.66);
        b.box(white,x,3.537+i*.023,3.62+s*(2.76+i*.037),3.38,.083-i*.023,.038);
      }
      for(const z of [.32,1.57,3.47,5.61]) b.disc(light,x+s*1.1,z,3.596,.084,.084,.027,12);
    }
    b.box('#746e6a',x,3.589,2.71,.56,.032,.58);
    for(let j=-5;j<=5;j++) b.box(white,x+j*.05,3.573,2.71,.027,.018,.57);
    b.box('#ddd8d1',x,3.593,1.64,.61,.028,.61);
  }
  b.rod(steel,[2.82,3.62,-.09],[2.82,2.78,-.09],.014); b.disc(white,2.82,-.09,2.68,.066,.066,.105);
  b.ball(black,2.82,2.68,-.09,.042);
  b.box(cream,1,0,-9.9,18,6.7,.2); b.box(white,1,6.7,-5.1,8.4,.24,9.8);
  b.box(cream,1,3.23,-8.92,16,1.04,1.82); b.box(ink,1,4.27,-8.92,16,.09,1.82);
  b.box('glass:#adcad1',1,4.36,-8,16,.97,.014); b.box(steel,1,5.33,-8,16,.047,.05);
  b.box(black,8.15,0,-9.76,2.86,3.5,.1);
  b.box(cream,8.15,0,-9.69,1.72,2.43,.1);
  for(const s of sides) b.box('metal:#988a77',8.15+s*.372,0,-9.63,.736,2.32,.04);
  b.box('#a23421',5.9,1.23,-9.65,.18,.23,.13);
  // Cropped view past the booth: diagonal steel skirt and the lowest pendant sprays.
  for(const [k,y,h] of [[steel,-.69,.75],['glass:#8fa4a5',.06,.87],[black,.93,.055],[light,.88,.025]]) {
    b.quad(k,[2.15,y+4.4,-7.65],[8.95,y,-7.65],[8.95,y+h,-7.65],[2.15,y+h+4.4,-7.65]);
  }
  for(let j=0;j<20;j++) {
    const t=j*2.4, x=.93+.47*Math.cos(t), z=-4.5+.52*Math.sin(t), y=3.37+.082*j;
    b.rod(black,[.93,y+.47,-4.5],[x,y,z],.029,.073,5);
    b.disc('glow:#ffd99d',x,z,y-.028,.052,.052,.046,6);
  }
  b.rod(black,[.93,3.74,-4.5],[.93,6.7,-4.5],.038);
}
