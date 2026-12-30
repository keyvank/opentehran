// Fardis, Soheil off Mousavi. Balad poi_photo-1034616 (head on), 1034617 (along the alley).
export const venue = {
  name: 'Fardis Hotel Chinese Restaurant', fa: 'رستوران چینی هتل فردیس',
  photos: ['https://balad.ir/p/20aoZ57xxId9CX/gallery'],
  observed: 'The exact Persian restaurant listing on Soheil, Iranshahr, Tehran shows the Fardis Hotel entrance from two angles. Honey plank lightbox with raised هتل فردیس / Fardis Hotel and red TBI roundel, paired red fish lanterns, splayed pale stone cheeks, asymmetric glazed ironwork with gilt leaves, plum brick, branch panel and two condensers.',
  estimated: 'Hotel threshold only. The listing pin is 48 m south of the roster point. Sizes from brick courses; door widened and the large leaf shown open for access. Step lowered to grade. Plain shadowed vestibule, cropped wall ends and upper windows inferred; no view into the dining room.',
  width: 9.4, depth: 4.6, entry: .15, eye: [-.88, 4.08, .104], aim: [-.042, -.54],
  solids: [[0, -4.5, 4.7, .1], [-.65, -1.044, .21, .05], [.84, -1.67, .1, .68],
    ...[-1, 1].flatMap(s => [[s*3.116, -.88, 1.584, .195],
      [s*1.22, -.82, .37, .27], [s*3.06, -2.735, 1.64, 1.665]])],
};

const gold = 'metal:#cc9948', iron = 'metal:#342528', bronze = 'metal:#835331';
const buff = 'stone:#d7bd93', bone = 'plaster:#e2d6bb', sill = 'stone:#b89a72';
const { cos, sin, PI } = Math, both = [-1, 1];
const ring = (n, f) => Array.from({length: n}, (_, i) => f(i*2*PI/n, i));

