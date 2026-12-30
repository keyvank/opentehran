// Safir Hotel, Momayez St., Iranshahr. +x is the narrow bay at the end of the hotel.
const X = 3.1, sides = [-1, 1], { cos, sin, PI } = Math;
export const venue = {
  name: 'Tandoor Indian Restaurant', fa: 'رستوران هندی تندور',
  photos: ['https://balad.ir/p/4v5q1Ks2CQMKyk/gallery'], // poi_photo-3080104, 3080102, 1950071, 1236893–1236883, 1236881
  observed: 'Tandoor on Momayez off S Mofatteh, Tehran, 10 m from pin. Safir fascia and identical peacock relief in the two street views. Copper vines, round arch and split stairs; ribbed passage, crowned brass figure, carved pier and corbels, red banquettes, white and navy linens, timber bar, glass to parasol court.',
  estimated: 'Red Café Restaurant Tandoor lettering from the close view rather than the older gold script. Scaled from arch and chairs. Left turn from hotel stairs to dining passage inferred; stairs scenic. Shortened upper frontage, seating rows and courtyard; simplified carvings and wall art.',
  width: 10.4, depth: 14.9, entry: X, eye: [1.52, 7.85, .225], aim: [2.91, -.18],
  solids: [[0,-14.6,5.2,.3],[-1.71,-.35,3.49,.35],[4.81,-.35,.39,.35],
    [-3.44,-2.69,1.76,2.06],[3.38,-3.81,1.7,1.23],[0,-5.84,.51,.46],
    [0,-8.46,.51,.51],[0,-10.48,.91,.74],[-4.03,-6.07,1.04,1.22],
    [-3.99,-9.41,1.08,2.09],[3.99,-8.34,1.08,3.16],
    ...sides.flatMap(s=>[[s*5.12,-7.45,.08,7.45],[X+s*1.11,-.39,.24,.31],
      [s*3.61,-11.94,1.43,.08],[s*3.04,-13.23,1.08,.7]])],
};

const iron='metal:#282329', bronze='metal:#976335', gold='metal:#deb068', copper='metal:#ed925a',
  teak='wood:#552e1e', oak='wood:#8b5233', ebony='wood:#271919', ruby='fabric:#872c30',
  ivory='fabric:#fff7e6', blue='fabric:#162e63', red='fabric:#cf2537', light='glow:#fff1bd';

// A chased line with variable half-widths. Also used for the pointed chair rails.
function stroke(b, key, z, pts) {
  let l, r;
  pts.forEach(([x,y,w],i)=>{
    const [u,v]=pts[i-1]||pts[i], [a,c]=pts[i+1]||pts[i], k=w/Math.hypot(a-u,c-v);
    const p=[x+(v-c)*k,y+(a-u)*k,z], q=[x-(v-c)*k,y-(a-u)*k,z];
    if(i) b.quad(key,l,r,q,p);
    l=p; r=q;
  });
}

