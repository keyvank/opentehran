// [x, z, width, finish, number of places along an edge]
const tables = [
  [-2.03,-2.36,1.38,'shell',2], [-1.85,-5.27,1.94,'tin',3],
  [2.02,-1.23,.86,'glass',1], [2.21,-3.66,1.34,'glass',2],
  [-1.84,-10.28,1.94,'oval',2], [-1.93,-12.1,1.71,'sage',2], [-1.8,-14.03,1.91,'tin',2],
  [1.93,-12.06,.87,'glass',1], [1.83,-14,1.61,'oak',2],
];
export const venue = {
  name: 'Platform 9¾ Cafe', fa: 'کافه سکوی نُه سه‌چهارم',
  photos: [
    'https://balad.ir/p/PAYmBUaA1DMk2E/gallery', // poi_photo-3739211, 3739209, 3739207, 3739210, 3739208; review_photo-238635
    'https://balad.ir/p/3twr7auL4epg2b/gallery', // poi_photo-3128360: same framed stag, sconces, table & panelling
  ],
  observed: 'Named Iranshahr, Karim Khan service road listing (35.715099, 51.419780), round 9¾ blade in shop photo. Diagonal checker courtyard, timber bridge with four pennants, paired blue coolers, suspended pots, mixed black chairs. Framed newsprint on black brick, arched mirror, glazed doors. Dining room: fluted dado, gilded frames, clock, mural, ducts, projection unit, chandeliers and suspended tapers.',
  estimated: 'Balad pin is 121 m west of roster. View starts in courtyard; street face not seen. Shop moved to front edge, vestibule and dining room compressed, room connections and hidden sides inferred. Heraldry, prints, mirror, mural and art simplified in original geometry; figures omitted.',
  width: 6.52, depth: 15, entry: .68, eye: [.72,-.16,.058], aim: [-.11,-5.75],
  solids: [
    [-3.19,-7.5,.07,7.5],[3.19,-7.5,.07,7.5],[0,-14.93,3.12,.07],
    [2.88,-1.47,.24,1.35],[-2.94,-2.95,.18,2.9],[-.26,-4.91,.05,.05],
    [-1.78,-7.65,1.34,1.51],[-.65,-5.91,.31,.33],[-.12,-5.87,.2,.2],[2.28,-5.89,.8,.33],
    [2.83,-7.64,.29,1.43],[-.2,-8.7,.26,.46],[2.29,-9.12,.83,.06],[1.91,-9.68,.22,.22],
    ...tables.map(([x,z,w]) => [x,z,w/2+.025,.83]),
  ],
};