// Draw channel letters in a 1200 x 350 signwriter's grid, including the brass returns.
// Pairs of crossings at each height give the face strips, also around the counters.
function letters(b) {
  const p = (x, y, z) => [(x-600)*.0036, 3.96-y*.0036, z];
  const oval = (x, y, r, h) => ring(18, a => [x+r*cos(a), y+Math.round(h*sin(a))]);
  function cut(face, back, front, ...loops) {
    const edges = [], heights = new Set();
    for (const loop of loops) for (let i=0; i<loop.length; i++) {
      const [x,y] = loop[i], [u,v] = loop[(i+1)%loop.length];
      heights.add(y);
      if (y!==v) edges.push({min:Math.min(y,v), max:Math.max(y,v), at:t=>x+(u-x)*(t-y)/(v-y)});
      b.quad(gold, p(x,y,back), p(u,v,back), p(u,v,front), p(x,y,front));
      if (front===.142) {
        const rim=(a,t)=>p(a,t,.141);
        ink(b,bronze,rim,3.8,[[x,y],[u,v]]);
      }
    }
    const h = [...heights].sort((a,b)=>a-b);
    for (let i=1; i<h.length; i++) {
      const l=h[i-1], r=h[i], m=(l+r)/2;
      const span=edges.filter(e=>e.min<=l && e.max>=r).sort((a,b)=>a.at(m)-b.at(m));
      for (let j=0; j<span.length; j+=2) {
        const a=span[j].at, d=span[j+1].at;
        b.quad(face, p(a(l),l,front), p(d(l),l,front), p(d(r),r,front), p(a(r),r,front));
      }
    }
  }
  const lit = (...loops) => cut('glow:#fff7e5', .065, .142, ...loops);
  // هتل فردیس — stepped joins, long descenders and the slanted rectangular dots.
  lit([[336,46],[366,56],[355,117],[356,123],[384,123],[388,118],[402,47],[431,56],[424,97],[428,102],[433,99],[441,48],[471,57],[463,98],[467,102],[472,98],[481,48],[510,58],[502,102],[529,102],[532,99],[542,49],[573,58],[561,115],[556,125],[548,130],[499,130],[491,126],[483,130],[460,130],[452,126],[447,130],[427,130],[417,127],[410,143],[401,151],[334,151],[324,147],[321,139]]);
  lit([[583,79],[587,61],[595,53],[639,53],[649,58],[652,68],[645,104],[638,121],[625,131],[612,133],[570,133],[576,106],[610,106],[616,100],[619,82],[617,79]]);
  lit([[639,138],[660,121],[675,102],[681,83],[688,51],[720,61],[710,102],[713,106],[729,106],[738,68],[744,59],[755,55],[794,55],[804,59],[808,68],[807,80],[798,120],[791,131],[779,135],[704,135],[696,131],[681,146],[664,157]],
    [[758,107],[768,107],[774,75],[769,75],[764,79]]);
  lit([[864,53],[898,63],[882,131],[916,131],[920,128],[941,30],[978,30],[956,110],[985,110],[996,56],[1030,67],[1018,110],[1043,110],[1052,74],[1058,64],[1067,59],[1098,59],[1094,51],[1133,51],[1145,68],[1155,90],[1160,111],[1159,126],[1154,136],[1146,139],[1019,139],[1009,135],[1003,138],[958,138],[951,135],[946,149],[939,156],[927,159],[861,159],[851,155],[847,148],[847,134]],
    [[1073,112],[1081,112],[1086,107],[1092,77],[1084,77],[1079,83]], [[1109,112],[1126,112],[1124,102],[1116,79]]);
  for (const [x,y] of [[494,144],[524,144],[765,17],[991,19],[1023,19]]) lit([[x,y],[x+29,y],[x+24,y+26],[x-5,y+26]]);
  // The chunky rounded lower line is cut individually rather than substituted type.
  lit([[328,189],[333,186],[396,186],[399,190],[399,215],[360,215],[360,225],[393,225],[393,253],[359,253],[359,289],[355,292],[328,292]]);
  const bowl=[[402,256],[405,238],[413,226],[426,219],[441,217],[454,221],[457,225]];
  lit([...bowl,[458,219],[481,225],[477,292],[451,292],[450,287],[441,293],[428,293],[415,287],[406,274]], oval(441,256,11,13));
  lit([[489,223],[516,218],[519,225],[528,220],[539,220],[539,251],[522,251],[520,254],[520,291],[490,291]]);
  lit([...bowl.map(([x,y])=>[x+140,y]),[591,191],[622,189],[621,293],[594,293],[593,287],[582,293],[564,293],[551,284],[544,271]],oval(581,256,11,13));
  lit(oval(648,207,17,15)); lit([[632,223],[664,223],[663,293],[633,293]]);
  lit([[675,267],[724,267],[724,263],[688,263],[679,259],[674,249],[674,227],[678,218],[687,213],[748,213],[748,239],[699,239],[699,244],[737,244],[745,248],[749,256],[749,279],[744,290],[733,295],[675,295]]);
  lit([[788,194],[823,194],[823,230],[852,230],[852,194],[888,194],[888,296],[852,296],[852,258],[823,258],[823,295],[787,295]]);
  lit(oval(934,260,40,39),oval(934,260,12,14));
  lit([[986,203],[1017,208],[1017,228],[1036,228],[1036,253],[1017,253],[1017,271],[1021,274],[1038,271],[1037,292],[1028,298],[1006,300],[992,296],[986,287],[986,253],[979,253],[979,229],[985,229]]);
  lit([[1114,273],[1121,289],[1111,296],[1094,300],[1075,299],[1060,293],[1048,279],[1044,262],[1047,243],[1058,230],[1075,223],[1094,223],[1108,228],[1119,240],[1123,252],[1122,265],[1117,269],[1074,269],[1079,275],[1095,277]],
    [[1074,253],[1095,253],[1092,247],[1085,244],[1079,246]]);
  lit([[1127,196],[1161,194],[1165,297],[1129,297]]);
  // Roundel: the TB ligature, 拓邦 and the three smaller initials below.
  const monogram = loop => loop.map(([x,y])=>[134+(x-134)*.905,132+(y-125)*.905]);
  const mark = (...loops) => cut('#ffcf42',.15,.158,...loops.map(monogram));
  cut('metal:#c45060', .065, .15, ring(44,a=>[137+113*cos(a),132+113*sin(a)]));
  mark([[64,48],[65,36],[178,36],[192,40],[200,51],[202,70],[198,84],[185,95],[197,99],[205,110],[207,130],[203,146],[193,158],[177,165],[139,165],[139,159],[151,155],[151,48],[100,48],[100,184],[94,195],[74,209],[71,204],[86,186],[88,48]],
    [[164,93],[175,92],[184,86],[189,72],[187,56],[180,48],[164,48]],[[164,101],[164,154],[170,158],[183,154],[191,142],[193,121],[188,107],[178,101]]);
  mark([[102,70],[145,70],[145,76],[125,76],[119,95],[141,95],[141,131],[134,132],[134,127],[119,127],[113,134],[113,103],[102,111],[102,104],[116,76],[102,76]], [[119,101],[134,101],[134,122],[119,122]]);
  mark([[112,139],[142,139],[132,168],[139,182],[137,194],[123,201],[122,194],[131,190],[130,181],[125,169],[134,146],[119,146],[119,209],[112,214]]);
  for (const y of [81,154,169,185]) cut('#ffcf42',.157,.159,monogram([[77,y],[111,y],[111,y+5],[80,y+5]]));
  lit([[67,262],[104,262],[104,277],[93,277],[93,311],[79,311],[79,277],[67,277]]);
  lit([[116,262],[143,262],[151,265],[154,276],[148,286],[155,292],[154,304],[148,310],[116,310]],
    [[131,275],[141,275],[141,280],[131,280]],[[131,292],[141,292],[141,297],[131,297]]);
  lit([[165,262],[180,262],[180,310],[165,310]]);
}