function peacock(b, sign) {
  // 4.2 x 4.02 m triptych. Layout on a 5 mm grid, measured down from top left.
  const relief=(m,z,points,s=1)=>stroke(b,m,z,points.map(([x,y,w])=>[X+s*(x-420)/200,7.24-y/200,w/200]));
  b.box('metal:#4e4642',X,3.2,-.33,4.2,4.06,.38);
  for(const x of [1.04,2.43,3.94,5.16]) b.box('#302b29',x,3.22,-.136,.012,4.02,.01);
  for(const [x,y,w] of [[X,4.9,4.15],[1.6,4.07,1.15],[3.1,3.54,3.54]]) b.box('#2c2321',x,y,-.132,w,.012,.012);
  for(const s of sides) {
    relief(bronze,-.12,[[12,21,1],[74,36,13],[130,36,14],[185,27,6],[207,15,1]],s);
    relief(copper,-.11,[[121,23,2],[124,44,10],[131,69,25],[144,91,5],[160,91,1]],s);
    relief(bronze,-.12,[[56,100,1],[47,117,6],[28,116,7],[20,102,7],[29,82,6],[58,79,2],[78,88,3],[97,119,5]],s);
    relief(copper,-.114,[[190,145,2],[165,113,6],[142,106,7],[111,116,5],[96,142,7],[93,178,15],[112,222,10],[159,252,4]],s);
    relief(bronze,-.103,[[185,131,3],[166,162,10],[138,160,6],[128,149,3],[148,153,2]],s);
    relief(copper,-.107,[[68,161,1],[51,151,3],[40,165,3],[51,182,4],[101,199,5],[124,221,17],[152,244,16],[138,266,5],[98,288,6],[65,295,4],[42,281,3],[47,261,2],[76,252,1]],s);
    relief(bronze,-.116,[[23,333,1],[62,351,7],[139,336,27],[174,339,23],[138,374,11],[124,405,5],[148,430,4],[169,434,1]],s);
    relief(copper,-.106,[[5,467,1],[44,470,5],[72,452,12],[100,424,23],[120,400,16],[134,393,1]],s);
    relief(bronze,-.118,[[163,433,1],[130,447,5],[115,484,12],[92,489,6],[62,503,3],[38,486,1]],s);
    // Low contrast embossed scrolls on the tier above the drip edge.
    for(let i=0;i<2;i++) stroke(b,'metal:#685956',-.205,[[1.04,8+i,.01],[1.3,8.24+i,.085],[1.7,8.28+i,.05],
      [2.22,7.98+i,.08],[2.65,7.92+i,.04],[2.84,8.06+i,.028],[2.65,8.2+i,.05],[2.52,8.1+i,.01]].map(([x,y,w])=>[X+s*(x-X),y,w]));
  }
  const fan=[[420,21,14],[420,35,102],[420,64,173],[420,116,227],[420,178,252],[420,251,267],[420,328,263],
    [420,394,244],[420,457,209],[420,495,158],[420,518,86],[420,546,71],[420,566,88],[420,607,88],[420,613,18]];
  relief('#261d16',-.097,fan.map(([x,y,w])=>[x,y+5,w+4]));
  relief('metal:#247466',-.079,fan);
  // Four uneven rings of ocelli; orient each plume towards the neck.
  for(const [u,v] of [[176,197],[195,135],[232,88],[282,55],[345,40],[408,33],[468,35],[528,46],[588,75],[631,111],[658,165],[677,222],[679,281],[672,345],[655,405],[627,460],[579,491],[270,485],[220,442],[184,386],[171,322],[172,256],
    [244,230],[275,142],[350,99],[441,96],[514,111],[586,161],[616,250],[607,346],[560,436],[521,471],[332,462],[285,424],[245,336],
    [306,283],[311,211],[357,169],[439,164],[509,179],[558,225],[557,302],[538,382],[494,425],[365,411],[315,361],[345,297],[388,239],[431,232],[494,255],[515,311],[502,356],[354,347]]) {
    const a=Math.atan2(v-346,u-426), plume=(m,z,profile)=>relief(m,z,profile.map(([t,h,w])=>[u+t*cos(a)-h*sin(a),v+t*sin(a)+h*cos(a),w]));
    plume('#488c75',-.074,[[-64,4,1],[-32,-1,6],[-8,2,22],[10,0,20],[19,0,2]]);
    plume('metal:#a27245',-.069,[[-28,0,1],[-6,0,19],[9,0,17],[17,0,3]]);
    plume('metal:#ffae73',-.061,[[-18,0,1],[-3,0,13],[8,0,12],[14,0,3]]);
    plume('#3f6177',-.054,[[-9,0,1],[0,1,7],[6,0,5],[7,0,1]]);
  }
  for(const s of sides) {
    const foot=X+s*.21;
    b.rod(bronze,[X+s*.125,4.8,.009],[foot,4.37,.022],.095,.025);
    for(const k of sides) b.rod(gold,[foot,4.38,.023],[foot+k*.18,4.27,.05],.045,.009);
    for(let i=0;i<6;i++) b.ball('metal:#996535',X+s*(.164-.004*(i-3)**2),5.24+i*.085,.018,.091,.069,.061,6);
  }
  b.ball('metal:#b38148',X+.024,4.93,.035,.267,.277,.139,12);
  b.lathe('metal:#bd8b52',X+.065,.099,5.01,[[.17,0],[.083,.24],[.055,.44],[.073,.58]],10,.54);
  b.ball(gold,X+.063,5.59,.099,.085,.081,.078);
  b.rod(bronze,[X+.1,5.58,.126],[X+.195,5.55,.14],.032,.003);
  b.ball('#261c16',X+.103,5.607,.164,.015,.017,.009,6);
  for(let i=-2;i<=2;i++){
    const x=X-.006+i*.063;
    b.rod(gold,[X+.047,5.635,.095],[x,5.88,.085],.009,.006,5);
    b.ball(gold,x,5.898,.085,.032,.052,.025,5);
  }
  for(const [x,y,w,t] of [[1.76,4.29,1.05,'Café'],[X,3.771,3.96,'Restaurant Tandoor']])
    sign(x,y,-.066,w,.54,'',t,'transparent','#eb3844',0);
}

