// Black Box Art Center, Mohajer alley. The courtyard view looks back towards the street.
const deckTables = [-2.84, 0.05], courtTables = [-2.59, 0.11];
export const venue = {
  name: 'BlackBox Cafe', fa: 'کافه بلک باکس',
  photos: [
    'https://balad.ir/p/4UoRNdQW0qJLbF/gallery', // 1063472, 1063471 entrance; 990850, 990848 court
    'https://www.cafeyab.com/guide/black-box', // blackbo-1 (bookshop), blackbox-artcenter-77130522… (hall)
  ],
  observed: 'Balad pin 7 m from BlackBox Cafe on Mohajer, Iranshahr, Tehran; plaque and @blackbox_artcenter match CafeYab’s No. 30 listing. Peach stone portal, black shutter and slatted gate. Two tiers of courtyard seating, teal rail and hanging geraniums, grey duct, globe pendants, green transoms, brick beyond, pressed metal chairs, tree lights and red parasols.',
  estimated: 'Dimensions and connection between street, gallery hall and court inferred. Compressed to a level route beside the stairs. Upper rooms, including the bookshop, omitted. CafeYab pin farther west; used matching street and art center account for hall detail. Approximate planting, print colors and extent of rear beds.',
  width: 9, depth: 14.4, entry: 1.37, eye: [0.18, -9.94, -0.085], aim: [-1.27, -5.13],
  solids: [
    [-4.42,-7.2,.08,7.2], [4.42,-7.2,.08,7.2], [0,-14.32,4.34,.08],
    [-1.84,-.38,2.5,.38], [3.29,-.38,1.21,.38], [4,-1.54,.34,.46],
    [-1.83,-1.87,2.5,1.18], [-.85,-4.045,3.49,1.195], [2.1,-5.42,.55,.24],
    ...courtTables.map(x => [x,-6.27,1.12,.99]),
    [1.73,-9.52,.87,.96], [1.82,-11.54,1.14,.55], [-2.69,-11.14,1.11,1.01],
    [0,-13.57,4.34,.67],
  ],
};