// Flat strokes mapped onto a curved surface.
function ink(b, material, point, width, path) {
  for (let i=1; i<path.length; i++) {
    const [x,y]=path[i-1], [u,v]=path[i], k=width/(2*Math.hypot(u-x,v-y));
    const dx=(y-v)*k, dy=(u-x)*k;
    b.quad(material,point(x+dx,y+dy),point(x-dx,y-dy),point(u-dx,v-dy),point(u+dx,v+dy));
  }
}

function lantern(b, side) {
  const x=side*1.79, z=-.322, y=2.17, red='fabric:#bd2415', cord='fabric:#8e180e';
  const profile = Array.from({length:9},(_,i)=>[.279*cos((i-4)*.322),.186*sin((i-4)*.322)]);
  const colors=['#81150e','#941a10','#a62212','#b22a13','#be391a','#c74722','#cc572c','#cd6334'];
  colors.forEach((c,i)=>b.lathe('fabric:'+c,x,z,y,profile.slice(i,i+2),32));
  for (const d of both) b.disc(gold,x,z,y+.177*d-.012,.087,.087,.03,20);
  b.rod(iron,[x,y+.19,z],[x,2.447,z],.005);
  ring(20, a=>{
    const seam=(i,t)=>[x+(profile[i][0]+.0015)*sin(t),y+profile[i][1],z+(profile[i][0]+.0015)*cos(t)];
    for (let i=0; i<8; i++) b.quad('#e4974d',seam(i,a-.008),seam(i,a+.008),seam(i+1,a+.008),seam(i+1,a-.008));
  });
  // Brushwork on the silk: a gold 發 between two leaping fish.
  const onSilk = (a,k) => (u,v) => {
    const r=.279*Math.sqrt(1-(v*.01/.186)**2)+k, t=a+u*.0385;
    return [x+r*sin(t),y+v*.01,z+r*cos(t)];
  };
  const strokes = [[[-6,7],[-1,7],[-3,4],[-8,2]],[[-7,6],[-4,4]],[[0,8],[3,5],[8,2]],[[5,8],[2,6]],[[7,6],[4,4]],
    [[-6,2],[-1,2],[-1,-1],[-5,-1],[-6,-4],[-1,-4],[-2,-8],[-5,-8]],[[0,-2],[2,2],[5,2],[5,-1],[8,-1]],
    [[0,-3],[6,-3],[4,-6],[0,-8]],[[1,-4],[4,-7],[8,-8]]];
  for (const a of [side*.12, PI*.67, -PI*.67]) for (const path of strokes) {
    ink(b,cord,onSilk(a,.005),2.15,path);
    ink(b,'#ffca65',onSilk(a,.009),1.48,path);
  }
  for (const d of both) {
    const fish=onSilk(d*1.03,.007), ochre='#f5c476';
    const stroke = path=>ink(b,ochre,fish,.85,path);
    stroke([[7,6],[3,9],[-1,9],[-6,5],[-7,1],[-4,-3],[1,-5],[6,-4],[3,-7],[0,-10],[2,-6],[-1,-4],[-3,-1],[-1,2],[4,3],[7,6]]);
    stroke([[-1,8],[0,5],[3,3]]); stroke([[-4,6],[-1,4],[-5,2],[-3,0]]);
    stroke([[-1,2],[5,0],[3,-2],[-3,-1]]); stroke([[-6,-6],[-4,-8],[-1,-8]]);
    for (let j=2; j<6; j++) ink(b,ochre,fish,.36,[[-6+j*.4,j],[-5+j*.4,j-.7],[-4+j*.4,j]]);
    stroke([[-7,-9],[-6,-11],[-3,-12],[4,-12],[7,-10],[5,-9],[4,-10]]);
    ink(b,ochre,fish,2.3,[[2,6.2],[3,6.2]]); ink(b,iron,onSilk(d*1.03,.01),1,[[2,6.2],[3,6.2]]);
  }
  // Split fringe around the collar and a longer beaded tassel down the centre.
  ring(28,(a,i)=>b.rod(i%3?red:cord,[x+.079*cos(a),1.978,z+.079*sin(a)],
    [x+.088*cos(a)+side*.012,1.862+.009*sin(7*a),z+.088*sin(a)],.009,.008,4));
  b.rod(cord,[x,1.99,z],[x+.02*side,1.79,z],.005);
  b.lathe(gold,x+.02*side,z,1.771,[[.024,0],[.021,.02],[.01,.026],[.007,.054]],10);
  ring(11,(a,i)=>b.rod(i%2?red:cord,[x+.02*side+.015*cos(a),1.78,z+.015*sin(a)],
    [x+(side<0?-.03:.068)+.028*cos(a),1.647+.008*sin(3*a),z+.029*sin(a)],.005,.007,4));
}