// Soffit, spandrels, and raised casing, from a half section (centre to jamb).
function arch(b,x,z,d,h,profile,key) {
  for(const s of sides) for(let i=1;i<profile.length;i++) {
    const [u,v]=profile[i-1],[a,c]=profile[i], p=x+s*u,q=x+s*a;
    b.quad(key,[p,v,z],[q,c,z],[q,h,z],[p,h,z]);
    b.quad(key,[p,v,z-d],[q,c,z-d],[q,h,z-d],[p,h,z-d]);
    b.quad(ebony,[p,v,z],[q,c,z],[q,c,z-d],[p,v,z-d]);
    b.quad(iron,[p,v,z+.013],[q,c,z+.013],[q,c+.058,z+.013],[p,v+.058,z+.013]);
  }
}

function frontage(b,sign) {
  const stone='stone:#39302c', silver='metal:#cfc8ba';
  b.box('stone:#403938',0,3.17,-2.78,10.4,6.21,4.56);
  b.box('metal:#544c49',X,7.47,-.37,4.2,1.91,.3);
  for(const [y,h,d] of [[3.13,.09,.46],[7.2,.08,.51],[7.28,.19,.3],[7.47,.043,.66],[8.46,.015,.32]])
    b.box(iron,X,y,-.5+d/2,4.2,h,d);
  peacock(b,sign);
  // Hotel curtain wall and its shallow pitched apron over the bilingual strip.
  b.box('metal:#31374a',-2.1,2.94,-.411,6.2,6.44,.201);
  b.box('glass:#7b90a3',-2.1,3.26,-.292,6.18,6.1,.013);
  b.box(iron,-2.1,2.68,-.272,6.19,.386,.402);
  b.box('metal:#211f23',-2.1,0,-.415,6.2,2.68,.37);
  for(const y of [2.657,3.045,4.72,6.32,7.93]) b.box(silver,-2.1,y,y<3.1?-.056:-.26,6.2,.048,.077);
  for(let i=0;i<=6;i++){
    const x=-5.17+1.022*i;
    b.box(silver,x,3.31,-.259,.044,6.06,.064);
    b.rod(silver,[x,3.08,-.021],[x,3.38,-.264],.024,.019,5);
    b.box(silver,x,2.7,-.053,i%2?.014:.036,.36,.065);
    b.box(iron,x,0,-.166,.055,2.65,.156);
    if(i===6) continue;
    b.quad(i%2?'metal:#626e80':'metal:#748192',[x,3.08,-.04],[x+1.022,3.08,-.04],[x+1.022,3.38,-.265],[x,3.38,-.265]);
    for(let j=0;j<7;j++) b.box('metal:#3a3639',x+.123+j*.129,.15,-.201,.017,1.9,.05);
    for(const s of sides) stroke(b,'metal:#51474a',-.14,[[0,2.1],[.3,2.28],[.39,2.47],[.28,2.59],[.11,2.53],[.09,2.39],[.21,2.39]].map(([u,y])=>[x+.51+s*u,y,.026]));
  }
  for(const [x,fa,en] of [[-.06,'هتل سفیر',''],[-2.1,'رستوران هندی',''],[-4.15,'','HOTEL SAFIR']])
    sign(x,2.873,-.01,2,.358,fa,en,'transparent','#fffdf2',0);
  const arc=Array.from({length:13},(_,i)=>[1.32*sin(i*PI/24),1.755+1.29*cos(i*PI/24)]);
  arch(b,X,-.234,.43,3.16,arc,stone);
  arch(b,X,-2.59,.21,3.17,arc.map(([x,y])=>[x,y-.17]),teak);
  for(const s of sides){
    const x=X+s*1.71, pot=X+s*1.11;
    b.box(stone,x,0,-.456,.78,3.15,.442);
    b.box(iron,x,0,-.445,.779,.432,.51);
    b.box(iron,X+s*1.35,0,-.222,.063,1.82,.094);
    b.box(teak,x,0,-2.695,.78,3.17,.205);
    for(let i=0;i<12;i++)
      b.rod(iron,[X+s*arc[i][0],arc[i][1],-.228],[X+s*arc[i+1][0],arc[i+1][1],-.228],.046,.046,6);
    const vine=(m,pts)=>stroke(b,m,m===gold?-.18:m===bronze?-.19:-.184,pts.map(([u,y,w])=>[x+s*u,y,w]));
    vine(copper,Array.from({length:27},(_,i)=>[.087+.103*sin(i*.842),.46+.094*i,.033-i*.00066]));
    for(let i=0;i<7;i++){
      const t=i%2?-1:1, y=.55+i*.316;
      vine(i%2?copper:gold,[[.07,y,.008],[.07+.122*t,y+.072,.034],[.07+.18*t,y+.17,.006]]);
    }
    vine(bronze,[[-.32,2.24,.006],[-.194,2.7,.029],[-.222,2.96,.053],[-.36,3.059,.024],[-.56,2.94,.014],[-.59,2.81,.005]]);
    vine(copper,[[-.29,2.45,.009],[-.397,2.78,.036],[-.51,2.918,.02],[-.67,2.95,.046],[-.993,3.095,.003]]);
    for(const k of sides) for(const y of [.46,.547,.634]) vine(gold,[[.068,y,.019],[.068+k*.12,y+.062,.031],[.068+k*.211,y+.077,.003]]);
    b.lathe('metal:#b5844a',pot,-.328,.009,[[.128,0],[.11,.043],[.204,.414],[.22,.437],[.219,.49],[.177,.49]],12);
    b.disc(ebony,pot,-.328,.441,.186,.186,.03,10);
    for(let j=0;j<20;j++){
      const a=j*2.399,y=.49+.17*(j/20),p=[pot,y,-.328], q=t=>[pot+.24*cos(a+t),y+.074,-.328+.21*sin(a+t)];
      b.quad(j<10?'#374d28':j%2?'#9f1029':'#d11a24',p,q(-.29),[pot+.286*cos(a),y+.039,-.328+.258*sin(a)],q(.29));
    }
  }
  b.rod(iron,[4.87,2.48,-.237],[4.87,2.8,-.157],.038,.063);
  b.ball('glow:#fff4e5',4.87,2.948,-.16,.144,.151,.144,12);
  b.lathe(iron,4.87,-.16,2.739,[[.048,0],[.056,.058],[.109,.11]],10);
  b.rod(iron,[1.382,.02,-.091],[1.382,3.165,-.091],.042);
  b.rod(iron,[.991,3.165,-.091],[1.382,3.165,-.091],.044);
  b.ball('metal:#464448',1.227,2.286,-.143,.184,.186,.116);
  b.ball(iron,1.227,2.286,-.055,.129,.125,.042,8);
}