const ink = 'metal:#202124', green = 'metal:#2c554d', warm = 'glow:#fff3ce', walnut = 'wood:#90553a';
const { sin, cos, PI } = Math;
const both = [-1, 1];
function street(b, sign) {
  const box = b.box.bind(b), pink = 'stone:#d8aa8a', cream = 'stone:#d5c9b5', slate = 'metal:#303941';
  // Shallow roll-up door, scored stone reveals, fixed right leaf and a folded-back left one.
  box(cream,-2.39,0,-.37,3.95,4.12,.54);
  box(cream,3.63,0,-.37,1.46,4.12,.54);
  box(pink,.073,0,-.407,1.012,2.61,.57);
  box(pink,2.76,0,-.407,.41,2.61,.57);
  box(pink,1.57,2.26,-.407,1.98,.35,.57);
  box(slate,1.28,2.61,-.354,3.41,1.51,.54);
  for (let i=0;i<5;i++) box(ink,-.384+.829*i,2.9,-.08,.021,1.22,.025);
  for (const x of [-.24,.32,2.77]) box('stone:#b1a79a',x,0,-.11,x>1?.39:.54,.16,.036);
  for (const [x,w] of [[.08,.99],[2.76,.39]]) for (let i=1;i<=3;i++)
    box('#b38f78',x,.15+.62*i,-.12,w,.005,.006);
  box(ink,-2.43,0,-.082,3.57,1.8,.05);
  for (let i=0;i<32;i++) box('metal:#343331',-2.43,.056*i,-.044,3.54,.051,.035);
  box(cream,1.58,-.012,-.351,2,.023,.7);
  box(slate,1.58,2.19,-.584,2,.07,.14);
  box(ink,2.315,0,-.6,.47,2.19,.06);
  box(ink,.62,0,-1.04,.061,2.19,1);
  for (let i=0;i<37;i++) {
    box(slate,2.315,.059*i,-.555,.47,i===15?.057:.041,.038);
    box(slate,.66,.059*i,-1.04,.036,.041,1);
  }
  box(slate,3.69,1.09,-.08,1.18,1.78,.061);
  for (let i=0;i<14;i++) box(ink,3.13+.086*i,1.09,-.03,.021,1.78,.034);
  box('metal:#8c8a7b',2.535,1.32,-.34,.046,.277,.158);
  for (let i=0;i<10;i++) box(i<4?'#eee5d5':ink,2.509,1.343+i*.025,-.34,.009,.013,.124);
  box(ink,2.507,1.43,-.34,.016,.047,.128);
  for (let i=0;i<3;i++) box('metal:#74736d',2.5,1.341+i*.024,-.298,.012,.014,.028);
  box(ink,1.28,2.56,.35,3.76,.11,1.05);
  box(cream,1.28,2.64,.35,3.77,.27,1.07);
  b.disc(ink,1.38,.35,2.51,.115,.115,.06,14);
  box('metal:#aaa48f',-.48,2.24,-.056,.3,.45,.109);
  for (let i=0;i<3;i++) box(ink,-.48,2.51+.025*i,-.001,.17,.008,.002);
  const pipe = (r,...p) => p.slice(1).forEach((a,i)=>b.rod(ink,p[i],a,r,r,8));
  pipe(.026,[2.995,0,-.049],[2.995,2.24,-.049],[3.07,2.32,-.049],[3.07,3.11,-.049]);
  pipe(.018,[-4.36,2.65,-.048],[-1.13,2.65,-.048],[-.87,2.19,-.048],[-.48,2.13,-.048],[-.48,2.3,-.048]);
  pipe(.027,[-.77,3.32,-.05],[-.77,2.79,-.05],[-.69,2.79,.93],[3.21,2.79,.93],[3.21,2.79,-.062]);
  pipe(.009,[.32,2.13,-.046],[.5,2.22,-.046],[.51,2.59,-.046]);
  for (const y of [.42,.89,1.34,1.59,2.13]) b.disc(ink,2.995,-.049,y,.045,.045,.054,8);

  // Draw the folded line monogram and square stencil lettering at both scales.
  box(ink,.065,1.39,-.07,.821,.941,.103);
  box('metal:#393d39',.065,1.406,-.016,.791,.911,.006);
  function mark(x,y,s,z,k) {
    // Each digit pair is a point on the lettering grid. The emblem uses a taller grid.
    const stroke = (u,v,t,w,path,h=t) => {
      for (const line of path.split(' ')) for (let i=2;i<line.length;i+=2) {
        const px=j=>x+s*(u+t*line[j]), py=j=>y+s*(v-h*line[j+1]);
        const a=px(i-2), c=px(i), d=py(i-2), e=py(i), r=w*s*t/Math.hypot(c-a,e-d)/2;
        const dx=(c-a)*r, dy=(e-d)*r;
        b.quad(k,[a-dx+dy,d-dy-dx,z],[c+dx+dy,e+dy-dx,z],[c+dx-dy,e+dy+dx,z],[a-dx-dy,d-dy+dx,z]);
      }
    };
    const type={B:'0080890900 2585',L:'000989',A:'09008089 2565',C:'80000989',K:'000980 4489',O:'0080890900',X:'0089 0980',R:'0900808525 3589',T:'0080 4049',E:'80000989 0565',N:'09008089'};
    const text=(u,v,t,str)=>[...str].forEach((ch,i)=>stroke(u+10.5*t*i,v,t,1.25,type[ch],1.13*t));
    stroke(0,0,.031,.51,'0240824402 2163 44488682 6367 450749 2647',.041);
    stroke(0,-.246,.031,.51,'054381854705 4347 6266 2445',.041);
    stroke(.155,-.3075,.0155,1,'0021 4061');
    if (s>1) {
      text(-.292,-.614,.0091,'BLACK'); text(.226,-.614,.0091,'BOX');
      return;
    }
    text(.306,-.216,.0063,'BLACK'); text(.306,-.314,.0063,'BOX');
    text(.516,-.331,.00189,'ART'); text(.516,-.369,.00189,'CENTER');
    stroke(.144,-.613,.01,.24,'0999 09021130415202 5259 0454 0656 0858 1418 3438 9399 7393 6170817361');
    stroke(.303,-.613,.01,.24,'09008089 0383 0686 0888 1013 2023 4356 1618 2628 3446');
    stroke(.448,-.613,.01,.24,'0080850500 0709898707 2729 4749 6769 071627364756677687');
  }
  mark(-.22,2.255,.94,-.01,'#f1e7bf');
  mark(-2.688,1.667,2.04,-.022,'#b67e5c');
  sign(.08,1.468,-.008,.36,.027,'موسسه و آموزشگاه فرهنگی هنری سیمرغ آسمان خیال','','transparent','#e6dec6',0);
  sign(.08,1.441,-.008,.15,.02,'شماره ثبت ۳۴۱۶۹','','transparent','#e6dec6',0);
}