// The narrow leaf stays shut. The wide one hinges back into the vestibule.
function gate(b, open) {
  const w=open?1.27:.42, n=open?3:1;
  const p=(u,y,v=.028)=>open?[.842-v,y,-1.711+u]:[-.65+u,y,-1.044+v];
  const bar=(k,u,y,v,a,h,t)=>b.box(k,...p(u,y,v),open?t:a,h,open?a:t);
  bar('glass:#53706b',0,.077,-.012,w-.06,2.225,.014);
  bar('metal:#2c2526',0,.065,-.002,w-.069,.625,.018);
  for (const s of both) bar(iron,s*(w/2-.022),.005,0,.044,2.385,.062);
  for (const y of [.005,2.309]) bar(iron,0,y,0,w,.079,.066);
  if (!open) {
    bar(gold,w/2-.012,.027,.035,.026,2.344,.009);
    for (const y of [.23,1.14,1.95]) b.rod(gold,p(-w/2,y),p(-w/2,y+.067),.012);
  }
  else {
    const u=-w/2+.03;
    for (const y of [1.25,1.414]) b.rod(bronze,p(u,y),p(u,y,.084),.015);
    b.rod(gold,p(u,1.22,.084),p(u,1.44,.084),.012,.013,8);
    b.rod(gold,p(u,1.133),p(u,1.133,.052),.019);
  }
  const pitch=(w-.075)/n;
  for (let j=0; j<n; j++) for (const s of both) {
    const cx=(j-(n-1)/2)*pitch, u=cx+pitch*.205*s;
    b.rod(iron,p(u,.664),p(u,1.687),.011,.011,5);
    for (const h of [1.193+s*.184,1.193]) {
      const [x,y,z]=p(u,h);
      b.lathe(gold,x,z,y,[[.011,-.023],[.019,-.017],[.015,-.007],[.026,0],[.015,.007],[.019,.017],[.011,.023]],6);
    }
    // Mirrored scrolls with a five-lobed gilt leaf set into each terminal.
    for (const cy of [.395,1.982]) for (const d of both) {
      const q=(a,t,h)=>p(cx+s*a*pitch*.49,cy+d*t,h);
      const curl=[[0,0],[.19,.065],[.62,.12],[.92,.166],[1,.217],[.91,.271],[.65,.31],[.38,.303],[.17,.268],[.16,.22],[.34,.19],[.55,.194],[.68,.22],[.61,.248]];
      for (let i=1; i<curl.length; i++) b.rod(iron,q(...curl[i-1]),q(...curl[i]),.01,.01,4);
      for (let a=-1.65; a<=1.66; a+=.66) {
        const x=.53+.277*sin(a), y=.217-.071*cos(a);
        b.quad(gold,q(.52,.234,.04),q(x-.089,y+.029,.046),q(x+.058,y-.006,.04),q(x+.078,y+.029,.046));
      }
      const volute=[[1,.16],[.955,.094],[.68,.041],[.38,.009],[.144,.035],[.209,.067],[.372,.076],[.49,.051],[.402,.038]];
      for (let i=1; i<volute.length; i++) b.rod(iron,q(...volute[i-1]),q(...volute[i]),.008,.008,4);
      b.quad(gold,q(.32,.058,.037),q(.54,.077,.04),q(.79,.026,.037),q(.49,.04,.043));
    }
  }
}