function lantern(b,x,z,h=2.11) {
  b.rod(iron,[x,h+.29,z],[x,2.9,z],.007,.007,4);
  b.lathe(gold,x,z,h,[[.083,0],[.083,.054],[.073,.238],[.088,.24],[.085,.29],[.014,.317]],8);
  b.disc(light,x,z,h+.052,.09,.09,.19,8);
  for(let i=0;i<8;i++){
    const u=x+.073*cos(i*PI/4), v=z+.073*sin(i*PI/4);
    b.rod(gold,[u,h,v],[u,h-.059,v],.019,.005,3);
  }
}

function passage(b) {
  b.box(teak,-3.36,0,-2.675,3.36,3.14,4.15);
  b.box(teak,4.73,0,-2.753,.62,3.14,4.15);
  b.box(teak,1.773,0,-3.704,.186,3.14,2.21);
  b.box(ebony,3.36,0,-4.92,3.36,3.16,.22);
  b.box(teak,X,1.49,-4.775,2.603,1.642,.065);
  for(let i=0;i<8;i++) b.box(oak,X,1.58+.185*i,-4.731,2.61,.016,.018);
  b.ball(light,X-.25,2.521,-4.701,.092,.084,.085,8);
  b.box('stone:#352f2d',0,3.144,-2.613,10.06,.052,4.236);
  // The white tread fronts read as two stacks of stripes through the second arch.
  for(let i=0;i<10;i++){
    b.box('stone:#c1a37c',X,.15*i,-2.911-i*.196,2.622,.15,.201);
    b.box(ebony,X,.15*i+.142,-2.812-i*.196,2.625,.039,.037);
  }
  b.box(oak,X-.25,0,-3.83,.285,1.585,2.019);
  for(const s of sides) b.box(ebony,X-.25+s*.166,0,-3.82,.045,1.678,2.06);
  b.lathe(bronze,X-.25,-2.777,.01,[[.16,0],[.16,.1],[.077,.15],[.086,1.19],[.119,1.31],[.091,1.54]],8,.58);
  b.ball(gold,X-.25,1.61,-2.777,.108);
  for(const x of [X,0]) b.disc(light,x,-1.568,3.113,.206,.206,.04,12);
  for(const s of sides) for(let j=0;j<49;j++){
    const x=s*1.677,y=.055*j;
    b.quad(j%4?'#36170d':'#b6824b',[x,y,-2.65],[x,y,-4.745],[x,y+.009,-4.745],[x,y+.009,-2.65]);
  }
  arch(b,0,-4.51,.224,2.921,[[0,2.821],[.45,2.591],[1.15,2.41],[1.455,2.31],[1.615,2.15],[1.68,1.848]],ebony);
}