// Folded steel Tolix chairs: pressed leg aprons, solid tapered back and continuous curved rail.
function chair(b,x,z,a,k,y=0,ply=false) {
  const p=(u,v,w)=>[x+cos(a)*u+sin(a)*w,y+v,z+cos(a)*w-sin(a)*u];
  const rail=(u,v,r=.014)=>b.rod(ply?ink:k,u,v,r,r,5);
  for (const s of both) for (const t of both) {
    const foot=p(.215*s,.014,.21*t), top=p(.158*s,.435,.149*t);
    b.rod(ply?ink:k,foot,top,.016,ply?.018:.047,5);
    if (!ply) {
      for (const flip of both) {
        const q=(u,v,w)=>flip>0?p(s*u,v,t*w):p(s*w,v,t*u);
        const edge=[[.205,.01],[.139,.284],[.082,.37],[.003,.404]];
        for(let i=1;i<4;i++) {
          const [u,v]=edge[i-1],[r,h]=edge[i];
          b.quad(k,q(u,v,.212-v*.09),q(r,h,.212-h*.09),q(r,.432,.188),q(u,.432,.188));
        }
      }
    }
  }
  const pan=ply?walnut:k;
  for(const s of both) {
    b.quad(pan,p(-.194,.45,.19*s),p(.194,.45,.19*s),p(.194,.42,.19*s),p(-.194,.42,.19*s));
    b.quad(pan,p(.194*s,.45,-.19),p(.194*s,.45,.19),p(.194*s,.42,.19),p(.194*s,.42,-.19));
    rail(p(.17*s,.441,.098),p(.214*s,.762,.093));
    rail(p(.214*s,.762,.093),p(.173*s,.788,.193));
    rail(p(.173*s,.788,.193),p(.086*s,.793,.239));
  }
  b.quad(pan,p(-.194,.45,.19),p(.194,.45,.19),p(.194,.45,-.19),p(-.194,.45,-.19));
  rail(p(-.086,.793,.239),p(.086,.793,.239));
  const panel=(w,h,r)=>b.quad(h,p(-w,.79,.238+r),p(w,.79,.238+r),p(w*.62,ply?.63:.45,.178+r),p(-w*.62,ply?.63:.45,.178+r));
  panel(ply?.165:.106,pan,0);
  if (!ply) {
    for (const s of both) rail(p(.051*s,.49,.19),p(.084*s,.755,.239),.005);
    rail(p(-.084,.755,.239),p(.084,.755,.239),.005);
  }
}

function table(b,x,z,high=false,end=true) {
  const y=high?1.02:0, leg=high?walnut:ink, d=high?.77:1.04;
  b.box('stone:#34302d',x,y+.742,z,1.27,.047,d);
  for (const s of both) {
    for (const t of both) b.rod(leg,[x+.589*s,y,z+(d/2-.048)*t],[x+(high?.46:.589)*s,y+.75,z+(d/2-(high?.153:.048))*t],.021,.031,high?7:4);
    if (!high) b.box(ink,x+s*.589,.132,z,.032,.031,d-.072);
    chair(b,x+s*.881,z+.06*s,s*1.52,high?walnut:'metal:#514d49',y,high);
  }
  if (end && !high) chair(b,x+.086,z-.794,PI+.115,x<0?'metal:#a25e43':'metal:#958376');
  const u=x-.21,v=z-.12;
  b.disc(ink,u,v,y+.79,.127,.127,.013,12);
  b.lathe('#ece4d7',u,v,y+.803,[[.032,0],[.051,.06],[.045,.06],[.043,.05]],10);
  b.disc('#603522',u,v,y+.85,.044,.044,.004,10);
  if (x<0) {
    b.lathe('metal:#264a34',x+.286,z+.051,y+.79,[[.041,0],[.041,.158],[.018,.186],[.017,.237]],9);
    b.disc('#ece3c4',x+.286,z+.051,y+.817,.042,.042,.095,9);
    b.disc('#f3e7d9',x+.286,z+.051,y+1.021,.02,.02,.015,8);
  } else {
    b.box('#b99173',x+.31,y+.792,z+.07,.175,.028,.23);
    b.box('#522d28',x+.31,y+.819,z+.07,.179,.006,.235);
  }
}