function frontage(b,s) {
  // Narrow wine-coloured slips with wide, pale, hand-pointed joints.
  b.box('concrete:#b5a69c',s*3.116,-.047,-.88,3.168,2.495,.38);
  const clays=['#51262c','#462026','#572e30','#502529','#482327','#562d2a','#4a2326'];
  for (let j=0; j<34; j++) for (let i=0; i<=14; i++) {
    const u=(i-.5*(j%2))*.226, y=.072*j;
    const x=s*(1.535+Math.max(0,u)+.004), a=s*(1.535+Math.min(3.165,u+.226)-.004);
    if (s*(a-x)<0) continue;
    const c=clays[(i*i+3*i*j+2*j+2+s)%7], z=-.684+.001*cos(i+4*j);
    b.quad('plaster:'+c,[x,y,z],[a,y,z],[a,y+.063,z],[x,y+.063,z]);
  }
  // Cream travertine returns taper into the recess; darker cap and skirting.
  const cheek=(t,y)=>[s*(.887+.656*t),y,-1.027+.473*t];
  b.box(sill,s*1.217,0,-1.051,.657,2.44,.05);
  for (let i=0; i<5; i++) {
    const lo=[0,.078,.833,1.592,2.356][i], hi=[.078,.833,1.592,2.356,2.44][i];
    const key=i===0||i===4?sill:i===2?'stone:#d4b992':buff;
    b.quad(key,cheek(0,lo),cheek(1,lo),cheek(1,hi),cheek(0,hi));
    b.quad(key,cheek(1,lo),[s*1.543,lo,-.69],[s*1.543,hi,-.69],cheek(1,hi));
  }
  b.box(iron,s*.872,0,-1.045,.044,2.408,.079);
  // First-storey casements, deep sill and the external security bars.
  const x=s<0?-3.41:0;
  b.box('metal:#544f47',x,3.86,-.686,1.60,1.59,.05);
  for (const d of both) {
    b.box('metal:#818888',x+d*.37,3.945,-.65,.705,1.405,.025);
    b.box('glass:#aabdcc',x+d*.37,3.948,-.63,.694,1.401,.01);
    b.box(bone,x+d*.78,3.865,-.623,.067,1.589,.155);
    b.box(bone,x,4.633+d*.739,-.613,1.56,.078,.17);
    b.box('metal:#c7c1af',x,4.624+d*.415,-.519,1.59,.024,.044);
  }
  b.box(bone,x,3.89,-.59,.079,1.51,.123);
  for (let i=-7; i<=7; i++) b.box('metal:#ccc2ac',x+.101*i,3.893,-.505,.018,1.492,.023);
  b.box('metal:#b0aa9f',x,3.847,-.553,1.714,.053,.31);
}