// Crown, cheek planes, heavy lids and layered collars of the brass figure in the passage.
function figure(b) {
  const z=-5.78, brass='metal:#ad7337', shade='metal:#573019';
  b.box(ebony,0,0,z,.862,.224,.68);
  b.lathe(brass,0,z,.206,[[.338,0],[.397,.33],[.43,.57],[.315,.73],[.2,.807],[.184,1.1]],12,.69);
  b.lathe(brass,0,z,1.019,[[.083,0],[.21,.08],[.296,.29],[.315,.63],[.28,.813]],14,.91);
  for(const s of sides){
    b.ball(shade,s*.272,1.296,z-.057,.08,.381,.137,8);
    b.ball(gold,s*.306,1.311,z+.102,.047,.094,.035,6);
    b.ball(shade,s*.117,1.459,z+.24,.078,.017,.024,7);
    stroke(b,shade,z+.283,[[s*.035,1.52,.012],[s*.12,1.556,.02],[s*.192,1.52,.004]]);
    b.rod(gold,[s*.22,1.067,z+.014],[s*.333,.72,z+.148],.052,.066);
  }
  b.rod(brass,[0,1.526,z+.246],[0,1.309,z+.302],.028,.051,7);
  b.ball(shade,0,1.217,z+.22,.093,.027,.026,8);
  for(const [y,r] of [[.64,.383],[.716,.339],[.833,.284],[.935,.25],[1.702,.342],[1.784,.354],[1.97,.349],[2.329,.257]])
    b.lathe(gold,0,z,y,[[r-.027,0],[r,.021],[r-.009,.061]],12,.892);
  b.lathe(brass,0,z,1.752,[[.33,0],[.344,.213],[.264,.268],[.308,.415],[.24,.583],[.144,.627],[.048,.865]],12,.91);
  for(let i=-3;i<=3;i++) b.ball(i===0?gold:bronze,.33*sin(.413*i),1.909,z+.305*cos(.413*i),.063,.093,.047,6);
  for(let i=-3;i<=3;i++) b.ball(brass,.216*sin(.595*i),2.176,z+.19*cos(.595*i),.093,.174,.098,5);
  b.ball(gold,0,.681,z+.331,.081,.099,.038,7);
}

function chair(b,x,z,s,outside=false) {
  const back=x+s*.203;
  for(const t of sides){
    b.box(ebony,x-s*.18,0,z+t*.195,.041,.44,.041);
    b.box(ebony,back,0,z+t*.195,.045,.953,.045);
    if(!outside) b.rod(ebony,[back,.948,z+t*.195],[back,1.036,z+t*.195],.038,.004,5);
  }
  b.box(ebony,x,.391,z,.462,.035,.43);
  b.box(ruby,x,.427,z,.417,.072,.401);
  if(outside) b.box('wood:#382b28',back,.554,z,.055,.404,.431);
  else {
    b.box(ebony,back,.179,z,.025,.028,.39);
    for(const t of sides) b.quad(ebony,[back,.842,z+.199*t],[back,.907,z+.199*t],[back,.955,z],[back,.879,z]);
  }
}