function planter(b,x,z,w,d,y,flowers) {
  b.box('metal:#2a2826',x,y,z,w,.144,d);
  b.box('metal:#3a3832',x,y+.132,z,w+.023,.025,d+.024);
  b.box('#38271d',x,y+.151,z,w-.025,.01,d-.023);
  for(let i=1;i<11;i++) b.box('metal:#403c35',x+w*(i/11-.5),y+.008,z-d/2,.014,.121,.011);
  for(let i=0;i<48;i++) {
    const a=2.4*i,u=x+sin(7*i)*w*.46,v=z+cos(i*13)*d*.42, h=y+.168+.095*(1+sin(i*4));
    const leaf=(f,r,l)=>[u+sin(a)*f+cos(a)*r,l,v+cos(a)*f-sin(a)*r];
    b.quad(['#647538','#788747','#455630'][i%3],leaf(0,0,y+.144),leaf(.053,.038,h),leaf(.131,0,h-.024),leaf(.063,-.029,h+.024));
    if (flowers && i%10===1) {
      b.rod('#516328',[u,y+.14,v],[u,h+.084,v],.004,.003,4);
      b.ball(i%4===1?'#bd252f':'#e34236',u,h+.081,v,.047,.042,.044,5);
    }
  }
}

export function draw(b,sign) {
  const box=b.box.bind(b), wall='plaster:#494646', paving='stone:#534d49', duct='metal:#79736d';
  box(paving,0,-.16,-7.2,9,.16,14.4);
  for(let i=1;i<30;i++) b.floor('#807870',0,-i*.48,8.75,.009,.002);
  for(let i=-9;i<=9;i++) b.floor('#807870',i*.48,-7.2,.009,14.36,.003);
  for (const s of both) box(wall,4.42*s,0,-7.2,.16,3.93,14.4);
  box(wall,0,0,-14.32,8.68,3.93,.16);
  box(ink,0,3.93,-3.427,9,.2,6.52);
  street(b,sign);

  // Gallery passage with recessed prints on charcoal, cove and ribbed radiator.
  box('wood:#583d31',2.425,-.01,-2.957,3.83,.019,4.575);
  box(wall,3.403,2.9,-2.545,1.875,.14,3.79);
  box(warm,4.22,2.86,-2.545,.025,.048,3.78);
  for(let i=0;i<5;i++) {
    const z=-1.108-.687*i, y=1.23+.32*sin(4*i);
    box(ink,4.312,y,z,.055,.722,.53);
    box('#e0c3ad',4.276,y+.027,z,.02,.67,.49);
    box(['#773b2d',ink,'#63625e'][i%3],4.258,y+.085,z,.02,.541,.438);
    box(i%2?'#bc8b6e':'#402729',4.24,y+.13,z+.065,.02,.435,.047);
  }
  for(let i=0;i<24;i++) box(ink,4.246,.105,-2.44-i*.037,.159,.52,.028);
  chair(b,4.01,-1.61,PI/2,'metal:#3d5148');

  // Raised verandah, basement grille, granite stair and narrow teal balusters.
  box('concrete:#635d57',-1.9,0,-1.81,4.86,1.02,2.35);
  box('concrete:#766b62',-1.39,0,-4.09,5.9,1,2.2);
  box(paving,-1.39,1,-4.09,5.903,.02,2.208);
  for(let i=0;i<5;i++) b.floor('#827469',-1.39,-3.15-i*.48,5.88,.008,1.022);
  for(let i=0;i<12;i++) b.floor('#827469',-4.1+i*.48,-4.09,.008,2.19,1.023);
  box(ink,-1.39,.045,-5.202,5.83,.548,.02);
  for(let i=0;i<4;i++) box(green,-1.39,.141+i*.144,-5.223,5.82,.017,.024);
  for(let i=0;i<12;i++) box(ink,-4.28+i*.526,.04,-5.245,.025,.555,.025);
  box(paving,2.08,0,-3.548,1.04,1.02,1.116);
  for(let i=0;i<5;i++) box(paving,2.08,0,-4.258-i*.305,1.04,.85-i*.17,.305);
  for(let i=0;i<6;i++) box('stone:#776f66',2.08,.998-i*.17,-4.1-i*.305,1.04,.022,.03);
  b.rod(green,[1.585,2.01,-3.69],[1.585,.869,-5.605],.025);
  for(let i=0;i<13;i++) b.rod(green,[1.585,.12,-3.69-i*.159],[1.585,2.008-i*.095,-3.69-i*.159],.013);
  box(green,-1.396,1.325,-5.185,5.856,.018,.025);
  for(let i=0;i<29;i++) {
    const x=-4.23+i*.197;
    for (const s of both) box(green,x+.021*s,.985,-5.187,.012,.611,.024);
    box(green,x,1.592,-5.187,.054,.013,.024);
  }
  [-3.61,-2.15,-.55,.823].forEach((x,i)=>planter(b,x,-5.28,.63,.168,1.155,i%2===0));
  planter(b,1.26,-4.66,.333,.33,1.02,true);

  // Three reveals, the red twelve-up print, ceiling trunk with rolled joints.
  box('brick:#ad6342',-1.9,1,-.726,4.86,2.93,.165);
  box('brick:#97563e',.472,1,-1.766,.116,2.93,2.01);
  box(wall,1.544,1,-2.92,2.122,2.93,.136);
  box(wall,3.47,2.843,-2.92,1.75,1.087,.136);
  box(wall,-.878,3.606,-3.02,6.925,.321,.101);
  for (const [x,w] of [[-4.225,.23],[-1.66,.7],[.196,.98]]) box(wall,x,1,-3.03,w,2.93,.144);
  for(const [x,w,n] of [[-3.055,2.11,3],[-.804,1.019,1],[1.12,.86,1]]) {
    box('glass:#e2c6a4',x,1.03,-3.04,w,2.57,.026);
    for(const y of [1.02,3.17,3.57]) box(green,x,y,-3.061,w,.051,.102);
    for(let i=0;i<=n;i++) box(green,x-w/2+w*i/n,1.02,-3.061,.049,i%n?2.16:2.55,.107);
    box(warm,x,3.475,-2.657,w,.058,.103);
  }
  box(ink,.223,2.16,-3.148,.697,1.23,.086);
  box('#f6dfbd',.223,2.264,-3.2,.593,.726,.018);
  for(let i=0;i<12;i++) {
    const x=.071+.151*(i%3),y=2.318+.154*Math.floor(i/3);
    box(i%2?'#c73c28':'#ac261c',x,y,-3.217,.138,.14,.012);
    box('#ec9654',x+.021*sin(i),y+.041,-3.227,.061,.071,.011);
  }
  const pipe=(a,c,r,k=duct)=>b.rod(k,a,c,r,r,14);
  pipe([2.58,3.524,-3.35],[-3.833,3.524,-3.35],.189);
  pipe([-3.788,3.524,-3.35],[-4.108,3.524,-3.667],.19);
  pipe([-4.108,3.524,-3.623],[-4.108,3.524,-6.602],.189);
  pipe([-4.108,3.524,-6.453],[-4.108,3.908,-6.493],.189);
  pipe([2.43,3.524,-3.35],[2.43,3.93,-3.35],.189);
  for(const z of [-3.35,-6.48]) b.ball(duct,z===-3.35?2.45:-4.108,3.524,z,.19);
  for(let i=0;i<8;i++) pipe([2.278-.858*i,3.524,-3.35],[2.306-.858*i,3.524,-3.35],.201);
  for(let i=0;i<4;i++) pipe([-4.108,3.524,-4.01-i*.83],[-4.108,3.524,-3.98-i*.83],.201);
  pipe([1.64,3.727,-4.477],[-4.112,3.727,-4.477],.078,ink);
  box(duct,-1.199,3.823,-4.55,5.66,.08,.314);
  for(const x of [-3.61,-2.037,-.352,1.015]) {
    box(duct,x,3.628,-4.672,.023,.31,.019);
    box(duct,x,3.62,-4.467,.028,.021,.432);
  }
  for(const [x,y,z] of [[.195,3.33,-4.43],[-2.8,3.156,-4.45],[-2.48,2.953,-2.56],[-.49,3.01,-1.601]]) {
    b.rod(ink,[x,3.936,z],[x,y,z],.007);
    b.ball(warm,x,y,z,.143);
  }
  for (const x of deckTables) table(b,x,-4.101,true);
  for (const x of courtTables) table(b,x,-6.285);

  // Low stone garden beds, trunk lights and polygonal canvas sunshades.
  for(const [x,z,w,d] of [[1.73,-9.52,1.74,1.92],[0,-13.57,8.68,1.34]]) {
    box('concrete:#675c50',x,0,z,w,.314,d);
    box('stone:#cbbfac',x,.314,z,w+.024,.049,d+.024);
    box('#392f22',x,.36,z,w-.33,.013,d-.33);
    for(let i=0;i<w*26;i++) {
      const u=x+(w/2-.268)*sin(2.4*i),v=z+(d/2-.277)*cos(i*4.2);
      b.quad(i%2?'#455633':'#59632c',[u,.365,v],[u+.064,.473,v+.08],[u-.113,.55+.127*sin(i),v-.112],[u-.067,.406,v+.006]);
    }
  }
  for (const [x,z] of [[1.42,-8.86],[2.156,-9.56],[-3.35,-13.53],[-1.29,-13.78],[-.37,-13.25],[2.56,-13.6]]) {
    b.rod('wood:#a38b73',[x,.36,z],[x-.192,4.42,z],.118,.052,8);
    b.rod('wood:#85735e',[x-.1,2.03,z],[x+.57,4.11,z+.17],.064,.018,6);
    for(let i=0;i<7;i++) {
      const u=x-.035-.022*i+.116*sin(3*i),v=z+.116*cos(3*i);
      b.rod(ink,[u,.94+.44*i,v],[x-.03-.022*i+.116*sin(3*i-3),.5+.44*i,z+.116*cos(3*i-3)],.004,.004,4);
      b.disc(warm,u,v,.924+.44*i,.035,.035,.064,6);
      b.ball(i%2?'#415632':'#596438',x+.59*sin(i),3.893+.51*cos(i*3),Math.max(-13.85,z+.44*cos(i)),.623,.436,.527,5);
    }
  }
  for(const [x,z] of [[-2.69,-11.14],[1.82,-11.54]]) {
    table(b,x,z,false,x<0);
    b.rod(ink,[x,0,z],[x,2.81,z],.027);
    b.lathe('fabric:#9f4b39',x,z,2.161,[[1.54,0],[1.54,.15],[.046,.599]],8);
    for(let i=0;i<8;i++) b.rod(walnut,[x,2.747,z],[x+cos(i*PI/4)*1.54,2.295,z+sin(i*PI/4)*1.54],.014,.01,4);
  }
  b.lathe('fabric:#dfaa90',1.12,-8.92,1.251,[[.188,0],[.121,.67],[.038,1.388]],9);
  b.rod(ink,[1.12,.36,-8.92],[1.12,2.686,-8.92],.023);
  for(let i=0;i<9;i++){
    const rib=(r,h)=>[1.12+r*sin(i*2*PI/9),h,-8.92+r*cos(i*2*PI/9)];
    b.rod('fabric:#b25447',rib(.187,1.25),rib(.04,2.63),.017,.006,4);
  }
  // Cables span the tree bed and run along the courtyard wall above the red reel.
  for(const [x,z,u,v] of [[-4.34,-10.51,-3.35,-13.53],[-3.35,-13.53,2.56,-13.6],[2.56,-13.6,2.156,-9.56],[2.156,-9.56,4.34,-8.32]]) {
    const point=t=>[x+t*(u-x),3.164-.204*sin(t*PI),z+t*(v-z)];
    for(let i=0;i<7;i++){
      const p=point(i/7);
      b.rod(ink,p,point((i+1)/7),.009,.009,4);
      if(i) b.disc(warm,p[0],p[2],p[1]-.061,.028,.028,.063,7);
    }
  }
  b.rod('metal:#aa4225',[-4.34,1.425,-11.89],[-4.15,1.425,-11.89],.275,.275,16);
  b.ball('metal:#bd5032',-4.15,1.425,-11.89,.025,.278,.278,12);
  b.rod(ink,[-4.13,1.425,-11.89],[-4.123,1.425,-11.89],.062,.062,12);
}