function condenser(b,sign,x,y,w,h,small) {
  const z=small?-.25:-.233, r=h*.366, cx=x-w*.13, cy=y+h*.5, shell='metal:#d3c7ac', vent='metal:#4a4540';
  b.box(shell,x,y,z-.192,w,h,.384);
  for (const d of both) {
    const u=x+d*w*.351;
    b.box(vent,u,y-.027,z-.221,.045,.045,.481);
    b.rod(vent,[u,y-.31,-.694],[u,y-.018,z-.056],.024,.024,4);
    b.box('metal:#aba18c',x+d*w*.491,y-.005,z-.195,.029,h+.01,.397);
  }
  for (let i=0; i<12; i++) b.box(vent,x-w*.497,y+h*(i+1.3)/14,z-.192,.028,.018,.289);
  const hub=(a,t,d=.003)=>[cx+r*t*cos(a),cy+r*t*sin(a),z+d];
  ring(32,a=>b.quad(vent,hub(a,0),hub(a,1),hub(a+PI/16,1),hub(a+PI/16,0)));
  ring(5,a=>b.quad('metal:#766f65',hub(a,.09,.005),hub(a,.75,.005),hub(a+.66,.94,.005),hub(a+.87,.45,.005)));
  if (small) {
    for (let i=1; i<=11; i++) ring(24,a=>b.quad(shell,hub(a,i/11,.012),hub(a+PI/12,i/11,.012),
      hub(a+PI/12,i/11+.019,.012),hub(a,i/11+.019,.012)));
    ring(8,a=>b.rod(shell,hub(a,0,.016),hub(a,1,.016),.003,.003,4));
    b.ball(shell,cx,cy,z+.02,.042,.042,.009,8);
    sign(x+.331,y+h*.71,z+.006,.185,.102,'','LG','transparent','#a32f46',0);
  } else {
    for (let i=-14; i<=14; i++) b.box('metal:#b4ad99',cx,cy+i*r*.074,z+.012,r*2.15,.005,.009);
    for (let i=-3; i<=3; i++) b.box(vent,cx+i*r*.354,y+.108,z+.019,.005,h-.216,.006);
    sign(x+.377,y+h*.814,z+.006,.2,.08,'','TRUST','transparent','#a08439',0);
  }
}

function fascia(b) {
  b.box('wood:#885232',0,2.7,-.327,4.299,1.26,.775);
  for (let i=0; i<11; i++) {
    const y=2.70+i*1.26/11;
    const c=['#ce9154','#c98748','#c38245','#ce8c50','#cd9055'][i%5];
    b.box('wood:'+c,0,y+.001,-.323,4.32,.111,.776);
    for (let j=0; j<6; j++) {
      const x=-1.93+j*.68+.138*sin(i*57+j), h=y+.061+.029*sin(j+7*i);
      b.quad('wood:#aa6b3b',[x-.055,h,.067],[x,h+.01,.067],[x+.038,h,.067],[x+.003,h-.009,.067]);
    }
  }
  b.box('metal:#807466',0,3.96,-.233,4.52,.044,.947);
  b.box('metal:#434046',0,3.962,.245,.762,.043,.017);
  b.box('metal:#6c5434',0,2.692,.051,4.322,.017,.041);
  for (const x of [-1.89,-.285,1.825]) {
    b.rod(iron,[x,2.737,.06],[x,2.694,.193],.014);
    b.box('metal:#656269',x,2.655,.194,.166,.064,.045);
    b.box('metal:#a7a5a2',x,2.661,.219,.146,.05,.01);
    for (let i=0; i<4; i++) b.box('metal:#767372',x,2.665+i*.012,.226,.139,.004,.008);
  }
  letters(b);
}