function diningTable(b,x,z,side) {
  b.box(ebony,x,0,z,.129,.739,.194);
  b.box(ivory,x,.711,z,.93,.062,1.466);
  b.floor(blue,x,z,.936,1.47,.775);
  for(const s of sides) {
    // Outer cloth corners and the contrasting, triangular overhang of the topper.
    for(const t of sides){
      const u=x+.465*s, v=z+.733*t;
      b.quad(ivory,[u,.77,v],[x,.77,v],[x,.514,v+t*.043],[u+s*.044,.33,v+t*.05]);
      b.quad(ivory,[u,.77,v],[u,.77,z],[u+s*.042,.541,z],[u+s*.044,.33,v+t*.05]);
      b.quad('#fff9ec',[u,.779,v],[x+s*.2,.779,v],[u,.779,v-t*.26],[u,.779,v-t*.14]);
      b.quad(blue,[u+.003*s,.779,v-.26*t],[u+.003*s,.779,z],[u+.058*s,.421,z],[u+.011*s,.697,v-.356*t]);
      if(s!==side) chair(b,x+s*.667,z+t*.351,s);
      const a=x+s*.282,c=z+t*.354;
      b.disc('#fff6de',a,c,.781,.123,.123,.014,9);
      b.lathe(red,a,c,.796,[[.061,0],[.084,.062],[.046,.151]],6,.79);
      for(const k of sides){
        b.quad(k<0?'#971733':'#f04552',[a-.056,.82,c],[a,.878,c+.087*k],[a+.044,.991,c+.066*k],[a+.047,.908,c]);
        b.floor('metal:#c6bbb1',a,c+k*.147,.19,.018,.784);
      }
      b.lathe('glass:#cfe7fa',a-s*.15,c+s*.154,.78,[[.042,0],[.006,.014],[.006,.07],[.049,.101],[.042,.16]],5);
    }
  }
  b.lathe('#fff5df',x,z,.779,[[.056,0],[.074,.07],[.054,.129]],7);
  for(let i=0;i<7;i++) b.rod('#577231',[x,.881,z],[x+.094*cos(i*3),1.055-.014*i,z+.097*sin(i*3)],.025,.004,4);
}

function bar(b) {
  b.box(teak,-4.05,0,-6.11,1.93,.954,2.273);
  b.box('stone:#dbaf7e',-4.05,.954,-6.113,2.037,.091,2.366);
  for(let i=0;i<15;i++){
    const m=i%3?oak:teak;
    b.box(m,-3.067,0,-7.166+i*.15,.051+.014*sin(3*i),.954,.145);
    if(i<12) b.box(m,-4.94+i*.16,0,-7.262,.147,.954,.056);
  }
  for(const y of [.137,.836,2.128]){
    b.box(teak,-3.046,y,-6.131,.144,y>2?.431:.104,2.349);
    b.box(oak,-4.079,y,-7.274,1.934,y>2?.43:.103,.131);
  }
  b.box('glow:#81d6e8',-4.98,1.245,-6.082,.041,.88,2.114);
  b.box(teak,-3.18,1.036,-7.136,.123,1.177,.122);
  b.box(iron,-3.315,1.19,-5.408,.076,.316,.48);
  b.box(iron,-3.303,1.042,-5.408,.101,.161,.066);
  for(let i=0;i<6;i++) b.lathe('glass:#d7f0f3',-3.226,-5.907-i*.136,1.926,[[.048,0],[.052,.074],[.007,.106],[.009,.199]],6);
  // Tapered bark and cut log ends on the bar lintel.
  b.rod(teak,[-4.87,2.474,-7.314],[-3.29,2.076,-7.352],.07,.197);
  for(let i=0;i<3;i++) b.ball(oak,-3.774+i*.182,2.372,-7.402,.12,.143,.093,6);
}