export function draw(b, sign) {
  const {sin,cos,PI} = Math, tau=2*PI, both=[-1,1];
  const black='metal:#212228', iron='metal:#434348', grey='metal:#969591', gilt='metal:#c59a53',
    oak='wood:#985d34', pine='wood:#c58c5a', dark='wood:#462a20', brick='brick:#25262b',
    cream='#eee3c5', red='wood:#98252a', glass='glass:#89a2ad', light='glow:#ffdf92';
  const box=(...a)=>b.box(...a), rod=(k,a,c,r=.012,s=r,n=5)=>b.rod(k,a,c,r,s,n);
  const panel=(k,x,y,z,w,h)=>b.quad(k,[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]);
  const side=(k,x,y,z,w,h)=>b.quad(k,[x,y,z-w/2],[x,y,z+w/2],[x,y+h,z+w/2],[x,y+h,z-w/2]);
  function ring(k,x,y,z,r,inner=0,n=32) {
    const p=(a,d)=>[x+d*cos(a*tau/n),y+d*sin(a*tau/n),z];
    for(let i=0;i<n;i++) b.quad(k,p(i,r),p(i+1,r),p(i+1,inner),p(i,inner));
  }
  // Open court, short passage under the timber bridge, and taller room beyond.
  box('stone:#ebe5d7',0,-.12,-7.5,6.52,.12,15);
  for(let i=0;i<10;i++) for(let j=0;j<12;j++) {
    const x=-1.82+.52*i,z=-.26-.52*j;
    b.quad('stone:#24232a',[x-.259,.004,z],[x,.004,z-.259],[x+.259,.004,z],[x,.004,z+.259]);
  }
  b.floor('tile:#af8567',-2.6,-3.12,1.04,6.24,.004);
  b.floor('#2c1f1b',0,-10.55,6.24,8.62,.002);
  for(let i=0;i<39;i++) b.floor([dark,'wood:#58372a','wood:#4d3025'][i%3],-3.04+i*.16,-10.55,.158,8.62,.005);
  for(const s of both) {
    box(oak,s*3.19,0,-3.12,.14,3.9,6.24);
    box(brick,s*3.19,0,-7.7,.14,3.48,2.92);
    box(s<0?'plaster:#3c4042':brick,s*3.19,0,-12.08,.14,3.36,5.84);
    box(black,s*3.08,.01,-3.12,.08,.72,6.24);
  }
  box('plaster:#393c3f',0,0,-14.93,6.24,3.36,.14);
  box('#201f21',0,3.18,-12.01,6.24,.18,5.7);
  box('plaster:#57363b',-1.78,0,-7.7,2.68,2.4,2.92);
  box(dark,0,2.4,-7.24,6.24,1.16,3.84);
  for(let i=0;i<32;i++) b.floor(i%4?oak:pine,-3.02+i*.195,-7.24,.191,3.83,2.394);
  for(let i=0;i<10;i++) box([pine,'wood:#b47b4b',pine,oak][i%4],0,2.4+i*.116,-5.3,6.24,.109,.06);
  for(const s of both) {
    box(dark,s*3.04,2.25,-2.64,.13,.14,5.28);
    for(let i=0;i<17;i++) side(i%3?pine:oak,s*3.108,.73,-.17-i*.31,.305,1.55);
    for(let i=0;i<13;i++) side(i%3?pine:oak,s*3.111,2.394+i*.115,-2.64,5.28,.108);
  }
  for(const z of [-.08,-4.91]) {
    for(const x of z< -1?[-2.97,-.26,2.97]:[-3.04,3.04]) {
      box(iron,x,0,z,.096,2.95,.096); box(grey,x,2.95,z,.096,1.35,.096);
    }
    box(grey,0,4.24,z,6.18,.12,.12);
  }
  for(const x of [-3.03,-.26,3.03]) box(grey,x,4.34,-2.54,.072,.062,5.01);
  // Water coolers and small festoon lights over the two spans.
  for(const x of [-.91,.56]) {
    box('metal:#2c6fa0',x,3.57,-5.62,1.16,.94,1.28);
    box('#cec9b6',x,3.68,-4.957,1.04,.76,.045); panel(iron,x,3.74,-4.93,.94,.64);
    for(let j=0;j<17;j++) panel('#b6b5ad',x,3.76+j*.036,-4.922,.94,.023);
    for(let j=-1;j<2;j++) panel(cream,x+j*.3,3.74,-4.919,.014,.64);
  }
  for(const s of both) for(let j=0;j<9;j++) {
    const p=t=>[-2.99+t*5.98,4.33-(s<0?1.05:.84)*sin(PI*t),-2.46+s*2.35*(2*t-1)];
    const [x,y,z]=p(j/9);
    rod(black,p(j/9),p((j+1)/9),.008,.008,4);
    if(j) {
      rod(black,[x,y,z],[x,y-.068,z],.021,.032);
      b.lathe(j%3?'glow:#ffdb94':'glass:#bca478',x,z,y-.155,[[0,0],[.043,.026],[.041,.057],[.02,.089]],6);
    }
  }
  // Four pointed fabric drops. Raised piping, inset shields and small cut-metal silhouettes.
  const flags=['#ae7439','#186b54','#ae2635','#28517b'], gold='#f5cb73';
  ['Hufflepuff','Slytherin','Gryffindor','Ravenclaw'].forEach((label,i)=>{
    const x=-2.13+1.29*i, k='fabric:'+flags[i], tip=2.14+.025*sin(i*3), edge=i===1?'#c9ccc3':gold;
    const p=(u,v,d=0)=>[x+u,tip+v,-5.14+d-.055*v];
    const q=(c,d,...a)=>b.quad(c,...a.map(([u,v])=>p(u,v,d)));
    const trim=(a,c,r=.008)=>rod(edge,p(...a,.009),p(...c,.009),r,r,4);
    for(const s of both) {
      q(k,0,[0,0],[.386*s,.43],[.407*s,1.44],[0,1.44]);
      trim([0,.075],[.35*s,.467]); trim([.35*s,.467],[.37*s,1.38]);
      trim([0,1.24],[s*.37,1.24],.005);
      q(iron,.012,[0,.5],[s*.262,.64],[s*.294,1.097],[0,1.178]);
      q(i===0?'#d7ad45':flags[i],.018,[0,.54],[s*.228,.673],[s*.25,1.07],[0,1.14]);
      trim([s*.284,1.357],[s*.331,1.293],.009); trim([s*.284,1.293],[s*.331,1.357],.009);
      for (let j=0;j<3;j++) {
        const w=.12+j*.027;
        q(iron,.024,[0,.547+j*.043],[s*w,.645+j*.043],[s*w,.654+j*.043],[0,.554+j*.043]);
      }
      for(let j=0;j<2;j++) {
        const w=.155-.042*j; q(edge,.01,[0,.35-.056*j],[s*w,.35-.056*j],[s*w,.366-.056*j],[0,.366-.056*j]);
      }
    }
    if(i===0) {
      for(let j=0;j<3;j++) q(black,.022,[-.213+j*.098,1.057],[-.15+j*.098,1.07],[.235,.727+j*.083],[.19,.685+j*.083]);
      q('#c9c4b8',.027,[-.19,.751],[-.09,.94],[.137,.891],[.03,.754]);
      q(cream,.03,[-.08,.93],[.054,.967],[.206,.87],[.03,.838]);
      q(black,.034,[.024,.943],[.112,.918],[.21,.861],[.101,.879]);
      for(const s of both) q(black,.031,[s*.064,.825],[s*.118,.791],[s*.14,.705],[s*.082,.741]);
    } else if(i===1) {
      const snake=[[-.09,.65],[.123,.758],[.08,.841],[-.11,.889],[-.125,.995],[-.02,1.049],[.107,1.008],[.166,.951]];
      for(let j=1;j<snake.length;j++) rod(edge,p(...snake[j-1],.049),p(...snake[j],.049),j===1?.005:.028,j===7?.042:.028);
    } else if(i===2) {
      for(let j=0;j<8;j++) {
        const a=j*.392;
        q(j%2?'#8f4028':'#713320',.024+j*.001,[-.04,.89],[-.057,.94],
          [-.049-.167*sin(a),.875+.209*cos(a)],[-.089-.116*sin(a),.846+.154*cos(a)]);
      }
      q('#df884c',.035,[-.1,.785],[.023,1.055],[.126,1.019],[.133,.843]);
      q('#e3984d',.036,[.097,.9],[.094,.995],[.204,.951],[.17,.903]);
      q('#a65832',.036,[-.146,.719],[-.074,.852],[.195,.809],[.179,.75]);
      q(black,.038,[.065,.975],[.046,1],[.098,.997],[.08,.985]);
    } else {
      for(const s of both) for(let j=0;j<5;j++)
        q(j%2?'#d6a86a':'#ae774b',.026+j*.001,[0,.682+.041*j],[s*.093,.733+.047*j],[s*(.154+j*.02),.81+.067*j],[0,.85]);
      q('#d6a86a',.038,[0,.748],[-.074,.983],[.011,1.007],[.09,.932]);
    }
    sign(x,tip+1.333,-5.192,.692,.121,'',label,'transparent',edge,0);
  });

  // Wall gardens, suspended trailing pots and the trees framing the inner doorway.
  const leaf=['#355b2d','#5f7c42','#203f28','#45683c','#78914e'];
  function spray(x,y,z,r,h,n) {
    const phase=39*sin(x*18.6+y*47.3+z*13.9);
    for(let i=0;i<n;i++) {
      const a=i*2.4+phase,l=r*(.808+.19*cos(a*3.3)),u=l*cos(a),v=l*sin(a),t=y+h*(i/n-.4);
      const lift=.151*sin(i*17+phase),tilt=.092*cos(phase+i*1.35);
      b.quad(leaf[(i+Math.floor(Math.abs(phase)))%5],[x,t-.06,z],[x+u*.51-v*.245,t+lift*.48+tilt,z+v*.51+u*.245],
        [x+u,t+lift,z+v],[x+u*.64+v*.224,t+lift*.55-tilt,z+v*.64-u*.224]);
    }
  }
  for(const [x,y,z,n] of [[-2.96,1.32,-2.55,14],[-2.96,3.03,-3.85,7],[2.96,1.43,-4.52,7],[-1.88,1.29,-6.12,7]]) {
    const back=x===-1.88;
    box('#28412b',x,y-.53,z,back?2.36:.256,1.09,back?.18:n*.32);
    for(let i=0;i<n;i++) for(let j=0;j<4;j++) {
      const d=(i-(n-1)/2)*.32;
      spray(back?x+d:x*.958,y-.44+j*.297,back?z+.1:z+d,.23,.31,11);
    }
  }
  for(let j=0;j<10;j++) {
    const x=-2.82+j*.22,y=1.76+.03*cos(j);
    b.lathe(iron,x,-5.75,y,[[0,0],[.068,0],[.092,.15],[.104,.163]],7);
    for(const s of both) rod(grey,[x+s*.083,y+.14,-5.75],[x,2.4,-5.75],.003,.003,4);
    spray(x,y+.187,-5.75,.181,.35,17);
    spray(x+.05*cos(j),y+.394,-5.75,.112,.206,7);
  }
  for(const [x,z] of [[-.12,-5.87],[1.87,-5.81],[2.61,-6.03],[-2.78,-.5]]) {
    b.lathe('#74695c',x,z,0,[[.139,0],[.21,.36],[.23,.41],[.18,.418]],9);
    rod(dark,[x,.28,z],[x,1.68,z],.039,.016);
    for(let j=0;j<6;j++) spray(x+.094*sin(j*4),.866+j*.222,z,.359,.64,26);
  }
  box('#deddd6',-.65,0,-5.91,.49,1.32,.46);
  panel(iron,-.65,1.186,-5.674,.415,.088); panel('#1e3674',-.65,.985,-5.672,.103,.155);
  for(let j=0;j<4;j++) panel(grey,-.65,1.196+j*.019,-5.67,.411,.006);

  // Merchandise display seen beside the suspended 9¾ roundel.
  box(brick,2.99,0,-1.46,.24,2.41,2.63);
  for(const y of [.04,.87,1.31,1.78,2.36]) box(y===2.36?red:black,2.92,y,-1.46,.39,.057,2.66);
  for(let j=0;j<7;j++) box(j%3?black:red,2.831,.03,-.16-.431*j,.295,2.34,j%3?.025:.063);
  for(let j=0;j<12;j++) {
    const z=-.263-.215*j,k=flags[(j+1)%4],y=.28+.101*sin(j);
    side('fabric:'+k,2.654,y,z,.198,.936-y);
    b.floor('fabric:'+k,2.71,z,.117,.198,.936);
    for(let i=0;i<4;i++) side(j%2?gold:cream,2.65,y+.042+.031*i,z,.2,.012);
    for(let i=0;i<2;i++) {
      const h=.93+.45*i;
      box(i?k:pine,2.802,h,z,.14,.299,.192); side(i?cream:dark,2.726,h+.085,z,.149,.158);
      for(let m=0;m<3;m++) side(i?dark:cream,2.723,h+.131+m*.031,z,.092+.03*cos(m*j),.008);
    }
    side(j%2?red:dark,2.75,1.856,z,.202,.42); side(cream,2.745,1.984,z,.14,.165);
  }
  box(black,2.35,2.26,-.16,1.02,.035,.038);
  rod(black,[1.99,1.93,-.16],[1.99,2.26,-.16],.016);
  rod(red,[1.99,1.86,-.18],[1.99,1.86,-.136],.338,.338,36);
  ring('#551f24',1.99,1.86,-.181,.338); ring(gilt,1.99,1.86,-.184,.321,.313);
  ring('#551f24',1.99,1.86,-.131,.338); ring(gilt,1.99,1.86,-.124,.322,.316);
  ring(cream,1.99,1.86,-.12,.233);
  sign(1.99,1.86,-.112,.417,.352,'','9¾','transparent','#231819',0);
  sign(1.99,2.12,-.107,.369,.073,'','PLATFORM','transparent',cream,0);

  // Under the bridge: black-framed newsprint and strapped plank chests, opposite the mirror.
  for(let i=0;i<9;i++) for(let j=0;j<4;j++) {
    const z=-6.435-.314*i,y=.59+.43*j+.044*cos(i*7+j),h=.322+.035*cos(i-j),w=h*.685;
    box(black,3.088,y,z,.055,h,w); side((j+i)%2?'#b69965':'#c7af84',3.055,y+.02,z,w-.034,h-.04);
    side(dark,3.05,y+h-.075,z,w-.059,.024);
    if((i+j)%3) side(dark,3.05,y+h*.38,z+.03*sin(i*j),w*.4,h*.3);
    else for(let a=0;a<3;a++) side('#433022',3.048,y+.129+a*.039,z,w*.64+.014*sin(a+i),.026);
    for(let a=0;a<4;a++) side('#725943',3.051,y+.046+a*.018,z,w-.06,.008);
  }
  for(let i=0;i<3;i++) {
    const z=-6.773-i*.93;
    box(oak,2.85,.012,z,.5,.416,.91);
    for(const s of both) box(gilt,2.847,.015,z+s*.404,.517,.428,.02);
    for(let j=-3;j<=3;j++) side(dark,2.594,.022,z+.1*j,.005,.4);
  }
  box(oak,-.425,.01,-7.62,.063,1.045,2.72);
  for(let i=0;i<=14;i++) {
    const p=t=>[-.346,1.55+.58*sin(PI*t/14),-7.5+.58*cos(PI*t/14)],a=p(i),c=p(i+1);
    if(i<14) {
      rod(black,a,c,.026);
      b.quad('metal:#696c68',[-.359,.03,a[2]],[-.359,.03,c[2]],[-.359,c[1],c[2]],[-.359,a[1],a[2]]);
    }
    if(i%14===0) rod(black,a,[-.346,.01,a[2]],.026);
  }
  for(const [x,w] of [[-.26,.36],[2.295,1.65]]) {
    box(glass,x,0,-9.099,w,2.35,.022);
    for(const s of both) box(black,x+s*(w/2-.022),0,-9.099,.044,2.397,.068);
    for(const y of [.025,1.07,2.061,2.31]) box(black,x,y,-9.099,w,.038,.049);
  }
  for(const [x,z] of [[2.88,-6.57],[2.88,-8.84],[-2.87,-5.41]]) {
    const s=x>0?1:-1;
    box(black,x+s*.13,1.91,z,.23,.034,.033);
    b.lathe(black,x,z,1.777,[[0,0],[.126,.077],[.108,.337],[0,.42]],5);
    b.lathe('glow:#fff3ce',x,z,1.86,[[.127,0],[.114,.246]],5);
    for(let i=0;i<5;i++) {
      const a=i*tau/5;
      rod(black,[x+.128*cos(a),1.85,z+.128*sin(a)],[x+.117*cos(a),2.112,z+.117*sin(a)],.009,.009,4);
    }
  }

  // Mixed seats: tapered steel legs, rolled backs, timber spindles and moulded shells.
  for(const [x,z,w,style,count] of tables) {
    const oval=style==='oval', shiny=style==='glass', timber=oval||style==='sage'||style==='oak';
    const frame=timber?dark:black;
    for(const s of both) for(const t of both) {
      const u=x+s*w*(oval?.302:.438),v=z+t*(oval?.25:.309);
      rod(frame,[u,0,v],[u,.758,v],oval?.049:.021,oval?.064:.026,oval?7:4);
    }
    if(oval) b.disc(dark,x,z,.737,w/2,.459,.048,26);
    else {
      box(frame,x,.708,z,w,.049,.79);
      box(shiny?glass:timber?oak:'wood:#785339',x,.76,z,w-.025,.019,.76);
    }
    if(!shiny) { box(cream,x,.79,z-.183,.12,.094,.048); box(black,x,.785,z-.18,.14,.062,.066); }
    for(const s of both) for(let j=0;j<count;j++) {
      const u=x+(j-(count-1)/2)*w/count, v=z+.568*s;
      const k=style==='sage'?'wood:#87816a':timber?dark:z< -13&&j===1&&s>0?red:black;
      const p=(a,h,c)=>[u+a,h,v+c*s];
      for(const a of both) for(const c of both) rod(k,p(a*.203,.01,c*.2),p(a*.154,.451,c*.146),.016,.031,4);
      box(k,u,.426,v,.396,.043,.382);
      if(timber) {
        for(const a of [-.18,-.052,0,.052,.18]) rod(k,p(a,.443,.156),p(a,.901,.225),.016,.019,4);
        for(const y of [.786,.852]) box(k,u,y,v+s*.218,.408,.051,.035);
      } else {
        const shell=style==='shell', arc=t=>p(.22*cos(PI*t/6),.83+.042*sin(PI*t/6),.232*sin(PI*t/6));
        for(let i=0;i<6;i++) {
          const a=arc(i),c=arc(i+1);
          if(shell) b.quad(k,p(.84*(a[0]-u),.44,.14),p(.84*(c[0]-u),.44,.14),c,a);
          else rod(k,a,c,.02,.02,4);
        }
        if(!shell) {
          for(const d of both) rod(k,p(.157*d,.446,-.06),arc(d>0?0:6),.015,.017,4);
          b.quad(k,p(-.058,.44,.173),p(.058,.44,.173),p(.089,.87,.222),p(-.089,.87,.222));
        }
      }
    }
  }

  // Rear dining room. Ribbed wainscot, clock, mural colour fields and brass stag.
  box('wood:#3f3933',-3.088,0,-11.99,.062,1.044,5.65);
  box('wood:#3f3933',-1.62,0,-14.823,2.99,1.044,.062);
  for(let i=0;i<139;i++) side('#282423',-3.052,.014,-9.21-i*.04,.009,1.017);
  for(let i=0;i<72;i++) panel('#282423',-3.07+.04*i,.014,-14.79,.009,1.017);
  for(const [r,k] of [[.433,gilt],[.41,'#c9b991'],[.273,dark],[.24,gilt]]) ring(k,-1.71,2.198,-14.796-r*.07,r);
  for(const s of both) for(const t of both) ring(dark,-1.71+s*.088,2.198+t*.088,-14.8,.081,.069,14);
  ring(gilt,-1.71,2.198,-14.739,.04,0,10);
  for(let i=0;i<12;i++) {
    const p=r=>[-1.71+sin(PI*i/6)*r,2.198+cos(PI*i/6)*r,-14.765];
    rod(dark,p(.295),p(.384),.014,.014,4);
    if(i===10||i===2) rod(black,p(0),p(i===10?.242:.352),.016,.009);
  }
  panel('#405d65',1.32,.011,-14.836,2.65,3.126);
  for(let i=0;i<24;i++) {
    const x=.062+i*.109;
    for(let j=0;j<3;j++) {
      const k=[['#275077','#42849b','#264756'],['#638898','#deb2a2','#5a9ec2'],['#52758e','#81b7b0','#6290ae']][j][i<6?0:i<17?1:2];
      const p=(u,v)=>[x+u,v,-14.832+.005*j];
      const y=[.012,.616+.67*cos(i*.42),1.82+.337*sin(i*.46)][j];
      const h=[1.93,2.49+.367*sin(i),3.12][j];
      b.quad(k,p(-.054,Math.max(y,.01)),p(.054,Math.max(.01,y+.31*sin(i))),p(.054,h-.087),p(-.054,h));
    }
  }
  for(let i=0;i<68;i++) {
    const angle=i*2.39,x=1.12+.099*Math.sqrt(i)*cos(angle),y=1.8+.122*Math.sqrt(i)*sin(angle);
    const p=(u,v)=>[x+u,y+v,-14.816+.00063*i];
    b.quad(['#bd826d','#997468','#ce987d','#e9bb94','#cd8e83'][i%5],p(-.082,-.183),p(.133,-.088),p(.092,.161),p(-.109,.121));
  }
  // Red-trimmed opening in the brick, and the long dark red rug beneath the glass table.
  box(red,3.077,.01,-14.035,.069,2.458,1.092);
  side(black,3.033,.035,-14.035,.944,1.982);
  side('#582526',3.029,2.068,-14.035,.936,.18);
  for(let i=0;i<14;i++) {
    const p=(j,h)=>[3.027,2.309+h*sin(j*PI/14),-14.035+.45*cos(j*PI/14)];
    b.quad(black,p(i,0),p(i+1,0),p(i+1,.148),p(i,.148));
  }
  for(const [i,k] of ['#502729','#936a44','#411e23','#945a44','#4d2223'].entries())
    b.floor('fabric:'+k,1.682,-12.102,2.082-.113*i,3.346-.113*i,.009+.0018*i);
  for(const s of both) for(let j=0;j<16;j++) {
    const x=1.682+.914*s,z=-10.743-j*.181;
    b.quad('#815142',[x-.037,.019,z],[x,.019,z-.064],[x+.037,.019,z],[x,.019,z+.064]);
  }
  for(const [z,y,w,h] of [[-10.12,2.12,1.23,.89],[-10.12,1.26,1.22,.72],[-11.47,1.57,.96,1.39],[-12.75,2.25,.95,.71],[-12.75,1.24,.73,.77],[-14,1.68,.94,1.28]]) {
    box(dark,-3.079,y,z,.082,h,w);
    for(const [d,k] of [[.025,gilt],[.064,dark],[.09,gilt],[.106,y===1.24?'metal:#716c62':'#433633']])
      side(k,-3.037+d*.2,y+d,z,w-2*d,h-2*d);
    if(z!==-14 && y!==1.24) for(let j=0;j<15;j++) {
      const u=z+(j-7)*(w-.26)/15,top=y+.116+(h-.254)*(.6+.22*sin(j*.46)+.085*cos(j*z));
      side(['#5e3d2c','#735140','#493429'][j%3],-3.011,y+.114,u,(w-.26)/15,top-y-.115);
    }
  }
  rod(gilt,[-3.012,2.057,-14],[-2.835,2.331,-14],.087,.116,8);
  rod(gilt,[-2.84,2.343,-14],[-2.668,2.204,-14],.112,.049,8);
  for(const s of both) {
    const p=(d,y)=>[-2.856,y,-14+s*d];
    rod(gilt,p(.02,2.368),p(.24,2.606),.028,.018);
    for(const d of [.128,.232]) rod(gilt,p(d,2.36+d),p(d+.026,2.747),.018,.003);
  }
  for(const z of [-10.822,-12.087,-13.351,-14.62]) for(const y of [1.721,2.57]) {
    rod(gilt,[-3.116,y,z],[-2.976,y-.031,z],.04,.017);
    rod(gilt,[-2.976,y-.031,z],[-2.976,y+.077,z],.013,.028);
    b.lathe(light,-2.976,z,y+.077,[[0,0],[.034,.041],[0,.119]],6);
  }
  for(const [x,z,y] of [[-2.56,-14.04,.78],[2.382,-14,.78],[-.164,-8.628,1.033]]) {
    if(y>1) {
      b.disc(oak,x,z,1.002,.224,.224,.03,14);
      for(const s of both) rod(black,[x,0,z+s*.19],[x,1.002,z+s*.19],.015);
    }
    b.lathe(gilt,x,z,y,[[.077,0],[.074,.023],[.019,.063],[.017,.292]],8);
    b.lathe(light,x,z,y+.284,[[0,0],[.164,0],[.097,.217],[0,.217]],10);
  }
  b.lathe(cream,1.91,-9.68,0,[[.138,0],[.21,.35],[.222,.398],[0,.398]],10);
  for(let i=0;i<7;i++) rod('#425632',[1.91,.35,-9.68],[1.91+.123*cos(i*4),1.17+.144*i,-9.68+.112*sin(i*4)],.05,.029);
  // Exposed black trunking, pendant projector, five-arm chandeliers, unlit suspended tapers.
  rod(black,[.041,2.988,-9.18],[.041,2.988,-14.83],.112,.112,10);
  for(const z of [-10.83,-13.836]) {
    rod(black,[.043,2.988,z],[-1.56,2.988,z],.091,.091,10);
    rod(black,[-1.56,3.04,z],[-1.56,2.831,z],.103,.127,10);
    b.disc(iron,-1.56,z,2.821,.125,.125,.013,12);
  }
  box(grey,-.602,2.851,-11.64,.036,.33,.041); box(cream,-.602,2.772,-11.64,.278,.091,.226);
  rod(iron,[-.532,2.817,-11.65],[-.532,2.817,-11.508],.049,.034);
  for(const z of [-10.374,-13.271]) {
    const x=.998;
    b.lathe(gilt,x,z,2.323,[[0,0],[.096,.116],[.046,.241],[.081,.317],[.014,.393],[.009,.8],[.062,.852]],9);
    for(let i=0;i<5;i++) {
      const p=(r,h)=>[x+r*cos(tau*i/5),h,z+r*sin(tau*i/5)], [u,,v]=p(.302,0);
      rod(gilt,p(.034,2.479),p(.177,2.416),.018);
      rod(gilt,p(.177,2.416),p(.283,2.444),.018);
      rod(gilt,p(.283,2.444),p(.302,2.559),.012,.03);
      b.lathe(gilt,u,v,2.537,[[.028,0],[.086,.034],[.093,.064]],8);
      b.lathe('glow:#fff2ba',u,v,2.598,[[.068,0],[.058,.103],[.079,.126],[0,.132]],8);
    }
  }
  for(let i=0;i<18;i++) {
    const x=2.05+.227*(i%4),z=-10.89-i*.176,y=2.36+.212*cos(i*5);
    rod(cream,[x,y,z],[x,y+.294,z],.014,.011);
  }
}