// Cropped cream relief panel at the left of the first view.
function branch(b) {
  b.box(bone,-3.636,.913,-.625,1.705,1.454,.119);
  b.box('plaster:#f0ebe1',-3.636,.964,-.558,1.605,1.352,.018);
  const pt=(x,y)=>[x,y,-.538];
  ink(b,'#8e775e',pt,.031,[[-3.23,.974],[-3.29,1.11],[-3.35,1.18],[-3.334,1.35],[-3.36,1.4],[-3.53,1.63],[-3.83,1.78],[-3.89,2.029]]);
  for (const [x,y,a] of [[-3.26,1.05,1.48],[-3.37,1.44,.68],[-3.54,1.62,1],[-3.81,1.75,-1],[-3.43,1.49,-1.62]]) {
    const end=[x+.207*a,y+.505];
    ink(b,bronze,pt,.009,[[x,y],[x+.1*a,y+.082],[x+.132*a,y+.152],[x+.16*a,y+.272],[x+.186*a,y+.31],end]);
    for (let j=0; j<4; j++) {
      const u=x+(.131+j*.021)*a, h=y+.149+j*.077, dx=.074*cos(3.42*j+a), dy=.069+.032*cos(a+j);
      b.rod(bronze,pt(u,h),pt(u+dx,h+dy),.004,.002,4);
      b.ball('#b26040',u+dx,h+dy,-.536,.01,.009,.006,4);
      b.quad('#816447',pt(u+dx*.5,h+dy*.5),pt(u+dx*.6-.012,h+dy*.85),pt(u+dx*.48,h+dy*1.32),pt(u+dx*.64+.006,h+dy*.85));
    }
  }
}

export function draw(b,sign) {
  // Level the low step into the alley. Only a short, neutral entry is visible beyond.
  b.box('concrete:#766e67',0,-.152,-2.3,9.4,.109,4.6);
  b.box('stone:#806e60',0,-.097,-2.833,9.4,.097,3.534);
  b.box(buff,0,-.05,-.653,3.286,.05,.826);
  b.box(sill,0,-.093,-.655,3.25,.043,.79);
  b.box('plaster:#524238',0,0,-4.5,9.4,2.45,.2);
  b.box('plaster:#a69379',0,2.448,-2.645,9.4,.336,3.91);
  b.box('brick:#aa7457',0,2.784,-2.655,9.4,3.025,3.89);
  b.box(sill,0,5.809,-2.63,9.4,.096,3.94);
  for (const s of both) {
    b.box('plaster:#99816a',s*3.06,0,-2.735,3.28,2.448,3.33);
    b.box(sill,s*1.412,0,-2.736,.031,.111,3.32);
    frontage(b,s);
    gate(b,s>0);
    lantern(b,s);
    b.box(bone,s*3.389,2.448,-.5525,2.622,.323,.275);
    b.box('metal:#bdb29e',s*3.389,2.771,-.553,2.622,.041,.312);
    b.rod('metal:#908876',[s*1.62,4,-.342],[s*1.62,4.753,-.701],.01);
  }
  b.box(iron,0,2.39,-1.036,1.79,.055,.092);
  b.box(bone,0,2.44,-.504,4.17,.26,1.05);
  b.box('stone:#c1ac89',0,2.612,.024,4.174,.042,.016);
  b.lathe('glow:#fff3ce',0,-.648,2.405,[[0,0],[.091,0],[.096,.04]],16);
  for (const [x,y,z] of [[1.119,2.409,-.444],[-2.228,2.549,-.382]]) {
    b.ball(bone,x,y,z,.049,.048,.048,8);
    for (const d of both) b.ball(iron,x+d*.015,y-.02,z+.039,.011,.011,.009,6);
  }
  branch(b);
  for (const y of [3.721,3.775]) b.rod(bone,[2.776,y,-.666],[4.696,y,-.666],.022);
  for (const y of [3.215,3.24]) b.rod(iron,[-4.698,y,-.686],[-2.134,y,-.686],.008);
  condenser(b,sign,2.761,3.098,1.134,.831,false);
  condenser(b,sign,3.958,3.079,1.019,.589,true);
  fascia(b);
}