function room(b) {
  b.box('plaster:#e8d9bd',0,2.925,-8.367,10.4,.221,7.292);
  for(const s of sides) {
    for(const n of [0,.28]){
      b.box(ebony,s*(4.41-n),2.884,-8.438,.07,.043,6.777-2*n);
      b.box(ebony,0,2.884,-8.438+s*(3.348-n),8.74-2*n,.043,.07);
    }
    b.box(ebony,s*4.953,2.73,-8.325,.178,.194,7.2);
    const z=s===1?-8.333:-9.405, d=s===1?6.269:4.178;
    b.box(ruby,s*4.729,.121,z,.603,.37,d);
    b.box('fabric:#7b2125',s*4.92,.449,z,.208,.667,d);
    for(let i=0;i<d/.176-1;i++) b.quad('#661723',[s*4.81,.511,z+d/2-i*.176],[s*4.81,1.09,z+d/2-i*.176],
      [s*4.81,1.09,z+d/2-i*.176-.013],[s*4.81,.511,z+d/2-i*.176-.013]);
    for(const a of s===1?[-6.19,-8.315,-10.438]:[-8.315,-10.438]) diningTable(b,s*3.93,a,s);
  }
  for(const z of [-6.19,-8.315,-10.438]) {
    b.box('stone:#8f7053',4.925,1.07,z,.226,1.703,.579);
    b.quad('stone:#bba47a',[4.8,2.113,z+.315],[4.8,2.113,z-.315],[4.382,2.717,z-.36],[4.382,2.717,z+.36]);
    for(const y of [1.525,1.616,2.038]) b.box(bronze,4.797,y,z,.063,.042,.589);
    lantern(b,4.201,z);
  }
  for(const z of [-7.255,-9.376]) {
    b.box('wood:#9c4529',5.01,1.849,z,.08,.23,.927);
    for(let i=0;i<9;i++) b.quad(teak,[4.965,1.881,z-.43+.097*i],[4.965,1.937,z-.39+.097*i],
      [4.965,2.022,z-.35+.097*i],[4.965,1.967,z-.402+.097*i]);
  }
  b.box(oak,-4.995,1.245,-9.418,.085,1.394,4.121);
  b.box('fabric:#9f7647',-4.943,1.294,-9.418,.033,1.283,4.03);
  for(let i=0;i<21;i++){
    const z=-11.238+i*.182;
    b.quad(i%3?'#7d4927':'#be9453',[-4.922,1.395,z],[-4.922,1.395,z+.19],
      [-4.922,2.011+.26*sin(i),z+.142],[-4.922,2.1+.225*sin(i),z+.046]);
  }
  for(const z of [-8.315,-10.438]) lantern(b,-3.877,z);
  // Carved square pier with horizontal bands, red runner and deep scalloped capital.
  b.box(ebony,0,0,-8.46,.747,.772,.76);
  b.box(red,0,.759,-8.46,.949,.045,.953);
  b.box('stone:#884c37',0,.81,-8.46,.636,1.781,.634);
  for(const s of sides) {
    b.quad(red,[-.464,.788,-8.46+s*.48],[.464,.788,-8.46+s*.48],[.014,.404,-8.46+s*.496],[-.014,.404,-8.46+s*.496]);
    for(let j=0;j<5;j++){
      const a=.177*(j-2);
      b.rod(ebony,[a,2.654,-8.46+s*.504],[a,2.428,-8.46+s*.504],.109,.021,5);
      b.rod(ebony,[s*.504,2.654,-8.46+a],[s*.504,2.428,-8.46+a],.109,.021,5);
      for(const y of [1.052,1.544,1.875,2.096,2.317]) {
        const face=(u,v,d)=>[a*.746+u,y+v,-8.46+s*d], flank=(u,v,d)=>[s*d,y+v,-8.46+a*.746+u];
        for(const pt of [face,flank]) {
          b.quad('stone:#b57151',pt(-.066,.042,.32),pt(0,.042,.374),pt(0,-.085,.357),pt(-.038,-.045,.32));
          b.quad('stone:#743922',pt(0,.042,.374),pt(.066,.042,.32),pt(.038,-.045,.32),pt(0,-.085,.357));
        }
      }
    }
  }
  for(const y of [.805,1.113,1.17,1.632,1.702,1.932,2.147,2.376]) b.box('stone:#724332',0,y,-8.46,.693,.056,.693);
  b.box('glow:#ec7547',0,2.576,-8.46,.892,.038,.892);
  b.box(ebony,0,2.609,-8.46,1.145,.32,1.145);
  diningTable(b,0,-10.48,0);
  bar(b);
}

function court(b,sign) {
  const plane='stone:#b9aa94', green='fabric:#305735';
  b.box('stone:#4d3b31',0,0,-14.776,10.4,3.126,.248);
  b.box(plane,0,0,-14.463,10.13,.321,.383);
  b.box('glow:#fff7d4',0,.233,-14.258,10.13,.042,.04);
  for(let i=0;i<29;i++){
    const x=-4.747+i*.334;
    const h=1.675+.585*sin(17*i),u=x+.112*cos(i);
    b.rod(teak,[x,.303,-14.52],[u,h,-14.543],.046,.012,5);
    b.lathe(i%3?green:'#45602f',u,-14.511,h-.883,[[.048,0],[.277,.336],[.215,.835],[.064,1.028]],6,.71);
    for(let j=0;j<9;j++){
      const a=2.4*j+i*1.842,y=h-.062*j-.099;
      b.quad(j%3?'#467039':'#7b963e',[u,y-.16,-14.421],[u+.18*cos(a-.57),y+.052,-14.303],
        [u+.244*cos(a),y+.213*sin(a),-14.247],[u+.18*cos(a+.57),y-.045,-14.32]);
    }
  }
  b.box('metal:#8a5129',0,2.125,-14.211,3.315,.462,.129);
  sign(0,2.351,-14.141,3.276,.456,'','TANDOOR CAFE','transparent','#ffd5bf',0);
  for(const s of sides) {
    for(const x of [2.241,4.932]) b.box(ebony,x*s,0,-11.944,.112,2.79,.138);
    b.box('glass:#bde3dc',3.595*s,0,-11.936,2.688,2.59,.015);
    arch(b,s*3.595,-11.858,.144,2.936,[[0,2.632],[.437,2.44],[.986,2.375],[1.235,2.23],[1.351,2.014]],teak);
    const x=s*3.04,z=-13.21;
    b.box(plane,x,.734,z,1.004,.045,1.258);
    b.box(iron,x,0,z,.113,.739,.113);
    for(const t of sides){
      chair(b,x+t*.682,z,t,true);
      b.floor(iron,x+t*.286,z,.34,.526,.783);
    }
    b.rod(iron,[x,.779,z],[x,2.575,z],.026);
    for(let j=0;j<8;j++){
      const edge=k=>[x+1.204*cos(k*PI/4),2.134,z+1.204*sin(k*PI/4)];
      const hub=k=>[x+.017*cos(k*PI/4),2.61,z+.017*sin(k*PI/4)];
      b.quad('fabric:#e3c696',edge(j),edge(j+1),hub(j+1),hub(j));
      b.rod(iron,[x,2.574,z],edge(j),.014,.011,4);
    }
  }
  arch(b,0,-11.858,.144,2.936,[[0,2.792],[.514,2.6],[1.542,2.488],[1.917,2.387],[2.248,2.079]],teak);
}

export function draw(b,sign) {
  b.box('stone:#ded0b6',0,-.153,-7.45,10.4,.147,14.9);
  b.box('stone:#282022',0,-.008,-1.29,10.39,.008,2.58);
  b.box('tile:#beb6aa',0,-.008,-13.42,10.395,.008,2.96);
  for(const s of sides) b.box('plaster:#f2dcbc',s*5.12,0,-7.569,.16,2.954,14.265);
  const tiles=['#b07751','#b77f54','#bb875c','#c68e5e','#b58051'];
  for(let i=0;i<20;i++) for(let j=0;j<18;j++){
    const x=-5.2+.52*i,z=-2.58-j*.52;
    b.floor('stone:'+tiles[(i*3+j*j+i*j)%5],x+.26,z-.26,.511,.511,0);
    if(i&&j) b.quad('#6c5145',[x+.046,.001,z],[x,.001,z-.046],[x-.046,.001,z],[x,.001,z+.046]);
  }
  frontage(b,sign);
  passage(b);
  figure(b);
  room(b);
  court(b,sign);
}
